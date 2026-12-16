// FILE: Assets/BR2/Game/G_Prof.cs
// Mérőpontok (2026-12-16): a vrTick szakaszainak ideje képkockánként, a BR2KEZ naplósorba.
namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        static readonly System.Diagnostics.Stopwatch _pmSw = System.Diagnostics.Stopwatch.StartNew();
        static double _pmLast; public static readonly double[] PMt = new double[24], PMmax = new double[24]; static int _pmPrev = -1;
        public static void PM(int i)
        {
            double now = _pmSw.Elapsed.TotalMilliseconds;
            if (_pmPrev >= 0 && i > _pmPrev) { double d = now - _pmLast; PMt[_pmPrev] += d; if (d > PMmax[_pmPrev]) PMmax[_pmPrev] = d; }
            _pmPrev = i == 18 ? -1 : i; _pmLast = now;
        }
        static readonly System.Collections.Generic.Dictionary<string, double> _upd = new System.Collections.Generic.Dictionary<string, double>();
        static void UPDt(System.Action<double> f, double ms) { UPDn(f.Method.DeclaringType?.Name + "." + f.Method.Name, ms); }
        static readonly System.Collections.Generic.Dictionary<string, double> _updMax = new System.Collections.Generic.Dictionary<string, double>();
        static void UPDn(string k, double ms) { _upd.TryGetValue(k, out var v); _upd[k] = v + ms; _updMax.TryGetValue(k, out var mx); if (ms > mx) _updMax[k] = ms; }
        public static string PMki(int nk)
        {
            var top = new System.Collections.Generic.List<System.Collections.Generic.KeyValuePair<string, double>>(_upd); top.Sort((a, b) => b.Value.CompareTo(a.Value));
            var sb0 = new System.Text.StringBuilder(" upd:");
            for (int i = 0; i < System.Math.Min(14, top.Count); i++) { sb0.Append(' ').Append(top[i].Key).Append('=').Append((top[i].Value / nk).ToString("0.00")); _updMax.TryGetValue(top[i].Key, out var mx); sb0.Append("/max").Append(mx.ToString("0.0")); }
            _upd.Clear(); _updMax.Clear();
            var sb = new System.Text.StringBuilder(sb0.ToString() + " vrTick-szakaszok:");
            for (int i = 0; i < PMt.Length; i++) { if (PMt[i] / nk >= .05 || PMmax[i] > 3) sb.Append(' ').Append(i).Append('=').Append((PMt[i] / nk).ToString("0.00")).Append("/max").Append(PMmax[i].ToString("0.0")); PMt[i] = 0; PMmax[i] = 0; }
            return sb.ToString();
        }
    }
}
