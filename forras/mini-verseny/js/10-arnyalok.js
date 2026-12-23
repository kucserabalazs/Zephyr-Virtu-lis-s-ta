/* ================= ÁRNYALÓK ================= */
const GL_FEJ = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler2D;
`;
const GL_KOZOS = `
layout(std140) uniform Kozos { mat4 uVP; mat4 uTVP; mat4 uAVP; vec4 uL; vec4 uNap; vec4 uFel; vec4 uAl; vec4 uHor; vec4 uZen; vec4 uViz; vec4 uV; vec4 uE; vec4 uVi; vec4 uCs; };
/* uL.xyz napirány; uNap.rgb napfény; uFel/uAl égi és vízi szórt fény; uHor/uZen láthatár és égbolt; uViz a víz teste; uV.xyz a néző iránya; uE: idő, megvilágítás, szél, árnyék ereje; uVi: villám x, ereje, tükör-e, vihar; uCs: csillogás iránya + ereje */
`;
const GL_FENY = GL_KOZOS + `
uniform sampler2DShadow uArny;
const vec4 AN[14] = vec4[14](vec4(.85,0.,.5,0.), vec4(.22,0.,1.,0.), vec4(.3,.55,3.,0.), vec4(.7,0.,.6,0.), vec4(.06,0.,1.6,0.), vec4(.34,0.,1.,0.), vec4(.95,0.,.25,.25), vec4(.5,0.,1.,0.), vec4(.55,0.,.7,.35), vec4(.16,0.,1.5,.15), vec4(.3,0.,1.1,0.), vec4(.55,0.,.5,0.), vec4(.45,0.,.8,.1), vec4(.7,0.,.4,.5));   /* érdesség, fémesség, tükrösség, átderengés */
vec3 eg(vec3 r, float e) { float u = r.y; vec3 c = mix(uHor.rgb, uZen.rgb, smoothstep(0., .75, u)); c = mix(uViz.rgb * 1.6, c, smoothstep(-.12 - e * .5, .06 + e * .5, u)); float s = max(dot(r, uL.xyz), 0.); c += uNap.rgb * (pow(s, mix(420., 12., e)) * mix(5., .35, e)); return c; }
float arnyek(vec4 p, float nl) { vec3 q = p.xyz * .5 + .5; if (q.x < .002 || q.x > .998 || q.y < .002 || q.y > .998 || q.z > 1.) return 1.; q.z -= .0011 + .0016 * (1. - nl); vec2 t = 1. / vec2(textureSize(uArny, 0)); float s = 0.;
  s += texture(uArny, q + vec3(-.6, -.6, 0.) * vec3(t, 1.)); s += texture(uArny, q + vec3(.6, -.6, 0.) * vec3(t, 1.)); s += texture(uArny, q + vec3(-.6, .6, 0.) * vec3(t, 1.)); s += texture(uArny, q + vec3(.6, .6, 0.) * vec3(t, 1.)); return mix(1., s * .25, uE.w); }
vec3 feny(vec3 alb, vec3 N, float ao, vec4 mt, float sh, vec3 w) {
  float nl = dot(N, uL.xyz), d = clamp((nl + mt.w) / (1. + mt.w), 0., 1.) * sh; vec3 V = uV.xyz; float nv = max(dot(N, V), .03);
  vec3 amb = mix(uAl.rgb, uFel.rgb, N.y * .5 + .5) + uHor.rgb * .55 * max(dot(N, V), 0.);
  float vi = uVi.y * exp(-abs(w.x - uVi.x) * .035); amb += vec3(.75, .85, 1.25) * vi * (.7 + .5 * N.y);
  vec3 c = alb * (1. - mt.y) * (amb * ao + uNap.rgb * d);
  vec3 H = normalize(uL.xyz + V); float nh = max(dot(N, H), 0.), a = mt.x * mt.x + .003, a2 = a * a, q = nh * nh * (a2 - 1.) + 1., D = a2 / (3.1416 * q * q);
  vec3 F0 = mix(vec3(.045) * mt.z, alb, mt.y), F = F0 + (vec3(1.) - F0) * pow(1. - nv, 5.) * (1. - mt.x) * .8;
  c += uNap.rgb * sh * max(nl, 0.) * min(D * .22, 9.) * F; c += eg(reflect(-V, N), mt.x) * F * mix(.35, 1., ao); return c; }
vec3 tm(vec3 c) { return (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); }
vec3 kep(vec3 c) { c = max(c, 0.) * uE.y; float l = dot(c, vec3(.2126, .7152, .0722)) + 1e-5; vec3 a = tm(c), b = c * (tm(vec3(l)).x / l); return pow(clamp(mix(a, b, .55), 0., 1.), vec3(1. / 2.2)); }
`;
/* ---- merev testek ---- */
const VS_TEST = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec3 p; layout(location=1) in uvec2 rm; layout(location=2) in vec4 n; layout(location=3) in vec4 c;
uniform vec3 uK, uF; uniform mat4 uM; uniform mat4 uR[10]; uniform vec3 uT[6]; uniform vec4 uHaj;
out vec3 vN, vC, vW; out vec4 vA; out float vAo; flat out int vM;
void main() { int r = int(rm.x), mt = int(rm.y) & 31, t = int(rm.y) >> 5; vec3 q = p * uF + uK, nn = n.xyz; if (r > 0) { q = (uR[r - 1] * vec4(q, 1.)).xyz; nn = mat3(uR[r - 1]) * nn; }
  if (n.w > 0. && uHaj.z > 0.) { float f = n.w, s = uE.x * uHaj.x - f * uHaj.y - q.y * .9; q += nn * (sin(s) + .4 * sin(s * 1.7 + 1.)) * f * uHaj.z; q.y += f * (.35 * sin(s * .6 + .8) - .25 * f) * uHaj.z; float sg = nn.z < 0. ? -1. : 1.; nn = normalize(nn + vec3(sg * (cos(s) + .5 * cos(s * 1.7 + 1.)) * min(1., f * 2.5) * .85, 0., 0.)); }
  vec4 w = uM * vec4(q, 1.); vW = w.xyz; vN = mat3(uM) * nn; vC = pow(c.rgb, vec3(2.2)); if (t > 0) vC *= uT[t - 1]; vAo = c.a; vM = mt;
#ifdef MELYSEG
  gl_Position = uAVP * w; vA = vec4(0.);
#else
  vA = uAVP * w; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w;
#endif
}`;
const FS_TEST = GL_FEJ + GL_FENY + `
in vec3 vN, vC, vW; in vec4 vA; in float vAo; flat in int vM; uniform vec4 uKi; out vec4 o;   /* uKi: rgb ráadás fény (lámpák), a: átlátszóság */
void main() { if (uVi.z > .5 && vW.y < -.02) discard; vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; float sh = arnyek(vA, max(dot(N, uL.xyz), 0.)); vec4 mt = AN[vM]; float ned = smoothstep(.28, .0, vW.y) * step(-.4, vW.y);
  mt.x = mix(mt.x, .15, ned * .6); vec3 c = feny(vC * (1. - ned * .22), N, vAo, mt, sh, vW); if (vM == 7) c = vC * uKi.rgb + c * .3; o = vec4(kep(c), 1.) * uKi.a; }`;
const FS_MELY = GL_FEJ + `void main() {}`;
/* ---- kötelek, drótok ---- */
const VS_HUZAL = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec3 p; layout(location=1) in vec4 c; layout(location=2) in float r; uniform mat4 uM; uniform mat4 uR[10]; out vec4 vC; out vec3 vW;
void main() { vec4 q = vec4(p, 1.); int k = int(r); if (k > 0) q = uR[k - 1] * q; vec4 w = uM * q; vW = w.xyz; vC = vec4(pow(c.rgb, vec3(2.2)), c.a); gl_Position = (uVi.z > .5 ? uTVP : uVP) * w; }`;
const FS_HUZAL = GL_FEJ + GL_KOZOS + `in vec4 vC; in vec3 vW; uniform float uA; out vec4 o; void main() { if (vW.y < 0.) discard; vec3 c = vC.rgb * (uFel.rgb * .8 + uNap.rgb * .55) * uE.y; c = pow(clamp(c / (c + .35) * 1.25, 0., 1.), vec3(1. / 2.2)); o = vec4(c, 1.) * vC.a * uA * .72; }`;
/* ---- vitorlák: élő vászon, átderengő fénnyel, a szám mindkét oldalról olvasható ---- */
const VS_VASZON = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 u; uniform mat4 uM; out vec3 vN, vW; out vec2 vU; out vec4 vA;
void main() { vec4 w = uM * vec4(p, 1.); vW = w.xyz; vN = mat3(uM) * n; vU = u;
#ifdef MELYSEG
  gl_Position = uAVP * w; vA = vec4(0.);
#else
  vA = uAVP * w; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w;
#endif
}`;
const FS_VASZON = GL_FEJ + GL_FENY + `
in vec3 vN, vW; in vec2 vU; in vec4 vA; uniform sampler2D uKep, uJel; uniform vec4 uJk; uniform vec2 uAt; uniform vec4 uBelso; out vec4 o;   /* uJk: a jel helye a vásznon (közép u, v, fél méret u, v); uAt: átderengés, átlátszóság; uBelso: esti belső fény */
void main() { if (uVi.z > .5 && vW.y < -.02) discard; vec3 N = normalize(vN); float el = gl_FrontFacing ? 1. : -1.; N *= el; vec4 k = texture(uKep, vU); vec3 alb = pow(k.rgb, vec3(2.2));
  vec2 j = (vU - uJk.xy) / uJk.zw; j.x *= el; if (uJk.z > 0. && abs(j.x) < 1. && abs(j.y) < 1.) { vec4 q = texture(uJel, j * .5 + .5); alb = mix(alb, pow(q.rgb / max(q.a, .01), vec3(2.2)), q.a); }
  float nl = dot(N, uL.xyz), sh = arnyek(vA, abs(nl)); vec3 V = uV.xyz; float elo = max(nl, 0.), hat = max(-nl, 0.);
  vec3 amb = mix(uAl.rgb, uFel.rgb, N.y * .5 + .5) + uHor.rgb * .5 * max(dot(N, V), 0.); float vi = uVi.y * exp(-abs(vW.x - uVi.x) * .035); amb += vec3(.75, .85, 1.25) * vi;
  vec3 c = alb * (amb * k.a + uNap.rgb * sh * (elo * (1. - uAt.x * .35) + hat * uAt.x * alb * 1.05)); vec3 H = normalize(uL.xyz + V); c += uNap.rgb * sh * pow(max(dot(N, H), 0.), 26.) * .09 * step(0., nl);
  c += alb * uBelso.rgb * (1. - vU.y * uBelso.a); o = vec4(kep(c), 1.) * uAt.y; }`;
/* ---- matrica: kép a testeken (logó, felirat) ---- */
const FS_MATRICA = GL_FEJ + GL_FENY + `
in vec3 vN, vW; in vec2 vU; in vec4 vA; uniform sampler2D uKep; uniform vec4 uMt; out vec4 o;
void main() { if (uVi.z > .5 && vW.y < -.02) discard; vec4 k = texture(uKep, vU); if (k.a < .02) discard; vec3 N = normalize(vN); if (dot(N, uV.xyz) < 0.) N = -N; float sh = arnyek(vA, max(dot(N, uL.xyz), 0.)); vec3 c = feny(pow(k.rgb / k.a, vec3(2.2)), N, 1., uMt, sh, vW); o = vec4(kep(c), 1.) * k.a; }`;
/* ---- víz ---- */
const VS_VIZ = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec2 q; uniform vec4 uTer; out vec2 vP; out vec4 vA; out vec2 vS; out float vF;
void main() { vec4 w = vec4(mix(uTer.x, uTer.y, q.x), 0., mix(uTer.z, uTer.w, q.y), 1.); vP = w.xz; vA = uAVP * w; vF = q.y; gl_Position = uVP * w; vS = gl_Position.xy * .5 + .5; }`;
const FS_VIZ = GL_FEJ + GL_FENY + `
in vec2 vP; in vec4 vA; in vec2 vS; in float vF; uniform sampler2D uHul, uTuk; uniform vec4 uP, uSz; out vec4 o;   /* uP: hullám ereje, csillogás közepe x, szélessége, felső elhalványulás; uSz: széllökés-folt x, z, sugár, erő */
void main() { float t = uE.x, vih = uVi.w; vec2 p = vP; float lok = uSz.w * exp(-dot((p - uSz.xy) / vec2(uSz.z, uSz.z * .55), (p - uSz.xy) / vec2(uSz.z, uSz.z * .55)));
  mat2 M1 = mat2(.96, .28, -.28, .96), M2 = mat2(.91, -.41, .41, .91); vec4 a4 = texture(uHul, (M1 * p + vec2(t * .85, t * .12)) / 31.), b4 = texture(uHul, (M2 * p + vec2(t * 1.15, -t * .2)) / 12.7 + .37); vec3 a = a4.xyz - .5, b = b4.xyz - .5, c = texture(uHul, (p * vec2(1., 1.1) + vec2(t * 1.6, t * .3)) / 5.3 + .71).xyz - .5;
  float er = uP.x * (1. + lok * 1.2 + vih * 1.5); vec2 g = (a.xy * 1.05 + b.xy * .85 + c.xy * .7 * (1. + lok)) * er; vec3 N = normalize(vec3(-g.x, 1., -g.y)); vec3 V = uV.xyz; float nv = clamp(dot(N, V), 0., 1.), F = .025 + .975 * pow(1. - nv, 5.4);
  vec3 R = reflect(-V, N); R.y = abs(R.y); float sh = arnyek(vA, 1.), h = a.z * 1.1 + b.z * .75;
  vec3 test = uViz.rgb * (.62 + 1.25 * max(h + .1, 0.)) * mix(.55, 1., sh) + uViz.rgb * uNap.rgb * .16 * sh * (1. + 2. * max(b.z, 0.)); vec3 tk = mix(uHor.rgb, uZen.rgb, smoothstep(0., .42, R.y)) * .92;
  vec2 e = vec2(g.x * .012, -abs(g.y) * .15 + g.y * .1); vec4 m = texture(uTuk, vS + e); vec4 m2 = texture(uTuk, vS + e * 2. + vec2(.0, -.014)); m = mix(m, m2, .4); vec3 mk = pow(m.rgb / max(m.a, .02), vec3(2.2)) * .85;
  vec3 k = mix(test, tk, clamp(F * .78, 0., 1.)); k = mix(k, mk / uE.y * 1.02, m.a * clamp(.36 + F * .75, 0., .88));
  float el = smoothstep(.12, .46, b.z * .8 + a.z * .55 + c.z * .5); k += (uHor.rgb * .30 + uNap.rgb * .018) * el * (.35 + .65 * sh) * (1. - m.a * .55);   /* világos hullámélek */
  float kz = .35 + .65 * exp(-pow((p.x - uP.y) / uP.z, 2.)); vec3 H = normalize(uL.xyz + V); vec2 q = p * vec2(1., .42); vec2 cs = q * 1.55 + vec2(t * .5, 0.); vec2 ci = floor(cs); float rn = fract(sin(dot(ci, vec2(127.1, 311.7))) * 43758.5); vec2 cf = fract(cs) - .5 - (vec2(fract(rn * 17.3), fract(rn * 41.7)) - .5) * .7; float vil = pow(max(0., sin(t * (1.3 + rn * 2.4) + rn * 40.)), 14.); float pt = exp(-dot(cf * vec2(1.4, 2.6), cf * vec2(1.4, 2.6)) * 18.) * step(.52, rn) * vil; pt *= smoothstep(-.05, .22, b.z + c.z * .6); float gl = pow(max(dot(N, normalize(uCs.xyz + V)), 0.), 520.) * uCs.w; 
  k += uNap.rgb * (gl * .55 + pt * 1.5) * kz * sh * (1. - m.a * .5) * (1. - lok * .7) * (1. - vih);
  float tar = smoothstep(.33, .52, b.z + a.z * .6) * smoothstep(.45, .7, b4.a + c.z * .4) * (vih * 1.3 + lok * .22); k = mix(k, (uFel.rgb * 1.1 + uNap.rgb * .6 * sh) * .85, clamp(tar, 0., .85));
  k *= 1. - lok * .22; float vi = uVi.y * exp(-abs(p.x - uVi.x) * .03); k += vec3(.55, .7, 1.1) * vi * (.12 + F * .5);
  float al = smoothstep(1., 1. - uP.w, vF); o = vec4(kep(k), 1.) * al; }`;
