/* ================= ÁRNYALÓK ================= */
const GL_FEJ = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler2D;
`;
const GL_KOZOS = `
layout(std140) uniform Kozos { mat4 uVP; mat4 uTVP; mat4 uAVP; vec4 uL; vec4 uNap; vec4 uFel; vec4 uAl; vec4 uHor; vec4 uZen; vec4 uViz; vec4 uV; vec4 uE; vec4 uVi; vec4 uCs; vec4 uSt; };
float borus(float x) { float d = (x - uSt.x) / uSt.y; return uSt.z * exp(-d * d * .75); }   /* felhő árnyéka: uSt x, szélesség, erő */
/* uL.xyz napirány; uNap.rgb napfény; uFel/uAl égi és vízi szórt fény; uHor/uZen láthatár és égbolt; uViz a víz teste; uV.xyz a néző iránya; uE: idő, megvilágítás, szél, árnyék ereje; uVi: villám x, ereje, tükör-e, vihar; uCs: csillogás iránya + ereje */
`;
const GL_FENY = GL_KOZOS + `
uniform sampler2DShadow uArny;
const vec4 AN[15] = vec4[15](vec4(.85,0.,.5,0.), vec4(.22,0.,1.,0.), vec4(.3,.55,3.,0.), vec4(.7,0.,.6,0.), vec4(.06,0.,1.6,0.), vec4(.34,0.,1.,0.), vec4(.95,0.,.25,.25), vec4(.5,0.,1.,0.), vec4(.55,0.,.7,.35), vec4(.16,0.,1.5,.15), vec4(.3,0.,1.1,0.), vec4(.55,0.,.5,0.), vec4(.45,0.,.8,.1), vec4(.7,0.,.4,.5), vec4(.6,0.,.6,.45));   /* érdesség, fémesség, tükrösség, átderengés */
vec3 eg(vec3 r, float e) { float u = r.y; vec3 c = mix(uHor.rgb, uZen.rgb, smoothstep(0., .75, u)); c = mix(uViz.rgb * 1.6, c, smoothstep(-.12 - e * .5, .06 + e * .5, u)); float s = max(dot(r, uL.xyz), 0.); c += uNap.rgb * (pow(s, mix(420., 12., e)) * mix(5., .35, e)); return c; }
float arnyek(vec4 p, float nl) { vec3 q = p.xyz * .5 + .5; if (q.x < .002 || q.x > .998 || q.y < .002 || q.y > .998 || q.z > 1.) return 1.; q.z -= .0011 + .0016 * (1. - nl); vec2 t = 1. / vec2(textureSize(uArny, 0)); float s = 0.;
  s += texture(uArny, q + vec3(-.6, -.6, 0.) * vec3(t, 1.)); s += texture(uArny, q + vec3(.6, -.6, 0.) * vec3(t, 1.)); s += texture(uArny, q + vec3(-.6, .6, 0.) * vec3(t, 1.)); s += texture(uArny, q + vec3(.6, .6, 0.) * vec3(t, 1.)); return mix(1., s * .25, uE.w); }
vec3 feny(vec3 alb, vec3 N, float ao, vec4 mt, float sh, vec3 w) {
  float bo = borus(w.x); sh *= 1. - .84 * bo; float nl = dot(N, uL.xyz), d = clamp((nl + mt.w) / (1. + mt.w), 0., 1.) * sh; vec3 V = uV.xyz; float nv = max(dot(N, V), .03);
  vec3 amb = mix(uAl.rgb, uFel.rgb, N.y * .5 + .5) + uHor.rgb * .55 * max(dot(N, V), 0.); amb *= 1. - .30 * bo;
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
  mt.x = mix(mt.x, .15, ned * .6); vec3 c = feny(vC * (1. - ned * .22), N, vM == 14 ? 1. : vAo, mt, sh, vW); if (vM == 7) c = vC * uKi.rgb + c * .3; if (vM == 14) c += vC * uKi.rgb * vAo;   /* ballon: belülről megvilágított selyem */  o = vec4(kep(c), 1.) * uKi.a; }`;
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
void main() { if (uVi.z > .5 && vW.y < -.02) discard; vec3 N = normalize(vN); float el = gl_FrontFacing ? 1. : -1.; N *= el; vec4 k = texture(uKep, vU); float op = 1.; if (uAt.x < 0.) { if (k.a < .02) discard; op = k.a; k = vec4(k.rgb / k.a, 1.); } float ate = abs(uAt.x); vec3 alb = pow(k.rgb, vec3(2.2));   /* uAt.x < 0: a kép átlátszósága számít (fólia, szakadt szélű zászló) */
  vec2 j = (vU - uJk.xy) / uJk.zw; j.x *= el; if (uJk.z > 0. && abs(j.x) < 1. && abs(j.y) < 1.) { vec4 q = texture(uJel, j * .5 + .5); alb = mix(alb, pow(q.rgb / max(q.a, .01), vec3(2.2)), q.a); }
  float bo = borus(vW.x), nl = dot(N, uL.xyz), sh = arnyek(vA, abs(nl)) * (1. - .84 * bo); vec3 V = uV.xyz; float elo = max(nl, 0.), hat = max(-nl, 0.);
  vec3 amb = mix(uAl.rgb, uFel.rgb, N.y * .5 + .5) + uHor.rgb * .5 * max(dot(N, V), 0.); amb *= 1. - .30 * bo; float vi = uVi.y * exp(-abs(vW.x - uVi.x) * .035); amb += vec3(.75, .85, 1.25) * vi;
  vec3 c = alb * (amb * k.a + uNap.rgb * sh * (elo * (1. - ate * .35) + hat * ate * alb * 1.05)); vec3 H = normalize(uL.xyz + V); c += uNap.rgb * sh * pow(max(dot(N, H), 0.), 26.) * .09 * step(0., nl);
  c += alb * uBelso.rgb * (1. - vU.y * uBelso.a); o = vec4(kep(c), 1.) * uAt.y * op; }`;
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
  vec3 R = reflect(-V, N); R.y = abs(R.y); float bo = borus(p.x), sh = arnyek(vA, 1.) * (1. - .85 * bo), h = a.z * 1.1 + b.z * .75; vih = max(vih, bo);
  vec3 test = uViz.rgb * (.62 + 1.25 * max(h + .1, 0.)) * mix(.55, 1., sh) + uViz.rgb * uNap.rgb * .16 * sh * (1. + 2. * max(b.z, 0.)); vec3 tk = mix(uHor.rgb, uZen.rgb, smoothstep(0., .42, R.y)) * .92;
  vec2 e = vec2(g.x * .012, -abs(g.y) * .15 + g.y * .1); vec4 m = texture(uTuk, vS + e); vec4 m2 = texture(uTuk, vS + e * 2. + vec2(.0, -.014)); m = mix(m, m2, .4); vec3 mk = pow(m.rgb / max(m.a, .02), vec3(2.2)) * .85;
  vec3 k = mix(test, tk, clamp(F * .78, 0., 1.)); k = mix(k, mk / uE.y * 1.02, m.a * clamp(.36 + F * .75, 0., .88));
  float el = smoothstep(.12, .46, b.z * .8 + a.z * .55 + c.z * .5) * (1. + .6 * bo); k += (uHor.rgb * .30 + uNap.rgb * .018) * el * (.35 + .65 * sh) * (1. - m.a * .55);   /* világos hullámélek */
  float kz = .35 + .65 * exp(-pow((p.x - uP.y) / uP.z, 2.)); vec3 H = normalize(uL.xyz + V); vec2 q = p * vec2(1., .42); vec2 cs = q * 1.55 + vec2(t * .5, 0.); vec2 ci = floor(cs); float rn = fract(sin(dot(ci, vec2(127.1, 311.7))) * 43758.5); vec2 cf = fract(cs) - .5 - (vec2(fract(rn * 17.3), fract(rn * 41.7)) - .5) * .7; float vil = pow(max(0., sin(t * (1.3 + rn * 2.4) + rn * 40.)), 14.); float pt = exp(-dot(cf * vec2(1.4, 2.6), cf * vec2(1.4, 2.6)) * 18.) * step(.52, rn) * vil; pt *= smoothstep(-.05, .22, b.z + c.z * .6); float gl = pow(max(dot(N, normalize(uCs.xyz + V)), 0.), 520.) * uCs.w; 
  k += uNap.rgb * (gl * .55 + pt * 1.5) * kz * sh * (1. - m.a * .5) * (1. - lok * .7) * (1. - vih);
  float tar = smoothstep(.33, .52, b.z + a.z * .6) * smoothstep(.45, .7, b4.a + c.z * .4) * (vih * 1.3 + lok * .22); k = mix(k, (uFel.rgb * 1.1 + uNap.rgb * .6 * sh) * .85, clamp(tar, 0., .85));
  k *= 1. - lok * .22; k *= 1. - .34 * bo; float vi = uVi.y * exp(-abs(p.x - uVi.x) * .03); k += vec3(.55, .7, 1.1) * vi * (.12 + F * .5);
  float al = smoothstep(1., 1. - uP.w, vF); o = vec4(kep(k), 1.) * al; }`;
/* ---- gyorsan forgó légcsavar elmosódó korongja ---- */
const VS_KORONG = GL_FEJ + GL_KOZOS + `layout(location=0) in vec2 s; uniform mat4 uM; uniform vec4 uP; out vec2 q; void main() { q = s * 2. - 1.; vec4 w = uM * vec4(q.x * uP.x, 0., q.y * uP.x, 1.); gl_Position = uVP * w; }`;
const FS_KORONG = GL_FEJ + GL_KOZOS + `in vec2 q; uniform vec4 uP; uniform vec3 uC, uV2; out vec4 o; void main() { float r = length(q); if (r > 1.) discard; float an = atan(q.y, q.x), b = pow(abs(cos((an - uP.z) * uP.y * .5)), 60. * max(r, .15)), el = pow(max(0., cos((an - uP.z) * uP.y * .5 + .5)), 6.) * .35; float a = (.10 + .62 * b + el * .30) * smoothstep(1., .97, r) * smoothstep(.03, .08, r); vec3 c = mix(uC, uV2, smoothstep(.90, .92, r) * .75); c = pow(clamp(c * (uFel.rgb + uNap.rgb * .5) * uE.y * 1.5, 0., 1.), vec3(1. / 2.2)); o = vec4(c, 1.) * a * uP.w; }`;
/* ---- az óriáspolip bőre és hajlékony csápjai ---- */
const VS_POLIP = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec3 p; layout(location=1) in uvec2 rm; layout(location=2) in vec4 n; layout(location=3) in vec4 c;
uniform vec3 uK, uF; uniform mat4 uM; uniform mat4 uR[10]; uniform vec4 uG[14]; uniform vec4 uN[14]; uniform float uCsap;   /* uG: a csáp gerince (hely, sugár), uN: a korongos oldal iránya */
out vec3 vN, vC, vW, vO, vOn; out vec4 vA; out float vAo; flat out int vM;
void main() { int r = int(rm.x), mt = int(rm.y) & 31; vec3 q = p * uF + uK, nn = n.xyz; vO = q; vOn = nn; vec4 w;
  if (uCsap > .5) { float s = clamp(q.x / 12., 0., 1.) * 13., k = min(floor(s), 12.), f = s - k; int i = int(k); vec4 a = uG[max(i - 1, 0)], b = uG[i], d = uG[i + 1], e = uG[min(i + 2, 13)]; vec4 m = .5 * (2. * b + (d - a) * f + (2. * a - 5. * b + 4. * d - e) * f * f + (3. * b - a - 3. * d + e) * f * f * f); vec3 T = normalize(.5 * ((d - a) + 2. * (2. * a - 5. * b + 4. * d - e) * f + 3. * (3. * b - a - 3. * d + e) * f * f).xyz + 1e-5); vec3 N = mix(uN[i].xyz, uN[i + 1].xyz, f); N = normalize(N - T * dot(N, T)); vec3 B = cross(T, N); float veg = q.x < 0. ? q.x : max(0., q.x - 12.); w = vec4(m.xyz + (N * q.y + B * q.z) * m.w + T * veg * m.w, 1.); nn = N * nn.y + B * nn.z + T * nn.x; vO = vec3(q.x * 1.0, q.y, q.z) * 1.1; vN = nn; }
  else { if (r > 0) { q = (uR[r - 1] * vec4(q, 1.)).xyz; nn = mat3(uR[r - 1]) * nn; } w = uM * vec4(q, 1.); vN = mat3(uM) * nn; }
  vW = w.xyz; vC = pow(c.rgb, vec3(2.2)); vAo = c.a; vM = mt;
#ifdef MELYSEG
  gl_Position = uAVP * w; vA = vec4(0.);
#else
  vA = uAVP * w; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w;
#endif
}`;
const FS_POLIP = GL_FEJ + GL_FENY + `
in vec3 vN, vC, vW, vO, vOn; in vec4 vA; in float vAo; flat in int vM; uniform sampler2D uHul; out vec4 o;
vec4 tri(vec3 q, vec3 n) { vec3 w = pow(abs(n) + .05, vec3(4.)); w /= w.x + w.y + w.z; return texture(uHul, q.zy) * w.x + texture(uHul, q.xz) * w.y + texture(uHul, q.xy) * w.z; }
void main() { if (uVi.z > .5 && vW.y < -.02) discard; vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 c = vC; vec4 mt = AN[vM]; float ao = vAo;
  if (vM == 9) { vec4 a = tri(vO * .16, vOn), b = tri(vO * .47 + .3, vOn), d = tri(vO * 1.25 + .7, vOn); float f = a.b * .6 + b.b * .4; c *= mix(.42, 1.35, smoothstep(.28, .72, f)); float po = smoothstep(.62, .80, b.b) * smoothstep(.35, .7, d.b); c = mix(c, vec3(.52, .24, .17), po * .7); float re = smoothstep(.55, .95, d.a); c *= 1. - .38 * re; vec3 g = vec3(b.r - .5, b.g - .5, d.r - .5) * .55 + vec3(d.g - .5, d.r - .5, a.r - .5) * .75; N = normalize(N + g); ao *= 1. - .25 * re; mt = vec4(.24, 0., 1.5, .18); }
  float sh = arnyek(vA, max(dot(N, uL.xyz), 0.)); vec3 k = feny(c, N, ao, mt, sh, vW); o = vec4(kep(k), 1.); }`;
/* ---- felhők, eső, napsugarak, szivárvány ---- */
const VS_LAP = GL_FEJ + GL_KOZOS + `layout(location=0) in vec2 s; uniform vec4 uT; uniform float uZ; out vec2 u; out vec3 vW; void main() { u = s; vec4 w = vec4(mix(uT.x, uT.z, s.x), mix(uT.y, uT.w, s.y), uZ, 1.); vW = w.xyz; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w; }`;
const GL_TM = `vec3 tm(vec3 c) { return (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); } vec3 kep(vec3 c) { return pow(clamp(tm(max(c, 0.) * uE.y), 0., 1.), vec3(1. / 2.2)); }`;
const FS_FELHO = GL_FEJ + GL_KOZOS + GL_TM + `in vec2 u; in vec3 vW; uniform sampler2D uKep; uniform vec4 uF; uniform vec4 uG; out vec4 o;   /* uF: napfény, égi fény, perem, átlátszóság; uG: tükrözött-e, villám ereje, sötétség, csúszás */
void main() { vec2 q = u; if (uG.x > .5) q.x = 1. - q.x; vec4 k = texture(uKep, q); if (k.a < .003) discard; vec3 v = k.rgb / k.a; float R = v.r * v.r * 1.55, E = v.g, B = v.b; float al = smoothstep(0., .92, k.a); float m = vW.y / 14.; float bo = borus(vW.x); vec3 c = mix(vec3(1.25, 1.08, .86), vec3(.62, .80, 1.15), bo) * R * uF.x + mix(vec3(.10, .155, .27), vec3(.27, .39, .62), clamp(m * 1.6 - .75, 0., 1.)) * E * uF.y + mix(vec3(1.5, 1.12, .62), vec3(.45, .62, 1.05), bo * step(uF.z, .2)) * B * uF.z; float vi = uG.y * exp(-abs(vW.x - uVi.x) * .085); c += vec3(.50, .55, 1.30) * vi * (.22 * E + 1.5 * B * B + .10) * 1.9; al *= uG.w > 0. ? smoothstep(1., .86, gl_FragCoord.y / uG.w) : 1.; o = vec4(kep(c), 1.) * al * uF.w; }`;
const FS_ESO = GL_FEJ + GL_KOZOS + `in vec2 u; in vec3 vW; uniform vec4 uF; out vec4 o; float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }   /* uF: közép, félszélesség, erő, képpont/méter */
void main() { float e = 0.; for (int i = 0; i < 4; i++) { float f = float(i), sz = 1.6 + f * 1.15, x = vW.x * sz + vW.y * .30 * sz + f * 17.3, c = floor(x), g = h(vec2(c, f)), v = 15. + 7. * g, y = vW.y / (2.2 + 1.5 * g) + uE.x * v / 2.6 + g * 40., k = floor(y), r = h(vec2(c, k + f * 7.)), l = fract(y); float w = abs(fract(x) - .5 - (g - .5) * .5), sv = max(.045, sz * .55 / uF.w); e += smoothstep(sv, sv * .25, w) * smoothstep(0., .25, l) * smoothstep(.75, .35, l) * step(.42, r) * (.55 + .45 * r) / (1. + f * .28); }
  float uy = (vW.y + 2.5) / 12.1, bo = exp(-pow((vW.x - uF.x) / uF.y, 4.)), al = clamp(e, 0., 1.) * .56 * uF.z * bo * smoothstep(1., .72, uy); float kod = .20 * uF.z * bo * smoothstep(-.15, .35, uy) * smoothstep(1., .55, uy); float vi = uVi.y * exp(-abs(vW.x - uVi.x) * .03); vec3 c = vec3(.70, .80, .92) * (.72 + vi * .8); o = vec4(c * al + vec3(.33, .43, .55) * kod, al + kod); }`;
const FS_SUGAR = GL_FEJ + GL_KOZOS + `in vec2 u; in vec3 vW; uniform vec4 uF; uniform sampler2D uHul; out vec4 o;   /* napsugarak a felhő résén: uF: forrás x, y, erő, szélesség */
void main() { vec2 d = vW.xy - uF.xy; if (d.y > 0.) discard; float a = d.x / (-d.y + 1.2), n = texture(uHul, vec2(a * .23 + uE.x * .004, .31)).b * .6 + texture(uHul, vec2(a * .61 - uE.x * .006, .67)).b * .4; float s = smoothstep(.42, .72, n) * exp(-a * a / (uF.w * uF.w)) * exp(d.y * .11) * smoothstep(0., 1.2, -d.y) * smoothstep(0., 1.4, vW.y); o = vec4(vec3(1., .82, .52) * s * uF.z, 0.); }`;
const FS_IV = GL_FEJ + GL_KOZOS + `in vec2 u; in vec3 vW; uniform vec4 uF; out vec4 o;   /* szivárvány: uF: közép x, y, sugár, erő */
void main() { vec2 d = vW.xy - uF.xy; float r = (length(d) - uF.z) / 2.5; if (r < -.8 || r > 1.4) discard; float t = clamp(1. - r, 0., 1.) * 5.; vec3 K[6] = vec3[6](vec3(1., .22, .16), vec3(1., .55, .14), vec3(1., .92, .30), vec3(.30, .86, .38), vec3(.24, .52, 1.), vec3(.55, .30, .92)); int i = int(min(floor(t), 4.)); vec3 c = mix(mix(K[i], K[i + 1], smoothstep(0., 1., t - float(i))), vec3(.75), .22); float a = smoothstep(-.22, .16, r) * smoothstep(1.22, .84, r), b = smoothstep(-.8, 0., r) * step(r, .05) * .07; float v = smoothstep(0., 3.2, vW.y) * smoothstep(0., .16, u.x) * smoothstep(1., .84, u.x) * (.72 + .28 * smoothstep(3., 11., vW.y)); o = vec4((c * a * .36 + vec3(b)) * uF.w * v, 0.); }`;
const FS_RETEG = GL_FEJ + GL_KOZOS + GL_TM + `in vec2 u; in vec3 vW; uniform vec4 uF; uniform float uMag; uniform sampler2D uHul; out vec4 o;   /* uF: közép, félszélesség, erő, villám */
void main() { float x = vW.x, y = vW.y; float n = texture(uHul, vec2(x / 61. + uE.x * .0035, y / 23.)).b * .55 + texture(uHul, vec2(x / 23. + uE.x * .006, y / 9. + .3)).b * .3 + texture(uHul, vec2(x / 9.5, y / 4.6 + .7)).b * .15; float bo = exp(-pow(abs(x - uF.x) / uF.y, 3.5)); float a = smoothstep(6.6, 9.4, y + (n - .5) * 5.) * smoothstep(15.2, 12.2, y + (n - .5) * 3.2) * bo * uF.z * (uMag > 0. ? smoothstep(1., .80, gl_FragCoord.y / uMag) : 1.); vec3 c = mix(vec3(.030, .050, .095), vec3(.085, .125, .21), clamp((n - .32) * 2.2 + (y - 8.) * .05, 0., 1.)); c += vec3(.36, .40, .95) * uF.w * exp(-abs(x - uVi.x) * .075) * (.20 + n * .5); o = vec4(kep(c), 1.) * clamp(a * (.55 + n * .8), 0., .96); }`;
