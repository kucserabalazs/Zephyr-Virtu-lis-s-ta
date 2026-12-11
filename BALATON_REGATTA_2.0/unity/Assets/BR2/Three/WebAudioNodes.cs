// FILE: Assets/BR2/Three/WebAudioNodes.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: a WebAudio feldolgozó csomópontjai (Gain, Oscillator, BiquadFilter,
// AudioBufferSource, ConstantSource, StereoPanner, DynamicsCompressor, Delay, WaveShaper, Convolver).
// A képletek a WebAudio-specifikációt követik (Biquad: Audio EQ Cookbook a specifikáció Q-értelmezésével,
// StereoPanner: egyenletes teljesítményű pásztázás, WaveShaper: a specifikáció görbe-leképezése,
// Convolver: a specifikáció normalizálása, felosztott FFT-konvolúcióval).
// Szálkezelés: a főszálon állított tulajdonságok parancsként (context.Post) jutnak az audioszálra; a Process az audioszálon fut.
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    /// GainNode – a bemenet szorzása a gain paraméterrel (a-rate).
    public sealed class GainNode : AudioNode
    {
        public GainNode() : this(AudioContext.DefaultContext) { }
        internal GainNode(AudioContext c) : base(c)
        {
            gain = new AudioParam(c, this, 1, -WA.FLT_MAX, WA.FLT_MAX, false, false);
        }
        public AudioParam gain { get; }

        internal override bool Process(long q)
        {
            bool has = GatherInput(q);
            var g = gain.Pull(q);
            if (!has) return false;
            int ch = _in.ch;
            _out.Clear(ch);
            bool cst = gain._const;
            float g0 = g[0];
            for (int c = 0; c < ch; c++)
            {
                float[] src = _in.d[c], dst = _out.d[c];
                if (cst) { for (int i = 0; i < WA.Q; i++) dst[i] = src[i] * g0; }
                else { for (int i = 0; i < WA.Q; i++) dst[i] = src[i] * g[i]; }
            }
            return true;
        }
    }

    /// OscillatorNode – type: "sine" | "square" | "sawtooth" | "triangle" | "custom" (sávkorlátozott hullámformák, mint a böngésző).
    public sealed class OscillatorNode : AudioScheduledSourceNode
    {
        private string _type = "sine";
        private PeriodicWave _rWave;
        private double _phase;

        public OscillatorNode() : this(AudioContext.DefaultContext) { }
        internal OscillatorNode(AudioContext c) : base(c)
        {
            double ny = c._sr / 2;
            frequency = new AudioParam(c, this, 440, -ny, ny, false, false);
            detune = new AudioParam(c, this, 0, -153600, 153600, false, false);
            _rWave = PeriodicWave.Builtin("sine", c._sr);
        }

        public string type
        {
            get { return _type; }
            set
            {
                if (value == "custom") throw WA.InvalidState("OscillatorNode.type: a \"custom\" csak setPeriodicWave-vel állítható.");
                if (value != "sine" && value != "square" && value != "sawtooth" && value != "triangle") return; // JS: érvénytelen enum → figyelmen kívül
                _type = value;
                var w = PeriodicWave.Builtin(value, context._sr);
                var n = this;
                context.Post(() => n._rWave = w);
            }
        }
        public AudioParam frequency { get; }
        public AudioParam detune { get; }
        public void setPeriodicWave(PeriodicWave wave)
        {
            if (wave == null) throw WA.TypeErr("setPeriodicWave: a hullám null.");
            _type = "custom";
            var w = wave.For(context._sr);
            var n = this;
            context.Post(() => n._rWave = w);
        }

        private static double Comp(float f, float d, double ny)
        {
            double r = f * Math.Pow(2, d / 1200.0);
            if (double.IsNaN(r) || double.IsInfinity(r)) return 0;
            if (r > ny) r = ny; else if (r < -ny) r = -ny;
            return r;
        }

        internal override bool Process(long q)
        {
            long f0 = context._rFrame;
            var fr = frequency.Pull(q);
            var dt = detune.Pull(q);
            int a, b;
            if (!Window(f0, out a, out b)) return false;
            _out.Clear(1);
            var o = _out.d[0];
            var w = _rWave;
            int N = w._N, mask = N - 1;
            double sr = context._sr, ny = sr / 2;
            bool cst = frequency._const && detune._const;
            float[] hi = null, lo = null;
            double fac = 0, f = 0;
            if (cst) { f = Comp(fr[0], dt[0], ny); w.Select(f, out hi, out lo, out fac); }
            for (int i = a; i < b; i++)
            {
                if (!cst) { f = Comp(fr[i], dt[i], ny); w.Select(f, out hi, out lo, out fac); }
                double pos = _phase * N;
                int i0 = (int)pos;
                double fp = pos - i0;
                i0 &= mask;
                int i1 = (i0 + 1) & mask;
                double h = hi[i0] + (hi[i1] - hi[i0]) * fp;
                double l = lo[i0] + (lo[i1] - lo[i0]) * fp;
                o[i] = (float)((1 - fac) * h + fac * l);
                _phase += f / sr;
                _phase -= Math.Floor(_phase);
            }
            EndOfQuantum(f0);
            return true;
        }
    }

    /// BiquadFilterNode – type: "lowpass" | "highpass" | "bandpass" | "lowshelf" | "highshelf" | "peaking" | "notch" | "allpass" (Audio EQ Cookbook, a specifikáció szerint).
    public sealed class BiquadFilterNode : AudioNode
    {
        private string _type = "lowpass";
        private int _rType;
        private readonly double[] _x1 = new double[2], _x2 = new double[2], _y1 = new double[2], _y2 = new double[2];
        private int _ch = 1;
        private bool _busy;

        public BiquadFilterNode() : this(AudioContext.DefaultContext) { }
        internal BiquadFilterNode(AudioContext c) : base(c)
        {
            frequency = new AudioParam(c, this, 350, 0, c._sr / 2, false, false);
            detune = new AudioParam(c, this, 0, -153600, 153600, false, false);
            Q = new AudioParam(c, this, 1, -WA.FLT_MAX, WA.FLT_MAX, false, false);
            gain = new AudioParam(c, this, 0, -WA.FLT_MAX, 1541, false, false);
        }

        public string type
        {
            get { return _type; }
            set
            {
                int t = TypeCode(value);
                if (t < 0) return;
                _type = value;
                var n = this;
                context.Post(() => n._rType = t);
            }
        }
        public AudioParam frequency { get; }
        public AudioParam detune { get; }
        public AudioParam Q { get; }
        public AudioParam gain { get; }

        private static int TypeCode(string s)
        {
            switch (s)
            {
                case "lowpass": return 0;
                case "highpass": return 1;
                case "bandpass": return 2;
                case "lowshelf": return 3;
                case "highshelf": return 4;
                case "peaking": return 5;
                case "notch": return 6;
                case "allpass": return 7;
                default: return -1;
            }
        }

        /// Normalizált együtthatók (a0 = 1) – a specifikáció képletei.
        private static void Coef(int type, double f, double det, double Qv, double G, double sr,
                                 out double b0, out double b1, out double b2, out double a1, out double a2)
        {
            double ny = sr / 2;
            double F0 = f * Math.Pow(2, det / 1200.0);
            double nf = F0 / ny;
            if (double.IsNaN(nf)) nf = 0;
            // BR2-TODO: a 0 és Nyquist határesetek a böngészőben külön ágon futnak; itt a sávhatárra szorítva közelítünk.
            if (nf < 1e-6) nf = 1e-6; else if (nf > 1 - 1e-6) nf = 1 - 1e-6;
            double w0 = Math.PI * nf;
            double cw = Math.Cos(w0), sw = Math.Sin(w0);
            double A = Math.Pow(10, G / 40.0);
            double qq = Qv > 1e-4 ? Qv : 1e-4;
            double aQ = sw / (2 * qq);
            double aQdB = sw / (2 * Math.Pow(10, Qv / 20.0));
            double aS = sw / 2 * Math.Sqrt((A + 1 / A) * (1 / 1.0 - 1) + 2);
            double sA = Math.Sqrt(A);
            double B0, B1, B2, A0, A1, A2;
            switch (type)
            {
                case 1:
                    B0 = (1 + cw) / 2; B1 = -(1 + cw); B2 = (1 + cw) / 2; A0 = 1 + aQdB; A1 = -2 * cw; A2 = 1 - aQdB; break;
                case 2:
                    B0 = aQ; B1 = 0; B2 = -aQ; A0 = 1 + aQ; A1 = -2 * cw; A2 = 1 - aQ; break;
                case 3:
                    B0 = A * ((A + 1) - (A - 1) * cw + 2 * aS * sA);
                    B1 = 2 * A * ((A - 1) - (A + 1) * cw);
                    B2 = A * ((A + 1) - (A - 1) * cw - 2 * aS * sA);
                    A0 = (A + 1) + (A - 1) * cw + 2 * aS * sA;
                    A1 = -2 * ((A - 1) + (A + 1) * cw);
                    A2 = (A + 1) + (A - 1) * cw - 2 * aS * sA; break;
                case 4:
                    B0 = A * ((A + 1) + (A - 1) * cw + 2 * aS * sA);
                    B1 = -2 * A * ((A - 1) + (A + 1) * cw);
                    B2 = A * ((A + 1) + (A - 1) * cw - 2 * aS * sA);
                    A0 = (A + 1) - (A - 1) * cw + 2 * aS * sA;
                    A1 = 2 * ((A - 1) - (A + 1) * cw);
                    A2 = (A + 1) - (A - 1) * cw - 2 * aS * sA; break;
                case 5:
                    B0 = 1 + aQ * A; B1 = -2 * cw; B2 = 1 - aQ * A; A0 = 1 + aQ / A; A1 = -2 * cw; A2 = 1 - aQ / A; break;
                case 6:
                    B0 = 1; B1 = -2 * cw; B2 = 1; A0 = 1 + aQ; A1 = -2 * cw; A2 = 1 - aQ; break;
                case 7:
                    B0 = 1 - aQ; B1 = -2 * cw; B2 = 1 + aQ; A0 = 1 + aQ; A1 = -2 * cw; A2 = 1 - aQ; break;
                default:
                    B0 = (1 - cw) / 2; B1 = 1 - cw; B2 = (1 - cw) / 2; A0 = 1 + aQdB; A1 = -2 * cw; A2 = 1 - aQdB; break;
            }
            b0 = B0 / A0; b1 = B1 / A0; b2 = B2 / A0; a1 = A1 / A0; a2 = A2 / A0;
            if (double.IsNaN(b0 + b1 + b2 + a1 + a2) || double.IsInfinity(b0 + b1 + b2 + a1 + a2))
            { b0 = 1; b1 = 0; b2 = 0; a1 = 0; a2 = 0; }
        }

        internal override bool TailBusy => _busy;

        internal override bool Process(long q)
        {
            bool has = GatherInput(q);
            var fv = frequency.Pull(q); var dv = detune.Pull(q); var qv = Q.Pull(q); var gv = gain.Pull(q);
            if (has) _ch = _in.ch >= 2 ? 2 : 1; // BR2-TODO: 2-nél több csatornából csak az első kettő szűrődik
            else if (!_busy)
            {
                for (int c = 0; c < 2; c++) { _x1[c] = _x2[c] = _y1[c] = _y2[c] = 0; }
                return false;
            }
            _out.Clear(_ch);
            double sr = context._sr;
            int t = _rType;
            bool cst = frequency._const && detune._const && Q._const && gain._const;
            double b0, b1, b2, a1, a2;
            Coef(t, fv[0], dv[0], qv[0], gv[0], sr, out b0, out b1, out b2, out a1, out a2);
            double mx = 0;
            for (int c = 0; c < _ch; c++)
            {
                float[] src = has ? _in.d[c < _in.ch ? c : 0] : null;
                float[] dst = _out.d[c];
                double x1 = _x1[c], x2 = _x2[c], y1 = _y1[c], y2 = _y2[c];
                for (int i = 0; i < WA.Q; i++)
                {
                    if (!cst) Coef(t, fv[i], dv[i], qv[i], gv[i], sr, out b0, out b1, out b2, out a1, out a2);
                    double x = src != null ? src[i] : 0;
                    double y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
                    if (double.IsNaN(y) || double.IsInfinity(y)) y = 0;
                    x2 = x1; x1 = x; y2 = y1; y1 = y;
                    dst[i] = (float)y;
                }
                _x1[c] = x1; _x2[c] = x2; _y1[c] = y1; _y2[c] = y2;
                mx = Math.Max(mx, Math.Max(Math.Max(Math.Abs(x1), Math.Abs(x2)), Math.Max(Math.Abs(y1), Math.Abs(y2))));
            }
            _busy = mx > 1e-7;
            return true;
        }

        public void getFrequencyResponse(float[] frequencyHz, float[] magResponse, float[] phaseResponse)
        {
            if (frequencyHz == null || magResponse == null || phaseResponse == null) throw WA.TypeErr("getFrequencyResponse: null tömb.");
            if (magResponse.Length != frequencyHz.Length || phaseResponse.Length != frequencyHz.Length)
                throw WA.InvalidAccess("getFrequencyResponse: a tömbök hossza eltér.");
            double sr = context._sr, ny = sr / 2;
            double b0, b1, b2, a1, a2;
            Coef(TypeCode(_type), frequency.value, detune.value, Q.value, gain.value, sr, out b0, out b1, out b2, out a1, out a2);
            for (int i = 0; i < frequencyHz.Length; i++)
            {
                double f = frequencyHz[i];
                if (!(f >= 0 && f <= ny)) { magResponse[i] = float.NaN; phaseResponse[i] = float.NaN; continue; }
                double w = 2 * Math.PI * f / sr;
                double c1 = Math.Cos(w), s1 = -Math.Sin(w), c2 = Math.Cos(2 * w), s2 = -Math.Sin(2 * w);
                double nr = b0 + b1 * c1 + b2 * c2, ni = b1 * s1 + b2 * s2;
                double dr = 1 + a1 * c1 + a2 * c2, di = a1 * s1 + a2 * s2;
                double den = dr * dr + di * di;
                double hr = (nr * dr + ni * di) / den, hi = (ni * dr - nr * di) / den;
                magResponse[i] = (float)Math.Sqrt(hr * hr + hi * hi);
                phaseResponse[i] = (float)Math.Atan2(hi, hr);
            }
        }
    }

    /// AudioBufferSourceNode – buffer lejátszása (loop, playbackRate).
    public sealed class AudioBufferSourceNode : AudioScheduledSourceNode
    {
        private AudioBuffer _mBuf;
        private bool _bufSet;
        private bool _mLoop;
        private double _mLs, _mLe;
        private AudioBuffer _rBuf;
        private bool _rLoop;
        private double _rLs, _rLe;
        private bool _inited;
        private double _pos, _played;

        public AudioBufferSourceNode() : this(AudioContext.DefaultContext) { }
        internal AudioBufferSourceNode(AudioContext c) : base(c)
        {
            playbackRate = new AudioParam(c, this, 1, -WA.FLT_MAX, WA.FLT_MAX, true, true);
            detune = new AudioParam(c, this, 0, -WA.FLT_MAX, WA.FLT_MAX, true, true);
        }

        public AudioBuffer buffer
        {
            get { return _mBuf; }
            set
            {
                if (value != null)
                {
                    if (_bufSet) throw WA.InvalidState("AudioBufferSourceNode.buffer: csak egyszer állítható.");
                    _bufSet = true;
                }
                _mBuf = value;
                var n = this; var b = value;
                context.Post(() => n._rBuf = b);
            }
        }
        public bool loop
        {
            get { return _mLoop; }
            set { _mLoop = value; var n = this; context.Post(() => n._rLoop = value); }
        }
        public double loopStart
        {
            get { return _mLs; }
            set { if (!WA.Finite(value)) throw WA.TypeErr("loopStart: nem véges szám."); _mLs = value; var n = this; context.Post(() => n._rLs = value); }
        }
        public double loopEnd
        {
            get { return _mLe; }
            set { if (!WA.Finite(value)) throw WA.TypeErr("loopEnd: nem véges szám."); _mLe = value; var n = this; context.Post(() => n._rLe = value); }
        }
        public AudioParam playbackRate { get; }
        public AudioParam detune { get; }
        /// start(mikor, eltolás, hossz).
        public void start(double when, double offset, double? duration = null) { StartCore(when, offset, duration); }

        internal override bool Process(long q)
        {
            long f0 = context._rFrame;
            var pr = playbackRate.Pull(q);
            var dt = detune.Pull(q);
            int a, b;
            if (!Window(f0, out a, out b)) return false;
            var buf = _rBuf;
            if (buf == null) { EndOfQuantum(f0); return false; }
            // BR2-TODO: 2-nél több csatornás pufferből csak az első kettő szól.
            int nc = Math.Min(buf.numberOfChannels, 2);
            _out.Clear(nc);
            double bsr = buf.sampleRate;
            int len = buf.length;
            double rate = pr[0] * Math.Pow(2, dt[0] / 1200.0) * bsr / context._sr;
            if (double.IsNaN(rate) || double.IsInfinity(rate)) rate = 0;
            bool lp = _rLoop;
            double ls = 0, le = len;
            if (lp && _rLs >= 0 && _rLe > 0 && _rLs < _rLe)
            {
                ls = Math.Max(0, Math.Min(_rLs * bsr, len));
                le = Math.Max(0, Math.Min(_rLe * bsr, len));
                if (le <= ls) { ls = 0; le = len; }
            }
            double span = le - ls;
            if (!_inited)
            {
                _inited = true;
                double off = _rOffset * bsr;
                if (off > len) off = len;
                _pos = off;
            }
            double maxPlay = _rDur >= 0 ? _rDur * bsr : double.PositiveInfinity;
            bool ended = false;
            int iLe = (int)Math.Ceiling(le), iLs = (int)ls;
            for (int i = a; i < b; i++)
            {
                if (lp && span > 0)
                {
                    if (_pos >= le) _pos = ls + (_pos - le) % span;
                    else if (_pos < ls && rate < 0) _pos = le - (ls - _pos) % span;
                }
                else if (_pos >= len || _pos < 0) { ended = true; break; }
                if (_played >= maxPlay) { ended = true; break; }
                int k = (int)Math.Floor(_pos);
                if (k < 0) k = 0; else if (k >= len) k = len - 1;
                double fp = _pos - k;
                int k1 = k + 1;
                if (lp && k1 >= iLe) k1 = iLs;
                for (int c = 0; c < nc; c++)
                {
                    float[] d = buf._ch[c];
                    double s0 = d[k];
                    double s1 = k1 < len ? d[k1] : 0;
                    _out.d[c][i] = (float)(s0 + (s1 - s0) * fp);
                }
                _pos += rate;
                _played += Math.Abs(rate);
            }
            if (ended) Finish(); else EndOfQuantum(f0);
            return true;
        }
    }

    /// ConstantSourceNode – állandó (offset) jel.
    public sealed class ConstantSourceNode : AudioScheduledSourceNode
    {
        public ConstantSourceNode() : this(AudioContext.DefaultContext) { }
        internal ConstantSourceNode(AudioContext c) : base(c)
        {
            offset = new AudioParam(c, this, 1, -WA.FLT_MAX, WA.FLT_MAX, false, false);
        }
        public AudioParam offset { get; }

        internal override bool Process(long q)
        {
            long f0 = context._rFrame;
            var v = offset.Pull(q);
            int a, b;
            if (!Window(f0, out a, out b)) return false;
            _out.Clear(1);
            var o = _out.d[0];
            for (int i = a; i < b; i++) o[i] = v[i];
            EndOfQuantum(f0);
            return true;
        }
    }

    /// StereoPannerNode – egyenletes teljesítményű pásztázás (specifikáció szerint).
    public sealed class StereoPannerNode : AudioNode
    {
        public StereoPannerNode() : this(AudioContext.DefaultContext) { }
        internal StereoPannerNode(AudioContext c) : base(c)
        {
            _cc = 2;
            _mode = WA.CM_CLAMPED;
            pan = new AudioParam(c, this, 0, -1, 1, false, false);
        }
        public AudioParam pan { get; }

        internal override void CheckChannelCount(int v)
        {
            if (v < 1 || v > 2) throw WA.NotSupported("StereoPannerNode.channelCount: legfeljebb 2.");
        }

        internal override bool Process(long q)
        {
            bool has = GatherInput(q);
            var p = pan.Pull(q);
            if (!has) return false;
            _out.Clear(2);
            float[] oL = _out.d[0], oR = _out.d[1];
            const double H = Math.PI / 2;
            if (_in.ch == 1)
            {
                float[] x = _in.d[0];
                for (int i = 0; i < WA.Q; i++)
                {
                    double t = (p[i] + 1) / 2;
                    oL[i] = (float)(x[i] * Math.Cos(t * H));
                    oR[i] = (float)(x[i] * Math.Sin(t * H));
                }
            }
            else
            {
                float[] l = _in.d[0], r = _in.d[1];
                for (int i = 0; i < WA.Q; i++)
                {
                    double pv = p[i];
                    if (pv <= 0)
                    {
                        double t = pv + 1;
                        oL[i] = (float)(l[i] + r[i] * Math.Cos(t * H));
                        oR[i] = (float)(r[i] * Math.Sin(t * H));
                    }
                    else
                    {
                        double t = pv;
                        oL[i] = (float)(l[i] * Math.Cos(t * H));
                        oR[i] = (float)(r[i] + l[i] * Math.Sin(t * H));
                    }
                }
            }
            return true;
        }
    }

    /// DynamicsCompressorNode – lágy térdes kompresszor 6 ms előretekintéssel és a specifikáció szerinti felhúzó erősítéssel.
    /// BR2-TODO: a böngésző (Chromium) adaptív felengedési görbéje itt egyszerű exponenciális simítás.
    public sealed class DynamicsCompressorNode : AudioNode
    {
        private long _redBits;
        private double _env;
        private readonly float[][] _la = new float[2][];
        private readonly int _laN;
        private int _w;
        private int _silent;
        private int _ch = 1;

        public DynamicsCompressorNode() : this(AudioContext.DefaultContext) { }
        internal DynamicsCompressorNode(AudioContext c) : base(c)
        {
            _cc = 2;
            _mode = WA.CM_CLAMPED;
            threshold = new AudioParam(c, this, -24, -100, 0, true, true);
            knee = new AudioParam(c, this, 30, 0, 40, true, true);
            ratio = new AudioParam(c, this, 12, 1, 20, true, true);
            attack = new AudioParam(c, this, 0.003, 0, 1, true, true);
            release = new AudioParam(c, this, 0.25, 0, 1, true, true);
            _laN = Math.Max(1, (int)Math.Round(0.006 * c._sr));
            _la[0] = new float[_laN + 1];
            _la[1] = new float[_laN + 1];
        }
        public AudioParam threshold { get; }
        public AudioParam knee { get; }
        public AudioParam ratio { get; }
        public AudioParam attack { get; }
        public AudioParam release { get; }
        public double reduction => WA.ReadD(ref _redBits);

        internal override void CheckChannelCount(int v)
        {
            if (v < 1 || v > 2) throw WA.NotSupported("DynamicsCompressorNode.channelCount: legfeljebb 2.");
        }

        private static double Gr(double xdB, double T, double K, double R)
        {
            if (xdB < T) return 0;
            double y;
            if (K > 0 && xdB < T + K) y = xdB + (1 / R - 1) * (xdB - T) * (xdB - T) / (2 * K);
            else y = T + K + (1 / R - 1) * K / 2 + (xdB - T - K) / R;
            return y - xdB;
        }

        private bool Idle => _silent >= _laN + WA.Q && _env > -0.01;
        internal override bool TailBusy => !Idle;

        internal override bool Process(long q)
        {
            bool has = GatherInput(q);
            double T = threshold.Pull(q)[0], K = knee.Pull(q)[0], R = ratio.Pull(q)[0], At = attack.Pull(q)[0], Re = release.Pull(q)[0];
            if (has) { _silent = 0; _ch = _in.ch >= 2 ? 2 : 1; }
            else
            {
                if (Idle) { _env = 0; WA.WriteD(ref _redBits, 0); return false; }
                _silent += WA.Q;
            }
            _out.Clear(_ch);
            double sr = context._sr;
            double makeup = -0.6 * Gr(0, T, K, R);
            double cA = Math.Exp(-1 / (Math.Max(At, 1e-4) * sr));
            double cR = Math.Exp(-1 / (Math.Max(Re, 1e-4) * sr));
            int n = _laN + 1;
            for (int i = 0; i < WA.Q; i++)
            {
                double pk = 0;
                for (int c = 0; c < _ch; c++)
                {
                    float x = has ? _in.d[c < _in.ch ? c : 0][i] : 0f;
                    _la[c][_w] = x;
                    double ax = Math.Abs(x);
                    if (ax > pk) pk = ax;
                }
                double xdB = pk > 1e-10 ? 20 * Math.Log10(pk) : -200;
                double tg = Gr(xdB, T, K, R);
                _env = tg < _env ? tg + (_env - tg) * cA : tg + (_env - tg) * cR;
                double g = Math.Pow(10, (_env + makeup) / 20);
                int rd = (_w + 1) % n;
                for (int c = 0; c < _ch; c++) _out.d[c][i] = (float)(_la[c][rd] * g);
                _w = (_w + 1) % n;
            }
            WA.WriteD(ref _redBits, _env);
            return true;
        }
    }

    /// DelayNode – lineárisan interpolált késleltetés (a-rate delayTime, 0..maxDelayTime).
    public sealed class DelayNode : AudioNode
    {
        private readonly float[][] _buf = new float[2][];
        private readonly int _len;
        private int _w;
        private int _silent;
        private int _ch = 1;

        public DelayNode() : this(AudioContext.DefaultContext, 1) { }
        internal DelayNode(AudioContext c, double maxDelayTime) : base(c)
        {
            if (!(maxDelayTime > 0 && maxDelayTime < 180)) throw WA.NotSupported("createDelay: a maxDelayTime 0 és 180 s között lehet.");
            delayTime = new AudioParam(c, this, 0, 0, maxDelayTime, false, false);
            _len = (int)Math.Ceiling(maxDelayTime * c._sr) + WA.Q + 2;
            _buf[0] = new float[_len];
            _buf[1] = new float[_len];
            _silent = _len;
        }
        public AudioParam delayTime { get; }

        internal override bool TailBusy => _silent < _len;

        internal override bool Process(long q)
        {
            bool has = GatherInput(q);
            var dv = delayTime.Pull(q);
            if (has) { _silent = 0; _ch = _in.ch >= 2 ? 2 : 1; }
            else
            {
                if (_silent >= _len) return false;
                _silent += WA.Q;
            }
            _out.Clear(_ch);
            double sr = context._sr;
            for (int i = 0; i < WA.Q; i++)
            {
                double rp = _w - dv[i] * sr;
                while (rp < 0) rp += _len;
                int k = (int)rp;
                if (k >= _len) k -= _len;
                double fp = rp - Math.Floor(rp);
                int k1 = k + 1 == _len ? 0 : k + 1;
                for (int c = 0; c < _ch; c++)
                {
                    var bf = _buf[c];
                    bf[_w] = has ? _in.d[c < _in.ch ? c : 0][i] : 0f;
                    _out.d[c][i] = (float)(bf[k] + (bf[k1] - bf[k]) * fp);
                }
                _w = _w + 1 == _len ? 0 : _w + 1;
            }
            return true;
        }
    }

    /// WaveShaperNode – oversample: "none" | "2x" | "4x".
    /// BR2-TODO: a túlmintavételezés (2x/4x) nincs megvalósítva, mindig "none" szerint számol.
    public sealed class WaveShaperNode : AudioNode
    {
        private float[] _mCurve;
        private float[] _rCurve;
        private string _os = "none";

        public WaveShaperNode() : this(AudioContext.DefaultContext) { }
        internal WaveShaperNode(AudioContext c) : base(c) { }

        public float[] curve
        {
            get { return _mCurve; }
            set
            {
                float[] cp = null;
                if (value != null)
                {
                    if (value.Length < 2) throw WA.InvalidState("WaveShaperNode.curve: legalább 2 elem kell.");
                    cp = (float[])value.Clone();
                }
                _mCurve = value;
                var n = this;
                context.Post(() => n._rCurve = cp);
            }
        }
        public string oversample
        {
            get { return _os; }
            set { if (value == "none" || value == "2x" || value == "4x") _os = value; }
        }

        internal override bool Process(long q)
        {
            if (!GatherInput(q)) return false;
            int ch = _in.ch;
            _out.Clear(ch);
            var cv = _rCurve;
            for (int c = 0; c < ch; c++)
            {
                float[] src = _in.d[c], dst = _out.d[c];
                if (cv == null) { Array.Copy(src, dst, WA.Q); continue; }
                int n = cv.Length;
                for (int i = 0; i < WA.Q; i++)
                {
                    double v = (n - 1) / 2.0 * (src[i] + 1);
                    float y;
                    if (!(v >= 0)) y = cv[0];
                    else if (v >= n - 1) y = cv[n - 1];
                    else
                    {
                        int k = (int)v;
                        double f = v - k;
                        y = (float)((1 - f) * cv[k] + f * cv[k + 1]);
                    }
                    dst[i] = y;
                }
            }
            return true;
        }
    }

    /// ConvolverNode – egyenletesen felosztott FFT-konvolúció (128 mintás blokkok), a specifikáció normalizálásával.
    public sealed class ConvolverNode : AudioNode
    {
        private const int B = WA.Q;
        private const int NF = 2 * WA.Q;

        private sealed class Kernel
        {
            public int nch, P, len;
            public float[][][] hr, hi; // [IR-csatorna][partíció][NF]
        }

        private sealed class St
        {
            public readonly float[] prev = new float[B];
            public float[][] xr, xi;
            public int head;
            public St(int P)
            {
                xr = new float[P][]; xi = new float[P][];
                for (int p = 0; p < P; p++) { xr[p] = new float[NF]; xi[p] = new float[NF]; }
            }
        }

        private AudioBuffer _mBuf;
        private bool _norm = true;
        private Kernel _rK;
        private St[] _st;
        private int _silent;
        private int _lastIn = 1;
        private readonly float[] _yr = new float[NF], _yi = new float[NF];
        private static readonly float[] s_zero = new float[B];

        public ConvolverNode() : this(AudioContext.DefaultContext) { }
        internal ConvolverNode(AudioContext c) : base(c)
        {
            _cc = 2;
            _mode = WA.CM_CLAMPED;
        }

        internal override void CheckChannelCount(int v)
        {
            if (v < 1 || v > 2) throw WA.NotSupported("ConvolverNode.channelCount: legfeljebb 2.");
        }

        public AudioBuffer buffer
        {
            get { return _mBuf; }
            set
            {
                Kernel k = null;
                if (value != null)
                {
                    int nc = value.numberOfChannels;
                    if (nc != 1 && nc != 2 && nc != 4) throw WA.NotSupported("ConvolverNode.buffer: 1, 2 vagy 4 csatorna lehet.");
                    if (Math.Abs(value.sampleRate - context._sr) > 1e-6) throw WA.NotSupported("ConvolverNode.buffer: a mintavétel eltér a kontextusétól.");
                    k = Build(value, _norm);
                }
                _mBuf = value;
                var n = this;
                context.Post(() => { n._rK = k; n._st = k == null ? null : new[] { new St(k.P), new St(k.P) }; n._silent = 0; });
            }
        }
        /// normalize – a következő buffer-beállításra hat (specifikáció).
        public bool normalize
        {
            get { return _norm; }
            set { _norm = value; }
        }

        private static Kernel Build(AudioBuffer buf, bool norm)
        {
            int nc = buf.numberOfChannels, len = buf.length;
            double scale = 1;
            if (norm)
            {
                double pw = 0;
                for (int c = 0; c < nc; c++) { var d = buf._ch[c]; for (int i = 0; i < len; i++) pw += (double)d[i] * d[i]; }
                pw = Math.Sqrt(pw / (nc * len));
                if (!(pw >= 0.000125) || double.IsInfinity(pw)) pw = 0.000125;
                scale = 1 / pw;
                scale *= 0.00125;
                scale *= 44100 / buf.sampleRate;
                if (nc == 4) scale *= 0.5;
            }
            int P = (len + B - 1) / B;
            var k = new Kernel { nch = nc, P = P, len = len, hr = new float[nc][][], hi = new float[nc][][] };
            for (int c = 0; c < nc; c++)
            {
                k.hr[c] = new float[P][]; k.hi[c] = new float[P][];
                var d = buf._ch[c];
                for (int p = 0; p < P; p++)
                {
                    var re = new float[NF]; var im = new float[NF];
                    int o = p * B;
                    for (int i = 0; i < B && o + i < len; i++) re[i] = (float)(d[o + i] * scale);
                    Fft(re, im, false);
                    k.hr[c][p] = re; k.hi[c][p] = im;
                }
            }
            return k;
        }

        private static void Feed(St s, float[] x, int P)
        {
            s.head = (s.head + 1) % P;
            var re = s.xr[s.head]; var im = s.xi[s.head];
            for (int i = 0; i < B; i++) { re[i] = s.prev[i]; re[B + i] = x[i]; im[i] = 0; im[B + i] = 0; }
            Array.Copy(x, s.prev, B);
            Fft(re, im, false);
        }

        /// Egy (bemenet, IR-csatorna) pár konvolúciója, hozzáadva dst-hez.
        private void Conv(St s, Kernel K, int ir, float[] dst)
        {
            Array.Clear(_yr, 0, NF);
            Array.Clear(_yi, 0, NF);
            int P = K.P;
            for (int p = 0; p < P; p++)
            {
                int idx = s.head - p; if (idx < 0) idx += P;
                float[] xr = s.xr[idx], xi = s.xi[idx], hr = K.hr[ir][p], hi = K.hi[ir][p];
                for (int k = 0; k < NF; k++)
                {
                    _yr[k] += xr[k] * hr[k] - xi[k] * hi[k];
                    _yi[k] += xr[k] * hi[k] + xi[k] * hr[k];
                }
            }
            Fft(_yr, _yi, true);
            const float inv = 1f / NF;
            for (int i = 0; i < B; i++) dst[i] += _yr[B + i] * inv;
        }

        internal override bool TailBusy { get { var k = _rK; return k != null && _silent < k.len + 2 * B; } }

        internal override bool Process(long q)
        {
            bool has = GatherInput(q);
            var K = _rK;
            if (K == null) return false;
            if (has) _silent = 0;
            else
            {
                if (_silent >= K.len + 2 * B) return false;
                _silent += B;
            }
            int inCh = has ? (_in.ch >= 2 ? 2 : 1) : _lastIn;
            _lastIn = inCh;
            float[] xl = has ? _in.d[0] : s_zero;
            float[] xr = has ? (_in.ch >= 2 ? _in.d[1] : _in.d[0]) : s_zero;
            var sL = _st[0]; var sR = inCh >= 2 ? _st[1] : _st[0];
            Feed(_st[0], xl, K.P);
            if (inCh >= 2) Feed(_st[1], xr, K.P);
            if (K.nch == 1)
            {
                _out.Clear(inCh);
                Conv(sL, K, 0, _out.d[0]);
                if (inCh >= 2) Conv(sR, K, 0, _out.d[1]);
            }
            else if (K.nch == 2)
            {
                _out.Clear(2);
                Conv(sL, K, 0, _out.d[0]);
                Conv(sR, K, 1, _out.d[1]);
            }
            else
            {
                _out.Clear(2);
                Conv(sL, K, 0, _out.d[0]);
                Conv(sR, K, 2, _out.d[0]);
                Conv(sL, K, 1, _out.d[1]);
                Conv(sR, K, 3, _out.d[1]);
            }
            return true;
        }

        // ---- saját radix-2 FFT (NF = 256)
        private static readonly float[] s_cos = new float[NF / 2], s_sin = new float[NF / 2];
        private static readonly int[] s_rev = new int[NF];
        static ConvolverNode()
        {
            for (int t = 0; t < NF / 2; t++) { s_cos[t] = (float)Math.Cos(2 * Math.PI * t / NF); s_sin[t] = (float)Math.Sin(2 * Math.PI * t / NF); }
            int bits = 0; while ((1 << bits) < NF) bits++;
            for (int i = 0; i < NF; i++)
            {
                int r = 0;
                for (int b = 0; b < bits; b++) if ((i & (1 << b)) != 0) r |= 1 << (bits - 1 - b);
                s_rev[i] = r;
            }
        }

        private static void Fft(float[] re, float[] im, bool inv)
        {
            for (int i = 0; i < NF; i++)
            {
                int j = s_rev[i];
                if (j > i) { float t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
            }
            for (int size = 2; size <= NF; size <<= 1)
            {
                int half = size >> 1, step = NF / size;
                for (int i = 0; i < NF; i += size)
                {
                    for (int k = 0; k < half; k++)
                    {
                        int t = k * step;
                        float wr = s_cos[t], wi = inv ? s_sin[t] : -s_sin[t];
                        int a = i + k, b = a + half;
                        float xr = re[b] * wr - im[b] * wi;
                        float xi = re[b] * wi + im[b] * wr;
                        re[b] = re[a] - xr; im[b] = im[a] - xi;
                        re[a] += xr; im[a] += xi;
                    }
                }
            }
        }
    }
}
