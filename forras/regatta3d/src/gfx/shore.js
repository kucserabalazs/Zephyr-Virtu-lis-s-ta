/* Part: elöl a helyszín képe (nappali és éjszakai változat, óránként átúszva), körben a távoli Balaton-part. */
import * as THREE from "three";
import { R } from "../util.js";
import { COMMON } from "./glsl.js";
export const RH = 1650, RF = 1900;
const VS = `varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = `varying vec2 vUv; varying vec3 vW; uniform sampler2D tD,tN; uniform vec3 uLand,uFog,uAmb,uNightC,uSunC,uTintP; uniform float uNight,uHazeK,uLamp,uFar,uT,uSat,uV0; ${COMMON}
void main(){ vec2 q=vUv; float ea=1.; if(uFar<.5){ /* a kép két széle felé a dombok lankásan lefutnak */ float m=min(q.x,1.-q.x); float sc=mix(.20,1.,smoothstep(0.,.15,m)); q.y=uV0+(q.y-uV0)/sc; if(q.y>1.) discard; ea=smoothstep(0.,.018,m); } vec4 d=textureGrad(tD,q,dFdx(vUv),dFdy(vUv)); d.a*=ea; if(d.a<.02) discard; vec4 n=textureGrad(tN,q,dFdx(vUv),dFdy(vUv)); vec3 a=d.rgb; float l=dot(a,vec3(.3,.55,.15)); a=mix(vec3(l),a,uSat);
  vec3 day=a*uLand; float nl=dot(n.rgb,vec3(.3,.55,.15)); float lit=smoothstep(.045,.30,nl)*smoothstep(-.02,.10,n.r-n.b*.55); vec3 ng=n.rgb*mix(vec3(.30,.38,.62),vec3(1.28,1.02,.80),lit)*uLamp;
  vec3 c=day*(1.-.93*uNight)*mix(1.,.55,uNight)+ng*smoothstep(.12,.9,uNight);
  float h=uHazeK*(uFar>.5?1.:.55); c=mix(c,uFog,h*mix(1.,.45,lit*uNight)); gl_FragColor=vec4(c,d.a); }`;
function arc(rad, a0, a1, h, n, y0) { const p = [], uv = [], ix = []; for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + (a1 - a0) * t, x = Math.sin(a) * rad, z = -Math.cos(a) * rad; p.push(x, y0, z, x, y0 + h, z); uv.push(t, 0, t, 1); if (i < n) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g; }
export class Shore {
  constructor() {
    this.g = new THREE.Group(); const c = () => ({ value: new THREE.Vector3(1, 1, 1) }); this.u = { uLand: c(), uFog: c(), uAmb: c(), uNightC: c(), uSunC: c(), uTintP: c(), uNight: { value: 0 }, uHazeK: { value: .2 }, uLamp: { value: 1 }, uT: { value: 0 }, uSat: { value: 1 } };
    const mk = (far) => new THREE.ShaderMaterial({ uniforms: { ...this.u, tD: { value: null }, tN: { value: null }, uFar: { value: far }, uV0: { value: 0 } }, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.mh = mk(0); this.mf = mk(1); this.hero = null; this.far = [];
  }
  /* tex: { day, night, w, h, b } – a kép mérete és a vízvonal sora; az: a kép közepének iránya (rad); fok: hány fokot tölt ki */
  setHero(tex, az, deg) { if (this.hero) { this.g.remove(this.hero); this.hero.geometry.dispose(); } const A = (deg || 76) * R, px = RH * A / tex.w; this.hero = new THREE.Mesh(arc(RH, az - A / 2, az + A / 2, tex.h * px, 48, -(tex.h - tex.b) * px - .5), this.mh); this.mh.uniforms.tD.value = tex.day; this.mh.uniforms.tN.value = tex.night || tex.day; this.mh.uniforms.uV0.value = 1 - tex.b / tex.h; this.hero.renderOrder = -40; this.hero.frustumCulled = false; this.g.add(this.hero); this.top = tex.h * px; }
  setFar(tex, strips) { this.far.forEach((m) => { this.g.remove(m); m.geometry.dispose(); }); this.far = []; this.mf.uniforms.tD.value = tex.day; this.mf.uniforms.tN.value = tex.night || tex.day; const n = strips.length * 2, A = 2 * Math.PI / n, px = RF * A / tex.w; for (let i = 0; i < n; i++) { const s = strips[i % strips.length], g = arc(RF, i * A, (i + 1) * A, s.h * px, 14, -.5), uv = g.attributes.uv, fl = i >= strips.length; for (let k = 0; k < uv.count; k++) { const u = uv.getX(k); uv.setXY(k, fl ? 1 - u : u, 1 - (s.y + s.h * (1 - uv.getY(k))) / tex.h); } const m = new THREE.Mesh(g, this.mf); m.renderOrder = -50; m.frustumCulled = false; this.g.add(m); this.far.push(m); } }
  set(o) { const u = this.u, v = (n, a) => u[n].value.set(a[0], a[1], a[2]); v("uLand", o.land); v("uFog", o.fog); v("uAmb", o.amb); u.uNight.value = o.night; u.uHazeK.value = .1 + o.haze * .34; u.uLamp.value = 1; }
  free() { this.g.traverse((m) => m.geometry && m.geometry.dispose()); this.mh.dispose(); this.mf.dispose(); }
}
