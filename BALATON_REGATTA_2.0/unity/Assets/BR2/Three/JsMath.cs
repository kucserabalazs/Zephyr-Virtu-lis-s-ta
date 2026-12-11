// FILE: Assets/BR2/Three/JsMath.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: Math.* (JS-szemantikával).
using System;

namespace Zephyr.BR2.Three
{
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

        private static readonly Random _rng = new Random();
        private static readonly object _rngLock = new object();

        public static double sin(double x) { return Math.Sin(x); }
        public static double cos(double x) { return Math.Cos(x); }
        public static double tan(double x) { return Math.Tan(x); }
        public static double asin(double x) { return Math.Asin(x); }
        public static double acos(double x) { return Math.Acos(x); }
        public static double atan(double x) { return Math.Atan(x); }
        public static double atan2(double y, double x) { return Math.Atan2(y, x); }
        public static double sinh(double x) { return Math.Sinh(x); }
        public static double cosh(double x) { return Math.Cosh(x); }
        public static double tanh(double x) { return Math.Tanh(x); }
        public static double exp(double x) { return Math.Exp(x); }

        public static double expm1(double x)
        {
            if (double.IsNaN(x)) return x;
            if (x == 0) return x;
            double u = Math.Exp(x);
            if (u == 1.0) return x;
            double um1 = u - 1.0;
            if (um1 == -1.0) return -1.0;
            if (double.IsInfinity(u)) return u;
            return um1 * x / Math.Log(u);
        }

        public static double log(double x) { return Math.Log(x); }

        public static double log2(double x)
        {
            double r = Math.Log(x) / LN2;
            if (double.IsNaN(r) || double.IsInfinity(r)) return r;
            double rr = Math.Round(r);
            if (rr != r && Math.Abs(r - rr) < 1e-12 && Math.Pow(2, rr) == x) return rr;
            return r;
        }

        public static double log10(double x)
        {
            double r = Math.Log10(x);
            if (double.IsNaN(r) || double.IsInfinity(r)) return r;
            double rr = Math.Round(r);
            if (rr != r && Math.Abs(r - rr) < 1e-13 && Math.Pow(10, rr) == x) return rr;
            return r;
        }

        public static double log1p(double x)
        {
            if (double.IsNaN(x)) return x;
            if (x == 0) return x;
            double u = 1.0 + x;
            if (u == 1.0) return x;
            if (double.IsInfinity(u)) return u;
            return Math.Log(u) * x / (u - 1.0);
        }

        public static double pow(double x, double y)
        {
            if (double.IsNaN(y)) return double.NaN;
            if (y == 0) return 1;
            if ((x == 1 || x == -1) && double.IsInfinity(y)) return double.NaN;
            return Math.Pow(x, y);
        }

        public static double sqrt(double x) { return Math.Sqrt(x); }
        public static double cbrt(double x) { return Math.Cbrt(x); }
        public static double abs(double x) { return Math.Abs(x); }
        public static int abs(int x) { return x < 0 ? unchecked(-x) : x; }

        /// Math.sign – NaN → NaN, ±0 → ±0.
        public static double sign(double x)
        {
            if (double.IsNaN(x)) return double.NaN;
            if (x > 0) return 1;
            if (x < 0) return -1;
            return x;
        }

        public static double floor(double x) { return Math.Floor(x); }
        public static double ceil(double x) { return Math.Ceiling(x); }

        /// Math.round – JS-szabály: .5 mindig +∞ felé (floor(x + .5)), NEM bankár-kerekítés.
        public static double round(double x)
        {
            if (double.IsNaN(x) || double.IsInfinity(x)) return x;
            double r = Math.Floor(x);
            if (x - r >= 0.5) r += 1;
            if (r == 0 && (x < 0 || (x == 0 && 1 / x < 0))) return -0.0;
            return r;
        }

        public static double trunc(double x) { return Math.Truncate(x); }

        /// Math.fround – float pontosságra kerekít.
        public static double fround(double x) { return (double)(float)x; }

        private static bool IsNegZero(double v) { return v == 0 && 1 / v < 0; }

        public static double max(double a, double b)
        {
            if (double.IsNaN(a) || double.IsNaN(b)) return double.NaN;
            if (a > b) return a;
            if (b > a) return b;
            return IsNegZero(a) ? b : a;
        }

        public static int max(int a, int b) { return a > b ? a : b; }

        /// Math.max(...lista) – üres listára -Infinity; bármely NaN → NaN.
        public static double max(params double[] v)
        {
            double r = double.NegativeInfinity;
            if (v == null) return r;
            for (int i = 0; i < v.Length; i++) r = max(r, v[i]);
            return r;
        }

        public static double min(double a, double b)
        {
            if (double.IsNaN(a) || double.IsNaN(b)) return double.NaN;
            if (a < b) return a;
            if (b < a) return b;
            return IsNegZero(b) ? b : a;
        }

        public static int min(int a, int b) { return a < b ? a : b; }

        /// Math.min(...lista) – üres listára +Infinity.
        public static double min(params double[] v)
        {
            double r = double.PositiveInfinity;
            if (v == null) return r;
            for (int i = 0; i < v.Length; i++) r = min(r, v[i]);
            return r;
        }

        public static double hypot(double a, double b) { return hypot(new[] { a, b }); }
        public static double hypot(double a, double b, double c) { return hypot(new[] { a, b, c }); }

        public static double hypot(params double[] v)
        {
            if (v == null || v.Length == 0) return 0;
            bool nan = false;
            double mx = 0;
            for (int i = 0; i < v.Length; i++)
            {
                double x = v[i];
                if (double.IsInfinity(x)) return double.PositiveInfinity;
                if (double.IsNaN(x)) { nan = true; continue; }
                double ax = Math.Abs(x);
                if (ax > mx) mx = ax;
            }
            if (nan) return double.NaN;
            if (mx == 0) return 0;
            double sum = 0, comp = 0;
            for (int i = 0; i < v.Length; i++)
            {
                double s = v[i] / mx;
                double y = s * s - comp;
                double t = sum + y;
                comp = (t - sum) - y;
                sum = t;
            }
            return Math.Sqrt(sum) * mx;
        }

        /// Math.random() – [0,1), nem determinisztikus (mint a böngészőben).
        public static double random()
        {
            lock (_rngLock) return _rng.NextDouble();
        }

        /// Math.imul – 32 bites egész szorzás túlcsordulással.
        public static int imul(int a, int b) { return unchecked(a * b); }

        /// Math.imul double paraméterekkel (ToInt32 átváltással, mint a JS).
        public static int imul(double a, double b) { return unchecked(JsNum.ToInt32(a) * JsNum.ToInt32(b)); }

        public static int clz32(double x)
        {
            uint u = JsNum.ToUint32(x);
            if (u == 0) return 32;
            int n = 0;
            while ((u & 0x80000000u) == 0) { n++; u <<= 1; }
            return n;
        }
    }
}
