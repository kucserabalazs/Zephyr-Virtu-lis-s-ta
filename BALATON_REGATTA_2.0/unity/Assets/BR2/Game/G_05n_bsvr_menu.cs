// FILE: Assets/BR2/Game/G_05n_bsvr_menu.cs
// BALATON REGATTA 2.0 – átírás: 05n-bsvr-menu.js
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/N. BALATON SAILING VR – A VERSENY INDÍTÁSA (2026. nov. 14. 22:48, a tulajdonos kérése)
           „A verseny indítása a következőképp alakuljon:
              1. Egyedüli vagy online játék, aztán tovább nyíl
              2. Hajó választása – kormány vagy botkormány – nappali, éjszakai vagy vegyes pálya – egyforma hajók versenye (one design) vagy vegyes,
                 ahol mindenféle hajó indulhat (a vegyesnél nincs hivatalos pontszámlálás, független a ranglistától és mindentől)
              3. Pálya kiválasztása vagy 3–5 szakaszos verseny véletlenszerű pályákkal
              4. Kapitányi tájékoztató, ahol bemutatják az adott pálya pontos útvonalát. Itt pedig START, és jöhet a játék.
            Minden játék után a következő megkezdése előtt legyen kapitányi tájékoztatás. A menü végigvitele fekete háttérben történik,
            3 dimenziós illusztrációval, térbeli forgó hajóval.”
           Megvalósítás: a kikötő világán belül egy fekete „bemutatóterem” (a kikötő, az ég és a víz ilyenkor rejtve): fénylő talapzaton forog a választott
           hajó 3D modellje, mellette a lépésenkénti tábla. A kikötő továbbra is bejárható („Séta a kikötőben”): a mólóra bökve / az ívvel odaugorva sétálhatsz
           a hajók között, valódi méretarányban. A játék neve: BALATON SAILING VR. */
        public static readonly List<string> WZ_STEPS = new List<string> { "Játékmód", "Hajó", "Pálya", "Tájékoztató" };

        public static WzState wzLoad()
        {
            JsObj o = new JsObj();
            try { o = JSON.parse(or_(localStorage.getItem("zephyr-bsvr"), "{}")) as JsObj ?? new JsObj(); } catch (Exception) { }
            string st = "bot";
            try { st = localStorage.getItem("zephyr-kormany") == "kerek" ? "kerek" : "bot"; } catch (Exception) { }
            var Z = new WzState { mode = "solo", cls = vrClsId(), steer = st, tod = "nap", fleet = "od", kind = "series", lvl = 1, n = 5 };
            // Object.assign(alap, o)
            if (o.has("mode")) Z.mode = o.str("mode");
            if (o.has("cls")) Z.cls = o.str("cls");
            if (o.has("steer")) Z.steer = o.str("steer");
            if (o.has("tod")) Z.tod = o.str("tod");
            if (o.has("fleet")) Z.fleet = o.str("fleet");
            if (o.has("kind")) Z.kind = o.str("kind");
            if (o.has("lvl")) Z.lvl = (int)o.num("lvl");
            if (o.has("n")) Z.n = (int)o.num("n");
            if (o.has("tab")) Z.tab = o.str("tab");
            return Z;
        }

        static string wzKw(string cls)
        {
            var d = new Dictionary<string, string> { { "zephyr", "both" }, { "tutaj", "both" }, { "flamingo", "kerek" } };
            return d.get(cls) ?? "bot";
        }

        public static void wzSave()
        {
            var Z = wzZ(); var kw = wzKw(Z.cls);
            try { localStorage.setItem("zephyr-bsvr", JSON.stringify(Z.o)); localStorage.setItem("zephyr-hajo", Z.cls); localStorage.setItem("zephyr-kormany", kw == "both" ? Z.steer : kw); } catch (Exception) { }
            try { acctSync(); } catch (Exception) { }
        }

        /* ---------------------------------------------------------------- a fekete bemutatóterem */
        public static void wzBuild(THREE.Object3D root)
        {
            var G0 = new THREE.Group(); G0.visible = false; root.add(G0); HB.wzG = G0;
            var sph = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 16), new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#000000", side = THREE.BackSide, fog = false, depthWrite = false })); sph.renderOrder = -50; G0.add(sph); W.disposables.push(sph.geometry, sph.material);
            /* halvány „csillagpor” a sötétben – mélységérzet */
            {
                int N = 900; var pos = new float[N * 3];
                for (int i = 0; i < N; i++) { double th = JsMath.random() * TAU, ph = JsMath.acos(JsMath.random() * 1.6 - .6), r = 30 + JsMath.random() * 30; pos[i * 3] = (float)(JsMath.sin(ph) * JsMath.cos(th) * r); pos[i * 3 + 1] = (float)(JsMath.cos(ph) * r * .8 + 4); pos[i * 3 + 2] = (float)(JsMath.sin(ph) * JsMath.sin(th) * r); }
                var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); var m = new THREE.PointsMaterial(new THREE.MatParams { color = "#8fb6d6", size = .07, transparent = true, opacity = .55, fog = false, depthWrite = false }); W.disposables.push(g, m); G0.add(new THREE.Points(g, m));
            }
            /* fényes padló-folt és arany gyűrűk */
            {
                var t = canvasTex(512, 512, (g, w, h) => { var r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, "rgba(40,70,110,.55)"); r.addColorStop(.5, "rgba(14,26,44,.35)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
                var fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial(new THREE.MatParams { map = t, transparent = true, depthWrite = false, fog = false })); fl.rotation.x = -JsMath.PI / 2; fl.position.y = .01; G0.add(fl); W.disposables.push(fl.geometry, fl.material);
            }
            /* a talapzat a nézőtől balra elöl */
            double yaw = .52, dist = 2.9, px = -JsMath.sin(yaw) * dist, pz = -JsMath.cos(yaw) * dist; HB.wzP = new THREE.Vector3(px, 0, pz);
            {
                var gold = std(new THREE.MatParams { color = "#d4a13a", metalness = .85, roughness = .25 }); var dark = std(new THREE.MatParams { color = "#0d1520", metalness = .5, roughness = .35 });
                var ped = new THREE.Group(); ped.position.set(px, 0, pz); G0.add(ped);
                mesh(new THREE.CylinderGeometry(.95, 1.05, .62, 48).translate(0, .31, 0), dark, ped); mesh(new THREE.TorusGeometry(.97, .025, 10, 64).rotateX(JsMath.PI / 2).translate(0, .62, 0), gold, ped); mesh(new THREE.TorusGeometry(1.05, .02, 10, 64).rotateX(JsMath.PI / 2).translate(0, .04, 0), gold, ped);
                var glow = new THREE.Mesh(new THREE.CircleGeometry(.92, 48), new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#3a78b8", transparent = true, opacity = .35, fog = false })); glow.rotation.x = -JsMath.PI / 2; glow.position.y = .625; ped.add(glow); W.disposables.push(glow.geometry, glow.material);
                /* fénycsóva felülről */
                var cone = new THREE.Mesh(new THREE.CylinderGeometry(.35, 1.1, 4.2, 40, 1, true), new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#cfe6ff", transparent = true, opacity = .045, side = THREE.DoubleSide, depthWrite = false, fog = false, blending = THREE.AdditiveBlending })); cone.position.y = 2.75; ped.add(cone); W.disposables.push(cone.geometry, cone.material);
                HB.wzPed = ped;
            }
            var sp = new THREE.PointLight("#ffe2b0", 2.2, 9, 1.4); sp.position.set(px + .8, 3.2, pz + 1.2); G0.add(sp); var rim = new THREE.PointLight("#7fb8ff", 1.6, 9, 1.4); rim.position.set(px - 1.4, 1.6, pz - 1.4); G0.add(rim);
        }

        public static void wzModel(string id)
        {
            if (HB.wzM != null && HB.wzM.id == id) return; if (HB.wzM != null) { HB.wzPed.remove(HB.wzM.g); HB.wzM = null; }
            string nm = or_(vrProfile().name, ""); THREE.Object3D g;
            /* 00:46: a Zephyr modellje ugyanaz a kidolgozott hajó, mint a futamon (díszes vitorlák, vitorlaablakok, finom részletek) */
            if (id == "zephyr") g = makeBoat(new JsObj { ["sailName"] = nm, ["detail"] = 0.0, ["vis"] = false, ["crew"] = 0.0, ["hull"] = "#f5f2e8", ["boot"] = "#141d4d", ["stripe"] = "#141d4d", ["jib"] = "#f6f4ec", ["main"] = "#d61f26", ["num"] = " ", ["cls"] = " ", ["logoImg"] = "img/zephyr-hajo-logo.png", ["reg"] = "H-30381", ["lazyBag"] = "#6e1423", ["nsCol"] = "#3f6fa6", ["teakDeck"] = true, ["spin"] = new List<object> { "#ffffff", "#ffffff", "#f3f3ee" }, ["spinArt"] = true, ["win"] = true, ["fine"] = true, ["sheetPt"] = new List<object> { 0.0, hullShape(.2).sheer + .07 + .19 / VR_SC, hullShape(.14).z + 2.25 / VR_SC }, ["travHalf"] = hullShape(.2).hb - .55 / VR_SC });
            else g = makeClassBoat(id, new JsObj { ["full"] = true, ["zephyr"] = id == "j420" || id == "finn", ["crew"] = id == "j420" ? 2.0 : 1.0, ["name"] = nm, ["num"] = "HUN " + (id == "j420" ? "420" : "7"), ["seed"] = 5.0 });
            var holder = new THREE.Group(); holder.add(g); var S = g.userData["S"] as JsObj; if (S != null) { S["awa"] = 95.0; S["aws"] = 6.0; S["side"] = 1.0; if (S["spin"] != null) S["spin"] = 0.0; }
            try { g.userData.Get<Action<double>>("update")(.016); } catch (Exception) { }
            var bb = new THREE.Box3().setFromObject(g); var sz = bb.getSize(new THREE.Vector3()); double k = 2.5 / JsMath.max(sz.x, sz.z, sz.y * .82); holder.scale.setScalar(k); holder.position.y = .64 - bb.min.y * k + (id == "zephyr" ? .25 * k : .05);
            HB.wzPed.add(holder); HB.wzM = new WzModelRec { id = id, g = holder, boat = g };
        }

        public static void wzShow(bool on)
        {
            HB.wizOn = on; if (HB.wzG != null) { HB.wzG.visible = on; if (on) HB.wzG.position.set(0, 0, 0); }   /* 2026-11-15 19:56 (tulajdonos: „a hajóválasztásnál a hajók nincsenek a helyükön”): a bemutatóterem a nézőhöz (a világ origójához) kötött – a wzTick a világot erre igazítja; a séta helye (HB.pos) közben nem változik. (Az esti „ott nyílik, ahol állsz” eltolás a termet a versenyirodához, 45 m-re vitte.) */
            if (HB.env != null) HB.env.visible = !on; if (HB.far != null) HB.far.visible = !on;
            if (on) { if (HB.prev != null) { HB.env.remove(HB.prev.g); HB.env.remove(HB.prev.disc); HB.prev = null; } wzModel(wzZ().cls); }
        }

        public static void wzGo(int step)
        {
            if (HB.wz == null) HB.wz = wzLoad(); wzShow(true); HB.walk = false; if (HB.B != null) HB.B.o.side = -.36; hbBoard("w" + step); if (HB.B != null) HB.B.o.side = -.36; if (T.inVR && HB.B != null) HB.B.place();
        }

        /* 00:39 (tulajdonos): forgás közben egy látványos pillanatban kinyílik a spinakker – amikor a hajó oldalról-elölről fordul felénk, hátszélre fordul,
           a spinakker felhúzódik, kidagad és pár másodpercig repül, majd a következő kör előtt bevonják. */
        public static void wzTick(double dt)
        {
            if (HB._frz) { uiTickAll(dt); return; }
            var M = HB.wzM;
            if (M != null)
            {
                M.g.rotation.y += dt * .38; var S = M.boat.userData["S"] as JsObj;
                if (S != null)
                {
                    double q = (((M.g.rotation.y - 1.1) % TAU) + TAU) % TAU; bool open = q < TAU * .42; var M2 = HB.wzM;
                    M2.sp += ((open ? 1 : 0) - M2.sp) * JsMath.min(1, dt * (open ? 1.6 : 1.1)); double k = M2.sp * M2.sp * (3 - 2 * M2.sp);
                    S["awa"] = 75 + 20 * JsMath.sin(W.t * .3) + (150 - 75) * k; S["aws"] = 6 + 2 * k; S["side"] = 1.0; if (S["spin"] != null || M.id != "finn") S["spin"] = k; S["heel"] = JsMath.sin(W.t * .7) * .05 * (1 - k * .5);
                }
                try { M.boat.userData.Get<Action<double>>("update")(dt); } catch (Exception) { }
            }
            if (T.inVR) W.root.position.set(0, 0, 0); else W.root.position.set(-2.5, -2.1, -3.6); W.root.quaternion.identity();   /* 2D: a terem hátrébb, hogy a forgó hajó egészében látsszon a tábla mellett */
            uiTickAll(dt);
            if (NET.on) { try { vrNetTick(dt); } catch (Exception) { } if (HB.B != null && (HB.page == "w5" || HB.page == "w1")) HB.B.dirty = 1; }
        }

        /* ---------------------------------------------------------------- a fekete keret */
        public static void wzFrame(Board B, Canvas2D g, int step, string title, string sub)
        {
            double w = B.o.w, h = B.o.h;
            var bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "rgba(8,11,18,.97)"); bg.addColorStop(1, "rgba(2,3,6,.97)"); uiRR(g, 4, 4, w - 8, h - 8, 34); g.fillStyle = bg; g.fill();
            g.lineWidth = 3; g.strokeStyle = "rgba(212,161,58,.85)"; g.stroke(); uiRR(g, 14, 14, w - 28, h - 28, 28); g.lineWidth = 1; g.strokeStyle = "rgba(212,161,58,.3)"; g.stroke();
            /* fogantyú (megfogható felső sáv) */ g.fillStyle = "rgba(255,255,255,.25)"; uiRR(g, w / 2 - 70, 22, 140, 8, 4); g.fill();
            /* logó: vitorla + felirat */
            g.save(); g.translate(64, 84); g.fillStyle = "#d4a13a"; g.beginPath(); g.moveTo(0, -38); g.lineTo(0, 22); g.lineTo(34, 22); g.closePath(); g.fill(); g.fillStyle = "#c8102e"; g.beginPath(); g.moveTo(-5, -30); g.lineTo(-5, 22); g.lineTo(-26, 22); g.closePath(); g.fill(); g.fillStyle = "#e9eef6"; g.beginPath(); g.moveTo(-34, 28); g.lineTo(40, 28); g.lineTo(28, 40); g.lineTo(-24, 40); g.closePath(); g.fill(); g.restore();
            g.textAlign = "left"; g.fillStyle = "#ffffff"; g.font = $"900 40px {UIF}"; g.fillText("BALATON SAILING VR", 116, 78); g.fillStyle = "rgba(212,161,58,.95)"; g.font = $"700 19px {UIF}"; g.fillText("ZEPHYR · ZAMÁRDI · VIRTUÁLIS VITORLÁSVERSENY", 118, 108); g.fillStyle = "rgba(255,255,255,.75)"; g.font = $"700 18px {UIF}"; g.fillText("Ver: " + BR2_VER, 118, 134);   /* Balázs szabálya: minden szemüveges csomagnak látható változatszáma van */
            /* lépésjelző */
            if (step != 0) WZ_STEPS.forEach((t, i) =>
            {
                double x = w - 590 + i * 146; bool on = i + 1 == step, done = i + 1 < step; g.fillStyle = on ? "#d4a13a" : done ? "rgba(47,191,113,.85)" : "rgba(255,255,255,.12)"; g.beginPath(); g.arc(x, 66, 22, 0, TAU); g.fill();
                g.fillStyle = on ? "#0b0b0b" : "#fff"; g.font = $"900 24px {UIF}"; g.textAlign = "center"; g.fillText(done ? "✓" : Js.str(i + 1), x, 75); g.fillStyle = on ? "#ffd166" : "rgba(255,255,255,.7)"; g.font = $"700 17px {UIF}"; g.fillText(t, x, 112); if (i < 3) { g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(x + 28, 64, 90, 3); }
            });
            g.textAlign = "left"; g.strokeStyle = "rgba(212,161,58,.35)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(40, 132); g.lineTo(w - 40, 132); g.stroke();
            g.fillStyle = "#ffd166"; g.font = $"900 38px {UIF}"; g.fillText(title, 44, 186); if (Js.truthy(sub)) { g.fillStyle = "rgba(225,235,248,.8)"; g.font = $"600 21px {UIF}"; uiFit(g, sub, w - 90, 21, 600); g.fillText(sub, 44, 220); }
        }

        public static void wzPanel(Canvas2D g, double x, double y, double w, double h, bool on)
        {
            uiRR(g, x, y, w, h, 20); g.fillStyle = on ? "rgba(212,161,58,.14)" : "rgba(255,255,255,.045)"; g.fill(); g.lineWidth = on ? 3 : 1.5; g.strokeStyle = on ? "#d4a13a" : "rgba(255,255,255,.14)"; g.stroke();
        }

        /* választó sor: címke + gombok (a kiválasztott zöld) */
        public static void wzRow(Board B, Canvas2D g, double y, string label, List<(string v, string t, string sb, bool off)> opts, string cur, Action<string> set, string note = null)
        {
            g.fillStyle = "#fff"; g.font = $"800 27px {UIF}"; g.fillText(label, 60, y + 44); double x0 = 380, ww = (1440 - x0) / opts.Count;
            opts.forEach((o, i) => B.btn(x0 + i * ww + 6, y, ww - 12, 74, o.t, () => { set(o.v); B.dirty = 1; }, new BtnStyle { green = cur == o.v, sub = o.sb, off = o.off, fs = 26 }));
            if (Js.truthy(note)) { g.fillStyle = "rgba(255,214,102,.85)"; g.font = $"600 17px {UIF}"; uiFit(g, note, 1060, 17, 600); g.fillText(note, x0 + 8, y + 96); }
        }

        /* ---------------------------------------------------------------- a lépések */
        public static void wzDraw(Board B, Canvas2D g)
        {
            if (HB.wz == null) HB.wz = wzLoad(); var Z = wzZ(); var p = HB.page; double W2 = B.o.w;
            if (p == "w1")
            {
                wzFrame(B, g, 1, "1 · HOGYAN JÁTSZOL?", "Egyedül a gép ellenfelei ellen, vagy online, más játékosokkal együtt");
                int act = NET.on ? netActive().Count : 0;
                var items = new List<(string v, string ic, string t, string d, string ch)> {
                    ("solo", "user", "EGYEDÜLI JÁTÉK", "Három gépi ellenféllel versenyzel – bármikor, internet nélkül is.", "szünet, visszajátszás, minden szint"),
                    ("online", "people", "ONLINE JÁTÉK", act != 0 ? $"Most {act} játékos érhető el – automatikus négyes csoport, a hiányzó helyekre gépi ellenfél." : "Más játékosokkal együtt (négyes csoportok). Ha épp senki nincs online, gépi ellenfelekkel indul.", act != 0 ? $"{act} aktív játékos" : "nincs most aktív játékos") };
                items.forEach((it, i) =>
                {
                    double x = 44 + i * 712, y = 250; bool on = Z.mode == it.v; wzPanel(g, x, y, 690, 330, on); g.fillStyle = on ? "rgba(212,161,58,.25)" : "rgba(255,255,255,.08)"; g.beginPath(); g.arc(x + 110, y + 120, 70, 0, TAU); g.fill(); uiIcon(g, it.ic, x + 110, y + 120, 70, on ? "#ffd166" : "#cfe0f2");
                    g.fillStyle = "#fff"; g.font = $"900 40px {UIF}"; g.fillText(it.t, x + 210, y + 110); g.fillStyle = "rgba(225,235,248,.85)"; g.font = $"600 22px {UIF}"; uiWrap(g, it.d, x + 210, y + 150, 450, 30, 4);
                    g.fillStyle = it.v == "online" && act != 0 ? "#7CFC9A" : "rgba(255,214,102,.85)"; g.font = $"700 19px {UIF}"; g.fillText(it.ch, x + 210, y + 262);
                    if (on) { g.fillStyle = "#d4a13a"; g.font = $"900 28px {UIF}"; g.fillText("✓ KIVÁLASZTVA", x + 210, y + 306); } else { g.fillStyle = "rgba(255,255,255,.5)"; g.font = $"700 22px {UIF}"; g.fillText("bökj rá a kiválasztáshoz", x + 210, y + 306); }
                    var v = it.v;
                    B.btns.push(new BoardBtn { x = x, y = y, w = 690, h = 330, fn = () => { Z.mode = v; if (v == "online") try { netStart(); } catch (Exception) { } wzSave(); B.dirty = 1; } });
                });
                /* a gombot átlátszóra rajzoltuk – a panel látszik; fiók és egyebek */
                {
                    var a = acctStatus(); wzPanel(g, 44, 600, 1402, 92, false); uiIcon(g, a.on ? "check" : "mail", 92, 646, 34, a.on ? "#7CFC9A" : "#ffd166"); g.fillStyle = "#fff"; g.font = $"800 24px {UIF}"; g.fillText(a.on ? "FIÓK" : "MÉG NINCS FIÓKOD", 130, 638); g.fillStyle = "rgba(225,235,248,.85)"; g.font = $"600 19px {UIF}"; uiFit(g, a.t, 900, 19, 600); g.fillText(a.t, 130, 668);
                    B.btn(1080, 612, 350, 68, a.on ? "✎ Fiók" : "✉ Regisztráció", () => { HB.acctBack = "w1"; hbBoard("acct"); }, new BtnStyle { fs = 26 });
                }
                B.btn(44, 716, 340, 96, "⚓ Séta a kikötőben", () => hbWalk(true), new BtnStyle { sub = "a hajók között, valódi méretben" });
                B.btn(398, 716, 340, 96, "🏆 Eredmények", () => hbBoard("trophy"), new BtnStyle { sub = "sorozatok és serlegek" });
                B.btn(752, 716, 340, 96, "🎓 Oktatás", () => { hbSchool(); }, new BtnStyle { sub = "szabályok a nagypapával, aztán a pálya" });
                B.btn(1106, 716, 340, 96, "‹ " + BACK_T(), () => { uiCloseAll(); W.close(); }, new BtnStyle { sub = BACK_S("Zephyr Apartmanház") });
                B.btn(44, 840, 1402, 116, "TOVÁBB ▶  a hajó kiválasztása", () => wzGo(2), new BtnStyle { gold = true, fs = 44 });
            }
            else if (p == "w2")
            {
                var c = boatCls(Z.cls); wzFrame(B, g, 2, "2 · HAJÓ ÉS BEÁLLÍTÁSOK", $"{c.n} · {c.len} · {c.crew}");
                wzPanel(g, 44, 244, 1402, 150, true); g.fillStyle = "#fff"; g.font = $"900 44px {UIF}"; uiFit(g, c.n, 760, 44, 900); g.fillText(c.n, 200, 306); g.fillStyle = "rgba(225,235,248,.85)"; g.font = $"600 19px {UIF}"; uiWrap(g, c.d, 200, 340, 900, 25, 2);
                B.btn(60, 262, 120, 114, "◀", () => { int i = BOAT_ORDER.indexOf(Z.cls); Z.cls = BOAT_ORDER[(i + BOAT_ORDER.Count - 1) % BOAT_ORDER.Count]; wzSave(); wzModel(Z.cls); B.dirty = 1; }, new BtnStyle { fs = 50 });
                B.btn(1310, 262, 120, 114, "▶", () => { int i = BOAT_ORDER.indexOf(Z.cls); Z.cls = BOAT_ORDER[(i + 1) % BOAT_ORDER.Count]; wzSave(); wzModel(Z.cls); B.dirty = 1; }, new BtnStyle { fs = 50 });
                BOAT_ORDER.forEach((id, i) => uiChip(g, 1110 + (i % 3) * 64, 300 + JsMath.floor(i / 3) * 40, 56, 30, BOATCLS[id].sh.slice(0, 3), id == Z.cls ? "#d4a13a" : "rgba(255,255,255,.4)", true));
                /* 00:39: kormány – Zephyr és rönktutaj: választható; flamingó: csak kormánykerék (felfújható); Finn és 420: botkormány */
                string kw = wzKw(Z.cls), curS = kw == "both" ? Z.steer : kw;
                wzRow(B, g, 420, "Kormány", new List<(string, string, string, bool)> {
                    ("kerek", "☸ Kormánykerék", kw == "bot" ? "ezen a hajón nincs" : Z.cls == "tutaj" ? "botokból kötözött kerék" : Z.cls == "flamingo" ? "felfújható kerék" : "a nagy hajón", kw == "bot"),
                    ("bot", "⎯ Botkormány", kw == "kerek" ? "ezen a hajón nincs" : Z.cls == "tutaj" ? "a kormányevező nyele" : "kormányrúd toldóval", kw == "kerek") },
                    curS, (v) => { Z.steer = v; wzSave(); }, kw == "bot" ? "A Finn dingit és a 420-ast botkormánnyal kormányzod." : kw == "kerek" ? "A flamingót csak a felfújható kormánykerékkel lehet irányítani." : "");
                wzRow(B, g, 540, "Napszak", new List<(string, string, string, bool)> { ("nap", "☀ Nappali", "napsütés, balatoni táj", false), ("ej", "🌙 Éjszakai", "hold, csillagok, fények", false), ("vegyes", "◐ Vegyes", "futamonként változik", false) }, Z.tod, (v) => { Z.tod = v; wzSave(); });
                wzRow(B, g, 660, "Mezőny", new List<(string, string, string, bool)> { ("od", "⛵ Egyforma hajók", "one design – hivatalos pontozás", false), ("mix", "⚓ Vegyes flotta", "mindenféle hajó indulhat", false) }, Z.fleet, (v) => { Z.fleet = v; wzSave(); }, Z.fleet == "mix" ? "Vegyes flottánál nincs hivatalos pontszámítás – a futam független a ranglistától, a sorozattól és a serlegektől." : "");
                B.btn(44, 840, 380, 116, "‹ Vissza", () => wzGo(1), new BtnStyle { fs = 36 }); B.btn(444, 840, 1002, 116, "TOVÁBB ▶  a pálya kiválasztása", () => wzGo(3), new BtnStyle { gold = true, fs = 40 });
            }
            else if (p == "w3")
            {
                wzFrame(B, g, 3, "3 · PÁLYA", "Válassz egy pályát egyetlen futamra – vagy indíts 3–5 futamos sorozatot véletlenszerű pályákkal");
                /* 2026-11-15: lapfülek – a klasszikus 10 pálya, az 5 új nappali és az 5 új éjszakai (05zb) */
                string tab = Z.tab ?? (Z.lvl >= 201 ? "kek" : Z.lvl >= 106 && Z.lvl <= 110 ? "ej" : Z.lvl >= 101 && Z.lvl <= 105 ? "nap" : "klassz");
                new List<(string k, string l)> { ("klassz", "Klasszikus 1–10"), ("nap", "☀ Új nappali"), ("ej", "🌙 Új éjszakai"), ("kek", "🏆 Kékszalag") }.forEach((kl, j) => B.btn(44 + j * 214, 240, 202, 66, kl.l, () => { Z.tab = kl.k; wzSave(); B.dirty = 1; }, new BtnStyle { gold = tab == kl.k, fs = 21 }));
                Func<int, VrCourse> cOf = (lvl) => { HB.wzC = HB.wzC ?? new Dictionary<int, VrCourse>(); var cc = HB.wzC.get(lvl); if (cc == null) { cc = vrCourse(lvl); HB.wzC[lvl] = cc; } return cc; };
                if (tab == "klassz") for (int i = 0; i < 10; i++)
                    {
                        int lvl = i + 1; var C = cOf(lvl); var v = vrVenue(lvl); double x = 44 + (i % 2) * 436, y = 318 + JsMath.floor(i / 2) * 86; bool on = Z.kind == "one" && Z.lvl == lvl;
                        B.btn(x, y, 424, 78, $"{lvl}. {C.name}", () => { Z.kind = "one"; Z.lvl = lvl; wzSave(); B.dirty = 1; }, new BtnStyle { green = on, sub = $"{v.n.split(" – ")[0]} · {C.marks.Count} bója", fs = 24 });
                    }
                else if (tab == "kek")
                {
                    new List<(int lvl, string t, string sub)> {
                        (201, "🏆 KÉKSZALAG – a Balaton körül", "9 szakasz Füredtől Keszthelyig és Kenesééig · 200 hajó · változó szél: hol az északi, hol a déli part, hol a közép a jobb · délutáni rajt, éjszakai befutó · legjobb idő ~1 óra, időkeret 3 óra · nagyhajóval"),
                        (202, "🦩 BOLONDOK KÉKSZALAGJA", "Ugyanaz az útvonal, de a mezőny harmada rönktutaj, harmada flamingó, a többi nagyhajó – itt bármelyik hajóval indulhatsz") }.forEach((e, i) =>
                    {
                        bool on = Z.kind == "one" && Z.lvl == e.lvl; B.btn(44, 318 + i * 214, 860, 200, "", () => { Z.kind = "one"; Z.lvl = e.lvl; wzSave(); B.dirty = 1; }, new BtnStyle { green = on });
                        g.fillStyle = "#fff"; g.font = $"900 34px {UIF}"; g.textAlign = "left"; g.fillText(e.t, 74, 372 + i * 214); g.fillStyle = "rgba(225,235,248,.9)"; g.font = $"600 21px {UIF}"; uiWrap(g, e.sub, 74, 410 + i * 214, 800, 28, 4);
                    });
                }
                else VR_NEW_IDS.filter((l) => (tab == "ej") == Js.truthy(VR_NEW[l].night)).forEach((lvl, i) =>
                {
                    var C = cOf(lvl); var v = vrVenue(lvl); bool on = Z.kind == "one" && Z.lvl == lvl; int nG = C.marks.filter((m) => Js.truthy(m.gate)).Count, nS = C.marks.filter((m) => m.sd == -1).Count, nL = C.marks.filter((m) => Js.truthy(m.lm)).Count;
                    double stv = Js.num(VR_NEW[lvl].storm);
                    string sub = new List<string> { v.n.split(" – ")[0], $"{C.marks.Count} jel", nG != 0 ? $"{nG} kapu" : "", nS != 0 ? $"{nS} jobb kéz felőli" : "", nL != 0 ? "nevezetesség" : "", stv == 2 ? "⚡ zivatar" : stv == 1 ? "távoli villámlás" : "" }.filter((s) => Js.truthy(s)).join(" · ");
                    B.btn(44, 318 + i * 86, 860, 78, C.name, () => { Z.kind = "one"; Z.lvl = lvl; wzSave(); B.dirty = 1; }, new BtnStyle { green = on, sub = sub, fs = 26 });
                });
                wzPanel(g, 940, 244, 506, 400, Z.kind == "one");
                if (Z.kind == "one" && Z.lvl >= 201) { kekMapDraw(g, 952, 256, 482, 330, B.t); g.fillStyle = "#fff"; g.font = $"700 19px {UIF}"; g.textAlign = "left"; uiWrap(g, "Füred → Tihany → Badacsony → Keszthely → Fonyód → Boglár → Siófok → Kenese → Füred", 960, 618, 466, 25, 2); }
                else if (Z.kind == "one") { var C = HB.wzC[Z.lvl]; drawCoursePlan(g, C, 952, 256, 482, 330, B.t); g.fillStyle = "#fff"; g.font = $"700 19px {UIF}"; uiFit(g, $"{vrVenue(Z.lvl).n} · {(C.tws / KN).toFixed(0)} csomó", 470, 19, 700); g.fillText($"{vrVenue(Z.lvl).n} · {(C.tws / KN).toFixed(0)} csomó", 960, 620); }
                else { g.fillStyle = "#ffd166"; g.font = $"900 34px {UIF}"; g.fillText($"{Z.n} FUTAMOS SOROZAT", 970, 310); g.fillStyle = "rgba(225,235,248,.88)"; g.font = $"600 21px {UIF}"; uiWrap(g, "Minden futam más pályán és más helyszínen – véletlenszerűen sorsolva. Futamonként kapitányi tájékoztató, a végén eredménylista" + (Z.fleet == "mix" ? " (vegyes flotta: pontozás nélkül)." : " és serleg az első háromnak (RRS A4 pontozás)."), 970, 352, 450, 30, 8); }
                g.fillStyle = "#fff"; g.font = $"800 26px {UIF}"; g.fillText("Sorozat véletlen pályákkal:", 44, 806 - 0);
                new List<int> { 3, 4, 5 }.forEach((n, j) => B.btn(400 + j * 190, 760, 176, 70, $"{n} futam", () => { Z.kind = "series"; Z.n = n; wzSave(); B.dirty = 1; }, new BtnStyle { green = Z.kind == "series" && Z.n == n, fs = 28 }));
                B.btn(44, 856, 380, 100, "‹ Vissza", () => wzGo(2), new BtnStyle { fs = 36 }); B.btn(444, 856, 1002, 100, "TOVÁBB ▶  kapitányi tájékoztató", () => { wzPlan(); wzGo(4); }, new BtnStyle { gold = true, fs = 40 });
            }
            else if (p == "w4")
            {
                List<int> plan = HB.wzPlan != null ? HB.wzPlan.map((x) => (int)x) : wzPlan(); int lvl = plan[0]; var C = vrCourse(lvl); var ven = vrVenue(lvl); bool night = wzNight(lvl);
                string sub4;
                if (Js.truthy(C.kek)) sub4 = (lvl == 202 ? "Bolondok Kékszalagja" : "Kékszalag") + " – Balaton-kerülő túraverseny, 9 szakasz · " + boatCls(lvl == 201 ? "zephyr" : Z.cls).n;
                else sub4 = (Z.kind == "one" ? "Egyetlen futam" : "1. futam a " + plan.Count + " futamos sorozatból") + " · " + C.name + " · " + ven.n + " · " + boatCls(Z.cls).n + (Z.fleet == "mix" ? " · vegyes flotta" : "");
                wzFrame(B, g, 4, "4 · KAPITÁNYI TÁJÉKOZTATÓ", sub4);
                drawPreBrief(B, g, C, ven, night, 44, 244, plan);
                B.btn(44, 856, 380, 100, "‹ Vissza", () => wzGo(3), new BtnStyle { fs = 36 }); B.btn(444, 856, 1002, 100, "▶  START", () => wzStart(), new BtnStyle { gold = true, fs = 54 });
            }
            else if (p == "w5")
            {
                wzFrame(B, g, 4, "ONLINE – CSOPORT ALAKUL", "a többiek a kikötőben gyülekeznek; legfeljebb 8 mp, utána indul a futam");
                var q = NET.on ? netActive().filter((p2) => Js.truthy(p2.q)) : netActive().slice(0, 0); g.fillStyle = "#fff"; g.font = $"800 34px {UIF}"; g.fillText($"Veled együtt {q.Count + 1} játékos vár az indulásra", 60, 320);
                q.slice(0, 6).forEach((p2, i) => { g.fillStyle = "#7CFC9A"; g.font = $"700 26px {UIF}"; g.fillText("● " + or_(p2.name, "Névtelen"), 80, 380 + i * 40); });
                B.btn(44, 856, 1402, 100, "✕ Mégse – vissza a menübe", () => { NET.queue = null; try { netPost(new JsObj { ["k"] = "q", ["on"] = 0.0 }); } catch (Exception) { } wzGo(1); }, new BtnStyle { red = true, fs = 34 });
            }
            else if (p == "acct") wzDrawAcct(B, g);
        }

        /* a tájékoztató tartalma (a 4. lépés és a futam közbeni „Kapitányi tájékoztató” közös rajza) */
        public static void drawPreBrief(Board B, Canvas2D g, VrCourse C, Venue ven, bool night, double x, double y, List<int> plan)
        {
            if (Js.truthy(C.kek)) { drawKekBrief(B, g, x, y, plan != null && plan.Count == 1 && plan[0] >= 201 ? plan[0] == 202 : Js.truthy(KEK.fun), KEK.on && VRR.C != null && Js.truthy(VRR.C.kek) ? KEK.si : -1); return; }   /* 2026-11-15: a Kékszalag saját tájékoztatója (05zc) */
            wzPanel(g, x, y, 900, 590, false); drawCoursePlan(g, C, x + 10, y + 10, 560, 420, B.t); drawCourse3D(g, C, x + 584, y + 10, 306, 210, B.t); drawBalMap(g, x + 584, y + 228, 306, 202, new JsObj { ["venue"] = ven, ["wf"] = C.wf, ["t"] = B.t, ["labels"] = "kevés" });
            var legs = vrCourseLegs(C); g.font = $"700 19px {UIF}";
            legs.forEach((l, i) =>
            {
                double yy = y + 462 + i * 27; if (yy > y + 580) return; g.fillStyle = "#ffd166"; g.fillText($"{i + 1}.", x + 20, yy); g.fillStyle = "#fff";
                string tx = $"{(i != 0 ? i + ". bója" : "rajt")} → {(i + 1 < legs.Count ? (i + 1) + ". bója" : "cél (a két bója KÖZÖTT)")} · {Js.str(JsMath.round(l.d))} m · {l.kind}"; uiFit(g, tx, 850, 19, 700); g.fillText(tx, x + 52, yy); g.font = $"700 19px {UIF}";
            });
            double rx = x + 920, rw = 1402 - 920; wzPanel(g, rx, y, rw, 590, true);
            var dirs = new List<string> { "É", "ÉK", "K", "DK", "D", "DNy", "Ny", "ÉNy" }; var wd = dirs[(int)JsMath.round(((C.wf * R2D) % 360 + 360) % 360 / 45) % 8];
            var rows = new List<(string ic, string a, string b)> { ("map", "Helyszín", ven.n), ("wind", "Szél", $"{wd} felől, {(C.tws / KN).toFixed(0)} csomó · {or_(C.wxn, "")}"), (night ? "moon" : "dot", "Napszak", night ? "éjszaka – világító bóják, navigációs fények" : "nappal"), ("clock", "Időlimit", mmss(or_(C.limit, vrLimitOf(C)))), ("boat", "Kerülés", "minden bóját BAL kéz felől (↺)"), ("check", "Cél", Js.truthy(C.fin) ? "a két sárga célbója KÖZÖTT" : "a rajtvonalon át, a két bója között") };
            rows.forEach((r, i) => { double yy = y + 50 + i * 66; uiIcon(g, r.ic, rx + 40, yy - 8, 30, "#ffd166"); g.fillStyle = "#ffd166"; g.font = $"800 20px {UIF}"; g.fillText(r.a.toUpperCase(), rx + 74, yy - 14); g.fillStyle = "#fff"; g.font = $"700 21px {UIF}"; uiFit(g, r.b, rw - 96, 21, 700); g.fillText(r.b, rx + 74, yy + 14); });
            if (plan != null && plan.Count > 1) { g.fillStyle = "rgba(255,214,102,.9)"; g.font = $"800 18px {UIF}"; g.fillText("A SOROZAT PÁLYÁI", rx + 24, y + 452); g.fillStyle = "rgba(225,235,248,.85)"; g.font = $"600 16px {UIF}"; var t = plan.map((l, i) => $"{i + 1}. {VR_TPL[(l - 1) % VR_TPL.Count].n}").join(" · "); uiWrap(g, t, rx + 24, y + 478, rw - 48, 22, 3); }
            { var tx = $"⚠ Balatoni viharjelzés – {stmText(false)}"; g.fillStyle = "#ffd166"; g.font = $"700 17px {UIF}"; uiFit(g, tx, rw - 48, 17, 700); g.fillText(tx, rx + 24, y + 578); }
        }

        public static double vrLimitOf(VrCourse C) { try { vrLimitSetC(C); } catch (Exception) { } return or_(C.limit, 0); }

        public static bool wzNight(int lvl)
        {
            if (vrIsNew(lvl)) return Js.truthy(VR_NEW[lvl].night); var Z = HB.wz != null ? wzZ() : wzLoad();
            return Z.tod == "ej" ? true : Z.tod == "nap" ? false : (uint)((ulong)lvl * 2654435761UL) % 3 == 1;
        }

        /* a sorozat pályái: egyetlen futam = a választott; sorozat = n különböző, véletlen pálya (sablon × helyszín, 1–40) */
        public static List<int> wzPlan()
        {
            var Z = wzZ(); List<int> plan;
            if (Z.kind == "one") plan = new List<int> { Z.lvl };
            else
            {
                var pool = new List<int>(); for (int i = 1; i <= 40; i++) pool.push(i); for (int i = pool.Count - 1; i > 0; i--) { int j = (int)JsMath.floor(JsMath.random() * (i + 1)); var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp; }
                /* 2026-11-15: az új pályák (101–110) is bekerülnek – a választott napszakhoz illők (nappal: 101–105, éjjel: 106–110, vegyes: mind) */
                VR_NEW_IDS.filter((l) => Z.tod == "nap" ? !Js.truthy(VR_NEW[l].night) : Z.tod == "ej" ? Js.truthy(VR_NEW[l].night) : true).forEach((l) => pool.splice((int)JsMath.floor(JsMath.random() * (pool.Count + 1)), 0, l));
                var used = new HashSet<string>(); plan = new List<int>();
                foreach (var l in pool) { string t = vrIsNew(l) ? "n" + l : Js.str((l - 1) % VR_TPL.Count); if (used.has(t)) continue; used.add(t); plan.push(l); if (plan.Count >= Z.n) break; }
            }
            HB.wzPlan = plan.map((x) => (double)x); return plan;
        }

        public static List<int> wzApply()
        {
            var Z = wzZ(); List<int> plan = HB.wzPlan != null ? HB.wzPlan.map((x) => (int)x) : wzPlan(); wzSave();
            VRR.mixFleet = Z.fleet == "mix"; VRR.todMix = Z.tod == "vegyes"; VRR.nightForce = Z.tod == "ej" ? true : Z.tod == "nap" ? false : (bool?)null; HB.wzKeep = true;
            VRR.series = new VrSeries { races = new List<VrSeriesRace>(), done = false, id = Date.now(), n = plan.Count, plan = plan.map((x) => (double)x), mix = VRR.mixFleet }; try { vrSeriesSave(); } catch (Exception) { } VRR.lvl = plan[0]; HB.sel = Z.cls;
            /* 2026-11-15: Kékszalag (05zc) – a normál Kékszalag nagyhajós (rönktutaj, flamingó a Bolondok Kékszalagján) */
            if (plan[0] == 201 || plan[0] == 202) { kekBegin(plan[0]); if (plan[0] == 201) HB.sel = "zephyr"; VRR.nightForce = null; VRR.todMix = false; } else if (KEK.on) kekEnd();
            VRR.forceCls = plan[0] == 201 ? "zephyr" : null;   /* a Kékszalagon nagyhajóval – a választott hajó (a mentett beállítás) a többi futamra megmarad */
            return plan;
        }

        public static void wzStart()
        {
            var Z = wzZ(); wzApply();
            if (Z.mode == "online" && !KEK.on)
            {   /* (a Kékszalag egyszemélyes – a 200 hajós gépi mezőnnyel) */
                try { netStart(); } catch (Exception) { }
                if (NET.on && netActive().Count != 0) { NET.queue = new NetQueue { t = Date.now(), ann = 0 }; try { netPost(new JsObj { ["k"] = "q", ["on"] = 1.0, ["cls"] = Z.cls }); } catch (Exception) { } hbBoard("w5"); return; }
            }
            uiCloseAll(); setTimeout(() => { W._raceGo = true; W.open("race"); }, 30);
        }

        public static void wzStartTut()
        {
            if (HB.wz == null) HB.wz = wzLoad(); wzSave(); VRR.mixFleet = false; VRR.nightForce = false; VRR.todMix = false; HB.sel = wzZ().cls; uiCloseAll(); VRR.lvl = 0; setTimeout(() => { W._raceGo = true; W.open("race"); }, 30);
        }

        /* ---------------------------------------------------------------- futam közben: „Kapitányi tájékoztató” (a pálya útvonala) */
        public static void vrPreBrief(int lvl)
        {
            var S = VRR; if (S.preB != null) { S.preB.destroy(); S.preB = null; }
            S.preB = uiBoard(new BoardOpts
            {
                w = 1500, h = 1000, mw = 1.55, dist = 1.4, y = -.05, fps = 6, bar = 130, draw = (B, g) =>
                {
                    var C = S.C; var ven = S.venue ?? vrVenue(lvl);
                    wzFrame(B, g, 0, "KAPITÁNYI TÁJÉKOZTATÓ", $"{C.name} · {ven.n} · a pálya pontos útvonala"); drawPreBrief(B, g, C, ven, NGT != null && NGT.on, 44, 244, S.series?.plan?.map((x) => (int)x));
                    B.btn(44, 856, 700, 100, "▶ Vissza a futamba", () => { S.preB.destroy(); S.preB = null; if (S.menuPaused || S.paused) { S.menuPaused = false; vrPause(false); } }, new BtnStyle { gold = true, fs = 38 });
                    B.btn(764, 856, 682, 100, "↻ Futam újrakezdése", () => { S.preB.destroy(); S.preB = null; vrSetup(S.lvl); }, new BtnStyle { fs = 34 });
                }
            });
            S.preB.show(true); if (S.net == null && !S.paused && S.st != "done") { vrPause(true); vrPauseBoard(false); S.menuPaused = true; }
        }

        /* ---------------------------------------------------------------- SÉTA A KIKÖTŐBEN: a mólóra bökve / az ívvel odaugorva sétálhatsz */
        public static void hbWalk(bool on)
        {
            bool was = HB.walk; wzShow(!on); HB.walk = on; if (on && !was) { try { msStart(W.root, 2.5); } catch (Exception) { } }   /* kikötő-jelentés: a kisütés a séta indulásakor (nem a rejtett kikötőn) */
            /* 2026-11-15 (tulajdonos: „egy hatalmas tábla fogad, amit nem lehet bezárni … ott a tenyér menü”): sétáláskor nincs tábla – VR-ben a tenyérmenü, 2D-ben a lenti sáv gombjai */
            if (on) { HB.pos = HB.pos ?? new VrPt { x = 0, z = 0 }; if (HB.B != null) HB.B.show(false); }
        }

        /* teleport-felület: w × d téglalap; y: a felület magassága (alap: a palló, .67); pad: ennyivel nagyobb a célozható terület (könnyebb eltalálni), de a lépés a téglalapon belül marad */
        public static THREE.Mesh hbTpSurf(THREE.Object3D env, double x, double z, double w, double d, double? y = null, double pad = 0)
        {
            var t = new THREE.Mesh(new THREE.BoxGeometry(w + 2 * pad, .08, d + 2 * pad), new THREE.MeshBasicMaterial(new THREE.MatParams { visible = false })); t.position.set(x, y == null ? .67 : y.Value, z); env.add(t); W.disposables.push(t.geometry, t.material);
            (HB.tps ?? (HB.tps = new List<HbTp>())).push(new HbTp { x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y = y == null ? .67 : y.Value });   /* 2026-11-15 este: a folyamatos sétához (05s) */
            if (t.userData == null) t.userData = new JsObj();
            t.userData["tp"] = (Func<bool>)(() => HB.walk);
            t.userData["xr"] = new XrHandler { click = (h, s, key) => { if (!HB.walk || h == null || h.point == null) return; var p = W.root.worldToLocal(h.point.clone()); locJump(clamp(p.x, x - w / 2 + .3, x + w / 2 - .3), clamp(p.z, z - d / 2 + .3, z + d / 2 - .3)); try { beep(); } catch (Exception) { } } };
            try { T.xr.extra.add(t); W.objs.push(t); } catch (Exception) { }
            return t;
        }

        public static void hbDrawWalk(Board B, Canvas2D g)
        {
            uiFrame(B, g, "⚓ SÉTA A KIKÖTŐBEN", "a hajók valódi méretben ringanak a mólónál");
            uiCard(g, 40, 160, 1420, 420); g.fillStyle = "#fff"; g.font = $"700 30px {UIF}"; uiWrap(g, "Sétálj a mólón: bökj rá a pallóra (VR-ben: ökölbe zárt kéz + hüvelykujj, az ív végén koppints), és odalépsz. Egy kikötött hajóra bökve előtted megforog – ott ki is választhatod.", 70, 230, 1360, 44, 6);
            B.btn(40, 470, 1420, 100, "✕ Bezárás – sétálok tovább", () => { if (HB.B != null) HB.B.show(false); }, new BtnStyle { fs = 34 });
            B.btn(40, 620, 700, 140, "⛵ Vissza a főmenübe", () => wzGo(1), new BtnStyle { gold = true, fs = 40 }); B.btn(760, 620, 700, 140, "↺ Vissza a móló elejére", () => { HB.pos = new VrPt { x = 0, z = 0 }; }, new BtnStyle { fs = 34 });
            B.btn(40, 790, 1420, 110, "‹ " + BACK_T(), () => { uiCloseAll(); W.close(); }, new BtnStyle { fs = 32 });
        }

        /* ---------------------------------------------------------------- FIÓK: regisztráció / belépés e-maillel (a táblán billentyűzettel is) */
        public static readonly AkState AK = new AkState { mode = "reg", f = 0, v = new List<string> { "", "", "", "" }, shift = false };
        public static readonly List<string> AK_ROWS = new List<string> { "1234567890", "QWERTZUIOP", "ASDFGHJKLÉ", "YXCVBNMÁŐŰ", "@._-ÖÜÓÚÍ+" };

        public static void wzDrawAcct(Board B, Canvas2D g)
        {
            acctInit(); var f = ACCT.fiok;
            wzFrame(B, g, 0, f != null ? "FIÓK" : "REGISZTRÁCIÓ E-MAILLEL", f != null ? acctStatus().t : "A játék így mindig elmenti a neved, a beállításaidat és az eredményeidet – bármelyik eszközön folytathatod");
            if (f != null)
            {
                wzPanel(g, 44, 250, 1402, 260, true); g.fillStyle = "#fff"; g.font = $"900 40px {UIF}"; g.fillText(or_(f.str("nev"), ""), 80, 320); g.fillStyle = "rgba(225,235,248,.88)"; g.font = $"600 24px {UIF}"; g.fillText(f.str("email"), 80, 362);
                g.fillStyle = f.truthy("helyi") ? "#ffd166" : f.truthy("ellenorzott") ? "#7CFC9A" : "#ffd166"; g.font = $"700 22px {UIF}"; uiWrap(g, f.truthy("helyi") ? "Csak ezen az eszközön (nincs elérhető szerver) – a saját tárhelyen futó oldalon a szerverre is ment." : f.truthy("ellenorzott") ? "✓ E-mail megerősítve · az eredményeid a fiókodba mentődnek" : "Írd be az e-mailben kapott 6 jegyű kódot a megerősítéshez:", 80, 410, 1300, 30, 3);
                if (!f.truthy("ellenorzott") && !f.truthy("helyi")) { AK.mode = "code"; wzField(B, g, 80, 460, 400, "Kód", AK.v[3], AK.f == 3, () => { AK.f = 3; B.dirty = 1; }); B.btn(500, 452, 300, 66, "✓ Megerősítés", () => acctVerify(AK.v[3]), new BtnStyle { green = true }); wzKbd(B, g, 540); }
                if (Js.truthy(ACCT.msg) || Js.truthy(ACCT.err)) { g.fillStyle = Js.truthy(ACCT.err) ? "#ff8a7a" : "#7CFC9A"; g.font = $"700 20px {UIF}"; uiFit(g, or_(ACCT.err, ACCT.msg), 1380, 20, 700); g.fillText(or_(ACCT.err, ACCT.msg), 60, 840); }
                B.btn(44, 866, 680, 96, "‹ Vissza a menübe", () => wzGo(1), new BtnStyle { gold = true, fs = 34 }); B.btn(744, 866, 702, 96, "⎋ Kilépés a fiókból", () => acctLogout(), new BtnStyle { fs = 30 }); return;
            }
            bool reg = AK.mode != "login";
            B.btn(44, 244, 340, 64, "Új fiók", () => { AK.mode = "reg"; AK.f = 0; B.dirty = 1; }, new BtnStyle { green = reg }); B.btn(396, 244, 340, 64, "Már van fiókom", () => { AK.mode = "login"; AK.f = 0; B.dirty = 1; }, new BtnStyle { green = !reg });
            wzField(B, g, 44, 330, 700, "E-mail cím", AK.v[0], AK.f == 0, () => { AK.f = 0; B.dirty = 1; });
            if (reg) wzField(B, g, 764, 330, 330, "Név (a vitorlán)", AK.v[1], AK.f == 1, () => { AK.f = 1; B.dirty = 1; });
            wzField(B, g, reg ? 1114 : 764, 330, reg ? 332 : 682, "Jelszó (min. 6)", "•".repeat(AK.v[2].Length), AK.f == 2, () => { AK.f = 2; B.dirty = 1; });
            wzKbd(B, g, 430);
            if (Js.truthy(ACCT.msg) || Js.truthy(ACCT.err) || ACCT.busy) { g.fillStyle = Js.truthy(ACCT.err) ? "#ff8a7a" : "#7CFC9A"; g.font = $"700 20px {UIF}"; string t = ACCT.busy ? "Küldés…" : or_(ACCT.err, ACCT.msg); uiFit(g, t, 1380, 20, 700); g.fillText(t, 60, 850); }
            B.btn(44, 866, 520, 96, "‹ Vissza", () => wzGo(1), new BtnStyle { fs = 34 });
            B.btn(584, 866, 862, 96, reg ? "✉ Regisztrálok" : "→ Belépés", () =>
            {
                string em = AK.v[0].trim().toLowerCase(), pw = AK.v[2];
                if (!new RegExp(@"^[^@\s]+@[^@\s]+\.[^@\s]+$").test(em)) { ACCT.err = "Adj meg egy érvényes e-mail címet."; B.dirty = 1; return; }
                if (pw.Length < 6) { ACCT.err = "A jelszó legalább 6 karakter legyen."; B.dirty = 1; return; }
                if (reg) acctRegister(em, or_(or_(AK.v[1].trim(), vrProfile().name), em.split("@")[0]), pw); else acctLogin(em, pw);
            }, new BtnStyle { gold = true, fs = 38 });
        }

        public static void wzField(Board B, Canvas2D g, double x, double y, double w, string label, string val, bool on, Action fn)
        {
            g.fillStyle = "rgba(225,235,248,.8)"; g.font = $"700 18px {UIF}"; g.fillText(label, x + 4, y - 8 + 0); B.btn(x, y, w, 76, "", fn, new BtnStyle { green = on, r = 14 });
            g.fillStyle = "#fff"; g.font = $"700 28px {UIF}"; g.textAlign = "left"; string t = val + (on && (JsMath.floor(B.t * 2) % 2 == 0) ? "|" : ""); uiFit(g, or_(t, " "), w - 30, 28, 700); g.fillText(t, x + 18, y + 48);
        }

        public static void wzKbd(Board B, Canvas2D g, double y0)
        {
            double kw = 122, kh = 66;
            AK_ROWS.forEach((row, ri) =>
            {
                new List<char>(row.ToCharArray()).forEach((chc, ci) =>
                {
                    string ch = chc.ToString(); double x = 44 + ci * (kw + 8); string c = AK.shift ? ch : ch.toLowerCase();
                    B.btn(x, y0 + ri * (kh + 8), kw, kh, c, () => { AK.v[AK.f] = (AK.v[AK.f] + c).slice(0, 80); B.dirty = 1; }, new BtnStyle { fs = 30, r = 12 });
                });
            });
            double x2 = 44 + 10 * (kw + 8); B.btn(x2, y0, 1446 - x2, kh, "⌫", () => { AK.v[AK.f] = AK.v[AK.f].slice(0, -1); B.dirty = 1; }, new BtnStyle { fs = 32, r = 12 }); B.btn(x2, y0 + (kh + 8), 1446 - x2, kh, AK.shift ? "abc" : "ABC", () => { AK.shift = !AK.shift; B.dirty = 1; }, new BtnStyle { fs = 26, r = 12 });
            B.btn(x2, y0 + 2 * (kh + 8), 1446 - x2, kh, "szóköz", () => { AK.v[AK.f] += " "; B.dirty = 1; }, new BtnStyle { fs = 22, r = 12 }); B.btn(x2, y0 + 3 * (kh + 8), 1446 - x2, kh, "tovább", () => { AK.f = (AK.f + 1) % (AK.mode == "login" ? 3 : 3); if (AK.mode == "login" && AK.f == 1) AK.f = 2; B.dirty = 1; }, new BtnStyle { fs = 22, r = 12 });
        }

        static void Load_05n()
        {
            /* 2D: a fizikai billentyűzet is ír a mezőkbe, amíg a fiók-oldal nyitva van */
            try
            {
                document.addEventListener("keydown", (e) =>   // BR2-TODO (2D felület)
                {
                    if (W.kind != "harbor" || HB.B == null || HB.page != "acct" || T.inVR) return;
                    string key = e.str("key") ?? "";
                    if (key == "Backspace") { AK.v[AK.f] = AK.v[AK.f].slice(0, -1); }
                    else if (key == "Tab" || key == "Enter") { AK.f = (AK.f + 1) % 3; if (AK.mode == "login" && AK.f == 1) AK.f = 2; }
                    else if (key.Length == 1) { AK.v[AK.f] = (AK.v[AK.f] + key).slice(0, 80); }
                    else return;
                    try { e.Get<Action>("preventDefault")?.Invoke(); } catch (Exception) { }
                    HB.B.dirty = 1;
                });
            }
            catch (Exception) { }
        }

        // ------------------------------------------------------------------ e fájl saját típusai
        /// HB.wz – a menü beállításai.
        /// A tárolás a HB.wz JsObj-ban történik (közös objektum, mint a JS-ben); ez csak típusos nézet.
        public sealed class WzState : JsObj
        {
            public readonly JsObj o;
            public WzState() { o = new JsObj(); }
            public WzState(JsObj o) { this.o = o ?? new JsObj(); }
            public string mode { get => o.str("mode"); set => o["mode"] = value; }
            public string cls { get => o.str("cls"); set => o["cls"] = value; }
            public string steer { get => o.str("steer"); set => o["steer"] = value; }
            public string tod { get => o.str("tod"); set => o["tod"] = value; }
            public string fleet { get => o.str("fleet"); set => o["fleet"] = value; }
            public string kind { get => o.str("kind"); set => o["kind"] = value; }
            public string tab { get => o.str("tab"); set => o["tab"] = value; }
            public int lvl { get => (int)o.num("lvl", 0); set => o["lvl"] = (double)value; }
            public int n { get => (int)o.num("n", 0); set => o["n"] = (double)value; }
        }
        /// HB.wz típusos nézete (null, ha nincs).
        static WzState wzZ() => HB.wz;
        /// HB.wzM – a talapzaton forgó modell.
        public sealed class WzModelRec : JsObj { public string id; public THREE.Object3D g, boat; public double sp; }
        /// AK – a tábla-billentyűzet állapota.
        public sealed class AkState : JsObj { public string mode; public int f; public List<string> v; public bool shift; }
        /// HB.tps eleme – teleport-felület.
        public sealed class HbTp : JsObj { public double x0, x1, z0, z1, y; }
    }
}
