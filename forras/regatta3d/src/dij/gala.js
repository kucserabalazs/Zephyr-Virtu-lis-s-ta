/* Az eredményhirdetés lefolyása a játékban: betöltés, hat jelenet feliratokkal és hangokkal, a végén oklevél. A háttérben a mezőny hajói vitorláznak. */
import { R, clamp } from "../util.js";
import { T } from "../texts.js";
import { ICO } from "../ui/draw.js";
import { makeCert } from "../cert.js";
import { Dij, HOSSZ } from "./dij.js";
import { parade } from "./hatter.js";
import { DOB } from "./szinpad.js";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const EREM = ["arany", "ezust", "bronz"], ROM = ["I.", "II.", "III."];
/* női keresztnevek: ebből sejti a játék, hogy a dobogón férfi vagy női alak álljon (a Név és arckép lapon átállítható) */
const NOI = " anna ágnes andrea adrienn alexandra alíz amália anett angéla anikó annamária barbara beáta beatrix bernadett bettina bianka boglárka borbála bori brigitta cecília csenge csilla dalma diána dóra dorina dorka dorottya edina edit elena eliza ella emese emília emma enikő erika erzsébet erzsi eszter etelka éva evelin fanni flóra franciska fruzsina gabriella gerda gitta gizella györgyi hajnalka hanga hanna hedvig helga henrietta ibolya ildikó ilona ilonka irén irma ivett izabella jázmin johanna jolán judit júlia juli kamilla karina karola kata katalin kati kinga kitti klára klaudia kornélia krisztina laura léna lili lilla lívia luca lúcia magda magdolna margaréta margit mária mari marianna marica márta martina melinda melissa mercédesz mira mónika nagy-né natália nikolett nikoletta nina noémi nóra olga olívia orsolya panna patrícia petra piroska ramóna rebeka regina réka renáta rita rozália rózsa sára sarolta stefánia szabina szilvia szonja teréz tímea tünde valéria vanda vera verona veronika viktória vilma viola virág vivien zita zoé zsanett zsófia zsófi zsuzsa zsuzsanna zsuzsi ";
export const alakOf = (nev) => (nev || "").toLowerCase().split(/[\s.,-]+/).some((w) => w.length > 2 && (NOI.includes(" " + w + " ") || /né$/.test(w))) ? "f" : "m";
export const FILES = (c) => c;
export class Gala {
  constructor(G) { this.G = G; this.on = false; this.dead = false; }
  get E() { return this.G.E; }
  pr(v) { const b = this.G.$(".gala .ld b"); if (b) b.style.width = v + "%"; }
  async open() {
    const G = this.G, E = G.E, r = G.res; if (!r) return; G.mode = "award"; G.hudOn(false); G.el.classList.add("dij"); G.show(`<div class="gala"><div class="fd on"></div><div class="ld">${T("Kezdődik az eredményhirdetés…")}<div><b></b></div></div></div>`); this.pr(8); await new Promise((k) => setTimeout(k, 60));
    try {
      const md = r.pl <= 3 && !r.me.dnf ? r.pl : 0, img = {}; const [bg, ...er] = await Promise.all([G.im(G.img("oklevel.webp")), ...EREM.map((n) => G.im(G.img("erem_" + n + ".webp")))]); EREM.forEach((n, i) => { img[n] = er[i]; }); const nm = G.st.d.name || T("Játékos"), face = G.env.arc && G.env.arc.img; const cert = G.cc = makeCert({ bg, medal: md ? img[EREM[md - 1]] : null, logo: G.logo, face, name: nm, pl: r.pl, nb: r.r.nb, place: G.P, t: r.t, lv: G.set.lv, pen: r.r.pen }); this.pr(18);
      const order = r.ord.filter((b) => !b.dnf).slice(0, 3).map((b) => ({ n: b.look.n, k: b.look.k, c: b.look.c, me: !!b.me })); this.order = order; this.D = new Dij(G, { order, nem: G.set.alak || alakOf(G.st.d.name), img, logo: G.logo, cert }); let n = 0; await this.D.load((f) => { setTimeout(() => {}, 0); return G.img("ember/" + f + ".bin"); }, () => this.pr(18 + Math.min(52, ++n * 9))); if (this.dead) { this.D.free(); return; } this.pr(74);
      /* a színpad a pálya közepén áll; a nap a dobogó mögött, kissé jobbra nyugszik le */ const S = G.race, C = S.C, az = 275 * R; this.sv = S.boats.map((b) => ({ x: b.x, z: b.z, h: b.h, v: b.v, boom: b.boom, heel: b.heel, side: b.side, twa: b.twa, awa: b.awa, aws: b.aws, spT: b.spT, fin: b.fin, started: b.started })); this.D.place(C.cx, C.cz, az); E.sc.add(this.D.g); G.mk.g.visible = G.mk.am2.visible = false; G.wk.sp.visible = E.wsc.visible = false; const m = G.pj[G.P.id]; E.shore.setHero({ day: G.htx[0], night: G.htx[1], w: m.w, h: m.h, b: m.b }, az - 6 * R); this.par = parade(E, this.D, S.boats, C); this.vt = G.vt; S.boats.forEach((b) => { b.vis.fade = 0; b.spi && b.spi.reset(); }); for (let i = 0; i < 45; i++) this.boats(1 / 15); this.near = E.cam.near; this.bias = [E.sun.shadow.normalBias, E.sun.shadow.bias]; this.pr(82); await new Promise((k) => setTimeout(k, 30));
      /* minden árnyaló előre lefordítva: a jelenetek közben ne akadjon meg a kép */ this.D.start(4); this.D.step(.02); this.D.sz.tuz.visible = this.D.sz.kK.visible = this.D.okl.visible = this.D.sz.kon.visible = true; this.D.view(E.cam, E.w / E.h); E.light(19, "este", G.vt, true); try { if (E.gl.compileAsync) await Promise.race([E.gl.compileAsync(E.sc, E.cam), new Promise((k) => setTimeout(k, 6000))]); else E.gl.compile(E.sc, E.cam); } catch (e) {} if (this.dead) return; this.pr(100); this.on = true; G.show(this.html(), true); this.go(0);
    } catch (e) { console.error(e); this.close(); G.say(T("Az eredményhirdetés most nem tölthető be."), "r", 3); G.results(); }
  }
  boats(dt) { this.vt += dt; this.par(this.vt, dt); for (const b of this.G.race.boats) this.G.fl.anim(b, dt, this.vt); }
  html() { return `<div class="gala"><div class="fd"></div><div class="cm"></div><div class="nx"><button class="btn na sm" data-a="gnext">${T("Tovább")} ›</button></div></div>`; }
  /* a jelenet felirata */
  card(o, i, cls) { const G = this.G, me = o.me; return `<div class="nk gls ${cls || ""}"><img src="${G.img("erem_" + EREM[i] + ".webp")}" alt="">${me ? G.face(120) : `<i style="background:${o.c}"></i>`}<div><small>${ROM[i]} ${T("hely")}</small><b>${esc(me ? G.st.d.name || T("Te") : o.k)}</b><span>${esc(o.n)}</span></div></div>`; }
  cap(i) {
    const G = this.G, e = G.$(".gala .cm"), O = this.order, me = O.findIndex((q) => q.me), nm = esc(G.st.d.name || ""); if (!e) return; let h = ""; if (i === 0) h = `<div class="ti"><b>${T("Eredményhirdetés")}</b><span>${G.P.i + 1}. ${T("pálya")}: ${esc(G.P.n)}</span></div>`; if (i === 1) h = `<div class="ket">${O[1] ? this.card(O[1], 1) : ""}${O[2] ? this.card(O[2], 2) : ""}</div>`; if (i === 2) h = this.card(O[0], 0, "nagy"); if (i === 3) { const k = me >= 0 ? me : 0; h = `<div class="nk gls sor"><img src="${G.img("erem_" + EREM[k] + ".webp")}" alt=""><div><b>${T(["Az aranyérem átadása", "Az ezüstérem átadása", "A bronzérem átadása"][k])}</b><span>${me >= 0 ? nm || T("Játékos") : esc(O[0].k)}</span></div></div>`; } if (i === 4) h = `<div class="ti al"><b>${me === 0 ? T("Tiéd a kupa!") : `${T("A kupa győztese")}: ${esc(O[0].k)}`}</b></div>`;
    if (i === 5) h = `<div class="ti veg"><b>${T("Gratulálunk")}${nm ? ", " + nm : ""}!</b><span>${G.res.pl}. ${T("hely")} · ${G.res.r.nb} ${T("hajós mezőny")}</span></div><div class="gb"><button class="btn go" data-a="cert">${ICO.erem} ${T("Oklevél")}</button><button class="btn na" data-a="gagain">${ICO.ujra} ${T("Újra")}</button><button class="btn na" data-a="gres">${T("Eredmények")}</button></div>`; e.innerHTML = h; const n = G.$(".gala .nx"); if (n) n.style.display = i === 5 ? "none" : ""; const f = e.firstElementChild; if (f) requestAnimationFrame(() => requestAnimationFrame(() => [...e.children].forEach((c) => c.classList.add("be"))));
  }
  go(i) { this.i = i; this.D.start(i); this.force = 2; this.fo = 0; this.cap(i); const G = this.G; if (i === 2) { G.snd.fanfare(); } if (i === 4) G.snd.pukk(); if (i === 0 || i === 1) G.snd.applause(true); if (i === 5) G.snd.applause(false); }
  next() { if (!this.on || this.fo) return; if (this.i >= HOSSZ.length - 1) return; this.fo = .24; const f = this.G.$(".gala .fd"); if (f) f.classList.add("on"); }
  step(dt) {
    if (!this.on) return; const G = this.G, D = this.D; if (this.fo) { this.fo -= dt; if (this.fo <= 0) { this.fo = 0; this.go(this.i + 1); const f = G.$(".gala .fd"); if (f) f.classList.remove("on"); } } else if (this.i < HOSSZ.length - 1 && D.st > HOSSZ[this.i] - .24) this.next(); D.step(dt); this.boats(dt); for (const e of D.ev) if (e.k === "petard") G.snd.petard(e.i); D.ev.length = 0;
  }
  draw(dt) { const G = this.G, E = G.E, D = this.D, c = E.cam; D.view(c, E.w / E.h); E.light(D.hr, "este", G.vt, this.force > 0); if (this.force > 0) this.force--; G.fl.update(dt, this.vt, c); const u = E.water.u; u.uGustV.value = 1; u.uHzK.value = 1; u.uLum.value = 1; E.water.update(G.vt, c.position.x, c.position.z, E.sky); D.light(); E.render(); }
  key(e) { if (!this.on) return false; if (e === "Enter" || e === " " || e === "ArrowRight") { this.next(); return true; } return false; }
  /* vissza a játékba: a hajók, a part, a fények az eredeti állapotukba kerülnek */
  close() {
    this.dead = true; this.on = false; const G = this.G, E = G.E; G.gala = null; G.el.classList.remove("dij"); G.snd.applause(false); if (this.D && this.D.sz) { E.sc.remove(this.D.g); this.D.free(); } if (this.sv && G.race) { G.race.boats.forEach((b, i) => Object.assign(b, this.sv[i])); G.mk.g.visible = true; G.wk.sp.visible = E.wsc.visible = true; } if (this.par) { const m = G.pj[G.P.id]; E.shore.setHero({ day: G.htx[0], night: G.htx[1], w: m.w, h: m.h, b: m.b }, 0); } if (this.bias) { E.sun.shadow.normalBias = this.bias[0]; E.sun.shadow.bias = this.bias[1]; E.cam.near = this.near; E.cam.updateProjectionMatrix(); G.fov = 0; } if (G.race) E.light(G.hr(), G.sky(), G.vt, true); this.D = null;
  }
}
