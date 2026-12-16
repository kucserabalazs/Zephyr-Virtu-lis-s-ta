// FILE: Assets/BR2/Game/G_01_mag.cs
/* =====================================================================================================
   Zephyr Apartmanház – VIRTUÁLIS VILÁG (vilag.js)
   1. Regatta a napozóstégnél (a stég valódi panorámája előtt 3D vitorlásverseny)
   2. Vitorlázás a Zephyrrel (Raptor 27, piros génua – Tihany, Badacsony, Balaton-felvidék a láthatáron)
   3. A ház makettje (alaprajzok szerint; rámutatva belépés a lakás panorámájába)
   Kézkövetéssel (Meta Quest 2): mutatás + csippentés; kontrollerrel a ravasz; 2D-ben egér / ujj / billentyű.
   Joystick sehol sem kell. A séta (index.html) tölti be, amikor először megnyitják.
   ===================================================================================================== */
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        // "use strict";
        public static Tour T;
        // const THREE = T.THREE; – BR2-TODO: C#-ban a THREE a réteg statikus osztálya (Zephyr.BR2.Three.THREE), külön mező nem kell (névütközés lenne).
        public const double D2R = JsMath.PI / 180, R2D = 180 / JsMath.PI, TAU = JsMath.PI * 2;
        public static double clamp(double v, double a, double b) => JsMath.max(a, JsMath.min(b, v));
        public static double lerp(double a, double b, double k) => a + (b - a) * k;
        public static double wrapA(double a) { while (a > JsMath.PI) a -= TAU; while (a < -JsMath.PI) a += TAU; return a; }
        public static double smooth(double k) => k * k * (3 - 2 * k);
        static double _randS = 20261102;
        public static double rand() { return ((_randS = (_randS * 16807) % 2147483647) / 2147483647); }
        public static double rr(double a, double b) => a + (b - a) * rand();

        public static WorldState W;
        /* 2026-11-15: a VR Zephyr Games oldalon a „vissza” a játékok főmenüjébe visz (nincs séta) */
        // BR2-TODO: window.ZEPHYR_GAMES helyett window.ZEPHYR["ZEPHYR_GAMES"] (a Window-csonkon nincs külön mező).
        public static bool GM_ON() => window.ZEPHYR != null && window.ZEPHYR.truthy("ZEPHYR_GAMES");
        public static string BACK_T() => GM_ON() ? "Játékok főmenü" : "Vissza a sétához";
        public static string BACK_S(string d) => GM_ON() ? "VR Zephyr Games" : d;

        /* ------------------------------------------------------------------ segédek: anyagok, geometriák */
        public static THREE.MeshStandardMaterial std(THREE.MatParams o) { var m = new THREE.MeshStandardMaterial(THREE.MatParams.assign(new THREE.MatParams { roughness = .6, metalness = 0 }, o ?? new THREE.MatParams())); W.disposables.Add(m); return m; }
        public static THREE.MeshBasicMaterial basic(THREE.MatParams o) { var m = new THREE.MeshBasicMaterial(o); W.disposables.Add(m); return m; }
        public static THREE.SpriteMaterial sprM(THREE.MatParams o) { var m = new THREE.SpriteMaterial(o); W.disposables.Add(m); return m; }   /* Sprite-hoz: így fordul a néző felé */
        public static THREE.Mesh mesh(THREE.BufferGeometry g, THREE.Material m, THREE.Object3D parent = null) { var x = new THREE.Mesh(g, m); W.disposables.Add(g); if (parent != null) parent.add(x); return x; }
        public static THREE.Texture canvasTex(int w, int h, Action<Canvas2D, int, int> draw, CanvasTexOpt opt = null)
        {
            var c = document.createElement("canvas"); c.width = w; c.height = h; var g = c.getContext("2d"); draw(g, w, h);
            var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
            if (opt != null && opt.repeat != null) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(opt.repeat[0], opt.repeat[1]); }
            W.disposables.Add(t); if (t.userData == null) t.userData = new JsObj(); t.userData["_canvas"] = c; return t;   // BR2-TODO: t._canvas → t.userData["_canvas"]
        }
        /* geometriák összevonása anyagonként (kevesebb rajzolási hívás – Questen ez számít) */
        public static THREE.BufferGeometry mergeGeoms(IList<(THREE.BufferGeometry g, THREE.Matrix4 m)> list)
        {
            int n = 0; var parts = list.map(e => { var q = e.g.index != null ? e.g.toNonIndexed() : e.g.clone(); q.applyMatrix4(e.m); if (q.attributes.normal == null) q.computeVertexNormals(); n += q.attributes.position.count; return q; });
            float[] pos = new float[n * 3], nor = new float[n * 3]; bool hasUV = parts.every((q) => q.attributes.uv != null); float[] uv = hasUV ? new float[n * 2] : null;
            bool hasC = parts.some((q) => q.attributes.color != null); float[] col = hasC ? new float[n * 3] : null;
            int o = 0;
            parts.forEach((THREE.BufferGeometry q) =>
            {
                var c = q.attributes.position.count;
                pos.set(q.attributes.position.array, o * 3); nor.set(q.attributes.normal.array, o * 3);
                if (uv != null) uv.set(q.attributes.uv.array, o * 2);
                if (col != null) { if (q.attributes.color != null) col.set(q.attributes.color.array, o * 3); else col.fill(1f, o * 3, (o + c) * 3); }
                o += c; q.dispose();
            });
            var gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); gg.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
            if (uv != null) gg.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); if (col != null) gg.setAttribute("color", new THREE.BufferAttribute(col, 3));
            W.disposables.Add(gg); return gg;
        }
        public static THREE.Matrix4 M4(double x = 0, double y = 0, double z = 0, double ry = 0, double rx = 0, double rz = 0, double sx = 0, double sy = 0, double sz = 0) { var m = new THREE.Matrix4(); m.compose(new THREE.Vector3(or_(x, 0), or_(y, 0), or_(z, 0)), new THREE.Quaternion().setFromEuler(new THREE.Euler(or_(rx, 0), or_(ry, 0), or_(rz, 0), "YXZ")), new THREE.Vector3(or_(sx, 1), or_(sy, 1), or_(sz, 1))); return m; }
        /* henger két pont között (kötélzet, korlát, árbóc) */
        public static THREE.Mesh rodBetween(THREE.Vector3 a, THREE.Vector3 b, double r, THREE.Material mat, THREE.Object3D parent, double seg = 0)
        {
            var d = new THREE.Vector3().subVectors(b, a); var L = d.length();
            var g = new THREE.CylinderGeometry(r, r, L, or_(seg, 6), 1, true); g.translate(0, L / 2, 0);
            var m = mesh(g, mat, parent); m.position.copy(a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
        }
        public static (THREE.BufferGeometry g, THREE.Matrix4 m) rodGeom(THREE.Vector3 a, THREE.Vector3 b, double r, double seg = 0)
        {
            var d = new THREE.Vector3().subVectors(b, a); var L = d.length();
            var g = new THREE.CylinderGeometry(r, r, L, or_(seg, 6), 1, false); g.translate(0, L / 2, 0);
            var q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
            return (g, new THREE.Matrix4().compose(a.clone(), q, new THREE.Vector3(1, 1, 1)));
        }
        /* felirat-tábla (sprite): mindig felénk néz */
        public static THREE.Sprite labelSprite(List<string> lines, LabelOpt opt = null)
        {
            opt = opt ?? new LabelOpt();
            double fs = or_(opt.fs, 54), pad = 26, w = or_(opt.w, 760), n = JsMath.max(2, lines.Count);
            var h = pad * 2 + n * fs * 1.25;
            Action<Canvas2D, List<string>> draw = (g, L) =>
            {
                g.clearRect(0, 0, w, JsMath.ceil(h));
                g.fillStyle = or_(opt.bg, "rgba(9,34,70,.9)"); g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 34); g.fill();   // BR2-TODO: a g.roundRect ? … : g.rect(…) ág – a rétegben mindig van roundRect
                g.lineWidth = 6; g.strokeStyle = or_(opt.edge, "#ffd166"); g.stroke();
                L.forEach((ln, i) => { g.fillStyle = i == 0 ? or_(opt.c0, "#ffd166") : "#fff"; g.font = $"{(i == 0 ? 800 : 600)} {Js.str(i == 0 ? fs : fs * .78)}px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(ln, w / 2, pad + fs * .62 + i * fs * 1.25); });
            };
            var t = canvasTex((int)w, (int)JsMath.ceil(h), (g, _w, _h) => draw(g, lines));
            var sm = new THREE.SpriteMaterial(new THREE.MatParams { map = t, transparent = true, depthTest = false, depthWrite = false }); W.disposables.Add(sm);
            var sp = new THREE.Sprite(sm);   /* SpriteMaterial: mindig a néző felé fordul (a MeshBasicMaterial-lal csak egy irányból látszott – a hajóra tett táblák egyáltalán nem) */
            sp.renderOrder = 990; var k = or_(opt.size, 1); sp.scale.set(k, k * h / w, 1);
            var last = lines.join("|");
            if (sp.userData == null) sp.userData = new JsObj();
            sp.userData["set"] = (Action<List<string>>)((L) => { var key = L.join("|"); if (key == last) return; last = key; draw(t.userData.Get<HtmlCanvas>("_canvas").getContext("2d"), L); t.needsUpdate = true; });
            return sp;
        }

        /* ------------------------------------------------------------------ hangok */
        public static readonly AuState AU = new AuState();
        public static void audioStart(JsObj spec)
        {
            var a = T.ac(); if (a == null) return; var @out = T.outBus;
            Func<double, AudioBufferSourceNode> noise = (sec) => { var s = a.createBufferSource(); s.buffer = T.noiseBuf; s.loop = true; return s; };   // BR2-TODO: T.noiseBuf(sec || 4) – a rétegben egy közös 2 s-os puffer
            Func<string, AuNode> mk = (kind) =>
            {
                var n = noise(5); var f = a.createBiquadFilter(); var g = a.createGain(); g.gain.value = 0;
                if (kind == "water") { f.type = "lowpass"; f.frequency.value = 700; }
                if (kind == "rush") { f.type = "bandpass"; f.frequency.value = 1400; f.Q.value = .7; }
                if (kind == "wind") { f.type = "bandpass"; f.frequency.value = 600; f.Q.value = .5; }
                /* 2026-11-15 (szakértői jelentés F.2): a víz és a szél a környezeti csatornán, a szél sztereó panorámával („szél a fülön”), a rohanás az effekteken */
                AudioNode bus = @out; AudioNode tail = g;   // BR2-TODO: T.outBus("fx") / T.outBus("amb") – névvel ellátott csatornák nincsenek, a közös buszra megy
                if (kind == "wind") { var pn = a.createStereoPanner(); g.connect(pn); tail = pn; AU.windPan = pn; }
                n.connect(f).connect(g); tail.connect(bus); n.start(); var o = new AuNode { n = n, f = f, g = g }; AU.nodes.Add(o); return o;
            };
            AU.water = mk("water"); AU.rush = mk("rush"); AU.wind = mk("wind");
            AU.set = (k, v, tc) => { var o = AU.get(k); if (o != null) o.g.gain.setTargetAtTime(v, a.currentTime, or_(tc, .3)); };
            AU.set("water", or_(spec != null ? spec.num("water", 0) : 0, .03), 1); AU.set("wind", or_(spec != null ? spec.num("wind", 0) : 0, .02), 1);
        }
        public static void audioStop()
        {
            var a = T.ac(); AU.nodes.forEach((AuNode o) => { try { o.g.gain.setTargetAtTime(0, a.currentTime, .25); setTimeout(() => { try { o.n.stop(); } catch (Exception) { } }, 1200); } catch (Exception) { } });
            AU.nodes = new List<AuNode>(); AU.water = AU.rush = AU.wind = null; AU.set = (k, v, tc) => { };
        }
        /* hajókürt (rajtjelzés): két hangolt fűrészfog, enyhe torzítással, távolság szerint halkítva */
        /* TÉRBELI HANG (szakértői jelentés F.2): egy világbeli pontból szóló hang – a hallgató (a fej) helyzetéhez és irányához képest HRTF-panorámával, távolság szerinti
           halkulással és a hang terjedési késésével (343 m/s). Rövid hangokhoz: a kiinduló pillanat helyzetét rögzíti. Visszaad: { node, delay } */
        public static Sp3Res sp3(THREE.Vector3 wp, string busName = null, double @ref = 0)
        {
            var a = T.ac(); if (a == null || wp == null) return null; try
            {
                var cam = T.sceneEl.camera; cam.updateMatrixWorld(); var v = wp.clone().applyMatrix4(new THREE.Matrix4().copy(cam.matrixWorld).invert());
                // BR2-TODO: PannerNode (HRTF, "inverse" távolságmodell) és a listener nincs a rétegben – közelítés: erősítő (inverse képlet:
                // refDistance = ref || 20, rolloffFactor = 1, maxDistance = 4000) + sztereó panoráma a fejhez képesti x irány szerint.
                double refD = or_(@ref, 20), rolloff = 1, maxD = 4000, d = JsMath.min(v.length(), maxD);
                var p = a.createGain(); p.gain.value = refD / (refD + rolloff * (JsMath.max(d, refD) - refD));
                var pn = a.createStereoPanner(); pn.pan.value = d > 1e-6 ? clamp(v.x / d, -1, 1) : 0;
                p.connect(pn); pn.connect(T.outBus);   // BR2-TODO: T.outBus(busName || "race") – névvel ellátott csatornák nincsenek
                return new Sp3Res { node = p, delay = JsMath.min(3, v.length() / 343) };
            }
            catch (Exception) { return null; }
        }
        /* hajókürt (rajtjelzés): két enyhén elhangolt fűrészfog + formánsszűrők, légzésszerű ingadozás; ha világbeli pontot kap (rendezőhajó), onnan szól, késéssel */
        public static void horn(double dur, double vol = 0, THREE.Vector3 wp = null)
        {
            var a = T.ac(); if (a == null) return; var sp = wp != null ? sp3(wp, "race", 25) : null; double t0 = a.currentTime + (sp != null ? sp.delay : 0); var g = a.createGain(); var lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1500;
            if (sp != null)
            {
                vol = or_(vol, .25) * 2.2; var f1 = a.createBiquadFilter(); f1.type = "peaking"; f1.frequency.value = 450; f1.Q.value = 1.2; f1.gain.value = 6; var f2 = a.createBiquadFilter(); f2.type = "peaking"; f2.frequency.value = 1100; f2.Q.value = 1.5; f2.gain.value = 4;
                lp.disconnect(); lp.connect(f1).connect(f2).connect(g).connect(sp.node); var lfo = a.createOscillator(); var lg = a.createGain(); lfo.frequency.value = 5.5; lg.gain.value = vol * .06; lfo.connect(lg).connect(g.gain); lfo.start(t0); lfo.stop(t0 + dur + .1);
            }
            g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(or_(vol, .25), t0 + .06); g.gain.setValueAtTime(or_(vol, .25), t0 + dur - .15); g.gain.linearRampToValueAtTime(0, t0 + dur);
            new List<double> { 233, 235.5, 466 }.forEach((f, i) => { var o = a.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; var og = a.createGain(); og.gain.value = i == 2 ? .25 : .5; o.connect(og).connect(lp); o.start(t0); o.stop(t0 + dur + .05); });
            if (sp == null) lp.connect(g).connect(T.outBus);   // BR2-TODO: T.outBus("race")
        }
        /* 2026-11-15 (szakértői jelentés F.3): EGYSÉGES GOMBHANGOK – egy „hangszer” (fa-klikk + rövid, harangszerű csengés), a gombok csatornáján (szünetben is szól).
           hover: rámutatás (halk pattintás) · press: megnyomás · back: vissza/bezárás · success: siker · warn: figyelmeztetés · error: hiba. Kézkövetésnél ez pótolja a tapintást. */
        /* 2026-11-15 (szakértői jelentés F.7): REZGÉS a kontrollerben (kézkövetésnél nincs – ott a hang pótolja); localStorage zephyr-rezges = 0 kikapcsolja */
        public static void hapt(double v, double ms)
        {
            try
            {
                if (localStorage.getItem("zephyr-rezges") == "0") return; var se = T.sceneEl.renderer.xr.getSession(); if (se == null) return;
                foreach (var src in se.inputSources) { var h = src.gamepad != null && src.gamepad.hapticActuators != null && src.gamepad.hapticActuators.Count > 0 ? src.gamepad.hapticActuators[0] : null; if (h != null) h.pulse(v, ms); }
            }
            catch (Exception) { }
        }
        static double uiSnd_lastH;   // JS: uiSnd.lastH
        public static void uiSnd(string kind)
        {
            var a = T.ac(); if (a == null) return; var now = a.currentTime; if (kind == "hover") { if (now - or_(uiSnd_lastH, 0) < .06) return; uiSnd_lastH = now; }
            try
            {
                AudioNode @out = T.outBus;   // BR2-TODO: T.outBus("ui")
                void tone(double f, double t, double d, double v, string type = null) { var o = a.createOscillator(); var g = a.createGain(); o.type = or_(type, "sine"); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(@out); o.start(t); o.stop(t + d + .02); }
                void click(double t, double v) { var n = a.createBufferSource(); n.buffer = T.noiseBuf; var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 3000; f.Q.value = 2.5; var g = a.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + .03); n.connect(f).connect(g).connect(@out); n.start(t); n.stop(t + .05); }   // BR2-TODO: T.noiseBuf(.05)
                if (kind == "hover") tone(1000, now, .025, .025);
                if (kind == "press") hapt(.15, 25); else if (kind == "success") { hapt(.3, 60); setTimeout(() => hapt(.3, 60), 140); } else if (kind == "error") hapt(.9, 200); else if (kind == "warn") hapt(.4, 60);
                else if (kind == "press") { click(now, .12); tone(600, now, .06, .07); }
                else if (kind == "back") { tone(660, now, .07, .05); tone(440, now + .06, .09, .05); }
                else if (kind == "success") { new List<double> { 523, 659, 784 }.forEach((f, i) => tone(f, now + i * .07, .35, .06)); }
                else if (kind == "warn") { tone(330, now, .1, .08, "triangle"); tone(330, now + .14, .1, .08, "triangle"); }
                else if (kind == "error") { tone(196, now, .3, .08, "triangle"); tone(207, now, .3, .06, "triangle"); }
            }
            catch (Exception) { }
        }
        public static void flap(double vol = 0)
        {   /* vitorlacsapkodás fordulóban */
            var a = T.ac(); if (a == null) return; var t0 = a.currentTime;
            for (int k = 0; k < 6; k++)
            {
                var s = a.createBufferSource(); s.buffer = T.noiseBuf; var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 300 + rand() * 300; var g = a.createGain();   // BR2-TODO: T.noiseBuf(.12)
                var t = t0 + k * (.11 + rand() * .06); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(or_(vol, .12), t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .1); s.connect(f).connect(g).connect(T.outBus); s.start(t); s.stop(t + .13);
            }
        }
        public static void winch()
        {   /* csörlő kattogása */
            var a = T.ac(); if (a == null) return; var t0 = a.currentTime;
            for (int k = 0; k < 9; k++) { var o = a.createOscillator(); o.type = "square"; o.frequency.value = 2400 + rand() * 600; var g = a.createGain(); var t = t0 + k * .07; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.025, t + .003); g.gain.exponentialRampToValueAtTime(.0008, t + .03); o.connect(g).connect(T.outBus); o.start(t); o.stop(t + .04); }
        }

        // ------------------------------------------------------------------ a fájl legfelső szintű utasításai
        static void Load_01()
        {
            T = window.ZephyrTour; if (T == null || window.ZephyrWorld != null) return;   // BR2-TODO: a JS itt az egész IIFE-ből kilép; C#-ban csak a Load_01-ből
            W = new WorldState { active = false, kind = null, root = null, objs = new List<THREE.Object3D>(), disposables = new List<object>(), upd = new List<Action<double>>(), hud = null, panel = null, t = 0, scale = 1 };
            window.ZephyrWorld = new ZephyrWorldState { active = false }; window.ZephyrWorld.extra["W"] = W;   // BR2-TODO: window.ZephyrWorld = W – a W saját osztály, az extra["W"]-ben él
            /* a kontroller karja a világokban: ha a világ kezeli (pl. a kikötő: fordulás, lépés), annak adjuk tovább (2026-11-15) */
            W.stick = (ax, ay) => { var s = W.spec; if (s != null && s.truthy("stick")) try { s.Get<Action<double, double>>("stick")(ax, ay); } catch (Exception e) { console.warn("kar", e); } };
            AU.set = (k, v, tc) => { };
        }

        // ------------------------------------------------------------------ típusok
        public sealed class WorldState : JsObj
        {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public readonly JsObj _dyn = new JsObj { ["disposables"] = new List<object>() };
            public T Get<T>(string key, T def = default) { var f = GetType().GetField(key); if (f != null) { var v = f.GetValue(this); return v is T tv ? tv : def; } return _dyn.Get<T>(key, def); }
            public JsObj _bal;
            public CalApi _calApi;
            public CalSim _calSim;
            public bool _famFull;
            public JsObj _hb;
            public string _hbAt;
            public JsObj _hbState;
            public bool _hbWalk;
            public KekState _kek;
            public JsObj _kekApi;
            public JsObj _loc;
            public object _net;
            public JsObj _netf;
            public NgtState _ngt;
            public bool _raceGo;
            public JsObj _rw;
            public object _storm;
            public delegate void CloseFn(Action after = null, bool silent = false);
            public CloseFn close;
            public bool dbgEye;
            public bool debug;
            public object famCrew;
            public double fovE;
            public double? fovL;
            public double fovT;
            public double hudT;
            public bool lod;
            public Action onClose;
            public Action<string> open;
            public double panelDirty;
            public bool panelHidden;
            public JsObj panelPos;
            public Action<THREE.Object3D, List<THREE.Object3D>> precompileObj;
            public Action<THREE.Object3D> preloadTex;
            public Action<double> tick;
            public Action togglePanel;
            public Action vrCalibrate;
            public Action<bool> vrChanged;
            public Action<bool> vrPause;
            public Action vrPauseToggle;
            public Action<bool> vrRaceMenu;
            public Action<bool> vrReplay;
            public Action vrResumeCal;

            public bool active; public string kind; public THREE.Object3D root; public List<THREE.Object3D> objs; public List<object> disposables;
            public List<Action<double>> upd; public object hud, panel; public double t, scale = 1;
            public Action<double, double> stick; public JsObj spec;
        }
        public sealed class CanvasTexOpt { public List<double> repeat; 
            public static implicit operator CanvasTexOpt(JsObj o) => JsObjConv.To<CanvasTexOpt>(o);
        }
        public sealed class LabelOpt { public double fs, w, size; public string bg, edge, c0; 
            public static implicit operator LabelOpt(JsObj o) => JsObjConv.To<LabelOpt>(o);
        }
        public sealed class AuNode : JsObj { public AudioBufferSourceNode n; public BiquadFilterNode f; public GainNode g; }
        public delegate void AuSetFn(string k, double v, double tc = 0);
        public sealed class AuState : JsObj
        {
            public List<AuNode> nodes = new List<AuNode>();
            public AuNode water, rush, wind; public StereoPannerNode windPan; public AuSetFn set;
            public AuNode get(string k) => k == "water" ? water : k == "rush" ? rush : k == "wind" ? wind : null;
        }
        public sealed class Sp3Res : JsObj { public AudioNode node; public double delay; }
    }
}
