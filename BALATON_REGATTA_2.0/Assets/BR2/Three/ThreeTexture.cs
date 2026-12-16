// FILE: Assets/BR2/Three/ThreeTexture.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: textúrák (Texture, CanvasTexture, DataTexture) és a TextureLoader.
// A feltöltés a three.js szabályát követi: version == 0 → még nincs feltöltve (üres textúra); verzióváltáskor újra feltölt.
// Sorrend-szabály (WebGL): flipY = false → az adat első sora a v = 0 (alul); flipY = true → az első sor kerül felülre.
// A vászon (HtmlCanvas.uploadTo) a Unity-szokás szerint tölt (a kép teteje v = 1-nél) – ez a flipY = true eset.
using System;
using System.Collections.Generic;
using System.Text;
using U = UnityEngine;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        /// THREE.Texture. A colorSpace = SRGBColorSpace → sRGB-mintavétel (Unity: sRGB textúra); alapból NoColorSpace (lineáris).
        public class Texture
        {
            public int id { get; }
            public string uuid { get; }
            public string name = "";
            /// image – HtmlCanvas, Image vagy DataImage.
            public object image;
            public int mapping = UVMapping;
            public int wrapS = ClampToEdgeWrapping, wrapT = ClampToEdgeWrapping;
            public int magFilter = LinearFilter, minFilter = LinearMipmapLinearFilter;
            public double anisotropy = 1;
            public int format = RGBAFormat;
            public int type = UnsignedByteType;
            public readonly Vector2 offset, repeat, center;
            public double rotation;
            public bool matrixAutoUpdate = true;
            public readonly Matrix3 matrix;
            public bool generateMipmaps = true;
            public bool premultiplyAlpha;
            public bool flipY = true;
            public string colorSpace = NoColorSpace;
            public JsObj userData;
            public int version;
            public bool isTexture => true;
            public virtual bool isCanvasTexture => false;
            public virtual bool isDataTexture => false;

            int _upVersion = -1;
            bool _owns, _uFloat, _uMips, _uLinear;
            int _uW, _uH;

            public Texture(object image = null)
            {
                id = ThreeUtil.NextTex();
                uuid = ThreeUtil.Uuid();
                this.image = image;
                offset = new Vector2(0, 0);
                repeat = new Vector2(1, 1);
                center = new Vector2(0, 0);
                matrix = new Matrix3();
                userData = new JsObj();
            }

            /// needsUpdate = true → újra feltölti a képet a Unity-textúrába (vászonnál újrarajzolás után kell).
            public bool needsUpdate { set { if (value) version++; } }

            public void updateMatrix()
            {
                matrix.setUvTransform(offset.x, offset.y, repeat.x, repeat.y, rotation, center.x, center.y);
            }

            /// clone() – new this.constructor().copy(this).
            public virtual Texture clone()
            {
                Texture t;
                if (this is CanvasTexture) t = new CanvasTexture(image as HtmlElement);
                else if (this is DataTexture) t = new DataTexture(true);
                else t = new Texture();
                return t.copy(this);
            }

            /// copy(forrás) – a képforrás közös (mint a three.js source), a beállítások másolva, needsUpdate = true.
            public Texture copy(Texture source)
            {
                if (source == null) return this;
                name = source.name;
                image = source.image;
                mapping = source.mapping;
                wrapS = source.wrapS;
                wrapT = source.wrapT;
                magFilter = source.magFilter;
                minFilter = source.minFilter;
                anisotropy = source.anisotropy;
                format = source.format;
                type = source.type;
                offset.copy(source.offset);
                repeat.copy(source.repeat);
                center.copy(source.center);
                rotation = source.rotation;
                matrixAutoUpdate = source.matrixAutoUpdate;
                matrix.copy(source.matrix);
                generateMipmaps = source.generateMipmaps;
                premultiplyAlpha = source.premultiplyAlpha;
                flipY = source.flipY;
                colorSpace = source.colorSpace;
                userData = ThreeUtil.DeepJson(source.userData);
                needsUpdate = true;
                return this;
            }

            /// dispose – a Unity-textúra felszabadítása (újrahasználatkor újra feltöltődik, mint a three.js-ben).
            public void dispose()
            {
                if (_stage != null) { ThreeUtil.Destroy(_stage); _stage = null; }
                ReleaseOwned();
                unityTexture = null;
                _upVersion = -1;
            }

            /// A Unity-oldali textúra.
            public U.Texture unityTexture { get; internal set; }

            // ------------------------------------------------------------------ belső: feltöltés
            /// A Unity-textúra (feltöltés, ha a verzió változott). version == 0 vagy még be nem töltött kép → null / a régi.
            static readonly System.Diagnostics.Stopwatch _upSw = System.Diagnostics.Stopwatch.StartNew(); public static double dbgUpT, dbgUpMax; public static int dbgUpN;
            internal U.Texture EnsureUnity()
            {
                if (version == 0) return null;
                if (_upVersion == version) return unityTexture;
                bool done; double u0 = _upSw.Elapsed.TotalMilliseconds;
                try { done = UploadNow(); }
                catch (Exception e) { U.Debug.LogException(e); done = true; }
                if (done) _upVersion = version;
                { double d = _upSw.Elapsed.TotalMilliseconds - u0; dbgUpT += d; dbgUpN++; if (d > dbgUpMax) dbgUpMax = d; }
                return unityTexture;
            }

            static bool UsesMips(int minF) { return minF != NearestFilter && minF != LinearFilter; }

            static U.TextureWrapMode Wrap(int w)
            {
                if (w == RepeatWrapping) return U.TextureWrapMode.Repeat;
                if (w == MirroredRepeatWrapping) return U.TextureWrapMode.Mirror;
                return U.TextureWrapMode.Clamp;
            }

            /// Mintavételi beállítások. BR2-TODO: Unity-ben a nagyító és kicsinyítő szűrő közös (Nearest nagyítás → Point).
            internal void ApplySampler(U.Texture t)
            {
                if (t == null) return;
                t.wrapModeU = Wrap(wrapS);
                t.wrapModeV = Wrap(wrapT);
                if (magFilter == NearestFilter) t.filterMode = U.FilterMode.Point;
                else if (minFilter == LinearMipmapLinearFilter || minFilter == NearestMipmapLinearFilter) t.filterMode = U.FilterMode.Trilinear;
                else t.filterMode = U.FilterMode.Bilinear;
                t.anisoLevel = (int)Math.Max(1, Math.Round(anisotropy));
            }

            U.Texture2D _stage; bool _stageSrgb; static bool cvGpuMips = true;
            void ReleaseOwned()
            {
                if (_owns && unityTexture != null) ThreeUtil.Destroy(unityTexture);
                _owns = false;
            }

            void UseExternal(U.Texture ut)
            {
                if (!ReferenceEquals(unityTexture, ut)) ReleaseOwned();
                unityTexture = ut;
                _owns = false;
                ApplySampler(ut);
            }

            U.Texture2D Alloc(int w, int h, bool isFloat, bool mips, bool linear)
            {
                var cur = unityTexture as U.Texture2D;
                if (_owns && cur != null && _uW == w && _uH == h && _uFloat == isFloat && _uMips == mips && _uLinear == linear)
                {
                    ApplySampler(cur);
                    return cur;
                }
                ReleaseOwned();
                var t = new U.Texture2D(w, h, isFloat ? U.TextureFormat.RGBAFloat : U.TextureFormat.RGBA32, mips, linear);
                t.name = "BR2 textúra #" + id + (string.IsNullOrEmpty(name) ? "" : " " + name);
                _uW = w; _uH = h; _uFloat = isFloat; _uMips = mips; _uLinear = linear;
                unityTexture = t;
                _owns = true;
                ApplySampler(t);
                return t;
            }

            /// true = kész (vagy végleg sikertelen); false = a kép még nincs meg, a következő képkockán újra.
            bool UploadNow()
            {
                bool srgb = colorSpace == SRGBColorSpace;
                bool mips = generateMipmaps && UsesMips(minFilter);
                object img = image;
                if (img == null) return false;
                if (img is U.Texture ut) { UseExternal(ut); return true; }
                if (img is HtmlCanvas cv) return FromCanvas(cv, srgb, mips);
                if (img is Image im)
                {
                    if (!im.complete || im.naturalWidth <= 0 || im.naturalHeight <= 0) return false;
                    var tmp = new HtmlCanvas();
                    tmp.width = im.naturalWidth;
                    tmp.height = im.naturalHeight;
                    var g = tmp.getContext("2d");
                    g.drawImage(im, 0, 0);
                    return FromCanvas(tmp, srgb, mips);
                }
                if (img is DataImage di)
                {
                    if (di.data is U.Texture dt) { UseExternal(dt); return true; }
                    int w = di.width, h = di.height;
                    if (w <= 0 || h <= 0) return false;
                    if (di.data is float[] fa)
                    {
                        var pf = ToRGBAF(fa, w, h, format, flipY, premultiplyAlpha);
                        var tf = Alloc(w, h, true, mips, true);
                        tf.SetPixelData(pf, 0);
                        tf.Apply(mips, false);
                        return true;
                    }
                    var pb = ToRGBA8(di.data as byte[], w, h, format, flipY, premultiplyAlpha);
                    var tb = Alloc(w, h, false, mips, !srgb);
                    tb.SetPixelData(pb, 0);
                    tb.Apply(mips, false);
                    return true;
                }
                ThreeUtil.WarnOnce("teximg:" + id, "BR2-TODO: ismeretlen textúra-képforrás: " + img.GetType().Name);
                return true;
            }

            bool FromCanvas(HtmlCanvas cv, bool srgb, bool mips)
            {
                int w = cv.width, h = cv.height;
                if (w <= 0 || h <= 0) return false;
                // 2026-12-16 (szemüveges sebesség): kicsinyített változatokkal (mipmap) kért vászon → feltöltés mipmap nélkül egy
                // átmeneti textúrába, onnan GPU-másolás egy mipmapes RenderTexture-be, és a mipmapeket a videókártya számolja
                // (a processzoros mipmap-számítás egy 1024×1180-as kijelzőn ~10 ms kiugrás volt a Questen, 0,3 mp-enként).
                if (mips && U.SystemInfo.copyTextureSupport != U.Rendering.CopyTextureSupport.None && cvGpuMips)
                {
                    try
                    {
                        if (_stage == null || _stage.width != w || _stage.height != h || _stageSrgb != srgb)
                        {
                            if (_stage != null) ThreeUtil.Destroy(_stage);
                            _stage = new U.Texture2D(w, h, U.TextureFormat.RGBA32, false, !srgb) { name = "BR2 vászon-átmeneti #" + id };
                            _stageSrgb = srgb;
                        }
                        cv.UploadTo(_stage, srgb, flipY);
                        var rt = unityTexture as U.RenderTexture;
                        if (rt == null || !_owns || rt.width != w || rt.height != h || rt.graphicsFormat != _stage.graphicsFormat)
                        {
                            ReleaseOwned();
                            var d = new U.RenderTextureDescriptor(w, h, _stage.graphicsFormat, 0) { useMipMap = true, autoGenerateMips = false, msaaSamples = 1 };
                            rt = new U.RenderTexture(d) { name = "BR2 vászon #" + id + (string.IsNullOrEmpty(name) ? "" : " " + name) };
                            rt.Create();
                            unityTexture = rt; _owns = true; _uW = -1;
                        }
                        ApplySampler(rt);
                        U.Graphics.CopyTexture(_stage, 0, 0, rt, 0, 0);
                        rt.GenerateMips();
                        if (premultiplyAlpha) ThreeUtil.WarnOnce("cvpm:" + id, "BR2-TODO: premultiplyAlpha vászon-textúránál nem támogatott.");
                        return true;
                    }
                    catch (Exception e) { cvGpuMips = false; U.Debug.LogWarning("BR2: GPU-mipmap vászonút kikapcsolva: " + e.Message); }
                }
                var t = Alloc(w, h, false, mips, !srgb);
                // egyetlen feltöltés (eddig: feltöltés + külön fordítás + második Apply)
                cv.UploadTo(t, srgb, flipY);
                if (premultiplyAlpha) ThreeUtil.WarnOnce("cvpm:" + id, "BR2-TODO: premultiplyAlpha vászon-textúránál nem támogatott.");
                return true;
            }

            static void FlipRows(U.Texture2D t)
            {
                int w = t.width, h = t.height;
                var px = t.GetPixels32();
                var row = new U.Color32[w];
                for (int y = 0; y < h / 2; y++)
                {
                    int a = y * w, b = (h - 1 - y) * w;
                    Array.Copy(px, a, row, 0, w);
                    Array.Copy(px, b, px, a, w);
                    Array.Copy(row, 0, px, b, w);
                }
                t.SetPixels32(px);
            }

            static int Channels(int fmt)
            {
                if (fmt == RGBAFormat) return 4;
                if (fmt == RGBFormat) return 3;
                if (fmt == RGFormat) return 2;
                if (fmt == RedFormat || fmt == LuminanceFormat || fmt == AlphaFormat) return 1;
                return 4;
            }

            /// Bájtadat → RGBA32 (three.js-értelmezés: Red → (r,0,0,1), RG → (r,g,0,1), Luminance → (l,l,l,1), Alpha → (0,0,0,a)).
            static byte[] ToRGBA8(byte[] src, int w, int h, int fmt, bool flip, bool premul)
            {
                int ch = Channels(fmt);
                var dst = new byte[w * h * 4];
                for (int y = 0; y < h; y++)
                {
                    int sy = flip ? h - 1 - y : y;
                    for (int x = 0; x < w; x++)
                    {
                        int si = (sy * w + x) * ch, di = (y * w + x) * 4;
                        byte c0 = Get(src, si), c1 = Get(src, si + 1), c2 = Get(src, si + 2), c3 = Get(src, si + 3);
                        byte r, g, b, a;
                        if (fmt == RGBFormat) { r = c0; g = c1; b = c2; a = 255; }
                        else if (fmt == RGFormat) { r = c0; g = c1; b = 0; a = 255; }
                        else if (fmt == RedFormat) { r = c0; g = 0; b = 0; a = 255; }
                        else if (fmt == LuminanceFormat) { r = c0; g = c0; b = c0; a = 255; }
                        else if (fmt == AlphaFormat) { r = 0; g = 0; b = 0; a = c0; }
                        else { r = c0; g = c1; b = c2; a = c3; }
                        if (premul && a < 255)
                        {
                            r = (byte)((r * a + 127) / 255);
                            g = (byte)((g * a + 127) / 255);
                            b = (byte)((b * a + 127) / 255);
                        }
                        dst[di] = r; dst[di + 1] = g; dst[di + 2] = b; dst[di + 3] = a;
                    }
                }
                return dst;
            }

            static byte Get(byte[] a, int i) { return a != null && i < a.Length ? a[i] : (byte)0; }
            static float GetF(float[] a, int i) { return a != null && i < a.Length ? a[i] : 0f; }

            static float[] ToRGBAF(float[] src, int w, int h, int fmt, bool flip, bool premul)
            {
                int ch = Channels(fmt);
                var dst = new float[w * h * 4];
                for (int y = 0; y < h; y++)
                {
                    int sy = flip ? h - 1 - y : y;
                    for (int x = 0; x < w; x++)
                    {
                        int si = (sy * w + x) * ch, di = (y * w + x) * 4;
                        float c0 = GetF(src, si), c1 = GetF(src, si + 1), c2 = GetF(src, si + 2), c3 = GetF(src, si + 3);
                        float r, g, b, a;
                        if (fmt == RGBFormat) { r = c0; g = c1; b = c2; a = 1; }
                        else if (fmt == RGFormat) { r = c0; g = c1; b = 0; a = 1; }
                        else if (fmt == RedFormat) { r = c0; g = 0; b = 0; a = 1; }
                        else if (fmt == LuminanceFormat) { r = c0; g = c0; b = c0; a = 1; }
                        else if (fmt == AlphaFormat) { r = 0; g = 0; b = 0; a = c0; }
                        else { r = c0; g = c1; b = c2; a = c3; }
                        if (premul) { r *= a; g *= a; b *= a; }
                        dst[di] = r; dst[di + 1] = g; dst[di + 2] = b; dst[di + 3] = a;
                    }
                }
                return dst;
            }

            /// UV-transzformáció (three.js setUvTransform): _ST = (m11, m22, m13, m23); a két sor a BR2 shadereknek.
            /// Visszatérés: true, ha forgatás/nyírás is van (azt a URP _ST nem tudja).
            internal bool UnityUv(out U.Vector4 st, out U.Vector4 row0, out U.Vector4 row1)
            {
                if (matrixAutoUpdate) updateMatrix();
                var e = matrix.elements;
                double m11 = e[0], m21 = e[1], m12 = e[3], m22 = e[4], m13 = e[6], m23 = e[7];
                st = new U.Vector4((float)m11, (float)m22, (float)m13, (float)m23);
                row0 = new U.Vector4((float)m11, (float)m12, (float)m13, 0);
                row1 = new U.Vector4((float)m21, (float)m22, (float)m23, 0);
                return Math.Abs(m12) > 1e-9 || Math.Abs(m21) > 1e-9;
            }
        }

        /// THREE.CanvasTexture(vászon) – a Canvas2D tartalmát tölti fel (needsUpdate a létrehozáskor true).
        public class CanvasTexture : Texture
        {
            public CanvasTexture(HtmlElement canvas) : base(canvas)
            {
                needsUpdate = true;
            }
            public override bool isCanvasTexture => true;
        }

        /// DataTexture.image ({ data, width, height }).
        public sealed class DataImage { public object data; public int width, height; }

        /// THREE.DataTexture(adat, szélesség, magasság, formátum, típus). Alapból Nearest szűrés, nincs mipmap, flipY = false (three.js).
        public class DataTexture : Texture
        {
            public DataTexture(byte[] data, int width, int height, int format = RGBAFormat, int type = UnsignedByteType) : base(null)
            {
                image = new DataImage { data = data, width = width, height = height };
                Defaults(format, type);
            }
            public DataTexture(float[] data, int width, int height, int format = RGBAFormat, int type = FloatType) : base(null)
            {
                image = new DataImage { data = data, width = width, height = height };
                Defaults(format, type);
            }
            /// Klónozáshoz (a copy tölti ki).
            internal DataTexture(bool forClone) : base(null)
            {
                image = new DataImage();
                Defaults(RGBAFormat, UnsignedByteType);
            }
            void Defaults(int fmt, int typ)
            {
                format = fmt;
                type = typ;
                magFilter = NearestFilter;
                minFilter = NearestFilter;
                generateMipmaps = false;
                flipY = false;
            }
            public override bool isDataTexture => true;
        }

        /// THREE.TextureLoader – az URL a StreamingAssets/BR2/ alá (vagy Resources/BR2/) képződik; .webp → SkiaSharp dekódolás.
        public class TextureLoader
        {
            public string path = "";
            public TextureLoader() { }
            public TextureLoader setPath(string path) { this.path = path ?? ""; return this; }

            /// load(url, onLoad, onProgress, onError) – azonnal visszaadja az (még üres) textúrát, betöltés után onLoad(t).
            public Texture load(string url, Action<Texture> onLoad = null, Action<object> onProgress = null, Action<object> onError = null)
            {
                var tex = new Texture();
                string full = (path ?? "") + (url ?? "");
                TexIO.Load(full,
                    img =>
                    {
                        tex.image = img;
                        tex.needsUpdate = true;
                        if (onLoad != null) onLoad(tex);
                    },
                    err =>
                    {
                        if (onError != null) onError(err);
                        else U.Debug.LogWarning("[BR2] TextureLoader: nem tölthető be: " + full + " – " + Js.str(err is Exception ex ? ex.Message : err));
                    });
                return tex;
            }

            public JsPromise<Texture> loadAsync(string url)
            {
                return JsPromise.create<Texture>((res, rej) =>
                    load(url, t => res(t), null, e => rej(e as Exception ?? new Exception(Js.str(e)))));
            }
        }
    }

    /// Képbetöltés és -dekódolás (Resources/BR2, StreamingAssets/BR2, http(s), data: URL). Eredmény: felülről lefelé soros RGBA-bájt DataImage
    /// (a flipY = true alapértelmezés teszi a kép tetejét v = 1-re), vagy nem olvasható importált Texture2D.
    internal static class TexIO
    {
        internal static void Load(string url, Action<object> ok, Action<object> fail)
        {
            if (string.IsNullOrEmpty(url)) { Js.setTimeout(() => fail("üres URL"), 0); return; }

            if (url.StartsWith("data:", StringComparison.Ordinal))
            {
                byte[] bytes = null; object err = null;
                try
                {
                    int comma = url.IndexOf(',');
                    string head = comma >= 0 ? url.Substring(0, comma) : url;
                    string body = comma >= 0 ? url.Substring(comma + 1) : "";
                    bytes = head.Contains(";base64") ? Convert.FromBase64String(body) : Encoding.UTF8.GetBytes(Uri.UnescapeDataString(body));
                }
                catch (Exception e) { err = e; }
                if (err != null) { Js.setTimeout(() => fail(err), 0); return; }
                Js.setTimeout(() => DecodeAndReport(bytes, ok, fail), 0);
                return;
            }

            if (url.StartsWith("http://", StringComparison.OrdinalIgnoreCase) || url.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
            {
                Web(url, ok, fail);
                return;
            }

            string key = Key(url);
            // 1) Resources/BR2/<út>.bytes (pl. kep.webp.bytes → "kep.webp")
            var ta = U.Resources.Load<U.TextAsset>("BR2/" + key);
            if (ta != null)
            {
                byte[] b = ta.bytes;
                Js.setTimeout(() => DecodeAndReport(b, ok, fail), 0);
                return;
            }
            // 2) Resources/BR2/<út kiterjesztés nélkül> importált képként
            var rt = U.Resources.Load<U.Texture2D>("BR2/" + StripExt(key));
            if (rt != null)
            {
                // BR2-TODO: nem olvasható importált textúránál a színtér/mipmap az importbeállításból jön, nem a colorSpace-ből.
                object img = rt.isReadable ? (object)FromTexture2D(rt) : rt;
                Js.setTimeout(() => ok(img), 0);
                return;
            }
            // 3) StreamingAssets/BR2/<út>
            string sa = U.Application.streamingAssetsPath + "/BR2/" + key;
            if (!sa.Contains("://")) sa = "file://" + sa;
            Web(sa, ok, fail);
        }

        static void Web(string full, Action<object> ok, Action<object> fail)
        {
            var req = U.Networking.UnityWebRequest.Get(full);
            var op = req.SendWebRequest();
            op.completed += _ =>
            {
                object img = null, err = null;
                try
                {
                    if (req.result != U.Networking.UnityWebRequest.Result.Success) err = full + ": " + req.error;
                    else img = Decode(req.downloadHandler.data);
                }
                catch (Exception e) { err = e; }
                finally { req.Dispose(); }
                if (err != null) fail(err); else ok(img);
            };
        }

        static void DecodeAndReport(byte[] bytes, Action<object> ok, Action<object> fail)
        {
            object img = null, err = null;
            try { img = Decode(bytes); }
            catch (Exception e) { err = e; }
            if (err != null) fail(err); else ok(img);
        }

        static string Key(string u)
        {
            string k = u;
            int q = k.IndexOfAny(new[] { '?', '#' });
            if (q >= 0) k = k.Substring(0, q);
            while (k.StartsWith("./", StringComparison.Ordinal)) k = k.Substring(2);
            return k.TrimStart('/');
        }

        static string StripExt(string k)
        {
            int dot = k.LastIndexOf('.');
            int slash = k.LastIndexOf('/');
            return dot > slash ? k.Substring(0, dot) : k;
        }

        /// PNG/JPG → Unity LoadImage; minden más (webp …) → SkiaSharp.
        internal static THREE.DataImage Decode(byte[] bytes)
        {
            if (bytes == null || bytes.Length < 4) throw new Exception("üres képadat");
            bool png = bytes[0] == 0x89 && bytes[1] == 0x50 && bytes[2] == 0x4E && bytes[3] == 0x47;
            bool jpg = bytes[0] == 0xFF && bytes[1] == 0xD8;
            if (png || jpg)
            {
                var tmp = new U.Texture2D(2, 2, U.TextureFormat.RGBA32, false);
                try
                {
                    if (!U.ImageConversion.LoadImage(tmp, bytes, false)) throw new Exception("a kép nem dekódolható");
                    return FromTexture2D(tmp);
                }
                finally { ThreeUtil.Destroy(tmp); }
            }
            return DecodeSkia(bytes);
        }

        /// Unity Texture2D (alulról felfelé) → felülről lefelé soros RGBA-bájtok.
        internal static THREE.DataImage FromTexture2D(U.Texture2D t)
        {
            int w = t.width, h = t.height;
            var px = t.GetPixels32();
            var dst = new byte[w * h * 4];
            for (int y = 0; y < h; y++)
            {
                int sy = h - 1 - y;
                for (int x = 0; x < w; x++)
                {
                    var c = px[sy * w + x];
                    int di = (y * w + x) * 4;
                    dst[di] = c.r; dst[di + 1] = c.g; dst[di + 2] = c.b; dst[di + 3] = c.a;
                }
            }
            return new THREE.DataImage { data = dst, width = w, height = h };
        }

        static THREE.DataImage DecodeSkia(byte[] bytes)
        {
            using (var stream = new SkiaSharp.SKMemoryStream(bytes))
            using (var codec = SkiaSharp.SKCodec.Create(stream))
            {
                if (codec == null) throw new Exception("ismeretlen képformátum");
                int w = codec.Info.Width, h = codec.Info.Height;
                var info = new SkiaSharp.SKImageInfo(w, h, SkiaSharp.SKColorType.Rgba8888, SkiaSharp.SKAlphaType.Unpremul);
                using (var bmp = new SkiaSharp.SKBitmap(info))
                {
                    var res = codec.GetPixels(info, bmp.GetPixels());
                    if (res != SkiaSharp.SKCodecResult.Success && res != SkiaSharp.SKCodecResult.IncompleteInput)
                        throw new Exception("képdekódolási hiba: " + res);
                    var src = bmp.Bytes;
                    int rb = bmp.RowBytes;
                    byte[] dst;
                    if (rb == w * 4) dst = src;
                    else
                    {
                        dst = new byte[w * h * 4];
                        for (int y = 0; y < h; y++) Buffer.BlockCopy(src, y * rb, dst, y * w * 4, w * 4);
                    }
                    return new THREE.DataImage { data = dst, width = w, height = h };
                }
            }
        }
    }
}
