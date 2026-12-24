/* A spinakkerek kirajzolása: a számolt szövet pontjait egy kis adattábla viszi a kártyára, ott sima felület lesz belőle (köbös simítás),
   a redőket, varratokat, színmintákat és az átderengő fényt képpontonként számoljuk. Egyetlen rajzolással az egész mezőny. */
import * as THREE from "three";
import { clamp, lerp, sstep, R } from "../util.js";
import { D, deckY } from "./boatgeo.js";
import { Spin, pack, N, NU, NV, TW, TH } from "./cloth.js";
const f1 = (v) => { const s = String(v); return /[.e]/.test(s) ? s : s + "."; };
const SV = `precision highp sampler2D; uniform sampler2D uSp; attribute vec4 iD; attribute vec3 iR; attribute vec3 iC1,iC2,iC3; varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform float uT;
vec4 bsp(float t){ float a=1.-t,t2=t*t,t3=t2*t; return vec4(a*a*a,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)*.16666667; } vec4 bsd(float t){ float a=1.-t; return vec4(-a*a,3.*t*t-4.*t,1.+2.*t-3.*t*t,t*t)*.5; }
void spE(vec2 q,out vec4 P,out vec3 Du,out vec3 Dv){ vec2 g=clamp(q,0.,1.)*vec2(${NU - 1}.,${NV - 1}.),c=min(floor(g),vec2(${NU - 2}.,${NV - 2}.)),f=g-c; vec4 bu=bsp(f.x),bv=bsp(f.y),du=bsd(f.x),dv=bsd(f.y); ivec2 o=ivec2(int(c.x),int(iR.x+.5)*${TH}+int(c.y)); P=vec4(0.); Du=vec3(0.); Dv=vec3(0.);
 for(int j=0;j<4;j++){ vec4 a=texelFetch(uSp,o+ivec2(0,j),0),b=texelFetch(uSp,o+ivec2(1,j),0),d=texelFetch(uSp,o+ivec2(2,j),0),e=texelFetch(uSp,o+ivec2(3,j),0); vec4 s=a*bu.x+b*bu.y+d*bu.z+e*bu.w; vec3 w=a.xyz*du.x+b.xyz*du.y+d.xyz*du.z+e.xyz*du.w; P+=s*bv[j]; Du+=w*bv[j]; Dv+=s.xyz*dv[j]; } }`;
/* él-remegés: a szabad (kilépő) él finoman pereg a szélben */
const SP = `vec4 P4; vec3 Du,Dv; spE(uv,P4,Du,Dv); vec3 nO=normalize(cross(Du,Dv)+vec3(0.,1e-5,0.)); { float e=smoothstep(.80,1.,iR.y>0.?1.-uv.x:uv.x)*sin(3.1416*min(1.,uv.y*1.03)); P4.xyz+=nO*e*.045*(sin(uT*21.-uv.y*31.+iR.z)*.6+sin(uT*33.+uv.y*47.)*.4); }`;
const SF = `varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform sampler2D uAtl,uLogo; uniform float uTr,uNightK,uT;
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
float st(float a,float x){float f=fwidth(x)+1e-5;return smoothstep(a-f*.6,a+f*.6,x);}
float bn(float x,float a,float b){return st(a,x)*(1.-st(b,x));}
/* varratok és színminta: a fejtől sugárirányú, középen függőleges, alul a két saroktól sugárirányú panelek */
float gS; float gB; void spin(vec2 q,out vec3 cc,out float shd){
  float s=q.x*2.-1.,as=abs(s),y=q.y; float hy=y+.045*(1.-s*s); /* a vízszintes varratok ívesek */ float up=st(.60,hy),lo=1.-st(.30,hy),mi=(1.-up)*(1.-lo);
  float pu=q.x*8.,fu=fract(pu); vec2 c=vec2((1.-as)*3.05,y*8.6); float an=atan(c.y,max(c.x,1e-3))/1.5708*6.5,fa=fract(an); float rr=length(c);
  float sm=0.; float fwu=fwidth(pu)+1e-5; sm+=(1.-smoothstep(.012,.012+fwu,min(fu,1.-fu)))*(1.-lo)*step(.5,pu)*step(pu,7.5); float fwa=fwidth(an)+1e-5; sm+=(1.-smoothstep(.014,.014+fwa,min(fa,1.-fa)))*lo*step(.35,rr); sm+=ln(s,0.,.004)*lo; sm+=ln(hy,.60,.0014)+ln(hy,.30,.0014)+ln(hy,.45,.0010)*.7+ln(hy,.78,.0010)*.6; sm=min(sm,1.); gS=sm;
  /* a varratok közt a vászon párnásan domborodik */ gB=((1.-lo)*(fu-.5)+lo*(fa-.5)*(s<0.?-1.:1.)*.8)*smoothstep(1.2,.25,fwu)*(1.-smoothstep(.93,1.,y)*.7);
  float edge=max(1.-smoothstep(.010,.010+fwidth(q.x)*1.2,min(q.x,1.-q.x)),1.-smoothstep(.006,.006+fwidth(q.y)*1.2,y)); float pt=max(1.-st(.62,rr),1.-st(.62,(1.-y)*8.6)); /* sarokerősítés */
  float al=step(.5,fract(floor(pu)*.5)); float k=floor(vPat+.5); vec3 a=vC1,b=vC2,d=vC3; cc=a;
  if(k==1.){ cc=mix(mix(a,b,al*up),d,lo); } else if(k==2.){ cc=mix(a,b,al); cc=mix(cc,d,bn(hy,.45,.60)); } else if(k==3.){ cc=mix(a,b,bn(hy,.45,.60)); cc=mix(cc,d,bn(hy,.30,.45)); cc=mix(cc,b,up*st(.78,hy)); }
  else if(k==4.){ float ch=y-as*.20; cc=mix(a,b,bn(ch,.42,.56)); cc=mix(cc,d,bn(ch,.28,.36)); cc=mix(cc,d,bn(ch,.62,.66)); } else if(k==5.){ cc=mix(a,b,st(0.,s)); cc=mix(cc,d,(1.-st(.05,as))); } else if(k==6.){ cc=mix(a,b,1.-st(.28,as)); cc=mix(cc,d,bn(as,.28,.36)); } else if(k==7.){ cc=mix(a,b,al*(1.-lo)); cc=mix(cc,d,lo*step(.5,fract(floor(an)*.5))); }
  shd=1.-sm*.125-pt*.05-edge*.10; cc=mix(cc,cc*.93,pt); cc=mix(cc,mix(d,cc,.35),edge*step(.5,k)*.8); }
vec4 dcs(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`;
/* redők: ha a vászon oldalirányban össze van fogva, a többlet hosszanti ráncokba rendeződik */
const SN = `#include <normal_fragment_maps>
 { float sq=clamp(vSq.x,.06,1.); float fo=clamp(sqrt(max(0.,1./(sq*sq)-1.))*.62,0.,1.35)*smoothstep(1.02,.90,sq); float ph=6.2832*(vQ.x*9.+.42*sin(vQ.y*8.+vPat*2.+uT*.6)+.20*sin(vQ.y*19.-uT*1.1)); vec3 tu=normalize(vTu)*(gl_FrontFacing?1.:1.); float w1=smoothstep(3.6,1.4,fwidth(ph)); normal=normalize(normal+tu*(fo*(cos(ph)+.35*cos(ph*2.3+1.))*w1+gB*.34)); }`;
const TR = `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0036*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.4); float ly=mix(.35,1.,clamp(vSq.x,0.,1.)); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(1.02*tl+.14)*uTr*sT*ly*.3183*(1.-gS*.35); }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.90,.74)*uNightK*mix(.075,.022,vQ.y);`;
const inj = (sh, U, vb, nb, frag) => { Object.assign(sh.uniforms, U); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + SV); if (nb) sh.vertexShader = sh.vertexShader.replace("#include <beginnormal_vertex>", nb); sh.vertexShader = sh.vertexShader.replace("#include <begin_vertex>", vb); if (nb) sh.vertexShader = sh.vertexShader.replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\n { mat3 im=mat3(instanceMatrix); vTu=normalMatrix*(im*Du); }"); if (frag) { sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + SF); for (const [a, b] of frag) { if (!sh.fragmentShader.includes(a)) console.warn("hiányzó árnyaló-részlet", a); sh.fragmentShader = sh.fragmentShader.replace(a, b); } } };
export class Spins {
  /* n: hány (legközelebbi) hajón fut valódi szövetszámítás */
  constructor(E, boats, U, n, logo) {
    this.E = E; this.b = boats; this.n = n; const B = this.N = boats.length, Q = E.Q, L = Q.lite; this.g = new THREE.Group(); this.T = new Float32Array(TW * TH * B * 4); const t = this.tex = new THREE.DataTexture(this.T, TW, TH * B, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
    this.U = { ...U, uSp: { value: t }, uLogo: { value: logoTex(logo) } }; const g = new THREE.PlaneGeometry(1, 1, L ? 26 : 44, L ? 34 : 56); const at = [["iD", 4], ["iR", 3], ["iC1", 3], ["iC2", 3], ["iC3", 3]]; at.forEach(([k, s]) => g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(B * s), s).setUsage(THREE.DynamicDrawUsage)));
    const m = new THREE.MeshStandardMaterial({ roughness: .46, metalness: 0, side: THREE.DoubleSide, envMapIntensity: .9 }); if (Q.msaa > 1) { m.alphaToCoverage = true; m.defines = { ...m.defines, SIMA: 1 }; }
    const VB = "vec3 transformed=P4.xyz; vQ=uv; vDD=iD; vC1=iC1; vC2=iC2; vC3=iC3; vSq=vec2(clamp(P4.w,0.,1.2),0.); vPat=floor(iR.z*.01);"; m.onBeforeCompile = (sh) => inj(sh, this.U, VB, SP + " vec3 objectNormal=nO;", [["#include <color_fragment>", `#include <color_fragment>
 FADEOUT(vDD.w) vec3 cc; float shd; spin(vQ,cc,shd); if(vPat<.5){ vec2 t=(vQ-vec2(.225,.425))/vec2(.55,.142); t.x+=(t.y-.5)*0.; if(t.x>0.&&t.y>0.&&t.x<1.&&t.y<1.){ if(!gl_FrontFacing) t.x=1.-t.x; vec4 lg=texture2D(uLogo,t); cc=mix(cc,lg.rgb,lg.a*.98); shd=mix(shd,1.,lg.a*.5); } } else { vec4 bd=dcs(vQ,vec4(.36,.395,.64,.585),vec2(0.,.5),vec2(.5,.5)); vec3 bc=dot(vC1,vec3(.3,.6,.1))>.35?vec3(.03,.05,.12):vec3(.95); cc=mix(cc,bc,bd.a*.9); } diffuseColor.rgb=cc*shd;`], ["#include <normal_fragment_maps>", SN], ["#include <lights_fragment_end>", TR]]); m.customProgramCacheKey = () => "spinakker";
    const d = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); d.onBeforeCompile = (sh) => inj(sh, this.U, SP + VB + "vTu=vec3(0.);", null, null); d.customProgramCacheKey = () => "spinakker-d";
    const M = this.m = new THREE.InstancedMesh(g, m, B); M.customDepthMaterial = d; M.frustumCulled = false; M.castShadow = M.receiveShadow = !!Q.shadow; M.renderOrder = -20; M.count = 0; this.g.add(M);
    /* rudak: szénszálas cső, két végén szerelvény */ const pg = poleGeo(L); this.pm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34, metalness: .25 }); this.p = new THREE.InstancedMesh(pg, this.pm, B); this.p.frustumCulled = false; this.p.castShadow = !!Q.shadow; this.p.renderOrder = -19; this.g.add(this.p); this.V = [0, 0, 0].map(() => new THREE.Vector3()); this.q = new THREE.Quaternion(); this.X = new THREE.Matrix4(); this.one = new THREE.Vector3(1, 1, 1); this.up = new THREE.Vector3(0, 1, 0);
    boats.forEach((b, i) => { b.spi = new Spin(i * 1.71 + .4); b.spi.row = i; b.spi.pat = b.me ? 0 : 1 + (i * 3 + 1) % 7; }); this.fc = 0;
  }
  update(ord, dt, t) {
    const B = this.b, G = this.m.geometry.attributes; let k = 0, sims = 0, any = false; this.fc++;
    ord.forEach((i, r) => {
      const b = B[i], s = b.spi, v = b.vis; s.phase(b, dt); if (s.vis || this.fc < 3) s.rig(b, dt, t); if (!s.vis) { if (s.shown) { s.shown = false; s.fr = true; } return; } s.shown = true;
      const near = sims < this.n && !b.far; if (near) { sims++; s.sim(b, dt, t, v.roll || 0); s.an = false; pack(s.X, this.T, s.row * TW * TH * 4, s.g); any = true; } else { /* távolabb: képlet szerinti alak, néhány képkockánként */ s.fr = true; if (!s.an || (this.fc + i) % 3 === 0) { s.shape(t, s.X); pack(s.X, this.T, s.row * TW * TH * 4, s.g); any = true; } s.an = true; }
      this.m.setMatrixAt(k, v.m); const c = b.col.sp; G.iD.setXYZW(k, v.cell[0], v.cell[1], v.cell[2], v.fade || 0); G.iR.setXYZ(k, s.row, s.pg, s.pat * 100 + (i % 7)); G.iC1.setXYZ(k, c[0][0], c[0][1], c[0][2]); G.iC2.setXYZ(k, c[1][0], c[1][1], c[1][2]); G.iC3.setXYZ(k, c[2][0], c[2][1], c[2][2]); k++;
    });
    this.m.count = k; this.sims = sims; if (k) { this.m.instanceMatrix.needsUpdate = true; for (const a in G) if (G[a].isInstancedBufferAttribute) G[a].needsUpdate = true; } if (any) this.tex.needsUpdate = true;
    /* rudak */ let n = 0; const [a, d, u] = this.V; for (const i of ord) { const b = B[i], s = b.spi; if (b.cd > 170 || (b.vis.fade || 0) > .4) continue; a.fromArray(s.e1); d.fromArray(s.e2).sub(a); const l = d.length() || 1; d.divideScalar(l); this.q.setFromUnitVectors(this.up, d); this.X.compose(a, this.q, this.one.set(1, l / D.poleL, 1)); this.X.premultiply(b.vis.m); this.p.setMatrixAt(n++, this.X); } this.p.count = n; this.p.instanceMatrix.needsUpdate = true;
  }
  free() { this.tex.dispose(); this.U.uLogo.value.dispose(); }
}
/* az eredeti Zephyr-embléma nagy felbontásban, a saját fehér spinakkerre */
function logoTex(im) { const c = document.createElement("canvas"); c.width = 1024; c.height = 352; if (im) { const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, 1024, 352); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function poleGeo(lo) { const L = D.poleL, P = [[0, 0], [.018, 0], [.022, .03], [.022, .11], [.036, .12], [.037, .5], [.037, L - .5], [.036, L - .12], [.022, L - .11], [.022, L - .03], [.018, L], [0, L]].map((p) => new THREE.Vector2(p[0], p[1])); const g = new THREE.LatheGeometry(P, lo ? 6 : 12), n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const y = g.attributes.position.getY(i), e = y < .115 || y > L - .115, r = Math.abs(y - .3) < .19 || Math.abs(y - L + .3) < .19; const q = e ? [.55, .57, .6] : r ? [.62, .02, .03] : [.018, .02, .024]; c.set(q, i * 3); } g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g; }
