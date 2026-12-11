// FILE: Assets/BR2/Three/JsScheduler.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: a JS-időzítők, a requestAnimationFrame és a Promise-folytatások ütemezője.
// A BR2Main.Update elején hívandó: JsScheduler.Tick(). Kilépéskor/szüneteltetéskor: JsScheduler.FlushStorage().
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    /// Belső ütemező – fő szálon fut; a sorba állítás szálbiztos (pl. hang- vagy hálózati visszahívásból).
    internal static class JsScheduler
    {
        private sealed class TimerRec
        {
            public int id;
            public Action fn;
            public double due;
            public double interval;
            public bool repeat;
            public long seq;
            public bool dead;
        }

        private static readonly object _lk = new object();
        private static readonly List<TimerRec> _timers = new List<TimerRec>();
        private static readonly Dictionary<int, TimerRec> _byId = new Dictionary<int, TimerRec>();
        private static int _nextTimerId = 1;
        private static long _seq;

        private static readonly List<KeyValuePair<int, Action<double>>> _raf = new List<KeyValuePair<int, Action<double>>>();
        private static readonly HashSet<int> _rafCancelled = new HashSet<int>();
        private static int _nextRafId = 1;

        private static readonly Queue<Action> _micro = new Queue<Action>();
        private static bool _inMicro;

        internal static int AddTimer(Action fn, double ms, bool repeat)
        {
            if (double.IsNaN(ms) || ms < 0) ms = 0;
            double now = Js.performance.now();
            lock (_lk)
            {
                var t = new TimerRec { id = _nextTimerId++, fn = fn, due = now + ms, interval = ms, repeat = repeat, seq = ++_seq };
                if (_nextTimerId <= 0) _nextTimerId = 1;
                _timers.Add(t);
                _byId[t.id] = t;
                return t.id;
            }
        }

        internal static void ClearTimer(int id)
        {
            if (id <= 0) return;
            lock (_lk)
            {
                TimerRec t;
                if (_byId.TryGetValue(id, out t))
                {
                    t.dead = true;
                    _byId.Remove(id);
                    _timers.Remove(t);
                }
            }
        }

        internal static int AddRaf(Action<double> cb)
        {
            lock (_lk)
            {
                int id = _nextRafId++;
                if (_nextRafId <= 0) _nextRafId = 1;
                _raf.Add(new KeyValuePair<int, Action<double>>(id, cb));
                return id;
            }
        }

        internal static void CancelRaf(int id)
        {
            if (id <= 0) return;
            lock (_lk)
            {
                int idx = _raf.FindIndex(k => k.Key == id);
                if (idx >= 0) _raf.RemoveAt(idx);
                else _rafCancelled.Add(id);
            }
        }

        /// Promise-folytatás (mikrofeladat) sorba állítása.
        internal static void Enqueue(Action a)
        {
            if (a == null) return;
            lock (_lk) _micro.Enqueue(a);
        }

        internal static void RunMicrotasks()
        {
            if (_inMicro) return;
            _inMicro = true;
            try
            {
                for (int guard = 0; guard < 1000000; guard++)
                {
                    Action a;
                    lock (_lk)
                    {
                        if (_micro.Count == 0) break;
                        a = _micro.Dequeue();
                    }
                    try { a(); }
                    catch (Exception e) { UnityEngine.Debug.LogException(e); }
                }
            }
            finally { _inMicro = false; }
        }

        /// A lejárt időzítők futtatása (a böngészőhöz hasonlóan: az e körben létrehozottak csak a következőben).
        internal static void RunTimers()
        {
            double now = Js.performance.now();
            long limit;
            lock (_lk) limit = _seq;
            for (int guard = 0; guard < 10000; guard++)
            {
                TimerRec best = null;
                lock (_lk)
                {
                    foreach (var t in _timers)
                    {
                        if (t.dead || t.seq > limit || t.due > now) continue;
                        if (best == null || t.due < best.due || (t.due == best.due && t.seq < best.seq)) best = t;
                    }
                    if (best == null) break;
                    if (!best.repeat)
                    {
                        best.dead = true;
                        _byId.Remove(best.id);
                        _timers.Remove(best);
                    }
                    else
                    {
                        // a böngésző az ismétlődő időzítőt legalább 4 ms-ra korlátozza
                        double iv = Math.Max(best.interval, 4);
                        best.due += iv;
                        if (best.due < now - 250) best.due = now + iv;
                    }
                }
                try { if (best.fn != null) best.fn(); }
                catch (Exception e) { UnityEngine.Debug.LogException(e); }
                RunMicrotasks();
            }
        }

        internal static void RunAnimationFrames()
        {
            List<KeyValuePair<int, Action<double>>> batch;
            lock (_lk)
            {
                if (_raf.Count == 0) return;
                batch = new List<KeyValuePair<int, Action<double>>>(_raf);
                _raf.Clear();
                _rafCancelled.Clear();
            }
            double ts = Js.performance.now();
            foreach (var kv in batch)
            {
                bool skip;
                lock (_lk) skip = _rafCancelled.Contains(kv.Key);
                if (skip) continue;
                try { if (kv.Value != null) kv.Value(ts); }
                catch (Exception e) { UnityEngine.Debug.LogException(e); }
                RunMicrotasks();
            }
            lock (_lk) _rafCancelled.Clear();
        }

        /// Egy képkocka teljes léptetése: mikrofeladatok → fetch → időzítők → requestAnimationFrame → localStorage-mentés.
        internal static void Tick()
        {
            RunMicrotasks();
            JsFetch.Pump();
            RunMicrotasks();
            RunTimers();
            RunAnimationFrames();
            RunMicrotasks();
            Js.localStorage.MaybeFlush();
        }

        /// A localStorage azonnali lemezre írása.
        internal static void FlushStorage()
        {
            Js.localStorage.Flush();
        }
    }
}
