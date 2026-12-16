// FILE: Assets/BR2/Game/G_05b_vr_verseny_2.cs
// BALATON REGATTA 2.0 – 05b-vr-verseny.js, 2/4. darab (eredeti sorok: 513–1246).
// A VRR (VrRace), a hajó-állapotok közös őse (VrBoat), az ellenfél (VrBoat), a pálya (VrCourse, VrMarkDef, VrLine, VrGate, VrPt),
// a pilótafülke (VrCockpit …) és a W / AU / SAIL / RW / KEK típusai az 1. darabban, illetve a többi fájlban vannak deklarálva.
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;
using Math = Zephyr.BR2.Three.JsMath;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /// Ebben a darabban nincs fájlszintű végrehajtható utasítás (csak deklarációk).
        static void Load_05b_2() { }

        /* BR2: segédek a dinamikus JS-mezőkhöz (a mezőt név szerint éri el: C#-mező/tulajdonság, vagy a JsObj kulcsa) */
        static object _gv(object o, string k)
        {
            if (o == null) return null;
            if (o is JsObj j && j.has(k)) return j[k];
            var f = o.GetType().GetField(k); if (f != null) return f.GetValue(o);
            var p = o.GetType().GetProperty(k); return p != null ? p.GetValue(o) : null;
        }
        static double _gn(object o, string k) { return Js.num(_gv(o, k)); }
        static double[] _gd(object v)
        {
            if (v is double[] da) return da;
            if (v is IList<double> ld) { var r = new double[ld.Count]; ld.CopyTo(r, 0); return r; }
            if (v is float[] fa) { var r = new double[fa.Length]; for (int i = 0; i < fa.Length; i++) r[i] = fa[i]; return r; }
            if (v is System.Collections.IList lo) { var r = new double[lo.Count]; for (int i = 0; i < lo.Count; i++) r[i] = Js.num(lo[i]); return r; }
            return new double[] { 0, 0 };
        }
        static T _as<T>(object o, T def) { return o is T t ? t : def; }
        static void _jset(object o, string k, object v)
        {
            var t = o.GetType(); var f = t.GetField(k); var p = f == null ? t.GetProperty(k) : null; Type ft;
            if (f != null) ft = f.FieldType; else if (p != null && p.CanWrite && p.GetIndexParameters().Length == 0) ft = p.PropertyType; else { if (o is JsObj j) j[k] = v; return; }
            object cv;
            if (v == null) cv = ft.IsValueType && Nullable.GetUnderlyingType(ft) == null ? (ft == typeof(double) ? (object)0.0 /* 2026-12-16: JS-ben a null számként 0 – a NaN az ellenfelek irányát és sebességét elrontotta (NaN-hajók) */ : ft == typeof(bool) ? (object)false : Activator.CreateInstance(ft)) : null;   // BR2-TODO: JS null egy nem-nullázható double mezőben NaN
            else if (ft == typeof(bool) || ft == typeof(bool?)) cv = Js.truthy(v);
            else { var u = Nullable.GetUnderlyingType(ft) ?? ft; cv = u.IsInstanceOfType(v) ? v : (u.IsPrimitive ? Convert.ChangeType(v, u) : v); }
            if (f != null) f.SetValue(o, cv); else p.SetValue(o, cv);
        }

        /* ===== PÁLYAJELZÉSEK (2026. nov. 9., a tulajdonos kérésére: „a bója fölött legyen az iránymutató nyíl, sokkal jobban látsszon,
           honnan és mit kell megkerülni; a két bója közötti áthaladás egyértelmű jelzést kapjon; az utak legyenek nyilvánvalóan jelezve”)
           • KERÜLŐBÓJA: a bója fölött 7–9 m magasan 8 fénylő nyílhegy kering körbe az óramutatóval ELLENTÉTESEN (felülről nézve) – ez a
             bal kéz felőli kerülés iránya; fölötte nagy jelzőtábla rajzzal: a hajó alulról érkezik, a bója a BAL oldalán marad, a nyíl
             körbeívelve a következő szakasz felé fordul („KERÜLD MEG – bal kéz felől”).
           • KAPU (rajt- és célvonal két vége): két magas fényoszlop, közöttük a vízen sakktábla-mintás fénycsík, nagy nyilak a két bója
             KÖZÖTT átfelé, fölötte tábla: „HALADJ ÁT A KÉT BÓJA KÖZÖTT” – kerülő-nyíl itt nincs, így nem keverhető össze.
           • ÚTVONAL: a vízen arany nyílsor (cikcakkban, ha szél ellen cirkálni kell) a következő célig, lassan előre „folyik”. */
        public static void buildCourseMarks(THREE.Object3D env)
        {
            var gold = basic(new THREE.MatParams { color = "#ffd166", transparent = true, opacity = .95, depthWrite = false, blending = THREE.AdditiveBlending }); var M = new CourseMarks();
            /* keringő nyílhegyek a bója fölött */
            var head = new THREE.Shape(); head.moveTo(0, 1.6); head.lineTo(1.25, -1.0); head.lineTo(0, -.35); head.lineTo(-1.25, -1.0); head.closePath();
            var hg = new THREE.ExtrudeGeometry(head, new THREE.ExtrudeOptions { depth = .35, bevelEnabled = false }); hg.translate(0, 0, -.175); W.disposables.push(hg);
            M.orbit = new THREE.Group(); env.add(M.orbit); M.heads = new List<THREE.Mesh>();
            for (int i = 0; i < 8; i++) { var m = new THREE.Mesh(hg, gold); m.renderOrder = 7; M.orbit.add(m); M.heads.push(m); }
            {
                var pts = new List<THREE.Vector3>(); for (int k = 0; k <= 64; k++) { double a = k / 64.0 * TAU; pts.push(new THREE.Vector3(Math.cos(a) * 9, 0, Math.sin(a) * 9)); }
                var ring = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, .16, 6, true), basic(new THREE.MatParams { color = "#ffd166", transparent = true, opacity = .45, depthWrite = false, blending = THREE.AdditiveBlending }), M.orbit); ring.renderOrder = 6;
            }
            /* kerülési jelzőtábla (rajz) */
            M.signT = (THREE.CanvasTexture)canvasTex(512, 640, (gg, w, h) => { }); var sm = sprM(new THREE.MatParams { map = M.signT, transparent = true, depthWrite = false, depthTest = false });
            M.sign = new THREE.Sprite(sm); M.sign.renderOrder = 995; env.add(M.sign);
            /* kapu: két fényoszlop, sakktábla-csík, nyilak, tábla */
            var beamT = canvasTex(32, 256, (gg, w, h) => { var gr = gg.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, "rgba(120,255,170,.95)"); gr.addColorStop(1, "rgba(120,255,170,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, w, h); });
            M.gate = new THREE.Group(); env.add(M.gate);
            M.posts = JsArray.range(2).map<int, THREE.Mesh>((_) => { var m = mesh(new THREE.CylinderGeometry(1.6, 1.6, 50, 16, 1, true), basic(new THREE.MatParams { map = beamT, transparent = true, opacity = .75, depthWrite = false, side = THREE.DoubleSide, blending = THREE.AdditiveBlending }), M.gate); m.renderOrder = 5; return m; });
            var chk = canvasTex(256, 32, (gg, w, h) => { for (int i = 0; i < 16; i++) { gg.fillStyle = i % 2 != 0 ? "rgba(255,255,255,.95)" : "rgba(20,30,40,.85)"; gg.fillRect(i * 16, 0, 16, 16); gg.fillStyle = i % 2 != 0 ? "rgba(20,30,40,.85)" : "rgba(255,255,255,.95)"; gg.fillRect(i * 16, 16, 16, 16); } });
            M.strip = mesh(new THREE.PlaneGeometry(1, 3, 64, 1), basic(new THREE.MatParams { map = chk, transparent = true, opacity = .8, depthWrite = false }), M.gate); M.strip.rotation.x = -Math.PI / 2; M.strip.renderOrder = 4;
            var ag = new THREE.ShapeGeometry(new THREE.Shape(new List<THREE.Vector2> { new THREE.Vector2(0, 7), new THREE.Vector2(5, 1), new THREE.Vector2(2, 1), new THREE.Vector2(2, -6), new THREE.Vector2(-2, -6), new THREE.Vector2(-2, 1), new THREE.Vector2(-5, 1) })); W.disposables.push(ag);
            var gm = basic(new THREE.MatParams { color = "#7dffb0", transparent = true, opacity = .8, depthWrite = false, side = THREE.DoubleSide, blending = THREE.AdditiveBlending });
            M.garrows = JsArray.range(3).map<int, THREE.Mesh>((_) => { var m = new THREE.Mesh(ag, gm); m.rotation.x = -Math.PI / 2; m.renderOrder = 6; M.gate.add(m); return m; });
            M.gateL = labelSprite(new List<string> { "HALADJ ÁT", "a két bója KÖZÖTT" }, JsObj.of("size", 16.0, "fs", 70.0, "w", 900.0, "edge", "#7dffb0", "c0", "#7dffb0")); M.gate.add(M.gateL);
            /* útvonal: nyílsor a vízen (példányosítva) */
            var cg = new THREE.ShapeGeometry(new THREE.Shape(new List<THREE.Vector2> { new THREE.Vector2(0, 1.4), new THREE.Vector2(1.8, -.6), new THREE.Vector2(1.1, -.9), new THREE.Vector2(0, .2), new THREE.Vector2(-1.1, -.9), new THREE.Vector2(-1.8, -.6) })); cg.rotateX(-Math.PI / 2 + .6); cg.translate(0, .5, 0); W.disposables.push(cg);   /* kissé felállítva, hogy alacsony szögből is jól látsszon */
            M.chev = new THREE.InstancedMesh(cg, basic(new THREE.MatParams { color = "#ffd166", transparent = true, opacity = .85, depthWrite = false }), 90); M.chev.count = 0; M.chev.renderOrder = 4; M.chev.frustumCulled = false; env.add(M.chev);
            VRR.CM = JsObj.of("cm", M); M.signKey = "";
        }

        public static void drawRoundSign(CourseMarks M, double exitRel, double n, double dist)
        {
            /* felülnézeti rajz a hajó szemszögéből: a hajó alulról jön, a bója a bal oldalán marad, a nyíl a bója körül a következő szakasz felé fordul */
            string key = Js.str(n) + "|" + Js.str(Math.round(exitRel * 8)) + "|" + Js.str(Math.round(dist / 10)); if (key == M.signKey) return; M.signKey = key;
            var g = ((HtmlElement)M.signT.image).getContext("2d"); double w = 512, h = 640; g.clearRect(0, 0, w, h);
            g.fillStyle = "rgba(9,34,70,.9)"; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 40.0); g.fill(); g.lineWidth = 8; g.strokeStyle = "#ffd166"; g.stroke();
            g.fillStyle = "#ffd166"; g.font = "900 64px system-ui"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(Js.str(n) + ". BÓJA", w / 2, 62);
            g.fillStyle = "#fff"; g.font = "800 40px system-ui"; g.fillText("KERÜLD MEG", w / 2, 116);
            double bx = w / 2 - 40, by = 300, R0 = 90;
            g.strokeStyle = "rgba(127,211,255,.5)"; g.lineWidth = 3; g.setLineDash(10, 10); g.beginPath(); g.arc(bx, by, R0, 0, TAU); g.stroke(); g.setLineDash();
            /* útvonal: alulról fel, a bója JOBB oldalán (a bója balra marad), majd körbe az óramutatóval ellentétesen a kilépés irányáig */
            double ex = -Math.PI / 2 + exitRel;   /* kilépés iránya a rajzon (0 = egyenesen fel) */
            /* a vásznon az óramutatóval ELLENTÉTES (felülről nézve) körüljárás: a szög csökken; egy θ pontban a haladási irány θ − 90° */
            double te = ((ex + Math.PI / 2) % TAU + TAU) % TAU - TAU; if (te > -.2) te -= TAU * 0 + .0; if (te > -.2) te = -.2;
            g.strokeStyle = "#ffd166"; g.lineWidth = 22; g.lineCap = "round"; g.beginPath(); g.moveTo(bx + R0, h - 70); g.lineTo(bx + R0, by); g.arc(bx, by, R0, 0, te, true); g.stroke();
            double px = bx + Math.cos(te) * R0, py = by + Math.sin(te) * R0, dx = Math.cos(te - Math.PI / 2), dy = Math.sin(te - Math.PI / 2), L2 = 70, tx = px + dx * L2, ty = py + dy * L2;
            g.beginPath(); g.moveTo(px, py); g.lineTo(tx, ty); g.stroke();
            g.fillStyle = "#ffd166"; g.beginPath(); g.moveTo(tx + dx * 34, ty + dy * 34); g.lineTo(tx - dy * 30, ty + dx * 30); g.lineTo(tx + dy * 30, ty - dx * 30); g.closePath(); g.fill();
            /* bója és hajó */
            g.fillStyle = "#ff7a00"; g.beginPath(); g.arc(bx, by, 34, 0, TAU); g.fill(); g.lineWidth = 5; g.strokeStyle = "#fff"; g.stroke(); g.fillStyle = "#14161b"; g.font = "900 40px system-ui"; g.fillText(Js.str(n), bx, by + 2);
            g.fillStyle = "#ff4b3a"; g.beginPath(); g.moveTo(bx + R0, h - 120); g.lineTo(bx + R0 + 18, h - 76); g.lineTo(bx + R0 - 18, h - 76); g.closePath(); g.fill();
            g.fillStyle = "#fff"; g.font = "700 30px system-ui"; g.fillText("te", bx + R0 + 44, h - 92);
            g.fillStyle = "#ffd166"; g.font = "800 34px system-ui"; g.fillText("a bója BAL kéz felől", w / 2, h - 40 - 0); g.fillStyle = "#cfe9ff"; g.font = "700 30px system-ui"; g.fillText(Js.str(Math.round(dist)) + " m", w - 70, 170);
            M.signT.needsUpdate = true;
        }

        public static void courseTick(double dt, VrPt tgt, VrPt from, bool isGate, bool rounding)
        {
            var S = VRR; var C = S.C; var M = S.CM != null ? S.CM.Get<CourseMarks>("cm") : null; if (M == null) return;
            /* keringő nyilak + tábla a bója fölött */
            M.orbit.visible = rounding && S.fin == null; M.sign.visible = rounding && S.fin == null && !S.noSigns;
            if (rounding)
            {
                M.orbit.position.set(tgt.x, 8 + Math.sin(W.t * 1.4) * .4, tgt.z); M.orbit.rotation.y += dt * .9;   /* +y körüli pozitív forgás = felülről nézve az óramutatóval ellentétes */
                M.heads.forEach((m, i) => { double a = i / 8.0 * TAU; m.position.set(Math.cos(a) * 9, 0, -Math.sin(a) * 9); var tg = new THREE.Vector3(-Math.sin(a), 0, -Math.cos(a)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); m.scale.setScalar(1 + .15 * Math.sin(W.t * 4 + i)); });
                double d = Math.hypot(tgt.x - S.x, tgt.z - S.z), k = clamp(d * .13, 8, 55); M.sign.scale.set(k, k * 1.25, 1); M.sign.position.set(tgt.x, 18 + k * .75, tgt.z); M.orbit.scale.setScalar(clamp(d / 45, 1, 4.5)); M.orbit.position.y = 8 * clamp(d / 45, 1, 4.5);
                /* a következő szakasz iránya a hajóból nézve (a kilépő nyílhoz) */
                VrPt nxt = S.next + 1 < S.marks.Count ? new VrPt { x = S.marks[S.next + 1].x, z = S.marks[S.next + 1].z } : finMid();
                double app = Math.atan2(tgt.x - S.x, -(tgt.z - S.z)), ext = Math.atan2(nxt.x - tgt.x, -(nxt.z - tgt.z));
                drawRoundSign(M, wrapA(ext - app), S.next + 1, d);
            }
            /* kapu */
            M.gate.visible = isGate && S.fin == null; if (M.gateL != null) M.gateL.visible = isGate && S.fin == null && !S.noSigns;
            if (isGate)
            {
                var GL = S.st == "pre" || S.ocs != 0 ? C.line : finL(); var a = GL.a; var b = GL.b; double mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, L = Math.hypot(b.x - a.x, b.z - a.z);
                M.posts[0].position.set(a.x, 25, a.z); M.posts[1].position.set(b.x, 25, b.z); M.posts.forEach((m) => { m.material.opacity = .55 + .3 * Math.sin(W.t * 3); });
                M.strip.position.set(mx, .12, mz); M.strip.scale.set(L, 1, 1); M.strip.rotation.z = -Math.atan2(b.z - a.z, b.x - a.x);
                /* az áthaladás iránya: rajt előtt és befutáskor is a szél felől (u) … a befutó a szél felől szél alá (−u); rajtnál a vonal mögül előre (+u) */
                double dir = S.st == "pre" || S.ocs != 0 ? 1 : -1, yaw = Math.atan2(C.u[0] * dir, -C.u[1] * dir);
                M.garrows.forEach((m, i) => { double t = (i - 1) * L * .28; m.position.set(mx + C.c[0] * t - C.u[0] * dir * (6 - ((W.t * 6) % 12)), .2, mz + C.c[1] * t - C.u[1] * dir * (6 - ((W.t * 6) % 12))); m.rotation.set(-Math.PI / 2, 0, -yaw); });
                M.gateL.position.set(mx, 20 + Math.sin(W.t * 1.5) * .4, mz);
                M.gateL.userData.Get<Action<List<string>>>("set")(S.st == "pre" ? new List<string> { "RAJTVONAL", "a két bója KÖZÖTT haladj át – a rajtjelre" } : S.ocs != 0 ? new List<string> { "VISSZA", "a két bója között át, a vonal mögé" } : new List<string> { "CÉL", "haladj át a két bója KÖZÖTT" });
            }
            /* útvonal-nyilak a vízen: a szakasz ideális útja (cirkálásnál két csapás), a hajó előtti részen */
            var path = vrLegPath(from, tgt, S.wf); int n = 0;
            /* 2026-11-11: a vízre festett útvonal-nyilak NEM látszanak állandóan („ne sínen menjünk”): csak szakasz elején pár másodpercig, forduláskor,
               vagy ha a hajó 5 mp-nél tovább nagyon eltér a jó iránytól (bármelyik csapás ideális irányához mérve) */
            {
                var p1 = path.Count > 1 ? path[1] : null;
                if (p1 != null)
                {
                    double want = Math.atan2(p1.x - path[0].x, -(p1.z - path[0].z)), e1 = Math.abs(wrapA(want - S.b)), e2 = Math.abs(wrapA(2 * S.wf - want - S.b)), err = Math.min(e1, e2);
                    S.offT = err > .6 ? or_(S.offT, 0) + dt : 0; if (S.offT > 5) S.guideT = Math.max(or_(S.guideT, 0), W.t + 8);
                }
                if (Math.abs(or_(S.yr, 0)) > .2) S.guideT = Math.max(or_(S.guideT, 0), W.t + 6);
            }
            bool guide = W.t < or_(S.guideT, 0) && S.st == "race"; var Mx = new THREE.Matrix4(); var q = new THREE.Quaternion(); var Y = new THREE.Vector3(0, 1, 0); var sc = new THREE.Vector3(1, 1, 1); double off = (W.t * 5) % 14;
            for (int i = 0; guide && i < path.Count - 1 && n < 90; i++)
            {
                var A = path[i]; var B = path[i + 1]; double L = Math.hypot(B.x - A.x, B.z - A.z), yaw = Math.atan2(-(B.x - A.x), -(B.z - A.z));
                q.setFromAxisAngle(Y, yaw);
                for (double d = off; d < L - 4 && n < 90; d += 28)
                {
                    double x = A.x + (B.x - A.x) * d / L, z = A.z + (B.z - A.z) * d / L; double toMe = Math.hypot(x - S.x, z - S.z);
                    if (toMe < 14 || toMe > 600) continue; sc.setScalar(1.6 + Math.min(1.4, toMe / 120)); Mx.compose(new THREE.Vector3(x, .15, z), q, sc); M.chev.setMatrixAt(n++, Mx);
                }
            }
            M.chev.count = n; M.chev.instanceMatrix.needsUpdate = true; M.chev.visible = S.fin == null;
        }

        /* új futam: pálya, szél, kiinduló helyzet a rajtvonal mögött */
        /* ================= 2026-11-12 10:42 – JÁTÉKSZERKEZET (a tulajdonos kérése: legyen piacképes, önálló játék) =================
           • NEHÉZSÉG (Kezdő / Haladó / Versenyző): a fizika mindenkire ugyanaz marad (a tulajdonos 2026-11-09-i szabálya) – a különbség az ellenfelek KORMÁNYOSÁBAN van:
             kezdő szinten sokat hibáznak (elrontott forduló, széles bójakerülés, késői reakció), versenyző szinten alig; kezdő szinten a szél is szelídebb.
           • BAJNOKSÁG: 5 futam (az öt pályatípus), helyezési pontokkal (1. = 1 pont … 4. = 4, aki nem ér be: 5) – a legkevesebb pont nyer; az állás megmarad (localStorage).
           • OKTATÓ FUTAM (0. futam): ellenfelek nélkül, lépésenként tanít: kormányzás, holtszög, leejtés, forduló, bójakerülés, perdülés, befutó. */
        public static readonly Dictionary<string, VrDiffDef> VR_DIFF = new Dictionary<string, VrDiffDef> {
            { "kezdo", new VrDiffDef { n = "Kezdő", err = .32, wind = .82 } },
            { "halado", new VrDiffDef { n = "Haladó", err = .7, wind = 1 } },
            { "verseny", new VrDiffDef { n = "Versenyző", err = 1.5, wind = 1.08 } } };
        public static readonly Func<VrDiffDef> vrDiff = () => (VRR.diff != null && VR_DIFF.has(VRR.diff) ? VR_DIFF[VRR.diff] : null) ?? VR_DIFF["halado"];

        public static void vrDiffNext() { var k = JsObject.keys(VR_DIFF); VRR.diff = k[(k.indexOf(VRR.diff) + 1) % k.Count]; try { localStorage.setItem("zephyr-vr-nehezseg", VRR.diff); } catch (Exception) { } vrSetup(VRR.lvl); }
        public static VrChamp vrChampLoad() { try { var c = JSON.parse<VrChamp>(or_(localStorage.getItem("zephyr-vr-bajnoksag"), "null")); if (c != null && c.pts != null) return c; } catch (Exception) { } return new VrChamp { n = 0, pts = new JsObj(), won = 0 }; }
        public static void vrChampSave() { try { localStorage.setItem("zephyr-vr-bajnoksag", JSON.stringify(VRR.champ)); } catch (Exception) { } }
        public static List<object[]> vrChampTable() { var c = VRR.champ; var names = new List<string> { VRR.meName }.concat(VRR.riv.map((r) => r.o.name)); return names.map((n) => new object[] { n, or_(c.pts.num(n, 0), 0) }).sort((a, b) => (double)a[1] - (double)b[1]); }
        public static void vrChampNew() { VRR.champ = new VrChamp { n = 0, pts = new JsObj(), won = or_(VRR.champ.won, 0) }; vrChampSave(); vrSetup(1); }

        public static readonly List<string[]> VR_TUT = new List<string[]> {
            new[] { "1/7 · KORMÁNY", "Zárd ökölbe a kezed magad előtt – ezzel a kormány a kezedben van. Mozdítsd az öklöd egészen balra, aztán egészen jobbra." },
            new[] { "2/7 · HOLTSZÖG", "Kormányozz a SZÉL FELÉ (a kék nyíl felé a műszeren), amíg a vitorla lobogni kezd, és a hajó lelassul. Szél ellen nem megy a hajó!" },
            new[] { "3/7 · LEEJTÉS", "Most kormányozz EL a széltől, amíg a vitorla megtelik, és a sebesség 5 csomó fölé nő." },
            new[] { "4/7 · FORDULÓ", "Fordulj át a szélen: vidd át a hajó orrát a szélirányon a másik oldalra. A vitorla átvág – ez a forduló (cirkálás)." },
            new[] { "5/7 · BÓJAKERÜLÉS", "Cirkálj fel az 1. bójához, és kerüld meg úgy, hogy a bója a BAL kezed felől maradjon (a nyilak mutatják)." },
            new[] { "6/7 · HÁTSZÉL, PERDÜLÉS", "Hátszélben a spinakker magától felmegy. Vidd át a hajó FARÁT a szélen (perdülés): a bum átvág a másik oldalra." },
            new[] { "7/7 · BEFUTÓ", "Fuss be a két kapubója KÖZÖTT (a térképen kockás zászlók jelzik)." } };

        public static void vrTutTick(double dt)
        {
            var S = VRR; var T2 = S.tut; if (T2 == null || S.st != "race") return; double rel = wrapA(S.wf - S.b), sd = or_(Math.sign(rel), 1), twa = Math.abs(rel) * R2D; int st = T2.step;
            Action next = () => { T2.step++; T2.hold = 0; T2.sd0 = sd; T2.l = T2.r = false; horn(.25, .08); W.panelDirty = 1; };
            if (st == 0) { if (S.wa > WA_MAX * .6) T2.r = true; if (S.wa < -WA_MAX * .6) T2.l = true; if (T2.l && T2.r) next(); }
            else if (st == 1) { T2.hold = twa < 36 ? or_(T2.hold, 0) + dt : 0; if (T2.hold > 1.5) next(); }
            else if (st == 2) { if (twa > 42 && S.v / KN > 5) next(); }
            else if (st == 3) { if (T2.sd0 == null) T2.sd0 = sd; if (sd != T2.sd0 && twa > 30 && twa < 95) next(); if (twa > 120) T2.sd0 = sd; }
            else if (st == 4) { if (S.next >= 1) next(); }
            else if (st == 5) { if (T2.sd0 == null || twa < 110) T2.sd0 = sd; else if (sd != T2.sd0 && twa > 120) next(); if (S.fin != null) T2.step = 6; }
            if (T2.step < VR_TUT.Count && S.fin == null && S.msgT < 1.5 && !new RegExp("^⚠").test(or_(S.msg, ""))) { S.msg = VR_TUT[T2.step][0] + " – " + VR_TUT[T2.step][1]; S.msgT = 1.6; if (T2.shown != T2.step) { T2.shown = T2.step; W.panelDirty = 1; } }
        }

        public static void vrSetup(double lvl)
        {
            try { kekSkyReset(); kekPreSetup((int)lvl); } catch (Exception) { }   /* 2026-11-15: a Kékszalag naplementés ege / fényei előbb visszaállnak (05zc) – minden futam tiszta nappali állapotból indul */
            /* 22:48: új futamnál a szünet, a versenymenü és a visszajátszás lezárul; a kalibrálás megmarad */
            try { if (VRR.replay != null) vrReplay(false); VRR.paused = false; vrPauseBoard(false); if (VRR.raceMenu != null) { VRR.raceMenu.destroy(); VRR.raceMenu = null; } VRR.menuPaused = false; VRR.rec = null; } catch (Exception) { }
            if (!Js.truthy(VRR.diff)) { try { VRR.diff = or_(localStorage.getItem("zephyr-vr-nehezseg"), "halado"); } catch (Exception) { VRR.diff = "halado"; } } if (!VR_DIFF.has(VRR.diff)) VRR.diff = "halado";
            if (VRR.champ == null) VRR.champ = vrChampLoad();
            var C = VRR.C = vrCourse(lvl); VRR.lvl = lvl; if (lvl != 0) C.tws *= vrDiff().wind;
            VRR.wf = C.wf; VRR.tws = C.tws;
            while (VRR.markG.children.Count > 0) { var o = VRR.markG.children[0]; VRR.markG.remove(o); o.traverse((q) => { if (q.geometry != null) q.geometry.dispose(); }); }   /* 2026-11-16: a régi bóják hálói felszabadulnak (addig minden futam/újrakezdés után a videómemóriában maradtak) */
            /* 2026-11-15: valódi felfújható versenybóják (05z vrRaceBuoy) – szám körben háromszor, reklámcsík, lengő zászló, habgallér; a hullámokon ringanak */
            /* 2026-11-15: kapu = két bója („KAPU” felirattal); jobb kéz felőli jel = zöld zászló, zöld gyűrűs szám (05zb) */
            VRR.marks = C.marks.map((m, i) =>
            {
                bool last = i == C.marks.Count - 1 && C.marks.Count > 2;
                Func<double, double, string, JsObj, THREE.Object3D> mk = (px, pz, kind, opt) => { var b = vrRaceBuoy(kind, i + 1, 2.4, opt); b.scale.setScalar(1.5); b.position.set(px, 0, pz); VRR.markG.add(b); try { vrBake(b); } catch (Exception) { } vrBuoyWind(b, C.wf); return b; };
                if (m.gate != null) { var G = m.gate; var Ga = _gv(G, "a"); var Gb = _gv(G, "b"); return new VrPt { x = m.x, z = m.z, g = mk(_gn(Ga, "x"), _gn(Ga, "z"), "gate", null), g2 = mk(_gn(Gb, "x"), _gn(Gb, "z"), "gate", null), gate = G, nm = m.nm }; }
                return new VrPt { x = m.x, z = m.z, g = mk(m.x, m.z, last ? "last" : "mark", JsObj.of("stb", m.sd == -1)), sd = m.sd == -1 ? -1 : 1, nm = m.nm };
            });
            new List<THREE.Object3D> { VRR.pin, VRR.pin2 }.concat(VRR.fb ?? new List<THREE.Object3D>()).forEach((b) => vrBuoyWind(b, C.wf));
            /* rajtvonal: bal végén a rendezőhajó, jobb végén a narancs bója */
            VRR.cb.position.set(C.line.b.x, 0, C.line.b.z); VRR.cb.rotation.y = Math.atan2(C.u[0], C.u[1]);
            if (VRR.fb != null)
            {
                var F = C.fin; VRR.fb.forEach((b, i) => { b.visible = F != null; if (F != null) { var p = i != 0 ? F.b : F.a; b.position.set(p.x, 0, p.z); } }); VRR.finM.visible = F != null;
                if (F != null) { VRR.finM.position.set((F.a.x + F.b.x) / 2, .06, (F.a.z + F.b.z) / 2); VRR.finM.scale.set(Math.hypot(F.b.x - F.a.x, F.b.z - F.a.z), 1, 1); VRR.finM.rotation.z = -Math.atan2(F.b.z - F.a.z, F.b.x - F.a.x); }
            }
            VRR.pin.position.set(C.line.a.x, 0, C.line.a.z); if (VRR.pin2 != null) VRR.pin2.position.set(C.line.b.x - C.c[0] * 7, 0, C.line.b.z - C.c[1] * 7);
            /* nézőhajók: a vonal két végén kívül és a pálya szélén, a hajók útjából kiesve */
            (VRR.spect ?? new List<VrSpect>()).forEach((q, i) => { double side = i % 2 != 0 ? 1 : -1, along = 60 + i * 26, bk = -10 + i * 40; q.x = C.c[0] * side * along + C.u[0] * bk; q.z = C.c[1] * side * along + C.u[1] * bk; q.g.position.set(q.x, 0, q.z); q.g.rotation.y = rand() * TAU; });
            double mx = (C.line.a.x + C.line.b.x) / 2, mz = (C.line.a.z + C.line.b.z) / 2;
            VRR.lineM.position.set(mx, .05, mz); VRR.lineM.scale.set(Math.hypot(C.line.b.x - C.line.a.x, C.line.b.z - C.line.a.z), 1, 1); VRR.lineM.rotation.z = -Math.atan2(C.line.b.z - C.line.a.z, C.line.b.x - C.line.a.x);
            /* a hajók a vonal alatt (szél alatt) 70–110 m-re, halzon; 45 mp a rajtig */
            Func<double, double, VrPt> back = (d, s) => new VrPt { x = -C.u[0] * d + C.c[0] * s, z = -C.u[1] * d + C.c[1] * s };
            var ST = vrStartPlace(C); if (VRR.net != null) { object rn = vrNetSetup0(JsObj.of("me", ST.me, "riv", ST.riv)); if (rn is JsObj rj) { ST.me = _as(rj["me"], ST.me); ST.riv = _as(rj["riv"], ST.riv); } } var p0 = ST.me;
            VRR.wx = null; VRR.fox = 0; VRR.foz = 0; VRR.x = p0.x; VRR.z = p0.z; VRR.b = p0.b; VRR.v = p0.v; _jset(VRR, "limWarn", 0.0); _jset(VRR, "briefShown", false); _jset(VRR, "doneWT", 0.0); _jset(VRR, "del", 0.0); _jset(VRR, "wa", 0.0); _jset(VRR, "heel", 0.0); _jset(VRR, "lastSide", 0.0); _jset(VRR, "tackT", 0.0); VRR.next = 0;
            VRR.t = ((Func<double>)(() => { try { return localStorage.getItem("zephyr-rajt-valodi") == "1" ? -300 : -45; } catch (Exception) { return -45; } }))();
            VRR.t0 = ((Func<double>)(() => { try { return localStorage.getItem("zephyr-rajt-valodi") == "1" ? -300 : -45; } catch (Exception) { return -45; } }))();
            VRR.st = "pre"; VRR.horns = new JsObj(); _jset(VRR, "fin", null); VRR.started = false; VRR.ocs = 0; VRR.sp = null; VRR.msg = "Rajt 45 mp múlva – állj be a vonal mögé!"; VRR.msgT = 6; VRR.ocs = 0; VRR.res = new List<JsObj>(); VRR.pen = 0; VRR.penAcc = 0; VRR.penLast = 0; _jset(VRR, "foul", null); VRR.fouls = new List<VrFoul>(); _jset(VRR, "_tkg", false); _jset(VRR, "_sd0", null); _jset(VRR, "doneT", 0.0); _jset(VRR, "prevSide", null); _jset(VRR, "dnf", false); _jset(VRR, "_mi", -1.0); _jset(VRR, "nearMk", 0.0); _jset(VRR, "hailT", 0.0); _jset(VRR, "guideT", 0.0); _jset(VRR, "offT", 0.0);
            VRR.riv.forEach((r, i) =>
            {
                var p = ST.riv[i];   /* 2026-11-14: véletlen, tiszta rajthelyek (vrStartPlace) */
                r.x = p.x; r.z = p.z; r.b = p.b; r.v = p.v; r.next = 0; _jset(r, "tack", wrapA(p.b - C.wf) > 0 ? 1.0 : -1.0);
                foreach (var kv in new (string, object)[] { ("lane", null), ("holdDir", null), ("hold", 0.0), ("go", 0.0), ("spAv", null), ("lastTack", 0.0), ("fin", null), ("skill", 1.0), ("yr", 0.0), ("del", 0.0), ("spinOn", false), ("ph", rand() * 9), ("_mi", -1.0), ("errNext", 0.0), ("errGW", 0.0), ("penT", 0.0), ("pen", 0.0), ("spinA", null), ("penLast", 0.0), ("_tkg", false), ("_sd0", null), ("_rel", null), ("_ovT", 0.0), ("_ovBy", null), ("_mk", null), ("wide", 0.0), ("_dS", null), ("started", false), ("prevSide", null), ("_ls0", null) }) _jset(r, kv.Item1, kv.Item2);
            });
            if (VRR.podium != null) VRR.podium.visible = false; if (VRR.foulB != null) VRR.foulB.visible = false; vrFoulDom(false);
            VRR.res = new List<JsObj>(); VRR.riv.forEach((r) => { _jset(r, "fin", null); }); if (VRR.net != null) vrNetSetup(JsObj.of("me", ST.me, "riv", ST.riv));
            try { vrBriefClose(); } catch (Exception) { }
            vrLimitSet(C); vrLavGen(C); vrSpectPlace(C); try { msStart(W.root, 3); } catch (Exception) { }
            vrShoresSet(C, vrVenue((int)or_(lvl, 1))); try { stmLevels(C, vrVenue((int)or_(lvl, 1))); } catch (Exception e) { console.warn("vihar", e); }
            try { vrNightShore(); vrNightSet(vrIsNight(lvl), C); } catch (Exception e) { console.warn("éjszaka", e); }
            if (VRR.series == null) VRR.series = vrSeriesLoad();
            /* oktató futam: nincs visszaszámlálás és nincs ellenfél – a hajó a vonal alól indul, azonnal „versenyben” */
            VRR.setup = vrSetup;   /* (teszteléshez elérhető) */
            try { if (C.kek) kekSetupHook(C); else if (KEK.on) kekEnd(); } catch (Exception e) { console.warn("kékszalag", e); }   /* 2026-11-15 (05zc) */
            VRR.tut = lvl != 0 ? null : new VrTut { step = 0 }; VRR.riv.forEach((r) => { r.g.visible = lvl != 0; if (lvl == 0) { r.x += 9000; r.z += 9000; r.lbl.visible = false; } });
            if (lvl == 0) { VRR.t = 0; VRR.st = "race"; VRR.started = true; VRR.msg = "OKTATÓ FUTAM – lépésről lépésre megtanulod a hajót. Nincs ellenfél, nincs időnyomás."; VRR.msgT = 6; }
            try { vrCalBegin(); } catch (Exception e) { console.warn("bemérés", e); }   /* 2026-11-16 (tulajdonos): a bemérés EGYSZER van – a játék elején; a következő futamok / szakaszok átveszik (05zd) */
            W.panelDirty = 1;
        }

        /* --------------------------------------------------------------- kormány */
        public static readonly THREE.Vector3 _wv = new THREE.Vector3(), _wc = new THREE.Vector3();
        public static readonly THREE.Vector3 _tz = new THREE.Vector3(0, 0, 1);
        public static readonly THREE.Vector3 _ty = new THREE.Vector3(0, 1, 0);
        public static readonly THREE.Vector3 _wb = new THREE.Vector3();
        /* BR2: a JS TI.dir mezője (a VrTil osztályban nincs ilyen tag) – objektumonként tárolva */
        static readonly Dictionary<VrTil, THREE.Vector3> _tilDir = new Dictionary<VrTil, THREE.Vector3>();

        public static double wheelAngleOf(VrWheel w, THREE.Vector3 p)
        {   /* a kéz/sugár pontja a kerék síkjában: óramutató szerinti szög a kormányos szemszögéből */
            /* 2026-11-13 13:05: a szöget a SZOBÁBAN mérjük (függőleges + a hajó keresztiránya), nem a dőlő kerék saját rendszerében – különben a mozdulatlan kontroller mellett is elfordulna a kerék, ahogy a hajó megdől */
            var c = w.wheel.getWorldPosition(_wc); var me = VRR.boat.matrixWorld.elements; double al = or_(Math.hypot(me[0], me[2]), 1);
            return Math.atan2(-((p.x - c.x) * me[0] + (p.z - c.z) * me[2]) / al, p.y - c.y);   /* a kormányos felől nézve jobbra = a hajó helyi −x */
        }

        public static void vrGrab(VrWheel w, XrSource src, string key, bool ray)
        {
            if (VRR.tiller) { VRR.rgrab = null; return; }   /* 2026-11-12 09:39: botkormánynál a (láthatatlan) kerék sugaras fogása nem élhet – ez akadt össze a rúd fogásával átváltás után */
            if (src != null && src.hand) { VRR.rgrab = null; return; }   /* 2026-11-13 13:05: KÉZZEL a kereket csak az ökölvezérlés mozgathatja – a kerékre mutató kéz véletlen csippentése (zárt ökölnél a hüvelyk a mutatóujjhoz ér) ne forgathassa a kormányt; a kontroller ravasza továbbra is megfoghatja */
            THREE.Vector3 p = null;
            if (ray) { var pl = new THREE.Plane(); var n = new THREE.Vector3(0, 0, 1).transformDirection(w.wheel.matrixWorld); var c = w.wheel.getWorldPosition(new THREE.Vector3()); pl.setFromNormalAndCoplanarPoint(n, c); p = new THREE.Ray(src.o, src.d).intersectPlane(pl, new THREE.Vector3()); }
            else p = src.tip;
            if (p == null) return; VRR.rgrab = new VrRGrab { w = w, a = wheelAngleOf(w, p), key = key, ray = ray }; try { flap(.02); } catch (Exception) { }
        }

        public static void vrDrag(VrWheel w, XrSource src)
        {
            var G = VRR.rgrab; if (VRR.tiller) { VRR.rgrab = null; return; } if (G == null || !G.ray) return;
            var pl = new THREE.Plane(); var n = new THREE.Vector3(0, 0, 1).transformDirection(w.wheel.matrixWorld); var c = w.wheel.getWorldPosition(new THREE.Vector3()); pl.setFromNormalAndCoplanarPoint(n, c);
            var p = new THREE.Ray(src.o, src.d).intersectPlane(pl, new THREE.Vector3()); if (p == null) return;
            double a = wheelAngleOf(w, p); VRR.wa = clamp(VRR.wa + wrapA(a - G.a) * (WA_MAX / (Math.PI / 2)), -WA_MAX, WA_MAX); G.a = a;
        }

        /* ---- ZAVARTŰRŐ ÖKÖLKÖVETÉS (2026-11-13 13:05; a leírás a vrTick-ben). Minden érték méterben, a szoba vízszintes síkjában, a hajó keresztirányán mérve. ----
           REACH: ekkora oldalmozdulat a teljes kormánykitérés · MINC/BETA/DC: a sebességfüggő simítás (álló kéznél erős, mozgó kéznél alig késik) ·
           JUMP0 (+JUMPV·sebesség): ennél nagyobb „űr” a régi és az új hely között = követési ugrás · HOLD: eddig várunk, hogy visszaugrik-e · STALE: ennél hosszabb
           adatkimaradás után a kéz új helye a viszonyítás · TAKE: ekkora határozott, sima mozdulattal veszi át a kormányt a másik (nem vezető) ököl.
           GÉPI PRÓBA (a munkakörnyezetben, nem a repóban): a W.tick-et kézzel, 36/72/90 Hz-en hajtva, a T.xr.src-be kitalált kézadatot téve 33 eset – álló ököl dőlés és
           csapásváltás közben, zaj, tüske, ugrás, kimaradás, két ököl, pihenő / zajos másik kéz, elernyedő és nyíló kéz, menü-csippentés, lassú és gyors kormányzás –,
           plusz a valódi VR-útvonal az IWER WebXR-emulátorral (Quest 2, kézkövetés; ökölhöz T.xr.fakeJ). Ha itt bármit állítasz, ezeket újra le kell futtatni. */
        public static readonly FistCfg FIST = new FistCfg { REACH = .15, MINC = 1.4, BETA = 30, DC = 3, JUMP0 = .022, JUMPV = .07, HOLD = .3, STALE = .12, TAKE = .03 };
        public static readonly Func<double, double, double> fistA = (dt, fc) => 1 / (1 + 1 / (TAU * fc * dt));

        public static FistGrab fistNew(string h, double x, double ax, double az)
        {
            double t = W.t;
            return new FistGrab { fist = true, tiller = VRR.tiller, key = h, ray = false, s = 1, t0 = t, ax = ax, az = az, q = new List<double[]> { new[] { t, x } }, xr = x, xr1 = x, nz = 0, tc = t, tcp = t - 9, xm = x, xp = x, f = x, f2 = x, fv = 0, vd = 0, m = x, lk = 0, sl = 0, r0 = x, armed = 0, x0 = x, wa0 = VRR.wa, wl = null, st = 0, jH = 0, jRef = x, jStep = 0, pl = 0, hh = new List<double[]> { new[] { t, x, 0 } }, bad = 0, badT = -9, off = 0, fz = 0, g = 1, gp = 1, weak = 0, arm = .15, actT = -99 };
        }
        public static void fistShift(FistGrab G, double d) { G.xm += d; G.xp += d; G.f += d; G.f2 += d; G.m += d; G.r0 += d; G.x0 += d; G.hh.forEach((e) => { e[1] += d; }); }   /* a viszonyítási hely eltolása – a kormány állása NEM változik */
        public static double[] fistAgo(FistGrab G, double sec) { var hh = G.hh; double t = W.t; int k = hh.Count - 1; while (k > 0 && t - hh[k][0] < sec) k--; return hh[k]; }   /* a kéz (simított) helye ennyi másodperccel ezelőtt */

        public static void fistTrack(FistGrab G, double x, bool fresh, double dt)
        {
            double t = W.t; var F = FIST; G.bad *= Math.max(0, 1 - dt / 3);
            if (!fresh) { G.st += dt; return; }   /* nincs új adat a kézről: a kormány áll */
            if (G.st > F.STALE) { fistShift(G, x - G.xm); G.q.Clear(); G.fv = 0; G.jH = 0; G.bad++; G.badT = t; G.xr = G.xr1 = x; G.tc = t; }   /* a követés kimaradt és most visszajött: bárhol „kerül elő” a kéz, a kormány nem mozdul */
            G.st = 0;
            /* a kéz TÉNYLEGES (irányított) sebessége az utolsó tizedmásodpercben – a zaj ide-oda ugrál, ebben kiátlagolódik */
            double vd = 0; { var e = fistAgo(G, .1); if (t - e[0] > .03) vd = Math.abs(G.f - e[1]) / (t - e[0]); } G.vd = vd;
            /* 1) időablakos medián: a rövid tüskék el sem jutnak a kormányig (csak akkor lép, ha az ablak TÖBBSÉGE már az új helyen van).
                  Álló (zárt) kormánynál 100 ms az ablak (50 ms-nál rövidebb tüske hatástalan), mozgó kéznél 40 ms (alig késik). A sor (q) mindig 130 ms-ot őriz. */
            if (x != G.xr)
            {   /* új minta a kézkövetéstől */
                /* a követés ZAJA: a nyers minták „második különbsége” – sima mozgásnál (a szándékos apró korrekcióknál is) közel nulla, ugráló követésnél nagy */
                double dd = Math.abs(x - 2 * G.xr + G.xr1); G.nz += (Math.min(dd, .06) - G.nz) * Math.min(1, (t - G.tc) / .35); G.xr1 = G.xr;
                G.tcp = G.tc; G.tc = t; G.xr = x;
            }
            var q = G.q; q.push(new[] { t, x }); while (q.Count > 1 && t - q[0][0] > .13) q.shift();
            double win = G.lk != 0 ? .1 : vd > .1 ? .04 : .085; var v = new List<double>(); for (int i = q.Count - 1; i >= 0 && (t - q[i][0] <= win || v.Count < 1); i--) v.push(q[i][1]);
            v.sort((a, b) => a - b); int n = v.Count; double lo = v[(n - 1) >> 1], hi = v[n >> 1], med = Math.abs(lo - G.xm) <= Math.abs(hi - G.xm) ? lo : hi;
            /* 2) követési ugrás: a medián úgy lépett, hogy a régi és az új hely KÖZÖTT nincs minta (a valódi mozgás – a leggyorsabb is – képkockáról képkockára halad,
                  a „teleportálás” viszont egyetlen lépés). A küszöb a képkockaidővel (és a kézkövetés saját mintavételi idejével) arányos. */
            if (G.jH != 0)
            {   /* próbaidő: a kormány áll, amíg ki nem derül, mi történt */
                G.jH += dt; double d = med - G.jRef;
                if (Math.abs(d) < F.JUMP0 * .6) G.jH = 0;   /* visszaugrott → követési hiba volt, megyünk tovább */
                else if (G.jH < .16 && d * G.jStep > 0 && Math.abs(d) > Math.abs(G.jStep) * 1.6) G.jH = 0;   /* a mozgás folytatódik → valódi gyors rántás: követjük */
                else if (G.jH > F.HOLD) { fistShift(G, med - G.xm); G.jH = 0; }   /* tartósan máshol van → követési eltolódás: az új hely a viszonyítás, a kormány nem mozdul */
                else return;
            }
            else if (med != G.xm)
            {
                double a = Math.min(G.xm, med), b = Math.max(G.xm, med); var w = new List<double> { a, b }; for (int i = 0; i < q.Count; i++) { double y = q[i][1]; if (y > a && y < b) w.push(y); } w.sort((c, d) => c - d);
                double gap = 0; for (int i = 1; i < w.Count; i++) gap = Math.max(gap, w[i] - w[i - 1]);
                double dtr = G.tc - G.tcp < .06 ? Math.max(dt, Math.min(.05, G.tc - G.tcp)) : dt;
                if (gap > Math.max(F.JUMP0, 1.5 * dtr) + F.JUMPV * vd) { G.jH = dt; G.jRef = G.xm; G.jStep = med - G.xm; G.bad++; G.badT = t; return; }
            }
            G.xm = med;
            /* 3) sebességfüggő simítás („one-euro”): álló kéznél a zaj eltűnik, mozgó kéznél a késés néhány ezredmásodperc */
            double d2 = Math.max(dt, .004), dxr = (G.xm - G.xp) / d2; G.xp = G.xm;
            G.fv += (dxr - G.fv) * fistA(d2, F.DC);
            double f0 = G.f; G.f += (G.xm - G.f) * fistA(d2, F.MINC + F.BETA * Math.abs(G.fv));
            G.pl += Math.abs(G.f - f0);   /* a megtett út (a határozott, egyirányú mozdulat felismeréséhez: fistMoved) */
            /* 4) nyugalmi zár: ha a kéz negyed másodpercig áll, a kormány ZÁR (semmilyen maradék zaj nem mozdítja). Oldás: ha a kéz lassan, de tartósan elmozdul
                  (a lassú átlag 2,5 mm-rel odébb van), vagy gyorsan 5 mm-nél többet lép – ekkor a kormány azonnal a kéz valódi helyére áll, így nincs holtjáték és
                  nincs elveszett út (irányváltáskor sem). A zárást és az oldást a lassú átlag (f2) dönti el, ezért az erősebb követési zaj sem oldja ki. */
            G.f2 += (G.f - G.f2) * fistA(d2, 1);
            if (G.lk != 0) { if (Math.abs(G.f2 - G.m) > .0025 || Math.abs(G.f - G.m) > .005) { G.lk = 0; G.sl = 0; G.r0 = G.f2; } }
            if (G.lk == 0) { G.m = G.f; if (Math.abs(G.f2 - G.r0) > .001) { G.r0 = G.f2; G.sl = 0; } else if ((G.sl += dt) > .25) { G.lk = 1; G.m = G.f2; } }
            var hh = G.hh; hh.push(new[] { t, G.f, G.pl }); while (hh.Count > 2 && t - hh[0][0] > .5) hh.shift();
        }

        /* határozott (sima, egyirányú, már legalább egy tizedmásodperce tartó) mozdulatot tett-e a kéz az utolsó fél másodpercben? */
        public static bool fistMoved(FistGrab G, double min) { var e = G.hh[0]; double net = Math.abs(G.f - e[1]); return net >= min && net >= .75 * (G.pl - e[2]) && Math.abs(fistAgo(G, .12)[1] - e[1]) >= .4 * min; }
        /* „ugrál-e” (zajos-e) a kéz követése? – az ilyen kéz nem veheti át a kormányt, és ha van mellette tisztán követett ököl, nem is tarthatja meg */
        public static bool fistRough(FistGrab G) { return G.nz > .01; }
        /* átveheti-e a kormányt a másik (O) ököl a vezetőtől (M)? – minden váltás ugrás nélküli (az új kéz mostani helye = a kormány mostani állása) */
        public static bool fistTakeover(FistGrab O, FistGrab M)
        {
            double t = W.t; if (O.st > 0 || O.jH != 0 || t - O.t0 < O.arm) return false;   /* a másik kéz adata most nem megbízható, vagy épp csak bezárult */
            if (M.st > .3) return true;   /* 1) a vezető kéz eltűnt a kamerák elől → a másik viszi tovább */
            if (fistRough(O) || t - O.badT < .8) return false;   /* ugráló, zajos kéz nem veheti át */
            bool mMove = fistMoved(M, .012); double qO = Math.min(O.g, .8), qM = Math.min(M.g, .8);   /* szorosság: 0,8 fölött már egyformán „szoros ököl” */
            if (t - O.t0 < 1.5 && qO >= qM + .25) return true;   /* 2) most zárult, a vezetőnél jóval SZOROSABB ököl: ez a valódi fogás (a lazán tartott, pihenő kéz nem tarthatja meg a kormányt mellette) */
            if (qO < qM - .25) return false;   /* a vezetőnél jóval lazábban tartott kéz semmilyen mozdulattal nem veheti át */
            if (O.bad < .5 && (M.bad >= 2 || fistRough(M)) && t - M.t0 > .6) return true;   /* 3) a vezető kéz követése akadozik / zajos, a másiké tiszta */
            return !mMove && fistMoved(O, t - M.actT < 10 ? FIST.TAKE * 2 : FIST.TAKE);   /* 4) a másik kéz határozottan elmozdult, a vezető közben áll (ha a vezető az imént még kormányzott: kétszer akkora mozdulat kell) */
        }

        public static void wheelRelease(string h)
        {
            var S = VRR; var G = S.grabs != null ? S.grabs.get(h) : null; if (G == null) return; S.grabs.delete(h);
            bool other = S.grabs.Count > 0;
            /* lendületből elengedve (és ha a másik kéz sem fogja) a kerék tovább pörög */
            if (false && !other && G.hist != null && G.hist.Count >= 2) { var a0 = G.hist[0]; var a1 = G.hist[G.hist.Count - 1]; double dtt = Math.max(.02, a1[0] - a0[0]); S.wv = clamp((a1[1] - a0[1]) / dtt, -18, 18); if (Math.abs(S.wv) < 1.2) S.wv = 0; }
            S.lastRel = JsObj.of("n", (double)(G.hist != null ? G.hist.Count : -1), "wv", S.wv);
            S.grab = S.grabs.get("right") ?? S.grabs.get("left"); vrGripHand(null, h, 0);
        }
        public static void vrRelease() { JsObject.keys(VRR.grabs ?? new Dictionary<string, FistGrab>()).forEach(wheelRelease); }

        /* a kerékre markoló kéz (bőrszín, mint a követett kéz): tenyér, négy ujj a peremet körülfogva, hüvelykujj, csukló */
        public static void vrGripHand(VrWheel w, string key, double b)
        {
            var S = VRR; S.gh = S.gh ?? new Dictionary<string, THREE.Group>();
            var H = S.gh.get(key);
            if (H == null)
            {
                H = new THREE.Group(); var skin = std(new THREE.MatParams { color = "#e9cdb4", roughness = .62 }); var nail = std(new THREE.MatParams { color = "#f3dfd2", roughness = .4 }); var sleeve = std(new THREE.MatParams { color = "#1b2a3c", roughness = .8 });
                double mir = key == "left" ? -1 : 1;
                var palm = mesh(new THREE.SphereGeometry(1, 16, 12), skin, H); palm.scale.set(.047, .054, .02); palm.position.set(0, -.014, -.048); palm.rotation.x = -.25;
                new List<double> { -.033, -.011, .011, .033 }.forEach((x, i) =>
                {
                    double L = new[] { .95, 1, .97, .85 }[i];
                    var fin = mesh(new THREE.TorusGeometry(.043 * L, .0105, 6, 12, Math.PI * 1.15), skin, H); fin.rotation.set(0, Math.PI / 2, 0); fin.rotation.order = "YXZ"; fin.rotation.x = -Math.PI * .62; fin.position.set(x * mir, .004, -.006);
                    var tip = mesh(new THREE.SphereGeometry(.0108, 8, 6), nail, fin); tip.position.set(Math.cos(Math.PI * 1.15) * .043 * L, Math.sin(Math.PI * 1.15) * .043 * L, 0);
                });
                var th = mesh(new THREE.CapsuleGeometry(.012, .045, 4, 8), skin, H); th.rotation.z = Math.PI / 2 * .8 * mir; th.position.set(-.045 * mir, -.03, -.035);
                var wr = mesh(new THREE.CylinderGeometry(.026, .03, .09, 12), skin, H); wr.rotation.x = Math.PI / 2 - .5; wr.position.set(0, -.045, -.105);
                var cuff = mesh(new THREE.CylinderGeometry(.034, .036, .05, 14), sleeve, H); cuff.rotation.x = Math.PI / 2 - .5; cuff.position.set(0, -.07, -.155);
                H.scale.setScalar(1.05); S.gh[key] = H;
            }
            /* a valódi (követett) kéz eltűnik, amíg a markoló kéz a keréken van */
            // BR2-TODO: document.querySelectorAll("[hand-tracking-controls]") – az A-Frame kézmodell-entitásai (el.components["hand-tracking-controls"].data.hand === key → el.object3D.visible = !w) itt nem érhetők el; a Unity-oldali kézmodell elrejtése a rétegben kell.
            try { } catch (Exception) { }
            if (w == null) { if (H.parent != null) H.parent.remove(H); return; }
            w.spin.add(H); H.position.set(-Math.sin(b) * w.WR, Math.cos(b) * w.WR, 0); H.rotation.set(0, 0, b);
        }

        public static readonly double WA_MAX = .9 * Math.PI;   /* ±162° a végállásig – érzékenyebb áttétel (a lapát max. ~31°) */
        /* oldalerő-tényező a látszólagos szélszög szerint (0–1): kileng (≤18°) → 0, éles szél 30–55° → 1, félszél 90° → 0,8, bővszél 130° → 0,3, hátszél → ~0,08 */
        public static double heelCs(double awa) { if (awa < 18) return 0; if (awa < 30) return (awa - 18) / 12; if (awa < 55) return 1; if (awa < 90) return 1 - (awa - 55) / 35 * .2; if (awa < 130) return .8 - (awa - 90) / 40 * .5; return Math.max(.06, .3 - (awa - 130) / 50 * .24); }
        public const double HEEL_KR = 205;   /* felállító nyomaték (normált) – kb. 18° dőlés cirkálásban ~22 csomós látszólagos szélben */
        public static double heelEq(double awa, double aws) { double F = aws * aws * heelCs(awa); double th = .2; for (int i = 0; i < 4; i++) th = Math.asin(clamp(F * Math.pow(Math.cos(th), 1.3) / HEEL_KR, 0, .9)); return th; }
        public static readonly Func<double, double, double> vrWave = (x, z) => rwHeight(x, z);   /* a látható (gyorsított) vízmintával egyező hullámmagasság */
        /* a hajó vízellenállása (N) a valódi sebesség (m/s) függvényében – a vitorlásjacht-tervezés szokásos módszere szerint:
           • súrlódási ellenállás: R_f = ½·ρ·S·C_f·(1+k)·v², ahol C_f az ITTC-1957 képlet: 0,075 / (log10(Re) − 2)², Re = v·(0,7·L_vízvonal)/ν
             (így számol a delfti jachttest-sorozat is);
           • maradék (hullámkeltő) ellenállás: a vízkiszorítás súlyának hányada a Froude-szám (Fn = v/√(g·L)) függvényében – a delfti sorozat (DSYHS)
             könnyű/közepes vízkiszorítású testeire jellemző, KÖZELÍTŐ görbe (nem ennek a hajónak a mért adata).
           Adatok: tömeg 2300 kg (a tulajdonos adata), hozzáadott (együtt mozgó víz) tömeg +8%, vízvonalhossz 8,0 m (Raptor 27), nedvesített felület ~14 m² (test + tőkesúly + kormány,
           becslés: 2,7·√(V·L) + függelékek), édesvíz 15 °C (ρ = 1000 kg/m³, ν = 1,14·10⁻⁶ m²/s), alaktényező 1,10. */
        /* 2026-11-12 01:00 – a tulajdonos hajója RAPTOR 27; gyári/hirdetési adatok (jachtserwis.pl gyártói táblázat, sailor.pl, yachtall.com):
           teljes hossz 8,23 m, VÍZVONALHOSSZ 8,00 m, vízvonal-szélesség 2,20 m, merülés 0,35–1,50 m (forgó uszony), vitorlafelület 32 m² (nagyvitorla ~20, fock 12),
           ballaszt 650–800 kg. Tömeg: a tulajdonos adata 2300 kg (a hirdetésekben 2500 kg). Nedvesített felület: 2,7·√(2,3·8,0) ≈ 11,6 m² + uszony és kormány ≈ 14 m² (becslés). */
        public static readonly VrHydDef VR_HYD = new VrHydDef { m = 2300, add = 1.08, Lwl = 8.0, Sw = 14, rho = 1000, nu = 1.14e-6, k1 = 1.1, rr = new List<double[]> { new[] { .1, 0 }, new[] { .15, .0002 }, new[] { .2, .0006 }, new[] { .25, .0018 }, new[] { .3, .0042 }, new[] { .35, .0095 }, new[] { .4, .021 }, new[] { .45, .042 }, new[] { .5, .066 }, new[] { .55, .086 }, new[] { .6, .1 }, new[] { .8, .13 } } };
        public static double vrHydR(double v)
        {
            v = Math.abs(v); if (v < .02) return 0; var H = VR_HYD; double Re = v * .7 * H.Lwl / H.nu, cf = .075 / Math.pow(Math.log10(Re) - 2, 2), Rf = .5 * H.rho * H.Sw * cf * H.k1 * v * v, Fn = v / Math.sqrt(9.81 * H.Lwl); var T = H.rr;
            double r = T[T.Count - 1][1]; if (Fn <= T[0][0]) r = 0; else for (int i = 1; i < T.Count; i++) if (Fn <= T[i][0]) { r = lerp(T[i - 1][1], T[i][1], (Fn - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); break; }
            return Rf + r * H.m * 9.81;
        }
        public const double VR_SPD = 1.95;   /* sebesség-szorzó: a 15 m-es versenyjacht 9–16 csomóval száguld (élmény), a pályák rövidebbek lesznek */   /* ütközéstől ütközésig ~2,5 fordulat (mint egy nagy jachton) */
        /* --------------------------------------------------------------- képkocka */
        /* ================= SZABÁLYOK (2026-11-11, a tulajdonos kritikája után) =================
           BÓJAKERÜLÉS: a bója akkor számít megkerültnek, ha a hajó – a bóját BAL kéz felől hagyva (felülről nézve az óramutatóval ellentétesen haladva) – átlépi a bójából
           a forduló KÜLSŐ oldala felé húzott félegyenest (legfeljebb 45 m-re a bójától). Nem elég a közelében elhaladni; a rossz irányú átlépés hibát jelez. Ugyanez a szabály
           érvényes a játékosra és a gépi hajókra.  ÚTJOG: ellentétes csapáson a szelet JOBBRÓL kapó hajónak van útjoga (bumja a bal oldalon), azonos csapáson a szél felőli tér ki.
           A kitérésre kötelezett gépi hajó kitér; ha a játékos a kötelezett, az útjogos hajó rákiált („Starboard!”); ütközésnél a vétkes kap büntetést. A gépi hajók is hibáznak. */
        /* ---- a kerülési „útvonal-kártya” (ld. a felépítésnél): a pálya geometriájából számolt út, a jel körül, a jelhez rögzítve */
        public static void vrRIconBuild(int i)
        {
            var S = VRR; var I = S.rIcon; var C = S.C; var m = i < S.marks.Count ? S.marks[i] : null; if (I == null || m == null) return; var lm = new VrPt { x = (C.line.a.x + C.line.b.x) / 2, z = (C.line.a.z + C.line.b.z) / 2 };
            var p = i != 0 ? new VrPt { x = S.marks[i - 1].x, z = S.marks[i - 1].z } : lm; var n = i + 1 < S.marks.Count ? new VrPt { x = S.marks[i + 1].x, z = S.marks[i + 1].z } : finMid();
            double ix = m.x - p.x, iz = m.z - p.z, il = or_(Math.hypot(ix, iz), 1), ox = n.x - m.x, oz = n.z - m.z, ol = or_(Math.hypot(ox, oz), 1); ix /= il; iz /= il; ox /= ol; oz /= ol;
            double cs = vrCs(), R = 12 * cs; var pts = new List<double[]>(); string col;
            if (m.gate != null) { var G = m.gate; var d = _gd(_gv(G, "dir")); double L2 = Math.max(9, or_(_gn(G, "w"), 20) * .45) * cs; for (int k = 0; k <= 16; k++) { double u = -L2 + 2 * L2 * k / 16; pts.push(new[] { d[0] * u, d[1] * u }); } col = "#e8c95a"; }
            else
            {
                double k = m.sd == -1 ? -1 : 1; var rI = new[] { -iz * k, ix * k }; var rO = new[] { -oz * k, ox * k }; double thA = Math.atan2(rI[1], rI[0]), thE = Math.atan2(rO[1], rO[0]), sg = -k; double D = ((sg * (thE - thA)) % TAU + TAU) % TAU; if (D > TAU - .25) D = 0;
                double pre = .9 * R, post = 1.1 * R; for (int q = 0; q <= 3; q++) { double u = -pre + pre * q / 3; pts.push(new[] { rI[0] * R + ix * u, rI[1] * R + iz * u }); }
                double na = Math.max(3, Math.round(D / .08)); for (int q = 1; q <= na; q++) { double th = thA + sg * D * q / na; pts.push(new[] { Math.cos(th) * R, Math.sin(th) * R }); }
                for (int q = 1; q <= 4; q++) { double u = post * q / 4; pts.push(new[] { rO[0] * R + ox * u, rO[1] * R + oz * u }); }
                col = k == 1 ? "#e2483c" : "#2fbf6a";
            }
            var P = new List<double>(); var acc = new List<double> { 0 }; pts.forEach((q, j) => { P.push(m.x + q[0], m.z + q[1]); if (j != 0) acc.push(acc[j - 1] + Math.hypot(q[0] - pts[j - 1][0], q[1] - pts[j - 1][1])); });
            I["path"] = new RIconPath { P = P, acc = acc, len = or_(acc[acc.Count - 1], 1) }; I.Get<THREE.Material>("mC").color.set(col); double sc = cs; I.Get<THREE.Object3D>("ar").scale.setScalar(sc); I["m"] = m;
        }

        /* a nyíl a festett pálya mentén fut (állandó, nyugodt tempóval), a végén elhalványul és az elején újra feltűnik; a hullámokon fekszik */
        public static void vrRIconTick(bool gateNow, double dl)
        {
            var S = VRR; var I = S.rIcon; if (I == null) return; int i = S.next; var m = i < S.marks.Count ? S.marks[i] : null; bool on = m != null && !gateNow && S.fin == null && dl < 260; I.Get<THREE.Object3D>("g").visible = on; if (!on) return;
            string key = Js.str(i) + "|" + Js.str(S.marks.Count) + "|" + Js.str(S.C != null ? S.C.name : null) + "|" + m.x.toFixed(1) + "|" + Js.str(vrCs()); if (I.str("key") != key) { I["key"] = key; vrRIconBuild(i); }
            var Pt = I.Get<RIconPath>("path"); if (Pt == null) return; double spd = 7.5 * vrCs(), gap = .5 * spd, ph = (W.t * spd) % (Pt.len + gap), s = Math.min(ph, Pt.len); var A = Pt.acc;
            int j = 1; while (j < A.Count - 1 && A[j] < s) j++; double f = clamp((s - A[j - 1]) / or_(A[j] - A[j - 1], 1), 0, 1); var P = Pt.P; double x0 = P[(j - 1) * 2], z0 = P[(j - 1) * 2 + 1], x1 = P[j * 2], z1 = P[j * 2 + 1];
            double x = x0 + (x1 - x0) * f, z = z0 + (z1 - z0) * f; double y = .1; try { y = vrWave(x, z) + .1; } catch (Exception) { }
            var Iar = I.Get<THREE.Object3D>("ar"); Iar.position.set(x, y, z); Iar.rotation.y = Math.atan2(x1 - x0, z1 - z0);
            double u = s / Pt.len, edge = ph > Pt.len ? 0 : clamp(Math.min(u / .12, (1 - u) / .14), 0, 1), far = clamp((260 - dl) / 80, 0, 1), nt = vrIsNight(S.lvl) ? 1 : 0, o = edge * far;
            I.Get<THREE.Material>("mW").opacity = o * (nt != 0 ? .75 : .92); I.Get<THREE.Material>("mC").opacity = o * .95;
        }

        public static double[] vrMarkO(int i)
        {
            var S = VRR; var C = S.C; var lm = new VrPt { x = (C.line.a.x + C.line.b.x) / 2, z = (C.line.a.z + C.line.b.z) / 2 }; var m = S.marks[i]; var p = i != 0 ? new VrPt { x = S.marks[i - 1].x, z = S.marks[i - 1].z } : lm; var n = i + 1 < S.marks.Count ? new VrPt { x = S.marks[i + 1].x, z = S.marks[i + 1].z } : finMid();
            double ix = m.x - p.x, iz = m.z - p.z, il = or_(Math.hypot(ix, iz), 1), ox = n.x - m.x, oz = n.z - m.z, ol = or_(Math.hypot(ox, oz), 1); ix /= il; iz /= il; ox /= ol; oz /= ol;
            double x = ix - ox, z = iz - oz, l = Math.hypot(x, z); if (l < .35) { double k = m.sd == -1 ? -1 : 1; x = -iz * k; z = ix * k; l = 1; } return new[] { x / l, z / l };
        }
        public static int vrRoundCheck(VrBoat o, int i)
        {
            var m = VRR.marks[i]; if (m.gate != null) return vrGateCheck(o, i, m);   /* 2026-11-15: kapu (05zb) */
            var O = vrMarkO(i); double rx = o.x - m.x, rz = o.z - m.z, k = m.sd == -1 ? -1 : 1, sd = (O[0] * rz - O[1] * rx) * k, d = O[0] * rx + O[1] * rz;   /* jobb kéz felőli jelnél a kerülés iránya fordított */
            if (o._mi == null || Js.num(o._mi) != i) { o._mi = (double)i; o._ms = sd; return 0; }
            double prev = Js.num(o._ms); o._ms = sd; if (d > 1.5 && d < 45 * Math.max(.6, vrCs())) { if (prev > 0 && sd <= 0) return 1; if (prev < 0 && sd >= 0) return -1; } return 0;
        }
        public static readonly Func<double, bool> vrStb = (b) => wrapA(VRR.wf - b) > 0;   /* a szél jobbról jön (a szél felőli irány a hajó orrától jobbra esik) */
        /* ================= 2026-11-12 13:44 – A VITORLÁZÁS VERSENYSZABÁLYAI, 2. rész (tulajdonos: „a teljes szabályrendszert építsd be; a megsértett szabályt pontosan,
           személyre szabva írd ki a kijelzőre – oktatási célra: XY hajó ezzel a hajóval ütközött, ő a hibás, és az oda vonatkozó passzus”) =================
           Sorrend (ahogy a szabálykönyv A szakasza alkalmazandó): 21. (büntetést végző / rajthiba után visszatérő hajó kitér) → 13. (forduló közben) → 10. (ellentétes csapás)
           → 12. (azonos csapás, fedés nélkül: a tisztán hátul lévő tér ki) → 11. (azonos csapás, fedésben: a szél felőli tér ki), kivéve 15. (aki épp útjogot szerzett,
           kezdetben helyet ad). A 14. szabály (érintkezés elkerülése) mindig érvényes. NINCS beépítve: 16. (irányváltoztatás), 17. (ésszerű menetirány), 18–20. (jeleknél,
           akadályoknál adandó hely) – ezek helyzetfüggő mérlegelést kívánnak. A szövegek a szabályok tartalmát adják vissza magyarul. */
        public static readonly Dictionary<int, string[]> VR_RRS = new Dictionary<int, string[]> {
            { 10, new[] { "10. szabály – Ellentétes csapáson", "Amikor a hajók ellentétes csapáson vannak, a bal csapáson lévő hajónak ki kell térnie a jobb csapáson lévő hajó elől." } },
            { 11, new[] { "11. szabály – Azonos csapáson, fedésben", "Amikor a hajók azonos csapáson és fedésben vannak, a szél felőli hajónak ki kell térnie a szél alatti hajó elől." } },
            { 12, new[] { "12. szabály – Azonos csapáson, fedés nélkül", "Amikor a hajók azonos csapáson vannak, és nincsenek fedésben, a tisztán hátul lévő hajónak ki kell térnie a tisztán elöl lévő hajó elől." } },
            { 13, new[] { "13. szabály – Forduló közben", "Miután egy hajó túljutott a szélben álláson, ki kell térnie a többi hajó elől mindaddig, amíg élesen szélnek nem vitorlázik." } },
            { 15, new[] { "15. szabály – Útjog megszerzése", "Amikor egy hajó útjogot szerez, kezdetben helyet kell adnia a másik hajónak a kitérésre." } },
            { 18, new[] { "18. szabály – Hely a jelnél", "Ha a hajók fedésben érik el a zónát (három hajóhossz a jeltől), a külső hajónak helyet kell adnia a belső hajónak a jel megkerüléséhez. Ha nincsenek fedésben, a tisztán hátul lévő hajónak kell helyet adnia a tisztán elöl lévőnek." } },
            { 21, new[] { "21. szabály – Rajthiba; büntetés végrehajtása", "A büntetőfordulót végző, illetve a korai rajt után a rajtvonal mögé visszatérő hajónak ki kell térnie a szabályosan vitorlázó hajók elől." } } };
        public const string VR_R14 = "14. szabály: az érintkezést minden hajónak el kell kerülnie, ha ez ésszerűen lehetséges.";
        public static readonly Func<VrBoat, string> vrNm = (o) => (o == VRR ? VRR.meName : ((VrBoat)o).o.name);
        public static readonly Func<VrBoat, double> vrTwa = (o) => Math.abs(wrapA(VRR.wf - o.b));
        public static void vrTackState(VrBoat o) { bool sd = vrStb(o.b); double tw = vrTwa(o); if (o._sd0 != null && sd != o._sd0 && tw < 1.2) o._tkg = true; if (tw > .66) o._tkg = false; o._sd0 = sd; }   /* 13. szabály: szélben állástól az éles menetig */
        public static bool vrAstern(VrBoat a, VrBoat b) { var fa = vfwd(a.b); var fb = vfwd(b.b); double HL = VRR.cls != null ? VRR.cls.half * 1.25 : 7.5; return ((a.x + fa[0] * HL) - (b.x - fb[0] * HL)) * fb[0] + ((a.z + fa[1] * HL) - (b.z - fb[1] * HL)) * fb[1] < 0; }   /* „a” tisztán hátul van „b” mögött */
        /* a két hajótest távolsága: a hajó egy 12 m-es szakasz (far → orr) 2,3 m-es sugárral – így az orr–far érintés és az oldalsó súrlódás is valós helyen történik
           (korábban a hajók 7,5 m-es körként ütköztek, ami egy 15 m-es hajónál a hajótest közepe volt) */
        public static VrHullGapRes vrHullGap(VrBoat a, VrBoat b)
        {
            double HS = VRR.cls != null ? VRR.cls.half : 6; var fa = vfwd(a.b); var fb = vfwd(b.b); double p1x = a.x - fa[0] * HS, p1z = a.z - fa[1] * HS, q1x = b.x - fb[0] * HS, q1z = b.z - fb[1] * HS;
            double d1x = fa[0] * 2 * HS, d1z = fa[1] * 2 * HS, d2x = fb[0] * 2 * HS, d2z = fb[1] * 2 * HS, rx = p1x - q1x, rz = p1z - q1z;
            double A = d1x * d1x + d1z * d1z, E = d2x * d2x + d2z * d2z, F = d2x * rx + d2z * rz, Cc = d1x * rx + d1z * rz, Bb = d1x * d2x + d1z * d2z, den = A * E - Bb * Bb;
            double sA = den > 1e-6 ? clamp((Bb * F - Cc * E) / den, 0, 1) : .5, tB = (Bb * sA + F) / E; if (tB < 0) { tB = 0; sA = clamp(-Cc / A, 0, 1); } else if (tB > 1) { tB = 1; sA = clamp((Bb - Cc) / A, 0, 1); }
            double cx = (q1x + d2x * tB) - (p1x + d1x * sA), cz = (q1z + d2z * tB) - (p1z + d1z * sA), d = Math.hypot(cx, cz); return new VrHullGapRes { d = d, nx = d > 1e-4 ? cx / d : fa[1], nz = d > 1e-4 ? cz / d : -fa[0], ta = sA, tb = tB };
        }
        public static VrRuleRes vrRule(VrBoat a, VrBoat b)
        {   /* melyik hajónak kell kitérnie, és melyik szabály szerint */
            var S = VRR; Func<VrBoat, bool> pen = (o) => (o == S ? (S.ocs == 1 || (S.pen > 0 && Math.abs(or_(S.penAcc, 0)) > .7)) : o.spinA != null);
            if (pen(a) != pen(b)) return new VrRuleRes { keep = pen(a) ? a : b, n = 21 };
            if (a._tkg != b._tkg) return new VrRuleRes { keep = a._tkg ? a : b, n = 13 };
            /* 18. szabály: a zónában a jel-helyre jogosult hajó elől a másiknak kell kitérnie (a párosra a zónába éréskor rögzített állapot dönt) */
            { var r = a == S ? b : b == S ? a : null; if (r != null && r._mk != null && r._mk.ent != null) { var m = r._mk.i < S.marks.Count ? S.marks[r._mk.i] : null; if (m != null && Math.hypot(S.x - m.x, S.z - m.z) < 50 * or_(S.kz, 1) && Math.hypot(r.x - m.x, r.z - m.z) < 50 * or_(S.kz, 1)) return new VrRuleRes { keep = r._mk.ent == a ? b : a, n = 18 }; } }
            bool as_ = vrStb(a.b), bs = vrStb(b.b); if (as_ != bs) return new VrRuleRes { keep = as_ ? b : a, n = 10 };
            if (vrAstern(a, b)) return new VrRuleRes { keep = a, n = 12 }; if (vrAstern(b, a)) return new VrRuleRes { keep = b, n = 12 };
            var uw = vfwd(S.wf); bool aW = (a.x - b.x) * uw[0] + (a.z - b.z) * uw[1] > 0; return new VrRuleRes { keep = aW ? a : b, n = 11 };
        }
        public static bool vrGiveWay(VrBoat a, VrBoat o) { return vrRule(a, o).keep == a; }   /* igaz: „a”-nak kell kitérnie */
        /* a rákiáltás legyen nagyon intenzív és haragos (a tulajdonos kérése): háromszor, hangosan, gyorsan, mély dühös hangon + éles, ismétlődő kürt */
        /* 2026-11-12 13:37 (tulajdonos: „a bekiabálás ne gépi hang legyen – emberi kiáltás, ami többször elhangzik; szívesen felveszem a hangomat”):
           a kiáltás FELVETT emberi hangból szól, ha van ilyen fájl: hang/starboard.mp3 (útjog-kiáltás), hang/protest.mp3 (ütközés után). Amíg nincs felvétel, a böngésző
           beszédhangja szól (ahol van magyar hang – a Questen általában nincs, ott csak a felirat látszik). A korábbi fűrészfog-csipogás megszűnt. */
        public static readonly Dictionary<string, object> VR_VOX = new Dictionary<string, object>();
        public static void vrVoxLoad()
        {
            new List<string> { "starboard", "protest" }.forEach((n) =>
            {
                if (VR_VOX.has(n)) return; VR_VOX[n] = null;
                try
                {
                    // BR2-TODO: new Audio() (HTMLAudioElement) nincs a rétegben – a "hang/" + n + ".mp3?v=" + window.ZEPHYR_BV fájl betöltése
                    // (preload = "auto"; canplaythrough → VR_VOX[n] = au; error → VR_VOX[n] = null) Unity AudioClip-pel kell; addig a beszédhang-ág fut.
                }
                catch (Exception) { }
            });
        }
        public static void vrHail(string txt)
        {
            vrVoxLoad(); string key = new RegExp("protest", "i").test(txt) && !new RegExp("^starboard", "i").test(txt) ? "protest" : "starboard"; var au = VR_VOX.get(key) ?? VR_VOX.get("starboard");
            if (au != null)
            {
                // BR2-TODO: felvett hang lejátszása (au.cloneNode(); volume = 1; playbackRate = 1, majd 1300 ms múlva 1.06; ha van protest-felvétel és a szöveg „protest”-et tartalmaz, 2600 ms múlva az is) – Audio-elem nincs a rétegben.
                return;
            }
            try
            {
                speechSynthesis.cancel(); var hu = (speechSynthesis.getVoices() ?? new List<SpeechSynthesisVoice>()).find((v) => new RegExp("^hu", "i").test(v.lang));
                new List<string> { txt.toUpperCase() + "!", txt.toUpperCase() + "!!", "Térj már ki! " + txt.toUpperCase() + "!!!" }.forEach((q, i) => { var u = new SpeechSynthesisUtterance(q); u.lang = "hu-HU"; if (hu != null) u.voice = hu; u.rate = 1.45 + i * .1; u.pitch = .55 + i * .12; u.volume = 1; speechSynthesis.speak(u); });   // BR2-TODO: csonk
            }
            catch (Exception) { }
        }

        static int _instPh;
        public static void vrTick(double dt)
        {
            var S = VRR; var C = S.C;
            /* 2026-11-14 22:48: drón-visszajátszás és SZÜNET – ilyenkor a futam nem halad */
            /* 2026-11-16 18:44: ha a visszajátszás hibára fut, a tábla (✕ Kilépés) akkor is működjön; ismétlődő hibánál magától kilép, vissza a futamhoz */
            if (S.replay != null)
            {
                bool rr = true;
                try { rr = vrReplayTick(dt); S.repErr = 0; }
                catch (Exception e)
                {
                    console.warn("visszajátszás", e); try { vrBtnTick(dt); uiTickAll(dt); } catch (Exception) { }
                    S.repErr = or_(S.repErr, 0) + 1; if (S.repErr > 20) { S.repErr = 0; try { vrReplay(false); } catch (Exception) { S.replay = null; } S.msg = "🎥 A visszajátszás hibára futott – visszaléptél a futamba."; S.msgT = 5; }
                }
                if (rr) return;
            }
            PM(0);
            try { calSession(); } catch (Exception) { }   /* VR-be lépéskor (ha még nem volt bemérés) elindítja, VR-ből kilépve érvényteleníti (05zd) */
            if (S.calR != null && vrCalTick(dt)) return;   /* 2026-11-16 (tulajdonos): bemérés a rajt előtt – amíg nem állsz / ülsz jó helyen, a játék nem indul (05zd) */
            if (vrPausedTick(dt)) return;
            if (S.ensign != null) { var pa = S.ensign.geometry.attributes.position; var b0 = S.ensign.userData.Get<float[]>("base"); double t = W.t; for (int i = 0; i < pa.count; i++) { double x = b0[i * 3]; pa.array[i * 3 + 2] = (float)(Math.sin(x * 9 - t * 7) * .05 * x / .6); } pa.needsUpdate = true; }
            PM(1);
            /* KÉZI FOGÁS – MARKOLÁS (nem csippentés): ha a tenyered a perem mellett van és ökölbe zárod, a kezed „ráfog” a kerékre
               (a peremen megjelenik a markoló kéz), amíg zárva tartod, a kerék a kezeddel együtt fordul. Ha lendületből elengeded,
               a kerék magától tovább pörög a végállásig (és ott kicsit visszapattan), mint egy igazi hajókormány. */
            var X = T.xr;
            /* KORMÁNYKERÉK v3 (2026. nov. 7., kutatás alapján):
               • a kerék a kéz középpont körüli SZÖGELFORDULÁSÁT követi a kerék síkjában (a VR-ben bevált módszer), zajszűrővel (one-euro) – azonnal reagál, de nem remeg;
               • markolás: ökölbe zárt kéz VAGY csippentés a perem mellett, bőséges fogási zónával; a kéz a peremen marad (markoló kéz), amíg nyitva nem engeded;
               • engedékeny: rövid kézkövetés-vesztésnél (0,45 mp) vagy egy pillanatnyi ujjnyílásnál (0,1 mp) nem enged el – a Meta útmutatója szerint az ökölbe zárt
                 ujjakat rosszul követi a kamera, ezért a fogás csak akkor ér véget, ha tényleg kinyitod a kezed;
               • két kézzel is foghatod (a két kéz elfordulásának átlaga);
               • elengedve: a kormánylapátra ható víznyomás a hajósebesség NÉGYZETÉVEL nő – gyors menetben a víz visszahúzza a kereket középre,
                 lassan a súrlódás miatt ott marad, ahol hagytad; gyors menetben a hullámok finoman megmozgatják; lendületből elengedve kipörög a végállásig. */
            Func<XrSource, double> curl = (s0) => { var j = s0.jp; var c = s0.palmC; if (j == null || c == null) return -1; double sum = 0; int n = 0; new List<THREE.Vector3> { j.it, j.mt, j.rt, j.pt }.forEach((t) => { if (t == null) return; sum += clamp((.115 - t.distanceTo(c)) / .06, 0, 1); n++; }); return n != 0 ? sum / n : -1; };
            Func<XrSource, string, bool> pinchOf = (s0, h) => { if (X != null && X.pinch != null && X.pinch.get(h)) return true; var j = s0.jp; return j != null && j.tt != null && j.it != null && j.tt.distanceTo(j.it) < .028; };
            Func<XrSource, bool> squeeze = (s0) => { try { var b = s0.src != null && s0.src.gamepad != null ? s0.src.gamepad.buttons : null; return b != null && b.Count > 1 && b[1] != null && b[1].pressed; } catch (Exception) { return false; } };
            S.grabs = S.grabs ?? new Dictionary<string, FistGrab>(); S.hold = S.hold ?? new Dictionary<string, bool>();
            double dSum = 0, dN = 0;
            S.near = false;
            if (T.inVR && X != null && X.src != null)
            {
                /* ================= 2026-11-12 20:01 – ÖKÖLVEZÉRLÉS (a tulajdonos jóváhagyásával; „az illúzió fontos: az öklömmel vezérlek, de a mozgást kövesse a kormánykerék
                   és a rúd is”) =================
                   A baj: a megfogott kerék/rúd gyakran elengedett, „visszahúzott” (két kéz átlaga + simítás + elengedés utáni középre állás), és a végállást nem lehetett elérni.
                   A bevált szabadkezes megoldások semmit nem fogatnak meg – a KÉZ HELYE a vezérlő. Most:
                     • ökölbe (vagy csippentésbe) zárt kéz BÁRHOL a test előtt = a kormány a kezedben van; nem kell a kereket/rudat eltalálni;
                     • az ököl oldalirányú elmozdulása kormányoz, EGYENES vonalban: a zárás helye a közép, balra 15 cm / jobbra 15 cm a teljes kitérés;
                     • a kormány késés nélkül, 1:1-ben követi a kezet (csak a remegést szűrjük); nincs rugó, nincs visszahúzás;
                     • egy kéz elég; két kéznél az vezet, amelyik éppen jobban mozdul (a másik csendben hozzáigazodik – nem átlagolunk);
                     • elengedés: csak ha a kéz 1,5 mp-ig tisztán NYITVA van; követésvesztéskor a kormány megtartja az állását, és a fogás megmarad;
                     • elengedve a kormány OTT MARAD, ahol hagytad (nem áll vissza középre);
                     • a kormánykerék és a botkormány a kormányállást mutatja, tehát együtt mozog a kezeddel; fogáskor hang és markolatfény jelez. */
                /* ================= 2026-11-13 13:05 – ZAVARTŰRŐ ÖKÖLKÖVETÉS (tulajdonos: „a kormánykerék folyton magától elforog … magam előtt tartom a kezemet,
                   egyszerűen nem úgy mozog azzal együtt … maradjon úgy, ahogy én tartom, ne húzza ki semmi a kezemből”) =================
                   A kormányt KIZÁRÓLAG a kéz valódi, folyamatos oldalirányú mozgása fordíthatja. Ami nem az, azt kiszűrjük (fistTrack):
                     1) a kéz helyét a SZOBÁBAN mérjük, a fogás pillanatában rögzített vízszintes tengelyen – a hajó dőlése, bólintása, ringása nem számít bele;
                     2) a kézkövetés zaja: időablakos medián + sebességfüggő simítás + „nyugalmi zár” (az álló kéznél a kormány zár, mozdulatra azonnal old – holtjáték
                        nélkül) → álló kéz mellett a kerék áll;
                     3) a kézkövetés UGRÁSA (a kéz egy pillanat alatt több centit „teleportál”): amíg tart, a kormány áll; ha a kéz visszaugrik, megy tovább; ha tartósan
                        máshol marad, az új hely lesz a viszonyítás – a kormány ettől SEM mozdul (a valódi gyors rántást arról ismerjük fel, hogy a mozgás folytatódik);
                     4) a követés KIMARADÁSA (a kéz kikerül a kamerák látóteréből): a kormány áll; amikor a kéz újra látszik – bárhol –, onnan megy tovább, ugrás nélkül;
                     5) KÉT ÖKÖL: mindig csak EGY kéz kormányoz (a vezető: amelyik előbb zárult). A másik kéz semmit nem mozdíthat a kormányon; csak akkor veszi át, ha a
                        vezető kéz eltűnt / kinyílt, vagy ha a másik kéz határozottan (≥ 3 cm) elmozdul, miközben a vezető áll – és átvételkor sincs ugrás.
                        (Addig „amelyik jobban mozdul, az vezet” volt: a rosszabbul követett – pl. ölben pihenő, félig zárt – kéz minden rezdülése elforgatta a kormányt,
                         a gépi próbán a teljes kitérésig; ráadásul vezetőváltáskor az előző képkocka mozdulata elveszett.) A most záruló, jóval szorosabb ököl azonnal
                         átveszi a lazán tartott kéztől; a zajosan / akadozva követett kéz nem vezethet, ha van mellette tisztán követett ököl;
                     6) ELENGEDÉS: a nyíló kéz azonnal „leválik” a kormányról (az elhúzott kéz nem rántja magával), a kilazult kéz 1 mp után elenged – nem kell hozzá
                        kinyújtott tenyér (addig az elernyedt, félig nyitott kéz „fogta” tovább a kormányt, és minden mozdulata kormányzott);
                     7) a menüre mutató kéz csippentése kattintás, nem fogás; a kerék sugaras (csippentős) megfogása kézzel megszűnt (kontrollerrel megmaradt).
                   SZABÁLY: ide soha ne kerüljön a hajótesthez (body / ck.G) kötött helyi koordináta, se „amelyik kéz jobban mozog” típusú döntés. */
                var pr = S.pRef ?? (S.pRef = new Dictionary<string, THREE.Vector3>()); var pl = S.pLast ?? (S.pLast = new Dictionary<string, THREE.Vector3>());
                new List<string> { "right", "left" }.forEach((h) =>
                {
                    var s0 = X.src.get(h); var pt = s0 != null ? (s0.palmC ?? s0.wristJ ?? s0.tip) : null; var G = S.grabs.get(h);
                    if (G != null && (!G.fist || W.t < G.t0)) { wheelRelease(h); G = null; }
                    if (s0 == null || pt == null) { if (G != null) { G.st += dt; if (G.st > 8) wheelRelease(h); } S.hold[h] = false; return; }   /* nincs adat a kézről: a kormány áll; 8 mp után a fogás megszűnik (a kormány ott marad) */
                    /* friss-e az adat? (ha a kéz nem látszik, a séta a legutóbbi helyét hagyja meg – azt nem szabad mozdulatlan kéznek, sem zárt ökölnek venni) */
                    bool fresh = pt != pr.get(h) || pl.get(h) == null || !pl.get(h).equals(pt); pr[h] = pt; (pl.get(h) ?? (pl[h] = new THREE.Vector3())).copy(pt);
                    double g = s0.hand ? curl(s0) : (squeeze(s0) ? 1 : 0); bool pin = s0.hand && pinchOf(s0, h);
                    bool holding = g > .42 || pin; double ge = Math.max(g, pin ? .8 : 0);   /* ge: mennyire „fog” a kéz (ököl szorossága; a tartott csippentés = határozott fogás) */
                    if (G != null)
                    {
                        if (fresh)
                        {
                            if (g > .42) G.weak = 0; G.g += (ge - G.g) * (G.weak != 0 ? 1 : Math.min(1, dt * 8)); if (G.g > G.gp) G.gp = G.g;
                            if (!pin && g < .3) G.fz = 1; else if (pin || g > .42) G.fz = 0;   /* NYÍLÓ kéz: abban a pillanatban, ahogy az ujjak nyílni kezdenek, a kéz már nem kormányoz – így elengedéskor az elhúzott kéz nem rántja magával a kormányt */
                            /* ELENGEDÉS: ha a kéz a fogásához képest érezhetően KILAZUL (a legszorosabb állapot 55%-a alá, de legalább félig nyitva) – nem kell hozzá teljesen
                               kinyújtott tenyér. (Addig csak a tisztán nyitott tenyér engedett el: az elernyedt, félig nyitott kéz „fogta” tovább a kormányt, és minden mozdulata
                               kormányzott.) A vezető kéznél 1 mp, a másik kéznél 0,5 mp, a csak csippentéssel indult fogásnál 0,4 mp után; a kilazult kéz már negyed másodperc után sem kormányoz. */
                            if (G.g < Math.max(.14, Math.min(.35, .55 * G.gp))) { G.off += dt; if (G.off > (G.weak != 0 ? .4 : S.fm == h ? 1 : .5)) { bool wasM = S.fm == h; wheelRelease(h); S.hold[h] = false; if (wasM) { try { beep(); } catch (Exception) { } } return; } } else G.off = 0;
                        }
                        else if (G.st > 8) { wheelRelease(h); S.hold[h] = false; return; }
                        fistTrack(G, pt.x * G.ax + pt.z * G.az, fresh, dt);
                    }
                    else if (fresh && holding && !S.hold.get(h))
                    {   /* a kéz bezárult → a kormány a kézben van */
                        /* a menüre / táblára mutató kéz csippentése KATTINTÁS, nem fogás (különben a menü kezelése közben a kéz „megfogná” a kormányt) */
                        var hv = X.hov != null ? X.hov.get(h) : null; bool ui = hv != null && !(hv.kind == "obj" && S.ck.Get<List<VrWheel>>("wheels").some((w) => w.hit == hv.o)), pinOnly = pin && g <= .42;
                        if (!(pinOnly && ui))
                        {
                            var me = S.boat.matrixWorld.elements; double al = or_(Math.hypot(me[0], me[2]), 1), ax = me[0] / al, az = me[2] / al;   /* a hajó keresztiránya a szobában (csak az iránya – a hajótest nem dől, a dőlés a „body”-n van) */
                            var N = S.grabs[h] = fistNew(h, pt.x * ax + pt.z * az, ax, az); N.g = N.gp = ge; N.weak = pinOnly ? 1 : 0; N.arm = pinOnly ? .3 : .15;
                            S.wv = 0; S.everGrab = true; S.fistStay = true; S.padUsed = false;
                            try { flap(.03); X.pulse(h, .6, 40); } catch (Exception) { }
                        }
                    }
                    if (fresh) S.hold[h] = holding;
                });
                {
                    var GR = S.grabs.get("right"); var GL = S.grabs.get("left"); FistGrab M = S.fm != null ? S.grabs.get(S.fm) : null;
                    Action<FistGrab> lead = (G) => { M = G; S.fm = G.key; G.x0 = G.m; G.wa0 = S.wa; G.wl = null; };   /* vezetőváltás: az új kéz MOSTANI helye = a kormány MOSTANI állása (nincs ugrás) */
                    if (M == null) { var G = GR != null && GL != null ? (GR.t0 <= GL.t0 ? GR : GL) : (GR ?? GL); if (G != null) lead(G); else S.fm = null; }
                    if (M != null)
                    {
                        var O = M == GR ? GL : GR; if (O != null && fistTakeover(O, M)) lead(O);
                        if (fistMoved(M, .012)) M.actT = W.t;
                        bool arming = M.armed == 0 && (W.t - M.t0 < M.arm || !(M.lk != 0 || M.vd > .05 || W.t - M.t0 > .45)); double wasArmed = M.armed; if (!arming) M.armed = 1;
                        if ((M.wl != null && S.wa != M.wl) || wasArmed == 0 || M.fz != 0 || M.off > (M.weak != 0 ? 0 : .25)) { M.x0 = M.m; M.wa0 = S.wa; }   /* a kormányt közben más állította (pl. „Egyenesbe”, újrakezdés): onnan megyünk tovább · „beállás”: a zárás után, amíg a kéz meg nem áll (vagy határozottan el nem indul; legalább 0,15, csippentésnél 0,3, legfeljebb 0,45 mp) – az ökölbe záródó kéz pár millimétert mozdul – · és a kilazult kéz: ezek sem fordíthatnak a kormányon */
                        /* 2026-11-13 00:40 (tulajdonos: „fordítottan működik a kormánykerék … arrafelé forduljon a hajó, amerre fordítom a kormányt”): a hajó helyi +x-e a BAL oldal,
                           ezért KERÉKNÉL az előjel fordított: ököl jobbra = a kerék jobbra fordul = a hajó jobbra megy. BOTKORMÁNYNÁL marad a valós irány (rúd jobbra = a hajó balra). */
                        double REACH = FIST.REACH, sg = M.tiller ? 1 : -1, tgW = M.wa0 + sg * (M.m - M.x0) / REACH * WA_MAX; S.wa = clamp(tgW, -WA_MAX, WA_MAX); S.wv = 0; S.wOver = 0;
                        if (tgW > WA_MAX) M.x0 = M.m - sg * (WA_MAX - M.wa0) * REACH / WA_MAX; else if (tgW < -WA_MAX) M.x0 = M.m - sg * (-WA_MAX - M.wa0) * REACH / WA_MAX;   /* a végállásnál nem „gyűlik fel” túlhúzás: visszafelé azonnal reagál */
                        M.wl = S.wa;
                    }
                }
            }
            PM(2);
            S.grab = S.grabs.get("right") ?? S.grabs.get("left");
            if (dN != 0) { S.wa = clamp(S.wa + dSum / dN * 1.5, -WA_MAX, WA_MAX);   /* érzékenyebb áttétel: kis kézmozdulat is kormányoz */ JsObject.values(S.grabs).forEach((G) => { G.hist.push(new[] { W.t, S.wa }); while (G.hist.Count > 2 && W.t - G.hist[0][0] > .2) G.hist.shift(); }); }
            /* 2026-11-11 KONTROLLERES KORMÁNYZÁS (tulajdonos: „a Quest kontrollerét vegyük be, a belső joystick részével … mindkettő menjen, bal- és jobbkezes is tudjon;
               legyen választható opció, de a kézzel történő irányításról nem mondok le”): bármelyik kontroller hüvelykujjkarja oldalra billentve kormányoz – a kerék
               a kar állását követi (arányosan, simítva), elengedve középre áll. Nem kell átkapcsolni: amelyik a kezedben van, az él; a kézi (ökölfogásos) kormány változatlan. */
            double stk = 0, stkN = 0;
            try { JsObject.keys(X != null && X.src != null ? X.src : new Dictionary<string, XrSource>()).forEach((key) => { var q = X.src.get(key); var gp = q != null && q.src != null && q.src.hand == null ? q.src.gamepad : null; if (gp == null || gp.axes == null) return; double ax = gp.axes.Count >= 4 ? gp.axes[2] : gp.axes[0]; if (Math.abs(ax) > .12) { stk += ax; stkN++; } }); } catch (Exception) { }
            S.stickOn = stkN > 0;
            var keys = SAIL.keys; if (keys.truthy("L") || keys.truthy("R")) { S.wa = clamp(S.wa + ((keys.truthy("R") ? 1 : 0) - (keys.truthy("L") ? 1 : 0)) * dt * 2.4, -WA_MAX, WA_MAX); S.wv = 0; }
            else if (stkN != 0 && S.grab == null && S.rgrab == null) { double v = clamp(stk, -1, 1), tg = Math.sign(v) * Math.pow((Math.abs(v) - .12) / .88, 1.4) * WA_MAX * .8; S.wa += (tg - S.wa) * Math.min(1, dt * 4.5); S.wv = 0; S.padUsed = true; }
            else if (S.grab == null && S.rgrab == null && !(T.inVR && S.fistStay && !S.padUsed))
            {   /* ökölvezérlésnél elengedve a kormány OTT MARAD, ahol hagytad */
                S.wv = 0; S.wa += (0 - S.wa) * Math.min(1, dt * 1.6); if (Math.abs(S.wa) < .004) S.wa = 0;   /* 2026-11-11: elengedve a kormány simán középre áll – a hajó egyenesben marad, nem fordul tovább */
            }
            /* 2026-11-13 13:05: VR-ben a kerék középállása körül ±3% (az ökölnek ±4,5 mm) „egyenes sáv” van: itt a lapát pontosan középen áll, a hajó nyílegyenesen megy –
               a levegőben tartott kéz milliméteres eltérése ne fordítsa lassan a hajót. A kerék maga a sávban is együtt mozog a kézzel; a sáv szélétől a lapát folytonosan indul. */
            { double u = S.wa / WA_MAX, dz = T.inVR ? .03 : 0, ue = Math.abs(u) <= dz ? 0 : Math.sign(u) * (Math.abs(u) - dz) / (1 - dz), dT = ue * .55; S.del = or_(S.del, 0) + (dT - or_(S.del, 0)) * Math.min(1, dt * 4.5); }   /* a lapát simán, kis késéssel követi a kereket (nagy hajó) */
            if (S.grab == null) S.wOver = or_(S.wOver, 0) * Math.max(0, 1 - dt * 8);
            S.wVis = S.wa / WA_MAX * (Math.PI / 2) + or_(S.wOver, 0);   /* a kerék látszó elfordulása: ±90° a végállás (+ kis túlfordulás) */
            S.ck.Get<List<VrWheel>>("wheels").forEach((w) => { w.spin.rotation.z = S.wVis; double want = S.grab != null && (S.grab.fist || S.grab.w == w) ? 1.6 : (VRR.wHover ? .25 : 0) + (!S.everGrab && S.st == "pre" && w.sd < 0 ? .25 + .25 * Math.sin(W.t * 4) : 0); w.gripM.emissiveIntensity += (want - w.gripM.emissiveIntensity) * Math.min(1, dt * 8); });
            if (S.tiller)
            {
                var TI = S.ck.Get<VrTil>("tiller"); double th = S.wa / WA_MAX * TI.TMAX; TI.til.rotation.y = th;   /* a rúd a kormányállást mutatja; a toldó a csuklótól a kézig (vagy nyugalmi helyére) ér */
                double tx = Math.sin(th) * TI.TL, tz = TI.pz + Math.cos(th) * TI.TL; var G = S.grab != null && S.grab.tiller ? S.grab : null;
                _wv.copy(TI.rest).applyAxisAngle(_ty, th);   /* a toldó MEREV: a rúddal együtt fordul, nem csuklik */ (_tilDir.get(TI) ?? (_tilDir[TI] = new THREE.Vector3())).copy(_wv);
                TI.ext.position.set(tx, TI.ty, tz); TI.ext.quaternion.setFromUnitVectors(_tz, _wv); TI.end.set(tx, TI.ty, tz).addScaledVector(_wv, TI.EL - .3);
                double want = G != null ? 1.5 : (S.near ? .6 : 0) + (!S.everGrab && S.st == "pre" ? .3 + .3 * Math.sin(W.t * 4) : 0); TI.gripM.emissiveIntensity += (want - TI.gripM.emissiveIntensity) * Math.min(1, dt * 8);
            }
            if (S.grab != null) S.everGrab = true;
            if (S.helpL != null) { S.helpL.visible = T.inVR && !S.everGrab && S.st != "done"; }   /* (2D-ben billentyű/gomb kormányoz – ott nem kell) */
            if (S.msgL != null)
            {
                bool on = S.msgT > 0 && Js.truthy(S.msg) && S.st != "done" && new RegExp("⚠|STARBOARD|SZABÁLY|Korai rajt|szabálytalan|BEFUTÓ|✓").test(S.msg); S.msgL.visible = on;   /* csak szabálysértés / visszaigazolás – nincs állandó szöveg */
                if (on) { string m = S.msg; int ki = m.indexOf(" – "); List<string> L; if (ki > 0) L = new List<string> { m.slice(0, ki), m.slice(ki + 3) }; else if ((ki = m.indexOf("! ")) > 0) L = new List<string> { m.slice(0, ki + 1), m.slice(ki + 2) }; else L = new List<string> { m, "" }; S.msgL.userData.Get<Action<List<string>>>("set")(L); }
            }   /* +z körüli forgás a kormányos felől nézve óramutató szerinti */
            PM(3);
            /* fizika (a vitorlázás modellje, a nagyobb hajóhoz igazítva) */
            /* a szél lassan leng (±7°) – mint a Balatonon; a pálya ugyanaz marad */
            /* 2026-11-11 VÁLTOZÓ SZÉL (balatoni minta: lökéses ÉNy-i szél, kis forgások, néha tartós szélfordulás, erősödés/gyengülés) */
            if (S.wx == null)
            {
                double sd = (C.lvl * 9301 + 49297 + (double)(int)(Date.now() / 1000)) % 233280; Func<double> rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
                bool big = rnd() < .18; int n = 1 + (rnd() < .5 ? 1 : 0); var sh = new List<VrWxShift>(); double t0 = 35 + rnd() * 50;
                for (int i = 0; i < n; i++) { sh.push(new VrWxShift { t = t0, d = 25 + rnd() * 30, a = (rnd() < .5 ? -1 : 1) * (i == 0 && big ? 26 + rnd() * 12 : 6 + rnd() * 9) * D2R }); t0 += 70 + rnd() * 80; }
                var gu = new List<VrWxGust>(); double tg = 1e9; /* 2026-11-15: a lökések és a lavórok a vízen LÁTHATÓ, sodródó foltok (05x szélmező) – az időzített, láthatatlan lökések megszűntek */ while (tg < 1200) { bool lull = rnd() < .3; gu.push(new VrWxGust { t = tg, d = 7 + rnd() * 14, k = lull ? -(.14 + rnd() * .14) : .14 + rnd() * .2, a = (rnd() - .5) * 9 * D2R }); tg += 18 + rnd() * 40; }
                S.wx = new VrWx { sh = sh, gu = gu, ph = rnd() * 6, tr = rnd() < .5 ? 1 : -1 };
            }
            {
                var wx = S.wx; double wsh = 0, gdir = 0, gk = 1 + wx.tr * .12 * Math.sin(S.t / 140 + wx.ph) + .04 * Math.sin(S.t * 1.07);
                foreach (var q in wx.sh) { double u = clamp((S.t - q.t) / q.d, 0, 1); wsh += q.a * u * u * (3 - 2 * u); }
                foreach (var q in wx.gu) { double u = (S.t - q.t) / q.d; if (u > 0 && u < 1) { double e = Math.pow(Math.sin(u * Math.PI), .7); gk += q.k * e; gdir += q.a * e; } }
                S.wf = C.wf + wsh + gdir + Math.sin(S.t / 47 + C.lvl) * 6 * D2R + Math.sin(S.t / 13) * 2 * D2R; S.gkW = clamp(gk, .6, 1.5);
                { var lw = rwWindAt(S.x, S.z); S.lw = lw; S.wfL = (S.wfL == null ? lw.dir : S.wfL + (lw.dir - S.wfL) * Math.min(1, dt * 1.5)); S.wf += S.wfL.Value; }
            }   /* 2026-11-15: a helyi folt a széllökésben kicsit jobbra fordítja, a lavórban balra a szelet */
            double twa = Math.abs(wrapA(S.wf - S.b)) * R2D;
            S.spinOn = S.spinOn ? twa > 98 : twa > 108; bool spin = S.spinOn && S.st != "done";   /* 2026-11-14 (tulajdonos): rajt előtt, közben és után is ugyanúgy – a hajó tulajdonságai nem függnek a rajttól */   /* hátszélben (és széles hátszélben) felhúzzák a spinakkert */
            S.gk = S.gkW * vrLavK(S.x, S.z);   /* (a JS a 3. paramétert figyelmen kívül hagyta) */   /* 2026-11-14: lavór (szélcsendes folt) a helyi szélben */ /* lökések és szélcsendesebb foltok (7–20 mp), lassú erősödés/gyengülés */
            double vt = polar(twa, spin && S.sp != null && (S.sp.st == "fly" || S.sp.st == "pop")) * KN * VR_SPD * or_(S.heelPen, 1) * vrClsSpd(twa) * Math.pow(S.tws * S.gk / (12 * KN), .5) * (1 + .08 * Math.sin(W.t * .23) * Math.sin(W.t * .07));
            /* 2026-11-14 (tulajdonos: „a flamingó legyen nagyon gyors és egyszerűen irányítható – fikció, csak vígan lehessen száguldozni”): minden irányban gyors, nincs holtszög, nem kell cirkálni */
            /* 17:28 pontosítás: gyenge szélben a nagy hajó (Zephyr) csúcssebességének a fele, erős szélben a másfélszerese – iránytól függetlenül */
            if (S.cls != null && S.cls.id == "flamingo")
            {
                double upw = .25 + .75 * clamp((twa - 28) / 42, 0, 1);   /* 18:39: szembeszélben jóval lassabb (de nem áll meg) */
                if (VRR._pMax == 0) { double m = 0; for (int a = 0; a <= 180; a += 2) m = Math.max(m, polar(a, true), polar(a, false)); VRR._pMax = m; }
                double top = VRR._pMax * KN * VR_SPD * Math.pow(S.tws * S.gk / (12 * KN), .5), twsKn = S.tws * S.gk / KN, f = .5 + clamp((twsKn - 7) / 11, 0, 1);
                vt = top * f * .7 * upw * (1 + .04 * Math.sin(W.t * .9));
            }   /* 18:39: 30%-kal lassabb */
            /* gyorsabban gyorsul (a nagy vitorlafelület húz), a kormány fékez egy kicsit, ha nagyon el van tekerve */
            /* 2026-11-12 00:46 – A HAJÓ SIKLÁSA FIZIKAI MODELLEL (tulajdonos: „a hajó súlya 2300 kg … ha nem fújja a szél, azonnal megáll, miközben az életben még
               csúszik tovább, míg a közegellenállás meg nem állítja – pontos számítás, élethű mozgás”). Newton: (m + hozzáadott tömeg) · dv/dt = F_hajtó − R_víz(v) − F_szél.
               • R_víz = súrlódási + maradék (hullámkeltő) ellenállás – lásd vrHydR;  • F_hajtó: akkora erő, amely a polár szerinti sebességnél éppen egyensúlyt tart
                 a vízellenállással (R(v_polár)); a cél alatt a vitorlák kicsit jobban húznak;  • F_szél: ha a vitorlák nem húznak (szélbe állva lobognak), a szembeszél
                 a hajótestet, az árbocot és a lobogó vitorlákat fékezi (½·ρ_levegő·C_d·A·v²).
               Ha a hajtóerő megszűnik, a hajó a lendületéből SIKLIK tovább: gyorsan veszít a hullámkeltő tartományban (5–6 csomó fölött), aztán hosszan, lassan csúszik. */
            {
                double vR = S.v / VR_SPD, vtR = Math.max(0, vt / VR_SPD), mE = VR_HYD.m * VR_HYD.add;
                double F = vtR > .05 ? vrHydR(vtR) * (1 + .6 * clamp(1 - vR / vtR, 0, 1)) : 0;
                { var wv = vfwd(S.wf); var fb = vfwd(S.b); double hw = (wv[0] * fb[0] + wv[1] * fb[1]) * S.tws * S.gk + vR, fl = S.cls != null && S.cls.id == "flamingo" ? 0 : clamp((42 - twa) / 10, 0, 1); if (fl > 0 && hw > 0) F -= .5 * 1.2 * (2 + 3 * fl) * fl * hw * hw; }   /* C_d·A: test+árboc+kötélzet ~2 m², a lobogó vitorlák további ~3 m² (becslés) */
                double Rw = vR > .08 ? 22 * Math.pow(S.tws * S.gk / 6, 2) : 0;   /* a hullámok okozta többletellenállás (a széllel nő) – ettől áll meg végül a sikló hajó */
                double v2 = Math.max(0, vR + (F - vrHydR(vR) - Rw) / mE * dt); S.v = v2 * VR_SPD; S.dragN = vrHydR(v2) + Rw;
            }
            S.v *= 1 - Math.abs(S.del) * .16 * dt;
            /* fordulás: sebességfüggő, de lassan is kormányozható; kis tehetetlenséggel (nem ugrik, de jól reagál) */
            {
                double yrT = Math.sin(S.del) * (.085 * S.v + .24); if (S.cls != null && S.cls.id == "flamingo") yrT = Math.sin(S.del) * (.6 + .05 * S.v);   /* 18:39: kicsit nehezebben fordul */   /* flamingó: fürge, mindig egyformán fordul */
                /* 2026-11-12 20:01 (tulajdonos: „szélben állok órákig, mire elindul, addigra minden hajó elment”): kijutás a szélből – álló hajón, a holtszögben a legénység
                   ellentartja a fockot, ezért a hajó orra leesik arra, amerre a kormányt tartod (ha a kormány középen áll: arra, amerre már amúgy is áll). Menetben nincs hatása. */
                double relW = wrapA(S.wf - S.b); if (S.st != "done" && Math.abs(relW) < .62 && S.v < 1.6) { double kI = (1 - S.v / 1.6) * (1 - Math.abs(relW) / .62 * .5); if (Math.abs(S.del) > .04) yrT += Math.sign(S.del) * .27 * kI; }   /* 2026-11-13: csak arra segít, amerre a kormányt tartod – középen álló kormánynál a hajó magától NEM fordul */
                S.yr = or_(S.yr, 0) + (yrT - or_(S.yr, 0)) * Math.min(1, dt * 3.2);
            }
            S.b = (S.b + S.yr * dt + TAU) % TAU;
            if (S.pen > 0 && S.st == "race")
            {
                double dB = S.yr * dt; if (Math.abs(S.yr) < .05) { S.penSt = or_(S.penSt, 0) + dt; if (S.penSt > 4) S.penAcc = 0; } else S.penSt = 0;
                if (S.penAcc != 0 && Math.sign(dB) != Math.sign(S.penAcc) && Math.abs(dB) > 1e-5 && Math.abs(S.yr) > .12) S.penAcc = 0;
                S.penAcc = or_(S.penAcc, 0) + dB;
                if (Math.abs(S.penAcc) >= TAU) { S.pen--; S.penAcc = 0; uiSnd("success"); S.msg = S.pen != 0 ? "✓ Büntetőforduló kész – még " + Js.str(S.pen) + " van hátra." : "✓ Büntetőforduló letudva – tiszta vagy, mehet a verseny!"; S.msgT = 6; W.panelDirty = 1; }
            }
            /* 2026-11-12 14:09 (tulajdonos: „apró kis csalás a versenyélmény fenntartására – minden fizika megtartása mellett a mi hajónk legyen 5%-kal gyorsabb a többinél”):
               a fizika, a vitorlák és a kijelzett sebesség változatlan; csak a megtett út 5%-kal több */
            var fv0 = vfwd(S.b); double fx = fv0[0], fz = fv0[1], _ox = S.x, _oz = S.z; S.x += fx * S.v * 1.05 * dt; S.z += fz * S.v * 1.05 * dt;
            /* 2026-11-15: a hajó nem vitorlázhat át a szárazföldön (a Kékszalag szakaszai a part közelében, a Tihanyi-szorosban és a keszthelyi öbölben is haladnak):
               ha a következő helyzet már a parton volna, a hajó megfeneklik – megáll, és ki kell fordulni a nyílt víz felé (a kormány állóhelyzetben is fordít) */
            if ((S.st == "race" || S.st == "pre") && !vrWet(S.x, S.z))
            {
                S.x = _ox; S.z = _oz; S.v *= Math.max(0, 1 - dt * 4);
                if (S.gndT == 0 || W.t - S.gndT > 7) { S.gndT = W.t; S.msg = "⚠ ZÁTONY – itt már a part! Fordulj ki a nyílt víz felé."; S.msgT = 5; uiSnd("warn"); }
            }
            /* látszólagos szél, vitorlák, dőlés */
            var wfv = vfwd(S.wf); var tw = new[] { wfv[0] * S.tws * S.gk, wfv[1] * S.tws * S.gk }; var aw = new[] { tw[0] + fx * S.v, tw[1] + fz * S.v }; double aws = Math.hypot(aw[0], aw[1]);
            double awa = Math.acos(clamp((aw[0] * fx + aw[1] * fz) / or_(aws, 1), -1, 1)) * R2D;
            var port = new[] { fz, -fx }; double side = (wfv[0] * port[0] + wfv[1] * port[1]) > 0 ? -1 : 1;
            if (side != S.lastSide) { if (S.lastSide != 0) { S.tackT = 3.4; flap(.16); setTimeout(winch, 1500); setTimeout(winch, 2300); if (or_(S.twa, 0) > 115) setTimeout(vrSlam, 350); } S.lastSide = side; }
            S.tackT = Math.max(0, S.tackT - dt);
            var BS = S.boat.userData.Get<BoatS>("S"); BS.side = side; BS.boom = clamp((awa - 22) * .72, 5, 80) * D2R * side; BS.jib = clamp((awa - 22) * .5, 7, 50) * D2R;
            BS.luff = Math.max(clamp(1 - (awa - 16) / 16, 0, 1), S.tackT > 1.4 ? .7 : 0);
            /* SPINAKKER-JELENET (2026-11-12 01:34, tulajdonos: „hátszélben a spinakker kinyílása különösen szép – ahogy kibomlik, lobog, majd kifeszül a hajó fölött; ebből semmi nem
               jelenik meg… legyen gyönyörű, látványos jelenet, és amikor kijövök a hátszélből és leesik, az is legyen kidolgozott”):
               FELHÚZÁS (1,8 mp): az orrfedélzeti zsákból keskeny „kolbászként” kúszik fel az árboccsúcsig, csörlő kattog, a vászon verdes;
               SZÉTTERÜLÉS (1,7 mp): a rudat hátrahúzzák, a szkótát behúzzák – a vitorla szétnyílik és hevesen lobog;
               KIPATTANÁS (0,8 mp): a szél belekap, egy rántással kifeszül (túllendül, majd beáll), a hajó meglódul (a spinakker csak innentől húz);
               REPÜL: lélegzik, a belépő éle időnként behajlik;
               BEVÉTEL: előbb összeesik és lobog (0,9 mp), aztán összegyűjtve lecsúszik az orrfedélzetre (2,1 mp), és visszajön a fock. */
            {
                var SP = S.sp ?? (S.sp = new VrSpinSt { st = "down", t = 0 }); Func<double, double> es = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }; SP.t += dt;
                bool up = SP.st == "hoist" || SP.st == "spread" || SP.st == "pop" || SP.st == "fly";
                if (spin && !up) { SP.st = "hoist"; SP.t = 0; try { winch(); setTimeout(winch, 500); setTimeout(winch, 1000); flap(.08); } catch (Exception) { } }
                else if (!spin && up) { SP.st = "drop"; SP.t = 0; SP.h0 = or_(BS.spH ?? 0, 0); SP.f0 = or_(BS.spF ?? 0, 0); SP.s0 = or_(BS.spS ?? 0, 0); try { flap(.2); } catch (Exception) { } }
                if (SP.st == "hoist") { double u = SP.t / 1.8; BS.spH = es(u); BS.spS = .05 + .1 * u; BS.spF = 0; BS.spPop = 0; if (u >= 1) { SP.st = "spread"; SP.t = 0; try { flap(.14); winch(); } catch (Exception) { } } }
                else if (SP.st == "spread") { double u = SP.t / 1.7; BS.spH = 1; BS.spS = .15 + .85 * es(u); BS.spF = .28 * u; if (Math.floor(SP.t / .4) != SP.fk) { SP.fk = Math.floor(SP.t / .4); try { flap(.07 + .05 * u); } catch (Exception) { } } if (u >= 1) { SP.st = "pop"; SP.t = 0; try { flap(.3); T.xr.pulse("left", .6, 60); T.xr.pulse("right", .6, 60); } catch (Exception) { } } }
                else if (SP.st == "pop") { double u = SP.t / .8; BS.spH = 1; BS.spS = 1; BS.spF = .28 + .72 * (1 - Math.pow(1 - clamp(u, 0, 1), 3)); BS.spPop = .24 * Math.sin(Math.PI * clamp(u, 0, 1)) * (1 - .4 * u); if (u >= 1) { SP.st = "fly"; SP.t = 0; } }
                else if (SP.st == "fly") { BS.spH = 1; BS.spS = 1; BS.spF = 1; BS.spPop = .035 * Math.sin(W.t * .9) * Math.exp(-SP.t * .15); }
                else if (SP.st == "drop") { double u1 = SP.t / .9, u2 = (SP.t - .7) / 2.1; BS.spF = SP.f0 * (1 - es(u1)); BS.spPop = 0; BS.spH = SP.h0 * (1 - es(u2)); BS.spS = SP.s0 + (.1 - SP.s0) * es(u2); if (u2 > .2 && Math.floor(SP.t / .5) != SP.fk) { SP.fk = Math.floor(SP.t / .5); try { flap(.06); } catch (Exception) { } } if (u2 >= 1) { SP.st = "down"; SP.t = 0; } }
                if (SP.st == "down") { BS.spH = 0; BS.spS = .05; BS.spF = 0; BS.spPop = 0; BS.spin = 0; } else BS.spin = clamp(.08 + (BS.spH ?? 0) * .35 + (BS.spF ?? 0) * .6, .05, 1);
            }
            /* DŐLÉS – fizikai modell (kutatás alapján): a dőlő nyomaték ∝ látszólagos szélsebesség² × oldalerő-tényező(látszólagos szélszög) × cos^1,3(dőlés),
               a felállító nyomaték ∝ sin(dőlés). Az oldalerő éles szélben (cirkálás, 25–55°) a legnagyobb, félszélben kisebb (több hajtás, kevesebb dőlés),
               hátszélben szinte nulla (ott a spinakker inkább ringat). Felfelé fordulva nő a látszólagos szél és a dőlés, leesve csökken.
               Mozgásegyenlet csillapított lengéssel (~4,5 s sajátperiódus) – a széllökésre túllendül, majd beáll. */
            {
                /* a dőléshez a „valódi” (gyorsítás nélküli) hajósebességből számolt látszólagos szél kell – különben a VR-gyorsítás miatt a szél túl előre fordulna */
                double vR = S.v / VR_SPD; var awH = new[] { tw[0] + fx * vR, tw[1] + fz * vR }; double awsH = Math.hypot(awH[0], awH[1]), awaH = Math.acos(clamp((awH[0] * fx + awH[1] * fz) / or_(awsH, 1), -1, 1)) * R2D;
                double luffH = Math.max(clamp(1 - (awaH - 14) / 12, 0, 1), S.tackT > 1.4 ? .7 : 0);
                /* a vitorlák a valódi látszólagos szélhez trimmelnek (a VR-gyorsítás nélkül) – különben gyors haladásnál is belobognának */
                BS.awa = awaH; BS.aws = awsH; BS.gust = S.gk; BS.tackT = S.tackT; S.awaR = awaH;
                double F = (awsH * awsH) * heelCs(awaH) * (1 - luffH * .85) * (1 - BS.spin * .75 * clamp((awaH - 75) / 55, 0, 1)) * (1 + BS.spin * .5 * clamp(1 - (awaH - 75) / 45, 0, 1)), th = or_(S.heel, 0), w0 = 1.4, zeta = .38;
                double M = (F * Math.pow(Math.cos(th), 1.3) - HEEL_KR * Math.sin(th)) / HEEL_KR;
                if (BS.spin > .5) M += Math.sin(.065) * Math.sin(W.t * 1.25) * clamp(aws / 9, 0, 1.4) * BS.spin;   /* spinakker alatt hátszélben ringatózás (oldalra-oldalra) */
                S.heelV = or_(S.heelV, 0) + (M * w0 * w0 - 2 * zeta * w0 * or_(S.heelV, 0)) * dt; S.heel = clamp(th + S.heelV * dt, -.2, .62);
                S.heelPen = S.heel > 22 * D2R ? 1 - (S.heel - 22 * D2R) / (30 * D2R) * .3 : 1;   /* túl nagy dőlésnél a hajó nem gyorsul tovább (kevésbé hatékony) */
                /* 2026-11-13 00:39 (tulajdonos, ALAPSZABÁLY): „amerre kormányzom a hajót, arra megy, ez alól nincs kivétel; a kormánymozdulat irányítja a hajót, nem löki félre semmi –
                   egyetlen kivétel az ütközés.” Ezért a saját hajón a szélbe húzás (luvgierigkeit: dőlésben a hajó a szél felé fordult) MEGSZŰNT; a széllökés csak dönt és gyorsít,
                   az irányt (S.b) kizárólag a kormány változtatja. Ide SEMMI olyan tagot ne tegyél vissza, amely a kormánytól függetlenül forgatja a saját hajót. */
            }
            BS.heel = -side * S.heel * .78;   /* látványban kicsit visszafogva (a kormányos helye le van horgonyozva) */
            /* MOZGÁS A HULLÁMOKON – 2026-11-16 02:21 (tulajdonos: „kis víz esetén a hajók természetellenesen ringatóznak – ezek 3500 kg-os testek”): a 3,5 tonnás test a teljes
               test alatti vízfelszín átlagát követi, a saját lengésidejével (rwHullMotion, 05z). A korábbi, hullámtól független mesterséges himbálás (±3°) és a két pontból
               számolt, a rövid fodrokat követő bólintás megszűnt: kis vízben csak lassú, pár tized fokos ringás marad, nagyobb hullámban természetes bólintás és emelkedés. */
            var hm = rwHullMotion(S.hmS ?? (S.hmS = new JsObj()), S.x, S.z, S.b, 10.8, 3.6, dt, HM_HEAVY);
            double hb = vrWave(S.x + fx * 6, S.z + fz * 6), hs2 = vrWave(S.x - fx * 6, S.z - fz * 6), seaK = clamp((RW.Hs - .3) / .25, 0, 1);   /* csapódás, tatpermet: csak valódi hullámzásban (kis vízben nincs) */
            S.slam = or_(S.slam, 0) * Math.pow(.015, dt);
            if (seaK > 0 && S.v > 5 && S.prevHb != null && (hb - S.prevHb.Value) / Math.max(dt, .001) > .45 && W.t - or_(S.slamT, 0) > 1.6 && Math.random() < .35 * seaK) { S.slam = (.02 + Math.random() * .015) * seaK; S.slamT = W.t; S.sprayBurst = 1; hapt(.4, 40); }
            S.prevHb = hb;
            if (seaK > 0 && S.prevHs != null && (hs2 - S.prevHs.Value) / Math.max(dt, .001) < -.42 && S.v > 2.6 && W.t - or_(S.sternT, 0) > 2.4 && Math.random() < .3 * seaK) { S.sternSlap = clamp(.6 + S.v / 8, .6, 1.5); S.sternT = W.t; } S.prevHs = hs2;   /* 2026-11-15: tatpermet, ha a tat a hullámvölgybe csap */
            double slamE = S.slam * Math.sin(Math.min(1, (W.t - or_(S.slamT, 0)) * 3) * Math.PI);
            BS.pitch = -hm[1] - slamE;
            /* 2026-11-16 03:06 (tulajdonos: „miért nyúltál hozzá a dőléshez? nem kértem … kérem vissza az eredeti beállítást”): a DŐLÉS az EREDETI –
               a szél okozta dőlés és a régi, lassú oldalirányú ringás változatlanul; a nehéz-test modellből (rwHullMotion) csak a bólintás és az emelkedés jön. */
            double rockK = clamp(1.25 - S.v / 8, .28, 1.25);
            BS.heel += Math.sin(W.t * .83 + 1.3) * .03 * rockK + Math.sin(W.t * 1.37) * .012 * rockK;
            S.boat.position.y = hm[0] + slamE * 2;
            S.boat.userData.Get<Action<double>>("update")(dt);
            PM(4);
            /* permet: GPU-részecskék a tó terében (05x) */
            try { rwSprayTick(dt); } catch (Exception e) { if (W.debug) console.warn("permet", e); }
            PM(5);
            /* a kormányos helye „lehorgonyozva”: a dőlés/bólintás/hullámzás a kormány körül forgatja a hajót, nem a láb alól húzza ki –
               így a kerék mindig a kéz ügyében marad, a fedélzet nem csúszik el (kényelmesebb, kevésbé émelyítő) */
            vrRootPlace(dt);   /* (05zd) a kormányos helye lehorgonyozva + a kis hajó ülése + a bemérés; 19:52 (tulajdonos): a hajó dőlése NE forgassa a nézőpontot – visszavonva */
            PM(6);
            /* legénység: a szél felőli oldalra ül (forduláskor átmászik) */
            S.crewSide = S.crewSide == null ? -side : S.crewSide + (-side - S.crewSide) * Math.min(1, dt * .9);
            S.ck.Get<List<VrCrew>>("crew").forEach((c, i) =>
            {
                var s = S.ck.Get<Func<double, VrSh>>("sh")(c.u); double cs = S.crewSide.Value; c.g.position.set(cs * (s.hb - .55), s.y - .02, s.z); double ry = cs > 0 ? Math.PI / 2 : -Math.PI / 2; c.g.rotation.y = ry; c.g.rotation.z = Math.sin(W.t * 2 + i) * .02;
                if (c.up == null) return; double t = W.t + c.ph, U = clamp(or_(S.aws, 6) / 8, .35, 1.4);
                /* kihajolás a dőléssel, lélegzés; a fej körbenéz (vitorla – bója – ellenfél), néha bólint */
                c.up.rotation.x = -.12 - clamp(Math.abs(or_(S.heel, 0)) * 1.1, 0, .45) + .02 * Math.sin(t * 1.3); c.up.rotation.z = .03 * Math.sin(t * .9);
                c.hg.rotation.y = .55 * Math.sin(t * .37) + .25 * Math.sin(t * .83 + 1.7); c.hg.rotation.x = .12 + .1 * Math.sin(t * .51 + .6);
                /* a kezek a szkótát húzzák-engedik */
                c.arms.forEach((a2) => { double w = Math.sin(t * 1.6 + a2.sd * .8); a2.shd.rotation.x = -.5 + .14 * w; a2.el.rotation.x = -.9 - .2 * w; });
                /* a haj és a gallér a látszólagos szélben lobog: a szél a hajó orra és a szél felőli oldal felől jön → hátra és a szél alá fúj */
                _wv.set(-cs * .55, .0, -1).normalize().applyAxisAngle(_ty, -ry - c.hg.rotation.y);   /* szélirány a fej helyi terében */
                c.strands.forEach((q, k2) =>
                {
                    double fl = Math.sin(t * (6.5 + q.k * 3) + q.ph + k2), fl2 = Math.sin(t * (4.1 + q.k * 2) + q.ph * 1.7);
                    _wb.set(_wv.x + .3 * fl * U, -.55 / (.4 + U) + .28 * fl2 * U, _wv.z).normalize(); q.m.quaternion.setFromUnitVectors(_tz, _wb);
                });
                if (c.hair != null) { try { Dyn((Delegate)_gv(c.hair, "tick"), t, _wv, U); } catch (Exception) { } }
                c.collar.rotation.x = -.5 - .35 * U * (.6 + .4 * Math.sin(t * 9.3));
            });
            PM(7);
            /* környezet a hajó körül */
            S.env.rotation.y = S.b; S.far.rotation.y = S.b;
            S.env.position.set(-S.x, 0, -S.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), S.b);
            /* VÍZ 2.0: a víz a hajóhoz igazodik (folytonosan), a hullámidő közös a ringással, a szélmező sodródik (05x: rwUpdate) */
            PM(8);
            rwUpdate(dt);
            PM(9);
            S.wake.push(S.x, S.z, Math.atan2(fx, fz), S.v, dt);   /* (a JS 6. paramétere – .05 – a push-ban nem használt) */
            S.gulls.Get<Action<double, double, double>>("tick")(dt, S.x, S.z);
            PM(10);
            try { rwFloatTick(dt); } catch (Exception) { }   /* 2026-11-15: a bóják, a rendezőhajó és a nézőhajók a valódi hullámokon ringanak (05z) */
            PM(11);
            /* verseny-állapot */
            S.t += dt; if (S.net != null && S.net.startAt != 0) S.t = (Date.now() - S.net.startAt) / 1000 - 45;
            /* 2026-11-15 (szakértői jelentés F.4 – SZABÁLYOS RAJTELJÁRÁS, RRS 26): figyelmeztető jel (5 perc: osztályzászló fel, 1 hangjel) → előkészítő jel
               (4 perc: P zászló fel, 1 hangjel) → 1 perc (P le, 1 HOSSZÚ hangjel) → rajt (osztályzászló le, 1 hangjel). A rövid (alap) futamon arányosan összenyomva
               (45 mp: −45 / −36 / −9 / 0), valódi időben localStorage zephyr-rajt-valodi = 1 (5 perc). A kürt a rendezőhajóról, térben és késve szól (a zászló a mérvadó);
               az utolsó 10 mp-et nem sípolás, hanem halk óra-kattanás kíséri (csak segítség, nem jelzés). */
            if (S.st == "pre")
            {
                double T0 = or_(S.t0, -45); var sig = new List<(double tt, string k)> { (T0, "warn"), (T0 * .8, "prep"), (T0 * .2, "one") };
                sig.forEach((e) =>
                {
                    double tt = e.tt; string k = e.k;
                    if (S.t >= tt && !S.horns.truthy(k))
                    {
                        S.horns[k] = 1.0; if (S.t - tt > 1.5) return;
                        if (k == "warn") { cbHorn(.9, .16); S.msg = "Figyelmeztető jel – osztályzászló fel" + (T0 < -100 ? " (5 perc)" : ""); }
                        if (k == "prep") { cbHorn(.9, .16); S.msg = "Előkészítő jel – P zászló fel" + (T0 < -100 ? " (4 perc)" : ""); }
                        if (k == "one") { cbHorn(2.2, .17); S.msg = "Egy perc jel – P zászló le, hosszú hangjel" + (T0 < -100 ? "" : " (rövidített rajt)"); }
                        S.msgT = 4;
                    }
                });
                for (int kc = 10; kc >= 1; kc--) if (S.t >= -kc && !S.horns.truthy("c" + Js.str(kc))) { S.horns["c" + Js.str(kc)] = 1.0; if (S.t + kc < .5) vrTick2(kc <= 3); }
                if (S.t >= 0)
                {
                    S.st = "race"; cbHorn(1.2, .2); hapt(.6, 120);
                    /* korai rajt (OCS): a rajtjelkor a vonal pálya felőli oldalán vagy → egyéni visszahívás, vissza kell menni a vonal mögé */
                    S.started = false; S.pen = 0; S.penAcc = 0; S.penLast = 0; S.riv.forEach((q) => { q.pen = 0; q.spinA = null; q.penLast = 0; q["_dP"] = null; });
                    if (lineSide(S) > 0) { S.ocs = 1; S.msg = "Korai rajt! X lobogó fel – fordulj vissza, és menj át újra a rajtvonalon."; S.msgT = 8; setTimeout(() => cbHorn(.5, .16), 700); }
                    else { S.msg = "RAJT! Menj át a két rajtbója KÖZÖTT, aztán irány az 1. bója"; S.msgT = 6; }
                    S.guideT = W.t + 12;
                }
            }
            /* 2026-11-12 01:49 (tulajdonos: „ha nem a két rajtbója között halad el a hajó a rajtnál, az hibás rajt – vissza kell fordulnia, és szabályosan rajtolnia; addig nem számít rajtnak”):
               a rajt CSAK akkor érvényes, ha a hajó a rajtjel után a két bója KÖZÖTT lépi át a vonalat a pálya felé. Aki a bóján kívül kerüli meg a vonalat, annak vissza kell mennie
               a vonal mögé, és a két bója között újra átmennie – rád és az ellenfelekre egyformán. Amíg nincs érvényes rajt, a bójakerülés sem számít. */
            if (S.st == "race" && !S.started && S.ocs == 0 && S.prevSide != null)
            {
                double ls = lineSide(S);
                if (S.prevSide <= 0 && ls > 0) { if (inGate(S)) { S.started = true; } else { S.ocs = 1; S.msg = "⚠ HIBÁS RAJT! Nem a két rajtbója között mentél át – fordulj vissza a vonal mögé, és rajtolj a két bója KÖZÖTT."; S.msgT = 9; beep(); setTimeout(beep, 250); } }
                else if (ls > 8 && !inGate(S)) { S.ocs = 1; S.msg = "⚠ HIBÁS RAJT! Megkerülted a rajtvonalat – fordulj vissza, és menj át a két bója KÖZÖTT."; S.msgT = 9; beep(); }
            }
            if (S.st == "race" && S.ocs != 0) { double ls = lineSide(S); if (S.ocs == 1 && ls <= 0) S.ocs = 2; else if (S.ocs == 2 && ls > 0) { if (inGate(S)) { S.ocs = 0; S.started = true; S.msg = "✓ Szabályos rajt – irány az 1. bója"; S.msgT = 5; horn(.3, .1); } else { S.ocs = 1; S.msg = "⚠ Megint nem a két bója között mentél át – vissza a vonal mögé!"; S.msgT = 7; beep(); } } }
            /* bójakerülés: a bója 26 m-es körén belül; a bója bal kéz felől maradjon (a hajó a bója jobbján halad el) */
            if (S.st == "race" && S.fin == null && S.ocs == 0 && S.started)
            {
                if (S.next < S.marks.Count)
                {
                    var m = S.marks[S.next]; double d = Math.hypot(m.x - S.x, m.z - S.z); int rc = vrRoundCheck(S, S.next);
                    if (d < 45) S.nearMk = S.next + 1;
                    if (rc == 1 && KEK.on && S.C.kek && S.next == S.marks.Count - 1) { S.next++; kekStageDone(); }   /* Kékszalag: a szakaszkapu (05zc) */
                    else if (rc == 1) { var mk = S.marks[S.next]; S.next++; S.nearMk = 0; S.guideT = W.t + 10; uiSnd("success"); S.msg = S.next < S.marks.Count ? "✓ " + vrMkName(mk, S.next - 1) + " " + (mk.gate != null ? "– átmentél" : "megkerülve") + " – jöhet: " + vrMkName(S.marks[S.next], S.next) + " (" + vrMkHow(S.marks[S.next]) + ")" : "✓ Utolsó jel teljesítve – irány a befutó: a két bója KÖZÖTT!"; S.msgT = 5; S.wrongT = 0; }
                    else if (rc == -1 && (S.wrongT == 0 || W.t - S.wrongT > 6)) { S.wrongT = W.t; var mk = S.marks[S.next]; S.msg = mk.gate != null ? "⚠ Rossz irányban mentél át a kapun! Fordulj vissza, és a pálya irányában menj át a két bója KÖZÖTT" : mk.sd == -1 ? "⚠ Rossz irány! Ezt a bóját JOBB kéz felől kell megkerülni – fordulj vissza, és kerüld meg az óramutató járásával egyezően" : "⚠ Rossz irány! A bóját BAL kéz felől kell megkerülni – fordulj vissza, és kerüld meg az óramutatóval ellentétesen"; S.msgT = 6; S.guideT = W.t + 12; beep(); }
                    else if (S.nearMk == S.next + 1 && d > 80) { S.nearMk = 0; S.msg = "⚠ Nem teljesítetted: " + vrMkName(m, S.next) + " (" + vrMkHow(m) + ")! Vissza kell menned – enélkül nincs érvényes futam."; S.msgT = 7; S.guideT = W.t + 15; beep(); setTimeout(beep, 250); }
                }
                else if (crossLine(S) && S.pen > 0) { S.msg = "⚠ ÉRVÉNYTELEN BEFUTÓ! Még " + Js.str(S.pen) + " büntetőforduló (360°) hátravan – tedd meg, aztán fuss be újra."; S.msgT = 9; beep(); setTimeout(beep, 250); }
                else if (crossLine(S)) { S.fin = S.t; S.res.push(JsObj.of("n", VRR.meName, "t", S.t, "me", true)); cbHorn(.6, .2); vrApplause(4.5); S.msg = "BEFUTÓ!"; S.msgT = 6; }
            }
            S.prevSide = lineSide(S); vrTackState(S);
            PM(12);
            /* ellenfelek: a regatta mesterséges intelligenciája (cirkálás laylinig, hátszélben jibbelés), bóják bal kéz felől */
            if (S.lvl != 0) S.riv.forEach((r) => vrRivalTick(r, dt)); else vrTutTick(dt);
            PM(13);
            if (S.st == "race" && (S.lvl != 0 ? S.res.Count == S.riv.Count + 1 : S.fin != null) && S.doneT == 0) { S.doneT = S.t; vrFinish(); }
            /* (2026-11-14: a „5 perccel az ellenfelek után feladtad” szabály helyett IDŐLIMIT van – vrExtTick) */
            S.msgT = Math.max(0, or_(S.msgT, 0) - dt);
            /* a következő bója jelzése */
            VrPt tgt = S.ocs == 1 ? new VrPt { x = (C.line.a.x + C.line.b.x) / 2 - C.u[0] * 30, z = (C.line.a.z + C.line.b.z) / 2 - C.u[1] * 30 } : S.next < S.marks.Count ? new VrPt { x = S.marks[S.next].x, z = S.marks[S.next].z } : finMid();
            {
                VrPt lineMid = S.st == "pre" || S.ocs != 0 ? new VrPt { x = (C.line.a.x + C.line.b.x) / 2, z = (C.line.a.z + C.line.b.z) / 2 } : finMid(); bool isGate = S.st == "pre" || S.ocs != 0 || S.next >= S.marks.Count;
                courseTick(dt, isGate ? lineMid : tgt, new VrPt { x = S.x, z = S.z }, isGate, !isGate);
            }   /* az útvonal mindig a hajódtól indul */
            S.arrow.visible = S.fin == null && S.next < S.marks.Count && S.st != "pre" && S.ocs == 0; S.arrow.position.set(tgt.x, .25, tgt.z); S.arrow.children.forEach((m) => { m.material.opacity = .5 + .3 * Math.sin(W.t * 3); }); if (S.arrowRing != null) { S.arrowRing.rotation.y = W.t * .55; S.arrowRing.material.opacity = .8 + .18 * Math.sin(W.t * 4); }
            S.beam.position.set(tgt.x, 30, tgt.z); S.beam.visible = S.fin == null && Math.hypot(tgt.x - S.x, tgt.z - S.z) > 35;   /* közel már a vízen lévő nyíl mutat */ S.beamLbl.visible = false; S.beamLbl.position.set(tgt.x, 14 + Math.sin(W.t * 1.5) * .4, tgt.z);
            { double dl = Math.hypot(tgt.x - S.x, tgt.z - S.z), kk = clamp(dl * .06, 5, 18); S.lblAr = or_(S.lblAr, S.beamLbl.scale.y / S.beamLbl.scale.x); S.beamLbl.scale.set(kk, kk * S.lblAr, 1); S.beamLbl.position.y = 6 + kk * .6; }
            S.beamLbl.userData.Get<Action<List<string>>>("set")(S.ocs == 1 ? new List<string> { "KORAI RAJT", "vissza a rajtvonal mögé" } : S.ocs == 2 ? new List<string> { "RENDBEN", "most lépd át újra a vonalat" } : S.next < S.marks.Count ? new List<string> { vrMkName(S.marks[S.next], S.next), Js.str(Math.round(Math.hypot(tgt.x - S.x, tgt.z - S.z))) + " m · " + vrMkHow(S.marks[S.next]) } : new List<string> { "BEFUTÓ", C.fin != null ? "a két célbója között át" : "a rajtvonalon át" });
            {
                var fl = S.cb.userData.Get<List<THREE.Object3D>>("flags"); if (fl != null) { double T0 = or_(S.t0, -45); fl[0].visible = S.st == "pre" && S.t >= T0 * .8 && S.t < T0 * .2; fl[1].visible = S.st == "pre"; fl[2].visible = S.st != "done"; if (fl.Count > 3 && fl[3] != null) fl[3].visible = S.ocs != 0; }
                S.cdL.visible = S.st == "pre" || (S.st == "race" && S.t < 4); S.cdL.position.set(S.cb.position.x, 13 + Math.sin(W.t * 2) * .2, S.cb.position.z); S.cdL.userData.Get<Action<List<string>>>("set")(S.st == "pre" ? new List<string> { "RAJT", mmss(S.t) } : new List<string> { "RAJT!", "jó versenyt!" });
            }
            S.lineM.material.opacity = S.st == "pre" || (C.fin == null && S.next >= S.marks.Count) ? .5 + .2 * Math.sin(W.t * 3) : .15;
            if (S.finM != null && C.fin != null) S.finM.material.opacity = S.started && S.next >= S.marks.Count && S.fin == null ? .55 + .25 * Math.sin(W.t * 3) : .3;
            PM(14);
            /* hangok */
            vrSfx(dt, aws);
            AU.set("rush", clamp((S.v - .8) / 4.5, 0, 1.25) * .11, .4); AU.set("wind", Math.pow(clamp(aws / (14 * KN), 0, 1.2), 1.5) * .07, .6); AU.set("water", .035, 1);
            /* „SZÉL A FÜLÖN” (szakértői jelentés F.2): a szél zúgása a látszólagos szél irányából szól, a fejhez képest – ha a szél felé fordulsz, mindkét fülön egyforma
               (a versenyzők a valóságban is így „néznek szelet”); rohamban erősebb és élesebb */
            if (AU.windPan != null)
            {
                try
                {
                    var R = W.root; var q = new THREE.Quaternion(); var cam = T.sceneEl.camera; var cq = new THREE.Quaternion(); R.getWorldQuaternion(q); cam.getWorldQuaternion(cq);
                    var d = new THREE.Vector3(aw[0], 0, aw[1]).normalize().applyQuaternion(q).applyQuaternion(cq.invert()); AU.windPan.pan.setTargetAtTime(clamp(d.x * .85, -.85, .85), T.ac().currentTime, .15);
                    if (AU.wind != null) AU.wind.f.frequency.setTargetAtTime(600 * (S.gk > 1.08 ? 1.35 : 1) * (d.z < 0 ? 1.15 : 1), T.ac().currentTime, .4);
                }
                catch (Exception) { }
            }
            PM(15);
            /* 2026-11-11: a vízen és a levegőben NINCS több tábla, felirat, keringő jel, festett nyíl – csak a fényoszlop a következő célnál és a rajt-/célvonal két oszlopa */
            {
                var M = S.CM != null ? S.CM.Get<CourseMarks>("cm") : null; if (M != null) { M.orbit.visible = false; M.sign.visible = false; if (M.gateL != null) M.gateL.visible = false; M.chev.visible = false; (M.garrows ?? new List<THREE.Mesh>()).forEach((m) => { m.visible = false; }); }
                S.arrow.visible = false; S.beamLbl.visible = false; S.beam.visible = S.fin == null;
                bool gateNow = S.st == "pre" || S.ocs != 0 || !S.started || S.next >= S.marks.Count; double dl = Math.hypot(tgt.x - S.x, tgt.z - S.z);
                if (S.beam2 != null) { S.beam2.visible = gateNow && S.fin == null; if (gateNow && S.ocs != 1) { bool fg = C.fin != null && S.started && S.next >= S.marks.Count && S.fb != null; var p1 = fg ? S.fb[0] : S.pin; var p2 = fg ? S.fb[1] : S.pin2; S.beam.position.set(p1.position.x, 30, p1.position.z); S.beam2.position.set(p2.position.x, 30, p2.position.z); } }
                try { vrRIconTick(gateNow, dl); } catch (Exception e) { if (W.debug) console.warn("kerülési nyíl", e); }
            }
            PM(16);
            S.instT = or_(S.instT, 0) - dt; S.awa = awa; S.aws = aws; S.twa = twa; S.tgt = tgt;
            if (S.instT <= 0) { S.instT = .3; _instPh = 1; double q1 = _pmSw.Elapsed.TotalMilliseconds; vrInstruments(); UPDn("műszer", _pmSw.Elapsed.TotalMilliseconds - q1); }
            else if (_instPh >= 1 && _instPh <= 3) { int ph = _instPh; _instPh++; double q1 = _pmSw.Elapsed.TotalMilliseconds; vrChart(ph); UPDn("térkép" + ph, _pmSw.Elapsed.TotalMilliseconds - q1); }
            else if (_instPh == 4) { _instPh = 0; double q1 = _pmSw.Elapsed.TotalMilliseconds; vrInstrumentsMast(); UPDn("árbockijelző", _pmSw.Elapsed.TotalMilliseconds - q1); }
            PM(17);
            { double q0 = _pmSw.Elapsed.TotalMilliseconds; vrExtTick(dt); UPDn("ext", _pmSw.Elapsed.TotalMilliseconds - q0); q0 = _pmSw.Elapsed.TotalMilliseconds; vrBtnTick(dt); UPDn("btn", _pmSw.Elapsed.TotalMilliseconds - q0); q0 = _pmSw.Elapsed.TotalMilliseconds; vrRecTick(dt); UPDn("rec", _pmSw.Elapsed.TotalMilliseconds - q0); }
            PM(18);
            W.panelDirty = or_(W.panelDirty, 0) + dt;
        }

        // ====================================================================== e darab saját típusai
        /// VRR.CM – a pályajelzések (buildCourseMarks).
        public sealed class CourseMarks : JsObj
        {
            public THREE.Group orbit, gate;
            public List<THREE.Mesh> heads, posts, garrows;
            public THREE.CanvasTexture signT;
            public THREE.Sprite sign, gateL;
            public THREE.Mesh strip;
            public THREE.InstancedMesh chev;
            public string signKey;
        }
        /// VR_DIFF eleme.
        public sealed class VrDiffDef : JsObj { public string n; public double err, wind; }
        /// VRR.champ – a bajnokság állása.
        public sealed class VrChamp : JsObj { public double n; public JsObj pts; public double won; }
        /// VRR.tut – az oktató futam állapota.
        public sealed class VrTut : JsObj { public int step; public double hold; public double? sd0; public bool l, r; public int? shown; }
        /// FIST – az ökölkövetés beállításai.
        public sealed class FistCfg : JsObj { public double REACH, MINC, BETA, DC, JUMP0, JUMPV, HOLD, STALE, TAKE; }
        /// Egy ököl-fogás állapota (fistNew).
        public sealed class FistGrab : JsObj
        {
            public bool fist, tiller, ray;
            public string key;
            public double s, t0, ax, az;
            public List<double[]> q;
            public double xr, xr1, nz, tc, tcp, xm, xp, f, f2, fv, vd, m, lk, sl, r0, armed, x0, wa0;
            public double? wl;
            public double st, jH, jRef, jStep, pl;
            public List<double[]> hh;
            public double bad, badT, off, fz, g, gp, weak, arm, actT;
            /// A régi kerékfogás mezői (az ökölfogásnál null).
            public VrWheel w;
            public List<double[]> hist;
        }
        /// VRR.rgrab – a kerék sugaras fogása (kontrollerrel).
        public sealed class VrRGrab : JsObj { public VrWheel w; public double a; public string key; public bool ray; }
        /// vrRule eredménye.
        public sealed class VrRuleRes : JsObj { public VrBoat keep; public int n; }
        /// vrHullGap eredménye.
        public sealed class VrHullGapRes : JsObj { public double d, nx, nz, ta, tb; }
        /// VR_HYD – a hajó vízellenállásának adatai.
        public sealed class VrHydDef : JsObj { public double m, add, Lwl, Sw, rho, nu, k1; public List<double[]> rr; }
        /// A kerülési nyíl festett útja.
        public sealed class RIconPath : JsObj { public List<double> P, acc; public double len; }
        /// VRR.wx – a változó szél eseményei.
        public sealed class VrWx : JsObj { public List<VrWxShift> sh; public List<VrWxGust> gu; public double ph, tr; }
        public sealed class VrWxShift : JsObj { public double t, d, a; }
        public sealed class VrWxGust : JsObj { public double t, d, k, a; }
        /// VRR.sp – a spinakker-jelenet állapota.
        public sealed class VrSpinSt : JsObj { public string st; public double t, h0, f0, s0; public double? fk; }
    }
}
