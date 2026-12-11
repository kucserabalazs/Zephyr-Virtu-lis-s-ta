// FILE: Assets/BR2/Game/G_05q_hazak_1.cs
// BALATON REGATTA 2.0 – 05q-hazak.js (1/2): a kikötő oktatóházai.
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/Q. A KIKÖTŐ OKTATÓHÁZAI (2026. nov. 15., a tulajdonos jóváhagyta a kikötő-jelentés tervét:
           7 + 1 ház, „nagyon igényes legyen az elrendezés és szép”; jelölés: B + C – jelzőzászló az oromzaton és saját szín az ajtó- és ablakkereten,
           a tetőgerincen, a móló tövétől a házig vezető ösvénycsíkon és a kikötőtérképen).
           A házak a part mentén, a sétány mögött állnak, a kikötő felé néznek (2026. nov. 15. este: tömörebben, a kikötői tér két oldalán – nyugatra a Mentőmellény-pont, a Csomózóház és a Viharjelző torony, keletre a Természetvédelmi ház és a Magyar Ízek Háza; korábban 60 m-en szétszórva); a Vitorlásiskola és az Elsősegély cölöpökön a víz fölött, egymás mellett,
           3 m-es közzel (2026. nov. 16.: az Elsősegély bejárata a déli, parti falon van, a közös tornác megszűnt); a világítótorony a keleti hullámtörő végén. A belső tér (tábla, tanár, szék, könyv, tanulók) a 05o-ban él. */
        public static readonly List<House> HOUSES = new List<House>
        {
            new House { id = "izek", name = "Magyar Ízek Háza", sub = "ételek · borok · hungarikumok", col = "#8e1b2e", flag = "E", kind = "csarda", box = new HouseBox { x0 = 15.4, x1 = 24.4, z0 = 13.2, z1 = 19.6 }, teacher = "anya", voice = "berta" },
            new House { id = "ter", name = "Természetvédelmi ház", sub = "a Balaton élővilága", col = "#3d9a4b", flag = "A", kind = "cabin", box = new HouseBox { x0 = 4.6, x1 = 11.6, z0 = 13, z1 = 18.6 }, teacher = "apa", voice = "imre" },
            new House { id = "vih", name = "Viharjelző torony", sub = "vihar, felhők, szél", col = "#e0a800", flag = "Y", kind = "tower", box = new HouseBox { x0 = -29.0, x1 = -23.4, z0 = 13, z1 = 18.4 }, teacher = "matroz2", voice = "berta" },   /* 2026-11-15: az előadó nő (Kovács Réka, ~30 éves meteorológus) – női hang */
            new House { id = "cso", name = "Csomózóház", sub = "csomók és kötélmunka", col = "#7a4ea3", flag = "K", kind = "cabin", box = new HouseBox { x0 = -20.2, x1 = -14.6, z0 = 13, z1 = 18.2 }, teacher = "matroz4", voice = "imre" },
            new House { id = "mel", name = "Mentőmellény-pont", sub = "mellény, mentőöv, mentés", col = "#f07a12", flag = "O", kind = "cabin", box = new HouseBox { x0 = -11.2, x1 = -6.2, z0 = 12.6, z1 = 17.4 }, teacher = "matroz1", voice = "imre" },
            new House { id = "isk", name = "Vitorlásiskola", sub = "a nagypapa szabályai", col = "#2f6fb7", flag = "P", kind = "school", box = new HouseBox { x0 = 3.5, x1 = 9.5, z0 = -1.5, z1 = 4 }, teacher = "nagypapa", voice = "imre" },
            new House { id = "els", name = "Elsősegély", sub = "a nagymama tanít", col = "#d0342c", flag = "W", kind = "cabin", stilts = true, box = new HouseBox { x0 = 12.5, x1 = 17.5, z0 = -1.5, z1 = 4 }, teacher = "nagymama", voice = "anna" },
            new House { id = "vil", name = "Világítótorony", sub = "fények és jelek éjjel", col = "#14a0a6", flag = "L", kind = "light", box = new HouseBox { x0 = 25.9, x1 = 30.9, z0 = -29.8, z1 = -24.8 }, teacher = "orseg", voice = "imre" }
        };
        public static readonly List<double[]> HOUSES_FOOT = HOUSES.map((h) => new double[] { h.box.x0, h.box.x1, h.box.z0, h.box.z1 });
        public static readonly HzState HZ = new HzState();

        /* nemzetközi jelzőzászlók (a 05o-tervrajz szerint) – vászon-rajz 96 × 64 */
        public static void icsFlag(Canvas2D g, string f, double w, double h)
        {
            string B = "#1f4fa0", Y = "#f2c200", R = "#d0342c", Wt = "#ffffff", K = "#111111";
            Action<double, double, double, double, string> r = (x, y, ww, hh, c) => { g.fillStyle = c; g.fillRect(x * w, y * h, ww * w, hh * h); };
            if (f == "P") { r(0, 0, 1, 1, B); r(.3, .3, .4, .4, Wt); }
            else if (f == "W") { r(0, 0, 1, 1, B); r(.15, .15, .7, .7, Wt); r(.32, .32, .36, .36, R); }
            else if (f == "O") { g.fillStyle = Y; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h); g.closePath(); g.fill(); g.fillStyle = R; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, h); g.lineTo(w, h); g.closePath(); g.fill(); }
            else if (f == "Y") { r(0, 0, 1, 1, Y); g.fillStyle = R; for (int k = -4; k < 8; k += 2) { g.beginPath(); g.moveTo(k * w / 6, h); g.lineTo((k + 1) * w / 6, h); g.lineTo((k + 1) * w / 6 + h, 0); g.lineTo(k * w / 6 + h, 0); g.closePath(); g.fill(); } }
            else if (f == "K") { r(0, 0, .5, 1, Y); r(.5, 0, .5, 1, B); }
            else if (f == "A") { r(0, 0, .5, 1, Wt); g.fillStyle = B; g.beginPath(); g.moveTo(w * .5, 0); g.lineTo(w, 0); g.lineTo(w * .8, h / 2); g.lineTo(w, h); g.lineTo(w * .5, h); g.closePath(); g.fill(); }
            else if (f == "L") { r(0, 0, .5, .5, Y); r(.5, 0, .5, .5, K); r(0, .5, .5, .5, K); r(.5, .5, .5, .5, Y); }
            else if (f == "E") { r(0, 0, 1, .5, B); r(0, .5, 1, .5, R); }
            g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2);
        }

        /* lobogó zászló a ház fölött: rúd + 8 részes, a szélben hullámzó lap (a hullámzást a hbTick-ből hívott houseTick végzi) */
        public static THREE.Mesh houseFlag(THREE.Object3D G, House h, double x, double y, double z, double H)
        {
            var white = std(new THREE.MatParams { color = "#f2f2ee", roughness = .4 }); mesh(new THREE.CylinderGeometry(.03, .04, H, 8).translate(x, y + H / 2, z), white, G); mesh(new THREE.SphereGeometry(.06, 10, 8).translate(x, y + H + .03, z), std(new THREE.MatParams { color = "#c9a23a", metalness = .8, roughness = .3 }), G);
            var tx = canvasTex(192, 128, (g, w, hh) => icsFlag(g, h.flag, w, hh)); var fg = new THREE.PlaneGeometry(1.05, .7, 8, 1); fg.translate(.53, 0, 0); var fl = mesh(fg, std(new THREE.MatParams { map = tx, roughness = .8, side = THREE.DoubleSide }), G); fl.position.set(x + .03, y + H - .4, z); fl.userData["base"] = (float[])fg.attributes.position.array.Clone(); fl.userData["noMerge"] = true; fl.userData["ph"] = rand() * 9; HZ.flags.push(fl); return fl;
        }

        /* faragott névtábla a bejárat fölé (a ház színével keretezve; a betűtípus a meglévő UIF) */
        public static THREE.Texture houseSign(House h)
        {
            return canvasTex(1024, 300, (g, w, hh) =>
            {
                var gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#7a5532"); gr.addColorStop(1, "#5a3c22"); g.fillStyle = gr; g.fillRect(0, 0, w, hh); for (int k = 0; k < 60; k++) { g.strokeStyle = "rgba(40,24,10,.35)"; g.lineWidth = rr(1, 3); var y = rr(0, hh); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + rr(-6, 6)); g.stroke(); }
                g.strokeStyle = h.col; g.lineWidth = 22; g.strokeRect(11, 11, w - 22, hh - 22); g.strokeStyle = "#3a2614"; g.lineWidth = 6; g.strokeRect(26, 26, w - 52, hh - 52);
                g.textAlign = "center"; int fs = 96; g.font = $"900 {fs}px {UIF}"; while (g.measureText(h.name.toUpperCase()).width > w - 120 && fs > 50) { fs -= 4; g.font = $"900 {fs}px {UIF}"; }
                g.fillStyle = "rgba(20,10,0,.7)"; g.fillText(h.name.toUpperCase(), w / 2 + 4, 150); g.fillStyle = "#ffd98a"; g.fillText(h.name.toUpperCase(), w / 2, 146);
                g.font = $"700 44px {UIF}"; g.fillStyle = "#fff3d6"; g.fillText(h.sub + " · gyere be!", w / 2, 230);
            });
        }

        public static THREE.Group houseLantern(THREE.Object3D G, double x, double y, double z)
        {
            var lg = new THREE.Group(); lg.position.set(x, y, z); G.add(lg); var blk = std(new THREE.MatParams { color = "#1c1c1c", roughness = .5, metalness = .6 });
            mesh(new THREE.CylinderGeometry(.09, .11, .04, 10).translate(0, -.15, 0), blk, lg); var gm = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#ffd88a", emissive = "#ffb347", emissiveIntensity = 1.4, transparent = true, opacity = .85 }); W.disposables.push(gm); mesh(new THREE.CylinderGeometry(.075, .085, .2, 10, 1, true), gm, lg);
            mesh(new THREE.ConeGeometry(.11, .1, 10).translate(0, .15, 0), blk, lg); return lg;
        }

        /* ---------------------------------------------------------------- RÖNKHÁZ (az iskola rönkházának általánosítása)
           o: { box, F (padló), door: "n"|"s"|"w" (a fal), dc (az ajtó közepe a fal mentén), win: [[fal, középpont, szélesség]], h (a ház leírása) } */
        public static CabinRes cabinBuild(THREE.Object3D G, CabinOpts o)
        {
            var B = o.box; double F = o.F, Hh = or_(o.Hh ?? 0, 3.0), LR = .15; var h = o.h; var col = new THREE.Color(h.col);
            var logT = HZ.logT ?? (HZ.logT = canvasTex(512, 128, (g, w, hh) =>
            {
                var gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#5a3f26"); gr.addColorStop(.5, "#8a6440"); gr.addColorStop(1, "#4a3220"); g.fillStyle = gr; g.fillRect(0, 0, w, hh);
                for (int k = 0; k < 140; k++) { g.strokeStyle = $"rgba({(int)rr(30, 60)},{(int)rr(18, 35)},{(int)rr(8, 18)},{Js.str(rr(.25, .6))})"; g.lineWidth = rr(1, 3); var y = rr(0, hh); g.beginPath(); g.moveTo(rr(-20, w), y); g.lineTo(rr(0, w + 20), y + rr(-4, 4)); g.stroke(); }
                for (int k = 0; k < 14; k++) { g.fillStyle = "rgba(40,24,10,.6)"; g.beginPath(); g.ellipse(rr(0, w), rr(10, hh - 10), rr(5, 10), rr(3, 6), 0, 0, TAU); g.fill(); }
                for (int k = 0; k < 30; k++) { g.fillStyle = $"rgba(190,150,100,{Js.str(rr(.1, .25))})"; g.fillRect(rr(0, w), rr(0, hh), rr(20, 80), rr(2, 6)); }
            }, new JsObj { ["repeat"] = new List<double> { 3, 1 } }));
            var endT = HZ.endT ?? (HZ.endT = canvasTex(128, 128, (g, w, hh) => { var gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, "#9a7448"); gr.addColorStop(.85, "#7d5a36"); gr.addColorStop(1, "#4a3220"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); for (int r = 14; r < 60; r += 14) { g.strokeStyle = "rgba(70,46,24,.22)"; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, r, 0, TAU); g.stroke(); } }));
            var shT = HZ.shT ?? (HZ.shT = canvasTex(512, 512, (g, w, hh) =>
            {
                g.fillStyle = "#4a3a2c"; g.fillRect(0, 0, w, hh);
                for (int r = 0; r < 16; r++) for (int c = -1; c < 12; c++)
                {
                    double x = c * 46 + (r % 2) * 23 + rr(-3, 3), y = r * 32, ww = rr(38, 48); int v = (int)rr(95, 125); g.fillStyle = $"rgb({v},{(int)(v * .78)},{(int)(v * .6)})"; g.fillRect(x, y, ww, 34); g.fillStyle = "rgba(20,14,8,.6)"; g.fillRect(x, y + 30, ww, 4); g.fillRect(x + ww - 2, y, 2, 34);
                    if (rand() < .15) { g.fillStyle = "rgba(90,110,60,.35)"; g.fillRect(x + 4, y + 4, ww * .6, 12); }
                }
            }, new JsObj { ["repeat"] = new List<double> { 3, 2 } }));
            var logParts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var endParts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var M0 = new THREE.Matrix4();
            Action<string, double, double, double, double, double, int[]> addLog = (ax, c, a0, a1, y, r, ends) =>
            {
                var L = a1 - a0; if (L < .08) return; THREE.BufferGeometry g = new THREE.CylinderGeometry(r, r * 1.04, L, 12, 1, true); g.rotateZ(JsMath.PI / 2); if (ax == "z") g.rotateY(JsMath.PI / 2); var m = (a0 + a1) / 2; g.translate(ax == "x" ? m : c, y, ax == "x" ? c : m); logParts.push((g, M0));
                (ends ?? new[] { 0, 1 }).forEach((e) => { THREE.BufferGeometry cg = new THREE.CircleGeometry(r * .98, 12); var at = e != 0 ? a1 : a0; if (ax == "x") { cg.rotateY(e != 0 ? JsMath.PI / 2 : -JsMath.PI / 2); cg.translate(at, y, c); } else { cg.rotateY(e != 0 ? 0 : JsMath.PI); cg.translate(c, y, at); } endParts.push((cg, M0)); });
            };
            Action<string, double, double, double, int, List<double[]>> wallLogs = (ax, c, a0, a1, phase, holes2) =>
            {
                int n = (int)JsMath.round(Hh / (2 * LR));
                for (int i = 0; i < n; i++)
                {
                    double y = F + LR + i * 2 * LR + (phase != 0 ? LR : 0), r = LR * (1.04 + .05 * JsMath.sin(i * 2.7 + c)); if (y > F + Hh + LR * .5) break;
                    var segs = new List<double[]> { new[] { a0 - .32, a1 + .32 } };
                    (holes2 ?? new List<double[]>()).forEach((hl) => { double h0 = hl[0], h1 = hl[1], y0 = hl[2], y1 = hl[3]; if (y > F + y0 - LR * .6 && y < F + y1 + LR * .6) segs = segs.flatMap((s) => new List<double[]> { new[] { s[0], JsMath.min(s[1], h0) }, new[] { JsMath.max(s[0], h1), s[1] } }.filter((q) => q[1] - q[0] > .05)); });
                    segs.forEach((s) => addLog(ax, c, s[0], s[1], y, r, null));
                }
            };
            double dw = or_(o.dw ?? 0, 1.2), d0 = o.dc - dw / 2, d1 = o.dc + dw / 2, wy0 = .9, wy1 = 2.2;
            h.dr = new HouseDoor { wall = o.door, c = o.dc, w = dw };   /* 2026-11-15 este: az ajtónyílás a falütközéshez (05s) */
            var holes = new Dictionary<string, List<double[]>> { ["n"] = new List<double[]>(), ["s"] = new List<double[]>(), ["w"] = new List<double[]>(), ["e"] = new List<double[]>() }; holes[o.door].push(new[] { d0, d1, -1, 2.2 }); (o.win ?? new List<(string, double, double)>()).forEach((wn) => holes[wn.Item1].push(new[] { wn.Item2 - wn.Item3 / 2, wn.Item2 + wn.Item3 / 2, wy0, wy1 }));
            wallLogs("x", B.z0, B.x0, B.x1, 0, holes["n"]); wallLogs("x", B.z1, B.x0, B.x1, 0, holes["s"]); wallLogs("z", B.x0, B.z0, B.z1, 1, holes["w"]); wallLogs("z", B.x1, B.z0, B.z1, 1, holes["e"]);
            /* oromzat: a tető gerince x irányban fut (a hosszabbik oldal mentén) */
            double zc = (B.z0 + B.z1) / 2, xc = (B.x0 + B.x1) / 2, rw = (B.z1 - B.z0) / 2 + .55, rH = or_(o.rH ?? 0, 1.5);
            new[] { B.x0, B.x1 }.forEach((x) => { for (int i = 0; ; i++) { double y = F + Hh + LR + i * 2 * LR, hw = ((B.z1 - B.z0) / 2 + .1) * (1 - (y - F - Hh) / rH); if (hw < .15) break; addLog("z", x, zc - hw, zc + hw, y, LR * .95, null); } });
            addLog("x", zc, B.x0 - .45, B.x1 + .45, F + Hh + rH - .12, .14, null);
            for (var x = B.x0 + .5; x < B.x1; x += 1.25) { var xx = x; new[] { -1, 1 }.forEach((sd) => { THREE.BufferGeometry g = new THREE.BoxGeometry(.12, .16, JsMath.hypot(rw, rH) + .1); g.rotateX(sd * JsMath.atan2(rH, rw)); g.translate(xx, F + Hh + rH / 2 - .1, zc + sd * rw / 2); logParts.push((g, M0)); }); }
            { var mg = mergeGeoms(logParts); var lm = new THREE.Mesh(mg, std(new THREE.MatParams { map = logT, roughness = .95, side = THREE.DoubleSide })); G.add(lm); var eg = mergeGeoms(endParts); G.add(new THREE.Mesh(eg, std(new THREE.MatParams { map = endT, roughness = .9 }))); }
            var shM = std(new THREE.MatParams { map = shT, roughness = .95, side = THREE.DoubleSide }); var plankM = std(new THREE.MatParams { color = "#9a7650", roughness = .9 }); var rl = B.x1 - B.x0 + 1.2;
            new[] { -1, 1 }.forEach((s2) =>
            {
                var L = JsMath.hypot(rw, rH) + .25; var r = mesh(new THREE.BoxGeometry(rl, .09, L), shM, G); r.position.set(xc, F + Hh + rH / 2 + .1, zc + s2 * (rw / 2 + .05)); r.rotation.x = s2 * JsMath.atan2(rH, rw);
                var inr = mesh(new THREE.BoxGeometry(rl - .3, .03, L - .25), plankM, G); inr.position.copy(r.position); inr.rotation.copy(r.rotation); inr.translateY(-.07);
            });
            /* a ház színe a gerincen (festett gerinclécek) */
            { var rc = std(new THREE.MatParams { color = h.col, roughness = .55 }); new[] { -1, 1 }.forEach((s2) => { var b = mesh(new THREE.BoxGeometry(rl + .02, .06, .26), rc, G); b.position.set(xc, F + Hh + rH + .12 - .07, zc + s2 * .11); b.rotation.x = s2 * JsMath.atan2(rH, rw); }); }
            /* keretek: ajtó és ablak a ház színére festve */
            var frameM = std(new THREE.MatParams { color = col, roughness = .55 }); var glass = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#bfe3f5", roughness = .05, metalness = .2, transparent = true, opacity = .22, depthWrite = false }); W.disposables.push(glass); var th = .36;
            Action<string, double, double, double, double, bool> frame = (wall, a0, a1, y0, y1, win) =>
            {
                var ax = wall == "n" || wall == "s" ? "x" : "z"; var c = wall == "n" ? B.z0 : wall == "s" ? B.z1 : wall == "w" ? B.x0 : B.x1; double L = a1 - a0, m = (a0 + a1) / 2; Func<double, double> X = (a) => (ax == "x" ? a : c), Z = (a) => (ax == "x" ? c : a);
                Func<double, double, double, double, double, double, THREE.Mesh> put = (w, hh, d, x, y, z) => mesh(new THREE.BoxGeometry(w, hh, d).translate(x, y, z), frameM, G);
                put(ax == "x" ? L + .24 : th, .14, ax == "x" ? th : L + .24, X(m), F + y1 + .07, Z(m)); if (win) put(ax == "x" ? L + .24 : th, .1, ax == "x" ? th + .1 : L + .24, X(m), F + y0 - .05, Z(m));
                new[] { a0 - .06, a1 + .06 }.forEach((a) => put(ax == "x" ? .12 : th, y1 - y0 + .1, ax == "x" ? th : .12, X(a), F + (y0 + y1) / 2, Z(a)));
                if (win) { THREE.BufferGeometry gl = new THREE.PlaneGeometry(L, y1 - y0); if (ax == "z") gl.rotateY(JsMath.PI / 2); gl.translate(X(m), F + (y0 + y1) / 2, Z(m)); mesh(gl, glass, G); put(ax == "x" ? L : .04, .04, ax == "x" ? .04 : L, X(m), F + (y0 + y1) / 2, Z(m)); put(.04, y1 - y0, .04, X(m), F + (y0 + y1) / 2, Z(m)); }
            };
            frame(o.door, d0, d1, 0, 2.2, false); (o.win ?? new List<(string, double, double)>()).forEach((wn) => frame(wn.Item1, wn.Item2 - wn.Item3 / 2, wn.Item2 + wn.Item3 / 2, wy0, wy1, true));
            /* nyitott deszkaajtó (befelé nyílik), a ház színére festett lécekkel */
            {
                var dg = new THREE.Group(); G.add(dg); var ax = o.door == "n" || o.door == "s"; double hx = ax ? d0 : (o.door == "w" ? B.x0 : B.x1), hz = ax ? (o.door == "n" ? B.z0 : B.z1) : d0; dg.position.set(hx, F, hz);
                dg.rotation.y = o.door == "n" ? -1.2 : o.door == "s" ? 1.2 : o.door == "w" ? -1.9 + JsMath.PI / 2 : 1.9;   /* déli ajtó: a nyugati zsanértól befelé (északra) nyílik */
                for (int k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(dw / 6 - .01, 2.16, .05).translate((k + .5) * dw / 6, 1.08, 0), std(new THREE.MatParams { map = logT, roughness = .9 }), dg);
                new[] { .4, 1.8 }.forEach((y) => mesh(new THREE.BoxGeometry(dw - .05, .12, .07).translate(dw / 2, y, .05), frameM, dg));
            }
            /* névtábla a bejárat fölött */
            {
                var t = houseSign(h); double sw = JsMath.min(3.4, (o.door == "n" || o.door == "s" ? B.x1 - B.x0 : B.z1 - B.z0) - .6), sh = sw * .29; var pl = mesh(new THREE.PlaneGeometry(sw, sh), basic(new THREE.MatParams { map = t }), G);
                if (o.door == "n") { pl.position.set(o.dc, F + 2.62, B.z0 - LR - .09); pl.rotation.y = JsMath.PI; } else if (o.door == "s") pl.position.set(o.dc, F + 2.62, B.z1 + LR + .09); else if (o.door == "w") { pl.position.set(B.x0 - LR - .09, F + 2.62, o.dc); pl.rotation.y = -JsMath.PI / 2; } else { pl.position.set(B.x1 + LR + .09, F + 2.62, o.dc); pl.rotation.y = JsMath.PI / 2; }
            }
            /* lámpás az ajtó mellett */
            { int dn = o.door == "n" ? -1 : o.door == "s" ? 1 : 0; if (dn != 0) houseLantern(G, d1 + .35, F + 1.9, (dn < 0 ? B.z0 : B.z1) + dn * (LR + .22)); else houseLantern(G, (o.door == "w" ? B.x0 - LR - .22 : B.x1 + LR + .22), F + 2.15, d1 + .35); }
            /* zászló az oromzat csúcsán (a móló felőli oromzaton) */
            houseFlag(G, h, o.flagX ?? (B.x0 - .15), F + Hh + rH - .1, zc, 2.6);
            return new CabinRes { frameM = frameM, logT = logT, endT = endT, plankM = plankM, F = F, Hh = Hh, rH = rH };
        }

        /* kőalap a parti házak alá (a lejtőn se lógjon a ház a levegőben) */
        public static double houseFound(THREE.Object3D G, HouseBox B, double F)
        {
            var st = HZ.stone ?? (HZ.stone = std(new THREE.MatParams { map = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6c6a66"; g.fillRect(0, 0, w, h); for (int r = 0; r < 8; r++) for (int c = 0; c < 5; c++) { int v = (int)rr(95, 150); g.fillStyle = $"rgb({v + 6},{v},{v - 8})"; uiRR(g, c * 52 + (r % 2) * 26 - 10, r * 32 + 2, 48, 28, 8); g.fill(); } }, new JsObj { ["repeat"] = new List<double> { 3, 1 } }), roughness = .95 }));
            var y0 = JsMath.min(landY(B.x0, B.z0), landY(B.x1, B.z1), landY(B.x0, B.z1), landY(B.x1, B.z0)) - .25; mesh(new THREE.BoxGeometry(B.x1 - B.x0 + .5, F - y0, B.z1 - B.z0 + .5).translate((B.x0 + B.x1) / 2, (F + y0) / 2, (B.z0 + B.z1) / 2), st, G);
            mesh(new THREE.BoxGeometry(B.x1 - B.x0 - .1, .05, B.z1 - B.z0 - .1).translate((B.x0 + B.x1) / 2, F + .02, (B.z0 + B.z1) / 2), std(new THREE.MatParams { map = HZ.floorT ?? (HZ.floorT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#a07a52"; g.fillRect(0, 0, w, h); for (int k = 0; k < 8; k++) { g.fillStyle = k % 2 != 0 ? "#946e48" : "#a9835b"; g.fillRect(0, k * h / 8, w, h / 8 - 3); g.fillStyle = "rgba(40,24,10,.55)"; g.fillRect(0, (k + 1) * h / 8 - 3, w, 3); } }, new JsObj { ["repeat"] = new List<double> { 2, 3 } })), roughness = .9 }), G);
            /* lépcső a bejárathoz */
            return y0;
        }

        public static void houseSteps(THREE.Object3D G, double x, double z, double F, double dirZ)
        {
            var y0 = landY(x, z + dirZ * 1.2); int n = (int)JsMath.max(1, JsMath.round((F - y0) / .18));
            for (int k = 0; k < n; k++) mesh(new THREE.BoxGeometry(1.5, (F - y0) * (k + 1) / n, .34).translate(x, y0 + (F - y0) * (k + 1) / n / 2, z + dirZ * (.3 + (n - k) * .32)), HZ.stone, G);
        }

        /* ---------------------------------------------------------------- az egyes házak */
        public static void housesBuild(THREE.Object3D env)
        {
            var G = new THREE.Group(); G.name = "hazak"; env.add(G); HZ.G = G; HZ.env = env; HZ.byId = new Dictionary<string, House>(); HZ.flags = new List<THREE.Mesh>(); HZ.beams = new List<THREE.Group>(); HZ.lamps = new List<HzLamp>();
            HOUSES.forEach((h) => { try { var g = new THREE.Group(); g.name = "haz-" + h.id; G.add(g); h.G = g; HZ.byId[h.id] = h; houseOne(g, h); } catch (Exception e) { console.warn("ház", h.id, e); } });
            try { housePaths(env); } catch (Exception e) { console.warn("ösvények", e); }
            try { harborMap(env); } catch (Exception e) { console.warn("térkép", e); }
        }

        public static double houseFloor(House h)
        {
            var B = h.box; if (h.stilts || h.kind == "school") return .66; if (h.kind == "light") return .72;
            return JsMath.max(landY(B.x0, B.z0), landY(B.x1, B.z0), landY(B.x0, B.z1), landY(B.x1, B.z1), landY((B.x0 + B.x1) / 2, (B.z0 + B.z1) / 2)) + .22;
        }

        public static void houseOne(THREE.Object3D G, House h)
        {
            var B = h.box; double F = h.F = houseFloor(h), xc = (B.x0 + B.x1) / 2, zc = (B.z0 + B.z1) / 2; h.inner = new HouseInner { F = F };
            if (h.kind == "school")
            {
                h.@out = new HouseOut { x = 2.4, z = 1.2, lx = -2, lz = 1.2 }; h.board = new HouseBoard { x = 6.7, y = F + 1.75, z = B.z0 + .2, ry = 0, w = 3.5 }; h.seat = new HouseSeat { x = 6.7, z = 1.55 }; h.tpos = new HouseTPos { x = 4.55, z = B.z0 + .85, ry = .55 }; h.studs = new List<HouseStud> { new HouseStud { k = "gyerek", x = 4.75, z = .4, bench = 1 }, new HouseStud { k = "anya", x = 8.6, z = .45, bench = 1 } };
                /* az iskola a színkódot a zászlóval és a gerinccel kapja (a ház maga a jóváhagyott rönkház marad) */
                houseFlag(G, h, B.x0 - .2, F + 3 + 1.6 - .1, zc, 2.6); { var rc = std(new THREE.MatParams { color = h.col, roughness = .55 }); new[] { -1, 1 }.forEach((s2) => { var b = mesh(new THREE.BoxGeometry(B.x1 - B.x0 + 1.22, .06, .26), rc, G); b.position.set(xc, F + 3 + 1.6 + .05, zc + s2 * .11); b.rotation.x = s2 * JsMath.atan2(1.6, (B.z1 - B.z0) / 2 + .55); }); }
                return;
            }
            if (h.kind == "light") { lighthouseBuild(G, h); return; }
            if (h.stilts)
            {
                /* ELSŐSEGÉLY – az iskola mellett, cölöpökön. 2026. nov. 16. éjjel (tulajdonos: „az első segélyház fordítva áll, bele van nőve az oktatóházba,
                   a bejárata nem jó irányba mutat”): a ház 1,3 m-rel keletebbre áll (3 m rés az iskola és közte, a két tető nem olvad össze), a közös fedett tornác
                   megszűnt, a bejárat a DÉLI (parti) falon van – ahol a sétány és a korlát mentén érkezel –, a névtábla, a lámpás és a vöröskereszt az ajtó mellett */
                double DC = B.x0 + 2.0, WS = B.x1 - 1.0;   /* az ajtó és a déli ablak közepe a déli fal mentén */
                var C = cabinBuild(G, new CabinOpts { box = B, F = F, door = "s", dc = DC, win = new List<(string, double, double)> { ("s", WS, 1.2), ("e", .9, 1.1), ("n", xc + 1.1, 1.0) }, h = h, flagX = B.x1 + .15 });
                /* vöröskereszt-tábla a nyugati oromzaton (az iskola felől is látszik) és a déli falon az ajtótól nyugatra */
                var rcT = canvasTex(256, 256, (g, w, hh) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, hh); g.fillStyle = "#d0342c"; g.fillRect(w * .38, hh * .14, w * .24, hh * .72); g.fillRect(w * .14, hh * .38, w * .72, hh * .24); g.strokeStyle = "#d0342c"; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, hh - 10); });
                { var p = mesh(new THREE.PlaneGeometry(.8, .8), basic(new THREE.MatParams { map = rcT }), G); p.position.set(B.x0 - .2, F + 3.55, zc); p.rotation.y = -JsMath.PI / 2; var p2 = mesh(new THREE.PlaneGeometry(.7, .7), basic(new THREE.MatParams { map = rcT }), G); p2.position.set(DC - .6 - .75, F + 1.6, B.z1 + .2); }
                firstAidProps(G, h, C);
                h.board = new HouseBoard { x = B.x1 - .2, y = F + 1.65, z = zc + .1, ry = -JsMath.PI / 2, w = 3.0 }; h.seat = new HouseSeat { x = B.x1 - 3.0, z = zc + .4 }; h.tpos = new HouseTPos { x = B.x1 - .85, z = B.z0 + .9, ry = -.95 }; h.studs = new List<HouseStud> { new HouseStud { k = "apa", x = B.x1 - 2.15, z = zc - .85 } };
                hbTpSurf(HZ.env ?? G, xc, zc, B.x1 - B.x0 - .6, B.z1 - B.z0 - .6, F + .01, .25); h.@out = new HouseOut { x = DC, z = B.z1 + .5, lx = DC, lz = B.z1 + 4 }; return;
            }
            houseFound(G, B, F);
            if (h.kind == "csarda") { csardaBuild(G, h); }
            else
            {
                /* 2026-11-15 este (tulajdonos: „egy csomó ablakba rönk került, bentről nem látom a vizet”): a sorban álló házak oldalablakai a szomszéd rönkfalára néztek –
                   helyettük a vízre néző (északi) homlokzaton széles, kétszárnyú ablak van; oldalablak csak ott marad, ahol szabad kilátás nyílik (a kikötői térre) */
                var WIN = new Dictionary<string, List<(string, double, double)>>
                {
                    ["vih"] = new List<(string, double, double)> { ("n", xc + 1.25, 2.1) },
                    ["cso"] = new List<(string, double, double)> { ("n", xc + 1.25, 2.1) },
                    ["mel"] = new List<(string, double, double)> { ("n", xc + 1.2, 1.8), ("e", zc, 1.1) },
                    ["ter"] = new List<(string, double, double)> { ("n", xc + 1.0, 2.6), ("w", zc, 1.1) }
                }.get(h.id) ?? new List<(string, double, double)> { ("n", xc + 1.3, 1.2), ("w", zc, 1.1), ("e", zc, 1.1) };
                var C = cabinBuild(G, new CabinOpts { box = B, F = F, door = "n", dc = h.id == "ter" ? B.x0 + 1.6 : xc - .9, win = WIN, h = h, flagX = B.x0 - .15 });
                houseSteps(G, h.id == "ter" ? B.x0 + 1.6 : xc - .9, B.z0, F, -1);
                if (h.id == "ter") natureProps(G, h, C);
                else if (h.id == "cso") { try { knotHouseBuild(G, h, JsObj.of("frameM", C.frameM, "logT", C.logT, "endT", C.endT, "plankM", C.plankM, "F", C.F, "Hh", C.Hh, "rH", C.rH)); } catch (Exception e) { console.warn("csomózóház", e); knotProps(G, h, C); } }
                else if (h.id == "mel") { vestProps(G, h, C); h.studs = new List<HouseStud>(); }
                else if (h.id == "vih") { try { cloudHouseBuild(G, h, JsObj.of("frameM", C.frameM, "logT", C.logT, "endT", C.endT, "plankM", C.plankM, "F", C.F, "Hh", C.Hh, "rH", C.rH)); } catch (Exception e) { console.warn("felhők háza", e); stormProps(G, h, C); } }
                if (h.kind == "tower") stormTower(G, h, C);
            }
            /* belső elrendezés: tábla a hátsó (déli) falon, a tanár mellette, a szék középen, a tanulók oldalt */
            if (h.board == null) { h.board = new HouseBoard { x = xc, y = F + 1.65, z = B.z1 - .2, ry = JsMath.PI, w = JsMath.min(3.2, B.x1 - B.x0 - 1.6) }; h.seat = new HouseSeat { x = xc, z = B.z1 - 3.05 }; h.tpos = new HouseTPos { x = B.x0 + .85, z = B.z1 - .95, ry = JsMath.PI - .7 }; h.studs = new List<HouseStud> { new HouseStud { k = "gyerek", x = xc - 1.7, z = B.z1 - 1.6 } }; }
            if (h.id == "mel") h.studs = new List<HouseStud>();
            hbTpSurf(HZ.env ?? G, xc, zc, B.x1 - B.x0 - .6, B.z1 - B.z0 - .6, F + .01, .25);
            if (h.@out == null) { double dz = h.kind == "csarda" ? 3.1 : 1.9, dx = h.kind == "csarda" ? xc : h.id == "ter" ? B.x0 + 1.6 : xc - .9; h.@out = new HouseOut { x = dx, z = B.z0 - dz, lx = dx, lz = B.z0 - dz - 5 }; }
        }

        /* ---- belső díszek ---- */
        public static THREE.Mesh poster(THREE.Object3D G, List<string> lines, string col, double x, double y, double z, double ry, double w = 0)
        {
            w = or_(w, .8);
            var tx = canvasTex(512, 640, (g, ww, hh) => { g.fillStyle = "#fbf6e8"; g.fillRect(0, 0, ww, hh); g.fillStyle = col; g.fillRect(0, 0, ww, 120); g.fillStyle = "#fff"; g.font = $"900 50px {UIF}"; g.textAlign = "center"; g.fillText(lines[0], ww / 2, 80); g.fillStyle = "#14161b"; g.font = $"700 40px {UIF}"; lines.slice(1).forEach((l, i) => g.fillText(l, ww / 2, 190 + i * 74)); g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(5, 5, ww - 10, hh - 10); });
            var p = mesh(new THREE.PlaneGeometry(w, w * 1.25), basic(new THREE.MatParams { map = tx }), G); p.position.set(x, y, z); p.rotation.y = ry; return p;
        }

        public static THREE.Group shelf(THREE.Object3D G, double x, double y, double z, double ry, double w, THREE.Material mat)
        {
            var g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; G.add(g); mesh(new THREE.BoxGeometry(w, .04, .28), mat, g); new[] { -w / 2 + .05, w / 2 - .05 }.forEach((dx) => mesh(new THREE.BoxGeometry(.03, .16, .2).translate(dx, -.08, 0), mat, g)); return g;
        }

        public static void firstAidProps(THREE.Object3D G, House h, CabinRes C)
        {
            var B = h.box; var F = C.F; var red = std(new THREE.MatParams { color = "#c8202a", roughness = .5 }); var white = std(new THREE.MatParams { color = "#f4f4f0", roughness = .5 }); var wood = C.frameM;
            /* elsősegély-szekrény a falon */
            { var g = new THREE.Group(); g.position.set(B.x0 + .3, F + 1.5, B.z1 - .7); g.rotation.y = JsMath.PI / 2; G.add(g); mesh(new THREE.BoxGeometry(.7, .6, .22), white, g); mesh(new THREE.BoxGeometry(.12, .4, .01).translate(0, 0, .115), red, g); mesh(new THREE.BoxGeometry(.4, .12, .01).translate(0, 0, .115), red, g); }
            /* hordágy a fal mellett */
            {
                var g = new THREE.Group(); g.position.set(B.x1 - 1.4, F + .02, B.z1 - .45); G.add(g); var pole = std(new THREE.MatParams { color = "#b0b6bc", metalness = .7, roughness = .35 });
                new[] { -.28, .28 }.forEach((dz) => { var p = new THREE.CylinderGeometry(.02, .02, 2.2, 8); p.rotateZ(JsMath.PI / 2); mesh(p.translate(0, .14, dz), pole, g); });
                mesh(new THREE.BoxGeometry(1.8, .02, .56).translate(0, .14, 0), std(new THREE.MatParams { color = "#c64a2a", roughness = .9 }), g);
                new[] { -.75, .75 }.forEach((dx) => new[] { -.28, .28 }.forEach((dz) => mesh(new THREE.CylinderGeometry(.02, .02, .12, 6).translate(dx, .06, dz), pole, g)));
            }
            /* gyakorlóbaba (újraélesztés) egy szőnyegen */
            { var g = new THREE.Group(); g.position.set(B.x0 + 1.4, F + .03, B.z0 + .9); g.rotation.y = .2; G.add(g); mesh(new THREE.BoxGeometry(1.4, .02, .8), std(new THREE.MatParams { color = "#3a6ea8", roughness = .9 }), g); var sk = std(new THREE.MatParams { color = "#e6c4a6", roughness = .6 }); var t = new THREE.CapsuleGeometry(.17, .42, 4, 12); t.rotateZ(JsMath.PI / 2); t.scale(1, .55, 1); mesh(t.translate(.05, .1, 0), sk, g); mesh(new THREE.SphereGeometry(.12, 14, 10).translate(-.45, .12, 0), sk, g); mesh(new THREE.BoxGeometry(.3, .02, .32).translate(.08, .2, 0), std(new THREE.MatParams { color = "#2a2f36", roughness = .8 }), g); }
            /* összehajtott takarók, kötszeres polc, kancsó */
            { var C2 = new[] { "#c9302c", "#d9b24a", "#3d6fa8" }; for (int k = 0; k < 3; k++) mesh(new THREE.BoxGeometry(.5, .09, .38).translate(B.x1 - .5, F + .05 + k * .1, B.z0 + .4), std(new THREE.MatParams { color = C2[k], roughness = .95 }), G); }
            { var sg = shelf(G, B.x0 + .2, F + 1.95, B.z0 + 1.4, JsMath.PI / 2, 1.0, wood); for (int k = 0; k < 4; k++) mesh(new THREE.CylinderGeometry(.05, .05, .1, 12).rotateZ(JsMath.PI / 2).translate(-.35 + k * .22, .07, 0), white, sg); }
            poster(G, new List<string> { "112", "HOL?", "MI TÖRTÉNT?", "HÁNYAN?", "ne tedd le!" }, "#d0342c", B.x0 + .2, F + 1.75, B.z0 + 2.7, JsMath.PI / 2, .7);
            poster(G, new List<string> { "30 : 2", "mellkasnyomás", "100–120 / perc", "5–6 cm mélyen", "2 befúvás" }, "#d0342c", B.x0 + .85, F + 1.75, B.z1 - .2, JsMath.PI, .7);   /* a déli ajtótól nyugatra */
        }

        public static readonly Func<HouseBox, double> xMid = (B) => (B.x0 + B.x1) / 2;

        public static void natureProps(THREE.Object3D G, House h, CabinRes C)
        {
            var B = h.box; var F = C.F; var wood = C.frameM;
            /* akvárium balatoni halakkal (lapos, rajzolt halak az üveg mögött) */
            {
                var tx = canvasTex(512, 256, (g, w, hh) =>
                {
                    var gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#5da9b8"); gr.addColorStop(1, "#2c6a6e"); g.fillStyle = gr; g.fillRect(0, 0, w, hh); g.fillStyle = "#8a7a52"; g.fillRect(0, hh - 30, w, 30);
                    for (int k = 0; k < 12; k++) { g.strokeStyle = "#3e7a3a"; g.lineWidth = 4; g.beginPath(); var x = 20 + k * 42; g.moveTo(x, hh - 28); g.quadraticCurveTo(x + 14, hh - 110, x - 6, hh - 160 - (k % 3) * 20); g.stroke(); }
                    new List<(double, double, double, string)> { (120, 90, 1.2, "#9aa4a8"), (300, 140, 1.5, "#b08a3a"), (400, 70, .9, "#c0c8cc"), (220, 190, 1, "#6f7e6a") }.forEach((q) => { var (x, y, s, c) = q; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 34, 12, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(30, 0); g.lineTo(52, -12); g.lineTo(52, 12); g.closePath(); g.fill(); g.fillStyle = "#111"; g.beginPath(); g.arc(-22, -3, 2.5, 0, TAU); g.fill(); g.restore(); });
                });
                var ag = new THREE.Group(); ag.position.set(B.x0 + .45, F + 1.0, B.z0 + 1.3); ag.rotation.y = JsMath.PI / 2; G.add(ag); mesh(new THREE.BoxGeometry(1.2, .7, .4), std(new THREE.MatParams { color = "#2b3036", roughness = .4, metalness = .5 }), ag); mesh(new THREE.PlaneGeometry(1.12, .62).translate(0, 0, .205), basic(new THREE.MatParams { map = tx }), ag); mesh(new THREE.BoxGeometry(1.3, .5, .5).translate(0, -.6, 0), wood, ag);
            }
            /* madarak: gém és hattyú faragott modellje a polcon, nádköteg, távcső */
            {
                var sg = shelf(G, B.x1 - .2, F + 1.7, zMid(B), -JsMath.PI / 2, 1.6, wood); var wm = std(new THREE.MatParams { color = "#f4f4f0", roughness = .5 }); var gm = std(new THREE.MatParams { color = "#8f9aa3", roughness = .6 });
                var sw = new THREE.SphereGeometry(.12, 12, 8); sw.scale(1, .7, 1.6); mesh(sw.translate(-.45, .1, 0), wm, sg); mesh(new THREE.TorusGeometry(.08, .02, 6, 12, JsMath.PI).rotateY(JsMath.PI / 2).translate(-.45, .24, .12), wm, sg);
                mesh(new THREE.CylinderGeometry(.008, .008, .3, 5).translate(.3, .17, 0), std(new THREE.MatParams { color = "#c9a23a" }), sg); var hb = new THREE.SphereGeometry(.09, 12, 8); hb.scale(1, .8, 1.7); mesh(hb.translate(.3, .38, 0), gm, sg); mesh(new THREE.CylinderGeometry(.015, .02, .22, 6).rotateX(-.6).translate(.3, .5, .1), gm, sg);
                mesh(new THREE.CylinderGeometry(.04, .045, .16, 10).rotateX(JsMath.PI / 2).translate(0, .08, -.03), std(new THREE.MatParams { color = "#1b1d22", roughness = .4 }), sg); mesh(new THREE.CylinderGeometry(.04, .045, .16, 10).rotateX(JsMath.PI / 2).translate(.09, .08, -.03), std(new THREE.MatParams { color = "#1b1d22", roughness = .4 }), sg);
            }
            { var reed = std(new THREE.MatParams { color = "#b59a5a", roughness = .9 }); var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); for (int k = 0; k < 40; k++) { THREE.BufferGeometry g = new THREE.CylinderGeometry(.008, .01, 1.9, 4); parts.push((g, M4(B.x1 - .45 + (rand() - .5) * .25, F + .95, B.z0 + .45 + (rand() - .5) * .25, 0, (rand() - .5) * .12, (rand() - .5) * .12))); } mesh(mergeGeoms(parts), reed, G); }
            try { termeszetBelso((THREE.Group)G, h, new HouseCtx { F = C.F }); } catch (Exception e) { console.warn("Természet belső", e); }
        }

        public static readonly Func<HouseBox, double> zMid = (B) => (B.z0 + B.z1) / 2;

        public static void knotProps(THREE.Object3D G, House h, CabinRes C)
        {
            var B = h.box; var F = C.F; var rope = std(new THREE.MatParams { color = "#e7dcc0", roughness = .95 }); var rope2 = std(new THREE.MatParams { color = "#c33b2a", roughness = .9 }); var rope3 = std(new THREE.MatParams { color = "#2f5e9a", roughness = .9 });
            /* csomótábla: keretben a hat alapcsomó (rajzolt kötél) */
            {
                var tx = canvasTex(768, 512, (g, w, hh) =>
                {
                    g.fillStyle = "#1f3a5e"; g.fillRect(0, 0, w, hh); g.strokeStyle = "#c9a23a"; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, hh - 12); var N = new List<string> { "nyolcas", "bak", "mentőcsomó", "szorító", "kikötő", "visszafogó" };
                    N.forEach((n, i) =>
                    {
                        double cx = 128 + (i % 3) * 256, cy = 150 + JsMath.floor(i / 3.0) * 220; g.strokeStyle = "#efe2c2"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath();
                        for (double t = 0; t <= 1; t += .02) { double a = t * TAU * (1.5 + i * .25), r = 50 * JsMath.sin(t * JsMath.PI) + 10; double x = cx + JsMath.cos(a) * r - 70 + t * 140, y = cy + JsMath.sin(a) * r * .6; if (t != 0) g.lineTo(x, y); else g.moveTo(x, y); }
                        g.stroke(); g.fillStyle = "#fff"; g.font = $"800 30px {UIF}"; g.textAlign = "center"; g.fillText(n, cx, cy + 82);
                    });
                });
                var p = mesh(new THREE.PlaneGeometry(1.5, 1.0), basic(new THREE.MatParams { map = tx }), G); p.position.set(B.x0 + .2, F + 1.7, zMid(B) - .4); p.rotation.y = JsMath.PI / 2;
            }
            /* feltekert kötelek fogasokon, kikötőbak a padon, lelógó gyakorlókötelek */
            new List<THREE.Material> { rope, rope2, rope3 }.forEach((m, k) => { for (int q = 0; q < 6; q++) mesh(new THREE.TorusGeometry(.22 - q * .012, .022, 6, 20).translate(B.x1 - .25, F + 1.9 - q * .05 - k * .0, B.z0 + .6 + k * .7), m, G).rotation.y = JsMath.PI / 2; mesh(new THREE.CylinderGeometry(.025, .025, .25, 6).rotateZ(JsMath.PI / 2).translate(B.x1 - .3, F + 2.1, B.z0 + .6 + k * .7), C.frameM, G); });
            { var g = new THREE.Group(); g.position.set(B.x0 + .9, F + .55, B.z0 + .8); G.add(g); mesh(new THREE.BoxGeometry(1.2, .06, .5), C.frameM, g); new[] { -.5, .5 }.forEach((dx) => mesh(new THREE.BoxGeometry(.06, .55, .45).translate(dx, -.28, 0), C.frameM, g)); var cl = std(new THREE.MatParams { color = "#b8bcc2", metalness = .8, roughness = .3 }); mesh(new THREE.BoxGeometry(.3, .04, .06).translate(0, .07, 0), cl, g); mesh(new THREE.BoxGeometry(.06, .05, .06).translate(0, .045, 0), cl, g); }
            for (int k = 0; k < 4; k++) rodBetween(new THREE.Vector3(B.x0 + 1.5 + k * .5, F + 2.85, B.z0 + .35), new THREE.Vector3(B.x0 + 1.5 + k * .5 + (rand() - .5) * .1, F + 1.1 + rand() * .3, B.z0 + .4), .014, new[] { rope, rope2, rope3, rope }[k], G, 5);
            poster(G, new List<string> { "A NYOLCAS", "a kötél végén", "nem csúszik ki", "a csigán át" }, "#7a4ea3", B.x1 - .2, F + 1.75, B.z1 - 1.2, -JsMath.PI / 2, .7);
        }

        /* ---- ZEPHYR MENTŐMELLÉNYEK (2026-11-15, a tulajdonos – a Zephyr mellényeket ők gyártják): a mellények a valódi termékfotókból készülnek
           (piros-fekete és sárga-fekete sportmellény, narancs GULF 100N és BAY 100N), a Mentőmellény-pontban próbababákon, állványon és a falon,
           a Zephyr emblémával és a mellények valódi címkéivel */
        public static readonly Dictionary<string, string> ZV_IMG = new Dictionary<string, string> { ["piros"] = "piros-fekete", ["sarga"] = "sarga-fekete", ["gulf"] = "gulf100", ["bay"] = "bay100" };

        public static THREE.Texture zvTex(string n)
        {
            HZ.zvt = HZ.zvt ?? new Dictionary<string, THREE.Texture>();
            if (HZ.zvt.get(n) == null) { var t = new THREE.TextureLoader().load("img/melleny/" + n + ".webp"); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; HZ.zvt[n] = t; W.disposables.push(t); }
            return HZ.zvt[n];
        }

        /* egy mellény térben: elöl a fotó (ívelten a test köré hajlítva), hátul és oldalt sötét anyag; w, hh: szélesség és magasság (m), R: a test sugara */
        public static THREE.Group zVest(THREE.Object3D parent, string kind, double w, double hh, double R, double x, double y, double z, double ry = 0)
        {
            var g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = or_(ry, 0); parent.add(g); var back = kind == "gulf" || kind == "bay" ? "#f07a12" : "#17181b";
            Func<THREE.BufferGeometry, int, THREE.BufferGeometry> bend = (geo, sgn) => { var pa = geo.attributes.position; for (int i = 0; i < pa.count; i++) { double px = pa.getX(i), a = px / R; pa.setX(i, JsMath.sin(a) * R); pa.setZ(i, sgn * (JsMath.cos(a) * R)); } geo.computeVertexNormals(); return geo; };
            var fg = bend(new THREE.PlaneGeometry(w, hh, 14, 1), 1); var fm = new THREE.MeshStandardMaterial(new THREE.MatParams { map = zvTex(ZV_IMG[kind]), alphaTest = .45, roughness = .7, side = THREE.DoubleSide }); W.disposables.push(fm); mesh(fg, fm, g);
            var sweep = JsMath.PI * 2 - 2 * (w / 2) / R + .12; var bg = new THREE.CylinderGeometry(R * .985, R * .985, hh * .8, 18, 1, true, (w / 2) / R - .06, sweep); var bm = mesh(bg, std(new THREE.MatParams { color = back, roughness = .75, side = THREE.DoubleSide }), g); bm.position.y = -hh * .06;
            return g;
        }

        /* próbababa a mellényben: matt bézs műanyag test, sötétszürke vitorlás kabát fehér csíkos ujjal, nadrág térdfolttal, fekete sapka, napszemüveg, csősál – ahogy a termékfotókon */
        public static THREE.Group zMannequin(THREE.Object3D parent, string kind, double x, double z, double F, double ry = 0)
        {
            var g = new THREE.Group(); g.position.set(x, F, z); g.rotation.y = or_(ry, 0); parent.add(g);
            var skin = std(new THREE.MatParams { color = "#e8d2b8", roughness = .35 }); var jak = std(new THREE.MatParams { color = "#3b414a", roughness = .7 }); var pant = std(new THREE.MatParams { color = "#5d6673", roughness = .75 }); var blk = std(new THREE.MatParams { color = "#15161a", roughness = .7 }); var wht = std(new THREE.MatParams { color = "#eef0f2", roughness = .5 }); var steel = std(new THREE.MatParams { color = "#9aa2aa", metalness = .8, roughness = .3 });
            mesh(new THREE.CylinderGeometry(.22, .25, .03, 24).translate(0, .015, 0), steel, g); mesh(new THREE.CylinderGeometry(.015, .015, .5, 8).translate(0, .26, 0), steel, g);
            new[] { -.1, .1 }.forEach((sx) => { mesh(new THREE.CylinderGeometry(.075, .062, .86, 14).translate(sx, .5, 0), pant, g); mesh(new THREE.BoxGeometry(.13, .2, .03).translate(sx, .55, .07), blk, g); mesh(new THREE.BoxGeometry(.11, .07, .24).translate(sx, .05, .04), blk, g); });
            var tor = new THREE.LatheGeometry(new List<double[]> { new[] { .0, 0 }, new[] { .17, 0 }, new[] { .19, .08 }, new[] { .2, .3 }, new[] { .21, .45 }, new[] { .2, .55 }, new[] { .12, .62 }, new[] { .06, .64 } }.map((ab) => new THREE.Vector2(ab[0], ab[1])), 22); tor.scale(1, 1, .72); mesh(tor.translate(0, .92, 0), jak, g);
            mesh(new THREE.CylinderGeometry(.18, .2, .28, 22).scale(1, 1, .75).translate(0, 1.0, 0), jak, g);   /* a kabát alja a csípőn */
            new[] { -1, 1 }.forEach((sd) => { var arm = new THREE.Group(); arm.position.set(sd * .22, 1.49, 0); arm.rotation.z = sd * .12; g.add(arm); mesh(new THREE.CylinderGeometry(.055, .048, .6, 12).translate(0, -.3, 0), jak, arm); for (int k = 0; k < 3; k++) mesh(new THREE.CylinderGeometry(.057, .057, .012, 12).translate(0, -.08 - k * .025, .0), wht, arm); mesh(new THREE.SphereGeometry(.045, 10, 8).scale(.8, 1.3, .6).translate(0, -.66, 0), skin, arm); });
            mesh(new THREE.CylinderGeometry(.07, .085, .14, 14).translate(0, 1.6, 0), jak, g); mesh(new THREE.SphereGeometry(.1, 18, 14).scale(.9, 1.15, .95).translate(0, 1.73, 0), skin, g);
            mesh(new THREE.SphereGeometry(.104, 18, 10, 0, TAU, 0, JsMath.PI * .52).translate(0, 1.76, 0), blk, g); mesh(new THREE.CylinderGeometry(.08, .082, .09, 14).translate(0, 1.63, .005), std(new THREE.MatParams { color = "#4a505a", roughness = .8 }), g);
            mesh(new THREE.BoxGeometry(.17, .035, .03).translate(0, 1.745, .085), std(new THREE.MatParams { color = "#2a3038", roughness = .15, metalness = .5 }), g);
            zVest(g, kind, kind == "gulf" ? .5 : .46, kind == "gulf" ? .5 : .5, .215, 0, 1.25, .0, 0); return g;
        }

        public static void vestProps(THREE.Object3D G, House h, CabinRes C)
        {
            var B = h.box; var F = C.F; var xc = xMid(B);
            /* két próbababa bent (piros-fekete, sárga-fekete), egy kint az ajtó mellett (narancs GULF 100N) */
            zMannequin(G, "piros", B.x1 - .55, B.z0 + .75, F, -JsMath.PI / 2 + .5); zMannequin(G, "sarga", B.x1 - .55, B.z0 + 1.75, F, -JsMath.PI / 2 + .3);
            var yo = landY(B.x1 + 1.0, B.z0 - .4); zMannequin(G, "gulf", B.x1 + 1.0, B.z0 - .2, yo, JsMath.PI);
            /* mellény-állvány a ház nyugati oldalán: a négy Zephyr mellény vállfán */
            {
                var rack = std(new THREE.MatParams { color = "#4a4f56", metalness = .6, roughness = .4 }); double rx = B.x0 - 1.0, rz = (B.z0 + B.z1) / 2, ry = landY(rx, rz);
                new[] { -1.2, 1.2 }.forEach((dz) => mesh(new THREE.CylinderGeometry(.025, .025, 2.45, 8).translate(rx, ry + 1.22, rz + dz), rack, G)); mesh(new THREE.CylinderGeometry(.02, .02, 2.5, 8).rotateX(JsMath.PI / 2).translate(rx, ry + 1.72, rz), rack, G);
                new List<string> { "piros", "sarga", "bay", "piros", "gulf", "sarga" }.forEach((k, i) => { var z = rz - 1.0 + i * .4; mesh(new THREE.TorusGeometry(.04, .006, 4, 10, JsMath.PI).rotateY(JsMath.PI / 2).translate(rx, ry + 1.69, z), rack, G); zVest(G, k, k == "bay" ? .4 : .44, k == "bay" ? .62 : .5, .17, rx, ry + 1.36, z, -JsMath.PI / 2); });
            }
            /* mellények a falon (fogason), mentőöv, mentőkötél-táska */
            new List<string> { "sarga", "piros", "bay" }.forEach((k, i) => zVest(G, k, k == "bay" ? .38 : .42, k == "bay" ? .6 : .48, .16, B.x0 + .28, F + 1.75, B.z0 + .9 + i * .75, JsMath.PI / 2));
            { var ring = std(new THREE.MatParams { color = "#ff7a1a", roughness = .5 }); var wht = std(new THREE.MatParams { color = "#f4f4f0", roughness = .5 }); var r = mesh(new THREE.TorusGeometry(.3, .075, 10, 24), ring, G); r.position.set(B.x1 - .2, F + 1.9, B.z1 - 1.4); r.rotation.y = JsMath.PI / 2; for (int k = 0; k < 4; k++) { var b2 = mesh(new THREE.TorusGeometry(.3, .078, 10, 4, .3), wht, G); b2.position.copy(r.position); b2.rotation.set(0, JsMath.PI / 2, k * JsMath.PI / 2); } }
            { var bag = std(new THREE.MatParams { color = "#e3262f", roughness = .8 }); mesh(new THREE.CylinderGeometry(.14, .14, .38, 14).translate(B.x1 - .4, F + .2, B.z1 - .5), bag, G); }
            /* Zephyr embléma a ház homlokzatán és bent a falon, a valódi címkék fotója posztereken */
            var logoT = ((Func<THREE.Texture>)(() => { var t = new THREE.TextureLoader().load("img/melleny/logo.webp"); t.colorSpace = THREE.SRGBColorSpace; W.disposables.push(t); return t; }))();
            var lgM = new THREE.MeshBasicMaterial(new THREE.MatParams { map = logoT, transparent = true, alphaTest = .1 }); W.disposables.push(lgM);
            { double rx = B.x0 - 1.0, rz = (B.z0 + B.z1) / 2, ry = landY(rx, rz); var bd = mesh(new THREE.BoxGeometry(.04, .66, 2.4), std(new THREE.MatParams { color = "#f6f4ee", roughness = .6 }), G); bd.position.set(rx, ry + 2.12, rz); var lg = mesh(new THREE.PlaneGeometry(2.0, .6), lgM, G); lg.position.set(rx - .025, ry + 2.12, rz); lg.rotation.y = -JsMath.PI / 2; var lg2 = mesh(new THREE.PlaneGeometry(2.0, .6), lgM, G); lg2.position.set(rx + .025, ry + 2.12, rz); lg2.rotation.y = JsMath.PI / 2; }   /* felirat-tábla az állvány tetején, két oldalán az embléma */
            { var lg = mesh(new THREE.PlaneGeometry(1.2, .36), lgM, G); lg.position.set(xc, F + 2.55, B.z1 - .2); lg.rotation.y = JsMath.PI; }
            Action<string, double, double, double> lab = (n, x, z, ry) => { var t = new THREE.TextureLoader().load("img/melleny/" + n + ".webp"); t.colorSpace = THREE.SRGBColorSpace; W.disposables.push(t); var m = new THREE.MeshBasicMaterial(new THREE.MatParams { map = t }); W.disposables.push(m); var p = mesh(new THREE.PlaneGeometry(.62, .64), m, G); p.position.set(x, F + 1.6, z); p.rotation.y = ry; };
            lab("cimke-bay100", B.x1 - .2, B.z1 - 1.25, -JsMath.PI / 2); lab("cimke-wave50", B.x1 - .2, B.z1 - 2.05, -JsMath.PI / 2);
        }

        public static void stormProps(THREE.Object3D G, House h, CabinRes C)
        {
            var B = h.box; var F = C.F;
            /* barométer a falon, széljelző zsák modell, Beaufort-tábla */
            {
                var g = new THREE.Group(); g.position.set(B.x0 + .2, F + 1.75, B.z0 + 1.2); g.rotation.y = JsMath.PI / 2; G.add(g); mesh(new THREE.CylinderGeometry(.24, .24, .06, 28).rotateX(JsMath.PI / 2), C.frameM, g);
                var tx = canvasTex(256, 256, (gg, w, hh) => { gg.fillStyle = "#f6f0dc"; gg.beginPath(); gg.arc(128, 128, 120, 0, TAU); gg.fill(); gg.fillStyle = "#222"; gg.font = $"700 22px {UIF}"; gg.textAlign = "center"; new List<string> { "vihar", "eső", "változó", "szép" }.forEach((s, i) => { var a = -2.3 + i * 1.5; gg.fillText(s, 128 + JsMath.cos(a) * 80, 136 + JsMath.sin(a) * 80); }); gg.strokeStyle = "#b02a20"; gg.lineWidth = 6; gg.beginPath(); gg.moveTo(128, 128); gg.lineTo(70, 90); gg.stroke(); });
                mesh(new THREE.CircleGeometry(.21, 28).translate(0, 0, .035), basic(new THREE.MatParams { map = tx }), g);
            }
            poster(G, new List<string> { "BEAUFORT", "0–1 szélcsend", "3–4 jó vitorlás szél", "5–6 erős szél", "7+ viharos" }, "#e0a800", B.x1 - .2, F + 1.75, B.z0 + 1.3, -JsMath.PI / 2, .72);
            poster(G, new List<string> { "VIHARJELZÉS", "I. fok: 45 / perc", "II. fok: 90 / perc", "Siófoki", "Meteorológiai obszerv." }, "#e0a800", B.x1 - .2, F + 1.75, B.z1 - 1.3, -JsMath.PI / 2, .72);
        }

        /* a viharjelző torony: karcsú, merevített fa rácstorony a ház nyugati oldalán, a csúcson sárga villogóval (a kikötő viharjelzésével együtt villan) */
        public static void stormTower(THREE.Object3D G, House h, CabinRes C)
        {
            var B = h.box; var F = C.F; double x = B.x0 - 1.4, z = (B.z0 + B.z1) / 2, H = 14;   /* 2026-11-15: magasabb torony (a tulajdonos kérése) */
            var post = std(new THREE.MatParams { color = "#6b4a2a", roughness = .9 }); var y0 = landY(x, z) - .1;
            (HB.solids ?? (HB.solids = new List<JsObj>())).push(JsObj.of("x0", x - .65, "x1", x + .65, "z0", z - .65, "z1", z + .65));
            var pts = new List<double[]> { new[] { -.6, -.6 }, new[] { .6, -.6 }, new[] { .6, .6 }, new[] { -.6, .6 } }; pts.forEach((p) => { double dx = p[0], dz = p[1]; rodBetween(new THREE.Vector3(x + dx, y0, z + dz), new THREE.Vector3(x + dx * .45, y0 + H, z + dz * .45), .07, post, G, 6); });
            for (int k = 1; k < 7; k++)
            {
                double y = y0 + k * H / 7, s = 1 - (k / 7.0) * .55;
                for (int i = 0; i < 4; i++) { double ax = pts[i][0], az = pts[i][1], bx = pts[(i + 1) % 4][0], bz = pts[(i + 1) % 4][1]; rodBetween(new THREE.Vector3(x + ax * s, y, z + az * s), new THREE.Vector3(x + bx * s, y, z + bz * s), .035, post, G, 5); double y2 = y0 + (k - 1) * H / 7, s2 = 1 - ((k - 1) / 7.0) * .55; rodBetween(new THREE.Vector3(x + ax * s2, y2, z + az * s2), new THREE.Vector3(x + bx * s, y, z + bz * s), .025, post, G, 4); }
            }
            mesh(new THREE.BoxGeometry(1.0, .08, 1.0).translate(x, y0 + H, z), post, G); var lampM = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#4a4a40", emissive = "#000000", roughness = .4 }); W.disposables.push(lampM); var lamp = mesh(new THREE.SphereGeometry(.28, 16, 12).translate(x, y0 + H + .4, z), lampM, G); lamp.userData["noMerge"] = true;
            mesh(new THREE.CylinderGeometry(.18, .22, .2, 12).translate(x, y0 + H + .1, z), std(new THREE.MatParams { color = "#222", roughness = .5 }), G); var gl = glowSprite("#ffcc22", 4.5); gl.position.set(x, y0 + H + .4, z); gl.visible = false; gl.userData["night"] = 0.0; G.add(gl); HZ.lamps.push(new HzLamp { lamp = lamp, glow = gl });
            /* létra */ for (int k = 0; k < 24; k++) mesh(new THREE.BoxGeometry(.4, .03, .04).translate(x + .62 - k * .012, y0 + .3 + k * .42, z), post, G);
        }

        /* ---------------------------------------------------------------- MAGYAR ÍZEK HÁZA – fehérre meszelt csárda, vastag nádtető, oszlopos tornác, paprikafüzérek */
        public static void csardaBuild(THREE.Object3D G, House h)
        {
            var B = h.box; double F = h.F, Hh = 2.9, xc = xMid(B), zc = zMid(B);
            var white = std(new THREE.MatParams { map = canvasTex(256, 256, (g, w, hh) => { g.fillStyle = "#f3efe4"; g.fillRect(0, 0, w, hh); for (int k = 0; k < 500; k++) { g.fillStyle = $"rgba({(int)(150 + rand() * 60)},{(int)(140 + rand() * 50)},{(int)(120 + rand() * 40)},{Js.str(rand() * .08)})"; g.fillRect(rand() * w, rand() * hh, 2 + rand() * 20, 2 + rand() * 12); } }, new JsObj { ["repeat"] = new List<double> { 2, 1 } }), roughness = .95 });
            double t = .3, dw = 1.3, dc = xc; var wins = new List<double> { xc - 2.6, xc + 2.6 }; h.dr = new HouseDoor { wall = "n", c = dc, w = dw };
            /* falak darabokban (ajtó és ablakok kihagyva) */
            Func<double, double, double, double, double, double, THREE.Mesh> wall = (x0, x1, z0, z1, y0, y1) => mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2), white, G);
            wall(B.x0, B.x1, B.z1 - t, B.z1, 0, Hh); wall(B.x0, B.x0 + t, B.z0, B.z1, 0, Hh); wall(B.x1 - t, B.x1, B.z0, B.z1, 0, Hh);
            {
                var cuts = new List<double[]> { new[] { dc - dw / 2, dc + dw / 2, 0, 2.25 }, new[] { wins[0] - .55, wins[0] + .55, .95, 2.1 }, new[] { wins[1] - .55, wins[1] + .55, .95, 2.1 } };
                var xs = new List<double> { B.x0 }.concat(cuts.flatMap((c) => new List<double> { c[0], c[1] }).sort((a, b) => a - b), new List<double> { B.x1 });
                for (int i = 0; i < xs.Count - 1; i += 2) wall(xs[i], xs[i + 1], B.z0, B.z0 + t, 0, Hh);
                cuts.forEach((c) => { double a = c[0], b = c[1], y0 = c[2], y1 = c[3]; if (y0 > 0) wall(a, b, B.z0, B.z0 + t, 0, y0); wall(a, b, B.z0, B.z0 + t, y1, Hh); });
            }
            /* kék ablakkeretek helyett a ház színe (borvörös), zsalugáterrel */
            var fr = std(new THREE.MatParams { color = h.col, roughness = .55 }); var glass = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#bfe3f5", roughness = .05, transparent = true, opacity = .22, depthWrite = false }); W.disposables.push(glass);
            wins.forEach((wx) =>
            {
                mesh(new THREE.PlaneGeometry(1.1, 1.15).translate(wx, F + 1.52, B.z0 + .15), glass, G);
                new List<double[]> { new[] { wx, F + 2.13, 1.3, .1 }, new[] { wx, F + .92, 1.3, .1 }, new[] { wx - .6, F + 1.52, .1, 1.3 }, new[] { wx + .6, F + 1.52, .1, 1.3 }, new[] { wx, F + 1.52, .05, 1.15 } }.forEach((q) => mesh(new THREE.BoxGeometry(q[2], q[3], .36).translate(q[0], q[1], B.z0 + .15), fr, G));
                new[] { -1, 1 }.forEach((sd) => { var sh = mesh(new THREE.BoxGeometry(.55, 1.2, .04), fr, G); sh.position.set(wx + sd * .95, F + 1.52, B.z0 - .05); for (int k = 0; k < 8; k++) mesh(new THREE.BoxGeometry(.5, .02, .03).translate(wx + sd * .95, F + 1.0 + k * .14, B.z0 - .08), std(new THREE.MatParams { color = "#5e1220", roughness = .6 }), G); });
            });
            new List<double[]> { new[] { dc, F + 2.32, dw + .3, .14 }, new[] { dc - dw / 2 - .06, F + 1.12, .12, 2.3 }, new[] { dc + dw / 2 + .06, F + 1.12, .12, 2.3 } }.forEach((q) => mesh(new THREE.BoxGeometry(q[2], q[3], .38).translate(q[0], q[1], B.z0 + .15), fr, G));
            /* vastag nádtető: kontyolt (négy oldalon lejt), a nád szálas textúrával, lekerekített ereszél */
            var reedT = canvasTex(512, 512, (g, w, hh) =>
            {
                g.fillStyle = "#a88a52"; g.fillRect(0, 0, w, hh);
                for (int k = 0; k < 4000; k++) { double x = rand() * w, y = rand() * hh, v = rand(); g.strokeStyle = v < .3 ? "rgba(90,70,40,.5)" : v < .7 ? "rgba(190,160,100,.45)" : "rgba(140,110,60,.5)"; g.lineWidth = 1 + rand(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rand() - .5) * 3, y + 12 + rand() * 18); g.stroke(); }
                for (double y = 0; y < hh; y += 64) { g.fillStyle = "rgba(60,45,25,.35)"; g.fillRect(0, y, w, 5); }
            }, new JsObj { ["repeat"] = new List<double> { 3, 2 } });
            {
                double ov = 1.65, w2 = (B.x1 - B.x0) / 2 + ov, d2 = (B.z1 - B.z0) / 2 + ov, rh = 2.4, ridge = JsMath.max(.6, w2 - d2); var P = F32(-w2, 0, -d2, w2, 0, -d2, w2, 0, d2, -w2, 0, d2, -ridge, rh, 0, ridge, rh, 0);
                var I = new List<int> { 0, 4, 1, 1, 4, 5, 1, 5, 2, 2, 5, 3, 3, 5, 4, 3, 4, 0 }; var U = F32(0, 0, 3, 0, 3, 0, 0, 0, 1.2, 1.4, 1.8, 1.4); var rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.BufferAttribute(P, 3)); rg.setAttribute("uv", new THREE.BufferAttribute(U, 2)); rg.setIndex(I); rg.computeVertexNormals();
                var rm = mesh(rg, std(new THREE.MatParams { map = reedT, roughness = 1, side = THREE.DoubleSide }), G); rm.position.set(xc, F + Hh, zc); var th2 = mesh(rg.clone(), std(new THREE.MatParams { map = reedT, roughness = 1, side = THREE.DoubleSide }), G); th2.position.set(xc, F + Hh + .22, zc); th2.scale.set(1.0, 1.0, 1.0);
                /* ereszél: a nád vastagsága */ var ev = new THREE.BoxGeometry(2 * w2, .22, .26); new[] { -d2, d2 }.forEach((dz) => mesh(ev.clone().translate(xc, F + Hh + .1, zc + dz), std(new THREE.MatParams { map = reedT, roughness = 1 }), G)); var ev2 = new THREE.BoxGeometry(.26, .22, 2 * d2); new[] { -w2, w2 }.forEach((dx) => mesh(ev2.clone().translate(xc + dx, F + Hh + .1, zc), std(new THREE.MatParams { map = reedT, roughness = 1 }), G));
                /* a gerincen a ház színe */ mesh(new THREE.BoxGeometry(2 * ridge + .3, .14, .3).translate(xc, F + Hh + rh + .26, zc), fr, G); mesh(new THREE.BoxGeometry(2 * w2, .025, 2 * d2).translate(xc, F + Hh + .01, zc), std(new THREE.MatParams { color = "#8c6a46", roughness = .9 }), G);
            }
            /* tornác faoszlopokkal a ház előtt, deszkapadló */
            {
                var post = std(new THREE.MatParams { color = "#6b4a2a", roughness = .85 }); var deck = std(new THREE.MatParams { map = HZ.floorT, roughness = .9 }); mesh(new THREE.BoxGeometry(B.x1 - B.x0, .12, 1.6).translate(xc, F - .05, B.z0 - .8), deck, G);
                for (int k = 0; k <= 4; k++) { var x = B.x0 + .2 + k * (B.x1 - B.x0 - .4) / 4; mesh(new THREE.CylinderGeometry(.1, .11, 2.9, 10).translate(x, F + 1.45, B.z0 - 1.45), post, G); mesh(new THREE.BoxGeometry(.3, .12, .3).translate(x, F + 2.9, B.z0 - 1.45), post, G); }
                mesh(new THREE.BoxGeometry(B.x1 - B.x0, .14, .16).translate(xc, F + 2.95, B.z0 - 1.45), post, G);
                /* paprikafüzérek, fokhagyma, kukorica a tornácon */
                var pap = std(new THREE.MatParams { color = "#c8121e", roughness = .45 }); var stem = std(new THREE.MatParams { color = "#3d6a2a" });
                for (int s = 0; s < 6; s++) { var x = B.x0 + .9 + s * (B.x1 - B.x0 - 1.8) / 5; for (int k = 0; k < 14; k++) { var g = new THREE.ConeGeometry(.035, .16, 6); g.rotateX(JsMath.PI + (rand() - .5) * .5); var a = k * 2.4; mesh(g.translate(x + JsMath.cos(a) * .05, F + 2.75 - k * .075, B.z0 - 1.45 + .12 + JsMath.sin(a) * .05), pap, G); } mesh(new THREE.CylinderGeometry(.005, .005, 1.1, 4).translate(x, F + 2.35, B.z0 - 1.33), stem, G); }
                houseSteps(G, xc, B.z0 - 1.6, F, -1);
            }
            /* cégtábla a tornác gerendáján + zászló a kontyon */
            { var t2 = houseSign(h); var pl = mesh(new THREE.PlaneGeometry(3.4, .99), basic(new THREE.MatParams { map = t2 }), G); pl.position.set(xc, F + 3.45, B.z0 - 1.56); pl.rotation.y = JsMath.PI; }
            houseFlag(G, h, B.x0 - .4, F + Hh + .6, zc, 3.0); houseLantern(G, dc + 1.0, F + 2.1, B.z0 - .2);
            /* belső: hosszú pult ételekkel, borospolc palackokkal, hordók, pálinkás üvegek, lógó téliszalámi, fehér abroszos asztal */
            {
                var wood = std(new THREE.MatParams { color = "#6b4a2a", roughness = .7 }); var cloth = std(new THREE.MatParams { color = "#f8f6ef", roughness = .9 }); var pot = std(new THREE.MatParams { color = "#2b2b2b", metalness = .6, roughness = .4 }); var soup = std(new THREE.MatParams { color = "#a8331c", roughness = .3 });
                mesh(new THREE.BoxGeometry(.7, .95, 3.2).translate(B.x0 + .7, F + .48, zc - .2), wood, G); mesh(new THREE.BoxGeometry(.75, .04, 3.25).translate(B.x0 + .7, F + .97, zc - .2), cloth, G);
                /* bogrács gulyással, tálak, kenyér, lángos */ { var g = new THREE.Group(); g.position.set(B.x0 + .7, F + .99, zc - 1.2); G.add(g); mesh(new THREE.SphereGeometry(.2, 18, 10, 0, TAU, JsMath.PI / 2, JsMath.PI / 2).translate(0, .2, 0), pot, g); mesh(new THREE.CircleGeometry(.19, 18).rotateX(-JsMath.PI / 2).translate(0, .17, 0), soup, g); mesh(new THREE.TorusGeometry(.16, .008, 4, 18, JsMath.PI).translate(0, .25, 0), pot, g); }
                new List<(double, string)> { (zc - .5, "#d9a35a"), (zc + .05, "#e8c48a"), (zc + .6, "#c27a3a") }.forEach((q, i) => { var (z, c) = q; mesh(new THREE.CylinderGeometry(.15, .1, .06, 18).translate(B.x0 + .7, F + 1.02, z), std(new THREE.MatParams { color = "#f4f1e8", roughness = .3 }), G); if (i == 1) { var l = new THREE.CylinderGeometry(.13, .13, .03, 16); l.scale(1, 1, .8); mesh(l.translate(B.x0 + .7, F + 1.06, z), std(new THREE.MatParams { color = c, roughness = .8 }), G); mesh(new THREE.CylinderGeometry(.1, .1, .01, 14).translate(B.x0 + .7, F + 1.08, z), std(new THREE.MatParams { color = "#f8f4e8", roughness = .7 }), G); } else mesh(new THREE.SphereGeometry(.09, 12, 8).translate(B.x0 + .7, F + 1.08, z), std(new THREE.MatParams { color = c, roughness = .8 }), G); });
                /* dobostorta a pult végén (karamell-teteje) */ mesh(new THREE.CylinderGeometry(.16, .16, .14, 20).translate(B.x0 + .7, F + 1.06, zc + 1.1), std(new THREE.MatParams { color = "#7a4a24", roughness = .6 }), G); mesh(new THREE.CylinderGeometry(.165, .165, .02, 20).translate(B.x0 + .7, F + 1.14, zc + 1.1), std(new THREE.MatParams { color = "#c8892a", roughness = .25 }), G);
                /* borospolc a keleti falon palackokkal (fehér, vörös, aszú) */ { var sx = B.x1 - .4; for (int r = 0; r < 4; r++) { mesh(new THREE.BoxGeometry(.35, .04, 2.4).translate(sx, F + .5 + r * .45, zc), wood, G); for (int k = 0; k < 8; k++) { var c = r == 3 ? "#c99a2a" : k % 2 != 0 ? "#3a1018" : "#cfd8a0"; var b = new THREE.CylinderGeometry(.035, .035, .26, 10); b.rotateZ(JsMath.PI / 2); mesh(b.translate(sx, F + .57 + r * .45, zc - 1.05 + k * .3), std(new THREE.MatParams { color = c, roughness = .15, metalness = .1, transparent = r != 1, opacity = .85 }), G); } } }
                /* hordók */ new List<double[]> { new[] { B.x1 - .6, B.z1 - .7 }, new[] { B.x1 - 1.4, B.z1 - .6 } }.forEach((q) => { double x = q[0], z = q[1]; var br = new THREE.LatheGeometry(new List<double[]> { new[] { 0.0, 0 }, new[] { .26, 0 }, new[] { .31, .2 }, new[] { .33, .4 }, new[] { .31, .6 }, new[] { .26, .8 }, new[] { 0, .8 } }.map((ab) => new THREE.Vector2(ab[0], ab[1])), 18); br.rotateZ(JsMath.PI / 2); mesh(br.translate(x + .4, F + .34, z), std(HZ.logT != null ? new THREE.MatParams { map = HZ.logT, roughness = .8 } : new THREE.MatParams { color = "#7a5532", roughness = .8 }), G); });
                /* pálinkás üvegek (szilva, barack, körte) és az Unicum gömbölyű üvege a polcon */ { var sg = shelf(G, B.x0 + .44, F + 1.5, zc + .2, JsMath.PI / 2, 1.3, wood); new List<string> { "#e8e4d0", "#f2c46a", "#e9e6c8", "#1b1b1b" }.forEach((c, k) => { if (k == 3) { mesh(new THREE.SphereGeometry(.08, 14, 10).translate(-.45 + k * .3, .1, 0), std(new THREE.MatParams { color = c, roughness = .2 }), sg); mesh(new THREE.CylinderGeometry(.015, .015, .08, 8).translate(-.45 + k * .3, .2, 0), std(new THREE.MatParams { color = "#c9a23a", metalness = .7 }), sg); return; } mesh(new THREE.CylinderGeometry(.04, .05, .24, 12).translate(-.45 + k * .3, .14, 0), std(new THREE.MatParams { color = c, roughness = .1, transparent = true, opacity = .7 }), sg); mesh(new THREE.CylinderGeometry(.015, .02, .08, 8).translate(-.45 + k * .3, .3, 0), std(new THREE.MatParams { color = "#2b2b2b" }), sg); }); }
                /* lógó téliszalámi és kolbász a gerendán */ for (int k = 0; k < 4; k++) { var sx = B.x0 + 1.5 + k * .4; rodBetween(new THREE.Vector3(sx, F + 2.85, B.z0 + .9), new THREE.Vector3(sx, F + 2.55, B.z0 + .9), .004, std(new THREE.MatParams { color = "#ddd" }), G, 3); mesh(new THREE.CylinderGeometry(.045, .045, .5, 10).translate(sx, F + 2.28, B.z0 + .9), std(new THREE.MatParams { color = k % 2 != 0 ? "#d9d0bd" : "#7a2a1a", roughness = .9 }), G); }
                poster(G, new List<string> { "HUNGARIKUM", "pálinka · Tokaji aszú", "PICK és HERZ szalámi", "szegedi, kalocsai", "paprika · Unicum" }, h.col, B.x1 - .33, F + 1.75, B.z0 + 1.0, -JsMath.PI / 2, .7);
            }
            try { izekBelso(G, h); } catch (Exception e) { console.warn("Ízek belső", e); }
            h.board = new HouseBoard { x = xc + .5, y = F + 1.65, z = B.z1 - .35, ry = JsMath.PI, w = 3.2 }; h.seat = new HouseSeat { x = xc + .5, z = B.z1 - 3.35 }; h.tpos = new HouseTPos { x = xc - 1.6, z = B.z1 - 1.0, ry = JsMath.PI - .65 }; h.studs = new List<HouseStud> { new HouseStud { k = "gyerek", x = xc + 2.3, z = B.z1 - 1.75 } };
        }

        /* ---------------------------------------------------------------- VILÁGÍTÓTORONY a hullámtörő végén – az őrház a tanterem (rönkház, ajtaja a hullámtörő felé),
           mellette a zárt, fehér-piros sávos torony kerengővel és forgó fénnyel (2026-11-15: a toronybelső szűk volt és szétesett – a tanítás az őrházba költözött) */
        public static void lighthouseBuild(THREE.Object3D G, House h)
        {
            var B = h.box; double F = h.F, xc = xMid(B), zc = zMid(B);
            /* betonplató a hullámtörő végén (a ház és a torony alatt) */
            var conc = std(new THREE.MatParams { color = "#b7b2a6", roughness = .9 }); mesh(new THREE.BoxGeometry(11.4, 1.6, 7.4).translate(xc + 2.6, F - .82, zc + .1), conc, G);
            var C = cabinBuild(G, new CabinOpts { box = B, F = F, door = "s", dc = xc - .7, win = new List<(string, double, double)> { ("w", zc, 1.1), ("n", xc + .9, 1.2) }, h = h, flagX = B.x0 - .15 });
            /* a torony: zárt, kúposan szűkülő, sávos */
            double tx = B.x1 + 2.3, tz = zc - .2, R = 1.9, H = 12.5;
            var lt = canvasTex(512, 1024, (g, w, hh) => { for (int k = 0; k < 6; k++) { g.fillStyle = k % 2 != 0 ? "#c8202a" : "#f6f4ee"; g.fillRect(0, k * hh / 6, w, hh / 6); } for (int k = 0; k < 900; k++) { g.fillStyle = $"rgba(0,0,0,{Js.str(rand() * .04)})"; g.fillRect(rand() * w, rand() * hh, 2 + rand() * 30, 1 + rand() * 4); } });
            mesh(new THREE.CylinderGeometry(R * .72, R, H, 32, 1, false).translate(tx, F + H / 2, tz), std(new THREE.MatParams { map = lt, roughness = .6 }), G);
            mesh(new THREE.CylinderGeometry(R + .2, R + .3, .4, 32).translate(tx, F + .1, tz), std(new THREE.MatParams { color = "#9a958a", roughness = .9 }), G);
            /* ajtó a torony tövében (zárt, a ház színével) és két kis ablak */
            {
                var fr = std(new THREE.MatParams { color = h.col, roughness = .55 }); var a = JsMath.PI; double dx = tx + JsMath.sin(a) * R * .985, dz = tz + JsMath.cos(a) * R * .985; var dr = mesh(new THREE.BoxGeometry(1.0, 2.1, .12), fr, G); dr.position.set(dx - .02, F + 1.05, dz); dr.rotation.y = a + JsMath.PI / 2;
                new[] { 4.5, 8.2 }.forEach((y) => { var r2 = R - (R - R * .72) * (y / H); var w = mesh(new THREE.BoxGeometry(.5, .7, .1), std(new THREE.MatParams { color = "#1d2a38", roughness = .3 }), G); w.position.set(tx - r2 * .99, F + y, tz); w.rotation.y = JsMath.PI / 2; });
            }
            {
                double top = F + H, r0 = R * .72; var gal = std(new THREE.MatParams { color = "#1d232b", roughness = .5, metalness = .6 }); mesh(new THREE.CylinderGeometry(r0 + .6, r0 + .6, .14, 32).translate(tx, top, tz), gal, G);
                for (int k = 0; k < 20; k++) { var a = k / 20.0 * TAU; mesh(new THREE.CylinderGeometry(.02, .02, .9, 5).translate(tx + JsMath.cos(a) * (r0 + .55), top + .45, tz + JsMath.sin(a) * (r0 + .55)), gal, G); }
                mesh(new THREE.TorusGeometry(r0 + .55, .03, 5, 32).rotateX(JsMath.PI / 2).translate(tx, top + .9, tz), gal, G); var glassM = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#d8f0ff", roughness = .05, metalness = .3, transparent = true, opacity = .35, depthWrite = false }); W.disposables.push(glassM); mesh(new THREE.CylinderGeometry(.95, .95, 1.5, 16, 1, true).translate(tx, top + .9, tz), glassM, G);
                mesh(new THREE.ConeGeometry(1.2, 1.0, 16).translate(tx, top + 2.1, tz), std(new THREE.MatParams { color = "#c8202a", roughness = .5 }), G); mesh(new THREE.SphereGeometry(.14, 10, 8).translate(tx, top + 2.65, tz), gal, G);
                var lens = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#fff6c8", emissive = "#ffd36a", emissiveIntensity = .8, roughness = .2 }); W.disposables.push(lens); mesh(new THREE.CylinderGeometry(.42, .42, .9, 16).translate(tx, top + .9, tz), lens, G);
                var bm = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#fff1b0", transparent = true, opacity = .16, depthWrite = false, blending = THREE.AdditiveBlending, side = THREE.DoubleSide }); W.disposables.push(bm);
                var bg = new THREE.Group(); bg.position.set(tx, top + .9, tz); G.add(bg); new[] { 0, JsMath.PI }.forEach((a) => { var c = new THREE.ConeGeometry(2.2, 26, 16, 1, true); c.rotateZ(JsMath.PI / 2); c.translate(13, 0, 0); var m = mesh(c, bm, bg); m.rotation.y = a; }); bg.userData["noMerge"] = true; bg.visible = false; HZ.beams.push(bg);
                houseFlag(G, h, tx + r0 + .55, top + .9, tz, 2.0);
            }
            /* belső: hajózási térkép-asztal, Fresnel-lencse modell, piros és zöld jelzőlámpa, iránytű */
            {
                var wood = std(new THREE.MatParams { color = "#6b4a2a", roughness = .7 }); double t0x = B.x0 + .75, t0z = zc + .3; mesh(new THREE.BoxGeometry(.7, .06, 1.1).translate(t0x, F + .85, t0z), wood, G);
                mesh(new THREE.PlaneGeometry(.62, 1.0).rotateX(-JsMath.PI / 2).translate(t0x, F + .885, t0z), basic(new THREE.MatParams { map = canvasTex(192, 256, (g, w, hh) => { g.fillStyle = "#e9e2c8"; g.fillRect(0, 0, w, hh); g.fillStyle = "#9cc6d8"; g.beginPath(); g.ellipse(96, 128, 46, 110, .3, 0, TAU); g.fill(); g.strokeStyle = "#555"; g.strokeRect(4, 4, w - 8, hh - 8); }) }), G);
                new List<double[]> { new[] { -.3, -.5 }, new[] { .3, -.5 }, new[] { -.3, .5 }, new[] { .3, .5 } }.forEach((q) => mesh(new THREE.BoxGeometry(.05, .85, .05).translate(t0x + q[0], F + .42, t0z + q[1]), wood, G));
                double lx = B.x1 - .6, lz = zc + .6; var lens = std(new THREE.MatParams { color = "#e8f4ff", roughness = .05, metalness = .2, transparent = true, opacity = .55 }); for (int k = 0; k < 6; k++) mesh(new THREE.TorusGeometry(.12 + k * .05, .018, 6, 24).rotateY(JsMath.PI / 2).translate(lx, F + 1.1, lz), lens, G); mesh(new THREE.BoxGeometry(.5, .6, .5).translate(lx, F + .3, lz), wood, G);
                new List<(string, double)> { ("#d0342c", -.3), ("#2f9e57", .3) }.forEach((q) => { var (c, o) = q; var m = new THREE.MeshStandardMaterial(new THREE.MatParams { color = c, emissive = c, emissiveIntensity = .8, roughness = .3 }); W.disposables.push(m); mesh(new THREE.SphereGeometry(.09, 12, 10).translate(B.x1 - .2, F + 1.8, zc + o), m, G); });
            }
            poster(G, new List<string> { "HAJÓFÉNYEK", "port: piros", "starboard: zöld", "hátul: fehér", "szemből: piros+zöld" }, h.col, B.x0 + .2, F + 1.75, B.z0 + 1.0, JsMath.PI / 2, .7);
            h.board = new HouseBoard { x = xc, y = F + 1.65, z = B.z0 + .2, ry = 0, w = 3.0 }; h.seat = new HouseSeat { x = xc, z = B.z0 + 3.0 }; h.tpos = new HouseTPos { x = B.x1 - .9, z = B.z0 + .95 }; h.studs = new List<HouseStud>(); h.@out = new HouseOut { x = xc - .7, z = B.z1 + 1.3, lx = xc - .7, lz = B.z1 + 6 };
            hbTpSurf(HZ.env ?? G, xc, zc, B.x1 - B.x0 - .6, B.z1 - B.z0 - .6, F + .01, .25); hbTpSurf(HZ.env ?? G, xc + 2.6, B.z1 + .9, 10, 1.6, .67, .3);
        }

        // ------------------------------------------------------------------ fájlszintű utasítások
        static void Load_05q_1()
        {
            /* ebben a darabban nincs fájlszintű végrehajtható utasítás (a konstansok mezőként, sorrendben inicializálódnak) */
        }

        static void Load_05q()
        {
            Load_05q_1();
            Load_05q_2();
        }

        // ------------------------------------------------------------------ típusok
        public sealed class HouseBox : JsObj { public double x0, x1, z0, z1; }
        public sealed class HouseInner : JsObj { public double F; }
        public sealed class HouseOut : JsObj { public double x, z, lx, lz; }
        public sealed class HouseBoard : JsObj { public double x, y, z, ry, w; }
        public sealed class HouseSeat : JsObj { public double x, z; }
        /// tpos – a világítótoronynál nincs ry (JS: undefined → NaN).
        public sealed class HouseTPos : JsObj { public double x, z, ry = double.NaN; }
        public sealed class HouseStud : JsObj { public string k; public double x, z, bench; }
        public sealed class HouseDoor : JsObj { public string wall; public double c, w; }

        public sealed class House
         : JsObj{
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public THREE.Group innerG;
            public double innerN;
            public List<string[]> phCred;
            public List<string> phIds;

            public string id, name, sub, col, flag, kind, teacher, voice;
            public bool stilts;
            public HouseBox box;
            public THREE.Group G;
            public double F;
            public HouseInner inner;
            public HouseOut @out;
            public HouseDoor dr;
            public HouseBoard board;
            public HouseSeat seat;
            public HouseTPos tpos;
            public List<HouseStud> studs;
        }

        public sealed class HzLamp : JsObj { public THREE.Mesh lamp; public THREE.Object3D glow; }

        public sealed class HzState : JsObj
        {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public bool inVih;

            public List<THREE.Mesh> flags = new List<THREE.Mesh>();
            public List<THREE.Group> beams = new List<THREE.Group>();
            public List<HzLamp> lamps = new List<HzLamp>();
            public List<object> anim = new List<object>();
            public THREE.Texture logT, endT, shT, floorT;
            public THREE.Material stone;
            public THREE.Group G;
            public THREE.Object3D env;
            public Dictionary<string, House> byId;
            public Dictionary<string, THREE.Texture> zvt;
        }

        public sealed class CabinOpts : JsObj
        {
            public HouseBox box;
            public double F;
            public double? Hh, flagX, dw, rH;
            public string door;
            public double dc;
            public List<(string, double, double)> win;
            public House h;
        }

        public sealed class CabinRes : JsObj
        {
            public THREE.Material frameM, plankM;
            public THREE.Texture logT, endT;
            public double F, Hh, rH;
        }
    }
}
