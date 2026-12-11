// FILE: Assets/BR2/Game/G_05v_felhok_haza_2.cs
// BALATON REGATTA 2.0 – 05v-felhok-haza.js, 2/2. darab (eredeti sorok: 284–403).
// A felhőház (viharjelző ház) berendezése: réz műszerek, felhőatlasz, Beaufort-sáv, viharjelző térkép, felhő-mobil, szélrózsa.
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        static ChGaugeR chGauge(THREE.Object3D G, THREE.Texture tex, double r, double x, double y, double z, double ry = 0)
        {
            var g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = or_(ry, 0); G.add(g); var brass = std(new THREE.MatParams { color = "#c9973a", roughness = .28, metalness = .85 });
            mesh(new THREE.CylinderGeometry(r * 1.13, r * 1.16, .05, 40).rotateX(JsMath.PI / 2).translate(0, 0, .02), brass, g); mesh(new THREE.TorusGeometry(r * 1.06, r * .06, 10, 40).translate(0, 0, .048), brass, g);
            var face = mesh(new THREE.CircleGeometry(r, 48), basic(new THREE.MatParams { map = tex }), g); face.position.z = .046; var gl = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#ffffff", roughness = .05, metalness = .1, transparent = true, opacity = .12, depthWrite = false }); W.disposables.push(gl); mesh(new THREE.CircleGeometry(r * 1.02, 40), gl, g).position.z = .06; return new ChGaugeR { g = g, face = face };
        }

        // BR2-TODO: a JS null hpa-t ad át – itt double? (a vhBaro-nak is így kell fogadnia).
        static THREE.Texture chBaroTex(double? hpa, double @ref) { return canvasTex(512, 512, (g, _w, _h) => { g.scale(512.0 / 300, 512.0 / 300); vhBaro(g, 150, 150, 132, hpa, @ref); }); }

        static THREE.Texture chThermoTex(string kind)
        {
            return canvasTex(256, 256, (g, _w, _h) =>
            {
                double c = 128; g.fillStyle = "#f6f0de"; g.beginPath(); g.arc(c, c, 126, 0, TAU); g.fill(); g.strokeStyle = "#3a2a1a"; g.fillStyle = "#2a2418"; g.textAlign = "center"; g.textBaseline = "middle";
                var lab = kind == "t" ? new[] { "−10", "0", "10", "20", "30", "40" } : new[] { "0", "20", "40", "60", "80", "100" };
                for (int i = 0; i <= 50; i++) { double a = -JsMath.PI * 1.25 + i / 50.0 * JsMath.PI * 1.5; bool big = i % 10 == 0; g.lineWidth = big ? 4 : 1.5; g.beginPath(); g.moveTo(c + JsMath.cos(a) * 112, c + JsMath.sin(a) * 112); g.lineTo(c + JsMath.cos(a) * (big ? 92 : 102), c + JsMath.sin(a) * (big ? 92 : 102)); g.stroke(); if (big) { g.font = $"800 20px {UIF}"; g.fillText(lab[i / 10], c + JsMath.cos(a) * 74, c + JsMath.sin(a) * 74); } }
                g.font = $"900 24px {UIF}"; g.fillStyle = kind == "t" ? "#8a1d1d" : "#1d4f8a"; g.fillText(kind == "t" ? "°C" : "% rel.", c, c + 46);
                // a JS-ben itt újra „a” – C#-ban névütközés miatt a2
                double a2 = kind == "t" ? -JsMath.PI * 1.25 + (24 + 10) / 50.0 * JsMath.PI * 1.5 : -JsMath.PI * 1.25 + 62 / 100.0 * JsMath.PI * 1.5; g.strokeStyle = "#14161a"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(c, c); g.lineTo(c + JsMath.cos(a2) * 96, c + JsMath.sin(a2) * 96); g.stroke(); g.fillStyle = "#b8862a"; g.beginPath(); g.arc(c, c, 10, 0, TAU); g.fill();
            });
        }

        /* a felhőatlasz a falon: a tíz felhőnem magasság szerint, festett felhőkkel és veszély-jelvényekkel */
        static THREE.Texture chAtlasTex()
        {
            return canvasTex(2048, 1180, (g, w, hh) =>
            {
                double s = (double)w / 300; g.scale(s, s); double H = (double)hh / s;
                var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#163a6e"); gr.addColorStop(.55, "#5f9ccf"); gr.addColorStop(1, "#d6e8f3"); g.fillStyle = gr; g.fillRect(0, 0, 300, H);
                g.fillStyle = "#f4ead0"; g.fillRect(0, 0, 300, 15); kT(g, "FELHŐATLASZ · a tíz felhőnem és amit a vitorlázónak jelentenek", 150, 8, 7.4, "#2a1a0a", "center", 900);
                var rows = new List<(string lab, double y, List<(string k, string n, int lvl, string m)> L)> {
                    ("MAGAS SZINT · 6–13 km · jégkristály", 17, new List<(string, string, int, string)> { ("ci", "Pehelyfelhő (Ci)", 0, "szép idő; ha sűrűsödik: front jön"), ("cc", "Bárányfelhő (Cc)", 0, "nincs veszély"), ("cs", "Fátyolfelhő (Cs)", 1, "halo a nap körül: 12–24 óra múlva eső") }),
                    ("KÖZÉPSZINT · 2–7 km", 55, new List<(string, string, int, string)> { ("ac", "Párnafelhő (Ac)", 0, "nincs veszély"), ("acc", "Tornyocskás párnafelhő", 1, "reggel: délután zivatar jöhet"), ("as", "Lepelfelhő (As)", 1, "eső közeleg, a nap elmosódik") }),
                    ("ALACSONY SZINT · 0–2 km", 93, new List<(string, string, int, string)> { ("sc", "Gomolyos rétegfelhő (Sc)", 0, "általában nincs veszély"), ("st", "Rétegfelhő (St) / köd", 1, "rossz látás – tájékozódj!"), ("ns", "Esőrétegfelhő (Ns)", 1, "tartós eső, hideg, gyenge látás") }) };
                for (int ri = 0; ri < rows.Count; ri++)
                {
                    var lab = rows[ri].lab; var y = rows[ri].y; var L = rows[ri].L;
                    g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(6, y, 196, 36); kT(g, lab, 8, y + 3.2, 3.4, "#ffffff", "left", 900);
                    for (int i = 0; i < L.Count; i++)
                    {
                        var k = L[i].k; var n = L[i].n; var lvl = L[i].lvl; var m = L[i].m;
                        double x = 8 + i * 65; vhCloud(g, k, x + 2, y + 5.5, 60, 18, 200 + i + y); g.fillStyle = "rgba(10,20,34,.6)"; uiRR(g, x, y + 24, 62, 11, 2); g.fill(); kT(g, n, x + 31, y + 27.2, 3.4, "#fff", "center", 900); kT(g, m, x + 31, y + 32, 2.8, "#e8f0ff", "center", 700); sCirc(g, x + 58, y + 8, 2.2, new[] { "#2f9e57", "#e0a800", "#d61f26" }[lvl], "#fff", .5);
                    }
                }
                g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(206, 17, 88, 112); kT(g, "FÜGGŐLEGES FEJLŐDÉSŰ", 250, 20.4, 3.4, "#fff", "center", 900); vhCloud(g, "cb", 212, 22, 80, 76, 260); vhCloud(g, "cu", 212, 100, 34, 14, 261); vhCloud(g, "cuc", 254, 90, 30, 24, 262);
                g.fillStyle = "rgba(10,20,34,.62)"; uiRR(g, 209, 115, 82, 12, 2); g.fill(); kT(g, "Zivatarfelhő (Cb): villám, jég, kifutószél", 250, 118.6, 3.1, "#ffd2cc", "center", 900); kT(g, "Gomoly (Cu): szép idő · ha tornyosul: figyelj", 250, 123.6, 3, "#fff", "center", 700); sCirc(g, 287, 27, 2.4, "#d61f26", "#fff", .5);
                g.fillStyle = "rgba(10,20,34,.35)"; g.fillRect(6, 131, 288, 25);
                vhCloud(g, "shelf", 8, 132, 92, 16, 270); kT(g, "Gallérfelhő: itt csap le a szél", 54, 152.5, 3.4, "#ffd2cc", "center", 900); vhCloud(g, "mam", 104, 132, 92, 16, 271); kT(g, "Emlőfelhő: a zivatar még a közelben", 150, 152.5, 3.3, "#fff", "center", 800); vhCloud(g, "roll", 200, 135, 92, 12, 272); kT(g, "Görgőfelhő: hidegfront", 246, 152.5, 3.4, "#ffd2cc", "center", 900);
                g.fillStyle = "rgba(10,20,34,.7)"; g.fillRect(0, H - 13, 300, 13);
                var leg = new[] { new[] { "#2f9e57", "nincs veszély" }, new[] { "#e0a800", "figyelj – változás jön" }, new[] { "#d61f26", "VESZÉLY – azonnal partra!" } };
                for (int i = 0; i < leg.Length; i++) { var c = leg[i][0]; var t2 = leg[i][1]; sCirc(g, 40 + i * 90, H - 6.5, 2.5, c, "#fff", .5); kT(g, t2, 45 + i * 90, H - 6.3, 3.9, "#fff", "left", 800); }
            });
        }

        /* Beaufort-sáv az ablak fölé */
        static THREE.Texture chBeaufortTex()
        {
            return canvasTex(2048, 420, (g, w, hh) =>
            {
                double s = (double)w / 300; g.scale(s, s); double H = (double)hh / s; g.fillStyle = "#14243a"; g.fillRect(0, 0, 300, H); kT(g, "BEAUFORT-SKÁLA · szél és víz", 150, 5.2, 4.6, "#ffd166", "center", 900);
                var KM = new[] { "<1", "1–5", "6–11", "12–19", "20–28", "29–38", "39–49", "50–61", "62–74", "75–88", "89–102", "103–117", "≥118" }; var NM = new[] { "szélcsend", "gyenge", "gyenge", "gyenge", "mérsékelt", "élénk", "erős", "erős", "viharos", "vihar", "erős vihar", "heves vihar", "orkán" };
                for (int b = 0; b <= 12; b++)
                {
                    double x = 2 + b * 22.8, y = 9, ww = 21.6, h = H - 22; bool hot = b >= 8; g.save(); g.beginPath(); g.rect(x, y, ww, h); g.clip(); var sk = g.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, hot ? "#59687a" : "#6ea4d4"); sk.addColorStop(1, hot ? "#a6b0bb" : "#d6e8f3"); g.fillStyle = sk; g.fillRect(x, y, ww, h);
                    double wy = y + h * .6, amp = b * .32; g.fillStyle = hot ? "#46636c" : "#3f7fa8"; g.beginPath(); g.moveTo(x, y + h); for (double xx = x; xx <= x + ww; xx += .6) g.lineTo(xx, wy + JsMath.sin(xx * 1.2 + b) * amp); g.lineTo(x + ww, y + h); g.closePath(); g.fill();
                    if (b >= 4) { g.fillStyle = "rgba(255,255,255,.9)"; for (int k = 0; k < b; k++) { double xx = x + (k * 5.7 + b) % ww; g.beginPath(); g.ellipse(xx, wy + JsMath.sin(xx * 1.2 + b) * amp - .4, .8 + b * .08, .35, 0, 0, TAU); g.fill(); } }
                    if (hot) { g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = .25; for (int k = 0; k < (b - 6) * 14; k++) { double xx = x + (k * 3.3) % ww, yy = wy - ((k * .37) % 1) * (b - 7) * 2.6; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 1.6, yy - .1); g.stroke(); } }
                    g.restore();
                    g.strokeStyle = hot ? "#ff6b5a" : "rgba(255,255,255,.3)"; g.lineWidth = hot ? .6 : .25; g.strokeRect(x, y, ww, h); kT(g, Js.str(b), x + 3, y + 3, 3.4, hot ? "#ffb0a6" : "#fff", "left", 900); kT(g, KM[b], x + ww / 2, y + h + 3.2, 2.6, "#cfe3ff", "center", 800); kT(g, NM[b], x + ww / 2, y + h + 7.2, 2.4, hot ? "#ffb0a6" : "#fff", "center", 700);
                }
                kT(g, "km/h", 298, H - 9, 2.4, "#cfe3ff", "right", 700);
            });
        }

        /* balatoni viharjelző térkép: a három medence, a jelzőpontok villognak (a textúrát a tick frissíti) */
        static void chMapDraw(Canvas2D g, double t)
        {
            double w = 600, h = 420; g.fillStyle = "#f4ecd6"; g.fillRect(0, 0, w, h); g.fillStyle = "#14304f"; g.font = $"900 30px {UIF}"; g.textAlign = "center"; g.fillText("BALATONI VIHARJELZÉS", w / 2, 40); g.font = $"700 18px {UIF}"; g.fillStyle = "#4a3520"; g.fillText("három medence – egymástól függetlenül jeleznek", w / 2, 64);
            var lake = new double[][] { new double[] { 40, 330 }, new double[] { 80, 300 }, new double[] { 140, 285 }, new double[] { 200, 270 }, new double[] { 260, 240 }, new double[] { 330, 200 }, new double[] { 400, 160 }, new double[] { 460, 130 }, new double[] { 520, 110 }, new double[] { 560, 118 }, new double[] { 548, 140 }, new double[] { 490, 170 }, new double[] { 430, 210 }, new double[] { 370, 250 }, new double[] { 300, 290 }, new double[] { 230, 320 }, new double[] { 160, 345 }, new double[] { 90, 360 }, new double[] { 50, 352 } };
            g.fillStyle = "#7fb4d4"; g.beginPath(); for (int i = 0; i < lake.Length; i++) { if (i != 0) g.lineTo(lake[i][0], lake[i][1]); else g.moveTo(lake[i][0], lake[i][1]); } g.closePath(); g.fill(); g.strokeStyle = "#3f7fa8"; g.lineWidth = 3; g.stroke();
            g.strokeStyle = "rgba(20,48,79,.55)"; g.setLineDash(8, 6); g.lineWidth = 3; foreach (var q in new double[][] { new double[] { 205, 250, 250, 345 }, new double[] { 395, 150, 430, 255 } }) { g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); } g.setLineDash();
            g.fillStyle = "#14304f"; g.font = $"800 17px {UIF}"; g.fillText("Keszthely–Badacsony", 130, 392); g.fillText("középső", 320, 300); g.fillText("keleti (Siófok)", 470, 210);
            double per = 60.0 / 45; bool on = (t % per) / per < .3;
            foreach (var q in new double[][] { new double[] { 70, 335 }, new double[] { 130, 318 }, new double[] { 180, 300 }, new double[] { 260, 270 }, new double[] { 330, 238 }, new double[] { 300, 262 }, new double[] { 430, 178 }, new double[] { 490, 148 }, new double[] { 535, 128 }, new double[] { 470, 172 } })
            {
                double x = q[0], y = q[1];
                if (on) { var gr = g.createRadialGradient(x, y, 0, x, y, 18); gr.addColorStop(0, "rgba(255,214,60,.95)"); gr.addColorStop(1, "rgba(255,214,60,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 18, 0, TAU); g.fill(); }
                g.fillStyle = on ? "#ffd84a" : "#8a7a3a"; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); g.strokeStyle = "#2a2e33"; g.lineWidth = 2; g.stroke();
            }
            g.fillStyle = "#c33b2a"; g.font = $"900 22px {UIF}"; g.fillText("Vízi segélyhívó: 1817 · 112", w / 2, 412);
        }

        static THREE.Texture chLightningTex()
        {
            return canvasTex(512, 640, (g, w, h) =>
            {
                double W_ = w, H_ = h;
                g.fillStyle = "#16202e"; g.fillRect(0, 0, W_, H_); g.save(); g.scale(W_ / 300, W_ / 300); vhCloud(g, "cb", 40, 4, 220, 150, 301); vhBolt(g, 150, 110, 188, 17, 1); g.restore();
                g.fillStyle = "#ffd166"; g.font = $"900 46px {UIF}"; g.textAlign = "center"; g.fillText("VILLÁM", W_ / 2, 380); g.fillStyle = "#fff"; g.font = $"800 28px {UIF}"; g.fillText("3 másodperc ≈ 1 km", W_ / 2, 428); g.fillText("30 mp alatt: partra!", W_ / 2, 468);
                g.font = $"700 22px {UIF}"; g.fillStyle = "#cfe3ff"; g.fillText("a víz vezeti az áramot", W_ / 2, 510); g.fillText("szabadban: guggolj, zárt lábbal", W_ / 2, 546); g.fillText("villámsújtott: 24 óra kórház", W_ / 2, 582);
            });
        }

        static THREE.Texture chSprayTex()
        {
            return canvasTex(560, 440, (g, w, h) =>
            {
                double W_ = w;
                g.save(); g.scale(W_ / 300, W_ / 300); try { ((Delegate)LX_VIH[10]["d"]).DynamicInvoke(g, 2.2); } catch (Exception) { } g.restore(); g.fillStyle = "rgba(0,0,0,.72)"; g.fillRect(0, 0, W_, 54); g.fillStyle = "#ffd166"; g.font = $"900 30px {UIF}"; g.textAlign = "center"; g.fillText("PORZÓ VÍZ: BÚJJ SZÉLÁRNYÉKBA!", W_ / 2, 37);
            });
        }

        /* szélrózsás szőnyeg a padlón */
        static THREE.Texture chRoseTex()
        {
            return canvasTex(1024, 1024, (g, w, _hh) =>
            {
                double W_ = w; double c = W_ / 2; g.fillStyle = "rgba(0,0,0,0)"; g.clearRect(0, 0, W_, W_); g.fillStyle = "#1d3557"; g.beginPath(); g.arc(c, c, c - 4, 0, TAU); g.fill(); g.strokeStyle = "#c9a23a"; g.lineWidth = 14; g.beginPath(); g.arc(c, c, c - 22, 0, TAU); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(c, c, c - 46, 0, TAU); g.stroke();
                for (int i = 0; i < 32; i++) { double a = i / 32.0 * TAU - JsMath.PI / 2; bool big = i % 8 == 0, mid = i % 4 == 0; double L = big ? c - 70 : mid ? c * .62 : c * .42, W2 = big ? 44 : mid ? 30 : 16; g.save(); g.translate(c, c); g.rotate(a); g.fillStyle = big ? "#e9c46a" : mid ? "#f4ead0" : "#9fb8d0"; g.beginPath(); g.moveTo(L, 0); g.lineTo(0, -W2 / 2); g.lineTo(0, W2 / 2); g.closePath(); g.fill(); g.fillStyle = "rgba(0,0,0,.18)"; g.beginPath(); g.moveTo(L, 0); g.lineTo(0, 0); g.lineTo(0, W2 / 2); g.closePath(); g.fill(); g.restore(); }
                g.fillStyle = "#f4ead0"; g.font = $"900 74px {UIF}"; g.textAlign = "center"; g.textBaseline = "middle";
                var dirs = new (string s, int k)[] { ("É", 0), ("K", 1), ("D", 2), ("NY", 3) };
                foreach (var d in dirs) { double a = d.k * JsMath.PI / 2 - JsMath.PI / 2; g.fillText(d.s, c + JsMath.cos(a) * (c - 110), c + JsMath.sin(a) * (c - 110)); }
                g.fillStyle = "#c9a23a"; g.beginPath(); g.arc(c, c, 26, 0, TAU); g.fill(); g.font = $"800 30px {UIF}"; g.fillStyle = "#f4ead0"; g.fillText("a balatoni viharok: NY–ÉNY felől", c, c + 150);
            });
        }

        /* 3D felhő a mobilhoz: gömbök egy hálóban, lapos aljjal */
        static THREE.BufferGeometry chCloudGeo(double n, double sx, double sy, double seed)
        {
            var rnd = cldRnd(seed); var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); n = JsMath.round(n * 1.8);
            for (int i = 0; i < n; i++) { double u = rnd() * 2 - 1, r = (.26 + rnd() * .22) * (1 - JsMath.abs(u) * .4), x = u * sx, y = JsMath.max(0, (1 - u * u) * sy * rnd()) + r * .2; var sg = new THREE.SphereGeometry(r, 18, 13); sg.scale(1, .82, .9); parts.Add((sg, new THREE.Matrix4().makeTranslation(x, y, (rnd() - .5) * .35))); }
            var g = mergeGeoms(parts); var pa = g.attributes.position; for (int i = 0; i < pa.count; i++) if (pa.getY(i) < -.05) pa.setY(i, -.05 - (pa.getY(i) + .05) * .15); g.computeVertexNormals(); return g;
        }

        // BR2-TODO: h és C dinamikus objektumként (JsObj) érkezik – h.box és C.F kulcsokkal.
        static void cloudHouseBuild(THREE.Object3D G, JsObj h, JsObj C)
        {
            var B = h.Get<JsObj>("box"); double F = C.num("F"), x0 = B.num("x0"), x1 = B.num("x1"), z0 = B.num("z0"), z1 = B.num("z1"), xc = (x0 + x1) / 2, zc = (z0 + z1) / 2;
            var wood = std(new THREE.MatParams { color = "#5a3a22", roughness = .55 }); var dark = std(new THREE.MatParams { color = "#2a1c12", roughness = .5 }); var brass = std(new THREE.MatParams { color = "#c9973a", roughness = .28, metalness = .85 }); var black = std(new THREE.MatParams { color = "#1a1c20", roughness = .4, metalness = .3 });
            /* ---- NYUGATI FAL: íróasztal és a réz műszerfal (hőmérő · BAROMÉTER · páramérő) ---- */
            double wx = x0 + .17, dz = 15.05;
            {
                var D = new THREE.Group(); D.position.set(x0 + .5, F, dz); G.add(D); mesh(new THREE.BoxGeometry(.62, .05, 1.55).translate(0, .76, 0), wood, D);
                foreach (var q in new double[][] { new double[] { -.25, -.7 }, new double[] { .25, -.7 }, new double[] { -.25, .7 }, new double[] { .25, .7 } }) mesh(new THREE.BoxGeometry(.05, .74, .05).translate(q[0], .37, q[1]), dark, D);
                mesh(new THREE.BoxGeometry(.5, .16, .4).translate(.02, .62, -.48), wood, D); mesh(new THREE.BoxGeometry(.03, .03, .1).translate(.28, .62, -.48), brass, D);
                /* régi rádió */
                {
                    var r = mesh(new THREE.BoxGeometry(.3, .2, .2).translate(-.08, .885, .5), std(new THREE.MatParams { color = "#6b3e1e", roughness = .4 }), D);
                    var sp = canvasTex(256, 160, (g, w, hh) => { double W_ = w, H_ = hh; g.fillStyle = "#2a1a0e"; g.fillRect(0, 0, W_, H_); g.fillStyle = "#e9d7a8"; g.fillRect(10, 10, W_ * .6, H_ - 20); g.strokeStyle = "#7a5a2a"; for (int k = 0; k < 12; k++) { g.beginPath(); g.moveTo(14 + k * 12, 14); g.lineTo(14 + k * 12, H_ - 14); g.stroke(); } g.fillStyle = "#c9a23a"; g.beginPath(); g.arc(W_ * .8, H_ * .35, 18, 0, TAU); g.fill(); g.beginPath(); g.arc(W_ * .8, H_ * .72, 14, 0, TAU); g.fill(); g.fillStyle = "#c33"; g.fillRect(W_ * .32, 12, 3, H_ - 24); });
                    var p = mesh(new THREE.PlaneGeometry(.28, .18), basic(new THREE.MatParams { map = sp }), D); p.position.set(.071, .885, .5); p.rotation.y = JsMath.PI / 2; _ = r;
                }
                /* nyitott napló ceruzával */
                {
                    var lg = canvasTex(512, 320, (g, w, hh) =>
                    {
                        double W_ = w, H_ = hh;
                        g.fillStyle = "#f3ead2"; g.fillRect(0, 0, W_, H_); g.fillStyle = "rgba(0,0,0,.1)"; g.fillRect(W_ / 2 - 4, 0, 8, H_); g.strokeStyle = "rgba(40,60,120,.35)"; for (int k = 1; k < 12; k++) { g.beginPath(); g.moveTo(10, k * 26); g.lineTo(W_ - 10, k * 26); g.stroke(); } g.fillStyle = "#1d2a4a"; g.font = "italic 600 17px Georgia, serif";
                        var lines = new List<string> { "08:00  1017 hPa  DNy 2", "11:00  1015 hPa  Ny 3", "14:00  1011 hPa  ÉNy 4", "Cu congestus, tornyosul", "15:10  I. fok kiadva", "15:40  II. fok – gallérfelhő!" };
                        for (int i = 0; i < lines.Count; i++) g.fillText(lines[i], i < 3 ? 14 : W_ / 2 + 12, 46 + (i % 3) * 52);
                    });
                    var bk = mesh(new THREE.PlaneGeometry(.42, .27), basic(new THREE.MatParams { map = lg }), D); bk.rotation.x = -JsMath.PI / 2; bk.rotation.z = JsMath.PI / 2; bk.position.set(.02, .79, .05); mesh(new THREE.CylinderGeometry(.006, .006, .16, 6).rotateZ(JsMath.PI / 2).translate(.12, .795, .2), std(new THREE.MatParams { color = "#e0b030" }), D);
                }
                /* telefon (régi, tárcsás) */
                { mesh(new THREE.BoxGeometry(.16, .07, .2).translate(-.1, .815, .15), black, D); mesh(new THREE.CylinderGeometry(.018, .018, .2, 8).rotateX(JsMath.PI / 2).translate(-.1, .87, .15), black, D); }
                /* barográf: fa talp, üvegbura, forgó dob a szalaggal, toll-kar */
                {
                    var bg = new THREE.Group(); bg.position.set(.04, .79, -.08); D.add(bg); mesh(new THREE.BoxGeometry(.34, .04, .22).translate(0, .02, 0), std(new THREE.MatParams { color = "#6b3e1e", roughness = .35 }), bg);
                    var drumTex = canvasTex(512, 160, (g, w, hh) => { double W_ = w, H_ = hh; g.fillStyle = "#f6f0dc"; g.fillRect(0, 0, W_, H_); g.strokeStyle = "rgba(60,90,150,.35)"; g.lineWidth = 1; for (int k = 0; k <= 21; k++) { g.beginPath(); g.moveTo(k * W_ / 21, 0); g.lineTo(k * W_ / 21, H_); g.stroke(); } for (int k = 0; k <= 8; k++) { g.beginPath(); g.moveTo(0, k * H_ / 8); g.lineTo(W_, k * H_ / 8); g.stroke(); } g.strokeStyle = "#6a1e7a"; g.lineWidth = 3; g.beginPath(); for (double x = 0; x <= W_ * .82; x += 3) { double y = H_ * .2 + (1016 - vhBaroCurve(x / W_)) * H_ / 32; if (x != 0) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); });
                    var drum = mesh(new THREE.CylinderGeometry(.045, .045, .09, 28), std(new THREE.MatParams { map = drumTex, roughness = .7 }), bg); drum.position.set(-.07, .1, 0); drum.userData["noMerge"] = true; CH.anim.Add((t) => { drum.rotation.y = -t * .02; });
                    var arm = new THREE.Group(); arm.position.set(.09, .1, 0); bg.add(arm); arm.userData["noMerge"] = true; mesh(new THREE.BoxGeometry(.13, .004, .006).translate(-.065, 0, 0), brass, arm); mesh(new THREE.ConeGeometry(.006, .014, 6).rotateZ(JsMath.PI / 2).translate(-.13, 0, 0), std(new THREE.MatParams { color = "#6a1e7a" }), arm);
                    CH.anim.Add((t) => { arm.rotation.z = JsMath.sin(t * .2) * .04; }); mesh(new THREE.CylinderGeometry(.03, .03, .05, 16).translate(.11, .07, 0), brass, bg); foreach (var k in new[] { 0, 1, 2, 3, 4 }) mesh(new THREE.CylinderGeometry(.028, .028, .006, 16).translate(.11, .1 + k * .008, 0), brass, bg);
                    var gl = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#e8f4ff", roughness = .02, metalness = .1, transparent = true, opacity = .14, depthWrite = false }); W.disposables.push(gl); mesh(new THREE.BoxGeometry(.32, .18, .2).translate(0, .13, 0), gl, bg);
                }
                /* viharüveg (Fitzroy-féle, kristályokkal – kuriózum) */
                {
                    var sg = new THREE.Group(); sg.position.set(-.12, .79, -.62); D.add(sg); mesh(new THREE.CylinderGeometry(.045, .05, .03, 16).translate(0, .015, 0), std(new THREE.MatParams { color = "#6b3e1e", roughness = .35 }), sg); mesh(new THREE.CylinderGeometry(.045, .05, .03, 16).translate(0, .29, 0), std(new THREE.MatParams { color = "#6b3e1e", roughness = .35 }), sg); var gl = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#eaf6ff", roughness = .02, transparent = true, opacity = .25, depthWrite = false }); W.disposables.push(gl); mesh(new THREE.CylinderGeometry(.03, .03, .24, 16).translate(0, .15, 0), gl, sg);
                    var cr = std(new THREE.MatParams { color = "#ffffff", roughness = .3, emissive = "#334455" }); for (int k = 0; k < 7; k++) { var fe = mesh(new THREE.ConeGeometry(.006, .05 + k * .006, 4).translate(0, .025, 0), cr, sg); fe.position.set((k % 3 - 1) * .01, .05 + k * .022, ((k * 7) % 3 - 1) * .008); fe.rotation.z = (k % 2 != 0 ? .5 : -.5); }
                }
            }
            /* a műszerfal: mahagóni lap, rajta a három réz műszer, alatta réztábla */
            {
                var P = new THREE.Group(); P.position.set(wx + .02, F + 1.55, dz); P.rotation.y = JsMath.PI / 2; G.add(P); var mah = std(new THREE.MatParams { color = "#5a2416", roughness = .32, metalness = .05 }); mesh(new THREE.BoxGeometry(1.42, .62, .04), mah, P); mesh(new THREE.BoxGeometry(1.48, .05, .06).translate(0, .33, .01), mah, P); mesh(new THREE.BoxGeometry(1.48, .05, .06).translate(0, -.33, .01), mah, P);
                var bt = chBaroTex(null, 1015); var baro = chGauge(P, bt, .22, 0, .02, .02); _ = baro; chGauge(P, chThermoTex("t"), .12, -.48, .04, .02); chGauge(P, chThermoTex("h"), .12, .48, .04, .02);
                var plate = canvasTex(1024, 120, (g, w, hh) => { double W_ = w, H_ = hh; var gr = g.createLinearGradient(0, 0, 0, H_); gr.addColorStop(0, "#f2d488"); gr.addColorStop(1, "#b8862a"); g.fillStyle = gr; g.fillRect(0, 0, W_, H_); g.fillStyle = "#3a2a10"; g.font = "900 34px Georgia, serif"; g.textAlign = "center"; g.fillText("HŐMÉRŐ · BAROMÉTER · PÁRAMÉRŐ", W_ / 2, 60); }); var pl = mesh(new THREE.PlaneGeometry(.86, .1), basic(new THREE.MatParams { map = plate }), P); pl.position.set(0, -.255, .025);
                /* a barométer mutatója (külön, lassan mozog – éppen esik a nyomás) */
                var nd = new THREE.Group(); nd.position.set(0, .02, .052); P.add(nd); nd.userData["noMerge"] = true; mesh(new THREE.BoxGeometry(.006, .2, .003).translate(0, .07, 0), black, nd); CH.anim.Add((t) => { double p = 1009 - 2 * JsMath.sin(t * .05); nd.rotation.z = -(-JsMath.PI * 1.25 + (p - 950) / 110 * JsMath.PI * 1.5 + JsMath.PI / 2); });
            }
            /* a vihar-permet plakát a nyugati falon (a tanár mögött-mellett) */
            chFramed(G, chSprayTex(), .9, .7, wx + .01, F + 1.62, 16.55, JsMath.PI / 2);
            /* ---- KELETI FAL: FELHŐATLASZ (2,6 × 1,5 m), mellette a viharjelző térkép és a villám-plakát ---- */
            double ex = x1 - .17;
            chFramed(G, chAtlasTex(), 2.6, 1.5, ex - .01, F + 1.68, 15.6, -JsMath.PI / 2, "#2a1a0e");
            {
                var cv = document.createElement("canvas"); cv.width = 600; cv.height = 420; var tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; W.disposables.push(tx); chMapDraw(cv.getContext("2d"), 0); tx.needsUpdate = true; chFramed(G, tx, .92, .64, ex - .01, F + 1.62, 13.78, -JsMath.PI / 2);
                int last = -1; CH.anim.Add((t) => { if (!HZ.inVih) return; double per = 60.0 / 45; int ph = (t % per) / per < .3 ? 1 : 0; if (ph == last) return; last = ph; chMapDraw(cv.getContext("2d"), t); tx.needsUpdate = true; });
            }
            chFramed(G, chLightningTex(), .7, .875, ex - .01, F + 1.6, 17.6, -JsMath.PI / 2);
            /* ---- ÉSZAKI FAL: Beaufort-sáv az ablak fölött; a sarokban a viharjelző lámpa valódi méretű mása (45/perc) ---- */
            chPlane(G, chBeaufortTex(), 2.3, .47, xc + 1.25, F + 2.6, z0 + .17, 0);
            {
                var L = new THREE.Group(); L.position.set(x0 + .5, F, z0 + .5); G.add(L); mesh(new THREE.CylinderGeometry(.06, .08, 1.5, 12).translate(0, .75, 0), std(new THREE.MatParams { color = "#6a7078", roughness = .5, metalness = .6 }), L); mesh(new THREE.CylinderGeometry(.22, .26, .06, 20).translate(0, .03, 0), black, L);
                var lm = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#8a7a3a", emissive = "#000000", roughness = .35 }); W.disposables.push(lm); var head = mesh(new THREE.CylinderGeometry(.16, .16, .32, 20).translate(0, 1.72, 0), lm, L); head.userData["noMerge"] = true; mesh(new THREE.CylinderGeometry(.19, .19, .04, 20).translate(0, 1.9, 0), black, L); mesh(new THREE.CylinderGeometry(.19, .19, .04, 20).translate(0, 1.54, 0), black, L); for (int k = 0; k < 6; k++) { double a = k / 6.0 * TAU; mesh(new THREE.BoxGeometry(.012, .32, .012).translate(JsMath.cos(a) * .165, 1.72, JsMath.sin(a) * .165), black, L); }
                var gl = glowSprite("#ffcc22", 1.6); gl.position.set(0, 1.72, 0); L.add(gl); gl.visible = false; CH.lamps.Add(JsObj.of("m", lm, "gl", gl));
                var sign = canvasTex(256, 128, (g, w, hh) => { double W_ = w, H_ = hh; g.fillStyle = "#14304f"; g.fillRect(0, 0, W_, H_); g.fillStyle = "#ffd84a"; g.font = $"900 36px {UIF}"; g.textAlign = "center"; g.fillText("I. FOK", W_ / 2, 52); g.fillStyle = "#fff"; g.font = $"800 26px {UIF}"; g.fillText("45 / perc", W_ / 2, 96); }); var sp = mesh(new THREE.PlaneGeometry(.3, .15), basic(new THREE.MatParams { map = sign }), L); sp.position.set(.1, 1.1, .09); sp.rotation.y = .5;
            }
            /* ---- MENNYEZET: felhő-mobil (gomolyok, zivatarfelhő villámmal, nap) – lassan forog ---- */
            {
                var M = new THREE.Group(); M.position.set(xc + .2, F + 3.55, zc - .35); G.add(M); M.userData["noMerge"] = true; var thread = std(new THREE.MatParams { color = "#d8d2c0", roughness = .9 }); mesh(new THREE.CylinderGeometry(.006, .006, .9, 4).translate(0, .45, 0), thread, M); mesh(new THREE.CylinderGeometry(.015, .015, 1.6, 6).rotateZ(JsMath.PI / 2), wood, M); mesh(new THREE.CylinderGeometry(.015, .015, 1.1, 6).rotateX(JsMath.PI / 2), wood, M);
                var white = std(new THREE.MatParams { color = "#f4f6fa", roughness = 1, emissive = "#3a4048" }); var grey = std(new THREE.MatParams { color = "#7d8796", roughness = 1, emissive = "#1a1e24" }); var darkC = std(new THREE.MatParams { color = "#454c58", roughness = 1 });
                Func<double, double, double, THREE.Object3D, THREE.Object3D> hang = (x, z, Ln, obj) => { mesh(new THREE.CylinderGeometry(.004, .004, Ln, 4).translate(x, -Ln / 2, z), thread, M); obj.position.set(x, -Ln, z); M.add(obj); return obj; };
                var c1 = new THREE.Mesh(chCloudGeo(9, .55, .35, 5), white); c1.scale.setScalar(.38); hang(-.75, 0, .55, c1); W.disposables.push(c1.geometry);
                var c2 = new THREE.Mesh(chCloudGeo(7, .4, .28, 9), white); c2.scale.setScalar(.3); hang(.75, 0, .75, c2); W.disposables.push(c2.geometry);
                var cbG = new THREE.Group();
                {
                    var tw = new THREE.Mesh(chCloudGeo(12, .35, 1.2, 13), grey); tw.scale.set(.3, .38, .3); cbG.add(tw); W.disposables.push(tw.geometry); var anv = mesh(new THREE.CylinderGeometry(.42, .3, .06, 20).scale(1.4, 1, 1), white, cbG); anv.position.set(.1, .5, 0); var @base = mesh(new THREE.CylinderGeometry(.28, .3, .05, 16), darkC, cbG); @base.position.y = -.04;
                    var bm = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#fff6b0" }); W.disposables.push(bm); var pts = new double[][] { new double[] { 0, -.05 }, new double[] { .05, -.16 }, new double[] { -.02, -.2 }, new double[] { .06, -.34 }, new double[] { .0, -.38 }, new double[] { .08, -.52 } }; var bolt = new THREE.Group(); for (int i = 1; i < pts.Length; i++) rodBetween(new THREE.Vector3(pts[i - 1][0], pts[i - 1][1], 0), new THREE.Vector3(pts[i][0], pts[i][1], 0), .012, bm, bolt, 4); cbG.add(bolt); bolt.userData["noMerge"] = true; var bgl = glowSprite("#cfe6ff", .9); bgl.position.set(.04, -.28, 0); cbG.add(bgl);
                    CH.anim.Add((t) => { double f = (t % 6.3); bool on = f < .1 || (f > .18 && f < .26); bolt.visible = on; bgl.visible = on; });
                }
                hang(0, .5, .45, cbG); cbG.scale.setScalar(.9);
                var sun = new THREE.Group(); mesh(new THREE.SphereGeometry(.12, 16, 12), std(new THREE.MatParams { color = "#ffcf3f", emissive = "#b07a10", roughness = .4 }), sun); for (int k = 0; k < 10; k++) { double a = k / 10.0 * TAU; mesh(new THREE.ConeGeometry(.025, .09, 6).rotateZ(-JsMath.PI / 2).translate(.18, 0, 0).rotateZ(a), std(new THREE.MatParams { color = "#ffcf3f", emissive = "#a06a10" }), sun); } hang(0, -.5, .6, sun);
                /* esőcseppek zsinóron a zivatarfelhő alatt */
                var drop = std(new THREE.MatParams { color = "#7cc6ff", roughness = .2, metalness = .1 }); for (int k = 0; k < 3; k++) { for (int j = 0; j < 4; j++) mesh(new THREE.SphereGeometry(.018, 8, 6).scale(1, 1.4, 1), drop, cbG).position.set(-.14 + k * .14, -.14 - j * .09, .05); }
                CH.anim.Add((t) => { M.rotation.y = t * .08; c1.rotation.y = JsMath.sin(t * .3) * .3; c2.rotation.y = -t * .12; sun.rotation.z = t * .2; });
            }
            /* ---- PADLÓ: szélrózsás szőnyeg ---- */
            { var r = mesh(new THREE.CircleGeometry(1.25, 48), std(new THREE.MatParams { map = chRoseTex(), alphaTest = .5, roughness = .95 }), G); r.rotation.x = -JsMath.PI / 2; r.position.set(xc + .1, F + .035, zc - .55); r.userData["noMerge"] = true; }
            /* ---- KINT: szélkerék és szélzsák a torony tetején, hőmérőház és csapadékmérő a ház mellett ---- */
            {
                double tx = x0 - 1.4, tz = zc, ty = landY(tx, tz) - .1 + 14; var A = new THREE.Group(); A.position.set(tx + .35, ty + .9, tz); G.add(A); A.userData["noMerge"] = true; mesh(new THREE.CylinderGeometry(.02, .02, .9, 6).translate(0, -.45, 0), black, A); var rot = new THREE.Group(); A.add(rot);
                for (int k = 0; k < 3; k++) { double a = k / 3.0 * TAU; mesh(new THREE.CylinderGeometry(.008, .008, .3, 4).rotateZ(JsMath.PI / 2).translate(.15, 0, 0).rotateY(a), black, rot); var cup = mesh(new THREE.SphereGeometry(.06, 10, 8, 0, TAU, 0, JsMath.PI / 2).rotateZ(JsMath.PI / 2).translate(.3, 0, 0).rotateY(a), std(new THREE.MatParams { color = "#e8e8e8", roughness = .4, side = THREE.DoubleSide }), rot); _ = cup; }
                CH.anim.Add((t) => { rot.rotation.y -= or_(_chDt, .016) * 5.5; }); // BR2-TODO: a dt a _chDt mezőből jön (CH.anim Action<double>)
                var V = new THREE.Group(); V.position.set(tx - .35, ty + .8, tz); G.add(V); V.userData["noMerge"] = true; mesh(new THREE.CylinderGeometry(.015, .015, .8, 6).translate(0, -.4, 0), black, V); var sock = new THREE.Group(); V.add(sock);
                for (int k = 0; k < 5; k++) { var m = mesh(new THREE.CylinderGeometry(.09 - k * .012, .09 - (k + 1) * .012, .14, 12, 1, true).rotateZ(JsMath.PI / 2).translate(-.07 - k * .14, 0, 0), std(new THREE.MatParams { color = k % 2 != 0 ? "#ffffff" : "#ff5a1a", roughness = .8, side = THREE.DoubleSide }), sock); _ = m; }
                CH.anim.Add((t) => { sock.rotation.y = JsMath.PI * .9 + JsMath.sin(t * .7) * .15; sock.rotation.z = -.15 + JsMath.sin(t * 2.3) * .05; });
            }
            {
                double sx = x0 - 2.8, sz = z0 + 1.0, sy = landY(sx, sz); var S = new THREE.Group(); S.position.set(sx, sy, sz); G.add(S); var wht = std(new THREE.MatParams { color = "#f4f4f0", roughness = .6 });
                foreach (var q in new double[][] { new double[] { -.25, -.2 }, new double[] { .25, -.2 }, new double[] { -.25, .2 }, new double[] { .25, .2 } }) mesh(new THREE.BoxGeometry(.04, 1.2, .04).translate(q[0], .6, q[1]), wht, S);
                mesh(new THREE.BoxGeometry(.6, .5, .45).translate(0, 1.45, 0), wht, S); mesh(new THREE.BoxGeometry(.66, .04, .52).translate(0, 1.72, 0).rotateX(.05), wht, S);
                for (int k = 0; k < 7; k++) mesh(new THREE.BoxGeometry(.58, .012, .04).translate(0, 1.24 + k * .06, .235).rotateX(0), std(new THREE.MatParams { color = "#d8d8d2", roughness = .7 }), S);
                var rg = mesh(new THREE.CylinderGeometry(.1, .1, .4, 16).translate(.9, .2 + .4, 0), std(new THREE.MatParams { color = "#b8bcc2", metalness = .7, roughness = .3 }), S); _ = rg; mesh(new THREE.CylinderGeometry(.03, .03, .4, 6).translate(.9, .2, 0), wht, S);
                (HB.solids ?? (HB.solids = new List<JsObj>())).push(JsObj.of("x0", sx - .4, "x1", sx + .4, "z0", sz - .35, "z1", sz + .35));
            }
        }

        /* a torony lámpája és a belső mása: alaphelyzetben ELSŐFOK (45/perc – a tulajdonos kérése), ha a keleti medence valódi jelzése másodfok, akkor 90/perc */
        static void cloudHouseTick(double dt)
        {
            double t = W.t; _chDt = dt; HZ.inVih = SCH != null && SCH.R != null && SCH.R.h != null && SCH.R.h.id == "vih"; CH.anim.forEach((f) => { try { f(t); } catch (Exception) { } });
            double l = (STM != null && STM.lv != null) ? or_(STM.lv.get("keleti"), 0) : 0, per = l == 2 ? 60.0 / 90 : 60.0 / 45; bool on = (t % per) / per < .32;
            CH.lamps.forEach((q) => { q.Get<THREE.Object3D>("gl").visible = on; var qm = q.Get<THREE.Material>("m"); qm.color.set(on ? "#ffe066" : "#8a7a3a"); qm.emissive.set(on ? "#ffaa00" : "#000000"); });
        }

        /// A 2. darab fájlszintű utasításai (ebben a darabban nincs ilyen).
        static void Load_05v_2() { }

        /// A cloudHouseTick dt-je az animációknak (a JS f(t, dt) második paramétere).
        static double _chDt;

        /// chGauge visszatérési értéke ({ g, face }).
        public sealed class ChGaugeR : JsObj { public THREE.Group g; public THREE.Mesh face; }
    }
}
