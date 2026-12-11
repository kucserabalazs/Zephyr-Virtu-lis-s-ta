// FILE: Assets/BR2/Three/JsJson.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: JSON-olvasó/-író, JS-számformázás és típusátváltás (belső segédek).
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.Numerics;
using System.Reflection;
using System.Text;
using System.Text.RegularExpressions;

namespace Zephyr.BR2.Three
{
    /// JS-számszabályok (formázás, értelmezés, ToInt32).
    internal static class JsNum
    {
        private static readonly CultureInfo Inv = CultureInfo.InvariantCulture;

        internal static readonly char[] Ws =
        {
            '\t', '\n', '\v', '\f', '\r', ' ', '\u00A0', '\u1680', '\u2000', '\u2001', '\u2002', '\u2003', '\u2004', '\u2005',
            '\u2006', '\u2007', '\u2008', '\u2009', '\u200A', '\u2028', '\u2029', '\u202F', '\u205F', '\u3000', '\uFEFF'
        };

        internal static readonly Regex FloatPrefix = new Regex(@"^[+-]?(?:Infinity|(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?)", RegexOptions.CultureInvariant);
        private static readonly Regex DecimalRe = new Regex(@"^[+-]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$", RegexOptions.CultureInvariant);

        internal static string TrimJs(string s) { return s.Trim(Ws); }
        internal static string TrimStartJs(string s) { return s.TrimStart(Ws); }
        internal static string TrimEndJs(string s) { return s.TrimEnd(Ws); }

        internal static bool IsNumber(object v)
        {
            return v is double || v is float || v is int || v is long || v is short || v is byte ||
                   v is uint || v is ulong || v is ushort || v is sbyte || v is decimal;
        }

        internal static double ToDouble(object v)
        {
            switch (v)
            {
                case double d: return d;
                case float f: return f;
                case int i: return i;
                case long l: return l;
                case short s: return s;
                case byte b: return b;
                case uint ui: return ui;
                case ulong ul: return ul;
                case ushort us: return us;
                case sbyte sb: return sb;
                case decimal m: return (double)m;
            }
            return Convert.ToDouble(v, Inv);
        }

        /// A JsObj-ba írt számokat double-lé alakítja (a JS-ben minden szám double).
        internal static object Normalize(object v)
        {
            if (v == null || v is double) return v;
            if (IsNumber(v)) return ToDouble(v);
            return v;
        }

        internal static int DigitVal(char c)
        {
            if (c >= '0' && c <= '9') return c - '0';
            if (c >= 'a' && c <= 'z') return c - 'a' + 10;
            if (c >= 'A' && c <= 'Z') return c - 'A' + 10;
            return -1;
        }

        internal static uint ToUint32(double x)
        {
            if (double.IsNaN(x) || double.IsInfinity(x)) return 0;
            double t = Math.Truncate(x);
            double m = t % 4294967296.0;
            if (m < 0) m += 4294967296.0;
            return (uint)m;
        }

        internal static int ToInt32(double x) { return unchecked((int)ToUint32(x)); }

        internal static double ParseDouble(string s)
        {
            try { return double.Parse(s, NumberStyles.Float, Inv); }
            catch (OverflowException) { return s.TrimStart()[0] == '-' ? double.NegativeInfinity : double.PositiveInfinity; }
        }

        internal static double StringToNumber(string s)
        {
            s = TrimJs(s);
            if (s.Length == 0) return 0;
            if (s == "Infinity" || s == "+Infinity") return double.PositiveInfinity;
            if (s == "-Infinity") return double.NegativeInfinity;
            if (s.Length > 2 && s[0] == '0')
            {
                char p = s[1];
                int radix = (p == 'x' || p == 'X') ? 16 : (p == 'o' || p == 'O') ? 8 : (p == 'b' || p == 'B') ? 2 : 0;
                if (radix != 0)
                {
                    double acc = 0;
                    for (int i = 2; i < s.Length; i++)
                    {
                        int dv = DigitVal(s[i]);
                        if (dv < 0 || dv >= radix) return double.NaN;
                        acc = acc * radix + dv;
                    }
                    return acc;
                }
            }
            if (!DecimalRe.IsMatch(s)) return double.NaN;
            return ParseDouble(s);
        }

        /// Number.prototype.toString() – a legrövidebb visszaolvasható alak, JS-szabályokkal.
        internal static string ToStr(double d)
        {
            if (double.IsNaN(d)) return "NaN";
            if (d == 0) return "0";
            if (double.IsPositiveInfinity(d)) return "Infinity";
            if (double.IsNegativeInfinity(d)) return "-Infinity";
            if (d == Math.Floor(d) && Math.Abs(d) < 1e15) return ((long)d).ToString(Inv);
            string r = d.ToString("G15", Inv);
            if (ParseDouble(r) != d)
            {
                r = d.ToString("G16", Inv);
                if (ParseDouble(r) != d) r = d.ToString("G17", Inv);
            }
            return Reformat(r);
        }

        private static string Reformat(string g)
        {
            bool neg = g[0] == '-';
            if (neg) g = g.Substring(1);
            int exp = 0;
            int ei = g.IndexOfAny(new[] { 'E', 'e' });
            string mant = g;
            if (ei >= 0)
            {
                exp = int.Parse(g.Substring(ei + 1), NumberStyles.AllowLeadingSign, Inv);
                mant = g.Substring(0, ei);
            }
            int dot = mant.IndexOf('.');
            int intLen = dot < 0 ? mant.Length : dot;
            string digits = dot < 0 ? mant : mant.Remove(dot, 1);
            int lz = 0;
            while (lz < digits.Length && digits[lz] == '0') lz++;
            digits = digits.Substring(lz).TrimEnd('0');
            if (digits.Length == 0) return "0";
            int n = intLen - lz + exp;
            int k = digits.Length;
            var sb = new StringBuilder();
            if (neg) sb.Append('-');
            if (k <= n && n <= 21)
            {
                sb.Append(digits).Append('0', n - k);
            }
            else if (0 < n && n <= 21)
            {
                sb.Append(digits, 0, n).Append('.').Append(digits, n, k - n);
            }
            else if (-6 < n && n <= 0)
            {
                sb.Append("0.").Append('0', -n).Append(digits);
            }
            else
            {
                sb.Append(digits[0]);
                if (k > 1) sb.Append('.').Append(digits, 1, k - 1);
                sb.Append('e').Append(n - 1 >= 0 ? '+' : '-').Append(Math.Abs(n - 1).ToString(Inv));
            }
            return sb.ToString();
        }

        /// round-half-up(x · 10^f) a double PONTOS értékéből (a toFixed szabálya).
        internal static BigInteger ScaledRoundHalfUp(double x, int f)
        {
            long bits = BitConverter.DoubleToInt64Bits(x);
            int exp = (int)((bits >> 52) & 0x7FF);
            long man = bits & 0xFFFFFFFFFFFFFL;
            if (exp == 0) exp = 1;
            else man |= 1L << 52;
            int e = exp - 1075;
            BigInteger m = man;
            BigInteger p10 = BigInteger.Pow(10, f);
            if (e >= 0) return (m << e) * p10;
            BigInteger num = m * p10;
            BigInteger den = BigInteger.One << (-e);
            return (num * 2 + den) / (den * 2);
        }
    }

    /// Referencia szerinti egyenlőség (körhivatkozás-figyelés).
    internal sealed class RefEq : IEqualityComparer<object>
    {
        internal static readonly RefEq Instance = new RefEq();
        public new bool Equals(object a, object b) { return ReferenceEquals(a, b); }
        public int GetHashCode(object o) { return System.Runtime.CompilerServices.RuntimeHelpers.GetHashCode(o); }
    }

    /// JSON.parse / JSON.stringify megvalósítása.
    internal static class JsJson
    {
        private static readonly System.Collections.Concurrent.ConcurrentDictionary<Type, FieldInfo[]> _fields =
            new System.Collections.Concurrent.ConcurrentDictionary<Type, FieldInfo[]>();

        internal static FieldInfo[] Fields(Type t)
        {
            return _fields.GetOrAdd(t, tt =>
            {
                var fs = tt.GetFields(BindingFlags.Public | BindingFlags.Instance);
                Array.Sort(fs, (a, b) => a.MetadataToken.CompareTo(b.MetadataToken));
                return fs;
            });
        }

        // ------------------------------------------------------------------ olvasó
        internal static object Parse(string text)
        {
            if (text == null) text = "null";
            return new Reader(text).ParseRoot();
        }

        private sealed class Reader
        {
            private readonly string s;
            private int i;

            public Reader(string s) { this.s = s; }

            public object ParseRoot()
            {
                Ws();
                object v = Value();
                Ws();
                if (i < s.Length) throw Unexpected();
                return v;
            }

            private void Ws()
            {
                while (i < s.Length)
                {
                    char c = s[i];
                    if (c == ' ' || c == '\t' || c == '\n' || c == '\r') i++;
                    else break;
                }
            }

            private Exception Unexpected()
            {
                if (i >= s.Length) return new FormatException("Unexpected end of JSON input");
                return new FormatException("Unexpected token " + s[i] + " in JSON at position " + i);
            }

            private object Value()
            {
                if (i >= s.Length) throw Unexpected();
                char c = s[i];
                switch (c)
                {
                    case '{': return Obj();
                    case '[': return Arr();
                    case '"': return Str();
                    case 't': Lit("true"); return true;
                    case 'f': Lit("false"); return false;
                    case 'n': Lit("null"); return null;
                }
                if (c == '-' || (c >= '0' && c <= '9')) return Num();
                throw Unexpected();
            }

            private void Lit(string w)
            {
                for (int k = 0; k < w.Length; k++)
                {
                    if (i >= s.Length || s[i] != w[k]) throw Unexpected();
                    i++;
                }
            }

            private object Obj()
            {
                i++;
                var o = new JsObj();
                Ws();
                if (i < s.Length && s[i] == '}') { i++; return o; }
                while (true)
                {
                    Ws();
                    if (i >= s.Length || s[i] != '"') throw Unexpected();
                    string k = Str();
                    Ws();
                    if (i >= s.Length || s[i] != ':') throw Unexpected();
                    i++;
                    Ws();
                    object v = Value();
                    o[k] = v;
                    Ws();
                    if (i >= s.Length) throw Unexpected();
                    if (s[i] == ',') { i++; continue; }
                    if (s[i] == '}') { i++; return o; }
                    throw Unexpected();
                }
            }

            private object Arr()
            {
                i++;
                var l = new List<object>();
                Ws();
                if (i < s.Length && s[i] == ']') { i++; return l; }
                while (true)
                {
                    Ws();
                    l.Add(Value());
                    Ws();
                    if (i >= s.Length) throw Unexpected();
                    if (s[i] == ',') { i++; continue; }
                    if (s[i] == ']') { i++; return l; }
                    throw Unexpected();
                }
            }

            private static bool IsDigit(char c) { return c >= '0' && c <= '9'; }

            private object Num()
            {
                int st = i;
                if (s[i] == '-') i++;
                if (i >= s.Length) throw Unexpected();
                if (s[i] == '0') i++;
                else if (s[i] >= '1' && s[i] <= '9') { while (i < s.Length && IsDigit(s[i])) i++; }
                else throw Unexpected();
                if (i < s.Length && s[i] == '.')
                {
                    i++;
                    if (!(i < s.Length && IsDigit(s[i]))) throw Unexpected();
                    while (i < s.Length && IsDigit(s[i])) i++;
                }
                if (i < s.Length && (s[i] == 'e' || s[i] == 'E'))
                {
                    i++;
                    if (i < s.Length && (s[i] == '+' || s[i] == '-')) i++;
                    if (!(i < s.Length && IsDigit(s[i]))) throw Unexpected();
                    while (i < s.Length && IsDigit(s[i])) i++;
                }
                return JsNum.ParseDouble(s.Substring(st, i - st));
            }

            private string Str()
            {
                i++;
                StringBuilder sb = null;
                int start = i;
                while (true)
                {
                    if (i >= s.Length) throw new FormatException("Unterminated string in JSON at position " + i);
                    char c = s[i];
                    if (c == '"')
                    {
                        string r = sb == null ? s.Substring(start, i - start) : sb.Append(s, start, i - start).ToString();
                        i++;
                        return r;
                    }
                    if (c < 0x20) throw new FormatException("Bad control character in string literal in JSON at position " + i);
                    if (c == '\\')
                    {
                        if (sb == null) sb = new StringBuilder();
                        sb.Append(s, start, i - start);
                        i++;
                        if (i >= s.Length) throw Unexpected();
                        char e = s[i];
                        switch (e)
                        {
                            case '"': sb.Append('"'); break;
                            case '\\': sb.Append('\\'); break;
                            case '/': sb.Append('/'); break;
                            case 'b': sb.Append('\b'); break;
                            case 'f': sb.Append('\f'); break;
                            case 'n': sb.Append('\n'); break;
                            case 'r': sb.Append('\r'); break;
                            case 't': sb.Append('\t'); break;
                            case 'u':
                                {
                                    if (i + 4 >= s.Length) throw new FormatException("Bad Unicode escape in JSON at position " + i);
                                    int code = 0;
                                    for (int k = 1; k <= 4; k++)
                                    {
                                        int dv = JsNum.DigitVal(s[i + k]);
                                        if (dv < 0 || dv > 15) throw new FormatException("Bad Unicode escape in JSON at position " + i);
                                        code = code * 16 + dv;
                                    }
                                    sb.Append((char)code);
                                    i += 4;
                                    break;
                                }
                            default: throw Unexpected();
                        }
                        i++;
                        start = i;
                        continue;
                    }
                    i++;
                }
            }
        }

        // ------------------------------------------------------------------ író
        internal static void Quote(StringBuilder sb, string s)
        {
            sb.Append('"');
            for (int i = 0; i < s.Length; i++)
            {
                char c = s[i];
                switch (c)
                {
                    case '"': sb.Append("\\\""); break;
                    case '\\': sb.Append("\\\\"); break;
                    case '\b': sb.Append("\\b"); break;
                    case '\f': sb.Append("\\f"); break;
                    case '\n': sb.Append("\\n"); break;
                    case '\r': sb.Append("\\r"); break;
                    case '\t': sb.Append("\\t"); break;
                    default:
                        if (c < 0x20) sb.Append("\\u").Append(((int)c).ToString("x4"));
                        else if (char.IsHighSurrogate(c))
                        {
                            if (i + 1 < s.Length && char.IsLowSurrogate(s[i + 1])) { sb.Append(c).Append(s[i + 1]); i++; }
                            else sb.Append("\\u").Append(((int)c).ToString("x4"));
                        }
                        else if (char.IsLowSurrogate(c)) sb.Append("\\u").Append(((int)c).ToString("x4"));
                        else sb.Append(c);
                        break;
                }
            }
            sb.Append('"');
        }

        internal static string Stringify(object value, object replacer, object space)
        {
            var w = new Writer();
            if (space != null)
            {
                if (JsNum.IsNumber(space))
                {
                    double d = JsNum.ToDouble(space);
                    int n = double.IsNaN(d) ? 0 : (int)Math.Min(10, Math.Max(0, Math.Floor(d)));
                    w.gap = new string(' ', n);
                }
                else if (space is string ss) w.gap = ss.Length > 10 ? ss.Substring(0, 10) : ss;
            }
            w.rep = replacer as Func<string, object, object>;
            if (w.rep == null && replacer is IEnumerable en && !(replacer is string))
            {
                w.allow = new List<string>();
                var seen = new HashSet<string>();
                foreach (var it in en)
                {
                    string k = null;
                    if (it is string ks) k = ks;
                    else if (JsNum.IsNumber(it)) k = Js.str(it);
                    if (k != null && seen.Add(k)) w.allow.Add(k);
                }
            }
            object v = value;
            if (w.rep != null) v = w.rep("", v);
            var sb = new StringBuilder();
            if (!w.Ser(sb, v, "")) return null;
            return sb.ToString();
        }

        private sealed class Writer
        {
            public string gap = "";
            public Func<string, object, object> rep;
            public List<string> allow;
            private readonly HashSet<object> stack = new HashSet<object>(RefEq.Instance);

            public bool Ser(StringBuilder sb, object v, string indent)
            {
                if (v == null) { sb.Append("null"); return true; }
                if (v is UnityEngine.Object uo && uo == null) { sb.Append("null"); return true; }
                switch (v)
                {
                    case string s: Quote(sb, s); return true;
                    case bool b: sb.Append(b ? "true" : "false"); return true;
                    case char c: Quote(sb, c.ToString()); return true;
                    case Delegate _: return false;
                }
                if (v is Enum) v = Convert.ToDouble(v, CultureInfo.InvariantCulture);
                if (JsNum.IsNumber(v))
                {
                    double d = JsNum.ToDouble(v);
                    sb.Append(double.IsNaN(d) || double.IsInfinity(d) ? "null" : JsNum.ToStr(d));
                    return true;
                }
                if (v is JsObj jo)
                {
                    return SerProps(sb, jo, jo.keys(), k => jo[k], jo.has, indent);
                }
                if (v is IDictionary dict)
                {
                    var keys = new List<string>();
                    var map = new Dictionary<string, object>();
                    foreach (DictionaryEntry de in dict)
                    {
                        string k = Js.str(de.Key);
                        if (!map.ContainsKey(k)) keys.Add(k);
                        map[k] = de.Value;
                    }
                    return SerProps(sb, v, keys, k => { object x; return map.TryGetValue(k, out x) ? x : null; }, map.ContainsKey, indent);
                }
                if (v is IList list) return SerArr(sb, v, list, indent);
                var vt = v.GetType();
                if (vt.IsGenericType && vt.GetGenericTypeDefinition() == typeof(HashSet<>)) { sb.Append("{}"); return true; }
                if (v is IEnumerable en)
                {
                    var tmp = new List<object>();
                    foreach (var x in en) tmp.Add(x);
                    return SerArr(sb, v, tmp, indent);
                }
                var fs = Fields(vt);
                var names = new List<string>(fs.Length);
                var fmap = new Dictionary<string, FieldInfo>();
                foreach (var f in fs)
                {
                    if (fmap.ContainsKey(f.Name)) continue;
                    names.Add(f.Name);
                    fmap[f.Name] = f;
                }
                return SerProps(sb, v, names, k => fmap[k].GetValue(v), fmap.ContainsKey, indent);
            }

            private bool SerProps(StringBuilder sb, object holder, List<string> keys, Func<string, object> get, Func<string, bool> has, string indent)
            {
                if (!stack.Add(holder)) throw new InvalidOperationException("Converting circular structure to JSON");
                string inner = indent + gap;
                var parts = new List<string>();
                IEnumerable<string> ks = allow != null ? (IEnumerable<string>)allow : keys;
                foreach (var k in ks)
                {
                    if (allow != null && !has(k)) continue;
                    object x = get(k);
                    if (rep != null) x = rep(k, x);
                    var sub = new StringBuilder();
                    if (!Ser(sub, x, inner)) continue;
                    var p = new StringBuilder();
                    Quote(p, k);
                    p.Append(':');
                    if (gap.Length > 0) p.Append(' ');
                    p.Append(sub);
                    parts.Add(p.ToString());
                }
                stack.Remove(holder);
                Wrap(sb, '{', '}', parts, indent, inner);
                return true;
            }

            private bool SerArr(StringBuilder sb, object holder, IList items, string indent)
            {
                if (!stack.Add(holder)) throw new InvalidOperationException("Converting circular structure to JSON");
                string inner = indent + gap;
                var parts = new List<string>(items.Count);
                for (int idx = 0; idx < items.Count; idx++)
                {
                    object x = items[idx];
                    if (rep != null) x = rep(idx.ToString(CultureInfo.InvariantCulture), x);
                    var sub = new StringBuilder();
                    if (!Ser(sub, x, inner)) { sub.Clear(); sub.Append("null"); }
                    parts.Add(sub.ToString());
                }
                stack.Remove(holder);
                Wrap(sb, '[', ']', parts, indent, inner);
                return true;
            }

            private void Wrap(StringBuilder sb, char open, char close, List<string> parts, string indent, string inner)
            {
                if (parts.Count == 0) { sb.Append(open).Append(close); return; }
                if (gap.Length == 0)
                {
                    sb.Append(open);
                    for (int i = 0; i < parts.Count; i++)
                    {
                        if (i > 0) sb.Append(',');
                        sb.Append(parts[i]);
                    }
                    sb.Append(close);
                    return;
                }
                sb.Append(open).Append('\n').Append(inner);
                for (int i = 0; i < parts.Count; i++)
                {
                    if (i > 0) sb.Append(",\n").Append(inner);
                    sb.Append(parts[i]);
                }
                sb.Append('\n').Append(indent).Append(close);
            }
        }
    }

    /// Dinamikus érték → C#-típus átváltás (JsObj.Get<T>, JSON.parse<T>).
    /// BR2-TODO: IL2CPP-n a MakeGenericType/Activator miatt a ritka típusokhoz link.xml / előre példányosítás kellhet.
    internal static class JsConv
    {
        private static long ToLong(double d)
        {
            if (double.IsNaN(d)) return 0;
            if (d >= 9.2e18) return long.MaxValue;
            if (d <= -9.2e18) return long.MinValue;
            return (long)Math.Truncate(d);
        }

        internal static object To(Type t, object v, out bool ok)
        {
            ok = true;
            try
            {
                if (t == typeof(object)) return v;
                Type under = Nullable.GetUnderlyingType(t);
                if (v == null)
                {
                    if (t.IsValueType && under == null) { ok = false; return Activator.CreateInstance(t); }
                    return null;
                }
                if (under != null) t = under;
                if (t.IsInstanceOfType(v)) return v;
                if (t == typeof(double)) return Js.num(v);
                if (t == typeof(float)) return (float)Js.num(v);
                if (t == typeof(int)) return (int)Math.Max(int.MinValue, Math.Min(int.MaxValue, ToLong(Js.num(v))));
                if (t == typeof(long)) return ToLong(Js.num(v));
                if (t == typeof(short)) return (short)Math.Max(short.MinValue, Math.Min(short.MaxValue, ToLong(Js.num(v))));
                if (t == typeof(byte)) return (byte)Math.Max(0, Math.Min(255, ToLong(Js.num(v))));
                if (t == typeof(uint)) return (uint)Math.Max(0, Math.Min(uint.MaxValue, ToLong(Js.num(v))));
                if (t == typeof(ushort)) return (ushort)Math.Max(0, Math.Min(ushort.MaxValue, ToLong(Js.num(v))));
                if (t == typeof(sbyte)) return (sbyte)Math.Max(sbyte.MinValue, Math.Min(sbyte.MaxValue, ToLong(Js.num(v))));
                if (t == typeof(ulong)) return (ulong)Math.Max(0, ToLong(Js.num(v)));
                if (t == typeof(decimal)) return (decimal)Js.num(v);
                if (t == typeof(bool)) return Js.truthy(v);
                if (t == typeof(string)) return Js.str(v);
                if (t == typeof(char)) { string s = Js.str(v); return s.Length > 0 ? s[0] : '\0'; }
                if (t.IsEnum)
                {
                    if (v is string es) return Enum.Parse(t, es, true);
                    return Enum.ToObject(t, ToLong(Js.num(v)));
                }
                if (t.IsArray && v is IList srcA)
                {
                    var et = t.GetElementType();
                    var arr = Array.CreateInstance(et, srcA.Count);
                    for (int i = 0; i < srcA.Count; i++)
                    {
                        bool eok;
                        arr.SetValue(To(et, srcA[i], out eok), i);
                    }
                    return arr;
                }
                if (t.IsGenericType)
                {
                    var gd = t.GetGenericTypeDefinition();
                    var ga = t.GetGenericArguments();
                    if ((gd == typeof(List<>) || gd == typeof(IList<>) || gd == typeof(IEnumerable<>) || gd == typeof(ICollection<>) ||
                         gd == typeof(IReadOnlyList<>) || gd == typeof(IReadOnlyCollection<>)) && v is IList srcL)
                    {
                        var list = (IList)Activator.CreateInstance(typeof(List<>).MakeGenericType(ga[0]));
                        foreach (var x in srcL)
                        {
                            bool eok;
                            list.Add(To(ga[0], x, out eok));
                        }
                        return list;
                    }
                    if (gd == typeof(HashSet<>) && v is IList srcH)
                    {
                        var hs = Activator.CreateInstance(t);
                        var add = t.GetMethod("Add");
                        foreach (var x in srcH)
                        {
                            bool eok;
                            add.Invoke(hs, new[] { To(ga[0], x, out eok) });
                        }
                        return hs;
                    }
                    if ((gd == typeof(Dictionary<,>) || gd == typeof(IDictionary<,>)) && ga[0] == typeof(string) && v is JsObj srcD)
                    {
                        var d = (IDictionary)Activator.CreateInstance(typeof(Dictionary<,>).MakeGenericType(ga[0], ga[1]));
                        foreach (var kv in srcD)
                        {
                            bool eok;
                            d[kv.Key] = To(ga[1], kv.Value, out eok);
                        }
                        return d;
                    }
                }
                if (t == typeof(JsObj) && v is IDictionary srcM)
                {
                    var o = new JsObj();
                    foreach (DictionaryEntry de in srcM) o[Js.str(de.Key)] = de.Value;
                    return o;
                }
                if (v is JsObj jo && !t.IsAbstract && !t.IsInterface && !t.IsPrimitive)
                {
                    object inst = Activator.CreateInstance(t);
                    foreach (var f in JsJson.Fields(t))
                    {
                        if (f.IsLiteral || !jo.has(f.Name)) continue;
                        object raw = jo[f.Name];
                        if (raw == null)
                        {
                            if (!f.FieldType.IsValueType || Nullable.GetUnderlyingType(f.FieldType) != null) f.SetValue(inst, null);
                            continue;
                        }
                        bool fok;
                        object fv = To(f.FieldType, raw, out fok);
                        if (fok) f.SetValue(inst, fv);
                    }
                    return inst;
                }
                if (v is IConvertible && typeof(IConvertible).IsAssignableFrom(t))
                    return Convert.ChangeType(v, t, CultureInfo.InvariantCulture);
            }
            catch (Exception) { }
            ok = false;
            return null;
        }
    }
}
