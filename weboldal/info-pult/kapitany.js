// A kalózkapitány élő 3D-ben, a díszletben.
// Az alak, a ruha, a mozgás és a fények a Ver 0.5-ből valók, változtatás nélkül.
// Új: átlátszó háttér, a díszlet szemvonalához igazított optika, és árnyék a díszlet padlóján.
import * as T from './three.js';
import {MeshoptDecoder as MD} from './meshopt_decoder.js';
import {RoomEnvironment} from './RoomEnvironment.js';

// a díszlet képpontjaiban: kép szélessége, magassága, 1 egység nagysága, a jelenet közepe, a padló, a szemvonal; d: a kamera távolsága
export const HELY = {W: 1916, H: 821, s: 41, x0: 895, y0: 745, hy: 323, d: 57};
const OSSZES = 12894640;   // a letöltendő bájtok (a folyamatjelzőhöz)

export async function kapitany(doboz, {mappa = '', halad = () => {}, idoben = () => {}, vegen = () => {}, proba = false} = {}) {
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
  let be = 0; const mer = r => r.body.pipeThrough(new TransformStream({transform(c, k) { be += c.length; halad(Math.min(1, be / OSSZES)); k.enqueue(c); }}));
  const tolt = async n => { const r = await fetch(mappa + n); if (!r.ok) throw new Error(n); return new Response(mer(r).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
  const kep_ = async (n, sz) => { try { const r = await fetch(mappa + n), b = await new Response(mer(r)).blob(), i = await createImageBitmap(new Blob([b], {type: 'image/jpeg'}), {imageOrientation: 'flipY'}), t = new T.Texture(i); t.flipY = false; if (sz) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; } catch (e) { return null; } };
  const [ab, rb, k1, k2, k3, k4] = await Promise.all([tolt('belepo2.bin'), tolt('ruha2.bin'), kep_('nadrag.jpg', 1), kep_('nadrag_d.jpg'), kep_('polo.jpg', 1), kep_('polo_d.jpg')]);

  // ---- a Ver 0.5 adatai, veszteség nélkül tömörítve
  await MD.ready; const kib = (n, st, [o, h]) => { const c = new Uint8Array(n * st); MD.decodeVertexBuffer(c, n, st, new Uint8Array(ab, b0 + o, h)); return c; };
  const hl = new DataView(ab).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, hl))), b0 = 4 + hl + ((4 - (hl + 4) % 4) % 4);
  const mats = {1: {roughness: .55}, 2: {roughness: .52}, 3: {roughness: .12}, 4: {roughness: .3}, 5: {roughness: .88}, 6: {roughness: .62}, 7: {roughness: .28, metalness: .92}, 8: {roughness: .08}};
  const NB = H.bones, an = new Float32Array(H.nf * 3 * NB * 12), vi = new Uint8Array(ab, b0 + H.vis[0], H.nf * 16);
  { const o = new Float32Array(kib(H.nf * 3 * NB, 48, H.anim).buffer); for (let b = 0; b < 3 * NB; b++) for (let k = 0; k < H.nf; k++) for (let i = 0; i < 12; i++) an[(k * 3 * NB + b) * 12 + i] = o[(b * H.nf + k) * 12 + i]; }
  const sk = [0, 1, 2].map(() => { const bs = Array.from({length: NB}, () => new T.Bone()), s = new T.Skeleton(bs, bs.map(() => new T.Matrix4())); s.update = () => { if (s.boneTexture) s.boneTexture.needsUpdate = true; }; return s; });
  const me = H.fig.map(g => {
    const G = new T.BufferGeometry(), p = new Uint16Array(kib(g.n, 8, g.v).buffer), P = new Float32Array(g.n * 3); for (let i = 0; i < g.n; i++) for (let c = 0; c < 3; c++) P[i * 3 + c] = p[i * 4 + c] * g.s + g.lo[c];
    const c = kib(g.n, 4, g.c), C = new Float32Array(g.n * 3), ix = new Uint32Array(g.nf); for (let i = 0; i < g.n; i++) for (let q = 0; q < 3; q++) C[i * 3 + q] = (c[i * 4 + q] / 255) ** 2.2;
    MD.decodeIndexBuffer(new Uint8Array(ix.buffer), g.nf, 4, new Uint8Array(ab, b0 + g.f[0], g.f[1]));
    G.setAttribute('position', new T.BufferAttribute(P, 3)); G.setAttribute('color', new T.BufferAttribute(C, 3)); G.setAttribute('skinIndex', new T.BufferAttribute(kib(g.n, 4, g.i), 4)); G.setAttribute('skinWeight', new T.BufferAttribute(kib(g.n, 4, g.w), 4, true)); G.setIndex(new T.BufferAttribute(ix, 1)); G.computeVertexNormals();
    const mt = new T.MeshStandardMaterial({vertexColors: true, ...mats[g.mat]}); mt.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\ntransformed.y=max(transformed.y,.012);'); };
    const m = new T.SkinnedMesh(G, mt); m.bind(sk[g.anim], new T.Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.userData = g; S.add(m); return m;
  });
  const cl = new DataView(rb).getUint32(0, true), K = JSON.parse(new TextDecoder().decode(new Uint8Array(rb, 4, cl))), c0 = 4 + cl, nv = K.nv, RQ = new Int16Array(K.nf * nv * 3), pel = new Float32Array(rb, c0 + K.pel, K.nf * 3);
  { const lo = new Uint8Array(rb, c0 + K.lo, K.nf * nv * 3), hi = new Uint8Array(rb, c0 + K.hi, K.nf * nv * 3), pr = new Uint16Array(rb, c0 + K.par, nv * 3), D = new Int32Array(nv); for (let k = 0; k < K.nf; k++) for (let c = 0; c < 3; c++) for (let i = 0; i < nv; i++) { const o = (k * 3 + c) * nv + i, z = lo[o] | hi[o] << 8, a = pr[i * 3], w = (k * nv + i) * 3 + c, d = ((z >>> 1) ^ -(z & 1)) + (a === 65535 ? 0 : Math.floor((D[a] + D[pr[i * 3 + 1]] + D[pr[i * 3 + 2]] + 1) / 3)); D[i] = d; RQ[w] = d + (k ? RQ[w - nv * 3] : 0); } }
  const RF = new Uint16Array(rb, c0 + K.f, K.fs[0]), SRC = new Uint16Array(rb, c0 + K.src, K.nr), VP = new Float32Array(nv * 3), VN = new Float32Array(nv * 3), RP = new T.BufferAttribute(new Float32Array(K.nr * 3), 3), RN = new T.BufferAttribute(new Float32Array(K.nr * 3), 3), RU = new T.BufferAttribute(new Float32Array(rb, c0 + K.uv, K.nr * 2), 2); RP.setUsage(T.DynamicDrawUsage); RN.setUsage(T.DynamicDrawUsage);
  const ruha = [[k1, k2, K.fr0, K.fr[0], .95, 1.6], [k3, k4, K.fr1, K.fr[1], .93, 1.1]].map(([a, b, o, c, r, bs]) => {
    const G = new T.BufferGeometry(); G.setAttribute('position', RP); G.setAttribute('normal', RN); G.setAttribute('uv', RU); G.setIndex(new T.BufferAttribute(new Uint16Array(rb, c0 + o, c), 1));
    const m = new T.Mesh(G, new T.MeshStandardMaterial({map: a, bumpMap: b, bumpScale: bs, roughness: r, side: T.DoubleSide, shadowSide: T.DoubleSide})); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; S.add(m); return m;
  });
  function anyag(a, u) {
    const b = Math.min(a + 1, K.nf - 1), st = K.st, A = a * nv * 3, B = b * nv * 3; for (let i = 0; i < nv * 3; i++) { const c = i % 3, p = pel[a * 3 + c] * (1 - u) + pel[b * 3 + c] * u; VP[i] = (RQ[A + i] * (1 - u) + RQ[B + i] * u) * st + p; } VN.fill(0);
    for (let k = 0; k < RF.length; k += 3) { const i = RF[k] * 3, j = RF[k + 1] * 3, l = RF[k + 2] * 3, ax = VP[j] - VP[i], ay = VP[j + 1] - VP[i + 1], az = VP[j + 2] - VP[i + 2], bx = VP[l] - VP[i], by = VP[l + 1] - VP[i + 1], bz = VP[l + 2] - VP[i + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; VN[i] += x; VN[i + 1] += y; VN[i + 2] += z; VN[j] += x; VN[j + 1] += y; VN[j + 2] += z; VN[l] += x; VN[l + 1] += y; VN[l + 2] += z; }
    const P = RP.array, N = RN.array; for (let i = 0; i < K.nr; i++) { const s = SRC[i] * 3, x = VN[s], y = VN[s + 1], z = VN[s + 2], n = 1 / (Math.hypot(x, y, z) + 1e-9); P[i * 3] = VP[s]; P[i * 3 + 1] = VP[s + 1]; P[i * 3 + 2] = VP[s + 2]; N[i * 3] = x * n; N[i * 3 + 1] = y * n; N[i * 3 + 2] = z * n; } RP.needsUpdate = RN.needsUpdate = true;
  }
  const hossz = (H.nf - 1) / H.fps;
  function kocka(t) {
    for (const q of sk) if (q.boneTexture) q.boneTexture.needsUpdate = true;
    const x = Math.min(t * H.fps, H.nf - 1), a = Math.floor(x), b = Math.min(a + 1, H.nf - 1), u = x - a, ug = a === b ? 0 : u;
    for (let s = 0; s < 3; s++) { const M = sk[s].boneMatrices; for (let i = 0; i < NB; i++) { const A = (a * 3 + s) * NB * 12 + i * 12, B = (b * 3 + s) * NB * 12 + i * 12, o = i * 16; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) M[o + c * 4 + r] = an[A + r * 4 + c] * (1 - ug) + an[B + r * 4 + c] * ug; M[o + 3] = M[o + 7] = M[o + 11] = 0; M[o + 15] = 1;
      if (s === 2) { const sz = Math.hypot(an[A], an[A + 4], an[A + 8]) * (1 - ug) + Math.hypot(an[B], an[B + 4], an[B + 8]) * ug; let l = 1 / Math.hypot(M[o], M[o + 1], M[o + 2]); M[o] *= l; M[o + 1] *= l; M[o + 2] *= l; const d = M[o] * M[o + 4] + M[o + 1] * M[o + 5] + M[o + 2] * M[o + 6]; M[o + 4] -= d * M[o]; M[o + 5] -= d * M[o + 1]; M[o + 6] -= d * M[o + 2]; l = 1 / Math.hypot(M[o + 4], M[o + 5], M[o + 6]); M[o + 4] *= l; M[o + 5] *= l; M[o + 6] *= l; M[o + 8] = M[o + 1] * M[o + 6] - M[o + 2] * M[o + 5]; M[o + 9] = M[o + 2] * M[o + 4] - M[o] * M[o + 6]; M[o + 10] = M[o] * M[o + 5] - M[o + 1] * M[o + 4]; if (sz < .999) for (const q of [0, 1, 2, 4, 5, 6, 8, 9, 10]) M[o + q] *= sz; } } }
    for (const m of me) m.visible = !!vi[a * 16 + m.userData.vis]; const l = !!vi[a * 16] && a < K.nf; for (const m of ruha) m.visible = l; if (l) anyag(a, u);
  }

  // ---- az optika: a szemvonal a díszlet látóhatárán, a talpak a díszlet padlóján
  const cam = new T.PerspectiveCamera();
  function meret(w, pr) {
    const k = w / HELY.W, h = HELY.H * k, {s, x0, y0, hy, d} = HELY, f = d * s;
    R.setPixelRatio(pr || Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(6e6 / (w * h)))); R.setSize(w, h);
    cam.position.set((HELY.W / 2 - x0) / s, (y0 - hy) / f * d, d); cam.rotation.set(0, 0, 0); cam.updateMatrixWorld();
    cam.projectionMatrix.makePerspective(-HELY.W / 2 / f, HELY.W / 2 / f, hy / f, -(HELY.H - hy) / f, 1, 400); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }
  let t = 0, el = 0, megy = false;
  const rajz = () => { kocka(t); erintkezes(); R.render(S, cam); idoben(t, hossz); };
  const hurok = n => { const d = el ? Math.min((n - el) / 1000, .1) : 0; el = n; t = Math.min(t + d, hossz); rajz(); if (t >= hossz) { megall(); rajz(); vegen(); } };
  function megall() { megy = false; R.setAnimationLoop(null); }
  meret(doboz.clientWidth || 1200); R.domElement.style.cssText = 'display:block;width:100%;height:100%'; doboz.append(R.domElement); kocka(0); R.compile(S, cam);
  const figyelo = proba ? null : new ResizeObserver(() => { const w = doboz.clientWidth; if (w > 0) { meret(w); if (!megy) rajz(); } }); if (figyelo) figyelo.observe(doboz);
  return {hossz, get t() { return t; }, get megy() { return megy; }, vaszon: R.domElement,
    lejatszik(kezd = 0) { t = kezd; el = 0; megy = true; R.setAnimationLoop(hurok); }, szunet() { megall(); }, folytat() { if (t < hossz) { el = 0; megy = true; R.setAnimationLoop(hurok); } },
    ugras(u) { megall(); t = Math.max(0, Math.min(hossz, u)); rajz(); rajz(); }, vegre() { megall(); t = hossz; rajz(); rajz(); }, meret(w, pr) { meret(w, pr); rajz(); },
    felszabadit() { megall(); S.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); R.dispose(); R.forceContextLoss(); R.domElement.remove(); figyelo && figyelo.disconnect(); }};
}
