// FILE: Assets/BR2/Three/Tour.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: a séta-motor (T = window.ZephyrTour) és az XR-bemenet (XRP).
// A WebXR-felület (XRSession, XRFrame, XRInputSource, XRHand, pose) itt Unity OpenXR + XR Hands fölött utánozva,
// hogy a séta-motor xrTick/xrSelect/xrPalm logikája és a userData.xr szerződés sorról sorra megmaradjon.
// Koordináták: minden pose three.js-koordinátában (jobbsodrású) érkezik – az átváltást a Coord végzi.
// Ez a fájl: renderer, WebXR-utánzat, az interakciós szerződés típusai, XRP, A-Frame-utánzat.
// A séta-motor (Tour) a Tour.Motor.cs-ben, az eszközréteg és az ütemező a Tour.Backend.cs-ben, a BR2Main a Tour.Main.cs-ben.
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Runtime.CompilerServices;
using U = UnityEngine;
using UXR = UnityEngine.XR;
using UHands = UnityEngine.XR.Hands;

namespace Zephyr.BR2.Three
{
    // ====================================================================== renderer (A-Frame sceneEl.renderer)
    public static partial class THREE
    {
        /// A rajzoló közös őse (Object3D.onBeforeRender paramétere).
        public class Renderer
        {
            /// renderer.xr – a WebXR-kezelő.
            public WebXRManager xr { get; }
            /// renderer.domElement – a fő vászon (csonk).
            public HtmlElement domElement { get; }
            // BR2-TODO: a tónusleképezés / expozíció / kimeneti színtér az URP-beállításból jön, ezek a mezők csak tárolódnak.
            public int toneMapping = NoToneMapping;
            public double toneMappingExposure = 1;
            public string outputColorSpace = SRGBColorSpace;
            public bool localClippingEnabled;
            /// renderer.shadowMap ({ enabled, type, autoUpdate, needsUpdate }).
            public JsObj shadowMap;
            /// renderer.info ({ render: { calls, triangles }, memory: { geometries, textures } }).
            public JsObj info;

            double _pixelRatio = 1;

            public Renderer()
            {
                xr = new WebXRManager();
                HtmlElement de = null;
                try { de = Dom.document.createElement("canvas"); } catch (Exception) { }
                domElement = de;
                shadowMap = new JsObj
                {
                    ["enabled"] = false,
                    ["type"] = (double)PCFShadowMap,
                    ["autoUpdate"] = true,
                    ["needsUpdate"] = false
                };
                // BR2-TODO: a statisztika nem frissül (Unity rajzol), csak a szerkezet azonos.
                info = new JsObj
                {
                    ["render"] = new JsObj { ["calls"] = 0.0, ["triangles"] = 0.0, ["points"] = 0.0, ["lines"] = 0.0, ["frame"] = 0.0 },
                    ["memory"] = new JsObj { ["geometries"] = 0.0, ["textures"] = 0.0 }
                };
            }

            public double getPixelRatio() { return _pixelRatio; }

            public void setPixelRatio(double r)
            {
                if (double.IsNaN(r) || r <= 0) return;
                _pixelRatio = r;
            }

            public Vector2 getSize(Vector2 target)
            {
                if (target == null) target = new Vector2();
                if (XrBackend.Presenting && UXR.XRSettings.eyeTextureWidth > 0)
                    target.set(UXR.XRSettings.eyeTextureWidth, UXR.XRSettings.eyeTextureHeight);
                else
                    target.set(U.Screen.width / _pixelRatio, U.Screen.height / _pixelRatio);
                return target;
            }

            public void setClearColor(object color, double alpha = 1)
            {
                var bm = BR2Main.instance;
                if (bm == null || bm.headCamera == null || color == null) return;
                var c = new Color();
                c.set(color);
                var uc = Coord.ToUnityColor(c, alpha);
                bm.headCamera.clearFlags = U.CameraClearFlags.SolidColor;
                // A kamera háttérszíne gamma-térben adandó meg (Unity lineáris munkafolyamatban is).
                bm.headCamera.backgroundColor = U.QualitySettings.activeColorSpace == U.ColorSpace.Linear ? uc.gamma : uc;
            }

            /// compile(scene, camera) – a Unity-anyagok előzetes felépítése (shader-bemelegítés).
            public void compile(Object3D scene, Camera camera)
            {
                if (scene == null) return;
                try { SceneSync.Realize(scene); }
                catch (Exception e) { U.Debug.LogException(e); }
            }

            /// BR2-TODO: a three.js közvetlen render() hívása nincs (Unity rajzol); csonk.
            public void render(Object3D scene, Camera camera) { }
        }

        /// THREE.WebGLRenderer – Unity-ben a BR2Main által kezelt rajzolás burka.
        public class WebGLRenderer : Renderer
        {
            internal readonly JsObj parametersObj;
            public WebGLRenderer(JsObj parameters = null) : base() { parametersObj = parameters; }
        }
    }

    /// renderer.xr (WebXRManager) – OpenXR-munkamenet.
    public sealed class WebXRManager
    {
        public bool enabled { get; set; } = true;

        /// isPresenting – VR-ben vagyunk-e.
        public bool isPresenting => XrBackend.Presenting;

        /// getSession() – nincs VR: null.
        public XRSession getSession()
        {
            var T = Tour.T;
            return T != null && isPresenting ? T.xr.session : null;
        }

        /// getFrame() – az aktuális képkocka (csak VR-ben, egyébként null).
        public XRFrame getFrame()
        {
            var T = Tour.T;
            return T != null && isPresenting ? T.frame : null;
        }

        /// getReferenceSpace() – a „local-floor” tér.
        public XRReferenceSpace getReferenceSpace()
        {
            var T = Tour.T;
            return T != null ? T.refSpace : null;
        }

        THREE.ArrayCamera _cam;

        /// getCamera() – két szem-kamerás ArrayCamera (fej közepe a fő).
        public THREE.ArrayCamera getCamera()
        {
            if (_cam == null)
            {
                var l = new THREE.PerspectiveCamera();
                var r = new THREE.PerspectiveCamera();
                l.name = "xr-left";
                r.name = "xr-right";
                _cam = new THREE.ArrayCamera(new List<THREE.PerspectiveCamera> { l, r });
                _cam.name = "xr-camera";
            }
            return _cam;
        }

        // three.js alapérték: foveation = 1.0, framebufferScaleFactor = 1.0
        double _foveation = 1.0;
        double _fbScale = 1.0;

        public void setFoveation(double v)
        {
            if (double.IsNaN(v)) return;
            _foveation = Math.Max(0, Math.Min(1, v));
            try
            {
                // 2026-12-16 PRÓBA: a menet közbeni foveáció-váltás gyanús a jobb szem csempehibáiért – kikapcsolva
                if (BR2Kapcsolok.foveacio) { var d = XrBackend.display; if (d != null) d.foveatedRenderingLevel = (float)_foveation; }
            }
            catch (Exception) { }
        }

        public double getFoveation() { return _foveation; }

        public void setFramebufferScaleFactor(double v)
        {
            if (double.IsNaN(v) || v <= 0) return;
            _fbScale = v;
            try { UXR.XRSettings.eyeTextureResolutionScale = (float)v; } catch (Exception) { }
        }

        readonly Dictionary<string, List<Action<JsObj>>> _ls = new Dictionary<string, List<Action<JsObj>>>();

        public void addEventListener(string type, Action<JsObj> listener)
        {
            if (type == null || listener == null) return;
            if (!_ls.TryGetValue(type, out var l)) _ls[type] = l = new List<Action<JsObj>>();
            if (!l.Contains(listener)) l.Add(listener);
        }

        public void removeEventListener(string type, Action<JsObj> listener)
        {
            if (type == null || listener == null) return;
            if (_ls.TryGetValue(type, out var l)) l.Remove(listener);
        }

        /// "sessionstart" / "sessionend" kiváltása.
        internal void fire(string type)
        {
            if (!_ls.TryGetValue(type, out var l) || l.Count == 0) return;
            var ev = new JsObj { ["type"] = type, ["target"] = this };
            foreach (var f in l.ToArray())
            {
                try { f(ev); } catch (Exception e) { U.Debug.LogException(e); }
            }
        }

        /// Az XR-kamera (fő + két szem) frissítése a fejpózból és a Unity-kamera vetítési mátrixaiból.
        internal void updateCamera(Tour T, U.Camera hc)
        {
            var ac = getCamera();
            T.camObj.updateWorldMatrix(true, false);
            T.camObj.matrixWorld.decompose(ac.position, ac.quaternion, ac.scale);
            ac.updateMatrixWorld(true);
            ac.matrixWorldInverse.copy(ac.matrixWorld).invert();
            if (hc != null)
            {
                ac.fov = hc.fieldOfView;
                ac.aspect = hc.aspect;
                ac.near = hc.nearClipPlane;
                ac.far = hc.farClipPlane;
                Raw(hc.projectionMatrix, ac.projectionMatrix);
                ac.projectionMatrixInverse.copy(ac.projectionMatrix).invert();
            }
            var parent = T.camObj.parent;
            for (int i = 0; i < ac.cameras.Count && i < 2; i++)
            {
                var e = ac.cameras[i];
                if (parent != null && XrBackend.EyePose(i == 0, out var ep))
                {
                    var m = new THREE.Matrix4().compose(Coord.FromUnityPos(ep.position), Coord.FromUnityRot(ep.rotation), new THREE.Vector3(1, 1, 1));
                    m.premultiply(parent.matrixWorld);
                    m.decompose(e.position, e.quaternion, e.scale);
                }
                else
                {
                    e.position.copy(ac.position);
                    e.quaternion.copy(ac.quaternion);
                    e.scale.copy(ac.scale);
                }
                e.updateMatrixWorld(true);
                e.matrixWorldInverse.copy(e.matrixWorld).invert();
                e.fov = ac.fov;
                e.aspect = ac.aspect;
                e.near = ac.near;
                e.far = ac.far;
                if (hc != null && hc.stereoEnabled)
                    Raw(hc.GetStereoProjectionMatrix(i == 0 ? U.Camera.StereoscopicEye.Left : U.Camera.StereoscopicEye.Right), e.projectionMatrix);
                else
                    e.projectionMatrix.copy(ac.projectionMatrix);
                e.projectionMatrixInverse.copy(e.projectionMatrix).invert();
            }
        }

        /// Vetítési mátrix átmásolása (GL-konvenció mindkét oldalon, nincs koordináta-tükrözés: a nézettér azonos).
        internal static void Raw(U.Matrix4x4 m, THREE.Matrix4 t)
        {
            for (int c = 0; c < 4; c++)
                for (int r = 0; r < 4; r++)
                    t.elements[c * 4 + r] = m[r, c];
        }
    }

    // ====================================================================== WebXR-utánzat (OpenXR + XR Hands)
    /// DOMPointReadOnly (pose.transform.position / orientation).
    public sealed class XRPoint
    {
        public double x, y, z, w = 1;
        public XRPoint() { }
        public XRPoint(double x, double y, double z, double w = 1) { this.x = x; this.y = y; this.z = z; this.w = w; }
    }

    /// XRRigidTransform – three.js-koordinátában; matrix oszlopfolytonos (Matrix4.fromArray-hoz).
    public sealed class XRRigidTransform
    {
        public XRPoint position { get; internal set; }
        public XRPoint orientation { get; internal set; }
        public float[] matrix { get; internal set; }

        public XRRigidTransform inverse
        {
            get
            {
                var q = new THREE.Quaternion(orientation.x, orientation.y, orientation.z, orientation.w).invert();
                var p = new THREE.Vector3(-position.x, -position.y, -position.z).applyQuaternion(q);
                return make(p, q);
            }
        }

        internal static XRRigidTransform make(THREE.Vector3 p, THREE.Quaternion q)
        {
            var m = new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1));
            return new XRRigidTransform
            {
                position = new XRPoint(p.x, p.y, p.z, 1),
                orientation = new XRPoint(q.x, q.y, q.z, q.w),
                matrix = m.toArray(new float[16])
            };
        }

        /// Unity követési térbeli póz → three.js-koordinátás transzformáció.
        internal static XRRigidTransform fromUnity(U.Pose p)
        {
            return make(Coord.FromUnityPos(p.position), Coord.FromUnityRot(p.rotation));
        }
    }

    /// XRPose / XRJointPose.
    public class XRPose
    {
        public XRRigidTransform transform { get; internal set; }
        public bool emulatedPosition { get; internal set; }
    }
    public sealed class XRJointPose : XRPose
    {
        public double radius { get; internal set; }
    }

    /// XRSpace (targetRaySpace, gripSpace, ízület).
    public class XRSpace
    {
        /// A tér pózát adja a Unity követési terében (null: nem követett).
        internal Func<U.Pose?> provider;

        /// A tér pózának feloldása (követési tér, Unity-koordináták).
        internal static bool resolve(XRSpace s, out U.Pose p)
        {
            p = U.Pose.identity;
            if (s == null) return false;
            if (s is XRReferenceSpace) return true;
            if (s is XRJointSpace j) return XrBackend.JointPose(j.handKey, j.jid, out p, out _);
            if (s.provider != null)
            {
                U.Pose? r = null;
                try { r = s.provider(); } catch (Exception) { r = null; }
                if (r.HasValue) { p = r.Value; return true; }
            }
            return false;
        }
    }
    public sealed class XRReferenceSpace : XRSpace { }

    /// XRJointSpace – a kéz egy ízülete (WebXR-név: "wrist", "index-finger-tip" …; XR Hands XRHandJointID-re képezve).
    public sealed class XRJointSpace : XRSpace
    {
        public string jointName { get; internal set; }
        internal string handKey;
        internal UHands.XRHandJointID jid;
    }

    /// XRHand – src.hand.get("index-finger-tip"); nem követett kéznél / ismeretlen névre null.
    public sealed class XRHand
    {
        internal string key;
        readonly Dictionary<string, XRJointSpace> _j = new Dictionary<string, XRJointSpace>();

        public int size => XrBackend.JointNames.Length;

        public XRJointSpace get(string jointName)
        {
            if (jointName == null || !XrBackend.HandTracked(key)) return null;
            if (_j.TryGetValue(jointName, out var s)) return s;
            if (!XrBackend.JointIds.TryGetValue(jointName, out var id)) return null;
            s = new XRJointSpace { jointName = jointName, handKey = key, jid = id };
            _j[jointName] = s;
            return s;
        }

        public IEnumerable<string> keys() { return XrBackend.JointNames; }
    }

    /// GamepadButton.
    public sealed class GamepadButton
    {
        public bool pressed, touched;
        public double value;
    }

    /// GamepadHapticActuator – pulse(erő 0..1, ms) → OpenXR haptikus impulzus.
    public sealed class GamepadHapticActuator
    {
        internal UXR.InputDevice device;

        public JsPromise<bool> pulse(double value, double durationMs)
        {
            bool ok = false;
            try
            {
                if (device.isValid && device.TryGetHapticCapabilities(out var caps) && caps.supportsImpulse)
                {
                    var a = double.IsNaN(value) ? 0 : Math.Max(0, Math.Min(1, value));
                    var sec = double.IsNaN(durationMs) ? 0 : Math.Max(0, durationMs / 1000.0);
                    ok = device.SendHapticImpulse(0, (float)a, (float)sec);
                }
            }
            catch (Exception) { ok = false; }
            return JsPromise.resolve(ok);
        }
    }

    /// Gamepad – a WebXR „xr-standard” kiosztás: buttons[0] ravasz, [1] markolat, [3] kar-nyomás, [4] A/X, [5] B/Y; axes[2], axes[3] a kar.
    public sealed class Gamepad
    {
        public List<GamepadButton> buttons { get; internal set; }
        public List<double> axes { get; internal set; }
        public List<GamepadHapticActuator> hapticActuators { get; internal set; }
        public string mapping => "xr-standard";
        public bool connected { get; internal set; }

        internal static Gamepad make(bool haptic, UXR.InputDevice dev)
        {
            var g = new Gamepad
            {
                buttons = new List<GamepadButton>(),
                axes = new List<double> { 0, 0, 0, 0 },
                hapticActuators = new List<GamepadHapticActuator>(),
                connected = true
            };
            for (int i = 0; i < 6; i++) g.buttons.Add(new GamepadButton());
            if (haptic) g.hapticActuators.Add(new GamepadHapticActuator { device = dev });
            return g;
        }
    }

    /// XRInputSource.
    public sealed class XRInputSource
    {
        /// "left" | "right" | "none".
        public string handedness { get; internal set; }
        /// "tracked-pointer" | "gaze" | "screen".
        public string targetRayMode { get; internal set; }
        public XRSpace targetRaySpace { get; internal set; }
        /// Kézkövetésnél null.
        public XRSpace gripSpace { get; internal set; }
        /// Kontrollernél null.
        public XRHand hand { get; internal set; }
        /// Kézkövetésnél is van (a csippentés a buttons[0]), de haptika nélkül.
        public Gamepad gamepad { get; internal set; }
        public List<string> profiles { get; internal set; }
        /// A Unity-oldali kontroller (kéznél érvénytelen).
        internal UXR.InputDevice device;
    }

    /// XRFrame.
    public sealed class XRFrame
    {
        public XRSession session { get; internal set; }

        /// getPose(tér, alaptér) – nem követett forrásra null.
        public XRPose getPose(XRSpace space, XRSpace baseSpace)
        {
            if (!XRSpace.resolve(space, out var s)) return null;
            if (!XRSpace.resolve(baseSpace, out var b)) return null;
            return new XRPose { transform = XRRigidTransform.fromUnity(rel(b, s)), emulatedPosition = false };
        }

        /// getJointPose(ízület, alaptér) – nem követett ízületre null.
        public XRJointPose getJointPose(XRJointSpace joint, XRSpace baseSpace)
        {
            if (joint == null) return null;
            if (!XrBackend.JointPose(joint.handKey, joint.jid, out var s, out var radius)) return null;
            if (!XRSpace.resolve(baseSpace, out var b)) return null;
            return new XRJointPose { transform = XRRigidTransform.fromUnity(rel(b, s)), emulatedPosition = false, radius = radius };
        }

        public XRPose getViewerPose(XRReferenceSpace space)
        {
            if (!XrBackend.HeadPose(out var h)) return null;
            if (!XRSpace.resolve(space, out var b)) return null;
            return new XRPose { transform = XRRigidTransform.fromUnity(rel(b, h)), emulatedPosition = false };
        }

        /// s póza a b térben (mindkettő követési térben adott).
        internal static U.Pose rel(U.Pose b, U.Pose s)
        {
            var ib = U.Quaternion.Inverse(b.rotation);
            return new U.Pose(ib * (s.position - b.position), ib * s.rotation);
        }
    }

    /// XRInputSourceEvent ("selectstart" / "selectend" / "select" / "squeezestart" …).
    public sealed class XRInputSourceEvent
    {
        public string type;
        public XRInputSource inputSource;
        public XRFrame frame;
    }

    /// XRSession.
    public sealed class XRSession
    {
        public List<XRInputSource> inputSources { get; internal set; } = new List<XRInputSource>();

        /// "visible" | "visible-blurred" | "hidden".
        public string visibilityState => BR2Main.appPaused ? "hidden" : (U.Application.isFocused ? "visible" : "visible-blurred");

        public double? frameRate
        {
            get
            {
                var d = XrBackend.display;
                if (d != null && d.TryGetDisplayRefreshRate(out float r) && r > 0) return r;
                return null;
            }
        }

        /// BR2-TODO: a támogatott frissítési frekvenciák listája a Meta-kiterjesztés nélkül nem kérdezhető le – csak az aktuális.
        public float[] supportedFrameRates
        {
            get
            {
                var f = frameRate;
                return f.HasValue ? new[] { (float)f.Value } : new float[0];
            }
        }

        /// BR2-TODO: a képfrissítés kérése (72/90/120 Hz) Meta OpenXR-kiterjesztést igényel; itt csak feloldódik.
        public JsPromise<object> updateTargetFrameRate(double rate)
        {
            return JsPromise.resolve<object>(null);
        }

        readonly Dictionary<string, List<Action<XRInputSourceEvent>>> _ls = new Dictionary<string, List<Action<XRInputSourceEvent>>>();

        public void addEventListener(string type, Action<XRInputSourceEvent> listener)
        {
            if (type == null || listener == null) return;
            if (!_ls.TryGetValue(type, out var l)) _ls[type] = l = new List<Action<XRInputSourceEvent>>();
            if (!l.Contains(listener)) l.Add(listener);
        }

        public void removeEventListener(string type, Action<XRInputSourceEvent> listener)
        {
            if (type == null || listener == null) return;
            if (_ls.TryGetValue(type, out var l)) l.Remove(listener);
        }

        /// BR2-TODO: a Quest-alkalmazásban a VR-munkamenet nem zárható le a játékból; csak feloldódik.
        public JsPromise<object> end()
        {
            return JsPromise.resolve<object>(null);
        }

        internal void dispatch(XRInputSourceEvent e)
        {
            if (e == null || e.type == null) return;
            if (!_ls.TryGetValue(e.type, out var l) || l.Count == 0) return;
            foreach (var f in l.ToArray())
            {
                try { f(e); } catch (Exception ex) { U.Debug.LogException(ex); }
            }
        }
    }

    // ====================================================================== az interakciós szerződés (userData.xr)
    /// userData["xr"] = new XrHandler { hover = …, click = … } – a séta-motor pontosan így hívja:
    ///   hover(true, hit, key) / hover(false, null, key); move(hit, key); down(hit, S0, key); drag(S0, key); up(S0, key); click(hit, S0, key).
    /// key: "left" | "right" | "none". A null mezőt a motor kihagyja (JS: if (h.click) …).
    public sealed class XrHandler
    {
        public Action<bool, THREE.Intersection, string> hover;
        public Action<THREE.Intersection, string> move;
        public Action<THREE.Intersection, XrSource, string> down;
        public Action<XrSource, string> drag;
        public Action<XrSource, string> up;
        public Action<THREE.Intersection, XrSource, string> click;
    }

    /// A kéz ízületi pontjai (S0.jp) – világtérben; c és w csak kitalált (teszt-) pózban.
    public sealed class XrJoints
    {
        /// thumb-tip, index-finger-phalanx-proximal, index-finger-phalanx-intermediate, index-finger-tip,
        /// middle-finger-tip, ring-finger-tip, pinky-finger-tip, middle-finger-phalanx-proximal.
        public THREE.Vector3 tt, ip, ii, it, mt, rt, pt, mp;
        /// Teszt-póz: tenyérközép és csukló felülírása.
        public THREE.Vector3 c, w;
    }

    /// XRP.src[key] (S0) – egy kéz/kontroller képkockánkénti állapota (világtérben, a rig alatt).
    public sealed class XrSource
    {
        public XRInputSource src;
        /// A sugár kezdőpontja és iránya.
        public THREE.Vector3 o, d;
        /// Kézkövetés-e (nem kontroller).
        public bool hand;
        /// A kéz helye a játéktérben (a rig forgatásától független) – a „csippentve forgatáshoz”.
        public XRPoint lo;
        /// A markolat világmátrixa (kontrollernél), különben null.
        public THREE.Matrix4 grip;
        // ---- xrPalm
        public bool palmUp;
        public THREE.Vector3 palmC, palmN, wristJ, handDir, tip;
        public double palmScore;
        public XrJoints jp;
        public double faceScore;
        public int faceSide;
        // ---- kézi mozgás (xrLoco)
        public bool fist;
        /// A játék/motor saját képkockánkénti mezői (JS-ben dinamikusan ráírt kulcsok).
        public JsObj extra = new JsObj();
    }

    /// xrResolve eredménye: "obj" (saját 3D-s kezelő) vagy "el" (A-Frame .hotspot entitás).
    public sealed class XrTarget
    {
        public string kind;
        public THREE.Object3D o;
        public AEntity el;
        public XrHandler h;
        public THREE.Intersection hit;
    }

    /// XRP.ray[key] – a sugár megjelenítése (g: vonal-csoport, cur: kurzor, halo: kurzor körüli gyűrű).
    public sealed class XrRay
    {
        public THREE.Object3D g, cur, halo;
    }

    /// XRP.stick[key] – a kar állapota (kontroller).
    public sealed class XrStick
    {
        public double x, y;
        public bool turned;
        public JsObj extra = new JsObj();
    }

    /// XRP.spin[key] – „üres helyre csippentve forgatás” állapota.
    public sealed class XrSpin
    {
        public double x0, yaw0;
        public JsObj extra = new JsObj();
    }

    /// XRP.wristP – a csuklómenü panelje (m: a háló).
    public sealed class XrWristPanel
    {
        public THREE.Object3D m;
        public JsObj extra = new JsObj();
    }

    /// Az XR-bemenet állapota (JS: const XRP = { on, session, src, ray, hov, press, drag, extra, … }).
    public sealed class XRP
    {
        public bool on;
        public XRSession session;
        public Action<XRInputSourceEvent> onSS, onSE;
        public readonly Dictionary<string, XrSource> src = new Dictionary<string, XrSource>();
        public readonly Dictionary<string, XrRay> ray = new Dictionary<string, XrRay>();
        public readonly Dictionary<string, XrTarget> hov = new Dictionary<string, XrTarget>();
        public readonly Dictionary<string, XrTarget> press = new Dictionary<string, XrTarget>();
        public readonly Dictionary<string, XrTarget> drag = new Dictionary<string, XrTarget>();
        /// A játék saját célozható objektumai (T.xr.extra.add(m) / delete(m)).
        public readonly HashSet<THREE.Object3D> extra = new HashSet<THREE.Object3D>();
        public readonly Dictionary<string, List<bool>> btnPrev = new Dictionary<string, List<bool>>();
        public THREE.Object3D wrist;
        public XrWristPanel wristP;
        public THREE.Vector2 panelUV;
        public readonly Dictionary<string, XrSpin> spin = new Dictionary<string, XrSpin>();
        public readonly Dictionary<string, XrStick> stick = new Dictionary<string, XrStick>();
        public THREE.Object3D bar;
        /// Csippentés-állapot kezenként (a világ-modul két kezes nagyításához). xrStop után üres.
        public Dictionary<string, bool> pinch = new Dictionary<string, bool>();
        /// Tesztekhez: kitalált kézpóz kezenként (az emulátor nem tud öklöt).
        public Dictionary<string, Func<XrJoints>> fakeJ;
        /// Egyszeri hibajelzők (bxErr, akErr, lerr).
        public int bxErr, akErr, lerr;

        /// xrPulse(src, erő, ms) – haptika, hibát elnyel.
        public void pulse(XRInputSource src, double v, double ms) { Tour.xrPulse(src, v, ms); }

        /// Kulccsal ("left"/"right").
        public void pulse(string key, double v, double ms)
        {
            if (key == null) return;
            if (src.TryGetValue(key, out var S) && S != null) Tour.xrPulse(S.src, v, ms);
        }
    }

    // ====================================================================== A-Frame-utánzat (sceneEl, rig, cam, sky …)
    /// classList (DOMTokenList).
    public sealed class DOMTokenList
    {
        readonly List<string> _t = new List<string>();

        public void add(params string[] tokens)
        {
            if (tokens == null) return;
            foreach (var t in tokens) if (!string.IsNullOrEmpty(t) && !_t.Contains(t)) _t.Add(t);
        }

        public void remove(params string[] tokens)
        {
            if (tokens == null) return;
            foreach (var t in tokens) if (t != null) _t.Remove(t);
        }

        public bool contains(string token) { return token != null && _t.Contains(token); }

        public bool toggle(string token, bool? force = null)
        {
            bool on = force ?? !contains(token);
            if (on) add(token); else remove(token);
            return on;
        }

        internal string value => string.Join(" ", _t);

        internal void setValue(string s)
        {
            _t.Clear();
            if (s == null) return;
            add(s.Split(new[] { ' ', '\t', '\n' }, StringSplitOptions.RemoveEmptyEntries));
        }
    }

    /// A-Frame entitás (a-entity / a-scene / a-camera) – object3D-vel és komponensekkel.
    public class AEntity
    {
        public string id = "";
        public THREE.Object3D object3D { get; }
        /// components["look-controls"] stb. – komponensenként JsObj (pl. cam.components["look-controls"]["yawObject"]).
        public readonly Dictionary<string, JsObj> components = new Dictionary<string, JsObj>();
        public readonly DOMTokenList classList = new DOMTokenList();
        public bool isPlaying { get; internal set; } = true;

        readonly Dictionary<string, object> _attrs = new Dictionary<string, object>();
        readonly Dictionary<string, List<Action<JsObj>>> _ls = new Dictionary<string, List<Action<JsObj>>>();
        static readonly ConditionalWeakTable<THREE.Object3D, AEntity> _map = new ConditionalWeakTable<THREE.Object3D, AEntity>();

        public AEntity(THREE.Object3D object3D = null)
        {
            this.object3D = object3D ?? new THREE.Group();
            _map.Remove(this.object3D);
            _map.Add(this.object3D, this);
        }

        public void setAttribute(string name, object value)
        {
            if (name == null) return;
            switch (name)
            {
                case "visible":
                    object3D.visible = value is bool b ? b : !(value is string s0 && s0.Trim() == "false");
                    return;
                case "position":
                    { var v = vec(value); if (v != null) object3D.position.copy(v); }
                    return;
                case "rotation":
                    {
                        // A-Frame: fokban, "YXZ" sorrend.
                        var v = vec(value);
                        if (v != null)
                        {
                            object3D.rotation.order = "YXZ";
                            object3D.rotation.set(v.x * THREE.MathUtils.DEG2RAD, v.y * THREE.MathUtils.DEG2RAD, v.z * THREE.MathUtils.DEG2RAD);
                        }
                    }
                    return;
                case "scale":
                    { var v = vec(value); if (v != null) object3D.scale.copy(v); }
                    return;
                case "class":
                    classList.setValue(value as string);
                    return;
                case "id":
                    id = value as string ?? "";
                    return;
            }
            if (value is JsObj jo)
            {
                if (!components.TryGetValue(name, out var c)) components[name] = c = new JsObj();
                foreach (var kv in jo) c[kv.Key] = kv.Value;
                return;
            }
            _attrs[name] = value;
        }

        public void setAttribute(string name, string property, object value)
        {
            if (name == null || property == null) return;
            if (!components.TryGetValue(name, out var c)) components[name] = c = new JsObj();
            c[property] = value;
            if (name == "position" || name == "rotation" || name == "scale")
            {
                var v = name == "position" ? object3D.position.clone()
                      : name == "scale" ? object3D.scale.clone()
                      : new THREE.Vector3(object3D.rotation.x * THREE.MathUtils.RAD2DEG, object3D.rotation.y * THREE.MathUtils.RAD2DEG, object3D.rotation.z * THREE.MathUtils.RAD2DEG);
                double d = toNum(value);
                if (property == "x") v.x = d; else if (property == "y") v.y = d; else if (property == "z") v.z = d;
                setAttribute(name, v);
            }
            else if (name == "visible") setAttribute("visible", value);
        }

        public object getAttribute(string name)
        {
            if (name == null) return null;
            switch (name)
            {
                case "visible": return object3D.visible;
                case "position": return object3D.position;
                case "rotation": return new THREE.Vector3(object3D.rotation.x * THREE.MathUtils.RAD2DEG, object3D.rotation.y * THREE.MathUtils.RAD2DEG, object3D.rotation.z * THREE.MathUtils.RAD2DEG);
                case "scale": return object3D.scale;
                case "class": return classList.value;
                case "id": return id;
            }
            if (components.TryGetValue(name, out var c)) return c;
            return _attrs.TryGetValue(name, out var v) ? v : null;
        }

        public void removeAttribute(string name)
        {
            if (name == null) return;
            if (name == "class") { classList.setValue(null); return; }
            components.Remove(name);
            _attrs.Remove(name);
        }

        /// emit("mouseenter" | "mouseleave" | "click", részletek) – az A-Frame szerint a szülő-entitásokhoz is felbuborékol.
        public void emit(string name, JsObj detail = null)
        {
            if (name == null) return;
            var ev = new JsObj { ["type"] = name, ["detail"] = detail ?? new JsObj(), ["target"] = this };
            invoke(name, ev);
            for (var o = object3D.parent; o != null; o = o.parent)
            {
                var p = elOf(o);
                if (p != null && p != this) p.invoke(name, ev);
            }
        }

        void invoke(string name, JsObj ev)
        {
            if (!_ls.TryGetValue(name, out var l) || l.Count == 0) return;
            foreach (var f in l.ToArray())
            {
                try { f(ev); } catch (Exception e) { U.Debug.LogException(e); }
            }
        }

        public void addEventListener(string type, Action<JsObj> listener)
        {
            if (type == null || listener == null) return;
            if (!_ls.TryGetValue(type, out var l)) _ls[type] = l = new List<Action<JsObj>>();
            if (!l.Contains(listener)) l.Add(listener);
        }

        public void removeEventListener(string type, Action<JsObj> listener)
        {
            if (type == null || listener == null) return;
            if (_ls.TryGetValue(type, out var l)) l.Remove(listener);
        }

        /// Az Object3D → entitás hozzárendelés (JS: o.el). Nincs entitás → null.
        public static AEntity elOf(THREE.Object3D o)
        {
            if (o == null) return null;
            return _map.TryGetValue(o, out var e) ? e : null;
        }

        static double toNum(object v)
        {
            if (v is double d) return d;
            if (v is float f) return f;
            if (v is int i) return i;
            if (v is string s && double.TryParse(s.Trim(), NumberStyles.Float, CultureInfo.InvariantCulture, out var r)) return r;
            return 0;
        }

        static THREE.Vector3 vec(object v)
        {
            if (v is THREE.Vector3 a) return a.clone();
            if (v is JsObj o) return new THREE.Vector3(o.num("x", 0), o.num("y", 0), o.num("z", 0));
            if (v is string s)
            {
                var p = s.Split(new[] { ' ', '\t', ',' }, StringSplitOptions.RemoveEmptyEntries);
                return new THREE.Vector3(p.Length > 0 ? toNum(p[0]) : 0, p.Length > 1 ? toNum(p[1]) : 0, p.Length > 2 ? toNum(p[2]) : 0);
            }
            return null;
        }
    }

    /// a-scene (T.sceneEl): renderer, object3D (a THREE.Scene), camera, canvas.
    public sealed class AScene : AEntity
    {
        internal AScene(THREE.Scene scene, THREE.Renderer renderer) : base(scene)
        {
            this.renderer = renderer;
        }

        public THREE.Renderer renderer { get; }
        public THREE.Scene scene => object3D as THREE.Scene;
        /// Az aktív kamera (VR-ben az XR-kamera fő példánya).
        public THREE.Camera camera { get; internal set; }
        public HtmlElement canvas => renderer != null ? renderer.domElement : null;
        /// Az A-Frame a Quest böngészőjében nem „mobil” (isMobileVR igen).
        public bool isMobile => false;

        /// BR2-TODO: a Quest-alkalmazás mindig VR-ben indul; a belépés/kilépés nem kérhető a játékból.
        public JsPromise<object> enterVR() { return JsPromise.resolve<object>(null); }
        public JsPromise<object> exitVR() { return JsPromise.resolve<object>(null); }

        public bool @is(string state)
        {
            switch (state)
            {
                case "vr-mode": return XrBackend.Presenting;
                case "ar-mode": return false;
                case "loaded": return true;
                case "renderstarted": return true;
                default: return false;
            }
        }
    }

    /// T.vrPanel – a séta-motor VR-panele.
    public sealed class VrPanel
    {
        /// turn(irány) – a panel elforgatása a nézet felé.
        /// BR2-TODO: a séta-motor eredeti panel-elhelyezése nem volt mellékelve; itt a fej körül, a meglévő vízszintes
        /// távolságon a nézési irányba (+dir radián) fordul, és a fej felé néz.
        public void turn(double dir = 0)
        {
            var T = Tour.T;
            if (obj == null || T == null) return;
            var head = T.headPos(new THREE.Vector3());
            obj.updateWorldMatrix(true, false);
            var wp = obj.getWorldPosition(new THREE.Vector3());
            var dist = Math.Sqrt((wp.x - head.x) * (wp.x - head.x) + (wp.z - head.z) * (wp.z - head.z));
            if (dist < 1e-3) dist = 1;
            var yaw = T.camYaw() + (double.IsNaN(dir) ? 0 : dir);
            var target = new THREE.Vector3(head.x - Math.Sin(yaw) * dist, wp.y, head.z - Math.Cos(yaw) * dist);
            double parentYaw = 0;
            if (obj.parent != null)
            {
                obj.parent.worldToLocal(target);
                var pq = obj.parent.getWorldQuaternion(new THREE.Quaternion());
                parentYaw = new THREE.Euler().setFromQuaternion(pq, "YXZ").y;
            }
            obj.position.copy(target);
            obj.rotation.set(obj.rotation.x, yaw - parentYaw, obj.rotation.z);
        }
        public THREE.Object3D obj;
        public bool open;
    }

    /// window.ZephyrWorld (a világ-modul állapota).
    public sealed class ZephyrWorldState
    {
        public bool active;
        /// A sugár hossza a világban (0 → 80 m).
        public double rayFar;
        public JsObj extra = new JsObj();
    }
}
