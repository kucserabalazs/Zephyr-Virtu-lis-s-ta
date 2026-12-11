// FILE: Assets/BR2/Three/Canvas2D.Css.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: CSS-szín és CSS-font értelmező, betűregiszter (a Canvas2D és a THREE.Color közös része).
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Text;

namespace Zephyr.BR2.Three
{
    /// CSS-értelmezők (szín, betűtípus) és a betűregiszter.
    public static class Css
    {
        static readonly CultureInfo Inv = CultureInfo.InvariantCulture;
        static readonly char[] Seps = { ',', ' ', '/', '\t', '\n', '\r', '\f' };

        /// A CSS 4 összes névvel adott színe.
        static readonly Dictionary<string, int> Named = new Dictionary<string, int>
        {
            { "aliceblue", 0xF0F8FF }, { "antiquewhite", 0xFAEBD7 }, { "aqua", 0x00FFFF }, { "aquamarine", 0x7FFFD4 }, { "azure", 0xF0FFFF },
            { "beige", 0xF5F5DC }, { "bisque", 0xFFE4C4 }, { "black", 0x000000 }, { "blanchedalmond", 0xFFEBCD }, { "blue", 0x0000FF },
            { "blueviolet", 0x8A2BE2 }, { "brown", 0xA52A2A }, { "burlywood", 0xDEB887 }, { "cadetblue", 0x5F9EA0 }, { "chartreuse", 0x7FFF00 },
            { "chocolate", 0xD2691E }, { "coral", 0xFF7F50 }, { "cornflowerblue", 0x6495ED }, { "cornsilk", 0xFFF8DC }, { "crimson", 0xDC143C },
            { "cyan", 0x00FFFF }, { "darkblue", 0x00008B }, { "darkcyan", 0x008B8B }, { "darkgoldenrod", 0xB8860B }, { "darkgray", 0xA9A9A9 },
            { "darkgreen", 0x006400 }, { "darkgrey", 0xA9A9A9 }, { "darkkhaki", 0xBDB76B }, { "darkmagenta", 0x8B008B }, { "darkolivegreen", 0x556B2F },
            { "darkorange", 0xFF8C00 }, { "darkorchid", 0x9932CC }, { "darkred", 0x8B0000 }, { "darksalmon", 0xE9967A }, { "darkseagreen", 0x8FBC8F },
            { "darkslateblue", 0x483D8B }, { "darkslategray", 0x2F4F4F }, { "darkslategrey", 0x2F4F4F }, { "darkturquoise", 0x00CED1 }, { "darkviolet", 0x9400D3 },
            { "deeppink", 0xFF1493 }, { "deepskyblue", 0x00BFFF }, { "dimgray", 0x696969 }, { "dimgrey", 0x696969 }, { "dodgerblue", 0x1E90FF },
            { "firebrick", 0xB22222 }, { "floralwhite", 0xFFFAF0 }, { "forestgreen", 0x228B22 }, { "fuchsia", 0xFF00FF }, { "gainsboro", 0xDCDCDC },
            { "ghostwhite", 0xF8F8FF }, { "gold", 0xFFD700 }, { "goldenrod", 0xDAA520 }, { "gray", 0x808080 }, { "green", 0x008000 },
            { "greenyellow", 0xADFF2F }, { "grey", 0x808080 }, { "honeydew", 0xF0FFF0 }, { "hotpink", 0xFF69B4 }, { "indianred", 0xCD5C5C },
            { "indigo", 0x4B0082 }, { "ivory", 0xFFFFF0 }, { "khaki", 0xF0E68C }, { "lavender", 0xE6E6FA }, { "lavenderblush", 0xFFF0F5 },
            { "lawngreen", 0x7CFC00 }, { "lemonchiffon", 0xFFFACD }, { "lightblue", 0xADD8E6 }, { "lightcoral", 0xF08080 }, { "lightcyan", 0xE0FFFF },
            { "lightgoldenrodyellow", 0xFAFAD2 }, { "lightgray", 0xD3D3D3 }, { "lightgreen", 0x90EE90 }, { "lightgrey", 0xD3D3D3 }, { "lightpink", 0xFFB6C1 },
            { "lightsalmon", 0xFFA07A }, { "lightseagreen", 0x20B2AA }, { "lightskyblue", 0x87CEFA }, { "lightslategray", 0x778899 }, { "lightslategrey", 0x778899 },
            { "lightsteelblue", 0xB0C4DE }, { "lightyellow", 0xFFFFE0 }, { "lime", 0x00FF00 }, { "limegreen", 0x32CD32 }, { "linen", 0xFAF0E6 },
            { "magenta", 0xFF00FF }, { "maroon", 0x800000 }, { "mediumaquamarine", 0x66CDAA }, { "mediumblue", 0x0000CD }, { "mediumorchid", 0xBA55D3 },
            { "mediumpurple", 0x9370DB }, { "mediumseagreen", 0x3CB371 }, { "mediumslateblue", 0x7B68EE }, { "mediumspringgreen", 0x00FA9A }, { "mediumturquoise", 0x48D1CC },
            { "mediumvioletred", 0xC71585 }, { "midnightblue", 0x191970 }, { "mintcream", 0xF5FFFA }, { "mistyrose", 0xFFE4E1 }, { "moccasin", 0xFFE4B5 },
            { "navajowhite", 0xFFDEAD }, { "navy", 0x000080 }, { "oldlace", 0xFDF5E6 }, { "olive", 0x808000 }, { "olivedrab", 0x6B8E23 },
            { "orange", 0xFFA500 }, { "orangered", 0xFF4500 }, { "orchid", 0xDA70D6 }, { "palegoldenrod", 0xEEE8AA }, { "palegreen", 0x98FB98 },
            { "paleturquoise", 0xAFEEEE }, { "palevioletred", 0xDB7093 }, { "papayawhip", 0xFFEFD5 }, { "peachpuff", 0xFFDAB9 }, { "peru", 0xCD853F },
            { "pink", 0xFFC0CB }, { "plum", 0xDDA0DD }, { "powderblue", 0xB0E0E6 }, { "purple", 0x800080 }, { "rebeccapurple", 0x663399 },
            { "red", 0xFF0000 }, { "rosybrown", 0xBC8F8F }, { "royalblue", 0x4169E1 }, { "saddlebrown", 0x8B4513 }, { "salmon", 0xFA8072 },
            { "sandybrown", 0xF4A460 }, { "seagreen", 0x2E8B57 }, { "seashell", 0xFFF5EE }, { "sienna", 0xA0522D }, { "silver", 0xC0C0C0 },
            { "skyblue", 0x87CEEB }, { "slateblue", 0x6A5ACD }, { "slategray", 0x708090 }, { "slategrey", 0x708090 }, { "snow", 0xFFFAFA },
            { "springgreen", 0x00FF7F }, { "steelblue", 0x4682B4 }, { "tan", 0xD2B48C }, { "teal", 0x008080 }, { "thistle", 0xD8BFD8 },
            { "tomato", 0xFF6347 }, { "turquoise", 0x40E0D0 }, { "violet", 0xEE82EE }, { "wheat", 0xF5DEB3 }, { "white", 0xFFFFFF },
            { "whitesmoke", 0xF5F5F5 }, { "yellow", 0xFFFF00 }, { "yellowgreen", 0x9ACD32 },
        };

        static readonly Dictionary<string, double> SizeKw = new Dictionary<string, double>
        {
            { "xx-small", 9 }, { "x-small", 10 }, { "small", 13 }, { "medium", 16 }, { "large", 18 }, { "x-large", 24 }, { "xx-large", 32 }, { "xxx-large", 48 },
            { "smaller", 13 }, { "larger", 19.2 },
        };

        static readonly HashSet<string> StretchKw = new HashSet<string>
        {
            "ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded",
        };

        // ================================================================== szín
        /// CSS-szín → sRGB 0..1 + alfa ("#rgb", "#rgba", "#rrggbb", "#rrggbbaa", "rgb()", "rgba()", "hsl()", "hsla()", névvel, "transparent").
        public static bool ParseColor(string css, out double r, out double g, out double b, out double a)
        {
            r = g = b = 0; a = 1;
            if (css == null) return false;
            string s = css.Trim().ToLowerInvariant();
            if (s.Length == 0) return false;
            if (s[0] == '#') return ParseHex(s.Substring(1), out r, out g, out b, out a);
            if (s == "transparent") { a = 0; return true; }
            if (s == "currentcolor") return true; // a vászon színe – fekete
            int p = s.IndexOf('(');
            if (p > 0)
            {
                if (s[s.Length - 1] != ')') return false;
                string fn = s.Substring(0, p).Trim();
                string body = s.Substring(p + 1, s.Length - p - 2);
                var args = body.Split(Seps, StringSplitOptions.RemoveEmptyEntries);
                if (args.Length < 3 || args.Length > 4) return false;
                double x, y, z;
                if (fn == "rgb" || fn == "rgba")
                {
                    if (!Chan(args[0], out x) || !Chan(args[1], out y) || !Chan(args[2], out z)) return false;
                    double al = 1;
                    if (args.Length == 4 && !Alpha(args[3], out al)) return false;
                    r = x; g = y; b = z; a = al;
                    return true;
                }
                if (fn == "hsl" || fn == "hsla")
                {
                    if (!Hue(args[0], out x) || !Pct(args[1], out y) || !Pct(args[2], out z)) return false;
                    double al = 1;
                    if (args.Length == 4 && !Alpha(args[3], out al)) return false;
                    HslToRgb(x, y, z, out r, out g, out b);
                    a = al;
                    return true;
                }
                return false;
            }
            if (Named.TryGetValue(s, out int hex))
            {
                r = ((hex >> 16) & 255) / 255.0; g = ((hex >> 8) & 255) / 255.0; b = (hex & 255) / 255.0;
                return true;
            }
            return false;
        }

        static int HexVal(char c)
        {
            if (c >= '0' && c <= '9') return c - '0';
            if (c >= 'a' && c <= 'f') return c - 'a' + 10;
            if (c >= 'A' && c <= 'F') return c - 'A' + 10;
            return -1;
        }

        static bool ParseHex(string h, out double r, out double g, out double b, out double a)
        {
            r = g = b = 0; a = 1;
            foreach (char c in h) if (HexVal(c) < 0) return false;
            switch (h.Length)
            {
                case 3:
                case 4:
                    r = HexVal(h[0]) * 17 / 255.0; g = HexVal(h[1]) * 17 / 255.0; b = HexVal(h[2]) * 17 / 255.0;
                    if (h.Length == 4) a = HexVal(h[3]) * 17 / 255.0;
                    return true;
                case 6:
                case 8:
                    r = (HexVal(h[0]) * 16 + HexVal(h[1])) / 255.0;
                    g = (HexVal(h[2]) * 16 + HexVal(h[3])) / 255.0;
                    b = (HexVal(h[4]) * 16 + HexVal(h[5])) / 255.0;
                    if (h.Length == 8) a = (HexVal(h[6]) * 16 + HexVal(h[7])) / 255.0;
                    return true;
            }
            return false;
        }

        static bool Num(string s, out double v) => double.TryParse(s, NumberStyles.Float, Inv, out v) && !double.IsNaN(v) && !double.IsInfinity(v);

        static bool Chan(string t, out double v)
        {
            v = 0;
            if (t == "none") return true;
            double n;
            if (t.EndsWith("%")) { if (!Num(t.Substring(0, t.Length - 1), out n)) return false; n = n * 2.55; }
            else if (!Num(t, out n)) return false;
            v = Math.Max(0, Math.Min(255, n)) / 255.0;
            return true;
        }

        static bool Alpha(string t, out double v)
        {
            v = 1;
            if (t == "none") { v = 0; return true; }
            double n;
            if (t.EndsWith("%")) { if (!Num(t.Substring(0, t.Length - 1), out n)) return false; n /= 100; }
            else if (!Num(t, out n)) return false;
            v = Math.Max(0, Math.Min(1, n));
            return true;
        }

        static bool Pct(string t, out double v)
        {
            v = 0;
            if (t == "none") return true;
            double n;
            if (t.EndsWith("%")) { if (!Num(t.Substring(0, t.Length - 1), out n)) return false; }
            else if (!Num(t, out n)) return false;
            v = Math.Max(0, Math.Min(1, n / 100));
            return true;
        }

        static bool Hue(string t, out double deg)
        {
            deg = 0;
            if (t == "none") return true;
            double n;
            if (t.EndsWith("deg")) { if (!Num(t.Substring(0, t.Length - 3), out n)) return false; deg = n; }
            else if (t.EndsWith("grad")) { if (!Num(t.Substring(0, t.Length - 4), out n)) return false; deg = n * 0.9; }
            else if (t.EndsWith("rad")) { if (!Num(t.Substring(0, t.Length - 3), out n)) return false; deg = n * 180 / Math.PI; }
            else if (t.EndsWith("turn")) { if (!Num(t.Substring(0, t.Length - 4), out n)) return false; deg = n * 360; }
            else if (!Num(t, out deg)) return false;
            return true;
        }

        static void HslToRgb(double hDeg, double s, double l, out double r, out double g, out double b)
        {
            double h = ((hDeg % 360) + 360) % 360 / 360.0;
            if (s == 0) { r = g = b = l; return; }
            double q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            double p = 2 * l - q;
            r = Hue2Rgb(p, q, h + 1.0 / 3);
            g = Hue2Rgb(p, q, h);
            b = Hue2Rgb(p, q, h - 1.0 / 3);
        }

        static double Hue2Rgb(double p, double q, double t)
        {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1.0 / 6) return p + (q - p) * 6 * t;
            if (t < 1.0 / 2) return q;
            if (t < 2.0 / 3) return p + (q - p) * (2.0 / 3 - t) * 6;
            return p;
        }

        /// A böngésző szerinti visszaolvasás: átlátszatlan → "#rrggbb", különben "rgba(r, g, b, a)".
        internal static string FormatColor(double r, double g, double b, double a)
        {
            int R = ToByte(r), G = ToByte(g), B = ToByte(b), A = ToByte(a);
            if (A == 255) return "#" + R.ToString("x2") + G.ToString("x2") + B.ToString("x2");
            string al = "0";
            if (A > 0)
            {
                al = (A / 255.0).ToString("R", Inv);
                for (int d = 1; d <= 3; d++)
                {
                    double c = Math.Round(A / 255.0, d);
                    if ((int)Math.Round(c * 255) == A) { al = c.ToString(Inv); break; }
                }
            }
            return "rgba(" + R + ", " + G + ", " + B + ", " + al + ")";
        }

        static int ToByte(double v)
        {
            if (!(v > 0)) return 0;
            if (v >= 1) return 255;
            return (int)Math.Round(v * 255);
        }

        // ================================================================== font
        /// CSS font rövidítés → stílus, vastagság (100–900), méret px-ben, családlista.
        public static bool ParseFont(string css, out string style, out int weight, out double sizePx, out List<string> families)
        {
            style = "normal"; weight = 400; sizePx = 10; families = null;
            if (string.IsNullOrWhiteSpace(css)) return false;
            string s = css.Trim();
            int i = 0, pre = 0;
            bool gotStyle = false, gotVariant = false, gotWeight = false, gotStretch = false;
            string st = "normal";
            int wt = 400;
            double size;
            while (true)
            {
                while (i < s.Length && char.IsWhiteSpace(s[i])) i++;
                if (i >= s.Length) return false;
                int j = i;
                while (j < s.Length && !char.IsWhiteSpace(s[j]) && s[j] != '/') j++;
                if (j == i) return false;
                string lt = s.Substring(i, j - i).ToLowerInvariant();
                if (TrySize(lt, out size)) { i = j; break; }
                if (++pre > 4) return false;
                switch (lt)
                {
                    case "normal": break;
                    case "italic":
                    case "oblique":
                        if (gotStyle) return false;
                        gotStyle = true; st = lt; break;
                    case "small-caps":
                        if (gotVariant) return false;
                        gotVariant = true; break;
                    case "bold":
                    case "bolder":
                        if (gotWeight) return false;
                        gotWeight = true; wt = 700; break;
                    case "lighter":
                        if (gotWeight) return false;
                        gotWeight = true; wt = 100; break;
                    default:
                        if (StretchKw.Contains(lt))
                        {
                            if (gotStretch) return false;
                            gotStretch = true; break;
                        }
                        if (!gotWeight && int.TryParse(lt, NumberStyles.None, Inv, out int n) && n >= 1 && n <= 1000)
                        {
                            gotWeight = true; wt = n; break;
                        }
                        return false;
                }
                i = j;
            }
            // sor-magasság (/1.2) – a vászon nem használja
            while (i < s.Length && char.IsWhiteSpace(s[i])) i++;
            if (i < s.Length && s[i] == '/')
            {
                i++;
                while (i < s.Length && char.IsWhiteSpace(s[i])) i++;
                while (i < s.Length && !char.IsWhiteSpace(s[i])) i++;
            }
            string rest = i < s.Length ? s.Substring(i).Trim() : "";
            if (rest.Length == 0) return false;
            var fam = SplitFamilies(rest);
            if (fam == null || fam.Count == 0) return false;
            style = st; weight = wt; sizePx = size; families = fam;
            return true;
        }

        static bool TrySize(string t, out double px)
        {
            px = 0;
            if (SizeKw.TryGetValue(t, out px)) return true;
            if (t == "0") { px = 0; return true; }
            int k = 0;
            while (k < t.Length && (char.IsDigit(t[k]) || t[k] == '.' || t[k] == '+' || t[k] == 'e' && k > 0 && k + 1 < t.Length && (char.IsDigit(t[k + 1]) || t[k + 1] == '-' || t[k + 1] == '+') || (t[k] == '-' && k > 0 && t[k - 1] == 'e'))) k++;
            if (k == 0 || k == t.Length) return false;
            if (!double.TryParse(t.Substring(0, k), NumberStyles.Float, Inv, out double n) || n < 0 || double.IsInfinity(n)) return false;
            switch (t.Substring(k))
            {
                case "px": px = n; return true;
                case "pt": px = n * 4.0 / 3.0; return true;
                case "pc": px = n * 16; return true;
                case "in": px = n * 96; return true;
                case "cm": px = n * 96 / 2.54; return true;
                case "mm": px = n * 96 / 25.4; return true;
                case "q": px = n * 96 / 101.6; return true;
                case "em":
                case "rem": px = n * 16; return true;
                case "ex": px = n * 8; return true;
                case "ch": px = n * 8; return true;
                case "%": px = n * 16 / 100; return true;
            }
            return false;
        }

        static List<string> SplitFamilies(string s)
        {
            var res = new List<string>();
            var sb = new StringBuilder();
            char q = '\0';
            bool quoted = false;
            void Push()
            {
                string f = sb.ToString().Trim();
                if (!quoted) f = System.Text.RegularExpressions.Regex.Replace(f, @"\s+", " ");
                if (f.Length > 0) res.Add(f);
                sb.Clear();
                quoted = false;
            }
            foreach (char c in s)
            {
                if (q != '\0')
                {
                    if (c == q) q = '\0';
                    else sb.Append(c);
                    continue;
                }
                if (c == '"' || c == '\'') { q = c; quoted = true; continue; }
                if (c == ',') { Push(); continue; }
                sb.Append(c);
            }
            if (q != '\0') return null;
            Push();
            return res;
        }

        // ================================================================== betűregiszter
        /// Betűcsalád regisztrálása (TTF/OTF a StreamingAssets/BR2/fonts alól), vastagsággal és stílussal.
        public static void RegisterFont(string family, string fontFilePath, int weight = 400, string style = "normal")
        {
            FontRegistry.Register(family, fontFilePath, weight, style);
        }

        /// Tartalék-családok (pl. "system-ui", "sans-serif", "Arial" → regisztrált család).
        public static void MapFamily(string cssFamily, string registeredFamily)
        {
            FontRegistry.Map(cssFamily, registeredFamily);
        }
    }
}
