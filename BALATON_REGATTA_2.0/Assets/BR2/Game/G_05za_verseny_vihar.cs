// FILE: Assets/BR2/Game/G_05za_verseny_vihar.cs
using System;
using System.Collections.Generic;
using System.Linq;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 5/ZA. ÉJSZAKAI ÉG ÉS ZIVATAR (2026. nov. 15., a tulajdonos 18:39-es kérésére: „a z éjszakai versenynél is
           el kellene egy komoly fejlesztés a látványban … Szeretnék éjszakai versenyt hátul gomolygó felhőkkel és nagy villámlásokkal a vulkánikus hegyek között
           a horizonton és dörgő eget.” – 18:43: „Legyen valósághű … élethű!”)
           • HOLDFÉNYES FELHŐK minden éjjel: lapos felhőréteg az égbolton (gomolyos szélekkel, a széllel lassan sodródva); a hold felőli peremük ezüstösen
             világít, a vékony részeken át a hold udvara dereng, a sűrűk eltakarják a csillagokat és néha a holdat is; a láthatár felé a parti települések
             meleg fénye festi alulról.
           • ZIVATARCELLÁK a láthatáron (a viharjelzés első- és másodfokán): a tanúhegyek (Badacsony, Gulács, Szent György-hegy, Csobánc) IRÁNYÁBAN, a valódi
             földrajz szerint – 3–4 tornyosuló gomolyfelhő (cumulonimbus) üllő alakú, szétterülő tetővel, sötét, lapos alappal, alatta esőfüggönnyel; a tornyok
             lassan gomolyognak, emelkednek. A hold felőli peremük ezüstös.
           • VILLÁMLÁS (másodfokon): a felhőalapból a hegyek közé csapó, cikázó, elágazó villám – 1–4 visszacsapással (felvillan, elhalványul, újra felvillan),
             a felhő belülről kivilágosodik, az égbolt a villám irányában felragyog, a VÍZEN fényes csík fut a villám felé (tükröződés), a hajók vitorlái
             egy pillanatra kivilágosodnak. A hegyek eltakarják a villám alját. Közben a felhők belsejében gyakran „lepedővillám” villódzik (csak fény, csapás nélkül).
             Elsőfokon csak a távoli felhők villódznak (hőségvillám) – mennydörgés nélkül.
           • MENNYDÖRGÉS: a villám után (a távolsággal arányos, rövidített késéssel) gördülő, mély morajlás több hullámban, közelebbi csapásnál éles reccsenéssel
             kezdve; a hang a villám irányából szól (sztereó). */
        public static StormState STORM;

        /* ---------------------------------------------------------------- csempézhető zajtextúra (R, G: fbm; B: gomolyos „billow”; A: finom) */
        public static THREE.Texture stNoiseTex()
        {
            if (STORM.nt != null) return STORM.nt; const int N = 256; var data = new byte[N * N * 4];
            float[] lat(int P, double seed) { var v = new float[P * P]; double s = seed; for (int i = 0; i < P * P; i++) { s = (s * 16807) % 2147483647; v[i] = (float)(s / 2147483647); } return v; }
            double vn(float[] L, int P, double x, double y)
            {
                double fx = x * P, fy = y * P; int ix = (int)JsMath.floor(fx), iy = (int)JsMath.floor(fy); double tx = fx - ix, ty = fy - iy, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
                double a = L[(iy % P) * P + (ix % P)], b = L[(iy % P) * P + ((ix + 1) % P)], c = L[((iy + 1) % P) * P + (ix % P)], d = L[((iy + 1) % P) * P + ((ix + 1) % P)]; return (a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy;
            }
            List<(float[] L, int P)> oct(double seed, int P0, int n) { var Ls = new List<(float[] L, int P)>(); for (int o = 0; o < n; o++) Ls.Add((lat(P0 << o, seed + o * 977), P0 << o)); return Ls; }
            var A = oct(11, 4, 5); var B = oct(4242, 4, 5); var C = oct(777, 4, 5); var D = oct(31337, 16, 3);
            for (int y = 0; y < N; y++) for (int x = 0; x < N; x++)
                {
                    double u = (double)x / N, v = (double)y / N; double r = 0, g = 0, b = 0, a = 0, w = .5, ws = 0;
                    for (int o = 0; o < 5; o++) { r += vn(A[o].L, A[o].P, u, v) * w; g += vn(B[o].L, B[o].P, u, v) * w; double q = vn(C[o].L, C[o].P, u, v); b += (1 - JsMath.abs(q * 2 - 1)) * w; ws += w; w *= .5; }
                    w = .5; double wa = 0; for (int o = 0; o < 3; o++) { a += vn(D[o].L, D[o].P, u, v) * w; wa += w; w *= .5; }
                    int i = (y * N + x) * 4; data[i] = (byte)(r / ws * 255); data[i + 1] = (byte)(g / ws * 255); data[i + 2] = (byte)JsMath.min(255, b / ws * 255); data[i + 3] = (byte)(a / wa * 255);
                }
            /* kontraszt-nyújtás csatornánként (a sokoktávos zaj közép felé tömörül) */
            for (int ch = 0; ch < 4; ch++) { double lo = 255, hi = 0; for (int i = ch; i < data.Length; i += 4) { lo = JsMath.min(lo, data[i]); hi = JsMath.max(hi, data[i]); } double k = 255 / JsMath.max(1, hi - lo); for (int i = ch; i < data.Length; i += 4) data[i] = (byte)((data[i] - lo) * k); }
            var t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
            STORM.nt = t; return t;
        }

        public const string ST_VS = "varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }";

        /* ---------------------------------------------------------------- felépítés (az éjszakai ég mellé, a vrNightBuild végén) */
        public static void vrStormBuild()
        {
            var G = NGT.G; if (G == null) return; STORM.bolts = new List<StormBolt>(); STORM.cells = new List<StormCell>(); STORM.on = false; STORM.lvl = 0; STORM.G = G;
            var nt = stNoiseTex();
            /* HOLDFÉNYES FELHŐRÉTEG */
            var cm = new THREE.ShaderMaterial(new THREE.MatParams
            {
                transparent = true, depthWrite = false, fog = false,
                uniforms = new THREE.Uniforms { ["uN"] = new THREE.Uniform(nt), ["uMoon"] = new THREE.Uniform(new THREE.Vector3(0, .22, -1).normalize()), ["uCov"] = new THREE.Uniform(.56), ["uOff"] = new THREE.Uniform(new THREE.Vector2()), ["uAx"] = new THREE.Uniform(0), ["uFl"] = new THREE.Uniform(0), ["uFlD"] = new THREE.Uniform(STORM.flDir), ["uDk"] = new THREE.Uniform(1) },
                vertexShader = ST_VS,
                fragmentShader = @"uniform sampler2D uN; uniform vec3 uMoon, uFlD; uniform float uCov, uAx, uFl, uDk; uniform vec2 uOff; varying vec3 vD;
        float cl(vec2 p, vec2 w){ return texture2D(uN, p * .23 + w).b * .62 + texture2D(uN, p * .61 - w * 1.7).r * .38; }
        void main(){ vec3 d = normalize(vD); if (d.y < -.005) discard;
          float h = d.y + .07; vec2 p = d.xz / h * .3 + uOff;
          vec2 w = (texture2D(uN, p * .09 + vec2(.13, .71)).rg - .5) * .42;
          float n = cl(p, w), c = smoothstep(uCov, uCov + .26, n) * smoothstep(-.005, .07, d.y);
          if (c < .008) discard;
          vec2 mo = normalize(uMoon.xz + 1e-4) * .05; float n2 = cl(p + mo, w);
          float lit = clamp((n - n2) * 7. + .3, 0., 1.), thin = 1. - c, md = max(dot(d, uMoon), 0.);
          vec3 col = vec3(.018, .023, .038) * uDk + vec3(.24, .27, .34) * lit * .5 * uDk + vec3(.5, .56, .68) * pow(md, 10.) * (.25 + thin * 1.3);
          float az = atan(d.x, -d.z); col += vec3(.09, .055, .022) * exp(-d.y * 10.) * (.35 + .65 * (.5 + .5 * cos(az - uAx)));
          float fd = max(dot(d, uFlD), 0.); col += vec3(.72, .78, 1.) * uFl * (pow(fd, 14.) * 1.5 + .1) * (.35 + .65 * c);
          gl_FragColor = vec4(col, c * .95);
          #include <colorspace_fragment>
        }",
                unityShader = "BR2/05za/Clouds"
            });
            W.disposables.push(cm); var cg = new THREE.SphereGeometry(3000, 48, 16, 0, TAU, 0, Math.PI * .52); STORM.clouds = mesh(cg, cm, G);
            STORM.clouds.renderOrder = -17; // BR2-TODO: az eredeti renderOrder −16.5 (tört); az egész szám miatt −17 (a sorrend −16.2 / −16 előtt megmarad)
            STORM.clouds.frustumCulled = false; STORM.cm = cm;
            /* ZIVATARCELLÁK: gömbi sáv a láthatár fölött a tanúhegyek irányában (azimut ± 0,75 rad, magasság −2°…44°) */
            {
                const int NA = 72, NE = 22; double A0 = -.75, A1 = .75, E0 = -2 * D2R, E1 = 44 * D2R, R = 2950; var pos = new List<double>(); var ae = new List<double>(); var idx = new List<int>();
                for (int j = 0; j <= NE; j++) for (int i = 0; i <= NA; i++) { double a = A0 + (A1 - A0) * i / NA, e = E0 + (E1 - E0) * JsMath.pow((double)j / NE, 1.35); pos.push(JsMath.sin(a) * JsMath.cos(e) * R, JsMath.sin(e) * R, -JsMath.cos(a) * JsMath.cos(e) * R); ae.push(a, e); }
                for (int j = 0; j < NE; j++) for (int i = 0; i < NA; i++) { int a = j * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
                var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("ae", new THREE.Float32BufferAttribute(ae, 2)); g.setIndex(idx); W.disposables.push(g);
                var sm = new THREE.ShaderMaterial(new THREE.MatParams
                {
                    transparent = true, depthWrite = false, fog = false, side = THREE.DoubleSide,
                    uniforms = new THREE.Uniforms { ["uN"] = new THREE.Uniform(nt), ["uSt"] = new THREE.Uniform((object)null), ["uT"] = new THREE.Uniform(0), ["uFP"] = new THREE.Uniform(JsArray.range(4).map((_) => new THREE.Vector4(9, 0, .1, 0))), ["uSheet"] = new THREE.Uniform(0), ["uMk"] = new THREE.Uniform(1), ["uRain"] = new THREE.Uniform(1) },
                    vertexShader = "attribute vec2 ae; varying vec2 vAE; void main(){ vAE = ae; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",
                    /* a festett felhőpanoráma (R: holdfényes világosság, G: vastagság – a belső villámfényhez, B: eső, A: fedés); lassú, felfelé kúszó torzítás = gomolygás */
                    fragmentShader = @"uniform sampler2D uN, uSt; uniform float uT, uSheet, uMk, uRain; uniform vec4 uFP[4]; varying vec2 vAE;
          void main(){ float a = vAE.x, e = vAE.y; vec2 uv = vec2((a + .75) / 1.5, (e + .034907) / .802851);
            vec2 wq = (texture2D(uN, vec2(a * 2.2, e * 2.2 - uT * .0045)).rg - .5) * vec2(.006, .012) + (texture2D(uN, vec2(a * 7.5 + uT * .0011, e * 7.5 - uT * .011)).ba - .5) * vec2(.0022, .0045);
            vec4 c = texture2D(uSt, uv + wq); float rn = texture2D(uSt, uv + vec2(wq.x * .3, -uT * .004)).b * uRain;
            float al = max(c.a, rn * .5); if (al < .01) discard;
            /* villámfény a felhő belsejében: legfeljebb négy fénypont (a csapás helye és a lepedővillámok), a vastagabb részeken erősebb */
            float glow = 0.; for (int i = 0; i < 4; i++) { vec4 F = uFP[i]; vec2 dv = vec2(a - F.x, (e - F.y) * 1.25) / F.z; glow += F.w * exp(-dot(dv, dv)); }
            vec3 col = vec3(.005, .0065, .011) + vec3(.2, .22, .29) * c.r * c.r * uMk;
            col = mix(col, vec3(.016, .019, .028), rn * .5 * (1. - c.a));
            col += vec3(.74, .79, 1.) * (glow * (.2 + 1.1 * c.g) * (.6 + .8 * c.r) + uSheet * (.04 + .25 * c.g) * c.a + glow * rn * .3);
            gl_FragColor = vec4(col, al);
            #include <colorspace_fragment>
          }",
                    unityShader = "BR2/05za/StormBand"
                });
                W.disposables.push(sm); STORM.band = new THREE.Mesh(g, sm);
                STORM.band.renderOrder = -16; // BR2-TODO: eredetileg −16.2 (tört renderOrder)
                STORM.band.frustumCulled = false; STORM.band.visible = false; G.add(STORM.band); STORM.sm = sm;
            }
            /* VILLÁMOK: két, csapásonként újraépülő szalag (fő csatorna + ágak) */
            var bm = new THREE.ShaderMaterial(new THREE.MatParams
            {
                transparent = true, depthWrite = false, blending = THREE.AdditiveBlending, fog = false, side = THREE.DoubleSide, uniforms = new THREE.Uniforms { ["uI"] = new THREE.Uniform(0) },
                vertexShader = "attribute vec2 bu; varying vec2 vU; void main(){ vU = bu; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",
                fragmentShader = "uniform float uI; varying vec2 vU; void main(){ float x = abs(vU.x), w = vU.y; float core = exp(-x * x * 26. / (w * w)), halo = exp(-x * x * 3.5) * .5 * w; gl_FragColor = vec4(vec3(.84, .89, 1.) * (core * 2.6 + halo) * uI * (.35 + .65 * w), 1.); }",
                unityShader = "BR2/05za/Bolt"
            });
            W.disposables.push(bm);
            for (int k = 0; k < 2; k++)
            {
                var g = new THREE.BufferGeometry(); const int MAXV = 2400; g.setAttribute("position", new THREE.BufferAttribute(new float[MAXV * 3], 3)); g.setAttribute("bu", new THREE.BufferAttribute(new float[MAXV * 2], 2)); g.setIndex(new THREE.BufferAttribute(new ushort[MAXV * 3], 1)); g.setDrawRange(0, 0); W.disposables.push(g);
                var m = new THREE.Mesh(g, bm.clone()); W.disposables.push(m.material); m.renderOrder = -16; m.frustumCulled = false; m.visible = false; G.add(m); STORM.bolts.push(new StormBolt { m = m, g = g, t = 9, life = 0, strokes = new List<double[]>(), a = 0, e = 0, cell = 0 });
            }
        }

        /* ---------------------------------------------------------------- egy villám alakja: középpont-eltolásos cikázás + ágak, a (azimut, magasság) síkban */
        public static void stBoltShape(StormBolt B, double a0, double eTop, double eBot, double wk = 0)
        {
            wk = or_(wk, 1.0);
            const double R = 2900; var lines = new List<(List<double[]> pts, double w)>();
            List<double[]> zig(double a, double e, double a2, double e2, int depth, double dis)
            {
                var Pz = new List<double[]> { new[] { a, e }, new[] { a2, e2 } };
                for (int d = 0; d < depth; d++) { var Q = new List<double[]>(); for (int i = 0; i < Pz.Count - 1; i++) { var p = Pz[i]; var q = Pz[i + 1]; double L = JsMath.hypot(q[0] - p[0], q[1] - p[1]); Q.push(p, new[] { (p[0] + q[0]) / 2 + (JsMath.random() - .5) * L * dis, (p[1] + q[1]) / 2 + (JsMath.random() - .5) * L * dis * .25 }); } Q.push(Pz[Pz.Count - 1]); Pz = Q; }
                return Pz;
            }
            var main = zig(a0, eTop, a0 + (JsMath.random() - .5) * .05, eBot, 7, .62); lines.Add((main, 1));
            int nb = 2 + (int)(JsMath.random() * 4);
            for (int k = 0; k < nb; k++)
            {
                int i = 8 + (int)(JsMath.random() * (main.Count * .55)); var p = main[Math.Min(i, main.Count - 2)]; double len = (p[1] - eBot) * (.25 + JsMath.random() * .4), dir = JsMath.random() < .5 ? -1 : 1;
                var br = zig(p[0], p[1], p[0] + dir * len * (.5 + JsMath.random() * .9), p[1] - len, 5, .7); lines.Add((br, .42 + JsMath.random() * .2));
                if (JsMath.random() < .5) { int j = 3 + (int)(JsMath.random() * (br.Count * .5)); var q = br[Math.Min(j, br.Count - 2)]; double l2 = len * .45; lines.Add((zig(q[0], q[1], q[0] + dir * l2 * .8, q[1] - l2, 4, .7), .25)); }
            }
            float[] P = B.g.attributes.position.array, U = B.g.attributes.get("bu").array, I = B.g.index.array; int v = 0, ii = 0;
            double[] dir3(double a, double e, double[] o) { o[0] = JsMath.sin(a) * JsMath.cos(e) * R; o[1] = JsMath.sin(e) * R; o[2] = -JsMath.cos(a) * JsMath.cos(e) * R; return o; }
            var o3 = new double[] { 0, 0, 0 };
            foreach (var (pts, w) in lines)
            {
                double W0 = .011 * wk * (.45 + .55 * w); if (v + pts.Count * 2 > 2400) break; int v0 = v;
                for (int i = 0; i < pts.Count; i++)
                {
                    var p = pts[Math.Max(0, i - 1)]; var q = pts[Math.Min(pts.Count - 1, i + 1)]; double ta = q[0] - p[0], te = q[1] - p[1], L = or_(JsMath.hypot(ta, te), 1.0), na = -te / L, ne = ta / L, taper = 1 - .55 * i / pts.Count;
                    double ww = W0 * taper * (ReferenceEquals(pts, lines[0].pts) ? 1 : 1); dir3(pts[i][0] + na * ww, pts[i][1] + ne * ww, o3); P.set(o3, v * 3); U[v * 2] = 1; U[v * 2 + 1] = (float)w; v++; dir3(pts[i][0] - na * ww, pts[i][1] - ne * ww, o3); P.set(o3, v * 3); U[v * 2] = -1; U[v * 2 + 1] = (float)w; v++;
                }
                for (int i = 0; i < pts.Count - 1; i++) { int a = v0 + i * 2; I[ii++] = a; I[ii++] = a + 1; I[ii++] = a + 2; I[ii++] = a + 1; I[ii++] = a + 3; I[ii++] = a + 2; }
            }
            B.g.attributes.position.needsUpdate = true; B.g.attributes.get("bu").needsUpdate = true; B.g.index.needsUpdate = true; B.g.setDrawRange(0, ii); B.g.computeBoundingSphere();
        }

        /* ---------------------------------------------------------------- be- és kikapcsolás a futam elején (vrNightSet hívja) */
        public static void vrStormSet(bool on, VrCourse C)
        {
            var S = VRR; if (STORM.clouds == null) return; double lvl = on ? or_(NGT.storm, 0.0) : 0; STORM.on = on; STORM.lvl = lvl;
            STORM.clouds.visible = on; STORM.cm.uniforms["uCov"].f = lvl == 2 ? .47 : lvl == 1 ? .52 : .58; STORM.cm.uniforms["uMoon"].v3.copy(NGT.moonDir ?? STORM.cm.uniforms["uMoon"].v3);
            STORM.cm.uniforms["uAx"].f = JsMath.atan2(C.u[0], -C.u[1]); STORM.cm.uniforms["uDk"].f = lvl == 2 ? .8 : 1;
            STORM.band.visible = on && lvl > 0; STORM.bolts.forEach((b) => { b.m.visible = false; b.life = 0; }); STORM.fl = 0; STORM.next = 2.5 + JsMath.random() * 3; STORM.sheetN = 1 + JsMath.random() * 2;
            if (!STORM.band.visible) return;
            /* a cellák a tanúhegyek irányában (a valódi földrajz szerint, a helyszínről nézve) */
            double az = JsMath.atan2(-C.u[0], C.u[1]);
            try
            {
                double b00 = S.balC != null ? S.balC[0] : 0, b01 = S.balC != null ? S.balC[1] : 0;
                var re = new RegExp("Badacsony|Gulács|György|Csobánc|Tóti");
                var pk = balPeaks().filter((p) => re.test(or_(p.n, ""))); var ps = pk.Count > 0 ? pk : balPeaks(); double sx = 0, sz = 0; ps.forEach((p) => { sx += p.x; sz += p.z; }); sx /= ps.Count; sz /= ps.Count; // BR2-TODO: a JS p.name tartalék-mezője a BalPeak-ben nem létezik (mindig undefined volt)
                if (JsMath.hypot(sx - b00, sz - b01) > 3000) az = JsMath.atan2(sx - b00, -(sz - b01));
            }
            catch (Exception) { }
            STORM.az = az; STORM.band.rotation.y = -az;   /* a sáv helyi −z tengelye az azimut felé (+y körüli forgás: a = −forgás) */
            int n = lvl == 2 ? 4 : 3; STORM.cells = new List<StormCell>();
            for (int i = 0; i < 4; i++)
            {
                bool on2 = i < n; double a = (i - (n - 1) / 2.0) * (lvl == 2 ? .28 : .3) + (JsMath.random() - .5) * .08, w = .11 + JsMath.random() * .07, top = (lvl == 2 ? .28 : .19) + JsMath.random() * (lvl == 2 ? .14 : .08);
                STORM.cells.push(new StormCell { a = a, w = w, top = top, on = on2, f = 0, fT = 0 });
            }
            STORM.sm.uniforms["uRain"].f = lvl == 2 ? 1 : .55;
            /* a hold a vihartól balra vagy jobbra áll? – onnan kapják a tornyok a fényt */
            double lx = 0; try { var md = NGT.moonDir; double maz = JsMath.atan2(md.x, -md.z); lx = clamp(wrapA(maz - az) * 1.5, -1, 1); STORM.sm.uniforms["uMk"].f = .55 + .45 * clamp(1 - JsMath.abs(wrapA(maz - az)) / 2.5, 0, 1); } catch (Exception) { }
            try { if (STORM.sm.uniforms["uSt"].value != null) STORM.sm.uniforms["uSt"].t.dispose(); STORM.sm.uniforms["uSt"].value = stStormTex(STORM.cells.filter((qq) => qq.on), lx, lvl); } catch (Exception e) { console.warn("viharfelhő", e); STORM.band.visible = false; }
        }

        /* ---------------------------------------------------------------- a zivatarcellák festése (egyszer, a futam elején): több száz árnyalt gomoly-„karfiol”, lapos alap, üllő, esőfüggöny
           A vászon: x = azimut (−0,75 … +0,75 rad, 2048 px), y = magasság (−2° … 44°, 512 px; a két irány eltérő felbontását az ellipszisek kiegyenlítik). */
        public static THREE.Texture stStormTex(List<StormCell> cells, double lx, double lvl)
        {
            const int Wd = 2048, Hd = 512; double A0 = -.75, E0 = -2 * D2R, E1 = 44 * D2R, kx = Wd / 1.5, ky = Hd / (E1 - E0);
            double X(double a) => (a - A0) * kx; double Y(double e) => Hd - (e - E0) * ky;
            HtmlElement mk() { var c = document.createElement("canvas"); c.width = Wd; c.height = Hd; return c; }
            var cL = mk(); var cT = mk(); var cR = mk(); var gL = cL.getContext("2d"); var gT = cT.getContext("2d"); var gR = cR.getContext("2d");
            double sd = 1234 + (int)(JsMath.random() * 1e6); double rnd() => (sd = (sd * 16807) % 2147483647) / 2147483647;
            /* egy gomoly: lágy szélű ellipszis (szögben kerek, kissé lapos), a fény felől világosabb közepű – sötét perem NINCS, így a gomolyok összeolvadnak;
               a vastagság-vásznon halvány, összeadódó folt (a belső villámfényhez) */
            int tk = 0;
            void puff(double a, double e, double r, double lit, double sq = 0)
            {
                double x = X(a), y = Y(e), rx = r * kx, ry = r * ky * or_(sq, .86); if (rx < .8 || y < -ry || y > Hd + ry) return;
                double L1 = clamp(lit, 0, 1); string c(double k) => Js.str(JsMath.round(255 * clamp(L1 * k, 0, 1))); double ox = x + lx * rx * .3, oy = y - ry * .35; var gr = gL.createRadialGradient(ox, oy, rx * .04, x, y, rx);
                gr.addColorStop(0, $"rgba({c(1.18)},{c(1.18)},{c(1.18)},1)"); gr.addColorStop(.62, $"rgba({c(.9)},{c(.9)},{c(.9)},.96)"); gr.addColorStop(.84, $"rgba({c(.78)},{c(.78)},{c(.78)},.6)"); gr.addColorStop(1, $"rgba({c(.72)},{c(.72)},{c(.72)},0)");
                gL.save(); gL.translate(x, y); gL.scale(1, ry / rx); gL.translate(-x, -y); gL.fillStyle = gr; gL.beginPath(); gL.arc(x, y, rx, 0, TAU); gL.fill(); gL.restore();
                if ((tk++ & 1) == 0) { var gt = gT.createRadialGradient(x, y, 0, x, y, rx * 1.4); gt.addColorStop(0, "rgba(255,255,255,.2)"); gt.addColorStop(1, "rgba(255,255,255,0)"); gT.save(); gT.translate(x, y); gT.scale(1, ry / rx); gT.translate(-x, -y); gT.fillStyle = gt; gT.beginPath(); gT.arc(x, y, rx * 1.4, 0, TAU); gT.fill(); gT.restore(); }
            }
            gT.globalCompositeOperation = "lighter";
            double eb = 5.6 * D2R;   /* a felhőalap ~5,6° magasan (kb. 1,5 km 15 km-ről) – alatta az esőfüggöny és a villámok */
            /* közös, lapos, sötét alap-sáv (polcfelhő) a cellák alatt */
            double aMin = JsMath.min(cells.map((q) => q.a - q.w * 1.5).ToArray()), aMax = JsMath.max(cells.map((q) => q.a + q.w * 1.5).ToArray());
            for (int k = 0; k < 560; k++) { double a = aMin + rnd() * (aMax - aMin), e = eb - .3 * D2R + JsMath.pow(rnd(), 1.6) * 3.6 * D2R, r = .009 + rnd() * .017; puff(a, e, r, .045 + rnd() * .05, .5); }
            /* a cellák hátulról előre: a hátsók (magasabbak) előbb, így az elülsők karfiolja rájuk borul */
            cells.slice().sort((p1, p2) => p2.top - p1.top).forEach((q) =>
            {
                int ci = cells.indexOf(q); double T = q.top, W0 = q.w;
                /* a torony teste: alulról felfelé; a szélessége középtájon a legnagyobb, fölfelé szűkül; a teteje kerekded */
                int n = (int)JsMath.round(1100 * (W0 / .16) * (T / .32));
                for (int k = 0; k < n; k++)
                {
                    double u = JsMath.pow(rnd(), .9), e = eb + u * (T * .9 - eb), prof = .7 + .3 * JsMath.sin(Math.PI * JsMath.min(1, u * 1.25 + .05)), hw = W0 * prof * (u > .8 ? JsMath.sqrt(JsMath.max(0, 1 - (u - .8) / .25)) : 1);
                    double a = q.a + (rnd() * 2 - 1) * hw, r = W0 * (.07 + rnd() * .11) * (1.1 - u * .35), edge = JsMath.abs(a - q.a) / JsMath.max(hw, 1e-3);
                    double lit = .07 + .3 * JsMath.pow(u, 1.6) + .22 * clamp(lx * (a - q.a) / JsMath.max(hw, 1e-3), 0, 1) * (.3 + .7 * u) + .08 * edge * u + .05 * rnd(); puff(a, e, r, lit);
                }
                /* karfiol-korona: kerek dudorok a tetején (a hold felőli oldaluk ezüstös) */
                for (int k = 0; k < 90; k++) { double a = q.a + (rnd() * 2 - 1) * W0 * .55, e = T * (.84 + rnd() * .12), r = W0 * (.08 + rnd() * .12); puff(a, e, r, .38 + .3 * rnd() + .18 * lx * JsMath.sign(a - q.a), .9); }
                /* üllő: szétterülő, lapos, rostos réteg a tetején (egyik oldalra jobban elnyúlik) */
                if (T > .24)
                {
                    double dw = (ci % 2 != 0 ? -1 : 1) * (.5 + rnd() * .6), span = W0 * (2.3 + rnd() * 1.4);
                    for (int k = 0; k < 260; k++)
                    {
                        double t2 = rnd(), a = q.a + (t2 * 2 - 1 + dw * t2 * t2) * span * .55, e = T * (.92 + rnd() * .09) - JsMath.pow(JsMath.abs(a - q.a) / span, 2) * T * .05, r = W0 * (.06 + rnd() * .09) * (1 - .35 * t2);
                        puff(a, e, r, .32 + .3 * rnd(), .3);
                    }
                }
                /* esőfüggöny: ferde, rojtos csíkok az alap alatt */
                gR.save(); for (int k = 0; k < 260; k++)
                {
                    double a = q.a + (rnd() * 2 - 1) * W0 * .75, x = X(a), y0 = Y(eb + .3 * D2R), y1 = Y(-1.6 * D2R), sl = (rnd() - .3) * 26, wv = 2 + rnd() * 9;
                    var g2 = gR.createLinearGradient(x, y0, x + sl, y1); g2.addColorStop(0, $"rgba(0,0,255,{Js.str(.12 + rnd() * .3)})"); g2.addColorStop(1, "rgba(0,0,255,0)"); gR.strokeStyle = g2; gR.lineWidth = wv; gR.beginPath(); gR.moveTo(x, y0); gR.lineTo(x + sl, y1); gR.stroke();
                }
                gR.restore();
            });
            /* egyesítés egy RGBA textúrába */
            byte[] Lp = gL.getImageData(0, 0, Wd, Hd).data, Tt = gT.getImageData(0, 0, Wd, Hd).data, Rr = gR.getImageData(0, 0, Wd, Hd).data; var @out = new byte[Wd * Hd * 4];
            for (int y = 0; y < Hd; y++)
            {
                int yo = (Hd - 1 - y) * Wd; for (int x = 0; x < Wd; x++)
                {
                    int i = (y * Wd + x) * 4, o = (yo + x) * 4; double a = Lp[i + 3] / 255.0;
                    @out[o] = a > 0 ? Lp[i] : (byte)0; _ = a; @out[o + 1] = (byte)JsMath.min(255, Tt[i] * 1.2); @out[o + 2] = Rr[i + 3]; @out[o + 3] = Lp[i + 3];
                }
            }
            var t = new THREE.DataTexture(@out, Wd, Hd, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; W.disposables.push(t);
            return t;
        }

        /* ---------------------------------------------------------------- mennydörgés: gördülő, mély morajlás (és közeli csapásnál reccsenés) a villám irányából */
        public static void stThunder(double delay, double pan, double gain, bool crack)
        {
            try
            {
                var a = T.ac(); if (a == null) return; double t0 = a.currentTime + delay; AudioNode @out = T.outBus; var p = a.createStereoPanner(); if (p != null) { p.pan.value = clamp(pan, -.9, .9); p.connect(@out); }
                AudioNode dst = (AudioNode)p ?? @out; double dur = 5 + JsMath.random() * 3;
                // BR2-TODO: a JS T.noiseBuf(hossz) függvény; a rétegben közös 2 s-os puffer (a lejátszás ugyanúgy a start/stop szerint ér véget)
                var src = a.createBufferSource(); src.buffer = T.noiseBuf; var lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 150 + JsMath.random() * 60; lp.Q.value = .7;
                var lp2 = a.createBiquadFilter(); lp2.type = "lowpass"; lp2.frequency.value = 380; var g = a.createGain(); g.gain.setValueAtTime(.0001, t0);
                double t = t0 + .05; g.gain.linearRampToValueAtTime(gain * .55, t + .25); int peaks = 3 + (int)(JsMath.random() * 4);
                for (int k = 0; k < peaks; k++) { t += .25 + JsMath.random() * .8; g.gain.linearRampToValueAtTime(gain * (.25 + JsMath.random() * .75) * (1 - (double)k / (peaks + 2)), t); t += .1 + JsMath.random() * .3; g.gain.linearRampToValueAtTime(gain * (.12 + JsMath.random() * .2), t); }
                g.gain.exponentialRampToValueAtTime(.0001, JsMath.max(t + .5, t0 + dur)); src.connect(lp).connect(lp2).connect(g).connect(dst); src.start(t0); src.stop(t0 + dur + .4);
                /* a moraj alja: nagyon mély, lassú hullámzás */
                var sub = a.createBufferSource(); sub.buffer = T.noiseBuf; var sl = a.createBiquadFilter(); sl.type = "lowpass"; sl.frequency.value = 70; var sg = a.createGain(); sg.gain.setValueAtTime(.0001, t0); sg.gain.linearRampToValueAtTime(gain * .9, t0 + .6); sg.gain.exponentialRampToValueAtTime(.0001, t0 + dur * .9); sub.connect(sl).connect(sg).connect(dst); sub.start(t0); sub.stop(t0 + dur);
                if (crack) { var c = a.createBufferSource(); c.buffer = T.noiseBuf; var bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 900 + JsMath.random() * 900; bp.Q.value = .6; var cg = a.createGain(); cg.gain.setValueAtTime(.0001, t0); cg.gain.linearRampToValueAtTime(gain * .7, t0 + .02); cg.gain.exponentialRampToValueAtTime(.0001, t0 + .55); c.connect(bp).connect(cg).connect(dst); c.start(t0); c.stop(t0 + .7); }
            }
            catch (Exception) { }
        }

        public static readonly THREE.Vector3 _stv = new THREE.Vector3(), _stf = new THREE.Vector3(), _str = new THREE.Vector3();
        public static readonly THREE.Quaternion _stq = new THREE.Quaternion();

        /* ---------------------------------------------------------------- képkockánként (vrNightTick hívja) */
        public static void vrStormTick(double dt, THREE.Uniforms U)
        {
            if (!STORM.on || STORM.clouds == null) return; var S = VRR; double t = W.t;
            /* a felhők a széllel sodródnak (a felhőréteg sík-vetületében) */
            { var o = STORM.cm.uniforms["uOff"].v2; double wf = S.wf != null ? (double)S.wf : (S.C != null ? S.C.wf : 0), kd = dt * .0035; o.x += -JsMath.sin(wf) * kd; o.y += JsMath.cos(wf) * kd; }
            if (!STORM.band.visible) return;
            STORM.sm.uniforms["uT"].f = t;
            /* lepedővillám a felhők belsejében (első- és másodfokon) */
            STORM.sheetN -= dt; if (STORM.sheetN <= 0) { STORM.sheetN = (STORM.lvl == 2 ? 1.2 : 3) + JsMath.random() * (STORM.lvl == 2 ? 3.5 : 6); var c = STORM.cells.filter((qq) => qq.on); var q = c.Count > 0 ? c[(int)(JsMath.random() * c.Count)] : null; if (q != null) { q.f = JsMath.max(q.f, .5 + JsMath.random() * .6); q.fT = .08 + JsMath.random() * .25; } }
            /* villámcsapás (másodfokon) */
            if (STORM.lvl == 2)
            {
                STORM.next -= dt; if (STORM.next <= 0)
                {
                    STORM.next = 3.5 + JsMath.random() * 8 + (JsMath.random() < .2 ? -2.5 : 0);
                    var B = STORM.bolts.find((b) => b.life <= 0) ?? (STORM.bolts.Count > 0 ? STORM.bolts[0] : null); var c = STORM.cells.filter((qq) => qq.on); var q = c.Count > 0 ? c[(int)(JsMath.random() * c.Count)] : null;
                    /* minden ötödik csapás közelebbi (de a pályán túli): magasabbról, vastagabban, hamar jön a reccsenő dörgés */
                    bool near = JsMath.random() < .2;
                    if (B != null && q != null)
                    {
                        double a = q.a + (JsMath.random() - .5) * q.w * 1.2, eTop = (near ? 9.5 + JsMath.random() * 3.5 : 6.2 + JsMath.random() * 1.8) * D2R; stBoltShape(B, a, eTop, -.012, near ? 1.7 : 1); B.eTop = eTop;
                        B.m.rotation.y = STORM.band.rotation.y; B.a = a; B.cell = STORM.cells.indexOf(q); B.t = 0; B.life = 1; int ns = 1 + (int)(JsMath.random() * 4); B.strokes = new List<double[]>(); double ts = 0; for (int kk = 0; kk < ns; kk++) { B.strokes.push(new[] { ts, kk != 0 ? .55 + JsMath.random() * .45 : 1 }); ts += .06 + JsMath.random() * .14; }
                        B.dur = ts + .35;
                        /* a villám iránya (tó-irányokban) a víz tükröződéséhez és a felhők, az ég kivilágításához */
                        double az = STORM.az + a; STORM.flDir.set(JsMath.sin(az) * JsMath.cos(.03), JsMath.sin(.03), -JsMath.cos(az) * JsMath.cos(.03));
                        /* mennydörgés: a villám iránya a fejhez képest → sztereó */
                        double pan = 0; try { var cam = T.camObj; cam.getWorldQuaternion(_stq); _stf.set(0, 0, -1).applyQuaternion(_stq); _str.set(1, 0, 0).applyQuaternion(_stq); S.far.getWorldQuaternion(_stq); _stv.copy(STORM.flDir).applyQuaternion(_stq); pan = _stv.dot(_str) / JsMath.max(.2, JsMath.hypot(_stv.dot(_str), _stv.dot(_stf))); } catch (Exception) { }
                        double dly = near ? 1.1 + JsMath.random() * 1.2 : 3 + JsMath.random() * 5; stThunder(dly, pan, near ? .6 : clamp(.48 - dly * .03, .22, .42), near || dly < 3.6);
                    }
                }
            }
            /* a csapások fénygörbéje */
            double fl = 0; STORM.bolts.forEach((B) =>
            {
                if (B.life <= 0) { B.m.visible = false; return; }
                B.t += dt; double I = 0; B.strokes.forEach((sk) => { double u = B.t - sk[0]; if (u >= 0) I += sk[1] * (u < .03 ? 1 : JsMath.exp(-(u - .03) * 18)); }); I *= (.8 + .2 * JsMath.sin(B.t * 90));
                B.m.visible = I > .03; B.m.material.uniforms["uI"].f = JsMath.min(1.8, I); fl = JsMath.max(fl, I); if (B.t > B.dur) { B.life = 0; B.m.visible = false; }
            });
            /* fénypontok a felhőben: a villám csatornájának felső vége (a csapás erejével) + a lepedővillámok helyei */
            var FP = STORM.sm.uniforms["uFP"].Get<List<THREE.Vector4>>(); double sheet = 0; int k = 0;
            STORM.bolts.forEach((B) => { if (k < 4 && B.life > 0) { double I = B.m.material.uniforms["uI"].f; FP[k++].set(B.a, or_(B.eTop, .08) + .05, .07 + .03 * JsMath.random(), JsMath.min(1.4, I * .9 + .25)); } });
            STORM.cells.forEach((q) =>
            {
                if (q.fT > 0) { q.fT -= dt; q.f = JsMath.max(q.f, .35 + .35 * JsMath.sin(t * 70 + q.a * 9)); } else q.f = JsMath.max(0, q.f - dt * 6);
                if (q.f > .02 && k < 4) { if (q.fp == null || q.fT > 0 && JsMath.random() < .08) q.fp = new[] { q.a + (JsMath.random() - .5) * q.w * 1.2, (5.5 + JsMath.random() * 14) * D2R, .05 + JsMath.random() * .07 }; FP[k++].set(q.fp[0], q.fp[1], q.fp[2], q.f); }
                sheet = JsMath.max(sheet, q.f * .3);
            });
            for (; k < 4; k++) FP[k].w = 0;
            STORM.sm.uniforms["uSheet"].f = sheet; STORM.fl = JsMath.max(fl, sheet * .6);
            /* az égbolt, a felhők, a víz és a hajók kivilágosodása */
            double F = STORM.fl; STORM.cm.uniforms["uFl"].f = F; STORM.cm.uniforms["uFlD"].value = STORM.flDir;
            if (U != null) { U["uFlD"].v3.copy(STORM.flDir); U["uFlC"].c.setRGB(.7, .76, 1).multiplyScalar(fl * 1.1 + sheet * .25); U["uLight"].f = .2 + F * .55; }
            if (S.lights != null) { S.lights.hemi.intensity = .09 + F * .5; }
        }

        /* ---------------------------------------------------------------- 2026-11-15: a versenytársak és a horgonyzó hajók fényeinek TÜKÖRCSÍKJA a vízen (színes, remegő, a néző felé
           elnyúló csík a lámpa alatt – mint a valóságban a hullámos víztükrön). Egyetlen rajzolás az összes fényre; a hullámok csúcsai helyenként megtörik. */
        public static readonly THREE.Vector3 _nrP = new THREE.Vector3(), _nrC = new THREE.Vector3();
        public static readonly THREE.Color _nrCol = new THREE.Color();

        public static void vrNavReflTick()
        {
            var S = VRR; if (!NGT.on || NGT.nav == null || S.env == null) { if (NGT.nrMesh != null) NGT.nrMesh.visible = false; return; }
            const int MAX = 72;
            var par = NGT.GE ?? S.env; if (NGT.nrMesh == null || NGT.nrMesh.parent != par)
            {
                var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new float[MAX * 12], 3)); g.setAttribute("color", new THREE.BufferAttribute(new float[MAX * 12], 3)); g.setAttribute("uv", new THREE.BufferAttribute(new float[MAX * 8], 2));
                var I = new ushort[MAX * 6]; for (int i = 0; i < MAX; i++) { var six = new[] { i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3 }; for (int j = 0; j < 6; j++) I[i * 6 + j] = (ushort)six[j]; }
                g.setIndex(new THREE.BufferAttribute(I, 1)); W.disposables.push(g);
                var m = new THREE.ShaderMaterial(new THREE.MatParams
                {
                    transparent = true, depthWrite = false, blending = THREE.AdditiveBlending, side = THREE.DoubleSide, polygonOffset = true, polygonOffsetFactor = -4, polygonOffsetUnits = -4, uniforms = new THREE.Uniforms { ["uT"] = new THREE.Uniform(0) },
                    vertexShader = "attribute vec3 color; varying vec3 vC; varying vec2 vU; varying float vX; void main(){ vC = color; vU = uv; vX = position.x * .13 + position.z * .17; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
                    fragmentShader = "uniform float uT; varying vec3 vC; varying vec2 vU; varying float vX; void main(){ float y = vU.y, x = abs(vU.x - .5) * 2.; float br = sin(y * 46. - uT * 2.6 + vX) * .5 + .5; br = mix(br, sin(y * 17. + uT * 1.9 + vX * 2.3) * .5 + .5, .45); float a = pow(1. - y, 1.4) * (1. - x * x) * (.25 + .75 * smoothstep(.35, .7, br)); gl_FragColor = vec4(vC * a, 1.); }",
                    unityShader = "BR2/05za/NavRefl"
                });
                W.disposables.push(m); NGT.nrMesh = new THREE.Mesh(g, m); NGT.nrMesh.frustumCulled = false; NGT.nrMesh.renderOrder = 2; NGT.nrMesh.userData["night"] = 1.0; NGT.nrMesh.userData["noMerge"] = 1.0; par.add(NGT.nrMesh); NGT.nrM = m;
            }
            var M = NGT.nrMesh; float[] P = M.geometry.attributes.position.array, C = M.geometry.attributes.color.array, U = M.geometry.attributes.uv.array; M.visible = true; NGT.nrM.uniforms["uT"].f = W.t;
            T.camObj.getWorldPosition(_nrC); S.env.worldToLocal(_nrC);
            int q = 0;
            foreach (var n in NGT.nav)
            {
                if (n.kind != "big" && n.kind != "small" && n.kind != "anchor") continue; if (n.g.visible == false) continue;
                foreach (var l in n.L)
                {
                    if (q >= MAX) break; if (!l.s.visible || !Js.truthy(l.col)) continue;
                    l.s.getWorldPosition(_nrP); S.env.worldToLocal(_nrP); double dx = _nrC.x - _nrP.x, dz = _nrC.z - _nrP.z, d = JsMath.hypot(dx, dz); if (d < 4 || d > 1800) continue;
                    double ux = dx / d, uz = dz / d, px = -uz, pz = ux, L = clamp(d * .22 + 3, 4, 70), w = clamp(.16 + d * .003, .18, 3.6), y = JsMath.max(rwHeight(_nrP.x, _nrP.z), rwHeight(_nrP.x + ux * L * .5, _nrP.z + uz * L * .5)) + .3, k = clamp(1.2 - d / 1600, .4, 1.1);
                    P.set(new double[] { _nrP.x + px * w, y, _nrP.z + pz * w, _nrP.x - px * w, y, _nrP.z - pz * w, _nrP.x - px * w * 1.8 + ux * L, y, _nrP.z - pz * w * 1.8 + uz * L, _nrP.x + px * w * 1.8 + ux * L, y, _nrP.z + pz * w * 1.8 + uz * L }, q * 12);
                    _nrCol.set(l.col); double a = .8 * k; for (int v = 0; v < 4; v++) C.set(new double[] { _nrCol.r * a, _nrCol.g * a, _nrCol.b * a }, q * 12 + v * 3);
                    U.set(new double[] { 0, 0, 1, 0, 1, 1, 0, 1 }, q * 8); q++;
                }
            }
            M.geometry.setDrawRange(0, q * 6); M.geometry.attributes.position.needsUpdate = true; M.geometry.attributes.color.needsUpdate = true; M.geometry.attributes.uv.needsUpdate = true;
        }

        /* ---------------------------------------------------------------- 2026-11-15: az A-Frame alapfényei (szórt 1,0 + irányított 0,6) éjjel is égtek – a vitorlák, a legénység, a zászlók
           ezért éjjel is nappali fényben, telített színekkel látszottak. Éjjel visszavesszük őket; a fényt a HOLD adja (irányított, ezüstös, a hold felől),
           így a vitorla holdfelőli oldala világos, a másik sötét – mint a valóságban. Nappal minden marad a régiben. */
        public static void vrNightDefLights(bool on)
        {
            try
            {
                document.querySelectorAll("[data-aframe-default-light]").forEach((el) =>
                {
                    // BR2-TODO (2D felület): Unity-ben nincsenek A-Frame alapfények (el.getObject3D("light") nincs); az eredeti logika:
                    // if (L.userData.dayI == null) L.userData.dayI = L.intensity; L.intensity = on ? L.userData.dayI * (L.isAmbientLight ? .2 : .08) : L.userData.dayI;
                });
            }
            catch (Exception) { }
            var Ls = VRR.lights; if (on && Ls != null) { Ls.sun.intensity = .55; Ls.hemi.intensity = .09; }
        }

        public static void Load_05za()
        {
            STORM = new StormState { on = false, lvl = 0, bolts = new List<StormBolt>(), next = 3, sheetN = 1.5, cells = new List<StormCell>(), fl = 0, flDir = new THREE.Vector3(0, .05, -1) }; W._storm = STORM;   /* (tesztekhez) */
        }

        public sealed class StormState : JsObj
        {
            public bool on; public double lvl; public List<StormBolt> bolts; public double next, sheetN; public List<StormCell> cells; public double fl; public THREE.Vector3 flDir;
            public THREE.Texture nt; public THREE.Object3D G; public THREE.Mesh clouds, band; public THREE.Material cm, sm; public double az;
        }
        public sealed class StormBolt : JsObj
        {
            public THREE.Mesh m; public THREE.BufferGeometry g; public double t, life; public List<double[]> strokes; public double a, e; public int cell; public double eTop, dur;
        }
        public sealed class StormCell : JsObj
        {
            public double a, w, top; public bool on; public double f, fT; public double[] fp;
        }
    }
}
