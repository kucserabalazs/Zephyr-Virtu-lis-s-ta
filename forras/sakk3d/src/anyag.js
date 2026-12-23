/* a figurák közös anyaga: egyetlen program, csúcsonkénti anyagszámmal; a csatajelenetek hatásai (hő, jég, kő, foszlás, olvadás…) kapcsolhatók */
import * as THREE from "three";
import { mag, kb2 } from "./kozos.js";
export const A = { FEM: 0, KEK: 1, PIROS: 2, RUBIN: 3, UVEG: 4, KOTEL: 5, KO: 6, LEVEL: 7, SOTET: 8, VASZON: 9, ARANY: 10, HULLAM: 11, LAMPA: 12, FA: 13, TORES: 14, EGYEB: 15 };
/* minden anyag ugyanazokat a közös értékeket látja */
export const KOZ = {
  uT: { value: 0 }, uPl: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] }, uPc: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  tZ3: { value: null }, uEj: { value: 0 }, uLamp: { value: 1 }
};
/* 32³-os zajkocka: R rétegzett zaj, G sejtközép-távolság, B sejthatár, A finom szemcse */
export function zajkocka() {
  const n = 32, r = mag(5), D = new Uint8Array(n * n * n * 4), rac = (per) => { const g = new Float32Array(per * per * per); for (let i = 0; i < g.length; i++) g[i] = r(); return (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), fx = kb2(x - X), fy = kb2(y - Y), fz = kb2(z - Z), h = (a, b, c) => g[((X + a) % per) + per * (((Y + b) % per) + per * ((Z + c) % per))], l = (a, b, k) => a + (b - a) * k; return l(l(l(h(0, 0, 0), h(1, 0, 0), fx), l(h(0, 1, 0), h(1, 1, 0), fx), fy), l(l(h(0, 0, 1), h(1, 0, 1), fx), l(h(0, 1, 1), h(1, 1, 1), fx), fy), fz); }; };
  const a4 = rac(4), a8 = rac(8), a16 = rac(16), pts = []; for (let i = 0; i < 30; i++) pts.push([r(), r(), r()]);
  for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) {
    const u = x / n, v = y / n, w = z / n, f = a4(u * 4, v * 4, w * 4) * .55 + a8(u * 8, v * 8, w * 8) * .3 + a16(u * 16, v * 16, w * 16) * .15; let d1 = 9, d2 = 9;
    for (const p of pts) { let a = Math.abs(u - p[0]), b = Math.abs(v - p[1]), c = Math.abs(w - p[2]); a = Math.min(a, 1 - a); b = Math.min(b, 1 - b); c = Math.min(c, 1 - c); const d = Math.sqrt(a * a + b * b + c * c); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    D[i] = Math.max(0, Math.min(255, (f - .5) * 330 + 128)); D[i + 1] = Math.min(255, d1 * 620); D[i + 2] = Math.min(255, (d2 - d1) * 900); D[i + 3] = r() * 255;
  }
  const t = new THREE.Data3DTexture(D, n, n, n); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}
/* anyagtábla: szín (lineáris), fémesség | érdesség, izzás, – , – */
const E = (r, g, b, m, ro, em = 0) => [r, g, b, m, ro, em];
export const SZIN = { ezust: [.80, .82, .85], arany: [1.0, .655, .225] };
function tabla(cs) {
  const f = cs === "w" ? SZIN.ezust : SZIN.arany, ro = cs === "w" ? .17 : .19;
  const T = [E(...f, 1, ro), E(.010, .042, .20, 0, .10), E(.36, .006, .010, .0, .13), E(.42, .0, .014, 0, .045, .10), E(.016, .024, .05, 0, .05, .55), E(...f.map((x) => x * .96), 1, .30), E(.235, .200, .168, 0, .82), E(.045, .125, .016, 0, .62), E(.028, .029, .034, .9, .36), E(.78, .70, .54, 0, .74), E(...SZIN.arany, 1, .19), E(.008, .050, .17, 0, .09), E(1, .82, .5, 0, .2, 3.2), E(.115, .030, .011, 0, .30), E(...f.map((x) => x * .58), 1, .36), E(.5, .5, .5, 0, .5)];
  return { c: T.map((q) => new THREE.Vector4(q[0], q[1], q[2], q[3])), r: T.map((q) => new THREE.Vector4(q[4], q[5], 0, 0)) };
}
const TAB = {}; export const tab = (cs) => TAB[cs] || (TAB[cs] = tabla(cs));

/* ---- a jelenetek alaktorzításai (csúcsonként): hajlítás, csavarás, nyújtás, olvadás, hullámzás, beszippantás ---- */
const DEFO_P = /* glsl */`
uniform vec4 uHaj; uniform vec4 uHaj2; uniform vec4 uCsa; uniform vec4 uOlv; uniform vec4 uRez; uniform vec4 uSzi; uniform vec4 uNyu; uniform float uDt;
uniform highp sampler3D tZ3;
vec3 defo(vec3 p){
  if(uNyu.w!=0.){ p.y*=uNyu.y; p.xz*=uNyu.xz; }
  if(uOlv.x>0.){ float m=uOlv.x; float h=p.y; float r=length(p.xz)+1e-4; float a=atan(p.z,p.x); float n=texture(tZ3,vec3(cos(a),sin(a),h*.35)*.55).r-.5; float ki=pow(m,1.3)*uOlv.y*(1.+n*1.1); float al=exp(-h*1.6*(1.2-m)); float cs=sin(a*5.+n*9.)*.5+.5; p.xz*=1.+(ki*al*1.5+m*m*ki)*(.75+.5*cs)/max(r,.35); p.y=h*pow(1.-m,1.35+cs*.6)*(1.-m*.25*n)+.035*m*(1.+n)*smoothstep(uOlv.y*2.6,0.,length(p.xz)); }
  if(uHaj.x!=0.){ float k=smoothstep(uHaj.y,uHaj.z,p.y); float an=uHaj.x*k; vec2 d=vec2(cos(uHaj.w),sin(uHaj.w)); float o=dot(p.xz,d); float L=max(uHaj.z-uHaj.y,.01); vec2 c=vec2(0.,uHaj.y); float s_=max(p.y-uHaj.y,0.); float R=L/max(abs(uHaj.x),1e-3)*sign(uHaj.x); float th=min(s_,L)/R; float ex=max(s_-L,0.); vec2 q=vec2(R-(R-o)*cos(th),(R-o)*sin(th)); q+=vec2(sin(th),cos(th))*ex; if(p.y>uHaj.y){ p.xz+=d*(q.x-o); p.y=uHaj.y+q.y; } }
  if(uRez.x>0.){ vec3 q=p*uRez.y; float t=uRez.z; vec3 n=vec3(texture(tZ3,q+vec3(0.,t,0.)).r,texture(tZ3,q*1.1+vec3(.3,t*.8,.5)).r,texture(tZ3,q*.9+vec3(.7,.2,t)).r)-.5; p+=n*uRez.x; }
  if(uCsa.x!=0.){ float k=smoothstep(uCsa.y,uCsa.z,p.y)*uCsa.x; float c=cos(k),s=sin(k); p.xz=mat2(c,s,-s,c)*p.xz; }
  if(uSzi.w>0.){ vec3 d=p-uSzi.xyz; float l=length(d); float k=clamp(uSzi.w*(1.4-.4*exp(-l)),0.,1.); float a=uSzi.w*3.*exp(-l*.5); float c=cos(a),s=sin(a); d.xz=mat2(c,s,-s,c)*d.xz; p=uSzi.xyz+d*(1.-k); }
  return p;
}`;
const DEFO_N = /* glsl */`
vec3 defoN(vec3 p, vec3 n, vec3 dp){ vec3 a=abs(n.y)<.9?normalize(cross(n,vec3(0.,1.,0.))):normalize(cross(n,vec3(1.,0.,0.))); vec3 b=cross(n,a); float e=.012; return normalize(cross(defo(p+a*e)-dp,defo(p+b*e)-dp)); }
`;
/* szilánkok: minden darabnak saját helyzete van egy kis lebegőpontos textúrában (3 képpont / darab) */
const SZIL_P = /* glsl */`
attribute float aSz; uniform highp sampler2D tSz; uniform float uSzN;
vec3 qrot(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
`;
const HAT_FP = /* glsl */`
uniform vec4 uHo; uniform vec4 uHo2; uniform vec4 uJeg; uniform vec4 uKov; uniform vec4 uRep; uniform vec3 uRepC; uniform vec4 uFos; uniform vec3 uFosC; uniform vec4 uKor; uniform vec4 uVil; uniform vec4 uHaj3; uniform vec4 uOlv;
vec3 izzas(float t){ t=clamp(t,0.,1.4); float e=pow(t,2.3); return e*vec3(6.2,1.75*t,.34*t*t*t); }
`;
/* ---------------- a képpontprogram ---------------- */
const FRAG_P = /* glsl */`
uniform mat3 normalMatrix; uniform vec4 uMC[16]; uniform vec4 uMR[16]; uniform float uT; uniform float uLamp; uniform float uEj; uniform vec4 uPl[3]; uniform vec3 uPc[3]; uniform vec2 uMs; uniform float uAt; uniform vec4 uKi;
uniform highp sampler3D tZ3;
#ifdef TERKEP
uniform sampler2D tN;
#endif
flat varying int vM; varying vec4 vC; varying vec2 vU0; varying vec3 vLp;
mat3 erinto(vec3 eye, vec3 N, vec2 uv){ vec3 q0=dFdx(eye),q1=dFdy(eye); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 q1p=cross(q1,N),q0p=cross(N,q0); vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y; float d=max(dot(T,T),dot(B,B)); float s=d==0.?0.:inversesqrt(d); return mat3(T*s,B*s,N); }
float zajos(vec3 p){ return texture(tZ3,p).r; }
#ifdef HATAS
${HAT_FP}
#endif
`;
const FRAG_M = /* glsl */`
int mi=vM; vec4 mc=uMC[mi], mr=uMR[mi]; vec3 alap=mc.rgb; float femes=mc.a, erd=mr.x; vec3 izz=alap*mr.y; float arny=vC.r; float tint=vC.b; float koszA=1.; float mk=0.;
#ifdef TERKEP
  vec4 tx=texture2D(tN,vU0); arny*=min(1.,tx.b*1.12); mk=tx.a;
  if(uMs.x>=0.){ float w1=smoothstep(.16,.36,mk),w2=smoothstep(.64,.86,mk); int ia=int(uMs.x+.5),ib=int(uMs.y+.5); vec4 a=uMC[ia],b=uMC[ib]; alap=mix(mix(alap,a.rgb,w1),b.rgb,w2); femes=mix(mix(femes,a.a,w1),b.a,w2); erd=mix(mix(erd,uMR[ia].x,w1),uMR[ib].x,w2); izz=mix(mix(izz,a.rgb*uMR[ia].y,w1),b.rgb*uMR[ib].y,w2); }
#endif
vec3 nzp=vLp*uKi.w; float nz=zajos(nzp*.9), nz2=zajos(nzp*4.3+3.7);
if(femes>.5){ /* patina a mélyedésekben, finom kézi polírozás */ float k=smoothstep(.05,.78,arny); alap*=mix(vec3(.30,.205,.13),vec3(1.),k); erd=clamp(erd+(1.-k)*.30+(nz2-.5)*.075+(nz-.5)*.05,.06,1.); }
else if(mi==${A.KEK}){ arny=mix(arny,1.,.45); }
else if(mi==${A.KO}){ alap*=mix(.62,1.55,tint)*mix(vec3(1.12,.98,.86),vec3(.92,.98,1.05),nz); alap*=.55+.95*nz2; alap=mix(alap,alap*vec3(.55,.75,.35),smoothstep(.62,.80,zajos(nzp*1.7+9.))*.6); erd=.70+.25*nz; }
else if(mi==${A.LEVEL}){ alap=mix(vec3(.018,.070,.010),vec3(.115,.235,.028),tint)*(.65+.7*nz2); }
else if(mi==${A.HULLAM}){ float f=smoothstep(.12,.88,tint+(nz2-.5)*.25); alap=mix(mix(vec3(.004,.030,.115),vec3(.012,.105,.26),nz),vec3(.80,.85,.88),f); erd=mix(.07,.30,f); }
else if(mi==${A.FA}){ float e=zajos(vec3(nzp.x*.7,nzp.y*5.5,nzp.z*5.5)); alap*=.45+1.15*e; alap*=.75+.5*tint; }
else if(mi==${A.LAMPA}){ izz*=uLamp; }
else if(mi==${A.UVEG}){ izz=vec3(1.,.52,.16)*mr.y*(.55+.45*uLamp)*(.7+.6*nz); }
else if(mi==${A.VASZON}){ alap*=.86+.22*nz2; }
#ifdef HATAS
  float hEl=1.;
  #ifdef SZILANK
    float szH=vSzH;
  #endif
#endif
`;
const FRAG_N = /* glsl */`
mat3 tb=erinto(-vViewPosition,normal,vU0);
#ifdef TERKEP
  { vec3 q; q.xy=tx.xy*2.-1.; q.z=sqrt(max(.02,1.-dot(q.xy,q.xy))); normal=normalize(tb*q); }
#endif
if(mi==${A.KOTEL}){ float s0=vU0.y*3.-vU0.x; float fw=fwidth(vU0.x)*1.2+.0001; float x=fract(s0)*2.-1.; vec3 gd=normalize(3.*tb[1]-tb[0]+1e-6); float er=smoothstep(.95,.25,fw); float m2=sqrt(max(0.,1.-x*x)); normal=normalize(normal+gd*x/(m2+.22)*1.05*er); float sz=sin((vU0.y*3.*9.+vU0.x*7.)*6.2832)*.5+.5; normal=normalize(normal+tb[0]*(sz-.5)*.28*smoothstep(.25,.05,fw)); arny*=mix(1.,.42+.58*m2,er); alap*=mix(1.,.72+.28*m2,er*.7); }
if(mi==${A.KO}){ vec3 e=vec3(.035,0.,0.); vec3 P=nzp*3.1; float h0=zajos(P)+.5*texture(tZ3,nzp*1.3).b; vec3 g=vec3(zajos(P+e.xyy)+.5*texture(tZ3,(nzp+e.xyy*.32)*1.3).b,zajos(P+e.yxy)+.5*texture(tZ3,(nzp+e.yxy*.32)*1.3).b,zajos(P+e.yyx)+.5*texture(tZ3,(nzp+e.yyx*.32)*1.3).b)-h0; normal=normalize(normal-normalMatrix*g*1.7); }
if(mi==${A.TORES}){ vec3 P=nzp*5.; float e=.03; float h0=zajos(P); vec3 g=vec3(zajos(P+vec3(e,0,0)),zajos(P+vec3(0,e,0)),zajos(P+vec3(0,0,e)))-h0; vec4 q1=texture(tZ3,nzp*2.7),q2=texture(tZ3,nzp*6.1+.37); vec3 lp_=vec3(q1.b-q2.g,q2.b-q1.g,q1.a-.5); normal=normalize(normal-normalMatrix*g*1.5+normalMatrix*lp_*.16); erd=.30+.22*nz+.1*q2.a; alap*=.62+.75*nz2; }
`;
const FRAG_H = /* glsl */`
#ifdef HATAS
{
  vec3 Lp=vLp; float z1=zajos(nzp*1.6+1.3), z2=zajos(nzp*5.1+7.7); vec4 tz=texture(tZ3,nzp*1.15);
  /* olvadás: a részletek folyékony fémmé simulnak össze */
  if(uOlv.x>0.){ float m=smoothstep(.22,.72,uOlv.x); alap=mix(alap,uMC[0].rgb*(.80+.35*z1),m); femes=mix(femes,1.,m); erd=mix(erd,.09+.12*z1,m); arny=mix(arny,1.,m); vec3 up=normalize((viewMatrix*vec4(normalize(vec3((z1-.5)*.55+.10*sin(Lp.x*9.+uT*1.7),1.,(z2-.5)*.30+.10*sin(Lp.z*8.-uT*1.3))),0.)).xyz); normal=normalize(mix(normal,up,smoothstep(.55,.92,uOlv.x)*.92)); }
  /* repedések, belülről fénylő */
  if(uRep.x>0.){ vec4 q=texture(tZ3,Lp*uRep.y+uRep.z); float v=1.-smoothstep(0.,uRep.w,q.b+(z2-.5)*.05); float k=v*uRep.x; izz+=uRepC*k*(2.2+1.5*z2); }
  /* jég */
  if(uJeg.x>0.){ float fr=smoothstep(uJeg.y,uJeg.y-uJeg.z,Lp.y+(z1-.5)*uJeg.w+(z2-.5)*uJeg.w*.4)*uJeg.x; float rep=smoothstep(.10,.0,tz.b); vec3 jc=mix(vec3(.10,.30,.52),vec3(.62,.80,.93),smoothstep(.35,.85,z2*.6+z1*.5)); alap=mix(alap,jc+rep*.35,fr*.93); femes=mix(femes,.0,fr); erd=mix(erd,.06+.30*z2,fr); izz=mix(izz,vec3(.015,.07,.15)*(1.+rep*2.),fr); arny=mix(arny,sqrt(arny),fr); normal=normalize(normal+tb[0]*(z2-.5)*.5*fr+tb[1]*(z1-.5)*.4*fr); }
  /* kővé válás alulról */
  if(uKov.x>0.){ float h=Lp.y+(z1-.5)*uKov.z+(z2-.5)*uKov.z*.5; float fr=smoothstep(uKov.y+.03,uKov.y-.03,h)*uKov.x; float el=smoothstep(.10,.0,abs(h-uKov.y))*uKov.x*step(.001,uKov.w); vec3 kc=vec3(.35,.325,.30)*(.55+.9*z2)*(.8+.4*z1); float rp=smoothstep(.055,.0,tz.b); alap=mix(alap,kc*(1.-rp*.75),fr); femes=mix(femes,0.,fr); erd=mix(erd,.88,fr); izz=izz*(1.-fr)+vec3(.35,.16,.95)*el*uKov.w; normal=normalize(normal+(tb[0]*(z2-.5)+tb[1]*(tz.a-.5)*.4)*.9*fr); }
  /* elszenesedés */
  if(uKor.x>0.){ float k=clamp(uKor.x*1.25-(z1*.35),0.,1.); alap=mix(alap,vec3(.012,.011,.011)*(1.+2.*z2),k); femes=mix(femes,.15,k); erd=mix(erd,.78,k); float par=smoothstep(.09,.0,tz.b)*uKor.y; izz=mix(izz,vec3(0.),k)+vec3(1.9,.42,.06)*par*(.6+.8*z2); }
  /* hő: gömb alakú forrás körül vagy magasság szerint */
  if(uHo2.x>0.){ float d=uHo.w>0.?length(Lp-uHo.xyz)/uHo.w:(uHo.y-Lp.y)/max(uHo.x,.001); float k=uHo.w>0.?smoothstep(1.,.12,d+(z1-.5)*.35):smoothstep(0.,1.,d+(z1-.5)*.5); float t=clamp(k*uHo2.x,0.,1.35); if(uHo2.w>0.){ float kr=smoothstep(.40,.66,z1*.55+z2*.30+tz.a*.15); t*=1.-uHo2.w*(.62*kr+.16*z2); erd=mix(erd,.55,kr*uHo2.w); } izz+=izzas(t); alap=mix(alap,alap*vec3(.35,.12,.07),smoothstep(.1,.5,t)*.8); erd=mix(erd,.5,smoothstep(.2,.7,t)); }
  #ifdef SZILANK
    if(mi==${A.TORES}||uHo2.y>0.){ float h_=clamp(szH*uHo2.z*(mi==${A.TORES}?1.:.18)*(.62+.42*z2+.34*z1),0.,1.3); izz+=izzas(h_); alap*=1.-.75*smoothstep(.05,.45,h_); erd=mix(erd,.6,smoothstep(.05,.5,h_)); }
  #endif
  /* foszlás izzó éllel */
  if(uFos.x>0.){ float h=uFos.y*(Lp.y*uFos.z+uFos.w); float v=z1*.62+z2*.38; float k=uFos.x*1.7-.35+h-v; if(k>0.) discard; izz+=uFosC*smoothstep(-.16,-.0,k)*3.5; alap=mix(alap,alap*.1,smoothstep(-.3,-.1,k)); }
  if(uVil.w>0.) izz+=uVil.rgb*uVil.w*(.35+.65*pow(1.-saturate(dot(normal,normalize(vViewPosition))),1.5));
}
#endif
`;
const FENY = /* glsl */`
#include <lights_fragment_begin>
float r0_=material.roughness; material.roughness=max(r0_,.24); for(int i_=0;i_<3;i_++){ if(uPl[i_].w>0.){ vec3 L_=(viewMatrix*vec4(uPl[i_].xyz,1.)).xyz-geometryPosition; float d2=dot(L_,L_); IncidentLight dl; dl.direction=normalize(L_); dl.color=uPc[i_]*uPl[i_].w/(.18+d2); dl.visible=true; RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight); } } material.roughness=r0_;
`;
const ARNY = /* glsl */`
{ float nv=saturate(dot(geometryNormal,geometryViewDir)); float ao=saturate(arny); reflectedLight.indirectDiffuse*=ao; float so=saturate(pow(nv+ao,exp2(-12.*material.roughness-1.))-1.+ao); reflectedLight.indirectSpecular*=mix(so,1.,.06); reflectedLight.directSpecular*=mix(.35,1.,smoothstep(0.,.5,ao))*(uTuk<0.?.30:1.); }
`;
let sorsz = 0;
/* hatás-értékek alapállása */
export const hatU = () => ({ uHaj: { value: new THREE.Vector4(0, 0, 0, 0) }, uHaj2: { value: new THREE.Vector4(0, 0, 0, 0) }, uCsa: { value: new THREE.Vector4(0, 0, 0, 0) }, uOlv: { value: new THREE.Vector4(0, 0, 0, 0) }, uRez: { value: new THREE.Vector4(0, 0, 0, 0) }, uSzi: { value: new THREE.Vector4(0, 0, 0, 0) }, uNyu: { value: new THREE.Vector4(1, 1, 1, 0) }, uHo: { value: new THREE.Vector4(0, 0, 0, 0) }, uHo2: { value: new THREE.Vector4(0, 0, 0, 0) }, uJeg: { value: new THREE.Vector4(0, 0, 0, 0) }, uKov: { value: new THREE.Vector4(0, 0, 0, 0) }, uRep: { value: new THREE.Vector4(0, .8, 0, .1) }, uRepC: { value: new THREE.Vector3(1, .8, .4) }, uFos: { value: new THREE.Vector4(0, 0, 0, 0) }, uFosC: { value: new THREE.Vector3(1, .4, .1) }, uKor: { value: new THREE.Vector4(0, 0, 0, 0) }, uVil: { value: new THREE.Vector4(0, 0, 0, 0) }, uHaj3: { value: new THREE.Vector4(0, 0, 0, 0) }, uDt: { value: 0 } });
/* o: { cs: 'w'|'b', tex, maszk:[közép, felső], hatas: hatU(), szil: {tex,n}, k: helyi méretarány (a zajhoz), ket: kétoldalas } */
export function figAnyag(o) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .3, side: o.ket || o.szil ? THREE.DoubleSide : THREE.FrontSide }); const T = tab(o.cs || "b"), D = {}; if (o.tex) D.TERKEP = 1; if (o.hatas) D.HATAS = 1; if (o.szil) D.SZILANK = 1; if (o.ket) D.KETLAP = 1; if (o.attetszo) { D.ATTETSZO = 1; m.transparent = true; m.depthWrite = false; } m.defines = Object.assign(m.defines || {}, D);
  const U = { uMC: { value: o.mc || T.c }, uMR: { value: o.mr || T.r }, uMs: { value: new THREE.Vector2(...(o.maszk || [-1, -1])) }, uAt: { value: 1 }, uKi: { value: new THREE.Vector4(0, 0, 0, o.k || .32) } }; if (o.tex) U.tN = { value: o.tex }; if (o.hatas) Object.assign(U, o.hatas); if (o.szil) Object.assign(U, { tSz: { value: o.szil.tex }, uSzN: { value: o.szil.n } });
  m.userData.U = U; const kulcs = "fig" + Object.keys(D).join() + (o.kod ? o.kod.length : ""); m.customProgramCacheKey = () => kulcs;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, KOZ, U);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute vec4 aC; flat varying int vM; varying vec4 vC; varying vec2 vU0; varying vec3 vLp;
#ifdef HATAS
${DEFO_P}${DEFO_N}
#endif
#ifdef SZILANK
${SZIL_P} varying float vSzH;
#endif`)
      .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
vM=int(aC.y*255.+.5); vC=aC; vU0=uv; vLp=position;`)
      .replace("#include <defaultnormal_vertex>", `
#if defined(HATAS) && !defined(SZILANK)
  vec3 dP=defo(position); if(uNyu.w!=0.||uRez.x>0.||uOlv.x>0.||uHaj.x!=0.||uCsa.x!=0.||uSzi.w>0.) objectNormal=defoN(position,normalize(objectNormal),dP);
#endif
#ifdef SZILANK
  ivec2 ip=ivec2(0,int(aSz+.5)); vec4 s0=texelFetch(tSz,ip,0),s1=texelFetch(tSz,ip+ivec2(1,0),0),s2=texelFetch(tSz,ip+ivec2(2,0),0); objectNormal=qrot(s1,objectNormal); vSzH=s2.w;
#endif
#include <defaultnormal_vertex>`)
      .replace("#include <begin_vertex>", `
#if defined(SZILANK)
  vec3 transformed=qrot(s1,(position-s2.xyz)*s0.w)+s0.xyz;
#elif defined(HATAS)
  vec3 transformed=dP;
#else
  vec3 transformed=position;
#endif`).replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n#ifdef USE_SHADOWMAP\n worldPosition.y*=uTuk;\n#endif").replace("#include <common>", "#include <common>\nuniform float uTuk;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
#ifdef SZILANK
varying float vSzH;
#endif
${FRAG_P}`)
      .replace("vec4 diffuseColor = vec4( diffuse, opacity );", `#ifndef ATTETSZO
if(uAt<.999){ float q=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*floor(mod(uT*60.,64.)),vec2(.06711056,.00583715)))); if(q>=uAt) discard; }
#endif
vec4 diffuseColor=vec4(1.); ${FRAG_M}${o.kod || ""}`)
      .replace("#include <envmap_physical_pars_fragment>", THREE.ShaderChunk.envmap_physical_pars_fragment.replace(/envMapRotation \* (worldNormal|reflectVec)/g, "envMapRotation * ($1*vec3(1.,uTuk,1.))").replace("#ifdef USE_ENVMAP", "uniform float uTuk;\n#ifdef USE_ENVMAP"))
      .replace("#include <roughnessmap_fragment>", "").replace("#include <metalnessmap_fragment>", "")
      .replace("#include <normal_fragment_maps>", `${FRAG_N}${FRAG_H}
#ifdef DOUBLE_SIDED
  #ifndef KETLAP
  if(!gl_FrontFacing && mi!=${A.TORES} && mi!=${A.ARANY} && mi!=${A.PIROS}){ alap=uMC[${A.TORES}].rgb*.6; femes=.8; erd=.6; izz*=.2; }
#endif
#endif
#ifdef ATTETSZO
diffuseColor.a=uAt;
#endif
diffuseColor.rgb=alap; float roughnessFactor=clamp(erd,uTuk<0.?.26:.045,1.); float metalnessFactor=femes; totalEmissiveRadiance+=izz;`)
      .replace("#include <lights_fragment_begin>", FENY).replace("#include <aomap_fragment>", ARNY);
  };
  /* árnyék: ugyanazzal az alaktorzítással / szilánkokkal */
  if (o.hatas || o.szil) {
    const d = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); d.defines = Object.assign(d.defines || {}, D); d.customProgramCacheKey = () => "melyseg" + kulcs;
    d.onBeforeCompile = (s) => { Object.assign(s.uniforms, KOZ, U); s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vLp;
#ifdef HATAS
${DEFO_P}
#endif
#ifdef SZILANK
${SZIL_P}
#endif`).replace("#include <begin_vertex>", `vLp=position;
#if defined(SZILANK)
  ivec2 ip=ivec2(0,int(aSz+.5)); vec4 s0=texelFetch(tSz,ip,0),s1=texelFetch(tSz,ip+ivec2(1,0),0),s2=texelFetch(tSz,ip+ivec2(2,0),0); vec3 transformed=qrot(s1,(position-s2.xyz)*s0.w)+s0.xyz;
#elif defined(HATAS)
  vec3 transformed=defo(position);
#else
  vec3 transformed=position;
#endif`); s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vLp; uniform highp sampler3D tZ3; uniform vec4 uKi; uniform float uAt;
#ifdef HATAS
uniform vec4 uFos;
#endif`).replace("void main() {", `void main() { if(uAt<.5) discard;
#ifdef HATAS
  if(uFos.x>0.){ vec3 nzp=vLp*uKi.w; float v=texture(tZ3,nzp*1.6+1.3).r*.62+texture(tZ3,nzp*5.1+7.7).r*.38; if(uFos.x*1.7-.35+uFos.y*(vLp.y*uFos.z+uFos.w)-v>0.) discard; }
#endif`); };
    m.userData.arny = d;
  }
  m.name = "fig" + (++sorsz); return m;
}
