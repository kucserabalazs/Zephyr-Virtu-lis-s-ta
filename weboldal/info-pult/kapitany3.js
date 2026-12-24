// A kalózkapitány élő 3D-ben, a díszletben.
// Az alak, a ruha és a mozgások a Kalózkapitány Ver 0.9-ből valók. Átlátszó háttér, a díszlet szemvonalához igazított optika, árnyék a díszlet padlóján.
// Jelenetek: belepo (a teljes belépő), mutogat, terkep, alvas (elalszik; 6,85 mp-től felriad, leesik, visszamászik) és horkol (az alvás hézag nélkül ismételhető része).
// Minden jelenet ugyanabból az ülő helyzetből indul és oda tér vissza.
import * as T from './three.js';
import {MeshoptDecoder as MD} from './meshopt_decoder.js';
import {RoomEnvironment} from './RoomEnvironment.js';

// a díszlet képpontjaiban: kép szélessége, magassága, 1 egység nagysága, a jelenet közepe, a padló, a szemvonal; d: a kamera távolsága
export const HELY = {W: 1916, H: 821, s: 41, x0: 895, y0: 745, hy: 323, d: 57};
const OSSZES = {be: 12287337, ul: 5274711};   // a letöltendő bájtok (a folyamatjelzőhöz): belépővel, illetve csak az ülő kapitány

export async function kapitany(doboz, {mappa = '', halad = () => {}, idoben = () => {}, kozben = () => {}, vegen = () => {}, elveszett = () => {}, belepo = true, proba = false} = {}) {
  const R = new T.WebGLRenderer({alpha: true, antialias: true, preserveDrawingBuffer: proba, powerPreference: 'high-performance'});
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.setClearColor(0, 0);
  const S = new T.Scene(), pm = new T.PMREMGenerator(R);
  S.environment = pm.fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .58;
  const L = new T.DirectionalLight('#fff0d8', 2.5); L.position.set(-14, 19, 27); L.castShadow = true; L.shadow.mapSize.set(2048, 2048);
  Object.assign(L.shadow.camera, {left: -28, right: 20, top: 20, bottom: -12, near: 1, far: 80}); L.shadow.bias = -.0006; L.shadow.normalBias = .05; S.add(L);
  const L3 = new T.DirectionalLight('#ffe9d2', .9); L3.position.set(4, 6, 26); S.add(L3);
  const L2 = new T.DirectionalLight('#bfe4ff', .8); L2.position.set(16, 12, -14); S.add(L2);

  // ---- a padló: csak az árnyék látszik rajta; a pult helyén (ott a pult eleje van) nincs árnyék
  const PULT = 'if(vHely.z<-15. && vHely.x>-16.2 && vHely.x<2.5) discard;';
  const arny = new T.ShadowMaterial({color: '#6a1500', opacity: .46, toneMapped: false});
  arny.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vHely;\nvoid main() {').replace('#include <project_vertex>', '#include <project_vertex>\nvHely=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying vec3 vHely;\nvoid main() {\n' + PULT);
  };
  const padlo = new T.Mesh(new T.PlaneGeometry(160, 70), arny); padlo.rotation.x = -Math.PI / 2; padlo.position.set(0, 0, 8); padlo.receiveShadow = true; padlo.renderOrder = 1; S.add(padlo);

  // ---- lágy érintkezési árnyék a talpak, a hordó és a kellékek alatt (alulról nézett mélységkép, elmosva)
  const KX = [-26, 28], KZ = [-8.5, 10.5], kA = new T.WebGLRenderTarget(640, 224), kB = kA.clone();
  const kc = new T.OrthographicCamera(-27, 27, 9.5, -9.5, -.25, 1.9); kc.up.set(0, 0, 1); kc.position.set(1, 0, 1); kc.lookAt(1, 1, 1); kc.updateMatrixWorld();
  const dm = new T.MeshDepthMaterial({side: T.DoubleSide});
  dm.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace(/gl_FragColor = vec4\( vec3\( 1\.0 - fragCoordZ \), opacity \);/, 'gl_FragColor=vec4(0.,0.,0.,pow(clamp(1.-fragCoordZ,0.,1.),2.2));'); };
  const lap = new T.PlaneGeometry(2, 2), kk = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const elmos = new T.ShaderMaterial({depthTest: false, depthWrite: false, uniforms: {k: {value: null}, l: {value: new T.Vector2()}}, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'varying vec2 u;uniform sampler2D k;uniform vec2 l;void main(){float a=0.,s=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/14.);a+=texture2D(k,u+l*float(i)).a*w;s+=w;}gl_FragColor=vec4(0.,0.,0.,a/s);}'});
  const eS = new T.Scene(); eS.add(new T.Mesh(lap, elmos));
  const erint = new T.Mesh(new T.PlaneGeometry(54, 19), new T.ShaderMaterial({transparent: true, depthWrite: false, uniforms: {k: {value: kA.texture}},
    vertexShader: 'varying vec2 u;void main(){vec4 w=modelMatrix*vec4(position,1.);u=vec2((w.x+26.)/54.,(w.z+8.5)/19.);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec2 u;uniform sampler2D k;void main(){float a=texture2D(k,u).a;gl_FragColor=vec4(.17,.045,.01,min(.72,a*.95));}'}));
  erint.rotation.x = -Math.PI / 2; erint.position.set(1, .004, 1); erint.renderOrder = 2; S.add(erint);
  function erintkezes() {
    padlo.visible = erint.visible = false; const env = S.environment; S.environment = null; S.overrideMaterial = dm; L.shadow.autoUpdate = false;
    R.setRenderTarget(kA); R.clear(); R.render(S, kc); S.overrideMaterial = null; S.environment = env;
    elmos.uniforms.k.value = kA.texture; elmos.uniforms.l.value.set(1.5 / 640, 0); R.setRenderTarget(kB); R.clear(); R.render(eS, kk);
    elmos.uniforms.k.value = kB.texture; elmos.uniforms.l.value.set(0, 1.5 / 224); R.setRenderTarget(kA); R.clear(); R.render(eS, kk);
    R.setRenderTarget(null); padlo.visible = erint.visible = true; L.shadow.autoUpdate = true;
  }

  // ---- letöltés, folyamatjelzéssel
  let be = 0; const mer = r => r.body.pipeThrough(new TransformStream({transform(c, k) { be += c.length; halad(Math.min(1, be / OSSZES[belepo ? 'be' : 'ul'])); k.enqueue(c); }}));
  const tolt = async n => { const r = await fetch(mappa + n); if (!r.ok) throw new Error(n); return new Response(mer(r).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
  const kep_ = async (n, sz) => { try { const r = await fetch(mappa + n), b = await new Response(mer(r)).blob(), i = await createImageBitmap(new Blob([b], {type: 'image/jpeg'}), {imageOrientation: 'flipY'}), t = new T.Texture(i); t.flipY = false; if (sz) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; } catch (e) { return null; } };
  // egy jelenet mozgása: csontonként, időben különbség-kódolt 16 bites számok
  const JEL = {}; const mozgas = n => JEL[n] || (JEL[n] = tolt('mozg-' + n + '.bin').then(b => {
    const l = new DataView(b).getUint32(0, true), {nf, nb, fg, fps, t0} = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, l))), n2 = nf * fg.length * nb * 12, o = 4 + l + nf * 16, lo = new Uint8Array(b, o, n2), hi = new Uint8Array(b, o + n2, n2), an = new Int16Array(nf * fg.length * nb * 12); let p = 0;
    fg.forEach((f, fi) => { for (let q = 0; q < nb * 12; q++) { let v = 0; for (let k = 0; k < nf; k++, p++) { v = (v + (lo[p] | hi[p] << 8)) << 16 >> 16; an[(k * fg.length + fi) * nb * 12 + q] = v; } } });
    return {n, nf, nb, fps, t0, an, sor: [0, 1, 2].map(f => fg.indexOf(f)), db: fg.length, vi: new Uint8Array(b, 4 + l, nf * 16), hossz: (nf - 1) / fps};
  }).catch(e => { delete JEL[n]; throw e; }));
  let [ab, M0, rb, k1, k2, k3, k4] = await Promise.all([tolt('alak3.bin'), mozgas(belepo ? 'belepo' : 'mutogat'), ...(belepo ? [tolt('ruha2.bin'), kep_('nadrag.jpg', 1), kep_('nadrag_d.jpg'), kep_('polo.jpg', 1), kep_('polo_d.jpg')] : [])]);

  // ---- az alakok, veszteség nélkül tömörítve
  await MD.ready; const kib = (n, st, [o, h]) => { const c = new Uint8Array(n * st); MD.decodeVertexBuffer(c, n, st, new Uint8Array(ab, b0 + o, h)); return c; };
  const hl = new DataView(ab).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, hl))), b0 = 4 + hl + ((4 - (hl + 4) % 4) % 4);
  const mats = {1: {roughness: .55}, 2: {roughness: .52}, 3: {roughness: .12}, 4: {roughness: .3}, 5: {roughness: .88}, 6: {roughness: .62}, 7: {roughness: .28, metalness: .92}, 8: {roughness: .08}, 9: {roughness: .04, transparent: true, opacity: .5, depthWrite: false}, 10: {roughness: .88, side: T.DoubleSide, shadowSide: T.BackSide}};
  const NB = H.bones;
  const sk = [0, 1, 2].map(() => { const bs = Array.from({length: NB}, () => new T.Bone()), s = new T.Skeleton(bs, bs.map(() => new T.Matrix4())); s.update = () => { if (s.boneTexture) s.boneTexture.needsUpdate = true; }; return s; });
  const me = H.fig.map(g => {
    const G = new T.BufferGeometry(), p = new Uint16Array(kib(g.n, 8, g.v).buffer), P = new Float32Array(g.n * 3); for (let i = 0; i < g.n; i++) for (let c = 0; c < 3; c++) P[i * 3 + c] = p[i * 4 + c] * g.s + g.lo[c];
    const c = kib(g.n, 4, g.c), C = new Float32Array(g.n * 3), ix = new Uint32Array(g.nf); for (let i = 0; i < g.n; i++) for (let q = 0; q < 3; q++) C[i * 3 + q] = (c[i * 4 + q] / 255) ** 2.2;
    MD.decodeIndexBuffer(new Uint8Array(ix.buffer), g.nf, 4, new Uint8Array(ab, b0 + g.f[0], g.f[1]));
    G.setAttribute('position', new T.BufferAttribute(P, 3)); G.setAttribute('color', new T.BufferAttribute(C, 3)); G.setAttribute('skinIndex', new T.BufferAttribute(kib(g.n, 4, g.i), 4)); G.setAttribute('skinWeight', new T.BufferAttribute(kib(g.n, 4, g.w), 4, true)); G.setIndex(new T.BufferAttribute(ix, 1)); G.computeVertexNormals();
    const mt = new T.MeshStandardMaterial({vertexColors: true, ...mats[g.mat]}); mt.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\ntransformed.y=max(transformed.y,.012);'); };
    const m = new T.SkinnedMesh(G, mt); m.bind(sk[g.anim], new T.Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.userData = g; S.add(m); return m;
  });
  // ---- a hétköznapi férfi nadrágja és pólója (csak a belépőhöz): képkockánként kiszámolt anyag
  let ruha = [], anyag = () => {}, RNF = 0;
  if (belepo) {
    const cl = new DataView(rb).getUint32(0, true), K = JSON.parse(new TextDecoder().decode(new Uint8Array(rb, 4, cl))), c0 = 4 + cl, nv = K.nv, RQ = new Int16Array(K.nf * nv * 3), pel = new Float32Array(rb, c0 + K.pel, K.nf * 3);
    { const lo = new Uint8Array(rb, c0 + K.lo, K.nf * nv * 3), hi = new Uint8Array(rb, c0 + K.hi, K.nf * nv * 3), pr = new Uint16Array(rb, c0 + K.par, nv * 3), D = new Int32Array(nv); for (let k = 0; k < K.nf; k++) for (let c = 0; c < 3; c++) for (let i = 0; i < nv; i++) { const o = (k * 3 + c) * nv + i, z = lo[o] | hi[o] << 8, a = pr[i * 3], w = (k * nv + i) * 3 + c, d = ((z >>> 1) ^ -(z & 1)) + (a === 65535 ? 0 : Math.floor((D[a] + D[pr[i * 3 + 1]] + D[pr[i * 3 + 2]] + 1) / 3)); D[i] = d; RQ[w] = d + (k ? RQ[w - nv * 3] : 0); } }
    const RF = new Uint16Array(rb, c0 + K.f, K.fs[0]), SRC = new Uint16Array(rb, c0 + K.src, K.nr), VP = new Float32Array(nv * 3), VN = new Float32Array(nv * 3), RP = new T.BufferAttribute(new Float32Array(K.nr * 3), 3), RN = new T.BufferAttribute(new Float32Array(K.nr * 3), 3), RU = new T.BufferAttribute(new Float32Array(rb, c0 + K.uv, K.nr * 2), 2); RP.setUsage(T.DynamicDrawUsage); RN.setUsage(T.DynamicDrawUsage);
    ruha = [[k1, k2, K.fr0, K.fr[0], .95, 1.6], [k3, k4, K.fr1, K.fr[1], .93, 1.1]].map(([a, b, o, c, r, bs]) => {
      const G = new T.BufferGeometry(); G.setAttribute('position', RP); G.setAttribute('normal', RN); G.setAttribute('uv', RU); G.setIndex(new T.BufferAttribute(new Uint16Array(rb, c0 + o, c), 1));
      const m = new T.Mesh(G, new T.MeshStandardMaterial({map: a, bumpMap: b, bumpScale: bs, roughness: r, side: T.DoubleSide, shadowSide: T.DoubleSide})); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; S.add(m); return m;
    });
    anyag = (a, u) => {
      const b = Math.min(a + 1, K.nf - 1), st = K.st, A = a * nv * 3, B = b * nv * 3; for (let i = 0; i < nv * 3; i++) { const c = i % 3, p = pel[a * 3 + c] * (1 - u) + pel[b * 3 + c] * u; VP[i] = (RQ[A + i] * (1 - u) + RQ[B + i] * u) * st + p; } VN.fill(0);
      for (let k = 0; k < RF.length; k += 3) { const i = RF[k] * 3, j = RF[k + 1] * 3, l = RF[k + 2] * 3, ax = VP[j] - VP[i], ay = VP[j + 1] - VP[i + 1], az = VP[j + 2] - VP[i + 2], bx = VP[l] - VP[i], by = VP[l + 1] - VP[i + 1], bz = VP[l + 2] - VP[i + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; VN[i] += x; VN[i + 1] += y; VN[i + 2] += z; VN[j] += x; VN[j + 1] += y; VN[j + 2] += z; VN[l] += x; VN[l + 1] += y; VN[l + 2] += z; }
      const P = RP.array, N = RN.array; for (let i = 0; i < K.nr; i++) { const s = SRC[i] * 3, x = VN[s], y = VN[s + 1], z = VN[s + 2], n = 1 / (Math.hypot(x, y, z) + 1e-9); P[i * 3] = VP[s]; P[i * 3 + 1] = VP[s + 1]; P[i * 3 + 2] = VP[s + 2]; N[i * 3] = x * n; N[i * 3 + 1] = y * n; N[i * 3 + 2] = z * n; } RP.needsUpdate = RN.needsUpdate = true;
    };
    RNF = K.nf;
  }
  // ---- egy pillanat kirajzolása: C jelenet t ideje; ha van D, akkor abba (u idő) w arányban átúszik
  // a „Zzz” betűk (87–89. csont) itt a kapitány bal oldalán, az ég előtt szállnak fel: jobbra a tábla van
  const ZZ = [87, 88, 89], ZT = 5.75, FS = 2.2 / 32767, ES = 64 / 32767, seged = new Float32Array(NB * 12);
  function sorok(C, t, s, ki) {
    const f = C.sor[s]; if (f < 0) return false; const x = Math.min(Math.max(t, 0) * C.fps, C.nf - 1), a = Math.floor(x), b = Math.min(a + 1, C.nf - 1), u = x - a, A = (a * C.db + f) * NB * 12, B = (b * C.db + f) * NB * 12, an = C.an;
    for (let i = 0; i < NB * 12; i++) ki[i] = (an[A + i] * (1 - u) + an[B + i] * u) * ((i & 3) === 3 ? ES : FS); return true;
  }
  const ideig = new Float32Array(NB * 12);
  function kocka(C, t, D, u, w) {
    for (const q of sk) if (q.boneTexture) q.boneTexture.needsUpdate = true;
    for (let s = 0; s < 3; s++) {
      const M = sk[s].boneMatrices; if (!sorok(C, t, s, seged)) continue;
      if (D && s === 1 && sorok(D, u, s, ideig)) for (let i = 0; i < NB * 12; i++) seged[i] += (ideig[i] - seged[i]) * w;
      for (let i = 0; i < NB; i++) { const o = i * 16, q = i * 12; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) M[o + c * 4 + r] = seged[q + r * 4 + c]; M[o + 3] = M[o + 7] = M[o + 11] = 0; M[o + 15] = 1;
        if (s === 2) { const x = Math.min(Math.max(t, 0) * C.fps, C.nf - 1), a = Math.floor(x), b = Math.min(a + 1, C.nf - 1), v = x - a, f = C.sor[2], an = C.an, me_ = k => { const A = (k * C.db + f) * NB * 12 + q; return Math.hypot(an[A], an[A + 4], an[A + 8]) * FS; }, sz = me_(a) * (1 - v) + me_(b) * v; let l = 1 / Math.hypot(M[o], M[o + 1], M[o + 2]); M[o] *= l; M[o + 1] *= l; M[o + 2] *= l; const d = M[o] * M[o + 4] + M[o + 1] * M[o + 5] + M[o + 2] * M[o + 6]; M[o + 4] -= d * M[o]; M[o + 5] -= d * M[o + 1]; M[o + 6] -= d * M[o + 2]; l = 1 / Math.hypot(M[o + 4], M[o + 5], M[o + 6]); M[o + 4] *= l; M[o + 5] *= l; M[o + 6] *= l; M[o + 8] = M[o + 1] * M[o + 6] - M[o + 2] * M[o + 5]; M[o + 9] = M[o + 2] * M[o + 4] - M[o] * M[o + 6]; M[o + 10] = M[o] * M[o + 5] - M[o + 1] * M[o + 4]; if (sz < .999) for (const g of [0, 1, 2, 4, 5, 6, 8, 9, 10]) M[o + g] *= sz; if (ZZ.includes(i)) { M[o + 12] = 2 * ZT - M[o + 12]; for (const g of [1, 2, 4, 8]) M[o + g] = -M[o + g]; } } }
    }
    const a = Math.floor(Math.min(Math.max(t, 0) * C.fps, C.nf - 1)), ember = C.n === 'belepo' && !!C.vi[a * 16] && a < RNF; for (const m of me) m.visible = !!C.vi[a * 16 + m.userData.vis] && (m.userData.anim !== 0 || C.n === 'belepo') && !(felriad && m.userData.vis > 10);
    for (const m of ruha) m.visible = ember; if (ember) { const x = Math.min(t * C.fps, C.nf - 1); anyag(a, a + 1 > C.nf - 1 ? 0 : x - a); }
  }

  // ---- az optika: a szemvonal a díszlet látóhatárán, a talpak a díszlet padlóján
  const cam = new T.PerspectiveCamera();
  function meret(w, pr) {
    const k = w / HELY.W, h = HELY.H * k, {s, x0, y0, hy, d} = HELY, f = d * s;
    R.setPixelRatio(pr || Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(6e6 / (w * h)))); R.setSize(w, h);
    cam.position.set((HELY.W / 2 - x0) / s, (y0 - hy) / f * d, d); cam.rotation.set(0, 0, 0); cam.updateMatrixWorld();
    cam.projectionMatrix.makePerspective(-HELY.W / 2 / f, HELY.W / 2 / f, hy / f, -(HELY.H - hy) / f, 1, 400); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }
  // ---- lejátszó. A pihenő helyzet a „mutogat” első kockája: ugyanaz, mint minden jelenet eleje és vége
  let C = M0, t = 0, el = 0, megy = false, kesz = null, at = null, felriad = false, sor = '';
  const HORK = {be: 5.2, eleje: 5.9, vege: 19.1}, EBR = 6.85;   // az alvás időpontjai a jelenet idejében
  const rajz = () => { if (at) { at.w += at.lep; if (at.w >= 1) at = null; } if (at) kocka(C, t, at.C, at.t, 1 - at.w * at.w * (3 - 2 * at.w)); else kocka(C, t); erintkezes(); R.render(S, cam); if (C.n === 'belepo') idoben(t, C.hossz); else kozben(C.n, C.t0 + t); };
  function hurok(n) {
    let d = el ? (n - el) / 1000 : 0; if (C.n === 'horkol' && d < .03 && el) return; el = n; d = Math.min(d, .1); t += d; if (at) at.lep = d / .16;
    if (sor === 'alszik') {
      if (C.n === 'alvas') { if (felriad && t > 3.4 && t < EBR) valt(JEL.alvasK, EBR, true); else if (!felriad && t >= HORK.be) valt(JEL.horkolK, HORK.be - JEL.horkolK.t0); }
      else if (C.n === 'horkol') { const k = HORK.vege - HORK.eleje; if (t >= HORK.vege - C.t0) t -= k; if (felriad) valt(JEL.alvasK, EBR, true); }
    }
    if (t >= C.hossz) { t = C.hossz; at = null; rajz(); const f = kesz; megall(); sor = ''; kesz = null; felriad = false; if (f) f(); return; }
    rajz();
  }
  function valt(uj, ido, uszik) { if (uszik) at = {C, t, w: 0, lep: 0}; C = uj; t = ido; }
  function indit() { el = 0; megy = true; R.setAnimationLoop(hurok); }
  function megall() { megy = false; R.setAnimationLoop(null); }
  const hossz = M0.hossz, keszlet = n => mozgas(n).then(c => { JEL[n + 'K'] = c; return c; });
  R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); megall(); elveszett(); });
  meret(doboz.clientWidth || 1200); R.domElement.style.cssText = 'display:block;width:100%;height:100%'; doboz.append(R.domElement); kocka(C, 0); R.compile(S, cam);
  const figyelo = proba ? null : new ResizeObserver(() => { const w = doboz.clientWidth; if (w > 0) { meret(w); if (!megy) rajz(); } }); if (figyelo) figyelo.observe(doboz);
  return {hossz, vanBelepo: belepo, get t() { return t; }, get megy() { return megy; }, get jelenet() { return C.n; }, get alszik() { return sor === 'alszik' && !felriad; }, vaszon: R.domElement,
    // a teljes belépő
    lejatszik(kezd = 0) { C = M0; t = kezd; at = null; sor = 'belepo'; kesz = vegen; indit(); }, szunet() { megall(); }, folytat() { if (sor && !megy) indit(); },
    // ül a hordón, mozdulatlan
    async pihen() { megall(); sor = ''; at = null; kesz = null; C = await keszlet('mutogat'); t = 0; rajz(); rajz(); },
    keszit: () => Promise.all(['mutogat', 'terkep', 'alvas', 'horkol'].map(keszlet)),
    // egy jelenet az ülő helyzetből, és vissza
    async jatszd(n, vege) { const c = await keszlet(n); C = c; t = 0; at = null; sor = n; kesz = vege; indit(); },
    // elalszik és horkol, amíg fel nem ébresztik; ébresztéskor megriad, leesik, visszamászik
    async elalszik(vege) { const [a] = await Promise.all([keszlet('alvas'), keszlet('horkol')]); C = a; t = 0; at = null; felriad = false; sor = 'alszik'; kesz = vege; indit(); },
    ebreszt() { if (sor === 'alszik') { felriad = true; if (!megy) indit(); } },
    ugras(u, n) { megall(); if (n) C = JEL[n + 'K'] || C; at = null; t = Math.max(0, Math.min(C.hossz, u)); rajz(); rajz(); }, meret(w, pr) { meret(w, pr); rajz(); },
    // a belépő után a férfi ruhája és teste már nem kell (telefonon felszabadítja a memóriát)
    konnyit() { for (const m of ruha) { S.remove(m); m.geometry.dispose(); for (const k of ['map', 'bumpMap']) if (m.material[k]) m.material[k].dispose(); m.material.dispose(); } ruha = []; anyag = () => {}; RNF = 0; for (const m of me.filter(m => m.userData.anim === 0)) { S.remove(m); m.geometry.dispose(); m.material.dispose(); me.splice(me.indexOf(m), 1); } delete JEL.belepo; if (C === M0 && JEL.mutogatK) { C = JEL.mutogatK; t = 0; } M0 = null; },
    felszabadit() { megall(); S.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); R.dispose(); R.forceContextLoss(); R.domElement.remove(); figyelo && figyelo.disconnect(); }};
}
