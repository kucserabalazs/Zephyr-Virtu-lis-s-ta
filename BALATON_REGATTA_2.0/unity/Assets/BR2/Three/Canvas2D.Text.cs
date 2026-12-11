// FILE: Assets/BR2/Three/Canvas2D.Text.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: Canvas 2D – szöveg (fillText/strokeText/measureText) és a betűregiszter.
// A betűválasztás a CSS-szabályt követi (családlista sorrendben, súly-illesztés a CSS Fonts algoritmusával, hiányzó
// karakterhez rendszer-tartalék – pl. emoji), szükség esetén mesterséges félkövér/dőlt, mint a böngésző.
// Az alapvonal-eltolások a Chromium képleteit követik (em-doboz a betű ascent/descent arányából).
using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using SkiaSharp;

namespace Zephyr.BR2.Three
{
    public sealed partial class Canvas2D
    {
        sealed class TextRun
        {
            public string text;
            public SKFont font;
            public double x, w;
            public SKRect bounds;
            public bool hasBounds;
        }

        static readonly char[] TextWs = { '\t', '\n', '\f', '\r' };

        /// A böngésző szabálya: minden ASCII-szóközféle → szóköz.
        static string Clean(string t)
        {
            if (t == null) return "";
            if (t.IndexOfAny(TextWs) < 0) return t;
            var sb = new StringBuilder(t);
            for (int i = 0; i < sb.Length; i++)
            {
                char c = sb[i];
                if (c == '\t' || c == '\n' || c == '\f' || c == '\r') sb[i] = ' ';
            }
            return sb.ToString();
        }

        /// Az előző karakterhez tapadó kódpontok (ZWJ, változatválasztó, bőrszín, kombináló jel, címkék) – ugyanazzal a betűvel.
        static bool IsJoiner(int cp)
        {
            return cp == 0x200D || (cp >= 0xFE00 && cp <= 0xFE0F) || (cp >= 0x1F3FB && cp <= 0x1F3FF)
                || (cp >= 0x0300 && cp <= 0x036F) || (cp >= 0xE0020 && cp <= 0xE007F) || cp == 0x20E3;
        }

        static bool TryLetter(string v, out double val, out bool em)
        {
            val = 0; em = false;
            if (v == null) return false;
            string s = v.Trim().ToLowerInvariant();
            if (s == "normal" || s == "0") return true;
            var m = System.Text.RegularExpressions.Regex.Match(s, @"^([+-]?[0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?)(px|em|rem|pt)$");
            if (!m.Success) return false;
            double n = double.Parse(m.Groups[1].Value, System.Globalization.NumberStyles.Float, System.Globalization.CultureInfo.InvariantCulture);
            switch (m.Groups[2].Value)
            {
                case "px": val = n; break;
                case "em": val = n; em = true; break;
                case "rem": val = n * 16; break;
                case "pt": val = n * 4.0 / 3.0; break;
            }
            return true;
        }

        double LetterPx() => S.letterEm ? S.letterVal * S.fs.size : S.letterVal;

        List<TextRun> LayoutText(string text, FontSpec fs, double spacing, out double width)
        {
            var runs = new List<TextRun>();
            var sb = new StringBuilder();
            SKTypeface cur = null;
            double x = 0;
            int clusters = 0;
            void Flush()
            {
                if (sb.Length == 0) return;
                var r = new TextRun { text = sb.ToString(), font = fs.FontOf(cur), x = x };
                SKRect bnd;
                r.w = r.font.MeasureText(r.text, out bnd);
                r.bounds = bnd;
                r.hasBounds = !(bnd.Width <= 0 && bnd.Height <= 0);
                runs.Add(r);
                x += r.w + spacing * clusters;
                sb.Clear();
                clusters = 0;
            }
            int i = 0;
            while (i < text.Length)
            {
                int cp, len;
                if (char.IsHighSurrogate(text[i]) && i + 1 < text.Length && char.IsLowSurrogate(text[i + 1])) { cp = char.ConvertToUtf32(text[i], text[i + 1]); len = 2; }
                else { cp = text[i]; len = 1; }
                bool join = IsJoiner(cp) && cur != null;
                SKTypeface face = join ? cur : fs.FaceFor(cp);
                if (face != cur || (spacing != 0 && !join && sb.Length > 0))
                {
                    Flush();
                    cur = face;
                }
                sb.Append(text, i, len);
                if (!join) clusters++;
                i += len;
            }
            Flush();
            width = x;
            return runs;
        }

        double AlignOffset(double W)
        {
            string a = S.textAlign;
            bool rtl = S.direction == "rtl";
            if (a == "start") a = rtl ? "right" : "left";
            else if (a == "end") a = rtl ? "left" : "right";
            if (a == "right") return -W;
            if (a == "center") return -W / 2;
            return 0;
        }

        /// A textBaseline szerinti eltolás (a betű alapvonala = y + eltolás), a Chromium képleteivel.
        double BaselineOffset(FontSpec fs, out double asc, out double desc)
        {
            var fm = fs.PrimaryFont.Metrics;
            asc = -fm.Ascent;
            desc = fm.Descent;
            double sum = asc + desc;
            double emA = sum > 0 ? fs.size * asc / sum : fs.size * 0.8;
            double emD = fs.size - emA;
            switch (S.textBaseline)
            {
                case "top": return emA;
                case "hanging": return asc * 0.8;
                case "middle": return (emA - emD) / 2;
                case "ideographic": return -desc;
                case "bottom": return -emD;
                default: return 0;
            }
        }

        void DrawTextCore(string text, double x, double y, double? maxWidth, bool stroke)
        {
            if (cv == null || !Fin(x, y)) return;
            if (maxWidth.HasValue && (!Fin(maxWidth.Value) || maxWidth.Value <= 0)) return;
            text = Clean(text);
            if (text.Length == 0) return;
            var fs = S.fs;
            if (!(fs.size > 0)) return;
            var runs = LayoutText(text, fs, LetterPx(), out double W);
            double ax = AlignOffset(W);
            double dy = BaselineOffset(fs, out _, out _);
            Mx m = S.m;
            if (maxWidth.HasValue && W > maxWidth.Value && W > 0)
            {
                double k = maxWidth.Value / W;
                m = m.Mul(new Mx(1, 0, 0, 1, x, y)).Mul(new Mx(k, 0, 0, 1, 0, 0)).Mul(new Mx(1, 0, 0, 1, -x, -y));
            }
            var p = MakePaint(stroke ? S.stroke : S.fill, stroke);
            try
            {
                Render(p, m, (k, pp) =>
                {
                    foreach (var r in runs)
                    {
                        using (var blob = SKTextBlob.Create(r.text, r.font))
                        {
                            if (blob != null) k.DrawText(blob, (float)(x + ax + r.x), (float)(y + dy), pp);
                        }
                    }
                });
            }
            finally { FreePaint(p); }
        }

        public void fillText(string text, double x, double y, double? maxWidth = null)
        {
            DrawTextCore(text, x, y, maxWidth, false);
        }

        public void strokeText(string text, double x, double y, double? maxWidth = null)
        {
            DrawTextCore(text, x, y, maxWidth, true);
        }

        public TextMetrics measureText(string text)
        {
            text = Clean(text);
            var fs = S.fs;
            var runs = LayoutText(text, fs, LetterPx(), out double W);
            double ax = AlignOffset(W);
            double dy = BaselineOffset(fs, out var asc, out var desc);
            double L = 0, R = 0, T = 0, Bt = 0;
            bool any = false;
            foreach (var r in runs)
            {
                if (!r.hasBounds) continue;
                double l = r.x + r.bounds.Left, rr = r.x + r.bounds.Right, t = r.bounds.Top, b = r.bounds.Bottom;
                if (!any) { L = l; R = rr; T = t; Bt = b; any = true; }
                else { L = Math.Min(L, l); R = Math.Max(R, rr); T = Math.Min(T, t); Bt = Math.Max(Bt, b); }
            }
            return new TextMetrics
            {
                width = W,
                actualBoundingBoxLeft = -(ax + L),
                actualBoundingBoxRight = ax + R,
                actualBoundingBoxAscent = -dy - T,
                actualBoundingBoxDescent = Bt + dy,
                fontBoundingBoxAscent = asc - dy,
                fontBoundingBoxDescent = desc + dy,
            };
        }
    }

    /// Egy értelmezett CSS-font (gyorsítótárazva szövegenként), a feloldott betűkkel.
    internal sealed class FontSpec
    {
        static readonly Dictionary<string, FontSpec> _cache = new Dictionary<string, FontSpec>();
        internal static readonly FontSpec Default = Get("10px sans-serif");

        public readonly string style;
        public readonly int weight;
        public readonly double size;
        public readonly List<string> families;
        int _gen = -1;
        List<SKTypeface> _faces;
        readonly Dictionary<int, SKTypeface> _cp = new Dictionary<int, SKTypeface>();
        readonly Dictionary<SKTypeface, SKFont> _fonts = new Dictionary<SKTypeface, SKFont>();

        FontSpec(string style, int weight, double size, List<string> families)
        {
            this.style = style; this.weight = weight; this.size = size; this.families = families;
        }

        internal static FontSpec Get(string css)
        {
            if (css == null) return null;
            string k = css.Trim();
            if (_cache.TryGetValue(k, out var f)) return f;
            if (!Css.ParseFont(k, out var st, out var w, out var sz, out var fam)) return null;
            f = new FontSpec(st, w, sz, fam);
            if (_cache.Count > 512) _cache.Clear();
            _cache[k] = f;
            return f;
        }

        void Ensure()
        {
            if (_gen == FontRegistry.gen && _faces != null) return;
            _gen = FontRegistry.gen;
            _faces = FontRegistry.Resolve(families, weight, style);
            _cp.Clear();
            foreach (var f in _fonts.Values) f.Dispose();
            _fonts.Clear();
        }

        internal SKTypeface Primary { get { Ensure(); return _faces[0]; } }
        internal SKFont PrimaryFont => FontOf(Primary);

        /// A kódponthoz tartozó betű: a családlista első olyan tagja, amelyben van ilyen jel; különben rendszer-tartalék.
        internal SKTypeface FaceFor(int cp)
        {
            Ensure();
            if (cp <= 0x20 || cp == 0xA0) return _faces[0];
            if (_cp.TryGetValue(cp, out var f)) return f;
            SKTypeface res = null;
            foreach (var face in _faces)
            {
                if (face.GetGlyph(cp) != 0) { res = face; break; }
            }
            if (res == null) res = FontRegistry.Fallback(cp, weight, style) ?? _faces[0];
            _cp[cp] = res;
            return res;
        }

        internal SKFont FontOf(SKTypeface face)
        {
            Ensure();
            if (face == null) face = _faces[0];
            if (_fonts.TryGetValue(face, out var f)) return f;
            f = new SKFont(face, (float)size);
            f.Edging = SKFontEdging.Antialias;
            f.Subpixel = true;
            if (weight >= 600 && face.FontWeight < 600) f.Embolden = true;          // mesterséges félkövér (mint a böngésző)
            if (style != "normal" && face.FontSlant == SKFontStyleSlant.Upright) f.SkewX = -0.25f; // mesterséges dőlt
            _fonts[face] = f;
            return f;
        }
    }

    /// A regisztrált betűcsaládok és a CSS-családnév-leképezés.
    internal static class FontRegistry
    {
        internal static int gen;

        sealed class Entry
        {
            public int weight;
            public string style;
            public SKTypeface face;
        }

        static readonly Dictionary<string, List<Entry>> _fams = new Dictionary<string, List<Entry>>();
        static readonly Dictionary<string, string> _map = new Dictionary<string, string>();
        static readonly Dictionary<string, SKTypeface> _sys = new Dictionary<string, SKTypeface>();
        static readonly Dictionary<long, SKTypeface> _fb = new Dictionary<long, SKTypeface>();
        static readonly HashSet<string> Generic = new HashSet<string>
        {
            "serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-sans-serif", "ui-serif", "ui-monospace", "ui-rounded", "emoji", "math",
        };

        static SKFontStyleSlant Slant(string style) =>
            style == "italic" ? SKFontStyleSlant.Italic : style == "oblique" ? SKFontStyleSlant.Oblique : SKFontStyleSlant.Upright;

        internal static void Register(string family, string fontFilePath, int weight, string style)
        {
            if (string.IsNullOrWhiteSpace(family)) return;
            byte[] bytes = LoadBytes(fontFilePath);
            if (bytes == null)
            {
                UnityEngine.Debug.LogWarning("BR2 Canvas2D: a betűfájl nem található: " + fontFilePath);
                return;
            }
            SKTypeface face;
            using (var data = SKData.CreateCopy(bytes)) face = SKTypeface.FromData(data);
            if (face == null)
            {
                UnityEngine.Debug.LogWarning("BR2 Canvas2D: a betűfájl nem olvasható: " + fontFilePath);
                return;
            }
            string key = family.Trim().ToLowerInvariant();
            if (!_fams.TryGetValue(key, out var list)) _fams[key] = list = new List<Entry>();
            string st = (style ?? "normal").Trim().ToLowerInvariant();
            if (st != "italic" && st != "oblique") st = "normal";
            list.RemoveAll(e => e.weight == weight && e.style == st);
            list.Add(new Entry { weight = weight, style = st, face = face });
            gen++;
        }

        internal static void Map(string cssFamily, string registeredFamily)
        {
            if (string.IsNullOrWhiteSpace(cssFamily) || string.IsNullOrWhiteSpace(registeredFamily)) return;
            _map[cssFamily.Trim().ToLowerInvariant()] = registeredFamily.Trim();
            gen++;
        }

        /// A családlista feloldása (sorrendben, ismétlés nélkül); üres eredménynél sans-serif, végül a Skia alapbetűje.
        internal static List<SKTypeface> Resolve(List<string> families, int weight, string style)
        {
            var res = new List<SKTypeface>();
            if (families != null)
            {
                foreach (var f in families)
                {
                    var t = Lookup(f, weight, style, 0);
                    if (t != null && !res.Contains(t)) res.Add(t);
                }
            }
            if (res.Count == 0)
            {
                var t = Lookup("sans-serif", weight, style, 0) ?? SKTypeface.Default;
                res.Add(t);
            }
            return res;
        }

        static SKTypeface Lookup(string family, int weight, string style, int depth)
        {
            if (string.IsNullOrWhiteSpace(family)) return null;
            string key = family.Trim().ToLowerInvariant();
            if (depth < 4 && _map.TryGetValue(key, out var mapped) && mapped.ToLowerInvariant() != key)
            {
                var t = Lookup(mapped, weight, style, depth + 1);
                if (t != null) return t;
            }
            if (_fams.TryGetValue(key, out var list) && list.Count > 0) return Best(list, weight, style).face;
            string sk = key + "|" + weight + "|" + style;
            if (_sys.TryGetValue(sk, out var cached)) return cached;
            SKTypeface sys = null;
            try
            {
                var fst = new SKFontStyle(weight, (int)SKFontStyleWidth.Normal, Slant(style));
                sys = SKFontManager.Default.MatchFamily(family.Trim(), fst);
                if (sys == null && Generic.Contains(key))
                {
                    if (key == "monospace" || key == "ui-monospace") sys = SKFontManager.Default.MatchFamily("monospace", fst);
                    else if (key == "serif" || key == "ui-serif") sys = SKFontManager.Default.MatchFamily("serif", fst);
                    if (sys == null) sys = SKFontManager.Default.MatchFamily(null, fst) ?? SKTypeface.Default;
                }
            }
            catch (Exception) { sys = null; }
            _sys[sk] = sys;
            return sys;
        }

        /// CSS Fonts súly-illesztés (stílus: pontos → rokon → normál).
        static Entry Best(List<Entry> list, int w, string style)
        {
            string[] pref = style == "italic" ? new[] { "italic", "oblique", "normal" }
                          : style == "oblique" ? new[] { "oblique", "italic", "normal" }
                          : new[] { "normal", "oblique", "italic" };
            foreach (var st in pref)
            {
                var cand = list.FindAll(e => e.style == st);
                if (cand.Count > 0) return ByWeight(cand, w);
            }
            return ByWeight(list, w);
        }

        static Entry ByWeight(List<Entry> c, int w)
        {
            foreach (var e in c) if (e.weight == w) return e;
            Entry Min(Func<Entry, bool> f) { Entry r = null; foreach (var e in c) if (f(e) && (r == null || e.weight < r.weight)) r = e; return r; }
            Entry Max(Func<Entry, bool> f) { Entry r = null; foreach (var e in c) if (f(e) && (r == null || e.weight > r.weight)) r = e; return r; }
            Entry res;
            if (w >= 400 && w <= 500)
            {
                res = Min(e => e.weight >= w && e.weight <= 500) ?? Max(e => e.weight < w) ?? Min(e => e.weight > 500);
            }
            else if (w < 400)
            {
                res = Max(e => e.weight <= w) ?? Min(e => e.weight > w);
            }
            else
            {
                res = Min(e => e.weight >= w) ?? Max(e => e.weight < w);
            }
            return res ?? c[0];
        }

        /// Rendszer-tartalék egy karakterhez (pl. emoji, ritka írásjel).
        internal static SKTypeface Fallback(int cp, int weight, string style)
        {
            long key = ((long)cp << 16) ^ ((long)weight << 2) ^ (long)Slant(style);
            if (_fb.TryGetValue(key, out var t)) return t;
            try { t = SKFontManager.Default.MatchCharacter(null, weight, (int)SKFontStyleWidth.Normal, Slant(style), new string[0], cp); }
            catch (Exception) { t = null; }
            _fb[key] = t;
            return t;
        }

        /// A betűfájl beolvasása: abszolút út, vagy a StreamingAssets/BR2/fonts, StreamingAssets/BR2, StreamingAssets alól.
        /// Androidon a StreamingAssets a csomagon belül van (jar:), ezért UnityWebRequest-tel, szinkron várakozással.
        static byte[] LoadBytes(string path)
        {
            if (string.IsNullOrEmpty(path)) return null;
            var cands = new List<string>();
            if (path.Contains("://") || Path.IsPathRooted(path)) cands.Add(path);
            string sa = UnityEngine.Application.streamingAssetsPath;
            cands.Add(sa + "/BR2/fonts/" + path);
            cands.Add(sa + "/BR2/" + path);
            cands.Add(sa + "/" + path);
            foreach (var c in cands)
            {
                try
                {
                    if (c.Contains("://"))
                    {
                        var b = WebLoad(c);
                        if (b != null && b.Length > 0) return b;
                    }
                    else if (File.Exists(c)) return File.ReadAllBytes(c);
                }
                catch (Exception) { }
            }
            return null;
        }

        static byte[] WebLoad(string url)
        {
            using (var req = UnityEngine.Networking.UnityWebRequest.Get(url))
            {
                var op = req.SendWebRequest();
                var sw = System.Diagnostics.Stopwatch.StartNew();
                while (!op.isDone)
                {
                    if (sw.ElapsedMilliseconds > 5000) break; // BR2-TODO: induláskori szinkron betöltés; később aszinkron
                    System.Threading.Thread.Sleep(1);
                }
                if (op.isDone && req.result == UnityEngine.Networking.UnityWebRequest.Result.Success) return req.downloadHandler.data;
                return null;
            }
        }
    }
}
