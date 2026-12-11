// FILE: Assets/BR2/Three/JsArrayExt.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: tömb-, Map- és Set-bővítők a JS-nevekkel.
using System;
using System.Collections.Generic;
using System.Text;

namespace Zephyr.BR2.Three
{
    /// Tömb-bővítők (List<T>, T[], IList<T>) a JS-nevekkel. A JS-tömb C#-ban List<T> (Float32Array: float[]).
    public static class JsArrayExt
    {
        private static int Rel(int i, int len)
        {
            if (i < 0) return Math.Max(len + i, 0);
            return Math.Min(i, len);
        }

        public static void forEach<T>(this IEnumerable<T> a, Action<T> f)
        {
            if (a == null) return;
            if (a is IList<T> l)
            {
                int n = l.Count;
                for (int i = 0; i < n && i < l.Count; i++) f(l[i]);
                return;
            }
            foreach (var x in new List<T>(a)) f(x);
        }

        public static void forEach<T>(this IList<T> a, Action<T, int> f)
        {
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) f(a[i], i);
        }

        /// Map.forEach((v, k) => …).
        public static void forEach<K, V>(this Dictionary<K, V> d, Action<V, K> f)
        {
            var ks = new List<K>(d.Keys);
            foreach (var k in ks)
            {
                V v;
                if (d.TryGetValue(k, out v)) f(v, k);
            }
        }

        public static List<R> map<T, R>(this IList<T> a, Func<T, R> f)
        {
            int n = a.Count;
            var r = new List<R>(n);
            for (int i = 0; i < n && i < a.Count; i++) r.Add(f(a[i]));
            return r;
        }

        public static List<R> map<T, R>(this IList<T> a, Func<T, int, R> f)
        {
            int n = a.Count;
            var r = new List<R>(n);
            for (int i = 0; i < n && i < a.Count; i++) r.Add(f(a[i], i));
            return r;
        }

        public static List<R> flatMap<T, R>(this IList<T> a, Func<T, IEnumerable<R>> f)
        {
            var r = new List<R>();
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++)
            {
                var sub = f(a[i]);
                if (sub != null) r.AddRange(sub);
            }
            return r;
        }

        public static List<T> filter<T>(this IList<T> a, Func<T, bool> f)
        {
            var r = new List<T>();
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) if (f(a[i])) r.Add(a[i]);
            return r;
        }

        public static List<T> filter<T>(this IList<T> a, Func<T, int, bool> f)
        {
            var r = new List<T>();
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) if (f(a[i], i)) r.Add(a[i]);
            return r;
        }

        /// find – nincs találat → default (null / 0).
        public static T find<T>(this IList<T> a, Func<T, bool> f)
        {
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) if (f(a[i])) return a[i];
            return default(T);
        }

        public static T findLast<T>(this IList<T> a, Func<T, bool> f)
        {
            for (int i = a.Count - 1; i >= 0; i--) if (i < a.Count && f(a[i])) return a[i];
            return default(T);
        }

        public static int findIndex<T>(this IList<T> a, Func<T, bool> f)
        {
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) if (f(a[i])) return i;
            return -1;
        }

        public static bool some<T>(this IList<T> a, Func<T, bool> f)
        {
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) if (f(a[i])) return true;
            return false;
        }

        public static bool every<T>(this IList<T> a, Func<T, bool> f)
        {
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) if (!f(a[i])) return false;
            return true;
        }

        public static A reduce<T, A>(this IList<T> a, Func<A, T, A> f, A init)
        {
            A acc = init;
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) acc = f(acc, a[i]);
            return acc;
        }

        public static A reduce<T, A>(this IList<T> a, Func<A, T, int, A> f, A init)
        {
            A acc = init;
            int n = a.Count;
            for (int i = 0; i < n && i < a.Count; i++) acc = f(acc, a[i], i);
            return acc;
        }

        /// reduce kezdőérték nélkül (üres tömbre kivétel, mint a JS).
        public static T reduce<T>(this IList<T> a, Func<T, T, T> f)
        {
            if (a.Count == 0) throw new InvalidOperationException("Reduce of empty array with no initial value");
            T acc = a[0];
            int n = a.Count;
            for (int i = 1; i < n && i < a.Count; i++) acc = f(acc, a[i]);
            return acc;
        }

        public static int indexOf<T>(this IList<T> a, T v, int fromIndex = 0)
        {
            if (v is double d && double.IsNaN(d)) return -1;
            if (v is float fl && float.IsNaN(fl)) return -1;
            int n = a.Count;
            int s = fromIndex < 0 ? Math.Max(n + fromIndex, 0) : fromIndex;
            var eq = EqualityComparer<T>.Default;
            for (int i = s; i < n; i++) if (eq.Equals(a[i], v)) return i;
            return -1;
        }

        public static int lastIndexOf<T>(this IList<T> a, T v)
        {
            if (v is double d && double.IsNaN(d)) return -1;
            var eq = EqualityComparer<T>.Default;
            for (int i = a.Count - 1; i >= 0; i--) if (eq.Equals(a[i], v)) return i;
            return -1;
        }

        public static bool includes<T>(this IList<T> a, T v)
        {
            var eq = EqualityComparer<T>.Default;
            for (int i = 0; i < a.Count; i++) if (eq.Equals(a[i], v)) return true;
            return false;
        }

        /// join – a számokat str() szerint formázza (JS-alapértelmezés: ",").
        public static string join<T>(this IEnumerable<T> a, string sep = ",")
        {
            if (sep == null) sep = ",";
            var sb = new StringBuilder();
            bool first = true;
            foreach (var x in a)
            {
                if (!first) sb.Append(sep);
                first = false;
                if (x != null) sb.Append(Js.str(x));
            }
            return sb.ToString();
        }

        /// slice(start, end) – negatív index a végétől; új listát ad.
        public static List<T> slice<T>(this IList<T> a, int start = 0, int? end = null)
        {
            int len = a.Count;
            int s = Rel(start, len);
            int e = end.HasValue ? Rel(end.Value, len) : len;
            var r = new List<T>(Math.Max(0, e - s));
            for (int i = s; i < e; i++) r.Add(a[i]);
            return r;
        }

        /// splice(start, deleteCount, ...items) – a törölt elemeket adja vissza.
        public static List<T> splice<T>(this List<T> a, int start, int deleteCount = int.MaxValue, params T[] items)
        {
            int len = a.Count;
            int s = Rel(start, len);
            int dc = Math.Max(0, Math.Min(deleteCount, len - s));
            var removed = a.GetRange(s, dc);
            a.RemoveRange(s, dc);
            if (items != null && items.Length > 0) a.InsertRange(s, items);
            return removed;
        }

        /// push(...items) – az új hosszt adja vissza.
        public static int push<T>(this List<T> a, params T[] items)
        {
            if (items == null) a.Add(default(T)); // push(null) – egy null elem
            else a.AddRange(items);
            return a.Count;
        }

        public static T pop<T>(this List<T> a)
        {
            if (a.Count == 0) return default(T);
            T v = a[a.Count - 1];
            a.RemoveAt(a.Count - 1);
            return v;
        }

        public static T shift<T>(this List<T> a)
        {
            if (a.Count == 0) return default(T);
            T v = a[0];
            a.RemoveAt(0);
            return v;
        }

        public static int unshift<T>(this List<T> a, params T[] items)
        {
            if (items == null) a.Insert(0, default(T));
            else a.InsertRange(0, items);
            return a.Count;
        }

        public static List<T> concat<T>(this IList<T> a, params IEnumerable<T>[] more)
        {
            var r = new List<T>(a);
            if (more != null)
                foreach (var m in more)
                    if (m != null) r.AddRange(m);
            return r;
        }

        private static void MergeSort<U>(U[] a, U[] tmp, int lo, int hi, Comparison<U> c)
        {
            if (hi - lo < 2) return;
            if (hi - lo <= 12)
            {
                for (int i = lo + 1; i < hi; i++)
                {
                    U x = a[i];
                    int j = i - 1;
                    while (j >= lo && c(a[j], x) > 0) { a[j + 1] = a[j]; j--; }
                    a[j + 1] = x;
                }
                return;
            }
            int mid = (lo + hi) / 2;
            MergeSort(a, tmp, lo, mid, c);
            MergeSort(a, tmp, mid, hi, c);
            if (c(a[mid - 1], a[mid]) <= 0) return;
            int p = lo, q = mid, k = lo;
            while (p < mid && q < hi) tmp[k++] = c(a[q], a[p]) < 0 ? a[q++] : a[p++];
            while (p < mid) tmp[k++] = a[p++];
            while (q < hi) tmp[k++] = a[q++];
            Array.Copy(tmp, lo, a, lo, hi - lo);
        }

        /// sort(cmp) – helyben, STABIL rendezés (mint a mai JS-motorok); cmp nélkül szövegként rendez (JS-szabály!).
        public static List<T> sort<T>(this List<T> a, Func<T, T, double> cmp = null)
        {
            int n = a.Count;
            if (n < 2) return a;
            // JS: az undefined elemek a végére kerülnek, a cmp nem kapja meg őket
            var vals = new List<T>(n);
            int undef = 0;
            foreach (var x in a)
            {
                if (x == null) undef++;
                else vals.Add(x);
            }
            T[] arr = vals.ToArray();
            if (cmp == null)
            {
                var keys = new string[arr.Length];
                for (int i = 0; i < arr.Length; i++) keys[i] = Js.str(arr[i]);
                var idx = new int[arr.Length];
                for (int i = 0; i < idx.Length; i++) idx[i] = i;
                MergeSort(idx, new int[idx.Length], 0, idx.Length, (p, q) => string.CompareOrdinal(keys[p], keys[q]));
                var sorted = new T[arr.Length];
                for (int i = 0; i < arr.Length; i++) sorted[i] = arr[idx[i]];
                arr = sorted;
            }
            else
            {
                MergeSort(arr, new T[arr.Length], 0, arr.Length, (p, q) =>
                {
                    double r = cmp(p, q);
                    return r < 0 ? -1 : r > 0 ? 1 : 0;
                });
            }
            a.Clear();
            a.AddRange(arr);
            for (int i = 0; i < undef; i++) a.Add(default(T));
            return a;
        }

        /// reverse() – helyben, a listát adja vissza.
        public static List<T> reverse<T>(this List<T> a)
        {
            a.Reverse();
            return a;
        }

        public static IList<T> fill<T>(this IList<T> a, T v, int start = 0, int? end = null)
        {
            int len = a.Count;
            int s = Rel(start, len);
            int e = end.HasValue ? Rel(end.Value, len) : len;
            for (int i = s; i < e; i++) a[i] = v;
            return a;
        }

        public static T at<T>(this IList<T> a, int i)
        {
            if (i < 0) i += a.Count;
            if (i < 0 || i >= a.Count) return default(T);
            return a[i];
        }

        /// TypedArray.set(forrás, eltolás).
        public static void set(this float[] a, IList<float> src, int offset = 0)
        {
            if (src == null) return;
            if (offset < 0 || offset + src.Count > a.Length) throw new ArgumentOutOfRangeException("offset", "offset is out of bounds");
            for (int i = 0; i < src.Count; i++) a[offset + i] = src[i];
        }

        public static void set(this float[] a, IList<double> src, int offset = 0)
        {
            if (src == null) return;
            if (offset < 0 || offset + src.Count > a.Length) throw new ArgumentOutOfRangeException("offset", "offset is out of bounds");
            for (int i = 0; i < src.Count; i++) a[offset + i] = (float)src[i];
        }

        /// TypedArray.subarray – BR2-TODO: a JS közös memóriát ad, ez MÁSOLATOT; írás után vissza kell másolni.
        public static float[] subarray(this float[] a, int start, int? end = null)
        {
            int len = a.Length;
            int s = Rel(start, len);
            int e = end.HasValue ? Rel(end.Value, len) : len;
            int n = Math.Max(0, e - s);
            var r = new float[n];
            Array.Copy(a, s, r, 0, n);
            return r;
        }

        // Map → Dictionary, Set → HashSet
        /// map.get(k) – hiányzó kulcs → default.
        public static V get<K, V>(this IDictionary<K, V> d, K key)
        {
            if (key == null) return default(V);
            V v;
            return d.TryGetValue(key, out v) ? v : default(V);
        }

        public static IDictionary<K, V> set<K, V>(this IDictionary<K, V> d, K key, V value)
        {
            d[key] = value;
            return d;
        }

        public static bool has<K, V>(this IDictionary<K, V> d, K key)
        {
            return key != null && d.ContainsKey(key);
        }

        public static bool delete<K, V>(this IDictionary<K, V> d, K key)
        {
            return key != null && d.Remove(key);
        }

        public static List<K> keys<K, V>(this IDictionary<K, V> d) { return new List<K>(d.Keys); }
        public static List<V> values<K, V>(this IDictionary<K, V> d) { return new List<V>(d.Values); }

        public static bool has<T>(this HashSet<T> s, T v) { return v != null && s.Contains(v); }

        public static HashSet<T> add<T>(this HashSet<T> s, T v)
        {
            if (v != null) s.Add(v);
            return s;
        }

        public static bool delete<T>(this HashSet<T> s, T v) { return v != null && s.Remove(v); }
    }
}
