// FILE: Assets/BR2/Game/G_05v_felhok_haza_1.cs
// BALATON REGATTA 2.0 – 05v-felhok-haza.js (1/2), eredeti sorok: 1–283.
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/V. FELHŐK HÁZA – a Viharjelző torony belseje és leckéi (2026. nov. 15. este)
           A tulajdonos kérése (15:2x): „A viharjelző toronyban az előadó egy nő, így legyen 30 éves női hangja … menjen rajta a sárga villogó fény percenként 45.
           A felhők tekintetében az ábrázolás szörnyen primitív és semmitmondó. Magyarázza el a felhőfajtákat, hogy melyik felhő milyen veszélyt jelent, mi történik,
           ha úszás közben belecsap a villám a vízbe. … Itt legyen a falon barométer, meg olyan díszítő elemek, amik látványosak, és összefüggnek az anyaggal …
           hogy lehessen a házakon belül nézelődni.” + a hullámpermet (porzó víz) fulladásveszélye mélykutatással.
           Források: forras/kutatas/vihar-felhok-villam-permet.md (HungaroMet, BVRK, OKF, Vízimentők, RNLI, ISO 12402-8 …).
           FELÉPÍTÉS:
             1. FELHŐFESTŐ (cld*): valósághű felhők vásznon – gomoly, tornyosuló gomoly, zivatarfelhő üllővel, gallérfelhő, görgőfelhő, pehely-, fátyol-,
                bárány-, párna-, lepel-, eső-réteg-, gomolyos réteg-, rétegfelhő, emlőfelhő. Egyszer festjük, utána csak képként rajzoljuk (Questen olcsó).
             2. LECKÉK (LX.vih): a meteorológus nő (Kovács Réka) tananyaga felnőtt hangnemben, mozgó, részletes táblaképekkel.
             3. A HÁZ BELSEJE (cloudHouseBuild): barométer-hőmérő-páramérő réz műszerfal, barográf forgó dobbal, viharüveg, felhőatlasz a falon,
                Beaufort-sáv, balatoni viharjelző térkép villogó pontokkal, villám-plakát, permet-plakát, szélrózsás szőnyeg, a viharjelző lámpa mása,
                felhő-mobil a mennyezeten villámmal, íróasztal rádióval és naplóval; kint szélkerék, szélzsák, hőmérőház és csapadékmérő. */
        /* @@2D-BEGIN */
        public static readonly CldState CLD = new CldState();

        public static Func<double> cldRnd(double seed)
        {
            double prod = JsMath.trunc(seed * 2654435761.0);
            double m0 = (double.IsNaN(prod) || double.IsInfinity(prod)) ? 0 : prod % 4294967296.0;
            if (m0 < 0) m0 += 4294967296.0;
            uint u0 = (uint)m0;
            int a = unchecked((int)(u0 != 0 ? u0 : 1u));
            return () =>
            {
                unchecked
                {
                    a |= 0;
                    a = (a + 0x6D2B79F5) | 0;
                    int t = JsMath.imul(a ^ (int)((uint)a >> 15), 1 | a);
                    t = (t + JsMath.imul(t ^ (int)((uint)t >> 7), 61 | t)) ^ t;
                    return ((uint)(t ^ (int)((uint)t >> 14))) / 4294967296.0;
                }
            };
        }

        /* puffancs: a nap felőli (bal felső) oldala fehér, a pereme halvány szürkéskék – egymásra rajzolva adják a karfiolos gyűrődéseket */
        public static void cPuff(Canvas2D g, double x, double y, double r, string c0, string c1, string c2, double? k = null)
        {
            double q = k == null ? .42 : k.Value;
            var gr = g.createRadialGradient(x - r * q, y - r * q * 1.1, r * .04, x, y, r);
            gr.addColorStop(0, c0); gr.addColorStop(.62, c1); gr.addColorStop(1, c2);
            g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
        }

        public static void cSoft(Canvas2D g, double x, double y, double rx, double ry, string rgb, double a)
        {
            g.save(); g.translate(x, y); g.scale(1, ry / rx);
            var gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
            gr.addColorStop(0, $"rgba({rgb},{Js.str(a)})"); gr.addColorStop(.55, $"rgba({rgb},{Js.str(a * .55)})"); gr.addColorStop(1, $"rgba({rgb},0)");
            g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore();
        }

        /* rátét (csak a felhőre): függőleges és vízszintes árnyalás */
        public static void cShadeV(Canvas2D g, double w, double y0, double y1, string col)
        {
            g.save(); g.globalCompositeOperation = "source-atop";
            var gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, col);
            g.fillStyle = gr; g.fillRect(0, y0, w, y1 - y0); g.fillStyle = col; g.fillRect(0, y1, w, 600); g.restore();
        }

        public static void cShadeH(Canvas2D g, double x0, double x1, double h, string col)
        {
            g.save(); g.globalCompositeOperation = "source-atop";
            var gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, col);
            g.fillStyle = gr; g.fillRect(x0, 0, x1 - x0, h); g.fillStyle = col; g.fillRect(x1, 0, 600, h); g.restore();
        }

        public static void cCut(Canvas2D g, double w, double y)
        {
            g.save(); g.globalCompositeOperation = "destination-out";
            var gc = g.createLinearGradient(0, y - .8, 0, y + 1.2); gc.addColorStop(0, "rgba(0,0,0,0)"); gc.addColorStop(1, "rgba(0,0,0,1)");
            g.fillStyle = gc; g.fillRect(0, y - .8, w, 600); g.restore();
        }

        /* tornyok (turretek) mentén elhelyezett puffancsok: a középső torony a legmagasabb – így lesz a gomoly szabálytalan, karfiolos sziluettű */
        public static List<double[]> cTurrets(Func<double> rnd, double cx, double @base, double hw, double top, double nT, double rB)
        {
            var P = new List<double[]>();
            for (int i = 0; i < 16; i++) { double u = rnd() * 2 - 1; P.push(new[] { cx + u * hw * .95, @base - rB * (.45 + rnd() * .25), rB * (.62 + rnd() * .4) * (1 - JsMath.abs(u) * .35) }); }
            for (int k = 0; k < nT; k++)
            {
                double f = nT > 1 ? k / (nT - 1) - .5 : 0, tx = cx + f * hw * 1.25 + (rnd() - .5) * hw * .18, th = top + (@base - top) * (JsMath.abs(f) * 1.15 + rnd() * .12);
                double y = @base - rB * .55, r = rB * (.85 + rnd() * .3);
                int it = 0;
                while (y - r * .5 > th && it++ < 40) { P.push(new[] { tx + (rnd() - .5) * r * .55, y, r }); P.push(new[] { tx + (rnd() - .5) * r * 1.1, y + r * .1, r * (.55 + rnd() * .25) }); y -= JsMath.max(r * (.5 + rnd() * .18), (@base - th) / 12); r = JsMath.max(r * .92, rB * .4); }
                for (int j = 0; j < 5; j++) P.push(new[] { tx + (rnd() - .5) * r * 1.3, th + r * (.25 + rnd() * .45), r * (.42 + rnd() * .3) });
            }
            return P;
        }

        /* a zivatarfelhő tornya: széles oszlop, a tornyok szinte mind az üllőig érnek */
        public static List<double[]> cTbTower(Func<double> rnd, double cx, double @base, double hw, double top, double rB)
        {
            var P = cTurrets(rnd, cx, @base, hw, top, 1, rB * 1.15);
            for (int k = 0; k < 5; k++)
            {
                double f = k / 4.0 - .5, tx = cx + f * hw * 1.2; double y = @base - rB * .5, r = rB * (.9 + rnd() * .3), th = top + (@base - top) * (JsMath.abs(f) * .45 + rnd() * .1); int it = 0;
                while (y - r * .4 > th && it++ < 40) { P.push(new[] { tx + (rnd() - .5) * r * .7, y, r }); y -= JsMath.max(r * (.48 + rnd() * .15), (@base - th) / 14); r = JsMath.max(r * .95, rB * .55); }
                for (int j = 0; j < 4; j++) P.push(new[] { tx + (rnd() - .5) * r * 1.2, th + r * (.3 + rnd() * .4), r * (.45 + rnd() * .3) });
            }
            return P;
        }

        /* gomolyos test megfestése RÉSZECSKÉKKEL: minden puffancsot sok apró, puha folt tölt ki; a folt fényessége attól függ, hogy a puffancs
           melyik oldalán ül (a nap a bal felső irányból süt) és milyen mélyen van a felhőben. Alulról felfelé festünk, így a felső gomolyok
           árnyékos alja ráesik az alsók napos tetejére – ettől lesz „karfiolos”, és nem látszanak körök. */
        public static void cBody(Canvas2D g, Func<double> rnd, List<double[]> P, CldBodyOpt o)
        {
            o = o ?? new CldBodyOpt();
            double[] L = { -.56, -.83 }, HI = o.hi ?? new double[] { 255, 255, 255 }, LO = o.lo ?? new double[] { 150, 162, 184 };
            double? top = o.top; double @base = o.@base ?? 0; double k = or_(o.k ?? 0, 1.0);
            P.sort((a, b) => b[1] - a[1]);
            g.save();
            P.forEach(p =>
            {
                double x = p[0], y = p[1], r = p[2];
                double v = top != null ? clamp((y - top.Value) / JsMath.max(1, @base - top.Value), 0, 1) : .5;
                var cc = LO.map((c, i) => JsMath.round(c + (HI[i] - c) * (.62 - v * .25)));
                g.fillStyle = $"rgb({cc.join()})"; g.beginPath(); g.arc(x, y, r * .8, 0, TAU); g.fill();
            });
            g.restore();
            P.forEach(p =>
            {
                double x = p[0], y = p[1], r = p[2];
                double n = JsMath.max(6, JsMath.min(70, (double)(int)(r * r * .55 * k)));
                for (int i = 0; i < n; i++)
                {
                    double px, py, d;
                    do { px = (rnd() * 2 - 1); py = (rnd() * 2 - 1); d = JsMath.hypot(px, py); } while (d > 1);
                    double nd = d > .01 ? (px * L[0] + py * L[1]) / d : 0, lum0 = .66 + .34 * nd * JsMath.pow(d, .8), X = x + px * r * .92, Y = y + py * r * .92, v = top != null ? clamp((Y - top.Value) / JsMath.max(1, @base - top.Value), 0, 1) : .5;
                    double lum = clamp(lum0 * (1 - .42 * JsMath.pow(v, 1.6)) + (rnd() - .5) * .06, 0, 1);
                    var cc = LO.map((c, j) => JsMath.round(c + (HI[j] - c) * lum));
                    double pr = r * (.16 + rnd() * .2);
                    var gr = g.createRadialGradient(X, Y, 0, X, Y, pr); gr.addColorStop(0, $"rgba({cc.join()},.92)"); gr.addColorStop(.6, $"rgba({cc.join()},.55)"); gr.addColorStop(1, $"rgba({cc.join()},0)");
                    g.fillStyle = gr; g.beginPath(); g.arc(X, Y, pr, 0, TAU); g.fill();
                }
            });
        }

        public static HtmlElement cldPaint(string kind, double w, double h, double seed)
        {
            string key = kind + "|" + Js.str(w) + "|" + Js.str(h) + "|" + Js.str(seed); if (CLD.cache.has(key)) return CLD.cache.get(key);
            int W0 = (int)JsMath.max(2, JsMath.round(w * CLD.PX)), H0 = (int)JsMath.max(2, JsMath.round(h * CLD.PX)); var cv = document.createElement("canvas"); cv.width = W0; cv.height = H0; var g = cv.getContext("2d"); g.scale(CLD.PX, CLD.PX); var rnd = cldRnd(or_(seed, 7.0));
            try { (CLD_P.get(kind) ?? CLD_P["cu"])(g, w, h, rnd); } catch (Exception e) { console.warn("felhő", kind, e); }
            /* lágyítás: elmosott példány + rá az éles félig áttetszően → puha, de formás szél (ahol a böngésző nem tud szűrőt, ott éles marad) */
            var sf = CLD_SOFT.get(kind) ?? new double[] { 1.2, .6 }; var @out = document.createElement("canvas"); @out.width = W0; @out.height = H0; var o = @out.getContext("2d");
            try { o.filter = $"blur({Js.str(sf[0])}px)"; } catch (Exception) { }
            o.drawImage(cv, 0, 0);
            try { o.filter = "none"; } catch (Exception) { }
            if (sf[1] > 0) { o.globalAlpha = sf[1]; o.drawImage(cv, 0, 0); o.globalAlpha = 1; }
            CLD.cache.set(key, @out); return @out;
        }

        public static readonly Dictionary<string, double[]> CLD_SOFT = new Dictionary<string, double[]> { ["cu"] = new[] { 1.1, .62 }, ["cuc"] = new[] { 1.1, .62 }, ["cb"] = new[] { 1.3, .55 }, ["shelf"] = new[] { 1.4, .5 }, ["roll"] = new[] { 1.6, .45 }, ["ci"] = new[] { 1.2, .55 }, ["cs"] = new double[] { 3, .3 }, ["cc"] = new double[] { 1, .5 }, ["ac"] = new[] { 1.4, .5 }, ["acc"] = new[] { 1.2, .55 }, ["as"] = new double[] { 3, .4 }, ["ns"] = new double[] { 2, .45 }, ["sc"] = new[] { 1.8, .45 }, ["st"] = new double[] { 3, .3 }, ["mam"] = new[] { 1.8, .5 } };
        public static readonly List<string> CLD_W = new List<string> { "#ffffff", "#f3f5f9", "#cbd3df", "#dde3ec" };
        public static readonly Dictionary<string, Action<Canvas2D, double, double, Func<double>>> CLD_P = new Dictionary<string, Action<Canvas2D, double, double, Func<double>>>
        {
            /* szépidő-gomoly (Cumulus humilis): lapos aljú, szélesebb, mint magas */
            ["cu"] = (g, w, h, rnd) => { double @base = h * .88; cBody(g, rnd, cTurrets(rnd, w / 2, @base, w * .4, h * .2, 4, w * .11), new CldBodyOpt { top = h * .15, @base = @base }); cShadeV(g, w, h * .62, @base, "rgba(110,122,144,.45)"); cCut(g, w, @base); },
            /* tornyosuló gomoly (Cumulus congestus): magasabb, mint széles, karfiolos tornyokkal */
            ["cuc"] = (g, w, h, rnd) => { double @base = h * .93; cBody(g, rnd, cTurrets(rnd, w / 2, @base, w * .4, h * .08, 5, w * .135), new CldBodyOpt { top = h * .05, @base = @base }); cShadeV(g, w, h * .7, @base, "rgba(92,104,128,.5)"); cCut(g, w, @base); },
            /* zivatarfelhő (Cumulonimbus): üllő + torony + túllövő csúcs + sötét alap + esőfüggöny */
            ["cb"] = (g, w, h, rnd) =>
            {
                double @base = h * .62, ay = h * .055, ab = h * .25;
                /* az üllő: a torony tetejéből kiszélesedő, lapos tetejű, a szél irányában hosszan elnyúló ék (az alja árnyékos) */
                g.beginPath(); g.moveTo(w * .24, ab + h * .02); g.bezierCurveTo(w * .14, ab - h * .06, w * .2, ay + h * .02, w * .34, ay); g.bezierCurveTo(w * .58, ay - h * .025, w * .86, ay - h * .005, w * .995, ay + h * .035);
                g.bezierCurveTo(w * .93, ay + h * .085, w * .78, ab - h * .1, w * .62, ab - h * .05); g.bezierCurveTo(w * .56, ab - h * .02, w * .5, ab + h * .01, w * .46, ab + h * .03); g.closePath();
                var ag = g.createLinearGradient(0, ay, 0, ab + h * .03); ag.addColorStop(0, "#fffdf6"); ag.addColorStop(.4, "#eef0f3"); ag.addColorStop(.75, "#c4cbd6"); ag.addColorStop(1, "#8f9aab"); g.fillStyle = ag; g.fill();
                g.save(); g.clip(); for (int i = 0; i < 70; i++) { double x = w * (.2 + rnd() * .8), y = ay + h * (rnd() * .16); cSoft(g, x, y, 5 + rnd() * 12, 1.2 + rnd() * 2.4, rnd() < .6 ? "255,255,255" : "150,160,176", .28); } g.restore();
                g.save(); g.strokeStyle = "rgba(245,246,248,.4)"; g.lineCap = "round"; for (int i = 0; i < 34; i++) { double x = w * (.84 + rnd() * .14), y = ay + h * (.01 + rnd() * .07); g.lineWidth = .3 + rnd() * .7; g.beginPath(); g.moveTo(x - 6, y); g.quadraticCurveTo(x, y - 1, x + 6 + rnd() * 8, y + rnd() * 1.5); g.stroke(); } g.restore();
                /* torony (a teteje belenő az üllő aljába) */
                cBody(g, rnd, cTbTower(rnd, w * .4, @base, w * .27, ab - h * .06, w * .075), new CldBodyOpt { top = ay, @base = @base, k = .8 });
                cBody(g, rnd, cTurrets(rnd, w * .41, ay + h * .07, w * .07, ay - h * .045, 2, w * .04), new CldBodyOpt { top = ay - h * .05, @base = ay + h * .09 });   /* túllövő csúcs az üllő fölött */
                cShadeV(g, w, h * .34, @base, "rgba(36,44,60,.92)"); cShadeH(g, w * .32, w * .72, @base, "rgba(56,66,86,.32)"); cCut(g, w, @base + h * .01);
                /* esőfüggöny: puha, ferde sáv a felhőalap alatt */
                g.save(); g.beginPath(); g.moveTo(w * .26, @base); g.lineTo(w * .6, @base); g.lineTo(w * .55, h); g.lineTo(w * .19, h); g.closePath(); var rg = g.createLinearGradient(0, @base, 0, h); rg.addColorStop(0, "rgba(64,74,92,.6)"); rg.addColorStop(1, "rgba(64,74,92,0)"); g.fillStyle = rg; g.fill();
                for (int i = 0; i < 9; i++) { double x = w * (.27 + rnd() * .3); g.save(); g.beginPath(); g.moveTo(x - 3, @base); g.lineTo(x + 3, @base); g.lineTo(x - w * .05 + 4, h); g.lineTo(x - w * .05 - 4, h); g.closePath(); var cg = g.createLinearGradient(0, @base, 0, h); cg.addColorStop(0, "rgba(56,64,80,.35)"); cg.addColorStop(1, "rgba(56,64,80,0)"); g.fillStyle = cg; g.fill(); g.restore(); }
                g.strokeStyle = "rgba(110,120,138,.16)"; for (int i = 0; i < 24; i++) { double x = w * (.27 + rnd() * .32); g.lineWidth = .3 + rnd() * .5; g.beginPath(); g.moveTo(x, @base + 1); g.lineTo(x - w * .05, h - rnd() * h * .1); g.stroke(); }
                g.restore();
            },
            /* gallérfelhő (arcus / shelf cloud): ív alakú, sötét, lépcsőzetes felhőpad – alatta világos rés, itt csap le a szél */
            ["shelf"] = (g, w, h, rnd) =>
            {
                Func<double, double> edge = (ex) => h * (.5 + .09 * JsMath.sin(ex / w * JsMath.PI) - .05 * (ex / w));
                var back = g.createLinearGradient(0, 0, 0, h * .6); back.addColorStop(0, "#272d37"); back.addColorStop(.7, "#3f4652"); back.addColorStop(1, "#5b6370"); g.fillStyle = back; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); for (double x = w; x >= 0; x -= 3) g.lineTo(x, edge(x)); g.closePath(); g.fill();
                for (int i = 0; i < 40; i++) cSoft(g, rnd() * w, h * (.1 + rnd() * .3), 14 + rnd() * 24, 3 + rnd() * 4, rnd() < .5 ? "80,88,100" : "30,34,42", .35);
                /* a lépcsők (lamináris sávok) a homlokél alatt */
                for (int k = 0; k < 3; k++)
                {
                    double off = h * (.06 + k * .075), th = h * (.035 - k * .006); g.beginPath();
                    for (double x = 0; x <= w; x += 3) { double y = edge(x) + off + JsMath.sin(x * .04 + k * 2) * h * .012; if (x != 0) g.lineTo(x, y - th); else g.moveTo(x, y - th); }
                    for (double x = w; x >= 0; x -= 3) { double y = edge(x) + off + JsMath.sin(x * .04 + k * 2) * h * .012; g.lineTo(x, y + th); }
                    g.closePath();
                    var tg = g.createLinearGradient(0, edge(w / 2) + off - th, 0, edge(w / 2) + off + th); tg.addColorStop(0, "#b2bac5"); tg.addColorStop(.5, "#7a8390"); tg.addColorStop(1, "#4a515d"); g.fillStyle = tg; g.fill();
                }
                /* világos homlokél és szakadozott foszlányok alul */
                g.strokeStyle = "rgba(200,206,214,.55)"; g.lineWidth = .8; g.beginPath(); for (double x = 0; x <= w; x += 3) { double y = edge(x) - .4; if (x != 0) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
                for (int i = 0; i < 16; i++) { double x = rnd() * w; cSoft(g, x, edge(x) + h * (.28 + rnd() * .1), 6 + rnd() * 10, 1.4 + rnd() * 1.8, "74,80,92", .38); }
            },
            /* görgőfelhő: vízszintes henger, felül világosabb */
            ["roll"] = (g, w, h, rnd) =>
            {
                Func<double, double> cy = (ex) => h * .5 + JsMath.sin(ex * .03) * h * .06; g.beginPath();
                for (double x = 2; x <= w - 2; x += 2) { double r = h * (.34 + .05 * JsMath.sin(x * .07)); if (x > 2) g.lineTo(x, cy(x) - r); else g.moveTo(x, cy(x) - r); }
                for (double x = w - 2; x >= 2; x -= 2) { double r = h * (.34 + .05 * JsMath.sin(x * .07)); g.lineTo(x, cy(x) + r); }
                g.closePath();
                var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#d3d8e0"); gr.addColorStop(.45, "#8f98a5"); gr.addColorStop(1, "#4a515e"); g.fillStyle = gr; g.fill(); g.save(); g.globalCompositeOperation = "source-atop"; for (int i = 0; i < 30; i++) cSoft(g, rnd() * w, h * (.2 + rnd() * .6), 8 + rnd() * 14, 1.5 + rnd() * 2.5, rnd() < .5 ? "230,234,240" : "50,56,66", .25); g.restore();
            },
            /* pehelyfelhő (Cirrus): vékony, kampós szálak („lófarok”) */
            ["ci"] = (g, w, h, rnd) =>
            {
                g.lineCap = "round";
                for (int i = 0; i < 14; i++)
                {
                    double x0 = rnd() * w * .75, y0 = h * (.2 + rnd() * .65), L = w * (.18 + rnd() * .3), hk = h * (.1 + rnd() * .16);
                    for (int k = 0; k < 9; k++) { g.strokeStyle = $"rgba(255,255,255,{Js.str(.06 + rnd() * .16)})"; g.lineWidth = .3 + rnd() * 1.4; double dy = (rnd() - .5) * 3.2, e = rnd() * .2; g.beginPath(); g.moveTo(x0 + e * L, y0 + dy); g.bezierCurveTo(x0 + L * .4, y0 + dy - 1.2, x0 + L * .78, y0 + dy + 1, x0 + L * (.95 + e * .2), y0 + dy - hk * (.7 + rnd() * .4)); g.stroke(); }
                }
            },
            /* fátyolfelhő (Cirrostratus): tejszerű fátyol, halvány csíkokkal */
            ["cs"] = (g, w, h, rnd) =>
            {
                var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,255,255,.02)"); gr.addColorStop(.5, "rgba(250,252,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,.06)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
                for (int i = 0; i < 26; i++) cSoft(g, rnd() * w, h * (.25 + rnd() * .5), 20 + rnd() * 30, 2 + rnd() * 3, "255,255,255", .18);
            },
            /* bárányfelhő (Cirrocumulus): apró, puha fodrok hullámzó sorokban */
            ["cc"] = (g, w, h, rnd) =>
            {
                for (int r = 0; r < 8; r++) for (int c = 0; c < 30; c++) { if (rnd() < .2) continue; double x = c * w / 29 + (r % 2) * w / 58 + (rnd() - .5) * 2, y = h * .14 + r * h * .1 + JsMath.sin(c * .45 + r * .8) * 2.2; cSoft(g, x + .4, y + .5, 2 + rnd() * 1, 1.1 + rnd() * .5, "170,182,200", .45); cSoft(g, x, y, 1.8 + rnd() * 1.1, 1.1 + rnd() * .6, "255,255,255", .95); }
            },
            /* párnafelhő (Altocumulus): közepes, puha, árnyékos aljú „párnák” hullámzó sorokban */
            ["ac"] = (g, w, h, rnd) =>
            {
                for (int r = 0; r < 4; r++) for (int c = 0; c < 9; c++)
                    {
                        if (rnd() < .12) continue; double x = c * w / 8.3 + (r % 2) * w / 16.6 + (rnd() - .5) * 4, y = h * .2 + r * h * .2 + JsMath.sin(c * .7 + r) * 2.5, rr2 = 4 + rnd() * 3.5;
                        for (int k = 0; k < 4; k++) { double ox = (rnd() - .5) * rr2 * 1.6, oy = (rnd() - .5) * rr2 * .5; cSoft(g, x + ox + rr2 * .25, y + oy + rr2 * .35, rr2 * 1.05, rr2 * .62, "120,132,152", .55); cSoft(g, x + ox, y + oy, rr2, rr2 * .6, "255,255,255", .95); }
                    }
            },
            /* tornyocskás párnafelhő (Altocumulus castellanus): közös, lapos alapról kis tornyok – reggel a délutáni zivatar előjele */
            ["acc"] = (g, w, h, rnd) =>
            {
                double @base = h * .82; for (int c = 0; c < 7; c++) { double x = w * (.08 + c * .14) + (rnd() - .5) * 3, tw = 4.2 + rnd() * 2.2, th = h * (.3 + rnd() * .3); cBody(g, rnd, cTurrets(rnd, x, @base, tw * 2.2, @base - th, 2, tw * 1.15), new CldBodyOpt { top = @base - th, @base = @base }); }
                cShadeV(g, w, @base - h * .3, @base, "rgba(112,124,146,.6)"); cCut(g, w, @base);
            },
            /* lepelfelhő (Altostratus): szürke, egyenletes lepel – a nap csak elmosódott foltként látszik */
            ["as"] = (g, w, h, rnd) => { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(150,160,174,.15)"); gr.addColorStop(.35, "rgba(150,160,174,.85)"); gr.addColorStop(1, "rgba(118,128,144,.92)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (int i = 0; i < 60; i++) cSoft(g, rnd() * w, h * (.3 + rnd() * .7), 10 + rnd() * 18, 2 + rnd() * 4, "175,183,195", .35); },
            /* esőrétegfelhő (Nimbostratus): vastag, sötét, rongyos aljú réteg */
            ["ns"] = (g, w, h, rnd) =>
            {
                var gr = g.createLinearGradient(0, 0, 0, h * .75); gr.addColorStop(0, "#5c6471"); gr.addColorStop(1, "#3c424d"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); for (double x = w; x >= 0; x -= 4) g.lineTo(x, h * (.62 + JsMath.sin(x * .08) * .04 + rnd() * .04)); g.closePath(); g.fill();
                for (int i = 0; i < 40; i++) cSoft(g, rnd() * w, h * (.15 + rnd() * .45), 10 + rnd() * 18, 2 + rnd() * 4, rnd() < .5 ? "100,108,120" : "40,44,52", .3); for (int i = 0; i < 46; i++) cSoft(g, rnd() * w, h * (.64 + rnd() * .14), 4 + rnd() * 9, 1.5 + rnd() * 2.4, "64,70,82", .7);
            },
            /* gomolyos rétegfelhő (Stratocumulus): nagy, lapos, szürkés gomolyok sávban, közöttük kék rések */
            ["sc"] = (g, w, h, rnd) => { for (int i = 0; i < 22; i++) { double x = rnd() * w, y = h * (.35 + rnd() * .35), rx = 10 + rnd() * 12; for (int k = 0; k < 4; k++) { double ox = (rnd() - .5) * rx, oy = (rnd() - .5) * rx * .25; cSoft(g, x + ox + 2, y + oy + 2.5, rx * .8, rx * .34, "112,122,140", .7); cSoft(g, x + ox, y + oy, rx * .75, rx * .3, "246,248,251", .9); } } },
            /* rétegfelhő (Stratus) / köd: egyenletes, alacsony, szürke sáv */
            ["st"] = (g, w, h, rnd) => { for (int i = 0; i < 60; i++) cSoft(g, rnd() * w, h * (.3 + rnd() * .5), 18 + rnd() * 30, 4 + rnd() * 8, "196,202,210", .35); },
            /* emlőfelhő (mammatus): az üllő alján lelógó, alulról megvilágított zsákok */
            ["mam"] = (g, w, h, rnd) =>
            {
                double top = h * .32; var gr = g.createLinearGradient(0, 0, 0, top + 4); gr.addColorStop(0, "#3c404c"); gr.addColorStop(1, "#5a5662"); g.fillStyle = gr; g.fillRect(0, 0, w, top + 3);
                var Pp = new List<double[]>(); for (int r = 0; r < 3; r++) for (int c = 0; c < 16; c++) { if (rnd() < .18) continue; Pp.push(new[] { c * w / 15 + (r % 2) * w / 30 + (rnd() - .5) * 5, top + r * h * .09, 4.2 + rnd() * 3.4 }); }
                Pp.sort((a2, b2) => a2[1] - b2[1]).forEach(e => { double x = e[0], y = e[1], rr2 = e[2]; cSoft(g, x, y - rr2 * .2, rr2 * 1.25, rr2 * 1.15, "88,84,96", .95); var q = g.createRadialGradient(x - rr2 * .25, y + rr2 * .7, .2, x, y + rr2 * .25, rr2 * 1.1); q.addColorStop(0, "rgba(232,190,156,.85)"); q.addColorStop(.5, "rgba(150,128,134,.55)"); q.addColorStop(1, "rgba(110,104,116,0)"); g.fillStyle = q; g.beginPath(); g.ellipse(x, y + rr2 * .15, rr2 * 1.05, rr2 * 1.05, 0, 0, TAU); g.fill(); });
            }
        };

        /* -------- jelenet-elemek a táblára (300 × 190-es egységekben) -------- */
        public static readonly VhState VH = new VhState();

        /* statikus háttér gyorsítótárban: ég + felhők + víz + part – minden képkockán csak egy kép rajzolódik */
        public static HtmlElement vhBg(string key, Action<Canvas2D> paint)
        {
            var c = VH.bg.get(key);
            if (c == null) { c = document.createElement("canvas"); c.width = 1020; c.height = 646; var g = c.getContext("2d"); g.scale(3.4, 3.4); try { paint(g); } catch (Exception e) { console.warn("háttér", key, e); } VH.bg.set(key, c); }
            return c;
        }

        public static void vhSky(Canvas2D g, string c0, string c1, double y1 = 0) { var gr = g.createLinearGradient(0, 0, 0, or_(y1, 190.0)); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fillRect(0, 0, 300, or_(y1, 190.0)); }

        public static void vhSun(Canvas2D g, double x, double y, double r, double? a = null)
        {
            g.save(); g.globalAlpha = a == null ? 1 : a.Value; var gr = g.createRadialGradient(x, y, 0, x, y, r * 4); gr.addColorStop(0, "rgba(255,248,214,1)"); gr.addColorStop(.18, "rgba(255,236,170,.85)"); gr.addColorStop(1, "rgba(255,236,170,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 4, 0, TAU); g.fill(); g.fillStyle = "#fffbea"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore();
        }

        /* a Balaton vize: a horizonton világosabb, közelebb mélyebb; zivatarnál zöldes (HungaroMet: „a tó zöldes színű lesz, fodrozódik”) */
        public static void vhLake(Canvas2D g, double y0, string mood)
        {
            string[] C = mood == "storm" ? new[] { "#5d7f72", "#2f4a46" } : mood == "green" ? new[] { "#7fa58f", "#3d6a5e" } : mood == "calm" ? new[] { "#a9cde0", "#5f9ec0" } : new[] { "#8fbfd8", "#3f7fa8" };
            var gr = g.createLinearGradient(0, y0, 0, 190); gr.addColorStop(0, C[0]); gr.addColorStop(1, C[1]); g.fillStyle = gr; g.fillRect(0, y0, 300, 190 - y0);
            g.strokeStyle = mood == "calm" ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.12)"; g.lineWidth = .5;
            for (int r = 0; r < 14; r++) { double y = y0 + 2 + r * r * .45 + r * 1.2; if (y > 190) break; g.beginPath(); for (double x = 0; x <= 300; x += 6) { double yy = y + JsMath.sin(x * .09 + r * 1.7) * (.3 + r * .08); if (x != 0) g.lineTo(x, yy); else g.moveTo(x, yy); } g.stroke(); }
        }

        /* a túlpart sziluettje: Tihanyi-félsziget az apátság két tornyával, mögötte a Balaton-felvidék */
        public static void vhShore(Canvas2D g, double y0, bool dark)
        {
            g.fillStyle = dark ? "#33453f" : "#6f8f86"; g.beginPath(); g.moveTo(0, y0); for (double x = 0; x <= 300; x += 5) g.lineTo(x, y0 - 5 - 4 * JsMath.sin(x * .021) - 2.5 * JsMath.sin(x * .07 + 1)); g.lineTo(300, y0); g.closePath(); g.fill();
            g.fillStyle = dark ? "#283833" : "#5b7a70"; g.beginPath(); g.moveTo(150, y0); g.quadraticCurveTo(170, y0 - 13, 196, y0 - 12); g.quadraticCurveTo(215, y0 - 10, 232, y0); g.closePath(); g.fill();
            g.fillStyle = dark ? "#c9c2a6" : "#efe7cf"; g.fillRect(186, y0 - 19, 2.2, 8); g.fillRect(190.5, y0 - 19, 2.2, 8); g.fillRect(185.5, y0 - 12, 8, 2.5); g.beginPath(); g.moveTo(186, y0 - 19); g.lineTo(187.1, y0 - 22); g.lineTo(188.2, y0 - 19); g.moveTo(190.5, y0 - 19); g.lineTo(191.6, y0 - 22); g.lineTo(192.7, y0 - 19); g.fill();
        }

        /* kis vitorlás a vízen (oldalnézet) */
        public static void vhSail(Canvas2D g, double x, double y, double s, double heel = 0, string col = null)
        {
            g.save(); g.translate(x, y); g.scale(s, s); g.rotate(or_(heel, 0.0)); g.fillStyle = "#f4f2ea"; g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.lineTo(6, 3); g.lineTo(-7, 3); g.closePath(); g.fill(); g.strokeStyle = "#2a2a2a"; g.lineWidth = .6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -22); g.stroke();
            g.fillStyle = or_(col, "#ffffff"); g.beginPath(); g.moveTo(.6, -21); g.quadraticCurveTo(8, -10, 8, -1.2); g.lineTo(.6, -1.2); g.closePath(); g.fill(); g.fillStyle = "#d61f26"; g.beginPath(); g.moveTo(-.6, -19); g.quadraticCurveTo(-7, -9, -8.5, -1.2); g.lineTo(-.6, -1.2); g.closePath(); g.fill(); g.restore();
        }

        /* a balatoni viharjelző lámpa (sárga, villogó): per = villanások közti idő (mp) */
        public static void vhLamp(Canvas2D g, double x, double y, double s, double t, double per, string lab = null)
        {
            bool on = Js.truthy(per) && (t % per) / per < .3; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#3a3f46"; g.fillRect(-1.6, 0, 3.2, 40); g.fillStyle = "#2a2e33"; uiRR(g, -7, -2, 14, 5, 2); g.fill();
            if (on) { var gr = g.createRadialGradient(0, -9, 0, 0, -9, 30); gr.addColorStop(0, "rgba(255,214,60,.95)"); gr.addColorStop(.3, "rgba(255,200,40,.35)"); gr.addColorStop(1, "rgba(255,200,40,0)"); g.fillStyle = gr; g.beginPath(); g.arc(0, -9, 30, 0, TAU); g.fill(); }
            g.fillStyle = on ? "#ffe066" : "#8a7a3a"; g.beginPath(); g.ellipse(0, -9, 6, 8, 0, 0, TAU); g.fill(); g.strokeStyle = "#2a2e33"; g.lineWidth = 1.2; for (int k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(-6, -9 + k * 3.5); g.lineTo(6, -9 + k * 3.5); g.stroke(); } g.fillStyle = "#2a2e33"; uiRR(g, -5, -19, 10, 3, 1); g.fill(); g.restore();
            if (Js.truthy(lab)) kT(g, lab, x, y + 46 * s, 8, "#fff", "center", 900);
        }

        /* villám: elágazó, cikcakkos csatorna (seed szerint mindig ugyanaz), felvillanó fényudvarral */
        public static double[] vhBolt(Canvas2D g, double x0, double y0, double y1, double seed, double a)
        {
            var rnd = cldRnd(seed); var pts = new List<double[]> { new[] { x0, y0 } }; double x = x0, y = y0; while (y < y1) { y += 4 + rnd() * 6; x += (rnd() - .5) * 9; pts.push(new[] { x, JsMath.min(y, y1) }); }
            g.save(); g.globalAlpha = a; g.shadowColor = "#cfe6ff"; g.shadowBlur = 14; kL(g, pts, "rgba(220,235,255,.9)", 3.2); kL(g, pts, "#ffffff", 1.3);
            for (int b = 2; b < pts.Count - 2; b += 3) { if (rnd() < .5) continue; double bx = pts[b][0], by = pts[b][1]; var br = new List<double[]> { new[] { bx, by } }; for (int k = 0; k < 4; k++) { bx += (rnd() - .3) * 8; by += 3 + rnd() * 5; br.push(new[] { bx, by }); } kL(g, br, "rgba(235,245,255,.75)", .9); }
            g.restore(); return pts[pts.Count - 1];
        }

        /* eső: ferde csíkok egy sávban, mozognak */
        public static void vhRain(Canvas2D g, double x0, double x1, double y0, double y1, double t, double k = 0, double? ang = null)
        {
            g.save(); g.strokeStyle = "rgba(205,215,230,.45)"; g.lineWidth = .5; int n = (int)((x1 - x0) * or_(k, .6)); double sl = ang == null ? 3 : ang.Value;
            for (int i = 0; i < n; i++) { double x = x0 + ((i * 37.7) % (x1 - x0)), sp = 60 + (i % 7) * 9, yy = y0 + ((t * sp + i * 23.3) % (y1 - y0)); g.beginPath(); g.moveTo(x, yy); g.lineTo(x - sl, yy + 6); g.stroke(); }
            g.restore();
        }

        /* porzó víz (hullámpermet): a felszín fölött 50–70 cm-es, vízszintesen száguldó permetréteg */
        public static void vhSpray(Canvas2D g, double x0, double x1, double ySurf, double hgt, double t, double dens, double dir = 0)
        {
            g.save(); var gr = g.createLinearGradient(0, ySurf - hgt, 0, ySurf); gr.addColorStop(0, "rgba(235,242,248,0)"); gr.addColorStop(1, $"rgba(235,242,248,{Js.str(.45 * dens)})"); g.fillStyle = gr; g.fillRect(x0, ySurf - hgt, x1 - x0, hgt);
            g.strokeStyle = "rgba(255,255,255,.75)"; g.lineCap = "round"; int n = (int)(90 * dens); double d = or_(dir, 1.0);
            for (int i = 0; i < n; i++) { double sp = 140 + (i % 9) * 22, L = x1 - x0, xx = x0 + (((d > 0 ? t * sp : -t * sp) + i * 47.3) % L + L) % L, yy = ySurf - JsMath.pow(((i * .618) % 1), 1.6) * hgt; g.lineWidth = .4 + (i % 3) * .3; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - d * (5 + (i % 5) * 2), yy + .4); g.stroke(); }
            g.fillStyle = "rgba(255,255,255,.8)"; for (int i = 0; i < n * .6; i++) { double L = x1 - x0, xx = x0 + (((d > 0 ? t * 120 : -t * 120) + i * 31.1) % L + L) % L, yy = ySurf - ((i * .382) % 1) * hgt * .9; g.beginPath(); g.arc(xx, yy, .45, 0, TAU); g.fill(); }
            g.restore();
        }

        /* hullámos felszín (oldalnézet) */
        public static void vhWaves(Canvas2D g, double y, double amp, double t, string col, string col2 = null, double sp = 0)
        {
            g.fillStyle = col; g.beginPath(); g.moveTo(0, 190); for (double x = 0; x <= 300; x += 3) g.lineTo(x, y + JsMath.sin(x * .08 - t * or_(sp, 3.0)) * amp + JsMath.sin(x * .19 - t * 4.1) * amp * .35); g.lineTo(300, 190); g.closePath(); g.fill();
            if (Js.truthy(col2)) { g.strokeStyle = col2; g.lineWidth = .8; g.beginPath(); for (double x = 0; x <= 300; x += 3) { double yy = y + JsMath.sin(x * .08 - t * or_(sp, 3.0)) * amp + JsMath.sin(x * .19 - t * 4.1) * amp * .35; if (x != 0) g.lineTo(x, yy); else g.moveTo(x, yy); } g.stroke(); }
        }

        /* veszély-jelvény a felhők mellé */
        public static void vhBadge(Canvas2D g, double x, double y, int lvl, string txt, double w = 0)
        {
            var C = new Dictionary<int, string[]> { [0] = new[] { "#2f9e57", "#e8f8ee" }, [1] = new[] { "#e0a800", "#fff6d6" }, [2] = new[] { "#d61f26", "#ffe3e1" } }[lvl];
            g.save(); g.font = $"900 7px {UIF}"; double ww = or_(w, g.measureText(txt).width + 14); g.fillStyle = C[1]; uiRR(g, x - ww / 2, y - 6, ww, 12, 6); g.fill(); g.strokeStyle = C[0]; g.lineWidth = 1.1; g.stroke(); sCirc(g, x - ww / 2 + 6, y, 2.6, C[0]); g.fillStyle = C[0]; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(txt, x - ww / 2 + 11, y + .3); g.restore();
        }

        /* úszó fej mellénnyel (oldalnézet) */
        public static void vhSwimmer(Canvas2D g, double x, double y, double s, double t, double face = 0)
        {
            g.save(); g.translate(x, y); g.scale(s * or_(face, 1.0), s); g.fillStyle = "#e33b2f"; uiRR(g, -6, -2, 12, 9, 3); g.fill(); g.fillStyle = "#16181c"; g.fillRect(-1.2, -2, 2.4, 9); g.fillStyle = "#e9b48f"; g.beginPath(); g.arc(.5, -6.2, 4.2, 0, TAU); g.fill(); g.fillStyle = "#4a3426"; g.beginPath(); g.arc(-.6, -7.6, 4.1, JsMath.PI * .95, JsMath.PI * 2.05); g.fill(); g.fillStyle = "#222"; g.beginPath(); g.arc(3, -6.6, .6, 0, TAU); g.fill(); g.restore();
        }

        /* nyíl */
        public static void vhArrow(Canvas2D g, double x0, double y0, double x1, double y1, string col, double w = 0)
        {
            kL(g, new List<double[]> { new[] { x0, y0 }, new[] { x1, y1 } }, col, or_(w, 2.0)); double a = JsMath.atan2(y1 - y0, x1 - x0), L = 3 + or_(w, 2.0) * 1.6; g.fillStyle = col; g.beginPath(); g.moveTo(x1 + JsMath.cos(a) * 1.5, y1 + JsMath.sin(a) * 1.5); g.lineTo(x1 - JsMath.cos(a - .5) * L, y1 - JsMath.sin(a - .5) * L); g.lineTo(x1 - JsMath.cos(a + .5) * L, y1 - JsMath.sin(a + .5) * L); g.closePath(); g.fill();
        }

        /* felirat sötét, áttetsző címkén (bármilyen háttér előtt olvasható) */
        public static void vhTag(Canvas2D g, string s, double x, double y, double sz, string col = null, string bg = null, string al = null)
        {
            g.save(); g.font = $"800 {Js.str(sz)}px {UIF}"; double w = g.measureText(s).width + sz * .9, xx = al == "left" ? x : al == "right" ? x - w : x - w / 2; g.fillStyle = or_(bg, "rgba(10,20,34,.62)"); uiRR(g, xx, y - sz * .72, w, sz * 1.45, sz * .5); g.fill(); g.fillStyle = or_(col, "#fff"); g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(s, xx + sz * .45, y + .2); g.restore();
        }

        public static void vhCloud(Canvas2D g, string kind, double x, double y, double w, double h, double seed = 0, double? a = null)
        {
            var c = cldPaint(kind, w, h, or_(seed, 3.0)); if (a != null && a < 1) { g.save(); g.globalAlpha = a.Value; g.drawImage(c, x, y, w, h); g.restore(); } else g.drawImage(c, x, y, w, h);
        }

        /* -------- a barométer számlapja (a táblán és a falon ugyanaz a rajz) -------- */
        public static void vhBaro(Canvas2D g, double cx, double cy, double R, double? hpa, double? @ref)
        {
            Func<double, double> ang = (pp) => -JsMath.PI * 1.25 + (pp - 950) / 110 * JsMath.PI * 1.5;
            var gr = g.createRadialGradient(cx - R * .3, cy - R * .3, R * .1, cx, cy, R * 1.12); gr.addColorStop(0, "#f7e3a0"); gr.addColorStop(.6, "#c9973a"); gr.addColorStop(1, "#7a5418"); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R * 1.12, 0, TAU); g.fill();
            g.fillStyle = "#f6f0de"; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.strokeStyle = "#5a4a2a"; g.lineWidth = R * .012;
            for (double p = 950; p <= 1060; p += 2)
            {
                double a = ang(p); bool big = p % 10 == 0; g.lineWidth = big ? R * .02 : R * .008; g.beginPath(); g.moveTo(cx + JsMath.cos(a) * R * .86, cy + JsMath.sin(a) * R * .86); g.lineTo(cx + JsMath.cos(a) * R * (big ? .72 : .79), cy + JsMath.sin(a) * R * (big ? .72 : .79)); g.stroke();
                if (big && p % 20 == 0) { g.save(); g.fillStyle = "#2a2418"; g.font = $"800 {Js.str(R * .1)}px {UIF}"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(Js.str(p), cx + JsMath.cos(a) * R * .62, cy + JsMath.sin(a) * R * .62); g.restore(); }
            }
            new List<(string s, double p, string c)> { ("VIHAR", 965, "#8a1d1d"), ("ESŐ", 985, "#2a4f8a"), ("VÁLTOZÓ", 1005, "#3a3a3a"), ("SZÉP", 1025, "#2f7a3f"), ("SZÁRAZ", 1045, "#8a6a1a") }.forEach(e => { double a = ang(e.p); g.save(); g.translate(cx + JsMath.cos(a) * R * .42, cy + JsMath.sin(a) * R * .42); g.rotate(a + JsMath.PI / 2); g.fillStyle = e.c; g.font = $"900 {Js.str(R * .085)}px {UIF}"; g.textAlign = "center"; g.fillText(e.s, 0, 0); g.restore(); });
            g.save(); g.fillStyle = "#4a3a20"; g.font = $"700 {Js.str(R * .07)}px {UIF}"; g.textAlign = "center"; g.fillText("hPa", cx, cy + R * .38); g.restore();
            if (@ref != null) { double a = ang(@ref.Value); kL(g, new List<double[]> { new[] { cx, cy }, new[] { cx + JsMath.cos(a) * R * .8, cy + JsMath.sin(a) * R * .8 } }, "#b8862a", R * .03); }
            if (hpa == null) return;
            { double a = ang(hpa.Value); g.save(); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = R * .05; kL(g, new List<double[]> { new[] { cx - JsMath.cos(a) * R * .18, cy - JsMath.sin(a) * R * .18 }, new[] { cx + JsMath.cos(a) * R * .82, cy + JsMath.sin(a) * R * .82 } }, "#14161a", R * .025); g.restore(); sCirc(g, cx, cy, R * .06, "#b8862a", "#5a4a2a", R * .01); }
        }

        /* a barográf szalagja: 3 nap nyomásgörbéje – lassú esés, majd a hidegfrontnál gyors esés és hirtelen emelkedés */
        public static double vhBaroCurve(double u) { return 1016 - 6 * u - (u > .62 ? 9 * JsMath.sin(JsMath.min(1, (u - .62) / .12) * JsMath.PI / 2) : 0) + (u > .74 ? 12 * JsMath.min(1, (u - .74) / .1) : 0); }

        /* -------- a Viharjelző torony leckéi (Kovács Réka meteorológus, felnőtt hangnemben) -------- */
        public static readonly Action<Canvas2D> VH_SKY = (g) => { vhSky(g, "#3f7fc0", "#b9d8ee", 120); };

        // BR2-TODO: a lecke-objektumok JsObj-ként (s, t, say, d: Action<Canvas2D,double>) – a LESSONS/LX típusa is JsObj-alapú.
        public static readonly List<JsObj> LX_VIH = new List<JsObj>
        {
            new JsObj { ["s"] = "Üdvözlés", ["t"] = "Az égbolt olvasása életet ment", ["say"] = "Üdvözöllek a Viharjelző toronyban! Kovács Réka vagyok, meteorológus. A Balatonon az idő percek alatt fordulhat: egy napos délutánból fél óra alatt vihar lehet. Ebben a házban megmutatom, hogyan működik a balatoni viharjelzés, melyik felhő milyen veszélyt jelez, hogyan olvasd a barométert, mit tegyél villámláskor, és miért életveszélyes a viharban porzó víz.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v0", (q) => { vhSky(q, "#4a86c5", "#cfe3f1", 132); vhSun(q, 46, 34, 7); vhCloud(q, "cu", 18, 56, 74, 34, 11); vhCloud(q, "cu", 92, 70, 46, 22, 12); var gr = q.createLinearGradient(160, 0, 300, 0); gr.addColorStop(0, "rgba(40,48,62,0)"); gr.addColorStop(1, "rgba(40,48,62,.55)"); q.fillStyle = gr; q.fillRect(160, 0, 140, 132); vhCloud(q, "cb", 150, -8, 160, 150, 21); vhShore(q, 132, false); vhLake(q, 132, "green"); }), 0, 0, 300, 190);
                    vhRain(g, 196, 262, 112, 132, t, .9, 4); if ((t % 5.3) < .12 || ((t + .2) % 5.3) < .06) vhBolt(g, 236, 96, 132, 4, .95); vhSail(g, 100 + JsMath.sin(t * .4) * 4, 150, .9, -.12); vhLamp(g, 28, 120, .65, t, 60.0 / 45); vhTag(g, "VIHARJELZŐ TORONY", 150, 16, 10, "#fff");
                }) },
            new JsObj { ["s"] = "Viharjelzés", ["t"] = "Sárga villogó: első és második fok", ["say"] = "A Balaton partján április elsejétől október végéig sárga fényjelzők figyelmeztetnek. Első fok: percenként 45 villanás, erős, 40–60 km/h-s szél várható. Ilyenkor úszni és vízi sporteszközzel a parttól legfeljebb 500 méterre szabad, a kisebb, emberi erővel hajtott eszközökkel – például SUP-pal – csak a part menti 100 méteres sávban. Második fok: percenként 90 villanás, 60 km/h feletti, viharos szél. Ilyenkor tilos fürdeni, és csónakkal, SUP-pal vagy más vízi sporteszközzel sem szabad a vízen lenni – csak a vitorlás és a nagyobb hajók kivételek. A jelzést fél–másfél órával a szélerősödés előtt adják ki. Ha bajt látsz, hívd az 1817-et vagy a 112-t!",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v1", (q) => { vhSky(q, "#1b2a44", "#40577a", 190); q.fillStyle = "rgba(255,255,255,.06)"; uiRR(q, 12, 12, 134, 166, 10); q.fill(); uiRR(q, 154, 12, 134, 166, 10); q.fill(); }), 0, 0, 300, 190);
                    vhLamp(g, 79, 70, 1.1, t, 60.0 / 45); vhLamp(g, 221, 70, 1.1, t, 60.0 / 90);
                    kT(g, "I. FOK", 79, 26, 12, "#ffd84a", "center", 900); kT(g, "II. FOK", 221, 26, 12, "#ffd84a", "center", 900);
                    kT(g, "45 villanás / perc", 79, 128, 8, "#fff", "center", 800); kT(g, "90 villanás / perc", 221, 128, 8, "#fff", "center", 800);
                    kT(g, "40–60 km/h szél", 79, 140, 8, "#cfe3ff", "center", 700); kT(g, "60 km/h felett, viharos", 221, 140, 8, "#cfe3ff", "center", 700);
                    kT(g, "úszás, sporteszköz: max. 500 m", 79, 154, 7.2, "#fff", "center", 700); kT(g, "SUP és társai: max. 100 m", 79, 164, 7.2, "#fff", "center", 700);
                    kT(g, "fürdés TILOS", 221, 154, 7.5, "#ff9a8a", "center", 900); kT(g, "csak vitorlás és nagyobb hajó", 221, 164, 7.5, "#fff", "center", 700);
                    kT(g, "ápr. 1 – okt. 31 · fél–másfél órával a szél előtt · baj esetén: 1817 / 112", 150, 184, 6.5, "rgba(255,255,255,.75)", "center", 700);
                }) },
            new JsObj { ["s"] = "Felhők", ["t"] = "A tíz felhőnem – magasság szerint", ["say"] = "A meteorológusok tíz felhőnemet különböztetnek meg. Magasan, hat–tizenhárom kilométeren jégkristályokból áll a pehelyfelhő, a bárányfelhő és a fátyolfelhő. Középmagasan a párnafelhő és a lepelfelhő. Alacsonyan a gomolyos rétegfelhő, a rétegfelhő és az esőrétegfelhő. A gomolyfelhő és a zivatarfelhő függőlegesen fejlődik: az alja alacsonyan van, a teteje akár tizenöt kilométerig nőhet. A vitorlázónak az utóbbi kettő a legfontosabb.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v2", (q) => {
                        var gr = q.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, "#1f4f8f"); gr.addColorStop(.6, "#78acd6"); gr.addColorStop(1, "#cfe3f1"); q.fillStyle = gr; q.fillRect(0, 0, 300, 190); q.fillStyle = "#4f7f9a"; q.fillRect(0, 178, 300, 12);
                        q.strokeStyle = "rgba(255,255,255,.35)"; q.setLineDash(2, 3); new List<(double y, string s)> { (60, "6 km"), (120, "2 km") }.forEach(e => { q.beginPath(); q.moveTo(20, e.y); q.lineTo(300, e.y); q.stroke(); kT(q, e.s, 3, e.y - 4, 6, "rgba(255,255,255,.8)", "left", 800); }); q.setLineDash();
                        vhCloud(q, "ci", 22, 8, 60, 34, 31); vhCloud(q, "cc", 84, 12, 52, 30, 32); vhCloud(q, "cs", 140, 6, 52, 40, 33);
                        vhCloud(q, "ac", 22, 70, 62, 36, 34); vhCloud(q, "as", 88, 66, 60, 44, 35);
                        vhCloud(q, "sc", 18, 124, 62, 34, 36); vhCloud(q, "st", 82, 140, 58, 26, 37); vhCloud(q, "ns", 142, 120, 50, 48, 38);
                        vhCloud(q, "cu", 196, 136, 40, 30, 39); vhCloud(q, "cb", 222, 2, 82, 176, 40);
                    }), 0, 0, 300, 190);
                    var L = new List<(string s, double x, double y)> { ("pehely", 52, 44), ("bárány", 110, 44), ("fátyol", 166, 46), ("párna", 53, 108), ("lepel", 118, 108), ("gomolyos réteg", 49, 160), ("réteg", 111, 166), ("esőréteg", 167, 168), ("gomoly", 216, 168), ("ZIVATAR", 262, 172) };
                    L.forEach((e, i) => { double a = .55 + .45 * JsMath.max(0, JsMath.sin(t * 1.2 - i * .5)); g.save(); g.globalAlpha = a; vhTag(g, e.s, e.x, e.y, 7, i == 9 ? "#ffd2cc" : "#fff", i == 9 ? "rgba(140,20,20,.75)" : null); g.restore(); });
                }) },
            new JsObj { ["s"] = "Felhők", ["t"] = "Szépidő-gomoly vagy tornyosuló felhő?", ["say"] = "A kicsi, lapos aljú, szélesebb mint magas gomolyfelhő a szép idő jele: veszélyt nem jelent. Figyelj viszont, ha a gomoly délután tornyosulni kezd, magasabb lesz, mint széles, és a teteje karfiolszerűen forrong: ebből zivatar fejlődhet. Ha pedig reggel kis, tornyocskás párnafelhőket látsz egy közös alapon, az a délutáni zivatar előjele lehet. Ilyenkor tervezd úgy a napot, hogy kora délután már a kikötő közelében legyél.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v3", (q) => { vhSky(q, "#3d7fc4", "#cfe3f1", 150); vhShore(q, 150, false); vhLake(q, 150, "day"); vhCloud(q, "cu", 8, 92, 82, 40, 51); vhCloud(q, "cuc", 104, 18, 92, 120, 52); vhCloud(q, "acc", 206, 40, 90, 56, 53); }), 0, 0, 300, 190);
                    Func<double, double> gy = (s) => 1 + .03 * JsMath.sin(t * 2 + s); vhBadge(g, 50, 146, 0, "szép idő"); vhBadge(g, 150, 146, 1, "tornyosul – figyelj!"); vhBadge(g, 250, 108, 1, "reggel: délután zivatar?");
                    kT(g, "gomolyfelhő", 50, 84, 8, "#14304f", "center", 900); kT(g, "tornyosuló gomoly", 150, 12, 8, "#14304f", "center", 900); kT(g, "tornyocskás párnafelhő", 248, 32, 7, "#14304f", "center", 900);
                    g.save(); g.globalAlpha = .55 + .45 * JsMath.sin(t * 2.4); vhArrow(g, 150, 70, 150, 26 * gy(1), "#ffffff", 1.6); g.restore();
                }) },
            new JsObj { ["s"] = "Felhők", ["t"] = "A zivatarfelhő: villám, jég, kifutószél", ["say"] = "A zivatarfelhő a legveszélyesebb. A tornya tizenöt–tizennyolc kilométer magasra is nő, a teteje a magassági szélben üllő alakban szétterül. Villám, felhőszakadás, jég és viharos kifutószél jár vele, ritkán tornádó is. Az alja sötét, alatta esőfüggöny lóg. Zivatar közeledtekor a Balaton jellegzetesen zöldes színű lesz, és fodrozódni kezd. Ha ilyen felhőt látsz nyugat felől közeledni, ne várj a jelzésre: indulj a part felé.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v4", (q) => { vhSky(q, "#36597f", "#9db4c8", 150); vhCloud(q, "cb", 40, 0, 220, 168, 61); vhShore(q, 150, true); vhLake(q, 150, "green"); }), 0, 0, 300, 190);
                    vhRain(g, 110, 190, 104, 150, t, 1.2, 5); double fl = (t % 4.1); if (fl < .14 || (fl > .22 && fl < .3)) { vhBolt(g, 168, 108, 150, 7, 1); g.fillStyle = "rgba(220,235,255,.12)"; g.fillRect(0, 0, 300, 190); }
                    vhTag(g, "ÜLLŐ", 262, 18, 7); vhTag(g, "15–18 km", 262, 30, 6.5); vhTag(g, "esőfüggöny", 74, 128, 7); vhTag(g, "zöldes víz", 236, 166, 7, "#d9ffe6");
                    vhBadge(g, 150, 182, 2, "VESZÉLY – azonnal a part felé!");
                }) },
            new JsObj { ["s"] = "Felhők", ["t"] = "Gallérfelhő és görgőfelhő: itt csap le a szél", ["say"] = "A zivatar előtt sokszor egy hosszú, sötét, lépcsőzetes, ék alakú felhőpad közeledik: ez a gallérfelhő. Az alja forrong, és alatta csap le a hideg kifutószél – amikor áthalad, a hőmérséklet hirtelen esik, utána jön az eső. A görgőfelhő vízszintes, hengerszerű felhő, hidegfront jele. A régi vitorlás-tanács így szól: ha ilyet látsz, már ne vitorlázz, hanem azonnal indulj a part felé. A zivatar után az üllő alján néha emlőfelhő látszik: látványos, de a zivatar akkor is a közelben van.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v5", (q) => { vhSky(q, "#3a4a5e", "#c8c2a8", 140); vhCloud(q, "shelf", -10, 20, 320, 90, 71); vhCloud(q, "roll", 190, 8, 110, 24, 72); vhShore(q, 140, true); vhLake(q, 140, "storm"); }), 0, 0, 300, 190);
                    double u = (t % 6) / 6, fx = 300 - u * 360; g.save(); g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = .7; for (int k = 0; k < 18; k++) { double x = fx + k * 8; if (x < 0 || x > 300) continue; g.beginPath(); g.moveTo(x, 141 + k % 3 * 6); g.lineTo(x - 6, 143 + k % 3 * 6); g.stroke(); } g.restore();
                    for (int k = 0; k < 4; k++) vhArrow(g, 250 - k * 50 - ((t * 40) % 50), 120, 222 - k * 50 - ((t * 40) % 50), 128, "rgba(255,255,255,.8)", 1.6);
                    vhTag(g, "GALLÉRFELHŐ", 70, 60, 8); vhTag(g, "GÖRGŐFELHŐ", 246, 42, 7); vhTag(g, "kifutószél", 150, 112, 7.5, "#ffe0a0"); vhBadge(g, 150, 182, 2, "már ne vitorlázz – partra!");
                }) },
            new JsObj { ["s"] = "Barométer", ["t"] = "A barométer: a változás beszél", ["say"] = "A légnyomás átlaga a tengerszinten 1013 hektopascal, de a barométernél nem az állás a lényeg, hanem a változás. Nézd meg háromóránként: ha 1–3 hektopascalt esett, lassú romlás jön. Ha 3–6-ot, egy aktív időjárási rendszer érkezik hat–tizenkét órán belül. Ha háromóra alatt hatnál többet esik, heves idő várható. A hidegfrontot a gyors esés, majd a hirtelen emelkedés jelzi – ekkor jön a szél. Az üvegen lévő réz jelzőmutatót állítsd az aktuális értékre, így később látod, mennyit változott. És ne kopogtasd az üvegét: attól csak pontatlanabb lesz.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v6", (q) => {
                        var gr = q.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, "#5a3a22"); gr.addColorStop(1, "#3a2414"); q.fillStyle = gr; q.fillRect(0, 0, 300, 190); for (int i = 0; i < 26; i++) { q.fillStyle = $"rgba(0,0,0,{Js.str(.05 + (i % 3) * .03)})"; q.fillRect(0, i * 7.3, 300, 1); }
                        q.fillStyle = "#f4eedb"; uiRR(q, 168, 28, 122, 120, 6); q.fill(); q.strokeStyle = "rgba(60,40,20,.35)"; q.lineWidth = .4; for (int k = 0; k <= 12; k++) { q.beginPath(); q.moveTo(174 + k * 9.5, 34); q.lineTo(174 + k * 9.5, 142); q.stroke(); } for (int k = 0; k <= 10; k++) { q.beginPath(); q.moveTo(174, 34 + k * 10.8); q.lineTo(288, 34 + k * 10.8); q.stroke(); }
                    }), 0, 0, 300, 190);
                    double u = (t % 14) / 14, p = vhBaroCurve(u); vhBaro(g, 82, 95, 66, p, 1016);
                    Func<double, double> X = (qq) => 174 + qq * 114, Y = (hp) => 34 + (1022 - hp) / 26 * 108; var pts = new List<double[]>(); for (double qq = 0; qq <= u; qq += .01) pts.push(new[] { X(qq), Y(vhBaroCurve(qq)) }); kL(g, pts, "#7a2a8a", 1.4);
                    kT(g, "BAROGRÁF – 3 nap", 229, 22, 7.5, "#f4eedb", "center", 900); kT(g, "hidegfront", X(.7), Y(1001) + 8, 6.5, "#8a1d1d", "center", 900);
                    vhTag(g, $"{p.toFixed(0)} hPa", 82, 178, 9, "#fff"); vhTag(g, "3 óra alatti esés:", 229, 157, 6, "#fff"); vhTag(g, "1–3 lassú · 3–6 aktív · 6+ heves", 229, 169, 6, "#ffd166");
                }) },
            new JsObj { ["s"] = "A szél", ["t"] = "Vihar előtti csend, aztán a kifutószél", ["say"] = "A balatoni viharok többnyire nyugat, északnyugat felől érkeznek. Előttük gyakran elcsendesedik a szél, a víz tükörsima lesz – ez a vihar előtti csend, ne dőlj be neki: ha villog a jelzőlámpa, oka van. Aztán a felhő felől hirtelen hideg kifutószél csap le, a vízen sötét, fodros sáv rohan feléd. Zivatarkor a víz fölött gyakran erősebb a szél, mint a parton, és a szél nyomóereje a sebesség négyzetével nő: a 80 km/h-s szél négyszer akkora erővel nyomja a vitorlát, mint a 40-es. A távoli zivatar is okozhat erős lökést, akár ötven–száz kilométerről.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    double u = (t % 8) / 8; g.drawImage(vhBg("v7", (q) => { vhSky(q, "#2d3d52", "#a7b5c2", 120); vhCloud(q, "shelf", -10, 6, 320, 74, 81); vhShore(q, 120, true); vhLake(q, 120, "calm"); }), 0, 0, 300, 190);
                    double fx = -20 + u * 360; g.save(); var gr = g.createLinearGradient(fx - 160, 0, fx, 0); gr.addColorStop(0, "rgba(30,50,60,.55)"); gr.addColorStop(1, "rgba(30,50,60,.35)"); g.fillStyle = gr; g.fillRect(JsMath.max(0, fx - 400), 121, JsMath.min(300, fx) - JsMath.max(0, fx - 400), 69); g.restore();
                    g.save(); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = .6; for (int k = 0; k < 60; k++) { double x = fx - (k * 13.7) % 300, y = 125 + (k * 7.1) % 62; if (x < 0 || x > 300) continue; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + .8); g.stroke(); } g.restore();
                    bool hit = fx > 190; double heel = hit ? -.55 : 0; vhSail(g, 200, 160, 1.4, heel); if (!hit) vhTag(g, "szélcsend…", 200, 116, 7.5); else vhTag(g, "LÖKÉS!", 200, 116, 8, "#ffd2cc", "rgba(140,20,20,.75)");
                    g.fillStyle = "rgba(10,20,34,.66)"; uiRR(g, 8, 128, 100, 56, 6); g.fill(); kT(g, "a szél nyomóereje ~ v²", 58, 136, 6.6, "#fff", "center", 900); g.fillStyle = "#7cc6ff"; g.fillRect(20, 170, 16, 7); g.fillStyle = "#ff8a5a"; g.fillRect(48, 149, 16, 28); kT(g, "40", 28, 180.5, 5.6, "#cfe3ff", "center", 800); kT(g, "80 km/h", 56, 180.5, 5.6, "#ffd2c0", "center", 800); kT(g, "4×", 88, 160, 13, "#ffd166", "center", 900);
                }) },
            new JsObj { ["s"] = "A szél", ["t"] = "Beaufort-skála: mikor kezd porzani a víz?", ["say"] = "A szél erejét a Beaufort-skálán mérjük. Három–négyes szélben, 12–28 km/h-nál a víz tele van fodrokkal és fehér tarajokkal – ez a jó vitorlázószél. Hatosnál, 39–49 km/h-nál már nagy hullámok és szálló permet jön. Nyolcasnál, 62–74 km/h-nál a tarajok széle permetté szakad, a vízfelület porzik. Kilencesnél, 75–88 km/h-nál az egész felület porzik, a permet rontja a látást. Tízesnél a szél letépi és elfújja a hullámtarajokat. Száz km/h felett vízfüggöny alakul ki, a látótávolság a víz fölött szinte nulla.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v8", (q) => { vhSky(q, "#16273f", "#2c4a6e", 190); }), 0, 0, 300, 190);
                    var B = new List<(int b, string km)> { (0, "<1"), (2, "6–11"), (4, "20–28"), (6, "39–49"), (8, "62–74"), (9, "75–88"), (10, "89–102"), (12, "≥118") };
                    B.forEach((e, i) => {
                        int b = e.b; string km = e.km;
                        double x = 8 + i * 36.5, w = 33, y = 22, h = 112; bool hot = b >= 8; g.save(); uiRR(g, x, y, w, h, 4); g.clip(); var sk = g.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, b >= 8 ? "#5a6878" : "#6ea4d4"); sk.addColorStop(1, b >= 8 ? "#a0aab4" : "#cfe3f1"); g.fillStyle = sk; g.fillRect(x, y, w, h);
                        double amp = new double[] { 0, .3, .8, 1.8, 2.6, 3, 3.4, 4 }[i], wy = y + h * .62; g.fillStyle = b >= 8 ? "#4a6670" : "#3f7fa8"; g.beginPath(); g.moveTo(x, y + h); for (double xx = x; xx <= x + w; xx += 1.5) g.lineTo(xx, wy + JsMath.sin(xx * .5 - t * (2 + i * .5)) * amp); g.lineTo(x + w, y + h); g.closePath(); g.fill();
                        if (b >= 4) { g.fillStyle = "rgba(255,255,255,.85)"; for (int k = 0; k < 2 + i; k++) { double xx = x + ((k * 9.3 + t * 12) % w), yy = wy + JsMath.sin(xx * .5 - t * (2 + i * .5)) * amp; g.beginPath(); g.ellipse(xx, yy - .6, 1.4 + i * .2, .7, 0, 0, TAU); g.fill(); } }
                        if (b >= 8) vhSpray(g, x, x + w, wy + 1, 6 + (b - 8) * 6, t, .4 + (b - 8) * .25, 1); g.restore();
                        g.strokeStyle = hot ? "#ff6b5a" : "rgba(255,255,255,.35)"; g.lineWidth = hot ? 1.4 : .6; uiRR(g, x, y, w, h, 4); g.stroke();
                        kT(g, Js.str(b), x + w / 2, 14, 10, hot ? "#ff9a8a" : "#fff", "center", 900); kT(g, km, x + w / 2, 144, 6.3, "#cfe3ff", "center", 800);
                    });
                    kT(g, "km/h", 296, 152, 5.2, "#cfe3ff", "right", 700); g.fillStyle = "rgba(214,31,38,.88)"; uiRR(g, 8, 156, 284, 14, 5); g.fill(); kT(g, "8-astól PORZIK a víz – a vízben lévőnek életveszélyes", 150, 163.5, 7, "#fff", "center", 900);
                    kT(g, "3–4: jó vitorlázószél · 6: szálló permet · 100 km/h felett: vízfüggöny, látótáv ≈ 0 m", 150, 180, 6.2, "#ffd166", "center", 800);
                }) },
            new JsObj { ["s"] = "Porzó víz", ["t"] = "Hullámpermet: fulladás a felszín fölött", ["say"] = "Ez az egyik legkevésbé ismert balatoni veszély. Amikor a zivatar kifutószele lecsap, a hullámoknak még nincs idejük kialakulni: a szél felkapja és szétporlasztja a víz felszínét, és ötven–hetven centi magas permetréteg száguldik a víz fölött. Ebben akkor is meg lehet fulladni, ha a fejed a víz felett van, mert nem kapsz levegőt: a légutakba víz kerül, a gége görcsbe rándulhat. Hatvan–hetven km/h-s lökéseknél kezd porozni, nyolcvan–kilencven fölött a vízben lévőnek életveszélyes. Az idő kevés: a levegőt átlagosan fél percig tudod visszatartani, hideg vízben akár tíz másodpercnél rövidebb ideig, egy–három perc után eszméletvesztés jöhet, négy–hat perc oxigénhiány után maradandó agykárosodás.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    double u = (t % 10) / 10; g.drawImage(vhBg("v9", (q) => { vhSky(q, "#2c3542", "#6d7a88", 110); vhCloud(q, "shelf", -20, 0, 340, 80, 91); }), 0, 0, 300, 190);
                    vhWaves(g, 120, 1.6, t, "#3f5a60", "rgba(255,255,255,.35)", 6); double dens = .35 + .65 * kEase(JsMath.min(1, u * 1.6)); vhSpray(g, 0, 300, 121, 26, t, dens, 1);
                    vhSwimmer(g, 150, 124, 2.2, t, -1); if (dens > .6) { g.save(); g.globalAlpha = JsMath.min(1, (dens - .6) * 3); vhTag(g, "nem kap levegőt!", 150, 98, 7, "#ffd2cc", "rgba(140,20,20,.78)"); g.restore(); }
                    kL(g, new List<double[]> { new double[] { 262, 121 }, new double[] { 262, 95 } }, "#ffd166", 1.2); kL(g, new List<double[]> { new double[] { 258, 95 }, new double[] { 266, 95 } }, "#ffd166", 1.2); kL(g, new List<double[]> { new double[] { 258, 121 }, new double[] { 266, 121 } }, "#ffd166", 1.2); vhTag(g, "50–70 cm permet", 262, 86, 7, "#ffd166");
                    for (int k = 0; k < 4; k++) vhArrow(g, 10 + ((t * 60 + k * 75) % 300), 70 + k * 5, 34 + ((t * 60 + k * 75) % 300), 70 + k * 5, "rgba(255,255,255,.7)", 1.4);
                    g.fillStyle = "rgba(10,20,34,.72)"; uiRR(g, 8, 140, 284, 46, 6); g.fill();
                    new List<(string a, string b, string c)> { ("60–70 km/h", "kezd porozni", "#ffd166"), ("80–90 km/h", "életveszély a vízben", "#ff8a7a"), ("100 km/h felett", "vízfüggöny, látótáv 0", "#ff5a4a") }.forEach((e, i) => { kT(g, e.a, 56 + i * 94, 150, 7.5, e.c, "center", 900); kT(g, e.b, 56 + i * 94, 160, 6.3, "#fff", "center", 700); });
                    kT(g, "levegő-visszatartás ~30 mp, hideg vízben <10 mp", 150, 171, 6, "#cfe3ff", "center", 700); kT(g, "1–3 perc: eszméletvesztés · 4–6 perc: agykárosodás", 150, 180, 6, "#cfe3ff", "center", 700);
                }) },
            new JsObj { ["s"] = "Porzó víz", ["t"] = "Bújj szélárnyékba: hajótest, svert, kormánylapát", ["say"] = "Hogyan bújj el a permet elől? Maradj a hajónál – ne vetkőzz, és ne indulj úszni a part felé. Fordítsd a hátadat és a tarkódat a szélnek, az arcodat a szél alatti oldal felé, és húzódj a hajótest, a svert vagy a kormánylapát szélárnyékába: a szél alatti oldalon a permet nem éri az arcodat. Egyik kezeddel takard el az orrod és a szád, és rövid, óvatos levegőket vegyél. A felborult hajón kapaszkodj minél magasabbra, és lazán kösd magad a hajóhoz egy palstekkel. A mentőmellényre szerelhető permetvédő csuklya – angolul spray hood – éppen erre készült: az arcod elől tartja a szél hajtotta permetet.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v10", (q) => { vhSky(q, "#2c3542", "#6d7a88", 112); }), 0, 0, 300, 190); vhWaves(g, 124, 1.4, t, "#3f5a60", "rgba(255,255,255,.3)", 6);
                    /* felborult dingi (oldalnézet, a feneke a szél felé), a svert vízszintesen áll ki, a kormánylapát hátul */
                    g.save(); g.translate(150, 124); g.fillStyle = "#f2f0ea"; g.beginPath(); g.moveTo(-58, -2); g.quadraticCurveTo(-52, -26, -6, -30); g.quadraticCurveTo(40, -30, 58, -6); g.lineTo(58, 4); g.lineTo(-58, 4); g.closePath(); g.fill(); g.strokeStyle = "#9aa0a8"; g.lineWidth = 1; g.stroke();
                    g.fillStyle = "#d8a24a"; g.fillRect(-14, -50, 7, 24); g.fillStyle = "#2a4f8a"; g.fillRect(52, -22, 5, 18); g.fillStyle = "#c33b2a"; g.fillRect(-60, -6, 120, 3); g.restore();
                    kT(g, "SVERT", 139, 66, 7, "#fff", "center", 900); vhTag(g, "kormánylapát", 190, 90, 6, "#fff");
                    /* permet balról: a hajótest előtt megtörik, mögötte (szél alatt) tiszta árnyék */
                    vhSpray(g, 0, 92, 125, 24, t, .9, 1); g.save(); g.beginPath(); g.rect(208, 0, 92, 190); g.clip(); vhSpray(g, 208, 300, 125, 8, t, .25, 1); g.restore();
                    g.save(); g.globalAlpha = .18 + .06 * JsMath.sin(t * 3); g.fillStyle = "#9fe0b0"; g.beginPath(); g.moveTo(208, 96); g.lineTo(256, 112); g.lineTo(256, 130); g.lineTo(208, 130); g.closePath(); g.fill(); g.restore();
                    vhSwimmer(g, 226, 127, 1.9, t, 1); g.fillStyle = "#e9b48f"; g.beginPath(); g.ellipse(232, 113, 2.4, 1.6, -.3, 0, TAU); g.fill();
                    for (int k = 0; k < 3; k++) vhArrow(g, 6 + ((t * 70 + k * 30) % 80), 104 + k * 6, 26 + ((t * 70 + k * 30) % 80), 104 + k * 6, "rgba(255,255,255,.75)", 1.4); vhTag(g, "SZÉL", 30, 92, 7.5);
                    vhTag(g, "SZÉLÁRNYÉK", 258, 74, 7.5, "#c8ffd8", "rgba(20,90,50,.75)");
                    g.fillStyle = "rgba(10,20,34,.72)"; uiRR(g, 8, 140, 284, 44, 6); g.fill();
                    new List<string> { "• hátad a szélnek, arcod a szél alatti oldal felé", "• kézzel takard az orrod, szád · maradj a hajónál", "• kösd magad a hajóhoz (palstek) · permetvédő csuklya: ISO 12402-8" }.forEach((s, i) => kT(g, s, 16, 151 + i * 11, 6.6, "#fff", "left", 800));
                }) },
            new JsObj { ["s"] = "Villám", ["t"] = "Számolj a villanás és a dörgés között!", ["say"] = "Villámláskor a vitorlás árboca a legmagasabb pont a vízen. Számold a másodperceket a villanás és a dörgés között, és oszd el hárommal: így kapod meg kilométerben, milyen messze van a zivatar. Ha harminc másodpercnél kevesebb – vagyis tíz kilométeren belül van –, már veszélyes közelségben vagy: azonnal indulj a part felé. Tizenöt másodperc alatt nagyon közel van. A dörgés húsz–harminc kilométerig hallatszik, a villám pedig tíz kilométernél messzebb is lecsaphat, a zivatar előtt is.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    double P = 7, u = (t % P); g.drawImage(vhBg("v11", (q) => { vhSky(q, "#1d2838", "#55657a", 140); vhCloud(q, "cb", 160, 0, 150, 140, 101); vhShore(q, 140, true); vhLake(q, 140, "storm"); }), 0, 0, 300, 190);
                    if (u < .15) { vhBolt(g, 236, 98, 140, 9, 1); g.fillStyle = "rgba(220,235,255,.18)"; g.fillRect(0, 0, 300, 190); } vhSail(g, 70, 156, 1.4, -.1);
                    double sec = JsMath.min(JsMath.floor(u * 2.2), 9); g.fillStyle = "rgba(10,20,34,.75)"; uiRR(g, 14, 18, 120, 76, 8); g.fill(); kT(g, $"{Js.str(u < 4.2 ? sec : 9)} mp", 74, 42, 22, u < 4.2 ? "#fff" : "#ffd166", "center", 900);
                    if (u > 4.1) { g.save(); g.globalAlpha = JsMath.min(1, (u - 4.1) * 3); kT(g, "DÖRR…", 74, 64, 10, "#ffd166", "center", 900); kT(g, "9 mp ÷ 3 = 3 km", 74, 82, 9, "#fff", "center", 900); g.restore(); }
                    g.fillStyle = "rgba(10,20,34,.72)"; uiRR(g, 8, 150, 284, 34, 6); g.fill(); kT(g, "30 mp alatt (10 km-en belül): AZONNAL partra · 15 mp alatt: nagyon közel", 150, 161, 6.8, "#ffd166", "center", 900); kT(g, "a villám a zivatar előtt, 10 km-nél messzebb is lecsaphat", 150, 174, 6.4, "#fff", "center", 700);
                }) },
            new JsObj { ["s"] = "Villám", ["t"] = "Mi történik, ha úszás közben a vízbe csap?", ["say"] = "A víz vezeti az áramot. Ha a villám a vízbe csap, az áram a becsapódás helyéről a felszínen szétterjed: aki a közelben úszik, azt is megrázhatja, akár száz méterrel odébb is. A következmény szívleállás, légzésleállás vagy izomgörcs lehet – és a vízben ebből könnyen fulladás lesz. Ezért az első dörgésre gyere ki a vízből, és menj fedett helyre. 2015 nyarán Vonyarcvashegyen másodfokú jelzés idején csapott villám a vízbe: egy 21 éves nőt három perc újraélesztéssel hoztak vissza a vízimentők és két orvostanhallgató. Aki villámcsapást szenvedett, tünetek nélkül is kórházba kell vinni huszonnégy órás megfigyelésre.",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    double P = 6, u = (t % P) / P; g.drawImage(vhBg("v12", (q) => { vhSky(q, "#1a2332", "#46546a", 92); vhCloud(q, "ns", 0, -6, 300, 70, 111); q.fillStyle = "#2d4a52"; q.fillRect(0, 92, 300, 98); }), 0, 0, 300, 190);
                    double X0 = 92, Y0 = 92; if (u < .06) { vhBolt(g, X0 + 6, 18, Y0, 13, 1); g.fillStyle = "rgba(220,235,255,.2)"; g.fillRect(0, 0, 300, 190); }
                    /* felülnézeti gyűrűk a vízen: az áram szétterjed */
                    g.save(); g.translate(X0, 140); g.scale(1, .32); for (int k = 0; k < 4; k++) { double r = ((u * 4 + k) % 4) / 4 * 170; g.strokeStyle = $"rgba(150,220,255,{Js.str(.7 * (1 - r / 170))})"; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); } g.restore();
                    g.save(); g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.ellipse(X0, 140, 10, 3, 0, 0, TAU); g.fill(); g.restore();
                    bool shock = ((u * 4) % 1) < .25 && u > .1; vhSwimmer(g, 196, 138, 1.8, t, -1); if (shock) { kL(g, new List<double[]> { new double[] { 188, 118 }, new double[] { 192, 114 }, new double[] { 189, 112 }, new double[] { 194, 106 } }, "#ffe066", 1.4); kL(g, new List<double[]> { new double[] { 204, 118 }, new double[] { 200, 114 }, new double[] { 203, 112 }, new double[] { 198, 106 } }, "#ffe066", 1.4); }
                    kL(g, new List<double[]> { new[] { X0, 160 }, new double[] { 196, 160 } }, "rgba(255,255,255,.7)", .8, new double[] { 3, 2 }); vhTag(g, "akár 100 m", 144, 166, 7, "#ffd166");
                    g.fillStyle = "rgba(10,20,34,.75)"; uiRR(g, 8, 6, 284, 44, 6); g.fill(); new List<string> { "• a víz vezeti az áramot – a vízben lévőt távolabb is eléri", "• első dörgésre ki a vízből, fedett helyre", "• villámsújtott: mindig kórház, 24 órás megfigyelés" }.forEach((s, i) => kT(g, s, 16, 16 + i * 12, 6.6, i != 0 ? "#fff" : "#ffd166", "left", 800));
                }) },
            new JsObj { ["s"] = "Búcsú", ["t"] = "Nézz fel az égre – és a part felé", ["say"] = "Mielőtt kifutsz, nézd meg az előrejelzést, és mindig nézz fel az égre: tornyosul-e nyugat felől a felhő, villog-e a sárga lámpa a parton? A legjobb vitorlázó nem az, aki a viharban is kint marad, hanem az, aki időben hazaér. Köszönöm, hogy itt voltál – ha bármikor kérdésed van az időjárásról, a torony ajtaja nyitva áll. Jó szelet!",
                ["d"] = (Action<Canvas2D, double>)((g, t) => {
                    g.drawImage(vhBg("v13", (q) => { vhSky(q, "#f0a65a", "#ffe2b0", 132); vhSun(q, 230, 112, 9, .95); vhCloud(q, "ac", 10, 20, 150, 50, 121); vhCloud(q, "cu", 170, 60, 70, 30, 122); vhShore(q, 132, false); var gr = q.createLinearGradient(0, 132, 0, 190); gr.addColorStop(0, "#e9b07a"); gr.addColorStop(1, "#4f7f9a"); q.fillStyle = gr; q.fillRect(0, 132, 300, 58); }), 0, 0, 300, 190);
                    g.save(); g.globalAlpha = .5; for (int k = 0; k < 10; k++) { g.fillStyle = "#fff3c4"; g.fillRect(222 + JsMath.sin(t * 2 + k) * 3 - k * .6, 138 + k * 4.6, 16 - k, .9); } g.restore(); vhSail(g, 120 + JsMath.sin(t * .3) * 6, 158, 1.2, -.05); vhLamp(g, 30, 128, .6, t, 0); vhTag(g, "JÓ SZELET!", 150, 22, 11, "#fff", "rgba(80,40,10,.55)");
                }) }
        };
        /* @@2D-END */

        /* =================================================================== A FELHŐK HÁZA BERENDEZÉSE (3D) */
        public static readonly ChState CH = new ChState();

        public static THREE.Mesh chPlane(THREE.Object3D G, THREE.Texture tex, double w, double h, double x, double y, double z, double ry = 0)
        {
            var m = mesh(new THREE.PlaneGeometry(w, h), basic(new THREE.MatParams { map = tex }), G); m.position.set(x, y, z); m.rotation.y = or_(ry, 0.0); return m;
        }

        /* keretezett kép (fa keret + üveg hatás) */
        public static THREE.Group chFramed(THREE.Object3D G, THREE.Texture tex, double w, double h, double x, double y, double z, double ry = 0, string frameCol = null)
        {
            var g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = or_(ry, 0.0); G.add(g); var fm = std(new THREE.MatParams { color = or_(frameCol, "#3a2414"), roughness = .5 });
            new List<double[]> { new[] { 0, h / 2 + .03, w + .1, .06 }, new[] { 0, -h / 2 - .03, w + .1, .06 }, new[] { -w / 2 - .03, 0, .06, h }, new[] { w / 2 + .03, 0, .06, h } }.forEach(e => mesh(new THREE.BoxGeometry(e[2], e[3], .04).translate(e[0], e[1], .01), fm, g));
            var p = mesh(new THREE.PlaneGeometry(w, h), basic(new THREE.MatParams { map = tex }), g); p.position.z = .012; return g;
        }
        /* réz műszer (kerek számlap, réz perem, üveg) */

        // ------------------------------------------------------------------ fájlszintű utasítások
        static void Load_05v_1()
        {
            try { LX["vih"] = LX_VIH.map((o) => new LxLesson { s = o.str("s"), t = o.str("t"), say = o.str("say"), d = o.Get<Action<Canvas2D, double>>("d") }); } catch (Exception e) { console.warn("vih-leckék", e); }
            /* a vitorlásiskola Mentés-részébe is bekerül a két porzó víz lecke (a tulajdonos: „a biztonságnál … ha felborult a hajó, azt ne hagyjuk el”) */
            try
            {
                int k = LESSONS.findIndex((q) => new RegExp("felborult", "i").test(q.t));
                // BR2-TODO: a Lesson osztályon nincs vihPermet jelző – a már beszúrt permet-leckét a „say” szövege azonosítja (egyenértékű ellenőrzés).
                string sayA = LX_VIH[9].str("say"), sayB = LX_VIH[10].str("say");
                if (k >= 0 && !LESSONS.some((q) => q.say == sayA || q.say == sayB))
                {
                    var a = new Lesson { s = "Mentés", t = LX_VIH[9].str("t"), say = sayA, d = LX_VIH[9].Get<Action<Canvas2D, double>>("d") };
                    var b = new Lesson { s = "Mentés", t = LX_VIH[10].str("t"), say = sayB, d = LX_VIH[10].Get<Action<Canvas2D, double>>("d") };
                    LESSONS.splice<Lesson>(k + 1, 0, a, b);
                }
            }
            catch (Exception e) { console.warn("permet-leckék", e); }
        }

        static void Load_05v()
        {
            Load_05v_1();
            Load_05v_2();
        }

        // ------------------------------------------------------------------ típusok
        /// CLD ({ cache: Map, PX }).
        public sealed class CldState : JsObj { public Dictionary<string, HtmlElement> cache = new Dictionary<string, HtmlElement>(); public double PX = 3.4; }
        /// cBody beállításai ({ hi, lo, top, base, k }).
        public sealed class CldBodyOpt : JsObj { public double[] hi, lo; public double? top, @base, k; }
        /// VH ({ bg: Map }).
        public sealed class VhState : JsObj { public Dictionary<string, HtmlElement> bg = new Dictionary<string, HtmlElement>(); }
        /// CH ({ anim: [], lamps: [] }).
        public sealed class ChState : JsObj { public List<Action<double>> anim = new List<Action<double>>(); public List<JsObj> lamps = new List<JsObj>(); }
    }
}
