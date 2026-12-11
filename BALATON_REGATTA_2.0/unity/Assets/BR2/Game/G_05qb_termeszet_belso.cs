// FILE: Assets/BR2/Game/G_05qb_termeszet_belso.cs
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =====================================================================================================
           2026-11-16 éjjel (tulajdonos: „a Természetvédelmi Háznál valós halakkal és valós képekkel és valós madár … fotókkal … az élővilág bemutatása …
           sokkal szélesebb körű és színesebb”): A TERMÉSZETVÉDELMI HÁZ BELSEJE
             25 keretezett, valódi fotó a falakon (halak · madarak · emlősök és hüllők · vízinövények · tájak) fejléctáblákkal
             · az akvárium üvege mögött a valódi halfotókból összeálló, lassan úszó-zoomoló „élő” vetítés (buborékokkal, a kép szerzőjével)
             · tavirózsás vályú az északi ablak alatt (alacsony, hogy ne takarja a kilátást a tóra)
             · a tetőszerkezetről függő pillangók (szárnyuk libben) és szitakötők
             · „Képek forrása” tábla az északi fal tetején (szerző + licenc), a fotók a ház közelében töltődnek (05na-fotok.js)
           A régi berendezés (akvárium, madárpolc, nádköteg, a balatoni halak és madarak szöveges plakátja kivételével) marad.
           ===================================================================================================== */

        /// Akvárium-buborék ({ x, y, r, v, ph }).
        public sealed class TbBubble : JsObj { public double x, y, r, v, ph; }

        /// Függő pillangó/szitakötő ({ g, ws, ph, y0, bf }).
        public sealed class TbMob : JsObj
        {
            public THREE.Group g;
            public List<(THREE.Object3D w, double sg)> ws;
            public double ph, y0, bf;
        }

        public static void termeszetBelso(THREE.Group G, House h, HouseCtx C)
        {
            var B = h.box; double F = C.F, X0 = B.x0, X1 = B.x1, Z0 = B.z0, Z1 = B.z1, zc = (Z0 + Z1) / 2, xc = (X0 + X1) / 2, PI = JsMath.PI, HALF = PI / 2;
            double xW = X0 + .2, xE = X1 - .2, zN = Z0 + .2, zS = Z1 - .2;
            Action<string, string, double, double, double, double, double, double> fr = (id, cap, x, y, z, ry, w, hh) => FOTO.frame(G, h, id, cap, x, y, z, ry, w, hh);
            /* ---------- faragott fejléctábla (zöld-arany kerettel) */
            Func<string, double, double, double, double, double, double, THREE.Mesh> plaque = (txt, x, y, z, ry, w, hh) =>
            {
                double PWp = 1024, PHp = JsMath.round(PWp * hh / w);
                var tx = canvasTex((int)PWp, (int)PHp, (g, ww, h2) =>
                {
                    var gr = g.createLinearGradient(0, 0, 0, h2); gr.addColorStop(0, "#7a5532"); gr.addColorStop(1, "#4f3820"); g.fillStyle = gr; g.fillRect(0, 0, ww, h2);
                    for (int k = 0; k < 26; k++) { g.strokeStyle = "rgba(40,24,10,.3)"; g.lineWidth = 1 + rand() * 2; double yy = rand() * h2; g.beginPath(); g.moveTo(0, yy); g.lineTo(ww, yy + rand() * 8 - 4); g.stroke(); }
                    g.strokeStyle = "#3d9a4b"; g.lineWidth = 10; g.strokeRect(6, 6, ww - 12, h2 - 12); g.strokeStyle = "#c9a23a"; g.lineWidth = 3; g.strokeRect(18, 18, ww - 36, h2 - 36);
                    g.textAlign = "center"; double fs = JsMath.round(h2 * .52); g.font = $"900 {Js.str(fs)}px {UIF}"; while (g.measureText(txt).width > ww - 90 && fs > 20) { fs -= 2; g.font = $"900 {Js.str(fs)}px {UIF}"; }
                    g.fillStyle = "rgba(20,10,0,.7)"; g.fillText(txt, ww / 2 + 3, h2 / 2 + fs * .34 + 3); g.fillStyle = "#ffe9a8"; g.fillText(txt, ww / 2, h2 / 2 + fs * .34);
                });
                var m = mesh(new THREE.PlaneGeometry(w, hh), basic(new THREE.MatParams { map = tx }), G); m.position.set(x, y, z); m.rotation.y = ry; m.userData["noMerge"] = true; return m;
            };

            /* ---------- NYUGATI FAL – HALAK (az akvárium fölött és a déli részen), a oromzaton a Balaton */
            fr("fogas", "Fogassüllő", xW, F + 2.0, Z0 + 1.0, HALF, .56, .4); fr("harcsa", "Harcsa", xW, F + 2.0, Z0 + 1.62, HALF, .56, .4);
            plaque("HALAK", xW, F + 2.43, Z0 + 1.3, HALF, 1.0, .2);
            fr("ponty", "Ponty", xW, F + 1.95, Z1 - 1.6, HALF, .72, .5); fr("csuka", "Csuka", xW, F + 1.95, Z1 - .75, HALF, .72, .5);
            fr("keszeg", "Dévérkeszeg", xW, F + 1.25, Z1 - 1.6, HALF, .72, .5); fr("kecsege", "Kecsege", xW, F + 1.25, Z1 - .75, HALF, .72, .5);
            fr("balaton", "A Balaton – vitorlások Tihanynál", xW, F + 3.55, zc, HALF, 1.3, .9);
            /* ---------- KELETI FAL – MADARAK (a madárpolc körül), az oromzaton a Kis-Balaton */
            fr("hattyu", "Bütykös hattyú", xE, F + 2.62, zc - .65, -HALF, .6, .42); fr("kocsag", "Nagy kócsag", xE, F + 2.62, zc, -HALF, .6, .42); fr("szurkegem", "Szürke gém", xE, F + 2.62, zc + .65, -HALF, .6, .42);
            plaque("MADARAK", xE, F + 2.99, zc, -HALF, 1.3, .2);
            fr("siraly", "Dankasirály", xE, F + 1.05, zc - .4, -HALF, .66, .46); fr("vocsok", "Búbos vöcsök", xE, F + 1.05, zc + .4, -HALF, .66, .46);
            fr("jegmadar", "Jégmadár", xE, F + 1.95, Z0 + 1.45, -HALF, .8, .56); fr("retisas", "Rétisas", xE, F + 1.25, Z0 + 1.45, -HALF, .8, .56);
            fr("golya", "Fehér gólya", xE, F + 1.95, Z1 - 1.0, -HALF, .8, .56); fr("kormoran", "Nagy kárókatona", xE, F + 1.25, Z1 - 1.0, -HALF, .8, .56);
            fr("kisbalaton", "A Kis-Balaton", xE, F + 3.62, zc, -HALF, 1.3, .9);
            /* ---------- ÉSZAKI FAL – VÍZI NÖVÉNYEK (az ajtó és az ablak között / mellett) */
            fr("vizitok", "Sárga vízitök", X0 + .52, F + 1.7, zN, 0, .5, .68); fr("tavirozsa", "Fehér tavirózsa", X0 + 2.7, F + 1.7, zN, 0, .56, .74);
            fr("nosziromy", "Sárga nőszirom", X1 - .65, F + 1.7, zN, 0, .6, .78); fr("nad", "A nád tollas bugája", X0 + 1.6, F + 2.62, zN, 0, .9, .36);
            /* ---------- DÉLI FAL – ÁLLATOK a tábla két oldalán, felette a fejléc */
            fr("vidra", "Vidra", 6.0, F + 1.95, zS, PI, .6, .42); fr("hod", "Hód", 6.0, F + 1.4, zS, PI, .6, .42);
            fr("teknos", "Mocsári teknős", X1 - .95, F + 1.95, zS, PI, .9, .63); fr("oz", "Őz", X1 - .95, F + 1.15, zS, PI, .9, .63);
            plaque("A BALATON ÉLŐVILÁGA", xc, F + 2.8, zS, PI, 2.6, .24);

            /* ---------- „Képek forrása” – széles, háromoszlopos tábla az északi ablak fölött */
            var NM = new JsObj { ["fogas"] = "Fogassüllő", ["harcsa"] = "Harcsa", ["ponty"] = "Ponty", ["csuka"] = "Csuka", ["keszeg"] = "Dévérkeszeg", ["kecsege"] = "Kecsege", ["balin"] = "Balin", ["compo"] = "Compó", ["angolna"] = "Angolna", ["balaton"] = "A Balaton",
                ["hattyu"] = "Bütykös hattyú", ["kocsag"] = "Nagy kócsag", ["szurkegem"] = "Szürke gém", ["siraly"] = "Dankasirály", ["vocsok"] = "Búbos vöcsök", ["jegmadar"] = "Jégmadár", ["retisas"] = "Rétisas", ["golya"] = "Fehér gólya", ["kormoran"] = "Nagy kárókatona", ["kisbalaton"] = "Kis-Balaton",
                ["vizitok"] = "Sárga vízitök", ["tavirozsa"] = "Fehér tavirózsa", ["nosziromy"] = "Sárga nőszirom", ["nad"] = "Nád", ["vidra"] = "Vidra", ["hod"] = "Hód", ["teknos"] = "Mocsári teknős", ["oz"] = "Őz" };
            FOTO.creditBoard(G, h, "KÉPEK FORRÁSA", JsObject.keys(NM).map((id) => new string[] { id, NM.str(id) }), xc + 1.0, F + 2.66, zN, 0, 2.4, 3);

            /* ---------- AKVÁRIUM: a régi rajzolt halak helyett valódi halfotók lassan úszó-zoomoló vetítése (csak ha a közelben vagy) */
            {
                var AQ = new List<string> { "fogas", "harcsa", "csuka", "balin", "compo", "kecsege", "angolna" }; (h.phIds = h.phIds ?? new List<string>()).push("balin", "compo", "angolna");
                // BR2-TODO: a JS tex._canvas helyett a textúra image-e (ugyanaz a vászon).
                var tex = canvasTex(512, 283, (g0, w0, h0) => { }); var cg = ((HtmlCanvas)tex.image).getContext("2d");
                var ov = mesh(new THREE.PlaneGeometry(1.12, .62), basic(new THREE.MatParams { map = tex }), G); ov.position.set(X0 + .662, F + 1.0, Z0 + 1.3); ov.rotation.y = HALF; ov.visible = false; ov.userData["noMerge"] = true;
                var bub = JsArray.from(16, (_) => new TbBubble { x = rand() * 512, y = rand() * 283, r = 1.6 + rand() * 3.6, v = 16 + rand() * 30, ph = rand() * 6 }); double last = -9, lastT = 0;
                const double SL = 7.5, FD = 1.3;
                HZ.anim.push((Action<double>)((t) =>
                {
                    if (h.innerG == null || !h.innerG.visible || t - last < .09) return; double dt = JsMath.min(.2, t - lastT); lastT = t; last = t;
                    var ready = AQ.filter((id) => FOTO.img(id) != null); if (ready.Count == 0) return;
                    double k = t / SL; int i0 = (int)JsMath.floor(k) % ready.Count; double f = k - JsMath.floor(k); string a = ready[i0], b = ready[(i0 + 1) % ready.Count]; double mx = f > 1 - FD / SL ? (f - (1 - FD / SL)) / (FD / SL) : 0;
                    Action<string, double, double> pic = (id, al, ff) =>
                    {
                        var im = FOTO.img(id); if (im == null) return; var fc = FOTO.FOC.get(id) ?? new double[] { .5, .5 }; cg.globalAlpha = al;
                        FOTO.cover(cg, im, 0, 0, 512, 283, new FotoCov { z = 1.05 + .13 * ff, fx = fc[0] + (ff - .5) * .06, fy = fc[1] }); cg.globalAlpha = 1;
                    };
                    cg.fillStyle = "#0c3f52"; cg.fillRect(0, 0, 512, 283); pic(a, 1, f); if (mx > 0) pic(b, mx, 0);
                    /* vízszín, fénysugarak, buborékok, üvegfény */
                    cg.fillStyle = "rgba(20,110,150,.22)"; cg.fillRect(0, 0, 512, 283);
                    for (int i = 0; i < 4; i++) { double x0 = 60 + i * 120 + JsMath.sin(t * .5 + i) * 18; cg.fillStyle = "rgba(190,240,255,.07)"; cg.beginPath(); cg.moveTo(x0, 0); cg.lineTo(x0 + 34, 0); cg.lineTo(x0 + 10, 283); cg.lineTo(x0 - 40, 283); cg.closePath(); cg.fill(); }
                    bub.forEach((q) =>
                    {
                        q.y -= q.v * dt; q.x += JsMath.sin(t * 2 + q.ph) * .25; if (q.y < -8) { q.y = 291; q.x = rand() * 512; }
                        cg.strokeStyle = "rgba(235,250,255,.75)"; cg.lineWidth = 1.3; cg.beginPath(); cg.arc(q.x, q.y, q.r, 0, TAU); cg.stroke(); cg.fillStyle = "rgba(255,255,255,.16)"; cg.fill();
                    });
                    var gl = cg.createLinearGradient(0, 0, 0, 283); gl.addColorStop(0, "rgba(255,255,255,.2)"); gl.addColorStop(.18, "rgba(255,255,255,0)"); gl.addColorStop(.85, "rgba(0,20,40,0)"); gl.addColorStop(1, "rgba(0,20,40,.5)"); cg.fillStyle = gl; cg.fillRect(0, 0, 512, 283);
                    var nmTab = new Dictionary<string, string> { ["fogas"] = "Fogassüllő", ["harcsa"] = "Harcsa", ["csuka"] = "Csuka", ["balin"] = "Balin", ["compo"] = "Compó", ["kecsege"] = "Kecsege", ["angolna"] = "Angolna" };
                    string nm = nmTab.get(mx > .5 ? b : a) ?? "", idc = mx > .5 ? b : a;
                    cg.font = $"800 26px {UIF}"; cg.textAlign = "left"; double tw = cg.measureText(nm).width + 30; cg.fillStyle = "rgba(10,25,35,.58)"; uiRR(cg, 12, 242, tw, 32, 16); cg.fill(); cg.fillStyle = "#e9fbff"; cg.fillText(nm, 27, 266);
                    string cr = FOTO.credit(idc); if (Js.truthy(cr)) { cg.font = $"600 14px {UIF}"; cg.textAlign = "right"; cg.fillStyle = "rgba(0,0,0,.6)"; cg.fillText(cr, 503, 273); cg.fillStyle = "rgba(255,255,255,.92)"; cg.fillText(cr, 502, 272); }
                    ov.visible = true; tex.needsUpdate = true;
                }));
            }

            /* ---------- TAVIRÓZSÁS VÁLYÚ az északi ablak alatt (a növények a párkány alatt maradnak) */
            {
                double cx = xc + 1.0, cz = Z0 + .6, TL = 2.3, TD = .5, TH = .42;
                var wd = std(new THREE.MatParams { color = "#6b4b2d", roughness = .9 }); var wt = std(new THREE.MatParams { color = "#2f7f8c", roughness = .1, metalness = .15, transparent = true, opacity = .92 });
                var P = new Dictionary<string, List<(THREE.BufferGeometry, THREE.Matrix4)>>();
                Action<string, THREE.BufferGeometry, double, double, double, double, double, double, double, double, double> put = (k, g, x, y, z, ry, rx, rz, sx, sy, sz) =>
                {
                    if (!P.ContainsKey(k)) P[k] = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                    P[k].Add((g, M4(x, y, z, ry, rx, rz, sx, sy, sz)));
                };
                put("wd", new THREE.BoxGeometry(TL, TH, .05), cx, F + TH / 2, cz - TD / 2 + .025, 0, 0, 0, 1, 1, 1); put("wd", new THREE.BoxGeometry(TL, TH, .05), cx, F + TH / 2, cz + TD / 2 - .025, 0, 0, 0, 1, 1, 1);
                put("wd", new THREE.BoxGeometry(.05, TH, TD), cx - TL / 2 + .025, F + TH / 2, cz, 0, 0, 0, 1, 1, 1); put("wd", new THREE.BoxGeometry(.05, TH, TD), cx + TL / 2 - .025, F + TH / 2, cz, 0, 0, 0, 1, 1, 1); put("wd", new THREE.BoxGeometry(TL, .04, TD), cx, F + .02, cz, 0, 0, 0, 1, 1, 1);
                put("wd", new THREE.BoxGeometry(TL + .05, .03, .07), cx, F + TH, cz - TD / 2 + .02, 0, 0, 0, 1, 1, 1); put("wd", new THREE.BoxGeometry(TL + .05, .03, .07), cx, F + TH, cz + TD / 2 - .02, 0, 0, 0, 1, 1, 1);
                new List<double> { -.8, 0, .8 }.forEach((dx) => { put("wd", new THREE.BoxGeometry(.05, TH + .02, TD + .03), cx + dx * 1.2, F + TH / 2, cz, 0, 0, 0, 1, 1, 1); });
                double yw = F + TH - .07;
                /* levelek a víz színén */
                for (int k = 0; k < 11; k++) { double r = .075 + rand() * .07, x = cx + (rand() - .5) * (TL - .45), z = cz + (rand() - .5) * (TD - .22); put(k % 3 != 0 ? "pad" : "pad2", new THREE.CircleGeometry(r, 16, .35, TAU - .35).rotateX(-HALF), x, yw + .004 + rand() * .004, z, rand() * TAU, 0, 0, 1, 1, 1); }
                /* három fehér tavirózsa és egy sárga vízitök-virág */
                new List<double[]> { new[] { -.55, .02 }, new[] { .1, -.05 }, new[] { .7, .04 } }.forEach((p) =>
                {
                    double dx = p[0], dz = p[1]; double fx = cx + dx, fz = cz + dz;
                    for (int i = 0; i < 10; i++) { double a = i / 10.0 * TAU; put("pet", new THREE.SphereGeometry(.03, 6, 4), fx + JsMath.cos(a) * .04, yw + .035, fz + JsMath.sin(a) * .04, HALF - a, -.55, 0, .5, .22, 1.6); }
                    for (int i = 0; i < 6; i++) { double a = i / 6.0 * TAU + .3; put("pet", new THREE.SphereGeometry(.026, 6, 4), fx + JsMath.cos(a) * .018, yw + .05, fz + JsMath.sin(a) * .018, HALF - a, -.95, 0, .45, .2, 1.4); }
                    put("ctr", new THREE.SphereGeometry(.016, 8, 6), fx, yw + .045, fz, 0, 0, 0, 1, 1, 1);
                });
                put("yel", new THREE.SphereGeometry(.032, 8, 6), cx - .15, yw + .035, cz + .1, 0, 0, 0, 1, .85, 1); put("yel", new THREE.SphereGeometry(.022, 8, 6), cx + .45, yw + .028, cz - .12, 0, 0, 0, 1, .85, 1);
                /* sárga nőszirom a bal végén: szálkás levelek, két virág (a párkány magasságáig sem nőnek fel) */
                for (int i = 0; i < 9; i++) { double dx = (rand() - .5) * .22, rz = (rand() - .5) * .55; put("leaf", new THREE.BoxGeometry(.018, .42, .004), cx - .95 + dx, F + TH + .18, cz + (rand() - .5) * .2, rand() * .9, 0, rz, 1, 1, 1); }
                new List<double[]> { new[] { -.99, .03, .34 }, new[] { -.87, -.06, .3 } }.forEach((p) =>
                {
                    double dx = p[0], dz = p[1], hy = p[2]; double fx = cx + dx, fz = cz + dz, fy = F + TH + hy + .1; put("stem", new THREE.CylinderGeometry(.005, .006, hy + .1, 5), fx, F + TH + (hy + .1) / 2, fz, 0, 0, 0, 1, 1, 1);
                    for (int i = 0; i < 3; i++) { double a = i / 3.0 * TAU; put("iris", new THREE.SphereGeometry(.028, 6, 5), fx + JsMath.cos(a) * .035, fy, fz + JsMath.sin(a) * .035, HALF - a, -.5, 0, .5, .3, 1.5); }
                    put("iris", new THREE.SphereGeometry(.018, 6, 4), fx, fy + .02, fz, 0, 0, 0, 1, 1, 1);
                });
                var MT = new Dictionary<string, THREE.Material>
                {
                    ["wd"] = wd,
                    ["pad"] = std(new THREE.MatParams { color = "#2f7d37", roughness = .6, side = THREE.DoubleSide }),
                    ["pad2"] = std(new THREE.MatParams { color = "#3f9442", roughness = .6, side = THREE.DoubleSide }),
                    ["pet"] = std(new THREE.MatParams { color = "#fbfbf6", roughness = .5 }),
                    ["ctr"] = std(new THREE.MatParams { color = "#f0c030", roughness = .5 }),
                    ["yel"] = std(new THREE.MatParams { color = "#f2c91c", roughness = .5 }),
                    ["leaf"] = std(new THREE.MatParams { color = "#3b8a3a", roughness = .7, side = THREE.DoubleSide }),
                    ["stem"] = std(new THREE.MatParams { color = "#3b8a3a", roughness = .7 }),
                    ["iris"] = std(new THREE.MatParams { color = "#e8c317", roughness = .55 })
                };
                new List<string>(P.Keys).forEach((k) => mesh(mergeGeoms(P[k]), MT[k], G));
                var w = mesh(new THREE.PlaneGeometry(TL - .12, TD - .12).rotateX(-HALF), wt, G); w.position.set(cx, yw, cz);
            }

            /* ---------- FÜGGŐ PILLANGÓK ÉS SZITAKÖTŐK a tetőről (lassan forognak, a szárnyuk libben) */
            {
                Func<double, double> ceilY = (z) => F + 3.0 + 1.5 * (1 - JsMath.abs(z - zc) / 3.35) - .13;
                Func<string, THREE.Texture> wingTex = (kind) => canvasTex(96, 96, (g, w0, h0) =>
                {
                    var PC = new Dictionary<string, string[]>
                    {
                        ["sw"] = new[] { "#f6d93a", "#1b140a", "#4a78c8", "#e0572a" },
                        ["bl"] = new[] { "#74aef0", "#233352", "#ffffff", "#c9e2ff" },
                        ["ad"] = new[] { "#241912", "#0e0a07", "#e63a1c", "#ffffff" },
                        ["or"] = new[] { "#ec7a2b", "#2b1a0e", "#1b110a", "#ffd9a0" }
                    }.get(kind);
                    Action fore = () => { g.beginPath(); g.moveTo(2, 46); g.bezierCurveTo(8, 8, 66, -2, 94, 18); g.bezierCurveTo(92, 38, 52, 50, 2, 50); g.closePath(); };
                    Action hind = () => { g.beginPath(); g.moveTo(2, 50); g.bezierCurveTo(44, 48, 92, 56, 80, 78); g.bezierCurveTo(70, 92, 24, 90, 2, 58); g.closePath(); };
                    g.lineJoin = "round"; new List<Action> { fore, hind }.forEach((sh) => { sh(); g.fillStyle = PC[0]; g.fill(); });
                    if (kind == "ad")
                    {
                        g.save(); fore(); g.clip(); g.fillStyle = PC[2]; g.save(); g.translate(46, 25); g.rotate(.55); g.fillRect(-7, -40, 14, 80); g.restore(); g.fillStyle = PC[3];
                        new List<double[]> { new double[] { 78, 16 }, new double[] { 84, 24 }, new double[] { 72, 12 } }.forEach((p) => { g.beginPath(); g.arc(p[0], p[1], 3, 0, TAU); g.fill(); });
                        g.restore(); g.save(); hind(); g.clip(); g.fillStyle = PC[2]; g.fillRect(0, 74, 96, 10); g.restore();
                    }
                    else if (kind == "sw")
                    {
                        g.fillStyle = PC[1]; for (int i = 0; i < 6; i++) { g.save(); g.translate(2, 48); g.rotate(-.9 + i * .3); g.fillRect(0, -1.3, 70 + (i % 2) * 14, 2.6); g.restore(); }
                        g.fillStyle = PC[2]; for (int i = 0; i < 5; i++) { g.beginPath(); g.arc(18 + i * 13, 74 - JsMath.sin(i / 4.0 * 3) * 3 + (i == 4 ? 0 : 6), 3.6, 0, TAU); g.fill(); }
                        g.fillStyle = PC[3]; g.beginPath(); g.arc(72, 72, 5, 0, TAU); g.fill(); g.fillStyle = PC[1]; g.beginPath(); g.moveTo(74, 82); g.lineTo(84, 95); g.lineTo(66, 88); g.closePath(); g.fill();
                    }
                    else if (kind == "bl")
                    {
                        g.fillStyle = PC[2]; for (int i = 0; i < 7; i++) { g.beginPath(); g.arc(14 + i * 11, 12 + JsMath.abs(i - 3) * 2.4, 2.1, 0, TAU); g.fill(); }
                        for (int i = 0; i < 5; i++) { g.beginPath(); g.arc(20 + i * 13, 78 + (i % 2) * 2, 2.1, 0, TAU); g.fill(); } g.fillStyle = PC[3]; g.fillRect(8, 44, 70, 3);
                    }
                    else
                    {
                        g.fillStyle = PC[2]; new List<double[]> { new double[] { 44, 22 }, new double[] { 62, 30 }, new double[] { 30, 34 }, new double[] { 52, 66 }, new double[] { 36, 70 } }.forEach((p) => { g.beginPath(); g.arc(p[0], p[1], 5.5, 0, TAU); g.fill(); });
                        g.fillStyle = PC[3]; for (int i = 0; i < 6; i++) { g.beginPath(); g.arc(24 + i * 11, 14 + JsMath.abs(i - 2.5) * 2.6, 2.4, 0, TAU); g.fill(); }
                    }
                    g.strokeStyle = PC[1]; g.lineWidth = kind == "sw" ? 5 : 3.6; new List<Action> { fore, hind }.forEach((sh) => { sh(); g.stroke(); });
                });
                var wm = new Dictionary<string, THREE.Material>();
                Func<string, THREE.Material> wMat = (k) => wm.get(k) ?? (wm[k] = basic(new THREE.MatParams { map = wingTex(k), transparent = true, alphaTest = .25, side = THREE.DoubleSide }));
                var bodyM = std(new THREE.MatParams { color = "#2a1a10", roughness = .8 }); var thrM = basic(new THREE.MatParams { color = "#e9e2cc" }); var mobs = new List<TbMob>();
                Func<THREE.Object3D, double, THREE.Mesh> thread = (g, len) => mesh(new THREE.CylinderGeometry(.0032, .0032, len, 4).translate(0, len / 2, 0), thrM, g);
                var BF = new List<object[]> { new object[] { 5.7, -1.2, .9, "sw" }, new object[] { 7.5, .9, 1.35, "bl" }, new object[] { 9.3, -.8, .8, "ad" }, new object[] { 10.5, 1.0, 1.2, "or" }, new object[] { 6.5, 1.35, 1.5, "sw" }, new object[] { 8.6, .2, 1.05, "bl" }, new object[] { 5.5, .1, 1.15, "or" }, new object[] { 10.2, -1.3, 1.45, "sw" } };
                BF.forEach((p, i) =>
                {
                    double x = (double)p[0], dz = (double)p[1], len = (double)p[2]; string k = (string)p[3];
                    double z = zc + dz; var g = new THREE.Group(); g.position.set(x, ceilY(z) - len, z); g.userData["noMerge"] = true; G.add(g); thread(g, len);
                    mesh(new THREE.CylinderGeometry(.006, .004, .1, 6).rotateX(HALF), bodyM, g);
                    var L = mesh(new THREE.PlaneGeometry(.13, .15).rotateX(-HALF).translate(.065, 0, 0), wMat(k), g); var R = mesh(new THREE.PlaneGeometry(.13, .15).rotateX(-HALF).translate(.065, 0, 0), wMat(k), g); R.scale.x = -1;
                    mobs.push(new TbMob { g = g, ws = new List<(THREE.Object3D, double)> { (L, 1), (R, -1) }, ph = i * 1.7, y0 = g.position.y, bf = 1 });
                });
                var dB = std(new THREE.MatParams { color = "#c8431c", roughness = .5 }); var dH = std(new THREE.MatParams { color = "#2f7d8a", roughness = .3 }); var dW = basic(new THREE.MatParams { color = "#dfeaf0", transparent = true, opacity = .5, side = THREE.DoubleSide, depthWrite = false });
                new List<double[]> { new[] { 6.9, -.2, 1.15 }, new[] { 9.9, -1.1, 1.4 }, new[] { 8.1, 1.2, 1.75 }, new[] { 7.3, -1.35, 1.6 } }.forEach((p, i) =>
                {
                    double x = p[0], dz = p[1], len = p[2];
                    double z = zc + dz; var g = new THREE.Group(); g.position.set(x, ceilY(z) - len, z); g.userData["noMerge"] = true; G.add(g); thread(g, len);
                    mesh(new THREE.CylinderGeometry(.007, .0035, .27, 6).rotateX(HALF).translate(0, 0, -.12), dB, g); mesh(new THREE.SphereGeometry(.019, 8, 6).translate(0, 0, .03), dB, g); mesh(new THREE.SphereGeometry(.017, 8, 6).translate(0, 0, .058), dH, g);
                    var ws = new List<(THREE.Object3D, double)>();
                    new List<double[]> { new[] { .045, 1.0 }, new[] { .018, 1.0 } }.forEach((q) => new List<double> { 1, -1 }.forEach((sg) => { var w = mesh(new THREE.PlaneGeometry(.12, .028).rotateX(-HALF).translate(.06, 0, 0), dW, g); w.position.z = q[0]; w.scale.x = sg; ws.push((w, sg)); }));
                    mobs.push(new TbMob { g = g, ws = ws, ph = i * 2.3 + .7, y0 = g.position.y, bf = 0 });
                });
                HZ.anim.push((Action<double>)((t) =>
                {
                    if (h.innerG == null || !h.innerG.visible) return;
                    mobs.forEach((m) =>
                    {
                        m.g.rotation.y = t * .22 + m.ph; m.g.position.y = m.y0 + JsMath.sin(t * .8 + m.ph) * .03;
                        double a = Js.truthy(m.bf) ? .3 + .62 * JsMath.sin(t * 7 + m.ph) : .1 * JsMath.sin(t * 28 + m.ph); m.ws.forEach((ws) => { ws.w.rotation.z = ws.sg * a; });
                    });
                }));
            }
        }

        static void Load_05qb() { }
    }
}
