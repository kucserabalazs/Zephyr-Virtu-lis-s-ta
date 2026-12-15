// FILE: Assets/BR2/Game/G_05c_verseny_hajok_1.cs
// BALATON REGATTA 2.0 – 05c-verseny-hajok.js, 1/3. darab (eredeti sorok: 1–414).
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/C. VÁLASZTHATÓ HAJÓK A VERSENYHEZ (2026. nov. 14., a tulajdonos 15–16. kérése)
           • ZEPHYR – a meglévő 15 méteres versenyjacht (Raptor 27 nyomán, nagyítva) – a 05b-ben.
           • FINN DINGI – a World Sailing által jóváhagyott Nemzetközi Finn Osztályszabályok (2025-12-01) és a Harken-adatlap szerint:
             hossz 4480–4510 mm (névleges 4495), szélesség 1,51 m, test + uszony ≥ 116 kg; orrfedélzet 1350–1450 mm, tatfedélzet 550–650 mm; ülőpad (thwart) a tükörtől
             1950–2050 mm-re; a főszkóta-kocsi ±550 mm; USZONY: negyedkör, nagy sugár 885–895 mm, húr 815–825 mm, 8 mm vastag (bronz), 11–13 kg;
             ÁRBOC (kötélzet nélküli): felső mérőpont 6560 mm a saroktól, a bum csapja 820 mm-en, keresztmetszet előre-hátra 100 mm → 55 mm, keresztben 60 → 20 mm;
             BUM: külső mérőpont ≤ 3230–3270 mm, keresztmetszet 77–82 × 32–37 mm; GRÓSZ: hátsó él ≤ 6020 mm, szélesség a fejtől 3000 mm-re ≤ 1935 mm, 1500 mm-re ≤ 1075 mm,
             fejszélesség 165 mm, 5 léc (400 / 600 / 700 / 600 / 500 mm, 900 mm-enként, a legfelső a fejtől 960 mm-re), ~10 m².
           • 420-AS JOLLE – a Nemzetközi 420 Osztályszabályok (2014) és a World Sailing adatlap szerint: hossz 4180–4220 mm, szélesség 1,63 m, test ≥ 80 kg (szerelve ≥ 100 kg);
             ÁRBOC 6260 mm (fedélzeten álló), a tükörtől 2890–2910 mm-re; terpesz 2550–2650 mm, a merevítők / elődrót / trapéz 4550–4650 mm-en; oldalmerevítő-lemezek a tükörtől
             2550–2570 mm-re, orrvas 4085–4125 mm-re; BUM külső pontja 2400 mm, alsó mérőpont 1160 mm; GRÓSZ: hátsó él ≤ 5400 mm, szélességek (fejtől): 0 → 115, 600 mm → 480,
             ¾ → 995, ½ → 1630, ¼ → 2130 mm, ablak ≤ 0,3 m², 7,45 m²; FOCK: első él ≤ 3500, hátsó ≤ 3200, alj ≤ 1750 mm, felhúzási magasság 4520 mm, 2,8 m², ablak ≤ 0,1 m²,
             a szkótavezetők a tükörtől 2020–2120 mm-re, a középsíktól ≥ 625 mm-re; SPINAKKER: hátsó él ≤ 4000, alj ≤ 2220, félmagassági szélesség ≤ 2840 mm, felhúzás 4650 mm, 9 m²;
             spinakkerrúd ≤ 1750 mm; USZONY ~420 × 995 mm, 16–20 mm; KORMÁNYLAPÁT legfeljebb 540 mm-re nyúlik a test alá; főszkóta-sín a tükörtől 1400–1500 mm-re; egy trapéz. (A tulajdonos „jolle 440”-et írt – ilyen hajóosztályt nem találtam; a magyar utánpótlásban a 420-as a jolle. Ha a 470-esre
             gondolt: ugyanez a hajó 4,70 m-re nyújtva – a JOLLE_L értékét kell átírni.)
           • RÖNKTUTAJ – saját tervezésű hajótörött-tutaj: kötéllel összefogott rönkök, rongyokból varrt ponyvavitorla, kormányevező, rakomány, és az útitárs:
             RÁK REZSŐ, a kis piros rák (a filmbeli tutajt és labdát szerzői/márkajogi okból nem másoljuk – ez saját ötlet).
           • FLAMINGÓ – felfújható óriás flamingó matrac (rózsaszín test, hosszú S-nyak, fekete hegyű csőr, szárnypárnák): az árboc egy horgászbot (orsó, gyűrűk, zsinór),
             a grósz egy csíkos strandtörölköző a játékos nevével, hátszélben pedig egy nagy pöttyös melltartó a spinakker (fock nincs) – 2026-11-14 15:06, a tulajdonos kérése.
           Minden hajó ugyanazt a felületet adja, mint a makeBoat: g.userData.S (side, boom, awa, aws, heel, pitch, spin, luff), g.userData.update(dt), g.userData.body.
           Az orr a modell +z irányában van. */
        public const double JOLLE_L = 4.2;
        public static readonly Dictionary<string, BoatCls> BOATCLS = new Dictionary<string, BoatCls>
        {
            ["zephyr"] = new BoatCls { id = "zephyr", n = "Zephyr – versenyjacht", sh = "Zephyr", len = "15,2 m (Raptor 27 nyomán)", crew = "kormányos + 4 fő legénység", spd = 1, cs = 1, up = 44, half = 6, rad = 2.3, hit = 4.6, d = "A tulajdonos hajója, nagy versenyjachtként: kormánykerék vagy botkormány, spinakker, nagy sebesség." },
            ["finn"] = new BoatCls { id = "finn", n = "Finn dingi", sh = "Finn", len = "4,495 m · 1,51 m · ≥116 kg · 10 m²", crew = "egyszemélyes", spd = .8, cs = .72, up = 43, half = 2.25, rad = .8, hit = 1.7, d = "Az olimpiák klasszikusa: egyetlen vitorla a hajlékony árbocon, a kormányos kihasal – tiszta, kemény vitorlázás." },
            ["j420"] = new BoatCls { id = "j420", n = "420-as jolle", sh = "420", len = "4,20 m · 1,63 m · 80 kg · 7,45 + 2,8 + 9 m²", crew = "kétszemélyes (trapéz)", spd = .84, cs = .72, up = 44, half = 2.1, rad = .85, hit = 1.75, d = "Az utánpótlás versenyhajója: grósz, fock, spinakker, a legénység trapézon lóg ki a víz fölé." },
            ["tutaj"] = new BoatCls { id = "tutaj", n = "Rönktutaj", sh = "Tutaj", len = "3,8 m · rönkökből kötve", crew = "hajótörött + Kókusz Kata", spd = 1, cs = .8, up = 44, half = 1.9, rad = 1.25, hit = 2.2, d = "Hajótörött-tutaj: rongyokból fércelt vitorla, esőkabát-spinakker, zoknizászló – és Kókusz Kata az árboc tövében, aki minden szélre más arcot vág." },
            ["flamingo"] = new BoatCls { id = "flamingo", n = "Flamingó matrac", sh = "Flamingó", len = "1,9 m · felfújható", crew = "egy bátor strandoló", spd = 1.0, cs = .8, up = 40, half = 1.15, rad = .95, hit = 1.6, d = "Horgászbot az árboc, csíkos strandtörölköző a grósz (rajta a neved), hátszélben egy nagy pöttyös melltartó dagad ki spinakkerként. Vigyázz, borul!" }
        };
        public static readonly List<string> BOAT_ORDER = new List<string> { "zephyr", "finn", "j420", "tutaj", "flamingo" };
        public static BoatCls boatCls(string id) { return (id != null ? BOATCLS.get(id) : null) ?? BOATCLS["zephyr"]; }

        /* --------------------------------------------------------------- közös: puha vitorla (paraméteres háló, a szélhez trimmelve, lobog, ha belobog) */
        public static readonly Func<double, double, double, double> bsst2 = (a, b, x) => { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
        /* 2026-11-14 18:15: a kishajók zárt héján belül a víz nem rajzolódik – a víz-shader a hajótestek körvonalán belül eldobja a pixeleket (02-kornyezet.js uHull) */
        public static readonly THREE.Vector3 _hmP = new THREE.Vector3(), _hmF = new THREE.Vector3();
        public static void hullMaskSet(THREE.Material mat, IList<THREE.Object3D> groups)
        {
            if (mat == null || mat.uniforms["uHull"] == null) return;
            var H = mat.uniforms["uHull"].Get<List<THREE.Vector4>>(); var HS = mat.uniforms["uHullS"].Get<List<THREE.Vector3>>(); int n = 0;
            foreach (var g in groups)
            {
                if (g == null || n >= H.Count || g.userData == null || !g.userData.truthy("hullLB") || !g.visible || g.parent == null) continue;
                g.updateMatrixWorld(true); _hmP.setFromMatrixPosition(g.matrixWorld); _hmF.set(0, 0, 1).transformDirection(g.matrixWorld); _hmF.y = 0; _hmF.normalize();
                var sc = new THREE.Vector3().setFromMatrixScale(g.matrixWorld).x; var lb = g.userData.Get<double[]>("hullLB");
                H[n].set(_hmP.x, _hmP.z, _hmF.x, _hmF.z); HS[n].set(lb[0] * sc, lb[1] * sc, 0); n++;
            }
            for (int i = n; i < H.Count; i++) HS[i].set(0, 0, 0);
        }

        public static SoftSail softSail(JsObj o)
        {
            /* o: { parent, nu, nv, luff:(v)=>Vector3 (az árboc pontja a v magasságban, a vitorla helyi terében), chord:(v)=>m, mat, camber, twist, roach } */
            int nu = (int)or_(o.num("nu", 0), 10), nv = (int)or_(o.num("nv", 0), 14), N = (nu + 1) * (nv + 1);
            var pos = new float[N * 3]; var uv = new float[N * 2]; var idx = new List<int>();
            var luff = o.Get<Func<double, THREE.Vector3>>("luff"); var chord = o.Get<Func<double, double>>("chord");
            var mat = o.Get<THREE.Material>("mat"); var parent = o.Get<THREE.Object3D>("parent");
            for (int j = 0; j <= nv; j++) for (int i = 0; i <= nu; i++) { int k = j * (nu + 1) + i; uv[k * 2] = (float)((double)i / nu); uv[k * 2 + 1] = (float)((double)j / nv); }
            for (int j = 0; j < nv; j++) for (int i = 0; i < nu; i++) { int a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
            W.disposables.push(g); var m = new THREE.Mesh(g, mat); m.frustumCulled = false; if (parent != null) parent.add(m);
            /* kétoldalas vászon: a hátoldalon tükrözött textúra – a szám és a név mindkét oldalról olvasható (mint a valódi vitorlákon) */
            if (mat.map != null && mat.side == THREE.DoubleSide)
            {
                mat.side = THREE.FrontSide; var t2 = mat.map.clone(); t2.wrapS = THREE.RepeatWrapping; t2.repeat.x = -1; t2.offset.x = 1; t2.needsUpdate = true; W.disposables.push(t2);
                var m2 = mat.clone(); m2.map = t2; m2.side = THREE.BackSide; W.disposables.push(m2); var bk = new THREE.Mesh(g, m2); bk.frustumCulled = false; m.add(bk);
            }
            var L = new THREE.Vector3(); var L2 = new THREE.Vector3();
            /* 2026-11-14 (tulajdonos: „a vitorlák részletessége, a grósz mozgása legyen életszerűbb”): ÉLETHŰ VITORLAMOZGÁS
               • soronkénti (alulról felfelé) tehetetlenség: a vitorla nem egyszerre telik meg és nem egyszerre vált oldalt – forduláskor a lécek egymás után „pattannak át”;
               • a mély pont (draft) a húr ~42%-ánál, felfelé laposodó profil; erős szélben az árboc meghajlik (előre ível) és a vitorla laposabb lesz;
               • széllökésben először a belépő él telik meg, a hátsó él kinyílik (csavarodás nő), aztán visszazár;
               • belobogás: előbb buborék a belépő él mögött, majd az egész vászon hullámzik – a hullám a belépő éltől a hátsó él felé fut, a szél erejével gyorsul;
               • teli vitorlán erős szélben a hátsó él felső része rezeg (leech flutter), gyenge szélben ráncok az árboc mögött;
               • jelzőszálak (telltale) a lécek végén: sima áramlásnál hátrafelé lobognak, belobogáskor összevissza csapkodnak. */
            var st = new SoftSail { a = 0, lf = 0, t = JsMath.random() * 9, side = 1, U = 6, Uf = 6, gk = 0, depth = or_(o.num("camber", 0), .1) };
            st.sv = new float[nv + 1]; st.sv.fill(1f); st.fl = new float[nv + 1]; st.fl.fill(1f);
            double dpos = or_(o.num("draft", 0), .42), dxp = JsMath.log(.5) / JsMath.log(dpos);
            bool hasBend = o.has("bend") && o["bend"] != null; double bendV = hasBend ? o.num("bend") : 0;
            /* jelzőszálak a hátsó élen (3 magasságban) */
            var TT = new List<Telltale>();
            if (!(o["telltales"] is bool ttb && !ttb) && parent != null)
            {
                var tm = new THREE.LineBasicMaterial(new THREE.MatParams { color = "#d61f26" }); var tm2 = new THREE.LineBasicMaterial(new THREE.MatParams { color = "#1e8e4f" }); W.disposables.push(tm, tm2);
                var vs = new[] { .3, .55, .8 };
                for (int i = 0; i < vs.Length; i++)
                {
                    var v = vs[i]; var tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.BufferAttribute(new float[15], 3)); W.disposables.push(tg);
                    var ln = new THREE.Line(tg, i % 2 != 0 ? tm2 : tm); ln.frustumCulled = false; parent.add(ln); TT.push(new Telltale { v = v, ln = ln, ph = JsMath.random() * 9 });
                }
            }
            st.update = (dt, a, lf, U, side, k) =>
            {   /* a: a vitorla szöge (rad, + = a hajó +x oldala felé), lf: belobogás 0..1, U: látszólagos szél m/s, k: teltség-szorzó */
                dt = JsMath.min(or_(dt, 0), .1); st.t += dt; double t = st.t, fill = k == null ? 1 : k.Value, sd = JsMath.abs(a) > .02 ? JsMath.sign(a) : side;
                st.Uf += (U - st.Uf) * JsMath.min(1, dt * .6); st.gk += (clamp((U - st.Uf) / JsMath.max(2, st.Uf), -.5, .6) - st.gk) * JsMath.min(1, dt * 3);   /* széllökés-érzékelés */
                double om = TAU * (.9 + U * .17), flat = 1 - .32 * clamp((U - 6.5) / 7, 0, 1), bendK = or_(bendV, .05) * clamp(U / 9, .15, 1.3) * (1 + st.gk * .8);
                for (int j = 0; j <= nv; j++)
                {
                    double v = (double)j / nv, c = chord(v); L.copy(luff(v));
                    /* soronkénti oldal és teltség – alul gyorsabb, felül lassabb (a lécek egymás után pattannak át) */
                    double rate = (4.2 - 2.4 * v) * dt, dS = sd - st.sv[j]; st.sv[j] += (float)clamp(dS, -rate, rate); double q = st.sv[j], sdj = JsMath.sign(or_(q, sd)) * JsMath.pow(JsMath.abs(q), .5);
                    double tgtF = fill * (1 - .9 * lf); st.fl[j] += (float)((tgtF - st.fl[j]) * JsMath.min(1, dt * (tgtF > st.fl[j] ? 2.6 - 1.2 * v : 5))); double fj = st.fl[j], lfj = JsMath.max(lf, (1 - JsMath.abs(q)) * .95);
                    double tw = or_(o.num("twist", 0), .18) * (1 + st.gk * 1.6 + .5 * clamp((JsMath.abs(a) - .6) / .8, 0, 1)), aa = a + sdj * tw * v * v, dx = JsMath.sin(aa), dz = -JsMath.cos(aa), px = JsMath.cos(aa) * sdj, pz = JsMath.sin(aa) * sdj;
                    double bend = (hasBend && bendV == 0) ? 0 : bendK * JsMath.sin(JsMath.PI * v) * c;   /* árbochajlás: a belépő él közepe előre ível → a vitorla laposabb */
                    double foot = o.truthy("loose") ? 1 : .3 + .7 * JsMath.min(1, v / .12);          /* a bumhoz fogott alsó él simul */
                    for (int i = 0; i <= nu; i++)
                    {
                        double u = (double)i / nu; int k2 = (j * (nu + 1) + i) * 3; double prof = JsMath.sin(JsMath.PI * JsMath.pow(u, dxp)) * (1 - .3 * v);
                        /* a teltség a belépő éltől halad a hátsó él felé */
                        double fu = clamp(fj * 1.25 - (u * .25) * (1 - fj), 0, 1);
                        double dep = st.depth * c * prof * fu * flat * foot * (1 - .1 * bend / JsMath.max(c, .01));
                        if (lfj > .02)
                        {
                            double bub = lfj * (1 - bsst2(.5, 1, lfj)), flog = bsst2(.45, 1, lfj), e = JsMath.exp(-u * 5.5);
                            dep -= st.depth * c * bub * 1.8 * e * foot;   /* buborék a belépő él mögött */
                            dep += c * (.075 * flog * JsMath.sin(om * t - u * 9 - v * 2.8) * (.25 + .75 * u) + .03 * flog * JsMath.sin(om * 1.7 * t - u * 15 + v * 5)) * clamp(U / 7, .25, 1.15) * foot;
                        }
                        if (U > 5 && lfj < .3) dep += c * .016 * clamp((U - 5) / 5, 0, 1) * JsMath.pow(JsMath.max(0, u - .7) / .3, 2) * bsst2(.35, .75, v) * JsMath.sin(TAU * 6.8 * t + v * 9 + u * 3);   /* hátsóél-rezgés */
                        if (U < 4.5 && lfj < .3) dep += c * .008 * JsMath.exp(-u * 7) * JsMath.sin(v * 46 + u * 9) * (1 - U / 4.5);   /* ráncok gyenge szélben */
                        dep += c * .006 * JsMath.sin(t * 2.1 + v * 4 - u * 5) * st.gk;   /* a vászon „lélegzik” a lökésekben */
                        if (o.truthy("crumple"))
                        {
                            if (st.cr == null)
                            { /* 01:10: GYŰRÖTT vászon – éles gyűrődési gerincek (véletlen irányú törésvonalak) és apró horpadások, rögzítve */
                                st.cr = new float[(nu + 1) * (nv + 1)]; double xs = 4242; Func<double> RS = () => (xs = (xs * 16807) % 2147483647) / 2147483647; var cr = new List<double[]>();
                                for (int qq = 0; qq < 16; qq++) { double a3 = RS() * JsMath.PI, dx2 = JsMath.cos(a3), dy2 = JsMath.sin(a3); cr.push(new[] { dx2, dy2, RS() * 1.4 - .2, .03 + RS() * .07, (RS() < .5 ? -1 : 1) * (.4 + RS() * .6) }); }
                                for (int jj = 0; jj <= nv; jj++) for (int ii = 0; ii <= nu; ii++)
                                    {
                                        double uu = (double)ii / nu, vv = (double)jj / nv; double z = 0;
                                        foreach (var e in cr) { double d2 = JsMath.abs(uu * e[0] + vv * e[1] - e[2]); if (d2 < e[3]) z += e[4] * (1 - d2 / e[3]); }
                                        z += .3 * JsMath.sin(uu * 37 + vv * 11) * JsMath.sin(vv * 29 - uu * 7); st.cr[jj * (nu + 1) + ii] = (float)z;
                                    }
                                { double mx = 1e-6; foreach (var z in st.cr) { mx = JsMath.max(mx, JsMath.abs(z)); } for (int qq = 0; qq < st.cr.Length; qq++) st.cr[qq] = (float)(st.cr[qq] / mx); }
                            }
                            dep += o.num("crumple") * st.cr[j * (nu + 1) + i];
                        }
                        pos[k2] = (float)(L.x + dx * c * u + px * dep); pos[k2 + 1] = (float)(L.y + (o.truthy("sag") ? -o.num("sag") * JsMath.sin(JsMath.PI * u) * (1 - v) : 0)); pos[k2 + 2] = (float)(L.z + dz * c * u + pz * dep + bend * (1 - u) * (1 - u));
                    }
                }
                g.attributes.position.needsUpdate = true; g.computeVertexNormals();
                /* jelzőszálak: a hátsó él pontjából 5 pontos szalag */
                foreach (var T2 in TT)
                {
                    int j = (int)JsMath.round(T2.v * nv), kk = (j * (nu + 1) + nu) * 3, kk0 = (j * (nu + 1) + nu - 1) * 3; var A = T2.ln.geometry.attributes.position.array;
                    L.set(pos[kk], pos[kk + 1], pos[kk + 2]); L2.set(pos[kk] - pos[kk0], pos[kk + 1] - pos[kk0 + 1], pos[kk + 2] - pos[kk0 + 2]).normalize();
                    double lfx = JsMath.max(lf, 1 - JsMath.abs(st.sv[j])), len = .055 * or_(o.num("ttLen", 0), 1) * JsMath.max(.6, chord(T2.v) / 1.2);
                    for (int n = 0; n < 5; n++)
                    {
                        double f = n / 4.0, wv = JsMath.sin(t * (9 + U) + T2.ph - f * 5) * f * (.15 + lfx * .9), cu = lfx * JsMath.sin(t * 3.3 + T2.ph + f * 3) * f * 1.2;
                        A[n * 3] = (float)(L.x + (L2.x * JsMath.cos(cu) - L2.z * JsMath.sin(cu)) * len * n + wv * len * .8 * L2.z); A[n * 3 + 1] = (float)(L.y - f * f * len * (lfx * 1.5 + .2) + wv * len * .3); A[n * 3 + 2] = (float)(L.z + (L2.z * JsMath.cos(cu) + L2.x * JsMath.sin(cu)) * len * n - wv * len * .8 * L2.x);
                    }
                    T2.ln.geometry.attributes.position.needsUpdate = true;
                }
            };
            st.mesh = m; st.geo = g; return st;
        }

        /* vitorlavászon textúra: panelek, lécek, szám, felirat (név a grószon) */
        public static THREE.Texture dinghySailTex(JsObj o)
        {
            return canvasTex(512, 1024, (g, w, h) =>
            {
                g.fillStyle = or_(o.str("cloth"), "#f6f5ef"); g.fillRect(0, 0, w, h);
                /* 00:46: ÁRPÁD-SÁVOS vitorla – vörössel és ezüsttel (fehérrel) hétszer vágott mező: 8 vízszintes sáv, felül vörös */
                if (o.truthy("arpad")) for (int k = 0; k < 8; k++) { g.fillStyle = k % 2 != 0 ? "#f4f1ea" : "#c4161c"; g.fillRect(0, h * k / 8, w, h / 8 + 1); }
                /* 2026-11-14: vitorlakészítői részletek – ferde szabású panelek varrással, szövetszerkezet, élszalag a belépő élen, hátsóél-zsinór,
                   sugaras sarokerősítések (nyak, szkótasarok, fej), mélységjelző csíkok (draft stripes), jelzőszál-ablakok */
                for (int k = 0; k < 2600; k++) { g.fillStyle = "rgba(0,0,0," + Js.str(JsMath.random() * .018) + ")"; g.fillRect(JsMath.random() * w, JsMath.random() * h, 2, 2); }
                for (double y = 0; y < h + 80; y += 68) { g.strokeStyle = "rgba(0,0,0,.075)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y - 22); g.stroke(); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y + 3); g.lineTo(w, y - 19); g.stroke(); }
                g.fillStyle = "rgba(255,255,255,.6)"; g.fillRect(0, 0, 16, h); g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(16, 0, 2, h);   /* élszalag (az árboc felőli él a textúra bal széle) */
                g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(w - 6, 0, 6, h); g.fillRect(0, h - 8, w, 8);   /* hátsóél-zsinór, alsó él */
                Action<double, double, double, double, double> fan = (x, y, a0, a1, R) =>
                {
                    g.fillStyle = "rgba(255,255,255,.14)"; g.beginPath(); g.moveTo(x, y); g.arc(x, y, R, a0, a1); g.closePath(); g.fill(); g.strokeStyle = "rgba(0,0,0,.13)"; g.lineWidth = 2;
                    for (int i = 0; i <= 7; i++) { double aa = a0 + (a1 - a0) * i / 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + JsMath.cos(aa) * R, y + JsMath.sin(aa) * R); g.stroke(); }
                    g.fillStyle = "#c9ced4"; g.beginPath(); g.arc(x + JsMath.cos((a0 + a1) / 2) * 26, y + JsMath.sin((a0 + a1) / 2) * 26, 10, 0, TAU); g.fill(); g.fillStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.arc(x + JsMath.cos((a0 + a1) / 2) * 26, y + JsMath.sin((a0 + a1) / 2) * 26, 4.5, 0, TAU); g.fill();
                };
                fan(0, h, -JsMath.PI / 2, 0, 120); fan(w, h, -JsMath.PI, -JsMath.PI / 2, 130); fan(0, 0, 0, JsMath.PI / 2, 100);
                foreach (var v in new[] { .3, .55, .78 }) { double y = h * (1 - v); g.strokeStyle = "rgba(20,30,60,.45)"; g.lineWidth = 5; g.beginPath(); g.moveTo(w * .04, y); g.quadraticCurveTo(w * .4, y - 8, w * .9, y + 4); g.stroke(); g.fillStyle = "rgba(200,225,240,.5)"; g.beginPath(); g.arc(w * .2, y + 26, 9, 0, TAU); g.fill(); }
                if (o.truthy("finnIns")) { g.strokeStyle = "#1f4fbf"; g.lineWidth = 16; foreach (var k in new[] { 0, 1 }) { g.beginPath(); for (double x = w * .22; x <= w * .86; x += 6) { double yy = h * .14 + k * 40 + JsMath.sin((x - w * .22) / (w * .64) * TAU * 1.5) * 13; if (x == w * .22) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke(); } }   /* a Finn osztályjelvénye: két kék hullámvonal */

                g.strokeStyle = "rgba(90,90,90,.32)"; g.lineWidth = 9; foreach (var bt in (o.Get<List<double[]>>("battens") ?? new List<double[]>())) { double v = bt[0], f = bt[1]; double y = h * (1 - v); g.beginPath(); g.moveTo(w * (1 - f), y); g.lineTo(w, y); g.stroke(); }   /* léczsebek (a valódi helyükön) */
                if (o.truthy("band")) { g.fillStyle = o.str("band"); g.fillRect(0, h * .9, w, h * .1); }
                if (o.truthy("win")) { var wn = o.Get<double[]>("win"); double x0 = wn[0], y0 = wn[1], ww = wn[2], hh = wn[3]; g.fillStyle = "rgba(200,225,240,.55)"; g.fillRect(w * x0, h * (1 - y0 - hh), w * ww, h * hh); g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 4; g.strokeRect(w * x0, h * (1 - y0 - hh), w * ww, h * hh); }
                g.textAlign = "center"; g.textBaseline = "middle";
                if (o.truthy("ins")) { g.fillStyle = or_(o.str("insC"), "#1f4fbf"); g.font = "900 120px system-ui, sans-serif"; g.fillText(Js.str(o["ins"]), w * .55, h * .17); }
                if (o.truthy("num")) { g.fillStyle = or_(o.str("numC"), "#14161b"); g.font = "800 92px system-ui, sans-serif"; g.fillText(Js.str(o["num"]), w * .55, h * .36); }
                if (o.truthy("name"))
                {
                    var nm = Js.str(o["name"]).toUpperCase().slice(0, 16); double fs = 96; g.font = "900 " + Js.str(fs) + "px system-ui, sans-serif"; while (g.measureText(nm).width > w * .86 && fs > 30) { fs -= 4; g.font = "900 " + Js.str(fs) + "px system-ui, sans-serif"; }
                    g.lineWidth = 10; g.strokeStyle = "rgba(255,255,255,.9)"; g.strokeText(nm, w * .56, h * .5); g.fillStyle = or_(o.str("nameC"), "#c8102e"); g.fillText(nm, w * .56, h * .5);
                }
            });
        }

        /* --------------------------------------------------------------- EMBERI ALAK (tagolt: fej, törzs, karok, lábak – integet, kihajol, elesik) */
        public static readonly List<string> SKIN = new List<string> { "#e8bc96", "#d29a72", "#f0caa8", "#c48660", "#e2b08a" }, HAIR = new List<string> { "#3a2414", "#15110e", "#c9a55a", "#6b4a2a", "#9a9a9a", "#b0502a" };
        /* 2026-11-14 18:53 (tulajdonos): a Zephyr mentőmellény – elöl a cipzár két oldalán piros, felfelé szélesedő V-panel, oldalt fekete, a bal mellen
           fekete ZEPHYR felirat, derékon fekete heveder csattal; a HÁTA EGYSZÍNŰ FEKETE. (CapsuleGeometry: u=0/1 = elöl (+z), u=.5 = hátul) */
        public static THREE.Texture _zvTex = null;
        public static THREE.Texture zephyrVestTex()
        {
            if (_zvTex != null) return _zvTex;
            _zvTex = canvasTex(512, 256, (g, w, h) =>
            {
                g.fillStyle = "#17181b"; g.fillRect(0, 0, w, h);
                for (int k = 0; k < 900; k++) { g.fillStyle = "rgba(255,255,255," + Js.str(JsMath.random() * .03) + ")"; g.fillRect(JsMath.random() * w, JsMath.random() * h, 2, 1); }
                Action<int> red = (sd) =>
                {
                    g.fillStyle = "#d4121e"; g.beginPath();
                    for (int i = 0; i <= 20; i++) { double v = i / 20.0, y = h * (1 - v), wd = .018 + .085 * JsMath.pow(v, 1.4); double x = sd > 0 ? w * (.012 + wd) : w * (1 - .012 - wd); if (i == 0) g.moveTo(sd > 0 ? w * .012 : w * .988, y); g.lineTo(x, y); }
                    g.lineTo(sd > 0 ? w * .012 : w * .988, 0); g.closePath(); g.fill();
                };
                red(1); red(-1);
                g.fillStyle = "#17181b"; g.beginPath(); g.moveTo(w * .97, 0); g.lineTo(w, h * .32); g.lineTo(w, 0); g.closePath(); g.fill(); g.beginPath(); g.moveTo(w * .03, 0); g.lineTo(0, h * .32); g.lineTo(0, 0); g.closePath(); g.fill();   /* V-nyak */
                g.fillStyle = "#0b0b0c"; g.fillRect(0, 0, w * .006, h); g.fillRect(w * .994, 0, w * .006, h);   /* cipzár */
                g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 1.5; for (double y = 6; y < h; y += 8) { g.beginPath(); g.moveTo(w * .985, y); g.lineTo(w, y); g.stroke(); g.beginPath(); g.moveTo(0, y); g.lineTo(w * .015, y); g.stroke(); }
                g.save(); g.translate(w * .935, h * .36); g.scale(-1, 1); g.fillStyle = "#101010"; g.font = "italic 900 15px Arial, sans-serif"; g.textAlign = "center"; g.fillText("ZEPHYR", 0, 0); g.restore();
                g.fillStyle = "#0a0a0b"; g.fillRect(0, h * .68, w, h * .1); g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(0, h * .685, w, 2);   /* derékheveder */
                g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1; foreach (var u in new[] { .12, .3, .45, .55, .7, .88 }) { g.beginPath(); g.moveTo(w * u, 0); g.lineTo(w * u, h); g.stroke(); }
            });
            return _zvTex;
        }
        /* =====================================================================================================================
           2026-11-15 01:19 (tulajdonos: „a mancsaftok legyenek sokkal részletesebben kidolgozottak, olyan részletességgel, mint a család, amit az
           ügyvédes weboldalhoz csináltunk, sőt ha az egyszerűbb, használd azokat”) – A LEGÉNYSÉG AZ UGYVEDHEZ.HU CSALÁD-FIGURÁIBÓL ÉPÜL
           (forras/csalad → 05bz-csalad.js: FAM.Character): élő arc pislogással, szemmozgással és mimikával, ötujjú kéz (a szkótát / rudat markolja),
           tincsekből épülő, a szélben lobogó haj, redőzött ruha, cipő fűzővel. Valósághű (nem rajzfilm-) arányok: 1,78 m, kisebb fej, hosszú láb.
           A csontváz a posePerson felé ugyanazt a felületet adja (csípő, törzs, fej, karok, lábak), így minden hajón változatlanul ül, kihasal, húz.
           Teljesítmény: a fizikai anyagok helyett szabványos anyagok (Quest), az ellenfeleken ritkább haj; az álló részek a figurán belül össze vannak olvasztva.
           ===================================================================================================================== */
        // BR2-TODO: a FAM (window.FAM, 05bz-csalad.js) a térképen nem szerepel – a 05bz átírásának kell a G.FAM típust/tagot (CAST, Character, rng, lockGeometry, windify, windDepth, mergeGeometries, WIND) adnia.
        public static int famN = 0;
        public static void famStd(THREE.Object3D root)
        {
            var cache = new Dictionary<THREE.Material, THREE.Material>();
            root.traverse((m) =>
            {
                if (!m.isMesh || m.material == null || !m.material.isMeshPhysicalMaterial) return; var om = m.material;
                if (!cache.has(om))
                {
                    var nm = new THREE.MeshStandardMaterial(new THREE.MatParams { color = om.color, map = om.map, roughness = om.roughness, metalness = om.metalness, transparent = om.transparent, opacity = om.transmission > .5 ? JsMath.min(om.opacity, .25) : om.opacity, side = om.side, depthWrite = om.depthWrite, emissive = om.emissive, emissiveIntensity = om.emissiveIntensity, alphaTest = om.alphaTest, vertexColors = om.vertexColors });
                    // BR2-TODO: JS-ben az onBeforeCompile forrásszövegében keresi az "uWind"-et; C#-ban a FAM.windify a userData["uWind"] jelzőt kell, hogy beállítsa.
                    if (om.onBeforeCompile != null && om.userData != null && om.userData.truthy("uWind")) { nm.onBeforeCompile = om.onBeforeCompile; nm.customProgramCacheKey = () => "fam-wind-" + or_(om.userData.str("kind"), "") + Js.str(om.onBeforeCompile.GetHashCode()); }
                    else if (om.onBeforeCompile != null) { nm.onBeforeCompile = om.onBeforeCompile; nm.customProgramCacheKey = () => "fam-" + om.uuid; }
                    nm.userData = om.userData; W.disposables.push(nm); cache.set(om, nm);
                }
                m.material = cache.get(om);
            });
        }
        public static THREE.Group bananaHat(THREE.Object3D head)
        {
            var lt = canvasTex(256, 128, (gg, w, h) =>
            {
                var gr = gg.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5f9a2c"); gr.addColorStop(1, "#3f7a1e"); gg.fillStyle = gr; gg.fillRect(0, 0, w, h);
                gg.strokeStyle = "rgba(220,240,160,.75)"; gg.lineWidth = 4; gg.beginPath(); gg.moveTo(0, h * .92); gg.lineTo(w, h * .92); gg.stroke();
                gg.strokeStyle = "rgba(30,70,15,.55)"; gg.lineWidth = 1.5; for (double x = -h; x < w; x += 9) { gg.beginPath(); gg.moveTo(x, h * .9); gg.lineTo(x + h * .5, 0); gg.stroke(); }
                gg.fillStyle = "rgba(140,110,40,.5)"; for (int k = 0; k < 6; k++) { gg.beginPath(); gg.ellipse(JsMath.random() * w, JsMath.random() * h * .8, 6, 3, 0, 0, TAU); gg.fill(); }
            });
            var lm = std(new THREE.MatParams { map = lt, roughness = .55, side = THREE.DoubleSide }); var bh = new THREE.Group(); bh.position.set(0, .17, -.005); bh.rotation.y = JsMath.PI / 2; head.add(bh);
            foreach (var sd in new[] { -1, 1 })
            {
                var sh = new THREE.Shape(); sh.moveTo(-.19, 0); sh.lineTo(.19, 0); sh.lineTo(.03, .2); sh.lineTo(-.02, .19); sh.closePath(); var sg = new THREE.ShapeGeometry(sh); sg.rotateX(sd * -.32); sg.translate(0, 0, sd * .055); mesh(sg, lm, bh);
                var br = new THREE.BoxGeometry(.4, .045, .012); br.rotateX(sd * -.32); br.translate(0, .02, sd * .07); mesh(br, std(new THREE.MatParams { color = "#4f8a24", roughness = .6 }), bh);
            }
            mesh(new THREE.CylinderGeometry(.006, .008, .06, 5).rotateZ(.4).translate(.04, .22, 0), std(new THREE.MatParams { color = "#7a8a2a", roughness = .8 }), bh);
            return bh;
        }
        /* „KISÜTÉS” (tulajdonos 2026-11-14: „hogy ne zabálja a memóriát”): a távolabbi (ellenfél-) legénységen az arc és a kéz egy beállt
           kifejezésben / markolásban megfagy, és minden csont alatti részlet anyagonként egyetlen hálóvá olvad – ~120 helyett ~25 rajzolás/fő.
           A saját hajó legénysége és a bemutató modell teljes, élő részletességű marad. */
        /* keepHead (2026-11-15, tantermek): a fej érintetlen marad (pislogás, beszéd, tekintet), a test csontonként összeolvad – a csontváz továbbra is mozog */
        public static void famFreeze(FAM.Character c, bool keepHead = false)
        {
            for (int k = 0; k < 6; k++) { if (!keepHead) c.face.update(.5, k, new THREE.Vector2(0.0, 0.0)); foreach (var A in c.arms) { A.hand.set(keepHead ? "laza" : "fog"); A.hand.update(.5, 0); } }
            var bones = new HashSet<THREE.Object3D> { c.root, c.mover, c.squash, c.pelvis, c.spine, c.chest, c.neck, c.headG };
            foreach (var A in c.arms) foreach (var b in new[] { A.sh, A.elbow, A.wrist }) bones.Add(b);
            foreach (var Lg in c.legs) foreach (var b in new[] { Lg.hip, Lg.knee, Lg.foot }) bones.Add(b);
            c.root.updateMatrixWorld(true); var inv = new THREE.Matrix4(); var rel = new THREE.Matrix4();
            // BR2-TODO: a customDepthMaterial nincs az Object3D-szerződésben – a userData["customDepthMaterial"] hordozza.
            Func<THREE.Object3D, THREE.Material> cdm = (o) => o.userData != null ? o.userData.Get<THREE.Material>("customDepthMaterial") : null;
            foreach (var B in bones)
            {
                bool hd = keepHead && B == c.headG; var list = new List<THREE.Object3D>();
                Action<THREE.Object3D> walk = null;
                walk = (n) => n.children.forEach((ch) =>
                {
                    if (bones.Contains(ch)) return;
                    if (ch.isMesh && !ch.isInstancedMesh && ch.visible && ch.geometry.attributes.normal != null && !(hd && (ch.parent != c.head || ch.children.Count > 0 || (ch.geometry.morphAttributes != null && ch.geometry.morphAttributes.Count > 0) || (ch as THREE.Mesh)?.morphTargetInfluences != null))) list.push(ch);
                    if (!hd ? (!ch.isMesh || ch.children.Count > 0) : (ch == c.head)) walk(ch);
                });
                walk(B);
                if (list.Count < 2) continue; inv.copy(B.matrixWorld).invert(); var buckets = new Dictionary<string, List<THREE.Object3D>>();
                list.forEach((m) => { var key = m.material.uuid + "|" + m.geometry.attributes.keys().filter((k2) => k2 != "uv" || m.material.map != null).sort().join(",") + "|" + (cdm(m) != null ? cdm(m).uuid : ""); if (!buckets.has(key)) buckets.set(key, new List<THREE.Object3D>()); buckets.get(key).push(m); });
                buckets.forEach((ms, _k) =>
                {
                    bool keepUv = ms[0].material.map != null;
                    var geos = ms.map((m) =>
                    {
                        rel.multiplyMatrices(inv, m.matrixWorld); var g2 = m.geometry.index != null ? m.geometry.toNonIndexed() : m.geometry.clone(); g2.applyMatrix4(rel);
                        g2.attributes.keys().forEach((k2) => { if (!new List<string> { "position", "normal", "aSway", "aT", "aPhase", "aLen", "color" }.includes(k2) && !(k2 == "uv" && keepUv)) g2.deleteAttribute(k2); }); g2.morphAttributes = new Dictionary<string, List<THREE.BufferAttribute>>(); return g2;
                    });
                    THREE.BufferGeometry mg = null; try { mg = Dyn((Delegate)FAM.mergeGeometries, geos) as THREE.BufferGeometry; } catch (Exception) { mg = null; }
                    if (mg == null) return;
                    var nm = new THREE.Mesh(mg, ms[0].material); nm.userData["customDepthMaterial"] = cdm(ms[0]); nm.castShadow = ms[0].castShadow; nm.renderOrder = ms[0].renderOrder; B.add(nm); W.disposables.push(mg);
                    ms.forEach((m) => { m.parent.remove(m); });
                });
            }
            c._frozen = true;
        }
        public static THREE.Group makeFamPerson(JsObj o)
        {
            int sd0 = (int)or_(o.num("seed", 0), 0); string key = "_lg" + Js.str(famN++); bool cast = o.truthy("beard");
            double lod = (o.has("lod") && o["lod"] != null) ? o.num("lod") : (Js.truthy(W._famFull) || o.truthy("full") ? 1 : .5);
            string hairC = cast ? "#5e4228" : or_(o.str("hair"), HAIR[sd0 % 6]); var brow = new THREE.Color(hairC).multiplyScalar(.7).getStyle();
            /* 2026-12-16: a szereplőlista (FAMM.CAST) típusos szótár – a próbaszereplő típusos CastP-ként kerül bele (a JsObj-átalakítás InvalidCast-tal elszállt) */
            var castD = (Dictionary<string, FAMM.CastP>)FAM.CAST;
            castD[key] = new FAMM.CastP
            {
                name = "Matróz", kind = "ember", height = 1.78, H = .118, sc = new double[] { 1, 1.07, .99 }, skin = or_(o.str("skin"), SKIN[sd0 % 5]), lip = "#B9776E", hairC = hairC, brow = brow,
                hair = cast ? "antik-hosszu" : (o.truthy("cap") || o.truthy("sunhat") || o.truthy("banana") ? "rovid-kocos" : new[] { "rovid-kocos", "rovid-kocos", "hosszu-hullamos" }[sd0 % 3]), hairAmp = cast ? 1.5 : .9, hairCount = lod < 1 ? 110.0 : cast ? 300.0 : (double?)null,
                iris = new[] { "#5B7FA6", "#4E7A5C", "#6B4A2F", "#5B6E7E" }[sd0 % 4], top = or_(o.str("top"), "#1f5fa8"), bottom = or_(o.str("bot"), "#27303c"), shoes = or_(o.str("shoe"), "#f2f2f2"), sole = o.truthy("pro") ? "#e8e8e8" : "#d9d6cc",
                b = new FAMM.Body { sh = .205, hip = .165, torso = .5, leg = .82, arm = .64, belly = 1.0 }, sleeve = (o["sleeve"] is bool slb && !slb) ? "rovid" : "hosszu", bareLegs = o.truthy("bareLegs"), stubble = o.truthy("pro") || sd0 % 2 == 1, hand = .092, browW = .26, lashes = false
            };
            var c = new FAM.Character(key, new JsObj { ["expr"] = cast ? "vidam" : new[] { "hatarozott", "vidam", "gondolkodo" }[sd0 % 3] }); castD.Remove(key);
            c.blob.visible = false; famStd(c.root); c.root.userData["noMerge"] = true; c.root.traverse((m) => { if (m.isMesh) m.castShadow = false; });
            var g = new THREE.Group(); g.add(c.root);
            var sk = c.skin; var T = .5;
            /* MENTŐMELLÉNY a ruha fölött (Zephyr: piros-fekete, hátul egyszínű fekete) – a törzs redőzött profiljára szabva */
            if (o.truthy("zvest") || o.truthy("vest"))
            {
                var pr = new List<double[]> { new[] { .04, .02 }, new[] { .205, .03 }, new[] { .215, .14 }, new[] { .222, .3 }, new[] { .224, .42 }, new[] { .2, .48 }, new[] { .13, .505 } }.map((ry) => new THREE.Vector2(ry[0] * 1.06, ry[1])); var vg = new THREE.LatheGeometry(pr, 40);
                vg.scale(1, 1, .84); var vm = o.truthy("zvest") ? std(new THREE.MatParams { map = zephyrVestTex(), roughness = .55 }) : std(new THREE.MatParams { color = o.str("vest"), roughness = .6 }); mesh(vg, vm, c.spine);
                if (o.truthy("zvest"))
                {
                    var bk = mesh(new THREE.BoxGeometry(.07, .045, .02), std(new THREE.MatParams { color = "#0c0c0d", roughness = .4 }), c.spine); bk.position.set(0, .14, .2);
                    foreach (var sd in new[] { -1, 1 }) { var sp = new THREE.CapsuleGeometry(.04, .1, 3, 8); sp.rotateZ(JsMath.PI / 2); sp.translate(sd * .13, .5, 0); sp.scale(1, 1, .9); mesh(sp, std(new THREE.MatParams { color = "#c8101c", roughness = .55 }), c.spine); }
                    var cl = new THREE.TorusGeometry(.1, .028, 6, 18, JsMath.PI * 1.25); cl.rotateX(JsMath.PI / 2); cl.rotateY(JsMath.PI * .375 + JsMath.PI); cl.translate(0, .52, -.01); mesh(cl, std(new THREE.MatParams { color = "#17181b", roughness = .6 }), c.spine);
                }
            }
            /* kiegészítők a régi fej-koordinátákban (gömb középpont y = .09, r ≈ .112) – a családfej H = .118-as gömbjére igazítva */
            var acc = new THREE.Group(); double kk = .118 / .112; acc.scale.setScalar(kk); acc.position.y = -.09 * kk + .004; c.head.add(acc);
            if (o.truthy("cap")) { var cp = new THREE.SphereGeometry(.136, 22, 10, 0, TAU, 0, JsMath.PI * .47); cp.scale(1, 1.02, 1.06); cp.translate(0, .1, -.006); mesh(cp, std(new THREE.MatParams { color = o.str("cap"), roughness = .7 }), acc); var br = new THREE.CylinderGeometry(.09, .09, .008, 20, 1, false, -JsMath.PI / 2, JsMath.PI); br.scale(1.05, 1, 1.2); br.translate(0, .125, .1); mesh(br, std(new THREE.MatParams { color = o.str("cap"), roughness = .7 }), acc); mesh(new THREE.SphereGeometry(.012, 8, 6).translate(0, .238, 0), std(new THREE.MatParams { color = o.str("cap"), roughness = .7 }), acc); }
            if (o.truthy("sunhat")) { var hb = new THREE.CylinderGeometry(.24, .26, .012, 28); hb.translate(0, .16, 0); mesh(hb, std(new THREE.MatParams { color = o.str("sunhat"), roughness = .9 }), acc); var hc = new THREE.CylinderGeometry(.11, .125, .1, 20); hc.translate(0, .21, 0); mesh(hc, std(new THREE.MatParams { color = o.str("sunhat"), roughness = .9 }), acc); var bd = new THREE.CylinderGeometry(.127, .127, .025, 20, 1, true); bd.translate(0, .17, 0); mesh(bd, std(new THREE.MatParams { color = "#5a3a22", roughness = .7, side = THREE.DoubleSide }), acc); }
            if (o.truthy("glasses") || o.truthy("pro"))
            {
                var gm = std(new THREE.MatParams { color = "#0d0f12", roughness = .15, metalness = .5 });
                foreach (var sd in new[] { -1, 1 })
                {
                    var ln = new THREE.SphereGeometry(.03, 14, 8, 0, TAU, 0, JsMath.PI * .4); ln.rotateX(JsMath.PI / 2); ln.scale(1.25, .85, .5); ln.translate(sd * .041, .118, .103); mesh(ln, std(new THREE.MatParams { color = o.truthy("pro") ? "#20303c" : "#101418", roughness = .05, metalness = .8 }), acc);
                    var tm = new THREE.BoxGeometry(.006, .008, .11); tm.translate(sd * .1, .125, .05); mesh(tm, gm, acc);
                }
                var br = new THREE.BoxGeometry(.03, .006, .008); br.translate(0, .126, .112); mesh(br, gm, acc);
            }
            if (o.truthy("banana")) bananaHat(acc).position.y -= .05;
            if (o.truthy("cap") || o.truthy("sunhat")) c.hair.scale.set(.93, .9, .93);
            /* kesztyű (versenyzők): a kéz anyaga fekete, csúszásgátló */
            if (o.truthy("pro")) { var gl = std(new THREE.MatParams { color = "#1b1d22", roughness = .85 }); foreach (var A in c.arms) A.hand.group.traverse((m) => { if (m.isMesh) m.material = gl; }); }
            /* HAJÓTÖRÖTT (rönktutaj): évek óta nyíró nélkül – vállon túl érő, a naptól kiszőkült, csimbókos haj (antik-hosszú, erősebb szél) +
               a mellkasig érő, kócos szakáll és lelógó bajusz: tincsenként, a szélben lobogva (a tincsek töve sötétebb, a vége kifakult) */
            if (cast)
            {
                double H = .118; var f = c.face; var R = (Func<double>)Dyn((Delegate)FAM.rng, (double)(77 + sd0)); var geos = new List<THREE.BufferGeometry>(); Func<double, double, double, THREE.Vector3> V3 = (x, y, z) => new THREE.Vector3(x, y, z);
                for (int i = 0; i < 150; i++)
                {
                    double a = (R() * 2 - 1) * 1.45, x0 = JsMath.sin(a) * H * .8, y0 = -H * (.5 + R() * .3) + JsMath.pow(JsMath.abs(JsMath.sin(a)), 1.5) * H * .42, z0 = (f.Z != null ? f.Z(x0 * .9, y0) : JsMath.cos(a) * H * .8) - H * .02;
                    double L = H * (1.6 + R() * 1.4) * (1 - JsMath.abs(a) * .25); var pts = new List<THREE.Vector3> { V3(x0, y0, z0) }; var p = pts[0].clone(); var d = V3(JsMath.sin(a) * .35 + (R() - .5) * .3, -1, .55 + R() * .2).normalize();
                    for (int k = 1; k <= 6; k++) { d.y -= .25; d.x += (R() - .5) * .5; d.z -= .12; d.normalize(); p = p.clone().addScaledVector(d, L / 6); if (p.z < H * .15 && p.y < -H * .9) p.z = H * .15 + (R() * .02); pts.push(p); }
                    // BR2-TODO: a FAM.lockGeometry paramétertípusa (LockOpts) futásidőben egyeztetendő.
                    geos.push((THREE.BufferGeometry)Dyn((Delegate)FAM.lockGeometry, pts, H * (.07 + R() * .05), new JsObj { ["tip"] = .12, ["segs"] = 10.0, ["radial"] = 4.0, ["flat"] = .5, ["phase"] = R() }));
                }
                for (int i = 0; i < 40; i++)
                {
                    int s = i % 2 != 0 ? 1 : -1; double x0 = s * H * (.02 + R() * .2), y0 = -H * .28 + R() * H * .04, z0 = (f.Z != null ? f.Z(x0, y0) : H * .9) + H * .01; var pts = new List<THREE.Vector3> { V3(x0, y0, z0) }; var p = pts[0].clone();
                    for (int k = 1; k <= 5; k++) { p = p.clone().add(V3(s * H * .05, -H * .06 * k * .6, -H * .006 * k)); pts.push(p); }
                    geos.push((THREE.BufferGeometry)Dyn((Delegate)FAM.lockGeometry, pts, H * .035, new JsObj { ["tip"] = .2, ["segs"] = 7.0, ["radial"] = 4.0, ["phase"] = R() }));
                }
                var bc = new THREE.Color("#6a4a2a"); var bm = (THREE.Material)Dyn((Delegate)FAM.windify, new THREE.MeshStandardMaterial(new THREE.MatParams { color = bc, roughness = .75, side = THREE.DoubleSide }), "hair", new JsObj { ["amp"] = .9 });
                /* a tincsek vége kifakult: a „aT” (tő 0 → vég 1) alapján a színt a világosabb, napszítta árnyalat felé keverjük */
                // BR2-TODO: GLSL-patch – a Unity-ben a hajshader (FAM) HLSL-párjának kell a vTip-keverést megvalósítania.
                var ob = bm.onBeforeCompile; bm.onBeforeCompile = (sh) =>
                {
                    ob(sh); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vTip;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvTip = aT;");
                    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vTip;").replace("vec4 diffuseColor = vec4( diffuse, opacity );", "vec4 diffuseColor = vec4( mix(diffuse, vec3(.62,.47,.28), smoothstep(.4,1.,vTip)), opacity );");
                };
                bm.customProgramCacheKey = () => "fam-beard-tip"; W.disposables.push(bm);
                var bmesh = mesh(Dyn((Delegate)FAM.mergeGeometries, geos) as THREE.BufferGeometry, bm, c.head); bmesh.userData["customDepthMaterial"] = Dyn((Delegate)FAM.windDepth, "hair", .9);
                /* a haj vége is kifakul (ugyanaz a keverés a fejhaj anyagán) */
                c.hair.traverse((m) =>
                {
                    if (m.isMesh && m.material.onBeforeCompile != null && m.material.userData != null && m.material.userData.truthy("uWind") && !m.material.userData.truthy("tip"))
                    {
                        var mm = m.material; var ob2 = mm.onBeforeCompile; mm.userData["tip"] = 1.0;
                        mm.onBeforeCompile = (sh) =>
                        {
                            ob2(sh); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vTip;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvTip = aT;");
                            sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vTip;").replace("vec4 diffuseColor = vec4( diffuse, opacity );", "vec4 diffuseColor = vec4( mix(diffuse, vec3(.66,.5,.3), smoothstep(.45,1.,vTip)), opacity );");
                        };
                        mm.customProgramCacheKey = () => "fam-hair-tip"; mm.needsUpdate = true;
                    }
                });
            }
            if (!Js.truthy(W._famFull) && !o.truthy("full")) famFreeze(c);
            var L0 = c.legs[0]; var L1 = c.legs[1]; var A0 = c.arms[0]; var A1 = c.arms[1];
            var P = new PersonP
            {
                g = g, hips = c.pelvis, torso = c.spine, head = c.headG, aL = new ArmP { sh = A0.sh, el = A0.elbow }, aR = new ArmP { sh = A1.sh, el = A1.elbow }, lL = new LegP { hp = L0.hip, kn = L0.knee }, lR = new LegP { hp = L1.hip, kn = L1.knee },
                t = JsMath.random() * 9, fall = 0, wave = o.num("wave", 0), sit = o.num("sit", 0), shout = 0, fam = c, hy = c.pelvis.position.y, lt = .82 * .52, ls = .82 * .46 + .05
            };
            g.userData["P"] = P; return g;
        }
        public static THREE.Group makePerson(JsObj o)
        {
            o = o ?? new JsObj(); if (!o.truthy("old") && !(W.famCrew is bool fc && !fc) && FAM.CAST != null) return makeFamPerson(o);
            int seed = (int)or_(o.num("seed", 0), 0);
            var g = new THREE.Group(); var sk = std(new THREE.MatParams { color = or_(o.str("skin"), SKIN[seed % 5]), roughness = .75 }); var top = std(new THREE.MatParams { color = or_(o.str("top"), "#1f5fa8"), roughness = .8 }); var bot = std(new THREE.MatParams { color = or_(o.str("bot"), "#27303c"), roughness = .85 }); var hr = std(new THREE.MatParams { color = or_(o.str("hair"), HAIR[seed % 6]), roughness = .9 });
            var hips = new THREE.Group(); hips.position.y = .9; g.add(hips);
            var torso = new THREE.Group(); hips.add(torso);
            { var tg = new THREE.CapsuleGeometry(.155, .36, 4, 12); tg.scale(1, 1, .72); tg.translate(0, .33, 0); mesh(tg, top, torso); }
            if (o.truthy("zvest"))
            {
                var vg = new THREE.CapsuleGeometry(.178, .3, 6, 24); vg.scale(1.03, 1, .82); vg.translate(0, .33, 0); mesh(vg, std(new THREE.MatParams { map = zephyrVestTex(), roughness = .55 }), torso);
                var bk = mesh(new THREE.BoxGeometry(.07, .045, .02), std(new THREE.MatParams { color = "#0c0c0d", roughness = .4 }), torso); bk.position.set(0, .22, .148);
                foreach (var sd in new[] { -1, 1 }) { var sp = new THREE.CapsuleGeometry(.05, .12, 3, 8); sp.rotateZ(JsMath.PI / 2); sp.translate(sd * .12, .6, 0); mesh(sp, std(new THREE.MatParams { color = "#c8101c", roughness = .55 }), torso); }   /* vállpántok */
                var cl = new THREE.TorusGeometry(.105, .03, 6, 18, JsMath.PI * 1.25); cl.rotateX(JsMath.PI / 2); cl.rotateY(JsMath.PI * .375 + JsMath.PI); cl.translate(0, .6, -.01); mesh(cl, std(new THREE.MatParams { color = "#17181b", roughness = .6 }), torso);
            }   /* gallér hátul */
            else if (o.truthy("vest")) { var vg = new THREE.CapsuleGeometry(.175, .28, 4, 12); vg.scale(1.02, 1, .8); vg.translate(0, .34, 0); mesh(vg, std(new THREE.MatParams { color = o.str("vest"), roughness = .6 }), torso); }
            var neck = mesh(new THREE.CylinderGeometry(.05, .058, .09, 10), sk, torso); neck.position.y = .63;
            var head = new THREE.Group(); head.position.y = .7; torso.add(head);
            {
                var hg = new THREE.SphereGeometry(.112, 18, 14); hg.scale(.9, 1.08, 1); hg.translate(0, .09, 0); mesh(hg, sk, head);
                var hair = new THREE.SphereGeometry(.12, 18, 10, 0, TAU, 0, JsMath.PI * .52); hair.rotateX(-.28); hair.translate(0, .1, -.012); mesh(hair, hr, head);
                var nose = new THREE.ConeGeometry(.018, .05, 6); nose.rotateX(JsMath.PI / 2); nose.translate(0, .08, .11); mesh(nose, sk, head);
                foreach (var sd in new[] { -1, 1 }) { var e = mesh(new THREE.SphereGeometry(.014, 8, 6), std(new THREE.MatParams { color = "#1a1a1a", roughness = .3 }), head); e.position.set(sd * .04, .115, .098); }
                if (o.truthy("cap")) { var cp = new THREE.SphereGeometry(.125, 16, 8, 0, TAU, 0, JsMath.PI * .45); cp.translate(0, .115, 0); mesh(cp, std(new THREE.MatParams { color = o.str("cap"), roughness = .7 }), head); var br = new THREE.BoxGeometry(.16, .012, .11); br.translate(0, .14, .13); mesh(br, std(new THREE.MatParams { color = o.str("cap"), roughness = .7 }), head); }
                /* 01:11 (tulajdonos): NAGY, ÁPOLATLAN ARCSZŐRZET – bozontos, egyenetlen szakáll az álltól fülig, csimbókokban lelógó szálak, lekonyuló bajusz,
                   borostás pofaszakáll, kócos, szanaszét álló haj; a szőrzet tincsenként kissé eltérő árnyalatú (napszítta, sós) */
                if (o.truthy("beard"))
                {
                    double xr2 = 1313 + seed; Func<double> R2 = () => (xr2 = (xr2 * 16807) % 2147483647) / 2147483647; var bc = new List<string> { "#5a3d24", "#6b4a2c", "#4a3220", "#7a5a38", "#3d2a1a" }; var bm = bc.map((cc) => std(new THREE.MatParams { color = cc, roughness = 1 }));
                    for (int k = 0; k < 46; k++)
                    {
                        double a = -1.25 + R2() * 2.5, yy = -.03 + R2() * .1 - JsMath.cos(a) * .02, rr = .085 + R2() * .03, sz = .022 + R2() * .02; var sg = new THREE.IcosahedronGeometry(sz, 0); sg.scale(1, 1.3 + R2() * .6, .8);
                        sg.translate(JsMath.sin(a) * rr, yy + .015, JsMath.cos(a) * rr * .95 - .005); mesh(sg, bm[k % 5], head);
                    }
                    for (int k = 0; k < 16; k++) { double a = -.9 + R2() * 1.8; var cg = new THREE.ConeGeometry(.012 + R2() * .012, .06 + R2() * .09, 4); cg.rotateX(JsMath.PI + (R2() - .5) * .5); cg.rotateZ((R2() - .5) * .6); cg.translate(JsMath.sin(a) * .07, -.04 - R2() * .04, JsMath.cos(a) * .075); mesh(cg, bm[(k + 2) % 5], head); }
                    foreach (var sd in new[] { -1, 1 })
                    {
                        var mg = new THREE.CapsuleGeometry(.012, .05, 3, 6); mg.rotateZ(sd * (1.1 + R2() * .3)); mg.translate(sd * .03, .052, .108); mesh(mg, bm[1], head);
                        for (int k = 0; k < 6; k++) { var pg = new THREE.IcosahedronGeometry(.02 + R2() * .012, 0); pg.translate(sd * (.1 + R2() * .015), .06 + k * .016, .02 + R2() * .03); mesh(pg, bm[k % 5], head); }
                    }
                    for (int k = 0; k < 22; k++)
                    {
                        double a = R2() * TAU, el = R2() * 1.1; var cg = new THREE.ConeGeometry(.018 + R2() * .014, .07 + R2() * .07, 4); cg.rotateX(-JsMath.PI / 2 + (R2() - .5) * 1.2); cg.rotateY(a);
                        cg.translate(JsMath.cos(a) * .1 * JsMath.cos(el * .8), .14 + JsMath.sin(el) * .07, JsMath.sin(a) * .1 * JsMath.cos(el * .8) - .01); mesh(cg, bm[k % 5], head);
                    }
                }
                /* 01:17 (tulajdonos: „a haja is legyen hosszú és ápolatlan, mint egy hajótöröttnek, akinek minden szőrzete megnőtt”) – a hajótörött-kinézet
                   (mint évekig egy szigeten): vállon túl érő, kócos, csimbókokba összeállt, tincsenként kunkorodó haj, a vége a naptól és a sós víztől kiszőkült;
                   a szakáll a mellkasig ér, szintén kifakult végekkel; bozontos szemöldök. */
                if (o.truthy("beard"))
                {
                    double xr3 = 2718 + seed; Func<double> R3 = () => (xr3 = (xr3 * 16807) % 2147483647) / 2147483647; var root = std(new THREE.MatParams { color = "#4a3220", roughness = 1 }); var mid = std(new THREE.MatParams { color = "#7a5a36", roughness = 1 }); var tip = std(new THREE.MatParams { color = "#b89a64", roughness = 1 });
                    Action<THREE.Vector3, THREE.Vector3, double, double, int> strand = (p0, dir, len, r0, n) =>
                    {
                        var p = p0.clone(); var d = dir.clone().normalize();
                        for (int k = 0; k < n; k++)
                        {
                            double t = (double)k / n, seg = len / n; d.y -= 1.1 + .4 * t; d.x += (R3() - .5) * .45; d.z += (R3() - .5) * .35; d.normalize(); var q = p.clone().addScaledVector(d, seg);
                            rodBetween(p, q, r0 * (1 - t * .75), t < .34 ? root : t < .7 ? mid : tip, head, 5); p = q;
                        }
                    };
                    /* hosszú haj: a fejtetőről és a tarkóról hátra és a vállakra omlik */
                    for (int k = 0; k < 64; k++)
                    { /* tőpont a fejbőrön: a fejtető, a halánték és a tarkó (az arc elől szabadon marad) */
                        double a = (R3() * 1.5 + .25) * JsMath.PI, el = .1 + R3() * 1.1, nx = JsMath.cos(a) * JsMath.cos(el), nz = -JsMath.abs(JsMath.sin(a)) * JsMath.cos(el) * (1 - .6 * JsMath.max(0, JsMath.abs(JsMath.cos(a)) - .6)), ny = JsMath.sin(el);
                        var sp = new THREE.Vector3(nx * .118, .1 + ny * .12, nz * .12 - .005); var dir = new THREE.Vector3(nx * .9, -.35, nz * .9 - .25); strand(sp, dir, .28 + R3() * .22, .013 + R3() * .008, 5);
                    }
                    /* a homlokba lógó, kócos tincsek */
                    for (int k = 0; k < 9; k++) { double x = (R3() - .5) * .16; strand(new THREE.Vector3(x, .2, .06), new THREE.Vector3(x * 2, .5, 1), .07 + R3() * .05, .011, 2); }
                    /* a mellkasig érő szakáll: lelógó, kifakult végű csimbókok */
                    for (int k = 0; k < 18; k++) { double a = -1 + R3() * 2; strand(new THREE.Vector3(JsMath.sin(a) * .07, -.01 - R3() * .03, JsMath.cos(a) * .075), new THREE.Vector3(JsMath.sin(a) * .3, -.2, .55), .14 + R3() * .14, .02 + R3() * .01, 3); }
                    /* bozontos szemöldök */
                    foreach (var sd in new[] { -1, 1 }) { for (int k = 0; k < 4; k++) { var eg = new THREE.ConeGeometry(.008, .03, 4); eg.rotateZ(sd * (1.2 + R3() * .5)); eg.translate(sd * (.025 + k * .013), .148 + R3() * .008, .1); mesh(eg, root, head); } }
                }
                /* 00:53 (tulajdonos): BANÁNLEVÉL CSÁKÓ – összehajtogatott papírcsákó formájú, banánlevélből: a két háromszög-oldal a fejtetőn gerincben
                   találkozik, alul felhajtott szegély, a levél zöld, középér és párhuzamos oldalerek, szakadozott szél, egy levélszár-pöcök a csúcson */
                if (o.truthy("banana"))
                {
                    var lt = canvasTex(256, 128, (gg, w, h) =>
                    {
                        var gr = gg.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5f9a2c"); gr.addColorStop(1, "#3f7a1e"); gg.fillStyle = gr; gg.fillRect(0, 0, w, h);
                        gg.strokeStyle = "rgba(220,240,160,.75)"; gg.lineWidth = 4; gg.beginPath(); gg.moveTo(0, h * .92); gg.lineTo(w, h * .92); gg.stroke();
                        gg.strokeStyle = "rgba(30,70,15,.55)"; gg.lineWidth = 1.5; for (double x = -h; x < w; x += 9) { gg.beginPath(); gg.moveTo(x, h * .9); gg.lineTo(x + h * .5, 0); gg.stroke(); }
                        gg.fillStyle = "rgba(140,110,40,.5)"; for (int k = 0; k < 6; k++) { gg.beginPath(); gg.ellipse(JsMath.random() * w, JsMath.random() * h * .8, 6, 3, 0, 0, TAU); gg.fill(); }
                    });
                    var lm = std(new THREE.MatParams { map = lt, roughness = .55, side = THREE.DoubleSide }); var bh = new THREE.Group(); bh.position.set(0, .17, -.005); bh.rotation.y = JsMath.PI / 2; head.add(bh);
                    foreach (var sd in new[] { -1, 1 })
                    {
                        var sh = new THREE.Shape(); sh.moveTo(-.19, 0); sh.lineTo(.19, 0); sh.lineTo(.03, .2); sh.lineTo(-.02, .19); sh.closePath(); var sg = new THREE.ShapeGeometry(sh); sg.rotateX(sd * -.32); sg.translate(0, 0, sd * .055); mesh(sg, lm, bh);
                        var br = new THREE.BoxGeometry(.4, .045, .012); br.rotateX(sd * -.32); br.translate(0, .02, sd * .07); mesh(br, std(new THREE.MatParams { color = "#4f8a24", roughness = .6 }), bh);
                    }
                    mesh(new THREE.CylinderGeometry(.006, .008, .06, 5).rotateZ(.4).translate(.04, .22, 0), std(new THREE.MatParams { color = "#7a8a2a", roughness = .8 }), bh);
                }
                if (o.truthy("glasses")) { var gl = new THREE.BoxGeometry(.17, .035, .02); gl.translate(0, .115, .108); mesh(gl, std(new THREE.MatParams { color = "#0d0f12", roughness = .2, metalness = .5 }), head); }
                if (o.truthy("sunhat")) { var hb = new THREE.CylinderGeometry(.24, .26, .02, 20); hb.translate(0, .17, 0); mesh(hb, std(new THREE.MatParams { color = o.str("sunhat"), roughness = .9 }), head); var hc = new THREE.CylinderGeometry(.11, .13, .1, 16); hc.translate(0, .22, 0); mesh(hc, std(new THREE.MatParams { color = o.str("sunhat"), roughness = .9 }), head); }
                if (o.truthy("pro"))
                {
                    foreach (var sd in new[] { -1, 1 })
                    {
                        var ea = new THREE.SphereGeometry(.026, 8, 6); ea.scale(.5, 1, .8); ea.translate(sd * .1, .095, -.005); mesh(ea, sk, head);
                        var bw = new THREE.BoxGeometry(.045, .01, .012); bw.rotateZ(sd * -.15); bw.translate(sd * .042, .145, .1); mesh(bw, hr, head);
                        var wh = new THREE.SphereGeometry(.017, 8, 6); wh.scale(1.2, .8, .6); wh.translate(sd * .04, .115, .093); mesh(wh, std(new THREE.MatParams { color = "#f4f1ea", roughness = .3 }), head);
                    }
                    var ch = new THREE.SphereGeometry(.06, 10, 8); ch.scale(1, .7, .8); ch.translate(0, .015, .06); mesh(ch, sk, head);
                    var sg = new THREE.BoxGeometry(.19, .04, .02); sg.translate(0, .118, .112); mesh(sg, std(new THREE.MatParams { color = "#101418", roughness = .1, metalness = .6 }), head);
                }
                var mouth = mesh(new THREE.TorusGeometry(.028, .006, 4, 10, JsMath.PI), std(new THREE.MatParams { color = "#7a2a22" }), head); mouth.position.set(0, .045, .1); mouth.rotation.z = JsMath.PI; head.userData["mouth"] = mouth;
            }
            Func<int, ArmP> arm = (sd) =>
            {
                var sh = new THREE.Group(); sh.position.set(sd * .2, .52, 0); torso.add(sh);
                var ua = new THREE.CapsuleGeometry(.048, .24, 3, 8); ua.translate(0, -.15, 0); mesh(ua, (o["sleeve"] is bool slv && !slv) ? sk : top, sh);
                var el = new THREE.Group(); el.position.y = -.3; sh.add(el); var fa = new THREE.CapsuleGeometry(.042, .22, 3, 8); fa.translate(0, -.14, 0); mesh(fa, sk, el);
                var hd = mesh(new THREE.SphereGeometry(.05, 10, 8), o.truthy("pro") ? std(new THREE.MatParams { color = "#1b1d22", roughness = .8 }) : sk, el); hd.position.y = -.3;
                if (o.truthy("pro")) { hd.scale.set(.8, 1.15, .6); var th = new THREE.CapsuleGeometry(.014, .035, 2, 6); th.rotateZ(sd * .6); th.translate(sd * -.035, -.29, .02); mesh(th, std(new THREE.MatParams { color = "#1b1d22", roughness = .8 }), el); }
                return new ArmP { sh = sh, el = el };
            };
            Func<int, LegP> leg = (sd) =>
            {
                var hp = new THREE.Group(); hp.position.set(sd * .09, 0, 0); hips.add(hp);
                var th = new THREE.CapsuleGeometry(.07, .34, 3, 8); th.translate(0, -.22, 0); mesh(th, bot, hp);
                var kn = new THREE.Group(); kn.position.y = -.44; hp.add(kn); var sn = new THREE.CapsuleGeometry(.055, .34, 3, 8); sn.translate(0, -.2, 0); mesh(sn, o.truthy("bareLegs") ? sk : bot, kn);
                var ft = new THREE.BoxGeometry(.09, .06, .22); ft.translate(0, -.42, .05); mesh(ft, std(new THREE.MatParams { color = or_(o.str("shoe"), "#f2f2f2"), roughness = .7 }), kn);
                if (o.truthy("pro")) { var bt = new THREE.CylinderGeometry(.06, .058, .14, 10); bt.translate(0, -.36, 0); mesh(bt, std(new THREE.MatParams { color = "#1b1d22", roughness = .7 }), kn); var sl = new THREE.BoxGeometry(.095, .02, .23); sl.translate(0, -.455, .05); mesh(sl, std(new THREE.MatParams { color = "#e8e8e8", roughness = .9 }), kn); }
                return new LegP { hp = hp, kn = kn };
            };
            var P = new PersonP { g = g, hips = hips, torso = torso, head = head, aL = arm(-1), aR = arm(1), lL = leg(-1), lR = leg(1), t = JsMath.random() * 9, fall = 0, wave = o.num("wave", 0), sit = o.num("sit", 0), shout = 0 };
            g.userData["P"] = P; return g;
        }
        /* póz: sit (0 áll – 1 ül), wave (integetés 0..1), hike (kihajlás 0..1, a test hátradől), fall (0..1: elesik, hanyatt, lábak fel), cheer */
        public static void posePerson(THREE.Object3D g, double dt, JsObj o)
        {
            var P = g.userData.Get<PersonP>("P"); if (P == null) return; P.t += dt; double t = P.t, sit = o["sit"] != null ? o.num("sit") : P.sit, wave = o["wave"] != null ? o.num("wave") : P.wave, hike = or_(o.num("hike", 0), 0), fall = or_(o.num("fall", 0), 0);
            double HY = or_(P.hy, .9), LT = or_(P.lt, .44), LS = or_(P.ls, .46);
            P.hips.position.y = HY - .45 * sit - .5 * fall; P.hips.rotation.x = 0;
            P.lL.hp.rotation.x = P.lR.hp.rotation.x = -1.45 * sit - 1.3 * fall + or_(o.num("legs", 0), 0); P.lL.kn.rotation.x = P.lR.kn.rotation.x = 1.5 * sit * (1 - hike) + .2 * fall;
            /* 2026-11-14 18:50: a láb soha nem lóghat bele a hajótestbe – ha o.floor (a padló magassága a csípőhöz képest) meg van adva, a térd annyit hajlik, hogy a talp a padlón legyen */
            if (o["floor"] != null)
            {
                double fl = o.num("floor"); double a = P.lL.hp.rotation.x, yk = -LT * JsMath.cos(a), need = (yk - fl) / LS;
                if (o.truthy("footOn") || -LS * JsMath.cos(a + P.lL.kn.rotation.x) + yk < fl) { double k = JsMath.acos(clamp(need, -1, 1)) - a; P.lL.kn.rotation.x = P.lR.kn.rotation.x = k; }
            }
            P.lL.hp.rotation.z = -.08 - .25 * fall; P.lR.hp.rotation.z = .08 + .25 * fall;
            P.torso.rotation.x = -hike * 1.05 - fall * 1.25 + .03 * JsMath.sin(t * 1.3); P.torso.rotation.z = .02 * JsMath.sin(t * .9);
            P.head.rotation.x = hike * .6 + fall * .4 + or_(o.num("look", 0), 0); P.head.rotation.y = (o["turn"] != null ? o.num("turn") : .35 * JsMath.sin(t * .37));
            double wv = JsMath.sin(t * 9) * .45;
            P.aR.sh.rotation.set(0, 0, wave > 0 ? wave * (2.6 + wv * .4) : .15 + fall * 1.6 + or_(o.num("armR", 0), 0)); P.aR.el.rotation.x = wave > 0 ? -.3 - wave * .3 : -.2 - fall * .4;
            P.aL.sh.rotation.set(o.truthy("pull") ? -.9 + .2 * JsMath.sin(t * 2) : 0, 0, -(.15 + fall * 1.6 + (o.truthy("cheer") ? 2.4 : 0))); P.aL.el.rotation.x = o.truthy("pull") ? -1.1 : -.2 - fall * .4;
            if (o.truthy("cheer")) P.aR.sh.rotation.z = 2.4 + wv * .2;
            if (fall > .01) { P.lL.hp.rotation.x += JsMath.sin(t * 14) * .25 * fall; P.lR.hp.rotation.x += JsMath.sin(t * 14 + 1.5) * .25 * fall; }
            var mo = P.head.userData.Get<THREE.Object3D>("mouth"); if (mo != null) mo.scale.set(1, 1 + or_(o.num("shout", 0), 0) * 2.5, 1);
            /* családfigura: élő arc (pislogás, szemmozgás, mimika – kiáltásnál nevet/kiált), markoló kezek, a szél lobogtatja a hajat */
            if (P.fam != null && !P.fam._frozen)
            {
                var c = P.fam; string want = or_(o.num("shout", 0), 0) > .3 || o.truthy("cheer") ? "nevet" : fall > .3 ? "meglepett" : hike > .5 ? "hatarozott" : null;
                if (want != null && c.exprName != want) { P._ex = or_(P._ex, c.exprName); c.setExpr(want); } else if (want == null && Js.truthy(P._ex)) { c.setExpr(P._ex); P._ex = null; }
                c.face.update(dt, t, new THREE.Vector2(clamp(-(o["turn"] != null ? o.num("turn") : 0) * .3, -.5, .5), 0.0));
                for (int i = 0; i < c.arms.Count; i++) { var A = c.arms[i]; A.hand.set((i == 0 ? o.truthy("pull") : true) && !(wave > 0 && i == 1) ? "fog" : wave > 0 && i == 1 ? "nyitott" : "laza"); A.hand.update(dt, t + A.s); }
            }
            if (P.fam != null) { double now = performance.now() / 1000; if (_famWindT != now) { var WD = FAM.WIND; _famWindT = now; WD.strength = .75; WD.update(0, now); } }
        }
        /// FAM.WIND._t megfelelője (a WindState-ben nincs _t mező).
        public static double _famWindT = double.NaN;

        /* --------------------------------------------------------------- közös dingi-test (lofton hajótest két oldalra), fedélzettel */
        public static DHull dinghyHull(JsObj o)
        {
            /* o: L (hossz), B (szélesség), D (oldalmagasság), rocker, bowR (orr kerekítés), stern (tükör szélessége 0..1), col, deck, stripe */
            double L = o.num("L"), B = o.num("B"), D = or_(o.num("D", 0), .5); int NU = 24, NT = 10; var pos = new List<double>(); var uvA = new List<double>(); var idx = new List<int>();
            Func<double, double> half = (u) => { double sb = o["stern"] != null ? o.num("stern") : .62, a = u < .5 ? sb + (1 - sb) * JsMath.sin(u / .5 * JsMath.PI / 2) : JsMath.pow(JsMath.cos((u - .5) / .5 * JsMath.PI / 2), or_(o.num("bowP", 0), .85)); return B / 2 * JsMath.max(.02, a); };
            Func<double, double> keel = (u) => -(D * .55) * (1 - JsMath.pow(JsMath.abs(u - .45) / .6, 2)) + or_(o.num("rocker", 0), .08) * JsMath.pow(JsMath.abs(u - .45) * 2, 2);
            Func<double, double> sheer = (u) => D * .42 + .06 * JsMath.pow(u, 3);
            Func<double, double> zOf = (u) => -L / 2 + u * L;
            for (int i = 0; i <= NU; i++)
            {
                double u = (double)i / NU, hb = half(u), kz = keel(u), sz = sheer(u);
                for (int j = 0; j <= NT; j++) { double th = (double)j / NT; foreach (var sd in new[] { -1, 1 }) { double x = sd * hb * JsMath.pow(JsMath.sin(th * JsMath.PI / 2), .8), y = kz + (sz - kz) * (1 - JsMath.cos(th * JsMath.PI / 2)); pos.push(x, y, zOf(u)); uvA.push(u, sd < 0 ? th * .5 : 1 - th * .5); } }
            }
            int W2 = (NT + 1) * 2;
            for (int i = 0; i < NU; i++) for (int j = 0; j < NT; j++) for (int s = 0; s < 2; s++) { int a = i * W2 + j * 2 + s, b = a + 2, c = a + W2, d = c + 2; if (s == 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvA, 2)); g.setIndex(idx); g.computeVertexNormals(); W.disposables.push(g);
            var tex = canvasTex(1024, 256, (gg, w, h) =>
            {
                gg.fillStyle = or_(o.str("col"), "#f4f4f0"); gg.fillRect(0, 0, w, h);
                /* 2026-11-15 00:46 (tulajdonos): NEMZETI SZÍNŰ hajótest – a peremtől lefelé piros, fehér, zöld sáv a vízvonalig, alatta fehér fenék
                   (a textúra közepe a perem, a jobb oldal felfelé, a bal lefelé fut a gerincig – a sávok tükrözve) */
                if (o.truthy("nat")) foreach (var (cc, a, b) in new[] { ("#ce2939", 0.0, .11), ("#ffffff", .11, .22), ("#477050", .22, .33) }) { gg.fillStyle = cc; gg.fillRect(0, h * (.5 - b), w, h * (b - a)); gg.fillRect(0, h * (.5 + a), w, h * (b - a)); }
                gg.fillStyle = or_(o.str("boot"), "#1f3a6a"); gg.fillRect(0, h * (o.truthy("nat") ? .49 : .47), w, h * (o.truthy("nat") ? .02 : .06));
                if (o.truthy("stripe")) { gg.fillStyle = o.str("stripe"); gg.fillRect(0, h * .02, w, h * .05); gg.fillRect(0, h * .93, w, h * .05); }
                if (o.truthy("reg")) { var rg = Js.str(o["reg"]); gg.fillStyle = o.truthy("nat") ? "#ffffff" : "#14161b"; gg.font = "800 30px system-ui"; gg.textAlign = "center"; gg.fillText(rg, w * .72, h * .2); gg.save(); gg.translate(w * .72, h * .8); gg.scale(1, -1); gg.fillText(rg, 0, 0); gg.restore(); }
            });
            var hm = new THREE.MeshStandardMaterial(new THREE.MatParams { map = tex, roughness = .32, side = THREE.DoubleSide }); W.disposables.push(hm);
            var hull = new THREE.Mesh(g, hm);
            /* fedélzet: a peremen lezárt lap, középen nyitott kokpit */
            var dk = new THREE.Shape(); var dpts = new List<double[]>(); for (int i = 0; i <= NU; i++) { double u = (double)i / NU; dpts.push(new[] { half(u), zOf(u) }); }
            dk.moveTo(-dpts[0][0], dpts[0][1]); dpts.forEach((pz) => dk.lineTo(-pz[0], pz[1])); for (int i = dpts.Count - 1; i >= 0; i--) dk.lineTo(dpts[i][0], dpts[i][1]); dk.closePath();
            var cockpit = o.Get<List<double>>("cockpit");
            if (cockpit != null) { double z0 = cockpit[0], z1 = cockpit[1], cw = cockpit[2]; var hole = new THREE.Path(); hole.moveTo(-cw, z0); hole.lineTo(cw, z0); hole.lineTo(cw * .85, z1); hole.lineTo(-cw * .85, z1); hole.closePath(); dk.holes.push(hole); }
            var dg = new THREE.ShapeGeometry(dk, 1); dg.rotateX(JsMath.PI / 2); W.disposables.push(dg);
            { var p = dg.attributes.position; for (int i = 0; i < p.count; i++) { double z = p.getZ(i), u = clamp((z + L / 2) / L, 0, 1); p.setY(i, sheer(u) + .005); } dg.computeVertexNormals(); }
            var deck = new THREE.Mesh(dg, std(new THREE.MatParams { color = or_(o.str("deck"), "#e9e6dc"), roughness = .55, side = THREE.DoubleSide }));
            var G = new THREE.Group(); G.add(hull); G.add(deck);
            /* 2026-11-14 (tulajdonos: „a 420 alja tele van vízzel”): a kokpit ÖNÜRÜLŐ PADLÓJA a vízvonal fölött, a hajótest belső faláig ér – belül száraz.
               Alatta zárt (felhajtóerős) tér, a padlón csúszásgátló minta és a középszekrény (uszonyház). */
            if (cockpit != null)
            {
                double z0 = cockpit[0], z1 = cockpit[1], fy = o["floorY"] != null ? o.num("floorY") : .05, u0 = clamp((JsMath.min(z0, z1) + L / 2) / L - .03, 0, 1), u1 = clamp((JsMath.max(z0, z1) + L / 2) / L + .03, 0, 1); int NF = 16; var fp = new List<double>(); var fi = new List<int>();
                Func<double, double> wAt = (u) => { double hb = half(u), kz = keel(u), sz = sheer(u), r = clamp((fy - kz) / JsMath.max(.01, sz - kz), 0, 1), th = JsMath.acos(1 - r) * 2 / JsMath.PI; return hb * JsMath.pow(JsMath.sin(th * JsMath.PI / 2), .8) + .004; };
                for (int i = 0; i <= NF; i++) { double u = u0 + (u1 - u0) * i / NF, w = wAt(u), z = zOf(u); fp.push(-w, fy, z, w, fy, z); if (i != 0) { int a = (i - 1) * 2; fi.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
                var fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3)); fg.setIndex(fi); fg.computeVertexNormals(); W.disposables.push(fg);
                var ft = canvasTex(128, 128, (g2, w, h) => { g2.fillStyle = or_(o.str("sole"), "#dcd7c8"); g2.fillRect(0, 0, w, h); g2.fillStyle = "rgba(0,0,0,.06)"; for (double y = 0; y < h; y += 8) for (double x = (y / 8 % 2) * 4; x < w; x += 8) g2.fillRect(x, y, 3, 3); }, new JsObj { ["repeat"] = new List<double> { 3, 12 } });
                var fm = std(new THREE.MatParams { map = ft, roughness = .85, side = THREE.DoubleSide });
                fg.setAttribute("uv", new THREE.Float32BufferAttribute(fp.map((v, i) => i % 3 == 0 ? (double?)v : i % 3 == 2 ? v * .3 : (double?)null).filter((v) => v != null).map((v) => v.Value), 2)); mesh(fg, fm, G);
                var cb = new THREE.BoxGeometry(.06, .28, .9); cb.translate(0, fy + .14, zOf(.5)); mesh(cb, std(new THREE.MatParams { color = or_(o.str("deck"), "#e9e6dc"), roughness = .5 }), G);
                /* VÍZZÁRÓ „HÉJ”: a hajótest belsejében, közvetlenül a padló alatt egy láthatatlan, csak mélységet író fedőlap a teljes hajótest-körvonalon –
                   a víz (amelyet utána rajzolunk) így a zárt héjon belül SOSEM látszik, akármennyit merül vagy dől a hajó; a merülés közben valósághű marad. */
                {
                    double my = fy - .015; var mp = new List<double>(); var mi = new List<int>(); int NM = 30;
                    for (int i = 0; i <= NM; i++)
                    {
                        double u = (double)i / NM, hb = half(u), kz = keel(u), sz = sheer(u), r = clamp((my - kz) / JsMath.max(.01, sz - kz), 0, 1), th = JsMath.acos(1 - r) * 2 / JsMath.PI, w = JsMath.max(.002, hb * JsMath.pow(JsMath.sin(th * JsMath.PI / 2), .8) - .003);
                        mp.push(-w, my, zOf(u), w, my, zOf(u)); if (i != 0) { int a2 = (i - 1) * 2; mi.push(a2, a2 + 2, a2 + 1, a2 + 1, a2 + 2, a2 + 3); }
                    }
                    var mg = new THREE.BufferGeometry(); mg.setAttribute("position", new THREE.Float32BufferAttribute(mp, 3)); mg.setIndex(mi); W.disposables.push(mg);
                    var mm = new THREE.MeshBasicMaterial(new THREE.MatParams { colorWrite = false, side = THREE.DoubleSide }); W.disposables.push(mm); var mk = new THREE.Mesh(mg, mm); mk.renderOrder = -6; mk.userData["noMerge"] = true; G.add(mk);
                }
            }
            return new DHull { G = G, half = half, keel = keel, sheer = sheer, zOf = zOf, L = L, B = B };
        }
        /* kormánylapát + rúd (a rúd S.rud szerint fordul) és uszony */
        public static DRudder dinghyRudder(DHull H, JsObj o)
        {
            var g = new THREE.Group(); g.position.set(0, H.sheer(0), -H.L / 2 - .02); H.G.add(g);
            double depth = or_(o.num("depth", 0), .8), tl = or_(o.num("til", 0), 1.1), cbD = or_(o.num("cbD", 0), .9);
            var blade = new THREE.BoxGeometry(.03, depth, .26); blade.translate(0, -depth / 2 + .1, -.12); mesh(blade, std(new THREE.MatParams { color = or_(o.str("bc"), "#f4f4f0"), roughness = .4 }), g);
            var head = mesh(new THREE.BoxGeometry(.06, .2, .2), std(new THREE.MatParams { color = "#3a3f46", roughness = .5 }), g); head.position.set(0, .08, -.08);
            var til = new THREE.Group(); til.position.set(0, .16, -.04); g.add(til); var tg = new THREE.BoxGeometry(.035, .04, tl); tg.translate(0, 0, tl / 2); mesh(tg, std(new THREE.MatParams { color = "#7a4d2a", roughness = .6 }), til);
            var ext = new THREE.CylinderGeometry(.012, .012, .9, 6); ext.rotateX(JsMath.PI / 2 - .35); ext.translate(0, .14, tl + .35); mesh(ext, std(new THREE.MatParams { color = "#202020", roughness = .5 }), til);
            { var gr = new THREE.CylinderGeometry(.02, .02, .22, 10); gr.rotateX(JsMath.PI / 2 - .35); gr.translate(0, .14 + .32 * JsMath.cos(.35) * 0 + .29 * JsMath.sin(.35), tl + .35 + .29 * JsMath.cos(.35)); mesh(gr, std(new THREE.MatParams { color = "#14161b", roughness = .9 }), til); mesh(new THREE.SphereGeometry(.022, 10, 8).translate(0, .14 + .45 * JsMath.sin(.35), tl + .35 + .45 * JsMath.cos(.35)), std(new THREE.MatParams { color = "#c8102e", roughness = .5 }), til); }   /* a toldó végén habszivacs fogó és piros gombvég – mint a nagy hajó botkormányán */
            var cb = new THREE.BoxGeometry(.025, cbD, .32); cb.translate(0, -cbD / 2 - .05, .25); mesh(cb, std(new THREE.MatParams { color = "#f4f4f0", roughness = .4 }), H.G);
            return new DRudder { g = g, til = til };
        }

        // ------------------------------------------------------------------ fájlszintű betöltés
        /// 05c-verseny-hajok.js betöltése (a darabok sorrendjében).
        public static void Load_05c() { Load_05c_1(); Load_05c_2(); Load_05c_3(); }
        /// 1. darab: csak deklarációk (a mezők kezdőértéke a mezőinicializálókban).
        static void Load_05c_1() { }

        // ------------------------------------------------------------------ típusok
        public sealed class BoatCls : JsObj { public string id, n, sh, len, crew, d; public double spd, cs, up, half, rad, hit; }
        public sealed class Telltale : JsObj { public double v, ph; public THREE.Line ln; }
        public sealed class SoftSail : JsObj
        {
            public double a, lf, t, side, U, Uf, gk, depth;
            public float[] sv, fl, cr;
            /// update(dt, a, lf, U, side, k) – k null → 1.
            public Action<double, double, double, double, double, double?> update;
            public THREE.Mesh mesh;
            public THREE.BufferGeometry geo;
        }
        public sealed class ArmP : JsObj { public THREE.Object3D sh, el; }
        public sealed class LegP : JsObj { public THREE.Object3D hp, kn; }
        public sealed class PersonP : JsObj
        {
            public THREE.Object3D g, hips, torso, head;
            public ArmP aL, aR;
            public LegP lL, lR;
            public double t, fall, wave, sit, shout, hy, lt, ls;
            public FAM.Character fam;
            public string _ex;
        }
        public sealed class DHull : JsObj { public THREE.Group G; public Func<double, double> half, keel, sheer, zOf; public double L, B; }
        public sealed class DRudder : JsObj { public THREE.Group g, til; }
    }
}
