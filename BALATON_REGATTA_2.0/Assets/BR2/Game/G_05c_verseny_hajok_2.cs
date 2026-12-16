// FILE: Assets/BR2/Game/G_05c_verseny_hajok_2.cs
// BALATON REGATTA 2.0 – 05c-verseny-hajok.js, 2/3. darab (eredeti sorok: 415–888): Finn dingi, 420-as jolle, rönktutaj.
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    using Math = Zephyr.BR2.Three.JsMath;

    public static partial class G
    {
        /* lineáris interpoláció táblázatból: [[x, y], …] */
        public static readonly Func<double[][], double, double> tabLerp = (T2, x) => { if (x <= T2[0][0]) return T2[0][1]; for (int i = 1; i < T2.Length; i++) if (x <= T2[i][0]) { double x0 = T2[i - 1][0], y0 = T2[i - 1][1], x1 = T2[i][0], y1 = T2[i][1]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return T2[T2.Length - 1][1]; };

        /// A darab fájlszintű végrehajtható utasításai (ebben a darabban nincs ilyen – csak deklarációk).
        static void Load_05c_2() { }

        /* =============================================================== FINN DINGI (Nemzetközi Finn Osztályszabályok, 2025) */
        public static THREE.Group makeFinn(JsObj o)
        {
            o = JsObject.assign(JsObj.of("hull", "#f6f3ea", "boot", "#2d3a4a", "num", "HUN 7", "crew", 1.0, "me", false), o ?? new JsObj());
            var G = new THREE.Group(); var body = new THREE.Group(); G.add(body);
            double L = 4.495, B = 1.51; Func<double, double> hz = (fromStern) => -L / 2 + fromStern;   /* a tükörtől mért távolság → helyi z */
            /* kokpit: a tatfedélzet (0,60 m) és az orrfedélzet (1,40 m) között, a fedélzet szintjén ±0,45 m széles (oldaltartályok 410–500 mm-re a középsíktól) */
            var H = dinghyHull(JsObj.of("nat", Js.truthy(o["zephyr"]), "L", L, "B", B, "D", .5, "stern", .74, "bowP", .9, "rocker", .06, "col", Js.truthy(o["zephyr"]) ? "#ffffff" : o.str("hull"), "boot", Js.truthy(o["zephyr"]) ? "#14161b" : o.str("boot"), "deck", or_(o.str("deck"), "#eceae2"), "cockpit", new double[] { hz(.6), hz(L - 1.4), .46 }, "reg", o["num"])); body.add(H.G);
            var alu = std(new THREE.MatParams { color = or_(o.str("mastC"), "#c9ccd0"), metalness = .7, roughness = .3 }); var dark = std(new THREE.MatParams { color = "#1d232b", roughness = .5 }); var bronze = std(new THREE.MatParams { color = "#9c7a44", metalness = .8, roughness = .35 });
            /* ülőpad (thwart): hátsó éle a tükörtől 2,0 m-re, 75 mm széles; padlódeszkák 800–880 mm szélesen; kihasaló hevederek; főszkóta-kocsi ±550 mm */
            {
                var th = mesh(new THREE.BoxGeometry(.98, .035, .075), std(new THREE.MatParams { color = "#cfc6b0", roughness = .7 }), H.G); th.position.set(0, H.sheer(2.0 / L) - .1, hz(2.04));
                var fb = mesh(new THREE.BoxGeometry(.84, .02, 2.1), std(new THREE.MatParams { color = "#b8ab90", roughness = .9 }), H.G); fb.position.set(0, H.sheer(.4) - .34, hz(1.8));
                new[] { -1.0, 1.0 }.forEach((sd) => { var hs = mesh(new THREE.BoxGeometry(.05, .012, 1.5), std(new THREE.MatParams { color = "#22324a", roughness = .8 }), H.G); hs.position.set(sd * .2, H.sheer(.4) - .32, hz(1.55)); });
                var tr = mesh(new THREE.BoxGeometry(1.1, .03, .05), alu, H.G); tr.position.set(0, H.sheer(.25) - .2, hz(1.15));
            }
            /* USZONY: negyedkör (r = 890 mm, húr 820 mm, 8 mm bronz), ~0,7 m-re nyúlik a test alá */
            { var sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(.82, 0); sh.absarc(0, 0, .82, 0, -Math.PI / 2, true); sh.lineTo(0, 0); var cg = new THREE.ExtrudeGeometry(sh, new THREE.ExtrudeOptions { depth = .008, bevelEnabled = false }); cg.rotateY(Math.PI / 2); cg.translate(-.004, H.keel(.5) + .02, hz(2.0)); W.disposables.push(cg); mesh(cg, bronze, H.G); }
            /* ÁRBOC (kötélzet nélküli): a sarok a gerincen, a fedélzet ~0,45 m-rel fölötte; felső mérőpont 6,56 m a saroktól; a bum csapja 0,82 m-en.
               Keresztmetszet: előre-hátra 100 → 55 mm, keresztben 60 → 20 mm – lefelé vastag, a csúcs vékony és hátrahajlik. */
            double mastZ = hz(L - 1.48), heelY = H.keel(.67) + .056, mastH = 6.56 + .13, boomPin = .82;
            var mast = new THREE.Group(); mast.position.set(0, heelY, mastZ); body.add(mast);
            {
                var pts = new List<THREE.Vector3>(); for (int k = 0; k <= 12; k++) { double v = k / 12.0; pts.push(new THREE.Vector3(0, v * mastH, -.2 * Math.pow(Math.max(0, v - .25) / .75, 2))); }
                var tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 1, 10, false); var pa = tg.attributes.position; var cur = new THREE.CatmullRomCurve3(pts); var c = new THREE.Vector3();
                for (int i = 0; i < pa.count; i++) { double y = pa.getY(i), v = clamp(y / mastH, 0, 1); cur.getPoint(v, c); double dx = pa.getX(i) - c.x, dz = pa.getZ(i) - c.z, fa = tabLerp(new[] { new[] { 0, .05 }, new[] { 2.06 / mastH, .05 }, new[] { 1, .0275 } }, v), tw = tabLerp(new[] { new[] { 0, .03 }, new[] { 1 / mastH, .03 }, new[] { 5 / mastH, .014 }, new[] { 1, .01 } }, v); pa.setXYZ(i, c.x + dx * tw, y, c.z + dz * fa); }
                tg.computeVertexNormals(); W.disposables.push(tg); mesh(tg, alu, mast);
                var db = mesh(new THREE.CylinderGeometry(.06, .07, .03, 16), dark, mast); db.position.y = H.sheer(.67) - heelY + .015;
            }
            /* BUM: 3,25 m, 80 × 35 mm-es szelvény; bumlehúzó (vang) és 3:1-es főszkóta */
            double boomL = 3.25; var boom = new THREE.Group(); boom.position.set(0, boomPin, -.04); mast.add(boom);
            {
                var bg = new THREE.BoxGeometry(.035, .08, boomL); bg.translate(0, 0, -boomL / 2); mesh(bg, alu, boom);
                var vang = new THREE.CylinderGeometry(.006, .006, .82, 5); vang.rotateX(.9); vang.translate(0, -.29, -.33); mesh(vang, dark, boom);
                var blk = mesh(new THREE.SphereGeometry(.03, 8, 6), dark, boom); blk.position.set(0, -.05, -1.95);
            }
            /* GRÓSZ: a valódi szélességi méretek a fejtől (0 → 0,165; 1,5 → 1,075; 3,0 → 1,935; az alj ~2,6 m), 5 léc a mért helyükön, ablak */
            double luffL = mastH - .13 - boomPin; Func<double, double> sailW = (fromHead) => tabLerp(new[] { new[] { 0, .165 }, new[] { 1.5, 1.075 }, new[] { 3.0, 1.935 }, new[] { luffL, 2.62 } }, fromHead);
            var bat = new[] { new[] { .96, .4 }, new[] { 1.86, .6 }, new[] { 2.76, .7 }, new[] { 3.66, .6 }, new[] { 4.56, .5 } }.map((hl) => new[] { 1 - hl[0] / luffL, hl[1] / sailW(hl[0]) });
            var sTex = dinghySailTex(JsObj.of("arpad", Js.truthy(o["zephyr"]), "cloth", or_(o.str("sail"), "#f3f2ec"), "num", o["num"], "ins", "", "finnIns", true, "name", o["name"], "win", new double[] { .12, .1, .3, .12 }, "battens", bat));
            var sail = softSail(JsObj.of("parent", mast, "nu", 12.0, "nv", 20.0, "bend", .09, "ttLen", 1.2, "mat", std(new THREE.MatParams { map = sTex, roughness = .9, side = THREE.DoubleSide }), "camber", .11, "twist", .32,
                "luff", (Func<double, THREE.Vector3>)((v) => { double y = boomPin + .03 + v * luffL, vv = y / mastH; return new THREE.Vector3(0, y, -.2 * Math.pow(Math.max(0, vv - .25) / .75, 2) - .05); }), "chord", (Func<double, double>)((v) => sailW((1 - v) * luffL))));
            var rud = dinghyRudder(H, JsObj.of("til", 1.1, "depth", .8, "cbD", .01));
            /* kormányos: kihasal a szél felőli oldalon (lába a hevederben) */
            var crew = new List<(THREE.Group p, string kind)>();
            if (Js.truthy(o["crew"])) { var p = makePerson(JsObj.of("top", or_(o.str("top"), "#1f2f46"), "bot", "#1b2430", "vest", or_(o.str("vestC"), "#c8102e"), "cap", or_(o["cap"], null), "seed", or_(o.num("seed", 0), 0))); body.add(p); crew.push((p, "helm")); }
            var S = new ClsBoatS { side = 1, boom = .2, luff = 0, heel = 0, pitch = 0, spin = 0, awa = null, aws = 6, rud = 0, t = 0, crewS = 1 };
            G.userData = JsObj.of("S", S, "body", body, "mast", mast, "deckY", H.sheer(.4), "seat", new THREE.Vector3(0, .12, hz(1.6)), "cls", "finn", "hullLB", new double[] { 4.495 * .45, 1.51 * .44 }, "chartAt", new THREE.Vector3(0, H.sheer(.55) + .02, hz(2.45)));
            Action<double> update = (dt) =>
            {
                S.t += dt; double A = S.awa != null ? S.awa.Value : 60, U = or_(S.aws, 6);
                double bT = clamp(A - 17, 3, 85) * D2R * S.side; S.boomS = S.boomS == null ? bT : S.boomS.Value + (bT - S.boomS.Value) * Math.min(1, dt * (Math.sign(bT) != Math.sign(S.boomS.Value) ? 3.5 : 1.8)); S.boom = S.boomS.Value;
                double lf = clamp(1 - (A - Math.abs(S.boom) * R2D - 4) / 8, 0, 1); S.luff = lf;
                boom.rotation.y = -S.boom; mast.rotation.y = -S.boom * .15; sail.update(dt, S.boom * .85, lf, U, S.side, 1);   /* a Finn árboca a bummal együtt elfordul (C.9.4: „all parts rotate together”) */
                mast.rotation.x = -.035 * clamp(U / 8, 0, 1.2) * (1 - lf);
                body.rotation.set(S.pitch, 0, S.heel, "YXZ"); rud.til.rotation.y = or_(S.rud, 0) * .6;
                S.crewS += (-S.side - S.crewS) * Math.min(1, dt * 1.4);
                crew.forEach((c) =>
                {
                    double cross = 1 - Math.min(1, Math.abs(S.crewS)), hk = clamp((U - 3.5) / 5, 0, 1) * clamp((120 - A) / 60, 0, 1) + .35 * clamp((U - 8) / 4, 0, 1) * clamp((120 - A) / 60, 0, 1);
                    c.p.position.set(S.crewS * (B / 2 - .04), H.sheer(.3) - .45, hz(1.75)); c.p.rotation.set(0, S.crewS > 0 ? -Math.PI / 2 : Math.PI / 2, 0, "YXZ");   /* a lába befelé (hevederben), a törzse kifelé dől */
                    posePerson(c.p, dt, JsObj.of("sit", 1.0, "hike", hk * (1 - cross), "pull", true, "turn", S.crewS * .9));
                });
            };
            G.userData["update"] = update;
            update(0); return G;
        }

        /* =============================================================== 420-AS JOLLE (Nemzetközi 420 Osztályszabályok, 2014) */
        public static THREE.Group make420(JsObj o)
        {
            o = JsObject.assign(JsObj.of("hull", "#ffffff", "boot", "#1f5fa8", "stripe", "#1f5fa8", "num", "HUN 420", "crew", 2.0, "spin", new List<string> { "#1f5fa8", "#ffffff", "#e5262f" }), o ?? new JsObj());
            /* 2026-11-14 18:48 (tulajdonos): a saját 420-as kicsit nagyobb (az emberhez arányos), PIROS hajótest a Zephyr logóval az oldalán, SZÍNES vitorlák,
               a nagy hajó részletességével (szerelvények, kötélzet, szkóták, hevederek, trapézfogantyúk, szélzászló) és ugyanolyan kormánnyal (merev toldó, fogó) */
            if (Js.truthy(o["zephyr"])) JsObject.assign(o, JsObj.of("hull", "#c8102e", "boot", "#ffffff", "stripe", "#141d4d", "spin", new List<string> { "#ffffff", "#c8102e", "#141d4d", "#ffffff", "#2e7d32" }));
            bool zep = Js.truthy(o["zephyr"]);
            var G = new THREE.Group(); var body = new THREE.Group(); G.add(body); double SCL = zep ? 1.12 : 1; body.scale.setScalar(SCL);
            double L = JOLLE_L, B = 1.63; Func<double, double> hz = (fromStern) => -L / 2 + fromStern;
            var H = dinghyHull(JsObj.of("L", L, "B", B, "D", .55, "stern", .7, "bowP", .95, "rocker", .07, "col", o["hull"], "boot", o["boot"], "stripe", o["stripe"], "deck", "#f1f1ee", "cockpit", new double[] { hz(.25), hz(2.75), .55 }, "reg", o["num"])); body.add(H.G);
            var alu = std(new THREE.MatParams { color = "#c9ccd0", metalness = .75, roughness = .3 }); var wire = std(new THREE.MatParams { color = "#9aa1a8", metalness = .8, roughness = .3 }); var dark = std(new THREE.MatParams { color = "#1d232b", roughness = .5 });
            /* ÁRBOC: 6,26 m, a fedélzeten áll a tükörtől 2,9 m-re; terpesz 2,6 m-en; merevítők, elődrót, trapéz 4,6 m-en; orrvas 4,1 m, merevítő-lemezek 2,56 m */
            double mastZ = hz(2.9), deckM = H.sheer(2.9 / L), mastH = 6.26, attach = 4.6; var mast = new THREE.Group(); mast.position.set(0, deckM, mastZ); body.add(mast);
            mesh(new THREE.CylinderGeometry(.026, .034, mastH, 10).translate(0, mastH / 2, 0), alu, mast);
            var top = new THREE.Vector3(0, deckM + attach, mastZ); double plate = hz(2.56), spr = 2.6;
            new[] { -1.0, 1.0 }.forEach((sd) =>
            {
                var sp = new THREE.Vector3(sd * .38, deckM + spr, mastZ - .12); var @base = new THREE.Vector3(sd * (B / 2 - .04), H.sheer(2.56 / L), plate);
                rodBetween(@base, sp, .0025, wire, body, 4); rodBetween(sp, top, .0025, wire, body, 4); rodBetween(new THREE.Vector3(0, deckM + spr, mastZ), sp, .012, alu, body, 6);
            });
            var stem = new THREE.Vector3(0, H.sheer(4.1 / L) + .03, hz(4.1)); rodBetween(stem, top, .0025, wire, body, 4);
            /* BUM: külső pont 2,40 m, alsó mérőpont 1,16 m (a 420 bumja magasan van); középső főszkóta a sínről (tükörtől 1,45 m) */
            double boomY = 1.16, boomL = 2.4; var boom = new THREE.Group(); boom.position.y = boomY; mast.add(boom);
            { var bg = new THREE.CylinderGeometry(.03, .028, boomL, 8); bg.rotateX(Math.PI / 2); bg.translate(0, 0, -boomL / 2); mesh(bg, alu, boom); }
            var mst = rodBetween(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), .004, dark, body, 4); var mstBase = new THREE.Vector3(0, H.sheer(.35) - .2, hz(1.45));
            /* GRÓSZ: hátsó él ≤ 5,4 m; szélességek a fejtől: 0 → 0,115; 0,6 → 0,48; ¾ → 0,995; ½ → 1,63; ¼ → 2,13; alj 2,40 m; ablak ≤ 0,3 m² */
            double luffL = 6.06 - 1.16; Func<double, double> mW = (h) => tabLerp(new[] { new[] { 0, .115 }, new[] { .6, .48 }, new[] { luffL * .25, .995 }, new[] { luffL * .5, 1.63 }, new[] { luffL * .75, 2.13 }, new[] { luffL, 2.38 } }, h);
            var mTex = dinghySailTex(JsObj.of("cloth", zep ? "#d61f26" : "#f6f6f2", "band", zep ? "#141d4d" : null, "numC", zep ? "#ffffff" : null, "nameC", zep ? "#ffffff" : null, "num", o["num"], "ins", "420", "insC", zep ? "#ffffff" : or_(o.str("insC"), "#1f5fa8"), "name", o["name"], "win", new double[] { .2, .12, .34, .1 }, "battens", new List<double[]> { new[] { 1 - 1.445 / luffL, .54 / mW(1.445) }, new[] { 1 - 2.6 / luffL, .7 / mW(2.6) }, new[] { 1 - 3.7 / luffL, .7 / mW(3.7) }, new[] { .08, .54 / 2.3 } }));
            var main = softSail(JsObj.of("parent", mast, "nu", 10.0, "nv", 16.0, "bend", .05, "mat", std(new THREE.MatParams { map = mTex, roughness = .9, side = THREE.DoubleSide }), "camber", .1, "twist", .26,
                "luff", (Func<double, THREE.Vector3>)((v) => new THREE.Vector3(0, boomY + .03 + v * luffL, -.04)), "chord", (Func<double, double>)((v) => mW((1 - v) * luffL))));
            /* FOCK: első él 3,5 m az orrvastól a 4,52 m-es felhúzási pontig, alj 1,75 m, szkótavezető a tükörtől 2,07 m-re, 0,63 m-re oldalt; kis ablak */
            var jibG = new THREE.Group(); jibG.position.copy(stem); body.add(jibG); var hoist = new THREE.Vector3(0, deckM + 4.52, mastZ).sub(stem);
            var jTex = canvasTex(256, 512, (g, w, h) =>
            {
                g.fillStyle = zep ? "#e9eef6" : "#f8f8f4"; g.fillRect(0, 0, w, h);
                if (zep) { new (string, double, double)[] { ("#141d4d", .0, .12), ("#c8102e", .12, .05), ("#141d4d", .82, .18) }.forEach((e) => { var (c, y0, hh) = e; g.fillStyle = c; g.fillRect(0, h * (1 - y0 - hh), w, h * hh); }); g.fillStyle = "#141d4d"; g.font = "900 54px Georgia, serif"; g.textAlign = "center"; g.fillText("ZEPHYR", w * .55, h * .62); }
                g.fillStyle = "rgba(200,225,240,.6)"; g.fillRect(w * .25, h * .6, w * .4, h * .12); g.strokeStyle = "rgba(80,80,80,.25)"; g.lineWidth = 7; new[] { .3, .55, .8 }.forEach((v) => { g.beginPath(); g.moveTo(w * .85, h * (1 - v)); g.lineTo(w, h * (1 - v)); g.stroke(); });
            });
            var jib = softSail(JsObj.of("parent", jibG, "nu", 8.0, "nv", 12.0, "loose", true, "bend", 0.0, "draft", .38, "mat", std(new THREE.MatParams { map = jTex, roughness = .9, side = THREE.DoubleSide }), "camber", .1, "twist", .2,
                "luff", (Func<double, THREE.Vector3>)((v) => hoist.clone().multiplyScalar(v).add(new THREE.Vector3(0, .05, 0))), "chord", (Func<double, double>)((v) => 1.75 * (1 - v) + .04)));
            /* SPINAKKER: hátsó él ≤ 4,0 m, alj ≤ 2,22 m, félmagassági szélesség ≤ 2,84 m, felhúzás 4,65 m; rúd 1,75 m */
            var spT = canvasTex(256, 512, (g, w, h) => { var c = o.Get<List<string>>("spin"); for (int k = 0; k < 7; k++) { g.fillStyle = c[k % c.Count]; g.fillRect(0, k * h / 7, w, h / 7 + 1); } });
            var spG = new THREE.Group(); spG.position.set(0, deckM + .4, hz(L) + .25); body.add(spG);
            var spin = softSail(JsObj.of("parent", spG, "nu", 8.0, "nv", 10.0, "loose", true, "bend", 0.0, "telltales", false, "draft", .5, "mat", std(new THREE.MatParams { map = spT, roughness = .85, side = THREE.DoubleSide }), "camber", .38, "twist", 0.0,
                "luff", (Func<double, THREE.Vector3>)((v) => new THREE.Vector3(0, v * 4.0, (mastZ - hz(L) - .25) * v * .55)), "chord", (Func<double, double>)((v) => tabLerp(new[] { new[] { 0, 2.22 }, new[] { .5, 2.84 }, new[] { .85, 1.6 }, new[] { 1, .05 } }, v))));
            var pole = new THREE.Group(); pole.position.set(0, deckM + 1.45, mastZ); body.add(pole); { var pg = new THREE.CylinderGeometry(.017, .017, 1.75, 6); pg.rotateX(Math.PI / 2); pg.translate(0, 0, .875); mesh(pg, alu, pole); }
            /* USZONY ~0,42 × 1,0 m, 18 mm; KORMÁNYLAPÁT 0,54 m-re a test alá */
            { var cb = new THREE.BoxGeometry(.018, .99, .42); cb.translate(0, H.keel(.5) - .45, hz(2.25)); mesh(cb, std(new THREE.MatParams { color = "#f4f4f0", roughness = .4 }), H.G); }
            var rud = dinghyRudder(H, JsObj.of("til", 1.0, "depth", .7, "cbD", .01));
            var X420 = new JsObj();
            /* ---- a nagy hajó részletessége: szerelvények és kötélzet ---- */
            {
                var blk = std(new THREE.MatParams { color = "#2a2f36", roughness = .45 }); var chrome = std(new THREE.MatParams { color = "#e6eaee", metalness = .9, roughness = .2 }); var web = std(new THREE.MatParams { color = "#141d4d", roughness = .8 }); var ropeR = std(new THREE.MatParams { color = "#d61f26", roughness = .7 }); var ropeB = std(new THREE.MatParams { color = "#f4f4f0", roughness = .7 }); var grey = std(new THREE.MatParams { color = "#8d949b", roughness = .6 });
                /* ütközőléc a peremen körben */
                new[] { -1.0, 1.0 }.forEach((sd) => { var pts = new List<THREE.Vector3>(); for (int i = 0; i <= 24; i++) { double u = .02 + .96 * i / 24.0; pts.push(new THREE.Vector3(sd * (H.half(u) + .006), H.sheer(u) - .012, H.zOf(u))); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, .014, 6, false), blk, body); });
                /* orrvasalat, árboctalp, gooseneck, bumvég-szerelvény */
                mesh(new THREE.BoxGeometry(.05, .02, .16).translate(0, H.sheer(.98) + .01, H.zOf(.96)), chrome, body); mesh(new THREE.CylinderGeometry(.05, .06, .05, 10).translate(0, deckM + .025, mastZ), grey, body);
                mesh(new THREE.BoxGeometry(.06, .07, .06).translate(0, boomY, -.03), blk, mast); mesh(new THREE.BoxGeometry(.05, .05, .08).translate(0, 0, -boomL), blk, boom);
                /* szélzászló (windex) az árboccsúcson + jelzőszalag a merevítőkön */
                { var wx = new THREE.Group(); wx.position.set(0, mastH + .02, 0); mast.add(wx); rodBetween(new THREE.Vector3(), new THREE.Vector3(0, .25, 0), .004, blk, wx, 4); var vane = new THREE.Group(); vane.position.y = .25; wx.add(vane); mesh(new THREE.BoxGeometry(.004, .06, .16).translate(0, 0, -.1), std(new THREE.MatParams { color = "#ff7a1a" }), vane); rodBetween(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, .12), .003, blk, vane, 3); X420["vane"] = vane; }
                /* árbocon futó kötelek (fallok) és a bummerevítő (vang) */
                new[] { -.03, .03 }.forEach((x) => rodBetween(new THREE.Vector3(x, deckM + .05, mastZ + .035), new THREE.Vector3(x, deckM + mastH - .1, mastZ + .035), .0035, x < 0 ? ropeR : ropeB, body, 4));
                var vang = rodBetween(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), .005, ropeB, body, 4); X420["vang"] = vang;
                /* kihajló hevederek a kokpitpadlón (sötétkék), trapézfogantyúk és gyűrűk a merevítőkön */
                new[] { -.18, .18 }.forEach((x) => { var a = new THREE.Vector3(x, .07, hz(.6)); var b = new THREE.Vector3(x * 1.1, .07, hz(2.45)); rodBetween(a, b, .016, web, H.G, 4); });
                new[] { -1.0, 1.0 }.forEach((sd) => { var hp = new THREE.Vector3(sd * .55, deckM + 1.15, mastZ - .45); var hd = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .13, 8).rotateZ(Math.PI / 2), blk); hd.position.copy(hp); body.add(hd); mesh(new THREE.TorusGeometry(.04, .006, 6, 14).rotateX(Math.PI / 2).translate(hp.x, hp.y - .06, hp.z), chrome, body); });
                /* fockszkóta-vezetők a peremen, főszkóta-blokkok, bütykös fogók a középkonzolon */
                new[] { -1.0, 1.0 }.forEach((sd) => { mesh(new THREE.BoxGeometry(.05, .03, .12).translate(sd * .63, H.sheer(2.07 / L) - .02, hz(2.07)), blk, body); mesh(new THREE.SphereGeometry(.025, 8, 6).translate(sd * .63, H.sheer(2.07 / L) + .02, hz(2.07)), blk, body); });
                mesh(new THREE.SphereGeometry(.03, 8, 6).translate(0, H.sheer(.35) - .18, hz(1.45)), blk, body); mesh(new THREE.BoxGeometry(.16, .12, .22).translate(0, .11, hz(1.75)), std(new THREE.MatParams { color = "#f1f1ee", roughness = .5 }), H.G);
                new[] { -1.0, 1.0 }.forEach((sd) => mesh(new THREE.BoxGeometry(.03, .025, .07).translate(sd * .06, .18, hz(1.75)), blk, H.G));
                /* fockszkóták: a szkótasaroktól a szél alatti vezetőn át (képkockánként) */
                X420["jibSheet"] = rodBetween(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), .0045, ropeR, body, 4);
            }
            /* ZEPHYR LOGÓ a hajótest két oldalán */
            if (zep)
            {
                var lt = new THREE.TextureLoader().load("img/zephyr-hajo-logo.png", (t) => { t.colorSpace = THREE.SRGBColorSpace; }); W.disposables.push(lt);
                var lm = new THREE.MeshStandardMaterial(new THREE.MatParams { map = lt, transparent = true, roughness = .35, depthWrite = false, polygonOffset = true, polygonOffsetFactor = -2 }); W.disposables.push(lm);
                /* 00:47 (tulajdonos): a logó ne álljon el a hajótesttől – a matrica a hajótest felületére simul (a test képletéből számolt rács, 3 mm-rel kívül) */
                Func<double, double, double, THREE.Vector3> surf = (u, th, sd) => { double hb = H.half(u), kz = H.keel(u), sz = H.sheer(u); return new THREE.Vector3(sd * hb * Math.pow(Math.sin(th * Math.PI / 2), .8), kz + (sz - kz) * (1 - Math.cos(th * Math.PI / 2)), H.zOf(u)); };
                new[] { -1.0, 1.0 }.forEach((sd) =>
                {
                    int NU2 = 16, NV2 = 6; double u0 = .58, u1 = .84, t0 = .55, t1 = .9; var pos = new List<double>(); var uv = new List<double>(); var idx = new List<int>();
                    for (int i = 0; i <= NU2; i++) for (int j = 0; j <= NV2; j++)
                        {
                            double u = u0 + (u1 - u0) * i / NU2, th = t0 + (t1 - t0) * j / NV2; var p = surf(u, th, sd); var pu = surf(u + .002, th, sd); var pt = surf(u, th + .01, sd);
                            var n = new THREE.Vector3().subVectors(pu, p).cross(new THREE.Vector3().subVectors(pt, p)).normalize(); if (n.x * sd < 0) n.negate(); p.addScaledVector(n, .003); pos.push(p.x, p.y, p.z); uv.push(sd > 0 ? i / (double)NU2 : 1 - i / (double)NU2, j / (double)NV2);
                        }
                    for (int i = 0; i < NU2; i++) for (int j = 0; j < NV2; j++) { int a0 = i * (NV2 + 1) + j, b0 = a0 + NV2 + 1; idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); }
                    var dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); dg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); dg.setIndex(idx); dg.computeVertexNormals(); W.disposables.push(dg);
                    var dm = new THREE.Mesh(dg, lm); lm.side = THREE.DoubleSide; body.add(dm);
                });
            }
            var crew = new List<(THREE.Group p, string kind)>();
            if (o.num("crew", 0) > 1) crew.push((makePerson(JsObj.of("top", or_(o.str("top"), "#203a5c"), "bot", "#1b2430", "zvest", o["zephyr"], "pro", o["zephyr"], "shoe", zep ? "#1b1d22" : null, "vest", or_(o.str("vest"), "#ffd23a"), "seed", or_(o.num("seed", 0), 0) + 1, "cap", or_(o.str("cap"), "#ffffff"))), "helm"));
            if (o.num("crew", 0) > 0) crew.push((makePerson(JsObj.of("top", zep ? "#22262d" : or_(o.str("top2"), "#e5262f"), "bot", "#1b2430", "zvest", o["zephyr"], "pro", o["zephyr"], "shoe", zep ? "#1b1d22" : null, "cap", zep ? "#c8102e" : null, "vest", or_(o.str("vest2"), "#ffd23a"), "seed", or_(o.num("seed", 0), 0) + 3)), "trap"));   /* a játékos hajóján csak a legénység látszik (a kormányos te vagy) */
            crew.forEach((c) => { body.add(c.p); c.p.scale.setScalar(1 / SCL); });   /* az emberek valódi méretűek maradnak */
            var trapW = rodBetween(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), .003, wire, body, 4); trapW.visible = false;
            var S = new ClsBoatS { side = 1, boom = .2, jib = .2, luff = 0, heel = 0, pitch = 0, spin = 0, awa = null, aws = 6, rud = 0, t = 0, crewS = 1, trap = 0 };
            G.userData = JsObj.of("S", S, "body", body, "mast", mast, "deckY", H.sheer(.4) * SCL, "seat", new THREE.Vector3(0, .1, hz(.85)), "cls", "j420", "hullLB", new double[] { JOLLE_L * .45 * SCL, 1.63 * .44 * SCL }, "chartAt", new THREE.Vector3(0, H.sheer(.6) + .02, hz(2.75)));
            var _bb = new THREE.Vector3();
            Action<double> update = (dt) =>
            {
                S.t += dt; double A = S.awa != null ? S.awa.Value : 60, U = or_(S.aws, 6);
                double bT = clamp(A - 18, 3, 82) * D2R * S.side; S.boomS = S.boomS == null ? bT : S.boomS.Value + (bT - S.boomS.Value) * Math.min(1, dt * (Math.sign(bT) != Math.sign(S.boomS.Value) ? 3.5 : 1.8)); S.boom = S.boomS.Value;
                double sp = or_(S.spin, 0), lfM = clamp(1 - (A - Math.abs(S.boom) * R2D - 4) / 8, 0, 1); S.luff = lfM; boom.rotation.y = -S.boom; main.update(dt, S.boom, lfM, U, S.side, 1);
                _bb.set(Math.sin(S.boom) * (boomL - .9), deckM + boomY - .03, mastZ - Math.cos(S.boom) * (boomL - .9)); { var d = _bb.clone().sub(mstBase); double Lm = d.length(); mst.position.copy(mstBase); mst.scale.set(1, Lm, 1); mst.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
                double jA = clamp(A - 22, 8, 48) * D2R * S.side, lfJ = clamp(1 - (A - Math.abs(jA) * R2D - 6) / 8, 0, 1) + sp * .6; jib.update(dt, jA, clamp(lfJ, 0, 1), U, S.side, 1 - sp * .7);
                spG.visible = pole.visible = sp > .05;
                if (sp > .05)
                {
                    double sa = -S.side * clamp(A - 90, 0, 80) * D2R * .9; spG.rotation.y = sa * .4; spin.update(dt, sa, clamp(1 - sp, 0, 1) * .8, U, -S.side, sp); spG.scale.setScalar(.25 + .75 * sp); /* 2026-11-14 (tulajdonos: „a spinakkerbum kilóg a vitorlából”): a rúd az árboctól PONTOSAN a spinakker szél felőli sarkáig ér (a vászon sarokpontjához igazítva, a hossza is) */
                    spG.updateMatrixWorld(true); body.updateMatrixWorld(true); var pa = spin.geo.attributes.position; var tk = new THREE.Vector3(pa.getX(0), pa.getY(0), pa.getZ(0)).applyMatrix4(spin.mesh.matrixWorld); body.worldToLocal(tk);
                    var d0 = tk.clone().sub(pole.position); double Lp = d0.length(); pole.scale.set(1, 1, Lp / 1.75); pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d0.normalize());
                }
                if (X420["vane"] != null) X420.Get<THREE.Object3D>("vane").rotation.y = Math.PI - (A * D2R) * S.side + .05 * Math.sin(S.t * 6);
                { var gp = new THREE.Vector3(0, deckM + .45, mastZ - .03); var bp = new THREE.Vector3(Math.sin(S.boom) * .75, deckM + boomY - .04, mastZ - .03 - Math.cos(S.boom) * .75); var d = bp.clone().sub(gp); double Lv = d.length(); var vg = X420.Get<THREE.Object3D>("vang"); vg.position.copy(gp); vg.scale.set(1, Lv, 1); vg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
                {
                    var pa = jib.geo.attributes.position; int nuJ = 8; var ck = new THREE.Vector3(pa.getX(nuJ), pa.getY(nuJ), pa.getZ(nuJ)); for (THREE.Object3D o2 = jib.mesh; o2 != null && o2 != body; o2 = o2.parent) { o2.updateMatrix(); ck.applyMatrix4(o2.matrix); }   /* a test terébe a helyi mátrixokkal (a felsőbb szintek – pl. a bemutató kicsinyítése – nem zavarnak) */
                    var fl = new THREE.Vector3(-S.side * .63 * -1 * (ck.x >= 0 ? 1 : -1) * (ck.x >= 0 ? 1 : -1) * Math.sign(or_(ck.x, 1.0)), H.sheer(2.07 / L) + .02, hz(2.07)); fl.x = Math.sign(or_(ck.x, 1.0)) * .63; var d = fl.clone().sub(ck); double Ls = d.length(); var js = X420.Get<THREE.Object3D>("jibSheet"); js.position.copy(ck); js.scale.set(1, Ls, 1); js.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
                }
                body.rotation.set(S.pitch, 0, S.heel, "YXZ"); rud.til.rotation.y = or_(S.rud, 0) * .6;   /* ugyanabba az irányba, mint a nagy hajó botkormánya */
                S.crewS += (-S.side - S.crewS) * Math.min(1, dt * 1.3); double hk = clamp((U - 3) / 4.5, 0, 1) * clamp((125 - A) / 60, 0, 1); S.trap += ((U > 5 && A < 120 && Math.abs(S.crewS) > .8 ? 1 : 0) - S.trap) * Math.min(1, dt * 1.5);
                /* 2026-11-14 17:16 (tulajdonos, 5-szörös magyar bajnok): a vitorlázó lába MINDIG a hajó belseje felé áll (be van akasztva a hevederbe), a törzse a szél
                   erősödésével hátrafelé, a víz fölé dől és ellensúlyoz; nagyon erős szélben egészen hátradől – de soha nem fordul az oldalára. A trapézos a perem
                   szélén áll, egyenes testtel, hátradőlve szinte vízszintesen; forduláskor guggolva átbújik a bum alatt a másik oldalra. */
                double cross = 1 - Math.min(1, Math.abs(S.crewS)), yawIn = S.crewS > 0 ? -Math.PI / 2 : Math.PI / 2, hkS = clamp((U - 2) / 3.2, 0, 1) * clamp((135 - A) / 55, 0, 1), hkX = hkS * 1.15 + .35 * clamp((U - 7) / 4, 0, 1) * clamp((125 - A) / 60, 0, 1), pump = Math.sin(S.t * 1.7) * .5 + Math.sin(S.t * 3.1 + 1) * .25, lookUp = Math.max(0, Math.sin(S.t * .45)) > .75 ? -.45 : 0;   /* 18:19: aktívabb, kifejezőbb legénység – erősebben hátradől, a lökésekre ritmusosan „pumpál”, időnként felnéz a vitorlára */
                crew.forEach((c) =>
                {
                    if (c.kind == "helm") { c.p.position.set(S.crewS * (B / 2 - .04 + .12 * hkX * (1 - cross)), H.sheer(.25) + .01 - .45 / SCL, hz(.95)); c.p.rotation.set(0, yawIn, 0, "YXZ"); posePerson(c.p, dt, JsObj.of("sit", 1.0, "hike", Math.min(1.35, hkX + .05 * pump) * (1 - cross), "pull", true, "turn", S.crewS * .9, "legs", -.3 * (1 - Math.min(1, hkX)), "floor", (.12 - H.sheer(.25)) * SCL, "footOn", true)); }
                    else
                    {
                        double tr = S.trap * (1 - cross); c.p.position.set(S.crewS * (B / 2 - .05 + tr * .05), H.sheer(.45) + .01 * (1 - tr) - .45 / SCL * (1 - tr) - cross * .25 / SCL, hz(1.85)); c.p.rotation.set(-tr * (1.2 + .3 * clamp((U - 6) / 4, 0, 1)) - tr * .05 * pump, yawIn, 0, "YXZ");   /* a lábfej a peremen, a test egyenesen hátradől */
                        posePerson(c.p, dt, JsObj.of("sit", tr > .5 ? 0 : 1 - tr * 2 + cross * .2, "hike", Math.min(1.35, hkS * 1.3 + .08 * pump) * (1 - tr) * (1 - cross), "legs", -.3 * (1 - Math.min(1, hkS)) * (1 - tr), "floor", tr > .5 ? null : (object)((.12 - H.sheer(.45)) * SCL), "footOn", tr < .2, "pull", true, "armR", tr * 2.6 + (1 - tr) * (.5 + .3 * Math.sin(S.t * 2.3)), "look", lookUp, "turn", S.crewS * (.9 * (1 - tr) + .5 * tr) + .25 * Math.sin(S.t * .37)));
                        trapW.visible = tr > .3; if (trapW.visible) { c.p.updateMatrix(); var a = top.clone(); var b2 = new THREE.Vector3(0, 1.05, 0).applyMatrix4(c.p.matrix); var d = b2.clone().sub(a); double Lw = d.length(); trapW.position.copy(a); trapW.scale.set(1, Lw, 1); trapW.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
                    }
                });
            };
            G.userData["update"] = update;
            update(0); return G;
        }

        /* =============================================================== RÖNKTUTAJ (saját terv) + RÁK REZSŐ */
        public static THREE.Group makeRaft(JsObj o)
        {
            /* 2026-11-14 17:22 (tulajdonos: „az előző szebb volt, csináld vissza, csak ne legyen ekkora merülése”): az eredeti rönktutaj, de 13 cm-rel magasabban úszik
               (a rönkök felül szárazak, a rések alatt sötét aljzat – nem látszik át a víz); a vitorla az árboc ELŐTT, legfeljebb 25°-ot fordul, így nem ér a szerkezetbe;
               kókuszdió (pofákat vág), esőkabát-spinakker és felismerhető zokni-zászló; a kormányevező nyele a kezeddel egy irányba mozog. */
            o = JsObject.assign(JsObj.of("crew", 1.0), o ?? new JsObj());
            var G = new THREE.Group(); var body = new THREE.Group(); G.add(body); double FLOAT = .07; body.position.y = FLOAT;   /* 18:34: kicsit mélyebben ül a vízben (a víz a héjon belül úgysem látszik) */
            var logT = canvasTex(256, 512, (g, w, h) =>
            {
                g.fillStyle = "#7a5a3a"; g.fillRect(0, 0, w, h); for (int k = 0; k < 90; k++) { g.strokeStyle = $"rgba({Js.str(40 + Math.random() * 40)},{Js.str(25 + Math.random() * 25)},{Js.str(10 + Math.random() * 15)},.55)"; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); double x = Math.random() * w; g.moveTo(x, 0); g.bezierCurveTo(x + rr(-8, 8), h * .33, x + rr(-8, 8), h * .66, x + rr(-6, 6), h); g.stroke(); }
                for (int k = 0; k < 7; k++) { g.fillStyle = "rgba(40,25,12,.6)"; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 6 + Math.random() * 6, 10 + Math.random() * 10, 0, 0, TAU); g.fill(); }
            }, JsObj.of("repeat", new double[] { 1, 1 }));
            var endT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = "#c79a62"; g.fillRect(0, 0, 128, 128); for (double r = 6; r < 64; r += 7) { g.strokeStyle = $"rgba(110,72,36,{Js.str(.35 + Math.random() * .3)})"; g.lineWidth = 2; g.beginPath(); g.arc(64 + rr(-3, 3), 64 + rr(-3, 3), r, 0, TAU); g.stroke(); } });
            var logM = std(new THREE.MatParams { map = logT, roughness = .95 }); var endM = std(new THREE.MatParams { map = endT, roughness = .9 }); var rope = std(new THREE.MatParams { color = "#b89a62", roughness = 1 });
            int N = 8; double Wd = 2.3, Lg = 3.8;
            { var ul = new THREE.BoxGeometry(Wd - .25, .02, Lg - .5); ul.translate(0, -.04, -.05); mesh(ul, std(new THREE.MatParams { color = "#2e2216", roughness = 1 }), body); }   /* sötét aljzat a rések alatt */
            for (int k = 0; k < N; k++)
            {
                double r = .14 + (k * 37 % 5) * .012, L2 = Lg - (k * 53 % 4) * .18 + (k == 0 || k == N - 1 ? -.3 : 0), x = -Wd / 2 + (k + .5) * Wd / N;
                var cg = new THREE.CylinderGeometry(r, r * 1.04, L2, 12, 1, false); cg.rotateX(Math.PI / 2);
                var lm = new THREE.Mesh(cg, logM);   // BR2-TODO: az eredeti anyagtömb [logM, endM, endM] (palást, két véglap); a réteg Mesh-e egy anyagot fogad – a rönkvégek itt a kéreg anyagát kapják
                W.disposables.push(cg); lm.position.set(x, .02 + (k % 2) * .015, (k * 29 % 3) * .06 - .05); lm.rotation.z = rr(-.2, .2); body.add(lm);
            }
            /* keresztrudak és kötözés */
            new[] { -1.35, 0, 1.3 }.forEach((z) =>
            {
                var cb = new THREE.CylinderGeometry(.07, .07, Wd + .3, 8); cb.rotateZ(Math.PI / 2); cb.translate(0, .2, z); mesh(cb, logM, body);
                for (int k = 0; k < N; k++) { double x = -Wd / 2 + (k + .5) * Wd / N; var tg = new THREE.TorusGeometry(.17, .018, 5, 12); tg.translate(0, 0, 0); var m = mesh(tg, rope, body); m.position.set(x, .12, z); m.rotation.y = Math.PI / 2 + rr(-.2, .2); }
            });
            /* fedélzet: néhány lécből álló „padló” középen */
            for (int k = 0; k < 5; k++) { var pb = new THREE.BoxGeometry(.9, .04, .16); pb.translate(rr(-.1, .1), .27, -.6 + k * .2); mesh(pb, std(new THREE.MatParams { color = "#9a7a52", roughness = .9 }), body); }
            /* A-árboc két rúdból, összekötve fent */
            double mastH = 3.6, mastZ = .55; var mast = new THREE.Group(); mast.position.set(0, .25, mastZ); body.add(mast);
            new[] { -1.0, 1.0 }.forEach((sd) => rodBetween(new THREE.Vector3(sd * .55, 0, 0), new THREE.Vector3(0, mastH, -.05), .055, logM, mast, 8));
            { var kn = new THREE.TorusGeometry(.09, .03, 6, 12); kn.translate(0, mastH - .1, -.05); mesh(kn, rope, mast); }
            new[] { -1.0, 1.0 }.forEach((sd) => rodBetween(new THREE.Vector3(0, mastH - .05, -.05), new THREE.Vector3(sd * (Wd / 2 - .05), .02, -1.5), .008, rope, body, 4));
            double yardY = mastH - .25, SF = .3; var yard = new THREE.Group(); yard.position.set(0, yardY, SF); mast.add(yard);
            { var yg = new THREE.CylinderGeometry(.04, .04, 2.2, 7); yg.rotateZ(Math.PI / 2); mesh(yg, logM, yard); }
            var boom = new THREE.Group(); boom.position.set(0, .55, SF); mast.add(boom);
            /* hátszélben a ponyvát az alsó rúdra csomózzák (kötélhurkok), hogy az esőkabát-spinakker szabadon látsszon */
            var ties = new[] { -.78, -.28, .22, .72 }.map((x) => { var t = new THREE.Mesh(new THREE.TorusGeometry(.1, .014, 6, 14).rotateY(Math.PI / 2), std(new THREE.MatParams { color = "#b89a62", roughness = 1 })); t.position.set(x, .08, .03); t.visible = false; boom.add(t); W.disposables.push(t.geometry); return t; }); new[] { yardY, .55 }.forEach((y) => rodBetween(new THREE.Vector3(0, y, SF), new THREE.Vector3(0, y, 0), .025, rope, mast, 5)); { var bg = new THREE.CylinderGeometry(.04, .04, 2.0, 7); bg.rotateZ(Math.PI / 2); mesh(bg, logM, boom); }
            /* ponyvavitorla: foltozott, kopott szélű, varratokkal */
            /* 2026-11-15 00:53 (tulajdonos): a tutaj vitorlája KÜLÖNFÉLE ANYAGOKBÓL ÖSSZEVARRVA – egy része vászon, más része zsák (durva juta-szövés, kifakult
               pecséttel), és minden más, ami egy hajótörött kezébe akad: kifakult farmer, piros-zöld kockás flanel, kék-fehér csíkos matrachuzat, virágos
               kendő, frottír törölköző, olajos ponyva. A foltok szabálytalan sokszögek, vastag cérnával, durva férceléssel és X-öltésekkel összefogva.
               Kézzel, kátránnyal / szénnel írva: „SOS”, alatta a játékos neve. */
            /* 2026-11-15 01:09 (tulajdonos): a tutaj vitorlája HAT ASZIMMETRIKUS, egységes darabból áll (a szekciók nem keverednek – mindegyik egyetlen anyag),
               nagy, kézi öltésekkel összevarrva; a szélei NEM egyenesek (nomád körülmények között lehetetlen egyenes vonalat vágni); kifakult, sós, penészes,
               itt-ott szakadt. A felirat: szabálytalan „SOS”, amit valaki az UJJÁVAL, PIROS FESTÉKKEL mázolt rá – akárcsak a vitorlázó nevét. */
            var sT = canvasTex(1024, 1024, (g, w, h) =>
            {
                Func<double> R = ((Func<Func<double>>)(() => { double x = 7919; return () => (x = (x * 16807) % 2147483647) / 2147483647; }))(); Func<double, double, double> rr2 = (a, b) => a + (b - a) * R();
                Action<string, double, double, double> weave = (c, d, step, a) => { g.strokeStyle = c; g.lineWidth = d; for (double q = -h; q < w + h; q += step) { g.globalAlpha = a; g.beginPath(); g.moveTo(q, 0); g.lineTo(q, h); g.stroke(); g.beginPath(); g.moveTo(0, q); g.lineTo(w, q); g.stroke(); } g.globalAlpha = 1; };
                var MAT = new JsObj();
                MAT["vaszon"] = (Action)(() => { g.fillStyle = "#e3d7b6"; g.fillRect(0, 0, w, h); weave("rgba(120,100,60,.5)", 1, 4, .35); for (int k = 0; k < 40; k++) { g.fillStyle = $"rgba(110,90,50,{Js.str(R() * .12)})"; g.beginPath(); g.arc(R() * w, R() * h, rr2(6, 40), 0, TAU); g.fill(); } });
                MAT["zsak"] = (Action)(() =>
                {
                    g.fillStyle = "#a88456"; g.fillRect(0, 0, w, h); weave("rgba(70,48,22,.9)", 3, 9, .55); weave("rgba(210,180,130,.6)", 1.5, 9, .35); for (int k = 0; k < 400; k++) { g.strokeStyle = "rgba(230,200,150,.35)"; g.lineWidth = 1; double x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr2(-12, 12), y + rr2(-12, 12)); g.stroke(); }
                    g.save(); g.translate(w * .5, h * .55); g.rotate(-.12); g.fillStyle = "rgba(60,30,20,.38)"; g.font = "900 150px Georgia, serif"; g.textAlign = "center"; g.fillText("KÁVÉ", 0, 0); g.font = "800 70px Georgia, serif"; g.fillText("60 KG · SANTOS", 0, 90); g.restore();
                });
                MAT["farmer"] = (Action)(() =>
                {
                    g.fillStyle = "#4d6f96"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(230,240,255,.28)"; g.lineWidth = 2; for (double q = -h; q < w; q += 6) { g.beginPath(); g.moveTo(q, h); g.lineTo(q + h, 0); g.stroke(); } for (int k = 0; k < 30; k++) { g.fillStyle = "rgba(220,230,245,.18)"; g.fillRect(R() * w, R() * h, rr2(30, 200), rr2(4, 14)); }
                    g.strokeStyle = "#d39a3a"; g.lineWidth = 3; g.setLineDash(12, 8); new[] { .3, .32 }.forEach((f) => { g.beginPath(); g.moveTo(0, h * f); g.lineTo(w, h * f); g.stroke(); }); g.setLineDash();
                });
                MAT["kocka"] = (Action)(() => { g.fillStyle = "#b8322b"; g.fillRect(0, 0, w, h); for (double q = 0; q < w; q += 64) { g.fillStyle = "rgba(20,70,40,.55)"; g.fillRect(q, 0, 26, h); g.fillRect(0, q, w, 26); g.fillStyle = "rgba(240,220,170,.35)"; g.fillRect(q + 40, 0, 4, h); g.fillRect(0, q + 40, w, 4); } });
                MAT["matrac"] = (Action)(() => { g.fillStyle = "#f0ece2"; g.fillRect(0, 0, w, h); for (double q = 0; q < w; q += 22) { g.fillStyle = "#3d5f9c"; g.fillRect(q, 0, 7, h); g.fillStyle = "rgba(61,95,156,.5)"; g.fillRect(q + 12, 0, 2, h); } });
                MAT["virag"] = (Action)(() => { g.fillStyle = "#e8c43e"; g.fillRect(0, 0, w, h); for (int k = 0; k < 120; k++) { double x = R() * w, y = R() * h; string c = new[] { "#c8102e", "#ffffff", "#d84f8a", "#2e7d32" }[k % 4]; for (int p2 = 0; p2 < 5; p2++) { g.fillStyle = c; g.beginPath(); g.ellipse(x + Math.cos(p2 * 1.26) * 12, y + Math.sin(p2 * 1.26) * 12, 9, 6, p2 * 1.26, 0, TAU); g.fill(); } g.fillStyle = "#5a3a10"; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); } });
                MAT["torolkozo"] = (Action)(() => { g.fillStyle = "#f6f3ee"; g.fillRect(0, 0, w, h); for (int k = 0; k < 9000; k++) { g.fillStyle = $"rgba(160,150,140,{Js.str(R() * .25)})"; g.fillRect(R() * w, R() * h, 2, 2); } g.fillStyle = "#e07a2a"; g.fillRect(0, h * .2, w, 40); g.fillStyle = "#2a8cc8"; g.fillRect(0, h * .2 + 50, w, 16); });
                MAT["ponyva"] = (Action)(() => { g.fillStyle = "#4f5d3c"; g.fillRect(0, 0, w, h); for (int k = 0; k < 60; k++) { g.fillStyle = $"rgba(20,25,10,{Js.str(R() * .3)})"; g.beginPath(); g.ellipse(R() * w, R() * h, rr2(20, 90), rr2(8, 40), R() * 3, 0, TAU); g.fill(); } g.fillStyle = "#c9c4b5"; for (int k = 0; k < 6; k++) { g.beginPath(); g.arc(R() * w, R() * h, 9, 0, TAU); g.fill(); } });
                /* minden anyag egy saját vászonra, onnan vágjuk ki a foltokat */
                var pat = new Dictionary<string, CanvasPattern>(); JsObject.keys(MAT).forEach((k) => { var c = document.createElement("canvas"); c.width = c.height = 512; var g0 = g; g = c.getContext("2d"); int w0 = w, h0 = h; w = h = 512; ((Action)MAT[k])(); w = w0; h = h0; g = g0; pat[k] = g.createPattern(c, "repeat"); });
                /* hullámzó, kézzel „vágott” varratvonalak: két vízszintes (különböző dőléssel) és soronként egy függőleges, eltérő helyen → 6 aszimmetrikus mező */
                Func<double, double, Func<double, double>> wob = (n, amp) => { var ph = new[] { R() * 6, R() * 6, R() * 6 }; return (t) => amp * (Math.sin(t * 7 + ph[0]) * .5 + Math.sin(t * 13 + ph[1]) * .3 + Math.sin(t * 23 + ph[2]) * .2); };
                var hA = wob(0, 14); var hB = wob(0, 16); Func<double, double> Y1 = (x) => h * (.33 + .07 * (x / w)) + hA(x / w); Func<double, double> Y2 = (x) => h * (.71 - .09 * (x / w)) + hB(x / w);
                var vX = new[] { .58, .37, .66 }.map((f, i) => { var ww = wob(0, 12); return (Func<double, double>)((y) => w * (f + (i == 1 ? .05 : -.04) * (y / h)) + ww(y / h)); });
                var rowTop = new List<Func<double, double>> { (x) => -20, Y1, Y2 }; var rowBot = new List<Func<double, double>> { Y1, Y2, (x) => h + 20 };
                Func<int, int, (List<double[]> q, Func<double, double> top, Func<double, double> bot)> region = (r, side) =>
                {
                    var q = new List<double[]>(); int N = 40; double? xa = side != 0 ? (double?)null : -20; double? xb = side != 0 ? w + 20 : (double?)null; var top = rowTop[r]; var bot = rowBot[r]; var vx = vX[r];
                    Func<double, double> yT = (x) => top(x); Func<double, double> yB = (x) => bot(x); Func<double, double> xL = (y) => (side != 0 ? vx(y) : -20); Func<double, double> xR = (y) => (side != 0 ? w + 20 : vx(y));
                    double y0 = Math.min(yT(w / 2), h), y1b = Math.max(yB(w / 2), 0);
                    for (int i = 0; i <= N; i++) { double y = y0 + (y1b - y0) * i / N; q.push(new[] { xR(y), y }); } for (int i = N; i >= 0; i--) { double y = y0 + (y1b - y0) * i / N; q.push(new[] { xL(y), y }); } return (q, top, bot);
                };
                var kinds = new[] { new[] { "vaszon", "zsak" }, new[] { "farmer", "kocka" }, new[] { "zsak", "matrac" } };
                for (int r = 0; r < 3; r++) for (int sd = 0; sd < 2; sd++)
                    {
                        var (q, top, bot) = region(r, sd); g.save(); g.beginPath(); q.forEach((p2, i) => { if (i != 0) g.lineTo(p2[0], p2[1]); else g.moveTo(p2[0], p2[1]); }); g.closePath(); g.clip();
                        /* a sor felső/alsó hullámos határát is levágjuk */
                        g.beginPath(); g.moveTo(-20, top(-20 / w) - 0); for (double x = -20; x <= w + 20; x += 16) g.lineTo(x, top(x)); for (double x = w + 20; x >= -20; x -= 16) g.lineTo(x, bot(x)); g.closePath(); g.clip();
                        g.fillStyle = pat[kinds[r][sd]]; g.fillRect(-20, -20, w + 40, h + 40); g.restore();
                    }
                /* NAGY KÉZI ÖLTÉSEK a varratokon: vastag kenderzsineg, egyenetlen távolság és hossz, néha kétszer átöltve */
                Action<List<double[]>> stitchLine = (pts) =>
                {
                    g.lineCap = "round"; for (int i = 0; i < pts.Count - 1; i++)
                    {
                        var a = pts[i]; var b = pts[i + 1]; double dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); if (L < 1) continue; double nx = -dy / L, ny = dx / L;
                        for (double d = rr2(4, 16); d < L; d += rr2(26, 40))
                        {
                            double x = a[0] + dx * d / L, y = a[1] + dy * d / L, len = rr2(16, 26), ang = rr2(-.35, .35);
                            g.strokeStyle = "rgba(25,15,5,.45)"; g.lineWidth = 7; g.beginPath(); g.moveTo(x - nx * len * Math.cos(ang) + 2, y - ny * len + 2); g.lineTo(x + nx * len + 2, y + ny * len * Math.cos(ang) + 2); g.stroke();
                            g.strokeStyle = R() < .5 ? "#c9b48a" : "#a88c5c"; g.lineWidth = 5; g.beginPath(); g.moveTo(x - nx * len * Math.cos(ang), y - ny * len); g.lineTo(x + nx * len, y + ny * len * Math.cos(ang)); g.stroke();
                            g.fillStyle = "rgba(20,12,4,.7)"; new[] { -1.0, 1.0 }.forEach((k) => { g.beginPath(); g.arc(x + nx * len * k, y + ny * len * k, 3.2, 0, TAU); g.fill(); });
                        }
                    }
                };
                Func<Func<double, double>, double, double, bool, List<double[]>> curve = (f, a, b, horiz) => { var pts = new List<double[]>(); for (double t = 0; t <= 1.0001; t += 1.0 / 40) { double v = a + (b - a) * t; pts.push(horiz ? new[] { v, f(v) } : new[] { f(v), v }); } return pts; };
                stitchLine(curve(Y1, 0, w, true)); stitchLine(curve(Y2, 0, w, true));
                new (int, Func<double, double>, Func<double, double>)[] { (0, (x) => -20, Y1), (1, Y1, Y2), (2, Y2, (x) => h) }.forEach((e) => { var (r, t0, t1) = e; stitchLine(curve(vX[r], Math.max(0, t0(vX[r](0))), Math.min(h, t1(vX[r](h))), false)); });
                /* ÖREGÍTÉS: kifakult (nap, só), szürkésbarna, rothadó */
                g.globalCompositeOperation = "saturation"; g.fillStyle = "rgba(128,128,128,.5)"; g.fillRect(0, 0, w, h);
                g.globalCompositeOperation = "multiply"; { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(210,196,166,1)"); gr.addColorStop(.6, "rgba(184,164,128,1)"); gr.addColorStop(1, "rgba(140,118,88,1)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
                g.globalCompositeOperation = "source-over";
                for (int k = 0; k < 10; k++) { double x = R() * w, y = R() * h, r = rr2(30, 110); g.strokeStyle = $"rgba(245,240,225,{Js.str(rr2(.06, .15))})"; g.lineWidth = rr2(3, 8); g.beginPath(); for (int i = 0; i <= 24; i++) { double a = i / 24.0 * TAU, f = rr2(.8, 1.15); double px = x + Math.cos(a) * r * f, py = y + Math.sin(a) * r * .75 * f; if (i != 0) g.lineTo(px, py); else g.moveTo(px, py); } g.stroke(); }
                for (int k = 0; k < 30; k++) { double cx = R() * w, cy = h * Math.pow(R(), .55), r = rr2(15, 65); for (int q = 0; q < 60; q++) { double a = R() * TAU, d = r * Math.sqrt(R()); g.fillStyle = R() < .5 ? $"rgba(35,50,25,{Js.str(rr2(.12, .42))})" : $"rgba(20,20,15,{Js.str(rr2(.12, .38))})"; g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rr2(1, 4.5), 0, TAU); g.fill(); } }
                /* UJJAL FESTETT, PIROS felirat: vastag, egyenetlen nyomású ujjnyomok, maszatolás, csorgás – „SOS”, alatta a vitorlázó neve */
                string paint = "#b3141b"; Action<double, double, double, double> dab = (x, y, r, a) => { g.fillStyle = $"rgba(179,20,27,{Js.str(a)})"; g.beginPath(); g.ellipse(x, y, r, r * rr2(.75, 1), R() * 3, 0, TAU); g.fill(); };
                Action<List<double[]>, double> finger = (pts, r0) =>
                {
                    double[] prev = null; double fade = 1; pts.forEach((p2) => { if (prev != null) { double L = Math.hypot(p2[0] - prev[0], p2[1] - prev[1]); for (double d = 0; d < L; d += 4) { double t = d / L, x = prev[0] + (p2[0] - prev[0]) * t, y = prev[1] + (p2[1] - prev[1]) * t; fade = Math.max(.45, fade - .004); dab(x + rr2(-1.5, 1.5), y + rr2(-1.5, 1.5), r0 * (.75 + .35 * fade) * rr2(.9, 1.1), .9 * fade); } } prev = p2; });
                    if (R() < .7) { var p3 = pts[(int)Math.floor(R() * pts.Count)]; double L = rr2(25, 90); g.fillStyle = paint; g.globalAlpha = .8; g.fillRect(p3[0] - 3, p3[1], rr2(5, 8), L); g.beginPath(); g.arc(p3[0], p3[1] + L, 6, 0, TAU); g.fill(); g.globalAlpha = 1; }
                };
                Func<double[], double[], double[], List<double[]>> bez = (a, c, b) => { int n = 14; var o2 = new List<double[]>(); for (int i = 0; i <= n; i++) { double t = i / (double)n; o2.push(new[] { (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1] }); } return o2; };
                Action<double, double, double, double> Sf = (cx, cy, s2, tilt) => { g.save(); g.translate(cx, cy); g.rotate(tilt); finger(bez(new[] { s2 * .55, -s2 * .8 }, new[] { -s2 * .9, -s2 * 1.05 }, new[] { -s2 * .2, -s2 * .05 }).concat(bez(new[] { -s2 * .2, -s2 * .05 }, new[] { s2 * .95, s2 * .25 }, new[] { -s2 * .65, s2 * .85 })), 22); g.restore(); };
                Action<double, double, double, double> Of = (cx, cy, s2, tilt) => { g.save(); g.translate(cx, cy); g.rotate(tilt); var pts = new List<double[]>(); for (int i = 0; i <= 30; i++) { double a = -1.4 + i / 30.0 * TAU * 1.05; pts.push(new[] { Math.cos(a) * s2 * .62 * rr2(.94, 1.06), Math.sin(a) * s2 * .82 * rr2(.94, 1.06) }); } finger(pts, 22); g.restore(); };
                Sf(w * .27, h * .2, 120, -.12); Of(w * .5, h * .22, 118, .08); Sf(w * .75, h * .19, 105, .16);
                /* a név: betűnként, ujjal – a betű körvonalát vastag, kerek ecsetvonással „húzzuk ki” (a betűforma egy kis vásznon készül, onnan mintavételezve) */
                string nm = Js.truthy(o["name"]) ? Js.str(o["name"]).slice(0, 12) : "";
                if (Js.truthy(nm))
                {
                    var c = document.createElement("canvas"); c.width = 900; c.height = 200; var gc = c.getContext("2d"); gc.fillStyle = "#000"; gc.textAlign = "center"; gc.textBaseline = "middle"; double fs = 150; do { gc.font = $"900 {Js.str(fs)}px Inter, system-ui, sans-serif"; fs -= 6; } while (gc.measureText(nm.toUpperCase()).width > 840 && fs > 50);
                    double x0 = 450 - gc.measureText(nm.toUpperCase()).width / 2; nm.toUpperCase().split("").forEach((ch) => { double cw = gc.measureText(ch).width; gc.save(); gc.translate(x0 + cw / 2, 100 + rr2(-10, 10)); gc.rotate(rr2(-.14, .14)); gc.scale(rr2(.88, 1.1), rr2(.85, 1.12)); gc.fillText(ch, 0, 0); gc.restore(); x0 += cw * rr2(.98, 1.08); });
                    var d = gc.getImageData(0, 0, 900, 200).data; double ox = w * .5 - 450 * .95, oy = h * .5 - 100 * .95; for (int y = 0; y < 200; y += 5) for (int x = 0; x < 900; x += 5) if (d[(y * 900 + x) * 4 + 3] > 128) dab(ox + x * .95 + rr2(-2, 2), oy + y * .95 + rr2(-2, 2), rr2(5.5, 8), rr2(.55, .9));
                    for (int k = 0; k < 4; k++) { double x = ox + rr2(100, 800), y = oy + 160, L = rr2(20, 70); g.fillStyle = paint; g.globalAlpha = .75; g.fillRect(x, y, 6, L); g.beginPath(); g.arc(x + 3, y + L, 5.5, 0, TAU); g.fill(); g.globalAlpha = 1; }
                }
                /* ujjlenyomatok és maszatok a festék körül */
                for (int k = 0; k < 8; k++) { double x = rr2(w * .1, w * .9), y = rr2(h * .05, h * .62); for (double r = 4; r < 16; r += 3) { g.strokeStyle = "rgba(179,20,27,.35)"; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y, r, r * 1.3, .3, 0, TAU); g.stroke(); } }
                /* szakadások (átlátszó, rothadt perem, kilógó szálak) */
                Action<double, double, double, double> tear = (cx, cy, rx, ry) =>
                {
                    int n = 18; var q = new List<double[]>(); for (int i = 0; i < n; i++) { double a = i / (double)n * TAU, f = rr2(.45, 1.1); q.push(new[] { cx + Math.cos(a) * rx * f, cy + Math.sin(a) * ry * f }); }
                    g.fillStyle = "rgba(40,28,15,.55)"; g.beginPath(); q.forEach((p2, i) => { double x = p2[0] + (p2[0] - cx) * .25, y = p2[1] + (p2[1] - cy) * .25; if (i != 0) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fill();
                    g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.beginPath(); q.forEach((p2, i) => { if (i != 0) g.lineTo(p2[0], p2[1]); else g.moveTo(p2[0], p2[1]); }); g.closePath(); g.fill(); g.globalCompositeOperation = "source-over";
                    g.strokeStyle = "rgba(220,200,160,.9)"; g.lineWidth = 1.6; q.forEach((p2) => { for (int t = 0; t < 3; t++) { g.beginPath(); g.moveTo(p2[0], p2[1]); g.quadraticCurveTo(p2[0] + (cx - p2[0]) * .3 + rr2(-8, 8), p2[1] + (cy - p2[1]) * .3 + rr2(-8, 8), p2[0] + (cx - p2[0]) * rr2(.3, .7), p2[1] + (cy - p2[1]) * rr2(.3, .8)); g.stroke(); } });
                };
                new[] { new[] { .2, .86, 60, 40 }, new[] { .84, .4, 34, 52 }, new[] { .4, .9, 40, 26 }, new[] { .12, .55, 22, 30 } }.forEach((e) => tear(w * e[0], h * e[1], e[2], e[3]));
                /* NEM EGYENES SZÉLEK: a vitorla körvonala hullámos, ferde, itt-ott kicsipkézett – a körvonalon kívül minden átlátszó */
                {
                    var e = wob(0, 22); var e2 = wob(0, 26); var e3 = wob(0, 20); var e4 = wob(0, 24); var q = new List<double[]>(); for (double t = 0; t <= 1; t += .02) q.push(new[] { w * .03 + w * .94 * t, 20 + e(t) + 18 * t }); for (double t = 0; t <= 1; t += .02) q.push(new[] { w - 26 + e2(t) - 14 * t, h * t }); for (double t = 1; t >= 0; t -= .02) q.push(new[] { w * .03 + w * .94 * t, h - 28 + e3(t) - 22 * (1 - t) }); for (double t = 1; t >= 0; t -= .02) q.push(new[] { 24 + e4(t) + 10 * t, h * t });
                    g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.beginPath(); g.rect(-5, -5, w + 10, h + 10); q.forEach((p2, i) => { if (i != 0) g.lineTo(p2[0], p2[1]); else g.moveTo(p2[0], p2[1]); }); g.closePath(); g.fill("evenodd");
                    for (int k = 0; k < 22; k++) { var p2 = q[(int)Math.floor(R() * q.Count)]; g.beginPath(); g.arc(p2[0], p2[1], rr2(5, 14), 0, TAU); g.fill(); } g.globalCompositeOperation = "source-over";
                    /* a szél mentén visszahajtott, kézzel levarrt szegély */
                    g.strokeStyle = "rgba(60,40,20,.5)"; g.lineWidth = 3; g.setLineDash(14, 12); g.beginPath(); q.forEach((p2, i) => { double x = p2[0] + (w / 2 - p2[0]) * .03, y = p2[1] + (h / 2 - p2[1]) * .03; if (i != 0) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.stroke(); g.setLineDash();
                }
            });
            var sailM = std(new THREE.MatParams { map = sT, roughness = 1, side = THREE.DoubleSide, transparent = true, alphaTest = .4 });
            var sailG = new THREE.Group(); sailG.position.set(0, 0, SF + .02); mast.add(sailG);
            var sail = softSail(JsObj.of("parent", sailG, "nu", 8.0, "nv", 8.0, "loose", true, "bend", 0.0, "telltales", false, "mat", sailM, "camber", .16, "twist", .05, "sag", .05,
                "luff", (Func<double, THREE.Vector3>)((v) => new THREE.Vector3(-1.05, .58 + v * (yardY - .62), 0)), "chord", (Func<double, double>)((v) => 2.1)));
            /* 18:34: BOTOKBÓL ÖSSZEKÖTÖZÖTT KORMÁNYKERÉK a kormányos előtt (tőle kicsit jobbra, hogy Kata látsszon): nyolc görbe ágból álló keret, kötéllel összekötözve,
               négy küllő, rönkvég-agy, villás ágon áll; a kormányzással együtt forog */
            var stickW = new THREE.Group(); stickW.position.set(-.32, .78, -.8); body.add(stickW); stickW.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(0, 1.35, -1.25), stickW.position, new THREE.Vector3(0, 1, 0)));
            var swR = new THREE.Group(); stickW.add(swR);
            /* 2026-11-15 00:39 (tulajdonos): a rönktutajon választható – kormánykerék (botokból kötözött kerék) VAGY botkormány (csak a kormányevező nyele) */
            stickW.visible = o.str("steer") != "bot";
            {
                var wood = std(new THREE.MatParams { color = "#7b5a36", roughness = .95 }); var wood2 = std(new THREE.MatParams { color = "#8d6a42", roughness = .95 }); double R0 = .3;
                for (int k = 0; k < 8; k++)
                {
                    double a0 = k / 8.0 * TAU, a1 = (k + 1) / 8.0 * TAU; var p0 = new THREE.Vector3(Math.cos(a0) * R0, Math.sin(a0) * R0, 0); var p1 = new THREE.Vector3(Math.cos(a1) * R0, Math.sin(a1) * R0, 0); var d = p1.clone().sub(p0); p0.addScaledVector(d, -.12); p1.addScaledVector(d, .12);
                    rodBetween(p0, p1, .022 + (k % 3) * .003, k % 2 != 0 ? wood : wood2, swR, 6); var kn = new THREE.Mesh(new THREE.TorusGeometry(.03, .011, 5, 10), rope); kn.position.set(Math.cos(a1) * R0, Math.sin(a1) * R0, 0); kn.rotation.set(Math.random(), Math.random(), 0); swR.add(kn);
                }
                for (int k = 0; k < 4; k++) { double a = k / 4.0 * TAU + .3; rodBetween(new THREE.Vector3(), new THREE.Vector3(Math.cos(a) * (R0 + .04), Math.sin(a) * (R0 + .04), 0), .016, wood, swR, 5); }
                var hub = new THREE.Mesh(new THREE.CylinderGeometry(.055, .06, .08, 10).rotateX(Math.PI / 2), logM); swR.add(hub);   // BR2-TODO: az eredeti anyagtömb [logM, endM, endM]; a réteg Mesh-e egy anyagot fogad
                for (int k = 0; k < 3; k++) { var hd = new THREE.Mesh(new THREE.CylinderGeometry(.015, .018, .14, 6).rotateX(Math.PI / 2), wood); double a = k / 3.0 * TAU; hd.position.set(Math.cos(a) * (R0 + .02), Math.sin(a) * (R0 + .02), .06); swR.add(hd); }   /* fogantyú-csonkok */
                rodBetween(new THREE.Vector3(-.32, .37 - FLOAT * 0, -.85), new THREE.Vector3(-.32, .74, -.81), .03, wood, body, 6); rodBetween(new THREE.Vector3(-.32, .62, -.83), new THREE.Vector3(-.4, .74, -.8), .018, wood, body, 5);   /* villás tartóág */
            }
            /* kormányevező a farnál */
            var oar = new THREE.Group(); oar.position.set(0, .35, -1.75); body.add(oar); { var sh = new THREE.CylinderGeometry(.035, .035, 2.4, 7); sh.rotateX(Math.PI / 2 - .35); mesh(sh, logM, oar); var bl = new THREE.BoxGeometry(.04, .3, .55); bl.translate(0, -.42, -1.15); mesh(bl, logM, oar); }
            /* rakomány: láda, kötéltekercs, banánfürt, vizeskulacs, kókuszhéjak, kis zászló (rongyból) */
            { /* 2026-11-14 17:24: a láda kikerült – Kókusz Kata az árboc tövében ül */
                var cl = new THREE.TorusGeometry(.17, .05, 6, 14); cl.rotateX(Math.PI / 2); mesh(cl, rope, body).position.set(-.6, .3, -1.1);
                var ban = new THREE.Group(); ban.position.set(-.2, .55, .9); body.add(ban); for (int k = 0; k < 6; k++) { var bg = new THREE.CapsuleGeometry(.035, .16, 3, 6); bg.rotateZ(.5 + k * .12); bg.translate(k * .03 - .08, 0, (k % 2) * .04); mesh(bg, std(new THREE.MatParams { color = "#f4d03f", roughness = .6 }), ban); }
                var can = mesh(new THREE.CylinderGeometry(.09, .09, .3, 12), std(new THREE.MatParams { color = "#3b6ea8", roughness = .5 }), body); can.position.set(-.75, .4, -.4);
                new[] { new[] { .2, -1.3 }, new[] { .05, -1.25 } }.forEach((xz) => { var cg = new THREE.SphereGeometry(.1, 10, 6, 0, TAU, 0, Math.PI / 2); mesh(cg, std(new THREE.MatParams { color = "#5a3a1e", roughness = 1 }), body).position.set(xz[0], .27, xz[1]); });
            }
            /* ZOKNI-ZÁSZLÓ: egy nagy, koszos fehér sportzokni (piros-kék csíkos szár, szürke sarok és orr, lyuk a sarkán), csipesszel a zászlórúd keresztfáján – versenyzászlót utánoz */
            var sockG = new THREE.Group();
            {
                rodBetween(new THREE.Vector3(.95, .25, -1.7), new THREE.Vector3(1.0, 2.05, -1.75), .022, logM, body, 5); rodBetween(new THREE.Vector3(1.0, 1.98, -1.75), new THREE.Vector3(1.0, 1.98, -1.1), .014, logM, body, 4);
                sockG.position.set(1.0, 1.98, -1.4); body.add(sockG);
                var wt = std(new THREE.MatParams { color = "#ece8dc", roughness = 1, side = THREE.DoubleSide }); var dirt = std(new THREE.MatParams { color = "#b9ab88", roughness = 1 }); var grey = std(new THREE.MatParams { color = "#8d8a82", roughness = 1 }); var red = std(new THREE.MatParams { color = "#c8102e", roughness = .9 }); var blue = std(new THREE.MatParams { color = "#1f4fbf", roughness = .9 });
                var pin = mesh(new THREE.BoxGeometry(.03, .09, .05), std(new THREE.MatParams { color = "#e0b04a", roughness = .6 }), sockG); pin.position.y = .02;
                /* 2026-11-15 00:53 (tulajdonos): a zokni helyett egy FECSKE FÜRDŐNADRÁG lóg a rúdon, a mintája a RAJTZÁSZLÓ jelzés – a „P” lobogó
                   (kék mező, közepén fehér négyzet: „rajtra készülj”). A derékrészénél csipesz fogja, a szárnyílások magasan kivágva, a szél lobogtatja. */
                var sk = new THREE.Group(); sk.scale.setScalar(1.7); sockG.add(sk);
                var tT = canvasTex(256, 256, (g, w, h) =>
                {
                    g.fillStyle = "#1d4fa3"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.fillRect(w * .3, h * .22, w * .4, h * .4);
                    for (int k = 0; k < 500; k++) { g.fillStyle = $"rgba(0,0,0,{Js.str(Math.random() * .06)})"; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
                    g.fillStyle = "#e9e4d6"; g.fillRect(0, 0, w, h * .1); g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, h * .1); g.lineTo(w, h * .1); g.stroke();
                });
                var tm = std(new THREE.MatParams { map = tT, roughness = .75, side = THREE.DoubleSide });
                /* 01:14 (tulajdonos): élethűbb ALSÓGATYA – térfogatos, varrott fazon: széles derékrész, magasan kivágott szárak, keskeny ülep/lépés,
                   a szél kissé felfújja; vastag fehér gumis derékpánt, elöl dupla varrás, hátul címke, a szárak szélén szegővarrás */
                {
                    int NU3 = 28, NV3 = 16; var pos = new List<double>(); var uv = new List<double>(); var idx = new List<int>();
                    for (int j = 0; j <= NV3; j++)
                    {
                        double v = j / (double)NV3, wv = v < .35 ? .175 - .02 * v : .168 - .1 * Math.pow((v - .35) / .65, .8), dv = .036 * (1 - .3 * v) + .008;
                        for (int i = 0; i <= NU3; i++)
                        {
                            double u = i / (double)NU3, a = u * TAU, lift = v > .35 ? .03 * Math.pow(Math.abs(Math.cos(a)), 3) * ((v - .35) / .65) : 0;
                            pos.push(Math.cos(a) * wv, -.22 * v + lift, Math.sin(a) * dv * (1 + .15 * Math.sin(v * 9 + a * 2))); uv.push(u * 2 % 1 == 0 && u > 0 ? 1 : (u * 2) % 1, 1 - v);
                        }
                    }
                    /* a két SZÁRNYÍLÁS: a derék alatt oldalt egyre szélesebb kivágás (a lépésnél csak az eleje-hátulja marad, középen összevarrva) */
                    for (int j = 0; j < NV3; j++) for (int i = 0; i < NU3; i++) { double v = (j + .5) / NV3, ac = Math.abs(Math.cos((i + .5) / NU3 * TAU)), lim = v < .38 ? 2 : 1 - .82 * Math.pow((v - .38) / .62, .7); if (ac > lim && j < NV3 - 1) continue; int a = j * (NU3 + 1) + i, b = a + NU3 + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
                    var bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); bg.setIndex(idx); bg.computeVertexNormals(); W.disposables.push(bg);
                    var bm2 = mesh(bg, tm, sk); bm2.rotation.y = Math.PI / 2; bm2.position.y = -.03;
                    var wb = new THREE.TorusGeometry(1, .12, 6, 28); wb.rotateX(Math.PI / 2); wb.scale(.18, .1, .046); wb.translate(0, -.03, 0); mesh(wb, std(new THREE.MatParams { color = "#f4f1e8", roughness = .8 }), sk).rotation.y = Math.PI / 2;
                    mesh(new THREE.BoxGeometry(.03, .022, .004).translate(0, -.045, .072), std(new THREE.MatParams { color = "#f4f1e8", roughness = .9 }), sk).rotation.y = Math.PI / 2;   /* címke */
                    new[] { -1.0, 1.0 }.forEach((sd) => { var lg = new THREE.TorusGeometry(.06, .006, 4, 14, Math.PI); lg.rotateZ(sd * .9); lg.translate(sd * .1, -.15, 0); mesh(lg, std(new THREE.MatParams { color = "#163c80", roughness = .8 }), sk).rotation.y = Math.PI / 2; });
                }
                var foot = new THREE.Group(); foot.position.set(0, -.2, 0); sk.add(foot);
                G.userData["flag"] = sockG; G.userData["sockFoot"] = foot;
            }
            /* KÓKUSZDIÓ a ládán – arcot vág: vidám (közepes szél), unatkozik (gyenge szél: félig lehunyt szem, ásít), fél (erős szél: tágra nyílt szem, reszket, O-száj),
               megijed (ütközés: felugrik, a szeme kidülled) */
            var coco = new THREE.Group(); coco.position.set(0, .45, .3); body.add(coco);   /* KÓKUSZ KATA az árboc tövében, a kormányos felé fordulva */
            var cocoT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#6b4423"; g.fillRect(0, 0, w, h); for (int k = 0; k < 900; k++) { g.strokeStyle = $"rgba({Js.str(150 + Math.random() * 60)},{Js.str(110 + Math.random() * 40)},{Js.str(60 + Math.random() * 30)},.5)"; g.lineWidth = 1; g.beginPath(); double x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); g.lineTo(x + rr(-6, 6), y + rr(4, 14)); g.stroke(); } });
            var FC = new JsObj();
            {
                var shell = new THREE.SphereGeometry(.16, 18, 14); shell.scale(1, 1.08, 1); mesh(shell, std(new THREE.MatParams { map = cocoT, roughness = 1 }), coco);
                new[] { new[] { -.045, .1 }, new[] { .045, .1 }, new[] { 0, .135 } }.forEach((xy) => { var d = mesh(new THREE.SphereGeometry(.015, 8, 6), std(new THREE.MatParams { color = "#2a1a0c" }), coco); d.position.set(xy[0], xy[1] + .02, -.06); });   /* a három „szem” a kókusz tetején */
                var wht = std(new THREE.MatParams { color = "#ffffff", roughness = .3 }); var blk = std(new THREE.MatParams { color = "#111", roughness = .3 }); var brw = std(new THREE.MatParams { color = "#2a1a0c", roughness = .8 }); var mth = std(new THREE.MatParams { color = "#d4162f", roughness = .18, metalness = .1 });
                FC["eyes"] = new[] { -1.0, 1.0 }.map((sd) =>
                {
                    var e = new THREE.Group(); e.position.set(sd * .055, .04, .14); coco.add(e); var ball = mesh(new THREE.SphereGeometry(.04, 12, 10), wht, e); var pu = mesh(new THREE.SphereGeometry(.018, 10, 8), blk, e); pu.position.z = .032;
                    var lid = mesh(new THREE.SphereGeometry(.043, 12, 8, 0, TAU, 0, Math.PI / 2), std(new THREE.MatParams { color = "#6b4423", roughness = 1 }), e); var brow = mesh(new THREE.BoxGeometry(.06, .012, .012), brw, e); brow.position.set(0, .06, .02); return JsObj.of("e", e, "ball", ball, "pu", pu, "lid", lid, "brow", brow, "sd", sd);
                });
                FC["mouth"] = new THREE.Group(); FC.Get<THREE.Group>("mouth").position.set(0, -.06, .15); coco.add(FC.Get<THREE.Group>("mouth")); { var ul = mesh(new THREE.SphereGeometry(.03, 12, 8), mth, FC.Get<THREE.Group>("mouth")); ul.scale.set(1.7, .45, .5); ul.position.set(0, .018, .005); FC["lip"] = ul; }   /* rúzsos ajkak */
                /* kókuszkóc haj: kócos rostcsomók a fején, az egyik oldalon egy masni */
                {
                    var hm = std(new THREE.MatParams { color = "#8a5a2e", roughness = 1 }); var hm2 = std(new THREE.MatParams { color = "#a8743c", roughness = 1 });
                    for (int k = 0; k < 46; k++)
                    {
                        double a = Math.random() * TAU, el = .35 + Math.random() * .9, L = .07 + Math.random() * .09; var st = new THREE.ConeGeometry(.012, L, 4); st.translate(0, L / 2, 0); var m = mesh(st, k % 3 != 0 ? hm : hm2, coco);
                        m.position.set(Math.cos(a) * Math.cos(el) * .15, .05 + Math.sin(el) * .14, Math.sin(a) * Math.cos(el) * .15 - .02); m.lookAt(m.position.clone().multiplyScalar(3).add(new THREE.Vector3(Math.random() - .5, .6, Math.random() - .5).multiplyScalar(.2))); m.rotateX(Math.PI / 2);
                    }
                    var bw = std(new THREE.MatParams { color = "#ff3d7f", roughness = .5 }); new[] { -1.0, 1.0 }.forEach((sd) => { var b = mesh(new THREE.ConeGeometry(.035, .07, 8), bw, coco); b.rotation.z = sd * Math.PI / 2; b.position.set(.1 + sd * .035, .12, .02); }); mesh(new THREE.SphereGeometry(.018, 8, 6), bw, coco).position.set(.1, .12, .02);
                }
                FC["smile"] = mesh(new THREE.TorusGeometry(.045, .01, 6, 14, Math.PI), mth, FC.Get<THREE.Group>("mouth")); FC.Get<THREE.Object3D>("smile").rotation.z = Math.PI; FC["o"] = mesh(new THREE.TorusGeometry(.028, .012, 8, 16), mth, FC.Get<THREE.Group>("mouth")); FC["flat"] = mesh(new THREE.BoxGeometry(.07, .012, .012), mth, FC.Get<THREE.Group>("mouth"));
            }
            /* ESŐKABÁT-SPINAKKER (2026-11-15 01:47, tulajdonos: „a sárga esőkabát legyen sokkal kidolgozottabb és részletesebb, mert így alig hasonlít
               egy esőkabátra, és legyen itt-ott lyukas”): régi, sárga PVC halász-esőkabát – raglános vállvarratok hegesztett, duplán tűzött varrással,
               viharlécezés a cipzár fölött patentokkal, mellzseb tépőzáras fedővel, két nagy rátett zseb fedővel (az egyik félig leszakadva), álló gallér,
               zsinóros kapucni stopperekkel, ráncos ujjak tépőzáras mandzsettával, akasztóhurok, kifakult címke. Kopás: sár- és olajfoltok, sókivirágzás,
               penészpöttyök, horzsolások, ahol kilátszik a szövetháló; ragasztószalagos és damillal varrt foltozás; ITT-OTT LYUKAS: szakadt, rojtos
               szélű lyukak (átlátszanak), kirojtolódott alsó szegély, felhasadt varrás. Domborítás (bump) a varratokra, zsebekre, ráncokra. */
            Action<Canvas2D, double, double> rcY = (g, w, h) =>
            {
                var gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#f6cb1e"); gr.addColorStop(.5, "#ecbb16"); gr.addColorStop(1, "#dca812"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
                for (int k = 0; k < 16; k++) { double x = rr(0, w), wd = rr(10, 60); var sh = g.createLinearGradient(x - wd, 0, x + wd, 0); sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(.5, $"rgba(255,250,210,{Js.str(rr(.06, .18))})"); sh.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = sh; g.fillRect(x - wd, 0, wd * 2, h); }
                for (int k = 0; k < 2600; k++) { g.fillStyle = Math.random() < .5 ? "rgba(120,90,10,.05)" : "rgba(255,255,220,.05)"; g.fillRect(rr(0, w), rr(0, h), 2, 2); }
            };
            /* ráncok: puha világos–sötét párok */
            Action<Canvas2D, double, double, double, double, double> rcCrease = (g, x0, y0, x1, y1, wd) =>
            {
                double nx = -(y1 - y0), ny = x1 - x0, L = or_(Math.hypot(nx, ny), 1), ox = nx / L * wd * .35, oy = ny / L * wd * .35, cx = (x0 + x1) / 2 + rr(-20, 20), cy = (y0 + y1) / 2 + rr(-20, 20);
                new (string, double, double, double)[] { ("rgba(90,60,0,.16)", ox, oy, wd), ("rgba(255,250,200,.2)", -ox, -oy, wd * .6) }.forEach((e) => { var (c, dx, dy, lw) = e; g.strokeStyle = c; g.lineWidth = lw; g.lineCap = "round"; g.beginPath(); g.moveTo(x0 + dx, y0 + dy); g.quadraticCurveTo(cx + dx, cy + dy, x1 + dx, y1 + dy); g.stroke(); });
            };
            Action<Canvas2D, List<double[]>, string> rcStitch = (g, pts, col) => { g.save(); g.strokeStyle = or_(col, "rgba(110,80,0,.75)"); g.lineWidth = 2.2; g.setLineDash(9, 6); g.beginPath(); pts.forEach((p, i) => { if (i != 0) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); g.restore(); };
            Action<Canvas2D, List<double[]>> rcSeam = (g, pts) =>
            {
                g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "rgba(150,110,0,.55)"; g.lineWidth = 14; g.beginPath(); pts.forEach((p, i) => { if (i != 0) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke();
                g.strokeStyle = "rgba(255,240,160,.35)"; g.lineWidth = 3; g.stroke(); g.restore(); rcStitch(g, pts.map((p) => new[] { p[0] - 6, p[1] }), null); rcStitch(g, pts.map((p) => new[] { p[0] + 6, p[1] }), null);
            };
            Action<Canvas2D, double, double, double> rcSnap = (g, x, y, r) =>
            {
                var gr = g.createRadialGradient(x - r * .3, y - r * .3, 1, x, y, r); gr.addColorStop(0, "#f4f4f0"); gr.addColorStop(.5, "#a9a9a2"); gr.addColorStop(1, "#5a5a54"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = "rgba(60,40,0,.6)"; g.lineWidth = 2; g.stroke();
                g.fillStyle = "rgba(120,60,20,.5)"; g.beginPath(); g.arc(x + r * .3, y + r * .5, r * .5, 0, TAU); g.fill();   /* rozsdafolt a patent alatt */
            };
            Action<Canvas2D, double, double, double, double, bool> rcPocket = (g, x, y, w, h, torn) =>
            {
                g.save(); g.fillStyle = "rgba(0,0,0,.18)"; uiRR(g, x + 6, y + 8, w, h, 14); g.fill(); g.fillStyle = "#efbf18"; uiRR(g, x, y, w, h, 14); g.fill(); g.strokeStyle = "rgba(140,100,0,.6)"; g.lineWidth = 4; g.stroke();
                rcStitch(g, new List<double[]> { new[] { x + 10, y + 10 }, new[] { x + 10, y + h - 10 }, new[] { x + w - 10, y + h - 10 }, new[] { x + w - 10, y + 10 } }, null); g.fillStyle = "rgba(90,60,0,.18)"; g.fillRect(x + 8, y + h * .55, w - 16, 6);
                g.save(); g.translate(x + (torn ? w * .78 : 0), y - 10); g.rotate(torn ? .32 : 0); g.translate(torn ? -w * .78 : 0, 0); g.fillStyle = "rgba(0,0,0,.25)"; uiRR(g, 4, 6, w + 8, h * .32, 12); g.fill(); g.fillStyle = "#f3c51c"; uiRR(g, -4, 0, w + 8, h * .32, 12); g.fill(); g.strokeStyle = "rgba(140,100,0,.7)"; g.lineWidth = 3; g.stroke();
                rcStitch(g, new List<double[]> { new[] { 6, h * .32 - 10 }, new[] { w + 2, h * .32 - 10 } }, null); rcSnap(g, w * .25, h * .2, 11); rcSnap(g, w * .75, h * .2, 11); g.restore();
                if (torn) { g.strokeStyle = "rgba(70,50,10,.8)"; g.lineWidth = 2; for (int k = 0; k < 8; k++) { g.beginPath(); g.moveTo(x + rr(4, w * .3), y - 8); g.lineTo(x + rr(4, w * .3), y + rr(4, 18)); g.stroke(); } }
                g.restore();
            };
            /* rojtos lyuk: sötét szakadt perem → kivágás → átfutó szövetszálak (a lyukban is látszanak) */
            Action<Canvas2D, double, double, double> rcHole = (g, x, y, r) =>
            {
                int n = 18; var pts = new List<double[]>(); for (int i = 0; i < n; i++) { double a = i / (double)n * TAU, q = r * (.55 + Math.random() * .7) * (i % 3 != 0 ? 1 : .75); pts.push(new[] { x + Math.cos(a) * q * 1.2, y + Math.sin(a) * q }); }
                g.save(); g.fillStyle = "rgba(90,60,10,.55)"; g.beginPath(); pts.forEach((p, i) => { double ex = x + (p[0] - x) * 1.35, ey = y + (p[1] - y) * 1.35; if (i != 0) g.lineTo(ex, ey); else g.moveTo(ex, ey); }); g.closePath(); g.fill();
                g.fillStyle = "rgba(255,245,200,.5)"; g.beginPath(); pts.forEach((p, i) => { double ex = x + (p[0] - x) * 1.12, ey = y + (p[1] - y) * 1.12; if (i != 0) g.lineTo(ex, ey); else g.moveTo(ex, ey); }); g.closePath(); g.fill();
                g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.beginPath(); pts.forEach((p, i) => { if (i != 0) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fill(); g.globalCompositeOperation = "source-over";
                g.strokeStyle = "rgba(240,232,205,.95)"; g.lineWidth = 2; for (int k = 0; k < 5; k++) { double a = rr(0, TAU), L2 = r * rr(.4, 1); g.beginPath(); g.moveTo(x + Math.cos(a) * r * 1.1, y + Math.sin(a) * r); g.lineTo(x + Math.cos(a) * r * 1.1 - Math.cos(a) * L2, y + Math.sin(a) * r - Math.sin(a) * L2 + rr(-6, 6)); g.stroke(); }
                g.restore();
            };
            Action<Canvas2D, double, double, double, double> rcMud = (g, w, h, n, yMin) =>
            {
                for (int k = 0; k < n; k++)
                {
                    double x = rr(0, w), y = rr(yMin * h, h), r0 = rr(4, 26); g.fillStyle = $"rgba({(int)rr(55, 85)},{(int)rr(40, 58)},{(int)rr(18, 30)},{Js.str(rr(.45, .8))})"; g.beginPath(); g.ellipse(x, y, r0, r0 * rr(.5, 1), rr(0, 3), 0, TAU); g.fill();
                    if (Math.random() < .5) { g.fillRect(x - 1.5, y, 3, rr(10, 60)); }
                    for (int s = 0; s < 4; s++) { g.beginPath(); g.arc(x + rr(-r0 * 2, r0 * 2), y + rr(-r0 * 2, r0 * 2), rr(1, 4), 0, TAU); g.fill(); }
                }
            };
            Action<Canvas2D, double, double, double> rcSalt = (g, w, h, n) => { for (int k = 0; k < n; k++) { g.strokeStyle = $"rgba(255,255,250,{Js.str(rr(.15, .35))})"; g.lineWidth = rr(1.5, 4); g.beginPath(); g.ellipse(rr(0, w), rr(0, h), rr(15, 60), rr(8, 30), rr(0, 3), 0, TAU); g.stroke(); } };
            Action<Canvas2D, double, double, double, double> rcScuff = (g, x, y, w, h) => { g.save(); g.fillStyle = "rgba(250,240,200,.55)"; g.beginPath(); g.ellipse(x, y, w, h, rr(-.5, .5), 0, TAU); g.fill(); g.clip(); g.strokeStyle = "rgba(160,140,90,.5)"; g.lineWidth = 1; for (double k = -w; k < w; k += 5) { g.beginPath(); g.moveTo(x + k, y - h); g.lineTo(x + k, y + h); g.stroke(); g.beginPath(); g.moveTo(x - w, y + k); g.lineTo(x + w, y + k); g.stroke(); } g.restore(); };
            Action<Canvas2D, double, double, double, double, double> rcTape = (g, x, y, w, h, a) =>
            {
                g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = "rgba(0,0,0,.2)"; g.fillRect(-w / 2 + 4, -h / 2 + 5, w, h); var gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, "#a9adb0"); gr.addColorStop(.5, "#d4d7d9"); gr.addColorStop(1, "#8e9295"); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h);
                g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 1; for (double k = -w / 2; k < w / 2; k += 4) { g.beginPath(); g.moveTo(k, -h / 2); g.lineTo(k + 2, h / 2); g.stroke(); } g.fillStyle = "rgba(60,50,30,.35)"; g.fillRect(-w / 2, -h / 2, w, h * .12); for (int k = 0; k < 6; k++) g.fillRect(rr(-w / 2, w / 2), rr(-h / 2, h / 2), rr(6, 20), rr(3, 8)); g.restore();
            };
            var coatT = canvasTex(1024, 1536, (g, w, h) =>
            {
                rcY(g, w, h);
                for (int k = 0; k < 46; k++) { double x = rr(0, w), y = rr(0, h); rcCrease(g, x, y, x + rr(-160, 160), y + rr(40, 220), rr(10, 28)); }
                for (int k = 0; k < 10; k++) { double y = rr(h * .35, h * .95); rcCrease(g, rr(0, w * .3), y, rr(w * .7, w), y + rr(-60, 60), rr(14, 30)); }
                /* raglános vállvarratok és oldalvarratok */
                rcSeam(g, new List<double[]> { new[] { w * .38, 0 }, new[] { w * .3, h * .06 }, new[] { w * .14, h * .2 } }); rcSeam(g, new List<double[]> { new[] { w * .62, 0 }, new[] { w * .7, h * .06 }, new[] { w * .86, h * .2 } }); rcSeam(g, new List<double[]> { new[] { w * .06, h * .22 }, new[] { w * .05, h } }); rcSeam(g, new List<double[]> { new[] { w * .94, h * .22 }, new[] { w * .95, h } });
                /* nyakkivágás + álló gallér pereme, akasztóhurok */
                g.fillStyle = "rgba(150,110,0,.6)"; g.beginPath(); g.ellipse(w / 2, 0, 150, 92, 0, 0, Math.PI); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.ellipse(w / 2, 0, 128, 76, 0, 0, Math.PI); g.fill(); g.globalCompositeOperation = "source-over"; rcStitch(g, JsArray.from(13, (i) => new[] { w / 2 + Math.cos(i / 12.0 * Math.PI) * 140, Math.sin(i / 12.0 * Math.PI) * 86 }), null);
                /* viharléc a cipzár fölött, patentokkal */
                g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(w / 2 - 30, h * .055, 14, h); g.fillStyle = "#f1c21a"; g.fillRect(w / 2 - 18, h * .05, 84, h); g.strokeStyle = "rgba(140,100,0,.7)"; g.lineWidth = 4; g.strokeRect(w / 2 - 18, h * .05, 84, h);
                rcStitch(g, new List<double[]> { new double[] { w / 2 - 6, h * .06 }, new double[] { w / 2 - 6, h } }, null); rcStitch(g, new List<double[]> { new double[] { w / 2 + 54, h * .06 }, new double[] { w / 2 + 54, h } }, null); for (int k = 0; k < 8; k++) rcSnap(g, w / 2 + 24, h * (.1 + k * .11), 15);
                g.strokeStyle = "#7d7d76"; g.lineWidth = 6; g.setLineDash(5, 4); g.beginPath(); g.moveTo(w / 2 - 24, h * .06); g.lineTo(w / 2 - 24, h); g.stroke(); g.setLineDash();   /* kilátszó cipzárfogak */
                /* mellzseb tépőzárral, kifakult címke */
                g.fillStyle = "rgba(0,0,0,.16)"; uiRR(g, w * .66 + 5, h * .22 + 6, 170, 140, 10); g.fill(); g.fillStyle = "#efbf18"; uiRR(g, w * .66, h * .22, 170, 140, 10); g.fill(); rcStitch(g, new List<double[]> { new[] { w * .66 + 8, h * .22 + 8 }, new[] { w * .66 + 8, h * .22 + 132 }, new[] { w * .66 + 162, h * .22 + 132 }, new[] { w * .66 + 162, h * .22 + 8 } }, null);
                g.fillStyle = "#e3b414"; uiRR(g, w * .66 - 6, h * .22 - 12, 182, 52, 10); g.fill(); g.fillStyle = "rgba(80,70,50,.5)"; g.fillRect(w * .66 + 40, h * .22 + 30, 90, 14);
                g.fillStyle = "rgba(20,20,24,.75)"; uiRR(g, w * .17, h * .24, 150, 56, 6); g.fill(); g.fillStyle = "rgba(240,230,200,.6)"; g.font = "900 30px system-ui, sans-serif"; g.fillText("ZEPHYR", w * .17 + 14, h * .24 + 38); g.fillStyle = "rgba(240,215,60,.25)"; g.fillRect(w * .17, h * .24 + 30, 150, 26);
                /* két nagy rátett zseb (a jobb félig leszakadva) */
                rcPocket(g, w * .1, h * .6, 290, 240, false); rcPocket(g, w * .6, h * .6, 290, 240, true);
                /* kopás: horzsolások, ahol kilátszik a szövetháló; sár, olaj, só, penész */
                for (int k = 0; k < 9; k++) rcScuff(g, rr(60, w - 60), rr(h * .1, h * .95), rr(14, 46), rr(8, 24));
                rcMud(g, w, h, 70, .45); g.fillStyle = "rgba(40,30,20,.3)"; for (int k = 0; k < 5; k++) { g.beginPath(); g.ellipse(rr(0, w), rr(h * .2, h), rr(20, 50), rr(10, 26), rr(0, 3), 0, TAU); g.fill(); }   /* olajfoltok */
                rcSalt(g, w, h, 30); for (int k = 0; k < 260; k++) { g.fillStyle = $"rgba({(int)rr(40, 70)},{(int)rr(60, 80)},{(int)rr(30, 50)},{Js.str(rr(.2, .5))})"; g.beginPath(); g.arc(rr(0, w), h - Math.pow(Math.random(), 2) * h * .3, rr(1, 4), 0, TAU); g.fill(); }
                g.fillStyle = "rgba(90,65,20,.35)"; g.fillRect(0, h * .9, w, h * .1);   /* sáros alsó szél */
                /* foltozás: ragasztószalag keresztben, damillal varrt vászonfolt */
                rcTape(g, w * .3, h * .4, 170, 50, .5); rcTape(g, w * .3, h * .4, 150, 46, -.6); rcTape(g, w * .82, h * .47, 120, 40, .15);
                g.fillStyle = "#c9b98a"; g.beginPath(); g.moveTo(w * .22, h * .82); g.lineTo(w * .36, h * .8); g.lineTo(w * .37, h * .9); g.lineTo(w * .21, h * .91); g.closePath(); g.fill(); g.strokeStyle = "rgba(240,240,255,.9)"; g.lineWidth = 2; for (int k = 0; k < 14; k++) { double t2 = k / 13.0; g.beginPath(); g.moveTo(w * (.22 + .14 * t2) - 6, h * (.815 - .02 * t2) - 6); g.lineTo(w * (.22 + .14 * t2) + 6, h * (.815 - .02 * t2) + 6); g.stroke(); }
                /* LYUKAK – itt-ott: szakadt, rojtos szélű, átlátszó */
                new[] { new[] { .42, .3, 22 }, new[] { .8, .32, 16 }, new[] { .18, .5, 30 }, new[] { .72, .74, 26 }, new[] { .46, .86, 34 }, new[] { .9, .62, 14 }, new[] { .12, .76, 18 }, new[] { .58, .46, 12 } }.forEach((e) => rcHole(g, w * e[0], h * e[1], e[2]));
                /* felhasadt oldalvarrás és rojtos, kicsipkézett alsó szegély */
                g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.beginPath(); g.moveTo(w * .955, h * .7); g.lineTo(w * .975, h * .78); g.lineTo(w * .95, h * .86); g.lineTo(w * .94, h * .78); g.closePath(); g.fill();
                g.beginPath(); g.moveTo(0, h); for (double x = 0; x <= w; x += 18) g.lineTo(x, h - rr(4, 30) - (Math.random() < .12 ? rr(30, 90) : 0)); g.lineTo(w, h); g.closePath(); g.fill(); g.globalCompositeOperation = "source-over";
                g.strokeStyle = "rgba(235,225,195,.9)"; g.lineWidth = 2; for (int k = 0; k < 40; k++) { double x = rr(0, w); g.beginPath(); g.moveTo(x, h - 40); g.lineTo(x + rr(-6, 6), h - rr(0, 20)); g.stroke(); }
            });
            coatT.anisotropy = 4;
            var sleeveT = canvasTex(512, 768, (g, w, h) =>
            {
                rcY(g, w, h); for (int k = 0; k < 14; k++) { double y = h * (.15 + k * .06) + rr(-10, 10); rcCrease(g, 0, y, w, y + rr(-40, 40), rr(10, 22)); } rcSeam(g, new List<double[]> { new[] { w * .5, 0 }, new[] { w * .5, h } });
                g.fillStyle = "#e0ad12"; g.fillRect(0, h * .86, w, h * .14); g.fillStyle = "rgba(70,60,40,.55)"; g.fillRect(w * .1, h * .9, w * .3, h * .06); rcStitch(g, new List<double[]> { new[] { 0, h * .86 }, new[] { w, h * .86 } }, null);   /* tépőzáras mandzsetta */
                rcMud(g, w, h, 26, .5); rcSalt(g, w, h, 10); rcScuff(g, w * .3, h * .45, 30, 14); rcHole(g, w * .7, h * .5, 16); rcHole(g, w * .25, h * .7, 11);
            });
            var hoodT = canvasTex(512, 512, (g, w, h) =>
            {
                rcY(g, w, h); for (int k = 0; k < 10; k++) rcCrease(g, rr(0, w), rr(0, h), rr(0, w), rr(0, h), rr(10, 22)); rcSeam(g, new List<double[]> { new[] { w * .5, 0 }, new[] { w * .5, h } }); g.fillStyle = "rgba(150,110,0,.4)"; g.fillRect(0, h * .9, w, h * .1); rcStitch(g, new List<double[]> { new[] { 0, h * .9 }, new[] { w, h * .9 } }, null);
                rcMud(g, w, h, 10, .3); rcSalt(g, w, h, 6); rcHole(g, w * .3, h * .45, 14);
            });
            var coatM = std(new THREE.MatParams { map = coatT, bumpMap = coatT, bumpScale = 2.5, roughness = .38, side = THREE.DoubleSide, alphaTest = .45 }); var slM = std(new THREE.MatParams { map = sleeveT, bumpMap = sleeveT, bumpScale = 2.5, roughness = .38, side = THREE.DoubleSide, alphaTest = .45 }); var hdM = std(new THREE.MatParams { map = hoodT, bumpMap = hoodT, bumpScale = 2.5, roughness = .38, side = THREE.DoubleSide, alphaTest = .45 });
            var coat = new THREE.Group(); mast.add(coat); coat.visible = false; mast.userData["coat"] = coat;
            int cN = 18, cM = 24; var cPos = new float[(cN + 1) * (cM + 1) * 3]; var cUv = new float[(cN + 1) * (cM + 1) * 2]; var cIdx = new List<int>();
            for (int j = 0; j <= cM; j++) for (int i = 0; i <= cN; i++) { int k = j * (cN + 1) + i; cUv[k * 2] = (float)(i / (double)cN); cUv[k * 2 + 1] = (float)(1 - j / (double)cM); }
            for (int j = 0; j < cM; j++) for (int i = 0; i < cN; i++) { int a = j * (cN + 1) + i, b = a + 1, c = a + cN + 1, d = c + 1; cIdx.push(a, b, c, b, d, c); }
            var cGeo = new THREE.BufferGeometry(); cGeo.setAttribute("position", new THREE.BufferAttribute(cPos, 3)); cGeo.setAttribute("uv", new THREE.BufferAttribute(cUv, 2)); cGeo.setIndex(cIdx); W.disposables.push(cGeo);
            var coatBody = new THREE.Mesh(cGeo, coatM); coatBody.frustumCulled = false; coat.add(coatBody);
            /* ráncos ujjak (esztergált profil redőkkel), tépőzáras mandzsetta füllel, kilógó bélés-szálak */
            var sleeves = new[] { -1.0, 1.0 }.map((sd) =>
            {
                var sg = new THREE.Group(); coat.add(sg); var prof = new List<THREE.Vector2>(); for (int k = 0; k <= 24; k++) { double v = k / 24.0; prof.push(new THREE.Vector2(.15 + .035 * v + (.007 * Math.sin(v * 29 + sd) + .005 * Math.sin(v * 61 + 2 * sd)) * (v > .1 && v < .86 ? 1 : 0) - (v > .55 && v < .66 ? .012 : 0), -v * .86)); }
                var sl = new THREE.LatheGeometry(prof.reverse(), 16); mesh(sl, slM, sg); var cuff = new THREE.TorusGeometry(.18, .028, 6, 16); cuff.rotateX(Math.PI / 2); cuff.translate(0, -.85, 0); mesh(cuff, std(new THREE.MatParams { color = "#c99e14", roughness = .45 }), sg);
                var tab = new THREE.BoxGeometry(.09, .05, .014); tab.translate(.12, -.83, .12); tab.rotateY(.6); mesh(tab, std(new THREE.MatParams { color = "#d8a814", roughness = .5 }), sg); return (sg: sg, sd: sd);
            });
            /* kapucni: mélyített, zsinórcsatornás perem, lógó zsinór stopperekkel (a szélben leng) */
            var hood = new THREE.Group(); coat.add(hood);
            {
                var hg = new THREE.SphereGeometry(.26, 18, 12, Math.PI * .65, Math.PI * 1.7, 0, Math.PI * .7); hg.scale(1, 1.18, 1.12); mesh(hg, hdM, hood); var rim = new THREE.TorusGeometry(.2, .025, 6, 20, Math.PI * 1.3); rim.rotateZ(-Math.PI * .15); rim.scale(1, 1.15, 1); rim.rotateX(-.25); rim.translate(0, .02, .2); mesh(rim, std(new THREE.MatParams { color = "#d4a414", roughness = .4 }), hood);
                var col = new THREE.CylinderGeometry(.17, .19, .14, 18, 1, true, Math.PI * .2, Math.PI * 1.6); col.translate(0, -.2, -.02); mesh(col, slM, hood);
            }
            var cords = new[] { -1.0, 1.0 }.map((sd) =>
            {
                var cg = new THREE.Group(); cg.position.set(sd * .14, -.08, .22); hood.add(cg); mesh(new THREE.CylinderGeometry(.006, .006, .3, 4).translate(0, -.15, 0), std(new THREE.MatParams { color = "#e8e2d0", roughness = .8 }), cg);
                mesh(new THREE.CylinderGeometry(.018, .018, .04, 8).translate(0, -.22, 0), std(new THREE.MatParams { color = "#1b1d22", roughness = .5 }), cg); mesh(new THREE.SphereGeometry(.012, 6, 4).translate(0, -.3, 0), std(new THREE.MatParams { color = "#e8e2d0", roughness = .8 }), cg); return cg;
            });
            var coatLine = rodBetween(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), .008, rope, mast, 4);
            var crew = new List<THREE.Group>();
            if (Js.truthy(o["crew"])) { var p = makePerson(JsObj.of("banana", true, "beard", true, "top", "#e9e1cf", "bot", "#4a5a6a", "hair", "#4a3424", "seed", or_(o.num("seed", 0), 2), "bareLegs", true, "shoe", "#d29a72", "sleeve", false)); body.add(p); crew.push(p); }
            var S = new ClsBoatS { side = 1, boom = .2, luff = 0, heel = 0, pitch = 0, spin = 0, awa = null, aws = 6, rud = 0, t = 0, scare = 0 };
            var _a = new THREE.Vector3(); var _b = new THREE.Vector3(); var _up = new THREE.Vector3(0, 1, 0); var _q = new THREE.Vector3();
            Action<THREE.Object3D, THREE.Vector3, THREE.Vector3> setRod = (m, a, b) => { _q.subVectors(b, a); double L = Math.max(_q.length(), 1e-4); m.position.copy(a); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(_up, _q.multiplyScalar(1 / L)); };
            G.userData = JsObject.assign(G.userData, JsObj.of("S", S, "body", body, "mast", mast, "deckY", .3, "seat", new THREE.Vector3(0, .3 + FLOAT, -1.25), "cls", "tutaj", "hullLB", new double[] { 1.75, 1.05 }, "chartAt", new THREE.Vector3(.62, .62 + FLOAT, -.5), "cocoChart", true));   /* a kókusz-kijelző tőled balra, bambuszkarón – így Kókusz Kata szabadon látszik */
            { var post = new THREE.CylinderGeometry(.025, .03, .42, 7); post.translate(.62, .27 + .21, -.5); mesh(post, std(new THREE.MatParams { color = "#c9b06a", roughness = .8 }), body); }
            Action<double> update = (dt) =>
            {
                S.t += dt; double A = S.awa != null ? S.awa.Value : 60, U = or_(S.aws, 6);
                /* négyszögletes ponyva a két vízszintes rúd között: hátszélben keresztben áll, félszélben a szél alá fordul; a domborulat mindig előre (a szél alá) dagad */
                double yT = S.side * clamp((180 - A) * .3, 0, 25) * D2R; S.boomS = S.boomS == null ? yT : S.boomS.Value + (yT - S.boomS.Value) * Math.min(1, dt * 1.5); S.boom = S.boomS.Value;
                sailG.rotation.y = -S.boom; boom.rotation.y = -S.boom; yard.rotation.y = -S.boom; double lf = clamp(1 - (A - 32) / 16, 0, 1); S.luff = lf; double sp = or_(S.spin, 0); S.furl = or_(S.furl, 0) + ((sp > .05 ? 1 : 0) - or_(S.furl, 0)) * Math.min(1, dt * .9); double fu = S.furl; ties.forEach((tie) => { tie.visible = fu > .75; });
                {
                    var p = sail.geo.attributes.position; int nu = 8, nv = 8; double k1 = clamp(U / 7, .3, 1.15) * (1 - lf * .85) * (1 - fu);
                    for (int j = 0; j <= nv; j++) for (int i = 0; i <= nu; i++)
                        {
                            int k = j * (nu + 1) + i; double u = i / (double)nu, v = j / (double)nv;
                            double bulge = .34 * k1 * Math.sin(Math.PI * u) * Math.sin(Math.PI * (.12 + .88 * v)) + (lf > .05 ? .1 * lf * Math.sin(S.t * 9 - u * 6 + v * 3) : 0) + .02 * Math.sin(S.t * 4.3 + u * 5) * k1;
                            p.setXYZ(k, (-1.05 + 2.1 * u) * (1 - .08 * fu), .58 + v * (yardY - .62) * (1 - fu) + fu * (.05 + .07 * Math.sin(v * Math.PI * 6 + u * 2) * (.5 + .5 * Math.sin(u * 11))) - .06 * Math.sin(Math.PI * u) * (1 - v) * (1 - fu), bulge + fu * .07 * Math.sin(v * Math.PI * 5 + u * 3));
                        }
                    /* hátszélben a rúdra csomózott ponyva-batyu */
                    p.needsUpdate = true; sail.geo.computeVertexNormals();
                }
                body.rotation.set(S.pitch + .02 * Math.sin(S.t * 1.7), 0, S.heel + .03 * Math.sin(S.t * 1.3), "YXZ");   /* 18:34: ugyanúgy dől, mint a nagy hajó */
                oar.rotation.y = or_(S.rud, 0) * .5; swR.rotation.z = or_(S.rud, 0) * 2.4;   /* a botkerék a fordulás irányába forog */
                /* esőkabát-spinakker */
                coat.visible = sp > .03; coatLine.visible = coat.visible;
                if (coat.visible)
                {
                    double fill = clamp(U / 6, .4, 1.25) * sp, sa = -S.side * clamp(A - 100, 0, 75) * D2R * .5; coat.position.set(Math.sin(sa) * .6 * sp, mastH - .6, .9 + .9 * sp); coat.rotation.set(-.15 * fill, sa, Math.sin(S.t * 1.4) * .06);
                    var p = cGeo.attributes.position;
                    for (int j = 0; j <= cM; j++) for (int i = 0; i <= cN; i++)
                        {
                            int k = j * (cN + 1) + i; double u = i / (double)cN, v = j / (double)cM, wdt = .55 + .25 * (1 - v);
                            p.setXYZ(k, (u - .5) * 2 * wdt * (1 - .06 * Math.max(0, 1 - v * 5)), -v * 1.9 * (.5 + .5 * sp) - Math.pow(Math.abs(u - .5) * 2, 1.7) * .2 * Math.max(0, 1 - v * 1.6), Math.sin(Math.PI * u) * .55 * fill * Math.sin(Math.PI * (.15 + .85 * v)) + .06 * Math.sin(S.t * 7 - v * 5 + u * 3) * (1.2 - fill));
                        }
                    p.needsUpdate = true; cGeo.computeVertexNormals();
                    sleeves.forEach((q, i) => { q.sg.position.set(q.sd * .72, -.25, .05); q.sg.rotation.set(-.6 * fill + .25 * Math.sin(S.t * 5.3 + i * 2), 0, q.sd * (1.2 + .35 * Math.sin(S.t * 3.7 + i))); });
                    hood.position.set(0, .05, -.05); hood.rotation.x = -.6 + .15 * Math.sin(S.t * 2.1); cords.forEach((cg, i) => { cg.rotation.set(.4 * fill + .35 * Math.sin(S.t * 6.1 + i * 1.7), 0, .3 * Math.sin(S.t * 4.3 + i)); });
                    mast.updateMatrixWorld(true); _a.set(0, mastH - .12, .03); _b.copy(coat.position); setRod(coatLine, _a, _b);
                }
                /* a kókusz arca */
                S.scare = Math.max(0, S.scare - dt); string mood = S.scare > 0 ? "jaj" : U > 8 ? "fel" : U < 3.5 ? "unat" : "vidam"; double t = S.t;
                coco.position.y = .45 + (mood == "jaj" ? .12 * Math.sin(Math.min(1, (1.6 - S.scare) * 3) * Math.PI) : 0); coco.position.x = 0 + (mood == "fel" ? .006 * Math.sin(t * 60) : 0);
                coco.rotation.y = Math.PI + .25 * Math.sin(t * .5) + (mood == "unat" ? .25 : 0);   /* mindig feléd néz */
                coco.rotation.z = mood == "unat" ? .15 + .05 * Math.sin(t * .7) : mood == "vidam" ? .08 * Math.sin(t * 2.2) : 0;
                double yawn = mood == "unat" ? Math.max(0, Math.sin(t * .6)) : 0, blink = (t % 3.7) < .12 ? 1 : 0;
                FC.Get<List<JsObj>>("eyes").forEach((q) =>
                {
                    double big = mood == "jaj" ? 1.45 : mood == "fel" ? 1.25 : 1; q.Get<THREE.Object3D>("ball").scale.setScalar(big); var pu = q.Get<THREE.Object3D>("pu"); pu.scale.setScalar(mood == "jaj" ? .7 : 1); pu.position.set(mood == "fel" ? .008 * Math.sin(t * 9) : 0, mood == "unat" ? -.01 : 0, .032 * big);
                    double close = mood == "unat" ? .55 + .3 * yawn : blink != 0 ? 1 : mood == "jaj" ? 0 : .12; var lid = q.Get<THREE.Object3D>("lid"); lid.rotation.x = -Math.PI / 2 + close * Math.PI * .5 - (1 - close) * .6; lid.visible = close > .05;
                    var brow = q.Get<THREE.Object3D>("brow"); brow.position.y = (mood == "jaj" || mood == "fel" ? .075 : mood == "unat" ? .045 : .06); brow.rotation.z = q.num("sd") * (mood == "fel" ? -.35 : mood == "unat" ? .15 : mood == "jaj" ? -.15 : .1);
                });
                FC.Get<THREE.Object3D>("smile").visible = mood == "vidam"; FC.Get<THREE.Object3D>("lip").visible = mood == "vidam" || mood == "unat"; FC.Get<THREE.Object3D>("o").visible = mood == "jaj" || mood == "fel" || yawn > .6; FC.Get<THREE.Object3D>("flat").visible = mood == "unat" && yawn <= .6;
                FC.Get<THREE.Object3D>("o").scale.set(1, mood == "jaj" ? 1.5 : yawn > .6 ? 1.3 + yawn * .5 : 1.1 + .15 * Math.sin(t * 20), 1);
                /* a zokni lóg és lobog: erős szélben vízszintesen, a fejrész csapkod */
                { double k = clamp(U / 7, 0, 1.2); sockG.rotation.y = -S.side * .9 + .25 * Math.sin(S.t * 4.3); sockG.rotation.z = (-.85 * k + .12 * Math.sin(S.t * 6.1) * k) * -1; G.userData.Get<THREE.Object3D>("sockFoot").rotation.x = .5 * Math.sin(S.t * 7.3) * k; }
                crew.forEach((p) => { p.position.set(-.2, .28 - .45 + .02, -1.45); p.rotation.y = .2; posePerson(p, dt, JsObj.of("sit", 1.0, "pull", false, "armR", -.3, "turn", .4 * Math.sin(S.t * .3))); });
            };
            G.userData["update"] = update;
            update(0); return G;
        }

        /// A dingik/tutaj képkockánkénti állapota (JS: const S = { side, boom, luff, heel, pitch, spin, awa, aws, rud, t, … }).
        public sealed class ClsBoatS : JsObj
        {
            public double side, boom, jib, luff, heel, pitch, spin, aws, rud, t, crewS, trap, scare, furl;
            /// awa: null, amíg a szimuláció nem ad látszólagos szélirányt.
            public double? awa;
            /// boomS: a bum simított szöge (első képkockán null).
            public double? boomS;
        }
    }
}
