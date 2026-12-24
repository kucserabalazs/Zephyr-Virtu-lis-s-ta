/* A Balaton vize: hullámok (Gerstner), fodrozódás, ég- és hajótükröződés, napcsillogás, szélfoltok, sodorvíz és hab. */
import * as THREE from "three";
import { TAU, R, clamp, lerp, fx, fz } from "../util.js";
import { COMMON } from "./glsl.js";
const NW = 7;
export class Water {
  constructor(tex, sky, q) {
    this.w = []; const u = this.u = {
      uWA: { value: Array.from({ length: NW }, () => new THREE.Vector4()) }, uWB: { value: Array.from({ length: NW }, () => new THREE.Vector4()) }, uO: { value: new THREE.Vector2() }, uTm: { value: 0 }, uRip: { value: tex.rip }, uNoise: { value: tex.noise }, uEnv: { value: sky.eq.texture }, uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uReflK: { value: 1 },
      uWake: { value: null }, uWakeR: { value: new THREE.Vector4(0, 0, 1, 1) }, uGust: { value: null }, uGustR: { value: new THREE.Vector4(0, 0, 1, 1) }, uWind: { value: new THREE.Vector2(1, 0) }, uKn: { value: 10 }, uLite: { value: q.lite ? 1 : 0 },
      uDeep: { value: new THREE.Vector3(.006, .070, .088) }, uScat: { value: new THREE.Vector3(.030, .215, .205) }, uAmb: sky.u.uMid, uZen: sky.u.uZen, uHor: sky.u.uHor, uFog: sky.u.uFog, uKey: { value: new THREE.Vector3(0, 1, 0) }, uKeyC: { value: new THREE.Vector3(1, 1, 1) }, uNight: sky.u.uNight, uHaze: sky.u.uHaze, uDark: sky.u.uDark, uLum: { value: 1 }, uGustV: { value: 1 }, uHzK: { value: 1 }
    };
    const rings = q.lite ? 96 : 170, seg = q.lite ? 128 : 224, p = [], ix = []; const rad = (i) => { const t = i / rings; return i === 0 ? 0 : .35 * i + 2600 * Math.pow(t, 5.2); };
    for (let i = 0; i <= rings; i++) for (let j = 0; j < seg; j++) { const a = (j + (i % 2) * .5) / seg * TAU, r = rad(i); p.push(Math.sin(a) * r, 0, Math.cos(a) * r); }
    for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg, c = a + seg, d = b + seg; if (i % 2) ix.push(a, c, d, a, d, b); else ix.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
    const SH = !!q.shadow; this.m = new THREE.ShaderMaterial({ uniforms: SH ? Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.lights), u) : u, lights: SH, defines: SH ? { VIZARNYEK: 1 } : {}, vertexShader: `
#ifdef VIZARNYEK
#include <common>
#include <shadowmap_pars_vertex>
#endif

      uniform vec4 uWA[${NW}],uWB[${NW}]; uniform vec2 uO; uniform float uTm; uniform mat4 uReflM; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH;
      void main(){ vec2 p=position.xz+uO; vP=p; float d=length(position.xz); float k0=1.-smoothstep(110.,300.,d); vec3 o=vec3(0.); for(int i=0;i<${NW};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float a=uWA[i].w*k0; o.y+=a*sin(ph); o.xz+=uWA[i].xy*(uWB[i].y*a*cos(ph)); } vH=o.y; vec3 w=vec3(p.x,0.,p.y)+o; vW=w; vR=uReflM*vec4(w.x,0.,w.z,1.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#if defined(VIZARNYEK) && defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(w+vec3(0.,.12,0.),1.);
#endif
 }`,
      fragmentShader: `
#ifdef VIZARNYEK
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#endif
      uniform vec4 uWA[${NW}],uWB[${NW}]; uniform float uTm,uReflK,uKn,uNight,uHaze,uDark,uLum,uLite,uGustV,uHzK; uniform sampler2D uRip,uNoise,uEnv,uRefl,uWake,uGust; uniform vec4 uWakeR,uGustR; uniform vec2 uWind; uniform vec3 uDeep,uScat,uAmb,uZen,uHor,uFog,uKey,uKeyC; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH; ${COMMON}
      vec2 rs(vec2 p,float s,vec2 o){ return (texture2D(uRip,p*s+o).xy-.5)*2.; }
      void main(){
        vec3 toC=cameraPosition-vW; float dist=length(toC); vec3 V=toC/dist; vec2 p=vP;
        vec2 sl=vec2(0.); float fw=1.-smoothstep(120.,900.,dist)*.75; for(int i=0;i<${NW};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float pw=6.283/uWA[i].z; float a=1.-smoothstep(pw*28.,pw*110.,dist); sl+=uWA[i].xy*(uWA[i].w*uWA[i].z*cos(ph)*a); }
        vec2 wd=uWind, wp=vec2(-wd.y,wd.x); vec2 q=vec2(dot(p,wd),dot(p,wp));       /* a szél irányába forgatott koordináta */
        float g=(texture2D(uGust,(p-uGustR.xy)*uGustR.zw+.5).r-.5)*2.; float st=texture2D(uNoise,vec2(q.x*.0042-uTm*.012,q.y*.021)).g; float st2=texture2D(uNoise,vec2(q.x*.017-uTm*.03,q.y*.06)).r; g=g*(.55+.9*st)+ (st2-.5)*.22*abs(g); g*=uGustV; float gp=sat(g),gl=sat(-g);
        float tv=smoothstep(14.,70.,cameraPosition.y)*smoothstep(.25,.75,V.y); float kn=uKn*(1.+g*.45); float ra=clamp(.30+kn*.052,.3,1.35)*(1.+gp*.75-gl*.62);
        vec2 s1=rs(q,.41,vec2(-uTm*.115,uTm*.01)), s2=rs(q.yx*vec2(1.,-1.)*.0+q*mat2(.906,-.423,.423,.906),.163,vec2(-uTm*.055,-uTm*.012)), s3=rs(q*mat2(.93,.367,-.367,.93),.057,vec2(-uTm*.027,uTm*.006));
        float f1=1.-smoothstep(16.,95.,dist), f2=1.-smoothstep(60.,360.,dist), f3=1.-smoothstep(220.,1400.,dist);
        vec2 rq=s1*.155*f1+s2*.17*f2+s3*.13*f3; vec2 rw=(rq.x*wd+rq.y*wp)*ra; float lost=((1.-f1)*.05+(1.-f2)*.07+(1.-f3)*.05)*ra;
        vec4 wk=texture2D(uWake,(p-uWakeR.xy)*uWakeR.zw+.5); vec2 wu=(p-uWakeR.xy)*uWakeR.zw; float win=step(max(abs(wu.x),abs(wu.y)),.495); wk*=win; vec2 ws=(wk.ba)*win; float slick=sat(wk.g);
        rw*=1.-slick*.72; vec2 s=sl+rw+ws; vec3 N=normalize(vec3(-s.x,1.,-s.y)); float NV=max(dot(N,V),.012);
        float sig=clamp(.045+lost*1.35+gp*.035-gl*.018,.03,.34);
        float F=.02+.98*pow(1.-NV,5.*exp(-2.69*sig))/(1.+22.7*pow(sig,1.5));
        vec3 Rf=reflect(-V,N); Rf.y=abs(Rf.y)+sig*.33; Rf=normalize(Rf); vec3 env=textureLod(uEnv,eqUV(Rf),1.2+sig*9.).rgb;
        vec2 ru=vR.xy/vR.w; vec2 rd=N.xz*vec2(.42,.62)/(1.+dist*.018); vec4 rf=texture2D(uRefl,ru+vec2(rd.x,-abs(rd.y)*.35+rd.y*.4)); vec4 rf2=texture2D(uRefl,ru+rd*1.9); rf=mix(rf,rf2,.35); float ra2=rf.a*uReflK*(1.-smoothstep(260.,520.,dist)); env=mix(env,rf.rgb,sat(ra2));
        float sun1=1.;
#if defined(VIZARNYEK) && defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
{ DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.xy+=N.xz*.02; float ed=max(abs(sc.x-.5),abs(sc.y-.5)); if(ed<.495) sun1=mix(getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius*2.,sc),1.,smoothstep(.40,.495,ed)); }
#endif
        /* a víz saját színe */
        float cr=sat(vH*1.7+.5); vec3 L=uKey; float dl=max(L.y,0.); vec3 am=(uZen*.35+uAmb*.5+uHor*.25); float big=texture2D(uNoise,p*.0026+.13).r;
        vec3 body=mix(uDeep,uScat,.30+.34*cr+(big-.5)*.30)*(am*(1.05+.7*uNight)+uKeyC*dl*(.62+.5*uNight)*mix(.30,1.,sun1)); body+=uScat*uKeyC*pow(sat(dot(-normalize(V.xz+1e-4),normalize(L.xz+1e-4))*.5+.5),3.)*cr*(1.-dl)*.26*(1.-NV*.5);
        /* széllökés: sötétebb, kékebb, fodrosabb folt; szélcsendes folt: világosabb, simább */ body*=1.-gp*.42+gl*.16; body=mix(body,body*vec3(.62,.80,1.12),gp*(.35+.45*tv)); body*=1.+tv*(clamp(-dot(rw*1.9+sl*.8,normalize(L.xz+1e-4)),-.5,.5)*(1.1+gp*1.1)*(.35+.65*dl)*mix(.5,1.,sun1)); env*=1.-gp*.36+gl*.12; vec3 c=mix(body,env,F);
        /* napcsillogás */
        vec3 H=normalize(L+V); vec2 hf=rs(q,1.37,vec2(-uTm*.31,uTm*.05))*(1.-smoothstep(10.,75.,dist)); vec3 N2=normalize(N+vec3(hf.x*wd.x+hf.y*wp.x,0.,hf.x*wd.y+hf.y*wp.y)*.09*ra); float al=clamp(.10+lost*1.1+gp*.05,.09,.42); float nh=max(dot(N2,H),0.); float a2=al*al; float dn=nh*nh*(a2-1.)+1.; float D=a2/(PI*dn*dn); float fh=.02+.98*pow(1.-max(dot(H,V),0.),5.); float sp=D*fh*.25/max(NV,.12)*smoothstep(-.02,.06,L.y); c+=uKeyC*min(sp,34.)*(1.-uDark*.85)*(1.-slick*.4)*sun1;
        /* hab: tarajok és sodorvíz */
        float ft=texture2D(uRip,p*.31+N.xz*.02).a*.62+texture2D(uRip,p*.83+.4).a*.5; float wc=smoothstep(15.,27.,kn); /* tarajok: a hullám gerincén, a szélre merőlegesen elnyújtva; elöl tömör, hátul csipkésen foszló hab */ vec2 cq=vec2(q.x*.085-uTm*.018,q.y*.030); float cn=texture2D(uNoise,cq).b*.62+texture2D(uNoise,cq*2.7+.37).a*.38; float cap=smoothstep(.70-.20*wc,.92-.12*wc,sat(vH*1.25+.40)+(cn-.5)*1.15)*wc*(1.-smoothstep(90.,420.,dist)*.6);
        float fm=wk.r; float foam=smoothstep(1.02-fm*1.05,1.30-fm*.62,ft+.28)*step(.012,fm)+fm*fm*.34; float ftf=texture2D(uNoise,p*.42).a*.55+texture2D(uNoise,p*1.13).b*.45; foam=max(foam,smoothstep(.62,.98,cap+(ftf-.5)*.55)*.95+smoothstep(.12,.6,cap)*smoothstep(.50,.95,ft*.75+ftf*.55)*.38); foam=sat(foam);
        vec3 fc=(am*.85+uKeyC*(.18+.62*dl)*mix(.35,1.,sun1))*.92; c=mix(c,fc,foam*.92);
        float hz=1.-exp(-pow(dist*(.00042+uHaze*.0005),1.35)); c=mix(c,mix(uHor,uFog,.5),hz*.82*uHzK);
        gl_FragColor=vec4(max(c,0.)*uLum,1.); }` });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.receiveShadow = !!q.shadow; this.mesh.frustumCulled = false; this.mesh.renderOrder = -10; this.setWind(10, 0);
  }
  /* hullámok a szélerőhöz: rövid, meredek balatoni hullám */
  setWind(kn, dir) {
    this.kn = kn; const k = clamp((kn - 3) / 20, 0, 1), Hs = lerp(.10, .62, Math.pow(k, 1.15)), L0 = lerp(5, 17, k), A = [1, .74, .55, .42, .31, .22, .16], T = [0, .32, -.38, .72, -.68, 1.08, -1.0]; let sum = 0; for (const a of A) sum += a * a; const n = Hs / 4 * Math.SQRT2 / Math.sqrt(sum);
    A.forEach((a, i) => { const l = L0 * Math.pow(.735, i), kk = TAU / l, th = dir + Math.PI + T[i] * .62, x = fx(th), z = fz(th), am = a * n * 1.0; this.u.uWA.value[i].set(x, z, kk, am); this.u.uWB.value[i].set(Math.sqrt(9.81 * kk) * .92, clamp(.72 / (kk * Math.max(am, .001) * 7), 0, .9), i * 2.13 + 1.1, 0); }); this.u.uKn.value = kn; this.u.uWind.value.set(-fx(dir), -fz(dir));
  }
  /* hullámmagasság és lejtés egy pontban (a hajók, bóják ringásához) */
  h(x, z, t, out) { let y = 0, sx = 0, sz = 0; const a = this.u.uWA.value, b = this.u.uWB.value; for (let i = 0; i < NW; i++) { const w = a[i], p = w.z * (w.x * x + w.y * z) - b[i].x * t + b[i].z, c = Math.cos(p) * w.w * w.z; y += w.w * Math.sin(p); sx += w.x * c; sz += w.y * c; } if (out) { out.y = y; out.sx = sx; out.sz = sz; } return y; }
  update(t, cx, cz, S) { const u = this.u, g = 1; u.uTm.value = t; u.uO.value.set(Math.round(cx / g) * g, Math.round(cz / g) * g); if (S) { const o = S.st; u.uKey.value.set(o.key[0], o.key[1], o.key[2]); const I = o.sunI * (o.isMoon ? .62 : 1); u.uKeyC.value.set(o.sun[0] * I, o.sun[1] * I, o.sun[2] * I); } }
  free() { this.mesh.geometry.dispose(); this.m.dispose(); }
}
