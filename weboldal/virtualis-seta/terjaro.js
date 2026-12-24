/* ============================================================================================================
   ZEPHYR TÉRJÁRÓ – valódi térbeli átsétálás a 360°-os képek között (2026-12-23)

   Mit csinál: minden 360°-os képhez tartozik egy mélységtérkép (melyik képpont milyen messze van). Ebből a kép
   nem lapos gömb, hanem valódi térbeli felület: a szoba falai, bútorai a helyükön állnak. Helyszínváltáskor a
   kamera ténylegesen végigmegy a térben az egyik fotóhelytől a másikig, közben a két kép egymásba úszik.
   Nyugalomban a megszokott, teljes felbontású gömbkép látszik – a térbeli felület csak séta közben rajzolódik.

   Adatok: ter/ter.json (helyek, irányok, távolságok) és ter/<csoport>.webp (mélységtérképek).
   Készítésük: forras/terjaro/ (OLVASS-EL.md). Ha az adatok nem töltődnek be, a bejárás a régi áttűnéssel működik.

   A fő programmal (index.html) az indit(K) kapcsolaton át beszél; VR-ben nem fut.
   ============================================================================================================ */
(function () {
  "use strict";
  const VER = "?v=" + (((document.currentScript || {}).src || "").split("?v=")[1] || "0");   /* az adatfájlok változata a programéval együtt jár (forras/tools/foglalo_verzio.py) */
  const PI2 = Math.PI * 2;
  let W = 1024, H = 512, GW = 1024, GH = 512;      /* a mélységtérkép és a térbeli rács felbontása */
  let K = null, T = null, AD = null;
  const wrap = (a) => { a = (a + Math.PI) % PI2; return (a < 0 ? a + PI2 : a) - Math.PI; };
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const smooth = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const ss = (a, b, x) => smooth((x - a) / (b - a));

  /* ---------- Adatok: helyek, élek, mélységtérképek ---------- */
  /* hely → [{to, q, t, len, ok, via, ugro, kozep, szin}] – q, t: a szomszéd tájolása és helye a hely saját terében; via: közbenső pont (a lépcső teteje,
     egy ajtónyílás); ugro: nagyon távoli kinti képek – az utat lerövidítjük, és középen egyenletesen átúsztatunk; kozep: hol legyen az áttűnés közepe az úton
     (pl. egy csukott ajtónál); szin: a két fotó fényerő-különbsége, hogy az átmenet ne legyen foltos */
  const szomszed = new Map(), UGRO = 2.8;
  const csomagok = new Map(), melyek = new Map();
  function adatok(j) {
    AD = j; szomszed.clear(); W = j.W; H = j.H; const f = K.telefon() ? 2 : 1; GW = W / f; GH = H / f;   /* telefonon, táblagépen fele olyan sűrű rács */
    j.e.forEach(([a, b, hol, all, ok, vp, kp, sz]) => {
      const q = new T.Quaternion(...all).normalize(), t = new T.Vector3(...hol), via = vp ? new T.Vector3(...vp) : null, len = via ? via.length() + via.distanceTo(t) : t.length();
      const qi = q.clone().invert(), ti = t.clone().negate().applyQuaternion(qi), ugro = ok === 3, szin = new T.Vector3(...(sz || [0, 0, 0])).multiplyScalar(.01);
      (szomszed.get(a) || szomszed.set(a, []).get(a)).push({ to: b, q, t, len, ok: !!ok, ugro, via, kozep: kp || 0, szin });
      (szomszed.get(b) || szomszed.set(b, []).get(b)).push({ to: a, q: qi, t: ti, len, ok: !!ok, ugro, via: via && via.clone().sub(t).applyQuaternion(qi), kozep: kp ? 1 - kp : 0, szin: szin.clone().negate() });
    });
  }
  /* ugyanarról a pontról készült két kép (pl. az emeleti folyosón): ennél közelebbi szomszéd lépésnek nem számít, a szomszédai a mieink is */
  const IKER = .35;
  /* átmenő hely: séta közben végigmegyünk rajta (lépcsőpihenő), de önálló állomásként nem szerepel */
  const atmeno = (id) => !!(AD && AD.h[id] && AD.h[id].at), jarhato = (id) => K.lathato(id) || atmeno(id);
  function csomag(cs) {
    if (csomagok.has(cs)) return csomagok.get(cs);
    const p = (async () => {
      const r = await fetch(K.alap + AD.cs[cs].f + VER); if (!r.ok) throw new Error("mélység " + r.status);
      const bmp = await createImageBitmap(await r.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
      const c = document.createElement("canvas"); c.width = bmp.width; c.height = bmp.height;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(bmp, 0, 0); if (bmp.close) bmp.close();
      return g;
    })();
    p.catch(() => csomagok.delete(cs));
    csomagok.set(cs, p); return p;
  }
  /* egy hely mélységtérképe: a csomag nyers képpontjai (W × H, az első és az utolsó sor a két pólus). A képpont zöld csatornája a felső 8, a piros az
     alsó 2 bit (logaritmikus lépték lo és hi között), a kék a rácspont kis eltolása: így a rács pontosan a tárgyak szélére illeszkedik, sima a körvonal.
     A számokat a videokártya fejti meg (TER_V), ezért egy új hely elővétele nem akasztja meg a képet; a kurzorhoz és a takaráshoz kellő néhány pontot a
     tavolsag() olvassa ki. gomb: a rács 16 × 8 lapjának befoglaló gömbjei – a látómezőn kívüli lapokat ki sem rajzoljuk */
  const OSZ = 16, SOR = 8;
  async function melyseg(id) {
    const kulcs = K.kep(id), h = AD && AD.h[kulcs]; let d = melyek.get(kulcs); if (d) { melyek.delete(kulcs); melyek.set(kulcs, d); return d; }
    if (!h) return null;
    const g = await csomag(h.cs); if (melyek.has(kulcs)) return melyek.get(kulcs);
    const px = new Uint8Array(g.getImageData(0, h.i * H, W, H).data.buffer), tx = new T.DataTexture(px, W, H, T.RGBAFormat, T.UnsignedByteType);
    tx.magFilter = tx.minFilter = T.NearestFilter; tx.generateMipmaps = false; tx.needsUpdate = true;
    d = { px, tx, ln: Math.log(h.lo), L: Math.log(h.hi / h.lo) / 1023, gomb: [] };
    const lw = W / OSZ, lh = H / SOR, ir = (u, v) => new T.Vector3(Math.cos(PI2 * u) * Math.sin(Math.PI * v), Math.cos(Math.PI * v), Math.sin(PI2 * u) * Math.sin(Math.PI * v));
    for (let b = 0; b < SOR; b++) for (let a = 0; a < OSZ; a++) {
      let k0 = 1023, k1 = 0; for (let y = b * lh; y <= Math.min(H - 1, (b + 1) * lh); y += 2) for (let x = a * lw; x <= (a + 1) * lw; x += 2) { const p = (y * W + x % W) * 4, k = (px[p + 1] << 2) | (px[p] >> 6); if (k < k0) k0 = k; if (k > k1) k1 = k; }
      const r0 = Math.exp(d.ln + k0 * d.L), r1 = Math.exp(d.ln + k1 * d.L), u0 = a / OSZ, v0 = b / SOR, kz = ir(u0 + .5 / OSZ, v0 + .5 / SOR), m = (r0 + r1) / 2; let c = 1;
      for (let q = 0; q <= 4; q++) for (let w = 0; w <= 4; w++) c = Math.min(c, kz.dot(ir(u0 + q / 4 / OSZ, v0 + w / 4 / SOR)));
      d.gomb.push([kz.multiplyScalar(m), Math.sqrt(Math.max(r0 * r0 + m * m - 2 * r0 * m * c, r1 * r1 + m * m - 2 * r1 * m * c)) * 1.04 + .05]);
    }
    if (melyek.size > (K.telefon() ? 10 : 24)) { const e = melyek.keys().next().value; melyek.get(e).tx.dispose(); melyek.delete(e); }
    melyek.set(kulcs, d); return d;
  }

  /* ---------- Térbeli felület: egyetlen közös gömbrács, 16 × 8 lapra osztva; a pontok távolságát a videokártya olvassa ki a mélységtérképből ---------- */
  let LAPOK = null;
  function kozosRacs() {
    if (LAPOK) return;
    const r = new Uint16Array((GW + 1) * GH * 2), ix = new Uint32Array(GW * (GH - 1) * 6), f = W / GW;
    for (let j = 0, k = 0; j < GH; j++) { const s = Math.round(j / (GH - 1) * (H - 1)); for (let i = 0; i <= GW; i++) { r[k++] = i * f; r[k++] = s; } }
    const racs = new T.BufferAttribute(r, 2), idx = new T.BufferAttribute(ix, 1); LAPOK = [];
    for (let b = 0, q = 0; b < SOR; b++) for (let a = 0; a < OSZ; a++) {
      const q0 = q, j1 = Math.min(GH - 1, (b + 1) * GH / SOR), i1 = (a + 1) * GW / OSZ;
      for (let j = b * GH / SOR; j < j1; j++) for (let i = a * GW / OSZ; i < i1; i++) { const p = j * (GW + 1) + i, t = p + GW + 1; ix[q++] = p; ix[q++] = t; ix[q++] = p + 1; ix[q++] = p + 1; ix[q++] = t; ix[q++] = t + 1; }
      const g = new T.BufferGeometry(); g.setAttribute("racs", racs); g.setIndex(idx); g.setDrawRange(q0, q - q0); LAPOK.push(g);
    }
  }
  const SR = "vec3 sr(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(vec3(.0031308), c)); }";
  const TER_V = `in vec2 racs; uniform highp sampler2D mely; uniform vec2 ml; uniform float finom; out vec2 vUv, vIr; out vec3 vP; out float vT, vPe, vZ;
    vec4 pont(ivec2 p, ivec2 m){ return floor(texelFetch(mely, ivec2((p.x + m.x) % m.x, clamp(p.y, 0, m.y - 1)), 0) * 255. + .5); }
    float tav(ivec2 p, ivec2 m){ vec4 c = pont(p, m); return c.g * 4. + floor(c.r / 64.); }
    void main(){
      ivec2 m = textureSize(mely, 0), p = ivec2(int(racs.x) % m.x, int(racs.y)); vec4 c = pont(p, m); float k = c.g * 4. + floor(c.r / 64.), r = exp(ml.x + k * ml.y); vZ = mod(floor(c.r / 32.), 2.); int l = finom > .5 ? 1 : 2;
      /* közvetlenül egy közelebbi tárgy széle mellett a fotón még a tárgy színe látszik (1-2 képpont): ott a másik fotó a megbízhatóbb */
      vec4 sz = vec4(tav(p + ivec2(l, 0), m), tav(p - ivec2(l, 0), m), tav(p + ivec2(0, l), m), tav(p - ivec2(0, l), m));
      vPe = smoothstep(.07, .16, (k - min(min(sz.x, sz.y), min(sz.z, sz.w))) * ml.y); vIr = vec2(sz.x - sz.y, sz.w - sz.z) * ml.y;   /* vIr: a fotón merre van a távolabbi felület */
      vec2 g = racs + finom * (vec2(floor(c.b / 16.), mod(c.b, 16.)) - 8.) / 7.5;   /* a tárgyak szélén a rácspont a pontos határra csúszik */
      vUv = vec2(g.x / float(m.x), 1. - g.y / float(m.y - 1)); float f = 6.28318530718 * fract(vUv.x), t = 3.14159265359 * (1. - vUv.y);
      vP = vec3(cos(f) * sin(t), cos(t), sin(f) * sin(t)) * r; vec4 q = modelViewMatrix * vec4(vP, 1.); vT = length(q.xyz); gl_Position = projectionMatrix * q; }`;
  /* az átlátszóság-csatorna itt a megbízhatóság: ahol a felület két különböző távolságú dolog között „kifeszül”
     (pl. ajtófélfa és a mögötte lévő szoba közt), ott a másik hely képe veszi át a szerepet */
  const TER_F = `precision highp float; uniform sampler2D map; uniform float kozel; in vec2 vUv, vIr; in vec3 vP; in float vT, vPe, vZ; layout(location = 0) out vec4 ki0; layout(location = 1) out vec4 ki1;
    ${SR}
    void main(){
      vec3 px = dFdx(vP), py = dFdy(vP), n = cross(px, py); float l = length(n), c = l > 0. ? abs(dot(n / l, normalize(vP))) : 0., j = mix(1., smoothstep(.05, .15, c), kozel);
      vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 sz = texture(map, vUv).rgb;
      if (j < .999) {   /* itt a felület egy közeli tárgy széle és a háttér közt feszül: a háttér színét visszük tovább, elmosva */
        float h = length(vIr); sz = mix(textureLod(map, vUv + (h > 0. ? vIr / h * vec2(.5, 1.) * .02 : vec2(0.)), log2(float(textureSize(map, 0).x) / 90.)).rgb, sz, j);
      }
      /* egyenesen lefelé a fotón az állvány helye van kipótolva: út közben ott is a másik fotó számít */
      /* mennyire részletes itt a fotó: egy képernyőpontra a fotó mekkora darabja jut (a legjobban széthúzott irányban) */
      float si = sin(3.14159265 * vUv.y); vec2 g1 = vec2(ux.x * 2. * si, ux.y), g2 = vec2(uy.x * 2. * si, uy.y); float q = abs(g1.x * g2.y - g1.y * g2.x) / sqrt(dot(g1, g1) + dot(g2, g2) + 1e-20);
      ki0 = vec4(sr(sz), max(j * (1. - .8 * vPe * kozel) * mix(1., smoothstep(.06, .13, vUv.y), kozel), .012)); ki1 = vec4(clamp(log2(max(vT, .15) / .15) / 8., 0., 1.), clamp(log2(q + 1e-9) / 16. + 1., 0., 1.), vZ * kozel, 1.); }`;
  const keszlet = [];
  function felulet(d, tex) {
    kozosRacs(); let m = keszlet.pop();
    if (!m) {
      m = new T.Group(); m.matrixAutoUpdate = false; m.visible = false;
      m.anyag = new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: { map: { value: null }, mely: { value: null }, ml: { value: new T.Vector2() }, finom: { value: 0 }, kozel: { value: 1 } }, vertexShader: TER_V, fragmentShader: TER_F, side: T.DoubleSide, blending: T.NoBlending });
      LAPOK.forEach((g) => { const l = new T.Mesh(g, m.anyag); l.matrixAutoUpdate = false; l.boundingSphere = new T.Sphere(); m.add(l); }); belso.add(m);
    }
    const u = m.anyag.uniforms; u.map.value = tex; u.mely.value = d.tx; u.ml.value.set(d.ln, d.L); u.finom.value = GW === W ? 1 : 0;
    m.children.forEach((l, k) => l.boundingSphere.set(d.gomb[k][0], d.gomb[k][1])); return m;
  }
  function vissza(m) { m.visible = false; m.anyag.uniforms.map.value = m.anyag.uniforms.mely.value = null; keszlet.push(m); }

  /* ---------- A két hely képének összeúsztatása (külön-külön kirajzolva, képpontonként keverve) ---------- */
  let belso = null, vaszon = null; const RT = [null, null], FE = []; let parA = null, parB = null;
  /* Helyi fényerő-egyeztetés: kis felbontásban megméri, hol mennyivel világosabb az egyik fotó a másiknál (csak ahol mindkettő ugyanazt a felületet látja),
     elsimítja, és kiterjeszti oda is, amit csak az egyik látott – így a két fotó határán nincs világos-sötét csík */
  const FENY_F = `precision highp float; uniform sampler2D a, b, ta, tb; uniform vec2 lep; varying vec2 vUv;
    void main(){ vec4 s = vec4(0.);
      for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
        vec2 u = vUv + (vec2(float(i), float(j)) - 1.5) * lep; vec4 A = texture2D(a, u), B = texture2D(b, u); float f = max(max(max(A.r, A.g), A.b), max(max(B.r, B.g), B.b));
        float w = smoothstep(.45, .9, min(A.a, B.a)) * (1. - smoothstep(.16, .56, abs(texture2D(ta, u).r - texture2D(tb, u).r) * 64.)) * (1. - .9 * smoothstep(.93, .99, f));
        s += vec4(clamp(log2((B.rgb + .04) / (A.rgb + .04)), -1.6, 1.6) * w, w); }
      gl_FragColor = s / 16.; }`;
  const SIMA_F = `precision highp float; uniform sampler2D f; uniform vec3 szin; varying vec2 vUv;
    void main(){ vec4 s = vec4(szin, 1.) * 1e-4; float g = 1.;
      for (int l = 2; l < 7; l++) { float e = float(l); vec2 h = .5 * exp2(e) / vec2(textureSize(f, 0));
        s += (textureLod(f, vUv + h * .9, e) + textureLod(f, vUv - h * .9, e) + textureLod(f, vUv + vec2(h.x, -h.y) * .9, e) + textureLod(f, vUv + vec2(-h.x, h.y) * .9, e)) * .25 * g; g *= .35; }
      gl_FragColor = vec4(s.rgb / s.a, 1.); }`;
  const KEV_F = `precision highp float; uniform sampler2D a, b, ta, tb, feny; uniform float m, pontos, helyi; uniform vec3 szin; varying vec2 vUv;
    void main(){ vec4 A = texture2D(a, vUv), B = texture2D(b, vUv);
      /* a két fotó fényereje és színe út közben egymáshoz simul: az elején az egyik, a végén a másik a mérvadó */
      vec3 f = mix(szin, texture2D(feny, vUv).rgb, helyi * pontos); A.rgb = min(A.rgb * exp2(f * m), 1.); B.rgb = min(B.rgb * exp2(-f * (1. - m)), 1.);
      /* út közben azé a fotóé a szó, amelyik az adott felületet részletesebben (szemből, közelebbről) látta */
      vec4 Ta = texture2D(ta, vUv), Tb = texture2D(tb, vUv); float ut = clamp(min(m, 1. - m) * 6., 0., 1.) * pontos, mm = clamp(m + clamp((Tb.g - Ta.g) * 16., -3., 3.) * .2 * ut, 0., 1.);
      /* ahol a két kép eltér (pici illesztési hiba), ott gyorsabb a váltás, hogy ne látszódjon kettős kép */
      float e = clamp(length(A.rgb - B.rgb) * 2.6, 0., 1.) * pontos * smoothstep(.1, .6, min(A.a, B.a)), k = mix(mm, smoothstep(.36, .64, mm), e);
      /* ahol a két felület más távolságban van, a közelebbi takar (az út két végén a saját kép az egyedüli) */
      float d = (Tb.r - Ta.r) * 8., s = smoothstep(.12, .34, abs(d)) * ut * min(A.a, B.a); k = mix(k, d > 0. ? .04 : .96, s * .9);
      /* amit csak az egyik fotó látott (ajtófélfa, sarok, bútor mögül előbukkanó rész), azt végig az mutatja, nem a másik kifeszülő széle */
      float r = (B.a - A.a) * pontos; k = mix(k, step(0., r), smoothstep(.04, .34, abs(r)));
      /* amit egyik sem látott, az biztosan a távolabbi kifeszülő felület mögött van: annak a háttere illik oda */
      k = mix(k, step(0., d), (1. - smoothstep(.06, .3, max(A.a, B.a))) * ut);
      /* olyan ajtólap, amely a többi fotón máshogy áll (pl. itt csukva, ott nyitva): út közben a másik fotó a mérvadó, az ajtó így „kinyílik” */
      k = mix(mix(k, 1., clamp(Ta.b - Tb.b, 0., 1.) * pontos), 0., clamp(Tb.b - Ta.b, 0., 1.) * pontos);
      /* .008 alatti megbízhatóság: csak a háttérgömb látszik – az csak akkor kell, ha egyik felület sem takarja a képpontot */
      float wa = step(.008, A.a) * mix(1., A.a, pontos) * (1. - k), wb = step(.008, B.a) * mix(1., B.a, pontos) * k, w = wa + wb; gl_FragColor = vec4(w > 1e-5 ? (A.rgb * wa + B.rgb * wb) / w : mix(A.rgb, B.rgb, m), 1.); }`;
  function epit() {
    belso = new T.Scene(); belso.matrixWorldAutoUpdate = true;
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); g.setAttribute("uv", new T.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
    const uj = (fragmentShader, nevek, u) => new T.ShaderMaterial({ uniforms: Object.assign(Object.fromEntries(nevek.map((n) => [n, { value: null }])), u), vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader, depthTest: false, depthWrite: false, blending: T.NoBlending });
    vaszon = new T.Mesh(g, uj(KEV_F, ["a", "b", "ta", "tb", "feny"], { m: { value: 0 }, pontos: { value: 1 }, helyi: { value: 0 }, szin: { value: new T.Vector3() } }));
    const fenyM = uj(FENY_F, ["a", "b", "ta", "tb"], { lep: { value: new T.Vector2() } }), simaM = uj(SIMA_F, ["f"], { szin: { value: new T.Vector3() } }), fenySzin = new T.Scene(), kisLap = new T.Mesh(g, fenyM); kisLap.frustumCulled = false; fenySzin.add(kisLap);
    vaszon.frustumCulled = false; vaszon.renderOrder = -1000; vaszon.visible = false;
    /* háttér: ugyanaz a fotó nagyon messzi gömbön; oda jut, ahol a kamera olyan sarok mögé lát, amit egyik fotó sem örökített meg */
    const hatter = new T.Mesh(new T.SphereGeometry(300, 48, 32), new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: { map: { value: null } }, side: T.BackSide, blending: T.NoBlending,
      vertexShader: "out vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `precision highp float; uniform sampler2D map; in vec3 v; layout(location = 0) out vec4 ki0; layout(location = 1) out vec4 ki1; ${SR}
        void main(){ vec3 d = normalize(v); ki0 = vec4(sr(textureLod(map, vec2(atan(d.z, d.x) / 6.28318531, 1. - acos(clamp(d.y, -1., 1.)) / 3.14159265), 2.).rgb), .004); ki1 = vec4(1., 0., 0., 1.); }` }));
    hatter.frustumCulled = false; hatter.matrixAutoUpdate = false; hatter.visible = false; belso.add(hatter);
    const meret = new T.Vector2(), szin = new T.Color(), _kp = _v(), _ko = _v();
    /* séta közben legfeljebb KEPPONT képponton rajzolunk: a 4096-os fotóban a látómezőben ennél több részlet nincs, egy 4K-s képernyőn viszont harmadára
       csökken a munka. Ha a gép így sem győzi, még kisebben (lásd minosegMeres) */
    vaszon.onBeforeRender = (r, jelenet, kam) => {
      r.getDrawingBufferSize(meret); const kis = Math.min(1, Math.sqrt((K.telefon() ? 1.5e6 : 2.6e6) / (meret.x * meret.y))) * minoseg, w = Math.max(2, Math.round(meret.x * kis)), h = Math.max(2, Math.round(meret.y * kis));
      for (let k = 0; k < 2; k++) { if (!RT[k]) RT[k] = new T.WebGLRenderTarget(w, h, { count: 2, samples: K.telefon() || (window.devicePixelRatio || 1) >= 1.5 ? 2 : 4, generateMipmaps: false, resolveDepthBuffer: false }); else if (RT[k].width !== w || RT[k].height !== h) RT[k].setSize(w, h); }
      const cel = r.getRenderTarget(), xr = r.xr.enabled, ac = r.autoClear, al = r.getClearAlpha(); r.getClearColor(szin); r.xr.enabled = false; r.autoClear = true; r.setClearColor(0, 0);
      [parA, parB].forEach((m, k) => { [parA, parB].forEach((q) => { if (q) q.visible = false; }); if (m) { m.visible = true; m.anyag.uniforms.kozel.value = ss(.02, .3, _kp.setFromMatrixPosition(m.matrix).distanceTo(_ko.setFromMatrixPosition(kam.matrixWorld))); hatter.material.uniforms.map.value = m.anyag.uniforms.map.value; hatter.matrix.copy(m.matrix).setPosition(_ko); hatter.matrixWorldNeedsUpdate = true; } hatter.visible = !!m; r.setRenderTarget(RT[k]); r.render(belso, kam); if (m) m.visible = false; hatter.visible = false; });
      const u = vaszon.material.uniforms, q = fenyM.uniforms; [u, q].forEach((x) => { x.a.value = RT[0].textures[0]; x.b.value = RT[1].textures[0]; x.ta.value = RT[0].textures[1]; x.tb.value = RT[1].textures[1]; });
      u.helyi.value = +(parA && parB && u.pontos.value > 0 && (r.extensions.has("EXT_color_buffer_float") || r.extensions.has("EXT_color_buffer_half_float")));
      if (u.helyi.value) {
        const fm = 4 * Math.max(4, Math.round(16 * h / w)); if (FE[0] && FE[0].height !== fm) { FE.forEach((x) => x.dispose()); FE.length = 0; }
        if (!FE[0]) FE.push(...[true, false].map((mip) => new T.WebGLRenderTarget(64, fm, { type: T.HalfFloatType, depthBuffer: false, generateMipmaps: mip, minFilter: mip ? T.LinearMipmapLinearFilter : T.LinearFilter, magFilter: T.LinearFilter })));
        q.lep.value.set(.25 / 64, .25 / fm); kisLap.material = fenyM; r.setRenderTarget(FE[0]); r.render(fenySzin, kam);
        simaM.uniforms.f.value = FE[0].texture; simaM.uniforms.szin.value.copy(u.szin.value); kisLap.material = simaM; r.setRenderTarget(FE[1]); r.render(fenySzin, kam); u.feny.value = FE[1].texture;
      }
      r.setRenderTarget(cel); r.xr.enabled = xr; r.autoClear = ac; r.setClearColor(szin, al);
    };
    K.jelenet().add(vaszon);
  }

  /* ---------- Útvonalkeresés a fotóhelyek között ---------- */
  function utvonal(a, b, maxHossz) {
    if (!AD || a === b) return null;
    const kesz = new Map([[a, 0]]), hon = new Map(), sor = [[0, a]];
    while (sor.length) {
      sor.sort((x, y) => x[0] - y[0]); const [c, u] = sor.shift(); if (c > kesz.get(u)) continue; if (u === b) break;
      (szomszed.get(u) || []).forEach((e) => { if (!e.ok || !jarhato(e.to)) return; const n = c + e.len + (atmeno(e.to) ? 0 : .7); if (n < (kesz.has(e.to) ? kesz.get(e.to) : Infinity) && n < (maxHossz || 60)) { kesz.set(e.to, n); hon.set(e.to, u); sor.push([n, e.to]); } });
    }
    if (!kesz.has(b)) return null;
    const ut = [b]; while (ut[0] !== a) ut.unshift(hon.get(ut[0])); return ut;
  }
  const el = (a, b) => (szomszed.get(a) || []).find((e) => e.to === b) || null;
  function hossz(ut) { let s = 0; for (let k = 1; k < ut.length; k++) s += el(ut[k - 1], ut[k]).len; return s; }

  /* gyengébb gépen a séta akkor is folyamatos legyen: ha a képkockák jóval ritkábbak, mint nyugalomban (alap), már séta közben kisebb felbontásban
     rajzolunk; ha a legkisebb sem elég, a következő séta fele olyan sűrű ráccsal megy. Az idők közepét (mediánját) nézzük: egy-egy megakadás nem számít */
  let minoseg = 1, alap = 1 / 60; const idok = [];
  function minosegMeres(dt) {
    idok.push(dt); if (ZT.rogzitett || idok.length < 15) return; const m = idok.sort((a, b) => a - b)[7]; idok.length = 0;
    if (m > Math.max(Math.min(alap, 1 / 30) * 1.35, 1 / 55)) { if (minoseg > .5) minoseg = Math.max(.5, minoseg * .8); else ritkit = true; }
  }
  let ritkit = false;
  function racsRitkit() { ritkit = false; if (GW <= 512) return; GW /= 2; GH /= 2; LAPOK.forEach((g) => g.dispose()); LAPOK = null; keszlet.splice(0).forEach((m) => { belso.remove(m); m.anyag.dispose(); }); }

  /* ---------- A séta ---------- */
  let S = null;                                   /* a folyamatban lévő séta állapota */
  const _v = () => new T.Vector3(), FEL = () => new T.Vector3(0, 1, 0);
  function csomo(id, q, p) { return { id, q, p, m: null, tex: null, kesz: false, hiba: false, dol: new T.Quaternion().setFromUnitVectors(FEL(), FEL().applyQuaternion(q)) }; }
  function csomoTolt(c, tex) {
    c.igeret = (async () => {
      try {
        const [d, t] = await Promise.all([melyseg(c.id), tex || K.kepTolt(c.id)]);
        if (!d || !t) throw new Error("nincs adat");
        if (!S || S.vege) { if (!tex) t.dispose(); return; }
        c.tex = t; c.m = felulet(d, t);
        c.m.matrix.compose(c.p, c.q, new T.Vector3(1, 1, 1)); c.m.matrixWorldNeedsUpdate = true;
        if (!tex) K.elore(t);                     /* a kép feltöltése a videokártyára még a séta előtt – így nem akad meg közben */
        c.kesz = true;
      } catch (e) { c.hiba = true; }
    })();
    return c.igeret;
  }
  /* tovább: a következő csomópont hozzáfűzése (nyomva tartott „előre” gombnál menet közben is) */
  function hozzafuz(id) {
    const u = S.cs[S.cs.length - 1], e = el(u.id, id); if (!e) return false;
    const c = csomo(id, u.q.clone().multiply(e.q), e.t.clone().multiplyScalar(e.ugro ? Math.min(1, UGRO / e.t.length()) : 1).applyQuaternion(u.q).add(u.p));
    let sz = null, L = c.p.distanceTo(u.p);
    if (e.via) {   /* ív a közbenső ponton át; ív = a megtett út aránya egyenletes lépésekben */
      const v = e.via.clone().applyQuaternion(u.q).add(u.p), k = v.multiplyScalar(2).addScaledVector(u.p, -.5).addScaledVector(c.p, -.5), P = (f, ki) => ki.copy(u.p).multiplyScalar((1 - f) * (1 - f)).addScaledVector(k, 2 * f * (1 - f)).addScaledVector(c.p, f * f);
      const n = 24, iv = [0], a = _v(), b = _v(); P(0, a); for (let j = 1; j <= n; j++) { P(j / n, b); iv.push(iv[j - 1] + b.distanceTo(a)); a.copy(b); } L = iv[n];
      sz = (f, ki) => { const s = f * L; let j = 1; while (j < n && iv[j] < s) j++; return P((j - 1 + clamp((s - iv[j - 1]) / Math.max(1e-6, iv[j] - iv[j - 1]), 0, 1)) / n, ki); };
    }
    S.cs.push(c); S.ut.push({ ive: sz, e, lepcso: !e.ugro && Math.abs(e.t.y) > .55 }); S.h.push(S.h[S.h.length - 1] + Math.max(.05, L)); return true;
  }
  const utPont = (k, f, ki) => { const u = S.ut[k]; return u.ive ? u.ive(f, ki) : ki.lerpVectors(S.cs[k].p, S.cs[k + 1].p, f); };
  /* az út pontja s méternél; r sugarú ablakkal átlagolva, így a fotóhelyeknél nem szögletes, hanem lekerekített a kanyar */
  const _q = [];
  function utHely(s, ki, r) {
    const h = S.h, n = h.length - 1, egy = (x, v) => { x = clamp(x, 0, h[n]); let i = 0; while (i < n - 1 && x > h[i + 1]) i++; return utPont(i, clamp((x - h[i]) / (h[i + 1] - h[i]), 0, 1), v); };
    r = Math.min(r || 0, s, h[n] - s); if (r < .04 || n < 2) return egy(s, ki);
    const v = _q[0] || (_q[0] = _v()); ki.set(0, 0, 0); let o = 0; for (let j = -4; j <= 4; j++) { const w = 1 + Math.cos(j / 5 * Math.PI); egy(s + j / 4 * r, v); ki.addScaledVector(v, w); o += w; } return ki.multiplyScalar(1 / o);
  }
  /* ut: [mostani hely, …, cél]; o: { veg: a végső nézési irány (panoráma x) vagy null = ahogy haladunk, tart: () => még nyomják-e az előre gombot,
     kovetkezo: (hely, irány) => a folytatás helye nyomva tartáskor, sebesseg } */
  async function setal(ut, o) {
    o = o || {};
    if (S || !AD || ut.length < 2) return false;
    if (!belso) epit(); meleg = true;
    const rig = K.rig(), csk = K.csokkentett();
    S = { cs: [csomo(ut[0], new T.Quaternion(), _v())], ut: [], h: [0], s: 0, v: 0, om: 0, vege: false, o };
    const st = S;
    csomoTolt(S.cs[0], K.egTex()); for (let k = 1; k < ut.length; k++) hozzafuz(ut[k]);
    /* egyszerre legfeljebb három hely van a memóriában: a mostani és a következő kettő */
    const ablak = (i) => { for (let k = i; k <= Math.min(st.cs.length - 1, i + 2); k++) if (!st.cs[k].igeret) csomoTolt(st.cs[k]); for (let k = 0; k < i; k++) { const c = st.cs[k]; if (!c.m) continue; if (parA === c.m) parA = null; vissza(c.m); c.m = null; if (k > 0 && c.tex) c.tex.dispose(); c.tex = null; } };
    ablak(0);
    /* induláshoz a mostani hely felülete és a következő hely képe kell; addig a cél felé fordulunk */
    let th = K.irany(), fej = K.fej(), dol = K.doles(); const fov0 = K.fov(), poz = _v(), cel = _v(), elore = _v();
    K.kezd();
    let ut1 = performance.now(), varas = 0, lepes = 0, regiLab = 0, fazis = "fordul";
    const iranyFele = (p) => Math.atan2(-(p.x - poz.x), -(p.z - poz.z));
    const vegIr = () => { const c = st.cs[st.cs.length - 1]; if (o.veg == null) return null; const f = PI2 * o.veg, d = new T.Vector3(Math.cos(f), 0, Math.sin(f)).applyQuaternion(c.q); return Math.atan2(-d.x, -d.z); };
    const sikerult = await new Promise((kesz) => {
      const kepkocka = () => {
        if (st.vege) return kesz(false);
        const most = performance.now(), dt = Math.min(.05, (most - ut1) / 1000); if (fazis === "megy") minosegMeres((most - ut1) / 1000); ut1 = most; varas += dt;
        const cs = st.cs, h = st.h, n = cs.length - 1, L = h[n];
        if (cs.some((c) => c.hiba)) return kesz(false);
        /* meddig mehetünk: amíg a következő kép nincs kész, a szakasz elejénél megállunk */
        let hatar = 0; for (let k = 1; k <= n; k++) { if (cs[k].kesz && cs[k - 1].kesz) hatar = h[k]; else break; }
        if (hatar === 0 && varas > 6) return kesz(false);
        if (fazis === "fordul" && hatar > 0) { fazis = "megy"; vaszon.visible = true; K.eg(false); }
        const r = Math.max(0, hatar - st.s), vmax = o.sebesseg || (L > 14 ? 5.5 : L > 7 ? 3.4 : L > 3.2 ? 2.3 : 1.75), a = L > 7 ? 5 : 3.2;
        let i = 0; while (i < n - 1 && st.s >= h[i + 1]) i++;
        const vc = Math.min(st.ut[i].lepcso ? Math.min(vmax, 1.7) : vmax, Math.sqrt(2 * a * r), r * 4.2 + .02); st.v += clamp(vc - st.v, -a * 2.2 * dt, a * dt); st.v = Math.max(0, st.v);
        st.s = Math.min(hatar, st.s + st.v * dt);
        while (i < n - 1 && st.s > h[i + 1]) i++;
        const f = clamp((st.s - h[i]) / (h[i + 1] - h[i]), 0, 1), A = cs[i], B = cs[i + 1]; ablak(i);
        utHely(st.s, cel, .75); poz.lerp(cel, 1 - Math.exp(-dt * 11));
        /* nézési irány: előbb az út felé, a végén a cél beállított nézete felé */
        let kiv = null, dolC = 0; const vi = vegIr(), marad = L - st.s, utolso = h[n] - h[n - 1];
        if (!K.huz()) {
          if (vi != null && (marad < Math.max(.35, Math.min(1.1, utolso * .5)) || L < .25)) kiv = vi;
          else if (!o.szabad && marad > .3) { const lep = st.ut[i].lepcso || (st.ut[i + 1] && st.ut[i + 1].lepcso); utHely(Math.min(L, st.s + (L > 3.2 ? 1.35 : .8)), elore, .5); const v = Math.hypot(elore.x - poz.x, elore.z - poz.z); if (v > .15) { kiv = iranyFele(elore); if (lep) dolC = clamp(Math.atan2(elore.y - poz.y, v) * .5, -.32, .3); } else kiv = th; }
        }
        { const q = K.fej(); th += wrap(q - fej); fej = q; }   /* a látogató közben is szabadon körbenézhet */
        if (kiv != null) { const e = wrap(kiv - th), w0 = o.lassu ? 2.6 : 4.6 + 3.6 * ss(.55, 1, st.s / L); st.om += (e * w0 * w0 - st.om * 2 * w0) * dt; st.om = clamp(st.om, -2.7, 2.7); th += st.om * dt; } else st.om *= Math.exp(-dt * 6);
        if (!K.huz()) dol += (dolC - dol) * (1 - Math.exp(-dt * 3));
        /* lépésritmus: alig észrevehető fel-le mozgás, a talpak hangjával */
        let bic = 0; if (!csk && st.v > .3 && L < 14) { lepes += dt * (1.15 + st.v * .42); bic = -Math.abs(Math.sin(lepes * Math.PI)) * .011 * Math.min(1, st.v / 1.2); if (Math.floor(lepes) !== regiLab) { regiLab = Math.floor(lepes); K.lab(); } }
        const D = new T.Quaternion().slerpQuaternions(A.dol, B.dol, smooth(f));
        rig.position.set(poz.x, poz.y + bic, poz.z); rig.quaternion.copy(D).multiply(new T.Quaternion().setFromAxisAngle(FEL(), th - fej)); if (!K.huz()) K.doles(dol); else dol = K.doles();
        if (fazis === "megy") {
          parA = A.m; parB = B.kesz ? B.m : null;
          const e = st.ut[i].e, u = vaszon.material.uniforms, egyenletes = e.ugro || e.kozep; u.pontos.value = egyenletes ? 0 : 1; u.szin.value.copy(e.szin);
          u.m.value = !parB ? 0 : e.kozep ? ss(e.kozep - .14, e.kozep + .14, f) : e.ugro ? ss(.34, .66, f) : clamp(ss(.2, .8, f), .015, .985);
          if (f >= 1 && i === n - 1) u.m.value = 1;
          K.fovBe(fov0 + (K.fovCel(cs[n].id) - fov0) * smooth(st.s / L));
          { const e = tajolas(A.id), d = new T.Vector3(-Math.sin(th), 0, -Math.cos(th)).applyQuaternion(A.q.clone().invert()); K.halad(A.id, B.id, f, e == null ? null : Math.atan2(d.z, d.x) - e); }
        }
        /* nyomva tartott „előre”: menet közben fűzzük hozzá a következő helyet, így nincs megállás */
        if (o.kovetkezo && marad < 1.4 && f > .3 && o.tart && o.tart()) { const u = cs[n], d = new T.Vector3(-Math.sin(th), 0, -Math.cos(th)).applyQuaternion(u.q.clone().invert()); const kv = o.kovetkezo(u.id, d, cs[n - 1].id); const tov = kv && utvonal(u.id, kv, 24); if (tov) for (let k = 1; k < tov.length; k++) hozzafuz(tov[k]); }
        const all = marad < .004 && poz.distanceTo(cs[n].p) < .004, ir = kiv == null || (vi != null ? Math.abs(wrap(vi - th)) < .009 && Math.abs(st.om) < .035 : marad < .004);
        if (all && ir) return kesz(true);
        K.kepkocka(kepkocka);
      };
      kepkocka();
    });
    const c = st.cs[st.cs.length - 1]; st.vege = true;
    if (sikerult) {
      /* megérkezés: a cél saját terébe számoljuk át az irányt, és a teljes felbontású gömbkép veszi át a helyét */
      const d = new T.Vector3(-Math.sin(th), 0, -Math.cos(th)).applyQuaternion(c.dol).applyQuaternion(c.q.clone().invert());
      K.megjott(c.id, c.tex, Math.atan2(-d.x, -d.z), dol); c.tex = null;
    } else { K.megszakadt(th); }
    vaszon.visible = false; parA = parB = null; K.eg(true);
    st.cs.forEach((q, k) => { const t = q.tex; if (q.m) vissza(q.m); q.m = null; q.tex = null; if (t && k > 0) t.dispose(); });
    S = null; idok.length = 0; if (ritkit) racsRitkit(); return sikerult;
  }

  /* a panoráma 0 irányának szöge az alaprajzon (a térképen látszó nézési irányhoz) */
  const tajolas = (id) => { const h = AD && AD.h[K.kep(id)]; return h && h.t != null ? h.t : null; };

  /* ---------- A felület egy pontja a mostani helyről nézve (kurzor, kattintás, takarás) ---------- */
  function tavolsag(d, x, y, z) {
    const u = ((Math.atan2(z, x) / PI2) % 1 + 1) % 1 * W, v = Math.acos(clamp(y, -1, 1)) / Math.PI * (H - 1), i = Math.floor(u), j = Math.min(H - 2, Math.floor(v)), fu = u - i, fv = v - j, i0 = i % W, i1 = (i + 1) % W;
    const r = (k) => Math.exp(d.ln + ((d.px[k * 4 + 1] << 2) | (d.px[k * 4] >> 6)) * d.L);
    return (r(j * W + i0) * (1 - fu) + r(j * W + i1) * fu) * (1 - fv) + (r((j + 1) * W + i0) * (1 - fu) + r((j + 1) * W + i1) * fu) * fv;
  }
  /* az első séta se akadjon meg: a rács, a rajzolóprogramok és a célképek előkészítése nyugalomban, egy láthatatlan próbarajzolással */
  let meleg = false;
  function bemelegit() {
    if (meleg) return; if (S || !itt || !K.nyugi()) { setTimeout(bemelegit, 700); return; } meleg = true;
    try { if (!belso) epit(); parA = felulet(itt, K.egTex()); const r = K.rajzolo(), k = K.kamera(); r.compile(vaszon, k, K.jelenet()); vaszon.onBeforeRender(r, null, k); } catch (e) {}
    if (parA) vissza(parA); parA = null;
  }
  let itt = null, ittId = null, melegT = 0;        /* a mostani hely mélységtérképe */
  async function erkezes(id) {
    ittId = id; itt = null; if (!AD || !AD.h[K.kep(id)]) return;
    try { const d = await melyseg(id); if (ittId === id) itt = d; } catch (e) {}
    if (!meleg && !melegT) melegT = setTimeout(bemelegit, 900);
    /* a szomszédos helyek mélységcsomagja előre */
    const cs = new Set((szomszed.get(id) || []).filter((e) => e.ok).map((e) => (AD.h[K.kep(e.to)] || {}).cs).filter(Boolean)); cs.forEach((c) => csomag(c).catch(() => {}));
  }
  function pont(dir) {
    if (!itt) return null; const r = tavolsag(itt, dir.x, dir.y, dir.z), p = dir.clone().multiplyScalar(r);
    /* felületi irány: kicsit távolabbi szomszédos pontokból (a zaj így nem billegteti) */
    const f = Math.atan2(dir.z, dir.x), t = Math.acos(clamp(dir.y, -1, 1)), e = .035, P = (a, b) => { const s = Math.sin(b), d = new T.Vector3(Math.cos(a) * s, Math.cos(b), Math.sin(a) * s); return d.multiplyScalar(tavolsag(itt, d.x, d.y, d.z)); };
    const n = P(f + e, t).sub(P(f - e, t)).cross(P(f, t + e).sub(P(f, t - e))); if (n.dot(dir) > 0) n.negate(); n.normalize();
    const mag = AD.h[K.kep(ittId)].m; let fajta = "fal";
    if (n.y > .72 && p.y < -mag * .8) { fajta = "padlo"; n.set(0, 1, 0); } else if (n.y > .72) fajta = "butor"; else if (n.y < -.72) fajta = "mennyezet"; else { n.y = 0; n.normalize(); }
    return { p, n, r, fajta };
  }
  /* átmenő hely (lépcsőpihenő) túlsó végén lévő állomás: ott állunk meg, a pihenőn csak végigmegyünk */
  function tulso(id, e) {
    const v = _v(), tav = (x) => v.copy(x.t).applyQuaternion(e.q).add(e.t).length();
    return (szomszed.get(e.to) || []).filter((x) => x.ok && x.to !== id && K.lathato(x.to)).sort((x, y) => tav(y) - tav(x))[0] || null;
  }
  /* lépcső: a fokokra (vagy a mellettük lévő falra, korlátra) mutatva a pihenőn át a lépcső túlsó végén lévő hely; táv = milyen messze van a pont a lépcső vonalától */
  function lepcso(P) {
    let jo = null, jt = 1;
    (szomszed.get(ittId) || []).forEach((e) => {
      const x = e.ok && atmeno(e.to) && tulso(ittId, e), arra = Math.abs(wrap(Math.atan2(P.p.z, P.p.x) - Math.atan2(e.t.z, e.t.x))) < .8; if (!x) return;
      const pt = [new T.Vector3(0, -ZT.magassag(ittId), 0), e.t.clone(), x.t.clone().applyQuaternion(e.q).add(e.t)]; pt[1].y -= ZT.magassag(e.to); pt[2].y -= ZT.magassag(x.to);
      for (let k = arra ? 1 : 2; k < 3; k++) {   /* a lépcső innenső szakasza csak akkor, ha tényleg arrafelé mutat (nem a lába elé) */
        const a = pt[k - 1], b = pt[k], dx = b.x - a.x, dz = b.z - a.z, s = clamp(((P.p.x - a.x) * dx + (P.p.z - a.z) * dz) / (dx * dx + dz * dz || 1), k === 1 ? .25 : 0, 1), y = P.p.y - a.y - (b.y - a.y) * s, d = Math.hypot(P.p.x - a.x - dx * s, P.p.z - a.z - dz * s);
        if (y > -.6 && y < 2.2 && d < jt) { jt = d; jo = x.to; }
      }
    });
    return jo && { id: jo, tav: jt };
  }
  /* melyik fotóhelyre visz, ha a látogató ide kattint: a ponthoz legközelebbi elérhető hely, ha az érdemben közelebb van, mint a mostani.
     Másik szinten lévő hely csak akkor jöhet szóba, ha a kattintott pont is azon a szinten van (a földszinti fal nem visz fel a felette lévő lakásba). */
  function celpont(P) {
    if (!AD || !ittId || !P) return null; const mind = kornyek(ittId, 9), tav = Math.hypot(P.p.x, P.p.z), padlo = -ZT.magassag(ittId), sajat = P.p.y > padlo - .7 && P.p.y < padlo + 2.7; let jo = null, jt = Infinity;
    const lista = mind.filter((c) => { const y = c.p.y - ZT.magassag(c.id), m = P.p.y - y; return Math.abs(y - padlo) < 1.2 || (!sajat && m > -.7 && m < 2.8); });
    lista.forEach((c) => { if (Math.hypot(c.p.x, c.p.z) < IKER) return; const d = Math.hypot(P.p.x - c.p.x, P.p.z - c.p.z) + (c.lat ? 0 : .5); if (d < jt) { jt = d; jo = c; } });
    const lp = lepcso(P); if (lp && lp.tav < jt) { const c = mind.find((q) => q.id === lp.id); if (c) return c; }
    if (!jo || jt > Math.max(.9, tav * .72)) {
      /* nincs hely a pont közelében: a kattintás irányába eső szomszéd */
      let bi = null, bs = .62; lista.forEach((c) => { const l = Math.hypot(c.p.x, c.p.z); if (!c.lat || l < IKER) return; const k = (P.p.x * c.p.x + P.p.z * c.p.z) / (tav || 1) / l; const sz = Math.acos(clamp(k, -1, 1)); if (sz < bs && l < tav * 1.5 + .4) { bs = sz; bi = c; } });
      if (bi) return bi;
      /* csukott ajtó: a fotón nem látszik, mi van mögötte – az ajtóra (vagy mellé) kattintva a mögötte lévő helyre visz */
      bs = .5; (szomszed.get(ittId) || []).forEach((e) => { if (!e.ok || e.len < IKER || !jarhato(e.to) || atmeno(e.to)) return; const v = e.via || e.t, l = Math.hypot(v.x, v.z); if (l < .1) return; const sz = Math.acos(clamp((P.p.x * v.x + P.p.z * v.z) / (tav || 1) / l, -1, 1)); if (sz < bs) { bs = sz; bi = lista.find((c) => c.id === e.to) || null; } });
      return bi;
    }
    return jo;
  }
  /* a környező elérhető fotóhelyek a mostani hely terében (több ajtón át is); a közvetlen szomszéd a távolságától függetlenül benne van
     (kapu – lépcsőház – hátsó kert: 10 m-nél hosszabb utak, tábla nélkül csak így lehet odakattintani) */
  const kornyekTar = new Map();
  function kornyek(id, max) {
    const kul = id + "|" + max; if (kornyekTar.has(kul)) return kornyekTar.get(kul);
    const ki = [], latott = new Map([[id, 0]]), sor = [{ id, q: new T.Quaternion(), p: new T.Vector3(), l: 0, ut: [id] }];
    while (sor.length) { sor.sort((a, b) => a.l - b.l); const u = sor.shift(); if (u.l > latott.get(u.id)) continue; if (u.id !== id && !atmeno(u.id)) ki.push(u);
      (szomszed.get(u.id) || []).forEach((e) => { if (!e.ok || !jarhato(e.to)) return; const l = u.l + e.len; if ((l > max && u.id !== id) || l >= (latott.has(e.to) ? latott.get(e.to) : Infinity)) return; latott.set(e.to, l); sor.push({ id: e.to, q: u.q.clone().multiply(e.q), p: e.t.clone().applyQuaternion(u.q).add(u.p), l, ut: u.ut.concat(e.to), lat: u.id === id }); }); }
    const legjobb = new Map(); ki.forEach((c) => { const r = legjobb.get(c.id); if (!r || c.l < r.l) legjobb.set(c.id, c); });
    const v = [...legjobb.values()]; kornyekTar.set(kul, v); return v;
  }
  /* takarásban van-e a pont a mostani helyről nézve */
  function takart(p, tures) { if (!itt) return false; const r = p.length(); return r > .05 && tavolsag(itt, p.x / r, p.y / r, p.z / r) < r * (1 - (tures || .07)) - .05; }

  /* ---------- Mutató a padlón és a falakon, arany lépésnyomok a cél felé ----------
     Az egér alatt a szoba valódi felületére simuló gyűrű jár. Ahonnan tovább lehet lépni, ott aranyra vált, és a padlón
     kirajzolódik az út. Kattintásra (telefonon koppintásra) odasétálunk. */
  let MU = null;
  const ARANY = 0xE4BB63, FEHER = 0xffffff, NYOM = 26;
  function rajz(m, f) { const c = document.createElement("canvas"); c.width = c.height = m; f(c.getContext("2d"), m); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 8; return x; }
  function mutatoEpit() {
    const gy = rajz(256, (g, m) => { const k = m / 2; g.strokeStyle = "rgba(5,20,38,.55)"; g.lineWidth = 22; g.beginPath(); g.arc(k, k, 98, 0, PI2); g.stroke();
      const f = g.createRadialGradient(k, k, 10, k, k, 98); f.addColorStop(0, "rgba(255,255,255,.05)"); f.addColorStop(1, "rgba(255,255,255,.26)"); g.fillStyle = f; g.beginPath(); g.arc(k, k, 98, 0, PI2); g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 11; g.beginPath(); g.arc(k, k, 98, 0, PI2); g.stroke(); });
    const nyil = rajz(256, (g, m) => { const k = m / 2; g.lineCap = g.lineJoin = "round"; [[20, "rgba(5,20,38,.55)"], [13, "#fff"]].forEach(([w, s]) => { g.strokeStyle = s; g.lineWidth = w; [-6, 32].forEach((y) => { g.beginPath(); g.moveTo(k - 34, k + y + 17); g.lineTo(k, k + y - 17); g.lineTo(k + 34, k + y + 17); g.stroke(); }); }); });
    const pont = rajz(64, (g, m) => { const k = m / 2, f = g.createRadialGradient(k, k, 0, k, k, k); f.addColorStop(0, "rgba(255,255,255,1)"); f.addColorStop(.5, "rgba(255,255,255,.95)"); f.addColorStop(.62, "rgba(20,30,45,.5)"); f.addColorStop(1, "rgba(20,30,45,0)"); g.fillStyle = f; g.fillRect(0, 0, m, m); });
    const lap = (tx, o) => { const x = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, side: T.DoubleSide })); x.renderOrder = o; x.frustumCulled = false; return x; };
    MU = { g: new T.Group(), gyuru: lap(gy, 950), nyil: lap(nyil, 951), erk: lap(gy, 949), nyomok: null, szin: new T.Color(FEHER), P: null, cel: null, ero: 0, celEro: 0, q: new T.Quaternion(), p: new T.Vector3(), m: .3, ut: [], idő: 0, koppan: 0 };
    MU.nyomok = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: pont, transparent: true, depthTest: false, depthWrite: false, fog: false, blending: T.NormalBlending }), NYOM);
    MU.nyomok.instanceColor = new T.InstancedBufferAttribute(new Float32Array(NYOM * 3), 3); MU.nyomok.renderOrder = 948; MU.nyomok.frustumCulled = false; MU.nyomok.count = 0;
    MU.g.add(MU.erk, MU.nyomok, MU.gyuru, MU.nyil); K.jelenet().add(MU.g);
  }
  /* az út pontjai a padlón (a fotóhelyek alatt), a mostani hely terében */
  function utPontok(ut) { const p = [new T.Vector3(0, -ZT.magassag(ut[0]), 0)], q = new T.Quaternion(), o = new T.Vector3(); for (let k = 1; k < ut.length; k++) { const e = el(ut[k - 1], ut[k]); if (!e) break; o.add(e.t.clone().applyQuaternion(q)); q.multiply(e.q); p.push(new T.Vector3(0, -ZT.magassag(ut[k]), 0).applyQuaternion(q).add(o)); } return p; }
  function lepesnyomok(ut) {
    MU.ut = []; if (!ut) return; const p = utPontok(ut); let maradek = .85;
    for (let k = 1; k < p.length; k++) { const a = p[k - 1], b = p[k], L = Math.hypot(b.x - a.x, b.z - a.z), koz = L > 7 ? .7 : .36; while (maradek < L - (k === p.length - 1 ? .34 : 0)) { const x = a.clone().lerp(b, maradek / L); MU.ut.push({ p: x, lat: !takart(x, .1) }); maradek += koz; if (MU.ut.length >= NYOM) return; } maradek -= L; }
  }
  /* mutat(irány): az egér iránya a mostani hely terében; null = nincs mutató */
  function mutat(dir) {
    if (!MU) { if (!dir) return null; mutatoEpit(); }
    const P = dir && itt ? pont(dir) : null, cel = P ? celpont(P) : null;
    const ujCel = cel ? cel.id : null, regi = MU.cel ? MU.cel.id : null; MU.P = P; MU.cel = cel; MU.celEro = P ? 1 : 0;
    if (ujCel !== regi || (cel && !MU.ut.length)) { lepesnyomok(cel && cel.ut); MU.kezd = performance.now(); }
    if (P) {
      if (MU.ero < .03) { MU.p.copy(P.p); }
      const n = P.n, fel = Math.abs(n.y) > .9 ? new T.Vector3(P.p.x, 0, P.p.z).normalize() : new T.Vector3(0, 1, 0), jobb = new T.Vector3().crossVectors(fel, n).normalize(), f2 = new T.Vector3().crossVectors(n, jobb);
      MU.cq = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(jobb, f2, n));
    }
    return cel;
  }
  function mutatoLep(dt) {
    if (!MU) return; const M = MU, k = 1 - Math.exp(-dt * 16), van = !!M.cel, rejt = !!S || K.rejtve();
    M.ero += ((rejt ? 0 : M.celEro) - M.ero) * (1 - Math.exp(-dt * (rejt ? 20 : 10))); M.idő += dt; M.koppan = Math.max(0, M.koppan - dt * 2.4);
    if (M.P) { M.p.lerp(M.P.p, k); if (M.cq) M.q.slerp(M.cq, k); const r = M.p.length(), padlo = M.P.fajta === "padlo", cm = clamp(r * .1, .1, .62) * (padlo ? 1 : .62) * (1 + .35 * Math.sin(M.koppan * Math.PI)); M.m += (cm - M.m) * k; }
    M.szin.lerp(new T.Color(van ? ARANY : FEHER), k);
    M.gyuru.visible = M.nyil.visible = M.ero > .02; [M.gyuru, M.nyil].forEach((x) => { x.position.copy(M.p).addScaledVector(M.P ? M.P.n : FEL(), .004); x.quaternion.copy(M.q); x.scale.setScalar(M.m * 1.3); x.material.color.copy(M.szin); });
    M.gyuru.material.opacity = M.ero * (van ? .95 : .5); M.nyil.material.opacity = M.ero * (van && M.P && M.P.fajta === "padlo" ? .95 : 0);
    /* érkezési gyűrű a cél fotóhely alatt + futó arany pontok az úton */
    const ut = M.ut, lat = van && !rejt ? 1 : 0; M.utEro = (M.utEro || 0) + (lat - (M.utEro || 0)) * (1 - Math.exp(-dt * 9)); let n = 0; const mx = new T.Matrix4(), sz = new T.Color(), fut = (M.idő * 1.5) % 1.6;
    if (M.utEro > .02) ut.forEach((q, i) => { if (!q.lat) return; const be = clamp((performance.now() - M.kezd) / 1000 * 14 - i, 0, 1), w = Math.max(0, 1 - Math.abs(((i / Math.max(6, ut.length)) - fut) * 4)), r = q.p.length(), m = clamp(.034 * r + .03, .06, .2) * (.75 + .45 * w) * be * M.utEro; mx.makeScale(m, m, m).setPosition(q.p.x, q.p.y + .004, q.p.z); M.nyomok.setMatrixAt(n, mx); sz.set(ARANY).lerp(new T.Color(FEHER), w * .7); M.nyomok.setColorAt(n, sz); n++; });
    M.nyomok.count = n; M.nyomok.visible = n > 0; if (n) { M.nyomok.instanceMatrix.needsUpdate = true; M.nyomok.instanceColor.needsUpdate = true; } M.nyomok.material.opacity = .92;
    const vp = van && M.cel.ut ? utPontok(M.cel.ut).pop() : null; M.erk.visible = !!vp && M.utEro > .02 && !takart(vp, .1);
    if (M.erk.visible) { M.erk.position.copy(vp); M.erk.position.y += .003; M.erk.quaternion.setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.PI / 2); M.erk.scale.setScalar(.62 + .03 * Math.sin(M.idő * 4)); M.erk.material.color.set(ARANY); M.erk.material.opacity = .55 * M.utEro; }
  }
  /* a legjobb továbbhaladás egy irányba (billentyű, „Előre” gomb): a nézési irányhoz legközelebbi közvetlen szomszéd */
  function iranyban(id, d, kihagy, szog) {
    let jo = null, jp = Infinity; const f = Math.atan2(d.z, d.x), mer = (e, t) => { if (!e.ok || e.to === kihagy || e.to === id || !jarhato(e.to)) return; const a = Math.abs(wrap(Math.atan2(t.z, t.x) - f)); if (a > (szog || .96)) return; const p = a * 1.6 + e.len * .16; if (p < jp) { jp = p; jo = e; } };
    (szomszed.get(id) || []).forEach((e) => { if (e.len >= IKER) mer(e, e.t); else if (e.ok && e.to !== kihagy) (szomszed.get(e.to) || []).forEach((x) => { if (x.len >= IKER) mer(x, x.t.clone().applyQuaternion(e.q).add(e.t)); }); });
    if (jo && atmeno(jo.to)) {   /* átmenő helyen (lépcsőpihenőn) nem állunk meg: a túlsó végén lévő hely a cél */
      const e = jo, tul = tulso(id, e);
      return tul ? { to: tul.to, t: e.t, len: e.len + tul.len } : null;
    }
    return jo;
  }
  const ZT = window.ZephyrTer = {
    indit(k) { K = k; T = k.THREE; return fetch(K.alap + "ter.json" + VER).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => { adatok(j); return true; }).catch(() => false); },
    get kesz() { return !!AD; }, get megy() { return !!S; }, get itt() { return itt ? ittId : null; },
    mutat, lep(dt) { if (!S && dt < .05) alap += (dt - alap) * .05; mutatoLep(dt); }, koppan() { if (MU) MU.koppan = 1; }, iranyban, get cel() { return MU && MU.cel; },
    van: (a, b) => { const e = el(a, b); return !!(e && e.ok); }, el, utvonal, hossz, setal, erkezes, pont, celpont, kornyek, takart,
    magassag: (id) => { const h = AD && AD.h[K.kep(id || ittId)]; return h ? h.m : 1.5; },
    tajolas, megall() { if (S) S.vege = true; }, elenged() { RT.concat(FE).forEach((r) => r && r.dispose()); RT[0] = RT[1] = null; FE.length = 0; }
  };
})();
