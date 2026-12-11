// FILE: Assets/BR2/Game/G_05p_kikoto_part.cs
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/P. A KIKÖTŐ PARTJA (2026. nov. 15., a tulajdonos kérése a kikötő-jelentés után:
           „a kikötő mögött legyen strand, szép füves napozórész napágyakkal, kempingágyakkal, mint a valódi zamárdi kikötő mögött”)
           A korábbi háttér egy lapos, egyszínű homoklap volt (a Balaton-táj belső gyűrűje), amely ferde éllel ért véget, a móló töve és az iskola a vízben állt.
           Most: saját, megvilágított partfelület a kikötő körül – hullámverés-sáv, homokos strand, kavicsos sétány öltözőkabinokkal és padokkal,
           füves napozórét fűcsomókkal, napágyak és kempingágyak párosával, napernyők, a háttérben platánsor (a zamárdi Nagy szabadstrand mintájára),
           keletre kőhullámtörő a világítótoronyhoz. Rajzolási hívás: kb. 14 (példányosított napágyak, ernyők, fűcsomók; összeolvasztott fák). */
        public static JsObj LAND = new JsObj();
        /* a Balaton-táj magassága a kikötő körül, előre kimérve (x −112…112, z 0…96, 4 m-es rács; érték = (y + 1) · 10, '0' = nincs táj) */
        public static readonly string LAND_T = "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000;0000000000000000000000000000000000000000000000000005=?@@@@00000000000000000000000000000000000000000000008;?@@@@@@@A0000000000000000000000000000000000000000006<@@AAAAAAAAAAB00000000000000000000000000000000000005<?@ABBCCCCCCCCCBBCCC000000000000000000000000000000057;@ABCDEEEEEEEEEEDDDDDDDD00000000000000000000000000005>@BDEFGGHHHHHHHGGGFFFFFEEEFF=00000000000000000000000009@CFHHIJJJJJJJJJIIIIHHHGGGGGGGGF0000000000000000000000000CIJKKKKKKKKKKKKKKJJJJIIIIHHHHHII0000000000000000000000000KKKLLLLLLLLLKKKKKKKKJJJJJJIIIJJJC000000000000000000000000LLLLLLLLLLLLLLLKKKKKKKKKKJJJJJKKI000000000000000000000000MMMMMMMMMMLLLLLLLLKKKKKKKKKKKKKKK400000000000000000000003MMMMMMMMMMMMMLLLLLLLLKKKKKKKKKKKKG00000000000000000005405NNNNNNNNNNMMMMMMLLLLLLLLLLLKKKLLLK000000000000000400479;:OOOOOOONNNNNNMMMMMLLLLLLLLzzzLLLLL9000000000000036837:<>>PPOOOOOOOOONNNNMMMMMMLLLLLzzzLLLLLJ000000000430369;<>>??@PPPPPPPPPOOOONNNNMMMMMMMMMzzzLMMMML0000000046858;=>??@@AAQQQQQQQPPPPOOOONNNNNNMMMMMMMMMMMMMM@00000068:<=>>??@AABBCRRRRQQQQQQQPPPOOOONNNNNNNNMMMMMMMNML000058:<>>?@@@AABBCCDSSRRRRRRRRQQQPPPPOOOOONNNNNNNNNNNNNM0058;=>>?@@AAABCCDDEFTTTSSSSSSSRRRQQQPPPPOOOOOOOOOOOOOOONH:=>>??@@AABBCCDEEFFGUUUUUUTTTTTSSRRRQQQQPPPPPPPPPPPPPPPPM>???@@AABBCCDEEFGGHH";

        public static double landTerr(double x, double z)
        {
            double fx = (x + 112) / 4, fz = z / 4; if (fx < 0 || fz < 0 || fx > 56 || fz > 24) return -1;
            int i0 = (int)JsMath.floor(fx), j0 = (int)JsMath.floor(fz); double tx = fx - i0, tz = fz - j0;
            Func<int, int, double> v = (i, j) => { i = (int)clamp(i, 0, 56); j = (int)clamp(j, 0, 24); double cc = LAND_T.charCodeAt(j * 57 + i) - 48; return cc / 10 - 1; };
            double a = v(i0, j0), b = v(i0 + 1, j0), c = v(i0, j0 + 1), d = v(i0 + 1, j0 + 1), m = JsMath.min(JsMath.max(a, b, c, d), JsMath.max(a, b) + .6, JsMath.max(c, d) + .6);
            return JsMath.min(m, (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz);
        }
        /* a part vonala (z, ahol a víz és a homok találkozik); keleten a part dél felé fordul, a kikötői iroda alatt kis földnyelv */
        public static double landShore(double x) { return 3.2 + .55 * JsMath.sin(x * .11) + .4 * JsMath.sin(x * .037 + 1) - 3.6 * JsMath.exp(-JsMath.pow((x + 3.6) / 4.2, 2)) + (x > 44 ? JsMath.pow(x - 44, 2) * .018 : 0) + (x < -96 ? JsMath.pow(-96 - x, 2) * .03 : 0); }
        /* a part felszíne (helyi y) */
        public static double landY(double x, double z)
        {
            double d = z - landShore(x); double y;
            if (d < 0) y = JsMath.max(-1.4, d * .2); else if (d < 5) y = .03 + .59 * smooth(d / 5); else y = .62 + JsMath.max(0, z - 15) * .034 + JsMath.max(0, z - 50) * .03;
            if (d > 2) { double t = landTerr(x, z); if (t > -.9) y = JsMath.max(y, t + .06); }
            return y;
        }
        public static double landGrassK(double x, double z) { double d = z - landShore(x); return smooth(clamp((d - 6.2) / 2.2, 0, 1)); }
        /* a sétány középvonala */
        public static readonly Func<double, double> landPromZ = (x) => landShore(x) + 7.6 + .5 * JsMath.sin(x * .05);

        public sealed class LandItem { public double x, z, r; public bool camp; public int c; }

        public static void harborLand(THREE.Object3D env)
        {
            var G = new THREE.Group(); G.name = "part"; env.add(G); LAND["G"] = G;
            /* ---------- FELSZÍN: 1,6 m-es rács, csúcsszínnel (víz alatti homok → nedves homok → száraz homok → fű), finom szemcsés textúrával ---------- */
            double X0 = -112, X1 = 112, Z0 = -8, Z1 = 96; int NX = 141, NZ = 66; var pos = new List<double>(); var col = new List<double>(); var uv = new List<double>(); var idx = new List<int>(); var c = new THREE.Color();
            var cWet = new THREE.Color("#9c8b67"); var cSand = new THREE.Color("#e2cf9f"); var cDry = new THREE.Color("#ecdcb2"); var cGrass = new THREE.Color("#6f9a3e"); var cGrass2 = new THREE.Color("#86ad4a"); var cUnder = new THREE.Color("#8f8466");
            for (int j = 0; j < NZ; j++) for (int i = 0; i < NX; i++)
                {
                    double x = X0 + (X1 - X0) * i / (NX - 1), z = Z0 + (Z1 - Z0) * j / (NZ - 1), y = landY(x, z), d = z - landShore(x);
                    pos.push(x, y, z); uv.push(x / 3, z / 3);
                    if (d < 0) c.copy(cUnder).lerp(cWet, clamp(1 + d / 3, 0, 1)); else if (d < 1.2) c.copy(cWet).lerp(cSand, d / 1.2); else c.copy(cSand).lerp(cDry, clamp((d - 1.2) / 3, 0, 1));
                    double gk = landGrassK(x, z); if (gk > 0) { double n = .5 + .5 * JsMath.sin(x * .31 + JsMath.sin(z * .23) * 2) * JsMath.sin(z * .27 + x * .05); c.lerp(new THREE.Color().copy(cGrass).lerp(cGrass2, n), gk); }
                    col.push(c.r, c.g, c.b);
                }
            for (int j = 0; j < NZ - 1; j++) for (int i = 0; i < NX - 1; i++) { int a = j * NX + i, b = a + 1, cc = a + NX, d = cc + 1; idx.push(a, cc, b, b, cc, d); }
            var gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); gg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); gg.setIndex(idx); gg.computeVertexNormals();
            var grain = canvasTex(256, 256, (g, w, h) =>
            {
                g.fillStyle = "#cfcfcf"; g.fillRect(0, 0, w, h); for (int k = 0; k < 2600; k++) { int v = (int)(150 + rand() * 105); g.fillStyle = $"rgb({v},{v},{v})"; g.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1 + rand() * 2); }
                for (int k = 0; k < 900; k++) { int v = (int)(120 + rand() * 80); g.strokeStyle = $"rgba({v},{v},{v},.5)"; g.lineWidth = 1; double x = rand() * w, y = rand() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rand() * 3 - 1.5, y - 2 - rand() * 4); g.stroke(); }
            }, JsObj.of("repeat", new List<object> { 1.0, 1.0 }));
            var gm = std(new THREE.MatParams { map = grain, vertexColors = true, roughness = .96 }); var ground = mesh(gg, gm, G); ground.receiveShadow = true; LAND["ground"] = ground;
            /* hullámverés: világos, hullámzó habcsík a parton (egy keskeny szalag a part vonalán) */
            {
                var P = new List<double>(); var U = new List<double>(); for (double x = -110; x <= 110; x += 1) { double z = landShore(x); P.push(x, .035, z - .5, x, .045, z + .45); U.push(x / 6, 0, x / 6, 1); }
                var ii = new List<int>(); for (int k = 0; k < (P.Count / 6) - 1; k++) { int a = k * 2; ii.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
                var fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); fg.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); fg.setIndex(ii); fg.computeVertexNormals();
                var ft = canvasTex(512, 64, (g, w, h) =>
                {
                    g.clearRect(0, 0, w, h); for (int k = 0; k < 60; k++) { double x = rand() * w, y = 20 + rand() * 30; g.fillStyle = $"rgba(255,255,255,{str(.25 + rand() * .45)})"; g.beginPath(); g.ellipse(x, y, 10 + rand() * 40, 2 + rand() * 5, 0, 0, TAU); g.fill(); }
                    var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.6, "rgba(255,255,255,.35)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
                }, JsObj.of("repeat", new List<object> { 1.0, 1.0 }));
                ft.wrapS = THREE.RepeatWrapping; var fm = basic(new THREE.MatParams { map = ft, transparent = true, depthWrite = false }); var foam = mesh(fg, fm, G); foam.renderOrder = 2; LAND["foam"] = ft;
            }
            /* ---------- KAVICSOS SÉTÁNY (2,6 m széles, szegéllyel) ---------- */
            {
                var P = new List<double>(); var U = new List<double>(); var ii = new List<int>(); int n = 0;
                for (double x = -104; x <= 104; x += 1)
                {
                    double z = landPromZ(x); foreach (var o in new[] { -1.3, 1.3 }) { P.push(x, landY(x, z + o) + .035, z + o); U.push(x / 2.6, o > 0 ? 1 : 0); }
                    if (n != 0) { int a = (n - 1) * 2; ii.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } n++;
                }
                var pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); pg.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); pg.setIndex(ii); pg.computeVertexNormals();
                var gt = canvasTex(256, 256, (g, w, h) =>
                {
                    g.fillStyle = "#cfc5ae"; g.fillRect(0, 0, w, h); for (int k = 0; k < 1700; k++) { int v = (int)(150 + rand() * 90); g.fillStyle = $"rgb({v + 8},{v},{v - 14})"; g.beginPath(); g.ellipse(rand() * w, rand() * h, 1.5 + rand() * 3, 1 + rand() * 2.5, rand() * 3, 0, TAU); g.fill(); }
                    g.fillStyle = "rgba(90,80,60,.5)"; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
                }, JsObj.of("repeat", new List<object> { 1.0, 1.0 }));
                gt.wrapS = gt.wrapT = THREE.RepeatWrapping; mesh(pg, std(new THREE.MatParams { map = gt, roughness = .95 }), G).receiveShadow = true;
            }
            /* ---------- FŰCSOMÓK (példányosítva, keresztezett lapok; 1 hívás) ---------- */
            {
                var gt = canvasTex(128, 128, (g, w, h) =>
                {
                    g.clearRect(0, 0, w, h); for (int k = 0; k < 46; k++)
                    {
                        double x = 10 + rand() * 108, lean = (rand() - .5) * 30, hh = 50 + rand() * 70; var gr = g.createLinearGradient(0, h, 0, h - hh); gr.addColorStop(0, "#3f6424"); gr.addColorStop(1, rand() < .3 ? "#b7c46a" : "#7fae45");
                        g.strokeStyle = gr; g.lineWidth = 2 + rand() * 2.5; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + lean * .3, h - hh * .5, x + lean, h - hh); g.stroke();
                    }
                });
                var q1 = new THREE.PlaneGeometry(.55, .36); q1.translate(0, .17, 0); var q2 = q1.clone().rotateY(JsMath.PI / 2); var q3 = q1.clone().rotateY(JsMath.PI / 4);
                var tg = mergeGeoms(new List<object[]> { new object[] { q1, new THREE.Matrix4() }, new object[] { q2, new THREE.Matrix4() }, new object[] { q3, new THREE.Matrix4() } });
                var tm = std(new THREE.MatParams { map = gt, alphaTest = .45, side = THREE.DoubleSide, roughness = .9 }); int N = 2600; var im = new THREE.InstancedMesh(tg, tm, N); int k2 = 0; var m4 = new THREE.Matrix4(); var cl = new THREE.Color();
                for (int t = 0; t < N * 6 && k2 < N; t++)
                {
                    double x = -100 + rand() * 196, z = landShore(x) + 7 + rand() * 40; if (landGrassK(x, z) < .6 || JsMath.abs(z - landPromZ(x)) < 1.8 || LAND_NOGRASS(x, z)) continue;
                    double s = .6 + rand() * .9; m4.compose(new THREE.Vector3(x, landY(x, z) - .02, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rand() * TAU, 0)), new THREE.Vector3(s, s * (.7 + rand() * .6), s)); im.setMatrixAt(k2, m4); cl.setHSL(.24 + rand() * .05, .45, .42 + rand() * .2); im.setColorAt(k2, cl); k2++;
                }
                im.count = k2; im.frustumCulled = false; G.add(im); W.disposables.push(tg);
            }
            /* ---------- NAPÁGYAK, KEMPINGÁGYAK és NAPERNYŐK – csoportokban, mintha emberek tették volna le őket (példányosítva) ---------- */
            {
                var L = new List<LandItem>(); var spots = new List<double[]>();
                for (int t = 0; t < 400 && spots.Count < 34; t++) { double x = -96 + rand() * 186, z = landPromZ(x) + 3.2 + rand() * 18; if (LAND_NOGRASS(x, z) || LAND_NEAR(x, z, 4.5) || spots.some((s) => JsMath.hypot(s[0] - x, s[1] - z) < 7.5)) continue;   /* 2026-11-15 este: napernyő, napágy ne érjen a házakhoz */ spots.push(new[] { x, z }); }
                spots.forEach((sp, si) => { double x = sp[0], z = sp[1]; double r0 = (rand() - .5) * .8 + JsMath.PI; int n = rand() < .25 ? 3 : 2; for (int k = 0; k < n; k++) { double off = (k - (n - 1) / 2.0) * 1.05; L.push(new LandItem { x = x + JsMath.cos(r0) * off, z = z - JsMath.sin(r0) * off, r = r0 + (rand() - .5) * .25, camp = rand() < .35, c = si }); } });
                LAND["spots"] = spots;
                /* napágy: fehér műanyag keret, emelt háttámla, 4 láb + párna (külön példányos háló, csoportonként azonos színű) */
                var fr = new List<object[]>(); var cu = new List<object[]>(); var cmp = new List<object[]>(); var cmpF = new List<object[]>();
                Action<List<object[]>, double, double, double, double, double, double, double> box = (arr, w, h, d, x, y, z, rx) => { var b = new THREE.BoxGeometry(w, h, d); arr.push(new object[] { b, M4(x, y, z, 0, rx) }); };
                box(fr, .66, .05, 1.3, 0, .32, .25, 0); box(fr, .66, .05, .7, 0, .5, -.62, -.62); foreach (var p in new[] { new[] { -.29, .62 }, new[] { .29, .62 }, new[] { -.29, -.2 }, new[] { .29, -.2 } }) box(fr, .05, .32, .05, p[0], .16, p[1], 0); box(fr, .05, .05, .5, -.29, .03, .2, 0); box(fr, .05, .05, .5, .29, .03, .2, 0);
                box(cu, .6, .06, 1.24, 0, .37, .26, 0); box(cu, .6, .06, .64, 0, .55, -.6, -.62); { var pl = new THREE.CapsuleGeometry(.07, .34, 4, 10); pl.rotateZ(JsMath.PI / 2); cu.push(new object[] { pl, M4(0, .68, -.82, 0, -.62) }); }
                /* kempingágy: fém cső-keret, kifeszített csíkos vászon, alacsonyabb */
                foreach (var x in new[] { -.3, .3 }) { var t = new THREE.CylinderGeometry(.016, .016, 1.9, 6); t.rotateX(JsMath.PI / 2); cmpF.push(new object[] { t, M4(x, .3, 0) }); }
                foreach (var z in new[] { -.8, .8 }) { var t = new THREE.CylinderGeometry(.016, .016, .7, 6); t.rotateZ(JsMath.PI / 2); cmpF.push(new object[] { t, M4(0, .3, z) }); new List<int> { 0 }.forEach((Action<int>)(_ => { })); }
                foreach (var p in new[] { new[] { -.3, -.75 }, new[] { .3, -.75 }, new[] { -.3, .75 }, new[] { .3, .75 } }) { double x = p[0], z = p[1]; var t = new THREE.CylinderGeometry(.014, .014, .42, 6); t.rotateX(z > 0 ? .5 : -.5); cmpF.push(new object[] { t, M4(x, .15, z * .92) }); }
                { var sg = new THREE.PlaneGeometry(.6, 1.7, 1, 8); sg.rotateX(-JsMath.PI / 2); var pa = sg.attributes.position; for (int i = 0; i < pa.count; i++) pa.setY(i, .29 - .035 * (1 - JsMath.pow(pa.getZ(i) / .85, 2))); sg.computeVertexNormals(); cmp.push(new object[] { sg, new THREE.Matrix4() }); }
                var stripes = canvasTex(64, 256, (g, w, h) => { for (int k = 0; k < 16; k++) { g.fillStyle = k % 2 != 0 ? "#ffffff" : "#d0d0d0"; g.fillRect(0, k * 16, w, 16); } });
                Func<List<object[]>, THREE.Material, List<LandItem>, Func<LandItem, THREE.Color>, THREE.InstancedMesh> mk = (parts, mat, list, colFn) =>
                {
                    var geo = mergeGeoms(parts); var im = new THREE.InstancedMesh(geo, mat, JsMath.max(1, list.Count)); var m4 = new THREE.Matrix4();
                    list.forEach((o, i) => { m4.compose(new THREE.Vector3(o.x, landY(o.x, o.z), o.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, o.r, 0)), new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m4); if (colFn != null) im.setColorAt(i, colFn(o)); });
                    im.count = list.Count; im.castShadow = true; G.add(im); return im;
                };
                var CU = new List<string> { "#1f6fb2", "#e2513b", "#f2c94c", "#2f9e6a", "#f4f1e8", "#e46aa0", "#ff8a2a" }; var UMB = new List<string> { "#e2513b", "#f2c94c", "#1f6fb2", "#f4f1e8", "#2f9e6a", "#ff8a2a" };
                var lou = L.filter((o) => !o.camp); var cam = L.filter((o) => o.camp);
                mk(fr, std(new THREE.MatParams { color = "#f3f3ef", roughness = .45 }), lou, null); mk(cu, std(new THREE.MatParams { color = "#ffffff", roughness = .85 }), lou, (o) => new THREE.Color(CU[o.c % CU.Count]));
                mk(cmpF, std(new THREE.MatParams { color = "#b9bec4", roughness = .35, metalness = .7 }), cam, null); mk(cmp, std(new THREE.MatParams { map = stripes, roughness = .85, side = THREE.DoubleSide }), cam, (o) => new THREE.Color(CU[(o.c + 2) % CU.Count]));
                /* napernyő: rúd + 8 cikkelyes, kissé lelógó vászon, csoportonként egy */
                var up = new List<object[]>(); var uc = new List<object[]>();
                {
                    var p = new THREE.CylinderGeometry(.022, .022, 2.35, 6); p.translate(0, 1.17, 0); up.push(new object[] { p, new THREE.Matrix4() });
                    var cg = new THREE.ConeGeometry(1.25, .42, 8, 1, true); cg.translate(0, 2.25, 0); var pa = cg.attributes.position;
                    for (int i = 0; i < pa.count; i++) { double a = JsMath.atan2(pa.getZ(i), pa.getX(i)), r = JsMath.hypot(pa.getX(i), pa.getZ(i)); if (r > .5) pa.setY(i, pa.getY(i) - .05 * JsMath.cos(a * 8)); }
                    cg.computeVertexNormals(); uc.push(new object[] { cg, new THREE.Matrix4() });
                }
                var ul = spots.map((sp, i) => new LandItem { x = sp[0] + .2, z = sp[1] - 1.1, r = rand() * TAU, c = i });
                mk(up, std(new THREE.MatParams { color = "#e8e4da", roughness = .5 }), ul, null); var um = std(new THREE.MatParams { color = "#ffffff", roughness = .8, side = THREE.DoubleSide }); mk(uc, um, ul, (o) => new THREE.Color(UMB[o.c % UMB.Count]));
            }
            /* ---------- STRANDTÖRÖLKÖZŐK a homokon ---------- */
            {
                var parts = new List<object[]>();
                for (int k = 0; k < 18; k++)
                {
                    double x = -100 + rand() * 190; if (JsMath.abs(x - 8) < 14 || JsMath.abs(x + 3) < 7) continue; double z = landShore(x) + 2.4 + rand() * 3; var pg = new THREE.PlaneGeometry(.9, 1.7); pg.rotateX(-JsMath.PI / 2);
                    var cc = new THREE.Color(new[] { "#1f6fb2", "#e2513b", "#f2c94c", "#e46aa0", "#2f9e6a" }[k % 5]); int n = pg.attributes.position.count; var ca = new float[n * 3];
                    for (int i = 0; i < n; i++) { ca[i * 3] = (float)cc.r; ca[i * 3 + 1] = (float)cc.g; ca[i * 3 + 2] = (float)cc.b; }
                    pg.setAttribute("color", new THREE.BufferAttribute(ca, 3)); parts.push(new object[] { pg, M4(x, landY(x, z) + .02, z, rand() * 1.2 - .6) });
                }
                if (parts.Count > 0) mesh(mergeGeoms(parts), std(new THREE.MatParams { vertexColors = true, roughness = .95 }), G);
            }
            /* ---------- ÖLTÖZŐKABINOK, PADOK, SZEMETESEK a sétány mentén ---------- */
            {
                var cab = canvasTex(256, 128, (g, w, h) => { for (int k = 0; k < 16; k++) { g.fillStyle = k % 2 != 0 ? "#ffffff" : "#1f5fa8"; g.fillRect(k * 16, 0, 16, h); } }, JsObj.of("repeat", new List<object> { 1.0, 1.0 }));
                var cm = std(new THREE.MatParams { map = cab, roughness = .8, side = THREE.DoubleSide }); var top = std(new THREE.MatParams { color = "#1f5fa8", roughness = .7 });
                new List<double> { -40, -31, 31, 44, 70 }.forEach((x, i) =>
                {
                    if (LAND_NEAR(x, landPromZ(x) + 2.1, 2.5)) return;   /* 2026-11-15 este: az öltözőkabinok a házak közé ne kerüljenek */
                    double z = landPromZ(x) + 2.1, y = landY(x, z); var cg = new THREE.CylinderGeometry(.62, .62, 1.9, 20, 1, true, .5, TAU - 1);
                    mesh(cg.translate(x, y + 1.08, z), cm, G); mesh(new THREE.ConeGeometry(.72, .35, 20).translate(x, y + 2.2, z), top, G);
                });
                var wood = std(new THREE.MatParams { color = "#8a6440", roughness = .8 }); var iron = std(new THREE.MatParams { color = "#2b3036", roughness = .5, metalness = .6 });
                for (double x = -94; x <= 96; x += 13)
                {
                    if (JsMath.abs(x - 8) < 12) continue; double z = landPromZ(x) - 1.75, y = landY(x, z);
                    for (int k = 0; k < 4; k++) mesh(new THREE.BoxGeometry(1.6, .04, .1).translate(x, y + .44, z - .15 + k * .11), wood, G);
                    mesh(new THREE.BoxGeometry(1.6, .3, .04).translate(x, y + .68, z + .3), wood, G);
                    foreach (var dx in new[] { -.7, .7 }) mesh(new THREE.BoxGeometry(.06, .44, .5).translate(x + dx, y + .22, z), iron, G);
                    if (((int)x) % 2 != 0) { mesh(new THREE.CylinderGeometry(.2, .18, .7, 12).translate(x + 1.5, y + .35, z), std(new THREE.MatParams { color = "#2f6a3a", roughness = .6 }), G); }
                }
            }
            /* ---------- PLATÁNSOR (tarka, foltos kéreg; levélkártyás korona; összeolvasztva: 3 hívás) ---------- */
            {
                var bark = canvasTex(256, 512, (g, w, h) =>
                {
                    g.fillStyle = "#b9b08f"; g.fillRect(0, 0, w, h); var C = new[] { "#d9d2b0", "#8f8a6a", "#a8a27e", "#c9c3a0", "#7b7a5c", "#e4dfc6" };
                    for (int k = 0; k < 160; k++) { g.fillStyle = C[k % C.Length]; g.beginPath(); double x = rand() * w, y = rand() * h; g.moveTo(x, y); for (int q = 0; q < 7; q++) g.lineTo(x + JsMath.cos(q) * (10 + rand() * 26), y + JsMath.sin(q) * (14 + rand() * 30)); g.closePath(); g.fill(); }
                }, JsObj.of("repeat", new List<object> { 1.0, 2.0 }));
                var leaf = canvasTex(256, 256, (g, w, h) =>
                {
                    g.clearRect(0, 0, w, h); for (int k = 0; k < 70; k++)
                    {
                        double x = 20 + rand() * 216, y = 20 + rand() * 216, s = 9 + rand() * 13, a = rand() * TAU; g.save(); g.translate(x, y); g.rotate(a); double v = rand(); g.fillStyle = v < .3 ? "#3e6b25" : v < .7 ? "#4f8530" : "#6a9e3c"; g.beginPath();
                        for (int q = 0; q <= 10; q++) { double t = q / 10.0 * TAU, r = s * (q % 2 != 0 ? .55 : 1) * (q == 0 || q == 10 ? 1 : 1); g.lineTo(JsMath.cos(t) * r, JsMath.sin(t) * r); }
                        g.closePath(); g.fill(); g.strokeStyle = "rgba(30,50,15,.5)"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(s, 0); g.stroke(); g.restore();
                    }
                });
                var tr = new List<object[]>(); var lv = new List<object[]>(); var core = new List<object[]>(); var trees = new List<double[]>();
                for (double x = -104; x <= 104; x += 7 + rand() * 4) { double z = landPromZ(x) + 24 + rand() * 7; if (LAND_NOGRASS(x, z)) continue; trees.push(new[] { x, z }); }
                for (double x = -100; x <= 100; x += 10 + rand() * 6) { double z = landPromZ(x) + 36 + rand() * 9; trees.push(new[] { x, z }); }
                foreach (var p in new[] { new double[] { -88, 15 }, new double[] { -66, 16 }, new double[] { 56, 16 }, new double[] { 90, 18 } }) { if (!LAND_NOGRASS(p[0], p[1])) trees.push(p); }
                trees.forEach((tp) =>
                {
                    double x = tp[0], z = tp[1]; double y = landY(x, z), H = 6 + rand() * 3, r0 = .3 + rand() * .12; var tk = new THREE.CylinderGeometry(r0 * .62, r0, H, 9, 3); tk.translate(0, H / 2, 0); tr.push(new object[] { tk, M4(x, y, z, rand() * TAU, (rand() - .5) * .06) });
                    var crowns = new List<THREE.Vector3>(); int nb = 3 + (int)(rand() * 3);
                    for (int b = 0; b < nb; b++) { double a = (double)b / nb * TAU + rand(), el = .7 + rand() * .35, L2 = 2.4 + rand() * 1.6; var s = new THREE.Vector3(x, y + H * (.62 + rand() * .2), z); var e = s.clone().add(new THREE.Vector3(JsMath.cos(a) * JsMath.cos(el) * L2, JsMath.sin(el) * L2, JsMath.sin(a) * JsMath.cos(el) * L2)); tr.push(rodGeom(s, e, r0 * .38)); crowns.push(e); }
                    crowns.push(new THREE.Vector3(x, y + H + .6, z));
                    crowns.forEach((cc) =>
                    {
                        double R = 2.0 + rand() * 1.1; var sg = new THREE.IcosahedronGeometry(R * .78, 1); core.push(new object[] { sg, M4(cc.x, cc.y, cc.z, 0, 0, 0, 1, .75, 1) });
                        for (int k = 0; k < 16; k++) { var v = new THREE.Vector3(rand() - .5, (rand() - .5) * .8, rand() - .5).normalize().multiplyScalar(R * (.55 + rand() * .45)); var pg = new THREE.PlaneGeometry(1.5, 1.5); lv.push(new object[] { pg, M4(cc.x + v.x, cc.y + v.y * .8, cc.z + v.z, rand() * TAU, rand() * 1.2 - .6, rand() * TAU) }); }
                    });
                });
                LAND["trees"] = trees;
                mesh(mergeGeoms(tr), std(new THREE.MatParams { map = bark, roughness = .9 }), G).castShadow = true;
                mesh(mergeGeoms(core), std(new THREE.MatParams { color = "#365e22", roughness = .95 }), G);
                var lm = std(new THREE.MatParams { map = leaf, alphaTest = .5, side = THREE.DoubleSide, roughness = .85 }); mesh(mergeGeoms(lv), lm, G);
            }
            /* ---------- KŐHULLÁMTÖRŐ kelet felé (a világítótoronyhoz), a tetején járható betonpalló ---------- */
            {
                var path = new List<double[]> { new[] { 24.5, landShore(24.5) + 1 }, new[] { 25.6, -10.0 }, new[] { 26.6, -20.0 }, new[] { 27.8, -24.0 } }; LAND["bw"] = path; var parts = new List<object[]>(); var col2 = new THREE.Color();
                for (int s = 0; s < path.Count - 1; s++)
                {
                    double ax = path[s][0], az = path[s][1], bx = path[s + 1][0], bz = path[s + 1][1], L2 = JsMath.hypot(bx - ax, bz - az);
                    for (double t = 0; t < L2; t += .55)
                    {
                        double k = t / L2, x = ax + (bx - ax) * k, z = az + (bz - az) * k;
                        for (int q = 0; q < 6; q++)
                        {
                            double r = .35 + rand() * .4; var g = new THREE.DodecahedronGeometry(r, 0); double off = (q < 3 ? -1 : 1) * (1.05 + (q % 3) * .55) + (rand() - .5) * .25, nx = -(bz - az) / L2, nz = (bx - ax) / L2;
                            int n = g.attributes.position.count; var ca = new float[n * 3]; col2.setHSL(.08, .07, .24 + rand() * .16);
                            for (int i = 0; i < n; i++) { ca[i * 3] = (float)col2.r; ca[i * 3 + 1] = (float)col2.g; ca[i * 3 + 2] = (float)col2.b; }
                            g.setAttribute("color", new THREE.BufferAttribute(ca, 3)); parts.push(new object[] { g, M4(x + nx * off, .32 - (JsMath.abs(off) - 1) * .45 + rand() * .12, z + nz * off, rand() * 3, rand() * 3, rand() * 3) });
                        }
                    }
                }
                mesh(mergeGeoms(parts), std(new THREE.MatParams { vertexColors = true, roughness = .95, flatShading = true }), G);
                var conc = std(new THREE.MatParams { color = "#b7b2a6", roughness = .9 });
                for (int s = 0; s < path.Count - 1; s++)
                {
                    double ax = path[s][0], az = path[s][1], bx = path[s + 1][0], bz = path[s + 1][1], L2 = JsMath.hypot(bx - ax, bz - az);
                    var pl = mesh(new THREE.BoxGeometry(2.0, 1.4, L2 + .9), conc, G); pl.position.set((ax + bx) / 2, -.03, (az + bz) / 2); pl.rotation.y = JsMath.atan2(bx - ax, bz - az);
                    for (double t = .5; t < L2; t += .9) { double k = t / L2; hbTpSurf(env, ax + (bx - ax) * k, az + (bz - az) * k, 1.4, 1.4, .67, .35); }
                }
            }
            /* ---------- KIKÖTŐI TÉR a móló tövénél (kőburkolat, a mólóval egy szintben; innen indulnak a színes ösvények) ---------- */
            {
                var pv = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#a9a39a"; g.fillRect(0, 0, w, h); for (int r = 0; r < 8; r++) for (int cc = 0; cc < 8; cc++) { int v = (int)(150 + rand() * 50); g.fillStyle = $"rgb({v},{v - 4},{v - 10})"; g.fillRect(cc * 32 + 2 + (r % 2) * 16, r * 32 + 2, 28, 28); } }, JsObj.of("repeat", new List<object> { 3.0, 2.0 }));
                mesh(new THREE.BoxGeometry(8.2, .9, 5.4).translate(-2.5, .2, 4.1), std(new THREE.MatParams { map = pv, roughness = .9 }), G).receiveShadow = true; mesh(new THREE.BoxGeometry(8.4, .12, .3).translate(-2.5, .6, 1.35), std(new THREE.MatParams { color = "#8d877c", roughness = .9 }), G);
                hbTpSurf(env, -2.5, 4.1, 8, 5.2);
            }
            /* ---------- járható felület a parton (a sétány és a rét eleje) ---------- */
            /* a part teleport-felülete követi a talajt (ritka rács, láthatatlan): a parton bárhová léphetsz, a vízbe nem */
            {
                var P = new List<double>(); var ii = new List<int>(); var ok = new List<bool>(); double PX0 = -100, PZ0 = 2; int PNX = 51, PNZ = 18;
                for (int j = 0; j < PNZ; j++) for (int i = 0; i < PNX; i++) { double x = PX0 + i * 4, z = PZ0 + j * 2.6, d = z - landShore(x); P.push(x, JsMath.max(.62, landY(x, z)) + .05, z); ok.push(d > .6); }
                for (int j = 0; j < PNZ - 1; j++) for (int i = 0; i < PNX - 1; i++) { int a = j * PNX + i, b = a + 1, cc = a + PNX, d = cc + 1; if (ok[a] && ok[b] && ok[cc] && ok[d]) ii.push(a, cc, b, b, cc, d); }
                var tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); tg.setIndex(ii); var tm = new THREE.Mesh(tg, new THREE.MeshBasicMaterial(new THREE.MatParams { visible = false, side = THREE.DoubleSide })); env.add(tm); W.disposables.push(tg, tm.material);
                tm.userData["tp"] = (Func<bool>)(() => truthy(HB.walk)); tm.userData["noMerge"] = true;
                tm.userData["xr"] = new XrHandler
                {
                    click = (h, S0, key) =>
                    {
                        if (!truthy(HB.walk) || h == null || h.point == null) return; var p = W.root.worldToLocal(h.point.clone()); if (p.z - landShore(p.x) < .6) return;
                        locJump(clamp(p.x, -98, 98), clamp(p.z, PZ0, PZ0 + (PNZ - 1) * 2.6)); try { beep(); } catch (Exception) { }
                    }
                };
                try { T.xr.extra.add(tm); W.objs.push(tm); } catch (Exception) { }
                LAND["tp"] = tm;
            }
            LAND["built"] = true;
        }
        /* ahol nincs fű és napágy: a házak, a sétány melletti épületek helye */
        public static bool LAND_NEAR(double x, double z, double m) { return HOUSES.some((h) => { var B = h.box; return x > B.x0 - m && x < B.x1 + m && z > B.z0 - m && z < B.z1 + m; }); }
        public static bool LAND_NOGRASS(double x, double z) { var foot = HOUSES_FOOT; return foot != null && foot.some((f) => x > f[0] - 1.5 && x < f[1] + 1.5 && z > f[2] - 1.5 && z < f[3] + 3); }
        /* a séta-pozíció padlómagassága: a pallókon .66, a parton a felszín */
        public static double landWalkY(double x, double z)
        {
            if (!LAND.truthy("built")) return .66;
            for (int i = 0; i < HOUSES.Count; i++) { var B = HOUSES[i].box; if (HOUSES[i].F != null && x > B.x0 - .3 && x < B.x1 + .3 && z > B.z0 - .3 && z < B.z1 + .3) return (double)HOUSES[i].F; }
            if (z < 4.95 && z > -2.6 && x > 1.4 && x < 19.6) return .66; if (x > -1.6 && x < 1.6 && z < 2.6) return .66; if (x > -6.6 && x < 1.7 && z > 1.4 && z < 6.9) return .66;
            double d = z - landShore(x); if (d < .5) return .66; return JsMath.max(.62, landY(x, z)) + .04;
        }

        static void Load_05p()
        {
            /* a fájlnak nincs legfelső szintű végrehajtható utasítása (csak deklarációk) */
        }
    }
}
