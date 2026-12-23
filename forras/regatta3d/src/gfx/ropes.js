/* Élő kötelek a közeli hajókon: a grósz szkótája a kocsitól a bummig, a fock dolgozó és laza szkótája, a spinakker húzója, szkótája, brasszja, a rúd emelője és lehúzója. */
import * as THREE from "three";
import { D, deckY } from "./boatgeo.js";
import { TOP, NU, NV } from "./cloth.js";
import { Geo } from "./geo.js";
import { lerp, sstep } from "../util.js";
const V = THREE.Vector3, PER = 58;
export class Ropes {
  constructor(E, boats, n) {
    this.b = boats; this.n = n; const N = this.N = n * PER, g = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true); g.translate(0, .5, 0); this.mat = new THREE.MeshStandardMaterial({ roughness: .85, metalness: 0 }); this.m = new THREE.InstancedMesh(g, this.mat, N); this.m.frustumCulled = false; this.m.castShadow = false; this.m.receiveShadow = !!E.Q.shadow; this.m.count = 0; this.m.renderOrder = -19; const w = new THREE.Color(1, 1, 1); for (let i = 0; i < N; i++) this.m.setColorAt(i, w);
    const c = (h) => new THREE.Color(...Geo.col(h)); this.c = { sz: c("#e9e4d6"), j: c("#2f6fd0"), l: c("#c9483a"), s: c("#1f9a57"), g: c("#d6322b"), h: c("#e8d9b0"), t: c("#3a3f47") }; this.M = new THREE.Matrix4(); this.a = new V(); this.d = new V(); this.q = new THREE.Quaternion(); this.up = new V(0, 1, 0); this.s = new V(); this.p0 = [0, 0, 0]; this.p1 = [0, 0, 0];
  }
  seg(b, p, q, r, c) { if (this.k >= this.N) return; const a = this.a.set(p[0], p[1], p[2]).applyMatrix4(b.vis.m), d = this.d.set(q[0], q[1], q[2]).applyMatrix4(b.vis.m).sub(a), l = d.length(); if (l < .01) return; d.divideScalar(l); this.q.setFromUnitVectors(this.up, d); this.M.compose(a, this.q, this.s.set(r, l, r)); this.m.setMatrixAt(this.k, this.M); this.m.setColorAt(this.k, c); this.k++; }
  /* belógó kötél: sag = a közepén a lelógás, n szakaszból; lo = a legkisebb magasság (fedélzet) */
  rope(b, p, q, sag, n, r, c, sw) { const A = this.p0, B = this.p1; A[0] = p[0]; A[1] = p[1]; A[2] = p[2]; for (let i = 1; i <= n; i++) { const t = i / n, k = 4 * t * (1 - t); B[0] = lerp(p[0], q[0], t) + (sw || 0) * k; B[1] = lerp(p[1], q[1], t) - sag * k; B[2] = lerp(p[2], q[2], t); this.seg(b, A, B, r, c); A[0] = B[0]; A[1] = B[1]; A[2] = B[2]; } }
  update(ord, t) {
    this.k = 0; let n = 0; for (const i of ord) { const b = this.b[i], v = b.vis; if (n >= this.n || b.cd > 42) break; if ((v.fade || 0) > .05) continue; n++; const c = this.c;
      /* grósz szkóta: kocsi → csiga a bumm alatt */ { const z = 2.62, s = Math.sin(b.boom), k = Math.cos(b.boom), bx = -s * z, bz = D.gooZ + k * z, by = D.boomY - .14; for (const o of [-1, 1]) this.seg(b, [o * .022, D.travY + .11, D.travZ], [bx + k * o * .02, by, bz + s * o * .02], .0062, c.sz); }
      /* fock sarka: ugyanaz a képlet, mint a vitorla árnyalójában; leengedve a fedélzeten fekvő vitorla végétől lazán */ const h = v.jh, L = D.J + .05, a = v.ja, T = D.jibTack, e = -Math.sign(v.cs || 1), y = deckY(.86, -.05) + .09; if (h > .985) { const C = [T[0] - Math.sin(a) * L, T[1] + .16, T[2] + Math.cos(a) * L]; this.seg(b, C, [e * .86, y, -.1], .0068, c.j); this.seg(b, C, [-e * .10, 1.32, D.mastZ - .24], .0064, c.l); this.seg(b, [-e * .10, 1.32, D.mastZ - .24], [-e * .52, 1.14, -.62], .0064, c.l); this.seg(b, [-e * .52, 1.14, -.62], [-e * .86, y, -.1], .0064, c.l); } else if (h < .4) { const C = [e * .10, 1.02, -1.70]; for (const s of [-1, 1]) this.rope(b, C, [s * .86, y, -.1], .02, 3, .0064, s === e ? c.j : c.l); }
      const s = b.spi; if (s && s.vis) this.spin(b, s, c, t);
      /* kormánytoldás a kormányos kezéig, a nagyvitorla-kezelő kötele */ const M = b.crew; if (M && M[3].h) { const H = M[3].h[M[3].hh || 0]; this.seg(b, [b.tipx, .80, b.tipz], H, .0125, c.t); const g = M[2], G = g.h, q = g.gs > 0 ? 1 : 0; if (G && !g.path.length) { if (s && s.vis) { const l = -g.gs; this.rope(b, [l * .93, deckY(.93, 1.3) + .10, 1.36], G[q], .10, 4, .0062, c.s); } else this.rope(b, [0, .60, D.travZ], G[q], .05, 3, .0062, c.sz); this.seg(b, G[q], G[1 - q], .0062, s && s.vis ? c.s : c.sz); } }
    } this.m.count = this.k; this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true;
  }
  spin(b, s, c, t) {
    const X = s.X, k1 = (NU - 1) * 3, kh = ((NV - 1) * NU + (NU >> 1)) * 3, P = [X[0], X[1], X[2]], S = [X[k1], X[k1 + 1], X[k1 + 2]], Hd = [X[kh], X[kh + 1], X[kh + 2]]; const sl = lerp(.10, .75, s.g) * (1 + .12 * Math.sin((t || 0) * 2.1 + s.seed));
    /* szkóta és brassz a tatig, onnan a csörlőhöz */ for (const sd of [-1, 1]) { const Q = sd < 0 ? P : S, bl = [sd * .97, .90, 3.05], wind = sd === (s.pg >= 0 ? 1 : -1), col = wind ? c.g : c.s, sag = Math.min(sl * (wind ? .5 : 1), Math.max(.03, (Math.min(Q[1], bl[1]) - deckY(.9, 0)) * .8 + .1)); this.rope(b, Q, bl, sag, 8, .0072, col, sd * .16 * s.g); this.seg(b, bl, [sd * .93, deckY(.93, 1.3) + .06, 1.36], .0068, col); }
    /* húzókötél a vitorla fejétől az árbóccsúcsig */ this.rope(b, Hd, TOP, 0, s.h < .97 ? 3 : 1, .0066, c.h);
    /* a rúd emelője és lehúzója */ const q = sstep(.25, 1, s.pl); if (q > .02) { const m = [(s.e1[0] + s.e2[0]) / 2, (s.e1[1] + s.e2[1]) / 2, (s.e1[2] + s.e2[2]) / 2]; this.rope(b, [0, 5.3, D.mastZ - .08], [m[0], m[1] + .04, m[2]], .04 * (1 - q), 2, .0058, c.t); this.rope(b, [0, deckY(0, -2.5) + .05, -2.5], [m[0], m[1] - .04, m[2]], .05, 2, .0058, c.t); }
  }
  free() { this.m.geometry.dispose(); this.mat.dispose(); this.m.dispose(); }
}
