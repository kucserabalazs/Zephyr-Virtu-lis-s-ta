// FILE: Assets/BR2/Game/G_05b_vr_verseny_3.cs
// BALATON REGATTA 2.0 – 05b-vr-verseny.js, 3/4. darab (eredeti sorok: 1247–1618).
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* a célvonal: külön célkapu (C.fin), ha a pálya ilyet ad; különben a rajtvonal */
        static VrLine finL() { return VRR.C.fin ?? VRR.C.line; }
        static VrPt finMid() { var F = finL(); return new VrPt { x = (F.a.x + F.b.x) / 2, z = (F.a.z + F.b.z) / 2 }; }
        static double lineSide(VrBoat o) { var C = VRR.C; return (o.x - C.line.a.x) * C.u[0] + (o.z - C.line.a.z) * C.u[1]; }
        /* 2026-11-12 08:18 (tulajdonos: „szabálytalanság esetén a büntetés egy teljes fordulat a saját tengelyed körül. Lassítás nincs! Bármikor elvégezhető; amíg nincs
           megcsinálva, a befutó érvénytelen; a fedélzeti computer jelezze; több is összegyűlhet; ha egyszerre 3–4, csoportban jövő hajónak nem adom meg az útjogot, az EGY
           szabálytalanság; a visszaúton újra: még egy. Néha a többi hajó is szabálytalankodik, ahogy az életben.”) */
        /* 2026-11-12 22:03 (tulajdonos: „a büntetés magyarázata a BEFUTÓ UTÁN, nagyban jelenjen meg, ne futam közben”): futam közben csak rövid jelzés megy
           (ki a hibás, melyik szabály, hány forduló); a teljes, személyre szabott magyarázat minden szabálysértésről a befutó után, nagy táblán olvasható. */
        static string vrFoulInfo(VrBoat bad, VrBoat other, int n)
        {
            var S = VRR; var R = VR_RRS.get(n) ?? VR_RRS[10];
            S.foul = new VrFoul { t = W.t, at = S.t, bad = vrNm(bad), other = vrNm(other), mine = bad == (VrBoat)S, title = R[0], text = R[1] };
            (S.fouls ?? (S.fouls = new List<VrFoul>())).push(S.foul); return R[0].split(" – ")[0];
        }
        static void vrFoulMe(VrBoat r, int n)
        {
            var S = VRR; hapt(.9, 200); if (Js.truthy(S.penLast) && W.t - S.penLast < 25) { S.penLast = W.t; return; } S.penLast = W.t; S.pen = S.pen + 1; S.penAcc = 0;
            var rn = vrFoulInfo(S, r, n); S.msg = $"⚠ SZABÁLYSÉRTÉS ({rn}) – ütközés a(z) {r.o.name} hajóval, te vagy a hibás. Büntetés: {Js.str(S.pen)} × 360° forduló, befutó előtt tedd meg."; S.msgT = 9; beep(); setTimeout(() => beep(), 250); W.panelDirty = 1;
        }
        static void vrFoulRiv(VrBoat r, int n)
        {
            var S = VRR; if (Js.truthy(r.penLast) && W.t - r.penLast < 25) { r.penLast = W.t; return; } r.penLast = W.t; r.pen = r.pen + 1;
            var rn = vrFoulInfo(r, S, n); S.msg = $"A(z) {r.o.name} beléd jött – ő a hibás ({rn}), büntetőfordulót kap."; S.msgT = 7; W.panelDirty = 1;
        }
        /* a befutó utáni nagy tábla: minden szabálysértés – ki kivel ütközött, ki a hibás, a szabály címe és szövege */
        static void vrFoulDom(bool show)
        {
            // BR2-TODO (2D felület): a böngészős HTML-tábla a Dom csonkon keresztül
            var S = VRR; var F = S.fouls ?? new List<VrFoul>(); var d = document.getElementById("vrFoulDom"); if (!show || F.Count == 0) { if (d != null) d.remove(); return; }
            if (d == null) { d = document.createElement("div"); d.id = "vrFoulDom"; d.style.cssText = "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483000;visibility:visible;pointer-events:auto;box-sizing:border-box;width:min(94vw,680px);max-height:74vh;overflow:auto;-webkit-overflow-scrolling:touch;background:rgba(6,14,24,.96);border:3px solid #ffd166;border-radius:18px;padding:16px 18px 18px;color:#e9f6ff;font:500 18px/1.45 system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.6)"; (document.getElementById("worldHud") ?? document.body).appendChild(d); }
            Func<object, string> esc = (t) => Js.str(t).replace(new RegExp("[&<>]", "g"), (c) => new Dictionary<string, string> { { "&", "&amp;" }, { "<", "&lt;" }, { ">", "&gt;" } }[c.Value]);
            d.innerHTML = $"<div style=\"font:900 24px/1.2 system-ui;color:#ffd166;margin-bottom:10px\">Szabálysértések a futamban ({F.Count})</div>" + F.map((q) => $"<div style=\"margin:0 0 14px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06)\"><div style=\"font-weight:800;font-size:20px;color:{(q.mine ? "#ff8a7a" : "#fff")}\">{mmss(q.at)} – {esc(q.bad)} összeütközött a(z) {esc(q.other)} hajóval. A hibás: {esc(q.bad)}.</div><div style=\"font-weight:800;color:#7fd3ff;margin-top:6px\">{esc(q.title)}</div><div>{esc(q.text)}</div></div>").join("") + $"<div style=\"font-size:15px;color:#9fb7c9\">{esc(VR_R14)} Büntetés: szabálysértésenként egy teljes (360°) forduló.</div><button type=\"button\" style=\"display:block;margin:14px auto 0;padding:12px 34px;font:800 20px system-ui;border-radius:999px;border:2px solid #ffd166;background:#12304d;color:#ffd166\">Bezár</button>";
            var dd = d; var btn = d.querySelector("button"); if (btn != null) btn.onclick = (e) => dd.remove();
            /* a tábla eltűnik, ha kilépsz a versenyből, új futam indul vagy VR-be lépsz */
            clearInterval(S.foulIv); S.foulIv = setInterval(() => { if (document.getElementById("vrFoulDom") == null) { clearInterval(S.foulIv); return; } if (!W.active || W.kind != "race" || S.st != "done" || T.inVR) { clearInterval(S.foulIv); vrFoulDom(false); } }, 500);
        }
        static void vrFoulBoard(THREE.Vector3 pos)
        {
            var S = VRR; var F = S.fouls ?? new List<VrFoul>(); vrFoulDom(!T.inVR); if (F.Count == 0 || !T.inVR) { if (S.foulB != null) S.foulB.visible = false; return; }
            if (S.foulB == null)
            {
                var cv0 = document.createElement("canvas"); cv0.width = 1600; cv0.height = 1200; var tx = new THREE.CanvasTexture(cv0); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; W.disposables.push(tx);
                var sm = new THREE.SpriteMaterial(new THREE.MatParams { map = tx, transparent = true, depthTest = false, fog = false }); W.disposables.push(sm); S.foulB = new THREE.Sprite(sm); S.foulB.renderOrder = 30; S.foulB.userData["cv"] = cv0; S.foulB.userData["tx"] = tx; W.root.add(S.foulB);
            }
            var cv = S.foulB.userData.Get<HtmlElement>("cv"); var g = cv.getContext("2d"); double Wd = 1600, pad = 46;
            Func<string, string, double, List<string>> wrap = (txt, font, maxW) => { g.font = font; var @out = new List<string>(); var ln = ""; txt.split(" ").forEach((wd) => { var t2 = ln != "" ? ln + " " + wd : wd; if (g.measureText(t2).width > maxW && ln != "") { @out.push(ln); ln = wd; } else ln = t2; }); if (ln != "") @out.push(ln); return @out; };
            var items = F.slice(-4).map((q) => (q: q, l1: wrap($"{mmss(q.at)} – {q.bad} összeütközött a(z) {q.other} hajóval. A hibás: {q.bad}.", "800 46px system-ui", Wd - pad * 2 - 30), l2: wrap(q.text, "500 40px system-ui", Wd - pad * 2 - 30)));
            double H = 150; items.forEach((it) => { H += it.l1.Count * 56 + 60 + it.l2.Count * 50 + 44; }); H += 110; H = JsMath.min(1200, H);
            g.clearRect(0, 0, Wd, 1200); g.fillStyle = "rgba(6,14,24,.95)"; g.beginPath(); g.roundRect(4, 4, Wd - 8, H - 8, 34); g.fill(); g.strokeStyle = "#ffd166"; g.lineWidth = 6; g.stroke();
            double y = 92; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = "#ffd166"; g.font = "900 60px system-ui"; g.fillText($"Szabálysértések a futamban ({F.Count})", pad, y); y += 62;
            items.forEach((it) =>
            {
                g.fillStyle = it.q.mine ? "#ff6a5a" : "#ffffff"; g.font = "800 46px system-ui"; it.l1.forEach((ln) => { g.fillText(ln, pad, y); y += 56; });
                g.fillStyle = "#7fd3ff"; g.font = "800 44px system-ui"; g.fillText(it.q.title, pad + 30, y + 4); y += 60; g.fillStyle = "#e9f6ff"; g.font = "500 40px system-ui"; it.l2.forEach((ln) => { g.fillText(ln, pad + 30, y); y += 50; }); y += 44;
            });
            g.fillStyle = "#9fb7c9"; g.font = "500 34px system-ui"; wrap(VR_R14 + " Büntetés: szabálysértésenként egy teljes (360°) forduló.", "500 34px system-ui", Wd - pad * 2).forEach((ln) => { g.fillText(ln, pad, y); y += 42; });
            S.foulB.userData.Get<THREE.Texture>("tx").needsUpdate = true; double wM = 3.3; S.foulB.scale.set(wM, wM * 1200 / Wd, 1); S.foulB.center.set(.5, 1 - H / 2400); if (pos != null) S.foulB.position.copy(pos); S.foulB.visible = true;
        }
        static bool inGate(VrBoat o) { var C = VRR.C; double along = (o.x - C.line.a.x) * C.c[0] + (o.z - C.line.a.z) * C.c[1], L = JsMath.hypot(C.line.b.x - C.line.a.x, C.line.b.z - C.line.a.z); return along > -2 && along < L + 2; }   /* a rajtvonal két bójája KÖZÖTT van-e */
        static readonly THREE.Quaternion _qI = new THREE.Quaternion();
        static bool crossLine(VrBoat o)
        {   /* a rajtvonal átlépése szél felőli irányból szél alá (befutó), a vonal két vége között */
            var C = VRR.C; var F = finL(); double off = (F.a.x - C.line.a.x) * C.u[0] + (F.a.z - C.line.a.z) * C.u[1], s = lineSide(o) - off; double? w0 = o == (VrBoat)VRR ? VRR.prevSide : o.prevSide; double? was = w0 == null ? (double?)null : w0 - off;
            double along = (o.x - F.a.x) * C.c[0] + (o.z - F.a.z) * C.c[1], L = JsMath.hypot(F.b.x - F.a.x, F.b.z - F.a.z);
            return was != null && was > 0 && s <= 0 && along > -8 && along < L + 8;
        }
        /* ================= 2026-11-12 12:14 – 4. lépés: gazdagabb hangkép (mind szintetizált, nincs letöltött hangfájl) =================
           folyamatos: vitorlacsattogás belobogáskor (zaj + 9 Hz-es lüktetés), kötélzet-süvítés erős szélben; esemény: hullámcsapás a hajótesten (sebességgel sűrűsödik),
           bum-csattanás perdüléskor, sirályok, taps és éljenzés a befutónál. */
        static void vrSfx(double dt, double aws)
        {
            var S = VRR; var a = T.ac(); if (a == null) return; var X2 = S.sfx ?? (S.sfx = new VrSfxSt { slapT = 3, gullT = 12 });
            if (X2.flog == null || AU.nodes.indexOf(X2.flog.au) < 0)
            {
                try
                {
                    var @out = T.outBus;
                    // BR2-TODO: a JS T.noiseBuf(hossz) hosszat kér; a réteg közös (2 s-os) zajpuffert ad
                    Func<double, double, VrSfxNode> mk = (fr, q) => { var n = a.createBufferSource(); n.buffer = T.noiseBuf; n.loop = true; var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = fr; f.Q.value = q; var g = a.createGain(); g.gain.value = 0; n.connect(f).connect(g).connect(@out); n.start(); var an = new AuNode { n = n, f = f, g = g }; var o = new VrSfxNode { n = n, f = f, g = g, au = an }; AU.nodes.push(an); return o; };
                    X2.flog = mk(950, .8); var lfo = a.createOscillator(); var lg = a.createGain(); lfo.type = "square"; lfo.frequency.value = 9; lg.gain.value = 0; lfo.connect(lg).connect(X2.flog.g.gain); lfo.start(); X2.lfoG = lg; X2.flog.n2 = lfo; X2.whis = mk(2700, 16);
                }
                catch (Exception) { return; }
            }
            var BS = S.boat != null ? S.boat.userData.Get<BoatS>("S") : null; double lf = BS != null ? JsMath.max(BS.lfM, BS.lfJ, S.tackT > 2 ? .7 : 0) : 0, t = a.currentTime;
            X2.flog.g.gain.setTargetAtTime(lf * .05, t, .12); X2.lfoG.gain.setTargetAtTime(lf * .05, t, .12); X2.flog.n2.frequency.setTargetAtTime(7 + 5 * lf + 2 * JsMath.sin(W.t * 1.7), t, .2);
            X2.whis.g.gain.setTargetAtTime(clamp((aws / KN - 15) / 12, 0, 1) * .022 * (.7 + .3 * JsMath.sin(W.t * .9)), t, .5);
            /* hullámcsapás */
            X2.slapT -= dt * clamp(S.v / 2.2, .3, 2.2); if (X2.slapT <= 0 && S.v > 1) { X2.slapT = 1.6 + rand() * 2.2; try { var n = a.createBufferSource(); n.buffer = T.noiseBuf; var f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 260 + rand() * 160; var g = a.createGain(); double v0 = .05 + .05 * clamp(S.v / 6, 0, 1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v0, t + .03); g.gain.exponentialRampToValueAtTime(.0008, t + .45); n.connect(f).connect(g).connect(T.outBus); n.start(t); n.stop(t + .5); } catch (Exception) { } }
            /* sirályok */
            X2.gullT -= dt; if (X2.gullT <= 0) { X2.gullT = 22 + rand() * 40; try { new List<double> { 0, .22, .5 }.forEach((d, i) => { var o = a.createOscillator(); var g = a.createGain(); double t0 = t + d; o.type = "sawtooth"; o.frequency.setValueAtTime(1900 - i * 120, t0); o.frequency.exponentialRampToValueAtTime(1150, t0 + .17); var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1700; f.Q.value = 3; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.012, t0 + .03); g.gain.exponentialRampToValueAtTime(.0005, t0 + .2); o.connect(f).connect(g).connect(T.outBus); o.start(t0); o.stop(t0 + .22); }); } catch (Exception) { } }
        }
        static void vrSlam()
        {
            var a = T.ac(); if (a == null) return;
            try
            {
                double t = a.currentTime; var o = a.createOscillator(); var g = a.createGain(); o.type = "sine"; o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(48, t + .22); g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g).connect(T.outBus); o.start(t); o.stop(t + .32);
                var n = a.createBufferSource(); n.buffer = T.noiseBuf; var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1300; var g2 = a.createGain(); g2.gain.setValueAtTime(.07, t); g2.gain.exponentialRampToValueAtTime(.001, t + .12); n.connect(f).connect(g2).connect(T.outBus); n.start(t); n.stop(t + .15);
            }
            catch (Exception) { }
        }
        static void vrApplause(double sec)
        {
            var a = T.ac(); if (a == null) return;
            try
            {
                double t = a.currentTime; var n = a.createBufferSource(); n.buffer = T.noiseBuf; n.loop = true; var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2100; f.Q.value = .6; var g = a.createGain(); g.gain.setValueAtTime(0, t);
                for (int k = 0; k < sec * 22; k++) { double tt = t + k / 22.0 + rand() * .03, env = JsMath.sin(JsMath.PI * JsMath.min(1, k / (sec * 22))); g.gain.linearRampToValueAtTime((.02 + rand() * .05) * (.3 + env), tt); }
                g.gain.linearRampToValueAtTime(0, t + sec + .3); n.connect(f).connect(g).connect(T.outBus); n.start(t); n.stop(t + sec + .4);
                new List<double> { 0, .5, 1.1 }.forEach((d) => { var o = a.createOscillator(); var og = a.createGain(); double t0 = t + d + .3; o.type = "triangle"; o.frequency.setValueAtTime(520, t0); o.frequency.linearRampToValueAtTime(780, t0 + .35); og.gain.setValueAtTime(0, t0); og.gain.linearRampToValueAtTime(.02, t0 + .1); og.gain.exponentialRampToValueAtTime(.0006, t0 + .5); o.connect(og).connect(T.outBus); o.start(t0); o.stop(t0 + .55); });
            }
            catch (Exception) { }
        }
        /* a rendezőhajó kürtje térben (a hajó jelzőárbocáról) */
        static void cbHorn(double d, double v) { var S = VRR; try { var p = new THREE.Vector3(); S.cb.getWorldPosition(p); p.y += 6; horn(d, v, p); } catch (Exception) { horn(d, v); } }
        /* halk óra-kattanás a rajt előtti utolsó 10 mp-ben (a gombok csatornáján – csak segítség, nem hivatalos jelzés) */
        static void vrTick2(bool strong)
        {
            var a = T.ac(); if (a == null) return;
            try
            {
                double t = a.currentTime; var o = a.createOscillator(); var g = a.createGain(); var f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = strong ? 2400 : 3200; f.Q.value = 6;
                // BR2-TODO: T.outBus("ui") – a réteg egyetlen buszt ad
                o.type = "square"; o.frequency.value = strong ? 1200 : 1600; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(strong ? .07 : .04, t + .003); g.gain.exponentialRampToValueAtTime(.0005, t + .05); o.connect(f).connect(g).connect(T.outBus); o.start(t); o.stop(t + .06);
            }
            catch (Exception) { }
        }
        static void beep() { uiSnd("warn"); }   /* 2026-11-15: a figyelmeztető sípolás helyett az egységes gombhangkészlet „figyelmeztetés” hangja */
        static void vrRivalTick(VrBoat r, double dt)
        {
            var S = VRR; var C = S.C;
            if (Js.truthy(r["out"])) return; if (Js.truthy(r.remote)) { vrNetRemoteTick(r, dt); return; }
            r.gkL = or_(S.gkW, 1.0) * vrLavK(r.x, r.z); double UPA = (S.cls ?? BOATCLS["zephyr"]).up, kz = or_(S.kz, 1.0);   // JS: vrLavK(r.x, r.z, S.t) – a 3. paramétert a függvény nem használja
            double tx, tz; bool fin = r.next >= S.marks.Count;
            if (S.st == "pre") { var q = vrRivalPreTarget(r); tx = q.x; tz = q.z; }
            else if (!fin)
            {
                var m = S.marks[r.next];
                if (m.gate != null) { var G = m.gate; double Gw = G.num("w"); var Gd = G.Get<IList<double>>("dir"); var Ga = G.Get<JsObj>("a"); var Gb = G.Get<JsObj>("b"); double sp = ((r.i) % 3 - 1) * Gw * .22; tx = m.x + Gd[0] * 22 + (Gb.num("x") - Ga.num("x")) / Gw * sp; tz = m.z + Gd[1] * 22 + (Gb.num("z") - Ga.num("z")) / Gw * sp; }   /* kapu: a két bója között át, kicsit túl */
                else
                {
                    var O = vrMarkO(r.next); double off = 13 + r.num("wide", 0), k = m.sd == -1 ? -1 : 1; tx = m.x + O[0] * off + O[1] * 7 * k; tz = m.z + O[1] * off - O[0] * 7 * k;   /* a kerülési félegyenesen, kicsit túl rajta – így biztosan átlépi, bal kéz felől hagyva a bóját */
                    /* 2026-11-16: ha a bója közelében a ROSSZ oldalán jár (onnan a fenti pontot elérve sosem lépné át a kerülési félegyenest, és a bója körül köröz),
                       előbb a helyes oldalra, a bója mellé megy – a valóságban is így: a jelet a megfelelő oldaláról közelíti meg */
                    double rx = r.x - m.x, rz = r.z - m.z, sdc = (O[0] * rz - O[1] * rx) * k, dm = JsMath.hypot(rx, rz); if (r._rsN != r.next) { r._rsN = r.next; r._rsPre = 0; }
                    if (dm < 70 && sdc < -2) r._rsPre = 1.0; else if (Js.num(r._rsPre) != 0 && sdc > 6) r._rsPre = 0.0;
                    if (Js.num(r._rsPre) != 0) { double pr = 20 + r.num("wide", 0) * .5; tx = m.x + -O[1] * k * pr - O[0] * 4; tz = m.z + O[0] * k * pr - O[1] * 4; }
                }
            }
            else { var fm = finMid(); tx = fm.x - C.u[0] * 15; tz = fm.z - C.u[1] * 15; }
            if (S.st == "race" && !r.started)
            {
                double ls = lineSide(r), mx = (C.line.a.x + C.line.b.x) / 2 + C.c[0] * (-14 + r.i * 14), mz = (C.line.a.z + C.line.b.z) / 2 + C.c[1] * (-14 + r.i * 14);
                bool crossed = r._ls0 != null && r._ls0 <= 0 && ls > 0 && inGate(r); r._ls0 = ls;
                if (crossed) r.started = true;
                else if (ls > 0) { tx = mx - C.u[0] * 30; tz = mz - C.u[1] * 30; }   /* a vonal rossz oldalán van érvényes rajt nélkül: vissza a vonal mögé */
                else { tx = mx + C.u[0] * 16; tz = mz + C.u[1] * 16; }             /* a vonal mögül: a két bója között át */
            }
            if (Js.truthy(r.fin)) { tx = r.x + vfwd(r.b)[0] * 50; tz = r.z + vfwd(r.b)[1] * 50; }
            /* életszerű hibák: néha nem veszi észre a másik hajót, elrontja a fordulót, késve fordul vagy túl nagy ívben kerül */
            if (S.st == "race" && !Js.truthy(r.fin)) { if (!Js.truthy(r.errNext)) r.errNext = W.t + rr(18, 45) * vrDiff().err; if (W.t > r.errNext) { r.errNext = W.t + rr(25, 60) * vrDiff().err; double k = rand(); if (k < .36) r["errGW"] = W.t + 10; else if (k < .55) { r.v *= .5; r.tack = -r.tack; r.lastTack = W.t; } else if (k < .8) r.lastTack = W.t - 2; else r["wide"] = rr(20, 38); } }
            double brgW = JsMath.atan2(tx - r.x, -(tz - r.z));
            double want = brgW;
            double rel = wrapA(brgW - S.wf);
            double cross = (r.x * C.c[0] + r.z * C.c[1]);
            if (JsMath.abs(rel) < UPA * D2R)
            {
                want = S.wf + r.tack * UPA * D2R;
                if (W.t - r.lastTack > 10 && ((r.tack > 0 && rel <= -40 * D2R) || (r.tack < 0 && rel >= 40 * D2R) || (JsMath.abs(cross) > 170 * vrCs() && JsMath.sign(cross) == r.tack))) { r.tack = -r.tack; r.lastTack = W.t; want = S.wf + r.tack * UPA * D2R; }
            }
            else if (JsMath.abs(rel) > 155 * D2R && S.st == "race")
            {
                want = S.wf + JsMath.PI - r.tack * 25 * D2R; double relD = wrapA(brgW - S.wf - JsMath.PI);
                if (W.t - r.lastTack > 14 && ((r.tack > 0 && relD >= 22 * D2R) || (r.tack < 0 && relD <= -22 * D2R))) { r.tack = -r.tack; r.lastTack = W.t; }
            }
            /* ütközés elkerülése (a saját hajónkkal és egymással) */
            new List<VrBoat> { S }.concat(S.riv).forEach((o) =>
            {
                if (o == r) return; if (Js.truthy(o["out"])) return; double dx = o.x - r.x, dz = o.z - r.z, d = JsMath.hypot(dx, dz); if (d >= 40 * kz) return;
                double brg = wrapA(JsMath.atan2(dx, -dz) - r.b); bool ahead = JsMath.abs(brg) < 1.9, racing = S.st == "race" && !Js.truthy(r.fin) && !Js.truthy(o.fin), gw = racing ? vrGiveWay(r, o) : true, careless = r.num("errGW") > W.t;
                if (gw && !careless) { if (d < 36 * kz && ahead) want += (brg > 0 ? -1 : 1) * .7 * (1 - d / (36 * kz)); }
                else if (d < 9 * kz) want += (brg > 0 ? -1 : 1) * .35 * (1 - d / (9 * kz));   /* az útjogos tartja az irányát, csak az utolsó pillanatban tér ki */
                if (o == (VrBoat)S && racing && !gw)
                {
                    bool closing = r._dS != null && d < r._dS - .002;
                    if (d < 26 * kz && closing && JsMath.abs(wrapA(JsMath.atan2(-dx, dz) - S.b)) < 1.7 && (!Js.truthy(S.hailT) || W.t - S.hailT > 4.5))
                    {
                        S.hailT = W.t; int rn = vrRule(S, r).n; var sh = new Dictionary<int, string> { { 10, "STARBOARD!!! STARBOARD!!!" }, { 11, "SZÉL ALATT VAGYOK – FEL, FEL!" }, { 12, "ELŐTTED VAGYOK – NE GYERE BELÉM!" }, { 13, "FORDULSZ – TÉRJ KI!" }, { 18, "HELYET A BÓJÁNÁL! HELYET!" }, { 21, "BÜNTETŐT FUTSZ – TÉRJ KI!" } }.get(rn) ?? "TÉRJ KI!";
                        S.msg = $"„{sh}” – a(z) {r.o.name} hajónak útjoga van ({(VR_RRS.get(rn) != null ? VR_RRS[rn][0] : "útjog")}): TÉRJ KI AZONNAL!"; S.msgT = 6; vrHail(rn == 10 ? "Starboard!" : "Térj ki!");
                    }
                }
                if (o == (VrBoat)S) r._dS = d;
            });
            { var spAv = r.Get<JsObj>("spAv"); if (spAv != null) { double bo = wrapA(JsMath.atan2(spAv.num("x") - r.x, -(spAv.num("z") - r.z)) - r.b); if (JsMath.abs(bo) < 1.7) want = r.b - JsMath.sign(or_(bo, 1.0)) * .9; r["spAv"] = null; } }   /* nézőhajó / rendezőhajó kikerülése */
            /* a kitérés se fordítsa a hajót a szélbe (holtszög): legalább 40°-kal a szél mellett maradjon.
               2026-11-15: a nézőhajó-kikerülés UTÁN is érvényes – addig a rendezőhajó mellett a kikerülés és a cél iránya felváltva húzta a hajót, az a szélbe
               állt, megállt, és ott ragadt (a gépi próbán a mezőny harmada nem rajtolt el); ha mégis szélben áll és nincs sebessége, határozottan leesik a csapása felé */
            {
                double relW = wrapA(want - S.wf); if (JsMath.abs(relW) < (UPA - 4) * D2R) want = S.wf + (relW == 0 ? r.tack : JsMath.sign(relW)) * (UPA - 4) * D2R;
                double relB = wrapA(r.b - S.wf); if (r.v < 1.1 && JsMath.abs(relB) < (UPA - 2) * D2R) { r.ironT = r.ironT + dt; if (r.ironT > 2.5) { double sd = or_(or_(JsMath.sign(relB), r.tack), 1.0); want = S.wf + sd * (UPA + 18) * D2R; if (r.tack != sd) { r.tack = sd; r.lastTack = W.t; } } } else r.ironT = 0;
            }   /* 2026-11-16: a kiszabaduláskor ezen a csapáson marad – ne forduljon rögtön vissza a szélbe */
            /* egymásba se csússzanak: fizikai szétválasztás */
            S.riv.forEach((o) => { if (o == r || Js.truthy(o["out"])) return; double dx = r.x - o.x, dz = r.z - o.z, d = JsMath.hypot(dx, dz), D9 = 9 * kz; if (d < D9 && d > .01) { double k = (D9 - d) / 2; r.x += dx / d * k; r.z += dz / d * k; o.x -= dx / d * k; o.z -= dz / d * k; } });
            /* AZONOS FIZIKA (2026. nov. 9., a tulajdonos kérésére: „mindenkire ugyanaz a fizikai törvény vonatkozzon”):
               az ellenfél is kormánylapáttal fordul (ugyanaz a fordulási képlet, mint nálad), ugyanaz a poláris diagram, ugyanaz a széllökés,
               ugyanaz a gyorsulás/lassulás, a túldőlés büntetése és a luvgierigkeit; nincs „ügyességi” sebességbónusz. A gépi kormányos csak a
               kormányt kezeli – ugyanúgy nem tud a szél felé 38°-nál élesebben haladni, mint te. */
            if (r.pen > 0 && S.st == "race" && !Js.truthy(r.fin))
            {
                bool free = JsMath.hypot(S.x - r.x, S.z - r.z) > 28; S.riv.forEach((o) => { if (o != r && JsMath.hypot(o.x - r.x, o.z - r.z) < 22) free = false; });
                if (r["spinA"] != null || free) { if (r["spinA"] == null) { r["spinA"] = 0.0; r.spinD = or_(r.tack, 1.0); } want = r.b + r.spinD * 1.2; }
            }
            r.del = clamp(wrapA(want - r.b) * 1.5, -.55, .55);
            { double yrT = JsMath.sin(r.del) * (.085 * r.v + .24); r.yr = r.yr + (yrT - r.yr) * JsMath.min(1, dt * 3.2); }
            r.b = (r.b + r.yr * dt + TAU) % TAU;
            if (r["spinA"] != null) { double sa = r.num("spinA") + JsMath.abs(r.yr * dt); r["spinA"] = sa; if (sa >= TAU) { r["spinA"] = null; r.pen--; r.lastTack = W.t; } }
            double twa = JsMath.abs(wrapA(S.wf - r.b)) * R2D; r.spinOn = r.spinOn ? twa > 98 : twa > 108; bool spin = r.spinOn && !Js.truthy(r.fin);
            double heelPen = r.heel > 22 * D2R ? 1 - (r.heel - 22 * D2R) / (30 * D2R) * .3 : 1;
            double vt = polar(twa, spin) * KN * VR_SPD * heelPen * vrClsSpd(twa) * or_(r.spdK, 1.0) * JsMath.pow(S.tws * or_(r.gkL, 1.0) / (12 * KN), .5) * (1 + .08 * JsMath.sin(W.t * .23) * JsMath.sin(W.t * .07)) * (Js.truthy(r.fin) ? .4 : 1);
            r.v += (vt - r.v) * JsMath.min(1, dt / (vt > r.v ? 2.8 : 5)); r.v *= 1 - JsMath.abs(r.del) * .16 * dt;
            r.yr += JsMath.sign(wrapA(S.wf - r.b)) * JsMath.max(0, r.heel) * .1 * JsMath.min(1, r.v / 5) * dt * 3;
            var f = vfwd(r.b); double _rx = r.x, _rz = r.z; r.x += f[0] * r.v * dt; r.z += f[1] * r.v * dt;
            if (!vrWet(r.x, r.z)) { r.x = _rx; r.z = _rz; r.v *= .5; if (W.t - r.gndT > 4) { r.gndT = W.t; r.tack = -or_(r.tack, 1.0); r.lastTack = W.t; } }   /* a part elől: visszafordul a másik csapásra */
            /* bójakerülés: ugyanaz a szabály, mint nálad (26 m-en belül, a bója a hajó BAL oldalán) */
            /* 2026-11-15: biztonsági háló a gépi hajóknak – ha egy jelnél 2,5 percnél tovább nem boldogul (ütközés, kikerülés, hiba miatt köröz), és már közel jár hozzá,
               a jelet teljesítettnek vesszük; aki 2 perccel a rajtjel után sem rajtolt el szabályosan, azt elindítjuk (a gépi próbán ritkán egy-egy hajó beragadt) */
            if (S.st == "race" && !Js.truthy(r.fin) && !Js.truthy(r.remote))
            {
                if (r._nk == null || Js.num(r._nk) != r.next) { r._nk = (double)r.next; r._mkT = W.t; }
                if (!r.started && S.t > 120) r.started = true;
                else if (r.started && !fin && W.t - or_(r._mkT, W.t) > 150) { var m = S.marks[r.next]; double dm = JsMath.hypot(m.x - r.x, m.z - r.z); if (dm < (m.gate != null ? m.gate.num("w") / 2 + 12 : 32)) { r.next++; r["wide"] = 0.0; } }
            }
            if (S.st == "race" && !Js.truthy(r.fin) && r.started && !(r.next >= S.marks.Count && r.pen > 0))
            {
                if (r.next < S.marks.Count) { if (vrRoundCheck(r, r.next) == 1) { r.next++; r["wide"] = 0.0; } }
                else if (crossLine(r)) {   /* (2026-11-16: a „fin” a tick elején számolódik – a biztonsági háló közben léptethet) */ cbHorn(.4, .12); r.fin = S.t; S.res.push(new JsObj { ["n"] = r.o.name, ["t"] = S.t, ["ai"] = Js.truthy(r.aiTook), ["human"] = Js.truthy(r.human) }); horn(.4, .06); }
            }
            r.prevSide = lineSide(r);
            /* ütközés a saját hajónkkal: szétlöki a két hajót, mindkettő lelassul, koppanás és kiabálás helyett kürt */
            {
                var hg = vrHullGap(S, r); double d = hg.d, dx = hg.nx, dz = hg.nz, HT = S.cls != null ? S.cls.hit : 4.6;
                if (d < HT)
                {
                    double k = (HT - d) / 2; r.x += dx * k; r.z += dz * k; S.x -= dx * k; S.z -= dz * k;
                    if (!Js.truthy(r.bumpT) || W.t - r.bumpT > 3)
                    {
                        r.bumpT = W.t; r.v *= .6; S.v *= .6;
                        try { var a2 = T.ac(); if (a2 != null) { var s2 = a2.createBufferSource(); s2.buffer = T.noiseBuf; var f2 = a2.createBiquadFilter(); f2.type = "lowpass"; f2.frequency.value = 220; var g2 = a2.createGain(); g2.gain.setValueAtTime(.35, a2.currentTime); g2.gain.exponentialRampToValueAtTime(.001, a2.currentTime + .6); s2.connect(f2).connect(g2).connect(T.outBus); s2.start(); } } catch (Exception) { }
                        /* 2026-11-12 13:36 (tulajdonos): büntetés CSAK ütközésért jár. Ha az egyik hajó HÁTULRÓL megy bele a másikba, nem az útjog (starboard) dönt:
                           aki hátulról jött bele, az a hibás. Egyébként az útjogra kötelezett hajó a hibás. Aki a figyelmeztetésre időben kitér, és nincs ütközés, nem kap büntetést. */
                        bool racing2 = S.st == "race" && !Js.truthy(S.fin) && !Js.truthy(r.fin); var rule = racing2 ? vrRule(S, r) : null;
                        /* 15. szabály: aki tisztán hátulról, szél alatt létesített fedést, és ezzel útjogot szerzett, kezdetben helyet kell adnia – ha 3 mp-en belül ütköznek, ő a hibás */
                        if (rule != null && rule.n == 18) { /* a jel-hely szabálya dönt */ }
                        else if (rule != null && (rule.n == 11 || rule.n == 12))
                        {
                            bool bowS = hg.ta > .8 && hg.tb < .25, bowR = hg.tb > .8 && hg.ta < .25, fresh = Js.truthy(r._ovT) && W.t - r._ovT < 3;
                            if (bowS && (rule.n == 12 || fresh || r._rel != "O")) rule = new VrRuleRes { keep = S, n = 12 };            /* az én orrom érte az ő farát: én jöttem bele hátulról */
                            else if (bowR && (rule.n == 12 || fresh || r._rel != "O")) rule = new VrRuleRes { keep = r, n = 12 };       /* az ő orra érte az én faromat */
                            else if (rule.n == 11 && fresh && r._ovBy != null && r._ovBy != rule.keep) rule = new VrRuleRes { keep = r._ovBy, n = 15 };
                        }
                        if (!racing2) { S.msg = "Koccanás a(z) " + r.o.name + " hajóval!"; S.msgT = 3; }
                        else if (rule.keep == (VrBoat)S) { vrFoulMe(r, rule.n); vrHail(rule.n == 10 ? "Starboard! Protest!" : "Protest!"); }
                        else vrFoulRiv(r, rule.n);
                    }
                }
            }
            /* a fedés kialakulásának követése (a 15. szabályhoz) és a forduló-állapot (a 13. szabályhoz) */
            /* 2026-11-12 14:05 (tulajdonos: „a helyadás a bójánál betehető”) – 18. szabály: amikor a páros első hajója eléri a zónát (3 hajóhossz = 45 m), rögzítjük, ki jogosult
               a jel-helyre: fedésben a BELSŐ (a jelhez közelebbi) hajó, fedés nélkül a tisztán ELÖL lévő. Nem alkalmazandó ellentétes csapáson, cirkáló szakaszon (18.1(a)),
               és a rajtjelnél. A jogosultság addig él, amíg mindketten el nem hagyják a zónát. */
            {
                int mi = S.next; var m = S.st == "race" && S.started && r.started && mi < S.marks.Count && r.next == mi ? S.marks[mi] : null;
                if (m == null) r._mk = null;
                else
                {
                    double dS = JsMath.hypot(S.x - m.x, S.z - m.z), dR = JsMath.hypot(r.x - m.x, r.z - m.z), Z = 45 * kz;
                    if (r._mk != null && r._mk.i != mi) r._mk = null;
                    if (r._mk == null && (dS < Z || dR < Z))
                    {
                        bool opp = vrStb(S.b) != vrStb(r.b), beat = vrTwa(S) < JsMath.PI / 2 && vrTwa(r) < JsMath.PI / 2;
                        VrBoat ent = opp && beat ? null : vrAstern(S, r) ? r : vrAstern(r, S) ? (VrBoat)S : (dS < dR ? (VrBoat)S : r); r._mk = new VrMk { i = mi, ent = ent, ovl = !vrAstern(S, r) && !vrAstern(r, S) };
                    }
                    else if (r._mk != null && dS > Z + 12 && dR > Z + 12) r._mk = null;
                }
            }
            {
                vrTackState(r); bool sameT = vrStb(S.b) == vrStb(r.b); string rel2 = !sameT ? "X" : vrAstern(S, r) ? "A" : vrAstern(r, S) ? "B" : "O";
                if (rel2 == "O" && (r._rel == "A" || r._rel == "B")) { r._ovT = W.t; r._ovBy = r._rel == "A" ? (VrBoat)S : r; }
                if (rel2 != "O") r._ovT = 0; r._rel = rel2;
            }
            /* (2026-11-12 13:36: a „közeli keresztezés is szabálytalanság” szabály törölve – ütközés nélkül nincs büntetés) */
            /* megjelenítés */
            var hmR = rwHullMotion(r.hmS ?? (r.hmS = new JsObj()), r.x, r.z, r.b, (S.cls != null ? S.cls.half : 6) * 1.8, S.cls != null && S.cls.half < 4 ? 1.6 : 3.6, dt, rwHullP(S.cls?.id));   /* 2026-11-16: a test alatti átlagos felszínen, a saját lengésidejével (05z) */
            r.g.position.set(r.x, hmR[0], r.z); r.g.rotation.y = JsMath.atan2(f[0], f[1]);
            var OS = r.g.userData.Get<BoatS>("S"); var wfv = vfwd(S.wf); double yaw = r.g.rotation.y; var Xv = new double[] { JsMath.cos(yaw), -JsMath.sin(yaw) };
            OS.side = (wfv[0] * Xv[0] + wfv[1] * Xv[1]) > 0 ? -1 : 1; OS.boom = clamp((twa - 28) * .78, 7, 82) * D2R * OS.side; OS.jib = clamp((twa - 28) * .55, 8, 52) * D2R; OS.luff = clamp(1 - (twa - 18) / 18, 0, 1);
            OS.spin += ((spin ? 1 : 0) - OS.spin) * JsMath.min(1, dt * .35);
            {
                var tw2 = new double[] { wfv[0] * S.tws * or_(r.gkL, 1.0), wfv[1] * S.tws * or_(r.gkL, 1.0) }; var aw2 = new double[] { tw2[0] + f[0] * r.v / VR_SPD, tw2[1] + f[1] * r.v / VR_SPD }; double aws2 = JsMath.hypot(aw2[0], aw2[1]), awa2 = JsMath.acos(clamp((aw2[0] * f[0] + aw2[1] * f[1]) / or_(aws2, 1.0), -1, 1)) * R2D;
                OS.awa = awa2; OS.aws = aws2; OS.gust = or_(r.gkL, 1.0); r.heel = r.heel + (heelEq(awa2, aws2) * (1 - OS.spin * .75 * clamp((awa2 - 75) / 55, 0, 1)) * (1 + OS.spin * .5 * clamp(1 - (awa2 - 75) / 45, 0, 1)) - r.heel) * JsMath.min(1, dt * 1.2); OS.heel = -OS.side * r.heel + (OS.spin > .5 ? JsMath.sin(W.t * 1.2 + r.ph) * .05 : 0);
            }
            OS.pitch = -hmR[1];   /* 2026-11-16 03:06: a dőlés az eredeti (tulajdonos) – a modellből csak a bólintás */
            double d2 = JsMath.hypot(r.x - S.x, r.z - S.z); r.g.userData.Get<Action<double>>("update")(dt);   /* minden képkockán, távol is (ne „ugráljon” a vitorla) */
            r.wk.push(r.x, r.z, r.g.rotation.y, r.v, dt);   // JS: 6. paraméter (.05) – a push 5 paraméteres, figyelmen kívül marad
            /* névtábla a hajó fölött (helyezéssel), 25–220 m között látszik */
            r.lbl.visible = d2 > 25 * kz && d2 < 220;
            if (r.lbl.visible) { r.lbl.position.set(r.x, (Js.truthy(S.pb) ? 8 : 22) + JsMath.sin(W.t + r.i) * .3, r.z); double k = clamp(d2 * .03, 2.5, 7); r.lbl.scale.set(k, k * .32, 1); r.lbl.userData.Get<Action<List<string>>>("set")(new List<string> { r.o.name, Js.truthy(r.fin) ? $"befutott: {S.res.findIndex((q) => q.str("n") == r.o.name) + 1}." : $"{Js.str(JsMath.round(d2))} m · {(r.next < S.marks.Count ? (r.next + 1) + ". bója felé" : "a befutó felé")}" }); }
        }
        static void vrFinish()
        {
            var S = VRR; int me = S.res.findIndex((q) => q.truthy("me"));
            if (!Js.truthy(S.lvl))
            {
                S.st = "done"; try { localStorage.setItem("zephyr-vr-oktato", "1"); } catch (Exception) { } S.msg = "🎓 OKTATÁS KÉSZ! Tudsz kormányozni, fordulni, bóját kerülni és befutni. Jöhet az 1. futam!"; S.msgT = 999; W.panelDirty = 1;
                S.podium.userData.Get<Action<List<string>>>("set")(new List<string> { "🎓 Oktatás kész!", "Kormányzás ✓  Holtszög ✓  Forduló ✓", "Bójakerülés ✓  Perdülés ✓  Befutó ✓", "Időd: " + mmss(S.t), "Jöhet az 1. futam!" }); S.podium.visible = true; return;
            }
            /* bajnokság: helyezési pontok (a nem befutó 5 pontot kap); 5 futam után a legkevesebb pont nyer */
            try { vrSeriesAdd(); } catch (Exception e) { console.warn("sorozat", e); }   /* 2026-11-14: RRS A4 pontozás, 5 futamos sorozat, trófeák (05e) */
            var best = S.best[Js.str(S.lvl)]; if (me >= 0 && !S.dnf && (!Js.truthy(best) || S.res[me].num("t") < Js.num(best))) { S.best[Js.str(S.lvl)] = S.res[me].num("t"); try { localStorage.setItem("zephyr-vr-verseny", JSON.stringify(S.best)); } catch (Exception) { } }
            S.st = "done"; S.msg = S.dnf ? "Nem értél be – próbáld újra!" : me == 0 ? "🏆 GYŐZELEM!" : $"{me + 1}. hely"; S.msgT = 999; W.panelDirty = 1;
            /* eredménytábla a kormány fölött, előtted */
            S.podium.userData.Get<Action<List<string>>>("set")(new List<string> { S.dnf ? "Nem értél be" : me == 0 ? "🏆 GYŐZELEM!" : $"{me + 1}. hely" }.concat(S.res.map((q, i) => $"{i + 1}. {q.str("n")} – {(q.truthy("dnf") ? "nem ért be" : mmss(q.num("t")))}"))); S.podium.visible = true;
            {
                var c = T.camObj; var hw = new THREE.Vector3(); var q = new THREE.Quaternion(); c.getWorldPosition(hw); c.getWorldQuaternion(q); var fw = new THREE.Vector3(0, 0, -1).applyQuaternion(q); fw.y = 0; if (fw.lengthSq() < 1e-4) fw.set(0, 0, -1); fw.normalize();
                var p = hw.clone().addScaledVector(fw, 2.6); p.y = hw.y + .1; W.root.updateMatrixWorld(true); S.podium.position.copy(W.root.worldToLocal(p.clone()));
                bool hasF = (S.fouls ?? new List<VrFoul>()).Count > 0; if (hasF && T.inVR) { p.addScaledVector(new THREE.Vector3(-fw.z, 0, fw.x), -1.5); S.podium.position.copy(W.root.worldToLocal(p.clone())); p.addScaledVector(new THREE.Vector3(-fw.z, 0, fw.x), 3.2); }
                vrFoulBoard(W.root.worldToLocal(p.clone()));
            }
            if (me == 0) { new List<double> { 0, 400, 800 }.forEach((d) => setTimeout(() => horn(.35, .12), d)); }
        }
        static readonly Func<double, string> mmss = (t) => { double s = JsMath.max(0, JsMath.abs(t)); return $"{(t < 0 ? "−" : "")}{Js.str(JsMath.floor(s / 60))}:{Js.str(JsMath.floor(s % 60)).padStart(2, "0")}"; };
        static int vrPlace()
        {
            var S = VRR; Func<VrBoat, double> prog = (o) => (Js.truthy(o.fin) ? 1e6 - o.fin.Value : 0) + o.next * 1e4 - JsMath.hypot((o == (VrBoat)S ? S.tgt : null) != null ? S.tgt.x - o.x : 0, (o == (VrBoat)S && S.tgt != null) ? S.tgt.z - o.z : 0);
            var all = new List<VrBoat> { S }.concat(S.riv).map((o) => (o: o, p: prog(o))).sort((a, b) => b.p - a.p); return all.findIndex((q) => q.o == (VrBoat)S) + 1;
        }
        /* műszerek: a talapzati kijelzők (sebesség, szél, bója iránya) és az árbóckijelző (idő, helyezés) */
        /* ideális útvonal egy szakaszon: szél ellen / hátszélben két csapásban (halzon a laylinig, majd fordulás / jibbelés), különben egyenesen */
        static List<VrPt> vrLegPath(VrPt A, VrPt B, double wf)
        {
            double brg = JsMath.atan2(B.x - A.x, -(B.z - A.z)), rel = JsMath.abs(wrapA(brg - (wf + JsMath.PI)));   /* a széllel szembeni irány: wf+π (a szél „felől” jön) */
            bool up = JsMath.abs(wrapA(brg - wf - JsMath.PI)) > JsMath.PI - 40 * D2R ? false : false;
            bool toWind = JsMath.abs(wrapA(brg - wf)) < 42 * D2R, downW = JsMath.abs(wrapA(brg - wf - JsMath.PI)) < 28 * D2R;
            if (!toWind && !downW) return new List<VrPt> { A, B };
            double off = toWind ? 45 * D2R : (180 - 150) * D2R, @base = toWind ? wf : wf + JsMath.PI;
            var d1 = new double[] { JsMath.sin(@base + off), -JsMath.cos(@base + off) }; var d2 = new double[] { JsMath.sin(@base - off), -JsMath.cos(@base - off) };
            Func<double[], double[], VrPt> solve = (u, v) => { double bx = B.x - A.x, bz = B.z - A.z, det = u[0] * v[1] - u[1] * v[0]; if (JsMath.abs(det) < 1e-6) return null; double t1 = (bx * v[1] - bz * v[0]) / det, t2 = (u[0] * bz - u[1] * bx) / det; return t1 > 0 && t2 > 0 ? new VrPt { x = A.x + u[0] * t1, z = A.z + u[1] * t1 } : null; };
            var P = solve(d1, d2) ?? solve(d2, d1); return P != null ? new List<VrPt> { A, P, B } : new List<VrPt> { A, B };
        }
        /* 2026-11-11 (a tulajdonos kérése): verseny közben nem olvasni kell, hanem LÁTNI. A kokpitban két műszer van:
           RADAR (felülnézet: a hajó középen, orr felfelé; bóják számozva, a következő kiemelve és vonallal összekötve; célvonal; ellenfelek; sarokban sebesség és idő)
           és SZÉLMŰSZER (tárcsa: honnan fúj a szél a hajóhoz képest, a piros sáv a holtszög; középen a szélerősség csomóban). */
        /* 2026-11-12 08:27 (tulajdonos: „a fedélzeti computer legyen rendkívül kidolgozott és nagyon részletes – erről kap minden tájékoztatást a versenyző: a saját hajó,
           a többi hajó, a bója helyzete, és mutassa, hogyan fordulok a bója körül; látványos, szép, részletgazdag műszer”): teljes térképplotter –
           felső sáv (cél, távolság, érkezési idő, állapotjelző), térkép (iránytűgyűrű, távolsággyűrűk, szél és holtszög, cirkálóhatárok, pálya, ajánlott kerülési ív nyilakkal,
           26 m-es kerülési zóna, saját nyomvonal és irányvonal, ellenfelek névvel és sebességvektorral, rajt-/célkapu), alsó sáv (idő, hely, sebesség, VMG, irány, szél) és rangsor. */
        /* a kijelző segítő sora: a helyzetből számolt, egyszerű, magyar utasítás (prioritás szerint) */
        static string[] vrHint(VrBoat S0, VrPt tg, double dT, double relT, bool gate, bool finNow)
        {
            var S = VRR;
            if (S.pen > 0) return new[] { $"⚠ BÜNTETÉS: fordulj egy teljes kört (360°) – még {Js.str(S.pen)}×", "#b3261e" };
            if (Js.truthy(S.ocs)) return new[] { "⚠ KORAI RAJT: fordulj vissza a rajtvonal mögé, és lépd át újra", "#b3261e" };
            if (S.st == "pre") return new[] { S.t > -12 ? "Készülj! Állj a vonal mögé, orral a kapu felé" : $"Rajtig {mmss(-S.t)} – maradj a rajtvonal mögött, a két rajtbója között", "#1f6fb5" };
            if (Js.truthy(S.fin)) return new[] { "🏁 Befutottál! Gratulálunk", "#1e8e4f" };
            if (!S.started) return new[] { "RAJT! Haladj át a két rajtbója KÖZÖTT a pálya felé", "#c98a00" };
            double brg = JsMath.atan2(tg.x - S.x, -(tg.z - S.z)), off = JsMath.abs(wrapA(brg - S.wf)) * R2D; string side = wrapA(brg - S.b) > 0 ? "jobbra" : "balra"; double deg = JsMath.round(JsMath.abs(relT) * R2D);
            if (finNow) return new[] { dT < 60 ? "CÉL előtted – haladj át a két célbója KÖZÖTT" : $"CÉL: {Js.str(JsMath.round(dT))} m · {(deg < 6 ? "egyenesen előre" : Js.str(deg) + "° " + side)}", "#1e8e4f" };
            var nx = S.next + 1 < S.marks.Count ? new VrPt { x = S.marks[S.next + 1].x, z = S.marks[S.next + 1].z } : finMid(); var m = tg; double nb = JsMath.atan2(nx.x - m.x, -(nx.z - m.z)), turn = wrapA(nb - JsMath.atan2(m.x - S.x, -(m.z - S.z))); string nd = turn > 0 ? "jobbra" : "balra";
            if (dT < 45) { var mk = S.marks[S.next]; string nn = S.next + 1 < S.marks.Count ? vrMkName(S.marks[S.next + 1], S.next + 1) : "cél"; return new[] { mk.gate != null ? $"KAPU: haladj át a két bója KÖZÖTT – utána fordulj {nd}, irány: {nn}" : $"KERÜLÉS: {vrMkName(mk, S.next)} – {(mk.sd == -1 ? "JOBB kéz felől hagyd ↻" : "BAL kéz felől hagyd ↺")} – utána fordulj {nd}, irány: {nn}", mk.sd == -1 ? "#1e8e4f" : "#c98a00" }; }
            if (off < 40)
            { /* a bója a szélben van: cirkálni kell; a fordulópont: ha a bója már a másik csapáson elérhető */
                double tw = JsMath.abs(wrapA(S.wf - S.b)) * R2D, other = JsMath.abs(wrapA(brg - (S.wf + (wrapA(S.wf - S.b) > 0 ? -1 : 1) * 44 * D2R))) * R2D;
                if (other < 8) return new[] { $"FORDULJ MOST! A másik csapáson eléred a {S.next + 1}. bóját ({Js.str(JsMath.round(dT))} m)", "#2e7d32" };
                return new[] { $"Cirkálj: a {vrMkName(S.marks[S.next], S.next)} a szélben van, {Js.str(JsMath.round(dT))} m · tartsd {(tw < 36 ? "lejjebb – túl éles vagy!" : "a csapást")}", "#1f6fb5" };
            }
            return new[] { $"{vrMkName(S.marks[S.next], S.next)}: {Js.str(JsMath.round(dT))} m · {(deg < 6 ? "egyenesen előtted ✓" : "kormányozz " + Js.str(deg) + "°-ot " + side)}", "#1f6fb5" };
        }
        static void vrChartOld()
        {   /* 2026-11-15: helyette az új kijelző (05y: vrChart) */
            var S = VRR; var t = S.ck.Get<THREE.Texture>("chartT"); if (t == null) return;
            var g = ((HtmlElement)t.image).getContext("2d"); double W2 = 1024; var C = S.C;   // JS: t._canvas – a CanvasTexture vászna
            double cx = W2 / 2, cy = 562, RR = 288; var RCOL = new List<string> { "#7fd3ff", "#b6f09c", "#f5a6ff", "#ffd9a0" };
            var bgG = g.createLinearGradient(0, 0, 0, W2); bgG.addColorStop(0, "#061726"); bgG.addColorStop(1, "#020a12"); g.fillStyle = bgG; g.fillRect(0, 0, W2, W2);
            var lineMid = new VrPt { x = (C.line.a.x + C.line.b.x) / 2, z = (C.line.a.z + C.line.b.z) / 2 }; bool gate = S.st == "pre" || Js.truthy(S.ocs) || (S.st == "race" && !S.started) || S.next >= S.marks.Count, finNow = S.started && !Js.truthy(S.ocs) && S.next >= S.marks.Count; var tg = gate ? (finNow ? finMid() : lineMid) : new VrPt { x = S.marks[S.next].x, z = S.marks[S.next].z };
            double dT = JsMath.hypot(tg.x - S.x, tg.z - S.z), span = clamp(dT * 1.12, 90, 1200), k = RR / span, c0 = JsMath.cos(-S.b), s0 = JsMath.sin(-S.b);
            Func<double, double, double[]> P = (x, z) => { double dx = x - S.x, dz = z - S.z; return new[] { cx + (dx * c0 - dz * s0) * k, cy + (dx * s0 + dz * c0) * k }; };
            Func<double, double[]> dir = (brg) => { double a = brg - S.b; return new[] { JsMath.sin(a), -JsMath.cos(a) }; };   /* világirány → képernyőirány (a hajó orra felül) */
            double brgT = JsMath.atan2(tg.x - S.x, -(tg.z - S.z)), relT = wrapA(brgT - S.b), vmg = S.v * JsMath.cos(relT); double? eta = vmg > .4 ? dT / vmg : (double?)null;
            /* nyomvonal gyűjtése */
            if (S.trail == null || S.trailL != S.lvl || S.t < -44) { S.trail = new List<double>(); S.trailL = S.lvl; } if (!Js.truthy(S.trailT) || W.t - S.trailT > 1.2) { S.trailT = W.t; S.trail.push(S.x, S.z); if (S.trail.Count > 240) S.trail.splice(0, 2); }
            /* ---------- térkép */
            g.save(); g.beginPath(); g.arc(cx, cy, RR, 0, TAU); var wg = g.createRadialGradient(cx, cy, 20, cx, cy, RR); wg.addColorStop(0, "#0d3a5c"); wg.addColorStop(1, "#06243a"); g.fillStyle = wg; g.fill(); g.clip();
            /* holtszög (a szélbe ±38°): halvány piros cikk a hajótól */
            {
                var w = dir(S.wf); double a = JsMath.atan2(w[1], w[0]); g.fillStyle = "rgba(229,57,47,.16)"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, RR, a - 38 * D2R, a + 38 * D2R); g.closePath(); g.fill();
                g.strokeStyle = "rgba(229,57,47,.55)"; g.lineWidth = 2; new List<double> { -38, 38 }.forEach((d) => { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + JsMath.cos(a + d * D2R) * RR, cy + JsMath.sin(a + d * D2R) * RR); g.stroke(); });
            }
            /* 2026-11-14 22:48 (tulajdonos: „a műszeren legyen mutatva a szélirány”): a térképen végigfutó SZÉLCSÍKOK – a szél felől a szél alá vonulnak */
            {
                var w = dir(S.wf + JsMath.PI); double px = -w[1], py = w[0], ph = (W.t * .35) % 1; g.strokeStyle = "rgba(160,220,255,.32)"; g.lineWidth = 3; g.lineCap = "round";
                for (int k2 = -6; k2 <= 6; k2++) for (int j = -4; j <= 4; j++) { double o = (j + ph + ((k2 * 37) % 7) / 7.0) * RR * .5, off = k2 * RR * .17, x0 = cx + px * off + w[0] * o, y0 = cy + py * off + w[1] * o; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w[0] * 34, y0 + w[1] * 34); g.stroke(); }
                g.lineCap = "butt";
            }
            /* távolsággyűrűk + szálkereszt */
            double step = span > 700 ? 200 : span > 300 ? 100 : span > 140 ? 50 : 25; g.lineWidth = 2; g.font = "600 22px system-ui"; g.textAlign = "left";
            for (double r = step; r * k < RR; r += step) { g.strokeStyle = "rgba(127,211,255,.22)"; g.setLineDash(6, 8); g.beginPath(); g.arc(cx, cy, r * k, 0, TAU); g.stroke(); g.setLineDash(); g.fillStyle = "rgba(127,211,255,.75)"; g.fillText(Js.str(r) + " m", cx + 8, cy - r * k - 5); }
            g.strokeStyle = "rgba(127,211,255,.12)"; g.beginPath(); g.moveTo(cx - RR, cy); g.lineTo(cx + RR, cy); g.moveTo(cx, cy - RR); g.lineTo(cx, cy + RR); g.stroke();
            /* cirkálóhatárok (layline) a következő bójához: a szélhez ±42°-on húzott zöld szaggatott vonalak */
            if (!gate) { var b = P(tg.x, tg.z); g.strokeStyle = "rgba(124,252,154,.45)"; g.lineWidth = 3; g.setLineDash(10, 10); new List<double> { -42, 42 }.forEach((d) => { var v = dir(S.wf + JsMath.PI + d * D2R); g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[0] + v[0] * RR * 2, b[1] + v[1] * RR * 2); g.stroke(); }); g.setLineDash(); }
            /* a pálya: rajt → bóják → cél */
            var way = new List<VrPt> { lineMid }.concat(S.marks.map((m) => new VrPt { x = m.x, z = m.z }), new List<VrPt> { finMid() });
            for (int i = 0; i < way.Count - 1; i++) { var a = P(way[i].x, way[i].z); var b = P(way[i + 1].x, way[i + 1].z); g.setLineDash(14, 12); g.lineWidth = 4; g.strokeStyle = i < S.next ? "rgba(160,180,200,.2)" : "rgba(255,209,102,.5)"; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
            g.setLineDash();
            /* saját nyomvonal (halványuló) */
            { var T2 = S.trail; int n = T2.Count / 2; for (int i = 1; i < n; i++) { var a = P(T2[i * 2 - 2], T2[i * 2 - 1]); var b = P(T2[i * 2], T2[i * 2 + 1]); g.strokeStyle = $"rgba(255,120,100,{Js.str(.12 + .55 * i / n)})"; g.lineWidth = 4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
            /* célkapu (külön célvonal) */
            if (C.fin != null) { var fa = P(C.fin.a.x, C.fin.a.z); var fb = P(C.fin.b.x, C.fin.b.z); bool on = S.started && S.next >= S.marks.Count; g.strokeStyle = on ? "#ffe14d" : "rgba(255,225,77,.6)"; g.lineWidth = on ? 10 : 5; g.beginPath(); g.moveTo(fa[0], fa[1]); g.lineTo(fb[0], fb[1]); g.stroke(); new List<double[]> { fa, fb }.forEach((q) => { g.fillStyle = "#ffd21a"; g.beginPath(); g.arc(q[0], q[1], on ? 14 : 9, 0, TAU); g.fill(); g.strokeStyle = "#04121f"; g.lineWidth = 3; g.stroke(); }); }
            /* rajt-/célkapu */
            {
                var a = P(C.line.a.x, C.line.a.z); var b = P(C.line.b.x, C.line.b.z); g.strokeStyle = gate ? "#7CFC9A" : "rgba(255,255,255,.65)"; g.lineWidth = gate ? 10 : 5; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
                new List<double[]> { a, b }.forEach((q) => { g.fillStyle = gate ? "#7CFC9A" : "#ffffff"; g.beginPath(); g.arc(q[0], q[1], gate ? 14 : 9, 0, TAU); g.fill(); g.strokeStyle = "#04121f"; g.lineWidth = 3; g.stroke(); });
                if (gate)
                {
                    var m = P(lineMid.x, lineMid.z); var u = dir(JsMath.atan2(C.u[0], -C.u[1]) + (S.next >= S.marks.Count && S.started ? JsMath.PI : 0)); double ph = (W.t * .9) % 1; g.fillStyle = "#7CFC9A";
                    for (int j = 0; j < 3; j++) { double o = (j + ph) * 26 - 40, x = m[0] + u[0] * o, y = m[1] + u[1] * o; g.globalAlpha = .35 + .2 * j; g.beginPath(); g.moveTo(x + u[0] * 16, y + u[1] * 16); g.lineTo(x - u[1] * 18, y + u[0] * 18); g.lineTo(x + u[1] * 18, y - u[0] * 18); g.closePath(); g.fill(); }
                    g.globalAlpha = 1;
                    bool fin2 = S.next >= S.marks.Count && S.started; g.fillStyle = "#7CFC9A"; g.font = "800 26px system-ui"; g.textAlign = "center"; g.lineWidth = 6; g.strokeStyle = "#04121f"; var tx2 = (fin2 ? "CÉL" : "RAJT") + " – a két bója KÖZÖTT"; g.strokeText(tx2, m[0], m[1] - 58); g.fillText(tx2, m[0], m[1] - 58);
                    /* mindkét kapubója külön jelölve: kockás zászló (cél) / zöld zászló (rajt) és „bója” felirat */
                    new List<double[]> { a, b }.forEach((q, qi) =>
                    {
                        g.strokeStyle = "#ffffff"; g.lineWidth = 3; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0], q[1] - 44); g.stroke();
                        for (int cx2 = 0; cx2 < 4; cx2++) for (int cy2 = 0; cy2 < 3; cy2++) { g.fillStyle = fin2 ? ((cx2 + cy2) % 2 != 0 ? "#ffffff" : "#111418") : "#7CFC9A"; g.fillRect(q[0] + cx2 * 8, q[1] - 44 + cy2 * 8, 8, 8); }
                        g.font = "700 20px system-ui"; g.textAlign = qi != 0 ? "left" : "right"; g.fillStyle = "#ffffff"; g.lineWidth = 5; g.strokeStyle = "#04121f"; g.strokeText("kapubója", q[0] + (qi != 0 ? 20 : -20), q[1] + 30); g.fillText("kapubója", q[0] + (qi != 0 ? 20 : -20), q[1] + 30);
                    });
                }
            }
            /* egyenes irányvonal a célig + a hajó orrvonala */
            {
                var b = P(tg.x, tg.z); g.strokeStyle = "#ffd166"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(b[0], b[1]); g.stroke();
                g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 3; g.setLineDash(4, 10); g.beginPath(); g.moveTo(cx, cy - 40); g.lineTo(cx, cy - RR); g.stroke(); g.setLineDash();
            }
            /* bóják; a soron következőnél: 26 m-es kerülési zóna, AJÁNLOTT KERÜLÉSI ÍV futó nyilakkal (a bója bal kéz felől marad) */
            S.marks.forEach((m, i) =>
            {
                var xy = P(m.x, m.z); double x = xy[0], y = xy[1]; bool cur = i == S.next && !gate, done = i < S.next; double r = cur ? 30 : 20;
                if (cur)
                {
                    double Rz = JsMath.max(26 * k, r + 26), Ra = JsMath.max(15 * k, r + 14);
                    g.fillStyle = "rgba(255,225,77,.10)"; g.beginPath(); g.arc(x, y, Rz, 0, TAU); g.fill(); g.strokeStyle = "rgba(255,225,77,.6)"; g.lineWidth = 3; g.setLineDash(8, 8); g.beginPath(); g.arc(x, y, Rz, 0, TAU); g.stroke(); g.setLineDash();
                    /* a hajó felőli oldalról indulva, az óramutatóval ELLENTÉTESEN körbe (képernyőn: csökkenő szög) */
                    double a0 = JsMath.atan2(cy - y, cx - x) - .9, sweep = JsMath.PI * 1.5; g.strokeStyle = "#ffe14d"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.arc(x, y, Ra, a0, a0 - sweep, true); g.stroke(); g.lineCap = "butt";
                    double ph = (W.t * .5) % 1;
                    for (int j = 0; j < 5; j++)
                    {
                        double th = a0 - sweep * ((j + ph) / 5), ex = x + Ra * JsMath.cos(th), ey = y + Ra * JsMath.sin(th), tx = JsMath.sin(th), ty = -JsMath.cos(th), nx = JsMath.cos(th), ny = JsMath.sin(th);
                        g.fillStyle = "#fff6b0"; g.strokeStyle = "#7a5b00"; g.lineWidth = 2; g.beginPath(); g.moveTo(ex + tx * 20, ey + ty * 20); g.lineTo(ex + nx * 14 - tx * 8, ey + ny * 14 - ty * 8); g.lineTo(ex - nx * 14 - tx * 8, ey - ny * 14 - ty * 8); g.closePath(); g.fill(); g.stroke();
                    }
                    g.fillStyle = "#ffe14d"; g.font = "800 24px system-ui"; g.textAlign = "center"; g.fillText("BAL KÉZ FELŐL ↺", x, y - Rz - 10);
                }
                g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = done ? "#2fbf71" : cur ? "#ffb703" : "#ff7a00"; g.fill(); g.lineWidth = 4; g.strokeStyle = "#fff"; g.stroke();
                g.fillStyle = done ? "#ffffff" : "#0b1b2a"; g.font = $"900 {(cur ? 38 : 26)}px system-ui"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(done ? "✓" : Js.str(i + 1), x, y + 2); g.textBaseline = "alphabetic";
            });
            /* ellenfelek: hajótest-alak, sebességvektor, név; aki büntetőben van: piros gyűrű */
            S.riv.forEach((r, i) =>
            {
                var xy = P(r.x, r.z); double x = xy[0], y = xy[1]; var col = RCOL[i % RCOL.Count]; var v = dir(r.b); double L = clamp(r.v * 6 * k, 14, 70);
                g.strokeStyle = col; g.globalAlpha = .7; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + v[0] * (L + 20), y + v[1] * (L + 20)); g.stroke(); g.globalAlpha = 1;
                g.save(); g.translate(x, y); g.rotate(r.b - S.b); g.fillStyle = col; g.strokeStyle = "#04121f"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(13, -6, 10, 18); g.lineTo(-10, 18); g.quadraticCurveTo(-13, -6, 0, -24); g.closePath(); g.fill(); g.stroke(); g.restore();
                if (r.pen > 0) { g.strokeStyle = "#ff4b3a"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 32, 0, TAU); g.stroke(); }
                var nm = Js.str(r.o.name ?? "").split(" ")[0].slice(0, 9); g.font = "700 22px system-ui"; g.textAlign = "left"; g.lineWidth = 5; g.strokeStyle = "#04121f"; g.strokeText(nm, x + 18, y - 14); g.fillStyle = col; g.fillText(nm, x + 18, y - 14);
            });
            /* saját hajó: nagy, piros hajótest, fehér szegéllyel, vitorlával a szél alatti oldalon */
            g.save(); g.translate(cx, cy); g.shadowColor = "rgba(255,90,70,.9)"; g.shadowBlur = 22; g.fillStyle = "#ff4b3a"; g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -44); g.quadraticCurveTo(24, -12, 18, 34); g.lineTo(-18, 34); g.quadraticCurveTo(-24, -12, 0, -44); g.closePath(); g.fill(); g.shadowBlur = 0; g.stroke();
            { double ws = wrapA(S.wf - S.b) > 0 ? -1 : 1; g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -18); g.quadraticCurveTo(ws * 16, 2, ws * 14, 26); g.stroke(); }
            g.restore();
            g.restore();
            /* ---------- iránytűgyűrű a térkép körül (a hajó orra felül; É/K/D/Ny forog) */
            g.strokeStyle = "#2f5f80"; g.lineWidth = 34; g.beginPath(); g.arc(cx, cy, RR + 17, 0, TAU); g.stroke(); g.strokeStyle = "#8fc7ea"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, RR, 0, TAU); g.stroke(); g.beginPath(); g.arc(cx, cy, RR + 34, 0, TAU); g.stroke();
            for (int d = 0; d < 360; d += 10)
            {
                var v = dir(d * D2R); bool big = d % 30 == 0; double r0 = RR + 2, r1 = RR + (big ? 16 : 9); g.strokeStyle = "#e9f6ff"; g.lineWidth = big ? 3 : 1.5; g.beginPath(); g.moveTo(cx + v[0] * r0, cy + v[1] * r0); g.lineTo(cx + v[0] * r1, cy + v[1] * r1); g.stroke();
                if (d % 90 == 0) { g.fillStyle = d != 0 ? "#e9f6ff" : "#ff6a5a"; g.font = "900 26px system-ui"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(new[] { "É", "K", "D", "Ny" }[d / 90], cx + v[0] * (RR + 22), cy + v[1] * (RR + 22)); g.textBaseline = "alphabetic"; }
            }
            /* orrjelző (fent) */
            g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(cx, cy - RR + 4); g.lineTo(cx - 14, cy - RR - 22); g.lineTo(cx + 14, cy - RR - 22); g.closePath(); g.fill();
            /* szélnyíl: a gyűrűn kívülről a hajó felé fúj */
            {
                var w = dir(S.wf); double a = JsMath.atan2(w[1], w[0]), px = cx + w[0] * (RR + 62), py = cy + w[1] * (RR + 62); g.save(); g.translate(px, py); g.rotate(a + JsMath.PI / 2); g.fillStyle = "#58c7ff"; g.strokeStyle = "#04121f"; g.lineWidth = 3;
                g.beginPath(); g.moveTo(0, 30); g.lineTo(22, -6); g.lineTo(9, -6); g.lineTo(9, -30); g.lineTo(-9, -30); g.lineTo(-9, -6); g.lineTo(-22, -6); g.closePath(); g.fill(); g.stroke(); g.restore();
                double lx = cx + w[0] * (RR + 62), ly = cy + w[1] * (RR + 62) + (w[1] > 0 ? 44 : -40); g.font = "900 24px system-ui"; g.textAlign = "center"; g.lineWidth = 6; g.strokeStyle = "#04121f"; g.strokeText("SZÉL", lx, ly); g.fillStyle = "#58c7ff"; g.fillText("SZÉL", lx, ly);
            }
            /* a cél iránya a gyűrűn (sárga háromszög) */
            { var v = dir(brgT); g.save(); g.translate(cx + v[0] * (RR + 17), cy + v[1] * (RR + 17)); g.rotate(JsMath.atan2(v[1], v[0]) + JsMath.PI / 2); g.fillStyle = "#ffd166"; g.strokeStyle = "#04121f"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -17); g.lineTo(15, 13); g.lineTo(-15, 13); g.closePath(); g.fill(); g.stroke(); g.restore(); }
            /* ---------- felső sáv */
            Action<double, double, double, double, string> pill = (x, y, w, h, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); };
            pill(12, 10, 1000, 112, "rgba(10,34,54,.95)"); g.strokeStyle = "#2f5f80"; g.lineWidth = 3; g.beginPath(); g.roundRect(12, 10, 1000, 112, 16); g.stroke();
            g.textAlign = "left"; g.fillStyle = "#ffd166"; g.font = "800 30px system-ui"; g.fillText(gate ? (S.next >= S.marks.Count && S.started ? "CÉLVONAL" : "RAJTVONAL") : $"{S.next + 1}. BÓJA / {S.marks.Count}", 30, 46);
            g.fillStyle = "#ffffff"; g.font = "900 62px system-ui"; g.fillText(Js.str(JsMath.round(dT)) + " m", 30, 108);
            g.textAlign = "center"; g.fillStyle = "#7fd3ff"; g.font = "700 26px system-ui"; g.fillText("ÉRKEZÉS", 420, 46); g.fillStyle = "#ffffff"; g.font = "800 54px system-ui"; g.fillText(eta != null && eta < 3600 ? mmss(eta.Value) : "–:––", 420, 106);
            g.fillStyle = "#7fd3ff"; g.font = "700 26px system-ui"; g.fillText("KORMÁNYOZZ", 620, 46); g.fillStyle = JsMath.abs(relT) < .12 ? "#7CFC9A" : "#ffffff"; g.font = "800 54px system-ui"; g.fillText(JsMath.abs(relT) < .06 ? "✓ jó" : (relT > 0 ? "▶ " : "◀ ") + Js.str(JsMath.round(JsMath.abs(relT) * R2D)) + "°", 620, 106);
            {
                var st = S.pen > 0 ? new[] { "BÜNTETŐ", Js.str(S.pen) + " × 360°", "#b3261e" } : Js.truthy(S.ocs) ? new[] { "HIBÁS RAJT", "vissza!", "#b3261e" } : S.st == "pre" ? new[] { "RAJTIG", mmss(-S.t), "#1f6fb5" } : Js.truthy(S.fin) ? new[] { "BEFUTOTTÁL", mmss(S.fin.Value), "#1e8e4f" } : !S.started ? new[] { "RAJT!", "a kapun át", "#c98a00" } : new[] { "VERSENY", mmss(S.t), "#1e8e4f" };
                pill(772, 18, 232, 96, st[2]); g.textAlign = "center"; g.fillStyle = "#ffffff"; g.font = "800 26px system-ui"; g.fillText(st[0], 888, 50); g.font = "900 44px system-ui"; g.fillText(st[1], 888, 100);
            }
            /* ---------- 2026-11-14 22:48: PÁLYASZAKASZ-SÁV – minden szakasz egy cella (rajt → bóják → cél), a mostani kiemelve, a jellegével (felszél/félszél/hátszél) */
            {
                var pts = new List<VrPt> { lineMid }.concat(S.marks.map((m) => new VrPt { x = m.x, z = m.z }), new List<VrPt> { finMid() }); int nL = pts.Count - 1, cur = S.st == "pre" || !S.started ? -1 : JsMath.min(S.next, nL - 1); double x0 = 12, w0 = 1000, cw = w0 / (nL + 1), y0 = 128, hh = 48;
                Func<VrPt, VrPt, string[]> legKind = (a, b) => { double brg = JsMath.atan2(b.x - a.x, -(b.z - a.z)), d = JsMath.abs(wrapA(brg - S.wf)) * R2D; return d < 50 ? new[] { "FELSZÉL", "cirkálás", "#ff9a8a" } : d < 120 ? new[] { "FÉLSZÉL", "egyenesen", "#ffd166" } : new[] { "HÁTSZÉL", "spinakker", "#7CFC9A" }; };
                pill(x0, y0, w0, hh, "rgba(10,34,54,.95)");
                { bool st0 = cur < 0; g.fillStyle = st0 ? "#1e8e4f" : "rgba(127,211,255,.12)"; g.beginPath(); g.roundRect(x0 + 4, y0 + 4, cw - 8, hh - 8, 10); g.fill(); g.fillStyle = "#fff"; g.font = "800 22px system-ui"; g.textAlign = "center"; g.fillText(st0 ? "▶ RAJT" : "RAJT ✓", x0 + cw / 2, y0 + 32); }
                for (int i = 0; i < nL; i++)
                {
                    double xx = x0 + cw * (i + 1); bool on = i == cur, done = i < cur; var kk = legKind(pts[i], pts[i + 1]); string to = i + 1 < nL ? $"{i + 1}. bója" : "CÉL";
                    g.fillStyle = on ? "#c98a00" : done ? "rgba(47,191,113,.25)" : "rgba(127,211,255,.12)"; g.beginPath(); g.roundRect(xx + 4, y0 + 4, cw - 8, hh - 8, 10); g.fill(); if (on) { g.strokeStyle = "#ffe14d"; g.lineWidth = 3; g.stroke(); }
                    g.textAlign = "center"; g.fillStyle = on ? "#fff" : done ? "#9be7b8" : "#cfe3f2"; uiFit(g, (done ? "✓ " : "") + "→ " + to, cw - 20, 20, 800); g.fillText((done ? "✓ " : "") + "→ " + to, xx + cw / 2, y0 + 24);
                    g.fillStyle = on ? "#fff3c4" : kk[2]; uiFit(g, kk[0], cw - 20, 15, 700); g.fillText(kk[0], xx + cw / 2, y0 + 42);
                }
            }
            /* ---------- SEGÍTŐ JELZÉS: mit tegyél most (bója helye, cirkálás, fordulás, kerülés iránya) */
            { var h = vrHint(S, tg, dT, relT, gate, finNow); double y0 = 182; g.fillStyle = h[1]; g.beginPath(); g.roundRect(12, y0, 1000, 44, 12); g.fill(); g.fillStyle = "#ffffff"; g.textAlign = "center"; uiFit(g, h[0], 970, 27, 900); g.fillText(h[0], 512, y0 + 32); }
            /* ---------- rangsor (bal alsó sarok a térkép mellett) */
            {
                Func<VrBoat, double> prog = (o) => (Js.truthy(o.fin) ? 1e6 - o.fin.Value : 0) + o.next * 1e4 - (o.next < S.marks.Count ? JsMath.hypot(S.marks[o.next].x - o.x, S.marks[o.next].z - o.z) : JsMath.hypot(lineMid.x - o.x, lineMid.z - o.z));
                var all = new List<VrBoat> { S }.concat(S.riv).sort((a, b) => prog(b) - prog(a)); g.textAlign = "left"; g.font = "700 22px system-ui";
                all.forEach((o, i) =>
                {
                    bool me = o == (VrBoat)S; double y = 786 + i * 27; var col = me ? "#ff6a5a" : RCOL[S.riv.indexOf(o) % RCOL.Count]; g.fillStyle = col; g.beginPath(); g.arc(26, y - 8, 8, 0, TAU); g.fill();
                    g.fillStyle = me ? "#ffffff" : "#cfe3f2"; g.fillText($"{i + 1}. {(me ? VRR.meName : Js.str(o.o.name ?? "").slice(0, 12))}{(o.pen > 0 ? " ⚠" : "")}", 42, y);
                });
            }
            /* szél a jobb alsó sarokban */
            {
                g.textAlign = "right"; g.fillStyle = "#58c7ff"; g.font = "700 22px system-ui"; g.fillText("SZÉL", 1004, 790); g.fillStyle = "#ffffff"; g.font = "800 40px system-ui"; g.fillText(((S.tws * or_(S.gk, 1.0)) / KN).toFixed(0) + " cs", 1004, 832);
                g.fillStyle = S.twa < 38 ? "#ff6a5a" : "#cfe3f2"; g.font = "700 26px system-ui"; g.fillText("szélszög " + Js.str(JsMath.round(S.twa)) + "°", 1004, 866);
            }
            /* ---------- alsó sáv: idő, hely, sebesség, VMG, irány */
            pill(12, 902, 1000, 112, "rgba(10,34,54,.95)"); g.strokeStyle = "#2f5f80"; g.lineWidth = 3; g.beginPath(); g.roundRect(12, 902, 1000, 112, 16); g.stroke();
            Action<int, string, string, string> cell = (i, lbl, val, col) =>
            {
                double x = 12 + 200 * i + 100; g.textAlign = "center"; g.fillStyle = "#7fd3ff"; g.font = "700 24px system-ui"; g.fillText(lbl, x, 934); g.fillStyle = col ?? "#ffffff"; g.font = "900 58px system-ui"; g.fillText(val, x, 1000);
                if (i != 0) { g.strokeStyle = "rgba(127,211,255,.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(12 + 200 * i, 914); g.lineTo(12 + 200 * i, 1002); g.stroke(); }
            };
            cell(0, S.st == "pre" ? "RAJTIG" : "IDŐ", mmss(S.st == "pre" ? -S.t : S.t), null); cell(1, "HELY", S.st == "pre" ? "–" : $"{(Js.truthy(S.fin) ? S.res.findIndex((q) => q.truthy("me")) + 1 : vrPlace())}/4", null);
            cell(2, "CSOMÓ", (S.v / KN).toFixed(1), null); cell(3, "VMG", (vmg / KN).toFixed(1), vmg > 0 ? "#7CFC9A" : "#ff6a5a"); cell(4, "IRÁNY", Js.str(JsMath.round(((S.b * R2D) % 360 + 360) % 360)).padStart(3, "0") + "°", null);
            t.needsUpdate = true;
        }
        static void vrInstruments()
        {
            var S = VRR; var t = S.ck.Get<THREE.Texture>("instT"); var g = ((HtmlElement)t.image).getContext("2d"); double w = 512, cx = 256, cy = 256, R = 215;   // JS: t._canvas
            g.fillStyle = "#06090d"; g.fillRect(0, 0, w, w);
            g.beginPath(); g.arc(cx, cy, R + 22, 0, TAU); g.fillStyle = "#0c1a28"; g.fill(); g.lineWidth = 8; g.strokeStyle = "#c9d0d6"; g.stroke();
            /* skála: 0° = a hajó orra (fent); piros sáv = holtszög (38°-nál élesebben nem megy a hajó), zöld = jó cirkálószög */
            Action<double, double, string, double> arc = (a0, a1, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.arc(cx, cy, R, a0 - JsMath.PI / 2, a1 - JsMath.PI / 2); g.stroke(); };
            arc(-38 * D2R, 38 * D2R, "#e5392f", 22); arc(38 * D2R, 60 * D2R, "#3fbf6a", 22); arc(-60 * D2R, -38 * D2R, "#3fbf6a", 22);
            for (int d = 0; d < 360; d += 10)
            {
                double a = d * D2R - JsMath.PI / 2; bool big = d % 30 == 0; double r0 = R - (big ? 34 : 22); g.strokeStyle = "#e9f6ff"; g.lineWidth = big ? 5 : 2; g.beginPath(); g.moveTo(cx + JsMath.cos(a) * r0, cy + JsMath.sin(a) * r0); g.lineTo(cx + JsMath.cos(a) * (R - 12), cy + JsMath.sin(a) * (R - 12)); g.stroke();
                if (big && d % 60 == 0 && d != 0) { g.fillStyle = "#cfe3f2"; g.font = "700 26px system-ui"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(Js.str(d > 180 ? 360 - d : d), cx + JsMath.cos(a) * (R - 56), cy + JsMath.sin(a) * (R - 56)); g.textBaseline = "alphabetic"; }
            }
            /* a hajó körvonala középen (orr felfelé) */
            g.fillStyle = "#16314a"; g.strokeStyle = "#7fd3ff"; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy - 96); g.quadraticCurveTo(cx + 44, cy - 20, cx + 30, cy + 92); g.lineTo(cx - 30, cy + 92); g.quadraticCurveTo(cx - 44, cy - 20, cx, cy - 96); g.fill(); g.stroke();
            /* szélnyíl: a perem felől a hajó felé mutat – onnan fúj */
            double wa = wrapA(S.wf - S.b); g.save(); g.translate(cx, cy); g.rotate(wa); g.fillStyle = S.twa < 38 ? "#ff6a5a" : "#ffd166"; g.strokeStyle = "#06090d"; g.lineWidth = 3;
            g.beginPath(); g.moveTo(0, -R + 46); g.lineTo(30, -R - 8); g.lineTo(11, -R - 2); g.lineTo(11, -R - 30); g.lineTo(-11, -R - 30); g.lineTo(-11, -R - 2); g.lineTo(-30, -R - 8); g.closePath(); g.fill(); g.stroke();
            g.strokeStyle = S.twa < 38 ? "rgba(255,106,90,.75)" : "rgba(255,209,102,.75)"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -R + 50); g.lineTo(0, -104); g.stroke(); g.restore();
            /* szélerősség csomóban, középen */
            double kn = (S.tws * or_(S.gk, 1.0)) / KN; g.fillStyle = "#ffffff"; g.font = "800 78px system-ui"; g.textAlign = "center"; g.fillText(kn.toFixed(0), cx, cy + 30); g.fillStyle = "#7fd3ff"; g.font = "700 24px system-ui"; g.fillText("csomó szél", cx, cy + 64);
            if (S.pen > 0) { g.fillStyle = "#b3261e"; g.fillRect(cx - 250, cy + 96, 500, 76); g.fillStyle = "#ffffff"; g.font = "900 44px system-ui"; g.fillText($"BÜNTETŐ: {Js.str(S.pen)} × 360°", cx, cy + 150); }
            t.needsUpdate = true;
        }
        /// 2026-12-16 (szemüveges sebesség): a műszerfal három kijelzője (műszer, térkép, árbockijelző) egymást követő
        /// képkockákban rajzolódik újra – egyszerre egyetlen képkockában ~25 ms kiugrást okozott a Questen.
        static void vrInstrumentsMast()
        {
            var S = VRR;
            // BR2-TODO: a JS-ben S.mastT maga a textúra; itt az Object3D-ként tárolt kijelző anyagának térképe
            var m = S.Get<THREE.Texture>("mastTex") ?? S.mastT?.material?.map; var cvM = m?.image as HtmlElement; if (cvM == null) return; var g2 = cvM.getContext("2d"); if (g2 == null) return; g2.fillStyle = "#06090d"; g2.fillRect(0, 0, 1024, 256);
            Action<double, string, string> cell = (x, lbl, val) => { g2.fillStyle = "#7fd3ff"; g2.font = "600 30px system-ui"; g2.textAlign = "center"; g2.fillText(lbl, x + 170, 52); g2.fillStyle = "#e9f6ff"; g2.font = "800 110px system-ui"; g2.fillText(val, x + 170, 180); };
            cell(0, S.st == "pre" ? "RAJTIG" : "IDŐ", mmss(S.t)); if (S.pen > 0) { g2.fillStyle = "#b3261e"; g2.fillRect(341, 0, 342, 256); }
            cell(341, S.pen > 0 ? "BÜNTETŐ 360°" : "HELY", S.pen > 0 ? "× " + Js.str(S.pen) : S.st == "pre" ? "–" : $"{(Js.truthy(S.fin) ? S.res.findIndex((q) => q.truthy("me")) + 1 : vrPlace())}/4"); cell(682, "SEBESSÉG", (S.v / KN).toFixed(1));
            m.needsUpdate = true;
        }

        /// A 3. darab fájlszintű végrehajtható utasításai (ebben a darabban csak deklarációk vannak: _qI, mmss – mezőként).
        static void Load_05b_3() { }

        // ---------------------------------------------------------------- a darab saját objektum-alakjai
        /// {x, z} pont (finMid, lineMid, vrLegPath).
        public class VrPt : JsObj
        { public double x, z; 
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public JsObj gate;
            public string nm;
        public double y;
            public VrPt clone() { return new VrPt { x = x, z = z, y = y }; }
            /// −1: jobb kéz felől; 1: bal kéz felől; kapunál null.
            public double? sd;
            public double lm;
            public THREE.Object3D g, g2;
        }
        /// S.foul / S.fouls eleme.
        public sealed class VrFoul : JsObj { public double t, at; public string bad, other; public bool mine; public string title, text; }
        /// r._mk – a 18. szabály jel-hely jogosultsága.
        public sealed class VrMk : JsObj { public int i; public VrBoat ent; public bool ovl; }
        /// S.sfx – a folyamatos hangok állapota.
        public sealed class VrSfxSt : JsObj { public double slapT, gullT; public VrSfxNode flog, whis; public GainNode lfoG; }
        /// mk() eredménye ({ n, f, g } + n2: a lüktető oszcillátor).
        public sealed class VrSfxNode : JsObj { public AudioBufferSourceNode n; public BiquadFilterNode f; public GainNode g; public OscillatorNode n2; /// az AU.nodes-ba tett közös bejegyzés
            public AuNode au; }
    }
}
