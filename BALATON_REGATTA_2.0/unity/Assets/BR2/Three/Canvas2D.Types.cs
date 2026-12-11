// FILE: Assets/BR2/Three/Canvas2D.Types.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: Canvas 2D segédtípusok (CanvasGradient, CanvasPattern, TextMetrics, ImageData, DOMMatrix)
// és a képforrás-regiszter (drawImage/createPattern forrása: másik vászon, betöltött kép, Unity-textúra).
using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using SkiaSharp;

namespace Zephyr.BR2.Three
{
    /// CanvasGradient.
    public sealed class CanvasGradient
    {
        /// 0: lineáris, 1: kétpontos radiális, 2: kúpos.
        internal int kind;
        internal double x0, y0, r0, x1, y1, r1, angle;
        readonly List<double> _off = new List<double>();
        readonly List<SKColor> _col = new List<SKColor>();

        /// addColorStop(0..1, CSS-szín).
        public void addColorStop(double offset, string color)
        {
            if (double.IsNaN(offset) || double.IsInfinity(offset) || offset < 0 || offset > 1)
                throw new ArgumentOutOfRangeException(nameof(offset), "IndexSizeError: a színátmenet pontja 0..1 közé essen (" + offset + ")");
            if (!Css.ParseColor(color, out var r, out var g, out var b, out var a))
                throw new ArgumentException("SyntaxError: érvénytelen szín: " + color);
            var c = new SKColor(Byte(r), Byte(g), Byte(b), Byte(a));
            int i = _off.Count;
            while (i > 0 && _off[i - 1] > offset) i--; // stabil beszúrás: azonos pont a korábbi mögé
            _off.Insert(i, offset);
            _col.Insert(i, c);
        }

        static byte Byte(double v) => (byte)(!(v > 0) ? 0 : v >= 1 ? 255 : Math.Round(v * 255));

        /// Skia-shader felhasználói térben; null = átlátszó fekete (nincs pont, vagy elfajult színátmenet).
        internal SKShader MakeShader()
        {
            if (_off.Count == 0) return null;
            var offs = new List<float>();
            var cols = new List<SKColor>();
            if (_off[0] > 0) { offs.Add(0); cols.Add(_col[0]); }
            for (int i = 0; i < _off.Count; i++) { offs.Add((float)_off[i]); cols.Add(_col[i]); }
            if (_off[_off.Count - 1] < 1) { offs.Add(1); cols.Add(_col[_col.Count - 1]); }
            if (offs.Count == 1) { offs.Add(1); cols.Add(cols[0]); }
            var o = offs.ToArray();
            var c = cols.ToArray();
            switch (kind)
            {
                case 0:
                    if (x0 == x1 && y0 == y1) return null;
                    return SKShader.CreateLinearGradient(new SKPoint((float)x0, (float)y0), new SKPoint((float)x1, (float)y1), c, o, SKShaderTileMode.Clamp);
                case 1:
                    if (x0 == x1 && y0 == y1 && r0 == r1) return null;
                    return SKShader.CreateTwoPointConicalGradient(new SKPoint((float)x0, (float)y0), (float)r0, new SKPoint((float)x1, (float)y1), (float)r1, c, o, SKShaderTileMode.Clamp);
                default:
                    var lm = SKMatrix.CreateRotation((float)angle, (float)x0, (float)y0);
                    return SKShader.CreateSweepGradient(new SKPoint((float)x0, (float)y0), c, o, lm);
            }
        }
    }

    /// CanvasPattern.
    public sealed class CanvasPattern
    {
        internal SKImage image;
        internal SKShaderTileMode tx = SKShaderTileMode.Repeat, ty = SKShaderTileMode.Repeat;
        internal SKMatrix local = SKMatrix.CreateIdentity();

        public void setTransform(DOMMatrix m)
        {
            if (m == null) { local = SKMatrix.CreateIdentity(); return; }
            local = new SKMatrix((float)m.a, (float)m.c, (float)m.e, (float)m.b, (float)m.d, (float)m.f, 0, 0, 1);
        }

        internal SKShader MakeShader()
        {
            if (image == null) return null;
            return image.ToShader(tx, ty, local);
        }
    }

    /// TextMetrics (measureText eredménye).
    public sealed class TextMetrics
    {
        public double width;
        public double actualBoundingBoxLeft, actualBoundingBoxRight, actualBoundingBoxAscent, actualBoundingBoxDescent;
        public double fontBoundingBoxAscent, fontBoundingBoxDescent;
    }

    /// ImageData – data: RGBA bájtok (Uint8ClampedArray → byte[]), nem előszorzott alfával.
    public sealed class ImageData
    {
        public int width, height;
        public byte[] data;
        public string colorSpace = "srgb";

        public ImageData(int width, int height)
        {
            if (width <= 0 || height <= 0) throw new ArgumentOutOfRangeException(nameof(width), "IndexSizeError: ImageData mérete pozitív legyen");
            this.width = width;
            this.height = height;
            data = new byte[width * height * 4];
        }

        public ImageData(byte[] data, int width, int height)
        {
            if (data == null) throw new ArgumentNullException(nameof(data));
            if (width <= 0 || height <= 0) throw new ArgumentOutOfRangeException(nameof(width), "IndexSizeError: ImageData mérete pozitív legyen");
            if (data.Length != width * height * 4) throw new ArgumentException("IndexSizeError: az adat hossza nem width*height*4");
            this.width = width;
            this.height = height;
            this.data = data;
        }
    }

    /// DOMMatrix (2D rész: a, b, c, d, e, f).
    public sealed class DOMMatrix
    {
        public double a = 1, b, c, d = 1, e, f;
    }

    /// A rajzolható képforrások regisztere. A <canvas> közvetlenül forrás; a betöltött képet (Image, Dom.cs) a betöltő itt jegyzi be
    /// (SetEncoded: png/jpg/webp bájtok; SetRgba: nyers pixelek; SetFromTexture: olvasható Unity-textúra).
    internal static class CanvasImages
    {
        sealed class Holder { public SKImage img; }
        static readonly ConditionalWeakTable<HtmlElement, Holder> _table = new ConditionalWeakTable<HtmlElement, Holder>();

        internal static void Set(HtmlElement el, SKImage img)
        {
            if (el == null) return;
            var h = _table.GetOrCreateValue(el);
            if (h.img != null && h.img != img) h.img.Dispose();
            h.img = img;
        }

        /// Kódolt kép (png/jpg/webp) – Skia-dekódolással. Sikertelen → false.
        internal static bool SetEncoded(HtmlElement el, byte[] fileBytes)
        {
            if (el == null || fileBytes == null || fileBytes.Length == 0) return false;
            SKImage img;
            using (var data = SKData.CreateCopy(fileBytes))
            {
                img = SKImage.FromEncodedData(data);
            }
            if (img == null) return false;
            // A dekódolt pixeleket azonnal előállítjuk (raster), hogy a rajzolás ne dekódoljon újra.
            var raster = img.ToRasterImage();
            if (raster != null && raster != img) { img.Dispose(); img = raster; }
            Set(el, img);
            return true;
        }

        /// Nyers RGBA (felülről lefelé), alapból nem előszorzott alfával.
        internal static bool SetRgba(HtmlElement el, byte[] rgba, int w, int h, bool premultiplied = false)
        {
            if (el == null || rgba == null || w <= 0 || h <= 0 || rgba.Length < w * h * 4) return false;
            var info = new SKImageInfo(w, h, SKColorType.Rgba8888, premultiplied ? SKAlphaType.Premul : SKAlphaType.Unpremul);
            var hnd = GCHandle.Alloc(rgba, GCHandleType.Pinned);
            try
            {
                var img = SKImage.FromPixelCopy(info, hnd.AddrOfPinnedObject(), w * 4);
                if (img == null) return false;
                Set(el, img);
                return true;
            }
            finally { hnd.Free(); }
        }

        /// Olvasható Unity-textúrából (a sorrend megfordítva: a Unity alulról felfelé tárol).
        internal static bool SetFromTexture(HtmlElement el, UnityEngine.Texture2D tex)
        {
            if (el == null || tex == null) return false;
            if (!tex.isReadable)
            {
                UnityEngine.Debug.LogWarning("BR2 Canvas2D: a textúra nem olvasható (Read/Write kell): " + tex.name);
                return false;
            }
            var px = tex.GetPixels32();
            int w = tex.width, h = tex.height;
            var buf = new byte[w * h * 4];
            for (int y = 0; y < h; y++)
            {
                int src = (h - 1 - y) * w, dst = y * w * 4;
                for (int x = 0; x < w; x++)
                {
                    var c = px[src + x];
                    int d = dst + x * 4;
                    buf[d] = c.r; buf[d + 1] = c.g; buf[d + 2] = c.b; buf[d + 3] = c.a;
                }
            }
            return SetRgba(el, buf, w, h, false);
        }

        internal static void Clear(HtmlElement el)
        {
            if (el == null) return;
            if (_table.TryGetValue(el, out var h))
            {
                h.img?.Dispose();
                h.img = null;
                _table.Remove(el);
            }
        }

        /// A rajzoláshoz használható kép. Vászonnál friss másolat (owned = true, a hívó dobja el), különben a regisztrált kép.
        internal static SKImage Acquire(HtmlElement el, out bool owned)
        {
            owned = false;
            if (el == null) return null;
            if (el is HtmlCanvas cvs)
            {
                var img = cvs.SnapshotImage();
                owned = img != null;
                return img;
            }
            if (_table.TryGetValue(el, out var h)) return h.img;
            return null;
        }
    }
}
