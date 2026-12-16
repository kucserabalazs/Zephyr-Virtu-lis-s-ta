// FILE: Assets/BR2/Game/G_05bz_csalad_2.cs
// BALATON REGATTA 2.0 – 05bz-csalad.js, 2. darab (eredeti sorok: 1869–2594).
// A JS-ben a fájl belső modulokat (IIFE) tartalmaz: FACEM = (() => { … })(), FAMM = (() => { … })().
// C#-ban ezek a G osztályba ágyazott részleges (partial) statikus osztályok: G.FACEM, G.FAMM – így a darabok
// között félbevágott szerkezetek (irisTexture törzse, Character osztály) a partial osztályokban folytatódnak.
using System;
using System.Collections.Generic;
using System.Linq;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /// A darab legfelső szintű végrehajtható utasításai: ebben a darabban csak deklarációk vannak
        /// (a FACEM/FAMM modulok tagjai statikus mezők/metódusok), így nincs végrehajtandó sor.
        static void Load_05bz_2()
        {
        }

        // ======================================================================
        // FACEM modul (folytatás az 1. darabból)
        // ======================================================================
        public static partial class FACEM
        {
            /// {x, y} pont (JS objektum-literál).
            public sealed class XY : JsObj
            {
                public double x, y;
                public XY() { }
                public XY(double x, double y) { this.x = x; this.y = y; }
            }

            // BR2-TODO: az irisTexture fejléce (function irisTexture(hex) {) az 1. darab végén van;
            // a metódus egésze itt áll, az 1. darab nem deklarálja újra. IRIS_CACHE az 1. darabban (Dictionary<string, THREE.Texture>).
            public static partial THREE.Texture irisTexture(string hex)
            {
                if (IRIS_CACHE.get(hex) != null) return IRIS_CACHE[hex];
                int S = 256; var c = document.createElement("canvas"); c.width = c.height = S; var x = c.getContext("2d");
                var col = new THREE.Color(hex); var dark = col.clone().multiplyScalar(.45); var light = col.clone().lerp(new THREE.Color("#fff4d8"), .35);
                x.fillStyle = "#" + col.getHexString(); x.beginPath(); x.arc(S / 2.0, S / 2.0, S / 2.0, 0, 7); x.fill();
                // szálak
                for (int i = 0; i < 260; i++)
                {
                    double a = JsMath.random() * JsMath.PI * 2, r0 = S * (.12 + JsMath.random() * .08), r1 = S * (.36 + JsMath.random() * .12);
                    x.strokeStyle = (JsMath.random() < .5 ? "#" + light.getHexString() : "#" + dark.getHexString()) + (JsMath.random() < .5 ? "88" : "55");
                    x.lineWidth = .8 + JsMath.random() * 1.6; x.beginPath(); x.moveTo(S / 2.0 + JsMath.cos(a) * r0, S / 2.0 + JsMath.sin(a) * r0);
                    x.quadraticCurveTo(S / 2.0 + JsMath.cos(a + .08) * (r0 + r1) / 2, S / 2.0 + JsMath.sin(a + .08) * (r0 + r1) / 2, S / 2.0 + JsMath.cos(a) * r1, S / 2.0 + JsMath.sin(a) * r1); x.stroke();
                }
                // belső arany gyűrű (heterokróm hatás)
                var g = x.createRadialGradient(S / 2.0, S / 2.0, S * .1, S / 2.0, S / 2.0, S * .26); g.addColorStop(0, "rgba(201,150,70,.55)"); g.addColorStop(1, "rgba(201,150,70,0)"); x.fillStyle = g; x.beginPath(); x.arc(S / 2.0, S / 2.0, S * .3, 0, 7); x.fill();
                // pupilla és sötét peremgyűrű
                x.fillStyle = "#0d0b0a"; x.beginPath(); x.arc(S / 2.0, S / 2.0, S * .17, 0, 7); x.fill();
                var lg = x.createRadialGradient(S / 2.0, S / 2.0, S * .4, S / 2.0, S / 2.0, S * .5); lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(10,12,14,.85)"); x.fillStyle = lg; x.beginPath(); x.arc(S / 2.0, S / 2.0, S / 2.0, 0, 7); x.fill();
                var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
                return (IRIS_CACHE[hex] = t);
            }

            /* Elvékonyodó cső (ajak, szemöldök, redő): r(t) = r·(min + (1−min)·sin(πt)^p) */
            public static THREE.BufferGeometry taperTube(List<THREE.Vector3> pts, double r, double min = .3, double p = .7, int segs = 26, int radial = 8, double flat = 1)
            {
                var curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
                var g = new THREE.TubeGeometry(curve, segs, 1, radial, false);
                var pos = g.attributes.position; var fr = curve.computeFrenetFrames(segs, false);
                for (int i = 0; i <= segs; i++)
                {
                    double t = (double)i / segs; var P = curve.getPointAt(t); double rr = r * (min + (1 - min) * JsMath.pow(JsMath.sin(JsMath.PI * t), p));
                    for (int j = 0; j <= radial; j++)
                    {
                        double a = (double)j / radial * JsMath.PI * 2; int k = i * (radial + 1) + j; var N = fr.normals[i]; var B = fr.binormals[i];
                        double cx = JsMath.cos(a) * rr, cy = JsMath.sin(a) * rr * flat;
                        pos.setXYZ(k, P.x + N.x * cx + B.x * cy, P.y + N.y * cx + B.y * cy, P.z + N.z * cx + B.z * cy);
                    }
                }
                g.computeVertexNormals(); return g;
            }


            /* Felszíni dombormű: 2D körvonal (x,y) a bőrre vetítve, kis vastagsággal.
               Z(x,y): bőrfelszín; lift: emelés; th: vastagság (középen), a szélek simán a bőrbe futnak */
            public static THREE.BufferGeometry surfaceShape(List<XY> outline, Func<double, double, double> Z, double lift, double th, List<List<XY>> holes = null)
            {
                var sh = new THREE.Shape(outline.map(p0 => new THREE.Vector2(p0.x, p0.y)));
                if (holes != null) holes.forEach(h => sh.holes.Add(new THREE.Path(h.map(p0 => new THREE.Vector2(p0.x, p0.y)))));
                var g = new THREE.ShapeGeometry(sh, 6);
                // finomítás: minden háromszöget 4 részre bontunk kétszer, hogy a görbült bőrt kövesse
                var geo = g.toNonIndexed();
                for (int it = 0; it < 2; it++)
                {
                    var pp = geo.attributes.position; var @out = new List<double>();
                    for (int i = 0; i < pp.count; i += 3)
                    {
                        var a = new THREE.Vector3().fromBufferAttribute(pp, i); var b = new THREE.Vector3().fromBufferAttribute(pp, i + 1); var c = new THREE.Vector3().fromBufferAttribute(pp, i + 2);
                        var ab = a.clone().add(b).multiplyScalar(.5); var bc = b.clone().add(c).multiplyScalar(.5); var ca = c.clone().add(a).multiplyScalar(.5);
                        new List<THREE.Vector3[]> { new[] { a, ab, ca }, new[] { ab, b, bc }, new[] { ca, bc, c }, new[] { ab, bc, ca } }.forEach(t => t.forEach(v => @out.push(v.x, v.y, 0)));
                    }
                    geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(@out, 3));
                }
                // távolság a körvonaltól → domborulat
                var p = geo.attributes.position; var poly = outline;
                Func<double, double, double> distEdge = (x, y) => { double d = 1e9; for (int i = 0; i < poly.Count; i++) { var A = poly[i]; var B = poly[(i + 1) % poly.Count]; double vx = B.x - A.x, vy = B.y - A.y, l = or_(vx * vx + vy * vy, 1e-12); double t = ((x - A.x) * vx + (y - A.y) * vy) / l; t = JsMath.max(0, JsMath.min(1, t)); double dx = A.x + vx * t - x, dy = A.y + vy * t - y; d = JsMath.min(d, JsMath.hypot(dx, dy)); } return d; };
                double maxd = 1e-9; var ds = new List<double>();
                for (int i = 0; i < p.count; i++) { double d = distEdge(p.getX(i), p.getY(i)); ds.push(d); maxd = JsMath.max(maxd, d); }
                for (int i = 0; i < p.count; i++) { double k = JsMath.sqrt(JsMath.min(1, ds[i] / maxd)); p.setZ(i, Z(p.getX(i), p.getY(i)) + lift + th * k); }
                geo.computeVertexNormals(); return geo;
            }
            /* Vastag vonal körvonala (szemöldök, redő): középvonal + szélesség-profil */
            public static List<XY> strokeOutline(List<THREE.Vector3> pts, double w0, double min = .2)
            {
                var c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p.x, p.y, 0)));
                int N = 24; var L = new List<XY>(); var R = new List<XY>();
                for (int i = 0; i <= N; i++) { double t = (double)i / N; var P = c.getPointAt(t); var T = c.getTangentAt(t); double w = w0 * (min + (1 - min) * JsMath.pow(JsMath.sin(JsMath.PI * JsMath.min(1, t * 1.15)), .6)); L.push(new XY(P.x - T.y * w, P.y + T.x * w)); R.push(new XY(P.x + T.y * w, P.y - T.x * w)); }
                return L.concat(R.reverse());
            }

            /* Koponya: gömb, amelyet arc-formára gyúrunk (keskenyebb áll, telt arc, lapos oldal) */
            public static THREE.BufferGeometry headGeometry(double H, double[] sc, bool child)
            {
                var g = new THREE.SphereGeometry(H, 72, 56); var p = g.attributes.position; var v = new THREE.Vector3();
                for (int i = 0; i < p.count; i++)
                {
                    v.fromBufferAttribute(p, i).divideScalar(H);
                    double x = v.x, y = v.y, z = v.z;
                    if (y < 0) { double k = JsMath.pow(-y, 1.6); x *= 1 - (child ? .1 : .2) * k; z *= 1 - .05 * k; if (z > 0) z += .06 * k * z; y *= 1 + (child ? 0 : .1) * k; }
                    if (y > .2 && z < 0) { z *= 1.06; }                       // tarkó telt
                    if (JsMath.abs(x) > .6 && y > -.2 && y < .4) x *= .96;     // halánték lapos
                    if (z > .3 && y < .05 && y > -.55) { double c = JsMath.exp(-JsMath.pow((JsMath.abs(x) - .45) / .25, 2)) * .045; z += c; } // arccsont
                    if (z > .7 && y > .1 && y < .45 && JsMath.abs(x) < .45) z -= .03; // szemgödör
                    p.setXYZ(i, x * H * sc[0], y * H * sc[1], z * H * sc[2]);
                }
                g.computeVertexNormals(); return g;
            }

            /// A Face beállításai (JS: o = { skin, lip, brow, iris, lashes, age, child, eyeR, wrinkles, … }).
            public sealed class FaceOpts : JsObj
            {
                public THREE.Object3D surface;
                public THREE.Material skin;
                public string skinColor, lip, brow, iris;
                public bool lashes, age, wrinkles, child, mascot;
                public double? eyeR, browW, flatZ;
                public THREE.Material earrings;
            }

            public sealed class FaceMats : JsObj
            {
                public THREE.Material white, cornea, dark, lip, mouth, teeth, tongue, brow, crease, blush, tear;
            }

            public sealed class EyeRec : JsObj
            {
                public THREE.Group socket, ball, lidU, lidD;
                public double s, er;
                public THREE.Mesh fold;
                public List<THREE.Mesh> crow;
            }
            public sealed class BrowRec : JsObj { public double s; public THREE.Mesh mesh; public string key; }
            public sealed class BrowBase : JsObj { public double y, x0, x1; }
            public sealed class CheekRec : JsObj { public THREE.Mesh m; public double s, y0, z0; }
            public sealed class TearRec : JsObj { public THREE.Mesh m; public double s, ph; }

            public sealed class Face : JsObj
            {
                static THREE.Vector3 V(double x, double y, double z) => new THREE.Vector3(x, y, z);

                public double H; public double[] sc; public FaceOpts o;
                public THREE.Group g;
                public Dictionary<string, double> cur, tgt;
                public double blink, blinkT; public THREE.Vector2 sacc; public double saccT, browIdle, talkT, talkPh;
                public double? _dbl;
                public FaceMats M;
                public Func<double, double, double> Z;
                public List<EyeRec> eyes;
                public double er, ex, ey;
                public List<BrowRec> brows;
                public BrowBase browBase;
                public List<CheekRec> cheeks;
                public List<THREE.Mesh> blushes, naso;
                public double mouthY, mouthZ;
                public THREE.Group mouthG;
                public THREE.Mesh cavity, teethU, teethD, tongue, lipU, lipD, chin, gap;
                public string _mkey;
                public double chinY0;
                public List<TearRec> tears;
                public string name;

                THREE.Mesh mk(THREE.BufferGeometry geo, THREE.Material mat, THREE.Object3D parent, THREE.Vector3 p = null, double[] sc_ = null, double[] rot = null)
                { var m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; if (p != null) m.position.copy(p); if (sc_ != null) m.scale.set(sc_[0], sc_[1], sc_[2]); if (rot != null) m.rotation.set(rot[0], rot[1], rot[2]); parent.add(m); return m; }

                /**
                 * parent: a fej csoport; H: fej sugár; sc: ellipszoid arány; o: { skin, lip, brow, iris, lashes, age, child, eyeR, wrinkles }
                 */
                public Face(THREE.Object3D parent, double H, double[] sc, FaceOpts o)
                {
                    this.H = H; this.sc = sc; this.o = o;
                    this.g = new THREE.Group(); parent.add(this.g);
                    this.cur = ExprDict(EXPR["semleges"]); this.tgt = ExprDict(EXPR["vidam"]);
                    this.blink = 0; this.blinkT = 1 + JsMath.random() * 2; this.sacc = new THREE.Vector2(); this.saccT = .5; this.browIdle = 0; this.talkT = 0; this.talkPh = 0;
                    var skin = o.skin; var H_ = H;
                    var SPH = new THREE.SphereGeometry(1, 32, 24);
                    this.M = new FaceMats
                    {
                        white = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#fbf8f3", roughness = .25, clearcoat = .6 }),
                        cornea = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#ffffff", roughness = 0, metalness = 0, transparent = true, opacity = .14, clearcoat = 1, clearcoatRoughness = 0, specularIntensity = 1, depthWrite = false }),
                        dark = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#1b1412", roughness = .6 }),
                        lip = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = o.lip, roughness = .38, clearcoat = .45, clearcoatRoughness = .4, sheen = .5, sheenColor = new THREE.Color("#ffd0c8") }),
                        mouth = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#4a1a1e", roughness = .8 }),
                        teeth = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#f7f2e8", roughness = .25, clearcoat = .7 }),
                        tongue = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#d9737a", roughness = .45, clearcoat = .3 }),
                        brow = new THREE.MeshStandardMaterial(new THREE.MatParams { color = o.brow, roughness = .85 }),
                        crease = new THREE.MeshBasicMaterial(new THREE.MatParams { color = new THREE.Color(o.skinColor).multiplyScalar(.72), transparent = true, opacity = 0, depthWrite = false }),
                        blush = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#ec7d72", transparent = true, opacity = .3, depthWrite = false }),
                        tear = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#cfeaff", roughness = 0, transmission = .7, thickness = .01, transparent = true, opacity = .85, clearcoat = 1 })
                    };
                    Func<double, double, double> ell = (x, y) => { double xx = x / (H * sc[0]), yy = y / (H * sc[1]); double r = 1 - xx * xx - yy * yy; return (r > 0 ? JsMath.sqrt(r) : 0) * H * sc[2]; };
                    // a valódi (gyúrt) arcfelszín z-je: a fej háromszögeit egyszer mélységrácsba raszterizáljuk
                    float[] grid = null; const int GN = 96; double X0 = -H * 1.2, X1 = H * 1.2, Y0 = -H * 1.3, Y1 = H * 1.2;
                    if (o.surface != null)
                    {
                        grid = new float[GN * GN]; grid.fill(-1e9f);
                        var gs = o.surface.geometry; var p = gs.attributes.position; var idx = gs.index.array;
                        Func<double, double> gx = x => (x - X0) / (X1 - X0) * (GN - 1), gy = y => (y - Y0) / (Y1 - Y0) * (GN - 1);
                        for (int t = 0; t < idx.Length; t += 3)
                        {
                            int a = (int)idx[t], b = (int)idx[t + 1], c = (int)idx[t + 2];
                            double ax = gx(p.getX(a)), ay = gy(p.getY(a)), az = p.getZ(a), bx = gx(p.getX(b)), by = gy(p.getY(b)), bz = p.getZ(b), cx = gx(p.getX(c)), cy = gy(p.getY(c)), cz = p.getZ(c);
                            if (az < -H * .3 && bz < -H * .3 && cz < -H * .3) continue;
                            int minx = (int)JsMath.max(0, JsMath.floor(JsMath.min(ax, bx, cx))), maxx = (int)JsMath.min(GN - 1, JsMath.ceil(JsMath.max(ax, bx, cx)));
                            int miny = (int)JsMath.max(0, JsMath.floor(JsMath.min(ay, by, cy))), maxy = (int)JsMath.min(GN - 1, JsMath.ceil(JsMath.max(ay, by, cy)));
                            double d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (JsMath.abs(d) < 1e-9) continue;
                            for (int j = miny; j <= maxy; j++) for (int i = minx; i <= maxx; i++)
                                {
                                    double l1 = ((by - cy) * (i - cx) + (cx - bx) * (j - cy)) / d, l2 = ((cy - ay) * (i - cx) + (ax - cx) * (j - cy)) / d, l3 = 1 - l1 - l2;
                                    if (l1 < -.02 || l2 < -.02 || l3 < -.02) continue;
                                    double z = l1 * az + l2 * bz + l3 * cz; int k = j * GN + i; if (z > grid[k]) grid[k] = (float)z;
                                }
                        }
                    }
                    // JS: const Z = o.flatZ !== undefined ? (…) : grid ? (…) : ell;
                    Func<double, double, double> Z;
                    if (o.flatZ.HasValue) Z = (x, y) => o.flatZ.Value - (x * x) * .6 / H;
                    else if (grid != null) Z = (x, y) =>
                    {
                        double fx = THREE.MathUtils.clamp((x - X0) / (X1 - X0) * (GN - 1), 0, GN - 1.001), fy = THREE.MathUtils.clamp((y - Y0) / (Y1 - Y0) * (GN - 1), 0, GN - 1.001);
                        int i = (int)JsMath.floor(fx), j = (int)JsMath.floor(fy); double u = fx - i, v = fy - j;
                        Func<int, int, double> q = (ii, jj) => { double z = grid[jj * GN + ii]; return z < -1e8 ? ell(x, y) : z; };
                        return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v;
                    };
                    else Z = ell;
                    this.Z = Z;

                    // ---- szemek ----
                    double er = o.eyeR ?? H * .16, ex = H * .37, ey = H * .08, ez = Z(ex, ey) - er * .55;
                    this.eyes = new List<EyeRec>();
                    foreach (var s in new[] { -1.0, 1.0 })
                    {
                        var socket = new THREE.Group(); socket.position.set(s * ex, ey, ez); this.g.add(socket);
                        var ball = new THREE.Group(); socket.add(ball);
                        mk(SPH, this.M.white, ball, null, new[] { er, er, er });
                        var iris = mk(new THREE.CircleGeometry(er * .58, 40), new THREE.MeshPhysicalMaterial(new THREE.MatParams { map = irisTexture(o.iris), roughness = .3, clearcoat = 1 }), ball, V(0, 0, er * .965)); iris.castShadow = false;
                        iris.geometry = new THREE.SphereGeometry(er * 1.0, 32, 16, 0, JsMath.PI * 2, 0, .62); iris.rotation.x = JsMath.PI / 2; iris.position.set(0, 0, -er * .0); iris.scale.setScalar(1.005);
                        // gömbsüveg textúra-koordinátái: középen a pupilla
                        var uv = iris.geometry.attributes.uv; var pp = iris.geometry.attributes.position; for (int i = 0; i < uv.count; i++) { double x = pp.getX(i) / (er * JsMath.sin(.62)), z = pp.getZ(i) / (er * JsMath.sin(.62)); uv.setXY(i, .5 + x * .5, .5 - z * .5); }
                        var cor = mk(new THREE.SphereGeometry(er * 1.04, 32, 16, 0, JsMath.PI * 2, 0, .75), this.M.cornea, ball, null, null, new[] { JsMath.PI / 2, 0, 0 }); cor.castShadow = false;
                        var glint = mk(new THREE.SphereGeometry(er * .085, 10, 8), new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#ffffff" }), ball, V(er * .3, er * .3, er * .99)); glint.castShadow = false;
                        // szemhéjak: bőr-félgömbhéj + szempillasor
                        var lidU = new THREE.Group(); socket.add(lidU);
                        mk(new THREE.SphereGeometry(er * 1.09, 40, 16, 0, JsMath.PI * 2, 0, JsMath.PI * .5), skin, lidU, null, new[] { 1, 1.05, 1.02 });
                        var lg = new THREE.TorusGeometry(er * 1.075, er * (o.lashes ? .085 : .05), 6, 40, JsMath.PI * .92); lg.rotateZ(JsMath.PI * .04);
                        var lash = mk(lg, this.M.dark, lidU, null, null, new[] { JsMath.PI / 2, 0, 0 }); lash.castShadow = false;
                        if (o.lashes) foreach (var a in new[] { -.6, -.25, .15, .5, .8 }) { var l = mk(new THREE.ConeGeometry(er * .05, er * .32, 5), this.M.dark, lidU, V(JsMath.sin(a * 1.4) * er * 1.06 * s, 0, JsMath.cos(a * 1.4) * er * 1.06), null, new[] { JsMath.PI / 2 + .5, 0, -s * a * .6 }); l.castShadow = false; }
                        var lidD = new THREE.Group(); socket.add(lidD);
                        mk(new THREE.SphereGeometry(er * 1.075, 40, 12, 0, JsMath.PI * 2, JsMath.PI * .5, JsMath.PI * .5), skin, lidD, null, new[] { 1, 1.02, 1.01 });
                        // szemhéj-redő a felső szemhéj fölött
                        var fold = mk(taperTube(new List<THREE.Vector3> { V(-er * 1.0, er * .55, er * .55), V(0, er * 1.0, er * .9), V(er * 1.0, er * .55, er * .55) }, er * .06, .2, .8, 16, 5), this.M.crease, socket); fold.castShadow = false;
                        // szarkalábak
                        var crow = new List<int> { 0, 1, 2 }.map(k => { var m = mk(taperTube(new List<THREE.Vector3> { V(s * er * 1.15, er * (.25 - k * .25), er * .2), V(s * er * 1.55, er * (.35 - k * .32), -er * .1) }, er * .045, .15, .8, 8, 4), this.M.crease, socket); m.castShadow = false; return m; });
                        this.eyes.push(new EyeRec { socket = socket, ball = ball, lidU = lidU, lidD = lidD, s = s, er = er, fold = fold, crow = crow });
                    }
                    this.er = er; this.ex = ex; this.ey = ey;

                    // ---- szemöldök (újragenerált cső, belső/külső vég mozog) ----
                    this.brows = new List<double> { -1, 1 }.map(s => new BrowRec { s = s, mesh = null, key = "" });
                    this.browBase = new BrowBase { y = ey + er * 1.55, x0 = ex - er * .95, x1 = ex + er * 1.25 };

                    // ---- orr ----
                    double ny = -H * .12, nz = Z(0, ny);
                    if (!o.mascot)
                    {
                        mk(new THREE.CapsuleGeometry(H * .045, H * .24, 6, 12), skin, this.g, V(0, ny + H * .13, nz - H * .045), new[] { 1, 1, .85 }, new[] { -.3, 0, 0 });
                        mk(SPH, skin, this.g, V(0, ny, nz + H * .02), new[] { H * .075, H * .068, H * .07 });
                        foreach (var s in new[] { -1.0, 1.0 }) mk(SPH, skin, this.g, V(s * H * .065, ny - H * .02, nz - H * .01), new[] { H * .045, H * .04, H * .045 });
                        foreach (var s in new[] { -1.0, 1.0 }) { var n = mk(SPH, this.M.mouth, this.g, V(s * H * .035, ny - H * .055, nz + H * .01), new[] { H * .02, H * .01, H * .015 }); n.castShadow = false; }

                    }
                    // ---- arcpofák (mosolynál felemelkednek) ----
                    this.cheeks = o.mascot ? new List<CheekRec>() : new List<double> { -1, 1 }.map(s => { var c = mk(SPH, skin, this.g, V(s * H * .44, -H * .2, Z(H * .44, -H * .2) - H * .115), new[] { H * .24, H * .17, H * .08 }, new[] { 0, s * .55, 0 }); c.userData["keep"] = 1.0; return new CheekRec { m = c, s = s, y0 = -H * .2, z0 = c.position.z - H * .03 }; });
                    this.blushes = new List<double> { -1, 1 }.map(s => { var pts = new List<XY>(); for (int i = 0; i < 28; i++) { double a = i / 28.0 * JsMath.PI * 2; pts.push(new XY(s * H * .44 + JsMath.cos(a) * H * .15, -H * .2 + JsMath.sin(a) * H * .1)); } var b = new THREE.Mesh(surfaceShape(pts, Z, H * .006, H * .002), this.M.blush); this.g.add(b); b.castShadow = false; b.renderOrder = 2; return b; });

                    // ---- nasolabiális redők ----
                    this.naso = o.mascot ? new List<THREE.Mesh>() : new List<double> { -1, 1 }.map(s => { var m = mk(taperTube(new List<THREE.Vector3> { V(s * H * .13, -H * .15, Z(H * .13, -H * .15) - H * .005), V(s * H * .22, -H * .3, Z(H * .22, -H * .3) + H * .005), V(s * H * .25, -H * .44, Z(H * .25, -H * .44) - H * .005) }, H * .016, .1, .9, 14, 5), this.M.crease, this.g); m.castShadow = false; return m; });

                    // ---- száj ----
                    this.mouthY = -H * .42; this.mouthZ = Z(0, this.mouthY);
                    this.mouthG = new THREE.Group(); this.mouthG.position.set(0, this.mouthY, 0); this.g.add(this.mouthG);
                    this.cavity = mk(SPH, this.M.mouth, this.mouthG, V(0, 0, this.mouthZ - H * .1), new[] { H * .2, H * .05, H * .12 }); this.cavity.castShadow = false;
                    THREE.Mesh teethArc(double r, double y) { var t = mk(new THREE.CylinderGeometry(r, r, H * .07, 28, 1, true, -JsMath.PI * .3, JsMath.PI * .6), this.M.teeth, this.mouthG, V(0, y, this.mouthZ - r - H * .03)); t.material.side = THREE.DoubleSide; t.castShadow = false; return t; }
                    this.teethU = teethArc(H * .2, H * .01); this.teethD = teethArc(H * .19, -H * .05);
                    this.tongue = mk(SPH, this.M.tongue, this.mouthG, V(0, -H * .06, this.mouthZ - H * .1), new[] { H * .12, H * .04, H * .1 }); this.tongue.castShadow = false;
                    this.lipU = null; this.lipD = null; this._mkey = "";
                    // áll (állkapocs nyitásnál lefelé mozdul)
                    this.chin = mk(SPH, skin, this.g, V(0, -H * .66, Z(0, -H * .66) - H * .19), new[] { H * .26, H * .16, H * .18 }); this.chin.visible = !o.mascot;
                    this.chinY0 = this.chin.position.y;
                    // ---- könnyek ----
                    this.tears = new List<double> { -1, 1 }.map(s => { var t = mk(new THREE.SphereGeometry(1, 14, 10), this.M.tear, this.g); t.visible = false; t.castShadow = false; return new TearRec { m = t, s = s, ph = JsMath.random() }; });
                    // ---- fülek ----
                    if (!o.mascot) foreach (var s in new[] { -1.0, 1.0 })
                        {
                            var ear = new THREE.Group(); ear.position.set(s * H * sc[0] * .96, -H * .02, -H * .04); ear.rotation.y = s * .35; this.g.add(ear);
                            mk(SPH, skin, ear, null, new[] { H * .1, H * .2, H * .13 });
                            mk(new THREE.TorusGeometry(H * .12, H * .035, 8, 20, JsMath.PI * 1.4), skin, ear, V(s * H * .03, 0, 0), null, new[] { 0, s * JsMath.PI / 2, JsMath.PI * .8 });
                            if (o.earrings != null) { var e = mk(SPH, o.earrings, ear, V(s * H * .02, -H * .22, H * .02), new[] { H * .045, H * .045, H * .045 }); }
                        }
                    if (o.wrinkles)
                    { // homlokráncok idősebbeknek
                        foreach (var k in new[] { 0.0, 1.0 }) { var m = mk(taperTube(new List<THREE.Vector3> { V(-H * .32, H * (.48 + k * .09), Z(H * .32, H * (.48 + k * .09)) + H * .003), V(0, H * (.52 + k * .09), Z(0, H * (.52 + k * .09)) + H * .006), V(H * .32, H * (.48 + k * .09), Z(H * .32, H * (.48 + k * .09)) + H * .003) }, H * .009, .1, .9, 16, 4), this.M.crease, this.g); m.material = this.M.crease.clone(); m.material.opacity = .45; m.castShadow = false; }
                    }
                    this.markKeep();
                    this.set("vidam", true);
                }

                public void markKeep()
                {
                    Action<THREE.Object3D> k = m => { if (m != null) m.userData["keep"] = 1.0; };
                    new List<THREE.Object3D> { this.cavity, this.teethU, this.teethD, this.tongue, this.chin }.forEach(k); this.blushes.forEach(b => k(b)); this.naso.forEach(n => k(n)); this.tears.forEach(t => k(t.m));
                    this.eyes.forEach(e => { k(e.fold); e.crow.forEach(c => k(c)); }); this.g.traverse(o => { if (o.material == this.M.crease || (o.material != null && o.material.transparent)) k(o); });
                }
                public void set(string name, bool instant = false)
                {
                    this.name = name;
                    var t = ExprDict(EXPR["semleges"]);
                    if (EXPR.ContainsKey(name)) foreach (var kv in ExprDict(EXPR[name])) t[kv.Key] = kv.Value;
                    this.tgt = t; if (instant) this.cur = new Dictionary<string, double>(this.tgt);
                }
                public void talk(double sec) { this.talkT = sec; }

                /// JS {...EXPR[x]} megfelelője: az Expr megadott (nem null) mezői szótárba (bool → 1/0).
                static Dictionary<string, double> ExprDict(Expr e)
                {
                    var d = new Dictionary<string, double>();
                    if (e == null) return d;
                    foreach (var f in typeof(Expr).GetFields(System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.Instance))
                    {
                        var v = f.GetValue(e); if (v == null) continue;
                        if (v is bool bv) d[f.Name] = bv ? 1 : 0;
                        else d[f.Name] = Convert.ToDouble(v, System.Globalization.CultureInfo.InvariantCulture);
                    }
                    return d;
                }

                void _brow(BrowRec b, Dictionary<string, double> E)
                {
                    double H = this.H; var BB = this.browBase; double s = b.s, er = this.er;
                    double asy = Js.truthy(E.get("asym")) ? (s < 0 ? .4 : -.15) : 0;
                    double ib = (E.get("bi") + asy * .6 + this.browIdle) * er * .9, ob = (E.get("bo") + asy * .5 + this.browIdle * .6) * er * .7;
                    double sq = E.get("bs") * er * .35;
                    var pts = new List<THREE.Vector3> {
                        V(s * (BB.x0 - sq * .8), BB.y + ib - E.get("bs") * er * .25, 0),
                        V(s * (BB.x0 + (BB.x1 - BB.x0) * .4), BB.y + (ib + ob) * .5 + er * .22, 0),
                        V(s * (BB.x0 + (BB.x1 - BB.x0) * .75), BB.y + ob + er * .16, 0),
                        V(s * BB.x1, BB.y + ob - er * .12, 0) };
                    var key = pts.map(p => (p.y / H).toFixed(2) + (p.x / H).toFixed(2)).join();
                    if (key == b.key) return; b.key = key;
                    var geo = surfaceShape(strokeOutline(s < 0 ? pts.slice().reverse() : pts, er * (this.o.browW ?? .2) * 1.1, .25), this.Z, H * .004, H * .018);
                    if (b.mesh != null) { b.mesh.geometry.dispose(); b.mesh.geometry = geo; }
                    else { b.mesh = new THREE.Mesh(geo, this.M.brow); b.mesh.castShadow = false; b.mesh.userData["keep"] = 1.0; this.g.add(b.mesh); }
                }

                void _mouth(Dictionary<string, double> E, double open)
                {
                    double H = this.H, W = H * .25 * E.get("wd") * (1 - E.get("pk") * .25);
                    double cy = E.get("sm") * H * .17, upY = H * .032, pk = E.get("pk");
                    var key = new List<double> { W / H, cy / H, open, pk }.map(v => v.toFixed(2)).join();
                    if (key == this._mkey) return; this._mkey = key;
                    Func<double, double, double> zf = (x, y) => this.Z(x, this.mouthY + y) + H * .03 + pk * H * .03 * (1 - JsMath.abs(x) / W);
                    double ou = open * H * .03, od = open * H * .2;
                    var up = new List<THREE.Vector3> { V(-W, cy, 0), V(-W * .55, upY + cy * .55 + ou, 0), V(-W * .12, upY * 1.25 + ou, 0), V(0, upY * .95 + ou, 0), V(W * .12, upY * 1.25 + ou, 0), V(W * .55, upY + cy * .55 + ou, 0), V(W, cy, 0) };
                    var dn = new List<THREE.Vector3> { V(-W, cy - H * .004, 0), V(-W * .5, -H * .045 + cy * .35 - od * .85, 0), V(0, -H * .06 - od - JsMath.max(0, E.get("sm")) * H * .02, 0), V(W * .5, -H * .045 + cy * .35 - od * .85, 0), V(W, cy - H * .004, 0) };
                    // ajak-körvonalak (Cupido-ív felül, telt alsó ajak)
                    double my = this.mouthY; Func<double, double, double> Zm = (x, y) => this.Z(x, y);
                    var seamU = up.map(p => new XY(p.x, my + p.y - (JsMath.abs(p.x) < W * .9 ? ou * .0 : 0)));
                    var topU = new List<XY> { new XY(-W, my + cy), new XY(-W * .6, my + upY * 1.9 + cy * .55 + ou), new XY(-W * .2, my + upY * 2.6 + ou), new XY(0, my + upY * 2.1 + ou), new XY(W * .2, my + upY * 2.6 + ou), new XY(W * .6, my + upY * 1.9 + cy * .55 + ou), new XY(W, my + cy) };
                    var seamLine = new List<XY> { new XY(-W, my + cy), new XY(-W * .5, my + cy * .55 + ou * .5), new XY(0, my + ou * .6), new XY(W * .5, my + cy * .55 + ou * .5), new XY(W, my + cy) };
                    var lowTop = new List<XY> { new XY(W, my + cy - H * .004), new XY(W * .5, my + cy * .5 - od * .8), new XY(0, my - od), new XY(-W * .5, my + cy * .5 - od * .8), new XY(-W, my + cy - H * .004) };
                    var lowBot = new List<XY> { new XY(-W * .92, my + cy - H * .01), new XY(-W * .45, my - H * .07 + cy * .3 - od * .95), new XY(0, my - H * .085 - od - JsMath.max(0, E.get("sm")) * H * .015), new XY(W * .45, my - H * .07 + cy * .3 - od * .95), new XY(W * .92, my + cy - H * .01) };
                    List<XY> smooth(List<XY> arr, int n = 8) { var c = new THREE.CatmullRomCurve3(arr.map(p => new THREE.Vector3(p.x, p.y, 0))); return c.getPoints(n * arr.Count).map(v => new XY(v.x, v.y)); }
                    var upperOutline = smooth(topU).concat(smooth(seamLine).reverse());
                    var lowerOutline = smooth(lowTop).concat(smooth(lowBot));
                    var gU = surfaceShape(upperOutline.map(p => new XY(p.x, p.y - my)), (x, y) => Zm(x, y + my), H * .004, H * .028);
                    var gD = surfaceShape(lowerOutline.map(p => new XY(p.x, p.y - my)), (x, y) => Zm(x, y + my), H * .004, H * .04);
                    if (this.lipU != null) { this.lipU.geometry.dispose(); this.lipD.geometry.dispose(); this.lipU.geometry = gU; this.lipD.geometry = gD; }
                    else { this.lipU = new THREE.Mesh(gU, this.M.lip); this.lipD = new THREE.Mesh(gD, this.M.lip); new List<THREE.Mesh> { this.lipU, this.lipD }.forEach(m => { m.castShadow = false; m.userData["keep"] = 1.0; this.mouthG.add(m); }); }
                    // szájrés (zárt szájnál vékony sötét vonal)
                    var gapO = smooth(seamLine).concat(smooth(lowTop));
                    var gG = surfaceShape(gapO.map(p => new XY(p.x, p.y - my)), (x, y) => Zm(x, y + my), H * .002, H * .004);
                    if (this.gap != null) { this.gap.geometry.dispose(); this.gap.geometry = gG; } else { this.gap = new THREE.Mesh(gG, this.M.mouth); this.gap.userData["keep"] = 1.0; this.mouthG.add(this.gap); }
                    // üreg, fogak, nyelv
                    double o2 = JsMath.max(open, 0);
                    this.cavity.visible = false;
                    double showT = E.get("tt") * THREE.MathUtils.clamp(o2 * 4, 0, 1);
                    this.teethU.visible = showT > .05; this.teethU.position.y = ou - H * .03 + cy * .3; this.teethU.position.z = this.mouthZ - H * .2 - H * .03 + H * .02; this.teethU.scale.set(E.get("wd") * .9, 1, 1);
                    this.teethD.visible = o2 > .35 && E.get("tt") > .5; this.teethD.position.y = -od + H * .025; this.teethD.position.z = this.mouthZ - H * .19 - H * .03 + H * .02;
                    this.tongue.visible = o2 > .3; this.tongue.position.y = -od * .75; this.tongue.position.z = this.mouthZ - H * .09;
                }

                public Dictionary<string, double> update(double dt, double t, THREE.Vector2 look)
                {
                    var C = this.cur; var T = this.tgt; double H = this.H;
                    foreach (var k in T.Keys.ToList()) C[k] = THREE.MathUtils.damp(C.get(k), T[k], 6.5, dt);
                    // pislogás + mikromozgások
                    this.blinkT -= dt; if (this.blinkT < 0) { this.blink = 1; this.blinkT = 1.8 + JsMath.random() * 3.6; if (JsMath.random() < .18) this._dbl = .3; }
                    if (this._dbl != null) { this._dbl -= dt; if (this._dbl < 0) { this.blink = 1; this._dbl = null; } }
                    this.blink = JsMath.max(0, this.blink - dt * 6.5);
                    double bk = JsMath.sin(JsMath.min(1, this.blink) * JsMath.PI);
                    this.saccT -= dt; if (this.saccT < 0) { this.sacc.set((JsMath.random() - .5) * .12, (JsMath.random() - .5) * .08); this.saccT = .4 + JsMath.random() * 1.8; }
                    this.browIdle = JsMath.max(0, JsMath.sin(t * .23) * JsMath.sin(t * .71)) * .12;
                    // beszéd: magánhangzó-szerű szájmozgás
                    double talkO = 0; if (this.talkT > 0) { this.talkT -= dt; this.talkPh += dt * (9 + JsMath.sin(t * 3) * 3); talkO = (JsMath.abs(JsMath.sin(this.talkPh)) * .5 + JsMath.abs(JsMath.sin(this.talkPh * 1.7)) * .25) * THREE.MathUtils.clamp(this.talkT * 3, 0, 1); }
                    double open = THREE.MathUtils.clamp(C.get("op") + talkO, 0, 1);
                    // szemek: tekintet + saccade
                    double lx = (look?.x ?? 0) + this.sacc.x, ly = (look?.y ?? 0) + this.sacc.y;
                    double lu = THREE.MathUtils.clamp(C.get("lu") + bk * (1 - C.get("lu")), -.25, 1), ld = THREE.MathUtils.clamp(C.get("ld"), 0, 1);
                    this.eyes.forEach(e =>
                    {
                        e.ball.rotation.set(THREE.MathUtils.clamp(ly, -.4, .4), THREE.MathUtils.clamp(lx, -.5, .5), 0);
                        Func<object, object> a = E => E;
                        e.lidU.rotation.x = THREE.MathUtils.lerp(-.72, 1.45, JsMath.max(0, lu)) + JsMath.min(0, lu) * .9 + ly * .25 - (Js.truthy(C.get("asym")) && e.s > 0 ? .18 : 0);
                        e.lidD.rotation.x = THREE.MathUtils.lerp(1.0, .4, ld) + ly * .15;
                        e.fold.material.opacity = .25 + C.get("ch") * .2; e.fold.position.y = C.get("bi") * this.er * .1;
                        e.crow.forEach(c => c.material.opacity = JsMath.max(this.o.age ? .35 : 0, C.get("ch") * .55));
                    });
                    this.brows.forEach(b => this._brow(b, C));
                    this._mouth(C, open);
                    // arcpofa emelés, pír, redők
                    this.cheeks.forEach(c => { c.m.position.y = c.y0 + C.get("ch") * H * .05; c.m.position.z = c.z0 + C.get("ch") * H * .035; });
                    this.blushes.forEach(b => b.material.opacity = .08 + C.get("blush") * .38);
                    this.naso.forEach(n => n.material.opacity = (this.o.age ? .35 : .08) + JsMath.max(0, C.get("sm")) * .35 + C.get("bs") * .1);
                    this.chin.position.y = this.chinY0 - open * H * .12;
                    // könnyek gördülése
                    this.tears.forEach((tr, i) =>
                    {
                        bool on = C.get("tear") > .5; tr.m.visible = on; if (!on) return;
                        double ph = ((t * .45 + tr.ph) % 1);
                        double x = tr.s * (this.ex + this.er * .2) * (1 - ph * .15), y = this.ey - this.er * 1.05 - ph * H * .55;
                        tr.m.position.set(x, y, this.Z(x, y) + H * .02);
                        double sz = this.er * (.18 + (ph < .1 ? ph * 2 : .2)) * (1 - ph * .3); tr.m.scale.set(sz, sz * 1.35, sz * .8);
                    });
                    return C;
                }
            }

            // return { EXPR, EXPR_NAMES, Face, headGeometry };
            // })();  – a FACEM modul vége: a C#-ban a FACEM osztály tagjai közvetlenül elérhetők.
        }

        // ======================================================================
        // FAMM modul (eleje; a 3. darabban folytatódik)
        // ======================================================================
        public static partial class FAMM
        {
            // const { mergeGeometries } = BGU;                 → THREE.BufferGeometryUtils.mergeGeometries
            // const { WIND, windify, windDepth } = WINDM;      → WINDM.windify / WINDM.windDepth
            // const { buildHair, lockGeometry, rng } = HAIRM;  → HAIRM.buildHair / HAIRM.lockGeometry / HAIRM.rng
            // const { Hand } = HANDM;                          → HANDM.Hand
            // const { Face, EXPR, EXPR_NAMES, headGeometry } = FACEM; → FACEM.Face / FACEM.EXPR / FACEM.EXPR_NAMES / FACEM.headGeometry
            /* ==========================================================================
               family3d.js (v2) – A család és a jog alakjai, procedurális 3D (Three.js)
               Bodnár Emese Ügyvédi Iroda · ugyvedhez.hu
               Szereplők: gyerek, anya, apa, nagymama, nagypapa, Justitia,
                          § Bölcs, § Vidám, § Bíró
               Ötujjú kezek, tincsekből épülő, szélben lobogó haj, ráncolódó ruhák,
               kidolgozott mimika, kellékek (mackó, bot, mérleg, kard, kalapács, lúdtoll).
               ========================================================================== */








            static THREE.Vector3 V(double x, double y, double z) => new THREE.Vector3(x, y, z);
            static double lerp(double x, double y, double t) => THREE.MathUtils.lerp(x, y, t);
            static double clamp(double v, double a, double b) => THREE.MathUtils.clamp(v, a, b);
            static double damp(double x, double y, double l, double dt) => THREE.MathUtils.damp(x, y, l, dt);
            static readonly Func<double, double> ease = t => t < .5 ? 2 * t * t : 1 - JsMath.pow(-2 * t + 2, 2) / 2;
            static readonly Func<double, double, double, double> bell = (t, a, b) => (t <= a || t >= b) ? 0 : JsMath.sin(JsMath.PI * (t - a) / (b - a));

            /* ---------- Anyagok ---------- */
            static THREE.Material skinMat(string hex)
            {
                return new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = hex, roughness = .52, metalness = 0, sheen = .25, sheenRoughness = .7, sheenColor = new THREE.Color("#ff9e86"), clearcoat = .08, clearcoatRoughness = .6, emissive = new THREE.Color("#b8502e"), emissiveIntensity = .045 });
            }
            public sealed class ClothOpts : JsObj { public double? rough, sheen, metal, cc; public int? side; }
            static THREE.Material clothMat(string hex, ClothOpts o = null) { o = o ?? new ClothOpts(); var c = new THREE.Color(hex); return new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = c, roughness = o.rough ?? .82, sheen = o.sheen ?? .7, sheenRoughness = .8, sheenColor = c.clone().lerp(new THREE.Color("#ffffff"), .35), side = o.side ?? THREE.FrontSide, metalness = o.metal ?? 0, clearcoat = o.cc ?? 0 }); }
            static readonly Func<THREE.Material> GOLD = () => new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#D9B56A", metalness = .95, roughness = .26, clearcoat = .4 });
            static readonly THREE.SphereGeometry SPH = new THREE.SphereGeometry(1, 32, 24);

            static THREE.Mesh mesh(THREE.BufferGeometry geo, THREE.Material mat, THREE.Object3D parent, THREE.Vector3 pos = null, double[] rot = null, double[] scl = null, bool shadow = true)
            {
                var m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.receiveShadow = true;
                if (pos != null) m.position.copy(pos); if (rot != null) m.rotation.set(rot[0], rot[1], rot[2]); if (scl != null) m.scale.set(scl[0], scl[1], scl[2]);
                if (parent != null) parent.add(m); return m;
            }
            static THREE.Mesh ball(double r, THREE.Material mat, THREE.Object3D parent, THREE.Vector3 pos = null, double[] s = null, bool sh = true) { s = s ?? new[] { 1.0, 1, 1 }; return mesh(SPH, mat, parent, pos, null, new[] { r * s[0], r * s[1], r * s[2] }, sh); }
            static THREE.Mesh capsule(double r, double len, THREE.Material mat, THREE.Object3D parent, THREE.Vector3 pos = null, double[] rot = null, bool sh = true) => mesh(new THREE.CapsuleGeometry(r, JsMath.max(.001, len), 8, 20), mat, parent, pos, rot, null, sh);
            static THREE.Mesh tube(List<THREE.Vector3> pts, double r, THREE.Material mat, THREE.Object3D parent, bool closed = false, int segs = 40, int radial = 10) { var c = new THREE.CatmullRomCurve3(pts.map(p => p), closed); return mesh(new THREE.TubeGeometry(c, segs, r, radial, closed), mat, parent); }

            public sealed class Folds : JsObj { public int n; public Func<double, double> amp; public double? ph; }
            public sealed class LatheOpts : JsObj
            {
                public int? segs; public double? phi0, phiLen; public Folds folds; public double? depth; public bool flatBack;
                public double[] sway; public double? amp; public THREE.Vector3 pos;
            }

            /**
             * Ruha-esztergált test redőkkel és szél-attribútummal.
             * prof: [[r, y], ...] lentről felfelé; folds: { n, amp: y=>0..1 } ; sway: [yFix, yFree] (aSway 0→1)
             */
            static THREE.Mesh clothLathe(List<double[]> prof, THREE.Material mat, THREE.Object3D parent, LatheOpts o = null)
            {
                o = o ?? new LatheOpts();
                if (prof[0][1] > prof[prof.Count - 1][1]) prof = prof.slice().reverse();   // lentről felfelé (helyes normálisok)
                var pts = prof.map(p => new THREE.Vector2(p[0], p[1]));
                var g = new THREE.LatheGeometry(pts, o.segs ?? 72, o.phi0 ?? 0, o.phiLen ?? JsMath.PI * 2);
                var pos = g.attributes.position; int n = pos.count; var sway = new float[n];
                double ymin = JsMath.min(prof.map(p => p[1]).ToArray()), ymax = JsMath.max(prof.map(p => p[1]).ToArray());
                for (int i = 0; i < n; i++)
                {
                    double x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
                    double th = JsMath.atan2(x, z), yn = (y - ymin) / or_(ymax - ymin, 1);
                    if (o.folds != null) { double a = o.folds.amp(yn); double k = 1 + a * (JsMath.sin(th * o.folds.n + (o.folds.ph ?? 0)) * .7 + JsMath.sin(th * o.folds.n * 2.3 + 1.3) * .3); x *= k; z *= k; }
                    z *= o.depth ?? .82;
                    if (o.flatBack && z < 0) z *= .92;
                    pos.setXYZ(i, x, y, z);
                    if (o.sway != null) sway[i] = (float)clamp((o.sway[0] - y) / (o.sway[0] - o.sway[1]), 0, 1);
                }
                g.computeVertexNormals();
                g.setAttribute("aSway", new THREE.BufferAttribute(sway, 1));
                var m = mat;
                if (o.sway != null) { m = WINDM.windify(mat.clone(), "cloth", JsObj.of("amp", o.amp ?? 1)); }
                var me = mesh(g, m, parent, o.pos);
                // BR2-TODO: customDepthMaterial nincs a rétegben – a szélben mozgó árnyék-anyag a userData-ban.
                if (o.sway != null) me.userData["customDepthMaterial"] = WINDM.windDepth("cloth", o.amp ?? 1);
                return me;
            }

            /* Változó vastagságú cső (antikva tollvonás: vastag törzs, vékony hajszálvonal) */
            static THREE.BufferGeometry varTube(List<THREE.Vector3> pts, Func<double, double> rFn, int segs = 120, int radial = 20)
            {
                var curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
                var g = new THREE.TubeGeometry(curve, segs, 1, radial, false); var pos = g.attributes.position; var fr = curve.computeFrenetFrames(segs, false);
                for (int i = 0; i <= segs; i++)
                {
                    double t = (double)i / segs; var P = curve.getPointAt(t); double r = rFn(t);
                    for (int j = 0; j <= radial; j++)
                    {
                        double a = (double)j / radial * JsMath.PI * 2; int k = i * (radial + 1) + j; var N = fr.normals[i]; var B = fr.binormals[i]; double cx = JsMath.cos(a) * r, cy = JsMath.sin(a) * r * .72;
                        pos.setXYZ(k, P.x + N.x * cx + B.x * cy, P.y + N.y * cx + B.y * cy, P.z + N.z * cx + B.z * cy);
                    }
                }
                g.computeVertexNormals(); return g;
            }

            /* ---------- Szereplők leírása ---------- */
            public sealed class Body : JsObj { public double sh, hip, torso, leg, arm, belly; }
            public sealed class CastP : JsObj
            {
                public string name; public object age; public string kind; public double height, H; public double[] sc;
                public string skin, lip, hairC, hair, iris, brow, top, bottom, shoes, sole; public Body b;
                public bool child, lashes, star, dress, earrings, necklace, shirt, stubble, belt, cardigan, skirt, pearls, wrinkles, vest, mustache, cane, goddess, bareLegs;
                public double? eyeR, browW, hairAmp, hairCount; public string prop, glasses, variant, glyph, sleeve; public double hand;
            }
            public static readonly Dictionary<string, CastP> CAST = new Dictionary<string, CastP>
            {
                ["gyerek"] = new CastP { name = "Gyerek", age = "kb. 6 éves", kind = "ember", height = 1.0, H = .215, sc = new[] { 1.04, 1, 1 }, skin = "#F0C3A2", lip = "#D88C83", hairC = "#8A5A2B", hair = "copfos", iris = "#6B4A2F", brow = "#7A4E26", top = "#E8B84A", bottom = "#3B5B8C", shoes = "#C2554A", sole = "#F5F2EA", b = new Body { sh = .125, hip = .105, torso = .27, leg = .26, arm = .26, belly = 1.06 }, child = true, eyeR = 1.18, lashes = true, prop = "maci", star = true, hand = .062 },
                ["anya"] = new CastP { name = "Anya", age = "kb. 35 éves", kind = "ember", height = 1.55, H = .2, sc = new[] { .98, 1.07, .98 }, skin = "#EDB894", lip = "#C46A68", hairC = "#9C4A2A", hair = "hosszu-hullamos", iris = "#4E7A5C", brow = "#7A3A20", top = "#1E5A4F", bottom = "#2C3A47", shoes = "#7A3B2E", sole = "#3a2a22", b = new Body { sh = .15, hip = .13, torso = .42, leg = .52, arm = .44, belly = .95 }, dress = true, earrings = true, lashes = true, necklace = true, hand = .078 },
                ["apa"] = new CastP { name = "Apa", age = "kb. 38 éves", kind = "ember", height = 1.68, H = .2, sc = new[] { 1, 1.06, .98 }, skin = "#ECBB98", lip = "#B9776E", hairC = "#3B2A20", hair = "rovid-kocos", iris = "#5B7FA6", brow = "#2E2018", top = "#3E5C7A", bottom = "#3A3A40", shoes = "#5A3A26", sole = "#2a1d16", b = new Body { sh = .2, hip = .15, torso = .46, leg = .56, arm = .48, belly = 1 }, shirt = true, stubble = true, belt = true, hand = .088, browW = .26 },
                // BR2-TODO: a JS-literálban az age kétszer szerepel ('kb. 68 éves', majd true) – a későbbi (true) érvényes.
                ["nagymama"] = new CastP { name = "Nagymama", /* age: 'kb. 68 éves', */ kind = "ember", height = 1.47, H = .195, sc = new[] { 1, 1.04, .98 }, skin = "#EFCAAE", lip = "#B97A78", hairC = "#DCD8D2", hair = "konty", iris = "#6B5A48", brow = "#A9A39A", top = "#8E3B4A", bottom = "#5B4E66", shoes = "#4B3A3A", sole = "#2b2020", b = new Body { sh = .16, hip = .15, torso = .4, leg = .46, arm = .42, belly = 1.08 }, cardigan = true, skirt = true, glasses = "kerek", pearls = true, lashes = true, age = true, wrinkles = true, hand = .076 },
                ["nagypapa"] = new CastP { name = "Nagypapa", /* age: 'kb. 72 éves', */ kind = "ember", height = 1.6, H = .198, sc = new[] { 1, 1.06, .98 }, skin = "#EDC5A8", lip = "#B57A72", hairC = "#E6E3DE", hair = "oldalt-ritkas", iris = "#5B6E7E", brow = "#D8D4CE", top = "#E9E4D6", bottom = "#4A4A4F", shoes = "#3D2E24", sole = "#211812", b = new Body { sh = .19, hip = .15, torso = .44, leg = .5, arm = .46, belly = 1.1 }, vest = true, glasses = "szogletes", mustache = true, age = true, wrinkles = true, cane = true, hand = .086, browW = .3 },
                ["justitia"] = new CastP { name = "Justitia", age = "az igazságosság római istennője", kind = "ember", height = 1.72, H = .19, sc = new[] { .97, 1.08, .98 }, skin = "#F2CFB6", lip = "#C07A70", hairC = "#6B4226", hair = "antik-hosszu", iris = "#5A6B7A", brow = "#5a3820", top = "#F4EEE2", bottom = "#F4EEE2", shoes = "#C9A55A", sole = "#8C6A30", b = new Body { sh = .15, hip = .13, torso = .44, leg = .6, arm = .48, belly = .92 }, goddess = true, lashes = true, hand = .08 },
                ["parBolcs"] = new CastP { name = "§ Bölcs", age = "tudós kalauz a kódexből", kind = "para", variant = "bolcs", height = 1.0, H = .16, glyph = "#C9A13B", iris = "#4B5E7A", brow = "#E9E5DD", lip = "#A6503F", hand = .06 },
                ["parOltalmazo"] = new CastP { name = "§ Oltalmazó", age = "szelíd, oltalmazó kísérő", kind = "para", variant = "oltalmazo", height = .96, H = .165, glyph = "#7A1F2B", iris = "#5A4632", brow = "#3E0A1A", lip = "#9E4A45", hand = .058 },
                ["parBiro"] = new CastP { name = "§ Bíró", age = "méltóságteljes bíró", kind = "para", variant = "biro", height = 1.08, H = .16, glyph = "#C9A13B", iris = "#3B4A5A", brow = "#5a4a3a", lip = "#8E3B3B", hand = .062 }
            };
            public static readonly List<string> ORDER = new List<string> { "nagypapa", "nagymama", "apa", "anya", "gyerek" };
            public static readonly List<string> ALL = new List<string> { "gyerek", "anya", "apa", "nagymama", "nagypapa", "justitia", "parBolcs", "parOltalmazo", "parBiro" };

            public static readonly Dictionary<string, string> ACTIONS = new Dictionary<string, string>
            {
                ["integet"] = "Integet", ["bolint"] = "Bólint", ["ugral"] = "Ugrál", ["tapsol"] = "Tapsol", ["mutat"] = "Mutat", ["rax"] = "Kitárja a karját", ["olel"] = "Ölel",
                ["nevet"] = "Nevet", ["sir"] = "Sír", ["setal"] = "Sétál", ["fordul"] = "Körbefordul", ["kezetfog"] = "Kezet fog", ["ir"] = "Ír", ["meghajol"] = "Meghajol",
                ["merlegel"] = "Mérlegel", ["kalapacs"] = "Kalapácsot üt"
            };

            public sealed class ArmOpts : JsObj { public THREE.Object3D parent; public THREE.Material shoulderMat, cuff, bracelet; public string sleeve; }
            public sealed class ArmRec : JsObj { public THREE.Group sh, elbow, wrist; public HANDM.Hand hand; public double s, ua, fa; }
            public sealed class LegOpts : JsObj { public bool sandal, noThigh, laces; public THREE.Material skin, socks, shinMat; }
            public sealed class LegRec : JsObj { public THREE.Group hip, knee, foot; public double s; }

            /* ==========================================================================
               Szereplő
               ========================================================================== */
            // BR2-TODO: a Character osztály a 3. darabban folytatódik (partial).
            public partial class Character : JsObj
            {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public bool _frozen;
            public string _holdL;
            public string _holdR;
            public string _prevExpr;
            public bool _walkDemo;
            public THREE.Mesh blob;
            public string exprName;
            public THREE.Object3D hips;

                public string key; public CastP P; public string name;
                public THREE.Group root; public double t;
                public THREE.Vector3 lookTgt; public THREE.Vector2 look;
                public string action; public double actT, actDur;
                public THREE.Vector3 walkTo; public double walkSpeed, walking, facing, facingTgt;
                public JsObj props;
                public THREE.Group mover, squash, pelvis, spine, chest, neck, headG, head, glyph;
                public THREE.Object3D hair;
                public THREE.Material skin;
                public List<ArmRec> arms; public List<LegRec> legs;
                public FACEM.Face face;
                public THREE.Mesh _stubble;
                public bool _handOnHeart;

                public Character(string key, JsObj opts = null)
                {
                    opts = opts ?? new JsObj();
                    var P = CAST.get(key); if (P == null) throw new Exception("Ismeretlen szereplő: " + key);
                    this.key = key; this.P = P; this.name = P.name;
                    this.root = new THREE.Group(); this.root.name = key;
                    this.t = JsMath.random() * 10;
                    this.lookTgt = V(0, 1.3, 4); this.look = new THREE.Vector2();
                    this.action = null; this.actT = 0; this.actDur = 0;
                    this.walkTo = null; this.walkSpeed = .8; this.walking = 0; this.facing = 0; this.facingTgt = 0;
                    this.props = new JsObj();
                    if (P.kind == "para") this._buildPara(); else this._buildHuman();
                    this._finish();
                    this.setExpr(or_(opts.str("expr"), (P.goddess ? "nyugodt" : P.kind == "para" ? "semleges" : "vidam")), true);
                }

                /* ---------------- közös csontváz ---------------- */
                void _skeleton(double hipY, double torsoH)
                {
                    this.mover = new THREE.Group(); this.root.add(this.mover);
                    this.squash = new THREE.Group(); this.mover.add(this.squash);
                    this.pelvis = new THREE.Group(); this.pelvis.position.y = hipY; this.squash.add(this.pelvis);
                    this.spine = new THREE.Group(); this.pelvis.add(this.spine);
                    this.chest = new THREE.Group(); this.chest.position.y = torsoH * .55; this.spine.add(this.chest);
                    this.neck = new THREE.Group(); this.neck.position.y = torsoH * .5; this.chest.add(this.neck);
                }

                ArmRec _arm(double s, THREE.Vector3 shoulderPos, double ua, double fa, double r, THREE.Material sleeveMat, THREE.Material skin, ArmOpts o = null)
                {
                    o = o ?? new ArmOpts();
                    var sh = new THREE.Group(); sh.position.copy(shoulderPos); (o.parent ?? this.chest).add(sh);
                    ball(r * 1.12, o.shoulderMat ?? sleeveMat, sh, V(0, -r * .1, 0), new[] { 1.0, 1, 1 });
                    var upperMat = o.sleeve == "rovid" || o.sleeve == "nincs" ? skin : sleeveMat;
                    capsule(r, ua - r, upperMat, sh, V(0, -ua / 2, 0));
                    if (o.sleeve == "rovid") { var sl = mesh(new THREE.CylinderGeometry(r * 1.22, r * 1.32, ua * .42, 24, 1, true), sleeveMat, sh, V(0, -ua * .18, 0)); sl.material.side = THREE.DoubleSide; mesh(new THREE.TorusGeometry(r * 1.3, r * .1, 8, 24), sleeveMat, sh, V(0, -ua * .39, 0), new[] { JsMath.PI / 2, 0, 0 }); }
                    var elbow = new THREE.Group(); elbow.position.y = -ua; sh.add(elbow);
                    ball(r * .95, upperMat == skin ? skin : (o.sleeve == "feltur" ? skin : sleeveMat), elbow);
                    var foreMat = (o.sleeve == "rovid" || o.sleeve == "feltur" || o.sleeve == "nincs") ? skin : sleeveMat;
                    var fr = mesh(new THREE.CylinderGeometry(r * .78, r * .92, fa, 20), foreMat, elbow, V(0, -fa / 2, 0));
                    if (o.sleeve == "feltur") { mesh(new THREE.TorusGeometry(r * 1.02, r * .38, 10, 24), sleeveMat, elbow, V(0, -fa * .08, 0), new[] { JsMath.PI / 2, 0, 0 }); mesh(new THREE.TorusGeometry(r * 1.0, r * .3, 10, 24), sleeveMat, elbow, V(0, -fa * .2, 0), new[] { JsMath.PI / 2, 0, 0 }); }
                    if (o.cuff != null) mesh(new THREE.TorusGeometry(r * .88, r * .16, 8, 22), o.cuff, elbow, V(0, -fa * .9, 0), new[] { JsMath.PI / 2, 0, 0 });
                    if (o.bracelet != null) mesh(new THREE.TorusGeometry(r * .86, r * .12, 8, 22), o.bracelet, elbow, V(0, -fa * .82, 0), new[] { JsMath.PI / 2, 0, 0 });
                    var wrist = new THREE.Group(); wrist.position.y = -fa; elbow.add(wrist);
                    var hand = new HANDM.Hand(s, this.P.hand, skin); wrist.add(hand.group);
                    hand.group.traverse(o2 => { if (o2.isMesh && (o2.geometry.type == "CapsuleGeometry" || o2.geometry is THREE.CapsuleGeometry)) o2.castShadow = false; });
                    return new ArmRec { sh = sh, elbow = elbow, wrist = wrist, hand = hand, s = s, ua = ua, fa = fa };
                }

                void _legs(double hip, double Lg, double r, THREE.Material mat, CastP P, LegOpts o = null)
                {
                    o = o ?? new LegOpts();
                    this.legs = new List<LegRec>();
                    foreach (var s in new[] { -1.0, 1.0 })
                    {
                        var h = new THREE.Group(); h.position.set(s * hip * .5, 0, 0); this.pelvis.add(h);
                        if (!o.noThigh) capsule(r, Lg * .48 - r, mat, h, V(0, -Lg * .25, 0));
                        var knee = new THREE.Group(); knee.position.y = -Lg * .52; h.add(knee);
                        ball(r * .9, o.shinMat ?? mat, knee);
                        mesh(new THREE.CylinderGeometry(r * .78, r * .9, Lg * .44, 18), o.shinMat ?? mat, knee, V(0, -Lg * .22, 0));
                        if (o.socks != null) mesh(new THREE.CylinderGeometry(r * .8, r * .8, Lg * .1, 16), o.socks, knee, V(0, -Lg * .4, 0));
                        var foot = new THREE.Group(); foot.position.y = -Lg * .46; knee.add(foot);
                        this._shoe(foot, r, P, s, o);
                        this.legs.push(new LegRec { hip = h, knee = knee, foot = foot, s = s });
                    }
                }
                void _shoe(THREE.Group foot, double r, CastP P, double s, LegOpts o)
                {
                    var up = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = P.shoes, roughness = .38, clearcoat = .7, clearcoatRoughness = .3 });
                    var sole = new THREE.MeshStandardMaterial(new THREE.MatParams { color = P.sole, roughness = .8 });
                    if (o.sandal)
                    {
                        mesh(new THREE.BoxGeometry(r * 2.1, r * .28, r * 3.6), sole, foot, V(0, -r * .62, r * .7));
                        ball(r * 1.0, o.skin, foot, V(0, -r * .25, r * .75), new[] { .95, .55, 1.6 });
                        for (int k = 0; k < 3; k++) mesh(new THREE.TorusGeometry(r * .98, r * .09, 6, 20, JsMath.PI), up, foot, V(0, -r * .2, r * (.2 + k * .55)), new[] { 0, JsMath.PI / 2, JsMath.PI / 2 });
                        mesh(new THREE.TorusGeometry(r * .9, r * .09, 6, 20), up, foot, V(0, r * .3, 0), new[] { JsMath.PI / 2, 0, 0 });
                        return;
                    }
                    ball(r * 1.12, up, foot, V(0, -r * .28, r * .62), new[] { 1, .72, 1.7 });
                    ball(r * .95, up, foot, V(0, -r * .05, -r * .1), new[] { 1, .9, 1 });
                    var so = mesh(new THREE.CylinderGeometry(r * 1.12, r * 1.12, r * .26, 24), sole, foot, V(0, -r * .7, r * .55)); so.scale.set(1, 1, 1.75);
                    if (o.laces) for (int k = 0; k < 3; k++) mesh(new THREE.BoxGeometry(r * .9, r * .06, r * .1), new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#fbfbf7" }), foot, V(0, r * (.12 - k * .1), r * (.55 + k * .28)), new[] { -.6, 0, 0 }, null, false);
                }

                /* ---------------- ember ---------------- */
                void _buildHuman()
                {
                    var P = this.P; var B = P.b; double H = P.H;
                    var skin = skinMat(P.skin); this.skin = skin;
                    var top = clothMat(P.top); var bottom = clothMat(P.bottom);
                    double Lg = B.leg, hipY = Lg + .07, T = B.torso, w = B.sh, hw = B.hip;
                    this._skeleton(hipY, T);
                    double legR = hw * .36;
                    // ---- lábak ----
                    if (P.goddess) this._legs(hw, Lg, legR * .85, skin, P, new LegOpts { sandal = true, skin = skin, noThigh = true });
                    else if (P.dress || P.skirt) this._legs(hw, Lg, legR * .8, skin, P, new LegOpts { socks = P.skirt ? new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#c9b9a8", roughness = .6 }) : null, noThigh = P.dress });
                    else this._legs(hw, Lg, legR, bottom, P, new LegOpts { laces = P.child, shinMat = P.bareLegs ? skin : null });
                    // ---- törzs és ruha ----
                    if (P.goddess) this._goddessDress(T, w, hw, Lg, skin);
                    else if (P.dress)
                    {
                        clothLathe(new List<double[]> { new[] { .0, T * 1.04 }, new[] { w * .62, T * 1.03 }, new[] { w * .95, T * .82 }, new[] { w * .84, T * .55 }, new[] { hw * 1.0, T * .1 }, new[] { hw * 1.05, -.02 } }, top, this.spine, new LatheOpts { folds = new Folds { n = 9, amp = y => .02 }, depth = .8 });
                        clothLathe(new List<double[]> { new[] { hw * 1.05, 0 }, new[] { hw * 1.25, -Lg * .2 }, new[] { hw * 1.6, -Lg * .52 }, new[] { hw * 1.82, -Lg * .64 }, new[] { hw * 1.78, -Lg * .66 }, new[] { .0, -Lg * .66 } }, top, this.spine, new LatheOpts { folds = new Folds { n = 11, amp = y => (1 - y) * .09 }, sway = new[] { 0, -Lg * .66 }, amp = 1, depth = .86 });
                        mesh(new THREE.TorusGeometry(hw * 1.02, .011, 10, 64), GOLD(), this.spine, V(0, T * .14, 0), new[] { JsMath.PI / 2, 0, 0 }).scale.set(1, .8, 1);
                        // nyakkivágás szegély
                        mesh(new THREE.TorusGeometry(w * .45, .006, 8, 48, JsMath.PI), clothMat("#174a41"), this.spine, V(0, T * .98, w * .2), new[] { JsMath.PI * .62, 0, JsMath.PI });
                    }
                    else
                    {
                        double bulge = P.b.belly;
                        clothLathe(new List<double[]> { new[] { 0, -.03 }, new[] { hw * 1.08, -.02 }, new[] { hw * 1.15 * bulge, T * .25 }, new[] { w * .86 * bulge, T * .56 }, new[] { w * 1.0, T * .82 }, new[] { w * .78, T * .99 }, new[] { .05, T * 1.05 }, new[] { 0, T * 1.05 } }, top, this.spine, new LatheOpts { folds = new Folds { n = 7, amp = y => .012 + (1 - y) * .015 }, depth = .8 });
                        if (!P.skirt) clothLathe(new List<double[]> { new[] { 0, -.07 }, new[] { hw * 1.13, -.07 }, new[] { hw * 1.14, .05 }, new[] { 0, .05 } }, bottom, this.spine, new LatheOpts { depth = .82 });
                        if (P.skirt) clothLathe(new List<double[]> { new[] { hw * 1.12, .04 }, new[] { hw * 1.3, -Lg * .25 }, new[] { hw * 1.62, -Lg * .6 }, new[] { hw * 1.7, -Lg * .66 }, new[] { 0, -Lg * .66 } }, bottom, this.spine, new LatheOpts { folds = new Folds { n = 13, amp = y => (1 - y) * .08 }, sway = new[] { 0, -Lg * .66 }, amp = .9, depth = .86 });
                    }
                    Func<double, double, THREE.Vector3> fz = (y, k) => V(0, y, (P.dress ? w * .84 : hw * 1.15 * B.belly) * .8 * k);
                    if (P.shirt)
                    {
                        var collar = clothMat("#F1EDE4");
                        foreach (var s in new[] { -1.0, 1.0 }) { var sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(s * .07, .012); sh.lineTo(s * .06, -.05); sh.lineTo(s * .012, -.03); sh.lineTo(0, 0); mesh(new THREE.ExtrudeGeometry(sh, new THREE.ExtrudeOptions { depth = .006, bevelEnabled = true, bevelSize = .003, bevelThickness = .003 }), collar, this.spine, V(s * .02, T * 1.02, w * .5), new[] { -.5, 0, 0 }); }
                        mesh(new THREE.BoxGeometry(.028, T * .9, .006), clothMat("#36536f"), this.spine, V(0, T * .5, w * .79));
                        for (int i = 0; i < 5; i++) ball(.008, new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#f5f1e8", roughness = .3, clearcoat = 1 }), this.spine, V(0, T * (.9 - i * .2), w * .8 + .004));
                        // zseb
                        mesh(new THREE.BoxGeometry(.09, .1, .006), clothMat("#3a5672"), this.spine, V(w * .45, T * .7, w * .73), new[] { 0, .45, 0 });
                    }
                    if (P.belt) { mesh(new THREE.TorusGeometry(hw * 1.15, .016, 8, 64), new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#3b2618", roughness = .5, clearcoat = .5 }), this.spine, V(0, .0, 0), new[] { JsMath.PI / 2, 0, 0 }).scale.set(1, .82, 1); mesh(new THREE.BoxGeometry(.05, .036, .012), GOLD(), this.spine, V(0, 0, hw * 1.15 * .82 + .004)); }
                    if (P.cardigan)
                    {
                        var cm = clothMat("#7a2e3c");
                        clothLathe(new List<double[]> { new[] { 0, T * .02 }, new[] { hw * 1.24 * B.belly, T * .0 }, new[] { hw * 1.24 * B.belly, T * .3 }, new[] { w * .93 * B.belly, T * .58 }, new[] { w * 1.04, T * .82 }, new[] { w * .8, T * .98 }, new[] { 0, T * 1.0 } }, cm, this.spine, new LatheOpts { folds = new Folds { n = 6, amp = y => .02 }, depth = .82 });
                        var blouse = clothMat("#F6F0E6");
                        foreach (var s in new[] { -1.0, 1.0 }) { var sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(s * .06, .01, s * .065, -.045); sh.quadraticCurveTo(s * .02, -.04, 0, -.012); mesh(new THREE.ExtrudeGeometry(sh, new THREE.ExtrudeOptions { depth = .005, bevelEnabled = true, bevelSize = .003, bevelThickness = .002 }), blouse, this.spine, V(s * .006, T * 1.0, w * .48), new[] { -.55, 0, 0 }); }
                        for (int i = 0; i < 4; i++) ball(.012, GOLD(), this.spine, V(-.005, T * (.78 - i * .18), w * .8 * B.belly + .03));
                        mesh(new THREE.BoxGeometry(.012, T * .95, .004), new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#5c2230" }), this.spine, V(.008, T * .5, w * .82 * B.belly + .03));
                    }
                    if (P.vest)
                    {
                        var vm = clothMat("#46442F");
                        clothLathe(new List<double[]> { new[] { 0, T * .02 }, new[] { hw * 1.24 * B.belly, T * .0 }, new[] { hw * 1.25 * B.belly, T * .3 }, new[] { w * .92 * B.belly, T * .58 }, new[] { w * .98, T * .8 }, new[] { 0, T * .8 } }, vm, this.spine, new LatheOpts { depth = .83, folds = new Folds { n = 5, amp = y => .01 } });
                        for (int i = 0; i < 4; i++) ball(.011, GOLD(), this.spine, V(0, T * (.7 - i * .15), w * .82 * B.belly + .028 - i * .002));
                        tube(new List<THREE.Vector3> { V(-.015, T * .5, w * .86), V(-.07, T * .44, w * .84), V(-.12, T * .49, w * .76) }, .0035, GOLD(), this.spine);
                        // ing gallér a mellény fölött
                        var collar = clothMat("#F6F2E8");
                        foreach (var s in new[] { -1.0, 1.0 }) { var sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(s * .065, .01); sh.lineTo(s * .055, -.045); sh.lineTo(0, -.02); mesh(new THREE.ExtrudeGeometry(sh, new THREE.ExtrudeOptions { depth = .005, bevelEnabled = true, bevelSize = .003, bevelThickness = .002 }), collar, this.spine, V(s * .015, T * 1.02, w * .5), new[] { -.5, 0, 0 }); }
                    }
                    if (P.star) { var sh = new THREE.Shape(); for (int i = 0; i < 10; i++) { double a = JsMath.PI / 2 + i * JsMath.PI / 5, r = i % 2 != 0 ? .022 : .05; if (i != 0) sh.lineTo(JsMath.cos(a) * r, JsMath.sin(a) * r); else sh.moveTo(JsMath.cos(a) * r, JsMath.sin(a) * r); } mesh(new THREE.ExtrudeGeometry(sh, new THREE.ExtrudeOptions { depth = .006, bevelEnabled = true, bevelSize = .004, bevelThickness = .003, bevelSegments = 2 }), new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#FFF3D0", roughness = .35, clearcoat = .5 }), this.spine, fz(T * .52, 1.12)); }
                    if (P.pearls) for (int i = 0; i < 21; i++) { double a = JsMath.PI * .1 + i * (JsMath.PI * .8 / 20); ball(.0115, new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#FBF5EA", roughness = .12, clearcoat = 1, sheen = 1, sheenColor = new THREE.Color("#ffd9e8"), iridescence = .4 }), this.chest, V(JsMath.cos(a) * .078, T * .44 - JsMath.sin(a) * .03, JsMath.sin(a) * .065 + .012)); }
                    if (P.necklace) { tube(new List<THREE.Vector3> { V(-.06, T * .47, .04), V(0, T * .38, .1), V(.06, T * .47, .04) }, .0025, GOLD(), this.chest); ball(.014, new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#2E7565", roughness = .05, clearcoat = 1, transmission = .3 }), this.chest, V(0, T * .36, .1)); }
                    // nyak
                    capsule(H * .25, .05, skin, this.neck, V(0, .025, 0));
                    // ---- karok ----
                    double ar = w * .3 * (P.child ? 1.12 : 1);
                    string sleeve = Js.truthy(P.sleeve) ? P.sleeve : P.dress ? "rovid" : P.child ? "rovid" : P.shirt ? "feltur" : P.goddess ? "nincs" : P.vest ? "hosszu" : "hosszu";
                    var sleeveMat = P.cardigan ? clothMat("#7a2e3c") : (P.vest ? clothMat("#E9E4D6") : top);
                    this.arms = new List<double> { -1, 1 }.map(s => this._arm(s, V(s * w * .98, T * .38, 0), B.arm * .48, B.arm * .42, ar, sleeveMat, skin, new ArmOpts { sleeve = sleeve, cuff = (sleeve == "hosszu") ? sleeveMat : null, bracelet = P.goddess ? GOLD() : null, shoulderMat = P.goddess ? skin : sleeveMat }));
                    // ---- fej ----
                    this.headG = new THREE.Group(); this.headG.position.y = .055 + H * .95; this.neck.add(this.headG);
                    var head = new THREE.Group(); this.headG.add(head); this.head = head;
                    var headMesh = mesh(FACEM.headGeometry(H, P.sc, P.child), skin, head); headMesh.updateMatrixWorld(true);
                    if (P.stubble) { var st = mesh(FACEM.headGeometry(H * 1.004, P.sc, false), new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#4d3a2e", transparent = true, opacity = .16, depthWrite = false }), head); st.castShadow = false; st.material.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>", "#include <dithering_fragment>\n"); }; st.renderOrder = 1; this._stubble = st; st.geometry = FACEM.headGeometry(H * 1.004, P.sc, false); var g = st.geometry; var p = g.attributes.position; /* csak az állra/arcra */ var keep = new List<int>(); for (int i = 0; i < p.count; i++) { double y = p.getY(i) / H, z = p.getZ(i) / H; keep.push(y < -.12 && z > -.2 ? 1 : 0); } var idx = g.index.array; var ni = new List<int>(); for (int i = 0; i < idx.Length; i += 3) if (keep[(int)idx[i]] != 0 && keep[(int)idx[i + 1]] != 0 && keep[(int)idx[i + 2]] != 0) ni.push((int)idx[i], (int)idx[i + 1], (int)idx[i + 2]); g.setIndex(ni); }
                    this.face = new FACEM.Face(head, H, P.sc, new FACEM.FaceOpts { surface = headMesh, skin = skin, skinColor = P.skin, lip = P.lip, brow = P.brow, iris = P.iris, lashes = P.lashes, age = Js.truthy(P.age), wrinkles = P.wrinkles, child = P.child, eyeR = H * .16 * (P.eyeR ?? 1), earrings = P.earrings ? GOLD() : null, browW = P.browW });
                    this.hair = HAIRM.buildHair(P.hair, H, P.hairC, new HAIRM.HairOpts { sc = P.sc, seed = new List<char>(this.key).reduce((double a, char c) => a + (int)c, 0.0), amp = P.hairAmp ?? (P.hair == "rovid-kocos" ? .7 : 1), count = P.hairCount });
                    head.add(this.hair);
                    if (P.mustache) this._mustache(head, H, P);
                    if (Js.truthy(P.glasses)) this._glasses(head, H, P.glasses);
                    if (P.goddess) this._goddessHead(head, H);
                    // ---- kellékek ----
                    if (P.prop == "maci") this._teddy();
                    if (P.cane) this._cane();
                    if (P.goddess) { this._scales(); this._sword(); }
                }

                void _mustache(THREE.Group head, double H, CastP P)
                {
                    var R = HAIRM.rng(91); var geos = new List<THREE.BufferGeometry>();
                    for (int i = 0; i < 70; i++)
                    {
                        double s = i % 2 != 0 ? 1 : -1, x0 = s * H * (.02 + R() * .18), y0 = -H * .3 + R() * H * .03;
                        double z0 = this.face.Z(x0, y0) + H * .01;
                        var pts = new List<THREE.Vector3> { V(x0, y0, z0) }; var p = pts[0].clone();
                        for (int k = 1; k <= 4; k++) { p = p.clone().add(V(s * H * .045, -H * .025 * k * .6, -H * .01 * k)); pts.push(p); }
                        geos.push(HAIRM.lockGeometry(pts, H * .028, new HAIRM.LockOpts { tip = .2, segs = 6, radial = 4, phase = R() }));
                    }
                    var m = mesh(THREE.BufferGeometryUtils.mergeGeometries(geos), WINDM.windify(new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = P.hairC, roughness = .5, sheen = 1, sheenColor = new THREE.Color("#ffffff") }), "hair", JsObj.of("amp", .15)), head);
                }
                void _glasses(THREE.Group head, double H, string type)
                {
                    var f = this.face; double er = f.er;
                    var gm = type == "kerek" ? GOLD() : new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#2b2b2b", roughness = .25, clearcoat = 1 });
                    var lens = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#ffffff", roughness = 0, transmission = 1, thickness = .002, transparent = true, opacity = .3, depthWrite = false, clearcoat = 1 });
                    foreach (var s in new[] { -1.0, 1.0 })
                    {
                        double z = f.Z(s * f.ex, f.ey) + er * .85;
                        var rim = mesh(new THREE.TorusGeometry(er * 1.55, er * (type == "kerek" ? .09 : .13), 10, type == "kerek" ? 48 : 4), gm, head, V(s * f.ex, f.ey, z), new[] { 0, 0, type == "kerek" ? 0 : JsMath.PI / 4 });
                        if (type != "kerek") rim.scale.set(1.2, .82, 1);
                        mesh(new THREE.CircleGeometry(er * 1.5, 32), lens, head, V(s * f.ex, f.ey, z - .001), null, null, false);
                        tube(new List<THREE.Vector3> { V(s * (f.ex + er * 1.55), f.ey + er * .2, z), V(s * H * .93, f.ey + er * .35, H * .25), V(s * H * .97, f.ey + er * .1, -H * .15) }, er * .07, gm, head);
                    }
                    tube(new List<THREE.Vector3> { V(-f.ex + er * 1.5, f.ey + er * .2, f.Z(0, f.ey) + er * .75), V(0, f.ey + er * .5, f.Z(0, f.ey) + er * 1.0), V(f.ex - er * 1.5, f.ey + er * .2, f.Z(0, f.ey) + er * .75) }, er * .08, gm, head);
                    if (type == "kerek") tube(new List<THREE.Vector3> { V(-H * .93, f.ey, -H * .05), V(-H * 1.05, -H * .6, -H * .1), V(-H * .7, -H * 1.3, .02), V(0, -H * 1.55, H * .5), V(H * .7, -H * 1.3, .02), V(H * 1.05, -H * .6, -H * .1), V(H * .93, f.ey, -H * .05) }, .0018, GOLD(), head, false, 60, 5); // szemüveglánc
                }

                /* ---- Justitia: redős khitón, átvetett himation, aranyöv, szembekötő, babérkoszorú ---- */
                void _goddessDress(double T, double w, double hw, double Lg, THREE.Material skin)
                {
                    var marble = clothMat("#F4EEE2", new ClothOpts { sheen = .9, rough = .7 }); var trim = GOLD();
                    // vállak és kar bőr
                    ball(w * .5, skin, this.chest, V(0, T * .42, 0), new[] { 1.8, .7, 1.1 });
                    // mellrész + szoknya egy darabban, mély redőkkel
                    clothLathe(new List<double[]> { new[] { 0, T * 1.0 }, new[] { w * .55, T * .98 }, new[] { w * .92, T * .78 }, new[] { w * .82, T * .55 }, new[] { hw * 1.05, T * .2 }, new[] { hw * 1.2, 0 }, new[] { hw * 1.5, -Lg * .35 }, new[] { hw * 1.95, -Lg * .9 }, new[] { hw * 2.15, -Lg * 1.06 }, new[] { hw * 2.1, -Lg * 1.08 }, new[] { 0, -Lg * 1.08 } }, marble, this.spine, new LatheOpts { folds = new Folds { n = 15, amp = y => .02 + JsMath.pow(1 - y, 1.5) * .12 }, sway = new[] { T * .15, -Lg * 1.08 }, amp = 1.3, depth = .84 });
                    // aranyszegély az alján
                    mesh(new THREE.TorusGeometry(hw * 2.12, .009, 8, 96), trim, this.spine, V(0, -Lg * 1.03, 0), new[] { JsMath.PI / 2, 0, 0 }).scale.set(1, .84, 1);
                    // öv a mell alatt, keresztpánt
                    mesh(new THREE.TorusGeometry(w * .86, .013, 10, 64), trim, this.spine, V(0, T * .6, 0), new[] { JsMath.PI / 2, 0, 0 }).scale.set(1, .8, 1);
                    tube(new List<THREE.Vector3> { V(-w * .8, T * .98, .02), V(-w * .2, T * .78, w * .75), V(w * .45, T * .62, w * .68), V(w * .8, T * .58, .0) }, .009, trim, this.spine);
                    // himation: átvetett palást a bal vállról a jobb csípőn át lelógva (szélben lobog)
                    var R = HAIRM.rng(5); var geos = new List<THREE.BufferGeometry>();
                    for (int i = 0; i < 26; i++)
                    {
                        double o = (i / 25.0 - .5) * .09;
                        var pts = new List<THREE.Vector3> { V(w * .95, T * 1.0 + o * .3, -.04), V(w * .5, T * .75 + o, w * .74), V(-w * .2, T * .3 + o, hw * 1.2), V(-hw * 1.15, -T * .05 + o, hw * .7), V(-hw * 1.35, -Lg * .3 + o, .02), V(-hw * 1.2 + R() * .02, -Lg * .62 + o * 2, -hw * .4) };
                        geos.push(HAIRM.lockGeometry(pts, .028, new HAIRM.LockOpts { tip = .6, flat = .25, segs = 22, radial = 5, phase = .3 + R() * .2 }));
                    }
                    var him = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#8E2A2A", roughness = .75, sheen = 1, sheenColor = new THREE.Color("#ffb0a0"), side = THREE.DoubleSide });
                    var hm = mesh(THREE.BufferGeometryUtils.mergeGeometries(geos), WINDM.windify(him, "hair", JsObj.of("amp", .35)), this.spine); hm.userData["customDepthMaterial"] = WINDM.windDepth("hair", .35); // BR2-TODO: customDepthMaterial
                    tube(new List<THREE.Vector3> { V(w * .95, T * 1.0, -.02), V(w * .5, T * .77, w * .78), V(-w * .2, T * .32, hw * 1.25), V(-hw * 1.18, -T * .05, hw * .72) }, .007, trim, this.spine);
                    // fibula a vállon
                    var fib = mesh(new THREE.CylinderGeometry(.022, .022, .01, 24), trim, this.chest, V(w * .85, T * .47, .03), new[] { JsMath.PI / 2, 0, 0 });
                    ball(.01, new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#2B4C7E", roughness = .05, clearcoat = 1 }), this.chest, V(w * .85, T * .47, .04));
                }
                void _goddessHead(THREE.Group head, double H)
                {
                    var f = this.face;
                    // a tulajdonos döntése: kendő nélkül – szabad, nyugodt, lesütött tekintet (korhű ábrázolás)
                    var band = GOLD();
                    var bandG = mesh(new THREE.TorusGeometry(H * 1.06, H * .018, 8, 64), band, head, V(0, f.ey + H * .45, -H * .02), new[] { JsMath.PI / 2 - .25, 0, 0 }); bandG.scale.set(this.P.sc[0], this.P.sc[2] * 1.02, 1);
                    // aranyozott babérkoszorú
                    var leaf = new THREE.SphereGeometry(1, 10, 6); var lm = GOLD(); lm.color.set("#d6b05e");
                    var wreath = new THREE.InstancedMesh(leaf, lm, 64); wreath.castShadow = true;
                    var dummy = new THREE.Object3D(); int n = 0;
                    for (int i = 0; i < 32; i++)
                    {
                        double a = JsMath.PI * .08 + i / 31.0 * JsMath.PI * 1.84, r = H * 1.1;
                        foreach (var side in new[] { -1.0, 1.0 })
                        {
                            dummy.position.set(JsMath.sin(a) * r * this.P.sc[0], f.ey + H * .48 + JsMath.cos(a) * H * .12 - JsMath.abs(JsMath.cos(a)) * H * .02, JsMath.cos(a) * r * this.P.sc[2]);
                            dummy.rotation.set(0, a, side * .7 + (i % 2) * .2); dummy.rotateX(-.25);
                            dummy.scale.set(H * .035, H * .1, H * .016); dummy.updateMatrix(); wreath.setMatrixAt(n++, dummy.matrix);
                        }
                    }
                    wreath.position.set(0, -H * .02, 0); wreath.rotation.x = -.18; head.add(wreath);
                    var ring = mesh(new THREE.TorusGeometry(H * 1.1, H * .012, 6, 64, JsMath.PI * 1.84), lm, head, V(0, f.ey + H * .46, 0), new[] { JsMath.PI / 2 - .18, 0, JsMath.PI * .58 });
                    ring.scale.set(this.P.sc[0], this.P.sc[2], 1);
                }

                /* ---------------- § emberke ---------------- */
                void _buildPara()
                {
                    var P = this.P; var v = P.variant; double H = P.H;
                    double G = P.height * .74;               // a § jel magassága
                    double legL = P.height * .2;
                    var enamel = v == "oltalmazo"
                      ? new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = P.glyph, roughness = .38, clearcoat = .5, clearcoatRoughness = .35, metalness = .15 })
                      : new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = P.glyph, roughness = .24, metalness = .92, clearcoat = .6 });
                    this.skin = enamel;
                    this._skeleton(legL + .04, G * .5);
                    var glyphG = new THREE.Group(); glyphG.position.y = G * .5; this.spine.add(glyphG); this.glyph = glyphG;
                    // a § középvonala két összefonódó S-ből
                    var S1 = new List<double[]> { new[] { .17, .4 }, new[] { .07, .495 }, new[] { -.09, .49 }, new[] { -.19, .39 }, new[] { -.16, .27 }, new[] { -.02, .19 }, new[] { .16, .09 }, new[] { .205, -.03 }, new[] { .12, -.12 }, new[] { -.04, -.15 } };
                    var S2 = new List<double[]> { new[] { .04, .15 }, new[] { -.12, .12 }, new[] { -.205, .03 }, new[] { -.16, -.09 }, new[] { .02, -.19 }, new[] { .16, -.27 }, new[] { .19, -.39 }, new[] { .09, -.49 }, new[] { -.07, -.495 }, new[] { -.17, -.4 } };
                    double thick = .05 * G;
                    double sx = 1;
                    foreach (var S in new[] { S1, S2 })
                    {
                        var pts = S.map(p => V(p[0] * G * sx, p[1] * G, 0));
                        // antikva-vonás: a középső ív vastag, a végek hajszálvékonyak, a végeken csepp
                        var g = varTube(pts, t => thick * (.32 + .68 * JsMath.pow(JsMath.sin(JsMath.PI * JsMath.min(1, JsMath.max(0, (t - .08) / .84))), 1.3)));
                        mesh(g, enamel, glyphG);
                        ball(thick * .95, enamel, glyphG, pts[0], new[] { 1, 1, .72 }); ball(thick * .35, enamel, glyphG, pts[pts.Count - 1]);
                    }
                    // arc a felső íven (kabala-arc)
                    var faceG = new THREE.Group(); faceG.position.set(-G * .01, G * .33, thick * .9); glyphG.add(faceG); this.head = faceG; this.headG = faceG;
                    double er = H * (v == "oltalmazo" ? .3 : .26);
                    this.face = new FACEM.Face(faceG, H, new[] { 1.0, 1, 1 }, new FACEM.FaceOpts { skin = enamel, skinColor = v == "oltalmazo" ? "#2B4C7E" : "#C9A050", lip = P.lip, brow = P.brow, iris = P.iris, lashes = v == "oltalmazo", mascot = true, flatZ = H * .12, eyeR = er, browW = .28 });
                    // a kabala-arc elemeit a jel elé hozzuk
                    this.face.g.position.set(0, -H * .05, 0);
                    // fehér „arcmező” a szemek mögé, hogy a szemek ne lebegjenek
                    var plate = mesh(new THREE.SphereGeometry(1, 32, 16), enamel, faceG, V(0, H * .02, -H * .02), null, new[] { H * .78, H * .58, H * .2 });
                    // haj-kunkor
                    this.hair = HAIRM.buildHair("fursi", H * .9, v == "bolcs" ? "#ECE8E0" : v == "oltalmazo" ? "#E8B84A" : "#3b2c22", new HAIRM.HairOpts { seed = 3 });
                    this.hair.position.set(G * .02, G * .33, 0); this.hair.scale.setScalar(.8); glyphG.add(this.hair);
                    // karok a jel közepéből
                    double arm = .26 * P.height, r = .022 * P.height;
                    var armMat = v == "oltalmazo" ? enamel : (v == "biro" ? clothMat("#141a19") : clothMat("#1c2a28"));
                    this.arms = new List<double> { -1, 1 }.map(s => this._arm(s, V(s * G * .22 * sx, G * .02, 0), arm * .5, arm * .44, r, armMat, new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#f1d2b8", roughness = .5, sheen = .3 }), new ArmOpts { parent = glyphG, sleeve = "hosszu", cuff = v == "bolcs" || v == "biro" ? clothMat("#F6F2E8") : null }));
                    // lábak
                    var legMat = v == "oltalmazo" ? enamel : clothMat("#1d2423");
                    this._legs(G * .16, legL * 1.05, .028 * P.height, legMat, new CastP { shoes = v == "oltalmazo" ? "#C2554A" : "#1a1410", sole = v == "oltalmazo" ? "#F5F2EA" : "#0c0a08" }, new LegOpts { laces = v == "oltalmazo" });
                    // változatok
                    if (v == "bolcs")
                    {
                        // kis talár (köpeny) hátul + fehér zsabó
                        var cape = clothMat("#1c2a28", new ClothOpts { side = THREE.DoubleSide });
                        var cg = new THREE.CylinderGeometry(G * .22, G * .34, G * .58, 40, 6, true, JsMath.PI * .55, JsMath.PI * .9);
                        var cp = cg.attributes.position; var sw = new float[cp.count];
                        for (int i = 0; i < cp.count; i++) { double y = cp.getY(i), a = JsMath.atan2(cp.getX(i), cp.getZ(i)); double k = 1 + JsMath.sin(a * 9) * .05 * (.5 - y / (G * .58)); cp.setX(i, cp.getX(i) * k); cp.setZ(i, cp.getZ(i) * k); sw[i] = (float)clamp((G * .29 - y) / (G * .58), 0, 1); }
                        cg.computeVertexNormals(); cg.setAttribute("aSway", new THREE.BufferAttribute(sw, 1));
                        var cm = mesh(cg, WINDM.windify(cape.clone(), "cloth", JsObj.of("amp", 1.5)), glyphG, V(0, -G * .06, -thick * .2)); cm.userData["customDepthMaterial"] = WINDM.windDepth("cloth", 1.5); // BR2-TODO: customDepthMaterial
                        mesh(new THREE.TorusGeometry(G * .23, G * .018, 8, 40, JsMath.PI * 1.1), clothMat("#123D38"), glyphG, V(0, G * .23, -thick * .1), new[] { JsMath.PI / 2 - .2, 0, JsMath.PI * -.05 });
                        this._jabot(glyphG, V(0, G * .16, thick * 1.4), G * .9);
                        this._pincenez();
                        this._book();
                    }
                    if (v == "oltalmazo")
                    {
                        // arany szegély-gyöngyök és piros szív a kezében
                        foreach (var p in new[] { S1[2], S1[4], S2[5], S2[7] }) ball(thick * .32, GOLD(), glyphG, V(p[0] * G * sx, p[1] * G, thick * .95));
                        this._handOnHeart = true;
                    }
                    if (v == "biro")
                    {
                        // hosszú bírói talár zöld bársony gallérral, fehér zsabó, arany lánc
                        var robe = clothMat("#121716", new ClothOpts { sheen = .5 });
                        var rob = clothLathe(new List<double[]> { new[] { G * .2, G * .14 }, new[] { G * .29, -G * .05 }, new[] { G * .36, -G * .4 }, new[] { G * .43, -G * .62 }, new[] { G * .42, -G * .64 } }, new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#121716", roughness = .85, sheen = .5, side = THREE.DoubleSide }), glyphG, new LatheOpts { folds = new Folds { n = 12, amp = y => (1 - y) * .08 }, sway = new[] { G * .1, -G * .64 }, amp = 1.1, depth = .8, phi0 = JsMath.PI * .28, phiLen = JsMath.PI * 1.44 });   // elöl nyitott talár: a § látszik
                        mesh(new THREE.TorusGeometry(G * .19, G * .035, 10, 48), clothMat("#123D38", new ClothOpts { sheen = 1 }), glyphG, V(0, G * .12, 0), new[] { JsMath.PI / 2 - .1, 0, 0 }).scale.set(1, .8, 1);
                        this._jabot(glyphG, V(0, G * .07, G * .17), G * 1.1);
                        tube(new List<THREE.Vector3> { V(-G * .16, G * .12, G * .08), V(-G * .06, -G * .05, G * .2), V(G * .06, -G * .05, G * .2), V(G * .16, G * .12, G * .08) }, .004, GOLD(), glyphG);
                        ball(.016, GOLD(), glyphG, V(0, -G * .07, G * .21));
                        this.legs.forEach(L => L.hip.visible = true);
                        this._gavel();
                    }
                }
                // BR2-TODO: a Character osztály itt NEM zárul a JS-ben – a 3. darab (partial) folytatja (_finish, setExpr, _teddy, _cane, _scales, _sword, _jabot, _pincenez, _book, _gavel …).
            }
        }
    }
}
