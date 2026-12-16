// FILE: Assets/BR2/Three/WebAudioGraph.cs
// A WebAudio-réteg kimaradt belső részei (kézzel pótolva):
//   AudioGraph – a csomópontok összekötése/szétkötése a hangszálon (a főszál parancsait a context.Post sorban hajtja végre);
//   Fft        – gyors Fourier-transzformáció (radix-2, helyben) a PeriodicWave hullámtáblákhoz.
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    internal static class AudioGraph
    {
        // csak a hangszálról érjük el – nincs szükség zárolásra
        static readonly Dictionary<AudioNode, List<object>> _outs = new Dictionary<AudioNode, List<object>>();

        static List<object> Outs(AudioNode s)
        {
            if (!_outs.TryGetValue(s, out var l)) { l = new List<object>(); _outs[s] = l; }
            return l;
        }

        public static void ConnectNode(AudioNode s, AudioNode d)
        {
            if (!d._inputs.Contains(s)) d._inputs.Add(s);
            s._rDetached = false;
            var o = Outs(s); if (!o.Contains(d)) o.Add(d);
        }

        public static void ConnectParam(AudioNode s, AudioParam p)
        {
            if (!p._inputs.Contains(s)) p._inputs.Add(s);
            s._rDetached = false;
            var o = Outs(s); if (!o.Contains(p)) o.Add(p);
        }

        public static void DisconnectNode(AudioNode s, AudioNode d)
        {
            d._inputs.Remove(s);
            if (_outs.TryGetValue(s, out var o)) o.Remove(d);
        }

        public static void DisconnectParam(AudioNode s, AudioParam p)
        {
            p._inputs.Remove(s);
            if (_outs.TryGetValue(s, out var o)) o.Remove(p);
        }

        public static void DisconnectAll(AudioNode s)
        {
            if (!_outs.TryGetValue(s, out var o)) return;
            foreach (var x in o)
            {
                if (x is AudioNode n) n._inputs.Remove(s);
                else if (x is AudioParam p) p._inputs.Remove(s);
            }
            o.Clear();
            _outs.Remove(s);
        }
    }

    internal static class Fft
    {
        /// Helyben végzett komplex FFT; a hossz 2 hatványa. inverse = true: e^(+i…) irányú, skálázás nélkül.
        public static void Transform(double[] re, double[] im, bool inverse)
        {
            int n = re.Length;
            for (int i = 1, j = 0; i < n; i++)
            {
                int bit = n >> 1;
                for (; (j & bit) != 0; bit >>= 1) j ^= bit;
                j ^= bit;
                if (i < j) { double t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
            }
            for (int len = 2; len <= n; len <<= 1)
            {
                double ang = 2 * Math.PI / len * (inverse ? 1 : -1);
                double wr = Math.Cos(ang), wi = Math.Sin(ang);
                for (int i = 0; i < n; i += len)
                {
                    double cr = 1, ci = 0;
                    for (int k = 0; k < len / 2; k++)
                    {
                        int a = i + k, b = i + k + len / 2;
                        double tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
                        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
                        double ncr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = ncr;
                    }
                }
            }
        }
    }
}
