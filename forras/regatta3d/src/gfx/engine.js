/* Megjelenítő: jelenet, tükörkép a vízhez, széltérkép, utómunka (fényudvar, színek), minőségi fokozatok. */
import * as THREE from "three";
import { clamp, lerp } from "../util.js";
import { makeNoise, Sky, Pass, pass } from "./env.js";
import { Shore } from "./shore.js";
import { Water } from "./water.js";
import { COMMON } from "./glsl.js";
const FSV = `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
/* fokozatok: 0 = kímélő (régi telefon), 1 = telefon, 2 = gép, 3 = legszebb */
export const QUAL = [
  { sims: 1, px: .95e6, dpr: 1, lite: 1, msaa: 0, refl: 0, bloom: 0, shadow: 0, wake: 512, near: 3 }, { sims: 3, px: 1.5e6, dpr: 1.5, lite: 1, msaa: 4, refl: .33, bloom: 1, shadow: 1024, wake: 1024, near: 5 },
  { sims: 8, px: 2.2e6, dpr: 1.75, lite: 0, msaa: 4, refl: .5, bloom: 1, shadow: 2048, wake: 1024, near: 9 }, { sims: 16, px: 2.7e6, dpr: 2, lite: 0, msaa: 4, refl: .75, bloom: 1, shadow: 4096, wake: 2048, near: 16 }
];
export class Engine {
  constructor(canvas, q) {
    this.cv = canvas; this.qi = q; const Q = this.Q = QUAL[q]; const gl = this.gl = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance", stencil: false, depth: true });
    gl.autoClear = false; gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.toneMapping = THREE.NoToneMapping; gl.info.autoReset = false; gl.shadowMap.enabled = !!Q.shadow; gl.shadowMap.type = THREE.PCFShadowMap;
    this.sc = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(50, 1, .25, 5200); this.tex = makeNoise(gl); this.sky = new Sky(gl, this.tex); this.shore = new Shore(); this.water = new Water(this.tex, this.sky, Q);
    this.sc.add(this.sky.dome, this.shore.g, this.water.mesh); this.sun = new THREE.DirectionalLight(0xffffff, 1); this.hemi = new THREE.HemisphereLight(0xffffff, 0x224444, 1); this.sc.add(this.sun, this.sun.target, this.hemi);
    if (Q.shadow) { const s = this.sun.shadow; this.sun.castShadow = true; s.mapSize.set(Q.shadow, Q.shadow); s.bias = -.0006; s.normalBias = .035; const c = s.camera; c.left = c.bottom = -22; c.right = c.top = 22; c.near = 1; c.far = 140; s.radius = 2.2; }
    /* széltérkép: 96×96 érték a pálya fölött */
    this.gN = 96; this.gd = new Uint8Array(this.gN * this.gN * 4).fill(128); this.gt = new THREE.DataTexture(this.gd, this.gN, this.gN, THREE.RGBAFormat); this.gt.minFilter = this.gt.magFilter = THREE.LinearFilter; this.gt.needsUpdate = true; this.water.u.uGust.value = this.gt; this.gn = 0;
    /* sodorvíz-térkép */
    this.wk = new THREE.WebGLRenderTarget(Q.wake, Q.wake, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true }); this.wsc = new THREE.Scene(); this.wcam = new THREE.OrthographicCamera(-1, 1, 1, -1, -50, 50); this.water.u.uWake.value = this.wk.texture; this.wsize = 240;
    this.rcam = new THREE.PerspectiveCamera(); this.rt = null; this.w = this.h = 0; this.t = 0; this.exp = 1; this.up = new THREE.Vector3(0, 1, 0); this.hideRefl = []; this.sat = 1.04;
    const bl = { vertexShader: FSV, depthTest: false, depthWrite: false }; this.mDown = new THREE.ShaderMaterial({ ...bl, uniforms: { t: { value: null }, px: { value: new THREE.Vector2() }, th: { value: 0 } }, fragmentShader: `varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(24.));}void main(){vec3 a=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=smoothstep(th,th*2.4,l);}gl_FragColor=vec4(a,1.);}` });
    this.mUp = new THREE.ShaderMaterial({ ...bl, uniforms: { t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true, fragmentShader: `varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c*k,1.);}` });
    this.mOut = new THREE.ShaderMaterial({ ...bl, uniforms: { t: { value: null }, b: { value: null }, kb: { value: .07 }, ex: { value: 1 }, satu: { value: 1.04 }, vig: { value: .22 }, fl: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) } }, fragmentShader: `varying vec2 vUv;uniform sampler2D t,b;uniform float kb,ex,satu,vig,fl;uniform vec3 tint;${COMMON}
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){vec3 c=texture2D(t,vUv).rgb;c=mix(c,texture2D(b,vUv).rgb,kb);c*=ex*tint;vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.6;c=mix(film(c),film(c*.86)*vec3(1.),0.);c+=fl;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,satu),0.);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash12(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}` });
  }
  size(w, h, dpr) {
    const Q = this.Q, d = dpr || Math.min(Q.dpr, window.devicePixelRatio || 1); if (w === this.w && h === this.h && d === this.d) return; this.w = w; this.h = h; this.d = d; const W = Math.max(2, Math.round(w * d)), H = Math.max(2, Math.round(h * d)); this.gl.setPixelRatio(1); this.gl.setSize(W, H, false); this.W = W; this.H = H; this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.freeRT(); this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: Q.msaa, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); if (Q.refl) this.rr = new THREE.WebGLRenderTarget(Math.max(2, Math.round(W * Q.refl)), Math.max(2, Math.round(H * Q.refl)), { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter }); this.water.u.uRefl.value = this.rr ? this.rr.texture : null; this.water.u.uReflK.value = this.rr ? 1 : 0;
    this.bl = []; if (Q.bloom) { let a = W >> 1, b = H >> 1; for (let i = 0; i < 6 && a > 6 && b > 6; i++) { this.bl.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false })); a >>= 1; b >>= 1; } }
  }
  freeRT() { this.rt && this.rt.dispose(); this.rr && this.rr.dispose(); (this.bl || []).forEach((b) => b.dispose()); this.rr = null; }
  /* széltérkép: képkockánként csak néhány sorát számoljuk újra, így nincs időnkénti nagy lépés (az egész térkép kb. 0,2 mp alatt frissül) */
  gust(W, box, dt, all) {
    const N = this.gN, x0 = box[0] - 60, z0 = box[1] - 60, x1 = box[2] + 60, z1 = box[3] + 60, o = this._go || (this._go = {}); if (!this._gb || this._gb[0] !== x0 || this._gb[1] !== z0) { all = true; this._gb = [x0, z0, x1, z1]; this.water.u.uGustR.value.set((x0 + x1) / 2, (z0 + z1) / 2, 1 / (x1 - x0), 1 / (z1 - z0)); this.gj = 0; }
    const rows = all ? N : 8, d = this.gd; for (let r = 0; r < rows; r++) { const j = this.gj, z = z0 + (z1 - z0) * (j + .5) / N; for (let i = 0; i < N; i++) { W.at(x0 + (x1 - x0) * (i + .5) / N, z, o); const e = Math.min(i, j, N - 1 - i, N - 1 - j) / 6, g = o.g * (e < 0 ? 0 : e > 1 ? 1 : e); d[(j * N + i) * 4] = 128 + (g < -1 ? -1 : g > 1 ? 1 : g) * 127; } this.gj = (j + 1) % N; if (this.gj === 0) this.gt.needsUpdate = true; }
  }
  light(hr, sky, t, force) {
    const o = this.sky.set(hr, sky, t); this.shore.set(o); const k = o.key, I = o.sunI * (o.isMoon ? 1.15 : 1.0); this.sun.color.setRGB(o.sun[0], o.sun[1], o.sun[2], THREE.LinearSRGBColorSpace); this.sun.intensity = I * 1.15; this._k = k; this.hemi.color.setRGB(o.amb[0], o.amb[1], o.amb[2], THREE.LinearSRGBColorSpace); this.hemi.groundColor.setRGB(.05 + o.amb[0] * .15, .10 + o.amb[1] * .22, .10 + o.amb[2] * .2, THREE.LinearSRGBColorSpace); this.hemi.intensity = .62;
    const w = this.sky.eu.uWat.value; w.set(.03 + o.amb[0] * .10, .08 + o.amb[1] * .22, .09 + o.amb[2] * .22); this.exp = lerp(1.0, 2.5, o.night) * (o.dark ? 1.12 : 1) * lerp(1, 1.25, clamp((3.2 - o.sunI) / 3.2, 0, 1) * (1 - o.night));
    /* a víz tükör-égképe ritkán, olcsón frissül; a hajók környezeti fénye (drágább) csak a pálya indulásakor, közben az erejét igazítjuk */ this._bk = (this._bk || 0) - 1; if (force || this._bk <= 0) { this._bk = 75; this.sky.bake(!!force || !this.sky.envRT); this.sc.environment = this.sky.envRT.texture; } const am = o.amb[0] * .3 + o.amb[1] * .55 + o.amb[2] * .15; if (force || !this._am) this._am = am; this.sc.environmentIntensity = lerp(.85, 1.1, o.night) * clamp(am / this._am, .25, 1.6); return o;
  }
  setShadow(x, z, r) { const k = this._k || [0, 1, 0]; this.sun.target.position.set(x, 2, z); this.sun.position.set(x + k[0] * 70, 2 + k[1] * 70, z + k[2] * 70); if (this.Q.shadow) { const c = this.sun.shadow.camera, q = r || 22; if (Math.abs(c.right - q) > .5) { c.left = c.bottom = -q; c.right = c.top = q; c.updateProjectionMatrix(); } } }
  render() {
    const gl = this.gl, c = this.cam, u = this.water.u; gl.info.reset(); c.updateMatrixWorld();
    /* sodorvíz */
    { const s = this.wsize, x = this.wx || 0, z = this.wz || 0; this.wcam.left = -s / 2; this.wcam.right = s / 2; this.wcam.top = s / 2; this.wcam.bottom = -s / 2; this.wcam.position.set(x, 10, z); this.wcam.up.set(0, 0, 1); this.wcam.lookAt(x, 0, z); this.wcam.updateProjectionMatrix(); const o = gl.getRenderTarget(); gl.setRenderTarget(this.wk); gl.setClearColor(0x000000, 0); gl.clear(); gl.render(this.wsc, this.wcam); gl.setRenderTarget(o); u.uWakeR.value.set(x, z, -1 / s, 1 / s); }
    /* tükörkép: a kamera a víz síkjára tükrözve */
    if (this.rr) {
      const r = this.rcam, p = c.position; r.position.set(p.x, -p.y, p.z); r.projectionMatrix.copy(c.projectionMatrix); r.near = c.near; r.far = c.far;
      const m = new THREE.Matrix4().makeScale(1, -1, 1); r.matrixAutoUpdate = false; r.matrixWorldAutoUpdate = false; r.matrixWorld.copy(m).multiply(c.matrixWorld).multiply(new THREE.Matrix4().makeScale(1, -1, 1)); r.matrixWorldInverse.copy(r.matrixWorld).invert(); r.projectionMatrixInverse.copy(r.projectionMatrix).invert();
      const vis = [this.water.mesh, this.sky.dome, ...this.hideRefl].map((o) => [o, o.visible]); vis.forEach((v) => { v[0].visible = false; }); const sh = gl.shadowMap.autoUpdate; const o = gl.getRenderTarget(); gl.setRenderTarget(this.rr); gl.setClearColor(0x000000, 0); gl.clear(); this.onRefl && this.onRefl(true); gl.render(this.sc, r); this.onRefl && this.onRefl(false); gl.shadowMap.autoUpdate = false; gl.setRenderTarget(o); vis.forEach((v) => { v[0].visible = v[1]; });
      u.uReflM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse); this._sh = sh;
    }
    gl.setRenderTarget(this.rt); gl.setClearColor(0x000000, 1); gl.clear(); gl.render(this.sc, c); if (this.rr) gl.shadowMap.autoUpdate = this._sh; gl.setRenderTarget(null);
    let bt = this.rt.texture; if (this.bl.length) { const B = this.bl; let src = this.rt; B.forEach((b, i) => { this.mDown.uniforms.t.value = src.texture; this.mDown.uniforms.px.value.set(1 / src.width, 1 / src.height); this.mDown.uniforms.th.value = i ? 0 : .0; pass.run(gl, this.mDown, b); src = b; }); for (let i = B.length - 1; i > 0; i--) { this.mUp.uniforms.t.value = B[i].texture; this.mUp.uniforms.px.value.set(1 / B[i].width, 1 / B[i].height); this.mUp.uniforms.k.value = 1; const o = gl.getRenderTarget(); gl.setRenderTarget(B[i - 1]); pass.q.material = this.mUp; gl.render(pass.sc, pass.cam); gl.setRenderTarget(o); } bt = B[0].texture; this.mOut.uniforms.kb.value = this.kb == null ? .012 : this.kb; } else this.mOut.uniforms.kb.value = 0;
    this.mOut.uniforms.t.value = this.rt.texture; this.mOut.uniforms.b.value = bt; this.mOut.uniforms.ex.value = this.exp * (this.exK || 1); this.mOut.uniforms.satu.value = this.sat; pass.run(gl, this.mOut, null);
  }
  free() { this.freeRT(); this.wk.dispose(); this.gt.dispose(); this.tex.free(); this.sky.free(); this.shore.free(); this.water.free(); [this.mDown, this.mUp, this.mOut].forEach((m) => m.dispose()); this.gl.dispose(); try { this.gl.forceContextLoss(); } catch (e) {} }
}
