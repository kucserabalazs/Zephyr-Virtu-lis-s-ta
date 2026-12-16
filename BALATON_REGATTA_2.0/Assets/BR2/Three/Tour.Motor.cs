// FILE: Assets/BR2/Three/Tour.Motor.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: a séta-motor (T = window.ZephyrTour).
// Az XR-bemenet képkockánkénti feldolgozása (xrTick), a kiválasztás (xrSelect), a tenyér-felismerés (xrPalm)
// és a userData.xr szerződés hívásai: hover(true, hit, key) / hover(false, null, key); move(hit, key);
// down(hit, S0, key); drag(S0, key); up(S0, key); click(hit, S0, key).
// Csippentés kézzel: hüvelyk- és mutatóujjhegy < 0,028 m; kontrollerrel a ravasz (buttons[0]).
using System;
using System.Collections.Generic;
using U = UnityEngine;

namespace Zephyr.BR2.Three
{
    /// window.ZephyrTour. A játékkódban: static readonly Tour T = window.ZephyrTour; – utána T.inVR, T.xr.extra.add(m) …
    public sealed class Tour
    {
        /// Az egyetlen példány (BR2Main hozza létre).
        public static Tour T { get; internal set; }

        /// VR-munkamenetben vagyunk-e.
        public bool inVR => XrBackend.Presenting;
        /// Az XR-bemenet állapota.
        public readonly XRP xr = new XRP();
        public AScene sceneEl { get; internal set; }
        /// Régi álnév (T.scene.renderer).
        public AScene scene => sceneEl;
        /// A „játéktér” (rig) – a kezek/kontrollerek ennek koordinátáiban.
        public AEntity rig { get; internal set; }
        /// A kamera-entitás.
        public AEntity cam { get; internal set; }
        /// A kamera Object3D-je (VR-ben a fej).
        public THREE.Object3D camObj { get; internal set; }
        public AEntity sky { get; internal set; }
        public AEntity sky2 { get; internal set; }
        public AEntity spots { get; internal set; }
        public VrPanel vrPanel { get; internal set; }
        /// Az aktuális helyszín azonosítója.
        public string current;
        /// Képkockánkénti XR-hívások (a játék beregisztrálja; paraméter: performance.now() ms).
        public readonly List<Action<double>> xrRaf = new List<Action<double>>();
        /// A tó középpontja, belső/külső sugara, a háló sugár- és szögfelosztása.
        /// BR2-TODO: az értékeket a séta-motor helyszín-beállítása adja (nem volt mellékelve); a játék/világ-modul írja.
        public double cx, cz, r0, r1;
        public int NR, NA;

        // ------------------------------------------------------------------ belső állapot
        internal bool busy;
        internal XRFrame frame;
        internal readonly XRReferenceSpace refSpace = new XRReferenceSpace();
        AudioContext _ac;
        THREE.Object3D _yaw, _pitch;
        THREE.Raycaster _rc;
        readonly THREE.Matrix4 _m = new THREE.Matrix4();
        static readonly THREE.Vector3 _negZ = new THREE.Vector3(0, 0, -1);
        readonly Dictionary<string, XRInputSource> _hand = new Dictionary<string, XRInputSource>();
        readonly Dictionary<string, XRInputSource> _ctrl = new Dictionary<string, XRInputSource>();
        readonly Dictionary<string, XRInputSource> _active = new Dictionary<string, XRInputSource>();
        static readonly string[] KEYS = { "left", "right" };

        /// A csippentés küszöbe (hüvelyk- és mutatóujjhegy távolsága, m).
        const double PINCH_D = 0.028;
        /// BR2-TODO: a séta-motor eredeti küszöbei (tenyér felfelé, ököl, nyugalmi sugárhossz) nem voltak mellékelve.
        const double PALM_UP = 0.5;
        const double FIST_D = 0.07;
        const double RAY_IDLE = 1.5;
        /// A sugár alap hossza (m); a világban window.ZephyrWorld.rayFar (0 → 80 m).
        const double RAY_FAR = 80;

        // ------------------------------------------------------------------ felépítés (BR2Main.Awake)
        internal void init(BR2Main m)
        {
            _yaw = new THREE.Object3D();
            _pitch = new THREE.Object3D();
            _rc = new THREE.Raycaster();

            var scene3 = new THREE.Scene();
            var renderer = new THREE.WebGLRenderer();
            sceneEl = new AScene(scene3, renderer);

            var rigO = new THREE.Group();
            rigO.name = "rig";
            rig = new AEntity(rigO);
            rig.id = "rig";
            scene3.add(rigO);

            // A-Frame kamera-alapértékek: fov 80, near 0.005, far 10000; asztali módban userHeight 1.6.
            double aspect = (m != null && m.headCamera != null) ? m.headCamera.aspect : (double)U.Screen.width / Math.Max(1, U.Screen.height);
            var camera = new THREE.PerspectiveCamera(80, aspect, 0.005, 10000);
            camera.name = "camera";
            camera.rotation.order = "YXZ";
            camera.position.set(0, 1.6, 0);
            camObj = camera;
            cam = new AEntity(camera);
            cam.id = "cam";
            rigO.add(camera);

            _yaw.add(_pitch);
            cam.components["look-controls"] = new JsObj { ["enabled"] = true, ["yawObject"] = _yaw, ["pitchObject"] = _pitch };
            sceneEl.camera = camera;

            // BR2-TODO: az eredeti a-sky / helyszín-entitások tartalmát a séta-motor építi (nem volt mellékelve) – üres csoportok.
            sky = new AEntity(new THREE.Group()); sky.object3D.name = "sky"; sky.id = "sky"; scene3.add(sky.object3D);
            sky2 = new AEntity(new THREE.Group()); sky2.object3D.name = "sky2"; sky2.id = "sky2"; scene3.add(sky2.object3D);
            spots = new AEntity(new THREE.Group()); spots.object3D.name = "spots"; spots.id = "spots"; scene3.add(spots.object3D);
            vrPanel = new VrPanel();
        }

        // ------------------------------------------------------------------ nyilvános segédek
        /// A nézés vízszintes szöge (radián, three.js-ben az Y körül).
        public double camYaw()
        {
            camObj.updateWorldMatrix(true, false);
            var d = camObj.getWorldDirection(new THREE.Vector3());
            return Math.Atan2(-d.x, -d.z);
        }

        /// headPos(cél) – a fej világpozíciója.
        public THREE.Vector3 headPos(THREE.Vector3 target = null)
        {
            camObj.updateWorldMatrix(true, false);
            return camObj.getWorldPosition(target ?? new THREE.Vector3());
        }

        /// headY() – a fej magassága (világ).
        public double headY() { return headPos(new THREE.Vector3()).y; }

        /// ac() – a közös AudioContext (első híváskor jön létre).
        public AudioContext ac()
        {
            if (_ac == null)
            {
                _ac = new AudioContext();
                outBus = _ac.createGain();
                outBus.connect(_ac.destination);
                var sr = _ac.sampleRate;
                noiseBuf = _ac.createBuffer(1, Math.Floor(sr * 2), sr);
                var d = noiseBuf.getChannelData(0);
                for (int i = 0; i < d.Length; i++) d[i] = (float)(JsMath.random() * 2 - 1);
                var bm = BR2Main.instance;
                if (bm != null && bm.audioOut != null) bm.audioOut.context = _ac;
            }
            return _ac;
        }

        /// A közös kimeneti busz (minden hang ide kötődik).
        public GainNode outBus { get; internal set; }

        /// busMute(be) – a busz némítása/feloldása (rövid rámpával).
        public void busMute(bool mute)
        {
            var a = ac();
            var g = outBus.gain;
            var t = a.currentTime;
            g.cancelScheduledValues(t);
            g.setValueAtTime(g.value, t);
            // BR2-TODO: a rámpa hossza az eredetiből (nem volt mellékelve) – 0,05 s.
            g.linearRampToValueAtTime(mute ? 0 : 1, t + 0.05);
        }

        /// Közös fehérzaj-puffer (2 s, mono).
        public AudioBuffer noiseBuf { get; internal set; }

        /// xrForget(o) – az objektum kivétele a hov/press/drag/extra állapotból (eldobás előtt).
        public void xrForget(THREE.Object3D o)
        {
            if (o == null) return;
            foreach (var d in new[] { xr.hov, xr.press, xr.drag })
            {
                var ks = new List<string>(d.Keys);
                foreach (var k in ks)
                {
                    var t = d[k];
                    if (t != null && t.o == o) d.Remove(k);
                }
            }
            xr.extra.Remove(o);
        }

        /// setBusy(be) – töltés jelzése, közben a séta-motor nem fogad bemenetet.
        public void setBusy(bool busy) { this.busy = busy; }

        /// go(helyszín) – átlépés egy helyszínre.
        /// BR2-TODO: a séta-motor helyszín-rendszere (panorámák, átúszás) nem volt mellékelve; csak az azonosító változik.
        public void go(string spotId) { current = spotId; }

        // ------------------------------------------------------------------ fej / kamera (BR2Main.Update)
        internal void headTick(U.Camera hc)
        {
            if (inVR)
            {
                if (XrBackend.HeadPose(out var p))
                {
                    Coord.FromUnityPos(p.position, camObj.position);
                    Coord.FromUnityRot(p.rotation, camObj.quaternion);
                }
                var xrm = sceneEl.renderer.xr;
                xrm.updateCamera(this, hc);
                sceneEl.camera = xrm.getCamera();
            }
            else
            {
                // A-Frame look-controls: object3D.rotation.x = pitchObject.rotation.x; rotation.y = yawObject.rotation.y.
                // BR2-TODO (2D felület): asztali egér-/érintésvezérlés nincs.
                if (cam.components.TryGetValue("look-controls", out var lc) && lc != null && lc.truthy("enabled"))
                {
                    var y = lc.Get<THREE.Object3D>("yawObject");
                    var pt = lc.Get<THREE.Object3D>("pitchObject");
                    if (y != null && pt != null) camObj.rotation.set(pt.rotation.x, y.rotation.y, 0);
                }
                sceneEl.camera = camObj as THREE.Camera;
            }
        }

        /// Az XR Origin a three.js-rig világpozíciójába; asztali módban a Unity-kamera a camObj-ba (BR2Main.LateUpdate).
        internal void placeRig(BR2Main m)
        {
            if (m == null) return;
            var rigO = rig.object3D;
            rigO.updateWorldMatrix(true, true);
            var root = SceneSync.worldRoot;
            var W = Coord.ToUnityMatrix(rigO.matrixWorld);
            if (root != null) W = root.localToWorldMatrix * W;
            if (m.xrOrigin != null)
            {
                var ts = XrBackend.TrackingSpace(m);
                var L = (ts == null || ts == m.xrOrigin) ? U.Matrix4x4.identity : m.xrOrigin.worldToLocalMatrix * ts.localToWorldMatrix;
                var O = W * L.inverse;
                // BR2-TODO: a rig skálázása nem kerül át az XR Originre (csak hely és forgatás).
                m.xrOrigin.SetPositionAndRotation(O.GetPosition(), O.rotation);
            }
            if (m.headCamera != null)
            {
                var pc = camObj as THREE.PerspectiveCamera;
                if (pc != null)
                {
                    m.headCamera.nearClipPlane = (float)pc.near;
                    m.headCamera.farClipPlane = (float)pc.far;
                }
                if (!inVR)
                {
                    camObj.updateWorldMatrix(true, false);
                    var C = Coord.ToUnityMatrix(camObj.matrixWorld);
                    if (root != null) C = root.localToWorldMatrix * C;
                    m.headCamera.transform.SetPositionAndRotation(C.GetPosition(), C.rotation);
                    if (pc != null) m.headCamera.fieldOfView = (float)pc.fov;
                }
            }
        }

        // ------------------------------------------------------------------ a séta-motor belső XR-függvényei
        internal void xrStart()
        {
            if (xr.on) return;
            xr.on = true;
            xr.session = new XRSession();
            xr.onSS = e => xrSelect(e.inputSource, true);
            xr.onSE = e => xrSelect(e.inputSource, false);
            xr.session.addEventListener("selectstart", xr.onSS);
            xr.session.addEventListener("selectend", xr.onSE);
            sceneEl.renderer.xr.fire("sessionstart");
        }

        internal void xrStop()
        {
            if (!xr.on) return;
            foreach (var key in KEYS)
            {
                if (_active.TryGetValue(key, out var s) && s != null) setSource(key, null);
                dropKey(key);
            }
            foreach (var r in xr.ray.Values)
            {
                if (r == null) continue;
                if (r.g != null) r.g.removeFromParent();
                if (r.cur != null) r.cur.removeFromParent();
                if (r.halo != null) r.halo.removeFromParent();
            }
            xr.ray.Clear();
            xr.hov.Clear();
            xr.press.Clear();
            xr.drag.Clear();
            xr.src.Clear();
            xr.spin.Clear();
            xr.stick.Clear();
            xr.btnPrev.Clear();
            xr.pinch = new Dictionary<string, bool>();
            if (xr.session != null)
            {
                if (xr.onSS != null) xr.session.removeEventListener("selectstart", xr.onSS);
                if (xr.onSE != null) xr.session.removeEventListener("selectend", xr.onSE);
                xr.session.dispatch(new XRInputSourceEvent { type = "end" });
            }
            xr.onSS = null;
            xr.onSE = null;
            xr.session = null;
            xr.on = false;
            frame = null;
            _active.Clear();
            // A-Frame: kilépéskor a kamera visszakapja a userHeight magasságot.
            camObj.position.set(0, 1.6, 0);
            sceneEl.camera = camObj as THREE.Camera;
            sceneEl.renderer.xr.fire("sessionend");
        }

        internal XrTarget xrResolve(THREE.Intersection hit)
        {
            if (hit == null) return null;
            for (var o = hit.@object; o != null; o = o.parent)
            {
                var h = o.userData != null ? o.userData["xr"] as XrHandler : null;
                if (h != null) return new XrTarget { kind = "obj", o = o, h = h, hit = hit };
                var el = AEntity.elOf(o);
                if (el != null && el.classList.contains("hotspot")) return new XrTarget { kind = "el", o = o, el = el, hit = hit };
            }
            return null;
        }

        internal static bool xrSameTarget(XrTarget a, XrTarget b)
        {
            if (a == null || b == null) return false;
            if (a.kind != b.kind) return false;
            return a.kind == "el" ? a.el == b.el : a.o == b.o;
        }

        internal void xrSetHover(string key, XrTarget t, THREE.Intersection hit = null)
        {
            xr.hov.TryGetValue(key, out var prev);
            if (t != null && xrSameTarget(prev, t))
            {
                prev.hit = hit;
                if (prev.kind == "obj" && prev.h != null && prev.h.move != null) safe(() => prev.h.move(hit, key));
                return;
            }
            if (prev == null && t == null) return;
            if (prev != null)
            {
                xr.hov.Remove(key);
                if (prev.kind == "obj")
                {
                    if (prev.h != null && prev.h.hover != null) safe(() => prev.h.hover(false, null, key));
                }
                else if (prev.el != null) safe(() => prev.el.emit("mouseleave", new JsObj { ["cursorEl"] = null, ["intersection"] = null }));
            }
            if (t != null)
            {
                t.hit = hit;
                xr.hov[key] = t;
                if (t.kind == "obj")
                {
                    if (t.h != null && t.h.hover != null) safe(() => t.h.hover(true, hit, key));
                    if (t.h != null && t.h.move != null) safe(() => t.h.move(hit, key));
                }
                else if (t.el != null) safe(() => t.el.emit("mouseenter", new JsObj { ["cursorEl"] = null, ["intersection"] = hit }));
            }
        }

        internal static void xrPulse(XRInputSource src, double v, double ms)
        {
            try
            {
                var ha = src != null && src.gamepad != null ? src.gamepad.hapticActuators : null;
                if (ha != null && ha.Count > 0 && ha[0] != null) ha[0].pulse(v, ms);
            }
            catch (Exception) { }
        }

        internal void xrSelect(XRInputSource src, bool down)
        {
            if (src == null) return;
            var key = src.handedness ?? "none";
            if (!xr.src.TryGetValue(key, out var S0) || S0 == null) return;
            if (down)
            {
                xr.hov.TryGetValue(key, out var t);
                if (busy && t == null) return;   // 2026-12-16: világ közben a célzott tárgyak (tábla, gomb, palló) működnek; üres helyre csippentés nem forgat
                if (t == null)
                {
                    // Üres helyre csippentés: forgatás kezdete.
                    // BR2-TODO: a forgatás képlete (kézmozgás → rig-szög) a séta-motorból hiányzik; csak az állapot jön létre.
                    xr.spin[key] = new XrSpin { x0 = S0.lo != null ? S0.lo.x : 0, yaw0 = rig.object3D.rotation.y };
                    return;
                }
                xr.press[key] = t;
                if (t.kind == "obj")
                {
                    if (t.h != null && t.h.drag != null) xr.drag[key] = t;
                    if (t.h != null && t.h.down != null) safe(() => t.h.down(t.hit, S0, key));
                }
                else if (t.el != null) safe(() => t.el.emit("mousedown", new JsObj { ["cursorEl"] = null, ["intersection"] = t.hit }));
            }
            else
            {
                xr.spin.Remove(key);
                if (!xr.press.TryGetValue(key, out var t) || t == null) { xr.press.Remove(key); xr.drag.Remove(key); return; }
                xr.press.Remove(key);
                xr.drag.Remove(key);
                xr.hov.TryGetValue(key, out var hv);
                if (t.kind == "obj")
                {
                    if (t.h != null && t.h.up != null) safe(() => t.h.up(S0, key));
                    if (t.h != null && t.h.click != null && xrSameTarget(t, hv))
                    {
                        var ch = hv.hit ?? t.hit;
                        safe(() => t.h.click(ch, S0, key));
                    }
                }
                else if (t.el != null)
                {
                    safe(() => t.el.emit("mouseup", new JsObj { ["cursorEl"] = null, ["intersection"] = t.hit }));
                    if (xrSameTarget(t, hv))
                    {
                        var ch = hv.hit ?? t.hit;
                        safe(() => t.el.emit("click", new JsObj { ["cursorEl"] = null, ["intersection"] = ch }));
                    }
                }
            }
        }

        internal void xrTick()
        {
            if (!inVR)
            {
                if (xr.on) xrStop();
                frame = null;
                return;
            }
            if (!xr.on) xrStart();
            frame = new XRFrame { session = xr.session };
            var rigO = rig.object3D;
            rigO.updateWorldMatrix(true, true);
            foreach (var key in KEYS) tickKey(key, rigO);
        }

        internal void xrPalm(XrSource S0, XRInputSource src, XRFrame frame, XRReferenceSpace @ref, THREE.Object3D parent)
        {
            XrJoints J = null;
            THREE.Vector3 wrist = null, pinkyP = null;
            if (xr.fakeJ != null && src != null && src.handedness != null && xr.fakeJ.TryGetValue(src.handedness, out var fake) && fake != null)
            {
                J = fake();
                if (J != null) { wrist = J.w; pinkyP = J.pt; }
            }
            if (J == null)
            {
                THREE.Vector3 jw(string n)
                {
                    var js = src != null && src.hand != null ? src.hand.get(n) : null;
                    if (js == null || frame == null) return null;
                    var p = frame.getJointPose(js, @ref);
                    if (p == null) return null;
                    var v = new THREE.Vector3(p.transform.position.x, p.transform.position.y, p.transform.position.z);
                    return parent != null ? parent.localToWorld(v) : v;
                }
                J = new XrJoints
                {
                    tt = jw("thumb-tip"),
                    ip = jw("index-finger-phalanx-proximal"),
                    ii = jw("index-finger-phalanx-intermediate"),
                    it = jw("index-finger-tip"),
                    mt = jw("middle-finger-tip"),
                    rt = jw("ring-finger-tip"),
                    pt = jw("pinky-finger-tip"),
                    mp = jw("middle-finger-phalanx-proximal")
                };
                wrist = jw("wrist");
                pinkyP = jw("pinky-finger-phalanx-proximal");
            }
            S0.jp = J;
            var w = J.w ?? wrist;
            if (w == null || J.mp == null || J.ip == null || pinkyP == null)
            {
                S0.palmUp = false; S0.palmScore = 0; S0.faceScore = 0; S0.faceSide = 0; S0.fist = false;
                S0.palmC = null; S0.palmN = null; S0.wristJ = null; S0.handDir = null;
                S0.tip = J.it != null ? J.it.clone() : null;
                return;
            }
            // BR2-TODO: a séta-motor eredeti tenyér-képletei nem voltak mellékelve; geometriai megfelelők:
            // tenyérközép = (csukló + középső ujjtő) / 2; tenyérnormál a mutató- és kisujjtőből, a tenyér felé.
            var palmC = J.c != null ? J.c.clone() : w.clone().add(J.mp).multiplyScalar(0.5);
            var handDir = J.mp.clone().sub(w).normalize();
            var n = new THREE.Vector3().crossVectors(J.ip.clone().sub(w), pinkyP.clone().sub(w)).normalize();
            if (src != null && src.handedness == "left") n.negate();
            var head = headPos(new THREE.Vector3());
            var toHead = head.clone().sub(palmC).normalize();
            var camDir = camObj.getWorldDirection(new THREE.Vector3());
            var right = camDir.clone().cross(THREE.Object3D.DEFAULT_UP).normalize();
            var fromHead = palmC.clone().sub(head);
            S0.palmC = palmC;
            S0.palmN = n;
            S0.wristJ = w.clone();
            S0.handDir = handDir;
            S0.tip = J.it != null ? J.it.clone() : null;
            S0.palmScore = n.dot(toHead);
            S0.palmUp = S0.palmScore > PALM_UP;
            S0.faceScore = fromHead.clone().normalize().dot(camDir);
            S0.faceSide = fromHead.dot(right) >= 0 ? 1 : -1;
            if (J.it != null && J.mt != null && J.rt != null && J.pt != null)
            {
                var s = J.it.distanceTo(palmC) + J.mt.distanceTo(palmC) + J.rt.distanceTo(palmC) + J.pt.distanceTo(palmC);
                S0.fist = s / 4 < FIST_D;
            }
            else S0.fist = false;
        }

        internal List<THREE.Object3D> xrTargets()
        {
            var list = new List<THREE.Object3D>();
            foreach (var o in xr.extra) if (o != null) list.Add(o);
            // 2026-12-16: a világ (kikötő, futam) T.setBusy(true) alatt fut – a böngészős motorban a „foglalt” jelző csak a séta saját
            // pontjait tiltotta, a világ céljait (xr.extra) nem. Ezért a pontok csak szabad állapotban, a világ céljai mindig.
            if (!busy && spots != null && spots.object3D != null) list.Add(spots.object3D);
            return list;
        }

        internal XrRay xrRayMesh(string key)
        {
            // BR2-TODO: a séta-motor eredeti sugár-megjelenése (színek, méretek) nem volt mellékelve – semleges fehér sugár.
            var g = new THREE.Group();
            g.name = "xr-ray-" + key;
            var lg = new THREE.BufferGeometry();
            lg.setFromPoints(new List<THREE.Vector3> { new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1) });
            var line = new THREE.Line(lg, new THREE.LineBasicMaterial(new THREE.MatParams { color = "#ffffff", transparent = true, opacity = .55, depthWrite = false }));
            line.renderOrder = 998;
            line.frustumCulled = false;
            g.add(line);
            var cur = new THREE.Mesh(new THREE.SphereGeometry(.008, 12, 8),
                new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#ffffff", transparent = true, depthTest = false, depthWrite = false }));
            cur.name = "xr-cur-" + key;
            cur.renderOrder = 999;
            var halo = new THREE.Mesh(new THREE.RingGeometry(.014, .02, 32),
                new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#ffffff", transparent = true, opacity = .5, side = THREE.DoubleSide, depthTest = false, depthWrite = false }));
            halo.name = "xr-halo-" + key;
            halo.renderOrder = 999;
            g.visible = false;
            cur.visible = false;
            halo.visible = false;
            sceneEl.object3D.add(g, cur, halo);
            return new XrRay { g = g, cur = cur, halo = halo };
        }

        // ------------------------------------------------------------------ belső segédek
        void tickKey(string key, THREE.Object3D rigO)
        {
            if (simOn && key == "right") { tickSimKey(key); return; }
            var s = pickSource(key);
            setSource(key, s);
            if (s == null) { dropKey(key); return; }

            if (!xr.src.TryGetValue(key, out var S0) || S0 == null)
            {
                S0 = new XrSource { o = new THREE.Vector3(), d = new THREE.Vector3(0, 0, -1) };
                xr.src[key] = S0;
            }
            S0.src = s;
            S0.hand = s.hand != null;

            var rp = frame.getPose(s.targetRaySpace, refSpace);
            if (rp == null)
            {
                xrSetHover(key, null);
                hideRay(key);
                return;
            }
            _m.fromArray(rp.transform.matrix).premultiply(rigO.matrixWorld);
            S0.o.setFromMatrixPosition(_m);
            S0.d.set(0, 0, -1).transformDirection(_m);

            if (S0.hand)
            {
                S0.grip = null;
                var wj = s.hand.get("wrist");
                var wp = wj != null ? frame.getJointPose(wj, refSpace) : null;
                S0.lo = cp(wp != null ? wp.transform.position : rp.transform.position);
                xrPalm(S0, s, frame, refSpace, rigO);
            }
            else
            {
                var gp = frame.getPose(s.gripSpace, refSpace);
                if (gp != null)
                {
                    if (S0.grip == null) S0.grip = new THREE.Matrix4();
                    S0.grip.fromArray(gp.transform.matrix).premultiply(rigO.matrixWorld);
                    S0.lo = cp(gp.transform.position);
                }
                else
                {
                    S0.grip = null;
                    S0.lo = cp(rp.transform.position);
                }
                S0.palmUp = false; S0.palmScore = 0; S0.faceScore = 0; S0.faceSide = 0; S0.fist = false;
                S0.jp = null; S0.palmC = null; S0.palmN = null; S0.wristJ = null; S0.handDir = null; S0.tip = null;
            }

            readPad(key, s);

            // ---- sugár-találat a userData.xr-es objektumokra
            if (!xr.ray.TryGetValue(key, out var R) || R == null) { R = xrRayMesh(key); xr.ray[key] = R; }
            THREE.Intersection hit = null;
            XrTarget tgt = null;
            if (S0.o != null && S0.d != null)
            {
                _rc.set(S0.o, S0.d);
                _rc.near = 0;
                _rc.far = rayFar();
                _rc.camera = sceneEl.renderer.xr.getCamera();
                var hits = _rc.intersectObjects(xrTargets(), true);
                foreach (var h in hits)
                {
                    if (h == null || !shown(h.@object)) continue;
                    hit = h;
                    tgt = xrResolve(h);
                    break;
                }
            }
            if (!xr.drag.ContainsKey(key)) xrSetHover(key, tgt, tgt != null ? hit : null);
            else if (tgt != null && xr.hov.TryGetValue(key, out var hv) && hv != null && xrSameTarget(hv, tgt)) hv.hit = hit;

            if (hit != null && xr.wristP != null && xr.wristP.m != null && hit.@object == xr.wristP.m)
                xr.panelUV = hit.uv != null ? hit.uv.clone() : null;

            // ---- gombok → munkamenet-események (selectstart/selectend → xrSelect)
            edges(key, s);

            // ---- kar
            if (!S0.hand)
            {
                if (!xr.stick.TryGetValue(key, out var st) || st == null) { st = new XrStick(); xr.stick[key] = st; }
                st.x = s.gamepad.axes[2];
                st.y = s.gamepad.axes[3];
                // BR2-TODO: a „turned” (fordulás) kezelése a séta-motorban volt (nem volt mellékelve); a mező a játéké.
            }
            else xr.stick.Remove(key);

            // ---- húzás
            if (xr.drag.TryGetValue(key, out var dg) && dg != null && dg.kind == "obj" && dg.h != null && dg.h.drag != null)
                safe(() => dg.h.drag(S0, key));

            rayShow(R, S0, hit, tgt);
        }

        // ------------------------------------------------------------------ gépi kezelés-próba (BR2Kapcsolok.szimkez)
        public static bool simOn, simPinch, simPalm; public static readonly THREE.Vector3 simO = new THREE.Vector3(), simD = new THREE.Vector3(0, 0, -1);
        XRInputSource _simSrc;
        void tickSimKey(string key)
        {
            if (_simSrc == null) _simSrc = new XRInputSource { handedness = key, targetRayMode = "tracked-pointer", hand = null, gamepad = Gamepad.make(false, default(UnityEngine.XR.InputDevice)), profiles = new List<string> { "br2-szim" } };
            setSource(key, _simSrc);
            if (!xr.src.TryGetValue(key, out var S0) || S0 == null) { S0 = new XrSource { o = new THREE.Vector3(), d = new THREE.Vector3(0, 0, -1) }; xr.src[key] = S0; }
            S0.src = _simSrc; S0.hand = true; S0.o.copy(simO); S0.d.copy(simD).normalize(); S0.lo = null; S0.grip = null;
            S0.palmUp = false; S0.palmScore = 0; S0.faceScore = 0; S0.faceSide = 0; S0.fist = false;
            S0.jp = null; S0.palmC = simPalm ? simO.clone() : null; S0.palmN = null; S0.wristJ = null; S0.handDir = null; S0.tip = null;
            var b = _simSrc.gamepad.buttons; setBtn(b[0], simPinch, simPinch ? 1 : 0, simPinch);
            if (!xr.ray.TryGetValue(key, out var R) || R == null) { R = xrRayMesh(key); xr.ray[key] = R; }
            THREE.Intersection hit = null; XrTarget tgt = null;
            _rc.set(S0.o, S0.d); _rc.near = 0; _rc.far = rayFar(); _rc.camera = sceneEl.renderer.xr.getCamera();
            foreach (var h in _rc.intersectObjects(xrTargets(), true)) { if (h == null || !shown(h.@object)) continue; hit = h; tgt = xrResolve(h); break; }
            if (!xr.drag.ContainsKey(key)) xrSetHover(key, tgt, tgt != null ? hit : null);
            else if (tgt != null && xr.hov.TryGetValue(key, out var hv) && hv != null && xrSameTarget(hv, tgt)) hv.hit = hit;
            edges(key, _simSrc);
            if (xr.drag.TryGetValue(key, out var dg) && dg != null && dg.kind == "obj" && dg.h != null && dg.h.drag != null) safe(() => dg.h.drag(S0, key));
            rayShow(R, S0, hit, tgt);
        }

        XRInputSource pickSource(string key)
        {
            if (XrBackend.HandTracked(key))
            {
                if (!_hand.TryGetValue(key, out var h))
                {
                    h = new XRInputSource
                    {
                        handedness = key,
                        targetRayMode = "tracked-pointer",
                        hand = new XRHand { key = key },
                        gamepad = Gamepad.make(false, default(UnityEngine.XR.InputDevice)),
                        profiles = new List<string> { "oculus-hand", "generic-hand", "generic-hand-select" }
                    };
                    var hk = key;
                    h.targetRaySpace = new XRSpace { provider = () => XrBackend.HandAim(hk) };
                    h.gripSpace = null;
                    _hand[key] = h;
                }
                return h;
            }
            var d = XrBackend.Controller(key);
            if (XrBackend.ControllerTracked(d))
            {
                if (!_ctrl.TryGetValue(key, out var c))
                {
                    c = new XRInputSource
                    {
                        handedness = key,
                        targetRayMode = "tracked-pointer",
                        hand = null,
                        gamepad = Gamepad.make(true, d),
                        profiles = XrBackend.Profiles(d)
                    };
                    var cc = c;
                    c.targetRaySpace = new XRSpace { provider = () => XrBackend.ControllerAim(cc.device) };
                    c.gripSpace = new XRSpace { provider = () => XrBackend.ControllerGrip(cc.device) };
                    c.device = d;
                    _ctrl[key] = c;
                }
                if (c.device != d)
                {
                    c.device = d;
                    c.profiles = XrBackend.Profiles(d);
                }
                foreach (var ha in c.gamepad.hapticActuators) ha.device = d;
                return c;
            }
            return null;
        }

        void setSource(string key, XRInputSource s)
        {
            _active.TryGetValue(key, out var old);
            if (old == s) return;
            if (old != null && xr.btnPrev.TryGetValue(key, out var bp) && bp != null)
            {
                // A régi forrás eltűnt / lecserélődött: a lenyomott gombok lezárása (WebXR: selectend, squeezeend).
                if (bp.Count > 1 && bp[1]) fire("squeezeend", old);
                if (bp.Count > 0 && bp[0]) fire("selectend", old);
            }
            xr.btnPrev.Remove(key);
            if (s == null) _active.Remove(key); else _active[key] = s;
            if (xr.session != null)
            {
                var list = new List<XRInputSource>();
                foreach (var k in KEYS) if (_active.TryGetValue(k, out var a) && a != null) list.Add(a);
                xr.session.inputSources = list;
                fire("inputsourceschange", s ?? old);
            }
        }

        void dropKey(string key)
        {
            xrSetHover(key, null);
            xr.press.Remove(key);
            xr.drag.Remove(key);
            hideRay(key);
            xr.src.Remove(key);
            xr.stick.Remove(key);
            xr.spin.Remove(key);
            xr.btnPrev.Remove(key);
            xr.pinch[key] = false;
        }

        void readPad(string key, XRInputSource s)
        {
            var b = s.gamepad.buttons;
            var ax = s.gamepad.axes;
            if (s.hand != null)
            {
                bool pin = false;
                if (XrBackend.JointPose(key, UnityEngine.XR.Hands.XRHandJointID.ThumbTip, out var a, out _) &&
                    XrBackend.JointPose(key, UnityEngine.XR.Hands.XRHandJointID.IndexTip, out var c, out _))
                    pin = (a.position - c.position).magnitude < PINCH_D;
                setBtn(b[0], pin, pin ? 1 : 0, pin);
                for (int i = 1; i < b.Count; i++) setBtn(b[i], false, 0, false);
                for (int i = 0; i < ax.Count; i++) ax[i] = 0;
                return;
            }
            XrBackend.ReadController(s.device, b, ax);
        }

        static void setBtn(GamepadButton b, bool pressed, double value, bool touched)
        {
            b.pressed = pressed;
            b.value = value;
            b.touched = touched || pressed || value > 0;
        }

        void edges(string key, XRInputSource s)
        {
            var b = s.gamepad.buttons;
            xr.btnPrev.TryGetValue(key, out var prev);
            bool p0 = prev != null && prev.Count > 0 && prev[0];
            bool p1 = prev != null && prev.Count > 1 && prev[1];
            bool n0 = b.Count > 0 && b[0].pressed;
            bool n1 = b.Count > 1 && b[1].pressed;
            var curB = new List<bool>(b.Count);
            foreach (var x in b) curB.Add(x.pressed);
            xr.btnPrev[key] = curB;
            // WebXR-sorrend: …start; a végén előbb "select", aztán "selectend".
            if (n0 && !p0) fire("selectstart", s);
            if (!n0 && p0) { fire("select", s); fire("selectend", s); }
            if (n1 && !p1) fire("squeezestart", s);
            if (!n1 && p1) { fire("squeeze", s); fire("squeezeend", s); }
            xr.pinch[key] = n0;
        }

        public static int dbgFired, dbgFiredNoSession; public static string dbgLast = "";
        void fire(string type, XRInputSource s)
        {
            if (type != "inputsourceschange") { if (xr.session == null) dbgFiredNoSession++; else dbgFired++; dbgLast = type + ":" + (s != null ? s.handedness : "?"); }
            if (xr.session == null) return;
            xr.session.dispatch(new XRInputSourceEvent { type = type, inputSource = s, frame = frame });
        }

        double rayFar()
        {
            var zw = Dom.window.ZephyrWorld;
            if (zw != null && zw.active) return zw.rayFar > 0 ? zw.rayFar : RAY_FAR;
            // BR2-TODO: a séta-motor sugárhossza a világon kívül nem volt mellékelve – 80 m.
            return RAY_FAR;
        }

        void rayShow(XrRay r, XrSource S0, THREE.Intersection hit, XrTarget tgt)
        {
            r.g.visible = true;
            r.g.position.copy(S0.o);
            r.g.quaternion.setFromUnitVectors(_negZ, S0.d);
            var len = hit != null ? Math.Max(hit.distance, 0.01) : RAY_IDLE;
            r.g.scale.set(1, 1, len);
            if (hit != null && hit.point != null)
            {
                var k = Math.Max(1, hit.distance);
                r.cur.visible = true;
                r.cur.position.copy(hit.point);
                r.cur.scale.setScalar(k);
                r.halo.visible = tgt != null;
                r.halo.position.copy(hit.point);
                r.halo.scale.setScalar(k);
                r.halo.lookAt(S0.o);
            }
            else
            {
                r.cur.visible = false;
                r.halo.visible = false;
            }
        }

        void hideRay(string key)
        {
            if (!xr.ray.TryGetValue(key, out var r) || r == null) return;
            if (r.g != null) r.g.visible = false;
            if (r.cur != null) r.cur.visible = false;
            if (r.halo != null) r.halo.visible = false;
        }

        /// Látható-e (minden őse is), és a jelenetben van-e.
        static bool shown(THREE.Object3D o)
        {
            THREE.Object3D last = null;
            for (var p = o; p != null; p = p.parent)
            {
                if (!p.visible) return false;
                last = p;
            }
            return last != null && last.isScene;
        }

        static XRPoint cp(XRPoint p) { return p == null ? null : new XRPoint(p.x, p.y, p.z, p.w); }

        static void safe(Action f)
        {
            try { f(); } catch (Exception e) { U.Debug.LogException(e); }
        }
    }
}
