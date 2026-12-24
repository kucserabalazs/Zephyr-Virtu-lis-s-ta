/* bemelegítés: a harcjelenetek árnyalóprogramjait előre, a háttérben, apró szeletekben fordítjuk le,
   egy láthatatlan ikervilágban – így az első ütésnél sem akad meg a kép */
import * as THREE from "three";
import { KOZ } from "./anyag.js";
import { Harc } from "./harc.js";
import { Hang } from "./hang.js";
const masol = (o) => { const r = {}; for (const k in o) { const x = o[k] && "value" in o[k] ? o[k].value : o[k]; r[k] = { value: x && x.clone && !x.isTexture ? x.clone() : Array.isArray(x) ? x.map((q) => (q && q.clone ? q.clone() : q)) : x }; } return r; };
function iker(v) {
  const a = { q: 0, hullT: v.hullT, sc: { environmentIntensity: 1 }, envE: v.envE || 1, napE: 3, nap: { intensity: 0, position: v.nap.position.clone(), shadow: { camera: { left: -7.2, right: 7.2, top: 7.2, bottom: -7.2, updateProjectionMatrix() {} } } }, napIr: Object.assign({}, v.napIr), kam: { p: new THREE.Vector3(0, 9, 9), l: new THREE.Vector3(), fov: 34, r: 0, elt: null }, cam: v.cam.clone(), babuk: new THREE.Group(), fxk: new THREE.Group(), torzSc: new THREE.Scene(), tabla: new THREE.Group(), yw: 0, pw: 16, ph: 10, yaw(y) { this.yw = y; }, napAllit() {}, raz() {} };
  a.U = masol(v.U); a.bT = masol(v.bT); a.vizU = masol(v.vizU); a.sz = masol(v.sz); return a;
}
export class Melegito {
  constructor(v, mu, tk, atl) { this.v = v; const h = new Hang(null, null); h.be = false; this.a = iker(v); this.h = new Harc(this.a, mu, tk, atl, h); this.h.halvany = () => {}; this.h.feny = () => {}; this.h.darabok = (n, o) => Harc.prototype.darabok.call(this.h, Math.min(n, 7), o); this.kesz = new Set(); this.kulcs = null; this.hiba = {}; this.dm = new THREE.Group(); this.tar = new Map(); this.arny = new Set(); this.alapArny = [0, 1, 2].map((side) => new THREE.MeshDepthMaterial({ side })); }
  tart() { let n = 0; this.v.R.info.programs.forEach((p) => { if (!p.megtart) { p.megtart = 1; p.usedTimes++; n++; } }); return n; }
  /* a ShaderMaterial-ok programja csak addig él, amíg legalább egy azonos kódú anyag megmarad: az elsőt megtartjuk */
  horgony(gy) { gy.traverse((o) => { for (const m of Array.isArray(o.material) ? o.material : [o.material]) { if (!m || !m.isShaderMaterial) continue; const k = m.vertexShader + m.fragmentShader + JSON.stringify(m.defines || {}) + m.side + m.blending + m.transparent; if (this.tar.has(k)) continue; this.tar.set(k, m); m.dispose = () => {}; } }); }
  fordit() {
    const { R, rt, rtD, cam, sc } = this.v, regi = R.getRenderTarget(), a = this.a; this.horgony(a.fxk); this.horgony(a.torzSc); R.setRenderTarget(rt); R.compile(a.fxk, cam, sc);
    a.fxk.traverse((o) => { if (!o.castShadow || !o.isMesh || Array.isArray(o.material)) return; const M = o.material, sd = M.shadowSide != null ? M.shadowSide : [1, 0, 2][M.side], d = o.customDepthMaterial || this.alapArny[sd]; d.side = sd; const k = JSON.stringify(d.defines || {}) + sd + (o.customDepthMaterial ? "c" : "") + (o.isSkinnedMesh ? "s" : "") + (o.geometry.attributes.uv ? "u" : "") + (o.isInstancedMesh ? "i" : ""); if (this.arny.has(k)) return; this.arny.add(k); const q = o.isSkinnedMesh ? new THREE.SkinnedMesh(o.geometry, d) : new THREE.Mesh(o.geometry, d); if (o.isSkinnedMesh) q.bind(o.skeleton, o.bindMatrix); q.castShadow = true; this.dm.add(q); }); if (this.dm.children.length) { R.compile(this.dm, cam, sc); this.dm.clear(); }
    if (a.torzSc.children.length) { R.setRenderTarget(rtD); R.compile(a.torzSc, cam, this.v.torzSc); } R.setRenderTarget(regi); this.tart();
  }
  /* egy szelet: legfeljebb kb. ms ideig dolgozik; igaz, ha van még munka ezzel a jelenettel */
  lep(kulcs, ms = 5) {
    const t0 = performance.now(), H = this.h, lamp = KOZ.uLamp.value; try {
      if (!this.kulcs) { if (this.kesz.has(kulcs)) return false; this.kulcs = kulcs; const [a, b] = kulcs.split("-"); H.indit({ a: { t: a, cs: "b", x: -1.5, z: 1.5 }, b: { t: b, cs: "w", x: .5, z: .5 }, mag: 5, kesz: () => {} }); H.A.G.traverse((o) => { o.frustumCulled = false; }); this.nx = -.9; this.f = 1; return true; }
      if (this.f) { this.f = 0; this.fordit(); return true; }
      while (H.megy && performance.now() - t0 < ms) { H.lepes(1 / 24); if (H.t > this.nx + .5) { this.nx = H.t; this.f = 1; break; } }
      if (H.megy) return true;
    } catch (e) { this.hiba[this.kulcs] = String(e && e.stack || e).slice(0, 300); try { H.megy && H.vege(); } catch (x) { H.megy = false; } } finally { KOZ.uLamp.value = lamp; }
    this.kesz.add(this.kulcs); this.kulcs = null; return false;
  }
}
