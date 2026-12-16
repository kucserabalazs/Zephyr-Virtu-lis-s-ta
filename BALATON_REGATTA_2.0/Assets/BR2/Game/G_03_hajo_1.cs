// FILE: Assets/BR2/Game/G_03_hajo_1.cs
// BALATON REGATTA 2.0 – 03-hajo.js, 1. darab (eredeti sorok: 1–774).
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* ------------------------------------------------------------------ TEXTÚRÁK a hajóhoz */
        public static readonly Dictionary<string, THREE.Texture> TEXC = new Dictionary<string, THREE.Texture>();

        public static THREE.Texture teakTex()
        {
            return TEXC.get("teak") ?? (TEXC["teak"] = canvasTex(512, 512, (g, w, h) =>
            {
                for (int i = 0; i < 12; i++)
                {
                    double y = i * h / 12, c = 120 + rand() * 30;
                    g.fillStyle = $"rgb({Js.str(c + 40)},{Js.str(c - 5)},{Js.str(c - 50)})"; g.fillRect(0, y, w, h / 12);
                    for (int k = 0; k < 40; k++) { g.strokeStyle = $"rgba(70,40,15,{Js.str(.08 + rand() * .12)})"; g.lineWidth = .8 + rand(); g.beginPath(); double yy = y + rand() * h / 12; g.moveTo(0, yy); g.bezierCurveTo(w * .3, yy + rr(-3, 3), w * .6, yy + rr(-3, 3), w, yy + rr(-2, 2)); g.stroke(); }
                    g.fillStyle = "#1c140c"; g.fillRect(0, y + h / 12 - 4, w, 4);   /* fekete tömítőcsík a deszkák között */
                }
            }, JsObj.of("repeat", new List<double> { 1, 1 })));
        }

        public static THREE.Texture nonslipTex()
        {
            return TEXC.get("ns") ?? (TEXC["ns"] = canvasTex(256, 256, (g, w, h) =>
            {
                g.fillStyle = "#e9eaea"; g.fillRect(0, 0, w, h);
                g.fillStyle = "rgba(150,155,160,.35)";
                for (double y = 0; y < h; y += 8) for (double x = ((y / 8) % 2 != 0) ? 4 : 0; x < w; x += 8) { g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + 4, y); g.lineTo(x + 8, y + 4); g.lineTo(x + 4, y + 8); g.fill(); }
            }, JsObj.of("repeat", new List<double> { 6, 6 })));
        }

        public static THREE.Texture sailTex(JsObj o)
        {
            string key = "s" + Js.str(o["num"]) + Js.str(o["main"]) + (Js.truthy(o["win"]) ? "w" : "") + (Js.truthy(o["sailName"]) ? Js.str(o["sailName"]) : "");
            return TEXC.get(key) ?? (TEXC[key] = canvasTex(1024, 1024, (g, w, h) =>
            {
                g.fillStyle = o.str("main"); g.fillRect(0, 0, w, h);
                /* vízszintes panelvarratok, finom szövet */
                for (int k = 1; k < 14; k++) { g.strokeStyle = "rgba(0,0,0,.09)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, k * h / 14); g.lineTo(w, k * h / 14 + 6); g.stroke(); }
                for (int k = 0; k < 2200; k++) { g.fillStyle = $"rgba(0,0,0,{Js.str(rand() * .025)})"; g.fillRect(rand() * w, rand() * h, 2, 2); }
                /* lécek (battens) */
                g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 7; foreach (var v in new[] { .24, .46, .66, .84 }) { g.beginPath(); g.moveTo(w * .55, h * (1 - v)); g.lineTo(w, h * (1 - v) + 4); g.stroke(); }
                /* vitorlaszám és osztályjel */
                g.fillStyle = or_(o.str("numCol"), "#1b2c5e"); g.font = "900 120px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
                g.fillText(Js.str(o["num"]), w * .48, h * .40);
                if (Js.truthy(o["logo"])) { g.font = "900 72px Georgia, serif"; g.fillStyle = new RegExp("^#(d|e|c)[0-9a-f]1|^#d61f26", "i").test(o.str("main")) ? "#ffffff" : "#c62828"; g.fillText(Js.str(o["logo"]), w * .48, h * .58); }
                g.font = "800 64px system-ui"; g.fillStyle = or_(o.str("numCol"), "#1b2c5e"); g.fillText(Js.truthy(o["cls"]) ? Js.str(o["cls"]) : "R27", w * .5, h * .2);
                if (Js.truthy(o["sailName"])) { string nm = Js.str(o["sailName"]).toUpperCase().slice(0, 16); double fs = 130; g.font = $"900 {Js.str(fs)}px system-ui, sans-serif"; while (g.measureText(nm).width > w * .62 && fs > 40) { fs -= 5; g.font = $"900 {Js.str(fs)}px system-ui, sans-serif"; } g.lineWidth = 12; g.strokeStyle = "rgba(0,0,0,.35)"; g.strokeText(nm, w * .5, h * .74); g.fillStyle = "#ffffff"; g.fillText(nm, w * .5, h * .74); }   /* 2026-11-14: a játékos neve a grószon */
                if (Js.truthy(o["win"])) sailDetail(g, w, h, true);   /* 2026-11-12 09:37 (tulajdonos): a grósz elég magasan van, oda nem kell ablak */
            }));
        }

        /* 2026-11-12 08:52 (tulajdonos, hangban: „a versenyvitorlák alsó részébe átlátszó ablakot varrnak, hogy a kormányos kilásson a hajó elé; túl nagy nem lehet, mert gyengíti
           a vitorlát; két részletben legyen bevarrva, élethűen – a grószba és a fockba is”). A valódi vitorlákon az ablak az alsó panelekben, a varratok KÖZÖTT ül, több
           szegmensben, átlátszó fóliából, körben rávarrt szegőszalaggal (kb. 45 cm magas, 1,2 m hosszú). Itt: két egymás melletti fóliamező az alsó panelben, köztük
           függőleges varratszalag; a fólia majdnem teljesen átlátszó, halvány kékes csillogással; körben fehér szegőszalag cikkcakk-öltéssel. */
        /* 2026-11-12 09:13 (tulajdonos: „a grósz és a fock legyen legalább annyira kidolgozott, mint a spinakker – makettszerű, részletes”): vitorlakészítői részletek a vásznon –
           sugaras sarokerősítések (fej, nyak, szkótasarok), élszalagok, lécsebek végsapkával, reffsorok kauszokkal, trimmcsíkok, jelzőszál-ablakok. */
        public static void sailDetail(Canvas2D g, double w, double h, bool main)
        {
            double k = w / 1024;
            void fan(double x, double y, double a0, double a1, double R, int n)
            {
                for (int i = 0; i <= n; i++) { double a = a0 + (a1 - a0) * i / n; g.strokeStyle = "rgba(0,0,0,.13)"; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(x, y); g.lineTo(x + JsMath.cos(a) * R, y + JsMath.sin(a) * R); g.stroke(); }
                g.fillStyle = "rgba(255,255,255,.10)"; g.beginPath(); g.moveTo(x, y); g.arc(x, y, R, JsMath.min(a0, a1), JsMath.max(a0, a1)); g.closePath(); g.fill(); g.strokeStyle = "rgba(0,0,0,.2)"; g.lineWidth = 3 * k; g.beginPath(); g.arc(x, y, R, JsMath.min(a0, a1), JsMath.max(a0, a1)); g.stroke();
                g.fillStyle = "#c9ced4"; g.beginPath(); g.arc(x + JsMath.cos((a0 + a1) / 2) * 34 * k, y + JsMath.sin((a0 + a1) / 2) * 34 * k, 13 * k, 0, TAU); g.fill(); g.fillStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.arc(x + JsMath.cos((a0 + a1) / 2) * 34 * k, y + JsMath.sin((a0 + a1) / 2) * 34 * k, 6 * k, 0, TAU); g.fill();
            }
            /* sarokerősítések: nyak (bal alsó), szkótasarok (jobb alsó), fej (fent) */
            fan(0, h, -JsMath.PI / 2, 0, 190 * k, 9); fan(w, h, -JsMath.PI, -JsMath.PI / 2, 210 * k, 9); fan(main ? w * .06 : 0, 0, 0, JsMath.PI / 2, 170 * k, 8);
            /* élszalagok: belépő él (árbocsín / előstag), hátsó él, alsó él */
            g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(0, 0, 13 * k, h); g.fillStyle = "rgba(0,0,0,.16)"; g.fillRect(13 * k, 0, 2 * k, h);
            g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(w - 12 * k, 0, 12 * k, h); g.fillRect(0, h - 10 * k, w, 10 * k);
            for (double y = 30 * k; y < h; y += 46 * k) { g.fillStyle = "rgba(40,44,52,.5)"; g.fillRect(3 * k, y, 7 * k, 14 * k); }   /* csúszkák / lovasok az élen */
            /* trimmcsíkok (draft stripes) */
            foreach (var v in new[] { .3, .52, .74 }) { g.strokeStyle = "rgba(15,20,30,.55)"; g.lineWidth = 7 * k; g.beginPath(); g.moveTo(w * .06, h * (1 - v)); g.quadraticCurveTo(w * .4, h * (1 - v) - 10 * k, w * (main ? .86 : .9), h * (1 - v) + 4 * k); g.stroke(); }
            if (main)
            {
                /* lécsebek: teljes hosszú felső lécek, végükön feszítősapka */
                var bv = new[] { .24, .46, .66, .84 };
                for (int i = 0; i < bv.Length; i++)
                {
                    double v = bv[i], y = h * (1 - v), x0 = w * (i > 1 ? .04 : .5); g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(x0, y - 9 * k, w - x0, 18 * k); g.strokeStyle = "rgba(0,0,0,.28)"; g.lineWidth = 2 * k; g.strokeRect(x0, y - 9 * k, w - x0, 18 * k);
                    g.fillStyle = "#20242b"; g.fillRect(w - 30 * k, y - 13 * k, 30 * k, 26 * k); if (i > 1) g.fillRect(x0 - 4 * k, y - 12 * k, 22 * k, 24 * k);
                }
                /* két reffsor: erősítősáv, kauszok, reffkötélkék */
                foreach (var v in new[] { .2, .34 })
                {
                    double y = h * (1 - v); g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(0, y - 12 * k, w, 24 * k); g.strokeStyle = "rgba(0,0,0,.16)"; g.lineWidth = 2 * k; g.strokeRect(0, y - 12 * k, w, 24 * k);
                    for (double x = w * .1; x < w * .95; x += w * .105) { g.fillStyle = "#c9ced4"; g.beginPath(); g.arc(x, y, 7 * k, 0, TAU); g.fill(); g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.arc(x, y, 3.2 * k, 0, TAU); g.fill(); g.strokeStyle = "rgba(245,245,240,.85)"; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(x, y + 6 * k); g.lineTo(x - 3 * k, y + 40 * k); g.stroke(); }
                    foreach (var (x, yy) in new[] { (20 * k, y), (w - 26 * k, y) }) { g.fillStyle = "#c9ced4"; g.beginPath(); g.arc(x, yy, 13 * k, 0, TAU); g.fill(); g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.arc(x, yy, 6 * k, 0, TAU); g.fill(); }
                }
                /* vitorlakészítő-címke a nyaknál */
                g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(w * .05, h * .905, 120 * k, 40 * k); g.fillStyle = "#16306b"; g.font = $"800 {Js.str(22 * k)}px system-ui"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("ZEPHYR", w * .05 + 10 * k, h * .905 + 21 * k);
            }
            else
            {
                /* jelzőszál-ablakok a belépő él mögött (itt látszanak a szél alatti szálak) */
                foreach (var v in new[] { .3, .5, .7 })
                {
                    double x = w * .1, y = h * (1 - v); g.save(); g.beginPath(); g.ellipse(x, y, 34 * k, 16 * k, 0, 0, TAU); g.clip(); g.clearRect(x - 36 * k, y - 18 * k, 72 * k, 36 * k); g.fillStyle = "rgba(210,235,250,.12)"; g.fillRect(x - 36 * k, y - 18 * k, 72 * k, 36 * k); g.restore();
                    g.strokeStyle = "rgba(250,250,246,.95)"; g.lineWidth = 5 * k; g.beginPath(); g.ellipse(x, y, 34 * k, 16 * k, 0, 0, TAU); g.stroke();
                }
            }
        }

        public static void sailWindow(Canvas2D g, double w, double h, IList<double[]> cols, double v0, double v1, double tape)
        {
            double y1 = h * (1 - v0), y0 = h * (1 - v1), sk = h * .006;
            for (int k = 0; k < cols.Count; k++)
            {
                double u0 = cols[k][0], u1 = cols[k][1];
                double x0 = w * u0, x1 = w * u1, r = tape * 1.6;
                void path() { g.beginPath(); g.moveTo(x0 + r, y0 + sk * k); g.lineTo(x1 - r, y0 + sk * (k + 1)); g.quadraticCurveTo(x1, y0 + sk * (k + 1), x1, y0 + sk * (k + 1) + r); g.lineTo(x1, y1 + sk * (k + 1) - r); g.quadraticCurveTo(x1, y1 + sk * (k + 1), x1 - r, y1 + sk * (k + 1)); g.lineTo(x0 + r, y1 + sk * k); g.quadraticCurveTo(x0, y1 + sk * k, x0, y1 + sk * k - r); g.lineTo(x0, y0 + sk * k + r); g.quadraticCurveTo(x0, y0 + sk * k, x0 + r, y0 + sk * k); g.closePath(); }
                g.save(); path(); g.clip(); g.clearRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + sk * 3 + 4);
                g.fillStyle = "rgba(205,232,248,.10)"; g.fillRect(x0, y0, x1 - x0, y1 - y0 + sk * 3);
                var gl = g.createLinearGradient(x0, y0, x1, y1); gl.addColorStop(0, "rgba(255,255,255,0)"); gl.addColorStop(.42, "rgba(255,255,255,.16)"); gl.addColorStop(.5, "rgba(255,255,255,0)"); gl.addColorStop(.78, "rgba(255,255,255,.09)"); gl.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gl; g.fillRect(x0, y0, x1 - x0, y1 - y0 + sk * 3); g.restore();
                path(); g.strokeStyle = "rgba(250,250,246,.97)"; g.lineWidth = tape; g.stroke();
                path(); g.strokeStyle = "rgba(60,66,78,.75)"; g.lineWidth = JsMath.max(1.5, tape * .16); g.setLineDash(tape * .5, tape * .45); g.stroke(); g.setLineDash();
            }
        }

        public static THREE.Texture jibTex(JsObj o)
        {
            string key = "j" + Js.str(o["jib"]) + (Js.truthy(o["win"]) ? "w" : "");
            return TEXC.get(key) ?? (TEXC[key] = canvasTex(512, 512, (g, w, h) =>
            {
                g.fillStyle = o.str("jib"); g.fillRect(0, 0, w, h);
                for (int k = 1; k < 9; k++) { g.strokeStyle = "rgba(0,0,0,.1)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, k * h / 9); g.lineTo(w, k * h / 9 - 10); g.stroke(); }
                /* UV-védőcsík az achterliken és az alsó élen */
                g.fillStyle = or_(o.str("uv"), "rgba(40,48,60,.85)"); g.fillRect(w - 26, 0, 26, h); g.fillRect(0, h - 22, w, 22);
                if (Js.truthy(o["win"])) { sailDetail(g, w, h, false); sailWindow(g, w, h, new List<double[]> { new[] { .035, .335 }, new[] { .345, .645 }, new[] { .655, .945 } }, .05, .185, 7); }   /* 2026-11-12 09:40 (tulajdonos): a fock TELJES alsó sávja átlátszó, három szegmensben, körben szegve */   /* 2026-11-12 09:37 (tulajdonos): az ablak a fock LEGALSÓ részén legyen, ott segíti a kilátást */
            }));
        }

        public static THREE.Texture spinTex(List<string> cols)
        {
            string key = "sp" + cols.join();
            return TEXC.get(key) ?? (TEXC[key] = canvasTex(512, 512, (g, w, h) =>
            {
                cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / cols.Count, w, h / cols.Count + 1); });
                g.strokeStyle = "rgba(0,0,0,.12)"; for (int k = 0; k < 16; k++) { g.beginPath(); g.moveTo(k * w / 16, 0); g.lineTo(k * w / 16, h); g.stroke(); }
            }));
        }

        /* 2026-11-12 01:34 – DÍSZSPINAKKER (tulajdonos: „csodálatos Zephyres vagy nemzeti színű, vagy mindkettő”): piros–fehér–zöld sávok, a fehér mezőben a Zephyr-logó,
           háromsugaras (tri-radial) szabásvonalakkal, sötétkék szegőcsíkokkal. A vászon teteje a vitorla csúcsa. */
        public static THREE.Texture spinArtTex(string logo)
        {
            var cv = document.createElement("canvas"); cv.width = cv.height = 1024; var g = cv.getContext("2d"); double w = 1024, h = 1024; var tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; W.disposables.push(tex);
            void paint(HtmlElement img)
            {
                g.fillStyle = "#fbfbf6"; g.fillRect(0, 0, w, h);
                var rg = g.createLinearGradient(0, 0, 0, h * .33); rg.addColorStop(0, "#b3141d"); rg.addColorStop(1, "#e2232d"); g.fillStyle = rg; g.fillRect(0, 0, w, h * .33);
                var gg = g.createLinearGradient(0, h * .72, 0, h); gg.addColorStop(0, "#2f9a55"); gg.addColorStop(1, "#1d7a41"); g.fillStyle = gg; g.fillRect(0, h * .72, w, h * .28);
                g.fillStyle = "#141d4d"; g.fillRect(0, h * .33 - 7, w, 14); g.fillRect(0, h * .72 - 7, w, 14); g.fillRect(0, h - 16, w, 16); g.fillRect(0, 0, 12, h); g.fillRect(w - 12, 0, 12, h);
                if (img != null) { double iw = w * .74, ih = iw * img.height / img.width, ih2 = JsMath.min(ih, h * .33); g.save(); g.translate(w, 0); g.scale(-1, 1); g.drawImage(img, (w - iw * ih2 / ih) / 2, h * .525 - ih2 / 2, iw * ih2 / ih, ih2); g.restore(); }   /* tükrözve: a KORMÁNYTÓL (a vitorla háta felől) nézve olvasható a felirat */
                /* szabásvonalak: a csúcsból, a két alsó sarokból sugarasan, középen vízszintes panelek */
                g.strokeStyle = "rgba(20,30,60,.16)"; g.lineWidth = 2;
                for (int k = 0; k <= 12; k++) { g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(k * w / 12, h * .36); g.stroke(); }
                for (int k = 1; k <= 7; k++) { g.beginPath(); g.moveTo(0, h); g.lineTo(k * w / 16, h * .68); g.stroke(); g.beginPath(); g.moveTo(w, h); g.lineTo(w - k * w / 16, h * .68); g.stroke(); }
                for (int k = 0; k < 6; k++) { double y = h * (.39 + k * .055); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
                /* finom szövetfény */
                var sh = g.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, "rgba(0,0,0,.10)"); sh.addColorStop(.5, "rgba(255,255,255,.06)"); sh.addColorStop(1, "rgba(0,0,0,.10)"); g.fillStyle = sh; g.fillRect(0, 0, w, h);
                tex.needsUpdate = true;
            }
            paint(null);
            if (Js.truthy(logo)) { var im = new Image(); im.onload = () => paint(im); im.src = logo; }
            return tex;
        }

        public static THREE.Texture nameTex(string name, string col)
        {
            return canvasTex(1024, 192, (g, w, h) =>
            {
                g.clearRect(0, 0, w, h); g.font = "italic 900 130px Georgia, 'Times New Roman', serif"; g.textAlign = "center"; g.textBaseline = "middle";
                g.lineWidth = 8; g.strokeStyle = "rgba(255,255,255,.9)"; g.strokeText(name, w / 2, h / 2 + 6); g.fillStyle = or_(col, "#0b2f5e"); g.fillText(name, w / 2, h / 2 + 6);
            });
        }

        /* ------------------------------------------------------------------ VITORLÁS (Raptor 27-szerű túra-versenyhajó), eljárásosan modellezve
           helyi koordináták: +z orr, +x jobb (starboard), +y fel; vízvonal y=0 */
        public static readonly HullDims HULL = new HullDims { L = 8.2, B = 2.7 };

        public static HullSec hullShape(double u)
        {   /* u: 0 = tükör (tat), 1 = orr */
            double hb = HULL.B / 2 * (u < .56 ? .84 + .16 * JsMath.sin(u / .56 * JsMath.PI / 2) : JsMath.pow(JsMath.cos((u - .56) / .44 * JsMath.PI / 2), .78));
            double sheer = .70 + .17 * JsMath.pow(u, 1.8);
            double depth = .08 + .44 * JsMath.pow(JsMath.sin(JsMath.PI * clamp(u * .98 + .02, 0, 1)), .65);
            return new HullSec { hb = hb, sheer = sheer, depth = depth, z = -HULL.L / 2 + u * HULL.L };
        }

        public static double[] hullPoint(double u, double th, double side)
        {   /* th: 0 = fenék közepe, 1 = fedélzetél */
            var s = hullShape(u);
            /* modern versenyhajó-szelvény: hátul széles, lapos fenék és kemény „áll” (chine), elöl éles V – a sziluett így karcsú és dinamikus */
            double e = .3 + .42 * JsMath.pow(u, 1.5), pw = 2.7 - 1.1 * u;
            double x = side * s.hb * JsMath.pow(JsMath.sin(th * JsMath.PI / 2), e) * (1 + .025 * JsMath.sin(th * JsMath.PI) * u);   /* elöl enyhe kihajlás a perem alatt */
            double y = -s.depth + (s.depth + s.sheer) * JsMath.pow(th, pw);
            return new[] { x, y, s.z };
        }

        /* a hajótest festése textúrából (éles csíkok): vízszintesen a magasság (vízvonal-sávok), függőlegesen a peremtől mért távolság (peremcsíkok) */
        public static THREE.Texture hullTex(JsObj o)
        {
            string key = "h" + Js.str(o["hull"]) + Js.str(o["boot"]) + Js.str(o["stripe"]);
            return TEXC.get(key) ?? (TEXC[key] = canvasTex(512, 512, (g, w, h) =>
            {
                double Y(double y) => (y + .7) / 1.8 * w; double D(double d) => d / 1.4 * h;   /* x: magasság −0.7…1.1 m; y: a peremtől lefelé 0…1.4 m */
                g.fillStyle = o.str("hull"); g.fillRect(0, 0, w, h);
                g.fillStyle = o.str("stripe"); g.fillRect(0, D(.06), w, D(.07) - D(.06) + D(.045));   /* széles peremcsík */
                g.fillStyle = o.str("stripe"); g.fillRect(0, D(.155), w, JsMath.max(2, D(.012)));   /* vékony kísérőcsík */
                g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(0, D(.06) - 1, w, 2);
                g.fillStyle = "#1a2236"; g.fillRect(0, 0, Y(-.015), h);   /* algagátló festés a vízvonal alatt */
                g.fillStyle = o.str("boot"); g.fillRect(Y(-.015), 0, Y(.075) - Y(-.015), h);   /* vízvonalcsík */
                g.fillStyle = "rgba(255,255,255,.7)"; g.fillRect(Y(.075), 0, 2, h);
            }, JsObj.of("repeat", new List<double> { 1, 1 })));
        }

        public static THREE.BufferGeometry buildHull(JsObj o)
        {
            int NU = 72, NT = 26; var pos = new List<double>(); var col = new List<double>(); var idx = new List<int>(); var uvs = new List<double>();
            THREE.Color cHull = new THREE.Color(o.str("hull")), cBoot = new THREE.Color(o.str("boot")), cAF = new THREE.Color("#1a2236"), cStripe = new THREE.Color(o.str("stripe"));
            THREE.Color colorAt(double y, double sheer) => y < -.01 ? cAF : y < .09 ? cBoot : (y > sheer - .1 && y < sheer - .045 ? cStripe : cHull);
            foreach (var side in new[] { -1, 1 })
            {
                int bse = pos.Count / 3;
                for (int i = 0; i <= NU; i++) { double u = (double)i / NU; for (int j = 0; j <= NT; j++) { var p = hullPoint(u, (double)j / NT, side); pos.AddRange(p); var c = colorAt(p[1], hullShape(u).sheer); col.push(c.r, c.g, c.b); uvs.push((p[1] + .7) / 1.8, 1 - (hullShape(u).sheer - p[1]) / 1.4); } }
                for (int i = 0; i < NU; i++) for (int j = 0; j < NT; j++)
                {
                    int a = bse + i * (NT + 1) + j, b = a + 1, c = a + NT + 1, d = c + 1;
                    if (side > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
                }
            }
            /* tükör (tatfal): a két oldal u=0 szelvénye közötti lap */
            int tb = pos.Count / 3; var s0 = hullShape(0);
            for (int j = 0; j <= NT; j++) { var p = hullPoint(0, (double)j / NT, -1); pos.AddRange(p); var q = hullPoint(0, (double)j / NT, 1); pos.AddRange(q); var c = colorAt(p[1], s0.sheer); col.push(c.r, c.g, c.b, c.r, c.g, c.b); double uu = (p[1] + .7) / 1.8, vv = 1 - (s0.sheer - p[1]) / 1.4; uvs.push(uu, vv, uu, vv); }
            for (int j = 0; j < NT; j++) { int a = tb + j * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); }
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
            W.disposables.push(g); return g;
        }

        /* fedélzet: elöl teljes szélességű, a kokpitnál csak az oldalfedélzetek; enyhe domborulat */
        public static readonly CockpitDims CK = new CockpitDims { u0 = .02, u1 = .335, w = 1.52, sole = .30, seat = .66 };

        public static THREE.BufferGeometry buildDeck(object detail, bool lng)
        {
            int NU = 34, NX = 10; var pos = new List<double>(); var uv = new List<double>(); var idx = new List<int>();
            void push(double x, double y, double z) { pos.push(x, y, z); if (lng) uv.push(z / 1.2, x / .7); else uv.push(x / 1.2, z / 1.2); }   /* lng: hosszanti tíkdeszkák */
            void strip(double u0, double u1, Func<HullSec, double> xa, Func<HullSec, double> xb)
            {   /* xa, xb: a fedélzet keresztirányú tartománya (−1..1 a félszélesség arányában vagy abszolút) */
                for (int i = 0; i <= NU; i++)
                {
                    double u = u0 + (u1 - u0) * i / NU; var s = hullShape(u);
                    for (int j = 0; j <= NX; j++) { double f = (double)j / NX; double x = xa(s) + (xb(s) - xa(s)) * f; x = clamp(x, -s.hb, s.hb); double camber = .07 * (1 - JsMath.pow(x / JsMath.max(s.hb, .01), 2)); push(x, s.sheer + camber, s.z); }
                }
                int b0 = pos.Count / 3 - (NU + 1) * (NX + 1);
                for (int i = 0; i < NU; i++) for (int j = 0; j < NX; j++) { int a = b0 + i * (NX + 1) + j, b = a + 1, c = a + NX + 1, d = c + 1; idx.push(a, c, b, b, c, d); }   /* 2026-11-11: a körüljárás megfordítva – a fedélzet eddig lefelé nézett (felülről nem látszott) */
            }
            double hw = CK.w / 2;
            if (Js.truthy(detail))
            {
                strip(CK.u1, 1, (s) => -s.hb, (s) => s.hb);
                strip(0, CK.u1, (s) => -s.hb, (s) => -hw);
                strip(0, CK.u1, (s) => hw, (s) => s.hb);
            }
            else strip(0, 1, (s) => -s.hb, (s) => s.hb);
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
            W.disposables.push(g); return g;
        }

        /* vitorlafelület (rács) – minden képkockában újraszámolva */
        public static THREE.BufferGeometry sailGeom(int nu, int nv)
        {
            var g = new THREE.BufferGeometry(); int n = (nu + 1) * (nv + 1);
            g.setAttribute("position", new THREE.BufferAttribute(new float[n * 3], 3));
            var uv = new float[n * 2]; for (int j = 0; j <= nv; j++) for (int i = 0; i <= nu; i++) { int k = j * (nu + 1) + i; uv[k * 2] = (float)((double)i / nu); uv[k * 2 + 1] = (float)((double)j / nv); }
            g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
            var idx = new List<int>(); for (int j = 0; j < nv; j++) for (int i = 0; i < nu; i++) { int a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
            g.setIndex(idx); g.userData = new JsObj { { "nu", nu }, { "nv", nv } }; W.disposables.push(g); return g;
        }

        public static readonly THREE.Vector3 _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3(), _p = new THREE.Vector3();
        /* részlet-LOD: a messziről már pixelnyinél is kisebb alkatrészek (csörlők, fejek, sapkák, kötélzet-szerelvények) nem rajzolódnak –
           egy hajó ~49 rajzhívásából távolról ~12 marad. Csak a láthatóságot kapcsolja; amit más rejtett el, azt nem hozza vissza. */
        public static readonly THREE.Vector3 _lodV = new THREE.Vector3(), _lodC = new THREE.Vector3(), _lodS = new THREE.Vector3();

        public static List<LodItem> lodInit(THREE.Object3D g)
        {
            var L = new List<LodItem>(); g.traverse((o) => { if (!o.isMesh || o.geometry == null) return; if (o.geometry.boundingSphere == null) o.geometry.computeBoundingSphere(); double r = o.geometry.boundingSphere.radius * JsMath.max(o.scale.x, o.scale.y, o.scale.z); if (r < .45) L.push(new LodItem { o = o, r = r, hid = false }); });
            g.userData["lod"] = L; return L;
        }

        public static void lodApply(THREE.Object3D g, THREE.Object3D camObj)
        {
            var L = (g.userData["lod"] as List<LodItem>) ?? lodInit(g); if (camObj == null) return;
            g.getWorldPosition(_lodV); g.getWorldScale(_lodS); camObj.getWorldPosition(_lodC);
            double k = _lodS.x / JsMath.max(.05, _lodV.distanceTo(_lodC));
            for (int i = 0; i < L.Count; i++) { var p = L[i]; bool show = p.r * k > .0035; if (!show && p.o.visible) { p.o.visible = false; p.hid = true; } else if (show && p.hid) { p.o.visible = true; p.hid = false; } }
        }

        public static void sailShade(THREE.BufferGeometry g)
        {   /* a vitorla domborulata szerinti lágy árnyalás (kétoldalas: a normális előjele nem számít) */
            var N = g.attributes.normal; var C = g.attributes.color; if (N == null || C == null) return; var a = C.array;
            for (int i = 0, n = N.count; i < n; i++) { double d = JsMath.abs(N.getX(i) * .52 + N.getY(i) * .35 + N.getZ(i) * .78), L = .8 + .26 * d; a[i * 3] = (float)L; a[i * 3 + 1] = (float)L; a[i * 3 + 2] = (float)(L * 1.02); }
            C.needsUpdate = true;
        }

        public static THREE.Group makeBoat(JsObj o)
        {
            o = JsObject.assign(new JsObj { { "detail", 0.0 }, { "hull", "#eeeeea" }, { "boot", "#1d3a8a" }, { "stripe", "#1d3a8a" }, { "main", "#f4f2ea" }, { "jib", "#efeee6" }, { "num", "HUN 1" }, { "crew", 3.0 }, { "spin", new List<string> { "#e5262f", "#ffffff", "#1f5fa8" } }, { "deckCol", "#e6e7e6" } }, o ?? new JsObj());
            var G = new THREE.Group(); var body = new THREE.Group(); G.add(body);   /* body: dőlés + bólintás */
            /* fényes gélbevonat: lakkréteg (clearcoat), éles festett csíkok */
            var hullMat = new THREE.MeshPhysicalMaterial(new THREE.MatParams { map = hullTex(o), roughness = .3, metalness = 0, clearcoat = 1, clearcoatRoughness = .07, side = THREE.DoubleSide }); W.disposables.push(hullMat);
            hullMat.map.colorSpace = THREE.SRGBColorSpace;
            mesh(buildHull(o), hullMat, body);
            bool vis = !Equals(o["vis"], false);   /* a részletek (kajütablakok, korlát, kokpit, csörlők) minden hajón – a VR-versenyen a saját hajónak külön fedélzete van */
            /* körbefutó tíkfa peremléc és fekete ütközőléc a test peremén */
            {
                List<THREE.Vector3> railPts(double sd, double dx, double dy) { var pts = new List<THREE.Vector3>(); for (int k = 0; k <= 40; k++) { double u = .004 + k / 40.0 * .99; var sh = hullShape(u); pts.push(new THREE.Vector3(sd * (sh.hb + dx), sh.sheer + dy, sh.z)); } return pts; }
                var tm = std(new THREE.MatParams { color = "#9a6a3c", roughness = .5 }); var rb = std(new THREE.MatParams { color = "#1a1d22", roughness = .45 });
                var tg = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var rg = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                foreach (var sd in new[] { -1, 1 }) { var I4 = new THREE.Matrix4(); tg.Add((new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts(sd, -.035, .06)), 60, .022, 6, false), I4)); rg.Add((new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts(sd, .012, -.035)), 60, .03, 6, false), I4)); }
                mesh(mergeGeoms(tg), tm, body); mesh(mergeGeoms(rg), rb, body);
            }
            var deckMat = Js.truthy(o["teakDeck"]) ? std(new THREE.MatParams { map = teakTex(), roughness = .75 }) : std(new THREE.MatParams { color = "#d9dbdb", map = nonslipTex(), roughness = .9 });
            if (!Equals(o["vis"], false)) mesh(buildDeck(Js.truthy(o["detail"]) ? o["detail"] : 1.0, Js.truthy(o["teakDeck"])), deckMat, body);   /* kokpitkivágással; a VR saját hajójának külön fedélzete van */
            var white = std(new THREE.MatParams { color = "#ecece7", roughness = .38 }); var dark = std(new THREE.MatParams { color = "#1d232b", roughness = .4, metalness = .2 });
            var alu = std(new THREE.MatParams { color = "#c9ced4", roughness = .3, metalness = .85 }); var chrome = std(new THREE.MatParams { color = "#e8ecef", roughness = .15, metalness = 1 });
            var wire = std(new THREE.MatParams { color = "#9aa2aa", roughness = .35, metalness = .9 }); var teak = std(new THREE.MatParams { map = teakTex(), roughness = .7 });
            var glass = std(new THREE.MatParams { color = "#20303c", roughness = .08, metalness = .6, transparent = true, opacity = .9 });
            var sM = hullShape(.6); double deckY = sM.sheer + .07;
            /* felépítmény (kajüttető) ablakokkal, kapaszkodókkal */
            var cab = new THREE.Shape(); cab.moveTo(-.95, 0); cab.lineTo(.95, 0); cab.lineTo(.78, .44); cab.lineTo(-.78, .44); cab.closePath();
            var cg = new THREE.ExtrudeGeometry(cab, new THREE.ExtrudeOptions { depth = 2.75, bevelEnabled = true, bevelThickness = .03, bevelSize = .03, bevelSegments = 2 });
            cg.translate(0, 0, -2.75 / 2);
            var cabin = mesh(cg, white, body); cabin.position.set(0, hullShape(.42).sheer + .02, .05);
            double cz0 = -1.33, cz1 = 1.42;
            if (vis)
            {
                foreach (var sd in new[] { -1, 1 })
                {   /* hosszú, sötétített oldalablakok a ferde kajütfalon */
                    var wn = mesh(new THREE.PlaneGeometry(1.75, .16), glass, body);
                    double by = hullShape(.42).sheer + .02, sl = JsMath.atan2(.17, .44);
                    wn.position.set(sd * (.95 - .17 * .55) + sd * .012, by + .24, .1);
                    wn.lookAt(wn.position.x + sd * JsMath.cos(sl), wn.position.y + JsMath.sin(sl), wn.position.z);
                    var wn2 = mesh(new THREE.PlaneGeometry(.42, .14), glass, body); wn2.position.set(sd * .89, by + .25, -.95); wn2.lookAt(wn2.position.x + sd * JsMath.cos(sl), wn2.position.y + JsMath.sin(sl), wn2.position.z);
                }
                /* kapaszkodók a tetőn */
                foreach (var sd in new[] { -1, 1 }) { var hh = mesh(new THREE.BoxGeometry(.04, .05, 1.8), teak, body); hh.position.set(sd * .55, hullShape(.42).sheer + .5, .1); }
                /* csúszótető és lejáró */
                var hatch = mesh(new THREE.BoxGeometry(.72, .06, .8), white, body); hatch.position.set(0, hullShape(.42).sheer + .49, -.85);
                if (Js.truthy(o["detail"])) { var comp = mesh(new THREE.PlaneGeometry(.62, .38), dark, body); comp.position.set(0, CK.sole + .52, cz0 - .002); comp.rotation.y = JsMath.PI; }
                /* elülső tetőablak */
                var fh = mesh(new THREE.BoxGeometry(.5, .04, .5), glass, body); fh.position.set(0, hullShape(.42).sheer + .48, .9);
            }
            /* kokpit: padló, ülések teakkal, peremek, kormányrúd, csörlők */
            var ck = new THREE.Group(); body.add(ck);
            double ckz0 = hullShape(CK.u0).z, ckz1 = hullShape(CK.u1).z, ckL = ckz1 - ckz0;
            if (vis)
            {
                var sole = mesh(new THREE.BoxGeometry(CK.w - .02, .04, ckL), teak, ck); sole.position.set(0, CK.sole, (ckz0 + ckz1) / 2);
                foreach (var sd in new[] { -1, 1 })
                {
                    var seat = mesh(new THREE.BoxGeometry(.44, .05, ckL - .55), teak, ck); seat.position.set(sd * (CK.w / 2 - .22), CK.seat, (ckz0 + ckz1) / 2 + .2);
                    var front = mesh(new THREE.BoxGeometry(.04, CK.seat - CK.sole, ckL - .55), white, ck); front.position.set(sd * (CK.w / 2 - .44), (CK.seat + CK.sole) / 2, (ckz0 + ckz1) / 2 + .2);
                    var wall = mesh(new THREE.BoxGeometry(.05, .74, ckL), white, ck); wall.position.set(sd * (CK.w / 2 + .01), CK.sole + .37 + .1, (ckz0 + ckz1) / 2);
                    var coam = mesh(new THREE.BoxGeometry(.07, .05, ckL * .7), teak, ck); coam.position.set(sd * (CK.w / 2 + .02), hullShape(.2).sheer + .14, (ckz0 + ckz1) / 2 + .35);
                    /* csörlők (két fő génuacsörlő) */
                    double wz = ckz1 - .45; var drum = mesh(new THREE.CylinderGeometry(.075, .095, .14, 24), chrome, ck); drum.position.set(sd * (CK.w / 2 + .14), hullShape(.3).sheer + .16, wz);
                    var topC = mesh(new THREE.CylinderGeometry(.05, .07, .05, 20), dark, ck); topC.position.set(sd * (CK.w / 2 + .14), hullShape(.3).sheer + .255, wz);
                    var cl = mesh(new THREE.BoxGeometry(.04, .03, .16), dark, ck); cl.position.set(sd * (CK.w / 2 + .14), hullShape(.3).sheer + .11, wz - .3);
                }
                var bulk = mesh(new THREE.BoxGeometry(CK.w, .1, .06), teak, ck); bulk.position.set(0, CK.seat + .02, ckz1 - .03);
                /* műszerfal a lejáró mellett (élő adatokkal – a vitorlázásnál frissül) */
                if (Js.truthy(o["detail"]))
                {
                    var it = canvasTex(512, 256, (g, w2, h2) => { g.fillStyle = "#0b0f14"; g.fillRect(0, 0, 512, 256); });
                    var inst = mesh(new THREE.PlaneGeometry(.36, .18), basic(new THREE.MatParams { map = it }), ck); inst.position.set(-.48, CK.sole + .62, cz0 - .004); inst.rotation.y = JsMath.PI;
                    G.userData["instTex"] = it;
                }
                /* iránytű */
                var cmp = mesh(new THREE.SphereGeometry(.06, 20, 12, 0, TAU, 0, JsMath.PI / 2), glass, ck); cmp.position.set(.48, CK.sole + .66, cz0 - .02);
                /* utazósín (traveller) a kokpit elején */
                var trav = mesh(new THREE.BoxGeometry(CK.w + .1, .03, .05), alu, ck); trav.position.set(0, CK.seat + .08, -2.0);
            }
            /* kormányrúd (a vitorlázásnál megfogható) + lapát tengelye */
            var tillerPivot = new THREE.Group(); tillerPivot.position.set(0, hullShape(0).sheer + .02, hullShape(0).z + .28); body.add(tillerPivot);
            if (Js.truthy(o["detail"]))
            {
                var stock = mesh(new THREE.CylinderGeometry(.04, .04, .3, 12), dark, tillerPivot); stock.position.y = -.1;
                var tl = new THREE.Group(); tillerPivot.add(tl);
                /* lakkozott fa kormányrúd, végén fekete markolat, és a csuklós kormányhosszabbító */
                var tbar = mesh(new THREE.CylinderGeometry(.028, .04, 1.3, 14), teak, tl); tbar.rotation.x = JsMath.PI / 2 - .1; tbar.position.set(0, .14, .64);
                var tgrip = mesh(new THREE.CylinderGeometry(.03, .03, .26, 14), dark, tl); tgrip.rotation.x = JsMath.PI / 2 - .1; tgrip.position.set(0, .2, 1.2);
                var ext = rodBetween(new THREE.Vector3(0, .22, 1.27), new THREE.Vector3(0, .62, 1.78), .013, dark, tl);
                var grip = mesh(new THREE.SphereGeometry(.026, 12, 10), dark, tl); grip.position.set(0, .63, 1.79);
                /* a megfogható rész – láthatatlan, nagyobb fogási felület */
                var handle = mesh(new THREE.BoxGeometry(.36, .5, 1.3), basic(new THREE.MatParams { visible = false }), tl); handle.position.set(0, .35, 1.15);
                G.userData["tiller"] = tl; G.userData["tillerHandle"] = handle; G.userData["tillerPivot"] = tillerPivot;
            }
            /* árbóc, salingok, kötélzet */
            double mastZ = .95, mastBase = hullShape(.42).sheer + .46, mastH = 11.2, foreH = mastBase + mastH * .88;
            var mg = new THREE.CylinderGeometry(.055, .07, mastH, 14); mg.translate(0, mastH / 2, 0); mg.scale(1, 1, 1.45);
            var mast = mesh(mg, alu, body); mast.position.set(0, mastBase, mastZ);
            var top = new THREE.Vector3(0, mastBase + mastH, mastZ); double sprY = mastBase + mastH * .52;
            var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
            foreach (var sd in new[] { -1, 1 })
            {
                var tip = new THREE.Vector3(sd * .78, sprY, mastZ - .08);
                parts.Add(rodGeom(new THREE.Vector3(0, sprY, mastZ), tip, .018, 6));
                var chain = new THREE.Vector3(sd * (HULL.B / 2 - .1), hullShape(.6).sheer + .05, mastZ - .2);
                parts.Add(rodGeom(chain, tip, .006, 4)); parts.Add(rodGeom(tip, new THREE.Vector3(sd * .04, foreH, mastZ), .006, 4)); parts.Add(rodGeom(tip, new THREE.Vector3(sd * .03, mastBase + mastH * .5, mastZ), .005, 4));
            }
            var bow = new THREE.Vector3(0, hullShape(1).sheer + .05, HULL.L / 2 - .12); var stern = new THREE.Vector3(0, hullShape(0).sheer + .08, -HULL.L / 2 + .05);
            parts.Add(rodGeom(bow, new THREE.Vector3(0, foreH, mastZ + .05), .007, 4));
            parts.Add(rodGeom(stern, top, .006, 4));
            /* korlátok és oszlopok, orrkorlát, tatlétra */
            if (vis)
            {
                var posts = new List<(THREE.Vector3 b, THREE.Vector3 t, int sd)>();
                for (double u = .06; u <= .88; u += .1) { var s = hullShape(u); foreach (var sd in new[] { -1, 1 }) { var b = new THREE.Vector3(sd * (s.hb - .07), s.sheer + .05, s.z); var t = b.clone(); t.y += .62; posts.Add((b, t, sd)); parts.Add(rodGeom(b, t, .013, 6)); } }
                foreach (var sd in new[] { -1, 1 }) { var ps = posts.filter((p) => p.sd == sd); for (int i = 0; i < ps.Count - 1; i++) { foreach (var hh in new[] { .62, .32 }) parts.Add(rodGeom(ps[i].b.clone().setY(ps[i].b.y + hh), ps[i + 1].b.clone().setY(ps[i + 1].b.y + hh), .004, 4)); } }
                /* orrkorlát (pulpit) */
                var pu = new List<THREE.Vector3>(); for (int k = 0; k <= 8; k++) { double a = -JsMath.PI / 2 + k / 8.0 * JsMath.PI; pu.push(new THREE.Vector3(JsMath.sin(a) * .42, hullShape(.95).sheer + .62, HULL.L / 2 - .55 + JsMath.cos(a) * .28)); }
                for (int k = 0; k < pu.Count - 1; k++) parts.Add(rodGeom(pu[k], pu[k + 1], .014, 6));
                foreach (var sd in new[] { -1, 1 }) parts.Add(rodGeom(new THREE.Vector3(sd * .42, hullShape(.93).sheer + .05, HULL.L / 2 - .55), new THREE.Vector3(sd * .42, hullShape(.93).sheer + .62, HULL.L / 2 - .55), .014, 6));
                /* tatkorlát (pushpit) és fürdőlétra a tatfalon */
                var s0 = hullShape(0.02); var pp = new List<THREE.Vector3>(); for (int k = 0; k <= 6; k++) { double a = k / 6.0; pp.push(new THREE.Vector3((a - .5) * 2 * (s0.hb - .12), s0.sheer + .62, s0.z + .12 + JsMath.sin(a * JsMath.PI) * .05)); }
                for (int k = 0; k < pp.Count - 1; k++) parts.Add(rodGeom(pp[k], pp[k + 1], .014, 6));
                foreach (var sd in new[] { -1, 1 }) parts.Add(rodGeom(new THREE.Vector3(sd * (s0.hb - .12), s0.sheer + .05, s0.z + .15), new THREE.Vector3(sd * (s0.hb - .12), s0.sheer + .62, s0.z + .12), .014, 6));
                double lz = hullShape(0).z - .03; foreach (var lx in new[] { -.16, .16 }) parts.Add(rodGeom(new THREE.Vector3(lx, hullShape(0).sheer + .05, lz), new THREE.Vector3(lx, -.25, lz - .1), .011, 6));
                for (int k = 0; k < 4; k++) { double yy = hullShape(0).sheer - .1 - k * .2; parts.Add(rodGeom(new THREE.Vector3(-.16, yy, lz - k * .025), new THREE.Vector3(.16, yy, lz - k * .025), .012, 6)); }
                /* orrvasalat horgonygörgővel */
                parts.Add(rodGeom(new THREE.Vector3(0, hullShape(1).sheer + .06, HULL.L / 2 - .3), new THREE.Vector3(0, hullShape(1).sheer + .1, HULL.L / 2 + .12), .03, 8));
            }
            mesh(mergeGeoms(parts), wire, body);
            /* bum (forog az árbóc körül) */
            var boomG = new THREE.Group(); boomG.position.set(0, mastBase + .92, mastZ); body.add(boomG);
            var bg = new THREE.CylinderGeometry(.045, .05, 3.45, 14); bg.rotateX(JsMath.PI / 2); bg.scale(1, 1.5, 1); bg.translate(0, 0, -3.45 / 2); mesh(bg, alu, boomG);   /* lekerekített, ovális keresztmetszetű bum */
            { var cap = new THREE.SphereGeometry(.05, 10, 8); cap.scale(1, 1.5, 1); cap.translate(0, 0, -3.45); mesh(cap, alu, boomG); }
            if (Js.truthy(o["detail"])) { var vang = rodBetween(new THREE.Vector3(0, -.85, -.05), new THREE.Vector3(0, -.05, -.85), .01, dark, boomG); }
            /* vitorlák */
            var mainMat = std(new THREE.MatParams { map = sailTex(o), side = THREE.DoubleSide, roughness = .85 });
            var jibMat = std(new THREE.MatParams { map = jibTex(o), side = THREE.DoubleSide, roughness = .85, transparent = Js.truthy(o["win"]) });
            bool FINE = Js.truthy(o["fine"]);   /* a saját (VR) hajó: sűrűbb vászonháló, rugós bum, lécek „átpattanása”, kötelek, jelzőszálak, szélzászló */
            var mainG = FINE ? sailGeom(20, 30) : sailGeom(10, 14); var jibG = FINE ? sailGeom(18, 26) : sailGeom(9, 12);
            var mainM = mesh(mainG, mainMat, body); var jibM = mesh(jibG, jibMat, body);
            mainM.frustumCulled = jibM.frustumCulled = false;
            THREE.Mesh spinM = null; THREE.BufferGeometry spinG = null;
            if (Js.truthy(o["spin"]) && !Js.truthy(o["detail"]))
            {
                var spinList = new List<string>(); if (o["spin"] is System.Collections.IEnumerable en && !(o["spin"] is string)) foreach (var x in en) spinList.Add(Js.str(x));
                spinG = Js.truthy(o["spinArt"]) ? sailGeom(24, 28) : sailGeom(10, 12); spinM = mesh(spinG, std(new THREE.MatParams { map = Js.truthy(o["spinArt"]) ? spinArtTex(o.str("logoImg")) : spinTex(spinList), side = THREE.DoubleSide, roughness = .8 }), body); spinM.visible = false; spinM.frustumCulled = false;
            }
            /* hajónév a tat két oldalán */
            if (Js.truthy(o["name"]))
            {
                var nt = nameTex(o.str("name"), o.str("nameCol"));
                foreach (var sd in new[] { -1, 1 })
                {
                    var s = hullShape(.12); var p = mesh(new THREE.PlaneGeometry(1.25, .24), basic(new THREE.MatParams { map = nt, transparent = true, depthWrite = false }), body);
                    p.position.set(sd * (s.hb + .012), s.sheer - .28, s.z); p.rotation.y = sd * JsMath.PI / 2;
                }
            }
            /* 2026-11-11: a valódi Zephyr – az ORRON kétoldalt a hivatalos logó („Apartman” felirat nélkül), a FARNÁL a lajstromszám */
            if (Js.truthy(o["logoImg"]))
            {
                var lt = new THREE.TextureLoader().load(o.str("logoImg")); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 8; W.disposables.push(lt);
                foreach (var sd in new[] { -1, 1 })
                {
                    double u = .8; var s = hullShape(u); var s2 = hullShape(u + .06); double ang = JsMath.atan2(s2.hb - s.hb, s2.z - s.z);
                    var p = mesh(new THREE.PlaneGeometry(1.25, 1.25 * 489 / 1625), basic(new THREE.MatParams { map = lt, transparent = true, depthWrite = false, side = THREE.DoubleSide }), body); p.userData["noBake"] = true;
                    p.position.set(sd * (s.hb + .02), s.sheer - .42, s.z); p.rotation.y = sd * (JsMath.PI / 2 + ang * (s2.z > s.z ? 1 : -1));
                }
            }
            if (Js.truthy(o["reg"]))
            {
                var rt = nameTex(o.str("reg"), "#111111");
                foreach (var sd in new[] { -1, 1 }) { var s = hullShape(.14); var p = mesh(new THREE.PlaneGeometry(1.0, .19), basic(new THREE.MatParams { map = rt, transparent = true, depthWrite = false }), body); p.position.set(sd * (s.hb + .012), s.sheer - .3, s.z); p.rotation.y = sd * JsMath.PI / 2; }
            }
            /* ================= 2026-11-11 MAKETT-RÉSZLETEK (a valódi Zephyr fotói alapján; minden hajón) ================= */
            if (!Equals(o["extras"], false))
            {
                var I4 = new THREE.Matrix4(); var dk = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var cr = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                (THREE.BufferGeometry, THREE.Matrix4) bx(double w, double h, double d, double x, double y, double z, double ry = 0) { THREE.BufferGeometry g = new THREE.BoxGeometry(w, h, d); if (ry != 0) g.rotateY(ry); g.translate(x, y, z); return (g, I4); }
                (THREE.BufferGeometry, THREE.Matrix4) cyl(double r0, double r1, double h, double x, double y, double z, double seg = 0, double rx = 0) { THREE.BufferGeometry g = new THREE.CylinderGeometry(r0, r1, h, seg != 0 ? seg : 12); if (rx != 0) g.rotateX(rx); g.translate(x, y, z); return (g, I4); }
                /* árbóccsúcs: szélzászló (windex), horgonyfény, URH-antenna, szélmérő kanalak */
                {
                    double ty = top.y, tz = top.z; dk.Add(rodGeom(new THREE.Vector3(0, ty, tz - .05), new THREE.Vector3(0, ty + .32, tz - .05), .006, 5));
                    dk.Add(bx(.012, .05, .34, 0, ty + .33, tz - .12)); dk.Add(bx(.012, .11, .08, 0, ty + .33, tz - .3));
                    dk.Add(rodGeom(new THREE.Vector3(.06, ty, tz + .04), new THREE.Vector3(.06, ty + .85, tz + .04), .004, 4));
                    dk.Add(rodGeom(new THREE.Vector3(0, ty + .02, tz), new THREE.Vector3(0, ty + .05, tz + .34), .006, 5)); dk.Add(rodGeom(new THREE.Vector3(0, ty + .05, tz + .34), new THREE.Vector3(0, ty + .16, tz + .34), .005, 5));
                    for (int k = 0; k < 3; k++) { double a = k * TAU / 3; THREE.BufferGeometry g = new THREE.SphereGeometry(.022, 8, 6); g.translate(JsMath.cos(a) * .06, ty + .17, tz + .34 + JsMath.sin(a) * .06); dk.Add((g, I4)); }
                    var lamp = mesh(new THREE.SphereGeometry(.03, 10, 8), basic(new THREE.MatParams { color = "#fff6d8" }), body); lamp.position.set(-.05, ty + .04, tz); lamp.userData["noBake"] = true;
                    /* radarreflektor és gőzölgőfény az árbócon */
                    { THREE.BufferGeometry g = new THREE.OctahedronGeometry(.09, 0); g.translate(0, mastBase + mastH * .66, mastZ + .13); cr.Add((g, I4)); }
                    dk.Add(bx(.05, .06, .05, 0, mastBase + mastH * .58, mastZ + .1));
                }
                /* lazy bag a bumon (a nagyvitorla zsákja) + lazy jack kötelek */
                if (Js.truthy(o["lazyBag"]))
                {
                    var lb = std(new THREE.MatParams { color = o.str("lazyBag"), roughness = .95 }); var parts2 = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                    foreach (var sd in new[] { -1, 1 }) { THREE.BufferGeometry g = new THREE.BoxGeometry(.018, .15, 3.05); var P = g.attributes.position; for (int i = 0; i < P.count; i++) { if (P.getY(i) > 0) P.setX(i, P.getX(i) + sd * .05); } g.translate(sd * .055, .12, -1.72); g.computeVertexNormals(); parts2.Add((g, I4)); }
                    mesh(mergeGeoms(parts2), lb, boomG);
                    var lj = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); foreach (var sd in new[] { -1, 1 }) { foreach (var z in new[] { -.9, -1.9, -2.9 }) lj.Add(rodGeom(new THREE.Vector3(sd * .11, .25, z), new THREE.Vector3(0, mastH * .56 - .92, -.04), .004, 3)); }
                    mesh(mergeGeoms(lj), wire, boomG);
                }
                if (vis)
                {
                    var sB = hullShape(1); var sS = hullShape(0);
                    /* kikötőbakok (elöl, hátul), kötélvezetők */
                    foreach (var (u, sd) in new[] { (.9, 1), (.9, -1), (.06, 1), (.06, -1), (.5, 1), (.5, -1) }) { var q = hullShape(u); double x = sd * (q.hb - .16), y = q.sheer + .075; cr.Add(bx(.035, .022, .19, x, y + .035, q.z)); cr.Add(bx(.03, .035, .03, x, y + .012, q.z - .045)); cr.Add(bx(.03, .035, .03, x, y + .012, q.z + .045)); }
                    /* rolós orrvitorla dobja és az orrmerevítő profilja */
                    dk.Add(cyl(.075, .075, .05, 0, bow.y + .1, bow.z, 16)); dk.Add(cyl(.05, .05, .1, 0, bow.y + .16, bow.z, 12));
                    /* horgony az orrgörgőn (eke alakú) */
                    {
                        THREE.BufferGeometry g1 = new THREE.BoxGeometry(.03, .03, .55); g1.rotateX(.18); g1.translate(0, sB.sheer + .1, HULL.L / 2 - .05); cr.Add((g1, I4));
                        THREE.BufferGeometry g2 = new THREE.ConeGeometry(.13, .3, 4); g2.rotateX(JsMath.PI / 2 + .5); g2.scale(1, .35, 1); g2.translate(0, sB.sheer - .0, HULL.L / 2 + .2); cr.Add((g2, I4));
                    }
                    /* helyzetfények: piros/zöld az orrkorláton, fehér a tatkorláton */
                    foreach (var (sd, c) in new[] { (-1, "#ff2a2a"), (1, "#22e055") }) { var l = mesh(new THREE.BoxGeometry(.05, .05, .07), basic(new THREE.MatParams { color = c }), body); l.position.set(sd * .2, hullShape(.95).sheer + .62, HULL.L / 2 - .2); l.userData["noBake"] = true; }
                    { var l = mesh(new THREE.BoxGeometry(.06, .05, .04), basic(new THREE.MatParams { color = "#fffbe8" }), body); l.position.set(0, sS.sheer + .62, sS.z + .1); l.userData["noBake"] = true; }
                    /* patkó alakú mentőpatkó a tatkorláton */
                    { var hb = mesh(new THREE.TorusGeometry(.17, .05, 8, 16, JsMath.PI * 1.5), std(new THREE.MatParams { color = "#ff7a1a", roughness = .8 }), body); hb.position.set(-(sS.hb - .1), sS.sheer + .38, sS.z + .5); hb.rotation.set(0, JsMath.PI / 2, JsMath.PI * .75); }
                    /* csörlők és kötélfogók a kajüttetőn, kötélkupacok */
                    {
                        double ct = hullShape(.42).sheer + .02 + .44 + .03;
                        foreach (var sd in new[] { -1, 1 })
                        {
                            cr.Add(cyl(.055, .07, .11, sd * .52, ct + .055, cz0 + .22, 16)); dk.Add(cyl(.04, .05, .035, sd * .52, ct + .125, cz0 + .22, 12));
                            for (int k = 0; k < 3; k++) dk.Add(bx(.035, .04, .12, sd * (.3 + k * .05), ct + .02, cz0 + .52));
                            dk.Add(bx(.3, .012, .012, sd * .38, ct + .012, cz0 + .9));
                        }
                        /* csúszásgátló betétek a tetőn és az előfedélzeten (a Zephyren kék) */
                        if (Js.truthy(o["nsCol"]))
                        {
                            var nm = std(new THREE.MatParams { color = o.str("nsCol"), roughness = .95 }); var ns = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                            foreach (var sd in new[] { -1, 1 }) { THREE.BufferGeometry g = new THREE.BoxGeometry(.5, .008, 1.5); g.translate(sd * .38, ct + .004, .55); ns.Add((g, I4)); }
                            { var q = hullShape(.78); THREE.BufferGeometry g = new THREE.BoxGeometry(q.hb * 1.1, .008, .9); g.translate(0, q.sheer + .078, q.z); ns.Add((g, I4)); }
                            mesh(mergeGeoms(ns), nm, body);
                        }
                    }
                    /* farmotor a tükrön (a valódi Zephyren külmotor van) */
                    if (Js.truthy(o["outboard"]))
                    {
                        var ob = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); double x = .5, z = sS.z - .2, y = sS.sheer;
                        ob.Add(bx(.22, .3, .3, x, y + .12, z)); ob.Add(bx(.1, .75, .12, x, y - .38, z - .02)); ob.Add(bx(.03, .08, .26, x, y - .72, z - .1)); ob.Add(bx(.16, .05, .2, x, y - .05, z + .16));
                        mesh(mergeGeoms(ob), std(new THREE.MatParams { color = "#23272d", roughness = .45 }), body);
                        var cap = mesh(new THREE.BoxGeometry(.225, .05, .305), std(new THREE.MatParams { color = "#c9ccd0", roughness = .4 }), body); cap.position.set(x, y + .25, z);
                        var pr = mesh(new THREE.CylinderGeometry(.09, .09, .015, 10), dark, body); pr.rotation.x = JsMath.PI / 2; pr.position.set(x, y - .72, z - .16);
                    }
                    /* nemzeti lobogó a tatzászlórúdon */
                    if (!Equals(o["flag"], false))
                    {
                        double fx0 = sS.hb - .25, fz0 = sS.z + .1; dk.Add(rodGeom(new THREE.Vector3(fx0, sS.sheer + .1, fz0), new THREE.Vector3(fx0, sS.sheer + 1.25, fz0 - .28), .009, 5));
                        var ft = TEXC.get("flagHU") ?? (TEXC["flagHU"] = canvasTex(96, 64, (g, w, h) => { g.fillStyle = "#ce2939"; g.fillRect(0, 0, w, h / 3); g.fillStyle = "#ffffff"; g.fillRect(0, h / 3, w, h / 3); g.fillStyle = "#477050"; g.fillRect(0, h * 2 / 3, w, h / 3); }));
                        var fg = new THREE.PlaneGeometry(.42, .27, 6, 1); var P = fg.attributes.position; for (int i = 0; i < P.count; i++) P.setZ(i, JsMath.sin(P.getX(i) * 9) * .03);
                        var fl = mesh(fg, basic(new THREE.MatParams { map = ft, side = THREE.DoubleSide }), body); fl.position.set(fx0, sS.sheer + 1.08, fz0 - .47); fl.rotation.y = JsMath.PI / 2; fl.userData["noBake"] = true;
                    }
                }
                if (dk.Count > 0) mesh(mergeGeoms(dk), dark, body); if (cr.Count > 0) mesh(mergeGeoms(cr), chrome, body);
            }
            /* legénység (kikötve ülnek a szél felőli oldalon) */
            var crew = new List<CrewMember>();
            var skin = std(new THREE.MatParams { color = "#d9a988", roughness = .7 });
            /* 2026-11-12 12:14 (tulajdonos: a bábuk legyenek emberszerűek; a versenyzőkön ZEPHYR mellény, piros-fekete és sárga-fekete): minden hajó legénysége
               emberi arányú – fej arccal, fülekkel, változatos haj (rövid / lófarok / sapka), fekete habmellény színes V-betéttel és ZEPHYR felirattal a háton, karok a kötélen,
               két láb térddel és cipővel. A részek anyagonként össze vannak vonva (hajónként kevés rajzolási hívás – a Quest miatt). */
            var zephyrBack = TEXC.get("zb") ?? (TEXC["zb"] = canvasTex(256, 80, (g, w, h) => { g.clearRect(0, 0, 256, 80); g.fillStyle = "#ffffff"; g.font = "italic 900 54px system-ui"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ZEPHYR", 128, 44); }));
            var SKINS = new[] { "#e0b08f", "#c98f6b", "#ecc3a3", "#d6a37e" }; var HAIRS = new[] { "#3a2414", "#15110e", "#c9a55a", "#6b4a2a" };
            double crewN = Js.truthy(o["crew"]) ? Js.num(o["crew"]) : 0;
            for (int k = 0; k < crewN; k++)
            {
                var c = new THREE.Group(); var I = new THREE.Matrix4(); int seed = (int)(k * 7 + (Js.truthy(o["num"]) ? Js.str(o["num"]).Length : 0) + (Js.truthy(o["i"]) ? Js.num(o["i"]) : 0));
                string vcol = Js.truthy(o["crewCol"]) ? o.str("crewCol") : new[] { "#e3262a", "#f2b01e" }[(k + seed) % 2]; var byM = new Dictionary<string, List<(THREE.BufferGeometry, THREE.Matrix4)>>();
                void put(THREE.BufferGeometry geo, string col) { if (!byM.ContainsKey(col)) byM[col] = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); byM[col].Add((geo, I)); }
                string sk = SKINS[(k + seed) % 4], hr = HAIRS[(k * 3 + seed) % 4], JK = "#20252c", FO = "#17181b";
                {
                    THREE.BufferGeometry t = new THREE.CylinderGeometry(.17, .14, .42, 12); t.scale(1, 1, .78); t.translate(0, .45, 0); put(t, JK); THREE.BufferGeometry sh = new THREE.SphereGeometry(.18, 12, 8); sh.scale(1.08, .42, .72); sh.translate(0, .66, 0); put(sh, JK);
                    THREE.BufferGeometry vf = new THREE.BoxGeometry(.33, .36, .1); vf.translate(0, .48, .08); put(vf, FO); THREE.BufferGeometry vb = new THREE.BoxGeometry(.33, .38, .09); vb.translate(0, .49, -.08); put(vb, FO);
                    foreach (var sd in new[] { -1, 1 })
                    {
                        THREE.BufferGeometry vp = new THREE.BoxGeometry(.1, .36, .02); vp.rotateZ(sd * .28); vp.translate(sd * .085, .5, .135); put(vp, vcol); THREE.BufferGeometry st = new THREE.BoxGeometry(.08, .05, .24); st.translate(sd * .11, .67, 0); put(st, vcol);
                        THREE.BufferGeometry ua = new THREE.CapsuleGeometry(.048, .2, 3, 6); ua.rotateX(.9); ua.translate(sd * .2, .56, .08); put(ua, JK); THREE.BufferGeometry fa = new THREE.CapsuleGeometry(.042, .2, 3, 6); fa.rotateX(1.5); fa.translate(sd * .2, .45, .26); put(fa, JK);
                        THREE.BufferGeometry hd = new THREE.SphereGeometry(.042, 8, 6); hd.translate(sd * .2, .44, .39); put(hd, sk);
                        THREE.BufferGeometry th = new THREE.CapsuleGeometry(.07, .28, 3, 6); th.rotateX(JsMath.PI / 2); th.translate(sd * .09, .25, .2); put(th, "#27303c"); THREE.BufferGeometry sn = new THREE.CapsuleGeometry(.058, .28, 3, 6); sn.translate(sd * .09, .06, .4); put(sn, "#27303c");
                        THREE.BufferGeometry shoe = new THREE.BoxGeometry(.085, .055, .19); shoe.translate(sd * .09, -.12, .45); put(shoe, "#f2f2ee");
                        THREE.BufferGeometry ear = new THREE.SphereGeometry(.026, 6, 5); ear.scale(.5, 1, .8); ear.translate(sd * .1, .86, 0); put(ear, sk);
                    }
                    THREE.BufferGeometry belt = new THREE.BoxGeometry(.34, .04, .2); belt.translate(0, .36, 0); put(belt, "#0d0f12");
                    THREE.BufferGeometry nk = new THREE.CylinderGeometry(.047, .053, .08, 8); nk.translate(0, .75, 0); put(nk, sk); THREE.BufferGeometry hd2 = new THREE.SphereGeometry(.105, 14, 10); hd2.scale(.92, 1.08, 1); hd2.translate(0, .86, 0); put(hd2, sk);
                    THREE.BufferGeometry jw = new THREE.SphereGeometry(.078, 10, 8); jw.scale(.95, .8, .9); jw.translate(0, .805, .022); put(jw, sk); THREE.BufferGeometry ns = new THREE.ConeGeometry(.018, .045, 6); ns.rotateX(JsMath.PI / 2 - .35); ns.translate(0, .855, .108); put(ns, sk);
                    THREE.BufferGeometry mo = new THREE.BoxGeometry(.04, .008, .01); mo.translate(0, .808, .09); put(mo, "#9b4a44"); THREE.BufferGeometry sg = new THREE.BoxGeometry(.155, .034, .022); sg.translate(0, .88, .096); put(sg, "#0d0f12");
                    THREE.BufferGeometry hair = new THREE.SphereGeometry(.112, 14, 8, 0, TAU, 0, JsMath.PI * .56); hair.scale(.95, 1.06, 1.04); hair.rotateX(-.28); hair.translate(0, .872, -.012); put(hair, hr);
                    if ((k + seed) % 3 == 0) { THREE.BufferGeometry cp = new THREE.SphereGeometry(.118, 14, 8, 0, TAU, 0, JsMath.PI / 2); cp.translate(0, .89, 0); put(cp, "#ffffff"); THREE.BufferGeometry vz = new THREE.BoxGeometry(.14, .012, .1); vz.rotateX(.12); vz.translate(0, .9, .14); put(vz, "#0b2f5e"); }
                }
                foreach (var col in JsObject.keys(byM)) mesh(mergeGeoms(byM[col]), std(new THREE.MatParams { color = col, roughness = .78 }), c);
                var lg = mesh(new THREE.PlaneGeometry(.26, .08), basic(new THREE.MatParams { map = zephyrBack, transparent = true, depthWrite = false }), c); lg.position.set(0, .55, -.127); lg.rotation.y = JsMath.PI; lg.userData["noBake"] = true;
                /* lófarok / hosszabb haj: külön csoport, a szélben leng */
                THREE.Group tail = null; if ((k + seed) % 3 == 1) { tail = new THREE.Group(); tail.position.set(0, .9, -.1); c.add(tail); THREE.BufferGeometry tg = new THREE.ConeGeometry(.035, .3, 6); tg.rotateX(-JsMath.PI / 2); tg.translate(0, 0, -.15); var tm = mesh(tg, std(new THREE.MatParams { color = hr, roughness = .9 }), tail); tm.userData["noBake"] = true; }
                var legs = new THREE.Group(); c.add(legs);
                body.add(c); crew.push(new CrewMember { g = c, z = -2.6 + k * .75, legs = legs, tail = tail, ph = k * 1.7 });
            }
            /* ================= VITORLÁK – életszerű trimm és lobogás (2026. nov. 9., szakirodalom alapján) =================
               • A vitorla a LÁTSZÓLAGOS szélhez (awa, aws – a valódi, gyorsítás nélküli hajósebességből) áll be: a legénység úgy trimmel,
                 hogy a húr kb. 18–21°-os állásszögben álljon a széllel (Gentry; Forces on sails). Belobogás (luffing) CSAK akkor van,
                 ha a szél a vitorla belépő éle elé fordul, mert a szkótát már nem lehet tovább behúzni – túl élesen (awa < ~20°),
                 vagy fordulóban, a szél „szemében”. Egy jól trimmelt, gyorsan haladó hajó vitorlája teli és nyugodt.
               • Részleges belobogás: előbb a génua, aztán a grósz belépő élén „buborék” (a szövet befelé púposodik és remeg);
                 teljes belobogás (flogging): az egész vitorla csapkod, a hullám az elülső éltől hátrafelé fut, a hátsó él csapkod a legjobban,
                 a frekvencia a szélsebességgel nő.
               • Teli vitorlán erősebb szélben csak a hátsó él (leech) felső része rezeg kicsit, gyorsan – ez a jó trimm jele.
               • Hátszélben a grósz a csarnakig engedve, „átesve” (stall) áll – nyugodt; a génua a grósz szélárnyékában összeesik és újra
                 kitelik, ezért spinakker nélkül a hajó PILLANGÓBA áll (wing-on-wing): a génuát a túloldalra, a szél felőli oldalra rúddal kitolják.
               • Spinakker (szimmetrikus): a rúd merőleges a látszólagos szélre (hátszélben hátrahúzva, bővszélben az előstag felé),
                 a trimmer folyamatosan engedi a szkótát, amíg a belépő él közepe enyhén be nem hajlik (luff curl), majd visszahúzza;
                 hátszélben a spinakker a szél felőli oldalra fordul, szemben a grósszal – ez a spinakkeres „pillangó”. Túl éles szögnél összeesik. */
            var S = new BoatS();
            double sstep(double a, double b, double x) { double t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
            /* rúd: hátszélben a génua kitolásához (pillangó), spinakkerrel a spinakker rúdja */
            var poleG = new THREE.CylinderGeometry(.03, .03, 1, 8); poleG.translate(0, .5, 0); var poleM = mesh(poleG, alu, body); poleM.visible = false;
            var _q = new THREE.Vector3(); var _up = new THREE.Vector3(0, 1, 0);
            void setPole(THREE.Vector3 a, THREE.Vector3 b) { _q.subVectors(b, a); double L = _q.length(); poleM.position.copy(a); poleM.scale.set(1, L, 1); poleM.quaternion.setFromUnitVectors(_up, _q.normalize()); }
            var poleBase = new THREE.Vector3(0, mastBase + 1.3, mastZ + .1);
            /* lobogás: az elülső éltől hátrafelé futó hullám; a hátsó élnél nagyobb kitérés; két frekvencia, hogy ne legyen gépies */
            double flogW(double u, double v, double om) { double t = S.t; return JsMath.sin(om * t - u * 7.5 - v * 2.4) * (.3 + .7 * u) + .45 * u * JsMath.sin(om * 1.73 * t - u * 11 + v * 3.3 + 1.3); }
            /* automatikus trimm a látszólagos szélből (csak ha a hívó megadja az awa-t) */
            void autoTrim(double dt)
            {
                double A = S.awa.Value, U = S.aws, sd = S.side, k = JsMath.min(1, dt * 1.6);
                /* grósz: húr ~18° a szélhez; legbelül ~4° (a traveller/szkóta vége), legkint ~82° (a csarnak) */
                double bT = clamp(A - 18, 4, 82) * sd;
                if (S.boomS == null) S.boomS = bT;
                /* fordulóban/perdülésben a bum gyorsan átvág, egyébként a szkótás folyamatosan követi a szelet */
                if (FINE)
                {   /* rugós-csillapított bum: perdülésnél/fordulónál átvág, a szkóta végén megrándul és visszarúg; egyébként a szkótás puhán követi a szelet */
                    bool cross = JsMath.sign(bT) != JsMath.sign(S.boomS.Value) && JsMath.abs(bT - S.boomS.Value) > 6; double h2 = JsMath.min(dt, .05);
                    S.boomV += ((bT - S.boomS.Value) * (cross ? 30 : 9) - S.boomV * (cross ? 5.2 : 5)) * h2; S.boomS = S.boomS.Value + S.boomV * h2;
                    if (JsMath.abs(S.boomS.Value) > 84) { S.boomS = JsMath.sign(S.boomS.Value) * 84; S.boomV *= -.35; }
                    if (S.sideP != sd) { if (S.sideP != null) S.jibA = 46; S.sideP = sd; }   /* forduló: a fockszkótát kiengedik, a túloldalon csörlőzik be */
                    double lT = .015 + .06 * clamp(JsMath.abs(S.boomS.Value) / 80, 0, 1) + clamp(JsMath.abs(S.boomV) * .0009, 0, .06) + .01 * (S.gust - 1) / .15; S.lift += (lT - S.lift) * JsMath.min(1, dt * 4);
                }
                else
                    S.boomS = S.boomS.Value + (bT - S.boomS.Value) * JsMath.min(1, dt * (JsMath.sign(bT) != JsMath.sign(S.boomS.Value) ? 3.2 : 1.6));
                S.boom = S.boomS.Value * D2R;
                double jT = clamp(A - 21, 9, 46); if (S.jibA == null) S.jibA = jT; S.jibA = S.jibA.Value + (jT - S.jibA.Value) * k; S.jib = S.jibA.Value * D2R;
                /* belobogás: az állásszög (látszólagos szél – vitorla húrja) ~8° alatt kezdődik, ~2° körül teljes */
                double aM = A - JsMath.abs(S.boomS.Value), aJ = A - S.jibA.Value;
                double tk = clamp((S.tackT - 1.1) / 1.8, 0, 1) * .85;   /* forduló után a génua addig csapkod, míg be nem csörlőzik */
                double lfMt = JsMath.max(clamp((10 - aM) / 8, 0, 1), tk * .8), lfJt = JsMath.max(clamp((11 - aJ) / 8, 0, 1), tk);
                S.lfM += (lfMt - S.lfM) * JsMath.min(1, dt * 5); S.lfJ += (lfJt - S.lfJ) * JsMath.min(1, dt * 5);
                S.luff = JsMath.max(S.lfM, S.lfJ);
                /* pillangó: spinakker nélkül mély hátszélben a génua a szél felőli oldalra kerül, rúddal kitolva (hiszterézissel) */
                double wT = S.spin < .3 && A > (S.wing > .5 ? 150 : 163) ? 1 : 0; S.wing += (wT - S.wing) * JsMath.min(1, dt * .5);
                /* a génua a grósz szélárnyékában (hátszél, nincs pillangó): összeesik és újra kitelik */
                S.bl = clamp((A - 132) / 30, 0, 1) * (1 - sstep(.15, .6, S.wing)) * (1 - S.spin);
                double cyc = .5 + .5 * JsMath.sin(S.t * TAU / 5.3 + .9 * JsMath.sin(S.t * .61));
                S.jc += (S.bl * sstep(.3, .85, cyc) - S.jc) * JsMath.min(1, dt * (S.jc > S.bl * .5 ? 1.2 : 4));   /* lassan esik össze, hirtelen pukkan vissza */
            }
            double luffDepth(double depth, double chord, double u, double v, double lf, double om, double amp)
            {
                /* lf: 0 = teli, 0–0,6 = buborék az elülső élen, 0,6–1 = egész vitorla csapkod */
                if (lf <= .001) return depth;
                double fl = sstep(.55, 1, lf), bub = lf * (1 - fl), e = JsMath.exp(-u * 5.5);
                return depth * (1 - fl) - depth * bub * 1.7 * e
                  + chord * (.02 * bub * JsMath.exp(-u * 3.5) * JsMath.sin(om * 1.6 * S.t - u * 14 + v * 5) + amp * fl * flogW(u, v, om)) * clamp((S.awa != null ? S.aws : 6) / 8, .2, 1.15);   /* gyenge szélben a vitorla csak lustán lebben, nem csapkod viharosan */
            }
            double leechFlutter(double u, double v, double U, double lf)
            {   /* teli vitorla, erősebb szél: a felső hátsó él gyors, apró rezgése */
                if (u < .8 || v < .4) return 0;
                double a = clamp((U - 4.5) / 6, 0, 1) * (1 - lf); if (a <= 0) return 0;
                return .022 * a * JsMath.pow((u - .8) / .2, 2) * sstep(.4, .75, v) * JsMath.sin(TAU * 7.3 * S.t + v * 9 + u * 3);
            }
            void updMain()
            {
                var pa = mainG.attributes.position.array; int nu = mainG.userData.Get<int>("nu"), nv = mainG.userData.Get<int>("nv");
                double y0 = mastBase + .92, yh = mastBase + mastH - .25, foot = 3.3, a = S.boom, side = S.side;
                bool auto = S.awa != null; double U = auto ? S.aws : 6, lf = auto ? S.lfM : S.luff, om = TAU * (.9 + U * .16);
                double gk = .955 + .045 * clamp((S.gust - 1) / .15, -1, 1);   /* széllökésben a vitorla „megtelik” */
                double twist = auto ? .16 + .1 * clamp((S.awa.Value - 30) / 120, 0, 1) : .22;   /* hátszélben nyitottabb felső rész */
                if (FINE)
                {
                    twist += .07 * clamp((S.gust - 1) / .15, -1, 1) + .5 * S.lift;   /* lökésben és megemelt bumnál a hátsó él kinyílik */
                    if (S.sv == null) { S.sv = new float[nv + 1]; S.sv.fill((float)side); }
                }
                double dxp = FINE ? .72 + .1 * clamp(U / 10, 0, 1) : .8, clewUp = FINE ? JsMath.sin(S.lift) * foot : 0;
                for (int j = 0; j <= nv; j++)
                {
                    double v = (double)j / nv, y = y0 + (yh - y0) * v;
                    double chord = foot * ((1 - v) * (1 + .26 * JsMath.sin(JsMath.PI * v))) + .16 * v;
                    /* FINE: a vitorla oldalváltása alulról felfelé fut végig – a lécek egymás után „pattannak át”, közben a vászon laposan csapkod */
                    double sdj = side, lfj = lf;
                    if (FINE) { double r = (4.6 - 2.6 * v) * S.dt, d = side - S.sv[j]; S.sv[j] += (float)clamp(d, -r, r); double q = S.sv[j]; sdj = JsMath.sign(q) * JsMath.pow(JsMath.abs(q), .45); lfj = JsMath.max(lf, (1 - JsMath.abs(q)) * .95); }
                    double tw = a + sdj * twist * v;   /* a vitorla csavarodása felfelé */
                    double dx = JsMath.sin(tw), dz = -JsMath.cos(tw);
                    double camber = .11 * (1 - v * .35) * gk * (FINE ? .45 + .55 * sstep(0, .1, v) : 1);   /* az alsó él a bumhoz simul */
                    double bend = FINE ? -.09 * JsMath.sin(JsMath.PI * v) * clamp(U / 9, .2, 1.2) : 0;   /* árbochajlás: a belépő él közepe előre ível */
                    for (int i = 0; i <= nu; i++)
                    {
                        double u = (double)i / nu; int k = (j * (nu + 1) + i) * 3;
                        double depth = chord * camber * JsMath.sin(JsMath.PI * JsMath.pow(u, dxp));
                        depth = luffDepth(depth, chord, u, v, lfj, om, .07);
                        if (auto) depth += leechFlutter(u, v, U, lfj);
                        if (FINE) depth += .012 * JsMath.exp(-u * 7) * JsMath.sin(v * 58 + u * 9) * clamp(1.2 - U / 7, 0, 1) * (1 - lfj)   /* gyenge szélben ráncok a belépő él mögött */
                          + chord * .006 * JsMath.sin(S.t * 2.1 + v * 4 - u * 5) * (S.gust - .85);                                        /* a vászon „lélegzik” a lökésekben */
                        pa[k] = (float)(dx * u * chord + JsMath.cos(tw) * depth * sdj);
                        pa[k + 1] = (float)(y - u * .12 * (1 - v) + u * clewUp * JsMath.pow(1 - v, 1.5));
                        pa[k + 2] = (float)(mastZ - .07 + dz * u * chord + JsMath.sin(tw) * depth * sdj + bend * (1 - u));
                    }
                }
                mainG.attributes.position.needsUpdate = true; mainG.computeVertexNormals(); if (Js.truthy(G.userData["sailBaked"])) sailShade(mainG);
                boomG.rotation.y = -a; if (FINE) { boomG.rotation.order = "YXZ"; boomG.rotation.x = S.lift; }
            }
            var _cw = new THREE.Vector3();
            void updJib()
            {
                var pa = jibG.attributes.position.array; int nu = jibG.userData.Get<int>("nu"), nv = jibG.userData.Get<int>("nv");
                var tack = _a.set(0, hullShape(1).sheer + .1, HULL.L / 2 - .25);
                var head = _b.set(0, foreH - .25, mastZ + .1 + (HULL.L / 2 - .25 - mastZ - .1) * .03);
                bool auto = S.awa != null; double ja = S.jib, side = S.side, foot = 4.55, U = auto ? S.aws : 6, om = TAU * (1 + U * .17);
                /* FINE: forduláskor a fock nem „ugrik át” – a szkótasarok az árboc ELŐTT ível át a túloldalra, közben a vászon csapkod, aztán becsörlőzik */
                if (FINE) { if (S.sj == null) S.sj = side; S.sj = S.sj.Value + clamp(side - S.sj.Value, -1.35 * S.dt, 1.35 * S.dt); }
                double sx = FINE ? JsMath.sign(S.sj.Value) * JsMath.pow(JsMath.abs(S.sj.Value), .6) : side, midT = FINE ? 1 - JsMath.abs(S.sj.Value) : 0;
                var clew = _c.set(tack.x + JsMath.sin(ja) * foot * sx, hullShape(.5).sheer + .42 + ja * .5 + midT * .55, tack.z - JsMath.cos(ja) * foot + midT * 2.3);
                /* pillangó: a szkótapont a rúd végén, a szél felőli oldalon, kb. merőlegesen a hajóra */
                double wg = auto ? sstep(0, 1, S.wing) : 0;
                if (wg > 0)
                {
                    double th = 78 * D2R, Lp = 3.35; _cw.set(-side * Lp * JsMath.sin(th), poleBase.y + .05, poleBase.z + Lp * JsMath.cos(th));
                    /* átvitel közben a szkótapont a hajó előtt ível át */
                    double mid = JsMath.sin(JsMath.PI * wg); clew.lerp(_cw, wg); clew.z += mid * .9; clew.y += mid * .4;
                }
                double jsd = wg > .5 ? -side : (FINE && S.sj.HasValue && Js.truthy(S.sj.Value) ? JsMath.sign(S.sj.Value) : side);
                _n.subVectors(head, tack).cross(_p.subVectors(clew, tack)).normalize(); if (_n.x * jsd < 0) _n.negate();
                double lf = JsMath.max(auto ? S.lfJ * (1 - wg) : S.luff, midT), cross = auto ? JsMath.abs(1 - 2 * wg) : 1;   /* átvitel közben ernyedt */
                double sag = FINE ? .075 * clamp(U / 9, .3, 1.3) * (1 - midT) : 0;   /* az előstag a szél alá hasasodik */
                double jc = auto ? S.jc : 0;
                for (int j = 0; j <= nv; j++)
                {
                    double v = (double)j / nv;
                    for (int i = 0; i <= nu; i++)
                    {
                        double u = (double)i / nu; int k = (j * (nu + 1) + i) * 3;
                        double lx = tack.x + (head.x - tack.x) * v, ly = tack.y + (head.y - tack.y) * v, lz = tack.z + (head.z - tack.z) * v;
                        double ex = clew.x + (head.x - clew.x) * v, ey = clew.y + (head.y - clew.y) * v, ez = clew.z + (head.z - clew.z) * v;
                        double chord = JsMath.hypot(ex - lx, ey - ly, ez - lz);
                        double depth = chord * .13 * JsMath.sin(JsMath.PI * JsMath.pow(u, .75)) * (1 - v * .4) * (wg > 0 ? .55 + .45 * cross : 1);
                        if (auto && wg > 0) depth *= 1 + .25 * wg * (1 - cross);   /* kitolva, teli „vitorla-szárny” */
                        depth = luffDepth(depth, chord, u, v, lf, om, .085);
                        if (jc > 0) depth = depth * (1 - 1.35 * jc) + chord * jc * .05 * JsMath.sin(S.t * 1.4 + u * 3 + v * 2.2);   /* szélárnyékban ernyedten leng */
                        if (auto) depth += leechFlutter(u, v, U, JsMath.max(lf, jc));
                        if (FINE) depth += sag * JsMath.sin(JsMath.PI * v) * (1 - u) + chord * .012 * sstep(.75, 1, u) * JsMath.sin(S.t * 5.2 + v * 11) * clamp(U / 8, .2, 1) * (1 - lf)   /* a hátsó él finoman pödrődik */
                          + chord * .006 * JsMath.sin(S.t * 2.3 + v * 5 - u * 4) * (S.gust - .85);
                        pa[k] = (float)(lx + (ex - lx) * u + _n.x * depth); pa[k + 1] = (float)(ly + (ey - ly) * u + _n.y * depth); pa[k + 2] = (float)(lz + (ez - lz) * u + _n.z * depth);
                    }
                }
                jibG.attributes.position.needsUpdate = true; jibG.computeVertexNormals(); if (Js.truthy(G.userData["sailBaked"])) sailShade(jibG);
                if (wg > .55 && jibM.visible) { poleM.visible = true; setPole(poleBase, clew); } else if (!(spinM != null && spinM.visible)) poleM.visible = false;
            }
            var _sn = new THREE.Vector3(); var _sc = new THREE.Vector3();
            void updSpin()
            {
                if (spinM == null) return; spinM.visible = S.spin > .02; if (!spinM.visible) { jibM.visible = true; return; }
                jibM.visible = S.spin < .6;
                var pa = spinG.attributes.position.array; int nu = spinG.userData.Get<int>("nu"), nv = spinG.userData.Get<int>("nv"); double side = S.side, k0 = S.spin;
                bool auto = S.awa != null; double A = auto ? S.awa.Value : 150, U = auto ? S.aws : 6;
                /* 2026-11-12: a versenyben a spinakker-JELENET külön vezérli a felhúzást (spH), a szétterülést (spS), a telítődést (spF) és a „kipattanást” (spPop) */
                double hoist = S.spH != null ? S.spH.Value : JsMath.min(1, k0 * 1.5), spread = S.spS != null ? S.spS.Value : 1, pop = or_(S.spPop ?? 0, 0.0);
                double fill = (S.spF != null ? S.spF.Value : sstep(.4, 1, k0)) * (1 - clamp((96 - A) / 16, 0, 1) * .85);   /* túl élesen összeesik */
                /* rúd: merőleges a látszólagos szélre – hátszélben hátrahúzva (a szél felőli oldalon), bővszélben az előstag felé;
                   a hajó ringásával a trimmer együtt mozgatja */
                double thp = clamp(A - 92 + S.heel * side * 25, 4, 82) * D2R, Lp = 3.1;
                var tack = _a.set(-side * Lp * JsMath.sin(thp), poleBase.y + .25, poleBase.z + Lp * JsMath.cos(thp));
                if (spread < 1) { double q = 1 - spread; tack.x *= spread; tack.y -= .25 * q; tack.z += (poleBase.z + Lp * .9 - tack.z) * q; }   /* felhúzáskor az orrfedélzeti zsákból, „kolbászként” jön fel */
                double topY = mastBase + mastH * .97, headY = deckY + (topY - deckY) * hoist;
                var head = _b.set(-side * .25 * JsMath.sin(thp), headY, mastZ + .55);
                /* a talp húrja: bővszélben a hajó mentén hátra-hátszél felé, hátszélben keresztben; a domborulat a szél áramlásával előre */
                double dl = clamp(A - 38, 45, 92) * D2R, F = 5.7 * (.45 + .55 * fill) * (.07 + .93 * spread);
                _sc.set(side * JsMath.sin(dl), 0, -JsMath.cos(dl)); _sn.set(side * JsMath.cos(dl), 0, JsMath.sin(dl));
                var clew = _c.copy(tack).addScaledVector(_sc, F); clew.y = poleBase.y + .45 + (A < 125 ? .5 : .15);
                /* luff curl: a trimmer engedi a szkótát, amíg a belépő él közepe be nem hajlik, majd visszahúzza (~3,5 s ciklus) */
                double cyc = .5 + .5 * JsMath.sin(S.t * TAU / 3.4 + .6 * JsMath.sin(S.t * .9));
                double ct = auto ? sstep(.55, 1, cyc) * .75 + clamp((100 - A) / 12, 0, 1) * .5 : 0;
                S.scurl += (ct - S.scurl) * JsMath.min(1, (1.0 / 60) * 6);
                double om = TAU * (.8 + U * .14), lim = 1 - fill;
                for (int j = 0; j <= nv; j++)
                {
                    double v = (double)j / nv;
                    for (int i = 0; i <= nu; i++)
                    {
                        double u = (double)i / nu; int k = (j * (nu + 1) + i) * 3;
                        double lx = tack.x + (head.x - tack.x) * v, ly = tack.y + (head.y - tack.y) * v, lz = tack.z + (head.z - tack.z) * v;
                        double ex = clew.x + (head.x - clew.x) * v, ey = clew.y + (head.y - clew.y) * v, ez = clew.z + (head.z - clew.z) * v;
                        /* 2026-11-12 01:52 (tulajdonos: „a spinakker legyen sokkal tökéletesebb, kidolgozottabb”): teltebb has (a húr 58%-a), széles „vállak” (a vitorla a közepén a talpnál is
                           szélesebb – nem háromszög, hanem ballon), ívelt talp, a kilépő él finoman pereg, az egész lassan lélegzik a széllel. */
                        double bulge = F * .58 * fill * JsMath.pow(JsMath.sin(JsMath.PI * u), .8) * JsMath.pow(JsMath.sin(JsMath.PI * JsMath.min(1, v * .98 + .05)), .55) * (1 + .03 * JsMath.sin(S.t * 1.15) + .02 * JsMath.sin(S.t * 3.1 + v * 6));
                        double sh = (u - .5) * F * .62 * fill * JsMath.pow(JsMath.sin(JsMath.PI * clamp(v * 1.02, 0, 1)), .9);                    /* vállak: oldalra szélesedik */
                        double roach = v < .16 ? (1 - v / .16) * JsMath.sin(JsMath.PI * u) * .42 * fill : 0;                                     /* ívelt, lelógó talp */
                        double lee = u > .84 ? (u - .84) / .16 * .05 * F * fill * JsMath.sin(S.t * 8.5 + v * 15) * JsMath.sin(JsMath.PI * v) : 0;   /* a kilépő él pergése */
                        /* belépő él (a rúd felőli szél) behajlása – a vitorla közepe táján a legerősebb */
                        double ce = u < .3 ? JsMath.pow(1 - u / .3, 2) * JsMath.max(0, JsMath.sin(JsMath.PI * clamp((v - .18) / .72, 0, 1))) : 0;
                        bulge -= ce * S.scurl * 1.1 * fill; bulge *= 1 + pop;
                        /* ernyedt (felhúzás közben / túl éles szögnél): lengő, csapkodó szövet */
                        if (lim > .01) bulge += lim * F * .06 * flogW(u, v, om) + lim * .35 * JsMath.sin(S.t * 1.3 + v * 2);
                        pa[k] = (float)(lx + (ex - lx) * u + _sn.x * (bulge + lee) + _sc.x * sh); pa[k + 1] = (float)(ly + (ey - ly) * u + bulge * .16 - roach - lim * v * .2 * (1 - k0)); pa[k + 2] = (float)(lz + (ez - lz) * u + _sn.z * (bulge + lee) + _sc.z * sh);
                    }
                }
                spinG.attributes.position.needsUpdate = true; spinG.computeVertexNormals(); if (Js.truthy(G.userData["sailBaked"])) sailShade(spinG);
                if (k0 > .25) { poleM.visible = true; setPole(poleBase, tack); }
            }
            void updCrew(double dt)
            {
                S.crewSide += (-S.side - S.crewSide) * JsMath.min(1, dt * 1.2);   /* a szél felőli oldalra ülnek át (lassan) */
                double ws = S.crewSide;
                crew.forEach((c, k) =>
                {
                    double u = (c.z + HULL.L / 2) / HULL.L; var s = hullShape(clamp(u, 0, 1));
                    c.g.position.set(ws * (s.hb - .05), s.sheer + .02, c.z);
                    c.g.rotation.order = "YXZ";
                    c.g.rotation.y = ws > 0 ? JsMath.PI / 2 : -JsMath.PI / 2;   /* kifelé néznek, a lábuk a peremen kívül lóg (kiülés) */
                    c.g.rotation.z = 0; c.g.rotation.x = -clamp(.1 + JsMath.abs(S.heel) * 1.2, .1, .6) + .03 * JsMath.sin(S.t * 1.3 + c.ph);
                    if (c.tail != null) { c.tail.rotation.y = -(ws > 0 ? 1 : -1) * 1.2 + .35 * JsMath.sin(S.t * 7 + c.ph); c.tail.rotation.x = .25 * JsMath.sin(S.t * 5.3 + c.ph); }
                });
            }
            G.userData["S"] = S;
            /* 2026-11-11 VITORLÁK KISÜTÉSE: a vitorlák anyaga fény nélküli (MeshBasicMaterial), az árnyalást a hullámzó felület normálisaiból
               csúcsszínként számoljuk (vitorlánként ~150 csúcs – elhanyagolható), így a hajón semmi sem kér futásidejű fényszámítást. */
            /* ===== 2026-11-12 09:13 – a saját hajó makettszerű kötélzete és vitorlaszerelvényei (FINE) =====
               mozgó részek: főszkóta négyszeres áttétellel a bum és az utazósín kocsija között (a kocsi a szél alá csúszik), fockszkóták a szkótasaroktól a sínkocsikon át a csörlőkig
               (a terheletlen szkóta lazán belóg), jelzőszálak a fock belépő élén és a grósz hátsó élén (áramlanak, belobogáskor táncolnak), szélzászló és kanalas szélmérő az árboccsúcson;
               álló részek: lúdnyak, árbocsín, felhúzókötelek, bumlehúzó (kicker) csigasorral, alsóél-feszítő, reffkötelek, bumvég görgővel, feszítőcsavarok, fockroller dobja, fockkocsik sínen. */
            Action<double> updRig = (dt) => { };
            if (FINE)
            {
                THREE.Material ropeMat(string c) { var m = basic(new THREE.MatParams { color = c }); return m; }
                var rW = ropeMat("#f2f2ec"); var rR = ropeMat("#c92a2a"); var rB = ropeMat("#2456a6"); var rK = ropeMat("#22262c"); var rG = ropeMat("#2fa85a");
                THREE.Mesh rodM(double r, THREE.Material mat, THREE.Object3D par = null) { var g = new THREE.CylinderGeometry(r, r, 1, 6, 1, true); g.translate(0, .5, 0); var m = mesh(g, mat, par ?? body); m.frustumCulled = false; m.userData["noBake"] = true; return m; }
                void setRod(THREE.Object3D m, THREE.Vector3 a, THREE.Vector3 b) { _q.subVectors(b, a); double L = JsMath.max(_q.length(), 1e-4); m.position.copy(a); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(_up, _q.multiplyScalar(1 / L)); }
                THREE.Vector3 V(double x, double y, double z) => new THREE.Vector3(x, y, z);
                double y0 = mastBase + .92;
                /* --- álló szerelvények a bumon (a bum helyi terében: a bum −z felé nyúlik) */
                {
                    var pr = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var I = new THREE.Matrix4();
                    (THREE.BufferGeometry, THREE.Matrix4) bxg(double w, double h2, double d, double x, double y, double z) { THREE.BufferGeometry g = new THREE.BoxGeometry(w, h2, d); g.translate(x, y, z); return (g, I); }
                    pr.Add(bxg(.09, .16, .1, 0, 0, .0));                                   /* lúdnyak-villa */
                    pr.Add(bxg(.07, .1, .12, 0, .0, -3.42));                               /* bumvég-fej */
                    pr.Add(bxg(.05, .05, .16, 0, .09, -3.1));                              /* alsóél-feszítő kocsi */
                    foreach (var z in new[] { -.9, -2.0, -2.85 }) pr.Add(bxg(.035, .06, .09, 0, -.09, z));   /* szkótakengyelek a bum alján */
                    foreach (var z in new[] { -.55, -1.25 }) { pr.Add(bxg(.03, .03, .1, .06, -.02, z)); pr.Add(bxg(.03, .03, .1, -.06, -.02, z)); }   /* reffkötél-szorítók */
                    mesh(mergeGeoms(pr), dark, boomG);
                    var sh2 = new THREE.CylinderGeometry(.045, .045, .03, 14); sh2.rotateZ(JsMath.PI / 2); sh2.translate(0, .0, -3.46); mesh(sh2, chrome, boomG);   /* bumvég-görgő */
                    var lines = new List<(THREE.BufferGeometry, THREE.Matrix4)> { rodGeom(V(0, .09, -3.1), V(0, .07, -3.44), .007, 5), rodGeom(V(.06, -.02, -.5), V(.05, .1, -3.0), .006, 5), rodGeom(V(-.06, -.02, -1.2), V(-.05, .1, -3.2), .006, 5) };
                    mesh(mergeGeoms(lines.slice(0, 1)), rK, boomG).userData["noBake"] = true;   /* (a bumon végigfutó piros/zöld reffkötelek lekerültek – 2026-11-12 14:09) */
                    /* bumlehúzó (kicker): csigasoros kötél az árboctőtől a bum aljáig + két csiga */
                    if (!Js.truthy(o["detail"]))
                    {
                        var k0 = V(0, -.8, -.06); var k1 = V(0, -.09, -.9); var kk = new List<double> { -.02, 0, .02 }.map((x) => rodGeom(V(x, k0.y, k0.z), V(x, k1.y, k1.z), .006, 5)); mesh(mergeGeoms(kk), rB, boomG).userData["noBake"] = true;
                        mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { bxg(.06, .08, .05, 0, -.76, -.1), bxg(.06, .08, .05, 0, -.14, -.86) }), dark, boomG);
                    }
                }
                /* --- álló szerelvények az árbocon és a fedélzeten */
                {
                    var pr = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var I = new THREE.Matrix4();
                    (THREE.BufferGeometry, THREE.Matrix4) bxg(double w, double h2, double d, double x, double y, double z) { THREE.BufferGeometry g = new THREE.BoxGeometry(w, h2, d); g.translate(x, y, z); return (g, I); }
                    pr.Add(bxg(.022, mastH - 1.1, .02, 0, mastBase + .9 + (mastH - 1.1) / 2, mastZ - .105));    /* árbocsín */
                    pr.Add(bxg(.1, .12, .12, 0, y0, mastZ - .1));                                                /* lúdnyak-tartó */
                    pr.Add(bxg(.12, .05, .3, 0, mastBase + mastH + .02, mastZ - .06));                           /* árboccsúcs-daru */
                    foreach (var q in new[] { .25, .5 }) pr.Add(bxg(.16, .035, .05, 0, mastBase + q, mastZ + .11));         /* kötélterelők az árboc tövén */
                    foreach (var sd in new[] { -1, 1 })
                    {
                        pr.Add(bxg(.05, .05, .05, sd * .78, mastBase + mastH * .52, mastZ - .08));   /* szálingvég */
                        var s6 = hullShape(.6); pr.Add(bxg(.03, .2, .03, sd * (HULL.B / 2 - .1), s6.sheer + .15, mastZ - .2));                                  /* feszítőcsavar */
                        var s45 = hullShape(.47); var s38 = hullShape(.38); pr.Add(bxg(.035, .025, s45.z - s38.z + .5, sd * (s45.hb - .32), s45.sheer + .085, (s45.z + s38.z) / 2));   /* focksín */
                    }
                    mesh(mergeGeoms(pr), dark, body);
                    var tb = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); foreach (var sd in new[] { -1, 1 }) { var s6 = hullShape(.6); tb.Add(rodGeom(V(sd * (HULL.B / 2 - .1), s6.sheer + .06, mastZ - .2), V(sd * (HULL.B / 2 - .1) * .985, s6.sheer + .3, mastZ - .2), .014, 8)); }
                    var bw = V(0, hullShape(1).sheer + .05, HULL.L / 2 - .12); tb.Add(rodGeom(bw, V(0, bw.y + .16, bw.z - .012), .05, 14));   /* fockroller dobja */
                    mesh(mergeGeoms(tb), chrome, body);
                    /* (2026-11-12 09:55, tulajdonos: az árbocon nem futnak fel színes kötelek – zavaró, nincs ott; levéve) */
                }
                /* --- szélzászló (Windex) és kanalas szélmérő az árboccsúcson */
                var vane = new THREE.Group(); vane.position.set(0, mastBase + mastH + .34, mastZ - .16); body.add(vane);
                {
                    mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { rodGeom(V(0, mastBase + mastH + .04, mastZ - .16), V(0, mastBase + mastH + .34, mastZ - .16), .006, 5) }), dark, body);
                    var ar = new THREE.BoxGeometry(.012, .012, .42); mesh(ar, rK, vane).userData["noBake"] = true; var tip = new THREE.ConeGeometry(.022, .07, 8); tip.rotateX(JsMath.PI / 2); tip.translate(0, 0, .23); mesh(tip, rR, vane).userData["noBake"] = true;
                    var fin = new THREE.BoxGeometry(.004, .09, .14); fin.translate(0, .02, -.2); mesh(fin, rR, vane).userData["noBake"] = true;
                    foreach (var sd in new[] { -1, 1 })
                    {
                        var tab = mesh(new THREE.BoxGeometry(.03, .004, .03), rR, body); tab.position.set(sd * .11, mastBase + mastH + .3, mastZ - .16 - .2); tab.userData["noBake"] = true;
                        var arm = mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { rodGeom(V(0, mastBase + mastH + .3, mastZ - .16), V(sd * .11, mastBase + mastH + .3, mastZ - .36), .003, 4) }), dark, body);
                    }
                }
                var cups = new THREE.Group(); cups.position.set(0, mastBase + mastH + .16, mastZ + .12); body.add(cups);
                {
                    mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { rodGeom(V(0, mastBase + mastH + .04, mastZ + .12), V(0, mastBase + mastH + .16, mastZ + .12), .006, 5) }), dark, body);
                    for (int q = 0; q < 3; q++)
                    {
                        double a = q * TAU / 3; var c = new THREE.SphereGeometry(.022, 8, 6, 0, JsMath.PI); c.rotateY(a); c.translate(JsMath.cos(a) * .07, 0, -JsMath.sin(a) * .07); mesh(c, rK, cups).userData["noBake"] = true;
                        mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { rodGeom(V(0, 0, 0), V(JsMath.cos(a) * .07, 0, -JsMath.sin(a) * .07), .003, 4) }), rK, cups).userData["noBake"] = true;
                    }
                }
                /* --- főszkóta: négyszeres áttétel a bum és az utazósín kocsija között */
                var sp = Js.truthy(o["sheetPt"]) ? o.Get<List<double>>("sheetPt") : new List<double> { 0, hullShape(.2).sheer + .14, hullShape(.2).z }; double trW = o["travHalf"] != null ? o.num("travHalf") : .55;
                var ms = new List<double> { -.03, -.01, .01, .03 }.map((_) => rodM(.0075, rW)); var blkT = mesh(new THREE.BoxGeometry(.07, .1, .06), dark, body); var blkB = mesh(new THREE.BoxGeometry(.08, .1, .07), dark, body); blkT.userData["noBake"] = true; blkB.userData["noBake"] = true;
                /* --- fockszkóták: 2 szakasz a húzott oldalon (sarok → kocsi → csörlő), 3 a lazán (sarok → árboc előtt → kocsi → csörlő) */
                var jsW = new List<THREE.Mesh> { rodM(.008, rR), rodM(.008, rR) }; var jsL = new List<THREE.Mesh> { rodM(.008, rB), rodM(.008, rB), rodM(.008, rB) };
                THREE.Vector3 carP(double sd) { var q = hullShape(.42); return V(sd * (q.hb - .32), q.sheer + .11, q.z); }
                THREE.Vector3 winP(double sd) { var q = hullShape(.28); return V(sd * (q.hb - .3), q.sheer + .22, q.z); }
                var cars = new List<int> { -1, 1 }.map((sd) =>
                {
                    var c = mesh(new THREE.BoxGeometry(.07, .06, .12), dark, body); c.position.copy(carP(sd)); c.position.y -= .03;
                    /* csigák: álló csiga a sínkocsin (ezen fordul a szkóta a csörlő felé) és terelőcsiga a csörlő előtt */
                    var sh1 = mesh(new THREE.CylinderGeometry(.045, .045, .028, 16), chrome, body); sh1.rotation.z = JsMath.PI / 2; sh1.position.copy(carP(sd)); sh1.position.y += .02;
                    var ck1 = mesh(new THREE.BoxGeometry(.012, .12, .1), dark, body); ck1.position.copy(sh1.position); ck1.position.x += sd * .02; var ck2 = mesh(new THREE.BoxGeometry(.012, .12, .1), dark, body); ck2.position.copy(sh1.position); ck2.position.x -= sd * .02;
                    var tb2 = mesh(new THREE.CylinderGeometry(.035, .035, .03, 14), chrome, body); tb2.position.copy(winP(sd)); tb2.position.z += .22; tb2.position.y -= .1; return c;
                });
                /* --- jelzőszálak: fock belépő él (piros a bal, zöld a jobb oldalon), grósz hátsó él (piros szalagok) */
                var tell = new List<TellTale>();
                foreach (var v in new[] { .3, .5, .7 }) { foreach (var sd in new[] { -1, 1 }) tell.push(new TellTale { m = rodM(.0045, sd > 0 ? rG : rR), jib = true, u = .1, v = v, sd = sd, L = .2, ph = JsMath.random() * 9 }); }
                foreach (var v in new[] { .26, .48, .68, .86 }) tell.push(new TellTale { m = rodM(.006, rR), jib = false, u = 1, v = v, sd = 0, L = .26, ph = JsMath.random() * 9 });
                var _t0 = new THREE.Vector3(); var _t1 = new THREE.Vector3(); var _t2 = new THREE.Vector3(); var _t3 = new THREE.Vector3(); var _be = new THREE.Vector3(); var _cp = new THREE.Vector3(); var _cl = new THREE.Vector3(); var _m1 = new THREE.Vector3();
                THREE.Vector3 vtx(THREE.BufferGeometry G2, int i, int j, THREE.Vector3 @out) { int nu = G2.userData.Get<int>("nu"); var pa = G2.attributes.position.array; int k = (j * (nu + 1) + i) * 3; return @out.set(pa[k], pa[k + 1], pa[k + 2]); }
                double vaneA = 0;
                updRig = (dt) =>
                {
                    double a = S.boom, Lb = 2.85;
                    /* főszkóta */
                    _be.set(JsMath.sin(a) * Lb, y0 - .1 + JsMath.sin(S.lift) * Lb, mastZ - JsMath.cos(a) * Lb * JsMath.cos(S.lift));
                    _cp.set(clamp(JsMath.sin(a) * 1.6, -trW, trW), sp[1], sp[2]);
                    blkT.position.copy(_be); blkT.position.y -= .05; blkB.position.copy(_cp); blkB.position.y += .06; blkB.lookAt(body.localToWorld(_t0.copy(_be))); blkT.rotation.y = -a;
                    ms.forEach((m, i) => { double off = (i - 1.5) * .018; _t0.copy(_be); _t0.y -= .1; _t0.x += off * JsMath.cos(a); _t0.z += off * JsMath.sin(a); _t1.copy(_cp); _t1.y += .11; _t1.x += off; setRod(m, _t1, _t0); });
                    /* fockszkóták */
                    int nuJ = jibG.userData.Get<int>("nu"); vtx(jibG, nuJ, 0, _cl);
                    double ws = S.sj != null && S.sj.Value != 0 ? JsMath.sign(S.sj.Value) : S.side, wg2 = S.wing > .5 ? -1 : 1, w = ws * wg2;
                    /* 2026-11-12 14:09 (tulajdonos: „verseny közben még mindig látok indokolatlan helyen kötelet”): csak a HÚZOTT fockszkóta látszik, a szkótasaroktól a sínkocsi
                       csigájáig (onnan a fedélzet alatt megy a csörlőhöz); a laza szkóta és a fedélzeten átfutó szakaszok lekerültek */
                    _t0.copy(carP(w)); _t0.y += .04; setRod(jsW[0], _cl, _t0); jsW[1].visible = false; jsL.forEach((m) => { m.visible = false; });
                    /* jelzőszálak */
                    double U = or_(S.aws, 6.0), flow = clamp(U / 7, .25, 1);
                    tell.forEach((q) =>
                    {
                        var G2 = q.jib ? jibG : mainG; int nu = G2.userData.Get<int>("nu"), nv = G2.userData.Get<int>("nv"), i = (int)JsMath.round(q.u * nu), j = (int)JsMath.round(q.v * nv);
                        vtx(G2, i, j, _t0); vtx(G2, JsMath.max(0, i - 1), j, _t1); if (q.jib) vtx(G2, i + 1, j, _t2); else _t2.copy(_t0).add(_t3.subVectors(_t0, _t1));
                        _t3.subVectors(_t2, q.jib ? _t0 : _t1).normalize();   /* a húr iránya hátrafelé */
                        double lfq = q.jib ? JsMath.max(S.lfJ, S.sj != null ? 1 - JsMath.abs(S.sj.Value) : 0) : S.lfM, wob = .16 + 1.5 * lfq, t = S.t * (7 + 5 * lfq) + q.ph;
                        _t1.copy(_t3).multiplyScalar(q.L * flow); _t1.y += q.L * ((1 - flow) * -.8 + wob * JsMath.sin(t) * .5 + lfq * .35); _t1.x += q.L * (q.sd * .1 + wob * .4 * JsMath.sin(t * 1.31 + 1)); _t1.z += q.L * wob * .3 * JsMath.sin(t * .83);
                        if (q.sd != 0) _t0.x += q.sd * .012; _t1.add(_t0); setRod(q.m, _t0, _t1);
                    });
                    /* szélzászló a látszólagos szélbe fordul, a kanalak a szélsebességgel pörögnek */
                    double tA = S.awa != null ? -S.side * S.awa.Value * D2R : 0; vaneA += wrapA(tA - vaneA) * JsMath.min(1, dt * 3.5); vane.rotation.y = vaneA + .05 * JsMath.sin(S.t * 6.1) * flow; cups.rotation.y -= dt * (2 + U * 2.2);
                };
            }
            G.userData["bakeSails"] = (Action)(() =>
            {
                if (Js.truthy(G.userData["sailBaked"])) return; G.userData["sailBaked"] = true;
                foreach (var m in new THREE.Mesh[] { mainM, jibM, spinM })
                {
                    if (m == null) continue; var om0 = m.material; var n = new THREE.MeshBasicMaterial(new THREE.MatParams { map = om0.map ?? null, side = THREE.DoubleSide, vertexColors = true, transparent = om0.transparent, opacity = om0.opacity }); W.disposables.push(n);
                    var g = m.geometry; var c = new float[g.attributes.position.count * 3]; c.fill(1f); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); m.material = n; m.castShadow = m.receiveShadow = false; sailShade(g);
                }
            });
            Action<double> update = (dt) =>
            {
                S.t += dt; S.dt = JsMath.min(dt, .1);
                body.rotation.set(S.pitch, 0, S.heel, "YXZ");
                if (S.awa != null) autoTrim(dt);
                if (!(spinM != null && spinM.visible) && !(S.awa != null && S.wing > .55)) poleM.visible = false;
                updMain(); updJib(); updSpin(); updCrew(dt); if (FINE) updRig(dt);
            };
            G.userData["update"] = update;
            G.userData["mats"] = new List<THREE.Material> { hullMat, deckMat, white, dark, alu, chrome, wire, teak, glass, mainMat, jibMat }.concat(spinM != null ? new List<THREE.Material> { spinM.material } : new List<THREE.Material>());
            G.userData["body"] = body; G.userData["deckY"] = deckY; G.userData["jibMesh"] = jibM;
            update(0);
            return G;
        }

        /// A fájl legfelső szintű végrehajtható utasításai (1. darab) – ebben a darabban csak deklarációk vannak (a mezők statikus inicializálóval jönnek létre).
        static void Load_03_1()
        {
        }

        /// 03-hajo.js betöltése: a darabok sorban.
        static void Load_03()
        {
            Load_03_1();
            Load_03_2();
        }

        // ------------------------------------------------------------------ típusok (03-hajo.js, 1. darab)
        /// HULL ({ L, B }).
        public sealed class HullDims : JsObj { public double L, B; }
        /// hullShape eredménye ({ hb, sheer, depth, z }).
        public sealed class HullSec : JsObj { public double hb, sheer, depth, z; }
        /// CK ({ u0, u1, w, sole, seat }).
        public sealed class CockpitDims : JsObj { public double u0, u1, w, sole, seat; }
        /// lodInit eleme ({ o, r, hid }).
        public sealed class LodItem : JsObj { public THREE.Object3D o; public double r; public bool hid; }
        /// makeBoat legénységtagja ({ g, z, legs, tail, ph }).
        public sealed class CrewMember : JsObj { public THREE.Group g; public double z; public THREE.Group legs; public THREE.Group tail; public double ph; }
        /// FINE jelzőszál ({ m, jib, u, v, sd, L, ph }).
        public sealed class TellTale : JsObj { public THREE.Mesh m; public bool jib; public double u, v; public int sd; public double L, ph; }
        /// A hajó vitorla-állapota (G.userData.S). A JS null-értékű mezői double?.
        public sealed class BoatS : JsObj
        {
            public double boom = .15, jib = .2, side = 1, luff = 0, heel = 0, pitch = 0, spin = 0, t = 0, crewSide = 1;
            public double? awa = null;
            public double aws = 6, gust = 1, tackT = 0, wing = 0;
            public double? boomS = null, jibA = null;
            public double lfM = 0, lfJ = 0, bl = 0, jc = 0, scurl = 0, boomV = 0, lift = 0;
            public float[] sv = null;
            public double? sj = null, sideP = null;
            public double dt = 0;
            /// A verseny spinakker-jelenete állítja (felhúzás, szétterülés, telítődés, kipattanás).
            public double? spH, spS, spF, spPop;
        }
    }
}
