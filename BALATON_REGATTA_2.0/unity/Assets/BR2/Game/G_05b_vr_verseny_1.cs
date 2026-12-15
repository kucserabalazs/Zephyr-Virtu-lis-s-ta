// FILE: Assets/BR2/Game/G_05b_vr_verseny_1.cs
// BALATON REGATTA 2.0 – 05b-vr-verseny.js, 1/4. darab (eredeti sorok: 1–512).
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/B. VITORLÁSVERSENY A HAJÓBAN ÁLLVA (VR) – 2026. nov. 6., a tulajdonos kérésére
           A stégjátékok „Vitorlás-regatta” játéka életnagyságban: TE vezeted a nagy, 15 méteres versenyjacht „Zephyr”-t, három ellenfél ellen.
           • Csak a kormánykereket kell kezelni (a vitorlákat a legénység trimmeli): fogd meg a kerék peremét (csippentés vagy ravasz), és forgasd,
             mint egy igazi hajókormányt – jobbra forgatva a hajó jobbra fordul. 2D-ben: ◀ ▶ gomb vagy ← → / A D billentyű.
           • A hajó: modern versenyjacht (TP52-szerű) – lapos tíkfedélzet, két nagy karbon kormánykerék talapzaton, tetejükön iránytű és
             műszerkijelző, csörlők a peremen, főszkóta-sín (traveller) a kerekek előtt, korlátok, achterstag, a legénység a szél felőli oldalon.
           • A verseny: rajt a rendezőhajó és a bója közötti vonalon (visszaszámlálás, kürtszó), a bójákat bal kéz felől kell kerülni,
             a befutó ugyanaz a vonal. Minden futam más pályát és szelet hoz (a stégjáték pályasablonjai szerint); a szintek egyre gyorsabb ellenfeleket adnak.
           Tó-koordináták mint a vitorlázásnál: x = kelet, z = dél (É = −z); irányszög b: 0 = É, + = óramutató szerint; fwd(b) = (sin b, −cos b). */
        public static readonly VrrState VRR = new VrrState();
        public const double VR_SC = 1.85;   /* a saját hajó nagyítása: 8,2 m → 15,2 m */
        public static readonly List<JsObj> VR_RIV = new List<JsObj>
        {
            JsObj.of("name", "Kék Fecske", "num", "HUN 7", "hull", "#ffffff", "boot", "#1f5fa8", "stripe", "#1f5fa8", "jib", "#f2f4f6", "main", "#f4f4f0", "spin", new List<string> { "#1f5fa8", "#ffffff", "#7fc4ff" }),
            JsObj.of("name", "Sárga Szél", "num", "HUN 21", "hull", "#f4f6f8", "boot", "#f2b233", "stripe", "#f2b233", "jib", "#fff6d6", "main", "#fff6d6", "spin", new List<string> { "#f2b233", "#ffffff", "#e2483d" }),
            JsObj.of("name", "Tihanyi Csillag", "num", "HUN 3", "hull", "#1f3d2a", "boot", "#ffffff", "stripe", "#f2b233", "jib", "#ffffff", "main", "#f2f2ee", "spin", new List<string> { "#2e7d32", "#ffffff", "#f2b233" })
        };
        /* pályasablonok (a stégjáték „gameRace” TPL-je nyomán): [keresztirányú (−1..1), széllel szembeni (0..1)] */
        public static readonly List<VrTpl> VR_TPL = new List<VrTpl>
        {
            new VrTpl { n = "Felszél–hátszél", m = new List<double[]> { new double[] { 0, 1 } }, fin = new double[] { 0, .12 } },   /* 19:33 (tulajdonos): a 2. bója a BEFUTÓ – két kivilágított célbója, köztük a célvonal */
            new VrTpl { n = "Háromszög", m = new List<double[]> { new double[] { -1, .95 }, new double[] { 1, .7 } } },
            new VrTpl { n = "Szlalom", m = new List<double[]> { new double[] { -.6, .55 }, new double[] { .6, .75 }, new double[] { -.4, 1 } } },
            new VrTpl { n = "Tihanyi kör", m = new List<double[]> { new double[] { 1, 1 }, new double[] { -1, 1 }, new double[] { 0, .5 } } },
            new VrTpl { n = "Nagy ív", m = new List<double[]> { new double[] { 1, .6 }, new double[] { .3, 1 }, new double[] { -1, .8 } } },
            /* 2026-11-12 12:14 – 5. lépés: öt új pályatípus (6–10. futam) */
            new VrTpl { n = "Trapéz", m = new List<double[]> { new double[] { -.8, 1 }, new double[] { -1, .3 }, new double[] { .8, .3 } } },
            new VrTpl { n = "Hosszú cirkáló", m = new List<double[]> { new double[] { 0, 1.35 }, new double[] { 0, .15 } } },
            new VrTpl { n = "Balatoni átkelés", m = new List<double[]> { new double[] { .9, 1.2 }, new double[] { -.9, .6 } } },
            new VrTpl { n = "Cikkcakk", m = new List<double[]> { new double[] { -.7, .4 }, new double[] { .7, .6 }, new double[] { -.7, .85 }, new double[] { .6, 1.1 } } },
            new VrTpl { n = "Kékszalag-kör", m = new List<double[]> { new double[] { 1, .5 }, new double[] { 1, 1.1 }, new double[] { -1, 1.1 }, new double[] { -1, .5 } } }
        };
        public static readonly Func<double, Func<double>> vrRng = (seedD) =>
        {
            int seed = unchecked((int)(long)seedD);
            return () =>
            {
                unchecked
                {
                    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
                    int t2 = JsMath.imul(seed ^ (int)((uint)seed >> 15), 1 | seed);
                    t2 = t2 + JsMath.imul(t2 ^ (int)((uint)t2 >> 7), 61 | t2) ^ t2;
                    return ((uint)(t2 ^ (int)((uint)t2 >> 14))) / 4294967296.0;
                }
            };
        };
        public static readonly Func<double, double[]> vfwd = (b) => new double[] { JsMath.sin(b), -JsMath.cos(b) };

        static void Load_05b()
        {
            Load_05b_1();
            Load_05b_2();
            Load_05b_3();
            Load_05b_4();
        }

        static void Load_05b_1()
        {
            // BR2-TODO: a WorldState nem dinamikus – a teszt-horgok a window.ZEPHYR szótárba kerülnek
            window.ZEPHYR["_race"] = VRR; window.ZEPHYR["_makeBoat"] = (Func<JsObj, object>)((o) => makeBoat(o)); window.ZEPHYR["_raceTick"] = (Action<double>)((dt) => vrTick(dt));   /* teszteléshez */
        }

        /* pálya + szél egy futamhoz: a rajtvonal közepe (0,0); a szél iránya és ereje futamonként más */
        public static VrCourse vrCourse(double lvl)
        {
            if (/* typeof vrIsNew === "function" – C#-ban mindig létezik */ true && vrIsNew(lvl)) return vrCourseNew(lvl);   /* 2026-11-15: új pályák (101–110, 05zb) */
            if (lvl == 201 || lvl == 202) return kekCourse((int)(KEK.truthy("on") ? KEK.num("si") : 0));   /* 2026-11-15: Kékszalag – az aktuális szakasz (05zc) */
            if (!Js.truthy(lvl))
            {
                double wf0 = 320 * D2R; var u0 = vfwd(wf0); var c0 = new double[] { -u0[1], u0[0] }; double L0 = 70 * JsMath.max(.6, vrCs());   /* OKTATÓ FUTAM: egyetlen bója szél felé, 170 m-re; egyenletes, közepes szél */
                return new VrCourse { name = "Oktató futam", lvl = 0, wf = wf0, tws = 9 * KN, marks = new List<VrPt> { new VrPt { x = u0[0] * 170 * vrCs(), z = u0[1] * 170 * vrCs() } }, u = u0, c = c0, line = new VrLine { a = new VrPt { x = -c0[0] * L0 / 2, z = -c0[1] * L0 / 2 }, b = new VrPt { x = c0[0] * L0 / 2, z = c0[1] * L0 / 2 } } };
            }
            var R = vrRng(lvl * 7919 + 13); var tp = VR_TPL[(int)((lvl - 1) % VR_TPL.Count)];
            double wf = (300 + R() * 60) * D2R, side = R() < .3 ? (R() < .5 ? -1 : 1) * (.35 + R() * .3) : (R() - .5) * .25;   /* néha oldalszél: a pálya tengelye elfordul */
            double axis = wf + side; var u = vfwd(axis); var c = new double[] { -u[1], u[0] };   /* u: a pálya „felfelé” iránya; c: jobbra */
            double cs = vrCs(), D = (300 + R() * 60) * cs, A = (120 + R() * 40) * cs;
            var marks = tp.m.map((p) => { double x = p[0], z = p[1]; return new VrPt { x = u[0] * D * z + c[0] * A * x * (.85 + R() * .3), z = u[1] * D * z + c[1] * A * x * (.85 + R() * .3) }; });
            double L = 70 * JsMath.max(.6, cs);   /* a rajtvonal hossza (kis hajóknál rövidebb) */
            /* időjárás futamonként (külön véletlen-sorozat, hogy a pályák bójái a korábbiak maradjanak): gyenge / közepes / friss szél */
            var Rw = vrRng(lvl * 31 + 7); double w0 = lvl <= 2 ? .5 : Rw(); string wxn = w0 < .25 ? "gyenge szél" : w0 < .7 ? "közepes szél" : "friss szél"; double wk = w0 < .25 ? 6.5 + Rw() * 2 : w0 < .7 ? 10 + R() * 6 : 16 + Rw() * 4;
            var C = new VrCourse { name = tp.n, wxn = wxn, lvl = lvl, wf = wf, tws = wk * KN, marks = marks, u = u, c = c, line = new VrLine { a = new VrPt { x = -c[0] * L / 2, z = -c[1] * L / 2 }, b = new VrPt { x = c[0] * L / 2, z = c[1] * L / 2 } } };
            if (tp.fin != null) { double fx = u[0] * D * tp.fin[1] + c[0] * A * tp.fin[0], fz = u[1] * D * tp.fin[1] + c[1] * A * tp.fin[0], FLn = L * .8; C.fin = new VrLine { a = new VrPt { x = fx - c[0] * FLn / 2, z = fz - c[1] * FLn / 2 }, b = new VrPt { x = fx + c[0] * FLn / 2, z = fz + c[1] * FLn / 2 } }; }
            try { stmWind(C, vrVenue((int)lvl)); } catch (Exception) { }   /* 2026-11-14: élő viharjelzés esetén a futam szele is igazodik */
            return C;
        }

        /* --------------------------------------------------------------- a nagy versenyjacht kokpitja (méterben, a skálázott hajó helyi terében) */
        public static VrCk vrCockpit(THREE.Object3D boat)
        {
            var body = boat.userData.Get<THREE.Object3D>("body");
            var G = new THREE.Group(); G.scale.setScalar(1 / VR_SC); body.add(G);   /* G-ben méterben dolgozunk (a hajó helyi tere ×1,85) */
            Func<double, VrSh> sh = (uu) => { var s = hullShape(uu); return new VrSh { z = s.z * VR_SC, hb = s.hb * VR_SC, y = (s.sheer + .07) * VR_SC }; };
            var disp = W.Get<List<object>>("disposables");
            var carbon = std(new THREE.MatParams { color = "#1b1d21", roughness = .35, metalness = .4 }); var chrome = std(new THREE.MatParams { color = "#e6eaee", roughness = .12, metalness = 1 }); var leather = std(new THREE.MatParams { color = "#5a3a24", roughness = .7 });
            var white = std(new THREE.MatParams { color = "#f6f6f2", roughness = .3 }); var grey = std(new THREE.MatParams { color = "#3a3f46", roughness = .5, metalness = .3 });
            var teakT = canvasTex(512, 512, (gg, w, h) => { for (double y = 0, j = 0; y < h; y += 16, j++) { double off = (j * 97) % 256; for (double x = -off; x < w; x += 256) { gg.fillStyle = $"hsl({Js.str(rr(26, 31))},{Js.str(rr(36, 48))}%,{Js.str(rr(38, 47))}%)"; gg.fillRect(x, y, 254, 14); for (int k = 0; k < 6; k++) { gg.fillStyle = $"rgba(60,32,14,{Js.str(rr(.06, .15))})"; gg.fillRect(x + rand() * 240, y + rr(2, 12), rr(30, 120), 1); } gg.fillStyle = "#17140f"; gg.fillRect(x + 254, y, 2, 14); } gg.fillStyle = "#17140f"; gg.fillRect(0, y + 14, w, 2); } });
            teakT.wrapS = teakT.wrapT = THREE.RepeatWrapping; teakT.repeat.set(3, 9);
            var teak = std(new THREE.MatParams { map = teakT, roughness = .75 });
            /* tíkborítás a fedélzet hátsó harmadán (a tükörtől a kerekek előtti utazósínig), a fedélzet ívét követve */
            {
                int N = 24; var pos = new List<double>(); var uv = new List<double>(); var idx = new List<int>(); double u0 = .005, u1 = .36;
                for (int i = 0; i <= N; i++) { double u = u0 + (u1 - u0) * i / N; var s = sh(u); for (int j = 0; j <= 8; j++) { double f = (double)j / 8 * 2 - 1, x = f * (s.hb - .12); double camb = .07 * VR_SC * (1 - f * f) * .9; pos.push(x, s.y - .07 * VR_SC + camb + .012, s.z); uv.push(x / 1.6, s.z / 1.6); } }
                for (int i = 0; i < N; i++) for (int j = 0; j < 8; j++) { int a = i * 9 + j, b = a + 1, c = a + 9, d = c + 1; idx.push(a, c, b, b, c, d); }
                var ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals(); mesh(ge, teak, G).receiveShadow = true;
            }
            /* 2026-11-12 08:18 (tulajdonos: „a hajótest szélétől befelé látok egy hibás csíkot, ahol a hajó átlátszik”): a tíkborítás 12 cm-rel a perem előtt véget ért,
               és a résen be lehetett látni a hajótestbe (a vízre). Tömör, fehér szegélyfedélzet zárja le a tík széle és a hajótest pereme között, a hajó teljes hosszában. */
            {
                int N = 48; var pos = new List<double>(); var idx = new List<int>(); var uvM = new List<double>();
                foreach (double sd in new double[] { -1, 1 })
                {
                    int b0 = pos.Count / 3; for (int i = 0; i <= N; i++) { double u = .002 + .996 * i / N; var s = sh(u); double y = s.y - .07 * VR_SC, xi = JsMath.max(0, s.hb - .34);
                        pos.push(sd * xi, y + .004, s.z, sd * (s.hb + .01), y + .004, s.z); uvM.push(sd * xi / 1.6, s.z / 1.6, sd * (s.hb + .01) / 1.6, s.z / 1.6); }
                    for (int i = 0; i < N; i++) { int a = b0 + i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
                }
                var ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uvM, 2)); ge.setIndex(idx); ge.computeVertexNormals();
                /* 2026-11-14 19:06 (tulajdonos): a fehér szegélycsík és a fehér fedélzet eltűnik – a szegély is tík, a hajó szélét csak egy nagyon vékony, sötét tík perem (toerail) jelöli */
                var mm = std(new THREE.MatParams { map = teakT, roughness = .75, side = THREE.DoubleSide }); mesh(ge, mm, G).receiveShadow = true;
                /* 19:13 (tulajdonos): a perem csíkja balra (bal oldal) PIROS, jobbra ZÖLD – éjjel halványan világít, mint a navigációs fények */
                var navRail = new List<THREE.Material>(); VRR["navRail"] = navRail;
                foreach (double sd in new double[] { -1, 1 })
                {
                    var rail = std(new THREE.MatParams { color = "#4a2f1c", emissive = sd > 0 ? "#ff2a1a" : "#2aff5a", emissiveIntensity = 0, roughness = .5 }); rail.userData["nightCol"] = sd > 0 ? "#b3121b" : "#14823a";   /* 19:41: nappal sötét tík perem, a piros/zöld csak éjjel */
                    navRail.push(rail); var pts = new List<THREE.Vector3>(); for (int i = 0; i <= N; i++) { double u = .004 + .992 * i / N; var q = sh(u); pts.push(new THREE.Vector3(sd * (q.hb + .004), q.y - .07 * VR_SC + .016, q.z)); }
                    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, .035, 6, false), rail, G).userData["noMerge"] = 1.0; G.children[G.children.Count - 1].userData["noBake"] = 1.0;
                }
            }
            /* 2026-11-12 10:00 (tulajdonos, harmadszor: „ahol a versenyzők ülnek, a fenekük alatt vájat látszik a hajón, és alatta a víz – a hajó ott mintha ki lenne vágva”):
               a tíkborítás csak a hajó hátsó harmadát fedte, attól ELŐRE (a kajüt mellett, a legénység alatt és az orrfedélzeten) egyáltalán nem volt fedélzet – be lehetett látni
               a hajótestbe. Most teljes szélességű, domború, fehér csúszásgátló fedélzet zárja le a hajót a tík végétől az orrig. */
            {
                int N = 44, M = 12; var pos = new List<double>(); var idx = new List<int>(); var uvF = new List<double>();
                for (int i = 0; i <= N; i++) { double u = .33 + (.998 - .33) * i / N; var s = sh(u); for (int j = 0; j <= M; j++) { double f = (double)j / M * 2 - 1; pos.push(f * (s.hb + .01), s.y - .07 * VR_SC + .07 * VR_SC * (1 - f * f) * .9 + .003, s.z); uvF.push(f * (s.hb + .01) / 1.6, s.z / 1.6); } }
                for (int i = 0; i < N; i++) for (int j = 0; j < M; j++) { int a = i * (M + 1) + j, b = a + 1, c = a + M + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
                var ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uvF, 2)); ge.setIndex(idx); ge.computeVertexNormals();
                mesh(ge, std(new THREE.MatParams { map = teakT, roughness = .8, side = THREE.DoubleSide }), G).receiveShadow = true;
            }
            double helmU = .14; var hs = sh(helmU); double deckY = hs.y + .02;
            /* a kajüttető lapos, versenyhajós (TP52-szerű) – a makeBoat túraszerű kajütjét alacsonyabbra nyomjuk, sötét ablaksávot és lejárót kap */
            // BR2-TODO: a réteg ExtrudeGeometry.type-ja nincs felülírva – a típusellenőrzés is mellé kerül
            body.children.forEach((m) => { if (m.isMesh && m.geometry != null && (m.geometry.type == "ExtrudeGeometry" || m.geometry is THREE.ExtrudeGeometry)) { m.scale.y = .58; } });
            {
                double cy = (hullShape(.42).sheer + .02) * VR_SC; var glassM = std(new THREE.MatParams { color = "#121a22", roughness = .05, metalness = .6 });
                foreach (double sd in new double[] { -1, 1 }) { var wn = mesh(new THREE.PlaneGeometry(2.6, .14), glassM, G); wn.position.set(sd * 1.62, cy + .24, .25); wn.rotation.y = sd * JsMath.PI / 2; wn.rotation.x = 0; }
                var comp = mesh(new THREE.PlaneGeometry(.75, .42), glassM, G); comp.position.set(0, cy + .22, (-1.33) * VR_SC + .1 - .02); comp.rotation.y = JsMath.PI;
            }
            /* a kajüttető: csúszásgátló szürke felület, két tetőablak, kapaszkodók */
            {
                double cy2 = (hullShape(.42).sheer + .02) * VR_SC + .52; var ns = std(new THREE.MatParams { color = "#d9dad6", roughness = .95 }); var gl2 = std(new THREE.MatParams { color = "#121a22", roughness = .05, metalness = .6 });
                var pad = mesh(new THREE.BoxGeometry(2.6, .01, 3.6), ns, G); pad.position.set(0, cy2, .5);
                foreach (double sd in new double[] { -1, 1 }) { var hatch = mesh(new THREE.BoxGeometry(.55, .04, .55), gl2, G); hatch.position.set(sd * .55, cy2 + .02, 1.6); var hr = mesh(new THREE.BoxGeometry(.05, .06, 2.4), teak, G); hr.position.set(sd * 1.1, cy2 + .04, .3); }
            }
            /* a két kerék: talapzat (karbon oszlop), tetején iránytű-búra és műszer; a kerék karbon, bőrrel bevont peremmel, 6 küllővel */
            double WR = .46; var wheels = new List<VrWheel>();   /* kisebb, kézre eső kerék (a tulajdonos kérése) – átmérő ~92 cm */
            var instT = canvasTex(512, 512, (gg, _w, _h) => { gg.fillStyle = "#06090d"; gg.fillRect(0, 0, 512, 512); });
            var chartT = canvasTex(1024, 1180, (gg, _w, _h) => { gg.fillStyle = "#0a2236"; gg.fillRect(0, 0, 1024, 1180); });   /* 2026-11-16 18:44: magasabb kijelző (lásd a konzolt) */
            chartT.anisotropy = 4;
            foreach (double sd in new double[] { -1, 1 })
            {
                double x = sd * (hs.hb - .78), z = hs.z + .55;
                var ped = new THREE.Group(); G.add(ped); ped.position.set(x, deckY, z);
                var col = mesh(new THREE.CylinderGeometry(.075, .11, 1.0, 16), carbon, ped); col.position.y = .5;
                var foot = mesh(new THREE.CylinderGeometry(.2, .24, .04, 20), chrome, ped); foot.position.y = .02;
                var head = mesh(new THREE.BoxGeometry(.26, .18, .3), carbon, ped); head.position.set(0, 1.04, -.02);
                var dome = mesh(new THREE.SphereGeometry(.1, 20, 12, 0, TAU, 0, JsMath.PI / 2), std(new THREE.MatParams { color = "#20303e", roughness = .05, metalness = .3, transparent = true, opacity = .75 }), ped); dome.position.set(0, 1.13, -.05);
                var card = mesh(new THREE.CylinderGeometry(.085, .085, .02, 24), std(new THREE.MatParams { color = "#f2e6c8", roughness = .5 }), ped); card.position.set(0, 1.14, -.05);
                /* a műszerkijelző a talapzat tetején, a kormányos felé döntve (élő adatok) */
                var scr = mesh(new THREE.PlaneGeometry(.34, .34), basic(new THREE.MatParams { map = instT }), ped); scr.position.set(0, 1.2, -.2); scr.rotation.set(-.5, JsMath.PI, 0);   /* nagyobb kijelző: bója-irány, távolság, sebesség, kis pályatérkép */
                /* TÉRKÉP-PLOTTER a kormányos előtt, kis karon a kerék fölött (csak a te kerekednél): pálya, ideális útvonal, számozott bóják,
                   kerülési irány, a hajód és a nyomvonalad, ellenfelek, szél – folyamatosan, a hajó orra felé forgatva */
                /* 2026-11-12 08:29 (tulajdonos: „a fedélzeti computer kinézetre legyen a hajó része – ne odabiggyesztett kirajzolás, hanem úgy legyen megtervezve, mintha a hajóhoz
                   tartozna”): beépített műszerkonzol – a kormányoszlop fejéből kinövő, öntött karbon nyak és merevítő, lekerekített ház, szatén keret, napellenző, gombsor,
                   forgatógomb, állapot-LED, rozsdamentes kapaszkodókeret; a képernyő a keretbe süllyesztve ül. */
                if (sd < 0)
                {
                    var pod = new THREE.Group(); ped.add(pod); pod.position.set(-.8 * sd, 1.0, -.3); pod.rotation.set(.74, JsMath.PI - .5 * sd, 0); pod.scale.setScalar(.86);   /* 2026-11-15 02:57 (tulajdonos): a kijelző feljebb és kevésbé döntve, hogy az új gombok jól látsszanak és kézre essenek */
                    /* 2026-11-12 08:36 (tulajdonos: „a műszer ne zavarja a kilátást – lefelé nézve inkább a hajótestet takarja, ne a horizontot; lehet kisebb is, ne a kellős közepén
                       legyen, mint egy tévé”): a konzol alacsonyan (csípőmagasságban), a hajó középvonala felé, erősen felfelé döntve ül, 20%-kal kisebb – a horizont szabad. */
                    Func<double, double, double, THREE.Shape> rrect = (w, h, r) => { var sp0 = new THREE.Shape(); double rx = -w / 2, ry = -h / 2; sp0.moveTo(rx + r, ry); sp0.lineTo(rx + w - r, ry); sp0.quadraticCurveTo(rx + w, ry, rx + w, ry + r); sp0.lineTo(rx + w, ry + h - r); sp0.quadraticCurveTo(rx + w, ry + h, rx + w - r, ry + h); sp0.lineTo(rx + r, ry + h); sp0.quadraticCurveTo(rx, ry + h, rx, ry + h - r); sp0.lineTo(rx, ry + r); sp0.quadraticCurveTo(rx, ry, rx + r, ry); return sp0; };
                    var satin = std(new THREE.MatParams { color = "#8d949b", roughness = .35, metalness = .85 }); var rubber = std(new THREE.MatParams { color = "#15181c", roughness = .9 });
                    /* ház (hátrafelé vastagodó, lekerekített élekkel) */
                    { var gh = new THREE.ExtrudeGeometry(rrect(.56, .66, .05), new THREE.ExtrudeOptions { depth = .075, bevelEnabled = true, bevelThickness = .014, bevelSize = .014, bevelSegments = 3, curveSegments = 8 }); disp.push(gh); var hm = mesh(gh, carbon, pod); hm.position.set(0, -.095, -.092); }
                    /* szatén keret a képernyő körül (lyukas lap) */
                    /* 2026-11-16 18:44 (tulajdonos: „a műszer maradjon ugyanez a méret, de a szünetgomb legyen rajta jóval kisebb, és a megnyert terület a kijelző méretét növelje,
                       hogy nagyobb radarképet lehessen látni”): a ház mérete változatlan; a SZÜNET gomb kb. harmadakkora, a képernyő .45 × .40 helyett .47 × .54 m – a többletet a térkép kapja */
                    {
                        var sp = rrect(.52, .6, .035); var ho = new THREE.Path(); ho.moveTo(-.24, -.28); ho.lineTo(.24, -.28); ho.lineTo(.24, .27); ho.lineTo(-.24, .27); ho.closePath(); sp.holes.push(ho);
                        var gbz = new THREE.ExtrudeGeometry(sp, new THREE.ExtrudeOptions { depth = .012, bevelEnabled = true, bevelThickness = .004, bevelSize = .004, bevelSegments = 2 }); disp.push(gbz); var bz = mesh(gbz, satin, pod); bz.position.set(0, -.055, .0);
                    }
                    /* a képernyő: a keretbe süllyesztve */
                    var ch = mesh(new THREE.PlaneGeometry(.47, .54), basic(new THREE.MatParams { map = chartT }), pod); ch.position.set(0, -.06, .004);
                    /* napellenző: felső ernyő és két oldalfal */
                    {
                        var hd = mesh(new THREE.BoxGeometry(.6, .018, .13), carbon, pod); hd.position.set(0, .245, .05); hd.rotation.x = .12;
                        foreach (double q in new double[] { -1, 1 }) { var ck = mesh(new THREE.BoxGeometry(.016, .3, .1), carbon, pod); ck.position.set(q * .292, .09, .04); }
                    }
                    /* gombsor, forgatógomb, LED a képernyő alatt */
                    /* 2026-11-14 22:48 (tulajdonos): a műszer alatt három gomb – MENÜ, SZÜNET, KALIBRÁLÁS */
                    vrPodBtns(pod, .3, -.392, .02, .34); _ = rubber;   /* 2026-11-16 04:2x (tulajdonos): csak a SZÜNET gomb marad (05l) */
                    {
                        var kn = mesh(new THREE.CylinderGeometry(.024, .027, .026, 20), satin, pod); kn.rotation.x = JsMath.PI / 2; kn.position.set(.262, -.39, .022); kn.scale.setScalar(.62);
                        var led = mesh(new THREE.SphereGeometry(.006, 8, 6), basic(new THREE.MatParams { color = "#3dff7a" }), pod); led.position.set(-.262, -.39, .016); led.userData["noBake"] = true;
                    }
                    /* rozsdamentes kapaszkodókeret a ház körül (alul-oldalt), ahogy a valódi kormányállásokon */
                    {
                        var pts = new List<double[]> { new double[] { -.31, .12 }, new double[] { -.31, -.4 }, new double[] { -.26, -.45 }, new double[] { .26, -.45 }, new double[] { .31, -.4 }, new double[] { .31, .12 } }.map((q) => new THREE.Vector3(q[0], q[1], .03)); var gr = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", .2), 40, .011, 8, false); disp.push(gr); mesh(gr, chrome, pod);
                        foreach (var q in new List<double[]> { new double[] { -.31, .12 }, new double[] { .31, .12 } }) { var st = mesh(new THREE.CylinderGeometry(.011, .011, .1, 8), chrome, pod); st.rotation.x = JsMath.PI / 2; st.position.set(q[0], q[1], -.02); }
                    }
                    /* öntött karbon nyak a kormányoszlop fejéből a ház hátuljába + merevítő az oszlop derekáról, rozsdamentes gallérokkal */
                    {
                        pod.updateMatrix(); var back = new THREE.Vector3(0, -.06, -.1).applyMatrix4(pod.matrix); var low = new THREE.Vector3(0, -.26, -.09).applyMatrix4(pod.matrix);
                        var mT = new THREE.Group(); ped.add(mT);
                        mesh(mergeGeoms(JsArray.of(rodGeom(new THREE.Vector3(0, .9, -.02), back, .045, 14), rodGeom(new THREE.Vector3(0, .5, 0), low, .026, 10))), carbon, mT);
                        var c1 = mesh(new THREE.SphereGeometry(.062, 14, 10), carbon, mT); c1.position.copy(back); var c2 = mesh(new THREE.TorusGeometry(.082, .012, 8, 20), chrome, mT); c2.rotation.x = JsMath.PI / 2; c2.position.set(0, .5, 0);
                        var c3 = mesh(new THREE.SphereGeometry(.036, 12, 8), carbon, mT); c3.position.copy(low);
                        /* 2026-11-12 08:38 (tulajdonos: „a kormánykerekes változatnál a műszer a kormánykerék KÖZEPÉBEN legyen – ott nem takar; mindig fix: ha forgatom a kormányt, a műszer
                           ne forduljon vele; legyen úgy megtervezve, mintha egy kis konzol tartaná”): kerékkel a ház az agy előtt ül, az álló tengelycsonkon (a kerék körülötte forog),
                           a kormányos felé és kissé felfelé döntve; rozsdamentes gallér és tartókengyel fogja. Botkormánnyal: alacsony konzol a középvonal felé. */
                        var mW = new THREE.Group(); ped.add(mW);
                        {
                            var st = mesh(new THREE.CylinderGeometry(.034, .04, .2, 16), carbon, mW); st.rotation.x = JsMath.PI / 2; st.position.set(0, .8, -.5);
                            var col2 = mesh(new THREE.CylinderGeometry(.058, .058, .022, 20), chrome, mW); col2.rotation.x = JsMath.PI / 2; col2.position.set(0, .8, -.565);
                            var hb = mesh(new THREE.CylinderGeometry(.135, .12, .03, 28), carbon, mW); hb.position.set(0, .815, -.585); hb.rotation.set(.55 - JsMath.PI / 2, 0, 0);
                            var rg = mesh(new THREE.TorusGeometry(.128, .009, 8, 32), chrome, mW); rg.position.set(0, .815, -.6); rg.rotation.set(.55, 0, 0);
                            var pst = mesh(new THREE.CylinderGeometry(.04, .05, .2, 14), carbon, mW); pst.position.set(0, 1.2, -.12); pst.rotation.x = -.35;
                        }
                        // BR2-TODO: a réteg BoxGeometry.type-ja nincs felülírva – a típusellenőrzés is mellé kerül
                        var rail = pod.children.filter((m) => m.material == chrome); var hood = pod.children.filter((m) => m.geometry != null && (m.geometry.type == "BoxGeometry" || m.geometry is THREE.BoxGeometry) && m.material == carbon);
                        /* 2026-11-12 09:55 (tulajdonos: „botkormánynál is cseréld fel a két műszert”): a térképplotter MINDIG a kormányoszlop tetején ül; a szélműszer botkormánynál az
                           alacsony oldalkonzolon (kerek házban), keréknél a kerék közepében. */
                        var dh = new THREE.Group(); ped.add(dh); dh.position.set(0, .88, -.14); dh.rotation.set(.38, JsMath.PI, 0); dh.scale.setScalar(.6);   /* 2026-11-12 10:02 (tulajdonos): botkormánynál a szélműszer KÖZVETLENÜL a térkép alatt ül, a kormányoszlop fejébe építve – nem oldalra kitolva */
                        { var d1 = mesh(new THREE.CylinderGeometry(.215, .19, .05, 32), carbon, dh); d1.rotation.x = JsMath.PI / 2; d1.position.z = -.03; var r1 = mesh(new THREE.TorusGeometry(.2, .012, 8, 36), chrome, dh); r1.position.z = -.004; }
                        { var pst2 = mesh(new THREE.CylinderGeometry(.04, .05, .2, 14), carbon, ped); pst2.position.set(0, 1.2, -.12); pst2.rotation.x = -.35; }
                        G.userData["podSet"] = (Action<bool>)((til) =>
                        {
                            mT.visible = false; dh.visible = til; mW.visible = !til; rail.forEach((m) => { m.visible = false; }); hood.forEach((m) => { m.visible = false; });
                            /* 2026-11-16 04:2x (tulajdonos: „a műszernél a stop gombot beletakarja a kormány – a műszer legyen annyira megemelve, hogy a gomb látszódjon és használható legyen. Ez nagyon fontos”):
                               kormánykerékkel a konzol 15 cm-rel feljebb ül és kicsit hátrébb dől (40°) – a sugárteszt (48 szemállás: ±12 cm oldalt, −15…+5 cm magasságban, −5…+20 cm előre-hátra)
                               szerint így a SZÜNET gomb a kerék pereme és a küllők felett MINDEN szemállásból teljesen látszik, a konzol teteje pedig épp a horizont vonalában marad (nem takarja ki).
                               Botkormánynál nincs kerék, ott a régi magasság és dőlés marad. */
                            pod.position.set(0, til ? 1.35 : 1.5, -.2); pod.rotation.set(til ? .3 : .7, JsMath.PI, 0); pod.scale.setScalar(.62);
                            if (til) { scr.position.set(0, .88, -.14); scr.rotation.set(.38, JsMath.PI, 0); scr.scale.setScalar(.48);   /* 2026-11-12 10:05 (tulajdonos): lejjebb, hogy a két műszer ne takarja egymást – kis rés legyen köztük */ scr.translateZ(.002); }
                            else { scr.position.set(0, .826, -.622); scr.rotation.set(.55, JsMath.PI, 0); scr.scale.setScalar(.56); }
                        });
                        G.userData.Get<Action<bool>>("podSet")(true);
                    }
                }
                /* kapaszkodó a talapzat előtt (rozsdamentes cső) */
                var (gb, mb) = rodGeom(new THREE.Vector3(-.22, 0, .25), new THREE.Vector3(-.22, .95, .1), .016, 8); mesh(gb, chrome, ped).applyMatrix4(mb);
                var (gb2, mb2) = rodGeom(new THREE.Vector3(.22, 0, .25), new THREE.Vector3(.22, .95, .1), .016, 8); mesh(gb2, chrome, ped).applyMatrix4(mb2);
                var (gb3, mb3) = rodGeom(new THREE.Vector3(-.22, .95, .1), new THREE.Vector3(.22, .95, .1), .016, 8); mesh(gb3, chrome, ped).applyMatrix4(mb3);
                /* tengely + kerék (a kerék síkja keresztirányú; a kormányos a tat felől áll mögötte) */
                var axle = mesh(new THREE.CylinderGeometry(.035, .035, .34, 12), chrome, ped); axle.rotation.x = JsMath.PI / 2; axle.position.set(0, .8, -.24);
                var wheel = new THREE.Group(); ped.add(wheel); wheel.position.set(0, .8, -.42);
                var spin = new THREE.Group(); wheel.add(spin);
                mesh(new THREE.TorusGeometry(WR, .028, 12, 72), carbon, spin);
                var gripM = std(new THREE.MatParams { color = "#5a3a24", roughness = .7, emissive = new THREE.Color("#ffd166"), emissiveIntensity = 0 });
                var grip = mesh(new THREE.TorusGeometry(WR, .034, 10, 72, TAU * .999), gripM, spin); grip.scale.set(1, 1, .85); grip.userData["noBake"] = true;   /* 2026-11-11: a markolat NEM süthető ki – a „fogom” jelzés (aranyló fény) az élő anyagán él; a kisütés eddig eltüntette */
                /* varrás-mintázat a bőrön: vékony világos gyűrű */
                mesh(new THREE.TorusGeometry(WR + .031, .004, 4, 96), std(new THREE.MatParams { color = "#e8d9b8", roughness = .6 }), spin);
                for (int k = 0; k < 6; k++) { double a = (double)k / 6 * TAU; var sp = mesh(new THREE.BoxGeometry(.03, WR - .07, .022), carbon, spin); sp.position.set(JsMath.sin(a) * (WR - .07) / 2, JsMath.cos(a) * (WR - .07) / 2, 0); sp.rotation.z = -a; }
                var hub = mesh(new THREE.CylinderGeometry(.09, .1, .08, 20), chrome, spin); hub.rotation.x = JsMath.PI / 2;
                var cap = mesh(new THREE.CylinderGeometry(.06, .06, .02, 20), std(new THREE.MatParams { color = "#c62828", roughness = .4 }), spin); cap.rotation.x = JsMath.PI / 2; cap.position.z = -.05;
                /* a felső jelölés („király-küllő”): fehér szalag a peremen – egyenesben felül van */
                var king = mesh(new THREE.TorusGeometry(WR, .037, 8, 10, .16), white, spin); king.rotation.z = JsMath.PI / 2 - .08;
                /* láthatatlan, vastag fogófelület a sugaras kezeléshez */
                var hit = mesh(new THREE.TorusGeometry(WR, .14, 6, 32), basic(new THREE.MatParams { visible = false }), wheel);
                /* lábtámasz: döntött tíkblokk a kerék mellett (a kormányos lába ide támaszkodik dőlésben) */
                var fb = mesh(new THREE.BoxGeometry(.5, .1, .16), teak, G); fb.position.set(x + sd * .55, deckY + .05, z - 1.0); fb.rotation.x = -.35;
                wheels.push(new VrWheel { sd = sd, ped = ped, wheel = wheel, spin = spin, hit = hit, gripM = gripM, WR = WR, axle = axle });
            }
            /* BOTKORMÁNY (2026-11-11, a tulajdonos: „a kormánykerékkel nem boldogulunk – térjünk át a botkormányra, kormánytoldóval, a testem előtt mozgatva; a kerék tűnjön el”):
               kormányrúd a tat közepén (a forgáspont a kormányos mögött), a végén csuklós toldó (hosszabbító), amelynek a markolatát a kéz fogja.
               A rúd a kéz helyéből számolódik (két kör metszése: rúdhossz a forgáspont körül, toldóhossz a kéz körül) – pont úgy mozog, mint az igazi.
               Ellentétes mozgás: a rudat balra húzod → a hajó jobbra fordul. Régi kerék vissza: localStorage „zephyr-kormany” = kerek. */
            /* 2026-11-11 18:54 (tulajdonos: „a kormányrúdnak legalább kétszer olyan hosszúnak kell lennie – nem tudom teljesen eltolni magamtól”): rúd 0,9 → 1,7 m,
               toldó 0,8 → 1,45 m (átlósan fut a kézhez, a markolat a test mellett van, így a teljes karhossz jut a tolásra), és a teljes kormánykitéréshez
               kisebb rúdszög kell (12°) – a markolatot kb. 35 cm-rel kell eltolni/meghúzni a végállásig. */
            /* 2026-11-12 00:42 (tulajdonos: „a vitorlásverseny használhatatlan, rosszabb, mint valaha – a rúd jó helyen volt, csináld vissza úgy, ahogy volt; a lényeg:
               a kezem egy normál mozdulatával végállásig tudjam tolni, ne essek ki a székből, ne kelljen lépnem”): a rúd és a toldó VISSZA az eredeti méretre (0,9 / 0,8 m),
               és a kormányzás már nem a rúd geometriájából jön, hanem a KÉZ ÚTJÁBÓL: a megfogástól számítva 28 cm oldalra = teljes kitérés (TIL.REACH). */
            /* 2026-11-12 00:50 (tulajdonos: „ha balra tolom a rudat, a toldó ráhajlik a kormányra és becsukódik ahelyett, hogy kormányozna – a toldó csak látszatra legyen toldó,
               a viselkedése a kormány MEREV egészének része legyen; a rúd legyen rövidebb, ott legyen a vége, ahol az én vonalam kezdődik, inkább picit hátrébb”):
               a toldó mereven áll a rúdhoz képest (nem csuklik), az egész együtt fordul; a forgáspont hátrébb került, a rúd 0,68 m, a vége a kormányos vonala mögött 5 cm-rel;
               a látszó elfordulás ±21° (TMAX), így a markolat nagyjából a kezeddel együtt megy a 28 cm-es úton. */
            /* 2026-11-12 01:14 (tulajdonos, a friss változat kipróbálása után, a közvetítés mellett): „nagyon rövid a rúd, amiben kapaszkodhatok, ezért most is nehezen tudom balra eltolni.
               A rudat mellkasnál szokták fogni, és nem is a végét, hanem kicsit beljebb; teljesen behúzva koppanásig fordul, ennyire kitolva megint teljes fordulat – ehhez igazítsd a rudat.”
               → a toldó a rúd végétől a kormányos MELLKASA ELÉ ér (mellmagasság, kb. 36 cm-rel a test előtt), és azon 30 cm-rel túlnyúlik – így nem a végét, hanem beljebb fogod;
                 a fogórész hosszú (60 cm), vastag markolat. A kormányzás a toldó TENGELYE mentén történő tolás/húzás: a mellkastól eltolva (a hajó közepe felé) jobbra, behúzva balra fordul;
                 a semleges helyzet a mellkas előtt van, onnan mindkét irányba 26 cm a végállás. A merev toldó a kezeddel együtt mozdul (látszó elfordulás ±14°). */
            var TIL = new VrTil { TL = .68, EL = .8, TMAX = .25, REACH = .15, pz = hs.z - 1.35, py = deckY + .62, ty = deckY + .76 };
            {
                var tip = new THREE.Vector3(0, TIL.ty, TIL.pz + TIL.TL); var chest = new THREE.Vector3(-(hs.hb - .74), deckY + 1.12, hs.z - .62 + .36)   /* 2026-11-12 01:34: 8 cm-rel lejjebb (a tulajdonos: „5–10 centivel állítsuk lejjebb az egészet, kényelmesebb”) */;
                var d = chest.clone().sub(tip); TIL.EL = d.length() + .3; TIL.restV = d.normalize(); TIL.ax = new THREE.Vector3(-d.x, 0, -d.z).normalize();
            }
            {
                var wood = std(new THREE.MatParams { color = "#8a5326", roughness = .38 }); var til = new THREE.Group(); G.add(til); til.position.set(0, TIL.py, TIL.pz);
                var stock = mesh(new THREE.CylinderGeometry(.045, .055, .62, 16), chrome, til); stock.position.y = -.31;
                var headB = mesh(new THREE.BoxGeometry(.12, .1, .2), chrome, til); headB.position.set(0, .01, .04);
                var (gt, mt) = rodGeom(new THREE.Vector3(0, .02, .08), new THREE.Vector3(0, .14, TIL.TL), .03, 12); mesh(gt, wood, til).applyMatrix4(mt);
                var (gt2, mt2) = rodGeom(new THREE.Vector3(0, .02, .08), new THREE.Vector3(0, .07, .45), .04, 12); mesh(gt2, wood, til).applyMatrix4(mt2);   /* a tövénél vastagabb */
                var jt = mesh(new THREE.SphereGeometry(.034, 14, 10), chrome, til); jt.position.set(0, .14, TIL.TL);
                var ext = new THREE.Group(); G.add(ext);
                var tube = mesh(new THREE.CylinderGeometry(.014, .014, TIL.EL - .6, 10), carbon, ext); tube.rotation.x = JsMath.PI / 2; tube.position.z = (TIL.EL - .6) / 2;
                var gripM = std(new THREE.MatParams { color = "#2a2d33", roughness = .8, emissive = new THREE.Color("#ffd166"), emissiveIntensity = 0 });
                var grip = mesh(new THREE.CylinderGeometry(.023, .023, .6, 14), gripM, ext); grip.rotation.x = JsMath.PI / 2; grip.position.z = TIL.EL - .3; grip.userData["noBake"] = true;
                var ball = mesh(new THREE.SphereGeometry(.03, 14, 10), gripM, ext); ball.position.z = TIL.EL + .01; ball.userData["noBake"] = true;
                TIL.til = til; TIL.ext = ext; TIL.gripM = gripM; TIL.rest = TIL.restV.clone(); TIL.end = new THREE.Vector3(); til.visible = ext.visible = false;
            }
            /* utazósín (traveller) a kerekek előtt, keresztben; rajta a kocsi, a főszkóta felfut a bumra */
            double tz = hs.z + 2.25; var trav = mesh(new THREE.BoxGeometry(2 * (sh(.2).hb - .5), .06, .12), grey, G); trav.position.set(0, sh(.2).y + .05, tz);
            var car = mesh(new THREE.BoxGeometry(.24, .1, .16), carbon, G); car.position.set(0, sh(.2).y + .12, tz);
            /* csörlők: fő génuacsörlők a perem mentén a kerekek előtt, szkótacsörlők, kurblis „daráló” talapzat középen */
            Action<double, double, double, double> winch = (x, y, z, r) => { var d = mesh(new THREE.CylinderGeometry(r * .78, r, r * 1.3, 28), chrome, G); d.position.set(x, y + r * .65, z); var t2 = mesh(new THREE.CylinderGeometry(r * .55, r * .72, r * .5, 24), carbon, G); t2.position.set(x, y + r * 1.55, z); d.castShadow = true; };
            foreach (double sd in new double[] { -1, 1 })
            {
                var s1 = sh(.28); var s2 = sh(.22); winch(sd * (s1.hb - .3), s1.y, s1.z, .16); winch(sd * (s2.hb - .35), s2.y, s2.z, .12); winch(sd * (sh(.17).hb - .32), sh(.17).y, sh(.17).z, .1);
                /* szkótakötél-tekercsek a csörlők mellett */
                var coil = mesh(new THREE.TorusGeometry(.14, .03, 6, 18), std(new THREE.MatParams { color = sd > 0 ? "#d61f26" : "#1f5fa8", roughness = .9 }), G); coil.rotation.x = JsMath.PI / 2; coil.position.set(sd * (s1.hb - .7), s1.y + .03, s1.z - .4);
            }
            { var s3 = sh(.25); var gp = mesh(new THREE.CylinderGeometry(.1, .14, .8, 14), carbon, G); gp.position.set(0, s3.y + .4, s3.z); foreach (double sd in new double[] { -1, 1 }) { var hdl = mesh(new THREE.BoxGeometry(.04, .04, .26), chrome, G); hdl.position.set(sd * .14, s3.y + .82, s3.z); } }
            /* korlát: oszlopok a fedélzet szélén és két sor drótkorlát, a tatnál nyitott (versenyhajó) */
            {
                var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                var posts = new List<(THREE.Vector3, THREE.Vector3, double)>(); for (double u = .05; u <= .9; u += .085) { var s = sh(u); foreach (double sd in new double[] { -1, 1 }) { var b = new THREE.Vector3(sd * (s.hb - .1), s.y - .05, s.z); var t2 = b.clone(); t2.y += .72; posts.push((b, t2, sd)); parts.push(rodGeom(b, t2, .018, 8)); } }
                foreach (double sd in new double[] { -1, 1 }) { var ps = posts.filter((p) => p.Item3 == sd); for (int i = 0; i < ps.Count - 1; i++) foreach (double h in new double[] { .72, .38 }) parts.push(rodGeom(ps[i].Item1.clone().setY(ps[i].Item1.y + h), ps[i + 1].Item1.clone().setY(ps[i + 1].Item1.y + h), .006, 4)); }
                mesh(mergeGeoms(parts), chrome, G);
            }
            /* hátsó navigációs fény, fedélzeti lámpák, a tükör „ZEPHYR · HUN 27” felirata */
            var lampM = std(new THREE.MatParams { color = "#fff6dd", emissive = new THREE.Color("#ffe2a0"), emissiveIntensity = .3 }); foreach (double sd in new double[] { -1, 1 }) { var l = mesh(new THREE.SphereGeometry(.03, 8, 6), lampM, G); l.position.set(sd * (sh(.02).hb - .15), sh(.02).y + .02, sh(.02).z + .06); }
            /* A TAT (tükör) – modern versenyjacht: lehajtható fürdőplató tíkkal és létrával, a tükrön a hajó neve és honi kikötője,
               két rozsdamentes tatkorlát (pushpit) a negyedeken, rajtuk patkó-mentőöv és MOB-jelzőbója, zászlórúd a magyar lobogóval */
            {
                var s0 = sh(0); double z0 = s0.z, hb0 = s0.hb, yT = s0.y - .07 * VR_SC, yW = -.05;
                var nameT = canvasTex(1024, 256, (gg, w, h) => { gg.clearRect(0, 0, w, h); gg.textAlign = "center"; gg.fillStyle = "#f3d27a"; gg.font = "italic 900 132px Georgia, serif"; gg.fillText("Zephyr", w / 2, 140);
                    gg.fillStyle = "#ffffff"; gg.font = "700 46px system-ui, sans-serif"; gg.fillText("Z A M Á R D I   ·   H U N  27", w / 2, 222); });
                var nm = mesh(new THREE.PlaneGeometry(2.1, .52), basic(new THREE.MatParams { map = nameT, transparent = true, depthWrite = false }), G); nm.position.set(0, yT - .48, z0 - .012); nm.rotation.y = JsMath.PI;
                /* fürdőplató: a tükör aljából kihajtott tíklap, alatta sötét perem, két hidraulika-kar */
                double pw = 2 * hb0 * .82, pd = .62, py = yW + .32;
                var plat = mesh(new THREE.BoxGeometry(pw, .07, pd), teak, G); plat.position.set(0, py, z0 - pd / 2 + .02); plat.receiveShadow = true;
                var lip = mesh(new THREE.BoxGeometry(pw + .02, .1, .04), carbon, G); lip.position.set(0, py - .02, z0 - pd + .01);
                mesh(mergeGeoms(new List<double> { -1, 1 }.map((sd) => rodGeom(new THREE.Vector3(sd * pw * .4, py - .03, z0 - pd + .1), new THREE.Vector3(sd * pw * .36, yT - .55, z0 - .02), .025, 8))), chrome, G);
                /* fürdőlétra a plató jobb szélén, a vízbe ér */
                {
                    double lx = pw * .3; var lp = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                    foreach (double k in new double[] { -1, 1 }) lp.push(rodGeom(new THREE.Vector3(lx + k * .17, py + .02, z0 - pd + .04), new THREE.Vector3(lx + k * .17, yW - .55, z0 - pd - .12), .016, 8));
                    for (int i = 0; i < 4; i++) { double f = i / 3.0, yy = py - .12 - f * .62, zz = z0 - pd + .02 - f * .14; lp.push(rodGeom(new THREE.Vector3(lx - .17, yy, zz), new THREE.Vector3(lx + .17, yy, zz), .014, 6)); }
                    mesh(mergeGeoms(lp), chrome, G);
                }
                /* tatkorlát (pushpit): a negyedeken 3-3 oszlop, felső és középső cső, középen nyitott (be lehet lépni a platóra) */
                var pp = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); double top = .74;
                foreach (double sd in new double[] { -1, 1 })
                {
                    var A = new THREE.Vector3(sd * (sh(.06).hb - .1), sh(.06).y - .05, sh(.06).z); var B = new THREE.Vector3(sd * (hb0 - .12), yT, z0 + .1); var C = new THREE.Vector3(sd * hb0 * .45, yT, z0 + .08);
                    foreach (var v in new[] { A, B, C }) pp.push(rodGeom(v, v.clone().setY(v.y + top), .02, 8));
                    foreach (double hh in new double[] { top, top * .5 }) { var a = A.clone().setY(A.y + hh); var b = B.clone().setY(B.y + hh); var c = C.clone().setY(C.y + hh); var m = b.clone().lerp(c, .5); m.z -= .06; pp.push(rodGeom(a, b, .02, 8), rodGeom(b, m, .02, 8), rodGeom(m, c, .02, 8)); }
                }
                mesh(mergeGeoms(pp), chrome, G);
                /* patkó-mentőöv a jobb oldali tatkorláton, mellette a MOB-bója (narancs rúd, zászlócska) */
                {
                    var ring = new THREE.Group(); G.add(ring); ring.position.set(hb0 - .32, yT + top * .72, z0 + .02);
                    var hs2 = mesh(new THREE.TorusGeometry(.21, .065, 10, 24, JsMath.PI * 1.55), std(new THREE.MatParams { color = "#ff6a1a", roughness = .8 }), ring); hs2.rotation.z = -JsMath.PI * .5 - JsMath.PI * .225;
                    foreach (double x in new double[] { -.12, .12 }) { var st2 = mesh(new THREE.BoxGeometry(.035, .14, .14), std(new THREE.MatParams { color = "#f3f3f3", roughness = .6 }), ring); st2.position.set(x, -.12, 0); }
                    var mob = mesh(new THREE.CylinderGeometry(.03, .03, 1.7, 10), std(new THREE.MatParams { color = "#ff7a1a", roughness = .6 }), G); mob.position.set(hb0 - .62, yT + .7, z0 + .05);
                    var fl = mesh(new THREE.PlaneGeometry(.26, .18), basic(new THREE.MatParams { color = "#ff3b1a", side = THREE.DoubleSide }), G); fl.position.set(hb0 - .62 + .13, yT + 1.45, z0 + .05); VRR["mobFlag"] = fl;
                }
                /* zászlórúd a bal negyeden, magyar lobogóval (a szélben lebeg – a vrTick mozgatja) */
                {
                    double fx = -(hb0 - .42), fz = z0 + .06;
                    var pole = mesh(new THREE.CylinderGeometry(.018, .022, 1.15, 10), teak, G); pole.position.set(fx, yT + top + .5, fz); pole.rotation.x = -.35;
                    var fT = canvasTex(96, 64, (gg, w, h) => { gg.fillStyle = "#cd2a3e"; gg.fillRect(0, 0, w, h / 3); gg.fillStyle = "#ffffff"; gg.fillRect(0, h / 3, w, h / 3); gg.fillStyle = "#436f4d"; gg.fillRect(0, h * 2 / 3, w, h / 3); });
                    var fg = new THREE.PlaneGeometry(.6, .4, 8, 1); fg.translate(.3, 0, 0);
                    var flag = mesh(fg, std(new THREE.MatParams { map = fT, side = THREE.DoubleSide, roughness = .9 }), G); flag.position.set(fx, yT + top + .95, fz - .18); flag.rotation.y = JsMath.PI / 2;
                    VRR["ensign"] = flag; flag.userData["base"] = (float[])fg.attributes.position.array.Clone();
                }
            }
            /* a legénység: négy trimmelő a szél felőli oldalon (térdelve, kötéllel a kezükben) – átülnek forduláskor */
            var crew = new List<VrCrew>();
            var skin = std(new THREE.MatParams { color = "#d9a988", roughness = .7 }); var ropeM = std(new THREE.MatParams { color = "#e8e2cf", roughness = .9 });
            /* 2026-11-12 10:00 (tulajdonos: „a bábukat teljesen emberszerűvé tudnád varázsolni – lobog a hajuk a szélben, meg társai?”): a legénység emberi arányú alakok –
               arc (szem, szemöldök, orr, száj, fül), különböző bőr- és hajszín, hosszú lobogó haj / lófarok / rövid haj / sapka, napszemüveg, mentőmellény csatokkal, galléros
               vitorlásdzseki, könyökben hajló kar kézfejjel, ülő láb térddel, cipővel; a haj és a dzseki gallérja a látszólagos szélben lobog, a fej körbenéz, a törzs a dőléssel
               kihajol, a kezek a szkótát húzzák-engedik. */
            var CREWDEF = new[] {
                new { u = .3, vest = "#e3262a", vk = "rb", skin = "#e0b08f", hair = "#3a2414", style = "long", cap = false, shades = true },
                new { u = .38, vest = "#f2b01e", vk = "yb", skin = "#c98f6b", hair = "#15110e", style = "short", cap = true, shades = false },
                new { u = .47, vest = "#f2b01e", vk = "yb", skin = "#ecc3a3", hair = "#c9a55a", style = "pony", cap = false, shades = false },
                new { u = .56, vest = "#e3262a", vk = "rb", skin = "#d6a37e", hair = "#6b4a2a", style = "short", cap = false, shades = true } };
            foreach (var d in CREWDEF)
            {
                var g2 = new THREE.Group(); G.add(g2); double u = d.u;
                var skin2 = std(new THREE.MatParams { color = d.skin, roughness = .7 }); var v = std(new THREE.MatParams { color = d.vest, roughness = .75 }); var jk = std(new THREE.MatParams { color = "#1d2229", roughness = .8 }); var hairM = std(new THREE.MatParams { color = d.hair, roughness = .9, side = THREE.DoubleSide }); var trous = std(new THREE.MatParams { color = "#20252c", roughness = .85 }); var shoeM = std(new THREE.MatParams { color = "#f2f2ee", roughness = .6 }); var darkM = std(new THREE.MatParams { color = "#0d0f12", roughness = .2, metalness = .5 });
                var up = new THREE.Group(); g2.add(up); up.position.y = .3;   /* felsőtest: a csípőnél hajlik (kihajolás) */
                /* törzs: csípő, derék, mellkas, váll – nem egyetlen kapszula */
                {
                    var hip = mesh(new THREE.SphereGeometry(.17, 14, 10), trous, g2); hip.scale.set(1.05, .7, .9); hip.position.y = .3;
                    var waist = mesh(new THREE.CylinderGeometry(.15, .16, .2, 14), jk, up); waist.scale.z = .8; waist.position.y = .12;
                    var chest = mesh(new THREE.CylinderGeometry(.19, .155, .26, 14), jk, up); chest.scale.z = .78; chest.position.y = .34;
                    var shl = mesh(new THREE.SphereGeometry(.2, 14, 10), jk, up); shl.scale.set(1.08, .42, .72); shl.position.y = .48;   // (JS: sh – a külső sh miatt átnevezve)
                    /* mentőmellény: elöl-hátul párnázott, vállpánttal, két csattal, fényvisszaverő csíkkal */
                    /* 2026-11-12 10:13 (tulajdonos: „a versenyzőkön ZEPHYR mellény van, piros-fekete és sárga-fekete változatban – ezeket mi gyártjuk, a reklám legyen jól jelezve”):
                       a Zephyr Wave 50N sportmellény a saját termékfotóiból (zephyr-mentomelleny repo: wave-rb, wave-yb, hatoldal, logo): fekete habtest, elöl a V alakú színes betét
                       a ZEPHYR felirattal, fekete öv csattal; a háton nagy, fehér ZEPHYR-logó. */
                    var foamM = std(new THREE.MatParams { color = "#17181b", roughness = .85 });
                    var vf = mesh(new THREE.BoxGeometry(.36, .4, .1), foamM, up); vf.position.set(0, .32, .09); var vb = mesh(new THREE.BoxGeometry(.36, .42, .09), foamM, up); vb.position.set(0, .33, -.09);
                    foreach (double sd in new double[] { -1, 1 }) { var st = mesh(new THREE.BoxGeometry(.09, .05, .26), foamM, up); st.position.set(sd * .12, .51, 0); }
                    Func<double, double, double, THREE.BufferGeometry> shell = (w, h, bend) => { var pg = new THREE.PlaneGeometry(w, h, 10, 1); var P = pg.attributes.position; for (int i = 0; i < P.count; i++) P.setZ(i, -bend * P.getX(i) * P.getX(i)); pg.computeVertexNormals(); return pg; };
                    var VT = VRR.Get<JsObj>("_vestT"); if (VT == null) { VT = new JsObj(); VRR["_vestT"] = VT; }
                    Func<string, THREE.Texture> tex = (n) => { if (VT[n] == null) { var t = new THREE.TextureLoader().load("img/melleny/" + n + ".webp"); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; VT[n] = t; } return VT.Get<THREE.Texture>(n); };
                    var fr = mesh(shell(.46, .585, 1.7), new THREE.MeshBasicMaterial(new THREE.MatParams { map = tex("wave-" + d.vk), alphaTest = .45, side = THREE.DoubleSide }), up); fr.position.set(0, .33, .152); fr.userData["noBake"] = true;
                    var bk = mesh(shell(.47, .575, 1.5), new THREE.MeshBasicMaterial(new THREE.MatParams { map = tex("hatoldal"), alphaTest = .45, side = THREE.DoubleSide }), up); bk.position.set(0, .33, -.142); bk.rotation.y = JsMath.PI; bk.userData["noBake"] = true;
                    if (VT["logoW"] == null)
                    {
                        var cv = document.createElement("canvas"); cv.width = 512; cv.height = 160; var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; VT["logoW"] = t; var im = new Image();
                        im.onload = () => { var g = cv.getContext("2d"); g.clearRect(0, 0, 512, 160); g.drawImage(im, 6, 4, 500, 151); g.globalCompositeOperation = "source-in"; g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 160); g.globalCompositeOperation = "source-over"; t.needsUpdate = true; };
                        im.src = "img/melleny/logo.webp";
                    }
                    var lg = mesh(shell(.3, .094, 1.5), new THREE.MeshBasicMaterial(new THREE.MatParams { map = VT.Get<THREE.Texture>("logoW"), transparent = true, depthWrite = false, side = THREE.DoubleSide }), up); lg.position.set(0, .4, -.152); lg.rotation.y = JsMath.PI; lg.userData["noBake"] = true; lg.renderOrder = 2;
                }
                /* nyak, fej, arc */
                var neck = mesh(new THREE.CylinderGeometry(.05, .058, .1, 10), skin2, up); neck.position.y = .59;
                var hg = new THREE.Group(); up.add(hg); hg.position.y = .72;
                {
                    var head = mesh(new THREE.SphereGeometry(.115, 18, 14), skin2, hg); head.scale.set(.92, 1.08, 1);
                    var jaw = mesh(new THREE.SphereGeometry(.085, 12, 10), skin2, hg); jaw.scale.set(.95, .8, .9); jaw.position.set(0, -.06, .025);
                    var nose = mesh(new THREE.ConeGeometry(.02, .05, 8), skin2, hg); nose.rotation.x = JsMath.PI / 2 - .35; nose.position.set(0, -.005, .118);
                    foreach (double sd in new double[] { -1, 1 })
                    {
                        var ear = mesh(new THREE.SphereGeometry(.028, 8, 6), skin2, hg); ear.scale.set(.5, 1, .8); ear.position.set(sd * .108, .0, 0);
                        if (!d.shades)
                        {
                            var ey = mesh(new THREE.SphereGeometry(.013, 10, 8), std(new THREE.MatParams { color = "#f6f6f2", roughness = .3 }), hg); ey.scale.set(1.25, .8, .6); ey.position.set(sd * .042, .022, .094); var pu = mesh(new THREE.SphereGeometry(.0065, 8, 6), darkM, hg); pu.position.set(sd * .043, .022, .101);
                            var br = mesh(new THREE.BoxGeometry(.04, .008, .012), hairM, hg); br.position.set(sd * .043, .05, .104); br.rotation.z = -sd * .12;
                        }
                    }
                    var mouth = mesh(new THREE.BoxGeometry(.045, .009, .01), std(new THREE.MatParams { color = "#9b4a44", roughness = .6 }), hg); mouth.position.set(0, -.058, .098);
                    if (d.shades) { var sg = mesh(new THREE.BoxGeometry(.17, .04, .025), darkM, hg); sg.position.set(0, .022, .105); foreach (double sd in new double[] { -1, 1 }) { var tm = mesh(new THREE.BoxGeometry(.008, .012, .11), darkM, hg); tm.position.set(sd * .088, .024, .05); } }
                    /* haj: fejtető + (stílus szerint) lobogó tincsek */
                    var scalp = mesh(new THREE.SphereGeometry(.122, 16, 10, 0, TAU, 0, JsMath.PI * .56), hairM, hg); scalp.scale.set(.95, 1.06, 1.04); scalp.position.set(0, .012, -.012); scalp.rotation.x = -.28;
                    if (d.cap) { var cp = mesh(new THREE.SphereGeometry(.128, 16, 8, 0, TAU, 0, JsMath.PI / 2), std(new THREE.MatParams { color = "#ffffff", roughness = .7 }), hg); cp.position.y = .03; var vz = mesh(new THREE.BoxGeometry(.15, .012, .11), std(new THREE.MatParams { color = "#0b2f5e" }), hg); vz.position.set(0, .04, .15); vz.rotation.x = .12; }
                }
                var strands = new List<VrStrand>();
                {
                    Action<double, double, double, double, double, double> mk = (x, y, z, len, w, th) => { var sg = new THREE.BoxGeometry(w, th, len, 1, 1, 5); var P = sg.attributes.position; for (int i = 0; i < P.count; i++) { double zz = P.getZ(i) + len / 2, q = zz / len; P.setZ(i, zz); P.setX(i, P.getX(i) * (1 - .55 * q)); } sg.computeVertexNormals(); var m2 = mesh(sg, hairM, hg); m2.position.set(x, y, z); m2.userData["noBake"] = true; strands.push(new VrStrand { m = m2, len = len, ph = rand() * 9, k = .6 + rand() * .8 }); };
                    /* 2026-11-15: a lófarok és a hosszú haj élethű, tagoltan hajló tincsekből (05z vrHairBuild) – a merev „szalmaszálak” helyett */
                    if (d.style == "long") { /* (a tincsek a vrHairBuild-ben) */ }
                    else if (d.style == "pony") { var tie = mesh(new THREE.TorusGeometry(.022, .008, 6, 12), std(new THREE.MatParams { color = "#e5262f" }), hg); tie.position.set(0, .05, -.118); }
                    else for (int q = 0; q < 7; q++) { double a = ((double)q / 6 - .5) * 2.4; mk(JsMath.sin(a) * .09, .1 - JsMath.abs(JsMath.sin(a)) * .03, -JsMath.cos(a) * .06 - .02, .07 + rand() * .04, .035, .01); }
                }
                /* dzsekigallér, ami a szélben lebben */
                var collar = mesh(new THREE.BoxGeometry(.2, .07, .012), jk, up); collar.position.set(0, .6, -.085); collar.userData["noBake"] = true;
                /* karok: felkar – könyök – alkar – kézfej (a váll és a könyök külön forog) */
                var arms = new List<double> { -1, 1 }.map((sd) =>
                {
                    var shd = new THREE.Group(); up.add(shd); shd.position.set(sd * .2, .46, .02);
                    var ua = mesh(new THREE.CapsuleGeometry(.05, .2, 3, 8), jk, shd); ua.position.y = -.13; var el = new THREE.Group(); shd.add(el); el.position.y = -.27;
                    var fa = mesh(new THREE.CapsuleGeometry(.042, .2, 3, 8), jk, el); fa.position.y = -.12; var cuff = mesh(new THREE.CylinderGeometry(.045, .045, .03, 10), v, el); cuff.position.y = -.235;
                    var hand = mesh(new THREE.SphereGeometry(.045, 10, 8), skin2, el); hand.scale.set(.85, 1.15, .6); hand.position.y = -.285;
                    var th = mesh(new THREE.CapsuleGeometry(.012, .03, 2, 6), skin2, el); th.position.set(-sd * .03, -.27, .02); th.rotation.z = sd * .7;
                    shd.rotation.set(-.5, 0, sd * .12); el.rotation.x = -.9; return new VrArm { shd = shd, el = el, sd = sd };
                });
                /* lábak: comb előre, térd, lábszár le, cipő */
                foreach (double sd in new double[] { -1, 1 })
                {
                    var th2 = mesh(new THREE.CapsuleGeometry(.075, .3, 3, 8), trous, g2); th2.rotation.x = JsMath.PI / 2; th2.position.set(sd * .09, .27, .2);
                    var kn = mesh(new THREE.SphereGeometry(.078, 10, 8), trous, g2); kn.position.set(sd * .09, .27, .4); var shn = mesh(new THREE.CapsuleGeometry(.062, .28, 3, 8), trous, g2); shn.position.set(sd * .09, .08, .43); shn.rotation.x = .12;
                    var shoe = mesh(new THREE.BoxGeometry(.09, .06, .2), shoeM, g2); shoe.position.set(sd * .09, -.1, .49);
                }
                /* a kezében a szkótakötél: a két kéz között, onnan le a fedélzeti csigához */
                var rope = mesh(mergeGeoms(JsArray.of(rodGeom(new THREE.Vector3(-.18, .42, .45), new THREE.Vector3(.18, .42, .45), .012, 5), rodGeom(new THREE.Vector3(.18, .42, .45), new THREE.Vector3(.05, -.02, .95), .012, 5), rodGeom(new THREE.Vector3(-.18, .42, .45), new THREE.Vector3(-.3, .3, .2), .012, 5))), ropeM, g2);
                object hair = null; try { hair = vrHairBuild(hg, d.style, d.hair); } catch (Exception e) { console.warn("haj", e); }
                crew.push(new VrCrew { g = g2, u = u, up = up, hg = hg, strands = strands, hair = hair, collar = collar, arms = arms, ph = rand() * 9 });
            }
            return new VrCk { G = G, wheels = wheels, tiller = TIL, instT = instT, chartT = chartT, deckY = deckY, helm = new THREE.Vector3(hs.hb - .74, deckY, hs.z - .62), crew = crew, sh = sh };
        }

        /* --------------------------------------------------------------- felépítés */
        /* ================= KISÜTÖTT FÉNY A VERSENYHAJÓKON (2026-11-11) =================
           A hajók eddig képpontonként, élőben számolt világítással rajzolódtak (lakkréteges „fizikai” anyagok) – ez a Quest 2-nek és a telefonnak a legdrágább munka.
           Itt a kész hajó minden álló alkatrészére EGYSZER, építéskor kiszámoljuk a fényt (égbolt + talajfény + nap a felületi normális szerint), és csúcsszínként
           ráírjuk; futás közben már csak a kész felületet rakja ki a gép (MeshBasicMaterial). A fényes részek (lakkozott test, króm, karbon) „matcap” anyagot kapnak:
           egy kész fényképszerű gömbkép adja a csillogást, szintén élő fényszámítás nélkül. Áttetsző és világító (kijelző) anyagokhoz nem nyúlunk.
           Kikapcsolás összehasonlításhoz: localStorage "zephyr-bake" = "0". */
        public static readonly VrBakeState VRB = new VrBakeState();
        public static THREE.Texture vrMatcap(string kind)
        {
            if (VRB.mc.get(kind) != null) return VRB.mc[kind];
            var c = document.createElement("canvas"); c.width = c.height = 256; var g = c.getContext("2d");
            g.fillStyle = "#000"; g.fillRect(0, 0, 256, 256);
            if (kind == "chrome") { var v = g.createLinearGradient(0, 8, 0, 248); foreach (var (p, col) in new (double, string)[] { (0, "#f4fbff"), (.3, "#bcd7ea"), (.47, "#f8fbfd"), (.5, "#4d5a66"), (.56, "#2a333c"), (.8, "#8d7f6b"), (1, "#d9cdb8") }) v.addColorStop(p, col); g.fillStyle = v; }
            else if (kind == "gloss") { var v = g.createLinearGradient(0, 8, 0, 248); foreach (var (p, col) in new (double, string)[] { (0, "#ffffff"), (.22, "#e9eef2"), (.5, "#b9c0c7"), (.62, "#8c949c"), (1, "#6e767e") }) v.addColorStop(p, col); g.fillStyle = v; }
            else { var v = g.createLinearGradient(0, 8, 0, 248); foreach (var (p, col) in new (double, string)[] { (0, "#f7f7f7"), (.5, "#b4b4b4"), (1, "#7c7c7c") }) v.addColorStop(p, col); g.fillStyle = v; }
            g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
            var hl = g.createRadialGradient(84, 70, 2, 84, 70, kind == "soft" ? 110 : 62); hl.addColorStop(0, kind == "chrome" ? "rgba(255,255,255,1)" : kind == "gloss" ? "rgba(255,255,255,.95)" : "rgba(255,255,255,.35)"); hl.addColorStop(1, "rgba(255,255,255,0)"); g.globalCompositeOperation = "lighter"; g.fillStyle = hl; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
            if (kind != "soft") { var h2 = g.createRadialGradient(176, 196, 2, 176, 196, 60); h2.addColorStop(0, "rgba(160,200,235,.35)"); h2.addColorStop(1, "rgba(160,200,235,0)"); g.fillStyle = h2; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); }
            var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; W.Get<List<object>>("disposables").push(t); VRB.mc[kind] = t; return t;
        }

        public static double vrBake(THREE.Object3D root)
        {
            try { if (localStorage.getItem("zephyr-bake") == "0") return 0; } catch (Exception) { }
            var sun = new THREE.Vector3(.38, .82, .42).normalize(); var n = new THREE.Vector3(); var nm = new THREE.Matrix3(); var done = new HashSet<string>(); int cnt = 0;
            root.updateMatrixWorld(true);
            root.traverse((o) =>
            {
                if (!o.isMesh || o.isSkinnedMesh || (o.userData != null && o.userData.truthy("noBake"))) return; var m = o.material;
                if (m == null || !m.isMeshStandardMaterial || m.transparent || m.opacity < 1) return;
                if (m.side == THREE.DoubleSide && m.metalness < .6 && !(m.clearcoat > 0)) return;   /* vitorlák, zászlók: mozgó, kétoldalas felületek – ezek maradnak élő fényben, hogy ne szürküljenek be */
                if (m.emissive != null && m.emissiveIntensity > 0 && (m.emissive.r + m.emissive.g + m.emissive.b) > .02) return;   /* kijelzők, világító részek maradnak */
                var g = o.geometry; if (g == null || g.attributes.position == null || g.attributes.normal == null) return;
                string shiny = m.metalness >= .6 ? "chrome" : (m.clearcoat > 0 || m.roughness <= .36) ? "gloss" : null;
                string key = m.uuid + "|" + (shiny ?? "b"); var nmat = VRB.mats.get(key);
                if (nmat == null)
                {
                    var bas = new THREE.MatParams { color = m.color.clone(), map = m.map ?? null, side = m.side, alphaTest = or_(m.alphaTest, 0), vertexColors = shiny != null ? m.vertexColors : true };
                    if (shiny != null) bas.matcap = vrMatcap(shiny);
                    nmat = shiny != null ? (THREE.Material)new THREE.MeshMatcapMaterial(bas) : new THREE.MeshBasicMaterial(bas);
                    if (shiny == "chrome") nmat.color.lerp(new THREE.Color("#ffffff"), .35);
                    if (shiny == null) { double lum = nmat.color.r * .3 + nmat.color.g * .55 + nmat.color.b * .15; if (lum < .035 && nmat.map == null) nmat.color.lerp(new THREE.Color(.07, .08, .1), .75); }   /* a koromfekete alkatrész szemüvegben lapos „lyuk” volt – sötétszürke lesz, így látszik rajta az árnyalás */
                    W.Get<List<object>>("disposables").push(nmat); VRB.mats.set(key, nmat);
                }
                if (shiny == null && !done.has(g.uuid))
                {
                    done.add(g.uuid);
                    var N = g.attributes.normal; int cnt2 = N.count; var had = m.vertexColors && g.attributes.color != null ? g.attributes.color : null; var col = new float[cnt2 * 3]; var P = g.attributes.position; nm.getNormalMatrix(o.matrixWorld);
                    g.computeBoundingBox(); var bb = g.boundingBox; double hy = JsMath.max(.001, bb.max.y - bb.min.y);
                    for (int i = 0; i < cnt2; i++)
                    {
                        n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); if (m.side == THREE.DoubleSide && n.y < -.2) n.multiplyScalar(-1);
                        double hemi = .62 + .30 * (n.y * .5 + .5), d = JsMath.max(0, n.dot(sun)) * .46, ao = .92 + .08 * JsMath.min(1, (P.getY(i) - bb.min.y) / hy), L = JsMath.min(1.3, (hemi + d) * ao);
                        col[i * 3] = (float)(L * (had != null ? had.getX(i) : 1)); col[i * 3 + 1] = (float)(L * 1.0 * (had != null ? had.getY(i) : 1)); col[i * 3 + 2] = (float)(L * 1.02 * (had != null ? had.getZ(i) : 1));
                    }
                    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
                }
                o.material = nmat; o.castShadow = false; o.receiveShadow = false; cnt++;
            });
            root.traverse((o) => { if (o.userData != null && o.userData["bakeSails"] is Action bs) { try { bs(); cnt++; } catch (Exception) { } } });   /* a vitorlák is kisütve */
            return cnt;
        }

        public static JsObj buildVRace()
        {
            var root = W.Get<THREE.Object3D>("root");
            var disp = W.Get<List<object>>("disposables");
            JsObject.assign(VRR, JsObj.of("grab", null, "wHover", false, "crewSide", null, "lastSide", 0.0, "podium", null, "helpL", null, "msgL", null, "lblAr", 0.0, "cal", null, "calDrop", null, "calLift", null, "calR", null, "calB", null, "calAuto", false, "calResume", false));   /* 2026-11-16: a régi bemérés (más világ / helyszín) nem öröklődik – minden futam elején újra bemérünk (05zd) */   /* (az előző megnyitás átmeneti állapota ne maradjon meg; a futam száma igen) */
            vrClassPre();
            var far = new THREE.Group(); var env = new THREE.Group(); root.add(far); root.add(env); VRR["far"] = far; VRR["env"] = env;
            var oldSky = makeSky(far); vrShoresBuild(far);
            var water = makeRaceWater(env, null); VRR["water"] = water;   /* 2026-11-15: VÍZ 2.0 (05x) – közös hullámmodell, szélfoltok, orrhullám, Kelvin-ék */
            VRR["foto"] = makePhotoSky(far, oldSky, water);   /* valódi égfotó + a víz ezt tükrözi */
            var prof = VRR.Get<JsObj>("prof");
            var boat = makeBoat(JsObj.of("sailName", prof != null && Js.truthy(prof["name"]) ? prof.str("name") : "", "detail", 0.0, "vis", false, "crew", 0.0, "hull", "#f5f2e8", "boot", "#141d4d", "stripe", "#141d4d", "jib", "#f6f4ec", "main", "#d61f26", "num", " ", "cls", " ", "logoImg", "img/zephyr-hajo-logo.png", "reg", "H-30381", "lazyBag", "#6e1423", "nsCol", "#3f6fa6", "teakDeck", true, "spin", new List<string> { "#ffffff", "#ffffff", "#f3f3ee" }, "spinArt", true, "win", true, "fine", true, "sheetPt", new List<double> { 0, hullShape(.2).sheer + .07 + .19 / VR_SC, hullShape(.14).z + 2.25 / VR_SC }, "travHalf", hullShape(.2).hb - .55 / VR_SC));   /* 2026-11-11, a tulajdonos: a grósz (nagyvitorla) piros, a spinakker fehér, rajta az eredeti logó */
            boat.scale.setScalar(VR_SC); boat.rotation.y = JsMath.PI; root.add(boat); VRR["boat"] = boat;
            var CK2 = vrCockpit(boat); VRR["ck"] = CK2; VRR["baked"] = vrBake(boat);
            /* a felhasználó helye: a jobb oldali (styrbord) kerék mögött; a hajó orra −z felé néz (a hajó π-vel elforgatva) */
            var hp = CK2.helm.clone().multiplyScalar(1 / VR_SC); hp.x = -hp.x;   /* styrbord = a hajó helyi −x oldala */
            /* 2026-11-10: telefonon (álló képernyő, 2D) a kormánytól nézve a hajó kitakarta a pályát – ott magasabbról és hátrébbról nézünk
               (kb. 12 m-rel feljebb, 19 m-rel a kormány mögül, lefelé döntve), így a hajó kicsi, és látszik a víz, a bóják, az ellenfelek */
            bool ph2d = !T.inVR && (document.documentElement.dataset.str("device") == "phone" || window.innerHeight > window.innerWidth * 1.15);
            /* 2026-11-12 22:02 (tulajdonos, telefonos képernyőképpel: „mobilos nézetben játék közben nem látszik a hajó”): álló képernyőn a hajó a kép alsó harmadába,
               a kezelőgombok ALÁ került, a kép felét az ég töltötte ki. Most meredekebben nézünk le (37°), kicsit magasabbról és közelebbről – a hajó a kép közepén,
               a gombok fölött van, előtte látszik a víz és a pálya. */
            /* (a lefelé döntés telefonon nem érvényesül – a nézet vízszintes marad –, ezért a kamera helyével állítjuk be: alacsonyabbról és hátrébbról nézve a hajó
               a kép közepe alá, de a gombok FÖLÉ kerül) */
            double eye = T.inVR ? 0 : 1.62 + (ph2d ? 4.2 : 0), camBack = ph2d ? 25 : 0;
            if (ph2d) { try { var lc = T.cam.components.get("look-controls"); if (lc != null && lc["pitchObject"] != null) lc.Get<THREE.Object3D>("pitchObject").rotation.x = 0; } catch (Exception) { } }
            var hw = boat.localToWorld(hp.clone());
            VRR["noSigns"] = ((Func<bool>)(() => { try { return localStorage.getItem("zephyr-verseny-tablak") == "0"; } catch (Exception) { return false; } }))();
            VRR["seated"] = ((Func<bool>)(() => { try { return localStorage.getItem("zephyr-vr-ules") == "1"; } catch (Exception) { return false; } }))();
            VRR["baseY"] = -(hw.y + eye); root.position.set(-hw.x + (ph2d ? -1.1 : 0), VRR.num("baseY") - vrSeatDrop(), -hw.z - camBack); VRR["rootX"] = -hw.x + (ph2d ? -1.1 : 0); VRR["rootZ"] = -hw.z - camBack; VRR["helmL"] = hp.clone(); boat.updateMatrix(); VRR["helmRest"] = hp.clone().applyMatrix4(boat.matrix); root.updateMatrixWorld(true);   /* ülve a fedélzet 45 cm-rel lejjebb kerül – így ülve is a kerék fölött látsz */
            var cls = VRR.Get<JsObj>("cls");
            VRR["wake"] = rwWake(env, cls.str("id") == "zephyr" ? 1.25 : .45);
            /* 2026-11-15 (tulajdonos: „a felcsapódó vízpermet nagyon csúnya”): GPU-s cseppfürt- és párarészecskék a tó terében (05x: rwSprayBuild/rwSprayTick) */
            VRR["spray"] = rwSprayBuild(env);
            /* ellenfelek (ugyanakkora hajók) */
            /* 2026-11-14 22:48: VEGYES FLOTTA – a tulajdonos választása szerint mindenféle hajó indulhat (nincs hivatalos pontozás, nem kerül a ranglistára) */
            var mixC = Js.truthy(VRR["mixFleet"]) ? ((Func<List<string>>)(() => { var pool = BOAT_ORDER.filter((q) => q != cls.str("id")); for (int i = pool.Count - 1; i > 0; i--) { int j = (int)JsMath.floor(JsMath.random() * (i + 1)); var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp; } return VR_RIV.map((q, i) => pool[i % pool.Count]); }))() : null;
            VRR["riv"] = VR_RIV.map((o0, i) =>
            {
                var o = mixC != null ? JsObject.assign(new JsObj(), o0, JsObj.of("mcls", mixC[i])) : o0; var g = vrRivalModel(o, i); env.add(g); string rc = mixC != null ? mixC[i] : cls.str("id"); var wk = rwWake(env, rc == "zephyr" ? 1.15 : .45);
                var lbl = labelSprite(new List<string> { o.str("name"), mixC != null ? $"{o.str("num")} · {Js.str(BOATCLS.get(rc).sh)}" : o.str("num") }, JsObj.of("size", 4.2, "fs", 60.0, "w", 620.0)); env.add(lbl);
                return JsObj.of("o", o, "g", g, "wk", wk, "i", (double)i, "lbl", lbl, "mcls", rc, "spdK", mixC != null ? (double)BOATCLS.get(rc).spd / cls.num("spd") : 1.0);
            });
            var podium = labelSprite(new List<string> { "", "", "", "", "" }, JsObj.of("size", 2.4, "fs", 56.0, "w", 900.0)); VRR["podium"] = podium; root.add(podium); podium.visible = false;
            /* bóják, rendezőhajó, rajt-bója, a következő bója jelzőoszlopa */
            var markG = new THREE.Group(); VRR["markG"] = markG; env.add(markG);
            var cb = makeCommittee(); VRR["cb"] = cb; cb.scale.setScalar(1.2); env.add(cb);
            var cdL = labelSprite(new List<string> { "RAJT", "0:45" }, JsObj.of("size", 7.0, "fs", 70.0, "w", 640.0)); VRR["cdL"] = cdL; env.add(cdL);
            var pin = vrRaceBuoy("pin", 0, 2.0, null); VRR["pin"] = pin; pin.scale.setScalar(1.3); env.add(pin); try { vrBake(cb); vrBake(pin); } catch (Exception) { }   /* 2026-11-11: a rendezőhajó és a bóják is kisütve */
            var beamT = canvasTex(32, 256, (gg, w, h) => { var gr = gg.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, "rgba(255,209,102,.9)"); gr.addColorStop(1, "rgba(255,209,102,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, w, h); });
            var beam = mesh(new THREE.CylinderGeometry(2.4, 2.4, 60, 16, 1, true), basic(new THREE.MatParams { map = beamT, transparent = true, opacity = .5, depthWrite = false, side = THREE.DoubleSide, blending = THREE.AdditiveBlending }), env); VRR["beam"] = beam; beam.renderOrder = 5;
            var beamLbl = labelSprite(new List<string> { "1. bója", "kerüld bal kéz felől" }, JsObj.of("size", 14.0, "fs", 64.0, "w", 760.0)); VRR["beamLbl"] = beamLbl; env.add(beamLbl);
            /* kerülési nyíl a következő bója körül a vízen: az óramutatóval ellentétes ív (felülről nézve) = a bója bal kéz felől marad */
            {
                double R0 = 15; var pts = new List<THREE.Vector3>(); for (int k = 0; k <= 36; k++) { double a = k / 36.0 * JsMath.PI * 1.5; pts.push(new THREE.Vector3(R0 * JsMath.cos(a), 0, -R0 * JsMath.sin(a))); }
                var arM = basic(new THREE.MatParams { color = "#ffd166", transparent = true, opacity = .75, depthWrite = false }); var g3 = new THREE.Group(); env.add(g3); VRR["arrow"] = g3;
                mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .45, 6, false), arM, g3);
                double aEnd = JsMath.PI * 1.5; var head = mesh(new THREE.ConeGeometry(1.4, 3.2, 10), arM, g3); head.position.set(R0 * JsMath.cos(aEnd), 0, -R0 * JsMath.sin(aEnd)); head.rotation.set(0, 0, 0);
                var tg2 = new THREE.Vector3(-JsMath.sin(aEnd), 0, -JsMath.cos(aEnd)); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg2); g3.renderOrder = 4;
            }
            /* 2026-11-12 01:49 (tulajdonos: „a bójakerülésnél semmifajta jelzés nincsen, hogy milyen irányba és hogyan kell megkerülni – azonnal javítsd ki”):
               a következő bója körül ÁLLÓ, embermagasságnál nagyobb sárga nyilak keringenek a kerülés irányában (felülről nézve az óramutatóval ellentétesen = a bója bal kéz felől marad).
               A hajóból, messziről is látszanak; a „Táblák” kapcsolótól függetlenül mindig megjelennek. */
            {
                int N = 12; double R1 = 17; var pos = new List<double>();
                for (int k = 0; k < N; k++)
                {
                    double a = (double)k / N * TAU, px = R1 * JsMath.cos(a), pz = -R1 * JsMath.sin(a), tx = -JsMath.sin(a), tzz = -JsMath.cos(a), y = 3.4;
                    var tip = new double[] { px + tx * 3, y, pz + tzz * 3 }; var bt = new double[] { px - tx * 2, y + 2.1, pz - tzz * 2 }; var bb = new double[] { px - tx * 2, y - 2.1, pz - tzz * 2 }; var nt = new double[] { px - tx * .4, y, pz - tzz * .4 };
                    pos.AddRange(tip); pos.AddRange(bt); pos.AddRange(nt); pos.AddRange(tip); pos.AddRange(nt); pos.AddRange(bb);
                }
                var cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.BufferAttribute(F32(pos), 3)); disp.push(cg);
                var cm = basic(new THREE.MatParams { color = "#ffe14d", transparent = true, opacity = .9, depthWrite = false, side = THREE.DoubleSide, fog = false }); var ring = mesh(cg, cm, VRR.Get<THREE.Object3D>("arrow")); ring.frustumCulled = false; ring.renderOrder = 5; VRR["arrowRing"] = ring;
            }
            /* 2026-11-12 10:10 (tulajdonos: „a bója FÖLÖTT, a felső részén jól láthatóan jelenjen meg a körbe mutató nyíl, amikor a bója már látótávolságban van”) –
               2026-11-16 02:52 ÚJ (tulajdonos: „a bója megkerülését jelző nyíl nagyon megtévesztő, cseréld le jobban értelmezhetőre”): a régi forgó nyílkoszorú vízszintes
               gyűrűjét a hajóból élről látni, a forgásiránya nem dönthető el (és jobb kéz felőli jelnél is ugyanarra forgott). HELYETTE a bója fölött egy felülnézeti
               „útvonal-kártya” lebeg, a hajó felé billentve (mint egy navigáció kanyarnyila): a jel kis köre, és a VALÓDI kerülési út – honnan érkezel, melyik oldalán
               haladsz el, merre fordulsz, és merre mész tovább (nyílhegy a következő jel felé). Színe: PIROS = a bója bal kéz felől marad, ZÖLD = jobb kéz felől
               (mint a műszeren); kapunál egyenes nyíl a két bója között. A szalagon fényimpulzusok futnak a nyílhegy felé – így a haladási irány is egyértelmű. */
            /* 2026-11-16 18:44 ÚJ (tulajdonos: „borzalmasan rondák a kerülő nyilak, hatalmas jel … legyen egy vékony kis jelző nyíl, a vízre felfestve, és ez az EGY nyíl
               menjen folyamatosan körívben a bója körül, amerre kerülni kell – mint az útelterelésnél a futó nyilacskák, de szépen, szolidan, tájba illően”):
               a lebegő útvonal-kártya helyett egyetlen vékony, vízre festett nyílhegy (fehér szegély + halvány oldalszín: piros = bal kéz, zöld = jobb kéz) fut a
               valódi kerülési íven, újra és újra; kapunál egyenesen a két bója között. Nem nő a távolsággal, a hullámokon fekszik. */
            {
                var g = new THREE.Group(); g.visible = false; env.add(g);
                Func<double, double, double, THREE.BufferGeometry> chev = (L, Wd, t) =>
                {
                    double h = Wd / 2; var shp = new THREE.Shape(); shp.moveTo(0, L * .5); shp.lineTo(h, -L * .5); shp.lineTo(h - t * 1.15, -L * .5); shp.lineTo(0, L * .5 - t * 1.6); shp.lineTo(-h + t * 1.15, -L * .5); shp.lineTo(-h, -L * .5); shp.lineTo(0, L * .5);
                    var ge = new THREE.ShapeGeometry(shp); ge.rotateX(-JsMath.PI / 2); ge.rotateY(JsMath.PI); disp.push(ge); return ge;
                };   /* a csúcs a +z irányba néz, a vízszintes síkban */
                var mW = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#f7f4ec", transparent = true, opacity = .9, depthWrite = false, side = THREE.DoubleSide, polygonOffset = true, polygonOffsetFactor = -2, fog = false });
                var mC = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#e2483c", transparent = true, opacity = .8, depthWrite = false, side = THREE.DoubleSide, polygonOffset = true, polygonOffsetFactor = -4, fog = false }); disp.push(mW, mC);
                var ar = new THREE.Group(); g.add(ar); var e = new THREE.Mesh(chev(6.2, 5.0, .95), mW); e.renderOrder = 6; ar.add(e); var c = new THREE.Mesh(chev(5.2, 4.1, .55), mC); c.position.set(0, .015, -.28); c.renderOrder = 7; ar.add(c);
                e.frustumCulled = c.frustumCulled = false; VRR["rIcon"] = JsObj.of("g", g, "ar", ar, "mW", mW, "mC", mC, "key", null, "path", null);
            }
            /* a rajt-/célkapu MINDKÉT vége bója: a rendezőhajó előtt is áll egy kapubója, és a kapunál mindkettő fényoszlopot kap */
            var pin2 = vrRaceBuoy("pin", 0, 2.0, null); VRR["pin2"] = pin2; pin2.scale.setScalar(1.3); env.add(pin2); try { vrBake(pin2); } catch (Exception) { }
            /* célkapu (ahol a pálya külön célvonalat ad): két sárga célbója, köztük a vízen a célvonal */
            VRR["fb"] = JsArray.of(0, 1).map((_i) => { var b = vrRaceBuoy("fin", 0, 2.0, null); b.scale.setScalar(1.3); b.visible = false; env.add(b); try { vrBake(b); } catch (Exception) { } return b; });
            var finM = mesh(new THREE.PlaneGeometry(1, .5, 64, 1), basic(new THREE.MatParams { color = "#fff3a0", transparent = true, opacity = .55, depthWrite = false, side = THREE.DoubleSide }), env); VRR["finM"] = finM; finM.rotation.x = -JsMath.PI / 2; finM.visible = false;
            var beam2 = mesh(new THREE.CylinderGeometry(2.4, 2.4, 60, 16, 1, true), beam.material, env); VRR["beam2"] = beam2; beam2.renderOrder = 5; beam2.visible = false;
            buildCourseMarks(env);
            var lineM = mesh(new THREE.PlaneGeometry(1, .5, 64, 1), basic(new THREE.MatParams { color = "#ffd166", transparent = true, opacity = .55, depthWrite = false, side = THREE.DoubleSide }), env); VRR["lineM"] = lineM; lineM.rotation.x = -JsMath.PI / 2; lineM.renderOrder = 4;
            /* nagy műszerkijelző az árbócon (mint a valódi versenyhajókon): idő, helyezés, bója */
            var mastT = canvasTex(1024, 256, (gg, _w, _h) => { gg.fillStyle = "#06090d"; gg.fillRect(0, 0, 1024, 256); });
            var mastS = mesh(new THREE.PlaneGeometry(1.6, .4), basic(new THREE.MatParams { map = mastT }), boat.userData.Get<THREE.Object3D>("body")); mastS.scale.setScalar(1 / VR_SC); mastS.position.set(0, (hullShape(.42).sheer + .46) + 2.1 / VR_SC * 1.4, .95 - .12); mastS.rotation.y = JsMath.PI;
            VRR["mastT"] = mastT; VRR["mastTex"] = mastT;   /* 2026-12-16: a VrrState.mastT mező Object3D típusú – a textúra külön kulcson */
            VRR["gulls"] = makeGulls(env);
            vrSpectBuild(env);   /* 2026-11-14: kidolgozott nézőhajók tagolt, integető emberekkel (05d) */
            VRR["lights"] = addLights(SUN.clone(), false);
            /* a kerekek fogása sugárral (csippentés / ravasz) */
            bool tiller = ((Func<bool>)(() => { try { return localStorage.getItem("zephyr-kormany") != "kerek"; } catch (Exception) { return true; } }))(); VRR["tiller"] = tiller; VRR["diff"] = null; VRR["champ"] = null;   /* minden megnyitáskor frissen olvassuk (a kezdőképernyőn is állítható) */
            var podSet = CK2.G.userData.Get<Action<bool>>("podSet"); if (podSet != null) podSet(tiller);
            if (tiller) { CK2.wheels.forEach((w) => { w.wheel.visible = false; w.axle.visible = false; }); CK2.tiller.til.visible = CK2.tiller.ext.visible = true; }
            else CK2.wheels.forEach((w) => { w.hit.userData["xr"] = new XrHandler { hover = (on, hh, k) => { VRR["wHover"] = on; }, down = (h, src, key) => vrGrab(w, src, key, true), drag = (src, k) => vrDrag(w, src), up = (src, k) => { VRR["rgrab"] = null; } }; T.xr.extra.add(w.hit); W.Get<List<object>>("objs").push(w.hit); });
            /* első alkalommal: felirat a jobb oldali kerék fölött – amíg meg nem fogod */
            /* üzenettábla a kerék előtt (VR-ben a panel nélkül is látszik): bójakerülés, rossz oldal, korai rajt, koccanás, befutó */
            {
                var w0 = CK2.wheels.find((w) => w.sd < 0) ?? CK2.wheels[0]; var msgL = labelSprite(new List<string> { "", "" }, JsObj.of("size", 2.0, "fs", 50.0, "w", 1150.0)); VRR["msgL"] = msgL; CK2.G.add(msgL);
                msgL.position.set(w0.ped.position.x * .6, CK2.deckY + 1.75, w0.ped.position.z + 2.2); msgL.visible = false;
            }
            {
                var w0 = CK2.wheels.find((w) => w.sd < 0) ?? CK2.wheels[0]; var helpL0 = labelSprite(new List<string> { "Zárd ökölbe a kezed magad előtt!", "az öklöd balra-jobbra mozdítva kormányoz (15–15 cm) · nyitott tenyér: elengeded · kontrollerrel: a hüvelykujjkar kormányoz" }, JsObj.of("size", .55, "fs", 56.0, "w", 820.0)); VRR["helpL"] = helpL0; w0.wheel.add(helpL0); helpL0.position.set(0, .95, 0);
            }
            if (tiller)
            {
                var old = VRR.Get<THREE.Object3D>("helpL"); old.parent.remove(old);
                // BR2-TODO: window.ZEPHYR_BV nincs a Window-szerződésben – a window.ZEPHYR["ZEPHYR_BV"] kulcsból olvassuk
                var helpL = labelSprite(new List<string> { "Fogd meg a kormányrudat!", "fogd meg a mellkasod előtt (ököl) · eltolod magadtól: végállás jobbra · a válladhoz húzod: végállás balra · nyitott tenyér: elenged · változat: " + Js.str(or_<object>(window.ZEPHYR["ZEPHYR_BV"], "?")).slice(0, 5) }, JsObj.of("size", .55, "fs", 56.0, "w", 820.0)); VRR["helpL"] = helpL; CK2.G.add(helpL); helpL.position.set(-.6, CK2.deckY + 1.75, CK2.tiller.pz + 1.6);
            }
            // BR2-TODO: a WorldState nem dinamikus – a teszt-horgok a window.ZEPHYR szótárba kerülnek
            SAIL.keys = new JsObj(); window.ZEPHYR["vrr"] = VRR; window.ZEPHYR["vrSetup"] = (Action<double>)((l) => vrSetup(l)); window.ZEPHYR["vrFist"] = FIST; window.ZEPHYR["_vrx"] = JsObj.of("skip", (Action)(() => vrSkip()), "brief", (Action)(() => vrBriefOpen()), "finish", (Action)(() => vrFinish()));   /* (tesztekhez) */
            VRR["grabs"] = new JsObj(); VRR["grab"] = null; VRR["hold"] = new JsObj(); VRR["fm"] = null; VRR["pRef"] = new JsObj(); VRR["pLast"] = new JsObj(); VRR["rgrab"] = null;   /* minden megnyitáskor tiszta lappal: előző alkalomról nem maradhat „fogás” */
            VRR["best"] = ((Func<object>)(() => { try { return JSON.parse(localStorage.getItem("zephyr-vr-verseny") ?? "{}"); } catch (Exception) { return new JsObj(); } }))();
            vrClassBuild();
            try { vrNightBuild(); } catch (Exception e) { console.warn("éjszaka", e); }
            vrSetup(VRR["lvl"] != null ? VRR.num("lvl") : 1);
            faceYaw(0);
            audioStart(JsObj.of("water", .04, "wind", .035));
            return JsObj.of("tick", (Action<double>)vrTick, "panel", (Action<PanelApi>)((P) => vrPanel(P)), "hud", (Action<HudApi>)((H) => vrHud(H)), "wrist", (Func<List<object[]>>)vrWrist, "noPanel", true, "menu", (Action)(() => vrRaceMenu(true)));
        }

        // ------------------------------------------------------------------ típusok (05b, 1. darab)
        /// Pályasablon ({ n, m, fin }).
        public sealed class VrTpl : JsObj { public string n; public List<double[]> m; public double[] fin; }
        /* EGYESÍTVE: VrPt – a definíció az egyesített osztályban */
        /// Vonal két végponttal ({ a, b }).
        public sealed class VrLine : JsObj { public VrPt a, b; }
        /// Futam-leírás ({ name, wxn, lvl, wf, tws, marks, u, c, line, fin }); a többi modul saját kulcsai az extra-ban.
        public class VrCourse : JsObj
        {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public double ideal;
            public bool kek;
            public double limit;

            public string name, wxn;
            public double lvl, wf, tws;
            public List<VrPt> marks;
            public double[] u, c;
            public VrLine line, fin;
            public JsObj extra = new JsObj();
        
            public bool storm;
            public string set;
            public bool isNew;
        }
        /// sh(u) eredménye ({ z, hb, y }).
        public sealed class VrSh : JsObj { public double z, hb, y; }
        /// Kormánykerék ({ sd, ped, wheel, spin, hit, gripM, WR, axle }).
        public sealed class VrWheel : JsObj
        {
            public double sd, WR;
            public THREE.Object3D ped, wheel, spin, hit, axle;
            public THREE.Material gripM;
        }
        /// Botkormány (TIL).
        public sealed class VrTil : JsObj
        {
            public double TL, EL, TMAX, REACH, pz, py, ty;
            public THREE.Vector3 restV, ax, rest, end;
            public THREE.Object3D til, ext;
            public THREE.Material gripM;
        }
        /// Egy hajtincs ({ m, len, ph, k }).
        public sealed class VrStrand : JsObj { public THREE.Object3D m; public double len, ph, k; }
        /// Egy kar ({ shd, el, sd }).
        public sealed class VrArm : JsObj { public THREE.Object3D shd, el; public double sd; }
        /// Legénységtag ({ g, u, up, hg, strands, hair, collar, arms, ph }).
        public sealed class VrCrew : JsObj
        {
            public THREE.Object3D g, up, hg, collar;
            public double u, ph;
            public List<VrStrand> strands;
            public object hair;
            public List<VrArm> arms;
        }
        /// A kokpit (vrCockpit eredménye).
        public sealed class VrCk : JsObj
        {
            public THREE.Group G;
            public List<VrWheel> wheels;
            public VrTil tiller;
            public THREE.Texture instT, chartT;
            public double deckY;
            public THREE.Vector3 helm;
            public List<VrCrew> crew;
            public Func<double, VrSh> sh;
        }
        /// VRB ({ mc: {}, mats: new Map() }).
        public sealed class VrBakeState : JsObj
        {
            public readonly Dictionary<string, THREE.Texture> mc = new Dictionary<string, THREE.Texture>();
            public readonly Dictionary<string, THREE.Material> mats = new Dictionary<string, THREE.Material>();
        }
    }
}
