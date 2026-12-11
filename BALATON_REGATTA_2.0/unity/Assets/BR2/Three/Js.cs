// FILE: Assets/BR2/Three/Js.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: JS-szerű globális segédek.
// Használat a játékfájlokban:  using static Zephyr.BR2.Three.Js;  using Zephyr.BR2.Three;
// A beágyazott osztályok (console, JSON, localStorage, performance, Date, Number) a „using static” miatt
// minősítés nélkül elérhetők, így a JS-sorok szinte változatlanok maradnak: console.warn(...), JSON.parse(...).
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

namespace Zephyr.BR2.Three
{
    /// JS globális függvények és objektumok (window-szint). Minden szám double, mint a JS-ben.
    public static class Js
    {
        // ------------------------------------------------------------------ számkonstansok
        /// JS NaN.
        public const double NaN = double.NaN;
        /// JS Infinity.
        public const double Infinity = double.PositiveInfinity;

        // ------------------------------------------------------------------ időzítők (a réteg ütemezője, fő szál, BR2Main.Update elején)
        /// setTimeout(fn, ms) – egyszeri hívás ms ezredmásodperc múlva (valós idő, mint a böngészőben). Azonosító > 0.
        public static int setTimeout(Action fn, double ms = 0) { return JsScheduler.AddTimer(fn, ms, false); }
        /// clearTimeout(id) – 0 vagy ismeretlen azonosítóra nem csinál semmit.
        public static void clearTimeout(int id) { JsScheduler.ClearTimer(id); }
        /// setInterval(fn, ms) – ismétlődő hívás.
        public static int setInterval(Action fn, double ms) { return JsScheduler.AddTimer(fn, ms, true); }
        /// clearInterval(id).
        public static void clearInterval(int id) { JsScheduler.ClearTimer(id); }
        /// requestAnimationFrame(cb) – a következő képkockán hívja, paraméter: performance.now() ms.
        public static int requestAnimationFrame(Action<double> cb) { return JsScheduler.AddRaf(cb); }
        /// cancelAnimationFrame(id).
        public static void cancelAnimationFrame(int id) { JsScheduler.CancelRaf(id); }

        // ------------------------------------------------------------------ böngésző-objektumok (Dom.cs csonkjai)
        /// window – ZephyrTour, ZEPHYR, ZephyrWorld, ZephyrP, speechSynthesis, addEventListener.
        public static Window window => Dom.window;
        /// document – createElement("canvas") valódi; a többi csonk. BR2-TODO (2D felület).
        public static Document document => Dom.document;
        /// navigator – userAgent, xr.isSessionSupported.
        public static Navigator navigator => Dom.navigator;
        /// location – csonk.
        public static Location location => Dom.window.location;
        /// speechSynthesis – csonk (később saját hang).
        public static SpeechSynthesis speechSynthesis => Dom.window.speechSynthesis;

        /// fetch(url, init) → UnityWebRequest; a relatív URL a StreamingAssets/BR2/ mappára képződik.
        public static JsPromise<FetchResponse> fetch(string url, JsObj init = null) { return JsFetch.Start(url, init); }

        // ------------------------------------------------------------------ JS-típusműveletek
        /// JS igazságérték: null, false, 0, NaN, "" → false; minden más (üres tömb/objektum is) → true.
        public static bool truthy(object v)
        {
            switch (v)
            {
                case null: return false;
                case bool b: return b;
                case double d: return d != 0 && !double.IsNaN(d);
                case float f: return f != 0 && !float.IsNaN(f);
                case int i: return i != 0;
                case long l: return l != 0;
                case string s: return s.Length > 0;
            }
            if (v is UnityEngine.Object uo) return uo != null; // megsemmisített Unity-objektum „hamis”
            if (JsNum.IsNumber(v)) { double d = JsNum.ToDouble(v); return d != 0 && !double.IsNaN(d); }
            return true;
        }

        /// a || b – ha a „igaz”, a; különben b. Számoknál: x || 0 → or_(x, 0).
        public static T or_<T>(T a, T b) { return truthy(a) ? a : b; }
        /// a && b – ha a „hamis”, a; különben b.
        public static T and_<T>(T a, T b) { return truthy(a) ? b : a; }

        /// typeof x – "number", "string", "boolean", "function" (Delegate), "undefined" (null), "object".
        public static string typeof_(object v)
        {
            if (v == null) return "undefined";
            if (v is string || v is char) return "string";
            if (v is bool) return "boolean";
            if (JsNum.IsNumber(v)) return "number";
            if (v is Delegate) return "function";
            return "object";
        }

        private static readonly System.Collections.Concurrent.ConcurrentDictionary<Type, bool> _ownToString =
            new System.Collections.Concurrent.ConcurrentDictionary<Type, bool>();

        private static bool HasOwnToString(Type t)
        {
            return _ownToString.GetOrAdd(t, tt =>
            {
                var m = tt.GetMethod("ToString", Type.EmptyTypes);
                return m != null && m.DeclaringType != typeof(object) && m.DeclaringType != typeof(ValueType);
            });
        }

        /// String(x) – JS-formázás (invariáns kultúra, legrövidebb visszaolvasható szám, 1e21 felett exponenciális).
        public static string str(object v)
        {
            switch (v)
            {
                case null: return "undefined";
                case string s: return s;
                case double d: return JsNum.ToStr(d);
                case int i: return i.ToString(CultureInfo.InvariantCulture);
                case bool b: return b ? "true" : "false";
                case float f: return JsNum.ToStr(f);
                case char c: return c.ToString();
            }
            if (v is UnityEngine.Object uo && uo == null) return "null";
            if (JsNum.IsNumber(v)) return JsNum.ToStr(JsNum.ToDouble(v));
            if (v is Enum) return JsNum.ToStr(Convert.ToDouble(v, CultureInfo.InvariantCulture));
            if (v is Exception e) return "Error: " + e.Message;
            if (v is Delegate) return "function () { [native code] }";
            if (v is JsObj) return "[object Object]";
            if (v is IDictionary) return "[object Map]";
            if (v is IList list)
            {
                var sb = new StringBuilder();
                for (int k = 0; k < list.Count; k++)
                {
                    if (k > 0) sb.Append(',');
                    var x = list[k];
                    if (x != null) sb.Append(str(x));
                }
                return sb.ToString();
            }
            if (HasOwnToString(v.GetType())) return v.ToString();
            return "[object Object]";
        }

        /// Number(x) – szöveg/bool/null átváltása JS-szabály szerint (érvénytelen → NaN).
        public static double num(object v)
        {
            switch (v)
            {
                case null: return 0; // Number(null) = 0
                case double d: return d;
                case bool b: return b ? 1 : 0;
                case string s: return JsNum.StringToNumber(s);
                case char c: return JsNum.StringToNumber(c.ToString());
            }
            if (JsNum.IsNumber(v)) return JsNum.ToDouble(v);
            if (v is Enum) return Convert.ToDouble(v, CultureInfo.InvariantCulture);
            if (v is IList && !(v is string)) return JsNum.StringToNumber(str(v));
            return double.NaN;
        }

        /// parseFloat(s).
        public static double parseFloat(object s)
        {
            string t = JsNum.TrimStartJs(str(s));
            var m = JsNum.FloatPrefix.Match(t);
            if (!m.Success || m.Length == 0) return double.NaN;
            string v = m.Value;
            if (v.EndsWith("Infinity", StringComparison.Ordinal)) return v[0] == '-' ? double.NegativeInfinity : double.PositiveInfinity;
            return JsNum.ParseDouble(v);
        }

        /// parseInt(s, radix).
        public static double parseInt(object s, int radix = 10)
        {
            string t = JsNum.TrimJs(str(s));
            int i = 0, len = t.Length;
            double sign = 1;
            if (i < len && (t[i] == '+' || t[i] == '-')) { if (t[i] == '-') sign = -1; i++; }
            bool strip = true;
            if (radix != 0)
            {
                if (radix < 2 || radix > 36) return double.NaN;
                if (radix != 16) strip = false;
            }
            else radix = 10;
            if (strip && i + 1 < len && t[i] == '0' && (t[i + 1] == 'x' || t[i + 1] == 'X')) { i += 2; radix = 16; }
            int start = i;
            while (i < len)
            {
                int d = JsNum.DigitVal(t[i]);
                if (d < 0 || d >= radix) break;
                i++;
            }
            if (i == start) return double.NaN;
            if (radix == 10) return sign * JsNum.ParseDouble(t.Substring(start, i - start));
            double acc = 0;
            for (int k = start; k < i; k++) acc = acc * radix + JsNum.DigitVal(t[k]);
            return sign * acc;
        }

        /// isNaN(x).
        public static bool isNaN(double v) { return double.IsNaN(v); }
        /// isFinite(x).
        public static bool isFinite(double v) { return !double.IsNaN(v) && !double.IsInfinity(v); }

        private static readonly char[] HexU = "0123456789ABCDEF".ToCharArray();
        private static readonly UTF8Encoding StrictUtf8 = new UTF8Encoding(false, true);

        /// encodeURIComponent(s).
        public static string encodeURIComponent(string s)
        {
            if (s == null) s = "undefined";
            var sb = new StringBuilder(s.Length + 8);
            var buf = new byte[4];
            for (int i = 0; i < s.Length; i++)
            {
                char c = s[i];
                if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || "-_.!~*'()".IndexOf(c) >= 0)
                {
                    sb.Append(c);
                    continue;
                }
                int cp;
                if (char.IsHighSurrogate(c))
                {
                    if (i + 1 < s.Length && char.IsLowSurrogate(s[i + 1])) { cp = char.ConvertToUtf32(c, s[i + 1]); i++; }
                    else throw new FormatException("URI malformed");
                }
                else if (char.IsLowSurrogate(c)) throw new FormatException("URI malformed");
                else cp = c;
                int n;
                if (cp < 0x80) { buf[0] = (byte)cp; n = 1; }
                else if (cp < 0x800) { buf[0] = (byte)(0xC0 | (cp >> 6)); buf[1] = (byte)(0x80 | (cp & 0x3F)); n = 2; }
                else if (cp < 0x10000) { buf[0] = (byte)(0xE0 | (cp >> 12)); buf[1] = (byte)(0x80 | ((cp >> 6) & 0x3F)); buf[2] = (byte)(0x80 | (cp & 0x3F)); n = 3; }
                else { buf[0] = (byte)(0xF0 | (cp >> 18)); buf[1] = (byte)(0x80 | ((cp >> 12) & 0x3F)); buf[2] = (byte)(0x80 | ((cp >> 6) & 0x3F)); buf[3] = (byte)(0x80 | (cp & 0x3F)); n = 4; }
                for (int k = 0; k < n; k++) sb.Append('%').Append(HexU[buf[k] >> 4]).Append(HexU[buf[k] & 15]);
            }
            return sb.ToString();
        }

        private static int HexByte(string s, int i)
        {
            if (i + 2 >= s.Length + 0 && i + 2 > s.Length - 1) { if (i + 2 > s.Length - 1) return -1; }
            int h = JsNum.DigitVal(s[i + 1]), l = JsNum.DigitVal(s[i + 2]);
            if (h < 0 || h > 15 || l < 0 || l > 15) return -1;
            return (h << 4) | l;
        }

        /// decodeURIComponent(s).
        public static string decodeURIComponent(string s)
        {
            if (s == null) return "undefined";
            if (s.IndexOf('%') < 0) return s;
            var sb = new StringBuilder(s.Length);
            int i = 0;
            while (i < s.Length)
            {
                char c = s[i];
                if (c != '%') { sb.Append(c); i++; continue; }
                int b = HexByte(s, i);
                if (b < 0) throw new FormatException("URI malformed");
                i += 3;
                if (b < 0x80) { sb.Append((char)b); continue; }
                int n = (b & 0xE0) == 0xC0 ? 2 : (b & 0xF0) == 0xE0 ? 3 : (b & 0xF8) == 0xF0 ? 4 : 0;
                if (n == 0) throw new FormatException("URI malformed");
                var oct = new byte[n];
                oct[0] = (byte)b;
                for (int k = 1; k < n; k++)
                {
                    if (i >= s.Length || s[i] != '%') throw new FormatException("URI malformed");
                    int bk = HexByte(s, i);
                    if (bk < 0 || (bk & 0xC0) != 0x80) throw new FormatException("URI malformed");
                    oct[k] = (byte)bk;
                    i += 3;
                }
                string dec;
                try { dec = StrictUtf8.GetString(oct); }
                catch (Exception) { throw new FormatException("URI malformed"); }
                sb.Append(dec);
            }
            return sb.ToString();
        }

        /// new Float32Array(lista) – double-sorozatból float[] (a Float32Array C#-ban float[]).
        public static float[] F32(IEnumerable<double> values)
        {
            if (values == null) return new float[0];
            var l = new List<float>();
            foreach (var v in values) l.Add((float)v);
            return l.ToArray();
        }

        /// new Float32Array([a, b, c, …]).
        public static float[] F32(params double[] values)
        {
            if (values == null) return new float[0];
            var r = new float[values.Length];
            for (int i = 0; i < values.Length; i++) r[i] = (float)values[i];
            return r;
        }

        // ------------------------------------------------------------------ beágyazott JS-objektumok
        /// performance.now() – ezredmásodperc az indulás óta (double, mint a böngészőben).
        public static class performance
        {
            private static readonly System.Diagnostics.Stopwatch _sw = System.Diagnostics.Stopwatch.StartNew();
            private static readonly double _msPerTick = 1000.0 / System.Diagnostics.Stopwatch.Frequency;
            public static double now() { return _sw.ElapsedTicks * _msPerTick; }
        }

        /// Date.now() – Unix-idő ezredmásodpercben.
        public static class Date
        {
            public static double now() { return DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(); }
        }

        /// console.log/warn/error/info → UnityEngine.Debug.Log/LogWarning/LogError (argumentumok szóközzel, str() szerint).
        public static class console
        {
            public static void log(params object[] args) { UnityEngine.Debug.Log(Fmt(args)); }
            public static void info(params object[] args) { UnityEngine.Debug.Log(Fmt(args)); }
            public static void warn(params object[] args) { UnityEngine.Debug.LogWarning(Fmt(args)); }
            public static void error(params object[] args) { UnityEngine.Debug.LogError(Fmt(args)); }

            private static string Fmt(object[] args)
            {
                if (args == null) return "null";
                var sb = new StringBuilder();
                for (int i = 0; i < args.Length; i++)
                {
                    if (i > 0) sb.Append(' ');
                    sb.Append(Describe(args[i]));
                }
                return sb.ToString();
            }

            private static string Describe(object a)
            {
                if (a is string s) return s;
                if (a is Exception e) return e.ToString();
                if (a is JsObj || a is IDictionary || (a is IList && !(a is string)))
                {
                    try { return JsJson.Stringify(a, null, null) ?? str(a); }
                    catch (Exception) { return str(a); }
                }
                return str(a);
            }
        }

        /// localStorage → PlayerPrefs (kulcsonként string; a kulcslista külön PlayerPrefs-kulcsban).
        public static class localStorage
        {
            private const string Prefix = "BR2.ls:";
            private const string KeysKey = "BR2.ls#keys";
            private static List<string> _keys;
            private static HashSet<string> _keySet;
            private static bool _dirty;
            private static double _dirtyAt;

            private static List<string> Keys()
            {
                if (_keys != null) return _keys;
                _keys = new List<string>();
                _keySet = new HashSet<string>();
                try
                {
                    string raw = UnityEngine.PlayerPrefs.GetString(KeysKey, "");
                    if (raw.Length > 0 && JsJson.Parse(raw) is List<object> l)
                        foreach (var o in l)
                            if (o is string s && _keySet.Add(s)) _keys.Add(s);
                }
                catch (Exception) { }
                return _keys;
            }

            private static void SaveKeys()
            {
                var l = new List<object>();
                foreach (var k in Keys()) l.Add(k);
                UnityEngine.PlayerPrefs.SetString(KeysKey, JsJson.Stringify(l, null, null));
                MarkDirty();
            }

            private static void MarkDirty()
            {
                if (!_dirty) _dirtyAt = performance.now();
                _dirty = true;
            }

            /// Lemezre írás (BR2Main: OnApplicationPause / OnDestroy).
            internal static void Flush()
            {
                if (!_dirty) return;
                _dirty = false;
                try { UnityEngine.PlayerPrefs.Save(); } catch (Exception) { }
            }

            /// Az ütemező hívja: a módosítások után legfeljebb 1 s-mal ír lemezre.
            internal static void MaybeFlush()
            {
                if (_dirty && performance.now() - _dirtyAt > 1000) Flush();
            }

            /// getItem(k) – nem létező kulcsra null.
            public static string getItem(string key)
            {
                if (key == null) key = "null";
                Keys();
                if (!_keySet.Contains(key) && !UnityEngine.PlayerPrefs.HasKey(Prefix + key)) return null;
                if (!UnityEngine.PlayerPrefs.HasKey(Prefix + key)) return null;
                return UnityEngine.PlayerPrefs.GetString(Prefix + key, null);
            }

            /// setItem(k, v) – v-t str()-rel szöveggé alakítja, mint a böngésző.
            public static void setItem(string key, object value)
            {
                if (key == null) key = "null";
                UnityEngine.PlayerPrefs.SetString(Prefix + key, str(value));
                Keys();
                if (_keySet.Add(key)) { _keys.Add(key); SaveKeys(); }
                MarkDirty();
            }

            public static void removeItem(string key)
            {
                if (key == null) key = "null";
                UnityEngine.PlayerPrefs.DeleteKey(Prefix + key);
                Keys();
                if (_keySet.Remove(key)) { _keys.Remove(key); SaveKeys(); }
                MarkDirty();
            }

            public static void clear()
            {
                foreach (var k in Keys()) UnityEngine.PlayerPrefs.DeleteKey(Prefix + k);
                _keys.Clear();
                _keySet.Clear();
                UnityEngine.PlayerPrefs.DeleteKey(KeysKey);
                MarkDirty();
            }

            public static string key(int index)
            {
                var k = Keys();
                return index >= 0 && index < k.Count ? k[index] : null;
            }

            public static int length => Keys().Count;
        }

        /// JSON.stringify / JSON.parse. A parse eredménye: JsObj, List<object>, double, string, bool vagy null.
        public static class JSON
        {
            /// JSON.stringify(v) – JsObj, IDictionary, IList, szám, szöveg, bool, null, és publikus mezős C#-osztályok (reflexióval, mezősorrendben).
            public static string stringify(object value, object replacer = null, object space = null)
            {
                return JsJson.Stringify(value, replacer, space);
            }

            /// JSON.parse(s) – hibás szövegre kivételt dob (mint a JS – ezért a try/catch minta megmarad).
            public static object parse(string text)
            {
                return JsJson.Parse(text ?? "null");
            }

            /// JSON.parse(s) egy ismert C#-osztályba (publikus mezők név szerint).
            public static T parse<T>(string text)
            {
                object o = JsJson.Parse(text ?? "null");
                if (o == null) return default(T);
                if (o is T t) return t;
                bool ok;
                object r = JsConv.To(typeof(T), o, out ok);
                if (!ok || r == null) throw new InvalidCastException("JSON.parse: az érték nem alakítható " + typeof(T).Name + " típusra");
                return (T)r;
            }
        }

        /// Number.* statikus tagok.
        public static class Number
        {
            public const double EPSILON = 2.220446049250313e-16;
            public const double MAX_VALUE = double.MaxValue;
            public const double MIN_VALUE = double.Epsilon;
            public const double MAX_SAFE_INTEGER = 9007199254740991;
            public const double POSITIVE_INFINITY = double.PositiveInfinity;
            public const double NEGATIVE_INFINITY = double.NegativeInfinity;
            public const double NaN = double.NaN;

            public static bool isFinite(object v)
            {
                if (!JsNum.IsNumber(v)) return false;
                double d = JsNum.ToDouble(v);
                return !double.IsNaN(d) && !double.IsInfinity(d);
            }

            public static bool isNaN(object v)
            {
                return JsNum.IsNumber(v) && double.IsNaN(JsNum.ToDouble(v));
            }

            public static bool isInteger(object v)
            {
                if (!JsNum.IsNumber(v)) return false;
                double d = JsNum.ToDouble(v);
                return !double.IsNaN(d) && !double.IsInfinity(d) && Math.Floor(d) == d;
            }

            public static double parseFloat(object s) { return Js.parseFloat(s); }
            public static double parseInt(object s, int radix = 10) { return Js.parseInt(s, radix); }
        }
    }
}
