// FILE: Assets/BR2/Three/JsObj.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: dinamikus JS-objektum, Object.*, Array.*, String.*, RegExp.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Text;
using System.Text.RegularExpressions;

namespace Zephyr.BR2.Three
{
    /// Dinamikus JS-objektum ({ … } tetszőleges kulcsokkal, userData). Nem létező kulcs olvasása null-t ad (undefined).
    /// Objektum-literál: new JsObj { ["a"] = 1, ["b"] = "x" } vagy new JsObj { { "a", 1 } }.
    /// Kulcssorrend a JS szerint: előbb a tömbindex-szerű kulcsok növekvő sorrendben, utána a többi beszúrási sorrendben.
    public class JsObj : IEnumerable<KeyValuePair<string, object>>
    {
        private readonly Dictionary<string, object> _map = new Dictionary<string, object>();
        private readonly List<string> _order = new List<string>();
        private int _indexKeys;

        public JsObj() { }

        // ---- típusos tagok hídja (2026-12-11): ha egy játékosztály a JsObj-ból származik, a JS-szerű o["x"] hozzáférés
        //      a valódi C#-mezőt/-tulajdonságot éri el (ugyanaz az objektum, mint a JS-ben), a többi kulcs a szótárba kerül.
        sealed class Acc { public Type t; public Func<object, object> get; public Action<object, object> set; }
        static readonly Dictionary<Type, Dictionary<string, Acc>> s_acc = new Dictionary<Type, Dictionary<string, Acc>>();
        static readonly Dictionary<Type, List<string>> s_names = new Dictionary<Type, List<string>>();
        Dictionary<string, Acc> Members()
        {
            var ty = GetType();
            if (ty == typeof(JsObj)) return null;
            lock (s_acc)
            {
                if (s_acc.TryGetValue(ty, out var d)) return d;
                d = new Dictionary<string, Acc>(); var names = new List<string>();
                const System.Reflection.BindingFlags BF = System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.Instance;
                foreach (var f in ty.GetFields(BF))
                {
                    if (f.DeclaringType == typeof(JsObj) || d.ContainsKey(f.Name)) continue;
                    var ff = f; d[f.Name] = new Acc { t = f.FieldType, get = o => ff.GetValue(o), set = f.IsInitOnly ? null : (Action<object, object>)((o, v) => ff.SetValue(o, v)) };
                    names.Add(f.Name);
                }
                foreach (var pr in ty.GetProperties(BF))
                {
                    if (pr.DeclaringType == typeof(JsObj) || pr.GetIndexParameters().Length > 0 || d.ContainsKey(pr.Name) || !pr.CanRead) continue;
                    var pp = pr; d[pr.Name] = new Acc { t = pr.PropertyType, get = o => pp.GetValue(o), set = pr.CanWrite ? (Action<object, object>)((o, v) => pp.SetValue(o, v)) : null };
                    names.Add(pr.Name);
                }
                s_acc[ty] = d; s_names[ty] = names; return d;
            }
        }

        private static bool IsIndex(string k)
        {
            int n = k.Length;
            if (n == 0 || n > 10) return false;
            if (n > 1 && k[0] == '0') return false;
            long v = 0;
            for (int i = 0; i < n; i++)
            {
                char c = k[i];
                if (c < '0' || c > '9') return false;
                v = v * 10 + (c - '0');
            }
            return v < 4294967295L;
        }

        /// o["kulcs"] – olvasás: hiányzó kulcs → null; írás: létrehoz/felülír. A számokat double-ként érdemes tárolni.
        public object this[string key]
        {
            get
            {
                if (key == null) key = "undefined";
                var mm = Members();
                if (mm != null && mm.TryGetValue(key, out var a)) { try { return JsNum.Normalize(a.get(this)); } catch (Exception) { return null; } }
                object v;
                return _map.TryGetValue(key, out v) ? v : null;
            }
            set
            {
                if (key == null) key = "undefined";
                var mm = Members();
                if (mm != null && mm.TryGetValue(key, out var a) && a.set != null)
                {
                    try { bool ok; var cv = JsConv.To(a.t, value, out ok); if (ok || value == null) { a.set(this, cv); return; } } catch (Exception) { }
                }
                object v = JsNum.Normalize(value);
                if (!_map.ContainsKey(key))
                {
                    _order.Add(key);
                    if (IsIndex(key)) _indexKeys++;
                }
                _map[key] = v;
            }
        }

        /// Gyűjtemény-inicializálóhoz.
        public void Add(string key, object value) { this[key] = value; }

        /// o.Get<T>("kulcs") – típusos olvasás (számoknál Convert); hiányzó/null → def.
        public T Get<T>(string key, T def = default(T))
        {
            object v = this[key];
            if (v == null) return def;
            if (v is T tv) return tv;
            bool ok;
            object r = JsConv.To(typeof(T), v, out ok);
            return ok && r != null ? (T)r : def;
        }

        /// Számérték (hiányzó → def, alapból NaN, mint undefined-ből Number()).
        public double num(string key, double def = double.NaN)
        {
            object v = this[key];
            if (v == null) return def;
            return Js.num(v);
        }

        /// Szövegérték (hiányzó → null).
        public string str(string key)
        {
            object v = this[key];
            if (v == null) return null;
            return v as string ?? Js.str(v);
        }

        /// JS-igazságérték a kulcson (if (o.x) …).
        public bool truthy(string key) { return Js.truthy(this[key]); }

        /// "kulcs" in o.
        public bool has(string key) { var mm = Members(); return (mm != null && key != null && mm.ContainsKey(key)) || _map.ContainsKey(key ?? "undefined"); }

        /// delete o.kulcs.
        public bool delete(string key)
        {
            if (key == null) key = "undefined";
            if (_map.Remove(key))
            {
                _order.Remove(key);
                if (IsIndex(key)) _indexKeys--;
            }
            return true;
        }

        /// Kulcsok beszúrási sorrendben (Object.keys).
        public List<string> keys()
        {
            var mm = Members();
            if (mm != null)
            {
                var r = new List<string>(s_names[GetType()]);
                foreach (var k in _order) if (!mm.ContainsKey(k)) r.Add(k);
                return r;
            }
            if (_indexKeys == 0) return new List<string>(_order);
            var idx = new List<string>();
            var rest = new List<string>();
            foreach (var k in _order)
            {
                if (IsIndex(k)) idx.Add(k);
                else rest.Add(k);
            }
            idx.Sort((a, b) => long.Parse(a).CompareTo(long.Parse(b)));
            idx.AddRange(rest);
            return idx;
        }

        public List<object> values()
        {
            var r = new List<object>();
            foreach (var k in keys()) r.Add(this[k]);
            return r;
        }

        public int Count => Members() != null ? keys().Count : _map.Count;

        /// Sekély másolat ({ ...o }).
        public JsObj clone()
        {
            var o = new JsObj();
            foreach (var k in _order) o[k] = _map[k];
            return o;
        }

        /// JsObj.of("a", 1, "b", 2) – kulcs/érték párokból.
        public static JsObj of(params object[] keyValues)
        {
            var o = new JsObj();
            if (keyValues == null) return o;
            for (int i = 0; i + 1 < keyValues.Length; i += 2) o[Js.str(keyValues[i])] = keyValues[i + 1];
            if (keyValues.Length % 2 == 1) o[Js.str(keyValues[keyValues.Length - 1])] = null;
            return o;
        }

        public IEnumerator<KeyValuePair<string, object>> GetEnumerator()
        {
            foreach (var k in keys()) yield return new KeyValuePair<string, object>(k, this[k]);
        }

        IEnumerator IEnumerable.GetEnumerator() { return GetEnumerator(); }
    }

    /// Object.* statikus függvények (a System.Object-tel való ütközés miatt JsObject).
    public static class JsObject
    {
        public static List<string> keys(JsObj o) { return o == null ? new List<string>() : o.keys(); }
        public static List<K> keys<K, V>(IDictionary<K, V> d) { return d == null ? new List<K>() : new List<K>(d.Keys); }
        public static List<object> values(JsObj o) { return o == null ? new List<object>() : o.values(); }
        public static List<V> values<K, V>(IDictionary<K, V> d) { return d == null ? new List<V>() : new List<V>(d.Values); }

        /// Object.entries(o) – [kulcs, érték] párok.
        public static List<(string key, object value)> entries(JsObj o)
        {
            var r = new List<(string key, object value)>();
            if (o == null) return r;
            foreach (var kv in o) r.Add((kv.Key, kv.Value));
            return r;
        }

        /// Object.assign(cél, ...források) – sekély másolás, a célt adja vissza.
        public static JsObj assign(JsObj target, params JsObj[] sources)
        {
            if (target == null) target = new JsObj();
            if (sources == null) return target;
            foreach (var s in sources)
            {
                if (s == null) continue;
                foreach (var kv in s) target[kv.Key] = kv.Value;
            }
            return target;
        }

        /// Object.freeze – itt nem fagyaszt, csak visszaadja.
        public static T freeze<T>(T o) { return o; }
    }

    /// Array.* statikus függvények.
    public static class JsArray
    {
        /// Array.from({ length: n }, (_, i) => f(i)).
        public static List<T> from<T>(int length, Func<int, T> f)
        {
            var r = new List<T>(Math.Max(0, length));
            for (int i = 0; i < length; i++) r.Add(f != null ? f(i) : default(T));
            return r;
        }

        /// Array.from(iterálható).
        public static List<T> from<T>(IEnumerable<T> src)
        {
            return src == null ? new List<T>() : new List<T>(src);
        }

        public static List<T> of<T>(params T[] items)
        {
            return items == null ? new List<T> { default(T) } : new List<T>(items);
        }

        public static bool isArray(object v)
        {
            if (v == null || v is string) return false;
            if (v is Array arr) return !arr.GetType().GetElementType().IsPrimitive;
            return v is IList;
        }

        /// [0, 1, …, n-1] – a gyakori [0,1,2,3].map(...) mintához.
        public static List<int> range(int n)
        {
            var r = new List<int>(Math.Max(0, n));
            for (int i = 0; i < n; i++) r.Add(i);
            return r;
        }
    }

    /// String.* statikus függvények.
    public static class JsString
    {
        public static string fromCharCode(params int[] codes)
        {
            if (codes == null) return "\0";
            var c = new char[codes.Length];
            for (int i = 0; i < codes.Length; i++) c[i] = (char)(ushort)codes[i];
            return new string(c);
        }
    }

    /// JS RegExp (/minta/jelzők) – a "g" jelző számít a replace-nél.
    public sealed class RegExp
    {
        private readonly bool _sticky;

        public RegExp(string pattern, string flags = "")
        {
            pattern = pattern ?? "(?:)";
            flags = flags ?? "";
            var opt = RegexOptions.CultureInvariant;
            bool multiline = flags.IndexOf('m') >= 0;
            if (flags.IndexOf('i') >= 0) opt |= RegexOptions.IgnoreCase;
            if (multiline) opt |= RegexOptions.Multiline;
            if (flags.IndexOf('s') >= 0) opt |= RegexOptions.Singleline;
            global = flags.IndexOf('g') >= 0;
            _sticky = flags.IndexOf('y') >= 0;
            regex = new Regex(Translate(pattern, multiline), opt);
        }

        /// JS-minta → .NET-minta: \d, \w ASCII; [^] bármi; [] semmi; $ (m nélkül) csak a szöveg végén.
        private static string Translate(string p, bool multiline)
        {
            var sb = new StringBuilder(p.Length + 8);
            bool inClass = false;
            for (int i = 0; i < p.Length; i++)
            {
                char c = p[i];
                if (c == '\\')
                {
                    if (i + 1 < p.Length)
                    {
                        char n = p[i + 1];
                        i++;
                        if (n == 'd') { sb.Append(inClass ? "0-9" : "[0-9]"); continue; }
                        if (n == 'D' && !inClass) { sb.Append("[^0-9]"); continue; }
                        if (n == 'w') { sb.Append(inClass ? "a-zA-Z0-9_" : "[a-zA-Z0-9_]"); continue; }
                        if (n == 'W' && !inClass) { sb.Append("[^a-zA-Z0-9_]"); continue; }
                        sb.Append(c).Append(n);
                        continue;
                    }
                    sb.Append(c);
                    continue;
                }
                if (inClass)
                {
                    if (c == ']') inClass = false;
                    else if (c == '[') { sb.Append("\\["); continue; }
                    sb.Append(c);
                    continue;
                }
                if (c == '[')
                {
                    if (i + 2 < p.Length && p[i + 1] == '^' && p[i + 2] == ']') { sb.Append(@"[\s\S]"); i += 2; continue; }
                    if (i + 1 < p.Length && p[i + 1] == ']') { sb.Append("(?!)"); i += 1; continue; }
                    inClass = true;
                    sb.Append(c);
                    continue;
                }
                if (c == '$' && !multiline) { sb.Append(@"\z"); continue; }
                sb.Append(c);
            }
            return sb.ToString();
        }

        public Regex regex { get; }
        public bool global { get; }
        public int lastIndex;

        internal static List<string> GroupsOf(Match m)
        {
            var r = new List<string>(m.Groups.Count);
            for (int i = 0; i < m.Groups.Count; i++) r.Add(m.Groups[i].Success ? m.Groups[i].Value : null);
            return r;
        }

        public bool test(string s)
        {
            if (global || _sticky) return exec(s) != null;
            return regex.IsMatch(s ?? "undefined");
        }

        /// exec(s) – találat csoportjai ([0] a teljes egyezés), vagy null.
        public List<string> exec(string s)
        {
            if (s == null) s = "undefined";
            bool useLast = global || _sticky;
            int start = useLast ? lastIndex : 0;
            if (start < 0) start = 0;
            if (start > s.Length) { lastIndex = 0; return null; }
            var m = regex.Match(s, start);
            if (!m.Success || (_sticky && m.Index != start))
            {
                if (useLast) lastIndex = 0;
                return null;
            }
            if (useLast) lastIndex = m.Index + m.Length;
            return GroupsOf(m);
        }
    }
}
