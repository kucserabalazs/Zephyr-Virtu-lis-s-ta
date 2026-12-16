// FILE: Assets/BR2/Game/G_05s_mozgas.cs
// BALATON REGATTA 2.0 – átírás: 05s-mozgas.js → C# (a közös G osztály része).
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/S. MOZGÁS 2.0 – szabad séta és fordulás a kikötőben (2026. nov. 15. este)
           A tulajdonos kérése: „nem megoldott a VR térben történő megfordulás … a legfejlettebb mozgási megoldással, mint szabadkezes, mint kontrolleres módon”.
           A Meta (Quest) kényelmi irányelvei és a mai VR-játékok bevett gyakorlata szerint:
           KONTROLLERREL
             • bal kar: folyamatos séta arra, amerre nézel (a kar kitérésével arányos sebességgel), a látótér szélén finom „alagútlátással” (szédülés ellen);
             • jobb kar oldalra: ugrásszerű fordulás (alap 30°, beállítható 45°, 90° vagy folyamatos), egy pillanatnyi elsötétüléssel;
             • jobb kar előre, tartva: teleport-ív a kontrollerből, a végén célkör – elengedve odaugrasz (ha piros, oda nem lehet);
             • jobb kar hátra: megfordulás (180°).
           KÉZZEL (kontroller nélkül)
             • mutass a pallóra / a partra: célkör jelenik meg – csippents, és odaugrasz;
             • csippents bárhová (nem gombra), és RÁNTSD a kezed oldalra: fordulás arra (újabb rántás = újabb fordulás);
             • a tenyérmenüben (bal tenyér felfelé): ↺ ↻ ⤾, lépés előre/hátra, és a mozgás beállításai.
           Falakon nem lehet átmenni (a házakba az ajtón át), a vízre nem lehet lépni.
           2D-ben: W/A/S/D vagy a nyilak (Q/E: fordulás), telefonon a bal alsó sarokban kör alakú „kar”. */
        public static readonly LocState LOC = new LocState();

        public static JsObj locCfg()
        {
            if (LOC.cfg != null) return LOC.cfg;
            JsObj o = new JsObj();
            try { o = JSON.parse(or_(localStorage.getItem("zephyr-mozgas"), "{}")) as JsObj ?? new JsObj(); } catch (Exception) { }
            return (LOC.cfg = JsObject.assign(new JsObj { ["turn"] = "snap", ["deg"] = 30.0, ["vig"] = true, ["spd"] = 1.7 }, o));
        }

        public static void locSet(string k, object v)
        {
            var c = locCfg(); c[k] = v;
            try { localStorage.setItem("zephyr-mozgas", JSON.stringify(c)); } catch (Exception) { }
            try { uiSnd("press"); } catch (Exception) { }
        }

        public static bool locActive() { return Js.truthy(W.active) && W.kind == "harbor" && Js.truthy(HB.walk) && !Js.truthy(HB.wizOn); }

        /* ---------------------------------------------------------------- hol lehet állni? (a teleport-felületek téglalapjai + a part) */
        public static double? locFloor(double x, double z)
        {
            var L = HB.tps;
            if (L != null) for (int i = 0; i < L.Count; i++) { var r = L[i]; if (x >= r.x0 - .3 && x <= r.x1 + .3 && z >= r.z0 - .3 && z <= r.z1 + .3) return landWalkY(x, z); }
            if (Js.truthy(LAND["built"]) && x > -98 && x < 98 && z > 1.4 && z < 46 && z - landShore(x) > .45) return landWalkY(x, z);
            return null;
        }

        /* ---------------------------------------------------------------- falak: a házak téglalapja, nyílás csak az ajtónál */
        public static readonly Func<VrPt, HbRect, double, bool> locIn = (p, B, m) => p.x > B.x0 - m && p.x < B.x1 + m && p.z > B.z0 - m && p.z < B.z1 + m;

        public static HbDoor locDoor(HbHouse h)
        {
            if (h.dr != null) return h.dr;
            if (h.kind == "school") return new HbDoor { wall = "w", c = 2.2, w = 1.2 };
            return null;
        }

        public static bool locDoorOk(HbHouse h, double x, double z)
        {
            var d = locDoor(h); var B = h.box; if (d == null) return false; bool ns = d.wall == "n" || d.wall == "s";
            double along = ns ? x : z, wc = d.wall == "n" ? B.z0 : d.wall == "s" ? B.z1 : d.wall == "w" ? B.x0 : B.x1, perp = ns ? z : x;
            return JsMath.abs(along - d.c) < d.w / 2 - .1 && JsMath.abs(perp - wc) < .7;
        }

        public static double locWallD(VrPt p, HbRect B)
        {
            if (locIn(p, B, 0)) return JsMath.min(p.x - B.x0, B.x1 - p.x, p.z - B.z0, B.z1 - p.z);
            double dx = JsMath.max(B.x0 - p.x, 0, p.x - B.x1), dz = JsMath.max(B.z0 - p.z, 0, p.z - B.z1); return JsMath.hypot(dx, dz);
        }

        public static bool locBlocked(VrPt p, VrPt q)
        {
            var S = HB.solids;
            if (S != null) for (int i = 0; i < S.Count; i++) { var r = S[i]; if (q.x > r.num("x0") - .2 && q.x < r.num("x1") + .2 && q.z > r.num("z0") - .2 && q.z < r.num("z1") + .2) return true; }
            var HL = new List<HbHouse>();
            foreach (var hx in HOUSES) HL.Add((HbHouse)(object)hx);
            if (STN.house != null) HL.Add((HbHouse)(object)STN.house);
            for (int i = 0; i < HL.Count; i++)
            {
                var h = HL[i]; var B = h.box; if (B == null || h.kind == "light" && h.dr == null) continue;
                if (JsMath.abs(q.x - (B.x0 + B.x1) / 2) > 12 || JsMath.abs(q.z - (B.z0 + B.z1) / 2) > 12) continue;
                bool a = locIn(p, B, 0), b = locIn(q, B, 0);
                if (a != b && !locDoorOk(h, (p.x + q.x) / 2, (p.z + q.z) / 2)) return true;
                /* a fal 25 cm-es sávjába se lépj bele (a fejed ne lógjon át a falon) – kivéve az ajtónyílásban; kifelé mindig mehetsz */
                double dq = locWallD(q, B); if (dq < .25 && !locDoorOk(h, q.x, q.z) && dq < locWallD(p, B)) return true;
            }
            return false;
        }

        /* 2026-11-15 19:24 (tulajdonos a szemüvegből: „nem oda lép, ahova mutatok”): VR-ben a FEJED nincs feltétlenül a játéktér közepén (a szoba egy másik
           pontján állsz, vagy a fordulás után elmozdult) – eddig a játéktér KÖZEPE ugrott a célra, te pedig mellé érkeztél. Most a fejed kerül pontosan a célkörre,
           és a falak, a padló, a tantermek is a fejed helyét nézik. */
        public static VrPt locHeadOff()
        {
            try { if (T.inVR /* && T.headPos */) { var h = T.headPos(); if (h != null && isFinite(h.x) && isFinite(h.z)) return new VrPt { x = h.x, z = h.z }; } } catch (Exception) { }
            return new VrPt { x = 0, z = 0 };
        }

        public static VrPt locP() { var p = HB.pos ?? new VrPt { x = 0, z = 0 }; var o = locHeadOff(); return new VrPt { x = p.x + o.x, z = p.z + o.z }; }

        public static void locJump(double x, double z) { var o = locHeadOff(); HB.pos = new VrPt { x = x - o.x, z = z - o.z }; }

        public static bool locMove(double dx, double dz)
        {
            var o = locHeadOff(); var b = HB.pos ?? new VrPt { x = 0, z = 0 }; var p = new VrPt { x = b.x + o.x, z = b.z + o.z };
            Func<VrPt, bool> ok = (qq) => locFloor(qq.x, qq.z) != null && !locBlocked(p, qq);
            var q = new VrPt { x = p.x + dx, z = p.z + dz };
            if (!ok(q)) { var qa = new VrPt { x = p.x + dx, z = p.z }; var qb = new VrPt { x = p.x, z = p.z + dz }; if (JsMath.abs(dx) > 1e-4 && ok(qa)) q = qa; else if (JsMath.abs(dz) > 1e-4 && ok(qb)) q = qb; else return false; }
            HB.pos = new VrPt { x = q.x - o.x, z = q.z - o.z }; return true;
        }

        /* ---------------------------------------------------------------- fordulás a FEJED körül (nem a játéktér közepe körül) */
        public static void locTurn(double a, bool smooth = false)
        {
            if (a == 0 || isNaN(a)) return; VrPt v = null;
            try { if (T.inVR && T.rig != null /* && T.headPos */) { var h = T.headPos(); var rp = T.rig.object3D.position; if (h != null) v = new VrPt { x = h.x - rp.x, z = h.z - rp.z }; } } catch (Exception) { }
            if (smooth) { try { T.rig.object3D.rotation.y += a; } catch (Exception) { } } else hbTurn(a);   /* folyamatos fordulásnál nincs kattanó hang minden képkockán */
            if (v != null && HB.pos != null) { double c = JsMath.cos(a), s = JsMath.sin(a), nx = v.x * c + v.z * s, nz = -v.x * s + v.z * c; HB.pos = new VrPt { x = HB.pos.x + v.x - nx, z = HB.pos.z + v.z - nz }; }
            if (!smooth) { locBlink(130); try { hapt(.25, 18); } catch (Exception) { } }
        }

        /* ---------------------------------------------------------------- pillanatnyi elsötétülés (ugrásnál) és alagútlátás (folyamatos mozgásnál) – a kamerán */
        public static THREE.Object3D locCamObj() { return T.cam != null ? T.cam.object3D : null; }

        public static void locBlink(double ms)
        {
            var c = locCamObj(); if (c == null) return;
            if (LOC.blinkM == null)
            {
                var m = new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 10), new THREE.MeshBasicMaterial(new THREE.MatParams { color = 0x02060c, side = THREE.BackSide, transparent = true, opacity = 0, depthTest = false, depthWrite = false }));
                m.renderOrder = 1003; m.frustumCulled = false; m.visible = false; LOC.blinkM = m;
                /* 2026-11-16 18:44 JAVÍTÁS (tulajdonos: „visszajátszásnál lefagy, fekete marad a kép, és ki se lehet lépni”): az elsötétülést eddig csak a kikötői séta (locTick → locFxTick)
                   halványította el – a versenyben (drón-visszajátszás kameraváltása) a fekete gömb örökre a szem előtt maradt. Most önmagát halványítja minden kirajzoláskor, és egy időzítő is biztosan eltünteti. */
                m.onBeforeRender = (r, s, cam, geo, mat, grp) => { try { locFxTick(0); } catch (Exception) { } };
            }
            if (LOC.blinkM.parent != c) c.add(LOC.blinkM);
            LOC.blinkT = performance.now(); LOC.blinkD = or_(ms, 130.0); LOC.blinkM.visible = true; LOC.blinkM.material.opacity = .9;
            clearTimeout(LOC.blinkTo);
            LOC.blinkTo = setTimeout(() => { try { if (LOC.blinkM != null && performance.now() - LOC.blinkT >= LOC.blinkD) { LOC.blinkM.visible = false; LOC.blinkM.material.opacity = 0; } } catch (Exception) { } }, or_(ms, 130.0) + 120);
        }

        public static void locVig(double target, double dt)
        {
            var c = locCamObj(); if (c == null) return;
            if (LOC.vigM == null)
            {
                var cv = document.createElement("canvas"); cv.width = cv.height = 256; var g = cv.getContext("2d"); var gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
                gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(.52, "rgba(0,0,0,0)"); gr.addColorStop(.78, "rgba(2,8,16,.72)"); gr.addColorStop(1, "rgba(2,8,16,.96)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
                var t = new THREE.CanvasTexture(cv); var m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial(new THREE.MatParams { map = t, transparent = true, opacity = 0, depthTest = false, depthWrite = false }));
                m.position.set(0, 0, -.26); m.renderOrder = 1002; m.frustumCulled = false; m.visible = false; LOC.vigM = m;
            }
            if (LOC.vigM.parent != c) c.add(LOC.vigM);
            LOC.vigK += (target - LOC.vigK) * JsMath.min(1, dt * (target > LOC.vigK ? 7 : 4));
            LOC.vigM.visible = T.inVR && LOC.vigK > .02; LOC.vigM.material.opacity = LOC.vigK;
        }

        public static void locFxTick(double dt)
        {
            var m = LOC.blinkM;
            if (m != null && m.visible) { double k = (performance.now() - LOC.blinkT) / LOC.blinkD; if (k >= 1) { m.visible = false; m.material.opacity = 0; } else m.material.opacity = .9 * (1 - k * k); }
        }

        /* ---------------------------------------------------------------- teleport-ív (pöttyös ív + célkör), a jelenetben világkoordinátában */
        /* 2026-11-15 19:24 (tulajdonos: „ez a világító jelzés a lépéshez is ocsmány”): a sárga fényoszlop, a vastag gyűrű és a sárga pöttysor helyett finom,
           a Quest saját kezelőfelületére hasonlító jel: halvány fehér pöttyív, a padlón vékony fehér gyűrű lágy belső fénnyel és egy kis irány-nyíl. Ahova nem lehet lépni: halvány korallpiros. */
        public static THREE.Group locAimObj()
        {
            if (LOC.aimG != null && LOC.aimG.parent != null) return LOC.aimG;
            var G = new THREE.Group(); G.renderOrder = 990; T.sceneEl.object3D.add(G);
            var dotM = new THREE.MeshBasicMaterial(new THREE.MatParams { color = 0xffffff, transparent = true, opacity = .55, depthWrite = false }); int N = 48;
            var dots = new THREE.InstancedMesh(new THREE.SphereGeometry(.011, 6, 4), dotM, N); dots.count = 0; dots.frustumCulled = false; G.add(dots);
            var ring = new THREE.Group(); G.add(ring);
            var rM = new THREE.MeshBasicMaterial(new THREE.MatParams { color = 0xffffff, transparent = true, opacity = .92, depthWrite = false, side = THREE.DoubleSide });
            var r1 = new THREE.Mesh(new THREE.RingGeometry(.255, .272, 64), rM); r1.rotation.x = -JsMath.PI / 2; ring.add(r1);
            Func<THREE.Texture> mkGt = () =>
            {
                var cv = document.createElement("canvas"); cv.width = cv.height = 128; var g = cv.getContext("2d"); var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
                gr.addColorStop(0, "rgba(255,255,255,.0)"); gr.addColorStop(.62, "rgba(255,255,255,.10)"); gr.addColorStop(.86, "rgba(255,255,255,.30)"); gr.addColorStop(1, "rgba(255,255,255,0)");
                g.fillStyle = gr; g.fillRect(0, 0, 128, 128); var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
            };
            var gt = mkGt();
            var dM = new THREE.MeshBasicMaterial(new THREE.MatParams { map = gt, color = 0xffffff, transparent = true, opacity = 1, depthWrite = false, side = THREE.DoubleSide });
            var r2 = new THREE.Mesh(new THREE.PlaneGeometry(.62, .62), dM); r2.rotation.x = -JsMath.PI / 2; r2.position.y = -.002; ring.add(r2);
            var fM = new THREE.MeshBasicMaterial(new THREE.MatParams { color = 0xffffff, transparent = true, opacity = .8, depthWrite = false, side = THREE.DoubleSide });
            var sh = new THREE.Shape(); sh.moveTo(0, -.215); sh.lineTo(.05, -.15); sh.lineTo(-.05, -.15); sh.closePath();
            var ar = new THREE.Mesh(new THREE.ShapeGeometry(sh), fM); ar.rotation.x = -JsMath.PI / 2; ar.position.y = .003; ring.add(ar);
            var cM = new THREE.MeshBasicMaterial(new THREE.MatParams { visible = false });
            G.visible = false; LOC.aimG = G; LOC.aimP = new LocAimP { dots = dots, ring = ring, rM = rM, dM = dM, dotM = dotM, cM = cM, ar = ar, N = N }; return G;
        }

        public static void locAimHide() { if (LOC.aimG != null) LOC.aimG.visible = false; if (LOC.aim != null) LOC.aim = null; }

        public static readonly THREE.Matrix4 _lm4 = new THREE.Matrix4();
        public static readonly THREE.Vector3 _lv = new THREE.Vector3();

        public static void locAim(XrSource S0, string key)
        {
            if (S0 == null || S0.o == null || S0.d == null) return; var G = locAimObj(); var P = LOC.aimP; var A = LOC.aim ?? (LOC.aim = new LocAim()); A.key = key;
            var rp = W.root.position; var p = S0.o.clone(); var v = S0.d.clone().multiplyScalar(9); A.ok = false; int n = 0; LocPt landed = null; bool wet = false;
            for (int i = 0; i < 70; i++)
            {
                double st = .028; var np = p.clone().addScaledVector(v, st); v.y -= 9.8 * st;
                double lx = np.x - rp.x, lz = np.z - rp.z, ly = np.y - rp.y; double? fl = locFloor(lx, lz); double fy = fl != null ? fl.Value : 0;
                if (ly <= fy)
                {
                    if (fl != null && JsMath.hypot(lx - locP().x, lz - locP().z) < 40) { landed = new LocPt { x = lx, z = lz, y = fl.Value }; A.ok = true; } else wet = true;
                    landed = landed ?? new LocPt { x = lx, z = lz, y = JsMath.max(0, fy) }; break;
                }
                if (n < P.N && i % 1 == 0) { _lm4.makeTranslation(np.x, np.y, np.z); P.dots.setMatrixAt(n++, _lm4); }
                p = np;
            }
            P.dots.count = n; P.dots.instanceMatrix.needsUpdate = true;
            int col = A.ok ? 0xffffff : 0xff6b5a; P.dotM.color.setHex(col); P.rM.color.setHex(col); P.dM.color.setHex(col);
            if (landed != null)
            {
                P.ring.visible = true; P.ring.position.set(landed.x + rp.x, landed.y + rp.y + .02, landed.z + rp.z); double yaw = 0; try { yaw = T.camYaw(); } catch (Exception) { }
                P.ring.rotation.y = yaw; P.ar.visible = A.ok;
                double pu = 1 + .025 * JsMath.sin(performance.now() / 160); P.ring.scale.set(pu, 1, pu); A.x = landed.x; A.z = landed.z;
            }
            else P.ring.visible = false;
            _ = wet; G.visible = true;
        }

        public static void locAimGo()
        {
            var A = LOC.aim; LOC.aim = null; if (LOC.aimG != null) LOC.aimG.visible = false; if (A == null) return;
            if (!A.ok) { try { uiSnd("warn"); } catch (Exception) { } return; }
            if (Js.truthy(HB.seat)) { try { roomStand(); } catch (Exception) { } }
            locBlink(160); locJump(A.x, A.z); try { hapt(.35, 25); } catch (Exception) { } try { uiSnd("press"); } catch (Exception) { }
        }

        /* a sugár célköre: ha a kéz/kontroller sugara járható felületen áll, ott látszik, hová lépsz (csippentésre / ravaszra) */
        public static void locHoverRing()
        {
            if (LOC.aim != null) return; var X = T.xr; THREE.Vector3 hit = null;
            new List<string> { "right", "left" }.some((k) =>
            {
                var hv = X != null && X.hov != null ? X.hov.get(k) : null;
                if (hv != null && hv.kind == "obj" && hv.o != null && hv.o.userData != null && hv.o.userData.truthy("tp") && hv.hit != null && hv.hit.point != null) { hit = hv.hit.point; return true; }
                return false;
            });
            if (hit == null) { if (LOC.aimG != null && LOC.aim == null) LOC.aimG.visible = false; return; }
            var G = locAimObj(); var P = LOC.aimP; P.dots.count = 0; var rp = W.root.position; double lx = hit.x - rp.x, lz = hit.z - rp.z; double? fl = locFloor(lx, lz);
            int col = fl != null ? 0xffffff : 0xff6b5a; P.rM.color.setHex(col); P.dM.color.setHex(col); P.ar.visible = fl != null;
            P.ring.visible = true; P.ring.position.set(hit.x, (fl != null ? fl.Value : 0) + rp.y + .02, hit.z); double yaw = 0; try { yaw = T.camYaw(); } catch (Exception) { }
            P.ring.rotation.y = yaw; P.ring.scale.set(.8, 1, .8); G.visible = true;
        }

        /* ---------------------------------------------------------------- a jobb kar: fordulás, teleport, megfordulás */
        public static void locRight(double ax, double ay, XrSource S0, double dt)
        {
            var C = locCfg();
            if (C.str("turn") == "smooth") { if (JsMath.abs(ax) > .25 && JsMath.abs(ax) >= JsMath.abs(ay)) { locTurn(-JsMath.sign(ax) * (JsMath.abs(ax) - .25) / .75 * 1.7 * dt, true); LOC.sturn = 1; } else LOC.sturn = 0; }
            else { if (JsMath.abs(ax) < .35) LOC.snapArm = true; else if (LOC.snapArm && JsMath.abs(ax) > .7 && JsMath.abs(ax) >= JsMath.abs(ay)) { LOC.snapArm = false; locTurn(-JsMath.sign(ax) * or_(C.num("deg"), 30.0) * D2R); } }
            if (ay < -.55 && JsMath.abs(ay) > JsMath.abs(ax)) locAim(S0, "right");
            else if (LOC.aim != null && LOC.aim.key == "right" && ay > -.3) locAimGo();
            if (ay < .4) LOC.backArm = true; else if (LOC.backArm && ay > .8 && JsMath.abs(ay) > JsMath.abs(ax)) { LOC.backArm = false; locTurn(JsMath.PI); }
        }

        // BR2-TODO: a JS-ben X.seen[key] (a forrás látszik ebben a képkockában) – a szerződés XRP-jében nincs; közelítés: van-e src-bejegyzés.
        static bool locSeen(XRP X, string key) { return X != null && X.src.get(key) != null; }

        /* ---------------------------------------------------------------- kézzel: csippentés + oldalra rántás = fordulás */
        public static void locHands()
        {
            var X = T.xr; if (X == null || X.src == null) return;
            new List<string> { "left", "right" }.forEach((key) =>
            {
                var S0 = X.src.get(key); var st = LOC.hand.get(key) ?? (LOC.hand[key] = new LocHand { on = false, H = new List<double[]>() });
                if (S0 == null || !S0.hand || !locSeen(X, key)) { st.on = false; return; }
                bool pin = X.pinch != null && X.pinch.get(key);
                if (pin && !st.on) { var pr = X.press != null ? X.press.get(key) : null; st.on = true; st.H = new List<double[]>(); st.ui = pr != null && !(pr.kind == "obj" && pr.o != null && pr.o.userData != null && pr.o.userData.truthy("tp")); }
                if (!pin) { st.on = false; return; }
                if (st.ui || S0.fist || (X.drag != null && X.drag.get(key) != null) || S0.palmUp) return;
                THREE.Vector3 h = null; try { h = T.headPos(); } catch (Exception) { } if (h == null || S0.o == null) return;
                double yaw = 0; try { yaw = T.camYaw(); } catch (Exception) { }
                double lat = (S0.o.x - h.x) * JsMath.cos(yaw) + (S0.o.z - h.z) * -JsMath.sin(yaw), now = performance.now();
                st.H.push(new double[] { now, lat }); while (st.H.Count > 2 && now - st.H[1][0] > 400) st.H.shift();
                double dl = lat - st.H[0][1];
                if (JsMath.abs(dl) > .09 && now - st.H[0][0] < 450)
                {
                    var C = locCfg(); locTurn(-JsMath.sign(dl) * or_(C.str("turn") == "smooth" ? 30 : C.num("deg"), 30.0) * D2R); st.H = new List<double[]>();
                    if (X.press != null) X.press[key] = null;
                }
            });
        }

        /* ---------------------------------------------------------------- 2D: billentyűzet és telefonos kör-kar */
        public static bool _locKeysOn = false;

        public static void locKeysInit()
        {
            if (_locKeysOn) return; _locKeysOn = true;
            Func<JsObj, bool> skip = (e) => { var t = e["target"] as HtmlElement; return t != null && (t.tagName == "INPUT" || t.tagName == "TEXTAREA" /* || t.isContentEditable – BR2-TODO (2D felület) */); };
            // BR2-TODO (2D felület)
            document.addEventListener("keydown", (e) =>
            {
                if (!locActive() || T.inVR || skip(e) || HB.page == "acct") return; var k = e.str("code");
                if (k != null && new RegExp("^(Key[WASDQE]|Arrow(Up|Down|Left|Right))$").test(k)) { LOC.keys[k] = true; (e["preventDefault"] as Action)?.Invoke(); }
            });
            // BR2-TODO (2D felület)
            document.addEventListener("keyup", (e) => { var k = e.str("code"); if (k != null) LOC.keys[k] = false; });
            // BR2-TODO (2D felület)
            window.addEventListener("blur", (e) => { LOC.keys = new Dictionary<string, bool>(); });
        }

        public static void locJoy()
        {
            bool coarse = false; // BR2-TODO (2D felület): matchMedia("(pointer: coarse)").matches – Quest-en nincs érintőképernyő.
            bool want = locActive() && !T.inVR && coarse;
            if (!want) { if (LOC.joyEl != null) LOC.joyEl.style.display = "none"; LOC.joy = null; return; }
            if (LOC.joyEl == null || LOC.joyEl.parentNode == null /* !isConnected */)
            {
                // BR2-TODO (2D felület): az egész kör-kar DOM-csonkon keresztül.
                var host = document.getElementById("worldHud") ?? document.body; var el = document.createElement("div"); el.className = "zloc-joy";
                el.innerHTML = "<div class=\"zloc-knob\"></div><span>séta</span>";
                var css = document.getElementById("zloc-css") ?? document.createElement("style"); css.id = "zloc-css";
                css.textContent = ".zloc-joy{position:fixed;left:18px;bottom:calc(196px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:radial-gradient(circle,rgba(11,47,94,.55),rgba(7,24,44,.78));border:2.5px solid rgba(228,187,99,.85);box-shadow:0 6px 22px rgba(0,0,0,.35);z-index:99995;touch-action:none;pointer-events:auto;visibility:visible!important}"
                  + ".zloc-joy span{position:absolute;left:0;right:0;bottom:-26px;text-align:center;font:700 15px Inter,system-ui,sans-serif;color:#fff;text-shadow:0 1px 4px #000}"
                  + ".zloc-knob{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:linear-gradient(#ffe29a,#d4a13a);box-shadow:0 3px 10px rgba(0,0,0,.4)}";
                document.head.appendChild(css); host.appendChild(el); LOC.joyEl = el; var kn = el.children.Count > 0 ? el.children[0] : new HtmlElement("div");
                Action<JsObj> upd = (t) =>
                {
                    double rl = 0, rt = 0, rw = 132, rh = 132; // BR2-TODO (2D felület): el.getBoundingClientRect()
                    double cx = rl + rw / 2, cy = rt + rh / 2; double dx = (t.num("clientX") - cx) / 48, dy = (t.num("clientY") - cy) / 48; double L = JsMath.hypot(dx, dy);
                    if (L > 1) { dx /= L; dy /= L; }
                    LOC.joy = new LocJoy { x = dx, y = dy }; kn.style["transform"] = $"translate({Js.str(dx * 40)}px,{Js.str(dy * 40)}px)";
                };
                el.addEventListener("pointerdown", (e) => { /* el.setPointerCapture(e.pointerId) – BR2-TODO (2D felület) */ upd(e); (e["preventDefault"] as Action)?.Invoke(); (e["stopPropagation"] as Action)?.Invoke(); });
                el.addEventListener("pointermove", (e) => { if (LOC.joy != null) upd(e); (e["preventDefault"] as Action)?.Invoke(); });
                Action<JsObj> end = (e) => { LOC.joy = null; kn.style["transform"] = ""; }; el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
            }
            LOC.joyEl.style.display = "";
        }

        /* ---------------------------------------------------------------- rövid súgó a szemüvegben (először, 12 mp-ig, csippentésre eltűnik) */
        public static void locHelp(bool force)
        {
            if (!T.inVR) return; bool seen = false; try { seen = localStorage.getItem("zephyr-mozgas-sugo") == "2"; } catch (Exception) { }
            if (seen && !force) return;
            try { localStorage.setItem("zephyr-mozgas-sugo", "2"); } catch (Exception) { }
            if (LOC.help != null) { try { LOC.help.parent.remove(LOC.help); } catch (Exception) { } LOC.help = null; }
            bool hasCtl = T.xr.src.keys().some((k) => T.xr.src.get(k) != null && T.xr.src[k].src != null && !T.xr.src[k].hand);
            var tx = canvasTex(1400, 820, (g, w, h) =>
            {
                g.fillStyle = "rgba(7,24,44,.94)"; uiRR(g, 6, 6, w - 12, h - 12, 46); g.fill(); g.lineWidth = 6; g.strokeStyle = "#E4BB63"; g.stroke();
                g.fillStyle = "#ffd166"; g.font = $"900 64px {UIF}"; g.fillText("Így mozogsz a kikötőben", 60, 110);
                var L = hasCtl
                    ? new List<string[]> { new[] { "🕹", "Bal kar", "séta arra, amerre nézel" }, new[] { "↻", "Jobb kar oldalra", "fordulás (30°)" }, new[] { "⤴", "Jobb kar előre, tartva", "teleport-ív – elengedve odaugrasz" }, new[] { "⤾", "Jobb kar hátra", "megfordulás" }, new[] { "✋", "Bal tenyér felfelé", "menü: forgás, beállítások" } }
                    : new List<string[]> { new[] { "👉", "Mutass a pallóra, csippents", "odaugrasz (a célkör mutatja)" }, new[] { "🤏", "Csippents és rántsd oldalra", "fordulás arra" }, new[] { "✋", "Bal tenyér felfelé", "menü: ↺ ↻ ⤾, beállítások" }, new[] { "⛵", "A móló végén", "a verseny indítása" } };
                L.forEach((row, i) =>
                {
                    string ic = row[0], a = row[1], b = row[2]; double y = 200 + i * 118;
                    g.font = $"64px {UIF}"; g.fillStyle = "#fff"; g.fillText(ic, 70, y + 18); g.font = $"800 46px {UIF}"; g.fillText(a, 170, y); g.font = $"600 38px {UIF}"; g.fillStyle = "#bcd3ea"; g.fillText(b, 170, y + 48);
                });
                g.fillStyle = "#9fb6cc"; g.font = $"600 30px {UIF}"; g.fillText("csippents rá, és eltűnik · a tenyérmenüben bármikor újra megnézheted", 60, h - 34);
            });
            var m = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05 * 820 / 1400), new THREE.MeshBasicMaterial(new THREE.MatParams { map = tx, transparent = true, depthWrite = false }));
            THREE.Vector3 hp = null; double yaw = 0; try { hp = T.headPos(); yaw = T.camYaw(); } catch (Exception) { } if (hp == null) return;
            m.position.set(hp.x - JsMath.sin(yaw) * 1.3, hp.y - .12, hp.z - JsMath.cos(yaw) * 1.3); m.rotation.y = yaw; m.renderOrder = 994; T.sceneEl.object3D.add(m);
            m.userData["xr"] = new XrHandler { click = (hit, s, key) => locHelpClose() }; try { T.xr.extra.add(m); } catch (Exception) { } LOC.help = m; LOC.helpT = performance.now();
        }

        public static void locHelpClose()
        {
            var m = LOC.help; if (m == null) return; LOC.help = null; try { T.xr.extra.delete(m); } catch (Exception) { }
            if (m.parent != null) m.parent.remove(m); m.geometry.dispose(); m.material.dispose();
        }

        /* ---------------------------------------------------------------- a mozgás menüje (tenyérmenü) */
        public static List<object[]> locMenu()
        {
            var C = locCfg(); double D = or_(C.num("deg"), 30.0); string turn = C.str("turn"); double spd = C.num("spd"); bool vig = C.truthy("vig");
            return new List<object[]> {
                new object[] { "↺", $"Balra {Js.str(D)}°", (Action)(() => locTurn(D * D2R)) }, new object[] { "↻", $"Jobbra {Js.str(D)}°", (Action)(() => locTurn(-D * D2R)) },
                new object[] { "⤾", "Megfordulok", (Action)(() => locTurn(JsMath.PI)) }, new object[] { "⬆", "Előre lépek", (Action)(() => hbStep(1)) }, new object[] { "⬇", "Hátra lépek", (Action)(() => hbStep(-1)) },
                new object[] { "⚙", "Mozgás beállításai", new List<object[]> {
                    new object[] { "↻", "Fordulás 30°", (Action)(() => { locSet("turn", "snap"); locSet("deg", 30.0); }), turn == "snap" && D == 30 },
                    new object[] { "↻", "Fordulás 45°", (Action)(() => { locSet("turn", "snap"); locSet("deg", 45.0); }), turn == "snap" && D == 45 },
                    new object[] { "↻", "Fordulás 90°", (Action)(() => { locSet("turn", "snap"); locSet("deg", 90.0); }), turn == "snap" && D == 90 },
                    new object[] { "⟳", "Folyamatos fordulás", (Action)(() => locSet("turn", "smooth")), turn == "smooth" },
                    new object[] { "◎", vig ? "Alagútlátás ki" : "Alagútlátás be", (Action)(() => locSet("vig", !vig)), vig },
                    new object[] { "🐢", "Lassú séta", (Action)(() => locSet("spd", 1.1)), spd < 1.4 },
                    new object[] { "🚶", "Normál séta", (Action)(() => locSet("spd", 1.7)), spd >= 1.4 && spd < 2.2 },
                    new object[] { "🏃", "Gyors séta", (Action)(() => locSet("spd", 2.8)), spd >= 2.2 } } },
                new object[] { "❔", "Hogyan mozogjak?", (Action)(() => locHelp(true)) } };
        }

        /* ---------------------------------------------------------------- minden képkockán (a hbTick-ből) */
        public static void locTick(double dt)
        {
            locKeysInit(); locFxTick(dt); locJoy();
            if (LOC.help != null && (performance.now() - LOC.helpT > 14000 || !T.inVR)) locHelpClose();
            if (!locActive()) { locVig(0, dt); locAimHide(); return; }
            var C = locCfg(); double mx = 0, mz = 0; LOC.sturn = 0;
            if (T.inVR)
            {
                var X = T.xr; var S = X.src;
                new List<string> { "left", "right" }.forEach((key) =>
                {
                    var S0 = S.get(key); if (S0 == null || S0.src == null || S0.hand || !locSeen(X, key)) return; var gp = S0.src.gamepad; if (gp == null || gp.axes == null) return;
                    double ax = or_(gp.axes.Count >= 4 ? gp.axes[2] : gp.axes[0], 0.0), ay = or_(gp.axes.Count >= 4 ? gp.axes[3] : gp.axes[1], 0.0);
                    if (key == "left") { mx = ax; mz = ay; } else locRight(ax, ay, S0, dt);
                });
                locHands(); locHoverRing();
                if (!LOC.helpTried) { LOC.helpTried = true; setTimeout(() => { if (locActive()) locHelp(false); }, 2500); }
            }
            else
            {
                var K = LOC.keys;
                mz = (K.get("KeyS") || K.get("ArrowDown") ? 1 : 0) - (K.get("KeyW") || K.get("ArrowUp") ? 1 : 0); mx = (K.get("KeyD") ? 1 : 0) - (K.get("KeyA") ? 1 : 0);
                double tr = (K.get("KeyQ") || K.get("ArrowLeft") ? 1 : 0) - (K.get("KeyE") || K.get("ArrowRight") ? 1 : 0); if (tr != 0) { locTurn(tr * 1.6 * dt, true); }
                if (LOC.joy != null) { mx = LOC.joy.x; mz = LOC.joy.y; }
            }
            double m = JsMath.hypot(mx, mz);
            if (m > .18)
            {
                if (Js.truthy(HB.seat)) { try { roomStand(); } catch (Exception) { } return; }
                double k = JsMath.min(1, (m - .18) / .72), sp = C.num("spd") * (.35 + .65 * k) * (T.inVR ? 1 : 1.25); double yaw = 0; try { yaw = T.camYaw(); } catch (Exception) { }
                double fx = -JsMath.sin(yaw), fz = -JsMath.cos(yaw), rx = JsMath.cos(yaw), rz = -JsMath.sin(yaw), f = -mz / m, r = mx / m;
                locMove((fx * f + rx * r) * sp * dt, (fz * f + rz * r) * sp * dt); LOC.mv = 1;
            }
            else LOC.mv = 0;
            locVig(C.truthy("vig") && (LOC.mv != 0 || LOC.sturn != 0) ? .9 : 0, dt);
        }

        static void Load_05s()
        {
            W._loc = new JsObj
            {
                ["LOC"] = LOC, ["blink"] = (Action<double>)(ms => locBlink(ms)), ["move"] = (Func<double, double, bool>)((dx, dz) => locMove(dx, dz)),
                ["floor"] = (Func<double, double, double?>)locFloor, ["blocked"] = (Func<VrPt, VrPt, bool>)locBlocked, ["turn"] = (Action<double, bool>)locTurn,
                ["cfg"] = (Func<JsObj>)locCfg, ["help"] = (Action<bool>)locHelp, ["aim"] = (Action<XrSource, string>)locAim, ["aimGo"] = (Action)locAimGo,
                ["right"] = (Action<double, double, XrSource, double>)locRight
            };   /* tesztekhez */
        }

        // ------------------------------------------------------------------ típusok
        /// LOC = { cfg, hand, aim, vigM, vigK, blinkM, blinkT, snapArm, backArm, keys, joy, mv, sturn, joyEl, help, … }
        public sealed class LocState : JsObj
        {
            public JsObj cfg;
            public Dictionary<string, LocHand> hand = new Dictionary<string, LocHand>();
            public LocAim aim;
            public THREE.Mesh vigM; public double vigK;
            public THREE.Mesh blinkM; public double blinkT, blinkD; public int blinkTo;
            public bool snapArm = true, backArm = true;
            public Dictionary<string, bool> keys = new Dictionary<string, bool>();
            public LocJoy joy;
            public double mv, sturn;
            public HtmlElement joyEl;
            public THREE.Mesh help; public double helpT; public bool helpTried;
            public THREE.Group aimG; public LocAimP aimP;
        }
        public sealed class LocHand : JsObj { public bool on; public List<double[]> H; public bool ui; }
        public sealed class LocAim : JsObj { public string key; public bool ok; public double x, z; }
        public sealed class LocPt : JsObj { public double x, z, y; }
        public sealed class LocJoy : JsObj { public double x, y; }
        public sealed class LocAimP : JsObj
        {
            public THREE.InstancedMesh dots; public THREE.Group ring;
            public THREE.MeshBasicMaterial rM, dM, dotM, cM; public THREE.Mesh ar; public int N;
        }
    }
}
