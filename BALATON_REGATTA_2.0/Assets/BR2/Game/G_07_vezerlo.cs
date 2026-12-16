// FILE: Assets/BR2/Game/G_07_vezerlo.cs
// BALATON REGATTA 2.0 – 07-vezerlo.js átírása (fények, VR-panel, 2D kezelőfelület, megnyitás/bezárás).
using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine.Scripting;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* ------------------------------------------------------------------ fények */
        public static Lights addLights(THREE.Vector3 sunDir, bool soft)
        {
            var hemi = new THREE.HemisphereLight(0xd6e6f5, 0x4a5a48, soft ? 1.0 : .62);
            var sun = new THREE.DirectionalLight(0xfff0d8, soft ? 1.3 : 1.55); sun.position.copy(sunDir).multiplyScalar(100);
            var amb = new THREE.AmbientLight(0xffffff, soft ? .25 : .06);
            W.root.add(hemi, sun, amb); return new Lights { hemi = hemi, sun = sun, amb = amb };
        }
        /* a nézési irány beállítása (radián; 0 = −z felé) – VR-ben a fej aktuális irányához igazítva */
        public static void faceYaw(double target)
        {
            var rig = T.rig; if (rig == null) return;
            var lc = T.cam.components.get("look-controls");
            if (!T.inVR)
            {
                if (lc != null && lc.truthy("yawObject")) { lc.Get<THREE.Object3D>("yawObject").rotation.y = 0; lc.Get<THREE.Object3D>("pitchObject").rotation.x = 0; }
                rig.object3D.rotation.y = target; return;
            }
            rig.object3D.rotation.y += wrapA(target - T.camYaw());
        }

        /* ------------------------------------------------------------------ VR-PANEL (vászon-textúra; kéz/kontroller sugarával kezelhető) */
        public const double PW = 1100, PH = 760;
        public static WPanel makePanel()
        {
            /* 2026-11-12 01:43 (tulajdonos: a Quest ablaka „bárhonnan nézem, mindig éles… nálad ez nagyon rosszul kidolgozott”): a panel vászna KÉTSZERES felbontású
               (2200×1520), a legerősebb szűréssel – közelről és ferdén nézve is éles marad a szöveg. */
            const double PSS = 2; var cv = document.createElement("canvas"); cv.width = (int)(PW * PSS); cv.height = (int)(PH * PSS);
            var tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = 8; // BR2-TODO: renderer.capabilities.getMaxAnisotropy() nincs a rétegben – a JS hibaági értéke (8)
            W.disposables.push(tex);
            var m = new THREE.Mesh(new THREE.PlaneGeometry(.78, .78 * PH / PW), new THREE.MeshBasicMaterial(new THREE.MatParams { map = tex, transparent = true, depthTest = false, depthWrite = false }));
            W.disposables.push(m.geometry, m.material); m.renderOrder = 995;
            var P = new WPanel { m = m, cv = cv, tex = tex, btns = new List<PBtn>(), hov = -1, uv = null };

            Action<THREE.Intersection, XrSource, string, bool> down = (h, S0, key, bar) =>
            {
                if (S0 == null || S0.o == null) return;
                if (!bar) { if (h == null || h.uv == null) return; double x = h.uv.x * PW, y = (1 - h.uv.y) * PH; if (y > 165 || x > PW - 250) return; }
                /* 2026-11-11 18:54 (tulajdonos: „a csippentés pillanatában eltávolodik tőlem, nem abból az állásból indul, ahol van”): a fogás a kéz PILLANATNYI sugarához
                   képest rögzül (nem a korábbi találati ponthoz), a dőlése megmarad, és a kéz előre-hátra mozgása csak 5 cm holtjáték után, szelídebben (×2) tol rajta. */
                var head = T.headPos();
                double dist0 = S0.d != null ? JsMath.max(.15, P.m.position.clone().sub(S0.o).dot(S0.d)) : h.distance;
                var hp = S0.d != null ? S0.o.clone().addScaledVector(S0.d, dist0) : h.point.clone();
                P.drag = new PDrag { key = key, dist = dist0, off = P.m.position.clone().sub(hp), hd0 = head != null ? S0.o.distanceTo(head) : 0, tilt = P.m.rotation.x, t0 = performance.now(), sc0 = P.m.scale.x };
                T.xr.press[key] = null; try { T.xr.pulse(key, .4, 20); } catch (Exception) { }
            };
            Action<XrSource, string> drag = (S0, key) =>
            {
                var D = P.drag; if (D == null || D.key != key || S0 == null || S0.o == null || S0.d == null) return; var head = T.headPos();
                double dh = head != null ? S0.o.distanceTo(head) - D.hd0 : 0; if (performance.now() - D.t0 < 350) { D.hd0 += dh; dh = 0; }   /* a csippentés első pillanatának kézrándulása nem számít */
                dh = JsMath.abs(dh) < .03 ? 0 : (dh - JsMath.sign(dh) * .03) * 3.2;   /* a kéz előre-hátra mozdulata felnagyítva – egészen közel húzható, messzire tolható (mint a Quest ablakai) */
                double dist = clamp(D.dist + dh, .22, 5); var tgt = S0.o.clone().addScaledVector(S0.d, dist).add(D.off);
                /* távolabb tolva a panel NŐ (a betűk is), közelebb húzva kisebb lesz – így bármilyen távolságban olvasható marad, mint a Quest ablakai */
                { double sc = clamp(D.sc0 * JsMath.pow(dist / JsMath.max(.15, D.dist), .8), .45, 6); P.m.scale.setScalar(P.m.scale.x + (sc - P.m.scale.x) * .5); }
                P.m.position.lerp(tgt, .5); if (head != null) { double dx = P.m.position.x - head.x, dz = P.m.position.z - head.z; P.m.rotation.set(D.tilt, JsMath.atan2(-dx, -dz), 0, "YXZ"); }
            };
            Action up = () =>
            {
                if (P.drag == null) return; P.drag = null; W.panelPos = W.panelPos ?? new JsObj();
                /* a fejhez (és a nézési irányhoz) képest jegyezzük meg – így akkor is jó helyre kerül, ha közben a hajó / a nézőpont elmozdult */
                var head = T.headPos() ?? new THREE.Vector3(0, T.headY(), 0); double yaw = T.camYaw(); var d = P.m.position.clone().sub(head).applyAxisAngle(new THREE.Vector3(0, 1, 0), -yaw);
                W.panelPos[W.kind] = JsObj.of("rel", new List<object> { d.x, d.y, d.z }, "r", wrapA(P.m.rotation.y - yaw), "t", P.m.rotation.x, "s", P.m.scale.x);
                try { localStorage.setItem("zephyr-panelpos2", JSON.stringify(W.panelPos)); } catch (Exception) { }
            };
            m.userData["xr"] = new XrHandler
            {
                hover = (on, h, key) => { P.uv = on && h != null && h.uv != null ? h.uv : null; },
                move = (h, key) => { P.uv = h != null && h.uv != null ? h.uv : null; },
                click = (h, S0, key) => { if (h == null || h.uv == null) return; double x = h.uv.x * PW, y = (1 - h.uv.y) * PH; var b = P.btns.find((q) => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h); if (b != null) { b.fn(); P.draw(); } },
                /* ÁTHELYEZÉS (2026. nov. 9., a tulajdonos kérése: „mindig útban van”): a panel fejlécét megfogva (csippentve) bárhová húzható a térben;
                   a kéz előre-hátra mozdításával közelebb/távolabb tolható; elengedve ott marad, és a helyét világonként megjegyzi. */
                down = (h, S0, key) => down(h, S0, key, false),
                drag = drag,
                up = (S0, key) => up()
            };
            T.xr.extra.add(m);
            /* összecsukott állapot: kis fül, rámutatva/csippentve újra kinyílik */
            {
                var pc = document.createElement("canvas"); pc.width = 420; pc.height = 120; var pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace; W.disposables.push(pt);
                var pm = new THREE.Mesh(new THREE.PlaneGeometry(.21, .06), new THREE.MeshBasicMaterial(new THREE.MatParams { map = pt, transparent = true, depthTest = false, depthWrite = false })); pm.renderOrder = 995; W.disposables.push(pm.geometry, pm.material);
                Action<bool> pd = (hv) =>
                {
                    var g = pc.getContext("2d"); g.clearRect(0, 0, 420, 120); g.beginPath(); g.roundRect(4, 4, 412, 112, 56); g.fillStyle = hv ? "#ffe08a" : "rgba(7,28,58,.9)"; g.fill(); g.lineWidth = 5; g.strokeStyle = "rgba(255,209,102,.9)"; g.stroke();
                    g.fillStyle = hv ? "#0b2f5e" : "#fff"; g.font = "800 50px Inter, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("☰ Panel", 210, 62); pt.needsUpdate = true;
                };
                pd(false); pm.visible = false;
                pm.userData["xr"] = new XrHandler { hover = (on, h, key) => pd(on), click = (h, S0, key) => { W.togglePanel(); pd(false); } };
                P.pill = pm;
            }
            /* 2026-11-12 01:37 – FOGÓSÁV a panel alatt, a Quest saját ablakaihoz hasonlóan (tulajdonos: „mutatom, hogy működik itt a menü, amikor megfogom és elmozdítom a térben –
               le tudnád ugyanígy modellezni a saját oldalunkra?”): kis fehér sáv a panel alatt; rámutatva kifényesedik és megnő; rácsippentve és tartva a panel a kéz sugarát követi
               (ugyanabban a távolságban, mindig feléd fordulva), a kéz előre-hátra mozdítása közelebb/távolabb viszi; elengedve ott marad, és megjegyzi a helyét. */
            {
                double hh = .78 * PH / PW; var bg = new THREE.PlaneGeometry(.2, .016); var bm = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#ffffff", transparent = true, opacity = .6, depthTest = false, depthWrite = false }); var hg = new THREE.PlaneGeometry(.34, .09); var hm = new THREE.MeshBasicMaterial(new THREE.MatParams { visible = false });
                W.disposables.push(bg, bm, hg, hm); var bar = new THREE.Mesh(bg, bm); var hit = new THREE.Mesh(hg, hm); bar.renderOrder = 996; bar.position.set(0, -hh / 2 - .04, .002); hit.position.copy(bar.position); m.add(bar); m.add(hit); P.bar = bar; P.barHit = hit;
                hit.userData["xr"] = new XrHandler { hover = (on, h, key) => { P.barHov = on; }, down = (h, S0, key) => down(h, S0, key, true), drag = (S0, key) => drag(S0, key), up = (S0, key) => up() };
                W.upd.push((dt) =>
                {
                    double t = P.drag != null ? 1 : P.barHov ? .7 : 0; bar.material.opacity += ((.55 + .45 * t) - bar.material.opacity) * JsMath.min(1, dt * 10); double sx = 1 + .35 * t; bar.scale.x += (sx - bar.scale.x) * JsMath.min(1, dt * 10); bar.scale.y = 1 + .5 * t;
                    /* 2026-11-12 01:41 – a tulajdonos bemutatóján (Quest-közvetítés) LÁTTAM: megfogás közben a Quest ablaka ÁTTETSZŐVÉ válik (látszik mögötte a tér), minden irányba
                       követi a kezet, egészen közel húzható és messzire tolható, közben feléd fordul; elengedve újra tömör lesz, és ott marad. Ugyanez itt: */
                    { double o = P.drag != null ? .3 : 1; m.material.opacity += (o - m.material.opacity) * JsMath.min(1, dt * 9); }
                    bar.material.color.set(P.drag != null ? "#e4bb63" : "#ffffff"); if (T.inVR && m.parent != null && !W.panelHidden) T.xr.extra.add(hit); else T.xr.extra.delete(hit);
                });
            }
            P.draw = () =>
            {
                var g = cv.getContext("2d"); g.setTransform(PSS, 0, 0, PSS, 0, 0); P.btns = new List<PBtn>(); g.clearRect(0, 0, PW, PH);
                var bg = g.createLinearGradient(0, 0, 0, PH); bg.addColorStop(0, "rgba(16,42,68,.97)"); bg.addColorStop(1, "rgba(7,24,44,.97)");   /* VR 2.0 „Nautical Glass” */
                g.beginPath(); g.roundRect(5, 5, PW - 10, PH - 10, 40); g.fillStyle = bg; g.fill(); g.lineWidth = 2.5; g.strokeStyle = "rgba(221,232,242,.30)"; g.stroke();
                double rowY = 0;
                /* hosszú szöveg: a betűméret addig csökken, amíg ki nem fér (ne lógjon ki a panelből) */
                Action<double, double, double, string, double> fitFont = (wt, fs, min, t, maxW) => { g.font = $"{Js.str(wt)} {Js.str(fs)}px Inter, system-ui, sans-serif"; while (fs > min && g.measureText(t).width > maxW) { fs -= 2; g.font = $"{Js.str(wt)} {Js.str(fs)}px Inter, system-ui, sans-serif"; } };
                var api = new PanelApi
                {
                    _title = (t, s) => { g.fillStyle = "#E4BB63"; g.textAlign = "left"; g.textBaseline = "middle"; fitFont(750, 48, 32, t, PW - 200); g.fillText(t, 44, 66); g.fillStyle = "#fff"; fitFont(600, 34, 22, s ?? "", PW - 88); g.fillText(s ?? "", 44, 122); g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(40, 158, PW - 80, 2); },
                    _row = (i, t, c, r) => { double y = 210 + i * 66; g.fillStyle = Js.truthy(c) ? c : "#fff"; g.beginPath(); g.arc(58, y, 11, 0, TAU); g.fill(); g.fillStyle = "#fff"; g.textAlign = "left"; fitFont(600, 36, 22, t, PW - 84 - (Js.truthy(r) ? 220 : 44)); g.fillText(t, 84, y); if (Js.truthy(r)) { g.textAlign = "right"; g.fillStyle = "#7fd3ff"; g.fillText(r, PW - 50, y); } rowY = y; },
                    _buttons = (list, row) =>
                    {
                        int n = list.Count; double gap = 16, w = (PW - 80 - gap * (n - 1)) / n, y = PH - 150 - row * 126, h = 110;
                        for (int i = 0; i < list.Count; i++)
                        {
                            var (lbl, fn, on) = list[i];
                            double x = 40 + i * (w + gap); int k = P.btns.Count; bool hov = k == P.hov; P.btns.push(new PBtn { x = x, y = y, w = w, h = h, fn = fn });
                            g.save(); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 14; g.shadowOffsetY = 5;
                            g.beginPath(); g.roundRect(x, y, w, h, 26);
                            var gr = g.createLinearGradient(0, y, 0, y + h);
                            if (on) { gr.addColorStop(0, hov ? "#F0CC7A" : "#E4BB63"); gr.addColorStop(1, hov ? "#E4BB63" : "#D4A13A"); } else if (hov) { gr.addColorStop(0, "rgba(40,78,118,.98)"); gr.addColorStop(1, "rgba(28,60,96,.98)"); } else { gr.addColorStop(0, "rgba(20,48,78,.94)"); gr.addColorStop(1, "rgba(14,38,64,.94)"); }
                            g.fillStyle = gr; g.fill(); g.restore();
                            g.lineWidth = hov ? 5 : 2; g.strokeStyle = hov ? (on ? "#fff" : "#D4A13A") : on ? "rgba(255,255,255,.4)" : "rgba(221,232,242,.24)"; g.stroke();
                            /* ha a felirat ikonnal kezdődik („🐟 Merülés”), az ikon nagyobban, fölötte */
                            var rm = new RegExp("^(\\S{1,3})\\s+(.+)$").exec(lbl); string icon = rm != null && !new RegExp("[A-Za-zÁ-ű0-9]").test(rm[1]) ? rm[1] : null; string txt = icon != null ? rm[2] : lbl;
                            g.fillStyle = on ? "#07182C" : "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
                            if (icon != null) { g.font = "800 40px Inter, system-ui, sans-serif"; g.fillText(icon, x + w / 2, y + h * .34); g.font = $"700 {(txt.Length > 12 || n > 5 ? 25 : 30)}px Inter, system-ui, sans-serif"; g.fillText(txt, x + w / 2, y + h * .74); }
                            else { g.font = $"700 {(lbl.Length > 14 || n > 5 ? 28 : 38)}px Inter, system-ui, sans-serif"; g.fillText(lbl, x + w / 2, y + h / 2 + 2); }
                        }
                    }
                };
                if (specRaw("panel") != null) specCall("panel", api);
                /* fogantyú-jel a fejléc tetején (itt fogd meg a húzáshoz) és „⟲ ide” gomb (visszahívja magad elé) */
                {
                    g.fillStyle = "rgba(255,255,255,.55)"; for (int kk = 0; kk < 6; kk++) for (int r2 = 0; r2 < 2; r2++) { g.beginPath(); g.arc(PW / 2 - 50 + kk * 20, 20 + r2 * 14, 4.5, 0, TAU); g.fill(); }
                    double x = PW - 240, y = 22, w = 96, h = 78; int k = P.btns.Count; bool hov = k == P.hov;
                    P.btns.push(new PBtn { x = x, y = y, w = w, h = h, fn = () => { if (W.panelPos != null) W.panelPos.delete(W.kind); try { localStorage.setItem("zephyr-panelpos2", JSON.stringify(W.panelPos ?? new JsObj())); } catch (Exception) { } placePanel(true); } });
                    g.beginPath(); g.roundRect(x, y, w, h, 22); g.fillStyle = hov ? "#ffe08a" : "rgba(255,255,255,.14)"; g.fill(); g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,.4)"; g.stroke();
                    g.fillStyle = hov ? "#0b2f5e" : "#fff"; g.font = "800 44px Inter, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("⟲", x + w / 2, y + h / 2 + 2);
                }
                /* összecsukó gomb a jobb felső sarokban – a panel egy kis „☰ Panel” fülre zsugorodik */
                {
                    double x = PW - 132, y = 22, w = 96, h = 78; int k = P.btns.Count; bool hov = k == P.hov; P.btns.push(new PBtn { x = x, y = y, w = w, h = h, fn = () => W.togglePanel() });
                    g.beginPath(); g.roundRect(x, y, w, h, 22); g.fillStyle = hov ? "#ffe08a" : "rgba(255,255,255,.14)"; g.fill(); g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,.4)"; g.stroke();
                    g.fillStyle = hov ? "#0b2f5e" : "#fff"; g.fillRect(x + 26, y + h / 2 + 8, w - 52, 9);
                }
                tex.needsUpdate = true;
                _ = rowY;
            };
            P.tick = (dt) =>
            {
                int hv = P.uv != null ? P.btns.findIndex((q) => { double x = P.uv.x * PW, y = (1 - P.uv.y) * PH; return x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h; }) : -1;
                if (hv != P.hov) { P.hov = hv; P.draw(); }
                if (W.panelDirty > .5) { W.panelDirty = 0; P.draw(); }
            };
            return P;
        }
        public static void placePill()
        {
            var P = W.panel as WPanel; if (P == null || P.pill == null) return;
            if (P.m.parent == null) placePanel();
            T.xr.extra.add(P.pill); P.pill.position.copy(P.m.position); P.pill.quaternion.copy(P.m.quaternion); P.pill.translateX(-.27); P.pill.translateY(.2);
            if (P.pill.parent == null) T.sceneEl.object3D.add(P.pill);
        }
        public static void placePanel(bool fresh = false)
        {
            var P = W.panel as WPanel; if (P == null) return;
            if (W.panelPos == null) { try { W.panelPos = JSON.parse(or_(localStorage.getItem("zephyr-panelpos2"), "{}")) as JsObj ?? new JsObj(); } catch (Exception) { W.panelPos = new JsObj(); } }
            JsObj saved = !fresh && W.kind != null ? W.panelPos[W.kind] as JsObj : null;
            if (saved != null && saved["rel"] != null)
            {
                var rel = new List<double>(); if (saved["rel"] is IEnumerable en) foreach (var q in en) rel.Add(Js.num(q));
                var head = T.headPos() ?? new THREE.Vector3(0, T.headY(), 0); double yaw0 = T.camYaw();
                P.m.position.copy(head).add(new THREE.Vector3().fromArray(rel).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw0)); P.m.rotation.set(saved["t"] is double ? saved.num("t") : -.15, saved.num("r") + yaw0, 0, "YXZ"); P.m.scale.setScalar(saved["s"] is double ? clamp(saved.num("s"), .45, 6) : 1); T.sceneEl.object3D.add(P.m); return;
            }
            double yaw = T.camYaw(), hy = T.headY();
            double a = yaw + (W.kind == "maquette" ? .62 : .55), d = W.kind == "sail" ? .85 : 1.05, y = hy - .25;
            if (W.kind == "chess") { a = yaw + .62; d = 1.0; y = hy - .3; }
            if (W.kind == "sail") { a = yaw + .62; y = hy - .38; }
            if (W.kind == "race") { a = yaw - .75; d = 1.1; y = hy - .15; }   /* a verseny panelje balra-előre, hogy a kormány és az orr szabad maradjon */
            /* 2026-11-11 10:51 TULAJDONOS: „VR-ben is állítsd vissza az alsó menüsort, mert mindig az a nagyon ronda jobb oldali menüsor van.” →
               a világok menüje VR-ben ALUL, középen van (mint a 2D-s alsó gombsor): a látómező alatt, pultszerűen megdöntve – előre nézve nem takar, lenézve kéznél van. */
            double tilt = -.2;
            if (W.kind != "race") { a = yaw; d = .62; y = hy - .56; tilt = -.82; }
            P.m.position.set(-JsMath.sin(a) * d, y, -JsMath.cos(a) * d);
            P.m.rotation.set(tilt, a, 0, "YXZ");
            P.m.scale.setScalar(1);
            T.sceneEl.object3D.add(P.m);
        }

        /* ------------------------------------------------------------------ 2D KEZELŐFELÜLET (nagy betűk, nagy gombok) */
        // BR2-TODO (2D felület): az egész HUD a Dom csonkján keresztül épül.
        public static Hud makeHud()
        {
            var el = document.getElementById("worldHud"); if (el != null) el.remove();
            el = document.createElement("div"); el.id = "worldHud";
            el.innerHTML = @"<style>
      #worldHud{position:fixed;inset:0;pointer-events:none;z-index:70;font-family:system-ui,-apple-system,""Segoe UI"",sans-serif;color:#fff}
      #worldHud .wh-top{position:absolute;left:max(16px,env(safe-area-inset-left));right:max(16px,env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap}
      #worldHud .wh-back{pointer-events:auto;font:800 19px/1 inherit;padding:14px 20px;border-radius:999px;border:2px solid rgba(255,209,102,.9);background:linear-gradient(180deg,rgba(20,64,118,.95),rgba(9,34,70,.95));color:#fff;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.35)}
      #worldHud .wh-card{pointer-events:auto;padding:12px 18px;border-radius:20px;background:rgba(7,28,58,.82);border:1.5px solid rgba(255,255,255,.22);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);max-width:min(560px,100%)}
      #worldHud .wh-t{font:800 21px/1.25 inherit;color:#ffd166} #worldHud .wh-s{font:600 17px/1.35 inherit;margin-top:3px}
      #worldHud .wh-list{margin:8px 0 0;padding:0;list-style:none;font:600 16px/1.5 inherit;opacity:.95}
      #worldHud .wh-bot{position:absolute;left:0;right:0;bottom:calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 16px}
      #worldHud .wh-btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
      #worldHud .wh-b{pointer-events:auto;font:800 18px/1 inherit;min-width:64px;padding:14px 18px;border-radius:16px;border:1.5px solid rgba(255,255,255,.35);background:rgba(7,28,58,.82);color:#fff;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}
      #worldHud .wh-b:active,#worldHud .wh-b.on{background:#ffd166;color:#0b2f5e;border-color:#ffd166}
      #worldHud .wh-steer .wh-b{min-width:110px;padding:20px 22px;font-size:26px}
      #worldHud .wh-steer .wh-b.wh-x{min-width:0;padding:14px 16px;font-size:16px}
      @media (max-width:600px){#worldHud .wh-steer .wh-b{min-width:64px;padding:14px 14px;font-size:20px}#worldHud .wh-steer .wh-b.wh-x{font-size:14px;padding:12px 10px}}
      #worldHud .wh-hint{font:600 15px/1.4 inherit;background:rgba(7,28,58,.7);padding:8px 14px;border-radius:12px;text-align:center}
      @media (max-width:600px){#worldHud .wh-t{font-size:19px}#worldHud .wh-s{font-size:16px}}
      #worldHud .wh-tog{pointer-events:auto;font:800 17px/1 inherit;padding:12px 18px;border-radius:999px;border:2px solid rgba(255,209,102,.9);background:rgba(7,28,58,.88);color:#ffd166;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)}
      #worldHud.wh-min .wh-card,#worldHud.wh-min .wh-hint,#worldHud.wh-min .wh-btns:not(.wh-steer){display:none}
      @media (max-width:700px),(max-height:520px){#worldHud .wh-btns{gap:7px;max-height:38vh;overflow-y:auto;pointer-events:auto;-webkit-overflow-scrolling:touch}#worldHud .wh-b{font-size:15px;padding:10px 12px;min-width:0;border-radius:13px}#worldHud .wh-hint{font-size:13px;padding:6px 10px}#worldHud .wh-card{padding:9px 13px}#worldHud .wh-back{font-size:16px;padding:11px 15px}}
      #worldHud .wh-vr{pointer-events:auto;display:inline-flex;align-items:center;gap:10px;font:900 19px/1 inherit;padding:12px 20px 12px 16px;border-radius:999px;border:2px solid #ffe08a;background:linear-gradient(180deg,#ffe49a,#e4bb63);color:#0b2f5e;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.35)}
      #worldHud .wh-vr[hidden]{display:none} #worldHud .wh-vr svg{width:34px;height:22px}
    </style><div class=""wh-top""><button type=""button"" class=""wh-back"">‹ " + BACK_T() + @"</button><button type=""button"" class=""wh-vr"" hidden aria-label=""Belépés VR szemüvegben""><svg viewBox=""0 0 48 30"" aria-hidden=""true""><path d=""M6 4h36a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H31l-4-6h-6l-4 6H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z"" fill=""none"" stroke=""currentColor"" stroke-width=""3.2"" stroke-linejoin=""round""/><circle cx=""14"" cy=""15"" r=""4"" fill=""currentColor""/><circle cx=""34"" cy=""15"" r=""4"" fill=""currentColor""/></svg>VR szemüveg</button><div class=""wh-card""><div class=""wh-t""></div><div class=""wh-s""></div><ul class=""wh-list""></ul></div></div>
    <div class=""wh-bot""><button type=""button"" class=""wh-tog""></button><div class=""wh-btns""></div><div class=""wh-hint""></div></div>";
            document.body.appendChild(el);
            el.querySelector(".wh-back").addEventListener("click", (e) => W.close(null, false));
            /* 2026-11-15 18:56 (tulajdonos: „A játékot nem tudom VR szemüveg módba rakni!”): a 3D világban (2D nézetben) is át lehet lépni VR-be */
            {
                var vb = el.querySelector(".wh-vr"); Action show = () => { vb.hidden = false; };
                vb.addEventListener("click", (e) => { try { var sc = T.sceneEl; if (sc != null && !sc.@is("vr-mode")) { var pr = sc.enterVR(); if (pr != null) pr.@catch((ex) => { }); } } catch (Exception) { } });
                try
                {
                    bool headsetConnected = false; // BR2-TODO: AFRAME.utils.device.checkHeadsetConnected() – csonk
                    if (window.AFRAME != null && headsetConnected) show(); else if (navigator.xr != null) navigator.xr.isSessionSupported("immersive-vr").then((ok) => { if (ok) show(); }).@catch((ex) => { });
                }
                catch (Exception) { }
            }
            /* összecsukható menü (mobilon alapból összecsukva, hogy a jelenet látsszon); az állapotot megjegyezzük */
            {
                var tog = el.querySelector(".wh-tog"); string minS = null; try { minS = localStorage.getItem("zephyr-hud-min"); } catch (Exception) { }
                bool min = minS == null ? (window.innerWidth < 700 || window.innerHeight < 520) : minS == "1";
                Action upd = () => { el.classList.toggle("wh-min", min); tog.textContent = min ? "☰ Menü" : "▾ Menü elrejtése"; };
                tog.addEventListener("click", (e) => { min = !min; try { localStorage.setItem("zephyr-hud-min", min ? "1" : "0"); } catch (Exception) { } upd(); }); upd();
            }
            string lastBtns = "";
            Hud H = null;
            H = new Hud
            {
                el = el,
                draw = () =>
                {
                    var api = new HudApi
                    {
                        _title = (t, s) => { el.querySelector(".wh-t").textContent = t; el.querySelector(".wh-s").textContent = s ?? ""; },
                        _list = (a) => { el.querySelector(".wh-list").innerHTML = a.map((x) => $"<li>{x}</li>").join(""); },
                        _hint = (t) => { el.querySelector(".wh-hint").textContent = t; },
                        _buttons = (list) =>
                        {
                            string key = list.map((x) => x.lbl + (x.on ? "*" : "")).join("|"); if (key == lastBtns) return; lastBtns = key;
                            var box = el.querySelector(".wh-btns"); box.className = "wh-btns"; box.innerHTML = "";
                            foreach (var (lbl, fn, on) in list) { var b = document.createElement("button"); b.setAttribute("type", "button"); b.className = "wh-b" + (on ? " on" : ""); b.textContent = lbl; b.addEventListener("click", (e) => { fn(); H.draw(); }); box.appendChild(b); }
                        },
                        _steer = (extra, onCenter) =>
                        {   /* extra: további gombok a kormány mellé ([felirat, függvény]); onCenter: az „egyenesbe” saját kezelője */
                            string key = "steer|" + (extra ?? new List<(string lbl, Action fn, bool on)>()).map((x) => x.lbl).join("|"); if (lastBtns == key) return; lastBtns = key;
                            var box = el.querySelector(".wh-btns"); box.className = "wh-btns wh-steer"; box.innerHTML = "";
                            foreach (var (lbl, k) in new List<(string, string)> { ("◀", "L"), ("egyenesbe", "C"), ("▶", "R") })
                            {
                                var b = document.createElement("button"); b.setAttribute("type", "button"); b.className = "wh-b"; b.textContent = lbl;
                                if (k == "C") b.addEventListener("click", (e) => { if (onCenter != null) onCenter(); else SAIL.del = 0; });
                                else
                                {
                                    Func<bool, Action<JsObj>> on = (v) => (e) => { e?.Get<Action>("preventDefault")?.Invoke(); if (k == "L") SAIL.keys["L"] = v; else SAIL.keys["R"] = v; b.classList.toggle("on", v); };
                                    b.addEventListener("pointerdown", on(true)); foreach (var ev in new[] { "pointerup", "pointerleave", "pointercancel" }) b.addEventListener(ev, on(false));
                                }
                                box.appendChild(b);
                            }
                            foreach (var (lbl, fn, _) in extra ?? new List<(string lbl, Action fn, bool on)>()) { var b = document.createElement("button"); b.setAttribute("type", "button"); b.className = "wh-b wh-x"; b.textContent = lbl; b.addEventListener("click", (e) => { fn(); lastBtns = ""; H.draw(); }); box.appendChild(b); }
                        }
                    };
                    if (specRaw("hud") != null) specCall("hud", api);
                }
            };
            return H;
        }

        /* ------------------------------------------------------------------ 2D egér / ujj: rámutatás és kattintás a 3D tárgyakon */
        public static readonly P2State P2 = new P2State { down = null, hov = null };
        public static readonly THREE.Raycaster ray2 = new THREE.Raycaster();
        public static readonly THREE.Vector2 ndc = new THREE.Vector2();
        public static THREE.Intersection pick2D(JsObj e)
        {
            var cvs = T.sceneEl.canvas;
            // BR2-TODO (2D felület): getBoundingClientRect nincs – a teljes ablak a vászon
            double rleft = 0, rtop = 0, rwidth = window.innerWidth, rheight = window.innerHeight; _ = cvs;
            ndc.set(((e.num("clientX") - rleft) / rwidth) * 2 - 1, -((e.num("clientY") - rtop) / rheight) * 2 + 1);
            ray2.setFromCamera(ndc, T.camObj as THREE.Camera);
            Func<THREE.Object3D, bool> shown = (o) => { for (var q = o; q != null; q = q.parent) if (q.visible == false && !(q.material != null && q.material.visible == false && q == o)) return false; return o.parent != null; };
            var objs = W.objs.filter(shown);
            var hits = ray2.intersectObjects(objs, false);
            return hits.Count > 0 ? hits[0] : null;
        }
        static XrHandler xrOf(THREE.Object3D o) => o?.userData?["xr"] as XrHandler;
        public static void on2DMove(JsObj e)
        {
            if (T.inVR || !W.active) return; var h = pick2D(e); var o = h?.@object;
            if (o != P2.hov) { if (P2.hov != null && xrOf(P2.hov)?.hover != null) xrOf(P2.hov).hover(false, null, "none"); P2.hov = o; if (o != null && xrOf(o)?.hover != null) xrOf(o).hover(true, h, "none"); T.sceneEl.canvas.style["cursor"] = o != null ? "pointer" : ""; }
        }
        public static void on2DDown(JsObj e) { P2.down = new P2Down { x = e.num("clientX"), y = e.num("clientY"), t = performance.now() }; }
        public static void on2DUp(JsObj e)
        {
            if (P2.down == null || T.inVR || !W.active) return; double d = JsMath.hypot(e.num("clientX") - P2.down.x, e.num("clientY") - P2.down.y); P2.down = null;
            if (d > 8) return;
            var h = pick2D(e); if (h != null && xrOf(h.@object)?.click != null) xrOf(h.@object).click(h, null, "none");
        }
        public static void onKey(JsObj e, bool v)
        {
            /* 2026-11-15: a VERSENYBEN is (W.kind === "race") – addig a ← → / A D billentyű csak a gyakorló vitorlázásban kormányzott, a versenyben nem, pedig a súgó ezt ígérte.
               Szövegmezőbe (név, üzenet) gépelve nem kormányoz; a visszajátszás alatt sem. */
            if (!W.active || (W.kind != "sail" && W.kind != "race") || T.inVR) return;
            var target = e["target"] as HtmlElement;
            if (target != null && new RegExp("INPUT|TEXTAREA|SELECT").test(target.tagName ?? "")) return;
            if (v && W.kind == "race" && Js.truthy(VRR.replay)) return;
            string k = e.str("key");
            if (k == "ArrowLeft" || k == "a" || k == "A") { SAIL.keys["L"] = v; e.Get<Action>("preventDefault")?.Invoke(); }
            if (k == "ArrowRight" || k == "d" || k == "D") { SAIL.keys["R"] = v; e.Get<Action>("preventDefault")?.Invoke(); }
        }
        public static readonly Action<JsObj> kd = (e) => onKey(e, true), ku = (e) => onKey(e, false);

        /* ------------------------------------------------------------------ MEGNYITÁS / BEZÁRÁS */
        public static SavedState saved = null;

        /// W.gen és W.raceDirect – a WorldState-ben nincs ilyen mező; BR2-TODO: ide kerültek.
        public static int worldGen = 0;
        public static bool worldRaceDirect = false;
        /// W.spec dinamikus tagja (JsObj-kulcs vagy mező/tulajdonság név szerint).
        static object specRaw(string n)
        {
            object s = W.spec; if (s == null) return null;
            var o = W.spec[n]; if (o != null) return o;
            var t = s.GetType(); var fi = t.GetField(n); if (fi != null) return fi.GetValue(s);
            var pi = t.GetProperty(n); if (pi != null && pi.GetIndexParameters().Length == 0) return pi.GetValue(s);
            return null;
        }
        static void specCall(string n, params object[] a)
        {
            var d = specRaw(n) as Delegate; if (d == null) return;
            d.DynamicInvoke(d.Method.GetParameters().Length == 0 ? new object[0] : a);
        }
        /// A-Frame getObject3D("mesh") megfelelője – BR2-TODO: az első háló az entitás alatt.
        static THREE.Object3D skyMesh(AEntity sky)
        {
            if (sky == null) return null; THREE.Object3D f = null;
            sky.object3D.traverse((o) => { if (f == null && o.isMesh) f = o; }); return f;
        }
        /// A térképen nem szereplő (más modulban lévő) világ-építők elérése – BR2-TODO: window.ZEPHYR-be kell regisztrálni őket.
        static TS extWorld<TS>(TS proto, string name) where TS : class
        {
            var f = window.ZEPHYR[name] as Func<TS>; if (f == null) throw new InvalidOperationException("BR2-TODO: hiányzó világ: " + name); return f();
        }

        /* 2026-11-11 TELEFONOS KÖNNYÍTÉS (a vitorlás sakk 865 ezer háromszöget rajzolt – ettől melegedett a telefon): telefonon (nem VR-ben) az építés idejére
           a gömbök, hengerek, tóruszok, kapszulák, kúpok, esztergált és cső-testek felbontását kb. a felére vesszük – a formák ugyanazok, csak kevesebb lapból.
           Kényszerítés teszthez: localStorage zephyr-lod = 1 (be) / 0 (ki). */
        public static TS lodBuild<TS>(Func<TS> fn)
        {
            /* 2026-11-15 (szakértői jelentés B.1 – a sakk 1,04 millió háromszöge): VR-szemüvegben is ritkább hálók, de csak mérsékelten (×0,7 – a részletek
               megmaradnak; telefonon ×0,5). localStorage zephyr-lod = 0 kikapcsolja, = 1 mindig bekapcsolja. */
            bool on = false; double kf = .5; try { var f = localStorage.getItem("zephyr-lod"); on = f == "1" || (f != "0" && (T.inVR || document.documentElement.dataset.str("device") == "phone")); if (T.inVR && f != "1") kf = .7; } catch (Exception) { }
            if (!on) return fn();
            Func<double?, double, double, double, double> R = (v, d, mn, k) => JsMath.max(mn, JsMath.round((v == null ? d : v.Value) * (k != 0 ? k * kf / .5 : kf)));
            // BR2-TODO: a JS itt ideiglenesen lecseréli a THREE.SphereGeometry/CylinderGeometry/ConeGeometry/TorusGeometry/CapsuleGeometry/LatheGeometry/TubeGeometry
            // konstruktorokat (szegmensszám R(...)-rel csökkentve: Sphere R(a1,32,7),R(a2,16,5); Cylinder R(a3,32,5), a4>2 ? R(a4,1,1); Cone R(a2,32,5), a3>2 ? R(a3,1,1);
            // Torus R(a2,12,4),R(a3,48,8); Capsule R(a2,4,2),R(a3,8,5); Lathe R(a1,12,7); Tube R(a1,64,6,.6),R(a3,8,3,.6)). C#-ban osztály nem cserélhető –
            // a rétegnek kell a W.lod jelzőt figyelnie és ugyanezt a képletet alkalmaznia.
            _ = R;
            W.lod = true; try { return fn(); } finally { W.lod = false; }
        }
        public static void finishOpen()
        {
            document.body.classList.add("world-on"); // BR2-TODO (2D felület)
            /* 2026-11-15 (szakértői jelentés B.5): a világ összes anyagának shaderét még az indulás pillanatában lefordítjuk (párhuzamosan, ha a böngésző tudja),
               hogy futam közben ne akadjon meg a kép egy-egy új anyag első megjelenésekor */
            setTimeout(() => { try { var r = T.sceneEl.renderer; var sc = T.sceneEl.object3D; var cam = T.sceneEl.camera; if (!W.active || cam == null) return; r.compile(sc, cam); } catch (Exception) { } }, 60);
            /* 2026-11-15 19:24 (tulajdonos a szemüvegből: „nagyon akadozik … folyamatosan fagy”): a textúrák feltöltése is előre, apránként (képkockánként ~5 ms),
               hogy az első rápillantás ne akassza meg a képet; a rejtett házbelsők shaderei is lefordulnak */
            setTimeout(() => { try { W.precompileObj(W.root, null); W.preloadTex(W.root); } catch (Exception) { } }, 400);
            var hd = makeHud(); W.hud = hd; hd.el.style.display = T.inVR ? "none" : ""; hd.draw();
            var pn = makePanel(); W.panel = pn; pn.draw();
            /* 2026-11-15 (tulajdonos: „a fölösleges régi menütáblákat, amiket már kiváltanak más gombok, tüntesd el”): a Balaton Sailing VR-ben (kikötő, futam)
               a régi nagy panel nem jelenik meg – helyette a műszer gombjai (MENÜ · SZÜNET · KALIBRÁL), a versenymenü és a kikötői táblák szolgálnak */
            if (T.inVR && !(W.spec != null && Js.truthy(specRaw("noPanel")))) { placePanel(); if (W.panelHidden) { T.xr.extra.delete(pn.m); placePill(); } }
            var cvs = T.sceneEl.canvas;
            cvs.addEventListener("pointermove", on2DMove); cvs.addEventListener("pointerdown", on2DDown); cvs.addEventListener("pointerup", on2DUp);
            window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
            W.hudT = 0;
        }
        /* VR-ben alkalmazkodó foveáció: ha a képkockák lassúak (a Quest nem éri el a 72/s-ot), a látótér szélét jobban egyszerűsítjük – a középen éles marad */
        public static void fovAdapt(double dt)
        {
            if (!T.inVR) { W.fovE = 0; return; } var xr = T.sceneEl.renderer?.xr; if (xr == null) return;
            W.fovE = W.fovE != 0 ? W.fovE * .96 + dt * .04 : dt; W.fovT = W.fovT + dt; if (W.fovT < 1.5) return; W.fovT = 0;
            double cur = W.fovL == null ? .4 : W.fovL.Value; double nx = cur; if (W.fovE > .0152) nx = JsMath.min(1, cur + .3); else if (W.fovE < .0126) nx = JsMath.max(.4, cur - .1);
            if (nx != cur) { W.fovL = nx; try { xr.setFoveation(nx); } catch (Exception) { } }
        }

        static void Load_07()
        {
            /* 2026-11-15: ha a lap elveszti a fókuszt (másik ablak, értesítés) miközben a billentyű / gomb le van nyomva, a felengedés nem érkezik meg – a hajó a végtelenségig fordulna */
            try
            {
                Action relK = () => { try { if (Js.truthy(SAIL.keys)) { SAIL.keys["L"] = false; SAIL.keys["R"] = false; } document.querySelectorAll("#worldHud .wh-steer .wh-b.on").forEach((b) => b.classList.remove("on")); } catch (Exception) { } };
                window.addEventListener("blur", (e) => relK()); document.addEventListener("visibilitychange", (e) => { if (document.hidden) relK(); });
            }
            catch (Exception) { }

            W.open = (kind) =>
            {
                /* 2026-11-14: a vitorlásverseny a KIKÖTŐBEN kezdődik – a menüből indítva a kikötő nyílik; a kikötőből (és VR-váltáskor) közvetlenül a futam */
                UnityEngine.Debug.Log("BR2OPEN kért=" + kind + " raceGo=" + W._raceGo + " direct=" + worldRaceDirect);
                if (kind == "race" && !W._raceGo && !worldRaceDirect) kind = "harbor"; W._raceGo = false;
                if (W.active) W.close(null, true);
                var sky = T.sky; var sm = skyMesh(sky);
                var lc0 = T.cam.components.get("look-controls");
                saved = new SavedState
                {
                    rigY = T.rig.object3D.rotation.y, pitch = lc0 != null && lc0.truthy("pitchObject") ? lc0.Get<THREE.Object3D>("pitchObject").rotation.x : 0, yaw = lc0 != null && lc0.truthy("yawObject") ? lc0.Get<THREE.Object3D>("yawObject").rotation.y : 0,
                    skyVis = sky.object3D.visible, spotsVis = T.spots.object3D.visible, clip = T.sceneEl.renderer.localClippingEnabled, scene = T.current,
                    skyDepth = sm != null ? sm.material.depthTest : true, skyOrder = sm != null ? sm.renderOrder : 0
                };
                W.kind = kind; W.active = true; W.t = 0; W.upd = new List<Action<double>>(); W.objs = new List<THREE.Object3D>(); W.disposables = new List<object>();
                /* mélységpontosság: a séta kamerája near=0,005 / far=10000 – ezzel a távoli part, hajók, fák „villognak” (z-fighting).
                   A 3D világokban near=0,06, far=4000: a kéz és a kormány így is rendben látszik, a háttér pedig stabil. */
                {
                    var ca = T.cam.getAttribute("camera") as JsObj ?? new JsObj(); saved.camNear = ca["near"] != null ? ca.num("near") : .005; saved.camFar = ca["far"] != null ? ca.num("far") : 10000; T.cam.setAttribute("camera", JsObj.of("near", .06, "far", 4000.0));
                    var cm = T.sceneEl.camera as THREE.PerspectiveCamera; if (cm != null) { cm.near = .06; cm.far = 4000; cm.updateProjectionMatrix(); }
                }
                T.setBusy(true);
                var root = new THREE.Group(); root.name = "zephyr-world"; T.sceneEl.object3D.add(root); W.root = root;
                T.spots.object3D.visible = false; if (T.sky2 != null) T.sky2.object3D.visible = false;
                var tok = worldGen = worldGen + 1;
                Action<Action> safe = (f) => { try { f(); } catch (Exception e) { console.warn("world", e); W.close(null, false); } };
                if (kind == "regatta")
                {
                    Action go = () => safe(() =>
                    {
                        sky.object3D.visible = true; if (sm != null) { sm.material.depthTest = false; sm.material.depthWrite = false; sm.renderOrder = -100; sm.material.needsUpdate = true; }
                        W.spec = buildRegatta(); finishOpen();
                    });
                    if (T.current != "steg") { T.setBusy(false); T.go("steg"); setTimeout(() => { if (tok != worldGen || !W.active) return; T.setBusy(true); T.spots.object3D.visible = false; go(); }, 1400); } else go();
                    return;
                }
                sky.object3D.visible = false;
                safe(() =>
                {
                    if (kind == "harbor") W.spec = buildHarbor();
                    else if (kind == "race") W.spec = buildVRace();
                    else if (kind == "coaster" || kind == "table") W.spec = extWorld(W.spec, "buildCoaster");
                    else if (kind == "chess") W.spec = lodBuild(() => extWorld(W.spec, "buildChess"));
                    else if (kind == "sail") W.spec = buildSail();
                    else W.spec = extWorld(W.spec, "buildMaquette");
                    finishOpen();
                });
            };
            /* egy (akár rejtett) objektum shadereinek előfordítása – a rejtett részeket a hívás idejére láthatóvá tesszük (a fordítás aszinkron, a bejárás nem) */
            W.precompileObj = (obj, more) =>
            {
                try
                {
                    var r = T.sceneEl.renderer; var cam = T.sceneEl.camera; if (r == null || cam == null || obj == null) return; var list = new List<THREE.Object3D> { obj }.concat(more ?? new List<THREE.Object3D>()); var shown = new List<THREE.Object3D>();
                    list.forEach((o) => o.traverse((q) => { if (!q.visible) { shown.Add(q); q.visible = true; } })); var sc = new THREE.Scene(); var par = list.map((o) => o.parent);
                    list.forEach((o) => { if (o.parent != null) o.parent.updateMatrixWorld(true); }); r.compile(T.sceneEl.object3D, cam); // BR2-TODO: compileAsync nincs – szinkron compile
                    shown.forEach((q) => { q.visible = false; }); _ = sc; _ = par;
                }
                catch (Exception) { }
            };
            W.preloadTex = (obj) =>
            {
                try
                {
                    var r = T.sceneEl.renderer; var set = new HashSet<THREE.Texture>();
                    obj.traverse((o) =>
                    {
                        var ms = o.material != null ? new List<THREE.Material> { o.material } : new List<THREE.Material>();
                        ms.forEach((m) =>
                        {
                            foreach (var v in new[] { m.map, m.alphaMap, m.normalMap, m.roughnessMap, m.metalnessMap, m.emissiveMap, m.aoMap, m.bumpMap, m.lightMap, m.envMap, m.matcap, m.specularMap, m.displacementMap, m.clearcoatMap, m.clearcoatNormalMap, m.sheenColorMap, m.transmissionMap, m.thicknessMap }) if (v != null && v.isTexture) set.add(v);
                            if (m.uniforms != null) foreach (var kv in m.uniforms) { var v = kv.Value?.value as THREE.Texture; if (v != null && v.isTexture) set.add(v); }
                        });
                    });
                    var arr = JsArray.from(set); int i = 0; Action step = null;
                    step = () => { if (!W.active) return; double t0 = performance.now(); while (i < arr.Count && performance.now() - t0 < 5) { try { /* BR2-TODO: r.initTexture(arr[i]) – a réteg első használatkor tölt fel */ _ = r; } catch (Exception) { } i++; } if (i < arr.Count) setTimeout(step, 16); };
                    step();
                }
                catch (Exception) { }
            };
            W.tick = (dt) =>
            {
                if (!W.active || W.spec == null) return;
                double tf0 = _pmSw.Elapsed.TotalMilliseconds; W.t += dt; try { fovAdapt(dt); } catch (Exception) { } UPDn("fovAdapt", _pmSw.Elapsed.TotalMilliseconds - tf0);
                foreach (var f in W.upd.ToArray()) { double t0 = _pmSw.Elapsed.TotalMilliseconds; f(dt); UPDt(f, _pmSw.Elapsed.TotalMilliseconds - t0); }
                { double t0 = _pmSw.Elapsed.TotalMilliseconds; specCall("tick", dt); UPDn("spec.tick", _pmSw.Elapsed.TotalMilliseconds - t0); } try { szimKezTick(); } catch (Exception) { }
                double tp0 = _pmSw.Elapsed.TotalMilliseconds;
                var WPn = W.panel as WPanel;
                if (WPn != null) { bool np = W.spec != null && Js.truthy(specRaw("noPanel")); if (np) T.xr.extra.delete(WPn.m); WPn.m.visible = T.inVR && !W.panelHidden && !np; if (WPn.pill != null) { WPn.pill.visible = false; T.xr.extra.delete(WPn.pill); }   /* 2026-11-11 (tulajdonos): a bezárt menü után SEMMI nem marad a térben – a kis „Menü” fül megszűnt; visszahozás: tenyérmozdulat, csuklóóra vagy lenézve az öv-gomb */ if (T.inVR && WPn.m.visible) { if (!WPn.wasVis) { WPn.wasVis = true; WPn.draw(); } WPn.tick(dt); } else WPn.wasVis = false; }   /* 2026-12-16: a láthatatlan panelt nem rajzoljuk újra (a versenyben félmásodpercenként ~27 ms volt) */
                W.hudT += dt; if (!T.inVR && W.hud != null && W.hudT > .4) { W.hudT = 0; ((Hud)W.hud).draw(); }
                UPDn("panel+hud", _pmSw.Elapsed.TotalMilliseconds - tp0);
            };
            W.togglePanel = () =>
            {
                if (W.panel == null) return; if (W.spec != null && Js.truthy(specRaw("noPanel"))) { try { if (specRaw("menu") != null) specCall("menu"); } catch (Exception) { } return; } W.panelHidden = !W.panelHidden;
                var P = W.panel as WPanel;
                if (W.panelHidden && P.pill != null)
                {   /* a fül a panel bal felső sarkánál marad, ugyanabban az irányban */
                    T.xr.extra.delete(P.m); placePill();
                }
                if (!W.panelHidden) { if (P.pill != null) T.xr.extra.delete(P.pill); T.xr.extra.add(P.m); placePanel(); }
            };
            W.vrChanged = (on) =>
            {
                if (!W.active) return;
                if (W.hud != null) ((Hud)W.hud).el.style.display = on ? "none" : "";
                /* a szemmagasság VR-ben más – újraépítjük, de csak ha már van fej-póz (különben 0 m-t mérnénk) */
                var k = W.kind; var tok = worldGen; int n = 0;
                /* 2026-11-15 este: a kikötőben ott folytatódik, ahol voltál (séta vagy a verseny menüje) */
                if (k == "harbor" && W._hb != null && W._hb.truthy("HB"))
                {
                    var H = W._hb.Get<JsObj>("HB"); var pos = H.Get<JsObj>("pos"); string page = H.str("page");
                    W._hbState = JsObj.of("pos", pos != null ? JsObj.of("x", pos.num("x"), "z", pos.num("z")) : null, "wiz", H.truthy("wizOn"), "step", page != null && new RegExp("^w(\\d)").test(page) ? Js.num(page.slice(1, 2)) : 1.0,
                        "yaw", ((Func<double>)(() => { try { return T.camYaw(); } catch (Exception) { return 0; } }))());
                }
                Action tryIt = null;
                tryIt = () => { if (tok != worldGen) return; if (!on || T.headY() > .5 || ++n > 90) { W.close(null, true); W._raceGo = k == "race"; W.open(k); } else requestAnimationFrame((t) => tryIt()); }; // BR2-TODO: T.xrRaf(fn) egyszeri hívás → requestAnimationFrame
                tryIt();
            };
            W.close = (after, silent) =>
            {
                try { if (W.root != null) W.root.quaternion.identity(); } catch (Exception) { }
                if (!W.active) { if (after != null) after(); return; }
                W.active = false; worldGen = worldGen + 1;
                try { uiCloseAll(); } catch (Exception) { }
                audioStop(); try { T.busMute(false); /* BR2-TODO: a JS busznevekkel hív: ["amb", "fx", "race", "vox"] */ } catch (Exception) { }
                if (W.onClose != null) { try { W.onClose(); } catch (Exception) { } W.onClose = null; }
                var cvs = T.sceneEl.canvas;
                cvs.removeEventListener("pointermove", on2DMove); cvs.removeEventListener("pointerdown", on2DDown); cvs.removeEventListener("pointerup", on2DUp); cvs.style["cursor"] = "";
                window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku);
                W.objs.forEach((o) => T.xr.extra.delete(o));
                var WPc = W.panel as WPanel;
                foreach (var o in W.objs.concat(WPc != null ? new List<THREE.Object3D> { WPc.m }.concat(WPc.pill != null ? new List<THREE.Object3D> { WPc.pill } : new List<THREE.Object3D>()) : new List<THREE.Object3D>())) T.xrForget(o);
                if (WPc != null) { T.xr.extra.delete(WPc.m); if (WPc.m.parent != null) WPc.m.parent.remove(WPc.m); var pl = WPc.pill; if (pl != null) { T.xr.extra.delete(pl); if (pl.parent != null) pl.parent.remove(pl); } }
                if (W.root != null && W.root.parent != null) W.root.parent.remove(W.root);
                if (W.root != null) W.root.traverse((o) => { if (o.geometry != null) o.geometry.dispose(); });
                W.disposables.forEach((d) =>
                {
                    try { if (d is THREE.Texture tx) tx.dispose(); else if (d is THREE.BufferGeometry bg) bg.dispose(); else if (d is THREE.Material mt) mt.dispose(); } catch (Exception) { }
                });
                foreach (var k in TEXC.keys()) TEXC.delete(k);
                // BR2-TODO: TX és HX a térképen nem szerepel – a window.ZEPHYR-ben keressük
                { var TX = window.ZEPHYR["TX"] as JsObj; if (TX != null) foreach (var k in TX.keys()) TX.delete(k); var HX = window.ZEPHYR["HX"] as JsObj; if (HX != null) foreach (var k in HX.keys()) HX.delete(k); }
                W.disposables = new List<object>(); W.objs = new List<THREE.Object3D>(); W.root = null; W.panel = null; W.spec = null; W.kind = null;   /* 2026-11-15 (szakértői jelentés B.8): bezárás után a kind ne maradjon „race” */
                if (W.hud != null) { ((Hud)W.hud).el.remove(); W.hud = null; }
                document.body.classList.remove("world-on");
                var sky = T.sky; var sm = skyMesh(sky);
                if (saved != null)
                {
                    sky.object3D.visible = true; T.spots.object3D.visible = true;
                    if (saved.camNear != null) { T.cam.setAttribute("camera", JsObj.of("near", saved.camNear.Value, "far", saved.camFar)); var cm = T.sceneEl.camera as THREE.PerspectiveCamera; if (cm != null) { cm.near = saved.camNear.Value; cm.far = saved.camFar; cm.updateProjectionMatrix(); } }
                    if (sm != null) { sm.material.depthTest = saved.skyDepth; sm.material.depthWrite = true; sm.renderOrder = saved.skyOrder; sm.material.needsUpdate = true; }
                    T.sceneEl.renderer.localClippingEnabled = saved.clip;
                    if (!T.inVR) { T.rig.object3D.rotation.y = saved.rigY; var lc1 = T.cam.components.get("look-controls"); if (lc1 != null && lc1.truthy("pitchObject")) { lc1.Get<THREE.Object3D>("pitchObject").rotation.x = saved.pitch; lc1.Get<THREE.Object3D>("yawObject").rotation.y = saved.yaw; } }
                }
                T.setBusy(false);
                if (after != null) setTimeout(after, 50);
            };
            W.active = false;
        }

        // ------------------------------------------------------------------ típusok
        public sealed class Lights : JsObj { public THREE.HemisphereLight hemi; public THREE.DirectionalLight sun; public THREE.AmbientLight amb; }
        public sealed class PBtn : JsObj { public double x, y, w, h; public Action fn; }
        public sealed class PDrag : JsObj { public string key; public double dist; public THREE.Vector3 off; public double hd0, tilt, t0, sc0; }
        public sealed class WPanel : JsObj
        {
            public THREE.Mesh m; public HtmlElement cv; public THREE.CanvasTexture tex; public List<PBtn> btns; public int hov; public THREE.Vector2 uv; public bool wasVis;
            public PDrag drag; public THREE.Mesh pill, bar, barHit; public bool barHov; public Action draw; public Action<double> tick;
        }
        public class PanelApi : JsObj
        {
            internal Action<string, string> _title; internal Action<double, string, string, string> _row; internal Action<IList<(string lbl, Action fn, bool on)>, double> _buttons;
            public void title(string t, string s = null) => _title(t, s);
            public void row(double i, string t, string c = null, string r = null) => _row(i, t, c, r);
            public void buttons(IList<(string lbl, Action fn, bool on)> list, double row = 0) => _buttons(list, row);
        
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public Action<string> title;
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public Action<string, string> row;
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public Action<List<object[]>> buttons;
            public Canvas2D g;
            public double rot, y0;
            public string id;
            public THREE.Group disc;
        }
        public sealed class Hud : JsObj { public HtmlElement el; public Action draw; }
        public class HudApi : JsObj
        {
            internal Action<string, string> _title; internal Action<IList<string>> _list; internal Action<string> _hint;
            internal Action<IList<(string lbl, Action fn, bool on)>> _buttons; internal Action<IList<(string lbl, Action fn, bool on)>, Action> _steer;
            public void title(string t, string s = null) => _title(t, s);
            public void list(IList<string> a) => _list(a);
            public void hint(string t) => _hint(t);
            public void buttons(IList<(string lbl, Action fn, bool on)> list) => _buttons(list);
            public void steer(IList<(string lbl, Action fn, bool on)> extra = null, Action onCenter = null) => _steer(extra, onCenter);
        
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public string title, hint;
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public bool steer;
        }
        public sealed class P2Down : JsObj { public double x, y, t; }
        public sealed class P2State : JsObj { public P2Down down; public THREE.Object3D hov; }
        public sealed class SavedState : JsObj
        {
            public double rigY, pitch, yaw; public bool skyVis, spotsVis, clip; public string scene; public bool skyDepth; public int skyOrder;
            public double? camNear; public double camFar;
        }
    }
}
