// FILE: Assets/BR2/Game/G_05w_csomozohaz.cs
// BALATON REGATTA 2.0 – játékkód: 05w-csomozohaz.js átírása (a közös G osztály része).
using System;
using System.Collections.Generic;
using System.Linq;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/W. CSOMÓZÓHÁZ – átépítés (2026. nov. 15. este)
           A tulajdonos kérése: a csomózóház átépítése a kutatás után – „sok színes kötéllel és díszcsomóval”, kidolgozott, nézelődésre alkalmas belsővel;
           a leckék felnőtt hangnemben, helyes szakszavakkal (forras/kutatas/csomok.md: Hetényi Hajósiskola vizsgacsomói, RYA, Ashley).
           JAVÍTOTT HIBA: a régi lecke „szorítónak” nevezte a két kötelet összekötő csomót – az a REFFCSOMÓ; a szorító nyolcas (clove hitch) cölöpre köt.
           A CSOMÓK VALÓDI TÉRGÖRBÉK (x jobbra, y fel, z felénk; egység ≈ kötélvastagság): ugyanazokból készül a táblán futó lépésenkénti rajz
           (mélység szerint rendezett szakaszokkal – így látszik, mi fut felül és mi alul) és a falon lógó csomótábla 3D-s kötelei.
           Ellenőrzés: a nyolcas 4, a reff 6 keresztezésű, váltakozó (fölül–alul) rajz; a reffnél minden kötél váltakozva fut a másikon, a kofánál nem. */
        /* @@2D-BEGIN */
        public static Dictionary<string, KnotDef> KNOT = new Dictionary<string, KnotDef>();

        // BR2-TODO: átírási segéd – a JS [[x,y,z], …] pontlista-literálok C#-os alakja (hármasával csoportosít); a JS-ben nincs ilyen név.
        static List<double[]> _knPts(params double[] v)
        {
            var o = new List<double[]>();
            for (int i = 0; i + 2 < v.Length; i += 3) o.Add(new double[] { v[i], v[i + 1], v[i + 2] });
            return o;
        }

        /* görbe-segédek: Catmull–Rom 3D-ben, ívhossz */
        public static List<double[]> knCurve(List<double[]> P, double n = 0)
        {
            var o = new List<double[]>();
            for (int i = 0; i < P.Count - 1; i++)
            {
                var p0 = (i - 1 >= 0 && P[i - 1] != null) ? P[i - 1] : P[i]; var p1 = P[i]; var p2 = P[i + 1]; var p3 = (i + 2 < P.Count && P[i + 2] != null) ? P[i + 2] : P[i + 1];
                for (int k = 0; k < or_(n, 10.0); k++)
                {
                    double t = k / or_(n, 10.0), t2 = t * t, t3 = t2 * t;
                    o.Add(JsArray.range(3).map((j) => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)).ToArray());
                }
            }
            o.Add((double[])P[P.Count - 1].Clone()); return o;
        }
        public static readonly Func<List<double[]>, Func<double[], double[]>, List<double[]>> knMap = (P, f) => P.map((p) => f(p));

        /* 3. szorító nyolcas – pontsor (a Load_05w tölti) */
        public static List<double[]> CLOVE;
        /* 4. palstek pontsorai */
        public static List<double[]> BOWL_SMALL;
        public static List<double[]> BOWL_END;

        /* 2. reffcsomó: két egymásba fűzött hurok; minden kötél váltakozva fut a másik fölött-alatt (6 keresztezés). A kofacsomónál a bal fél tükrözött. */
        public static KnotDef knReef(bool granny)
        {
            double s = granny ? -1 : 1;
            var red = _knPts(-9, 1.3, 0, -6, 1.3, 0, -4.2, 1.3, .8 * s, -3.3, 1.3, 0, -2.4, 1.3, -.8 * s, -1, 1.3, 0, 2.4, 1.3, 0, 3.7, 1.0, .3, 4.15, .6, .8, 4.3, 0, 0, 4.15, -.6, -.8, 3.7, -1.0, -.3, 2.4, -1.3, 0, -1, -1.3, 0, -2.4, -1.3, .8 * s, -3.3, -1.3, 0, -4.2, -1.3, -.8 * s, -6, -1.3, 0, -9, -1.3, 0);
            var blue = _knPts(9, -.6, 0, 6, -.6, 0, 4.15, -.6, .8, 2.4, -.6, 0, -1.4, -.6, 0, -2.1, -1.0, -.3 * s, -2.4, -1.3, -.8 * s, -3.0, -1.75, -.2 * s, -3.8, -1.7, .3 * s, -4.2, -1.3, .8 * s, -4.5, -.5, .2 * s, -4.5, .5, -.2 * s, -4.2, 1.3, -.8 * s, -3.8, 1.7, -.3 * s, -3.0, 1.75, .2 * s, -2.4, 1.3, .8 * s, -2.1, 1.0, .3 * s, -1.4, .6, 0, 2.4, .6, 0, 4.15, .6, -.8, 6, .6, 0, 9, .6, 0);
            return new KnotDef { r = .3, ropes = new List<KnRope> { new KnRope { col = "#e46a5a", P = red }, new KnRope { col = "#4f86c6", P = blue } } };
        }

        /* ---- a kötél rajza a táblán: mélység szerint rendezett szakaszok, körvonal + szín + fény + sodrás-csíkok ---- */
        public static KnPrepR knPrep(KnotDef K)
        {
            if (K._prep != null) return K._prep; var segs = new List<KnSeg>(); var bb = new double[] { 1e9, 1e9, -1e9, -1e9 };
            K.ropes.forEach((R, ri) =>
            {
                if (R.hide) return; var pts = knCurve(R.P, 10); double L = 0; var acc = new List<double> { 0 };
                for (int i = 1; i < pts.Count; i++) { L += JsMath.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); acc.Add(L); }
                double sp = R.split != null ? (R.split.Value / (R.P.Count - 1)) * (pts.Count - 1) : -1;
                for (int i = 1; i < pts.Count; i++) segs.Add(new KnSeg { a = pts[i - 1], b = pts[i], z = (pts[i - 1][2] + pts[i][2]) / 2, ri = ri, i = i, s0 = acc[i - 1] / L, s1 = acc[i] / L, stand = sp >= 0 && i <= sp, r = or_(R.r ?? 0.0, K.r), col = R.col });
                pts.forEach((p) => { bb = new double[] { JsMath.min(bb[0], p[0]), JsMath.min(bb[1], p[1]), JsMath.max(bb[2], p[0]), JsMath.max(bb[3], p[1]) }; });
            });
            var o = K.obj;
            if (o != null) { var ob = o.k == "ring" ? new double[] { o.cx - o.R - 2.6, o.cy - o.R - o.t, o.cx + o.R + o.t, o.cy + o.R + o.t } : o.k == "post" ? new double[] { -o.r, o.y0, o.r, o.y1 } : new double[] { -5.8, -1, 5.8, 1 }; bb = new double[] { JsMath.min(bb[0], ob[0]), JsMath.min(bb[1], ob[1]), JsMath.max(bb[2], ob[2]), JsMath.max(bb[3], ob[3]) }; }
            segs.sort((a, b) => a.z - b.z); K._prep = new KnPrepR { segs = segs, bb = bb }; return K._prep;
        }
        public static readonly KnColors KN_COL = new KnColors { stand = "#3f78c4", work = "#d94a3a" };

        /* rajzolás: (cx, cy) közép, s = méretarány; u = meddig látszik a kötél (0..1, kötelenként sorban); mode: "two" = álló kék / dolgozó piros */
        public static KnTip knDraw(Canvas2D g, KnotDef K, double cx, double cy, double s, double? u = null, string mode = null)
        {
            var P = knPrep(K); int nR = K.ropes.filter((R) => !R.hide).Count;
            Func<KnSeg, double> vis = (sg) => { if (u == null || u >= 1) return 1; double ui = u.Value * nR - sg.ri; return ui >= sg.s1 ? 1 : ui <= sg.s0 ? 0 : (ui - sg.s0) / (sg.s1 - sg.s0); };
            Func<double[], double> X = (p) => cx + p[0] * s; Func<double[], double> Y = (p) => cy - p[1] * s; KnTip tip = null;
            double objZ = K.obj != null ? or_(K.obj.z, 0.0) : 1e9; bool objDone = false;
            Action drawObj = () =>
            {
                objDone = true; if (K.obj == null) return; var o = K.obj; g.save();
                if (o.k == "post") { double w = o.r * 2 * s; var gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, "#5a3a1e"); gr.addColorStop(.35, "#b8864e"); gr.addColorStop(1, "#4a2e16"); g.fillStyle = gr; g.fillRect(cx - w / 2, cy - o.y1 * s, w, (o.y1 - o.y0) * s); g.fillStyle = "rgba(0,0,0,.18)"; for (int k = 0; k < 6; k++) g.fillRect(cx - w / 2 + (k * .17) * w, cy - o.y1 * s, .6, (o.y1 - o.y0) * s); }
                if (o.k == "ring") { g.lineWidth = o.t * 2 * s; g.strokeStyle = "#8a8f96"; g.beginPath(); g.arc(cx + o.cx * s, cy - o.cy * s, o.R * s, 0, TAU); g.stroke(); g.lineWidth = o.t * .7 * s; g.strokeStyle = "#d8dde3"; g.beginPath(); g.arc(cx + o.cx * s, cy - o.cy * s, o.R * s, JsMath.PI * .9, JsMath.PI * 1.6); g.stroke(); g.fillStyle = "#6a7078"; uiRR(g, cx + (o.cx - o.R - 2.4) * s, cy - 1.6 * s, 1.6 * s, 3.2 * s, .4 * s); g.fill(); }
                if (o.k == "cleat") { g.fillStyle = "#9aa0a8"; g.beginPath(); g.ellipse(cx, cy, 5.6 * s, .9 * s, 0, 0, TAU); g.fill(); g.fillStyle = "#c9ced5"; g.beginPath(); g.ellipse(cx, cy - .15 * s, 5.4 * s, .62 * s, 0, 0, TAU); g.fill(); g.fillStyle = "#7d838b"; uiRR(g, cx - 2.2 * s, cy - 1.15 * s, 4.4 * s, 2.3 * s, .8 * s); g.fill(); new List<double> { -1.4, 1.4 }.forEach((d) => { g.fillStyle = "#4a4f56"; g.beginPath(); g.arc(cx + d * s, cy, .35 * s, 0, TAU); g.fill(); }); }
                g.restore();
            };
            P.segs.forEach((sg) =>
            {
                if (!objDone && sg.z >= objZ) drawObj(); double v = vis(sg); if (v <= 0) return; var a = sg.a; var b = v < 1 ? new double[] { a[0] + (sg.b[0] - a[0]) * v, a[1] + (sg.b[1] - a[1]) * v } : sg.b;
                string col = mode == "two" ? (sg.stand ? KN_COL.stand : KN_COL.work) : sg.col; double w = sg.r * 2 * s;
                g.lineCap = "butt"; g.strokeStyle = "rgba(40,28,16,.9)"; g.lineWidth = w + 1.1; g.beginPath(); g.moveTo(X(a), Y(a)); g.lineTo(X(b), Y(b)); g.stroke();
                g.lineCap = "round"; g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.strokeStyle = "rgba(255,255,255,.38)"; g.lineWidth = w * .3; g.beginPath(); g.moveTo(X(a) - w * .12, Y(a) - w * .12); g.lineTo(X(b) - w * .12, Y(b) - w * .12); g.stroke();
                /* sodrás: rövid ferde csíkok */
                double dx = X(b) - X(a), dy = Y(b) - Y(a), dl = or_(JsMath.hypot(dx, dy), 1.0);
                if ((sg.i % 2) == 0 && dl > .2) { double mx = (X(a) + X(b)) / 2, my = (Y(a) + Y(b)) / 2, nx = -dy / dl, ny = dx / dl, tx = dx / dl, ty = dy / dl; g.strokeStyle = "rgba(60,40,20,.38)"; g.lineWidth = JsMath.max(.35, w * .14); g.beginPath(); g.moveTo(mx + nx * w * .42 - tx * w * .25, my + ny * w * .42 - ty * w * .25); g.lineTo(mx - nx * w * .42 + tx * w * .25, my - ny * w * .42 + ty * w * .25); g.stroke(); }
                if (v < 1) tip = new KnTip { x = X(b), y = Y(b), w = w, col = col };
            });
            if (!objDone) drawObj();
            if (tip != null) { g.fillStyle = "#1a1a1a"; g.beginPath(); g.arc(tip.x, tip.y, tip.w * .55, 0, TAU); g.fill(); g.strokeStyle = "#ffd166"; g.lineWidth = .8; g.beginPath(); g.arc(tip.x, tip.y, tip.w * 1.1 + JsMath.sin(performance.now() / 180) * .4, 0, TAU); g.stroke(); }
            return tip;
        }
        /* a csomó a tábla egy téglalapjába illesztve */
        public static KnFitR knFit(KnotDef K, double x, double y, double w, double h)
        {
            var P = knPrep(K); var bb = P.bb; double s = JsMath.min(w / (bb[2] - bb[0] + 2), h / (bb[3] - bb[1] + 2));
            return new KnFitR { cx = x + w / 2 - (bb[0] + bb[2]) / 2 * s, cy = y + h / 2 + (bb[1] + bb[3]) / 2 * s, s = s };
        }
        /* tábla-háttér: sötétkék filc fakeretben (mint a hajós csomótáblákon) */
        public static void knBg(Canvas2D g, string title)
        {
            var gr = g.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, "#16324f"); gr.addColorStop(1, "#0d2238"); g.fillStyle = gr; g.fillRect(0, 0, 300, 190); g.fillStyle = "rgba(255,255,255,.03)"; for (int i = 0; i < 60; i++) g.fillRect((i * 53) % 300, (i * 29) % 190, 1, 1);
            g.strokeStyle = "#c9a23a"; g.lineWidth = 1.2; g.strokeRect(5, 5, 290, 180); if (Js.truthy(title)) { g.fillStyle = "#f2d488"; uiRR(g, 90, 166, 120, 16, 3); g.fill(); kT(g, title, 150, 174.5, 7.6, "#2a1a0a", "center", 900); }
        }
        /* periódus: kötés 6 mp, tartás 3,5 mp */
        public delegate double KnUFn(double t, double per = 0);
        public static readonly KnUFn knU = (t, per) => { double q = t % or_(per, 9.5); return JsMath.min(1, q / 6); };
        // BR2-TODO: a lecke-objektumok ({ s, t, say, d }) JsObj-ként; d: Action<Canvas2D, double>.
        public static List<JsObj> LX_CSO;
        /* @@2D-END */

        /* =================================================================== A CSOMÓZÓHÁZ BERENDEZÉSE (3D) */
        public static readonly KhState KH = new KhState();

        /* kötél-textúra: három, egymás mellett futó, árnyalt pászma ferdén – a cső mentén ismétlődve sodrott kötélnek látszik */
        public static THREE.Material khRopeTex(string col)
        {
            if (KH.ropeM.has(col)) return KH.ropeM[col]; var c = new THREE.Color(col); var hs = new THREE.HSL(); c.getHSL(hs);
            var tx = canvasTex(128, 64, (g, w, h) =>
            {
                g.fillStyle = col; g.fillRect(0, 0, w, h);
                for (int k = -3; k < 6; k++)
                {
                    double x0 = k * w / 3.0; var gr = g.createLinearGradient(x0, 0, x0 + w / 3.0, 0);
                    gr.addColorStop(0, $"hsla({Js.str(hs.h * 360)},{Js.str(hs.s * 100)}%,{Js.str(JsMath.max(5, hs.l * 100 - 22))}%,1)"); gr.addColorStop(.45, $"hsla({Js.str(hs.h * 360)},{Js.str(hs.s * 100)}%,{Js.str(JsMath.min(95, hs.l * 100 + 10))}%,1)"); gr.addColorStop(1, $"hsla({Js.str(hs.h * 360)},{Js.str(hs.s * 100)}%,{Js.str(JsMath.max(5, hs.l * 100 - 22))}%,1)");
                    g.fillStyle = gr; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + w / 3.0, 0); g.lineTo(x0 + w / 3.0 + w * .5, h); g.lineTo(x0 + w * .5, h); g.closePath(); g.fill();
                }
                g.fillStyle = "rgba(0,0,0,.08)"; for (int i = 0; i < 160; i++) g.fillRect(JsMath.random() * w, JsMath.random() * h, 1, 1);
            }, new JsObj { ["repeat"] = new List<double> { 1, 1 } });
            var m = std(new THREE.MatParams { map = tx, roughness = .88 }); KH.ropeM[col] = m; return m;
        }
        /* kötél-cső pontsorból: a textúra a hossz mentén a vastagsághoz igazodik */
        public static THREE.Mesh khTube(List<double[]> P, double r, string col, THREE.Object3D parent, double seg = 0, bool closed = false)
        {
            var curve = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(p[0], p[1], p[2])), closed, "catmullrom", .5); double L = curve.getLength(), n = JsMath.max(12, JsMath.min(600, or_(seg, JsMath.round(L / r * 1.6))));
            var geo = new THREE.TubeGeometry(curve, n, r, 7, closed); var uv = geo.attributes.uv; for (int i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * L / (r * 4.2)); var m = mesh(geo, khRopeTex(col), parent); return m;
        }
        /* csomó a csomótáblára: a görbék (egység ≈ kötélvastagság) méterre skálázva */
        public static THREE.Group khKnot(KnotDef K, THREE.Object3D parent, double x, double y, double sc, List<string> colOver = null)
        {
            var g = new THREE.Group(); g.position.set(x, y, 0); parent.add(g);
            K.ropes.forEach((R, i) => { if (R.hide && K.obj == null) return; var P = knCurve(R.P, 4).map((p) => new double[] { p[0] * sc, p[1] * sc, p[2] * sc + .012 }); khTube(P, or_(R.r ?? 0.0, K.r) * sc * .92, (colOver != null && i < colOver.Count && Js.truthy(colOver[i])) ? colOver[i] : R.col, g); });
            if (K.obj != null && K.obj.k == "post") mesh(new THREE.CylinderGeometry(K.obj.r * sc, K.obj.r * sc, (K.obj.y1 - K.obj.y0) * sc * .8, 14).translate(0, 0, .012), std(new THREE.MatParams { color = "#9a6a3a", roughness = .6 }), g);
            if (K.obj != null && K.obj.k == "ring") mesh(new THREE.TorusGeometry(K.obj.R * sc, K.obj.t * sc, 10, 32).translate(K.obj.cx * sc, K.obj.cy * sc, .012), std(new THREE.MatParams { color = "#b8bcc2", metalness = .8, roughness = .3 }), g);
            if (K.obj != null && K.obj.k == "cleat") { var cl = std(new THREE.MatParams { color = "#c9ced5", metalness = .75, roughness = .3 }); mesh(new THREE.CapsuleGeometry(.75 * sc, 9.2 * sc, 4, 10).rotateZ(JsMath.PI / 2).translate(0, 0, .03), cl, g); mesh(new THREE.BoxGeometry(4.4 * sc, 1.6 * sc, .02), cl, g).position.z = .012; }
            return g;
        }
        /* török fej (Turk's head) egy hengeren: p szál × q öböl – tórusz-csomó a henger palástjára simítva */
        public static THREE.Mesh khTurks(double R, double H, double p, double q, double r, string col, THREE.Object3D parent)
        {
            var P = new List<double[]>(); int N = 220;
            for (int i = 0; i <= N; i++) { double t = (double)i / N * TAU * q; double a = t * p / q, rr = R + r * 1.1 * JsMath.cos(t), y = H * .5 * JsMath.sin(t); P.Add(new double[] { JsMath.cos(a) * rr, y, JsMath.sin(a) * rr }); }
            return khTube(P, r, col, parent, 360, true);
        }
        /* majomököl: három, egymásra merőleges, háromszoros menet egy gömb körül */
        public static THREE.Group khMonkey(double R, double r, string col, THREE.Object3D parent)
        {
            var g = new THREE.Group(); parent.add(g); mesh(new THREE.SphereGeometry(R * .9, 14, 10), std(new THREE.MatParams { color = "#6b4a2a" }), g);
            for (int ax = 0; ax < 3; ax++) for (int k = -1; k <= 1; k++)
                {
                    var P = new List<double[]>();
                    for (int i = 0; i <= 40; i++) { double a = i / 40.0 * TAU, o = k * r * 2.05, rr = JsMath.sqrt(JsMath.max(.0001, (R + r) * (R + r) - o * o)); var v = new double[] { JsMath.cos(a) * rr, JsMath.sin(a) * rr, o }; P.Add(ax == 0 ? v : ax == 1 ? new double[] { v[2], v[0], v[1] } : new double[] { v[1], v[2], v[0] }); }
                    khTube(P, r, col, g, 60, true);
                }
            return g;
        }
        // BR2-TODO: a ház (h: { box: { x0, x1, z0, z1 } }) és a környezet (C: { F }) JsObj-ként érkezik.
        public static void knotHouseBuild(THREE.Object3D G, JsObj h, JsObj C)
        {
            var B = h.Get<JsObj>("box"); double F = C.num("F"), x0 = B.num("x0"), x1 = B.num("x1"), z0 = B.num("z0"), z1 = B.num("z1"), xc = (x0 + x1) / 2, zc = (z0 + z1) / 2;
            var wood = std(new THREE.MatParams { color = "#6b4a2a", roughness = .55 }); var dark = std(new THREE.MatParams { color = "#3a2616", roughness = .5 }); var brass = std(new THREE.MatParams { color = "#c9973a", roughness = .3, metalness = .85 });
            var COLS = new List<string> { "#e46a5a", "#4f86c6", "#e9c46a", "#3faa6a", "#f08a2a", "#e7dcc0", "#8a5ac8", "#ffffff", "#2a2a2a" };
            /* ---- NYUGATI FAL: a nagy CSOMÓTÁBLA – sötétkék filc, lakkozott keret kötélszegéllyel, 9 valódi csomó réztáblácskával ---- */
            {
                var P = new THREE.Group(); P.position.set(x0 + .2, F + 1.62, zc - .05); P.rotation.y = JsMath.PI / 2; G.add(P); double W2 = 3.3, H2 = 1.5;   /* 2026-11-16 éjjel: 5 × 2 csomó (a halászcsomóval) – szélesebb tábla */
                var felt = canvasTex(704, 320, (g, w, hh) => { var gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#1a3a5c"); gr.addColorStop(1, "#102a44"); g.fillStyle = gr; g.fillRect(0, 0, w, hh); for (int i = 0; i < 2600; i++) { g.fillStyle = $"rgba(255,255,255,{Js.str(JsMath.random() * .04)})"; g.fillRect(JsMath.random() * w, JsMath.random() * hh, 1, 1); } g.fillStyle = "#f2d488"; g.font = "900 22px Georgia, serif"; g.textAlign = "center"; g.fillText("HAJÓS CSOMÓK · ZEPHYR KIKÖTŐ", w / 2.0, 26); });
                mesh(new THREE.PlaneGeometry(W2, H2), basic(new THREE.MatParams { map = felt }), P); var lac = std(new THREE.MatParams { color = "#7a4a22", roughness = .25, metalness = .05 });
                new List<double[]> { new double[] { 0, H2 / 2 + .05, W2 + .2, .1 }, new double[] { 0, -H2 / 2 - .05, W2 + .2, .1 }, new double[] { -W2 / 2 - .05, 0, .1, H2 }, new double[] { W2 / 2 + .05, 0, .1, H2 } }.forEach((e) => mesh(new THREE.BoxGeometry(e[2], e[3], .05).translate(e[0], e[1], .015), lac, P));
                {
                    var pts = new List<double[]>(); double hw = W2 / 2 + .13, hh = H2 / 2 + .13;
                    for (int i = 0; i <= 160; i++) { double u = i / 160.0; double x, y; if (u < .25) { x = -hw + u * 4 * 2 * hw; y = hh; } else if (u < .5) { x = hw; y = hh - (u - .25) * 4 * 2 * hh; } else if (u < .75) { x = hw - (u - .5) * 4 * 2 * hw; y = -hh; } else { x = -hw; y = -hh + (u - .75) * 4 * 2 * hh; } pts.Add(new double[] { x, y, .04 }); }
                    khTube(pts, .022, "#e7dcc0", P, 300, true);
                }
                var L = new List<string[]> { new[] { "nyolc", "KÖTÉLVÉG NYOLCAS" }, new[] { "reff", "REFFCSOMÓ" }, new[] { "szorito", "SZORÍTÓ NYOLCAS" }, new[] { "palstek", "PALSTEK" }, new[] { "halasz", "HALÁSZCSOMÓ" }, new[] { "kor", "KÖR ÉS KÉT FÉLSTEK" }, new[] { "bika", "LEKÖTÉS BIKÁRA" }, new[] { "szovo", "SZÖVŐCSOMÓ" }, new[] { "kofa", "KOFACSOMÓ ✗" }, new[] { "turk", "TÖRÖK FEJ" } };
                L.forEach((kn, i) =>
                {
                    string k = kn[0], n = kn[1];
                    double cx = -W2 / 2 + .36 + (i % 5) * .645, cy = H2 / 2 - .5 - JsMath.floor(i / 5.0) * .6;
                    if (k == "turk") { var tg = new THREE.Group(); tg.position.set(cx, cy + .06, .07); P.add(tg); mesh(new THREE.CylinderGeometry(.045, .045, .3, 16).rotateZ(JsMath.PI / 2), std(new THREE.MatParams { color = "#9a6a3a", roughness = .5 }), tg); var tk = khTurks(.052, .07, 3, 5, .011, "#e7dcc0", tg); tk.rotation.z = JsMath.PI / 2; }
                    else { var K = KNOT[k]; var pb = knPrep(K).bb; double sc = JsMath.min(.54 / (pb[2] - pb[0] + 1), .36 / (pb[3] - pb[1] + 1)); khKnot(K, P, cx - (pb[0] + pb[2]) / 2 * sc, cy + .03 - (pb[1] + pb[3]) / 2 * sc, sc); }
                    var pl = canvasTex(296, 52, (g, w, hh) => { var gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#f2d488"); gr.addColorStop(1, "#b8862a"); g.fillStyle = gr; g.fillRect(0, 0, w, hh); g.fillStyle = k == "kofa" ? "#8a1d1d" : "#3a2a10"; g.font = "900 24px Georgia, serif"; g.textAlign = "center"; g.fillText(n, w / 2.0, 35); }); var p = mesh(new THREE.PlaneGeometry(.58, .102), basic(new THREE.MatParams { map = pl }), P); p.position.set(cx, cy - .25, .02);
                });
            }
            /* ---- KELETI FAL: fogasokon feltekert, sokszínű kötelek; alattuk a gyakorlópad (bika, karika, cölöp, két színű gyakorlókötelek) ---- */
            {
                var P = new THREE.Group(); P.position.set(x1 - .2, F, zc); P.rotation.y = -JsMath.PI / 2; G.add(P); mesh(new THREE.BoxGeometry(3.6, .1, .06).translate(0, 2.25, .03), dark, P);
                for (int k = 0; k < 7; k++)
                {
                    double x = -1.55 + k * .52; string col = COLS[k]; mesh(new THREE.CylinderGeometry(.02, .02, .2, 8).rotateX(JsMath.PI / 2).translate(x, 2.2, .12), brass, P); var coil = new THREE.Group(); coil.position.set(x, 1.92, .1); P.add(coil);
                    /* lógó tekercs: a menetek nem egyformák – kicsit eltérő hosszúak, elcsúsznak és elfordulnak, így látszanak külön a menetek */
                    for (int q = 0; q < 8; q++) { double rr = .15 + ((q * 37) % 7) * .006, ln = 1.55 + ((q * 53) % 5) * .07, tilt = ((q * 29) % 9 - 4) * .035; var P2 = new List<double[]>(); for (int i = 0; i <= 30; i++) { double a = i / 30.0 * TAU, xx = JsMath.sin(a) * rr, yy = -(1 - JsMath.cos(a)) * rr * ln; P2.Add(new double[] { xx * JsMath.cos(tilt) - yy * JsMath.sin(tilt) + (q - 3.5) * .006, xx * JsMath.sin(tilt) + yy * JsMath.cos(tilt) + .14, (q - 3.5) * .017 + JsMath.sin(a) * .01 }); } khTube(P2, .012, col, coil, 44, true); }
                    /* a tekercs nyakán körbecsavart vég */
                    for (int q = 0; q < 4; q++) { var P3 = new List<double[]>(); for (int i = 0; i <= 20; i++) { double a = i / 20.0 * TAU; P3.Add(new double[] { JsMath.cos(a) * .035, .16 - q * .022, JsMath.sin(a) * .07 }); } khTube(P3, .012, col, coil, 24, true); }
                }
                /* gyakorlópad */
                var bench = new THREE.Group(); bench.position.set(0, 0, .45); P.add(bench); mesh(new THREE.BoxGeometry(2.8, .07, .55).translate(0, .82, 0), wood, bench);
                new List<double[]> { new double[] { -1.3, -.22 }, new double[] { 1.3, -.22 }, new double[] { -1.3, .22 }, new double[] { 1.3, .22 } }.forEach((e) => mesh(new THREE.BoxGeometry(.07, .82, .07).translate(e[0], .41, e[1]), dark, bench));
                var steel = std(new THREE.MatParams { color = "#c9ced5", metalness = .75, roughness = .3 });
                { var cl = new THREE.Group(); cl.position.set(-.9, .86, 0); bench.add(cl); mesh(new THREE.CapsuleGeometry(.03, .22, 4, 10).rotateZ(JsMath.PI / 2).translate(0, .06, 0), steel, cl); mesh(new THREE.BoxGeometry(.1, .06, .05).translate(0, .03, 0), steel, cl); }
                { var rg = mesh(new THREE.TorusGeometry(.08, .012, 8, 24), steel, bench); rg.position.set(0, .97, -.2); mesh(new THREE.BoxGeometry(.05, .1, .05).translate(0, .88, -.2), steel, bench); }
                { mesh(new THREE.CylinderGeometry(.05, .05, .5, 14).translate(.9, 1.1, 0), std(new THREE.MatParams { color = "#9a6a3a", roughness = .6 }), bench); }
                /* két színű gyakorlókötelek a padon (piros = dolgozó szár, kék = álló szár) – lazán, kanyarogva */
                for (int k = 0; k < 3; k++) { var P4 = new List<double[]>(); double ox = -1.1 + k * .55; for (int i = 0; i <= 14; i++) { double u = i / 14.0; P4.Add(new double[] { ox + u * .45, .865, -.15 + JsMath.sin(u * 6 + k) * .08 + u * .25 }); } khTube(P4.slice(0, 8), .009, "#3f78c4", bench, 30); khTube(P4.slice(7), .009, "#d94a3a", bench, 30); }
                var sign = canvasTex(512, 96, (g, w, hh) => { g.fillStyle = "#f4ead0"; g.fillRect(0, 0, w, hh); g.fillStyle = "#3a2a10"; g.font = $"900 30px {UIF}"; g.textAlign = "center"; g.fillText("GYAKORLÓPAD – kösd meg te is!", w / 2.0, 40); g.font = $"700 22px {UIF}"; g.fillText("kék: álló szár · piros: dolgozó szár", w / 2.0, 76); }); var sp = mesh(new THREE.PlaneGeometry(.9, .17), basic(new THREE.MatParams { map = sign }), bench); sp.position.set(0, .7, .28);
            }
            /* ---- MENNYEZET: csomós mászókötél, csengő fonott csengőkötéllel, török fejes díszoszlop ---- */
            {
                double cx2 = xc + .3, cz2 = z0 + 1.3; var P5 = new List<double[]>(); for (int i = 0; i <= 34; i++) P5.Add(new double[] { cx2 + JsMath.sin(i * .3) * .01, F + 3.6 - i * .1, cz2 });
                P5.Add(new double[] { cx2 + .2, F + .1, cz2 + .1 }); P5.Add(new double[] { xc + 1.1 - .04, F + .05, z0 + 1.5 }); var climb = new THREE.Group(); G.add(climb); khTube(P5, .025, "#e7dcc0", climb, 90);
                for (int k = 0; k < 6; k++) { double yk = F + 3.1 - k * .42; var kn = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 9).scale(1, 1.3, 1), khRopeTex("#e7dcc0")); kn.position.set(cx2, yk, cz2); climb.add(kn); W.disposables.push(kn.geometry); }
            }
            {
                var bell = new THREE.Group(); bell.position.set(x1 - .7, F + 2.55, z0 + .55); G.add(bell); mesh(new THREE.BoxGeometry(.06, .06, .45).translate(0, .25, -.2), dark, bell);
                var bp = new List<THREE.Vector2>(); for (int i = 0; i <= 30; i++) { double y = i / 30.0, r = .09 + .06 * JsMath.pow(y, 2.5); bp.Add(new THREE.Vector2(r * (1 - .12 * JsMath.sin(y * JsMath.PI)), -y * .2)); }
                mesh(new THREE.LatheGeometry(bp, 24), std(new THREE.MatParams { color = "#d4a43a", metalness = .9, roughness = .25, side = THREE.DoubleSide }), bell).position.y = .2;
                var BR = new List<double[]>(); for (int i = 0; i <= 40; i++) BR.Add(new double[] { JsMath.sin(i * .9) * .006, -.02 - i * .02, JsMath.cos(i * .9) * .006 }); var br = new THREE.Group(); br.position.y = 0; bell.add(br);
                JsArray.range(3).forEach((k) => khTube(BR.map((e) => new double[] { e[0] + JsMath.cos(e[1] * 40 + k * 2.1) * .012, e[1], e[2] + JsMath.sin(e[1] * 40 + k * 2.1) * .012 }), .009, new[] { "#e7dcc0", "#d94a3a", "#3f78c4" }[k], br, 80));
                var tk = khTurks(.02, .04, 3, 5, .007, "#e9c46a", br); tk.position.y = -.85; br.userData["noMerge"] = true; KH.anim.push((t, _dt) => { br.rotation.z = JsMath.sin(t * 1.3) * .04; });
            }
            {
                var post = new THREE.Group(); post.position.set(x0 + .5, F, z0 + .55); G.add(post); mesh(new THREE.CylinderGeometry(.07, .08, 2.2, 14).translate(0, 1.1, 0), std(new THREE.MatParams { color = "#7a5a3a", roughness = .6 }), post);
                new List<double> { .55, 1.25, 1.95 }.forEach((y, i) => { var tk = khTurks(.075, .1, 3, 5, .016, COLS[i], post); tk.position.y = y; });
            }
            /* ---- PADLÓ: flamand tekercs (lapos spirál) és egy majomököl dobókötéllel ---- */
            { var P6 = new List<double[]>(); for (int i = 0; i <= 420; i++) { double a = i / 420.0 * TAU * 9, r = .04 + i / 420.0 * .42; P6.Add(new double[] { xc + 1.1 + JsMath.cos(a) * r, F + .045, z0 + 1.5 + JsMath.sin(a) * r }); } khTube(P6, .024, "#e7dcc0", G, 900); }
            { var mk = khMonkey(.05, .012, "#e46a5a", G); mk.position.set(xc + 1.75, F + .07, z0 + 2.2); var P7 = new List<double[]>(); for (int i = 0; i <= 20; i++) P7.Add(new double[] { xc + 1.75 - i * .04, F + .03, z0 + 2.2 + JsMath.sin(i * .5) * .08 }); khTube(P7, .01, "#e46a5a", G, 40); }
            /* ---- ÉSZAKI FAL: kötélpuffer és díszfonat az ajtó mellett ---- */
            {
                var fp = new THREE.Group(); fp.position.set(x0 + 1.2, F + 1.5, z0 + .22); G.add(fp); var P8 = new List<double[]>();
                for (int i = 0; i <= 200; i++) { double t = i / 200.0, a = t * TAU * 14; P8.Add(new double[] { JsMath.cos(a) * .1 * (1 - JsMath.pow(2 * t - 1, 8)), .32 - t * .64, JsMath.sin(a) * .1 * (1 - JsMath.pow(2 * t - 1, 8)) + .1 }); }
                khTube(P8, .016, "#4f86c6", fp, 500); khTube(_knPts(0, .32, .1, 0, .55, .02, 0, .7, 0), .012, "#4f86c6", fp, 20);
            }
            /* a régi rajzolt csomótábla helyén a vizsgacsomók listája */
            {
                var tx = canvasTex(512, 640, (g, w, hh) =>
                {
                    g.fillStyle = "#f4ead0"; g.fillRect(0, 0, w, hh); g.fillStyle = "#7a4ea3"; g.fillRect(0, 0, w, 74); g.fillStyle = "#fff"; g.font = $"900 34px {UIF}"; g.textAlign = "center"; g.fillText("A HAJÓS CSOMÓK", w / 2.0, 50); g.fillStyle = "#2a1a0a"; g.textAlign = "left"; g.font = $"800 27px {UIF}";
                    new List<string> { "1. Kötélvég nyolcas", "2. Reffcsomó", "3. Szorító nyolcas", "4. Palstek", "5. Halászcsomó", "6. Horgonycsomó", "7. Lekötés bikára", "+ szövőcsomó", "+ kör és két félstek" }.forEach((s, i) => g.fillText(s, 34, 122 + i * 52)); g.font = "italic 600 20px Georgia, serif"; g.fillStyle = "#5a4a2a"; g.fillText("A csomó a kötél szilárdságának", 34, 596); g.fillText("40–80%-át hagyja meg.", 34, 620);
                });
                var p = mesh(new THREE.PlaneGeometry(.62, .78), basic(new THREE.MatParams { map = tx }), G); p.position.set(x1 - .2, F + 1.62, z1 - .75); p.rotation.y = -JsMath.PI / 2;
            }
        }
        public static void knotHouseTick(double dt) { double t = W.t; KH.anim.forEach((f) => { try { f(t, dt); } catch (Exception) { } }); }

        // ------------------------------------------------------------------ a fájl legfelső szintű utasításai, sorrendben
        static void Load_05w()
        {
            /* ---- a csomók ---- */
            /* 1. kötélvég nyolcas: álló szár balról; hurok fölötte; a vég az álló szár mögött körbe, majd át a hurkon (4 keresztezés, váltakozva) */
            KNOT["nyolc"] = new KnotDef { r = .42, ropes = new List<KnRope> { new KnRope { col = "#e7dcc0", split = 6, P = _knPts(-10.5, 0, 0, -8, 0, 0, -6.5, 0, .8, -4.5, 0, 0, -3, 0, -.8, -1.5, 0, .8, .5, .2, 0, 2.5, 1.6, 0, 2.6, 4, 0, 1, 5.5, 0, -1.2, 5.2, 0, -2.4, 3.6, -.6, -3, 1.5, 0, -3.2, 0, .9, -3.4, -1.6, .2, -4.6, -3, 0, -6.6, -2.6, -.4, -6.8, 0, -.9, -6.4, 2, -.2, -5, 3.2, .3, -2.6, 2.7, .9, -.6, 2.4, .3, -.9, 1.0, -.3, -1.0, 0, -.9, -1.0, -1.4, -.5, -.4, -3.6, -.2, .3, -5.6, 0) } } };
            KNOT["reff"] = knReef(false); KNOT["kofa"] = knReef(true);
            /* 3. szorító nyolcas (clove hitch) függőleges cölöpön: elöl átló, alatta a két szár ellentétes irányba fut ki */
            CLOVE = _knPts(-8, -.3, .4, -3, -.3, .9, -.3, -.3, 1.9, 1.4, -.6, 1.0, 1.95, -.9, 0, 0, -1.3, -1.95, -1.95, -1.7, 0, -1.3, -2.0, 1.4, 0, -.3, 2.9, 1.3, 1.5, 1.4, 1.95, 1.8, 0, 0, 2.1, -1.95, -1.95, 2.0, 0, -1.3, 1.6, 1.4, -.2, .35, 1.9, 1.5, .45, 1.2, 3.5, .5, .6, 8, .6, .3);
            KNOT["szorito"] = new KnotDef { r = .35, obj = new KnObj { k = "post", r = 1.6, y0 = -9, y1 = 9 }, ropes = new List<KnRope> { new KnRope { col = "#e7dcc0", split = 2, P = CLOVE } } };
            /* 4. palstek (bowline): az álló szárban kis hurok („tó”), a dolgozó szár alulról át rajta, az álló szár („fa”) mögött körbe, majd vissza a tóba */
            BOWL_SMALL = _knPts(0, 9, 0, 0, 5, 0, 0, 2.6, -.3, -.15, 2.05, -.2, -1.05, 1.3, 0, -.8, .1, .15, .4, -.15, .25, 1.15, .7, .3, .9, 1.8, .4, .15, 2.35, .55, -.7, 2.6, .4);
            BOWL_END = _knPts(1.6, -1.3, -.4, .6, -.2, -.7, .45, 1.0, -.1, .45, 2.0, .9, .6, 3.3, .3, .3, 4.3, -.6, -.6, 4.0, -.4, -.75, 3.0, .4, -.35, 2.1, .9, -.1, .9, 0, .1, -.4, -.8, .2, -2.5, -.3, .1, -3.8, 0);
            KNOT["palstek"] = new KnotDef { r = .28, ropes = new List<KnRope> { new KnRope { col = "#e7dcc0", split = 9, P = BOWL_SMALL.concat(_knPts(-2.2, 1.2, .1, -3.0, -2.4, 0, -2.4, -6, 0, 0, -7.2, 0, 2.4, -6, 0, 2.8, -2.6, 0), BOWL_END) } } };
            /* 5. kör és két félstek karikán: két teljes kör a karika rúdján, majd a két félstek az álló száron (együtt egy szorító nyolcast adnak) */
            {
                var P = _knPts(9, -1.0, 0, 4, -1.0, 0, -2.6, -1.0, 0);
                for (int k = 0; k <= 16; k++) { double th = k / 16.0 * TAU * 2, y = -1.0 + k / 16.0 * 1.9; P.Add(new double[] { -4.6 + .95 * JsMath.cos(th), y, .95 * JsMath.sin(th) }); }
                P.Add(new double[] { -2.4, 1.2, 0 }); P.Add(new double[] { 0, 1.9, 0 }); P.Add(new double[] { 1.5, 2.5, .1 }); double k0 = .44, x0 = 2.5, y0 = -1.0;
                CLOVE.slice(1).forEach((e) => { double X = e[0], Y = e[1], Z = e[2]; P.Add(new double[] { x0 + Y * k0, y0 - X * k0, Z * k0 + (JsMath.abs(X) > 5 ? 0 : 0) }); });
                KNOT["kor"] = new KnotDef { r = .34, obj = new KnObj { k = "ring", cx = -7, cy = 0, R = 2.4, t = .5 }, ropes = new List<KnRope> { new KnRope { col = "#e7dcc0", split = 2, P = P } } };
            }
            /* 6. lekötés bikára (felülnézet): kör a talp körül, két nyolcas a szarvak fölött, a végén lefogó hurok – felülről egy szár fog le két párhuzamosat */
            KNOT["bika"] = new KnotDef { r = .4, obj = new KnObj { k = "cleat", z = 1.2 }, ropes = new List<KnRope> { new KnRope { col = "#e7dcc0", split = 2, P = _knPts(-14, -3.2, .5, -7, -2.2, .6, -2, -1.55, .6, 2.5, -1.5, .6, 4.9, -1.0, .6, 5.4, .3, .6, 3.6, 1.45, .6, 0, 1.6, .6, -3.6, 1.45, .6, -5.3, .7, .6, -5.2, -.8, .6, -3.4, -1.2, 1.7, 0, 0, 2.6, 3.4, 1.2, 1.7, 5.3, .8, .6, 5.3, -.8, .6, 3.4, -1.2, 1.7, 0, 0, 2.9, -3.4, 1.2, 1.7, -5.3, .8, .6, -5.3, -.8, .7, -3.4, -1.25, 2.0, 0, 0, 3.25, 3.0, 1.05, 2.4, 5.2, 1.1, 1.9, 5.6, -.3, 1.7, 4.4, -.85, 2.2, 1.25, .42, 2.45, -1.2, 1.3, 2.6, -3.4, 2.05, 2.5, -6, 2.6, 2.2) } } };
            /* 7. szövőcsomó: a vastag (kék) kötél öble átbújik a vékony (piros) kötél hurkán és megkerüli az álló szárát – a palstek testvére */
            {
                Func<List<double[]>, List<double[]>> rot = (P) => P.map((e) => new double[] { -e[1], e[0], e[2] });
                var red = _knPts(0, 8.5, 0).concat(BOWL_SMALL.slice(1)).concat(_knPts(-1.6, 1.6, .1, -2.0, 0, 0, -2.1, -1.6, 0));
                var blue = _knPts(.9, -8.5, 0, 1.0, -4, 0).concat(BOWL_END.slice(0, 11), _knPts(.3, -2.2, -.3, .4, -4, 0, .3, -8.5, 0));
                KNOT["szovo"] = new KnotDef { r = .26, ropes = new List<KnRope> { new KnRope { col = "#4f86c6", P = rot(blue), r = .4 }, new KnRope { col = "#e46a5a", P = rot(red), r = .24 } } };
            }
            /* 8. halászcsomó (2026-11-16 éjjel) – KÉT egymásba akasztott "félcsomó": mindkét kötél a másik ÁLLÓ SZÁRA körül egy gyűrűt (hurkot) köt,
                és a saját VÉGÉT átbújtatja a gyűrűn – ugyanott, ahol a másik kötél is átmegy. Ez egy valódi, 3 kereszteződéses egyszerű csomó
                (fent-lent-fent-lent-fent-lent váltakozás), nem csak egy menet. A "B" kötél az "A" 180°-os elforgatottja a rajz síkjában (z marad). */
            {
                var A = _knPts(
                    -8.2, 2.1, 0, -5.2, 2.1, 0, -2.6, 2.1, 0, -.2, 2.05, 0, 1.3, 1.65, -.1, 1.85, 1, -.3,
                    2, .5, -.55,                                        /* X1: az álló szár ALUL megy át, a gyűrű záródása FELETTE */
                    2.02, -.3, .25, 2.05, -1.05, .9, 2.05, -2, .9,      /* a gyűrű bal széle – elöl: a vég és a másik kötél is ALATTA megy át */
                    2.3, -2.75, .7, 3.1, -3.25, .2, 4.1, -3.25, -.3, 4.85, -2.75, -.7,
                    5.15, -2, -.9, 5.15, -1.05, -.9, 4.9, 0, -.75,      /* a gyűrű jobb íve – hátul: a vég és a másik kötél FELETTE megy át */
                    4.2, .7, -.4, 3.2, .85, 0, 2.4, .75, .3,
                    2, .5, .55,                                         /* X1: a gyűrű záródása – az álló szár FÖLÖTT */
                    1.55, .4, .45, .95, .15, .35, .58, -.35, .2, .9, -.9, .1, 1.5, -1.05, .05,   /* a vég visszahajlik … */
                    2.05, -1.05, .05, 3.1, -1.05, 0, 4.1, -1.05, 0, 5.15, -1.05, 0, 6.2, -.95, 0, 7.2, -.85, 0  /* … és átbújik a gyűrűn, a másik kötéllel párhuzamosan */
                );
                KNOT["halasz"] = new KnotDef { r = .3, ropes = new List<KnRope> { new KnRope { col = "#e46a5a", P = A }, new KnRope { col = "#4f86c6", P = A.map((e) => new double[] { -e[0], -e[1], e[2] }) } } };
            }

            LX_CSO = new List<JsObj>
            {
                new JsObj { ["s"] = "Üdvözlés", ["t"] = "Egy jó csomó: biztonság a fedélzeten", ["say"] = "Üdvözöllek a Csomózóházban! Bodnár József vagyok, kötélmester – mindenki csak Jóskának hív. A hajón minden kötél: a vitorlát kötél húzza, a hajót kötél tartja a mólónál. Megtanítom a legfontosabb hajós csomókat. Egy jó csomót gyorsan meg lehet kötni, terhelés alatt is tart, és utána könnyen kioldható. Nézd a falon a csomótáblát, aztán kössük meg együtt, lépésről lépésre!",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "CSOMÓTÁBLA"); var L = new List<string[]> { new[] { "nyolc", "nyolcas" }, new[] { "reff", "reff" }, new[] { "szorito", "szorító nyolcas" }, new[] { "palstek", "palstek" }, new[] { "halasz", "halász" }, new[] { "kor", "kör + 2 félstek" }, new[] { "bika", "bikára" }, new[] { "szovo", "szövő" } }; L.forEach((kn, i) => { string k = kn[0], n = kn[1]; double x = 10 + (i % 4) * 70, y = 12 + JsMath.floor(i / 4.0) * 78; var f = knFit(KNOT[k], x, y, 64, 54); g.fillStyle = "rgba(255,255,255,.05)"; uiRR(g, x - 2, y - 2, 68, 70, 4); g.fill(); knDraw(g, KNOT[k], f.cx, f.cy, f.s, 1); kT(g, n, x + 32, y + 62, 6.2, "#f2d488", "center", 800); }); }) },
                new JsObj { ["s"] = "Alapok", ["t"] = "Álló szár, dolgozó szár, hurok", ["say"] = "Mielőtt kötünk, néhány szó. A kötél hosszú, nyugton maradó része az álló szár – a táblán kék. A rövid vége, amivel dolgozunk, a dolgozó szár – a táblán piros. A hurok az, amikor a kötél keresztezi önmagát; az öböl pedig a kötél U alakú kanyarja. Gyakorláshoz egy méter hosszú, öt–hat milliméteres, hajlékony kötél a legjobb – két színű kötéllel sokkal könnyebb követni a mozdulatokat.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "SZAVAK"); var K = KNOT["nyolc"]; var f = knFit(K, 30, 20, 240, 120); knDraw(g, K, f.cx, f.cy, f.s, JsMath.min(1, (t % 8) / 2.2) * .62, "two"); kT(g, "ÁLLÓ SZÁR", f.cx - 7 * f.s, f.cy - 1.6 * f.s, 8, "#7fb2ee", "center", 900); kT(g, "DOLGOZÓ SZÁR", f.cx + 3 * f.s, f.cy - 6.6 * f.s, 8, "#ff9a8a", "center", 900); kT(g, "hurok", f.cx + .4 * f.s, f.cy - 2.7 * f.s, 7.5, "#fff", "center", 800); kT(g, "gyakorlókötél: ~1 m, 5–6 mm, hajlékony", 150, 155, 6.8, "#cfe3ff", "center", 700); }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "1. Kötélvég nyolcas", ["say"] = "A kötélvég nyolcas megakadályozza, hogy a kötél vége kifusson a csigából, a klemmből vagy a vezetőszemből. Csinálj egy hurkot úgy, hogy a dolgozó szár az álló szár fölé kerüljön, vezesd körbe az álló szár mögött, majd elölről dugd át a hurkon. Húzd meg: pontosan egy nyolcast látsz. Nem szorul be, és könnyen kioldható.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "KÖTÉLVÉG NYOLCAS"); var K = KNOT["nyolc"]; var f = knFit(K, 40, 14, 220, 146); g.fillStyle = "#6a7078"; g.beginPath(); g.arc(f.cx - 11.5 * f.s, f.cy, 2.2 * f.s, 0, TAU); g.fill(); g.fillStyle = "#2a2e33"; g.beginPath(); g.arc(f.cx - 11.5 * f.s, f.cy, .7 * f.s, 0, TAU); g.fill(); knDraw(g, K, f.cx, f.cy, f.s, knU(t), "two"); kT(g, "csiga", f.cx - 11.5 * f.s, f.cy + 3.4 * f.s, 6.5, "#cfe3ff", "center", 800); }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "2. Reffcsomó – és a kofacsomó", ["say"] = "A reffcsomó két azonos vastagságú kötélvéget köt össze, például reffelésnél a vitorla alatt. A szabály: jobbat a bal fölé és alá, aztán balt a jobb fölé és alá. Ha jól kötötted, a két öböl laposan, párhuzamosan öleli egymást, és mindkét kötél felváltva fut a másik fölött és alatt. Ha a szárak keresztbe állnak, az kofacsomó: megcsúszik, ne használd. Fontos: terhelt kötelek összekötésére a reffcsomó sem való.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "REFF ✓ · KOFA ✗"); double ph = t % 12; if (ph < 7.5) { var f = knFit(KNOT["reff"], 24, 16, 252, 138); knDraw(g, KNOT["reff"], f.cx, f.cy, f.s, JsMath.min(1, ph / 6)); kT(g, "reffcsomó", 150, 152, 8, "#f2d488", "center", 900); }
                        else { var a = knFit(KNOT["reff"], 10, 24, 136, 110); var b = knFit(KNOT["kofa"], 154, 24, 136, 110); knDraw(g, KNOT["reff"], a.cx, a.cy, a.s, 1); knDraw(g, KNOT["kofa"], b.cx, b.cy, b.s, 1); kT(g, "REFF ✓ – lapos, párhuzamos", 78, 146, 7, "#9fe0b0", "center", 900); kT(g, "KOFA ✗ – megcsúszik", 222, 146, 7, "#ff9a8a", "center", 900); } }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "3. Szorító nyolcas – cölöpre, korlátra", ["say"] = "A szorító nyolcas két félszemből áll: gyorsan köthető kikötőcölöpre, korlátra – így kötjük fel a puffert is. Vezesd a kötelet a cölöp körül, keresztezd elöl az álló szárat, menj körbe még egyszer, és az utolsó kör alá bújtasd a dolgozó szárat. Elölről egy átlót látsz, alatta a két szár ellentétes irányba fut ki. Rángatásra lazulhat, ezért hosszabb időre biztosítsd egy félstekkel.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "SZORÍTÓ NYOLCAS"); var K = KNOT["szorito"]; var f = knFit(K, 30, 12, 240, 150); knDraw(g, K, f.cx, f.cy, f.s, knU(t), "two"); }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "4. Palstek – a csomók királya", ["say"] = "A palstek nem szoruló, fix hurok, ami terhelés után is könnyen kioldható. Ezt dobjuk a vízben lévő embernek, ezzel kötünk horgonyt és reffkötelet. A régi cserkészmondóka segít: a béka kiugrik a tóból, megkerüli a fát, és visszaugrik a tóba. A tó a kis hurok az álló száron, a fa maga az álló szár, a béka a dolgozó szár vége. Figyelj: terhelés alatt nem köthető és nem oldható.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "PALSTEK"); var K = KNOT["palstek"]; var f = knFit(K, 40, 10, 220, 152); var tip = knDraw(g, K, f.cx, f.cy, f.s, knU(t, 10), "two"); if (tip != null) kT(g, "🐸", tip.x + 6, tip.y - 6, 9, "#fff");
                        kT(g, "fa", f.cx + 1.6 * f.s, f.cy - 8 * f.s, 7.5, "#7fb2ee", "left", 900); kT(g, "tó", f.cx - 2.8 * f.s, f.cy - 1.2 * f.s, 7.5, "#cfe3ff", "center", 900); }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "5. Kör és két félstek – karikára, bójára", ["say"] = "Karikára, cölöpre, bójára: tegyél két teljes kört a karika körül – ez a kör veszi fel a terhet –, aztán két félstekkel zárd a végét az álló szárra. A két félstek együtt valójában egy szorító nyolcas az álló száron. A nagy előnye, hogy terhelés alatt is megköthető és kioldható, és a rángatás sem lazítja ki.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "KÖR + 2 FÉLSTEK"); var K = KNOT["kor"]; var f = knFit(K, 16, 12, 268, 150); knDraw(g, K, f.cx, f.cy, f.s, knU(t, 10.5), "two"); kT(g, "kör", f.cx - 4.6 * f.s, f.cy - 3.2 * f.s, 7.5, "#cfe3ff", "center", 900); kT(g, "2 félstek", f.cx + 2.5 * f.s, f.cy + 4.6 * f.s, 7.5, "#cfe3ff", "center", 900); }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "6. Lekötés bikára", ["say"] = "A kikötőbikára így kötünk: egy teljes kör a talp körül, aztán keresztben nyolcasok a két szarv fölött, a végén egy lefogó hurok, amit fordítva teszel a szarvra. Kész, ha felülről egy szár látszik, amely két párhuzamos szárat lefog – több kör felesleges, csak megnehezíti a gyors kioldást. Így nem old ki magától, de egy mozdulattal kioldható.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "LEKÖTÉS BIKÁRA"); var K = KNOT["bika"]; var f = knFit(K, 20, 22, 260, 128); knDraw(g, K, f.cx, f.cy, f.s, knU(t, 10), "two"); kT(g, "felülnézet", 26, 18, 6.5, "#cfe3ff", "left", 700); }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "7. Szövőcsomó – különböző vastag kötelekhez", ["say"] = "A szövőcsomó két különböző vastagságú kötelet köt össze. A vastagabb kötélből öblöt hajlítasz, a vékonyabb alulról átbújik rajta, megkerüli az öböl mindkét szárát, és saját maga alá bújik. A világ egyik legrégebbi csomója: a híres Ashley-féle csomókönyvben az első helyen áll. Kettős szövőcsomóval még biztosabb.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "SZÖVŐCSOMÓ"); var K = KNOT["szovo"]; var f = knFit(K, 20, 14, 260, 146); knDraw(g, K, f.cx, f.cy, f.s, JsMath.min(1, .5 + (t % 9.5) / 12)); kT(g, "vastag kötél: öböl", 214, 40, 7, "#7fb2ee", "center", 900); kT(g, "vékony kötél", 70, 40, 7, "#ff9a8a", "center", 900); }) },
                new JsObj { ["s"] = "Csomók", ["t"] = "8. Halászcsomó – két kötél összekötése", ["say"] = "A halászcsomó két kötelet köt össze, és két egyforma egyszerű csomóból áll. Fektesd egymás mellé a két véget, ellenkező irányba. Az egyik véggel kerüld meg a másik kötél álló szárát, és a véget bújtasd át a saját hurkán; aztán a másik véggel ugyanezt tedd. Gyakorláshoz használj két színű kötelet, és hagyj mindkét végen legalább két tenyérnyi szabad szárat. Végül húzd szét az álló szárakat: a két csomó egymásnak csúszik, és összezár. Kettős halászcsomóval még biztosabb.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "HALÁSZCSOMÓ"); var K = KNOT["halasz"]; var f = knFit(K, 14, 24, 272, 136); double q = t % 12; knDraw(g, K, f.cx, f.cy, f.s, JsMath.min(1, .1 + q / 8));
                        if (q > 7) { double s = f.s; kT(g, "álló szár", f.cx - 6.4 * s, f.cy - 2.1 * s - 8, 6.8, "#ff9a8a", "center", 900); kT(g, "álló szár", f.cx + 6.4 * s, f.cy + 2.1 * s + 14, 6.8, "#7fb2ee", "center", 900);
                            kT(g, "vég", f.cx + 6.9 * s, f.cy + .85 * s - 9, 6.8, "#ff9a8a", "center", 900); kT(g, "vég", f.cx - 6.9 * s, f.cy - .85 * s + 15, 6.8, "#7fb2ee", "center", 900); }
                        if (q > 9.5) kT(g, "húzd szét az álló szárakat  ◄ ►", 150, 17, 7, "#cfe3ff", "center", 800); }) },
                new JsObj { ["s"] = "Kötélrendezés", ["t"] = "Feltekerés – és a díszcsomók", ["say"] = "A kötelet sosem hagyjuk összevissza a fedélzeten: megbotlasz benne, vagy beakad, amikor gyorsan kell. Tekerd fel egyforma körökbe, a végét csavard körbe a tekercsen, és akaszd fel. A díszcsomók – a török fej, a majomököl, a csengőkötél fonata – a hajós kötélmunka ékszerei. A kormánykerék középállású küllőjét is török fejjel jelölik: így sötétben is érzed, hol van a középállás.",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "RENDBEN A KÖTÉL"); int n = (int)JsMath.min(9, JsMath.floor((t % 10) * 1.3)); for (int k = 0; k < n; k++) { g.strokeStyle = "rgba(40,28,16,.9)"; g.lineWidth = 5; g.beginPath(); g.ellipse(80, 90, 26 + k * .6, 48, 0, 0, TAU); g.stroke(); g.strokeStyle = "#e7dcc0"; g.lineWidth = 3.6; g.stroke(); }
                        if (n >= 9) { for (int k = 0; k < 4; k++) { g.strokeStyle = "#c9b98f"; g.lineWidth = 3; g.beginPath(); g.ellipse(80, 50 + k * 4, 10, 2.4, 0, 0, TAU); g.stroke(); } kT(g, "✔", 80, 150, 12, "#9fe0b0", "center", 900); }
                        /* török fej egy küllőn (fonott sáv, felváltva fölül-alul) és majomököl */
                        g.save(); g.translate(206, 70); g.fillStyle = "#6b4a2a"; g.fillRect(-5, -46, 10, 92); g.beginPath(); g.rect(-9, -9, 18, 18); g.clip();
                        for (int pass = 0; pass < 2; pass++) for (int k = -3; k <= 3; k++) for (int j = -2; j <= 2; j++) { int dir = (k + j) % 2 == 0 ? 1 : -1; if ((pass == 0) != (dir > 0)) continue; double x = k * 4.2, y = j * 4.2; g.strokeStyle = "rgba(40,28,16,.9)"; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x - 2.4, y - 2.4 * dir); g.lineTo(x + 2.4, y + 2.4 * dir); g.stroke(); g.strokeStyle = "#e7dcc0"; g.lineWidth = 2.3; g.stroke(); }
                        g.restore(); kT(g, "török fej", 206, 128, 7, "#f2d488", "center", 900);
                        g.save(); g.translate(262, 74); for (int k = 0; k < 3; k++) for (int j = 0; j < 3; j++) { g.strokeStyle = "rgba(40,28,16,.9)"; g.lineWidth = 3.2; g.beginPath(); if (k == 0) g.ellipse(0, (j - 1) * 3.2, 13, 4, 0, 0, TAU); else if (k == 1) g.ellipse((j - 1) * 3.2, 0, 4, 13, 0, 0, TAU); else g.ellipse(0, 0, 10 - j * 2.6, 10 - j * 2.6, 0, 0, TAU); g.stroke(); g.strokeStyle = new[] { "#e46a5a", "#4f86c6", "#e9c46a" }[k]; g.lineWidth = 2.2; g.stroke(); } g.restore(); kT(g, "majomököl", 262, 128, 7, "#f2d488", "center", 900); }) },
                new JsObj { ["s"] = "Búcsú", ["t"] = "Kézben tanulod, nem fejben", ["say"] = "A csomókat nem fejben, hanem kézben tanulod. Egy darab kötél elfér a zsebedben: gyakorold esténként, amíg csukott szemmel is meg nem kötöd őket. A régi mondás szerint ha ezt a négyet álmodból felébresztve is meg tudod kötni – nyolcas, reff, szorító nyolcas, palstek –, az már jó. Köszönöm, hogy itt voltál. Jó szelet!",
                    ["d"] = (Action<Canvas2D, double>)((g, t) => { knBg(g, "JÓ SZELET!"); new List<string> { "nyolc", "reff", "szorito", "palstek" }.forEach((k, i) => { double x = 14 + i * 70; var f = knFit(KNOT[k], x, 30, 64, 96); double b = 1 + .04 * JsMath.sin(t * 2 + i); g.save(); g.translate(x + 32, 78); g.scale(b, b); g.translate(-(x + 32), -78); knDraw(g, KNOT[k], f.cx, f.cy, f.s, 1); g.restore(); kT(g, new[] { "nyolcas", "reff", "szorító", "palstek" }[i], x + 32, 140, 7, "#f2d488", "center", 900); }); }) }
            };
            try { LX["cso"] = LX_CSO.map((o) => new LxLesson { s = o.str("s"), t = o.str("t"), say = o.str("say"), d = o.Get<Action<Canvas2D, double>>("d") }); } catch (Exception e) { console.warn("cso-leckék", e); }
        }

        // ------------------------------------------------------------------ a fájl objektum-alakjai
        /// Egy kötél a csomóban ({ col, split, P, r, hide }).
        public sealed class KnRope : JsObj { public string col; public double? split; public List<double[]> P; public double? r; public bool hide; }
        /// A csomóhoz tartozó tárgy ({ k: "post" | "ring" | "cleat", … }).
        public sealed class KnObj : JsObj { public string k; public double r, y0, y1, cx, cy, R, t, z; }
        /// Egy csomó ({ r, obj, ropes, _prep }).
        public sealed class KnotDef : JsObj { public double r; public KnObj obj; public List<KnRope> ropes; public KnPrepR _prep; }
        /// Rajzszakasz.
        public sealed class KnSeg : JsObj { public double[] a, b; public double z; public int ri, i; public double s0, s1; public bool stand; public double r; public string col; }
        /// knPrep eredménye ({ segs, bb }).
        public sealed class KnPrepR : JsObj { public List<KnSeg> segs; public double[] bb; }
        /// A kötél vége ({ x, y, w, col }).
        public sealed class KnTip : JsObj { public double x, y, w; public string col; }
        /// knFit eredménye ({ cx, cy, s }).
        public sealed class KnFitR : JsObj { public double cx, cy, s; }
        /// KN_COL ({ stand, work }).
        public sealed class KnColors : JsObj { public string stand, work; }
        /// KH ({ anim, ropeM }).
        public sealed class KhState : JsObj { public readonly List<Action<double, double>> anim = new List<Action<double, double>>(); public readonly Dictionary<string, THREE.Material> ropeM = new Dictionary<string, THREE.Material>(); }
    }
}
