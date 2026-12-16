// FILE: Assets/BR2/Three/Canvas2D.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: Canvas 2D (SkiaSharp fölött, MIT).
// A tagnevek a böngészőével azonosak (camelCase): g.fillStyle = "#8a6a4a"; g.fillRect(…); g.font = "900 120px Arial".
// A CSS-szín- és CSS-font-értelmező is itt van (a THREE.Color is ezt használja).
// Felosztás: Canvas2D.cs (vászon, állapot, transzformáció, útvonal, rajzolás, képek, pixelek),
//            Canvas2D.Text.cs (szöveg, betűregiszter), Canvas2D.Css.cs (CSS-szín és CSS-font),
//            Canvas2D.Types.cs (színátmenet, minta, TextMetrics, ImageData, DOMMatrix, képforrás-regiszter).
// SkiaSharp 2.88.x (netstandard2.0 + SkiaSharp.NativeAssets.Android arm64). A pixelek egy rögzített (pinned) bájttömbben élnek
// (RGBA, előszorzott alfa, felülről lefelé), így a getImageData/putImageData/feltöltés közvetlenül éri el őket.
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using SkiaSharp;
using UnityEngine.Experimental.Rendering;

namespace Zephyr.BR2.Three
{
    /// HTML <canvas> (document.createElement("canvas")). A width/height állítása törli a tartalmat, mint a böngészőben.
    public class HtmlCanvas : HtmlElement
    {
        int _w = 300, _h = 150;
        Canvas2D _ctx;
        GCHandle _pin;
        byte[] _upload, _rowTmp;
        /// A Skia-felület (null, ha a vászon 0 méretű).
        internal SKSurface surface;
        /// A Skia-felület rajzolója.
        internal SKCanvas sk;
        /// RGBA, előszorzott alfa, felülről lefelé (w*h*4 bájt) – null, ha 0 méretű.
        internal byte[] pixels;

        public HtmlCanvas() : base("canvas") { AllocSurface(); }

        ~HtmlCanvas()
        {
            if (_pin.IsAllocated) _pin.Free();
        }

        /// A böngésző szabálya: negatív érték (ToUint32 után > 2^31-1) → alapérték (300 × 150).
        public override int width
        {
            get { return _w; }
            set { _w = value < 0 ? 300 : value; Resize(); }
        }

        public override int height
        {
            get { return _h; }
            set { _h = value < 0 ? 150 : value; Resize(); }
        }

        internal Canvas2D ctx { get { return _ctx; } set { _ctx = value; } }

        internal SKImageInfo Info => new SKImageInfo(Math.Max(1, _w), Math.Max(1, _h), SKColorType.Rgba8888, SKAlphaType.Premul);

        void Resize()
        {
            FreeSurface();
            AllocSurface();
            if (_ctx != null) _ctx.ResetState();
        }

        void FreeSurface()
        {
            if (sk != null) { sk = null; }
            if (surface != null) { surface.Dispose(); surface = null; }
            if (_pin.IsAllocated) _pin.Free();
            pixels = null;
        }

        void AllocSurface()
        {
            if (_w <= 0 || _h <= 0) return;
            long n = (long)_w * _h * 4;
            if (n > int.MaxValue)
            {
                UnityEngine.Debug.LogWarning("BR2 Canvas2D: túl nagy vászon (" + _w + "×" + _h + ")");
                return;
            }
            pixels = new byte[n];
            _pin = GCHandle.Alloc(pixels, GCHandleType.Pinned);
            surface = SKSurface.Create(new SKImageInfo(_w, _h, SKColorType.Rgba8888, SKAlphaType.Premul), _pin.AddrOfPinnedObject(), _w * 4);
            if (surface == null)
            {
                UnityEngine.Debug.LogWarning("BR2 Canvas2D: a Skia-felület nem jött létre (" + _w + "×" + _h + ")");
                _pin.Free();
                pixels = null;
                return;
            }
            sk = surface.Canvas;
        }

        /// getContext("2d") – mindig ugyanazt a Canvas2D-t adja; más típusra null.
        public override Canvas2D getContext(string type, JsObj options = null)
        {
            if (type != "2d") return null;
            if (_ctx == null) _ctx = new Canvas2D(this);
            return _ctx;
        }

        /// A tartalom másolata Skia-képként (drawImage/createPattern forrásnak). 0 méretnél null. A hívó dobja el.
        internal SKImage SnapshotImage()
        {
            if (surface == null || pixels == null || !_pin.IsAllocated) return null;
            return SKImage.FromPixelCopy(new SKImageInfo(_w, _h, SKColorType.Rgba8888, SKAlphaType.Premul), _pin.AddrOfPinnedObject(), _w * 4);
        }

        /// toDataURL – PNG base64 (BR2-TODO: csak mentéshez/hibakereséshez).
        public override string toDataURL(string type = "image/png", double quality = 0.92)
        {
            if (_w <= 0 || _h <= 0 || pixels == null) return "data:,";
            using (var img = SnapshotImage())
            {
                if (img == null) return "data:,";
                SKEncodedImageFormat fmt = SKEncodedImageFormat.Png;
                string mime = "image/png";
                int q = 100;
                if (type == "image/jpeg") { fmt = SKEncodedImageFormat.Jpeg; mime = type; q = (int)Math.Round(Math.Max(0, Math.Min(1, double.IsNaN(quality) ? 0.92 : quality)) * 100); }
                else if (type == "image/webp") { fmt = SKEncodedImageFormat.Webp; mime = type; q = (int)Math.Round(Math.Max(0, Math.Min(1, double.IsNaN(quality) ? 0.8 : quality)) * 100); }
                using (var data = img.Encode(fmt, q))
                {
                    if (data == null) return "data:,";
                    return "data:" + mime + ";base64," + Convert.ToBase64String(data.ToArray());
                }
            }
        }

        /// A pixelek feltöltése egy Unity-textúrába (CanvasTexture.needsUpdate hívja). A three.js alapértelmezett flipY = true tájolásával:
        /// a vászon felső sora a textúra tetejére (v = 1) kerül.
        public void uploadTo(UnityEngine.Texture2D target, bool srgb)
        {
            UploadTo(target, srgb, true);
        }

        /// Feltöltés választható flipY-jal (Texture.flipY = false esetén a WebGL-hez hasonlóan fejjel lefelé).
        internal void UploadTo(UnityEngine.Texture2D target, bool srgb, bool flipY)
        {
            if (target == null) return;
            int w = Math.Max(1, _w), h = Math.Max(1, _h);
            var fmt = srgb ? GraphicsFormat.R8G8B8A8_SRGB : GraphicsFormat.R8G8B8A8_UNorm;
            bool mips = target.mipmapCount > 1;
            if (target.width != w || target.height != h || target.graphicsFormat != fmt)
                target.Reinitialize(w, h, fmt, mips);
            int n = w * h * 4;
            if (_upload == null || _upload.Length != n) _upload = new byte[n];
            var src = pixels;
            if (src == null || src.Length != n)
            {
                Array.Clear(_upload, 0, n);
            }
            else
            {
                // 2026-12-16 (szemüveges sebesség): az előszorzott → egyenes alfa átváltást a Skia végzi natívan (gyors),
                // utána csak a sorokat fordítjuk meg blokkmásolással (a képpontonkénti C#-ciklus egy 2200×1520-as táblán ~100 ms volt a Questen).
                int row = w * 4;
                bool ok = false;
                if (surface != null)
                {
                    var uh = GCHandle.Alloc(_upload, GCHandleType.Pinned);
                    try { ok = surface.ReadPixels(new SKImageInfo(w, h, SKColorType.Rgba8888, SKAlphaType.Unpremul), uh.AddrOfPinnedObject(), row, 0, 0); }
                    catch (Exception) { ok = false; }
                    finally { uh.Free(); }
                }
                if (ok)
                {
                    if (flipY)
                    {
                        if (_rowTmp == null || _rowTmp.Length != row) _rowTmp = new byte[row];
                        for (int y = 0; y < h / 2; y++)
                        {
                            int a = y * row, b = (h - 1 - y) * row;
                            Buffer.BlockCopy(_upload, a, _rowTmp, 0, row);
                            Buffer.BlockCopy(_upload, b, _upload, a, row);
                            Buffer.BlockCopy(_rowTmp, 0, _upload, b, row);
                        }
                    }
                }
                else
                {
                    for (int y = 0; y < h; y++)
                    {
                        int si = y * row;
                        int di = (flipY ? (h - 1 - y) : y) * row;
                        for (int x = 0; x < row; x += 4)
                        {
                            Canvas2D.Unpremul(src, si + x, _upload, di + x);
                        }
                    }
                }
            }
            target.SetPixelData(_upload, 0);
            target.Apply(mips, false);
        }
    }

    /// CanvasRenderingContext2D.
    public sealed partial class Canvas2D
    {
        const double TAU = Math.PI * 2;

        // ------------------------------------------------------------------ 2D affin mátrix [a c e; b d f]
        struct Mx
        {
            public double a, b, c, d, e, f;
            public Mx(double a, double b, double c, double d, double e, double f) { this.a = a; this.b = b; this.c = c; this.d = d; this.e = e; this.f = f; }
            public static readonly Mx I = new Mx(1, 0, 0, 1, 0, 0);
            /// this × m (a m transzformáció a saját térben).
            public Mx Mul(Mx m)
            {
                return new Mx(a * m.a + c * m.b, b * m.a + d * m.b, a * m.c + c * m.d, b * m.c + d * m.d, a * m.e + c * m.f + e, b * m.e + d * m.f + f);
            }
            public void Apply(double x, double y, out double X, out double Y) { X = a * x + c * y + e; Y = b * x + d * y + f; }
            public bool Invert(out Mx r)
            {
                double det = a * d - b * c;
                if (det == 0 || double.IsNaN(det) || double.IsInfinity(det)) { r = I; return false; }
                double id = 1 / det;
                r = new Mx(d * id, -b * id, -c * id, a * id, (c * f - d * e) * id, (b * e - a * f) * id);
                return true;
            }
            public bool IsIdentity => a == 1 && b == 0 && c == 0 && d == 1 && e == 0 && f == 0;
            public SKMatrix Sk => new SKMatrix((float)a, (float)c, (float)e, (float)b, (float)d, (float)f, 0, 0, 1);
        }

        // ------------------------------------------------------------------ kitöltés/körvonal forrása (szín, színátmenet vagy minta)
        sealed class Src
        {
            public double r, g, b, a = 1;
            public CanvasGradient grad;
            public CanvasPattern pat;
            public static Src Black() => new Src();
            public static Src From(object v)
            {
                if (v is string s)
                {
                    if (!Css.ParseColor(s, out var r, out var g, out var b, out var a)) return null;
                    return new Src { r = r, g = g, b = b, a = a };
                }
                if (v is CanvasGradient cg) return new Src { grad = cg };
                if (v is CanvasPattern cp) return new Src { pat = cp };
                return null;
            }
            public object Value()
            {
                if (grad != null) return grad;
                if (pat != null) return pat;
                return Css.FormatColor(r, g, b, a);
            }
        }

        // ------------------------------------------------------------------ rajzállapot (save/restore verem)
        sealed class State
        {
            public Mx m = Mx.I;
            public Src fill = Src.Black(), stroke = Src.Black();
            public string font = "10px sans-serif";
            public FontSpec fs = FontSpec.Default;
            public double lineWidth = 1;
            public string lineCap = "butt", lineJoin = "miter";
            public double miterLimit = 10, dashOffset;
            public double[] dash = new double[0];
            public string textAlign = "start", textBaseline = "alphabetic", direction = "inherit", letterSpacing = "0px", fontKerning = "auto";
            public double letterVal;
            public bool letterEm;
            public double alpha = 1;
            public string composite = "source-over";
            public SKBlendMode blend = SKBlendMode.SrcOver;
            public bool unbounded;
            public double shadowBlur;
            public string shadowCss = "rgba(0, 0, 0, 0)";
            public double shR, shG, shB, shA;
            public double shX, shY;
            public string filter = "none";
            public double blurPx;
            public bool smoothing = true;
            public string smoothingQuality = "low";
            public bool clipped;
            public State Clone() => (State)MemberwiseClone();
        }

        static readonly Dictionary<string, SKBlendMode> Modes = new Dictionary<string, SKBlendMode>
        {
            { "source-over", SKBlendMode.SrcOver }, { "source-in", SKBlendMode.SrcIn }, { "source-out", SKBlendMode.SrcOut },
            { "source-atop", SKBlendMode.SrcATop }, { "destination-over", SKBlendMode.DstOver }, { "destination-in", SKBlendMode.DstIn },
            { "destination-out", SKBlendMode.DstOut }, { "destination-atop", SKBlendMode.DstATop }, { "lighter", SKBlendMode.Plus },
            { "copy", SKBlendMode.Src }, { "xor", SKBlendMode.Xor }, { "multiply", SKBlendMode.Multiply }, { "screen", SKBlendMode.Screen },
            { "overlay", SKBlendMode.Overlay }, { "darken", SKBlendMode.Darken }, { "lighten", SKBlendMode.Lighten },
            { "color-dodge", SKBlendMode.ColorDodge }, { "color-burn", SKBlendMode.ColorBurn }, { "hard-light", SKBlendMode.HardLight },
            { "soft-light", SKBlendMode.SoftLight }, { "difference", SKBlendMode.Difference }, { "exclusion", SKBlendMode.Exclusion },
            { "hue", SKBlendMode.Hue }, { "saturation", SKBlendMode.Saturation }, { "color", SKBlendMode.Color }, { "luminosity", SKBlendMode.Luminosity },
        };

        State S = new State();
        readonly Stack<State> _stack = new Stack<State>();
        SKPath _path = new SKPath();
        bool _hasCur;
        double _cx, _cy, _sx, _sy; // aktuális pont és az alútvonal kezdete (eszköztérben)

        public HtmlCanvas canvas { get; }
        SKCanvas cv => canvas.sk;

        public Canvas2D(HtmlCanvas canvas)
        {
            if (canvas == null) throw new ArgumentNullException(nameof(canvas));
            this.canvas = canvas;
            if (canvas.ctx == null) canvas.ctx = this;
        }

        /// A vászon átméretezésekor (width/height) – a böngészőhöz hasonlóan minden állapot alaphelyzetbe áll.
        internal void ResetState()
        {
            S = new State();
            _stack.Clear();
            _path.Dispose();
            _path = new SKPath();
            _hasCur = false;
        }

        static bool Fin(double v) => !double.IsNaN(v) && !double.IsInfinity(v);
        static bool Fin(double a, double b) => Fin(a) && Fin(b);
        static bool Fin(double a, double b, double c, double d) => Fin(a) && Fin(b) && Fin(c) && Fin(d);
        static byte B(double v)
        {
            if (!(v > 0)) return 0;
            if (v >= 1) return 255;
            return (byte)Math.Round(v * 255);
        }

        // ================================================================== tulajdonságok
        /// fillStyle – CSS-szín (string), CanvasGradient vagy CanvasPattern.
        public object fillStyle
        {
            get { return S.fill.Value(); }
            set { var s = Src.From(value); if (s != null) S.fill = s; }
        }

        public object strokeStyle
        {
            get { return S.stroke.Value(); }
            set { var s = Src.From(value); if (s != null) S.stroke = s; }
        }

        /// font – CSS rövidítés: "[style] [variant] [weight] size[/lh] family[, family…]".
        public string font
        {
            get { return S.font; }
            set
            {
                var fs = FontSpec.Get(value);
                if (fs == null) return;
                S.font = value.Trim();
                S.fs = fs;
            }
        }

        public double lineWidth
        {
            get { return S.lineWidth; }
            set { if (Fin(value) && value > 0) S.lineWidth = value; }
        }

        /// "butt" | "round" | "square".
        public string lineCap
        {
            get { return S.lineCap; }
            set { if (value == "butt" || value == "round" || value == "square") S.lineCap = value; }
        }

        /// "miter" | "round" | "bevel".
        public string lineJoin
        {
            get { return S.lineJoin; }
            set { if (value == "miter" || value == "round" || value == "bevel") S.lineJoin = value; }
        }

        public double miterLimit
        {
            get { return S.miterLimit; }
            set { if (Fin(value) && value > 0) S.miterLimit = value; }
        }

        public double lineDashOffset
        {
            get { return S.dashOffset; }
            set { if (Fin(value)) S.dashOffset = value; }
        }

        /// "left" | "right" | "center" | "start" | "end".
        public string textAlign
        {
            get { return S.textAlign; }
            set { if (value == "left" || value == "right" || value == "center" || value == "start" || value == "end") S.textAlign = value; }
        }

        /// "alphabetic" | "top" | "middle" | "bottom" | "hanging" | "ideographic".
        public string textBaseline
        {
            get { return S.textBaseline; }
            set
            {
                if (value == "alphabetic" || value == "top" || value == "middle" || value == "bottom" || value == "hanging" || value == "ideographic")
                    S.textBaseline = value;
            }
        }

        public string direction
        {
            get { return S.direction; }
            set { if (value == "ltr" || value == "rtl" || value == "inherit") S.direction = value; }
        }

        /// letterSpacing – pl. "2px".
        public string letterSpacing
        {
            get { return S.letterSpacing; }
            set
            {
                if (!TryLetter(value, out var v, out var em)) return;
                S.letterSpacing = value.Trim();
                S.letterVal = v;
                S.letterEm = em;
            }
        }

        public string fontKerning
        {
            get { return S.fontKerning; }
            set { if (value == "auto" || value == "normal" || value == "none") S.fontKerning = value; }
        }

        public double globalAlpha
        {
            get { return S.alpha; }
            set { if (Fin(value) && value >= 0 && value <= 1) S.alpha = value; }
        }

        /// globalCompositeOperation – támogatott: source-over, source-in, source-atop, destination-out, lighter, multiply, saturation (és a többi Skia-blendmód).
        public string globalCompositeOperation
        {
            get { return S.composite; }
            set
            {
                if (value == null || !Modes.TryGetValue(value, out var m)) return;
                S.composite = value;
                S.blend = m;
                S.unbounded = m == SKBlendMode.SrcIn || m == SKBlendMode.SrcOut || m == SKBlendMode.DstIn || m == SKBlendMode.DstATop || m == SKBlendMode.Src;
            }
        }

        public double shadowBlur
        {
            get { return S.shadowBlur; }
            set { if (Fin(value) && value >= 0) S.shadowBlur = value; }
        }

        public string shadowColor
        {
            get { return S.shadowCss; }
            set
            {
                if (!Css.ParseColor(value, out var r, out var g, out var b, out var a)) return;
                S.shR = r; S.shG = g; S.shB = b; S.shA = a;
                S.shadowCss = Css.FormatColor(r, g, b, a);
            }
        }

        public double shadowOffsetX
        {
            get { return S.shX; }
            set { if (Fin(value)) S.shX = value; }
        }

        public double shadowOffsetY
        {
            get { return S.shY; }
            set { if (Fin(value)) S.shY = value; }
        }

        /// filter – pl. "blur(4px)"; BR2-TODO: csak blur.
        public string filter
        {
            get { return S.filter; }
            set
            {
                if (value == null) return;
                string v = value.Trim().ToLowerInvariant();
                if (v == "none") { S.filter = "none"; S.blurPx = 0; return; }
                var m = System.Text.RegularExpressions.Regex.Match(v, @"^blur\(\s*([0-9]*\.?[0-9]+)\s*(px)?\s*\)$");
                if (!m.Success) return; // BR2-TODO: más szűrők (brightness, drop-shadow …) nincsenek
                S.filter = value.Trim();
                S.blurPx = double.Parse(m.Groups[1].Value, System.Globalization.CultureInfo.InvariantCulture);
            }
        }

        public bool imageSmoothingEnabled
        {
            get { return S.smoothing; }
            set { S.smoothing = value; }
        }

        public string imageSmoothingQuality
        {
            get { return S.smoothingQuality; }
            set { if (value == "low" || value == "medium" || value == "high") S.smoothingQuality = value; }
        }

        // ================================================================== állapot és transzformáció
        public void save()
        {
            _stack.Push(S.Clone());
            cv?.Save();
        }

        public void restore()
        {
            if (_stack.Count == 0) return;
            S = _stack.Pop();
            cv?.Restore();
        }

        public void translate(double x, double y)
        {
            if (!Fin(x, y)) return;
            S.m = S.m.Mul(new Mx(1, 0, 0, 1, x, y));
        }

        public void rotate(double angle)
        {
            if (!Fin(angle)) return;
            double c = Math.Cos(angle), s = Math.Sin(angle);
            S.m = S.m.Mul(new Mx(c, s, -s, c, 0, 0));
        }

        public void scale(double x, double y)
        {
            if (!Fin(x, y)) return;
            S.m = S.m.Mul(new Mx(x, 0, 0, y, 0, 0));
        }

        public void transform(double a, double b, double c, double d, double e, double f)
        {
            if (!Fin(a, b, c, d) || !Fin(e, f)) return;
            S.m = S.m.Mul(new Mx(a, b, c, d, e, f));
        }

        public void setTransform(double a, double b, double c, double d, double e, double f)
        {
            if (!Fin(a, b, c, d) || !Fin(e, f)) return;
            S.m = new Mx(a, b, c, d, e, f);
        }

        public void setTransform(DOMMatrix m)
        {
            if (m == null) { S.m = Mx.I; return; }
            setTransform(m.a, m.b, m.c, m.d, m.e, m.f);
        }

        public void resetTransform()
        {
            S.m = Mx.I;
        }

        public DOMMatrix getTransform()
        {
            return new DOMMatrix { a = S.m.a, b = S.m.b, c = S.m.c, d = S.m.d, e = S.m.e, f = S.m.f };
        }

        // ================================================================== útvonal (eszköztérben tárolva, mint a böngészőben)
        void DevMove(double x, double y)
        {
            _path.MoveTo((float)x, (float)y);
            _cx = _sx = x; _cy = _sy = y;
            _hasCur = true;
        }

        void DevLine(double x, double y)
        {
            if (!_hasCur) { DevMove(x, y); return; }
            _path.LineTo((float)x, (float)y);
            _cx = x; _cy = y;
        }

        void UMove(double x, double y)
        {
            S.m.Apply(x, y, out var X, out var Y);
            DevMove(X, Y);
        }

        void ULine(double x, double y)
        {
            S.m.Apply(x, y, out var X, out var Y);
            DevLine(X, Y);
        }

        public void beginPath()
        {
            _path.Dispose();
            _path = new SKPath();
            _hasCur = false;
        }

        public void closePath()
        {
            if (!_hasCur) return;
            _path.Close();
            _cx = _sx; _cy = _sy;
        }

        public void moveTo(double x, double y)
        {
            if (!Fin(x, y)) return;
            UMove(x, y);
        }

        public void lineTo(double x, double y)
        {
            if (!Fin(x, y)) return;
            ULine(x, y);
        }

        public void quadraticCurveTo(double cpx, double cpy, double x, double y)
        {
            if (!Fin(cpx, cpy, x, y)) return;
            if (!_hasCur) UMove(cpx, cpy);
            S.m.Apply(cpx, cpy, out var ax, out var ay);
            S.m.Apply(x, y, out var bx, out var by);
            _path.QuadTo((float)ax, (float)ay, (float)bx, (float)by);
            _cx = bx; _cy = by;
        }

        public void bezierCurveTo(double cp1x, double cp1y, double cp2x, double cp2y, double x, double y)
        {
            if (!Fin(cp1x, cp1y, cp2x, cp2y) || !Fin(x, y)) return;
            if (!_hasCur) UMove(cp1x, cp1y);
            S.m.Apply(cp1x, cp1y, out var ax, out var ay);
            S.m.Apply(cp2x, cp2y, out var bx, out var by);
            S.m.Apply(x, y, out var cx, out var cy);
            _path.CubicTo((float)ax, (float)ay, (float)bx, (float)by, (float)cx, (float)cy);
            _cx = cx; _cy = cy;
        }

        /// A böngésző (Chromium) szögkorrekciója: teljes kör, ha a különbség ≥ 2π, különben a megfelelő irányú maradék.
        static double Sweep(double start, double end, bool ccw)
        {
            if (!ccw && end - start >= TAU) return TAU;
            if (ccw && start - end >= TAU) return -TAU;
            double s = (end - start) % TAU;
            if (!ccw) { if (s < 0) s += TAU; }
            else { if (s > 0) s -= TAU; }
            return s;
        }

        static void EPt(double cx, double cy, double rx, double ry, double cr, double sr, double t, out double x, out double y)
        {
            double ct = Math.Cos(t), st = Math.Sin(t);
            x = cx + rx * ct * cr - ry * st * sr;
            y = cy + rx * ct * sr + ry * st * cr;
        }

        static void EDer(double rx, double ry, double cr, double sr, double t, out double dx, out double dy)
        {
            double ct = Math.Cos(t), st = Math.Sin(t);
            dx = -rx * st * cr - ry * ct * sr;
            dy = -rx * st * sr + ry * ct * cr;
        }

        /// Elforgatott ellipszisív felhasználói térben, köbös Bézier-szakaszokkal (≤ 90°), eszköztérbe képezve.
        void EllipseU(double cx, double cy, double rx, double ry, double rot, double start, double sweep)
        {
            double cr = Math.Cos(rot), sr = Math.Sin(rot);
            EPt(cx, cy, rx, ry, cr, sr, start, out var x0, out var y0);
            S.m.Apply(x0, y0, out var X0, out var Y0);
            if (_hasCur) { if (X0 != _cx || Y0 != _cy) DevLine(X0, Y0); }
            else DevMove(X0, Y0);
            if (sweep == 0) return;
            int n = Math.Max(1, (int)Math.Ceiling(Math.Abs(sweep) / (Math.PI / 2) - 1e-9));
            double dt = sweep / n;
            double k = 4.0 / 3.0 * Math.Tan(dt / 4);
            for (int i = 0; i < n; i++)
            {
                double t0 = start + i * dt, t1 = (i == n - 1) ? start + sweep : t0 + dt;
                EPt(cx, cy, rx, ry, cr, sr, t0, out var px0, out var py0);
                EDer(rx, ry, cr, sr, t0, out var dx0, out var dy0);
                EPt(cx, cy, rx, ry, cr, sr, t1, out var px1, out var py1);
                EDer(rx, ry, cr, sr, t1, out var dx1, out var dy1);
                S.m.Apply(px0 + k * dx0, py0 + k * dy0, out var c1x, out var c1y);
                S.m.Apply(px1 - k * dx1, py1 - k * dy1, out var c2x, out var c2y);
                S.m.Apply(px1, py1, out var ex, out var ey);
                _path.CubicTo((float)c1x, (float)c1y, (float)c2x, (float)c2y, (float)ex, (float)ey);
                _cx = ex; _cy = ey;
            }
        }

        public void arc(double x, double y, double radius, double startAngle, double endAngle, bool counterclockwise = false)
        {
            if (!Fin(x, y, radius, startAngle) || !Fin(endAngle)) return;
            if (radius < 0) throw new ArgumentOutOfRangeException(nameof(radius), "IndexSizeError: az arc sugara negatív (" + radius + ")");
            EllipseU(x, y, radius, radius, 0, startAngle, Sweep(startAngle, endAngle, counterclockwise));
        }

        public void arcTo(double x1, double y1, double x2, double y2, double radius)
        {
            if (!Fin(x1, y1, x2, y2) || !Fin(radius)) return;
            if (radius < 0) throw new ArgumentOutOfRangeException(nameof(radius), "IndexSizeError: az arcTo sugara negatív (" + radius + ")");
            if (!_hasCur) UMove(x1, y1);
            if (!S.m.Invert(out var inv)) { ULine(x1, y1); return; }
            inv.Apply(_cx, _cy, out var x0, out var y0);
            if ((x0 == x1 && y0 == y1) || (x1 == x2 && y1 == y2) || radius == 0) { ULine(x1, y1); return; }
            double v1x = x0 - x1, v1y = y0 - y1, v2x = x2 - x1, v2y = y2 - y1;
            double l1 = Math.Sqrt(v1x * v1x + v1y * v1y), l2 = Math.Sqrt(v2x * v2x + v2y * v2y);
            double cross = v1x * v2y - v1y * v2x;
            if (Math.Abs(cross) <= 1e-12 * l1 * l2) { ULine(x1, y1); return; }
            double cosA = (v1x * v2x + v1y * v2y) / (l1 * l2);
            double ang = Math.Acos(Math.Max(-1, Math.Min(1, cosA)));
            double dist = radius / Math.Tan(ang / 2);
            double u1x = v1x / l1, u1y = v1y / l1, u2x = v2x / l2, u2y = v2y / l2;
            double t1x = x1 + u1x * dist, t1y = y1 + u1y * dist;
            double t2x = x1 + u2x * dist, t2y = y1 + u2y * dist;
            double bx = u1x + u2x, by = u1y + u2y, bl = Math.Sqrt(bx * bx + by * by);
            bx /= bl; by /= bl;
            double cd = radius / Math.Sin(ang / 2);
            double ccx = x1 + bx * cd, ccy = y1 + by * cd;
            double a0 = Math.Atan2(t1y - ccy, t1x - ccx), a1 = Math.Atan2(t2y - ccy, t2x - ccx);
            double sw = a1 - a0;
            while (sw > Math.PI) sw -= TAU;
            while (sw < -Math.PI) sw += TAU;
            ULine(t1x, t1y);
            EllipseU(ccx, ccy, radius, radius, 0, a0, sw);
        }

        public void ellipse(double x, double y, double radiusX, double radiusY, double rotation, double startAngle, double endAngle, bool counterclockwise = false)
        {
            if (!Fin(x, y, radiusX, radiusY) || !Fin(rotation, startAngle) || !Fin(endAngle)) return;
            if (radiusX < 0 || radiusY < 0) throw new ArgumentOutOfRangeException(nameof(radiusX), "IndexSizeError: az ellipszis sugara negatív");
            EllipseU(x, y, radiusX, radiusY, rotation, startAngle, Sweep(startAngle, endAngle, counterclockwise));
        }

        public void rect(double x, double y, double w, double h)
        {
            if (!Fin(x, y, w, h)) return;
            UMove(x, y);
            ULine(x + w, y);
            ULine(x + w, y + h);
            ULine(x, y + h);
            closePath();
        }

        /// roundRect(x, y, w, h, r) – egy sugár.
        public void roundRect(double x, double y, double w, double h, double radius)
        {
            roundRect(x, y, w, h, new[] { radius });
        }

        /// roundRect(x, y, w, h, [r1, r2, …]) – 1–4 sugár, CSS-sorrendben.
        public void roundRect(double x, double y, double w, double h, params double[] radii)
        {
            if (!Fin(x, y, w, h)) return;
            if (radii == null || radii.Length == 0) radii = new[] { 0.0 };
            if (radii.Length > 4) throw new ArgumentOutOfRangeException(nameof(radii), "RangeError: a roundRect 1–4 sugarat fogad");
            foreach (var r in radii)
            {
                if (!Fin(r)) return;
                if (r < 0) throw new ArgumentOutOfRangeException(nameof(radii), "RangeError: a roundRect sugara negatív (" + r + ")");
            }
            double tl, tr, br, bl;
            switch (radii.Length)
            {
                case 1: tl = tr = br = bl = radii[0]; break;
                case 2: tl = br = radii[0]; tr = bl = radii[1]; break;
                case 3: tl = radii[0]; tr = bl = radii[1]; br = radii[2]; break;
                default: tl = radii[0]; tr = radii[1]; br = radii[2]; bl = radii[3]; break;
            }
            double ox = x, oy = y;
            if (w < 0) { x += w; w = -w; double t = tl; tl = tr; tr = t; t = bl; bl = br; br = t; }
            if (h < 0) { y += h; h = -h; double t = tl; tl = bl; bl = t; t = tr; tr = br; br = t; }
            double sc = 1;
            if (tl + tr > w && tl + tr > 0) sc = Math.Min(sc, w / (tl + tr));
            if (bl + br > w && bl + br > 0) sc = Math.Min(sc, w / (bl + br));
            if (tl + bl > h && tl + bl > 0) sc = Math.Min(sc, h / (tl + bl));
            if (tr + br > h && tr + br > 0) sc = Math.Min(sc, h / (tr + br));
            if (sc < 1) { tl *= sc; tr *= sc; br *= sc; bl *= sc; }
            UMove(x + tl, y);
            ULine(x + w - tr, y);
            if (tr > 0) EllipseU(x + w - tr, y + tr, tr, tr, 0, -Math.PI / 2, Math.PI / 2);
            ULine(x + w, y + h - br);
            if (br > 0) EllipseU(x + w - br, y + h - br, br, br, 0, 0, Math.PI / 2);
            ULine(x + bl, y + h);
            if (bl > 0) EllipseU(x + bl, y + h - bl, bl, bl, 0, Math.PI / 2, Math.PI / 2);
            ULine(x, y + tl);
            if (tl > 0) EllipseU(x + tl, y + tl, tl, tl, 0, Math.PI, Math.PI / 2);
            closePath();
            UMove(ox, oy);
        }

        static SKPathFillType Rule(string fillRule) => fillRule == "evenodd" ? SKPathFillType.EvenOdd : SKPathFillType.Winding;

        /// fill("nonzero" | "evenodd").
        public void fill(string fillRule = "nonzero")
        {
            DrawDevPath(_path, Rule(fillRule), S.fill, false);
        }

        public void stroke()
        {
            DrawDevPath(_path, SKPathFillType.Winding, S.stroke, true);
        }

        public void clip(string fillRule = "nonzero")
        {
            var c = cv;
            S.clipped = true;
            if (c == null) return;
            using (var cp = new SKPath(_path))
            {
                cp.FillType = Rule(fillRule);
                c.ResetMatrix();
                c.ClipPath(cp, SKClipOperation.Intersect, true);
            }
        }

        public bool isPointInPath(double x, double y, string fillRule = "nonzero")
        {
            if (!Fin(x, y)) return false;
            using (var cp = new SKPath(_path))
            {
                cp.FillType = Rule(fillRule);
                return cp.Contains((float)x, (float)y);
            }
        }

        public void setLineDash(params double[] segments)
        {
            if (segments == null) segments = new double[0];
            foreach (var s in segments) if (!Fin(s) || s < 0) return;
            if (segments.Length % 2 == 1)
            {
                var d = new double[segments.Length * 2];
                Array.Copy(segments, 0, d, 0, segments.Length);
                Array.Copy(segments, 0, d, segments.Length, segments.Length);
                S.dash = d;
            }
            else S.dash = (double[])segments.Clone();
        }

        public List<double> getLineDash()
        {
            return new List<double>(S.dash);
        }

        // ================================================================== rajzolás
        SKFilterQuality Quality()
        {
            if (!S.smoothing) return SKFilterQuality.None;
            if (S.smoothingQuality == "high") return SKFilterQuality.High;
            if (S.smoothingQuality == "medium") return SKFilterQuality.Medium;
            return SKFilterQuality.Low;
        }

        SKPaint MakePaint(Src src, bool stroke)
        {
            var p = new SKPaint { IsAntialias = true, Style = stroke ? SKPaintStyle.Stroke : SKPaintStyle.Fill, FilterQuality = Quality() };
            if (src.grad != null)
            {
                var sh = src.grad.MakeShader();
                if (sh == null) p.Color = new SKColor(0, 0, 0, 0);
                else { p.Shader = sh; p.Color = new SKColor(255, 255, 255, B(S.alpha)); }
            }
            else if (src.pat != null)
            {
                var sh = src.pat.MakeShader();
                if (sh == null) p.Color = new SKColor(0, 0, 0, 0);
                else { p.Shader = sh; p.Color = new SKColor(255, 255, 255, B(S.alpha)); }
            }
            else
            {
                p.Color = new SKColor(B(src.r), B(src.g), B(src.b), B(src.a * S.alpha));
            }
            if (stroke)
            {
                p.StrokeWidth = (float)S.lineWidth;
                p.StrokeCap = S.lineCap == "round" ? SKStrokeCap.Round : S.lineCap == "square" ? SKStrokeCap.Square : SKStrokeCap.Butt;
                p.StrokeJoin = S.lineJoin == "round" ? SKStrokeJoin.Round : S.lineJoin == "bevel" ? SKStrokeJoin.Bevel : SKStrokeJoin.Miter;
                p.StrokeMiter = (float)S.miterLimit;
                if (S.dash.Length > 0)
                {
                    double sum = 0;
                    var iv = new float[S.dash.Length];
                    for (int i = 0; i < iv.Length; i++) { iv[i] = (float)S.dash[i]; sum += S.dash[i]; }
                    if (sum > 0) p.PathEffect = SKPathEffect.CreateDash(iv, (float)S.dashOffset);
                }
            }
            return p;
        }

        static void FreePaint(SKPaint p)
        {
            if (p == null) return;
            var sh = p.Shader;
            var pe = p.PathEffect;
            p.Shader = null;
            p.PathEffect = null;
            sh?.Dispose();
            pe?.Dispose();
            p.Dispose();
        }

        bool ShadowOn => S.shA > 0 && (S.shadowBlur > 0 || S.shX != 0 || S.shY != 0);

        /// A közös rajzolási lépés: árnyék, szűrő (blur) és a „korlátlan” keverési módok (source-in, copy …) rétegen át,
        /// a többi közvetlenül. Az árnyék eltolása és elmosása eszköztérben értendő (a transzformáció nem hat rá), mint a böngészőben.
        void Render(SKPaint p, Mx m, Action<SKCanvas, SKPaint> draw) { Render(p, m, draw, null); }
        /// devBounds: a rajzolt alakzat eszköztérbeli befoglalója – ha megvan, az árnyék/elmosás rétege csak akkora (2026-12-16:
        /// a teljes vásznas réteg + elmosás a Questen egy 1024×1180-as kijelzőn ~15 ms volt egyetlen kis jelért).
        void Render(SKPaint p, Mx m, Action<SKCanvas, SKPaint> draw, SKRect? devBounds)
        {
            var c = cv;
            if (c == null) return;
            bool shadow = ShadowOn;
            bool blur = S.blurPx > 0;
            if (shadow || blur || S.unbounded)
            {
                SKImageFilter f = null;
                if (blur) f = SKImageFilter.CreateBlur((float)S.blurPx, (float)S.blurPx);
                if (shadow)
                {
                    float sig = (float)(S.shadowBlur / 2);
                    var sc = new SKColor(B(S.shR), B(S.shG), B(S.shB), B(S.shA));
                    f = SKImageFilter.CreateDropShadow((float)S.shX, (float)S.shY, sig, sig, sc, f);
                }
                using (var lp = new SKPaint())
                {
                    lp.BlendMode = S.blend;
                    lp.ImageFilter = f;
                    c.ResetMatrix();
                    if (devBounds.HasValue && !S.unbounded)
                    {
                        var r = devBounds.Value; float grow = (float)(S.shadowBlur * 1.6 + S.blurPx * 3 + Math.Abs(S.shX) + Math.Abs(S.shY) + S.lineWidth * Math.Max(1, Math.Abs(m.Sk.ScaleX)) + 4);
                        r.Inflate(grow, grow);
                        c.SaveLayer(r, lp);
                    }
                    else c.SaveLayer(lp);
                    c.SetMatrix(m.Sk);
                    p.BlendMode = SKBlendMode.SrcOver;
                    draw(c, p);
                    c.Restore();
                    lp.ImageFilter = null;
                }
                f?.Dispose();
            }
            else
            {
                p.BlendMode = S.blend;
                c.SetMatrix(m.Sk);
                draw(c, p);
            }
        }

        /// Eszköztérbeli útvonal rajzolása: visszaképezzük az aktuális felhasználói térbe, és az aktuális mátrixszal rajzoljuk
        /// (így a vonalvastagság, a szaggatás és a színátmenet a rajzoláskori transzformációt követi).
        void DrawDevPath(SKPath dev, SKPathFillType ft, Src src, bool stroke)
        {
            if (cv == null) return;
            if (!S.m.Invert(out var inv)) return;
            using (var up = new SKPath(dev))
            {
                up.Transform(inv.Sk);
                up.FillType = ft;
                var p = MakePaint(src, stroke);
                try { Render(p, S.m, (k, pp) => k.DrawPath(up, pp), dev.Bounds); }
                finally { FreePaint(p); }
            }
        }

        static SKPath RectPath(double x, double y, double w, double h)
        {
            var p = new SKPath();
            p.MoveTo((float)x, (float)y);
            p.LineTo((float)(x + w), (float)y);
            p.LineTo((float)(x + w), (float)(y + h));
            p.LineTo((float)x, (float)(y + h));
            p.Close();
            return p;
        }

        public void fillRect(double x, double y, double w, double h)
        {
            if (cv == null || !Fin(x, y, w, h)) return;
            if (w == 0 || h == 0) return;
            using (var up = RectPath(x, y, w, h))
            {
                var p = MakePaint(S.fill, false);
                try { Render(p, S.m, (k, pp) => k.DrawPath(up, pp), S.m.Sk.MapRect(up.Bounds)); }
                finally { FreePaint(p); }
            }
        }

        public void strokeRect(double x, double y, double w, double h)
        {
            if (cv == null || !Fin(x, y, w, h)) return;
            if (w == 0 && h == 0) return;
            SKPath up;
            if (w == 0 || h == 0)
            {
                up = new SKPath();
                up.MoveTo((float)x, (float)y);
                up.LineTo((float)(x + w), (float)(y + h));
            }
            else up = RectPath(x, y, w, h);
            using (up)
            {
                var p = MakePaint(S.stroke, true);
                try { Render(p, S.m, (k, pp) => k.DrawPath(up, pp), S.m.Sk.MapRect(up.Bounds)); }
                finally { FreePaint(p); }
            }
        }

        public void clearRect(double x, double y, double w, double h)
        {
            var c = cv;
            if (c == null || !Fin(x, y, w, h)) return;
            if (w == 0 || h == 0) return;
            // Gyors út: a teljes vászon törlése vágás és transzformáció nélkül.
            if (!S.clipped && S.m.IsIdentity && x <= 0 && y <= 0 && x + w >= canvas.width && y + h >= canvas.height && w > 0 && h > 0)
            {
                Array.Clear(canvas.pixels, 0, canvas.pixels.Length);
                return;
            }
            using (var up = RectPath(x, y, w, h))
            using (var p = new SKPaint { IsAntialias = true, BlendMode = SKBlendMode.Clear, Style = SKPaintStyle.Fill })
            {
                c.SetMatrix(S.m.Sk);
                c.DrawPath(up, p);
            }
        }

        // ================================================================== színátmenet, minta
        public CanvasGradient createLinearGradient(double x0, double y0, double x1, double y1)
        {
            if (!Fin(x0, y0, x1, y1)) throw new ArgumentException("TypeError: createLinearGradient – nem véges paraméter");
            return new CanvasGradient { kind = 0, x0 = x0, y0 = y0, x1 = x1, y1 = y1 };
        }

        public CanvasGradient createRadialGradient(double x0, double y0, double r0, double x1, double y1, double r1)
        {
            if (!Fin(x0, y0, r0, x1) || !Fin(y1, r1)) throw new ArgumentException("TypeError: createRadialGradient – nem véges paraméter");
            if (r0 < 0 || r1 < 0) throw new ArgumentOutOfRangeException(nameof(r0), "IndexSizeError: negatív sugár");
            return new CanvasGradient { kind = 1, x0 = x0, y0 = y0, r0 = r0, x1 = x1, y1 = y1, r1 = r1 };
        }

        public CanvasGradient createConicGradient(double startAngle, double x, double y)
        {
            if (!Fin(startAngle, x) || !Fin(y)) throw new ArgumentException("TypeError: createConicGradient – nem véges paraméter");
            return new CanvasGradient { kind = 2, angle = startAngle, x0 = x, y0 = y };
        }

        /// createPattern(kép, "repeat" | "repeat-x" | "repeat-y" | "no-repeat").
        public CanvasPattern createPattern(HtmlElement image, string repetition)
        {
            if (image == null) throw new ArgumentNullException(nameof(image), "TypeError: createPattern – nincs kép");
            if (string.IsNullOrEmpty(repetition)) repetition = "repeat";
            SKShaderTileMode tx, ty;
            switch (repetition)
            {
                case "repeat": tx = ty = SKShaderTileMode.Repeat; break;
                case "repeat-x": tx = SKShaderTileMode.Repeat; ty = SKShaderTileMode.Decal; break;
                case "repeat-y": tx = SKShaderTileMode.Decal; ty = SKShaderTileMode.Repeat; break;
                case "no-repeat": tx = ty = SKShaderTileMode.Decal; break;
                default: throw new ArgumentException("SyntaxError: createPattern – ismeretlen ismétlés: " + repetition);
            }
            var img = CanvasImages.Acquire(image, out bool owned);
            if (img == null) return null;
            // A minta a létrehozáskori képet használja (vászonnál pillanatkép), mint a böngésző.
            if (!owned) img = SKImage.FromBitmap(SKBitmap.FromImage(img)) ?? img;
            return new CanvasPattern { image = img, tx = tx, ty = ty };
        }

        // ================================================================== képek
        public void drawImage(HtmlElement image, double dx, double dy)
        {
            DrawImg(image, false, 0, 0, 0, 0, false, dx, dy, 0, 0);
        }

        public void drawImage(HtmlElement image, double dx, double dy, double dw, double dh)
        {
            DrawImg(image, false, 0, 0, 0, 0, true, dx, dy, dw, dh);
        }

        public void drawImage(HtmlElement image, double sx, double sy, double sw, double sh, double dx, double dy, double dw, double dh)
        {
            DrawImg(image, true, sx, sy, sw, sh, true, dx, dy, dw, dh);
        }

        void DrawImg(HtmlElement image, bool hasSrc, double sx, double sy, double sw, double sh, bool hasDst, double dx, double dy, double dw, double dh)
        {
            if (image == null) throw new ArgumentNullException(nameof(image), "TypeError: drawImage – nincs kép");
            if (cv == null) return;
            var img = CanvasImages.Acquire(image, out bool owned);
            if (img == null) return; // még nincs betöltve – a böngésző sem rajzol
            try
            {
                double iw = img.Width, ih = img.Height;
                if (!hasSrc) { sx = 0; sy = 0; sw = iw; sh = ih; }
                if (!hasDst) { dw = sw; dh = sh; }
                if (!Fin(sx, sy, sw, sh) || !Fin(dx, dy, dw, dh)) return;
                if (sw < 0) { sx += sw; sw = -sw; }
                if (sh < 0) { sy += sh; sh = -sh; }
                if (dw < 0) { dx += dw; dw = -dw; }
                if (dh < 0) { dy += dh; dh = -dh; }
                if (sw == 0 || sh == 0) return;
                double scx = dw / sw, scy = dh / sh;
                if (sx < 0) { dx += -sx * scx; dw -= -sx * scx; sw += sx; sx = 0; }
                if (sy < 0) { dy += -sy * scy; dh -= -sy * scy; sh += sy; sy = 0; }
                if (sx + sw > iw) { double o = sx + sw - iw; dw -= o * scx; sw = iw - sx; }
                if (sy + sh > ih) { double o = sy + sh - ih; dh -= o * scy; sh = ih - sy; }
                if (sw <= 0 || sh <= 0 || dw <= 0 || dh <= 0) return;
                var srcR = new SKRect((float)sx, (float)sy, (float)(sx + sw), (float)(sy + sh));
                var dstR = new SKRect((float)dx, (float)dy, (float)(dx + dw), (float)(dy + dh));
                using (var p = new SKPaint { IsAntialias = true, FilterQuality = Quality(), Color = new SKColor(255, 255, 255, B(S.alpha)) })
                {
                    Render(p, S.m, (k, pp) => k.DrawImage(img, srcR, dstR, pp));
                }
            }
            finally
            {
                if (owned) img.Dispose();
            }
        }

        // ================================================================== pixelek
        /// Előszorzottból nem előszorzottba (a Skia kerekítésével).
        internal static void Unpremul(byte[] src, int si, byte[] dst, int di)
        {
            int a = src[si + 3];
            if (a == 255) { dst[di] = src[si]; dst[di + 1] = src[si + 1]; dst[di + 2] = src[si + 2]; dst[di + 3] = 255; return; }
            if (a == 0) { dst[di] = 0; dst[di + 1] = 0; dst[di + 2] = 0; dst[di + 3] = 0; return; }
            int h = a / 2;
            dst[di] = (byte)Math.Min(255, (src[si] * 255 + h) / a);
            dst[di + 1] = (byte)Math.Min(255, (src[si + 1] * 255 + h) / a);
            dst[di + 2] = (byte)Math.Min(255, (src[si + 2] * 255 + h) / a);
            dst[di + 3] = (byte)a;
        }

        /// Nem előszorzottból előszorzottba.
        internal static void Premul(byte[] src, int si, byte[] dst, int di)
        {
            int a = src[si + 3];
            if (a == 255) { dst[di] = src[si]; dst[di + 1] = src[si + 1]; dst[di + 2] = src[si + 2]; dst[di + 3] = 255; return; }
            if (a == 0) { dst[di] = 0; dst[di + 1] = 0; dst[di + 2] = 0; dst[di + 3] = 0; return; }
            dst[di] = (byte)((src[si] * a + 127) / 255);
            dst[di + 1] = (byte)((src[si + 1] * a + 127) / 255);
            dst[di + 2] = (byte)((src[si + 2] * a + 127) / 255);
            dst[di + 3] = (byte)a;
        }

        public ImageData createImageData(double width, double height)
        {
            if (!Fin(width, height)) throw new ArgumentException("TypeError: createImageData – nem véges méret");
            int w = (int)Math.Abs(Math.Truncate(width)), h = (int)Math.Abs(Math.Truncate(height));
            if (w == 0 || h == 0) throw new ArgumentOutOfRangeException(nameof(width), "IndexSizeError: createImageData – 0 méret");
            return new ImageData(w, h);
        }

        public ImageData getImageData(double x, double y, double width, double height)
        {
            if (!Fin(x, y, width, height)) throw new ArgumentException("TypeError: getImageData – nem véges paraméter");
            int sx = (int)Math.Truncate(x), sy = (int)Math.Truncate(y), sw = (int)Math.Truncate(width), sh = (int)Math.Truncate(height);
            if (sw == 0 || sh == 0) throw new ArgumentOutOfRangeException(nameof(width), "IndexSizeError: getImageData – 0 méret");
            if (sw < 0) { sx += sw; sw = -sw; }
            if (sh < 0) { sy += sh; sh = -sh; }
            var img = new ImageData(sw, sh);
            var px = canvas.pixels;
            if (px == null) return img;
            int W = canvas.width, H = canvas.height;
            for (int row = 0; row < sh; row++)
            {
                int yy = sy + row;
                if (yy < 0 || yy >= H) continue;
                for (int col = 0; col < sw; col++)
                {
                    int xx = sx + col;
                    if (xx < 0 || xx >= W) continue;
                    Unpremul(px, (yy * W + xx) * 4, img.data, (row * sw + col) * 4);
                }
            }
            return img;
        }

        /// putImageData – a transzformáció, az alfa, a keverés és a vágás nem hat rá (közvetlen pixelírás), mint a böngészőben.
        public void putImageData(ImageData data, double dx, double dy)
        {
            if (data == null) throw new ArgumentNullException(nameof(data), "TypeError: putImageData – nincs adat");
            if (!Fin(dx, dy)) return;
            var px = canvas.pixels;
            if (px == null) return;
            int ox = (int)Math.Truncate(dx), oy = (int)Math.Truncate(dy);
            int W = canvas.width, H = canvas.height;
            int sw = data.width, sh = data.height;
            if (data.data == null || data.data.Length < sw * sh * 4) return;
            for (int row = 0; row < sh; row++)
            {
                int yy = oy + row;
                if (yy < 0 || yy >= H) continue;
                for (int col = 0; col < sw; col++)
                {
                    int xx = ox + col;
                    if (xx < 0 || xx >= W) continue;
                    Premul(data.data, (row * sw + col) * 4, px, (yy * W + xx) * 4);
                }
            }
        }
    }
}
