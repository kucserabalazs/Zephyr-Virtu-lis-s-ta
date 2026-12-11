// FILE: Assets/BR2/Game/G_05q_hazak_2.cs
// BALATON REGATTA 2.0 – 05q-hazak.js, 2/2 (eredeti sorok: 308–366).
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* ---------------------------------------------------------------- SZÍNES ÖSVÉNYCSÍKOK a móló tövétől minden házig (C-jelölés), egy hálóban */
        static void housePaths(THREE.Object3D env)
        {
            var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
            var dash = canvasTex(64, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#fff"; uiRR(g, 6, 10, w - 12, h * .62, 10); g.fill(); });
            double startX = 0, startZ = 4.2;
            Action<List<double[]>, string, double> ribbon = (pts, col, off) =>
            {
                var P = new List<double>(); var U = new List<double>(); var C = new List<double>(); var ii = new List<int>(); double acc = 0; var cc = new THREE.Color(col);
                var dense = new List<double[]>();
                for (int i = 0; i < pts.Count - 1; i++)
                {
                    double ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1], L = JsMath.hypot(bx - ax, bz - az);
                    int n = (int)JsMath.max(1, JsMath.ceil(L / .8));
                    for (int k = 0; k < n; k++) dense.Add(new double[] { ax + (bx - ax) * k / n, az + (bz - az) * k / n });
                }
                dense.Add(pts[pts.Count - 1]);
                for (int i = 0; i < dense.Count; i++)
                {
                    double x = dense[i][0], z = dense[i][1];
                    var nx2 = dense[Math.Min(i + 1, dense.Count - 1)]; var pv = dense[Math.Max(i - 1, 0)];
                    double dx = nx2[0] - pv[0], dz = nx2[1] - pv[1], L = or_(JsMath.hypot(dx, dz), 1.0), nx = -dz / L, nz = dx / L;
                    if (i != 0) acc += JsMath.hypot(x - dense[i - 1][0], z - dense[i - 1][1]);
                    foreach (var s in new double[] { -1, 1 })
                    {
                        double px = x + nx * (off + s * .07), pz = z + nz * (off + s * .07);
                        P.Add(px); P.Add(landWalkY(px, pz) + .012); P.Add(pz);
                        U.Add(s > 0 ? 1 : 0); U.Add(acc / 1.1);
                        C.Add(cc.r); C.Add(cc.g); C.Add(cc.b);
                    }
                    if (i != 0) { int a = (i - 1) * 2; ii.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
                }
                var gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); gg.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); gg.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); gg.setIndex(ii); gg.computeVertexNormals(); parts.Add((gg, new THREE.Matrix4()));
            };
            var west = HOUSES.filter((h) => h.box.x1 < 0).sort((a, b) => b.box.x0 - a.box.x0);
            for (int i = 0; i < west.Count; i++)
            {
                var h = west[i];
                double off = -.5 + i * .2; var B = h.box; double dx = h.kind == "csarda" ? xMid(B) : h.id == "ter" ? B.x0 + 1.6 : xMid(B) - .9, pz = landPromZ(dx), dz = h.kind == "csarda" ? B.z0 - 1.9 : B.z0 - 1.6;
                ribbon(new List<double[]> { new[] { startX - .3, startZ }, new[] { startX - .6, landPromZ(0) - .2 }, new[] { dx + 1.2, pz - .2 }, new[] { dx, pz + .8 }, new[] { dx, dz } }, h.col, off);
            }
            /* 2026-11-15 este: a keleti szárny (Természetvédelmi ház, Magyar Ízek Háza) ösvényei – a tértől a sétányon kelet felé, majd fel a házhoz */
            var east = HOUSES.filter((h) => h.box.x0 > 0 && !new List<string> { "isk", "els", "vil" }.includes(h.id)).sort((a, b) => a.box.x0 - b.box.x0);
            for (int i = 0; i < east.Count; i++)
            {
                var h = east[i];
                double off = .5 + i * .2; var B = h.box; double dx = h.kind == "csarda" ? xMid(B) : h.id == "ter" ? B.x0 + 1.6 : xMid(B) - .9, pz = landPromZ(dx), dz = h.kind == "csarda" ? B.z0 - 1.9 : B.z0 - 1.6;
                ribbon(new List<double[]> { new[] { startX + .3, startZ }, new[] { startX + .7, landPromZ(0) + .2 }, new[] { dx - 1.2, pz + .2 }, new[] { dx, pz + .9 }, new[] { dx, dz } }, h.col, off);
            }
            var isk = HZ.byId.get("isk"); var els = HZ.byId.get("els"); var vil = HZ.byId.get("vil");
            ribbon(new List<double[]> { new[] { 1.7, 4.3 }, new[] { 2.6, 3.6 }, new[] { 2.9, 2.2 } }, isk.col, 0);
            ribbon(new List<double[]> { new[] { 1.7, 4.5 }, new[] { els.dr != null ? els.dr.c : 14.5, 4.46 }, new[] { els.dr != null ? els.dr.c : 14.5, 4.28 } }, els.col, 0);
            ribbon(new List<double[]> { new[] { startX + .4, startZ + .2 }, new[] { 3, landPromZ(3) - .4 }, new[] { 22.5, landPromZ(22.5) - .4 }, new[] { 24.6, 3.4 }, new[] { 25.6, -10.0 }, new[] { 26.6, -20.0 }, new[] { 27.7, -23.6 } }, vil.col, 0);
            var m = new THREE.Mesh(mergeGeoms(parts), std(new THREE.MatParams { map = dash, vertexColors = true, transparent = true, alphaTest = .4, roughness = .7, depthWrite = true, polygonOffset = true, polygonOffsetFactor = -2 })); m.renderOrder = 1; dash.wrapT = THREE.RepeatWrapping; env.add(m);
        }

        /* ---------------------------------------------------------------- KIKÖTŐTÉRKÉP a móló tövénél (a házak a saját színükkel és zászlójukkal) */
        static void harborMap(THREE.Object3D env)
        {
            var tx = canvasTex(1400, 900, (g, w, hh) =>
            {
                g.fillStyle = "#f6f1e6"; g.fillRect(0, 0, w, hh);
                double KM = 9.36, MX0 = 40 + (860 - 66 * KM) / 2, MX1 = MX0 + 66 * KM, MY0 = 130, MY1 = 130 + 78 * KM;
                Func<double, double> X = (x) => MX0 + (x + 32) * KM; Func<double, double> Z = (z) => MY0 + (z + 54) * KM;   /* 2026-11-15 este: torzítás nélküli lépték, a móló végi versenyirodával együtt */
                g.save(); g.beginPath(); g.rect(MX0, MY0, MX1 - MX0, MY1 - MY0); g.clip(); g.fillStyle = "#7fb8cf"; g.fillRect(MX0, MY0, MX1 - MX0, MY1 - MY0);
                g.fillStyle = "#ecdcb2"; g.beginPath(); g.moveTo(MX0, MY1); for (double x = -32; x <= 34; x += 2) g.lineTo(X(x), Z(landShore(x))); g.lineTo(MX1, MY1); g.fill(); g.fillStyle = "#93c25e"; g.beginPath(); g.moveTo(MX0, MY1); for (double x = -32; x <= 34; x += 2) g.lineTo(X(x), Z(landPromZ(x) + 1.6)); g.lineTo(MX1, MY1); g.fill();
                g.strokeStyle = "#d6cbb3"; g.lineWidth = 12; g.beginPath(); for (double x = -32; x <= 34; x += 2) { if (x == -32) g.moveTo(X(x), Z(landPromZ(x))); else g.lineTo(X(x), Z(landPromZ(x))); } g.stroke();
                g.fillStyle = "#a07a52"; g.fillRect(X(-1.5), Z(-44), X(1.5) - X(-1.5), Z(2) - Z(-44)); g.fillRect(X(-7), Z(-52), X(7) - X(-7), Z(-44) - Z(-52)); g.fillStyle = "#ffffff"; g.fillRect(X(-4.2), Z(-51.7), X(4.2) - X(-4.2), Z(-48.6) - Z(-51.7)); g.fillStyle = "#0b2f5e"; g.font = $"900 24px {UIF}"; g.textAlign = "left"; g.fillText("⛵ RAJT · VERSENYIRODA", X(7.6), Z(-47.2)); g.fillStyle = "#a07a52"; foreach (var z in new double[] { -8, -18, -31 }) { g.fillRect(X(-7), Z(z + 2.4), X(7) - X(-7), 6); } g.fillRect(X(1.5), Z(-2.5), X(17.5) - X(1.5), Z(4.9) - Z(-2.5)); g.fillStyle = "#b9b3a8"; g.fillRect(X(-6.6), Z(1.4), X(1.7) - X(-6.6), Z(6.8) - Z(1.4));
                g.strokeStyle = "#8f897d"; g.lineWidth = 16; g.beginPath(); g.moveTo(X(24.5), Z(4)); g.lineTo(X(25.6), Z(-10)); g.lineTo(X(26.6), Z(-20)); g.lineTo(X(29.5), Z(-24.2)); g.stroke();
                for (int i = 0; i < HOUSES.Count; i++) { var h = HOUSES[i]; var B = h.box; double x0 = X(B.x0), x1 = X(B.x1), z0 = Z(B.z0), z1 = Z(B.z1); g.fillStyle = h.col; uiRR(g, x0, z0, x1 - x0, z1 - z0, 6); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 3; g.stroke(); g.fillStyle = "#fff"; g.font = $"900 30px {UIF}"; g.textAlign = "center"; g.fillText(Js.str(i + 1), (x0 + x1) / 2, (z0 + z1) / 2 + 11); }
                g.fillStyle = "#d61f26"; g.beginPath(); g.arc(X(-1), Z(3.6), 13, 0, TAU); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 4; g.stroke(); g.fillStyle = "#14161b"; g.font = $"900 26px {UIF}"; g.textAlign = "left"; g.fillText("ITT VAGY", X(-1) + 18, Z(3.6) - 14); g.restore();
                g.strokeStyle = "#0b2f5e"; g.lineWidth = 4; g.strokeRect(MX0, MY0, MX1 - MX0, MY1 - MY0);
                /* jelmagyarázat: szám, szín, zászló, név */
                for (int i = 0; i < HOUSES.Count; i++)
                {
                    var h = HOUSES[i]; double y = 150 + i * 88; g.fillStyle = h.col; uiRR(g, 930, y, 430, 76, 14); g.fill(); g.fillStyle = "rgba(255,255,255,.95)"; uiRR(g, 940, y + 10, 56, 56, 28); g.fill(); g.fillStyle = h.col; g.font = $"900 32px {UIF}"; g.textAlign = "center"; g.fillText(Js.str(i + 1), 968, y + 50);
                    g.save(); g.translate(1008, y + 20); icsFlag(g, h.flag, 54, 36); g.restore(); g.fillStyle = "#fff"; g.font = $"800 28px {UIF}"; g.textAlign = "left"; int fs = 28; while (g.measureText(h.name).width > 280 && fs > 16) { fs -= 2; g.font = $"800 {fs}px {UIF}"; } g.fillText(h.name, 1074, y + 36); g.font = $"600 20px {UIF}"; g.fillStyle = "rgba(255,255,255,.88)"; g.fillText(h.sub, 1074, y + 62);
                }
                g.fillStyle = "#0b2f5e"; g.fillRect(0, 0, w, 110); g.fillStyle = "#ffd166"; g.font = $"900 60px {UIF}"; g.textAlign = "center"; g.fillText("ZAMÁRDI KIKÖTŐ · OKTATÓHÁZAK", w / 2.0, 76); g.fillStyle = "#14161b"; g.font = $"700 22px {UIF}"; g.textAlign = "left"; g.fillText("A színes csíkok a mólótól a házakig vezetnek.", 930, 880); g.strokeStyle = "#0b2f5e"; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, hh - 12);
            });
            var G = new THREE.Group(); G.position.set(-2.4, landWalkY(-2.4, 5.6) - .04, 5.6); G.rotation.y = JsMath.PI * .92; env.add(G); var wood = std(new THREE.MatParams { color = "#5d4630", roughness = .9 });
            foreach (var dx in new double[] { -1.1, 1.1 }) mesh(new THREE.BoxGeometry(.1, 2.1, .1).translate(dx, 1.05, 0), wood, G);
            mesh(new THREE.BoxGeometry(2.4, 1.6, .06).translate(0, 1.55, -.02), wood, G); mesh(new THREE.PlaneGeometry(2.24, 1.44).translate(0, 1.55, .015), basic(new THREE.MatParams { map = tx }), G); var rf = mesh(new THREE.BoxGeometry(2.6, .06, .4), wood, G); rf.position.set(0, 2.42, .05); rf.rotation.x = .2;
        }

        /* ---------------------------------------------------------------- mozgás képkockánként: zászlók, a világítótorony fénye, a torony viharjelzője */
        /* 2026-11-15 19:24 (tulajdonos a szemüvegből: „nagyon akadozik … folyamatosan fagy”): a házak BELSEJE (bútor, tábla, plakátok, műszerek, mobil) csak akkor
           rajzolódik, ha bent vagy, vagy 6,5 m-nél közelebb a házhoz – kintről a falak és a tető úgyis takarják, a Quest mégis végigrajzolta mind a nyolcat.
           A belső tárgyakat a helyük alapján választjuk szét (a falakon belül, a födém alatt), és a ház saját csoportjában olvadnak össze (msAnchor). */
        static void hzInnerSplit()
        {
            var bb = new THREE.Box3(); var inv = new THREE.Matrix4(); var env = HZ.env; if (env == null) return; env.updateMatrixWorld(true); inv.copy(env.matrixWorld).invert();
            HOUSES.forEach((h) =>
            {
                var G = h.G; var B = h.box; if (G == null || B == null || h.innerG != null) return;
                var inner = new THREE.Group(); inner.name = "belso-" + h.id; inner.userData["msAnchor"] = 1.0; inner.userData["msHidable"] = 1.0; G.add(inner); h.innerG = inner; int n = 0;
                Func<THREE.Object3D, bool> inside = (o) => { bb.setFromObject(o); if (bb.isEmpty()) return false; bb.applyMatrix4(inv); return bb.min.x > B.x0 + .08 && bb.max.x < B.x1 - .08 && bb.min.z > B.z0 + .08 && bb.max.z < B.z1 - .08; };
                /* a csoportokon belül is keresünk: egy berendezés-csoport állhat kint és bent is (pl. a torony műszerei) – ilyenkor csak a bent lévő részei kerülnek a belsőbe */
                Action<THREE.Object3D, int> split = null;
                split = (par, depth) =>
                {
                    par.children.slice().forEach((o) =>
                    {
                        if (o == inner || (o.userData != null && (o.userData.truthy("keepOut") || o.userData.truthy("xr") || o.userData.truthy("tp")))) return;
                        if (inside(o)) { inner.attach(o); n++; } else if (depth < 3 && o.children != null && o.children.Count > 0 && !o.isMesh) split(o, depth + 1);
                    });
                };
                split(G, 0); h.innerN = n;
            });
        }

        static void hzInnerTick()
        {
            // JS: typeof locP === "function" – C#-ban mindig létezik
            var p0 = or_(locP(), HB.pos); double px0 = p0 != null ? p0.x : 0, pz0 = p0 != null ? p0.z : 0;
            HOUSES.forEach((h) =>
            {
                if (h.innerG == null) return; var B = h.box; double dx = JsMath.max(B.x0 - px0, 0, px0 - B.x1), dz = JsMath.max(B.z0 - pz0, 0, pz0 - B.z1); double dd = JsMath.hypot(dx, dz); h.innerG.visible = dd < 6.5; if (h.phIds != null && dd < 10) FOTO.need(h.phIds);
            });
        }

        static void houseTick(double dt)
        {
            double t = W.t; try { hzInnerTick(); } catch (Exception) { }
            HZ.flags.forEach((f) =>
            {
                if (f.parent == null) return; var pa = f.geometry.attributes.position; var b0 = f.userData.Get<float[]>("base"); double ph = f.userData.num("ph", 0);
                for (int i = 0; i < pa.count; i++) { double x = b0[i * 3]; pa.array[i * 3 + 2] = (float)(JsMath.sin(x * 5 - t * 5.5 + ph) * .07 * x); pa.array[i * 3 + 1] = (float)(b0[i * 3 + 1] + JsMath.sin(x * 3 - t * 3) * .015 * x); }
                pa.needsUpdate = true;
            });
            bool night = (NGT != null && NGT.on) || Js.truthy(HB.night); HZ.beams.forEach((b) => { b.rotation.y = t * .9; b.visible = night; });
            /* 2026-11-15 (tulajdonos): a viharjelző tornyon „menjen a sárga villogó fény percenként 45” – alaphelyzetben elsőfok, valódi másodfoknál 90/perc */
            double l = (STM != null && STM.lv != null) ? or_(STM.lv.get("keleti"), 0.0) : 0; double per = l == 2 ? 60.0 / 90 : 60.0 / 45; bool on = Js.truthy(per) && (t % per) / per < .34;
            HZ.lamps.forEach((q) => { q.glow.visible = on; q.lamp.material.color.set(on ? "#ffe066" : "#7a6420"); q.lamp.material.emissive.set(on ? "#ffaa00" : "#000000"); });
            try { cloudHouseTick(dt); } catch (Exception) { }
            try { knotHouseTick(dt); } catch (Exception) { }
            HZ.anim.forEach((f) => { try { ((Delegate)(object)f).DynamicInvoke(t); } catch (Exception) { } });
        }

        /// A 2. darab fájlszintű végrehajtható utasításai (ebben a darabban nincs ilyen).
        static void Load_05q_2() { }
    }
}
