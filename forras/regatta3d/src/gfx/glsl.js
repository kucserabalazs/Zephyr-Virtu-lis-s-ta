/* közös árnyaló-részletek (GLSL) */
export const COMMON = /* glsl */`
#ifndef PI
#define PI 3.14159265
#endif
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 eqUV(vec3 d){return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+asin(clamp(d.y,-1.,1.))/PI);}
`;
/* égbolt: átmenet, nap/hold, csillagok, felhők – d: irány */
export const SKYFN = /* glsl */`
uniform vec3 uZen,uMid,uHor,uGlow,uSunC,uSunD,uMoonD,uFog; uniform float uGlowI,uSunI,uNight,uDay,uT,uCover,uSoft,uStretch,uCScale,uDark,uHaze; uniform vec2 uCOff; uniform sampler2D uNoise;
vec3 skyBase(vec3 d){
  float y=max(d.y,0.); vec3 c=mix(uHor,uMid,1.-exp(-y*7.5)); c=mix(c,uZen,sat(1.-exp(-y*2.3)));
  float s=dot(d,uSunD), hz=exp(-y*5.5); float az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz+1e-5));
  c=mix(c,uGlow,sat(pow(az*.5+.5,3.2)*hz*.72*uGlowI));
  c+=uGlow*uGlowI*(pow(max(s,0.),7.)*.16+pow(max(s,0.),38.)*.30+pow(max(s,0.),320.)*.65)*uDay;
  c=mix(c,uFog,uHaze*.55*exp(-y*11.));
  return c; }
float cbase(vec2 p){ return texture2D(uNoise,p).r*.60+texture2D(uNoise,p*2.31+.37).g*.40; }
float cdet(vec2 p){ return texture2D(uNoise,p*5.3+.11).g*.5+texture2D(uNoise,p*11.7+.63).b*.3+texture2D(uNoise,p*27.+.21).a*.2; }
float cdens(vec2 p,float cov){ float big=texture2D(uNoise,p*.31+.2).r; float n=cbase(p)*.78+big*.30; float e=cdet(p); n+=(e-.5)*mix(.34,.20,sat(uSoft*2.)); return smoothstep(1.-cov,1.-cov+uSoft,n); }
vec4 clouds(vec3 d){
  float y=d.y; if(y<.012) return vec4(0.); vec2 p=d.xz/(y+.13); p=vec2(p.x/uStretch,p.y)*.125*uCScale+uCOff; float cov=uCover*.60+.12;
  float a=cdens(p,cov); if(a<.004) return vec4(0.);
  vec2 ld=normalize(uSunD.xz+1e-4)*vec2(1./uStretch,1.)*.012; float s1=cdens(p+ld,cov),s2=cdens(p+ld*2.4,cov),s3=cdens(p+ld*4.6,cov); float th=a*.42+s1*.5+s2*.42+s3*.3; float lit=exp(-th*(1.15+uDark*1.5));
  float sd=max(dot(d,uSunD),0.); vec3 key=mix(uSunC*uSunI*.36,uSunC*.09,uNight); vec3 amb=mix(mix(uMid,uHor,.62),vec3(dot(uHor,vec3(.33))),.35)*(.86-.42*uDark)+uZen*.08;
  vec3 c=amb*(1.-.42*a*(1.-lit))+key*(lit*2.0+.16); c+=uGlow*uGlowI*lit*(.22+pow(sd,5.)*.9)*(1.-a*.5)*mix(1.,.0,uNight); c+=uSunC*uSunI*pow(sd,26.)*(1.-a)*a*1.6*uDay;
  c=mix(c,c*vec3(.36,.40,.47),uDark*sat(a*1.25-.2)); float f=smoothstep(.012,.13,y); return vec4(c,a*f*mix(.95,.99,uDark)); }
vec3 stars(vec3 d){ if(uNight<.25||d.y<.02) return vec3(0.); vec2 u=vec2(atan(d.x,-d.z)*70.,asin(d.y)*76.); vec2 i=floor(u),f=fract(u)-.5; float h=hash12(i),h2=hash12(i+17.3); vec2 o=(vec2(hash12(i+3.1),hash12(i+9.7))-.5)*.7; float r=length(f-o)*1.35; float b=step(.86,h)*pow(h2,7.); float tw=.75+.25*sin(uT*(2.+h2*5.)+h*40.); float s=(smoothstep(.12,.0,r)*b*2.6+step(.982,h)*smoothstep(.15,.0,r)*.5)*tw;
  float mw=texture2D(uNoise,vec2(d.x*.9+d.y*.7,d.z*.8-d.y*.4)*.55).r; float band=exp(-pow(abs(d.x*.62+d.y*.5+d.z*.2)*3.1,2.)); vec3 m=vec3(.55,.62,.85)*band*smoothstep(.36,.8,mw)*.085;
  return (mix(vec3(.75,.85,1.),vec3(1.,.9,.75),h2)*s+m)*smoothstep(.25,.95,uNight)*smoothstep(.02,.22,d.y); }
vec3 moon(vec3 d){ float c=dot(d,uMoonD); float r=acos(clamp(c,-1.,1.)); float R0=.0155; vec3 o=vec3(0.); if(r<R0*1.15){ vec3 x=normalize(cross(uMoonD,vec3(0.,1.,0.))),y=cross(x,uMoonD); vec2 q=vec2(dot(d,x),dot(d,y))/R0; float m=smoothstep(1.02,.95,length(q)); float t=texture2D(uNoise,q*.16+.31).r*.6+texture2D(uNoise,q*.4+.7).g*.4; o+=vec3(1.,.97,.90)*m*(1.5-.95*smoothstep(.42,.66,t)); } o+=vec3(.55,.68,1.)*(exp(-r*24.)*.16+exp(-r*7.)*.05); return o*smoothstep(.35,.95,uNight); }
vec3 sunDisc(vec3 d){ float c=dot(d,uSunD); float r=acos(clamp(c,-1.,1.)); return uSunC*(smoothstep(.0125,.0095,r)*26.+exp(-r*70.)*1.2)*uDay; }
vec3 skyFull(vec3 d,float disc){ vec3 c=skyBase(d); c+=stars(d)+moon(d)*disc; c+=sunDisc(d)*disc*(1.-uDark); vec4 k=clouds(d); c=mix(c,k.rgb,k.a); return c; }
`;
