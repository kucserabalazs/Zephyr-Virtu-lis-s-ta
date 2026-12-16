// FILE: Assets/BR2/Game/G_05o_oktatas_1.cs
// BALATON REGATTA 2.0 – játékkód: 05o-oktatas.js, 1. darab (eredeti sorok: 1–285).
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =====================================================================================================================
           2026-11-15 01:36–01:39 (tulajdonos): „A kikötőben legyen egy kis épített házikó, amire a vitorlás oktatás van kiírva. Ha bemegyünk, a nagypapa
           egy táblánál állva elmagyarázza a szabályokat, amit már a 2 dimenziós megjelenítésben megcsináltunk a gyerekeknek is alkalmas illusztrációval.
           Ez legyen ott megjelenítve teljes tartalmával, de mozgó képes illusztrációk legyenek, ne álló.” · „Az oktatás bővüljön a mentés szabályaival
           és az elsősegélynyújtás szabályaival is.” · „Az oktatócsomagnak ez legyen a kezdő fázisa: a szabályok ismertetése, ami persze bármikor
           otthagyható, hogy az oktatópályára jussunk.”
           → VITORLÁSISKOLA: cölöpökre épített faházikó a móló jobb oldalán („VITORLÁS OKTATÁS” tábla), bent a családi nagypapa (ugyvedhez.hu figura)
             a falitábla mellett áll, mutat, beszél (felirat + magyar géphang, ha van), a táblán MOZGÓ rajzok. 1. a verseny 9 szabálya (a 2D-s anyag
             teljes szövegével), 2. mentés, 3. elsősegély. Bármikor: „Tovább az oktatópályára ▶”.
           Források az elsősegélyhez: ERC / magyar BLS-anyagok (5–6 cm mélyen, 100–120/perc, 30:2; vízből mentettnél előbb 5 befúvás).
           ===================================================================================================================== */
        public static readonly SchBoxT SCH_BOX = new SchBoxT { x0 = 3.5, x1 = 9.5, z0 = -1.5, z1 = 4 };
        /// SCH.G – BR2-TODO: a SchState osztályban nincs „G” mező, ezért a házikó csoportja itt tárolódik (JS: SCH.G = G).
        public static THREE.Group SCH_G;
        /* ---- rajzoló készlet (a 2D-s ábrák 300 × 190-es koordinátáiban) ---- */
        public const string SN = "#141d4d", SR = "#d61f26", SS = "#f6f4ec", SG = "#c89b3c", SW = "#2d6f9e", SGR = "#2f9e57";

        public delegate void KLFn(Canvas2D g, List<double[]> pts, string col, double w = 0, double[] dash = null, double off = 0);
        public delegate void KTFn(Canvas2D g, string s, double x, double y, double sz = 0, string col = null, string al = null, double wt = 0);
        public delegate void SCircFn(Canvas2D g, double x, double y, double r, string fill = null, string stroke = null, double w = 0);

        public static readonly KLFn kL = (g, pts, col, w, dash, off) => { g.save(); g.strokeStyle = col; g.lineWidth = or_(w, 2); g.lineCap = "round"; g.lineJoin = "round"; if (dash != null) { g.setLineDash(dash); g.lineDashOffset = or_(off, 0); } g.beginPath(); pts.forEach((p, i) => { if (i != 0) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); g.restore(); };
        public static readonly KTFn kT = (g, s, x, y, sz, col, al, wt) => { g.save(); g.fillStyle = or_(col, SN); g.font = $"{Js.str(or_(wt, 800))} {Js.str(or_(sz, 9))}px {UIF}"; g.textAlign = or_(al, "center"); g.textBaseline = "middle"; g.fillText(s, x, y); g.restore(); };
        public static readonly SCircFn sCirc = (g, x, y, r, fill, stroke, w) => { g.beginPath(); g.arc(x, y, r, 0, TAU); if (Js.truthy(fill)) { g.fillStyle = fill; g.fill(); } if (Js.truthy(stroke)) { g.strokeStyle = stroke; g.lineWidth = or_(w, 1.5); g.stroke(); } };
        public static readonly Func<double, double> kEase = (u) => u < .5 ? 2 * u * u : 1 - JsMath.pow(-2 * u + 2, 2) / 2;
        public static readonly Func<double, double> cl01 = (u) => clamp(u, 0, 1);
        public static readonly Func<double, double, double, double> kSeg = (t, a, b) => cl01((t - a) / (b - a));

        public static void sWater(Canvas2D g, double t)
        {
            var gr = g.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, "#d8eef4"); gr.addColorStop(1, "#b9dbe8"); g.fillStyle = gr; g.fillRect(0, 0, 300, 190);
            g.strokeStyle = "rgba(45,111,158,.18)"; g.lineWidth = 1; for (int r = 0; r < 9; r++) { double y = 12 + r * 21, ph = t * .9 + r * 1.7; g.beginPath(); for (double x = -10; x <= 310; x += 10) { var yy = y + JsMath.sin(x * .05 + ph) * 2.2; if (x < -5) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke(); }
        }

        public static void sBoat(Canvas2D g, double x, double y, double a, string col = null, double boom = 0, double s = 0, bool flap = false)
        {
            g.save(); g.translate(x, y); g.rotate(a * JsMath.PI / 180); g.scale(or_(s, 1), or_(s, 1));
            g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.moveTo(-6, 26); g.quadraticCurveTo(0, 40, 6, 26); g.fill();   /* farvíz */
            g.beginPath(); g.moveTo(0, -26); g.bezierCurveTo(10, -14, 11, 8, 7, 24); g.lineTo(-7, 24); g.bezierCurveTo(-11, 8, -10, -14, 0, -26); g.closePath(); g.fillStyle = or_(col, SS); g.fill(); g.strokeStyle = SN; g.lineWidth = 2; g.stroke();
            sCirc(g, 0, -4, 2.6, SN); var b = or_(boom, 0);
            if (b != 0 || flap)
            {
                double f = flap ? JsMath.sin(performance.now() / 70) * 5 : 0, bb = or_(b, 1); g.strokeStyle = SR; g.lineWidth = 3.4; g.lineCap = "round"; g.beginPath(); g.moveTo(0, -4); g.quadraticCurveTo(bb * 13 + f, 6, bb * 15 + f * 1.4, 22); g.stroke();
                g.strokeStyle = "#fff"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(bb * 9 + f, -14, bb * 5 + f, -6); g.stroke(); g.strokeStyle = SN; g.lineWidth = 1; g.stroke();
            }
            g.restore();
        }

        public static void sWind(Canvas2D g, double x, double y, double? a, double t, string lab = null)
        {
            g.save(); g.translate(x, y); g.rotate((a == null ? 180 : a.Value) * JsMath.PI / 180); g.strokeStyle = SW; g.lineWidth = 4; g.lineCap = "round"; g.lineJoin = "round";
            g.beginPath(); g.moveTo(0, 22); g.lineTo(0, -14); g.moveTo(-8, -4); g.lineTo(0, -16); g.lineTo(8, -4); g.stroke();
            g.globalAlpha = .45; g.lineWidth = 1.6; g.setLineDash(4, 6); g.lineDashOffset = t * 30; new List<double> { -14, 14 }.forEach((dx) => { g.beginPath(); g.moveTo(dx, 26); g.lineTo(dx, -10); g.stroke(); }); g.restore();
            kT(g, or_(lab, "SZÉL"), x + 14, y - 8, 8, SW, "left", 900);
        }

        public static void sBuoy(Canvas2D g, double x, double y, double n, double t) { var b = JsMath.sin(or_(t, 0) * 2.4 + x) * 1.2; sCirc(g, x, y + b, 9, "#ff8a1e", SN, 2); if (n != 0) kT(g, Js.str(n), x, y + b + .5, 9, SN); }

        /* pont egy töröttvonalon (u: 0..1) iránnyal */
        public static SAlongPt sAlong(List<double[]> P, double u)
        {
            var L = new List<double>(); double tot = 0; for (int i = 1; i < P.Count; i++) { var d = JsMath.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
            var s = cl01(u) * tot; for (int i = 0; i < L.Count; i++) { if (s <= L[i] || i == L.Count - 1) { double k = Js.truthy(L[i]) ? s / L[i] : 0, x0 = P[i][0], y0 = P[i][1], x1 = P[i + 1][0], y1 = P[i + 1][1]; return new SAlongPt { x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k, a = JsMath.atan2(x1 - x0, -(y1 - y0)) * 180 / JsMath.PI }; } s -= L[i]; }
            return new SAlongPt { x = P[0][0], y = P[0][1], a = 0 };
        }

        /* sima görbe pontsor (Catmull–Rom) */
        public static List<double[]> sCurve(List<double[]> pts, int n = 0)
        {
            var o = new List<double[]>(); for (int i = 0; i < pts.Count - 1; i++)
            {
                double[] p0 = i - 1 >= 0 ? pts[i - 1] : pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = i + 2 < pts.Count ? pts[i + 2] : p2;
                for (int k = 0; k < or_(n, 10); k++) { double t = (double)k / or_(n, 10), t2 = t * t, t3 = t2 * t; Func<int, double> f = (j) => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3); o.push(new[] { f(0), f(1) }); }
            }
            o.push(pts[pts.Count - 1]); return o;
        }

        public static List<double[]> sPart(List<double[]> P, double u) { var n = (int)JsMath.max(2, JsMath.round(P.Count * cl01(u))); return P.slice(0, n); }

        public static void sBubble(Canvas2D g, double x, double y, string txt, string col = null)
        {
            g.save(); g.font = $"900 9px {UIF}"; var w = g.measureText(txt).width + 12; g.fillStyle = "#fff"; g.strokeStyle = or_(col, SR); g.lineWidth = 1.5; uiRR(g, x - w / 2, y - 9, w, 16, 6); g.fill(); g.stroke();
            g.beginPath(); g.moveTo(x - 4, y + 7); g.lineTo(x, y + 13); g.lineTo(x + 4, y + 7); g.fill(); g.restore(); kT(g, txt, x, y - 1, 9, or_(col, SR), "center", 900);
        }

        public static void sSwim(Canvas2D g, double x, double y, double t, double s = 0)
        {
            s = or_(s, 1); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 1.5; for (int k = 0; k < 2; k++) { g.beginPath(); g.ellipse(0, 2, 10 + k * 5 + JsMath.sin(t * 3) * 1.5, 4 + k * 2, 0, 0, TAU); g.stroke(); }
            var w = JsMath.sin(t * 7) * .6; g.strokeStyle = "#e8bc96"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); g.moveTo(-4, 0); g.lineTo(-10, -9 + w * 4); g.moveTo(4, 0); g.lineTo(10, -9 - w * 4); g.stroke();
            sCirc(g, 0, -2, 5.5, "#e8bc96", SN, 1); g.fillStyle = "#ff8a1e"; g.fillRect(-5, 2, 10, 4); g.restore();
        }

        public static void sRing(Canvas2D g, double x, double y, double s = 0) { g.save(); g.translate(x, y); g.scale(or_(s, 1), or_(s, 1)); g.lineWidth = 4; g.strokeStyle = "#ff7a1a"; sCirc(g, 0, 0, 7, null, "#ff7a1a", 4.5); g.strokeStyle = "#fff"; g.lineWidth = 4.5; g.setLineDash(3, 7.9); g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.stroke(); g.restore(); }

        /* oldalnézeti emberke (elsősegély): pontok = fej, váll, csípő, könyök, kéz, térd, láb */
        public static void sMan(Canvas2D g, Dictionary<string, double[]> P, string col = null, string skin = null)
        {
            g.save(); g.lineCap = "round"; g.lineJoin = "round"; Action<string, string, double, string> L = (a, b, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(P[a][0], P[a][1]); g.lineTo(P[b][0], P[b][1]); g.stroke(); };
            L("hip", "knee", 7, "#34495e"); L("knee", "foot", 6, "#34495e"); L("sh", "hip", 10, or_(col, "#2f6db0")); L("sh", "elb", 5.5, or_(col, "#2f6db0")); L("elb", "hand", 4.5, or_(skin, "#e8bc96"));
            sCirc(g, P["head"][0], P["head"][1], 7, or_(skin, "#e8bc96"), SN, 1); g.restore();
        }

        public static readonly Func<Dictionary<string, double[]>, Dictionary<string, double[]>, double, Dictionary<string, double[]>> lerpP = (A, B, k) => { var o = new Dictionary<string, double[]>(); new List<string>(A.Keys).forEach((n) => { o[n] = new[] { A[n][0] + (B[n][0] - A[n][0]) * k, A[n][1] + (B[n][1] - A[n][1]) * k }; }); return o; };
        public static readonly Dictionary<string, double[]> LIE = new Dictionary<string, double[]> { ["head"] = new[] { 70.0, 140 }, ["sh"] = new[] { 86.0, 142 }, ["hip"] = new[] { 130.0, 144 }, ["elb"] = new[] { 104.0, 150 }, ["hand"] = new[] { 122.0, 152 }, ["knee"] = new[] { 156.0, 144 }, ["foot"] = new[] { 184.0, 146 } };
        public static readonly Dictionary<string, double[]> SIDE = new Dictionary<string, double[]> { ["head"] = new[] { 96.0, 146 }, ["sh"] = new[] { 106.0, 138 }, ["hip"] = new[] { 134.0, 140 }, ["elb"] = new[] { 96.0, 128 }, ["hand"] = new[] { 86.0, 140 }, ["knee"] = new[] { 150.0, 128 }, ["foot"] = new[] { 166.0, 144 } };

        /* ---- a TANANYAG: a 2D-s szabályok teljes szövegével, mozgó ábrákkal ---- */
        public static readonly List<Lesson> LESSONS = new List<Lesson> {
            new Lesson { s = "Üdvözlés", t = "Üdvözöllek a vitorlásiskolában!", say = "Üdvözöllek! Én vagyok a nagypapa, harminc éve vitorlázom a Balatonon. Mielőtt kifutunk az oktatópályára, végigvesszük a legfontosabb szabályokat: hogyan versenyzünk tisztességesen, és hogyan mentünk, ha baj van. Az elsősegélyt a nagymama tanítja a szomszéd házban. Ha már ismered az anyagot, bármikor indulhatsz a vízre a „Tovább az oktatópályára” gombbal.",
              d = (g, t) => { sWater(g, t); sWind(g, 40, 50, 180, t); var u = (t % 10) / 10; sBoat(g, -30 + u * 360, 120 + JsMath.sin(u * 6) * 8, 90, SS, -1, 1.3); sBuoy(g, 220, 70, 1, t); kT(g, "Zephyr vitorlásiskola", 150, 24, 13, SN, "center", 900); } },
            /* 1. A VERSENY SZABÁLYAI (a 2D-s anyagból, változatlan szöveggel) */
            new Lesson { s = "A verseny szabályai", t = "1. A szél a motorunk", say = "A vitorlás nem tud pontosan a széllel szembe menni. Ott, ahonnan a szél fúj, van egy „tiltott zóna” – oda csak cikk-cakkban (kreuzolva) lehet eljutni.",
              d = (g, t) => { sWater(g, t); sWind(g, 150, 30, 180, t); var pul = .18 + .08 * JsMath.sin(t * 3); g.fillStyle = $"rgba(214,31,38,{Js.str(pul)})"; g.beginPath(); g.moveTo(150, 150); g.lineTo(96, 60); g.arc(150, 150, 104, -JsMath.PI * .66, -JsMath.PI * .34); g.closePath(); g.fill(); g.strokeStyle = SR; g.setLineDash(6, 5); g.stroke(); g.setLineDash();
                kT(g, "tiltott zóna", 150, 92, 10, SR); var Z = new List<double[]> { new[] { 150.0, 182 }, new[] { 110.0, 150 }, new[] { 176.0, 112 }, new[] { 118.0, 74 }, new[] { 168.0, 40 } }; var u = (t % 12) / 12; var p = sAlong(Z, u); kL(g, sPart(JsArray.range(Z.Count).flatMap((i) => i != 0 ? new List<double[]> { new[] { (Z[i - 1][0] + Z[i][0]) / 2, (Z[i - 1][1] + Z[i][1]) / 2 }, Z[i] } : new List<double[]> { Z[i] }), u), SG, 2.4, new double[] { 5, 4 });
                var leg = JsMath.min(3, JsMath.floor(u * 4)); sBoat(g, p.x, p.y, p.a, SS, leg % 2 != 0 ? -1 : 1, .8); } },
            new Lesson { s = "A verseny szabályai", t = "2. Rajt: a vonal mögül", say = "A rajtvonal két bója (vagy egy bója és a rendezőhajó) között van. A dudaszó ELŐTT senki sem lépheti át! Aki túl korán megy, annak vissza kell fordulnia, és újra át kell mennie a vonalon.",
              d = (g, t) => { sWater(g, t); sWind(g, 150, 26, 180, t); sBuoy(g, 50, 90, 0, t); sBuoy(g, 250, 90, 0, t); kL(g, new List<double[]> { new[] { 50.0, 90 }, new[] { 250.0, 90 } }, SN, 2, new double[] { 4, 4 }); kT(g, "RAJTVONAL", 150, 80, 9);
                double c = t % 10, cd = JsMath.ceil(6 - c); kT(g, c < 6 ? $"{Js.str(cd)}…" : "DUDA! ▶ RAJT", 150, 178, c < 6 ? 14 : 12, c < 6 ? SN : SGR, "center", 900);
                var ya = c < 4 ? 150 - c * 18 : c < 6 ? 78 + (c - 4) * 30 : c < 8 ? 138 - (c - 6) * 50 : 38 - (c - 8) * 10; var early = c > 3.4 && c < 6.4; sBoat(g, 110, ya, c >= 4 && c < 6 ? 180 : 0, early ? "#f6d5d5" : SS, 1, .8); if (early) sBubble(g, 110, ya - 26, "KORÁN! vissza");
                var yb = c < 6 ? 150 - JsMath.min(c, 4.5) * 9 : 110 - (c - 6) * 40; sBoat(g, 190, yb, 0, "#cfe3f3", -1, .8); } },
            new Lesson { s = "A verseny szabályai", t = "3. A bójákat bal kéz felől kerüljük", say = "A pályán a bóják sorban jönnek: 1., 2., 3. … Mindegyiket úgy kell megkerülni, hogy a BAL kezed felé essen (óramutatóval ellentétesen). Aki kihagy egyet vagy rossz oldalról kerüli, annak vissza kell mennie.",
              d = (g, t) => { sWater(g, t); sBuoy(g, 150, 80, 1, t); var C = sCurve(new List<double[]> { new[] { 214.0, 182 }, new[] { 212.0, 120 }, new[] { 196.0, 62 }, new[] { 150.0, 46 }, new[] { 108.0, 62 }, new[] { 104.0, 110 }, new[] { 96.0, 182 } }, 12); var u = (t % 9) / 9; kL(g, sPart(C, u), SG, 3, new double[] { 7, 6 }); var p = sAlong(C, u); sBoat(g, p.x, p.y, p.a, SS, -1, .8);
                kT(g, "bal kéz", 52, 76, 10); kT(g, "felől", 52, 90, 10); g.save(); g.strokeStyle = SGR; g.lineWidth = 2; g.setLineDash(3, 3); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(150, 80); g.stroke(); g.restore(); } },
            new Lesson { s = "A verseny szabályai", t = "4. „Starboard!” – a jobbcsapású hajónak van elsőbbsége", say = "Ha a szél a hajó JOBB oldala felől fúj (a bum a bal oldalon van), az a hajó „jobbcsapáson” megy, és ELSŐBBSÉGE van. A balcsapású hajónak ki kell térnie. Ilyenkor kiabálják: „Starboard!” – vagyis: „Térj ki, nekem van elsőbbségem!”",
              d = (g, t) => { sWater(g, t); sWind(g, 150, 26, 180, t); var u = (t % 8) / 8; var A = new List<double[]> { new[] { 40.0, 176 }, new[] { 260.0, -40 } }; var pa = sAlong(A, u * .8); sBoat(g, pa.x, pa.y, 45, "#d7f0d7", -1, .9); kT(g, "jobbcsapás ✔", pa.x - 26, pa.y + 26, 9, SGR);
                var B = sCurve(new List<double[]> { new[] { 262.0, 178 }, new[] { 196.0, 116 }, new[] { 168.0, 112 }, new[] { 130.0, 128 }, new[] { 70.0, 70 }, new[] { 30.0, 20 } }, 10); var pb = sAlong(B, u); sBoat(g, pb.x, pb.y, pb.a, "#f6d5d5", 1, .9); kT(g, "balcsapás – kitér", pb.x + 34, pb.y + 24, 9, SR);
                if (u > .2 && u < .55) sBubble(g, pa.x, pa.y - 30, "STARBOARD!", SGR); } },
            new Lesson { s = "A verseny szabályai", t = "5. Azonos csapáson: a szél felőli tér ki", say = "Ha két hajó ugyanazon az oldalon kapja a szelet, akkor a szélhez KÖZELEBBI (luv) hajónak kell kitérnie a szél alatti (lee) hajó elől.",
              d = (g, t) => { sWater(g, t); sWind(g, 150, 26, 180, t); double u = (t % 8) / 8, x = 30 + u * 230; double lee = 150 - u * 30 - JsMath.max(0, u - .4) * 30, wwd = 104 - u * 30 - JsMath.max(0, u - .35) * 60;
                sBoat(g, x + 10, lee, 60 - JsMath.max(0, u - .4) * 30, "#d7f0d7", -1, .85); sBoat(g, x - 14, wwd, 60 - JsMath.max(0, u - .35) * 50, "#f6d5d5", -1, .85); kT(g, "luv – kitér", x - 14, wwd - 28, 9, SR); kT(g, "lee ✔", x + 10, lee + 28, 9, SGR); } },
            new Lesson { s = "A verseny szabályai", t = "6. Aki előz, az kerül", say = "Ha hátulról utolérsz egy másik hajót, NEKED kell kikerülnöd – ő mehet tovább egyenesen.",
              d = (g, t) => { sWater(g, t); var u = (t % 8) / 8; sBoat(g, 150, 150 - u * 120, 0, "#d7f0d7", 1, .85); var B = sCurve(new List<double[]> { new[] { 150.0, 200 }, new[] { 152.0, 150 }, new[] { 196.0, 100 }, new[] { 200.0, 40 }, new[] { 160.0, -20 } }, 10); var p = sAlong(B, cl01(u * 1.1)); sBoat(g, p.x, p.y, p.a, "#f6d5d5", 1, .85); kT(g, "az előző kerül", 246, 96, 9, SR); } },
            new Lesson { s = "A verseny szabályai", t = "7. A bójánál hely jár a belsőnek", say = "Ha két hajó egyszerre ér a bójához, a bójához KÖZELEBBI (belső) hajónak helyet kell adni, hogy ő is megkerülhesse.",
              d = (g, t) => { sWater(g, t); sBuoy(g, 150, 70, 2, t); var u = (t % 9) / 9; var I = sCurve(new List<double[]> { new[] { 190.0, 186 }, new[] { 176.0, 110 }, new[] { 160.0, 84 }, new[] { 138.0, 82 }, new[] { 120.0, 120 }, new[] { 110.0, 186 } }, 10); var O = sCurve(new List<double[]> { new[] { 236.0, 190 }, new[] { 214.0, 110 }, new[] { 176.0, 52 }, new[] { 126.0, 52 }, new[] { 92.0, 100 }, new[] { 70.0, 186 } }, 10);
                var pi = sAlong(I, u); var po = sAlong(O, u * .97); kL(g, sPart(O, u), "rgba(214,31,38,.6)", 2, new double[] { 5, 4 }); sBoat(g, pi.x, pi.y, pi.a, "#d7f0d7", -1, .8); sBoat(g, po.x, po.y, po.a, "#f6d5d5", -1, .8); kT(g, "a belsőnek hely jár", 60, 30, 10, SGR); } },
            new Lesson { s = "A verseny szabályai", t = "8. Ne koccanj!", say = "Az ütközést mindenkinek kerülnie kell – még annak is, akinek elsőbbsége van. Aki hibázik, büntetőfordulót tesz (körbefordul), és utána mehet tovább. A legszebb verseny az, ahol mindenki sportszerű.",
              d = (g, t) => { sWater(g, t); var c = t % 10; if (c < 5) { var k = c / 5; sBoat(g, 60 + k * 70, 150 - k * 50, 50, SS, -1, .9); sBoat(g, 240 - k * 70, 150 - k * 50, -50, SS, 1, .9); if (k > .8) { g.fillStyle = "#ffcf3f"; g.beginPath(); for (int i = 0; i < 16; i++) { double a = i / 16.0 * TAU, r = i % 2 != 0 ? 8 : 18 + JsMath.sin(t * 20) * 2; g.lineTo(150 + JsMath.cos(a) * r, 92 + JsMath.sin(a) * r); } g.closePath(); g.fill(); sBubble(g, 150, 60, "KOCC!"); } }
                else { var k = (c - 5) / 5; sBoat(g, 150 + JsMath.sin(k * TAU) * 40, 110 - JsMath.cos(k * TAU) * 40 + 0, 90 + k * 360, "#f6d5d5", 1, .9); kL(g, sCurve(new List<double[]> { new[] { 150.0, 70 }, new[] { 190.0, 110 }, new[] { 150.0, 150 }, new[] { 110.0, 110 }, new[] { 150.0, 70 } }, 8), SR, 2, new double[] { 6, 5 }, -t * 20); kT(g, "büntetőforduló: egy teljes kör", 150, 178, 10, SR); } } },
            new Lesson { s = "A verseny szabályai", t = "9. Befutó", say = "A célvonal is két jel között van. Aki az utolsó bója után elsőként halad át rajta az orrával, az nyer. Dudaszó jelzi a befutót!",
              d = (g, t) => { sWater(g, t); sBuoy(g, 50, 70, 0, t); sBuoy(g, 250, 70, 0, t); kL(g, new List<double[]> { new[] { 50.0, 70 }, new[] { 250.0, 70 } }, SN, 5, new double[] { 10, 10 }); kL(g, new List<double[]> { new[] { 50.0, 70 }, new[] { 250.0, 70 } }, "#fff", 5, new double[] { 10, 10 }, 10); kT(g, "CÉL", 150, 56, 11);
                double u = (t % 7) / 7, y = 190 - u * 190; sBoat(g, 150, y, 0, "#fff3c4", 1, 1); if (y < 74 && y > 20) { sBubble(g, 150, 30, "DUDA! – NYERTÉL!", SGR); for (int i = 0; i < 14; i++) { var a = i / 14.0 * TAU + t; sCirc(g, 150 + JsMath.cos(a) * (30 + (74 - y)), 70 + JsMath.sin(a) * (16 + (74 - y) * .5), 2.2, new[] { "#ffcf3f", SR, SGR, SW }[i % 4]); } } } },
            /* 2. MENTÉS */
            new Lesson { s = "Mentés", t = "Mentőmellény: mindig rajtad!", say = "A hajón mindig van rajtad mentőmellény, és be is van csatolva! A mellény akkor is a víz fölött tartja a fejed, ha elfáradsz vagy megijedsz. Húzd meg a hevedert, hogy ne csússzon le. A Balaton hirtelen viharos lesz, ezért a mellény a legjobb barátod.",
              d = (g, t) => { var gr = g.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, "#e9f3f7"); gr.addColorStop(1, "#cfe4ee"); g.fillStyle = gr; g.fillRect(0, 0, 300, 190); double c = t % 6, k = kEase(kSeg(c, .5, 2.2));
                sCirc(g, 150, 46, 17, "#e8bc96", SN, 1.5); sCirc(g, 144, 44, 2, SN); sCirc(g, 156, 44, 2, SN); g.strokeStyle = SN; g.lineWidth = 1.5; g.beginPath(); g.arc(150, 50, 6, .2, JsMath.PI - .2); g.stroke();
                g.fillStyle = "#2f6db0"; uiRR(g, 124, 64, 52, 74, 12); g.fill(); g.fillRect(112, 68, 12, 50); g.fillRect(176, 68, 12, 50); g.fillStyle = "#34495e"; g.fillRect(130, 138, 16, 44); g.fillRect(154, 138, 16, 44);
                g.save(); g.translate(0, (1 - k) * -90); g.globalAlpha = .3 + .7 * k; g.fillStyle = SR; uiRR(g, 120, 62, 26, 66, 8); g.fill(); uiRR(g, 154, 62, 26, 66, 8); g.fill(); g.fillStyle = "#14161b"; g.fillRect(120, 108, 60, 9); g.restore();
                var bk = kSeg(c, 2.4, 3); if (bk > 0) { g.fillStyle = "#0c0c0d"; g.fillRect(143 + (1 - bk) * 20, 105, 14, 14); if (bk >= 1 && c < 4) sBubble(g, 210, 100, "KATT!", SGR); }
                if (c > 3.4) { kL(g, new List<double[]> { new[] { 100.0, 112 }, new[] { 120.0, 112 } }, SGR, 3); kL(g, new List<double[]> { new[] { 180.0, 112 }, new[] { 200.0, 112 } }, SGR, 3); kT(g, "be van csatolva ✔", 150, 176, 11, SGR, "center", 900); } } },
            new Lesson { s = "Mentés", t = "Ember a vízben!", say = "Ha valaki a vízbe esik: azonnal kiáltsd hangosan, hogy „Ember a vízben!”. Egy valaki végig csak őt nézi, és a karjával folyamatosan rámutat, hogy el ne veszítsük szem elől. Dobjatok neki mentőövet vagy bármit, ami úszik – minél hamarabb, annál jobb!",
              d = (g, t) => { sWater(g, t); sWind(g, 40, 34, 180, t); double c = t % 9, bx = 60 + c * 20; sBoat(g, bx, 110, 90, SS, -1, 1); var fall = kSeg(c, 1, 1.6);
                double sx = 92 + 0 * c, sy = 118; if (c > 1) { sSwim(g, sx, sy, t, .9); if (c < 1.8) { for (int i = 0; i < 8; i++) { var a = i / 8.0 * TAU; sCirc(g, sx + JsMath.cos(a) * 14 * fall, sy + JsMath.sin(a) * 8 * fall, 2, "#fff"); } } }
                if (c > 1.4 && c < 5) sBubble(g, bx + 10, 74, "EMBER A VÍZBEN!"); if (c > 2) kL(g, new List<double[]> { new[] { bx - 6, 106 }, new[] { sx + 6, sy - 4 } }, SG, 2, new double[] { 4, 3 }, -t * 20);
                var th = kSeg(c, 3, 4.2); if (th > 0) { double rx = bx - 10 + (sx + 12 - (bx - 10)) * th, ry = 104 + (sy - 2 - 104) * th - JsMath.sin(th * JsMath.PI) * 40; sRing(g, rx, ry, .9); if (th > .5) kL(g, new List<double[]> { new[] { bx - 8, 106 }, new[] { rx, ry } }, "#e8dcc0", 1.2); } } },
            new Lesson { s = "Mentés", t = "Visszafordulás a vízben lévőhöz", say = "A hajóval félszélben kicsit eltávolodunk, hogy legyen helyünk fordulni. Fordulunk, és lassan, a szél alól közelítünk vissza, hogy a végén a vitorlák lobogjanak, és a hajó megálljon mellette. A vízben lévőt a hajó szél alatti oldalán, a hátsó részén emeljük ki – sosem a motor vagy a kormánylapát közelében!",
              d = (g, t) => { sWater(g, t); sWind(g, 270, 30, 180, t); sSwim(g, 150, 70, t, .85); var C = sCurve(new List<double[]> { new[] { 150.0, 80 }, new[] { 100.0, 96 }, new[] { 56.0, 120 }, new[] { 44.0, 160 }, new[] { 86.0, 176 }, new[] { 130.0, 150 }, new[] { 146.0, 104 }, new[] { 150.0, 92 } }, 10); var u = (t % 12) / 12; var p = sAlong(C, u);
                kL(g, sPart(C, u), SG, 2.4, new double[] { 6, 5 }); sBoat(g, p.x, p.y, p.a, SS, p.x < 100 ? 1 : -1, .75, u > .82); if (u > .86) sBubble(g, 196, 110, "megállunk mellette ✔", SGR); kT(g, "1 · eltávolodunk", 54, 90, 8, SN, "left"); kT(g, "2 · fordulunk", 20, 182, 8, SN, "left"); kT(g, "3 · szél alól, lassan vissza", 170, 166, 8, SN, "left"); } },
            new Lesson { s = "Mentés", t = "Nyújts – dobj – evezz – és csak végül ússz!", say = "Ha a partról vagy a mólóról látod, hogy valaki bajban van: először NYÚJTS neki egy evezőt, botot vagy kötelet. Ha nem éred el, DOBJ neki mentőövet. Ha messze van, EVEZZ oda csónakkal. Beúszni csak a legvégső esetben szabad, és csak ha jól úszol és mentőeszköz van nálad – különben két ember lesz bajban egy helyett!",
              d = (g, t) => { var st = (int)JsMath.floor((t % 16) / 4); var c = (t % 4) / 4; g.fillStyle = "#b9dbe8"; g.fillRect(0, 0, 300, 190); g.fillStyle = "#b98a55"; g.fillRect(0, 120, 90, 70); sWater(g, t); g.fillStyle = "#b98a55"; g.fillRect(0, 118, 88, 72); g.fillStyle = "#8a6a4a"; for (int x = 4; x < 88; x += 12) g.fillRect(x, 118, 2, 72);
                var lab = new[] { "1 · NYÚJTS", "2 · DOBJ", "3 · EVEZZ", "4 · ÚSSZ – csak végső esetben!" }[st]; kT(g, lab, 150, 20, 14, st == 3 ? SR : SN, "center", 900);
                new List<string> { "NYÚJTS", "DOBJ", "EVEZZ", "ÚSSZ" }.forEach((s, i) => { kT(g, s, 30 + i * 70, 178, 8, i == st ? (i == 3 ? SR : SGR) : "rgba(20,29,77,.35)", "left", 900); });
                double sx = st == 0 ? 130 : st == 1 ? 170 : 230, sy = 100; sSwim(g, sx, sy, t, .9); sMan(g, new Dictionary<string, double[]> { ["head"] = new[] { 70.0, 82 }, ["sh"] = new[] { 70.0, 92 }, ["hip"] = new[] { 70.0, 112 }, ["elb"] = new[] { 80.0, 98 }, ["hand"] = new[] { 92.0, 100 }, ["knee"] = new[] { 70.0, 124 }, ["foot"] = new[] { 70.0, 118 } }, "#2f6db0");
                if (st == 0) kL(g, new List<double[]> { new[] { 88.0, 100 }, new[] { 88 + 34 * kEase(cl01(c * 2)), 100 - 2 } }, "#8a5a30", 3.5); if (st == 1) { double k = kEase(cl01(c * 1.5)), rx = 90 + (sx - 12 - 90) * k, ry = 98 - JsMath.sin(k * JsMath.PI) * 40 + (sy - 98) * k; sRing(g, rx, ry, .8); kL(g, new List<double[]> { new[] { 92.0, 100 }, new[] { rx, ry } }, "#e8dcc0", 1); }
                if (st == 2) { var bx = 100 + c * (sx - 130); g.fillStyle = "#c98f6b"; g.beginPath(); g.ellipse(bx, 112, 22, 8, 0, 0, TAU); g.fill(); g.strokeStyle = SN; g.stroke(); kL(g, new List<double[]> { new[] { bx - 10, 104 }, new[] { bx - 26, 120 + JsMath.sin(t * 6) * 3 } }, "#8a5a30", 2); kL(g, new List<double[]> { new[] { bx + 10, 104 }, new[] { bx + 26, 120 - JsMath.sin(t * 6) * 3 } }, "#8a5a30", 2); }
                if (st == 3) { sSwim(g, 100 + c * (sx - 120), 104, t + 1, .8); g.strokeStyle = SR; g.lineWidth = 3; g.beginPath(); g.arc(270, 46, 14, 0, TAU); g.stroke(); kT(g, "!", 270, 47, 16, SR, "center", 900); } } },
            new Lesson { s = "Mentés", t = "Ha felborultál: maradj a hajónál!", say = "Ha a hajó felborul, maradj nyugodt, és ne ússz a part felé – a part mindig messzebb van, mint amilyennek látszik. Kapaszkodj a hajóba: az úszik, és a nagy hajótestet a mentők sokkal könnyebben észreveszik, mint egy úszó fejet. Számold meg, megvan-e mindenki! Nagyon erős szélben jön a következő veszély: a porzó víz.",
              d = (g, t) => { sWater(g, t); var r = JsMath.sin(t * 1.4) * .04; g.save(); g.translate(150, 104); g.rotate(r); g.fillStyle = "#fff"; g.strokeStyle = SN; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 70, 16, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = "#3b4a66"; g.fillRect(-4, -26, 8, 12); g.restore();
                kL(g, new List<double[]> { new[] { 150.0, 112 }, new[] { 80.0, 160 } }, SN, 3); g.fillStyle = "rgba(214,31,38,.7)"; g.beginPath(); g.moveTo(150, 112); g.lineTo(80, 160); g.lineTo(130, 158); g.closePath(); g.fill();
                sSwim(g, 214, 102, t, .85); sSwim(g, 96, 96, t + 2, .85); kT(g, "kapaszkodj a hajóba ✔", 150, 66, 11, SGR, "center", 900);
                g.globalAlpha = .4 + .3 * JsMath.sin(t * 3); kT(g, "PART →", 262, 170, 11, SN); g.globalAlpha = 1; kL(g, new List<double[]> { new[] { 236.0, 162 }, new[] { 290.0, 178 } }, SR, 3); kL(g, new List<double[]> { new[] { 236.0, 178 }, new[] { 290.0, 162 } }, SR, 3); } },
            new Lesson { s = "Mentés", t = "Viharjelzés: figyeld a sárga villogást!", say = "A Balaton partján sárga fényjelzők villognak, ha erős szél jön. Első fok: percenként 45 villanás – 40–60 km/h-s szél várható, úszni és vízi sporteszközzel csak a parttól 500 méteren belül szabad. Második fok: percenként 90 villanás – 60 km/h feletti, viharos szél jön: fürödni tilos, és a vitorlás és a nagyobb hajók kivételével senki nem lehet a vízen. Vitorlással is a legjobb, ha időben a kikötőbe érsz. A felhők és a hirtelen hideg szél is figyelmeztetnek – a részleteket a Viharjelző toronyban tanulod meg.",
              d = (g, t) => { var two = (t % 12) > 6; var per = two ? 60.0 / 90 : 60.0 / 45; var on = (t % per) / per < .4; var gr = g.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, two ? "#5d6b7a" : "#9fb6c6"); gr.addColorStop(1, "#7fa3b8"); g.fillStyle = gr; g.fillRect(0, 0, 300, 190);
                g.fillStyle = "rgba(60,70,90,.6)"; for (int i = 0; i < 5; i++) { g.beginPath(); g.ellipse((i * 80 + t * 8) % 380 - 40, 26 + (i % 2) * 10, 50, 16, 0, 0, TAU); g.fill(); }
                g.fillStyle = "#ddd"; g.fillRect(56, 60, 8, 110); sCirc(g, 60, 52, 14, on ? "#ffe066" : "#6b5a20", SN, 2); if (on) { g.fillStyle = "rgba(255,224,102,.35)"; g.beginPath(); g.arc(60, 52, 36, 0, TAU); g.fill(); }
                kT(g, two ? "II. FOK · 90 / perc" : "I. FOK · 45 / perc", 196, 70, 15, two ? SR : "#8a6a10", "center", 900); kT(g, two ? "irány a part! vízre menni tilos" : "figyelj, maradj a part közelében", 196, 92, 10, SN);
                var u = (t % 6) / 6; sBoat(g, two ? 260 - u * 120 : 200 + JsMath.sin(t) * 10, 150, two ? -90 : 90, SS, two ? 1 : -1, .8); g.fillStyle = "#b98a55"; g.fillRect(100, 168, 200, 22); } },
            new Lesson { s = "Mentés", t = "Segélyhívás: 112", say = "Ha baj van, hívd a 112-t – ingyenes, és térerő nélkül is próbálkozik. Mondd el nyugodtan: HOL vagy – például Zamárdi, a kikötőtől balra, a bójánál; MI történt; HÁNY ember van bajban. Ne tedd le, amíg a diszpécser nem mondja!",
              d = (g, t) => { g.fillStyle = "#e9f3f7"; g.fillRect(0, 0, 300, 190); var s = 1 + JsMath.sin(t * 5) * .04; g.save(); g.translate(78, 98); g.scale(s, s); g.fillStyle = "#14161b"; uiRR(g, -30, -58, 60, 116, 10); g.fill(); g.fillStyle = "#cfe8ff"; uiRR(g, -24, -46, 48, 84, 4); g.fill(); kT(g, "112", 0, -10, 20, SR, "center", 900); sCirc(g, 0, 26, 9, SGR); g.restore();
                for (int k = 0; k < 3; k++) { var r = 40 + ((t * 30 + k * 18) % 54); g.strokeStyle = $"rgba(214,31,38,{Js.str(1 - (r - 40) / 54)})"; g.lineWidth = 2; g.beginPath(); g.arc(78, 98, r, -.6, .6); g.stroke(); }
                new List<string[]> { new[] { "HOL?", "Zamárdi, kikötő, bója…" }, new[] { "MI TÖRTÉNT?", "felborult, vízbe esett…" }, new[] { "HÁNYAN?", "1 ember, 2 gyerek…" } }.forEach((ab, i) => { string a = ab[0], b = ab[1]; var vis = (t % 9) > i * 2; g.globalAlpha = vis ? 1 : .2; kT(g, a, 150, 50 + i * 44, 13, SR, "left", 900); kT(g, b, 150, 66 + i * 44, 9, SN, "left", 600); g.globalAlpha = 1; }); } },
            /* 3. ELSŐSEGÉLY */
            new Lesson { s = "Elsősegély", t = "Először a biztonság, aztán: szólítsd meg!", say = "Ha kihúztuk a vízből: először nézd meg, biztonságos-e a hely – ne legyen még egy áldozat. Aztán térdelj le mellé, rázd meg finoman a vállát, és szólítsd meg hangosan: „Hall engem?” Ha nem válaszol: kiálts segítségért, és nézd meg, lélegzik-e: hajtsd hátra a fejét, emeld meg az állát, és 10 másodpercig figyeld: emelkedik-e a mellkasa, hallod-e, érzed-e a levegőt.",
              d = (g, t) => { g.fillStyle = "#e9f3f7"; g.fillRect(0, 0, 300, 190); g.fillStyle = "#c9b48a"; g.fillRect(0, 154, 300, 36); sMan(g, LIE, "#2f6db0"); var c = t % 10;
                var sh = c < 4 ? JsMath.sin(t * 14) * 2 : 0; sMan(g, new Dictionary<string, double[]> { ["head"] = new[] { 104.0, 92 }, ["sh"] = new[] { 110.0, 104 }, ["hip"] = new[] { 128.0, 138 }, ["elb"] = new[] { 100.0, 122 }, ["hand"] = new[] { 88 + sh, 138 }, ["knee"] = new[] { 150.0, 150 }, ["foot"] = new[] { 176.0, 152 } }, "#c8102e");
                if (c < 4) sBubble(g, 124, 76, "HALL ENGEM?", SN); else { sBubble(g, 124, 76, "nézd · hallgasd · érezd", SW); var k = JsMath.min(10, JsMath.floor(c - 4) * 2 + 1); kT(g, $"{Js.str(k)} mp", 240, 40, 16, SW, "center", 900); g.strokeStyle = SW; g.lineWidth = 2; g.setLineDash(3, 3); g.beginPath(); g.moveTo(80, 132); g.lineTo(104, 100); g.stroke(); g.setLineDash(); } } },
            new Lesson { s = "Elsősegély", t = "Ha nem lélegzik: 112, és újraélesztés", say = "Ha nem lélegzik normálisan: hívd vagy hívasd a 112-t, és kérj defibrillátort, ha van a közelben. Vízből mentettnél – fulladásnál – az új európai ajánlás, az ERC 2025 szerint mindenki öt befúvással kezd: hajtsd hátra a fejét, fogd be az orrát, és lassan fújj a szájába, amíg a mellkasa megemelkedik. Fulladásnál a légzés áll le először, ezért a befúvás itt különösen fontos. Utána jön a mellkasnyomás.",
              d = (g, t) => { g.fillStyle = "#e9f3f7"; g.fillRect(0, 0, 300, 190); g.fillStyle = "#c9b48a"; g.fillRect(0, 154, 300, 36); double c = t % 10, n = JsMath.min(5, JsMath.floor(c / 1.6) + 1); var inB = (c % 1.6) < 1;
                var L2 = lerpP(LIE, LIE, 0); L2["sh"] = new[] { 86.0, 142 - (inB ? 3 : 0) }; sMan(g, L2, "#2f6db0"); sMan(g, new Dictionary<string, double[]> { ["head"] = new[] { 72.0, 120 }, ["sh"] = new[] { 92.0, 116 }, ["hip"] = new[] { 124.0, 134 }, ["elb"] = new[] { 80.0, 132 }, ["hand"] = new[] { 72.0, 140 }, ["knee"] = new[] { 146.0, 150 }, ["foot"] = new[] { 172.0, 152 } }, "#c8102e");
                if (inB) for (int i = 0; i < 3; i++) sCirc(g, 72 - i * 3, 128 - i * 4 + (c % 1) * -6, 1.6, "rgba(45,111,158,.7)"); kT(g, $"befúvás: {Js.str(n)} / 5", 220, 50, 15, SW, "center", 900); kT(g, "vízből mentettnél előbb 5 befúvás", 220, 72, 9, SN);
                kT(g, "📞 112 · kérj defibrillátort!", 220, 100, 10, SR, "center", 900); } },
            new Lesson { s = "Elsősegély", t = "Mellkasnyomás: 30 nyomás, 2 befúvás", say = "Térdelj mellé, a két tenyered tedd egymásra a mellkasa közepén. Nyújtott karral nyomd le 5–6 centi mélyen, percenként 100–120-szor – olyan ütemben, mint a Stayin' Alive című dal. Harminc nyomás után két befúvás, és így tovább, amíg meg nem jön a mentő, vagy meg nem mozdul. Ne tartsd vissza magad attól, hogy árthatsz: a legtöbbet azzal segítesz, ha elkezded.",
              d = (g, t) => { g.fillStyle = "#e9f3f7"; g.fillRect(0, 0, 300, 190); g.fillStyle = "#c9b48a"; g.fillRect(0, 154, 300, 36); double per = 60.0 / 110, ph = (t % per) / per, push = JsMath.pow(JsMath.sin(ph * JsMath.PI), 2); var cnt = (int)(JsMath.floor(t / per) % 32 + 1);
                var L2 = new Dictionary<string, double[]>(LIE); L2["sh"] = new[] { 86.0, 142 + push * 2 }; sMan(g, L2, "#2f6db0"); var hy = 112 + push * 8; sMan(g, new Dictionary<string, double[]> { ["head"] = new[] { 100.0, hy - 30 }, ["sh"] = new[] { 102.0, hy - 18 }, ["hip"] = new[] { 128.0, 140 }, ["elb"] = new[] { 101.0, hy - 6 }, ["hand"] = new[] { 100.0, hy + 22 }, ["knee"] = new[] { 150.0, 150 }, ["foot"] = new[] { 176.0, 152 } }, "#c8102e");
                kT(g, cnt <= 30 ? Js.str(cnt) : "befúvás", 228, 60, cnt <= 30 ? 34 : 16, cnt <= 30 ? SR : SW, "center", 900); kT(g, "100–120 / perc · 5–6 cm mélyen", 228, 96, 9, SN); kT(g, "30 nyomás : 2 befúvás", 228, 112, 10, SN, "center", 900);
                g.fillStyle = SR; g.globalAlpha = .3 + push * .7; g.beginPath(); g.arc(228, 140, 6 + push * 4, 0, TAU); g.fill(); g.globalAlpha = 1; } },
            new Lesson { s = "Elsősegély", t = "Ha lélegzik: stabil oldalfekvés", say = "Ha lélegzik, de nem ébred fel: fordítsd az oldalára, stabil oldalfekvésbe. A felső lábát hajlítsd be, a kezét tedd az arca alá, a fejét kicsit hajtsd hátra, hogy a víz és a hányás ki tudjon folyni. Takard be, maradj mellette, és figyeld folyamatosan a légzését, amíg a mentők meg nem érkeznek.",
              d = (g, t) => { g.fillStyle = "#e9f3f7"; g.fillRect(0, 0, 300, 190); g.fillStyle = "#c9b48a"; g.fillRect(0, 154, 300, 36); double c = t % 9, k = kEase(kSeg(c, 1, 4)); sMan(g, lerpP(LIE, SIDE, k), "#2f6db0");
                if (c > 4.5) { g.fillStyle = "rgba(200,60,60,.75)"; g.beginPath(); g.moveTo(100, 128); g.quadraticCurveTo(140, 116 + JsMath.sin(t) * 1, 180, 132); g.lineTo(180, 150); g.lineTo(100, 150); g.closePath(); g.fill(); kT(g, "takard be, figyeld a légzését", 200, 40, 11, SGR, "center", 900); }
                sCirc(g, 92, 154, 3 + JsMath.sin(t * 2) * .8, "rgba(45,111,158,.5)"); } },
            new Lesson { s = "Elsősegély", t = "Kihűlés: le a vizes ruhát, jöjjön a takaró", say = "A Balaton vize tavasszal és ősszel nagyon hideg, a kihűlés veszélyes. Vidd szélvédett helyre, vedd le róla a vizes ruhát, és csavard be száraz takaróba vagy mentőfóliába. Ha magánál van, adhatsz neki langyos, édes teát. Ne dörzsöld a bőrét, és ne tedd forró vízbe!",
              d = (g, t) => { g.fillStyle = "#e9f3f7"; g.fillRect(0, 0, 300, 190); double c = t % 10, k = kSeg(c, 2, 5), T = 34 + k * 2.6; sMan(g, new Dictionary<string, double[]> { ["head"] = new[] { 110.0, 60 }, ["sh"] = new[] { 110.0, 76 }, ["hip"] = new[] { 110.0, 118 }, ["elb"] = new[] { 96.0, 98 }, ["hand"] = new[] { 104.0, 112 }, ["knee"] = new[] { 124.0, 134 }, ["foot"] = new[] { 124.0, 170 } }, k < .3 ? "#5a7fa8" : "#2f6db0");
                if (k > 0) { g.fillStyle = "rgba(214,170,60,.85)"; g.beginPath(); g.moveTo(84, 70 + (1 - k) * 120); g.quadraticCurveTo(110, 60 + (1 - k) * 120, 138, 70 + (1 - k) * 120); g.lineTo(140, 172); g.lineTo(82, 172); g.closePath(); g.fill(); }
                if (c < 2) for (int i = 0; i < 6; i++) sCirc(g, 96 + i * 6, 100 + ((t * 30 + i * 13) % 60), 1.6, "#5ab0e0"); g.fillStyle = "#ddd"; uiRR(g, 230, 40, 14, 100, 7); g.fill(); g.fillStyle = T < 35.5 ? SW : SR; g.fillRect(234, 140 - (T - 33) * 18, 6, (T - 33) * 18); sCirc(g, 237, 146, 10, T < 35.5 ? SW : SR);
                kT(g, $"{T.toFixed(1).replace(".", ",")} °C", 237, 30, 11, SN); if (c > 5) { g.fillStyle = "#c98f6b"; uiRR(g, 160, 120, 18, 22, 3); g.fill(); for (int i = 0; i < 3; i++) kL(g, new List<double[]> { new[] { 164 + i * 5, 116 - ((t * 10 + i * 4) % 12) }, new[] { 166 + i * 5, 106 - ((t * 10 + i * 4) % 12) } }, "rgba(150,150,150,.6)", 1.5); kT(g, "langyos tea", 169, 152, 8); } } },
            new Lesson { s = "Elsősegély", t = "Nap, hőség és kisebb sebek", say = "Vitorlázáskor a víz visszaveri a napot, ezért könnyű leégni. Viselj sapkát, napszemüveget, kenj naptejet, és igyál sokat. Ha valaki szédül, fáj a feje, és forró a bőre: vidd árnyékba, hűtsd vizes ruhával, itasd hűvös vízzel. Ha megvágtad magad egy kagylón vagy a szerelvényen: tiszta kötszert szoríts rá, és kösd be.",
              d = (g, t) => { g.fillStyle = "#fdf3d8"; g.fillRect(0, 0, 300, 190); var c = t % 10; sCirc(g, 50, 40, 18 + JsMath.sin(t * 2) * 1.5, "#ffcf3f"); for (int i = 0; i < 10; i++) { var a = i / 10.0 * TAU + t * .3; kL(g, new List<double[]> { new[] { 50 + JsMath.cos(a) * 24, 40 + JsMath.sin(a) * 24 }, new[] { 50 + JsMath.cos(a) * 32, 40 + JsMath.sin(a) * 32 } }, "#ffb300", 3); }
                if (c < 5) { sMan(g, new Dictionary<string, double[]> { ["head"] = new[] { 120.0, 80 }, ["sh"] = new[] { 120.0, 96 }, ["hip"] = new[] { 120.0, 136 }, ["elb"] = new[] { 108.0, 116 }, ["hand"] = new[] { 112.0, 130 }, ["knee"] = new[] { 116.0, 156 }, ["foot"] = new[] { 116.0, 182 } }, "#2f6db0"); g.fillStyle = "#e8d29a"; g.beginPath(); g.ellipse(120, 74, 16, 4, 0, 0, TAU); g.fill(); g.fillRect(112, 64, 16, 10);
                  sCirc(g, 132, 112, 0); g.fillStyle = "#5ab0e0"; uiRR(g, 136, 108, 8, 18, 2); g.fill(); new List<string> { "sapka", "naptej", "víz", "árnyék" }.forEach((s, i) => kT(g, "✔ " + s, 200, 60 + i * 18, 11, SGR, "left", 800)); }
                else { var k = kSeg(c, 5.5, 8); g.fillStyle = "#e8bc96"; uiRR(g, 80, 90, 140, 30, 15); g.fill(); kL(g, new List<double[]> { new[] { 136.0, 100 }, new[] { 158.0, 110 } }, SR, 2.5); g.fillStyle = "#fff"; g.globalAlpha = k; uiRR(g, 124, 88, 46 * k + 2, 34, 4); g.fill(); g.globalAlpha = 1; kT(g, "tiszta kötszer, szorítsd rá", 150, 150, 11, SN, "center", 900); } } },
            new Lesson { s = "Búcsú", t = "Most irány a víz!", say = "Ezek a legfontosabb szabályok. Az elsősegélyt a nagymama tanítja a szomszéd házban, oda is érdemes benézni. Most pedig: mentőmellényt fel, és irány az oktatópálya! Jó szelet!",
              d = (g, t) => { sWater(g, t); sWind(g, 40, 40, 180, t); var u = (t % 8) / 8; sBoat(g, 60 + u * 200, 150 - u * 110, 40, "#fff3c4", -1, 1.2); sBuoy(g, 250, 40, 1, t); kT(g, "JÓ SZELET!", 150, 100, 26, SN, "center", 900); } }
        };

        /* ---- a házikó (cölöpökön, a móló jobb oldalán) ---- */
        public static void schoolBuild(THREE.Object3D env)
        {
            var G = new THREE.Group(); env.add(G); SCH_G = G; const double F = .66; var plank = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#a07a52"; g.fillRect(0, 0, w, h); for (int k = 0; k < 8; k++) { g.fillStyle = k % 2 != 0 ? "#946e48" : "#a9835b"; g.fillRect(0, k * h / 8, w, h / 8 - 3); g.fillStyle = "rgba(40,24,10,.55)"; g.fillRect(0, (k + 1) * h / 8 - 3, w, 3); } }, JsObj.of("repeat", new List<double> { 2, 4 }));
            var deckM = std(new THREE.MatParams { map = plank, roughness = .9 }); var wallM = std(new THREE.MatParams { map = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#e8e2d2"; g.fillRect(0, 0, w, h); for (double x = 0; x < w; x += 32) { g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(x, 0, 3, h); } }, JsObj.of("repeat", new List<double> { 3, 1 })), roughness = .85 });
            var trim = std(new THREE.MatParams { color = "#0b3a5e", roughness = .6 }); var roofM = std(new THREE.MatParams { color = "#7a2e22", roughness = .8 }); var post = std(new THREE.MatParams { color = "#5d4630", roughness = .95 });
            /* terasz-padló a mólótól a házig + cölöpök */
            mesh(new THREE.BoxGeometry(18, .22, 7.4).translate(10.5, .55, 1.2), deckM, G); for (double x = 2; x <= 19.4; x += 2.6) for (double z = -2.2; z <= 4.6; z += 3.3) mesh(new THREE.CylinderGeometry(.12, .14, 2.4, 8).translate(x, -.6, z), post, G);
            /* korlát a terasz szélén */
            new List<double[]> { new[] { 1.6, 4.85, 19.4, 4.85 }, new[] { 19.4, -2.4, 19.4, 4.85 } }.forEach((q) => { double x0 = q[0], z0 = q[1], x1 = q[2], z1 = q[3]; var L = JsMath.hypot(x1 - x0, z1 - z0); var r = mesh(new THREE.BoxGeometry(.06, .06, L), post, G); r.position.set((x0 + x1) / 2, F + .9, (z0 + z1) / 2); r.rotation.y = JsMath.atan2(x1 - x0, z1 - z0);
                for (double k = 0; k <= L; k += 1.2) mesh(new THREE.BoxGeometry(.06, .9, .06).translate(x0 + (x1 - x0) * k / L, F + .45, z0 + (z1 - z0) * k / L), post, G); });
            /* ===== 2026-11-15 02:57 (tulajdonos: „rönkház legyen az oktatóház kívül és belül is; a házon belül legyenek régi vitorlák és más díszítő elemek,
               legyen szépen kidolgozott”): RÖNKHÁZ – vízszintesen egymásra rakott, kérges rönkök sarokkötéssel (a rönkvégek a sarkokon túlnyúlnak, évgyűrűs
               véglappal), rönkökből rakott oromzat, látszó szarufák és gerincgerenda, zsindelyes tető kéménnyel; bent régi vitorlák a falon és a mennyezet
               alatt kifeszítve, jelzőzászló-füzér, kormánykerék, keresztbe tett evezők, halászháló parafa úszókkal, horgony, hordó, feltekert kötél,
               polc hajómodellel és serlegekkel, régi mentőövek, két függő viharlámpa meleg fénnyel. Kívül: tornác lámpással, felborított régi csónak, fahasábok. ===== */
            var B = SCH_BOX; double Hh = 3, th = .3, LR = .15, dz0 = 1.6, dz1 = 2.8, wx0 = 5.3, wx1 = 7.7, wy0 = .9, wy1 = 2.3, ex0 = .3, ex1 = 2.2;   /* ajtó (nyugat), ablak (dél), ablak (kelet) */
            var logT = canvasTex(512, 128, (g, w, h) => { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5a3f26"); gr.addColorStop(.5, "#8a6440"); gr.addColorStop(1, "#4a3220"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
                for (int k = 0; k < 140; k++) { g.strokeStyle = $"rgba({(int)rr(30, 60)},{(int)rr(18, 35)},{(int)rr(8, 18)},{Js.str(rr(.25, .6))})"; g.lineWidth = rr(1, 3); var y = rr(0, h); g.beginPath(); g.moveTo(rr(-20, w), y); g.lineTo(rr(0, w + 20), y + rr(-4, 4)); g.stroke(); }
                for (int k = 0; k < 14; k++) { g.fillStyle = "rgba(40,24,10,.6)"; g.beginPath(); g.ellipse(rr(0, w), rr(10, h - 10), rr(5, 10), rr(3, 6), 0, 0, TAU); g.fill(); g.strokeStyle = "rgba(170,130,90,.4)"; g.lineWidth = 1.5; g.stroke(); }   /* göcsök */
                for (int k = 0; k < 30; k++) { g.fillStyle = $"rgba(190,150,100,{Js.str(rr(.1, .25))})"; g.fillRect(rr(0, w), rr(0, h), rr(20, 80), rr(2, 6)); } }, JsObj.of("repeat", new List<double> { 3, 1 }));
            var endT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = "#c9a06a"; g.fillRect(0, 0, 128, 128); for (int r = 4; r < 64; r += 5) { g.strokeStyle = $"rgba(110,72,36,{Js.str(rr(.3, .6))})"; g.lineWidth = 1.6; g.beginPath(); g.arc(64 + rr(-2, 2), 64 + rr(-2, 2), r, 0, TAU); g.stroke(); }
                g.strokeStyle = "rgba(60,36,16,.7)"; g.lineWidth = 2; g.beginPath(); g.moveTo(64, 64); g.lineTo(120, 40); g.stroke(); g.strokeStyle = "#4a3220"; g.lineWidth = 10; g.beginPath(); g.arc(64, 64, 60, 0, TAU); g.stroke(); });
            var logM = std(new THREE.MatParams { map = logT, roughness = .95 }); var endM = std(new THREE.MatParams { map = endT, roughness = .9 }); var logParts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var endParts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var M0 = new THREE.Matrix4();
            /* egy rönk (vagy darabja) a két végpont között; ax: "x" vagy "z" */
            void addLog(string ax, double c, double a0, double a1, double y, double r, List<int> ends = null)
            {
                var L = a1 - a0; if (L < .08) return; THREE.BufferGeometry g = new THREE.CylinderGeometry(r, r * 1.04, L, 12, 1, true); g.rotateZ(JsMath.PI / 2); if (ax == "z") g.rotateY(JsMath.PI / 2);
                var m = (a0 + a1) / 2; g.translate(ax == "x" ? m : c, y, ax == "x" ? c : m); logParts.push((g, M0));
                (ends ?? new List<int> { 0, 1 }).forEach((e) => { THREE.BufferGeometry cg = new THREE.CircleGeometry(r * .98, 12); var at = e != 0 ? a1 : a0; if (ax == "x") { cg.rotateY(e != 0 ? JsMath.PI / 2 : -JsMath.PI / 2); cg.translate(at, y, c); } else { cg.rotateY(e != 0 ? 0 : JsMath.PI); cg.translate(c, y, at); } endParts.push((cg, M0)); });
            }
            /* fal: a nyílásoknál (ajtó, ablak) a rönk megszakad */
            void wallLogs(string ax, double c, double a0, double a1, int phase, List<double[]> holes)
            {
                var n = (int)JsMath.round(Hh / (2 * LR)); for (int i = 0; i < n; i++)
                {
                    double y = F + LR + i * 2 * LR + (phase != 0 ? LR : 0), r = LR * (1.04 + .05 * JsMath.sin(i * 2.7 + c));   /* a rönkök fedik egymást – a réseken nem látszik át az ég */ if (y > F + Hh + LR * .5) break;
                    var segs = new List<double[]> { new[] { a0 - .32, a1 + .32 } }; (holes ?? new List<double[]>()).forEach((hl) => { double h0 = hl[0], h1 = hl[1], y0 = hl[2], y1 = hl[3]; if (y > F + y0 - LR * .6 && y < F + y1 + LR * .6) segs = segs.flatMap((s) => new List<double[]> { new[] { s[0], JsMath.min(s[1], h0) }, new[] { JsMath.max(s[0], h1), s[1] } }.filter((q) => q[1] - q[0] > .05)); });
                    segs.forEach((s) => addLog(ax, c, s[0], s[1], y, r));
                }
            }
            wallLogs("x", B.z0, B.x0, B.x1, 0, new List<double[]>()); wallLogs("x", B.z1, B.x0, B.x1, 0, new List<double[]> { new[] { wx0, wx1, wy0, wy1 } }); wallLogs("z", B.x0, B.z0, B.z1, 1, new List<double[]> { new[] { dz0, dz1, -1, 2.2 } }); wallLogs("z", B.x1, B.z0, B.z1, 1, new List<double[]> { new[] { ex0, ex1, wy0, wy1 } });
            /* oromzat rönkökből (nyugat és kelet), a tető síkjáig rövidülő rönkök */
            double zc = (B.z0 + B.z1) / 2, rw = (B.z1 - B.z0) / 2 + .55, rH = 1.6;
            new List<double> { B.x0, B.x1 }.forEach((x) => { for (int i = 0; ; i++) { double y = F + Hh + LR + i * 2 * LR, hw = ((B.z1 - B.z0) / 2 + .1) * (1 - (y - F - Hh) / rH); if (hw < .15) break; addLog("z", x, zc - hw, zc + hw, y, LR * .95); } });
            /* gerincgerenda és szarufák (bentről látszanak) */
            addLog("x", zc, B.x0 - .45, B.x1 + .45, F + Hh + rH - .12, .14); for (double x = B.x0 + .5; x < B.x1; x += 1.25) new List<double> { -1, 1 }.forEach((sd) => { THREE.BufferGeometry g = new THREE.BoxGeometry(.12, .16, JsMath.hypot(rw, rH) + .1); g.rotateX(sd * JsMath.atan2(rH, rw)); g.translate(x, F + Hh + rH / 2 - .1, zc + sd * rw / 2); logParts.push((g, M0)); });
            addLog("z", (B.x0 + B.x1) / 2, B.z0 + .1, B.z1 - .1, F + Hh - .05, .1, new List<int>());   /* keresztgerenda */
            { var mg = mergeGeoms(logParts); W.disposables.push(mg); var lm = new THREE.Mesh(mg, logM); lm.material.side = THREE.DoubleSide; G.add(lm); var eg = mergeGeoms(endParts); W.disposables.push(eg); G.add(new THREE.Mesh(eg, endM)); }
            /* ZSINDELYTETŐ (fazsindely-sorok textúrán), túlnyúló ereszekkel, kőkémény */
            var shT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#4a3a2c"; g.fillRect(0, 0, w, h); for (int r = 0; r < 16; r++) for (int c = -1; c < 12; c++) { double x = c * 46 + (r % 2) * 23 + rr(-3, 3), y = r * 32, ww = rr(38, 48); var gr = g.createLinearGradient(0, y, 0, y + 34); gr.addColorStop(0, $"rgb({(int)rr(95, 125)},{(int)rr(72, 92)},{(int)rr(50, 64)})"); gr.addColorStop(1, $"rgb({(int)rr(60, 78)},{(int)rr(46, 58)},{(int)rr(32, 42)})");
                g.fillStyle = gr; g.fillRect(x, y, ww, 34); g.fillStyle = "rgba(20,14,8,.6)"; g.fillRect(x, y + 30, ww, 4); g.fillRect(x + ww - 2, y, 2, 34); if (JsMath.random() < .15) { g.fillStyle = "rgba(90,110,60,.35)"; g.fillRect(x + 4, y + 4, ww * .6, 12); } } }, JsObj.of("repeat", new List<double> { 3, 2 }));
            var shM = std(new THREE.MatParams { map = shT, roughness = .95, side = THREE.DoubleSide }); var rl = B.x1 - B.x0 + 1.2;
            new List<double> { -1, 1 }.forEach((s2) => { var L = JsMath.hypot(rw, rH) + .25; var r = mesh(new THREE.BoxGeometry(rl, .09, L), shM, G); r.position.set((B.x0 + B.x1) / 2, F + Hh + rH / 2 + .1, zc + s2 * (rw / 2 + .05)); r.rotation.x = s2 * JsMath.atan2(rH, rw);
                var inr = mesh(new THREE.BoxGeometry(rl - .3, .03, L - .25), deckM, G); inr.position.copy(r.position); inr.rotation.copy(r.rotation); inr.translateY(-.07);   /* belül deszka-mennyezet a zsindely alatt */
                var fb = mesh(new THREE.BoxGeometry(rl, .16, .05), std(new THREE.MatParams { color = "#3a2a1c", roughness = .9 }), G); fb.position.set((B.x0 + B.x1) / 2, F + Hh - .02, zc + s2 * (rw + .1)); });
            { var stone = std(new THREE.MatParams { map = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#6c6a66"; g.fillRect(0, 0, w, h); for (int r = 0; r < 8; r++) for (int c = 0; c < 5; c++) { { var v = (int)rr(95, 150); g.fillStyle = $"rgb({v + 6},{v},{v - 8})"; } uiRR(g, c * 52 + (r % 2) * 26 - 10 + rr(-3, 3), r * 32 + 2, 48, 28, 8); g.fill(); } }), roughness = .95 });
              mesh(new THREE.BoxGeometry(.55, 1.0, .55).translate(B.x1 - .9, F + Hh + 1.6, zc - 1.1), stone, G); mesh(new THREE.BoxGeometry(.65, .1, .65).translate(B.x1 - .9, F + Hh + 2.12, zc - 1.1), stone, G);   /* a kémény a tető síkja fölött indul – belülről nem látszik */ }
            /* ajtó- és ablakkeretek (vastag gyalult gerenda), nyitott deszkaajtó, üveg */
            var frameM = std(new THREE.MatParams { color = "#6b4a2a", roughness = .8 }); var glass = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#bfe3f5", roughness = .05, metalness = .2, transparent = true, opacity = .22, depthWrite = false }); W.disposables.push(glass);
            void frame(string ax, double c, double a0, double a1, double y0, double y1, bool win)
            {
                double L = a1 - a0, m = (a0 + a1) / 2; void put(double w, double h, double d, double x, double y, double z) { mesh(new THREE.BoxGeometry(w, h, d).translate(x, y, z), frameM, G); } Func<double, double> X = (a) => (ax == "x" ? a : c), Z = (a) => (ax == "x" ? c : a); var dd = th + .06;
                put(ax == "x" ? L + .24 : dd, .14, ax == "x" ? dd : L + .24, X(m), F + y1 + .07, Z(m)); if (win) put(ax == "x" ? L + .24 : dd, .1, ax == "x" ? dd + .1 : L + .24, X(m), F + y0 - .05, Z(m));
                new List<double> { a0 - .06, a1 + .06 }.forEach((a) => put(ax == "x" ? .12 : dd, y1 - y0 + .1, ax == "x" ? dd : .12, X(a), F + (y0 + y1) / 2, Z(a)));
                if (win) { var gl = new THREE.PlaneGeometry(L, y1 - y0); if (ax == "z") gl.rotateY(JsMath.PI / 2); gl.translate(X(m), F + (y0 + y1) / 2, Z(m)); mesh(gl, glass, G);
                    put(ax == "x" ? L : .04, .04, ax == "x" ? .04 : L, X(m), F + (y0 + y1) / 2, Z(m)); put(ax == "x" ? .04 : .04, y1 - y0, .04, X(m), F + (y0 + y1) / 2, Z(m)); }
            }
            frame("x", B.z1, wx0, wx1, wy0, wy1, true); frame("z", B.x1, ex0, ex1, wy0, wy1, true); frame("z", B.x0, dz0, dz1, 0, 2.2, false);
            { var dg = new THREE.Group(); dg.position.set(B.x0 - .16, F, dz0); dg.rotation.y = -1.9; G.add(dg); for (int k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(.05, 2.18, .2).translate(0, 1.09, .1 + k * .2), std(new THREE.MatParams { map = logT, roughness = .9 }), dg);
              new List<double> { .4, 1.8 }.forEach((y) => mesh(new THREE.BoxGeometry(.07, .12, 1.15).translate(-.05, y, .6), frameM, dg)); mesh(new THREE.TorusGeometry(.05, .012, 6, 12).rotateY(JsMath.PI / 2).translate(-.09, 1.1, 1.05), std(new THREE.MatParams { color = "#2a2a2a", metalness = .7, roughness = .4 }), dg); }
            /* FELIRAT a bejárat fölött (a móló felé) és a déli oromzaton – faragott deszkatábla */
            var sg = canvasTex(1024, 300, (g, w, h) => { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7a5532"); gr.addColorStop(1, "#5a3c22"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (int k = 0; k < 60; k++) { g.strokeStyle = "rgba(40,24,10,.35)"; g.lineWidth = rr(1, 3); var y = rr(0, h); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rr(-8, 8), w * .6, y + rr(-8, 8), w, y + rr(-6, 6)); g.stroke(); }
                g.strokeStyle = "#3a2614"; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16); g.textAlign = "center"; g.font = $"900 104px {UIF}"; g.fillStyle = "rgba(20,10,0,.7)"; g.fillText("VITORLÁS OKTATÁS", w / 2 + 4, 146); g.fillStyle = "#ffd98a"; g.fillText("VITORLÁS OKTATÁS", w / 2, 142);
                g.font = $"700 44px {UIF}"; g.fillStyle = "#fff3d6"; g.fillText("Zephyr vitorlásiskola · gyere be!", w / 2, 232); new List<double[]> { new double[] { 60.0, 150 }, new double[] { w - 60, 150 } }.forEach((q) => { g.fillStyle = "#2a2a2a"; g.beginPath(); g.arc(q[0], q[1], 10, 0, TAU); g.fill(); }); });
            var sgn = mesh(new THREE.BoxGeometry(.06, 1.05, 3.6), frameM, G); // BR2-TODO: a JS 6 elemű anyagtömböt adott át ([frameM ×6]) – mind azonos, ezért egy anyag
            sgn.position.set(B.x0 - LR - .06, F + 3.0, zc); { var pl = mesh(new THREE.PlaneGeometry(3.6, 1.05), basic(new THREE.MatParams { map = sg }), G); pl.position.set(B.x0 - LR - .1, F + 3.0, zc); pl.rotation.y = -JsMath.PI / 2; }
            var sg2 = mesh(new THREE.PlaneGeometry(2.6, .76), basic(new THREE.MatParams { map = sg }), G); sg2.position.set((B.x0 + B.x1) / 2, F + Hh + .55, B.z1 + LR + .05);
            /* tornác: viharlámpa a bejárat mellett, mentőöv, felborított régi csónak, fahasábok */
            THREE.Group lantern(double x, double y, double z, double hang = 0)
            {
                var lg = new THREE.Group(); lg.position.set(x, y, z); G.add(lg); var blk = std(new THREE.MatParams { color = "#1c1c1c", roughness = .5, metalness = .6 });
                mesh(new THREE.CylinderGeometry(.09, .11, .04, 10).translate(0, -.15, 0), blk, lg); mesh(new THREE.CylinderGeometry(.075, .085, .2, 10, 1, true), new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#ffd88a", emissive = "#ffb347", emissiveIntensity = 1.4, transparent = true, opacity = .85 }), lg);
                mesh(new THREE.ConeGeometry(.11, .1, 10).translate(0, .15, 0), blk, lg); mesh(new THREE.TorusGeometry(.04, .008, 6, 12).translate(0, .23, 0), blk, lg); JsArray.range(4).forEach((k) => { var a = k * JsMath.PI / 2; mesh(new THREE.CylinderGeometry(.006, .006, .22, 4).translate(JsMath.cos(a) * .09, 0, JsMath.sin(a) * .09), blk, lg); });
                if (hang != 0) rodBetween(new THREE.Vector3(x, y + .24, z), new THREE.Vector3(x, y + hang, z), .006, blk, G, 4); var gl = glowSprite("#ffc070", 1.2); gl.position.set(x, y, z); G.add(gl); return lg;
            }
            lantern(B.x0 - .35, F + 2.3, dz1 + .35); { var br = mesh(new THREE.BoxGeometry(.3, .04, .04).translate(B.x0 - .22, F + 2.58, dz1 + .35), frameM, G); _ = br; }
            { var ring = mesh(new THREE.TorusGeometry(.32, .08, 10, 24), std(new THREE.MatParams { color = "#ff7a1a", roughness = .5 }), G); ring.position.set(B.x0 - LR - .1, F + 1.5, dz1 + .9); ring.rotation.y = JsMath.PI / 2; }
            { var bt = new THREE.Group(); bt.position.set(19.6, landY(19.6, 7.2) + .32, 7.2); bt.rotation.set(JsMath.PI, 1.3, 0); G.add(bt); var hull = new THREE.SphereGeometry(1, 20, 10, 0, TAU, 0, JsMath.PI / 2); hull.scale(.6, .32, 1.6); mesh(hull, std(new THREE.MatParams { color = "#2f5f7a", roughness = .7, side = THREE.DoubleSide }), bt);
              mesh(new THREE.BoxGeometry(1.22, .05, 3.1).translate(0, .01, 0), std(new THREE.MatParams { color = "#c9b48a", roughness = .9 }), bt); }
            { var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); for (int r = 0; r < 4; r++) for (int k = 0; k < 6 - r; k++) { THREE.BufferGeometry g = new THREE.CylinderGeometry(.08, .08, .5, 8); g.rotateX(JsMath.PI / 2); g.translate(16.9, F + .08 + r * .15, -.2 + k * .17 + r * .085); parts.push((g, M0)); } var fg = mergeGeoms(parts); W.disposables.push(fg); mesh(fg, endM, G); }
            /* ----- BELSŐ DÍSZEK ----- */
            /* régi vitorlák: kifakult vászon, foltok, vitorlaszám, öltések, sarokszem – a falakon és a mennyezet alatt */
            THREE.Texture oldSail(string num, string col) => canvasTex(512, 640, (g, w, h) => { g.clearRect(0, 0, w, h);
                g.save(); g.beginPath(); g.moveTo(6, 4); g.quadraticCurveTo(w * .55, h * .45, w - 6, h - 6); g.lineTo(6, h - 6); g.closePath(); g.clip(); g.fillStyle = "#e9dfc6"; g.fillRect(0, 0, w, h); for (double y = 30; y < h; y += 70) { g.strokeStyle = "rgba(120,100,70,.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 40); g.stroke(); }
                for (int k = 0; k < 40; k++) { g.fillStyle = $"rgba({(int)rr(100, 140)},{(int)rr(90, 120)},{(int)rr(60, 80)},{Js.str(rr(.05, .18))})"; g.beginPath(); g.ellipse(rr(0, w), rr(0, h), rr(10, 50), rr(6, 30), rr(0, 3), 0, TAU); g.fill(); }
                g.fillStyle = col; g.font = $"900 64px {UIF}"; g.globalAlpha = .7; g.fillText(num, 30, h * .72); g.globalAlpha = 1; g.fillStyle = "rgba(200,190,160,.9)"; g.fillRect(40, h * .4, 90, 70); g.strokeStyle = "rgba(90,70,40,.6)"; g.setLineDash(5, 4); g.strokeRect(44, h * .4 + 4, 82, 62); g.setLineDash();
                g.strokeStyle = "rgba(110,90,60,.8)"; g.lineWidth = 8; g.beginPath(); g.moveTo(4, 0); g.lineTo(4, h - 4); g.lineTo(w, h - 4); g.stroke(); g.restore(); g.fillStyle = "#9a9a90"; new List<double[]> { new double[] { 14.0, h - 14 }, new double[] { 14.0, 14 }, new double[] { w - 20, h - 14 } }.forEach((q) => { g.beginPath(); g.arc(q[0], q[1], 9, 0, TAU); g.fill(); }); });
            THREE.Object3D sailMesh(THREE.Texture tex, double w, double h, double x, double y, double z, double ry, double wave)
            {
                var g = new THREE.PlaneGeometry(w, h, 10, 12); var pa = g.attributes.position; for (int i = 0; i < pa.count; i++) { double px = pa.getX(i), py = pa.getY(i); pa.setZ(i, JsMath.sin(px * 3 + py * 2) * wave + JsMath.sin(py * 5) * wave * .5); } g.computeVertexNormals();
                var m = mesh(g, std(new THREE.MatParams { map = tex, roughness = .95, side = THREE.DoubleSide, alphaTest = .4 }), G); m.position.set(x, y, z); m.rotation.y = ry; return m;
            }
            sailMesh(oldSail("HUN 1975", "#b02a20"), 1.5, 2.1, B.x1 - LR - .06, F + 1.55, 3.1, -JsMath.PI / 2, .03); sailMesh(oldSail("Z 7", "#1f3a6a"), 1.3, 1.8, B.x0 + LR + .06, F + 1.5, -.55, JsMath.PI / 2, .03);
            { var cs = sailMesh(oldSail("KÉKSZALAG '88", "#1f3a6a"), 4.2, 3.6, (B.x0 + B.x1) / 2 + .3, F + Hh + .25, zc + .4, 0, .0); cs.rotation.set(-JsMath.PI / 2 + .12, 0, .3); var pa = cs.geometry.attributes.position; for (int i = 0; i < pa.count; i++) { double px = pa.getX(i), py = pa.getY(i); pa.setZ(i, -.35 * JsMath.cos(px / 4.2 * JsMath.PI) * JsMath.cos(py / 3.6 * JsMath.PI)); } cs.geometry.computeVertexNormals(); }   /* a mennyezet alatt kifeszített, belógó régi vitorla */
            /* jelzőzászló-füzér keresztben a teremben */
            { var flags = new List<string[]> { new[] { "#ffffff", "#d61f26" }, new[] { "#1f3a6a", "#ffffff" }, new[] { "#f2c21a", "#1f3a6a" }, new[] { "#d61f26", "#f2c21a" }, new[] { "#ffffff", "#1f3a6a" }, new[] { "#2f9e57", "#ffffff" }, new[] { "#f2c21a", "#d61f26" }, new[] { "#1f3a6a", "#f2c21a" } }; var p0 = new THREE.Vector3(B.x0 + .2, F + 2.85, B.z0 + .25); var p1 = new THREE.Vector3(B.x1 - .2, F + 2.85, B.z1 - .3); var rope = std(new THREE.MatParams { color = "#d9c9a0", roughness = .9 });
              var crv = new THREE.QuadraticBezierCurve3(p0, p0.clone().lerp(p1, .5).add(new THREE.Vector3(0, -.45, 0)), p1); { var tg = new THREE.TubeGeometry(crv, 24, .008, 4); W.disposables.push(tg); mesh(tg, rope, G); }
              for (int k = 1; k < 16; k++) { var pp = crv.getPoint(k / 16.0); string a = flags[k % flags.Count][0], b = flags[k % flags.Count][1]; var tx = canvasTex(64, 64, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, 64, 64); g.fillStyle = b; if (k % 3 == 0) g.fillRect(16, 16, 32, 32); else if (k % 3 == 1) { g.beginPath(); g.moveTo(0, 0); g.lineTo(64, 64); g.lineTo(0, 64); g.fill(); } else g.fillRect(0, 22, 64, 20); });
                var fl = mesh(new THREE.PlaneGeometry(.22, .26), std(new THREE.MatParams { map = tx, roughness = .8, side = THREE.DoubleSide }), G); fl.position.copy(pp).add(new THREE.Vector3(0, -.14, 0)); fl.rotation.y = JsMath.atan2(p1.x - p0.x, p1.z - p0.z) + JsMath.PI / 2; fl.rotation.z = rr(-.08, .08); } }
            /* kormánykerék a keleti falon */
            { var wg = new THREE.Group(); wg.position.set(9.0, F + 2.0, B.z0 + LR + .08); wg.rotation.y = 0; G.add(wg); var wood = std(new THREE.MatParams { color = "#7a4d2a", roughness = .55 });
              mesh(new THREE.TorusGeometry(.36, .035, 8, 32), wood, wg); mesh(new THREE.TorusGeometry(.26, .02, 6, 28), wood, wg); mesh(new THREE.CylinderGeometry(.07, .07, .1, 14).rotateX(JsMath.PI / 2), std(new THREE.MatParams { color = "#b8913a", metalness = .8, roughness = .3 }), wg);
              for (int k = 0; k < 8; k++) { var a = k / 8.0 * TAU; var sp = new THREE.CylinderGeometry(.018, .022, .62, 8); sp.translate(0, .31, 0); sp.rotateZ(a); mesh(sp, wood, wg); } }
            /* keresztbe tett evezők a bejárat melletti falon (bent) */
            new List<double> { -1, 1 }.forEach((sd) => { var og = new THREE.Group(); og.position.set(B.x0 + LR + .08, F + 1.8, .85); og.rotation.set(sd * .7, JsMath.PI / 2, 0); G.add(og); var ow = std(new THREE.MatParams { color = "#b98a55", roughness = .7 });
                mesh(new THREE.CylinderGeometry(.025, .025, 2.0, 8), ow, og); var bl = mesh(new THREE.BoxGeometry(.16, .5, .02).translate(0, -1.15, 0), std(new THREE.MatParams { color = sd > 0 ? "#c8102e" : "#1f3a6a", roughness = .6 }), og); _ = bl; });
            /* halászháló parafa úszókkal a sarokban */
            { double cx = B.x1 - LR - .1, z0 = B.z0 + .3; var nm = std(new THREE.MatParams { color = "#7a6a4a", roughness = 1 });   /* halászháló: függőleges szálak a falon lelógva, vízszintes szemsorok */
              for (int i = 0; i <= 8; i++) rodBetween(new THREE.Vector3(cx, F + 2.7, z0 + i * .14), new THREE.Vector3(cx - .1, F + .4 + JsMath.sin(i) * .1, z0 + i * .12 + .2), .004, nm, G, 3);
              for (int j = 0; j < 9; j++) { double y = F + .5 + j * .25, t = (2.7 - .5 - j * .25) / 2.3; rodBetween(new THREE.Vector3(cx - .1 * (1 - t), y, z0 + .2 * (1 - t)), new THREE.Vector3(cx - .1 * (1 - t), y, z0 + 1.12 + .2 * (1 - t) - .16 * t), .004, nm, G, 3); }
              for (int k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(.05, .05, .08, 10).rotateZ(JsMath.PI / 2).translate(cx - .06, F + 2.55 - k * .02, z0 + .1 + k * .28), std(new THREE.MatParams { color = "#c9965a", roughness = .9 }), G); }
            /* horgony, hordó, feltekert kötél a padlón */
            { var iron = std(new THREE.MatParams { color = "#3a3d40", roughness = .6, metalness = .7 }); var ag = new THREE.Group(); ag.position.set(B.x1 - .55, F, B.z1 - .55); ag.rotation.set(0, -.6, -.25); G.add(ag);
              mesh(new THREE.CylinderGeometry(.035, .035, 1.0, 8).translate(0, .55, 0), iron, ag); mesh(new THREE.TorusGeometry(.07, .018, 6, 14).translate(0, 1.1, 0), iron, ag); mesh(new THREE.TorusGeometry(.32, .035, 8, 20, JsMath.PI).rotateZ(JsMath.PI).translate(0, .38, 0), iron, ag); mesh(new THREE.CylinderGeometry(.02, .02, .5, 6).rotateZ(JsMath.PI / 2).translate(0, .9, 0), iron, ag);
              var br = new THREE.LatheGeometry(new List<double[]> { new[] { .0, 0 }, new[] { .24, 0 }, new[] { .29, .2 }, new[] { .31, .4 }, new[] { .29, .6 }, new[] { .24, .8 }, new[] { 0, .8 } }.map((q) => new THREE.Vector2(q[0], q[1])), 18); mesh(br.translate(B.x0 + .55, F, B.z1 - .55), std(new THREE.MatParams { map = logT, roughness = .8 }), G);
              new List<double> { .1, .4, .7 }.forEach((y) => mesh(new THREE.TorusGeometry(y == .4 ? .31 : .27, .012, 6, 24).rotateX(JsMath.PI / 2).translate(B.x0 + .55, F + y, B.z1 - .55), iron, G));
              for (int k = 0; k < 6; k++) mesh(new THREE.TorusGeometry(.26 - k * .01, .025, 6, 22).rotateX(JsMath.PI / 2).translate(B.x0 + 1.25, F + .03 + k * .05, B.z1 - .45), std(new THREE.MatParams { color = "#d9c9a0", roughness = .95 }), G); }
            /* polc hajómodellel és serlegekkel a déli fal belső oldalán (az ablak mellett) */
            { double sx = B.x0 + .95, sz = B.z1 - LR - .18; mesh(new THREE.BoxGeometry(1.2, .04, .28).translate(sx, F + 1.9, sz), frameM, G); new List<double> { -.5, .5 }.forEach((dx) => mesh(new THREE.BoxGeometry(.03, .16, .2).translate(sx + dx, F + 1.82, sz), frameM, G));
              var mh = new THREE.SphereGeometry(1, 14, 8, 0, TAU, JsMath.PI / 2, JsMath.PI / 2); mh.scale(.06, .06, .26); mesh(mh.translate(sx - .2, F + 1.98, sz), std(new THREE.MatParams { color = "#f4f1e8", roughness = .4 }), G); mesh(new THREE.CylinderGeometry(.005, .005, .4, 4).translate(sx - .2, F + 2.17, sz), frameM, G);
              { var sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(.18, 0); sh.lineTo(0, .34); sh.closePath(); var sgm = new THREE.ShapeGeometry(sh); sgm.rotateY(JsMath.PI / 2); sgm.translate(sx - .2, F + 2.0, sz + .01); mesh(sgm, std(new THREE.MatParams { color = "#d61f26", roughness = .8, side = THREE.DoubleSide }), G); }
              var gold = std(new THREE.MatParams { color = "#d4a13a", metalness = .9, roughness = .25 }); new List<double[]> { new[] { .15, .18 }, new[] { .35, .14 } }.forEach((q) => { double dx = q[0], hh = q[1]; mesh(new THREE.LatheGeometry(new List<double[]> { new[] { 0.0, 0 }, new[] { .05, 0 }, new[] { .05, .02 }, new[] { .012, .04 }, new[] { .012, hh * .45 }, new[] { .06, hh * .7 }, new[] { .065, hh }, new[] { 0, hh } }.map((p) => new THREE.Vector2(p[0], p[1])), 16).translate(sx + dx, F + 1.92, sz), gold, G); }); }
            /* régi mentőöv a belső falon, felirattal */
            { var ring = mesh(new THREE.TorusGeometry(.3, .075, 10, 24), std(new THREE.MatParams { color = "#e8e2d2", roughness = .6 }), G); ring.position.set(4.45, F + 1.15, B.z1 - LR - .12); JsArray.range(4).forEach((k) => { var bd = mesh(new THREE.TorusGeometry(.3, .078, 10, 4, .35), std(new THREE.MatParams { color = "#c8102e", roughness = .6 }), G); bd.position.copy(ring.position); bd.rotation.set(0, 0, k * JsMath.PI / 2 - .17); }); }
            /* két függő viharlámpa a gerincgerendáról + meleg fény */
            lantern(5.2, F + 2.35, zc, .95); lantern(8.0, F + 2.35, zc, .95); { var pl = new THREE.PointLight("#ffc27a", 1.4, 9, 1.6); pl.position.set(6.6, F + 2.3, zc); G.add(pl); }
            /* padok rönkből */
            new List<double[]> { new[] { 4.75, .4 }, new[] { 8.6, .45 } }.forEach((q) => { double x = q[0], z = q[1]; /* addLog.length; – a JS-ben hatástalan kifejezés */ var sg3 = new THREE.CylinderGeometry(.13, .13, 1.5, 12); sg3.rotateZ(JsMath.PI / 2); sg3.scale(1, .55, 1); mesh(sg3.translate(x, F + .44, z), std(new THREE.MatParams { map = logT, roughness = .9 }), G); new List<double> { -.55, .55 }.forEach((dx) => mesh(new THREE.CylinderGeometry(.09, .1, .4, 10).translate(x + dx, F + .2, z), endM, G)); });
            /* poszterek: csomók és a viharjelző */
            void poster(List<string> lines, double x, double z, double ry, string col)
            {
                var tx = canvasTex(512, 640, (g, w, h) => { g.fillStyle = "#fbf6e8"; g.fillRect(0, 0, w, h); g.fillStyle = col; g.fillRect(0, 0, w, 120); g.fillStyle = "#fff"; g.font = $"900 52px {UIF}"; g.textAlign = "center"; g.fillText(lines[0], w / 2, 82); g.fillStyle = "#14161b"; g.font = $"700 36px {UIF}"; lines.slice(1).forEach((s, i) => g.fillText(s, w / 2, 200 + i * 70)); });
                var p = mesh(new THREE.PlaneGeometry(.8, 1), basic(new THREE.MatParams { map = tx }), G); p.position.set(x, F + 1.7, z); p.rotation.y = ry;
            }
            poster(new List<string> { "CSOMÓK", "nyolcas", "bak", "kikötő-", "bowline", "szorító" }, 8.7, B.z1 - LR - .04, JsMath.PI, "#0b3a5e"); poster(new List<string> { "112", "HOL?", "MI TÖRTÉNT?", "HÁNYAN?", "ne tedd le!" }, B.x0 + LR + .04, 3.4, JsMath.PI / 2, "#c8102e");
            /* járható felületek: terasz és a ház padlója */
            hbTpSurf(env, 10.5, 1.2, 17.6, 7.0, .67, .3);   /* az egész terasz (az iskola, a köz és az Elsősegély előtere) egy felület */
            SCH.built = true;
        }

        /// A fájl legfelső szintű végrehajtható utasításai (1. darab) – ebben a darabban csak deklarációk vannak.
        static void Load_05o_1() { }

        /// 05o-oktatas.js betöltése (a darabok sorrendjében).
        static void Load_05o() { Load_05o_1(); Load_05o_2(); }

        /// SCH_BOX alakja ({ x0, x1, z0, z1 }).
        public sealed class SchBoxT : JsObj { public double x0, x1, z0, z1; }

        /// sAlong eredménye ({ x, y, a }).
        public sealed class SAlongPt : JsObj { public double x, y, a; }

        /// LESSONS eleme ({ s: szakasz, t: cím, say: szöveg, d: rajzoló (g, t) }).
        public sealed class Lesson : JsObj { public string s, t, say; public Action<Canvas2D, double> d; }
    }
}
