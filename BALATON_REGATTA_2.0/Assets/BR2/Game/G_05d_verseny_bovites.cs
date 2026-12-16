// FILE: Assets/BR2/Game/G_05d_verseny_bovites.cs
using System;
using System.Collections.Generic;
using System.Linq;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/D. A VERSENY BŐVÍTÉSEI (2026. nov. 14., a tulajdonos 16 pontos listája)
           1–2. változatos, tiszta rajt; a rajt előtt is teljes sebesség      3. a befutó után azonnal „Tovább”     4. időlimit (a várható idő háromszorosa)
           6. LAVÓR – szélcsendes foltok a vízen (balatoni vitorlás szóhasználat: „a fodrozódó víz valamelyik részén látható sima vízfelület, a helyi szélcsend tükre”;
              a Kékszalag-beszámolók szerint a hajók „lavórba kerülnek és nagyon lelassulnak”, főleg a part alatt és a medencék közepén) – a szél ott 25–55%-ra esik,
              a víz sima, tükröző, hullámtalanabb; a foltok lassan sodródnak a széllel, és idővel elhalnak, máshol újak jönnek.
           7. a háttérben valódi balatoni part, futamonként más helyszín      10. játékosnév a grószon      14. kidolgozott nézőhajók, integető emberek, ütközéskor elesnek, kiabálnak
           15–16. választható hajóosztály (05c) */
        /* ---------------------------------------------------------------- játékos-profil (név, fénykép) és a választott hajó */
        public static VrProf vrProfile()
        {
            try
            {
                var p = JSON.parse<VrProf>(or_(localStorage.getItem("zephyr-jatekos"), "null"));
                if (p != null)
                {
                    if (!Js.truthy(p.id)) { p.id = "j" + JsMath.random().toString(36).slice(2, 10); localStorage.setItem("zephyr-jatekos", JSON.stringify(p)); }
                    return p;
                }
            }
            catch (Exception) { }
            var p2 = new VrProf { id = "j" + JsMath.random().toString(36).slice(2, 10), name = "", photo = "" };
            try { localStorage.setItem("zephyr-jatekos", JSON.stringify(p2)); } catch (Exception) { }
            return p2;
        }
        public static void vrProfileSave(VrProf p)
        {
            try { localStorage.setItem("zephyr-jatekos", JSON.stringify(p)); }
            catch (Exception)
            {
                try { var q = new VrProf { id = p.id, name = p.name, photo = "" }; localStorage.setItem("zephyr-jatekos", JSON.stringify(q)); } catch (Exception) { }
            }
        }
        public static string vrClsId()
        {
            try { var v = localStorage.getItem("zephyr-hajo"); if (v != null && BOATCLS.get(v) != null) return v; } catch (Exception) { }
            return "zephyr";
        }
        public static double vrCs() { return (VRR.cls ?? BOATCLS["zephyr"]).cs; }
        /* a verseny felépítése előtt: hajóosztály, méretarány, a játékos neve */
        public static void vrClassPre()
        {
            var S = VRR; S.cls = boatCls(or_(S.forceCls, vrClsId())); S.kz = JsMath.max(.38, S.cls.half / 6); var pr = vrProfile(); S.prof = pr;
            S.meName = (Js.truthy(pr.name) ? pr.name : "Zephyr") + " (te)";
        }
        /* az ellenfelek hajómodellje: a választott osztályból (egyforma hajók versenye) */
        public static THREE.Object3D vrRivalModel(JsObj o, int i)
        {
            var id = or_(o.str("mcls"), VRR.cls.id);
            if (id == "zephyr") { var g = makeBoat(JsObject.assign(new JsObj { ["detail"] = 0.0, ["crew"] = 3.0 }, o)); g.scale.setScalar(VR_SC * .96); try { vrBake(g); } catch (Exception) { } return g; }
            var pal = new[] { new[] { "#ffffff", "#1f5fa8" }, new[] { "#fff6d6", "#f2b233" }, new[] { "#e9f3ea", "#2e7d32" }, new[] { "#f4f4f0", "#c62828" } }[i % 4];
            return makeClassBoat(id, new JsObj
            {
                ["num"] = o["num"], ["hull"] = id == "finn" ? new[] { "#f6f3ea", "#dfe9f2", "#2b3a4a", "#f1e7d0" }[i % 4] : pal[0], ["boot"] = pal[1], ["stripe"] = pal[1], ["crew"] = 2.0, ["seed"] = (double)(i + 1), ["spin"] = o["spin"],
                ["pink"] = new[] { "#ff7eb6", "#ff9ec8", "#ff6fa8", "#ffa3cf" }[i % 4], ["braC"] = new[] { "#7fd3ff", "#b6f27a", "#ffd166", "#c8a2ff" }[i % 4], ["name"] = id == "flamingo" ? o["name"] : null,
                ["towel"] = new List<List<string>> { new List<string> { "#1f5fa8", "#ffffff", "#7fd3ff" }, new List<string> { "#f2b233", "#ffffff", "#e2483d", "#ffffff" }, new List<string> { "#2e7d32", "#ffffff", "#f2b233" }, new List<string> { "#c62828", "#ffffff" } }[i % 4],
                ["top"] = new[] { "#2a6fb5", "#e0a020", "#2e7d32", "#c62828" }[i % 4], ["vestC"] = pal[1]
            });
        }
        /* a saját hajó, ha nem a Zephyr: a nagy hajó (és kokpitja) láthatatlan marad – a fizika, a kormány, a műszerek ugyanazok –, a kis hajó a helyén úszik */
        public static void vrClassBuild()
        {
            var S = VRR; var id = S.cls.id; S.pb = null;
            if (id == "zephyr") return;
            S.boat.visible = false;
            Func<string> steerF = () => { try { return or_(localStorage.getItem("zephyr-kormany"), "bot"); } catch (Exception) { return "bot"; } };
            var pb = makeClassBoat(id, new JsObj
            {
                ["full"] = true, ["steer"] = steerF(), ["zephyr"] = id == "j420" || id == "finn", ["name"] = or_(S.prof.name, ""), ["num"] = "HUN " + Js.str(7 + (S.prof.id.charCodeAt(2) % 80)),
                ["crew"] = id == "j420" ? 1.0 : 0.0, ["seed"] = 9.0, ["hull"] = id == "finn" ? "#f6f3ea" : null
            }); W.root.add(pb); S.pb = pb;
            /* fedélzeti térkép (a nagy hajó taktikai kijelzője) a kis hajó fedélzetén, a kormányos előtt */
            if (S.ck != null && S.ck.Get<THREE.Texture>("chartT") != null)
            {
                var c = (HtmlElement)S.ck.Get<THREE.Texture>("chartT").image; // BR2-TODO: JS chartT._canvas – itt a textúra képe (ugyanaz a vászon)
                double w = id == "flamingo" ? .34 : id == "tutaj" ? .3 : .5, h = w * c.height / (double)c.width;
                var pl = mesh(new THREE.PlaneGeometry(w, h), basic(new THREE.MatParams { map = S.ck.Get<THREE.Texture>("chartT"), side = THREE.DoubleSide }), pb.userData.Get<THREE.Object3D>("body")); var at = pb.userData.Get<THREE.Vector3>("chartAt");
                /* 2026-11-14 (tulajdonos: „a műszer nem felém mutat”): a kijelző a kormányos szeme felé néz (eddig hátulról, tükrözve látszott) */
                pl.position.set(at.x, at.y + h * .5 * .6, at.z); { var eye = pb.userData.Get<THREE.Vector3>("seat").clone().add(new THREE.Vector3(0, .95, 0)); var M4 = new THREE.Matrix4().lookAt(eye, pl.position, new THREE.Vector3(0, 1, 0)); pl.quaternion.setFromRotationMatrix(M4); } S.pbChart = pl; vrPodBtns(pl, w * .95, -h / 2 - w * .1, .012, double.NaN); /* JS: hk nincs megadva (undefined) */
                if (pb.userData.truthy("toyChart"))
                { /* flamingó: felfújható, rózsaszín „úszógumi” keret, sárga sarokbogyókkal */
                    var pk = std(new THREE.MatParams { color = "#ff6fae", roughness = .35 }); var ye = std(new THREE.MatParams { color = "#ffd21a", roughness = .3 });
                    new List<(double x, double y, double L, bool hor)> { (0, h / 2 + .03, w + .1, true), (0, -h / 2 - .03, w + .1, true), (w / 2 + .03, 0, h + .02, false), (-w / 2 - .03, 0, h + .02, false) }.forEach(e => { var c2 = mesh(new THREE.CapsuleGeometry(.035, e.L, 6, 12), pk, pl); c2.position.set(e.x, e.y, -.02); if (e.hor) c2.rotation.z = JsMath.PI / 2; });
                    new List<(double sx, double sy)> { (-1, -1), (1, -1), (-1, 1), (1, 1) }.forEach(e => { var b = mesh(new THREE.SphereGeometry(.045, 12, 10), ye, pl); b.position.set(e.sx * (w / 2 + .03), e.sy * (h / 2 + .03), -.01); });
                    var bk = mesh(new THREE.BoxGeometry(w + .04, h + .04, .02), std(new THREE.MatParams { color = "#ffd6ea", roughness = .5 }), pl); bk.position.z = -.03;
                }
                else if (pb.userData.truthy("cocoChart"))
                { /* tutaj: kókuszdió-műszer – a kijelző egy félbevágott kókuszhéjban, rostos peremmel */
                    var ct = canvasTex(128, 64, (g2, w2, h2) => { g2.fillStyle = "#5e3b1d"; g2.fillRect(0, 0, w2, h2); for (int k = 0; k < 500; k++) { g2.strokeStyle = $"rgba({Js.str(150 + JsMath.random() * 60)},{Js.str(105 + JsMath.random() * 40)},{Js.str(55 + JsMath.random() * 30)},.5)"; g2.beginPath(); double x = JsMath.random() * w2, y = JsMath.random() * h2; g2.moveTo(x, y); g2.lineTo(x + JsMath.random() * 6 - 3, y + 4 + JsMath.random() * 8); g2.stroke(); } });
                    var shell = new THREE.SphereGeometry(JsMath.max(w, h) * .62, 20, 12, 0, TAU, 0, JsMath.PI / 2); shell.rotateX(-JsMath.PI / 2); shell.scale(1, h / w * 1.05 + .15, .55); var sm = mesh(shell, std(new THREE.MatParams { map = ct, roughness = 1, side = THREE.DoubleSide }), pl); sm.position.z = -.012;
                    var rim = new THREE.TorusGeometry(JsMath.max(w, h) * .62, .014, 6, 28); rim.scale(1, h / w * 1.05 + .15, 1); mesh(rim, std(new THREE.MatParams { color = "#f1ead6", roughness = .7 }), pl).position.z = -.008;   /* a kókusz fehér húsa a vágott peremen */
                    for (int k = 0; k < 24; k++) { double a = k / 24.0 * TAU; var st = new THREE.ConeGeometry(.008, .05 + JsMath.random() * .04, 4); var m2 = mesh(st, std(new THREE.MatParams { color = k % 2 != 0 ? "#8a5a2e" : "#a8743c", roughness = 1 }), pl); m2.position.set(JsMath.cos(a) * JsMath.max(w, h) * .64, JsMath.sin(a) * JsMath.max(w, h) * .64 * (h / w * 1.05 + .15), -.03); m2.rotation.z = a - JsMath.PI / 2; }
                }
                else { var fr = mesh(new THREE.BoxGeometry(w + .04, h + .04, .02), std(new THREE.MatParams { color = "#1d232b", roughness = .5 }), pl); fr.position.z = -.012; }
            }
            /* a nagy hajóra tett tábla a kis hajó fölé kerül */
            if (S.msgL != null) { if (S.msgL.parent != null) S.msgL.parent.remove(S.msgL); W.root.add(S.msgL); S.msgL.scale.multiplyScalar(.6); }
            if (S.helpL != null) { if (S.helpL.parent != null) S.helpL.parent.remove(S.helpL); W.root.add(S.helpL); S.helpL.scale.multiplyScalar(.6); }
            S.tiller = true;   /* kis hajón mindig botkormány (a kerék nem értelmezhető) */
            vrClassTick(0);
        }
        /* minden képkockán: a kis hajó a nagy hajó mozgásállapotát veszi át, a néző a kormányos helyén ül */
        public static readonly THREE.Vector3 _sv = new THREE.Vector3();
        public static void vrClassTick(double dt)
        {
            var S = VRR; var pb = S.pb; if (pb == null) return; var BS = S.boat.userData.Get<JsObj>("S"); var PS = pb.userData.Get<JsObj>("S");
            if (PS["scare"] != null && dt > 0) { if (S._vPrev != null && S._vPrev - S.v > .6 && S._vPrev > 1) PS["scare"] = 1.6; S._vPrev = S.v; }   /* ütközés (hirtelen lassulás): a kókusz megijed */
            PS["side"] = BS["side"]; PS["awa"] = BS["awa"] != null ? BS["awa"] : S.awa; PS["aws"] = BS["aws"] != null ? BS["aws"] : S.aws; PS["rud"] = S.wa / WA_MAX;
            /* 2026-11-16: a kis hajó a SAJÁT méretével és tömegével ring a hullámokon (05z rwHullMotion): a dingi és a flamingó a rövid fodrot is érzi, a tutaj lomhábban */
            var hmL = rwHullMotion(S.hmL ?? (S.hmL = new JsObj()), S.x, S.z, S.b, JsMath.max(1.6, S.cls.half * 2), S.cls.id == "tutaj" ? 2.4 : S.cls.id == "flamingo" ? 1.2 : 1.55, dt, rwHullP(S.cls.id));
            PS["pitch"] = -hmL[1];
            PS["heel"] = or_(BS.num("heel", 0), 0.0) * (S.cls.id == "finn" || S.cls.id == "j420" ? .55 : S.cls.id == "tutaj" ? 1 : S.cls.id == "flamingo" ? .9 : .35);   /* 2026-11-16 03:06: a dőlés az eredeti (tulajdonos) */   /* a tutaj pontosan úgy dől, mint a nagy hajó */
            double spT = S.sp != null && (S.sp.st == "fly" || S.sp.st == "pop" || S.sp.st == "spread") ? 1 : 0; double psSpin = or_(PS.num("spin", 0), 0.0); PS["spin"] = psSpin + (spT - psSpin) * JsMath.min(1, dt * .8);
            double lift = S.cls.id == "finn" || S.cls.id == "j420" ? .1 : 0; pb.position.set(0, hmL[0] + lift, 0);   /* a könnyű dingi magasabban úszik: a padlója a víz fölött */ pb.rotation.set(0, JsMath.PI, 0); pb.userData.Get<Action<double>>("update")(dt);
            /* a néző helye: a kormányos ülése (VR), vagy kicsit mögötte és fölötte (2D – így a hajó is látszik) */
            pb.updateMatrix(); var bdy = pb.userData.Get<THREE.Object3D>("body"); if (bdy != null) { _sv.copy(pb.userData.Get<THREE.Vector3>("seat")).multiply(bdy.scale).add(bdy.position).applyMatrix4(pb.matrix); } else _sv.copy(pb.userData.Get<THREE.Vector3>("seat")).applyMatrix4(pb.matrix);   /* 19:52 (tulajdonos): a nézőpont NEM követi a dőlést (a 18:39-es változás visszavonva) */
            bool ph = !T.inVR && (document.documentElement.dataset.str("device") == "phone" || window.innerHeight > window.innerWidth * 1.15);
            if (T.inVR) { double lift2 = vrSeatLift(); W.root.position.set(-_sv.x, lift2 - _sv.y - .05, -_sv.z); }   /* 2026-11-16: az ülés magassága a bemérésből (05zd) – bemérés nélkül a régi álló 0,5 / ülő 0 m */
            else if (Js.truthy(W.dbgEye)) W.root.position.set(-_sv.x, .5 - _sv.y - .05 - 1.65, -_sv.z);   /* teszt: a VR-ben álló kormányos szemmagassága */
            else { double back = ph ? 9.5 : 5.6, up = ph ? 3.4 : 1.75; W.root.position.set(-_sv.x, -up - _sv.y, -_sv.z - back); }   /* 2D-ben a kamera a világ y = 0 pontjában van */
            if (S.msgL != null) S.msgL.position.set(_sv.x, _sv.y + 1.9, _sv.z - 3.2);
            if (S.helpL != null) S.helpL.position.set(_sv.x - .5, _sv.y + 1.4, _sv.z - 1.6);
        }
        /* 2026-11-14 18:39 (tulajdonos: „a dőlés a nézőpontra mindig legyen kihatással a vezetőre is” – minden hajón): a világot a néző szeme körül a hajó dőlésének
           ~60%-ával elforgatjuk – a horizont megdől, a hajó a lábad alatt marad (a teljes 100% émelyítő lenne) */
        public static readonly THREE.Quaternion _rq = new THREE.Quaternion();
        public static readonly THREE.Vector3 _rp = new THREE.Vector3(), _rz = new THREE.Vector3(0, 0, 1);
        public static void vrHeelView()
        {
            var S = VRR; var own = S.pb ?? S.boat; if (own == null) return; var b = own.userData.Get<THREE.Object3D>("body"); double h = b != null ? b.rotation.z : 0, p = b != null ? b.rotation.x : 0;
            try { T.camObj.getWorldPosition(_rp); } catch (Exception) { _rp.set(0, 0, 0); } // BR2-TODO: JS T.camObj() függvény – itt tulajdonság
            _rq.setFromAxisAngle(_rz, h * .6); var qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -p * .5); _rq.multiply(qx);
            W.root.position.sub(_rp).applyQuaternion(_rq).add(_rp); W.root.quaternion.copy(_rq);
        }
        /* osztályfüggő sebesség: a polár szorzója + a nem élesen vitorlázó hajók (tutaj, flamingó) szél felé alig haladnak */
        public static double vrClsSpd(double twa) { var c = VRR.cls ?? BOATCLS["zephyr"]; double k = c.spd; if (c.up > 50) k *= clamp((twa - (c.up - 22)) / 26, .08, 1); return k; }

        /* ---------------------------------------------------------------- 1–2. VÁLTOZATOS, TISZTA RAJT
           Minden futamnál véletlen: a saját hajó helye a vonal mögött (60–125 m, a pálya egész szélességében), az iránya (jobb vagy bal csapás, félszél–bővszél,
           a vonallal közel párhuzamosan, ahogy rajt előtt a valóságban járkálnak), a sebessége. Az ellenfelek másutt, legalább 45 m-re (a méretarány szerint) és úgy,
           hogy a következő 20 mp-ben senki ne kerüljön 30 m-nél közelebb hozzád – így a futam soha nem kezdődik ütközéssel. */
        public static VrStartPlan vrStartPlace(VrCourse C)
        {
            double k = JsMath.max(.55, vrCs()), Lh = JsMath.hypot(C.line.b.x - C.line.a.x, C.line.b.z - C.line.a.z) / 2; Func<double> rnd = VRR.netRnd ?? JsMath.random;
            Func<double, double, THREE.Vector3> at = (d, s) => new THREE.Vector3(-C.u[0] * d + C.c[0] * s, 0, -C.u[1] * d + C.c[1] * s);
            Func<VrStartPos> pick = () => { double d = (60 + rnd() * 65) * k, s = (rnd() * 2 - 1) * (Lh + 55 * k); bool stb = rnd() < .5; double twa = (70 + rnd() * 55) * D2R, b = C.wf + (stb ? -1 : 1) * twa; var p = at(d, s); return new VrStartPos { x = p.x, z = p.z, b = (b + TAU) % TAU, v = (2 + rnd() * 2.5) * k }; };
            Func<VrStartPos, double, THREE.Vector3> path = (o, t) => new THREE.Vector3(o.x + JsMath.sin(o.b) * 4.5 * k * t, 0, o.z - JsMath.cos(o.b) * 4.5 * k * t);
            Func<VrStartPos, VrStartPos, bool> clear = (a, b2) => { for (double t = 0; t <= 20; t += 1) { var p = path(a, t); var q = path(b2, t); if (JsMath.hypot(p.x - q.x, p.z - q.z) < 30 * k) return false; } return JsMath.hypot(a.x - b2.x, a.z - b2.z) > 45 * k; };
            VrStartPlan best = null;
            for (int tr = 0; tr < 60; tr++)
            {
                var me = pick(); var riv = new List<VrStartPos>(); bool ok = true;
                for (int i = 0; i < 3 && ok; i++) { VrStartPos r = null; for (int q = 0; q < 40; q++) { var c = pick(); if (clear(me, c) && riv.every((o) => clear(o, c))) { r = c; break; } } if (r == null) ok = false; else riv.push(r); }
                if (ok) { best = new VrStartPlan { me = me, riv = riv }; break; }
            }
            if (best == null)
            {
                var me = new VrStartPos { x = at(90 * k, 0).x, z = at(90 * k, 0).z, b = C.wf + JsMath.PI / 2, v = 3 * k };
                best = new VrStartPlan { me = me, riv = new List<double> { -1, 1, 2 }.map((q, i) => { var p = at((70 + i * 22) * k, q * 70 * k); return new VrStartPos { x = p.x, z = p.z, b = C.wf + (i % 2 != 0 ? 1 : -1) * JsMath.PI / 2, v = 3 * k }; }) };
            }
            return best;
        }
        /* az ellenfelek rajt előtti viselkedése: a saját „sávjukban” fel-alá járnak a vonal mögött (félszélben, fordulóval / perdüléssel váltva),
           és úgy indulnak el a vonal felé, hogy a rajtjelre érjenek oda – teljes sebességgel, mint a valóságban */
        public static THREE.Vector3 vrRivalPreTarget(VrBoat r)
        {
            var S = VRR; var C = S.C; double k = JsMath.max(.55, vrCs()), Lh = JsMath.hypot(C.line.b.x - C.line.a.x, C.line.b.z - C.line.a.z) / 2;
            if (!r.extra.has("_laneSet")) { r.lane = (-.55 + r.i * .55 + (JsMath.random() - .5) * .2) * Lh; r.extra["_laneSet"] = true; }   // BR2-TODO: JS r.lane == null – itt külön jelző
            double lane = r.lane;
            var mid = new THREE.Vector3((C.line.a.x + C.line.b.x) / 2 + C.c[0] * lane, 0, (C.line.a.z + C.line.b.z) / 2 + C.c[1] * lane); double toGo = -S.t, ls = lineSide(r), dist = JsMath.hypot(mid.x - r.x, mid.z - r.z), vEst = JsMath.max(2.5, or_(r.v, 3.0));
            Func<double> hd = () => Js.truthy(r.holdDir) ? r.holdDir : 1;
            if (ls > -2 * k && toGo > 0) return new THREE.Vector3(mid.x - C.u[0] * 60 * k + C.c[0] * 30 * hd(), 0, mid.z - C.u[1] * 60 * k + C.c[1] * 30 * hd());   /* a vonal előtt van: vissza mögé */
            if (r.go || toGo <= dist / vEst + 1.2 + r.i * .6)
            {
                r.go = true;   /* indul a vonal felé, hogy kb. a rajtjelre érjen oda */
                if (ls > -6 * k && toGo > 2.5) { r.holdDir = hd(); return new THREE.Vector3(r.x + C.c[0] * r.holdDir * 60 - C.u[0] * 6, 0, r.z + C.c[1] * r.holdDir * 60 - C.u[1] * 6); }   /* túl korán ért oda: a vonallal párhuzamosan „időt húz” */
                return new THREE.Vector3(mid.x + C.u[0] * 20, 0, mid.z + C.u[1] * 20);
            }
            if (r.holdDir == 0) r.holdDir = r.i % 2 != 0 ? 1 : -1;   // BR2-TODO: JS holdDir == null – itt 0 a „nincs”
            double along = (r.x - mid.x) * C.c[0] + (r.z - mid.z) * C.c[1]; if (along * r.holdDir > 40 * k) r.holdDir = -r.holdDir;
            double dep = -55 * k; return new THREE.Vector3(mid.x + C.c[0] * r.holdDir * 70 * k + C.u[0] * dep, 0, mid.z + C.c[1] * r.holdDir * 70 * k + C.u[1] * dep);
        }

        /* ---------------------------------------------------------------- 6. LAVÓR (szélcsendes foltok) */
        /* 2026-11-15 18:43 (tulajdonos: „Legyen valósághű … úgy ábrázold, hogy élethű legyen!”): a lavór és a széllökés a 05x szélmezőjéből jön – a lavór VILÁGOS,
           TÜKÖRSIMA folt (gyenge szél, kicsit balra fordul), a széllökés SÖTÉT, FODROS folt (erősebb szél, kicsit jobbra fordul); mindkettő sodródik a széllel.
           A régi, a vízre nem látszó „időzített lökések” megszűntek. A régi hívások (vrLavGen/vrLavK/vrLavTick) ide vezetnek. */
        public static void vrLavGen(VrCourse C) { var S = VRR; S.lav = new List<object>(); S.lavMsgT = 0; S.gstMsgT = 0; try { rwRaceInit(C); } catch (Exception e) { console.warn("szélmező", e); } }
        public static double vrLavK(double x, double z) { try { return rwWindAt(x, z).k; } catch (Exception) { return 1; } }
        public static void vrLavTick(double dt)
        {
            var S = VRR; if (S.st != "race" || Js.truthy(S.fin)) return; var lw = S.lw ?? rwWindAt(S.x, S.z);
            if (lw.l > .55 && W.t - or_(S.lavMsgT, 0.0) > 25 && !(S.msgT > 0 && new RegExp("⚠").test(or_(S.msg, "")))) { S.lavMsgT = W.t; S.msg = "LAVÓR! Szélcsendes foltba futottál – a víz itt világos és tükörsima, a szél leállt. Legközelebb kerüld ki: a sima, fényes vízfoltot messziről látod."; S.msgT = 7; }
            else if (lw.g > .6 && W.t - or_(S.gstMsgT, 0.0) > 45 && !(S.msgT > 0)) { S.gstMsgT = W.t; S.msg = "SZÉLLÖKÉS! A sötét, fodros folt erősebb szelet hoz – a hajó gyorsul, a szél kicsit jobbra fordul. Keresd a sötét foltokat!"; S.msgT = 6; }
        }

        /* ---------------------------------------------------------------- 7. A PART A HÁTTÉRBEN: 2026-11-14 15:45 óta a VALÓDI Balaton (05j-verseny-balaton.js: VENUES, vrShoresSet) */

        /* ---------------------------------------------------------------- 14. NÉZŐHAJÓK: kidolgozott motoros jachtok, tagolt (integető) emberekkel; soha nincsenek a pályán;
           nekik is neki lehet menni – ilyenkor a rajtuk állók elesnek, és kiabálnak */
        public static readonly List<string> VR_SHOUT = new List<string> { "Ki adott neked hajót?!", "Vetted a jogosítványodat?!", "Anyád hogy van?!", "Hová nézel, kapitány?!", "Ez nem dodzsem!", "Szemüveget is vegyél!", "A bója arra van!", "Te is a Balatonon tanultál?!", "Hívom a vízirendőrséget!", "Ennyi erővel úszhattál volna!" };
        public static List<VrCrewMan> vrYachtCrew(THREE.Object3D g, int n, int seed)
        {
            /* a hátsó fedélzet (a tükör és a szalon között) és a flybridge: a lábak a fedélzeten, a fej szabadon (nincs „hajóba csúszás”) */
            const double SY = 1.35, SZ = 1.3, SX = 1.3; Func<double, double> dy = (u) => hullShape(u).sheer * SY + .08, zz = (u) => hullShape(u).z * SZ, hx = (u) => hullShape(u).hb * SX; double d0 = dy(.45);
            var spots = new List<double[]> { new[] { 0, d0 + 1.5 + .02, .35 + zz(.45) * 0, 1 }, new[] { -.55, dy(.12) + .04, zz(.13), 0 }, new[] { .55, dy(.12) + .04, zz(.11), 0 }, new[] { 0, dy(.12) + .04, zz(.07), 0 }, new[] { -.4, dy(.85) + .13, zz(.83), 2 }, new[] { .45, dy(.82) + .13, zz(.86), 2 } };
            var TOPS = new[] { "#e5262f", "#1f5fa8", "#ffd166", "#f4f4f0", "#2fa85a", "#ff7a1a", "#8e44ad" }; var @out = new List<VrCrewMan>();
            for (int k = 0; k < JsMath.min(n, spots.Count); k++)
            {
                var s = spots[(k + seed) % spots.Count]; int sit = s[3] == 2 ? 1 : 0;
                var p = makePerson(new JsObj { ["old"] = true, ["top"] = TOPS[(k + seed) % 7], ["bot"] = new[] { "#27303c", "#f2f2f2", "#5a6a7a", "#2a4a8a" }[(k + seed) % 4], ["seed"] = (double)(k * 3 + seed), ["cap"] = k % 3 == 1 ? "#ffffff" : null, ["glasses"] = k % 2 == 0, ["sunhat"] = k % 4 == 3 ? "#e8d29a" : null, ["sleeve"] = k % 2 == 1 });
                p.position.set(s[0], s[1] - (sit != 0 ? .45 : 0), s[2]); p.rotation.y = s[3] == 1 ? JsMath.PI : (k % 2 != 0 ? .9 : -.9) + JsMath.PI * (s[2] > 0 ? 0 : 1); g.add(p); @out.push(new VrCrewMan { p = p, sit = sit, wave = 0, waveT = rr(2, 9), fall = 0, ph = rand() * 9 });
            }
            return @out;
        }
        public static void vrSpectBuild(THREE.Object3D env)
        {
            var S = VRR; S.spect = new List<VrSpect>();
            new List<string[]> { new[] { "#f4f4f0", "#1f3a6a" }, new[] { "#ffffff", "#c62828" }, new[] { "#e9e2cf", "#2e7d32" }, new[] { "#f4f4f0", "#3a3f46" }, new[] { "#ffffff", "#f2b233" } }.forEach((e, i) =>
            {
                string hc = e[0], sc = e[1];
                var g2 = makeMotorYacht(new JsObj { ["hull"] = hc, ["stripe"] = sc, ["people"] = 0.0, ["seed"] = (double)i }); double sc2 = 1.05 + (i % 3) * .08; g2.scale.setScalar(sc2); env.add(g2);
                var crew = vrYachtCrew(g2, 3 + (i % 3), i); S.spect.push(new VrSpect { g = g2, i = i, ph = rand() * 9, crew = crew, sc = sc2, half = 4.6 * sc2, rad = 2.1 * sc2, hitT = -99 });
            });
            /* a rendezőhajó emberei is tagoltak */
            if (S.cb != null) { S.cbCrew = vrYachtCrew(S.cb, 3, 7); S.cbHit = new VrSpect { g = S.cb, crew = S.cbCrew, half = 4.6 * 1.2, rad = 2.1 * 1.2, hitT = -99, cb = true }; }
            S.shoutL = labelSprite(new List<string> { "", "" }, new JsObj { ["size"] = 6.0, ["fs"] = 64.0, ["w"] = 900.0, ["bg"] = "rgba(255,255,255,.94)", ["edge"] = "#c62828", ["c0"] = "#c62828" }); env.add(S.shoutL); S.shoutL.visible = false;
        }
        /* a nézőhajók helye: a pálya minden szakaszától (a cirkáló- és hátszeles szakaszok cikcakkjával együtt) bőven távol, a pálya két oldalán */
        public static void vrSpectPlace(VrCourse C)
        {
            var S = VRR; double k = JsMath.max(.55, vrCs()); var lm = new THREE.Vector3(0, 0, 0); var pts = new List<THREE.Vector3> { lm }.concat(C.marks.map(m => new THREE.Vector3(m.x, 0, m.z)), new List<THREE.Vector3> { lm }); Func<double> rnd = S.netRnd ?? JsMath.random;
            Func<THREE.Vector3, THREE.Vector3, THREE.Vector3, double> segD = (p, a, b) => { double dx = b.x - a.x, dz = b.z - a.z, L2 = or_(dx * dx + dz * dz, 1.0), t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / L2, 0, 1); return JsMath.hypot(p.x - a.x - dx * t, p.z - a.z - dz * t); };
            var legs = new List<VrLeg>(); for (int i = 0; i + 1 < pts.Count; i++) { var a = pts[i]; var b = pts[i + 1]; double L = JsMath.hypot(b.x - a.x, b.z - a.z), rel = JsMath.abs(wrapA(JsMath.atan2(b.x - a.x, -(b.z - a.z)) - (C.wf + JsMath.PI))); legs.push(new VrLeg { a = a, b = b, w = (rel < .9 || rel > 2.3 ? .42 * L : .12 * L) + 55 * k }); }
            double x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; pts.forEach((p) => { x0 = JsMath.min(x0, p.x); x1 = JsMath.max(x1, p.x); z0 = JsMath.min(z0, p.z); z1 = JsMath.max(z1, p.z); });
            double pad = 260 * k; var got = new List<THREE.Vector3>();
            for (int tr = 0; tr < 900 && got.Count < S.spect.Count; tr++)
            {
                var p = new THREE.Vector3(x0 - pad + rnd() * (x1 - x0 + 2 * pad), 0, z0 - pad + rnd() * (z1 - z0 + 2 * pad));
                double cl = JsMath.min(legs.map((l) => segD(p, l.a, l.b) - l.w).ToArray()); if (cl < 15 || cl > 140 * k) continue; if (JsMath.hypot(p.x - C.line.a.x, p.z - C.line.a.z) < 80 * k || JsMath.hypot(p.x - C.line.b.x, p.z - C.line.b.z) < 80 * k) continue;
                if (got.some((q) => JsMath.hypot(q.x - p.x, q.z - p.z) < 45)) continue; got.push(p);
            }
            S.spect.forEach((q, i) => { var p = i < got.Count ? got[i] : new THREE.Vector3(C.c[0] * (i % 2 != 0 ? 1 : -1) * (260 + i * 40) * k, 0, C.c[1] * (i % 2 != 0 ? 1 : -1) * (260 + i * 40) * k); q.x = p.x; q.z = p.z; q.b = rnd() * TAU; q.g.position.set(q.x, 0, q.z); q.g.rotation.y = q.b; q.crew.forEach((c) => { c.fall = 0; }); });
        }
        /* ütközés egy álló hajóval (kapszula: fél hossz + sugár) */
        public static VrGap vrSpectGap(VrBoat o, VrSpect q) { double yaw = q.g.rotation.y, fx = JsMath.sin(yaw), fz = JsMath.cos(yaw), px = o.x - q.g.position.x, pz = o.z - q.g.position.z, t = clamp(px * fx + pz * fz, -q.half, q.half), dx = px - fx * t, dz = pz - fz * t, d = JsMath.hypot(dx, dz); return new VrGap { d = d, nx = d > 1e-4 ? dx / d : 1, nz = d > 1e-4 ? dz / d : 0 }; }
        public static void vrSpeak(string txt) { try { var ss = window.speechSynthesis; if (ss == null) return; var vs = ss.getVoices().filter((v) => new RegExp("^hu", "i").test(v.lang)); if (vs.Count == 0) return; var u = new SpeechSynthesisUtterance(txt.replace(new RegExp("[!?]+", "g"), "!")); u.voice = vs[0]; u.lang = "hu-HU"; u.rate = 1.15; u.pitch = .8 + JsMath.random() * .5; ss.cancel(); ss.speak(u); } catch (Exception) { } } // BR2-TODO: speechSynthesis csonk
        public static void vrSpectHit(VrSpect q, VrBoat who)
        {
            var S = VRR; if (W.t - q.hitT < 6) return; q.hitT = W.t;
            q.crew.forEach((c, i) => { c.fallT = W.t + i * .12; c.fallUp = W.t + 3.2 + i * .3; });
            string line = VR_SHOUT[(int)(JsMath.random() * VR_SHOUT.Count) | 0], line2 = VR_SHOUT[(int)(JsMath.random() * VR_SHOUT.Count) | 0];
            S.shoutQ = new VrShout { q = q, t = W.t, lines = new List<string> { line, line2 != line ? line2 : "Na, ezt megcsináltad!" } };
            vrSpeak(line); setTimeout(() => vrSpeak(S.shoutQ != null ? S.shoutQ.lines[1] : ""), 1900);
            try { var a = T.ac(); if (a != null) { var s2 = a.createBufferSource(); s2.buffer = T.noiseBuf; /* BR2-TODO: JS T.noiseBuf(.7) – itt a közös 2 s-os puffer */ var f2 = a.createBiquadFilter(); f2.type = "lowpass"; f2.frequency.value = 180; var g2 = a.createGain(); g2.gain.setValueAtTime(.45, a.currentTime); g2.gain.exponentialRampToValueAtTime(.001, a.currentTime + .7); s2.connect(f2).connect(g2).connect(T.outBus); s2.start(); } } catch (Exception) { }
            if (who == S) { S.msg = $"⚠ NEKIMENTÉL {(q.cb ? "A RENDEZŐHAJÓNAK" : "EGY NÉZŐHAJÓNAK")}! – „{line}”"; S.msgT = 6; }
        }
        public static void vrSpectTick(double dt)
        {
            var S = VRR; var list = (S.spect ?? new List<VrSpect>()).concat(S.cbHit != null ? new List<VrSpect> { S.cbHit } : new List<VrSpect>());
            list.forEach((q) =>
            {
                /* (a ringás: 05z rwFloatTick – a valódi hullámokon) */
                /* ütközés a saját hajóddal és az ellenfelekkel */
                double hitR = (S.cls != null ? S.cls.rad : 2.3) * (S.cls != null && S.cls.id == "zephyr" ? 1 : 1) + q.rad;
                new List<VrBoat> { S }.concat((S.riv ?? new List<VrBoat>()).Cast<VrBoat>()).forEach((o) =>
                {
                    if ((o.g != null && o.g.visible == false)) return; // BR2-TODO: JS o.x == null ellenőrzés – itt az x mindig szám
                    var gp = vrSpectGap(o, q); double lim = o == S ? hitR + (S.cls.id == "zephyr" ? 3.5 : .4) : hitR + (S.cls.id == "zephyr" ? 3 : .4);
                    if (gp.d < lim) { double k = lim - gp.d; o.x += gp.nx * k; o.z += gp.nz * k; string key = "_sp" + (q.cb ? "c" : Js.str(q.i)); if (o.extra[key] == null || W.t - o.extra.num(key) > 2) { if (o.v > 1) vrSpectHit(q, o); o.v *= o == S ? .45 : .5; } o.extra[key] = W.t; }   /* csak az ütközés pillanatában lassít (nem ragad bele) */
                    if (o != S && !o.remote && gp.d < lim + 26 * S.kz) o.extra["spAv"] = new THREE.Vector3(q.g.position.x, 0, q.g.position.z);   // BR2-TODO: a VrBoat.spAv szám típusú – a vektor az extra["spAv"]-ben
                });
                /* emberek: integetnek (ha közel jön egy hajó, éljeneznek), ütközéskor elesnek, felállnak */
                double dS = JsMath.hypot(S.x - q.g.position.x, S.z - q.g.position.z);
                /* 2026-11-14: távol (110 m-en túl) az emberek nem mozognak – így a nézőhajó egyetlen kisütött modellként rajzolható (akadás ellen); közeledéskor, eséskor, kiabáláskor élednek fel */
                bool live = dS < 110 || (S.shoutQ != null && S.shoutQ.q == q && W.t - S.shoutQ.t < 5) || q.crew.some((c) => c.fall > .01 || (Js.truthy(c.fallT) && W.t < c.fallUp));
                q.crew.forEach((c, i) =>
                {
                    if (!live) return; double fallTo = Js.truthy(c.fallT) && W.t > c.fallT && W.t < c.fallUp ? 1 : 0; c.fall += (fallTo - c.fall) * JsMath.min(1, dt * (fallTo != 0 ? 7 : 1.6));
                    c.waveT -= dt; if (c.waveT < 0) { c.wave = c.wave != 0 ? 0 : 1; c.waveT = c.wave != 0 ? rr(2, 4) : rr(3, 10); }
                    bool near = dS < 90; double shout = S.shoutQ != null && S.shoutQ.q == q && W.t - S.shoutQ.t < 4 ? .6 + .4 * JsMath.sin(W.t * 18 + i) : 0;
                    posePerson(c.p, dt, new JsObj { ["sit"] = (double)c.sit, ["wave"] = c.fall > .3 ? 0.0 : (near && i % 2 == 0 ? 1.0 : c.wave), ["cheer"] = near && i % 2 == 1 && c.fall < .3, ["fall"] = c.fall, ["shout"] = shout, ["turn"] = near ? (object)(JsMath.atan2(S.x - q.g.position.x, S.z - q.g.position.z) * 0) : null });
                });
            });
            /* kiáltás-buborék a hajó fölött */
            var sq = S.shoutQ; if (S.shoutL != null) { bool on = sq != null && W.t - sq.t < 4.2; S.shoutL.visible = on; if (on) { var ln = W.t - sq.t < 2 ? sq.lines[0] : sq.lines[1]; S.shoutL.userData.Get<Action<List<string>>>("set")(new List<string> { "„" + ln + "”", sq.q.cb ? "a rendezőhajóról" : "a nézőhajóról" }); S.shoutL.position.set(sq.q.g.position.x, 8 + JsMath.sin(W.t * 3) * .2, sq.q.g.position.z); } }
        }

        /* ---------------------------------------------------------------- 4. IDŐLIMIT: a várható (jó) idő háromszorosa, egész percre kerekítve, legalább 5 perc */
        public static double vrLegSpeed(double twaDeg, VrCourse C) { return polar(twaDeg, false) * KN * VR_SPD * JsMath.sqrt(C.tws / (12 * KN)) * vrClsSpd(twaDeg) * 1.05; }
        public static double vrIdealTime(VrCourse C)
        {
            var lm = new THREE.Vector3(0, 0, 0); var pts = new List<THREE.Vector3> { lm }.concat(C.marks.map(m => new THREE.Vector3(m.x, 0, m.z)), new List<THREE.Vector3> { lm }); double up = (VRR.cls ?? BOATCLS["zephyr"]).up; double t = 0;
            for (int i = 0; i + 1 < pts.Count; i++)
            {
                var a = pts[i]; var b = pts[i + 1]; double d = JsMath.hypot(b.x - a.x, b.z - a.z), brg = JsMath.atan2(b.x - a.x, -(b.z - a.z)), twa = JsMath.abs(wrapA(brg - C.wf)) * R2D;
                if (twa < up + 2) { double vu = vrLegSpeed(up + 2, C), vmg = vu * JsMath.cos((up + 2) * D2R); t += d * JsMath.cos(twa * D2R) / JsMath.max(.3, vmg) + 12; }
                else if (twa > 150) { double vd = vrLegSpeed(145, C), vmg = vd * JsMath.cos(35 * D2R); t += d * JsMath.cos((180 - twa) * D2R) / JsMath.max(.3, vmg) + 8; }
                else t += d / JsMath.max(.3, vrLegSpeed(twa, C));
            }
            return t + 10;
        }
        public static void vrLimitSet(VrCourse C) { C.ideal = vrIdealTime(C); C.limit = JsMath.max(300, JsMath.ceil(3 * C.ideal / 60) * 60); }
        /* hátralévő út becslése (a következő bójától a célig) – a „Tovább” gombnál a még versenyben lévők becsült befutójához */
        public static double vrRemain(VrBoat o)
        {
            var S = VRR; var C = S.C; var lmF = finMid(); var lm = new THREE.Vector3(lmF.x, 0, lmF.z); var pts = new List<THREE.Vector3> { new THREE.Vector3(o.x, 0, o.z) }.concat(S.marks.slice(o.next).map(m => new THREE.Vector3(m.x, 0, m.z)), new List<THREE.Vector3> { lm }); double t = 0;
            for (int i = 0; i + 1 < pts.Count; i++)
            {
                var a = pts[i]; var b = pts[i + 1]; double d = JsMath.hypot(b.x - a.x, b.z - a.z), brg = JsMath.atan2(b.x - a.x, -(b.z - a.z)), twa = JsMath.abs(wrapA(brg - S.wf)) * R2D, up = S.cls.up;
                t += twa < up + 2 ? d * JsMath.cos(twa * D2R) / JsMath.max(.3, vrLegSpeed(up + 2, C) * JsMath.cos((up + 2) * D2R)) : twa > 150 ? d * JsMath.cos((180 - twa) * D2R) / JsMath.max(.3, vrLegSpeed(145, C) * JsMath.cos(35 * D2R)) : d / JsMath.max(.3, vrLegSpeed(twa, C));
            }
            return t * (1.08 + or_(o.pen, 0.0) * .05) + or_(o.pen, 0.0) * 14;
        }
        /* 3. a befutó után: azonnal tovább – a még versenyben lévőket a becsült befutójuk szerint soroljuk (a limit után befutók: nem értek be – TLE) */
        public static void vrSkip()
        {
            var S = VRR; if (S.st != "race" || !Js.truthy(S.fin) || Js.truthy(S.doneT)) return;
            var rest = S.riv.filter((r) => !Js.truthy(r.fin)).map((r) => { double est = S.t + vrRemain(r); return (r: r, est: est); }).sort((a, b) => a.est - b.est);
            rest.forEach((q) => { bool tle = q.est > S.C.limit; q.r.fin = q.est; S.res.push(new JsObj { ["n"] = q.r.o.name, ["t"] = q.est, ["est"] = true, ["dnf"] = tle, ["code"] = tle ? "TLE" : "", ["ai"] = q.r.aiTook, ["human"] = Js.truthy(q.r.human) }); });
            S.doneT = S.t; vrFinish(); vrBriefOpen();
        }
        /* minden képkockán (a vrTick végén) */
        public static void vrExtTick(double dt)
        {
            var S = VRR; var C = S.C; if (C == null) return;
            double q0 = _pmSw.Elapsed.TotalMilliseconds; vrLavTick(dt); UPDn("lav", _pmSw.Elapsed.TotalMilliseconds - q0); q0 = _pmSw.Elapsed.TotalMilliseconds; vrSpectTick(dt); UPDn("spect", _pmSw.Elapsed.TotalMilliseconds - q0); q0 = _pmSw.Elapsed.TotalMilliseconds; try { stmTick(dt, NGT != null && NGT.on); } catch (Exception) { } UPDn("stm", _pmSw.Elapsed.TotalMilliseconds - q0); q0 = _pmSw.Elapsed.TotalMilliseconds; try { msTick(dt); } catch (Exception e) { console.warn("kisütés", e); } UPDn("ms", _pmSw.Elapsed.TotalMilliseconds - q0); q0 = _pmSw.Elapsed.TotalMilliseconds; try { hullMaskSet(S.water != null ? S.water.userData.Get<THREE.Material>("mat") : null, new List<THREE.Object3D> { S.pb }.concat((S.riv ?? new List<VrBoat>()).map((r) => r.g))); } catch (Exception) { }
            /* időlimit */
            if (Js.truthy(S.lvl) && Js.truthy(C.limit) && S.st == "race" && !Js.truthy(S.doneT))
            {
                double left = C.limit - S.t;
                if (left < 60 && left > 0 && !S.limWarn) { S.limWarn = true; S.msg = "⚠ Még 1 perc az időlimitből – aki addig nem fut be, nem ért be (TLE)."; S.msgT = 6; beep(); }
                if (left <= 0)
                {
                    if (!Js.truthy(S.fin)) S.res.push(new JsObj { ["n"] = S.meName, ["t"] = S.t, ["me"] = true, ["dnf"] = true, ["code"] = "TLE" }); S.riv.filter((r) => !Js.truthy(r.fin)).forEach((r) => { r.fin = S.t; S.res.push(new JsObj { ["n"] = r.o.name, ["t"] = S.t, ["dnf"] = true, ["code"] = "TLE", ["ai"] = r.aiTook, ["human"] = Js.truthy(r.human) }); });
                    S.dnf = !Js.truthy(S.fin); S.fin = or_(S.fin, S.t); S.doneT = S.t; S.msg = "⏱ LETELT AZ IDŐLIMIT – a futam véget ért."; S.msgT = 8; horn(1, .2); vrFinish();
                }
            }
            /* befutó után: kis idő múlva (ha mindenki beért) a kapitányi tájékoztató */
            if (S.st == "done" && Js.truthy(S.doneT) && !S.briefShown && Js.truthy(S.lvl) && W.t - (Js.truthy(S.doneWT) ? S.doneWT : (S.doneWT = W.t)) > 6) vrBriefOpen();
            if (S.st != "done") S.doneWT = 0;
            try { vrNightTick(dt); } catch (Exception) { }
            try { kekTick(dt); } catch (Exception e) { console.warn("kékszalag", e); }   /* 2026-11-15 (05zc) */
            /* JS: typeof vrBriefTick === "function" – C#-ban mindig létezik */ vrBriefTick(dt);
            /* JS: typeof vrNetTick === "function" */ vrNetTick(dt);
        }

        static void Load_05d() { }

        // ---------------------------------------------------------------- a fájl saját adatszerkezetei
        public sealed class VrProf : JsObj { public string id, name, photo; }
        public sealed class VrStartPos : JsObj { public double x, z, b, v; }
        public sealed class VrStartPlan : JsObj { public VrStartPos me; public List<VrStartPos> riv; }
        public sealed class VrCrewMan : JsObj { public THREE.Object3D p; public int sit; public double wave, waveT, fall, ph, fallT, fallUp; }
        public sealed class VrSpect : JsObj { public THREE.Object3D g; public int i; public double ph, sc, half, rad, hitT, x, z, b; public List<VrCrewMan> crew; public bool cb; }
        public sealed class VrShout : JsObj { public VrSpect q; public double t; public List<string> lines; }
        public sealed class VrGap : JsObj { public double d, nx, nz; }
        public sealed class VrLeg : JsObj { public THREE.Vector3 a, b; public double w; }
    }
}
