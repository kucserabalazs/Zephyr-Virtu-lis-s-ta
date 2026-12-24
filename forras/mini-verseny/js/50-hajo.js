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
    const mo = V.mo; this.V = V; this.o = o; this.m = V.M[o.modell || 'hajo']; this.rig = o.rig || RIG; this.nagy = o.nagy || 1; this.Mb = V.M[o.bum || 'bum']; this.Mr = V.M[o.rud || 'rud']; this.ph = o.ph || 0; this.x = 0; this.z = 0; this.y = 0; this.th = 0; this.sze = .7; this.w = 0; this.v = 2.6; this.heel = 0; this.hv = 0; this.b = 0; this.lob = 0; this.hg = 1; this.f = { g: 0, h: 1, l: 0, ro: 0, fe: 1 }; this.s = { fel: 0, ny: 0, old: 1, lb: 0 }; this.kor = 0; this.t = V.t; this.R = new Float32Array(160); for (let i = 0; i < 10; i++) this.R.set(M4.egy(), i * 16);
    this.G = new Vaszon(mo, 12, 16); this.F = new Vaszon(mo, 12, 16); this.S = new Vaszon(mo, 18, 18); this.T = new Float32Array(18).fill(1); if (o.test) { this.T.set(hex(o.test), 0); this.T.set(hex(o.csik), 3); } const v = "rgba(110,120,132,.34)";
    this.K = { g: mo.kepbol(groszKep({ szin: o.grosz, varrat: v, lec: "rgba(70,80,92,.45)", savok: o.gsav })), f: mo.kepbol(fockKep({ szin: o.fock, varrat: v, csikok: o.fcsik, szel: o.fszel })), s: o.spikep || mo.kepbol(spiKep({ savok: o.spi, kozep: o.skozep, kocka: o.skocka, varrat: "rgba(20,30,60,.28)" })), j: o.szam == null ? null : mo.kepbol(vlap(256, 256, (g, w) => { hullamJel(g, w / 2, 58, 52, o.jel); g.fillStyle = o.jel; g.textAlign = "center"; g.font = '900 74px "Saira Semi Condensed","Arial Narrow",Arial'; g.fillText("HUN-" + o.szam, w / 2, 196, w * .98); })) };
    this.tag = o.nagy ? [] : (o.letszam === 4 ? [0, 1, 2, 4] : [0, 1, 2, 3, 4]).map((i, n) => { const r = n === (o.letszam === 4 ? 3 : 4) ? { ...BEUGRO } : { ...RUHA[(i + (o.ruha || 0)) % 5], nagy: 1.05 }; if (o.polo && r.polo === "#c4202a") r.polo = o.polo; const g = new Tag(V.E.szereplo(r), n); g.ruha = r; return g; }); this.M = M4.egy(); this.gombok = [];
  }
  oldal() { return Math.sin(this.sze) >= 0 ? 1 : -1; }   /* honnan fúj: +1 jobbról (a hajó jobb oldala felől) */
  /* vitorlák: a szélirányhoz igazodnak */
  vitorla(dt) {
    const V = this.V, t = V.t, a = szogkul(this.sze, 0), aa = Math.abs(a), q = a >= 0 ? 1 : -1, lok = V.szelnel(this.x, this.z), vad = V.viharnal(this.x), man = this.man;
    const cel = -q * (aa < 1.1 ? lerp(.02, .17, clamp((aa - .25) / .45)) : lerp(.17, .60, sima(1.1, 2.6, aa))); this.b = kozelit(this.b, cel, Math.abs(cel - this.b) > 1 ? 4.2 : aa < .55 ? 2.6 : 1.7, dt);
    const ures = 1 - sima(.16, .52, aa); this.lob = kozelit(this.lob, Math.max(ures, vad * .55, this.bajos || 0), ures > this.lob ? 5 : 2.6, dt); const ht = aa < .1 ? 0 : -q * (1 - ures * .9) * (.85 + .15 * lok) * (aa > 2 ? .8 : 1); this.hg = kozelit(this.hg, ht, 5, dt); if (Math.abs(this.hg) < .02) this.hg = .02 * -q;
    /* orrvitorla: szembeszélben előrelobog, a túloldalon behúzzák */
    const f = this.f; const fc = -q * (aa < 1.2 ? .225 : lerp(.225, .95, sima(1.2, 2.5, aa))), lb = 1 - sima(.2, .62, aa); f.l = kozelit(f.l, Math.max(lb, vad * .7, this.bajos || 0, this.laza || 0, f.fe < .98 && f.fe > .05 ? .8 : 0), lb > f.l ? 6 : 1.9, dt); f.g = kozelit(f.g, aa < .3 ? fc * .25 : fc, 2.6, dt); f.h = kozelit(f.h, aa < .16 ? 0 : -q * (1 - Math.max(lb, this.laza || 0) * .8), 4.5, dt); if (Math.abs(f.h) < .02) f.h = -.02 * q; f.ro = kozelit(f.ro, lb * .55, 4, dt);
    f.fe = kozelitLin(f.fe, this.fockFel === false ? 0 : 1, dt / (this.fockFel === false ? 2.2 : 2.8));
    const s = this.s, fel = !!this.spiFel; s.fel = kozelitLin(s.fel, fel ? 1 : 0, dt / (fel ? 2.4 : 3.1)); const gub = Math.max(this.gubanc || 0, vad > .45 ? sima(.45, .9, vad) * (.5 + .5 * Math.sin(t * .9 + this.ph * 3)) * .75 : 0), nyc = fel ? sima(.72, 1, s.fel) * (1 - .82 * gub) : s.fel > .9 ? .55 : 0; s.ny = kozelitLin(s.ny, nyc, dt / (fel ? 1.7 : .9)); s.old = q; s.lb = kozelit(s.lb, clamp((man ? .12 : 0) + vad * .8 + (.5 + .5 * Math.sin(t * .37 + this.ph)) * .10 + (this.bajos || 0) * .6), 2, dt); void lok;
  }
  dolesszog(dt) { const V = this.V, a = szogkul(this.sze, 0), aa = Math.abs(a), q = a >= 0 ? 1 : -1, ero = (1 - this.lob * .92) * (.8 + .32 * V.szelnel(this.x, this.z)) * (1 + V.viharnal(this.x) * .75), alap = aa < .2 ? 0 : aa < 1.3 ? 15.5 : lerp(15.5, 3.5, sima(1.3, 2.5, aa)); const cel = -q * alap * ero * RAD + Math.sin(V.t * 1.15 + this.ph) * (.022 + (aa > 2 ? .025 : 0)) + Math.sin(V.t * .71 + this.ph * 2) * .012 + (this.dolRa || 0); const w = 2.3; this.hv += ((cel - this.heel) * w * w - this.hv * 2 * .5 * w) * dt; this.heel += this.hv * dt; }
  /* legénység: melyik fordulónál ki hova megy */
  legenyseg(dt) {
    const V = this.V, E = V.E, t = V.t, T = this.tag, q = this.oldal(), aa = Math.abs(szogkul(this.sze, 0)), le = this.s.fel > .02 || this.spiFel, n = T.length, M = this.M, hatszel = aa > 1.75, man = this.man;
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
      if (V.ujjong) P = V.ujjong(this, p, i, P);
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
  lep(dt) {   /* a mozgást a verseny adja (x, z, v, th: a hajótest iránya, sze: a szélhez mért szög); itt minden más */
    const V = this.V, t = V.t; this.vitorla(dt); this.dolesszog(dt); const e = Math.sin(t * 1.55 + this.ph) + .5 * Math.sin(t * 2.4 + this.ph * 1.7), vh = 1 + V.viharnal(this.x) * 2.2; this.y = e * .035 * vh + (this.sull || 0); this.bol = (Math.cos(t * 1.55 + this.ph) * .016 + Math.cos(t * 2.4 + this.ph * 1.7) * .009) * vh + (this.bolRa || 0);
    this.M = M4.lanc(M4.tol(this.x, this.y, this.z), M4.fy(this.th), M4.fx(this.heel), M4.fz(this.bol)); if (this.nagy !== 1) this.M = M4.szor(this.M, M4.nagy(this.nagy)); if (this.lepRa) this.lepRa(dt); else this.R.set(M4.lanc(M4.tol(-3.52, 1, 0), M4.tengely(Math.cos(8 * RAD), Math.sin(8 * RAD), 0, this.kor * 2.2), M4.tol(3.52, -1, 0)), 0);
  }
  rajz(mo) {
    const M = this.M, t = this.V.t + this.ph, r = this.rig, s = this.s, es = this.V.esti || 0, belso = es > .01 ? [.34 * es, .25 * es, .14 * es, .78] : null; mo.test(this.m, M, { T: this.T, R: this.R }); this.G.szamol(groszAlak(r.g, { b: this.b, h: this.hg, l: this.lob, t })); mo.vaszon(this.G, M, { kep: this.K.g, jel: this.K.j, jk: this.K.j ? [.37, .5, .27, .0945] : null, at: .5, belso });
    if (this.f.fe > .001 || true) { this.F.szamol(fockAlak(r.f, { ...this.f, t })); mo.vaszon(this.F, M, { kep: this.K.f, at: .5, belso }); }
    if (this.s.fel > .01) { this.S.szamol(spiAlak(r.s, { fel: this.s.fel, ny: this.s.ny, old: this.s.old, t, lb: this.s.lb })); mo.vaszon(this.S, M, { kep: this.K.s, at: .75, jel: this.K.sj, jk: this.K.sj ? this.o.sjk : null, belso }); }
    mo.test(this.Mb, M4.lanc(M, M4.tol(...r.g.nyak), M4.fy(this.b))); const rk = sima(.1, .6, Math.max(this.s.fel, this.s.ny)); if (rk > .02) mo.test(this.Mr, M4.lanc(M, M4.tol(r.g.nyak[0] + .25, 3.2, 0), M4.fy(-this.s.old * lerp(.05, 1.18, rk)), M4.fz(.02)));
  }
}
const kozelitLin = (v, cel, l) => v < cel ? Math.min(cel, v + l) : Math.max(cel, v - l);
