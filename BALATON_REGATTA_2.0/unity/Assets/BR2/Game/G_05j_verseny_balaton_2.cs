// FILE: Assets/BR2/Game/G_05j_verseny_balaton_2.cs
// BALATON REGATTA 2.0 – 05j-verseny-balaton.js, 2/2. darab (eredeti sorok: 401–440).
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* o: { venue, wf (rad, honnan fúj), title, labels: "sok" | "kevés", t (animáció) } */
        public static void drawBalMap(Canvas2D g, double x, double y, double w, double h, BalMapOpt o)
        {
            o = o ?? new BalMapOpt(); var img = balMapImg(); double iw = img.width, ih = img.height, sc = JsMath.min(w / iw, h / ih), dw = iw * sc, dh = ih * sc, ox = x + (w - dw) / 2, oy = y + (h - dh) / 2, t = or_(o.t, 0);
            Func<double, double, double[]> P = (la, lo) => { var q = BAL.mapP(lo, la); return new double[] { ox + q[0] * sc, oy + q[1] * sc }; }; bool many = o.labels != "kevés" && w > 520;
            g.save(); uiRR(g, x, y, w, h, 16); g.clip(); g.fillStyle = "#e9e1c8"; g.fillRect(x, y, w, h); g.drawImage(img, ox, oy, dw, dh);
            /* medencék a viharjelzés színével (sárga = elsőfok, vörös = másodfok) */
            var lv = STM.lv; Func<string, string> tint = (b) => lv.get(b) == 2 ? "rgba(214,40,40,.30)" : lv.get(b) == 1 ? "rgba(255,196,26,.30)" : null;
            {
                Func<IList<double[]>, double, double[]> ext = (L, k) => P(L[0][0] + (L[0][0] - L[1][0]) * k, L[0][1] + (L[0][1] - L[1][1]) * k);
                var e1n = ext(STM_L1, 25); var e1s = ext(new List<double[]> { STM_L1[1], STM_L1[0] }, 25); var e2n = ext(STM_L2, 25); var e2s = ext(new List<double[]> { STM_L2[1], STM_L2[0] }, 25); double F = 6000;
                var polys = new Dictionary<string, List<double[]>>
                {
                    ["nyugati"] = new List<double[]> { e1n, e1s, new double[] { e1s[0] - F, e1s[1] }, new double[] { e1n[0] - F, e1n[1] } },
                    ["kozepso"] = new List<double[]> { e1n, e1s, e2s, e2n },
                    ["keleti"] = new List<double[]> { e2n, e2s, new double[] { e2s[0] + F, e2s[1] }, new double[] { e2n[0] + F, e2n[1] } },
                };
                JsObject.keys(polys).forEach((string b) =>
                {
                    var c = tint(b); if (c == null) return; g.save(); g.beginPath();
                    // BR2-TODO: a HV_SHORE (partvonal [lo, la] párok) nem szerepel a térképen – más modul globálisa; itt double[]-listaként feltételezve.
                    HV_SHORE.forEach((double[] p, int i) => { double lo = p[0], la = p[1]; var q = P(la, lo); if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.clip();
                    g.beginPath(); polys[b].forEach((double[] q, int i) => { if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = c; g.fill(); g.restore();
                });
            }
            /* medencehatárok */
            g.setLineDash(7, 6); g.strokeStyle = "rgba(20,50,90,.75)"; g.lineWidth = 1.8;
            new List<IList<double[]>> { STM_L1, STM_L2 }.forEach((IList<double[]> L) => { var a = L[0]; var b = L[1]; var p0 = P(a[0] + (a[0] - b[0]) * .25, a[1] + (a[1] - b[1]) * .25); var p1 = P(b[0] - (a[0] - b[0]) * .25, b[1] - (a[1] - b[1]) * .25); g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke(); }); g.setLineDash();
            /* tó-felirat */
            {
                double fs = JsMath.max(13, dw * .028); g.font = $"italic 700 {Js.str(fs)}px Georgia, serif"; g.fillStyle = "rgba(25,70,110,.7)"; g.textAlign = "center"; var a = P(46.83, 17.70); g.save(); g.translate(a[0], a[1]); g.rotate(-.33); g.fillText("B  A  L  A  T  O  N", 0, 0); g.restore();
                if (many)
                {
                    g.font = $"italic 600 {Js.str(fs * .55)}px Georgia, serif";
                    new List<(string n, double la, double lo)> { ("Nyugati medence", 46.755, 17.37), ("Középső medence", 46.82, 17.72), ("Keleti medence", 46.955, 18.04) }.forEach(((string n, double la, double lo) e) => { var q = P(e.la, e.lo); g.fillText(e.n, q[0], q[1]); });
                }
            }
            /* viharjelző lámpák */
            stmStations().forEach((s) =>
            {
                var ll = balLL(s.x, s.z); double la = ll[0], lo = ll[1]; var q = P(la, lo); double l = lv.get(s.b); if (isNaN(l)) l = 0; double per = l == 2 ? 60.0 / 90 : l == 1 ? 60.0 / 45 : 0; bool on = per != 0 && (t % per) / per < .4;
                g.fillStyle = on ? "#ffd21a" : l != 0 ? "#a8861a" : "rgba(60,60,60,.55)"; g.beginPath(); g.arc(q[0], q[1], s.mid ? 3.6 : 2.6, 0, TAU); g.fill(); if (on) { g.fillStyle = "rgba(255,210,26,.35)"; g.beginPath(); g.arc(q[0], q[1], 9, 0, TAU); g.fill(); }
            });
            /* települések */
            var big = new HashSet<string> { "Siófok", "Keszthely", "Balatonfüred", "Fonyód", "Tihany", "Badacsonytomaj", "Balatonalmádi", "Zamárdi", "Balatonboglár", "Szigliget", "Révfülöp", "Balatonlelle", "Balatonkenese", "Balatonföldvár", "Tapolca", "Hévíz" };
            var few = new HashSet<string> { "Siófok", "Keszthely", "Balatonfüred", "Tihany", "Badacsonytomaj", "Fonyód", "Zamárdi" };
            foreach (var tw0 in BAL_TOWNS)
            {
                var tw = tw0;
                string n = tw.n; double la = tw.la, lo = tw.lo; var q = P(la, lo); bool sm = !big.Contains(n); if (sm && !many) continue; if (!many && !few.Contains(n)) continue; g.fillStyle = "#7a2e22"; g.beginPath(); g.arc(q[0], q[1], sm ? 2.2 : 3.4, 0, TAU); g.fill();
                double fs = sm ? JsMath.max(9, dw * .0115) : JsMath.max(11, dw * .0145); g.font = $"{(sm ? 500 : 700)} {Js.str(fs)}px {UIF}"; bool north = la > 46.86 || lo < 17.3; g.textAlign = "center"; g.lineWidth = 3; g.strokeStyle = "rgba(255,250,235,.9)"; g.strokeText(n, q[0], q[1] + (north ? -6 : fs + 3)); g.fillStyle = "#2b2116"; g.fillText(n, q[0], q[1] + (north ? -6 : fs + 3));
            }
            /* nevezetességek (kis jelek) */
            if (many) new List<(string s, double la, double lo)> { ("⛪", 46.91389, 17.88944), ("▲", 46.80351, 17.49584), ("♜", 46.8042, 17.4343), ("⚑", 46.90541, 18.0522), ("♛", 46.7703, 17.2445), ("◉", 46.779, 17.652) }.forEach(((string s, double la, double lo) e) => { var q = P(e.la, e.lo); g.font = $"700 {Js.str(JsMath.max(12, dw * .016))}px {UIF}"; g.fillStyle = "#1d2a38"; g.textAlign = "center"; g.fillText(e.s, q[0] + 9, q[1] + 4); });
            /* a Zephyr-ház */
            { var q = P(46.88936, 17.96297); g.fillStyle = "#d61f26"; g.beginPath(); g.moveTo(q[0], q[1] - 7); g.lineTo(q[0] + 5, q[1]); g.lineTo(q[0] - 5, q[1]); g.fill(); }
            /* a futam helye */
            if (o.venue != null && o.venue.truthy("lat"))
            {
                var q = P(o.venue.num("lat"), o.venue.num("lon")); double pr = (t * .8) % 1; g.strokeStyle = $"rgba(214,31,38,{Js.str(1 - pr)})"; g.lineWidth = 3; g.beginPath(); g.arc(q[0], q[1], 8 + pr * 22, 0, TAU); g.stroke();
                g.fillStyle = "#d61f26"; g.beginPath(); g.arc(q[0], q[1], 7, 0, TAU); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2.5; g.stroke();
                if (o.wf != null)
                {
                    double wf = o.wf.Value; double L = 26; g.strokeStyle = "#0b4f8a"; g.fillStyle = "#0b4f8a"; g.lineWidth = 3; double sx = q[0] + JsMath.sin(wf) * (L + 14), sy = q[1] - JsMath.cos(wf) * (L + 14), ex = q[0] + JsMath.sin(wf) * 14, ey = q[1] - JsMath.cos(wf) * 14; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke(); double an = JsMath.atan2(ey - sy, ex - sx); g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - JsMath.cos(an - .45) * 10, ey - JsMath.sin(an - .45) * 10); g.lineTo(ex - JsMath.cos(an + .45) * 10, ey - JsMath.sin(an + .45) * 10); g.fill();
                }
            }
            /* északjel és méretarány */
            {
                double nx = x + w - 30, ny = y + 34; g.fillStyle = "#1d2a38"; g.beginPath(); g.moveTo(nx, ny - 18); g.lineTo(nx + 8, ny + 6); g.lineTo(nx, ny + 1); g.lineTo(nx - 8, ny + 6); g.fill(); g.font = $"800 14px {UIF}"; g.textAlign = "center"; g.fillText("É", nx, ny + 22);
                double km = 10, px = km * 1000 / BAL_KX / (BMAP.lon1 - BMAP.lon0) * dw, bx = x + 16, by = y + h - 16; g.fillStyle = "#1d2a38"; g.fillRect(bx, by - 4, px, 4); g.fillStyle = "#fff"; g.fillRect(bx + px / 2, by - 4, px / 2, 4); g.strokeStyle = "#1d2a38"; g.lineWidth = 1; g.strokeRect(bx, by - 4, px, 4); g.textAlign = "left"; g.font = $"700 13px {UIF}"; g.fillStyle = "#1d2a38"; g.fillText("10 km", bx + px + 6, by);
            }
            g.textAlign = "left"; g.restore();
            uiRR(g, x, y, w, h, 16); g.strokeStyle = "rgba(120,90,40,.9)"; g.lineWidth = 3; g.stroke();
            if (many) { g.font = $"600 12px {UIF}"; g.fillStyle = "rgba(40,30,20,.7)"; g.textAlign = "right"; g.fillText("Partvonal © OpenStreetMap-közreműködők", x + w - 10, y + h - 8); g.textAlign = "left"; }
        }

        /// A 2. darabban nincs fájlszintű végrehajtható utasítás.
        static void Load_05j_2() { }

        /// drawBalMap beállításai (JS: { venue, wf, title, labels, t }).
        public sealed class BalMapOpt
        {
            public JsObj venue;
            public double? wf;
            public string title;
            public string labels;
            public double t;
        
            public static implicit operator BalMapOpt(JsObj o) => JsObjConv.To<BalMapOpt>(o);
        }
    }
}
