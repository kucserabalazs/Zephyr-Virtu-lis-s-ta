// FILE: Assets/BR2/Game/G_05h_verseny_ejszaka.cs
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/H. ÉJSZAKAI VERSENY (2026. nov. 14. 15:12, a tulajdonos kérése: „korszakalkotó, nagyon részletes, romantikus hatású”)
           KIVILÁGÍTÁS – a Hajózási Szabályzat (57/2011. NFM rendelet, 3.13 cikk 5.) és a COLREG 21., 25. szabálya szerint:
             • VITORLÁS KISHAJÓ (Zephyr, 15 m): oldalfények (jobb oldalon ZÖLD, bal oldalon VÖRÖS, egyenként 112,5°: egyenesen előrétől 22,5°-kal a harántvonal mögéig)
               az orron, egy közös lámpatestben; FARFÉNY fehér, 135° (hátrafelé 67,5°–67,5°). A vitorlás hajó ezen felül viselhet az árboccsúcson két, körben látható
               fényt egymás fölött: felül vörös, alul zöld (COLREG 25(c)) – ezt is mutatjuk (messziről is látszik).
             • 7 M-NÉL RÖVIDEBB VITORLÁS KISHAJÓ (Finn, 420, tutaj, flamingó): egy minden oldalról látható fehér fény, és más hajó közeledtekor egy MÁSODIK fehér fény
               (itt: a legénység zseblámpája villan fel és a közeledő hajó felé világít).
             • VESZTEGLŐ (horgonyzó) nézőhajók és a rendezőhajó: minden oldalról látható fehér fény (horgonyfény) + a kabinok meleg fénye; a rendezőhajó fedélzete megvilágítva.
             • A fények csak a saját látószögükben látszanak: elölről mindkét oldalfény, oldalról az egyik, hátulról csak a fehér farfény – mint a valóságban.
           PÁLYA: a fordulóbóják sárgán villognak (Fl Y 4 s), a rajt-/célkapu bójái fehéren (Fl W 2,5 s), a fényoszlopok megmaradnak.
           BALATONI VIHARJELZÉS: sárga villogó fény a parton és a tóközepi jelzőállomáson; ELSŐFOK percenként 45, MÁSODFOK percenként 90 felvillanás – a szélhez igazítva
             (a várható legerősebb lökés: 40–60 km/h → elsőfok, 60 km/h fölött → másodfok; ilyenkor a távolban villámlik is). Forrás: HungaroMet / katasztrófavédelem.
           ÉG: holdfény (telihold a part fölött, ezüst holdút a vízen), csillagos ég Tejúttal, ritkán hullócsillag; a parton települések, sétány, kikötők, díszkivilágítás,
             tükörcsíkok a vízen; tücsökciripelés a part felől. */
        public static NgtState NGT = new NgtState { on = false };

        static void Load_05h()
        {
            W._ngt = NGT;   /* (tesztekhez) */
        }

        public static string vrNightPref() { try { return or_(localStorage.getItem("zephyr-napszak"), "valt"); } catch (Exception) { return "valt"; } }

        public static bool vrIsNight(double lvl)
        {
            if (lvl == 201 || lvl == 202) return new RegExp("dusk|night").test(KEK_ST[KEK.on ? KEK.si : 0].tod);
            if (vrIsNew(lvl)) return Js.truthy(VR_NEW[(int)lvl].night);   /* 2026-11-15: az új pályák napszaka rögzített */ // (typeof vrIsNew === "function" C#-ban mindig igaz)
            if (VRR.nightForce != null) return Js.truthy(VRR.nightForce);
            if (Js.truthy(VRR.todMix)) return ((uint)(ulong)((long)or_(lvl, 0) * 2654435761L)) % 3 == 1;   /* 22:48: vegyes napszak – futamonként változik */
            if (VRR.net != null && VRR.net.night != null) return Js.truthy(VRR.net.night);
            var p = vrNightPref(); return p == "ej" ? true : p == "nap" ? false : lvl != 0 && !isNaN(lvl) && lvl % 3 == 0;
        }

        /* ragyogó pont-textúra */
        public static THREE.Texture glowTex()
        {
            if (NGT.gtex != null && NGT.gtex.image != null) return NGT.gtex;
            NGT.gtex = canvasTex(128, 128, (g, _w, _h) => { var r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.12, "rgba(255,255,255,.95)"); r.addColorStop(.3, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
            return NGT.gtex;
        }

        public static THREE.Sprite glowSprite(object col, double sz)
        {
            var m = new THREE.SpriteMaterial(new THREE.MatParams { map = glowTex(), color = new THREE.Color().set(col), transparent = true, depthWrite = false, blending = THREE.AdditiveBlending, fog = false });
            W.disposables.push(m);
            var s = new THREE.Sprite(m); s.scale.setScalar(or_(sz, .5)); s.renderOrder = 8; s.userData["night"] = 1.0; return s;
        }

        /* ---------------------------------------------------------------- felépítés (a buildVRace végén) */
        public static void vrNightBuild()
        {
            var S = VRR; NGT.ResetExceptGtex(); NGT.on = false;
            var far = S.far; var G = new THREE.Group(); G.visible = false; G.userData["night"] = 1.0; far.add(G); NGT.G = G; { var GE = new THREE.Group(); GE.visible = false; GE.userData["night"] = 1.0; S.env.add(GE); NGT.GE = GE; }   /* 2026-11-14: a parti fények a valódi tájhoz (env) kötve */
            /* ÉJSZAKAI ÉG: mélykék → a horizonton halvány meleg fényszennyezés a part felől; Tejút-sáv */
            var skyM = new THREE.ShaderMaterial(new THREE.MatParams
            {
                side = THREE.BackSide, depthWrite = false, fog = false,
                uniforms = new THREE.Uniforms { ["uMoon"] = new THREE.Uniform(new THREE.Vector3(0, .25, -1).normalize()), ["uAx"] = new THREE.Uniform(0), ["uTw"] = new THREE.Uniform(0), ["uTwA"] = new THREE.Uniform(4.45) },
                vertexShader = "varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",
                fragmentShader = @"uniform vec3 uMoon; uniform float uAx, uTw, uTwA; varying vec3 vD;
        float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
        void main(){ vec3 d = normalize(vD); float el = d.y;
          vec3 zen = vec3(.008, .016, .045), hor = vec3(.035, .055, .11), col = mix(hor, zen, pow(clamp(el, 0., 1.), .45));
          float az = atan(d.x, -d.z), toShore = .5 + .5 * cos(az - uAx); col += vec3(.16, .09, .035) * exp(-max(el, 0.) * 22.) * (.35 + .65 * toShore);   /* a parti települések fénye a horizonton */
          float m = max(dot(d, uMoon), 0.); col += vec3(.55, .62, .78) * (pow(m, 60.) * .35 + pow(m, 8.) * .07);   /* a hold udvara */
          vec3 gal = normalize(vec3(.42, .55, -.72)); float band = exp(-pow(dot(d, gal) * 5.2, 2.)); float cl = n3(d * 7.) * .6 + n3(d * 19.) * .4;
          col += vec3(.20, .21, .27) * band * smoothstep(.25, .9, cl) * smoothstep(0., .25, el) * .32;   /* Tejút (halványabb, holdfényes éjszakán) */
          /* 2026-11-15: alkonyat (Kékszalag, 05zc): a nap épp lement – nyugaton narancs-rózsaszín derengés, fölötte mélykék */
          if (uTw > 0.) { float sw = .5 + .5 * cos(az - uTwA); vec3 tw = mix(vec3(.62, .30, .18) * (.35 + .65 * sw * sw), vec3(.10, .16, .36), smoothstep(0., .5, el)); tw = mix(tw, vec3(.03, .06, .17), smoothstep(.35, 1., el)); col = mix(col, tw, uTw * (1. - .35 * smoothstep(.6, 1., el))); }
          if (el < 0.) col = mix(hor * .8, vec3(.01, .02, .035), clamp(-el * 5., 0., 1.));
          gl_FragColor = vec4(col, 1.);
          #include <colorspace_fragment>
        }",
                unityShader = "BR2/05h/NightSky"
            });
            W.disposables.push(skyM); NGT.sky = mesh(new THREE.SphereGeometry(8800, 48, 24), skyM, G); NGT.sky.renderOrder = -19; NGT.sky.frustumCulled = false;
            /* CSILLAGOK: 3600 pont, valósághű fényesség-eloszlással, színnel (kékes–fehér–sárgás–vöröses), pislogással; a Tejút mentén sűrűbb */
            {
                const int N = 4400; var pos = new float[N * 3]; var col = new float[N * 3]; var sz = new float[N]; var ph = new float[N]; var gal = new THREE.Vector3(.42, .55, -.72).normalize(); var v = new THREE.Vector3();
                for (int i = 0; i < N; i++)
                {
                    do { v.set(JsMath.random() * 2 - 1, JsMath.random(), JsMath.random() * 2 - 1); if (i % 3 == 0) v.addScaledVector(gal, -v.dot(gal) * .85); } while (v.lengthSq() > 1 || v.lengthSq() < .04 || v.normalize().y < .03);
                    pos.set(new double[] { v.x * 8400, v.y * 8400, v.z * 8400 }, i * 3); /* 2026-11-14 18:02 (tulajdonos: „sok apró csillag, nem ennyi nagy”): a látható csillagok valódi fényesség-eloszlása – a szabad szemmel látható ~4500 csillag
                       túlnyomó része halvány 5–6,5 magnitúdós pont, fényes (≤1,5 mag) csak egy-két tucat; N(<m) ∝ 10^(0,45·m) */
                    double m = JsMath.max(-1, 6.5 + JsMath.log10(JsMath.max(1e-6, JsMath.random())) / .45), flux = JsMath.pow(10, -.4 * (m - 6.5)), t = JsMath.random();
                    double[] c = t < .15 ? new double[] { .78, .87, 1 } : t < .8 ? new double[] { 1, 1, 1 } : t < .95 ? new double[] { 1, .93, .78 } : new double[] { 1, .8, .66 };
                    double I = JsMath.min(1.6, .085 * JsMath.pow(flux, .55)); col.set(c.map((q) => q * I), i * 3); sz[i] = (float)(m > 4.5 ? 1.0 : m > 3 ? 1.3 : m > 1.5 ? 1.8 : 2.5); ph[i] = (float)(JsMath.random() * 60);
                }
                var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("sz", new THREE.BufferAttribute(sz, 1)); g.setAttribute("ph", new THREE.BufferAttribute(ph, 1)); W.disposables.push(g);
                var mat = new THREE.ShaderMaterial(new THREE.MatParams
                {
                    transparent = true, depthWrite = false, blending = THREE.AdditiveBlending,
                    uniforms = new THREE.Uniforms { ["uT"] = new THREE.Uniform(0), ["uPx"] = new THREE.Uniform(1) },
                    vertexShader = "attribute vec3 color; attribute float sz, ph; uniform float uT, uPx; varying vec3 vC; varying float vA; void main(){ vC = color; float tw = .86 + .14 * sin(uT * (2. + mod(ph, 3.)) + ph) * sin(uT * 1.3 + ph * 1.7); vec3 dn = normalize(position); vA = tw * smoothstep(.0, .12, dn.y); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * .9999; gl_PointSize = max(1., sz * uPx); }",
                    fragmentShader = "varying vec3 vC; varying float vA; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q); float a = smoothstep(.5, .15, r); gl_FragColor = vec4(vC * a * vA * 1.6, 1.); }",
                    unityShader = "BR2/05h/NightStars"
                });
                W.disposables.push(mat); var pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = -18; G.add(pts); NGT.stars = mat;
            }
            /* A HOLD: telihold (mare-foltokkal, kráterekkel), ragyogó udvar; a part fölött alacsonyan – ezüst holdút a vízen */
            {
                var mt = canvasTex(512, 512, (g, _w, _h) =>
                {
                    double c = 256, r = 250; g.clearRect(0, 0, 512, 512); var @base = g.createRadialGradient(c - 40, c - 40, 20, c, c, r); @base.addColorStop(0, "#fffdf2"); @base.addColorStop(.8, "#ece6d2"); @base.addColorStop(1, "#cfc8b0"); g.fillStyle = @base; g.beginPath(); g.arc(c, c, r, 0, TAU); g.fill();
                    g.save(); g.beginPath(); g.arc(c, c, r, 0, TAU); g.clip();
                    foreach (var e in new double[][] { new double[] { -70, -60, 90 }, new double[] { 40, -90, 70 }, new double[] { 70, 20, 85 }, new double[] { -30, 60, 60 }, new double[] { -110, 30, 50 }, new double[] { 10, 120, 40 } })
                    { double x = e[0], y = e[1], rr2 = e[2]; var gg = g.createRadialGradient(c + x, c + y, 4, c + x, c + y, rr2); gg.addColorStop(0, "rgba(120,118,110,.55)"); gg.addColorStop(1, "rgba(120,118,110,0)"); g.fillStyle = gg; g.beginPath(); g.arc(c + x, c + y, rr2, 0, TAU); g.fill(); }
                    for (int k = 0; k < 70; k++) { double a = JsMath.random() * TAU, rd = JsMath.random() * r * .95, x = c + JsMath.cos(a) * rd, y = c + JsMath.sin(a) * rd, s2 = 3 + JsMath.random() * 14; g.strokeStyle = "rgba(90,88,80,.35)"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, s2, 0, TAU); g.stroke(); g.fillStyle = "rgba(255,255,250,.25)"; g.beginPath(); g.arc(x - s2 * .25, y - s2 * .25, s2 * .6, 0, TAU); g.fill(); }
                    g.restore();
                });
                var mm = new THREE.MeshBasicMaterial(new THREE.MatParams { map = mt, transparent = true, depthWrite = false, fog = false }); W.disposables.push(mm); var moon = mesh(new THREE.PlaneGeometry(1, 1), mm, G); moon.renderOrder = -17; NGT.moon = moon;
                var halo = glowSprite("#9fb6e6", 1); halo.material.opacity = .55; G.add(halo); halo.renderOrder = -17; NGT.halo = halo;
            }
            /* HULLÓCSILLAGOK: elnyúló, halványuló csóva */
            {
                var tt = canvasTex(256, 16, (g, _w, _h) => { var gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.85, "rgba(220,235,255,.65)"); gr.addColorStop(1, "rgba(255,255,255,1)"); g.fillStyle = gr; g.fillRect(0, 7, 256, 3); g.fillStyle = "rgba(200,220,255,.25)"; g.fillRect(0, 5, 256, 7); });
                NGT.met = JsArray.range(2).map((_) => { var m = new THREE.MeshBasicMaterial(new THREE.MatParams { map = tt, transparent = true, depthWrite = false, blending = THREE.AdditiveBlending, fog = false, side = THREE.DoubleSide }); W.disposables.push(m); var q = mesh(new THREE.PlaneGeometry(1, 1), m, G); q.visible = false; q.renderOrder = -16; return new NgtMet { q = q, t = 0, life = 0 }; });
                NGT.metNext = 4 + JsMath.random() * 8;
            }
            /* PARTI FÉNYEK (a helyszín építésekor gyűjtve – 05d) és a tükörcsíkok */
            vrNightShore();
            /* TÓKÖZÉPI VIHARJELZŐ ÁLLOMÁS: sárga úszó oszloppal, tetején a villogó lámpa */
            {
                var st = new THREE.Group(); S.env.add(st); NGT.station = st; var y = std(new THREE.MatParams { color = "#f2c21a", roughness = .5 }); var dk = std(new THREE.MatParams { color = "#2a2e33", roughness = .6 });
                mesh(new THREE.CylinderGeometry(1.4, 1.6, 1.2, 16).translate(0, .2, 0), y, st); mesh(new THREE.CylinderGeometry(.12, .14, 7, 8).translate(0, 4.2, 0), dk, st); mesh(new THREE.CylinderGeometry(.6, .6, .1, 12).translate(0, 7.7, 0), dk, st);
                var lamp = mesh(new THREE.CylinderGeometry(.35, .35, .7, 12).translate(0, 8.1, 0), new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#5a4a10" }), st); W.disposables.push(lamp.material); lamp.userData["night"] = 1.0; NGT.stLamp = lamp;
                var gs = glowSprite("#ffc41a", 6); gs.position.y = 8.1; st.add(gs); NGT.stGlow = gs; st.visible = false;
            }
            /* HAJÓK FÉNYEI */
            NGT.nav = new List<NgtNav>();
            Func<THREE.Object3D, THREE.Box3> hb = (o) => { var bb = new THREE.Box3(); o.updateMatrixWorld(true); var inv = new THREE.Matrix4().copy(o.matrixWorld).invert(); o.traverse((q) => { if (q.isMesh && q.geometry != null && !q.userData.truthy("night")) { q.geometry.computeBoundingBox(); var b = q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld).applyMatrix4(inv); bb.union(b); } }); return bb; };
            void addNav(THREE.Object3D g, string kind, object owner, Func<bool> ownerOut)
            {
                var body = g.userData.Get<THREE.Object3D>("body") ?? g; var L = new List<NgtL>(); var bb = hb(body); double sc = 1;
                THREE.Sprite put(string col, double x, double y, double z, object sec, double size) { var s = glowSprite(col, or_(size, .5)); s.position.set(x, y, z); body.add(s); s.visible = false; L.push(new NgtL { s = s, sec = sec, @base = or_(size, .5), col = col }); return s; }
                /* 19:26 (tulajdonos: „a versenytársak far- és orrfényei a KRESZ alapvető részei – mindig lássuk megfelelően”): minden versenytárson
                   oldalfények (jobb: zöld, bal: piros, 112,5°-os szektor) és fehér farfény (hátra 135°), a peremen kívülre helyezve, hogy a saját vitorlája ne takarja;
                   messziről is jól látható, éles pont. (A saját hajón nincs látható égő – ott csak a fényük világít.) */
                if (kind == "big")
                {
                    var hs = Js.truthy(HULL) ? hullShape(.9) : null; double zb = hs != null ? hs.z : bb.max.z - .25, yd = hs != null ? hs.sheer + .12 : 1.6, xs = hs != null ? hs.hb + .06 : .5, zs = bb.min.z + .05, ys = Js.truthy(HULL) ? hullShape(.03).sheer + .35 : 1;
                    put("#2aff5a", -xs, yd, zb, new double[] { 0, 112.5 }, .8); put("#ff2a1a", xs, yd, zb, new double[] { -112.5, 0 }, .8); put("#fff6e0", 0, ys, zs, "stern", .75);
                    /* vitorlával haladó hajó: oldalfények + farfény; ÁRBOCFÉNY (fehér topfény) NINCS – az csak gépi hajtásnál kötelező (Hajózási Szabályzat 3.12; COLREG 25) */
                }
                else if (kind == "small")
                {
                    double dy = g.userData.truthy("deckY") ? g.userData.num("deckY") : .4, hw = JsMath.max(.15, JsMath.min(bb.max.x, -bb.min.x) * .55);
                    put("#2aff5a", -hw, dy + .12, bb.max.z - .35, new double[] { 0, 112.5 }, .85); put("#ff2a1a", hw, dy + .12, bb.max.z - .35, new double[] { -112.5, 0 }, .85); put("#fff6e0", 0, dy + .15, bb.min.z + .02, "stern", .8);
                    var t = put("#fffbe8", .3, (g.userData.truthy("deckY") ? g.userData.num("deckY") : .4) + .9, bb.min.z + 1.2, "torch", .7); t.userData["torch"] = 1.0;
                }
                else if (kind == "anchor")
                {
                    put("#fff6e0", 0, bb.max.y + .2, bb.min.z + (bb.max.z - bb.min.z) * .55, "all", .6);
                    var wm = new THREE.MeshBasicMaterial(new THREE.MatParams { color = "#ffbf6a", transparent = true, opacity = .85, side = THREE.DoubleSide }); W.disposables.push(wm);
                    foreach (var sd in new double[] { -1, 1 }) { var w = mesh(new THREE.PlaneGeometry(2.6, .32), wm, body); w.position.set(sd * (bb.max.x - .05), bb.min.y + (bb.max.y - bb.min.y) * .55, (bb.max.z + bb.min.z) * .5); w.rotation.y = JsMath.PI / 2; w.userData["night"] = 1.0; w.visible = false; L.push(new NgtL { s = w, sec = "win" }); }
                }
                else if (kind == "mark") put("#ffcc22", 0, bb.max.y + .35, 0, "fly", 1.1);
                else if (kind == "gate") put("#ffffff", 0, bb.max.y + .35, 0, "flw", 1.1);
                NGT.nav.push(new NgtNav { g = g, body = body, L = L, kind = kind, owner = owner, ownerOut = ownerOut });
            }
            S.riv.forEach((r) => addNav(r.g, S.cls.id == "zephyr" ? "big" : "small", r, () => Js.truthy(r["out"])));
            if (S.spect != null) foreach (var q in S.spect) addNav(q.g, "anchor", q, null); if (S.cb != null) addNav(S.cb, "anchor", S.cb, null);
            NGT.marksDone = false;
            /* a Zephyr kokpitjában vörös éjszakai fedélzeti világítás (nem vakítja el a kormányost) */
            /* a saját hajón éjjel CSAK az oldalfények (orrban: jobbra zöld, balra vörös) vetnek halvány színes fényt a fock alsó sarkára, az orrfedélzetre és a vízre */
            {
                THREE.Object3D own = S.pb != null ? S.pb : S.boat; var b0 = own.userData.Get<THREE.Object3D>("body") ?? own; var bb = hb(b0); double zb = bb.max.z - .25;
                double pbDeck = S.pb != null && S.pb.userData.truthy("deckY") ? S.pb.userData.num("deckY") : .3;
                double yd = S.pb != null ? pbDeck + .25 : (Js.truthy(HULL) ? hullShape(.97).sheer + .55 : 1.6); NGT.sideL = new List<object>();
                foreach (var (sd, c) in new (double, string)[] { (-1, "#2aff5a"), (1, "#ff2a1a") })
                {
                    var l = new THREE.PointLight(c, 0, S.pb != null ? 4 : 9, 1.4); /* 19:23 (tulajdonos): a fények a hajó orrának bal és jobb oldalán, a perem magasságában; az égők nem látszanak, csak a fényük */
                    if (S.pb != null) l.position.set(sd * .2, pbDeck + .02, zb - .35); else if (Js.truthy(HULL)) { var hs = hullShape(.9); l.position.set(sd * (hs.hb + .03), hs.sheer + .06, hs.z); } else l.position.set(sd * .5, yd, zb - .3);
                    b0.add(l); l.userData["night"] = 1.0; NGT.sideL.push(l);
                    var wm = new THREE.MeshBasicMaterial(new THREE.MatParams { map = glowTex(), color = c, transparent = true, opacity = 0, depthWrite = false, blending = THREE.AdditiveBlending }); W.disposables.push(wm);
                    var q = new THREE.Mesh(new THREE.PlaneGeometry(S.pb != null ? 3 : 3.2, S.pb != null ? 3 : 3.2), wm); q.rotation.x = -JsMath.PI / 2; q.position.set(sd * (S.pb != null ? .8 : 1), S.pb != null ? .04 : .04 / VR_SC, zb - (S.pb != null ? .6 : 1)); q.userData["night"] = 1.0; q.visible = false; q.renderOrder = -4; own.add(q); NGT.sideL.push(new NgtWq { wq = q });
                }
            }
            /* 19:13 (tulajdonos): az orrfények a fock (az első fehér háromszög) alsó részét színezik – bal fele PIROS, jobb fele ZÖLD, kis átfedéssel,
               felfelé halványodva. A fock anyagába épített színezés (a hajó testének helyi terében: +x = bal, -x = jobb). */
            {
                var own = S.boat; var jm = own != null ? own.userData.Get<THREE.Mesh>("jibMesh") : null;
                if (jm != null && !jm.material.userData.truthy("navT"))
                {
                    var mt = jm.material; var U = new THREE.Uniforms { ["uNav"] = new THREE.Uniform(0), ["uY0"] = new THREE.Uniform(0), ["uY1"] = new THREE.Uniform(5), ["uXc"] = new THREE.Uniform(0), ["uTk"] = new THREE.Uniform(new THREE.Vector3()), ["uR"] = new THREE.Uniform(1) }; mt.userData["navT"] = U; NGT.navU = U;
                    { var bb = new THREE.Box3().setFromBufferAttribute(jm.geometry.attributes.position); U["uY0"].f = bb.min.y; U["uY1"].f = bb.min.y + (bb.max.y - bb.min.y) * .55; }
                    mt.onBeforeCompile = (sh) =>
                    {
                        foreach (var kv in U) sh.uniforms[kv.Key] = kv.Value; sh.vertexShader = "varying vec3 vNavP;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vNavP = position;");
                        sh.fragmentShader = "uniform float uNav, uY0, uY1, uXc, uR; uniform vec3 uTk; varying vec3 vNavP;\n" + sh.fragmentShader.replace("#include <dithering_fragment>", "#include <dithering_fragment>\n { float f = uNav * (1. - smoothstep(uR * .35, uR, distance(vNavP, uTk))); float sR = smoothstep(-.25, .25, vNavP.x - uXc); vec3 nc = mix(vec3(.15, 1., .3), vec3(1., .14, .08), sR); gl_FragColor.rgb += nc * f * (.18 + .55 * diffuseColor.rgb); }");
                    };
                    mt.unityShader = "BR2/05h/NavJib"; // BR2-TODO: a GLSL-patch helyett a kézzel átírt BR2/05h/NavJib shader (egyszerűsített Lit + orrfény-színezés)
                    mt.customProgramCacheKey = () => "navjib"; mt.needsUpdate = true;
                }
            }
            NGT.moonL = new THREE.DirectionalLight("#9fb2d8", 0); W.root.add(NGT.moonL); NGT.moonL.userData["night"] = 1.0;
            try { vrStormBuild(); } catch (Exception e) { console.warn("vihar", e); }   /* 2026-11-15: holdfényes felhők, zivatarcellák, villámok (05za) */
        }

        /* a parti fények egyetlen pontfelhőben (villogással), a tükörcsíkok egy rajzolásban */
        public static void vrNightShore()
        {
            var S = VRR; var NS0 = S.nightShore; if (NGT.G == null) return;
            if (NGT.shore != null) { if (NGT.shore.parent != null) NGT.shore.parent.remove(NGT.shore); NGT.shore.geometry.dispose(); }
            if (NGT.refl != null) { if (NGT.refl.parent != null) NGT.refl.parent.remove(NGT.refl); NGT.refl.geometry.dispose(); }
            if (NS0 == null) return;
            int N = NS0.NL.Count; var pos = new float[N * 3]; var col = new float[N * 3]; var sz = new float[N]; var fl = new float[N * 3];
            NS0.NL.forEach((q, i) => { pos.set(new double[] { q[0], q[1], q[2] }, i * 3); col.set(new double[] { q[3], q[4], q[5] }, i * 3); sz[i] = (float)q[6]; fl.set(new double[] { q[7], q[8], q[9] }, i * 3); });
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("sz", new THREE.BufferAttribute(sz, 1)); g.setAttribute("fl", new THREE.BufferAttribute(fl, 3)); W.disposables.push(g);
            if (NGT.shoreM == null)
            {
                NGT.shoreM = new THREE.ShaderMaterial(new THREE.MatParams
                {
                    transparent = true, depthWrite = false, blending = THREE.AdditiveBlending,
                    uniforms = new THREE.Uniforms { ["uT"] = new THREE.Uniform(0), ["uPx"] = new THREE.Uniform(1), ["uStorm"] = new THREE.Uniform(1.333) },
                    vertexShader = "attribute vec3 color, fl; attribute float sz; uniform float uT, uPx, uStorm; varying vec3 vC; varying float vA; void main(){ vC = color; float per = fl.x; if (per > 1.2 && per < 1.4) per = uStorm; float on = 1.; if (per > 0.) { float ph = fract((uT + fl.y) / per); on = step(ph, fl.z) * (.75 + .25 * smoothstep(0., .05, ph)); if (per < 0.) on = 0.; } if (fl.x > 1.2 && fl.x < 1.4 && uStorm <= 0.) on = 0.; vA = on * (.85 + .15 * sin(uT * 9. + position.x)); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = sz * uPx * 2.4 * (per > 0. ? 1.5 : 1.); }",
                    fragmentShader = "varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - .5); float a = smoothstep(.5, .0, r); a = a * a; gl_FragColor = vec4(vC * (a * .5 + smoothstep(.14, .0, r) * 1.0) * vA * .8, 1.); }",
                    unityShader = "BR2/05h/NightShore"
                });   /* 18:02: szolid, kisvárosi fények */
                W.disposables.push(NGT.shoreM);
            }
            NGT.shore = new THREE.Points(g, NGT.shoreM); NGT.shore.frustumCulled = false; NGT.shore.renderOrder = 6; (NGT.GE ?? NGT.G).add(NGT.shore);
            /* tükörcsíkok: függőleges, lefelé halványuló, hullámzástól remegő csíkok a fény alatt (a víz után, a hajók előtt rajzolva) */
            int M = NS0.NS.Count; var P = new float[M * 12]; var C = new float[M * 12]; var U = new float[M * 8]; var I = new List<int>();
            NS0.NS.forEach((q, i) =>
            {
                double x = q[0], z = q[1], r = q[2], gg = q[3], b = q[4], wd = q[5], ln = q[6], brg = q[7];
                double d = JsMath.hypot(x, z), w = JsMath.max(wd, d * .0016) * .5, h = JsMath.min(ln, d * .03), tx = JsMath.cos(brg), tz = JsMath.sin(brg);
                P.set(new double[] { x - tx * w, 0, z - tz * w, x + tx * w, 0, z + tz * w, x + tx * w * 2.2, -h, z + tz * w * 2.2, x - tx * w * 2.2, -h, z - tz * w * 2.2 }, i * 12);
                for (int k = 0; k < 4; k++) C.set(new double[] { r, gg, b }, i * 12 + k * 3);
                U.set(new double[] { 0, 0, 1, 0, 1, 1, 0, 1 }, i * 8); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
            });
            var g2 = new THREE.BufferGeometry(); g2.setAttribute("position", new THREE.BufferAttribute(P, 3)); g2.setAttribute("color", new THREE.BufferAttribute(C, 3)); g2.setAttribute("uv", new THREE.BufferAttribute(U, 2)); g2.setIndex(I); W.disposables.push(g2);
            if (NGT.reflM == null)
            {
                NGT.reflM = new THREE.ShaderMaterial(new THREE.MatParams
                {
                    transparent = true, depthWrite = false, depthTest = false, blending = THREE.AdditiveBlending, side = THREE.DoubleSide,
                    uniforms = new THREE.Uniforms { ["uT"] = new THREE.Uniform(0) },
                    vertexShader = "attribute vec3 color; varying vec3 vC; varying vec2 vU; varying float vX; void main(){ vC = color; vU = uv; vX = position.x * .01 + position.z * .013; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
                    fragmentShader = "uniform float uT; varying vec3 vC; varying vec2 vU; varying float vX; void main(){ float y = vU.y; float x = abs(vU.x - .5) * 2.; float br = sin(y * 60. - uT * 3. + vX) * .5 + .5; br = mix(br, sin(y * 23. + uT * 1.7 + vX * 3.) * .5 + .5, .5); float a = (1. - y) * (1. - x * x) * (.35 + .65 * step(.45, br)); gl_FragColor = vec4(vC * a * .25, 1.); }",
                    unityShader = "BR2/05h/NightRefl"
                });
                W.disposables.push(NGT.reflM);
            }
            NGT.refl = new THREE.Mesh(g2, NGT.reflM); NGT.refl.frustumCulled = false; NGT.refl.renderOrder = -4; (NGT.GE ?? NGT.G).add(NGT.refl);
        }

        /* ---------------------------------------------------------------- éj ↔ nappal váltás (vrSetup hívja) */
        public static readonly double[] NIGHT_TINT = { .04, .05, .085 };   /* lineáris színtérben (érzékelve kb. 20–30%) */

        public static void vrNightTint(bool on)
        {
            var S = VRR; var keepMaps = new List<THREE.Texture> { S.ck != null ? S.ck.Get<THREE.Texture>("instT") : null, S.ck != null ? S.ck.Get<THREE.Texture>("chartT") : null, ((object)S.mastT) as THREE.Texture }.filter((x) => x != null);
            W.root.traverse((o) =>
            {
                if (o.material == null || o.isSprite || o.userData.truthy("night")) return; for (var p = o.parent; p != null; p = p.parent) if (p.userData != null && p.userData.truthy("night")) return;
                foreach (var m in new[] { o.material })
                {
                    if (m == null || m.isShaderMaterial || m.isSpriteMaterial || m.blending == THREE.AdditiveBlending || m.color == null) continue; if (m.map != null && keepMaps.indexOf(m.map) >= 0) continue;
                    if (!(m.isMeshBasicMaterial || m.isMeshMatcapMaterial || m.isPointsMaterial)) continue;
                    if (!m.userData.truthy("_dc")) m.userData["_dc"] = m.color.clone(); var dc = m.userData.Get<THREE.Color>("_dc"); IList<double> k = m.userData.Get<IList<double>>("nightK") ?? NIGHT_TINT;
                    if (on) m.color.setRGB(dc.r * k[0], dc.g * k[1], dc.b * k[2]); else m.color.copy(dc);
                }
            });
        }

        public static void vrNightSet(bool on, VrCourse C)
        {
            var S = VRR; if (NGT.G == null) return; NGT.on = on; NGT.G.visible = on; if (NGT.GE != null) NGT.GE.visible = on; if (NGT.station != null) NGT.station.visible = false;
            var U = S.water.userData.Get<THREE.Material>("mat").uniforms;
            if (on && NGT.saveW == null) NGT.saveW = new NgtSaveW { skyOn = U["uSkyOn"].f, skyH = U["uSkyH"].c.clone(), skyZ = U["uSkyZ"].c.clone(), deep = U["uDeep"].c.clone(), sh = U["uShallow"].c.clone(), haze = U["uHaze"].c.clone(), sun = U["uSun"].value, sunC = U["uSunC"].c.clone(), light = U["uLight"].f, spec = U["uSpec"].f };
            /* a hold iránya: a part (a pálya szél felőli vége) fölött, kicsit oldalt, 13° magasan → a holdút a pályán át a hajók felé fut */
            double ax = JsMath.atan2(C.u[0], -C.u[1]) + .32, el = 13 * D2R; NGT.moonDir = new THREE.Vector3(JsMath.sin(ax) * JsMath.cos(el), JsMath.sin(el), -JsMath.cos(ax) * JsMath.cos(el));
            if (on)
            {
                U["uSkyOn"].f = 0; U["uSkyH"].c.setRGB(.03, .042, .085); U["uSkyZ"].c.setRGB(.006, .01, .03); U["uDeep"].c.setRGB(.003, .009, .016); U["uShallow"].c.setRGB(.007, .02, .032); U["uHaze"].c.setRGB(.03, .042, .08);
                U["uSun"].value = NGT.moonDir.clone(); U["uSunC"].c.setRGB(.95, .93, .82); U["uLight"].f = .2; U["uSpec"].f = 2.4; U["uFoam"].f = .18;
            }
            else if (NGT.saveW != null) { var W0 = NGT.saveW; U["uSkyOn"].f = W0.skyOn; U["uSkyH"].c.copy(W0.skyH); U["uSkyZ"].c.copy(W0.skyZ); U["uDeep"].c.copy(W0.deep); U["uShallow"].c.copy(W0.sh); U["uHaze"].c.copy(W0.haze); U["uSun"].value = W0.sun; U["uSunC"].c.copy(W0.sunC); U["uLight"].f = W0.light; U["uSpec"].f = W0.spec; U["uFoam"].f = 1; }
            if (S.foto != null && S.foto.Get<THREE.Object3D>("mesh") != null) S.foto.Get<THREE.Object3D>("mesh").visible = !on;
            S.far.children.forEach((o) => { if (o.material != null && o.material.isShaderMaterial && o != NGT.sky && !(S.foto != null && o == S.foto.Get<THREE.Object3D>("mesh")) && o.geometry != null && o.geometry is THREE.SphereGeometry && o.parent == S.far) o.visible = !on && !(S.foto != null && S.foto.Get<THREE.Object3D>("mesh") != null); });
            if (S.gulls != null && S.gulls.Get<THREE.Object3D>("group") != null) S.gulls.Get<THREE.Object3D>("group").visible = !on;
            var L = S.lights;
            if (L != null)
            {
                if (NGT.saveL == null) NGT.saveL = new NgtSaveL { h = L.hemi.intensity, hc = L.hemi.color.clone(), hg = L.hemi.groundColor.clone(), s = L.sun.intensity, sc = L.sun.color.clone(), sp = L.sun.position.clone(), a = L.amb.intensity };
                if (on) { L.hemi.intensity = .05; L.hemi.color.set("#7d90b8"); L.hemi.groundColor.set("#0a0d14"); L.sun.intensity = .16; L.sun.color.set("#a8bbe0"); L.sun.position.copy(NGT.moonDir).multiplyScalar(100); L.amb.intensity = .015; }
                else { var s0 = NGT.saveL; L.hemi.intensity = s0.h; L.hemi.color.copy(s0.hc); L.hemi.groundColor.copy(s0.hg); L.sun.intensity = s0.s; L.sun.color.copy(s0.sc); L.sun.position.copy(s0.sp); L.amb.intensity = s0.a; }
            }
            if (BAL.live != null) foreach (var f in BAL.live) { try { f(on, W.t); } catch (Exception) { } }
            if (NGT.navU != null) NGT.navU["uNav"].f = on ? 1 : 0;
            if (VRR.navRail != null) foreach (var m in VRR.navRail) { m.emissiveIntensity = on ? 2.2 : 0; m.color.set(on ? m.userData["nightCol"] : "#4a2f1c"); }
            if (NGT.sideL != null) foreach (var l in NGT.sideL)
                {
                    if (l is THREE.Light li) { li.intensity = on ? (VRR.pb != null ? 1.2 : 2.2) : 0; li.children.forEach((ch) => { ch.visible = on; }); }   /* 19:05: erősebben – az orrfény színezze meg a fock alsó élét */
                    else if (l is NgtWq w && w.wq != null) { w.wq.visible = on; w.wq.material.opacity = on ? .16 : 0; }
                }
            vrNightTint(on);
            NGT.sky.material.uniforms["uMoon"].v3.copy(NGT.moonDir); NGT.sky.material.uniforms["uAx"].f = JsMath.atan2(C.u[0], -C.u[1]);
            NGT.moon.position.copy(NGT.moonDir).multiplyScalar(3500); NGT.moon.lookAt(0, 0, 0); NGT.moon.scale.setScalar(3500 * JsMath.tan(2.5 * D2R));   /* „romantikus” telihold: a horizont közelében nagyobbnak látszik */
            NGT.halo.position.copy(NGT.moonDir).multiplyScalar(3450); NGT.halo.scale.setScalar(3450 * JsMath.tan(9 * D2R));   /* a kamera látótávolságán (4 km) belül */
            /* viharjelzés a szélhez: a várható legerősebb lökés (~1,35 × átlag) km/h-ban */
            string vb = S.venue != null && Js.truthy(S.venue.basin) ? S.venue.basin : "keleti";
            if (Js.truthy(C.isNew)) { if (!Js.truthy(STM.live)) STM.lv[vb] = on ? or_(Js.num(C.storm), 0) : 0; } else if (Js.truthy(C.lvl) && C.lvl % 6 == 0 && on && !Js.truthy(STM.live)) STM.lv[vb] = 2;
            NGT.storm = or_(STM.lv.get(vb), 0);   /* 2026-11-15: az új pályák saját időjárása (05zb) */   /* 2026-11-14: a hivatalos medencénkénti viharjelzés (05j STM) */   /* minden 6. futam éjszakája: zivatar a távolban */
            if (NGT.shoreM != null) NGT.shoreM.uniforms["uStorm"].f = NGT.storm == 2 ? 60.0 / 90 : NGT.storm == 1 ? 60.0 / 45 : 0;
            if (NGT.station != null && false) { NGT.station.position.set(-C.c[0] * 420 + C.u[0] * 300, 0, -C.c[1] * 420 + C.u[1] * 300); NGT.station.visible = on; }
            NGT.nav.forEach((n) => n.L.forEach((l) => { l.s.visible = on && !"torch".Equals(l.sec); }));
            S.nightInfo = on ? $"🌙 éjszakai futam · {STM_BN[vb]}: {(NGT.storm == 2 ? "MÁSODFOKÚ viharjelzés (90 villanás/perc)" : NGT.storm == 1 ? "elsőfokú viharjelzés (45 villanás/perc)" : "viharjelzés alapfokon")}" : "";
            if (on) { S.msg = $"🌙 ÉJSZAKAI FUTAM – holdfény, világító bóják. A hajókat a fényeik mutatják: zöld = jobb oldal, vörös = bal oldal, fehér = far. {STM_BN[vb]}: {(NGT.storm == 2 ? "másodfokú viharjelzés" : NGT.storm == 1 ? "elsőfokú viharjelzés" : "viharjelzés alapfokon")}."; S.msgT = 9; }
            NGT.flash = 0; NGT.lightning = 0;
            try { vrStormSet(on, C); } catch (Exception e) { console.warn("vihar", e); }
            try { vrNightDefLights(on); } catch (Exception) { }
            if (!on) { try { U["uFlC"].c.setRGB(0, 0, 0); } catch (Exception) { } }
        }

        /* ---------------------------------------------------------------- képkockánként */
        public static readonly THREE.Vector3 _cw = new THREE.Vector3(), _lw = new THREE.Vector3(), _lc = new THREE.Vector3();

        public static void vrNightTick(double dt)
        {
            var S = VRR; if (!NGT.on || NGT.G == null) return; double t = W.t;
            double px = 1; try { var r = T.sceneEl.renderer; var sz = r.getSize(new THREE.Vector2()); px = clamp(sz.y / 900, .7, 2.2) * (T.inVR ? 1.4 : 1); } catch (Exception) { }
            if (BAL.live != null) foreach (var f in BAL.live) { try { f(true, t); } catch (Exception) { } }
            /* 19:36 (tulajdonos): CSAK a fock alsó (nyak-) sarkában van fény – egy kis háromszögnyi folt (a korábbi fele), jobb fele zöld, bal fele piros */
            {
                var jm = VRR.boat != null ? VRR.boat.userData.Get<THREE.Mesh>("jibMesh") : null;
                if (NGT.navU != null && jm != null)
                {
                    var pa = jm.geometry.attributes.position; var U2 = NGT.navU; double y0 = 1e9, y1 = -1e9; for (int i = 0; i < pa.count; i++) { double y = pa.getY(i); if (y < y0) y0 = y; if (y > y1) y1 = y; }
                    int bi = 0; double bz = -1e9; for (int i = 0; i < pa.count; i++) if (pa.getY(i) < y0 + (y1 - y0) * .08 && pa.getZ(i) > bz) { bz = pa.getZ(i); bi = i; }
                    U2["uTk"].v3.set(pa.getX(bi), pa.getY(bi), pa.getZ(bi)); U2["uR"].f = (y1 - y0) * .27;
                    double sx = 0; int c0 = 0; var tk = U2["uTk"].v3; double rr = U2["uR"].f;
                    for (int i = 0; i < pa.count; i++) { double dx = pa.getX(i) - tk.x, dy = pa.getY(i) - tk.y, dz = pa.getZ(i) - tk.z; if (dx * dx + dy * dy + dz * dz < rr * rr) { sx += pa.getX(i); c0++; } }
                    U2["uXc"].f = c0 != 0 ? sx / c0 : tk.x;
                }
            }
            NGT.stars.uniforms["uT"].f = t; NGT.stars.uniforms["uPx"].f = px; if (NGT.shoreM != null) { NGT.shoreM.uniforms["uT"].f = t; NGT.shoreM.uniforms["uPx"].f = px; } if (NGT.reflM != null) NGT.reflM.uniforms["uT"].f = t;
            var U = S.water.userData.Get<THREE.Material>("mat").uniforms; U["uFlk"].f = .12; U["uSun"].value = NGT.moonDir;
            /* a nappali égfotó később töltődik be, és visszaállítaná a víz nappali színeit – éjjel minden képkockán az éjszakai értékek érvényesek */
            U["uSkyOn"].f = 0; U["uSkyH"].c.setRGB(.03, .042, .085); U["uSkyZ"].c.setRGB(.006, .01, .03); U["uDeep"].c.setRGB(.003, .009, .016); U["uShallow"].c.setRGB(.007, .02, .032); U["uHaze"].c.setRGB(.03, .042, .08); U["uSunC"].c.setRGB(.95, .93, .82); U["uFoam"].f = .18; if (NGT.storm != 2) { U["uLight"].f = .2; } U["uSpec"].f = 2.4;
            if (S.foto != null && S.foto.Get<THREE.Object3D>("mesh") != null && S.foto.Get<THREE.Object3D>("mesh").visible) S.foto.Get<THREE.Object3D>("mesh").visible = false;
            /* a bóják fényei (a futamonként újraépülő bójákra) */
            if (!NGT.marksDone || NGT.marksN != S.marks.Count || !ReferenceEquals(NGT.marksG, S.marks[0]) || !Equals(NGT.marksF, S.C.fin))
            {
                NGT.marksF = S.C.fin; NGT.marksDone = true; NGT.marksN = S.marks.Count; NGT.marksG = S.marks[0];
                NGT.nav = NGT.nav.filter((n) => n.kind != "mark" && n.kind != "gate");
                void add(THREE.Object3D g, string kind, double per, double on2, string col)
                {
                    var s = glowSprite(col, 1.2); g.updateMatrixWorld(true); var bb = new THREE.Box3().setFromObject(g); s.position.set(0, (bb.max.y - g.position.y) / or_(g.scale.y, 1) + .3, 0); g.add(s);
                    var r2 = glowSprite(col, 1); r2.position.set(0, .05, 0); r2.scale.set(1.2, 5, 1); r2.material.opacity = .35; g.add(r2);
                    NGT.nav.push(new NgtNav { g = g, body = g, L = new List<NgtL> { new NgtL { s = s, sec = "flash", @base = 1.2, per = per, on = on2 }, new NgtL { s = r2, sec = "flashR", per = per, on = on2 } }, kind = kind });
                }
                S.marks.forEach((m) => { if (Js.truthy(m.gate)) { add(m.g, "gate", 2.5, .6, "#7dffb0"); add(m.g2, "gate", 2.5, .6, "#7dffb0"); } else add(m.g, "mark", 4, .9, m.sd == -1 ? "#3dff6a" : "#ffcc22"); });   /* 2026-11-15: kapu = zöldesfehér, jobb kéz felőli jel = zöld villogó */
                new List<THREE.Object3D> { S.pin, S.pin2 }.filter((p) => p != null).forEach((p) => add(p, "gate", 2.5, .6, "#ffffff"));
                if (Js.truthy(S.C.fin) && S.fb != null) S.fb.forEach((p) => add(p, "gate", 1.5, .75, "#fff2a0"));
            }   /* célbóják: világító sárgás-fehér villogó */
            T.camObj.getWorldPosition(_cw);
            NGT.nav.forEach((n) =>
            {
                if (n.g.visible == false || (n.ownerOut != null && n.ownerOut())) { n.L.forEach((l) => { l.s.visible = false; }); return; }
                _lc.copy(_cw); n.body.worldToLocal(_lc); double th = JsMath.atan2(-_lc.x, _lc.z) * R2D;   /* + = a hajó jobb (styrbord) oldala felől nézünk */
                /* közeledő hajó: a kishajó legénysége felvillantja a második fehér fényt (zseblámpa) */
                double near = 0;
                if (n.kind == "small")
                {
                    var o = n.owner; double ox = 0, oz = 0; bool found = false;
                    if (ReferenceEquals(o, S)) { ox = S.x; oz = S.z; found = true; } else foreach (var q in S.riv) if (ReferenceEquals(q, o)) { ox = q.x; oz = q.z; found = true; }
                    if (found)
                    {
                        if (!ReferenceEquals(S, o)) { double d = JsMath.hypot(S.x - ox, S.z - oz); if (d < 30) near = JsMath.max(near, 1 - d / 30); }
                        foreach (var q in S.riv) { if (ReferenceEquals(q, o) || Js.truthy(q["out"])) continue; double d = JsMath.hypot(q.x - ox, q.z - oz); if (d < 30) near = JsMath.max(near, 1 - d / 30); }
                    }
                }
                n.L.forEach((l) =>
                {
                    bool vis = true; double k = 1;
                    if (l.sec is double[] sa) { vis = th >= sa[0] - 2 && th <= sa[1] + 2; }
                    else if ("stern".Equals(l.sec)) vis = JsMath.abs(th) >= 110;
                    else if ("torch".Equals(l.sec)) { vis = near > .05; k = .6 + .4 * JsMath.sin(t * 13) * JsMath.sin(t * 7.3); }
                    else if ("flash".Equals(l.sec) || "flashR".Equals(l.sec)) { double ph = ((t + (n.g.id % 7) * .37) % l.per) / l.per; vis = ph < l.on / l.per; }
                    else if ("win".Equals(l.sec)) { l.s.visible = true; return; }
                    /* 2026-11-15 (szakértői jelentés C.3): a pályabóják fénye a valóságban villog (sárga Fl 4 s) – itt egy halványabb állandó fény fölött 4 mp-enként
                       0,6 mp-es erős felvillanás, hogy a bója közben se tűnjön el */
                    else if ("fly".Equals(l.sec)) { double ph = ((t + (n.g.id % 5) * .53) % 4) / 4; k = ph < .15 ? 1.35 : .55; }
                    l.s.visible = vis; if (!vis || "flashR".Equals(l.sec)) return;
                    l.s.getWorldPosition(_lw); double dd = _lw.distanceTo(_cw), sc = JsMath.max(l.@base, dd * .0095) * k;   /* távolról is apró, éles pont (nem nagy folt) */
                    l.s.scale.setScalar(sc); l.s.material.opacity = clamp(1.25 - dd / 4000, .6, 1); l.s.renderOrder = 6;
                });
            });
            /* tóközépi viharjelző */
            if (NGT.stGlow != null) { double per = NGT.storm == 2 ? 60.0 / 90 : NGT.storm == 1 ? 60.0 / 45 : 0; bool onF = per != 0 && ((t % per) / per) < .32; NGT.stGlow.visible = onF; NGT.stLamp.material.color.set(onF ? "#ffd84a" : "#3a300a"); }
            /* hullócsillag */
            NGT.metNext -= dt;
            if (NGT.metNext <= 0)
            {
                NGT.metNext = 4 + JsMath.random() * 11; var m = NGT.met.find((q) => q.life <= 0);
                if (m != null)
                {
                    double az = JsMath.random() * TAU, el = (25 + JsMath.random() * 45) * D2R; m.p0 = new THREE.Vector3(JsMath.sin(az) * JsMath.cos(el), JsMath.sin(el), -JsMath.cos(az) * JsMath.cos(el)).multiplyScalar(3600);
                    var tg = new THREE.Vector3(JsMath.cos(az), -.35 - JsMath.random() * .4, JsMath.sin(az)).normalize(); if (JsMath.random() < .5) { tg.x *= -1; tg.z *= -1; } m.dir = tg; m.len = 3600 * (.06 + JsMath.random() * .08); m.life = m.max = .55 + JsMath.random() * .7;
                }
            }
            NGT.met.forEach((m) =>
            {
                if (m.life <= 0) { m.q.visible = false; return; }
                m.life -= dt; double u = 1 - m.life / m.max; var head = m.p0.clone().addScaledVector(m.dir, m.len * u * 1.6); var tail = head.clone().addScaledVector(m.dir, -m.len * JsMath.min(1, u * 3));
                m.q.visible = true; m.q.position.copy(head).add(tail).multiplyScalar(.5); m.q.scale.set(head.distanceTo(tail), 3600 * .006, 1); m.q.lookAt(0, 0, 0);
                var dl = new THREE.Vector3().subVectors(head, tail).normalize(); var right = new THREE.Vector3().crossVectors(m.q.position.clone().normalize(), dl);
                m.q.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dl, right.normalize().cross(dl).negate(), m.q.position.clone().normalize().negate())); m.q.material.opacity = JsMath.sin(JsMath.PI * u);
            });
            /* 2026-11-15: zivatar a láthatáron – gomolygó cellák, villámok, mennydörgés; holdfényes felhők minden éjjel (05za) */
            try { vrStormTick(dt, U); } catch (Exception) { }
            try { vrNavReflTick(); } catch (Exception) { }   /* a hajófények tükörcsíkja a vízen (05za) */
            /* tücskök a part felől (szintetizált, halk) */
            NGT.crT = or_(NGT.crT, 0) - dt;
            if (NGT.crT <= 0)
            {
                NGT.crT = .9 + JsMath.random() * 1.6;
                try
                {
                    var a = T.ac();
                    if (a != null)
                    {
                        double t0 = a.currentTime; var g2 = a.createGain(); g2.connect(T.outBus); g2.gain.value = .006 + JsMath.random() * .006;
                        for (int k = 0; k < 3 + (int)(JsMath.random() * 3); k++)
                        {
                            var o = a.createOscillator(); var gg = a.createGain(); o.frequency.value = 4300 + JsMath.random() * 500;
                            gg.gain.setValueAtTime(0, t0 + k * .06); gg.gain.linearRampToValueAtTime(1, t0 + k * .06 + .01); gg.gain.linearRampToValueAtTime(0, t0 + k * .06 + .04);
                            o.connect(gg).connect(g2); o.start(t0 + k * .06); o.stop(t0 + k * .06 + .05);
                        }
                    }
                }
                catch (Exception) { }
            }
        }

        // ---------------------------------------------------------------- típusok
        public sealed class NgtMet : JsObj { public THREE.Mesh q; public double t, life, max, len; public THREE.Vector3 p0, dir; }
        /// NGT.nav[].L eleme: sec = double[] (szektor) vagy szöveg ("stern", "torch", "all", "win", "fly", "flw", "flash", "flashR").
        public sealed class NgtL : JsObj { public THREE.Object3D s; public object sec; public double @base; public string col; public double per, on; }
        public sealed class NgtNav : JsObj { public THREE.Object3D g, body; public List<NgtL> L; public string kind; public object owner; public Func<bool> ownerOut; }
        public sealed class NgtWq : JsObj { public THREE.Mesh wq; }
        public sealed class NgtSaveW : JsObj { public double skyOn, light, spec; public THREE.Color skyH, skyZ, deep, sh, haze, sunC; public object sun; }
        public sealed class NgtSaveL : JsObj { public double h, s, a; public THREE.Color hc, hg, sc; public THREE.Vector3 sp; }
        public sealed class NgtState : JsObj
        {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public THREE.Material nrM;
            public THREE.Mesh nrMesh;
            public double tw;

            public bool on;
            public THREE.Texture gtex;
            public THREE.Group G, GE, station;
            public THREE.Mesh sky, moon, stLamp, refl;
            public THREE.Material stars, shoreM, reflM;
            public THREE.Sprite halo, stGlow;
            public THREE.Points shore;
            public List<NgtMet> met;
            public double metNext, storm, flash, lightning, crT;
            public List<NgtNav> nav = new List<NgtNav>();
            public bool marksDone;
            public int marksN;
            public object marksG, marksF;
            public List<object> sideL;
            public THREE.Uniforms navU;
            public THREE.DirectionalLight moonL;
            public NgtSaveW saveW;
            public NgtSaveL saveL;
            public THREE.Vector3 moonDir;
            /// Object.keys(NGT).forEach(k => k !== "gtex" && delete NGT[k]).
            public void ResetExceptGtex()
            {
                on = false; G = GE = station = null; sky = moon = stLamp = refl = null; stars = shoreM = reflM = null; halo = stGlow = null; shore = null; met = null;
                metNext = storm = flash = lightning = crT = 0; nav = new List<NgtNav>(); marksDone = false; marksN = 0; marksG = marksF = null; sideL = null; navU = null; moonL = null; saveW = null; saveL = null; moonDir = null;
            }
        }
    }
}
