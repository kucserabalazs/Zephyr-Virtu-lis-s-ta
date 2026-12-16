// FILE: Assets/BR2/Three/WebAudioTimeline.cs
// A WebAudio-réteg belső részei, amelyek a félbeszakadt modulból kimaradtak (kézzel pótolva, a WebAudio-szabvány szerint):
//   Bus          – egy feldolgozási egység (128 minta) hangja csatornánként, a szabvány szerinti fel-/lekeveréssel;
//   Ev           – egy AudioParam-esemény (setValue, lineáris/exponenciális rámpa, setTarget, értékgörbe);
//   ParamTimeline – az AudioParam eseménylistája és értékének kiszámítása adott időpontban / kvantumra.
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    internal sealed class Bus
    {
        public const int MAXCH = 2;
        public readonly float[][] d = { new float[WA.Q], new float[WA.Q] };
        public int ch = 1;

        /// Csatornaszám beállítása és nullázás.
        public void Clear(int channels)
        {
            ch = Math.Max(1, Math.Min(MAXCH, channels));
            for (int c = 0; c < MAXCH; c++) Array.Clear(d[c], 0, WA.Q);
        }

        /// src hozzákeverése dst-hez (a WebAudio „speakers” szabálya: mono→sztereó mindkét oldalra, sztereó→mono 0,5·(L+R)).
        public static void Mix(Bus dst, Bus src)
        {
            if (src == null) return;
            if (dst.ch == src.ch)
            {
                for (int c = 0; c < dst.ch; c++) { var a = dst.d[c]; var b = src.d[c]; for (int i = 0; i < WA.Q; i++) a[i] += b[i]; }
            }
            else if (dst.ch == 2 && src.ch == 1)
            {
                var s = src.d[0]; var l = dst.d[0]; var r = dst.d[1];
                for (int i = 0; i < WA.Q; i++) { l[i] += s[i]; r[i] += s[i]; }
            }
            else if (dst.ch == 1 && src.ch == 2)
            {
                var l = src.d[0]; var r = src.d[1]; var m = dst.d[0];
                for (int i = 0; i < WA.Q; i++) m[i] += 0.5f * (l[i] + r[i]);
            }
        }
    }

    internal sealed class Ev
    {
        public const int SET = 0, LIN = 1, EXP = 2, TARGET = 3, CURVE = 4;
        public readonly int type;
        public readonly double time;
        public readonly double value;
        public double tc;          // setTarget időállandó
        public float[] curve;      // értékgörbe
        public double dur;         // értékgörbe hossza

        public Ev(int type, double time, double value) { this.type = type; this.time = time; this.value = value; }
        public static Ev Target(double target, double start, double timeConstant) => new Ev(TARGET, start, target) { tc = timeConstant };
        public static Ev Curve(float[] c, double start, double duration) => new Ev(CURVE, start, c[c.Length - 1]) { curve = c, dur = duration };
        public double End => type == CURVE ? time + dur : time;
    }

    internal sealed class ParamTimeline
    {
        readonly List<Ev> _ev = new List<Ev>();
        double _def;
        // a legutóbb lezárult esemény utáni állapot (a Prune ezt viszi tovább)
        double _baseV, _baseT;

        public ParamTimeline(double def) { _def = def; _baseV = def; _baseT = 0; }

        public void Insert(Ev e, double now)
        {
            // azonos idejű és típusú esemény felülírja a régit (a szabvány szerint)
            for (int i = 0; i < _ev.Count; i++)
                if (_ev[i].time == e.time && _ev[i].type == e.type) { _ev[i] = e; return; }
            int k = _ev.Count;
            while (k > 0 && _ev[k - 1].time > e.time) k--;
            _ev.Insert(k, e);
        }

        public void Cancel(double t)
        {
            for (int i = _ev.Count - 1; i >= 0; i--) if (_ev[i].time >= t) _ev.RemoveAt(i);
        }

        public void CancelAndHold(double t)
        {
            double v = ValueAt(t);
            Cancel(t);
            for (int i = _ev.Count - 1; i >= 0; i--) if (_ev[i].type == Ev.CURVE && _ev[i].End > t) _ev.RemoveAt(i);
            Insert(new Ev(Ev.SET, t, v), t);
        }

        /// A már teljesen lezárult események összevonása az alapállapotba (hogy a lista ne nőjön).
        public void Prune(double now)
        {
            while (_ev.Count >= 2 && _ev[1].time <= now && _ev[0].End <= now && _ev[1].type != Ev.LIN && _ev[1].type != Ev.EXP)
            {
                _baseV = ValueAt(_ev[1].time - 1e-12 < _ev[0].End ? _ev[0].End : _ev[1].time - 1e-12);
                _baseT = _ev[0].End;
                _ev.RemoveAt(0);
            }
        }

        public double ValueAt(double t)
        {
            double v = _baseV, vt = _baseT;
            for (int i = 0; i < _ev.Count; i++)
            {
                var e = _ev[i];
                if (e.type == Ev.LIN || e.type == Ev.EXP)
                {
                    if (t >= e.time) { v = e.value; vt = e.time; continue; }
                    double dt = e.time - vt;
                    if (dt <= 0) return e.value;
                    double k = (t - vt) / dt;
                    if (k < 0) return v;
                    if (e.type == Ev.LIN) return v + (e.value - v) * k;
                    if (v == 0 || (v > 0) != (e.value > 0)) return v;
                    return v * Math.Pow(e.value / v, k);
                }
                if (t < e.time) return v;
                switch (e.type)
                {
                    case Ev.SET: v = e.value; vt = e.time; break;
                    case Ev.TARGET:
                        {
                            // a következő esemény időpontjáig közelít
                            double tEnd = i + 1 < _ev.Count ? _ev[i + 1].time : double.PositiveInfinity;
                            double tt = Math.Min(t, tEnd);
                            double v0 = v;
                            v = e.value + (v0 - e.value) * Math.Exp(-(tt - e.time) / Math.Max(1e-9, e.tc));
                            vt = tt;
                            if (t < tEnd) return v;
                            break;
                        }
                    case Ev.CURVE:
                        {
                            var c = e.curve; int n = c.Length;
                            if (t >= e.End) { v = c[n - 1]; vt = e.End; break; }
                            double p = (t - e.time) / e.dur * (n - 1);
                            int k0 = (int)Math.Floor(p); int k1 = Math.Min(n - 1, k0 + 1);
                            return c[k0] + (c[k1] - c[k0]) * (p - k0);
                        }
                }
            }
            return v;
        }

        /// Egy kvantum értékei; igaz, ha az egész kvantumban állandó.
        public bool Fill(float[] dst, long f0, double sr, int n)
        {
            double t0 = f0 / sr, t1 = (f0 + n) / sr;
            bool active = false;
            foreach (var e in _ev) if (e.End >= t0 - 1.0 / sr && e.time <= t1 || e.type == Ev.TARGET && e.time <= t1) { active = true; break; }
            if (!active)
            {
                float v = (float)ValueAt(t0);
                for (int i = 0; i < n; i++) dst[i] = v;
                return true;
            }
            for (int i = 0; i < n; i++) dst[i] = (float)ValueAt((f0 + i) / sr);
            return false;
        }
    }
}
