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
out vec3 vN, vC, vW; out vec4 vA; out float vAo, vCs; flat out int vM;
void main() { vCs = 0.; int r = uAlap + gl_InstanceID; vec4 e = texelFetch(uBon, ivec2(57, r), 0); uint m = uint(e.x) | (uint(e.y) << 16); vN = vC = vW = vec3(0.); vA = vec4(0.); vAo = 1.; vM = 0; if (((m >> rt.x) & 1u) == 0u) { gl_Position = vec4(2., 2., 2., 1.); return; }
  vec4 a = vec4(0.), b = vec4(0.), c = vec4(0.); for (int i = 0; i < 4; i++) { float w = bw[i]; if (w > 0.) { int k = int(bi[i]) * 3; a += w * texelFetch(uBon, ivec2(k, r), 0); b += w * texelFetch(uBon, ivec2(k + 1, r), 0); c += w * texelFetch(uBon, ivec2(k + 2, r), 0); } }
  vec4 q = vec4(p * 2., 1.); vec4 w = vec4(dot(a, q), dot(b, q), dot(c, q), 1.); vW = w.xyz;
#ifdef MELYSEG
  gl_Position = uAVP * w;
#else
  vN = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); vec4 pc = texelFetch(uPal, ivec2(int(rt.x), int(e.z)), 0); float t = float(rt.y) / 212.5; vC = pow(pc.rgb, vec3(2.2)) * t * (1. - .45 * e.w * step(8., float(rt.x))); vAo = ao; vCs = pc.a < .75 ? 20. + p.y * 38. : 0.; vM = e.w > .5 && rt.x > 7u ? 9 : EA[int(rt.x)]; if (rt.x == 24u && t < .3) vC = vec3(.012, .02, .03);
  vA = uAVP * w; gl_Position = (uVi.z > .5 ? uTVP : uVP) * w;
#endif
}`;
const REG = { fej: 0, torzs: 1, felkar: 2, alkar: 3, kez: 4, comb: 5, szar: 6, lab: 7, haj: 8, lofarok: 9, sapka: 10, kalap: 11, sisak: 12, szemuveg: 13, polo: 14, ujj: 15, hosszu: 16, rovid: 17, nadrag: 18, cipo: 19, melleny: 20, felfujt: 21, heveder: 22, szoknya: 23, szem: 24, plexi: 25, szakall: 26, cilinder: 27, hajteto: 28 };
class Emberek {
  constructor(mo, cs, max = 64) {
    const gl = mo.gl; this.mo = mo; this.max = max; this.cs = cs.fej.csontok; this.alakok = ["ferfi", "no", "gyerek"]; this.sor = [[], [], []]; this.adat = new Float32Array(64 * 4 * max * 3); this.pal = new Uint8Array(32 * 256 * 4); this.palN = 0; this.L = {};
    const FSE = FS_TEST.replace("uniform vec4 uKi;", "const vec4 uKi = vec4(1.); in float vCs;").replace("feny(vC *", "feny((vCs > .5 ? mix(vC, vec3(.020, .035, .10), smoothstep(-.25, .25, sin(vCs * 6.2832))) : vC) *");   /* vCs: matrózcsíkos ruha */ this.P = mo.prog("ember", VS_EMBER, FSE); this.PM = mo.prog("emberM", VS_EMBER.replace("#ifdef MELYSEG", "#if 1"), FS_MELY);
    for (const n of ["ember", "emberkis", "embermini"]) if (cs.fej[n + "_i"]) { const I = cs.fej[n + "_i"], B = cs.fej[n + "_b"]; this.L[n] = this.alakok.map((a) => { const e = cs.fej[n + "_" + a]; return { v: mo.vao([[cs.bajt(e.o, e.n * 12), [[0, 3, gl.SHORT, true, 12, 0], [1, 2, gl.UNSIGNED_BYTE, false, 12, 6, true], [2, 3, gl.BYTE, true, 12, 8], [3, 1, gl.UNSIGNED_BYTE, true, 12, 11]]], [cs.bajt(B.o, B.n), [[4, 4, gl.UNSIGNED_BYTE, false, 8, 0, true], [5, 4, gl.UNSIGNED_BYTE, true, 8, 4]]]], cs.bajt(I.o, I.n * 2)).v, n: I.n }; }); }
    const tx = (w, h, b, f, t) => { const q = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, q); gl.texStorage2D(gl.TEXTURE_2D, 1, b, w, h); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); void f; void t; return q; };
    gl.activeTexture(gl.TEXTURE0); this.tB = tx(64, max * 3, gl.RGBA32F); this.tP = tx(32, 256, gl.RGBA8); this.ny = this.alakok.map((a) => this._nyugalom(a)); this.fokep = this.L.emberkis ? "emberkis" : "ember"; this.kicsi = this.L.embermini ? "embermini" : this.fokep; mo.emberek = this;
  }
  _nyugalom(a) {   /* nyugalmi helyzet: csontfejek, hosszak, tengelyek */
    const H = this.cs.fej[a], kv = this.cs.kezv[a], o = { H, kv, sz: this.cs.szem[a] }; o.kar = [[6, 7, kv[0]], [10, 11, kv[1]]].map(([i, j, k]) => { const f = kul(H[j], H[i]), l = kul(k, H[j]), d1 = egys(f), d2 = egys(l); return { L1: hossz(f), L2: hossz(l), d1, d2, n: egys(kereszt(d1, d2)) }; });
    o.lab = [[13, 14, 15], [16, 17, 18]].map(([i, j, k]) => { const f = kul(H[j], H[i]), l = kul(H[k], H[j]), d1 = egys(f), d2 = egys(l), t = [0, 0, -1]; return { L1: hossz(f), L2: hossz(l), d1, d2, n1: meroleges(t, d1), n2: meroleges(t, d2) }; }); return o;
  }
  /* szereplő: o = {alak, bor, haj, polo, ujj:0|1|2, nadrag, hosszu, cipo, sapka, kalap, sisak, plexi, szemuveg, melleny, felfujt, heveder, szoknya, lofarok, szakall, cilinder, nagy, nedves} – a megadott színű darabok látszanak */
  szereplo(o) {
    const s = this.palN++, P = this.pal, R = REG; let m = 0; const be = (r, c) => { const h = c.replace("#", ""), i = (s * 32 + r) * 4; P[i] = parseInt(h.slice(0, 2), 16); P[i + 1] = parseInt(h.slice(2, 4), 16); P[i + 2] = parseInt(h.slice(4, 6), 16); P[i + 3] = o.csikos && (r === R.polo || r === R.ujj || r === R.hosszu) ? 0 : 255; m |= 1 << r; };
    const b = o.bor || "#d9a27e"; be(R.fej, b); be(R.kez, o.kesztyu || b); be(R.szem, "#e9ecec"); if (!o.polo) { be(R.torzs, b); be(R.felkar, b); be(R.alkar, b); } else { be(R.polo, o.polo); const u = o.ujj == null ? 1 : o.ujj, uc = o.ujjszin || o.polo; if (u > 0) be(R.ujj, uc); else be(R.felkar, b); if (u > 1) be(R.hosszu, uc); else be(R.alkar, b); if (u === 0) be(R.torzs, o.torzsszin || b); }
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
    const G = this._G, W = this._W, H = this.ny[k.a].H, s = k.nagy * (P.nagy || 1); if (!em.G || !(em.h[0] + em.h[1] + em.h[2] + em.G[0] + em.G[18] + em.G[60] + em.G[100] < 1e9)) { em.G = new Float32Array(171); for (let i = 0; i < 19; i++) em.G.set(G[i], i * 9); em.h = W[0].slice(); return; }
    const q = 1 - Math.exp(-(P.seb || 9) * dt), qh = 1 - Math.exp(-(P.sebh || 11) * dt); for (let k2 = 0; k2 < 3; k2++) em.h[k2] += (W[0][k2] - em.h[k2]) * qh; W[0] = em.h.slice(); const E = em.G;
    for (let i = 0; i < 19; i++) { const g = G[i], o = i * 9, c0 = E[o] * g[0] + E[o + 1] * g[1] + E[o + 2] * g[2]; let sl = null; if (c0 < .35) { const an = Math.acos(clamp(c0, -1, 1)), sn = Math.sin(an); if (sn > .06) { const A = Math.sin((1 - q) * an) / sn, B = Math.sin(q * an) / sn; sl = [E[o] * A + g[0] * B, E[o + 1] * A + g[1] * B, E[o + 2] * A + g[2] * B]; } else { const T = Math.tan(Math.min(1.2, q * an)); sl = [E[o] + g[3] * T, E[o + 1] + g[4] * T, E[o + 2] + g[5] * T]; } } for (let j = 0; j < 9; j++) E[o + j] += (g[j] - E[o + j]) * q; if (sl) { E[o] = sl[0]; E[o + 1] = sl[1]; E[o + 2] = sl[2]; } let x = [E[o], E[o + 1], E[o + 2]], y = [E[o + 3], E[o + 4], E[o + 5]]; if (hossz(x) < .15) x = [g[0], g[1], g[2]]; x = egys(x); y = meroleges(y, x); const z = kereszt(x, y); E.set(x, o); E.set(y, o + 3); E.set(z, o + 6); G[i] = [x[0], x[1], x[2], y[0], y[1], y[2], z[0], z[1], z[2]]; }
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
  /* az utoljára kiszámolt alak egy csontjának mátrixa a szülő rendszerében: kalap, kendő, sál ráültetéséhez */
  csontM(k, i) { const g = this._G[i], w = this._W[i], s = k.nagy; return new Float32Array([g[0] * s, g[1] * s, g[2] * s, 0, g[3] * s, g[4] * s, g[5] * s, 0, g[6] * s, g[7] * s, g[8] * s, 0, w[0], w[1], w[2], 1]); }
  csont(i) { return this._W[i]; }   /* az utoljára kiszámolt alak ízületének helye a szülő rendszerében */
  kezhely(k, q) { const N = this.ny[k.a], i = q ? 11 : 7, s = k.nagy, d = m3.v(this._G[i], kul(N.kv[q], N.H[i])), w = this._W[i]; return [w[0] + d[0] * s, w[1] + d[1] * s, w[2] + d[2] * s]; }
  rajz(mo, menet) {
    const gl = mo.gl, mely = menet === "arny", P = mely ? this.PM : this.P, u = P.u, L = this.L[menet === "kep" ? this.fokep : this.kicsi]; if (!(this.sor[0].length + this.sor[1].length + this.sor[2].length)) return;
    gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tB); if (!this.kesz) { this.kesz = true; for (let a = 0; a < 3; a++) if (this.sor[a].length) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, a * this.max, 64, this.sor[a].length, gl.RGBA, gl.FLOAT, this.adat, a * this.max * 256); }
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tP); gl.uniform1i(u.uBon, 0); if (u.uPal) gl.uniform1i(u.uPal, 1); for (let a = 0; a < 3; a++) if (this.sor[a].length) { gl.uniform1i(u.uAlap, a * this.max); gl.bindVertexArray(L[a].v); gl.drawElementsInstanced(gl.TRIANGLES, L[a].n, gl.UNSIGNED_SHORT, 0, this.sor[a].length); }
  }
}
