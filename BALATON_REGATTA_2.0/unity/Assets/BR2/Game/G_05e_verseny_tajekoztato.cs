// FILE: Assets/BR2/Game/G_05e_verseny_tajekoztato.cs
// BALATON REGATTA 2.0 – átírás: 05e-verseny-tajekoztato.js → C# (a közös G osztály része).
using System;
using System.Collections.Generic;
using System.Linq;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/E. TÁBLÁK (VR + 2D egyben), PONTOZÁS, TRÓFEÁK, KAPITÁNYI TÁJÉKOZTATÓ (2026. nov. 14.)
           • TÁBLA (uiBoard): egyetlen vászonra rajzolt felület – VR-ben lebegő, megfogható (a felső sávnál csippentve bárhová vihető, előre-hátra tolva nő/kisebbedik,
             mint a Quest ablakai), 2D-ben (telefon, gép) ugyanez a vászon a képernyő közepén, egérrel/ujjal nyomkodható. Nagy, jól olvasható betűk.
           • PONTOZÁS: a Vitorlázás Versenyszabályai A függeléke (A4 alacsony pontszámú rendszer): 1. hely = 1 pont, 2. = 2 …; aki nem fut be, nem rajtol, kizárják
             vagy az időlimit után ér be (DNF, DNS, DSQ, TLE), a sorozat nevezőinek száma + 1 pontot kap (itt 4 hajó → 5 pont). A sorozat 5 futam, kiesés (A2) nincs.
             Holtverseny (A8.1): több jobb helyezés dönt (a pontszámokat a legjobbtól sorba rendezve, az első eltérés), ha az is egyezik (A8.2): az utolsó futam.
           • TRÓFEÁK: az összetett első három díjat és serleget kap (arany, ezüst, bronz) – a serleg a versenyző neve alatt elmentődik (zephyr-trofeak).
           • KAPITÁNYI TÁJÉKOZTATÓ: a futam után, szép balatoni táj (a tulajdonos saját stég-fotója) előtt: eredmény, szabálytalanságok a szabály szövegével,
             a következő futam pontos pályamodellje (tervrajz: szél, rajt-/célkapu, bóják a kerülés irányával, szakaszok hossza és jellege, ajánlott útvonal a cirkálással;
             mellette forgó 3D pályamodell, rajta a végigfutó kis hajóval). */
        public static UIBState UIB = new UIBState();
        public const string UIF = "Inter, system-ui, -apple-system, Segoe UI, sans-serif";

        public static void uiRR(Canvas2D g, double x, double y, double w, double h, double r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
        public static double uiFit(Canvas2D g, string txt, double max, double fs, double wt = 0)
        {
            double f = fs; g.font = $"{Js.str(or_(wt, 700))} {Js.str(f)}px {UIF}";
            while (g.measureText(txt).width > max && f > 12) { f -= 2; g.font = $"{Js.str(or_(wt, 700))} {Js.str(f)}px {UIF}"; }
            return f;
        }
        public static int uiWrap(Canvas2D g, object txt, double x, double y, double max, double lh, int maxLines = 0)
        {
            var words = Js.str(txt).split(" "); string line = ""; int n = 0;
            for (int i = 0; i < words.Count; i++)
            {
                var t = line != "" ? line + " " + words[i] : words[i];
                if (g.measureText(t).width > max && line != "") { g.fillText(line, x, y + n * lh); n++; line = words[i]; if (maxLines != 0 && n >= maxLines) return n; }
                else line = t;
            }
            if (line != "") { g.fillText(line, x, y + n * lh); n++; }
            return n;
        }

        /* tábla: o = { w, h (px), mw (méter), draw(B, g), fps (újrarajzolás/mp, 0 = csak változáskor), dist, side (rad, a nézési iránytól), y } */
        public static Board uiBoard(BoardOpts o)
        {
            var cv = document.createElement("canvas"); cv.width = o.w; cv.height = o.h; var g = cv.getContext("2d");
            var tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
            try { /* BR2-TODO: renderer.capabilities.getMaxAnisotropy() nincs a rétegben – az anizotrópia marad az alapértéken */ } catch (Exception) { }
            tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
            double mw = or_(o.mw, 1.2), mh = mw * o.h / o.w;
            var m = new THREE.Mesh(new THREE.PlaneGeometry(mw, mh), new THREE.MeshBasicMaterial(new THREE.MatParams { map = tex, transparent = true, depthTest = false, depthWrite = false })); m.renderOrder = 996;
            var B = new Board { o = o, cv = cv, g = g, tex = tex, m = m, btns = new List<BoardBtn>(), hov = null, dirty = 1, t = 0, open = false, dom = null, kbd = null };
            B._btn = (x, y, w, h, label, fn, st) =>
            {
                st = st ?? new BtnStyle(); int id = B.btns.Count; bool hv = B.hov == id && !st.off;
                B.btns.push(new BoardBtn { x = x, y = y, w = w, h = h, fn = st.off ? null : fn, label = Js.str(label ?? ""), off = st.off });
                /* 2026-11-14 (tulajdonos: „sokkal érthetőbb, kidolgozottabb, balatoni hangulatú”): domború, színátmenetes gomb rajzolt ikonnal és magyarázó alsorral */
                string ic = st.ic, lab = Js.str(label); if (ic == null) { var me = uiEmo(lab); if (me != null) { ic = me[0]; lab = me[1]; } }
                double r = st.r != null ? st.r.Value : JsMath.min(22, h / 3); bool pri = st.gold;
                string kind = st.off ? "off" : pri ? "gold" : st.green ? "green" : st.red ? "red" : st.night || new RegExp("^rgba\\(20,24,70").test(st.bg ?? "") ? "night" : "blue";
                var PAL = new Dictionary<string, string[]> { { "blue", new[] { "#1d5a8e", "#0d3560", "#e9c46a" } }, { "gold", new[] { "#ffe08a", "#d99a26", "#fff1c4" } }, { "green", new[] { "#2aa866", "#16703f", "#bff5d2" } }, { "red", new[] { "#d2433a", "#8f1f19", "#ffd1cc" } }, { "night", new[] { "#2b3a86", "#121a4a", "#c9b6ff" } }, { "off", new[] { "#3a4656", "#273140", "#6b7787" } } }[kind];
                g.save(); g.shadowColor = hv ? "rgba(255,214,102,.75)" : "rgba(0,0,0,.45)"; g.shadowBlur = hv ? 26 : 12; g.shadowOffsetY = hv ? 0 : 5;
                uiRR(g, x, y, w, h, r); var gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, hv ? uiLite(PAL[0], .18) : PAL[0]); gr.addColorStop(1, hv ? uiLite(PAL[1], .15) : PAL[1]); g.fillStyle = gr; g.fill(); g.restore();
                g.save(); uiRR(g, x, y, w, h, r); g.clip(); var hl = g.createLinearGradient(0, y, 0, y + h * .5); hl.addColorStop(0, "rgba(255,255,255,.28)"); hl.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = hl; g.fillRect(x, y, w, h * .5);
                if (pri) { g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 3; for (int k = 0; k < 3; k++) { g.beginPath(); for (double xx = 0; xx <= w; xx += 8) { var yy = y + h - 12 - k * 9 + JsMath.sin(xx / 26 + k * 1.7) * 3.5; if (xx != 0) g.lineTo(x + xx, yy); else g.moveTo(x, yy); } g.stroke(); } }   /* hullámok a fő gomb alján */
                g.restore(); uiRR(g, x + 1, y + 1, w - 2, h - 2, r); g.lineWidth = hv ? 4 : 2.5; g.strokeStyle = hv ? "#fff3c4" : PAL[2]; g.globalAlpha = st.off ? .5 : .95; g.stroke(); g.globalAlpha = 1;
                string fg = pri ? "#0b2f5e" : st.off ? "rgba(255,255,255,.45)" : "#ffffff", sub = st.sub; double sz = JsMath.min(h * .62, 64);
                double tx = x + w / 2, tw = w - 28; string al = "center";
                if (ic != null)
                {
                    double bx = x + JsMath.min(h * .55, 58), by = y + h / 2, br = JsMath.min(h * .34, 34); g.fillStyle = pri ? "rgba(11,47,94,.16)" : "rgba(255,255,255,.12)"; g.beginPath(); g.arc(bx, by, br, 0, TAU); g.fill(); uiIcon(g, ic, bx, by, br * 1.15, pri ? "#0b2f5e" : st.off ? "#8794a3" : "#ffe08a");
                    if (Js.truthy(sub) || w > 300) { al = "left"; tx = bx + br + 18; tw = x + w - tx - 18; } else { tw = w - (bx - x) - br - 26; tx = bx + br + 10 + tw / 2; }
                }
                g.textAlign = al; g.textBaseline = "middle"; g.fillStyle = fg;
                var fs = uiFit(g, lab, tw, or_(st.fs, JsMath.min(40, h * (Js.truthy(sub) ? .34 : .44))), 800);
                if (Js.truthy(sub)) { g.fillText(lab, tx, y + h * .38); g.fillStyle = pri ? "rgba(11,47,94,.8)" : "rgba(214,232,255,.85)"; uiFit(g, sub, tw, JsMath.min(22, h * .2), 600); g.fillText(sub, tx, y + h * .7); } else g.fillText(lab, tx, y + h / 2 + 1);
                g.textAlign = "left"; g.textBaseline = "alphabetic"; _ = sz; return fs;
            };
            B._draw = () => { B.btns = new List<BoardBtn>(); g.clearRect(0, 0, o.w, o.h); o.draw(B, g); tex.needsUpdate = true; B.dirty = 0; if (B.dom != null) B.domDraw(); };
            B._hit = (x, y) => B.btns.findIndex((q) => q.fn != null && x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
            B._click = (x, y) =>
            {
                int i = B.hit(x, y);
                if (i >= 0) { var bt = B.btns[i]; uiSnd(bt.off || bt.fn == null ? "warn" : new RegExp("vissza|bezár|mégse|‹|✕", "i").test(bt.label ?? "") ? "back" : "press"); if (bt.fn != null) bt.fn(); B.dirty = 1; return true; }
                return false;
            };
            /* JS: null >= 0 igaz – ezért a null is „hover” hangot ad, mint az eredetiben */
            B._setHov = (i) => { if (i != B.hov) { if ((i ?? 0) >= 0) uiSnd("hover"); B.hov = i; B.dirty = 1; } };
            Func<THREE.Intersection, double[]> uv = (h) => (h != null && h.uv != null ? new[] { h.uv.x * o.w, (1 - h.uv.y) * o.h } : null);
            m.userData["xr"] = new XrHandler
            {
                hover = (on, h, key) => { var p = on ? uv(h) : null; B.setHov(p != null ? B.hit(p[0], p[1]) : (int?)null); },
                move = (h, key) => { var p = uv(h); B.setHov(p != null ? B.hit(p[0], p[1]) : (int?)null); },
                click = (h, S0, key) => { var p = uv(h); if (p != null) B.click(p[0], p[1]); },
                /* megfogás a felső sávnál (Quest-ablak módra): a tábla a kéz sugarával mozog, előre-hátra tolva nő vagy kisebbedik */
                down = (h, S0, key) =>
                {
                    var p = uv(h); if (p == null || p[1] > or_(o.bar, 90) || S0 == null || S0.o == null || S0.d == null) return;
                    double dist0 = JsMath.max(.2, m.position.clone().sub(S0.o).dot(S0.d)); var head = T.headPos();
                    B.drag = new BoardDrag { key = key, dist = dist0, off = m.position.clone().sub(S0.o.clone().addScaledVector(S0.d, dist0)), hd0 = head != null ? S0.o.distanceTo(head) : 0, sc0 = m.scale.x, t0 = performance.now() };
                    if (T.xr.press != null) T.xr.press[key] = null;
                },
                drag = (S0, key) =>
                {
                    var D = B.drag; if (D == null || D.key != key || S0 == null || S0.o == null || S0.d == null) return;
                    var head = T.headPos(); double dh = head != null ? S0.o.distanceTo(head) - D.hd0 : 0; if (performance.now() - D.t0 < 300) { D.hd0 += dh; dh = 0; }
                    dh = JsMath.abs(dh) < .03 ? 0 : (dh - JsMath.sign(dh) * .03) * 3.2; double dist = clamp(D.dist + dh, .3, 6); var tgt = S0.o.clone().addScaledVector(S0.d, dist).add(D.off); m.scale.setScalar(clamp(D.sc0 * JsMath.pow(dist / D.dist, .85), .4, 6));
                    m.position.lerp(tgt, .5); if (head != null) m.rotation.set(0, JsMath.atan2(-(m.position.x - head.x), -(m.position.z - head.z)), 0, "YXZ");
                },
                up = (S0, key) => { B.drag = null; }
            };
            /* 2D: a vászon a képernyőn */
            B._domMake = () =>
            {
                if (B.dom != null) return; var d = document.createElement("div"); d.className = "zx-board"; d.style.cssText = "position:fixed;inset:0;z-index:85;display:flex;align-items:center;justify-content:center;background:rgba(3,12,26,.35);pointer-events:auto"; // BR2-TODO (2D felület)
                var c = document.createElement("canvas"); c.width = o.w; c.height = o.h; c.style.cssText = "max-width:97vw;max-height:94vh;width:auto;height:auto;border-radius:18px;box-shadow:0 18px 60px rgba(0,0,0,.5);touch-action:manipulation;cursor:pointer"; d.appendChild(c); document.body.appendChild(d); // BR2-TODO (2D felület)
                /* 2026-11-15: alulra dokkolt, átlátszó hátterű tábla (pl. a visszajátszás vezérlője) – a jelenet középen szabadon látszik */
                if (o.dock == "bottom") { d.style["alignItems"] = "flex-end"; d.style["background"] = "transparent"; d.style["pointerEvents"] = "none"; d.style["paddingBottom"] = "max(8px, env(safe-area-inset-bottom))"; c.style["pointerEvents"] = "auto"; c.style["maxWidth"] = "min(97vw, 860px)"; c.style["maxHeight"] = "34vh"; } // BR2-TODO (2D felület)
                // BR2-TODO (2D felület): getBoundingClientRect nincs – a vászon képernyőbeli téglalapja itt (0,0,o.w,o.h)-nak számít
                Func<JsObj, double[]> pos = (e) => { double rl = 0, rt = 0, rw = o.w, rh = o.h; return new[] { (e.num("clientX") - rl) / rw * o.w, (e.num("clientY") - rt) / rh * o.h }; };
                c.addEventListener("pointermove", (e) => { var p = pos(e); B.setHov(B.hit(p[0], p[1])); }); // BR2-TODO (2D felület)
                c.addEventListener("pointerup", (e) => { var p = pos(e); B.click(p[0], p[1]); /* BR2-TODO (2D felület): e.preventDefault() */ }); // BR2-TODO (2D felület)
                d.addEventListener("pointerup", (e) => { if (e["target"] == d && o.outside != null) o.outside(); }); // BR2-TODO (2D felület)
                B.dom = d; B.dcv = c; B.domDraw = () => { var cg = c.getContext("2d"); cg.clearRect(0, 0, o.w, o.h); cg.drawImage(cv, 0, 0); };
            };
            B._place = () =>
            {
                var head = T.headPos() ?? new THREE.Vector3(0, T.headY(), 0); double yaw = T.camYaw() + o.side, d = or_(o.dist, 1.35);
                m.position.set(head.x - JsMath.sin(yaw) * d, head.y + (o.y != null ? o.y.Value : -.12), head.z - JsMath.cos(yaw) * d); m.rotation.set(0, yaw, 0, "YXZ"); m.scale.setScalar(1);
            };
            B._show = (on) =>
            {
                if (on == B.open) { if (on) { B.dirty = 1; if (T.inVR) B.place(); } return; }
                B.open = on;
                if (on) { if (T.inVR) { T.sceneEl.object3D.add(m); T.xr.extra.add(m); B.place(); } else { B.domMake(); B.dom.style.display = "flex"; } B.dirty = 1; if (UIB.list.indexOf(B) < 0) UIB.list.push(B); }
                else { if (m.parent != null) m.parent.remove(m); T.xr.extra.delete(m); try { T.xrForget(m); } catch (Exception) { } if (B.dom != null) B.dom.style.display = "none"; }
            };
            B._tick = (dt) =>
            {
                if (!B.open) return; B.t += dt; if (o.fps != 0) { B.acc = B.acc + dt; if (B.acc > 1 / o.fps) { B.acc = 0; B.dirty = 1; } }
                if (B.dirty != 0) B.draw();
                if (T.inVR && m.parent == null) { T.sceneEl.object3D.add(m); T.xr.extra.add(m); B.place(); }
                if (!T.inVR && m.parent != null) { m.parent.remove(m); T.xr.extra.delete(m); B.domMake(); B.dom.style.display = "flex"; }
            };
            B._destroy = () => { B.show(false); if (B.dom != null) { B.dom.remove(); B.dom = null; } m.geometry.dispose(); m.material.dispose(); tex.dispose(); int k = UIB.list.indexOf(B); if (k >= 0) UIB.list.splice(k, 1); };
            return B;
        }
        public static void uiCloseAll() { UIB.list.slice().forEach((B) => { try { B.destroy(); } catch (Exception) { } }); UIB.list = new List<Board>(); }
        public static void uiTickAll(double dt) { UIB.list.forEach((B) => { try { B.tick(dt); } catch (Exception e) { console.warn("board", e); } }); }
        /* közös fejléc + háttér */
        public static readonly Dictionary<string, Image> UIBG = new Dictionary<string, Image>();
        public static Image uiImg(string src)
        {
            if (UIBG.has(src)) return UIBG[src]; var im = new Image(); im.onload = () => { UIB.list.forEach((B) => { B.dirty = 1; }); }; im.src = src; UIBG[src] = im; return im;
        }
        /* ---------------------------------------------------------------- 2026-11-14: BALATONI TÁBLA-STÍLUS – kötélkeret, kikötői fejléc a Tihanyi-félsziget sziluettjével,
           jelzőzászló-füzér, sötét tókék kártyák aranyszegéllyel, rajzolt ikonok (Quest-en az emoji nem mindig szép) */
        public static string uiLite(string hex, double k) { var c = new THREE.Color(hex); c.lerp(new THREE.Color("#ffffff"), k); return "#" + c.getHexString(); }
        public static readonly string[][] UI_EMO = { new[] { "⛵", "boat" }, new[] { "🌙", "moon" }, new[] { "🏆", "cup" }, new[] { "👥", "people" }, new[] { "⚙", "gear" }, new[] { "🎓", "cap" }, new[] { "‹", "back" }, new[] { "⚓", "anchor" }, new[] { "▶", "play" }, new[] { "↻", "refresh" }, new[] { "↺", "refresh" }, new[] { "✎", "pencil" }, new[] { "📷", "camera" }, new[] { "✓", "check" }, new[] { "◀", "left" }, new[] { "✉", "mail" }, new[] { "⏳", "clock" }, new[] { "✕", "x" }, new[] { "●", "dot" }, new[] { "○", "ring" }, new[] { "🗺", "map" } };
        public static string[] uiEmo(string t)
        {
            foreach (var ek in UI_EMO) { string e = ek[0], k = ek[1]; if (t.startsWith(e)) return new[] { k, t.slice(e.Length).replace(new RegExp("^\\uFE0F"), "").trim() }; }
            if (new RegExp(" ▶$").test(t)) return new[] { "right", t.replace(new RegExp(" ▶$"), "") };
            return null;
        }
        public static void uiIcon(Canvas2D g, string k, double cx, double cy, double s, string col)
        {
            g.save(); g.translate(cx, cy); g.scale(s / 40, s / 40); g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 4; g.lineCap = "round"; g.lineJoin = "round";
            double[][] L(params double[] a) { var r = new double[a.Length / 2][]; for (int i = 0; i < r.Length; i++) r[i] = new[] { a[i * 2], a[i * 2 + 1] }; return r; }
            void P(double[][] pts, bool fill = false) { g.beginPath(); for (int i = 0; i < pts.Length; i++) { if (i != 0) g.lineTo(pts[i][0], pts[i][1]); else g.moveTo(pts[i][0], pts[i][1]); } if (fill) { g.closePath(); g.fill(); } else g.stroke(); }
            if (k == "boat") { P(L(2, -26, 2, 10, 22, 10), true); P(L(-3, -20, -3, 10, -18, 10), true); P(L(-24, 15, 24, 15, 16, 25, -16, 25), true); }
            else if (k == "moon") { g.beginPath(); g.arc(0, 0, 22, .6, TAU - .6 + TAU * 0); g.arc(9, -5, 18, TAU - .9, .9, true); g.fill(); foreach (var xy in L(18, -18, 24, 6)) { g.beginPath(); g.arc(xy[0], xy[1], 2.6, 0, TAU); g.fill(); } }
            else if (k == "cup") { P(L(-18, -24, 18, -24, 14, -2, 4, 6, 4, 14, 12, 20, -12, 20, -4, 14, -4, 6, -14, -2), true); g.lineWidth = 4.5; g.beginPath(); g.arc(-19, -13, 8, JsMath.PI / 2, JsMath.PI * 1.5); g.stroke(); g.beginPath(); g.arc(19, -13, 8, -JsMath.PI / 2, JsMath.PI / 2); g.stroke(); g.fillRect(-15, 21, 30, 6); }
            else if (k == "people") { foreach (var xy in L(-11, 1, 11, 1)) { var x = xy[0]; g.beginPath(); g.arc(x, -12, 8, 0, TAU); g.fill(); g.beginPath(); g.arc(x, 22, 15, JsMath.PI, TAU); g.fill(); } }
            else if (k == "gear") { for (int i = 0; i < 8; i++) { g.save(); g.rotate(i * JsMath.PI / 4); g.fillRect(-5, -27, 10, 12); g.restore(); } g.beginPath(); g.arc(0, 0, 18, 0, TAU); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.fill(); }
            else if (k == "cap") { P(L(-26, -6, 0, -18, 26, -6, 0, 6), true); P(L(-14, 0, -14, 13, 0, 20, 14, 13, 14, 0, 0, 6), true); g.lineWidth = 3; P(L(22, -4, 22, 14)); }
            else if (k == "back" || k == "left") { g.lineWidth = 6; P(L(8, -18, -10, 0, 8, 18)); if (k == "back") P(L(-10, 0, 22, 0)); }
            else if (k == "right") { g.lineWidth = 6; P(L(-8, -18, 10, 0, -8, 18)); }
            else if (k == "anchor") { g.lineWidth = 5; g.beginPath(); g.arc(0, -19, 6, 0, TAU); g.stroke(); P(L(0, -13, 0, 22)); P(L(-12, -5, 12, -5)); g.beginPath(); g.arc(0, 4, 20, JsMath.PI * .15, JsMath.PI * .85); g.stroke(); P(L(-21, 2, -19, 12, -12, 8)); P(L(21, 2, 19, 12, 12, 8)); }
            else if (k == "play") P(L(-12, -20, 20, 0, -12, 20), true);
            else if (k == "refresh") { g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 18, -.3, JsMath.PI * 1.55); g.stroke(); P(L(10, -24, 20, -12, 6, -8), true); }
            else if (k == "pencil") { g.save(); g.rotate(-JsMath.PI / 4); g.fillRect(-6, -22, 12, 34); P(L(-6, 14, 6, 14, 0, 26), true); g.restore(); }
            else if (k == "camera") { g.fillRect(-24, -12, 48, 30); g.fillRect(-10, -19, 20, 8); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(0, 3, 10, 0, TAU); g.fill(); g.globalCompositeOperation = "source-over"; g.beginPath(); g.arc(0, 3, 6, 0, TAU); g.fill(); }
            else if (k == "check") { g.lineWidth = 7; P(L(-18, 0, -5, 14, 20, -14)); }
            else if (k == "mail") { g.lineWidth = 4; g.strokeRect(-22, -14, 44, 30); P(L(-22, -14, 0, 4, 22, -14)); }
            else if (k == "clock") { g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 20, 0, TAU); g.stroke(); P(L(0, -12, 0, 0, 10, 6)); }
            else if (k == "x") { g.lineWidth = 6; P(L(-15, -15, 15, 15)); P(L(15, -15, -15, 15)); }
            else if (k == "dot") { g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.fill(); }
            else if (k == "ring") { g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.stroke(); }
            else if (k == "map") { P(L(-24, -16, -8, -22, 8, -16, 24, -22, 24, 18, 8, 24, -8, 18, -24, 24), true); g.globalCompositeOperation = "destination-out"; g.lineWidth = 2.5; P(L(-8, -22, -8, 18)); P(L(8, -16, 8, 24)); }
            else if (k == "wind") { g.lineWidth = 4.5; g.beginPath(); g.moveTo(-24, -8); g.lineTo(10, -8); g.arc(10, -15, 7, JsMath.PI / 2, -JsMath.PI * .7, true); g.stroke(); g.beginPath(); g.moveTo(-24, 4); g.lineTo(16, 4); g.arc(16, 12, 8, -JsMath.PI / 2, JsMath.PI * .7); g.stroke(); P(L(-24, 15, 0, 15)); }
            else if (k == "storm") { g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.fill(); for (int i = 0; i < 8; i++) { g.save(); g.rotate(i * JsMath.PI / 4); g.fillRect(-2, -26, 4, 8); g.restore(); } }
            else if (k == "user") { g.beginPath(); g.arc(0, -10, 11, 0, TAU); g.fill(); g.beginPath(); g.arc(0, 26, 22, JsMath.PI, TAU); g.fill(); }
            g.restore();
        }
        /* a fejléc alján: a Tihanyi-félsziget sziluettje az apátság két tornyával, vitorlák a vízen */
        public static void uiPanorama(Canvas2D g, double x, double y, double w, double h)
        {
            g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
            Action<string, double, double, double, double> hill = (col, amp, @base, f, ph) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + h); for (int i = 0; i <= 80; i++) { double u = i / 80.0, yy = y + h - @base - amp * (JsMath.sin(u * f + ph) * .5 + .5) * JsMath.sin(JsMath.PI * JsMath.min(1, u * 1.1)); g.lineTo(x + u * w, yy); } g.lineTo(x + w, y + h); g.closePath(); g.fill(); };
            hill("rgba(70,120,150,.35)", h * .55, h * .1, 5, 1); hill("rgba(36,86,112,.55)", h * .38, h * .06, 7.5, 2.2);
            /* a félsziget a jobb oldalon, rajta az apátság */
            double px = x + w * .72, py = y + h; g.fillStyle = "rgba(18,58,80,.85)"; g.beginPath(); g.moveTo(px - w * .2, py); g.quadraticCurveTo(px - w * .08, py - h * .62, px, py - h * .64); g.quadraticCurveTo(px + w * .1, py - h * .6, px + w * .2, py); g.fill();
            Action<double> ab = (dx) => { g.fillRect(px + dx - 3, py - h * .64 - 26, 6, 26); g.beginPath(); g.arc(px + dx, py - h * .64 - 27, 3.6, 0, TAU); g.fill(); g.fillRect(px + dx - .8, py - h * .64 - 38, 1.6, 9); }; ab(-6); ab(6); g.fillRect(px - 9, py - h * .64 - 14, 18, 14);
            /* vitorlák */
            foreach (var uk in new[] { new[] { .14, 1 }, new[] { .31, .8 }, new[] { .5, 1.1 }, new[] { .88, .7 } })
            {
                double u = uk[0], k = uk[1], bx = x + w * u, by = y + h - 4; g.fillStyle = "rgba(255,255,255,.75)"; g.beginPath(); g.moveTo(bx, by - 30 * k); g.lineTo(bx + 14 * k, by - 4); g.lineTo(bx, by - 4); g.fill(); g.beginPath(); g.moveTo(bx - 2, by - 26 * k); g.lineTo(bx - 10 * k, by - 4); g.lineTo(bx - 2, by - 4); g.fill(); g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(bx - 10 * k, by - 3, 24 * k, 3);
            }
            g.restore();
        }
        public static void uiFrame(Board B, Canvas2D g, string title, string sub)
        {
            double w = B.o.w, h = B.o.h; var im = uiImg("img/kapitanyi-hatter.jpg"); const double HH = 134;
            uiRR(g, 0, 0, w, h, 34); g.save(); g.clip();
            if (im.complete && im.naturalWidth != 0) { double k = JsMath.max(w / im.naturalWidth, h / im.naturalHeight); g.drawImage(im, (w - im.naturalWidth * k) / 2, (h - im.naturalHeight * k) / 2, im.naturalWidth * k, im.naturalHeight * k); } else { g.fillStyle = "#0e3a5a"; g.fillRect(0, 0, w, h); }
            var sh = g.createLinearGradient(0, 0, 0, h); sh.addColorStop(0, "rgba(5,22,44,.62)"); sh.addColorStop(.5, "rgba(6,34,60,.52)"); sh.addColorStop(1, "rgba(4,20,40,.74)"); g.fillStyle = sh; g.fillRect(0, 0, w, h);
            /* fejléc */
            var hg = g.createLinearGradient(0, 0, 0, HH); hg.addColorStop(0, "rgba(5,20,42,.97)"); hg.addColorStop(1, "rgba(10,52,86,.93)"); g.fillStyle = hg; g.fillRect(0, 0, w, HH); uiPanorama(g, 0, HH - 58, w, 58);
            var gl = g.createLinearGradient(0, 0, w, 0); gl.addColorStop(0, "rgba(212,161,58,0)"); gl.addColorStop(.15, "#d4a13a"); gl.addColorStop(.85, "#d4a13a"); gl.addColorStop(1, "rgba(212,161,58,0)"); g.fillStyle = gl; g.fillRect(0, HH, w, 3);
            /* jelzőzászló-füzér a két felső sarokban (a nemzetközi jelzőzászlók színei) */
            var FL = new[] { new[] { "#d61f26", "#fff" }, new[] { "#ffd21a", "#0b3a8a" }, new[] { "#0b3a8a", "#fff" }, new[] { "#fff", "#d61f26" }, new[] { "#1e8e4f", "#fff" }, new[] { "#ffd21a", "#d61f26" } };
            foreach (var xs in new[] { new double[] { 24, 1 }, new double[] { w - 24, -1 } })
            {
                double x0 = xs[0], sd = xs[1]; g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, 30); g.quadraticCurveTo(x0 + sd * 120, 62, x0 + sd * 250, 34); g.stroke();
                for (int i = 0; i < 7; i++) { double u = (i + .5) / 7, fx = x0 + sd * 250 * u, fy = 30 + (62 - 30) * 2 * u * (1 - u) * 1.9 - 4 * u; var f = FL[i % FL.Length]; g.fillStyle = f[0]; g.beginPath(); g.moveTo(fx - 12, fy); g.lineTo(fx + 12, fy); g.lineTo(fx, fy + 30); g.fill(); g.fillStyle = f[1]; g.beginPath(); g.moveTo(fx - 5, fy + 1); g.lineTo(fx + 5, fy + 1); g.lineTo(fx, fy + 13); g.fill(); }
            }
            g.restore();
            /* kötélkeret */
            uiRR(g, 4, 4, w - 8, h - 8, 31); g.lineWidth = 9; g.strokeStyle = "#a07a42"; g.stroke(); g.save(); uiRR(g, 4, 4, w - 8, h - 8, 31); g.lineWidth = 9; g.setLineDash(6, 6); g.strokeStyle = "#e3c48a"; g.stroke(); g.restore();
            uiRR(g, 12, 12, w - 24, h - 24, 25); g.lineWidth = 1.5; g.strokeStyle = "rgba(255,230,170,.45)"; g.stroke();
            g.fillStyle = "rgba(255,255,255,.4)"; uiRR(g, w / 2 - 70, 15, 140, 9, 5); g.fill();   /* fogó (VR-ben itt lehet megfogni) */
            string t = Js.str(title), ic = null; var em = uiEmo(t); if (em != null) { ic = em[0]; t = em[1]; }
            g.font = "800 52px Georgia, \"Noto Serif\", serif"; var fs = uiFit(g, t, w - 640, 52, 800); g.font = $"800 {Js.str(fs)}px Georgia, \"Noto Serif\", serif"; var tw = g.measureText(t).width;
            g.textAlign = "center"; g.fillStyle = "rgba(0,0,0,.45)"; g.fillText(t, w / 2 + 2, 74); var tg = g.createLinearGradient(0, 30, 0, 80); tg.addColorStop(0, "#fff1c4"); tg.addColorStop(1, "#e2b04a"); g.fillStyle = tg; g.fillText(t, w / 2, 72);
            if (ic != null) uiIcon(g, ic, w / 2 - tw / 2 - 40, 55, 40, "#f2c14e");
            if (Js.truthy(sub)) { g.fillStyle = "#e8f2fb"; uiFit(g, sub, w - 560, 25, 600); g.fillText(sub, w / 2, 108); }
            g.textAlign = "left";
        }
        public static void uiCard(Canvas2D g, double x, double y, double w, double h, JsObj o = null)
        {
            o = o ?? new JsObj(); g.save(); g.shadowColor = "rgba(0,0,0,.4)"; g.shadowBlur = 18; g.shadowOffsetY = 6; uiRR(g, x, y, w, h, 22); g.fillStyle = o.str("bg") ?? "rgba(5,24,48,.86)"; g.fill(); g.restore();
            g.save(); uiRR(g, x, y, w, h, 22); g.clip(); var ac = g.createLinearGradient(x, 0, x + w, 0); ac.addColorStop(0, "#d4a13a"); ac.addColorStop(.5, "#f6d27a"); ac.addColorStop(1, "#d4a13a"); g.fillStyle = ac; g.fillRect(x, y, w, 5);
            g.strokeStyle = "rgba(120,180,220,.07)"; g.lineWidth = 2; for (double yy = y + h - 10; yy > y + h - 60; yy -= 14) { g.beginPath(); for (double xx = 0; xx <= w; xx += 10) { var q = yy + JsMath.sin(xx / 30 + yy) * 3; if (xx != 0) g.lineTo(x + xx, q); else g.moveTo(x, q); } g.stroke(); }
            g.restore();
            uiRR(g, x + .5, y + .5, w - 1, h - 1, 22); g.lineWidth = 1.6; g.strokeStyle = "rgba(255,226,160,.38)"; g.stroke();
        }
        public static void uiH(Canvas2D g, string t, double x, double y, string ic = null, double mw = 0)
        {
            if (ic != null) { g.fillStyle = "rgba(242,193,78,.16)"; g.beginPath(); g.arc(x + 17, y - 10, 19, 0, TAU); g.fill(); uiIcon(g, ic, x + 17, y - 10, 22, "#f2c14e"); x += 46; }
            g.fillStyle = "#f2c14e"; uiFit(g, t, or_(mw, 640) - (ic != null ? 46 : 0), 29, 800); g.fillText(t, x, y); var tw = g.measureText(t).width; g.fillStyle = "rgba(242,193,78,.35)"; g.fillRect(x, y + 8, JsMath.min(tw, 420), 2);
        }
        /* címke-chip (pl. viharjelzés medencénként) */
        public static void uiChip(Canvas2D g, double x, double y, double w, double h, string txt, string col, bool on)
        {
            uiRR(g, x, y, w, h, h / 2); g.fillStyle = "rgba(255,255,255,.08)"; g.fill(); g.lineWidth = 1.5; g.strokeStyle = "rgba(255,255,255,.25)"; g.stroke();
            g.fillStyle = on ? col : "rgba(255,255,255,.18)"; g.beginPath(); g.arc(x + h / 2, y + h / 2, h * .28, 0, TAU); g.fill(); if (on) { g.fillStyle = col.replace(")", ",.3)").replace("rgb", "rgba"); g.beginPath(); g.arc(x + h / 2, y + h / 2, h * .46, 0, TAU); g.fill(); }
            g.fillStyle = "#fff"; uiFit(g, txt, w - h - 12, h * .42, 700); g.textBaseline = "middle"; g.fillText(txt, x + h, y + h / 2 + 1); g.textBaseline = "alphabetic";
        }

        /* ---------------------------------------------------------------- PONTOZÁS (RRS A függelék, alacsony pontszámú rendszer) */
        public static VrSeries vrSeriesLoad()
        {
            try { var s = JSON.parse<VrSeries>(localStorage.getItem("zephyr-sorozat") ?? "null"); if (s != null && s.races != null) return s; } catch (Exception) { }
            return new VrSeries { races = new List<VrSeriesRace>(), done = false, id = Date.now() };
        }
        public static void vrSeriesSave()
        {
            if (VRR.series != null && VRR.series.mix) return;
            try { localStorage.setItem("zephyr-sorozat", JSON.stringify(VRR.series)); } catch (Exception) { }
            try { acctSync(); } catch (Exception) { }   /* vegyes flotta: nem mentjük, független mindentől */
        }
        public static void vrSeriesAdd()
        {
            var S = VRR; if (S.series == null || S.series.done) S.series = new VrSeries { races = new List<VrSeriesRace>(), done = false, id = Date.now() };
            int entries = 1 + S.riv.Count; var rows = new List<VrSeriesRow>(); int place = 0;
            S.res.forEach((q) =>
            {
                bool voidAI = q.truthy("ai") && q.truthy("human"); double pts; string code = q.truthy("code") ? q.str("code") : "";
                if (q.truthy("dnf") || voidAI) { pts = entries + 1; code = voidAI ? "DNC" : or_(code, "DNF"); } else { place++; pts = place; }
                rows.push(new VrSeriesRow { n = q.truthy("me") ? S.meName : q.str("n"), me = q.truthy("me"), pts = pts, place = q.truthy("dnf") || voidAI ? 0 : place, code = code, t = q.num("t"), est = q.truthy("est"), ai = q.truthy("ai"), human = q.truthy("human") });
            });
            { var nm = S.meName; if (!rows.some((r) => r.n == nm)) rows.push(new VrSeriesRow { n = nm, me = true, pts = entries + 1, place = 0, code = "DNS" }); }
            foreach (var o in S.riv) { var nm = o.o.name; if (!rows.some((r) => r.n == nm)) rows.push(new VrSeriesRow { n = nm, me = false, pts = entries + 1, place = 0, code = "DNS" }); }
            S.series.races.push(new VrSeriesRace { lvl = S.lvl, venue = S.venue != null ? S.venue.n : "", course = S.C.name, cls = S.cls.id, rows = rows, fouls = (S.fouls ?? new List<VrFoul>()).slice(0, 12).map((f) => (JsObj)JSON.parse(JSON.stringify(f))) });
            if (!S.series.mix)
            {
                var me = rows.find((q) => q.me);
                try { acctLogRace(JsObj.of("t", Date.now(), "lvl", S.lvl, "palya", S.C.name, "hely", S.venue != null ? S.venue.n : "", "hajo", S.cls.id, "helyezes", me != null ? me.place : 0, "pont", me != null ? me.pts : 0, "ido", me != null && Js.truthy(me.t) ? JsMath.round(me.t) : 0)); } catch (Exception) { }
            }
            if (S.series.races.Count >= or_(S.series.n, 5)) { S.series.done = true; S.series.final = vrSeriesTable(S.series); if (!S.series.mix && or_(S.series.n, 5) >= 3) vrTrophyAward(S.series.final); }   /* vegyes flottánál / egy futamnál nincs serleg */
            vrSeriesSave();
        }
        public static List<VrSeriesTotal> vrSeriesTable(VrSeries ser)
        {
            var tot = new Dictionary<string, VrSeriesTotal>();
            ser.races.forEach((r, ri) => r.rows.forEach((q) =>
            {
                var key = q.me ? "__me" : q.n; var e = tot.get(key); if (e == null) { e = new VrSeriesTotal { n = q.n, me = q.me, pts = new List<double>(), sum = 0 }; tot[key] = e; }
                while (e.pts.Count <= ri) e.pts.Add(double.NaN);   /* JS ritka tömb: a hiányzó elem NaN */
                e.pts[ri] = q.pts; e.sum += q.pts; e.n = q.n;
            }));
            const int E = 1 + 3;
            JsObject.values(tot).forEach((e) => { for (int i = 0; i < ser.races.Count; i++) { while (e.pts.Count <= i) e.pts.Add(double.NaN); if (double.IsNaN(e.pts[i])) { e.pts[i] = E + 1; e.sum += E + 1; } } });
            var arr = JsObject.values(tot);
            arr.sort((a, b) =>
            {
                if (a.sum != b.sum) return a.sum - b.sum;
                var sa = a.pts.slice().sort((x, y) => x - y); var sb = b.pts.slice().sort((x, y) => x - y);
                for (int i = 0; i < sa.Count; i++) if (sa[i] != sb[i]) return sa[i] - sb[i];
                for (int i = a.pts.Count - 1; i >= 0; i--) if (a.pts[i] != b.pts[i]) return a.pts[i] - b.pts[i];
                return 0;
            });
            return arr;
        }
        public static List<VrTrophy> vrTrophies()
        {
            try { var s = localStorage.getItem("zephyr-trofeak") ?? "[]"; var t = JSON.parse(s); return JsArray.isArray(t) ? JSON.parse<List<VrTrophy>>(s) : new List<VrTrophy>(); } catch (Exception) { return new List<VrTrophy>(); }
        }
        public static void vrTrophyAward(List<VrSeriesTotal> tab)
        {
            var S = VRR; var list = vrTrophies(); var d = DateTime.Now; var ds = $"{d.Year}. {Js.str(d.Month).padStart(2, "0")}. {Js.str(d.Day).padStart(2, "0")}.";
            tab.slice(0, 3).forEach((e, i) => { list.push(new VrTrophy { name = e.n.replace(" (te)", ""), me = e.me, place = i + 1, total = e.sum, date = ds, cls = S.cls.n, photo = e.me && S.prof != null && Js.truthy(S.prof.photo) ? S.prof.photo : "" }); });
            try { localStorage.setItem("zephyr-trofeak", JSON.stringify(list.slice(-60))); }
            catch (Exception) { try { localStorage.setItem("zephyr-trofeak", JSON.stringify(list.slice(-60).map((q) => { var c = q.copy(); c.photo = ""; return c; }))); } catch (Exception) { } }
        }
        /* serleg rajza a vásznon (arany / ezüst / bronz) */
        public static void uiCup(Canvas2D g, double x, double y, double s, int place)
        {
            var c = place == 1 ? new[] { "#ffe08a", "#d4a13a", "#8a6414" } : place == 2 ? new[] { "#f4f6f8", "#b8c0c8", "#6d7680" } : new[] { "#f2c39a", "#c07a3e", "#6e3f17" };
            var gr = g.createLinearGradient(x - s * .5, 0, x + s * .5, 0); gr.addColorStop(0, c[2]); gr.addColorStop(.35, c[0]); gr.addColorStop(.6, c[1]); gr.addColorStop(1, c[2]); g.fillStyle = gr;
            g.beginPath(); g.moveTo(x - s * .42, y - s * .9); g.quadraticCurveTo(x - s * .42, y - s * .25, x - s * .08, y - s * .12); g.lineTo(x - s * .06, y + s * .15); g.lineTo(x - s * .26, y + s * .3); g.lineTo(x + s * .26, y + s * .3); g.lineTo(x + s * .06, y + s * .15); g.lineTo(x + s * .08, y - s * .12); g.quadraticCurveTo(x + s * .42, y - s * .25, x + s * .42, y - s * .9); g.closePath(); g.fill();
            g.lineWidth = s * .07; g.strokeStyle = c[1]; foreach (var sd in new[] { -1, 1 }) { g.beginPath(); g.arc(x + sd * s * .44, y - s * .62, s * .17, sd > 0 ? -JsMath.PI / 2 : JsMath.PI / 2, sd > 0 ? JsMath.PI / 2 : JsMath.PI * 1.5, sd < 0); g.stroke(); }
            g.fillStyle = "#3a2a1a"; g.fillRect(x - s * .34, y + s * .3, s * .68, s * .2); g.fillStyle = c[0]; g.font = $"900 {Js.str(s * .16)}px {UIF}"; g.textAlign = "center"; g.fillText(Js.str(place), x, y + s * .46); g.textAlign = "left";
            g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(x - s * .2, y - s * .62, s * .05, s * .2, -.2, 0, TAU); g.fill();
        }

        /* ---------------------------------------------------------------- PÁLYAMODELL (tervrajz + forgó 3D) a vásznon */
        public static List<CourseLeg> vrCourseLegs(VrCourse C)
        {
            var lm = new VrPt { x = 0, z = 0 }; var fm = C.fin != null ? new VrPt { x = (C.fin.a.x + C.fin.b.x) / 2, z = (C.fin.a.z + C.fin.b.z) / 2 } : lm;
            var pts = new List<VrPt> { lm }.concat(C.marks, new List<VrPt> { fm }); double up = (VRR.cls ?? BOATCLS.get("zephyr")).up; var @out = new List<CourseLeg>();
            for (int i = 0; i + 1 < pts.Count; i++)
            {
                var a = pts[i]; var b = pts[i + 1]; double d = JsMath.hypot(b.x - a.x, b.z - a.z), brg = JsMath.atan2(b.x - a.x, -(b.z - a.z)), twa = JsMath.abs(wrapA(brg - C.wf)) * R2D;
                @out.push(new CourseLeg { a = a, b = b, d = d, brg = brg, twa = twa, kind = twa < up + 2 ? "cirkálás (szél ellen, fordulókkal)" : twa > 150 ? "hátszél (perdülésekkel, spinakkerrel)" : twa > 110 ? "bővszél (spinakker)" : twa > 70 ? "félszél" : "élesszél", path = vrLegPath(a, b, C.wf) });
            }
            return @out;
        }
        public static void drawCoursePlan(Canvas2D g, VrCourse C, double x, double y, double w, double h, double t)
        {
            var legs = vrCourseLegs(C); var pts = new List<VrPt> { new VrPt { x = 0, z = 0 } }.concat(C.marks, new List<VrPt> { C.line.a, C.line.b }, C.fin != null ? new List<VrPt> { C.fin.a, C.fin.b } : new List<VrPt>());
            double x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; pts.forEach((p) => { x0 = JsMath.min(x0, p.x); x1 = JsMath.max(x1, p.x); z0 = JsMath.min(z0, p.z); z1 = JsMath.max(z1, p.z); });
            legs.forEach((l) => l.path.forEach((p) => { x0 = JsMath.min(x0, p.x); x1 = JsMath.max(x1, p.x); z0 = JsMath.min(z0, p.z); z1 = JsMath.max(z1, p.z); }));
            /* a pályát úgy forgatjuk, hogy a szél felülről fújjon (a tervrajz szabványos nézete) */
            double ca = JsMath.cos(C.wf), sa = JsMath.sin(C.wf);   /* a szél felülről fúj (a tervrajz szabványos nézete) */
            Func<VrPt, VrPt> R = (p) => new VrPt { x = p.x * ca + p.z * sa, z = -p.x * sa + p.z * ca };
            double rx0 = 1e9, rx1 = -1e9, rz0 = 1e9, rz1 = -1e9; pts.concat(legs.map((l) => l.path).ToArray()).forEach((p) => { var q = R(p); rx0 = JsMath.min(rx0, q.x); rx1 = JsMath.max(rx1, q.x); rz0 = JsMath.min(rz0, q.z); rz1 = JsMath.max(rz1, q.z); });
            double pad = 46, k = JsMath.min((w - pad * 2) / JsMath.max(1, rx1 - rx0), (h - pad * 2) / JsMath.max(1, rz1 - rz0)), cx = x + w / 2 - (rx0 + rx1) / 2 * k, cz = y + h / 2 - (rz0 + rz1) / 2 * k;
            Func<VrPt, double[]> P = (p) => { var q = R(p); return new[] { cx + q.x * k, cz + q.z * k }; };
            /* víz + rács */
            uiRR(g, x, y, w, h, 18); var wg = g.createLinearGradient(x, y, x, y + h); wg.addColorStop(0, "#0d4a63"); wg.addColorStop(1, "#0a3a52"); g.fillStyle = wg; g.fill();
            g.save(); uiRR(g, x, y, w, h, 18); g.clip(); g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1; double step = 50 * k;
            for (double gx = cx % step; gx < x + w; gx += step) { g.beginPath(); g.moveTo(gx, y); g.lineTo(gx, y + h); g.stroke(); }
            for (double gz = cz % step; gz < y + h; gz += step) { g.beginPath(); g.moveTo(x, gz); g.lineTo(x + w, gz); g.stroke(); }
            /* ajánlott útvonal (a cirkálás cikcakkja) és a szakaszok */
            legs.forEach((l, i) =>
            {
                g.strokeStyle = "rgba(255,209,102,.9)"; g.lineWidth = 4; g.setLineDash(l.path.Count > 2 ? new double[] { 14, 10 } : new double[0]); g.beginPath(); l.path.forEach((p, j) => { var q = P(p); if (j != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke(); g.setLineDash(new double[0]);
                var a = P(l.a); var b = P(l.b); double mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; g.fillStyle = "rgba(4,18,40,.85)"; uiRR(g, mx - 52, my - 17, 104, 34, 10); g.fill(); g.fillStyle = "#fff"; g.font = $"800 22px {UIF}"; g.textAlign = "center"; g.fillText($"{i + 1}. {Js.str(JsMath.round(l.d))} m", mx, my + 8); g.textAlign = "left";
            });
            /* kis hajó végigfut a pályán (animáció) */
            {
                var all = new List<VrPt[]>(); legs.forEach((l) => { for (int j = 0; j + 1 < l.path.Count; j++) all.push(new[] { l.path[j], l.path[j + 1] }); });
                var Ls = all.map((s) => JsMath.hypot(s[1].x - s[0].x, s[1].z - s[0].z)); double tot = Ls.reduce((a2, b2) => a2 + b2, 0.0); double u = ((t * .08) % 1) * tot; int si = 0; while (si < Ls.Count - 1 && u > Ls[si]) { u -= Ls[si]; si++; }
                var s0 = all[si]; double f = Ls[si] != 0 ? u / Ls[si] : 0; var p = new VrPt { x = s0[0].x + (s0[1].x - s0[0].x) * f, z = s0[0].z + (s0[1].z - s0[0].z) * f }; var q = P(p); var q2 = P(s0[1]); double an = JsMath.atan2(q2[1] - q[1], q2[0] - q[0]);
                g.save(); g.translate(q[0], q[1]); g.rotate(an + JsMath.PI / 2); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(8, 0, 6, 12); g.lineTo(-6, 12); g.quadraticCurveTo(-8, 0, 0, -14); g.fill(); g.fillStyle = "#c8102e"; g.beginPath(); g.moveTo(0, -10); g.lineTo(9, 6); g.lineTo(0, 4); g.fill(); g.restore();
            }
            /* rajt-/célkapu */
            if (C.fin != null) { var a = P(C.fin.a); var b = P(C.fin.b); g.strokeStyle = "#ffd21a"; g.lineWidth = 5; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); foreach (var q in new[] { a, b }) { g.fillStyle = "#ffd21a"; g.beginPath(); g.arc(q[0], q[1], 7, 0, TAU); g.fill(); } g.fillStyle = "#ffd21a"; g.font = "800 20px system-ui"; g.textAlign = "center"; g.fillText("CÉL", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 12); }
            {
                var a = P(C.line.a); var b = P(C.line.b); g.strokeStyle = "#7CFC9A"; g.lineWidth = 4; g.setLineDash(8, 8); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.setLineDash(new double[0]);
                g.fillStyle = "#ff7a00"; g.beginPath(); g.arc(a[0], a[1], 10, 0, TAU); g.fill(); g.fillStyle = "#e9eef2"; uiRR(g, b[0] - 14, b[1] - 8, 28, 16, 4); g.fill(); g.fillStyle = "#7CFC9A"; g.font = $"800 22px {UIF}"; g.textAlign = "center"; g.fillText("RAJT / CÉL", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 34); g.textAlign = "left";
            }
            /* bóják a kerülés irányával (bal kéz felől = felülről nézve az óramutatóval ellentétesen) */
            C.marks.forEach((m, i) =>
            {
                var q = P(m);
                /* 2026-11-15: kapu = két sárgászöld bója, köztük vonal; jobb kéz felőli jel = zöld, az óramutató járásával egyező ív (05zb) */
                if (m.gate != null && m.gate["a"] != null)
                {
                    var a = P(gatePt(m.gate["a"])); var b = P(gatePt(m.gate["b"])); g.strokeStyle = "#7dffb0"; g.lineWidth = 4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
                    foreach (var p2 in new[] { a, b }) { g.fillStyle = "#e9f23a"; g.beginPath(); g.arc(p2[0], p2[1], 9, 0, TAU); g.fill(); g.lineWidth = 2.5; g.strokeStyle = "#fff"; g.stroke(); }
                    g.fillStyle = "#7dffb0"; g.font = $"900 17px {UIF}"; g.textAlign = "center"; g.fillText($"{i + 1}. KAPU", q[0], q[1] - 14); g.textAlign = "left"; return;
                }
                bool stb = m.sd == -1; string ac = stb ? "#3ddc84" : "#ffe14d";
                g.fillStyle = i == C.marks.Count - 1 && C.marks.Count > 2 ? "#ffd166" : "#ff7a00"; g.beginPath(); g.arc(q[0], q[1], 13, 0, TAU); g.fill(); g.lineWidth = stb ? 5 : 3; g.strokeStyle = stb ? "#3ddc84" : "#fff"; g.stroke();
                g.fillStyle = "#14161b"; g.font = $"900 17px {UIF}"; g.textAlign = "center"; g.fillText(Js.str(i + 1), q[0], q[1] + 6); if (Js.truthy(m.nm)) { g.fillStyle = "#ffd166"; g.font = $"800 16px {UIF}"; g.fillText(m.nm, q[0], q[1] - 38); } g.textAlign = "left";
                g.strokeStyle = ac; g.lineWidth = 3.5; double r0 = 30, a0 = stb ? -t * 1.2 : t * 1.2, ae = a0 + (stb ? 1 : -1) * JsMath.PI * 1.4; g.beginPath(); g.arc(q[0], q[1], r0, a0, ae, !stb); g.stroke(); g.fillStyle = ac; g.beginPath();
                double hx = q[0] + JsMath.cos(ae) * r0, hy = q[1] + JsMath.sin(ae) * r0, tx = (stb ? -1 : 1) * JsMath.sin(ae), ty = (stb ? 1 : -1) * JsMath.cos(ae); g.moveTo(hx + tx * 12, hy + ty * 12); g.lineTo(hx - ty * 8, hy + tx * 8); g.lineTo(hx + ty * 8, hy - tx * 8); g.fill();
            });
            /* szélnyíl (felülről fúj) */
            { double wx = x + w - 70, wy = y + 60; g.fillStyle = "#58c7ff"; g.font = $"900 22px {UIF}"; g.textAlign = "center"; g.fillText("SZÉL", wx, wy - 18); g.strokeStyle = "#58c7ff"; g.lineWidth = 6; g.beginPath(); g.moveTo(wx, wy - 6); g.lineTo(wx, wy + 52); g.stroke(); g.beginPath(); g.moveTo(wx - 14, wy + 40); g.lineTo(wx, wy + 62); g.lineTo(wx + 14, wy + 40); g.fill(); g.textAlign = "left"; }
            { g.fillStyle = "rgba(255,255,255,.75)"; g.font = $"700 18px {UIF}"; double sm = 50 * k; g.fillRect(x + 24, y + h - 30, sm, 4); g.fillText("50 m", x + 30 + sm, y + h - 22); }
            g.restore();
        }
        /* „3D” pályamodell: perspektivikusan rajzolt víztábla, forogva, rajta bóják (hengerek), a kapu, az útvonal szalagja és a kis hajó */
        public static void drawCourse3D(Canvas2D g, VrCourse C, double x, double y, double w, double h, double t)
        {
            uiRR(g, x, y, w, h, 18); var sk = g.createLinearGradient(x, y, x, y + h); sk.addColorStop(0, "#8cc3e8"); sk.addColorStop(.42, "#d8ecf6"); sk.addColorStop(.43, "#2c7c92"); sk.addColorStop(1, "#0d4a63"); g.fillStyle = sk; g.fill();
            g.save(); uiRR(g, x, y, w, h, 18); g.clip();
            var legs = vrCourseLegs(C); var all = new List<VrPt> { new VrPt { x = 0, z = 0 } }.concat(C.marks); double R0 = 50; all.concat(legs.map((l) => l.path).ToArray()).forEach((p) => { R0 = JsMath.max(R0, JsMath.hypot(p.x, p.z)); });
            double yaw = t * .25, cy = JsMath.cos(yaw), sy = JsMath.sin(yaw), el = .7, D = 2.15, f = w * 1.75;
            Func<VrPt, double, double[]> pr = (p, hgt) => { double X = (p.x * cy - p.z * sy) / R0, Z = -(p.x * sy + p.z * cy) / R0, Y = or_(hgt, 0) / R0, Yp = Y * JsMath.cos(el) + Z * JsMath.sin(el), Zp = -Y * JsMath.sin(el) + Z * JsMath.cos(el) + D; return new[] { x + w / 2 + X / Zp * f, y + h * .6 - Yp / Zp * f, Zp }; };
            /* a víz korongja és gyűrűi */
            for (double r = 1; r >= .25; r -= .25) { g.strokeStyle = $"rgba(255,255,255,{Js.str(.08 + (1 - r) * .05)})"; g.lineWidth = 1.5; g.beginPath(); for (int k = 0; k <= 48; k++) { double a = k / 48.0 * TAU; var q = pr(new VrPt { x = JsMath.cos(a) * R0 * r * 1.15, z = JsMath.sin(a) * R0 * r * 1.15 }, 0); if (k != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.stroke(); }
            /* útvonal-szalag */
            g.strokeStyle = "rgba(255,209,102,.95)"; g.lineWidth = 4; legs.forEach((l) => { g.beginPath(); l.path.forEach((p, j) => { var q = pr(p, 0); if (j != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke(); });
            /* kapu */
            if (C.fin != null) { var a = pr(C.fin.a, 0); var b = pr(C.fin.b, 0); g.strokeStyle = "#ffd21a"; g.lineWidth = 4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
            { var a = pr(C.line.a, 0); var b = pr(C.line.b, 0); g.strokeStyle = "#7CFC9A"; g.setLineDash(6, 6); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.setLineDash(new double[0]); }
            /* bóják hengerként, távolság szerint rendezve */
            var items = C.marks.map((m, i) => (m: (VrPt)m, i: i, z: pr(m, 0)[2])).concat(new List<(VrPt m, int i, double z)> { (C.line.a, -1, pr(C.line.a, 0)[2]), (C.line.b, -2, pr(C.line.b, 0)[2]) }).sort((a, b) => b.z - a.z);
            items.forEach((it) =>
            {
                var m = it.m; int i = it.i; var b0 = pr(m, 0); var b1 = pr(m, R0 * .09); double r = JsMath.max(4, 10 / b0[2]);
                g.fillStyle = i == -2 ? "#e9eef2" : i < 0 ? "#ff7a00" : i == C.marks.Count - 1 && C.marks.Count > 2 ? "#ffd166" : "#ff7a00"; g.fillRect(b1[0] - r, b1[1], r * 2, b0[1] - b1[1]); g.beginPath(); g.ellipse(b1[0], b1[1], r, r * .4, 0, 0, TAU); g.fill();
                if (i >= 0) { g.fillStyle = "#fff"; g.font = $"900 {Js.str(JsMath.round(r * 1.7))}px {UIF}"; g.textAlign = "center"; g.fillText(Js.str(i + 1), b1[0], b1[1] - r); g.textAlign = "left"; }
            });
            /* a kis hajó a szalagon */
            {
                var segs = new List<VrPt[]>(); legs.forEach((l) => { for (int j = 0; j + 1 < l.path.Count; j++) segs.push(new[] { l.path[j], l.path[j + 1] }); });
                var Ls = segs.map((s2) => JsMath.hypot(s2[1].x - s2[0].x, s2[1].z - s2[0].z)); double tot = Ls.reduce((a, b) => a + b, 0.0); double u = ((t * .08) % 1) * tot; int si = 0; while (si < Ls.Count - 1 && u > Ls[si]) { u -= Ls[si]; si++; }
                var s0 = segs[si]; double fr = Ls[si] != 0 ? u / Ls[si] : 0; var p = new VrPt { x = s0[0].x + (s0[1].x - s0[0].x) * fr, z = s0[0].z + (s0[1].z - s0[0].z) * fr }; var q0 = pr(p, 0); var q1 = pr(p, R0 * .11); double s = 9 / q0[2];
                g.fillStyle = "#fff"; g.beginPath(); g.ellipse(q0[0], q0[1], s * 1.4, s * .5, 0, 0, TAU); g.fill(); g.fillStyle = "#c8102e"; g.beginPath(); g.moveTo(q0[0], q0[1] - 2); g.lineTo(q1[0], q1[1]); g.lineTo(q0[0] + s * 1.2, q0[1] - 2); g.fill();
            }
            g.fillStyle = "rgba(4,18,40,.7)"; uiRR(g, x + 14, y + 12, 250, 34, 10); g.fill(); g.fillStyle = "#fff"; g.font = $"800 20px {UIF}"; g.fillText("3D PÁLYAMODELL", x + 26, y + 36);
            g.restore();
        }

        /* ---------------------------------------------------------------- KAPITÁNYI TÁJÉKOZTATÓ */
        public static void vrBriefOpen()
        {
            var S = VRR; S.briefShown = true; if (S.brief != null) { S.brief.show(true); return; }
            var ser0 = S.series; double next = ser0 != null && ser0.plan != null && !ser0.done ? ser0.plan[JsMath.min(ser0.plan.Count - 1, ser0.races.Count)] : or_(S.lvl, 0) + 1; var C2 = vrCourse((int)next); S.briefNext = new VrBriefNext { lvl = next, C = C2, venue = vrVenue((int)next) }; vrLimitSetC(C2);
            S.brief = uiBoard(new BoardOpts { w = 1600, h = 1000, mw = 1.75, dist = 1.6, y = -.05, fps = 8, bar = 140, draw = drawBrief }); S.brief.page = 0; S.brief.show(true);
            if (S.podium != null) S.podium.visible = false; if (S.foulB != null) S.foulB.visible = false; vrFoulDom(false);
        }
        public static void vrLimitSetC(VrCourse C) { var keep = VRR.C; vrLimitSet(C); VRR.C = keep; }
        public static void vrBriefClose() { var S = VRR; if (S.brief != null) { S.brief.destroy(); S.brief = null; } }
        public static void vrBriefTick(double dt) { uiTickAll(dt); }
        public static void drawBrief(Board B, Canvas2D g)
        {
            var S = VRR; var N = S.briefNext; var ser = S.series ?? new VrSeries { races = new List<VrSeriesRace>() }; var last = ser.races.Count > 0 ? ser.races[ser.races.Count - 1] : null; double W2 = B.o.w, H2 = B.o.h;
            bool fin = ser.done && ser.final != null;
            uiFrame(B, g, fin ? "🏆 A SOROZAT VÉGEREDMÉNYE" : "KAPITÁNYI TÁJÉKOZTATÓ", fin ? $"{ser.races.Count} futam · alacsony pontszámú rendszer (RRS A4) · a legkevesebb pont nyer" : $"{ser.races.Count}. futam után · {(ser.mix ? "vegyes flotta – nem hivatalos, nincs pontverseny" : "sorozat: " + ser.races.Count + "/" + Js.str(or_(ser.n, 5)) + " futam")} · {S.cls.n}");
            if (B.page == 1 || fin) { drawSeries(B, g, ser, fin); return; }
            /* bal oszlop: eredmény + szabálytalanságok */
            uiCard(g, 34, 150, 700, 400); uiH(g, "AZ ELŐZŐ FUTAM", 60, 196, "cup"); g.fillStyle = "rgba(255,255,255,.8)"; g.font = $"600 20px {UIF}"; g.fillText($"{S.C.name} · {(S.venue != null ? S.venue.n : "")}", 60, 226);
            (last != null ? last.rows : new List<VrSeriesRow>()).forEach((q, i) =>
            {
                double y = 270 + i * 64; g.fillStyle = q.me ? "rgba(212,161,58,.28)" : "rgba(255,255,255,.06)"; uiRR(g, 52, y - 34, 664, 54, 12); g.fill();
                g.fillStyle = q.place == 1 ? "#ffd166" : "#fff"; g.font = $"900 30px {UIF}"; g.fillText(q.place != 0 ? Js.str(q.place) + "." : "–", 66, y + 4);
                g.font = $"800 26px {UIF}"; g.fillStyle = "#fff"; uiFit(g, q.n, 300, 26, 800); g.fillText(q.n, 120, y + 2);
                g.font = $"600 20px {UIF}"; g.fillStyle = Js.truthy(q.code) ? "#ff9a8a" : "rgba(255,255,255,.85)"; g.fillText(q.code == "TLE" ? "időlimit után (TLE)" : q.code == "DNC" ? "gépi vezetés – nem számít" : Js.truthy(q.code) ? q.code : (q.est ? "becsült: " : "") + mmss(or_(q.t, 0)), 440, y + 2);
                g.font = $"900 26px {UIF}"; g.fillStyle = "#ffd166"; g.textAlign = "right"; g.fillText(Js.str(q.pts) + " p", 704, y + 4); g.textAlign = "left";
                if (q.ai && q.human) { g.fillStyle = "#ff9a8a"; g.font = $"700 16px {UIF}"; g.fillText("⚠ a játékos kiesett – a gép vezette tovább", 120, y + 22); }
            });
            uiCard(g, 34, 566, 700, 300); uiH(g, "SZABÁLYTALANSÁGOK", 60, 610, "x");
            var F = (last != null ? last.fouls : null) ?? new List<JsObj>(); g.font = $"600 21px {UIF}";
            if (F.Count == 0) { g.fillStyle = "#7CFC9A"; g.font = $"800 26px {UIF}"; g.fillText("✓ Tiszta futam – nem volt ütközés.", 60, 660); g.fillStyle = "rgba(255,255,255,.8)"; g.font = $"600 20px {UIF}"; uiWrap(g, VR_R14, 60, 700, 650, 28, 3); }
            else
            {
                double yy = 650;
                F.slice(0, 4).forEach((f) =>
                {
                    var R = VR_RRS.get((int)f.num("n")) ?? VR_RRS.get(10); g.fillStyle = "#ffd166"; g.font = $"800 21px {UIF}"; uiWrap(g, $"{Js.str(f["bad"])} ⟷ {Js.str(f["other"])}: {Js.str(f["bad"])} a hibás", 60, yy, 650, 26, 1); yy += 26; g.fillStyle = "#fff"; g.font = $"600 18px {UIF}"; yy += uiWrap(g, $"{R[0]}: {R[1]}", 60, yy, 650, 23, 3) * 23 + 10;
                });
            }
            /* jobb oldal: a következő futam */
            uiCard(g, 754, 150, 812, 716); uiH(g, $"KÖVETKEZŐ: {(ser.plan != null ? Js.str(ser.races.Count + 1) : Js.str(N.lvl))}. FUTAM – {N.C.name.toUpperCase()}{(vrIsNight(N.lvl) ? " · ÉJSZAKAI" : "")}", 780, 196, vrIsNight(N.lvl) ? "moon" : "map");
            { var tx = $"{N.venue.n} · {or_(N.C.wxn, "szél")} {(N.C.tws / KN).toFixed(0)} csomó · időlimit {mmss(N.C.limit)} (a várható idő ~3×)"; g.fillStyle = "#fff"; uiFit(g, tx, 770, 21, 600); g.fillText(tx, 780, 228); }
            drawCoursePlan(g, N.C, 774, 244, 470, 430, B.t); drawCourse3D(g, N.C, 1256, 244, 296, 206, B.t); drawBalMap(g, 1256, 458, 296, 216, JsObj.of("venue", N.venue, "wf", N.C.wf, "t", B.t, "labels", "kevés"));
            var legs = vrCourseLegs(N.C); g.font = $"700 19px {UIF}";
            legs.forEach((l, i) => { double y = 702 + i * 30; if (y > 812) return; g.fillStyle = "#ffd166"; g.fillText($"{i + 1}.", 780, y); g.fillStyle = "#fff"; g.fillText($"{(i != 0 ? i + ". bója" : "rajt")} → {(i + 1 < legs.Count ? (i + 1) + ". bója" : "cél (a két bója KÖZÖTT)")} · {Js.str(JsMath.round(l.d))} m · {l.kind}", 812, y); });
            {
                // BR2-TODO: az eredeti itt a nem definiált „C”-re hivatkozik (JS-ben ReferenceError lenne); a legközelebbi értelmes megfelelő: N.C
                var C = N.C;
                int nS = C.marks.filter((m) => m.sd == -1).Count, nG = C.marks.filter((m) => m.gate != null).Count; var tx = (nS != 0 ? "A piros ívű bójákat BAL, a zöld ívűeket JOBB kéz felől kell megkerülni." : "A bójákat bal kéz felől kell megkerülni (felülről nézve az óramutatóval ellentétesen).") + (nG != 0 ? " A KAPU két bója: a kettő KÖZÖTT haladj át, a pálya irányában." : "") + " A szaggatott vonal az ajánlott cirkálási útvonal."; g.fillStyle = "rgba(255,255,255,.75)"; uiFit(g, tx, 770, 17, 600); g.fillText(tx, 780, 836);
            }
            { var tx = $"⚠ Balatoni viharjelzés – {stmText(false)} · {STM.src}"; g.fillStyle = "#ffd166"; uiFit(g, tx, 770, 18, 700); g.fillText(tx, 780, 862); }
            /* gombok */
            double by = 890, bh = 84;
            B.btn(34, by, 460, bh, $"▶  START: {(ser.plan != null ? Js.str(ser.races.Count + 1) : Js.str(N.lvl))}. futam", () => { vrBriefClose(); vrSetup(N.lvl); }, new BtnStyle { gold = true });
            B.btn(510, by, 300, bh, "↻ Előző újra", () => { vrBriefClose(); vrSetup(S.lvl); });
            B.btn(826, by, 300, bh, "🏆 Eredménylista", () => { B.page = 1; B.dirty = 1; });
            B.btn(1142, by, 424, bh, "⛵ Főmenü", () => { vrBriefClose(); vrToHarbor(); });
            _ = W2; _ = H2;
        }
        public static void drawSeries(Board B, Canvas2D g, VrSeries ser, bool fin)
        {
            var S = VRR; var tab = vrSeriesTable(ser); int nR = ser.races.Count;
            uiCard(g, 34, 150, 1532, fin ? 470 : 700);
            g.font = $"800 22px {UIF}"; g.fillStyle = "#ffd166"; g.fillText("HELY", 60, 196); g.fillText("VERSENYZŐ", 160, 196); for (int i = 0; i < 5; i++) g.fillText($"{i + 1}. f.", 700 + i * 120, 196); g.fillText("ÖSSZESEN", 1340, 196);
            tab.forEach((e, i) =>
            {
                double y = 250 + i * 70; g.fillStyle = e.me ? "rgba(212,161,58,.3)" : "rgba(255,255,255,.07)"; uiRR(g, 50, y - 40, 1500, 60, 14); g.fill();
                g.fillStyle = i < 3 ? new[] { "#ffd166", "#e6edf2", "#e0a070" }[i] : "#fff"; g.font = $"900 34px {UIF}"; g.fillText($"{i + 1}.", 66, y + 2);
                if (e.me && S.prof != null && Js.truthy(S.prof.photo)) { var im = uiImg(S.prof.photo); if (im.complete && im.naturalWidth != 0) { g.save(); g.beginPath(); g.arc(186, y - 10, 24, 0, TAU); g.clip(); g.drawImage(im, 162, y - 34, 48, 48); g.restore(); } }
                g.fillStyle = "#fff"; uiFit(g, e.n, 440, 30, 800); g.fillText(e.n, 222, y + 2);
                for (int k = 0; k < 5; k++) { g.font = $"700 28px {UIF}"; g.fillStyle = k < nR ? "#fff" : "rgba(255,255,255,.3)"; g.fillText(k < nR ? Js.str(e.pts[k]) : "–", 716 + k * 120, y + 2); }
                g.font = $"900 34px {UIF}"; g.fillStyle = "#ffd166"; g.fillText(Js.str(e.sum) + " p", 1350, y + 2);
            });
            { var tx = "Pontozás: a Vitorlázás Versenyszabályai A4 – 1. hely 1 pont … nem ért be / időlimit / kizárás: a nevezők száma + 1 (5 pont). Holtversenynél a több jobb helyezés, majd az utolsó futam dönt (A8)."; g.fillStyle = "rgba(255,255,255,.75)"; uiFit(g, tx, 1480, 18, 600); g.fillText(tx, 60, fin ? 600 : 830); }
            if (fin)
            { /* díjátadó: az első három serlege */
                tab.slice(0, 3).forEach((e, i) => { double x = new double[] { 800, 470, 1130 }[i], y = new double[] { 690, 712, 722 }[i], s = new double[] { 118, 98, 90 }[i]; uiCup(g, x, y, s, i + 1); g.fillStyle = "#fff"; g.textAlign = "center"; uiFit(g, e.n, 300, 26, 900); g.fillText(e.n, x, y + s * .72); g.font = $"700 20px {UIF}"; g.fillStyle = "#ffd166"; g.fillText($"{i + 1}. hely · {Js.str(e.sum)} pont", x, y + s * .72 + 26); g.textAlign = "left"; });
                int me = tab.findIndex((e) => e.me); g.fillStyle = "#fff"; g.textAlign = "center"; uiFit(g, "Gratulálunk! A serleged a trófeateremben, a neved alatt vár (kikötő → Eredmények és trófeák).", 1400, 24, 800); g.fillText(me >= 0 && me < 3 ? "Gratulálunk! A serleged a trófeateremben, a neved alatt vár (kikötő → Eredmények és trófeák)." : "Az első hármas serlege a nevük alatt a trófeaterembe került.", 800, 650); g.textAlign = "left";
            }
            double by = 890, bh = 84;
            if (fin)
            {
                B.btn(34, by, 600, bh, "▶ Új verseny (főmenü)", () => { vrBriefClose(); vrToHarbor(); }, new BtnStyle { gold = true });
#pragma warning disable CS0162
                if (false) B.btn(34, by, 600, bh, "", () => { VRR.series = new VrSeries { races = new List<VrSeriesRace>(), done = false, id = Date.now() }; vrSeriesSave(); vrBriefClose(); vrSetup(1); }, new BtnStyle { gold = true });   /* JS: if (0) – soha nem fut */
#pragma warning restore CS0162
                B.btn(660, by, 420, bh, "⚓ Vissza a kikötőbe", () => { vrBriefClose(); vrToHarbor(); });
            }
            else { B.btn(34, by, 520, bh, "‹ Vissza a tájékoztatóhoz", () => { B.page = 0; B.dirty = 1; }, new BtnStyle { gold = true }); B.btn(580, by, 420, bh, "⚓ Vissza a kikötőbe", () => { vrBriefClose(); vrToHarbor(); }); }
        }
        /* vissza a kikötőbe (a verseny világát bezárja, a kikötőt nyitja) */
        public static void vrToHarbor()
        {
            try { vrNetLeaveRace(); } catch (Exception) { }
            setTimeout(() => { W._raceGo = false; W._hbAt = "station"; W.open("harbor"); }, 30);   /* futam után a versenyirodánál (a móló végén) */
        }

        /// A fájl legfelső szintű utasításai (itt csak deklarációk vannak – a mezők inicializálva).
        static void Load_05e() { }

        /// A kapu bójapontja (VrPt vagy {x, z} JsObj).
        static VrPt gatePt(object o) => o as VrPt ?? (o is JsObj j ? new VrPt { x = j.num("x"), z = j.num("z") } : null);

        // ================================================================== a fájl saját típusai
        public sealed class UIBState : JsObj { public List<Board> list = new List<Board>(); }

        /// uiBoard paraméterei: { w, h, mw, draw, fps, dist, side, y, bar, dock, outside }.
        public sealed class BoardOpts
        {
            public int w, h;
            public double mw, fps, dist, side, bar;
            public double? y;
            public Action<Board, Canvas2D> draw;
            public string dock;
            public Action outside;
        
            public static implicit operator BoardOpts(JsObj o) => JsObjConv.To<BoardOpts>(o);
        }

        /// B.btn stílusa: { off, ic, r, gold, green, red, night, bg, sub, fs }.
        public sealed class BtnStyle
        {
            public bool off, gold, green, red, night;
            public string ic, bg, sub;
            public double? r;
            public double fs;
        
            public static implicit operator BtnStyle(JsObj o) => JsObjConv.To<BtnStyle>(o);
        }

        public sealed class BoardBtn : JsObj { public double x, y, w, h; public Action fn; public string label; public bool off; }

        public sealed class BoardDrag : JsObj { public string key; public double dist; public THREE.Vector3 off; public double hd0, sc0, t0; }

        /// A tábla (JS: B = { o, cv, g, tex, m, btns, hov, dirty, t, open, dom, kbd, … }).
        public class Board : JsObj
        {
            public BoardOpts o;
            public HtmlElement cv, dom, dcv;
            public Canvas2D g;
            public THREE.CanvasTexture tex;
            public THREE.Mesh m;
            public List<BoardBtn> btns;
            public int? hov;
            public int dirty;
            public double t, acc;
            public bool open;
            public object kbd;
            public BoardDrag drag;
            public int page;
            public Action domDraw;
            public JsObj extra = new JsObj();
            internal Func<double, double, double, double, string, Action, BtnStyle, double> _btn;
            internal Action _draw, _domMake, _place, _destroy;
            internal Func<double, double, int> _hit;
            internal Func<double, double, bool> _click;
            internal Action<int?> _setHov;
            internal Action<bool> _show;
            internal Action<double> _tick;
            public double btn(double x, double y, double w, double h, string label, Action fn, BtnStyle st = null) => _btn(x, y, w, h, label, fn, st);
            public void draw() => _draw();
            public int hit(double x, double y) => _hit(x, y);
            public bool click(double x, double y) => _click(x, y);
            public void setHov(int? i) => _setHov(i);
            public void domMake() => _domMake();
            public void place() => _place();
            public void show(bool on) => _show(on);
            public void tick(double dt) => _tick(dt);
            public void destroy() => _destroy();
        
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public Action<bool> show;
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public Action place;
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public Action destroy;
            public double x, z, x0, x1, z0, z1;
        }

        public sealed class VrSeries : JsObj
        {
            public List<VrSeriesRace> races;
            public bool done;
            public double id;
            public bool mix;
            public double n;
            public List<double> plan;
            public List<VrSeriesTotal> final;
        }
        public sealed class VrSeriesRace : JsObj { public double lvl; public string venue, course, cls; public List<VrSeriesRow> rows; public List<JsObj> fouls; }
        public sealed class VrSeriesRow : JsObj { public string n; public bool me; public double pts, place; public string code; public double t; public bool est, ai, human; }
        public sealed class VrSeriesTotal : JsObj { public string n; public bool me; public List<double> pts; public double sum; }
        public sealed class VrTrophy : JsObj
        {
            public string name; public bool me; public double place, total; public string date, cls, photo;
            public VrTrophy copy() => (VrTrophy)MemberwiseClone();
        }
        public sealed class CourseLeg : JsObj { public VrPt a, b; public double d, brg, twa; public string kind; public List<VrPt> path; }
        public sealed class VrBriefNext : JsObj { public double lvl; public VrCourse C; public Venue venue; }
    }
}
