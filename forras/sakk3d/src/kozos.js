/* közös segédek: átmenetek, véletlen, vektorok */
import * as THREE from "three";
/* fényhatások keverése: a szín hozzáadódik, az átlátszóság (a tükörkép takarása) nem változik */
export const OSSZEAD = { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
export const TAU = Math.PI * 2, PI = Math.PI;
export const kor = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lp = (a, b, k) => a + (b - a) * k;
export const inv = (a, b, x) => kor((x - a) / (b - a));
export const sima = (a, b, x) => { const k = kor((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const be2 = (k) => k * k, ki2 = (k) => 1 - (1 - k) * (1 - k), be3 = (k) => k * k * k, ki3 = (k) => 1 - Math.pow(1 - k, 3), ki5 = (k) => 1 - Math.pow(1 - k, 5);
export const kb = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const tul = (k, s = 1.70158) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
export const rugo = (k, f = 3, d = 5) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.exp(-d * k) * Math.cos(k * TAU * f));
/* szakasz: t a [a,b] időben 0→1, választható görbével */
export const sz = (t, a, b, e) => { const k = kor((t - a) / (b - a)); return e ? e(k) : k; };
/* csúcs: a..b..c között fel-le */
export const csucs = (t, a, b, c) => (t <= a || t >= c ? 0 : t < b ? sima(a, b, t) : 1 - sima(b, c, t));
/* kulcskockák: [[idő, érték, görbe?], …]; érték szám vagy tömb */
export function kulcs(t, K) {
  if (t <= K[0][0]) return K[0][1]; const n = K.length; if (t >= K[n - 1][0]) return K[n - 1][1];
  for (let i = 1; i < n; i++) if (t < K[i][0]) { const a = K[i - 1], b = K[i], e = b[2] || kb2, k = e((t - a[0]) / (b[0] - a[0])); return Array.isArray(a[1]) ? a[1].map((x, j) => lp(x, b[1][j], k)) : lp(a[1], b[1], k); }
}
export const kb2 = (k) => k * k * (3 - 2 * k);
/* ismételhető véletlen */
export function mag(s) { let a = (s | 0) ^ 0x6d2b79f5; const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.k = (a2, b2) => a2 + (b2 - a2) * f(); f.p = () => f() * 2 - 1; f.e = (n) => Math.floor(f() * n); return f; }
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const V3 = THREE.Vector3, Q4 = THREE.Quaternion, M4 = THREE.Matrix4;
/* egydimenziós és háromdimenziós sima zaj (számításokhoz) */
const Pz = (() => { const r = mag(77), p = new Uint8Array(512), a = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = r.e(i + 1);[a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 512; i++) p[i] = a[i & 255]; return p; })();
export function zaj3(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), fx = x - X, fy = y - Y, fz = z - Z, u = kb2(fx), v = kb2(fy), w = kb2(fz), h = (i, j, k) => Pz[(Pz[(Pz[(X + i) & 255] + Y + j) & 255] + Z + k) & 255] / 127.5 - 1;
  return lp(lp(lp(h(0, 0, 0), h(1, 0, 0), u), lp(h(0, 1, 0), h(1, 1, 0), u), v), lp(lp(h(0, 0, 1), h(1, 0, 1), u), lp(h(0, 1, 1), h(1, 1, 1), u), v), w);
}
export const zaj1 = (x) => { const X = Math.floor(x), f = x - X; return lp(Pz[X & 255], Pz[(X + 1) & 255], kb2(f)) / 127.5 - 1; };
/* térgörbe pontokon át (Catmull–Rom), t: 0..1 */
export function gorbe(P, t) { const n = P.length - 1, x = kor(t) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)], f2 = f * f, f3 = f2 * f; return b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f3)); }
