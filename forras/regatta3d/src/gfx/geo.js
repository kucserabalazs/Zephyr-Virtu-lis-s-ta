/* Testépítő: rácsfelületek, csövek, forgástestek egyetlen hálóba gyűjtve.
   Csúcsadatok: helyzet, normális, szín, aM = (érdesség, fémesség, zóna, mozgó rész), aU = (matrica u, v, t, jel) */
import * as THREE from "three";
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.u = []; this.i = []; this.s = { c: [1, 1, 1], r: .5, me: 0, z: 0, part: 0 }; this.mx = null; }
  mat(o) { this.s = Object.assign({}, this.s, o); return this; }
  static col(h) { const f = (i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }; return [f(1), f(3), f(5)]; }
  color(h, r, me) { return this.mat({ c: Geo.col(h), r: r == null ? this.s.r : r, me: me || 0, z: 0 }); }
  zone(z, r, me) { return this.mat({ c: [1, 1, 1], z, r: r == null ? .3 : r, me: me || 0 }); }
  part(p) { return this.mat({ part: p }); }
  tf(m) { this.mx = m; return this; }
  _v(P, N, u, v, t) { if (this.mx) { P = P.clone().applyMatrix4(this.mx); N = N.clone().transformDirection(this.mx); } const s = this.s; this.p.push(P.x, P.y, P.z); this.n.push(N.x, N.y, N.z); this.c.push(s.c[0], s.c[1], s.c[2]); this.m.push(s.r, s.me, s.z, s.part); this.u.push(u || 0, v || 0, t || 0); }
  /* rács: f(u, v) → [x, y, z]; nu × nv cella; flip: fordított körüljárás; crease: éles (nem simított) */
  grid(f, nu, nv, o) {
    o = o || {}; const b = this.p.length / 3, P = [], N = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.push(V(f(i / nu, j / nv))); N.push(new THREE.Vector3()); }
    const w = nu + 1, T = [], A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * w + i, q = o.flip ? [[a, a + w, a + 1], [a + 1, a + w, a + w + 1]] : [[a, a + 1, a + w], [a + 1, a + w + 1, a + w]]; for (const t of q) { A.subVectors(P[t[1]], P[t[0]]); B.subVectors(P[t[2]], P[t[0]]); C.crossVectors(A, B); if (C.lengthSq() < 1e-14) continue; T.push(t); for (const k of t) N[k].add(C); } }
    if (o.wrapU) for (let j = 0; j <= nv; j++) { const a = j * w, z = a + nu; N[a].add(N[z]); N[z].copy(N[a]); } if (o.wrapV) for (let i = 0; i <= nu; i++) { const z = nv * w + i; N[i].add(N[z]); N[z].copy(N[i]); }
    if (o.sym) o.sym(P, N, nu, nv);
    P.forEach((p, k) => { const n = N[k]; if (n.lengthSq() < 1e-12) n.set(0, 1, 0); n.normalize(); const i = k % w, j = (k / w) | 0; const uv = o.uv ? o.uv(i / nu, j / nv) : [i / nu, j / nv, 0]; this._v(p, n, uv[0], uv[1], uv[2]); }); const neg = this.mx && this.mx.determinant() < 0; T.forEach((t) => neg ? this.i.push(b + t[0], b + t[2], b + t[1]) : this.i.push(b + t[0], b + t[1], b + t[2])); return this;
  }
  /* cső egy pontsoron; r: szám vagy f(t) */
  tube(pts, r, seg, o) {
    o = o || {}; seg = seg || 8; const P = pts.map((p) => p.isVector3 ? p : V(p)), n = P.length, fr = []; let up = Math.abs(P[1].clone().sub(P[0]).normalize().y) > .9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < n; i++) { const t = P[Math.min(n - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(), x = new THREE.Vector3().crossVectors(up, t).normalize(); const y = new THREE.Vector3().crossVectors(t, x).normalize(); up = y; fr.push([t, x, y]); }
    const R = typeof r === "function" ? r : () => r, sy = o.sy || 1; this.grid((u, v) => { const i = Math.round(v * (n - 1)), a = u * Math.PI * 2, q = R(i / (n - 1)), F = fr[i], c = Math.cos(a) * q, s = Math.sin(a) * q * sy; return [P[i].x + F[1].x * c + F[2].x * s, P[i].y + F[1].y * c + F[2].y * s, P[i].z + F[1].z * c + F[2].z * s]; }, seg, n - 1, { wrapU: true, uv: o.uv });
    if (o.caps !== false) for (const e of [0, n - 1]) { const b = this.p.length / 3, F = fr[e], N = F[0].clone().multiplyScalar(e ? 1 : -1), q = R(e ? 1 : 0); this._v(P[e], N, 0, 0, 0); for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI * 2, c = Math.cos(a) * q, s = Math.sin(a) * q * sy; this._v(new THREE.Vector3(P[e].x + F[1].x * c + F[2].x * s, P[e].y + F[1].y * c + F[2].y * s, P[e].z + F[1].z * c + F[2].z * s), N); } for (let k = 0; k < seg; k++) e ? this.i.push(b, b + 1 + k, b + 2 + k) : this.i.push(b, b + 2 + k, b + 1 + k); }
    return this;
  }
  cyl(a, b, r0, r1, seg, o) { return this.tube([a, b], (t) => r0 + ((r1 == null ? r0 : r1) - r0) * t, seg || 10, o); }
  /* forgástest: prof = [[r, y], …] a megadott középponttal */
  lathe(prof, c, seg, axis) { const n = prof.length - 1; return this.grid((u, v) => { const q = prof[Math.round(v * n)], a = u * Math.PI * 2, x = Math.cos(a) * q[0], z = Math.sin(a) * q[0]; return axis === "z" ? [c[0] + x, c[1] + z, c[2] - q[1]] : [c[0] + x, c[1] + q[1], c[2] + z]; }, seg || 14, n, { wrapU: true, flip: axis !== "z" ? true : true }); }
  /* lekerekített doboz */
  box(cx, cy, cz, sx, sy, sz, b, rot) {
    b = b == null ? .01 : b; const x = sx / 2, y = sy / 2, z = sz / 2, M = new THREE.Matrix4(); if (rot) M.makeRotationFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])); M.setPosition(cx, cy, cz); const o = this.mx; this.mx = o ? o.clone().multiply(M) : M; const e = Math.min(b, x * .9, y * .9, z * .9);
    const F = [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]], S = [x, y, z]; const q = (v, s) => [-s, -s + e, s - e, s][v];
    for (const [A, B, C, sg] of F) { const bs = this.p.length / 3; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { /* az él és a sarok pontja a szomszédos lapokkal közös, így a lekerekítés hézag és kiálló csúcs nélkül zár */ const p = [0, 0, 0], ea = i === 0 || i === 3, eb = j === 0 || j === 3, r = e * (ea && eb ? .4226 : .2929); p[A] = ea ? (i ? 1 : -1) * (S[A] - r) : q(i, S[A]); p[B] = eb ? (j ? 1 : -1) * (S[B] - r) : q(j, S[B]); p[C] = sg * (S[C] - (ea || eb ? r : 0)); const nn = [0, 0, 0]; nn[C] = sg; if (ea) nn[A] = i ? 1 : -1; if (eb) nn[B] = j ? 1 : -1; this._v(V(p), V(nn).normalize()); } for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const a = bs + j * 4 + i; sg > 0 ? this.i.push(a, a + 1, a + 4, a + 1, a + 5, a + 4) : this.i.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); } }
    this.mx = o; return this;
  }
  /* sík sokszög legyezővel */
  fan(pts, nrm, o) { const b = this.p.length / 3, N = V(nrm).normalize(); pts.forEach((p, k) => this._v(V(p), N, 0, 0, 0)); for (let k = 1; k < pts.length - 1; k++) { const A = V(pts[k]).sub(V(pts[0])), B = V(pts[k + 1]).sub(V(pts[0])); A.cross(B).dot(N) > 0 ? this.i.push(b, b + k, b + k + 1) : this.i.push(b, b + k + 1, b + k); } return this; }
  quad(a, b, c, d, uv, nrm) { const N = nrm ? V(nrm) : new THREE.Vector3().crossVectors(V(b).sub(V(a)), V(d).sub(V(a))).normalize(), k = this.p.length / 3; [a, b, c, d].forEach((p, i) => this._v(V(p), N, uv ? uv[i][0] : 0, uv ? uv[i][1] : 0, uv ? uv[i][2] || 0 : 0)); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); return this; }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute("aC", new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute("aM", new THREE.Float32BufferAttribute(this.m, 4)); g.setAttribute("aU", new THREE.Float32BufferAttribute(this.u, 3)); g.setIndex(this.i); return g; }
  get tris() { return this.i.length / 3; }
}
