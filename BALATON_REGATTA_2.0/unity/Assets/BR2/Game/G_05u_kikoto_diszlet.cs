// FILE: Assets/BR2/Game/G_05u_kikoto_diszlet.cs
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/U. A KIKÖTŐ HANGULATA (2026. nov. 15. este – „szép, részletgazdag, világszínvonalú megjelenés”)
           • horgony-emlékmű a tér és a sétány között (kőtalapzat, öntöttvas horgony lánccal, körben virágágyás, réztábla);
           • fényfüzér a móló két oldalán a kaputól a versenyirodáig (lámpáról lámpára belógó vezeték, meleg fényű izzók);
           • öntöttvas sétányi lámpák a sétány szárazföldi oldalán (a házak ösvényeit kikerülve);
           • virágládák minden oktatóház bejárata mellett.
           Minden elem példányosítva / összeolvasztva (kevés rajzolási hívás – Quest 2). */
        public static void hbPolish(THREE.Object3D env)
        {
            var G = new THREE.Group(); G.name = "hangulat"; env.add(G);
            var iron = std(new THREE.MatParams { color = "#1f252c", roughness = .45, metalness = .6 }); var stone = std(new THREE.MatParams { color = "#b9b2a4", roughness = .92 }); var brass = std(new THREE.MatParams { color = "#b8893a", metalness = .85, roughness = .32 });
            /* ---------- HORGONY-EMLÉKMŰ ---------- */
            {
                var A = new THREE.Group(); double x = -3.0, z = landPromZ(-3.0) + 3.4, y = landWalkY(x, z) - .04;   /* a sétány mögött, a füvön (nem a sétányon) */ A.position.set(x, y, z); A.rotation.y = .35; G.add(A);
                mesh(new THREE.CylinderGeometry(1.55, 1.7, .32, 32).translate(0, .16, 0), stone, A); mesh(new THREE.CylinderGeometry(1.2, 1.25, .1, 32).translate(0, .37, 0), std(new THREE.MatParams { color = "#5f8a3a", roughness = 1 }), A);
                mesh(new THREE.BoxGeometry(.7, .9, .7).translate(0, .77, 0), stone, A); mesh(new THREE.BoxGeometry(.8, .08, .8).translate(0, 1.26, 0), stone, A);
                /* öntöttvas admiralitási horgony: szár, kereszt-rúd (tuskó), két kar körívben, csúcsos lapátokkal, gyűrű lánccal */
                var H = new THREE.Group(); H.position.y = 1.3; A.add(H); var am = std(new THREE.MatParams { color = "#2b2f33", roughness = .55, metalness = .55 });
                mesh(new THREE.CylinderGeometry(.07, .09, 2.3, 14).translate(0, 1.15, 0), am, H);
                {
                    var st = mesh(new THREE.CylinderGeometry(.05, .05, 1.5, 12), std(new THREE.MatParams { color = "#5b3f26", roughness = .8 }), H); st.rotation.x = JsMath.PI / 2; st.position.y = 1.95;
                    foreach (var s in new[] { -1.0, 1.0 }) mesh(new THREE.SphereGeometry(.07, 10, 8).translate(0, 1.95, s * .76), am, H);
                }
                var arm = new THREE.TorusGeometry(.85, .07, 10, 28, JsMath.PI * .78); arm.rotateZ(JsMath.PI + JsMath.PI * .11); arm.translate(0, .82, 0); mesh(arm, am, H);
                foreach (var s in new[] { -1.0, 1.0 }) { var flk = new THREE.ConeGeometry(.2, .42, 4); flk.rotateZ(s * .9); flk.translate(s * .78, .55, 0); mesh(flk, am, H); } // JS: fl (névütközés miatt flk)
                mesh(new THREE.TorusGeometry(.17, .04, 10, 24).translate(0, 2.42, 0), am, H);
                /* lánc a gyűrűtől a talapzatig */
                for (int k = 0; k < 12; k++) { double t = k / 11.0; var lk = mesh(new THREE.TorusGeometry(.055, .016, 6, 12), am, H); lk.position.set(.15 + JsMath.sin(t * 2.6) * .55, 2.3 - t * 2.2, .1 + t * .25); lk.rotation.set(k % 2 != 0 ? JsMath.PI / 2 : 0, .4, t); }
                /* réztábla */
                var pt = canvasTex(512, 256, (g, w, h) => { g.fillStyle = "#c79a45"; g.fillRect(0, 0, w, h); g.strokeStyle = "#6e4f1c"; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = "#3d2a0c"; g.textAlign = "center"; g.font = $"900 52px {UIF}"; g.fillText("ZAMÁRDI KIKÖTŐ", w / 2, 92); g.font = $"600 30px {UIF}"; g.fillText("a balatoni vitorlázók emlékére", w / 2, 150); g.fillText("Balaton Sailing VR", w / 2, 200); });
                var pl = mesh(new THREE.PlaneGeometry(.6, .3), std(new THREE.MatParams { map = pt, metalness = .6, roughness = .35 }), A); pl.position.set(0, .82, .356);
                /* virágok a gyűrűs ágyásban */
                var fl = new List<THREE.Matrix4>(); var fc = new List<string>(); var C = new List<string> { "#e63946", "#ffb703", "#f1faee", "#c77dff", "#ff70a6", "#ff9f1c" }; var m4 = new THREE.Matrix4(); var cc = new THREE.Color();
                for (int k = 0; k < 120; k++) { double a = rand() * TAU, r = .55 + rand() * .62; m4.makeTranslation(JsMath.cos(a) * r, .45 + rand() * .1, JsMath.sin(a) * r); fl.push(m4.clone()); fc.push(C[k % C.Count]); }
                var fi = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.055, 0), std(new THREE.MatParams { roughness = .7 }), fl.Count); fl.forEach((m, i) => { fi.setMatrixAt(i, m); fi.setColorAt(i, cc.set(fc[i])); }); A.add(fi); W.disposables.push(fi.geometry);
                (HB.solids ?? (HB.solids = new List<JsObj>())).push(new JsObj { ["x0"] = x - 1.5, ["x1"] = x + 1.5, ["z0"] = z - 1.5, ["z1"] = z + 1.5 });
            }
            /* ---------- FÉNYFÜZÉR a móló két oldalán: a kaputól lámpáról lámpára a versenyirodáig ---------- */
            {
                var bulbs = new List<THREE.Matrix4>(); var wires = new List<(THREE.BufferGeometry g, THREE.Matrix4 m)>(); var m4 = new THREE.Matrix4();
                foreach (var x in new[] { -1.35, 1.35 })
                {
                    var posts = new List<double[]> { new[] { x * 1.3, 3.55, 1.5 }, new[] { x, 3.25, -4 }, new[] { x, 3.25, -16 }, new[] { x, 3.25, -28 }, new[] { x, 3.25, -40 }, new[] { x * 2.93, F_STN() + 2.65, -47.3 } };
                    for (int i = 0; i < posts.Count - 1; i++)
                    {
                        double ax = posts[i][0], ay = posts[i][1], az = posts[i][2], bx = posts[i + 1][0], by = posts[i + 1][1], bz = posts[i + 1][2];
                        double L = JsMath.hypot(bx - ax, bz - az), sag = JsMath.min(.9, L * .055); int n = (int)JsMath.max(3, JsMath.round(L / .9));
                        THREE.Vector3 prev = null;
                        for (int k = 0; k <= n; k++)
                        {
                            double t = (double)k / n; var p = new THREE.Vector3(ax + (bx - ax) * t, ay + (by - ay) * t - JsMath.sin(t * JsMath.PI) * sag, az + (bz - az) * t);
                            if (prev != null) { wires.Add(rodGeom(prev, p, .007)); } if (k > 0 && k < n) { m4.makeTranslation(p.x, p.y - .07, p.z); bulbs.push(m4.clone()); } prev = p;
                        }
                    }
                }
                if (wires.Count > 0) mesh(mergeGeoms(wires), iron, G);
                var bm = std(new THREE.MatParams { color = "#fff3d0", emissive = "#ffcf70", emissiveIntensity = 1.1, roughness = .3 }); var bi = new THREE.InstancedMesh(new THREE.SphereGeometry(.045, 10, 8), bm, bulbs.Count); bulbs.forEach((m, i) => bi.setMatrixAt(i, m)); bi.frustumCulled = false; G.add(bi); W.disposables.push(bi.geometry); HB.bulbs = bm;
            }
            /* ---------- SÉTÁNYI LÁMPÁK (öntöttvas oszlop, négyszögletes lámpaház üveggel, kettős konzol) ---------- */
            {
                var paths = HOUSES.filter((h) => h.dr != null).map((h) => h.dr.wall == "n" ? h.dr.c : (h.box.x0 + h.box.x1) / 2); var spots = new List<double>();
                /* 2026-11-15 este: egy lámpa a Természetvédelmi ház belsejébe került (a sétány ott a házakig ér) – a házak alaprajzán (+0,7 m) nem állhat lámpa */
                Func<double, double, bool> inHouse = (hx, hz) => HOUSES.some((h) => hx > h.box.x0 - .7 && hx < h.box.x1 + .7 && hz > h.box.z0 - .7 && hz < h.box.z1 + .7);
                for (double x = -36; x <= 36; x += .5) { if (JsMath.abs(x) < 4.8 || paths.some((px) => JsMath.abs(px - x) < 1.9) || (spots.Count > 0 && x - spots[spots.Count - 1] < 7.5) || inHouse(x, landPromZ(x) + 1.65)) continue; spots.push(x); }
                var parts = new List<(THREE.BufferGeometry g, THREE.Matrix4 m)>(); var heads = new List<THREE.Matrix4>();
                spots.forEach((x) =>
                {
                    double z = landPromZ(x) + 1.65, y = landWalkY(x, z) - .05;
                    parts.push(((THREE.BufferGeometry)new THREE.CylinderGeometry(.16, .2, .45, 12), M4(x, y + .22, z)), ((THREE.BufferGeometry)new THREE.CylinderGeometry(.05, .07, 3.0, 10), M4(x, y + 1.9, z)), ((THREE.BufferGeometry)new THREE.SphereGeometry(.08, 10, 8), M4(x, y + 3.42, z)));
                    { var c = new THREE.TorusGeometry(.32, .025, 6, 16, JsMath.PI); parts.push(((THREE.BufferGeometry)c, M4(x, y + 3.25, z, 0, 0, 0))); }
                    foreach (var s in new[] { -1.0, 1.0 }) { parts.push(((THREE.BufferGeometry)new THREE.CylinderGeometry(.11, .07, .1, 4), M4(x + s * .32, y + 3.2, z, JsMath.PI / 4)), ((THREE.BufferGeometry)new THREE.ConeGeometry(.15, .16, 4), M4(x + s * .32, y + 3.62, z, JsMath.PI / 4))); heads.push(M4(x + s * .32, y + 3.4, z)); }
                });
                if (parts.Count > 0) mesh(mergeGeoms(parts), iron, G);
                var gm = std(new THREE.MatParams { color = "#fff4d8", emissive = "#ffd27a", emissiveIntensity = .9, roughness = .2, transparent = true, opacity = .92 }); var gi = new THREE.InstancedMesh(new THREE.BoxGeometry(.17, .3, .17), gm, JsMath.max(1, heads.Count)); heads.forEach((m, i) => gi.setMatrixAt(i, m)); gi.count = heads.Count; G.add(gi); W.disposables.push(gi.geometry);
                spots.forEach((x) => { double z = landPromZ(x) + 1.65; (HB.solids ?? (HB.solids = new List<JsObj>())).push(new JsObj { ["x0"] = x - .2, ["x1"] = x + .2, ["z0"] = z - .2, ["z1"] = z + .2 }); });
            }
            /* ---------- VIRÁGLÁDÁK az oktatóházak bejárata mellett ---------- */
            {
                var box = new List<(THREE.BufferGeometry g, THREE.Matrix4 m)>(); var fl = new List<THREE.Matrix4>(); var fc = new List<string>(); var C = new List<string> { "#e63946", "#ffb703", "#f1faee", "#c77dff", "#ff70a6", "#4cc9f0" }; var cc = new THREE.Color();
                HOUSES.forEach((h, hi) =>
                {
                    var d = h.dr; if (d == null || d.wall != "n" || h.kind == "light") return; var B = h.box; double z = B.z0 - (h.kind == "csarda" ? 2.0 : .55);
                    foreach (var s in new[] { -1.0, 1.0 })
                    {
                        double x = d.c + s * (d.w / 2 + .55), y = landWalkY(x, z) - .02; box.push(((THREE.BufferGeometry)new THREE.BoxGeometry(.85, .38, .36), M4(x, y + .19, z)));
                        for (int k = 0; k < 16; k++) { fl.push(M4(x + (rand() - .5) * .72, y + .42 + rand() * .12, z + (rand() - .5) * .24)); fc.push(C[(k + hi) % C.Count]); }
                    }
                });
                if (box.Count > 0) mesh(mergeGeoms(box), std(new THREE.MatParams { color = "#6b4a2a", roughness = .85 }), G);
                var fi = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.06, 0), std(new THREE.MatParams { roughness = .7 }), JsMath.max(1, fl.Count)); fl.forEach((m, i) => { fi.setMatrixAt(i, m); fi.setColorAt(i, cc.set(fc[i])); }); fi.count = fl.Count; G.add(fi); W.disposables.push(fi.geometry);
                var leaf = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.09, 0), std(new THREE.MatParams { color = "#3f7a2a", roughness = .9 }), JsMath.max(1, fl.Count >> 1)); for (int i = 0; i < fl.Count >> 1; i++) { var m = fl[i * 2].clone(); m.elements[13] -= .06; leaf.setMatrixAt(i, m); } G.add(leaf); W.disposables.push(leaf.geometry);
            }
        }

        public static double F_STN() { return (STN != null && Js.truthy(STN.F)) ? STN.F : .66; }

        /// A fájlnak nincs legfelső szintű végrehajtható utasítása.
        static void Load_05u() { }
    }
}
