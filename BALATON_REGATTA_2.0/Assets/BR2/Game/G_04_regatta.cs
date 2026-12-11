// FILE: Assets/BR2/Game/G_04_regatta.cs
// BALATON REGATTA 2.0 – átírás: 04-regatta.js (1/1) → a közös G osztály része.
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* ------------------------------------------------------------------ POLÁRDIAGRAM (12 csomós szél) – csomó a valódi szélirányhoz mért szög szerint */
        public static double polar(double twaDeg, bool spin)
        {
            var P = new List<double[]> {
                new double[] { 0, 0 }, new double[] { 32, 0 }, new double[] { 38, 4.4 }, new double[] { 45, 5.6 }, new double[] { 60, 6.3 },
                new double[] { 90, 6.9 }, new double[] { 110, spin ? 7.3 : 6.9 }, new double[] { 135, spin ? 7.4 : 6.4 },
                new double[] { 150, spin ? 6.9 : 5.9 }, new double[] { 180, spin ? 5.8 : 5.2 } };
            var a = JsMath.abs(twaDeg);
            for (int i = 1; i < P.Count; i++) if (a <= P[i][0]) { var k = (a - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return lerp(P[i - 1][1], P[i][1], k); }
            return P[P.Count - 1][1];
        }
        public static readonly double KN = .5144;

        /* =================================================================== 1. REGATTA A NAPOZÓSTÉGNÉL */
        public static RegState REG = new RegState();
        public static readonly List<JsObj> BOATS = new List<JsObj>
        {
            new JsObj { ["name"] = "Zephyr", ["num"] = " ", ["cls"] = " ", ["hull"] = "#f5f2e8", ["boot"] = "#141d4d", ["stripe"] = "#141d4d", ["jib"] = "#f6f4ec", ["main"] = "#d61f26", ["spin"] = new List<string> { "#ffffff", "#ffffff", "#f3f3ee" }, ["skill"] = 1.02, ["logoImg"] = "img/zephyr-hajo-logo.png", ["reg"] = "H-30381", ["lazyBag"] = "#6e1423", ["nsCol"] = "#3f6fa6", ["teakDeck"] = true, ["outboard"] = true }   /* 2026-11-11: a valódi hajó fotói szerint */,
            new JsObj { ["name"] = "Szélvész", ["num"] = "HUN 113", ["hull"] = "#13305e", ["boot"] = "#ffffff", ["stripe"] = "#ffd166", ["jib"] = "#eeede6", ["main"] = "#f1efe6", ["spin"] = new List<string> { "#13305e", "#ffd166", "#13305e" }, ["skill"] = 1.03 },
            new JsObj { ["name"] = "Kékszalag", ["num"] = "HUN 7", ["hull"] = "#f4f4f0", ["boot"] = "#1f5fa8", ["stripe"] = "#1f5fa8", ["jib"] = "#e9ecef", ["main"] = "#e8e4d8", ["spin"] = new List<string> { "#1f5fa8", "#7fc8f8", "#ffffff" }, ["skill"] = 1.0 },
            new JsObj { ["name"] = "Balaton Nimfa", ["num"] = "HUN 88", ["hull"] = "#9aa5ae", ["boot"] = "#22272e", ["stripe"] = "#22272e", ["jib"] = "#d8d9d4", ["main"] = "#d9d7cf", ["spin"] = new List<string> { "#3fb37f", "#ffffff", "#3fb37f" }, ["skill"] = .98 },
            new JsObj { ["name"] = "Tihanyi Visszhang", ["num"] = "HUN 451", ["hull"] = "#a8211f", ["boot"] = "#ffffff", ["stripe"] = "#ffffff", ["jib"] = "#f2f0e8", ["main"] = "#f2f0e8", ["spin"] = new List<string> { "#ff7a00", "#ffd166", "#ff7a00" }, ["skill"] = .99 },
            new JsObj { ["name"] = "Siófoki Fecske", ["num"] = "HUN 312", ["hull"] = "#f6f6f2", ["boot"] = "#0b0f14", ["stripe"] = "#0b0f14", ["jib"] = "#2b2f36", ["main"] = "#e5e3dc", ["spin"] = new List<string> { "#0b0f14", "#e5262f", "#ffffff" }, ["skill"] = .97 },
            new JsObj { ["name"] = "Fehér Holló", ["num"] = "HUN 29", ["hull"] = "#ffffff", ["boot"] = "#2bb3c0", ["stripe"] = "#2bb3c0", ["jib"] = "#f4f3ee", ["main"] = "#f4f3ee", ["spin"] = new List<string> { "#2bb3c0", "#ffffff", "#9b6be2" }, ["skill"] = 1.01 },
            new JsObj { ["name"] = "Napraforgó", ["num"] = "HUN 64", ["hull"] = "#f0d68a", ["boot"] = "#5b3b12", ["stripe"] = "#5b3b12", ["jib"] = "#f6f1df", ["main"] = "#f6f1df", ["spin"] = new List<string> { "#ffd166", "#e08a1e", "#ffd166" }, ["skill"] = .96 }
        };

        public static ModeHooks buildRegatta()
        {
            var root = W.root;
            /* a stég panorámája marad a háttér: a 3D hajók elé kerülnek */
            var waterY = (T.inVR ? T.headY() : 0) - 2.3;
            REG.waterY = waterY;
            var course = new THREE.Group(); course.position.y = waterY; root.add(course); REG.g = course;
            /* irányok: a panoráma u = 0,72 iránya a nyílt víz (a stég „Balaton felé” nézete) */
            double ua = .72 * TAU; var F = new THREE.Vector3(JsMath.cos(ua), 0, JsMath.sin(ua)); var Rv = new THREE.Vector3(-F.z, 0, F.x);
            REG.F = F; REG.R = Rv;
            Func<double, double, THREE.Vector3> P = (f, r) => new THREE.Vector3().addScaledVector(F, f).addScaledVector(Rv, r);
            REG.P = P;
            /* pálya: rajtvonal 230 m-re (rendezőhajó jobbra, bója balra), szél felőli bója 760 m-en, kapu 320 m-en */
            REG.marks = new Dictionary<string, double[]> {
                ["W"] = new double[] { 760, -12 }, ["G"] = new double[] { 320, 0 }, ["Ga"] = new double[] { 320, -20 },
                ["Gb"] = new double[] { 320, 20 }, ["C"] = new double[] { 230, 62 }, ["Pn"] = new double[] { 230, -62 } };
            Func<THREE.Object3D, double[], THREE.Object3D> add = (o, fr) => { o.position.copy(P(fr[0], fr[1])); course.add(o); return o; };
            REG.buoyW = add(makeBuoy("#ff7a00", 2.2), REG.marks["W"]);
            add(makeBuoy("#ffd166", 1.9), REG.marks["Ga"]); add(makeBuoy("#ffd166", 1.9), REG.marks["Gb"]);
            REG.pin = add(makeBuoy("#ff7a00", 1.6), REG.marks["Pn"]);
            var cb = add(makeCommittee(), REG.marks["C"]); cb.rotation.y = JsMath.atan2(Rv.x, Rv.z); REG.cb = cb;
            /* hajók */
            REG.boats = BOATS.map((b, i) =>
            {
                var g = makeBoat(JsObject.assign(new JsObj { ["detail"] = 0.0, ["crew"] = 3.0 }, b)); course.add(g); try { vrBake(g); } catch (Exception) { }   /* 2026-11-11: kisütött fény a regatta hajóin is */
                var wk = makeWake(course, .6);
                /* láthatatlan, nagy „rámutatási” doboz a hajó körül */
                var hit = mesh(new THREE.BoxGeometry(4, 13, 10), basic(new THREE.MatParams { visible = false }), g); hit.position.y = 6;
                var st = new RegBoat { i = i, b = b, g = g, wk = wk, hit = hit, f = 120 - (i % 4) * 18 - rand() * 20, r = -90 + i * 25 + rand() * 10, hd = (i % 2 != 0 ? 1 : -1) * 1.7, v = 2.4, leg = -1, tack = i % 2 != 0 ? 1 : -1, spin = 0, ph = rand() * 9, fin = 0, done = false, pts = 0, label = null };
                hit.userData["xr"] = new XrHandler { hover = (on, h, key) => regLabel(st, on), click = (h, s, key) => { st.pin = !st.pin; regLabel(st, true); } };
                T.xr.extra.add(hit); W.objs.Add(hit);
                return st;
            });
            REG.t = -75; REG.speed = 2; REG.legs = new List<string> { "W", "G", "W", "F" }; REG.horns = new Dictionary<int, int>(); REG.finishOrder = new List<RegBoat>(); REG.restartAt = null;
            /* fények: a panoráma napjához (jobbra fent) */
            REG.lights = addLights(new THREE.Vector3(JsMath.cos(.9 * TAU), .75, JsMath.sin(.9 * TAU)).normalize());
            /* a vízvonal alatti részek ne látszanak a fotó vizén: vágósík */
            var clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), -waterY);
            foreach (object x in W.disposables) { if (x is THREE.Material m && m.isMeshStandardMaterial) { m.clippingPlanes = new List<THREE.Plane> { clip }; m.needsUpdate = true; } }
            T.sceneEl.renderer.localClippingEnabled = true;
            faceYaw(JsMath.atan2(-F.x, -F.z));   /* a víz felé fordulunk */
            audioStart(new JsObj { ["water"] = .025, ["wind"] = .015 });
            return new ModeHooks { tick = regTick, panel = regPanel, hud = regHud };
        }

        public static void regLabel(RegBoat st, bool on)
        {
            var rank = REG.rank != null ? REG.rank.indexOf(st) + 1 : 0;
            var L = new List<string> { st.b.str("name"), st.b.str("num") + (rank != 0 ? " · " + rank + ". hely" : "") };
            if (st.label == null) { st.label = labelSprite(L, new JsObj { ["size"] = 9.0 }); st.label.position.set(0, 16, 0); st.g.add(st.label); }
            st.label.userData.Get<Action<List<string>>>("set")(L); st.label.visible = on || st.pin;
        }

        public static double[] legTarget(RegBoat st)
        {
            var m = REG.marks; var L = st.leg >= 0 && st.leg < REG.legs.Count ? REG.legs[st.leg] : null;
            if (st.leg < 0) return REG.t < -14 ? new double[] { 150 + JsMath.sin(REG.t * .05 + st.ph) * 40, -40 + st.i * 12 } : new double[] { 232, -50 + st.i * 14 };
            if (L == "W") return m["W"]; if (L == "G") return m["G"]; if (L == "F") return new double[] { 232, 0 };
            return m["W"];
        }

        public static void regTick(double dt)
        {
            var sdt = dt * REG.speed;
            REG.t += sdt;
            /* rajteljárás: kürt -60, -30, 0 mp-nél (gyorsított idő) */
            new List<int> { -60, -30, 0 }.forEach((tt) => { if (REG.t >= tt && !REG.horns.has(tt)) { REG.horns[tt] = 1; horn(tt == 0 ? 1.4 : .8, .16); var fl = REG.cb.userData.Get<List<THREE.Object3D>>("flags"); if (tt == -60) fl[0].visible = true; if (tt == 0) fl[0].visible = false; } });
            var ranks = new List<RegBoat>();
            REG.boats.forEach((st) =>
            {
                if (st.leg < 0 && REG.t >= 0) st.leg = 0;
                var tg = legTarget(st); double tf = tg[0], tr = tg[1];
                double df = tf - st.f, dr = tr - st.r, dist = JsMath.hypot(df, dr);
                var brg = JsMath.atan2(dr, df);   /* 0 = szél felé (a szél a nyílt víz felől fúj) */
                var want = brg;
                bool up = JsMath.abs(brg) < 44 * D2R, down = JsMath.abs(brg) > 150 * D2R;
                if (st.done) want = st.hd;
                else if (up)
                {   /* cirkálás: halzon a laylinig, majd forduló */
                    want = st.tack * 44 * D2R;
                    var other = -st.tack * 44 * D2R;
                    if ((st.tack > 0 && brg <= other + 2 * D2R) || (st.tack < 0 && brg >= other - 2 * D2R) || JsMath.abs(st.r) > 230 && JsMath.sign(st.r) == st.tack) { st.tack = -st.tack; want = st.tack * 44 * D2R; if (st.i == 0) { flap(.05); } }
                }
                else if (down && st.leg >= 0)
                {   /* hátszél: mély szögekkel, jibbeléssel */
                    want = st.tack * 150 * D2R;
                    var other = -st.tack * 150 * D2R;
                    if ((st.tack > 0 && brg < 0 && brg >= other - 3 * D2R) || (st.tack < 0 && brg > 0 && brg <= other + 3 * D2R) || JsMath.abs(st.r) > 200 && JsMath.sign(st.r) == st.tack) { st.tack = -st.tack; want = st.tack * 150 * D2R; }
                }
                /* egymás kerülése */
                REG.boats.forEach((o) => { if (o == st) return; double ddf = o.f - st.f, ddr = o.r - st.r, d = JsMath.hypot(ddf, ddr); if (d < 14) want += (JsMath.atan2(ddr, ddf) > st.hd ? -1 : 1) * .25 * (1 - d / 14); });
                st.hd += clamp(wrapA(want - st.hd), -.32 * sdt, .32 * sdt);
                var twa = JsMath.abs(wrapA(st.hd)) * R2D;
                st.spin += ((twa > 112 && st.leg >= 0 && !st.done ? 1 : 0) - st.spin) * JsMath.min(1, sdt * .35);
                var vt = polar(twa, st.spin > .5) * KN * st.b.num("skill") * (st.done ? .35 : 1);
                st.v += (vt - st.v) * JsMath.min(1, sdt / 6);
                st.f += JsMath.cos(st.hd) * st.v * sdt; st.r += JsMath.sin(st.hd) * st.v * sdt;
                /* bójakerülés, befutó */
                if (st.leg >= 0 && !st.done && dist < (REG.legs[st.leg] == "F" ? 60 : 18))
                {
                    if (REG.legs[st.leg] == "F" && JsMath.abs(st.f - 232) < 10) { st.done = true; st.fin = REG.t; REG.finishOrder.push(st); horn(.35, .1); }
                    else if (REG.legs[st.leg] != "F") st.leg++;
                }
                st.prog = (st.done ? 1e6 - st.fin : 0) + st.leg * 2000 - dist;
                ranks.push(st);
                /* megjelenítés */
                var p = REG.P(st.f, st.r); var dirW = REG.P(JsMath.cos(st.hd), JsMath.sin(st.hd));
                st.g.position.set(p.x, JsMath.sin(W.t * 1.7 + st.ph) * .05, p.z);
                st.g.rotation.y = JsMath.atan2(dirW.x, dirW.z);
                var S = st.g.userData.Get<JsObj>("S"); var yaw = st.g.rotation.y; var X = new THREE.Vector3(JsMath.cos(yaw), 0, -JsMath.sin(yaw));
                var windFrom = REG.F;   /* a szél a nyílt víz felől fúj */
                double side = windFrom.dot(X) > 0 ? -1 : 1;
                S["side"] = side;
                S["boom"] = clamp((twa - 28) * .78, 7, 82) * D2R * side;
                S["jib"] = clamp((twa - 28) * .55, 8, 52) * D2R;
                S["luff"] = clamp(1 - (twa - 18) / 18, 0, 1);
                S["spin"] = st.spin;
                var heel = clamp(JsMath.pow(JsMath.sin(clamp(twa, 0, 180) * D2R), 1.4) * (st.v / 3.4) * 20 * (1 - st.spin * .6), 0, 24) * D2R;
                S["heel"] = -side * heel; S["pitch"] = JsMath.sin(W.t * 1.3 + st.ph) * .025;
                st.g.userData.Get<Action<double>>("update")(dt);
                st.wk.push(p.x, p.z, JsMath.atan2(dirW.x, dirW.z), st.v, sdt, .04);
            });
            ranks.sort((a, b) => b.prog - a.prog); REG.rank = ranks;
            /* újrakezdés, ha mindenki beért */
            if (REG.finishOrder.Count == REG.boats.Count && !truthy(REG.restartAt)) REG.restartAt = REG.t + 40;
            if (truthy(REG.restartAt) && REG.t > REG.restartAt) regRestart();
            W.panelDirty = or_(W.panelDirty, 0) + dt;
        }

        public static void regRestart()
        {
            REG.t = -75; REG.horns = new Dictionary<int, int>(); REG.finishOrder = new List<RegBoat>(); REG.restartAt = null;
            REG.boats.forEach((st, i) => { st.leg = -1; st.done = false; st.f = 120 - (i % 4) * 18 - rand() * 20; st.r = -90 + i * 25; st.hd = (i % 2 != 0 ? 1 : -1) * 1.7; st.v = 2.2; st.spin = 0; });
        }

        public static string regStatus()
        {
            var t = REG.t;
            if (t < 0) return "Rajt " + str(JsMath.ceil(-t)) + " mp múlva";
            if (REG.finishOrder.Count == REG.boats.Count) return "Vége – új futam hamarosan";
            var lead = REG.rank != null && REG.rank.Count > 0 ? REG.rank[0] : null; var L = lead != null ? REG.legs[JsMath.max(0, lead.leg)] : "W";
            return (lead != null && lead.leg >= 2 ? "2. kör" : "1. kör") + " · " + (L == "W" ? "felvonal (cirkálás)" : L == "G" ? "hátszél (spinakker)" : "befutó felé");
        }

        public static void regPanel(PanelApi P)
        {
            P.title("Zephyr Kupa · Balaton", regStatus());
            var rk = REG.rank ?? REG.boats;
            rk.slice(0, 6).forEach((st, i) => P.row(i, $"{i + 1}. {st.b.str("num")}  {st.b.str("name")}", st.b.str("jib") == "#d61f26" ? "#d61f26" : st.b.str("hull"), st.done ? "célban" : ""));
            P.buttons(new List<object[]> {
                new object[] { "×1", (Action)(() => REG.speed = 1), REG.speed == 1 },
                new object[] { "×2", (Action)(() => REG.speed = 2), REG.speed == 2 },
                new object[] { "×4", (Action)(() => REG.speed = 4), REG.speed == 4 },
                new object[] { "Új futam", (Action)regRestart },
                new object[] { "‹ " + BACK_T(), (Action)(() => W.close()) } });
        }

        public static void regHud(HudApi H)
        {
            H.title("Regatta a napozóstégnél", regStatus());
            H.list((REG.rank ?? REG.boats).slice(0, 5).map((st, i) => $"{i + 1}. {st.b.str("num")} {st.b.str("name")}"));
            H.buttons(new List<object[]> {
                new object[] { "×1", (Action)(() => REG.speed = 1) },
                new object[] { "×2", (Action)(() => REG.speed = 2) },
                new object[] { "×4", (Action)(() => REG.speed = 4) },
                new object[] { "Új futam", (Action)regRestart } });
            H.hint("Fogd és húzd a képet a körbenézéshez · koppints egy hajóra a nevéért");
        }

        /// A fájl legfelső szintű végrehajtható utasításai (itt nincs ilyen – csak deklarációk).
        static void Load_04() { }

        // ------------------------------------------------------------------ típusok
        /// REG ({ waterY, g, F, R, P, marks, buoyW, pin, cb, boats, t, speed, legs, horns, finishOrder, restartAt, lights, rank }).
        public sealed class RegState
        {
            public double waterY;
            public THREE.Group g;
            public THREE.Vector3 F, R;
            public Func<double, double, THREE.Vector3> P;
            public Dictionary<string, double[]> marks;
            public THREE.Object3D buoyW, pin, cb;
            public List<RegBoat> boats;
            public double t;
            public double speed;
            public List<string> legs;
            public Dictionary<int, int> horns;
            public List<RegBoat> finishOrder;
            public double? restartAt;
            public object lights;
            public List<RegBoat> rank;
        }

        /// Egy regatta-hajó állapota (st).
        public sealed class RegBoat
        {
            public int i;
            public JsObj b;
            public THREE.Object3D g;
            public Wake wk;
            public THREE.Mesh hit;
            public double f, r, hd, v;
            public int leg, tack;
            public double spin, ph, fin;
            public bool done;
            public double pts;
            public THREE.Sprite label;
            public bool pin;
            public double prog;
        }
    }
}
