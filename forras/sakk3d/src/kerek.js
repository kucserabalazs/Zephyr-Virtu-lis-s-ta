/* a kormánykerék (futó) szabad repülése és fényívei */
import * as THREE from "three";
import { V, kor, lp, sima, TAU } from "./kozos.js";
import { SK, YC } from "./figura.js";
import { KOZ } from "./anyag.js";
import { kerekSejt, osszetett } from "./torik.js";
export const YK = YC * SK.b;
export function kerekLe(c, f, G0) { const m = f.r.kerek; c.T.add(m); m.scale.setScalar(SK.b); m.rotation.set(0, 0, 0); m.position.set((G0 || f.G.position).x, YK, (G0 || f.G.position).z); return m; }
export function kerekVissza(f) { const m = f.r.kerek; f.B.add(m); m.scale.setScalar(1); m.position.set(0, YC, 0); m.rotation.set(0, 0, 0); }
const Z = V(0, 0, 1), qz = new THREE.Quaternion();
/* állás: a kerék síkjának normálisa n, felfelé irány u, saját elfordulás */
export function allas(m, n, szog, dol = 0) { const N = n.clone().normalize(), U = V(0, 1, 0).addScaledVector(N, -N.y); if (U.lengthSq() < 1e-4) U.set(0, 0, -1); U.normalize(); const X = U.clone().cross(N); const M = new THREE.Matrix4().makeBasis(X, U, N); m.quaternion.setFromRotationMatrix(M); if (dol) m.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), dol)); return m.quaternion.multiply(qz.setFromAxisAngle(Z, szog)); }
/* forgó fényívek a kerék körül (a képsor arany karikái) */
export function fenyiv(c, sz = [2.4, 1.35, .42], R = .62) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Vector3(...sz) }, uA: { value: 0 }, uT: KOZ.uT, uD: { value: 1 }, uV: { value: 1 } }, vertexShader: `varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 v; uniform vec3 uC; uniform float uA,uT,uD,uV; void main(){ float r=length(v),a=atan(v.y,v.x)/6.28318; float s=0.; for(int i=0;i<5;i++){ float f=float(i); float ri=.66+.068*f+.012*sin(uT*2.+f*2.); float wi=.0065+.004*mod(f*1.7,2.); float ai=fract(a*uD+uT*uV*(1.25+.33*mod(f*2.3,3.))+f*.37); float d=(r-ri)/wi; s+=(exp(-d*d)+.22*exp(-abs(d)*.32))*pow(ai,2.6)*smoothstep(1.,.985,ai)*(.55+.45*mod(f,2.)); } gl_FragColor=vec4(uC*s*uA*smoothstep(1.,.93,r),1.); }` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.scale.setScalar(R); q.frustumCulled = false; q.renderOrder = 18; q.visible = false; c.tesz(q); c.takar(() => { q.geometry.dispose(); m.dispose(); });
  /* k: a követett kerék, a: erősség, irány */
  return (k, a, ir = 1, R2) => { q.visible = a > .01; if (!q.visible) return; q.position.copy(k.position); const e = new THREE.Matrix4().makeRotationFromQuaternion(k.quaternion), X = V(0, 0, 0), Y = V(0, 0, 0), N = V(0, 0, 0); e.extractBasis(X, Y, N); q.quaternion.setFromUnitVectors(Z, N); m.uniforms.uA.value = a; m.uniforms.uD.value = ir; if (R2) q.scale.setScalar(R2); };
}

/* a teljes futó darabolása: a kerék fogantyúkra, ívekre és agyra, az oszlop szabálytalan darabokra; az első 17 darab a kerék */
export function futoDarab(c, X, n, o = {}) { const RR = 1.10 * SK.b, yh = YC * SK.b, w = c.ki(V(X, yh, 0)), e = c.Wd(1, 0, 0), k = kerekSejt(8, -Math.PI / 8, .115, RR), f = (p) => [(p[0] - w.x) * e.x + (p[2] - w.z) * e.z, p[1] - w.y, 0], K = { n: k.n, hol: (p) => k.hol(f(p)), elv: (i, j, p) => k.elv(i, j, f(p)) }; return (bel, dob) => osszetett(K, c.darabok(n, o)(bel, [dob[0], [dob[1][0], yh - .20, dob[1][2]]]), (p) => p[1] - (yh - .235)); }
