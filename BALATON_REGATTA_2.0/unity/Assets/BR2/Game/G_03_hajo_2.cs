// FILE: Assets/BR2/Game/G_03_hajo_2.cs
// BALATON REGATTA 2.0 – 03-hajo.js, 2/2. darab (eredeti sorok: 775–904).
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /// A darab fájlszintű végrehajtható utasításai (ebben a darabban nincs ilyen).
        static void Load_03_2()
        {
        }

        /* ------------------------------------------------------------------ NYOMHULLÁM: a hajó mögötti habos csík + orrhullám */
        public static Wake makeWake(THREE.Object3D parent, double width)
        {
            int N = 46; var pos = new float[N * 2 * 3]; var al = new float[N * 2];
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("alpha", new THREE.BufferAttribute(al, 1));
            var idx = new List<int>(); for (int i = 0; i < N - 1; i++) { int a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } g.setIndex(idx);
            var mat = new THREE.ShaderMaterial(new THREE.MatParams
            {
                transparent = true, depthWrite = false, uniforms = new THREE.Uniforms { ["uT"] = new THREE.Uniform(0.0) },
                vertexShader = "attribute float alpha; varying float vA; varying vec2 vP; void main(){ vA = alpha; vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
                fragmentShader = "varying float vA; varying vec2 vP; uniform float uT; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9,78.2)))*43758.5); }\n        void main(){ float n = h(floor(vP * 6.)) * .5 + .5; gl_FragColor = vec4(vec3(.96,.98,.98), vA * n); }",
                // BR2-TODO: a GLSL nem fut; a kézzel átírt párja: Assets/BR2/Game/Shaders/BR2_03_Wake.shader (az "alpha" attribútum a TEXCOORD1.x-be kerül).
                unityShader = "BR2/03/Wake"
            });
            W.disposables.push<object>(g, mat);
            var m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 2; parent.add(m);
            var pts = new List<WakePt>(); double acc = 0;
            var w0 = new Wake { mesh = m };
            w0._push = (x, z, hd, v, dt, wy) =>
            {
                acc += v * dt;
                if (pts.Count == 0 || acc > .9) { pts.unshift(new WakePt { x = x - JsMath.sin(hd) * 3.2, z = z - JsMath.cos(hd) * 3.2, hd = hd, age = 0, v = v }); acc = 0; if (pts.Count > N) pts.pop(); }
                pts.forEach((WakePt p) => p.age += dt);
                for (int i = 0; i < N; i++)
                {
                    var p = pts.Count > 0 ? pts[JsMath.min(i, pts.Count - 1)] : new WakePt { x = x, z = z, hd = hd, age = 99, v = 0 };
                    double w = or_(width, .7) + p.age * .55, nx = JsMath.cos(p.hd), nz = -JsMath.sin(p.hd);
                    int k = i * 6; pos[k] = (float)(p.x - nx * w); pos[k + 1] = (float)or_(wy, .03); pos[k + 2] = (float)(p.z - nz * w); pos[k + 3] = (float)(p.x + nx * w); pos[k + 4] = (float)or_(wy, .03); pos[k + 5] = (float)(p.z + nz * w);
                    double a = i >= pts.Count ? 0 : clamp(p.v / 3.2, 0, 1) * JsMath.max(0, 1 - p.age / 22) * .55;
                    al[i * 2] = al[i * 2 + 1] = (float)a;
                }
                g.attributes.position.needsUpdate = true; g.attributes.get("alpha").needsUpdate = true;
            };
            return w0;
        }

        /* ------------------------------------------------------------------ BÓJA, RENDEZŐHAJÓ */
        /* 2026-11-12 10:10 (tulajdonos: „a bóják legyenek sokkal élethűbbek, sokkal szebbek”): felfújható versenybója – esztergált, hasas test lekerekített vállal és
           kúpos tetővel, függőleges varratok, fényvisszaverő szalag, fekete nehezék-gallér a vízvonalon habgyűrűvel, emelőfülek kötélhurokkal, a tetején rúd lobogóval és
           villogó lámpával, horgonykötél a víz alá. */
        public static THREE.Group makeBuoy(string color, double h)
        {
            var g = new THREE.Group(); double H = or_(h, 1.8); var m = std(new THREE.MatParams { color = color, roughness = .5 }); var dk = std(new THREE.MatParams { color = "#15181c", roughness = .7 }); var wt = std(new THREE.MatParams { color = "#f4f4f0", roughness = .5 }); var ch = std(new THREE.MatParams { color = "#d9dee3", roughness = .25, metalness = .8 });
            var prof = new List<double[]> { new[] { .0, -.35 }, new[] { .5, -.35 }, new[] { .74, -.22 }, new[] { .8, .05 }, new[] { .8, H * .45 }, new[] { .74, H * .72 }, new[] { .56, H * .9 }, new[] { .3, H * 1.0 }, new[] { .1, H * 1.05 }, new[] { 0, H * 1.06 } }.map((double[] ry) => new THREE.Vector2(ry[0], ry[1]));
            mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(26), 28), m, g);
            var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var I = new THREE.Matrix4();
            for (int k = 0; k < 8; k++) { double a = k / 8.0 * TAU; var sg = new THREE.BoxGeometry(.02, H * .95, .03); sg.translate(0, H * .42, .8); sg.rotateY(a); parts.push((sg, I)); }   /* varratok */
            { var col = new THREE.TorusGeometry(.8, .11, 10, 28); col.rotateX(JsMath.PI / 2); col.translate(0, -.02, 0); parts.push((col, I)); }
            mesh(mergeGeoms(parts), dk, g);
            { var b1 = new THREE.CylinderGeometry(.812, .812, .2, 28, 1, true); b1.translate(0, H * .5, 0); var b2 = new THREE.CylinderGeometry(.812, .812, .07, 28, 1, true); b2.translate(0, H * .5 - .22, 0); mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { (b1, I), (b2, I) }), wt, g); }
            {
                var cp = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); for (int k = 0; k < 4; k++) { double a = k / 4.0 * TAU + .4; var lg = new THREE.TorusGeometry(.09, .018, 6, 12); lg.translate(0, H * .78, .7); lg.rotateY(a); cp.push((lg, I)); }
                var pole = new THREE.CylinderGeometry(.022, .022, 1.5, 8); pole.translate(0, H * 1.06 + .75, 0); cp.push((pole, I)); mesh(mergeGeoms(cp), ch, g);
            }
            var fl = mesh(new THREE.PlaneGeometry(.62, .42, 4, 1), basic(new THREE.MatParams { color = color, side = THREE.DoubleSide }), g); fl.position.set(.33, H * 1.06 + 1.25, 0); fl.userData["noBake"] = true;
            var lamp = mesh(new THREE.SphereGeometry(.06, 10, 8), basic(new THREE.MatParams { color = "#fff3b0" }), g); lamp.position.y = H * 1.06 + 1.53; lamp.userData["noBake"] = true;
            var foam = mesh(new THREE.RingGeometry(.82, 1.25, 28), basic(new THREE.MatParams { color = "#ffffff", transparent = true, opacity = .35, depthWrite = false, side = THREE.DoubleSide }), g); foam.rotation.x = -JsMath.PI / 2; foam.position.y = .03; foam.userData["noBake"] = true;
            var rope = new THREE.CylinderGeometry(.02, .02, 2.2, 6); rope.translate(0, -1.4, 0); rope.rotateZ(.25); mesh(rope, wt, g);
            return g;
        }

        /* 2026-11-12 10:10 (tulajdonos: „a zsűrihajók és a nézelődő hajók ne legyenek ennyire rondák – legyenek ugyanolyan szép kidolgozottságúak, mint a vitorlásaink”):
           motoros jacht – a vitorlások ívelt, lakkozott hajóteste (vízvonal-csíkkal), fedélzet, áramvonalas felépítmény döntött szélvédővel és sötét ablaksávval, flybridge
           keménytetővel és radarívvel, körbefutó rozsdamentes korlát, orrkorlát, tíkfa fürdőplató létrával, ütközőpuffer-sor, antennák, helyzetfények, farzászló, emberek. */
        public static THREE.Group makeMotorYacht(JsObj o)
        {
            o = JsObject.assign(JsObj.of("hull", "#f4f4f0", "stripe", "#1f3a6a", "people", 3.0, "num", " "), o ?? new JsObj()); o["boot"] = Js.truthy(o["boot"]) ? o["boot"] : o["stripe"];
            var g = new THREE.Group(); double SX = 1.3, SY = 1.35, SZ = 1.3; var I = new THREE.Matrix4();
            var hb = new THREE.Group(); hb.scale.set(SX, SY, SZ); g.add(hb);
            var hm = new THREE.MeshPhysicalMaterial(new THREE.MatParams { map = hullTex(o), roughness = .3, metalness = 0, clearcoat = 1, clearcoatRoughness = .08, side = THREE.DoubleSide }); W.disposables.push<object>(hm); hm.map.colorSpace = THREE.SRGBColorSpace;
            mesh(buildHull(o), hm, hb); mesh(buildDeck(0, false), std(new THREE.MatParams { color = "#e3e5e2", map = nonslipTex(), roughness = .9 }), hb);
            Func<double, double> dy = (u) => hullShape(u).sheer * SY + .08, zz = (u) => hullShape(u).z * SZ, hx = (u) => hullShape(u).hb * SX;
            string oHull = o.str("hull"), oStripe = o.str("stripe");
            var white = std(new THREE.MatParams { color = oHull, roughness = .35 }); var glass = std(new THREE.MatParams { color = "#101a24", roughness = .06, metalness = .7 }); var chrome = std(new THREE.MatParams { color = "#e6eaee", roughness = .15, metalness = 1 }); var teak = std(new THREE.MatParams { map = teakTex(), roughness = .7 }); var acc = std(new THREE.MatParams { color = oStripe, roughness = .45 });
            THREE.BufferGeometry ext(List<double[]> pts, double w, THREE.Material mat, double x0 = 0)
            {
                var sp = new THREE.Shape(); pts.forEach((double[] zy, int i) => { if (i != 0) sp.lineTo(zy[0], zy[1]); else sp.moveTo(zy[0], zy[1]); }); sp.closePath();
                var eg = new THREE.ExtrudeGeometry(sp, new THREE.ExtrudeOptions { depth = w, bevelEnabled = true, bevelThickness = .05, bevelSize = .05, bevelSegments = 2 }); eg.translate(0, 0, -w / 2 + or_(x0, 0)); eg.rotateY(-JsMath.PI / 2); W.disposables.push<object>(eg); return eg;
            }
            Func<double[][], List<double[]>> nz = (a) => new List<double[]>(a).map((double[] zy) => new[] { -zy[0], zy[1] });
            double d0 = dy(.45), wC = hx(.45) * 2 - 1.0;
            /* felépítmény: szalon döntött szélvédővel; ablaksáv; flybridge-perem; keménytető oszlopokon; radarív */
            var cab = mesh(ext(nz(new[] { new[] { 2.9, 0 }, new[] { 2.9, 1.0 }, new[] { 1.9, 1.32 }, new[] { -1.2, 1.32 }, new[] { -2.6, .55 }, new[] { -3.0, 0 } }), wC, white), white, g); cab.position.y = d0;
            var gl = mesh(ext(nz(new[] { new[] { 2.75, .5 }, new[] { 2.75, .95 }, new[] { 1.85, 1.2 }, new[] { -1.25, 1.2 }, new[] { -2.2, .68 }, new[] { -2.3, .5 } }), wC + .08, glass), glass, g); gl.position.y = d0;
            var ws = mesh(ext(nz(new[] { new[] { -1.32, 1.3 }, new[] { -2.55, .62 }, new[] { -2.5, .58 }, new[] { -1.28, 1.24 } }), wC - .25, glass), glass, g); ws.position.y = d0 + .04;
            var fb = mesh(ext(nz(new[] { new[] { 2.6, 1.42 }, new[] { 2.6, 1.8 }, new[] { 2.45, 1.8 }, new[] { 2.45, 1.5 }, new[] { -.6, 1.5 }, new[] { -.9, 1.85 }, new[] { -1.05, 1.85 }, new[] { -.8, 1.42 } }), wC - .1, white), white, g); fb.position.y = d0;
            var top = mesh(ext(nz(new[] { new[] { 2.3, 2.75 }, new[] { 2.3, 2.83 }, new[] { -.9, 2.83 }, new[] { -1.2, 2.75 } }), wC, acc), acc, g); top.position.y = d0;
            var mt = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
            new List<double[]> { new[] { -1.0, 2.1 }, new[] { 1.0, 2.1 }, new[] { -1.0, -.4 }, new[] { 1.0, -.4 } }.forEach((double[] sz) => { double sd = sz[0], z = sz[1]; mt.push(rodGeom(new THREE.Vector3(sd * (wC / 2 - .12), d0 + 1.5, -z), new THREE.Vector3(sd * (wC / 2 - .16), d0 + 2.76, -z + .1), .035, 8)); });
            {
                var arch = new THREE.TorusGeometry(wC / 2 - .1, .06, 8, 20, JsMath.PI); arch.translate(0, d0 + 2.8, 2.0); mt.push((arch, I)); var rad = new THREE.CylinderGeometry(.32, .32, .12, 16); rad.translate(0, d0 + 3.55, 2.0); mt.push((rad, I));
                mt.push(rodGeom(new THREE.Vector3(.5, d0 + 2.83, 1.6), new THREE.Vector3(.5, d0 + 4.6, 1.75), .012, 5)); mt.push(rodGeom(new THREE.Vector3(-.5, d0 + 2.83, 1.6), new THREE.Vector3(-.5, d0 + 4.1, 1.75), .012, 5));
            }
            /* korlát körben + orrkorlát */
            new List<double> { -1, 1 }.forEach((double sd) =>
            {
                THREE.Vector3[] prev = null;
                for (int k = 0; k <= 14; k++)
                {
                    double u = .06 + k / 14.0 * .92; var p = new THREE.Vector3(sd * (hx(u) - .09), dy(u), zz(u)); var t = p.clone(); t.y += .68; mt.push(rodGeom(p, t, .016, 6));
                    if (prev != null) { mt.push(rodGeom(prev[1], t, .016, 6)); mt.push(rodGeom(prev[0].clone().setY(prev[0].y + .36), p.clone().setY(p.y + .36), .008, 5)); }
                    prev = new[] { p, t };
                }
            });
            { double s9 = .985; mt.push(rodGeom(new THREE.Vector3(-(hx(s9) - .09), dy(s9) + .68, zz(s9)), new THREE.Vector3(hx(s9) - .09, dy(s9) + .68, zz(s9)), .016, 6)); }
            mesh(mergeGeoms(mt), chrome, g);
            /* fürdőplató, létra, kormányállás, ülések, napozópárna, ütközők */
            var wd = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var wh = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var st = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
            {
                double pz = zz(0) - .55; var p = new THREE.BoxGeometry(hx(.02) * 2 - .2, .07, 1.1); p.translate(0, .32, pz); wd.push((p, I));
                var aft = new THREE.BoxGeometry(wC, .05, 1.6); aft.translate(0, dy(.12) + .01, zz(.12)); wd.push((aft, I));
                new List<double> { -1, 1 }.forEach((double sd) => st.push(rodGeom(new THREE.Vector3(sd * .25, .34, pz - .5), new THREE.Vector3(sd * .25, -.55, pz - .62), .018, 6))); for (int k = 0; k < 3; k++) st.push(rodGeom(new THREE.Vector3(-.25, .1 - k * .24, pz - .53 - k * .03), new THREE.Vector3(.25, .1 - k * .24, pz - .53 - k * .03), .016, 6));
                var helm = new THREE.BoxGeometry(.9, .5, .4); helm.translate(0, d0 + 1.72, -.45); wh.push((helm, I)); var seat = new THREE.BoxGeometry(1.5, .45, .5); seat.translate(0, d0 + 1.7, .9); wh.push((seat, I)); var pad = new THREE.BoxGeometry(wC - .5, .09, 1.8); pad.translate(0, dy(.8) + .04, zz(.8)); wh.push((pad, I));
                var bs = new THREE.BoxGeometry(wC - .2, .42, .5); bs.translate(0, dy(.1) + .22, zz(.04) + .1); wh.push((bs, I));
                var whl = new THREE.TorusGeometry(.2, .025, 6, 16); whl.rotateX(-.5); whl.translate(0, d0 + 2.02, -.2); st.push((whl, I));
                new List<double> { -1, 1 }.forEach((double sd) => new List<double> { .25, .45, .65 }.forEach((double u) => { var fd = new THREE.CapsuleGeometry(.11, .42, 3, 8); fd.translate(sd * (hx(u) + .1), dy(u) - .5, zz(u)); wh.push((fd, I)); st.push(rodGeom(new THREE.Vector3(sd * (hx(u) + .1), dy(u) - .2, zz(u)), new THREE.Vector3(sd * (hx(u) - .09), dy(u) + .3, zz(u)), .008, 4)); }));
            }
            mesh(mergeGeoms(wd), teak, g); mesh(mergeGeoms(wh), white, g); mesh(mergeGeoms(st), chrome, g);
            /* helyzetfények és farzászló */
            new List<(double, string)> { (-1, "#ff2a2a"), (1, "#22e055") }.forEach(((double, string) sc) => { double sd = sc.Item1; string c = sc.Item2; var l = mesh(new THREE.BoxGeometry(.08, .07, .12), basic(new THREE.MatParams { color = c }), g); l.position.set(sd * (wC / 2 + .02), d0 + 1.1, -1.6); l.userData["noBake"] = true; });
            {
                var ft = canvasTex(96, 64, (Canvas2D gg, int ww, int hh2) => { gg.fillStyle = "#ce2939"; gg.fillRect(0, 0, 96, 22); gg.fillStyle = "#ffffff"; gg.fillRect(0, 21, 96, 22); gg.fillStyle = "#477050"; gg.fillRect(0, 42, 96, 22); }, null);
                mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { rodGeom(new THREE.Vector3(.6, dy(.03), zz(.02)), new THREE.Vector3(.6, dy(.03) + 1.3, zz(.02) - .35), .014, 5) }), chrome, g);
                var fl = mesh(new THREE.PlaneGeometry(.7, .46, 5, 1), basic(new THREE.MatParams { map = ft, side = THREE.DoubleSide }), g); fl.position.set(.6, dy(.03) + 1.08, zz(.02) - .68); fl.rotation.y = JsMath.PI / 2; fl.userData["noBake"] = true; g.userData["flag"] = fl;
            }
            /* emberek: a flybridge-en a kormányos, a hátsó fedélzeten nézők (álló/ülő), karral, hajjal, sapkával */
            string[] SK = { "#e0b08f", "#c98f6b", "#ecc3a3", "#d6a37e" }, TS = { "#e5262f", "#1f5fa8", "#ffd166", "#f4f4f0", "#2fa85a", "#ff7a1a" }, HR = { "#3a2414", "#15110e", "#c9a55a", "#6b4a2a", "#8a8a8a" };
            var byM = new Dictionary<string, List<(THREE.BufferGeometry, THREE.Matrix4)>>();
            void put(THREE.BufferGeometry geo, string col) { if (!byM.ContainsKey(col)) byM[col] = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); byM[col].push((geo, I)); }
            int seed = (int)o.num("seed", 0);
            void person(double x, double y, double z, double ry, bool sit, int k)
            {
                Func<THREE.BufferGeometry, THREE.BufferGeometry> R = (geo) => { geo.rotateY(ry); geo.translate(x, y, z); return geo; };
                string sk = SK[k % 4], ts = TS[(k + seed) % 6], hr = HR[(k * 2 + seed) % 5]; double hh = sit ? .55 : .95;
                if (sit) { new List<double> { -1, 1 }.forEach((double sd) => { var th = new THREE.CapsuleGeometry(.075, .3, 3, 6); th.rotateX(JsMath.PI / 2); th.translate(sd * .09, .5, .2); put(R(th), "#27303c"); var sn = new THREE.CapsuleGeometry(.06, .3, 3, 6); sn.translate(sd * .09, .26, .4); put(R(sn), "#27303c"); }); }
                else new List<double> { -1, 1 }.forEach((double sd) => { var lg = new THREE.CapsuleGeometry(.075, .68, 3, 6); lg.translate(sd * .09, .45, 0); put(R(lg), "#27303c"); });
                var to = new THREE.CapsuleGeometry(.16, .34, 4, 10); to.scale(1, 1, .75); to.translate(0, hh + .2, 0); put(R(to), ts);
                new List<double> { -1, 1 }.forEach((double sd) => { bool up = k % 2 != 0 && sd > 0; var ar = new THREE.CapsuleGeometry(.05, .42, 3, 6); ar.rotateZ(sd * (up ? 2.6 : .18)); ar.translate(sd * (up ? .3 : .22), hh + (up ? .55 : .18), 0); put(R(ar), ts); });
                var nk = new THREE.CylinderGeometry(.05, .055, .08, 8); nk.translate(0, hh + .5, 0); put(R(nk), sk); var hd = new THREE.SphereGeometry(.115, 14, 10); hd.scale(.92, 1.08, 1); hd.translate(0, hh + .64, 0); put(R(hd), sk);
                var hair = new THREE.SphereGeometry(.122, 14, 8, 0, TAU, 0, JsMath.PI * .55); hair.rotateX(-.3); hair.translate(0, hh + .655, -.012); put(R(hair), k % 3 == 0 ? "#ffffff" : hr);
                var sg = new THREE.BoxGeometry(.16, .035, .02); sg.translate(0, hh + .66, .105); put(R(sg), "#0d0f12");
            }
            /* 2026-11-14 18:02 (tulajdonos: „a középen álló ember fején keresztülmegy a bimini – tedd a hajó elejébe”): a magányos álló ember a flybridge-ről az orrfedélzetre került */
            person(-.48, dy(.78) + .02, zz(.78), .25, false, 0);
            double aftY = dy(.12) + .03; double people = o.num("people"); for (int k = 1; k <= people; k++) person(-.75 + ((k * 7) % 5) * .38, aftY, zz(.14) + ((k * 3) % 4) * .28 - .3, (k % 2 != 0 ? 1 : -1) * JsMath.PI / 2 + (k * .7 % 1 - .5), k % 3 == 2, k);
            byM.keys().forEach((string c) => mesh(mergeGeoms(byM[c]), std(new THREE.MatParams { color = c, roughness = .8 }), g));
            return g;
        }

        public static THREE.Group makeCommittee()
        {
            var g = makeMotorYacht(JsObj.of("hull", "#f5f5f2", "stripe", "#123b74", "people", 3.0, "seed", 3.0));   /* 2026-11-12 10:10: a rendezőhajó is szép motoros jacht (előtte dobozokból állt) */
            /* 2026-11-14 (tulajdonos: „a zsűrihajó bele van nőve az egyik figura fejébe – tedd át a hajó orrába”): a jelzőárboc a zászlókkal az orrfedélzeten áll, távol az emberektől */
            double zb = hullShape(.86).z * 1.3, yb = hullShape(.86).sheer * 1.35 + .08, dY = yb + 2.25 - 4.6;
            var mastG = mesh(new THREE.CylinderGeometry(.05, .05, 4.5, 8), std(new THREE.MatParams { color = "#ddd", metalness = .7, roughness = .3 }), g); mastG.position.set(0, 4.6 + dY, zb);
            mesh(new THREE.CylinderGeometry(.18, .22, .12, 12), std(new THREE.MatParams { color = "#c9ced3", metalness = .6, roughness = .35 }), g).position.set(0, yb + .06, zb);
            /* jelzőzászlók (P, osztályjel, narancs rajtvonal-zászló) */
            var flags = new List<THREE.Object3D>();
            new List<string> { "#ffffff", "#e5262f", "#ff7a00" }.forEach((string c, int i) =>
            {
                var ft = canvasTex(128, 96, (Canvas2D gg, int ww, int hh2) => { gg.fillStyle = i == 0 ? "#1f4fbf" : c; gg.fillRect(0, 0, 128, 96); if (i == 0) { gg.fillStyle = "#fff"; gg.fillRect(36, 26, 56, 44); } if (i == 1) { gg.fillStyle = "#fff"; gg.font = "900 48px system-ui"; gg.textAlign = "center"; gg.fillText("R27", 64, 66); } }, null);
                var f = mesh(new THREE.PlaneGeometry(.9, .62, 6, 1), basic(new THREE.MatParams { map = ft, side = THREE.DoubleSide }), g);
                f.position.set(.45, 6.5 - i * .85 + dY, zb); f.visible = i != 0; flags.push(f);
            });
            /* X lobogó (egyéni visszahívás – korai rajt): fehér alapon kék kereszt; alapból lent */
            {
                var xt = canvasTex(128, 96, (Canvas2D gg, int ww, int hh2) => { gg.fillStyle = "#ffffff"; gg.fillRect(0, 0, 128, 96); gg.fillStyle = "#1f4fbf"; gg.fillRect(52, 0, 24, 96); gg.fillRect(0, 36, 128, 24); }, null);
                var f = mesh(new THREE.PlaneGeometry(.9, .62, 6, 1), basic(new THREE.MatParams { map = xt, side = THREE.DoubleSide }), g); f.position.set(.45, 7.35 + dY, zb); f.visible = false; flags.push(f);
            }
            g.userData["flags"] = flags;
            return g;
        }

        /// makeWake pontja ({ x, z, hd, age, v }).
        public sealed class WakePt : JsObj { public double x, z, hd, age, v; }

        /// makeWake eredménye ({ mesh, push(x, z, hd, v, dt, wy) }).
        public sealed class Wake : JsObj
        {
            public THREE.Mesh mesh;
            internal Action<double, double, double, double, double, double> _push;
            /// push – wy elhagyható (JS: undefined → .03).
            public void push(double x, double z, double hd, double v, double dt, double wy = 0) { _push(x, z, hd, v, dt, wy); }
        }
    }
}
