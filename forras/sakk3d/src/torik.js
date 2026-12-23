/* törés: bármelyik figura (több rész, több anyag) valódi, tömörnek látszó darabokra esik szét, a darabok fizikával mozognak */
import * as THREE from "three";
import { A, figAnyag, hatU } from "./anyag.js";
import { mag, zaj3, kor, lp, V, TAU, sima } from "./kozos.js";

/* ------------ sejtek: hol(p) -> darab sorszáma; elv(i, j, p) > 0, ha p inkább az i-hez tartozik (közel lineáris) ------------ */
export function voronoi(P, o = {}) {
  const n = P.length, w = o.zaj || 0, f = o.zf || 2.2, sk = o.sk || [1, 1, 1], S = P.map((p) => [p[0] * sk[0], p[1] * sk[1], p[2] * sk[2]]); const g = (p) => { if (!w) return [p[0] * sk[0], p[1] * sk[1], p[2] * sk[2]]; return [(p[0] + w * zaj3(p[0] * f, p[1] * f, p[2] * f)) * sk[0], (p[1] + w * zaj3(p[1] * f + 9, p[2] * f, p[0] * f)) * sk[1], (p[2] + w * zaj3(p[2] * f, p[0] * f + 5, p[1] * f)) * sk[2]]; };
  const d2 = (a, q) => (a[0] - q[0]) ** 2 + (a[1] - q[1]) ** 2 + (a[2] - q[2]) ** 2;
  return { n, hol(p) { const q = g(p); let b = 0, m = 1e9; for (let i = 0; i < n; i++) { const d = d2(S[i], q); if (d < m) { m = d; b = i; } } return b; }, elv(i, j, p) { const q = g(p); return d2(S[j], q) - d2(S[i], q); }, szomsz(i) { return P.map((_, j) => j).filter((j) => j !== i).sort((a, b) => d2(S[a], S[i]) - d2(S[b], S[i])).slice(0, 13); }, sik(i, j) { const a = P[i], b = P[j], k = V((b[0] - a[0]) * sk[0] * sk[0], (b[1] - a[1]) * sk[1] * sk[1], (b[2] - a[2]) * sk[2] * sk[2]), L = k.length(); k.divideScalar(L); let c = 0; for (let q = 0; q < 3; q++) c += (S[j][q] ** 2 - S[i][q] ** 2) / 2; return { n: k, d: c / L }; } };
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
  let y0 = 1e9, y1 = -1e9; geok.forEach((g) => { g.computeBoundingBox(); y0 = Math.min(y0, g.boundingBox.min.y); y1 = Math.max(y1, g.boundingBox.max.y); }); const H = (y1 - y0) || 1, mn = Array.from({ length: ny }, () => [1e9, -1e9, 1e9, -1e9]);
  const minden = (f) => geok.forEach((g) => { const p = g.attributes.position.array, I = g.index ? g.index.array : null, n = I ? I.length : p.length / 3; for (let i = 0; i < n; i += 3) { const a = (I ? I[i] : i) * 3, b = (I ? I[i + 1] : i + 1) * 3, c = (I ? I[i + 2] : i + 2) * 3; for (const [u, v] of [[0, 0], [.5, 0], [0, .5], [.5, .5], [.33, .33], [1, 0], [0, 1]]) { const w = 1 - u - v; f(p[a] * w + p[b] * u + p[c] * v, p[a + 1] * w + p[b + 1] * u + p[c + 1] * v, p[a + 2] * w + p[b + 2] * u + p[c + 2] * v); } } });
  minden((x, y, z) => { const k = kor(Math.floor((y - y0) / H * ny), 0, ny - 1), m = mn[k]; if (x < m[0]) m[0] = x; if (x > m[1]) m[1] = x; if (z < m[2]) m[2] = z; if (z > m[3]) m[3] = z; });
  const cx = new Float32Array(ny), cz = new Float32Array(ny); for (let k = 0; k < ny; k++) { const m = mn[k]; cx[k] = m[1] > m[0] ? (m[0] + m[1]) / 2 : 0; cz[k] = m[3] > m[2] ? (m[2] + m[3]) / 2 : 0; } for (let it = 0; it < 2; it++) for (let k = 1; k < ny - 1; k++) { cx[k] = (cx[k - 1] + cx[k] * 2 + cx[k + 1]) / 4; cz[k] = (cz[k - 1] + cz[k] * 2 + cz[k + 1]) / 4; }
  const R = new Float32Array(ny * na); minden((x, y, z) => { const k = kor(Math.floor((y - y0) / H * ny), 0, ny - 1), dx = x - cx[k], dz = z - cz[k], a = Math.floor((Math.atan2(dz, dx) / TAU + 1) % 1 * na) % na, r = Math.hypot(dx, dz); if (r > R[k * na + a]) R[k * na + a] = r; });
  for (let k = 0; k < ny; k++) for (let it = 0; it < na; it++) { let j = 0; for (let a = 0; a < na; a++) if (!R[k * na + a]) { const u = R[k * na + (a + 1) % na], w = R[k * na + (a + na - 1) % na]; if (u || w) { R[k * na + a] = u && w ? (u + w) / 2 : u || w; j = 1; } } if (!j) break; }
  return (p) => { const t = (p[1] - y0) / H * ny - .5; if (p[1] < y0 || p[1] > y1) return -Math.max(y0 - p[1], p[1] - y1); const k0 = kor(Math.floor(t), 0, ny - 1), k1 = Math.min(ny - 1, k0 + 1), f = kor(t - k0), q = (k) => { const dx = p[0] - cx[k], dz = p[2] - cz[k], a = ((Math.atan2(dz, dx) / TAU + 1) % 1) * na - .5, a0 = (Math.floor(a) + na) % na, a1 = (a0 + 1) % na, g = a - Math.floor(a); return lp(R[k * na + a0], R[k * na + a1], g) - Math.hypot(dx, dz); }; return Math.min(lp(q(k0), q(k1), f), (y1 - p[1]) * 1.2, (p[1] - y0) * 1.2); };
}
/* ------------ egy háló szétvágása sejtek szerint ------------ */
function vag(g, cel, ki) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array, C = g.attributes.aC.array, I = g.index.array, nv = P.length / 3, hol = new Int16Array(nv); for (let i = 0; i < nv; i++) hol[i] = cel.hol([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]);
  const uj = new Map(), tesz = (i, s) => { const k = i * 512 + s; let o = uj.get(k); if (o == null) { o = ki.n++; uj.set(k, o); ki.P.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); ki.N.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); ki.U.push(U[i * 2], U[i * 2 + 1]); ki.C.push(C[i * 4], C[i * 4 + 1], C[i * 4 + 2], 255); ki.S.push(s); } return o; };
  const csu = (i) => ({ p: [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], n: [N[i * 3], N[i * 3 + 1], N[i * 3 + 2]], u: [U[i * 2], U[i * 2 + 1]], c: i });
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t], b = I[t + 1], c = I[t + 2], x = hol[a], y = hol[b], z = hol[c]; if (x === y && y === z) { ki.I.push(tesz(a, x), tesz(b, x), tesz(c, x)); continue; }
    const jel = [...new Set([x, y, z])]; for (const i of jel) {
      let Q = [csu(a), csu(b), csu(c)]; for (const j of jel) { if (j === i || !Q.length) continue; const D = Q.map((q) => cel.elv(i, j, q.p)), R = []; for (let k = 0; k < Q.length; k++) { const q = Q[k], r = Q[(k + 1) % Q.length], d = D[k], e = D[(k + 1) % Q.length]; if (d >= 0) R.push(q); if ((d >= 0) !== (e >= 0)) { const f = d / (d - e); R.push({ p: q.p.map((v, m) => lp(v, r.p[m], f)), n: q.n.map((v, m) => lp(v, r.n[m], f)), u: q.u.map((v, m) => lp(v, r.u[m], f)), c: q.c }); } } Q = R; }
      if (Q.length < 3) continue; const o0 = ki.n; for (const q of Q) { ki.P.push(...q.p); const l = 1 / (Math.hypot(...q.n) || 1); ki.N.push(q.n[0] * l, q.n[1] * l, q.n[2] * l); ki.U.push(...q.u); ki.C.push(C[q.c * 4], C[q.c * 4 + 1], C[q.c * 4 + 2], 255); ki.S.push(i); ki.n++; } for (let k = 1; k < Q.length - 1; k++) ki.I.push(o0, o0 + k, o0 + k + 1);
    }
  }
}
/* a törésfelületek: a vágósíkokon rácsozott, a test belsejére vágott lapok */
function lapok(cel, bel, kp, sug, ki, h, durva) {
  for (let i = 0; i < cel.n; i++) for (const j of cel.szomsz(i)) {
    const s = cel.sik(i, j); if (!s) continue; const n = s.n, c = kp[i], t = s.d - (n.x * c[0] + n.y * c[1] + n.z * c[2]); if (Math.abs(t) > sug[i] * 1.3 + .2) continue; const o = V(c[0] + n.x * t, c[1] + n.y * t, c[2] + n.z * t), u = Math.abs(n.y) < .9 ? V(0, 1, 0).cross(n).normalize() : V(1, 0, 0).cross(n).normalize(), w = n.clone().cross(u), r = sug[i] * 1.25 + h, m = Math.min(46, Math.ceil(r * 2 / h)), st = r * 2 / m; const F = new Float32Array((m + 1) * (m + 1)), X = [], sz = cel.szomsz(i).filter((k) => k !== j); let van = 0;
    for (let b = 0; b <= m; b++) for (let a = 0; a <= m; a++) { const U = a * st - r, W = b * st - r, p = [o.x + u.x * U + w.x * W, o.y + u.y * U + w.y * W, o.z + u.z * U + w.z * W]; let f = bel(p); if (f > 0) for (const k of sz) { const q = cel.sik(i, k); if (!q) continue; const e = q.d - (q.n.x * p[0] + q.n.y * p[1] + q.n.z * p[2]); if (e < f) f = e; if (f <= 0) break; } if (f > 0) van = 1; F[b * (m + 1) + a] = f; if (durva) { const z = durva * (zaj3(p[0] * 3, p[1] * 3, p[2] * 3) * .7 + zaj3(p[0] * 8, p[1] * 8, p[2] * 8) * .4) * kor(f * 9); p[0] += n.x * z; p[1] += n.y * z; p[2] += n.z * z; } X.push(p); }
    if (!van) continue; const G = {}, cs = (p, k) => { if (k != null && G[k] != null) return G[k]; ki.P.push(...p); ki.N.push(n.x, n.y, n.z); ki.U.push(0, 0); ki.C.push(235, A.TORES, 0, 255); ki.S.push(i); if (k != null) G[k] = ki.n; return ki.n++; };
    for (let b = 0; b < m; b++) for (let a = 0; a < m; a++) { const K = [b * (m + 1) + a, b * (m + 1) + a + 1, (b + 1) * (m + 1) + a + 1, (b + 1) * (m + 1) + a], v = K.map((k) => F[k]); if (v.every((q) => q <= 0)) continue; const L = []; for (let e = 0; e < 4; e++) { const k = K[e], l = K[(e + 1) % 4], d = F[k], g = F[l]; if (d > 0) L.push(cs(X[k], k)); if ((d > 0) !== (g > 0)) { const f = d / (d - g), q = Math.min(k, l) * 100000 + Math.max(k, l); L.push(cs(X[k].map((x, y) => lp(x, X[l][y], f)), "e" + q)); } } for (let e = 1; e < L.length - 1; e++) ki.I.push(L[0], L[e], L[e + 1]); }
  }
}
/* helyi háló világhelyzetbe számolva (a mozgatásokkal együtt) */
export function sutve(mesh, poz) { const m = mesh.matrixWorld, g0 = poz || mesh.geometry, g = new THREE.BufferGeometry(), P = g0.attributes.position.array, N = g0.attributes.normal.array, n = P.length / 3, p2 = new Float32Array(n * 3), n2 = new Float32Array(n * 3), e = m.elements, nm = new THREE.Matrix3().getNormalMatrix(m).elements; for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], a = N[i * 3], b = N[i * 3 + 1], c = N[i * 3 + 2]; p2[i * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; p2[i * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; p2[i * 3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; const u = nm[0] * a + nm[3] * b + nm[6] * c, v = nm[1] * a + nm[4] * b + nm[7] * c, w = nm[2] * a + nm[5] * b + nm[8] * c, l = 1 / (Math.hypot(u, v, w) || 1); n2[i * 3] = u * l; n2[i * 3 + 1] = v * l; n2[i * 3 + 2] = w * l; } g.setAttribute("position", new THREE.BufferAttribute(p2, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n2, 3)); g.setAttribute("uv", g0.attributes.uv); g.setAttribute("aC", g0.attributes.aC); g.setIndex(g0.index); return g; }

/* ------------ törött test: L = [{mesh, geo?, tex, maszk, belul:bool}] ------------ */
export class Torott {
  constructor(vil, terk, cs, L, cel, o = {}) {
    this.v = vil; this.o = o; this.G = new THREE.Group(); this.hat = o.hat || hatU(); const gek = L.map((l) => sutve(l.mesh, l.geo)); const kiG = []; if (typeof cel === "function") { const bg = gek.filter((g, i) => L[i].belul !== false); this.bel = o.bel || belso(bg.length ? bg : gek); const bx = new THREE.Box3(); gek.forEach((g) => { g.computeBoundingBox(); bx.union(g.boundingBox); }); this.doboz = [bx.min.toArray(), bx.max.toArray()]; cel = cel(this.bel, this.doboz); o = Object.assign({}, o, { bel: this.bel }); } const n = this.n = cel.n; this.cel = cel; const kp = Array.from({ length: n }, () => [0, 0, 0]), db = new Float32Array(n);
    gek.forEach((g, q) => { const ki = { n: 0, P: [], N: [], U: [], C: [], S: [], I: [] }; vag(g, cel, ki); kiG.push(ki); for (let i = 0; i < ki.n; i++) { const s = ki.S[i]; kp[s][0] += ki.P[i * 3]; kp[s][1] += ki.P[i * 3 + 1]; kp[s][2] += ki.P[i * 3 + 2]; db[s]++; } });
    for (let i = 0; i < n; i++) if (db[i]) kp[i] = kp[i].map((x) => x / db[i]); const sug = new Float32Array(n); kiG.forEach((ki) => { for (let i = 0; i < ki.n; i++) { const s = ki.S[i], d = Math.hypot(ki.P[i * 3] - kp[s][0], ki.P[i * 3 + 1] - kp[s][1], ki.P[i * 3 + 2] - kp[s][2]); if (d > sug[s]) sug[s] = d; } });
    const lapK = { n: 0, P: [], N: [], U: [], C: [], S: [], I: [] }; if (!o.ureges) { const bg = gek.filter((g, i) => L[i].belul !== false); if (bg.length) lapok(cel, o.bel || belso(bg), kp, sug, lapK, o.h || .045, o.durva == null ? .018 : o.durva); }
    /* darabonkénti helyzet-textúra */
    this.D = new Float32Array(n * 12); this.T = new THREE.DataTexture(this.D, 3, n, THREE.RGBAFormat, THREE.FloatType); this.T.minFilter = this.T.magFilter = THREE.NearestFilter; this.T.needsUpdate = true; const szil = { tex: this.T, n };
    const epit = (ki, an) => { if (!ki.I.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(ki.P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(ki.N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(ki.U, 2)); g.setAttribute("aC", new THREE.BufferAttribute(new Uint8Array(ki.C), 4, true)); g.setAttribute("aSz", new THREE.Float32BufferAttribute(ki.S, 1)); g.setIndex(ki.I.length > 65535 * 3 || ki.n > 65535 ? new THREE.Uint32BufferAttribute(ki.I, 1) : new THREE.Uint16BufferAttribute(ki.I, 1)); const m = figAnyag({ cs, tex: an.tex && terk[an.tex], maszk: an.maszk, hatas: this.hat, szil, k: o.k || 1 }); const q = new THREE.Mesh(g, m); q.customDepthMaterial = m.userData.arny; q.frustumCulled = false; q.castShadow = q.receiveShadow = true; this.G.add(q); return q; };
    this.m = kiG.map((ki, i) => epit(ki, L[i])).filter(Boolean); const lm = epit(lapK, {}); if (lm) this.m.push(lm);
    /* fizikai testek */
    this.t = []; const tam = Array.from({ length: n }, () => []); const ir = []; for (let i = 0; i < 14; i++) { const y = 1 - (i + .5) / 7, r = Math.sqrt(1 - y * y), a = i * 2.39996; ir.push([Math.cos(a) * r, y, Math.sin(a) * r]); } const mx = Array.from({ length: n }, () => new Float32Array(14).fill(-1e9)); const osz = [...kiG, lapK]; osz.forEach((ki) => { for (let i = 0; i < ki.n; i++) { const s = ki.S[i], x = ki.P[i * 3] - kp[s][0], y = ki.P[i * 3 + 1] - kp[s][1], z = ki.P[i * 3 + 2] - kp[s][2]; for (let k = 0; k < 14; k++) { const d = x * ir[k][0] + y * ir[k][1] + z * ir[k][2]; if (d > mx[s][k]) { mx[s][k] = d; tam[s][k] = [x, y, z]; } } } });
    for (let i = 0; i < n; i++) { this.t.push({ i, c: V(...kp[i]), p: V(...kp[i]), v: V(0, 0, 0), q: new THREE.Quaternion(), w: V(0, 0, 0), r: Math.max(.02, sug[i]), tam: tam[i].filter(Boolean).map((a) => V(...a)), el: db[i] > 0, s: 1, ho: 0, all: 1, alszik: 0 }); } this.ir();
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
