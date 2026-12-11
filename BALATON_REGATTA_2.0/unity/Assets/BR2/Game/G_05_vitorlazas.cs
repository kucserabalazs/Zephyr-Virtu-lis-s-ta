// FILE: Assets/BR2/Game/G_05_vitorlazas.cs
// BALATON REGATTA 2.0 – 05-vitorlazas.js átírása (a közös G osztály része).
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2. VITORLÁZÁS A ZEPHYRREL
           tó-koordináták: x = kelet, z = dél (észak = −z), méter; a hajó a Zamárdi strand előtt indul (~1,5 km-re) */
        public static readonly SailState SAIL = new SailState();
        public static readonly double TWS = 12 * KN, WIND_FROM = 315 * D2R;   /* 12 csomós északnyugati szél – a Balaton jellegzetes szele */
        public static readonly Func<double, double[]> fwd = (b) => new double[] { JsMath.sin(b), -JsMath.cos(b) };

        public static ModeHooks buildSail()
        {
            var root = W.root;
            WIND_DIR = JsMath.atan2(-JsMath.cos(WIND_FROM + JsMath.PI), JsMath.sin(WIND_FROM + JsMath.PI));   /* a hullámok a szél irányába haladnak */
            {
                var to = WIND_FROM + JsMath.PI; var d = fwd(to); WIND_DIR = JsMath.atan2(d[1], d[0]);
            }
            /* távoli környezet (ég, partok) – csak forog; közeli környezet (víz, más hajók) – forog és eltolódik */
            var far = new THREE.Group(); var env = new THREE.Group(); root.add(far); root.add(env);
            SAIL.far = far; SAIL.env = env;
            makeSky(far); makeShores(far);
            SAIL.water = makeWater(env, null);
            /* saját hajó: a felhasználó a kormánynál áll; a hajó orra −z felé */
            var boat = makeBoat(new JsObj
            {
                ["detail"] = 1.0, ["crew"] = 0.0, ["hull"] = "#f5f2e8", ["boot"] = "#141d4d", ["stripe"] = "#141d4d", ["jib"] = "#f6f4ec", ["main"] = "#d61f26",
                ["num"] = " ", ["cls"] = " ", ["logoImg"] = "img/zephyr-hajo-logo.png", ["reg"] = "H-30381", ["lazyBag"] = "#6e1423", ["nsCol"] = "#3f6fa6",
                ["teakDeck"] = true, ["outboard"] = true, ["spin"] = new List<object> { "#ffffff", "#ffffff", "#f3f3ee" }
            });
            boat.rotation.y = JsMath.PI; root.add(boat); SAIL.boat = boat; try { vrBake(boat); } catch (Exception) { }   /* 2026-11-11: kisütött fény */
            SAIL.wake = makeWake(env, .7);
            /* a felhasználó helye: a kokpitban, a kormányrúd előtt */
            var helm = new THREE.Vector3(0, CK.sole, -1.9);   /* hajó-helyi */
            var helmRoot = helm.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), JsMath.PI);
            var eye = T.inVR ? 0 : 1.28;   /* 2D-ben: ülő szemmagasság a kokpitpadló fölött */
            root.position.set(-helmRoot.x, -(helm.y + eye), -helmRoot.z);
            /* állapot */
            SAIL.x = 0; SAIL.z = -1500; SAIL.b = 45 * D2R; SAIL.v = 2.8; SAIL.del = 0; SAIL.heel = 0; SAIL.side = -1; SAIL.tack = 0; SAIL.tackT = 0;
            SAIL.luff = 0; SAIL.grab = false; SAIL.lastSide = -1; SAIL.instT = 0; SAIL.keys = new JsObj();
            /* más vitorlások a környéken + a tihanyi komp + sirályok */
            SAIL.others = JsArray.of(0, 1, 2, 3, 4).map((k) =>
            {
                var b = BOATS[(k + 1) % BOATS.Count];
                var g = makeBoat(JsObject.assign(new JsObj { ["detail"] = 0.0, ["crew"] = 2.0 }, b)); env.add(g); try { vrBake(g); } catch (Exception) { }
                double a = rr(0, TAU), d = rr(350, 1400);
                return new SailOther { g = g, x = JsMath.cos(a) * d, z = -1500 + JsMath.sin(a) * d, b = rr(0, TAU), v = 3, wp = null, ph = rand() * 9, wk = makeWake(env, .55) };
            });
            SAIL.ferry = makeFerry(); env.add(SAIL.ferry.g);
            SAIL.gulls = makeGulls(env);
            SAIL.lights = addLights(SUN.clone(), false);
            /* a kormányrúd megfogható: csippentés (kéz) / ravasz (kontroller) – húzd jobbra-balra */
            var handle = boat.userData.Get<THREE.Object3D>("tillerHandle");
            handle.userData["xr"] = new XrHandler
            {
                hover = (on, hit, key) => { SAIL.tHover = on; },
                down = (hit, s0, key) => { SAIL.grab = true; /* T.xr && 0; */ },
                drag = (src, key) => tillerFromRay(src),
                up = (s0, key) => { SAIL.grab = false; }
            };
            T.xr.extra.add(handle); W.objs.push(handle);
            faceYaw(0);   /* előre, az orr felé */
            audioStart(new JsObj { ["water"] = .04, ["wind"] = .03 });
            return new ModeHooks { tick = sailTick, panel = sailPanel, hud = sailHud };
        }

        /* a kormányrúd szöge a sugár és a rúd magasságában fekvő vízszintes sík metszéspontjából */
        public static readonly THREE.Plane _pl = new THREE.Plane();
        public static readonly THREE.Ray _ray = new THREE.Ray();
        public static readonly THREE.Vector3 _hit = new THREE.Vector3();

        public static void tillerFromRay(XrSource src)
        {
            var piv = SAIL.boat.userData.Get<THREE.Object3D>("tillerPivot"); var pw = new THREE.Vector3(); piv.getWorldPosition(pw);
            _pl.set(new THREE.Vector3(0, 1, 0), -(pw.y + .3)); _ray.set(src.o, src.d);
            var p = _ray.intersectPlane(_pl, _hit);
            if (p == null && src.grip != null) p = _hit.setFromMatrixPosition(src.grip);
            if (p == null) return;
            var lp = SAIL.boat.worldToLocal(p.clone()); var lpiv = piv.position;   /* hajó-helyi: +z az orr felé */
            double dx = lp.x - lpiv.x, dz = lp.z - lpiv.z;
            if (dz < .15) return;
            SAIL.del = clamp(-JsMath.atan2(dx, dz), -.6, .6);   /* + = a rúd a felhasználó jobbja felé (a hajó balra fordul) */
        }

        public static void sailTick(double dt)
        {
            var S = SAIL;
            /* 2D billentyűk / gombok */
            var k = S.keys; if (k.truthy("L") || k.truthy("R")) S.del = clamp(S.del + ((k.truthy("R") ? 1 : 0) - (k.truthy("L") ? 1 : 0)) * dt * .9, -.6, .6);
            else if (!S.grab && !T.inVR) S.del *= JsMath.pow(.25, dt);
            else if (!S.grab) S.del *= JsMath.pow(.85, dt);
            /* fizika */
            double twaS = wrapA(WIND_FROM - S.b), twa = JsMath.abs(twaS) * R2D;
            var vt = polar(twa, false) * KN * (1 + .12 * JsMath.sin(W.t * .23) * JsMath.sin(W.t * .07));   /* széllökések */
            S.v += (vt - S.v) * JsMath.min(1, dt / (vt > S.v ? 5 : 7));
            var turn = S.v * JsMath.sin(S.del) * .16 + JsMath.sin(S.del) * .05;
            S.b = (S.b - turn * dt + TAU) % TAU;
            var ff = fwd(S.b); double fx = ff[0], fz = ff[1]; S.x += fx * S.v * dt; S.z += fz * S.v * dt;
            /* látszólagos szél (a vitorlák trimje és a dőlés ebből) */
            var wf = fwd(WIND_FROM); var tw = new double[] { wf[0] * TWS, wf[1] * TWS };   /* a szél „honnan” vektora × sebesség */
            var aw = new double[] { tw[0] + fx * S.v, tw[1] + fz * S.v }; var aws = JsMath.hypot(aw[0], aw[1]);
            var awa = JsMath.acos(clamp((aw[0] * fx + aw[1] * fz) / or_(aws, 1.0), -1, 1)) * R2D;
            var port = new double[] { fz, -fx }; int side = (wf[0] * port[0] + wf[1] * port[1]) > 0 ? -1 : 1;
            if (side != S.lastSide) { S.lastSide = side; S.tackT = 3.2; flap(.14); setTimeout(winch, 1600); }
            S.tackT = JsMath.max(0, S.tackT - dt);
            var BS = S.boat.userData.Get<JsObj>("S");
            BS["side"] = (double)side;
            BS["boom"] = clamp((awa - 22) * .72, 5, 80) * D2R * side;
            BS["jib"] = clamp((awa - 22) * .5, 7, 50) * D2R;
            BS["luff"] = JsMath.max(clamp(1 - (awa - 16) / 16, 0, 1), S.tackT > 1.2 ? .7 : 0);
            BS["awa"] = awa; BS["aws"] = aws; BS["tackT"] = S.tackT;
            var heelT = clamp(JsMath.pow(JsMath.sin(clamp(awa, 0, 180) * D2R), 1.5) * JsMath.pow(aws / (14 * KN), 2) * 19, 0, 23) * D2R * (1 - BS.num("luff") * .7);
            S.heel += (heelT - S.heel) * JsMath.min(1, dt * .8);
            BS["heel"] = -side * S.heel * .8;
            /* ringás a hullámokon (orr és tat magasságkülönbsége) */
            double hb = waveAt(S.x + fx * 3.5, S.z + fz * 3.5, W.t), hs = waveAt(S.x - fx * 3.5, S.z - fz * 3.5, W.t);
            BS["pitch"] = clamp((hs - hb) / 7 * 1.2, -.06, .06);
            S.boat.position.y = (hb + hs) / 2 * .8;
            S.boat.userData.Get<Action<double>>("update")(dt);
            /* kormányrúd látványa */
            var tl = S.boat.userData.Get<THREE.Object3D>("tiller"); if (tl != null) tl.rotation.y = -S.del;
            /* környezet elhelyezése */
            S.env.rotation.y = S.b; S.far.rotation.y = S.b;
            S.env.position.set(-S.x, 0, -S.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), S.b);
            var wm = S.water; wm.position.set(JsMath.round(S.x / 40) * 40, 0, JsMath.round(S.z / 40) * 40);
            var mat = wm.userData.Get<THREE.Material>("mat"); mat.uniforms["uT"].value = W.t; mat.uniforms["uOff"].v2.set(wm.position.x, wm.position.z); mat.uniforms["uWind"].value = WIND_DIR;
            var cw = new THREE.Vector3(); T.camObj.getWorldPosition(cw); if (T.inVR) { try { T.sceneEl.renderer.xr.getCamera().getWorldPosition(cw); } catch (Exception) { } }
            var cl = S.env.worldToLocal(cw.clone()); mat.uniforms["uCam"].v3.copy(cl);
            S.wake.push(S.x, S.z, JsMath.atan2(fx, fz), S.v, dt, .05);
            /* más hajók: útpontról útpontra, a szélhez igazodva */
            S.others.forEach((o) =>
            {
                if (o.wp == null || JsMath.hypot(o.wp[0] - o.x, o.wp[1] - o.z) < 40) o.wp = new double[] { S.x + rr(-1600, 1600), S.z + rr(-1600, 1600) };
                var want = JsMath.atan2(o.wp[0] - o.x, -(o.wp[1] - o.z));
                var tw2 = wrapA(WIND_FROM - want); if (JsMath.abs(tw2) < 46 * D2R) want = WIND_FROM - JsMath.sign(or_(tw2, 1.0)) * 46 * D2R;
                o.b += clamp(wrapA(want - o.b), -.2 * dt, .2 * dt);
                var t2 = JsMath.abs(wrapA(WIND_FROM - o.b)) * R2D; o.v += (polar(t2, false) * KN - o.v) * dt / 6;
                var f2 = fwd(o.b); o.x += f2[0] * o.v * dt; o.z += f2[1] * o.v * dt;
                o.g.position.set(o.x, JsMath.sin(W.t * 1.6 + o.ph) * .05, o.z); o.g.rotation.y = JsMath.atan2(f2[0], f2[1]) + 0;
                /* a modell orra +z; a tóban az irány (sin b, −cos b) → forgatás */
                o.g.rotation.y = JsMath.atan2(f2[0], f2[1]);
                var OS = o.g.userData.Get<JsObj>("S"); var yaw = o.g.rotation.y; var X = new double[] { JsMath.cos(yaw), -JsMath.sin(yaw) };
                double oside = (wf[0] * X[0] + wf[1] * X[1]) > 0 ? -1 : 1; OS["side"] = oside;
                OS["boom"] = clamp((t2 - 28) * .78, 7, 82) * D2R * oside; OS["jib"] = clamp((t2 - 28) * .55, 8, 52) * D2R; OS["luff"] = clamp(1 - (t2 - 18) / 18, 0, 1);
                OS["heel"] = -oside * clamp(JsMath.pow(JsMath.sin(t2 * D2R), 1.4) * 18, 0, 22) * D2R; OS["pitch"] = JsMath.sin(W.t * 1.2 + o.ph) * .025;
                o.g.userData.Get<Action<double>>("update")(dt); o.wk.push(o.x, o.z, o.g.rotation.y, o.v, dt, .05);
            });
            S.ferry.tick(dt); S.gulls.tick(dt, S.x, S.z);
            /* hangok: víz zúgása a sebességgel, szél a látszólagos széllel */
            AU.set("rush", clamp((S.v - 1) / 4, 0, 1) * .05, .4); AU.set("wind", clamp(aws / (16 * KN), 0, 1) * .04, .6); AU.set("water", .035, 1);
            if (AU.rush != null) AU.rush.f.frequency.setTargetAtTime(900 + S.v * 220, T.ac().currentTime, .4);
            /* műszerek */
            S.instT -= dt; S.awa = awa; S.aws = aws; S.twa = twa;
            if (S.instT <= 0) { S.instT = .35; drawInstruments(); }
            W.panelDirty = or_(W.panelDirty, 0.0) + dt;
        }

        public static void drawInstruments()
        {
            var t = SAIL.boat.userData.Get<THREE.Texture>("instTex"); if (t == null) return;
            var g = ((HtmlCanvas)t.image).getContext("2d"); int w = 512, h = 256;   // BR2-TODO: a JS t._canvas helyett a textúra image-e (ugyanaz a vászon)
            g.fillStyle = "#06090d"; g.fillRect(0, 0, w, h);
            Action<double, string, string, string> cell = (x, lbl, val, unit) => { g.fillStyle = "#7fd3ff"; g.font = "600 26px system-ui"; g.textAlign = "left"; g.fillText(lbl, x + 14, 40); g.fillStyle = "#e9f6ff"; g.font = "800 92px system-ui"; g.fillText(val, x + 10, 150); g.fillStyle = "#7fd3ff"; g.font = "600 26px system-ui"; g.fillText(unit, x + 14, 200); };
            cell(0, "SEBESSÉG", (SAIL.v / KN).toFixed(1), "csomó");
            cell(256, "SZÉL", Js.str(JsMath.round(SAIL.awa)) + "°", (SAIL.aws / KN).toFixed(0) + " csomó");
            g.strokeStyle = "#1c2a36"; g.lineWidth = 3; g.beginPath(); g.moveTo(256, 18); g.lineTo(256, 238); g.stroke();
            t.needsUpdate = true;
        }

        public static readonly List<string> PTS = new List<string> { "Szél ellen (cirkálás)", "Félszél", "Bővszél", "Hátszél" };
        public static string pointOfSail(double twa) { return twa < 32 ? "Szél ellen – fordulj el!" : twa < 60 ? PTS[0] : twa < 110 ? PTS[1] : twa < 150 ? PTS[2] : PTS[3]; }
        public static readonly List<string> BRG = new List<string> { "É", "ÉK", "K", "DK", "D", "DNy", "Ny", "ÉNy" };

        public static void sailPanel(PanelApi P)
        {
            var S = SAIL;
            P.title("Zephyr · Raptor 27", $"{(S.v / KN).toFixed(1)} csomó · {BRG[(int)(JsMath.round(S.b * R2D / 45) % 8)]} · {pointOfSail(or_(S.twa, 90.0))}");
            P.row(0, "Fogd meg a kormányrudat (csippentés), és told jobbra-balra.", "#ffd166");
            P.row(1, "A rúd jobbra → a hajó balra fordul (mint a valóságban).", "#ffffff");
            P.row(2, "Fordulóhoz vezesd át az orrot a szél irányán.", "#ffffff");
            P.row(3, "Tihany az orrtól balra-előre, Badacsony messze nyugaton.", "#7fd3ff");
            P.buttons(new List<(string lbl, Action fn, bool on)> { ("Egyenesbe", () => SAIL.del = 0, false), ("‹ " + BACK_T(), () => W.close(), false) });
        }

        public static void sailHud(HudApi H)
        {
            var S = SAIL;
            H.title("Vitorlázás a Zephyrrel", $"{(S.v / KN).toFixed(1)} csomó · {pointOfSail(or_(S.twa, 90.0))}");
            H.steer();
            H.hint("Kormány: ◀ ▶ gomb vagy a ← → (A / D) billentyű · körbenézés: húzd a képet");
        }

        /* --- a Szántód–Tihany komp (két irányba jár) */
        public static Ferry makeFerry()
        {
            var g = new THREE.Group();
            var w = std(new THREE.MatParams { color = "#f4f4f0", roughness = .4 }); var b = std(new THREE.MatParams { color = "#1d4f91", roughness = .45 }); var d = std(new THREE.MatParams { color = "#3a3f45" });
            var h = mesh(new THREE.BoxGeometry(9, 1.6, 40), w, g); h.position.y = .5;
            var st = mesh(new THREE.BoxGeometry(9.05, .5, 40.05), b, g); st.position.y = .2;
            var cab = mesh(new THREE.BoxGeometry(4, 3.2, 7), w, g); cab.position.set(2.2, 2.8, 0);
            var win = mesh(new THREE.BoxGeometry(4.05, .8, 6), std(new THREE.MatParams { color = "#1d2a36", metalness = .5, roughness = .1 }), g); win.position.set(2.2, 3.4, 0);
            var fun = mesh(new THREE.CylinderGeometry(.5, .6, 2.4, 12), std(new THREE.MatParams { color = "#c62828" }), g); fun.position.set(2.2, 5.3, -1.2);
            var carCols = new[] { "#c62828", "#e9ecef", "#1f5fa8", "#2b2f36", "#ffd166", "#9aa5ae" };
            for (int kk = 0; kk < 6; kk++) { var car = mesh(new THREE.BoxGeometry(1.8, 1.4, 4.2), std(new THREE.MatParams { color = carCols[kk], metalness = .4, roughness = .3 }), g); car.position.set(-2.4 + (kk % 2) * 0, 1.95, -15 + kk * 6); }
            /* útvonal tó-koordinátákban: Szántód rév → Tihany rév */
            var A = new double[] { -2900, -900 }; var B = new double[] { -4200, -3600 };
            double k = rand(), dir = 1;
            return new Ferry
            {
                g = g,
                tick = (dt) =>
                {
                    k += dir * dt / 420; if (k > 1 || k < 0) { dir = -dir; k = clamp(k, 0, 1); }
                    double x = lerp(A[0], B[0], k), z = lerp(A[1], B[1], k);
                    g.position.set(x, JsMath.sin(W.t * .8) * .06, z); g.rotation.y = JsMath.atan2(B[0] - A[0], B[1] - A[1]) + (dir < 0 ? JsMath.PI : 0);
                }
            };
        }

        /* --- sirályok: körözve, néha szárnycsapással */
        public static Gulls makeGulls(THREE.Object3D parent)
        {
            var g = new THREE.Group(); parent.add(g);
            var wm = std(new THREE.MatParams { color = "#f2f2f2", roughness = .8, side = THREE.DoubleSide }); var tip = std(new THREE.MatParams { color = "#2b2f36", side = THREE.DoubleSide });
            var list = new List<Gull>();
            for (int i = 0; i < 6; i++)
            {
                var b = new THREE.Group(); g.add(b);
                var body = mesh(new THREE.CapsuleGeometry(.07, .28, 3, 8), wm, b); body.rotation.x = JsMath.PI / 2;
                var wl = new THREE.Group(); var wr = new THREE.Group(); b.add(wl, wr);
                var shape = new THREE.Shape(); shape.moveTo(0, 0); shape.lineTo(.55, .05); shape.lineTo(.6, -.12); shape.lineTo(0, -.18); shape.closePath();
                var sg = new THREE.ShapeGeometry(shape); sg.rotateX(-JsMath.PI / 2);
                mesh(sg, wm, wl); var sg2 = sg.clone(); sg2.scale(-1, 1, 1); mesh(sg2, wm, wr);
                list.push(new Gull { b = b, wl = wl, wr = wr, r = rr(25, 70), h = rr(9, 22), sp = rr(.15, .3) * (rand() < .5 ? -1 : 1), a = rr(0, TAU), ph = rr(0, 9), cx = 0, cz = 0 });
            }
            return new Gulls
            {
                group = g,
                tick = (dt, x, z) =>
                {
                    list.forEach((q) =>
                    {
                        q.cx += (x - q.cx) * dt * .05; q.cz += (z - 40 - q.cz) * dt * .05; q.a += q.sp * dt;
                        q.b.position.set(q.cx + JsMath.cos(q.a) * q.r, q.h + JsMath.sin(W.t * .5 + q.ph) * 1.5, q.cz + JsMath.sin(q.a) * q.r);
                        q.b.rotation.y = -q.a + (q.sp > 0 ? 0 : JsMath.PI); q.b.rotation.z = q.sp > 0 ? -.3 : .3;
                        var f = JsMath.sin(W.t * 7 + q.ph) * (JsMath.sin(W.t * .6 + q.ph) > .3 ? .6 : .08); q.wl.rotation.z = f; q.wr.rotation.z = -f;
                    });
                }
            };
        }

        /// A fájl legfelső szintű végrehajtható utasításai (itt csak deklarációk vannak).
        static void Load_05() { }

        // ------------------------------------------------------------------ típusok
        public sealed class SailState : JsObj
        {
            public THREE.Object3D far, env, water, boat;
            public Wake wake;
            public double x, z, b, v, del, heel, tack, tackT, luff, instT, awa, aws, twa;
            public int side, lastSide;
            public bool grab, tHover;
            public JsObj keys = new JsObj();
            public List<SailOther> others;
            public Ferry ferry;
            public Gulls gulls;
            public object lights;
        }

        public sealed class SailOther : JsObj
        {
            public THREE.Object3D g;
            public double x, z, b, v, ph;
            public double[] wp;
            public Wake wk;
        }

        public sealed class Ferry : JsObj
        {
            public THREE.Group g;
            public Action<double> tick;
        }

        public sealed class Gulls : JsObj
        {
            public THREE.Group group;
            public Action<double, double, double> tick;
        }

        public sealed class Gull : JsObj
        {
            public THREE.Group b, wl, wr;
            public double r, h, sp, a, ph, cx, cz;
        }
    }
}
