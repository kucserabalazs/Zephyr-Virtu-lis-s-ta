/* Sodorvíz: minden hajó megtett útjából orrhullám-szárnyak (V alak), habos nyom és elsimított sáv a víztérképre; orrpermet. */
import * as THREE from "three";
import { R, clamp, sstep, lerp } from "../util.js";
const SEG = 34, STEP = .32;
export class Wake {
  constructor(E, boats) {
    this.E = E; this.b = boats; const N = boats.length, S = SEG + 1; this.H = boats.map((b) => ({ p: [], t: 0, x: b.x, z: b.z }));
    /* három sáv hajónként: bal szárny, jobb szárny, középső nyom; csúcsonként: hely, uv (oldal, kor), erő */
    const nv = N * 3 * S * 2; this.pos = new Float32Array(nv * 3); this.at = new Float32Array(nv * 4); this.dir = new Float32Array(nv * 2); const ix = []; for (let b = 0; b < N * 3; b++) for (let i = 0; i < SEG; i++) { const k = (b * S + i) * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute("aK", new THREE.BufferAttribute(this.at, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute("aN", new THREE.BufferAttribute(this.dir, 2).setUsage(THREE.DynamicDrawUsage)); g.setIndex(ix);
    this.m = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, vertexShader: `attribute vec4 aK; attribute vec2 aN; varying vec4 vK; varying vec2 vN; void main(){vK=aK;vN=aN;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec4 vK; varying vec2 vN; void main(){ float s=vK.x,a=vK.y,k=vK.z,ty=vK.w; float e=1.-s*s; vec4 o=vec4(0.);
        if(ty<.5){ float f=exp(-a*5.2)*k; float cr=exp(-pow((s-.15)*2.6,2.)); o.r=cr*f*1.05*(1.-smoothstep(0.,.16,abs(s-.15)-.30)); float sl=-(s-.15)*exp(-pow((s-.15)*2.1,2.))*k*(1.-a)*exp(-a*1.7)*.62; o.ba=vN*sl; }
        else { float f=k*exp(-a*3.1); o.r=e*f*(.95-.35*abs(s))*smoothstep(0.,.02,a+.02); o.g=pow(e,.7)*k*pow(1.-a,1.4)*.95; float rp=sin(s*7.)*e*k*(1.-a)*.05; o.ba=vN*rp; }
        gl_FragColor=o; }` });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; E.wsc.add(this.mesh);
    /* lágy hab és árnyék közvetlenül a hajótest és a bóják körül */
    const q = new THREE.PlaneGeometry(1, 1); q.rotateX(-Math.PI / 2); this.nk = N + 14; q.setAttribute("aE", new THREE.InstancedBufferAttribute(new Float32Array(this.nk * 4), 4)); this.hm = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, vertexShader: `attribute vec4 aE; varying vec2 vU; varying vec4 vE; void main(){vU=uv*2.-1.;vE=aE;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 vU; varying vec4 vE; void main(){ vec2 u=vU; float k=vE.x; float r; if(vE.z<.5){ float bw=mix(1.,.28,smoothstep(-.1,1.,u.y)); r=length(vec2(u.x/(bw*.52+.0),u.y/.86)); } else r=length(u)/.62; float ring=smoothstep(1.32,1.02,r)*smoothstep(.55,.98,r); float f=ring*k*(vE.z<.5?mix(.45,1.35,smoothstep(-.2,.95,u.y)):1.); gl_FragColor=vec4(f,ring*.15,0.,0.); }` });
    this.hull = new THREE.InstancedMesh(q, this.hm, this.nk); this.hull.frustumCulled = false; E.wsc.add(this.hull); this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.up = new THREE.Vector3(0, 1, 0); this.v1 = new THREE.Vector3(); this.v2 = new THREE.Vector3();
    /* permet */
    const n = this.np = E.Q.lite ? 160 : 420; const sg = new THREE.InstancedBufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); sg.setIndex([0, 1, 2, 0, 2, 3]); this.pa = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.pb = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); sg.setAttribute("aA", this.pa); sg.setAttribute("aB", this.pb); sg.instanceCount = n;
    this.sm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3(1, 1, 1) } }, vertexShader: `attribute vec4 aA,aB; uniform float uT; varying vec2 vU; varying float vA; void main(){ float t=uT-aA.w,l=aB.w; float k=t/l; if(t<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);vU=vec2(0.);vA=0.;return;} vec3 p=aA.xyz+aB.xyz*t+vec3(0.,-4.9*t*t,0.); vec4 v=viewMatrix*vec4(p,1.); float s=(.028+.11*k)*(.7+.6*fract(aA.w*7.31)); v.xy+=position.xy*s; vU=position.xy; vA=(1.-k)*.62*smoothstep(0.,.08,k); gl_Position=projectionMatrix*v; }`, fragmentShader: `varying vec2 vU; varying float vA; uniform vec3 uC; void main(){ float r=dot(vU,vU); if(r>1.) discard; gl_FragColor=vec4(uC,(1.-r)*vA); }` });
    this.sp = new THREE.Mesh(sg, this.sm); this.sp.frustumCulled = false; this.sp.renderOrder = 30; E.sc.add(this.sp); E.hideRefl.push(this.sp); this.pi = 0;
  }
  spray(x, y, z, vx, vy, vz, t, l) { const i = this.pi = (this.pi + 1) % this.np; this.pa.array.set([x, y, z, t], i * 4); this.pb.array.set([vx, vy, vz, l], i * 4); this.pd = true; }
  reset() { this.H.forEach((h, i) => { h.p.length = 0; h.t = 0; }); }
  put(o, x, z, side, age, k, ty, nx, nz) { const p = this.pos, a = this.at; p[o * 3] = x; p[o * 3 + 1] = 0; p[o * 3 + 2] = z; a[o * 4] = side; a[o * 4 + 1] = age; a[o * 4 + 2] = k; a[o * 4 + 3] = ty; this.dir[o * 2] = nx; this.dir[o * 2 + 1] = nz; }
  update(dt, t, marks, cam) {
    const S = SEG + 1, st = this.E.sky.st;
    this.b.forEach((b, bi) => {
      const h = this.H[bi]; h.t += dt; if (!h.p.length || Math.hypot(b.x - h.p[0].x, b.z - h.p[0].z) > 30) { h.p = [{ x: b.x, z: b.z, h: b.h, v: b.v, t }]; } if (h.t > STEP) { h.t = 0; h.p.unshift({ x: b.x, z: b.z, h: b.h, v: Math.max(0, b.v), t }); if (h.p.length > SEG) h.p.length = SEG; }
      const L = h.p, nl = L.length, C0 = Math.cos(.62); for (let i = 0; i < S; i++) { let qx, qz, qh, qv, qt; if (i === 0) { qx = b.x; qz = b.z; qh = b.h; qv = Math.max(0, b.v); qt = t; } else { const q = L[i - 1 < nl ? i - 1 : nl - 1]; qx = q.x; qz = q.z; qh = q.h; qv = q.v; qt = q.t; }
        const at = t - qt, age = clamp(at / (SEG * STEP), 0, 1), fx = Math.sin(qh), fz = -Math.cos(qh), rx = -fz, rz = fx, k = clamp((qv - .8) / 7, 0, 1.15), off = .35 + at * (.62 + qv * .13), w = .55 + at * .30, ox = qx + fx * 3.7, oz = qz + fz * 3.7;
        for (let j = 0; j < 2; j++) { const sd = j ? 1 : -1, nx = rx * sd * C0, nz = rz * sd * C0, base = ((bi * 3 + j) * S + i) * 2; this.put(base, ox + rx * sd * (off - w), oz + rz * sd * (off - w), -1, age, k, 0, nx, nz); this.put(base + 1, ox + rx * sd * (off + w), oz + rz * sd * (off + w), 1, age, k, 0, nx, nz); }
        const w2 = .95 + at * .14, k2 = k * .95, bx = qx - fx * 3.2, bz = qz - fz * 3.2, bs = ((bi * 3 + 2) * S + i) * 2; this.put(bs, bx - rx * w2, bz - rz * w2, -1, age, k2, 1, rx, rz); this.put(bs + 1, bx + rx * w2, bz + rz * w2, 1, age, k2, 1, rx, rz); }
      const kv = (v) => clamp((v - .8) / 7, 0, 1.15);
      this.Q.setFromAxisAngle(this.up, -b.h); this.M.compose(this.v1.set(b.x, 0, b.z), this.Q, this.v2.set(5.6, 1, 10.4)); this.hull.setMatrixAt(bi, this.M); const e = this.hull.geometry.attributes.aE.array; e[bi * 4] = .16 + kv(b.v) * .62; e[bi * 4 + 2] = 0;
      /* orrpermet */
      if (b.cd < 70 && b.v > 3.6 && b.vis) { const pr = (b.v - 3.4) * .5 + Math.max(0, b.vis.pitch * -14); b._sp = (b._sp || 0) + dt * pr * (this.E.Q.lite ? 5 : 14); while (b._sp > 1) { b._sp--; const sd = Math.random() < .5 + b.side * .12 ? -1 : 1, fx = Math.sin(b.h), fz = -Math.cos(b.h), rx = Math.cos(b.h), rz = Math.sin(b.h), u = 3.6 - Math.random() * 1.2, out = .3 + Math.random() * .25, sv = 1.1 + Math.random() * 1.5; this.spray(b.x + fx * u + rx * sd * out, .1 + Math.random() * .15, b.z + fz * u + rz * sd * out, rx * sd * sv + fx * b.v * .55, 1.1 + Math.random() * (1.1 + b.v * .12), rz * sd * sv + fz * b.v * .55, t, .45 + Math.random() * .5); } }
    });
    let k = this.b.length; (marks || []).forEach((m) => { if (k >= this.nk) return; const s = m.k === "kerulo" ? 4.2 : 2.4; this.M.makeScale(s, 1, s); this.M.setPosition(m.x, 0, m.z); this.hull.setMatrixAt(k, this.M); const e = this.hull.geometry.attributes.aE.array; e[k * 4] = .34 + clamp(m.hit || 0, 0, 1) * .6; e[k * 4 + 2] = 1; k++; }); this.hull.count = k; this.hull.instanceMatrix.needsUpdate = true; this.hull.geometry.attributes.aE.needsUpdate = true;
    for (const a of ["position", "aK", "aN"]) this.g.attributes[a].needsUpdate = true; this.sm.uniforms.uT.value = t; const l = .42 + .5 * Math.min(1, st.sunI / 3); this.sm.uniforms.uC.value.set(st.amb[0] * .8 + st.sun[0] * st.sunI * .22, st.amb[1] * .8 + st.sun[1] * st.sunI * .22, st.amb[2] * .8 + st.sun[2] * st.sunI * .22); if (this.pd) { this.pa.needsUpdate = this.pb.needsUpdate = true; this.pd = false; }
  }
  free() { [this.g, this.hull.geometry, this.sp.geometry].forEach((g) => g.dispose()); [this.m, this.hm, this.sm].forEach((m) => m.dispose()); }
}
export { R, sstep, lerp };
