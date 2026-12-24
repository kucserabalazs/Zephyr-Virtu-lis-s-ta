/* törés: bármelyik figura (több rész, több anyag) valódi, tömörnek látszó darabokra esik szét, a darabok fizikával mozognak */
import * as THREE from "three";
import { A, figAnyag, hatU } from "./anyag.js";
import { mag, zaj3, kor, lp, V, TAU, sima } from "./kozos.js";

/* ------------ sejtek: hol(p) -> darab sorszáma; elv(i, j, p) > 0, ha p inkább az i-hez tartozik (közel lineáris) ------------ */
export function voronoi(P, o = {}) {
  const n = P.length, w = o.zaj || 0, f = o.zf || 2.2, sk = o.sk || [1, 1, 1], S = P.map((p) => [p[0] * sk[0], p[1] * sk[1], p[2] * sk[2]]); const g = (p) => { if (!w) return [p[0] * sk[0], p[1] * sk[1], p[2] * sk[2]]; return [(p[0] + w * zaj3(p[0] * f, p[1] * f, p[2] * f)) * sk[0], (p[1] + w * zaj3(p[1] * f + 9, p[2] * f, p[0] * f)) * sk[1], (p[2] + w * zaj3(p[2] * f, p[0] * f + 5, p[1] * f)) * sk[2]]; };
  const d2 = (a, q) => (a[0] - q[0]) ** 2 + (a[1] - q[1]) ** 2 + (a[2] - q[2]) ** 2;
  const sx = Float64Array.from(S, (a) => a[0]), sy = Float64Array.from(S, (a) => a[1]), sz = Float64Array.from(S, (a) => a[2]);
  /* gyors út: G = torzított pont a k. helyen */
  const gyors = {
    g(x, y, z, G, k) { if (!w) { G[k] = x * sk[0]; G[k + 1] = y * sk[1]; G[k + 2] = z * sk[2]; return; } const X = x * f, Y = y * f, Z = z * f; G[k] = (x + w * zaj3(X, Y, Z)) * sk[0]; G[k + 1] = (y + w * zaj3(Y + 9, Z, X)) * sk[1]; G[k + 2] = (z + w * zaj3(Z, X + 5, Y)) * sk[2]; },
    hol(G, k) { const x = G[k], y = G[k + 1], z = G[k + 2]; let b = 0, m = 1e9; for (let i = 0; i < n; i++) { const a = sx[i] - x, c = sy[i] - y; let d = a * a + c * c; if (d >= m) continue; const e = sz[i] - z; d += e * e; if (d < m) { m = d; b = i; } } return b; },
    elv(i, j, G, k) { const x = G[k], y = G[k + 1], z = G[k + 2], a = sx[j] - x, b = sy[j] - y, c = sz[j] - z, d = sx[i] - x, e = sy[i] - y, h = sz[i] - z; return (a * a + b * b + c * c) - (d * d + e * e + h * h); }
  };
  return { n, gyors, hol(p) { const q = g(p); let b = 0, m = 1e9; for (let i = 0; i < n; i++) { const d = d2(S[i], q); if (d < m) { m = d; b = i; } } return b; }, elv(i, j, p) { const q = g(p); return d2(S[j], q) - d2(S[i], q); }, szomsz(i) { return P.map((_, j) => j).filter((j) => j !== i).sort((a, b) => d2(S[a], S[i]) - d2(S[b], S[i])).slice(0, 13); }, sik(i, j) { const a = P[i], b = P[j], k = V((b[0] - a[0]) * sk[0] * sk[0], (b[1] - a[1]) * sk[1] * sk[1], (b[2] - a[2]) * sk[2] * sk[2]), L = k.length(); k.divideScalar(L); let c = 0; for (let q = 0; q < 3; q++) c += (S[j][q] ** 2 - S[i][q] ** 2) / 2; return { n: k, d: c / L }; } };
}
/* egymás utáni szeletek: L = [{n:[x,y,z], d}] (a k. sík a k. és k+1. darab között) */
export function szeletek(L, o = {}) {
  const w = o.zaj || 0, f = o.zf || 3, g = L.map((s) => { const n = V(...s.n).normalize(); return { n, d: s.d }; }); const e = (k, p) => g[k].n.x * p[0] + g[k].n.y * p[1] + g[k].n.z * p[2] - g[k].d + (w ? w * (zaj3(p[0] * f + k * 7, p[1] * f, p[2] * f) + .5 * zaj3(p[0] * f * 2.3, p[1] * f * 2.3 + k * 3, p[2] * f * 2.3)) : 0);
  return { n: L.length + 1, hol(p) { let k = 0; while (k < g.length && e(k, p) > 0) k++; return k; }, elv(i, j, p) { return j > i ? -e(i, p) : e(i - 1, p); }, szomsz(i) { const r = []; if (i > 0) r.push(i - 1); if (i < g.length) r.push(i + 1); return r; }, sik(i, j) { return j > i ? { n: g[i].n, d: g[i].d } : { n: g[i - 1].n.clone().negate(), d: -g[i - 1].d }; } };
}
/* körcikkek a z tengely körül (kormánykerék íveihez) + agy */
export function cikkek(k, a0 = 0, belul = .34) {
  const an = (p) => ((Math.atan2(p[0], p[1]) - a0) / TAU * k % k + k) % k; return { n: k + 1, hol(p) { if (Math.hypot(p[0], p[1]) < belul) return k; return Math.floor(an(p)) % k; }, elv(i, j, p) { const r = Math.hypot(p[0], p[1]); if (i === k) return belul - r; if (j === k) return r - belul; const m = ((i + 1) % k === j ? i + 1 : i) * TAU / k + a0, s = Math.sin(m) * p[1] - Math.cos(m) * p[0]; return (i + 1) % k === j ? s : -s; }, szomsz() { return []; }, sik() { return null; } };
}
/* két felosztás egyben: fent(p) > 0 esetén az A, különben a B szerint */
export function osszetett(A, B, fent) { const n = A.n; return { n: n + B.n, hol(p) { return fent(p) > 0 ? A.hol(p) : n + B.hol(p); }, elv(i, j, p) { if (i < n && j < n) return A.elv(i, j, p); if (i >= n && j >= n) return B.elv(i - n, j - n, p); return i < n ? fent(p) : -fent(p); }, szomsz(i) { return i < n ? [] : B.szomsz(i - n).map((k) => k + n); }, sik(i, j) { return i < n || j < n ? null : B.sik(i - n, j - n); } }; }
/* a kormánykerék teljes szétbontása: k fogantyú (0..k-1), k ív (k..2k-1), agy (2k) */
export function kerekSejt(k, a0, hub, rr) {
  const kr = (i) => (i < k ? 2 : i < 2 * k ? 1 : 0), an = (p) => Math.floor(((Math.atan2(p[0], p[1]) - a0) / TAU * k % k + k) % k) % k; return { n: 2 * k + 1, hol(p) { const r = Math.hypot(p[0], p[1]); return r < hub ? 2 * k : an(p) + (r > rr ? 0 : k); }, elv(i, j, p) { const r = Math.hypot(p[0], p[1]), a = kr(i), b = kr(j); if (a !== b) { const h = Math.max(a, b) === 2 ? rr : hub; return a > b ? r - h : h - r; } const u = i % k, w = j % k, m = ((u + 1) % k === w ? u + 1 : u) * TAU / k + a0, s = Math.sin(m) * p[1] - Math.cos(m) * p[0]; return (u + 1) % k === w ? s : -s; }, szomsz() { return []; }, sik() { return null; } };
}
/* ------------ mi van a test belsejében: szintenkénti sugár-térkép a külső felületről ------------ */
export function belso(geok, ny = 72, na = 44) {
  let y0 = 1e9, y1 = -1e9, db = 0; geok.forEach((g) => { g.computeBoundingBox(); y0 = Math.min(y0, g.boundingBox.min.y); y1 = Math.max(y1, g.boundingBox.max.y); db += g.index ? g.index.count : g.attributes.position.count; }); const H = (y1 - y0) || 1;
  /* háromszögenként hét mintapont: szint (K) és vízszintes helyzet (X, Z) */
  const n = db / 3 * 7, K = new Uint8Array(n), X = new Float64Array(n), Z = new Float64Array(n), U = [0, .5, 0, .5, .33, 1, 0], W = [0, 0, .5, .5, .33, 0, 1]; let e = 0; const ky = ny / H;
  for (const g of geok) { const p = g.attributes.position.array, I = g.index ? g.index.array : null, m = I ? I.length : p.length / 3; for (let i = 0; i < m; i += 3) { const a = (I ? I[i] : i) * 3, b = (I ? I[i + 1] : i + 1) * 3, c = (I ? I[i + 2] : i + 2) * 3, ax = p[a], ay = p[a + 1], az = p[a + 2], bx = p[b], by = p[b + 1], bz = p[b + 2], qx = p[c], qy = p[c + 1], qz = p[c + 2]; for (let s = 0; s < 7; s++) { const u = U[s], v = W[s], w = 1 - u - v, k = Math.floor((ay * w + by * u + qy * v - y0) * ky); K[e] = k < 0 ? 0 : k > ny - 1 ? ny - 1 : k; X[e] = ax * w + bx * u + qx * v; Z[e] = az * w + bz * u + qz * v; e++; } } }
  const mn = new Float64Array(ny * 4); for (let k = 0; k < ny; k++) { mn[k * 4] = mn[k * 4 + 2] = 1e9; mn[k * 4 + 1] = mn[k * 4 + 3] = -1e9; }
  for (let i = 0; i < e; i++) { const m = K[i] * 4, x = X[i], z = Z[i]; if (x < mn[m]) mn[m] = x; if (x > mn[m + 1]) mn[m + 1] = x; if (z < mn[m + 2]) mn[m + 2] = z; if (z > mn[m + 3]) mn[m + 3] = z; }
  const cx = new Float32Array(ny), cz = new Float32Array(ny); for (let k = 0; k < ny; k++) { const m = k * 4; cx[k] = mn[m + 1] > mn[m] ? (mn[m] + mn[m + 1]) / 2 : 0; cz[k] = mn[m + 3] > mn[m + 2] ? (mn[m + 2] + mn[m + 3]) / 2 : 0; } for (let it = 0; it < 2; it++) for (let k = 1; k < ny - 1; k++) { cx[k] = (cx[k - 1] + cx[k] * 2 + cx[k + 1]) / 4; cz[k] = (cz[k - 1] + cz[k] * 2 + cz[k + 1]) / 4; }
  const R = new Float32Array(ny * na), kn = na / TAU; for (let i = 0; i < e; i++) { const k = K[i], dx = X[i] - cx[k], dz = Z[i] - cz[k]; let a = Math.atan2(dz, dx); if (a < 0) a += TAU; let j = Math.floor(a * kn); if (j >= na) j -= na; j += k * na; const r = Math.sqrt(dx * dx + dz * dz); if (r > R[j]) R[j] = r; }
  for (let k = 0; k < ny; k++) for (let it = 0; it < na; it++) { let j = 0; for (let a = 0; a < na; a++) if (!R[k * na + a]) { const u = R[k * na + (a + 1) % na], w = R[k * na + (a + na - 1) % na]; if (u || w) { R[k * na + a] = u && w ? (u + w) / 2 : u || w; j = 1; } } if (!j) break; }
  const q = (k, x, z) => { const dx = x - cx[k], dz = z - cz[k]; let a = Math.atan2(dz, dx); if (a < 0) a += TAU; a = a * kn - .5; const t = Math.floor(a), a0 = t < 0 ? t + na : t % na, a1 = a0 + 1 === na ? 0 : a0 + 1, r = R[k * na + a0]; return r + (R[k * na + a1] - r) * (a - t) - Math.sqrt(dx * dx + dz * dz); };
  const bel = (p) => { const x = p[0], y = p[1], z = p[2]; if (y < y0 || y > y1) return -Math.max(y0 - y, y - y1); const t = (y - y0) * ky - .5, t0 = Math.floor(t), k0 = t0 < 0 ? 0 : t0 > ny - 1 ? ny - 1 : t0, k1 = k0 + 1 < ny ? k0 + 1 : ny - 1, a = q(k0, x, z); let r = k0 === k1 || t <= k0 ? a : a + (q(k1, x, z) - a) * Math.min(1, t - k0); r = Math.min(r, (y1 - y) * 1.2, (y - y0) * 1.2); return r; }; return bel;
}
/* ------------ bővülő háló (helyzet, irány, minta, anyag, darab-sorszám, háromszögek) ------------ */
class Halo {
  constructor(n) { this.n = this.i = 0; this.P = new Float32Array(n * 3); this.N = new Float32Array(n * 3); this.U = new Float32Array(n * 2); this.C = new Uint8Array(n * 4); this.S = new Uint16Array(n); this.I = new Uint32Array(n * 6); }
  hely(v, h) { const no = (A, k) => { if (A.length >= k) return A; const B = new A.constructor(Math.max(k, Math.ceil(A.length * 1.6))); B.set(A); return B; }, m = this.n + v; if (this.S.length < m) { this.S = no(this.S, m); const c = this.S.length; this.P = no(this.P, c * 3); this.N = no(this.N, c * 3); this.U = no(this.U, c * 2); this.C = no(this.C, c * 4); } if (this.I.length < this.i + h) this.I = no(this.I, this.i + h); }
  cs(x, y, z, a, b, c, u, v, r, g, b2, s) { const n = this.n++, k = n * 3; this.P[k] = x; this.P[k + 1] = y; this.P[k + 2] = z; this.N[k] = a; this.N[k + 1] = b; this.N[k + 2] = c; this.U[n * 2] = u; this.U[n * 2 + 1] = v; const q = n * 4; this.C[q] = r; this.C[q + 1] = g; this.C[q + 2] = b2; this.C[q + 3] = 255; this.S[n] = s; return n; }
  hsz(a, b, c) { this.I[this.i++] = a; this.I[this.i++] = b; this.I[this.i++] = c; }
}
/* ------------ egy háló szétvágása sejtek szerint ------------ */
const SOR = 12, _qa = new Float64Array(SOR * 16), _qb = new Float64Array(SOR * 16), _pp = [0, 0, 0], _dd = new Float64Array(16);
function vag(g, cel) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array, C = g.attributes.aC.array, I = g.index.array, nv = P.length / 3, hol = new Int16Array(nv), gy = cel.gyors, G = gy ? new Float64Array(nv * 3) : null;
  for (let i = 0; i < nv; i++) { const k = i * 3; if (gy) { gy.g(P[k], P[k + 1], P[k + 2], G, k); hol[i] = gy.hol(G, k); } else { _pp[0] = P[k]; _pp[1] = P[k + 1]; _pp[2] = P[k + 2]; hol[i] = cel.hol(_pp); } }
  const ki = new Halo(Math.ceil(nv * 1.7) + 64), uj = new Int32Array(nv).fill(-1), tesz = (i, s) => { if (uj[i] >= 0) return uj[i]; const k = i * 3, c = i * 4; return (uj[i] = ki.cs(P[k], P[k + 1], P[k + 2], N[k], N[k + 1], N[k + 2], U[i * 2], U[i * 2 + 1], C[c], C[c + 1], C[c + 2], s)); };
  /* a sokszög egy csúcsa: helyzet, irány, minta, forráscsúcs, torzított pont */
  const csu = (Q, o, i) => { const k = i * 3; Q[o] = P[k]; Q[o + 1] = P[k + 1]; Q[o + 2] = P[k + 2]; Q[o + 3] = N[k]; Q[o + 4] = N[k + 1]; Q[o + 5] = N[k + 2]; Q[o + 6] = U[i * 2]; Q[o + 7] = U[i * 2 + 1]; Q[o + 8] = i; if (gy) { Q[o + 9] = G[k]; Q[o + 10] = G[k + 1]; Q[o + 11] = G[k + 2]; } }; const jel = [0, 0, 0];
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t], b = I[t + 1], c = I[t + 2], x = hol[a], y = hol[b], z = hol[c]; ki.hely(18, 36); if (x === y && y === z) { const u = tesz(a, x), v = tesz(b, x), w = tesz(c, x); ki.hsz(u, v, w); continue; }
    let nj = 1; jel[0] = x; if (y !== x) jel[nj++] = y; if (z !== x && z !== y) jel[nj++] = z;
    for (let e = 0; e < nj; e++) {
      const i = jel[e]; let Q = _qa, R = _qb, m = 3; csu(Q, 0, a); csu(Q, SOR, b); csu(Q, SOR * 2, c);
      for (let f = 0; f < nj; f++) {
        if (f === e || !m) continue; const j = jel[f]; for (let k = 0; k < m; k++) { const o = k * SOR; if (gy) _dd[k] = gy.elv(i, j, Q, o + 9); else { _pp[0] = Q[o]; _pp[1] = Q[o + 1]; _pp[2] = Q[o + 2]; _dd[k] = cel.elv(i, j, _pp); } }
        let n = 0; for (let k = 0; k < m; k++) { const l = (k + 1) % m, d = _dd[k], h = _dd[l], o = k * SOR; if (d >= 0) { const r = n++ * SOR; for (let q = 0; q < SOR; q++) R[r + q] = Q[o + q]; } if ((d >= 0) !== (h >= 0)) { const v = d / (d - h), r = n++ * SOR, p = l * SOR; for (let q = 0; q < 8; q++) R[r + q] = Q[o + q] + (Q[p + q] - Q[o + q]) * v; R[r + 8] = Q[o + 8]; if (gy && nj > 2) gy.g(R[r], R[r + 1], R[r + 2], R, r + 9); } }
        const q = Q; Q = R; R = q; m = n;
      }
      if (m < 3) continue; const o0 = ki.n; for (let k = 0; k < m; k++) { const o = k * SOR, u = Q[o + 3], v = Q[o + 4], w = Q[o + 5], l = 1 / (Math.sqrt(u * u + v * v + w * w) || 1), q = Q[o + 8] * 4; ki.cs(Q[o], Q[o + 1], Q[o + 2], u * l, v * l, w * l, Q[o + 6], Q[o + 7], C[q], C[q + 1], C[q + 2], i); } for (let k = 1; k < m - 1; k++) ki.hsz(o0, o0 + k, o0 + k + 1);
    }
  }
  return ki;
}
/* a törésfelületek: a vágósíkokon rácsozott, a test belsejére vágott lapok */
const _la = new Float64Array(64), _lb = new Float64Array(64);
function lapok(cel, bel, kp, sug, ki, h, durva) {
  const M = 47 * 47, F = new Float32Array(M), J = new Uint8Array(M), X = new Float64Array(M * 3), nk = new Int32Array(M), nh = new Int32Array(M), nf = new Int32Array(M), L = [0, 0, 0, 0, 0, 0, 0, 0], p = [0, 0, 0];
  for (let i = 0; i < cel.n; i++) {
    const SZ = cel.szomsz(i), SI = SZ.map((j) => cel.sik(i, j)); for (let e0 = 0; e0 < SZ.length; e0++) {
      const s = SI[e0]; if (!s) continue; const n = s.n, c = kp[i], t = s.d - (n.x * c[0] + n.y * c[1] + n.z * c[2]); if (Math.abs(t) > sug[i] * 1.3 + .2) continue; const o = V(c[0] + n.x * t, c[1] + n.y * t, c[2] + n.z * t), u = Math.abs(n.y) < .9 ? V(0, 1, 0).cross(n).normalize() : V(1, 0, 0).cross(n).normalize(), w = n.clone().cross(u), r = sug[i] * 1.25 + h, m = Math.min(46, Math.ceil(r * 2 / h)), st = r * 2 / m, sr = m + 1, S = SI.filter((q, k) => q && k !== e0), ns = S.length;
      /* a lap körvonala: a négyzetet a szomszédos vágósíkokkal vágjuk le; csak a befoglaló téglalapjában számolunk tovább */
      let A3 = _la, B3 = _lb, np = 4; A3[0] = -r; A3[1] = -r; A3[2] = r; A3[3] = -r; A3[4] = r; A3[5] = r; A3[6] = -r; A3[7] = r;
      for (let q = 0; q < ns && np; q++) { const N = S[q].n, c0 = S[q].d - (N.x * o.x + N.y * o.y + N.z * o.z), cu = N.x * u.x + N.y * u.y + N.z * u.z, cw = N.x * w.x + N.y * w.y + N.z * w.z; let k = 0; for (let e = 0; e < np; e++) { const f = (e + 1) % np, x = A3[e * 2], y = A3[e * 2 + 1], x2 = A3[f * 2], y2 = A3[f * 2 + 1], d = c0 - cu * x - cw * y, g = c0 - cu * x2 - cw * y2; if (d >= 0) { B3[k++] = x; B3[k++] = y; } if ((d >= 0) !== (g >= 0)) { const v = d / (d - g); B3[k++] = x + (x2 - x) * v; B3[k++] = y + (y2 - y) * v; } } const t2 = A3; A3 = B3; B3 = t2; np = k >> 1; }
      if (np < 3) continue; let u0 = 1e9, u1 = -1e9, w0 = 1e9, w1 = -1e9; for (let e = 0; e < np; e++) { const x = A3[e * 2], y = A3[e * 2 + 1]; if (x < u0) u0 = x; if (x > u1) u1 = x; if (y < w0) w0 = y; if (y > w1) w1 = y; }
      const a0 = Math.max(0, Math.floor((u0 + r) / st) - 1), a1 = Math.min(m, Math.ceil((u1 + r) / st) + 1), b0 = Math.max(0, Math.floor((w0 + r) / st) - 1), b1 = Math.min(m, Math.ceil((w1 + r) / st) + 1); let van = 0;
      for (let b = b0; b <= b1; b++) for (let a = a0, k = b * sr + a0; a <= a1; a++, k++) { const A2 = a * st - r, W = b * st - r, x = o.x + u.x * A2 + w.x * W, y = o.y + u.y * A2 + w.y * W, z = o.z + u.z * A2 + w.z * W; X[k * 3] = x; X[k * 3 + 1] = y; X[k * 3 + 2] = z; let j = 1; for (let q = 0; q < ns; q++) { const N = S[q].n; if (S[q].d - (N.x * x + N.y * y + N.z * z) <= 0) { j = 0; break; } } J[k] = j; van |= j; }
      if (!van) continue; van = 0;
      for (let b = b0; b <= b1; b++) for (let a = a0, k = b * sr + a0; a <= a1; a++, k++) {
        nk[k] = nh[k] = nf[k] = -1; if (!J[k] && !(a > a0 && J[k - 1]) && !(a < a1 && J[k + 1]) && !(b > b0 && J[k - sr]) && !(b < b1 && J[k + sr])) { F[k] = -1; continue; }
        p[0] = X[k * 3]; p[1] = X[k * 3 + 1]; p[2] = X[k * 3 + 2]; let f = bel(p); if (f > 0) for (let q = 0; q < ns; q++) { const N = S[q].n, e = S[q].d - (N.x * p[0] + N.y * p[1] + N.z * p[2]); if (e < f) f = e; if (f <= 0) break; } F[k] = f; if (f > 0) { van = 1; if (durva) { const z = durva * (zaj3(p[0] * 3, p[1] * 3, p[2] * 3) * .7 + zaj3(p[0] * 8, p[1] * 8, p[2] * 8) * .4) * kor(f * 9); X[k * 3] += n.x * z; X[k * 3 + 1] += n.y * z; X[k * 3 + 2] += n.z * z; } }
      }
      if (!van) continue;
      const cs = (x, y, z) => ki.cs(x, y, z, n.x, n.y, n.z, 0, 0, 235, A.TORES, 0, i);
      for (let b = b0; b < b1; b++) for (let a = a0; a < a1; a++) {
        const k0 = b * sr + a, k1 = k0 + 1, k2 = k1 + sr, k3 = k0 + sr; if (F[k0] <= 0 && F[k1] <= 0 && F[k2] <= 0 && F[k3] <= 0) continue; ki.hely(8, 24); let l = 0;
        for (let e = 0; e < 4; e++) {
          const q = e === 0 ? k0 : e === 1 ? k1 : e === 2 ? k2 : k3, v = e === 0 ? k1 : e === 1 ? k2 : e === 2 ? k3 : k0, d = F[q], g = F[v]; if (d > 0) { if (nk[q] < 0) nk[q] = cs(X[q * 3], X[q * 3 + 1], X[q * 3 + 2]); L[l++] = nk[q]; }
          if ((d > 0) !== (g > 0)) { const T = e === 0 || e === 2 ? nh : nf, z = Math.min(q, v); if (T[z] < 0) { const f = d / (d - g); T[z] = cs(lp(X[q * 3], X[v * 3], f), lp(X[q * 3 + 1], X[v * 3 + 1], f), lp(X[q * 3 + 2], X[v * 3 + 2], f)); } L[l++] = T[z]; }
        }
        for (let e = 1; e < l - 1; e++) ki.hsz(L[0], L[e], L[e + 1]);
      }
    }
  }
}
/* helyi háló világhelyzetbe számolva (a mozgatásokkal együtt) */
export function sutve(mesh, poz) { const m = mesh.matrixWorld, g0 = poz || mesh.geometry, g = new THREE.BufferGeometry(), P = g0.attributes.position.array, N = g0.attributes.normal.array, n = P.length / 3, p2 = new Float32Array(n * 3), n2 = new Float32Array(n * 3), e = m.elements, nm = new THREE.Matrix3().getNormalMatrix(m).elements; for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], a = N[i * 3], b = N[i * 3 + 1], c = N[i * 3 + 2]; p2[i * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; p2[i * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; p2[i * 3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; const u = nm[0] * a + nm[3] * b + nm[6] * c, v = nm[1] * a + nm[4] * b + nm[7] * c, w = nm[2] * a + nm[5] * b + nm[8] * c, l = 1 / (Math.sqrt(u * u + v * v + w * w) || 1); n2[i * 3] = u * l; n2[i * 3 + 1] = v * l; n2[i * 3 + 2] = w * l; } g.setAttribute("position", new THREE.BufferAttribute(p2, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n2, 3)); g.setAttribute("uv", g0.attributes.uv); g.setAttribute("aC", g0.attributes.aC); g.setIndex(g0.index); return g; }

/* ------------ törött test: L = [{mesh, geo?, tex, maszk, belul:bool}] ------------ */
export class Torott {
  constructor(vil, terk, cs, L, cel, o = {}) {
    this.v = vil; this.o = o; this.G = new THREE.Group(); this.hat = o.hat || hatU(); const gek = L.map((l) => sutve(l.mesh, l.geo)); const kiG = []; if (typeof cel === "function") { const bg = gek.filter((g, i) => L[i].belul !== false); this.bel = o.bel || belso(bg.length ? bg : gek); const bx = new THREE.Box3(); gek.forEach((g) => { g.computeBoundingBox(); bx.union(g.boundingBox); }); this.doboz = [bx.min.toArray(), bx.max.toArray()]; cel = cel(this.bel, this.doboz); o = Object.assign({}, o, { bel: this.bel }); } const n = this.n = cel.n; this.cel = cel; const kp = Array.from({ length: n }, () => [0, 0, 0]), db = new Float32Array(n);
    const K = new Float64Array(n * 3); gek.forEach((g) => { const ki = vag(g, cel), P = ki.P, S = ki.S; kiG.push(ki); for (let i = 0; i < ki.n; i++) { const s = S[i], k = s * 3, q = i * 3; K[k] += P[q]; K[k + 1] += P[q + 1]; K[k + 2] += P[q + 2]; db[s]++; } });
    for (let i = 0; i < n; i++) if (db[i]) { for (let k = 0; k < 3; k++) kp[i][k] = K[i * 3 + k] /= db[i]; } const sug = new Float32Array(n); kiG.forEach((ki) => { const P = ki.P, S = ki.S; for (let i = 0; i < ki.n; i++) { const s = S[i], q = i * 3, x = P[q] - K[s * 3], y = P[q + 1] - K[s * 3 + 1], z = P[q + 2] - K[s * 3 + 2], d = x * x + y * y + z * z; if (d > sug[s]) sug[s] = d; } }); for (let i = 0; i < n; i++) sug[i] = Math.sqrt(sug[i]);
    const lapK = new Halo(4096); if (!o.ureges) { const bg = gek.filter((g, i) => L[i].belul !== false); if (bg.length) lapok(cel, o.bel || belso(bg), kp, sug, lapK, o.h || .045, o.durva == null ? .018 : o.durva); }
    /* darabonkénti helyzet-textúra */
    this.D = new Float32Array(n * 12); this.T = new THREE.DataTexture(this.D, 3, n, THREE.RGBAFormat, THREE.FloatType); this.T.minFilter = this.T.magFilter = THREE.NearestFilter; this.T.needsUpdate = true; const szil = { tex: this.T, n };
    const epit = (ki, an) => { if (!ki.i) return null; const g = new THREE.BufferGeometry(), e = ki.n, I = ki.I.subarray(0, ki.i); g.setAttribute("position", new THREE.BufferAttribute(ki.P.slice(0, e * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(ki.N.slice(0, e * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(ki.U.slice(0, e * 2), 2)); g.setAttribute("aC", new THREE.BufferAttribute(ki.C.slice(0, e * 4), 4, true)); g.setAttribute("aSz", new THREE.BufferAttribute(Float32Array.from(ki.S.subarray(0, e)), 1)); g.setIndex(new THREE.BufferAttribute(e > 65535 ? I.slice() : Uint16Array.from(I), 1)); const m = figAnyag({ cs, tex: an.tex && terk[an.tex], maszk: an.maszk, hatas: this.hat, szil, k: o.k || 1 }); const q = new THREE.Mesh(g, m); q.customDepthMaterial = m.userData.arny; q.frustumCulled = false; q.castShadow = q.receiveShadow = true; this.G.add(q); return q; };
    this.m = kiG.map((ki, i) => epit(ki, L[i])).filter(Boolean); const lm = epit(lapK, {}); if (lm) this.m.push(lm);
    /* fizikai testek */
    this.t = []; const ir = new Float64Array(42); for (let i = 0; i < 14; i++) { const y = 1 - (i + .5) / 7, r = Math.sqrt(1 - y * y), a = i * 2.39996; ir[i * 3] = Math.cos(a) * r; ir[i * 3 + 1] = y; ir[i * 3 + 2] = Math.sin(a) * r; } const mx = new Float32Array(n * 14).fill(-1e9), mp = new Float64Array(n * 42); [...kiG, lapK].forEach((ki) => { const P = ki.P, S = ki.S; for (let i = 0; i < ki.n; i++) { const s = S[i], q = i * 3, x = P[q] - K[s * 3], y = P[q + 1] - K[s * 3 + 1], z = P[q + 2] - K[s * 3 + 2], b = s * 14; for (let k = 0; k < 14; k++) { const d = x * ir[k * 3] + y * ir[k * 3 + 1] + z * ir[k * 3 + 2]; if (d > mx[b + k]) { mx[b + k] = d; const o = (b + k) * 3; mp[o] = x; mp[o + 1] = y; mp[o + 2] = z; } } } });
    const tam = Array.from({ length: n }, (_, s) => { const L = []; for (let k = 0; k < 14; k++) if (mx[s * 14 + k] > -1e8) { const o = (s * 14 + k) * 3; L.push([mp[o], mp[o + 1], mp[o + 2]]); } return L; });
    for (let i = 0; i < n; i++) { this.t.push({ i, c: V(...kp[i]), p: V(...kp[i]), v: V(0, 0, 0), q: new THREE.Quaternion(), w: V(0, 0, 0), r: Math.max(.02, sug[i]), tam: tam[i].map((a) => V(...a)), el: db[i] > 0, s: 1, ho: 0, all: 1, alszik: 0 }); } this.ir();
  }
  ir() { const D = this.D; for (const b of this.t) { const o = b.i * 12; D[o] = b.p.x; D[o + 1] = b.p.y; D[o + 2] = b.p.z; D[o + 3] = b.el ? b.s : 0; D[o + 4] = b.q.x; D[o + 5] = b.q.y; D[o + 6] = b.q.z; D[o + 7] = b.q.w; D[o + 8] = b.c.x; D[o + 9] = b.c.y; D[o + 10] = b.c.z; D[o + 11] = b.ho; } this.T.needsUpdate = true; }
  /* a figura pillanatnyi elmozdulásához igazítja a darabokat: M a nyugalmi helyzethez képesti elmozdulás */
  illeszt(M) { const q = new THREE.Quaternion(), p = V(0, 0, 0), s = V(1, 1, 1); M.decompose(p, q, s); this.t.forEach((b) => { b.p.copy(b.c).applyMatrix4(M); b.q.copy(q); b.s = s.x; }); this.ir(); }
  /* robbanás: középpont, sebesség, felfelé hajtás, pörgés */
  robban(k, e, fel = .5, por = 6, szoras = .35, r = Math.random) { for (const b of this.t) { const d = b.p.clone().sub(k), l = d.length() || .01; d.divideScalar(l); const s = e / (1 + l * .7) * (1 - szoras + 2 * szoras * r()); b.v.addScaledVector(d, s); b.v.y += fel * e * (.5 + r()); b.w.set((r() - .5) * por * 2, (r() - .5) * por * 2, (r() - .5) * por * 2); b.all = 0; } }
  szabad(f) { this.t.forEach((b) => { if (!f || f(b)) b.all = 0; }); }
  /* egy lépés; talaj(x,z) -> magasság, csobb(b) ha vízbe ér */
  lep(dt, o = {}) {
    const g = o.g == null ? 9.8 : o.g, talaj = o.talaj || talajM, n = Math.max(1, Math.ceil(dt / .009)), h = dt / n; const tmp = _t, r = _r2;
    for (const b of this.t) {
      if (b.all || !b.el) continue; if (b.elsull) { b.p.addScaledVector(b.v, dt); b.v.multiplyScalar(Math.pow(.12, dt)); b.v.y -= .55 * dt; porgat(b, dt); if (b.p.y < -4) b.el = false; continue; } if (b.alszik > .6) continue;
      for (let k = 0; k < n; k++) {
        b.v.y -= g * h; b.v.multiplyScalar(1 - .12 * h); b.w.multiplyScalar(1 - .25 * h); b.p.addScaledVector(b.v, h); porgat(b, h); if (b.p.y - b.r > .3 && b.v.y > 0) continue; let ero = 0;
        for (const s of b.tam) { r.copy(s).multiplyScalar(b.s).applyQuaternion(b.q); const x = b.p.x + r.x, y = b.p.y + r.y, z = b.p.z + r.z, ta = talaj(x, z); if (ta === null) { if (y < -1.42 && b.p.y < -1.35) { b.elsull = 1; if (o.csobb) o.csobb(b); break; } continue; } const m = ta - y; if (m <= 0) continue; if (m > .35 && talaj(b.p.x, b.p.z) !== ta) { /* a perem oldalába ért */ const kx = Math.abs(x) > Math.abs(z); if (kx) b.v.x = Math.sign(x) * Math.max(.25, Math.abs(b.v.x) * .4); else b.v.z = Math.sign(z) * Math.max(.25, Math.abs(b.v.z) * .4); b.p.x += kx ? Math.sign(x) * .02 : 0; b.p.z += kx ? 0 : Math.sign(z) * .02; continue; }
          tmp.copy(b.w).cross(r).add(b.v); const vn = tmp.y; b.p.y += m * .55; const I = .42 * b.r * b.r; if (vn < 0) { const e = vn < -.8 ? (o.pattan == null ? .28 : o.pattan) : 0; const kn = 1 / (1 + (r.x * r.x + r.z * r.z) / I); const jn = -(1 + e) * vn * kn; b.v.y += jn; _f.set(0, jn, 0); _a.copy(r).cross(_f).divideScalar(I); b.w.add(_a); const vt = Math.hypot(tmp.x, tmp.z); if (vt > 1e-4) { const jt = Math.min(.55 * jn, vt * .5 * kn); _f.set(-tmp.x / vt * jt, 0, -tmp.z / vt * jt); b.v.add(_f); _a.copy(r).cross(_f).divideScalar(I); b.w.add(_a); } ero = Math.max(ero, -vn); } }
        const wl = b.w.length(); if (wl > 26) b.w.multiplyScalar(26 / wl); if (b.elsull) break; if (ero > .9 && o.koppan) o.koppan(b, ero);
      }
      if (b.v.lengthSq() < .012 && b.w.lengthSq() < .16) b.alszik += dt; else b.alszik = 0;
    }
    this.ir();
  }
  latszik(v) { this.G.visible = v; }
  torol() { this.G.removeFromParent(); this.m.forEach((q) => { q.geometry.dispose(); q.material.userData.arny && q.material.userData.arny.dispose(); q.material.dispose(); }); this.T.dispose(); }
}
const _t = V(0, 0, 0), _r2 = V(0, 0, 0), _f = V(0, 0, 0), _a = V(0, 0, 0), _dq = new THREE.Quaternion();
function porgat(b, h) { const l = b.w.length(); if (l < 1e-5) return; _dq.setFromAxisAngle(_a.copy(b.w).divideScalar(l), l * h); b.q.premultiply(_dq).normalize(); }
/* tábla: 0, keret: .02, stég: -.70, azon túl víz (null) */
export const talajM = (x, z) => { const a = Math.max(Math.abs(x), Math.abs(z)); if (a < 4.95) return a < 4.05 ? 0 : .022; if (a < 7 || (Math.abs(x) < 2.6 && z > 0 && z < 40)) return -.70; return null; };
/* pontok egy figurában a sejtekhez */
export function magpontok(bel, doboz, n, r, o = {}) { const P = [], [a, b] = doboz; let t = 0; while (P.length < n && t++ < 6000) { const p = [lp(a[0], b[0], r()), lp(a[1], b[1], Math.pow(r(), o.ypow || 1)), lp(a[2], b[2], r())]; if (bel(p) < (o.hatar || .02)) continue; const m = (o.tav || .16) * (1 - t / 7000); if (P.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < m)) continue; P.push(p); } return P; }
