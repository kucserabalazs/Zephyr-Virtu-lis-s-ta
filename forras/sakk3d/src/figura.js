/* a hat figura összeállítása a modellcsomagból */
import * as THREE from "three";
import { A, figAnyag, hatU } from "./anyag.js";
import { osszefuz } from "./betolt.js";
import { Lanc, csikoAlap, bor } from "./gerinc.js";
import { V, kor, lp, sima, TAU, zaj1 } from "./kozos.js";
/* talpív-sugár mezőben mérve -> a modell 1 egysége hány mező */
export const MERET = { p: .325, n: .36, b: .345, r: .36, q: .37, k: .39 }; export const SK = {}; for (const k in MERET) SK[k] = MERET[k] / 1.15;
export const MAG = { p: 3.03, n: 4.45, b: 5.55, r: 5.16, q: 5.23, k: 5.20 };   /* magasság modell-egységben */
export const YC = 3.68;   /* a kormánykerék közepe */
export class Muhely {
  constructor(cs, terk) { this.cs = cs; this.t = terk; this.an = {}; this.g = {}; this.rug = null; }
  /* egybefüggő, nem mozgó részek */
  geo(nev, v) { const kl = nev + v; if (this.g[kl]) return this.g[kl]; const c = this.cs, G = (n) => ({ g: c.geo(n, v) }); const R = { p: ["talp", "bak"], n: ["talp", "hullam"], b: ["talp", "oszlop"], r: ["talp", "torony"], q: ["talp", "talpq"], k: ["talp", "talpk"] }[nev]; return (this.g[kl] = R ? osszefuz(R.map(G)) : c.geo(nev, v)); }
  anyag(cs, tx, hat) { const kl = cs + (tx || ""); if (hat) return figAnyag({ cs, tex: tx && this.t[tx], maszk: MASZK[tx], hatas: hat, k: .32 }); return this.an[kl] || (this.an[kl] = figAnyag({ cs, tex: tx && this.t[tx], maszk: MASZK[tx], k: .32 })); }
  /* a figura valódi körvonala: magasság × irány szerinti sugártábla (a pontos érintéshez) */
  korvonal(f) {
    const c = this.kv || (this.kv = {}); if (c[f.tip]) return c[f.tip]; const hh = MAG[f.tip] * SK[f.tip] * 1.03, R = new Float32Array(KH * KA), T = new Float32Array(KH * KA), m = new THREE.Matrix4(), v = V(); let rm = 0;
    for (const n in f.r) { const q = f.r[n], g = q.isSkinnedMesh ? f.lanc.suto() : q.geometry, p = g.attributes.position; q.updateMatrix(); m.makeScale(SK[f.tip], SK[f.tip], SK[f.tip]).multiply(q.matrix); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); const r = Math.hypot(v.x, v.z), j = kor(Math.floor(v.y / hh * KH), 0, KH - 1) * KA + Math.floor((Math.atan2(v.z, v.x) / TAU + 1) * KA) % KA; if (r > R[j]) R[j] = r; } }
    for (let h = 0; h < KH; h++) for (let a = 0; a < KA; a++) { let r = 0; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) if (h + x >= 0 && h + x < KH) r = Math.max(r, R[(h + x) * KA + (a + y + KA) % KA]); T[h * KA + a] = r; rm = Math.max(rm, r); }
    return (c[f.tip] = { T, hh, rm });
  }
  /* eltalálja-e a sugár a figurát? a távolságot adja vissza, vagy -1-et */
  talal(o, d, f) {
    const K = this.korvonal(f), p = f.G.position, a = d.x * d.x + d.z * d.z, ox = o.x - p.x, oy = o.y - p.y, oz = o.z - p.z, tc = -(ox * d.x + oz * d.z) / a, qx = ox + d.x * tc, qz = oz + d.z * tc, q2 = qx * qx + qz * qz; if (q2 > K.rm * K.rm) return -1; const s = Math.sqrt((K.rm * K.rm - q2) / a), ry = f.G.rotation.y;
    let t0 = tc - s, t1 = tc + s; if (d.y) { const u = -oy / d.y, w = (K.hh - oy) / d.y; t0 = Math.max(t0, Math.min(u, w)); t1 = Math.min(t1, Math.max(u, w)); } if (t0 >= t1) return -1;
    for (let k = 0; k <= 40; k++) { const t = t0 + (t1 - t0) * k / 40, x = ox + d.x * t, y = oy + d.y * t, z = oz + d.z * t, j = kor(Math.floor(y / K.hh * KH), 0, KH - 1) * KA + Math.floor((Math.atan2(z, x) + ry) / TAU * KA + 4 * KA) % KA; if (Math.hypot(x, z) <= K.T[j]) return t; } return -1;
  }
  /* új figura; reszl: 0 = részletes, 1 = egyszerű; hat: saját hatásértékek (csatához) */
  uj(tip, cs, reszl = 1, hat = null) { return new Figura(this, tip, cs, reszl, hat); }
}
const KH = 44, KA = 28;
const MASZK = { sapka: [A.KEK, A.VASZON], kapitany: [A.KEK, A.KEK], korona: [A.RUBIN, A.RUBIN], kiralyno: [A.RUBIN, A.RUBIN], agyu: [A.FA, A.FA] };
const RESZ = { p: [["test", "p"], ["kotel", "bakkotel"]], n: [["test", "n"], ["csiko", "csiko", "csiko"]], b: [["test", "b"], ["kerek", "kerek"]], r: [["test", "r"]], q: [["test", "q"], ["buszt", "kiralyno", "kiralyno"], ["szalag", "szalag"], ["korona", "korona", "korona"]], k: [["test", "k"], ["buszt", "kapitany", "kapitany"], ["sapka", "sapka", "sapka"]] };
export class Figura {
  constructor(mu, tip, cs, reszl, hat) {
    this.mu = mu; this.tip = tip; this.cs = cs; this.hat = hat; this.reszl = reszl; const G = this.G = new THREE.Group(), B = this.B = new THREE.Group(); G.add(B); B.scale.setScalar(SK[tip]); this.r = {}; this.any = {};
    for (const [n, g, tx] of RESZ[tip]) {
      const h = hat ? hat[n] || (hat[n] = hatU()) : null, m = mu.anyag(cs, tx, h); this.any[n] = m; let q;
      if (n === "csiko") { const ge = mu.geo(g, reszl), J = mu.cs.f.csiko.csont; this.alap = mu.csAlap || (mu.csAlap = csikoAlap(J)); this.lanc = new Lanc(ge, m, J, this.alap.gy); q = this.lanc.mesh; q.scale.setScalar(CSN); this.poz(0); }
      else q = new THREE.Mesh(mu.geo(g, reszl), m);
      if (hat) q.customDepthMaterial = m.userData.arny; if (n === "kerek") q.position.y = YC; q.castShadow = q.receiveShadow = true; q.name = n; q.userData.fig = this; this.r[n] = q; B.add(q);
    }
    if (tip === "r") { this.lampa = V(0, 3.9, 0); }
  }
  reszletes(v) { if (v === this.reszl) return; this.reszl = v; for (const [n, g] of RESZ[this.tip]) { const ge = this.mu.geo(g, v); if (n === "csiko") bor(ge, this.lanc.n); this.r[n].geometry = ge; } }
  /* csikóhal-tartás: t = idő (élő mozgás), o: {teker: 1 = csiga, 0 = kinyújtva, dol, fej, ...} */
  poz(t, o = {}) {
    const { gy, csiga, L, S } = this.alap, tk = o.teker == null ? 1 : o.teker, el = o.elo == null ? 1 : o.elo, le = Math.sin(t * 1.25) * el, lb = Math.sin(t * .8 + 1) * el; const f = (i) => {
      if (i < gy) { const k = (gy - i) / gy; let a = csiga[i] * tk * (1 + .012 * le); if (o.farok) { const q = o.farok(i, k, L[i] / S); return [a + (q[0] || 0), q[1] || 0, q[2] || 0]; } return [a, 0, 0]; }
      const k = (i - gy) / (this.lanc.n - 1 - gy); let x = (o.torzs != null ? o.torzs : -.030) + .0045 * le * (1 - k), z = .006 * lb; if (o.nyak) x += o.nyak * sima(.35, 1, k) * .16; if (i === this.lanc.n - 1) { x += (o.fej || 0) + .02 * lb; } if (o.fel) { const q = o.fel(i, k); x += q[0] || 0; z += q[1] || 0; return [x, z, q[2] || 0]; } return [x, z, 0]; };
    const q = _q.setFromEuler(_e.set((o.dol == null ? .20 : o.dol) + .012 * le, o.fordul || 0, o.oldal || 0, "YXZ")); this.lanc.allit(f, o.p || HELY, q);
  }
  /* a figura részeinek élő, finom mozgása a táblán */
  elet(t) { if (this.tip === "n") this.poz(t + this.G.id * 1.7); else if (this.tip === "b") this.r.kerek.rotation.z = Math.sin(t * .5 + this.G.id) * .02; }
  torol() { this.G.removeFromParent(); if (this.hat) for (const n in this.any) { this.any[n].userData.arny && this.any[n].userData.arny.dispose(); this.any[n].dispose(); } if (this.lanc) this.lanc.sk.dispose(); }
}
export const CSN = 1.13, HELY = V(0, 1.60, .22), _q = new THREE.Quaternion(), _e = new THREE.Euler();
