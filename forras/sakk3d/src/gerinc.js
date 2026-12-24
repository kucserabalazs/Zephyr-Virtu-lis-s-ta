/* gerincre fűzött testek (csikóhal, polipkar): sok kis csont egy görbe mentén, sima átmenetekkel */
import * as THREE from "three";
import { V, kor, lp, sima, TAU } from "./kozos.js";
/* csúcsonként 4 csont, köbös B-spline súlyokkal */
export function bor(geo, n) {
  if (geo.attributes.skinIndex) return geo; const sp = geo.userData.sp, c = sp.length, I = new Uint8Array(c * 4), W = new Float32Array(c * 4);
  for (let i = 0; i < c; i++) { const x = kor(sp[i] * (n - 1), 0, n - 1), b = Math.floor(x), f = x - b, f2 = f * f, f3 = f2 * f, w = [(1 - 3 * f + 3 * f2 - f3) / 6, (4 - 6 * f2 + 3 * f3) / 6, (1 + 3 * f + 3 * f2 - 3 * f3) / 6, f3 / 6]; for (let k = 0; k < 4; k++) { I[i * 4 + k] = kor(b - 1 + k, 0, n - 1); W[i * 4 + k] = w[k]; } }
  geo.setAttribute("skinIndex", new THREE.BufferAttribute(I, 4)); geo.setAttribute("skinWeight", new THREE.BufferAttribute(W, 4)); return geo;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _e = new THREE.Vector3(1, 1, 1);
/* csontlánc: J = nyugalmi csuklópontok (hegytől a fejig), gy = gyökércsont sorszáma */
export class Lanc {
  constructor(geo, anyag, J, gy) {
    const n = this.n = J.length; this.J = J.map((p) => V(...p)); this.gy = gy; bor(geo, n); this.csont = []; const inv = []; for (let i = 0; i < n; i++) { const b = new THREE.Bone(); b.matrixAutoUpdate = false; this.csont.push(b); inv.push(new THREE.Matrix4().makeTranslation(-J[i][0], -J[i][1], -J[i][2])); }
    this.sk = new THREE.Skeleton(this.csont, inv); this.mesh = new THREE.SkinnedMesh(geo, anyag); this.mesh.frustumCulled = false; this.csont.forEach((b) => this.mesh.add(b)); this.mesh.bindMode = "attached"; this.mesh.bind(this.sk, new THREE.Matrix4()); this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.P = this.J.map((p) => p.clone()); this.Q = this.J.map(() => new THREE.Quaternion()); this.S = new Float32Array(n).fill(1);
  }
  /* szögek: minden csonthoz [bólintás (x), oldalra (z), csavarás (y)] az előzőhöz képest; a gyökértől két irányba számolva */
  allit(szog, alapP, alapQ) {
    const { n, gy, J, P, Q } = this; P[gy].copy(alapP || J[gy]); Q[gy].copy(alapQ || _q.identity());
    const rot = (o, s) => { _q2.setFromEuler(_eu.set(s[0], s[2], s[1], "YXZ")); return o.multiply(_q2); };
    for (let i = gy + 1; i < n; i++) { P[i].copy(J[i]).sub(J[i - 1]).applyQuaternion(Q[i - 1]).add(P[i - 1]); Q[i].copy(Q[i - 1]); rot(Q[i], szog(i)); }
    for (let i = gy - 1; i >= 0; i--) { Q[i].copy(Q[i + 1]); rot(Q[i], szog(i)); P[i].copy(J[i]).sub(J[i + 1]).applyQuaternion(Q[i]).add(P[i + 1]); }
    this.ir();
  }
  /* a csontok közvetlenül egy görbére fektetve: f(i) -> {p, q} */
  gorbere(f) { for (let i = 0; i < this.n; i++) { const o = f(i); this.P[i].copy(o.p); this.Q[i].copy(o.q); if (o.s != null) this.S[i] = o.s; } this.ir(); }
  ir() { for (let i = 0; i < this.n; i++) this.csont[i].matrix.compose(this.P[i], this.Q[i], _e.setScalar(this.S[i])); this.csont.forEach((b) => { b.matrixWorldNeedsUpdate = true; }); }
  /* kiszámolt csúcspontok a pillanatnyi pózban (szilánkokhoz) */
  suto() {
    const g = this.mesh.geometry, a = g.attributes, n = a.position.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), M = this.csont.map((b, i) => new THREE.Matrix4().compose(this.P[i], this.Q[i], _e.setScalar(this.S[i])).multiply(this.sk.boneInverses[i]).elements); const I = a.skinIndex.array, W = a.skinWeight.array, p = a.position.array, q = a.normal.array;
    for (let i = 0; i < n; i++) { let x = 0, y = 0, z = 0, u = 0, v = 0, w = 0; for (let k = 0; k < 4; k++) { const s = W[i * 4 + k]; if (!s) continue; const m = M[I[i * 4 + k]], X = p[i * 3], Y = p[i * 3 + 1], Z = p[i * 3 + 2], A = q[i * 3], B = q[i * 3 + 1], C = q[i * 3 + 2]; x += s * (m[0] * X + m[4] * Y + m[8] * Z + m[12]); y += s * (m[1] * X + m[5] * Y + m[9] * Z + m[13]); z += s * (m[2] * X + m[6] * Y + m[10] * Z + m[14]); u += s * (m[0] * A + m[4] * B + m[8] * C); v += s * (m[1] * A + m[5] * B + m[9] * C); w += s * (m[2] * A + m[6] * B + m[10] * C); } const l = 1 / (Math.hypot(u, v, w) || 1); P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; N[i * 3] = u * l; N[i * 3 + 1] = v * l; N[i * 3 + 2] = w * l; }
    const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(P, 3)); o.setAttribute("normal", new THREE.BufferAttribute(N, 3)); o.setAttribute("uv", a.uv); o.setAttribute("aC", a.aC); o.setIndex(g.index); o.computeBoundingSphere(); o.computeBoundingBox(); return o;
  }
}
const _eu = new THREE.Euler();
/* a csikóhal nyugalmi tartása: kissé dőlt törzs, hátul csigába tekeredett farok (a tervlap szerint) */
export function csikoAlap(J, o = {}) {
  const n = J.length, L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(J[i][1] - J[i - 1][1], J[i][2] - J[i - 1][2])); const S = L[n - 1], gy = L.findIndex((s) => s > S * (o.gy || .610));
  /* vastagság a hossz mentén (a farok hegyétől), a modellről mérve */
  const w = (s) => { const k = s / S; return k < .5 ? lp(.085, .345, Math.pow(k / .5, .95)) : lp(.345, .60, sima(.5, .72, k)); };
  /* csiga: belülről kifelé; a szomszédos menetek éppen érintkeznek */
  const s1 = S * (o.s1 || .44), R = []; let ph = 0, ro = .050, s = 0; const dp = .01;
  while (s < s1 && ph < 40) { const T = w(s); let ki = T; for (let k = R.length - 1; k >= 0; k--) if (ph - R[k][0] >= TAU) { ki = (T + R[k][2]) / 2; break; } const dro = ki * (o.sur || .93) / TAU; R.push([ph, ro, T, s]); s += Math.hypot(ro, dro) * dp; ro += dro * dp; ph += dp; }
  const kum = (x) => { let a = 0, b = R.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (R[m][3] < x) a = m; else b = m; } const k = (x - R[a][3]) / Math.max(1e-6, R[b][3] - R[a][3]); return lp(R[a][0], R[b][0], kor(k)); };
  /* a csiga és a törzs között egyre lazuló ív */
  const sz = new Float32Array(n), at = o.at || 2.2, Lg = L[gy], suly = (x) => { const k = kor((x - s1) / (Lg - s1)); return k - .5 * k * k * 1.0; }, ss = suly(Lg);
  for (let i = gy - 1; i >= 0; i--) { const a = Math.min(L[i], s1), b = Math.min(L[i + 1], s1); let d = kum(b) - kum(a); if (L[i + 1] > s1) d += (suly(Math.min(L[i + 1], Lg)) - suly(Math.max(L[i], s1))) / ss * at; sz[i] = d; }
  return { L, S, gy, csiga: sz, tot: R[R.length - 1][0], ro };
}
