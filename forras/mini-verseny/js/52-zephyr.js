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
    const V = this.V, t = V.t, q = this.oldal(), aa = Math.abs(szogkul(this.sze, 0)); if (this.ql == null) this.ql = q; if (this.ql !== q && (!this.man || this.man.k > .35) && !this.int) this.ql = q; const p = this.int, o = this.ql;
    this.rudsz = kozelit(this.rudsz || 0, clamp(this.kor * .6 - o * .16, -.55, .55), 3.5, dt); const rv = [-3.83 + Math.cos(this.rudsz) * 1.3, 1.14, -Math.sin(this.rudsz) * 1.3]; let P;
    if (!p) {   /* ül a szél felőli padon, keze a rúdon */
      const x = -3.0, z = o * .62, w = Math.sin(t * .9) * .02, hat = aa > 1.8; P = { h: [x, .945, z], yaw: o * .45 + w, dol: -.08, hajl: .2 + w, old: -this.heel * .5, kJ: null, kB: null, lJ: { c: [x + .42, .55, z - o * .36 + .1], p: [.6, 1, -o * .4] }, lB: { c: [x + .30, .55, z - o * .42 - .08], p: [.6, 1, -o * .4] }, nez: hat ? [8, 6, 1] : [12, 4.6, o * 2], seb: 5, sebh: 4 };
      const tolv = { c: rv, p: [-.5, -.8, o * .3] }, sz = { c: [x + .34, 1.18, z + o * .02], p: [-.4, -.8, o * .5] }; if (o > 0) { P.kB = tolv; P.kJ = sz; } else { P.kJ = tolv; P.kB = sz; }
      if (this.intesul || this.atul) {   /* a túloldali padon, a néző felé fordulva ül; egyik keze a rúdon, a másikkal integet */
        const k = this.kepernyo(), f = Math.sin(t * 7.2), xx = -2.98, zz = -.60 * k; P.h = [xx, .945, zz]; P.yaw = -k * (Math.PI / 2 - .22); P.old = this.heel * 0; P.csav = 0; P.hajl = .12; P.lJ = { c: [xx - .13 * k, .55, zz + .46 * k], p: [.1, 1, k * .7] }; P.lB = { c: [xx + .13 * k, .55, zz + .46 * k], p: [.1, 1, k * .7] }; const kar = { d1: [.20, .50, -k], d2: [.14, 1, -k * (.18 + f * .5)], t: -.25 * k }, rud = { c: [-3.24, 1.15, -Math.sin(this.rudsz) * .6], p: [-.5, -1, k * .2] }, pih = { c: [xx + .16, 1.17, zz + .36 * k], p: [.5, -1, 0] }; if (k > 0) { P.kJ = rud; P.kB = this.intesul ? kar : pih; } else { P.kB = rud; P.kJ = this.intesul ? kar : pih; } P.nez = this.nezore(); P.seb = 6; P.sebh = 3.2; }
    } else P = this.integet(p, t);
    if (this.kulsoPoz) { const Q = this.kulsoPoz(this._t1 || (this._t1 = { k: this.b1, em: this.em, ph: 0 }), 0, dt); if (Q === true) { this.fejhely = M4.pont(this.M, V.E.csont(4).slice()); return; } if (Q) P = Q; }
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
