/* Élő kötelek a közeli hajókon: a grósz szkótája a kocsitól a bummig, a fock dolgozó és laza szkótája a vitorla sarkától. */
import * as THREE from "three";
import { D, deckY } from "./boatgeo.js";
import { Geo } from "./geo.js";
const V = THREE.Vector3;
export class Ropes {
  constructor(E, boats, n) {
    this.b = boats; this.n = n; const N = this.N = n * 9, g = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true); g.translate(0, .5, 0); this.mat = new THREE.MeshStandardMaterial({ roughness: .85, metalness: 0 }); this.m = new THREE.InstancedMesh(g, this.mat, N); this.m.frustumCulled = false; this.m.castShadow = false; this.m.receiveShadow = !!E.Q.shadow; this.m.count = 0; this.m.renderOrder = -19; const w = new THREE.Color(1, 1, 1); for (let i = 0; i < N; i++) this.m.setColorAt(i, w);
    this.c = { sz: new THREE.Color(...Geo.col("#e9e4d6")), j: new THREE.Color(...Geo.col("#2f6fd0")), l: new THREE.Color(...Geo.col("#c9483a")) }; this.M = new THREE.Matrix4(); this.a = new V(); this.d = new V(); this.q = new THREE.Quaternion(); this.up = new V(0, 1, 0); this.s = new V();
  }
  seg(b, p, q, r, c) { if (this.k >= this.N) return; const a = this.a.set(p[0], p[1], p[2]).applyMatrix4(b.vis.m), d = this.d.set(q[0], q[1], q[2]).applyMatrix4(b.vis.m).sub(a), l = d.length(); if (l < .01) return; d.divideScalar(l); this.q.setFromUnitVectors(this.up, d); this.M.compose(a, this.q, this.s.set(r, l, r)); this.m.setMatrixAt(this.k, this.M); this.m.setColorAt(this.k, c); this.k++; }
  update(ord) {
    this.k = 0; let n = 0; for (const i of ord) { const b = this.b[i], v = b.vis; if (n >= this.n || b.cd > 42) break; if ((v.fade || 0) > .05) continue; n++; const c = this.c;
      /* grósz szkóta: kocsi → csiga a bumm alatt */ { const z = 2.62, s = Math.sin(b.boom), k = Math.cos(b.boom), bx = -s * z, bz = D.gooZ + k * z, by = D.boomY - .14; for (const o of [-1, 1]) this.seg(b, [o * .022, D.travY + .11, D.travZ], [bx + k * o * .02, by, bz + s * o * .02], .0062, c.sz); }
      /* fock sarka: ugyanaz a képlet, mint a vitorla árnyalójában */ const h = v.jh, L = (D.J + .05) * (.30 + .70 * h), a = v.ja, T = D.jibTack, cx = T[0] - Math.sin(a) * L, cz = T[2] + Math.cos(a) * L, cy = T[1] + .16, C = [cx, cy, cz]; if (h > .25) { const e = -Math.sign(v.cs || 1), y = deckY(.86, -.05) + .09; this.seg(b, C, [e * .86, y, -.1], .0068, c.j); this.seg(b, C, [-e * .10, 1.32, D.mastZ - .24], .0064, c.l); this.seg(b, [-e * .10, 1.32, D.mastZ - .24], [-e * .52, 1.14, -.62], .0064, c.l); this.seg(b, [-e * .52, 1.14, -.62], [-e * .86, y, -.1], .0064, c.l); }
    } this.m.count = this.k; this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true;
  }
  free() { this.m.geometry.dispose(); this.mat.dispose(); this.m.dispose(); }
}
