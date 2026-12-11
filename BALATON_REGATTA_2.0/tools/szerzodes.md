```csharp
// FILE: Assets/BR2/Three/Js.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: JS-szerű globális segédek.
// Használat a játékfájlokban:  using static Zephyr.BR2.Three.Js;  using Zephyr.BR2.Three;
// A beágyazott osztályok (console, JSON, localStorage, performance, Date, Number) a „using static” miatt
// minősítés nélkül elérhetők, így a JS-sorok szinte változatlanok maradnak: console.warn(...), JSON.parse(...).
using System;
using System.Collections;
using System.Collections.Generic;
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
        public static int setTimeout(Action fn, double ms = 0) { throw new NotImplementedException(); }
        /// clearTimeout(id) – 0 vagy ismeretlen azonosítóra nem csinál semmit.
        public static void clearTimeout(int id) { throw new NotImplementedException(); }
        /// setInterval(fn, ms) – ismétlődő hívás.
        public static int setInterval(Action fn, double ms) { throw new NotImplementedException(); }
        /// clearInterval(id).
        public static void clearInterval(int id) { throw new NotImplementedException(); }
        /// requestAnimationFrame(cb) – a következő képkockán hívja, paraméter: performance.now() ms.
        public static int requestAnimationFrame(Action<double> cb) { throw new NotImplementedException(); }
        /// cancelAnimationFrame(id).
        public static void cancelAnimationFrame(int id) { throw new NotImplementedException(); }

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
        public static JsPromise<FetchResponse> fetch(string url, JsObj init = null) { throw new NotImplementedException(); }

        // ------------------------------------------------------------------ JS-típusműveletek
        /// JS igazságérték: null, false, 0, NaN, "" → false; minden más (üres tömb/objektum is) → true.
        public static bool truthy(object v) { throw new NotImplementedException(); }
        /// a || b – ha a „igaz”, a; különben b. Számoknál: x || 0 → or_(x, 0).
        public static T or_<T>(T a, T b) { throw new NotImplementedException(); }
        /// a && b – ha a „hamis”, a; különben b.
        public static T and_<T>(T a, T b) { throw new NotImplementedException(); }
        /// typeof x – "number", "string", "boolean", "function" (Delegate), "undefined" (null), "object".
        public static string typeof_(object v) { throw new NotImplementedException(); }
        /// String(x) – JS-formázás (invariáns kultúra, legrövidebb visszaolvasható szám, 1e21 felett exponenciális).
        public static string str(object v) { throw new NotImplementedException(); }
        /// Number(x) – szöveg/bool/null átváltása JS-szabály szerint (érvénytelen → NaN).
        public static double num(object v) { throw new NotImplementedException(); }
        /// parseFloat(s).
        public static double parseFloat(object s) { throw new NotImplementedException(); }
        /// parseInt(s, radix).
        public static double parseInt(object s, int radix = 10) { throw new NotImplementedException(); }
        /// isNaN(x).
        public static bool isNaN(double v) { throw new NotImplementedException(); }
        /// isFinite(x).
        public static bool isFinite(double v) { throw new NotImplementedException(); }
        /// encodeURIComponent(s).
        public static string encodeURIComponent(string s) { throw new NotImplementedException(); }
        /// decodeURIComponent(s).
        public static string decodeURIComponent(string s) { throw new NotImplementedException(); }

        /// new Float32Array(lista) – double-sorozatból float[] (a Float32Array C#-ban float[]).
        public static float[] F32(IEnumerable<double> values) { throw new NotImplementedException(); }
        /// new Float32Array([a, b, c, …]).
        public static float[] F32(params double[] values) { throw new NotImplementedException(); }

        // ------------------------------------------------------------------ beágyazott JS-objektumok
        /// performance.now() – ezredmásodperc az indulás óta (double, mint a böngészőben).
        public static class performance
        {
            public static double now() { throw new NotImplementedException(); }
        }

        /// Date.now() – Unix-idő ezredmásodpercben.
        public static class Date
        {
            public static double now() { throw new NotImplementedException(); }
        }

        /// console.log/warn/error/info → UnityEngine.Debug.Log/LogWarning/LogError (argumentumok szóközzel, str() szerint).
        public static class console
        {
            public static void log(params object[] args) { throw new NotImplementedException(); }
            public static void info(params object[] args) { throw new NotImplementedException(); }
            public static void warn(params object[] args) { throw new NotImplementedException(); }
            public static void error(params object[] args) { throw new NotImplementedException(); }
        }

        /// localStorage → PlayerPrefs (kulcsonként string; a kulcslista külön PlayerPrefs-kulcsban).
        public static class localStorage
        {
            /// getItem(k) – nem létező kulcsra null.
            public static string getItem(string key) { throw new NotImplementedException(); }
            /// setItem(k, v) – v-t str()-rel szöveggé alakítja, mint a böngésző.
            public static void setItem(string key, object value) { throw new NotImplementedException(); }
            public static void removeItem(string key) { throw new NotImplementedException(); }
            public static void clear() { throw new NotImplementedException(); }
            public static string key(int index) { throw new NotImplementedException(); }
            public static int length => throw new NotImplementedException();
        }

        /// JSON.stringify / JSON.parse. A parse eredménye: JsObj, List<object>, double, string, bool vagy null.
        public static class JSON
        {
            /// JSON.stringify(v) – JsObj, IDictionary, IList, szám, szöveg, bool, null, és publikus mezős C#-osztályok (reflexióval, mezősorrendben).
            public static string stringify(object value, object replacer = null, object space = null) { throw new NotImplementedException(); }
            /// JSON.parse(s) – hibás szövegre kivételt dob (mint a JS – ezért a try/catch minta megmarad).
            public static object parse(string text) { throw new NotImplementedException(); }
            /// JSON.parse(s) egy ismert C#-osztályba (publikus mezők név szerint).
            public static T parse<T>(string text) { throw new NotImplementedException(); }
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
            public static bool isFinite(object v) { throw new NotImplementedException(); }
            public static bool isNaN(object v) { throw new NotImplementedException(); }
            public static bool isInteger(object v) { throw new NotImplementedException(); }
            public static double parseFloat(object s) { throw new NotImplementedException(); }
            public static double parseInt(object s, int radix = 10) { throw new NotImplementedException(); }
        }
    }

    /// Math.* megfelelője (a System.Math-tal való névütközés miatt külön név). Minden double, JS-szemantikával.
    public static class JsMath
    {
        public const double PI = Math.PI;
        public const double E = Math.E;
        public const double LN2 = 0.6931471805599453;
        public const double LN10 = 2.302585092994046;
        public const double LOG2E = 1.4426950408889634;
        public const double LOG10E = 0.4342944819032518;
        public const double SQRT2 = 1.4142135623730951;
        public const double SQRT1_2 = 0.7071067811865476;
        public static double sin(double x) { throw new NotImplementedException(); }
        public static double cos(double x) { throw new NotImplementedException(); }
        public static double tan(double x) { throw new NotImplementedException(); }
        public static double asin(double x) { throw new NotImplementedException(); }
        public static double acos(double x) { throw new NotImplementedException(); }
        public static double atan(double x) { throw new NotImplementedException(); }
        public static double atan2(double y, double x) { throw new NotImplementedException(); }
        public static double sinh(double x) { throw new NotImplementedException(); }
        public static double cosh(double x) { throw new NotImplementedException(); }
        public static double tanh(double x) { throw new NotImplementedException(); }
        public static double exp(double x) { throw new NotImplementedException(); }
        public static double expm1(double x) { throw new NotImplementedException(); }
        public static double log(double x) { throw new NotImplementedException(); }
        public static double log2(double x) { throw new NotImplementedException(); }
        public static double log10(double x) { throw new NotImplementedException(); }
        public static double log1p(double x) { throw new NotImplementedException(); }
        public static double pow(double x, double y) { throw new NotImplementedException(); }
        public static double sqrt(double x) { throw new NotImplementedException(); }
        public static double cbrt(double x) { throw new NotImplementedException(); }
        public static double abs(double x) { throw new NotImplementedException(); }
        public static int abs(int x) { throw new NotImplementedException(); }
        /// Math.sign – NaN → NaN, ±0 → ±0.
        public static double sign(double x) { throw new NotImplementedException(); }
        public static double floor(double x) { throw new NotImplementedException(); }
        public static double ceil(double x) { throw new NotImplementedException(); }
        /// Math.round – JS-szabály: .5 mindig +∞ felé (floor(x + .5)), NEM bankár-kerekítés.
        public static double round(double x) { throw new NotImplementedException(); }
        public static double trunc(double x) { throw new NotImplementedException(); }
        /// Math.fround – float pontosságra kerekít.
        public static double fround(double x) { throw new NotImplementedException(); }
        public static double max(double a, double b) { throw new NotImplementedException(); }
        public static int max(int a, int b) { throw new NotImplementedException(); }
        /// Math.max(...lista) – üres listára -Infinity; bármely NaN → NaN.
        public static double max(params double[] v) { throw new NotImplementedException(); }
        public static double min(double a, double b) { throw new NotImplementedException(); }
        public static int min(int a, int b) { throw new NotImplementedException(); }
        /// Math.min(...lista) – üres listára +Infinity.
        public static double min(params double[] v) { throw new NotImplementedException(); }
        public static double hypot(double a, double b) { throw new NotImplementedException(); }
        public static double hypot(double a, double b, double c) { throw new NotImplementedException(); }
        public static double hypot(params double[] v) { throw new NotImplementedException(); }
        /// Math.random() – [0,1), nem determinisztikus (mint a böngészőben).
        public static double random() { throw new NotImplementedException(); }
        /// Math.imul – 32 bites egész szorzás túlcsordulással.
        public static int imul(int a, int b) { throw new NotImplementedException(); }
        /// Math.imul double paraméterekkel (ToInt32 átváltással, mint a JS).
        public static int imul(double a, double b) { throw new NotImplementedException(); }
        public static int clz32(double x) { throw new NotImplementedException(); }
    }

    /// Dinamikus JS-objektum ({ … } tetszőleges kulcsokkal, userData). Nem létező kulcs olvasása null-t ad (undefined).
    /// Objektum-literál: new JsObj { ["a"] = 1, ["b"] = "x" } vagy new JsObj { { "a", 1 } }.
    public sealed class JsObj : IEnumerable<KeyValuePair<string, object>>
    {
        public JsObj() { }
        /// o["kulcs"] – olvasás: hiányzó kulcs → null; írás: létrehoz/felülír. A számokat double-ként érdemes tárolni.
        public object this[string key] { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        /// Gyűjtemény-inicializálóhoz.
        public void Add(string key, object value) { throw new NotImplementedException(); }
        /// o.Get<T>("kulcs") – típusos olvasás (számoknál Convert); hiányzó/null → def.
        public T Get<T>(string key, T def = default) { throw new NotImplementedException(); }
        /// Számérték (hiányzó → def, alapból NaN, mint undefined-ből Number()).
        public double num(string key, double def = double.NaN) { throw new NotImplementedException(); }
        /// Szövegérték (hiányzó → null).
        public string str(string key) { throw new NotImplementedException(); }
        /// JS-igazságérték a kulcson (if (o.x) …).
        public bool truthy(string key) { throw new NotImplementedException(); }
        /// "kulcs" in o.
        public bool has(string key) { throw new NotImplementedException(); }
        /// delete o.kulcs.
        public bool delete(string key) { throw new NotImplementedException(); }
        /// Kulcsok beszúrási sorrendben (Object.keys).
        public List<string> keys() { throw new NotImplementedException(); }
        public List<object> values() { throw new NotImplementedException(); }
        public int Count => throw new NotImplementedException();
        /// Sekély másolat ({ ...o }).
        public JsObj clone() { throw new NotImplementedException(); }
        /// JsObj.of("a", 1, "b", 2) – kulcs/érték párokból.
        public static JsObj of(params object[] keyValues) { throw new NotImplementedException(); }
        public IEnumerator<KeyValuePair<string, object>> GetEnumerator() { throw new NotImplementedException(); }
        IEnumerator IEnumerable.GetEnumerator() { throw new NotImplementedException(); }
    }

    /// Object.* statikus függvények (a System.Object-tel való ütközés miatt JsObject).
    public static class JsObject
    {
        public static List<string> keys(JsObj o) { throw new NotImplementedException(); }
        public static List<K> keys<K, V>(IDictionary<K, V> d) { throw new NotImplementedException(); }
        public static List<object> values(JsObj o) { throw new NotImplementedException(); }
        public static List<V> values<K, V>(IDictionary<K, V> d) { throw new NotImplementedException(); }
        /// Object.entries(o) – [kulcs, érték] párok.
        public static List<(string key, object value)> entries(JsObj o) { throw new NotImplementedException(); }
        /// Object.assign(cél, ...források) – sekély másolás, a célt adja vissza.
        public static JsObj assign(JsObj target, params JsObj[] sources) { throw new NotImplementedException(); }
        /// Object.freeze – itt nem fagyaszt, csak visszaadja.
        public static T freeze<T>(T o) { throw new NotImplementedException(); }
    }

    /// Array.* statikus függvények.
    public static class JsArray
    {
        /// Array.from({ length: n }, (_, i) => f(i)).
        public static List<T> from<T>(int length, Func<int, T> f) { throw new NotImplementedException(); }
        /// Array.from(iterálható).
        public static List<T> from<T>(IEnumerable<T> src) { throw new NotImplementedException(); }
        public static List<T> of<T>(params T[] items) { throw new NotImplementedException(); }
        public static bool isArray(object v) { throw new NotImplementedException(); }
        /// [0, 1, …, n-1] – a gyakori [0,1,2,3].map(...) mintához.
        public static List<int> range(int n) { throw new NotImplementedException(); }
    }

    /// String.* statikus függvények.
    public static class JsString
    {
        public static string fromCharCode(params int[] codes) { throw new NotImplementedException(); }
    }

    /// JS RegExp (/minta/jelzők) – a "g" jelző számít a replace-nél.
    public sealed class RegExp
    {
        public RegExp(string pattern, string flags = "") { throw new NotImplementedException(); }
        public Regex regex { get; }
        public bool global { get; }
        public int lastIndex;
        public bool test(string s) { throw new NotImplementedException(); }
        /// exec(s) – találat csoportjai ([0] a teljes egyezés), vagy null.
        public List<string> exec(string s) { throw new NotImplementedException(); }
    }

    /// Tömb-bővítők (List<T>, T[], IList<T>) a JS-nevekkel. A JS-tömb C#-ban List<T> (Float32Array: float[]).
    public static class JsArrayExt
    {
        public static void forEach<T>(this IEnumerable<T> a, Action<T> f) { throw new NotImplementedException(); }
        public static void forEach<T>(this IList<T> a, Action<T, int> f) { throw new NotImplementedException(); }
        /// Map.forEach((v, k) => …).
        public static void forEach<K, V>(this Dictionary<K, V> d, Action<V, K> f) { throw new NotImplementedException(); }
        public static List<R> map<T, R>(this IList<T> a, Func<T, R> f) { throw new NotImplementedException(); }
        public static List<R> map<T, R>(this IList<T> a, Func<T, int, R> f) { throw new NotImplementedException(); }
        public static List<R> flatMap<T, R>(this IList<T> a, Func<T, IEnumerable<R>> f) { throw new NotImplementedException(); }
        public static List<T> filter<T>(this IList<T> a, Func<T, bool> f) { throw new NotImplementedException(); }
        public static List<T> filter<T>(this IList<T> a, Func<T, int, bool> f) { throw new NotImplementedException(); }
        /// find – nincs találat → default (null / 0).
        public static T find<T>(this IList<T> a, Func<T, bool> f) { throw new NotImplementedException(); }
        public static T findLast<T>(this IList<T> a, Func<T, bool> f) { throw new NotImplementedException(); }
        public static int findIndex<T>(this IList<T> a, Func<T, bool> f) { throw new NotImplementedException(); }
        public static bool some<T>(this IList<T> a, Func<T, bool> f) { throw new NotImplementedException(); }
        public static bool every<T>(this IList<T> a, Func<T, bool> f) { throw new NotImplementedException(); }
        public static A reduce<T, A>(this IList<T> a, Func<A, T, A> f, A init) { throw new NotImplementedException(); }
        public static A reduce<T, A>(this IList<T> a, Func<A, T, int, A> f, A init) { throw new NotImplementedException(); }
        /// reduce kezdőérték nélkül (üres tömbre kivétel, mint a JS).
        public static T reduce<T>(this IList<T> a, Func<T, T, T> f) { throw new NotImplementedException(); }
        public static int indexOf<T>(this IList<T> a, T v, int fromIndex = 0) { throw new NotImplementedException(); }
        public static int lastIndexOf<T>(this IList<T> a, T v) { throw new NotImplementedException(); }
        public static bool includes<T>(this IList<T> a, T v) { throw new NotImplementedException(); }
        /// join – a számokat str() szerint formázza (JS-alapértelmezés: ",").
        public static string join<T>(this IEnumerable<T> a, string sep = ",") { throw new NotImplementedException(); }
        /// slice(start, end) – negatív index a végétől; új listát ad.
        public static List<T> slice<T>(this IList<T> a, int start = 0, int? end = null) { throw new NotImplementedException(); }
        /// splice(start, deleteCount, ...items) – a törölt elemeket adja vissza.
        public static List<T> splice<T>(this List<T> a, int start, int deleteCount = int.MaxValue, params T[] items) { throw new NotImplementedException(); }
        /// push(...items) – az új hosszt adja vissza.
        public static int push<T>(this List<T> a, params T[] items) { throw new NotImplementedException(); }
        public static T pop<T>(this List<T> a) { throw new NotImplementedException(); }
        public static T shift<T>(this List<T> a) { throw new NotImplementedException(); }
        public static int unshift<T>(this List<T> a, params T[] items) { throw new NotImplementedException(); }
        public static List<T> concat<T>(this IList<T> a, params IEnumerable<T>[] more) { throw new NotImplementedException(); }
        /// sort(cmp) – helyben, STABIL rendezés (mint a mai JS-motorok); cmp nélkül szövegként rendez (JS-szabály!).
        public static List<T> sort<T>(this List<T> a, Func<T, T, double> cmp = null) { throw new NotImplementedException(); }
        /// reverse() – helyben, a listát adja vissza.
        public static List<T> reverse<T>(this List<T> a) { throw new NotImplementedException(); }
        public static IList<T> fill<T>(this IList<T> a, T v, int start = 0, int? end = null) { throw new NotImplementedException(); }
        public static T at<T>(this IList<T> a, int i) { throw new NotImplementedException(); }
        /// TypedArray.set(forrás, eltolás).
        public static void set(this float[] a, IList<float> src, int offset = 0) { throw new NotImplementedException(); }
        public static void set(this float[] a, IList<double> src, int offset = 0) { throw new NotImplementedException(); }
        /// TypedArray.subarray – BR2-TODO: a JS közös memóriát ad, ez MÁSOLATOT; írás után vissza kell másolni.
        public static float[] subarray(this float[] a, int start, int? end = null) { throw new NotImplementedException(); }

        // Map → Dictionary, Set → HashSet
        /// map.get(k) – hiányzó kulcs → default.
        public static V get<K, V>(this IDictionary<K, V> d, K key) { throw new NotImplementedException(); }
        public static IDictionary<K, V> set<K, V>(this IDictionary<K, V> d, K key, V value) { throw new NotImplementedException(); }
        public static bool has<K, V>(this IDictionary<K, V> d, K key) { throw new NotImplementedException(); }
        public static bool delete<K, V>(this IDictionary<K, V> d, K key) { throw new NotImplementedException(); }
        public static List<K> keys<K, V>(this IDictionary<K, V> d) { throw new NotImplementedException(); }
        public static List<V> values<K, V>(this IDictionary<K, V> d) { throw new NotImplementedException(); }
        public static bool has<T>(this HashSet<T> s, T v) { throw new NotImplementedException(); }
        public static HashSet<T> add<T>(this HashSet<T> s, T v) { throw new NotImplementedException(); }
        public static bool delete<T>(this HashSet<T> s, T v) { throw new NotImplementedException(); }
    }

    /// Szöveg- és szám-bővítők a JS-nevekkel.
    public static class JsStringExt
    {
        /// (x).toFixed(n) – JS-kerekítés, invariáns kultúra (tizedespont).
        public static string toFixed(this double v, int digits = 0) { throw new NotImplementedException(); }
        public static string toFixed(this int v, int digits = 0) { throw new NotImplementedException(); }
        /// (x).toString(radix).
        public static string toString(this double v, int radix = 10) { throw new NotImplementedException(); }
        public static string toString(this int v, int radix = 10) { throw new NotImplementedException(); }
        public static string padStart(this string s, int len, string pad = " ") { throw new NotImplementedException(); }
        public static string padEnd(this string s, int len, string pad = " ") { throw new NotImplementedException(); }
        public static string toUpperCase(this string s) { throw new NotImplementedException(); }
        public static string toLowerCase(this string s) { throw new NotImplementedException(); }
        public static string trim(this string s) { throw new NotImplementedException(); }
        public static string trimStart(this string s) { throw new NotImplementedException(); }
        public static string trimEnd(this string s) { throw new NotImplementedException(); }
        public static int charCodeAt(this string s, int i = 0) { throw new NotImplementedException(); }
        public static string charAt(this string s, int i) { throw new NotImplementedException(); }
        public static string at(this string s, int i) { throw new NotImplementedException(); }
        public static bool includes(this string s, string sub) { throw new NotImplementedException(); }
        public static bool startsWith(this string s, string sub) { throw new NotImplementedException(); }
        public static bool endsWith(this string s, string sub) { throw new NotImplementedException(); }
        public static int indexOf(this string s, string sub, int fromIndex = 0) { throw new NotImplementedException(); }
        public static string slice(this string s, int start, int? end = null) { throw new NotImplementedException(); }
        public static string substring(this string s, int start, int? end = null) { throw new NotImplementedException(); }
        public static string substr(this string s, int start, int? length = null) { throw new NotImplementedException(); }
        /// split(sep) – "" esetén karakterekre bont.
        public static List<string> split(this string s, string sep) { throw new NotImplementedException(); }
        public static List<string> split(this string s, RegExp sep) { throw new NotImplementedException(); }
        /// replace(szöveg, csere) – JS-szabály: CSAK az első előfordulást cseréli.
        public static string replace(this string s, string find, string repl) { throw new NotImplementedException(); }
        /// replace(/…/[g], csere) – g nélkül csak az elsőt; $1 stb. hivatkozással.
        public static string replace(this string s, RegExp re, string repl) { throw new NotImplementedException(); }
        public static string replace(this string s, RegExp re, Func<Match, string> f) { throw new NotImplementedException(); }
        public static string replaceAll(this string s, string find, string repl) { throw new NotImplementedException(); }
        public static string repeat(this string s, int n) { throw new NotImplementedException(); }
        /// normalize("NFD") – ékezet-leválasztáshoz.
        public static string normalize(this string s, string form = "NFC") { throw new NotImplementedException(); }
        public static int localeCompare(this string s, string other) { throw new NotImplementedException(); }
        /// s.match(/…/) – találat csoportjai vagy null.
        public static List<string> match(this string s, RegExp re) { throw new NotImplementedException(); }
        /// /…/.test(s) Regex-re is.
        public static bool test(this Regex re, string s) { throw new NotImplementedException(); }
    }

    /// Promise-megfelelő (fő szálon, a réteg ütemezőjében oldódik fel; nincs await).
    public class JsPromise<T>
    {
        public JsPromise() { }
        /// then(v => …) – visszatérés nélküli folytatás.
        public JsPromise<object> then(Action<T> f) { throw new NotImplementedException(); }
        /// then(v => érték).
        public JsPromise<R> then<R>(Func<T, R> f) { throw new NotImplementedException(); }
        /// then(v => másikPromise) – kilapítva (pl. r => r.json()).
        public JsPromise<R> then<R>(Func<T, JsPromise<R>> f) { throw new NotImplementedException(); }
        /// .catch(e => …) – C#-ban: .@catch(e => …).
        public JsPromise<T> @catch(Action<Exception> f) { throw new NotImplementedException(); }
        /// .finally(() => …) – C#-ban: .@finally(() => …).
        public JsPromise<T> @finally(Action f) { throw new NotImplementedException(); }
        /// A réteg használja a feloldáshoz.
        public void resolve(T value) { throw new NotImplementedException(); }
        public void reject(Exception e) { throw new NotImplementedException(); }
    }

    /// Promise.* statikus függvények.
    public static class JsPromise
    {
        public static JsPromise<T> resolve<T>(T value) { throw new NotImplementedException(); }
        public static JsPromise<T> reject<T>(Exception e) { throw new NotImplementedException(); }
        public static JsPromise<List<T>> all<T>(IEnumerable<JsPromise<T>> list) { throw new NotImplementedException(); }
        /// new Promise((resolve, reject) => …).
        public static JsPromise<T> create<T>(Action<Action<T>, Action<Exception>> executor) { throw new NotImplementedException(); }
    }

    /// fetch válasza.
    public sealed class FetchResponse
    {
        public bool ok { get; }
        public int status { get; }
        public string statusText { get; }
        public string url { get; }
        /// r.json() – JSON.parse eredménye.
        public JsPromise<object> json() { throw new NotImplementedException(); }
        public JsPromise<string> text() { throw new NotImplementedException(); }
        public JsPromise<byte[]> arrayBuffer() { throw new NotImplementedException(); }
    }
}
```

```csharp
// FILE: Assets/BR2/Three/ThreeCore.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: three.js mag (r16x).
// A játékkód a three.js jobbsodrású rendszerében számol (x kelet, y fel, z dél). Az átváltás a Unity balsodrású
// rendszerébe KIZÁRÓLAG a Coord osztályban történik (z tükrözés, forgatás és háromszög-körüljárás).
// A színek a three.js ColorManagement szerint lineáris munkatérben tárolódnak (new Color("#fff") sRGB → lineáris).
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== konstansok (a three.js valódi értékeivel)
        public const int FrontSide = 0, BackSide = 1, DoubleSide = 2;
        public const int NoBlending = 0, NormalBlending = 1, AdditiveBlending = 2, SubtractiveBlending = 3, MultiplyBlending = 4, CustomBlending = 5;
        public const int RepeatWrapping = 1000, ClampToEdgeWrapping = 1001, MirroredRepeatWrapping = 1002;
        public const int NearestFilter = 1003, NearestMipmapNearestFilter = 1004, NearestMipmapLinearFilter = 1005,
                         LinearFilter = 1006, LinearMipmapNearestFilter = 1007, LinearMipmapLinearFilter = 1008;
        /// Régi írásmód (LinearMipMapLinearFilter) álneve.
        public const int LinearMipMapLinearFilter = 1008;
        public const int UnsignedByteType = 1009, ByteType = 1010, ShortType = 1011, UnsignedShortType = 1012,
                         IntType = 1013, UnsignedIntType = 1014, FloatType = 1015, HalfFloatType = 1016;
        public const int AlphaFormat = 1021, RGBFormat = 1022, RGBAFormat = 1023, LuminanceFormat = 1024, RedFormat = 1028, RGFormat = 1030;
        public const string NoColorSpace = "", SRGBColorSpace = "srgb", LinearSRGBColorSpace = "srgb-linear";
        public const int BasicDepthPacking = 3200, RGBADepthPacking = 3201;
        public const int StaticDrawUsage = 35044, DynamicDrawUsage = 35048, StreamDrawUsage = 35040;
        public const int NoToneMapping = 0, LinearToneMapping = 1, ReinhardToneMapping = 2, CineonToneMapping = 3, ACESFilmicToneMapping = 4, AgXToneMapping = 6;
        public const int TrianglesDrawMode = 0, TriangleStripDrawMode = 1, TriangleFanDrawMode = 2;
        public const int BasicShadowMap = 0, PCFShadowMap = 1, PCFSoftShadowMap = 2, VSMShadowMap = 3;
        public const int UVMapping = 300, EquirectangularReflectionMapping = 303, EquirectangularRefractionMapping = 304;

        // ================================================================== matematika
        /// THREE.MathUtils – a three.js azonos képleteivel.
        public static class MathUtils
        {
            public const double DEG2RAD = Math.PI / 180;
            public const double RAD2DEG = 180 / Math.PI;
            public static double clamp(double v, double min, double max) { throw new NotImplementedException(); }
            public static double lerp(double x, double y, double t) { throw new NotImplementedException(); }
            /// damp(x, y, lambda, dt) = lerp(x, y, 1 - exp(-lambda*dt)).
            public static double damp(double x, double y, double lambda, double dt) { throw new NotImplementedException(); }
            public static double inverseLerp(double x, double y, double v) { throw new NotImplementedException(); }
            public static double mapLinear(double x, double a1, double a2, double b1, double b2) { throw new NotImplementedException(); }
            public static double smoothstep(double x, double min, double max) { throw new NotImplementedException(); }
            public static double smootherstep(double x, double min, double max) { throw new NotImplementedException(); }
            public static double degToRad(double d) { throw new NotImplementedException(); }
            public static double radToDeg(double r) { throw new NotImplementedException(); }
            public static double euclideanModulo(double n, double m) { throw new NotImplementedException(); }
            public static double pingpong(double x, double length = 1) { throw new NotImplementedException(); }
            public static double randInt(double low, double high) { throw new NotImplementedException(); }
            public static double randFloat(double low, double high) { throw new NotImplementedException(); }
            public static double randFloatSpread(double range) { throw new NotImplementedException(); }
            /// seededRandom(s) – a three.js Mulberry32 algoritmusa, ugyanazzal a sorozattal.
            public static double seededRandom(double? s = null) { throw new NotImplementedException(); }
            public static string generateUUID() { throw new NotImplementedException(); }
            public static bool isPowerOfTwo(double v) { throw new NotImplementedException(); }
            public static double ceilPowerOfTwo(double v) { throw new NotImplementedException(); }
            public static double floorPowerOfTwo(double v) { throw new NotImplementedException(); }
        }

        /// THREE.Vector2 (referencia-típus, mint a JS-ben).
        public sealed class Vector2
        {
            public double x, y;
            public bool isVector2 => true;
            public Vector2(double x = 0, double y = 0) { this.x = x; this.y = y; }
            /// width/height álnév (x/y).
            public double width { get => x; set => x = value; }
            public double height { get => y; set => y = value; }
            public Vector2 set(double x, double y) { throw new NotImplementedException(); }
            public Vector2 setScalar(double s) { throw new NotImplementedException(); }
            public Vector2 setX(double v) { throw new NotImplementedException(); }
            public Vector2 setY(double v) { throw new NotImplementedException(); }
            public Vector2 clone() { throw new NotImplementedException(); }
            public Vector2 copy(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 add(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 addScalar(double s) { throw new NotImplementedException(); }
            public Vector2 addVectors(Vector2 a, Vector2 b) { throw new NotImplementedException(); }
            public Vector2 addScaledVector(Vector2 v, double s) { throw new NotImplementedException(); }
            public Vector2 sub(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 subVectors(Vector2 a, Vector2 b) { throw new NotImplementedException(); }
            public Vector2 multiply(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 multiplyScalar(double s) { throw new NotImplementedException(); }
            public Vector2 divideScalar(double s) { throw new NotImplementedException(); }
            public Vector2 applyMatrix3(Matrix3 m) { throw new NotImplementedException(); }
            public Vector2 min(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 max(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 clamp(Vector2 min, Vector2 max) { throw new NotImplementedException(); }
            public Vector2 floor() { throw new NotImplementedException(); }
            public Vector2 round() { throw new NotImplementedException(); }
            public Vector2 negate() { throw new NotImplementedException(); }
            public double dot(Vector2 v) { throw new NotImplementedException(); }
            /// 2D vektoriális szorzat (skalár).
            public double cross(Vector2 v) { throw new NotImplementedException(); }
            public double lengthSq() { throw new NotImplementedException(); }
            public double length() { throw new NotImplementedException(); }
            public Vector2 normalize() { throw new NotImplementedException(); }
            public Vector2 setLength(double l) { throw new NotImplementedException(); }
            /// angle() – atan2(-y, -x) + PI, mint a three.js.
            public double angle() { throw new NotImplementedException(); }
            public double distanceTo(Vector2 v) { throw new NotImplementedException(); }
            public double distanceToSquared(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 lerp(Vector2 v, double t) { throw new NotImplementedException(); }
            public Vector2 lerpVectors(Vector2 a, Vector2 b, double t) { throw new NotImplementedException(); }
            public Vector2 rotateAround(Vector2 center, double angle) { throw new NotImplementedException(); }
            public bool equals(Vector2 v) { throw new NotImplementedException(); }
            public Vector2 fromArray(IList<double> a, int offset = 0) { throw new NotImplementedException(); }
            public Vector2 fromArray(float[] a, int offset = 0) { throw new NotImplementedException(); }
            public double[] toArray() { throw new NotImplementedException(); }
            public Vector2 fromBufferAttribute(BufferAttribute attr, int index) { throw new NotImplementedException(); }
        }

        /// THREE.Vector3.
        public sealed class Vector3
        {
            public double x, y, z;
            public bool isVector3 => true;
            public Vector3(double x = 0, double y = 0, double z = 0) { this.x = x; this.y = y; this.z = z; }
            public Vector3 set(double x, double y, double z) { throw new NotImplementedException(); }
            public Vector3 setScalar(double s) { throw new NotImplementedException(); }
            public Vector3 setX(double v) { throw new NotImplementedException(); }
            public Vector3 setY(double v) { throw new NotImplementedException(); }
            public Vector3 setZ(double v) { throw new NotImplementedException(); }
            public Vector3 setComponent(int index, double v) { throw new NotImplementedException(); }
            public double getComponent(int index) { throw new NotImplementedException(); }
            public Vector3 clone() { throw new NotImplementedException(); }
            public Vector3 copy(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 add(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 addScalar(double s) { throw new NotImplementedException(); }
            public Vector3 addVectors(Vector3 a, Vector3 b) { throw new NotImplementedException(); }
            public Vector3 addScaledVector(Vector3 v, double s) { throw new NotImplementedException(); }
            public Vector3 sub(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 subScalar(double s) { throw new NotImplementedException(); }
            public Vector3 subVectors(Vector3 a, Vector3 b) { throw new NotImplementedException(); }
            public Vector3 multiply(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 multiplyScalar(double s) { throw new NotImplementedException(); }
            public Vector3 multiplyVectors(Vector3 a, Vector3 b) { throw new NotImplementedException(); }
            public Vector3 divide(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 divideScalar(double s) { throw new NotImplementedException(); }
            public Vector3 applyEuler(Euler e) { throw new NotImplementedException(); }
            public Vector3 applyAxisAngle(Vector3 axis, double angle) { throw new NotImplementedException(); }
            public Vector3 applyMatrix3(Matrix3 m) { throw new NotImplementedException(); }
            /// applyNormalMatrix(m) = applyMatrix3(m).normalize().
            public Vector3 applyNormalMatrix(Matrix3 m) { throw new NotImplementedException(); }
            public Vector3 applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            public Vector3 applyQuaternion(Quaternion q) { throw new NotImplementedException(); }
            /// project(camera) – világ → NDC (a three.js kamera-mátrixaival).
            public Vector3 project(Camera camera) { throw new NotImplementedException(); }
            public Vector3 unproject(Camera camera) { throw new NotImplementedException(); }
            /// transformDirection(m) – csak a forgatás/skála rész, utána normalizál.
            public Vector3 transformDirection(Matrix4 m) { throw new NotImplementedException(); }
            public Vector3 min(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 max(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 clamp(Vector3 min, Vector3 max) { throw new NotImplementedException(); }
            public Vector3 clampScalar(double min, double max) { throw new NotImplementedException(); }
            public Vector3 clampLength(double min, double max) { throw new NotImplementedException(); }
            public Vector3 floor() { throw new NotImplementedException(); }
            public Vector3 ceil() { throw new NotImplementedException(); }
            public Vector3 round() { throw new NotImplementedException(); }
            public Vector3 negate() { throw new NotImplementedException(); }
            public double dot(Vector3 v) { throw new NotImplementedException(); }
            public double lengthSq() { throw new NotImplementedException(); }
            public double length() { throw new NotImplementedException(); }
            public double manhattanLength() { throw new NotImplementedException(); }
            public Vector3 normalize() { throw new NotImplementedException(); }
            public Vector3 setLength(double l) { throw new NotImplementedException(); }
            public Vector3 lerp(Vector3 v, double t) { throw new NotImplementedException(); }
            public Vector3 lerpVectors(Vector3 a, Vector3 b, double t) { throw new NotImplementedException(); }
            public Vector3 cross(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 crossVectors(Vector3 a, Vector3 b) { throw new NotImplementedException(); }
            public Vector3 projectOnVector(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 projectOnPlane(Vector3 planeNormal) { throw new NotImplementedException(); }
            public Vector3 reflect(Vector3 normal) { throw new NotImplementedException(); }
            public double angleTo(Vector3 v) { throw new NotImplementedException(); }
            public double distanceTo(Vector3 v) { throw new NotImplementedException(); }
            public double distanceToSquared(Vector3 v) { throw new NotImplementedException(); }
            public double manhattanDistanceTo(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 setFromSphericalCoords(double radius, double phi, double theta) { throw new NotImplementedException(); }
            public Vector3 setFromCylindricalCoords(double radius, double theta, double y) { throw new NotImplementedException(); }
            public Vector3 setFromMatrixPosition(Matrix4 m) { throw new NotImplementedException(); }
            public Vector3 setFromMatrixScale(Matrix4 m) { throw new NotImplementedException(); }
            public Vector3 setFromMatrixColumn(Matrix4 m, int index) { throw new NotImplementedException(); }
            public Vector3 setFromMatrix3Column(Matrix3 m, int index) { throw new NotImplementedException(); }
            public Vector3 setFromEuler(Euler e) { throw new NotImplementedException(); }
            public Vector3 setFromColor(Color c) { throw new NotImplementedException(); }
            public bool equals(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 fromArray(IList<double> a, int offset = 0) { throw new NotImplementedException(); }
            public Vector3 fromArray(float[] a, int offset = 0) { throw new NotImplementedException(); }
            public double[] toArray() { throw new NotImplementedException(); }
            public float[] toArray(float[] target, int offset = 0) { throw new NotImplementedException(); }
            /// fromBufferAttribute(attr, i) – az attribútum i-edik eleme.
            public Vector3 fromBufferAttribute(BufferAttribute attr, int index) { throw new NotImplementedException(); }
            /// random() – Math.random() alapú.
            public Vector3 random() { throw new NotImplementedException(); }
            public Vector3 randomDirection() { throw new NotImplementedException(); }
        }

        /// THREE.Vector4 (shader-uniformokhoz is).
        public sealed class Vector4
        {
            public double x, y, z, w;
            public bool isVector4 => true;
            public Vector4(double x = 0, double y = 0, double z = 0, double w = 1) { this.x = x; this.y = y; this.z = z; this.w = w; }
            public Vector4 set(double x, double y, double z, double w) { throw new NotImplementedException(); }
            public Vector4 setScalar(double s) { throw new NotImplementedException(); }
            public Vector4 setX(double v) { throw new NotImplementedException(); }
            public Vector4 setY(double v) { throw new NotImplementedException(); }
            public Vector4 setZ(double v) { throw new NotImplementedException(); }
            public Vector4 setW(double v) { throw new NotImplementedException(); }
            public Vector4 clone() { throw new NotImplementedException(); }
            public Vector4 copy(Vector4 v) { throw new NotImplementedException(); }
            public Vector4 add(Vector4 v) { throw new NotImplementedException(); }
            public Vector4 sub(Vector4 v) { throw new NotImplementedException(); }
            public Vector4 multiplyScalar(double s) { throw new NotImplementedException(); }
            public Vector4 divideScalar(double s) { throw new NotImplementedException(); }
            public Vector4 applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            public double dot(Vector4 v) { throw new NotImplementedException(); }
            public double length() { throw new NotImplementedException(); }
            public Vector4 normalize() { throw new NotImplementedException(); }
            public Vector4 lerp(Vector4 v, double t) { throw new NotImplementedException(); }
            public bool equals(Vector4 v) { throw new NotImplementedException(); }
            public Vector4 fromArray(IList<double> a, int offset = 0) { throw new NotImplementedException(); }
            public double[] toArray() { throw new NotImplementedException(); }
            public Vector4 fromBufferAttribute(BufferAttribute attr, int index) { throw new NotImplementedException(); }
        }

        /// THREE.Quaternion. Az Object3D.quaternion változása frissíti az Object3D.rotation-t (és fordítva), mint a three.js-ben.
        public sealed class Quaternion
        {
            public double x { get; set; }
            public double y { get; set; }
            public double z { get; set; }
            public double w { get; set; }
            public bool isQuaternion => true;
            public Quaternion(double x = 0, double y = 0, double z = 0, double w = 1) { throw new NotImplementedException(); }
            public Quaternion set(double x, double y, double z, double w) { throw new NotImplementedException(); }
            public Quaternion clone() { throw new NotImplementedException(); }
            public Quaternion copy(Quaternion q) { throw new NotImplementedException(); }
            public Quaternion identity() { throw new NotImplementedException(); }
            public Quaternion setFromEuler(Euler e, bool update = true) { throw new NotImplementedException(); }
            public Quaternion setFromAxisAngle(Vector3 axis, double angle) { throw new NotImplementedException(); }
            public Quaternion setFromRotationMatrix(Matrix4 m) { throw new NotImplementedException(); }
            /// setFromUnitVectors(a, b) – a three.js algoritmusa (ellentétes vektoroknál ugyanazt a tengelyt választja).
            public Quaternion setFromUnitVectors(Vector3 vFrom, Vector3 vTo) { throw new NotImplementedException(); }
            public double angleTo(Quaternion q) { throw new NotImplementedException(); }
            public Quaternion rotateTowards(Quaternion q, double step) { throw new NotImplementedException(); }
            public Quaternion invert() { throw new NotImplementedException(); }
            public Quaternion conjugate() { throw new NotImplementedException(); }
            public double dot(Quaternion q) { throw new NotImplementedException(); }
            public double lengthSq() { throw new NotImplementedException(); }
            public double length() { throw new NotImplementedException(); }
            public Quaternion normalize() { throw new NotImplementedException(); }
            public Quaternion multiply(Quaternion q) { throw new NotImplementedException(); }
            public Quaternion premultiply(Quaternion q) { throw new NotImplementedException(); }
            public Quaternion multiplyQuaternions(Quaternion a, Quaternion b) { throw new NotImplementedException(); }
            public Quaternion slerp(Quaternion qb, double t) { throw new NotImplementedException(); }
            public Quaternion slerpQuaternions(Quaternion qa, Quaternion qb, double t) { throw new NotImplementedException(); }
            public bool equals(Quaternion q) { throw new NotImplementedException(); }
            public Quaternion fromArray(IList<double> a, int offset = 0) { throw new NotImplementedException(); }
            public double[] toArray() { throw new NotImplementedException(); }
            public Quaternion fromBufferAttribute(BufferAttribute attr, int index) { throw new NotImplementedException(); }
        }

        /// THREE.Euler (alap sorrend "XYZ"; a játék gyakran "YXZ"-t ad meg).
        public sealed class Euler
        {
            public double x { get; set; }
            public double y { get; set; }
            public double z { get; set; }
            public string order { get; set; }
            public bool isEuler => true;
            public Euler(double x = 0, double y = 0, double z = 0, string order = "XYZ") { throw new NotImplementedException(); }
            public Euler set(double x, double y, double z, string order = null) { throw new NotImplementedException(); }
            public Euler clone() { throw new NotImplementedException(); }
            public Euler copy(Euler e) { throw new NotImplementedException(); }
            public Euler setFromRotationMatrix(Matrix4 m, string order = null, bool update = true) { throw new NotImplementedException(); }
            public Euler setFromQuaternion(Quaternion q, string order = null, bool update = true) { throw new NotImplementedException(); }
            public Euler setFromVector3(Vector3 v, string order = null) { throw new NotImplementedException(); }
            public Euler reorder(string newOrder) { throw new NotImplementedException(); }
            public bool equals(Euler e) { throw new NotImplementedException(); }
            public object[] toArray() { throw new NotImplementedException(); }
        }

        /// THREE.Matrix3 (elements oszlopfolytonos, mint a three.js).
        public sealed class Matrix3
        {
            public readonly double[] elements = new double[9];
            public bool isMatrix3 => true;
            public Matrix3() { throw new NotImplementedException(); }
            /// set(n11, n12, … n33) – SOR szerinti bemenet, mint a three.js.
            public Matrix3 set(double n11, double n12, double n13, double n21, double n22, double n23, double n31, double n32, double n33) { throw new NotImplementedException(); }
            public Matrix3 identity() { throw new NotImplementedException(); }
            public Matrix3 copy(Matrix3 m) { throw new NotImplementedException(); }
            public Matrix3 clone() { throw new NotImplementedException(); }
            public Matrix3 setFromMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            /// getNormalMatrix(m4) – a bal felső 3x3 inverz-transzponáltja.
            public Matrix3 getNormalMatrix(Matrix4 m) { throw new NotImplementedException(); }
            public Matrix3 multiply(Matrix3 m) { throw new NotImplementedException(); }
            public Matrix3 premultiply(Matrix3 m) { throw new NotImplementedException(); }
            public Matrix3 multiplyMatrices(Matrix3 a, Matrix3 b) { throw new NotImplementedException(); }
            public Matrix3 multiplyScalar(double s) { throw new NotImplementedException(); }
            public double determinant() { throw new NotImplementedException(); }
            public Matrix3 invert() { throw new NotImplementedException(); }
            public Matrix3 transpose() { throw new NotImplementedException(); }
            public Matrix3 setUvTransform(double tx, double ty, double sx, double sy, double rotation, double cx, double cy) { throw new NotImplementedException(); }
            public Matrix3 fromArray(IList<double> a, int offset = 0) { throw new NotImplementedException(); }
            public double[] toArray() { throw new NotImplementedException(); }
        }

        /// THREE.Matrix4 (elements oszlopfolytonos, three.js-koordinátákban; Unity-be csak a Coord váltja át).
        public sealed class Matrix4
        {
            public readonly double[] elements = new double[16];
            public bool isMatrix4 => true;
            /// new Matrix4() – egységmátrix.
            public Matrix4() { throw new NotImplementedException(); }
            /// set(n11 … n44) – SOR szerinti bemenet.
            public Matrix4 set(double n11, double n12, double n13, double n14, double n21, double n22, double n23, double n24,
                               double n31, double n32, double n33, double n34, double n41, double n42, double n43, double n44) { throw new NotImplementedException(); }
            public Matrix4 identity() { throw new NotImplementedException(); }
            public Matrix4 clone() { throw new NotImplementedException(); }
            public Matrix4 copy(Matrix4 m) { throw new NotImplementedException(); }
            public Matrix4 copyPosition(Matrix4 m) { throw new NotImplementedException(); }
            public Matrix4 setFromMatrix3(Matrix3 m) { throw new NotImplementedException(); }
            public Matrix4 extractBasis(Vector3 xAxis, Vector3 yAxis, Vector3 zAxis) { throw new NotImplementedException(); }
            public Matrix4 makeBasis(Vector3 xAxis, Vector3 yAxis, Vector3 zAxis) { throw new NotImplementedException(); }
            public Matrix4 extractRotation(Matrix4 m) { throw new NotImplementedException(); }
            public Matrix4 makeRotationFromEuler(Euler e) { throw new NotImplementedException(); }
            public Matrix4 makeRotationFromQuaternion(Quaternion q) { throw new NotImplementedException(); }
            /// lookAt(eye, target, up) – a three.js szabálya szerint (a mátrix +Z tengelye eye−target irányú).
            public Matrix4 lookAt(Vector3 eye, Vector3 target, Vector3 up) { throw new NotImplementedException(); }
            public Matrix4 multiply(Matrix4 m) { throw new NotImplementedException(); }
            public Matrix4 premultiply(Matrix4 m) { throw new NotImplementedException(); }
            public Matrix4 multiplyMatrices(Matrix4 a, Matrix4 b) { throw new NotImplementedException(); }
            public Matrix4 multiplyScalar(double s) { throw new NotImplementedException(); }
            public double determinant() { throw new NotImplementedException(); }
            public Matrix4 transpose() { throw new NotImplementedException(); }
            public Matrix4 setPosition(double x, double y, double z) { throw new NotImplementedException(); }
            public Matrix4 setPosition(Vector3 v) { throw new NotImplementedException(); }
            /// invert() – szinguláris mátrixra nullmátrix, mint a three.js.
            public Matrix4 invert() { throw new NotImplementedException(); }
            public Matrix4 scale(Vector3 v) { throw new NotImplementedException(); }
            public double getMaxScaleOnAxis() { throw new NotImplementedException(); }
            public Matrix4 makeTranslation(double x, double y, double z) { throw new NotImplementedException(); }
            public Matrix4 makeTranslation(Vector3 v) { throw new NotImplementedException(); }
            public Matrix4 makeRotationX(double theta) { throw new NotImplementedException(); }
            public Matrix4 makeRotationY(double theta) { throw new NotImplementedException(); }
            public Matrix4 makeRotationZ(double theta) { throw new NotImplementedException(); }
            public Matrix4 makeRotationAxis(Vector3 axis, double angle) { throw new NotImplementedException(); }
            public Matrix4 makeScale(double x, double y, double z) { throw new NotImplementedException(); }
            public Matrix4 makeShear(double xy, double xz, double yx, double yz, double zx, double zy) { throw new NotImplementedException(); }
            public Matrix4 compose(Vector3 position, Quaternion quaternion, Vector3 scale) { throw new NotImplementedException(); }
            public Matrix4 decompose(Vector3 position, Quaternion quaternion, Vector3 scale) { throw new NotImplementedException(); }
            public Matrix4 makePerspective(double left, double right, double top, double bottom, double near, double far) { throw new NotImplementedException(); }
            public Matrix4 makeOrthographic(double left, double right, double top, double bottom, double near, double far) { throw new NotImplementedException(); }
            public bool equals(Matrix4 m) { throw new NotImplementedException(); }
            /// fromArray – oszlopfolytonos tömbből (pl. WebXR pose.transform.matrix).
            public Matrix4 fromArray(IList<double> a, int offset = 0) { throw new NotImplementedException(); }
            public Matrix4 fromArray(float[] a, int offset = 0) { throw new NotImplementedException(); }
            public double[] toArray() { throw new NotImplementedException(); }
            public float[] toArray(float[] target, int offset = 0) { throw new NotImplementedException(); }
        }

        /// THREE.Color – lineáris munkatérben (r,g,b 0..1). CSS-szöveg és hex szám is megadható.
        public sealed class Color
        {
            public double r, g, b;
            public bool isColor => true;
            /// new Color() – fehér.
            public Color() { throw new NotImplementedException(); }
            /// new Color("#8a6a4a" | "rgb(…)" | "hsl(…)" | "white" …) – sRGB-ből lineárisra.
            public Color(string css) { throw new NotImplementedException(); }
            /// new Color(0xffd166) – sRGB hex.
            public Color(int hex) { throw new NotImplementedException(); }
            /// new Color(r, g, b) – közvetlenül a munkatérben (lineáris), mint setRGB.
            public Color(double r, double g, double b) { throw new NotImplementedException(); }
            public Color(Color c) { throw new NotImplementedException(); }
            /// Anyag-paramétereknél: color = "#fff" vagy color = 0xffffff közvetlenül írható.
            public static implicit operator Color(string css) { throw new NotImplementedException(); }
            public static implicit operator Color(int hex) { throw new NotImplementedException(); }
            /// set(x) – Color, string, int vagy szám.
            public Color set(object value) { throw new NotImplementedException(); }
            public Color setScalar(double s) { throw new NotImplementedException(); }
            public Color setHex(int hex, string colorSpace = SRGBColorSpace) { throw new NotImplementedException(); }
            public Color setRGB(double r, double g, double b, string colorSpace = LinearSRGBColorSpace) { throw new NotImplementedException(); }
            public Color setHSL(double h, double s, double l, string colorSpace = LinearSRGBColorSpace) { throw new NotImplementedException(); }
            public Color setStyle(string css, string colorSpace = SRGBColorSpace) { throw new NotImplementedException(); }
            public Color setColorName(string name, string colorSpace = SRGBColorSpace) { throw new NotImplementedException(); }
            public Color clone() { throw new NotImplementedException(); }
            public Color copy(Color c) { throw new NotImplementedException(); }
            public Color copySRGBToLinear(Color c) { throw new NotImplementedException(); }
            public Color copyLinearToSRGB(Color c) { throw new NotImplementedException(); }
            public Color convertSRGBToLinear() { throw new NotImplementedException(); }
            public Color convertLinearToSRGB() { throw new NotImplementedException(); }
            public int getHex(string colorSpace = SRGBColorSpace) { throw new NotImplementedException(); }
            /// getHexString() – "ffd166" (sRGB, kisbetűs, 6 jegy).
            public string getHexString(string colorSpace = SRGBColorSpace) { throw new NotImplementedException(); }
            public HSL getHSL(HSL target, string colorSpace = SRGBColorSpace) { throw new NotImplementedException(); }
            public string getStyle(string colorSpace = SRGBColorSpace) { throw new NotImplementedException(); }
            public Color offsetHSL(double h, double s, double l) { throw new NotImplementedException(); }
            public Color add(Color c) { throw new NotImplementedException(); }
            public Color addColors(Color a, Color b) { throw new NotImplementedException(); }
            public Color addScalar(double s) { throw new NotImplementedException(); }
            public Color sub(Color c) { throw new NotImplementedException(); }
            public Color multiply(Color c) { throw new NotImplementedException(); }
            public Color multiplyScalar(double s) { throw new NotImplementedException(); }
            public Color lerp(Color c, double alpha) { throw new NotImplementedException(); }
            public Color lerpColors(Color a, Color b, double alpha) { throw new NotImplementedException(); }
            public Color lerpHSL(Color c, double alpha) { throw new NotImplementedException(); }
            public bool equals(Color c) { throw new NotImplementedException(); }
            public Color fromArray(IList<double> a, int offset = 0) { throw new NotImplementedException(); }
            public double[] toArray() { throw new NotImplementedException(); }
            public Color fromBufferAttribute(BufferAttribute attr, int index) { throw new NotImplementedException(); }
        }

        /// getHSL célobjektuma ({ h, s, l }).
        public sealed class HSL { public double h, s, l; }

        /// THREE.Box3.
        public sealed class Box3
        {
            public Vector3 min, max;
            public bool isBox3 => true;
            /// new Box3() – üres doboz (min = +∞, max = −∞).
            public Box3(Vector3 min = null, Vector3 max = null) { throw new NotImplementedException(); }
            public Box3 set(Vector3 min, Vector3 max) { throw new NotImplementedException(); }
            public Box3 setFromArray(IList<double> a) { throw new NotImplementedException(); }
            public Box3 setFromBufferAttribute(BufferAttribute attr) { throw new NotImplementedException(); }
            public Box3 setFromPoints(IList<Vector3> points) { throw new NotImplementedException(); }
            public Box3 setFromCenterAndSize(Vector3 center, Vector3 size) { throw new NotImplementedException(); }
            /// setFromObject(o, precise) – a világtérbeli befoglaló doboz (updateMatrixWorld-del).
            public Box3 setFromObject(Object3D o, bool precise = false) { throw new NotImplementedException(); }
            public Box3 clone() { throw new NotImplementedException(); }
            public Box3 copy(Box3 b) { throw new NotImplementedException(); }
            public Box3 makeEmpty() { throw new NotImplementedException(); }
            public bool isEmpty() { throw new NotImplementedException(); }
            public Vector3 getCenter(Vector3 target) { throw new NotImplementedException(); }
            public Vector3 getSize(Vector3 target) { throw new NotImplementedException(); }
            public Box3 expandByPoint(Vector3 p) { throw new NotImplementedException(); }
            public Box3 expandByVector(Vector3 v) { throw new NotImplementedException(); }
            public Box3 expandByScalar(double s) { throw new NotImplementedException(); }
            public Box3 expandByObject(Object3D o, bool precise = false) { throw new NotImplementedException(); }
            public bool containsPoint(Vector3 p) { throw new NotImplementedException(); }
            public bool containsBox(Box3 b) { throw new NotImplementedException(); }
            public bool intersectsBox(Box3 b) { throw new NotImplementedException(); }
            public bool intersectsSphere(Sphere s) { throw new NotImplementedException(); }
            public Vector3 clampPoint(Vector3 p, Vector3 target) { throw new NotImplementedException(); }
            public double distanceToPoint(Vector3 p) { throw new NotImplementedException(); }
            public Box3 intersect(Box3 b) { throw new NotImplementedException(); }
            public Box3 union(Box3 b) { throw new NotImplementedException(); }
            public Box3 applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            public Box3 translate(Vector3 offset) { throw new NotImplementedException(); }
            public bool equals(Box3 b) { throw new NotImplementedException(); }
        }

        /// THREE.Sphere (boundingSphere).
        public sealed class Sphere
        {
            public Vector3 center;
            public double radius;
            public Sphere(Vector3 center = null, double radius = -1) { throw new NotImplementedException(); }
            public Sphere set(Vector3 center, double radius) { throw new NotImplementedException(); }
            public Sphere setFromPoints(IList<Vector3> points, Vector3 optionalCenter = null) { throw new NotImplementedException(); }
            public Sphere copy(Sphere s) { throw new NotImplementedException(); }
            public Sphere clone() { throw new NotImplementedException(); }
            public bool isEmpty() { throw new NotImplementedException(); }
            public bool containsPoint(Vector3 p) { throw new NotImplementedException(); }
            public double distanceToPoint(Vector3 p) { throw new NotImplementedException(); }
            public Sphere applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            public Sphere translate(Vector3 offset) { throw new NotImplementedException(); }
            public Sphere union(Sphere s) { throw new NotImplementedException(); }
        }

        /// THREE.Plane (normal·p + constant = 0). Anyagok clippingPlanes listájában is.
        public sealed class Plane
        {
            public Vector3 normal;
            public double constant;
            public bool isPlane => true;
            public Plane(Vector3 normal = null, double constant = 0) { throw new NotImplementedException(); }
            public Plane set(Vector3 normal, double constant) { throw new NotImplementedException(); }
            public Plane setComponents(double x, double y, double z, double w) { throw new NotImplementedException(); }
            public Plane setFromNormalAndCoplanarPoint(Vector3 normal, Vector3 point) { throw new NotImplementedException(); }
            public Plane setFromCoplanarPoints(Vector3 a, Vector3 b, Vector3 c) { throw new NotImplementedException(); }
            public Plane copy(Plane p) { throw new NotImplementedException(); }
            public Plane clone() { throw new NotImplementedException(); }
            public Plane normalize() { throw new NotImplementedException(); }
            public Plane negate() { throw new NotImplementedException(); }
            public double distanceToPoint(Vector3 p) { throw new NotImplementedException(); }
            public Vector3 projectPoint(Vector3 p, Vector3 target) { throw new NotImplementedException(); }
            public Vector3 coplanarPoint(Vector3 target) { throw new NotImplementedException(); }
            public Plane applyMatrix4(Matrix4 m, Matrix3 optionalNormalMatrix = null) { throw new NotImplementedException(); }
            public Plane translate(Vector3 offset) { throw new NotImplementedException(); }
        }

        /// THREE.Ray.
        public sealed class Ray
        {
            public Vector3 origin, direction;
            public Ray(Vector3 origin = null, Vector3 direction = null) { throw new NotImplementedException(); }
            public Ray set(Vector3 origin, Vector3 direction) { throw new NotImplementedException(); }
            public Ray copy(Ray r) { throw new NotImplementedException(); }
            public Ray clone() { throw new NotImplementedException(); }
            public Vector3 at(double t, Vector3 target) { throw new NotImplementedException(); }
            public Ray lookAt(Vector3 v) { throw new NotImplementedException(); }
            public Ray recast(double t) { throw new NotImplementedException(); }
            public Vector3 closestPointToPoint(Vector3 p, Vector3 target) { throw new NotImplementedException(); }
            public double distanceToPoint(Vector3 p) { throw new NotImplementedException(); }
            public double distanceSqToPoint(Vector3 p) { throw new NotImplementedException(); }
            /// distanceToPlane – nincs metszés → null (JS: null).
            public double? distanceToPlane(Plane p) { throw new NotImplementedException(); }
            /// intersectPlane(pl, cél) – nincs metszés → null.
            public Vector3 intersectPlane(Plane p, Vector3 target) { throw new NotImplementedException(); }
            public bool intersectsPlane(Plane p) { throw new NotImplementedException(); }
            public Vector3 intersectSphere(Sphere s, Vector3 target) { throw new NotImplementedException(); }
            public bool intersectsSphere(Sphere s) { throw new NotImplementedException(); }
            public Vector3 intersectBox(Box3 b, Vector3 target) { throw new NotImplementedException(); }
            public bool intersectsBox(Box3 b) { throw new NotImplementedException(); }
            public Vector3 intersectTriangle(Vector3 a, Vector3 b, Vector3 c, bool backfaceCulling, Vector3 target) { throw new NotImplementedException(); }
            public Ray applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
        }

        /// THREE.Layers (32 bites maszk).
        public sealed class Layers
        {
            public int mask = 1;
            public void set(int channel) { throw new NotImplementedException(); }
            public void enable(int channel) { throw new NotImplementedException(); }
            public void enableAll() { throw new NotImplementedException(); }
            public void toggle(int channel) { throw new NotImplementedException(); }
            public void disable(int channel) { throw new NotImplementedException(); }
            public void disableAll() { throw new NotImplementedException(); }
            public bool test(Layers other) { throw new NotImplementedException(); }
            public bool isEnabled(int channel) { throw new NotImplementedException(); }
        }

        /// Háromszög-lap egy találatban.
        public sealed class Face { public int a, b, c; public Vector3 normal; public int materialIndex; }

        /// Raycaster-találat (JS: { distance, point, face, faceIndex, object, uv, instanceId }). JS h.object → C# h.@object.
        public sealed class Intersection
        {
            public double distance;
            public Vector3 point;
            public Face face;
            public int? faceIndex;
            public Object3D @object;
            public Vector2 uv;
            public Vector2 uv1;
            public Vector3 normal;
            public int? instanceId;
            /// Pontoknál/vonalaknál a csúcsindex.
            public int? index;
            public double distanceToRay;
        }

        /// THREE.Raycaster – a three.js raycast-szabályai (Mesh: side szerinti háromszög-teszt, Sprite, Points, Line, InstancedMesh).
        public sealed class Raycaster
        {
            public Ray ray;
            public double near, far;
            /// Sprite-okhoz kell (XR-ben a getCamera() eredménye).
            public Camera camera;
            public Layers layers;
            /// params: { Line: { threshold: 1 }, Points: { threshold: 1 } }.
            public JsObj @params;
            public Raycaster(Vector3 origin = null, Vector3 direction = null, double near = 0, double far = double.PositiveInfinity) { throw new NotImplementedException(); }
            public void set(Vector3 origin, Vector3 direction) { throw new NotImplementedException(); }
            public void setFromCamera(Vector2 coords, Camera camera) { throw new NotImplementedException(); }
            /// intersectObject – távolság szerint rendezve; láthatatlan objektumok is (mint a three.js, ott sincs visible-szűrés).
            public List<Intersection> intersectObject(Object3D o, bool recursive = true, List<Intersection> target = null) { throw new NotImplementedException(); }
            public List<Intersection> intersectObjects(IEnumerable<Object3D> objects, bool recursive = true, List<Intersection> target = null) { throw new NotImplementedException(); }
        }

        // ================================================================== jelenetgráf
        /// THREE.Object3D. A Unity-oldali GameObject-et a SceneSync tartja szinkronban (képkocka végén).
        /// A „geometry” és „material” a JS dinamikus hozzáférése miatt már itt szerepel (csoportnál null).
        public class Object3D
        {
            /// Object3D.DEFAULT_UP = (0, 1, 0).
            public static readonly Vector3 DEFAULT_UP = new Vector3(0, 1, 0);
            public int id { get; }
            public string uuid { get; }
            public string name = "";
            public virtual string type => "Object3D";
            /// Szülő (add/remove állítja).
            public Object3D parent { get; internal set; }
            public readonly List<Object3D> children;
            public readonly Vector3 up;
            public readonly Vector3 position;
            /// Euler-forgatás – a quaternionnal kölcsönösen szinkronban.
            public readonly Euler rotation;
            public readonly Quaternion quaternion;
            public readonly Vector3 scale;
            public readonly Matrix4 matrix;
            public readonly Matrix4 matrixWorld;
            public bool matrixAutoUpdate = true;
            public bool matrixWorldAutoUpdate = true;
            public bool matrixWorldNeedsUpdate;
            public readonly Layers layers;
            public bool visible = true;
            /// Árnyék: BR2-TODO – a VR-változat árnyékai URP-beállítás szerint; a jelző átkerül a MeshRendererre.
            public bool castShadow;
            public bool receiveShadow;
            public bool frustumCulled = true;
            /// renderOrder → Unity sorting order / renderQueue eltolás (azonos sorrendi szabállyal).
            public int renderOrder;
            /// userData – dinamikus JS-objektum (az XR-szerződés: userData["xr"] = new XrHandler { … }).
            public JsObj userData;
            /// Mesh/Points/Line/Sprite geometriája (Object3D-n null).
            public BufferGeometry geometry;
            /// Mesh/Points/Line/Sprite anyaga (Object3D-n null).
            public Material material;
            /// onBeforeRender(renderer, scene, camera, geometry, material, group) – a rajzolás előtt, kameránként (XR-ben szemenként egyszer hívja a réteg).
            public Action<Renderer, Scene, Camera, BufferGeometry, Material, object> onBeforeRender;
            public Object3D() { throw new NotImplementedException(); }

            public virtual bool isObject3D => true;
            public virtual bool isMesh => false;
            public virtual bool isInstancedMesh => false;
            public virtual bool isSkinnedMesh => false;
            public virtual bool isGroup => false;
            public virtual bool isScene => false;
            public virtual bool isPoints => false;
            public virtual bool isLine => false;
            public virtual bool isLineSegments => false;
            public virtual bool isSprite => false;
            public virtual bool isLight => false;
            public virtual bool isCamera => false;

            /// A Unity-oldali megfelelő (első szinkronkor jön létre).
            public UnityEngine.GameObject unityGO { get; internal set; }

            /// add(...objektumok) – ha már máshol van, onnan kiveszi; a szülőt adja vissza.
            public Object3D add(params Object3D[] objects) { throw new NotImplementedException(); }
            public Object3D remove(params Object3D[] objects) { throw new NotImplementedException(); }
            public Object3D removeFromParent() { throw new NotImplementedException(); }
            public Object3D clear() { throw new NotImplementedException(); }
            /// attach(o) – a világtranszformáció megtartásával áthelyezi ide.
            public Object3D attach(Object3D o) { throw new NotImplementedException(); }
            public Object3D getObjectById(int id) { throw new NotImplementedException(); }
            public Object3D getObjectByName(string name) { throw new NotImplementedException(); }
            public Object3D getObjectByProperty(string name, object value) { throw new NotImplementedException(); }
            public void traverse(Action<Object3D> f) { throw new NotImplementedException(); }
            public void traverseVisible(Action<Object3D> f) { throw new NotImplementedException(); }
            public void traverseAncestors(Action<Object3D> f) { throw new NotImplementedException(); }
            public void updateMatrix() { throw new NotImplementedException(); }
            public virtual void updateMatrixWorld(bool force = false) { throw new NotImplementedException(); }
            public virtual void updateWorldMatrix(bool updateParents, bool updateChildren) { throw new NotImplementedException(); }
            public Vector3 getWorldPosition(Vector3 target = null) { throw new NotImplementedException(); }
            public Quaternion getWorldQuaternion(Quaternion target = null) { throw new NotImplementedException(); }
            public Vector3 getWorldScale(Vector3 target = null) { throw new NotImplementedException(); }
            /// getWorldDirection – Object3D: +Z világirány; Camera: −Z (felülírva).
            public virtual Vector3 getWorldDirection(Vector3 target = null) { throw new NotImplementedException(); }
            public Vector3 localToWorld(Vector3 v) { throw new NotImplementedException(); }
            public Vector3 worldToLocal(Vector3 v) { throw new NotImplementedException(); }
            /// lookAt – a three.js szabálya: objektumnál +Z néz a célra, kameránál/fénynél −Z.
            public void lookAt(Vector3 target) { throw new NotImplementedException(); }
            public void lookAt(double x, double y, double z) { throw new NotImplementedException(); }
            public Object3D applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            public Object3D applyQuaternion(Quaternion q) { throw new NotImplementedException(); }
            public void setRotationFromAxisAngle(Vector3 axis, double angle) { throw new NotImplementedException(); }
            public void setRotationFromEuler(Euler e) { throw new NotImplementedException(); }
            public void setRotationFromMatrix(Matrix4 m) { throw new NotImplementedException(); }
            public void setRotationFromQuaternion(Quaternion q) { throw new NotImplementedException(); }
            public Object3D rotateOnAxis(Vector3 axis, double angle) { throw new NotImplementedException(); }
            public Object3D rotateOnWorldAxis(Vector3 axis, double angle) { throw new NotImplementedException(); }
            public Object3D rotateX(double angle) { throw new NotImplementedException(); }
            public Object3D rotateY(double angle) { throw new NotImplementedException(); }
            public Object3D rotateZ(double angle) { throw new NotImplementedException(); }
            public Object3D translateOnAxis(Vector3 axis, double distance) { throw new NotImplementedException(); }
            public Object3D translateX(double d) { throw new NotImplementedException(); }
            public Object3D translateY(double d) { throw new NotImplementedException(); }
            public Object3D translateZ(double d) { throw new NotImplementedException(); }
            /// raycast(raycaster, találatok) – a leszármazottak saját szabályával.
            public virtual void raycast(Raycaster raycaster, List<Intersection> intersects) { }
            /// clone(recursive) – a geometriát és anyagot MEGOSZTJA (mint a three.js), a userData-t mélyen másolja.
            public virtual Object3D clone(bool recursive = true) { throw new NotImplementedException(); }
            public virtual Object3D copy(Object3D source, bool recursive = true) { throw new NotImplementedException(); }
            public void dispatchEvent(JsObj ev) { throw new NotImplementedException(); }
            public void addEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
            public void removeEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
        }

        /// THREE.Group.
        public class Group : Object3D
        {
            public Group() { throw new NotImplementedException(); }
            public override string type => "Group";
            public override bool isGroup => true;
            public new Group clone(bool recursive = true) => (Group)base.clone(recursive);
        }

        /// THREE.Fog / FogExp2 közös őse (Scene.fog). Unity: RenderSettings.fog, a saját shaderek a ugyanezt a képletet használják.
        public abstract class FogBase { public Color color; public string name = ""; public abstract FogBase clone(); }
        public sealed class Fog : FogBase
        {
            public double near, far;
            public Fog(object color, double near = 1, double far = 1000) { throw new NotImplementedException(); }
            public override FogBase clone() { throw new NotImplementedException(); }
        }
        public sealed class FogExp2 : FogBase
        {
            public double density;
            public FogExp2(object color, double density = 0.00025) { throw new NotImplementedException(); }
            public override FogBase clone() { throw new NotImplementedException(); }
        }

        /// THREE.Scene.
        public class Scene : Object3D
        {
            public Scene() { throw new NotImplementedException(); }
            public override string type => "Scene";
            public override bool isScene => true;
            /// background – Color vagy Texture (vagy null).
            public object background;
            public double backgroundIntensity = 1;
            public double backgroundBlurriness;
            public Texture environment;
            public FogBase fog;
            public Material overrideMaterial;
        }

        /// THREE.Mesh.
        public class Mesh : Object3D
        {
            public Mesh(BufferGeometry geometry = null, Material material = null) { throw new NotImplementedException(); }
            public override string type => "Mesh";
            public override bool isMesh => true;
            public List<double> morphTargetInfluences;
            public Dictionary<string, int> morphTargetDictionary;
            public void updateMorphTargets() { throw new NotImplementedException(); }
            public Vector3 getVertexPosition(int index, Vector3 target) { throw new NotImplementedException(); }
            public override void raycast(Raycaster raycaster, List<Intersection> intersects) { throw new NotImplementedException(); }
            public new Mesh clone(bool recursive = true) => (Mesh)base.clone(recursive);
        }

        /// THREE.SkinnedMesh – csak a BufferGeometryUtils-másolat (applyBoneTransform) miatt; csontváz nincs. BR2-TODO.
        public class SkinnedMesh : Mesh
        {
            public SkinnedMesh(BufferGeometry geometry = null, Material material = null) : base(geometry, material) { throw new NotImplementedException(); }
            public override bool isSkinnedMesh => true;
            public Vector3 applyBoneTransform(int index, Vector3 target) { throw new NotImplementedException(); }
        }

        /// THREE.InstancedMesh – Unity: Graphics.RenderMeshInstanced (vagy példányonkénti GameObject); a count változtatható.
        public class InstancedMesh : Mesh
        {
            public InstancedMesh(BufferGeometry geometry, Material material, int count) : base(geometry, material) { throw new NotImplementedException(); }
            public override string type => "InstancedMesh";
            public override bool isInstancedMesh => true;
            /// A ténylegesen rajzolt példányok száma (≤ a létrehozáskori szám).
            public int count;
            /// 16 float/példány, oszlopfolytonos (three.js-koordinátákban).
            public InstancedBufferAttribute instanceMatrix;
            /// 3 float/példány, null amíg az első setColorAt nem jön.
            public InstancedBufferAttribute instanceColor;
            public Box3 boundingBox;
            public Sphere boundingSphere;
            public void getMatrixAt(int index, Matrix4 target) { throw new NotImplementedException(); }
            public void setMatrixAt(int index, Matrix4 m) { throw new NotImplementedException(); }
            public void getColorAt(int index, Color target) { throw new NotImplementedException(); }
            public void setColorAt(int index, Color c) { throw new NotImplementedException(); }
            public void computeBoundingBox() { throw new NotImplementedException(); }
            public void computeBoundingSphere() { throw new NotImplementedException(); }
            public void dispose() { throw new NotImplementedException(); }
            public override void raycast(Raycaster raycaster, List<Intersection> intersects) { throw new NotImplementedException(); }
        }

        /// THREE.Points – Unity: saját pont-shader (négyzet-sprite csúcsonként, size/sizeAttenuation a three.js képletével).
        public class Points : Object3D
        {
            public Points(BufferGeometry geometry = null, Material material = null) { throw new NotImplementedException(); }
            public override string type => "Points";
            public override bool isPoints => true;
            public override void raycast(Raycaster raycaster, List<Intersection> intersects) { throw new NotImplementedException(); }
            public new Points clone(bool recursive = true) => (Points)base.clone(recursive);
        }

        /// THREE.Line – Unity: MeshTopology.LineStrip (1 px vastag, mint a WebGL).
        public class Line : Object3D
        {
            public Line(BufferGeometry geometry = null, Material material = null) { throw new NotImplementedException(); }
            public override string type => "Line";
            public override bool isLine => true;
            public Line computeLineDistances() { throw new NotImplementedException(); }
            public override void raycast(Raycaster raycaster, List<Intersection> intersects) { throw new NotImplementedException(); }
        }

        /// THREE.LineSegments – MeshTopology.Lines.
        public class LineSegments : Line
        {
            public LineSegments(BufferGeometry geometry = null, Material material = null) : base(geometry, material) { throw new NotImplementedException(); }
            public override string type => "LineSegments";
            public override bool isLineSegments => true;
        }

        /// THREE.LineLoop.
        public class LineLoop : Line
        {
            public LineLoop(BufferGeometry geometry = null, Material material = null) : base(geometry, material) { throw new NotImplementedException(); }
            public override string type => "LineLoop";
        }

        /// THREE.Sprite – mindig a kamera felé néz (XR-ben szemenként), center (0.5, 0.5).
        public class Sprite : Object3D
        {
            public Sprite(Material material = null) { throw new NotImplementedException(); }
            public override string type => "Sprite";
            public override bool isSprite => true;
            public Vector2 center;
            public override void raycast(Raycaster raycaster, List<Intersection> intersects) { throw new NotImplementedException(); }
            public new Sprite clone(bool recursive = true) => (Sprite)base.clone(recursive);
        }

        // ================================================================== fények (Unity Light; a three.js fizikai egységei → URP-intenzitás a rétegben)
        /// Fényárnyék beállításai.
        public class LightShadow
        {
            public Camera camera;
            public Vector2 mapSize;
            public double bias, normalBias, radius = 1, blurSamples = 8;
            public bool autoUpdate = true, needsUpdate;
        }

        /// THREE.Light közös őse.
        public abstract class Light : Object3D
        {
            public Color color;
            public double intensity;
            public override bool isLight => true;
            public virtual void dispose() { throw new NotImplementedException(); }
        }

        /// THREE.PointLight(szín, intenzitás, távolság, lecsengés).
        public class PointLight : Light
        {
            public PointLight(object color = null, double intensity = 1, double distance = 0, double decay = 2) { throw new NotImplementedException(); }
            public override string type => "PointLight";
            public double distance, decay;
            public double power { get; set; }
            public LightShadow shadow;
        }

        /// THREE.DirectionalLight – a fény a position → target.position irányba mutat.
        public class DirectionalLight : Light
        {
            public DirectionalLight(object color = null, double intensity = 1) { throw new NotImplementedException(); }
            public override string type => "DirectionalLight";
            public Object3D target;
            public LightShadow shadow;
        }

        /// THREE.AmbientLight.
        public class AmbientLight : Light
        {
            public AmbientLight(object color = null, double intensity = 1) { throw new NotImplementedException(); }
        }

        /// THREE.HemisphereLight.
        public class HemisphereLight : Light
        {
            public Color groundColor;
            public HemisphereLight(object skyColor = null, object groundColor = null, double intensity = 1) { throw new NotImplementedException(); }
        }

        // ================================================================== kamerák
        /// THREE.Camera közös őse.
        public class Camera : Object3D
        {
            public Camera() { throw new NotImplementedException(); }
            public override bool isCamera => true;
            public readonly Matrix4 matrixWorldInverse;
            public readonly Matrix4 projectionMatrix;
            public readonly Matrix4 projectionMatrixInverse;
            public override Vector3 getWorldDirection(Vector3 target = null) { throw new NotImplementedException(); }
        }

        /// THREE.PerspectiveCamera (fov függőleges, fokban).
        public class PerspectiveCamera : Camera
        {
            public double fov, aspect, near, far, zoom = 1;
            public PerspectiveCamera(double fov = 50, double aspect = 1, double near = 0.1, double far = 2000) { throw new NotImplementedException(); }
            public void updateProjectionMatrix() { throw new NotImplementedException(); }
        }

        /// THREE.OrthographicCamera.
        public class OrthographicCamera : Camera
        {
            public double left, right, top, bottom, near, far, zoom = 1;
            public OrthographicCamera(double left = -1, double right = 1, double top = 1, double bottom = -1, double near = 0.1, double far = 2000) { throw new NotImplementedException(); }
            public void updateProjectionMatrix() { throw new NotImplementedException(); }
        }

        /// THREE.ArrayCamera – XR-ben a renderer.xr.getCamera(): két szem-kamera, a fő a fej közepe.
        public class ArrayCamera : PerspectiveCamera
        {
            public List<PerspectiveCamera> cameras;
            public ArrayCamera(List<PerspectiveCamera> cameras = null) { throw new NotImplementedException(); }
        }
    }

    /// A KOORDINÁTA-ÁTVÁLTÁS EGYETLEN HELYE: three.js (jobbsodrású, x kelet, y fel, z dél) ↔ Unity (balsodrású).
    /// Szabály: z tükrözése. Pozíció (x, y, z) → (x, y, −z); forgatás (x, y, z, w) → (−x, −y, z, w);
    /// mátrix: S·M·S (S = diag(1, 1, −1, 1)); háló: csúcs/normál z tükrözése és a háromszögek körüljárásának megfordítása.
    public static class Coord
    {
        public static UnityEngine.Vector3 ToUnityPos(THREE.Vector3 v) { throw new NotImplementedException(); }
        public static UnityEngine.Vector3 ToUnityPos(double x, double y, double z) { throw new NotImplementedException(); }
        public static UnityEngine.Vector3 ToUnityDir(THREE.Vector3 v) { throw new NotImplementedException(); }
        /// Skála: nem tükröződik (x, y, z marad).
        public static UnityEngine.Vector3 ToUnityScale(THREE.Vector3 s) { throw new NotImplementedException(); }
        public static UnityEngine.Quaternion ToUnityRot(THREE.Quaternion q) { throw new NotImplementedException(); }
        public static UnityEngine.Matrix4x4 ToUnityMatrix(THREE.Matrix4 m) { throw new NotImplementedException(); }
        /// Lineáris munkatérbeli szín (Unity Linear színtér, URP).
        public static UnityEngine.Color ToUnityColor(THREE.Color c, double alpha = 1) { throw new NotImplementedException(); }
        public static THREE.Vector3 FromUnityPos(UnityEngine.Vector3 v, THREE.Vector3 target = null) { throw new NotImplementedException(); }
        public static THREE.Vector3 FromUnityDir(UnityEngine.Vector3 v, THREE.Vector3 target = null) { throw new NotImplementedException(); }
        public static THREE.Quaternion FromUnityRot(UnityEngine.Quaternion q, THREE.Quaternion target = null) { throw new NotImplementedException(); }
        public static THREE.Matrix4 FromUnityMatrix(UnityEngine.Matrix4x4 m, THREE.Matrix4 target = null) { throw new NotImplementedException(); }
        /// BufferGeometry → UnityEngine.Mesh (z tükrözés, körüljárás-fordítás, groups → submesh, 32 bites index ha kell, drawRange).
        public static void ToUnityMesh(THREE.BufferGeometry g, UnityEngine.Mesh target) { throw new NotImplementedException(); }
    }

    /// A three.js-jelenetgráf tükrözése Unity GameObject-ekre (képkocka végén, a játék frissítései után).
    public static class SceneSync
    {
        /// A Unity-oldali gyökér (BR2Main állítja: az XR Origin „játéktér” Transformja alatt).
        public static UnityEngine.Transform worldRoot { get; set; }
        /// Egy objektum (és gyerekei) Unity-megfelelőjének létrehozása/frissítése.
        public static UnityEngine.GameObject Realize(THREE.Object3D o) { throw new NotImplementedException(); }
        /// Teljes szinkron: transzformok, láthatóság, anyag-/geometria-változások (needsUpdate), renderOrder.
        public static void Sync(THREE.Scene scene) { throw new NotImplementedException(); }
        /// A Unity-oldali objektum felszabadítása (eltávolított, eldobott ágaknál).
        public static void Release(THREE.Object3D o) { throw new NotImplementedException(); }
    }
}
```

```csharp
// FILE: Assets/BR2/Three/ThreeGeometry.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: three.js geometriák (r16x algoritmusai: azonos csúcssorrend, UV, normál, alapértékek).
// Minden szám-paraméter double (mint a JS-ben); a szegmensszámokat a geometria Math.floor-ral egészíti, ahogy a three.js.
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== attribútumok
        /// THREE.BufferAttribute. Az adat mindig float[]-ben él (az egész típusú indexek is – 2^24-ig pontos);
        /// az eredeti típust az itemType őrzi ("Float32", "Uint16", "Uint32", "Uint8").
        public class BufferAttribute
        {
            public float[] array;
            public int itemSize;
            public bool normalized;
            public int usage = StaticDrawUsage;
            public string itemType = "Float32";
            public string name = "";
            public int version;
            public bool isBufferAttribute => true;
            public virtual bool isInstancedBufferAttribute => false;
            public bool isInterleavedBufferAttribute => false;
            public BufferAttribute(float[] array, int itemSize, bool normalized = false) { throw new NotImplementedException(); }
            /// Uint16Array index / adat.
            public BufferAttribute(ushort[] array, int itemSize, bool normalized = false) { throw new NotImplementedException(); }
            /// Uint32Array index / adat.
            public BufferAttribute(uint[] array, int itemSize, bool normalized = false) { throw new NotImplementedException(); }
            public BufferAttribute(int[] array, int itemSize, bool normalized = false) { throw new NotImplementedException(); }
            /// Uint8Array (pl. normalizált szín).
            public BufferAttribute(byte[] array, int itemSize, bool normalized = false) { throw new NotImplementedException(); }
            /// Elemszám = array.Length / itemSize.
            public int count => throw new NotImplementedException();
            /// needsUpdate = true → a következő szinkronkor feltölti (version++).
            public bool needsUpdate { set { throw new NotImplementedException(); } }
            public BufferAttribute setUsage(int usage) { throw new NotImplementedException(); }
            public void addUpdateRange(int start, int count) { throw new NotImplementedException(); }
            public void clearUpdateRanges() { throw new NotImplementedException(); }
            public BufferAttribute copy(BufferAttribute src) { throw new NotImplementedException(); }
            public BufferAttribute copyAt(int index1, BufferAttribute attr, int index2) { throw new NotImplementedException(); }
            public BufferAttribute copyArray(IList<float> array) { throw new NotImplementedException(); }
            public BufferAttribute applyMatrix3(Matrix3 m) { throw new NotImplementedException(); }
            public BufferAttribute applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            public BufferAttribute applyNormalMatrix(Matrix3 m) { throw new NotImplementedException(); }
            public BufferAttribute transformDirection(Matrix4 m) { throw new NotImplementedException(); }
            /// set(tömb, eltolás).
            public BufferAttribute set(IList<double> value, int offset = 0) { throw new NotImplementedException(); }
            public BufferAttribute set(float[] value, int offset = 0) { throw new NotImplementedException(); }
            public double getComponent(int index, int component) { throw new NotImplementedException(); }
            public BufferAttribute setComponent(int index, int component, double value) { throw new NotImplementedException(); }
            public double getX(int index) { throw new NotImplementedException(); }
            public double getY(int index) { throw new NotImplementedException(); }
            public double getZ(int index) { throw new NotImplementedException(); }
            public double getW(int index) { throw new NotImplementedException(); }
            public BufferAttribute setX(int index, double x) { throw new NotImplementedException(); }
            public BufferAttribute setY(int index, double y) { throw new NotImplementedException(); }
            public BufferAttribute setZ(int index, double z) { throw new NotImplementedException(); }
            public BufferAttribute setW(int index, double w) { throw new NotImplementedException(); }
            public BufferAttribute setXY(int index, double x, double y) { throw new NotImplementedException(); }
            public BufferAttribute setXYZ(int index, double x, double y, double z) { throw new NotImplementedException(); }
            public BufferAttribute setXYZW(int index, double x, double y, double z, double w) { throw new NotImplementedException(); }
            public virtual BufferAttribute clone() { throw new NotImplementedException(); }
        }

        /// THREE.Float32BufferAttribute – listából, float[]-ből vagy elemszámból (nullákkal).
        public class Float32BufferAttribute : BufferAttribute
        {
            public Float32BufferAttribute(IList<double> array, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized) { throw new NotImplementedException(); }
            public Float32BufferAttribute(float[] array, int itemSize, bool normalized = false) : base(array, itemSize, normalized) { throw new NotImplementedException(); }
            /// new Float32BufferAttribute(n, itemSize) – n darab nulla.
            public Float32BufferAttribute(int length, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized) { throw new NotImplementedException(); }
        }

        /// THREE.Uint16BufferAttribute.
        public class Uint16BufferAttribute : BufferAttribute
        {
            public Uint16BufferAttribute(IList<int> array, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized) { throw new NotImplementedException(); }
        }

        /// THREE.Uint32BufferAttribute.
        public class Uint32BufferAttribute : BufferAttribute
        {
            public Uint32BufferAttribute(IList<int> array, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized) { throw new NotImplementedException(); }
        }

        /// THREE.InstancedBufferAttribute (példányonkénti adat; Unity: StructuredBuffer / példány-tulajdonság).
        public class InstancedBufferAttribute : BufferAttribute
        {
            public int meshPerAttribute;
            public InstancedBufferAttribute(float[] array, int itemSize, bool normalized = false, int meshPerAttribute = 1) : base(array, itemSize, normalized) { throw new NotImplementedException(); }
            public override bool isInstancedBufferAttribute => true;
        }

        /// geometry.attributes – név szerinti szótár; a gyakori nevek tulajdonságként is (hiányzó → null), JS: attributes.position.
        public sealed class AttributeMap : Dictionary<string, BufferAttribute>
        {
            public BufferAttribute position => throw new NotImplementedException();
            public BufferAttribute normal => throw new NotImplementedException();
            public BufferAttribute uv => throw new NotImplementedException();
            public BufferAttribute uv1 => throw new NotImplementedException();
            public BufferAttribute color => throw new NotImplementedException();
            public BufferAttribute tangent => throw new NotImplementedException();
            /// Hiányzó kulcsra null (JS undefined), nem kivétel.
            public BufferAttribute get(string name) { throw new NotImplementedException(); }
        }

        /// geometry.groups eleme.
        public sealed class GeometryGroup { public int start, count, materialIndex; }
        /// geometry.drawRange.
        public sealed class DrawRange { public int start; public int count = int.MaxValue; }

        // ================================================================== BufferGeometry
        /// THREE.BufferGeometry.
        public class BufferGeometry
        {
            public int id { get; }
            public string uuid { get; }
            public string name = "";
            public virtual string type => "BufferGeometry";
            public BufferAttribute index;
            public readonly AttributeMap attributes;
            public Dictionary<string, List<BufferAttribute>> morphAttributes;
            public bool morphTargetsRelative;
            public readonly List<GeometryGroup> groups;
            public Box3 boundingBox;
            public Sphere boundingSphere;
            public readonly DrawRange drawRange;
            public JsObj userData;
            /// A konstruktor paraméterei (pl. BoxGeometry: width, height, depth …), mint a three.js .parameters.
            public JsObj parameters;
            public bool isBufferGeometry => true;
            public virtual bool isInstancedBufferGeometry => false;
            public BufferGeometry() { throw new NotImplementedException(); }
            public BufferAttribute getIndex() { throw new NotImplementedException(); }
            /// setIndex(számlista | BufferAttribute). Törléshez: setIndex((THREE.BufferAttribute)null).
            public BufferGeometry setIndex(IList<int> index) { throw new NotImplementedException(); }
            public BufferGeometry setIndex(IList<double> index) { throw new NotImplementedException(); }
            public BufferGeometry setIndex(BufferAttribute index) { throw new NotImplementedException(); }
            /// getAttribute – hiányzó → null.
            public BufferAttribute getAttribute(string name) { throw new NotImplementedException(); }
            public BufferGeometry setAttribute(string name, BufferAttribute attribute) { throw new NotImplementedException(); }
            public BufferGeometry deleteAttribute(string name) { throw new NotImplementedException(); }
            public bool hasAttribute(string name) { throw new NotImplementedException(); }
            public void addGroup(int start, int count, int materialIndex = 0) { throw new NotImplementedException(); }
            public void clearGroups() { throw new NotImplementedException(); }
            public void setDrawRange(double start, double count) { throw new NotImplementedException(); }
            public BufferGeometry applyMatrix4(Matrix4 m) { throw new NotImplementedException(); }
            public BufferGeometry applyQuaternion(Quaternion q) { throw new NotImplementedException(); }
            public BufferGeometry rotateX(double angle) { throw new NotImplementedException(); }
            public BufferGeometry rotateY(double angle) { throw new NotImplementedException(); }
            public BufferGeometry rotateZ(double angle) { throw new NotImplementedException(); }
            public BufferGeometry translate(double x, double y, double z) { throw new NotImplementedException(); }
            public BufferGeometry scale(double x, double y, double z) { throw new NotImplementedException(); }
            public BufferGeometry lookAt(Vector3 v) { throw new NotImplementedException(); }
            public BufferGeometry center() { throw new NotImplementedException(); }
            public BufferGeometry setFromPoints(IList<Vector3> points) { throw new NotImplementedException(); }
            public BufferGeometry setFromPoints(IList<Vector2> points) { throw new NotImplementedException(); }
            public void computeBoundingBox() { throw new NotImplementedException(); }
            public void computeBoundingSphere() { throw new NotImplementedException(); }
            public void computeTangents() { throw new NotImplementedException(); }
            /// computeVertexNormals – a three.js algoritmusa (indexeltnél lapnormál-összeg csúcsonként, nem súlyozott szöggel).
            public void computeVertexNormals() { throw new NotImplementedException(); }
            public void normalizeNormals() { throw new NotImplementedException(); }
            /// toNonIndexed – indexeltből „szétszedett” háromszögek; nem indexeltre figyelmeztet és önmagát adja (mint a three.js).
            public BufferGeometry toNonIndexed() { throw new NotImplementedException(); }
            public virtual BufferGeometry clone() { throw new NotImplementedException(); }
            public virtual BufferGeometry copy(BufferGeometry source) { throw new NotImplementedException(); }
            /// dispose – a Unity-hálót felszabadítja.
            public void dispose() { throw new NotImplementedException(); }
            /// A Unity-oldali háló (Coord.ToUnityMesh tölti, verzióváltáskor újra).
            public UnityEngine.Mesh unityMesh { get; internal set; }
        }

        /// THREE.InstancedBufferGeometry – instanceCount példány; a példány-attribútumok InstancedBufferAttribute-ok.
        public class InstancedBufferGeometry : BufferGeometry
        {
            public int instanceCount = int.MaxValue;
            public InstancedBufferGeometry() { throw new NotImplementedException(); }
            public override bool isInstancedBufferGeometry => true;
            public override BufferGeometry copy(BufferGeometry source) { throw new NotImplementedException(); }
        }

        // ================================================================== alap geometriák (three.js alapértékekkel)
        public class BoxGeometry : BufferGeometry
        {
            public BoxGeometry(double width = 1, double height = 1, double depth = 1, double widthSegments = 1, double heightSegments = 1, double depthSegments = 1) { throw new NotImplementedException(); }
        }
        public class PlaneGeometry : BufferGeometry
        {
            public PlaneGeometry(double width = 1, double height = 1, double widthSegments = 1, double heightSegments = 1) { throw new NotImplementedException(); }
        }
        public class CircleGeometry : BufferGeometry
        {
            public CircleGeometry(double radius = 1, double segments = 32, double thetaStart = 0, double thetaLength = Math.PI * 2) { throw new NotImplementedException(); }
        }
        public class RingGeometry : BufferGeometry
        {
            public RingGeometry(double innerRadius = 0.5, double outerRadius = 1, double thetaSegments = 32, double phiSegments = 1, double thetaStart = 0, double thetaLength = Math.PI * 2) { throw new NotImplementedException(); }
        }
        public class CylinderGeometry : BufferGeometry
        {
            public CylinderGeometry(double radiusTop = 1, double radiusBottom = 1, double height = 1, double radialSegments = 32, double heightSegments = 1, bool openEnded = false, double thetaStart = 0, double thetaLength = Math.PI * 2) { throw new NotImplementedException(); }
        }
        public class ConeGeometry : CylinderGeometry
        {
            public ConeGeometry(double radius = 1, double height = 1, double radialSegments = 32, double heightSegments = 1, bool openEnded = false, double thetaStart = 0, double thetaLength = Math.PI * 2) { throw new NotImplementedException(); }
        }
        public class SphereGeometry : BufferGeometry
        {
            public SphereGeometry(double radius = 1, double widthSegments = 32, double heightSegments = 16, double phiStart = 0, double phiLength = Math.PI * 2, double thetaStart = 0, double thetaLength = Math.PI) { throw new NotImplementedException(); }
        }
        public class TorusGeometry : BufferGeometry
        {
            public TorusGeometry(double radius = 1, double tube = 0.4, double radialSegments = 12, double tubularSegments = 48, double arc = Math.PI * 2) { throw new NotImplementedException(); }
        }
        /// THREE.LatheGeometry(pontok, szegmensek, phiStart, phiLength).
        public class LatheGeometry : BufferGeometry
        {
            public LatheGeometry(IList<Vector2> points = null, double segments = 12, double phiStart = 0, double phiLength = Math.PI * 2) { throw new NotImplementedException(); }
        }
        /// THREE.CapsuleGeometry – r16x-változat (LatheGeometry alapú, paraméterek: radius, length, capSegments, radialSegments).
        public class CapsuleGeometry : LatheGeometry
        {
            public CapsuleGeometry(double radius = 1, double length = 1, double capSegments = 4, double radialSegments = 8) { throw new NotImplementedException(); }
        }
        /// THREE.PolyhedronGeometry (nem indexelt kimenet, a three.js felosztásával és UV-javításával).
        public class PolyhedronGeometry : BufferGeometry
        {
            public PolyhedronGeometry(IList<double> vertices = null, IList<int> indices = null, double radius = 1, double detail = 0) { throw new NotImplementedException(); }
        }
        public class IcosahedronGeometry : PolyhedronGeometry
        {
            public IcosahedronGeometry(double radius = 1, double detail = 0) { throw new NotImplementedException(); }
        }
        public class OctahedronGeometry : PolyhedronGeometry
        {
            public OctahedronGeometry(double radius = 1, double detail = 0) { throw new NotImplementedException(); }
        }
        public class DodecahedronGeometry : PolyhedronGeometry
        {
            public DodecahedronGeometry(double radius = 1, double detail = 0) { throw new NotImplementedException(); }
        }
        public class TetrahedronGeometry : PolyhedronGeometry
        {
            public TetrahedronGeometry(double radius = 1, double detail = 0) { throw new NotImplementedException(); }
        }
        /// THREE.ShapeGeometry(alakzat(ok), curveSegments).
        public class ShapeGeometry : BufferGeometry
        {
            public ShapeGeometry(Shape shape, double curveSegments = 12) { throw new NotImplementedException(); }
            public ShapeGeometry(IList<Shape> shapes, double curveSegments = 12) { throw new NotImplementedException(); }
        }
        /// ExtrudeGeometry beállításai (JS: { depth, bevelEnabled, … }); null = three.js alapérték.
        public sealed class ExtrudeOptions
        {
            /// alap 12
            public double? curveSegments;
            /// alap 1
            public double? steps;
            /// alap 1
            public double? depth;
            /// alap true
            public bool? bevelEnabled;
            /// alap 0.2
            public double? bevelThickness;
            /// alap bevelThickness − 0.1
            public double? bevelSize;
            /// alap 0
            public double? bevelOffset;
            /// alap 3
            public double? bevelSegments;
            public Curve3 extrudePath;
            /// Egyedi UV-generátor – BR2-TODO, ha a játék használja.
            public object UVGenerator;
        }
        /// THREE.ExtrudeGeometry (2 csoport: elő/hátlap és oldal, mint a three.js).
        public class ExtrudeGeometry : BufferGeometry
        {
            public ExtrudeGeometry(Shape shape, ExtrudeOptions options = null) { throw new NotImplementedException(); }
            public ExtrudeGeometry(IList<Shape> shapes, ExtrudeOptions options = null) { throw new NotImplementedException(); }
        }
        /// THREE.TubeGeometry(görbe, hosszmenti szegm., sugár, körmenti szegm., zárt).
        public class TubeGeometry : BufferGeometry
        {
            public TubeGeometry(Curve3 path = null, double tubularSegments = 64, double radius = 1, double radialSegments = 8, bool closed = false) { throw new NotImplementedException(); }
            public List<Vector3> tangents, normals, binormals;
        }
        /// THREE.EdgesGeometry(geometria, küszöbszög fokban) – vonalpárok.
        public class EdgesGeometry : BufferGeometry
        {
            public EdgesGeometry(BufferGeometry geometry = null, double thresholdAngle = 1) { throw new NotImplementedException(); }
        }
        /// THREE.WireframeGeometry.
        public class WireframeGeometry : BufferGeometry
        {
            public WireframeGeometry(BufferGeometry geometry = null) { throw new NotImplementedException(); }
        }

        // ================================================================== görbék
        /// Frenet-keretek (TubeGeometry, computeFrenetFrames).
        public sealed class FrenetFrames { public List<Vector3> tangents, normals, binormals; }

        /// 2D görbe közös őse (THREE.Curve Vector2-vel).
        public abstract class Curve2
        {
            public double arcLengthDivisions = 200;
            public bool needsUpdate;
            public abstract Vector2 getPoint(double t, Vector2 target = null);
            public virtual Vector2 getPointAt(double u, Vector2 target = null) { throw new NotImplementedException(); }
            public virtual List<Vector2> getPoints(double divisions = 5) { throw new NotImplementedException(); }
            public virtual List<Vector2> getSpacedPoints(double divisions = 5) { throw new NotImplementedException(); }
            public virtual double getLength() { throw new NotImplementedException(); }
            public virtual List<double> getLengths(double divisions = -1) { throw new NotImplementedException(); }
            public virtual void updateArcLengths() { throw new NotImplementedException(); }
            public double getUtoTmapping(double u, double distance = -1) { throw new NotImplementedException(); }
            public virtual Vector2 getTangent(double t, Vector2 target = null) { throw new NotImplementedException(); }
            public Vector2 getTangentAt(double u, Vector2 target = null) { throw new NotImplementedException(); }
        }

        /// 3D görbe közös őse (THREE.Curve Vector3-mal).
        public abstract class Curve3
        {
            public double arcLengthDivisions = 200;
            public bool needsUpdate;
            public abstract Vector3 getPoint(double t, Vector3 target = null);
            public virtual Vector3 getPointAt(double u, Vector3 target = null) { throw new NotImplementedException(); }
            public virtual List<Vector3> getPoints(double divisions = 5) { throw new NotImplementedException(); }
            public virtual List<Vector3> getSpacedPoints(double divisions = 5) { throw new NotImplementedException(); }
            public virtual double getLength() { throw new NotImplementedException(); }
            public virtual List<double> getLengths(double divisions = -1) { throw new NotImplementedException(); }
            public virtual void updateArcLengths() { throw new NotImplementedException(); }
            public double getUtoTmapping(double u, double distance = -1) { throw new NotImplementedException(); }
            public virtual Vector3 getTangent(double t, Vector3 target = null) { throw new NotImplementedException(); }
            public Vector3 getTangentAt(double u, Vector3 target = null) { throw new NotImplementedException(); }
            /// computeFrenetFrames(szegmensek, zárt) – a three.js algoritmusa (kezdő normál a legkisebb tangens-komponens szerint).
            public FrenetFrames computeFrenetFrames(double segments, bool closed) { throw new NotImplementedException(); }
        }

        public class LineCurve : Curve2
        {
            public Vector2 v1, v2;
            public LineCurve(Vector2 v1 = null, Vector2 v2 = null) { throw new NotImplementedException(); }
            public override Vector2 getPoint(double t, Vector2 target = null) { throw new NotImplementedException(); }
        }
        public class QuadraticBezierCurve : Curve2
        {
            public Vector2 v0, v1, v2;
            public QuadraticBezierCurve(Vector2 v0 = null, Vector2 v1 = null, Vector2 v2 = null) { throw new NotImplementedException(); }
            public override Vector2 getPoint(double t, Vector2 target = null) { throw new NotImplementedException(); }
        }
        public class CubicBezierCurve : Curve2
        {
            public Vector2 v0, v1, v2, v3;
            public CubicBezierCurve(Vector2 v0 = null, Vector2 v1 = null, Vector2 v2 = null, Vector2 v3 = null) { throw new NotImplementedException(); }
            public override Vector2 getPoint(double t, Vector2 target = null) { throw new NotImplementedException(); }
        }
        public class EllipseCurve : Curve2
        {
            public double aX, aY, xRadius, yRadius, aStartAngle, aEndAngle, aRotation;
            public bool aClockwise;
            public EllipseCurve(double aX = 0, double aY = 0, double xRadius = 1, double yRadius = 1, double aStartAngle = 0, double aEndAngle = Math.PI * 2, bool aClockwise = false, double aRotation = 0) { throw new NotImplementedException(); }
            public override Vector2 getPoint(double t, Vector2 target = null) { throw new NotImplementedException(); }
        }
        public class ArcCurve : EllipseCurve
        {
            public ArcCurve(double aX = 0, double aY = 0, double aRadius = 1, double aStartAngle = 0, double aEndAngle = Math.PI * 2, bool aClockwise = false) { throw new NotImplementedException(); }
        }
        /// THREE.SplineCurve (2D Catmull–Rom, a three.js képletével).
        public class SplineCurve : Curve2
        {
            public List<Vector2> points;
            public SplineCurve(IList<Vector2> points = null) { throw new NotImplementedException(); }
            public override Vector2 getPoint(double t, Vector2 target = null) { throw new NotImplementedException(); }
        }
        /// THREE.CatmullRomCurve3(pontok, zárt, "centripetal" | "chordal" | "catmullrom", feszesség).
        public class CatmullRomCurve3 : Curve3
        {
            public List<Vector3> points;
            public bool closed;
            public string curveType;
            public double tension;
            public CatmullRomCurve3(IList<Vector3> points = null, bool closed = false, string curveType = "centripetal", double tension = 0.5) { throw new NotImplementedException(); }
            public override Vector3 getPoint(double t, Vector3 target = null) { throw new NotImplementedException(); }
        }
        public class QuadraticBezierCurve3 : Curve3
        {
            public Vector3 v0, v1, v2;
            public QuadraticBezierCurve3(Vector3 v0 = null, Vector3 v1 = null, Vector3 v2 = null) { throw new NotImplementedException(); }
            public override Vector3 getPoint(double t, Vector3 target = null) { throw new NotImplementedException(); }
        }
        public class CubicBezierCurve3 : Curve3
        {
            public Vector3 v0, v1, v2, v3;
            public CubicBezierCurve3(Vector3 v0 = null, Vector3 v1 = null, Vector3 v2 = null, Vector3 v3 = null) { throw new NotImplementedException(); }
            public override Vector3 getPoint(double t, Vector3 target = null) { throw new NotImplementedException(); }
        }
        public class LineCurve3 : Curve3
        {
            public Vector3 v1, v2;
            public LineCurve3(Vector3 v1 = null, Vector3 v2 = null) { throw new NotImplementedException(); }
            public override Vector3 getPoint(double t, Vector3 target = null) { throw new NotImplementedException(); }
        }

        /// THREE.CurvePath (2D) – görbék láncolata.
        public class CurvePath2 : Curve2
        {
            public List<Curve2> curves;
            public bool autoClose;
            public CurvePath2() { throw new NotImplementedException(); }
            public void add(Curve2 curve) { throw new NotImplementedException(); }
            public CurvePath2 closePath() { throw new NotImplementedException(); }
            public List<double> getCurveLengths() { throw new NotImplementedException(); }
            public override Vector2 getPoint(double t, Vector2 target = null) { throw new NotImplementedException(); }
            /// getPoints – CurvePath-nál az alap felosztás 12 (three.js).
            public override List<Vector2> getPoints(double divisions = 12) { throw new NotImplementedException(); }
            public override List<Vector2> getSpacedPoints(double divisions = 40) { throw new NotImplementedException(); }
        }

        /// THREE.Path – rajzoló parancsok (moveTo/lineTo/…), a three.js szerint.
        public class Path : CurvePath2
        {
            public Vector2 currentPoint;
            public Path(IList<Vector2> points = null) { throw new NotImplementedException(); }
            public Path setFromPoints(IList<Vector2> points) { throw new NotImplementedException(); }
            public Path moveTo(double x, double y) { throw new NotImplementedException(); }
            public Path lineTo(double x, double y) { throw new NotImplementedException(); }
            public Path quadraticCurveTo(double aCPx, double aCPy, double aX, double aY) { throw new NotImplementedException(); }
            public Path bezierCurveTo(double aCP1x, double aCP1y, double aCP2x, double aCP2y, double aX, double aY) { throw new NotImplementedException(); }
            public Path splineThru(IList<Vector2> pts) { throw new NotImplementedException(); }
            /// arc – a currentPoint-hoz relatív középpont (three.js!).
            public Path arc(double aX, double aY, double aRadius, double aStartAngle, double aEndAngle, bool aClockwise = false) { throw new NotImplementedException(); }
            public Path absarc(double aX, double aY, double aRadius, double aStartAngle, double aEndAngle, bool aClockwise = false) { throw new NotImplementedException(); }
            public Path ellipse(double aX, double aY, double xRadius, double yRadius, double aStartAngle, double aEndAngle, bool aClockwise = false, double aRotation = 0) { throw new NotImplementedException(); }
            public Path absellipse(double aX, double aY, double xRadius, double yRadius, double aStartAngle, double aEndAngle, bool aClockwise = false, double aRotation = 0) { throw new NotImplementedException(); }
        }

        /// Shape.extractPoints eredménye.
        public sealed class ShapePoints { public List<Vector2> shape; public List<List<Vector2>> holes; }

        /// THREE.Shape – Path + lyukak.
        public class Shape : Path
        {
            public string uuid { get; }
            public List<Path> holes;
            public Shape(IList<Vector2> points = null) { throw new NotImplementedException(); }
            public List<List<Vector2>> getPointsHoles(double divisions) { throw new NotImplementedException(); }
            public ShapePoints extractPoints(double divisions) { throw new NotImplementedException(); }
        }

        /// THREE.ShapeUtils (a three.js Earcut-háromszögelésével, azonos háromszögsorrenddel).
        public static class ShapeUtils
        {
            public static double area(IList<Vector2> contour) { throw new NotImplementedException(); }
            public static bool isClockWise(IList<Vector2> pts) { throw new NotImplementedException(); }
            public static List<int[]> triangulateShape(IList<Vector2> contour, IList<List<Vector2>> holes) { throw new NotImplementedException(); }
        }

        /// THREE.BufferGeometryUtils (addons) – azonos szabályokkal és ugyanazokkal a console.error üzenetekkel.
        public static class BufferGeometryUtils
        {
            /// mergeGeometries(lista, csoportok) – hibánál console.error + null.
            public static BufferGeometry mergeGeometries(IList<BufferGeometry> geometries, bool useGroups = false) { throw new NotImplementedException(); }
            /// Régi név.
            public static BufferGeometry mergeBufferGeometries(IList<BufferGeometry> geometries, bool useGroups = false) { throw new NotImplementedException(); }
            public static BufferAttribute mergeAttributes(IList<BufferAttribute> attributes) { throw new NotImplementedException(); }
            public static BufferGeometry mergeVertices(BufferGeometry geometry, double tolerance = 1e-4) { throw new NotImplementedException(); }
            public static BufferGeometry toTrianglesDrawMode(BufferGeometry geometry, int drawMode) { throw new NotImplementedException(); }
            public static BufferGeometry mergeGroups(BufferGeometry geometry) { throw new NotImplementedException(); }
            public static BufferGeometry toCreasedNormals(BufferGeometry geometry, double creaseAngle = Math.PI / 3) { throw new NotImplementedException(); }
            public static BufferAttribute deepCloneAttribute(BufferAttribute attribute) { throw new NotImplementedException(); }
            public static double estimateBytesUsed(BufferGeometry geometry) { throw new NotImplementedException(); }
        }
    }
}
```

```csharp
// FILE: Assets/BR2/Three/ThreeMaterial.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: anyagok és textúrák.
// MeshStandard/Physical → URP Lit (smoothness = 1 − roughness), MeshBasic/Sprite/Points/Line → URP Unlit (saját változat vertexColors-szal),
// MeshLambert → URP Simple Lit, MeshMatcap → saját BR2/Matcap shader, ShaderMaterial → kézzel átírt BR2/... .shader (unityShader név).
// A JS dinamikus hozzáférése miatt minden anyagtulajdonság a Material ősben él (ahol az anyagtípus nem használja, hatástalan).
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        /// Anyag-paraméterek (JS objektum-literál: { color: "#fff", roughness: .8 }). null = nincs megadva.
        /// C#: new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#fff", roughness = .8 }).
        public sealed class MatParams
        {
            public Color color, emissive, sheenColor, specularColor, attenuationColor, specular;
            public double? emissiveIntensity, roughness, metalness, opacity, alphaTest, clearcoat, clearcoatRoughness, sheen, sheenRoughness,
                           transmission, thickness, ior, specularIntensity, envMapIntensity, aoMapIntensity, lightMapIntensity, bumpScale,
                           displacementScale, displacementBias, size, rotation, linewidth, polygonOffsetFactor, polygonOffsetUnits,
                           reflectivity, shininess, attenuationDistance, iridescence, dashSize, gapSize, scale;
            public Texture map, alphaMap, normalMap, roughnessMap, metalnessMap, emissiveMap, aoMap, bumpMap, lightMap, envMap, matcap,
                           specularMap, displacementMap, clearcoatMap, clearcoatNormalMap, sheenColorMap, transmissionMap, thicknessMap;
            public Vector2 normalScale, clearcoatNormalScale;
            public int? side, blending, depthPacking, shadowSide, normalMapType;
            public bool? transparent, depthWrite, depthTest, vertexColors, flatShading, wireframe, fog, toneMapped, sizeAttenuation,
                         polygonOffset, dithering, colorWrite, premultipliedAlpha, alphaToCoverage, lights, clipping, clipShadows, visible, forceSinglePass;
            public string name, vertexShader, fragmentShader;
            /// A Unity-oldali shader neve (ShaderMaterial / onBeforeCompile-os anyag kézzel átírt párja, pl. "BR2/05t/Water").
            public string unityShader;
            public Uniforms uniforms;
            public JsObj defines, extensions, userData;
            public List<Plane> clippingPlanes;
            /// Object.assign(cél, ...források) – a nem-null mezőket másolja, a célt adja vissza.
            public static MatParams assign(MatParams target, params MatParams[] sources) { throw new NotImplementedException(); }
            public MatParams clone() { throw new NotImplementedException(); }
        }

        /// Shader-uniform ({ value: … }). Érték: double, Vector2/3/4, Color, Matrix3/4, Texture, List<Vector4>, List<Vector2>, List<double>, bool.
        public sealed class Uniform
        {
            public object value;
            public Uniform(object value = null) { this.value = value; }
            /// Számértéknél: double-ként tárol (new Uniform(0) is double).
            public Uniform(double value) { this.value = value; }
            /// Típusos elérők (JS: U.uT.value += dt → U["uT"].f += dt).
            public double f { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
            public Vector2 v2 => throw new NotImplementedException();
            public Vector3 v3 => throw new NotImplementedException();
            public Vector4 v4 => throw new NotImplementedException();
            public Color c => throw new NotImplementedException();
            public Texture t => throw new NotImplementedException();
            public Matrix4 m4 => throw new NotImplementedException();
            public T Get<T>() { throw new NotImplementedException(); }
        }

        /// Uniform-szótár (JS: uniforms: { uT: { value: 0 } } → new THREE.Uniforms { ["uT"] = new THREE.Uniform(0) }).
        /// Hiányzó kulcs olvasása null (JS undefined). Képkockánként a réteg tölti át a Unity-anyagba (név szerint).
        public sealed class Uniforms : Dictionary<string, Uniform>
        {
            public new Uniform this[string key] { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        }

        /// onBeforeCompile paramétere (shader): uniforms, vertexShader, fragmentShader (GLSL-szöveg, csak a hűség kedvéért),
        /// defines. A tényleges látványt a Material.unityShader adja (a patch kézzel átírva HLSL-be). BR2-TODO: GLSL nem fut.
        public sealed class ShaderProgram
        {
            public string name;
            public Uniforms uniforms;
            public string vertexShader, fragmentShader;
            public JsObj defines;
        }

        /// THREE.Material – közös ős a három.js összes anyagtulajdonságával.
        public class Material
        {
            public int id { get; }
            public string uuid { get; }
            public string name = "";
            public virtual string type => "Material";
            public int side = FrontSide;
            public bool transparent;
            public double opacity = 1;
            public bool depthWrite = true, depthTest = true;
            public int blending = NormalBlending;
            public bool vertexColors;
            public double alphaTest;
            public bool visible = true;
            public bool fog = true;
            public bool toneMapped = true;
            public bool colorWrite = true;
            public bool flatShading;
            public bool wireframe;
            public bool polygonOffset;
            public double polygonOffsetFactor, polygonOffsetUnits;
            public bool dithering, premultipliedAlpha, alphaToCoverage, forceSinglePass;
            public int? shadowSide;
            /// Vágósíkok (pl. víz alatti tükör): Unity-ben a BR2 shaderek _ClipPlane tömbje. BR2-TODO: URP Lit-hez saját változat.
            public List<Plane> clippingPlanes;
            public bool clipShadows, clipIntersection;
            public JsObj userData;
            public int version;
            /// needsUpdate = true → a Unity-anyag újraépül (kulcsszavak, shader).
            public bool needsUpdate { set { throw new NotImplementedException(); } }
            /// onBeforeCompile(shader) – a réteg egyszer meghívja az első használatkor, hogy a játék a saját uniformjait regisztrálja.
            public Action<ShaderProgram> onBeforeCompile;
            public Func<string> customProgramCacheKey;
            /// A Unity-oldali shader neve, ha nem a beépített leképezés kell (ShaderMaterial / onBeforeCompile).
            public string unityShader;

            // ---- a különféle anyagtípusok tulajdonságai (JS dinamikus elérés)
            public Color color;
            public Color emissive;
            public double emissiveIntensity = 1;
            public double roughness = 1, metalness;
            public Texture map, alphaMap, normalMap, roughnessMap, metalnessMap, emissiveMap, aoMap, bumpMap, lightMap, envMap, matcap,
                           specularMap, displacementMap, clearcoatMap, clearcoatNormalMap, sheenColorMap, transmissionMap, thicknessMap;
            public Vector2 normalScale, clearcoatNormalScale;
            public int normalMapType;
            public double aoMapIntensity = 1, lightMapIntensity = 1, bumpScale = 1, displacementScale = 1, displacementBias, envMapIntensity = 1;
            public double clearcoat, clearcoatRoughness, sheen, sheenRoughness = 1, transmission, thickness, ior = 1.5,
                          specularIntensity = 1, attenuationDistance = double.PositiveInfinity, iridescence, reflectivity, shininess = 30;
            public Color sheenColor, specularColor, attenuationColor, specular;
            /// PointsMaterial: size, sizeAttenuation; SpriteMaterial: rotation, sizeAttenuation.
            public double size = 1;
            public bool sizeAttenuation = true;
            public double rotation;
            /// Line: linewidth (WebGL-ben is mindig 1), dashSize, gapSize, scale.
            public double linewidth = 1, dashSize = 3, gapSize = 1, scale = 1;
            public int depthPacking = BasicDepthPacking;
            /// ShaderMaterial.
            public Uniforms uniforms;
            public string vertexShader, fragmentShader;
            public JsObj defines, extensions;
            public bool lights;
            public bool clipping;

            public virtual bool isMaterial => true;
            public virtual bool isMeshBasicMaterial => false;
            public virtual bool isMeshStandardMaterial => false;
            public virtual bool isMeshPhysicalMaterial => false;
            public virtual bool isMeshLambertMaterial => false;
            public virtual bool isMeshPhongMaterial => false;
            public virtual bool isMeshMatcapMaterial => false;
            public virtual bool isMeshDepthMaterial => false;
            public virtual bool isSpriteMaterial => false;
            public virtual bool isPointsMaterial => false;
            public virtual bool isLineBasicMaterial => false;
            public virtual bool isLineDashedMaterial => false;
            public virtual bool isShaderMaterial => false;

            public Material() { throw new NotImplementedException(); }
            /// setValues(paraméterek) – a nem-null mezők beírása.
            public void setValues(MatParams p) { throw new NotImplementedException(); }
            public virtual Material clone() { throw new NotImplementedException(); }
            public virtual Material copy(Material source) { throw new NotImplementedException(); }
            public void dispose() { throw new NotImplementedException(); }
            /// A Unity-oldali anyag (első használatkor épül, needsUpdate/version szerint frissül).
            public UnityEngine.Material unityMaterial { get; internal set; }
        }

        public class MeshBasicMaterial : Material
        {
            public MeshBasicMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "MeshBasicMaterial";
            public override bool isMeshBasicMaterial => true;
        }
        public class MeshStandardMaterial : Material
        {
            public MeshStandardMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "MeshStandardMaterial";
            public override bool isMeshStandardMaterial => true;
        }
        /// MeshPhysicalMaterial – clearcoat/sheen/transmission: BR2-TODO – URP Lit-ben közelítve (clearcoat → saját BR2/Physical shader).
        public class MeshPhysicalMaterial : MeshStandardMaterial
        {
            public MeshPhysicalMaterial(MatParams p = null) : base(p) { throw new NotImplementedException(); }
            public override string type => "MeshPhysicalMaterial";
            public override bool isMeshPhysicalMaterial => true;
        }
        public class MeshLambertMaterial : Material
        {
            public MeshLambertMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "MeshLambertMaterial";
            public override bool isMeshLambertMaterial => true;
        }
        public class MeshPhongMaterial : Material
        {
            public MeshPhongMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "MeshPhongMaterial";
            public override bool isMeshPhongMaterial => true;
        }
        public class MeshMatcapMaterial : Material
        {
            public MeshMatcapMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "MeshMatcapMaterial";
            public override bool isMeshMatcapMaterial => true;
        }
        /// MeshDepthMaterial(depthPacking) – BR2-TODO: csak árnyék-/mélység-átadáshoz; Unity-ben a ShadowCaster pass.
        public class MeshDepthMaterial : Material
        {
            public MeshDepthMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "MeshDepthMaterial";
            public override bool isMeshDepthMaterial => true;
        }
        public class SpriteMaterial : Material
        {
            public SpriteMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "SpriteMaterial";
            public override bool isSpriteMaterial => true;
        }
        public class PointsMaterial : Material
        {
            public PointsMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "PointsMaterial";
            public override bool isPointsMaterial => true;
        }
        public class LineBasicMaterial : Material
        {
            public LineBasicMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "LineBasicMaterial";
            public override bool isLineBasicMaterial => true;
        }
        public class LineDashedMaterial : LineBasicMaterial
        {
            public LineDashedMaterial(MatParams p = null) : base(p) { throw new NotImplementedException(); }
            public override string type => "LineDashedMaterial";
            public override bool isLineDashedMaterial => true;
        }
        /// ShaderMaterial – a GLSL-szöveg megmarad, de a rajzolást a unityShader nevű, kézzel átírt URP shader végzi;
        /// a uniformokat név szerint adja át (double → SetFloat, Vector2/3/4 → SetVector, Color → SetColor (lineáris),
        /// Texture → SetTexture, List<Vector4> → SetVectorArray, Matrix4 → SetMatrix (Coord-dal átváltva), bool → 0/1).
        public class ShaderMaterial : Material
        {
            public ShaderMaterial(MatParams p = null) { throw new NotImplementedException(); }
            public override string type => "ShaderMaterial";
            public override bool isShaderMaterial => true;
        }
        public class RawShaderMaterial : ShaderMaterial
        {
            public RawShaderMaterial(MatParams p = null) : base(p) { throw new NotImplementedException(); }
            public override string type => "RawShaderMaterial";
        }

        // ================================================================== textúrák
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
            public Texture(object image = null) { throw new NotImplementedException(); }
            /// needsUpdate = true → újra feltölti a képet a Unity-textúrába (vászonnál újrarajzolás után kell).
            public bool needsUpdate { set { throw new NotImplementedException(); } }
            public void updateMatrix() { throw new NotImplementedException(); }
            public virtual Texture clone() { throw new NotImplementedException(); }
            public Texture copy(Texture source) { throw new NotImplementedException(); }
            public void dispose() { throw new NotImplementedException(); }
            /// A Unity-oldali textúra.
            public UnityEngine.Texture unityTexture { get; internal set; }
        }

        /// THREE.CanvasTexture(vászon) – a Canvas2D tartalmát tölti fel (needsUpdate a létrehozáskor true).
        public class CanvasTexture : Texture
        {
            public CanvasTexture(HtmlElement canvas) { throw new NotImplementedException(); }
            public override bool isCanvasTexture => true;
        }

        /// DataTexture.image ({ data, width, height }).
        public sealed class DataImage { public object data; public int width, height; }

        /// THREE.DataTexture(adat, szélesség, magasság, formátum, típus). Alapból Nearest szűrés, nincs mipmap, flipY = false (three.js).
        public class DataTexture : Texture
        {
            public DataTexture(byte[] data, int width, int height, int format = RGBAFormat, int type = UnsignedByteType) { throw new NotImplementedException(); }
            public DataTexture(float[] data, int width, int height, int format = RGBAFormat, int type = FloatType) { throw new NotImplementedException(); }
            public override bool isDataTexture => true;
        }

        /// THREE.TextureLoader – az URL a StreamingAssets/BR2/ alá (vagy Resources/BR2/) képződik; .webp → SkiaSharp dekódolás.
        public class TextureLoader
        {
            public string path = "";
            public TextureLoader() { throw new NotImplementedException(); }
            public TextureLoader setPath(string path) { throw new NotImplementedException(); }
            /// load(url, onLoad, onProgress, onError) – azonnal visszaadja az (még üres) textúrát, betöltés után onLoad(t).
            public Texture load(string url, Action<Texture> onLoad = null, Action<object> onProgress = null, Action<object> onError = null) { throw new NotImplementedException(); }
            public JsPromise<Texture> loadAsync(string url) { throw new NotImplementedException(); }
        }
    }
}
```

```csharp
// FILE: Assets/BR2/Three/Canvas2D.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: Canvas 2D (SkiaSharp fölött, MIT).
// A tagnevek a böngészőével azonosak (camelCase): g.fillStyle = "#8a6a4a"; g.fillRect(…); g.font = "900 120px Arial".
// A CSS-szín- és CSS-font-értelmező is itt van (a THREE.Color is ezt használja).
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    /// HTML <canvas> (document.createElement("canvas")). A width/height állítása törli a tartalmat, mint a böngészőben.
    public class HtmlCanvas : HtmlElement
    {
        public HtmlCanvas() : base("canvas") { throw new NotImplementedException(); }
        public override int width { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        public override int height { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        /// getContext("2d") – mindig ugyanazt a Canvas2D-t adja; más típusra null.
        public override Canvas2D getContext(string type, JsObj options = null) { throw new NotImplementedException(); }
        /// toDataURL – PNG base64 (BR2-TODO: csak mentéshez/hibakereséshez).
        public override string toDataURL(string type = "image/png", double quality = 0.92) { throw new NotImplementedException(); }
        /// A pixelek feltöltése egy Unity-textúrába (CanvasTexture.needsUpdate hívja).
        public void uploadTo(UnityEngine.Texture2D target, bool srgb) { throw new NotImplementedException(); }
    }

    /// CanvasRenderingContext2D.
    public sealed class Canvas2D
    {
        public HtmlCanvas canvas { get; }
        /// fillStyle – CSS-szín (string), CanvasGradient vagy CanvasPattern.
        public object fillStyle { get; set; }
        public object strokeStyle { get; set; }
        /// font – CSS rövidítés: "[style] [variant] [weight] size[/lh] family[, family…]".
        public string font { get; set; }
        public double lineWidth { get; set; }
        /// "butt" | "round" | "square".
        public string lineCap { get; set; }
        /// "miter" | "round" | "bevel".
        public string lineJoin { get; set; }
        public double miterLimit { get; set; }
        public double lineDashOffset { get; set; }
        /// "left" | "right" | "center" | "start" | "end".
        public string textAlign { get; set; }
        /// "alphabetic" | "top" | "middle" | "bottom" | "hanging" | "ideographic".
        public string textBaseline { get; set; }
        public string direction { get; set; }
        /// letterSpacing – pl. "2px".
        public string letterSpacing { get; set; }
        public string fontKerning { get; set; }
        public double globalAlpha { get; set; }
        /// globalCompositeOperation – támogatott: source-over, source-in, source-atop, destination-out, lighter, multiply, saturation (és a többi Skia-blendmód).
        public string globalCompositeOperation { get; set; }
        public double shadowBlur { get; set; }
        public string shadowColor { get; set; }
        public double shadowOffsetX { get; set; }
        public double shadowOffsetY { get; set; }
        /// filter – pl. "blur(4px)"; BR2-TODO: csak blur.
        public string filter { get; set; }
        public bool imageSmoothingEnabled { get; set; }
        public string imageSmoothingQuality { get; set; }

        public Canvas2D(HtmlCanvas canvas) { throw new NotImplementedException(); }

        // ---- állapot és transzformáció
        public void save() { throw new NotImplementedException(); }
        public void restore() { throw new NotImplementedException(); }
        public void translate(double x, double y) { throw new NotImplementedException(); }
        public void rotate(double angle) { throw new NotImplementedException(); }
        public void scale(double x, double y) { throw new NotImplementedException(); }
        public void transform(double a, double b, double c, double d, double e, double f) { throw new NotImplementedException(); }
        public void setTransform(double a, double b, double c, double d, double e, double f) { throw new NotImplementedException(); }
        public void setTransform(DOMMatrix m) { throw new NotImplementedException(); }
        public void resetTransform() { throw new NotImplementedException(); }
        public DOMMatrix getTransform() { throw new NotImplementedException(); }

        // ---- útvonal
        public void beginPath() { throw new NotImplementedException(); }
        public void closePath() { throw new NotImplementedException(); }
        public void moveTo(double x, double y) { throw new NotImplementedException(); }
        public void lineTo(double x, double y) { throw new NotImplementedException(); }
        public void quadraticCurveTo(double cpx, double cpy, double x, double y) { throw new NotImplementedException(); }
        public void bezierCurveTo(double cp1x, double cp1y, double cp2x, double cp2y, double x, double y) { throw new NotImplementedException(); }
        public void arc(double x, double y, double radius, double startAngle, double endAngle, bool counterclockwise = false) { throw new NotImplementedException(); }
        public void arcTo(double x1, double y1, double x2, double y2, double radius) { throw new NotImplementedException(); }
        public void ellipse(double x, double y, double radiusX, double radiusY, double rotation, double startAngle, double endAngle, bool counterclockwise = false) { throw new NotImplementedException(); }
        public void rect(double x, double y, double w, double h) { throw new NotImplementedException(); }
        /// roundRect(x, y, w, h, r) – egy sugár.
        public void roundRect(double x, double y, double w, double h, double radius) { throw new NotImplementedException(); }
        /// roundRect(x, y, w, h, [r1, r2, …]) – 1–4 sugár, CSS-sorrendben.
        public void roundRect(double x, double y, double w, double h, params double[] radii) { throw new NotImplementedException(); }
        /// fill("nonzero" | "evenodd").
        public void fill(string fillRule = "nonzero") { throw new NotImplementedException(); }
        public void stroke() { throw new NotImplementedException(); }
        public void clip(string fillRule = "nonzero") { throw new NotImplementedException(); }
        public bool isPointInPath(double x, double y, string fillRule = "nonzero") { throw new NotImplementedException(); }
        public void setLineDash(params double[] segments) { throw new NotImplementedException(); }
        public List<double> getLineDash() { throw new NotImplementedException(); }

        // ---- téglalapok
        public void fillRect(double x, double y, double w, double h) { throw new NotImplementedException(); }
        public void strokeRect(double x, double y, double w, double h) { throw new NotImplementedException(); }
        public void clearRect(double x, double y, double w, double h) { throw new NotImplementedException(); }

        // ---- szöveg (betűtípusok: Css.RegisterFont; az "Arial", "system-ui", "sans-serif" a beépített BR2-betűkre képződik)
        public void fillText(string text, double x, double y, double? maxWidth = null) { throw new NotImplementedException(); }
        public void strokeText(string text, double x, double y, double? maxWidth = null) { throw new NotImplementedException(); }
        public TextMetrics measureText(string text) { throw new NotImplementedException(); }

        // ---- színátmenet, minta
        public CanvasGradient createLinearGradient(double x0, double y0, double x1, double y1) { throw new NotImplementedException(); }
        public CanvasGradient createRadialGradient(double x0, double y0, double r0, double x1, double y1, double r1) { throw new NotImplementedException(); }
        public CanvasGradient createConicGradient(double startAngle, double x, double y) { throw new NotImplementedException(); }
        /// createPattern(kép, "repeat" | "repeat-x" | "repeat-y" | "no-repeat").
        public CanvasPattern createPattern(HtmlElement image, string repetition) { throw new NotImplementedException(); }

        // ---- képek, pixelek
        public void drawImage(HtmlElement image, double dx, double dy) { throw new NotImplementedException(); }
        public void drawImage(HtmlElement image, double dx, double dy, double dw, double dh) { throw new NotImplementedException(); }
        public void drawImage(HtmlElement image, double sx, double sy, double sw, double sh, double dx, double dy, double dw, double dh) { throw new NotImplementedException(); }
        public ImageData createImageData(double width, double height) { throw new NotImplementedException(); }
        public ImageData getImageData(double x, double y, double width, double height) { throw new NotImplementedException(); }
        public void putImageData(ImageData data, double dx, double dy) { throw new NotImplementedException(); }
    }

    /// CanvasGradient.
    public sealed class CanvasGradient
    {
        /// addColorStop(0..1, CSS-szín).
        public void addColorStop(double offset, string color) { throw new NotImplementedException(); }
    }

    /// CanvasPattern.
    public sealed class CanvasPattern
    {
        public void setTransform(DOMMatrix m) { throw new NotImplementedException(); }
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
        public ImageData(int width, int height) { throw new NotImplementedException(); }
        public ImageData(byte[] data, int width, int height) { throw new NotImplementedException(); }
    }

    /// DOMMatrix (2D rész: a, b, c, d, e, f).
    public sealed class DOMMatrix
    {
        public double a = 1, b, c, d = 1, e, f;
    }

    /// CSS-értelmezők (szín, betűtípus) és a betűregiszter.
    public static class Css
    {
        /// CSS-szín → sRGB 0..1 + alfa ("#rgb", "#rgba", "#rrggbb", "#rrggbbaa", "rgb()", "rgba()", "hsl()", "hsla()", névvel, "transparent").
        public static bool ParseColor(string css, out double r, out double g, out double b, out double a) { throw new NotImplementedException(); }
        /// CSS font rövidítés → stílus, vastagság (100–900), méret px-ben, családlista.
        public static bool ParseFont(string css, out string style, out int weight, out double sizePx, out List<string> families) { throw new NotImplementedException(); }
        /// Betűcsalád regisztrálása (TTF/OTF a StreamingAssets/BR2/fonts alól), vastagsággal és stílussal.
        public static void RegisterFont(string family, string fontFilePath, int weight = 400, string style = "normal") { throw new NotImplementedException(); }
        /// Tartalék-családok (pl. "system-ui", "sans-serif", "Arial" → regisztrált család).
        public static void MapFamily(string cssFamily, string registeredFamily) { throw new NotImplementedException(); }
    }
}
```

```csharp
// FILE: Assets/BR2/Three/WebAudio.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: WebAudio (T.ac()) saját szintetizátorral, Unity OnAudioFilterRead fölött.
// A csomópontgráf, a paraméter-időzítés (setValueAtTime/…Ramp…/setTargetAtTime) és a szűrők a WebAudio-specifikáció képleteit követik.
// Az idő (currentTime) az audioszál mintaszámlálójából jön, másodpercben, mint a böngészőben.
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    /// AudioContext.
    public class AudioContext
    {
        public AudioContext(JsObj options = null) { throw new NotImplementedException(); }
        /// Másodperc a kontextus indulása óta (audioidő).
        public double currentTime => throw new NotImplementedException();
        public double sampleRate => throw new NotImplementedException();
        /// "suspended" | "running" | "closed".
        public string state => throw new NotImplementedException();
        public AudioDestinationNode destination { get; }
        public double baseLatency => throw new NotImplementedException();
        public Action onstatechange;
        public GainNode createGain() { throw new NotImplementedException(); }
        public OscillatorNode createOscillator() { throw new NotImplementedException(); }
        public BiquadFilterNode createBiquadFilter() { throw new NotImplementedException(); }
        public AudioBufferSourceNode createBufferSource() { throw new NotImplementedException(); }
        public ConstantSourceNode createConstantSource() { throw new NotImplementedException(); }
        public StereoPannerNode createStereoPanner() { throw new NotImplementedException(); }
        public DynamicsCompressorNode createDynamicsCompressor() { throw new NotImplementedException(); }
        public DelayNode createDelay(double maxDelayTime = 1) { throw new NotImplementedException(); }
        public WaveShaperNode createWaveShaper() { throw new NotImplementedException(); }
        public ConvolverNode createConvolver() { throw new NotImplementedException(); }
        /// createBuffer(csatornák, hossz mintában, mintavétel) – a JS-számok miatt double paraméterek (egészre vágva).
        public AudioBuffer createBuffer(double numberOfChannels, double length, double sampleRate) { throw new NotImplementedException(); }
        public PeriodicWave createPeriodicWave(float[] real, float[] imag, JsObj constraints = null) { throw new NotImplementedException(); }
        public JsPromise<object> resume() { throw new NotImplementedException(); }
        public JsPromise<object> suspend() { throw new NotImplementedException(); }
        public JsPromise<object> close() { throw new NotImplementedException(); }
    }

    /// AudioNode közös ős.
    public abstract class AudioNode
    {
        public AudioContext context { get; }
        public int numberOfInputs => throw new NotImplementedException();
        public int numberOfOutputs => throw new NotImplementedException();
        public int channelCount { get; set; }
        /// connect(cél) – a célt adja vissza (láncolható, mint a JS).
        public AudioNode connect(AudioNode destination, int output = 0, int input = 0) { throw new NotImplementedException(); }
        /// connect(paraméter) – hangfrekvenciás moduláció.
        public void connect(AudioParam destination, int output = 0) { throw new NotImplementedException(); }
        public void disconnect() { throw new NotImplementedException(); }
        public void disconnect(AudioNode destination) { throw new NotImplementedException(); }
        public void disconnect(AudioParam destination) { throw new NotImplementedException(); }
    }

    /// AudioParam – időzített automatizálás a specifikáció szerint (a-rate / k-rate).
    public sealed class AudioParam
    {
        /// value – írása = setValueAtTime(v, currentTime) a böngésző mai viselkedése szerint.
        public double value { get; set; }
        public double defaultValue { get; }
        public double minValue { get; }
        public double maxValue { get; }
        /// "a-rate" | "k-rate".
        public string automationRate { get; set; }
        public AudioParam setValueAtTime(double value, double startTime) { throw new NotImplementedException(); }
        public AudioParam linearRampToValueAtTime(double value, double endTime) { throw new NotImplementedException(); }
        /// exponentialRampToValueAtTime – 0 célértékre kivételt dob (RangeError), mint a böngésző.
        public AudioParam exponentialRampToValueAtTime(double value, double endTime) { throw new NotImplementedException(); }
        public AudioParam setTargetAtTime(double target, double startTime, double timeConstant) { throw new NotImplementedException(); }
        public AudioParam setValueCurveAtTime(float[] values, double startTime, double duration) { throw new NotImplementedException(); }
        public AudioParam setValueCurveAtTime(IList<double> values, double startTime, double duration) { throw new NotImplementedException(); }
        public AudioParam cancelScheduledValues(double cancelTime) { throw new NotImplementedException(); }
        public AudioParam cancelAndHoldAtTime(double cancelTime) { throw new NotImplementedException(); }
    }

    /// A végső kimenet (→ WebAudioOutput).
    public sealed class AudioDestinationNode : AudioNode
    {
        public int maxChannelCount => throw new NotImplementedException();
    }

    /// Ütemezett forrás (start/stop/onended).
    public abstract class AudioScheduledSourceNode : AudioNode
    {
        public Action onended;
        public void start(double when = 0) { throw new NotImplementedException(); }
        public void stop(double when = 0) { throw new NotImplementedException(); }
    }

    public sealed class GainNode : AudioNode
    {
        public AudioParam gain { get; }
    }

    /// OscillatorNode – type: "sine" | "square" | "sawtooth" | "triangle" | "custom" (sávkorlátozott hullámformák, mint a böngésző).
    public sealed class OscillatorNode : AudioScheduledSourceNode
    {
        public string type { get; set; }
        public AudioParam frequency { get; }
        public AudioParam detune { get; }
        public void setPeriodicWave(PeriodicWave wave) { throw new NotImplementedException(); }
    }

    /// BiquadFilterNode – type: "lowpass" | "highpass" | "bandpass" | "lowshelf" | "highshelf" | "peaking" | "notch" | "allpass" (Audio EQ Cookbook, a specifikáció szerint).
    public sealed class BiquadFilterNode : AudioNode
    {
        public string type { get; set; }
        public AudioParam frequency { get; }
        public AudioParam detune { get; }
        public AudioParam Q { get; }
        public AudioParam gain { get; }
        public void getFrequencyResponse(float[] frequencyHz, float[] magResponse, float[] phaseResponse) { throw new NotImplementedException(); }
    }

    /// AudioBufferSourceNode – buffer lejátszása (loop, playbackRate).
    public sealed class AudioBufferSourceNode : AudioScheduledSourceNode
    {
        public AudioBuffer buffer { get; set; }
        public bool loop { get; set; }
        public double loopStart { get; set; }
        public double loopEnd { get; set; }
        public AudioParam playbackRate { get; }
        public AudioParam detune { get; }
        /// start(mikor, eltolás, hossz).
        public void start(double when, double offset, double? duration = null) { throw new NotImplementedException(); }
    }

    public sealed class ConstantSourceNode : AudioScheduledSourceNode
    {
        public AudioParam offset { get; }
    }

    /// StereoPannerNode – egyenletes teljesítményű pásztázás (specifikáció szerint).
    public sealed class StereoPannerNode : AudioNode
    {
        public AudioParam pan { get; }
    }

    public sealed class DynamicsCompressorNode : AudioNode
    {
        public AudioParam threshold { get; }
        public AudioParam knee { get; }
        public AudioParam ratio { get; }
        public AudioParam attack { get; }
        public AudioParam release { get; }
        public double reduction => throw new NotImplementedException();
    }

    public sealed class DelayNode : AudioNode
    {
        public AudioParam delayTime { get; }
    }

    /// WaveShaperNode – oversample: "none" | "2x" | "4x".
    public sealed class WaveShaperNode : AudioNode
    {
        public float[] curve { get; set; }
        public string oversample { get; set; }
    }

    /// ConvolverNode – BR2-TODO: ha a játék nem használja, csonk.
    public sealed class ConvolverNode : AudioNode
    {
        public AudioBuffer buffer { get; set; }
        public bool normalize { get; set; }
    }

    /// PeriodicWave.
    public sealed class PeriodicWave { }

    /// AudioBuffer – csatornánként float[] minták.
    public sealed class AudioBuffer
    {
        public AudioBuffer(double numberOfChannels, double length, double sampleRate) { throw new NotImplementedException(); }
        public double sampleRate { get; }
        public int length { get; }
        public double duration { get; }
        public int numberOfChannels { get; }
        public float[] getChannelData(int channel) { throw new NotImplementedException(); }
        public void copyToChannel(float[] source, int channel, int startInChannel = 0) { throw new NotImplementedException(); }
        public void copyFromChannel(float[] destination, int channel, int startInChannel = 0) { throw new NotImplementedException(); }
    }

    /// Unity-híd: egy AudioSource-os GameObject-en ül, OnAudioFilterRead-ben számolja ki a gráfot (audioszál!).
    public sealed class WebAudioOutput : UnityEngine.MonoBehaviour
    {
        /// A kiszolgált kontextus.
        public AudioContext context;
        void OnAudioFilterRead(float[] data, int channels) { throw new NotImplementedException(); }
    }
}
```

```csharp

```csharp
// FILE: Assets/BR2/Three/Tour.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: a séta-motor (T = window.ZephyrTour) és az XR-bemenet (XRP).
// A WebXR-felület (XRSession, XRFrame, XRInputSource, XRHand, pose) itt Unity OpenXR + XR Hands fölött utánozva,
// hogy a séta-motor xrTick/xrSelect/xrPalm logikája és a userData.xr szerződés sorról sorra megmaradjon.
// Koordináták: minden pose three.js-koordinátában (jobbsodrású) érkezik – az átváltást a Coord végzi.
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    // ====================================================================== renderer (A-Frame sceneEl.renderer)
    public static partial class THREE
    {
        /// A rajzoló közös őse (Object3D.onBeforeRender paramétere).
        public class Renderer
        {
            /// renderer.xr – a WebXR-kezelő.
            public WebXRManager xr { get; }
            /// renderer.domElement – a fő vászon (csonk).
            public HtmlElement domElement { get; }
            public int toneMapping = NoToneMapping;
            public double toneMappingExposure = 1;
            public string outputColorSpace = SRGBColorSpace;
            public bool localClippingEnabled;
            /// renderer.shadowMap ({ enabled, type, autoUpdate, needsUpdate }).
            public JsObj shadowMap;
            /// renderer.info ({ render: { calls, triangles }, memory: { geometries, textures } }).
            public JsObj info;
            public Renderer() { throw new NotImplementedException(); }
            public double getPixelRatio() { throw new NotImplementedException(); }
            public void setPixelRatio(double r) { throw new NotImplementedException(); }
            public Vector2 getSize(Vector2 target) { throw new NotImplementedException(); }
            public void setClearColor(object color, double alpha = 1) { throw new NotImplementedException(); }
            /// compile(scene, camera) – a Unity-anyagok előzetes felépítése (shader-bemelegítés).
            public void compile(Object3D scene, Camera camera) { throw new NotImplementedException(); }
            /// BR2-TODO: a three.js közvetlen render() hívása nincs (Unity rajzol); csonk.
            public void render(Object3D scene, Camera camera) { throw new NotImplementedException(); }
        }

        /// THREE.WebGLRenderer – Unity-ben a BR2Main által kezelt rajzolás burka.
        public class WebGLRenderer : Renderer
        {
            public WebGLRenderer(JsObj parameters = null) { throw new NotImplementedException(); }
        }
    }

    /// renderer.xr (WebXRManager) – OpenXR-munkamenet.
    public sealed class WebXRManager
    {
        public bool enabled { get; set; }
        /// isPresenting – VR-ben vagyunk-e.
        public bool isPresenting => throw new NotImplementedException();
        /// getSession() – nincs VR: null.
        public XRSession getSession() { throw new NotImplementedException(); }
        /// getFrame() – az aktuális képkocka (csak VR-ben, egyébként null).
        public XRFrame getFrame() { throw new NotImplementedException(); }
        /// getReferenceSpace() – a „local-floor” tér.
        public XRReferenceSpace getReferenceSpace() { throw new NotImplementedException(); }
        /// getCamera() – két szem-kamerás ArrayCamera (fej közepe a fő).
        public THREE.ArrayCamera getCamera() { throw new NotImplementedException(); }
        public void setFoveation(double v) { throw new NotImplementedException(); }
        public double getFoveation() { throw new NotImplementedException(); }
        public void setFramebufferScaleFactor(double v) { throw new NotImplementedException(); }
        public void addEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
        public void removeEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
    }

    // ====================================================================== WebXR-utánzat (OpenXR + XR Hands)
    /// DOMPointReadOnly (pose.transform.position / orientation).
    public sealed class XRPoint
    {
        public double x, y, z, w = 1;
        public XRPoint() { }
        public XRPoint(double x, double y, double z, double w = 1) { this.x = x; this.y = y; this.z = z; this.w = w; }
    }

    /// XRRigidTransform – three.js-koordinátában; matrix oszlopfolytonos (Matrix4.fromArray-hoz).
    public sealed class XRRigidTransform
    {
        public XRPoint position { get; }
        public XRPoint orientation { get; }
        public float[] matrix { get; }
        public XRRigidTransform inverse => throw new NotImplementedException();
    }

    /// XRPose / XRJointPose.
    public class XRPose
    {
        public XRRigidTransform transform { get; }
        public bool emulatedPosition { get; }
    }
    public sealed class XRJointPose : XRPose
    {
        public double radius { get; }
    }

    /// XRSpace (targetRaySpace, gripSpace, ízület).
    public class XRSpace { }
    public sealed class XRReferenceSpace : XRSpace { }

    /// XRJointSpace – a kéz egy ízülete (WebXR-név: "wrist", "index-finger-tip" …; XR Hands XRHandJointID-re képezve).
    public sealed class XRJointSpace : XRSpace
    {
        public string jointName { get; }
    }

    /// XRHand – src.hand.get("index-finger-tip"); nem követett kéznél / ismeretlen névre null.
    public sealed class XRHand
    {
        public int size => throw new NotImplementedException();
        public XRJointSpace get(string jointName) { throw new NotImplementedException(); }
        public IEnumerable<string> keys() { throw new NotImplementedException(); }
    }

    /// GamepadButton.
    public sealed class GamepadButton
    {
        public bool pressed, touched;
        public double value;
    }

    /// GamepadHapticActuator – pulse(erő 0..1, ms) → OpenXR haptikus impulzus.
    public sealed class GamepadHapticActuator
    {
        public JsPromise<bool> pulse(double value, double durationMs) { throw new NotImplementedException(); }
    }

    /// Gamepad – a WebXR „xr-standard” kiosztás: buttons[0] ravasz, [1] markolat, [3] kar-nyomás, [4] A/X, [5] B/Y; axes[2], axes[3] a kar.
    public sealed class Gamepad
    {
        public List<GamepadButton> buttons { get; }
        public List<double> axes { get; }
        public List<GamepadHapticActuator> hapticActuators { get; }
        public string mapping => "xr-standard";
        public bool connected { get; }
    }

    /// XRInputSource.
    public sealed class XRInputSource
    {
        /// "left" | "right" | "none".
        public string handedness { get; }
        /// "tracked-pointer" | "gaze" | "screen".
        public string targetRayMode { get; }
        public XRSpace targetRaySpace { get; }
        /// Kézkövetésnél null.
        public XRSpace gripSpace { get; }
        /// Kontrollernél null.
        public XRHand hand { get; }
        /// Kézkövetésnél is van (a csippentés a buttons[0]), de haptika nélkül.
        public Gamepad gamepad { get; }
        public List<string> profiles { get; }
    }

    /// XRFrame.
    public sealed class XRFrame
    {
        public XRSession session { get; }
        /// getPose(tér, alaptér) – nem követett forrásra null.
        public XRPose getPose(XRSpace space, XRSpace baseSpace) { throw new NotImplementedException(); }
        /// getJointPose(ízület, alaptér) – nem követett ízületre null.
        public XRJointPose getJointPose(XRJointSpace joint, XRSpace baseSpace) { throw new NotImplementedException(); }
        public XRPose getViewerPose(XRReferenceSpace space) { throw new NotImplementedException(); }
    }

    /// XRInputSourceEvent ("selectstart" / "selectend" / "select" / "squeezestart" …).
    public sealed class XRInputSourceEvent
    {
        public string type;
        public XRInputSource inputSource;
        public XRFrame frame;
    }

    /// XRSession.
    public sealed class XRSession
    {
        public List<XRInputSource> inputSources { get; }
        /// "visible" | "visible-blurred" | "hidden".
        public string visibilityState { get; }
        public double? frameRate { get; }
        public float[] supportedFrameRates { get; }
        public JsPromise<object> updateTargetFrameRate(double rate) { throw new NotImplementedException(); }
        public void addEventListener(string type, Action<XRInputSourceEvent> listener) { throw new NotImplementedException(); }
        public void removeEventListener(string type, Action<XRInputSourceEvent> listener) { throw new NotImplementedException(); }
        public JsPromise<object> end() { throw new NotImplementedException(); }
    }

    // ====================================================================== az interakciós szerződés (userData.xr)
    /// userData["xr"] = new XrHandler { hover = …, click = … } – a séta-motor pontosan így hívja:
    ///   hover(true, hit, key) / hover(false, null, key); move(hit, key); down(hit, S0, key); drag(S0, key); up(S0, key); click(hit, S0, key).
    /// key: "left" | "right" | "none". A null mezőt a motor kihagyja (JS: if (h.click) …).
    public sealed class XrHandler
    {
        public Action<bool, THREE.Intersection, string> hover;
        public Action<THREE.Intersection, string> move;
        public Action<THREE.Intersection, XrSource, string> down;
        public Action<XrSource, string> drag;
        public Action<XrSource, string> up;
        public Action<THREE.Intersection, XrSource, string> click;
    }

    /// A kéz ízületi pontjai (S0.jp) – világtérben; c és w csak kitalált (teszt-) pózban.
    public sealed class XrJoints
    {
        /// thumb-tip, index-finger-phalanx-proximal, index-finger-phalanx-intermediate, index-finger-tip,
        /// middle-finger-tip, ring-finger-tip, pinky-finger-tip, middle-finger-phalanx-proximal.
        public THREE.Vector3 tt, ip, ii, it, mt, rt, pt, mp;
        /// Teszt-póz: tenyérközép és csukló felülírása.
        public THREE.Vector3 c, w;
    }

    /// XRP.src[key] (S0) – egy kéz/kontroller képkockánkénti állapota (világtérben, a rig alatt).
    public sealed class XrSource
    {
        public XRInputSource src;
        /// A sugár kezdőpontja és iránya.
        public THREE.Vector3 o, d;
        /// Kézkövetés-e (nem kontroller).
        public bool hand;
        /// A kéz helye a játéktérben (a rig forgatásától független) – a „csippentve forgatáshoz”.
        public XRPoint lo;
        /// A markolat világmátrixa (kontrollernél), különben null.
        public THREE.Matrix4 grip;
        // ---- xrPalm
        public bool palmUp;
        public THREE.Vector3 palmC, palmN, wristJ, handDir, tip;
        public double palmScore;
        public XrJoints jp;
        public double faceScore;
        public int faceSide;
        // ---- kézi mozgás (xrLoco)
        public bool fist;
        /// A játék/motor saját képkockánkénti mezői (JS-ben dinamikusan ráírt kulcsok).
        public JsObj extra = new JsObj();
    }

    /// xrResolve eredménye: "obj" (saját 3D-s kezelő) vagy "el" (A-Frame .hotspot entitás).
    public sealed class XrTarget
    {
        public string kind;
        public THREE.Object3D o;
        public AEntity el;
        public XrHandler h;
        public THREE.Intersection hit;
    }

    /// XRP.ray[key] – a sugár megjelenítése (g: vonal-csoport, cur: kurzor, halo: kurzor körüli gyűrű).
    public sealed class XrRay
    {
        public THREE.Object3D g, cur, halo;
    }

    /// XRP.stick[key] – a kar állapota (kontroller).
    public sealed class XrStick
    {
        public double x, y;
        public bool turned;
        public JsObj extra = new JsObj();
    }

    /// XRP.spin[key] – „üres helyre csippentve forgatás” állapota.
    public sealed class XrSpin
    {
        public double x0, yaw0;
        public JsObj extra = new JsObj();
    }

    /// XRP.wristP – a csuklómenü panelje (m: a háló).
    public sealed class XrWristPanel
    {
        public THREE.Object3D m;
        public JsObj extra = new JsObj();
    }

    /// Az XR-bemenet állapota (JS: const XRP = { on, session, src, ray, hov, press, drag, extra, … }).
    public sealed class XRP
    {
        public bool on;
        public XRSession session;
        public Action<XRInputSourceEvent> onSS, onSE;
        public readonly Dictionary<string, XrSource> src = new Dictionary<string, XrSource>();
        public readonly Dictionary<string, XrRay> ray = new Dictionary<string, XrRay>();
        public readonly Dictionary<string, XrTarget> hov = new Dictionary<string, XrTarget>();
        public readonly Dictionary<string, XrTarget> press = new Dictionary<string, XrTarget>();
        public readonly Dictionary<string, XrTarget> drag = new Dictionary<string, XrTarget>();
        /// A játék saját célozható objektumai (T.xr.extra.add(m) / delete(m)).
        public readonly HashSet<THREE.Object3D> extra = new HashSet<THREE.Object3D>();
        public readonly Dictionary<string, List<bool>> btnPrev = new Dictionary<string, List<bool>>();
        public THREE.Object3D wrist;
        public XrWristPanel wristP;
        public THREE.Vector2 panelUV;
        public readonly Dictionary<string, XrSpin> spin = new Dictionary<string, XrSpin>();
        public readonly Dictionary<string, XrStick> stick = new Dictionary<string, XrStick>();
        public THREE.Object3D bar;
        /// Csippentés-állapot kezenként (a világ-modul két kezes nagyításához). xrStop után üres.
        public Dictionary<string, bool> pinch = new Dictionary<string, bool>();
        /// Tesztekhez: kitalált kézpóz kezenként (az emulátor nem tud öklöt).
        public Dictionary<string, Func<XrJoints>> fakeJ;
        /// Egyszeri hibajelzők (bxErr, akErr, lerr).
        public int bxErr, akErr, lerr;
        /// xrPulse(src, erő, ms) – haptika, hibát elnyel.
        public void pulse(XRInputSource src, double v, double ms) { throw new NotImplementedException(); }
        /// Kulccsal ("left"/"right").
        public void pulse(string key, double v, double ms) { throw new NotImplementedException(); }
    }

    // ====================================================================== A-Frame-utánzat (sceneEl, rig, cam, sky …)
    /// classList (DOMTokenList).
    public sealed class DOMTokenList
    {
        public void add(params string[] tokens) { throw new NotImplementedException(); }
        public void remove(params string[] tokens) { throw new NotImplementedException(); }
        public bool contains(string token) { throw new NotImplementedException(); }
        public bool toggle(string token, bool? force = null) { throw new NotImplementedException(); }
    }

    /// A-Frame entitás (a-entity / a-scene / a-camera) – object3D-vel és komponensekkel.
    public class AEntity
    {
        public string id = "";
        public THREE.Object3D object3D { get; }
        /// components["look-controls"] stb. – komponensenként JsObj (pl. cam.components["look-controls"]["yawObject"]).
        public readonly Dictionary<string, JsObj> components = new Dictionary<string, JsObj>();
        public readonly DOMTokenList classList = new DOMTokenList();
        public bool isPlaying { get; }
        public AEntity(THREE.Object3D object3D = null) { throw new NotImplementedException(); }
        public void setAttribute(string name, object value) { throw new NotImplementedException(); }
        public void setAttribute(string name, string property, object value) { throw new NotImplementedException(); }
        public object getAttribute(string name) { throw new NotImplementedException(); }
        public void removeAttribute(string name) { throw new NotImplementedException(); }
        /// emit("mouseenter" | "mouseleave" | "click", részletek).
        public void emit(string name, JsObj detail = null) { throw new NotImplementedException(); }
        public void addEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
        public void removeEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
        /// Az Object3D → entitás hozzárendelés (JS: o.el). Nincs entitás → null.
        public static AEntity elOf(THREE.Object3D o) { throw new NotImplementedException(); }
    }

    /// a-scene (T.sceneEl): renderer, object3D (a THREE.Scene), camera, canvas.
    public sealed class AScene : AEntity
    {
        public THREE.Renderer renderer { get; }
        public THREE.Scene scene => throw new NotImplementedException();
        /// Az aktív kamera (VR-ben az XR-kamera fő példánya).
        public THREE.Camera camera { get; }
        public HtmlElement canvas { get; }
        public bool isMobile { get; }
        public JsPromise<object> enterVR() { throw new NotImplementedException(); }
        public JsPromise<object> exitVR() { throw new NotImplementedException(); }
        public bool @is(string state) { throw new NotImplementedException(); }
    }

    /// T.vrPanel – a séta-motor VR-panele.
    public sealed class VrPanel
    {
        /// turn(irány) – a panel elforgatása a nézet felé.
        public void turn(double dir = 0) { throw new NotImplementedException(); }
        public THREE.Object3D obj;
        public bool open;
    }

    /// window.ZephyrWorld (a világ-modul állapota).
    public sealed class ZephyrWorldState
    {
        public bool active;
        /// A sugár hossza a világban (0 → 80 m).
        public double rayFar;
        public JsObj extra = new JsObj();
    }

    // ====================================================================== a séta-motor (T)
    /// window.ZephyrTour. A játékkódban: static readonly Tour T = window.ZephyrTour; – utána T.inVR, T.xr.extra.add(m) …
    public sealed class Tour
    {
        /// Az egyetlen példány (BR2Main hozza létre).
        public static Tour T { get; internal set; }

        /// VR-munkamenetben vagyunk-e.
        public bool inVR => throw new NotImplementedException();
        /// Az XR-bemenet állapota.
        public readonly XRP xr = new XRP();
        public AScene sceneEl { get; internal set; }
        /// Régi álnév (T.scene.renderer).
        public AScene scene => sceneEl;
        /// A „játéktér” (rig) – a kezek/kontrollerek ennek koordinátáiban.
        public AEntity rig { get; internal set; }
        /// A kamera-entitás.
        public AEntity cam { get; internal set; }
        /// A kamera Object3D-je (VR-ben a fej).
        public THREE.Object3D camObj { get; internal set; }
        public AEntity sky { get; internal set; }
        public AEntity sky2 { get; internal set; }
        public AEntity spots { get; internal set; }
        public VrPanel vrPanel { get; internal set; }
        /// Az aktuális helyszín azonosítója.
        public string current;
        /// Képkockánkénti XR-hívások (a játék beregisztrálja; paraméter: performance.now() ms).
        public readonly List<Action<double>> xrRaf = new List<Action<double>>();
        /// A tó középpontja, belső/külső sugara, a háló sugár- és szögfelosztása.
        public double cx, cz, r0, r1;
        public int NR, NA;

        /// A nézés vízszintes szöge (radián, three.js-ben az Y körül).
        public double camYaw() { throw new NotImplementedException(); }
        /// headPos(cél) – a fej világpozíciója.
        public THREE.Vector3 headPos(THREE.Vector3 target = null) { throw new NotImplementedException(); }
        /// headY() – a fej magassága (világ).
        public double headY() { throw new NotImplementedException(); }
        /// ac() – a közös AudioContext (első híváskor jön létre).
        public AudioContext ac() { throw new NotImplementedException(); }
        /// A közös kimeneti busz (minden hang ide kötődik).
        public GainNode outBus { get; internal set; }
        /// busMute(be) – a busz némítása/feloldása (rövid rámpával).
        public void busMute(bool mute) { throw new NotImplementedException(); }
        /// Közös fehérzaj-puffer (2 s, mono).
        public AudioBuffer noiseBuf { get; internal set; }
        /// xrForget(o) – az objektum kivétele a hov/press/drag/extra állapotból (eldobás előtt).
        public void xrForget(THREE.Object3D o) { throw new NotImplementedException(); }
        /// setBusy(be) – töltés jelzése, közben a séta-motor nem fogad bemenetet.
        public void setBusy(bool busy) { throw new NotImplementedException(); }
        /// go(helyszín) – átlépés egy helyszínre.
        public void go(string spotId) { throw new NotImplementedException(); }

        // ---- a séta-motor belső XR-függvényei (sorról sorra az eredetiből)
        internal void xrStart() { throw new NotImplementedException(); }
        internal void xrStop() { throw new NotImplementedException(); }
        internal XrTarget xrResolve(THREE.Intersection hit) { throw new NotImplementedException(); }
        internal static bool xrSameTarget(XrTarget a, XrTarget b) { throw new NotImplementedException(); }
        internal void xrSetHover(string key, XrTarget t, THREE.Intersection hit = null) { throw new NotImplementedException(); }
        internal static void xrPulse(XRInputSource src, double v, double ms) { throw new NotImplementedException(); }
        internal void xrSelect(XRInputSource src, bool down) { throw new NotImplementedException(); }
        internal void xrTick() { throw new NotImplementedException(); }
        internal void xrPalm(XrSource S0, XRInputSource src, XRFrame frame, XRReferenceSpace @ref, THREE.Object3D parent) { throw new NotImplementedException(); }
        internal List<THREE.Object3D> xrTargets() { throw new NotImplementedException(); }
        internal XrRay xrRayMesh(string key) { throw new NotImplementedException(); }
    }

    // ====================================================================== belépési pont
    /// A jelenet egyetlen MonoBehaviour-ja: XR Origin, kamera, hang, ütemező; képkockánként a játék, a séta-motor és a SceneSync.
    public sealed class BR2Main : UnityEngine.MonoBehaviour
    {
        /// Az XR Origin „játéktér” Transformja (a rig).
        public UnityEngine.Transform xrOrigin;
        /// A fej-kamera.
        public UnityEngine.Camera headCamera;
        /// A WebAudioOutput-ot hordozó AudioSource.
        public UnityEngine.AudioSource audioSource;
        /// Betűk (StreamingAssets/BR2/fonts) regisztrálása induláskor.
        public string[] fontFiles;
        /// A játék indítója (a Game szerelvény állítja be, pl. G.Boot – a Load_… metódusokat sorban hívja).
        public static Action onBoot;
        /// Képkockánkénti játékhívás (a JS requestAnimationFrame/tick megfelelője), paraméter: dt másodpercben.
        public static Action<double> onTick;

        void Awake() { throw new NotImplementedException(); }
        void Start() { throw new NotImplementedException(); }
        /// Sorrend: időzítők → xrTick → onTick → xrRaf.
        void Update() { throw new NotImplementedException(); }
        /// SceneSync.Sync(T.sceneEl.scene).
        void LateUpdate() { throw new NotImplementedException(); }
        void OnApplicationPause(bool paused) { throw new NotImplementedException(); }
        void OnDestroy() { throw new NotImplementedException(); }
    }
}
```

```csharp
// FILE: Assets/BR2/Three/Dom.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: böngésző/DOM csonkok.
// A <canvas> valódi (HtmlCanvas + Canvas2D), az Image valódi betöltő; minden más 2D-s DOM-felület csonk – BR2-TODO (2D felület).
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    /// A böngésző-objektumok gyökere.
    public static class Dom
    {
        public static Window window { get; } = new Window();
        public static Document document { get; } = new Document();
        public static Navigator navigator { get; } = new Navigator();
    }

    /// element.style – CSS-tulajdonságok szótára (csonk).
    public sealed class CssStyle
    {
        public string this[string name] { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        public string display { get; set; }
        public string cssText { get; set; }
        public void setProperty(string name, string value) { throw new NotImplementedException(); }
    }

    /// HTML-elem. A canvas és az img felülírja a méret- és rajzfüggvényeket; a többi csonk.
    public class HtmlElement
    {
        public HtmlElement(string tagName) { throw new NotImplementedException(); }
        public string tagName { get; }
        public string id = "";
        public string className = "";
        public string textContent = "";
        public string innerHTML = "";
        public string value = "";
        public bool hidden;
        public readonly CssStyle style = new CssStyle();
        public readonly DOMTokenList classList = new DOMTokenList();
        /// data-* attribútumok (document.documentElement.dataset.device).
        public readonly JsObj dataset = new JsObj();
        public HtmlElement parentNode { get; internal set; }
        public readonly List<HtmlElement> children = new List<HtmlElement>();
        public Action<JsObj> onclick;
        public virtual int width { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        public virtual int height { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        /// Csak <canvas>-on ad vásznat; máshol null.
        public virtual Canvas2D getContext(string type, JsObj options = null) { return null; }
        public virtual string toDataURL(string type = "image/png", double quality = 0.92) { throw new NotImplementedException(); }
        public HtmlElement appendChild(HtmlElement child) { throw new NotImplementedException(); }
        public HtmlElement removeChild(HtmlElement child) { throw new NotImplementedException(); }
        public void remove() { throw new NotImplementedException(); }
        public void setAttribute(string name, object value) { throw new NotImplementedException(); }
        public string getAttribute(string name) { throw new NotImplementedException(); }
        public void removeAttribute(string name) { throw new NotImplementedException(); }
        public HtmlElement querySelector(string selector) { throw new NotImplementedException(); }
        public List<HtmlElement> querySelectorAll(string selector) { throw new NotImplementedException(); }
        public void addEventListener(string type, Action<JsObj> listener, object options = null) { throw new NotImplementedException(); }
        public void removeEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
        public void focus() { throw new NotImplementedException(); }
        public void blur() { throw new NotImplementedException(); }
        public void click() { throw new NotImplementedException(); }
    }

    /// new Image() – src beállítása indítja a betöltést (StreamingAssets/BR2/ alól), utána onload/onerror.
    public sealed class Image : HtmlElement
    {
        public Image() : base("img") { throw new NotImplementedException(); }
        public string src { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        public string crossOrigin;
        public bool complete { get; }
        public int naturalWidth { get; }
        public int naturalHeight { get; }
        public Action onload;
        public Action<object> onerror;
        public override int width { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        public override int height { get { throw new NotImplementedException(); } set { throw new NotImplementedException(); } }
        public JsPromise<object> decode() { throw new NotImplementedException(); }
    }

    /// document.
    public sealed class Document
    {
        public HtmlElement body { get; }
        public HtmlElement head { get; }
        public HtmlElement documentElement { get; }
        /// document.hidden – az alkalmazás szüneteltetve (OnApplicationPause).
        public bool hidden => throw new NotImplementedException();
        public string visibilityState => throw new NotImplementedException();
        /// createElement("canvas") → HtmlCanvas; "img" → Image; más → csonk-elem.
        public HtmlElement createElement(string tagName) { throw new NotImplementedException(); }
        public HtmlElement getElementById(string id) { throw new NotImplementedException(); }
        public HtmlElement querySelector(string selector) { throw new NotImplementedException(); }
        public List<HtmlElement> querySelectorAll(string selector) { throw new NotImplementedException(); }
        /// "visibilitychange", "keydown" … – a visibilitychange valódi, a többi csonk.
        public void addEventListener(string type, Action<JsObj> listener, object options = null) { throw new NotImplementedException(); }
        public void removeEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
    }

    /// location (csonk).
    public sealed class Location
    {
        public string href = "", search = "", hash = "", pathname = "/", origin = "";
        public void reload() { throw new NotImplementedException(); }
    }

    /// navigator.xr.
    public sealed class XRSystem
    {
        /// isSessionSupported("immersive-vr") – Quest-en true.
        public JsPromise<bool> isSessionSupported(string mode) { throw new NotImplementedException(); }
    }

    /// navigator.
    public sealed class Navigator
    {
        /// userAgent – a Quest böngészőjéhez hasonló szöveg ("OculusBrowser" részlettel), hogy az eszközfelismerés ugyanúgy döntsön.
        public string userAgent => throw new NotImplementedException();
        public string language => throw new NotImplementedException();
        public XRSystem xr { get; }
        public double hardwareConcurrency => throw new NotImplementedException();
        public bool vibrate(double ms) { throw new NotImplementedException(); }
    }

    /// SpeechSynthesisUtterance – csonk.
    public sealed class SpeechSynthesisUtterance
    {
        public string text, lang = "hu-HU";
        public double rate = 1, pitch = 1, volume = 1;
        public SpeechSynthesisVoice voice;
        public Action onend, onstart;
        public Action<object> onerror;
        public SpeechSynthesisUtterance(string text = "") { this.text = text; }
    }

    public sealed class SpeechSynthesisVoice
    {
        public string name = "", lang = "";
        public bool @default, localService;
    }

    /// speechSynthesis – csonk (BR2-TODO: később saját hang).
    public sealed class SpeechSynthesis
    {
        public bool speaking => throw new NotImplementedException();
        public bool paused => throw new NotImplementedException();
        public bool pending => throw new NotImplementedException();
        public Action onvoiceschanged;
        public void speak(SpeechSynthesisUtterance u) { throw new NotImplementedException(); }
        public void cancel() { throw new NotImplementedException(); }
        public void pause() { throw new NotImplementedException(); }
        public void resume() { throw new NotImplementedException(); }
        public List<SpeechSynthesisVoice> getVoices() { throw new NotImplementedException(); }
    }

    /// window.
    public sealed class Window
    {
        /// window.ZephyrTour – a séta-motor (T).
        public Tour ZephyrTour => Tour.T;
        /// window.ZEPHYR – közös beállítások (dinamikus).
        public JsObj ZEPHYR = new JsObj();
        /// window.ZephyrWorld – a világ-modul (null, ha nincs betöltve).
        public ZephyrWorldState ZephyrWorld;
        /// window.ZephyrP – (dinamikus).
        public JsObj ZephyrP;
        /// window.AFRAME – csonk (THREE elérhetősége miatt).
        public JsObj AFRAME = new JsObj();
        public Location location { get; } = new Location();
        public SpeechSynthesis speechSynthesis { get; } = new SpeechSynthesis();
        public double innerWidth => throw new NotImplementedException();
        public double innerHeight => throw new NotImplementedException();
        public double devicePixelRatio => throw new NotImplementedException();
        /// "resize", "pagehide", "beforeunload" … – a pagehide/beforeunload kilépéskor fut, a többi csonk.
        public void addEventListener(string type, Action<JsObj> listener, object options = null) { throw new NotImplementedException(); }
        public void removeEventListener(string type, Action<JsObj> listener) { throw new NotImplementedException(); }
        public void open(string url, string target = null) { throw new NotImplementedException(); }
    }

    /// URL – csonk (URL.createObjectURL / new URL(…).searchParams).
    public sealed class URL
    {
        public URL(string url, string @base = null) { throw new NotImplementedException(); }
        public string href { get; }
        public JsObj searchParams { get; }
        public static string createObjectURL(object blob) { throw new NotImplementedException(); }
        public static void revokeObjectURL(string url) { throw new NotImplementedException(); }
    }
}
```

// MEGJEGYZÉS: útmutató a játékfájlok átírójának (JS → C#):
// const T = window.ZephyrTour;                     → static readonly Tour T = window.ZephyrTour;
// if (T.inVR) …                                    → if (T.inVR) …
// T.xr.extra.add(m); T.xr.extra.delete(m);         → T.xr.extra.add(m); T.xr.extra.delete(m);
// m.userData.xr = { hover: (on) => …, click: () => … } → m.userData["xr"] = new XrHandler { hover = (on, hit, key) => …, click = (hit, s, key) => … };
// const h = T.headPos(new THREE.Vector3());        → var h = T.headPos(new THREE.Vector3());
// const ac = T.ac(); const o = ac.createOscillator(); o.type = "sine"; → var ac = T.ac(); var o = ac.createOscillator(); o.type = "sine";
// g.connect(T.outBus); src.buffer = T.noiseBuf;    → g.connect(T.outBus); src.buffer = T.noiseBuf;
// T.sceneEl.object3D.add(grp)                      → T.sceneEl.object3D.add(grp)
// T.cam.components["look-controls"].yawObject      → T.cam.components["look-controls"].Get<THREE.Object3D>("yawObject")
// const S = T.xr.src[key]; S.palmUp, S.jp.it       → var S = T.xr.src.get(key); S.palmUp, S.jp.it  (saját mezők: S.extra["kulcs"])
// T.xr.pulse(src, .3, 20)                          → T.xr.pulse(src, .3, 20)
// if (window.ZephyrWorld && ZephyrWorld.active)    → if (window.ZephyrWorld != null && window.ZephyrWorld.active)
// const c = document.createElement("canvas"); c.width = 512; const g = c.getContext("2d"); → var c = document.createElement("canvas"); c.width = 512; var g = c.getContext("2d");
// new THREE.CanvasTexture(c)                       → new THREE.CanvasTexture(c)
// const img = new Image(); img.onload = () => …; img.src = "x.webp"; → var img = new Image(); img.onload = () => …; img.src = "x.webp";
// document.body.appendChild(el)                    → document.body.appendChild(el); // BR2-TODO (2D felület)
// speechSynthesis.speak(new SpeechSynthesisUtterance(s)) → speechSynthesis.speak(new SpeechSynthesisUtterance(s)); // BR2-TODO: csonk
// for (const h of hits) h.object                  → foreach (var h in hits) h.@object