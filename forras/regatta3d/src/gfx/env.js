/* Égbolt, zajtextúrák, környezeti tükrözés (kis égkép a tükröződésekhez) */
import * as THREE from "three";
import { COMMON, SKYFN } from "./glsl.js";
import { tod } from "./tod.js";
const FSV = `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Pass { constructor() { this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null); this.q.frustumCulled = false; this.sc.add(this.q); } run(gl, mat, rt) { const o = gl.getRenderTarget(); this.q.material = mat; gl.setRenderTarget(rt); gl.render(this.sc, this.cam); gl.setRenderTarget(o); } }
export const pass = new Pass();
/* csempézhető zaj (R, G, B, A = növekvő frekvenciájú fbm-ek) és hullámfodor-lejtések */
export function makeNoise(gl) {
  const N = 512, rt = new THREE.WebGLRenderTarget(N, N, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false });
  const m = new THREE.ShaderMaterial({ vertexShader: FSV, fragmentShader: `varying vec2 vUv; ${COMMON}
    float vn(vec2 p,float per,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(hash12(a+s),hash12(vec2(b.x,a.y)+s),f.x),mix(hash12(vec2(a.x,b.y)+s),hash12(b+s),f.x),f.y);}
    float fb(vec2 u,float b,float s){float v=0.,a=.5,t=0.;for(int i=0;i<4;i++){v+=a*vn(u*b,b,s+float(i)*13.7);t+=a;a*=.52;b*=2.;}return v/t;}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));d=min(d,length(g+o-f));}return d;}
    void main(){vec2 u=vUv;float bil=1.-abs(fb(u,6.,3.)*2.-1.);float w=1.-wor(u,9.,7.)*.95;gl_FragColor=vec4(mix(fb(u,4.,1.),sat(fb(u,4.,1.)*.62+w*.38),.55),fb(u,8.,21.)*.7+bil*.3,fb(u,12.,33.),fb(u,24.,55.));}` });
  pass.run(gl, m, rt); m.dispose();
  /* fodrozódás: 48 csempézhető szinuszhullám a szél irányában (+x) szórva; RG = lejtés, B = magasság, A = hab-minta */
  const M = 512, rp = new THREE.WebGLRenderTarget(M, M, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: 8 });
  const w = []; let s = 1; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 52; i++) { const k = 2 + Math.pow(rnd(), 1.5) * 34, a = (rnd() + rnd() + rnd() - 1.5) * 1.05, x = Math.round(k * Math.cos(a)) || 1, y = Math.round(k * Math.sin(a)), kk = Math.hypot(x, y); w.push(new THREE.Vector4(x, y, rnd() * 6.283, Math.pow(kk, -1.32))); }
  const f = new THREE.ShaderMaterial({ uniforms: { w: { value: w } }, vertexShader: FSV, fragmentShader: `varying vec2 vUv; uniform vec4 w[52]; ${COMMON}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));float l=length(g+o-f);if(l<d){e=d;d=l;}else e=min(e,l);}return e-d;}
    void main(){vec2 u=vUv;vec2 sl=vec2(0.);float h=0.;for(int i=0;i<52;i++){float p=6.2831853*(w[i].x*u.x+w[i].y*u.y)+w[i].z;float c=cos(p);h+=w[i].w*sin(p);sl+=w[i].w*w[i].xy*c;}
      float foam=smoothstep(.0,.34,wor(u+h*.004,17.,3.))*.0+ (1.-smoothstep(.02,.20,wor(u+vec2(h*.006),15.,3.)))*.62+(1.-smoothstep(.02,.24,wor(u*1.+.31,34.,9.)))*.42;
      gl_FragColor=vec4(sl*.085+.5,h*.12+.5,sat(foam));}` });
  pass.run(gl, f, rp); f.dispose(); return { noise: rt.texture, rip: rp.texture, free() { rt.dispose(); rp.dispose(); } };
}
export class Sky {
  constructor(gl, tex) {
    this.gl = gl; const v3 = () => new THREE.Vector3(); this.st = {};
    this.u = { uZen: { value: v3() }, uMid: { value: v3() }, uHor: { value: v3() }, uGlow: { value: v3() }, uSunC: { value: v3() }, uSunD: { value: v3() }, uMoonD: { value: v3() }, uFog: { value: v3() }, uGlowI: { value: 0 }, uSunI: { value: 0 }, uNight: { value: 0 }, uDay: { value: 1 }, uT: { value: 0 }, uCover: { value: .4 }, uSoft: { value: .3 }, uStretch: { value: 1 }, uCScale: { value: 1 }, uDark: { value: 0 }, uHaze: { value: 0 }, uCOff: { value: new THREE.Vector2() }, uNoise: { value: tex.noise } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({ uniforms: this.u, side: THREE.BackSide, depthWrite: false, depthTest: false, vertexShader: `varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}`, fragmentShader: `varying vec3 vD; ${COMMON}${SKYFN} void main(){vec3 d=normalize(vD);vec3 c=skyFull(d,1.);c+=(hash12(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}` }));
    this.dome.renderOrder = -100; this.dome.frustumCulled = false;
    /* kis körkép: ég + part, ebből tükröz a víz és a hajótest */
    this.eq = new THREE.WebGLRenderTarget(512, 256, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false }); this.eq.texture.mapping = THREE.EquirectangularReflectionMapping;
    this.eu = { ...this.u, uL: { value: null }, uLN: { value: null }, uLK: { value: new THREE.Vector4() }, uWat: { value: v3() } };
    this.em = new THREE.ShaderMaterial({ uniforms: this.eu, vertexShader: FSV, fragmentShader: `varying vec2 vUv; uniform vec3 uWat; ${COMMON}${SKYFN} void main(){float a=(vUv.x-.5)*2.*PI,e=(vUv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 c=d.y>0.?skyFull(d,0.):mix(skyBase(vec3(d.x,.01,d.z)),uWat,smoothstep(0.,-.06,d.y)); if(d.y>0.)c+=uSunC*uSunI*pow(max(dot(d,uSunD),0.),220.)*3.*uDay*(1.-uDark);gl_FragColor=vec4(c,1.);}` });
    this.pm = new THREE.PMREMGenerator(gl); this.envRT = null;
  }
  set(hr, sky, t) {
    const o = tod(hr, sky, this.st), u = this.u, v = (n, a) => u[n].value.set(a[0], a[1], a[2]); v("uZen", o.zen); v("uMid", o.mid); v("uHor", o.hor); v("uGlow", o.glow); v("uSunC", o.sun); v("uSunD", o.sunDir); v("uMoonD", o.moonDir); v("uFog", o.fog); u.uGlowI.value = o.glowI; u.uSunI.value = o.sunI; u.uNight.value = o.night; u.uDay.value = o.day; u.uT.value = t; u.uCover.value = o.cover; u.uSoft.value = o.soft; u.uStretch.value = o.stretch; u.uCScale.value = o.cscale; u.uDark.value = o.dark; u.uHaze.value = o.haze; u.uCOff.value.set(t * .0011, t * .0006);
    return o;
  }
  bake(env) { pass.run(this.gl, this.em, this.eq); if (env) { const r = this.pm.fromEquirectangular(this.eq.texture, this.envRT || undefined); this.envRT = r; } }
  free() { this.eq.dispose(); this.pm.dispose(); this.envRT && this.envRT.dispose(); this.dome.geometry.dispose(); this.dome.material.dispose(); this.em.dispose(); }
}
