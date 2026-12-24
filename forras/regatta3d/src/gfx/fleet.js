/* A mezőny kirajzolása: hajótestek, grószok, fockok egy-egy példányosított hálóval; a vitorlák alakját a kártya számolja. */
import * as THREE from "three";
import { TAU, R, clamp, lerp, sstep, damp, dampAng, toward, angd } from "../util.js";
import { hullGeo, D } from "./boatgeo.js";
import { Geo } from "./geo.js";
import { Ropes } from "./ropes.js";
import { Spins } from "./spin.js";
import { Crew } from "./crew.js";
const f1 = (v) => { const s = String(v); return /[.e]/.test(s) ? s : s + "."; };
export const ROTY = `vec3 rY(vec3 p,vec3 o,float a){p-=o;float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+o;} vec3 rN(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}`;
const HV = `attribute vec3 aC; attribute vec4 aM; attribute vec3 aU; attribute vec4 iA; attribute vec4 iD; attribute vec3 iC1,iC2,iC3; varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform float uT; ${ROTY}
vec3 hP(vec3 p,out float a){ a=0.; float k=aM.w; if(k>.5&&k<1.5){a=-iA.x; return rY(p,vec3(0.,0.,${f1(D.gooZ)}),a);} if(k>1.5&&k<2.5){a=iA.y; return rY(p,vec3(0.,0.,${f1(D.stern + .1)}),a);} if(k>4.5&&k<5.5){a=-iA.z; return rY(p,vec3(0.,0.,${f1(D.mastZ - .1)}),a);} if(k>6.5&&k<7.5){a=-iA.z; float u=aU.x; p.x+=(sin(u*7.-uT*9.+iA.w)*.07+sin(u*12.-uT*15.)*.03)*u; p.y-=u*u*.10; return rY(p,vec3(0.,0.,3.72),a);} return p; }`;
const inj = (sh, u, vpars, nrm, beg, fpars, frag) => {
  Object.assign(sh.uniforms, u); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + vpars); if (nrm) sh.vertexShader = sh.vertexShader.replace("#include <beginnormal_vertex>", nrm); sh.vertexShader = sh.vertexShader.replace("#include <begin_vertex>", beg);
  if (fpars) sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + fpars); if (frag) for (const [a, b] of frag) { if (!sh.fragmentShader.includes(a)) console.warn("hiányzó árnyaló-részlet", a); sh.fragmentShader = sh.fragmentShader.replace(a, b); }
};
/* vitorlák alakja: q = (u: elöl→hátul, v: alul→felül) */
const SAILV = `attribute vec4 iS,iJ,iD; attribute vec3 iC1,iC2; varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; uniform float uT; varying float vFl;
vec3 dA(float a){return vec3(-sin(a),0.,cos(a));} vec3 nA(float a){return vec3(-cos(a),0.,-sin(a));}
float flut(float u,float v,float s,float w){ float t=uT*(5.5+w*.42); return sin(u*6.2-t+v*4.+s)*.62+sin(u*11.5-t*1.63+v*8.3+s*1.7)*.30+sin(u*19.-t*2.3-v*13.+s*2.9)*.13; }`;
const MAINF = `vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,fl=iS.z,w=iS.w; float y=mix(${f1(D.P0)},${f1(D.P1)},v); float c=${f1(D.E)}*((1.-pow(v,1.05))*.905+.095)+.44*sin(3.1416*pow(v,.9))*(1.-.1*v); float dn=smoothstep(.9,1.35,abs(iS.x));
  float a=iS.x+cs*(.10+.20*dn+.05*clamp(w*.08,0.,1.))*pow(v,1.35)*2.1; vec3 o=vec3(0.,y,${f1(D.gooZ - .0)}-.05*sin(3.1416*v)); float ft=mix(.22,1.,smoothstep(0.,.09,v)); float d=(.088+.052*sin(3.1416*v)+.02*dn)*clamp(w*.16,.25,1.)*(1.-.55*fl)*c*ft; float f=4.*u*(1.-u)*(1.+.46*(1.-2.*u));
  float bt=.012*w*.12*sin(uT*7.+v*11.)*pow(u,3.); float A=fl*pow(u,1.25)*(.34-.10*v)*ft+.006*u; vec3 p=o+dA(a)*(u*c*(1.-.05*fl))+nA(a)*(cs*d*f+A*flut(u,v,iJ.w,w)+bt*cs); p.y+=u*.05*(1.-v); return p; }`;
const JIBF = `vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,h=iJ.y,dr=1.-h,pile=smoothstep(-.02,.14,dr-v)*step(.004,dr),fl=max(iJ.z,min(1.,dr*3.)),w=iS.w; vec3 T=vec3(${D.jibTack.map(f1)}),H=vec3(${D.jibHead.map(f1)}); float vv=max(0.,v-dr); vec3 o=mix(T,H,vv); float c=${f1(D.J)}*(1.-v)*(1.-.035*sin(3.1416*v))+.05; float a=iJ.x*(1.-.7*min(1.,dr*2.))+cs*.30*pow(v,1.25)*(1.+fl*.4); vec3 n=nA(a); float d=(.105+.03*sin(3.1416*v))*clamp(w*.16,.25,1.)*(1.-.6*fl)*c; float f=4.*u*(1.-u)*(1.+.42*(1.-2.*u));
  float A=(fl*.42)*pow(u,1.1)*(1.-.35*v)+.006*u; o+=n*cs*.09*sin(3.1416*v)*(1.-min(1.,dr*2.)); vec3 p=o+dA(a)*(u*c)+n*(cs*d*f+A*flut(u,v,iJ.w+3.,w)); p.y+=u*.16*(1.-v); if(pile>0.){ float ph=v*31.+u*1.6,r=.085+.045*sin(u*9.+v*5.)+.05*(1.-u); vec3 b=vec3(-cs*.10+cos(ph)*r*1.35+.05*sin(u*13.+v*7.),1.035-u*.085+(sin(ph)*.5+.5)*r*1.5,-3.92+u*(2.30+.12*sin(v*17.))); p=mix(p,b,pile); } return p; }`;
const SAILB = `vec3 transformed=pP;`, SAILN = `vec2 q0=uv; vec3 pP=sP(q0); float e=.012; vec3 du=sP(q0+vec2(e,0.))-sP(q0-vec2(e,0.)),dv=sP(q0+vec2(0.,e))-sP(q0-vec2(0.,e)); vec3 objectNormal=normalize(cross(du,dv)); vQ=q0; vC1=iC1; vC2=iC2; vDD=iD; vFl=iS.z;`;
/* a vitorlavászon festése: panelvarratok, lécek, erősítések, rajtszám, embléma */
const FADE = `
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}`;
const CLOTH = FADE + `varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; varying float vFl; uniform sampler2D uAtl; uniform float uTr,uNightK,uT; 
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
vec4 dc(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`;
const MAINC = `FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y-q.x*.035,y,.0011)*.17; } for(int k=0;k<4;k++){ float y=.17+float(k)*.205; float len=.42+.10*float(k); float yy=q.y+q.x*.03; float in1=smoothstep(1.-len-.01,1.-len,q.x); shd-=ln(yy,y,.0042)*in1*.10; shd-=(ln(yy,y+.0055,.0008)+ln(yy,y-.0055,.0008))*in1*.20; } for(int k=0;k<3;k++){ float y=.34+float(k)*.22; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0011)*step(.04,q.x)*step(q.x,.93)*.55); }
 vec2 cr=q*vec2(1.,2.6); float pc=min(min(length(cr),length(cr-vec2(1.,0.))),length((q-vec2(.4,1.))*vec2(.6,3.2))); float rg=1.-smoothstep(.17,.172,pc); shd-=rg*.05+ln(pc,.172,.0016)*.16+ln(pc,.115,.0012)*rg*.12; shd-=(ln(q.x,.012,.004)+ln(q.x,.986,.003))*.14; cc=mix(cc,vC2,smoothstep(.862,.8635,q.y));
 vec4 nd=dc(q,vec4(.14,.545,.80,.645),vec2(0.,.28),vec2(.5,.22)); cc=mix(cc,nd.rgb,nd.a*.96); vec4 bd=dc(q,vec4(.20,.240,.70,.392),vec2(0.,.5),vec2(.5,.5)); cc=mix(cc,bd.rgb,bd.a*.97); vec4 hd=dc(q,vec4(.10,.100,.84,.152),vec2(0.,.0),vec2(1.,.20)); cc=mix(cc,mix(hd.rgb,vC2,1.),hd.a*.95); diffuseColor.rgb=cc*shd;`;
const JIBC = `FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y+q.x*.05,y,.0013)*.15; } for(int k=0;k<2;k++){ float y=.33+float(k)*.27; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0012)*step(.06,q.x)*step(q.x,.9)*.5); } vec2 cr=q*vec2(1.,2.6); float pc=min(length(cr),length(cr-vec2(1.,0.))); float rg=1.-smoothstep(.2,.202,pc); shd-=rg*.05+ln(pc,.202,.0016)*.15; shd-=(ln(q.x,.012,.005)+ln(q.x,.985,.004))*.12; /* áramlásjelző szálak: simán hátrafelé, élesedéskor felkapja őket a szél */ for(int k=0;k<3;k++){ float fk=float(k),x=(q.x-.15)/.14; if(x>0.&&x<1.){ float up=vFl*(1.5+.7*sin(uT*8.5+fk*2.1))+.10*sin(uT*7.+fk*1.9+x*4.)*x; float yy=.27+fk*.19+x*.034*up-x*.004; cc=mix(cc,gl_FrontFacing?vec3(.72,.03,.03):vec3(.02,.42,.10),ln(q.y,yy,.0013)); } } diffuseColor.rgb=cc*shd;`;
const TRANS = `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0024*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.45); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(.75*tl+.10)*uTr*sT*.3183; }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.86,.66)*uNightK*mix(.085,.018,vQ.y);`;
export function sailMat(kind, U, a2c) {
  const F = kind === "main" ? MAINF : JIBF, C = kind === "main" ? MAINC : JIBC, m = new THREE.MeshStandardMaterial({ roughness: .72, metalness: 0, side: THREE.DoubleSide, envMapIntensity: .8 }); if (a2c) { m.alphaToCoverage = true; m.defines = { ...m.defines, SIMA: 1 }; }
  m.onBeforeCompile = (sh) => inj(sh, U, SAILV + F, kind === "main" ? SAILN : SAILN.replace("vFl=iS.z", "vFl=iJ.z"), SAILB, CLOTH, [["#include <color_fragment>", "#include <color_fragment>\n" + C], ["#include <lights_fragment_end>", TRANS]]); m.customProgramCacheKey = () => "sail-" + kind;
  const d = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); d.onBeforeCompile = (sh) => inj(sh, U, SAILV + F, null, "vQ=uv;vC1=iC1;vC2=iC2;vDD=iD;vFl=iS.z; vec3 transformed=sP(uv);"); d.customProgramCacheKey = () => "sail-d-" + kind; return [m, d];
}
export function hullMat(U, a2c) {
  const m = new THREE.MeshStandardMaterial({ roughness: .4, metalness: 0, envMapIntensity: 1 }); if (a2c) { m.alphaToCoverage = true; m.defines = { ...m.defines, SIMA: 1 }; } m.onBeforeCompile = (sh) => inj(sh, U, HV, "float hA; vec3 hp=hP(position,hA); vec3 objectNormal=rN(normal,hA); vL=position; vM=aM; vU=aU; vC=aM.z>.5&&aM.z<1.5||aM.z>5.5&&aM.z<6.5?iC1:aC; vC2=iC2; vC3=iC3; vD=iD;", "vec3 transformed=hp;",
    `varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform sampler2D uAtl; uniform float uNightK; ${FADE} float bnd(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}`,
    [["#include <color_fragment>", `#include <color_fragment>
      FADEOUT(vD.w) vec3 cc=vC; float z=floor(vM.z+.5); float em=0.; if(z==1.&&vL.y<.34){ cc=mix(cc,vC2,bnd(vL.y,.105,.172)); cc=mix(cc,vC3,bnd(vL.y,.192,.216)); cc=mix(vec3(.03,.045,.08),cc,smoothstep(.018,.030,vL.y)); }
      if(z==5.){ float dd=length(vViewPosition); float gr=sin(vL.x*260.)*sin(vL.z*260.); cc=vec3(.50,.52,.545)*(1.+gr*.10*(1.-smoothstep(3.,14.,dd))); }
      if(z==6.){ vec4 t=texture2D(uAtl,vD.xy+vec2(vU.x,(1.-vU.y)*.20)*vD.z); cc=mix(cc,t.rgb,t.a); if(vL.y<.34) cc=mix(cc,vC,0.); }
      if(z==7.){ cc=vec3(.01,.02,.03); em=.55*step(.5,fract(vL.y*31.+.1))*step(.25,fract(vL.x*24.)); }
      diffuseColor.rgb=cc;`], ["#include <roughnessmap_fragment>", "float roughnessFactor=vM.x;"], ["#include <metalnessmap_fragment>", "float metalnessFactor=vM.y;"], ["#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(.25,.9,1.)*em*(.25+uNightK);"]]); m.customProgramCacheKey = () => "hajotest";
  const d = new THREE.MeshDepthMaterial(); d.onBeforeCompile = (sh) => inj(sh, U, HV, null, "float hA; vec3 transformed=hP(position,hA); vL=position;vM=aM;vU=aU;vC=aC;vC2=iC2;vC3=iC3;vD=iD;"); d.customProgramCacheKey = () => "hajotest-d"; return [m, d];
}
/* feliratok és emblémák képtára: 4×4 mező, mezőnként hajónév, rajtszám, jelvény */
export function makeAtlas(list, me, big) {
  const S = big ? 2048 : 1024, C = S / 4, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d"); const F = "Manrope, 'Arial Black', Arial, sans-serif";
  const fit = (t, w, px, st) => { do { g.font = `${st} ${px}px ${F}`; px -= 1; } while (g.measureText(t).width > w && px > 8); };
  list.forEach((b, i) => {
    const x = (i % 4) * C, y = (i >> 2) * C, k = C / 512; const lum = (h) => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11; }; const dark = lum(b.hull) > 140 ? b.s1 && lum(b.s1) < 150 ? b.s1 : "#12295c" : "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle";
    if (b.logo) { const im = b.logo, h = 92 * k, w = h * im.width / im.height; g.drawImage(im, x + C / 2 - Math.min(w, 490 * k) / 2, y + 5 * k, Math.min(w, 490 * k), Math.min(h, 490 * k * im.height / im.width)); } else { g.fillStyle = dark; fit(b.n, 480 * k, 78 * k, "italic 900"); g.fillText(b.n, x + C / 2, y + 53 * k); }
    g.fillStyle = b.numc || (lum(b.main) > 140 ? "#14233f" : "#ffffff"); fit(b.num, 244 * k, 104 * k, "900"); g.fillText(b.num, x + C / 4, y + 202 * k);
    /* jelvény: a játékosnál arckép, a többieknél a hajó jele */
    const bx = x + 128 * k, by = y + 384 * k, r = 116 * k; if (b.face) { g.save(); g.beginPath(); g.arc(bx, by, r, 0, 7); g.clip(); g.drawImage(b.face, bx - r, by - r, r * 2, r * 2); g.restore(); g.lineWidth = 11 * k; g.strokeStyle = "#ffffff"; g.beginPath(); g.arc(bx, by, r - 5 * k, 0, 7); g.stroke(); } else if (!b.me) badge(g, bx, by, r * .92, b, i);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.flipY = false; return t;
}
function badge(g, x, y, r, b, i) { /* egyszerű, minden hajónál más jel */
  g.save(); g.translate(x, y); g.fillStyle = b.mb; g.strokeStyle = b.mb; g.lineWidth = r * .13; g.lineCap = "round"; g.lineJoin = "round"; const P = (a) => { g.beginPath(); a.forEach((p, k) => k ? g.lineTo(p[0] * r, p[1] * r) : g.moveTo(p[0] * r, p[1] * r)); };
  switch (i % 8) { case 0: P([[0, -1], [.24, -.3], [.95, -.3], [.38, .14], [.59, .85], [0, .42], [-.59, .85], [-.38, .14], [-.95, -.3], [-.24, -.3]]); g.closePath(); g.fill(); break; case 1: g.beginPath(); g.moveTo(-r, -r * .1); g.quadraticCurveTo(-r * .4, -r * .8, 0, 0); g.quadraticCurveTo(r * .4, -r * .8, r, -r * .1); g.quadraticCurveTo(r * .4, -r * .3, 0, r * .45); g.quadraticCurveTo(-r * .4, -r * .3, -r, -r * .1); g.fill(); break; case 2: for (let k = 0; k < 3; k++) { g.beginPath(); for (let q = 0; q <= 20; q++) { const X = (-1 + q / 10) * r, Y = (k * .5 - .5) * r + Math.sin(q / 20 * TAU * 1.5) * r * .16; q ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); } break; case 3: P([[0, -1], [.8, 0], [0, 1], [-.8, 0]]); g.closePath(); g.fill(); break; case 4: P([[.15, -1], [-.55, .12], [-.05, .12], [-.2, 1], [.6, -.25], [.08, -.25]]); g.closePath(); g.fill(); break; case 5: g.beginPath(); g.arc(0, 0, r * .8, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, r * .36, 0, 7); g.fill(); break; case 6: P([[-.1, -1], [-.1, .7], [-.9, .7]]); g.closePath(); g.fill(); P([[.08, -.8], [.85, .7], [.08, .7]]); g.closePath(); g.fill(); break; default: g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; g.moveTo(Math.cos(a) * r * .5, Math.sin(a) * r * .5); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); g.beginPath(); g.arc(0, 0, r * .42, 0, 7); g.fill(); }
  g.restore(); }
const lin = (h) => Geo.col(h);
export class Fleet {
  constructor(E, boats, o) {
    this.E = E; this.b = boats; const N = this.N = boats.length, Q = E.Q; this.g = new THREE.Group(); this.U = { uT: { value: 0 }, uAtl: { value: null }, uTr: { value: .85 }, uNightK: { value: 0 } }; this.setAtlas(o && o.atlas); this.nNear = Q.near;
    const hi = hullGeo(false), lo = hullGeo(true); this.triHi = hi.userData.tris; this.triLo = lo.userData.tris; const [hm, hd] = hullMat(this.U, Q.msaa > 1); const mk = (geo, mat, dep, n, at) => { const g = geo; at.forEach(([k, s]) => g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n * s), s).setUsage(THREE.DynamicDrawUsage))); const m = new THREE.InstancedMesh(g, mat, n); m.customDepthMaterial = dep; m.frustumCulled = false; m.castShadow = m.receiveShadow = !!Q.shadow; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.g.add(m); return m; };
    const HA = [["iA", 4], ["iD", 4], ["iC1", 3], ["iC2", 3], ["iC3", 3]], SA = [["iS", 4], ["iJ", 4], ["iD", 4], ["iC1", 3], ["iC2", 3]]; this.hi = mk(hi, hm, hd, N, HA); this.lo = mk(lo, hm, hd, N, HA); this.lo.castShadow = false;
    const sg = (a, b) => { const p = new THREE.PlaneGeometry(1, 1, a, b); p.translate(.5, .5, 0); return p; }, L = Q.lite; const [mm, md] = sailMat("main", this.U, Q.msaa > 1), [jm, jd] = sailMat("jib", this.U, Q.msaa > 1); this.main = mk(sg(L ? 12 : 20, L ? 18 : 30), mm, md, N, SA); this.jib = mk(sg(L ? 9 : 14, L ? 14 : 24), jm, jd, N, SA);
    { const l = new Geo(), y = .79, w = .80; l.quad([-w, y, 3.96], [w, y, 3.96], [w, y + .02, .5], [-w, y + .02, .5]); l.quad([-.42, .04, 3.948], [.42, .04, 3.948], [.74, .22, 3.948], [-.74, .22, 3.948]); l.quad([-.74, .22, 3.948], [.74, .22, 3.948], [w, y, 3.948], [-w, y, 3.948]); this.lid = new THREE.InstancedMesh(l.build(), new THREE.MeshBasicMaterial({ colorWrite: false }), N); this.lid.frustumCulled = false; this.lid.renderOrder = -15; this.g.add(this.lid); E.hideRefl.push(this.lid); }
    this.rp = new Ropes(E, boats, L ? 2 : 6); this.g.add(this.rp.m); this.spn = null; for (const m of [this.hi, this.lo, this.main, this.jib]) m.renderOrder = -20; this.M = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(0, 0, 0, "YXZ"); this.v = new THREE.Vector3(); this.s1 = new THREE.Vector3(1, 1, 1); this.wv = {};
    boats.forEach((b, i) => { const c = b.look; b.col = { h: lin(c.hull), s1: lin(c.s1), s2: lin(c.s2), main: lin(c.main), mb: lin(c.mb), jib: lin(c.jib), sp: c.spin.map(lin) }; b.vis = Object.assign({ cs: b.side, fl: 0, jf: 0, ja: .2, jh: 1, y: 0, pitch: 0, roll: 0, seed: i * 2.37, k: 0, m: new THREE.Matrix4(), cell: [(i % 4) / 4, (i >> 2) / 4, .25, 0] }, {}); }); this.spn = new Spins(E, boats, this.U, Q.sims, o && o.logo); this.g.add(this.spn.g); this.crw = new Crew(E, boats, this.U); E.hideRefl.push(this.crw.g); this.g.add(this.crw.g);
  }
  setAtlas(t) { if (t) { if (this.U.uAtl.value) this.U.uAtl.value.dispose(); this.U.uAtl.value = t; } }
  /* vitorla-állapotok és hajómozgás a hullámokon */
  anim(b, dt, t) {
    const v = b.vis, A = Math.abs(b.awa) / R, W = this.E.water; const dSide = b.side; v.cs = toward(v.cs, dSide, dt * (Math.abs(v.cs) < .55 ? 2.0 : 3.4)); const soft = 1 - Math.abs(v.cs);
    const lf = clamp((29 - A) / 13, 0, 1) + b.ease * .85 + soft * .9; v.fl = damp(v.fl, clamp(lf, 0, 1), 6, dt); v.jf = damp(v.jf, clamp((28 - A) / 11, 0, 1) + b.ease * .8 + soft * .9 + (A > 120 ? .35 : 0), 6, dt); const ja = clamp((A - 19) * .78, 8, 58) * R + b.ease * 20 * R; v.ja = damp(v.ja, b.side * ja, 4.2, dt); v.jh = toward(v.jh, b.spT > .5 || (b.spi && b.spi.h > .5) ? 0 : 1, dt * .8);
    const S = this.wv, hx = Math.sin(b.h), hz = -Math.cos(b.h); const y0 = W.h(b.x + hx * 2.6, b.z + hz * 2.6, t), y1 = W.h(b.x - hx * 2.6, b.z - hz * 2.6, t), y2 = W.h(b.x + hz * -1.1, b.z + hx * 1.1, t), y3 = W.h(b.x - hz * -1.1, b.z - hx * 1.1, t); const yy = (y0 + y1 + y2 + y3) / 4; const plane = sstep(6.5, 11, b.v); /* úszóhelyzet: a far alja éppen a vizet érinti; dőlésben a széles far megemelkedik és az orr kissé lejjebb kerül, így a szél alatti hátsó sarok nem merül el; siklásban az egész test kiemelkedik */ const s2 = Math.sin(v.roll || 0) ** 2; v.y = damp(v.y, yy * .88 - .035 + s2 * .70 + plane * .055, 7, dt); v.pitch = damp(v.pitch, Math.atan2(y0 - y1, 5.2) * .82 - s2 * .105 - .004 + plane * .016 - .008 * clamp(b.sp, 0, 1), 6, dt); v.roll = damp(v.roll, -b.heel + Math.atan2(y3 - y2, 2.2) * .35 + (b.sp > .7 ? Math.sin(t * 1.35 + v.seed) * .05 : 0), 5, dt);
  }
  update(dt, t, cam) {
    const B = this.b, U = this.U; U.uT.value = t; U.uNightK.value = this.E.sky.st.night || 0; const cp = cam.position; const ord = B.map((b, i) => { this.anim(b, dt, t); b.cd = Math.hypot(b.x - cp.x, b.z - cp.z, cp.y - 2); return i; }).sort((a, b) => B[a].cd - B[b].cd); let nh = 0, nl = 0;
    const set3 = (a, k, c) => { a.array[k * 3] = c[0]; a.array[k * 3 + 1] = c[1]; a.array[k * 3 + 2] = c[2]; }, set4 = (a, k, p, q, r, s) => { a.array[k * 4] = p; a.array[k * 4 + 1] = q; a.array[k * 4 + 2] = r; a.array[k * 4 + 3] = s; };
    ord.forEach((i, r) => { const b = B[i], v = b.vis, c = b.col;  this.e.set(v.pitch, -b.h, v.roll); this.q.setFromEuler(this.e); this.v.set(b.x, v.y, b.z); this.M.compose(this.v, this.q, this.s1); v.m.copy(this.M); this.lid.setMatrixAt(r, this.M); const near = r < this.nNear && b.cd < 95; const H = near ? this.hi : this.lo, k = near ? nh++ : nl++, G = H.geometry.attributes; H.setMatrixAt(k, this.M); set4(G.iA, k, b.boom, b.rud * .52, b.awa, v.seed); set4(G.iD, k, v.cell[0], v.cell[1], v.cell[2], v.fade || 0); set3(G.iC1, k, c.h); set3(G.iC2, k, c.s1); set3(G.iC3, k, c.s2);
      for (const m of [this.main, this.jib]) { const g = m.geometry.attributes; m.setMatrixAt(r, this.M); set4(g.iS, r, b.boom, v.cs, v.fl, b.aws); set4(g.iJ, r, v.ja, v.jh, clamp(v.jf, 0, 1), v.seed); set4(g.iD, r, v.cell[0], v.cell[1], v.cell[2], v.fade || 0); set3(g.iC1, r, m === this.main ? c.main : c.jib); set3(g.iC2, r, c.mb); } });
    this.spn.update(ord, dt, t); this.crw.update(ord, dt, t); this.rp.update(ord, t); this.hi.count = nh; this.lo.count = nl; this.main.count = this.jib.count = B.length; this.ndraw = [nh, nl]; this.lid.instanceMatrix.needsUpdate = true;
    for (const m of [this.hi, this.lo, this.main, this.jib]) { m.instanceMatrix.needsUpdate = true; const a = m.geometry.attributes; for (const k in a) if (a[k].isInstancedBufferAttribute) a[k].needsUpdate = true; }
  }
  free() { this.spn.free(); this.crw.free(); this.g.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); if (m.customDepthMaterial) m.customDepthMaterial.dispose(); m.dispose && m.dispose(); }); this.U.uAtl.value && this.U.uAtl.value.dispose(); }
}
