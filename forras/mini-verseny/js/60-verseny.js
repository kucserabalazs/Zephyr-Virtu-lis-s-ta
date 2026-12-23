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
  savhely(b, z, fel) {
    const ir = Math.sign(Math.cos(b.th)) || 1; if (!fel) { for (const v of this.veszelyek || []) { const dx = (v.x - b.x) * ir, r = v.r || 5; if (v.all || dx < -9 || dx > 48) continue; if (v.z < -2 + r && z > v.z - r && v.z > -8) z = v.z - r; } return clamp(z, -10.6, -5.9); }
    /* élesen: a tiltott sávokon kívül a kívánthoz legközelebbi hely; ha sehol sincs szabad, ott megy, ahol a legtöbb a tér */
    const T = []; for (const v of this.veszelyek || []) { if (v.b === b) continue; const dx = (v.x - b.x) * ir, r = v.r || 5; if (v.all || dx < -9 || dx > 48) continue; T.push(v.csakhatra ? [v.z - r, 99] : [v.z - r, v.z + r]); } if (!T.length) return clamp(z, 1.0, 9.6);
    let jo = null, jk = 1e9; for (let i = 0; i <= 43; i++) { const q = 1 + i * .2; let ki = 0; for (const [a, c] of T) if (q > a && q < c) ki = Math.max(ki, Math.min(q - a, c - q)); const k = ki * 40 + Math.abs(q - z) * (1 + .15 * (Math.sign(q - z) !== Math.sign(b.z - z))) + Math.abs(q - b.z) * .35; if (k < jk) { jk = k; jo = q; } } return jo;
  }
  /* van-e hely b körül a saját sávjában (jelenet indításához) */
  hely(b, hat = 28, elol = 15) { return this.hajok.every((h) => h === b || h.z < -3 !== b.z < -3 || (h.x - b.x) * Math.sign(Math.cos(b.th)) < -hat || (h.x - b.x) * Math.sign(Math.cos(b.th)) > elol); }
  mozgat(b, dt) {
    if (b.kulso) { b.kulso(b, dt); return; } const t = this.t; let kz = 1, m = b.man; const th0 = b.th;
    if (m) { m.t += dt; m.k = Math.min(1, m.t / m.T); b.th = m.th0 + (m.th1 - m.th0) * this.gorbe(m.k, m.tip); kz = m.kz; }
    else if (b.fazis === "fel") {
      const s = b.szak[b.sz]; b.th = kozelit(b.th, s.q * (.72 + .035 * Math.sin(t * .31 + b.ph) + .03 * Math.sin(t * .77 + b.ph * 2)), 1.2, dt); const hat = Math.max(4, s.x1 - b.x), vz = -Math.sin(b.th) * b.v; const zc = this.savhely(b, s.z1, true), kell = (zc - b.z) / (hat / (Math.cos(b.th) * b.v)) + (zc !== s.z1 ? clamp((zc - b.z) * .18, -.7, .7) : 0); kz = Math.abs(vz) > .2 ? clamp(kell / vz, zc !== s.z1 ? -.6 : -.1, .6) : 0;
      if (b.sz < b.szak.length - 1) { if (b.x >= s.x1 - 6.5 && b.v > 1.6 && !b.nemfordul) { b.sz++; this.kanyar(b, "fordulo", b.szak[b.sz].q * .72, 5.8, b.z); b.man.kz = .2; } }
      if (zc !== s.z1) b.z += clamp(zc - b.z, -.55, .55) * dt; if (b.sz >= b.szak.length - 1 && b.x >= this.xf + 4.6) { b.fazis = "fbo"; b.sav = this.v(0, 1) < .5 ? -6.4 : -8.8; this.kanyar(b, "boja", 2.76, 8.8, -6.2); }
    } else if (b.fazis === "hat") { b.th = kozelit(b.th, 2.80 + .07 * Math.sin(t * .21 + b.ph) + .04 * Math.sin(t * .53 + b.ph), .8, dt); const cz = this.savhely(b, b.x < this.xa + 40 ? -6 : b.sav, false), vz = -Math.sin(b.th) * b.v; kz = vz ? clamp((cz - b.z) * .12, -.45, .45) / vz : 0; if (b.x <= this.xa + 4.8) { b.fazis = "abo"; this.kanyar(b, "boja", 2 * Math.PI - .72, 8.6, 3.0); } }
    if (m && m.k >= 1) { b.man = null; if (b.fazis === "fbo") b.fazis = "hat"; else if (b.fazis === "abo") { b.fazis = "fel"; b.th -= TAU; this.ujSzakaszok(b, b.x); } }
    /* torlódás elkerülése: a hátul jövő visszavesz, az elöl haladó meglép */
    let f = 1; for (const c of this.akadalyok || this.hajok) { if (c === b || c.sull) continue; const dx = c.x - b.x, dz = Math.abs(c.z - b.z), el = dx * Math.cos(b.th) > 0; if (dz < 4.1 && Math.abs(dx) < 19) { const ellen = Math.cos(c.th) * Math.cos(b.th) < 0 && !b.man && !c.man; if (ellen) continue; const k = 1 - (Math.abs(dx) - 9) / 10; f *= el ? (1 - .42 * clamp(k)) * lerp(1, .06, clamp((14 - Math.abs(dx)) / 3.5) * clamp((4.1 - dz) / 1.1)) : 1 + .1 * clamp(k); } /* ugyanazon a csapáson: a hátrább lévő akkor is visszavesz, ha a két test ferdén érne össze */ if (!c.kulso && Math.abs(dx) < 14 && Math.abs(szogkul(c.th, b.th)) < .55) { const co = Math.cos(b.th), si = Math.sin(b.th), rz = c.z - b.z, ho = dx * co - rz * si, ke = Math.abs(dx * si + rz * co); if (ho > 0 && ho < 13 && ke < 3.8) f *= lerp(1, .08, clamp((13 - ho) / 3.5) * clamp((3.8 - ke) / .9)); } }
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
