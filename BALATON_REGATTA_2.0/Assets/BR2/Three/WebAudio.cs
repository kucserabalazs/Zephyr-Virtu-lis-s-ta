// FILE: Assets/BR2/Three/WebAudio.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: WebAudio (T.ac()) saját szintetizátorral, Unity OnAudioFilterRead fölött.
// A csomópontgráf, a paraméter-időzítés (setValueAtTime/…Ramp…/setTargetAtTime) és a szűrők a WebAudio-specifikáció képleteit követik.
// Az idő (currentTime) az audioszál mintaszámlálójából jön, másodpercben, mint a böngészőben.
// Szálkezelés: a főszál minden módosítást parancsként (Action) egy sorba tesz; az audioszál minden 128 mintás
// renderkvantum elején, érkezési sorrendben hajtja végre őket. A főszál felé menő események (onended, onstatechange)
// egy másik sorban várnak, ezeket a WebAudioOutput.Update üríti a főszálon.
// A gráf kiértékelése húzásos (a kimenet felől), kvantumonként csomópontonként egyszer. A befejeződött források és az
// elnémult, bemenet nélküli csomópontok automatikusan lekapcsolódnak (a böngésző szemétgyűjtésének megfelelője),
// és új bemenet csatlakoztatásakor maguktól visszakapcsolódnak.
using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Threading;

namespace Zephyr.BR2.Three
{
    /// AudioContext.
    public class AudioContext
    {
        // ---- az utoljára létrehozott kontextus (a paraméter nélküli csomópont-konstruktorokhoz)
        internal static AudioContext s_last;
        internal static AudioContext DefaultContext
        {
            get { var c = s_last; return c ?? new AudioContext(); }
        }

        internal readonly double _sr;
        private readonly double _baseLatency;
        private readonly ConcurrentQueue<Action> _cmd = new ConcurrentQueue<Action>();
        private readonly ConcurrentQueue<Action> _mainQ = new ConcurrentQueue<Action>();
        private long _frames;
        private volatile int _state; // 0 suspended, 1 running, 2 closed
        internal volatile WebAudioOutput _output;
        private readonly object _renderLock = new object();

        // ---- audioszál-oldali állapot
        internal long _rFrame;
        internal long _rQ;
        internal double _rNow;
        internal readonly List<AudioScheduledSourceNode> _live = new List<AudioScheduledSourceNode>();
        private readonly float[] _qL = new float[WA.Q];
        private readonly float[] _qR = new float[WA.Q];
        private int _qPos = WA.Q;

        public AudioContext(JsObj options = null)
        {
            double sr = 0;
            try { sr = UnityEngine.AudioSettings.outputSampleRate; } catch (Exception) { }
            if (!(sr > 0)) sr = 48000;
            // BR2-TODO: az options.sampleRate / latencyHint nincs figyelembe véve – a kontextus mindig az eszköz mintavételével fut.
            _sr = sr;
            double bl = 256.0 / sr;
            try
            {
                int len, num;
                UnityEngine.AudioSettings.GetDSPBufferSize(out len, out num);
                if (len > 0) bl = len / sr;
            }
            catch (Exception) { }
            _baseLatency = bl;
            destination = new AudioDestinationNode(this);
            _state = 1;
            s_last = this;
            // A böngészőben a kontextus magától szól: itt egy rejtett kimenet jön létre, amit a BR2Main saját
            // WebAudioOutput-ja (ha beállítja a context mezőt) átvesz.
            try { WebAudioOutput.CreateAuto(this); } catch (Exception) { }
        }

        /// Másodperc a kontextus indulása óta (audioidő).
        public double currentTime => Interlocked.Read(ref _frames) / _sr;
        public double sampleRate => _sr;
        /// "suspended" | "running" | "closed".
        public string state
        {
            get
            {
                switch (_state)
                {
                    case 0: return "suspended";
                    case 1: return "running";
                    default: return "closed";
                }
            }
        }
        public AudioDestinationNode destination { get; }
        public double baseLatency => _baseLatency;
        public Action onstatechange;
        public GainNode createGain() { return new GainNode(this); }
        public OscillatorNode createOscillator() { return new OscillatorNode(this); }
        public BiquadFilterNode createBiquadFilter() { return new BiquadFilterNode(this); }
        public AudioBufferSourceNode createBufferSource() { return new AudioBufferSourceNode(this); }
        public ConstantSourceNode createConstantSource() { return new ConstantSourceNode(this); }
        public StereoPannerNode createStereoPanner() { return new StereoPannerNode(this); }
        public DynamicsCompressorNode createDynamicsCompressor() { return new DynamicsCompressorNode(this); }
        public DelayNode createDelay(double maxDelayTime = 1) { return new DelayNode(this, maxDelayTime); }
        public WaveShaperNode createWaveShaper() { return new WaveShaperNode(this); }
        public ConvolverNode createConvolver() { return new ConvolverNode(this); }
        /// createBuffer(csatornák, hossz mintában, mintavétel) – a JS-számok miatt double paraméterek (egészre vágva).
        public AudioBuffer createBuffer(double numberOfChannels, double length, double sampleRate) { return new AudioBuffer(numberOfChannels, length, sampleRate); }
        public PeriodicWave createPeriodicWave(float[] real, float[] imag, JsObj constraints = null)
        {
            if (real == null || imag == null) throw WA.TypeErr("createPeriodicWave: a real és imag tömb kötelező.");
            if (real.Length != imag.Length) throw WA.IndexSize("createPeriodicWave: a real és imag hossza eltér.");
            if (real.Length < 2) throw WA.IndexSize("createPeriodicWave: legalább 2 együttható kell.");
            bool disable = false;
            if (constraints != null)
            {
                try { disable = constraints.truthy("disableNormalization"); } catch (Exception) { }
            }
            var a = new double[real.Length];
            var b = new double[imag.Length];
            for (int i = 0; i < a.Length; i++) { a[i] = real[i]; b[i] = imag[i]; }
            return new PeriodicWave(a, b, !disable, _sr);
        }
        public JsPromise<object> resume()
        {
            if (_state == 2) return Fail(WA.InvalidState("resume: a kontextus már le van zárva."));
            SetState(1);
            return Done();
        }
        public JsPromise<object> suspend()
        {
            if (_state == 2) return Fail(WA.InvalidState("suspend: a kontextus már le van zárva."));
            SetState(0);
            return Done();
        }
        public JsPromise<object> close()
        {
            if (_state == 2) return Fail(WA.InvalidState("close: a kontextus már le van zárva."));
            SetState(2);
            return Done();
        }

        // ================================================================== belső segédek
        private static JsPromise<object> Done()
        {
            var p = new JsPromise<object>();
            p.resolve(null);
            return p;
        }

        private static JsPromise<object> Fail(Exception e)
        {
            var p = new JsPromise<object>();
            p.reject(e);
            return p;
        }

        private void SetState(int s)
        {
            if (_state == s) return;
            _state = s;
            var self = this;
            PostMain(() => { var h = self.onstatechange; if (h != null) h(); });
        }

        /// Parancs az audioszálnak (sorrendtartó).
        internal void Post(Action a) { _cmd.Enqueue(a); }

        /// Esemény a főszálnak (WebAudioOutput.Update üríti).
        internal void PostMain(Action a) { _mainQ.Enqueue(a); }

        /// A főszál-események végrehajtása (csak főszálról).
        internal void DrainMain()
        {
            Action a;
            int guard = 0;
            while (guard++ < 10000 && _mainQ.TryDequeue(out a))
            {
                try { a(); } catch (Exception e) { UnityEngine.Debug.LogException(e); }
            }
        }

        private void DrainCmd()
        {
            Action a;
            while (_cmd.TryDequeue(out a))
            {
                try { a(); } catch (Exception e) { WA.LogErr(e); }
            }
        }

        /// Kimenet hozzárendelése (főszál). A kifejezetten beállított kimenet elsőbbséget élvez az automatikussal szemben.
        internal void BindOutput(WebAudioOutput o)
        {
            if (ReferenceEquals(o, null)) return;
            var old = _output;
            if (ReferenceEquals(old, o)) return;
            bool oldExists = !ReferenceEquals(old, null) && old != null;
            bool oldAlive = oldExists && old.isActiveAndEnabled;
            if (oldAlive && !old._auto) return;
            if (oldAlive && o._auto) return;
            _output = o;
            if (oldExists && old._auto) UnityEngine.Object.Destroy(old.gameObject);
        }

        internal void UnbindOutput(WebAudioOutput o)
        {
            if (ReferenceEquals(_output, o)) _output = null;
        }

        /// Az audioszál belépési pontja: a kért mennyiségű minta előállítása (128-as kvantumokban).
        internal void RenderInto(float[] data, int channels)
        {
            lock (_renderLock)
            {
                try
                {
                    if (channels < 1) return;
                    if (_state != 1)
                    {
                        _rNow = _rFrame / _sr;
                        DrainCmd();
                        Array.Clear(data, 0, data.Length);
                        return;
                    }
                    int frames = data.Length / channels;
                    int pos = 0;
                    while (pos < frames)
                    {
                        if (_qPos >= WA.Q) { RenderQuantum(); _qPos = 0; }
                        int n = Math.Min(WA.Q - _qPos, frames - pos);
                        for (int i = 0; i < n; i++)
                        {
                            float l = _qL[_qPos + i], r = _qR[_qPos + i];
                            int o = (pos + i) * channels;
                            if (channels == 1) data[o] = 0.5f * (l + r);
                            else
                            {
                                data[o] = l;
                                data[o + 1] = r;
                                for (int c = 2; c < channels; c++) data[o + c] = 0f;
                            }
                        }
                        pos += n;
                        _qPos += n;
                    }
                }
                catch (Exception e)
                {
                    WA.LogErr(e);
                    Array.Clear(data, 0, data.Length);
                }
            }
        }

        private void RenderQuantum()
        {
            _rNow = _rFrame / _sr;
            DrainCmd();
            long q = _rQ;
            Bus b = null;
            try { b = destination.Pull(q); } catch (Exception e) { WA.LogErr(e); }
            if (b == null)
            {
                Array.Clear(_qL, 0, WA.Q);
                Array.Clear(_qR, 0, WA.Q);
            }
            else
            {
                float[] s0 = b.d[0], s1 = b.ch > 1 ? b.d[1] : b.d[0];
                for (int i = 0; i < WA.Q; i++)
                {
                    _qL[i] = WA.San(s0[i]);
                    _qR[i] = WA.San(s1[i]);
                }
            }
            // A böngészőben a nem bekötött, de elindított források is „futnak” (idő, onended) – itt is.
            for (int i = _live.Count - 1; i >= 0; i--)
            {
                var s = _live[i];
                if (s._lastQ != q) s.Pull(q);
                if (s._finished)
                {
                    int last = _live.Count - 1;
                    _live[i] = _live[last];
                    _live.RemoveAt(last);
                }
            }
            _rFrame += WA.Q;
            _rQ++;
            Interlocked.Exchange(ref _frames, _rFrame);
        }
    }

    /// AudioNode közös ős.
    public abstract class AudioNode
    {
        public AudioContext context { get; }
        public int numberOfInputs => NIn;
        public int numberOfOutputs => NOut;
        public int channelCount
        {
            get { return _cc; }
            set { CheckChannelCount(value); _cc = value; }
        }

        // ---- közös (főszál) állapot
        internal volatile int _cc = 2;
        internal int _mode = WA.CM_MAX;
        internal readonly List<object> _mOuts = new List<object>();

        // ---- audioszál-oldali állapot
        internal readonly List<AudioNode> _inputs = new List<AudioNode>();
        internal readonly List<object> _routs = new List<object>();
        internal bool _rDetached;
        internal long _lastQ = -1;
        internal long _emptySinceQ = -1;
        private bool _inPull;
        private bool _active;
        internal readonly Bus _out = new Bus();
        internal readonly Bus _in = new Bus();
        private readonly List<Bus> _tmp = new List<Bus>(4);

        protected AudioNode() : this(AudioContext.DefaultContext) { }
        internal AudioNode(AudioContext ctx) { context = ctx; }

        internal virtual int NIn => 1;
        internal virtual int NOut => 1;
        internal virtual void CheckChannelCount(int v)
        {
            if (v < 1 || v > 32) throw WA.NotSupported("channelCount: érvénytelen érték " + v + ".");
        }
        /// Egy kvantum számítása a _out buszba; igaz, ha a csomópont aktívan szól.
        internal virtual bool Process(long q) { return false; }
        internal virtual int TailQuanta => 0;
        internal virtual bool TailBusy => false;

        /// connect(cél) – a célt adja vissza (láncolható, mint a JS).
        public AudioNode connect(AudioNode destination, int output = 0, int input = 0)
        {
            if (destination == null) throw WA.TypeErr("connect: a cél null.");
            if (!ReferenceEquals(destination.context, context)) throw WA.InvalidAccess("connect: a cél másik AudioContext-hez tartozik.");
            if (output < 0 || output >= NOut) throw WA.IndexSize("connect: érvénytelen kimenet-index " + output + ".");
            if (input < 0 || input >= destination.NIn) throw WA.IndexSize("connect: érvénytelen bemenet-index " + input + ".");
            if (!_mOuts.Contains(destination)) _mOuts.Add(destination);
            var s = this;
            var d = destination;
            context.Post(() => AudioGraph.ConnectNode(s, d));
            return destination;
        }
        /// connect(paraméter) – hangfrekvenciás moduláció.
        public void connect(AudioParam destination, int output = 0)
        {
            if (destination == null) throw WA.TypeErr("connect: a cél null.");
            if (!ReferenceEquals(destination._ctx, context)) throw WA.InvalidAccess("connect: a paraméter másik AudioContext-hez tartozik.");
            if (output < 0 || output >= NOut) throw WA.IndexSize("connect: érvénytelen kimenet-index " + output + ".");
            if (!_mOuts.Contains(destination)) _mOuts.Add(destination);
            var s = this;
            var p = destination;
            context.Post(() => AudioGraph.ConnectParam(s, p));
        }
        public void disconnect()
        {
            _mOuts.Clear();
            var s = this;
            context.Post(() => AudioGraph.DisconnectAll(s));
        }
        public void disconnect(AudioNode destination)
        {
            if (destination == null || !_mOuts.Remove(destination)) throw WA.InvalidAccess("disconnect: a csomópont nincs ehhez kötve.");
            var s = this;
            var d = destination;
            context.Post(() => AudioGraph.DisconnectNode(s, d));
        }
        public void disconnect(AudioParam destination)
        {
            if (destination == null || !_mOuts.Remove(destination)) throw WA.InvalidAccess("disconnect: a paraméter nincs ehhez kötve.");
            var s = this;
            var p = destination;
            context.Post(() => AudioGraph.DisconnectParam(s, p));
        }

        // ================================================================== audioszál
        /// A kimenet lekérése a q-adik kvantumra (gyorsítótárazva; körben a legutóbbi kimenetet adja).
        internal Bus Pull(long q)
        {
            if (_lastQ == q || _inPull) return _active ? _out : null;
            _inPull = true;
            bool act;
            try { act = Process(q); }
            catch (Exception e) { act = false; WA.LogErr(e); }
            _inPull = false;
            _active = act;
            _lastQ = q;
            if (_inputs.Count == 0) { if (_emptySinceQ < 0) _emptySinceQ = q; }
            else _emptySinceQ = -1;
            return act ? _out : null;
        }

        /// Lekapcsolható-e (a böngésző GC-jének megfelelője): bemenet nélkül, lecsengés után.
        internal virtual bool CanPrune()
        {
            return !_inPull && _inputs.Count == 0 && _emptySinceQ >= 0 && (_lastQ - _emptySinceQ) >= TailQuanta && !TailBusy;
        }

        /// A bemenetek összegzése a _in buszba (a WebAudio csatorna-szabályaival). Igaz, ha volt aktív bemenet.
        internal bool GatherInput(long q)
        {
            var tmp = _tmp;
            tmp.Clear();
            int maxCh = 0;
            for (int i = 0; i < _inputs.Count; i++)
            {
                var b = _inputs[i].Pull(q);
                if (b != null)
                {
                    tmp.Add(b);
                    if (b.ch > maxCh) maxCh = b.ch;
                }
            }
            for (int i = _inputs.Count - 1; i >= 0; i--)
            {
                var n = _inputs[i];
                if (n.CanPrune())
                {
                    _inputs.RemoveAt(i);
                    n._rDetached = true;
                }
            }
            int ch;
            if (_mode == WA.CM_EXPLICIT) ch = _cc;
            else if (tmp.Count == 0) ch = 1;
            else ch = _mode == WA.CM_CLAMPED ? Math.Min(maxCh, _cc) : maxCh;
            _in.Clear(ch);
            for (int i = 0; i < tmp.Count; i++) Bus.Mix(_in, tmp[i]);
            tmp.Clear();
            return maxCh > 0;
        }
    }

    /// AudioParam – időzített automatizálás a specifikáció szerint (a-rate / k-rate).
    public sealed class AudioParam
    {
        internal readonly AudioContext _ctx;
        internal readonly AudioNode _owner;
        private long _curBits;
        private int _mainSeq;
        private int _rSeq;
        private volatile bool _k;
        private readonly bool _fixed;
        internal readonly ParamTimeline _tl;
        internal readonly List<AudioNode> _inputs = new List<AudioNode>();
        private readonly float[] _vals = new float[WA.Q];
        private long _lastQ = -1;
        internal bool _const = true;

        public AudioParam() : this(AudioContext.DefaultContext, null, 0, -WA.FLT_MAX, WA.FLT_MAX, false, false) { }

        internal AudioParam(AudioContext ctx, AudioNode owner, double def, double min, double max, bool kRate, bool fixedRate)
        {
            _ctx = ctx;
            _owner = owner;
            defaultValue = def;
            minValue = min;
            maxValue = max;
            _k = kRate;
            _fixed = fixedRate;
            _tl = new ParamTimeline(def);
            WA.WriteD(ref _curBits, def);
        }

        /// value – írása = setValueAtTime(v, currentTime) a böngésző mai viselkedése szerint.
        public double value
        {
            get { return WA.ReadD(ref _curBits); }
            set
            {
                if (!WA.Finite(value)) throw WA.TypeErr("AudioParam.value: nem véges szám.");
                WA.WriteD(ref _curBits, value);
                setValueAtTime(value, _ctx.currentTime);
            }
        }
        public double defaultValue { get; }
        public double minValue { get; }
        public double maxValue { get; }
        /// "a-rate" | "k-rate".
        public string automationRate
        {
            get { return _k ? "k-rate" : "a-rate"; }
            set
            {
                bool k;
                if (value == "k-rate") k = true;
                else if (value == "a-rate") k = false;
                else return;
                if (k == _k) return;
                if (_fixed) throw WA.InvalidState("automationRate: ennek a paraméternek a ritmusa nem változtatható.");
                _k = k;
            }
        }

        private void Sched(Action<ParamTimeline, double> op)
        {
            int seq = Interlocked.Increment(ref _mainSeq);
            var tl = _tl;
            var ctx = _ctx;
            var self = this;
            ctx.Post(() => { op(tl, ctx._rNow); self._rSeq = seq; });
        }

        private static void CheckTime(double t, string fn)
        {
            if (!WA.Finite(t)) throw WA.TypeErr(fn + ": az idő nem véges szám.");
            if (t < 0) throw WA.Range(fn + ": negatív idő.");
        }

        public AudioParam setValueAtTime(double value, double startTime)
        {
            if (!WA.Finite(value)) throw WA.TypeErr("setValueAtTime: nem véges érték.");
            CheckTime(startTime, "setValueAtTime");
            Sched((tl, now) => tl.Insert(new Ev(Ev.SET, startTime, value), now));
            return this;
        }
        public AudioParam linearRampToValueAtTime(double value, double endTime)
        {
            if (!WA.Finite(value)) throw WA.TypeErr("linearRampToValueAtTime: nem véges érték.");
            CheckTime(endTime, "linearRampToValueAtTime");
            Sched((tl, now) => tl.Insert(new Ev(Ev.LIN, endTime, value), now));
            return this;
        }
        /// exponentialRampToValueAtTime – 0 célértékre kivételt dob (RangeError), mint a böngésző.
        public AudioParam exponentialRampToValueAtTime(double value, double endTime)
        {
            if (!WA.Finite(value)) throw WA.TypeErr("exponentialRampToValueAtTime: nem véges érték.");
            if (value == 0) throw WA.Range("exponentialRampToValueAtTime: a célérték nem lehet 0.");
            CheckTime(endTime, "exponentialRampToValueAtTime");
            Sched((tl, now) => tl.Insert(new Ev(Ev.EXP, endTime, value), now));
            return this;
        }
        public AudioParam setTargetAtTime(double target, double startTime, double timeConstant)
        {
            if (!WA.Finite(target) || !WA.Finite(timeConstant)) throw WA.TypeErr("setTargetAtTime: nem véges érték.");
            CheckTime(startTime, "setTargetAtTime");
            if (timeConstant < 0) throw WA.Range("setTargetAtTime: negatív időállandó.");
            Sched((tl, now) => tl.Insert(Ev.Target(target, startTime, timeConstant), now));
            return this;
        }
        public AudioParam setValueCurveAtTime(float[] values, double startTime, double duration)
        {
            if (values == null) throw WA.TypeErr("setValueCurveAtTime: a görbe null.");
            if (values.Length < 2) throw WA.InvalidState("setValueCurveAtTime: legalább 2 érték kell.");
            CheckTime(startTime, "setValueCurveAtTime");
            if (!WA.Finite(duration)) throw WA.TypeErr("setValueCurveAtTime: nem véges időtartam.");
            if (duration <= 0) throw WA.Range("setValueCurveAtTime: az időtartamnak pozitívnak kell lennie.");
            var c = new float[values.Length];
            for (int i = 0; i < c.Length; i++)
            {
                if (!WA.Finite(values[i])) throw WA.TypeErr("setValueCurveAtTime: nem véges érték a görbében.");
                c[i] = values[i];
            }
            Sched((tl, now) => tl.Insert(Ev.Curve(c, startTime, duration), now));
            return this;
        }
        public AudioParam setValueCurveAtTime(IList<double> values, double startTime, double duration)
        {
            if (values == null) throw WA.TypeErr("setValueCurveAtTime: a görbe null.");
            var c = new float[values.Count];
            for (int i = 0; i < c.Length; i++) c[i] = (float)values[i];
            return setValueCurveAtTime(c, startTime, duration);
        }
        public AudioParam cancelScheduledValues(double cancelTime)
        {
            CheckTime(cancelTime, "cancelScheduledValues");
            Sched((tl, now) => tl.Cancel(cancelTime));
            return this;
        }
        public AudioParam cancelAndHoldAtTime(double cancelTime)
        {
            CheckTime(cancelTime, "cancelAndHoldAtTime");
            Sched((tl, now) => tl.CancelAndHold(cancelTime));
            return this;
        }

        // ================================================================== audioszál
        /// A kvantum értékei (a-rate: mintánként, k-rate: egy érték), bemenetekkel és a névleges tartományra vágva.
        internal float[] Pull(long q)
        {
            if (_lastQ == q) return _vals;
            _lastQ = q;
            var ctx = _ctx;
            long f0 = ctx._rFrame;
            double sr = ctx._sr;
            _tl.Prune(f0 / sr);
            bool k = _k;
            bool cst;
            if (k)
            {
                float v = (float)_tl.ValueAt(f0 / sr);
                for (int i = 0; i < WA.Q; i++) _vals[i] = v;
                cst = true;
            }
            else cst = _tl.Fill(_vals, f0, sr, WA.Q);

            if (_inputs.Count > 0)
            {
                bool any = false;
                for (int n = 0; n < _inputs.Count; n++)
                {
                    var b = _inputs[n].Pull(q);
                    if (b == null) continue;
                    any = true;
                    float[] s0 = b.d[0], s1 = b.d[1];
                    if (k)
                    {
                        float add = b.ch == 1 ? s0[0] : 0.5f * (s0[0] + s1[0]);
                        for (int i = 0; i < WA.Q; i++) _vals[i] += add;
                    }
                    else if (b.ch == 1)
                    {
                        for (int i = 0; i < WA.Q; i++) _vals[i] += s0[i];
                    }
                    else
                    {
                        for (int i = 0; i < WA.Q; i++) _vals[i] += 0.5f * (s0[i] + s1[i]);
                    }
                }
                if (any && !k) cst = false;
                for (int n = _inputs.Count - 1; n >= 0; n--)
                {
                    var nd = _inputs[n];
                    if (nd.CanPrune())
                    {
                        _inputs.RemoveAt(n);
                        nd._rDetached = true;
                    }
                }
            }

            float lo = (float)minValue, hi = (float)maxValue, dv = (float)defaultValue;
            for (int i = 0; i < WA.Q; i++)
            {
                float v = _vals[i];
                if (float.IsNaN(v)) v = dv;
                if (v < lo) v = lo;
                else if (v > hi) v = hi;
                _vals[i] = v;
            }
            _const = cst;
            if (_rSeq == Volatile.Read(ref _mainSeq)) WA.WriteD(ref _curBits, _vals[0]);
            return _vals;
        }
    }

    /// A végső kimenet (→ WebAudioOutput).
    public sealed class AudioDestinationNode : AudioNode
    {
        public AudioDestinationNode() : this(AudioContext.DefaultContext) { }
        internal AudioDestinationNode(AudioContext c) : base(c)
        {
            _cc = 2;
            _mode = WA.CM_EXPLICIT;
        }
        public int maxChannelCount => 2;
        internal override int NOut => 0;
        internal override void CheckChannelCount(int v)
        {
            if (v < 1 || v > 2) throw WA.IndexSize("destination.channelCount: 1 és 2 között lehet.");
        }
        internal override bool Process(long q)
        {
            GatherInput(q);
            _out.Clear(_in.ch);
            Array.Copy(_in.d[0], _out.d[0], WA.Q);
            if (_in.ch > 1) Array.Copy(_in.d[1], _out.d[1], WA.Q);
            return true;
        }
        internal override bool CanPrune() { return false; }
    }

    /// Ütemezett forrás (start/stop/onended).
    public abstract class AudioScheduledSourceNode : AudioNode
    {
        public Action onended;

        internal bool _mStarted;
        internal bool _rStarted;
        internal bool _finished;
        internal long _startF;
        internal long _stopF = long.MaxValue;
        internal double _rOffset;
        internal double _rDur = -1;

        protected AudioScheduledSourceNode() : base() { }
        internal AudioScheduledSourceNode(AudioContext c) : base(c) { }

        public void start(double when = 0) { StartCore(when, 0, null); }
        public void stop(double when = 0)
        {
            if (!_mStarted) throw WA.InvalidState("stop: a start() még nem volt meghívva.");
            if (!WA.Finite(when)) throw WA.TypeErr("stop: nem véges idő.");
            if (when < 0) throw WA.Range("stop: negatív idő.");
            var n = this;
            context.Post(() => n.RStop(when));
        }

        internal void StartCore(double when, double offset, double? duration)
        {
            if (_mStarted) throw WA.InvalidState("start: csak egyszer hívható.");
            if (!WA.Finite(when) || !WA.Finite(offset) || (duration.HasValue && !WA.Finite(duration.Value)))
                throw WA.TypeErr("start: nem véges érték.");
            if (when < 0 || offset < 0 || (duration.HasValue && duration.Value < 0))
                throw WA.Range("start: negatív érték.");
            _mStarted = true;
            var n = this;
            double dd = duration.HasValue ? duration.Value : -1;
            context.Post(() => n.RStart(when, offset, dd));
        }

        internal void RStart(double when, double offset, double dur)
        {
            if (_rStarted) return;
            _rStarted = true;
            _startF = WA.Frame(when, context._sr);
            _rOffset = offset;
            _rDur = dur;
            context._live.Add(this);
        }

        internal void RStop(double when)
        {
            if (_finished) return;
            _stopF = WA.Frame(when, context._sr);
        }

        internal void Finish()
        {
            if (_finished) return;
            _finished = true;
            var n = this;
            context.PostMain(() => { var h = n.onended; if (h != null) h(); });
        }

        /// A kvantumon belüli szóló tartomány [a, b); hamis, ha a forrás ebben a kvantumban nem szól.
        internal bool Window(long f0, out int a, out int b)
        {
            a = 0;
            b = 0;
            if (!_rStarted || _finished) return false;
            if (f0 + WA.Q <= _startF) return false;
            a = _startF > f0 ? (int)(_startF - f0) : 0;
            if (_stopF == long.MaxValue) b = WA.Q;
            else
            {
                long s = _stopF - f0;
                b = s >= WA.Q ? WA.Q : (s < 0 ? 0 : (int)s);
            }
            if (b <= a) { Finish(); return false; }
            return true;
        }

        internal void EndOfQuantum(long f0)
        {
            if (_stopF != long.MaxValue && _stopF <= f0 + WA.Q) Finish();
        }

        internal override int NIn => 0;
        internal override bool CanPrune() { return _finished; }
    }

    /// PeriodicWave.
    public sealed class PeriodicWave
    {
        internal readonly double[] _a, _b;
        internal readonly bool _norm;
        internal readonly double _sr;
        internal readonly int _N;
        internal readonly int _ranges;
        internal readonly double _lowest;
        internal const double CentsPerRange = 400;
        internal readonly float[][] _t;

        private static readonly Dictionary<string, PeriodicWave> s_cache = new Dictionary<string, PeriodicWave>();
        private static readonly object s_lock = new object();

        /// Alapból szinusz.
        public PeriodicWave() : this(new double[] { 0, 0 }, new double[] { 0, 1 }, true, AudioContext.DefaultContext._sr) { }

        /// Sávkorlátozott táblák a böngésző (Chromium) módszerével: oktávonként 3 tartomány, tartományonként felére-
        /// harmadára csökkenő felharmonikus-szám, tartományok között lineáris keverés.
        internal PeriodicWave(double[] a, double[] b, bool normalize, double sr)
        {
            _a = a;
            _b = b;
            _norm = normalize;
            _sr = sr;
            _N = sr <= 24000 ? 2048 : (sr <= 88200 ? 4096 : 16384);
            _ranges = (int)Math.Round(3 * (Math.Log(_N) / Math.Log(2)));
            _lowest = sr / _N;
            _t = new float[_ranges][];
            int N = _N, half = N / 2;
            var re = new double[N];
            var im = new double[N];
            int coef = Math.Min(Math.Min(a.Length, b.Length), half);
            double scale = 1;
            for (int r = 0; r < _ranges; r++)
            {
                int partials = (int)(Math.Pow(2, -r * CentsPerRange / 1200.0) * half);
                Array.Clear(re, 0, N);
                Array.Clear(im, 0, N);
                int lim = Math.Min(partials, coef);
                for (int k = 1; k < lim; k++)
                {
                    re[k] = a[k];
                    im[k] = -b[k];
                }
                Fft.Transform(re, im, true);
                if (r == 0 && normalize)
                {
                    double mx = 0;
                    for (int n = 0; n < N; n++) { double v = Math.Abs(re[n]); if (v > mx) mx = v; }
                    scale = mx > 0 ? 1 / mx : 1;
                }
                var tab = new float[N];
                for (int n = 0; n < N; n++) tab[n] = (float)(re[n] * scale);
                _t[r] = tab;
            }
        }

        /// Ugyanez a hullám egy másik mintavételhez.
        internal PeriodicWave For(double sr)
        {
            return sr == _sr ? this : new PeriodicWave(_a, _b, _norm, sr);
        }

        /// A beépített hullámformák (a specifikáció Fourier-együtthatóival), mintavételenként gyorsítótárazva.
        internal static PeriodicWave Builtin(string type, double sr)
        {
            string key = type + "@" + sr.ToString(System.Globalization.CultureInfo.InvariantCulture);
            lock (s_lock)
            {
                PeriodicWave w;
                if (s_cache.TryGetValue(key, out w)) return w;
                int N = sr <= 24000 ? 2048 : (sr <= 88200 ? 4096 : 16384);
                int half = N / 2;
                var a = new double[half];
                var b = new double[half];
                for (int n = 1; n < half; n++)
                {
                    switch (type)
                    {
                        case "square":
                            b[n] = (n & 1) == 1 ? 4.0 / (n * Math.PI) : 0;
                            break;
                        case "sawtooth":
                            b[n] = ((n & 1) == 1 ? 2.0 : -2.0) / (n * Math.PI);
                            break;
                        case "triangle":
                            if ((n & 1) == 1)
                            {
                                double sgn = (((n - 1) / 2) & 1) == 0 ? 1 : -1;
                                b[n] = 8.0 * sgn / ((Math.PI * n) * (Math.PI * n));
                            }
                            break;
                        default:
                            if (n == 1) b[n] = 1;
                            break;
                    }
                }
                w = new PeriodicWave(a, b, true, sr);
                s_cache[key] = w;
                return w;
            }
        }

        /// A frekvenciához tartozó két tábla és a keverési arány (Chromium WaveDataForFundamentalFrequency).
        internal void Select(double f, out float[] higher, out float[] lower, out double factor)
        {
            double af = Math.Abs(f);
            double ratio = af > 0 ? af / _lowest : 0.5;
            double cents = Math.Log(ratio) / Math.Log(2) * 1200;
            double pr = 1 + cents / CentsPerRange;
            if (double.IsNaN(pr) || pr < 0) pr = 0;
            if (pr > _ranges - 1) pr = _ranges - 1;
            int i1 = (int)pr;
            int i2 = i1 < _ranges - 1 ? i1 + 1 : i1;
            lower = _t[i2];
            higher = _t[i1];
            factor = pr - i1;
        }
    }

    /// AudioBuffer – csatornánként float[] minták.
    public sealed class AudioBuffer
    {
        internal readonly float[][] _ch;

        public AudioBuffer(double numberOfChannels, double length, double sampleRate)
        {
            if (double.IsNaN(numberOfChannels) || double.IsNaN(length) || double.IsNaN(sampleRate))
                throw WA.NotSupported("AudioBuffer: érvénytelen paraméter.");
            int nc = (int)numberOfChannels;
            int len = (int)Math.Min(length, int.MaxValue);
            if (nc < 1 || nc > 32) throw WA.NotSupported("AudioBuffer: a csatornaszám 1 és 32 között lehet.");
            if (len < 1) throw WA.NotSupported("AudioBuffer: a hossznak legalább 1-nek kell lennie.");
            if (sampleRate < 3000 || sampleRate > 768000) throw WA.NotSupported("AudioBuffer: a mintavétel 3000 és 768000 között lehet.");
            this.numberOfChannels = nc;
            this.length = len;
            this.sampleRate = sampleRate;
            duration = len / sampleRate;
            _ch = new float[nc][];
            for (int i = 0; i < nc; i++) _ch[i] = new float[len];
        }
        public double sampleRate { get; }
        public int length { get; }
        public double duration { get; }
        public int numberOfChannels { get; }
        public float[] getChannelData(int channel)
        {
            if (channel < 0 || channel >= numberOfChannels) throw WA.IndexSize("getChannelData: nincs ilyen csatorna: " + channel + ".");
            return _ch[channel];
        }
        public void copyToChannel(float[] source, int channel, int startInChannel = 0)
        {
            if (source == null) throw WA.TypeErr("copyToChannel: a forrás null.");
            if (channel < 0 || channel >= numberOfChannels) throw WA.IndexSize("copyToChannel: nincs ilyen csatorna: " + channel + ".");
            if (startInChannel < 0 || startInChannel > length) throw WA.IndexSize("copyToChannel: érvénytelen kezdőpont.");
            int n = Math.Min(source.Length, length - startInChannel);
            if (n > 0) Array.Copy(source, 0, _ch[channel], startInChannel, n);
        }
        public void copyFromChannel(float[] destination, int channel, int startInChannel = 0)
        {
            if (destination == null) throw WA.TypeErr("copyFromChannel: a cél null.");
            if (channel < 0 || channel >= numberOfChannels) throw WA.IndexSize("copyFromChannel: nincs ilyen csatorna: " + channel + ".");
            if (startInChannel < 0 || startInChannel > length) throw WA.IndexSize("copyFromChannel: érvénytelen kezdőpont.");
            int n = Math.Min(destination.Length, length - startInChannel);
            if (n > 0) Array.Copy(_ch[channel], startInChannel, destination, 0, n);
        }
    }

    /// Unity-híd: egy AudioSource-os GameObject-en ül, OnAudioFilterRead-ben számolja ki a gráfot (audioszál!).
    [UnityEngine.RequireComponent(typeof(UnityEngine.AudioSource))]
    public sealed class WebAudioOutput : UnityEngine.MonoBehaviour
    {
        /// A kiszolgált kontextus.
        public AudioContext context;

        internal bool _auto;
        private static UnityEngine.AudioClip s_clip;

        /// Rejtett, automatikus kimenet (a böngészőben a kontextus magától szól).
        internal static void CreateAuto(AudioContext ctx)
        {
            if (!UnityEngine.Application.isPlaying) return;
            var go = new UnityEngine.GameObject("BR2-WebAudio");
            UnityEngine.Object.DontDestroyOnLoad(go);
            var src = go.AddComponent<UnityEngine.AudioSource>();
            src.playOnAwake = false;
            var o = go.AddComponent<WebAudioOutput>();
            o._auto = true;
            o.context = ctx;
            o.Setup();
            ctx.BindOutput(o);
        }

        void Awake() { Setup(); }

        void OnEnable()
        {
            Setup();
            TryBind();
        }

        void OnDisable()
        {
            var c = context;
            if (c != null) c.UnbindOutput(this);
        }

        void OnDestroy()
        {
            var c = context;
            if (c != null) c.UnbindOutput(this);
        }

        void Update()
        {
            TryBind();
            var c = context;
            if (c != null) c.DrainMain();
        }

        void OnAudioFilterRead(float[] data, int channels)
        {
            var c = context;
            if (c == null || !ReferenceEquals(c._output, this))
            {
                Array.Clear(data, 0, data.Length);
                return;
            }
            c.RenderInto(data, channels);
        }

        private void TryBind()
        {
            var c = context;
            if (c != null && !ReferenceEquals(c._output, this)) c.BindOutput(this);
        }

        internal void Setup()
        {
            var src = GetComponent<UnityEngine.AudioSource>();
            if (src == null) return;
            if (src.clip == null) src.clip = SilentClip();
            src.loop = true;
            src.spatialBlend = 0f;
            src.priority = 0;
            if (_auto) src.volume = 1f;
            if (isActiveAndEnabled && !src.isPlaying) src.Play();
        }

        private static UnityEngine.AudioClip SilentClip()
        {
            if (s_clip != null) return s_clip;
            int sr = UnityEngine.AudioSettings.outputSampleRate;
            if (sr <= 0) sr = 48000;
            s_clip = UnityEngine.AudioClip.Create("BR2-WebAudio-csend", 1024, 2, sr, false);
            return s_clip;
        }
    }
}
