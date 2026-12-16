// FILE: Assets/BR2/Game/G_05j_verseny_balaton_1.cs
// BALATON REGATTA 2.0 – 05j-verseny-balaton.js, 1. darab (eredeti sorok: 1–400).
using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/J. A VALÓDI BALATON A VERSENYPÁLYA KÖRÜL (2026. nov. 14., a tulajdonos 15:45-ös kérésére:
           „A Balaton pontos térképészeti felületét és a környező települések és a helyi látványosságok legyenek pontosak!”)
           • Minden futam a tó egy VALÓDI pontján zajlik (VENUES: szélesség/hosszúság). Körülötte a teljes tó: a pontos partvonal (OSM), a domborzat a valódi csúcsokkal,
             a települések és a nevezetességek a valódi koordinátáikon – tehát a Tihanyi apátság, a Badacsony, a siófoki víztorony pontosan abban az irányban és akkora
             szögben látszik, ahogy a valóságban onnan.
           • A kamera látótávolsága 4 km, ezért a távoli tájat SUGÁRIRÁNYBAN „összehúzzuk” a pálya köré: minden pontot a saját irányában közelebb hozunk, és vele arányosan
             kicsinyítjük (magasságát is) – így a látszó irány és a látszó magasság (szög) változatlan, csak a távolság rövidül. 1,3 km-en belül minden valódi méretű.
           • A Föld görbülete (a fénytöréssel, k = 0,13) is benne van: a túlpart lába a víz mögé bukik, ahogy a valóságban (Siófokról Keszthely partja nem látszik).
           • Légperspektíva: a távolság szerint kékes párába vesző hegyek.
           • VIHARJELZÉS (STM): a hivatalos balatoni rendszer – három medence (nyugati: Keszthely – Badacsony/Fonyód vonal; középső: – Tihany/Szántód vonal; keleti),
             a parti jelzőlámpák és a három tóközépi jelző; elsőfok: 45 villanás/perc (40–60 km/h-s széllökés várható), másodfok: 90 villanás/perc (60 km/h fölött).
             Ha az oldal saját (PHP-s) szerveren fut, és a viharjelzési idény (ápr. 1. – okt. 31.) tart, a HungaroMet aktuális fokozatait mutatja; különben a futam szeléből. */
        public static double[] BAL_O = new double[] { 46.88936, 17.96297 };
        public static double BAL_KX; /* a Load_05j_1-ben: 111320 * cos(46.85 * D2R) (a D2R másik fájlban van, a statikus inicializálás sorrendje nem biztos) */
        public static double BAL_KY = 110950;   /* origó: a Zephyr Apartmanház */
        public static readonly BalState BAL = new BalState();
        public static readonly Func<double, double, double, double> bsst = (a, b, x) => { double t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

        /// BR2-TODO: a HV_SHORE (a partvonal [hossz, szél] pontjai) a böngészőben egy külső adatszkript globálisa (nincs a játék térképén); itt a betöltő tölti fel.
        public static List<double[]> HV_SHORE;

        public static double[] balXY(double lat, double lon) { return new double[] { (lon - BAL_O[1]) * BAL_KX, -(lat - BAL_O[0]) * BAL_KY }; }
        public static double[] balLL(double x, double z) { return new double[] { BAL_O[0] - z / BAL_KY, BAL_O[1] + x / BAL_KX }; }
        public static BalState balData()
        {
            if (BAL.H != null) return BAL;
            /* BR2-TODO: atob → Convert.FromBase64String */
            Func<string, byte[]> dec = (s) => { var b = Convert.FromBase64String(s); var a = new byte[b.Length]; for (int i = 0; i < b.Length; i++) a[i] = b[i]; return a; };
            BAL.H = dec(BAL_HB); var cp = dec(BAL_CB); int n = (int)(BAL_M.nx * BAL_M.ny); BAL.C = new byte[n]; for (int i = 0; i < n; i++) BAL.C[i] = (byte)((cp[i >> 1] >> ((i & 1) * 4)) & 15);
            /* a partvonal méterben + sávos gyorsítás a pont-a-tóban vizsgálathoz */
            var P = HV_SHORE.map(q => balXY(q[1], q[0])); BAL.P = P; int N = P.Count;
            double z0 = 1e9, z1 = -1e9; foreach (var p in P) { z0 = JsMath.min(z0, p[1]); z1 = JsMath.max(z1, p[1]); } BAL.z0 = z0; BAL.bz = 200; int nb = (int)JsMath.ceil((z1 - z0) / BAL.bz) + 1; BAL.bk = JsArray.from(nb, _ => new List<int>());
            for (int i = 0; i < N; i++) { var a = P[i]; var b = P[(i + 1) % N]; int q0 = (int)JsMath.floor((JsMath.min(a[1], b[1]) - z0) / BAL.bz), q1 = (int)JsMath.floor((JsMath.max(a[1], b[1]) - z0) / BAL.bz); for (int q = JsMath.max(0, q0); q <= JsMath.min(nb - 1, q1); q++) BAL.bk[q].Add(i); }
            return BAL;
        }
        public static bool balInLake(double x, double z)
        {
            var B = balData(); int q = (int)JsMath.floor((z - B.z0) / B.bz); if (q < 0 || q >= B.bk.Count) return false; var P = B.P; int N = P.Count; bool c = false;
            var L = B.bk[q]; for (int k = 0; k < L.Count; k++) { int i = L[k]; var a = P[i]; var b = P[(i + 1) % N]; if ((a[1] > z) != (b[1] > z) && x < a[0] + (z - a[1]) / (b[1] - a[1]) * (b[0] - a[0])) c = !c; }
            return c;
        }
        /* domborzat (m a tó szintje fölött) és felszínborítás egy pontban */
        public static double balHgt(double x, double z)
        {
            var B = balData(); var M = BAL_M; var ll = balLL(x, z); double la = ll[0], lo = ll[1]; double fx = (lo - M.lon0) / M.dl, fy = (la - M.lat0) / M.dp;
            fx = clamp(fx, 0, M.nx - 1.001); fy = clamp(fy, 0, M.ny - 1.001); int ix = (int)fx, iy = (int)fy; double tx = fx - ix, ty = fy - iy; var H = B.H; int nx = (int)M.nx, i0 = iy * nx + ix;
            double hg = 2 * ((H[i0] * (1 - tx) + H[i0 + 1] * tx) * (1 - ty) + (H[i0 + nx] * (1 - tx) + H[i0 + nx + 1] * tx) * ty), pk = balPeakAt(x, z)[0];
            return pk > hg * .9 ? JsMath.max(hg * .35 + pk * .65, pk) : hg;   /* a pontos csúcsprofil a rács fölött */
        }
        /* a jellegzetes csúcsok PONTOS alakja (nem a rácsból): tanúhegy = lapos tető, bazaltorgona-fal, alatta szőlőlejtő; kúp; kupola. [név, szél., hossz., tszf. m, sugár km, alak] */
        public static readonly List<(string n, double la, double lo, double hm, double R, string sh)> BAL_PEAKS = new List<(string, double, double, double, double, string)> {
            ("Badacsony", 46.80351, 17.49584, 437.4, 1.55, "table"), ("Szent György-hegy", 46.8456, 17.4469, 415, 1.3, "table"), ("Gulács", 46.8331, 17.5056, 393, .75, "cone"), ("Tóti-hegy", 46.8389, 17.5362, 347, .6, "cone"),
            ("Csobánc", 46.8756, 17.5078, 376, .8, "table"), ("Szigligeti Várhegy", 46.8042, 17.4343, 239, .45, "cone"), ("Hegyestű", 46.888, 17.647, 337, .5, "cone"), ("Tihany – Csúcs-hegy", 46.90642, 17.85232, 232, .7, "dome"),
            ("Tihany – Nyereg-hegy", 46.91104, 17.85291, 223, .55, "dome"), ("Tihany – Apáti-hegy", 46.91214, 17.85574, 214, .5, "dome"), ("Tihany – Akasztó-domb", 46.90344, 17.89329, 198, .55, "dome"), ("Tihany – Óvár", 46.9228, 17.87959, 190, .5, "dome"), ("Tihany – az apátság dombja", 46.9137, 17.8889, 182, .42, "dome"),
            ("Fonyódi Várhegy", 46.73654, 17.54116, 231, .7, "dome"), ("Fonyódi Sipos-hegy", 46.7435, 17.5662, 207, .6, "dome"), ("Boglári Várdomb", 46.779, 17.652, 165, .55, "dome"), ("Kőhegy (Zamárdi)", 46.87217, 17.93216, 219, 1.1, "dome") };
        /* 17:50 (tulajdonos: „a vulkanikus hegyek meghatározzák a balatoni látképet, kapjanak több hangsúlyt a háttérben”): a tanúhegyek és a vulkáni kúpok
           30%-kal kiemelve (magasság), kevésbé párásak és mélyebb színűek – a valódi helyükön és alakjukkal, csak hangsúlyosabban (a Kőhegy nem vulkán) */
        public static List<BalPeak> balPeaks()
        {
            if (BAL.pk != null) return BAL.pk;
            BAL.pk = BAL_PEAKS.map(q => { var xz = balXY(q.la, q.lo); double x = xz[0], z = xz[1]; bool vol = !new RegExp("Kőhegy").test(q.n); double ex = new RegExp("Tihany").test(q.n) ? 1.7 : new RegExp("Boglári").test(q.n) ? 2.1 : new RegExp("Kőhegy").test(q.n) ? 1.9 : new RegExp("Fonyódi").test(q.n) ? 1.5 : 1.3; return new BalPeak { n = q.n, x = x, z = z, hr = (q.hm - 104.8) * ex, R = q.R * 1000 * (ex > 1.6 ? 1.15 : 1), sh = q.sh, vol = vol };   /* a kisebb dombok (Tihany, Boglár, Kőhegy, Fonyód) erősebben kiemelve, hogy minden helyszínen hangsúlyos hegy legyen szemközt */ });
            return BAL.pk;
        }
        /* a csúcs-profil (m a tó fölött) és az övezet: 1 = tető (erdő), 2 = bazaltfal, 3 = szőlőlejtő */
        public static double[] balPeakAt(double x, double z)
        {
            double h = 0; int zone = 0; var pk = balPeaks();
            for (int i = 0; i < pk.Count; i++)
            {
                var p = pk[i]; double dx = x - p.x, dz = z - p.z; if (JsMath.abs(dx) > p.R * 1.6 || JsMath.abs(dz) > p.R * 1.6) continue; double r = JsMath.hypot(dx, dz) / p.R; double q = 0; int zn = 0;
                if (p.sh == "table") { double wob = 1 + .035 * JsMath.sin(JsMath.atan2(dz, dx) * 7 + p.x * .001); double rr = r * wob; q = rr < .5 ? p.hr * (1 - .04 * rr) : rr < .64 ? p.hr * .98 - (rr - .5) / .14 * p.hr * .26 : p.hr * .70 * JsMath.pow(JsMath.max(0, 1 - (rr - .64) / .86), 1.5); zn = rr < .5 ? 1 : rr < .66 ? 2 : rr < 1.35 ? 3 : 0; }
                else if (p.sh == "cone") { q = p.hr * JsMath.pow(JsMath.max(0, 1 - r), 1.25); zn = r < .42 ? 1 : r < .95 ? 3 : 0; }
                else { q = p.hr * JsMath.exp(-r * r * 1.6); zn = r < .5 ? 1 : 0; }
                if (q > h) { h = q; zone = zn; }
            }
            return new double[] { h, zone };
        }
        public static int balCls(double x, double z) { var B = balData(); var M = BAL_M; var ll = balLL(x, z); double la = ll[0], lo = ll[1]; int ix = (int)clamp(JsMath.round((lo - M.lon0) / M.dl), 0, M.nx - 1), iy = (int)clamp(JsMath.round((la - M.lat0) / M.dp), 0, M.ny - 1); return B.C[iy * (int)M.nx + ix]; }
        /* sugárirányú összehúzás: d (valódi) → d' (látszó); 1,3 km-en belül valódi */
        public static double balComp(double d) { double D0 = 1300, DM = 3500, L = 8000; return d <= D0 ? d : D0 + (DM - D0) * (1 - JsMath.exp(-(d - D0) / L)); }
        public static readonly double BAL_CURV = .87 / (2 * 6371000);   /* a Föld görbülete fénytöréssel: süllyedés = d² · 0,87 / 2R */
        public static double balHash(double a, double b) { double s = JsMath.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - JsMath.floor(s); }

        /* ---------------------------------------------------------------- települések (a valódi helyükön; r = a beépített terület sugara, km) */
        public static readonly List<(string n, double la, double lo, double rk)> BAL_TOWNS = new List<(string, double, double, double)> {
            ("Zamárdi", 46.885, 17.953, 1.1), ("Siófok", 46.905, 18.058, 2.2), ("Balatonföldvár", 46.851, 17.881, .9), ("Balatonlelle", 46.782, 17.69, 1.3), ("Balatonboglár", 46.775, 17.655, 1.1), ("Fonyód", 46.741, 17.555, 1.3),
            ("Balatonmáriafürdő", 46.704, 17.385, .8), ("Keszthely", 46.768, 17.243, 1.9), ("Gyenesdiás", 46.771, 17.29, .9), ("Szigliget", 46.795, 17.435, .6), ("Badacsonytomaj", 46.806, 17.512, .8), ("Révfülöp", 46.829, 17.627, .7), ("Zánka", 46.871, 17.685, .6),
            ("Balatonakali", 46.882, 17.752, .6), ("Tihany", 46.914, 17.889, .7), ("Balatonfüred", 46.958, 17.89, 1.8), ("Csopak", 46.977, 17.918, .7), ("Alsóörs", 46.985, 17.975, .7), ("Balatonalmádi", 47.03, 18.02, 1.4), ("Balatonkenese", 47.04, 18.107, 1.0),
            ("Balatonvilágos", 46.975, 18.165, .8), ("Szántód", 46.862, 17.905, .5), ("Balatonszemes", 46.81, 17.77, .9), ("Balatonszárszó", 46.828, 17.823, .8), ("Balatonfenyves", 46.716, 17.49, .9), ("Balatonberény", 46.708, 17.32, .6), ("Vonyarcvashegy", 46.757, 17.31, .8),
            ("Balatongyörök", 46.757, 17.358, .6), ("Balatonederics", 46.806, 17.383, .5), ("Ábrahámhegy", 46.814, 17.567, .5), ("Balatonszepezd", 46.851, 17.663, .5), ("Balatonudvari", 46.902, 17.809, .5), ("Balatonakarattya", 47.022, 18.135, .7), ("Balatonaliga", 46.968, 18.158, .6),
            ("Hévíz", 46.792, 17.185, 1.0), ("Tapolca", 46.883, 17.441, 1.4), ("Aszófő", 46.928, 17.84, .4), ("Paloznak", 46.985, 17.94, .4) };
        /* vitorláskikötők (a település partján): a bejárat fényei éjjel – a tó felől behajózva balra vörös, jobbra zöld (IALA „A”) */
        public static readonly List<string> BAL_HARBORS = new List<string> { "Siófok", "Balatonfüred", "Tihany", "Balatonföldvár", "Zamárdi", "Badacsonytomaj", "Keszthely", "Fonyód", "Balatonlelle", "Balatonboglár", "Révfülöp", "Balatonalmádi", "Balatonkenese", "Szigliget", "Balatonszemes", "Alsóörs", "Csopak", "Balatonakali", "Zánka", "Balatonmáriafürdő", "Balatonfenyves", "Balatongyörök", "Vonyarcvashegy", "Balatonszárszó", "Balatonvilágos" };
        /* a part legközelebbi pontja egy (lat, lon)-hoz, és onnan a tó felé mutató egységvektor */
        /* 2026-11-15: a partvonal LEGKÖZELEBBI PONTJA (a szakaszokra vetítve – a ritka csúcsú, egyenes partszakaszokon is pontos; az új pályák nevezetességeihez) */
        public static ShorePt balShorePt2(double lat, double lon)
        {
            var B = balData(); var xz = balXY(lat, lon); double x = xz[0], z = xz[1]; var P = B.P; int N = P.Count; double bd = 1e18, bx = 0, bz = 0; int bi = 0;
            for (int i = 0; i < N; i++) { var a0 = P[i]; var b0 = P[(i + 1) % N]; double ex = b0[0] - a0[0], ez = b0[1] - a0[1], L2 = or_(ex * ex + ez * ez, 1.0), t = clamp(((x - a0[0]) * ex + (z - a0[1]) * ez) / L2, 0, 1), px = a0[0] + ex * t, pz = a0[1] + ez * t, d = JsMath.pow(px - x, 2) + JsMath.pow(pz - z, 2); if (d < bd) { bd = d; bx = px; bz = pz; bi = i; } }
            var a = P[bi]; var b = P[(bi + 1) % N]; double tx = b[0] - a[0], tz = b[1] - a[1]; double tl = or_(JsMath.hypot(tx, tz), 1.0); tx /= tl; tz /= tl; double nx = -tz, nz = tx; if (!balInLake(bx + nx * 40, bz + nz * 40)) { nx = -nx; nz = -nz; } return new ShorePt { x = bx, z = bz, nx = nx, nz = nz, tx = tx, tz = tz };
        }
        public static ShorePt balShorePt(double lat, double lon)
        {
            var B = balData(); var xz = balXY(lat, lon); double x = xz[0], z = xz[1]; int bi = 0; double bd = 1e18; for (int i = 0; i < B.P.Count; i++) { var p0 = B.P[i]; double d = JsMath.pow(p0[0] - x, 2) + JsMath.pow(p0[1] - z, 2); if (d < bd) { bd = d; bi = i; } }
            int N = B.P.Count; var a = B.P[(bi + N - 2) % N]; var b = B.P[(bi + 2) % N]; var p = B.P[bi]; double tx = b[0] - a[0], tz = b[1] - a[1]; double tl = or_(JsMath.hypot(tx, tz), 1.0); tx /= tl; tz /= tl;
            double nx = -tz, nz = tx; if (!balInLake(p[0] + nx * 60, p[1] + nz * 60)) { nx = -nx; nz = -nz; } return new ShorePt { x = p[0], z = p[1], nx = nx, nz = nz, tx = tx, tz = tz };
        }

        /* ---------------------------------------------------------------- versenyhelyszínek: a pálya közepe a tó egy valódi pontján */
        /* 2026-11-14 17:49 (tulajdonos: „Szemközt a Badacsonyi hegy igazi szépséget és teret ad … legyenek eltérő helyek, de épp ilyen látványos legyen az összes”):
           minden helyszínen szemközt egy jellegzetes hegy, a tetején a jelképével (Badacsony – Ranolder-kereszt, Tihany – apátság, Boglár – gömbkilátó, Szigliget – vár,
           Fonyód – ikerhegy a kilátóval, Keszthely – a hegység és a kastély, Zamárdi – Kőhegy a kilátóval, Füred – Tamás-hegy) */
        public static readonly List<Venue> VENUES = new List<Venue> {
            new Venue { id = "tihany", n = "Tihany – az apátság alatt", lat = 46.905, lon = 17.918, basin = "keleti", d = "Szemközt a Tihanyi-félsziget dombja, a tetején a kéttornyú bencés apátság; mögötte a Csúcs-hegy, északra Füred, délre a zamárdi part." },
            new Venue { id = "badacsony", n = "Badacsony – a tanúhegy előtt", lat = 46.775, lon = 17.530, basin = "nyugati", d = "Szemközt a koporsó alakú Badacsony (437 m) a Ranolder-kereszttel, mellette a Gulács és a Tóti-hegy kúpja, nyugatra a Szent György-hegy és Szigliget." },
            new Venue { id = "fonyod", n = "Fonyód – az ikerhegy előtt", lat = 46.765, lon = 17.552, basin = "nyugati", d = "Délen Fonyód ikerhegye, a Várhegy kilátójával; a hátad mögött, északon a Badacsony és a tanúhegyek sora." },
            new Venue { id = "fured", n = "Balatonfüred – a Tamás-hegy alatt", lat = 46.935, lon = 17.905, basin = "keleti", d = "Északon Füred: a Kerek templom, a parti szállodák, mögöttük a Tamás- és a Péter-hegy; délnyugatra a Tihanyi-félsziget az apátsággal." },
            new Venue { id = "szigliget", n = "Szigliget – a vár alatt", lat = 46.772, lon = 17.440, basin = "nyugati", d = "Szemközt a szigligeti várhegy a 750 éves várral, keletre a Badacsony, mögötte a Szent György-hegy; nyugatra a Keszthelyi-hegység." },
            new Venue { id = "boglar", n = "Balatonboglár – a gömbkilátó alatt", lat = 46.7955, lon = 17.660, basin = "kozepso", d = "Délen a boglári Várdomb, a tetején az ezüst gömbkilátó; szemben, északon Révfülöp és a Fülöp-hegy, nyugatra a Badacsony." },
            new Venue { id = "keszthely", n = "Keszthely – az öbölben", lat = 46.738, lon = 17.292, basin = "nyugati", d = "Északnyugaton a Keszthelyi-hegység, előtte a város a Festetics-kastéllyal; keletre a Szent György-hegy és a Badacsony." },
            new Venue { id = "zamardi", n = "Zamárdi – a Zephyr előtt", lat = 46.898, lon = 17.945, basin = "keleti", d = "Hazai pálya a Zephyr Apartmanház előtt: délen a Kőhegy a kilátóval, nyugatra a Tihanyi-félsziget az apátsággal, északon Füred és Alsóörs." } };
        public static Venue vrVenue(int lvl)
        {
            if (lvl == 201 || lvl == 202) return BR2_toVenue(kekVenue(KEK.on ? KEK.si : 0)); if (vrIsNew(lvl)) return vrVenueNew(lvl);   /* 2026-11-15: az új pályák saját helyszínnel (05zb) */ /* BR2: typeof vrIsNew === "function" C#-ban mindig igaz */
            return VENUES[((or_(lvl, 1)) - 1 + VENUES.Count) % VENUES.Count];
        }
        /// BR2: a kekVenue JsObj-eredménye → Venue (ha már Venue, változatlanul; különben a mezők átmásolva).
        static Venue BR2_toVenue(JsObj o)
        {
            if (o == null) return null; if (o is Venue v0) return v0;
            var v = new Venue { id = o.str("id"), n = o.str("n"), basin = o.str("basin"), d = o.str("d"), lat = o.num("lat", 0), lon = o.num("lon", 0), harbor = o.truthy("harbor") };
            foreach (var kv in o) v[kv.Key] = kv.Value;
            return v;
        }
        /* a kikötő: Zamárdi, a Zephyr-háztól egyenesen a partra lépve (a móló a part elejétől észak felé fut) */
        public static double[] balHarborCentre() { var s = balShorePt(46.8915, 17.9575); return new double[] { s.x + s.nx * 12, s.z + s.nz * 12 }; }
        public static void vrShoresBuild(THREE.Object3D far) { var S = VRR; S.shoreG = new THREE.Group(); (S.env ?? far).add(S.shoreG); S.shoreOld = makeShores(far); S.shoreOld.visible = false; }

        /* ---------------------------------------------------------------- a táj felépítése egy helyszínhez */
        /* 2026-11-15: víz-e egy pont a verseny koordinátáiban (a tó helyszínein; a kikötői helyszínen és a régi, tó nélküli pályákon mindig igen) */
        public static bool vrWet(double x, double z) { var S = VRR; var c = S.balC; if (c == null || S.venue == null || S.venue.harbor || S.shoreG == null || S.shoreG.parent != S.env) return true; return balInLake(x + c[0], z + c[1]); }
        public static void vrShoresSet(VrCourse C, Venue venue)
        {
            W._bal = JsObj.of("balXY", (Func<double, double, double[]>)balXY, "balLL", (Func<double, double, double[]>)balLL, "balInLake", (Func<double, double, bool>)balInLake, "balHgt", (Func<double, double, double>)balHgt, "balCls", (Func<double, double, int>)balCls, "balShorePt", (Func<double, double, ShorePt>)balShorePt, "balHarborCentre", (Func<double[]>)balHarborCentre, "balGround", (Func<double, double, double>)balGround, "STM", STM, "BAL", BAL);
            var S = VRR; var G = S.shoreG; if (G == null) return;
            if (S.env != null && G.parent != S.env && !venue.harbor) S.env.add(G);
            while (G.children.Count > 0) { var o = G.children[0]; G.remove(o); o.traverse((q) => { if (q.geometry != null) q.geometry.dispose(); }); }
            var cxz = venue.harbor ? balHarborCentre() : balXY(venue.lat, venue.lon); double cx = cxz[0], cz = cxz[1];
            var NL = new List<double[]>(); var NS = new List<double[]>(); double t0 = performance.now();
            balTerrain(G, cx, cz, JsObj.of("r0", venue.harbor ? 5.0 : 160.0));
            balTowns(G, cx, cz, NL, NS, venue);
            balLandmarks(G, cx, cz, NL);
            balTrees(G, cx, cz, venue.harbor ? 2600 : 4200);
            stmBuild(G, cx, cz, venue);
            /* az éjszakai fénypontok iránya a horizont-derengéshez: a legtöbb fény felé */
            double sx = 0, sz = 0; foreach (var q in NL) { double d = or_(JsMath.hypot(q[0], q[2]), 1.0); sx += q[0] / d; sz += q[2] / d; }
            S.nightShore = new BalNightShore { NL = NL, NS = NS, D = 2500, ax = JsMath.atan2(sx, -sz) }; S.venue = venue; S.balC = new double[] { cx, cz };
            if (Js.truthy(W.debug)) console.log("Balaton-táj", venue.id, JsMath.round(performance.now() - t0), "ms");
        }

        /* 2026-11-14 19:05 (tulajdonos: „a hátsó házak ne lógjanak a semmibe, a táj hegyein illeszkedjenek”): a házak, fák, fények és nevezetességek
           magassága MOST a domborzati háló TÉNYLEGES felszíne – ugyanaz a képlet (a part menti rámpa is), a háló négy szomszédos csúcsából interpolálva. */
        public static double balVertY(double cx, double cz, double an, double r)
        {
            double sa = JsMath.sin(an), ca = -JsMath.cos(an), wx = cx + sa * r, wz = cz + ca * r; if (balInLake(wx, wz)) return .35;
            double inn = 400; for (double s2 = 10; s2 <= 330; s2 += 20) { if (balInLake(cx + sa * (r + s2), cz + ca * (r + s2)) || (r - s2 > 0 && balInLake(cx + sa * (r - s2), cz + ca * (r - s2)))) { inn = s2; break; } }
            double hh = balHgt(wx, wz); return .55 + 1.1 * bsst(0, 45, inn) + JsMath.max(0, hh - 1.5) * bsst(20, 320, inn);
        }
        public static double balGround(double wx, double wz)
        {
            var T = BAL.terr; if (T == null) return balHgt(wx, wz); double dx = wx - T.cx, dz = wz - T.cz, r = JsMath.hypot(dx, dz); if (r <= T.r0) return balVertY(T.cx, T.cz, 0, JsMath.max(1, r));
            double fi = JsMath.log(r / T.r0) / JsMath.log(T.r1 / T.r0) * (T.NR - 1); double i0 = JsMath.floor(fi), ti = fi - i0, ra = T.r0 * JsMath.pow(T.r1 / T.r0, i0 / (T.NR - 1)), rb = T.r0 * JsMath.pow(T.r1 / T.r0, (i0 + 1) / (T.NR - 1));
            double an = JsMath.atan2(dx, -dz); if (an < 0) an += TAU; double fa = an / TAU * T.NA, a0 = JsMath.floor(fa), ta = fa - a0, A0 = a0 / T.NA * TAU, A1 = (a0 + 1) / T.NA * TAU;
            double y00 = balVertY(T.cx, T.cz, A0, ra), y01 = balVertY(T.cx, T.cz, A1, ra), y10 = balVertY(T.cx, T.cz, A0, rb), y11 = balVertY(T.cx, T.cz, A1, rb);
            return (y00 * (1 - ta) + y01 * ta) * (1 - ti) + (y10 * (1 - ta) + y11 * ta) * ti;
        }
        /* a legalacsonyabb felszín az épület alapterülete alatt (lejtőn a ház ne lógjon ki a levegőbe) */
        public static double balGroundMin(double wx, double wz, double rad) { double m = balGround(wx, wz); foreach (var ab in new[] { new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 } }) { m = JsMath.min(m, balGround(wx + ab[0] * rad, wz + ab[1] * rad)); } return m; }
        /* egy valódi pont (méterben, az origóhoz képest) → a táj-csoport helyi pontja az összehúzással; k: a méretarány */
        public static BalPlaceR balPlace(double cx, double cz, double x, double z, double y = 0) { double dx = x - cx, dz = z - cz, d = JsMath.hypot(dx, dz), k = d > 1 ? balComp(d) / d : 1, yy = or_(y, 0.0) - d * d * BAL_CURV; return new BalPlaceR { x = dx * k, y = yy * k, z = dz * k, k = k, d = d }; }
        public static THREE.Color BAL_HAZE; /* a Load_05j_1-ben */
        public static double balHazeK(double d) { return JsMath.min(.72, 1 - JsMath.exp(-d / 30000)); }

        public static THREE.Mesh balTerrain(THREE.Object3D G, double cx, double cz, JsObj o)
        {
            int NR = 104, NA = 512; double r0 = or_(o.num("r0", 0), 160.0), r1 = 50000; var R = new float[NR];
            for (int i = 0; i < NR; i++) R[i] = (float)(r0 * JsMath.pow(r1 / r0, (double)i / (NR - 1)));
            BAL.terr = new BalTerr { cx = cx, cz = cz, r0 = r0, r1 = r1, NR = NR, NA = NA };
            int nV = NR * NA; var lake = new byte[nV]; var coast = new byte[nV]; var rr = new float[nV]; var inl = new float[nV];
            for (int a = 0; a < NA; a++)
            {
                double an = (double)a / NA * TAU, sa = JsMath.sin(an), ca = -JsMath.cos(an); var cr = new List<double>();
                for (int i = 0; i < NR; i++) { int k = i * NA + a; rr[k] = R[i]; lake[k] = (byte)(balInLake(cx + sa * R[i], cz + ca * R[i]) ? 1 : 0); }
                for (int i = 0; i < NR - 1; i++)
                {
                    int k = i * NA + a, k2 = k + NA; if (lake[k] == lake[k2]) continue;
                    double lo = R[i], hi = R[i + 1]; int l0 = lake[k]; for (int it = 0; it < 7; it++) { double m = (lo + hi) / 2; if ((balInLake(cx + sa * m, cz + ca * m) ? 1 : 0) == l0) lo = m; else hi = m; }
                    double rc = (lo + hi) / 2; cr.Add(rc); if (rc - R[i] < R[i + 1] - rc) { if (coast[k] == 0) { rr[k] = (float)rc; coast[k] = 1; } } else if (coast[k2] == 0) { rr[k2] = (float)rc; coast[k2] = 1; }
                }
                for (int i = 0; i < NR; i++) { int k = i * NA + a; double m = 1e9; for (int c0 = 0; c0 < cr.Count; c0++) m = JsMath.min(m, JsMath.abs(rr[k] - cr[c0])); inl[k] = (float)m; }
            }
            var pos = new float[nV * 3]; var col = new float[nV * 3]; var c = new THREE.Color(); var sun = SUN; Func<string, THREE.Color> cc = (h) => new THREE.Color(h);
            var PAL = new Dictionary<int, List<THREE.Color>> {
                { 1, new List<string> { "#b9a862", "#8fa04a", "#9b7c57", "#c8b46c", "#7f9b47", "#a69b5b" }.map(cc) }, { 2, new List<string> { "#6c8c3a", "#7d9945", "#5f8034" }.map(cc) }, { 3, new List<string> { "#2f5a2a", "#36632f", "#29502a", "#3c6a33" }.map(cc) }, { 4, new List<string> { "#a6553e", "#b8664b", "#e7e1d1", "#d9d2bf", "#4f7a36", "#8c4a36" }.map(cc) },
                { 5, new List<string> { "#a29b5d", "#8e8b51", "#b0a86a" }.map(cc) }, { 6, new List<string> { "#6e9645", "#7ea252", "#668c40" }.map(cc) }, { 7, new List<string> { "#6a6a64", "#5c5d58" }.map(cc) }, { 8, new List<string> { "#d8c99c", "#88a85a", "#cbbd8f" }.map(cc) } };
            THREE.Color WAT = cc("#4d7891"), WAT2 = cc("#6f97ab"), SAND = cc("#d6c69a"), STONE = cc("#9a968a");
            for (int i = 0; i < NR; i++) for (int a = 0; a < NA; a++)
                {
                    int k = i * NA + a; double an = (double)a / NA * TAU, sa = JsMath.sin(an), ca = -JsMath.cos(an), r = rr[k], wx = cx + sa * r, wz = cz + ca * r;
                    double y; bool isL = lake[k] != 0 && coast[k] == 0;
                    if (isL) { y = -.7; double f = clamp((r - 1500) / 20000, 0, 1); c.copy(WAT).lerp(WAT2, f * .6 + .1 * balHash(wx * .001, wz * .001)); }
                    else
                    {
                        double hh = balHgt(wx, wz), inn = inl[k]; y = coast[k] != 0 ? .35 : .55 + 1.1 * bsst(0, 45, inn) + JsMath.max(0, hh - 1.5) * bsst(20, 320, inn);
                        int cl = balCls(wx, wz); if (cl == 0) cl = 6; var pal = PAL.get(cl) ?? PAL[6]; double hs = balHash(JsMath.floor(wx / (cl == 1 ? 330 : 140)), JsMath.floor(wz / (cl == 1 ? 250 : 140)));
                        c.copy(pal[(int)JsMath.floor(hs * pal.Count) % pal.Count]);
                        { int pz = (int)balPeakAt(wx, wz)[1]; if (pz == 1) c.copy(PAL[3][(i + a) % 4]); else if (pz == 2) { c.set(((a * 7) % 5) < 2 ? "#5d5e58" : "#77766d"); } else if (pz == 3) { c.copy(((i + a) % 3) != 0 ? PAL[2][a % 3] : cc(balHash(wx, wz) < .12 ? "#efe9da" : "#86a24c")); } }
                        if (cl == 2 && ((i + a) % 2) != 0) c.multiplyScalar(1.08);
                        if (inn < 70 && cl != 5 && cl != 4) c.lerp((cl == 8 || lake[k] == 0 && balLL(wx, wz)[0] < 46.86) ? SAND : STONE, 1 - inn / 70);
                        /* árnyalás a domborzat lejtője szerint */
                        double e = 70, gx = (balHgt(wx + e, wz) - balHgt(wx - e, wz)) / (2 * e), gz = (balHgt(wx, wz + e) - balHgt(wx, wz - e)) / (2 * e), nl = 1 / JsMath.hypot(gx, 1, gz);
                        double lt = .66 + .52 * JsMath.max(0, (-gx * sun.x + sun.y - gz * sun.z) * nl) - .1; c.multiplyScalar(clamp(lt, .45, 1.15));
                    }
                    c.lerp(BAL_HAZE, balHazeK(r) * (!isL && balPeakAt(wx, wz)[0] > 25 ? .62 : 1));
                    var P = balPlace(cx, cz, wx, wz, y); pos[k * 3] = (float)P.x; pos[k * 3 + 1] = (float)P.y; pos[k * 3 + 2] = (float)P.z; col[k * 3] = (float)c.r; col[k * 3 + 1] = (float)c.g; col[k * 3 + 2] = (float)c.b;
                }
            var idx = new List<int>(); for (int i = 0; i < NR - 1; i++) for (int a = 0; a < NA; a++)
                {
                    int k = i * NA + a, k1 = i * NA + (a + 1) % NA, k2 = k + NA, k3 = k1 + NA;
                    if (rr[k3] < 1450 && lake[k] != 0 && lake[k1] != 0 && lake[k2] != 0 && lake[k3] != 0 && coast[k] == 0 && coast[k1] == 0 && coast[k2] == 0 && coast[k3] == 0) continue; idx.push(k, k1, k2, k1, k3, k2);
                }
            /* a középső lyuk (a hajó körül) a víz alatt marad; a kikötőnél kis korong */
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setIndex(idx); W.disposables.push(g);
            var mm = new THREE.Mesh(g, balMat()); mm.frustumCulled = false; mm.renderOrder = -3; G.add(mm); return mm;
        }
        /* 2026-11-15 (kikötő-jelentés 2.2 – „fekete-fehér, besötétedett háttér”): a táj anyaga világok között megmarad; ha egy ÉJSZAKAI futam után
           (ahol a színe a nappali ~1%-ára sötétült) nyílik a kikötő, a sötét szín ragadt rajta. Újrahasználatkor a nappali szín visszaáll. */
        public static THREE.Material balMat()
        {
            /* BR2-TODO: a JS „mat._gone” dinamikus mezője itt userData["_gone"] */
            if (BAL.mat != null && !BAL.mat.userData.truthy("_gone")) { if (BAL.mat.userData.truthy("_dc")) BAL.mat.color.copy(BAL.mat.userData.Get<THREE.Color>("_dc")); return BAL.mat; }
            var m = new THREE.MeshBasicMaterial(new THREE.MatParams { vertexColors = true, fog = false }); m.userData["nightK"] = new List<double> { .006, .008, .016 }; W.disposables.push(m); BAL.mat = m; return m;
        }
        public static THREE.Material balMatL() { var m = new THREE.MeshBasicMaterial(new THREE.MatParams { vertexColors = true, fog = false }); m.userData["nightK"] = new List<double> { .8, .48, .2 }; W.disposables.push(m); return m; }
        /* összeolvasztott, napfény + pára szerint előre árnyalt geometria (darabok: [geo, szín, Matrix4]) */
        public static THREE.Mesh balBake(List<BalPart> parts, Func<THREE.Matrix4, double> hz, THREE.Material mat, THREE.Object3D G)
        {
            if (parts.Count == 0) return null;
            var list = parts.map(pp =>
            {
                var geo = pp.geo; var m4 = pp.m4; var q = geo.index != null ? geo.toNonIndexed() : geo; q.applyMatrix4(m4); q.computeVertexNormals(); var cl = new THREE.Color(pp.col); int n = q.attributes.position.count; var a = new float[n * 3]; var N = q.attributes.normal; double h = hz(m4);
                for (int i = 0; i < n; i++) { double d = N.getX(i) * SUN.x + N.getY(i) * SUN.y + N.getZ(i) * SUN.z, k = .55 + .5 * JsMath.max(0, d) + .06 * N.getY(i); double r = cl.r * k, gg = cl.g * k, b = cl.b * k; a[i * 3] = (float)(r + (BAL_HAZE.r - r) * h); a[i * 3 + 1] = (float)(gg + (BAL_HAZE.g - gg) * h); a[i * 3 + 2] = (float)(b + (BAL_HAZE.b - b) * h); }
                q.setAttribute("color", new THREE.BufferAttribute(a, 3)); if (q.attributes.uv != null) q.deleteAttribute("uv"); if (geo != q) geo.dispose(); return (q, new THREE.Matrix4());
            });
            var mg = mergeGeoms(list); W.disposables.push(mg); var m = new THREE.Mesh(mg, mat); m.frustumCulled = false; G.add(m); return m;
        }
        public static readonly BM4Fn BM4 = (x, y, z, ry, s) => { var m = new THREE.Matrix4().makeRotationY(or_(ry, 0.0)); if (s != 0) m.premultiply(new THREE.Matrix4().makeScale(s, s, s)); m.setPosition(x, y, z); return m; };
        /* egy darab a világban: helyi (x,y,z,ry) a nevezetesség terében → a táj-csoport tere (összehúzás + görbület) */
        public static BalPutFn balPut(List<BalPart> L, double cx, double cz, double wx, double wz, double gy, double sc = 0)
        {
            var P = balPlace(cx, cz, wx, wz, gy); double ks = P.k * or_(sc, 1.0); var T0 = new THREE.Matrix4().makeTranslation(P.x, P.y, P.z).multiply(new THREE.Matrix4().makeScale(ks, ks, ks));
            return (geo, col, lx, ly, lz, ry, rot) => { var m = new THREE.Matrix4().makeRotationY(or_(rot, 0.0)); m.multiply(new THREE.Matrix4().makeTranslation(or_(lx, 0.0), or_(ly, 0.0), or_(lz, 0.0))); m.multiply(new THREE.Matrix4().makeRotationY(or_(ry, 0.0))); m.premultiply(T0); BR2_setUd(m, P.d); L.Add(new BalPart { geo = geo, col = col, m4 = m }); };
        }

        /* ---------------------------------------------------------------- települések: házak (a közeli partokon), éjszakai fények, sétányok, kikötők */
        public static void balTowns(THREE.Object3D G, double cx, double cz, List<double[]> NL, List<double[]> NS, Venue venue)
        {
            var parts = new List<BalPart>(); var rnd = vrRng(venue.id.Length * 131 + 7);
            Action<BalPlaceR, string, double, double[]> nl = (P, col, px, fl) => { var c = new THREE.Color(col); NL.Add(new double[] { P.x, P.y, P.z, c.r, c.g, c.b, px, fl != null ? fl[0] : 0, fl != null ? fl[1] : 0, fl != null ? fl[2] : 1 }); };
            Action<BalPlaceR, string, double, double> ns = (P, col, wd, ln) => { var c = new THREE.Color(col); NS.Add(new double[] { P.x, P.z, c.r, c.g, c.b, wd, ln, JsMath.atan2(P.z, P.x) + JsMath.PI / 2 }); };
            int houses = 0; var B = balData();
            foreach (var (n, la, lo, rk) in BAL_TOWNS)
            {
                var txz = balXY(la, lo); double tx = txz[0], tz = txz[1], dT = JsMath.hypot(tx - cx, tz - cz), R = rk * 1000;
                /* házak: csak a közeli településeken (a távoliakat a felszín színe adja) */
                if (dT < 9000 + R && houses < 1100)
                {
                    int nH = (int)JsMath.min(220, JsMath.round(rk * rk * (dT < 4000 ? 120 : 70))); Action<double, double, Action<BalPutFn>, double> put = (wx0, wz0, fn, g0) => fn(balPut(parts, cx, cz, wx0, wz0, g0));
                    for (int q = 0, tries = 0; q < nH && tries < nH * 6; tries++)
                    {
                        double a = rnd() * TAU, rr = JsMath.sqrt(rnd()) * R, wx = tx + JsMath.sin(a) * rr, wz = tz - JsMath.cos(a) * rr; if (balInLake(wx, wz) || balInLake(wx + 25, wz) || balInLake(wx - 25, wz) || balInLake(wx, wz + 25) || balInLake(wx, wz - 25)) continue;
                        int cl = balCls(wx, wz); if (cl == 3 && rnd() < .7) continue; if (balHgt(wx, wz) > 170) continue; q++; houses++;
                        bool big = (n == "Siófok" || n == "Balatonfüred" || n == "Balatonalmádi" || n == "Keszthely") && rnd() < .12; double w = big ? 26 + rnd() * 30 : 8 + rnd() * 7, h = big ? 15 + rnd() * 22 : 4.5 + rnd() * 3.5, d = big ? 14 + rnd() * 8 : 8 + rnd() * 5, ry = rnd() * JsMath.PI;
                        double gC = balGround(wx, wz), gM = balGroundMin(wx, wz, JsMath.max(w, d) * .6) - .6, pl = gC - gM;   /* lábazat a lejtő alsó pontjáig */
                        put(wx, wz, (P) =>
                        {
                            if (pl > .2) P(new THREE.BoxGeometry(w * 1.02, pl + .4, d * 1.02), "#8d8571", 0, (pl + .4) / 2, 0, ry); P(new THREE.BoxGeometry(w, h, d), big ? "#f1efe8" : rnd() < .8 ? "#efe9da" : "#e6d5b0", 0, pl + h / 2, 0, ry);
                            if (!big)
                            {
                                var rf = new THREE.CylinderGeometry(.01, w * .62, d * 1.02, 4, 1); rf.rotateZ(JsMath.PI / 2); rf.rotateY(JsMath.PI / 4 * 0); rf.scale(1, .55, 1);
                                var rg = new THREE.ConeGeometry(JsMath.max(w, d) * .72, 3 + w * .18, 4); rg.rotateY(JsMath.PI / 4); rg.scale(w / JsMath.max(w, d), 1, d / JsMath.max(w, d)); rf.dispose(); P(rg, rnd() < .75 ? "#a8452f" : "#6e4a3a", 0, pl + h + 1.5 + w * .09, 0, ry);
                            }
                            else P(new THREE.BoxGeometry(w * 1.02, 1.2, d * 1.02), "#8c969c", 0, pl + h + .6, 0, ry);
                        }, gM);
                    }
                }
                /* éjszakai fények a település területén */
                int nLt = (int)JsMath.round(clamp(7 + rk * rk * 26, 5, 100)); double px = clamp(3.0 - dT / 8000, 1.1, 2.8);   /* 18:02: kis balatoni települések – szolid, ritkás fények */
                for (int q = 0, tries = 0; q < nLt && tries < nLt * 5; tries++)
                {
                    double a = rnd() * TAU, rr = JsMath.sqrt(rnd()) * R * 1.05, wx = tx + JsMath.sin(a) * rr, wz = tz - JsMath.cos(a) * rr; if (balInLake(wx, wz)) continue; q++;
                    nl(balPlace(cx, cz, wx, wz, balGround(wx, wz) + 2.5 + rnd() * 4), rnd() < .55 ? "#ffcf7a" : rnd() < .6 ? "#fff1d6" : "#ffb35a", px * (.7 + rnd() * .5), null);
                }
                /* parti sétány lámpái + tükörképük a vízen */
                for (int i = 0; i < B.P.Count; i++) { var p = B.P[i]; if (JsMath.hypot(p[0] - tx, p[1] - tz) > R * 1.15 || (i % 3) != 0) continue; var P = balPlace(cx, cz, p[0], p[1], 5); nl(P, "#ffd9a0", px * .8, null); if (dT < 12000 && rnd() < .4) ns(P, "#ffcf88", 2, 120); }
            }
            /* vitorláskikötők bejárati fényei (Fl R / Fl G 3 s) */
            for (int i = 0; i < BAL_HARBORS.Count; i++)
            {
                string n = BAL_HARBORS[i]; var t = BAL_TOWNS.find((q) => q.n == n); if (t.n == null) continue; var s = balShorePt(t.la, t.lo); double bx = s.x + s.nx * 90, bz = s.z + s.nz * 90, dT = JsMath.hypot(bx - cx, bz - cz);
                foreach (var (sd, col) in new[] { (-1.0, "#ff2a1a"), (1.0, "#2aff6a") }) { var P = balPlace(cx, cz, bx + s.tx * sd * 45, bz + s.tz * sd * 45, 4); nl(P, col, clamp(5.2 - dT / 8000, 2.2, 5), new double[] { 3, (i * .37) % 3, .3 }); if (dT < 18000) ns(P, col, 2, 170); }
                for (int k = 0; k < 10; k++) nl(balPlace(cx, cz, s.x - s.nx * (20 + rnd() * 120) + s.tx * (rnd() - .5) * 300, s.z - s.nz * (20 + rnd() * 120) + s.tz * (rnd() - .5) * 300, 4 + rnd() * 4), rnd() < .5 ? "#ffd27a" : "#e8f0ff", 1.6 + rnd(), null);
            }
            Func<THREE.Matrix4, double> hz = (m4) => balHazeK(BR2_ud(m4)); balBake(parts, hz, balMat(), G);
        }

        /* ---------------------------------------------------------------- nevezetességek, valódi méretben és helyen (éjjel díszkivilágítással) */
        public static readonly List<BalLm> BAL_LM = new List<BalLm> {
            /* 2026-11-14 19:05 (tulajdonos: „a tihanyi apátságot jól nézd meg a képeken … ezzel a kidolgozottsággal és fényekkel szerepeljen”):
               a barokk apátsági templom a félsziget keleti, meredek peremén, főhomlokzata kelet felé, a tó felé néz. Két, órás, párkányokkal tagolt torony,
               zsalus harangablakokkal; a sisak zöldes-szürke rézhagyma, lámpás, kis hagyma, csúcs, aranyozott kereszt. A tornyok között volutás oromzat
               szoborfülkével és kapuval; a hajó vörös cseréptetővel. Az apátsági épület (kétszintes, ablaksoros, vörös tetős, L alakú) a templomtól északra,
               hátrébb húzódik; alatta kő támfal és a sétány bástyája. Éjjel melegsárga díszkivilágítás, világos ablakok. Helyi tér: +z = kelet (homlokzat), +x = észak. */
            new BalLm { n = "Tihanyi Bencés Apátság", sc = 2.2, lat = 46.91389, lon = 17.88944, ry = JsMath.PI / 2, lights = new List<BalLight>(),
                fp = new List<double[]> { new double[] { 0, 0 }, new double[] { 0, -28 }, new double[] { 0, 16 }, new double[] { -5.6, 17 }, new double[] { 5.6, 17 }, new double[] { -8, 10 }, new double[] { 8, 10 }, new double[] { -8, -26 }, new double[] { 8, -26 }, new double[] { 10, -4 }, new double[] { 34, -2 }, new double[] { 58, -2 }, new double[] { 62, -26 }, new double[] { 62, -42 }, new double[] { 10, -32 }, new double[] { 20, -32 } },
                b = (P, L) =>
                {
                    string c = "#f2e4bf", wh = "#fbf6ea", rf = "#5f7a6e", tile = "#9a4b33", dk = "#2a2620", st = "#b9ac8f", gold = "#e3b24a";
                    /* 19:13 (tulajdonos: „ne nyúljon túl a hegyen, illeszkedjen az alsó terepviszonyokba”): nincs kinyúló terasz – minden épület alatt kőlábazat
                       a lejtőbe süllyesztve, így a hegyoldalból nő ki */
                    foreach (var a in new[] { new double[] { 0, -6, 17, 45 }, new double[] { -5.6, 17, 7.5, 7.5 }, new double[] { 5.6, 17, 7.5, 7.5 }, new double[] { 0, 16.2, 5, 3 }, new double[] { 34, -2, 52.5, 15.5 }, new double[] { 62, -26, 14.5, 34.5 }, new double[] { 10, -32, 20.5, 12.5 }, new double[] { 0, -28, 14, 14 } }) P(new THREE.BoxGeometry(a[2], 40, a[3]), "~#4f4a3e", a[0], -20.2, a[1]);   /* 20:06: a lábazat a TEREP anyagával (éjjel sötét, nem világít a hegyoldalba) */
                    /* a templomhajó */
                    P(new THREE.BoxGeometry(16, 19, 44), c, 0, 9.5, -6); P(new THREE.BoxGeometry(16.6, 1, 44.6), wh, 0, 19.2, -6);
                    P(new THREE.CylinderGeometry(9.6, 9.6, 44.5, 3, 1).rotateX(-JsMath.PI / 2).scale(1, .55, 1), tile, 0, 21.7, -6);
                    for (int k = 0; k < 5; k++) foreach (double sd in new[] { -1.0, 1.0 }) { P(new THREE.BoxGeometry(.6, 6.5, 2.8), dk, sd * 8.05, 11, -22 + k * 8); P(new THREE.CylinderGeometry(1.4, 1.4, .6, 10, 1, false, 0, JsMath.PI).rotateZ(JsMath.PI / 2).rotateY(sd < 0 ? JsMath.PI : 0), dk, sd * 8.05, 14.2, -22 + k * 8); P(new THREE.BoxGeometry(.5, 19, 1), wh, sd * 8.1, 9.5, -26 + k * 8); }
                    P(new THREE.CylinderGeometry(7, 7, 16, 16, 1, false, 0, JsMath.PI).rotateY(JsMath.PI), c, 0, 8, -28); P(new THREE.SphereGeometry(7.4, 14, 8, 0, JsMath.PI, 0, JsMath.PI / 2).rotateY(JsMath.PI), tile, 0, 16, -28);   /* szentély */
                    /* két torony */
                    foreach (double dx in new[] { -5.6, 5.6 })
                    {
                        P(new THREE.BoxGeometry(7.2, 36, 7.2), c, dx, 18, 17);
                        foreach (double y in new[] { 8, 19.5, 30, 36 }) P(new THREE.BoxGeometry(7.9, y == 36 ? 1.4 : .8, 7.9), wh, dx, y, 17);
                        foreach (var oo in new[] { new double[] { 0, 1 }, new double[] { 1, 0 }, new double[] { -1, 0 } })
                        {
                            double ox = oo[0], oz = oo[1]; double fx = dx + ox * 3.62, fz = 17 + oz * 3.62, rot = ox != 0 ? JsMath.PI / 2 : 0;
                            P(new THREE.BoxGeometry(1.8, 4.2, .4).rotateY(rot), dk, fx, 26, fz); P(new THREE.CylinderGeometry(.9, .9, .4, 10, 1, false, 0, JsMath.PI).rotateX(JsMath.PI / 2).rotateZ(JsMath.PI / 2).rotateY(rot), dk, fx, 28.1, fz);   /* zsalus harangablak */
                            for (int q = 0; q < 5; q++) P(new THREE.BoxGeometry(1.9, .14, .5).rotateY(rot), "#5a4a35", fx, 24.3 + q * .8, fz);
                            P(new THREE.CylinderGeometry(1.7, 1.7, .25, 20).rotateX(JsMath.PI / 2).rotateY(rot), "#f7f2e2", fx, 32.8, fz); P(new THREE.TorusGeometry(1.75, .15, 4, 20).rotateY(rot), gold, fx, 32.8, fz);   /* óralap */
                            P(new THREE.BoxGeometry(.18, 1.3, .1).rotateY(rot), dk, fx + (ox != 0 ? 0 : 0), 33.2, fz); P(new THREE.BoxGeometry(.9, .16, .1).rotateY(rot), dk, fx, 32.8, fz);
                            P(new THREE.BoxGeometry(1.4, 2.6, .3).rotateY(rot), dk, fx, 14, fz);
                        }
                        P(new THREE.CylinderGeometry(3.4, 3.9, 1.6, 8), rf, dx, 37.5, 17); P(new THREE.SphereGeometry(3.6, 14, 10).scale(1, 1.15, 1), rf, dx, 40.2, 17);   /* hagymasisak */
                        P(new THREE.CylinderGeometry(1.3, 1.5, 3.4, 8), wh, dx, 44.6, 17); for (int q = 0; q < 8; q++) { double a = q / 8.0 * TAU; P(new THREE.BoxGeometry(.3, 2.2, .3), dk, dx + JsMath.cos(a) * 1.42, 44.6, 17 + JsMath.sin(a) * 1.42); }   /* lámpás */
                        P(new THREE.CylinderGeometry(1.6, 1.6, .4, 10), rf, dx, 46.5, 17); P(new THREE.SphereGeometry(1.5, 10, 8).scale(1, 1.2, 1), rf, dx, 47.9, 17); P(new THREE.ConeGeometry(.55, 4.6, 8), rf, dx, 51.4, 17);
                        P(new THREE.SphereGeometry(.45, 8, 6), gold, dx, 53.9, 17); P(new THREE.BoxGeometry(.3, 3, .3), gold, dx, 55.6, 17); P(new THREE.BoxGeometry(1.7, .3, .3), gold, dx, 56.2, 17);
                        L.lights.push(new BalLight(dx, 26, 17 + 3.7, "#ffd27a", 1.1), new BalLight(dx, 44.6, 17, "#fff0c0", 1.3));
                    }
                    /* homlokzat a tornyok között: oromzat volutákkal, szoborfülke, kapu, ablakok */
                    P(new THREE.BoxGeometry(4.2, 24, 2), c, 0, 12, 16.2); P(new THREE.BoxGeometry(4.6, .8, 2.4), wh, 0, 24.2, 16.2);
                    P(new THREE.ConeGeometry(2.6, 4.5, 3).rotateY(JsMath.PI / 2).scale(1, 1, .4), c, 0, 26.6, 16.2); foreach (double sd in new[] { -1.0, 1.0 }) P(new THREE.TorusGeometry(1, .35, 5, 10, JsMath.PI), wh, sd * 2.2, 25, 16.9);
                    P(new THREE.BoxGeometry(1.6, 3, .5), dk, 0, 20.5, 17.2); P(new THREE.CylinderGeometry(.35, .45, 2.3, 8), "#ece2c6", 0, 20.6, 17.5);   /* fülke szoborral */
                    P(new THREE.BoxGeometry(2.6, 5, .5), "#3a2b1d", 0, 2.5, 17.2); P(new THREE.CylinderGeometry(1.3, 1.3, .5, 12, 1, false, 0, JsMath.PI).rotateX(JsMath.PI / 2).rotateZ(JsMath.PI / 2), "#3a2b1d", 0, 5, 17.2); P(new THREE.BoxGeometry(4, .6, 1), wh, 0, 6.4, 17.4);
                    P(new THREE.BoxGeometry(1.6, 3.2, .4), dk, 0, 12.5, 17.2); L.lights.push(new BalLight(0, 12.5, 17.6, "#ffcf7a", 1), new BalLight(0, 2.5, 17.6, "#ffb85a", 1.1));
                    /* apátsági épület: kétszintes, a templomtól északra, hátrébb; és a hátsó szárny (L) */
                    Action<double, double, double, double, double> wing = (x, z, w, d, rot) =>
                    {
                        P(new THREE.BoxGeometry(w, 13, d).rotateY(rot), c, x, 6.5, z); P(new THREE.BoxGeometry(w + .6, .7, d + .6).rotateY(rot), wh, x, 13.2, z);
                        var rg = new THREE.CylinderGeometry(.01, d * .62, w + .5, 4, 1); rg.rotateZ(JsMath.PI / 2); rg.rotateX(JsMath.PI / 4); rg.scale(1, .6, 1); P(rg.rotateY(rot), tile, x, 15.4, z);
                        double nW = JsMath.floor(w / 4.2); for (int k = 0; k < nW; k++) foreach (double y in new[] { 3.6, 9 })
                            {
                                double t = -w / 2 + 2.1 + k * 4.2; double ox = rot != 0 ? 0 : t, oz = rot != 0 ? t : 0, fx = x + ox + (rot != 0 ? d / 2 + .05 : 0), fz = z + oz + (rot != 0 ? 0 : d / 2 + .05);
                                P(new THREE.BoxGeometry(1.4, 2.2, .3).rotateY(rot), dk, fx, y, fz); P(new THREE.BoxGeometry(1.9, .3, .4).rotateY(rot), wh, fx, y + 1.35, fz); if ((k * 7 + y) % 3 < 1.2) L.lights.push(new BalLight(fx, y, fz + (rot != 0 ? 0 : .4), "#ffd59a", .7));
                            }
                    };
                    wing(34, -2, 52, 15, 0); wing(62, -26, 34, 14, JsMath.PI / 2); wing(10, -32, 20, 12, 0);
                    P(new THREE.BoxGeometry(5, 1.6, 5), wh, 34, 17.4, -2); P(new THREE.ConeGeometry(2.4, 3.6, 4).rotateY(JsMath.PI / 4), rf, 34, 19.8, -2);   /* tetőhuszár */
                    /* a templom előtti kis tér: kőburkolat, padok, lámpák */
                    foreach (double x in new[] { -12.0, -4, 4, 12 }) { P(new THREE.CylinderGeometry(.12, .15, 3.4, 6), dk, x, 1.9, 20.5); P(new THREE.SphereGeometry(.35, 8, 6), "#fff1c8", x, 3.7, 20.5); L.lights.push(new BalLight(x, 3.7, 20.5, "#ffe2a8", .9)); }
                } },
            new BalLm { n = "Siófoki víztorony", sc = 1.6, lat = 46.90541, lon = 18.0522, b = (P, L) => { string c = "#efefe8"; P(new THREE.CylinderGeometry(3.4, 4.2, 40, 16), c, 0, 20); P(new THREE.CylinderGeometry(13, 4, 9, 22), c, 0, 44.5); P(new THREE.CylinderGeometry(13.5, 13.5, 2.5, 22), "#c7ccd0", 0, 50); P(new THREE.CylinderGeometry(3, 3, 4, 12), c, 0, 53); } },
            new BalLm { n = "Siófoki óriáskerék", lat = 46.9095, lon = 18.0505, b = (P, L) => { var Tg = new THREE.TorusGeometry(18, .8, 6, 40); P(Tg, "#e8ecef", 0, 21, 0); for (int k = 0; k < 16; k++) { double a = k / 16.0 * TAU; P(new THREE.BoxGeometry(2.4, 2, 2.4), new[] { "#e53935", "#fdd835", "#1e88e5", "#43a047" }[k % 4], JsMath.cos(a) * 18, 21 + JsMath.sin(a) * 18, 0); } P(new THREE.BoxGeometry(1, 22, 1).rotateZ(.35), "#c9ced3", -4, 10.5, 0); P(new THREE.BoxGeometry(1, 22, 1).rotateZ(-.35), "#c9ced3", 4, 10.5, 0); } },
            new BalLm { n = "Siófoki kikötő világítótornya", lat = 46.9125, lon = 18.0455, harbour = true, b = (P, L) => { P(new THREE.CylinderGeometry(1.4, 2, 14, 12), "#f4f4f0", 0, 7); P(new THREE.CylinderGeometry(1.5, 1.5, 2.5, 10), "#c62828", 0, 15.3); P(new THREE.ConeGeometry(1.7, 1.6, 10), "#c62828", 0, 17.4); } },
            new BalLm { n = "Balatonfüredi Kerek templom", sc = 1.8, lat = 46.9585, lon = 17.8905, b = (P, L) => { P(new THREE.CylinderGeometry(11, 11, 14, 22), "#f1e6c8", 0, 7); P(new THREE.SphereGeometry(11.5, 20, 10, 0, TAU, 0, JsMath.PI / 2), "#5d7a6a", 0, 14); P(new THREE.CylinderGeometry(1.6, 1.6, 4, 10), "#f1e6c8", 0, 27); P(new THREE.BoxGeometry(10, 12, 6), "#f1e6c8", 0, 6, 12); foreach (double x in new[] { -3.0, 0, 3 }) P(new THREE.CylinderGeometry(.5, .5, 9, 8), "#ffffff", x, 4.5, 15.5); } },
            new BalLm { n = "Balatonfüredi szállodák", lat = 46.9525, lon = 17.8995, b = (P, L) => { foreach (var a in new[] { new double[] { -120, 0, 54, 24, 18 }, new double[] { -40, 10, 44, 33, 16 }, new double[] { 60, 0, 60, 21, 18 }, new double[] { 150, 20, 40, 28, 16 } }) { double x = a[0], z = a[1], w = a[2], h = a[3], d = a[4]; P(new THREE.BoxGeometry(w, h, d), "#f6f4ee", x, h / 2, z); P(new THREE.BoxGeometry(w + 1, 1.2, d + 1), "#9aa3a8", x, h + .6, z); } } },
            new BalLm { n = "Siófoki szállodasor", lat = 46.9145, lon = 18.0700, b = (P, L) => { for (int k = 0; k < 9; k++) { double w = 30 + (k % 3) * 10, h = 22 + ((k * 7) % 4) * 9; P(new THREE.BoxGeometry(w, h, 16), "#f3f1ea", -380 + k * 95, h / 2, 0); P(new THREE.BoxGeometry(w + 1, 1.2, 17), "#7f8a90", -380 + k * 95, h + .6, 0); } } },
            new BalLm { n = "Festetics-kastély", sc = 2, lat = 46.7703, lon = 17.2445, b = (P, L) => { string c = "#f5f2e8"; P(new THREE.BoxGeometry(120, 16, 22), c, 0, 8); P(new THREE.BoxGeometry(122, 3, 24), "#5f6b73", 0, 17.5); foreach (double s in new[] { -1.0, 1.0 }) P(new THREE.BoxGeometry(22, 16, 70), c, s * 60, 8, 34); P(new THREE.BoxGeometry(12, 30, 12), c, 0, 15, -6); P(new THREE.SphereGeometry(6.5, 14, 8, 0, TAU, 0, JsMath.PI / 2), "#4c5a62", 0, 30, -6); P(new THREE.ConeGeometry(1.2, 9, 8), "#4c5a62", 0, 40, -6); } },
            new BalLm { n = "Szigligeti vár", sc = 2.4, lat = 46.8042, lon = 17.4343, b = (P, L) => { string c = "#cbbfa6"; P(new THREE.BoxGeometry(14, 22, 14), c, 0, 9); P(new THREE.BoxGeometry(34, 9, 4), "#c2b69c", 6, 2.5, 10); P(new THREE.BoxGeometry(4, 12, 28), "#c2b69c", -10, 4, -2); P(new THREE.BoxGeometry(18, 7, 4), "#bfb398", 2, 1.5, -13); } },
            /* 2026-11-14 19:15 (tulajdonos): a Badacsony tetején álló nagy, kivilágított kereszt – a valóságosnál hangsúlyosabban, hogy verseny közben jól látszódjon.
               Fehér, kőtalapzaton; éjjel erős, meleg-fehér díszfény, fénykoszorúval. (élő elem: BAL.live) */
            new BalLm { n = "Ranolder-kereszt (Badacsony)", sc = 7, lat = 46.7965, lon = 17.4985, b = (P, L) => { P(new THREE.BoxGeometry(4, 2, 4), "#b9ae96", 0, 0); P(new THREE.BoxGeometry(2.6, 1.2, 2.6), "#cfc4aa", 0, 1.5); },
                live = (g) =>
                {
                    var m = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#ffffff", fog = false }); W.disposables.push(m); var cr = new THREE.Group(); g.add(cr);
                    foreach (var a in new[] { new double[] { 1.5, 15, 1.5, 0, 9.6 }, new double[] { 7.6, 1.5, 1.5, 0, 12.6 }, new double[] { 1.9, .5, 1.9, 0, 17.3 }, new double[] { 8, .4, 1.9, 0, 13.5 } }) { var b = new THREE.Mesh(new THREE.BoxGeometry(a[0], a[1], a[2]), m); b.position.set(a[3], a[4], 0); W.disposables.push(b.geometry); cr.add(b); }
                    var gl = new List<THREE.Sprite>(); var gpts = new[] { new double[] { 0, 6 }, new double[] { 0, 10 }, new double[] { 0, 14 }, new double[] { -3, 12.6 }, new double[] { 3, 12.6 }, new double[] { 0, 12.6 } };
                    for (int i = 0; i < gpts.Length; i++) { var sp = glowSpriteW(i == 5 ? "#fff3d8" : "#ffe9c0", i == 5 ? 26 : 12); sp.position.set(gpts[i][0], gpts[i][1], 1.2); g.add(sp); gl.Add(sp); }
                    return (on, t) => { m.color.setRGB(on ? 1 : .98, on ? .97 : .98, on ? .9 : .96); for (int i = 0; i < gl.Count; i++) { var sp = gl[i]; sp.visible = on; sp.material.opacity = (i == 5 ? .55 : .7) * (.92 + .08 * JsMath.sin(t * .7 + i)); } };
                } },
            new BalLm { n = "Kisfaludy-kilátó (Badacsony)", sc = 2, lat = 46.8035, lon = 17.4958, b = (P, L) => { P(new THREE.CylinderGeometry(3.2, 4, 18, 8), "#8f8676", 0, 9); P(new THREE.CylinderGeometry(4.6, 4.6, 1.2, 8), "#6b5a45", 0, 18.6); P(new THREE.ConeGeometry(4.6, 3.5, 8), "#6b4a34", 0, 21); } },
            /* 19:15 (tulajdonos): a boglári Xantus János Gömbkilátó a Várdombon – 15 m átmérőjű gömb 240 háromszöglemezből (alumínium, az 1958-as „Magyar Atomium”),
               acél tartószerkezeten; esténként LED-es fényjátékkal, színekben pompázik (a túlpartról is látszik). (élő elem: a lemezek színe animált) */
            new BalLm { n = "Boglári gömbkilátó", sc = 4, lat = 46.779, lon = 17.652, b = (P, L) =>
                {
                    foreach (int k in new[] { 0, 1, 2 }) { double a = k / 3.0 * TAU; P(new THREE.CylinderGeometry(.35, .5, 11, 6).rotateZ(.22).rotateY(-a), "#8d949b", JsMath.cos(a) * 2.4, 5.2, JsMath.sin(a) * 2.4); }
                    P(new THREE.CylinderGeometry(1.1, 1.3, 10.5, 10), "#9aa1a8", 0, 5.2); P(new THREE.CylinderGeometry(2.8, 2.8, .5, 14), "#7d848b", 0, .25);
                },
                live = (g) =>
                {
                    var geo = new THREE.IcosahedronGeometry(7.5, 2).toNonIndexed(); int n = geo.attributes.position.count; var col = new float[n * 3]; var bse = new float[n / 3]; var fy = new float[n / 3]; var fa = new float[n / 3];
                    for (int f = 0; f < n / 3; f++) { double y = 0, ax = 0, az = 0; for (int k = 0; k < 3; k++) { y += geo.attributes.position.getY(f * 3 + k); ax += geo.attributes.position.getX(f * 3 + k); az += geo.attributes.position.getZ(f * 3 + k); } fy[f] = (float)(y / 22.5); fa[f] = (float)JsMath.atan2(az, ax); bse[f] = (float)(.78 + .2 * ((f * 37) % 7) / 7.0); }
                    geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); geo.translate(0, 17.8, 0); W.disposables.push(geo);
                    var m = new THREE.MeshBasicMaterial(new THREE.MatParams { vertexColors = true, fog = false }); W.disposables.push(m); var sph = new THREE.Mesh(geo, m); g.add(sph);
                    var eg = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(7.53, 2)); eg.translate(0, 17.8, 0); W.disposables.push(eg); var lm = new THREE.LineBasicMaterial(new THREE.MatParams { color = "#5d6369", fog = false }); W.disposables.push(lm); g.add(new THREE.LineSegments(eg, lm));
                    var halo = glowSpriteW("#ffffff", 46); halo.position.set(0, 17.8, 0); g.add(halo); var c = new THREE.Color(); double last = -1;
                    return (on, t) =>
                    {
                        halo.visible = on; if (!on && last == 0) return; if (on && t - last < .05) return; last = on ? t : 0;
                        for (int f = 0; f < n / 3; f++)
                        {
                            if (on) { double h = (t * .045 + fy[f] * .35 + .12 * JsMath.sin(fa[f] * 2 + t * .8)) % 1; c.setHSL(h < 0 ? h + 1 : h, 1, .5 + .12 * JsMath.sin(t * 2.2 + f * .7)); } else { double k = bse[f] * (.75 + .3 * JsMath.max(0, fy[f] * .5 + .5)); c.setRGB(k * .86, k * .89, k * .92); }
                            for (int q = 0; q < 3; q++) col.set(new List<double> { c.r, c.g, c.b }, (f * 3 + q) * 3);
                        }
                        geo.attributes.color.needsUpdate = true; if (on) { c.setHSL((t * .045 + .1) % 1, 1, .6); halo.material.color.copy(c); halo.material.opacity = .45; }
                    };
                } },
            new BalLm { n = "Fonyódi Várhegyi kilátó", sc = 2.6, lat = 46.741, lon = 17.548, b = (P, L) => { P(new THREE.CylinderGeometry(2.4, 3.2, 20, 8), "#8f8676", 0, 10); P(new THREE.CylinderGeometry(3.6, 3.6, 1, 8), "#5a4a3a", 0, 20.5); } },
            new BalLm { n = "Kőhegyi kilátó (Zamárdi)", sc = 2.6, lat = 46.87217, lon = 17.93216, b = (P, L) => { P(new THREE.CylinderGeometry(2.2, 3, 16, 8), "#a8794a", 0, 8); P(new THREE.ConeGeometry(3.6, 3, 8), "#6b4a34", 0, 17.5); } },
            new BalLm { n = "Fülöp-hegyi kilátó (Révfülöp)", sc = 2.6, lat = 46.8420, lon = 17.6150, b = (P, L) => { P(new THREE.CylinderGeometry(2.2, 3, 18, 8), "#a8794a", 0, 9); P(new THREE.ConeGeometry(3.6, 3, 8), "#6b4a34", 0, 19.5); } },
            new BalLm { n = "Zephyr Apartmanház", lat = 46.8893551, lon = 17.9629734, b = (P, L) => { P(new THREE.BoxGeometry(14, 7, 11), "#f4efe2", 0, 3.5); P(new THREE.ConeGeometry(10.5, 4.5, 4).rotateY(JsMath.PI / 4).scale(1, 1, .8), "#a8452f", 0, 9.2); P(new THREE.BoxGeometry(2.4, 2.4, .3), "#3a6fa6", 3, 4.6, 5.6); } },
            new BalLm { n = "Tihanyi rév", lat = 46.8897, lon = 17.8910, harbour = true, b = (P, L) => { P(new THREE.BoxGeometry(12, 1.2, 70), "#bdb7a8", 0, .6, 0); P(new THREE.BoxGeometry(14, 3.2, 40), "#ffffff", 22, 1.6, 0); P(new THREE.BoxGeometry(8, 3, 10), "#3b5f8a", 22, 4.6, 0); } },
            new BalLm { n = "Szántódi rév", lat = 46.8800, lon = 17.9000, harbour = true, b = (P, L) => { P(new THREE.BoxGeometry(12, 1.2, 70), "#bdb7a8", 0, .6, 0); } } };
        /* additív fénykoszorú (éjjeli díszkivilágításhoz) */
        public static THREE.Texture _bglT = null;
        public static THREE.Sprite glowSpriteW(string col, double sz)
        {
            if (_bglT == null) _bglT = canvasTex(128, 128, (g, w, h) => { var gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.25, "rgba(255,255,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
            var m = new THREE.SpriteMaterial(new THREE.MatParams { map = _bglT, color = new THREE.Color(col), transparent = true, depthWrite = false, blending = THREE.AdditiveBlending, fog = false }); W.disposables.push(m); var s2 = new THREE.Sprite(m); s2.scale.setScalar(sz); s2.visible = false; s2.userData["night"] = 1.0; return s2;
        }
        public static void balLandmarks(THREE.Object3D G, double cx, double cz, List<double[]> NL)
        {
            BAL.live = new List<Action<bool, double>>();
            var parts = new List<BalPart>(); var partsG = new List<BalPart>(); var mat = balMatL(); BAL.lmLabels = new List<BalLabel>();
            foreach (var L in BAL_LM)
            {
                var xz = balXY(L.lat, L.lon); double x = xz[0], z = xz[1]; if (L.harbour) { var s = L.seg ? balShorePt2(L.lat, L.lon) : balShorePt(L.lat, L.lon); double ho = L.hoff != null ? L.hoff.Value : 30; x = s.x + s.nx * ho; z = s.z + s.nz * ho; if (L.align) L.ry = JsMath.atan2(s.nx, s.nz) + L.ry0; }   /* 2026-11-15: kikötő/móló a part normálisához igazítva (05zb) */
                double d = JsMath.hypot(x - cx, z - cz); if (d < 60) continue; double sc = or_(L.sc, 1.0); double gy = 0;
                /* 19:34 (tulajdonos: „az apátság tornya belelóg a hegybe”): az épület alapja a TALAJ LEGMAGASABB pontja az egész alaprajz alatt (tornyok, hajó, szárnyak),
                   így semmi nem süllyed a hegybe; lejtő felé a kőlábazat mélyen lenyúlik, hogy ne lebegjen. */
                if (!L.harbour) { var fp = L.fp ?? new List<double[]> { new double[] { 0, 0 } }; double ry = L.ry; gy = -1e9; foreach (var f in fp) { double lx = f[0], lz = f[1]; double wx = x + (lx * JsMath.cos(ry) + lz * JsMath.sin(ry)) * sc, wz = z + (-lx * JsMath.sin(ry) + lz * JsMath.cos(ry)) * sc; gy = JsMath.max(gy, balGround(wx, wz)); } if (L.fp == null) gy = balGroundMin(x, z, 12 * sc); }
                var P = balPut(parts, cx, cz, x, z, gy - (sc > 1 ? 2 : 0), sc); var PG = balPut(partsG, cx, cz, x, z, gy - (sc > 1 ? 2 : 0), sc);   /* a jelképek kissé nagyítva, hogy a hegytetőn messziről is felismerhetők legyenek */
                if (L.lights != null) L.lights.Clear(); L.b((geo, col, lx, ly, lz) => { if (col != null && col.Length > 0 && col[0] == '~') PG(geo, col.slice(1), lx, ly, lz, 0, L.ry); else P(geo, col, lx, ly, lz, 0, L.ry); }, L);
                if (L.live != null)
                {
                    var q = balPlace(cx, cz, x, z, gy - (sc > 1 ? 2 : 0)); var lg = new THREE.Group(); lg.position.set(q.x, q.y, q.z); lg.scale.setScalar(q.k * sc); lg.rotation.y = L.ry; lg.userData["night"] = 1.0; lg.userData["noMerge"] = 1.0; G.add(lg);
                    var up = L.live(lg); lg.traverse((o) => { o.userData["noMerge"] = 1.0; if (o.isSprite) o.userData["night"] = 1.0; }); up(false, 0); BAL.live.Add(up);
                }
                /* díszkivilágítás: világító ablakok, lámpák, harangablakok (éjjel pontfényként) */
                foreach (var li in (L.lights ?? new List<BalLight>())) { double ry = L.ry, rx = (li.x * JsMath.cos(ry) + li.z * JsMath.sin(ry)) * sc, rz = (-li.x * JsMath.sin(ry) + li.z * JsMath.cos(ry)) * sc; var cc = new THREE.Color(li.c); var q = balPlace(cx, cz, x + rx, z + rz, gy - (sc > 1 ? 2 : 0) + li.y * sc);
                    NL.Add(new double[] { q.x, q.y, q.z, cc.r, cc.g, cc.b, clamp(2.2 - d / 6000, 1, 1.8) * li.s, 0, 0, 1 }); }
                var pp = balPlace(cx, cz, x, z, gy + 18 * sc); if (L.lights == null && L.live == null) NL.Add(new double[] { pp.x, pp.y, pp.z, 1, .82, .55, clamp(5 - d / 6000, 2, 4.5), 0, 0, 1 });   /* 20:06: a saját díszfényes nevezetességeknél nincs nagy általános fényfolt (az apátság tornyainál a hegybe mosódott) */ BAL.lmLabels.Add(new BalLabel { n = L.n, p = pp, d = d });
            }
            balBake(parts, (m4) => balHazeK(BR2_ud(m4)), mat, G); balBake(partsG, (m4) => balHazeK(BR2_ud(m4)), balMat(), G);
        }
        /* ---------------------------------------------------------------- fák a közeli partokon (nyárfasorok, erdőfoltok, kertek) */
        public static void balTrees(THREE.Object3D G, double cx, double cz, double Rm)
        {
            var parts = new List<BalPart>(); var rnd = vrRng(((int)JsMath.round(cx + cz)) & 0xffff); int n = 0;
            for (int t = 0; t < 9000 && n < 1500; t++)
            {
                double a = rnd() * TAU, r = 120 + JsMath.sqrt(rnd()) * Rm, wx = cx + JsMath.sin(a) * r, wz = cz - JsMath.cos(a) * r; if (balInLake(wx, wz)) continue;
                int cl = balCls(wx, wz); double pr = cl == 3 ? .9 : cl == 4 ? .35 : cl == 8 ? .5 : cl == 6 ? .18 : cl == 5 ? .05 : .08; if (rnd() > pr) continue;
                bool near = balInLake(wx + 70, wz) || balInLake(wx - 70, wz) || balInLake(wx, wz + 70) || balInLake(wx, wz - 70); if (balInLake(wx + 14, wz) || balInLake(wx - 14, wz) || balInLake(wx, wz + 14) || balInLake(wx, wz - 14)) continue;
                n++; var P = balPut(parts, cx, cz, wx, wz, balGroundMin(wx, wz, 4) - .5); double hh = 10 + rnd() * 12;
                P(new THREE.CylinderGeometry(hh * .03, hh * .045, hh * .5, 5), "#4a3a28", 0, hh * .25);   /* törzs: a lombkorona nem lebeg */
                if (near && rnd() < .55) P(new THREE.OctahedronGeometry(1, 0).scale(hh * .16, hh * .55, hh * .16), rnd() < .5 ? "#3e6a2e" : "#4c7a36", 0, hh * .55); /* nyárfa */
                else if (cl == 3 && rnd() < .5) P(new THREE.ConeGeometry(hh * .3, hh, 6), rnd() < .5 ? "#2f5426" : "#355f2a", 0, hh * .5); /* fenyő / erdő */
                else P(new THREE.IcosahedronGeometry(hh * .32, 0).scale(1, .85, 1), rnd() < .5 ? "#3f6b2e" : "#4f7a36", 0, hh * .55);
            }
            balBake(parts, (m4) => balHazeK(BR2_ud(m4)), balMat(), G);
        }

        /* =================================================================== BALATONI VIHARJELZÉS (STM) */
        public static readonly StmState STM = new StmState { lv = new Dictionary<string, double> { { "nyugati", 0 }, { "kozepso", 0 }, { "keleti", 0 } }, src = "", live = null, fetched = false };
        /* a medencehatárok (Kormányrendelet: a badacsonyi és a fonyódi BH-kikötő keleti mólója; a tihanyi és a szántódi kompkikötő keleti mólója) */
        public static readonly double[][] STM_L1 = { new[] { 46.7865, 17.5265 }, new[] { 46.7525, 17.5575 } }, STM_L2 = { new[] { 46.8897, 17.8910 }, new[] { 46.8793, 17.9006 } };
        public static string stmBasin(double lat, double lon)
        {
            Func<double[][], bool> side = (L) => { var a = L[0]; var b = L[1]; double t = (lat - a[0]) / (b[0] - a[0]), lx = a[1] + (b[1] - a[1]) * clamp(t, -3, 4); return lon < lx; };
            return side(STM_L1) ? "nyugati" : side(STM_L2) ? "kozepso" : "keleti";
        }
        public static readonly Dictionary<string, string> STM_BN = new Dictionary<string, string> { { "nyugati", "Nyugati medence" }, { "kozepso", "Középső medence" }, { "keleti", "Keleti medence" } };
        /* jelzőlámpák a parti településeknél (a kikötők közelében) + a három tóközépi jelző */
        public static readonly List<string> STM_ST = new List<string> { "Keszthely", "Gyenesdiás", "Vonyarcvashegy", "Balatongyörök", "Balatonederics", "Szigliget", "Badacsonytomaj", "Ábrahámhegy", "Révfülöp", "Balatonszepezd", "Zánka", "Balatonakali", "Balatonudvari", "Tihany", "Balatonfüred", "Csopak", "Alsóörs", "Balatonalmádi", "Balatonkenese", "Balatonakarattya", "Balatonvilágos", "Balatonaliga", "Siófok", "Zamárdi", "Szántód", "Balatonföldvár", "Balatonszárszó", "Balatonszemes", "Balatonlelle", "Balatonboglár", "Fonyód", "Balatonfenyves", "Balatonmáriafürdő", "Balatonberény" };
        public static readonly List<(string n, double la, double lo)> STM_MID = new List<(string, double, double)> { ("Keszthelyi-öböl (tóközépi jelző)", 46.735, 17.295), ("Szigliget – Balatonmáriafürdő (tóközépi jelző)", 46.752, 17.415), ("Siófok – Alsóörs (tóközépi jelző)", 46.950, 18.012) };
        public static List<StmStation> stmStations()
        {
            if (STM.st != null) return STM.st; var outL = new List<StmStation>();
            foreach (var n in STM_ST) { var t = BAL_TOWNS.find((q) => q.n == n); if (t.n == null) continue; var s = balShorePt(t.la, t.lo); var ll = balLL(s.x, s.z); outL.Add(new StmStation { n = n, x = s.x - s.nx * 25, z = s.z - s.nz * 25, b = stmBasin(ll[0], ll[1]), mid = false }); }
            foreach (var (n, la, lo) in STM_MID) { var xz = balXY(la, lo); if (balInLake(xz[0], xz[1])) outL.Add(new StmStation { n = n, x = xz[0], z = xz[1], b = stmBasin(la, lo), mid = true }); }
            STM.st = outL; return outL;
        }
        /* a HungaroMet aktuális fokozatai (a saját szerveren futó api/index.php?r=viharjelzes közvetítésével – a böngésző a met.hu-t közvetlenül nem érheti el) */
        public static void stmFetch()
        {
            if (STM.fetched) return; STM.fetched = true;
            /* BR2-TODO: location.protocol / location.hostname helyett a location.href / location.origin vizsgálata */
            if (!new RegExp("^https?:").test(location.href ?? "") || new RegExp("github\\.io$", "i").test(location.origin ?? "")) return;
            try
            {
                var u = new URL("api/index.php?r=viharjelzes", location.href).href; setTimeout(() => { /* BR2-TODO: AbortController nincs – ac.abort() */ }, 5000);
                fetch(u, JsObj.of("cache", "no-store")).then<object>((Func<FetchResponse, JsPromise<object>>)(r => r.ok ? r.json() : JsPromise.resolve<object>(null))).then(jv => { var j = jv as JsObj; if (j != null && j.truthy("ok") && j.truthy("season") && j.truthy("basins") && j.Get<JsObj>("basins")["keleti"] != null) STM.live = j; }).@catch(e => { });
            }
            catch (Exception) { }
        }
        /* a futam szeléhez illő fokozat (széllökés ≈ 1,35 × átlag): 40–60 km/h → elsőfok, 60 fölött → másodfok */
        public static int stmFromWind(double tws) { double g = tws * 1.35 * 3.6; return g > 60 ? 2 : g > 40 ? 1 : 0; }
        public static double stmLevels(VrCourse C, Venue venue)
        {
            stmFetch(); string vb = (venue != null ? venue.basin : null) ?? "keleti";
            if (STM.live != null) { var nb = new Dictionary<string, double>(); foreach (var kv in STM.live.Get<JsObj>("basins")) nb[kv.Key] = Js.num(kv.Value); STM.lv = nb; STM.src = "élő adat: HungaroMet (met.hu)"; }
            else
            {
                int L = stmFromWind(C.tws); var R = vrRng(or_(C.lvl, 0) * 53 + 5); STM.lv = new Dictionary<string, double> { { "nyugati", 0 }, { "kozepso", 0 }, { "keleti", 0 } }; foreach (var b in JsObject.keys(STM.lv)) { STM.lv[b] = b == vb ? L : JsMath.max(0, JsMath.min(2, L + (R() < .35 ? 1 : R() < .5 ? -1 : 0) * ((L != 0 || R() < .3) ? 1 : 0))); }
                int m = DateTime.Now.Month; /* BR2: new Date().getMonth() + 1 */ STM.src = (m >= 4 && m <= 10 ? "a futam szeléből számolva" : "a futam szeléből – a valódi rendszer ápr. 1. – okt. 31. között működik");
            }
            return or_(STM.lv.get(vb), 0.0);
        }
        /* élő fokozat → a futam szele (ha a valóságban erősebb szél várható, a futam is erősebb szélben megy) */
        public static void stmWind(VrCourse C, Venue venue) { if (STM.live == null || venue == null) return; double L = or_(STM.live.Get<JsObj>("basins").num(venue.basin, 0), 0.0); if (L == 1 && C.tws < 15 * KN) { C.tws = 15 * KN; C.wxn = "friss szél – elsőfokú viharjelzés"; } if (L == 2 && C.tws < 20 * KN) { C.tws = 20 * KN; C.wxn = "erős szél – MÁSODFOKÚ viharjelzés"; } }
        /* a jelzőoszlopok és a villogó fények (nappal is látszanak, mint a valódiak) */
        public static void stmBuild(THREE.Object3D G, double cx, double cz, Venue venue)
        {
            var st = stmStations(); var parts = new List<BalPart>(); var pos = new List<double>(); var bas = new List<double>(); var sz = new List<double>();
            foreach (var s in st)
            {
                var P = balPlace(cx, cz, s.x, s.z, 0); double d = P.d; if (d < 25) continue;
                if (d < 9000)
                {
                    var put = balPut(parts, cx, cz, s.x, s.z, 0); if (s.mid) { put(new THREE.CylinderGeometry(1.6, 1.8, 1.4, 10), "#f2c21a", 0, .5); put(new THREE.CylinderGeometry(.25, .3, 9, 6), "#e8e8e2", 0, 5); put(new THREE.BoxGeometry(2.6, 1.3, 1.3), "#2a2e33", 0, 9.6); put(new THREE.BoxGeometry(2.4, .4, 2.4), "#3a6fa6", 0, 8.6); }
                    else { put(new THREE.CylinderGeometry(.22, .3, 12, 6), "#d9dcd6", 0, 6); put(new THREE.BoxGeometry(1.6, 1.2, 1.2), "#2a2e33", 0, 12.4); }
                }
                var L = balPlace(cx, cz, s.x, s.z, s.mid ? 9.8 : 12.6); pos.push(L.x, L.y, L.z); bas.push(s.b == "nyugati" ? 0 : s.b == "kozepso" ? 1 : 2); sz.push(clamp(9 - d / 2500, 2.6, 8));
            }
            balBake(parts, (m4) => balHazeK(BR2_ud(m4)), balMat(), G);
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("bas", new THREE.Float32BufferAttribute(bas, 1)); g.setAttribute("sz", new THREE.Float32BufferAttribute(sz, 1)); W.disposables.push(g);
            var m = new THREE.ShaderMaterial(new THREE.MatParams
            {
                transparent = true, depthWrite = false, blending = THREE.AdditiveBlending, unityShader = "BR2/05j/StormLights",
                uniforms = new THREE.Uniforms { ["uT"] = new THREE.Uniform(0.0), ["uPer"] = new THREE.Uniform(new THREE.Vector3(0, 0, 0)), ["uDay"] = new THREE.Uniform(1.0), ["uPx"] = new THREE.Uniform(1.0) },
                vertexShader = "attribute float bas, sz; uniform float uT, uDay, uPx; uniform vec3 uPer; varying float vA; void main(){ float per = bas < .5 ? uPer.x : bas < 1.5 ? uPer.y : uPer.z; float on = 0.; if (per > 0.) { float ph = fract(uT / per); on = step(ph, .34) * (.7 + .3 * smoothstep(0., .06, ph)); } vA = on; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = sz * uPx * mix(3.2, 2.2, uDay) * (on > 0. ? 1. : 0.); }",
                fragmentShader = "uniform float uDay; varying float vA; void main(){ float r = length(gl_PointCoord - .5); float a = smoothstep(.5, 0., r); a *= a; vec3 c = vec3(1., .78, .12) * (a * 1.4 + smoothstep(.14, 0., r) * 2.) * vA * mix(1., 1.6, uDay); gl_FragColor = vec4(c, 1.); }"
            });
            W.disposables.push(m); var pt = new THREE.Points(g, m); pt.frustumCulled = false; pt.renderOrder = 7; pt.userData["night"] = 1.0; G.add(pt); STM.pts = pt; STM.mat = m;
        }
        public static double[] stmPeriods() { Func<double, double> p = (l) => l == 2 ? 60.0 / 90 : l == 1 ? 60.0 / 45 : 0; return new double[] { p(STM.lv["nyugati"]), p(STM.lv["kozepso"]), p(STM.lv["keleti"]) }; }
        public static void stmTick(double dt, bool night)
        {
            if (STM.mat == null || STM.pts.parent == null) return; var U = STM.mat.uniforms; U["uT"].f += dt; var p = stmPeriods(); U["uPer"].v3.set(p[0], p[1], p[2]); U["uDay"].f = night ? 0 : 1;
            try { U["uPx"].f = T.inVR ? 1.6 : clamp(window.innerHeight / 700, .8, 2.2); } catch (Exception) { }
        }
        public static string stmText(bool @short) { Func<double, string> n = (l) => l == 2 ? "MÁSODFOK" : l == 1 ? "elsőfok" : "alapfok"; var L = STM.lv; return @short ? $"Ny: {n(L["nyugati"])} · K: {n(L["kozepso"])} · Kel: {n(L["keleti"])}" : $"Nyugati medence: {n(L["nyugati"])} · Középső: {n(L["kozepso"])} · Keleti: {n(L["keleti"])}"; }

        /* =================================================================== A BALATON TÉRKÉPE a táblákon (térképészeti stílus: domborzatárnyékolás, partvonal, települések,
           nevezetességek, medencehatárok a viharjelzés színével, viharjelző lámpák, a futam helye, szélnyíl, északjel, méretarány) */
        public static readonly BmapDef BMAP = new BmapDef { lon0 = 17.19, lon1 = 18.20, lat0 = 46.675, lat1 = 47.075 };
        public static HtmlElement balMapImg()
        {
            if (BAL.mapImg != null) return BAL.mapImg; var B = balData(); var M = BAL_M; int w = 1100, h = (int)JsMath.round(w * (BMAP.lat1 - BMAP.lat0) * BAL_KY / ((BMAP.lon1 - BMAP.lon0) * BAL_KX));
            var cv = document.createElement("canvas"); cv.width = w; cv.height = h; var g = cv.getContext("2d"); var im = g.createImageData(w, h); var D = im.data;
            var PAL = new Dictionary<int, int[]> { { 1, new[] { 222, 210, 160 } }, { 2, new[] { 176, 196, 120 } }, { 3, new[] { 120, 158, 104 } }, { 4, new[] { 226, 190, 170 } }, { 5, new[] { 196, 200, 150 } }, { 6, new[] { 196, 214, 160 } }, { 7, new[] { 170, 165, 150 } }, { 8, new[] { 236, 226, 196 } } };
            Func<double, byte> u8 = (v) => (byte)Math.Round(v, MidpointRounding.ToEven); /* Uint8ClampedArray kerekítése */
            int nx = (int)M.nx;
            Func<double, double, double> hAt = (lo, la) => { double fx = clamp((lo - M.lon0) / M.dl, 0, M.nx - 1.001), fy = clamp((la - M.lat0) / M.dp, 0, M.ny - 1.001); int ix = (int)fx, iy = (int)fy; double tx = fx - ix, ty = fy - iy; int i0 = iy * nx + ix; var H = B.H; return 2 * ((H[i0] * (1 - tx) + H[i0 + 1] * tx) * (1 - ty) + (H[i0 + nx] * (1 - tx) + H[i0 + nx + 1] * tx) * ty); };
            for (int py = 0; py < h; py++) for (int px = 0; px < w; px++)
                {
                    double lo = BMAP.lon0 + (BMAP.lon1 - BMAP.lon0) * px / w, la = BMAP.lat1 - (BMAP.lat1 - BMAP.lat0) * py / h; int ix = (int)clamp(JsMath.round((lo - M.lon0) / M.dl), 0, M.nx - 1), iy = (int)clamp(JsMath.round((la - M.lat0) / M.dp), 0, M.ny - 1), cl = B.C[iy * nx + ix], o = (py * w + px) * 4;
                    if (cl == 0) { D[o] = 150; D[o + 1] = 196; D[o + 2] = 214; D[o + 3] = 255; continue; }
                    double hh = hAt(lo, la), e = .006, dx = hAt(lo + e, la) - hAt(lo - e, la), dy = hAt(lo, la + e) - hAt(lo, la - e), sh = clamp(1 + (-dx * .9 + dy * .7) * .0045, .7, 1.18), alt = clamp(hh / 380, 0, 1);
                    var c = PAL.get(cl) ?? PAL[6]; D[o] = u8(clamp(c[0] * sh * (1 - alt * .12), 0, 255)); D[o + 1] = u8(clamp(c[1] * sh * (1 - alt * .1), 0, 255)); D[o + 2] = u8(clamp(c[2] * sh * (1 - alt * .05), 0, 255)); D[o + 3] = 255;
                }
            g.putImageData(im, 0, 0);
            /* vízmélység-árnyalat a part mentén + partvonal */
            Func<double, double, double[]> P = (lo, la) => new double[] { (lo - BMAP.lon0) / (BMAP.lon1 - BMAP.lon0) * w, (BMAP.lat1 - la) / (BMAP.lat1 - BMAP.lat0) * h };
            g.save(); g.beginPath(); for (int i = 0; i < HV_SHORE.Count; i++) { var q = P(HV_SHORE[i][0], HV_SHORE[i][1]); if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.closePath(); g.clip();
            for (int k = 6; k >= 1; k--) { g.strokeStyle = $"rgba(255,255,255,{Js.str(.05 + k * .015)})"; g.lineWidth = k * 5; g.stroke(); } g.restore();
            g.beginPath(); for (int i = 0; i < HV_SHORE.Count; i++) { var q = P(HV_SHORE[i][0], HV_SHORE[i][1]); if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.closePath(); g.strokeStyle = "#3b7290"; g.lineWidth = 2.2; g.stroke();
            BAL.mapImg = cv; BAL.mapP = P; return cv;
        }

        // ------------------------------------------------------------------ betöltés
        public static void Load_05j()
        {
            Load_05j_1();
            Load_05j_2();
        }
        static void Load_05j_1()
        {
            BAL_KX = 111320 * JsMath.cos(46.85 * D2R);   /* origó: a Zephyr Apartmanház */
            BAL_HAZE = new THREE.Color(.60, .70, .81);
        }

        // ------------------------------------------------------------------ BR2: a JS „m4.userData_d” dinamikus mezője (Matrix4-en nincs ilyen) – mellék-tábla
        static readonly ConditionalWeakTable<THREE.Matrix4, StrongBox<double>> BR2_udTab = new ConditionalWeakTable<THREE.Matrix4, StrongBox<double>>();
        static void BR2_setUd(THREE.Matrix4 m, double d) { BR2_udTab.Remove(m); BR2_udTab.Add(m, new StrongBox<double>(d)); }
        /// m4.userData_d || 0
        static double BR2_ud(THREE.Matrix4 m) { return BR2_udTab.TryGetValue(m, out var b) ? or_(b.Value, 0.0) : 0; }

        // ------------------------------------------------------------------ típusok
        /// A BAL objektum (adatok és gyorsítótárak).
        public sealed class BalState : JsObj
        {
            public byte[] H, C;
            public List<double[]> P;
            public double z0, bz;
            public List<List<int>> bk;
            public List<BalPeak> pk;
            public BalTerr terr;
            public THREE.Material mat;
            public List<Action<bool, double>> live;
            public List<BalLabel> lmLabels;
            public HtmlElement mapImg;
            public Func<double, double, double[]> mapP;
        }
        public sealed class BalTerr : JsObj { public double cx, cz, r0, r1; public int NR, NA; }
        public sealed class BalPeak : JsObj { public string n; public double x, z, hr, R; public string sh; public bool vol; }
        public sealed class ShorePt : JsObj { public double x, z, nx, nz, tx, tz; }
        public sealed class BalPlaceR : JsObj { public double x, y, z, k, d; }
        public sealed class BalPart : JsObj { public THREE.BufferGeometry geo; public string col; public THREE.Matrix4 m4; }
        public delegate void BalPutFn(THREE.BufferGeometry geo, string col, double lx = 0, double ly = 0, double lz = 0, double ry = 0, double rot = 0);
        public delegate void BalLmP(THREE.BufferGeometry geo, string col, double lx = 0, double ly = 0, double lz = 0);
        public delegate THREE.Matrix4 BM4Fn(double x, double y, double z, double ry = 0, double s = 0);
        /// Díszfény: [x, y, z, szín, erő].
        public sealed class BalLight : JsObj { public double x, y, z, s; public string c; public BalLight(double x, double y, double z, string c, double s) { this.x = x; this.y = y; this.z = z; this.c = c; this.s = s; } }
        /// Nevezetesség (BAL_LM eleme; a 05zb új mezői: seg, hoff, align, ry0).
        public sealed class BalLm : JsObj
        {
            public string n; public double sc, lat, lon, ry, ry0; public bool harbour, seg, align; public double? hoff;
            public List<BalLight> lights; public List<double[]> fp;
            public Action<BalLmP, BalLm> b; public Func<THREE.Group, Action<bool, double>> live;
        }
        public sealed class BalLabel : JsObj { public string n; public BalPlaceR p; public double d; }
        public sealed class BalNightShore : JsObj { public List<double[]> NL, NS; public double D, ax; }
        /// Versenyhelyszín.
        public class Venue : JsObj
        {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            // (a saját str/num/truthy helyett a JsObj típusos hídja szolgál)
 public string id, n, basin, d; public double lat, lon; public bool harbor; 
            // EGYESÍTÉS: azonos nevű tag már van (a metódus marad): public string n;
        }
        public sealed class StmStation : JsObj { public string n; public double x, z; public string b; public bool mid; }
        public sealed class StmState : JsObj
        {
            public Dictionary<string, double> lv; public string src; public JsObj live; public bool fetched;
            public List<StmStation> st; public THREE.Points pts; public THREE.Material mat;
        }
        public sealed class BmapDef : JsObj { public double lon0, lon1, lat0, lat1; }
    }
}
