/* a csikóhal farka és teste szabadon vezetve: útvonalra fektetett, nyújtható farok; a talpról leváló, úszó test */
import * as THREE from "three";
import { V, kor, lp, sima, TAU } from "./kozos.js";
import { SK, CSN, HELY } from "./figura.js";
const M = new THREE.Matrix4(), Mi = new THREE.Matrix4(), M2 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), qx = new THREE.Quaternion(), a = V(0, 0, 0), b = V(0, 0, 0), X = V(1, 0, 0);
/* a háló saját terének mátrixa a helyszín terében */
export function csMat(f) { if (f.szabad) { f.r.csiko.updateMatrix(); return M.copy(f.r.csiko.matrix); } f.G.updateMatrix(); f.B.updateMatrix(); f.r.csiko.updateMatrix(); return M.copy(f.G.matrix).multiply(f.B.matrix).multiply(f.r.csiko.matrix); }
/* egy csont helye a helyszín terében; i negatív: a fejtől visszafelé */
export function csont(f, i) { const l = f.lanc; return l.P[i < 0 ? l.n + i : i].clone().applyMatrix4(csMat(f)); }
/* a száj: a fejcsonthoz képest előre-lefelé */
export function szaj(f, e = 0) { const l = f.lanc, n = l.n - 1; return V(0, -.33 - .36 * e, .74 + .93 * e).applyQuaternion(l.Q[n]).add(l.P[n]).applyMatrix4(csMat(f)); }
export function szajIr(f) { const l = f.lanc; const p = szaj(f), q = szaj(f, .5); return q.sub(p).normalize(); }
/* pts: a farok útja a helyszín terében (a gyökér utáni pontok a hegyig); e: 0..1 mennyi fekszik már az úton, a többi feltekeredve gördül előre; o.tk: a maradék tekercs szorossága */
export function farokUt(f, pts, e = 1, o = {}) {
  const l = f.lanc, { gy, J, P, Q, S } = l, al = f.alap; csMat(f); Mi.copy(M).invert(); const g0 = P[gy].clone(), le = V(0, -.62, 0).applyQuaternion(Q[gy]).add(g0); const L = [g0, le, ...pts.map((p) => p.clone().applyMatrix4(Mi))]; const cr = new THREE.CatmullRomCurve3(L, false, "centripetal"), N = o.n || 150, U = [], H = [0]; for (let i = 0; i <= N; i++) { U.push(cr.getPoint(i / N)); if (i) H.push(H[i - 1] + U[i].distanceTo(U[i - 1])); }
  const Lp = H[N], Lt = al.L[gy], ny = o.ny || Math.max(o.min || .8, Lp / Lt), sf = e * Lp; let k = 0; const vk = 1 / Math.sqrt(Math.max(1, ny)); const tk = o.tk == null ? 1 : o.tk;
  for (let i = gy - 1; i >= 0; i--) {
    const d = (al.L[gy] - al.L[i]) * ny; if (d <= sf) { while (k < N - 1 && H[k + 1] < d) k++; const u = kor((d - H[k]) / Math.max(1e-6, H[k + 1] - H[k])); P[i].copy(U[k]).lerp(U[k + 1], u); const k0 = Math.max(0, k - 1), k1 = Math.min(N, k + 2); a.copy(U[k0]).sub(U[k1]).normalize(); b.copy(J[i + 1]).sub(J[i]).normalize().applyQuaternion(Q[i + 1]); q0.setFromUnitVectors(b, a); Q[i].copy(Q[i + 1]).premultiply(q0); }
    else { const u = kor((d - sf) / (Lt * .25)); Q[i].copy(Q[i + 1]).multiply(qx.setFromAxisAngle(X, al.csiga[i] * tk * lp(.35, 1, u))); P[i].copy(J[i]).sub(J[i + 1]).multiplyScalar(ny).applyQuaternion(Q[i]).add(P[i + 1]); if (o.padlo) { a.copy(P[i]).applyMatrix4(M); const r = o.padlo; if (a.y < r) { a.y = r; P[i].copy(a.applyMatrix4(Mi)); } } }
    S[i] = lp(1, vk * 1.08 * (o.vast || 1), sima(0, .25, d / Lp));
  }
  l.ir(); return ny;
}
export function farokVissza(f) { f.lanc.S.fill(1); }
/* a test leválik a talpról: a háló közvetlenül a helyszínbe kerül; P a csípő helye, q az iránya */
export function levalaszt(c, f) { const m = f.r.csiko; f.szabad = 1; c.T.add(m); m.scale.setScalar(CSN * SK.n); }
export function uszik(f, P, q) { const m = f.r.csiko, s = m.scale.x; m.quaternion.copy(q); a.copy(HELY).multiplyScalar(s).applyQuaternion(q); m.position.copy(P).sub(a); }
/* a talpon álló test csípője és iránya */
export function otthon(f, g = f.G.position) { const s = CSN * SK.n, q = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), f.ry); return { p: HELY.clone().multiplyScalar(s).applyQuaternion(q).add(g), q }; }
export function visszaul(f) { const m = f.r.csiko; f.szabad = 0; f.B.add(m); m.scale.setScalar(CSN); m.position.set(0, 0, 0); m.quaternion.identity(); }
/* csavarvonal egy másik figura tengelye körül (annak modellterében) */
export function tekerv(c, b, y0, y1, r, men, a0, n = 26, ir = 1) { const L = []; for (let i = 0; i < n; i++) { const k = i / (n - 1), an = a0 + ir * k * men * TAU, R = typeof r === "function" ? r(k) : r; L.push(c.pont(b, Math.cos(an) * R, lp(y0, y1, k), Math.sin(an) * R)); } return L; }
