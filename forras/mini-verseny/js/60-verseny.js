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
  /* a második csomag (új jelenetek modelljei) megérkezett */
  masodik(cs) { for (const k of Object.keys(cs.fej)) if (cs.fej[k].vo != null) this.M[k] = this.mo.modell(cs, k); this.cs2 = cs; }
  v(a, b) { return a + this.R() * (b - a); }
  /* széllökések: a vízen sötét foltként vonulnak jobbról balra */
  szelnel(x) { const t = this.t; return .75 + .22 * Math.sin(t * .33 + x * .021) + .12 * Math.sin(t * .83 + x * .047) + .35 * this.lok.e * Math.exp(-Math.pow((x - this.lok.x) / this.lok.r, 2)); }
  viharnal(x) { const s = this.vihar; return s ? s.k * Math.exp(-Math.pow((x - s.x) / (s.w * 1.15), 2)) : 0; }
  palya() { const f = this.fel; this.xf = Math.min(f * .64, f - 18); this.xa = Math.max(-f * .68, -f + 18); this.zb = -1.9; }
  /* a pálya szakaszai: fel (élesen, fordulókkal) → fbo (felső bója) → hat (hátszél) → abo (alsó bója) */
  polar(b) { const a = Math.abs(szogkul(b.sze, 0)); return (a < .5 ? lerp(1.0, 2.55, a / .5) : a < 1.5 ? lerp(2.55, 3.55, sima(.7, 1.5, a)) : lerp(3.55, 3.15, sima(1.5, 2.7, a))) * b.vt * (.9 + .14 * this.szelnel(b.x)) * (1 + this.viharnal(b.x) * .28) * (this.telefon ? 1.25 : 1.12); }
  kezdes() {   /* kiinduló helyzet: szétszórva a pályán */
    this.palya(); this.bojak = [this.boF = new Boja(this, 'boja1', this.xf, this.zb), this.boA = new Boja(this, 'boja2', this.xa, this.zb, { zaszlo: 1 }), this.boK = new Boja(this, 'boja3', lerp(this.xa, this.xf, .47), this.zb - .5)]; const F = this.telefon ? [[1, .16], [-1, .34], [1, .74], [-1, .80]] : [[1, .10], [-1, .20], [1, .42], [-1, .52], [1, .78], [-1, .86]];
    this.hajok.forEach((b, i) => { b.vt = 1 + (((i * 37) % 11) / 11 - .5) * .07; const [ir, u] = F[i % F.length]; if (ir > 0) { b.x = lerp(-this.fel + 4, this.fel - 8, u + this.v(-.03, .03)); b.fazis = "fel"; this.ujSzakaszok(b, b.x); b.sze = b.szak[0].q * .73; b.th = b.szak[0].q * .12; b.z = b.szak[0].q > 0 ? 5.4 : 3; b.szak[0].z0 = b.z; } else { b.x = lerp(this.fel - 4, -this.fel + 8, u + this.v(-.03, .03)); b.fazis = "hat"; b.sze = 2.8; b.th = Math.PI; b.ki = this.donto(-1); b.z = b.sav = i % 4 === 1 ? -9.6 : -5.9; } b.v = this.polar(b); });
    for (let i = 0; i < 900; i++) { this.t += .05; this.hajok.forEach((b) => this.mozgat(b, .05)); }
    /* tovább, amíg az első jelenethez jó helyen van egy hajó, hogy a megnyitás után azonnal kezdődhessen */ { const n = this.foSor()[0], q = JEL[n].oszt, lat = () => this.hajok.filter((b) => Math.abs(b.x) < this.fel).length; for (let i = 0; i < 2400 && !(q.jelolt && q.jelolt(this) && lat() >= this.hajok.length - 2); i++) { if (q.jelolt) this.szereposzt(n); this.t += .05; this.hajok.forEach((b) => this.mozgat(b, .05)); } this.foUtan = this.t + .7; this.melUtan = this.t + 6; this.zephUtan = this.t + 75; } this.hajok.forEach((b) => { b.vitorlaAlap && b.vitorlaAlap(); for (let i = 0; i < 90; i++) { b.vitorla(.05); b.dolesszog(.05); } if (!b.kint) b.lep(.016); });
  }
  atmeretez(fel) {   /* az ablak szélessége változott: a pálya vele nyúlik, mindenki a helyén marad */
    const k = fel / this.fel; if (Math.abs(k - 1) < .002) return; this.fel = fel; this.palya(); for (const b of this.hajok) { b.x *= k; if (b.szak) b.szak.forEach((s) => { s.x0 *= k; s.x1 *= k; }); } this.boF.x = this.xf; this.boA.x = this.xa; this.boK.x = lerp(this.xa, this.xf, .47); this.hab.nyomok.clear(); this.hab.p.length = 0; this.jelenetek.forEach((j) => j.atmeretez && j.atmeretez(k));
  }
  ujSzakaszok(b, x0) {   /* élesen a felső bójáig: páros számú szakasz, az utolsó jobbcsapáson ér a bójához */
    b.ki = this.donto(1); const x1 = b.ki ? this.fel + 13 : this.xf + 3, L = x1 - x0; let n = L < 36 ? 1 : 2 * Math.max(1, Math.round(L / 60 + (this.R() - .5) * .5)); const s = []; let sum = 0; for (let i = 0; i < n; i++) { const w = this.v(.8, 1.25); s.push(w); sum += w; } let x = x0; b.szak = s.map((w, i) => { const q = (n - i) % 2 ? 1 : -1, h = L * w / sum, o = { q, x0: x, x1: x + h, z1: q > 0 ? (i === n - 1 ? (b.ki ? this.v(3, 5) : 4.8) : this.v(1.5, 2.4)) : this.v(6.3, 8.2) }; x += h; return o; }); b.sz = 0;
  }
  gorbe(k, tip) { return tip === "fordulo" ? sima(.1, .82, k) + .07 * Math.sin(Math.PI * sima(.62, 1, k)) : sima(.02, .98, k) * .75 + k * .25; }
  /* hol tart egy hajó a körpályán, méterben (a két bójakerülés íve egyenként 19 m) */
  get kor() { return 2 * (this.xf - this.xa - 2.5) + 38; }
  palyaut(b) { const A = this.xa + 1.5, F = this.xf - 1, H = F - A, k = b.man ? b.man.k : 1; return b.fazis === "fel" ? b.x - A : b.fazis === "fbo" ? H + 19 * k : b.fazis === "hat" ? H + 19 + F - b.x : 2 * H + 19 + 19 * k; }
  /* A hajótest iránya (th) mindig a tényleges haladás iránya: oldalra semmi nem csúszik. A szélhez mért szög (sze) ettől külön jár; ebből dolgozik a vitorla, a dőlés, a legénység és a sebesség. */
  fordulo(b, q) { b.man = { tip: "fordulo", t: 0, T: 5.8, k: 0, s0: b.sze, s1: q * .72 }; }
  /* bójakerülés: ív a mostani irányból th1-ig; a hossza akkora, hogy pontosan a z1 sávba érjen */
  iv(b, th1, sze1, z1) { const th0 = b.th, N = 80; let I = 0; for (let i = 0; i < N; i++) I -= Math.sin(th0 + (th1 - th0) * this.gorbe((i + .5) / N, "boja")) / N; const L = clamp((z1 - b.z) / (I || 1e-3), 13, 36); b.man = { tip: "boja", t: 0, k: 0, L, T: L / 3, th0, th1, s0: b.sze, s1: sze1 }; }
  /* kétszer egymás után kimehetnek a képből, de utána valaki a bóját kerüli; két bójakerülés nem jön egymás után */
  donto(ir) { const k = ir > 0 ? "kiJ" : "kiB", u = this[k] || 0, ki = u >= 2 ? false : u < 0 ? true : this.R() < .3; this[k] = ki ? Math.max(0, u) + 1 : -1; return ki; }
  /* szabad-e az ív a bója körül: a szembejövő, kintről érkező hajók az ív idején nem lesznek ott; ha igen, inkább ő is kimegy */
  fordulhat(b, ir) { const X = ir > 0 ? this.xf : this.xa; return this.hajok.every((c) => { if (c === b || c.kint || c.sull || (ir > 0 ? c.z > -6.8 : c.z < -3)) return true; const v = c.kulso ? 0 : Math.max(.6, c.v) * -ir; for (const q of [1.5, 3, 4.5, 6]) { const d = (c.x + v * q - X) * ir; if (d > -11 && d < 15) return false; } return true; }); }
  /* a kép szélén túl megfordul, és kis idő múlva visszajön: jobbról hátszélben, spinakkerrel, balról élesen */
  kimegy(b, ir) { b.man = null; b.fazis = "kint"; b.kint = ir; b.var = this.v(.6, 8); b.x = ir * (this.fel + 600 + 60 * this.hajok.indexOf(b)); b.w = 0; b.nemfordul = false; }
  bejohet(b) { const ir = b.kint; return this.hajok.every((c) => c === b || c.kint || c.sull || (ir > 0 ? c.z > -3 && c.fazis !== "fbo" || c.x < this.fel - 8 : c.z < -3 || c.x > -this.fel + 9)) && !(ir < 0 && this.fosz && this.fosz.b.x < -this.fel + 34); }
  bejon(b) {
    const ir = b.kint, s = b.s; b.kint = 0; b.man = null; b.w = 0; b.utF = 0; b.kor = 0; b.nincshab = false; b.sull = 0; b.bajos = 0; b.dolRa = b.bolRa = 0; if (ir > 0) { b.fazis = "hat"; b.x = this.fel + 15; b.z = b.sav = this.v(-9.9, -9.3); b.th = Math.PI; b.sze = 2.8; b.ki = this.donto(-1); s.fel = s.ny = 1; b.spiFel = true; b.spiKesz = this.t - 9; b.f.fe = 0; b.fockFel = false; } else { b.fazis = "fel"; b.x = -this.fel - 13; this.ujSzakaszok(b, b.x); const q = b.szak[0].q; const zs = (this.veszelyek || []).some((v) => v.z > 8 && v.x < 38 - this.fel); b.z = b.szak[0].z0 = zs ? this.v(2, 3.4) : q > 0 ? this.v(5.6, 7.4) : this.v(2.4, 4.2); b.sze = q * .73; b.th = q * .1; s.fel = s.ny = 0; b.spiFel = false; b.spiKesz = 0; b.f.fe = 1; b.fockFel = true; }
    b.v = this.polar(b); b.heel = b.hv = 0; b.tag.forEach((p) => { p.all = null; p.ut = null; p.q = null; if (p.em) p.em.G = null; }); if (b.zephyr) { b.ql = null; if (b.em) b.em.G = null; } for (let i = 0; i < 90; i++) { b.vitorla(.05); b.dolesszog(.05); }
  }
  /* kormányzás: a szögsebesség is simán változik, és álló hajó nem forog helyben */
  vezet(b, cel, dt, gy = 1.15) { const wm = .04 + .12 * b.v, wc = clamp(szogkul(cel, b.th) * gy, -wm, wm); b.w = kozelit(b.w || 0, wc, 3, dt); b.th += b.w * dt; }
  halad(b, dt, wr = 0) { b.x += Math.cos(b.th) * b.v * dt; b.z -= Math.sin(b.th) * b.v * dt; b.kor = kozelit(b.kor, clamp((b.w + wr * .6) * 2.2, -1, 1), 4, dt); }
  savra(b, zc, D, m = .34) { return clamp(Math.atan2(b.z - zc, D), -m, m); }   /* mennyire kell elfordulni, hogy D méter múlva a zc sávban legyen */
  /* a kívánt sáv úgy tolódik, hogy a mentés, az úszók, a lassú járművek mellett hely maradjon; a két irány sávja nem keveredik */
  savhely(b, z, fel) {
    const ir = Math.sign(Math.cos(b.th)) || 1, MEL = []; /* aki mellettem megy, annak az oldalán maradok, amíg egyikünk el nem húz */ for (const c of this.hajok) { if (c === b || c.sull || c.kint || Math.abs(c.x - b.x) > 12.5 || Math.cos(c.th - b.th) < .3 || Math.abs(c.z - b.z) > 8 || c.z < -3 !== b.z < -3) continue; MEL.push(b.z > c.z || (b.z === c.z && b.x < c.x) ? [-99, c.z + (fel ? 4.3 : 3.9)] : [c.z - (fel ? 4.3 : 3.9), 99]); } if (!fel) { for (const [a, c] of MEL) { if (z > a && z < c) z = a < -50 ? c : a; } for (const v of this.veszelyek || []) { const dx = (v.x - b.x) * ir, r = v.r || 5; if (v.all || dx < -(v.hat || 9) || dx > 48) continue; if (v.z < -2 + r && z > v.z - r && v.z > -8) z = v.z - r; } return clamp(z, -10.6, -5.9); }
    /* élesen: a tiltott sávokon kívül a kívánthoz legközelebbi hely; ha sehol sincs szabad, ott megy, ahol a legtöbb a tér */
    const T = []; for (const v of this.veszelyek || []) { if (v.b === b) continue; const dx = (v.x - b.x) * ir, r = v.r || 5; if (b.v < 1.1 && dx > 15) continue; if (v.all || dx < -(v.hat || 9) || dx > 48) continue; T.push(v.csakhatra ? [v.z - r, 99] : [v.z - r, v.z + r]); } T.push(...MEL); if (!T.length) return clamp(z, 1.5, 9.6);
    let jo = null, jk = 1e9; for (let i = 0; i <= 43; i++) { const q = 1.5 + i * .19; let ki = 0; for (const [a, c] of T) if (q > a && q < c) ki = Math.max(ki, Math.min(q - a, c - q)); const k = ki * 40 + Math.abs(q - z) * (1 + .15 * (Math.sign(q - z) !== Math.sign(b.z - z))) + Math.abs(q - b.z) * .35; if (k < jk) { jk = k; jo = q; } } return jo;
  }
  /* van-e hely b körül a saját sávjában (jelenet indításához) */
  hely(b, hat = 28, elol = 15) { return this.hajok.every((h) => h === b || h.z < -3 !== b.z < -3 || (h.x - b.x) * Math.sign(Math.cos(b.th)) < -hat || (h.x - b.x) * Math.sign(Math.cos(b.th)) > elol); }
  mozgat(b, dt) {
    if (b.kulso) { b.kulso(b, dt); return; } if (b.kint) { b.var -= dt; if (b.var <= 0 && this.bejohet(b)) this.bejon(b); return; } const t = this.t, m = b.man, s0 = b.sze; let th = b.th;
    if (m && m.tip === "boja") { m.t += dt; m.k = Math.min(1, m.k + b.v * dt / m.L); const g = this.gorbe(m.k, "boja"), u = m.th0 + (m.th1 - m.th0) * g; b.w = (u - b.th) / Math.max(dt, 1e-3); b.th = u; b.sze = m.s0 + (m.s1 - m.s0) * g; }
    else if (b.fazis === "fel") {
      const s = b.szak[b.sz], zk = b.tartz || s.z1, zc = this.savhely(b, zk, true), ter = zc !== zk || !!b.tartz; b.utF = (b.utF || 0) * Math.exp(-dt / 2.6);
      if (m) { m.t += dt; m.k = Math.min(1, m.t / m.T); b.sze = m.s0 + (m.s1 - m.s0) * this.gorbe(m.k, "fordulo"); if (m.k > .3 && !m.at) { m.at = 1; b.utF = 1; } } else b.sze = kozelit(b.sze, s.q * (.72 + .035 * Math.sin(t * .31 + b.ph) + .03 * Math.sin(t * .77 + b.ph * 2)), 1.2, dt);
      /* cikkcakk: a szakasz végére ér a sávjába; a forduló után kicsit leesik, hogy felgyorsuljon */
      th = m && !m.at ? b.th : clamp(this.savra(b, zc, ter ? 13 : clamp(s.x1 - b.x, 11, 60)) + (ter ? 0 : s.q * .21 * b.utF), -.42, .42); this.vezet(b, th, dt, m ? 1.5 : 1.15);
      if (b.sz < b.szak.length - 1) { if (!m && b.x >= s.x1 - 5 && b.v > 1.6 && !b.nemfordul) { b.sz++; this.fordulo(b, b.szak[b.sz].q); } }
      if (b.v < .45 && !m && Math.abs(zc - b.z) > .3) b.z += clamp(zc - b.z, -.16, .16) * dt;
      if (b.ki) { if (b.x >= this.fel + 11) { this.kimegy(b, 1); return; } } else if (!m && b.sz >= b.szak.length - 1 && b.x >= this.xf - 1) if (!this.fordulhat(b, 1)) { b.ki = true; b.szak[b.sz].x1 = this.fel + 13; } else { b.fazis = "fbo"; b.sav = this.v(-6.2, -5.9); this.iv(b, Math.PI, 2.78, b.sav); }
    } else if (b.fazis === "hat") {
      b.sze = kozelit(b.sze, 2.80 + .07 * Math.sin(t * .21 + b.ph) + .04 * Math.sin(t * .53 + b.ph) + (b.tero || 0) * 1.4, .8, dt); const cz = this.savhely(b, !b.ki && b.x < this.xa + 44 ? -6.6 : b.sav, false);
      this.vezet(b, Math.PI - this.savra(b, cz, 14, .26) + .03 * Math.sin(t * .23 + b.ph) + .02 * Math.sin(t * .51 + b.ph * 2) + (b.tero || 0), dt); if (b.ki) { if (b.x <= -this.fel - 14) { this.kimegy(b, -1); return; } } else if (b.x <= this.xa + 1.5) if (!this.fordulhat(b, -1)) { b.ki = true; b.sav = b.z; } else { b.fazis = "abo"; this.iv(b, TAU + .02, TAU - .72, 4.2); }
    }
    if (m && m.k >= 1) { b.man = null; if (b.fazis === "fbo") { b.fazis = "hat"; b.ki = this.donto(-1); } else if (b.fazis === "abo") { b.fazis = "fel"; b.th -= TAU; b.sze -= TAU; this.ujSzakaszok(b, b.x); } }
    /* torlódás elkerülése: aki előttem, az én sávomban megy, azt nem érem utol; a bójáknál mindenki egymás mögött, a pálya mentén mért távolsággal fordul */
    let f = 1; const co = Math.cos(b.th), si = Math.sin(b.th), ub = this.palyaut(b), Z = this.kor, boj = b.fazis === "fbo" || b.fazis === "abo" || (b.fazis === "fel" ? b.x < this.xa + 5 || !b.ki && b.x > this.xf - 17 : !b.ki && b.x < this.xa + 19);
    for (const c of this.hajok) { if (c === b || c.sull || c.kint) continue; const dx = c.x - b.x, dz = c.z - b.z; if (Math.abs(dx) > 30 || Math.abs(dz) > 16) continue; const la = c.v < 1.3 && !c.kulso ? 2.5 : 0; let k = 1;
      if (Math.cos(c.th - b.th) > -.3) { const ho = dx * co - dz * si, ke = Math.abs(dx * si + dz * co); if (ho > 0) k = lerp(1, .05, clamp((17 + la - ho) / 4) * clamp((4.1 - ke) / .9)) * (1 - .4 * clamp((26 - ho) / 8) * clamp((5.6 - ke) / 1.5)); else if (ho > -24 && ke < 5.6) f *= 1 + .1 * clamp((24 + ho) / 8); }
      if (boj && !c.kulso && !(c.fazis === "hat" && c.z < -8)) { const g = ((this.palyaut(c) - ub) % Z + Z) % Z; if (g < 24) k = Math.min(k, lerp(1, .05, clamp((17.5 - g) / 4.5)) * (1 - .3 * clamp((24 - g) / 6))); } f *= k; }
    /* ha a bal oldali bója után torlódás van, a hátszélben érkező a bója előtt megvárja, míg felszabadul a víz */ if (b.fazis === "hat" && !b.ki && !b.kulso && b.x > this.xa + 9 && b.x < this.xa + 34 && this.hajok.some((c) => c !== b && !c.kulso && !c.sull && c.fazis === "fel" && c.v < 1.2 && c.x < this.xa + 25)) f *= lerp(1, .04, clamp((this.xa + 32 - b.x) / 9));
    /* aki előtt áll valami, amit nem lehet kikerülni (polip), az megáll és vár */ if (b.fazis === "fel") for (const v of this.veszelyek || []) if (v.all) { const dx = v.x - b.x; if (dx > -4 && dx < 24) f *= lerp(1, .03, clamp((22 - dx) / 5)); }
    /* szereposztás: helyet adnak a kiválasztott hajónak */ { const z = this.fosz; if (z && !b.man && (b.fazis === "fel" || b.fazis === "abo")) { const d = z.b.x - b.x; if (z.b === b) f *= .82; else if (d > 0 && d < z.hat + 6) f *= .45; else if (d <= 0 && d > -z.el - 5) f *= 1.25; } }
    b.v = kozelit(b.v, this.polar(b) * f * (b.lassit || 1), f < .3 ? .9 : .42, dt); this.halad(b, dt, szogkul(b.sze, s0) / Math.max(dt, 1e-3)); b.spiFel = (b.fazis === "hat" && (b.ki || b.x > this.xa + 21)) || (b.fazis === "fbo" && m && m.k > .66); if (b.spiFel && b.s.ny > .98 && !b.spiKesz) b.spiKesz = t; if (!b.spiFel) b.spiKesz = 0; b.fockFel = !(b.fazis === "hat" && b.s.ny > .6 && (b.ki || b.x > this.xa + 38));
  }
  hajohab(b) {   /* nyomdokvíz, orrhullám, permet egy versenyhajónál */
    const c = Math.cos(b.th), s = Math.sin(b.th), H = this.hab, sb = b.v / 3; H.nyom(b, b.x - c * 4.75, b.z + s * 4.75, s, c, { w: .95, no: .30, elet: 13, ero: clamp(.45 + sb * .55), dz: 0 }); H.szoknya(this.szTest, b.M, sb * (1 + this.viharnal(b.x) * .5), b.heel, b.ph, 1);
    const cs = b.bol - (b.bolE || 0); b.bolE = b.bol; if (cs < -.0007 && b.v > 1.6 && this.R() < .5 * b.v / 3) { const n = 1 + (this.viharnal(b.x) > .3 ? 4 : 0) + (this.R() < .3 ? 2 : 0), old = -b.oldal(); for (let i = 0; i < n; i++) { const o = this.R() < .7 ? old : -old, e = this.R(); H.be({ x: b.x + c * (4.5 - e * .8) + s * o * (.25 + e * .3), y: .25 + this.R() * .25, z: b.z - s * (4.5 - e * .8) + c * o * (.25 + e * .3), vx: c * b.v * .75 + s * o * (.7 + this.R()), vy: 1.1 + this.R() * 1.7, vz: -s * b.v * .3 + c * o * (.7 + this.R()), m: .05 + this.R() * .06, e: .5 + this.R() * .3, sz: [.93, .97, 1], a: .85, f: 0, le: .5 }); } if (this.R() < .5) H.be({ x: b.x + c * 4.4, y: .3, z: b.z - s * 4.4, vx: c * b.v * .6, vy: .9, vz: 0, m: .25, no: .5, e: .6, sz: [.93, .97, 1], a: .35, f: 1, g: 2.5, le: 1 }); }
  }
  lep(dt) {
    this.t += dt; const l = this.lok; if (l.e <= 0 && this.R() < dt * .06) { l.x = this.fel + 25; l.z = this.v(-5, 3); l.r = this.v(16, 30); l.e = .01; l.k = 0; l.el = 1; } if (l.el) { l.x -= dt * 5.2; l.e = kozelit(l.e, l.x < -this.fel - 20 ? 0 : 1, .8, dt); if (l.x < -this.fel - 60) { l.el = 0; l.e = 0; } }
    this.hajok.forEach((b) => this.mozgat(b, dt)); this.mo.tiszta(); if (this.eg0) this.mo.eg.push((mo, tukor) => this.eg0(mo, tukor)); this.E.tiszta(); this.hab.szoknyak.length = this.hab.egy.length = 0; this.hab.lep(dt); this.hajok.forEach((b) => { if (b.kint) return; b.lep(dt); b.legenyseg(dt); b.rajz(this.mo); if (!b.nincshab) this.hajohab(b); }); this.bojak.forEach((b) => b.lep(dt)); this.szervez(dt); this.hab.epit(); this.mo.utan.push((mo, tukor) => this.hab.rajz(mo, tukor));
  }
}
