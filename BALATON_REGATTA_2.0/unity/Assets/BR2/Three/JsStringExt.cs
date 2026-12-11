// FILE: Assets/BR2/Three/JsStringExt.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: szöveg- és szám-bővítők a JS-nevekkel.
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Numerics;
using System.Text;
using System.Text.RegularExpressions;

namespace Zephyr.BR2.Three
{
    /// Szöveg- és szám-bővítők a JS-nevekkel.
    public static class JsStringExt
    {
        private const string Digits36 = "0123456789abcdefghijklmnopqrstuvwxyz";

        /// (x).toFixed(n) – JS-kerekítés, invariáns kultúra (tizedespont).
        public static string toFixed(this double v, int digits = 0)
        {
            if (digits < 0 || digits > 100) throw new ArgumentOutOfRangeException("digits", "toFixed() digits argument must be between 0 and 100");
            if (double.IsNaN(v)) return "NaN";
            if (double.IsInfinity(v) || Math.Abs(v) >= 1e21) return JsNum.ToStr(v);
            bool neg = v < 0;
            double x = neg ? -v : v;
            string s = null;
            // gyors út: ha a .5-ös határtól biztosan messze vagyunk, elég a double-szorzás
            if (digits <= 22)
            {
                double y = x * Math.Pow(10, digits);
                if (y < 4503599627370496.0)
                {
                    double r = Math.Floor(y);
                    double frac = y - r;
                    if (Math.Abs(frac - 0.5) > y * 1e-15 + 1e-300)
                    {
                        long n = (long)r + (frac > 0.5 ? 1 : 0);
                        s = n.ToString(CultureInfo.InvariantCulture);
                    }
                }
            }
            if (s == null) s = JsNum.ScaledRoundHalfUp(x, digits).ToString(CultureInfo.InvariantCulture);
            if (digits > 0)
            {
                if (s.Length <= digits) s = new string('0', digits - s.Length + 1) + s;
                s = s.Substring(0, s.Length - digits) + "." + s.Substring(s.Length - digits);
            }
            return neg ? "-" + s : s;
        }

        public static string toFixed(this int v, int digits = 0) { return toFixed((double)v, digits); }

        private static double NextUp(double x)
        {
            if (x == 0) return double.Epsilon;
            long bits = BitConverter.DoubleToInt64Bits(x);
            return BitConverter.Int64BitsToDouble(bits + 1);
        }

        /// (x).toString(radix).
        public static string toString(this double v, int radix = 10)
        {
            if (radix < 2 || radix > 36) throw new ArgumentOutOfRangeException("radix", "toString() radix must be between 2 and 36");
            if (radix == 10 || double.IsNaN(v) || double.IsInfinity(v)) return JsNum.ToStr(v);
            if (v == 0) return "0";
            bool neg = v < 0;
            double value = neg ? -v : v;
            double integer = Math.Floor(value);
            double fraction = value - integer;
            double delta = 0.5 * (NextUp(value) - value);
            delta = Math.Max(NextUp(0.0), delta);
            var frac = new List<char>();
            if (fraction >= delta)
            {
                do
                {
                    fraction *= radix;
                    delta *= radix;
                    int digit = (int)fraction;
                    frac.Add(Digits36[digit]);
                    fraction -= digit;
                    if (fraction > 0.5 || (fraction == 0.5 && (digit & 1) != 0))
                    {
                        if (fraction + delta > 1)
                        {
                            while (true)
                            {
                                int cur = frac.Count - 1;
                                if (cur < 0) { integer += 1; break; }
                                char c = frac[cur];
                                int d = c > '9' ? c - 'a' + 10 : c - '0';
                                frac.RemoveAt(cur);
                                if (d + 1 < radix) { frac.Add(Digits36[d + 1]); break; }
                            }
                            break;
                        }
                    }
                } while (fraction >= delta);
            }
            var ib = new StringBuilder();
            while (integer / radix >= 9007199254740992.0)
            {
                integer /= radix;
                ib.Insert(0, '0');
            }
            do
            {
                double rem = integer % radix;
                ib.Insert(0, Digits36[(int)rem]);
                integer = (integer - rem) / radix;
            } while (integer > 0);
            if (frac.Count > 0) ib.Append('.').Append(frac.ToArray());
            return neg ? "-" + ib : ib.ToString();
        }

        public static string toString(this int v, int radix = 10) { return toString((double)v, radix); }

        public static string padStart(this string s, int len, string pad = " ")
        {
            if (pad == null) pad = " ";
            if (len <= s.Length || pad.Length == 0) return s;
            int fill = len - s.Length;
            var sb = new StringBuilder(len);
            while (sb.Length < fill) sb.Append(pad);
            sb.Length = fill;
            return sb.Append(s).ToString();
        }

        public static string padEnd(this string s, int len, string pad = " ")
        {
            if (pad == null) pad = " ";
            if (len <= s.Length || pad.Length == 0) return s;
            int fill = len - s.Length;
            var sb = new StringBuilder(len);
            while (sb.Length < fill) sb.Append(pad);
            sb.Length = fill;
            return s + sb;
        }

        public static string toUpperCase(this string s) { return s.ToUpperInvariant(); }
        public static string toLowerCase(this string s) { return s.ToLowerInvariant(); }
        public static string trim(this string s) { return JsNum.TrimJs(s); }
        public static string trimStart(this string s) { return JsNum.TrimStartJs(s); }
        public static string trimEnd(this string s) { return JsNum.TrimEndJs(s); }

        /// Tartományon kívül a JS NaN-t ad; int visszatérésnél itt 0.
        public static int charCodeAt(this string s, int i = 0)
        {
            if (i < 0 || i >= s.Length) return 0;
            return s[i];
        }

        public static string charAt(this string s, int i)
        {
            if (i < 0 || i >= s.Length) return "";
            return s[i].ToString();
        }

        public static string at(this string s, int i)
        {
            if (i < 0) i += s.Length;
            if (i < 0 || i >= s.Length) return null;
            return s[i].ToString();
        }

        public static bool includes(this string s, string sub) { return s.IndexOf(sub ?? "undefined", StringComparison.Ordinal) >= 0; }
        public static bool startsWith(this string s, string sub) { return s.StartsWith(sub ?? "undefined", StringComparison.Ordinal); }
        public static bool endsWith(this string s, string sub) { return s.EndsWith(sub ?? "undefined", StringComparison.Ordinal); }

        public static int indexOf(this string s, string sub, int fromIndex = 0)
        {
            if (sub == null) sub = "undefined";
            int f = Math.Max(0, Math.Min(fromIndex, s.Length));
            return s.IndexOf(sub, f, StringComparison.Ordinal);
        }

        private static int Rel(int i, int len)
        {
            if (i < 0) return Math.Max(len + i, 0);
            return Math.Min(i, len);
        }

        public static string slice(this string s, int start, int? end = null)
        {
            int len = s.Length;
            int a = Rel(start, len);
            int b = end.HasValue ? Rel(end.Value, len) : len;
            return b > a ? s.Substring(a, b - a) : "";
        }

        public static string substring(this string s, int start, int? end = null)
        {
            int len = s.Length;
            int a = Math.Max(0, Math.Min(start, len));
            int b = end.HasValue ? Math.Max(0, Math.Min(end.Value, len)) : len;
            if (a > b) { int t = a; a = b; b = t; }
            return s.Substring(a, b - a);
        }

        public static string substr(this string s, int start, int? length = null)
        {
            int len = s.Length;
            int a = start < 0 ? Math.Max(len + start, 0) : Math.Min(start, len);
            int n = length.HasValue ? Math.Min(Math.Max(length.Value, 0), len - a) : len - a;
            return n <= 0 ? "" : s.Substring(a, n);
        }

        /// split(sep) – "" esetén karakterekre bont.
        public static List<string> split(this string s, string sep)
        {
            if (sep == null) return new List<string> { s };
            if (sep.Length == 0)
            {
                var r = new List<string>(s.Length);
                foreach (char c in s) r.Add(c.ToString());
                return r;
            }
            return new List<string>(s.Split(new[] { sep }, StringSplitOptions.None));
        }

        public static List<string> split(this string s, RegExp sep)
        {
            var re = sep.regex;
            var res = new List<string>();
            int size = s.Length;
            if (size == 0)
            {
                var m0 = re.Match(s);
                if (!(m0.Success && m0.Index == 0)) res.Add(s);
                return res;
            }
            int p = 0, q = 0;
            while (q < size)
            {
                var m = re.Match(s, q);
                if (!m.Success) break;
                q = m.Index;
                if (q >= size) break;
                int e = m.Index + m.Length;
                if (e == p || m.Length == 0 && q == p)
                {
                    if (m.Length == 0 && q > p)
                    {
                        // üres egyezés p után: vágás itt
                        res.Add(s.Substring(p, q - p));
                        for (int g = 1; g < m.Groups.Count; g++) res.Add(m.Groups[g].Success ? m.Groups[g].Value : null);
                        p = e;
                        q = p;
                        continue;
                    }
                    q++;
                    continue;
                }
                res.Add(s.Substring(p, q - p));
                for (int g = 1; g < m.Groups.Count; g++) res.Add(m.Groups[g].Success ? m.Groups[g].Value : null);
                p = e;
                q = p;
            }
            res.Add(s.Substring(p));
            return res;
        }

        /// A JS csereminták ($$, $&, $`, $', $1…$99, $<név>) kibontása.
        internal static string Expand(string repl, string matched, int pos, string input, Match m)
        {
            if (repl.IndexOf('$') < 0) return repl;
            var sb = new StringBuilder();
            int len = repl.Length;
            for (int i = 0; i < len; i++)
            {
                char c = repl[i];
                if (c != '$' || i + 1 >= len) { sb.Append(c); continue; }
                char n = repl[i + 1];
                if (n == '$') { sb.Append('$'); i++; }
                else if (n == '&') { sb.Append(matched); i++; }
                else if (n == '`') { sb.Append(input, 0, pos); i++; }
                else if (n == '\'') { int e = Math.Min(input.Length, pos + matched.Length); sb.Append(input, e, input.Length - e); i++; }
                else if (n >= '0' && n <= '9' && m != null)
                {
                    int gc = m.Groups.Count - 1;
                    int d1 = n - '0';
                    int num = -1, adv = 0;
                    if (i + 2 < len && repl[i + 2] >= '0' && repl[i + 2] <= '9')
                    {
                        int d2 = d1 * 10 + (repl[i + 2] - '0');
                        if (d2 >= 1 && d2 <= gc) { num = d2; adv = 2; }
                    }
                    if (num < 0 && d1 >= 1 && d1 <= gc) { num = d1; adv = 1; }
                    if (num < 0) { sb.Append('$'); continue; }
                    var g = m.Groups[num];
                    if (g.Success) sb.Append(g.Value);
                    i += adv;
                }
                else if (n == '<' && m != null)
                {
                    int close = repl.IndexOf('>', i + 2);
                    if (close < 0) { sb.Append('$'); continue; }
                    string name = repl.Substring(i + 2, close - i - 2);
                    var g = m.Groups[name];
                    if (g != null && g.Success) sb.Append(g.Value);
                    i = close;
                }
                else sb.Append('$');
            }
            return sb.ToString();
        }

        /// replace(szöveg, csere) – JS-szabály: CSAK az első előfordulást cseréli.
        public static string replace(this string s, string find, string repl)
        {
            if (find == null) find = "undefined";
            if (repl == null) repl = "undefined";
            int idx = s.IndexOf(find, StringComparison.Ordinal);
            if (idx < 0) return s;
            return s.Substring(0, idx) + Expand(repl, find, idx, s, null) + s.Substring(idx + find.Length);
        }

        /// replace(/…/[g], csere) – g nélkül csak az elsőt; $1 stb. hivatkozással.
        public static string replace(this string s, RegExp re, string repl)
        {
            if (repl == null) repl = "undefined";
            if (re.global)
            {
                re.lastIndex = 0;
                return re.regex.Replace(s, m => Expand(repl, m.Value, m.Index, s, m));
            }
            var m1 = re.regex.Match(s);
            if (!m1.Success) return s;
            return s.Substring(0, m1.Index) + Expand(repl, m1.Value, m1.Index, s, m1) + s.Substring(m1.Index + m1.Length);
        }

        public static string replace(this string s, RegExp re, Func<Match, string> f)
        {
            if (re.global)
            {
                re.lastIndex = 0;
                return re.regex.Replace(s, m => f(m) ?? "undefined");
            }
            var m1 = re.regex.Match(s);
            if (!m1.Success) return s;
            return s.Substring(0, m1.Index) + (f(m1) ?? "undefined") + s.Substring(m1.Index + m1.Length);
        }

        public static string replaceAll(this string s, string find, string repl)
        {
            if (find == null) find = "undefined";
            if (repl == null) repl = "undefined";
            int adv = Math.Max(1, find.Length);
            var positions = new List<int>();
            int idx = s.IndexOf(find, 0, StringComparison.Ordinal);
            while (idx >= 0)
            {
                positions.Add(idx);
                if (idx + adv > s.Length) break;
                idx = s.IndexOf(find, idx + adv, StringComparison.Ordinal);
            }
            if (positions.Count == 0) return s;
            var sb = new StringBuilder();
            int end = 0;
            foreach (var p in positions)
            {
                sb.Append(s, end, p - end);
                sb.Append(Expand(repl, find, p, s, null));
                end = p + find.Length;
            }
            sb.Append(s, end, s.Length - end);
            return sb.ToString();
        }

        public static string repeat(this string s, int n)
        {
            if (n < 0) throw new ArgumentOutOfRangeException("n", "Invalid count value: " + n);
            if (n == 0 || s.Length == 0) return "";
            return new StringBuilder(s.Length * n).Insert(0, s, n).ToString();
        }

        /// normalize("NFD") – ékezet-leválasztáshoz.
        public static string normalize(this string s, string form = "NFC")
        {
            NormalizationForm nf;
            switch ((form ?? "NFC").ToUpperInvariant())
            {
                case "NFC": nf = NormalizationForm.FormC; break;
                case "NFD": nf = NormalizationForm.FormD; break;
                case "NFKC": nf = NormalizationForm.FormKC; break;
                case "NFKD": nf = NormalizationForm.FormKD; break;
                default: throw new ArgumentException("The normalization form should be one of NFC, NFD, NFKC, NFKD.");
            }
            return s.Normalize(nf);
        }

        public static int localeCompare(this string s, string other)
        {
            int r = CultureInfo.InvariantCulture.CompareInfo.Compare(s, other ?? "undefined", CompareOptions.None);
            return r < 0 ? -1 : r > 0 ? 1 : 0;
        }

        /// s.match(/…/) – találat csoportjai vagy null.
        public static List<string> match(this string s, RegExp re)
        {
            if (re.global)
            {
                re.lastIndex = 0;
                var ms = re.regex.Matches(s);
                if (ms.Count == 0) return null;
                var r = new List<string>(ms.Count);
                foreach (Match m in ms) r.Add(m.Value);
                return r;
            }
            var m1 = re.regex.Match(s);
            return m1.Success ? RegExp.GroupsOf(m1) : null;
        }

        /// /…/.test(s) Regex-re is.
        public static bool test(this Regex re, string s) { return re.IsMatch(s ?? "undefined"); }
    }
}
