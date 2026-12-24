/* Hangok és zene – valódi felvételekből (snd/regatta/*.mp3, mind szabadon használható; forrásuk: forras/regatta3d/hang/FORRASOK.md).
   Három folyamatos réteg (orrhullám, zúgó víz, szél a kötélzetben) és a hajó finom zajai a pillanatnyi sebességet és szelet követik;
   a zene csak akkor töltődik le, ha a játékos bekapcsolja. */
import { clamp, sstep, R } from "./util.js";
const D = "snd/regatta/";
/* folyamatos hangok: a hurok hossza (mp) – a fájl elején és végén van ráhagyás */
const LOOP = { viz: 9, viz_gyors: 7, szel: 11, hajo: 13, csattog: 4.15 };
const ONE = ["koppan", "sip_rovid", "kurt_rovid", "koccan", "harang", "csorlo", "spi_fel", "spi_telik", "spi_le", "sip", "kurt", "taps", "eljenzes"];
export const TRACKS = [["zephyr", "Zephyr-dallam", "../virtualis-seta/img/zephyr-zene.mp3"], ["vidam", "Vidám ukulele", D + "z_vidam.mp3"], ["kaland", "Nagy kaland", D + "z_kaland.mp3"], ["repules", "Szárnyalás", D + "z_repules.mp3"], ["hajozas", "Nyugodt hajózás", D + "z_hajozas.mp3"]];
export class Sound {
  constructor(env, set) { this.env = env; this.set = set; this.a = null; this.buf = {}; this.wait = {}; this.on = false; this.duck = 1; this.dT = 0; }
  /* a hangkeltő csak az első érintés után indulhat el (a böngészők így engedik) */
  ctx() {
    if (this.a) { if (this.a.state === "suspended" || this.a.state === "interrupted") this.a.resume().catch(() => {}); return this.a; } let a = null; try { a = this.env.ac ? this.env.ac() : new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (!a) return null; this.a = a; const g = (v, to) => { const n = a.createGain(); n.gain.value = v; n.connect(to); return n; };
    const c = this.cmp = a.createDynamicsCompressor(); c.threshold.value = -9; c.knee.value = 8; c.ratio.value = 5; c.attack.value = .004; c.release.value = .25; c.connect(a.destination); this.out = g(1, c); this.fx = g(this.fv(), this.out); this.am = g(1, this.fx); this.mu = g(0, this.out); this.preload(); return a;
  }
  fv() { return this.set.snd ? Math.pow(clamp(this.set.sv, 0, 1), 1.6) * 1.5 : 0; }
  mv() { return this.set.mus ? Math.pow(clamp(this.set.mv, 0, 1), 1.6) * .85 : 0; }
  /* fájl → hangminta (a bemutatóban a fájl beágyazva érkezik) */
  load(n) {
    if (this.buf[n]) return Promise.resolve(this.buf[n]); if (this.wait[n]) return this.wait[n]; const a = this.a, u = this.env.src(D + n + ".mp3");
    const get = u.slice(0, 5) === "data:" ? Promise.resolve().then(() => { const s = atob(u.slice(u.indexOf(",") + 1)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; }) : fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.arrayBuffer(); });
    return this.wait[n] = get.then((b) => new Promise((ok, no) => { const p = a.decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); })).then((b) => (this.buf[n] = b)).catch((e) => { this.wait[n] = null; return null; });
  }
  async preload() { for (const n of [...ONE.slice(0, 5), ...Object.keys(LOOP), ...ONE.slice(5)]) { await this.load(n); if (!this.a) return; if (this.want && LOOP[n]) this.loops(); } }
  /* egyszeri hang: hangerő, sebesség, késleltetés, oldal */
  play(n, v, rate, at, pan) {
    const a = this.ctx(); if (!a || !this.set.snd) return null; const b = this.buf[n], t0 = performance.now(); if (!b) { this.load(n).then((q) => { if (q && performance.now() - t0 < 900) this.play(n, v, rate, at, pan); }); return null; }
    const s = a.createBufferSource(), g = a.createGain(); s.buffer = b; s.playbackRate.value = rate || 1; g.gain.value = v == null ? 1 : v; s.connect(g); if (pan && a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); p.connect(this.fx); } else g.connect(this.fx); s.start(a.currentTime + (at || 0)); return { s, g };
  }
  /* --- folyamatos hangok --- */
  start() { this.want = true; if (!this.ctx()) return; this.loops(); }
  loops() {
    const a = this.a; if (!a || !this.want) return; const L = this.L || (this.L = {}); for (const n in LOOP) { if (L[n] || !this.buf[n]) continue; const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter(); s.buffer = this.buf[n]; s.loop = true; s.loopStart = .06; s.loopEnd = .06 + LOOP[n]; f.type = "lowpass"; f.frequency.value = n === "szel" ? 900 : 12000; f.Q.value = .3; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.am); s.start(0, .06 + Math.random() * (LOOP[n] - .1)); L[n] = { s, g, f }; }
  }
  stopLoops() { this.want = false; const L = this.L; this.L = null; if (!L || !this.a) return; const t = this.a.currentTime; for (const n in L) L[n].g.gain.setTargetAtTime(0, t, .15); setTimeout(() => { for (const n in L) try { L[n].s.stop(); L[n].g.disconnect(); } catch (e) {} }, 900); }
  frame(dt, G, racing) {
    if (!this.a) return; this._q = (this._q || 0) - dt; if (this.dT > 0) { this.dT -= dt; if (this.dT <= 0) { this.duck = 1; this.opt(); } } if (this._q > 0) return; this._q = .08; const L = this.L, a = this.a, t = a.currentTime; if (!L) return;
    const b = G.me, m = racing || (G.mode === "vissza" && G.rp && G.rp.on) ? 1 : 0, set = (n, v, r, f) => { const l = L[n]; if (!l) return; l.g.gain.setTargetAtTime(v * m, t, .22); if (r) l.s.playbackRate.setTargetAtTime(r, t, .35); if (f) l.f.frequency.setTargetAtTime(f, t, .5); }; if (!b) return;
    const v = Math.max(0, b.v), aw = b.aws, tw = Math.abs(b.twa) / R, hi = 1 - .62 * sstep(.35, 1, G.cam.h); /* messzebbről halkabb a víz */
    set("viz", hi * clamp(Math.pow(v / 5.2, 1.35) * .62, 0, .95), .84 + v * .035); set("viz_gyors", hi * sstep(5.2, 8.6, v) * .50, .92 + v * .02);
    set("szel", clamp((aw - 5) / 20, .04, 1) * .62, .90 + aw * .008, 480 + aw * aw * 11); set("hajo", hi * .30);
    /* csattogó vászon: szélbe állva, fordulóban, élesedő vagy összeeső spinakkernél */ const s = b.spi, fl = s && s.vis && s.E != null ? clamp(1 - s.E, 0, 1) * (s.h > .3 ? .9 : .4) : 0, lf = clamp((31 - tw) / 16, 0, 1) + (b.vis && Math.abs(b.vis.cs) < .9 ? .55 : 0) + (b.ease || 0) * .5; set("csattog", hi * clamp(Math.max(lf, fl), 0, 1) * .62, .92 + aw * .012);
    /* spinakker: a kifeszülés pillanata */ if (s) { const full = s.up && s.fl > .80 && s.g < .55; if (full && !this.sF && s.vis) this.play("spi_telik", .72, .92); this.sF = full || (this.sF && s.fl > .4); }
  }
  /* zene: az oldal saját lejátszója folyamatosan tölti, nem kell egyben letölteni */
  music() {
    const a = this.ctx(); if (!a) return; const k = this.set.trk || "zephyr", q = TRACKS.find((x) => x[0] === k) || TRACKS[0]; if (!this.set.mus) { if (this.el) this.el.pause(); return; } if (this.el && this.ek === q[0]) { if (this.el.paused) this.el.play().catch(() => {}); return; } if (this.el) { this.el.pause(); try { this.es && this.es.disconnect(); } catch (e) {} this.el = this.es = null; }
    const e = new Audio(); e.loop = true; e.preload = "auto"; e.src = this.env.src(q[2]); try { this.es = a.createMediaElementSource(e); this.es.connect(this.mu); } catch (x) { this.es = null; e.volume = clamp(this.mv(), 0, 1); } e.play().catch(() => {}); this.el = e; this.ek = q[0];
  }
  /* beállítás változott: hangerők, zene be/ki, másik szám */
  opt() { const a = this.a; if (!a) return; const t = a.currentTime; this.fx.gain.setTargetAtTime(this.fv(), t, .04); this.mu.gain.setTargetAtTime(this.mv() * this.duck, t, .15); if (this.el && !this.es) this.el.volume = clamp(this.mv() * this.duck, 0, 1); this.music(); }
  wake() { const n = !this.a; if (!this.ctx()) return; if (n) this.opt(); }
  quiet() { if (this.el) this.el.pause(); if (this.a && this.L) { this.stopLoops(); this.back = true; } }
  /* visszatérés a háttérből */
  again(racing) { if (!this.a) return; this.ctx(); if (racing && this.back) this.start(); this.back = false; this.music(); }
  stop() { this.want = false; if (this.el) { this.el.pause(); this.el.removeAttribute("src"); this.el.load(); this.el = this.es = null; } if (!this.a) return; this.stopLoops(); const o = this.out, c = this.cmp; o.gain.setTargetAtTime(0, this.a.currentTime, .12); setTimeout(() => { try { c.disconnect(); } catch (e) {} }, 1200); this.a = null; this.buf = {}; this.wait = {}; }
  /* --- események --- */
  click() { this.wake(); this.play("koppan", .16, 1.75); }
  beep(hi) { const a = this.ctx(); if (!a || !this.set.snd) return; /* visszaszámlálás: tiszta, lágy jelzőhang */ const t = a.currentTime, g = a.createGain(), f = hi ? 1046.5 : 784; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + .22); g.connect(this.fx); [[f, 1], [f * 2, .18]].forEach(([h, v]) => { const o = a.createOscillator(), k = a.createGain(); o.frequency.value = h; k.gain.value = v; o.connect(k); k.connect(g); o.start(t); o.stop(t + .25); }); }
  ding() { this.play("harang", .42); }
  horn(l) { this.play(l > .9 ? "kurt" : "kurt_rovid", l > .9 ? .62 : .52); }
  bump(v) { this.play("koccan", .35 + .6 * v, .94 + Math.random() * .12); if (v > .5) this.play("koppan", .5 * v, .7, .05); }
  whistle() { this.play("sip", .40); }
  hail() { this.play("sip_rovid", .34, .82); this.play("sip_rovid", .30, .92, .24); }
  winch(v) { this.play("csorlo", v || .3, .94 + Math.random() * .1, .35); }
  boom() { this.play("koppan", .55, .62); }
  spin(up) { if (up) { this.play("spi_fel", .85); this.play("csorlo", .30, 1.05, .1); } else this.play("spi_le", .8); }
  cheer() { this.play("taps", .60, 1, .25); }
  /* éremátadás: díszzene és éljenzés, közben a játék zenéje elhalkul */
  fanfare() { const a = this.ctx(); if (!a) return; this.duck = .12; this.dT = 19; this.opt(); this.load("diszzene").then(() => { this.dz = this.play("diszzene", .8); }); this.load("eljenzes").then(() => this.play("eljenzes", .55, 1, 1.2)); }
  /* folyamatos taps a közönségtől, lágyan be- és kiúsztatva */
  applause(on) {
    const a = this.a; if (!on) { this.apW = false; const q = this.ap; this.ap = null; if (this.dz && a) { try { this.dz.g.gain.setTargetAtTime(0, a.currentTime, .8); } catch (e) {} this.dz = null; } if (q && a) { q.g.gain.setTargetAtTime(0, a.currentTime, .7); setTimeout(() => { try { q.s.stop(); q.g.disconnect(); } catch (e) {} }, 4000); } return; }
    if (this.ap || this.apW || !this.set.snd || !this.ctx()) return; this.apW = true; this.load("taps").then((b) => { if (!b || !this.apW || this.ap) return; const c = this.a, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = 1.2; s.loopEnd = b.duration - 1.6; g.gain.value = 0; g.gain.setTargetAtTime(.34, c.currentTime, .9); s.connect(g); g.connect(this.fx); s.start(0, .2); this.ap = { s, g }; });
  }
  /* konfettiágyú és távoli tűzijáték: a kifeszülő vitorla mély puffanása lelassítva, utána apró pattogás */
  pukk() { this.play("spi_telik", .75, .62); this.play("koppan", .35, .5, .02); }
  petard(i) { const p = [-.1, .5, -.3, .6, .1, .3, -.5, .4][i % 8], d = .38 + (i % 3) * .05; this.play("spi_telik", .95, .30 + (i % 4) * .025, d, p); this.play("spi_telik", .40, .52, d + .02, p); for (let k = 0; k < 7; k++) this.play("koppan", .05 + Math.random() * .05, 2.1 + Math.random() * 1.5, d + .5 + k * .10 + Math.random() * .09, p); }
}
