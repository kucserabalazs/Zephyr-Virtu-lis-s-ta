// FILE: Assets/BR2/Three/WebAudioWA.cs
// A WebAudio-réteg belső állandói és segédei (a félbeszakadt modulból pótolva, kézzel).
using System;
using System.Threading;

namespace Zephyr.BR2.Three
{
    internal static class WA
    {
        /// A WebAudio feldolgozási egysége (render quantum): 128 minta.
        public const int Q = 128;
        /// A legnagyobb véges egyszeres pontosságú érték (a WebAudio AudioParam-határai).
        public const double FLT_MAX = 3.4028234663852886e38;
        /// channelCountMode: "max", "clamped-max", "explicit".
        public const int CM_MAX = 0, CM_CLAMPED = 1, CM_EXPLICIT = 2;

        public static bool Finite(double v) => !double.IsNaN(v) && !double.IsInfinity(v);

        public static Exception InvalidState(string m) => new InvalidOperationException("InvalidStateError: " + m);
        public static Exception InvalidAccess(string m) => new InvalidOperationException("InvalidAccessError: " + m);
        public static Exception NotSupported(string m) => new NotSupportedException("NotSupportedError: " + m);
        public static Exception TypeErr(string m) => new ArgumentException("TypeError: " + m);
        public static Exception RangeErr(string m) => new ArgumentOutOfRangeException("RangeError: " + m);
        public static Exception Range(string m) => new ArgumentOutOfRangeException("RangeError: " + m);
        /// Hibanapló a hangszálról (nem dob tovább).
        public static void LogErr(Exception e) { try { UnityEngine.Debug.LogWarning("BR2 WebAudio: " + e); } catch (Exception) { } }
        /// NaN / végtelen minta kiszűrése (a kimenet ne „robbanjon”).
        public static float San(float v) => float.IsNaN(v) || float.IsInfinity(v) ? 0f : v;
        /// Időpont (s) → mintaszám (a WebAudio-szabvány szerint felfelé kerekítve).
        public static long Frame(double when, double sr) => (long)Math.Ceiling(when * sr - 1e-9);
        public static Exception IndexSize(string m) => new ArgumentOutOfRangeException("IndexSizeError: " + m);

        /// Szálbiztos double olvasás/írás (a hangszál és a főszál között), long bitekként tárolva.
        public static double ReadD(ref long bits) => BitConverter.Int64BitsToDouble(Interlocked.Read(ref bits));
        public static void WriteD(ref long bits, double v) => Interlocked.Exchange(ref bits, BitConverter.DoubleToInt64Bits(v));
    }
}
