// FILE: Assets/BR2/Game/G_05b_vr_verseny_4.cs
// BALATON REGATTA 2.0 – 05b-vr-verseny.js, 4/4. darab (eredeti sorok: 1619–1657)
// panel, csuklómenü, 2D
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* --------------------------------------------------------------- panel, csuklómenü, 2D */
        // BR2-TODO: a P (panel) és H (hud) típusa a 07-vezerlo.js átírásában (makePanel / makeHud) van; a gombsorok
        // itt object[]-ek ([felirat, Action] vagy [felirat, Action, letiltva]), mint a JS-tömbök.
        static string vrBV()
        {
            // BR2-TODO: window.ZEPHYR_BV – a Window csonkon nincs külön mező, a window.ZEPHYR["ZEPHYR_BV"] kulcsban tároljuk.
            return Js.str(or_<object>(window.ZEPHYR["ZEPHYR_BV"], "")).slice(0, 5);
        }

        public static void vrPanel(PanelApi P)
        {
            var S = VRR;
            P.title($"Balaton Sailing VR · {(Js.truthy(S.C.kek) ? "" : (Js.truthy(S.lvl) ? Js.str(S.lvl) + ". futam · " : "🎓 · "))}{S.C.name} · {vrDiff().n} · {vrBV()}",
                $"{(Js.truthy(S.nightInfo) ? S.nightInfo + " · " : "")}{(S.st == "pre" ? "Rajt: " + mmss(-S.t) : S.st == "done" ? "Vége" : "Idő: " + mmss(S.t))} · {(S.v / KN).toFixed(1)} csomó · {or_(S.C.wxn, "szél")} {(S.tws / KN).toFixed(0)} csomó");
            P.row(0, S.msgT > 0 ? S.msg : "Kormány: zárd ökölbe a kezed magad előtt, és mozdítsd balra-jobbra (15–15 cm a teljes kitérés). Nyitott tenyérrel engeded el.", "#ffd166");
            P.row(1, S.pen > 0 ? $"⚠ BÜNTETŐ: {Js.str(S.pen)} × 360° forduló hátravan ({Js.str(JsMath.round(JsMath.abs(or_(S.penAcc, 0.0)) * R2D))}° megvan) – enélkül a befutó érvénytelen"
                : Js.truthy(S.ocs) ? "KORAI RAJT – menj vissza a rajtvonal mögé, aztán lépd át újra"
                : S.st == "pre" ? "Rajt előtt maradj a vonal mögött – a rajtjelre (hosszú kürt) lépd át"
                : S.next < S.marks.Count ? $"Következő: {vrMkName(S.marks[S.next], S.next)} ({Js.str(S.marks.Count)} jel van) – {vrMkHow(S.marks[S.next])}"
                : "Utolsó szakasz: át a rajtvonalon!", "#ffffff");
            P.row(2, S.st == "done" ? S.res.map((q, i) => $"{i + 1}. {q.str("n")} {mmss(q.num("t"))}").join(" · ") : $"⚠ Balatoni viharjelzés – {stmText(false)} ({STM.src})", "#7fd3ff");
            {
                // const ser = S.series || { races: [] }
                var ser = S.series;
                int nR = ser != null ? ser.races.Count : 0;
                var tb = nR > 0 ? vrSeriesTable(ser).map((q, i) => $"{i + 1}. {q.n.replace(" (te)", "")} {Js.str(q.sum)}p").join(" · ") : "";
                P.row(3, $"Időlimit: {mmss(or_(S.C.limit, 0.0))} · {(S.venue != null ? S.venue.n : "")} · " + (nR > 0 ? $"Sorozat {nR}/5: {tb}" : "Sorozat: 5 futam, RRS A4 pontozás – a legkevesebb pont nyer"), "#c9a24a");
            }
            if (S.st == "done") P.buttons(Js.truthy(S.lvl)
                ? new List<(string lbl, Action fn, bool on)> { ("⚓ Kapitányi tájékoztató", (Action)vrBriefOpen, false), ("🎥 Visszajátszás (drón)", (Action)(() => vrReplay(true)), false), ("⛵ Főmenü", (Action)vrToHarbor, false) }
                : new List<(string lbl, Action fn, bool on)> { ("▸ 1. futam", (Action)(() => vrSetup(1)), false), ("⛵ Főmenü", (Action)vrToHarbor, false) });
            else if (Js.truthy(S.fin) && S.st == "race") P.buttons(new List<(string lbl, Action fn, bool on)> { ("Tovább ▸ (nem várom meg a többieket)", (Action)vrSkip, false), ("⚓ Kikötő", (Action)vrToHarbor, false) });
            else P.buttons(new List<(string lbl, Action fn, bool on)> { ("☰ Menü", (Action)(() => vrRaceMenu(true)), false), (S.paused ? "▶ Folytatás" : "⏸ Szünet", (Action)(() => vrPause(!S.paused)), false), ("◎ Kalibrálás", (Action)vrCalibrate, false), ("↻ Újrakezdés", (Action)(() => vrSetup(S.lvl)), false) });
            P.buttons(new List<(string lbl, Action fn, bool on)> { (S.tiller ? "☸ Kerékre váltok" : "⎯ Botra váltok", (Action)vrSteerMode, false), ("🎓 Oktató futam", (Action)(() => vrSetup(0)), !Js.truthy(S.lvl)), ("Szint: " + vrDiff().n, (Action)vrDiffNext, false) }, 1);
        }

        /* kormánymód váltása: botkormány (alap) ↔ kormánykerék; megjegyzi (localStorage „zephyr-kormany”: bot / kerek) */
        public static void vrSteerMode()
        {
            var S = VRR; var CK2 = S.ck; if (CK2 == null) return; try { vrRelease(); } catch (Exception) { }
            S.tiller = !S.tiller; S.wa = 0; S.wOver = 0; S.wv = 0;
            S.rgrab = null; S.grabs = new Dictionary<string, FistGrab>(); S.grab = null; S.hold = new Dictionary<string, bool>(); S.fm = null; S.near = false; S.wHover = false;
            var ckWheels = CK2.Get<List<VrWheel>>("wheels") ?? new List<VrWheel>();
            var ckG = CK2.Get<THREE.Object3D>("G");
            var ckTil = CK2.Get<VrTil>("tiller");
            try { foreach (var w in ckWheels) T.xrForget(w.hit); } catch (Exception) { }   /* 2026-11-12 09:39: átváltáskor minden korábbi fogás és ráfutás törlődik */
            try { localStorage.setItem("zephyr-kormany", S.tiller ? "bot" : "kerek"); } catch (Exception) { }
            var podSet = ckG.userData.Get<Action<bool>>("podSet");
            if (podSet != null) podSet(S.tiller);
            ckWheels.forEach((VrWheel w) =>
            {
                w.wheel.visible = !S.tiller; w.axle.visible = !S.tiller;
                if (S.tiller) T.xr.extra.delete(w.hit);
                else
                {
                    if (w.hit.userData["xr"] == null) w.hit.userData["xr"] = new XrHandler
                    {
                        hover = (on, hit, key) => { VRR.wHover = on; },
                        down = (h, src, key) => vrGrab(w, src, key, true),
                        drag = (src, key) => vrDrag(w, src),
                        up = (src, key) => { VRR.rgrab = null; }
                    };
                    T.xr.extra.add(w.hit);
                    if (W.objs.indexOf(w.hit) < 0) W.objs.push(w.hit);
                }
            });
            ckTil.til.visible = ckTil.ext.visible = S.tiller; if (S.helpL != null) S.helpL.visible = false; S.everGrab = true;
            S.msg = S.tiller ? "Botkormány: fogd meg a mellkasod előtt – eltolod: jobbra, a válladhoz húzod: balra." : "Kormánykerék: fogd meg a peremét, és fordítsd – negyed fordulat (90°) a végállás."; S.msgT = 7; W.panelDirty = 1;
        }

        public static void vrSigns() { VRR.noSigns = !VRR.noSigns; try { localStorage.setItem("zephyr-verseny-tablak", VRR.noSigns ? "0" : "1"); } catch (Exception) { } W.panelDirty = 1; }

        public static void vrSeat()
        {
            var S = VRR; S.seatLock = !S.seated; S.seated = S.seatLock == true; try { localStorage.setItem("zephyr-vr-ules", S.seated ? "1" : "0"); } catch (Exception) { }   /* 2026-11-16: a megadott helyzetet a bemérés elfogadja, és újra bemér (05zd) */
            if (calActive()) vrCalStart("seat"); else { calPosture(); try { vrRootPlace(0); } catch (Exception) { } }
            W.panelDirty = 1;
        }

        public static List<object[]> vrWrist()
        {
            var S = VRR;
            return new List<object[]> {
                new object[] { "🪑", S.seated ? "Álló mód" : "Ülő mód", (Action)(() => vrSeat()) },
                new object[] { "☸", S.tiller ? "Kormánykerékre váltok" : "Botkormányra váltok", (Action)(() => vrSteerMode()) },
                new object[] { "🪧", S.noSigns ? "Táblák mutatása" : "Táblák elrejtése", (Action)vrSigns },
                new object[] { "↻", "Futam újra", (Action)(() => vrSetup(S.lvl)) },
                new object[] { "▸", Js.truthy(S.fin) && S.st == "race" ? "Tovább (nem várok)" : "Kapitányi tájékoztató", (Action)(() => { if (Js.truthy(S.fin) && S.st == "race") vrSkip(); else vrBriefOpen(); }) },
                new object[] { "⛵", "Főmenü", (Action)vrToHarbor },
                new object[] { "⏸", S.paused ? "Folytatás" : "Szünet", (Action)(() => vrPauseToggle()) },
                new object[] { "◎", "Kalibrálás", (Action)vrCalibrate },
                new object[] { "⎈", "Kormány egyenesbe", (Action)(() => { S.wa = 0; }) },
                new object[] { "☰", "Versenymenü", (Action)(() => vrRaceMenu(true)) },
                new object[] { "‹", GM_ON() ? "Játékok főmenü" : "A sétához", (Action)(() => W.close()) } };
        }

        public static void vrHud(HudApi H)
        {
            var S = VRR;
            H.title($"Balaton Sailing VR · {(Js.truthy(S.C.kek) ? "" : Js.str(S.lvl) + ". futam · ")}{S.C.name}{(Js.truthy(S.nightInfo) ? " · " + S.nightInfo : "")} · {vrBV()}",
                $"{(S.msgT > 0 ? S.msg + " · " : "")}{(S.st == "pre" ? "rajt " + mmss(-S.t) : Js.truthy(S.C.kek) ? "összidő " + kekHms(KEK.T + (S.st == "kek" || KEK.done ? 0 : S.t)) + (KEK.done ? " – vége" : " / időkeret 3:00:00") : "idő " + mmss(S.t) + " / limit " + mmss(or_(S.C.limit, 0.0)))} · {(S.v / KN).toFixed(1)} csomó · {(S.next < S.marks.Count ? vrMkName(S.marks[S.next], S.next) : "befutó")}");
            if (S.st == "done") H.steer(new List<(string lbl, Action fn, bool on)> { ("⚓ Tájékoztató", (Action)vrBriefOpen, false), ("🎥 Visszajátszás", (Action)(() => vrReplay(true)), false), ("☰ Menü", (Action)(() => vrRaceMenu(true)), false) }, () => { S.wa = 0; });
            else if (Js.truthy(S.fin) && S.st == "race") H.steer(new List<(string lbl, Action fn, bool on)> { ("Tovább ▸", (Action)vrSkip, false), ("⚓ Kikötő", (Action)vrToHarbor, false) }, () => { S.wa = 0; });
            else H.steer(new List<(string lbl, Action fn, bool on)> { ("☰ Menü", (Action)(() => vrRaceMenu(true)), false), (S.paused ? "▶ Folytatás" : "⏸ Szünet", (Action)(() => vrPauseToggle()), false), ("↻ Újrakezdés", (Action)(() => vrSetup(S.lvl)), false) }, () => { S.wa = 0; });
            H.hint($"Kormány: ◀ ▶ gomb vagy ← → (A / D) · a sárga fényoszlop a következő jel · {(S.next < S.marks.Count ? vrMkHow(S.marks[S.next]) : "befutó a két bója között")}");
        }

        // Ebben a darabban nincs fájlszintű végrehajtható utasítás.
        static void Load_05b_4() { }
    }
}
