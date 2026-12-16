// FILE: Assets/BR2/Game/G_05l_verseny_gombok.cs
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/L. BALATON SAILING VR – MŰSZERGOMBOK, SZÜNET, KALIBRÁLÁS, VERSENYMENÜ, VISSZAJÁTSZÁS
           (2026. nov. 14. 22:48, a tulajdonos kérése)
           • A műszer alatt három valódi, megnyomható gomb: MENÜ (a versenymenü táblája), SZÜNET (abban a pillanatban megállítja a játékot),
             KALIBRÁLÁS (a hajót a mostani álló- / ülőhelyedhez és nézési irányodhoz igazítja: a kormányos helye oda kerül, ahol a fejed van, a hajó orra
             arra néz, amerre te). VR-ben sugárral / csippentéssel, 2D-ben egérrel / ujjal nyomható; a kis hajókon a kijelző alatt ugyanez a gombsor.
           • VISSZAJÁTSZÁS: a futam alatt 4-szer másodpercenként rögzítjük minden hajó helyét, irányát, dőlését; a befutó után a futam egy lassan körbeszálló
             DRÓN nézőpontjából visszanézhető (lejátszás / szünet, 1× / 4× / 8×, ugrás az elejére). */
        public static readonly VbtnReg VBTN = new VbtnReg();

        public static THREE.Texture vrBtnTex(string label, string sub, string[] col, double tw)
        {   /* tw: a textúra szélessége (keskeny, lapos gombhoz 384 – így a felirat nem torzul) */
            return canvasTex((int)(Js.truthy(tw) ? tw : 256), 128, (Canvas2D g, int w, int h) =>
            {
                var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
                g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle";
                double fs = 46; do { g.font = "900 " + Js.str(fs) + "px system-ui, sans-serif"; fs -= 2; } while (g.measureText(label).width > w - 22 && fs > 20);
                g.fillText(label, w / 2, Js.truthy(sub) ? 50 : 64);
                if (Js.truthy(sub)) { g.font = "700 22px system-ui, sans-serif"; g.fillStyle = "rgba(255,255,255,.85)"; g.fillText(sub, w / 2, 96); }
            }, null);
        }

        /* 2026-11-16 04:2x (tulajdonos): „egyetlen gomb legyen a kormányon, a másik kettőt vegyük le – az egy STOP / SZÜNET gomb legyen”: a műszer alatt csak a ⏸ SZÜNET
           marad (nagyobb, könnyebb eltalálni); a MENÜ és a KALIBRÁL gomb lekerült – a versenymenü és a bemérés a szünet tábláján (és a tenyérmenüben) érhető el.
           w = a sor szélessége, (x, y, z) a gomb közepe a szülő terében */
        public static List<VbtnSt> vrPodBtns(THREE.Object3D parent, double w, double y, double z, double hk)
        {
            var defs = new List<(string l, string sb, string[] col, Action fn)> { ("⏸ SZÜNET", "megállít", new[] { "#c98a00", "#7a5200" }, () => vrPauseToggle()) };
            double bw = JsMath.min(w * .66, .34), bh = bw * (Js.truthy(hk) ? hk : .45); var @out = new List<VbtnSt>(); bool flat = bh / bw < .4;   /* 2026-11-16 18:44: a műszeren kicsi, lapos gomb – alcím nélkül, szélesebb textúrával */
            for (int i = 0; i < defs.Count; i++)
            {
                var (l, sb, col, fn) = defs[i];
                var tex = vrBtnTex(l, flat ? "" : sb, col, flat ? 384 : 256);
                var mtx = new THREE.MeshBasicMaterial(new THREE.MatParams { map = tex });
                var side = new THREE.MeshStandardMaterial(new THREE.MatParams { color = col[1], roughness = .5 });
                W.disposables.push(tex, mtx, side); var geo = new THREE.BoxGeometry(bw, bh, bw * .12); W.disposables.push(geo);
                // BR2-TODO: a réteg Mesh-e egyetlen anyagot visel; az eredeti [side, side, side, side, mtx, side] anyagtömb helyett a felirat-anyag van az egész dobozon.
                var b = new THREE.Mesh(geo, mtx); b.position.set((i - (defs.Count - 1) / 2.0) * w / 3, y, z); b.userData["noBake"] = 1.0; b.userData["noMerge"] = 1.0; parent.add(b);
                var st = new VbtnSt { b = b, z0 = z, t = 0, hov = false, fn = fn, l = l, flat = flat, mtx = mtx, side = side };
                b.userData["xr"] = new XrHandler
                {
                    hover = (on, hit, key) => { st.hov = on; },
                    click = (hit, s, key) => { st.t = .18; try { uiSnd("press"); } catch (Exception) { } try { fn(); } catch (Exception e) { console.warn("gomb", e); } }
                };
                try { T.xr.extra.add(b); W.objs.push(b); } catch (Exception) { }
                @out.push(st); VBTN.list.push(st);
            }
            return @out;
        }

        public static void vrBtnTick(double dt)
        {
            VBTN.list = VBTN.list.filter((st) => st.b.parent != null);
            VBTN.list.forEach((st) =>
            {
                st.t = JsMath.max(0, st.t - dt); var d = st.b.geometry.parameters.num("depth"); st.b.position.z = st.z0 - (st.t > 0 ? d * .6 : 0); st.b.scale.setScalar(st.hov ? 1.06 : 1);
                if (st.l.indexOf("SZÜNET") >= 0 || st.l.indexOf("FOLYTAT") >= 0 || st.l.indexOf("KILÉPÉS") >= 0)
                {
                    var want = VRR.replay != null ? "✕ KILÉPÉS" : VRR.paused ? "▶ FOLYTAT" : "⏸ SZÜNET";
                    if (st.l != want)
                    {
                        st.l = want; var m = st.mtx; if (m.map != null) m.map.dispose();
                        m.map = vrBtnTex(want, st.flat ? "" : VRR.paused ? "bemérés vagy tovább" : "megállít",
                            VRR.replay != null ? new[] { "#c9302c", "#7a1a17" } : VRR.paused ? new[] { "#2aa866", "#16703f" } : new[] { "#c98a00", "#7a5200" }, st.flat ? 384 : 256);
                        m.needsUpdate = true;
                    }
                }
            });
        }

        /* ---------------------------------------------------------------- SZÜNET */
        public static void vrPause(bool on)
        {
            var S = VRR; if (S.C == null) return;
            if (Js.truthy(S.net) && on) { S.msg = "Online futamban a szünet nem állítja meg a többieket – a versenymenü elérhető."; S.msgT = 5; return; }
            S.paused = on;
            if (on)
            {
                S.msg = "SZÜNET – a játék áll. Folytatás: ▶ FOLYTAT gomb (vagy a P billentyű)."; S.msgT = 999;
                // BR2-TODO: az eredeti csak az ["amb", "fx", "race", "vox"] buszokat némítja; a réteg busMute-ja a közös buszt kezeli.
                try { T.busMute(true); try { speechSynthesis.pause(); } catch (Exception) { } } catch (Exception) { }
                vrPauseBoard(true);
            }   /* szakértői jelentés B.15: szünetben a gombok hangja szól */
            else
            {
                S.msgT = 0;
                try { T.busMute(false); try { speechSynthesis.resume(); } catch (Exception) { } } catch (Exception) { }
                vrPauseBoard(false);
            }
            W.panelDirty = 1;
        }

        public static void vrPauseBoard(bool on)
        {
            var S = VRR;
            if (!on) { if (S.pauseB != null) { S.pauseB.destroy(); S.pauseB = null; } return; }
            /* 2026-11-16 04:2x (tulajdonos): „a szünet gombnak, hogyha az ember kimegy és elmozdul a helyéről, az újraindításkor legyen egy kalibrálási lehetőség: az elindulás előtt akar-e
               kalibrálni, vagy rögtön folytatni szeretné” – VR-ben a folytatásnál két nagy gomb: rögtön tovább, vagy előbb bemérés (a játék a bemérés végéig áll, utána magától megy tovább) */
            if (S.pauseB != null) return;
            S.pauseB = uiBoard(JsObj.of("w", 1200.0, "h", 600.0, "mw", 1.1, "dist", 1.25, "y", .05, "fps", 2.0, "bar", 110.0, "draw", (Action<Board, Canvas2D>)((B, g) =>
            {
                var cal = calActive();
                uiFrame(B, g, "⏸ SZÜNET", cal ? "a játék áll – folytatás előtt választhatsz: rögtön tovább, vagy előbb bemérlek" : "a játék áll – semmi nem mozdul, amíg nem folytatod");
                if (cal)
                {
                    B.btn(40, 160, 560, 220, "▶ FOLYTATÁS", () => vrPause(false), JsObj.of("gold", true, "fs", 56.0, "sub", "rögtön, ahol abbahagytad"));
                    B.btn(640, 160, 520, 220, "◎ BEMÉRÉS, MAJD FOLYTATÁS", () => vrResumeCal(), JsObj.of("fs", 36.0, "sub", "ha elmozdultál a helyedről"));
                }
                else B.btn(40, 160, 1120, 160, "▶ FOLYTATÁS", () => vrPause(false), JsObj.of("gold", true, "fs", 52.0));
                B.btn(40, cal ? 410 : 350, 560, 150, "☰ Versenymenü", () => { vrPauseBoard(false); vrRaceMenu(true); }, null);
                B.btn(640, cal ? 410 : 350, 520, 150, "↻ Újrakezdés", () => { vrPause(false); vrSetup(VRR.lvl); }, null);
            })));
            S.pauseB.show(true);
        }

        /* a műszer SZÜNET gombja és a tenyérmenü szünet / folytatás gombja: futás közben megállít; szünetben a táblát újra a nézésed elé hozza (ott választasz: tovább / bemérés) */
        public static void vrPauseToggle()
        {
            var S = VRR; if (S.C == null) return;
            if (S.replay != null) { vrReplay(false); return; }   /* visszajátszás alatt a SZÜNET gomb (és a tenyérmenü szünet-gombja) kilép a visszajátszásból */
            if (!S.paused) { vrPause(true); return; }
            if (Js.truthy(S.calR)) return; if (!calActive()) { vrPause(false); return; } vrPauseBoard(false); vrPauseBoard(true);
        }

        /* szünet után: előbb bemérés, aztán folytatás – a játék a bemérés végéig áll, a végén a bemérés (vrCalEnd) folytatja */
        public static void vrResumeCal()
        {
            var S = VRR; if (S.C == null) return; if (!calActive() || !S.paused) { vrPause(false); return; }
            vrPauseBoard(false); S.msgT = 0; S.calResume = true; vrCalStart("resume");
        }

        /* a versenyvilág tick-je ezt hívja minden képkockán a legelején: igazat ad, ha szünet van (ilyenkor semmi nem mozdul) */
        public static bool vrPausedTick(double dt)
        {
            var S = VRR; vrBtnTick(dt); uiTickAll(dt); if (S.raceMenu != null && !S.paused) return false; return S.paused;
        }

        /* ---------------------------------------------------------------- KALIBRÁLÁS: a kormányos helye a fejed alá, a hajó orra a nézési irányodba */
        public static void vrCalibrate()
        {
            var S = VRR; if (S.C == null) return;
            if (calActive()) { vrCalStart("button"); return; }   /* 2026-11-16: VR-ben bemérés + ellenőrzés, a játék addig áll (05zd) */
            var h = new THREE.Vector3(); try { T.camObj.getWorldPosition(h); } catch (Exception) { return; } var yaw = T.camYaw();
            /* a fej a rig terében (a W.root a rig gyermeke – a rig maga az origóban áll) */
            S.cal = new CalPos { yaw = yaw, x = T.inVR ? h.x : 0, z = T.inVR ? h.z : 0 };
            try { localStorage.setItem("zephyr-vr-kalibral", JSON.stringify(JsObj.of("t", Date.now()))); } catch (Exception) { }
            S.msg = "◎ Kalibrálva: a kormányos helye most ott van, ahol állsz, a hajó orra arra néz, amerre nézel."; S.msgT = 5; W.panelDirty = 1; try { beep(); } catch (Exception) { }
        }

        /* a vrTick végén: a világ gyökerét a kalibrálás szerint elforgatja és eltolja (a dőlés továbbra sem forgatja a nézőpontot) */
        public static void vrCalApply()
        {
            var S = VRR; var c = S.cal; if (c == null || W.root == null) return;
            W.root.quaternion.setFromAxisAngle(_YAX, c.yaw); W.root.position.applyAxisAngle(_YAX, c.yaw); W.root.position.x += c.x; W.root.position.z += c.z;
        }
        public static readonly THREE.Vector3 _YAX = new THREE.Vector3(0, 1, 0);

        /* ---------------------------------------------------------------- VERSENYMENÜ (a MENÜ gomb) */
        public static void vrRaceMenu(bool on)
        {
            var S = VRR;
            if (!on) { if (S.raceMenu != null) { S.raceMenu.destroy(); S.raceMenu = null; } if (S.menuPaused) { S.menuPaused = false; vrPause(false); } return; }
            if (S.raceMenu != null) { S.raceMenu.show(true); return; }
            if (!Js.truthy(S.net) && !S.paused && S.st != "done") { vrPause(true); vrPauseBoard(false); S.menuPaused = true; }
            S.raceMenu = uiBoard(JsObj.of("w", 1400.0, "h", 900.0, "mw", 1.35, "dist", 1.3, "y", 0.0, "fps", 2.0, "bar", 120.0, "draw", (Action<Board, Canvas2D>)((B, g) =>
            {
                uiFrame(B, g, "☰ BALATON SAILING VR · VERSENYMENÜ", (Js.truthy(S.lvl) ? Js.str(S.lvl) + ". futam" : "oktató futam") + " · " + S.C.name + (S.venue != null ? " · " + S.venue.n : "") + (S.paused ? " · a játék áll" : ""));
                int bw = 640, bh = 120, x1 = 40, x2 = 720;
                B.btn(x1, 170, bw, bh, "▶ Vissza a futamba", () => vrRaceMenu(false), JsObj.of("gold", true, "fs", 40.0, "sub", "a menü bezárul, a játék folytatódik"));
                B.btn(x2, 170, bw, bh, "↻ Futam újrakezdése", () => { vrRaceMenu(false); vrSetup(S.lvl); }, JsObj.of("sub", "ugyanez a pálya elölről"));
                // BR2-TODO: az eredeti vrPreBrief(S.lvl, true) – a térkép szerint egyparaméteres; a második argumentum (true) nem adható át.
                B.btn(x1, 310, bw, bh, "🗺 Kapitányi tájékoztató", () => { vrRaceMenu(false); vrPreBrief((int)S.lvl); }, JsObj.of("sub", "a pálya útvonala, szél, bóják"));
                B.btn(x2, 310, bw, bh, "◎ Kalibrálás", () => vrCalibrate(), JsObj.of("sub", "a hajó a mostani helyedhez és irányodhoz"));
                B.btn(x1, 450, bw, bh, S.tiller ? "☸ Kormánykerékre váltok" : "⎯ Botkormányra váltok", () => { vrSteerMode(); B.dirty = 1; }, JsObj.of("sub", "csak a Zephyren", "off", S.pb != null));
                B.btn(x2, 450, bw, bh, S.seated ? "🧍 Álló mód" : "🪑 Ülő mód", () => { vrSeat(); B.dirty = 1; }, JsObj.of("sub", "testhelyzet a VR-ben"));
                B.btn(x1, 590, bw, bh, "🎥 Visszajátszás (drón)", () => { vrRaceMenu(false); vrReplay(true); }, JsObj.of("sub", "az eddigi futam külső nézetből", "off", !(S.rec != null && S.rec.f.Count > 2)));
                B.btn(x2, 590, bw, bh, "⛵ Főmenü – Balaton Sailing VR", () => { vrRaceMenu(false); vrToHarbor(); }, JsObj.of("sub", "hajó, pálya, egyedül / online"));
                B.btn(x1, 730, 1320, 110, "‹ " + BACK_T(), () => { vrRaceMenu(false); uiCloseAll(); W.close(); }, JsObj.of("sub", BACK_S("a Zephyr Apartmanház sétája")));
            })));
            S.raceMenu.show(true);
        }

        /* ---------------------------------------------------------------- RÖGZÍTÉS ÉS DRÓN-VISSZAJÁTSZÁS */
        /* 2026-11-15 19:56 (tulajdonos: „a visszajátszásban a vitorla állása az aktuális állapotot mutatja, nem a felvételkorit”): a felvétel most a vitorlák
           állapotát is rögzíti (látszólagos szélszög és -erő, melyik oldalon áll a vitorla, spinakker, dőlés, bólintás) – minden hajónál, 4 kép/mp-cel. */
        public const int REC_OWN = 11, REC_RIV = 9;

        public static List<double> vrRecSail(JsObj OS)
        {
            if (OS == null) return new List<double> { 60, 5, 1, 0 };
            double sp = 0; if (OS["spin"] != null) { sp = Js.num(OS["spin"]); if (!Js.truthy(sp)) sp = 0; }
            return new List<double> { OS["awa"] != null ? OS.num("awa") : 60, OS["aws"] != null ? OS.num("aws") : 5, or_(OS.num("side", 0), 1), sp };
        }

        static double _n0(JsObj o, string k) { return o != null ? or_(o.num(k, 0), 0) : 0; }

        public static void vrRecTick(double dt)
        {
            var S = VRR; if (S.replay != null || S.C == null || (S.st == "pre" && S.t < -20)) return;
            var R = S.rec ?? (S.rec = new VrRec { f = new List<List<double>>(), acc = 0, lvl = S.lvl, v = 2 });
            if (R.lvl != S.lvl || R.v != 2) { S.rec = new VrRec { f = new List<List<double>>(), acc = 0, lvl = S.lvl, v = 2 }; return; }
            if (S.st == "done" && R.end) return; R.acc += dt; if (R.acc < .25) return; R.acc = 0;
            var own = S.pb ?? S.boat; var OS = own != null ? own.userData.Get<JsObj>("S") : null;
            var fr = new List<double> { S.t, S.x, S.z, S.b, _n0(OS, "heel"), or_(S.v, 0) }.concat(vrRecSail(OS), new List<double> { _n0(OS, "pitch") });
            S.riv.forEach((r) =>
            {
                var rs = r.g != null ? r.g.userData.Get<JsObj>("S") : null;
                fr.push(r.x, r.z, r.b, _n0(rs, "heel")); fr.push(vrRecSail(rs).ToArray()); fr.push(or_(r.v, 0));
            });
            R.f.push(fr);
            if (R.f.Count > 9000) R.f.splice(0, 1); if (S.st == "done") R.end = true;
        }

        public static void vrReplay(bool on)
        {
            var S = VRR;
            if (!on)
            {
                if (S.replay == null) return; var P0 = S.replay; S.replay = null; if (S.repB != null) { S.repB.destroy(); S.repB = null; }
                try { if (LOC != null && LOC.blinkM != null) { LOC.blinkM.visible = false; LOC.blinkM.material.opacity = 0; } } catch (Exception) { }   /* biztosan ne maradjon sötét */
                /* az állapot visszaállítása, ahol a futam tartott */
                S.x = P0.save[0]; S.z = P0.save[1]; S.b = P0.save[2]; S.v = P0.save[3];
                S.riv.forEach((r, i) => { var q = P0.rsave[i]; r.x = q[0]; r.z = q[1]; r.b = q[2]; r.v = q[3]; });
                S.cal = P0.cal; W.panelDirty = 1; return;
            }
            if (S.rec == null || S.rec.f.Count < 3) return;
            if (S.rec.f[S.rec.f.Count - 1][0] <= 0) { S.msg = "🎥 A visszajátszás a rajt után indítható."; S.msgT = 4; return; }   /* szakértői jelentés B.14 */
            if (S.paused) { S.paused = false; vrPauseBoard(false); }
            S.replay = new VrReplay
            {
                i = 0, t = S.rec.f[0][0], spd = 1, play = true, a = 0, cam = "auto", camT = 0,
                save = new double[] { S.x, S.z, S.b, S.v },
                rsave = S.riv.map((r) => new double[] { r.x, r.z, r.b, r.v }),
                cal = S.cal
            };
            S.repB = uiBoard(JsObj.of("w", 1300.0, "h", 410.0, "mw", .82, "dist", 1.2, "y", -.42, "dock", "bottom", "fps", 4.0, "bar", 80.0, "draw", (Action<Board, Canvas2D>)((B, g) =>
            {
                var P = S.replay; if (P == null) return; var F = S.rec.f; double t0 = F[0][0], t1 = F[F.Count - 1][0];
                var cn = (REP_CAMS.find((q) => q[0] == P.cam) ?? REP_CAMS[0])[1];
                uiFrame(B, g, "🎥 VISSZAJÁTSZÁS", mmss(JsMath.max(0, P.t)) + " / " + mmss(JsMath.max(0, t1)) + " · " + Js.str(P.spd) + "× · " + cn + (P.cam == "auto" ? " (" + ((REP_CAMS.find((q) => q[0] == P.mode) ?? new[] { "0", "" })[1]) + ")" : ""));
                g.fillStyle = "rgba(255,255,255,.15)"; g.fillRect(40, 150, 1220, 14); g.fillStyle = "#ffd166"; g.fillRect(40, 150, 1220 * clamp((P.t - t0) / JsMath.max(1, t1 - t0), 0, 1), 14);
                B.btn(40, 186, 230, 90, P.play ? "⏸ Szünet" : "▶ Lejátszás", () => { P.play = !P.play; B.dirty = 1; }, JsObj.of("gold", true));
                B.btn(290, 186, 200, 90, "⏮ Elejére", () => { P.t = t0; P.i = 0; B.dirty = 1; }, null);
                new List<double> { 1, 4, 8 }.forEach((k, j) => B.btn(510 + j * 150, 186, 136, 90, Js.str(k) + "×", () => { P.spd = k; B.dirty = 1; }, JsObj.of("green", P.spd == k)));
                B.btn(980, 186, 280, 90, "✕ Kilépés", () => vrReplay(false), JsObj.of("red", true));
                REP_CAMS.forEach((q, j) => { var id = q[0]; var lb = q[1]; B.btn(40 + j * 205, 296, 195, 90, lb, () => { P.cam = id; P.camT = 0; P.cut = true; B.dirty = 1; }, JsObj.of("green", P.cam == id, "fs", 26.0)); });
            })));
            S.repB.show(true);
        }

        /* lejátszás: a hajók a rögzített helyükre kerülnek, a nézőpont egy lassan körbeszálló drón (a hajók fölött ~30 m, 60 m-re) */
        /* 2026-11-15 19:56 (tulajdonos: „a visszajátszás minősége és látványossága legyen magasabb szintű”): mozi-kamerák. Az „Automatikus” mód 9 másodpercenként
           vált: körbeszálló drón · követő kamera a hajó mögött · oldalról kísérő kamera a vitorlákkal · a következő bója mellől a víz színéről · felülnézet.
           2D-ben a kamera simán úszik át egyik nézetből a másikba; VR-ben (hogy ne szédülj) a váltás egy rövid elsötétüléssel történik, és a kamera csak lassan mozog.
           A hajók a valódi (látott) hullámokon ringanak, a vitorlák a felvétel szerint állnak, a nyomvonal és a permet is a felvételből épül újra. */
        public static readonly List<string[]> REP_CAMS = new List<string[]> { new[] { "auto", "🎬 Automatikus" }, new[] { "dron", "🚁 Drón" }, new[] { "kov", "⛵ Követő" }, new[] { "old", "↔ Oldalról" }, new[] { "boja", "🟠 Bójánál" }, new[] { "fent", "🗺 Felülről" } };

        public static RepCam vrRepCam(VrReplay P, VrrState S, double dt)
        {
            var mode = P.cam == "auto" ? REP_CAMS[1 + (int)(JsMath.floor(P.camT / 9) % 5)][0] : P.cam; if (mode != P.mode) { P.mode = mode; P.cut = true; } P.camT += dt;
            var f = vfwd(S.b); var side = new double[] { -f[1], f[0] }; double[] eye, look;   /* tó-koordinátában */
            if (mode == "dron")
            {
                P.a += dt * .09; double cx = S.x, cz = S.z, n = 1;
                S.riv.forEach((r) => { if (JsMath.hypot(r.x - S.x, r.z - S.z) < 220) { cx += r.x; cz += r.z; n++; } }); cx /= n; cz /= n;
                eye = new[] { cx + JsMath.sin(P.a) * 70, 32, cz + JsMath.cos(P.a) * 70 }; look = new[] { cx, 0, cz };
            }
            else if (mode == "kov") { eye = new[] { S.x - f[0] * 26 + side[0] * 4, 7.5, S.z - f[1] * 26 + side[1] * 4 }; look = new[] { S.x + f[0] * 12, 3, S.z + f[1] * 12 }; }
            else if (mode == "old") { double sd = Js.truthy(JsMath.floor(P.camT / 18) % 2) ? 1 : -1; eye = new[] { S.x + side[0] * 17 * sd + f[0] * 6, 2.6, S.z + side[1] * 17 * sd + f[1] * 6 }; look = new[] { S.x, 4.5, S.z }; }
            else if (mode == "boja")
            {
                int ix = Math.Min(S.marks.Count - 1, P.mi); var mm = ix >= 0 ? S.marks[ix] : null;
                double mx = mm != null ? mm.x : S.x, mz = mm != null ? mm.z : S.z;
                double d = JsMath.hypot(mx - S.x, mz - S.z), ux = (S.x - mx) / or_(d, 1), uz = (S.z - mz) / or_(d, 1);
                eye = new[] { mx - uz * 14 - ux * 6, 1.6, mz + ux * 14 - uz * 6 }; look = new[] { S.x, 3, S.z };
            }
            else { eye = new[] { S.x - f[0] * 30, 140, S.z - f[1] * 30 }; look = new[] { S.x + f[0] * 40, 0, S.z + f[1] * 40 }; }
            /* a következő bója kiválasztása a „Bójánál” nézethez: amelyikhez a saját hajó a legközelebb van */
            if (S.marks != null && S.marks.Count > 0)
            {
                int bi = 0; double bd = 1e9;
                for (int i = 0; i < S.marks.Count; i++) { var m = S.marks[i]; var d = JsMath.hypot(m.x - S.x, m.z - S.z); if (d < bd) { bd = d; bi = i; } }
                P.mi = bi;
            }
            double k = P.cut || P.eye == null ? 1 : JsMath.min(1, dt * (T.inVR ? .7 : 1.6)); if (P.cut && T.inVR) { try { locBlink(260); } catch (Exception) { } }
            if (P.cut) { P.eye = (double[])eye.Clone(); P.look = (double[])look.Clone(); P.cut = false; }
            else for (int q = 0; q < 3; q++) { P.eye[q] += (eye[q] - P.eye[q]) * k; P.look[q] += (look[q] - P.look[q]) * k; }
            return new RepCam { eye = P.eye, look = P.look };
        }

        public static bool vrReplayTick(double dt)
        {
            var S = VRR; var P = S.replay; var F = S.rec.f; if (P == null) return false;
            if (P.play) P.t += dt * P.spd; var tEnd = F[F.Count - 1][0]; if (P.t >= tEnd) { P.t = tEnd; P.play = false; if (S.repB != null) S.repB.dirty = 1; }
            while (P.i < F.Count - 2 && F[P.i + 1][0] <= P.t) P.i++; while (P.i > 0 && F[P.i][0] > P.t) P.i--;
            var A = F[P.i]; var Bf = F[Math.Min(F.Count - 1, P.i + 1)]; double k = Bf[0] > A[0] ? clamp((P.t - A[0]) / (Bf[0] - A[0]), 0, 1) : 0;
            Func<int, double> L = (j) => A[j] + (Bf[j] - A[j]) * k, LA = (j) => A[j] + wrapA(Bf[j] - A[j]) * k, Q = (j) => (k < .5 ? A[j] : Bf[j]);
            Action<JsObj, int> sail = (OS, j) => { if (OS == null) return; OS["awa"] = L(j); OS["aws"] = L(j + 1); OS["side"] = Q(j + 2); if (OS["spin"] != null) OS["spin"] = L(j + 3); };
            S.x = L(1); S.z = L(2); S.b = LA(3); S.v = L(5); var own = S.pb ?? S.boat;
            if (own != null)
            {
                var OS = own.userData.Get<JsObj>("S"); if (OS != null) { OS["heel"] = L(4); OS["pitch"] = A.Count > 10 ? L(10) : 0; sail(OS, 6); }
                try { own.userData.Get<Action<double>>("update")(dt); } catch (Exception) { }
                own.position.y = rwHullMotion(P.hmO ?? (P.hmO = new JsObj()), S.x, S.z, S.b, own == S.pb ? JsMath.max(1.6, S.cls.half * 2) : 10.8, own == S.pb ? 1.55 : 3.6, dt, own == S.pb ? rwHullP(S.cls.id) : HM_HEAVY)[0];
            }
            S.riv.forEach((r, i) =>
            {
                int j = REC_OWN + i * REC_RIV; if (j + REC_RIV - 1 >= A.Count) return; r.x = L(j); r.z = L(j + 1); r.b = LA(j + 2); r.v = L(j + 8); var f = vfwd(r.b);
                if (P.hmR == null) P.hmR = new List<JsObj>(); while (P.hmR.Count <= i) P.hmR.Add(null);
                var hmR = rwHullMotion(P.hmR[i] ?? (P.hmR[i] = new JsObj()), r.x, r.z, r.b, (S.cls != null ? S.cls.half : 6) * 1.8, S.cls != null && S.cls.half < 4 ? 1.6 : 3.6, dt, rwHullP(S.cls != null ? S.cls.id : null));   /* 2026-11-16: mint a futamban (05z) */
                r.g.position.set(r.x, hmR[0], r.z); r.g.rotation.y = JsMath.atan2(f[0], f[1]);
                var rs = r.g.userData.Get<JsObj>("S"); if (rs != null) { rs["heel"] = L(j + 3); sail(rs, j + 4); rs["pitch"] = -hmR[1]; }
                try { r.g.userData.Get<Action<double>>("update")(dt); } catch (Exception) { }
                // BR2-TODO: az eredeti hatodik argumentuma (.05) – a Wake.push ötparaméteres, így nem adható át.
                try { if (r.wk != null) r.wk.push(r.x, r.z, r.g.rotation.y, or_(r.v, 0), dt * P.spd); } catch (Exception) { }
            });
            // BR2-TODO: az eredeti hatodik argumentuma (.05) – a Wake.push ötparaméteres, így nem adható át.
            try { var f = vfwd(S.b); S.wake.push(S.x, S.z, JsMath.atan2(f[0], f[1]), S.v, dt * P.spd); } catch (Exception) { }
            /* környezet a saját hajó körül (mint a futamban) */
            S.env.rotation.y = S.b; S.far.rotation.y = S.b; S.env.position.set(-S.x, 0, -S.z).applyAxisAngle(_YAX, S.b);
            try { rwUpdate(dt); } catch (Exception) { }   /* VÍZ 2.0 (05x) */
            try { rwFloatTick(dt); } catch (Exception) { }
            try { if (P.play && S.v > 4.5 && JsMath.random() < dt * .6) S.sprayBurst = 1; rwSprayTick(dt); } catch (Exception) { }
            /* mozi-kamera: a világot úgy forgatjuk és toljuk, hogy a kamera pontja az origóba, a nézése a választott cél felé essen */
            var cam = vrRepCam(P, S, dt); double c = JsMath.cos(S.b), s2 = JsMath.sin(S.b);
            Func<double, double, double, THREE.Vector3> toRoot = (x, y, z) => { double dx = x - S.x, dz = z - S.z; return new THREE.Vector3(dx * c + dz * s2, y, -dx * s2 + dz * c); };
            var E = toRoot(cam.eye[0], cam.eye[1], cam.eye[2]); var Lk = toRoot(cam.look[0], cam.look[1], cam.look[2]); var yaw = JsMath.atan2(-(Lk.x - E.x), -(Lk.z - E.z));
            W.root.quaternion.setFromAxisAngle(_YAX, -yaw); W.root.position.copy(E).applyAxisAngle(_YAX, -yaw).negate();
            if (!T.inVR)
            {
                var pitch = JsMath.atan2(Lk.y - E.y, JsMath.hypot(Lk.x - E.x, Lk.z - E.z));
                try
                {
                    var lc = T.cam.components.get("look-controls"); var po = lc != null ? lc.Get<THREE.Object3D>("pitchObject") : null;
                    if (lc != null && po != null && !P.userLook)
                    {
                        po.rotation.x += (pitch - po.rotation.x) * JsMath.min(1, dt * 2);
                        var yo = lc.Get<THREE.Object3D>("yawObject"); yo.rotation.y += (0 - yo.rotation.y) * JsMath.min(1, dt * 2);
                    }
                }
                catch (Exception) { }
            }
            vrBtnTick(dt); uiTickAll(dt); return true;
        }

        static void Load_05l()
        {
            /* 2D: P = szünet / folytatás, Esc = versenymenü */
            try
            {
                // BR2-TODO (2D felület): billentyűzet-esemény csak csonk.
                document.addEventListener("keydown", (e) =>
                {
                    var tg = e["target"] as HtmlElement;
                    if (W.kind != "race" || !W.active || T.inVR || (tg != null && new RegExp("INPUT|TEXTAREA").test(tg.tagName))) return;
                    var key = e.str("key");
                    if (key == "p" || key == "P") { vrPause(!VRR.paused); e.Get<Action>("preventDefault")?.Invoke(); }
                    else if (key == "Escape") { vrRaceMenu(VRR.raceMenu == null); }
                });
            }
            catch (Exception) { }
            W.vrReplay = vrReplay; W.vrPause = vrPause; W.vrPauseToggle = vrPauseToggle; W.vrResumeCal = vrResumeCal; W.vrCalibrate = vrCalibrate; W.vrRaceMenu = vrRaceMenu;
        }

        // ---------------------------------------------------------------- a fájl saját típusai
        public sealed class VbtnSt : JsObj
        {
            public THREE.Mesh b; public double z0, t; public bool hov; public Action fn; public string l; public bool flat;
            /// A felirat-anyag (JS: b.material[4]) és az oldalak anyaga.
            public THREE.Material mtx, side;
        }
        public sealed class VbtnReg : JsObj { public List<VbtnSt> list = new List<VbtnSt>(); }
        public sealed class VrCal : JsObj { public double yaw, x, z; }
        public sealed class VrRec : JsObj { public List<List<double>> f; public double acc, lvl, v; public bool end; }
        public sealed class VrReplay : JsObj
        {
            public int i; public double t, spd, a, camT; public bool play, cut, userLook; public string cam, mode; public int mi;
            public double[] eye, look; public double[] save; public List<double[]> rsave; public CalPos cal;
            public JsObj hmO; public List<JsObj> hmR;
        }
        public sealed class RepCam : JsObj { public double[] eye, look; }
    }
}
