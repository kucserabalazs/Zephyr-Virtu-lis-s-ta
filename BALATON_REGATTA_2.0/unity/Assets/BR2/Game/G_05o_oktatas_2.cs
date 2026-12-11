// FILE: Assets/BR2/Game/G_05o_oktatas_2.cs
// BALATON REGATTA 2.0 – 05o-oktatas.js (2/2): tantermek, tábla, szék, leckekönyv, tanár és tanulók, hang.
using System;
using System.Collections.Generic;
using UnityEngine.Scripting;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== TANTERMEK (2026-11-15, a tulajdonos kérése a kikötő-jelentés után):
           minden oktatóházban tábla, tanár, SZÉK és LECKEKÖNYV: a székre bökve leülsz a táblával szemben (a táblára és a tanárra tökéletes rálátással),
           lenézve előtted egy bőrkötéses könyv: benne a leckék listája – egy leckére bökve azt tanítja a tanár, a „Teljes anyag” sorban végigmegy mindegyiken.
           A tanár emberi hangon beszél (előre felvett magyar hang, „hang/lecke/<ház>/<lecke>.mp3”), a szája mozog; mellette 1–2 tanuló a családból,
           ugyanolyan részletesen kidolgozva (kevesebb szereplő, de jó minőségben). A tábla és a könyv vászna közös – mindig csak abban a házban él, ahol vagy. */
        public static readonly SchState SCH = new SchState();
        /* HB.seat a JS-ben a terem (Room), amelyben ülsz; a HbState-ben bool – a terem a HB.extra["seat"]-ben él, a bool jelző szinkronban marad */
        static Room hbSeatR { get { return HB.extra.Get<Room>("seat"); } set { HB.extra["seat"] = value; HB.seat = value != null; } }
        static Lesson lxL(LxLesson x) { return x == null ? null : new Lesson { d = x.d, s = x.s, say = x.say, t = x.t }; }
        public static readonly Dictionary<string, Room> ROOMS = new Dictionary<string, Room>();
        public static readonly RoomBufs RB = new RoomBufs();
        public static readonly Dictionary<string, string> SEC_C = new Dictionary<string, string> { { "Üdvözlés", "#e9c46a" }, { "A verseny szabályai", "#7cc6ff" }, { "Mentés", "#ff9a5a" }, { "Elsősegély", "#ff6b6b" }, { "Búcsú", "#7CFC9A" } };
        public static readonly Dictionary<string, string> TEACH_N = new Dictionary<string, string> { { "nagypapa", "a nagypapa" }, { "nagymama", "a nagymama" }, { "apa", "az apa" }, { "anya", "az anya" }, { "matroz1", "Szalai Ferenc vízimentő" }, { "matroz2", "Kovács Réka meteorológus" }, { "matroz4", "Bodnár József kötélmester" }, { "orseg", "Varga Tamás toronyőr" } };
        /* belépéskor a tanár köszönt, elmondja, mit tanít, és hellyel kínál (felvett hang: hang/lecke/<ház>/koszon.mp3) */
        public static readonly Dictionary<string, string> GREET = new Dictionary<string, string> {   /* 2026-11-15 este (tulajdonos): felnőtt hangnem – közérthető, de nem gyereknek szól */
            { "isk", "Üdvözöllek a vitorlásiskolában! Én vagyok a nagypapa, harminc éve vitorlázom a Balatonon. Itt a versenyszabályokat és a mentés alapjait tanítom. Foglalj helyet a székben, onnan jól látod a táblát." },
            { "els", "Üdvözöllek! Én vagyok a nagymama. Itt az elsősegélyt tanítom: mit tegyél, ha valaki bajba kerül a vízen vagy a parton. Foglalj helyet, és kezdjük." },
            { "ter", "Szia, örülök, hogy benéztél! Ez a Természetvédelmi ház: itt a Balaton halairól, madarairól és a nádasról mesélek. Foglalj helyet a széken, onnan jól látod a táblát!" },
            { "vih", "Üdvözöllek a Viharjelző toronyban! Kovács Réka vagyok, meteorológus. Itt megtanulod, mit jelent a sárga villogó, melyik felhő milyen veszélyt hoz, és mekkora szél az, ami már életveszélyes. Foglalj helyet!" },
            { "cso", "Üdvözöllek a Csomózóházban! Bodnár József vagyok, kötélmester – mindenki csak Jóskának hív. Itt a legfontosabb hajós csomókat kötjük meg, lépésről lépésre. Foglalj helyet!" },
            { "mel", "Üdvözöllek! Szalai Ferenc vagyok, vízimentő. Ez a Mentőmellény-pont: itt a mentőmellényről és a mentésről beszélek. Foglalj helyet, kezdjük!" },
            { "vil", "Jó estét! Varga Tamás vagyok, a világítótorony őre. Itt az éjszakai hajózás fényeit és jeleit tanítom. Foglalj helyet!" },
            { "izek", "Isten hozott a Magyar Ízek Házában! Itt a leghíresebb magyar ételeket, borokat és hungarikumokat mutatom be. Ülj le nyugodtan a székre, mindjárt kezdjük!" } };

        static void Load_05o_2() { /* ebben a darabban nincs fájlszintű végrehajtható utasítás */ }

        public static void roomOut() { if (hbSeatR != null) hbSeatR = null; if (SCH.R != null) roomExit(SCH.R); }
        public static List<Lesson> roomLessons(string id)
        {
            if (id == "isk") return LESSONS.filter((q) => q.s != "Elsősegély");
            if (id == "els") return new List<Lesson> { lxL(LX_ELS[0]) }.concat(LESSONS.filter((q) => q.s == "Elsősegély"), new List<Lesson> { lxL(LX_ELS[1]) });
            var lx = LX.get(id); return lx != null ? lx.map((q) => lxL(q)) : new List<Lesson>();
        }
        public static readonly Func<Room, int, double> roomDur = (R, i) => Js.truthy(R.adur) && R.adurI == i ? R.adur + 1.4 : JsMath.max(10, ((i >= 0 && i < R.lessons.Count ? R.lessons[i] : null) ?? R.lessons[0]).say.Length / 13.5 + 3);
        public static THREE.Texture roomStaticTex(House h)
        {
            return canvasTex(900, 500, (g, w, hh) => {
                var bg = g.createLinearGradient(0, 0, 0, hh); bg.addColorStop(0, "#21443c"); bg.addColorStop(1, "#16302a"); g.fillStyle = bg; g.fillRect(0, 0, w, hh);
                g.fillStyle = h.col; uiRR(g, 30, 30, w - 60, 90, 45); g.fill(); g.fillStyle = "#fff"; g.font = $"900 52px {UIF}"; g.textAlign = "center"; g.fillText(h.name, w / 2.0, 94);
                g.fillStyle = "rgba(255,255,255,.88)"; g.font = $"700 36px {UIF}"; g.fillText("Ülj le a székre,", w / 2.0, 230); g.fillText("és a könyvből válassz leckét!", w / 2.0, 280); g.fillStyle = "#ffd166"; g.font = $"800 32px {UIF}"; g.fillText("🪑  📖", w / 2.0, 360); g.fillStyle = "rgba(255,255,255,.5)"; g.font = $"600 26px {UIF}"; g.fillText(h.sub, w / 2.0, 440);
            }, null);
        }
        public static void roomsBuild(THREE.Object3D env)
        {
            try { vManifest(); } catch (Exception) { }
            RB.cv = document.createElement("canvas"); RB.cv.width = 1800; RB.cv.height = 1000; RB.g = RB.cv.getContext("2d"); RB.tex = new THREE.CanvasTexture(RB.cv); RB.tex.colorSpace = THREE.SRGBColorSpace; RB.tex.minFilter = THREE.LinearMipmapLinearFilter; W.disposables.push(RB.tex);
            RB.bcv = document.createElement("canvas"); RB.bcv.width = 1600; RB.bcv.height = 1000; RB.bg = RB.bcv.getContext("2d"); RB.btex = new THREE.CanvasTexture(RB.bcv); RB.btex.colorSpace = THREE.SRGBColorSpace; RB.btex.minFilter = THREE.LinearMipmapLinearFilter;
            try { /* BR2-TODO: renderer.capabilities.getMaxAnisotropy() nincs a rétegben – a Quest-en 16 volt */ RB.btex.anisotropy = 16; } catch (Exception) { }
            W.disposables.push(RB.btex);
            var wood = std(new THREE.MatParams { color = "#6b4a2a", roughness = .7 }); var leather = std(new THREE.MatParams { color = "#5a1f16", roughness = .55 }); var pageEdge = std(new THREE.MatParams { color = "#efe6cc", roughness = .9 });
            HOUSES.forEach((h) => {
                if (h.board == null) return;
                var R = ROOMS[h.id] = new Room { h = h, lessons = roomLessons(h.id), i = 0, t = 0, playing = false, mode = "all", page = 0, done = new Dictionary<int, bool>(), tch = null, studs = new List<Fig>(), near = false };
                THREE.Object3D G0 = h.G ?? env; var b = h.board; double bw = b.w, bh = bw * 1000 / 1800, F = h.F;
                /* tábla fakerettel és krétatartóval */
                var bg = new THREE.Group(); bg.position.set(b.x, b.y, b.z); bg.rotation.y = b.ry; G0.add(bg); R.statT = roomStaticTex(h); R.board = mesh(new THREE.PlaneGeometry(bw, bh), basic(new THREE.MatParams { map = R.statT }), bg); R.board.position.z = .02; R.board.userData["noMerge"] = true;
                foreach (var q in new List<double[]> { new[] { 0, bh / 2 + .05, bw + .2, .1 }, new[] { 0, -bh / 2 - .05, bw + .2, .1 }, new[] { -bw / 2 - .05, 0, .1, bh + .2 }, new[] { bw / 2 + .05, 0, .1, bh + .2 } }) { double x = q[0], y = q[1], w = q[2], hh = q[3]; mesh(new THREE.BoxGeometry(w, hh, .08).translate(x, y, .01), wood, bg); }
                mesh(new THREE.BoxGeometry(bw, .05, .14).translate(0, -bh / 2 - .12, .05), wood, bg);
                /* a szék (a táblára néz) – rábökve leülsz */
                var s = h.seat; double yaw = JsMath.atan2(b.x - s.x, b.z - s.z); R.yaw = yaw; var cg = new THREE.Group(); cg.position.set(s.x, F, s.z); cg.rotation.y = yaw; G0.add(cg); R.chairG = cg;
                mesh(new THREE.BoxGeometry(.46, .05, .44).translate(0, .45, 0), wood, cg);
                foreach (var q in new List<double[]> { new[] { -.2, -.18 }, new[] { .2, -.18 }, new[] { -.2, .18 }, new[] { .2, .18 } }) mesh(new THREE.BoxGeometry(.04, .45, .04).translate(q[0], .22, q[1]), wood, cg);
                foreach (var x in new[] { -.2, .2 }) mesh(new THREE.BoxGeometry(.045, .5, .045).translate(x, .7, -.2), wood, cg);
                for (int k = 0; k < 3; k++) mesh(new THREE.BoxGeometry(.42, .06, .025).translate(0, .62 + k * .14, -.21), wood, cg);
                mesh(new THREE.BoxGeometry(.4, .04, .38).translate(0, .485, 0), std(new THREE.MatParams { color = h.col, roughness = .9 }), cg);   /* párna a ház színében */
                var hit = mesh(new THREE.BoxGeometry(.7, 1.1, .7), basic(new THREE.MatParams { visible = false }), cg); hit.position.y = .55; hit.material.visible = false;
                hit.userData["xr"] = new XrHandler { hover = (on, hh0, key) => { R.chairHov = on; }, click = (hh0, s0, key) => roomSit(R) };
                try { T.xr.extra.add(hit); W.objs.push(hit); } catch (Exception) { }
                /* olvasóállvány a szék előtt, rajta a nyitott, bőrkötéses LECKEKÖNYV */
                var lg = new THREE.Group(); lg.position.set(s.x + JsMath.sin(yaw) * .5, F, s.z + JsMath.cos(yaw) * .5); lg.rotation.y = yaw; G0.add(lg); mesh(new THREE.BoxGeometry(.08, .62, .08).translate(0, .31, .06), wood, lg); mesh(new THREE.BoxGeometry(.5, .04, .36).translate(0, .02, .06), wood, lg);
                var top = new THREE.Group(); top.position.set(0, .66, 0); lg.add(top); top.rotation.x = -.55; mesh(new THREE.BoxGeometry(.82, .03, .52), wood, top); mesh(new THREE.BoxGeometry(.8, .02, .5).translate(0, .025, 0), leather, top); mesh(new THREE.BoxGeometry(.78, .03, .48).translate(0, .045, 0), pageEdge, top);
                var pg = new THREE.PlaneGeometry(.76, .475, 24, 1); pg.rotateX(-JsMath.PI / 2); pg.rotateY(JsMath.PI); var pa = pg.attributes.position;
                for (int i = 0; i < pa.count; i++) { double x = pa.getX(i), u = JsMath.abs(x) / .38; pa.setY(i, .062 + .028 * JsMath.sin(JsMath.min(1, u) * JsMath.PI * .9) - .01 * (u < .05 ? 1 : 0)); }
                pg.computeVertexNormals();
                R.bookStat = canvasTex(800, 500, (g, w, hh) => { g.fillStyle = "#f4ecd6"; g.fillRect(0, 0, w, hh); g.fillStyle = "rgba(90,60,20,.18)"; g.fillRect(w / 2.0 - 14, 0, 28, hh); g.fillStyle = h.col; g.font = $"900 40px {UIF}"; g.textAlign = "center"; g.fillText(h.name, w / 4.0, 120); g.fillStyle = "#3a2a1a"; g.font = $"700 28px {UIF}"; g.fillText("Leckekönyv", w / 4.0, 180); g.fillText("Ülj le a székre!", w * .75, 240); }, null);
                R.book = mesh(pg, basic(new THREE.MatParams { map = R.bookStat }), top); R.book.userData["noMerge"] = true; R.book.userData["xr"] = new XrHandler { click = (hh, s0, key) => bookClick(R, hh) };
                try { T.xr.extra.add(R.book); W.objs.push(R.book); } catch (Exception) { }
                R.bookTop = top;
            });
            SCH.built = true;
        }
        /* ---- szereplők: a tanár és a tanulók (lustán épülnek, ha a ház közelébe érsz; messze menve eltűnnek) ---- */
        public static Fig figMake(string k, bool full = false)
        {
            FAM.Character c; THREE.Object3D root; double s = 1.1;
            if (new RegExp("^matroz|^orseg").test(k))
            {
                var seeds = new Dictionary<string, double> { { "matroz1", 1 }, { "matroz2", 2 }, { "matroz4", 4 }, { "orseg", 5 } };
                var o = new JsObj { ["full"] = true, ["seed"] = or_(seeds.get(k), 1.0) };
                if (k == "matroz1") { o["zvest"] = true; o["top"] = "#1f5fa8"; } if (k == "matroz2") { o["top"] = "#e8e4d8"; } if (k == "matroz4") { o["cap"] = "#1f2a44"; o["top"] = "#7a4ea3"; } if (k == "orseg") { o["beard"] = true; o["cap"] = "#1f2a44"; o["top"] = "#24324a"; }
                var g = makeFamPerson(o); c = g.userData.Get<JsObj>("P").Get<FAM.Character>("fam"); root = g; s = 1;
            }
            else { c = new FAM.Character(k, new JsObj { ["expr"] = "vidam" }); famStd(c.root); c.blob.visible = false; c.root.traverse((m) => { if (m.isMesh) m.castShadow = false; }); root = c.root; }
            root.userData["noMerge"] = true; root.scale.setScalar(s); _ = full;
            try { if (!c._frozen) famFreeze(c, true); } catch (Exception e) { console.warn("figura-sütés", e); }
            return new Fig { c = c, root = root, s = s };
        }
        public static void figDrop(Fig f) { if (f == null || f.root == null) return; if (f.root.parent != null) f.root.parent.remove(f.root); f.root.traverse((m) => { if (m.geometry != null) m.geometry.dispose(); }); }
        public static void roomFigs(Room R, bool on)
        {
            var h = R.h;
            if (on && R.tch == null)
            {
                try { var f = figMake(h.teacher); var t = h.tpos; f.root.position.set(t.x, h.F, t.z); f.root.rotation.y = JsMath.atan2(h.seat.x - t.x, h.seat.z - t.z) * .6 + JsMath.atan2(h.board.x - t.x, h.board.z - t.z) * .4; (h.G ?? HB.env).add(f.root); R.tch = f; f.c.act("integet"); } catch (Exception e) { console.warn("tanár", h.id, e); }
                (h.studs ?? new List<HouseStud>()).forEach((st) => {
                    try
                    {
                        var f = figMake(st.k); f.root.position.set(st.x, h.F, st.z); f.root.rotation.y = JsMath.atan2(h.board.x - st.x, h.board.z - st.z); (h.G ?? HB.env).add(f.root); f.st = st; f.nx = 3 + JsMath.random() * 5;
                        /* pad a tanuló alá (rönkpad) */
                        if (!Js.truthy(st.bench) && h.id != "isk")
                        {
                            var bm = mesh(new THREE.CylinderGeometry(.13, .13, .9, 12).rotateZ(JsMath.PI / 2).scale(1, .55, 1), std(new THREE.MatParams { map = HZ.logT, roughness = .9 }), h.G); bm.position.set(st.x, h.F + .40, st.z); bm.rotation.y = f.root.rotation.y;
                            foreach (var dx in new[] { -.35, .35 }) { var l = mesh(new THREE.CylinderGeometry(.08, .09, .34, 8), std(new THREE.MatParams { map = HZ.logT, roughness = .9 }), h.G); l.position.set(st.x + JsMath.cos(f.root.rotation.y) * dx, h.F + .17, st.z - JsMath.sin(f.root.rotation.y) * dx); }
                            st.bench = 1;
                        }
                        R.studs.push(f);
                    }
                    catch (Exception e) { console.warn("tanuló", h.id, e); }
                });
            }
            if (!on && R.tch != null) { figDrop(R.tch); R.tch = null; R.studs.forEach(figDrop); R.studs = new List<Fig>(); }
        }
        /* ülő póz a család-figurának: a frissítés UTÁN felülírjuk a csípőt, a térdet és a test magasságát */
        public static void figSit(Fig f, double seatY)
        {
            var c = f.c; if (c.legs == null) return; c.legs.forEach((L) => { L.hip.rotation.x = -1.5; L.knee.rotation.x = 1.5; L.foot.rotation.x = 0; });
            /* a fenék a pad tetején: a csípőcsukló a pad fölött a comb vastagságával (a combcsont tengelye) – így nem süllyed bele a deszkába */
            if (f.thR == null)
            {
                try
                {
                    var bb = new THREE.Box3(); var L = c.legs[0]; double r = 0;
                    L.hip.children.forEach((ch) => { if (ch.isMesh && ch != L.knee) { ch.geometry.computeBoundingBox(); bb.copy(ch.geometry.boundingBox); r = JsMath.max(r, (bb.max.x - bb.min.x) / 2, (bb.max.z - bb.min.z) / 2); } });
                    f.thR = or_(r, .07); f.hipOff = L.hip.position.y;
                }
                catch (Exception) { f.thR = .07; f.hipOff = 0; }
            }
            c.mover.position.y = seatY / f.s - c.pelvis.position.y - or_(f.hipOff, 0.0) + f.thR.Value * 1.02;
        }
        /* ---- a tábla rajza a közös vásznon ---- */
        public static void roomDraw(Room R)
        {
            var g = RB.g; var L = (R.i >= 0 && R.i < R.lessons.Count ? R.lessons[R.i] : null) ?? (R.lessons.Count > 0 ? R.lessons[0] : null); const double W2 = 1800, H2 = 1000; if (L == null) return;
            var bg = g.createLinearGradient(0, 0, 0, H2); bg.addColorStop(0, "#21443c"); bg.addColorStop(1, "#16302a"); g.fillStyle = bg; g.fillRect(0, 0, W2, H2);
            g.fillStyle = "rgba(255,255,255,.035)"; for (int i = 0; i < 40; i++) g.fillRect((i * 337) % W2, (i * 191) % H2, 120, 2);
            var secC = or_(SEC_C.get(L.s), R.h.col); g.fillStyle = secC; uiRR(g, 40, 30, 640, 70, 35); g.fill(); g.fillStyle = "#14161b"; g.font = $"900 38px {UIF}"; g.fillText(L.s.toUpperCase(), 70, 79); g.fillStyle = "rgba(255,255,255,.8)"; g.font = $"700 34px {UIF}"; g.textAlign = "right"; g.fillText($"{R.i + 1} / {R.lessons.Count}", W2 - 50, 78); g.textAlign = "left";
            g.save(); g.translate(40, 140); g.save(); uiRR(g, 0, 0, 1020, 646, 26); g.clip(); g.scale(1020.0 / 300, 646.0 / 190); try { L.d(g, R.t); } catch (Exception e) { console.warn("ábra", e); } g.restore(); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,.85)"; uiRR(g, 0, 0, 1020, 646, 26); g.stroke(); g.restore();
            g.fillStyle = "#fff8e0"; g.font = $"900 46px {UIF}"; double nt = or_((double)uiWrap(g, L.t, 1090, 186, 680, 54, 3), 1.0); /* 2026-11-15 este: hosszabb tananyagnál kisebb betű, hogy a teljes szöveg kiférjen a táblára */
            double ty0 = 186 + nt * 54 + 34; int tlen = L.say.Length; double tfs = tlen > 640 ? 25 : tlen > 520 ? 27 : tlen > 420 ? 29 : 31, tlh = JsMath.round(tfs * 1.32); g.fillStyle = "rgba(255,255,255,.9)"; g.font = $"600 {Js.str(tfs)}px {UIF}"; uiWrap(g, L.say, 1090, ty0, 680, tlh, (int)JsMath.floor((888 - ty0) / tlh));
            R.lessons.forEach((q, i) => { double x = 60 + i * (1700.0 / R.lessons.Count); bool on = i == R.i; g.fillStyle = on ? "#ffd166" : i < R.i ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.22)"; g.beginPath(); g.arc(x, 940, on ? 15 : 9, 0, TAU); g.fill(); });
            g.fillStyle = "rgba(255,209,102,.8)"; g.fillRect(40, 900, 1020 * cl01(R.t / roomDur(R, R.i)), 8);
            if (!R.playing) { g.fillStyle = "rgba(0,0,0,.45)"; uiRR(g, 760, 360, 300, 110, 20); g.fill(); g.fillStyle = "#ffd166"; g.font = $"900 44px {UIF}"; g.textAlign = "center"; g.fillText(R.t > 0 ? "⏸ szünet" : "▶ indítsd!", 910, 432); g.textAlign = "left"; }
            RB.tex.needsUpdate = true;
        }
        /* ---- a LECKEKÖNYV (két oldal: balra 7, jobbra 4 lecke, alatta a gombok) ---- */
        public const int BOOK_L = 7, BOOK_R = 4, BOOK_N = BOOK_L + BOOK_R;
        public static void bookDraw(Room R)
        {
            var g = RB.bg; const double w = 1600, hh = 1000; var h = R.h; var hits = R.hits = new List<BookHit>(); g.clearRect(0, 0, w, hh);
            void pgG(double x0) { var gr = g.createLinearGradient(x0, 0, x0 + 800, 0); if (x0 == 0) { gr.addColorStop(0, "#efe4c6"); gr.addColorStop(.9, "#f6eedb"); gr.addColorStop(1, "#d9c9a2"); } else { gr.addColorStop(0, "#d9c9a2"); gr.addColorStop(.1, "#f6eedb"); gr.addColorStop(1, "#efe4c6"); } g.fillStyle = gr; g.fillRect(x0, 0, 800, hh); }
            pgG(0); pgG(800);
            g.fillStyle = "rgba(120,90,40,.07)"; for (int k = 0; k < 200; k++) g.fillRect((k * 397) % w, (k * 211) % hh, 2, 2);
            g.fillStyle = h.col; uiRR(g, 50, 36, 700, 92, 20); g.fill(); g.fillStyle = "#fff"; g.font = $"900 46px {UIF}"; g.fillText(h.name, 76, 98); g.fillStyle = "#4a3520"; g.font = $"700 30px {UIF}"; g.fillText("Tanít: " + or_(TEACH_N.get(h.teacher), ""), 60, 168);
            int p0 = R.page * BOOK_N;
            void row(int i, double x, double y)
            {
                var L = i >= 0 && i < R.lessons.Count ? R.lessons[i] : null; if (L == null) return; bool on = i == R.i && (R.playing || R.t > 0), hv = R.bhov == "L" + i;
                if (on || hv) { g.fillStyle = on ? "rgba(255,209,102,.6)" : "rgba(0,0,0,.06)"; uiRR(g, x - 10, y - 46, 720, 84, 16); g.fill(); }
                g.fillStyle = or_(SEC_C.get(L.s), h.col); g.beginPath(); g.arc(x + 26, y - 4, 26, 0, TAU); g.fill(); g.fillStyle = "#14161b"; g.font = $"900 28px {UIF}"; g.textAlign = "center"; g.fillText(Js.str(i + 1), x + 26, y + 6); g.textAlign = "left";
                g.fillStyle = "#1e1a14"; g.font = $"800 32px {UIF}"; var t = L.t; while (g.measureText(t).width > 600 && t.Length > 4) t = t.slice(0, -2); if (t != L.t) t += "…"; g.fillText(t, x + 66, y - 2); g.fillStyle = "#7a6440"; g.font = $"600 22px {UIF}"; g.fillText(L.s + (R.done.get(i) ? "  ✔" : ""), x + 66, y + 28);
                hits.push(new BookHit { x = x - 10, y = y - 46, w = 720, h = 84, id = "L" + i, fn = () => { R.mode = "one"; roomGo(R, i, true); } });
            }
            for (int k = 0; k < BOOK_L; k++) row(p0 + k, 60, 262 + k * 104); for (int k = 0; k < BOOK_R; k++) row(p0 + BOOK_L + k, 860, 92 + k * 104);
            void btn(double x, double y, double bw, double bh, string lab, Action fn, bool gold, string id)
            {
                bool hv = R.bhov == id; g.fillStyle = gold ? (hv ? "#ffe9a8" : "#ffd166") : (hv ? "#2f6db0" : "#1d5a8e"); uiRR(g, x, y, bw, bh, 18); g.fill(); g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 3; g.stroke(); g.fillStyle = gold ? "#14161b" : "#fff"; g.font = $"900 {(bh > 90 ? 40 : 30)}px {UIF}"; g.textAlign = "center"; g.fillText(lab, x + bw / 2, y + bh / 2 + 11); g.textAlign = "left"; hits.push(new BookHit { x = x, y = y, w = bw, h = bh, id = id, fn = fn });
            }
            btn(860, 520, 690, 110, "▶  TELJES ANYAG – sorban", () => { R.mode = "all"; roomGo(R, 0, true); }, true, "all");
            btn(860, 648, 336, 92, R.playing ? "⏸ Szünet" : "▶ Folytatás", () => roomPause(R), false, "pp"); btn(1214, 648, 336, 92, SCH.voice ? "🔊 Hang" : "🔇 Néma", () => { SCH.voice = !SCH.voice; if (!SCH.voice) roomHush(); bookDraw(R); }, false, "vo");
            int np = (int)JsMath.ceil((double)R.lessons.Count / BOOK_N); btn(860, 758, 220, 86, "◀ lap", () => { R.page = JsMath.max(0, R.page - 1); bookFlip(R, -1); }, false, "pv"); g.fillStyle = "#4a3520"; g.font = $"800 30px {UIF}"; g.textAlign = "center"; g.fillText($"{R.page + 1} / {np}", 1205, 812); g.textAlign = "left"; btn(1330, 758, 220, 86, "lap ▶", () => { R.page = JsMath.min(np - 1, R.page + 1); bookFlip(R, 1); }, false, "nx");
            btn(860, 862, 690, 92, "🧍 Felállok", () => roomStand(), false, "up");
            RB.btex.needsUpdate = true;
        }
        public static void bookClick(Room R, THREE.Intersection hh)
        {
            if (SCH.R != R) { roomSit(R); return; }
            if (hh != null && hh.uv == null && hh.point != null) { var lp = R.book.worldToLocal(hh.point.clone()); hh = new THREE.Intersection { uv = new THREE.Vector2(clamp(.5 - lp.x / .76, 0, 1), clamp(.5 - lp.z / .475, 0, 1)) }; }
            if (hh == null || hh.uv == null) return; double x = hh.uv.x * 1600, y = (1 - hh.uv.y) * 1000;
            var b = (R.hits ?? new List<BookHit>()).find((q) => q.fn != null && x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
            if (b != null) { try { uiSnd("press"); hapt(.3, 30); } catch (Exception) { } b.fn(); bookDraw(R); }
        }
        /* lapozás: egy lap átfordul a gerinc körül */
        public static void bookFlip(Room R, int dir)
        {
            bookDraw(R);
            try
            {
                var top = R.bookTop; if (RB.flipM == null) { RB.flipM = std(new THREE.MatParams { color = "#f3ead2", roughness = .9, side = THREE.DoubleSide }); }
                var pg = new THREE.PlaneGeometry(.38, .47); pg.rotateX(-JsMath.PI / 2); pg.translate(-.19, 0, 0); var m = new THREE.Mesh(pg, RB.flipM); m.position.y = .075; top.add(m); m.rotation.z = dir > 0 ? 0 : -JsMath.PI; R.flip = new BookFlipState { m = m, t = 0, dir = dir };
                try { uiSnd("hover"); } catch (Exception) { }
            }
            catch (Exception) { }
        }
        /* ---- hang: előre felvett természetes beszéd; ha nincs, a böngésző magyar géphangja ----
           2026-11-15 este – HANGJEGYZÉK: a felvett hang CSAK akkor szól, ha pontosan ahhoz a szöveghez készült. A „hang/lecke/hangok.json” házanként
           a szöveg ujjlenyomatát (FNV-1a, 36-os számrendszer) köti a hangfájlhoz: { "vih": { "<ujjlenyomat>": "<fájlnév>" } }. Ha egy lecke szövege változik
           (felnőtt hangnem, új tananyag), a régi felvétel már nem szól bele – a szöveg a táblán olvasható, és a böngésző magyar hangja olvassa fel,
           amíg az új felvétel el nem készül (forras/tools/hangok.py). Így egy lecke beszúrása sem keveri össze a sorszám szerinti fájlokat. */
        public static readonly Dictionary<string, object> VOX = new Dictionary<string, object>();
        public static readonly VManState VMAN = new VManState();
        public static string vHash(string s)
        {
            uint h = 0x811c9dc5; var S = Js.str(s);
            for (int i = 0; i < S.Length; i++) { int cp = char.IsSurrogatePair(S, i) ? char.ConvertToUtf32(S, i) : S[i]; if (cp > 0xffff) i++; h ^= (uint)cp; h = unchecked((uint)JsMath.imul(unchecked((int)h), 16777619)); }
            return ((double)h).toString(36);
        }
        public static JsPromise<JsObj> vManifest()
        {
            if (VMAN.p == null)
            {
                var bv = window.ZEPHYR["ZEPHYR_BV"]; // BR2-TODO: window.ZEPHYR_BV → window.ZEPHYR["ZEPHYR_BV"]
                VMAN.p = fetch("hang/lecke/hangok.json?v=" + (Js.truthy(bv) ? Js.str(bv) : Js.str(Date.now())))
                    .then<object>((r) => (r.ok ? r.json() : JsPromise.resolve<object>(null))).@catch((e) => { })
                    .then<JsObj>((m) => { VMAN.m = (m as JsObj) ?? new JsObj(); return VMAN.m; });
            }
            return VMAN.p;
        }
        public static string vFile(string id, string txt) { var m = VMAN.m != null ? VMAN.m.Get<JsObj>(id) : null; var f = m != null ? m.str(vHash(txt)) : null; return Js.truthy(f) ? $"hang/lecke/{id}/{f}.mp3" : null; }
        public static readonly Func<Lesson, string> vText = (L) => L.t + ". " + L.say;
        public static JsPromise<AudioBuffer> vBuf(string url)
        {
            var a = T.ac(); if (a == null || url == null) return JsPromise.resolve<AudioBuffer>(null); var v = VOX.get(url); if (v is string vs && vs == "x") return JsPromise.resolve<AudioBuffer>(null); if (v is JsPromise<AudioBuffer> vp) return vp; if (v is AudioBuffer vb) return JsPromise.resolve(vb);
            var pr = fetch(url).then<byte[]>((r) => { if (!r.ok) throw new Exception(Js.str(r.status)); return r.arrayBuffer(); })
                .then<AudioBuffer>((ab) => JsPromise.create<AudioBuffer>((res, rej) => { /* BR2-TODO: decodeAudioData (mp3) nincs a rétegben – amíg nincs, a géphang-tartalék szól */ rej(new Exception("decodeAudioData")); }))
                .then<AudioBuffer>((b) => { VOX.set(url, b); return b; }).@catch((e) => { VOX.set(url, "x"); });
            VOX.set(url, pr); return pr;
        }
        /* a böngésző magyar géphangja (ha van): női tanárhoz magasabb, férfihoz mélyebb hangszín */
        public static bool vSynth(string txt, Room R, double durHint)
        {
            try
            {
                var ss = window.speechSynthesis; if (ss == null) return false; var vs = ss.getVoices().filter((q) => new RegExp("^hu", "i").test(q.lang)); if (vs.Count == 0) return false;
                bool fem = R.h.voice == "anna" || R.h.voice == "berta"; var v = vs.find((q) => (fem ? new RegExp("t[üu]nde|female|n[őo]i|anna|noemi|ilona", "i") : new RegExp("szabolcs|male|f[ée]rfi|imre|tam[áa]s", "i")).test(q.name)) ?? vs[0];
                var u = new SpeechSynthesisUtterance(Js.str(txt).replace(new RegExp("[„”]", "g"), "")); u.voice = v; u.lang = v.lang; u.rate = .98; u.pitch = fem ? 1.08 : .85; ss.speak(u); // BR2-TODO: csonk
                if (R.tch != null) R.tch.c.say(durHint); return true;
            }
            catch (Exception) { return false; }
        }
        public static void roomHush() { try { speechSynthesis.cancel(); } catch (Exception) { } if (RB.src != null) { try { RB.src.stop(); } catch (Exception) { } RB.src = null; } }
        public static AudioBufferSourceNode vPlay(Room R, AudioBuffer buf)
        {
            var a = T.ac(); var src = a.createBufferSource(); src.buffer = buf; AudioNode @out = null;
            try { var v = new THREE.Vector3(); (R.tch != null ? R.tch.root : R.board).getWorldPosition(v); v.y += 1.5; var sp = sp3(v, "vox", 4); @out = sp != null ? sp.node : null; } catch (Exception) { }
            src.connect(@out ?? T.outBus); // BR2-TODO: T.outBus("vox") – a rétegben egyetlen közös busz van
            src.start(); RB.src = src; if (R.tch != null) R.tch.c.say(buf.duration); return src;
        }
        public static void roomGreet(Room R)
        {
            roomHush(); var txt = GREET.get(R.h.id); if (!SCH.voice || !Js.truthy(txt)) return; R.greetEnd = W.t + txt.Length / 13.0; if (R.tch != null) { R.tch.c.act("integet"); R.tch.c.say(txt.Length / 13.0); }
            vManifest().then<AudioBuffer>((_) => vBuf(vFile(R.h.id, txt))).then((b) => { if (SCH.R != R || R.playing) return; if (b != null && Js.truthy(b.duration)) { try { vPlay(R, b); R.greetEnd = W.t + b.duration + .3; } catch (Exception) { } } else vSynth(txt, R, txt.Length / 13.0); });
        }
        /* 2026-11-15 (tulajdonos: „a hangok nem szólalnak meg vagy csak megkésve”): a ház közelében előre betöltjük a köszöntést és az első leckét, lejátszáskor a következőt */
        public static void roomPre(Room R)
        {
            if (R.pre) return; R.pre = true;
            try { vManifest().then((_) => { var g = GREET.get(R.h.id); if (Js.truthy(g)) vBuf(vFile(R.h.id, g)); var L = R.lessons != null && R.lessons.Count > 0 ? R.lessons[0] : null; if (L != null) vBuf(vFile(R.h.id, vText(L))); }).@catch((e) => { }); } catch (Exception) { }
        }
        public static void roomSpeak(Room R)
        {
            roomHush(); R.adur = 0; R.wait = 0; if (!SCH.voice) return; var L = R.lessons[R.i]; int i0 = R.i; R.wait = 1;
            try { var N = R.i + 1 < R.lessons.Count ? R.lessons[R.i + 1] : null; if (N != null) vManifest().then<AudioBuffer>((_) => vBuf(vFile(R.h.id, vText(N)))).@catch((e) => { }); } catch (Exception) { }
            Action fallback = () => { R.wait = 0; vSynth(vText(L), R, roomDur(R, R.i) - 2.5); };
            vManifest().then<AudioBuffer>((_) => vBuf(vFile(R.h.id, vText(L)))).then((b) => {
                if (SCH.R != R || R.i != i0 || !R.playing) return; if (b == null || !Js.truthy(b.duration)) { fallback(); return; }
                try { vPlay(R, b); R.adur = b.duration; R.adurI = i0; R.t = 0; R.wait = 0; } catch (Exception) { fallback(); }
            });
        }
        public static void roomGo(Room R, int i, bool start = false)
        {
            R.i = (int)clamp(i, 0, R.lessons.Count - 1); R.t = 0; if (start) R.playing = true; R.page = (int)JsMath.floor((double)R.i / BOOK_N); var c = R.tch != null ? R.tch.c : null;
            if (c != null) c.act(R.i == 0 || R.i == R.lessons.Count - 1 ? "integet" : new[] { "mutat", "rax", "mutat", "bolint" }[R.i % 4]);
            if (R.playing) roomSpeak(R); else roomHush(); roomDraw(R); bookDraw(R); if (SCH.LB != null) SCH.LB.dirty = 1;
        }
        public static void roomPause(Room R) { R.playing = !R.playing; if (!R.playing) roomHush(); else roomSpeak(R); roomDraw(R); bookDraw(R); if (SCH.LB != null) SCH.LB.dirty = 1; }
        /* ---- leülés / felállás ---- */
        public static void roomSit(Room R)
        {
            if (!HB.walk) hbWalk(true); if (SCH.R != R) roomEnter(R); locJump(R.h.seat.x, R.h.seat.z); R.seatPos = new THREE.Vector3(HB.pos.x, 0, HB.pos.z); hbSeatR = R; R.sitAt = W.t; try { faceYaw(R.yaw + JsMath.PI); } catch (Exception) { }
            if (!T.inVR) { try { var lc = T.cam.components.get("look-controls"); if (lc != null && lc.Get<THREE.Object3D>("pitchObject") != null) lc.Get<THREE.Object3D>("pitchObject").rotation.x = -.08; } catch (Exception) { } }
            try { uiSnd("success"); } catch (Exception) { } if (SCH.LB != null) { SCH.LB.destroy(); SCH.LB = null; } roomEnter(R); bookDraw(R); roomBar(); if (!R.playing && !(R.t > 0)) R.autoAt = JsMath.max(W.t + 1.6, or_(R.greetEnd, 0.0));
        }
        public static void roomStand()
        {
            var R = hbSeatR; hbSeatR = null; if (R != null) R.autoAt = 0; if (SCH.BL != null) { SCH.BL.destroy(); SCH.BL = null; }
            if (R != null) { locJump(R.h.seat.x - JsMath.sin(R.yaw) * .9, R.h.seat.z - JsMath.cos(R.yaw) * .9); }
            if (SCH.R != null && !T.inVR) { var B = roomLB(SCH.R); B.show(true); roomDock(B); }
        }
        /* ülve 2D-ben: kis sáv alul (a könyvre lenézés, szünet, felállás) */
        public static void roomBar()
        {
            if (T.inVR) return; if (SCH.BL != null && UIB.list.indexOf(SCH.BL) >= 0) return;
            SCH.BL = uiBoard(new BoardOpts { w = 1500, h = 150, mw = 1.15, dist = 1.05, y = -.5, fps = 3, draw = (B, g) => {
                var R = SCH.R; if (R == null) return; g.fillStyle = "rgba(8,26,48,.9)"; uiRR(g, 0, 0, 1500, 150, 26); g.fill();
                B.btn(16, 22, 470, 106, "📖 Lenézek a könyvre", () => { try { var lc = T.cam.components.get("look-controls"); var po = lc.Get<THREE.Object3D>("pitchObject"); po.rotation.x = po.rotation.x < -.4 ? -.08 : -.72; } catch (Exception) { } }, new BtnStyle { fs = 30 });
                B.btn(500, 22, 340, 106, R.playing ? "⏸ Szünet" : "▶ Indítás", () => { if (!R.playing && R.t == 0 && !R.done.get(R.i)) { R.mode = "all"; roomGo(R, R.i, true); } else roomPause(R); B.dirty = 1; }, new BtnStyle { fs = 30 });
                B.btn(854, 22, 300, 106, "Következő ▶", () => { roomGo(R, R.i + 1, true); B.dirty = 1; }, new BtnStyle { fs = 28, off = R.i >= R.lessons.Count - 1 }); B.btn(1168, 22, 316, 106, "🧍 Felállok", () => roomStand(), new BtnStyle { fs = 30 });
            } });
            SCH.BL.show(true); roomDock(SCH.BL); setTimeout(() => roomDock(SCH.BL), 60);
        }
        /* állva a házban: a vezérlő tábla (felirat + gombok), mint eddig – és a „Leülök” gomb */
        /* állva a házban (csak 2D-ben): keskeny sáv alul – VR-ben semmi nem lebeg előtted, minden a tenyérmenüben */
        public static Board roomLB(Room R)
        {
            if (SCH.LB != null && UIB.list.indexOf(SCH.LB) >= 0) return SCH.LB;
            SCH.LB = uiBoard(new BoardOpts { w = 1500, h = 150, mw = 1.15, dist = 1.05, y = -.5, fps = 3, draw = (B, g) => {
                g.fillStyle = "rgba(8,26,48,.9)"; uiRR(g, 0, 0, 1500, 150, 26); g.fill(); g.strokeStyle = R.h.col; g.lineWidth = 5; uiRR(g, 3, 3, 1494, 144, 24); g.stroke();
                B.btn(16, 22, 420, 106, "🪑 Leülök", () => roomSit(R), new BtnStyle { gold = true, fs = 32 });
                B.btn(450, 22, 400, 106, R.playing ? "⏸ Szünet" : "▶ Teljes anyag", () => { if (R.playing || R.t > 0) roomPause(R); else { R.mode = "all"; roomGo(R, 0, true); } B.dirty = 1; }, new BtnStyle { fs = 30 });
                B.btn(864, 22, 140, 106, SCH.voice ? "🔊" : "🔇", () => { SCH.voice = !SCH.voice; if (!SCH.voice) roomHush(); B.dirty = 1; }, new BtnStyle { fs = 34 });
                if (R.h.id == "isk") B.btn(1018, 22, 230, 106, "🎓 Pálya ▶", () => schoolLeave(true), new BtnStyle { fs = 28 });
                B.btn(R.h.id == "isk" ? 1262 : 1018, 22, R.h.id == "isk" ? 222 : 466, 106, "🚪 Ki", () => schoolLeave(false), new BtnStyle { fs = 30 });
            } });
            return SCH.LB;
        }
        public static void roomDock(Board B)
        {
            if (B != null && B.dom != null && B.dcv != null)
            { // BR2-TODO (2D felület)
                B.dom.style["alignItems"] = "flex-end"; B.dom.style["justifyContent"] = "center"; B.dom.style["background"] = "transparent"; B.dom.style["pointerEvents"] = "none"; B.dcv.style["pointerEvents"] = "auto"; B.dcv.style["maxWidth"] = "min(58vw, 980px)"; B.dcv.style["marginBottom"] = "max(12vh, 92px)";
            }
        }
        public static void schoolLeave(bool toCourse)
        {
            var R = SCH.R; roomHush(); if (R != null) R.playing = false; hbSeatR = null; if (SCH.LB != null) { SCH.LB.destroy(); SCH.LB = null; } if (SCH.BL != null) { SCH.BL.destroy(); SCH.BL = null; }
            if (toCourse) { wzStartTut(); return; } var o = R != null ? R.h.@out : null; if (o != null) locJump(o.x, o.z); else locJump(1.6, 1.2);
            if (o != null) { try { faceYaw(JsMath.atan2(-(o.lx - o.x), -(o.lz - o.z))); } catch (Exception) { } }
        }
        /* belépés a menüből („🎓 Oktatás”): leülsz az iskolában, és a nagypapa sorban elkezdi a teljes anyagot */
        public static void hbSchool() { var R = ROOMS.get("isk"); if (R == null) { wzStartTut(); return; } hbWalk(true); roomSit(R); R.mode = "all"; setTimeout(() => roomGo(R, 0, true), 400); }
        public static void roomEnter(Room R)
        {
            if (SCH.R == R) return; if (SCH.R != null) roomExit(SCH.R); SCH.R = R; R.board.material.map = RB.tex; R.board.material.needsUpdate = true; R.book.material.map = RB.btex; R.book.material.needsUpdate = true; roomFigs(R, true); roomDraw(R); bookDraw(R);
            if (HB.B != null) HB.B.show(false); if (hbSeatR == null && !T.inVR) { var B = roomLB(R); B.show(true); roomDock(B); setTimeout(() => roomDock(B), 60); }
            if (!R.playing && W.t - (R.greetT ?? -99) > 45) { R.greetT = W.t; setTimeout(() => { if (SCH.R == R && !R.playing) roomGreet(R); }, 500); }
        }
        public static void roomExit(Room R)
        {
            roomHush(); R.playing = false; R.autoAt = 0; R.board.material.map = R.statT; R.board.material.needsUpdate = true; R.book.material.map = R.bookStat; R.book.material.needsUpdate = true; SCH.R = null;
            if (SCH.LB != null) { SCH.LB.destroy(); SCH.LB = null; } if (SCH.BL != null) { SCH.BL.destroy(); SCH.BL = null; } hbSeatR = null;
        }
        public static Room roomAt(THREE.Vector3 p) { foreach (var id in ROOMS.keys()) { var B = ROOMS[id].h.box; if (p.x > B.x0 && p.x < B.x1 && p.z > B.z0 && p.z < B.z1) return ROOMS[id]; } return null; }
        public static void schoolTick(double dt)
        {
            if (!SCH.built) return; var lp0 = locP(); var p = lp0 != null ? new THREE.Vector3(lp0.x, lp0.y, lp0.z) : (HB.pos != null ? new THREE.Vector3(HB.pos.x, HB.pos.y, HB.pos.z) : new THREE.Vector3(0, 0, 0)); var R = HB.walk ? roomAt(p) : null;   /* 2026-11-15: a FEJED helye számít (VR-ben a játéktér közepétől eltérhet) */
            var SR = hbSeatR;
            if (SR != null && (JsMath.hypot(HB.pos.x - (SR.seatPos != null ? SR.seatPos.x : SR.h.seat.x), HB.pos.z - (SR.seatPos != null ? SR.seatPos.z : SR.h.seat.z)) > .05 || !HB.walk)) { hbSeatR = null; if (SCH.BL != null) { SCH.BL.destroy(); SCH.BL = null; } if (R != null && R == SCH.R) { var B = roomLB(R); B.show(true); roomDock(B); } }
            if (R != SCH.R) { if (R != null) roomEnter(R); else if (SCH.R != null) roomExit(SCH.R); }
            /* háttérben, sorban (a legközelebbitől) előre felépítjük a szereplőket – félmásodpercenként egy házét –, és a shadereiket is lefordíttatjuk, így belépéskor nem akad */
            SCH.preT = SCH.preT + dt;
            if (SCH.preT > .6 && W.t > 4)
            {
                SCH.preT = 0; Room best = null; double bd = 1e9;
                foreach (var id in ROOMS.keys()) { var Q = ROOMS[id]; if (Q.tch != null) continue; var B = Q.h.box; double d = JsMath.hypot(p.x - (B.x0 + B.x1) / 2, p.z - (B.z0 + B.z1) / 2); if (d < bd) { bd = d; best = Q; } }
                if (best != null) { roomFigs(best, true); if (best.tch != null) { best.tch.root.visible = false; best.studs.forEach((f) => { f.root.visible = false; }); try { if (W.precompileObj != null) W.precompileObj(best.tch.root, best.studs.map((f) => f.root)); } catch (Exception) { } } }
            }
            THREE.Vector3 cam = null; try { cam = new THREE.Vector3(); T.sceneEl.camera.getWorldPosition(cam); } catch (Exception) { }
            /* a szereplők (tanár + tanulók) részletes család-figurák: csak abban a házban látszanak és mozognak, ahol vagy; a ház közelében (10 m) már
               előre felépülnek, hogy belépéskor ne akadjon a kép; messzebb (22 m) eltűnnek a memóriából is */
            foreach (var id in ROOMS.keys())
            {
                var Q = ROOMS[id]; var B = Q.h.box; double d = JsMath.hypot(p.x - (B.x0 + B.x1) / 2, p.z - (B.z0 + B.z1) / 2); bool near = HB.walk && d < 10;
                if (near && Q.tch == null) { roomFigs(Q, true); try { if (W.precompileObj != null) W.precompileObj(Q.tch.root, null); } catch (Exception) { } }   /* 2026-11-15 (akadás): a felépült szereplők megmaradnak (csak rejtve), nem épülnek újra minden közeledéskor */
                if (d < 16) roomPre(Q);
                if (Q.tch == null) continue; bool vis = SCH.R == Q; Q.tch.root.visible = vis; Q.studs.forEach((f) => { f.root.visible = vis; }); if (!vis) continue;
                var tc = Q.tch.c; if (cam != null) tc.lookAt(cam); tc.update(dt, W.t);
                /* a tanár feléd fordul (beszéd közben kicsit a tábla felé is), simán */
                {
                    var t0 = Q.h.tpos; double ty = JsMath.atan2(p.x - t0.x, p.z - t0.z), by = JsMath.atan2(Q.h.board.x - t0.x, Q.h.board.z - t0.z); double d2 = by - ty; d2 = JsMath.atan2(JsMath.sin(d2), JsMath.cos(d2));
                    double tgt = ty + (Q.playing ? d2 * .3 : 0), r0 = Q.tch.root.rotation.y; double dd = tgt - r0; dd = JsMath.atan2(JsMath.sin(dd), JsMath.cos(dd)); Q.tch.root.rotation.y = r0 + dd * JsMath.min(1, dt * 2.5);
                }
                Q.studs.forEach((f) => {
                    var c = f.c; if (SCH.R == Q && Q.tch != null) { var v = new THREE.Vector3(); Q.tch.root.getWorldPosition(v); v.y += 1.6; c.lookAt(v); } c.update(dt, W.t); figSit(f, Q.h.id == "isk" ? .51 : .47); // BR2-TODO: f.st.seatY – a HouseStud-ban nincs seatY (JS-ben sehol sem kap értéket, így az alapérték érvényes)
                    f.nx -= dt; if (f.nx <= 0) { f.nx = 5 + JsMath.random() * 7; if (SCH.R == Q && Q.playing) c.act(new[] { "bolint", "ir", "bolint", f.st.k == "gyerek" ? "integet" : "bolint" }[(int)(JsMath.random() * 4)]); }
                });
            }
            if (HB.signLbl != null) HB.signLbl.visible = SCH.R == null; foreach (var id in ROOMS.keys()) if (ROOMS[id].chairG != null) ROOMS[id].chairG.visible = hbSeatR != ROOMS[id];
            if (R != null && R.flip != null) { var f = R.flip; f.t += dt / .45; double k = kEase(JsMath.min(1, f.t)); f.m.rotation.z = f.dir > 0 ? -k * JsMath.PI : -(1 - k) * JsMath.PI; if (f.t >= 1) { f.m.parent.remove(f.m); f.m.geometry.dispose(); R.flip = null; } }
            if (R == null) return;
            if (Js.truthy(R.autoAt) && hbSeatR == R && W.t > R.autoAt && !R.playing) { R.autoAt = 0; if (!(R.t > 0)) { R.mode = "all"; roomGo(R, 0, true); } }
            if (R.playing && !Js.truthy(R.wait))
            {
                R.t += dt;
                if (R.t > roomDur(R, R.i)) { R.done[R.i] = true; if (R.mode == "all" && R.i < R.lessons.Count - 1) roomGo(R, R.i + 1); else { R.playing = false; R.t = roomDur(R, R.i); if (R.tch != null) R.tch.c.act("bolint"); R.studs.forEach((f) => f.c.act(f.st.k == "gyerek" ? "tapsol" : "bolint")); bookDraw(R); if (SCH.LB != null) SCH.LB.dirty = 1; if (SCH.BL != null) SCH.BL.dirty = 1; } }
            }
            else if (Js.truthy(R.wait)) { R.wait += dt; if (R.wait > 4) R.wait = 0; }
            RB.acc = RB.acc + dt; if (RB.acc > 1.0 / 12) { RB.acc = 0; roomDraw(R); }   /* 2026-11-15: 24 → 12 kép/mp (a nagy tábla feltöltése a Questen akasztott) */
            if (SCH.LB != null && SCH.LB.dom != null) roomDock(SCH.LB);
        }

        // ------------------------------------------------------------------ típusok (a JS-objektumok alakja)
        /// SCH – az iskola állapota (R: az aktuális terem; LB/BL: 2D-s sávok).
        public sealed class SchState : JsObj
        {
            public Room R; public bool voice = true; public bool built; public Board LB, BL; public double preT;
            public bool inside => R != null;
            public bool paused => R != null && !R.playing;
        }
        /// RB – a közös tábla- és könyvvászon.
        public sealed class RoomBufs : JsObj
        {
            public HtmlElement cv, bcv; public Canvas2D g, bg; public THREE.CanvasTexture tex, btex; public THREE.Material flipM; public AudioBufferSourceNode src; public double acc;
        }
        /// Egy tanterem (R).
        public sealed class Room : JsObj
        {
            public House h; public List<Lesson> lessons; public int i; public double t; public bool playing; public string mode; public int page;
            public Dictionary<int, bool> done; public Fig tch; public List<Fig> studs; public bool near;
            public THREE.Texture statT, bookStat; public THREE.Mesh board, book; public double yaw; public THREE.Object3D chairG, bookTop; public bool chairHov;
            public List<BookHit> hits; public string bhov; public BookFlipState flip;
            public double adur; public int adurI; public double wait; public double greetEnd; public double? greetT; public bool pre;
            public THREE.Vector3 seatPos; public double sitAt, autoAt;
        }
        /// Szereplő (tanár/tanuló).
        public sealed class Fig : JsObj { public FAM.Character c; public THREE.Object3D root; public double s; public HouseStud st; public double nx; public double? thR; public double hipOff; }
        /// A könyv egy kattintható területe.
        public sealed class BookHit : JsObj { public double x, y, w, h; public string id; public Action fn; }
        /// Lapozás-animáció.
        public sealed class BookFlipState : JsObj { public THREE.Mesh m; public double t; public int dir; }
        /// VMAN – a hangjegyzék.
        public sealed class VManState : JsObj { public JsPromise<JsObj> p; public JsObj m; }
    }
}
