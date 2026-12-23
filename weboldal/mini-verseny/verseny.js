/* Zephyr – mini vitorlásverseny (a kezdőoldal alján futó dekorációs sáv). Saját, könnyű térbeli megjelenítő (WebGL2), külső programkönyvtár nélkül.
   Források: forras/mini-verseny/js/*.js – ezeket az osszerak.py fűzi egybe. Mértékegység: méter. +x jobbra, +y fel, +z a néző felé. A szél jobbról balra fúj. */
const TAU = Math.PI * 2, RAD = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
const sima = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const kozelit = (v, cel, seb, dt) => v + (cel - v) * (1 - Math.exp(-seb * dt));   /* képkockasebességtől független simítás */
const szogkul = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
function vel(mag) { let s = mag >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const v3 = (x = 0, y = 0, z = 0) => [x, y, z], ossz = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], kul = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], szor = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const pontsz = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kereszt = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], hossz = (a) => Math.hypot(a[0], a[1], a[2]);
const egys = (a) => { const l = hossz(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, kever = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/* 4×4-es mátrixok oszlopfolytonosan */
const M4 = {
  egy: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  szor(a, b, o = new Float32Array(16)) { for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  tol: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  nagy: (x, y = x, z = x) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]),
  fx(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  fy(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  fz(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
  tengely(x, y, z, a) { const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; const c = Math.cos(a), s = Math.sin(a), t = 1 - c; return new Float32Array([t * x * x + c, t * x * y + s * z, t * x * z - s * y, 0, t * x * y - s * z, t * y * y + c, t * y * z + s * x, 0, t * x * z + s * y, t * y * z - s * x, t * z * z + c, 0, 0, 0, 0, 1]); },
  lanc(...m) { let r = m[0]; for (let i = 1; i < m.length; i++) r = M4.szor(r, m[i]); return r; },
  pont: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]],
  irany: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2], m[1] * p[0] + m[5] * p[1] + m[9] * p[2], m[2] * p[0] + m[6] * p[1] + m[10] * p[2]],
  tengelyek: (x, y, z, p) => new Float32Array([x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, p[0], p[1], p[2], 1]),
  inv(m) { const a = egys([m[0], m[1], m[2]]), k = 1 / (m[0] * m[0] + m[1] * m[1] + m[2] * m[2]); void a; const o = new Float32Array(16); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o[c * 4 + r] = m[r * 4 + c] * k; const t = [m[12], m[13], m[14]]; for (let r = 0; r < 3; r++) o[12 + r] = -(o[r] * t[0] + o[4 + r] * t[1] + o[8 + r] * t[2]); o[15] = 1; return o; }   /* egyenletes nagyítású mátrix inverze */
};
const hex = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)); };   /* sRGB -> lineáris */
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
const vec4 AN[14] = vec4[14](vec4(.85,0.,.5,0.), vec4(.22,0.,1.,0.), vec4(.3,.55,3.,0.), vec4(.7,0.,.6,0.), vec4(.06,0.,1.6,0.), vec4(.34,0.,1.,0.), vec4(.95,0.,.25,.25), vec4(.5,0.,1.,0.), vec4(.55,0.,.7,.35), vec4(.16,0.,1.5,.15), vec4(.3,0.,1.1,0.), vec4(.55,0.,.5,0.), vec4(.45,0.,.8,.1), vec4(.7,0.,.4,.5));   /* érdesség, fémesség, tükrösség, átderengés */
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
  float bo = borus(vW.x), nl = dot(N, uL.xyz), sh = arnyek(vA, abs(nl)) * (1. - .84 * bo); vec3 V = uV.xyz; float elo = max(nl, 0.), hat = max(-nl, 0.);
  vec3 amb = mix(uAl.rgb, uFel.rgb, N.y * .5 + .5) + uHor.rgb * .5 * max(dot(N, V), 0.); amb *= 1. - .30 * bo; float vi = uVi.y * exp(-abs(vW.x - uVi.x) * .035); amb += vec3(.75, .85, 1.25) * vi;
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
  float bo = exp(-pow((vW.x - uF.x) / uF.y, 4.)), al = clamp(e, 0., 1.) * .56 * uF.z * bo * smoothstep(1., .72, u.y); float kod = .20 * uF.z * bo * smoothstep(0., .35, u.y) * smoothstep(1., .55, u.y); float vi = uVi.y * exp(-abs(vW.x - uVi.x) * .03); vec3 c = vec3(.70, .80, .92) * (.72 + vi * .8); o = vec4(c * al + vec3(.33, .43, .55) * kod, al + kod); }`;
const FS_SUGAR = GL_FEJ + GL_KOZOS + `in vec2 u; in vec3 vW; uniform vec4 uF; uniform sampler2D uHul; out vec4 o;   /* napsugarak a felhő résén: uF: forrás x, y, erő, szélesség */
void main() { vec2 d = vW.xy - uF.xy; if (d.y > 0.) discard; float a = d.x / (-d.y + 1.2), n = texture(uHul, vec2(a * .23 + uE.x * .004, .31)).b * .6 + texture(uHul, vec2(a * .61 - uE.x * .006, .67)).b * .4; float s = smoothstep(.42, .72, n) * exp(-a * a / (uF.w * uF.w)) * exp(d.y * .11) * smoothstep(0., 1.2, -d.y) * smoothstep(0., 1.4, vW.y); o = vec4(vec3(1., .82, .52) * s * uF.z, 0.); }`;
const FS_IV = GL_FEJ + GL_KOZOS + `in vec2 u; in vec3 vW; uniform vec4 uF; out vec4 o;   /* szivárvány: uF: közép x, y, sugár, erő */
void main() { vec2 d = vW.xy - uF.xy; float r = (length(d) - uF.z) / 2.5; if (r < -.8 || r > 1.4) discard; float t = clamp(1. - r, 0., 1.) * 5.; vec3 K[6] = vec3[6](vec3(1., .22, .16), vec3(1., .55, .14), vec3(1., .92, .30), vec3(.30, .86, .38), vec3(.24, .52, 1.), vec3(.55, .30, .92)); int i = int(min(floor(t), 4.)); vec3 c = mix(mix(K[i], K[i + 1], smoothstep(0., 1., t - float(i))), vec3(.75), .22); float a = smoothstep(-.22, .16, r) * smoothstep(1.22, .84, r), b = smoothstep(-.8, 0., r) * step(r, .05) * .07; float v = smoothstep(0., 3.2, vW.y) * smoothstep(0., .16, u.x) * smoothstep(1., .84, u.x) * (.72 + .28 * smoothstep(3., 11., vW.y)); o = vec4((c * a * .36 + vec3(b)) * uF.w * v, 0.); }`;
const FS_RETEG = GL_FEJ + GL_KOZOS + GL_TM + `in vec2 u; in vec3 vW; uniform vec4 uF; uniform float uMag; uniform sampler2D uHul; out vec4 o;   /* uF: közép, félszélesség, erő, villám */
void main() { float x = vW.x, y = vW.y; float n = texture(uHul, vec2(x / 61. + uE.x * .0035, y / 23.)).b * .55 + texture(uHul, vec2(x / 23. + uE.x * .006, y / 9. + .3)).b * .3 + texture(uHul, vec2(x / 9.5, y / 4.6 + .7)).b * .15; float bo = exp(-pow(abs(x - uF.x) / uF.y, 3.5)); float a = smoothstep(6.6, 9.4, y + (n - .5) * 5.) * smoothstep(15.2, 12.2, y + (n - .5) * 3.2) * bo * uF.z * (uMag > 0. ? smoothstep(1., .80, gl_FragCoord.y / uMag) : 1.); vec3 c = mix(vec3(.030, .050, .095), vec3(.085, .125, .21), clamp((n - .32) * 2.2 + (y - 8.) * .05, 0., 1.)); c += vec3(.36, .40, .95) * uF.w * exp(-abs(x - uVi.x) * .075) * (.20 + n * .5); o = vec4(kep(c), 1.) * clamp(a * (.55 + n * .8), 0., .96); }`;
/* ================= MOTOR: rajzolási menetek (árnyék → tükörkép → fő kép) ================= */
class Csomag {   /* modellek.bin olvasása */
  constructor(buf) { const d = new DataView(buf); if (d.getUint32(0, true) !== 0x3130564d) throw new Error("modellek: hibás fájl"); const n = d.getUint32(4, true); this.fej = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))); this.buf = buf; this.o = 8 + n; }
  bajt(o, n) { return new Uint8Array(this.buf, this.o + o, n); }
}
class Motor {
  constructor(vaszon, o = {}) {
    const gl = this.gl = vaszon.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power", depth: true, stencil: false });
    if (!gl) throw new Error("nincs WebGL2");
    this.v = vaszon; this.P = {}; this.mesh = {}; this.tex = {}; this.telefon = !!o.telefon; this.k = new Float32Array(96); this.lista = []; this.huzalok = []; this.vasznak = []; this.eg = []; this.utan = [];
    this.ubo = gl.createBuffer(); gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferData(gl.UNIFORM_BUFFER, this.k.byteLength, gl.DYNAMIC_DRAW); gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, this.ubo);
    this.egy = [1, 1, 1]; this.R0 = new Float32Array(160); for (let i = 0; i < 10; i++) this.R0.set(M4.egy(), i * 16);
    this.negyzet = this.vao([[new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), [[0, 2, gl.FLOAT, false, 8, 0]]]]);
    this.prog("test", VS_TEST, FS_TEST); this.prog("testM", VS_TEST.replace("#ifdef MELYSEG", "#if 1"), FS_MELY); this.prog("huzal", VS_HUZAL, FS_HUZAL); this.prog("vaszon", VS_VASZON, FS_VASZON); this.prog("vaszonM", VS_VASZON.replace("#ifdef MELYSEG", "#if 1"), FS_MELY); this.prog("viz", VS_VIZ, FS_VIZ); this.prog("matrica", VS_VASZON, FS_MATRICA); this.matricak = []; this.prog('korong', VS_KORONG, FS_KORONG); this.korongok = []; this.vA = new Float32Array(8 * 2 * 400); this.vN = 0; { const q = this.vao([[this.vA, [[0, 3, gl.FLOAT, false, 32, 0], [1, 4, gl.FLOAT, false, 32, 12], [2, 1, gl.FLOAT, false, 32, 28]], true]]); this.vV = q.v; this.vB = q.B[0]; } this.M0 = M4.egy();
    this.arnyW = this.telefon ? 2048 : 4096; this.arnyH = this.telefon ? 256 : 512; this.arny = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.arny); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, this.arnyW, this.arnyH);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    this.arnyF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.arnyF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.arny, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    this.tukT = gl.createTexture(); this.tukD = gl.createRenderbuffer(); this.tukF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.tex.hul = this.zajkep(); this.meret(o.w || 300, o.h || 130, o.dpr || 1);
  }
  prog(nev, vs, fs) {
    const gl = this.gl, mk = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(nev + ": " + gl.getShaderInfoLog(h)); return h; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(nev + ": " + gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); if (a) { const nm = a.name.replace("[0]", ""); u[nm] = gl.getUniformLocation(p, a.name); } }
    const bi = gl.getUniformBlockIndex(p, "Kozos"); if (bi !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, bi, 0); gl.useProgram(p); if (u.uArny) gl.uniform1i(u.uArny, 7); return (this.P[nev] = { p, u });
  }
  vao(bufs, idx) { const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v); const B = []; for (const [adat, at, dyn] of bufs) { const b = gl.createBuffer(); B.push(b); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, adat, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); for (const [loc, n, tip, nrm, st, of, egesz, oszt] of at) { gl.enableVertexAttribArray(loc); if (egesz) gl.vertexAttribIPointer(loc, n, tip, st, of); else gl.vertexAttribPointer(loc, n, tip, nrm, st, of); if (oszt) gl.vertexAttribDivisor(loc, oszt); } } if (idx) { const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); } gl.bindVertexArray(null); return { v, B }; }
  modell(cs, nev) {
    const e = cs.fej[nev]; if (!e) throw new Error("nincs ilyen modell: " + nev); const gl = this.gl; const v = this.vao([[cs.bajt(e.vo, e.v * 16), [[0, 3, gl.SHORT, true, 16, 0], [1, 2, gl.UNSIGNED_BYTE, false, 16, 6, true], [2, 4, gl.BYTE, true, 16, 8], [3, 4, gl.UNSIGNED_BYTE, true, 16, 12]]]], cs.bajt(e.io, e.i * e.iw));
    const m = { vao: v.v, n: e.i, tip: e.iw === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, K: e.k, F: e.f, r: {}, p: e.p, nev }; e.r.forEach(([a, f], i) => { m.r[a] = { i, f }; }); if (e.l) { m.hv = this.vao([[cs.bajt(e.lo, e.l * 32), [[0, 3, gl.FLOAT, false, 32, 0], [1, 4, gl.FLOAT, false, 32, 12], [2, 1, gl.FLOAT, false, 32, 28]]]]).v; m.hn = e.l; } return (this.mesh[nev] = m);
  }
  kepbol(forras, o = {}) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !o.bmp); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !o.bmp); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, forras); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); const w = o.ism ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  zajkep() {   /* ismétlődő hullámkép: r,g meredekség, b magasság, a hab-zaj */
    const N = 256, d = new Uint8Array(N * N * 4), gx = new Float32Array(N * N), gz = new Float32Array(N * N), hh = new Float32Array(N * N), R = vel(77), S = new Float32Array(N); for (let i = 0; i < N; i++) S[i] = Math.sin(i / N * TAU);
    for (let q = 0; q < 84; q++) { const k = 3 + Math.floor(Math.pow(R(), 1.35) * 27), an = (R() - .5) * 2.7, kx = Math.round(k * Math.cos(an)), kz = Math.round(k * Math.sin(an) * 1.15), kk = Math.hypot(kx, kz) || 1, am = .9 / Math.pow(kk, 1.08) * (kk < 5 ? .55 : 1), f = Math.floor(R() * N); for (let y = 0; y < N; y++) { let i = y * N; for (let x = 0; x < N; x++, i++) { const a = (kx * x + kz * y + f) & (N - 1), s = S[a], c = S[(a + 64) & 255], e = 1 + .6 * s; hh[i] += am * s * e; gx[i] += am * kx * c * (1 + 1.2 * s); gz[i] += am * kz * c * (1 + 1.2 * s); } } }
    /* hab: sejtes, buborékos zaj */
    const C = 90, px = [], py = []; for (let i = 0; i < C; i++) { px.push(R() * N); py.push(R() * N); }
    let mx = 0, mh = 0; for (let i = 0; i < N * N; i++) { mx += Math.abs(gx[i]) + Math.abs(gz[i]); mh += Math.abs(hh[i]); } mx = mx / (2 * N * N) * 4.2; mh = mh / (N * N) * 3.4;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; let a = 1e9, b = 1e9; for (let k = 0; k < C; k++) { let dx = Math.abs(px[k] - x), dy = Math.abs(py[k] - y); if (dx > 128) dx = N - dx; if (dy > 128) dy = N - dy; const q = dx * dx + dy * dy; if (q < a) { b = a; a = q; } else if (q < b) b = q; } const w = 1 - clamp((Math.sqrt(b) - Math.sqrt(a)) / 11), ho = clamp(.5 + hh[i] / mh * .5); d[i * 4] = clamp(.5 + gx[i] / mx * .5) * 255; d[i * 4 + 1] = clamp(.5 + gz[i] / mx * .5) * 255; d[i * 4 + 2] = ho * 255; d[i * 4 + 3] = clamp(w * .75 + ho * .4) * 255; }
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t;
  }
  meret(w, h, dpr) {   /* w, h: CSS-képpont */
    const gl = this.gl, W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); if (this.W === W && this.H === H) return; this.W = W; this.H = H; this.w = w; this.h = h; this.dpr = dpr; this.v.width = W; this.v.height = H;
    const tw = this.tw = Math.max(2, W >> 1), th = this.th = Math.max(2, H >> 1); gl.bindTexture(gl.TEXTURE_2D, this.tukT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.tukD); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, tw, th); gl.bindFramebuffer(gl.FRAMEBUFFER, this.tukF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tukT, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.tukD); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  kamera(S, dol, alap, cx = 0, o = {}) {   /* párhuzamos vetítés: S képpont/méter, dol: lefelé nézés szöge, alap: a z=0 sáv vízvonala a vászon aljától (CSS képpont) */
    const c = Math.cos(dol), s = Math.sin(dol), w = this.w, h = this.h, D = o.mely || 160; this.S = S; this.sinp = s; this.cosp = c; this.alap = alap; this.cx = cx; this.fel = w / 2 / S;
    /* képernyő: X = (x-cx)·S; Y = alap + S·(y·c − z·s); mélység = y·s + z·c */
    this.VP = new Float32Array([2 * S / w, 0, 0, 0, 0, 2 * S * c / h, -s / D, 0, 0, -2 * S * s / h, -c / D, 0, -2 * S * cx / w, 2 * alap / h - 1, 0, 1]); this.TVP = M4.szor(this.VP, M4.nagy(1, -1, 1)); this.V = [0, s, c];
  }
  yKep(x, y, z) { return [(x - this.cx) * this.S + this.w / 2, this.alap + this.S * (y * this.cosp - z * this.sinp)]; }
  arnyKamera(L, z0, z1, ymax) {
    const r = egys(kul([1, 0, 0], szor(L, L[0]))), u = kereszt(L, r), x0 = this.cx - this.fel - 8, x1 = this.cx + this.fel + 8; let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    for (const x of [x0, x1]) for (const y of [-.5, ymax]) for (const z of [z0, z1]) { const p = [x, y, z], q = [pontsz(p, r), pontsz(p, u), pontsz(p, L)]; for (let k = 0; k < 3; k++) { a[k] = Math.min(a[k], q[k]); b[k] = Math.max(b[k], q[k]); } }
    const sx = 2 / (b[0] - a[0]), sy = 2 / (b[1] - a[1]), sz = -2 / (b[2] - a[2] + 2); this.AVP = new Float32Array([r[0] * sx, u[0] * sy, L[0] * sz, 0, r[1] * sx, u[1] * sy, L[1] * sz, 0, r[2] * sx, u[2] * sy, L[2] * sz, 0, -(a[0] + b[0]) / 2 * sx, -(a[1] + b[1]) / 2 * sy, -(a[2] + b[2]) / 2 * sz, 1]);
  }
  kozos(f, tukor) { const k = this.k, gl = this.gl; k.set(this.VP, 0); k.set(this.TVP, 16); k.set(this.AVP, 32); const v = (i, a, w = 0) => { k[i] = a[0]; k[i + 1] = a[1]; k[i + 2] = a[2]; k[i + 3] = a.length > 3 ? a[3] : w; }; v(48, f.L); v(52, f.nap); v(56, f.fel); v(60, f.al); v(64, f.hor); v(68, f.zen); v(72, f.viz); v(76, this.V); v(80, [f.t, f.exp, f.szel || 0, f.arny == null ? 1 : f.arny]); v(84, [f.vx || 0, f.vi || 0, tukor ? 1 : 0, f.vihar || 0]); v(88, f.cs); v(92, f.borus || [0, 1, 0, 0]); gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, k); }
  /* rajzolandók gyűjtése */
  tiszta() { this.vN = 0; if (this.bubok) this.bubok.length = 0; this.korongok.length = this.matricak.length = this.lista.length = this.vasznak.length = this.eg.length = this.utan.length = 0; }
  test(m, M, o = {}) { this.lista.push({ m, M, R: o.R, T: o.T, haj: o.haj, ki: o.ki, a: o.a == null ? 1 : o.a, arny: o.arny !== false, tuk: o.tuk !== false, huz: o.huz == null ? 1 : o.huz }); }
  vaszon(g, M, o) { this.vasznak.push({ g, M, ...o }); }
  _testek(P, mely, tukor) {
    const gl = this.gl, u = P.u; gl.useProgram(P.p);
    for (const q of this.lista) { if (mely ? !q.arny || q.a < 1 : tukor && !q.tuk) continue; gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniform3fv(u.uK, q.m.K); gl.uniform3fv(u.uF, q.m.F); if (u.uR) gl.uniformMatrix4fv(u.uR, false, q.R || this.R0); if (u.uHaj) gl.uniform4fv(u.uHaj, q.haj || [0, 0, 0, 0]); if (!mely) { if (u.uT) gl.uniform3fv(u.uT, q.T || (this.T0 || (this.T0 = new Float32Array(18).fill(1)))); gl.uniform4f(u.uKi, ...(q.ki || this.egy), q.a); } gl.bindVertexArray(q.m.vao); gl.drawElements(gl.TRIANGLES, q.m.n, q.m.tip, 0); }
  }
  matrica(g, M, kep, mt) { this.matricak.push({ g, M, kep, mt: mt || [.22, 0, 1, 0] }); }
  /* kötél, drót két vagy több pont között (sRGB szín 0..1) */
  vonal(pts, c = [.9, .92, .95], a = .8) { const A = this.vA; for (let i = 0; i < pts.length - 1 && this.vN < 796; i++) for (const p of [pts[i], pts[i + 1]]) { const o = this.vN++ * 8; A[o] = p[0]; A[o + 1] = p[1]; A[o + 2] = p[2]; A[o + 3] = c[0]; A[o + 4] = c[1]; A[o + 5] = c[2]; A[o + 6] = a; A[o + 7] = 0; } }
  /* gyorsan forgó légcsavar: M a tengely (helyi y) iránya és helye, R sugár, n lapátszám */
  korong(M, R, n, fazis, a = 1, c = [.09, .10, .11], veg = [.9, .75, .1]) { this.korongok.push({ M, R, n, f: fazis, a, c, veg }); }
  _korongok() { if (!this.korongok.length) return; const gl = this.gl, P = this.P.korong, u = P.u; gl.useProgram(P.p); gl.bindVertexArray(this.negyzet.v); for (const q of this.korongok) { gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniform4f(u.uP, q.R, q.n, q.f, q.a); gl.uniform3fv(u.uC, q.c); gl.uniform3fv(u.uV2, q.veg); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }
  /* világban álló sík kép (felhő, eső, sugár, szivárvány) */
  lap(P, z, x0, y0, x1, y1, tolt) { const gl = this.gl, u = P.u; gl.useProgram(P.p); gl.uniform4f(u.uT, x0, y0, x1, y1); gl.uniform1f(u.uZ, z); tolt(u); gl.bindVertexArray(this.negyzet.v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  _matricak() { if (!this.matricak.length) return; const gl = this.gl, P = this.P.matrica, u = P.u; gl.useProgram(P.p); gl.uniform1i(u.uKep, 0); gl.activeTexture(gl.TEXTURE0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -2); for (const q of this.matricak) { gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniform4fv(u.uMt, q.mt); gl.bindTexture(gl.TEXTURE_2D, q.kep); gl.bindVertexArray(q.g.v); gl.drawArrays(gl.TRIANGLES, 0, q.g.n); } gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); }
  _vasznak(P, mely) { const gl = this.gl, u = P.u; if (!this.vasznak.length) return; gl.useProgram(P.p); if (!mely) { gl.uniform1i(u.uKep, 0); gl.uniform1i(u.uJel, 1); } for (const q of this.vasznak) { gl.uniformMatrix4fv(u.uM, false, q.M); if (!mely) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.kep); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, q.jel || q.kep); gl.uniform4fv(u.uJk, q.jk || [0, 0, 0, 0]); gl.uniform2f(u.uAt, q.at == null ? .55 : q.at, q.a == null ? 1 : q.a); gl.uniform4fv(u.uBelso, q.belso || [0, 0, 0, 0]); } gl.bindVertexArray(q.g.vao); gl.drawElements(gl.TRIANGLES, q.g.n, gl.UNSIGNED_SHORT, 0); } }
  _huzalok(P) { const gl = this.gl, u = P.u; gl.useProgram(P.p); for (const q of this.lista) if (q.m.hv && q.huz > 0) { gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniformMatrix4fv(u.uR, false, q.R || this.R0); gl.uniform1f(u.uA, q.huz * q.a); gl.bindVertexArray(q.m.hv); gl.drawArrays(gl.LINES, 0, q.m.hn); } if (this.vN) { gl.bindBuffer(gl.ARRAY_BUFFER, this.vB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.vA, 0, this.vN * 8); gl.uniformMatrix4fv(u.uM, false, this.M0); gl.uniformMatrix4fv(u.uR, false, this.R0); gl.uniform1f(u.uA, 1.35); gl.bindVertexArray(this.vV); gl.drawArrays(gl.LINES, 0, this.vN); } }
  kepkocka(f) {
    const gl = this.gl; this.arnyKamera(f.L, -18, 13, 17);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.depthMask(true); this.kozos(f, false);
    /* 1. árnyék */
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, this.arnyF); gl.viewport(0, 0, this.arnyW, this.arnyH); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 2); this._testek(this.P.testM, true); this._vasznak(this.P.vaszonM, true); if (this.emberek) this.emberek.rajz(this, "arny"); if (this.polip) this.polip.rajz(this, "arny"); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, this.arny);
    /* 2. tükörkép a vízhez */
    this.kozos(f, true); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, this.tukF); gl.viewport(0, 0, this.tw, this.th); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.frontFace(gl.CW); this._reteg(this.eg, true); this._testek(this.P.test, false, true); this._vasznak(this.P.vaszon); this._matricak(); if (this.emberek) this.emberek.rajz(this, "tukor"); if (this.polip) this.polip.rajz(this, "tukor"); this._reteg(this.utan, true); gl.frontFace(gl.CCW);
    /* 3. fő kép */
    this.kozos(f, false); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.W, this.H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this._reteg(this.eg, false);
    this._testek(this.P.test); this._vasznak(this.P.vaszon); this._matricak(); if (this.emberek) this.emberek.rajz(this, "kep"); if (this.polip) this.polip.rajz(this, "kep");
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); this._huzalok(this.P.huzal); gl.depthMask(true);
    { const P = this.P.viz, u = P.u; gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex.hul); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, this.tukT); gl.uniform1i(u.uHul, 0); gl.uniform1i(u.uTuk, 6); const zk = this.alap / (this.S * this.sinp) + .5, zt = -(f.vizTeto - this.alap) / (this.S * this.sinp); gl.uniform4f(u.uTer, this.cx - this.fel - 1, this.cx + this.fel + 1, zk, zt); gl.uniform4f(u.uP, f.hullam, f.csx, f.csw, f.halv); gl.uniform4fv(u.uSz, f.lokes || [0, 0, 1, 0]); gl.bindVertexArray(this.negyzet.v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.depthMask(false); this._korongok(); this._reteg(this.utan, false); gl.depthMask(true); gl.disable(gl.BLEND); if (this._bub) this._bub();
  }
  _reteg(l, tukor) { for (const f of l) f(this, tukor); }
}
/* ================= VITORLÁK: élő vászon ================= */
class Vaszon {   /* nu × nv rács, képkockánként újraszámolt helyekkel és normálisokkal; elem: hely(3) normál(3) uv(2) */
  constructor(mo, nu, nv) { this.nu = nu; this.nv = nv; this.db = (nu + 1) * (nv + 1); this.a = new Float32Array(this.db * 8); const I = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = j * (nu + 1) + i; I.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1); } const gl = mo.gl, q = mo.vao([[this.a, [[0, 3, gl.FLOAT, false, 32, 0], [1, 3, gl.FLOAT, false, 32, 12], [2, 2, gl.FLOAT, false, 32, 24]], true]], new Uint16Array(I)); this.vao = q.v; this.b = q.B[0]; this.n = I.length; this.mo = mo; this.p = [0, 0, 0, 0, 0]; }
  szamol(f) {   /* f(u, v, p): p = [x, y, z, tu, tv] */
    const { nu, nv, a, p } = this, w = (nu + 1) * 8; for (let j = 0, k = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, k += 8) { f(i / nu, j / nv, p); a[k] = p[0]; a[k + 1] = p[1]; a[k + 2] = p[2]; a[k + 6] = p[3]; a[k + 7] = p[4]; }
    for (let j = 0, k = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, k += 8) { const l = i ? k - 8 : k, r = i < nu ? k + 8 : k, d = j ? k - w : k, u = j < nv ? k + w : k; const ax = a[r] - a[l], ay = a[r + 1] - a[l + 1], az = a[r + 2] - a[l + 2], bx = a[u] - a[d], by = a[u + 1] - a[d + 1], bz = a[u + 2] - a[d + 2]; let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const s = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) + 1e-9); a[k + 3] = nx * s; a[k + 4] = ny * s; a[k + 5] = nz * s; }
    const gl = this.mo.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, a);
  }
}
const hajlat = (u) => { const q = Math.pow(u, .78); return 4 * q * (1 - q); };   /* a vászon hasa: a legmélyebb pont kicsit a közép előtt */
/* Grósz. r: {nyak, fej, E, has}; s: {b: bumszög (+ jobbra), h: has iránya és mértéke -1..1, l: lobogás 0..1, cs: csavarodás, t} */
function groszAlak(r, s) {
  const N = r.nyak, F = r.fej, P = F[1] - N[1]; const { b, h, l, t } = s, sz = Math.sign(h) || 1;
  return (u, v, p) => {
    const c = r.E * (Math.pow(1 - v, .6) * .97 + .045), bv = b + sz * (s.cs || .16) * v * (.35 + .65 * Math.abs(h)), co = Math.cos(bv), si = Math.sin(bv);
    let m = c * (.075 + .055 * Math.sin(Math.PI * Math.min(1, v * 1.05)) + .02 * v) * hajlat(u) * h; const A = l * c * Math.pow(u, 1.25) * (.055 + .05 * v);
    m += A * (Math.sin(u * 7.5 - t * 15 + v * 4) + .55 * Math.sin(u * 13 - t * 23.5 + v * 9 + 1.3) + .3 * Math.sin(v * 17 + t * 19)); const x = c * u * (1 - .05 * l * u);
    p[0] = lerp(N[0], F[0], v) + .10 * Math.sin(Math.PI * v) - co * x + si * m; p[1] = N[1] + P * v - .10 * u * (1 - v) * (1 - v) + .12 * l * u * Math.sin(t * 11 + v * 6) * (1 - v); p[2] = si * x + co * m; p[3] = c * u / r.E; p[4] = v;
  };
}
/* Fock / génua. r: {al, fel, L, em}; s: {g: szög, h: has, l: lobogás, ro: rövidülés 0..1 (áthúzáskor), t} */
function fockAlak(r, s) {
  const A = r.al, F = r.fel, fe = s.fe == null ? 1 : s.fe, le = 1 - fe, fy = r.fed == null ? 1.32 : r.fed; const { g, h, l, t } = s, ro = s.ro || 0, sz = Math.sign(h) || 1, lazul = 1 - le * .75;
  return (u, v, p) => {   /* fe: felhúzva 0..1 – leeresztéskor az alja redőkben a fedélzetre gyűlik, a teteje a merevítőn csúszik lefelé */
    const vs = v - le, w = Math.max(0, vs), c = r.L * (Math.pow(1 - v, 1.02) + .02) * (1 - ro * .3 * (1 - v * .4)) * lazul, gv = g + sz * .22 * v * Math.abs(h), co = Math.cos(gv), si = Math.sin(gv);
    let m = c * (.11 + .05 * v) * hajlat(u) * h * lazul; const am = l * c * Math.pow(u, .85) * (.12 + .11 * (1 - v)), nagyh = l * l * c * u * (.30 * Math.sin(u * 3.9 - t * 6.4 + v * 2.6) + .16 * Math.sin(t * 9.1 + v * 4.4)); m += nagyh; m += am * (Math.sin(u * 6.2 - t * 13.5 + v * 5.5) + .6 * Math.sin(u * 11.5 - t * 21 + v * 11 + 2.1) + .35 * Math.sin(u * 19 - t * 30 + v * 3));
    const x = c * u, ls = -.05 * Math.sin(Math.PI * v) * r.L * Math.abs(h) * .25; p[0] = lerp(A[0], F[0], w) - co * x + si * m; p[1] = lerp(A[1], F[1], w) + r.em * u * (1 - v) * lazul - le * u * .5 * Math.min(1, w * 8) + am * .5 * Math.sin(t * 17 + u * 5 + v * 13) * u; p[2] = si * x + co * m + sz * ls; p[3] = c / lazul * u / r.L; p[4] = v;
    if (le > 0) { const hev = 1 - sima(-.02, .10, vs); if (hev > 0) { const a = v * 34 + u * 3.7, ny = .35 + .65 * sima(0, .5, le), hx = A[0] - .30 - 2.2 * (u * (1 - v * .45) * .6 + .4 * (.5 + .5 * Math.sin(v * 13.3))) * ny, hy = fy + .04 + .13 * (.5 + .5 * Math.sin(a * 1.3 + u * 7)) * (1.1 - Math.abs(u - .5)), hz = .5 * Math.sin(a) * (1 - .55 * clamp((hx - 3.2) / 1.6)); p[0] = lerp(p[0], hx, hev); p[1] = lerp(p[1], hy, hev); p[2] = lerp(p[2], hz, hev); } p[1] = Math.max(p[1], fy + .03); }
  };
}
/* Spinakker. r: {fej, y0, W, D}; s: {fel: 0..1 felhúzás, ny: 0..1 kinyílás, old: a szél felőli (rúd-) oldal +1/-1, t, lb: lobogás, el: előrébb/oldalra dőlés, csom: összegyűjtés pontja} */
function spiAlak(r, s) {
  const { fel, ny, old, t } = s, lb = s.lb || 0, yb = r.fed || 1.3, fy = lerp(yb + .15, r.fej[1], fel), ho = r.fej[1] - r.y0; const q = 1 + .035 * Math.sin(t * 1.9) + .02 * Math.sin(t * 3.1 + 1);
  return (u, v, p) => {
    const a = (u - .5) * Math.PI, sa = Math.sin(a), ca = Math.cos(a); const nyit = sima(0, 1, ny * 1.75 - (1 - v) * .75), kc = 1 - nyit, y = fy - (1 - v) * ho, lent = Math.max(0, yb + .1 - y);   /* ami még a zsákban van, az a fedélzeten gyűlik */
    const wv = Math.pow(Math.sin(Math.PI * clamp(.16 + v * .84, 0, 1)), .62) * Math.pow(1 - Math.pow(v, 5), .8), dv = Math.pow(Math.sin(Math.PI * clamp(.24 + v * .76, 0, 1)), .7) * Math.pow(1 - Math.pow(v, 6), .7);
    const W = r.W * wv * q, D = r.D * dv * q, csav = kc * (v * 7 + t * 1.2), kis = (.16 + .22 * (1 - v)) * (.55 + .9 * Math.sin(Math.PI * Math.min(1, v * 1.2)));
    let z = W * Math.sign(sa) * Math.pow(Math.abs(sa), .92), x = D * Math.pow(Math.max(0, ca), .82); const zc = kis * Math.sin(a * 1.6 + csav), xc = kis * Math.cos(a * 1.6 + csav) + .25 * Math.sin(v * 5 + t * 5) * kc * v;
    const lo = lb * nyit * .34 * Math.sin(u * 9 + v * 8 - t * 12) * (1 - v * .4) + kc * nyit * 1.5 * Math.sin(u * 11 + v * 6 - t * 14) + ny * .05 * Math.sin(u * 15 + v * 11 - t * 8); z = lerp(zc, z, nyit) + lo * .5; x = lerp(xc, x, nyit) + lo;
    const ax = lerp(lerp(r.x0 + .9, r.fej[0], sima(0, .9, v)), lerp(r.tx || 4.1, r.fej[0] + .15, Math.pow(clamp((y - yb) / Math.max(.5, r.fej[1] - yb)), .9)) + (.55 + .35 * Math.sin(t * 2.3)) * Math.sin(Math.PI * v) * sima(.45, 1, fel), kc);
    p[0] = ax + x + (s.el || 0) * nyit; p[1] = y - (1 - Math.pow(Math.abs(sa), 2)) * .75 * Math.pow(1 - v, 3) * nyit + .35 * nyit * Math.pow(1 - v, 2) * (sa * old > 0 ? .1 : -.1); p[2] = z + old * .35 * nyit * (1 - v) + (s.ol || 0) * nyit - old * kc * (.55 * Math.sin(Math.PI * Math.min(1, v * 1.15)) + .15) * sima(.2, .7, fel); p[3] = u; p[4] = v;
    if (lent > 0) { const k = clamp(lent / .5); p[0] = lerp(p[0], (r.tx || 4.1) - .55 + .42 * Math.sin(v * 37 + u * 5), k); p[1] = lerp(p[1], yb + .05 + .13 * (.5 + .5 * Math.sin(u * 13 + v * 21)), k); p[2] = lerp(p[2], .36 * Math.sin(v * 29 + u * 9), k); }
  };
}
/* ---- vitorlaképek (egyszer rajzolódnak ki) ---- */
function vlap(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; }
function groszKep(o) {   /* o: szin, varrat, lec, szam, jel, sav */
  return vlap(256, 640, (g, w, h) => { g.fillStyle = o.szin; g.fillRect(0, 0, w, h); const Y = (v) => h * (1 - v);
    if (o.sugaras !== false) { g.strokeStyle = o.varrat; g.lineWidth = 1.1; for (const [x, y, a0, a1, L, n] of [[w * 1.0, h, Math.PI, Math.PI * 1.47, h * .52, 9], [0, h, -Math.PI * .5, 0, h * .30, 7], [w * .05, 0, .02, Math.PI * .5, h * .34, 6]]) for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); } }
    g.strokeStyle = o.varrat; g.lineWidth = 1.4; for (let k = 1; k < 11; k++) { const y = Y(k / 11 - .02); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w * .5, y + 7, w, y - 5); g.stroke(); }
    (o.savok || []).forEach(([v0, v1, c]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, Y(v0)); g.lineTo(w, Y(v0) - 26); g.lineTo(w, Y(v1) - 26); g.lineTo(0, Y(v1)); g.fill(); });
    [.18, .36, .55, .74, .88].forEach((v) => { const y = Y(v); g.strokeStyle = o.lec; g.lineWidth = 4.2; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y - 6); g.stroke(); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, y - 2.6); g.lineTo(w, y - 8.6); g.stroke(); });
    g.fillStyle = "rgba(30,40,55,.55)"; g.fillRect(0, 0, 4, h); for (const v of [.12, .24]) { g.fillStyle = "rgba(40,50,62,.35)"; for (let x = 14; x < w; x += 24) { g.beginPath(); g.arc(x, Y(v), 1.8, 0, TAU); g.fill(); } } });
}
function fockKep(o) { return vlap(256, 640, (g, w, h) => { g.fillStyle = o.szin; g.fillRect(0, 0, w, h); (o.csikok || []).forEach(([a, b, c]) => { g.fillStyle = c; const y = (q) => h * (1 - q); g.beginPath(); g.moveTo(0, y(a)); g.bezierCurveTo(w * .4, y(a) - 4, w * .7, y(a) + 34, w, y(a) + 78); g.lineTo(w, y(b) + 78); g.bezierCurveTo(w * .7, y(b) + 34, w * .4, y(b) - 4, 0, y(b)); g.fill(); });
  g.strokeStyle = o.varrat; g.lineWidth = 1.1; for (let i = 0; i <= 8; i++) { const a = Math.PI + Math.PI * .46 * i / 8; g.beginPath(); g.moveTo(w, h); g.lineTo(w + Math.cos(a) * h * .5, h + Math.sin(a) * h * .5); g.stroke(); } g.lineWidth = 1.4; for (let k = 1; k < 10; k++) { const y = h * (1 - k / 10); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w * .4, y + 5, w, y + 16); g.stroke(); }
  if (o.szel) { g.fillStyle = o.szel; g.fillRect(0, h - 13, w, 13); g.save(); g.beginPath(); for (let v = 0; v <= 1.001; v += .05) { const x = (Math.pow(1 - v, 1.02) + .02) * w; v === 0 ? g.moveTo(x, h) : g.lineTo(x, h * (1 - v)); } for (let v = 1; v >= -.001; v -= .05) { const x = Math.max(0, (Math.pow(Math.max(0, 1 - v), 1.02) + .02) * w - 15); g.lineTo(x, h * (1 - v)); } g.fill(); g.restore(); } }); }
function spiKep(o) { return vlap(512, 512, (g, w, h) => { const S = o.savok; let y0 = 0; g.fillStyle = S[0][1]; g.fillRect(0, 0, w, h); for (const [m, c] of S) { const y1 = y0 + m * h; g.fillStyle = c; g.beginPath(); const iv = (y) => 26 * Math.sin(Math.PI * y / h); g.moveTo(0, y0); g.quadraticCurveTo(w / 2, y0 + iv(y0) * 2, w, y0); g.lineTo(w, y1 + 1); g.quadraticCurveTo(w / 2, y1 + 1 + iv(y1) * 2, 0, y1 + 1); g.fill(); y0 = y1; }
  if (o.kozep) { g.fillStyle = o.kozep; g.beginPath(); g.moveTo(w * .5, 0); g.bezierCurveTo(w * .62, h * .3, w * .66, h * .7, w * .6, h); g.lineTo(w * .4, h); g.bezierCurveTo(w * .34, h * .7, w * .38, h * .3, w * .5, 0); g.fill(); }
  if (o.kocka) { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) { g.fillStyle = o.kocka; g.fillRect(i * w / 4, h * (.18 + j * .27), w / 4, h * .27); } }
  g.strokeStyle = o.varrat; g.lineWidth = 1.3; for (let k = 1; k < 12; k++) { const y = k * h / 12, iv = 26 * Math.sin(Math.PI * y / h); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w / 2, y + iv * 2, w, y); g.stroke(); } for (const [x, y, s] of [[0, h, 1], [w, h, -1]]) for (let i = 1; i < 11; i++) { const a = -Math.PI / 2 * i / 11; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * Math.cos(a) * h * .55, y + Math.sin(a) * h * .55); g.stroke(); } for (let i = -7; i <= 7; i++) { g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2 + i * w * .11, h * .34); g.stroke(); } }); }
function szamKep(sorok, c) { return vlap(256, 256, (g, w, h) => { g.fillStyle = c; g.textAlign = "center"; g.textBaseline = "middle"; sorok.forEach(([s, y, m, st]) => { let f = m; do { g.font = `${st || 900} ${f}px "Saira Semi Condensed", "Arial Narrow", Arial, sans-serif`; f -= 2; } while (g.measureText(s).width > w * .96 && f > 8); g.fillText(s, w / 2, y); }); }); }
function hullamJel(g, x, y, m, c) { g.strokeStyle = c; g.lineWidth = m * .2; g.lineCap = "round"; for (const d of [0, m * .42]) { g.beginPath(); g.moveTo(x - m, y + d + m * .12); g.bezierCurveTo(x - m * .5, y + d - m * .5, x - m * .1, y + d + m * .5, x + m * .35, y + d); g.quadraticCurveTo(x + m * .7, y + d - m * .28, x + m, y + d - m * .02); g.stroke(); } }
/* ================= EMBEREK: csontozott, példányosítva rajzolt élethű alakok ================= */
const CS = { med: 0, der: 1, mell: 2, nyak: 3, fej: 4, kuJ: 5, kaJ: 6, alJ: 7, keJ: 8, kuB: 9, kaB: 10, alB: 11, keB: 12, coJ: 13, szJ: 14, laJ: 15, coB: 16, szB: 17, laB: 18 };
/* 3×3-as forgatások oszlopfolytonosan */
const m3 = {
  egy: () => [1, 0, 0, 0, 1, 0, 0, 0, 1],
  szor: (a, b) => [a[0] * b[0] + a[3] * b[1] + a[6] * b[2], a[1] * b[0] + a[4] * b[1] + a[7] * b[2], a[2] * b[0] + a[5] * b[1] + a[8] * b[2], a[0] * b[3] + a[3] * b[4] + a[6] * b[5], a[1] * b[3] + a[4] * b[4] + a[7] * b[5], a[2] * b[3] + a[5] * b[4] + a[8] * b[5], a[0] * b[6] + a[3] * b[7] + a[6] * b[8], a[1] * b[6] + a[4] * b[7] + a[7] * b[8], a[2] * b[6] + a[5] * b[7] + a[8] * b[8]],
  v: (a, p) => [a[0] * p[0] + a[3] * p[1] + a[6] * p[2], a[1] * p[0] + a[4] * p[1] + a[7] * p[2], a[2] * p[0] + a[5] * p[1] + a[8] * p[2]],
  vissza: (a, p) => [a[0] * p[0] + a[1] * p[1] + a[2] * p[2], a[3] * p[0] + a[4] * p[1] + a[5] * p[2], a[6] * p[0] + a[7] * p[1] + a[8] * p[2]],
  x(a) { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, s, 0, -s, c]; }, y(a) { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 1, 0, s, 0, c]; }, z(a) { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, -s, c, 0, 0, 0, 1]; },
  t(k, a) { const c = Math.cos(a), s = Math.sin(a), t = 1 - c, [x, y, z] = k; return [t * x * x + c, t * x * y + s * z, t * x * z - s * y, t * x * y - s * z, t * y * y + c, t * y * z + s * x, t * x * z + s * y, t * y * z - s * x, t * z * z + c]; },
  baz(d, n) { const k = kereszt(d, n); return [d[0], d[1], d[2], n[0], n[1], n[2], k[0], k[1], k[2]]; },   /* d és n merőleges egységvektorok */
  igaz(d1, n1, d0, n0) { const A = m3.baz(d1, n1), B = m3.baz(d0, n0); return m3.szor(A, [B[0], B[3], B[6], B[1], B[4], B[7], B[2], B[5], B[8]]); }   /* az a forgatás, amely d0->d1, n0->n1 */
};
const meroleges = (v, u) => { const k = pontsz(v, u); let w = [v[0] - u[0] * k, v[1] - u[1] * k, v[2] - u[2] * k], l = hossz(w); if (l < 1e-4) { w = Math.abs(u[1]) < .9 ? [-u[1] * u[0], 1 - u[1] * u[1], -u[1] * u[2]] : [1 - u[0] * u[0], -u[0] * u[1], -u[0] * u[2]]; l = hossz(w); } return [w[0] / l, w[1] / l, w[2] / l]; };
const EMB_ANYAG = "int[29](8,8,8,8,8,8,8,8,6,6,6,0,1,4,6,6,6,6,6,3,6,12,6,6,1,4,6,6,6)";
const VS_EMBER = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec3 p; layout(location=1) in uvec2 rt; layout(location=2) in vec3 n; layout(location=3) in float ao; layout(location=4) in uvec4 bi; layout(location=5) in vec4 bw;
uniform sampler2D uBon, uPal; uniform int uAlap; const int EA[29] = ${EMB_ANYAG};
out vec3 vN, vC, vW; out vec4 vA; out float vAo; flat out int vM;
void main() { int r = uAlap + gl_InstanceID; vec4 e = texelFetch(uBon, ivec2(57, r), 0); uint m = uint(e.x) | (uint(e.y) << 16); vN = vC = vW = vec3(0.); vA = vec4(0.); vAo = 1.; vM = 0; if (((m >> rt.x) & 1u) == 0u) { gl_Position = vec4(2., 2., 2., 1.); return; }
  vec4 a = vec4(0.), b = vec4(0.), c = vec4(0.); for (int i = 0; i < 4; i++) { float w = bw[i]; if (w > 0.) { int k = int(bi[i]) * 3; a += w * texelFetch(uBon, ivec2(k, r), 0); b += w * texelFetch(uBon, ivec2(k + 1, r), 0); c += w * texelFetch(uBon, ivec2(k + 2, r), 0); } }
  vec4 q = vec4(p * 2., 1.); vec4 w = vec4(dot(a, q), dot(b, q), dot(c, q), 1.); vW = w.xyz;
#ifdef MELYSEG
  gl_Position = uAVP * w;
#else
  vN = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); vec4 pc = texelFetch(uPal, ivec2(int(rt.x), int(e.z)), 0); float t = float(rt.y) / 212.5; vC = pow(pc.rgb, vec3(2.2)) * t * (1. - .45 * e.w * step(8., float(rt.x))); vAo = ao; vM = e.w > .5 && rt.x > 7u ? 9 : EA[int(rt.x)]; if (rt.x == 24u && t < .3) vC = vec3(.012, .02, .03);
  vA = uAVP * w; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w;
#endif
}`;
const REG = { fej: 0, torzs: 1, felkar: 2, alkar: 3, kez: 4, comb: 5, szar: 6, lab: 7, haj: 8, lofarok: 9, sapka: 10, kalap: 11, sisak: 12, szemuveg: 13, polo: 14, ujj: 15, hosszu: 16, rovid: 17, nadrag: 18, cipo: 19, melleny: 20, felfujt: 21, heveder: 22, szoknya: 23, szem: 24, plexi: 25, szakall: 26, cilinder: 27, hajteto: 28 };
class Emberek {
  constructor(mo, cs, max = 64) {
    const gl = mo.gl; this.mo = mo; this.max = max; this.cs = cs.fej.csontok; this.alakok = ["ferfi", "no", "gyerek"]; this.sor = [[], [], []]; this.adat = new Float32Array(64 * 4 * max * 3); this.pal = new Uint8Array(32 * 96 * 4); this.palN = 0; this.L = {};
    const FSE = FS_TEST.replace("uniform vec4 uKi;", "const vec4 uKi = vec4(1.);"); this.P = mo.prog("ember", VS_EMBER, FSE); this.PM = mo.prog("emberM", VS_EMBER.replace("#ifdef MELYSEG", "#if 1"), FS_MELY);
    for (const n of ["ember", "emberkis", "embermini"]) if (cs.fej[n + "_i"]) { const I = cs.fej[n + "_i"], B = cs.fej[n + "_b"]; this.L[n] = this.alakok.map((a) => { const e = cs.fej[n + "_" + a]; return { v: mo.vao([[cs.bajt(e.o, e.n * 12), [[0, 3, gl.SHORT, true, 12, 0], [1, 2, gl.UNSIGNED_BYTE, false, 12, 6, true], [2, 3, gl.BYTE, true, 12, 8], [3, 1, gl.UNSIGNED_BYTE, true, 12, 11]]], [cs.bajt(B.o, B.n), [[4, 4, gl.UNSIGNED_BYTE, false, 8, 0, true], [5, 4, gl.UNSIGNED_BYTE, true, 8, 4]]]], cs.bajt(I.o, I.n * 2)).v, n: I.n }; }); }
    const tx = (w, h, b, f, t) => { const q = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, q); gl.texStorage2D(gl.TEXTURE_2D, 1, b, w, h); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); void f; void t; return q; };
    gl.activeTexture(gl.TEXTURE0); this.tB = tx(64, max * 3, gl.RGBA32F); this.tP = tx(32, 96, gl.RGBA8); this.ny = this.alakok.map((a) => this._nyugalom(a)); this.fokep = this.L.emberkis ? "emberkis" : "ember"; this.kicsi = this.L.embermini ? "embermini" : this.fokep; mo.emberek = this;
  }
  _nyugalom(a) {   /* nyugalmi helyzet: csontfejek, hosszak, tengelyek */
    const H = this.cs.fej[a], kv = this.cs.kezv[a], o = { H, kv, sz: this.cs.szem[a] }; o.kar = [[6, 7, kv[0]], [10, 11, kv[1]]].map(([i, j, k]) => { const f = kul(H[j], H[i]), l = kul(k, H[j]), d1 = egys(f), d2 = egys(l); return { L1: hossz(f), L2: hossz(l), d1, d2, n: egys(kereszt(d1, d2)) }; });
    o.lab = [[13, 14, 15], [16, 17, 18]].map(([i, j, k]) => { const f = kul(H[j], H[i]), l = kul(H[k], H[j]), d1 = egys(f), d2 = egys(l), t = [0, 0, -1]; return { L1: hossz(f), L2: hossz(l), d1, d2, n1: meroleges(t, d1), n2: meroleges(t, d2) }; }); return o;
  }
  /* szereplő: o = {alak, bor, haj, polo, ujj:0|1|2, nadrag, hosszu, cipo, sapka, kalap, sisak, plexi, szemuveg, melleny, felfujt, heveder, szoknya, lofarok, szakall, cilinder, nagy, nedves} – a megadott színű darabok látszanak */
  szereplo(o) {
    const s = this.palN++, P = this.pal, R = REG; let m = 0; const be = (r, c) => { const h = c.replace("#", ""), i = (s * 32 + r) * 4; P[i] = parseInt(h.slice(0, 2), 16); P[i + 1] = parseInt(h.slice(2, 4), 16); P[i + 2] = parseInt(h.slice(4, 6), 16); P[i + 3] = 255; m |= 1 << r; };
    const b = o.bor || "#d9a27e"; be(R.fej, b); be(R.kez, o.kesztyu || b); be(R.szem, "#e9ecec"); if (!o.polo) { be(R.torzs, b); be(R.felkar, b); be(R.alkar, b); } else { be(R.polo, o.polo); const u = o.ujj == null ? 1 : o.ujj, uc = o.ujjszin || o.polo; if (u > 0) be(R.ujj, uc); else be(R.felkar, b); if (u > 1) be(R.hosszu, uc); else be(R.alkar, b); if (u === 0) be(R.torzs, b); }
    if (o.nadrag && o.hosszu) be(R.nadrag, o.nadrag); else { if (o.nadrag) be(R.rovid, o.nadrag); else if (!o.szoknya) be(R.comb, b); if (!o.szoknya) be(R.szar, b); } if (o.cipo) be(R.cipo, o.cipo); else be(R.lab, b);
    if (o.labnelkul) for (const r of [R.comb, R.szar, R.lab, R.rovid, R.nadrag, R.cipo]) m &= ~(1 << r);
    if (o.haj && !o.sisak) { be(R.haj, o.haj); if (!o.sapka && !o.kalap && !o.cilinder) be(R.hajteto, o.haj); } for (const k of ["lofarok", "sapka", "kalap", "sisak", "szemuveg", "melleny", "felfujt", "heveder", "szoknya", "plexi", "szakall", "cilinder"]) if (o[k]) be(R[k], o[k]);
    const gl = this.mo.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tP); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, s, 32, 1, gl.RGBA, gl.UNSIGNED_BYTE, P, s * 128); return { a: Math.max(0, this.alakok.indexOf(o.alak || "ferfi")), s, m: m >>> 0, nagy: o.nagy || 1, nedves: o.nedves || 0 };
  }
  tiszta() { this.sor[0].length = this.sor[1].length = this.sor[2].length = 0; this.kesz = false; }
  /* P: póz (lásd csontoz), M: a szülő (hajó…) mátrixa */
  ad(k, M, P, em, dt) { const s = this.sor[k.a]; if (s.length >= this.max) return null; const i = s.length, o = (k.a * this.max + i) * 256, r = this.csontoz(k, M, P, o, em, dt); s.push(k); const D = this.adat, e = o + 57 * 4; D[e] = k.m & 65535; D[e + 1] = k.m >>> 16; D[e + 2] = k.s; D[e + 3] = P.nedves == null ? k.nedves : P.nedves; return r; }
  /* Póz: h medence helye; f medence forgatása (m3) vagy yaw/dol/old; hajl előrehajlás, oldal, csav (törzs, rad); nez: hova néz (a szülő rendszerében) vagy fejY/fejP;
     kJ,kB: {c: fogáspont, p: könyök iránya} vagy {d1, d2: felkar- és alkarirány a mellkashoz képest, t: kézfordítás}; lJ,lB: {c: boka, p: térd iránya, t: lábfej iránya, log: lóg} vagy {d1,d2} */
  _simit(k, P, em, dt) {   /* az előző képkocka helyzetéből simán átmegy az újba (em: a szereplő emlékezete) */
    const G = this._G, W = this._W, H = this.ny[k.a].H, s = k.nagy * (P.nagy || 1); if (!em.G) { em.G = new Float32Array(171); for (let i = 0; i < 19; i++) em.G.set(G[i], i * 9); em.h = W[0].slice(); return; }
    const q = 1 - Math.exp(-(P.seb || 9) * dt), qh = 1 - Math.exp(-(P.sebh || 11) * dt); for (let k2 = 0; k2 < 3; k2++) em.h[k2] += (W[0][k2] - em.h[k2]) * qh; W[0] = em.h.slice(); const E = em.G;
    for (let i = 0; i < 19; i++) { const g = G[i], o = i * 9; for (let j = 0; j < 9; j++) E[o + j] += (g[j] - E[o + j]) * q; let x = [E[o], E[o + 1], E[o + 2]], y = [E[o + 3], E[o + 4], E[o + 5]]; if (hossz(x) < .15) x = [g[0], g[1], g[2]]; x = egys(x); y = meroleges(y, x); const z = kereszt(x, y); E.set(x, o); E.set(y, o + 3); E.set(z, o + 6); G[i] = [x[0], x[1], x[2], y[0], y[1], y[2], z[0], z[1], z[2]]; }
    for (const [i, p] of [[1, 0], [2, 1], [3, 2], [4, 3], [5, 2], [6, 5], [7, 6], [8, 7], [9, 2], [10, 9], [11, 10], [12, 11], [13, 0], [14, 13], [15, 14], [16, 0], [17, 16], [18, 17]]) { const d = m3.v(G[p], kul(H[i], H[p])), w = W[p]; W[i] = [w[0] + d[0] * s, w[1] + d[1] * s, w[2] + d[2] * s]; }
  }
  csontoz(k, M, P, o, em, dt) {
    const N = this.ny[k.a], H = N.H, s = k.nagy * (P.nagy || 1), G = this._G || (this._G = Array.from({ length: 19 }, m3.egy)), W = this._W || (this._W = Array.from({ length: 19 }, () => [0, 0, 0])); const gy = (i, p) => { const g = G[p], d = kul(H[i], H[p]), q = m3.v(g, d), w = W[p]; W[i] = [w[0] + q[0] * s, w[1] + q[1] * s, w[2] + q[2] * s]; };
    G[0] = P.f || m3.szor(m3.y(P.yaw || 0), m3.szor(m3.x(P.old || 0), m3.z(-(P.dol || 0)))); W[0] = P.h; const hj = P.hajl || 0, ol = P.oldal || 0, cv = P.csav || 0; gy(1, 0); G[1] = m3.szor(G[0], m3.szor(m3.y(cv * .4), m3.szor(m3.x(ol * .45), m3.z(-hj * .45)))); gy(2, 1); G[2] = m3.szor(G[1], m3.szor(m3.y(cv * .6), m3.szor(m3.x(ol * .55), m3.z(-hj * .55)))); gy(3, 2);
    let fy = P.fejY || 0, fp = P.fejP == null ? hj * .55 : P.fejP; if (P.nez) { const e = egys(m3.vissza(G[2], kul(P.nez, [W[3][0], W[3][1] + .16 * s, W[3][2]]))); fy = Math.atan2(-e[2], e[0]); fp = Math.asin(clamp(e[1], -1, 1)); if (Math.abs(fy) > 2.4) fy = 0; } fy = clamp(fy, -1.22, 1.22); fp = clamp(fp, -.7, .75); G[3] = m3.szor(G[2], m3.szor(m3.y(fy * .4), m3.z(fp * .4))); gy(4, 3); G[4] = m3.szor(G[2], m3.szor(m3.y(fy), m3.szor(m3.z(fp), m3.x(P.fejO || 0))));
    gy(5, 2); gy(9, 2); for (let q = 0; q < 2; q++) {   /* karok */
      const ku = q ? 9 : 5, ka = q ? 10 : 6, al = q ? 11 : 7, ke = q ? 12 : 8, a = q ? P.kB : P.kJ, R = N.kar[q], old = q ? -1 : 1, L1 = R.L1 * s, L2 = R.L2 * s; let d1, d2, n; G[ku] = G[2]; gy(ka, ku);
      if (a && a.c) { let C = a.c, S = W[ka]; const fel = m3.vissza(G[2], egys(kul(C, S)))[1]; if (fel > -.35) { G[ku] = m3.szor(G[2], m3.x(-old * Math.min(.42, (fel + .35) * .38))); gy(ka, ku); S = W[ka]; } let u = kul(C, S), D = hossz(u); u = [u[0] / D, u[1] / D, u[2] / D]; const mi = Math.sqrt(L1 * L1 + L2 * L2 - 2 * L1 * L2 * Math.cos(38 * RAD)); D = clamp(D, mi, (L1 + L2) * .999); const w = meroleges(a.p || m3.v(G[2], [-.35, -1, old * .45]), u), x = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - x * x)); d1 = [(u[0] * x + w[0] * h) / L1, (u[1] * x + w[1] * h) / L1, (u[2] * x + w[2] * h) / L1]; d2 = egys([u[0] * D - d1[0] * L1, u[1] * D - d1[1] * L1, u[2] * D - d1[2] * L1]); n = kereszt(w, u); }
      else { const b = a || { d1: [.05, -1, old * .16], d2: [.28, -1, old * .05] }; const e1 = egys(b.d1), fel = e1[1]; if (fel > -.35) { G[ku] = m3.szor(G[2], m3.x(-old * Math.min(.42, (fel + .35) * .38))); gy(ka, ku); } d1 = m3.v(G[2], e1); d2 = m3.v(G[2], egys(b.d2)); const c = kereszt(d1, d2); n = hossz(c) > .04 ? egys(c) : meroleges(m3.v(G[2], [0, 0, -1]), d1); }
      G[ka] = m3.igaz(d1, meroleges(n, d1), R.d1, R.n); gy(al, ka); G[al] = m3.igaz(d2, meroleges(n, d2), R.d2, R.n); gy(ke, al); G[ke] = a && a.t ? m3.szor(m3.t(d2, a.t), G[al]) : G[al]; if (a && a.r) G[ke] = m3.szor(G[ke], a.r);
    }
    for (let q = 0; q < 2; q++) {   /* lábak */
      const co = q ? 16 : 13, sz = q ? 17 : 14, la = q ? 18 : 15, a = q ? P.lB : P.lJ, R = N.lab[q], old = q ? -1 : 1, L1 = R.L1 * s, L2 = R.L2 * s; let d1, d2, n; gy(co, 0); const S = W[co];
      if (a && a.c) { let u = kul(a.c, S), D = hossz(u); u = [u[0] / D, u[1] / D, u[2] / D]; const mi = Math.sqrt(L1 * L1 + L2 * L2 - 2 * L1 * L2 * Math.cos(40 * RAD)); D = clamp(D, mi, (L1 + L2) * .9985); const w = meroleges(a.p || m3.v(G[0], [1, .1, old * .15]), u), x = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - x * x)); d1 = [(u[0] * x + w[0] * h) / L1, (u[1] * x + w[1] * h) / L1, (u[2] * x + w[2] * h) / L1]; d2 = egys([u[0] * D - d1[0] * L1, u[1] * D - d1[1] * L1, u[2] * D - d1[2] * L1]); n = kereszt(w, u); }
      else { const b = a || { d1: [.02, -1, old * .06], d2: [-.03, -1, old * .05] }; d1 = m3.v(G[0], egys(b.d1)); d2 = m3.v(G[0], egys(b.d2)); n = b.p ? kereszt(meroleges(m3.v(G[0], b.p), d1), d1) : meroleges(m3.v(G[0], [0, 0, -1]), d1); }
      G[co] = m3.igaz(d1, meroleges(n, d1), R.d1, R.n1); gy(sz, co); G[sz] = m3.igaz(d2, meroleges(n, d2), R.d2, R.n2); gy(la, sz);
      if (a && a.log) G[la] = m3.szor(G[sz], m3.z(-(a.log === true ? .55 : a.log))); else { let t = a && a.t; const fe = (a && a.fel) || [0, 1, 0]; if (!t) { t = kereszt(fe, n); t = [-t[0], -t[1], -t[2]]; const kf = kereszt(n, fe); t = kf; } const y = egys(fe), x = meroleges(t, y), z = kereszt(x, y); G[la] = [x[0], x[1], x[2], y[0], y[1], y[2], z[0], z[1], z[2]]; if (a && a.saru) G[la] = m3.szor(G[la], m3.z(-a.saru)); }
    }
    if (em) this._simit(k, P, em, dt || .016);
    const D = this.adat; for (let i = 0; i < 19; i++) { const g = G[i], w = W[i], h = H[i], t = m3.v(g, h), a = [w[0] - t[0] * s, w[1] - t[1] * s, w[2] - t[2] * s]; for (let r = 0; r < 3; r++) { const e = o + i * 12 + r * 4, m0 = M[r], m1 = M[4 + r], m2 = M[8 + r]; D[e] = (m0 * g[0] + m1 * g[1] + m2 * g[2]) * s; D[e + 1] = (m0 * g[3] + m1 * g[4] + m2 * g[5]) * s; D[e + 2] = (m0 * g[6] + m1 * g[7] + m2 * g[8]) * s; D[e + 3] = m0 * a[0] + m1 * a[1] + m2 * a[2] + M[12 + r]; } }
    return this;
  }
  csont(i) { return this._W[i]; }   /* az utoljára kiszámolt alak ízületének helye a szülő rendszerében */
  kezhely(k, q) { const N = this.ny[k.a], i = q ? 11 : 7, s = k.nagy, d = m3.v(this._G[i], kul(N.kv[q], N.H[i])), w = this._W[i]; return [w[0] + d[0] * s, w[1] + d[1] * s, w[2] + d[2] * s]; }
  rajz(mo, menet) {
    const gl = mo.gl, mely = menet === "arny", P = mely ? this.PM : this.P, u = P.u, L = this.L[menet === "kep" ? this.fokep : this.kicsi]; if (!(this.sor[0].length + this.sor[1].length + this.sor[2].length)) return;
    gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tB); if (!this.kesz) { this.kesz = true; for (let a = 0; a < 3; a++) if (this.sor[a].length) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, a * this.max, 64, this.sor[a].length, gl.RGBA, gl.FLOAT, this.adat, a * this.max * 256); }
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tP); gl.uniform1i(u.uBon, 0); if (u.uPal) gl.uniform1i(u.uPal, 1); for (let a = 0; a < 3; a++) if (this.sor[a].length) { gl.uniform1i(u.uAlap, a * this.max); gl.bindVertexArray(L[a].v); gl.drawElementsInstanced(gl.TRIANGLES, L[a].n, gl.UNSIGNED_SHORT, 0, this.sor[a].length); }
  }
}
/* ================= VERSENYHAJÓK: mozgás, vitorlakezelés, legénység ================= */
const FED = {   /* a versenyhajó fedélzete (ugyanazok a görbék, mint a modellben) */
  t: (x) => clamp((x + 4.9) / 10), b(x) { const t = this.t(x), h = 1.34 + .28 * Math.sin(clamp(t / .42) * Math.PI / 2); return t < .42 ? h : Math.max(1.62 * (1 - Math.pow(clamp((t - .42) / .58), 2.15)), .035); },
  yd(x) { const t = this.t(x); return .97 + .01 * Math.pow(1 - clamp(t / .4), 2) + .27 * Math.pow(clamp((t - .35) / .65), 1.8); }, f(x, z) { const b = this.b(x); return this.yd(x) + .05 * (1 - (z / b) * (z / b)); },
  talaj(x, z) { const a = Math.abs(z); if (x > -4.8 && x < -1.4 && a < .93) return a > .6 && x > -3.45 && x < -1.45 ? .74 : .46; if (x >= -1.4 && x < 2.75) { const u = (x + 1.35) / 4.1, w = 1.02 - .52 * Math.pow(clamp(u), 1.35); if (a < w - .06) return this.f(x, z) + (.46 - .21 * clamp(u)) * (1 - .92 * sima(.82, 1, u)); } return this.f(x, z); }
};
const RIG = { g: { nyak: [.9, 2.85, 0], fej: [.98, 12.15, 0], E: 3.95 }, f: { al: [4.78, 1.55, 0], fel: [1.12, 11.3, 0], L: 3.8, em: 1.35, fed: 1.2 }, s: { fej: [1.3, 12.2, 0], y0: 2.9, W: 3.3, D: 4.3, x0: 1.3, fed: 1.2, tx: 4.2 } };
/* ---- mozdulatok, amelyeket minden hajón használunk ---- */
const vonalut = (pts) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, L, h: L[L.length - 1], at(s) { s = clamp(s, 0, this.h); let i = 1; while (i < L.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), a = pts[i - 1], b = pts[i], d = Math.max(1e-6, L[i] - L[i - 1]); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), (b[0] - a[0]) / d, (b[1] - a[1]) / d]; } }; };
/* Járás: a talp a lerakás helyén marad, a test fölötte halad; guggol: 0 egyenes, 1 mélyen behajolva (a bum alatt) */
function jaras(ut, s, talaj, o = {}) {
  const g = o.guggol || 0, l = lerp(.5, .36, g), k = Math.floor(s / l), q = s / l - k, e = q * q * (3 - 2 * q), lab = (i) => { const a = ut.at((i + .5) * l), j = i & 1 ? 1 : -1, x = a[0] - a[3] * -j * .1, z = a[1] + a[2] * j * .1; return [x, talaj(x, z) + .088, z]; };
  const A = lab(k), B0 = lab(k - 1), B1 = lab(k + 1), em = .1 + .5 * Math.abs(B1[1] - B0[1]) + .06 * g, B = [lerp(B0[0], B1[0], e), lerp(B0[1], B1[1], sima(0, .7, q)) + Math.sin(q * Math.PI) * em, lerp(B0[2], B1[2], e)], c = ut.at(s + l * .02), y0 = lerp(A[1], (B0[1] + B1[1]) / 2, .35) - .088, yaw = Math.atan2(-c[3], c[2]), px = [c[2], 0, c[3]], jobb = k & 1, lA = { c: A, p: [px[0], .25, px[2]], t: px }, lB = { c: B, p: [px[0], .25 + g * .3, px[2]], t: px, saru: q < .35 ? .5 * (1 - q / .35) : 0 };
  const h = Math.min(y0 + lerp(.915, .60, g), Math.min(A[1], B[1]) + .87) - .02 * Math.cos(q * TAU), sw = Math.cos((q + (jobb ? 0 : 1)) * Math.PI) * lerp(.55, .3, g);
  const P = { h: [c[0], h, c[1]], yaw, dol: g * .38, hajl: .08 + g * .72, lJ: jobb ? lA : lB, lB: jobb ? lB : lA, fejP: .1 + g * .55, seb: 14, sebh: 16 };
  P.kJ = o.kJ || { d1: [sw + .1 + g * .35, -1, .22], d2: [sw * .8 + .45 + g * .4, -.8, .0] }; P.kB = o.kB || { d1: [-sw + .1 + g * .35, -1, -.22], d2: [-sw * .8 + .45 + g * .4, -.8, .0] }; return P;
}
/* Ülés a hajó szélén, lelógó lábbal; q: oldal (+1 jobb), ki: kihajlás 0..1 */
function korlatules(x, q, y, b, ki, t, ph) { const r = Math.sin(t * 1.3 + ph) * .02, yaw = -q * Math.PI / 2, z = b - .17; return { h: [x, y + .115, q * z], yaw: yaw + r, dol: .04 + ki * .1, hajl: .16 + ki * .34 + r, kJ: { c: [x - q * .27, y + .615, q * (b - .02)], p: [-q * .7, -.8, -q * .3] }, kB: { c: [x + q * .27, y + .615, q * (b - .02)], p: [q * .7, -.8, -q * .3] }, lJ: { c: [x - q * .13, y - .36 + r, q * (b + .2)], p: [-q * .1, .5, q], log: .35 }, lB: { c: [x + q * .12, y - .38 - r, q * (b + .17)], p: [q * .1, .5, q], log: .35 }, seb: 7, sebh: 7 }; }
/* Kormányos a kerék mögött: q: melyik oldalon áll, sz: a kerék elfordulása */
function kormanyos(q, sz, dol, t, seb = 1, nez) { const x = -4.02, z = q * .3, R = .62, kx = -3.55, ky = 1, u = Math.sin(t * 1.1) * .01, a1 = 1.95 + clamp(sz, -.55, .55) * .7, a2 = 1.0 + clamp(sz, -.55, .55) * .7, k = (a) => [kx + .02, ky + R * Math.sin(a), R * Math.cos(a)]; void a1; void a2;
  const J = k(1.05 - sz * .35 - q * .0), B = k(2.09 - sz * .35), yy = .46; return { h: [x + .02, yy + .885 + u, z], yaw: q * .1, old: dol * .55, dol: .05, hajl: .1 + u, kJ: { c: J, p: [-.4, -1, .5] }, kB: { c: B, p: [-.4, -1, -.5] }, lJ: { c: [x + .1, yy + .088, z + .25], p: [1, .1, .25] }, lB: { c: [x - .06, yy + .088, z - .25], p: [1, .1, -.25] }, nez: nez || [14, 5.2, q * 1.5], seb: 8 * seb, sebh: 6 * seb }; }
/* Csörlőzés: mindkét kéz a karon körbejár; hely: a csörlő teteje, irány: honnan hajol fölé */
function csorlozes(x, z, cx, cy, cz, y, t) { const a = t * 8.5, r = .2, c = [cx + Math.cos(a) * r, cy + .2, cz + Math.sin(a) * r], yaw = Math.atan2(-(cz - z), cx - x), px = Math.cos(yaw), pz = -Math.sin(yaw); return { h: [x, y + .74 + Math.sin(a) * .015, z], yaw: yaw + Math.sin(a) * .1, dol: .32, hajl: .62, oldal: Math.cos(a) * .08, kJ: { c: ossz(c, [-pz * .05, .02, px * .05]) }, kB: { c: ossz(c, [pz * .05, 0, -px * .05]) }, lJ: { c: [x - pz * .24 - px * .1, y + .088, z + px * .24 - pz * .1], p: [px, .4, pz] }, lB: { c: [x + pz * .24 + px * .16, y + .088, z - px * .24 + pz * .16], p: [px, .4, pz] }, fejP: -.1, seb: 16, sebh: 12 }; }
/* Kötél húzása felülről, felváltott kézzel (felhúzás); a: a kötél helye */
function kotelhuzas(x, y, z, ax, az, t, yaw, ero = 1) { const f = t * 1.55, h = (q) => { const p = (f + q) % 1, le = p < .62; const k = le ? sima(0, .62, p) : 1 - sima(.62, 1, p); return [ax + (le ? 0 : .05), y + lerp(2.12, 1.12, k), az]; }, s = Math.sin(f * TAU) * .05 * ero, px = Math.cos(yaw), pz = -Math.sin(yaw); return { h: [x, y + .85 + s, z], yaw, dol: -.02 + s, hajl: .1 + s * 2.2, kJ: { c: h(0), p: [-px * .5 - pz, -.7, -pz * .5 + px] }, kB: { c: h(.5), p: [-px * .5 + pz, -.7, -pz * .5 - px] }, lJ: { c: [x - pz * .2 + px * .12, y + .088, z + px * .2 + pz * .12], p: [px, .2, pz] }, lB: { c: [x + pz * .18 - px * .14, y + .088, z - px * .18 - pz * .14], p: [px, .2, pz] }, fejP: .5, seb: 16, sebh: 12 }; }
function allas(x, y, z, yaw, o = {}) { const px = Math.cos(yaw), pz = -Math.sin(yaw), sz = o.sz || .17; return { h: [x, y + (o.m || .9), z], yaw, dol: o.dol || 0, hajl: o.hajl == null ? .08 : o.hajl, lJ: { c: [x - pz * sz + px * .04, y + .088, z + px * sz + pz * .04], p: [px, .15, pz], t: [px, 0, pz] }, lB: { c: [x + pz * sz - px * .05, y + .088, z - px * sz - pz * .05], p: [px, .15, pz], t: [px, 0, pz] }, ...o }; }
/* Ülés padon / fedélzeten: a talp lent */
function ules(x, y, z, yaw, ya, o = {}) { const px = Math.cos(yaw), pz = -Math.sin(yaw), d = o.d || .46; return { h: [x, y + .115, z], yaw, dol: -.06, hajl: o.hajl == null ? .22 : o.hajl, lJ: { c: [x + px * d - pz * .13, ya + .088, z + pz * d + px * .13], p: [px * .6, 1, pz * .6], t: [px, 0, pz] }, lB: { c: [x + px * (d - .06) + pz * .13, ya + .088, z + pz * (d - .06) - px * .13], p: [px * .6, 1, pz * .6], t: [px, 0, pz] }, kJ: { c: [x + px * .3 - pz * .16, y + .27, z + pz * .3 + px * .16] }, kB: { c: [x + px * .3 + pz * .16, y + .27, z + pz * .3 - px * .16] }, ...o }; }
/* ---- a legénység egy tagja: állomások között jár, közben a hajó fordul ---- */
class Tag {
  constructor(k, i) { this.k = k; this.i = i; this.em = {}; this.ut = null; this.hely = null; this.ph = i * 1.7; }
  menj(ut, seb, guggol, utana) { this.ut = vonalut(ut); this.s = 0; this.v = seb; this.g = guggol; this.utana = utana; }
  lep(dt) { if (this.ut) { this.s += this.v * dt; if (this.s >= this.ut.h) { this.ut = null; if (this.utana) this.hely = this.utana; } } }
}
const RUHA = [   /* a legénység öltözete */
  { haj: "#4a3222", polo: "#eef1f4", ujj: 2, nadrag: "#22304a", cipo: "#e6e9ec", sapka: "#f6f7f8", melleny: "#1c2b45", szemuveg: "#10141a" }, { alak: "no", haj: "#7a4a24", lofarok: "#7a4a24", polo: "#c4202a", ujj: 2, nadrag: "#20283a", cipo: "#e6e9ec", sapka: "#f6f7f8" }, { haj: "#2c211a", polo: "#eef1f4", ujj: 2, nadrag: "#22304a", cipo: "#d8dcdf", sapka: "#20304c", melleny: "#1c2b45" },
  { haj: "#8a6a3c", polo: "#c4202a", ujj: 1, nadrag: "#22304a", cipo: "#e6e9ec", sapka: "#f6f7f8", bor: "#c98f68" }, { haj: "#5a4030", polo: "#eef1f4", ujj: 1, nadrag: "#6b7280", cipo: "#e6e9ec", sapka: "#c4202a", melleny: "#1c2b45", szakall: "#5a4030" }];
const BEUGRO = { haj: "#2c211a", polo: "#21314f", ujj: 2, nadrag: "#7d858d", melleny: "#d8262c", nagy: 1.08 };   /* ő esik majd a vízbe a mentésnél: ugyanabban a ruhában, mint a képsoron */
class Hajo {
  constructor(V, o) {   /* V: a verseny (világ), o: a hajó színei, neve */
    const mo = V.mo; this.V = V; this.o = o; this.m = V.M[o.modell || 'hajo']; this.rig = o.rig || RIG; this.nagy = o.nagy || 1; this.Mb = V.M[o.bum || 'bum']; this.Mr = V.M[o.rud || 'rud']; this.ph = o.ph || 0; this.x = 0; this.z = 0; this.y = 0; this.th = .7; this.v = 2.6; this.heel = 0; this.hv = 0; this.b = 0; this.lob = 0; this.hg = 1; this.f = { g: 0, h: 1, l: 0, ro: 0, fe: 1 }; this.s = { fel: 0, ny: 0, old: 1, lb: 0 }; this.kor = 0; this.t = V.t; this.R = new Float32Array(160); for (let i = 0; i < 10; i++) this.R.set(M4.egy(), i * 16);
    this.G = new Vaszon(mo, 12, 16); this.F = new Vaszon(mo, 12, 16); this.S = new Vaszon(mo, 18, 18); this.T = new Float32Array(18).fill(1); if (o.test) { this.T.set(hex(o.test), 0); this.T.set(hex(o.csik), 3); } const v = "rgba(110,120,132,.34)";
    this.K = { g: mo.kepbol(groszKep({ szin: o.grosz, varrat: v, lec: "rgba(70,80,92,.45)", savok: o.gsav })), f: mo.kepbol(fockKep({ szin: o.fock, varrat: v, csikok: o.fcsik, szel: o.fszel })), s: o.spikep || mo.kepbol(spiKep({ savok: o.spi, kozep: o.skozep, kocka: o.skocka, varrat: "rgba(20,30,60,.28)" })), j: o.szam == null ? null : mo.kepbol(vlap(256, 256, (g, w) => { hullamJel(g, w / 2, 58, 52, o.jel); g.fillStyle = o.jel; g.textAlign = "center"; g.font = '900 74px "Saira Semi Condensed","Arial Narrow",Arial'; g.fillText("HUN-" + o.szam, w / 2, 196, w * .98); })) };
    this.tag = o.nagy ? [] : (o.letszam === 4 ? [0, 1, 2, 4] : [0, 1, 2, 3, 4]).map((i, n) => { const r = n === (o.letszam === 4 ? 3 : 4) ? { ...BEUGRO } : { ...RUHA[(i + (o.ruha || 0)) % 5], nagy: 1.05 }; if (o.polo && r.polo === "#c4202a") r.polo = o.polo; const g = new Tag(V.E.szereplo(r), n); g.ruha = r; return g; }); this.M = M4.egy(); this.gombok = [];
  }
  oldal() { return Math.sin(this.th) >= 0 ? 1 : -1; }   /* honnan fúj: +1 jobbról (a hajó jobb oldala felől) */
  /* vitorlák: a szélirányhoz igazodnak */
  vitorla(dt) {
    const V = this.V, t = V.t, a = szogkul(this.th, 0), aa = Math.abs(a), q = a >= 0 ? 1 : -1, lok = V.szelnel(this.x, this.z), vad = V.viharnal(this.x), man = this.man;
    const cel = -q * (aa < 1.1 ? lerp(.02, .17, clamp((aa - .25) / .45)) : lerp(.17, .60, sima(1.1, 2.6, aa))); this.b = kozelit(this.b, cel, Math.abs(cel - this.b) > 1 ? 4.2 : aa < .55 ? 2.6 : 1.7, dt);
    const ures = 1 - sima(.16, .52, aa); this.lob = kozelit(this.lob, Math.max(ures, vad * .55, this.bajos || 0), ures > this.lob ? 5 : 2.6, dt); const ht = aa < .1 ? 0 : -q * (1 - ures * .9) * (.85 + .15 * lok) * (aa > 2 ? .8 : 1); this.hg = kozelit(this.hg, ht, 5, dt); if (Math.abs(this.hg) < .02) this.hg = .02 * -q;
    /* orrvitorla: szembeszélben előrelobog, a túloldalon behúzzák */
    const f = this.f; const fc = -q * (aa < 1.2 ? .225 : lerp(.225, .95, sima(1.2, 2.5, aa))), lb = 1 - sima(.2, .62, aa); f.l = kozelit(f.l, Math.max(lb, vad * .7, this.bajos || 0, this.laza || 0, f.fe < .98 && f.fe > .05 ? .8 : 0), lb > f.l ? 6 : 1.9, dt); f.g = kozelit(f.g, aa < .3 ? fc * .25 : fc, 2.6, dt); f.h = kozelit(f.h, aa < .16 ? 0 : -q * (1 - Math.max(lb, this.laza || 0) * .8), 4.5, dt); if (Math.abs(f.h) < .02) f.h = -.02 * q; f.ro = kozelit(f.ro, lb * .55, 4, dt);
    f.fe = kozelitLin(f.fe, this.fockFel === false ? 0 : 1, dt / (this.fockFel === false ? 2.2 : 2.8));
    const s = this.s, fel = !!this.spiFel; s.fel = kozelitLin(s.fel, fel ? 1 : 0, dt / (fel ? 2.4 : 3.1)); const gub = Math.max(this.gubanc || 0, vad > .45 ? sima(.45, .9, vad) * (.5 + .5 * Math.sin(t * .9 + this.ph * 3)) * .75 : 0), nyc = fel ? sima(.72, 1, s.fel) * (1 - .82 * gub) : s.fel > .9 ? .55 : 0; s.ny = kozelitLin(s.ny, nyc, dt / (fel ? 1.7 : .9)); s.old = q; s.lb = kozelit(s.lb, clamp((man ? .12 : 0) + vad * .8 + (.5 + .5 * Math.sin(t * .37 + this.ph)) * .10 + (this.bajos || 0) * .6), 2, dt); void lok;
  }
  dolesszog(dt) { const V = this.V, a = szogkul(this.th, 0), aa = Math.abs(a), q = a >= 0 ? 1 : -1, ero = (1 - this.lob * .92) * (.8 + .32 * V.szelnel(this.x, this.z)) * (1 + V.viharnal(this.x) * .75), alap = aa < .2 ? 0 : aa < 1.3 ? 15.5 : lerp(15.5, 3.5, sima(1.3, 2.5, aa)); const cel = -q * alap * ero * RAD + Math.sin(V.t * 1.15 + this.ph) * (.022 + (aa > 2 ? .025 : 0)) + Math.sin(V.t * .71 + this.ph * 2) * .012 + (this.dolRa || 0); const w = 2.3; this.hv += ((cel - this.heel) * w * w - this.hv * 2 * .5 * w) * dt; this.heel += this.hv * dt; }
  /* legénység: melyik fordulónál ki hova megy */
  legenyseg(dt) {
    const V = this.V, E = V.E, t = V.t, T = this.tag, q = this.oldal(), aa = Math.abs(szogkul(this.th, 0)), le = this.s.fel > .02 || this.spiFel, n = T.length, M = this.M, hatszel = aa > 1.75, man = this.man;
    const ki = clamp(Math.abs(this.heel) / .3) * (.75 + .25 * V.szelnel(this.x, this.z)); const RX = [.62, -.02, -.68, -1.36];
    T.forEach((p, i) => {
      let P; if (p.nincs) return; p.lep(dt); if (this.kulsoPoz && (P = this.kulsoPoz(p, i, dt))) { if (P !== true) E.ad(p.k, M, P, p.em, dt); return; }
      if (i === 0) {   /* kormányos */
        if (p.q == null) p.q = q; const cq = hatszel ? 1 : q; if (p.q !== cq && (!man || man.k > .3)) p.q = cq; P = kormanyos(p.q * (hatszel ? .5 : 1), this.kor, -this.heel, t + p.ph, .55, hatszel ? [9, 8, 0] : null); E.ad(p.k, M, P, p.em, dt); return; }
      const j = i - 1;
      /* kívánt állomás */
      let cel; if (hatszel || le) cel = "hat"; else cel = "kor" + q; if (!p.all) { p.all = cel; p.q = q; }
      if (cel !== p.all && !p.ut) { const kesl = [.10, .04, .16, .22][j] || 0; if (!man || man.k > kesl) { const b = FED.b(RX[j]) - .17, z0 = p.all === "hat" ? this._hathely(j)[1] : p.q * b, x0 = p.all === "hat" ? this._hathely(j)[0] : RX[j]; let ut; if (cel === "hat") { const h = this._hathely(j); ut = j === 0 ? [[x0, z0], [1.6, p.q * 1.0], [h[0], h[1]]] : [[x0, z0], [-1.55, p.q * .75], [h[0], h[1]]]; if (j === 1) ut = [[x0, z0], [h[0] + .1, p.q * .95], [h[0], h[1]]]; }
          else { const zc = q * b; ut = j === 0 ? [[x0, z0], [1.75, p.q * .75], [2.05, 0], [1.75, q * .8], [RX[j], zc]] : j === 1 ? [[x0, z0], [-1.35, p.q * .9], [-1.7, p.q * .35], [-1.7, q * .4], [-1.3, q * .95], [RX[j], zc]] : [[x0, z0], [-1.75 - j * .28, p.q * .7], [-2.0 - j * .3, 0], [-1.75 - j * .28, q * .75], [RX[j], zc]]; if (Math.sign(z0) === q && p.all === "hat") ut = [[x0, z0], [lerp(x0, RX[j], .5), q * .85], [RX[j], zc]]; }
          p.menj(ut, cel === "hat" ? 1.05 : 1.3, j === 0 ? .2 : .62, null); p.all = cel; p.q = q; p.megerk = t + p.ut.h / p.v; } }
      if (p.ut) P = jaras(p.ut, p.s, (x, z) => FED.talaj(x, z), { guggol: p.g * (j === 0 ? 1 : 1 - sima(.75, 1, p.s / p.ut.h) * .7) });
      else if (p.all === "hat") P = this._hatpoz(p, j, t, q, dt);
      else { const x = RX[j]; P = korlatules(x, p.q, FED.yd(x), FED.b(x), ki, t, p.ph); const e = m3.vissza([1, 0, 0, 0, 1, 0, 0, 0, 1], [0, 0, 0]); void e; P.nez = Math.sin(t * .23 + p.ph * 3) > .55 ? [x + 6, 1.5, p.q * 9] : [x + 9, 3.6, p.q * 1.5]; /* forduló után még csörlőz valaki */ if (j === 2 && p.megerk && t - p.megerk < 1.9 && n > 3) P = csorlozes(-1.62, -p.q * .52, -1.65, FED.f(-1.65, 1.1) + .16, -p.q * 1.1, .46, t); }
      E.ad(p.k, M, P, p.em, dt);
    });
  }
  _hathely(j) { return [[2.0, .5], [.45, .72], [-2.15, .62], [-1.8, -.7]][j]; }
  _hatpoz(p, j, t, q) {   /* hátszélben: orrlegény a kötélnél, felhúzó az árbocnál, trimmelő a kokpitban, vitorlaigazító a túloldalon */
    const s = this.s, huz = this.spiFel && s.fel < .99, le = !this.spiFel && s.fel > .02, nyit = s.ny, spc = [4.6, 6.5, q * 1.0];
    if (j === 0) { if (huz) { const y = FED.f(2.3, .5); return allas(2.3, y, .55, -.25, { hajl: -.06, m: .9, kJ: { c: [2.75, y + 1.72 + Math.sin(t * 7) * .1, .35], p: [-.2, -.6, 1] }, kB: { c: [2.78, y + 1.5 - Math.sin(t * 7) * .1, .2], p: [-.2, -.6, -1] }, fejP: .7, seb: 14 }); }
      if (le) { const k = .5 + .5 * Math.sin(t * 6.5), y = FED.f(2.9, .4); return allas(2.75, y, .3, -.1, { m: .62, dol: .4, hajl: .6, sz: .26, kJ: { c: [3.25 + k * .15, y + .55 + k * .45, .45] }, kB: { c: [3.3, y + 1.0 - k * .45, .05] }, fejP: .2, seb: 13 }); }
      if (this.f.fe < .5 && nyit > .5 && t - (this.spiKesz || 0) < 5) { const y = FED.f(3.1, .3), k = Math.sin(t * 4.2); return allas(2.45, FED.f(2.45, .3), .3, 0, { m: .5, dol: .45, hajl: .75, sz: .24, kJ: { c: [3.05 + k * .12, y + .2, .42] }, kB: { c: [3.05 - k * .12, y + .2, .02] }, fejP: -.1, seb: 11 }); }
      return ules(.35, FED.talaj(.35, .7), .72, -.15 + .1 * Math.sin(t * .4), FED.talaj(.85, .78), { nez: spc, d: .5 }); }
    if (j === 1) { if (huz) return kotelhuzas(.42, FED.talaj(.42, .35), .34, .82, .2, t, .2); if (le) return kotelhuzas(.42, FED.talaj(.42, .35), .34, .82, .2, t * .8, .2, .6); return ules(-.35, FED.talaj(-.35, .6), .62, -.35, FED.talaj(.1, .7), { nez: spc }); }
    if (j === 2) { const k = Math.sin(t * 1.7 + p.ph) * .5 + Math.sin(t * .9) * .5, y = .46; return allas(-2.15, y, .55, .12, { hajl: .02 - k * .05, m: .89, kJ: { c: [-1.78 + k * .1, y + 1.18 + k * .05, .62], p: [-.6, -1, .5] }, kB: { c: [-1.68 + k * .14, y + 1.05 + k * .1, .38], p: [-.6, -1, -.5] }, nez: spc, seb: 7 }); }
    return ules(-1.95, .74, -.72, .35, .46, { nez: spc, hajl: .15, kB: { c: [-1.6, 1.2, -1.0] } });
  }
  lep(dt) {   /* a mozgást a verseny adja (x, z, th, v); itt minden más */
    const V = this.V, t = V.t; this.vitorla(dt); this.dolesszog(dt); const e = Math.sin(t * 1.55 + this.ph) + .5 * Math.sin(t * 2.4 + this.ph * 1.7), vh = 1 + V.viharnal(this.x) * 2.2; this.y = e * .035 * vh + (this.sull || 0); this.bol = (Math.cos(t * 1.55 + this.ph) * .016 + Math.cos(t * 2.4 + this.ph * 1.7) * .009) * vh + (this.bolRa || 0);
    this.M = M4.lanc(M4.tol(this.x, this.y, this.z), M4.fy(this.th), M4.fx(this.heel), M4.fz(this.bol)); if (this.nagy !== 1) this.M = M4.szor(this.M, M4.nagy(this.nagy)); if (this.lepRa) this.lepRa(dt); else this.R.set(M4.lanc(M4.tol(-3.52, 1, 0), M4.tengely(Math.cos(8 * RAD), Math.sin(8 * RAD), 0, this.kor * 2.2), M4.tol(3.52, -1, 0)), 0);
  }
  rajz(mo) {
    const M = this.M, t = this.V.t + this.ph, r = this.rig, s = this.s; mo.test(this.m, M, { T: this.T, R: this.R }); this.G.szamol(groszAlak(r.g, { b: this.b, h: this.hg, l: this.lob, t })); mo.vaszon(this.G, M, { kep: this.K.g, jel: this.K.j, jk: this.K.j ? [.37, .5, .27, .0945] : null, at: .5 });
    if (this.f.fe > .001 || true) { this.F.szamol(fockAlak(r.f, { ...this.f, t })); mo.vaszon(this.F, M, { kep: this.K.f, at: .5 }); }
    if (this.s.fel > .01) { this.S.szamol(spiAlak(r.s, { fel: this.s.fel, ny: this.s.ny, old: this.s.old, t, lb: this.s.lb })); mo.vaszon(this.S, M, { kep: this.K.s, at: .75, jel: this.K.sj, jk: this.K.sj ? this.o.sjk : null }); }
    mo.test(this.Mb, M4.lanc(M, M4.tol(...r.g.nyak), M4.fy(this.b))); const rk = sima(.1, .6, Math.max(this.s.fel, this.s.ny)); if (rk > .02) mo.test(this.Mr, M4.lanc(M, M4.tol(r.g.nyak[0] + .25, 3.2, 0), M4.fy(-this.s.old * lerp(.05, 1.18, rk)), M4.fz(.02)));
  }
}
const kozelitLin = (v, cel, l) => v < cel ? Math.min(cel, v + l) : Math.max(cel, v - l);
/* ================= A ZEPHYR: a házigazda hajója ================= */
const RIGZ = { g: { nyak: [.59, 2.36, 0], fej: [.66, 11.35, 0], E: 3.15 }, f: { al: [4.02, 1.5, 0], fel: [.78, 10.3, 0], L: 3.35, em: .8, fed: 1.12 }, s: { fej: [.95, 11.35, 0], y0: 2.7, W: 3.05, D: 3.9, x0: 1.0, fed: 1.15, tx: 3.5 } };
class Zephyr extends Hajo {
  constructor(V, logo) {
    const mo = V.mo; super(V, { modell: "zephyr", rig: RIGZ, nagy: 1.15, bum: "bumZ", rud: "rudZ", grosz: "#d8202a", gvar: "rgba(80,0,8,.34)", fock: "#f3f3ef", fszel: "#7a1f2e", spi: [[1, "#f6f7f7"]], ph: .4 }); this.zephyr = true;
    this.K.g = mo.kepbol(groszKep({ szin: "#d8202a", varrat: "rgba(80,0,8,.38)", lec: "rgba(90,6,14,.55)" })); this.K.sj = logo; this.o.sjk = [.215, .58, .178, .078]; const cs = V.cs.fej.matricaZ, gl = mo.gl; this.matr = { v: mo.vao([[V.cs.bajt(cs.o, cs.n * 4), [[0, 3, gl.FLOAT, false, 32, 0], [1, 3, gl.FLOAT, false, 32, 12], [2, 2, gl.FLOAT, false, 32, 24]]]]).v, n: cs.v }; this.logo = logo;
    this.b1 = V.E.szereplo({ haj: "#5b4a3a", polo: "#1d2f55", nadrag: "#cbbd9f", cipo: "#efefec", sapka: "#f6f7f7", szemuveg: "#11151a", bor: "#d79a72" }); this.em = {}; this.allapot = "vitorlazik"; this.int = 0;
  }
  lepRa() { const p = this.V.M.zephyr.p.rudveg; void p; this.R.set(M4.lanc(M4.tol(-3.83, 1, 0), M4.fy(this.rudsz || 0), M4.tol(3.83, -1, 0)), 0); }
  rajz(mo) { super.rajz(mo); mo.matrica(this.matr, this.M, this.logo); const z = M4.pont(this.M, this.V.M.zephyr.p.zaszlo), sz = this.V.szel; mo.test(this.V.M.zaszloHU, M4.lanc(M4.tol(z[0], z[1], z[2]), M4.fy(Math.PI + .25 + Math.sin(this.V.t * .7) * .12), M4.fz(-.1), M4.nagy(this.nagy * 1.25)), { haj: [8.5, 6.2, .085 * sz, 0], huz: 0 }); }
  /* a kormányos: ül és kormányoz a rúddal, vagy feláll és integet (a 10. képsor szerint) */
  legenyseg(dt) {
    const V = this.V, t = V.t, q = this.oldal(), aa = Math.abs(szogkul(this.th, 0)); if (this.ql == null) this.ql = q; if (this.ql !== q && (!this.man || this.man.k > .35) && !this.int) this.ql = q; const p = this.int, o = this.ql;
    this.rudsz = kozelit(this.rudsz || 0, clamp(this.kor * .6 - o * .16, -.55, .55), 3.5, dt); const rv = [-3.83 + Math.cos(this.rudsz) * 1.3, 1.14, -Math.sin(this.rudsz) * 1.3]; let P;
    if (!p) {   /* ül a szél felőli padon, keze a rúdon */
      const x = -3.0, z = o * .62, w = Math.sin(t * .9) * .02, hat = aa > 1.8; P = { h: [x, .945, z], yaw: o * .45 + w, dol: -.08, hajl: .2 + w, old: -this.heel * .5, kJ: null, kB: null, lJ: { c: [x + .42, .55, z - o * .36 + .1], p: [.6, 1, -o * .4] }, lB: { c: [x + .30, .55, z - o * .42 - .08], p: [.6, 1, -o * .4] }, nez: hat ? [8, 6, 1] : [12, 4.6, o * 2], seb: 5, sebh: 4 };
      const tolv = { c: rv, p: [-.5, -.8, o * .3] }, sz = { c: [x + .34, 1.18, z + o * .02], p: [-.4, -.8, o * .5] }; if (o > 0) { P.kB = tolv; P.kJ = sz; } else { P.kJ = tolv; P.kB = sz; }
      if (this.intesul || this.atul) {   /* a túloldali padon, a néző felé fordulva ül; egyik keze a rúdon, a másikkal integet */
        const k = this.kepernyo(), f = Math.sin(t * 7.2), xx = -2.98, zz = -.60 * k; P.h = [xx, .945, zz]; P.yaw = -k * (Math.PI / 2 - .22); P.old = this.heel * 0; P.csav = 0; P.hajl = .12; P.lJ = { c: [xx - .13 * k, .55, zz + .46 * k], p: [.1, 1, k * .7] }; P.lB = { c: [xx + .13 * k, .55, zz + .46 * k], p: [.1, 1, k * .7] }; const kar = { d1: [.20, .50, -k], d2: [.14, 1, -k * (.18 + f * .5)], t: -.25 * k }, rud = { c: [-3.24, 1.15, -Math.sin(this.rudsz) * .6], p: [-.5, -1, k * .2] }, pih = { c: [xx + .16, 1.17, zz + .36 * k], p: [.5, -1, 0] }; if (k > 0) { P.kJ = rud; P.kB = this.intesul ? kar : pih; } else { P.kB = rud; P.kJ = this.intesul ? kar : pih; } P.nez = this.nezore(); P.seb = 6; P.sebh = 3.2; }
    } else P = this.integet(p, t);
    V.E.ad(this.b1, this.M, P, this.em, dt); this.fejhely = M4.pont(this.M, V.E.csont(4).slice());
  }
  kepernyo() { return Math.cos(this.th) > 0 ? 1 : -1; }   /* melyik keze esik a néző felé, kívülre */
  nezore() { const d = m3.vissza([this.M[0], this.M[1], this.M[2], this.M[4], this.M[5], this.M[6], this.M[8], this.M[9], this.M[10]].map((v) => v / this.nagy), [0, .15, 1]); return [-2.6 + d[0] * 40, 1.8 + d[1] * 40, d[2] * 40]; }
  /* p: 1 feláll, kezével a merevítőt fogja; 2 egy kézzel integet, a másik a bumon; 3 két kézzel */
  integet(p, t) {
    const n = this.nezore(), yaw = Math.atan2(-(n[2]), n[0] + 2.6), px = Math.cos(yaw), pz = -Math.sin(yaw), x = -2.55, z = .1, y = .46, u = Math.sin(t * 1.4) * .012, a = Math.sin(t * 6.8), b = Math.sin(t * 6.8 + .7); const P = allas(x, y, z, yaw, { hajl: .02 + u, dol: 0, m: .9 + u * .5, sz: .19, seb: 6.5, sebh: 5, old: -this.heel * .7, nez: n }); const al = { d1: [.22, -.95, .3], d2: [.42, -.9, -.12] };
    if (p === 1) { P.kJ = { d1: [.1, .22, 1], d2: [.28, .8, .75] }; P.kB = { d1: [.2, -.95, -.3], d2: [.45, -.85, .1] }; void al; }
    else if (p === 2) { P.kJ = { d1: [.18, .62, 1], d2: [.12, 1, .12 + a * .55], t: .25 }; P.kB = { d1: [.2, -.8, -.5], d2: [.5, -.35, -.55] }; P.oldal = -.05 + a * .03; }
    else { P.kJ = { d1: [.15, .7, 1], d2: [.12, 1, .35 + a * .45], t: .2 }; P.kB = { d1: [.15, .7, -1], d2: [.12, 1, -.35 - b * .45], t: -.2 }; P.hajl = -.05 + u; P.oldal = a * .04; }
    void px; void pz; return P;
  }
}
/* ================= BÓJÁK: billegnek a hullámon, a hajók hullámai megmozgatják ================= */
class Boja {
  constructor(V, nev, x, z, o = {}) { this.V = V; this.m = V.M[nev]; this.x = x; this.z = z; this.y = 0; this.a = 0; this.b = 0; this.va = 0; this.vb = 0; this.ph = V.R() * 9; this.nagy = o.nagy || 1; this.zaszlo = o.zaszlo; this.forog = o.forog || 0; this.lat = 1; }
  lep(dt) {
    const V = this.V, t = V.t + this.ph; if (!this.viszik) { let la = 0; for (const h of V.hajok) { const d = Math.hypot(h.x - this.x, (h.z - this.z) * .8); if (d < 12) la += (1 - d / 12) * h.v * .09; } const vh = 1 + V.viharnal(this.x) * 2.6, cx = (.055 + la * .22) * vh * Math.sin(t * 1.7) + .03 * Math.sin(t * 2.9) + .05 * V.szel * vh, cz = (.045 + la * .2) * vh * Math.sin(t * 1.35 + 1); const w = 3.1; this.va += ((cx - this.a) * w * w - this.va * .9) * dt; this.a += this.va * dt; this.vb += ((cz - this.b) * w * w - this.vb * .9) * dt; this.b += this.vb * dt; this.y = Math.sin(t * 1.5) * .06 * vh - .02; }
    const M = this.M = M4.lanc(M4.tol(this.x, this.y, this.z), M4.fz(this.a), M4.fx(this.b), M4.fy(this.forog + Math.sin(t * .13) * .22), M4.nagy(this.nagy)); V.mo.test(this.m, M); if (this.zaszlo) { const z = M4.pont(M, [0, 4.08, 0]); V.mo.test(V.M.zaszloP, M4.lanc(M4.tol(...z), M4.fy(Math.PI + .2 + Math.sin(t * .8) * .15), M4.nagy(this.nagy)), { haj: [8, 5, .09, 0] }); }
    if (!this.viszik && this.y < .5) V.hab.szoknya(V.szBoja, M4.lanc(M4.tol(this.x, 0, this.z), M4.nagy(this.nagy)), .24 + V.viharnal(this.x) * .5 + Math.abs(this.va) * .5, 0, this.ph, .55);
  }
}
/* ================= HAB, NYOMDOKVÍZ, VÍZCSEPPEK ================= */
const VS_NYOM = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec4 p; layout(location=1) in vec4 q; out vec3 vW; out vec4 vQ; out vec4 vA;   /* q: keresztirány -1..1, út, kor 0..1, erő */
void main() { vec4 w = vec4(p.xyz, 1.); vW = w.xyz; vQ = q; vA = uAVP * w; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w; }`;
const FS_NYOM = GL_FEJ + GL_FENY + `
in vec3 vW; in vec4 vQ; in vec4 vA; uniform sampler2D uHul; out vec4 o;
void main() { float a = 1. - vQ.z, u = abs(vQ.x), t = uE.x; vec2 p = vW.xz; float n = texture(uHul, vec2(p.x / 7.3 + t * .012, p.y / 19.)).a, n2 = texture(uHul, vec2(p.x / 2.9 - t * .02, p.y / 7.1) + .37).a, n3 = texture(uHul, vec2(p.x / 1.1, p.y / 2.7 + t * .03) + .11).a, n4 = texture(uHul, vec2(p.x / 17., p.y / 31.) + .63).b; float z = n * .32 + n2 * .34 + n3 * .34;
  float ko = exp(-pow(u / .46, 2.)) * pow(a, 1.5), sz = exp(-pow((u - .82) / .15, 2.)) * .72 * pow(a, 1.15); float d = clamp((ko * 1.1 + sz) * vQ.w * (.72 + .56 * n4), 0., 1.3); float f = smoothstep(.98 - d * .72, 1.16 - d * .46, z + .2) * min(1., d * 2.); f = max(f, .30 * d * d * ko * (.5 + z));
  float sh = arnyek(vA, 1.); vec3 c = kep(vec3(.84, .91, .95) * (uFel.rgb * 1.05 + uNap.rgb * (.5 + .32 * n3) * sh + vec3(.6, .75, 1.1) * uVi.y * .7)); o = vec4(c, 1.) * clamp(f, 0., 1.) * .9; }`;
const VS_SZOKNYA = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec4 p; layout(location=1) in vec2 q; uniform mat4 uM; uniform vec4 uP; out vec3 vW; out vec3 vQ; out vec4 vA;   /* p: x, z, kifelé nx, nz; q: hossz menti 0 tat..1 orr, sor 0..1; uP: sebesség 0..1.5, dőlés, eltolás, szélesség */
float h1(float x) { return sin(x * 3.1) * .5 + sin(x * 7.3 + 1.7) * .3 + sin(x * 13.7 + .6) * .2; }
void main() { float t = q.x, r = q.y, V = uP.x, old = sign(p.y) * uP.y; float al = V * (1. + clamp(old * 1.7, -.6, 1.)); float orr = exp(-pow((t - .9) / .13, 2.)), tat = exp(-pow(t / .1, 2.)), ko = smoothstep(.95, .3, t); float H = al * (.36 * orr + .09 * ko + .09 * tat) * (1. + .38 * h1(t * 9. + uE.x * 2.3 * V + uP.z)); float W = uP.w * (.25 + .9 * ko * V + .75 * orr + .5 * tat);
  float y = r < .2 ? H * .86 : r < .45 ? H : r < .75 ? H * .42 : 0., k = r < .2 ? 0. : r < .45 ? .22 : r < .75 ? .62 : 1.; vec3 b = vec3(p.x + (r > .1 ? orr * .25 * V * k : 0.), 0., p.y) + vec3(p.z, 0., p.w) * W * k; vec4 w = uM * vec4(b, 1.); w.y = y + .012; vW = w.xyz; vQ = vec3(t * 9. + uE.x * V * 1.35 + uP.z, r, clamp(al * (.42 * ko + 1.5 * orr + .9 * tat), 0., 1.4)); vA = uAVP * w; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w; }`;
const FS_SZOKNYA = GL_FEJ + GL_FENY + `
in vec3 vW, vQ; in vec4 vA; uniform sampler2D uHul; out vec4 o;
void main() { float x = vQ.x, y = vQ.y; float n = texture(uHul, vec2(x * .21, y * .42 + x * .04)).a, n2 = texture(uHul, vec2(x * .57 + .3, y * .9 + uE.x * .10)).a, n3 = texture(uHul, vec2(x * 1.4 + .13, y * 2.1 - uE.x * .16)).a; float z = n * .38 + n2 * .34 + n3 * .28, d = vQ.z * (1. - smoothstep(.42, 1., y) * .8);
  float f = smoothstep(.95 - d * .62, 1.12 - d * .38, z + .22) * min(1., d * 2.2); f *= smoothstep(1., .75, y) * mix(.75, 1., smoothstep(0., .25, y)); float sh = arnyek(vA, 1.), ar = .62 + .38 * smoothstep(.35, .75, n2 * .5 + n3 * .5);
  vec3 c = kep(vec3(.84, .92, .96) * (uFel.rgb * (.9 + y * .3) + uNap.rgb * .85 * ar * sh + vec3(.6, .75, 1.1) * uVi.y * .7)); o = vec4(c, 1.) * clamp(f, 0., 1.) * .92; }`;
const VS_PONT = GL_FEJ + GL_KOZOS + `
layout(location=0) in vec2 s; layout(location=1) in vec4 p; layout(location=2) in vec4 c; layout(location=3) in vec4 k; uniform vec2 uPx; out vec2 vS; out vec4 vC; flat out vec4 vK; out vec3 vW;   /* p: hely, méret; c: szín+átlátszóság; k: fajta, szög, nyúlás, vízre fektetve */
void main() { vec2 q = s * 2. - 1.; vS = q; vC = c; vK = k; float a = k.y, ca = cos(a), sa = sin(a); vec2 r = vec2(q.x * k.z, q.y); r = vec2(ca * r.x - sa * r.y, sa * r.x + ca * r.y) * p.w; vec4 w = vec4(p.xyz, 1.); if (k.w > .5) w.xz += r; vW = w.xyz; mat4 M = uVi.z > .5 ? uTVP : uVP; vec4 g = M * w; if (k.w < .5) g.xy += r * uPx; gl_Position = g; }`;
const FS_PONT = GL_FEJ + GL_KOZOS + `
in vec2 vS; in vec4 vC; flat in vec4 vK; in vec3 vW; uniform sampler2D uHul; out vec4 o;   /* fajták: 0 vízcsepp, 1 hab-pára, 2 füst, 3 szikra (izzó), 4 konfetti, 5 habfolt a vízen, 6 gyűrű a vízen, 7 izzó gömbfény */
vec3 tm(vec3 c) { return (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); }
void main() { if (uVi.z > .5 && vW.y < -.02) discard; float d = length(vS), a = 0., add = 0.; int f = int(vK.x + .5); vec3 c = pow(vC.rgb, vec3(2.2)), fe = uFel.rgb * 1.05 + uNap.rgb * .8 + vec3(.6, .75, 1.1) * uVi.y;
  if (f == 0) { a = smoothstep(1., .45, d); c *= fe * (1. + .5 * smoothstep(.4, 0., length(vS - vec2(.25, .3)))); }
  else if (f == 1) { float n = texture(uHul, vS * .21 + vK.y).a, n2 = texture(uHul, vS * .63 + vK.y * 1.7).a, n3 = texture(uHul, vS * 1.9 + vK.y * 2.3).a; float z = n * .40 + n2 * .34 + n3 * .26; a = smoothstep(1., .15, d) * smoothstep(.34, .74, z + (1. - d) * .30) * 1.15; c *= fe * (.86 + .28 * n2); }
  else if (f == 2) { float n = texture(uHul, vS * .17 + vec2(vK.y * .37, vK.y * .11)).b, n2 = texture(uHul, vS * .41 + vK.y).b; a = smoothstep(1., .35, d + (n - .5) * .9 + (n2 - .5) * .35); c *= uFel.rgb * (1. - .25 * vS.y) + uNap.rgb * clamp(.5 + .55 * dot(vS, uL.xy) + (n - .5) * .8, .08, 1.3) * .75; }
  else if (f == 3) { a = pow(max(0., 1. - d), 1.7); c *= 3.4; add = .85; } else if (f == 4) { a = 1.; c *= fe; }
  else if (f == 5) { vec2 w = vW.xz, e = vec2(vK.y * .37, vK.y * .71); float n = texture(uHul, vec2(w.x / 2.9, w.y / 7.1) + e).a, n2 = texture(uHul, vec2(w.x / 1.15, w.y / 2.9) + e.yx).a, n3 = texture(uHul, vec2(w.x / .46, w.y / 1.3) + e * 1.7).a, z = n * .34 + n2 * .38 + n3 * .28, q = vC.a * (1. - d * d * .85) * .74; a = smoothstep(.98 - q * .66, 1.17 - q * .42, z + .21) * min(1., q * 2.6) * smoothstep(1., .7, d + (n2 - .5) * .5); c *= fe * (.70 + .36 * n3); o = vec4(pow(clamp(tm(c * uE.y), 0., 1.), vec3(1. / 2.2)), 1.) * a * .94; return; }
  else if (f == 9) { a = smoothstep(1., .15, d) * vC.a; o = vec4(vec3(.012, .030, .060) * a, a); return; }
  else if (f == 6) { a = smoothstep(.16, .0, abs(d - .82)) * (.55 + .45 * texture(uHul, vS * .4 + vK.y).a); c *= fe; } else if (f == 8) { a = pow(max(0., 1. - abs(vS.y)), 1.6) * smoothstep(1., .9, abs(vS.x)); c *= 3.2; add = 1.; } else { a = pow(max(0., 1. - d), 2.2); c *= 2.4; add = 1.; }
  a *= vC.a; c = pow(clamp(tm(c * uE.y), 0., 1.), vec3(1. / 2.2)); o = vec4(c * a, a * (1. - add)); }`;
class Hab {
  constructor(V) {
    const mo = V.mo, gl = mo.gl; this.V = V; this.mo = mo; mo.prog("nyom", VS_NYOM, FS_NYOM); mo.prog("szoknya", VS_SZOKNYA, FS_SZOKNYA); mo.prog("pont", VS_PONT, FS_PONT); this.nyomok = new Map(); this.maxC = 7000; this.nA = new Float32Array(this.maxC * 8); const q = mo.vao([[this.nA, [[0, 4, gl.FLOAT, false, 32, 0], [1, 4, gl.FLOAT, false, 32, 16]], true]]); this.nV = q.v; this.nB = q.B[0]; this.nN = 0;
    this.max = V.telefon ? 420 : 900; this.p = []; this.pA = new Float32Array(this.max * 12); const s = mo.vao([[new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), [[0, 2, gl.FLOAT, false, 8, 0]]], [this.pA, [[1, 4, gl.FLOAT, false, 48, 0, false, 1], [2, 4, gl.FLOAT, false, 48, 16, false, 1], [3, 4, gl.FLOAT, false, 48, 32, false, 1]], true]]); this.pV = s.v; this.pB = s.B[1]; this.szoknyak = []; this.egy = [];
  }
  /* nyomdokvíz: a tat útja; w: félszélesség indulóban, no: szélesedés m/s, elet: mp, dz: oldalsodrás (hogy a hajó tengelyében induljon) */
  nyom(kulcs, x, z, nx, nz, o) { const t = this.V.t; let n = this.nyomok.get(kulcs); if (!n) this.nyomok.set(kulcs, (n = { p: [], ut: Math.random() * 50 })); n.elet = o.elet || 11; const l = n.p[n.p.length - 1], d = l ? Math.hypot(x - l.x, z - l.z) : 9; if (l && d > 25) n.p.length = 0; if (!l || d > .55 || t - l.t > .5) { n.ut += d; n.p.push({ x, z, nx, nz, t, w: o.w, no: o.no, e: o.ero, u: n.ut, dx: o.dx || 0, dz: o.dz || 0 }); } n.fej = { x, z, nx, nz, t, w: o.w, no: o.no, e: o.ero, u: n.ut + d, dx: 0, dz: 0 }; n.utolso = t; }
  epit() {   /* a nyomdokvizek szalagjai */
    const t = this.V.t, A = this.nA; let k = 0; const U = [-1, -.42, .42, 1]; for (const [kk, n] of this.nyomok) { while (n.p.length && t - n.p[0].t > n.elet) n.p.shift(); if (!n.p.length) { if (t - n.utolso > n.elet) this.nyomok.delete(kk); continue; } const L = t - n.utolso < .1 ? [...n.p, n.fej] : n.p; let el = null; for (let i = 0; i < L.length; i++) { const p = L[i], kor = (t - p.t) / n.elet, a = t - p.t, dr = 2.2 * (1 - Math.exp(-a / 2.2)), w = p.w + p.no * a * (1 - kor * .35), x = p.x + p.dx * dr, z = p.z + p.dz * dr, S = U.map((u) => [x + p.nx * w * u, .012 + .004 * i / L.length, z + p.nz * w * u, 1, u, p.u, clamp(kor), p.e * (i === 0 ? 0 : 1)]); if (el && k + 18 < this.maxC) for (let j = 0; j < 3; j++) for (const c of [el[j], S[j], S[j + 1], el[j], S[j + 1], el[j + 1]]) { A.set(c, k * 8); k++; } el = S; } }
    this.nN = k; const gl = this.mo.gl; if (k) { gl.bindBuffer(gl.ARRAY_BUFFER, this.nB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, A, 0, k * 8); }
  }
  /* habszoknya a test körül: körvonal egyszer, a magasság az árnyalóban; pts: [[x, z(félszélesség), t]…] a tattól az orrig */
  szoknyaTest(pts, tatzar = true) { const P = []; const n = pts.length; for (const o of [1, -1]) for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; P.push([pts[i][0], pts[i][1] * o, (a[1] - b[1]) / l, (b[0] - a[0]) / l * o, pts[i][2]]); } void tatzar; const V = [], R = [0, .3, .65, 1], be = (q, r) => V.push(q[0], q[1], q[2], q[3], q[4], r); for (let o = 0; o < 2; o++) for (let i = 0; i < n - 1; i++) for (let r = 0; r < 3; r++) { const a = P[o * n + i], b = P[o * n + i + 1]; be(a, R[r]); be(b, R[r]); be(b, R[r + 1]); be(a, R[r]); be(b, R[r + 1]); be(a, R[r + 1]); } const gl = this.mo.gl; return { v: this.mo.vao([[new Float32Array(V), [[0, 4, gl.FLOAT, false, 24, 0], [1, 2, gl.FLOAT, false, 24, 16]]]]).v, n: V.length / 6 }; }
  szoknya(g, M, seb, dol, elt, w = 1) { this.szoknyak.push([g, M, seb, dol, elt, w]); }
  /* részecske: {x,y,z,vx,vy,vz,m méret,no növekedés,e élet,sz szín [r,g,b 0..1 sRGB],a átlátszóság,f fajta,g nehézkedés,le légellenállás,sg szög,sv forgás,ny nyúlás,la vízre fektetve} */
  be(o) { if (this.p.length >= this.max) this.p.shift(); o.k = 0; o.g = o.g == null ? 9 : o.g; this.p.push(o); }
  csobban(x, z, ero = 1, o = {}) {   /* csobbanás: vízkorona, permet, habfolt, gyűrűk */
    const n = Math.round((o.n || 34) * Math.min(1.6, ero)); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, r = .15 + Math.random() * .35 * ero, v = (1.1 + Math.random() * 1.6) * Math.sqrt(ero), h = (2.4 + Math.random() * 3.6) * Math.sqrt(ero); this.be({ x: x + Math.cos(a) * r, y: .05, z: z + Math.sin(a) * r, vx: Math.cos(a) * v + (o.vx || 0) * .5, vy: h, vz: Math.sin(a) * v, m: (.05 + Math.random() * .085) * (o.m || 1), e: .7 + Math.random() * .6, sz: [.93, .97, 1], a: .95, f: 0, le: .35 }); }
    for (let i = 0; i < 6 * ero; i++) { const a = Math.random() * TAU; this.be({ x: x + Math.cos(a) * .3, y: .25, z: z + Math.sin(a) * .3, vx: Math.cos(a) * .8 + (o.vx || 0) * .3, vy: 1.6 + Math.random() * 1.4, vz: Math.sin(a) * .6, m: .28 * ero, no: .55, e: .75 + Math.random() * .4, sz: [.92, .96, 1], a: .42, f: 1, g: 3.5, le: 1.2, sg: Math.random() * 6 }); }
    this.folt(x, z, .7 * ero, 1.1, 3.6, .95); for (let i = 0; i < 2; i++) this.be({ x, y: .02, z, vx: 0, vy: 0, vz: 0, m: .3 + i * .5 * ero, no: 1.6 * ero, e: 1.5 + i * .5, sz: [.85, .93, 1], a: .4, f: 6, g: 0, la: 1, sg: Math.random() });
  }
  /* egyetlen képkockára szóló fénypont vagy pamacs: lámpa villanása, csillanás */
  feny(x, y, z, m, sz, a, f = 7, sg = 0, ny = 1) { this.egy.push({ x, y, z, m, sz, a, f, sg, ny, k: 1, e: 1e9, hal: 1, be: 0 }); }
  arnyek(x, z, m, a, ny = 1) { this.egy.push({ x, y: .013, z, m, sz: [0, 0, 0], a, f: 9, sg: 0, ny, la: 1, k: 1, e: 1e9, hal: 1, be: 0 }); }
  folt(x, z, m, no, e, a, o = {}) { this.be({ x, y: .016, z, vx: o.vx || 0, vy: 0, vz: 0, m, no, e, sz: [.95, .98, 1], a, f: 5, g: 0, la: 1, sg: Math.random() * 9 }); }
  lep(dt) { const P = this.p, sz = this.V.szel; let j = 0; for (let i = 0; i < P.length; i++) { const p = P[i]; p.k += dt; if (p.k >= p.e) continue; const l = Math.exp(-(p.le || 0) * dt); p.vy -= p.g * dt; p.vx = p.vx * l - (p.sod || 0) * sz * dt; p.vy *= l; p.vz *= l; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.m += (p.no || 0) * dt; if (p.sv) p.sg += p.sv * dt; if (p.y < 0 && p.g > 0 && !p.la) { if (p.f === 4) { p.y = .02; p.vx = p.vy = p.vz = 0; p.g = 0; } else continue; } P[j++] = p; } P.length = j; }
  _pontok(mo, tukor) {
    this.cseppk = lerp(1, .50, sima(9, 26, mo.S)); const P = this.egy.length ? [...this.p.slice(Math.max(0, this.p.length + this.egy.length - this.max)), ...this.egy] : this.p; if (!P.length) return; const gl = mo.gl, A = this.pA; if (!this.felt) { P.sort((a, b) => (b.la || 0) - (a.la || 0) || a.z - b.z); let k = 0; for (const p of P) { const q = p.k / p.e, cs = p.f === 0 || (p.f === 1 && !p.ny) ? Math.hypot(p.vx || 0, p.vy || 0) : 0, ny = cs > .8 ? 1 + Math.min(1.9, cs * .24) : p.ny || 1, be = p.be === 0 ? 1 : Math.min(1, p.k / (p.be || .04)), ki = 1 - sima(p.hal == null ? .45 : p.hal, 1, q); A[k] = p.x; A[k + 1] = p.y; A[k + 2] = p.z; A[k + 3] = cs ? p.m * (p.f === 0 ? this.cseppk : 1) / Math.sqrt(ny) : p.m; A[k + 4] = p.sz[0]; A[k + 5] = p.sz[1]; A[k + 6] = p.sz[2]; A[k + 7] = p.a * be * ki; A[k + 8] = p.f; A[k + 9] = cs > .8 ? Math.atan2(p.vy, p.vx) : p.sg || 0; A[k + 10] = ny; A[k + 11] = p.la || 0; k += 12; } gl.bindBuffer(gl.ARRAY_BUFFER, this.pB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, A, 0, k); this.felt = true; }
    const Q = mo.P.pont, u = Q.u; gl.useProgram(Q.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mo.tex.hul); gl.uniform1i(u.uHul, 0); gl.uniform2f(u.uPx, 2 * mo.S / mo.w, 2 * mo.S / mo.h); gl.bindVertexArray(this.pV); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, P.length);
  }
  rajz(mo, tukor) {
    const gl = mo.gl; if (tukor) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); this._pontok(mo, true); gl.depthMask(true); gl.disable(gl.BLEND); return; }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mo.tex.hul); if (this.nN) { const P = mo.P.nyom; gl.useProgram(P.p); gl.uniform1i(P.u.uHul, 0); gl.bindVertexArray(this.nV); gl.drawArrays(gl.TRIANGLES, 0, this.nN); }
    if (this.szoknyak.length) { const P = mo.P.szoknya, u = P.u; gl.useProgram(P.p); gl.uniform1i(u.uHul, 0); for (const [g, M, s, d, e, w] of this.szoknyak) { gl.uniformMatrix4fv(u.uM, false, M); gl.uniform4f(u.uP, s, d, e, w); gl.bindVertexArray(g.v); gl.drawArrays(gl.TRIANGLES, 0, g.n); } }
    this._pontok(mo, false); this.felt = false;
  }
}
/* ================= A VERSENY: pálya, szél, hajók, fordulók ================= */
const HAJOK = [
  { szam: 527, test: "#f3f5f6", csik: "#1d3a78", jel: "#1d3a78", grosz: "#eef0ef", fock: "#eef0ef", fcsik: [[.18, .36, "#1d3a78"], [.54, .72, "#1d3a78"]], spi: [[.34, "#d3222c"], [.31, "#f4f5f4"], [.35, "#1f4fae"]] },
  { szam: 12, test: "#f0ad16", csik: "#1b2a44", jel: "#1b2a44", grosz: "#f1e6cb", fock: "#f1e6cb", fcsik: [[.08, .2, "#e09a12"]], spi: [[.24, "#f6b81c"], [.2, "#fff3d0"], [.56, "#f6b81c"]], skozep: null, polo: "#1f5fa8" },
  { szam: 21, test: "#2e9fc0", csik: "#ffffff", jel: "#17608f", grosz: "#f1f3f3", fock: "#e6eef1", fcsik: [[.3, .5, "#2e9fc0"]], spi: [[.36, "#1f63c4"], [.28, "#f4f6f7"], [.36, "#1f63c4"]], polo: "#e0721c" },
  { szam: 7, test: "#16294a", csik: "#d3222c", jel: "#c3202a", grosz: "#eceeed", fock: "#eceeed", fcsik: [[.0, .13, "#c3202a"], [.62, .72, "#c3202a"]], spi: [[.3, "#c3202a"], [.4, "#c3202a"], [.3, "#c3202a"]], skozep: "#f6f7f7" },
  { szam: 39, test: "#1f7a4d", csik: "#f3f5f6", jel: "#155c39", grosz: "#efefe6", fock: "#efefe6", fcsik: [[.42, .6, "#1f7a4d"]], spi: [[.3, "#ff8a1f"], [.4, "#f7f7f3"], [.3, "#ff8a1f"]], polo: "#ff8a1f" }];
class Verseny {
  constructor(mo, cs, o = {}) {
    this.mo = mo; this.cs = cs; this.telefon = !!o.telefon; this.fel = mo.fel; this.t = 100 + Math.random() * 100; this.szel = 1; this.R = o.mag ? vel(o.mag) : Math.random; this.vihar = null; this.M = {}; for (const k of Object.keys(cs.fej)) if (cs.fej[k].vo != null) this.M[k] = mo.modell(cs, k); this.E = new Emberek(mo, cs, 48); this.hab = new Hab(this); mo.utan2 = this.hab;
    const kv = []; for (let i = 0; i <= 26; i++) { const t = i / 26, x = -4.9 + 10 * t, b = FED.b(x) * (.9 - .34 * sima(.55, 1, t)); kv.push([x + .1 * sima(.72, 1, t) * -.3, b * .98, t]); } this.szTest = this.hab.szoknyaTest(kv);
    const kb = []; for (let i = 0; i <= 12; i++) { const a = Math.PI - i / 12 * Math.PI; kb.push([Math.cos(a) * .9, Math.max(.02, Math.sin(a) * .9), .5]); } this.szBoja = this.hab.szoknyaTest(kb);
    const H = this.telefon ? [0, 1, 2] : [0, 1, 2, 3, 4]; this.hajok = H.map((i) => new Hajo(this, { ...HAJOK[i], ph: i * 2.3 + 1, ruha: i, letszam: this.telefon ? 4 : 5 })); this.lok = { x: 0, z: 0, r: 26, e: 0 }; this.jelenetek = []; this.bojak = []; this.kesz = this.betolt(cs);
  }
  async betolt(cs) { const kep = async (n) => { const l = cs.fej[n], b = await createImageBitmap(new Blob([cs.bajt(l.o, l.n)], { type: "image/webp" }), { imageOrientation: "flipY", premultiplyAlpha: "premultiply" }); return this.mo.kepbol(b, { bmp: true }); }; [this.logo, this.felho1, this.felho2, this.viharfal] = await Promise.all(["logo", "felho1", "felho2", "viharfal"].map(kep)); this.zephyr = new Zephyr(this, this.logo); this.hajok.push(this.zephyr); }
  v(a, b) { return a + this.R() * (b - a); }
  /* széllökések: a vízen sötét foltként vonulnak jobbról balra */
  szelnel(x) { const t = this.t; return .75 + .22 * Math.sin(t * .33 + x * .021) + .12 * Math.sin(t * .83 + x * .047) + .35 * this.lok.e * Math.exp(-Math.pow((x - this.lok.x) / this.lok.r, 2)); }
  viharnal(x) { const s = this.vihar; return s ? s.k * Math.exp(-Math.pow((x - s.x) / (s.w * 1.15), 2)) : 0; }
  palya() { const f = this.fel; this.xf = Math.min(f * .64, f - 18); this.xa = Math.max(-f * .68, -f + 18); this.zb = -1.9; }
  /* a pálya szakaszai: fel (élesen, fordulókkal) → fbo (felső bója) → hat (hátszél) → abo (alsó bója) */
  polar(b) { const a = Math.abs(szogkul(b.th, 0)); return (a < .5 ? lerp(1.0, 2.55, a / .5) : a < 1.5 ? lerp(2.55, 3.55, sima(.7, 1.5, a)) : lerp(3.55, 3.15, sima(1.5, 2.7, a))) * b.vt * (.9 + .14 * this.szelnel(b.x)) * (1 + this.viharnal(b.x) * .28) * (this.telefon ? 1.25 : 1.12); }
  kezdes() {   /* kiinduló helyzet: szétszórva a pályán */
    this.palya(); this.bojak = [this.boF = new Boja(this, 'boja1', this.xf, this.zb), this.boA = new Boja(this, 'boja2', this.xa, this.zb, { zaszlo: 1 }), this.boK = new Boja(this, 'boja3', lerp(this.xa, this.xf, .47), this.zb - .5)]; const n = this.hajok.length, sor = this.telefon ? [.08, .4, .82, .58] : [.05, .19, .47, .66, .86, .34]; this.hajok.forEach((b, i) => { b.vt = 1 + (((i * 37) % 11) / 11 - .5) * .07; const k = (sor[i] + this.v(-.03, .03)) % 1, L = this.xf - this.xa; if (k < .56) { const u = k / .56; b.x = lerp(this.xa + 6, this.xf - 8, u); b.fazis = "fel"; this.ujSzakaszok(b, b.x); b.th = b.szak[0].q * .73; b.z = b.szak[0].q > 0 ? 5.4 : 3; b.szak[0].z0 = b.z; } else { const u = (k - .56) / .44; b.x = lerp(this.xf - 6, this.xa + 9, u); b.fazis = "hat"; b.th = 2.8; b.z = i % 2 ? -6.1 : -9; b.sav = b.z; } b.v = this.polar(b); void L; void n; });
    for (let i = 0; i < 900; i++) { this.t += .05; this.hajok.forEach((b) => this.mozgat(b, .05)); } this.hajok.forEach((b) => { b.vitorlaAlap && b.vitorlaAlap(); for (let i = 0; i < 90; i++) { b.vitorla(.05); b.dolesszog(.05); } b.lep(.016); });
  }
  atmeretez(fel) {   /* az ablak szélessége változott: a pálya vele nyúlik, mindenki a helyén marad */
    const k = fel / this.fel; if (Math.abs(k - 1) < .002) return; this.fel = fel; this.palya(); for (const b of this.hajok) { b.x *= k; if (b.szak) b.szak.forEach((s) => { s.x0 *= k; s.x1 *= k; }); } this.boF.x = this.xf; this.boA.x = this.xa; this.boK.x = lerp(this.xa, this.xf, .47); this.hab.nyomok.clear(); this.hab.p.length = 0; this.jelenetek.forEach((j) => j.atmeretez && j.atmeretez(k));
  }
  ujSzakaszok(b, x0) {   /* élesen a felső bójáig: páros számú szakasz, az utolsó jobbcsapáson ér a bójához */
    const x1 = this.xf + 3, L = x1 - x0; let n = L > 104 ? (this.R() < .62 ? 4 : 2) : L > 42 ? 2 : 1; if (n === 4 && L < 120) n = 2; const s = []; let sum = 0; for (let i = 0; i < n; i++) { const w = this.v(.8, 1.25); s.push(w); sum += w; } let x = x0; b.szak = s.map((w, i) => { const q = (n - i) % 2 ? 1 : -1, h = L * w / sum, o = { q, x0: x, x1: x + h, z1: q > 0 ? (i === n - 1 ? 2.5 : this.v(1.6, 2.6)) : this.v(5.6, 7.4) }; x += h; return o; }); b.sz = 0;
  }
  /* egy kanyar előre kiszámolt természetes elmozdulása */
  _elore(b, th0, th1, T, tip) { let x = 0, z = 0, v = b.v; const o = { th: 0, x: b.x, vt: b.vt }, N = 60, dt = T / N; for (let i = 0; i < N; i++) { const k = (i + .5) / N; o.th = th0 + (th1 - th0) * this.gorbe(k, tip); v = kozelit(v, this.polar(o), .42, dt); x += Math.cos(o.th) * v * dt; z -= Math.sin(o.th) * v * dt; } return [x, z]; }
  gorbe(k, tip) { return tip === "fordulo" ? sima(.1, .82, k) + .07 * Math.sin(Math.PI * sima(.62, 1, k)) : sima(.02, .98, k) * .75 + k * .25; }
  kanyar(b, tip, th1, T, z1) { const th0 = b.th, e = this._elore(b, th0, th1, T, tip); b.man = { tip, t: 0, T, k: 0, th0, th1, kz: Math.abs(e[1]) > .4 ? (z1 - b.z) / e[1] : 0, z0: b.z, z1 }; }
  /* a kívánt sáv úgy tolódik, hogy a mentés, az úszók, a lassú járművek mellett hely maradjon; a két irány sávja nem keveredik */
  savhely(b, z, fel) { const ir = Math.sign(Math.cos(b.th)) || 1; for (const v of this.veszelyek || []) { const dx = (v.x - b.x) * ir, r = v.r || 5; if (v.all || dx < -9 || dx > 48) continue; if (fel) { if (v.csakhatra) { if (v.z - z < r) z = v.z - r; } else if (Math.abs(v.z - z) < r) z = v.z - r < 1 || (b.z > v.z && v.z + r < 9.7) ? v.z + r : v.z - r; } else if (v.z < -2 + r && z > v.z - r && v.z > -8) z = v.z - r; } return fel ? clamp(z, 1.0, 9.6) : clamp(z, -10.6, -5.9); }
  /* van-e hely b körül a saját sávjában (jelenet indításához) */
  hely(b, hat = 28, elol = 15) { return this.hajok.every((h) => h === b || h.z < -3 !== b.z < -3 || (h.x - b.x) * Math.sign(Math.cos(b.th)) < -hat || (h.x - b.x) * Math.sign(Math.cos(b.th)) > elol); }
  mozgat(b, dt) {
    if (b.kulso) { b.kulso(b, dt); return; } const t = this.t; let kz = 1, m = b.man; const th0 = b.th;
    if (m) { m.t += dt; m.k = Math.min(1, m.t / m.T); b.th = m.th0 + (m.th1 - m.th0) * this.gorbe(m.k, m.tip); kz = m.kz; }
    else if (b.fazis === "fel") {
      const s = b.szak[b.sz]; b.th = kozelit(b.th, s.q * (.72 + .035 * Math.sin(t * .31 + b.ph) + .03 * Math.sin(t * .77 + b.ph * 2)), 1.2, dt); const hat = Math.max(4, s.x1 - b.x), vz = -Math.sin(b.th) * b.v; const zc = this.savhely(b, s.z1, true), kell = (zc - b.z) / (hat / (Math.cos(b.th) * b.v)) + (zc !== s.z1 ? clamp((zc - b.z) * .18, -.7, .7) : 0); kz = Math.abs(vz) > .2 ? clamp(kell / vz, zc !== s.z1 ? -.6 : -.1, .6) : 0;
      if (b.sz < b.szak.length - 1) { if (b.x >= s.x1 - 6.5 && b.v > 1.6) { b.sz++; this.kanyar(b, "fordulo", b.szak[b.sz].q * .72, 5.8, b.z); b.man.kz = .2; } }
      if (zc !== s.z1) b.z += clamp(zc - b.z, -.55, .55) * dt; if (b.sz >= b.szak.length - 1 && b.x >= this.xf + 4.6) { b.fazis = "fbo"; b.sav = this.v(0, 1) < .5 ? -6.4 : -8.8; this.kanyar(b, "boja", 2.76, 8.8, -6.2); }
    } else if (b.fazis === "hat") { b.th = kozelit(b.th, 2.80 + .07 * Math.sin(t * .21 + b.ph) + .04 * Math.sin(t * .53 + b.ph), .8, dt); const cz = this.savhely(b, b.x < this.xa + 40 ? -6 : b.sav, false), vz = -Math.sin(b.th) * b.v; kz = vz ? clamp((cz - b.z) * .12, -.45, .45) / vz : 0; if (b.x <= this.xa + 4.8) { b.fazis = "abo"; this.kanyar(b, "boja", 2 * Math.PI - .72, 8.6, 3.0); } }
    if (m && m.k >= 1) { b.man = null; if (b.fazis === "fbo") b.fazis = "hat"; else if (b.fazis === "abo") { b.fazis = "fel"; b.th -= TAU; this.ujSzakaszok(b, b.x); } }
    /* torlódás elkerülése: a hátul jövő visszavesz, az elöl haladó meglép */
    let f = 1; for (const c of this.akadalyok || this.hajok) { if (c === b || c.sull) continue; const dx = c.x - b.x, dz = Math.abs(c.z - b.z), el = dx * Math.cos(b.th) > 0; if (dz < 4.1 && Math.abs(dx) < 19) { const ellen = Math.cos(c.th) * Math.cos(b.th) < 0 && !b.man && !c.man; if (ellen) continue; const k = 1 - (Math.abs(dx) - 9) / 10; f *= el ? (1 - .42 * clamp(k)) * lerp(1, .06, clamp((14 - Math.abs(dx)) / 3.5) * clamp((4.1 - dz) / 1.1)) : 1 + .1 * clamp(k); } }
    /* aki előtt áll valami, amit nem lehet kikerülni (polip), az megáll és vár */ if (b.fazis === "fel") for (const v of this.veszelyek || []) if (v.all) { const dx = v.x - b.x; if (dx > -4 && dx < 24) f *= lerp(1, .03, clamp((22 - dx) / 5)); }
    b.v = kozelit(b.v, this.polar(b) * f * (b.lassit || 1), f < .3 ? .9 : .42, dt); b.x += Math.cos(b.th) * b.v * dt; const vz = -Math.sin(b.th) * b.v * kz; b.z += vz * dt; b.vzk = -Math.sin(b.th) * b.v - vz; b.spiFel = (b.fazis === "hat" && b.x > this.xa + 21) || (b.fazis === "fbo" && m && m.k > .66); if (b.spiFel && b.s.ny > .98 && !b.spiKesz) b.spiKesz = t; if (!b.spiFel) b.spiKesz = 0; b.fockFel = !(b.fazis === "hat" && b.s.ny > .6 && b.x > this.xa + 38); b.w = szogkul(b.th, th0) / Math.max(dt, 1e-3); b.kor = kozelit(b.kor, clamp(b.w * 1.9, -1, 1), 4, dt);
  }
  hajohab(b) {   /* nyomdokvíz, orrhullám, permet egy versenyhajónál */
    const c = Math.cos(b.th), s = Math.sin(b.th), H = this.hab, sb = b.v / 3; H.nyom(b, b.x - c * 4.75, b.z + s * 4.75, s, c, { w: .95, no: .30, elet: 13, ero: clamp(.45 + sb * .55), dz: b.vzk * .8 }); H.szoknya(this.szTest, b.M, sb * (1 + this.viharnal(b.x) * .5), b.heel, b.ph, 1);
    const cs = b.bol - (b.bolE || 0); b.bolE = b.bol; if (cs < -.0007 && b.v > 1.6 && this.R() < .5 * b.v / 3) { const n = 1 + (this.viharnal(b.x) > .3 ? 4 : 0) + (this.R() < .3 ? 2 : 0), old = Math.sin(b.th) > 0 ? -1 : 1; for (let i = 0; i < n; i++) { const o = this.R() < .7 ? old : -old, e = this.R(); H.be({ x: b.x + c * (4.5 - e * .8) + s * o * (.25 + e * .3), y: .25 + this.R() * .25, z: b.z - s * (4.5 - e * .8) + c * o * (.25 + e * .3), vx: c * b.v * .75 + s * o * (.7 + this.R()), vy: 1.1 + this.R() * 1.7, vz: -s * b.v * .3 + c * o * (.7 + this.R()), m: .05 + this.R() * .06, e: .5 + this.R() * .3, sz: [.93, .97, 1], a: .85, f: 0, le: .5 }); } if (this.R() < .5) H.be({ x: b.x + c * 4.4, y: .3, z: b.z - s * 4.4, vx: c * b.v * .6, vy: .9, vz: 0, m: .25, no: .5, e: .6, sz: [.93, .97, 1], a: .35, f: 1, g: 2.5, le: 1 }); }
  }
  lep(dt) {
    this.t += dt; const l = this.lok; if (l.e <= 0 && this.R() < dt * .06) { l.x = this.fel + 25; l.z = this.v(-5, 3); l.r = this.v(16, 30); l.e = .01; l.k = 0; l.el = 1; } if (l.el) { l.x -= dt * 5.2; l.e = kozelit(l.e, l.x < -this.fel - 20 ? 0 : 1, .8, dt); if (l.x < -this.fel - 60) { l.el = 0; l.e = 0; } }
    this.hajok.forEach((b) => this.mozgat(b, dt)); this.mo.tiszta(); if (this.eg0) this.mo.eg.push((mo, tukor) => this.eg0(mo, tukor)); this.E.tiszta(); this.hab.szoknyak.length = this.hab.egy.length = 0; this.hab.lep(dt); this.hajok.forEach((b) => { b.lep(dt); b.legenyseg(dt); b.rajz(this.mo); if (!b.nincshab) this.hajohab(b); }); this.bojak.forEach((b) => b.lep(dt)); this.szervez(dt); this.hab.epit(); this.mo.utan.push((mo, tukor) => this.hab.rajz(mo, tukor));
  }
}
/* ================= JELENETEK: ritka események, egyszerre legfeljebb kettő ================= */
class Jelenet {   /* közös alap: lépések egymás után; sz: hányadik lépés, k: mióta tart */
  constructor(V) { this.V = V; this.sz = 0; this.k = 0; this.x = 0; this.z = 0; }
  kov(n) { this.sz = n == null ? this.sz + 1 : n; this.k = 0; }
  vege() { this.kesz = true; const i = this.V.jelenetek.indexOf(this); if (i >= 0) this.V.jelenetek.splice(i, 1); }
  szer(kulcs, o) { const T = this.V.szer || (this.V.szer = {}); return T[kulcs] || (T[kulcs] = this.V.E.szereplo(o)); }   /* szereplő egyszer készül el */
  em(i) { const E = this._em || (this._em = {}); return E[i] || (E[i] = {}); }
  ember(kulcs, o, M, P, dt) { this.V.E.ad(this.szer(kulcs, o), M, P, this.em(kulcs), dt); }
}
const JEL = {};   /* név -> { suly, cim, oszt, nagy: a fő helyet foglalja, tilos: mivel nem mehet együtt, lehet(V) } */
Object.assign(Verseny.prototype, {
  szervez(dt) {
    this.veszelyek = []; if (this.varo && this.t > this.varo.t) { const j = this.jelenet(this.varo.n); if (j) { this.varo = null; this.kovJel = this.t + 40; } else this.varo.t = this.t + .5; } for (const j of this.jelenetek.slice()) { j.k += dt; j.lep(dt); } if (this.jelenetTiltva) return; if (this.kovJel == null) this.kovJel = this.t + this.v(16, 28); if (this.t < this.kovJel || this.jelenetek.length >= 2) return;
    const nagy = this.jelenetek.some((j) => JEL[j.nev].nagy), utobbi = this.utobbi || (this.utobbi = []); const L = Object.keys(JEL).filter((n) => { const q = JEL[n]; return q.suly && !(q.nagy && nagy) && !utobbi.includes(n) && !this.jelenetek.some((j) => j.nev === n || (q.tilos || []).includes(j.nev)) && (!q.lehet || q.lehet(this)); });
    if (L.length) { let s = L.reduce((a, n) => a + JEL[n].suly, 0) * this.R(); const n = L.find((k) => (s -= JEL[k].suly) < 0) || L[0]; if (!this.jelenet(n)) { this.kovJel = this.t + 2.5; return; } } this.kovJel = this.t + this.v(26, 58) * (this.jelenetek.length > 1 ? 1.6 : 1);
  },
  jelenet(n) { const j = new JEL[n].oszt(this); j.nev = n; if (j.nemjo) return null; j.x = j.x || 0; this.jelenetek.push(j); (this.utobbi || (this.utobbi = [])).unshift(n); this.utobbi.length = Math.min(this.utobbi.length, 5); return j; },
  /* próbapult: egy jelenet azonnali kérése */
  kerjen(n) { this.jelenetek.filter((j) => JEL[j.nev].nagy).forEach((j) => j.megszakit && j.megszakit()); this.varo = { n, t: this.t }; this.kovJel = this.t + 60; }
});
Verseny.prototype.jelnagy = function (w, h, nev) {   /* közeli kamera egy jelenethez */
  const j = this.jelenetek.find((q) => q.nev === nev) || (nev ? null : this.jelenetek[0]); if (!j) return null; const s = Math.min(w / 21, h / 17.5) * (JEL[j.nev].kozel || .8); return { S: s, alap: h * .2 + s * ((j.z || 0) * .1564 - (j.ky || 0)), teto: h * .5, x: j.x }; };
Object.defineProperty(Verseny.prototype, "jelenetlista", { get() { return Object.keys(JEL).map((n) => [n, JEL[n].cim]); } });
/* ---- a vízben lévő ember: tapos, evez a karjával; int: integet ---- */
function vizben(t, ph, yaw, o = {}) {
  const w = Math.sin(t * 2.1 + ph) * .05, a = Math.sin(t * 3.1 + ph), b = Math.cos(t * 3.1 + ph), i = Math.sin(t * 7.5 + ph); const P = { h: [0, -.43 + w + (o.y || 0), 0], yaw, dol: .10 + (o.dol || 0), hajl: .05, old: Math.sin(t * 1.3 + ph) * .06, lJ: { d1: [.35 + .3 * a, -1, .12], d2: [-.25 + .3 * a, -1, .08] }, lB: { d1: [.35 - .3 * a, -1, -.12], d2: [-.25 - .3 * a, -1, -.08] }, kJ: { d1: [.45 + .1 * b, -.42, .8], d2: [.75 - .25 * a, .12, .55] }, kB: { d1: [.45 - .1 * b, -.42, -.8], d2: [.75 + .25 * a, .12, -.55] }, fejP: .22, seb: 8, sebh: 8, nedves: 1 };
  if (o.int) { P.kJ = { d1: [.25, 1, .5], d2: [.1, 1, .25 + i * .5] }; P.fejP = .35; } if (o.int === 2) P.kB = { d1: [.25, 1, -.5], d2: [.1, 1, -.25 - i * .5] }; if (o.nez) P.nez = o.nez; return P;
}
/* kötélen függő ember: lazán lógó láb, kéz a hevedernél */
function fugges(yaw, hint, o = {}) { return { h: o.h || [0, -.95, 0], yaw, dol: -.12 + hint, hajl: .16, lJ: { d1: [.55, -1, .14], d2: [-.18, -1, .06], p: [1, .2, .1] }, lB: { d1: [.32, -1, -.12], d2: [-.30, -1, -.05], p: [1, .2, -.1] }, kJ: { c: [.16, -.02, .09], p: [-.2, -.7, .8] }, kB: { c: [.18, -.14, -.07], p: [-.2, -.7, -.8] }, fejP: -.25, seb: 7, sebh: 30, ...o }; }
/* ---- szóbuborék: a beszélő fölött, mindig olvasható méretben ---- */
const VS_BUB = GL_FEJ + `layout(location=0) in vec2 s; uniform vec4 uP; out vec2 u; void main() { u = s; gl_Position = vec4(mix(uP.xy, uP.zw, s), 0., 1.); }`, FS_BUB = GL_FEJ + `in vec2 u; uniform sampler2D uKep; uniform float uA; out vec4 o; void main() { o = texture(uKep, u) * uA; }`;
Verseny.prototype.buborek = function (sorok, x, y, z, a, o = {}) {   /* x, y, z: a beszélő szája; a: láthatóság 0..1 */
  if (a <= .01) return; const mo = this.mo; if (!mo.P.bub) mo.prog("bub", VS_BUB, FS_BUB); const T = this.bubk || (this.bubk = {}), k = sorok.join("|") + mo.h; let b = T[k]; const m = Math.max(10.5, Math.min(13.5, mo.h * .1)) * (mo.h < 70 ? .92 : 1);
  if (!b) { const n = 4, c = document.createElement("canvas"), g = c.getContext("2d"), f = `800 ${m * n}px Manrope, "Segoe UI", Arial, sans-serif`; g.font = f; const w = Math.max(...sorok.map((s) => g.measureText(s).width)) / n + m * 1.5, h = sorok.length * m * 1.22 + m * .85, ny = m * .62; c.width = Math.ceil((w + 4) * n); c.height = Math.ceil((h + ny + 4) * n); g.scale(n, n); g.translate(2, 2); g.beginPath(); g.roundRect(0, 0, w, h, m * .7); g.moveTo(w * .5 - m * .45, h - .5); g.lineTo(w * .5, h + ny); g.lineTo(w * .5 + m * .45, h - .5); g.closePath(); g.fillStyle = "rgba(255,255,255,.97)"; g.fill(); g.scale(1 / n, 1 / n); g.font = f; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = o.szin || "#0d2947"; sorok.forEach((s, i) => g.fillText(s, w * n / 2, (m * .5 + m * 1.22 * (i + .5)) * n)); b = T[k] = { t: mo.kepbol(c), w: w + 4, h: h + ny + 4 }; }
  mo.bubok = mo.bubok || []; mo.bubok.push([b, x, y, z, a]);
};
Motor.prototype._bub = function () { const B = this.bubok; if (!B || !B.length) return; const gl = this.gl, P = this.P.bub; gl.useProgram(P.p); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(P.u.uKep, 0); gl.bindVertexArray(this.negyzet.v); for (const [b, x, y, z, a] of B) { const [px, py] = this.yKep(x, y, z), q = .85 + .15 * a, w = b.w * q, h = b.h * q, x0 = clamp(px - w / 2, 3, this.w - w - 3), y0 = Math.max(1, Math.min(py + 3, this.h - h - 1)); gl.bindTexture(gl.TEXTURE_2D, b.t); gl.uniform4f(P.u.uP, x0 / this.w * 2 - 1, y0 / this.h * 2 - 1, (x0 + w) / this.w * 2 - 1, (y0 + h) / this.h * 2 - 1); gl.uniform1f(P.u.uA, a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); };
/* ================= MENTÉS: az 5. képsor szerint – vízbe esés, helikopter, csörlőzés, integetés az ajtóból ================= */
const MENTO = { polo: "#dd3f1c", ujj: 2, nadrag: "#dd3f1c", hosszu: true, cipo: "#15181c", sisak: "#f2d21e", plexi: "#0f1820", heveder: "#23272d", kesztyu: "#1b1e22", nagy: 1.12 };
class Mentes extends Jelenet {
  constructor(V) {
    super(V); const f = V.fel * .55, b = V.hajok.filter((h) => !h.zephyr && !h.kulso && h.fazis === "fel" && !h.man && h.x > -f && h.x < f * .8 && h.tag.length > 3 && Math.sin(h.th) > .4 && h.z > 2.8 && V.hely(h, 26, 8)).sort((p, q) => Math.abs(p.x) - Math.abs(q.x))[0]; if (!b) { this.nemjo = true; return; }
    this.b = b; this.p = b.tag[b.tag.length - 1]; this.ruha = { ...this.p.ruha }; this.heli = null; this.ho = 0; this.sw = 0; this.swv = 0;
    this.p.menj([[-1.4, b.oldal() * (FED.b(-1.4) - .2)], [-1.9, b.oldal() * .75], [-4.45, b.oldal() * .25]], 1.7, .25, null); b.kulsoPoz = (p, i, dt) => this.hajon(p, dt);
  }
  hajon(p, dt) { if (p !== this.p) return null; void dt; if (p.ut) return jaras(p.ut, p.s, (x, z) => FED.talaj(x, z), { guggol: p.g }); if (this.sz === 0) this.leesik(); return true; }
  leesik() { const b = this.b, w = M4.pont(b.M, [-4.55, 1.9, b.oldal() * .25]); this.X = [w[0], w[1], w[2]]; const c = Math.cos(b.th), s = Math.sin(b.th); this.vx = c * (b.v - 2.6); this.vz = -s * (b.v - 2.6) + .5; this.vy = 2.4; this.p.nincs = true; this.yaw = b.th; this.kov(1); }
  megszakit() { if (this.p) this.p.nincs = false; if (this.b) this.b.kulsoPoz = null; this.vege(); }
  helikopter(dt) {
    const V = this.V, h = this.heli, t = V.t; if (!h) return; const cel = h.el ? V.fel + 40 : this.X[0] + .1 * h.s, d = cel - h.x; let vk = h.el ? 15 : Math.sign(d) * Math.min(14, Math.sqrt(2 * 2.6 * Math.abs(d))); const a = clamp((vk - h.v) * 1.6, -4.2, h.el ? 3.4 : 5); h.v += a * dt; h.x += h.v * dt; const yk = h.el ? 9.4 + Math.min(4, this.k * .35) : Math.abs(d) > 25 ? 10 : lerp(8.0, 10, clamp((Math.abs(d) - 2) / 23)); h.y = kozelit(h.y, yk, .8, dt) + Math.sin(t * 1.3) * .006; h.z = kozelit(h.z, h.el ? 1 : this.X[2] - 1.38 * h.s, .7, dt); h.dol = kozelit(h.dol, clamp(-a * .055, -.24, .22), 2.2, dt); h.old = Math.sin(t * .9) * .025; h.ford = kozelit(h.ford, h.el ? -.06 : -.16, .8, dt);
    h.M = M4.lanc(M4.tol(h.x, h.y, h.z), M4.fy(h.ford), M4.fz(h.dol), M4.fx(h.old), M4.nagy(h.s)); V.mo.test(V.M.heli, h.M, {}); h.f += dt * 19; V.mo.korong(M4.lanc(h.M, M4.tol(-.1, 3.47, 0)), 5.15, 4, h.f, .95, [.09, .10, .11], [.42, .38, .16]); V.mo.korong(M4.lanc(h.M, M4.tol(-7.42, 3.42, .22), M4.fx(Math.PI / 2)), .82, 3, h.f * 1.7, .9);
    /* villogók, fényszóró */
    if (t % 1.1 < .09) { const p = M4.pont(h.M, [-.9, 3.05, 0]); V.hab.feny(p[0], p[1], p[2], 1.1, [1, .35, .2], .9); } if ((t + .5) % 1.1 < .09) { const p = M4.pont(h.M, [-7.5, 3.8, 0]); V.hab.feny(p[0], p[1], p[2], .9, [1, .35, .2], .9); } { const p = M4.pont(h.M, [3.0, .74, .25]); V.hab.feny(p[0], p[1], p[2], .62, [1, .95, .8], .75); }
    /* a rotor szele: szétfutó permet és habkarikák a vízen */
    const ero = sima(16, 7, h.y) * (Math.abs(d) < 30 || h.el ? 1 : .6); if (ero > .05 && V.R() < ero * dt * 60) for (let i = 0; i < 2; i++) { const q = V.R() * TAU, r = 2.6 + V.R() * 2.4, c = Math.cos(q), s = Math.sin(q); V.hab.be({ x: h.x + c * r, y: .08, z: h.z + 1.3 + s * r * 1.4, vx: c * (3.8 + V.R() * 2.6) + h.v * .3, vy: .35 + V.R() * .6, vz: s * 4.4, m: .13 + V.R() * .13, no: .42, e: .7 + V.R() * .5, sz: [.9, .95, 1], a: .34 * ero, f: 1, g: 1.6, le: 1.1, sg: (V.R() - .5) * .3, ny: 2.6 }); } if (ero > .3 && V.R() < dt * 5) V.hab.be({ x: h.x, y: .02, z: h.z + 1.4, vx: 0, vy: 0, vz: 0, m: 2.2, no: 5.5, e: 1.1, sz: [.8, .9, 1], a: .28 * ero, f: 6, g: 0, la: 1, sg: V.R() * 6 });
  }
  /* a csörlő kötelén függő hely; lengés */
  kotel(dt) { const h = this.heli, c = M4.pont(h.M, V_CSORLO); this.swv += (-(this.sw) * 9.8 / Math.max(2, this.ho) - this.swv * .5 - (h.v - (this.hve || 0)) / Math.max(dt, .01) * .02) * dt; this.hve = h.v; this.sw += this.swv * dt; const p = [c[0] + Math.sin(this.sw) * this.ho, c[1] - Math.cos(this.sw) * this.ho, c[2]]; this.V.mo.vonal([c, p], [.88, .9, .93], .95); return p; }
  lep(dt) {
    const V = this.V, t = V.t, E = V.E, b = this.b; if (this.sz === 0) { this.x = b.x; this.z = b.z; if (this.k > 9) this.megszakit(); return; } this.x = this.X[0]; this.z = this.X[2]; const X = this.X; if (this.sz < 9) V.veszelyek.push({ x: X[0], z: X[2], r: 6, csakhatra: X[2] > 2 }); const vizes = this.szer("v" + this.p.i + b.o.szam, { ...this.ruha, melleny: null, felfujt: "#d8262c", nedves: 1 }), szaraz = this.szer("s" + this.p.i + b.o.szam, this.ruha), hely = (x, y, z) => M4.tol(x, y, z);
    if (this.sz >= 2 && !this.heli && this.sz < 8 && t - this.t0 > 2.2) this.heli = { x: -V.fel - 14, y: 12, z: X[2] - 1.6, v: 13, dol: 0, old: 0, ford: -.1, f: 0, s: 1.1 }; if (this.heli) this.helikopter(dt); const H = this.heli;
    if (this.sz === 1) {   /* esés hanyatt, kapálózva */
      this.vy -= 9.4 * dt; X[0] += this.vx * dt; X[1] += this.vy * dt; X[2] += this.vz * dt; const q = clamp(this.k / .95), a = Math.sin(this.k * 13); E.ad(szaraz, hely(X[0], X[1], X[2]), { h: [0, 0, 0], yaw: this.yaw, dol: -q * 1.5, hajl: .25 - q * .1, kJ: { d1: [.2 + a * .3, .9, .7], d2: [.4, 1, .1] }, kB: { d1: [.4 - a * .3, .5, -1], d2: [.6, .5, -.4] }, lJ: { d1: [.9 + a * .2, -.7, .25], d2: [.3, -1, .1] }, lB: { d1: [.5 - a * .3, -1, -.25], d2: [-.2, -1, -.1] }, fejP: .4, seb: 14, sebh: 60 }, this.em("v"), dt);
      if (X[1] < -.05) { V.hab.csobban(X[0], X[2], 1.25, { vx: this.vx }); this.kov(2); this.t0 = t; X[1] = 0; this.merul = 1.1; b.kulsoPoz = null; }
    } else if (this.sz === 2) {   /* felbukkan, a mellény felfúvódott, integet */
      this.merul = kozelit(this.merul, 0, 2.4, dt); X[0] -= dt * .12; X[2] = kozelit(X[2], Math.max(X[2], 6.4), .2, dt); const n = H ? [H.x - X[0], H.y + 1, H.z - X[2]] : [this.b.x - X[0], 2, this.b.z - X[2]]; E.ad(vizes, hely(X[0], Math.sin(t * 1.5) * .05 - this.merul, X[2]), vizben(t, 1, H ? Math.PI * .75 : 0, { int: this.k > 1 ? 1 : 0, nez: n }), this.em("v"), dt); if (V.R() < dt * 3.2) V.hab.folt(X[0] + (V.R() - .5) * 1.4, X[2] + V.R() * .6, .22, .4, .9, .5);
      if (H && Math.abs(H.x - X[0]) < 1.2 && Math.abs(H.v) < .7 && this.k > 3) this.kov(3);
    }
    if (H) {   /* a gép személyzete: a csörlőkezelő az ajtóban térdel; vízimentő */
      const kez = this.sz >= 3 && this.sz <= 6; if (this.sz < 7) this.ember("kezelo", MENTO, H.M, { h: [.05, 1.42, .42], yaw: -Math.PI / 2, dol: kez ? .42 : .15, hajl: kez ? .5 : .2, lJ: { c: [-.12, 1.07, .52], p: [0, -.2, 1] }, lB: { c: [.32, 1.07, .52], p: [0, -.2, 1] }, kJ: { c: kez ? [-.12, 1.72 + Math.sin(t * 5) * .03, 1.05] : [-.35, 1.6, .9] }, kB: { c: kez ? [.38, 1.35, .95] : [.4, 1.5, .9] }, nez: kez ? [-.1, -4, 1.6] : [9, 1, 3], seb: 7 }, dt); else this.ember("kezelo", MENTO, H.M, { h: [-.62, 1.40, .10], yaw: -1.2, dol: .1, hajl: .2, lJ: { c: [-.5, 1.07, .3], p: [0, 1, 1] }, lB: { c: [-.8, 1.07, .3], p: [0, 1, 1] }, kJ: { c: [-.6, 1.6, .5] }, kB: { c: [-.2, 1.55, .42] }, nez: [0, 0, 9], seb: 7 }, dt);
      if (this.sz === 2) this.ember("mento", MENTO, H.M, { h: [-.55, 1.12, .78], yaw: -Math.PI / 2, dol: -.05, hajl: .2, lJ: { c: [-.68, .42, 1.25], p: [0, .6, 1], log: true }, lB: { c: [-.40, .42, 1.25], p: [0, .6, 1], log: true }, kJ: { c: [-.8, 1.5, 1.0] }, kB: { c: [-.3, 1.5, 1.02] }, nez: [2, -5, 4], seb: 7 }, dt);
    }
    if (this.sz >= 3 && this.sz <= 6) {
      const vk = H.M && M4.pont(H.M, V_CSORLO)[1], also = vk - .16; if (this.sz === 3) { this.ho = kozelitLin(Math.max(this.ho, .9), also, dt * (this.k < 1.2 ? .8 : 2.1)); if (this.ho >= also - .02) { this.kov(4); V.hab.csobban(X[0] - .5, X[2], .5, { n: 18 }); } } else if (this.sz === 4) this.ho = also; else if (this.sz === 5) { this.ho = kozelitLin(this.ho, 1.02, dt * (this.k < 1 ? .9 : 1.75)); if (this.ho <= 1.03) this.kov(6); } else this.ho = 1.02;
      const p = this.kotel(dt), f = this.sw * .8, M = hely(p[0], p[1], p[2]); V.mo.vonal([p, [p[0] - .16, p[1] - .42, p[2] + .02]], [.95, .82, .1], 1); V.mo.vonal([p, [p[0] + .16, p[1] - .42, p[2] + .02]], [.95, .82, .1], 1);
      const egyutt = this.sz >= 5, be = this.sz === 6 ? sima(0, 1.6, this.k) : 0; const D = [H.x, 0, H.z]; void D; const Mb = be > 0 ? M4.tol(p[0], p[1] + be * .15, p[2] - be * 1.05) : M;
      const kapcs = this.sz === 4, q = kapcs ? sima(0, 1.1, this.k) : 1; this.ember("mento", MENTO, kapcs ? hely(p[0], p[1], p[2]) : Mb, kapcs ? { ...vizben(t, 3, 0, {}), h: [-.42, -.60 + Math.sin(t * 2.1) * .05, .05], yaw: .1, kJ: this.k > 1.6 ? { d1: [.25, .85, .75], d2: [.05, 1, .12] } : { c: [.15, -.25, .15] }, kB: { c: [.28, -.38, -.05] }, nez: this.k > 1.6 ? [0, 9, 1] : [2, -.4, 0], nedves: 1, seb: 7 } : fugges(-.35, f, egyutt ? { h: [-.26, -.98, -.02], yaw: -.25, kJ: { c: [.36, -.28, .26], p: [0, -1, .6] }, kB: { c: [.34, -.42, -.24], p: [0, -1, -.6] }, nez: [3, .2, 1], nedves: 1 } : { nez: [2, -6, 2] }), dt);
      if (this.sz === 3) { E.ad(vizes, hely(X[0] = kozelit(X[0], X[0], 1, dt), Math.sin(t * 1.5) * .05, X[2]), vizben(t, 1, Math.PI * .8, { int: 0, nez: [0, 6, -.5] }), this.em("v"), dt); }
      else { const vx = kapcs ? lerp(X[0], p[0] + .34, q) : p[0], vz = kapcs ? lerp(X[2], p[2] + .1, q) : p[2]; if (kapcs) { X[0] = lerp(X[0], p[0] + .34, q * .08); X[2] = lerp(X[2], p[2] + .1, q * .08); E.ad(vizes, hely(vx, Math.sin(t * 1.5) * .04, vz), vizben(t, 1, Math.PI * .95, { nez: [-1, 1, 0] }), this.em("v"), dt); if (this.k > 3.1) this.kov(5); }
        else E.ad(vizes, Mb, fugges(Math.PI - .5, -f, { h: [.24, -1.0, .1], kJ: { c: [-.12, -.36, .24], p: [0, -1, .8] }, kB: { c: [-.10, -.44, -.12], p: [0, -1, -.8] }, lJ: { d1: [.75, -1, .16], d2: [-.35, -1, .08], p: [1, .3, .1] }, nez: [-2, 2.5, .8], nedves: 1 }), this.em("v"), dt); }
      if (this.sz >= 5 && this.k < 9 && V.R() < dt * lerp(75, 16, clamp((this.sz === 5 ? this.k : 5) / 4))) for (let i = 0; i < 2; i++) V.hab.be({ x: p[0] + (V.R() - .5) * .7, y: p[1] - 1.1 - V.R() * .8, z: p[2] + (V.R() - .5) * .4, vx: H.v * .4, vy: -.4, vz: 0, m: .035 + V.R() * .035, e: 1.4, sz: [.9, .96, 1], a: .85, f: 0, le: .15 }); if (this.sz === 5 && this.k < .7 && V.R() < dt * 6) V.hab.csobban(p[0], p[2], .32, { n: 9 }); if (this.sz >= 5 && p[1] > 2.2 && V.R() < dt * 9) V.hab.folt(p[0], p[2], .18, .5, .8, .5);
      if (this.sz === 6 && this.k > 1.7) { this.kov(7); this._em.t = {}; }
    }
    if (this.sz >= 7) {   /* takaróban ül az ajtóban és integet, a gép elrepül */
      const i = Math.sin(t * 7), int = this.k > 1.1; this.ember("tak" + b.o.szam + this.p.i, { ...this.ruha, polo: "#9aa0a6", ujj: 2, nadrag: "#8b9096", hosszu: true, melleny: "#a7adb3" }, H.M, { h: [-.12, 1.13, .70], yaw: -1.25, dol: -.06, hajl: .16, lJ: { c: [-.18, .55, 1.28], p: [.1, .6, 1], log: true }, lB: { c: [.12, .55, 1.26], p: [.1, .6, 1], log: true }, kJ: { c: [-.25, 1.4, 1.02] }, kB: int ? { d1: [.35, .75, -.75], d2: [.1, 1, -.1 - i * .45] } : { c: [.1, 1.4, 1.02] }, nez: [2, -2, 12], seb: 7 }, dt);
      if (this.sz === 7 && this.k > 1.3) { H.el = true; this.kov(8); } if (this.sz === 8 && H.x > V.fel + 14) { const p = this.p, u = V.t; this.b.vissza = u + 25; p.varvissza = true; const vis = () => { p.nincs = false; p.em = {}; p.varvissza = false; }; V.kesobb(25, () => vis()); this.vege(); }
    }
  }
}
const V_CSORLO = [-.1, 2.36, 1.38];
JEL.mentes = { suly: 1.7, kozel: 0.8, cim: "Mentés helikopterrel", oszt: Mentes, nagy: true, tilos: ["szorny", "vihar"] };
Verseny.prototype.kesobb = function (mp, f) { (this.halasztott || (this.halasztott = [])).push([this.t + mp, f]); };
{ const r = Verseny.prototype.szervez; Verseny.prototype.szervez = function (dt) { const H = this.halasztott; if (H) for (let i = H.length - 1; i >= 0; i--) if (this.t >= H[i][0]) { H[i][1](); H.splice(i, 1); } r.call(this, dt); }; }
/* ================= AZ ÓRIÁSPOLIP: a 6. képsor szerint – előbukkan, körbefonja, és Balázs döntése szerint elviszi a hajót ================= */
class Csap {   /* egy csáp: 14 gerincpont; szabad alak: ívesen felágaskodó, kunkorodó; fogó alak: kívülről megadott görbe */
  constructor(o) { Object.assign(this, { x: 0, z: 0, L: 8, r: .62, az: 0, fel: 0, kun: 2.6, dol: 0, ph: 0 }, o); this.G = new Float32Array(56); this.N = new Float32Array(56); this.fk = 0; }
  szamol(t) {
    const G = this.G, N = this.N, n = 13, L = this.L, l = L / n, ca = Math.cos(this.az), sa = -Math.sin(this.az), m = -L * .98 * (1 - this.fel) - .5; let x = this.x, y = m, z = this.z, f = Math.PI / 2 + this.dol; const F = this.fk > 0 && this.fogo ? this.fogo : null;
    for (let i = 0; i <= n; i++) { const s = i / n, r = this.r * (1 - .86 * Math.pow(s, .85)) * (this.fel > .01 ? 1 : .01); let p = [x, y, z], v = [Math.sin(f) * ca, -Math.cos(f), Math.sin(f) * sa]; v = [-v[0], -v[1], -v[2]]; if (F) { const q = F(s, t), k = sima(0, 1, clamp(this.fk * 1.6 - (1 - s) * .6)); p = kever(p, q.p, k); v = kever(v, q.n, k); } G[i * 4] = p[0]; G[i * 4 + 1] = p[1]; G[i * 4 + 2] = p[2]; G[i * 4 + 3] = r; N[i * 4] = v[0]; N[i * 4 + 1] = v[1]; N[i * 4 + 2] = v[2];
      const h = this.kun * (.06 + .30 * s + 1.2 * s * s * s + 4.6 * Math.pow(s, 7)) / 1.35 * (.88 + .12 * Math.sin(t * .8 + this.ph)) + .32 * Math.sin(t * 1.35 + this.ph - s * 4.2) * (.25 + s) * 1.1; f -= h / n * 1.0; x += Math.cos(f) * ca * l; z += Math.cos(f) * sa * l; y += Math.sin(f) * l; }
  }
}
class Szorny extends Jelenet {
  constructor(V) {
    super(V); const f = V.fel * .55; const b = V.hajok.filter((h) => !h.zephyr && !h.kulso && h.fazis === "fel" && !h.man && h.x > -f && h.x < f * .75 && Math.sin(h.th) > 0 && h.z < 6.5 && V.hely(h, 32, 22)).sort((p, q) => Math.abs(p.x + 5) - Math.abs(q.x + 5))[0]; if (!b) { this.nemjo = true; return; } this.b = b; const gl = V.mo.gl; if (!V.mo.P.polip) { V.mo.prog("polip", VS_POLIP, FS_POLIP); V.mo.prog("polipM", VS_POLIP.replace("#ifdef MELYSEG", "#if 1"), FS_MELY); } void gl;
    this.fejy = -5.2; this.hej = 0; this.cs = [new Csap({ dx: -8.6, dz: 1.6, L: 9, r: .66, az: .15, ph: 0, kun: 2.9 }), new Csap({ dx: 6.6, dz: -.6, L: 7.4, r: .52, az: 2.9, ph: 1.3, kun: 2.8 }), new Csap({ dx: -6.6, dz: 3.8, L: 11, r: .80, az: .35, ph: 2.1, kun: 2.5 }), new Csap({ dx: -3.4, dz: -4.4, L: 12, r: .74, az: 1.1, ph: 3.4, kun: 2.7 }), new Csap({ dx: 8.2, dz: -3.4, L: 10, r: .62, az: 3.6, ph: 4.4, kun: 2.7 })]; this.R = new Float32Array(160); for (let i = 0; i < 10; i++) this.R.set(M4.egy(), i * 16); this.sx = b.x + 14; this.z0 = b.z; this.mz = b.z - 2.5; V.mo.polip = this; this.tilt = 0;
  }
  megszakit() { const b = this.b; b.kulso = null; b.kulsoPoz = null; b.bajos = 0; b.sull = 0; b.dolRa = b.bolRa = 0; b.nincshab = false; this.vege(); }
  vege() { if (this.V.mo.polip === this) this.V.mo.polip = null; super.vege(); }
  hajoall(b, dt) { b.v = kozelit(b.v, this.sz >= 4 ? 0 : 1.3, this.sz >= 4 ? 1.4 : .5, dt); b.x += Math.cos(b.th) * b.v * dt; b.th = kozelit(b.th, .42, .5, dt); b.w = 0; b.vzk = 0; b.spiFel = false; b.fockFel = true; }
  legeny(p, i, dt) {   /* mutogatnak, kapaszkodnak, egyikük vödörrel önt */
    const V = this.V, t = V.t; if (this.sz < 1) return null; void dt; const fx = [-3.9, -.4, -1.7, -2.4, -3.0][i], q = 1; if (i === 0) return kormanyos(1, Math.sin(t * 3) * .4, -this.b.heel, t, 1.4, [-9, 3, 3]);
    if (this.sz === 5 && i === 3 && this.k > .3) { const k = (this.k - .3) % 2.6, lend = sima(.5, .85, k) * (1 - sima(1.4, 2.0, k)), P = allas(-3.35, .46, .35, Math.PI - .35, { hajl: .35 - lend * .5, m: .86, sz: .24, seb: 13, csav: -.5 + lend * 1.1, kJ: { c: [-3.75 - lend * .45, lerp(1.0, 1.95, lend), .55 - lend * .2] }, kB: { c: [-3.7 - lend * .5, lerp(.95, 1.85, lend), .15 - lend * .1] }, nez: [-9, 4, 2] }); this.vodor = [k, lend]; return P; }
    const a = Math.sin(t * 6 + i * 2); if (i === 1) return allas(fx, FED.f(fx, 1.05), .95 * q, Math.PI + .3, { m: .74, dol: .1, hajl: .3, sz: .24, kJ: { d1: [1, .25 + a * .1, .3], d2: [1, .35, 0] }, kB: { c: [fx - .1, FED.yd(fx) + .62, 1.5] }, nez: [-9, 3.5, 2], seb: 8 });
    return allas(fx, i === 4 ? .46 : .74, (i % 2 ? .55 : .75) * q, Math.PI + .2 * (i - 2), { m: .64 + .05 * a, dol: .25, hajl: .4, sz: .25, kJ: this.sz >= 4 && i === 2 ? { d1: [.3, 1, .4], d2: [.1, 1, a * .4] } : { c: [fx + .3, 1.25, .95] }, kB: this.sz >= 4 && i === 2 ? { d1: [.3, 1, -.4], d2: [.1, 1, -a * .4] } : { c: [fx + .25, 1.3, .3] }, nez: [-9, 3.5, 1.5], seb: 9 });
  }
  lep(dt) {
    const V = this.V, t = V.t, b = this.b, H = V.hab, c = this.cs; this.x = this.sx - 3; this.z = b.z; V.veszelyek.push({ x: this.sx, z: b.z + 1, r: 9, all: true });
    if (this.sz === 0) {   /* árnyék és buborékok a hajó előtt */
      const e = sima(0, 2.5, this.k); for (let i = 0; i < 3; i++) if (V.R() < dt * 14 * e) { const x = this.sx + (V.R() - .6) * 12, z = b.z + (V.R() - .5) * 5; H.folt(x, z, .12 + V.R() * .2, .5, .9, .8); if (V.R() < .4) H.be({ x, y: .03, z, vx: 0, vy: .5 + V.R() * .7, vz: 0, m: .06 + V.R() * .08, e: .5, sz: [.85, .95, 1], a: .7, f: 0, g: 2 }); } H.arnyek(this.sx - 2, b.z - 1.5, 7.5, .62 * e, 1.25); if (b.x > this.sx - 1.2 || this.k > 7) { this.sx = b.x + .3; b.kulso = (q, d) => this.hajoall(q, d); b.kulsoPoz = (p, i, d) => this.legeny(p, i, d); this.kov(1); } }
    if (this.sz >= 1) { this.sx = b.x; const S = (i, cel, seb) => { c[i].fel = kozelit(c[i].fel, cel, seb, dt); }; const el = [0, 0, 0, 0, 0]; if (this.sz >= 1 && this.sz < 7) { el[0] = this.sz === 1 ? .48 : .62; el[1] = this.sz === 1 ? .42 : .55; } if (this.sz >= 3 && this.sz < 7) { el[2] = .86; el[3] = .95; el[4] = .8; } if (this.sz >= 7) { el[0] = this.k < 3.6 ? .42 : 0; }
      if (this.sz >= 2) c[0].dx = kozelit(c[0].dx, -13.4, 1.1, dt); c.forEach((q, i) => { const e0 = q.fel; S(i, el[i], el[i] > q.fel ? 1.3 : 1.0); q.x = kozelit(q.x || b.x + q.dx, (this.hx == null ? b.x : this.hx) + q.dx, 3, dt); q.z = b.z + q.dz; if (e0 < .06 && q.fel >= .06 && !q.cs) { q.cs = 1; H.csobban(q.x, q.z, .9); } if (q.fel > .1 && V.R() < dt * 5) H.folt(q.x + (V.R() - .5) * 1.6, q.z + (V.R() - .2) * 1.2, .35, .5, 1.1, .8); if (q.fel > .3 && V.R() < dt * 7) { const k = 4 + Math.floor(V.R() * 7); H.be({ x: q.G[k * 4], y: q.G[k * 4 + 1] - .4, z: q.G[k * 4 + 2], vx: 0, vy: 0, vz: 0, m: .05 + V.R() * .05, e: 1.2, sz: [.9, .96, 1], a: .8, f: 0 }); } }); }
    /* fej */
    const fcel = this.sz >= 2 && this.sz < 6 ? -.15 : this.sz === 6 ? -.9 : -5.6; this.fejy = kozelit(this.fejy, fcel, this.sz === 2 ? 1.1 : .8, dt); if (this.sz === 2 && this.k < .1) this._f = 0; if (this.fejy > -3.6 && !this.fcs) { this.fcs = 1; H.csobban(b.x - 8.4, b.z - 1.5, 2.2, { n: 60, m: 1.6 }); } const fx = (this.hx == null ? b.x : this.hx) - 8.8, fz = this.z0 != null ? b.z - 2.2 : 0;
    if (this.fejy > -5.2) { const pis = this.sz === 5 && this.vodor && this.vodor[0] > .75 && this.vodor[0] < 1.9 ? 1 : (t % 4.2 < .22 ? 1 : 0), dh = this.sz >= 6 ? .25 : 0; this.hej = kozelit(this.hej, Math.max(pis, dh), 13, dt); const K = V.M.polipfej, ro = (n, i, q) => { const e = K.r[n].f, u = K.p["hejt" + n.slice(3)], a = lerp(-.55, 1.25, q); this.R.set(M4.lanc(M4.tol(...e), M4.tengely(u[0], u[1], u[2], a), M4.tol(-e[0], -e[1], -e[2])), i * 16); }; ro("hejJ", K.r.hejJ.i, this.hej); ro("hejB", K.r.hejB.i, this.sz === 7 ? this.hej : Math.max(this.hej * .9, 0)); this.MF = M4.lanc(M4.tol(fx, this.fejy + Math.sin(t * .9) * .12, fz), M4.fy(-.98 + Math.sin(t * .5) * .10), M4.fz(Math.sin(t * .7) * .03 - .05), M4.nagy(1.02)); if (V.R() < dt * 16) { const a = V.R() * TAU; H.folt(fx + Math.cos(a) * 2.9, fz + Math.sin(a) * 2.7, .4, .5, 1.2, .8); } if (this.sz <= 3 && V.R() < dt * 26) { const a = V.R() * 3.14; H.be({ x: fx + Math.cos(a) * 2.4, y: this.fejy + 1.2 + V.R() * 2, z: fz + Math.sin(a) * 2.4, vx: Math.cos(a) * .6, vy: 0, vz: .5, m: .05 + V.R() * .07, e: 1, sz: [.9, .96, 1], a: .8, f: 0 }); } } else this.MF = null;
    /* ölelés: az egyik csáp a test körül, a másik az árbocon */
    const fog = this.sz >= 4 && this.sz < 7; c[2].fk = kozelitLin(c[2].fk, fog ? 1 : 0, dt / 2.2); c[3].fk = kozelitLin(c[3].fk, fog ? 1 : 0, dt / 2.4); if (!c[2].fogo) { const P = (x, y, z) => M4.pont(b.M, [x, y, z]), I = (x, y, z) => M4.irany(b.M, [x, y, z]);
      c[2].fogo = (s) => { const u = s * 1.08; if (u < .16) { const k = u / .16; return { p: kever([c[2].x, -1.5, c[2].z], P(-5.6, .15, 1.9), k), n: I(.3, .2, -1) }; } const v = (u - .16) / .92, a = -2.55 + v * 4.5, x = -Math.cos(a + .1) * -5.7 * (v < .5 ? 1 : 1), q = Math.sin(v * Math.PI); void q; const X = lerp(-5.6, 5.4, sima(0, .82, v)), Z = v < .82 ? 1.95 + .35 * Math.sin(v * 3.8) : lerp(2.0, -1.4, sima(.82, 1, v)); void x; return { p: P(X, .45 + .42 * Math.sin(v * 5.2 + t * .7) + v * .55, Z), n: I(0, .55, v > .86 ? .2 : 1) }; };
      c[3].fogo = (s) => { const u = clamp((s - .12) / .88), a = 2.4 + u * 9.2, r = lerp(1.15, .30, u) + .22, y = lerp(.9, 8.6, Math.pow(u, .85)); if (s < .12) return { p: kever([c[3].x, -1.5, c[3].z], P(1.05 + Math.cos(2.4) * 1.4, .9, -Math.abs(Math.sin(2.4)) * 1.4 - 1.2), s / .12), n: I(0, 0, 1) }; return { p: P(1.05 + Math.cos(a) * r, y, Math.sin(a) * r - (1 - sima(0, .15, u)) * 1.2), n: I(-Math.cos(a), 0, -Math.sin(a)) }; }; }
    if (this.sz >= 4) { const er = this.sz === 4 ? sima(.6, 2.6, this.k) : 1; b.bajos = kozelit(b.bajos || 0, 1, 2, dt); b.dolRa = -er * (.20 + .05 * Math.sin(t * 2.3)); b.bolRa = er * (.10 + .035 * Math.sin(t * 1.9 + 1)); }
    if (this.sz === 1 && this.k > 2.4) this.kov(2); else if (this.sz === 2 && this.k > 3.0) this.kov(3); else if (this.sz === 3 && this.k > 2.8) this.kov(4); else if (this.sz === 4 && this.k > 3.4) this.kov(5); else if (this.sz === 5 && this.k > 5.6) { this.vodor = null; this.kov(6); this.lehuzas && this.lehuzas(); }
    /* a vödör vize a szemébe */
    if (this.sz === 5 && this.vodor && b.tag[3]) { const [k, l] = this.vodor, M = b.M, vh = [lerp(-3.72, -4.15, l), lerp(.86, 1.86, l), .35]; V.mo.test(V.M.vodor, M4.lanc(M, M4.tol(...vh), M4.fz(lerp(.1, 1.75, l))), {}); if (k > .62 && k < 1.05) for (let i = 0; i < 3; i++) { const p = M4.pont(M, [vh[0] - .25, vh[1] + .1, vh[2]]); H.be({ x: p[0], y: p[1], z: p[2], vx: -5.2 - V.R() * 1.8, vy: 2.6 + V.R() * 1.4, vz: -.5 + V.R() * .8, m: .06 + V.R() * .08, e: .8, sz: [.88, .96, 1], a: .9, f: 0, le: .1 }); } if (k > 1.15 && k < 1.4 && this.MF) { const p = M4.pont(this.MF, [2.4, 1.2, 1.4]); for (let i = 0; i < 2; i++) H.be({ x: p[0], y: p[1], z: p[2], vx: 1.5 * V.R(), vy: 1 + V.R() * 2, vz: 1.5 * V.R(), m: .05 + V.R() * .06, e: .6, sz: [.9, .97, 1], a: .85, f: 0 }); } }
    if (this.sz >= 6) this.elviszi(dt);
    c.forEach((q) => q.szamol(t)); if (this.sz && this.sz < 7) H.arnyek(b.x - 2.5, b.z - 1.5, 9, .5, 1.3);
  }
  elviszi(dt) {   /* átmeneti befejezés: a víz csípi a szemét, elengedi a hajót, lemerül, a hajó felegyenesedik */
    const b = this.b, V = this.V; if (this.sz === 6 && this.k > 2.6) this.kov(7); const e = this.sz === 6 ? 1 - sima(.4, 2.6, this.k) : 0; b.bajos = Math.max(0, (b.bajos || 0) - dt * .5); b.dolRa = -e * .22 + (1 - e) * .10 * Math.sin(V.t * 2.2) * Math.exp(-(this.sz === 7 ? this.k + 2 : this.k) * .6); b.bolRa = e * .10; if (this.sz === 7 && this.k > 6.2) this.megszakit();
  }
  rajz(mo, menet) {
    const gl = mo.gl, P = menet === "arny" ? mo.P.polipM : mo.P.polip, u = P.u; gl.useProgram(P.p); if (u.uHul) { gl.uniform1i(u.uHul, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mo.tex.hul); } const F = this.V.M.polipfej, C = this.V.M.csap; if (this.MF) { gl.uniform1f(u.uCsap, 0); gl.uniformMatrix4fv(u.uM, false, this.MF); gl.uniformMatrix4fv(u.uR, false, this.R); gl.uniform3fv(u.uK, F.K); gl.uniform3fv(u.uF, F.F); gl.bindVertexArray(F.vao); gl.drawElements(gl.TRIANGLES, F.n, F.tip, 0); }
    gl.uniform1f(u.uCsap, 1); gl.uniform3fv(u.uK, C.K); gl.uniform3fv(u.uF, C.F); gl.bindVertexArray(C.vao); for (const q of this.cs) if (q.fel > .02 || q.fk > 0) { gl.uniform4fv(u.uG, q.G); gl.uniform4fv(u.uN, q.N); gl.drawElements(gl.TRIANGLES, C.n, C.tip, 0); }
  }
}
JEL.szorny = { suly: 1.1, kozel: 0.8, cim: "Óriáspolip", oszt: Szorny, nagy: true, tilos: ["mentes", "vihar"] };
/* ================= KAJAKOSOK ÉS RENDŐRSÉG: a 7. képsor szerint ================= */
/* A kétvégű evezés egy ciklusa: jobb csapás elöl be, hátul ki, közben a bal toll fent előre jön. f: fázis, ero: 0 pihen .. 1 evez, ford: kanyar (+ balra, – jobbra) */
function evezes(f, ero, ford = 0) { const s = Math.sin(f), S = Math.sign(s) * Math.pow(Math.abs(s), .55), ro = lerp(.06, .80, ero) * S, ps = .60 * Math.cos(f) * ero, C = [.40 + .03 * Math.sin(2 * f) * ero, lerp(.52, .66, ero) - .03 * Math.abs(s) * ero, -.05 * S * ero + ford * .04]; const cr = Math.cos(ro), d = [Math.sin(ps) * cr, -Math.sin(ro), Math.cos(ps) * cr]; return { C, d, ro, ps }; }
class Kajak {
  constructor(j, o) { Object.assign(this, { x: 0, z: 0, th: 0, v: 1.6, f: 0, ero: 1, w: 0, dol: 0 }, o); this.j = j; this.V = j.V; this.em = o.emb.map(() => ({})); this.ph = this.V.R() * 9; }
  lep(dt) {
    const V = this.V, t = V.t + this.ph, vh = 1 + V.viharnal(this.x) * 1.8; this.vc = kozelit(this.vc == null ? this.v : this.vc, this.v * (.88 + .24 * Math.pow(Math.sin(this.f), 2)), 2.5, dt); this.th += this.w * dt; this.x += Math.cos(this.th) * this.vc * dt; this.z -= Math.sin(this.th) * this.vc * (this.kz == null ? .45 : this.kz) * dt; this.f += dt * lerp(2.2, 4.6, this.ero) * (this.ero > .05 ? 1 : 0);
    const e0 = evezes(this.f, this.ero, this.w); this.M = M4.lanc(M4.tol(this.x, Math.sin(t * 1.9) * .03 * vh, this.z), M4.fy(this.th), M4.fx(-e0.ro * .07 + Math.sin(t * 1.3) * .025 * vh), M4.fz(Math.sin(t * 1.7) * .012 * vh)); V.mo.test(V.M[this.nev], this.M, {}); if (this.vc > .25) { V.hab.nyom(this, this.x - Math.cos(this.th) * 2.1, this.z + Math.sin(this.th) * 2.1, Math.sin(this.th), Math.cos(this.th), { w: .22, no: .16, elet: 5, ero: clamp(this.vc / 2.4) * .75 }); }
    this.emb.forEach((k, i) => {
      const ux = this.ul[i], f = this.f + i * .12, e = evezes(f, this.ero, this.w), C = [e.C[0] + ux + .02, e.C[1], e.C[2]], g = (q) => [C[0] + e.d[0] * q, C[1] + e.d[1] * q, C[2] + e.d[2] * q]; let P = { h: [ux - .06, .14, 0], dol: -.02, hajl: .16 + .05 * this.ero, csav: -e.ps * .42, oldal: e.ro * .10, lJ: { c: [ux + .82, .10, .10], p: [0, 1, .1] }, lB: { c: [ux + .82, .10, -.10], p: [0, 1, -.1] }, kJ: { c: g(.36), p: [-.3, -.7, .75] }, kB: { c: g(-.36), p: [-.3, -.7, -.75] }, nez: this.nez ? this.helyi(this.nez) : [ux + 12, .9 + .2 * Math.sin(t * .7), 0], seb: 13, sebh: 14 };
      if (this.emel) { const l = this.emel; C[1] += .55 * l; C[0] -= .05 * l; const dd = [0.25 * l, -.75 * l, Math.sqrt(Math.max(.05, 1 - .63 * l * l))], g2 = (q) => [C[0] + lerp(e.d[0], dd[0], l) * q, C[1] + lerp(e.d[1], dd[1], l) * q, C[2] + lerp(e.d[2], dd[2], l) * q]; P.kJ.c = g2(.30); P.kB.c = g2(-.30); e.d = egys([lerp(e.d[0], dd[0], l), lerp(e.d[1], dd[1], l), lerp(e.d[2], dd[2], l)]); }
      V.E.ad(k, this.M, P, this.em[i], dt); /* az evező a két kéz között */ const z = e.d, x = meroleges([1, .1, 0], z), y = kereszt(z, x); V.mo.test(V.M[this.lap[i]], M4.szor(this.M, M4.tengelyek(x, y, z, C)), {});
      if (this.ero > .3) { const s = Math.sin(f), old = s > 0 ? 1 : -1, c0 = Math.cos(f) * old; if (Math.abs(s) > .5 && V.R() < dt * 14) { const p = M4.pont(this.M, [C[0] + z[0] * .98 * old, .03, C[2] + z[2] * .98 * old]); V.hab.be({ x: p[0], y: .04, z: p[2], vx: -Math.cos(this.th) * .5 + (V.R() - .5), vy: .6 + V.R() * .7, vz: (V.R() - .5), m: .035 + V.R() * .04, e: .45, sz: [.93, .97, 1], a: .8, f: 0 }); if (V.R() < .4) V.hab.folt(p[0], p[2], .10, .35, .9, .7); } if (Math.abs(s) < .35 && V.R() < dt * 16) { const o2 = -Math.sign(Math.cos(f)) || 1, p = M4.pont(this.M, [C[0] + z[0] * 1.02 * o2, C[1] + z[1] * 1.02 * o2 - .05, C[2] + z[2] * 1.02 * o2]); V.hab.be({ x: p[0], y: p[1], z: p[2], vx: 0, vy: 0, vz: 0, m: .025 + V.R() * .02, e: .5, sz: [.93, .97, 1], a: .75, f: 0 }); } void c0; }
    });
  }
  helyi(p) { const c = Math.cos(this.th), s = Math.sin(this.th), x = p[0] - this.x, z = p[2] - this.z; return [x * c - z * s, p[1], x * s + z * c]; }
}
const KAJ = { no: { alak: "no", haj: "#8a5a30", lofarok: "#8a5a30", polo: "#dfe3e6", ujj: 2, sapka: "#f6f7f8", szemuveg: "#11151a", melleny: "#f2c11c", labnelkul: 1, nagy: 1.1 }, a: { haj: "#3a2a1e", polo: "#27406b", sapka: "#1c2c4a", melleny: "#d8262c", labnelkul: 1, nagy: 1.1 }, b: { haj: "#5a4030", polo: "#39424d", sapka: "#1c2c4a", melleny: "#d8262c", labnelkul: 1, nagy: 1.08 }, c: { haj: "#2c211a", polo: "#2b3440", szemuveg: "#11151a", melleny: "#f07c1c", szakall: "#2c211a", labnelkul: 1, nagy: 1.12 } };
const RENDOR = { haj: "#2c211a", polo: "#1a2947", nadrag: "#172238", hosszu: true, cipo: "#101316", sapka: "#14213d", szemuveg: "#0e1115", nagy: 1.12 };
class Kajakosok extends Jelenet {
  constructor(V) {
    super(V); const x0 = -V.fel - 5, S = (k) => this.szer("kaj" + k, KAJ[k]); this.K = [new Kajak(this, { nev: "kajak1", x: x0, z: 10.6, ul: [-.05], emb: [S("no")], lap: ["lapat"], v: 1.95 }), new Kajak(this, { nev: "kajak2", x: x0 - 5.6, z: 9.0, ul: [.72, -.62], emb: [S("a"), S("b")], lap: ["lapatK", "lapatK"], v: 2.05, f: 1.2 }), new Kajak(this, { nev: "kajak3", x: x0 - 3.8, z: 12.6, ul: [-.05], emb: [S("c")], lap: ["lapatK"], v: 1.9, f: 2.4 })];
    this.cel = V.v(-.30, .12) * V.fel; this.r = null; this.rem = {};
  }
  megszakit() { this.vege(); }
  hajo(dt) {   /* rendőrhajó: siklásban jön, megáll, a végén elhúz */
    const V = this.V, r = this.r, t = V.t; if (!r) return; const d = r.x - r.cel; let vk; if (r.el) vk = 9.5; else vk = Math.min(10.5, Math.sqrt(Math.max(0, 2 * 1.7 * (d - .2)))); r.v = kozelit(r.v, vk, r.el ? .55 : 4.5, dt); if (r.el) r.th = kozelit(r.th, r.elth === 0 && r.th < 1.7 ? clamp((r.z - 11.7) * .16, -.6, .4) : r.elth, .85, dt); r.x += Math.cos(r.th) * r.v * dt; r.z -= Math.sin(r.th) * r.v * (r.th > 1.2 ? .24 : .7) * dt; const si = sima(2, 7.5, r.v); r.pit = kozelit(r.pit, si * .085 - (vk < r.v - 1 ? .035 : 0), 2, dt); const vh = 1 + V.viharnal(r.x) * 1.7;
    r.M = M4.lanc(M4.tol(r.x, si * .22 + Math.sin(t * 1.6) * .045 * vh, r.z), M4.fy(r.th), M4.fz(r.pit + Math.sin(t * 2.0) * .010 * vh + si * Math.sin(t * 8.3) * .008), M4.fx(Math.sin(t * 1.25) * .022 * vh)); V.mo.test(V.M.rendor, r.M, {}); const c = Math.cos(r.th), s = Math.sin(r.th); if (r.v > .4) V.hab.nyom("rendor", r.x - c * 3.8, r.z + s * 3.8, s, c, { w: 1.0 + si * .5, no: .55, elet: 8, ero: .5 + si * .75 }); V.hab.szoknya(V.szTest, M4.szor(r.M, M4.nagy(.76, 1, .86)), clamp(.18 + r.v * .14, 0, 1.5), 0, 3, 1.1);
    if (si > .3) for (let i = 0; i < 3; i++) if (V.R() < dt * 60 * si) { const o = V.R() < .5 ? 1 : -1, u = 1.4 - V.R() * 2.6; V.hab.be({ x: r.x + c * u + s * o * 1.25, y: .25, z: r.z - s * u + c * o * 1.25, vx: c * r.v * .35 + s * o * (1.8 + V.R() * 1.6), vy: 1.4 + V.R() * 2.0, vz: -s * r.v * .35 + c * o * (1.8 + V.R() * 1.6), m: .07 + V.R() * .12, no: .25, e: .55 + V.R() * .35, sz: [.93, .97, 1], a: .75, f: V.R() < .4 ? 1 : 0, le: .7, sg: V.R() * 6 }); }
    /* kék fény: két-két villanás */ const q = (t * 1.35) % 1, be = (q < .08 || (q > .14 && q < .22)) ? 1 : (q > .5 && q < .58) || (q > .64 && q < .72) ? 2 : 0; if (be) { const p = M4.pont(r.M, [-.05, 2.5, be === 1 ? .42 : -.42]); V.hab.feny(p[0], p[1], p[2], 1.35, [.25, .5, 1], 1); V.hab.feny(p[0], p[1], p[2], .32, [.85, .93, 1], 1); }
    /* a rendőr az orrban */ const m = this.meg || 0, i = this.inti || 0, y = 1.04, w = Math.sin(t * 7); const P = allas(2.35, y, -.1, r.nezy || 0, { sz: .2, m: .9, hajl: .06 + m * .05 }); P.kB = { c: [3.0, 1.78, -.55], p: [-.4, -1, -.4] }; const cel = this.K[0]; const loc = m3.vissza([c, 0, -s, 0, 1, 0, s, 0, c], [cel.x - r.x, 0, cel.z - r.z]); P.nez = i > .5 ? [loc[0], 1, loc[2] + 4] : [loc[0], .2, loc[2]]; P.yaw = clamp(Math.atan2(-loc[2], loc[0]), -1.5, 1.5) * .75; const fw = [Math.cos(P.yaw), 0, -Math.sin(P.yaw)], jo = [Math.sin(P.yaw), 0, Math.cos(P.yaw)]; if (m > .4) P.kJ = { c: [2.35 + fw[0] * .34 + jo[0] * .06, y + 1.70, -.1 + fw[2] * .34 + jo[2] * .06], p: [jo[0], -.55, jo[2]] }; else if (i > .4) P.kJ = { d1: [.35, .8, .8], d2: [.15, 1, .1 + w * .45] }; else P.kJ = { d1: [.1, -1, .2], d2: [.35, -1, .02] }; P.seb = 8; const gy = sima(2.5, 6, r.v);   /* siklásban behajlított térddel, két kézzel a korlátot fogja */
    if (gy > .02) { const yy = lerp(.9, .60, gy); P.h[1] = y + yy + Math.sin(t * 8.3) * .012 * gy; P.hajl = lerp(P.hajl, .42, gy); P.dol = lerp(P.dol || 0, .16, gy); P.yaw *= 1 - gy; if (gy > .25) { const kz = c < 0 ? -1 : 1, fog = { c: [2.62, 1.80, .80 * kz], p: [-.4, -.7, kz] }, terd = { c: [2.72, 1.50, -.1 - .22 * kz], p: [-.2, -1, -kz] }; P.kJ = kz > 0 ? fog : terd; P.kB = kz > 0 ? terd : fog; P.nez = [20, 2.4, 0]; P.h[2] = -.1 + .12 * kz; } P.lJ.p = P.lB.p = [1, .5, 0]; }
    this.ember("rendor", RENDOR, r.M, P, dt); if (m > .4 && r.v < 7) { const h = V.E.kezhely(this.szer("rendor", RENDOR), 0); this.szaj = M4.pont(r.M, [h[0], h[1] + .25, h[2]]); V.mo.test(V.M.megafon, M4.lanc(r.M, M4.tol(h[0] + fw[0] * .06, h[1] + .16, h[2] + fw[2] * .06), M4.fy(P.yaw), M4.fz(.06)), {}); }
  }
  lep(dt) {
    const V = this.V, K = this.K, t = V.t; this.x = K[0].x; this.z = 9; for (const k of K) V.veszelyek.push({ x: k.x, z: k.z, r: 5, csakhatra: true }); if (this.r) V.veszelyek.push({ x: this.r.x, z: this.r.z, r: 5.5, csakhatra: true });
    if (this.sz === 0) { if (K[0].x > this.cel - 16 && !this.r) this.r = { x: V.fel + 9, z: 11.7, th: Math.PI, v: 10.5, cel: this.cel + 14.5, pit: .08 }; if (K[0].x > this.cel) this.kov(1); }
    else if (this.sz === 1) { K.forEach((k) => { k.v = kozelit(k.v, .12, .9, dt); k.ero = kozelit(k.ero, 0, 1.6, dt); k.nez = this.r ? [this.r.x + (this.r.x > k.x ? -2 : 2), 1.8, this.r.z] : null; }); if (this.r && this.r.v < 1.0 && this.k > 1.6) this.kov(2); }
    else if (this.sz === 2) { this.meg = kozelit(this.meg || 0, this.k < 7.4 ? 1 : 0, 5, dt); const a = (e, v) => sima(e, e + .25, this.k) * (1 - sima(v - .25, v, this.k)); if (this.szaj) { V.buborek(["Rendőrség! Állj meg!"], this.szaj[0], this.szaj[1] + .2, this.szaj[2], a(.5, 3.4)); V.buborek(["Ez versenypálya!", "Azonnal hagyd el!"], this.szaj[0], this.szaj[1] + .2, this.szaj[2], a(3.7, 7.2)); } if (this.k > 7.9) this.kov(3); }
    else if (this.sz === 3) { K[0].emel = sima(0, .5, this.k) * (1 - sima(1.5, 2.1, this.k)); K.forEach((k) => { k.v = kozelit(k.v, .1, 1, dt); }); if (this.k > 2.0) { K.forEach((k) => { k.nez = null; k.emel = 0; }); this.kov(4); } }
    else if (this.sz === 4) { let kesz = 0; K.forEach((k, i) => { const ind = this.k - i * .55; if (ind < 0) return; const hat = Math.PI + .04 * i, m = hat + (k.th > hat ? 0 : 0) - (k.th < -.01 ? 0 : 0); const d = -Math.PI - k.th; void m; k.kz = .8; k.ero = kozelit(k.ero, 1, 1.6, dt); k.v = kozelit(k.v, Math.abs(d) > .5 ? 1.15 : 2.35, .9, dt); k.w = Math.abs(d) < .03 ? 0 : clamp(d * 1.2, -.62, .62); if (Math.abs(d) < .1) { kesz++; k.kz = .2; } }); if (this.k > 4) this.inti = kozelit(this.inti || 0, this.k < 9.5 ? 1 : 0, 4, dt); if (this.r && this.k > 9.8 && !this.r.el) { if (V.hajok.every((h) => h.z < 2 || h.x - this.r.x > 30 || h.x - this.r.x < -38)) { this.r.el = true; this.r.elth = 0; this.r.th = Math.PI; } else if (this.k > 26) { this.r.el = true; this.r.elth = Math.PI; } } if (kesz === 3 && K.every((k) => k.x < -V.fel - 5) && (!this.r || this.r.x > V.fel + 9 || this.r.x < -V.fel - 9)) this.vege(); if (this.k > 90) this.vege(); }
    K.forEach((k) => k.lep(dt)); this.hajo(dt); void t;
  }
}
JEL.kajakosok = { suly: 1.6, kozel: 1.0, cim: "Kajakosok és rendőrség", oszt: Kajakosok, tilos: ["vihar", "zsuri"] };
/* ================= VIHAR: a 8. képsor szerint – felhők, eső, villám, kifekvő hajó, napsugarak, szivárvány ================= */
class Vihar extends Jelenet {
  constructor(V) {
    super(V); const mo = V.mo; if (!mo.P.felho) { mo.prog("felho", VS_LAP, FS_FELHO); mo.prog("eso", VS_LAP, FS_ESO); mo.prog("sugar", VS_LAP, FS_SUGAR); mo.prog("iv", VS_LAP, FS_IV); mo.prog("reteg", VS_LAP, FS_RETEG); }
    this.w = clamp(V.fel * .44, 26, 52); this.x = V.fel + this.w * 1.7; this.v = V.telefon ? 4.2 : 5.2; this.er = 0; this.vil = null; this.kovV = 6; this.iv = 0; this.su = 0; this.k0 = 0;
    /* felhőtömbök: kép (3 = széles viharfal), eltolás x, alj, magasság, tükrözve, sebesség-eltérés, mélység, sötétség, nyújtás */
    const w = this.w; this.F = [[1, -w * 1.12, 6.6, 5.4, 0, -.26, -15, 0, 1], [1, w * 1.10, 6.3, 5.6, 1, .22, -14.8, 0, 1], [3, 0, 4.0, 9.4, 0, 0, -14, 0, w / 32], [2, -w * 1.55, 8.0, 3.9, 0, -.46, -13.8, 0, 1], [1, -w * .42, 5.3, 4.4, 1, -.12, -13.4, .10, 1], [1, w * .50, 5.0, 4.6, 0, .10, -13.2, .12, 1], [2, w * 1.52, 7.8, 4.2, 1, .38, -13.8, 0, 1]]; V.eg0 = (mo2, tukor) => this.eget(mo2, tukor); V.fenyek = () => this.fenyek(); V.vihar = { x: this.x, w: this.w * .95, k: 0 };
  }
  megszakit() { this.vege(); }
  vege() { const V = this.V; V.eg0 = null; V.fenyek = null; V.vihar = null; V.szel = 1; V.hajok.forEach((b) => { b.gubanc = 0; if (b.kib) { b.kib = null; b.dolRa = 0; b.bajos = 0; } }); super.vege(); }
  fenyek() { const e = this.er, v = this.villog(); return { borus: [this.x, this.w * 1.15, e, 0], vx: this.vil ? this.vil.x : 0, vi: v * 1.05, vihar: e * .35, exp: .62 - .05 * e, csx: this.V.csx || 0, hullam: .3 + .14 * e }; }
  villog() { const v = this.vil; if (!v) return 0; const q = v.k; return q < .07 ? 1 : q < .13 ? .25 : q < .22 ? .9 : q < .30 ? .35 : q < .36 ? .7 : Math.max(0, .5 - (q - .36) * 1.4); }
  eget(mo, tukor) {
    const gl = mo.gl, V = this.V, t = V.t; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); const P = mo.P.felho, e = this.er, v = this.villog(), el = this.su;
    if (this.iv > .01) { gl.blendFunc(gl.ONE, gl.ONE); const x = this.ivx, R = 44; mo.lap(mo.P.iv, -14, x - R - 3, 0, x + R + 3, 12.7, (u) => { gl.uniform4f(u.uF, x, 10.4 - R, R, this.iv * (tukor ? .5 : .85)); }); } gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (e > .02) mo.lap(mo.P.reteg, -15.5, this.x - this.w * 1.9, 4, this.x + this.w * 1.9, 15.4, (u) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mo.tex.hul); gl.uniform1i(u.uHul, 0); gl.uniform1f(u.uMag, tukor ? 0 : mo.h * mo.dpr); gl.uniform4f(u.uF, this.x, this.w * 1.35, Math.min(1, e * 1.1), v * .5); });
    for (const [n, dx, y, h, tk, se, z, so, ny] of this.F) { const W = h * (n === 1 ? 1280 / 240 : n === 2 ? 480 / 200 : 2048 / 312) * .985 * ny, x = this.x + dx + se * (V.t - this.t0); mo.lap(P, z, x - W / 2, y, x + W / 2, y + h, (u) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, n === 1 ? V.felho1 : n === 2 ? V.felho2 : V.viharfal); gl.uniform1i(u.uKep, 0); const sz = clamp(e * 1.05 + so); gl.uniform4f(u.uF, lerp(1.35, .10, sz) + el * .45, lerp(1.0, .80, sz), lerp(.0, .07, e) + el * .62, this.alfa); gl.uniform4f(u.uG, tk, v, so, tukor ? 0 : mo.h * mo.dpr); }); }
    if (!tukor && this.su > .01) { gl.blendFunc(gl.ONE, gl.ONE); mo.lap(mo.P.sugar, -12, this.x - 34, 0, this.x + 34, 8.8, (u) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mo.tex.hul); gl.uniform1i(u.uHul, 0); gl.uniform4f(u.uF, this.x + 4, 8.6, this.su * .62, 1.6); }); }
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(true); gl.disable(gl.BLEND);
  }
  villam() {   /* elágazó villám a felhő aljától a vízig; a vitorlák közti résbe csap */
    const V = this.V, R = V.R, z = -9.6; let x0 = this.x, jo = -1; for (let i = 0; i < 9; i++) { const x = clamp(this.x + (R() - .5) * this.w * 1.5, -V.fel * .9, V.fel * .9), m = Math.min(...V.hajok.map((b) => Math.abs(b.x - x))); if (m > jo) { jo = m; x0 = x; } }
    const S = []; const ag = (x, y, n, sz, ir, l, ve) => { let a = x, b = y; for (let i = 0; i < n && b > ve + .02; i++) { const c = a + (R() - .5) * 1.35 * l + ir * l, d = Math.max(ve, b - (.45 + R() * .7) * l); S.push([a, b, c, d, sz * (1 - .6 * i / n)]); if (sz > .16 && d > 2.2 && R() < (sz > .6 ? .16 + .055 * d : .30)) { const m = 4 + Math.floor(R() * 6); ag(c, d, m, sz * .46, (R() < .5 ? -1 : 1) * (.45 + R() * .75), l * .78, Math.max(1.1, d - 3.4 - R())); } a = c; b = d; } return a; }; const xv = ag(x0, 8.6, 34, 1, (R() - .5) * .3, .72, 0); this.vil = { S, x: x0, xv, z, k: 0 }; V.hab.csobban(xv, z, 1.1, { n: 24 });
  }
  lep(dt) {
    const V = this.V, t = V.t, H = V.hab; if (!this.t0) this.t0 = t; this.k0 += dt; const u = (V.fel + this.w * 1.7 - this.x) / (2 * V.fel + this.w * 3.4); this.x -= this.v * dt; this.alfa = sima(0, 2.5, this.k0) * sima(1, .965, u); this.er = sima(.14, .34, u) * (1 - sima(.66, .82, u)); V.vihar.x = this.x; V.vihar.k = this.er; V.szel = 1 + this.er * .9; this.su = sima(.66, .74, u) * (1 - sima(.84, .93, u));
    const es = sima(.35, .8, this.er); if (es > .02) V.mo.utan.push((mo, tukor) => { if (tukor) return; const gl = mo.gl; mo.lap(mo.P.eso, 11, this.x - this.w * 1.6, -2.5, this.x + this.w * 1.6, 9.6, (q) => gl.uniform4f(q.uF, this.x - 1, this.w * 1.25, es, mo.S * mo.dpr)); });
    if (es > .1) { const n = V.telefon ? 26 : 60; for (let i = 0; i < 3; i++) if (V.R() < dt * n * es) { const x = this.x + (V.R() - .5) * this.w * 2.2, z = 11 - V.R() * 20; if (V.R() < .55) H.be({ x, y: .02, z, vx: 0, vy: 0, vz: 0, m: .06, no: .75, e: .45, sz: [.85, .93, 1], a: .5, f: 6, g: 0, la: 1, sg: V.R() * 6 }); else H.be({ x, y: .05, z, vx: -.3, vy: .9 + V.R() * .6, vz: 0, m: .035, e: .2, sz: [.9, .96, 1], a: .7, f: 0 }); } }
    /* villámok */ if (this.vil) { const v = this.vil, px = 1.25 / V.mo.S; v.k += dt; const f = this.villog(); if (f > .22) for (const [a, b, c, d, s] of v.S) { const l = Math.hypot(c - a, d - b) / 2, sg = Math.atan2((d - b) * .988, c - a), mx = (a + c) / 2, my = (b + d) / 2, m1 = Math.max(.42 * s, px * 2.4), m2 = Math.max(.07 * s, px * (.35 + .75 * s)); H.feny(mx, my, v.z, m1, [.34, .32, 1], .62 * f * (.35 + .65 * s), 8, sg, l / m1 + 1); H.feny(mx, my, v.z, m2, [.93, .94, 1], Math.min(1, f * (.45 + .75 * s)), 8, sg, l / m2 + .9); } if (f > .2) { H.feny(v.xv, .3, v.z, 3.0, [.5, .52, 1], f * .8); H.feny(v.x, 8, v.z, 6.5, [.36, .36, 1], f * .42); } if (v.k > .9) this.vil = null; }
    if (this.er > .55) { this.kovV -= dt; if (this.kovV < 0 && !this.vil) { this.villam(); this.kovV = V.v(3.2, 7.5); } }
    /* a hajók: gubancolódó spinakker, az egyik kifekszik, majd feláll */
    if (this.er > .6) for (const b of V.hajok) { if (b.kib || b.zephyr || b.volt === this || b.kulso || b.man || b.fazis !== "hat" || !b.spiFel || b.s.ny < .5) continue; if (Math.abs(b.x - this.x) < this.w * .6 && !V.hajok.some((h) => h.kib)) { b.kib = { k: 0 }; b.volt = this; } }
    for (const b of V.hajok) { const q = b.kib; if (!q) continue; q.k += dt; const f = sima(.2, 1.7, q.k) * (1 - sima(3.4, 5.4, q.k)), o = b.oldal(); b.dolRa = -o * f * .92; b.bolRa = f * .10 * Math.sin(t * 2.6); b.gubanc = f; b.bajos = f * .8; b.lassit = 1 - f * .72; if (!b.man) b.th += Math.sin(clamp(q.k / 5.6) * Math.PI) * -.0 + (f > .2 ? -.10 * dt * (q.k < 2.6 ? 1 : -1) : 0); if (f > .35 && V.R() < dt * 32) { const c = Math.cos(b.th), s = Math.sin(b.th), l = (V.R() - .5) * 8; H.be({ x: b.x + c * l - s * o * 2.0, y: .3 + V.R() * .5, z: b.z - s * l - c * o * 2.0, vx: (V.R() - .5) * 2.5, vy: 1.6 + V.R() * 2.6, vz: (V.R() - .5) * 2, m: .08 + V.R() * .13, no: .2, e: .7, sz: [.93, .97, 1], a: .8, f: V.R() < .4 ? 1 : 0, le: .5, sg: V.R() * 6 }); if (V.R() < .4) H.folt(b.x + c * l - s * o * 2.4, b.z - s * l - c * o * 2.4, .5, .9, 1.6, .85); } if (q.k > 5.8) { b.kib = null; b.dolRa = b.bolRa = 0; b.gubanc = 0; b.bajos = 0; b.lassit = 1; } }
    /* az orrok nagy fröccsöt vernek a viharban */ for (const b of V.hajok) if (!b.kib && V.viharnal(b.x) > .45 && b.v > 1.8 && V.R() < dt * 5 * V.viharnal(b.x)) { const c = Math.cos(b.th), s = Math.sin(b.th); for (let i = 0; i < 9; i++) { const o = V.R() < .5 ? 1 : -1; H.be({ x: b.x + c * 4.6, y: .35, z: b.z - s * 4.6, vx: c * b.v * .4 + s * o * (1.2 + V.R() * 2) - 1.4, vy: 2.2 + V.R() * 3.0, vz: -s * b.v * .3 + c * o * (1.2 + V.R() * 2), m: .06 + V.R() * .12, no: .25, e: .8 + V.R() * .4, sz: [.93, .97, 1], a: .8, f: V.R() < .4 ? 1 : 0, le: .5, sg: V.R() * 6 }); } }
    if (u > .80 && !this.ivx) this.ivx = clamp(this.x + this.w * 1.9, -V.fel * .55, V.fel * .55); if (this.ivx != null) { this.ivk = (this.ivk || 0) + dt; this.iv = sima(0, 3, this.ivk) * (1 - sima(9, 13, this.ivk)); } if (u >= 1 && (this.ivk || 99) > 13) this.vege(); this.z = -4;
  }
}
JEL.vihar = { suly: 1.4, kozel: 0.42, cim: "Vihar", oszt: Vihar, nagy: true, tilos: ["mentes", "szorny", "kajakosok", "hoballon"] };
/* ================= TOVÁBBI JÁRMŰVEK: a 9. képsor szerint – gőzös, tengeralattjáró, periszkóp, zsűrihajó, gumicsónak, léghajó, repülő, sirályok ================= */
const ujR = () => { const R = new Float32Array(160); for (let i = 0; i < 10; i++) R.set(M4.egy(), i * 16); return R; };
const reszforgat = (R, K, n, F, szulo) => { const e = K.r[n].f, M = M4.lanc(M4.tol(e[0], e[1], e[2]), F, M4.tol(-e[0], -e[1], -e[2])); const Q = szulo ? M4.szor(szulo, M) : M; R.set(Q, K.r[n].i * 16); return Q; };
const integetoKar = (a, o = 1) => ({ d1: [.18, .62, o], d2: [.12, 1, o * (.12 + a * .5)], t: .25 * o });
/* álló ember távcsővel a szeménél, két keze a távcsövet fogja */
function tavcsovez(x, y, z, yaw, o = {}) { const px = Math.cos(yaw), pz = -Math.sin(yaw), jx = Math.sin(yaw), jz = Math.cos(yaw), e = o.e || .21, m = y + (o.szem || 1.80), s = .062; return allas(x, y, z, yaw, { hajl: .03, kJ: { c: [x + px * e + jx * s, m - .02, z + pz * e + jz * s], p: [jx * .9 - px * .2, -1, jz * .9 - pz * .2] }, kB: { c: [x + px * e - jx * s, m - .02, z + pz * e - jz * s], p: [-jx * .9 - px * .2, -1, -jz * .9 - pz * .2] }, nez: [x + px * 30, y + 1.6, z + pz * 30], seb: 7, ...o }); }
/* motoros hajó közös mozgása: siklás, orremelés, nyomdok, habszoknya, permet */
class Motoros {
  constructor(V, nev, o) { Object.assign(this, { x: 0, z: 0, th: 0, v: 0, pit: 0, tat: 3.8, hsz: .76, szel: .86, wn: 1, emel: .22, kz: .4, hull: .045, kulcs: nev, y0: 0 }, o); this.V = V; this.nev = nev; this.ph = V.R() * 9; }
  lep(dt, vk, gy = 2.2, o = {}) {
    const V = this.V, t = V.t + this.ph; this.v = kozelit(this.v, vk, gy, dt); this.x += Math.cos(this.th) * this.v * dt; this.z -= Math.sin(this.th) * this.v * this.kz * dt; const si = sima(2, 7.5, Math.abs(this.v)), vh = 1 + V.viharnal(this.x) * 1.7; this.si = si; this.pit = kozelit(this.pit, si * .085 - (vk < this.v - 1 ? .035 : 0) + (o.pit || 0), 2, dt);
    const M = this.M = M4.lanc(M4.tol(this.x, this.y0 + si * this.emel + Math.sin(t * 1.6) * this.hull * vh, this.z), M4.fy(this.th), M4.fz(this.pit + Math.sin(t * 2) * .010 * vh + si * Math.sin(t * 8.3) * .008), M4.fx(Math.sin(t * 1.25) * .022 * vh + (o.old || 0))); V.mo.test(V.M[this.nev], M, { R: this.R }); const c = Math.cos(this.th), s = Math.sin(this.th);
    if (Math.abs(this.v) > .4) V.hab.nyom(this.kulcs, this.x - c * this.tat, this.z + s * this.tat, s, c, { w: this.wn + si * .5, no: .55, elet: 8, ero: .45 + si * .75 }); V.hab.szoknya(V.szTest, M4.szor(M, M4.nagy(this.hsz, 1, this.szel)), clamp(.18 + Math.abs(this.v) * .13, 0, 1.5), 0, this.ph, 1.1);
    if (si > .3) for (let i = 0; i < 3; i++) if (V.R() < dt * 60 * si) { const q = V.R() < .5 ? 1 : -1, u = (1.4 - V.R() * 2.6) * this.hsz * 1.3; V.hab.be({ x: this.x + c * u + s * q * 1.45 * this.szel, y: .25, z: this.z - s * u + c * q * 1.45 * this.szel, vx: c * this.v * .35 + s * q * (1.8 + V.R() * 1.6), vy: 1.4 + V.R() * 2.0, vz: -s * this.v * .35 + c * q * (1.8 + V.R() * 1.6), m: .07 + V.R() * .12, no: .25, e: .55 + V.R() * .35, sz: [.93, .97, 1], a: .75, f: V.R() < .4 ? 1 : 0, le: .7, sg: V.R() * 6 }); }
    return M;
  }
}
/* ---- 1. A BALATON gőzös: lapátkerék, füst, integető utasok ---- */
const UTAS = [
  { alak: "no", haj: "#6b4426", polo: "#f6f1e6", ujj: 2, szoknya: "#f6f1e6", kalap: "#efe3c4", cipo: "#4a3a30", nagy: 1.1 }, { haj: "#2c211a", polo: "#23272e", ujj: 2, nadrag: "#23272e", hosszu: true, cipo: "#15171a", cilinder: "#17191d", szakall: "#2c211a", nagy: 1.12 },
  { alak: "no", haj: "#8a5a30", polo: "#efcfc8", ujj: 2, szoknya: "#efcfc8", cipo: "#4a3a30", nagy: 1.1 }, { alak: "gyerek", haj: "#a87a44", polo: "#3b6fb8", ujj: 1, nadrag: "#ece5d4", cipo: "#5a4030", kalap: "#efe3c4", nagy: 1.15 },
  { haj: "#5a4030", polo: "#a08e72", ujj: 2, nadrag: "#a08e72", hosszu: true, cipo: "#3a2a1e", kalap: "#efe3c4", nagy: 1.12 }, { alak: "no", haj: "#2f2018", polo: "#b9d3e6", ujj: 2, szoknya: "#b9d3e6", kalap: "#f6f3ea", cipo: "#4a3a30", nagy: 1.1 },
  { haj: "#7a6a5a", polo: "#30353d", ujj: 2, nadrag: "#30353d", hosszu: true, cipo: "#15171a", cilinder: "#1b1e23", nagy: 1.12 }, { alak: "no", haj: "#a8743a", polo: "#f3e2a8", ujj: 2, szoknya: "#f3e2a8", kalap: "#f6f3ea", cipo: "#4a3a30", nagy: 1.1 }, { alak: "gyerek", haj: "#4a3222", polo: "#c8323a", ujj: 1, nadrag: "#22304a", cipo: "#3a2a1e", nagy: 1.12 }];
const KAPITANY = { haj: "#8a8a88", polo: "#24406f", ujj: 2, nadrag: "#1f3358", hosszu: true, cipo: "#14171b", sapka: "#f4f5f6", szakall: "#c9c9c6", nagy: 1.12 };
class Gozos extends Jelenet {
  constructor(V) { super(V); this.x = -V.fel - 13; this.z = -14.4; this.f = 0; this.R = ujR(); this.sip = 0; this.sipk = [V.fel * V.v(-.5, -.25), V.fel * V.v(.15, .4)]; this.utas = V.telefon ? [0, 1, 2, 3, 6] : [0, 1, 2, 3, 4, 5, 6, 7, 8]; }
  megszakit() { this.vege(); }
  lep(dt) {
    const V = this.V, t = V.t, H = V.hab, K = V.M.gozos, vh = 1 + V.viharnal(this.x) * 1.4, v = 4.1; this.x += v * dt; const M = this.M = M4.lanc(M4.tol(this.x, Math.sin(t * 1.05) * .05 * vh, this.z), M4.fy(.03 * Math.sin(t * .2)), M4.fz(Math.sin(t * .9) * .008 * vh), M4.fx(Math.sin(t * .8 + 1) * .018 * vh)); this.f += v * dt / 1.3; for (const n of ["kerekJ", "kerekB"]) reszforgat(this.R, K, n, M4.fz(-this.f)); V.mo.test(K, M, { R: this.R });
    H.nyom("gozos", this.x - 8.1, this.z, 0, 1, { w: 1.5, no: .55, elet: 12, ero: 1 }); H.nyom("gozosk", this.x - 4.6, this.z + 2.6, 0, 1, { w: .55, no: .35, elet: 7, ero: 1.1 }); H.szoknya(V.szTest, M4.lanc(M, M4.tol(.3, 0, 0), M4.nagy(1.68, 1, 1.18)), .72, 0, 5, 1);
    /* a lapátok felkapják a vizet */ for (let i = 0; i < 3; i++) if (V.R() < dt * 42) { const a = V.R(), p = M4.pont(M, [-4.7 - a * .5, .2 + a * .9, 2.1 + V.R() * .85]); H.be({ x: p[0], y: p[1], z: p[2], vx: -1.6 - V.R() * 1.8 + v * .3, vy: 1.2 + V.R() * 2.2, vz: (V.R() - .3) * 1.2, m: .045 + V.R() * .07, no: .1, e: .5 + V.R() * .4, sz: [.94, .97, 1], a: .85, f: 0, le: .5 }); if (V.R() < .22) H.be({ x: p[0] - .3, y: p[1] + .1, z: p[2], vx: -1, vy: 1.1, vz: 0, m: .26, no: .7, e: .7, sz: [.94, .97, 1], a: .30, f: 1, g: 2, le: 1, sg: V.R() * 6 }); } if (V.R() < dt * 9) H.folt(this.x - 5 - V.R(), this.z + 2.2 + V.R() * .8, .35, .5, 1.6, .9);
    /* füst: gomolyogva hátrahúzódik */ const k = M4.pont(M, K.p.kemeny); if (V.R() < dt * (V.telefon ? 9 : 15)) { const lo = .5 + .5 * Math.sin(this.f * 2); H.be({ x: k[0], y: k[1] + .1, z: k[2], vx: v * .55, vy: 1.35 + V.R() * .5, vz: 0, m: .30 + lo * .10, no: .50, e: 5.2, sz: [.60 - lo * .10, .60 - lo * .10, .62 - lo * .10], a: .72, f: 2, g: -.02, le: .75, sod: 1.5, sg: V.R() * 9, sv: (V.R() - .5) * .4, be: .25, hal: .2 }); }
    if (this.sipk.length && this.x > this.sipk[0]) { this.sipk.shift(); this.sip = 1.5; } if (this.sip > 0) { this.sip -= dt; const s = M4.pont(M, K.p.sip); if (this.sip > .9 || this.sip < .55) for (let i = 0; i < 2; i++) if (V.R() < dt * 60) H.be({ x: s[0] + .25, y: s[1], z: s[2] + .5, vx: v + .9 + V.R(), vy: 3.0 + V.R() * 1.6, vz: .5, m: .16, no: 1.15, e: 1.3, sz: [.97, .98, 1], a: .92, f: 2, g: 0, le: 1.4, sod: 2, sg: V.R() * 9 }); }
    const z = M4.pont(M, K.p.zaszlo); V.mo.test(V.M.zaszloHU, M4.lanc(M4.tol(...z), M4.fy(Math.PI + .2 + Math.sin(t * .7) * .12), M4.nagy(1.7)), { haj: [7.5, 6, .1, 0] });
    /* utasok */
    for (const i of this.utas) {
      const p = K.p["u" + i], ph = i * 1.9, l = Math.sin(t * .9 + ph) * .012, yaw = -Math.PI / 2 + [.35, .15, -.1, 0, -.25, .3, .1, -.15, 0][i], a = Math.sin(t * (6.2 + i * .3) + ph), o = UTAS[i], gy = o.alak === "gyerek"; let P = allas(p[0], p[1], p[2], yaw, { m: gy ? .62 : .89, hajl: .04 + l, sz: gy ? .11 : .13, nez: [p[0] + 3 * Math.sin(t * .13 + ph), p[1] + 1.2, 30] }); const kor = [p[0] + .28, p[1] + .86, p[2] + .42], w = (t + ph * 2.3) % 9;
      if (i === 0 || i === 7) P.kJ = integetoKar(a); else if (i === 3 || i === 8) { P.kJ = integetoKar(a); P.kB = integetoKar(-a, -1); P.h[1] += Math.abs(Math.sin(t * 5 + ph)) * .05; } else if (i === 2) { P.kJ = { c: [p[0] - .20, p[1] + 1.18, p[2] + .24], p: [-.6, -1, .1] }; }
      else if (i === 5) P.kB = integetoKar(a, -1); else if (i === 1 || i === 6) { if (w < 2.6) { const q = sima(0, .5, w) * (1 - sima(2.1, 2.6, w)); P.kJ = { d1: [.2, lerp(-.9, .62, q), lerp(.3, 1, q)], d2: [lerp(.5, .12, q), lerp(-.8, 1, q), lerp(.1, .1 + a * .4, q)] }; } else P.kJ = { c: [p[0] - .05, p[1] + 1.02, p[2] + .30], p: [-.9, -.7, .1] }; } else P.kJ = { c: kor, p: [.3, -1, .3] };
      this.ember("utas" + i, o, M, P, dt); if (i === 2) { const h = V.E.kezhely(this.szer("utas2", o), 0); V.mo.test(V.M.ernyo, M4.lanc(M, M4.tol(h[0], h[1] - .02, h[2]), M4.fz(.16 + l * 3), M4.fx(-.10), M4.nagy(1.12)), {}); }
    }
    { const x = .95, y = 3.02, zz = 1.05, w = t % 11, q = sima(1, 1.5, w) * (1 - sima(4, 4.5, w)), P = allas(x, y, zz, -Math.PI / 2 + .5, { hajl: .03, nez: [x + 8, y + 1.6, 25] }); P.kJ = q > .02 ? { c: [lerp(x + .3, x + .12, q), lerp(y + .75, y + 1.83, q), lerp(zz + .3, zz + .20, q)], p: [-.8, -.3, .9] } : { c: [x + .30, y + .74, zz + .34], p: [-.2, -1, .4] }; P.kB = { d1: [.1, -1, -.35], d2: [.55, -.8, .25] }; this.ember("kapitany", KAPITANY, M, P, dt); }
    if (this.x > V.fel + 14) this.vege();
  }
}
JEL.gozos = { suly: 1.2, kozel: 0.74, cim: "A Balaton gőzös", oszt: Gozos, tilos: ["sub", "vihar", "komp", "rib"] };
/* ---- 2. Tengeralattjáró: periszkóp, felbukkanás, távcsövező kapitány, alámerülés ---- */
class Tengeralattjaro extends Jelenet {
  constructor(V) { super(V); this.x = V.v(.12, .5) * V.fel + 8; this.z = -14.5; this.y = -8.6; this.p = 0; this.v = 1.5; this.ki = 0; }
  megszakit() { this.vege(); }
  lep(dt) {
    const V = this.V, t = V.t, H = V.hab, K = V.M.sub, vh = 1 + V.viharnal(this.x); const cel = [-5.3, 0, 0, 0, -5.35, -8.8][this.sz], sy = [.9, .85, 1, 1, .42, .8][this.sz]; const y0 = this.y; this.y = kozelit(this.y, cel, sy, dt); const vy = (this.y - y0) / Math.max(dt, .001); this.p = kozelit(this.p, clamp(vy * .055, -.12, .13), 1.4, dt); this.v = kozelit(this.v, [1.3, 2.4, 1.7, 1.7, 2.6, 1.6][this.sz], .7, dt); this.x -= this.v * dt; const uszik = sima(-2.8, -.4, this.y);
    const M = this.M = M4.lanc(M4.tol(this.x, this.y + Math.sin(t * .9) * .05 * uszik * vh, this.z), M4.fy(Math.PI), M4.fz(this.p + Math.sin(t * .8) * .006 * vh), M4.fx(Math.sin(t * .7) * .015 * vh)); V.mo.test(K, M, {});
    /* a periszkóp barázdája, csillanása */ if (this.y > -6.6 && this.y < -3.4) { const p = M4.pont(M, [-1.1, 0, 0]); H.nyom("peri", p[0] + .2, p[2], 0, 1, { w: .16, no: .22, elet: 5, ero: .9 }); if (V.R() < dt * 10) H.be({ x: p[0] - .15, y: .05, z: p[2] + .1, vx: -.5, vy: .7 + V.R() * .5, vz: (V.R() - .5), m: .05, e: .4, sz: [.94, .97, 1], a: .8, f: 0 }); const q = t % 2.7; if (q < .35) { const l = M4.pont(M, [-.62, 6.76, .05]); H.feny(l[0], l[1], l[2], 1.0, [1, .86, .55], Math.sin(q / .35 * Math.PI)); } }
    /* víz: lezúduló patakok, tajték a vízvonalon */ const f = Math.abs(vy), kint = sima(-3.9, -2.6, this.y); const le = this.sz === 1 || this.sz === 2 ? Math.max(sima(.05, .5, f), this.sz === 2 ? .55 * (1 - sima(1, 5, this.k)) : 0) : 0; if (le > .02 && kint > 0) for (let i = 0; i < (V.telefon ? 4 : 9); i++) if (V.R() < dt * 30 * le) {   /* a testről és a toronyról patakokban zúdul le a víz */
      const tor = V.R() < .28, sav = Math.floor(V.R() * 13), x = tor ? [-1.6, -.6, .5, 1.3][Math.floor(V.R() * 4)] + V.R() * .25 : -9.6 + sav * 1.55 + V.R() * .5, p = M4.pont(M, tor ? [x, 3.5 - V.R() * .5, -.74] : [x, 1.45, -1.15]); if (p[1] > .1) { H.be({ x: p[0], y: p[1], z: p[2], vx: -this.v * .9, vy: -.8, vz: tor ? .25 : 1.0, m: .085 + V.R() * .06, no: .05, e: tor ? .85 : .75, sz: [.93, .97, 1], a: .62, f: 1, g: 3.2, sg: Math.PI / 2 + (V.R() - .5) * .15, ny: 4.5, hal: .5 }); if (V.R() < .35) H.be({ x: p[0], y: p[1], z: p[2] + .1, vx: -this.v * .9 + (V.R() - .5) * .6, vy: -.3, vz: 1.2 + V.R() * .5, m: .05 + V.R() * .05, e: .9, sz: [.95, .98, 1], a: .85, f: 0, g: 6 }); } }
    if (kint > 0 && f > .1 && V.R() < dt * 16) { const p = M4.pont(M, [-10 + V.R() * 21, 0, -1.7]); H.folt(p[0], p[2] + V.R() * .8, .5, .7, 1.8, .95); } if (kint > .2) { H.szoknya(V.szTest, M4.lanc(M4.tol(this.x, 0, this.z), M4.fy(Math.PI), M4.nagy(2.05, 1, 1.0)), .35 + f * .45 + this.v * .10, 0, 7, 1); H.nyom("sub", this.x + 11, this.z, 0, 1, { w: 1.1, no: .5, elet: 9, ero: .9 }); }
    if (this.sz === 1 && !this.cs && this.y > -3.8) { this.cs = 1; for (const q of [-7, -2, 3, 7]) H.csobban(this.x + q, this.z + 1.2, 1.3, { n: 16, m: 1.4 }); }
    /* a toronyban: kapitány távcsővel, tiszt, aki a mezőnyre mutat */ if (this.ki > 0) { const T = K.p.torony, y = T[1] - 1.75 * (1 - sima(0, 1, this.ki)), yaw = Math.PI / 2; const m = sima(0, 1, this.ki); if (m > .05) { let P = tavcsovez(.48, y, -.12, yaw + Math.sin(t * .5) * .35, { sz: .13 }); if (m < .9) { P.kJ = { d1: [.4, -.5, .5], d2: [.8, .3, .1] }; P.kB = { d1: [.4, -.5, -.5], d2: [.8, .3, -.1] }; } this.ember("skap", { ...KAPITANY, szakall: "#3a2c22", haj: "#3a2c22" }, M, P, dt); if (m >= .9) { const q = V.E.csont(4), px = Math.cos(P.yaw), pz = -Math.sin(P.yaw); V.mo.test(V.M.latcso, M4.lanc(M, M4.tol(q[0] + px * .20, q[1] + .13, q[2] + pz * .20), M4.fy(P.yaw), M4.nagy(1.25)), {}); }
        const int = this.sz === 2 && this.k > 3.4, a = Math.sin(t * 7), P2 = allas(-.62, y - .12, .05, yaw - .25, { sz: .13, hajl: .04, nez: [-6, y, -30] }); if (int) P2.kJ = integetoKar(a); else P2.kJ = m < .9 ? { d1: [.4, -.5, .5], d2: [.8, .3, .1] } : { d1: [1, .18, .25], d2: [1, .22, .1] }; this.ember("stiszt", { haj: "#5a4030", polo: "#e9edf0", ujj: 2, nadrag: "#1f3358", hosszu: true, cipo: "#14171b", sapka: "#f4f5f6", melleny: "#24406f", nagy: 1.08 }, M, P2, dt); } }
    if (this.sz === 0 && this.k > 5.2) this.kov(1); else if (this.sz === 1 && this.y > -.22 && this.k > 3) this.kov(2); else if (this.sz === 2) { this.ki = kozelitLin(this.ki, 1, dt / 1.5); if (this.k > 11) this.kov(3); } else if (this.sz === 3) { this.ki = kozelitLin(this.ki, 0, dt / 1.3); if (this.ki <= 0 && this.k > 1.8) this.kov(4); } else if (this.sz === 4 && this.y < -5.1 && this.k > 8) this.kov(5); else if (this.sz === 5 && this.y < -7.6) this.vege();
    if (this.sz < 4 && this.x < -V.fel + 6 && this.sz >= 2) this.kov(this.ki > 0 ? 3 : 4); if (this.x < -V.fel - 16) this.vege();
  }
}
JEL.sub = { suly: 1, kozel: 0.62, cim: "Tengeralattjáró", oszt: Tengeralattjaro, tilos: ["gozos", "vihar", "komp", "periszkop", "rib"] };
/* ---- 3. Periszkóp: felbukkan a mezőny közepén, körülnéz, eltűnik ---- */
class Periszkop extends Jelenet {
  constructor(V) { super(V); for (let i = 0; i < 12; i++) { this.x = V.v(-.55, .6) * V.fel; if (V.bojak.every((b) => Math.abs(b.x - this.x + 3) > 9)) break; } this.z = -2.6; this.y = -3.6; this.yaw = Math.PI; this.cy = Math.PI; }
  lep(dt) {
    const V = this.V, t = V.t, H = V.hab; this.y = kozelit(this.y, this.sz < 1 ? .1 : -3.8, 1.6, dt); this.x -= .55 * dt; if (this.sz === 0) { if (V.R() < dt * .8 || this.k < .1) { const b = V.hajok[Math.floor(V.R() * V.hajok.length)]; this.cy = this.k > 4 && V.R() < .45 ? -Math.PI / 2 : Math.atan2(-(b.z - this.z), b.x - this.x); } if (this.k > 13) this.kov(1); } else if (this.y < -3.3) { this.vege(); return; } this.yaw += szogkul(this.cy, this.yaw) * (1 - Math.exp(-2.2 * dt));
    const M = M4.lanc(M4.tol(this.x, this.y + Math.sin(t * 1.4) * .05, this.z), M4.fz(Math.sin(t * 1.1) * .02), M4.fy(this.yaw), M4.nagy(1.45)); V.mo.test(V.M.periszkop, M, {}); if (this.y > -2.4) { H.nyom("per", this.x + .15, this.z, 0, 1, { w: .24, no: .22, elet: 6, ero: .85 }); if (V.R() < dt * 7) H.folt(this.x + (V.R() - .5) * .8, this.z + .3, .22, .4, .9, .85); if (V.R() < dt * 9) H.be({ x: this.x - .2, y: .06, z: this.z + .2, vx: -.4 + V.R() * .4, vy: .7 + V.R() * .6, vz: .3, m: .05, e: .45, sz: [.94, .97, 1], a: .8, f: 0 }); if (!this.cs) { this.cs = 1; H.csobban(this.x, this.z, .5, { n: 16 }); } }
    /* csepeg róla a víz; a lencse megcsillan, amikor felénk néz */ if (this.k < 4 && V.R() < dt * 22) { const p = M4.pont(M, [.1, .4 + V.R() * 1.2, .16]); H.be({ x: p[0], y: p[1], z: p[2] + .1, vx: 0, vy: 0, vz: .2, m: .035, e: .7, sz: [.92, .97, 1], a: .8, f: 0 }); } const fe = Math.pow(clamp(-Math.sin(this.yaw)), 6) * (.5 + .5 * Math.sin(t * 2.4)); if (fe > .05 && this.y > -.8) { const l = M4.pont(M, V.M.periszkop.p.szem); H.feny(l[0], l[1], l[2] + .1, .85, [1, .82, .5], fe * .55); H.feny(l[0], l[1], l[2] + .12, .16, [1, 1, .95], fe); for (const g of [0, Math.PI / 2]) H.feny(l[0], l[1], l[2] + .13, .05, [1, .95, .8], fe * .9, 8, g + .4, 16); }
  }
}
JEL.periszkop = { suly: 1, kozel: 1.5, cim: "Periszkóp", oszt: Periszkop, tilos: ["sub", "rib"] };
/* ---- 4. Zsűrihajó: jelzőlobogók, rajtágyú, távcsöves versenybíró, jegyző ---- */
const ZSURI = [{ haj: "#6a6a68", polo: "#f3f5f6", ujj: 2, nadrag: "#1c2942", hosszu: true, cipo: "#e6e9ec", sapka: "#f6f7f8", melleny: "#1c2942", nagy: 1.12 }, { haj: "#2c211a", polo: "#1c2942", ujj: 2, nadrag: "#dfd6c2", hosszu: true, cipo: "#5a4030", sapka: "#1c2942", nagy: 1.12 }, { alak: "no", haj: "#8a5a30", lofarok: "#8a5a30", polo: "#f3f5f6", ujj: 1, nadrag: "#1c2942", cipo: "#e6e9ec", sapka: "#f6f7f8", szemuveg: "#11151a", nagy: 1.08 }, { haj: "#4a3222", polo: "#f3f5f6", ujj: 1, nadrag: "#1c2942", hosszu: true, cipo: "#e6e9ec", sapka: "#c4202a", nagy: 1.1 }];
class Zsurihajo extends Jelenet {
  constructor(V) { super(V); this.m = new Motoros(V, "zsuri", { x: -V.fel - 8, z: 11.4, v: 5.2, tat: 5.4, hsz: 1.15, szel: 1.06, wn: 1.35, emel: .06, hull: .04 }); this.cel = lerp(V.xa, V.xf, V.v(.24, .40)); this.lo = 0; this.ru = 0; }
  lep(dt) {
    const V = this.V, t = V.t, H = V.hab, m = this.m, K = V.M.zsuri; const d = this.cel - m.x, vk = this.sz === 0 ? Math.min(5.2, Math.sqrt(Math.max(0, 2 * .75 * d))) : this.sz === 1 ? 0 : 5.6; this.ru = kozelit(this.ru, 0, 3.2, dt); const M = m.lep(dt, vk, this.sz === 2 ? .6 : 1.8, { pit: this.ru }); this.x = m.x; this.z = m.z; V.veszelyek.push({ x: m.x, z: m.z, r: 5.5, csakhatra: true });
    if (this.sz === 0 && d < .4) this.kov(1); else if (this.sz === 1) { if (this.lo === 0 && this.k > 2.6) this.loves(M); if (this.lo === 1 && this.k > 8.2) this.loves(M); if (this.k > 13.5) this.kov(2); } else if (this.sz === 2 && m.x > V.fel + 9) this.vege();
    const z = M4.pont(M, [K.p.zaszlo[0], K.p.zaszlo[1] - .15, 0]); V.mo.test(V.M.zaszloO, M4.lanc(M4.tol(...z), M4.fy(Math.PI + .12 + Math.sin(t * .8) * .12), M4.nagy(1.15)), { haj: [5.2, 6.4, .13, 0] });
    /* tüzér: célra áll, meghúzza az elsütőzsinórt, közben befogja az egyik fülét */ const lk = this.lok == null ? 9 : t - this.lok, kesz = this.sz === 1 ? sima(.6, 1.6, this.k) * (1 - sima(12, 13, this.k)) : 0, ra = this.sz === 1 && ((this.lo === 0 && this.k > 1.7) || (this.lo === 1 && this.k > 7.3)) ? 1 : 0, [ax, ay] = K.p.agyus; this.ra = kozelit(this.ra || 0, lk < .5 ? 1 : ra, 7, dt); const q = this.ra, hz = lk < .45 ? 1 : 0; let P = allas(ax - .10, ay, .10, .05, { hajl: .12 + q * .05, sz: .2, nez: kesz > .3 ? [30, 5, 0] : [6, 3, 20] });
    P.kB = kesz > .3 ? { c: [lerp(ax + .32, ax - .02 - hz * .20, 1), ay + 1.12 + hz * .06, -.14], p: [-.7, -.8, -.4] } : { d1: [.1, -1, -.2], d2: [.4, -.9, 0] }; P.kJ = q > .2 ? { c: [ax - .02, ay + 1.80, .30], p: [.2, -.4, 1] } : kesz > .3 ? { c: [ax + .34, ay + 1.16, .20], p: [-.6, -.9, .4] } : { d1: [.1, -1, .2], d2: [.4, -.9, 0] }; this.ember("tuzer", ZSURI[0], M, P, dt); if (kesz > .3) { const h = V.E.kezhely(this.szer("tuzer", ZSURI[0]), 1); V.mo.vonal([M4.pont(M, h), M4.pont(M, [ax + .16, ay + 1.0, 0])], [.9, .86, .7], .9); }
    /* versenybíró távcsővel, jegyző írótáblával, kormányos */ const yaw = -.35 + Math.sin(t * .35) * .5, P1 = tavcsovez(-3.72, .74, .72, yaw); this.ember("biro", ZSURI[1], M, P1, dt); { const q1 = V.E.csont(4), px = Math.cos(yaw), pz = -Math.sin(yaw); V.mo.test(V.M.latcso, M4.lanc(M, M4.tol(q1[0] + px * .20, q1[1] + .13, q1[2] + pz * .20), M4.fy(yaw), M4.nagy(1.25)), {}); }
    { const x = -4.75, y = 1.12, zz = .35, w = t % 8, fe = w < 2.4, a = Math.sin(t * 9) * .02, P2 = ules(x, y, zz, -.9, .74, { hajl: fe ? .14 : .34, nez: fe ? [8, 5, 6] : [x + .45, y + .3, zz + .5] }); P2.kB = { c: [x + .36, y + .40, zz + .20], p: [-.2, -1, -.6] }; P2.kJ = { c: [x + .33 + (fe ? .06 : a), y + .47, zz + .42 + (fe ? .1 : 0)], p: [.2, -1, .8] }; this.ember("jegyzo", ZSURI[2], M, P2, dt); V.mo.test(V.M.irotabla, M4.lanc(M, M4.tol(x + .42, y + .40, zz + .36), M4.fy(-.9), M4.fz(.55), M4.nagy(1.15)), {}); }
    this.ember("zskorm", ZSURI[3], M, allas(-2.95, .74, -.45, 0, { hajl: .1, kJ: { c: [-2.55, 1.95, -.25], p: [-.3, -1, .5] }, kB: { c: [-2.55, 1.95, -.62], p: [-.3, -1, -.5] }, nez: [20, 4, 3] }), dt);
  }
  loves(M) { const V = this.V, H = V.hab, p = M4.pont(M, V.M.zsuri.p.agyu); this.lo++; this.lok = V.t; this.ru = .035; for (let i = 0; i < 30; i++) { const a = V.R(), s = 4 + a * 7; H.be({ x: p[0] + a * .6, y: p[1] + a * .12, z: p[2] + (V.R() - .5) * .2, vx: s, vy: s * .22 + (V.R() - .35) * 1.6, vz: (V.R() - .5) * 1.6, m: .16 + V.R() * .16, no: .85 - a * .3, e: 2.4 + V.R() * 2.2, sz: [.90, .91, .93], a: .72, f: 2, g: -.12, le: 2.4, sod: 1.0, sg: V.R() * 9, sv: (V.R() - .5) * .6, hal: .15 }); } for (let i = 0; i < 14; i++) H.be({ x: p[0], y: p[1], z: p[2], vx: 7 + V.R() * 7, vy: 1.4 + V.R() * 3, vz: (V.R() - .5) * 3, m: .035 + V.R() * .03, e: .45 + V.R() * .3, sz: [1, .72, .25], a: 1, f: 3, g: 5, le: 1.2 }); H.be({ x: p[0] + .5, y: p[1] + .1, z: p[2], vx: 0, vy: 0, vz: 0, m: 1.7, e: .16, sz: [1, .78, .35], a: 1, f: 7, g: 0, be: 0, hal: .3 }); }
}
JEL.zsuri = { suly: 1.2, kozel: 0.95, cim: "Zsűrihajó, rajtágyú", oszt: Zsurihajo, tilos: ["kajakosok", "kalozok", "banan"] };
/* ---- 5. Gumicsónak: bójafogó rúddal átteszi a hármas bóját ---- */
const RENDEZO = [{ haj: "#2c211a", polo: "#ec641a", ujj: 2, nadrag: "#22282f", hosszu: true, cipo: "#14171b", sapka: "#6b7480", melleny: "#23292f", nagy: 1.12 }, { haj: "#5a4030", polo: "#ec641a", ujj: 2, nadrag: "#22282f", hosszu: true, cipo: "#14171b", sapka: "#6b7480", melleny: "#23292f", szakall: "#5a4030", nagy: 1.12 }];
class Bojatolas extends Jelenet {
  constructor(V) { super(V); this.b = V.boK; if (!this.b || this.b.viszik) { this.nemjo = true; return; } this.m = new Motoros(V, "rib", { x: V.fel + 6, z: -13.4, th: Math.PI, v: 9, tat: 2.8, hsz: .56, szel: .66, wn: .8, emel: .16, kz: 1 }); const L = V.xf - V.xa, u = (this.b.x - V.xa) / L; this.uj = this.b.x + (u > .47 ? -1 : u < .36 ? 1 : -1) * V.v(9, 13); this.uj = clamp(this.uj, V.xa + 24, V.xf - 26); if (this.uj > this.b.x) this.uj = this.b.x - 9; this.em_ = 0; this.sw = 0; this.swv = 0; this.u = 0; }
  /* a hátszélsáv szabad-e az átkeléshez */
  szabad(x) { return this.V.hajok.every((h) => h.kulso || h.z > -3.4 || (h.x - x > 24 || h.x - x < -9)); }
  megszakit() { this.b.viszik = false; this.vege(); }
  lep(dt) {
    const V = this.V, t = V.t, H = V.hab, m = this.m, b = this.b, REL = 4.72; const d = m.x - (b.x + REL); let vk; if (this.sz === 0) { if (this.u === 0) { const hat = d - 21; vk = Math.min(9, Math.sqrt(Math.max(0, 2 * 1.6 * hat))); if (hat < 6 && this.szabad(m.x - 12)) this.u = 1; } else vk = Math.min(6.2, Math.sqrt(Math.max(0, 2 * 1.1 * (d - .15)))); } else if (this.sz === 1) vk = 0; else if (this.sz === 2) vk = this.k > 1.0 ? Math.min(1.7, Math.sqrt(Math.max(.0, .9 * (b.x - this.uj)))) : 0; else if (this.sz === 3) vk = this.k > 2.4 ? -1.4 : 0; else if (this.u === 1) { vk = .5; if (this.k > 1.2 && this.szabad(m.x - 11)) this.u = 2; } else vk = m.z < -11 ? 9.5 : 6.4; const zc = this.sz === 0 && this.u === 0 || this.sz === 4 && this.u === 2 ? -13.4 : b.viszik || this.sz ? m.z : b.z, thc = Math.PI + clamp((zc - m.z) * .16, -.62, .62) * sima(.6, 2.5, m.v); m.th = kozelit(m.th, thc, 2.2, dt); if (this.sz === 0 && this.u === 1 && m.v < 2.5) m.z = kozelit(m.z, b.z, 1.2, dt);
    const M = m.lep(dt, vk, this.sz === 4 ? .6 : this.sz === 0 ? 5 : 2, { pit: -this.em_ * .045 }); if (this.sz < 2) this.rel = clamp(m.x - b.x, 4.2, 5.2); this.x = m.x; this.z = m.z; if (m.z > -4.5) V.veszelyek.push({ x: m.x - 2, z: m.z, r: 4.6 });
    /* a rúd: két kézben, a kampó a bója fülében */ const kampo = this.sz === 1 ? sima(.2, 1.4, this.k) : this.sz === 2 ? 1 : this.sz === 3 ? 1 - sima(.9, 1.6, this.k) : 0, hy = 1.50, hx = 1.62, fej = [lerp(3.6, this.rel, kampo), lerp(2.9, 2.74 + this.em_ * .72, kampo), 0]; if (this.em_ > 0) fej[0] = lerp(this.rel, this.rel - .36, this.em_); const ir = egys([fej[0] - hx, fej[1] - hy, 0]), rud = Math.hypot(fej[0] - hx, fej[1] - hy) * (1 - .0) , tip = [hx + ir[0] * rud, hy + ir[1] * rud, 0];
    const megy = m.v > 3 && (this.sz === 0 || this.sz === 4); { const elt = megy ? 0 : 1; if (elt > .3) V.mo.test(V.M.horog, M4.lanc(M, M4.tol(hx, hy, 0), M4.fz(Math.atan2(ir[1], ir[0])), M4.nagy(rud / 2.57, 1, 1)), {}); }
    if (this.sz === 1 && this.k > 1.7) { this.kov(2); b.viszik = true; this.ax = b.x; } if (this.sz === 2) { this.em_ = kozelit(this.em_, 1, 1.6, dt); if (this.k > 2 && b.x < this.uj + .15) this.kov(3); } if (this.sz === 3) { this.em_ = kozelitLin(this.em_, 0, dt / .9); if (this.em_ <= 0 && b.viszik && this.k > .9) { b.viszik = false; b.va = 1.2; H.csobban(b.x, b.z, .8, { n: 26 }); } if (this.k > 6.4) { this.kov(4); this.u = 1; } }
    if (b.viszik) { const p = M4.pont(M, tip); this.swv += (-this.sw * 5.5 - this.swv * .8 + (this.elv == null ? 0 : (m.v - this.elv) / Math.max(dt, .01) * .25)) * dt; this.elv = m.v; this.sw += this.swv * dt; const a = this.sw + .10 * this.em_ + Math.sin(t * 2.1) * .03, h = 2.70; b.x = p[0] + Math.sin(a) * h; b.y = Math.max(-.02, p[1] - Math.cos(a) * h); b.a = a; b.b = Math.sin(t * 1.7) * .05; if (b.y > .08) for (let i = 0; i < 2; i++) if (V.R() < dt * lerp(70, 14, sima(0, 6, this.k))) { const q = V.R() * TAU; H.be({ x: b.x + Math.cos(q) * .75, y: b.y - .2, z: b.z + Math.sin(q) * .75, vx: 0, vy: -.3, vz: 0, m: .04 + V.R() * .05, e: .8, sz: [.92, .97, 1], a: .85, f: 0 }); } if (V.R() < dt * 5) H.folt(b.x + (V.R() - .5) * 1.4, b.z + V.R() * .5, .2, .4, .9, .6); }
    /* emberek */ const ero = this.em_; { let P; const y = .42; if (megy) P = ules(.95, .62, .12, .1, .40, { kJ: { c: [1.25, .82, .75], p: [-.2, -.8, 1] }, kB: { c: [1.2, .95, -.55], p: [-.2, -.8, -1] }, nez: [14, 2, 0] }); else { const g = (q) => [hx + ir[0] * q, hy + ir[1] * q, 0]; P = allas(1.34, y, 0, .0, { m: .84 - ero * .03, sz: .26, dol: -.05 - ero * .12, hajl: .16 - ero * .08, kJ: { c: g(.42), p: [-.2, -1, .7] }, kB: { c: g(.02), p: [-.5, -1, -.6] }, nez: [6, 2.4 + ero, 0] }); if (this.sz === 3 && this.k > 2.6 || this.sz === 4 && this.k < 1.4) { P.kJ = integetoKar(Math.sin(t * 7)); P.kB = { c: g(-.2), p: [-.5, -1, -.6] }; P.nez = [2, 2, 25]; } } this.ember("rend1", RENDEZO[0], M, P, dt); }
    this.ember("rend2", RENDEZO[1], M, megy ? ules(-1.15, .67, 0, 0, .42, { kJ: { c: [-.55, 1.10, .13], p: [-.3, -.8, .6] }, kB: { c: [-.55, 1.10, -.13], p: [-.3, -.8, -.6] }, nez: [14, 2, 0], hajl: .12 }) : allas(-.98, .42, 0, 0, { m: .86, sz: .24, dol: .08, hajl: .14, kJ: { c: [-.52, 1.14, .13], p: [-.4, -.9, .6] }, kB: { c: [-.52, 1.14, -.13], p: [-.4, -.9, -.6] }, nez: [6, 2.5, 0] }), dt);
    if (this.sz === 0 && d < .7 && m.v < .3) this.kov(1); if (this.sz === 4 && (m.x < -V.fel - 7 || this.k > 40)) this.vege();
  }
}
JEL.rib = { suly: 1.1, kozel: 1.25, cim: "Bójaáthelyezés", oszt: Bojatolas, tilos: ["periszkop", "szorny", "mentes", "gozos", "sub", "komp"] };
/* ---- 7. Léghajó: lassan úszik a mezőny fölött ---- */
class Leghajo extends Jelenet {
  constructor(V) { super(V); this.ir = V.R() < .5 ? 1 : -1; this.x = -this.ir * (V.fel + 10); this.z = -15.5; this.y = 9.3; this.ky = 5.6; this.f = 0; }
  lep(dt) {
    const V = this.V, t = V.t, H = V.hab; this.x += this.ir * 2.9 * dt; this.f += dt * 26; const M = this.M = M4.lanc(M4.tol(this.x, this.y + Math.sin(t * .33) * .35, this.z), M4.fy((this.ir > 0 ? -.36 : Math.PI + .36) + Math.sin(t * .21) * .08), M4.fz(.045 + Math.sin(t * .37) * .03), M4.fx(Math.sin(t * .29) * .03)); V.mo.test(V.M.leghajo, M, {}); for (const n of ["propJ", "propB"]) { const p = V.M.leghajo.p[n]; V.mo.korong(M4.lanc(M, M4.tol(p[0] + .10, p[1], p[2]), M4.fz(Math.PI / 2)), .92, 3, this.f * (n === "propJ" ? 1 : -1), .85, [.22, .23, .25], [.9, .75, .1]); }
    if (t % 1.6 < .1) { const p = M4.pont(M, [0, -2.72, 0]); H.feny(p[0], p[1], p[2], 1.0, [1, .3, .2], .9); } { const p = M4.pont(M, [7.05, .78, 0]), q = Math.pow(.5 + .5 * Math.sin(t * .8), 8); if (q > .05) { H.feny(p[0], p[1], p[2] + 1.2, 1.1, [1, .9, .65], q * .55); H.feny(p[0], p[1], p[2] + 1.2, .28, [1, 1, .95], q); } } if (Math.abs(this.x) > V.fel + 11 && this.k > 5) this.vege();
  }
}
JEL.leghajo = { suly: 1, kozel: 0.72, cim: "Léghajó", oszt: Leghajo, tilos: ["vihar", "mentes", "hoballon", "repulo"] };
/* ---- 8. Repülő négy kondenzcsíkkal ---- */
const VS_CSIK = GL_FEJ + GL_KOZOS + `layout(location=0) in vec4 p; layout(location=1) in vec4 q; out vec4 vQ; void main() { vQ = q; vec4 w = vec4(p.xyz, 1.); gl_Position = (uVi.z > .5 ? uTVP : uVP) * w; }   /* q: keresztben -1..1, út, kor 0..1, erő */`;
const FS_CSIK = GL_FEJ + GL_KOZOS + GL_TM + `in vec4 vQ; uniform sampler2D uHul; out vec4 o; void main() { float u = vQ.y, v = vQ.x, k = vQ.z; float n = texture(uHul, vec2(u * .16, v * .10 + .2)).b, n2 = texture(uHul, vec2(u * .47, v * .26 + .6)).b; float s = v + (n - .5) * 1.5 * (.3 + k); float a = exp(-s * s * mix(4.5, 2.4, k)) * smoothstep(.18, .62, n * .55 + n2 * .45 + .28 - k * .22) * smoothstep(1., .55, k) * smoothstep(0., .012, k) * vQ.w; vec3 c = uFel.rgb * 1.3 + uNap.rgb * (.42 + .22 * n2); o = vec4(kep(c), 1.) * a * .72; }`;
class Repulo extends Jelenet {
  constructor(V) { super(V); const mo = V.mo, gl = mo.gl; if (!mo.P.csik) mo.prog("csik", VS_CSIK, FS_CSIK); this.z = -16; this.s = 0; this.u = []; this.A = new Float32Array(4 * 150 * 6 * 8); const q = V._csikv || (V._csikv = mo.vao([[this.A, [[0, 4, gl.FLOAT, false, 32, 0], [1, 4, gl.FLOAT, false, 32, 16]], true]])); this.v_ = q.v; this.B = q.B[0]; this.n = 0; this.nagy = .62; }
  ut(s) { const V = this.V, u = s / (V.fel * 1.75), x = -V.fel - 7 + s, y = 5.6 + 6.6 * Math.pow(u, 2.3), dy = 6.6 * 2.3 * Math.pow(u, 1.3) / (V.fel * 1.75); return [x, y, dy]; }
  lep(dt) {
    const V = this.V, t = V.t, E = 11, g = this.nagy; this.s += dt * 12.5; const [x, y, dy] = this.ut(this.s), a = Math.atan(dy); this.x = x; this.ky = y - 4; this.M = M4.lanc(M4.tol(x, y, this.z), M4.fz(a + .03), M4.fy(-.42), M4.fx(-.22 + Math.sin(t * .8) * .04), M4.nagy(g)); if (y < 14) { V.mo.test(V.M.repulo, this.M, {}); const q = Math.pow(.5 + .5 * Math.sin(t * 1.9), 10); if (q > .05) { const p = M4.pont(this.M, [4.2, .1, .1]); V.hab.feny(p[0], p[1], p[2] + .2, 1.1, [1, .9, .65], q); V.hab.feny(p[0], p[1], p[2] + .2, .3, [1, 1, 1], q); } if (t % 1.1 < .07) { const p = M4.pont(this.M, [-1, .15, 4.3]); V.hab.feny(p[0], p[1], p[2], .5, [1, .3, .25], 1); }
      this.u.push({ t, P: ["hmJ1", "hmJ2", "hmB1", "hmB2"].map((n) => { const e = V.M.repulo.p[n], p = M4.pont(this.M, [e[0] - 1.2, e[1], e[2]]); return p; }), s: this.s }); }
    while (this.u.length && t - this.u[0].t > E) this.u.shift(); if (!this.u.length) { this.vege(); return; } const U = this.u, l = Math.max(1, Math.ceil(U.length / 140)); let k = 0; const A = this.A; for (let j = 0; j < 4; j++) { let el = null; for (let i = 0; i < U.length; i += (i + l < U.length || i === U.length - 1) ? l : U.length - 1 - i) { const p = U[i], n = U[Math.min(U.length - 1, i + 1)], m = U[Math.max(0, i - 1)], kor = (t - p.t) / E, w = .10 + .44 * kor, dx = n.P[j][0] - m.P[j][0], dyy = n.P[j][1] - m.P[j][1], h = Math.hypot(dx, dyy) || 1, nx = -dyy / h * w, ny = dx / h * w, X = p.P[j][0] - kor * 1.6, Y = p.P[j][1] + (j - 1.5) * .10 * kor; const S = [[X - nx, Y - ny, this.z, 1, -1, p.s + j * 13, kor, 1], [X + nx, Y + ny, this.z, 1, 1, p.s + j * 13, kor, 1]]; if (el && k + 6 <= A.length / 8) for (const c of [el[0], el[1], S[1], el[0], S[1], S[0]]) { A.set(c, k * 8); k++; } el = S; if (i === U.length - 1) break; } }
    this.n = k; V.mo.eg.push((mo, tukor) => { if (tukor) return; const gl = mo.gl, P = mo.P.csik; gl.useProgram(P.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.bindBuffer(gl.ARRAY_BUFFER, this.B); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.A, 0, this.n * 8); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mo.tex.hul); gl.uniform1i(P.u.uHul, 0); gl.bindVertexArray(this.v_); gl.drawArrays(gl.TRIANGLES, 0, this.n); gl.depthMask(true); gl.disable(gl.BLEND); });
  }
}
JEL.repulo = { suly: 1, kozel: 0.62, cim: "Repülőgép", oszt: Repulo, tilos: ["vihar", "leghajo"] };
/* ---- 9. Sirályok: csapkodva és siklva szállnak, egyikük leszáll egy bójára ---- */
class Siraly {
  constructor(V, o) { Object.assign(this, { x: 0, y: 8, z: 0, vx: 6, vy: 0, vz: 0, nagy: 1.75, ph: V.R() * 9, f: V.R() * 6, am: 1, csuk: 0, lab: 0, hossz: 0, y0: 8 }, o); this.V = V; this.R = ujR(); this.kv = V.v(1, 3); this.siklik = false; this.yaw = this.vx > 0 ? 0 : Math.PI; this.do = 0; }
  szarny(dt, cel, seb, fuv = 0) {   /* cel: csapás nagysága 0..1; csuk: összecsukva */
    const K = this.V.M.siraly, R = this.R; this.am = kozelit(this.am, cel, 4, dt); this.f += dt * seb; const s = Math.sin(this.f), s2 = Math.sin(this.f - 1.0), a = .16 + fuv * .45 + this.am * .62 * s, b = -.20 + fuv * .1 + this.am * (.42 * s2 - .12), c = this.csuk; for (const o of [1, -1]) {   /* összecsukva: a kar rövidül és a test oldalára simul, a hegye a farok fölé ér */
      const j = o > 0 ? "J" : "B", e = K.r["to" + j].f, F = c < .001 ? M4.fx(-o * a) : M4.lanc(M4.tol(.03 * c, -.012 * c, o * .030 * c), M4.fx(lerp(-o * a, o * .92, c)), M4.fy(-o * 1.52 * c)); reszforgat(R, K, "to" + j, c < .001 ? F : M4.szor(F, M4.nagy(1 - .46 * c, 1, 1 - .42 * c))); const Q = M4.lanc(M4.tol(e[0], e[1], e[2]), F, M4.tol(-e[0], -e[1], -e[2]), M4.tol(0, 0, -o * .124 * c)); reszforgat(R, K, "veg" + j, M4.lanc(M4.tol(-.012 * c, .010 * c, 0), M4.fz(.62 * c), M4.fy(-o * .05 * c + o * (1 - c) * .10 * this.am * Math.max(0, s)), M4.fx(-o * b * (1 - c) + o * .03 * c), M4.nagy(1 - .44 * c, 1, 1 - .10 * c)), Q); } reszforgat(R, K, "lab", M4.lanc(M4.fz(lerp(-1.2, 0, this.lab) - (this.dolt || 0)), M4.nagy(Math.max(.02, sima(0, .5, this.lab)))));
  }
  rajz(dol = 0) { this.dolt = this.lab > .9 ? dol : 0; const V = this.V, M = this.M = M4.lanc(M4.tol(this.x, this.y, this.z), M4.fy(this.yaw), M4.fz(dol), M4.fx(this.do), M4.nagy(this.nagy)); V.mo.test(V.M.siraly, M, { R: this.R }); }
  repul(dt) {   /* szabad repülés */
    const V = this.V, t = V.t + this.ph; this.kv -= dt; if (this.kv < 0) { this.siklik = !this.siklik; this.kv = this.siklik ? V.v(1, 2.4) : V.v(1.2, 3); } const yc = this.y0 + Math.sin(t * .43) * 1.1 + Math.sin(t * .23) * .7; this.vy = kozelit(this.vy, clamp((yc - this.y) * .8, -1.3, 1.3), 1.4, dt); this.vz = Math.sin(t * .31) * .9; const vk = this.szel * (1 + .12 * Math.sin(t * .5)); this.vx = kozelit(this.vx, vk, .8, dt); this.x += this.vx * dt; this.z += this.vz * dt; const bob = this.am * .10 * -Math.cos(this.f); this.y += this.vy * dt + bob * dt * 3; this.yaw = (this.vx > 0 ? 0 : Math.PI) - Math.atan2(this.vz, Math.abs(this.vx)) * Math.sign(this.vx) * .9; this.do = kozelit(this.do, Math.cos(t * .31) * .30, 1.5, dt); this.szarny(dt, this.siklik ? .06 : 1, 15.5); this.rajz(clamp(this.vy * .16, -.25, .3) + (this.siklik ? -.03 : .05)); }
}
class SiralyRaj extends Jelenet {
  constructor(V) {
    super(V); const ir = V.R() < .5 ? 1 : -1, n = V.telefon ? 2 : 4; this.S = []; for (let i = 0; i < n; i++) this.S.push(new Siraly(V, { x: -ir * (V.fel + 4 + i * 4.2 + V.R() * 2), y: 7.2 + V.R() * 2.6 - i * .2, y0: 7.2 + V.R() * 2.6, z: -5 + i * 2.6, szel: ir * V.v(5.6, 6.6), vx: ir * 6 })); const B = [V.boF, V.boK].filter((b) => !b.viszik); this.boja = B[Math.floor(V.R() * B.length)]; this.l = this.S[0]; this.ir = ir; this.all = "jon"; this.x = this.l.x;
  }
  teto() { const b = this.boja; return M4.pont(b.M || M4.tol(b.x, b.y, b.z), [.05, b === this.V.boF ? 2.80 : 2.60, .0]); }
  lep(dt) {
    const V = this.V, l = this.l, t = V.t; this.x = l.x; this.z = l.z; this.ky = l.y - 3.2; for (const s of this.S) if (s !== l || this.all === "el") s.repul(dt); this.S = this.S.filter((s) => s === l || Math.abs(s.x) < V.fel + 26); const b = this.boja; if (this.all !== "el") { const T = this.teto(), lab = .295 * l.nagy, cy = T[1] + .168 * l.nagy - .02;
      if (this.all === "jon") { const d = T[0] - l.x; l.y0 = 7; if (Math.abs(d) > 15) l.repul(dt); else { this.all = "le"; this.k0 = 0; this.p0 = [l.x, l.y, l.z]; this.v0 = [l.vx, l.vy, l.vz]; } }
      if (this.all === "le") { const T0 = 3.3; this.k0 += dt; const u = clamp(this.k0 / T0), h2 = u * u, h3 = h2 * u, H = [2 * h3 - 3 * h2 + 1, h3 - 2 * h2 + u, -2 * h3 + 3 * h2, h3 - h2], v1 = [this.ir * .5, -1.5, 0], cel = [T[0], cy, T[2]], el = [l.x, l.y, l.z]; const q = [0, 1, 2].map((i) => H[0] * this.p0[i] + H[1] * T0 * this.v0[i] + H[2] * cel[i] + H[3] * T0 * v1[i]); l.x = q[0]; l.y = q[1] + Math.sin(u * Math.PI) * .25; l.z = q[2]; l.do = kozelit(l.do, 0, 2, dt); l.yaw = kozelit(l.yaw, this.ir > 0 ? 0 : Math.PI, 3, dt); const fek = sima(.55, .9, u); l.lab = sima(.45, .75, u); l.szarny(dt, u < .5 ? .12 : .85, lerp(12, 21, fek), fek * .8); l.rajz(fek * .75 * (1 - sima(.93, 1, u)) - .05); void el; if (u >= 1) { this.all = "ul"; this.k0 = 0; this.ulig = V.v(9, 15); } }
      else if (this.all === "ul") { this.k0 += dt; l.csuk = sima(.15, 1.1, this.k0); l.lab = 1; l.x = T[0]; l.y = cy; l.z = T[2]; const nz = Math.sin(t * .6) > .4 ? .55 : Math.sin(t * .37) < -.6 ? -.7 : 0; l.yaw = kozelit(l.yaw, (this.ir > 0 ? 0 : Math.PI) + nz * this.ir * -1, 2.4, dt); l.do = 0; l.szarny(dt, 0, 0, .55 * (1 - l.csuk)); l.rajz(.06 + .20 * l.csuk + Math.sin(t * 1.3) * .015); if (this.k0 > this.ulig || b.viszik) { this.all = "fel"; this.k0 = 0; l.szel = this.ir * 6; } }
      else if (this.all === "fel") { this.k0 += dt; l.csuk = 1 - sima(0, .35, this.k0); if (this.k0 < .4) { l.x = T[0]; l.y = cy - Math.sin(this.k0 / .4 * Math.PI) * .10; l.szarny(dt, .4, 12, .7); l.rajz(.25); } else { l.csuk = 0; l.lab = 1 - sima(.6, 1.4, this.k0); l.vx = kozelit(l.vx * (this.k0 < .45 ? .1 : 1), this.ir * 5, 1.3, dt); l.vy = kozelit(l.vy || 0, 2.3, 2.5, dt); l.x += l.vx * dt; l.y += l.vy * dt; l.yaw = kozelit(l.yaw, this.ir > 0 ? 0 : Math.PI, 3, dt); l.szarny(dt, 1, 19, .1); l.rajz(.35); if (this.k0 > 2.4) { this.all = "el"; l.y0 = V.v(8, 10); l.lab = 0; } } } }
    else if (Math.abs(l.x) > V.fel + 6 && this.S.every((s) => Math.abs(s.x) > V.fel + 5)) this.vege();
  }
}
JEL.siralyok = { suly: 1.6, kozel: 1.5, cim: "Sirályok", oszt: SiralyRaj, tilos: [] };
/* ================= A ZEPHYR MEGÁLL, BALÁZS INTEGET: a 10. képsor szerint ================= */
class ZephyrInt extends Jelenet {
  constructor(V) { super(V); const z = this.b = V.zephyr, f = V.fel * .62; if (!z || z.kulso || z.man || z.fazis !== "fel" || z.x < -f || z.x > f * .75 || Math.sin(z.th) < .2 || z.z > 6.6 || !V.hely(z, 30, 13)) { this.nemjo = true; return; } this.q = z.oldal(); this.th0 = z.th; z.kulso = (b, dt) => this.mozog(b, dt); this.laza = 0; this.x = z.x; }
  megszakit() { this.vege(); }
  vege() { const z = this.b; z.kulso = null; z.int = 0; z.intesul = false; z.atul = false; z.laza = 0; z.lassit = 1; super.vege(); }
  mozog(b, dt) {   /* a szélnek fordul, elfogy a lendülete, majd újra gyorsít; közben a versenymezőny kikerüli */
    const V = this.V, all = this.sz >= 1 && this.sz < 5, thc = this.q * (all ? .56 : .73); const t0 = b.th; b.th = kozelit(b.th, thc + .02 * Math.sin(V.t * .5), all ? .55 : .8, dt); b.v = kozelit(b.v, all ? .16 : this.sz === 0 ? 1.4 : V.polar(b), all ? .62 : .45, dt); b.x += Math.cos(b.th) * b.v * dt; b.z += clamp(4.2 - b.z, -.3, .3) * dt * .5; b.w = szogkul(b.th, t0) / Math.max(dt, .001); b.vzk = 0; b.kor = kozelit(b.kor, clamp(b.w * 1.9 + (all ? .15 * Math.sin(V.t * .6) : 0), -1, 1), 4, dt); b.spiFel = false; b.fockFel = true; b.laza = kozelit(b.laza || 0, all && this.sz < 4 ? 1 : 0, this.sz >= 4 ? 1.6 : 1.3, dt);
  }
  lep(dt) {
    const V = this.V, z = this.b; this.x = z.x; this.z = z.z; void dt;
    if (this.sz === 0) this.kov(1); else if (this.sz === 1) { if (this.k > 2.6) { z.int = 1; } if (this.k > 4.2) this.kov(2); } else if (this.sz === 2) { z.int = 2; if (this.k > 4.8) this.kov(3); } else if (this.sz === 3) { z.int = 3; if (this.k > 3.6) this.kov(4); } else if (this.sz === 4) { z.int = this.k < .7 ? 1 : 0; z.atul = true; if (this.k > 2.0) this.kov(5); } else if (this.sz === 5) { z.intesul = this.k > .8 && this.k < 6.2; z.atul = this.k < 7; if (this.k > 7.5 || z.x > V.xf - 12) this.vege(); }
    if (this.kesz) return; if ((this.sz === 2 || this.sz === 3) && z.fejhely) { const k = this.sz === 2 ? this.k : 4.8 + this.k, a = sima(.35, .7, k) * (1 - sima(7.9, 8.3, k)); V.buborek(["Szia! Balázs vagyok,", "várlak a Zephyrben! ♥"], z.fejhely[0], z.fejhely[1] + .55, z.fejhely[2], a); }
  }
}
JEL.zephyr = { suly: 2.2, kozel: 1.0, cim: "Balázs integet", oszt: ZephyrInt, tilos: ["szorny", "vihar", "mentes"] };
/* ================= INDÍTÁS: egyetlen élő vászon, amely mindig ott fut, ahol éppen látszik ================= */
const nappal = (v, o = {}) => { const L = v.L || (v.L = (() => { const q = [-.52, .62, .58], l = Math.hypot(...q); return q.map((x) => x / l); })()); return Object.assign({ L, nap: [1.75, 1.62, 1.38], fel: [.24, .33, .46], al: [.07, .12, .17], hor: [.066, .155, .275], zen: [.016, .05, .115], viz: [.0036, .0245, .044], cs: [-.18, .38, -.9, 5], t: v.t % 3600, exp: .62, szel: v.szel, arny: .92, hullam: .3, csx: v.csx || 0, csw: 46, halv: .56, vizTeto: 64, lokes: [v.lok.x, v.lok.z, v.lok.r, v.lok.e], ...(v.fenyek ? v.fenyek() : {}) }, o); };
/* A színhely (vászonhely) magasságához igazodó kamera: 130 képpontos sávban 7,3 képpont egy méter */
const kamerahoz = (h) => { const k = h / 130; return { S: 7.3 * k, alap: 22 * k + (h < 90 ? 1 : 0), teto: 64 * k + (h < 90 ? 3 : 0) }; };
class MiniVerseny {
  /* helyek: [{ el: a régi vászon helye, lathat: () => igaz, ha éppen látszik, osztaly }] ; o: { alap: a mappa címe, csendes: csökkentett mozgás } */
  constructor(helyek, o) { this.helyek = helyek; this.o = o; this.c = document.createElement("canvas"); this.c.setAttribute("aria-hidden", "true"); this.hely = null; this.fut = false; this.idok = []; this.min = 0; this.elo = 0; }
  async betolt() {
    const u = this.o.alap, q = this.o.v ? "?v=" + this.o.v : "", be = async () => { if (typeof DecompressionStream !== "undefined") { try { const r = await fetch(u + "modellek.bin.gz" + q); if (r.ok) { const b = await r.arrayBuffer(), f = new Uint8Array(b, 0, 2); return f[0] === 0x1f && f[1] === 0x8b ? await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : b; } } catch (e) { void e; } } const r = await fetch(u + "modellek.bin" + q); if (!r.ok) throw new Error("modellek: " + r.status); return r.arrayBuffer(); };
    this.cs = new Csomag(await be()); this.telefon = innerWidth <= 700; const h = (this.valaszt() || {}).nagy ? this.helyek[0] : this.valaszt() || this.helyek[0]; this.meretez(h, true); this.mo = new Motor(this.c, { w: this.w, h: this.h, dpr: this.dpr, telefon: this.telefon }); this.kam(this.helyek[0]); this.v = new Verseny(this.mo, this.cs, { telefon: this.telefon }); await this.v.kesz; this.v.kezdes(); this.v.lep(1 / 60); this.koltoz(h);
    this.c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.fut = false; this.elveszett = true; }); this.c.addEventListener("webglcontextrestored", () => location.hash.includes("mv") || this.ujra && this.ujra()); return this;
  }
  valaszt() { return this.helyek.find((h) => h.lathat()); }
  meretez(h, elso) {
    const e = this.hely === h ? this.c : h.el, r = e.getBoundingClientRect(), w = Math.max(60, Math.round(r.width || innerWidth)), m = Math.max(30, Math.round(r.height || 130)), dpr = Math.min(devicePixelRatio || 1, this.telefon ? 2.5 : 2) * [1, .8, .62][this.min]; const uj = w !== this.w || m !== this.h || Math.abs(dpr - this.dpr) > .01; this.w = w; this.h = m; this.dpr = dpr; if (elso) return; if (uj) this.mo.meret(w, m, dpr); this.kam(h); if (!h.nagy) this.v.atmeretez(this.mo.fel);
  }
  /* sávban: a teljes pálya; h.nagy: nagyított nézet, amely egy hajót követ (csak a próbapulton) */
  kam(h) { h = h || this.hely || this.helyek[0]; if (h.nagy && this.v) { const c = h.nagy(this.v, this.w, this.h); this.k = { S: c.S, alap: c.alap, teto: c.teto || c.alap + 100 }; this.kx = this.kx == null || c.ugr ? c.x : lerp(this.kx, c.x, .12); this.mo.kamera(c.S, 9 * RAD, c.alap, this.kx, { mely: 200 }); return; } this.kx = null; const k = kamerahoz(this.h); this.k = k; this.mo.kamera(k.S, 9 * RAD, k.alap, 0); }
  /* a vászon átköltözik a most látszó helyre; a régi helyen az utolsó kép marad, amíg az ott eltűnik */
  koltoz(h) {
    if (this.hely === h) return; const reg = this.hely; if (reg) { const e = reg.el; try { const g = e.getContext("2d"); e.width = this.c.width; e.height = this.c.height; g.drawImage(this.c, 0, 0); } catch (q) { void q; } e.style.display = ""; }
    this.meretez(h); this.hely = h; const e = h.el; this.c.className = e.className; this.c.style.cssText = h.stilus || ""; e.parentNode.insertBefore(this.c, e.nextSibling); e.style.display = "none"; this.rajzol();
  }
  rajzol() { const m = this.mo; if (this.hely && this.hely.nagy) this.kam(); m.kepkocka(nappal(this.v, { vizTeto: this.k.teto, csw: this.v.fel * .42, csx: -this.v.fel * .12 })); }
  indul() { if (this.fut || this.elveszett) return; this.fut = true; this.elo = 0; const lep = (t) => { if (!this.fut) return; this.raf = requestAnimationFrame(lep); if (document.hidden) { this.elo = 0; return; } const h = this.valaszt(); if (!h) { this.elo = 0; return; } if (h !== this.hely) this.koltoz(h); if (!this.elo) { this.elo = t; return; } const kell = this.telefon || this.min > 1 ? 30 : 6; const d = t - this.elo; if (d < kell - 2) return; this.elo = t; if (!(this.sz = ((this.sz || 0) + 1) % 40)) this.meretez(h); this.v.lep(Math.min(.05, d / 1000)); this.rajzol(); this.merleg(d); }; this.raf = requestAnimationFrame(lep); }
  all() { this.fut = false; cancelAnimationFrame(this.raf); }
  /* ha a gép nem bírja, kisebb felbontással folytatja */
  merleg(d) { const I = this.idok; I.push(d); if (I.length >= 90) { I.sort((a, b) => a - b); const k = I[60]; I.length = 0; if (k > (this.telefon ? 46 : 30) && this.min < 2) { this.min++; this.meretez(this.hely); } } }
}
/* Az oldal ezt hívja: indit([{el, lathat}…], {alap}) */
async function indit(helyek, o = {}) { const m = new MiniVerseny(helyek, o); await m.betolt(); if (o.csendes) { for (let i = 0; i < 60; i++) m.v.lep(1 / 30); m.rajzol(); } else m.indul(); return m; }
export { Motor, Csomag, M4, hex, vel, clamp, lerp, sima, TAU, RAD, Vaszon, groszAlak, fockAlak, spiAlak, groszKep, fockKep, spiKep, szamKep, hullamJel, vlap, Emberek, m3, REG, Hajo, Zephyr, Boja, Hab, Verseny, FED, nappal, MiniVerseny, indit, JEL };
