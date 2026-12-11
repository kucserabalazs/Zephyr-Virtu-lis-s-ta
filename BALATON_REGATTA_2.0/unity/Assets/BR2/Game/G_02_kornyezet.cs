// FILE: Assets/BR2/Game/G_02_kornyezet.cs
// BALATON REGATTA 2.0 – 02-kornyezet.js átirata (égbolt, fénykép-égbolt, víz, partvonalak).
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* ------------------------------------------------------------------ ÉGBOLT: színátmenet + nap + gomolyfelhők (előre számolt textúra) */
        public static THREE.Vector3 SUN;   /* délután, nyugat-északnyugat felé – a Balaton fölött */

        public static THREE.Texture cloudTexture()
        {
            /* equirect felhőtérkép (fbm zaj), a horizont felé laposodó gomolyfelhőkkel */
            double w = 1024, h = 256;
            return canvasTex((int)w, (int)h, (g, cw, ch) =>
            {
                // Uint8ClampedArray-írás: kerekítés (páros felé), 0..255 közé vágva
                byte u8c(double v) { if (double.IsNaN(v)) return 0; if (v <= 0) return 0; if (v >= 255) return 255; return (byte)Math.Round(v, MidpointRounding.ToEven); }
                var id = g.createImageData(w, h); var d = id.data;
                var P = new byte[512]; for (int i = 0; i < 256; i++) P[i] = (byte)i; for (int i = 255; i > 0; i--) { int j = (int)(rand() * (i + 1)); byte t = P[i]; P[i] = P[j]; P[j] = t; } for (int i = 0; i < 256; i++) P[i + 256] = P[i];
                Func<double, double> fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
                Func<int, double, double, double> grad = (hh, x, y) => (((hh & 1) != 0) ? -x : x) + (((hh & 2) != 0) ? -y : y);
                Func<double, double, double, double> noise = (x, y, per) =>
                {
                    double X = JsMath.floor(x), Y = JsMath.floor(y); x -= X; y -= Y; int xi = (int)(((X % per) + per) % per), xj = (int)((((X + 1) % per) + per) % per), yi = (int)Y & 255, yj = ((int)Y + 1) & 255;
                    double u = fade(x), v = fade(y); int a = P[P[xi] + yi], b = P[P[xj] + yi], c = P[P[xi] + yj], e = P[P[xj] + yj];
                    return lerp(lerp(grad(a, x, y), grad(b, x - 1, y), u), lerp(grad(c, x, y - 1), grad(e, x - 1, y - 1), u), v);
                };
                for (int y = 0; y < h; y++)
                {
                    double el = 1 - y / h;                    /* 1 = zenit, 0 = horizont */
                    for (int x = 0; x < w; x++)
                    {
                        double f = 0, amp = .55, fr = 1;
                        for (int o = 0; o < 5; o++) { f += amp * noise(x / w * 8 * fr, y / h * 2.4 * fr / JsMath.max(.25, el * 1.4 + .15), 8 * fr); amp *= .5; fr *= 2; }
                        double c = clamp((f + .08) * 2.4, 0, 1); c = c * c * (3 - 2 * c);
                        c *= clamp(el * 3.2, 0, 1) * clamp((1 - el) * 2.2, 0, 1);   /* a zenit közelében és a horizonton kevesebb */
                        int i = (int)((y * w + x) * 4); double sh = clamp(.55 + f * .9, .55, 1);
                        d[i] = u8c(255 * sh); d[i + 1] = u8c(255 * sh); d[i + 2] = u8c(255 * (sh * .98 + .02)); d[i + 3] = u8c(255 * c);
                    }
                }
                g.putImageData(id, 0, 0);
            });
        }

        public static THREE.Mesh makeSky(THREE.Object3D parent)
        {
            var tex = cloudTexture(); tex.wrapS = THREE.RepeatWrapping;
            var mat = new THREE.ShaderMaterial(new THREE.MatParams
            {
                side = THREE.BackSide, depthWrite = false, fog = false,
                uniforms = new THREE.Uniforms { ["uSun"] = new THREE.Uniform(SUN), ["uClouds"] = new THREE.Uniform(tex), ["uTime"] = new THREE.Uniform(0) },
                unityShader = "BR2/02/Sky",
                vertexShader = @"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",
                fragmentShader = @"uniform vec3 uSun; uniform sampler2D uClouds; uniform float uTime; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float el = clamp(d.y, -1., 1.);
          vec3 zen = vec3(.20,.42,.78), hor = vec3(.78,.87,.93), haze = vec3(.86,.90,.92);
          vec3 col = mix(hor, zen, pow(clamp(el,0.,1.), .55));
          col = mix(col, haze, smoothstep(.08, 0., el));
          float s = max(dot(d, uSun), 0.);
          col += vec3(1.,.93,.78) * (pow(s, 900.) * 6. + pow(s, 40.) * .22 + pow(s, 6.) * .08);
          if (el > 0.) {
            float u = atan(d.x, -d.z) / 6.2831853 + .5 + uTime * .0006, v = 1. - clamp(el / .62, 0., 1.);
            vec4 c = texture2D(uClouds, vec2(u, clamp(v, 0.02, .98)));
            vec3 cc = mix(vec3(.72,.76,.82), vec3(1.), c.r) + vec3(1.,.9,.75) * pow(s, 8.) * .35;
            col = mix(col, cc, c.a * smoothstep(0., .05, el) * .92);
          } else col = mix(haze, vec3(.42,.55,.58), clamp(-el * 4., 0., 1.));
          gl_FragColor = vec4(col, 1.);
          #include <colorspace_fragment>
        }"
            });
            W.disposables.push(mat);
            var m = (THREE.Mesh)mesh(new THREE.SphereGeometry(9000, 48, 24), mat, parent); m.renderOrder = -20; m.frustumCulled = false;
            W.upd.push((dt) => { mat.uniforms["uTime"].f += dt; });
            return m;
        }

        /* ------------------------------------------------------------------ FÉNYKÉP-ÉGBOLT (2026-11-11): valódi, 360°-os égfotó a kódból rajzolt ég helyett.
           Forrás: Poly Haven „Kloofendal 48d Partly Cloudy (Pure Sky)”, Greg Zaal – CC0 (szabadon használható). A felső félgömb van meg (img/eg/).
           A nap a képen 47,9° magasan áll; az eget úgy forgatjuk, hogy a nap iránya a régi SUN irányszögével essen egybe.
           Kikapcsolás: localStorage „zephyr-foto-eg” = 0 (akkor a régi, rajzolt ég marad). */
        public static FotoEg FOTO_EG;

        public static PhotoSky makePhotoSky(THREE.Object3D parent, THREE.Object3D oldSky, THREE.Object3D water)
        {
            try { if (localStorage.getItem("zephyr-foto-eg") == "0") return null; } catch (Exception) { }
            double az = JsMath.atan2(SUN.z, SUN.x), ce = JsMath.cos(FOTO_EG.el);
            var sun = new THREE.Vector3(JsMath.cos(az) * ce, JsMath.sin(FOTO_EG.el), JsMath.sin(az) * ce);
            double phi = FOTO_EG.u * TAU, ry = JsMath.atan2(JsMath.sin(phi), -JsMath.cos(phi)) - az;
            var @out = new PhotoSky { sun = sun, ry = ry, mesh = null };
            double maxT = 4096;
            // BR2-TODO: a three.js renderer.capabilities.maxTextureSize helyett a Unity-eszköz textúrakorlátja
            // BR2-TODO: a UnityEngine.SystemInfo itt nem érhető el (szerelvény-hivatkozás); a maxT az alapérték (4096) marad
            try { } catch (Exception) { }
            bool phone = new RegExp("iPhone|iPad|iPod|Android", "i").test(navigator.userAgent) && !new RegExp("OculusBrowser|Quest|Pico", "i").test(navigator.userAgent);
            bool big = maxT >= 8192 && !phone; var L = new THREE.TextureLoader();
            L.load("img/eg/" + (big ? "eg-8k.jpg" : "eg-4k.jpg"), (tex) =>
            {
                if (parent.parent == null) { tex.dispose(); return; }   /* közben bezárták a világot */
                tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.anisotropy = 4; W.disposables.push(tex);
                var mat = new THREE.ShaderMaterial(new THREE.MatParams
                {
                    side = THREE.BackSide, depthWrite = false, fog = false,
                    uniforms = new THREE.Uniforms { ["map"] = new THREE.Uniform(tex), ["uHaze"] = new THREE.Uniform(new THREE.Color(FOTO_EG.hor[0], FOTO_EG.hor[1], FOTO_EG.hor[2])) },
                    unityShader = "BR2/02/PhotoSky",
                    vertexShader = @"varying vec2 vUv; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",
                    fragmentShader = @"uniform sampler2D map; uniform vec3 uHaze; varying vec2 vUv;
          void main(){ float v = (vUv.y - .5) * 2.; vec3 c = texture2D(map, vec2(vUv.x, clamp(v, .003, .999))).rgb;
            c = mix(uHaze, c, smoothstep(-.002, .03, v)); if (v < 0.) c = mix(uHaze, uHaze * vec3(.62,.74,.78), clamp(-v * 5., 0., 1.));
            gl_FragColor = vec4(c, 1.);
            #include <colorspace_fragment>
          }"
                });
                W.disposables.push(mat);
                var m = (THREE.Mesh)mesh(new THREE.SphereGeometry(9000, 96, 48), mat, parent); m.renderOrder = -20; m.frustumCulled = false; m.rotation.y = ry; @out.mesh = m;
                if (oldSky != null) oldSky.visible = false;
            });
            if (water != null && water.userData != null && water.userData.truthy("mat")) L.load("img/eg/eg-t.jpg", (tex) =>
            {   /* a víz ugyanazt az eget tükrözi (elmosott, kis kép) */
                if (parent.parent == null) { tex.dispose(); return; }
                tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false; W.disposables.push(tex);
                var U = water.userData.Get<THREE.Material>("mat").uniforms; U["uSkyT"].value = tex; U["uSkyRot"].v2.set(JsMath.cos(ry), JsMath.sin(ry)); U["uSkyOn"].value = 1.0; U["uSun"].value = sun;
                U["uHaze"].value = new THREE.Color(FOTO_EG.hor[0], FOTO_EG.hor[1], FOTO_EG.hor[2]); U["uSunC"].value = new THREE.Color(1, .97, .9);
                U["uDeep"].value = new THREE.Color(.035, .16, .20); U["uShallow"].value = new THREE.Color(.10, .33, .34);
            });
            return @out;
        }

        /* ------------------------------------------------------------------ VÍZ: Gerstner-hullámok + apró fodrok, Fresnel-tükröződés, napcsillogás, széllökés-foltok */
        public static List<double[]> WAVES;   /* irány (fok, a szél felől), hullámhossz (m), amplitúdó (m), meredekség – Balatoni rövid, „kabbelős” hullámzás */
        public static double WIND_DIR;   /* a hullámok haladási iránya (radián, x-z síkban) – a szél felől */

        public static double waveAt(double x, double z, double t)
        {   /* JS-tükör a hajó ringásához: felszínmagasság */
            double y = 0;
            foreach (var wv in WAVES) { double a = wv[0], L = wv[1], A = wv[2]; double dir = WIND_DIR + a * D2R, k = TAU / L, c = JsMath.sqrt(9.81 / k); y += A * JsMath.sin(k * (JsMath.cos(dir) * x + JsMath.sin(dir) * z) - k * c * t); }
            return y;
        }

        public static THREE.Mesh makeWater(THREE.Object3D parent, WaterOpt opt = null)
        {
            opt = opt ?? new WaterOpt();
            /* poláris háló: középen sűrű (a hajó körül), kifelé ritkul – 1,6 km sugárig */
            int RINGS = (int)JsMath.max(or_(opt.rings ?? 0, 0), 140), SEG = (int)JsMath.max(or_(opt.seg ?? 0, 0), 240); double R0 = .5, RMAX = or_(opt.rmax ?? 0, 1600);
            var pos = new List<double>(); var idx = new List<int>();
            for (int i = 0; i <= RINGS; i++) { double r = i == 0 ? 0 : R0 * JsMath.pow(RMAX / R0, (double)(i - 1) / (RINGS - 1)); for (int j = 0; j < SEG; j++) { double a = (double)j / SEG * TAU; pos.push(JsMath.cos(a) * r, 0, JsMath.sin(a) * r); } }
            for (int i = 0; i < RINGS; i++) for (int j = 0; j < SEG; j++) { int a = i * SEG + j, b = i * SEG + (j + 1) % SEG, c = (i + 1) * SEG + j, d = (i + 1) * SEG + (j + 1) % SEG; idx.push(a, c, b, b, c, d); }
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
            var wv = WAVES.map(q => new THREE.Vector4(q[0] * D2R, TAU / q[1], q[2], q[3]));
            var mat = new THREE.ShaderMaterial(new THREE.MatParams
            {
                side = THREE.DoubleSide,   /* a poláris háló háromszögei lefelé néznek – kétoldalas, hogy felülről is látsszon */
                unityShader = "BR2/02/Water",
                uniforms = new THREE.Uniforms
                {
                    ["uT"] = new THREE.Uniform(0), ["uOff"] = new THREE.Uniform(new THREE.Vector2()), ["uWind"] = new THREE.Uniform(WIND_DIR), ["uW"] = new THREE.Uniform(wv), ["uSun"] = new THREE.Uniform(opt.sun ?? SUN), ["uCam"] = new THREE.Uniform(new THREE.Vector3()), ["uGust"] = new THREE.Uniform(new THREE.Vector2(1, 0)),
                    /* színek (a makett-világ napszakhoz igazítja őket; az alapértékek a vitorlázás délutánja) */
                    ["uSkyH"] = new THREE.Uniform(new THREE.Color(.70, .80, .87)), ["uSkyZ"] = new THREE.Uniform(new THREE.Color(.25, .45, .75)), ["uDeep"] = new THREE.Uniform(new THREE.Color(.06, .25, .27)), ["uShallow"] = new THREE.Uniform(new THREE.Color(.18, .44, .41)),
                    ["uSunC"] = new THREE.Uniform(new THREE.Color(1, .95, .82)), ["uSkyT"] = new THREE.Uniform(null), ["uSkyOn"] = new THREE.Uniform(0), ["uSkyRot"] = new THREE.Uniform(new THREE.Vector2(1, 0)), ["uHaze"] = new THREE.Uniform(new THREE.Color(.84, .89, .91)), ["uLight"] = new THREE.Uniform(1), ["uSpec"] = new THREE.Uniform(1), ["uFlk"] = new THREE.Uniform(0),
                    /* 2026-11-14 LAVÓR: legfeljebb 8 szélcsendes folt (x, z a vízminta koordinátáiban, sugár, mélység 0..1) – ott sima, tükröző, hullámtalanabb a víz */
                    ["uLav"] = new THREE.Uniform(JsArray.range(8).map(_ => new THREE.Vector4(0, 0, 0, 0))), ["uFoam"] = new THREE.Uniform(1), ["uHull"] = new THREE.Uniform(JsArray.range(6).map(_ => new THREE.Vector4(0, 0, 0, 0))),
                    // BR2-TODO: Vector3-lista uniform – a shader float4-tömbként kapja (w = 0)
                    ["uHullS"] = new THREE.Uniform(JsArray.range(6).map(_ => new THREE.Vector3(0, 0, 0)))
                },
                vertexShader = @"
        uniform float uT, uWind; uniform vec2 uOff; uniform vec4 uW[5]; uniform vec4 uLav[8];
        varying vec3 vP; varying vec3 vN; varying float vDist; varying vec2 vW; varying vec2 vWP;
        void main(){
          vec3 p = position; vec2 w = p.xz + uOff; float fadeD = 1. - smoothstep(60., 420., length(p.xz));
          { float cv = 0.; for (int i = 0; i < 8; i++) { vec4 L = uLav[i]; if (L.z > 0.) cv = max(cv, L.w * (1. - smoothstep(L.z * .5, L.z * 1.1, length(w - L.xy)))); } fadeD *= 1. - .45 * clamp(cv, 0., 1.); }
          vec3 disp = vec3(0.); vec3 n = vec3(0.,1.,0.);
          for (int i = 0; i < 5; i++){
            float dir = uWind + uW[i].x, k = uW[i].y, A = uW[i].z * fadeD, Q = uW[i].w, c = sqrt(9.81 / k);
            vec2 D = vec2(cos(dir), sin(dir)); float f = k * dot(D, w) - k * c * uT;
            disp.x += Q * A * D.x * cos(f); disp.z += Q * A * D.y * cos(f); disp.y += A * sin(f);
            n.x -= D.x * k * A * cos(f); n.z -= D.y * k * A * cos(f); n.y -= Q * k * A * sin(f);
          }
          p += disp; vec4 wp = modelMatrix * vec4(p, 1.); vP = vec3(w.x + disp.x, p.y, w.y + disp.z); vN = normalize(n);
          vDist = length(p.xz); vW = w;
          vWP = wp.xz; gl_Position = projectionMatrix * viewMatrix * wp;
        }",
                fragmentShader = @"
        (lásd BR2/02/Water – HLSL-átirat; az eredeti GLSL a 02-kornyezet.js-ben) "
            });
            W.disposables.push(mat);
            var m = (THREE.Mesh)mesh(g, mat, parent); m.frustumCulled = false; m.renderOrder = -5;
            m.userData["mat"] = mat;
            return m;
        }

        /* ------------------------------------------------------------------ PARTVONALAK: a Balaton körképe Zamárdiból (valós irányok és látószögek) */
        /* irányszög (fok, É=0, K=90), magasság fokban. Távolságok: Tihany ~6 km, Balatonfüred ~9 km, Badacsony ~36 km. */
        public static THREE.Texture shoreTexture()
        {
            double w = 4096, h = 256, top = 3.2;   /* a sáv felső széle 3,2° */
            Func<double, double> yOf = (deg) => h - 18 - deg / top * (h - 18);
            return canvasTex((int)w, (int)h, (g, cw, ch) =>
            {
                Func<double, double> X = (b) => ((b % 360) + 360) % 360 / 360 * w;
                void layer(List<double[]> pts, string fill, string edge = null)
                {   /* pts: [irány, magasság] – szakaszonként, áthajlással */
                    g.beginPath(); g.moveTo(X(pts[0][0]), h);
                    double prev = pts[0][0];
                    foreach (var pt in pts) { double b = pt[0], e = pt[1]; double x = X(b); if (b < prev) x += w; g.lineTo(x, yOf(e)); prev = b; }
                    g.lineTo(X(pts[pts.Count - 1][0]) + (pts[pts.Count - 1][0] < pts[0][0] ? w : 0), h); g.closePath();
                    g.fillStyle = fill; g.fill(); if (Js.truthy(edge)) { g.strokeStyle = edge; g.lineWidth = 1; g.stroke(); }
                }
                Func<double, double, double> ns = (b, f) => JsMath.sin(b * f) * .5 + JsMath.sin(b * f * 2.7 + 1) * .25 + JsMath.sin(b * f * 6.1 + 2) * .12;
                /* Badacsony és a tanúhegyek (Gulács, Szent György-hegy, Szigliget) – nagyon messze, kékes pára */
                var far = new List<double[]> { new double[] { 236, .05 } };
                for (double b = 237; b <= 266; b += .25)
                {
                    double e = .07 + .03 * ns(b, .9);
                    void bump(double c, double wd, double hh, bool flat = false) { double d = JsMath.abs(b - c); if (d < wd) e = JsMath.max(e, hh * (flat ? JsMath.min(1, (wd - d) / (wd * .28)) : JsMath.pow(JsMath.cos(d / wd * JsMath.PI / 2), 1.6))); }
                    bump(255.2, 2.4, .40, true);   /* Badacsony – a jellegzetes „koporsó” forma */
                    bump(251.4, .9, .27); bump(249.3, 1.0, .30); bump(258.8, .8, .22); bump(261.2, 1.2, .26); bump(246.5, 1.1, .24);
                    far.push(new double[] { b, e });
                }
                far.push(new double[] { 267, .05 });
                layer(far, "rgba(126,150,176,.78)");
                /* Balaton-felvidék: Tihanytól a Kenesei magaspartig, 8-14 km */
                var north = new List<double[]> { new double[] { 268, .1 } };
                for (double b = 268; b <= 425; b += .25)
                {
                    double bb = b % 360; double e = 1.05 + .35 * ns(b, .07) + .18 * ns(b, .31);
                    if (b > 382) e *= clamp(1 - (b - 382) / 45, .25, 1);     /* kelet felé alacsonyodik */
                    north.push(new double[] { bb, e });
                }
                north.push(new double[] { 65, .05 });
                layer(north, "rgba(104,128,138,.88)");
                /* Tihanyi-félsziget (közelebb, zöldebb): dombok, az apátság két tornyával */
                var tih = new List<double[]> { new double[] { 289, .05 } };
                for (double b = 289; b <= 318; b += .2) { double e = .55 + .38 * JsMath.exp(-JsMath.pow((b - 300) / 6, 2)) + .1 * ns(b, .8); if (b > 312) e *= (318 - b) / 6; tih.push(new double[] { b, JsMath.max(.05, e) }); }
                layer(tih, "rgba(78,104,92,.95)");
                /* apátság: fehér templom két toronnyal (303,5°) */
                double ax = X(303.5), ay = yOf(.92);
                g.fillStyle = "rgba(236,232,220,.95)"; g.fillRect(ax - 9, ay - 6, 18, 8); g.fillRect(ax - 9, ay - 16, 4, 12); g.fillRect(ax + 5, ay - 16, 4, 12);
                g.beginPath(); g.moveTo(ax - 10, ay - 16); g.lineTo(ax - 7, ay - 24); g.lineTo(ax - 4, ay - 16); g.moveTo(ax + 4, ay - 16); g.lineTo(ax + 7, ay - 24); g.lineTo(ax + 10, ay - 16); g.fillStyle = "rgba(170,90,70,.9)"; g.fill();
                /* Balatonfüred és a parti települések: apró világos házfoltok */
                for (int k = 0; k < 260; k++) { double b = 318 + rand() * 75, bb = b % 360; double y0 = yOf(.18 + rand() * .3); g.fillStyle = "rgba(" + Js.str(220 + rand() * 30) + "," + Js.str(215 + rand() * 30) + "," + Js.str(200 + rand() * 30) + ",.55)"; g.fillRect(X(bb), y0, 2 + rand() * 3, 2); }
                /* déli part: Zamárdi (közel, 1,5 km): fasor, házak, a strand nádasa */
                var south = new List<double[]> { new double[] { 75, .05 } };
                for (double b = 75; b <= 287; b += .2) { double e = .42 + .25 * JsMath.abs(ns(b, 1.7)) + .12 * JsMath.abs(ns(b, 5.3)); if (b < 95 || b > 270) e *= .55; e *= clamp((b - 75) / 9, .1, 1) * clamp((288 - b) / 9, .1, 1);   /* a két vége lágyan fut ki, nem „levágott sáv” */ south.push(new double[] { b, e }); }
                south.push(new double[] { 288, .05 });
                layer(south, "rgba(52,80,52,.97)");
                for (int k = 0; k < 340; k++) { double b = 90 + rand() * 180; double e = .12 + rand() * .22; g.fillStyle = rand() < .6 ? "rgba(240,236,226,.85)" : "rgba(180,70,52,.8)"; g.fillRect(X(b), yOf(e), 3 + rand() * 6, 3 + rand() * 4); }
                /* parti nádas sáv */
                { double x0 = X(75), x1 = X(287); var gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, "rgba(150,140,82,0)"); gr.addColorStop(.05, "rgba(150,140,82,.9)"); gr.addColorStop(.95, "rgba(150,140,82,.9)"); gr.addColorStop(1, "rgba(150,140,82,0)"); g.fillStyle = gr; g.fillRect(x0, yOf(.07), x1 - x0, yOf(0) - yOf(.07) + 1); }
                /* Siófok felé alacsony part, Kenese magaspart */
                layer(new List<double[]> { new double[] { 52, .04 }, new double[] { 58, .22 }, new double[] { 66, .26 }, new double[] { 74, .12 }, new double[] { 76, .04 } }, "rgba(140,150,140,.8)");
            });
        }

        public static THREE.Mesh makeShores(THREE.Object3D parent)
        {
            double R = 5200, top = 3.2 * D2R, h = R * JsMath.tan(top);
            var g = new THREE.CylinderGeometry(R, R, h + 30, 256, 1, true); g.translate(0, h / 2 - 15, 0);
            /* a henger u=0 a +x irányban; az irányszög (É=-z, K=+x) igazítása */
            var tex = shoreTexture();
            var mat = basic(new THREE.MatParams { map = tex, transparent = true, side = THREE.BackSide, depthWrite = false, fog = false });
            var m = (THREE.Mesh)mesh(g, mat, parent); m.renderOrder = -10;
            /* CylinderGeometry: u=0 a -z tengelynél (θ=0 → x=sin, z=cos)… a beállítást mérés alapján: É (b=0) → -z */
            m.rotation.y = JsMath.PI;
            m.scale.x = -1;   /* belülről nézve ne legyen tükrös */
            return m;
        }

        // ------------------------------------------------------------------ a fájl legfelső szintű utasításai (sorrendben)
        static void Load_02()
        {
            SUN = new THREE.Vector3(-.42, .52, -.74).normalize();
            FOTO_EG = new FotoEg { u = .5951, el = 47.9 * D2R, hor = new double[] { .44, .46, .53 }, zen = new double[] { .20, .34, .62 } };
            WAVES = new List<double[]> {
                new double[] { 0, 7.5, .13, .55 }, new double[] { 24, 4.6, .075, .5 }, new double[] { -31, 3.1, .045, .45 }, new double[] { 62, 11, .07, .3 }, new double[] { -70, 2.2, .025, .4 }
            };
            WIND_DIR = 135 * D2R;
        }

        // ------------------------------------------------------------------ típusok
        /// FOTO_EG = { u, el, hor, zen }.
        public sealed class FotoEg : JsObj { public double u, el; public double[] hor, zen; }
        /// makePhotoSky eredménye ({ sun, ry, mesh }).
        public sealed class PhotoSky : JsObj { public THREE.Vector3 sun; public double ry; public THREE.Mesh mesh; }
        /// makeWater opt ({ rings, seg, rmax, sun }).
        public sealed class WaterOpt : JsObj { public double? rings, seg, rmax; public THREE.Vector3 sun; }
    }
}
