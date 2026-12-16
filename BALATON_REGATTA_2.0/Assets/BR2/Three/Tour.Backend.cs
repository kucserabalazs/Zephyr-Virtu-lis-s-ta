// FILE: Assets/BR2/Three/Tour.Backend.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: XR-eszközréteg (OpenXR kijelző, kontrollerek, XR Hands) és az időzítő-ütemező.
// Minden póz a Unity követési terében (az XR Origin kamera-eltolás objektuma) értendő; three.js-re a Coord váltja.
using System;
using System.Collections.Generic;
using U = UnityEngine;
using UXR = UnityEngine.XR;
using UHands = UnityEngine.XR.Hands;

namespace Zephyr.BR2.Three
{
    /// OpenXR / XR Hands lekérdezések (fő szál).
    internal static class XrBackend
    {
        static readonly List<UXR.XRDisplaySubsystem> _disp = new List<UXR.XRDisplaySubsystem>();
        static readonly List<UHands.XRHandSubsystem> _hands = new List<UHands.XRHandSubsystem>();
        static readonly List<UXR.XRInputSubsystem> _inp = new List<UXR.XRInputSubsystem>();
        static readonly List<UXR.InputDevice> _devs = new List<UXR.InputDevice>();

        internal static UXR.XRDisplaySubsystem display;
        internal static UHands.XRHandSubsystem hands;

        internal static bool Presenting => display != null && display.running;

        /// Képkockánként egyszer (BR2Main.Update elején).
        static UXR.XRDisplaySubsystem _fovSet;
        internal static void Refresh()
        {
            display = null;
            U.SubsystemManager.GetSubsystems(_disp);
            foreach (var d in _disp) if (d != null && d.running) { display = d; break; }
            // foveáció: egyszer, a megjelenítő indulásakor, állandó szintre (menet közbeni váltás → jobb szemes csempehiba, 2026-12-16)
            if (display != null && display != _fovSet) { _fovSet = display; try { display.foveatedRenderingLevel = BR2Kapcsolok.foveacioSzint; } catch (Exception) { } }
            hands = null;
            U.SubsystemManager.GetSubsystems(_hands);
            foreach (var h in _hands) if (h != null && h.running) { hands = h; break; }
        }

        /// „local-floor”: padlószintű követési origó kérése.
        internal static void RequestFloor()
        {
            U.SubsystemManager.GetSubsystems(_inp);
            foreach (var s in _inp)
            {
                try { s.TrySetTrackingOriginMode(UXR.TrackingOriginModeFlags.Floor); } catch (Exception) { }
            }
        }

        /// A követési tér (a fejkamera szülője – az XR Origin kamera-eltolás objektuma).
        internal static U.Transform TrackingSpace(BR2Main m)
        {
            if (m == null) return null;
            if (m.headCamera != null && m.headCamera.transform.parent != null) return m.headCamera.transform.parent;
            return m.xrOrigin;
        }

        static bool valid(U.Quaternion q) { return !(q.x == 0 && q.y == 0 && q.z == 0 && q.w == 0); }

        // ------------------------------------------------------------------ fej
        internal static bool HeadPose(out U.Pose p)
        {
            p = U.Pose.identity;
            var d = UXR.InputDevices.GetDeviceAtXRNode(UXR.XRNode.Head);
            if (!d.isValid) d = UXR.InputDevices.GetDeviceAtXRNode(UXR.XRNode.CenterEye);
            if (!d.isValid) return false;
            if (d.TryGetFeatureValue(UXR.CommonUsages.centerEyePosition, out U.Vector3 pos) &&
                d.TryGetFeatureValue(UXR.CommonUsages.centerEyeRotation, out U.Quaternion rot) && valid(rot))
            {
                p = new U.Pose(pos, rot);
                return true;
            }
            if (d.TryGetFeatureValue(UXR.CommonUsages.devicePosition, out pos) &&
                d.TryGetFeatureValue(UXR.CommonUsages.deviceRotation, out rot) && valid(rot))
            {
                p = new U.Pose(pos, rot);
                return true;
            }
            return false;
        }

        internal static bool EyePose(bool left, out U.Pose p)
        {
            p = U.Pose.identity;
            var d = UXR.InputDevices.GetDeviceAtXRNode(UXR.XRNode.Head);
            if (!d.isValid) return false;
            U.Vector3 pos; U.Quaternion rot;
            bool ok = left
                ? d.TryGetFeatureValue(UXR.CommonUsages.leftEyePosition, out pos) & d.TryGetFeatureValue(UXR.CommonUsages.leftEyeRotation, out rot)
                : d.TryGetFeatureValue(UXR.CommonUsages.rightEyePosition, out pos) & d.TryGetFeatureValue(UXR.CommonUsages.rightEyeRotation, out rot);
            if (!ok || !valid(rot)) return false;
            p = new U.Pose(pos, rot);
            return true;
        }

        // ------------------------------------------------------------------ kontrollerek
        internal static UXR.InputDevice Controller(string key)
        {
            var ch = UXR.InputDeviceCharacteristics.HeldInHand | UXR.InputDeviceCharacteristics.Controller
                   | (key == "left" ? UXR.InputDeviceCharacteristics.Left : UXR.InputDeviceCharacteristics.Right);
            UXR.InputDevices.GetDevicesWithCharacteristics(ch, _devs);
            foreach (var d in _devs)
            {
                if (!d.isValid) continue;
                if ((d.characteristics & UXR.InputDeviceCharacteristics.HandTracking) != 0) continue;
                return d;
            }
            return default(UXR.InputDevice);
        }

        internal static bool ControllerTracked(UXR.InputDevice d)
        {
            if (!d.isValid) return false;
            if (d.TryGetFeatureValue(UXR.CommonUsages.isTracked, out bool t)) return t;
            return true;
        }

        // BR2-TODO: a célzó póz neve az OpenXR régi InputDevices-felületén eszközfüggő; hiánya esetén a markolat-póz.
        static readonly UXR.InputFeatureUsage<U.Vector3> _ptrPos = new UXR.InputFeatureUsage<U.Vector3>("PointerPosition");
        static readonly UXR.InputFeatureUsage<U.Quaternion> _ptrRot = new UXR.InputFeatureUsage<U.Quaternion>("PointerRotation");

        internal static U.Pose? ControllerAim(UXR.InputDevice d)
        {
            if (!d.isValid) return null;
            if (d.TryGetFeatureValue(_ptrPos, out U.Vector3 p) && d.TryGetFeatureValue(_ptrRot, out U.Quaternion r) && valid(r))
                return new U.Pose(p, r);
            return ControllerGrip(d);
        }

        internal static U.Pose? ControllerGrip(UXR.InputDevice d)
        {
            if (!d.isValid) return null;
            if (d.TryGetFeatureValue(UXR.CommonUsages.devicePosition, out U.Vector3 p) &&
                d.TryGetFeatureValue(UXR.CommonUsages.deviceRotation, out U.Quaternion r) && valid(r))
                return new U.Pose(p, r);
            return null;
        }

        internal static List<string> Profiles(UXR.InputDevice d)
        {
            var n = d.isValid ? (d.name ?? "") : "";
            if (n.IndexOf("Plus", StringComparison.OrdinalIgnoreCase) >= 0)
                return new List<string> { "meta-quest-touch-plus", "generic-trigger-squeeze-thumbstick" };
            return new List<string> { "oculus-touch-v3", "oculus-touch-v2", "oculus-touch", "generic-trigger-squeeze-thumbstick" };
        }

        /// A WebXR „xr-standard” kiosztás feltöltése (axes[3]: előre tolt kar negatív, mint a böngészőben).
        internal static void ReadController(UXR.InputDevice d, List<GamepadButton> b, List<double> ax)
        {
            float tr, gr;
            bool trb, grb, sc, st, pb, pt, sb, stt;
            U.Vector2 v;
            d.TryGetFeatureValue(UXR.CommonUsages.trigger, out tr);
            d.TryGetFeatureValue(UXR.CommonUsages.triggerButton, out trb);
            d.TryGetFeatureValue(UXR.CommonUsages.grip, out gr);
            d.TryGetFeatureValue(UXR.CommonUsages.gripButton, out grb);
            d.TryGetFeatureValue(UXR.CommonUsages.primary2DAxis, out v);
            d.TryGetFeatureValue(UXR.CommonUsages.primary2DAxisClick, out sc);
            d.TryGetFeatureValue(UXR.CommonUsages.primary2DAxisTouch, out st);
            d.TryGetFeatureValue(UXR.CommonUsages.primaryButton, out pb);
            d.TryGetFeatureValue(UXR.CommonUsages.primaryTouch, out pt);
            d.TryGetFeatureValue(UXR.CommonUsages.secondaryButton, out sb);
            d.TryGetFeatureValue(UXR.CommonUsages.secondaryTouch, out stt);
            set(b, 0, trb, tr, false);
            set(b, 1, grb, gr, false);
            set(b, 2, false, 0, false);
            set(b, 3, sc, sc ? 1 : 0, st);
            set(b, 4, pb, pb ? 1 : 0, pt);
            set(b, 5, sb, sb ? 1 : 0, stt);
            if (ax.Count >= 4)
            {
                ax[0] = 0;
                ax[1] = 0;
                ax[2] = v.x;
                ax[3] = -v.y;
            }
        }

        static void set(List<GamepadButton> b, int i, bool pressed, double value, bool touched)
        {
            if (i >= b.Count) return;
            b[i].pressed = pressed;
            b[i].value = value;
            b[i].touched = touched || pressed || value > 0;
        }

        // ------------------------------------------------------------------ kezek (XR Hands)
        internal static readonly string[] JointNames =
        {
            "wrist",
            "thumb-metacarpal", "thumb-phalanx-proximal", "thumb-phalanx-distal", "thumb-tip",
            "index-finger-metacarpal", "index-finger-phalanx-proximal", "index-finger-phalanx-intermediate", "index-finger-phalanx-distal", "index-finger-tip",
            "middle-finger-metacarpal", "middle-finger-phalanx-proximal", "middle-finger-phalanx-intermediate", "middle-finger-phalanx-distal", "middle-finger-tip",
            "ring-finger-metacarpal", "ring-finger-phalanx-proximal", "ring-finger-phalanx-intermediate", "ring-finger-phalanx-distal", "ring-finger-tip",
            "pinky-finger-metacarpal", "pinky-finger-phalanx-proximal", "pinky-finger-phalanx-intermediate", "pinky-finger-phalanx-distal", "pinky-finger-tip"
        };

        static readonly UHands.XRHandJointID[] _ids =
        {
            UHands.XRHandJointID.Wrist,
            UHands.XRHandJointID.ThumbMetacarpal, UHands.XRHandJointID.ThumbProximal, UHands.XRHandJointID.ThumbDistal, UHands.XRHandJointID.ThumbTip,
            UHands.XRHandJointID.IndexMetacarpal, UHands.XRHandJointID.IndexProximal, UHands.XRHandJointID.IndexIntermediate, UHands.XRHandJointID.IndexDistal, UHands.XRHandJointID.IndexTip,
            UHands.XRHandJointID.MiddleMetacarpal, UHands.XRHandJointID.MiddleProximal, UHands.XRHandJointID.MiddleIntermediate, UHands.XRHandJointID.MiddleDistal, UHands.XRHandJointID.MiddleTip,
            UHands.XRHandJointID.RingMetacarpal, UHands.XRHandJointID.RingProximal, UHands.XRHandJointID.RingIntermediate, UHands.XRHandJointID.RingDistal, UHands.XRHandJointID.RingTip,
            UHands.XRHandJointID.LittleMetacarpal, UHands.XRHandJointID.LittleProximal, UHands.XRHandJointID.LittleIntermediate, UHands.XRHandJointID.LittleDistal, UHands.XRHandJointID.LittleTip
        };

        internal static readonly Dictionary<string, UHands.XRHandJointID> JointIds = buildIds();

        static Dictionary<string, UHands.XRHandJointID> buildIds()
        {
            var d = new Dictionary<string, UHands.XRHandJointID>();
            for (int i = 0; i < JointNames.Length; i++) d[JointNames[i]] = _ids[i];
            return d;
        }

        internal static bool HandTracked(string key)
        {
            if (hands == null || key == null) return false;
            var h = key == "left" ? hands.leftHand : hands.rightHand;
            return h.isTracked;
        }

        internal static bool JointPose(string key, UHands.XRHandJointID id, out U.Pose p, out float radius)
        {
            p = U.Pose.identity;
            radius = 0;
            if (!HandTracked(key)) return false;
            var h = key == "left" ? hands.leftHand : hands.rightHand;
            var j = h.GetJoint(id);
            if (!j.TryGetPose(out p)) return false;
            if (!j.TryGetRadius(out radius)) radius = 0;
            return true;
        }

        /// A kéz célzó sugara (WebXR targetRaySpace kéznél): Meta Aim Hand, különben becslés.
        internal static U.Pose? HandAim(string key)
        {
#if ENABLE_INPUT_SYSTEM
            try
            {
                var a = key == "left" ? UHands.MetaAimHand.left : UHands.MetaAimHand.right;
                if (a != null && a.added)
                {
                    var p = a.devicePosition.ReadValue();
                    var r = a.deviceRotation.ReadValue();
                    if (valid(r)) return new U.Pose(p, r);
                }
            }
            catch (Exception) { }
#endif
            // BR2-TODO: Meta Aim Hand nélkül becsült sugár: a vállból a mutatóujj-tövön át.
            if (!JointPose(key, UHands.XRHandJointID.IndexProximal, out var ip, out _)) return null;
            if (!HeadPose(out var hp)) return new U.Pose(ip.position, U.Quaternion.identity);
            var side = key == "left" ? -1f : 1f;
            var yawRot = U.Quaternion.Euler(0, hp.rotation.eulerAngles.y, 0);
            var shoulder = hp.position + yawRot * new U.Vector3(0.15f * side, -0.25f, 0f);
            var dir = ip.position - shoulder;
            if (dir.sqrMagnitude < 1e-8f) dir = yawRot * U.Vector3.forward;
            return new U.Pose(ip.position, U.Quaternion.LookRotation(dir.normalized, U.Vector3.up));
        }
    }

    /// A réteg ütemezője: setTimeout/setInterval/requestAnimationFrame (fő szál, BR2Main.Update elején).
    /// A Js.setTimeout/clearTimeout/setInterval/clearInterval/requestAnimationFrame/cancelAnimationFrame ide delegál.
    internal static class BR2Scheduler
    {
        sealed class Timer
        {
            public int id;
            public double due, every;
            public Action fn;
            public bool repeat;
            public long seq;
        }

        static int _next = 1;
        static long _seq;
        static readonly Dictionary<int, Timer> _timers = new Dictionary<int, Timer>();
        static readonly List<KeyValuePair<int, Action<double>>> _raf = new List<KeyValuePair<int, Action<double>>>();
        static readonly List<Timer> _due = new List<Timer>();

        internal static int setTimeout(Action fn, double ms) { return add(fn, ms, false); }
        internal static int setInterval(Action fn, double ms) { return add(fn, ms, true); }

        static int add(Action fn, double ms, bool rep)
        {
            if (double.IsNaN(ms) || ms < 0) ms = 0;
            var t = new Timer { id = _next++, due = Js.performance.now() + ms, every = ms, fn = fn, repeat = rep, seq = _seq++ };
            _timers[t.id] = t;
            return t.id;
        }

        /// clearTimeout és clearInterval közös (mint a böngészőben); 0 / ismeretlen azonosítóra nem csinál semmit.
        internal static void clear(int id) { if (id > 0) _timers.Remove(id); }

        internal static int requestAnimationFrame(Action<double> cb)
        {
            var id = _next++;
            _raf.Add(new KeyValuePair<int, Action<double>>(id, cb));
            return id;
        }

        internal static void cancelAnimationFrame(int id) { _raf.RemoveAll(p => p.Key == id); }

        /// Az esedékes időzítők futtatása (a lépés közben felvett 0 ms-osak a következő képkockán), majd a rAF-hívások.
        /// A rAF VR-ben áll (a Quest böngészője is szünetelteti a window.requestAnimationFrame-et immerzív módban).
        internal static void Step(double now, bool runRaf)
        {
            _due.Clear();
            foreach (var t in _timers.Values) if (t.due <= now) _due.Add(t);
            if (_due.Count > 1)
                _due.Sort((a, b) => a.due != b.due ? a.due.CompareTo(b.due) : a.seq.CompareTo(b.seq));
            foreach (var t in _due)
            {
                if (!_timers.ContainsKey(t.id)) continue;
                if (t.repeat) { t.due = now + t.every; t.seq = _seq++; }
                else _timers.Remove(t.id);
                if (t.fn == null) continue;
                try { t.fn(); } catch (Exception e) { U.Debug.LogException(e); }
            }
            _due.Clear();
            if (runRaf && _raf.Count > 0)
            {
                var list = _raf.ToArray();
                _raf.Clear();
                foreach (var p in list)
                {
                    if (p.Value == null) continue;
                    try { p.Value(now); } catch (Exception e) { U.Debug.LogException(e); }
                }
            }
        }
    }
}
