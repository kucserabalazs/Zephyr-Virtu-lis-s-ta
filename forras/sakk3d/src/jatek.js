/* Vitorlás sakk 3D – maga a játék: állás, gépi ellenfél, kezelés, kamera, mentés, menük */
import * as THREE from "three";
import { csomagBetolt, szinkep, terkep, kepElem } from "./betolt.js";
import { Vilag } from "./vilag.js";
import { Muhely, MAG, SK } from "./figura.js";
import { KOZ } from "./anyag.js";
import { Harc, J } from "./harc.js";
import { Melegito } from "./melegit.js";
import { KE } from "./hatas.js";
import "./jelenet-p.js"; import "./jelenet-n.js"; import "./jelenet-b.js"; import "./jelenet-r.js"; import "./jelenet-q.js"; import "./jelenet-k.js";
import { Hang } from "./hang.js";
import { V, kor, lp, sima, kb2, tul, TAU } from "./kozos.js";
import { M, gondol, rang } from "./szabaly.js";
import { T, harcCim } from "./szotar.js";
import { belyegkepek } from "./belyeg.js";
import { Felulet, SANS, SER, ARANY } from "./felulet.js";

const KEY = "zephyr-sakk", BKEY = "zephyr-sakk-beall";
const NAME = { p: "gyalog (kikötőbak)", n: "huszár (csikóhal)", b: "futó (kormánykerék)", r: "bástya (világítótorony)", q: "vezér (királynő)", k: "király (kapitány)" };
const BABU = { p: "Gyalog", n: "Huszár", b: "Futó", r: "Bástya", q: "Vezér", k: "Király" };
const FAJL = { "modellek.bin": 3755287, "pano.webp": 150686, "marvany-v.webp": 54674, "marvany-k.webp": 106980, "fa.webp": 85056, "deszka.webp": 246770, "fx.webp": 209732, "ui.webp": 177486, "t-kapitany.webp": 686174, "t-kiralyno.webp": 486596, "t-csiko.webp": 621862, "t-sapka.webp": 283074, "t-korona.webp": 391558, "t-agyu.webp": 470324, "t-csap.webp": 290976 };
const { isW, colorOf, sqName, VAL } = M, GOLY = { p: .31, n: .35, b: .40, r: .37, q: .39, k: .41 };
/* minőségi lépcsők: [szint, képpontszorzó] – a program a készülékhez igazítja */
const LEPCSO = [[2, 1], [2, .82], [1, 1], [1, .82], [0, 1], [0, .8], [0, .62], [0, .48]];
const jsonBe = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };

/* ---------------- a 3D-s világ: egyszer épül fel, bezárás után kis idővel lebomlik ---------------- */
let W3 = null;
const mobil = () => { try { return matchMedia("(pointer: coarse)").matches || /iPhone|iPad|Android/i.test(navigator.userAgent); } catch (e) { return false; } };
function kezdoLepcso(gl) {
  let n = ""; try { const e = gl.getExtension("WEBGL_debug_renderer_info"); n = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch (e) {}
  if (/swiftshader|llvmpipe|software|basic render/i.test(n)) return 5; if (mobil()) return (navigator.hardwareConcurrency || 4) >= 6 && !(navigator.deviceMemory && navigator.deviceMemory <= 3) ? 2 : 4; if (/intel|mali|adreno|powervr/i.test(n) && !/arc/i.test(n)) return 3; return 0;
}
async function vilagEpit(env, hal) {
  { const c = document.createElement("canvas"), g = c.getContext("webgl2"); if (!g) throw Object.assign(new Error("webgl2"), { nincs: 1 }); const l = kezdoLepcso(g); vilagEpit.l = l; const x = g.getExtension("WEBGL_lose_context"); x && x.loseContext(); }
  const al = env.alap, ossz = Object.values(FAJL).reduce((a, b) => a + b, 0); let n = 0; const b = (k) => { n += k; hal(Math.min(1, n / ossz)); }, TX = ["kapitany", "kiralyno", "csiko", "sapka", "korona", "agyu", "csap"], KL = THREE.ClampToEdgeWrapping;
  const [cs, pano, mv, mk, fa, deszka, fx, ui, ...tx] = await Promise.all([csomagBetolt(al + "modellek.bin", b), szinkep(al + "pano.webp", {}, b), szinkep(al + "marvany-v.webp", {}, b), szinkep(al + "marvany-k.webp", {}, b), szinkep(al + "fa.webp", {}, b), szinkep(al + "deszka.webp", {}, b), szinkep(al + "fx.webp", { lin: 1, ws: KL, wt: KL }, b), kepElem(al + "ui.webp", b), ...TX.map((t) => terkep(al + "t-" + t + ".webp", b))]);
  hal(1); await szunet(); const tk = {}; TX.forEach((t, i) => { tk[t] = tx[i]; });
  const cv = document.createElement("canvas"); cv.className = "sakk-gl"; cv.setAttribute("aria-hidden", "true"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none";
  const be = jsonBe(BKEY) || {}, l = be.lep && Date.now() - (be.lepT || 0) < 12096e5 ? be.lep.l : vilagEpit.l, q = LEPCSO[l] || LEPCSO[3];
  const v = new Vilag(cv, { pano, mv, mk, fa, deszka }, { horgony: cs.geo("horgony", 0), minoseg: q[0], megoriz: !!env.proba }); v.yaw(0); v.napAllit(0); const mu = new Muhely(cs, tk), h = new Hang(env.ac), HC = new Harc(v, mu, tk, fx, h);
  return { cv, v, mu, h, HC, lep: l, fel: new Felulet(ui), kep: null };
}
const szunet = () => new Promise((ok) => setTimeout(ok, 0));
function vilagBont() { if (!W3) return; const w = W3; W3 = null; try { w.h.tenger(false); w.HC.megy && w.HC.ugrik(); w.cv.remove(); w.v.R.dispose(); w.v.R.forceContextLoss(); } catch (e) {} }

window.ZSakk = function (env) {
  /* --------------- játékállapot (a mentés formája a régi: a megkezdett játszmák folytathatók) --------------- */
  const S = { s: M.initial(), hist: [], keys: [], sel: -1, moves: [], last: null, capW: [], capB: [], st: "play", msg: "", kiir: "", lvl: 1, maxLvl: 1, human: "w", two: false, thinking: false, promo: null, btn: [], t: 0, hint: null, menu: null, flip: false, conf: [], won: false, anim: 0 };
  const B = Object.assign({ harc: 1, hang: 1 }, jsonBe(BKEY) || {}); const bMent = () => { try { localStorage.setItem(BKEY, JSON.stringify(B)); } catch (e) {} };
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ s: S.s, hist: S.hist, keys: S.keys, capW: S.capW, capB: S.capB, lvl: S.lvl, maxLvl: S.maxLvl, ver: 2, won: S.won, human: S.human, two: S.two, last: S.last, st: S.st, msg: S.msg })); } catch (e) {} }
  function load() { const v = jsonBe(KEY); if (!(v && v.s && v.s.b && v.s.b.length === 64)) return false; Object.assign(S, { s: v.s, hist: v.hist || [], keys: v.keys || [], capW: v.capW || [], capB: v.capB || [], lvl: v.ver === 2 ? Math.max(1, Math.min(24, v.lvl | 0)) : [3, 8, 14][v.lvl == null ? 1 : v.lvl] || 3, human: v.human || "w", two: !!v.two, last: v.last || null, st: v.st || "play", msg: v.msg || "", won: !!v.won }); S.maxLvl = Math.max(S.lvl, Math.min(24, (v.maxLvl | 0) || S.lvl)); return true; }
  /* az állás értékelése: csak számol, a kiírás és az ünneplés az animáció végén jön */
  function status() {
    const s = S.s, ms = M.legal(s), chk = M.inCheck(s, s.turn), side = s.turn === "w" ? "Világos" : "Sötét"; S.sakk = chk;
    if (!ms.length) { S.st = "over"; if (chk) { const youWin = !S.two && s.turn !== S.human; S.msg = S.two ? `Sakk-matt! ${s.turn === "w" ? "Sötét" : "Világos"} nyert.` : youWin ? "Sakk-matt – GYŐZTÉL!" : "Sakk-matt – most a gép nyert."; S.won = youWin; S.matt = true; if (youWin && S.lvl >= S.maxLvl && S.maxLvl < 24) S.maxLvl = S.lvl + 1; } else { S.msg = "Patt – döntetlen."; S.matt = false; } return; }
    S.matt = false; const rep = S.keys.filter((k) => k === S.keys[S.keys.length - 1]).length >= 3;
    if (rep) { S.st = "over"; S.msg = "Háromszori ismétlés – döntetlen."; return; } if (s.half >= 100) { S.st = "over"; S.msg = "50 lépés ütés és gyalogmozgás nélkül – döntetlen."; return; } if (M.insufficient(s)) { S.st = "over"; S.msg = "Kevés az anyag a matthoz – döntetlen."; return; }
    S.st = "play"; S.msg = chk ? "SAKK! " + (S.two ? side + " jön." : s.turn === S.human ? "Védd a királyod!" : "") : S.two ? side + " jön." : s.turn === S.human ? "Te jössz – koppints egy figurádra." : "A gép gondolkodik…";
  }
  const kiir = (x) => { S.kiir = x == null ? S.msg : x; };
  function uresre() { Object.assign(S, { s: M.initial(), hist: [], keys: [], sel: -1, moves: [], last: null, capW: [], capB: [], st: "play", hint: null, promo: null, conf: [], won: false, matt: false, menu: null }); S.keys.push(M.posKey(S.s)); status(); }
  function newGame() { befejez(); gyozelem(0); uresre(); kiir(); save(); if (kesz) { szinkron(2); kameraVissza(); } maybeAI(); }

  /* --------------- 3D: figurák és mozgásuk --------------- */
  let kesz = false, w = null, v, mu, HC, h, FE, KEP; const F = new Array(64).fill(null); let AN = [];
  const an = (d, f, veg, kes = 0) => { const q = { t: -kes, d, f, veg }; AN.push(q); return q; };
  const pos = (i, y = 0) => { const s = S.flip ? -1 : 1; return V(((i & 7) - 3.5) * s, y, ((i >> 3) - 3.5) * s); };
  const szog = (t, w2) => (t === "n" ? (w2 ? 1 : -1) * Math.PI / 2 : t === "k" || t === "q" ? .18 : 0);
  function ujFig(p, i) { const w2 = isW(p), t = p.toLowerCase(), f = mu.uj(t, w2 ? "w" : "b", 1); f.p = p; f.sz = szog(t, w2); f.G.position.copy(pos(i)); f.G.rotation.y = f.sz; v.babuk.add(f.G); return f; }
  const nyug = (f, i) => { f.G.position.copy(pos(i)); f.G.rotation.set(0, f.sz, 0); f.G.scale.setScalar(1); f.mozog = 0; };
  const glint = (p, n, o = {}) => { const c = o.c || [2.6, 1.7, .6]; HC.fx.n(n, () => { const a = Math.random() * TAU, s = (o.v || .8) * (.3 + Math.random()); return { p: [p.x + Math.cos(a) * (o.r || .2), p.y + Math.random() * (o.m || .1), p.z + Math.sin(a) * (o.r || .2)], v: [Math.cos(a) * s, (o.fel == null ? .8 : o.fel) * (.3 + Math.random()), Math.sin(a) * s], g: o.g == null ? 1.6 : o.g, le: 1.6, k: Math.random() < .6 ? KE.PONT : KE.CSILLAG, e: (o.e || .8) * (.5 + Math.random() * .8), s: [(o.s || .05) * (.6 + Math.random() * .8), .005], sz: c, add: 1, f: [.03, .6] }; }); };
  function porzik(p, n = 8) { HC.fx.n(n, () => { const a = Math.random() * TAU, s = .5 + Math.random() * .6; return { p: [p.x + Math.cos(a) * .30, .03, p.z + Math.sin(a) * .30], v: [Math.cos(a) * s, .10 + Math.random() * .16, Math.sin(a) * s], le: 3.2, k: KE.FUST + (Math.random() * 4 | 0), e: .7 + Math.random() * .5, s: [.06, .20], ro: Math.random() * TAU, vr: Math.random() - .5, sz: [.80, .74, .66], a: .30, f: [.08, .7] }; }); }
  const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _ax = V(0, 0, 0), UP = V(0, 1, 0);
  /* egy figura átlép a célhelyre; a csikóhal ugrik, a kerék gördül, a többi méltóságteljesen siklik */
  function lep(f, cel, o = {}) {
    const a = f.G.position.clone(), d = Math.hypot(cel.x - a.x, cel.z - a.z), t = f.tip, r0 = f.G.rotation.y, r1 = f.sz, ugr = o.ugr != null ? o.ugr : t === "n" ? .85 + d * .06 : 0, ido = o.ido || (ugr ? .52 : .40) + Math.min(.48, d * .075); f.mozog = 1; if (d > .01) _ax.set((cel.z - a.z) / d, 0, -(cel.x - a.x) / d); const ax = _ax.clone(), dol = Math.min(.13, .05 + d * .02), kor8 = Math.max(1, Math.round(d * .95)) * TAU / 8 * (cel.x > a.x ? -1 : 1), kz = f.r.kerek ? f.r.kerek.rotation.z : 0;
    if (!o.nema) { if (ugr) h.suh(.5, ido * .8, 0, .8); else h.csuszik(.8, ido); }
    return an(ido, (k) => { const e = kb2(k), y = ugr ? Math.sin(k * Math.PI) * ugr : lp(a.y, 0, kor(k * 2.5)) + Math.sin(k * Math.PI) * .03; f.G.position.set(lp(a.x, cel.x, e), y, lp(a.z, cel.z, e)); const dl = ugr ? Math.sin(k * TAU) * -.20 : -Math.sin(k * TAU) * dol; _q1.setFromAxisAngle(ax, dl); f.G.quaternion.copy(_q1).multiply(_q2.setFromAxisAngle(UP, r0 + rov(r1 - r0) * e)); if (f.r.kerek) f.r.kerek.rotation.z = kz * (1 - e) + kor8 * e; },
      () => { f.G.position.copy(cel); f.G.rotation.set(0, r1, 0); f.mozog = 0; if (!o.nema) { h.letesz(ugr ? 1.2 : .8); porzik(cel, ugr ? 12 : 6); if (t === "n") csepp(cel); } o.veg && o.veg(); }, o.kes || 0);
  }
  const rov = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
  function csepp(p) { HC.fx.n(12, () => { const a = Math.random() * TAU, s = .5 + Math.random() * .9; return { p: [p.x, .12, p.z], v: [Math.cos(a) * s, 1.0 + Math.random() * 1.2, Math.sin(a) * s], g: 6.5, k: KE.PONT, e: .55 + Math.random() * .25, s: [.035, .012], sz: [.75, .92, 1.1], f: [.02, .4], ta: .01, pt: 0 }; }); }
  function esik(f, i, kes = 0) { const c = pos(i); f.mozog = 1; f.G.visible = false; f.G.position.set(c.x, 3.2, c.z); an(.52, (k) => { f.G.visible = true; const y = k < .72 ? 3.0 * (1 - Math.pow(k / .72, 2)) : Math.sin((k - .72) / .28 * Math.PI) * .10; f.G.position.set(c.x, y, c.z); f.G.scale.setScalar(lp(.55, 1, kor(k * 2.2))); if (k >= .72 && !f.kop) { f.kop = 1; h.letesz(.45 + Math.random() * .3); if (Math.random() < .5) porzik(c, 3); } }, () => { f.kop = 0; nyug(f, i); }, kes); }
  function tunik(f, mod) { if (!mod) { f.torol(); return; } glint(f.G.position.clone().setY(.5), 14, { r: .15, m: .7 }); f.mozog = 1; an(.32, (k) => { f.G.scale.setScalar(Math.max(.01, 1 - k * k)); f.G.position.y = k * .35; }, () => f.torol()); }
  /* a figurák az állás szerint; mod: 0 azonnal, 1 átcsúszva, 2 felülről érkezve */
  function szinkron(mod = 0) {
    const b = S.s.b, regi = []; for (let i = 0; i < 64; i++) if (F[i] && F[i].p !== b[i]) { regi.push(F[i]); F[i] = null; } const kell = []; for (let i = 0; i < 64; i++) if (b[i] !== "." && !F[i]) kell.push(i);
    kell.forEach((i) => { let j = -1, bd = 1e9; const c = pos(i); regi.forEach((f, k) => { if (f.p !== b[i]) return; const d = f.G.position.distanceTo(c); if (d < bd) { bd = d; j = k; } }); if (j < 0) return; const f = regi.splice(j, 1)[0]; F[i] = f; if (mod) lep(f, c, { nema: 1, ido: .45, ugr: f.tip === "n" ? .5 : 0 }); });
    regi.forEach((f) => tunik(f, mod)); let n = 0; kell.forEach((i) => { if (!F[i]) { F[i] = ujFig(b[i], i); if (mod) esik(F[i], i, mod === 2 ? (n++) * .024 : .15); } }); if (!mod) for (let i = 0; i < 64; i++) if (F[i]) nyug(F[i], i);
  }
  /* minden folyamatban lévő mozgás azonnali lezárása (új játék, visszalépés, forgatás előtt) */
  function befejez() { if (!kesz) return; G.zar = 1; if (HC.megy) HC.ugrik(); G.zar = 0; const L = AN; AN = []; L.forEach((q) => { if (q.torol) q.torol(); }); S.anim = 0; G.harc = null; G.huz = null; for (const f of v.babuk.children.slice()) { const g = [...F].find((q) => q && q.G === f); if (!g) f.removeFromParent(); } for (let i = 0; i < 64; i++) if (F[i]) { if (!F[i].G.parent) v.babuk.add(F[i].G); nyug(F[i], i); F[i].G.visible = true; } HC.fx.torol(); }
  const G = { harc: null, huz: null, ptr: new Map(), gyo: 0, gyoT: 0, tz: 0, hud: 0, be: 0, tet: 0, rajzolt: 0, zar: 0, cs: 0, forg: 0 };

  /* --------------- lépés végrehajtása --------------- */
  function doMove(m, fromAI) {
    const before = S.s; S.hist.push({ s: before, capW: S.capW.slice(), capB: S.capB.slice(), last: S.last }); S.s = M.apply(before, m); S.keys.push(M.posKey(S.s)); if (m.c !== ".") (isW(m.c) ? S.capW : S.capB).push(m.c);
    S.last = { f: m.f, t: m.t }; S.sel = -1; S.moves = []; S.hint = null; status(); save(); if (S.st === "play") kiir(S.two || S.s.turn === S.human ? "" : "A gép gondolkodik…"); else kiir("");
    if (!kesz) { szinkronJel(); return; } S.anim = 1; const f = F[m.f]; F[m.f] = null; const at = m.ep ? m.t + (before.turn === "w" ? 8 : -8) : m.t, cel = pos(m.t);
    const vege = () => { const tov = () => { S.anim = 0; lezar(); }; if (m.promo) atvalt(m, tov); else tov(); };
    if (m.c !== ".") {
      const b = F[at]; F[at] = null;
      if (B.harc) csata(f, b, pos(at), null, () => { F[m.t] = f; if (m.ep) lep(f, cel, { veg: vege }); else { nyug2(f, m.t); vege(); } });
      else { F[m.t] = f; const d = cel.clone().sub(f.G.position).setY(0), hossz = d.length(); d.normalize(); const ido = (f.tip === "n" ? .52 : .40) + Math.min(.48, hossz * .075); lep(f, cel, { veg: vege }); an(.01, () => {}, () => kiut(b, d), ido * .62); }
    } else {
      F[m.t] = f; if (m.castle) { const row = before.turn === "w" ? 56 : 0, r = F[row + (m.castle === "K" ? 7 : 0)]; F[row + (m.castle === "K" ? 7 : 0)] = null; const rt = row + (m.castle === "K" ? 5 : 3); F[rt] = r; lep(f, cel, { ido: .8 }); lep(r, pos(rt), { ugr: 1.25, ido: .85, kes: .18, veg: vege }); } else lep(f, cel, { veg: vege });
    }
    if (!fromAI) maybeAI();
  }
  const szinkronJel = () => { kiir(); };
  /* a harc végén a győztes finoman visszafordul a táblán megszokott irányába */
  function nyug2(f, i) { f.G.position.copy(pos(i)); f.G.scale.setScalar(1); f.G.visible = true; const r0 = f.G.rotation.y, d = rov(f.sz - r0); f.mozog = 1; an(.30, (k) => { f.G.rotation.set(0, r0 + d * kb2(k), 0); }, () => { f.G.rotation.set(0, f.sz, 0); f.mozog = 0; }); }
  /* gyors ütés (kikapcsolt harcjeleneteknél): a leütött figura kirepül és csillámporrá foszlik */
  function kiut(b, d) { h.fem(.7, 560, .6); h.nehez(.45); const a = b.G.position.clone(), r0 = b.G.rotation.y, ax = V(d.z, 0, -d.x); b.mozog = 1; glint(a.clone().setY(.4), 12, { v: 1.4, c: isW(b.p) ? [1.8, 2, 2.3] : [2.6, 1.7, .6] }); an(.55, (k) => { b.G.position.set(a.x + d.x * k * 1.5, Math.sin(k * Math.PI * .85) * .75, a.z + d.z * k * 1.5); b.G.quaternion.copy(_q1.setFromAxisAngle(ax, k * 2.6)).multiply(_q2.setFromAxisAngle(UP, r0)); b.G.scale.setScalar(k < .6 ? 1 : Math.max(.01, 1 - (k - .6) / .4)); }, () => { glint(b.G.position.clone(), 26, { v: 1.2, r: .1, m: .3, c: isW(b.p) ? [1.8, 2, 2.3] : [2.6, 1.7, .6] }); b.torol(); }).torol = () => b.torol(); }
  /* gyalogátváltozás: arany fényoszlopban új figura születik */
  function atvalt(m, veg) { const f = F[m.t], p = pos(m.t), u = ujFig(m.promo, m.t); u.G.visible = false; F[m.t] = u; h.varazs(1, 1.5, 0, 392); f.mozog = u.mozog = 1; let cs = 0; an(1.15, (k) => { const q = k * 1.15; cs += .5; if (k < .8) glint(p.clone().setY(q * 1.3), 3, { r: .34, v: .25, fel: 1.7, g: -.4, e: 1.0, s: .06 }); f.G.rotation.y = f.sz + k * k * 14; f.G.scale.setScalar(Math.max(.01, 1 - sima(.25, .5, k))); f.G.position.y = sima(0, .5, k) * .5; if (k > .45) { u.G.visible = true; const e = kor((k - .45) / .5); u.G.scale.setScalar(Math.max(.01, tul(e, 1.4))); u.G.rotation.y = u.sz + (1 - e) * (1 - e) * 9; u.G.position.y = (1 - e) * .5; } }, () => { f.torol(); nyug(u, m.t); h.harang(.8, 0, 784); glint(p.clone().setY(.4), 30, { v: 1.4, r: .3, m: .8 }); veg(); }).torol = () => f.torol(); }
  /* egy harcjelenet: a két táblabeli figura elrejtve, helyettük a részletes harcosok küzdenek */
  function csata(a, b, cel, jel, utan) {
    const pa = a.G.position.clone(), pb = b.G.position.clone(), ra = a.G.rotation.y, rb = b.G.rotation.y; G.harc = { a: a.tip, b: b.tip, cim: harcCim(a.tip + "-" + b.tip), t: 0 }; G.cs++; S.sel = -1; S.menu = S.menu === "main" ? null : S.menu; h.dob(.8); a.mozog = b.mozog = 1; const q = an(.05, () => {}, () => { a.G.visible = b.G.visible = false;
    HC.indit({ a: { t: a.tip, cs: a.cs, x: pa.x, z: pa.z, ry: ra }, b: { t: b.tip, cs: b.cs, x: pb.x, z: pb.z, ry: rb }, jel, mag: (Math.random() * 1e9) | 0, kesz: () => { G.harc = null; b.torol(); a.G.visible = true; a.G.position.copy(cel); a.G.rotation.set(0, rov((HC.A.G.rotation.y || 0) + HC.ang), 0); a.G.scale.setScalar(1); if (G.zar) return; utan(); } }); }); q.torol = () => { G.harc = null; b.torol(); };
  }
  /* a lépés lezárása: sakk, matt-jelenet, kiírás, ünneplés */
  function lezar() {
    if (S.st === "over" && S.matt) { mattJelenet(() => { kiir(); unnep(); save(); }); return; } kiir(S.thinking ? "A gép gondolkodik…" : null); if (S.st === "over") unnep(); else if (S.sakk) { h.harang(.7, 0, 660); h.nehez(.3); } maybeAI();
  }
  function unnep() { gyozelem(1); if (S.matt && (S.two || S.won)) { env.kattan && B.hang && env.gyozelem && env.gyozelem(); konfetti(); G.tz = .2; } }
  function konfetti() { for (let k = 0; k < 70; k++) S.conf.push({ x: Math.random(), y: -Math.random() * .3, vx: (Math.random() - .5) * .1, vy: .12 + Math.random() * .2, r: Math.random() * TAU, vr: (Math.random() - .5) * 6, f: k % 4 }); }
  /* matt: a sakkot adó figura külön jelenetben győzi le a királyt */
  function mattJelenet(utan) {
    const ki = M.kingSq(S.s, S.s.turn), by = S.s.turn === "w" ? "b" : "w"; let a = -1; if (B.harc) { const ad = (i) => { const p = S.s.b[i]; if (p === "." || colorOf(p) !== by || p.toLowerCase() === "k") return false; const n = M.clone(S.s); for (let j = 0; j < 64; j++) if (j !== i && colorOf(n.b[j]) === by) n.b[j] = by === "w" ? "P" : "p"; for (let j = 0; j < 64; j++) if (j !== i && n.b[j] === (by === "w" ? "P" : "p")) { const r = Math.abs((j >> 3) - (ki >> 3)), c = Math.abs((j & 7) - (ki & 7)); if (r === 1 && c === 1) n.b[j] = by === "w" ? "K" : "k"; } const alone = M.clone(S.s); for (let j = 0; j < 64; j++) if (j !== i && j !== ki && colorOf(alone.b[j]) === by) alone.b[j] = colorOf(alone.b[j]) === "w" ? "X" : "x"; return M.attacked(alone, ki, by); }; const t = S.last ? S.last.t : -1; if (t >= 0 && ad(t)) a = t; else for (let i = 0; i < 64; i++) if (ad(i)) { a = i; break; } }
    const kf = F[ki], af = a >= 0 ? F[a] : null; if (!kf || !af) { if (kf) { S.anim = 1; const r0 = kf.G.rotation.y; kf.mozog = 1; h.nehez(.8); an(.9, (k) => { kf.G.quaternion.copy(_q1.setFromAxisAngle(V(1, 0, 0), kb2(k) * 1.45)).multiply(_q2.setFromAxisAngle(UP, r0)); kf.G.position.y = Math.sin(kb2(k) * 1.45) * .10; }, () => { h.bumm(.4); S.anim = 0; utan(); }); } else utan(); return; }
    S.anim = 1; F[ki] = null; const haza = pos(a); an(.35, () => {}, () => { csata(af, kf, pos(ki), null, () => { lep(af, haza, { ido: .7, nema: 1, veg: () => { S.anim = 0; utan(); } }); }); });
  }
  /* a győzelmi kameraállás be- és kikapcsolása */
  function gyozelem(b) { G.gyo = b; if (b) G.gyoT = 0; else if (kesz && G.este) { G.este = 0; HC.fenyIr(Object.assign({ szin: [1, 1, 1] }, NAPPAL)); } }
  function maybeAI() {
    if (S.two || S.st !== "play" || S.s.turn === S.human || S.thinking) return; S.thinking = true; if (!S.anim) kiir("A gép gondolkodik…"); const ply = S.hist.length;
    setTimeout(() => {
      if (S.two || S.s.turn === S.human || S.hist.length !== ply || S.st !== "play" || zarva) { S.thinking = false; return; }
      gondol(S.s, S.lvl, (m) => { const var_ = () => { if (zarva) { S.thinking = false; return; } if (S.anim || !kesz) return setTimeout(var_, 60); S.thinking = false; if (m && S.st === "play" && S.hist.length === ply && S.s.turn !== S.human && !S.two) doMove(m, true); else { status(); kiir(); maybeAI(); } }; var_(); });
    }, 380);
  }
  function undo() { if (S.thinking || !S.hist.length) return; befejez(); gyozelem(0); const n = S.two ? 1 : Math.min(S.hist.length, S.s.turn === S.human ? 2 : 1); for (let k = 0; k < n; k++) { const e = S.hist.pop(); S.s = e.s; S.capW = e.capW; S.capB = e.capB; S.last = e.last; S.keys.pop(); } S.sel = -1; S.moves = []; S.conf = []; S.menu = null; S.hint = null; S.promo = null; status(); kiir(); save(); if (kesz) szinkron(1); maybeAI(); }
  function hint() { if (S.st !== "play" || S.thinking || S.hinting || S.anim || (!S.two && S.s.turn !== S.human)) return; S.hinting = true; kiir("💡 Gondolkodom…"); const ply = S.hist.length; gondol(S.s, 20, (m) => { S.hinting = false; if (m && S.hist.length === ply) { S.hint = { f: m.f, t: m.t, t0: S.t }; kiir(`💡 ${NAME[m.p.toLowerCase()].split(" ")[0]} · ${sqName(m.f)} → ${sqName(m.t)}`); } else kiir(); }); }
  const setLvl = (l) => { S.lvl = Math.max(1, Math.min(S.maxLvl, l)); S.menu = null; newGame(); };
  /* a tábla megfordítása: a márványtábla valóban körbefordul a stégen */
  function fordit(anim) { befejez(); S.sel = -1; S.moves = []; const cel = !S.flip; if (!kesz) { S.flip = cel; return; } if (!anim) { S.flip = cel; v.fordit(cel); szinkron(0); return; } S.anim = 1; h.csuszik(1.4, 1.1); G.forg = 1; an(1.15, (k) => { v.tabla.rotation.y = kb2(k) * Math.PI; }, () => { G.forg = 0; v.tabla.rotation.y = 0; S.flip = cel; v.fordit(cel); szinkron(0); S.anim = 0; h.letesz(.8); maybeAI(); }).torol = () => { G.forg = 0; v.tabla.rotation.y = 0; }; }

  /* --------------- jelölések a táblán --------------- */
  const SZN = { sel: [1.15, .74, .16], lep: [1.0, .66, .16], ut: [1.5, .16, .10], sakk: [1.5, .10, .08], tipp: [.16, .62, 1.35], utolso: [.85, .55, .14] };
  function jelol() { const J2 = v.jel, tesz = (i, c, k) => { const j = (S.flip ? 63 - i : i) * 4; J2[j] = c[0]; J2[j + 1] = c[1]; J2[j + 2] = c[2]; J2[j + 3] = k; }; J2.fill(0); if (G.forg || HC.megy) { v.jelT.needsUpdate = true; return; } if (S.last) { tesz(S.last.f, SZN.utolso, 1); tesz(S.last.t, SZN.utolso, 1); } if (S.sakk && !S.anim && S.st === "play") tesz(M.kingSq(S.s, S.s.turn), SZN.sakk, 5); if (S.hint) { if (S.t - S.hint.t0 < 7) { tesz(S.hint.f, SZN.tipp, 4); tesz(S.hint.t, SZN.tipp, 5); } else { S.hint = null; if (!S.anim) kiir(); } } if (S.sel >= 0) { S.moves.forEach((m) => tesz(m.t, m.c !== "." ? SZN.ut : SZN.lep, m.c !== "." ? 3 : 2)); tesz(S.sel, SZN.sel, 4); } v.jelT.needsUpdate = true; }

  /* --------------- elrendezés és kamera --------------- */
  let L = null; const KA = { y: 0, e: 0, z: 1, cy: 0, ce: 0, cz: 1 };
  function elrendez(W, H) {
    const hd = env.hd(), top = env.top(), land = W > H * 1.12, u = land ? kor(Math.min(W / 1280, H / 760), .72, 1.9) : kor(W / 390, .84, 1.75), alja = env.alja ? env.alja() : 0; const o = { W, H, land, u, erem: [], alja };
    const E = [["menu", "menu", T("☰ Menü ▾").replace(/[☰▾✕]/g, "").trim()], ["lvlm", "szint", T(`${S.lvl}. szint`)], ["undo", "vissza", T("↶ Visszalépés").replace(/^\W+/u, "").replace("↶", "").trim()], ["hint", "lampas", T("Ötlet")], ["harcok", "harc", T("Harcok")], ["flip", "forgat", T("Forgatás")]]; if (land) E.push(["hang", "hang", T("Hang")]);
    if (land) { const n = E.length, fel = H - 20; let d = Math.max(44, 62 * u), koz = 22 * u; if (n * (d + koz) > fel) { koz = 6; d = Math.min(d, fel / n - koz); } o.cimke = koz >= 14 ? 12.5 * u : 0; const x = W - d / 2 - 14 * u, y0 = Math.max(10 + d / 2, (H - n * (d + koz)) / 2 * .55 + d / 2); E.forEach((e, i) => o.erem.push({ id: e[0], n: e[1], c: e[2], x, y: y0 + i * (d + koz), d })); o.eremW = d + 22 * u;
      const pw = Math.min(600 * u, W - 2 * Math.max(hd.right + 14, o.eremW + 10)), ph = 50 * u; o.pl = { x: W / 2 - pw / 2, y: 10, w: pw, h: ph }; const tw = 38 * u; o.talca = [{ x: 14 * u, y: hd.bottom + 16 * u, s: tw, osz: 4 }, { x: 14 * u, y: hd.bottom + 16 * u + tw * 5.2, s: tw, osz: 4 }]; o.bizt = { x0: W * .015, x1: W * .985, y0: 12 + ph, y1: H - 3 }; o.em = 54; o.fov = 33; }
    else { const n = E.length, koz = 6 * u, d = Math.min(62 * u, (W - 14 - (n - 1) * koz) / n), sor = d + 19 * u, y = H - alja - 8 - sor + d / 2; o.cimke = 12.5 * u; const x0 = W / 2 - (n * d + (n - 1) * koz) / 2 + d / 2; E.forEach((e, i) => o.erem.push({ id: e[0], n: e[1], c: e[2], x: x0 + i * (d + koz), y, d })); const ph = 48 * u, pw = Math.min(W - 14, 520 * u); o.pl = { x: W / 2 - pw / 2, y: top, w: pw, h: ph }; const ts = 30 * u; o.talca = [{ x: 10, y: top + ph + 6, s: ts, osz: 16 }, { x: 10, y: H - alja - 8 - sor - ts * 1.28 - 6, s: ts, osz: 16 }]; o.bizt = { x0: 2, x1: W - 2, y0: top + ph + ts * 1.3 + 10, y1: H - alja - 8 - sor - ts * 1.3 - 10 }; o.em = 64; o.fov = 38; }
    /* a kamera úgy áll be, hogy a teljes tábla (figurákkal) a szabad területre essen */
    const b = o.bizt, a = W / H, e = o.em * Math.PI / 180, se = Math.sin(e), ce = Math.cos(e), P = []; (land ? [[5, -.25, 5], [5, 0, -5], [3.95, 1.9, -3.5], [3.95, 1.9, 3.5], [0, -.30, 5]] : [[4.60, 0, 4.2], [4.6, 0, -4.9], [3.95, 1.9, -3.5], [3.95, 1.9, 3.5], [0, -.25, 5]]).forEach(([x, y, z]) => { P.push([x, y, z], [-x, y, z]); });
    let d = 15, fov = o.fov * Math.PI / 180, cx = 0, cy = 0; for (let k = 0; k < 30; k++) { const th = Math.tan(fov / 2); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const [x, y, z] of P) { const vy = y - d * se, vz = z - d * ce, zc = -(vy * se + vz * ce), X = x / zc / (th * a), Y = (vy * ce - vz * se) / zc / th; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } const r = Math.max((x1 - x0) / 2 * W / (b.x1 - b.x0), (y1 - y0) / 2 * H / (b.y1 - b.y0)); d *= lp(1, r, .85); cx = (x0 + x1) / 2; cy = (y0 + y1) / 2; }
    /* nézetablak-eltolás: a kép közepéből a szabad terület közepébe */
    const lz = 1; o.alap = { y: 0, e, d, ly: 0, fov: o.fov, ox: (cx + 1) / 2 - (b.x0 + b.x1) / 2 / W, oy: (1 - cy) / 2 - lp((b.y0 + b.y1) / 2, 0, 0) / H, lz }; return o;
  }
  const kever = (a, b, k) => { const o = {}; for (const n of ["y", "e", "d", "ly", "fov", "ox", "oy"]) o[n] = lp(a[n], b[n], k); return o; };
  function kameraVissza() { KA.y = KA.e = 0; KA.z = 1; }
  function kamera(dt) {
    if (!L || HC.megy) return false; const k = 1 - Math.exp(-dt * 9), o0 = [KA.cy, KA.ce, KA.cz]; KA.cy = lp(KA.cy, KA.y, k); KA.ce = lp(KA.ce, KA.e, k); KA.cz = lp(KA.cz, KA.z, k); const A = L.alap, port = !L.land; let p = { y: KA.cy, e: kor(A.e + KA.ce, .16, 1.52), d: A.d * KA.cz, ly: A.ly, fov: A.fov, ox: A.ox, oy: A.oy };
    /* bevezető: a borítókép szögéből emelkedik fel */
    if (G.be < 1) { G.be = Math.min(1, G.be + dt / 2.7); const q = { y: .40, e: .19, d: port ? 17 : 12.2, ly: port ? 1.5 : .95, fov: port ? 46 : 36, ox: 0, oy: port ? -.02 : .02 }; p = kever(q, p, kb2(kb2(G.be))); }
    /* győzelem után alacsony, lassan ringó nézet a naplementével */
    G.gyoK = kor((G.gyoK || 0) + (G.gyo ? dt / 2.6 : -dt / 1.1)); if (G.gyoK > 0) { G.gyoT += dt; const q = { y: Math.sin(G.gyoT * .16) * .40, e: port ? .17 : .155, d: port ? 21 : 14.6, ly: port ? 3.0 : 2.6, fov: port ? 48 : 42, ox: 0, oy: port ? .04 : 0 }; p = kever(p, q, kb2(G.gyoK)); }
    const c = v.kam, ce = Math.cos(p.e); c.l.set(0, p.ly, 0); c.p.set(Math.sin(p.y) * ce * p.d, p.ly + Math.sin(p.e) * p.d, Math.cos(p.y) * ce * p.d); c.fov = p.fov; c.r = 0; c.elt = [p.ox, p.oy]; return G.be < 1 || (G.gyoK > 0) || Math.abs(KA.cy - o0[0]) + Math.abs(KA.ce - o0[1]) + Math.abs(KA.cz - o0[2]) > 1e-4;
  }

  /* --------------- mit érint a mutató? --------------- */
  function celpont(x, y) {
    const r = v.sugar(x / L.W, y / L.H), o = r.origin, d = r.direction, t = -o.y / d.y; let sik = -1, pt = null, koz = 9; if (t > 0) { pt = V(o.x + d.x * t, 0, o.z + d.z * t); const c = Math.floor(pt.x + 4), rr = Math.floor(pt.z + 4); if (c >= 0 && c < 8 && rr >= 0 && rr < 8) { const i = rr * 8 + c; sik = S.flip ? 63 - i : i; koz = Math.hypot(pt.x - (c - 3.5), pt.z - (rr - 3.5)); } }
    let test = -1, tb = 1e9; const a = d.x * d.x + d.z * d.z; for (let i = 0; i < 64; i++) { const f = F[i]; if (!f || !f.G.visible) continue; const p = f.G.position, R = GOLY[f.tip], hh = MAG[f.tip] * SK[f.tip], ox = o.x - p.x, oz = o.z - p.z, tc = -(ox * d.x + oz * d.z) / a, qx = ox + d.x * tc, qz = oz + d.z * tc, q2 = qx * qx + qz * qz; if (q2 > R * R) continue; const s = Math.sqrt((R * R - q2) / a), y1 = o.y + d.y * (tc - s) - p.y, y2 = o.y + d.y * (tc + s) - p.y; if (Math.max(y1, y2) < 0 || Math.min(y1, y2) > hh) continue; if (tc - s < tb) { tb = tc - s; test = i; } } return { sik, test, pt, koz };
  }
  /* a megérintett mező: a figura teste is számít, de a gyűrűs célmező közepe mindig elsőbbséget kap */
  function mezo(x, y) { const c = celpont(x, y), jo = (i) => i >= 0 && S.moves.some((m) => m.t === i); if (jo(c.sik) && (c.koz < .34 || !jo(c.test))) { if (c.test >= 0 && c.test !== c.sik && c.koz >= .34 && S.s.b[c.test] !== "." && colorOf(S.s.b[c.test]) === S.s.turn) return c.test; return c.sik; } if (jo(c.test)) return c.test; return c.test >= 0 ? c.test : c.sik; }
  const sajat = (i) => i >= 0 && S.s.b[i] !== "." && colorOf(S.s.b[i]) === S.s.turn, johet = () => kesz && S.st === "play" && !S.anim && !S.thinking && (S.two || S.s.turn === S.human);
  function valaszt(i) { S.sel = i; S.moves = M.legal(S.s).filter((m) => m.f === i); S.hint = null; if (B.hang && env.pukk) env.pukk(); const n = NAME[S.s.b[i].toLowerCase()]; kiir(`${n[0].toUpperCase() + n.slice(1)} – ${S.moves.length ? S.moves.length + " lehetséges lépés" : "nem léphet"}`); }
  function lepjen(i) { const tg = S.moves.filter((m) => m.t === i); if (!tg.length) return false; if (tg.length > 1 && tg[0].promo) { S.promo = { m: tg[0], list: tg }; return true; } doMove(tg[0]); return true; }

  /* --------------- kezelőfelület --------------- */
  const inR = (b, x, y) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  const OPP = [["opp_w", "♙ Világossal a gép ellen", () => !S.two && S.human === "w", ["wk"]], ["opp_b", "♟ Sötéttel a gép ellen", () => !S.two && S.human === "b", ["bk"]], ["opp_2", "👥 Két játékos egy eszközön", () => S.two, ["wk", "bk"]]];
  const jeltelen = (s) => s.replace(/^[^\p{L}\p{N}]+/u, "").replace(/[\s▸▾]+$/u, "");
  function sorGomb(g, id, x, y, wd, hh, lb, o = {}) { FE.gomb(g, x, y, wd, hh, o.arany); let tx = x + hh * .55; if (o.erem) { FE.erem(g, o.erem, x + hh * .62, y + hh / 2, hh * .74, { arnyek: false, athuz: o.athuz }); tx = x + hh * 1.12; } if (o.kep) { o.kep.forEach((k, i) => bely(g, k, x + hh * (.62 + i * .42), y + hh * .5, hh * .92)); tx = x + hh * (1.12 + (o.kep.length - 1) * .42); } const jobb = o.pipa ? hh * .75 : hh * .35; if (o.kozep) FE.ir(g, lb, x + wd / 2, y + hh / 2, o.px, { max: wd - hh * .8, sz: o.arany ? "#2a1a04" : "#fff", arny: o.arany ? 0 : 1 }); else FE.ir(g, lb, tx, y + hh / 2, o.px, { i: "left", max: x + wd - jobb - tx, sz: o.arany ? "#2a1a04" : o.pipa ? ARANY : "#fff", arny: o.arany ? 0 : 1 }); if (o.pipa) FE.ir(g, "✓", x + wd - hh * .52, y + hh / 2, o.px * 1.15, { sz: ARANY }); S.btn.push({ id, x, y, w: wd, h: hh }); }
  function bely(g, k, cx, cy, hh) { const c = KEP && KEP[k]; if (!c) return; if (k[1] === "p") { cy += hh * .09; hh *= .78; } const w2 = hh * c.width / c.height; g.imageSmoothingQuality = "high"; g.drawImage(c, cx - w2 / 2, cy - hh / 2, w2, hh); }
  function menuRajz(g, W, H) {
    if (!S.menu) return; const u = L.u, sarok = 58 * Math.min(u, 1.25); g.fillStyle = "rgba(2,8,20,.50)"; g.fillRect(0, 0, W, H); const px = (n) => n * u; S.btn = S.btn.filter((b) => b.id === "menu" || b.id === "lvlm");
    if (S.menu === "main") {
      const R = [["new", jeltelen(T("⚓ Új játék")), { arany: 1, kozep: 1 }], ["undo", jeltelen(T("↶ Visszalépés")), { erem: "vissza" }], ["hint", jeltelen(T("💡 Ötlet a következő lépéshez")), { erem: "lampas" }], ["lvlm", jeltelen(T(`🎖 Nehézségi szint: ${S.lvl}/24 ▸`)), { erem: "szint" }], ...OPP.map((o) => [o[0], jeltelen(T(o[1])), { kep: o[3], pipa: o[2]() }]), ["harcok", T(B.harc ? "Harcjelenetek: be" : "Harcjelenetek: ki"), { erem: "harc", athuz: !B.harc }], ["hang", T(B.hang ? "Hang: be" : "Hang: ki"), { erem: "hang", athuz: !B.hang }], ["flip", jeltelen(T("⇅ Tábla forgatása")), { erem: "forgat" }], ["alapnezet", T("Alapnézet"), { erem: "nezet" }], ["legend", jeltelen(T("❔ Melyik figura melyik bábu?")), { kep: ["bn"] }]];
      const hely = L.land ? H - 24 : L.erem[0].y - L.erem[0].d / 2 - 12 - env.top(), bel = sarok * .62; let rh = px(47), kz = px(6), osz = 1; const mag = (n) => Math.ceil(R.length / n) * (rh + kz) - kz + 2 * bel; if (mag(1) > hely) { if (W > 560) { osz = 2; if (mag(2) > hely) rh = (hely - 2 * bel + kz) / Math.ceil(R.length / 2) - kz; } else rh = Math.max(34, (hely - 2 * bel + kz) / R.length - kz); }
      const cw = Math.min(px(380), (W - 20 - 2 * bel - (osz - 1) * 12) / osz), pw = cw * osz + (osz - 1) * 12 + 2 * bel, ph = mag(osz), x = W / 2 - pw / 2, y = L.land ? (H - ph) / 2 : env.top() + Math.max(0, (hely - ph) / 2); FE.panel(g, x, y, pw, ph, sarok); const n1 = Math.ceil(R.length / osz); R.forEach(([id, lb, o], k) => sorGomb(g, id, x + bel + Math.floor(k / n1) * (cw + 12), y + bel + (k % n1) * (rh + kz), cw, rh, lb, Object.assign({ px: Math.min(px(17), rh * .40) }, o)));
    } else if (S.menu === "lvl") {
      const osz = L.land ? 8 : 4, sr = 24 / osz, bel = sarok * .66, fej = px(66), hely = L.land ? H - 20 : L.erem[0].y - L.erem[0].d / 2 - 10 - env.top(), pw = Math.min(W - 14, L.land ? px(900) : 520 * u), cw = (pw - 2 * bel - (osz - 1) * px(8)) / osz, ch = Math.min(px(74), (hely - fej - 2 * bel - (sr - 1) * px(8)) / sr), ph = fej + 2 * bel + sr * ch + (sr - 1) * px(8), x = W / 2 - pw / 2, y = L.land ? (H - ph) / 2 : env.top() + Math.max(0, (hely - ph) / 2);
      FE.panel(g, x, y, pw, ph, sarok); FE.ir(g, `Nehézségi szint – elérve: ${S.maxLvl}/24`, W / 2, y + bel + px(14), px(20), { sz: ARANY, max: pw - 2.4 * sarok, s: SER, v: 700 }); FE.ir(g, "Győzelemmel nyílik a következő", W / 2, y + bel + px(37), px(13), { sz: "rgba(255,255,255,.85)", max: pw - 2 * bel, v: 600 }); FE.ir(g, "bármelyik elért szintet választhatod", W / 2, y + bel + px(53), px(13), { sz: "rgba(255,255,255,.85)", max: pw - 2 * bel, v: 600 });
      for (let l = 1; l <= 24; l++) { const c = (l - 1) % osz, r = Math.floor((l - 1) / osz), bx = x + bel + c * (cw + px(8)), by = y + bel + fej + r * (ch + px(8)), open = l <= S.maxLvl, cur = l === S.lvl; csempe(g, bx, by, cw, ch, cur, open); FE.ir(g, open ? String(l) : "🔒", bx + cw / 2, by + ch * .38, ch * (open ? .44 : .30), { sz: cur ? "#2a1a04" : open ? "#fff" : "rgba(255,255,255,.5)", s: open ? SER : SANS, arny: cur ? 0 : 1 }); FE.ir(g, rang(l), bx + cw / 2, by + ch * .77, Math.max(9.5, ch * .17), { sz: cur ? "#2a1a04" : open ? ARANY : "rgba(255,255,255,.35)", max: cw - 8, v: 700, arny: cur ? 0 : 1 }); if (open) S.btn.push({ id: "L" + l, x: bx, y: by, w: cw, h: ch }); }
    } else if (S.menu === "legend") {
      const LI = [["k", "Király", "kapitány"], ["q", "Vezér", "királynő koronával"], ["r", "Bástya", "világítótorony"], ["b", "Futó", "kormánykerék"], ["n", "Huszár", "csikóhal"], ["p", "Gyalog", "kikötőbak kötéllel"]], osz = L.land ? 2 : 1, sr = 6 / osz, bel = sarok * .66, fej = px(40), hely = L.land ? H - 20 : L.erem[0].y - L.erem[0].d / 2 - 10 - env.top(), pw = Math.min(W - 14, L.land ? px(860) : 520 * u), rh = Math.min(px(L.land ? 128 : 92), (hely - fej - 2 * bel) / sr), ph = fej + 2 * bel + sr * rh, x = W / 2 - pw / 2, y = L.land ? (H - ph) / 2 : env.top() + Math.max(0, (hely - ph) / 2), cw = (pw - 2 * bel) / osz;
      FE.panel(g, x, y, pw, ph, sarok); FE.ir(g, "A figurák és a bábuk", W / 2, y + bel + px(12), px(21), { sz: ARANY, s: SER, v: 700, max: pw - 2.4 * sarok }); LI.forEach(([t, n1, n2], k) => { const bx = x + bel + Math.floor(k / sr) * cw, by = y + bel + fej + (k % sr) * rh; bely(g, "w" + t, bx + rh * .42, by + rh * .5, rh * .98); bely(g, "b" + t, bx + rh * 1.10, by + rh * .5, rh * .98); FE.ir(g, n1, bx + rh * 1.62, by + rh * .36, px(20), { i: "left", s: SER, v: 700, max: cw - rh * 1.7 }); FE.ir(g, n2, bx + rh * 1.62, by + rh * .64, px(14.5), { i: "left", v: 600, sz: "rgba(255,226,170,.95)", max: cw - rh * 1.7 }); }); S.btn.push({ id: "close", x, y, w: pw, h: ph });
    }
  }
  function csempe(g, x, y, wd, hh, cur, open) { const r = Math.min(14, hh * .2); g.beginPath(); g.roundRect ? g.roundRect(x, y, wd, hh, r) : g.rect(x, y, wd, hh); const q = g.createLinearGradient(0, y, 0, y + hh); if (cur) { q.addColorStop(0, "#ffe9a8"); q.addColorStop(.5, "#e0ac3c"); q.addColorStop(1, "#b07a1c"); } else if (open) { q.addColorStop(0, "#1c3f86"); q.addColorStop(1, "#07183f"); } else { q.addColorStop(0, "rgba(20,34,66,.75)"); q.addColorStop(1, "rgba(6,14,34,.75)"); } g.fillStyle = q; g.fill(); g.strokeStyle = cur ? "#fff2c4" : open ? "rgba(233,190,96,.95)" : "rgba(160,140,100,.35)"; g.lineWidth = open ? 1.8 : 1; g.stroke(); }
  function talcak(g) { const srt = (l) => l.slice().sort((a, b) => VAL[b.toLowerCase()] - VAL[a.toLowerCase()]), fel = S.flip ? S.capB : S.capW, le = S.flip ? S.capW : S.capB, sum = (l) => l.reduce((a, p) => a + VAL[p.toLowerCase()], 0), d = Math.round((sum(S.capB) - sum(S.capW)) / 100); [fel, le].forEach((l0, k) => { const t = L.talca[k], l = srt(l0), dx = L.land ? t.s * .92 : Math.min(t.s * .72, (L.W - 70) / 16); l.forEach((p, i) => { const c = i % t.osz, r = Math.floor(i / t.osz); bely(g, (isW(p) ? "w" : "b") + p.toLowerCase(), t.x + t.s * .5 + c * dx, t.y + t.s * .64 + r * t.s * 1.22, t.s * 1.28); }); const el = (k === 0) === S.flip ? d : -d; if (el >= 1 && l.length) { const n = Math.min(l.length, t.osz), r = Math.floor((l.length - 1) / t.osz); FE.ir(g, "+" + el, L.land ? t.x + ((l.length - 1) % t.osz + 1) * dx + 6 : t.x + n * dx + t.s * .55, t.y + t.s * .70 + (L.land ? r * t.s * 1.22 : 0), t.s * .56, { i: "left", sz: ARANY }); } }); }
  function harcRajz(g, W, H, dt) {
    G.szel = kor((G.szel || 0) + (G.harc && HC.t < HC.d + .25 ? dt * 2.4 : -dt * 3)); const a = kb2(G.szel); if (a < .01) return; const u = L.u, b1 = Math.round((L.land ? H * .075 : Math.max(H * .155, env.top() + 72 * u)) * a), bh = Math.round((L.land ? H * .075 : H * .105 + (L.alja || 0) * .5) * a); g.fillStyle = "#000"; g.fillRect(0, 0, W, b1); g.fillRect(0, H - bh, W, bh + 1); g.fillStyle = `rgba(214,166,72,${.8 * a})`; g.fillRect(0, b1, W, 1.5); g.fillRect(0, H - bh - 1.5, W, 1.5);
    if (!G.harc) return; G.harc.t += dt; const t = G.harc.t, k = sima(.25, .7, t) * (1 - (L.land ? sima(3.0, 3.6, t) : sima(HC.d - .3, HC.d + .1, HC.t))), M1 = L.land ? 30 * u : 25 * u, y = L.land ? b1 + 34 * u : b1 - 48 * u; g.save();
    if (k > .01) { g.globalAlpha = k; const A1 = T(BABU[G.harc.a]), B1 = T(BABU[G.harc.b]); g.font = `700 ${M1}px ${SER}`; const e = 26 * u; FE.erem(g, "harc", W / 2, y, 44 * u, {}); g.textBaseline = "middle"; const ny = (1 - sima(.25, .8, t)) * 60 * u, mx = W / 2 - e - 14; FE.ir(g, A1, W / 2 - e - ny, y, M1, { i: "right", s: SER, v: 700, sz: ARANY, max: mx }); FE.ir(g, B1, W / 2 + e + ny, y, M1, { i: "left", s: SER, v: 700, sz: ARANY, max: mx }); if (G.harc.cim) FE.ir(g, G.harc.cim, W / 2, y + (L.land ? 34 : 32) * u, 17 * u, { s: SER, v: 400, dolt: 1, sz: "#fff", max: W - 40 }); }
    const k2 = sima(.6, 1.2, t) * (1 - sima(HC.d - .6, HC.d, HC.t)) * (G.cs <= 3 ? .95 : .60); if (k2 > .02) { g.globalAlpha = k2; FE.ir(g, T("Koppints az átugráshoz") + "  »", W / 2, H - bh / 2 - (L.alja || 0) / 3, Math.min(16 * u, bh * .5), { v: 600, sz: "#f3e3bd" }); } g.restore();
  }
  function promoRajz(g, W, H) { if (!S.promo) return; const u = L.u, sarok = 52 * Math.min(u, 1.2), w2 = S.promo.m.p === "P", pw = Math.min(W - 16, 480 * u), cw = (pw - sarok * 1.2) / 4, ph = cw * 1.5 + 74 * u, x = W / 2 - pw / 2, y = kor((H - ph) / 2, env.top(), H - ph); g.fillStyle = "rgba(2,8,20,.45)"; g.fillRect(0, 0, W, H); FE.panel(g, x, y, pw, ph, sarok); FE.ir(g, "Mivé változzon a gyalog?", W / 2, y + 40 * u, 20 * u, { sz: ARANY, s: SER, v: 700, max: pw - 2.4 * sarok }); S.promoBtn = []; "qrbn".split("").forEach((pr, k) => { const bx = x + sarok * .6 + k * cw, by = y + 62 * u; csempe(g, bx + 3, by, cw - 6, cw * 1.42, 0, 1); bely(g, (w2 ? "w" : "b") + pr, bx + cw / 2, by + cw * .71, cw * 1.36); S.promoBtn.push({ pr, x: bx, y: by, w: cw, h: cw * 1.42 }); }); }
  function vegRajz(g, W, H) {
    if (S.st !== "over" || S.anim || S.menu || !S.kiir || G.gyoK < .55) return; const u = L.u, sarok = 54 * Math.min(u, 1.2), opts = []; if (!S.two) { if (S.won && S.lvl < 24) opts.push(["next", `▲ Tovább: ${S.lvl + 1}. szint`, 1]); opts.push(["same", S.won ? "↻ Maradok ezen a szinten" : "↻ Újra ezen a szinten"]); if (S.lvl > 1) opts.push(["easier", `▼ Könnyebb: ${S.lvl - 1}. szint`]); if (!S.won) opts.push(["undo", "↶ Visszalépés és újrapróbálás"]); } else opts.push(["new", "⚓ Új játék", 1]);
    const bh = 46 * u, pw = Math.min(W - 18, 440 * u), ph = sarok * 1.1 + 62 * u + opts.length * (bh + 8 * u), a = sima(.55, .95, G.gyoK), x = W / 2 - pw / 2, y = (L.land ? H - ph - 18 : L.erem[0].y - L.erem[0].d / 2 - ph - 12) + (1 - a) * 60; g.save(); g.globalAlpha = a; FE.panel(g, x, y, pw, ph, sarok); FE.ir(g, S.msg, W / 2, y + sarok * .55 + 14 * u, 23 * u, { sz: ARANY, s: SER, v: 700, max: pw - 2.2 * sarok }); FE.ir(g, S.two ? "Két játékos" : T(`${S.lvl}. szint`) + " · " + T(rang(S.lvl)), W / 2, y + sarok * .55 + 42 * u, 15 * u, { sz: "rgba(255,255,255,.9)", v: 600, max: pw - 2 * sarok }); if (S.won && S.lvl >= 24) FE.ir(g, "a legmagasabb szint – gratulálok, Admirális!", W / 2, y - 16 * u, 16 * u, { sz: ARANY, max: W - 20 }); opts.forEach(([id, lb, ar], k) => sorGomb(g, id, x + sarok * .6, y + sarok * .55 + 62 * u + k * (bh + 8 * u), pw - sarok * 1.2, bh, jeltelen(T(lb)), { arany: ar, kozep: 1, px: 17 * u })); g.restore();
  }
  function feluletRajz(g, W, H, dt) {
    S.btn = []; const hc = kor((G.hud || 0) + (G.be >= .72 && !G.harc && !(HC.megy) ? dt * 3 : -dt * 5)); G.hud = hc; const a = kb2(hc);
    if (a > .01) { g.save(); g.globalAlpha = a; const pl = L.pl, u = L.u; if ((S.kiir || S.thinking) && !(S.st === "over" && !S.anim && G.gyoK > .55)) { FE.plakett(g, pl.x, pl.y, pl.w, pl.h); const gon = S.thinking && !S.anim, tx0 = T(gon ? "A gép gondolkodik…" : S.kiir), txt = gon ? tx0.replace(/…$/, "") + ".".repeat(1 + Math.floor(S.t * 3) % 3) : tx0; FE.ir(g, txt, W / 2, pl.y + pl.h * .5, (L.land ? 20 : 17.5) * u, { max: pl.w - pl.h * 2.5, sz: /SAKK|matt|GYŐZ/.test(S.kiir) ? "#ffdf8e" : "#fff", v: 700 }); } talcak(g);
      L.erem.forEach((e) => { const on = (e.id === "menu" && S.menu === "main") || (e.id === "lvlm" && S.menu === "lvl"), ki = e.id === "undo" ? !S.hist.length || S.thinking : e.id === "hint" ? S.st !== "play" || S.thinking || S.anim : 0; FE.erem(g, on && e.id === "menu" ? "x" : e.n, e.x, e.y, e.d, { be: on, ki, athuz: (e.id === "harcok" && !B.harc) || (e.id === "hang" && !B.hang) }); if (L.cimke) FE.ir(g, e.c, e.x, e.y + e.d * .5 + L.cimke * .82, L.cimke, { max: L.land ? L.eremW + 6 : e.d + 6 * u, sz: "#ffe9bd", v: 800 }); S.btn.push({ id: e.id, x: e.x - e.d * .55, y: e.y - e.d * .55, w: e.d * 1.1, h: e.d * 1.1 + (L.cimke ? L.cimke * 1.4 : 0) }); }); vegRajz(g, W, H); promoRajz(g, W, H); menuRajz(g, W, H); g.restore(); }
    harcRajz(g, W, H, dt); S.conf.forEach((c) => { c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; g.save(); g.translate(c.x * W, c.y * H); g.rotate(c.r); const cs = [["#ffffff", "#1747a6"], ["#d8261c", "#d8261c"], ["#f7c51e", "#1747a6"], ["#1747a6", "#ffffff"]][c.f], q = 1.2 * L.u; g.fillStyle = cs[0]; g.fillRect(-7 * q, -5 * q, 7 * q, 10 * q); g.fillStyle = cs[1]; g.fillRect(0, -5 * q, 7 * q, 10 * q); g.restore(); }); S.conf = S.conf.filter((c) => c.y < 1.2);
  }
  /* győzelem után beesteledik, hogy a tűzijáték színei ragyogjanak */
  const NAPPAL = { env: 1, nap: 1, vih: 0, sot: 0, ex: 1, sa: 1.10, iz: .34, vi: .34 }, ESTE = { env: .60, nap: .46, vih: .74, sot: .38, ex: 1.0, sa: 1.22, iz: .50, vi: .42 };
  function esteledes(dt) { const cel = G.gyo && S.matt && !S.anim && (S.two || S.won) ? 1 : 0, e0 = G.este || 0; if (e0 === cel) return; G.este = kor(e0 + (cel ? dt / 3.2 : -dt / .8)); const k = kb2(G.este), c = { szin: [lp(1, .92, k), lp(1, .96, k), lp(1, 1.08, k)] }; for (const n in NAPPAL) c[n] = lp(NAPPAL[n], ESTE[n], k); HC.fenyIr(c); G.kell = 1; }
  /* győzelmi tűzijáték a tó fölött */
  function tuzijatek(dt) {
    if (!G.gyo || !S.matt || !(S.two || S.won) || G.gyoT > 30) return; G.tz -= dt; if (G.tz > 0) return; G.tz = (Math.random() < .22 ? .12 : .38) + Math.random() * .55; const R = Math.random, C = [[1, .62, .16], [.72, .84, 1], [1, .14, .10], [.16, .42, 1], [1, .92, .80], [1, .50, .12]][R() * 6 | 0], port = !L.land, x = (R() - .5) * (port ? 9 : 21), y = 6.2 + R() * 3.0, z = -8.5 - R() * 6, faj = R() * 4 | 0, n = faj === 2 ? 46 : 96, sg = faj === 3 ? 2.3 : 3.4 + R() * 1.5, fx = HC.fx, c = (k) => [C[0] * k, C[1] * k, C[2] * k], th = R() * 3, dl = R() * .7;
    fx.uj({ p: [x, y, z], k: KE.PONT, e: .30, s: [.6, 3.4], sz: c(4.5), add: 1, f: [0, .9] });
    fx.n(n, (i) => { const u = faj === 2 ? 0 : 1 - 2 * (i + .5) / n, a = i * (faj === 2 ? TAU / n : 2.39996), r = Math.sqrt(1 - u * u), s = sg * (faj === 2 ? 1.15 : .84 + R() * .22), X = Math.cos(a) * r, Z = Math.sin(a) * r, Y = u * Math.cos(dl) - Z * Math.sin(dl), Z2 = u * Math.sin(dl) + Z * Math.cos(dl), w2 = faj === 3; return { p: [x, y, z], v: [X * s, Y * s + .7, Z2 * s], g: w2 ? 1.7 : 1.2, le: w2 ? .75 : 1.15, k: KE.CSIK, ny: w2 ? .30 : .20, ar: .30, e: (w2 ? 2.3 : 1.5) + R() * .6, s: [.15, .04], sz: c(5.5), sz2: w2 ? [2.2, .85, .16] : c(1.5), add: 1, f: [.01, .5] }; });
    if (faj === 1) fx.n(40, () => { const a = R() * TAU, u = R() * 2 - 1, r = Math.sqrt(1 - u * u), s = sg * .75 * R(); return { p: [x, y, z], v: [Math.cos(a) * r * s, u * s + .5, Math.sin(a) * r * s], g: 1.0, le: 1.1, k: KE.CSILLAG, e: .5 + R() * .5, s: [.17, .05], sz: [6, 5.4, 4.4], add: 1, f: [.05, .5], kes: .55 + R() * .9 }; });
    h.bumm(.20); h.zaj("highpass", [[0, 3200], [.9, 5200]], .8, [[.25, .02], [.6, .05], [1.3, 0]], .15);
  }

  /* --------------- képkocka --------------- */
  let zarva = false, hiba = null, toltes = 0, MW = 0, MH = 0, MD = 0; const mero = { n: 0, s: 0, u: 0, r: 0 };
  function meretez(W, H) { const d = Math.min(3, window.devicePixelRatio || 1), k = LEPCSO[w.lep][1]; if (W === MW && H === MH && d * k === MD) return false; MW = W; MH = H; MD = d * k; v.meret(W, H, d * k); return true; }
  /* fejlesztői kijelző és jelenetbemutató (#sakkteszt) */
  const PR = { t: 0, n: 0, f: 0, mx: 0, u: 0, k: -1, L: [] };
  function probaSor(g, W, H, most) { const d = most - (PR.u || most); PR.u = most; PR.mx = Math.max(PR.mx, d); PR.n++; if (most - PR.t > 500) { PR.f = PR.n / (most - PR.t) * 1000; PR.m = PR.mx; PR.n = 0; PR.mx = 0; PR.t = most; if (HC.megy) PR.L.push([PR.f, PR.m]); } const s = v.stat || {}, tx = `${PR.f.toFixed(0)} kép/s · leghosszabb ${(PR.m || 0).toFixed(0)} ms · lépcső ${w.lep}${v.tukorBe ? "" : " -tükör"}${v.msTilt ? " -ms" : ""}${v.izzTilt ? " -izzás" : ""}${PR.all ? " ÁLL" : ""} · ${v.pw}×${v.ph} · ${s.hiv} hívás · ${((s.har || 0) / 1000) | 0}e háromszög · ${v.R.info.programs.length} prog · bemelegítve ${w.mel.kesz.size} · ${HC.megy ? G.harc && G.harc.a + "-" + G.harc.b + " " + HC.t.toFixed(1) : ""}`; g.font = "600 13px monospace"; g.textAlign = "left"; g.textBaseline = "top"; g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(0, H - 20, g.measureText(tx).width + 12, 20); g.fillStyle = "#7fffa0"; g.fillText(tx, 6, H - 17); }
  function bemutat(k, cs = "w", hely) { befejez(); gyozelem(0); const [a, b] = k.split("-"), A1 = cs === "w" ? a.toUpperCase() : a, B1 = cs === "w" ? b : b.toUpperCase(), T1 = ".".repeat(64).split(""), al = "rnbqkbnrpppppppp" + ".".repeat(32) + "PPPPPPPPRNBQKBNR"; [...al].forEach((c, i) => { T1[i] = c; }); const [f, t] = hely || [42, 28]; T1[f] = A1; T1[t] = B1; Object.assign(S, { s: { b: T1, turn: cs, cs: "", ep: -1, half: 0, full: 1 }, hist: [], keys: [], sel: -1, moves: [], last: null, capW: [], capB: [], st: "play", two: true, thinking: false, matt: false, sakk: false }); szinkron(0); S.anim = 1; const fa = F[f], fb = F[t]; F[f] = null; F[t] = null; PR.L = []; csata(fa, fb, pos(t), null, () => { F[t] = fa; T1[f] = "."; T1[t] = A1; nyug2(fa, t); S.anim = 0; const Q = PR.L.slice(2), av = Q.reduce((x, y) => x + y[0], 0) / (Q.length || 1); kiir(`kész: ${k} · átlag ${av.toFixed(0)} · legkisebb ${Math.min(...Q.map((y) => y[0])).toFixed(0)} kép/s · megakadás ${Math.max(...PR.L.map((y) => y[1])).toFixed(0)} ms`); }); }
  function probaBill(k) { const V2 = v; if (/^[1-8]$/.test(k)) { w.lep = +k - 1; v.minoseg(LEPCSO[w.lep][0]); MW = 0; } else if (k === "p") PR.all = !PR.all; else if (k === "r") V2.tukorBe = !V2.tukorBe; else if (k === "m") { V2.msTilt = !V2.msTilt; MW = 0; } else if (k === "b") V2.izzTilt = !V2.izzTilt; else if (k === "v") V2.viz.visible = !V2.viz.visible; else if (k === "e") V2.egM.visible = !V2.egM.visible; else if (k === "y") { V2.nap.castShadow = !V2.nap.castShadow; } else if (k === "t") V2.tabla.visible = !V2.tabla.visible; else if (k === "g") V2.steg.visible = !V2.steg.visible; else if (k === "f") V2.fxk.visible = !V2.fxk.visible; else return false; PR.t = 0; PR.n = 0; return true; }
  /* sebességmérés: ha a készülék nem bírja, a kép finomsága lépcsőnként csökken */
  function merj(ms) { if (env.proba && !window.__merj) return; if (document.hidden || ms > 400) { mero.n = mero.s = 0; return; } mero.n++; mero.s += ms; if (mero.n < 42) return; const a = mero.s / mero.n; mero.n = mero.s = 0; mero.u = a; if (a > 25.5 && w.lep < LEPCSO.length - 1) { mero.r++; if (mero.r < 2 && a < 45) return; mero.r = 0; const q0 = LEPCSO[w.lep][0]; w.lep = Math.min(LEPCSO.length - 1, w.lep + (a > 48 ? 2 : 1)); const q = LEPCSO[w.lep][0]; if (q !== q0) v.minoseg(q); MW = 0; B.lep = { l: w.lep }; B.lepT = Date.now(); bMent(); } else mero.r = 0; }
  /* a harcjelenetek árnyalóit apró szeletekben, a háttérben előre lefordítjuk (előbb a tényleg várható ütésekét), hogy a harc elején ne akadjon meg a kép */
  let sor = null, sorPly = -1; const MIND = "p-p p-n p-b n-p n-n n-b b-p b-n b-b q-p r-p p-q p-r n-q n-r b-q b-r q-n q-b r-n r-b q-r q-q r-r r-q k-p k-n k-b k-r k-q q-k r-k b-k n-k p-k".split(" ");
  function elomelegit() {
    if (!B.harc) return; const m = w.mel; if (!sor || sorPly !== S.hist.length) { sorPly = S.hist.length; const K = new Set(); for (const t of [S.s.turn, S.s.turn === "w" ? "b" : "w"]) { const c = M.clone(S.s); c.turn = t; c.ep = -1; if (M.kingSq(c, t) >= 0) M.legal(c).forEach((q) => { if (q.c !== "." && q.c.toLowerCase() !== "k") K.add(q.p.toLowerCase() + "-" + q.c.toLowerCase()); }); } sor = [...K, ...MIND].filter((k) => J[k] && !m.kesz.has(k)); if (m.kulcs) sor.unshift(m.kulcs); }
    if (!sor.length) return; if (!m.lep(sor[0], 4)) sor.shift();
  }
  const J1 = {
    title: "Vitorlás sakk",
    step(dt, now) {
      S.t += dt; if (!kesz) return; KOZ.uT.value += dt; if (HC.megy) { if (!PR.all) HC.lepes(dt); } else { if (HC.fx.L.length) HC.fx.lep(dt); for (const q of AN.slice()) { q.t += dt; if (q.t < 0) continue; const k = Math.min(1, q.t / q.d); q.f(k); if (k >= 1) { const i = AN.indexOf(q); if (i >= 0) AN.splice(i, 1); q.veg && q.veg(); } if (HC.megy) break; } tuzijatek(dt); if (!HC.megy) esteledes(dt); }
      if (G.huz && G.huz.f && G.huz.akt) { const f = G.huz.f, c = G.huz.cel, k = 1 - Math.exp(-dt * 22); f.G.position.x = lp(f.G.position.x, c.x, k); f.G.position.z = lp(f.G.position.z, c.z, k); f.G.position.y = lp(f.G.position.y, .42, k); }
      for (const f of F) if (f && !f.mozog) f.elet(KOZ.uT.value); if (S.sel >= 0 && F[S.sel] && !F[S.sel].mozog && !(G.huz && G.huz.akt)) F[S.sel].G.position.y = lp(F[S.sel].G.position.y, .07 + Math.sin(S.t * 3.2) * .025, Math.min(1, dt * 10)); for (let i = 0; i < 64; i++) if (F[i] && i !== S.sel && !F[i].mozog && F[i].G.position.y > .0005) F[i].G.position.y = Math.max(0, F[i].G.position.y - dt * .8);
    },
    draw(g, W, H, t) {
      const most = performance.now(), dt = Math.min(.05, (most - (J1.el || most)) / 1000); J1.el = most;
      if (!kesz) { env.tolto(g, W, H, S.t, toltes, hiba ? T(hiba) : T("A figurák a stégre érkeznek…"), hiba ? T("Újra") : null); return; }
      if (!L || L.W !== W || L.H !== H || L.kul !== kulcs2()) { L = elrendez(W, H); L.kul = kulcs2(); G.kell = 1; } if (meretez(W, H)) G.kell = 1; const moz = kamera(dt); jelol();
      const folyam = HC.megy || AN.length || HC.fx.L.length || moz || (G.huz && G.huz.akt) || G.kell, tet = (most - G.tet) / 1000, idok = folyam ? 13 : S.sel >= 0 || S.sakk || S.hint || tet < 6 ? 30 : tet < 60 ? 41 : 90, el = most - G.rajzolt;
      if (el >= idok) { v.rajz(); if (folyam && G.elozoF) merj(el); G.elozoF = folyam; G.rajzolt = most; G.kell = 0; }
      feluletRajz(g, W, H, dt); if (env.proba) probaSor(g, W, H, most); if (G.be >= 1 && !HC.megy && !AN.length && !G.huz && tet > .8) elomelegit();
    },
    down(x, y, W, H, e) {
      G.tet = performance.now(); const id = e ? e.pointerId : 0; if (!kesz) { if (hiba) indit(); return; } if (HC.megy) { if (G.harc && G.harc.t > .5) HC.ugrik(); return; } if (G.be < .7) { G.be = Math.max(G.be, .7); return; } G.ptr.set(id, { x, y, x0: x, y0: y }); if (G.ptr.size === 2) { const [p, q] = [...G.ptr.values()]; if (G.huz && G.huz.f) visszatesz(); G.huz = null; G.csip = { d: Math.hypot(p.x - q.x, p.y - q.y) || 1, z: KA.z }; return; } if (G.ptr.size > 2) return;
      if (S.promo) { for (const b of S.promoBtn || []) if (inR(b, x, y)) { const m = S.promo.list.find((q) => q.promo.toLowerCase() === b.pr); S.promo = null; if (m) doMove(m); return; } S.promo = null; S.sel = -1; S.moves = []; kiir(); return; }
      for (let k = S.btn.length - 1; k >= 0; k--) if (inR(S.btn[k], x, y)) { gomb(S.btn[k].id); return; } if (S.menu) { S.menu = null; return; }
      G.huz = { x0: x, y0: y, x, y, y1: KA.y, e1: KA.e, f: null, akt: false }; if (!johet()) return; const i = mezo(x, y); if (S.sel >= 0 && S.moves.some((m) => m.t === i)) { G.huz.cel0 = i; return; } if (sajat(i)) { if (S.sel !== i) valaszt(i); G.huz.i = i; G.huz.f = F[i]; } else G.huz.ures = 1;
    },
    move(x, y, W, H, e) {
      const id = e ? e.pointerId : 0, p = G.ptr.get(id); if (!p || !kesz) return; G.tet = performance.now(); p.x = x; p.y = y; if (G.csip && G.ptr.size >= 2) { const [a, b] = [...G.ptr.values()]; KA.z = kor(G.csip.z * G.csip.d / (Math.hypot(a.x - b.x, a.y - b.y) || 1), .55, 1.3); return; } const q = G.huz; if (!q) return; const d = Math.hypot(x - q.x0, y - q.y0); if (!q.akt && d < 9) return;
      if (q.f && johet()) { if (!q.akt) { q.akt = true; q.f.mozog = 1; } const c = celpont(x, y); if (c.pt) q.cel = V(kor(c.pt.x, -4.6, 4.6), 0, kor(c.pt.z, -4.6, 4.6)); else q.cel = q.f.G.position.clone(); return; }
      q.akt = true; q.f = null; const s = 3.4 / Math.min(W, H); KA.y = kor(q.y1 - (x - q.x0) * s, -1.35, 1.35); KA.e = kor(q.e1 + (y - q.y0) * s * .7, .22 - L.alap.e, 1.45 - L.alap.e);
    },
    up(x, y, W, H, e) {
      const id = e ? e.pointerId : 0; if (!G.ptr.has(id)) return; G.ptr.delete(id); if (G.ptr.size < 2) G.csip = null; const q = G.huz; G.huz = null; if (!q || !kesz) return; if (q.akt && q.f) { const c = q.cel, j = c ? Math.floor(c.x + 4) + Math.floor(c.z + 4) * 8 : -1, i = c && Math.abs(c.x) < 4 && Math.abs(c.z) < 4 ? (S.flip ? 63 - j : j) : -1; q.f.mozog = 0; if (i >= 0 && johet() && S.sel === q.i && S.moves.some((m) => m.t === i)) { if (!lepjen(i) || S.promo) visszatesz(q); } else visszatesz(q); return; }
      if (q.akt) return; if (!johet()) return; if (q.cel0 != null) { lepjen(q.cel0); return; } if (q.ures) { const most = performance.now(); if (most - (G.dupla || 0) < 330) kameraVissza(); G.dupla = most; if (S.sel >= 0) { S.sel = -1; S.moves = []; kiir(); } }
    },
    cancel(e) { G.ptr.clear(); G.csip = null; if (G.huz && G.huz.f && G.huz.akt) visszatesz(G.huz); G.huz = null; },
    wheel(dy) { if (!kesz || HC.megy) return; G.tet = performance.now(); KA.z = kor(KA.z * Math.exp(dy * .0011), .55, 1.3); },
    key(k, down) { if (!down || !kesz) return; if (env.proba && probaBill(k)) return; if (env.proba && (k === "d" || k === "D")) { PR.k = (PR.k + 1) % MIND.length; bemutat(MIND[PR.k], k === "d" ? "w" : "b"); return; } if (HC.megy && (k === " " || k === "Enter")) { HC.ugrik(); return; } if (k === "u" || k === "Backspace") undo(); if (k === "n") newGame(); if (k === "h") hint(); if (k === "f") gomb("flip"); if (k === "Escape") S.menu = null; if (k === "ArrowLeft") KA.y = kor(KA.y - .16, -1.35, 1.35); if (k === "ArrowRight") KA.y = kor(KA.y + .16, -1.35, 1.35); if (k === "ArrowUp") KA.e = kor(KA.e + .08, .22 - L.alap.e, 1.45 - L.alap.e); if (k === "ArrowDown") KA.e = kor(KA.e - .08, .22 - L.alap.e, 1.45 - L.alap.e); G.tet = performance.now(); },
    close() { zarva = true; if (kesz) { befejez(); szinkronRejt(); h.tenger(false); h.vege(); w.bont = setTimeout(vilagBont, 20000); w.cv.style.display = "none"; } window.removeEventListener("visibilitychange", lathato); }
  };
  const kulcs2 = () => [Math.round(env.top()), Math.round(env.hd().right), Math.round(env.hd().bottom), S.lvl, (window.ZI18N && ZI18N.lang) || "hu"].join("|");
  function visszatesz(q = G.huz) { const f = q && q.f; if (!f) return; const i = F.indexOf(f); if (i < 0) return; lep(f, pos(i), { ido: .24, nema: 1, ugr: 0 }); }
  function szinkronRejt() { for (let i = 0; i < 64; i++) if (F[i]) { F[i].torol(); F[i] = null; } }
  function gomb(id) {
    if (B.hang && env.kattan) env.kattan(); if (id === "menu") { S.menu = S.menu === "main" ? null : "main"; return; } if (id === "lvlm") { S.menu = S.menu === "lvl" ? null : "lvl"; return; } if (id === "legend" || id === "close") { S.menu = id === "legend" ? "legend" : null; return; } if (/^L\d+$/.test(id)) { setLvl(+id.slice(1)); return; }
    if (id === "harcok") { B.harc = B.harc ? 0 : 1; bMent(); return; } if (id === "hang") { B.hang = B.hang ? 0 : 1; h.be = !!B.hang; if (!B.hang) h.vege(); h.tenger(!!B.hang); bMent(); return; } S.menu = null;
    if (id === "new") newGame(); else if (id === "undo") undo(); else if (id === "hint") hint(); else if (id === "next") setLvl(S.lvl + 1); else if (id === "same") setLvl(S.lvl); else if (id === "easier") setLvl(S.lvl - 1); else if (id === "alapnezet") kameraVissza(); else if (id === "flip") { if (!S.anim && !S.thinking) fordit(1); }
    else if (id.startsWith("opp_")) { if (id === "opp_2") S.two = true; else { S.two = false; S.human = id === "opp_w" ? "w" : "b"; } const fl = !S.two && S.human === "b"; save(); status(); kiir(); if (fl !== S.flip) fordit(1); else maybeAI(); }
  }
  const lathato = () => { if (document.hidden) h && h.tenger(false); else if (kesz && !zarva && B.hang) h.tenger(true); };

  /* --------------- indulás --------------- */
  async function indit() {
    hiba = null; toltes = 0; try { if (W3) { clearTimeout(W3.bont); } else { if (!vilagEpit.fut) vilagEpit.fut = vilagEpit(env, (k) => { vilagEpit.k = k; }).then((x) => { W3 = x; vilagEpit.fut = null; }, (e) => { vilagEpit.fut = null; throw e; }); const f = setInterval(() => { toltes = (vilagEpit.k || 0) * .96; }, 60); try { await vilagEpit.fut; } finally { clearInterval(f); } } if (zarva) { if (W3) W3.bont = setTimeout(vilagBont, 20000); return; }
      w = W3; ({ v, mu, HC, h } = w); FE = w.fel; toltes = .97; w.cv.style.display = "block"; env.cv.parentNode.insertBefore(w.cv, env.cv); h.be = !!B.hang; w.cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (W3 !== w) return; kesz = false; W3 = null; try { w.cv.remove(); } catch (x) {} for (let i = 0; i < 64; i++) F[i] = null; AN = []; S.anim = 0; G.harc = null; if (!zarva) setTimeout(indit, 300); });
      v.yaw(0); v.fordit(S.flip); v.tabla.rotation.y = 0; L = null; const W = env.cv.clientWidth, H = env.cv.clientHeight; L = elrendez(W, H); L.kul = kulcs2(); MW = 0; meretez(W, H); await szunet(); if (!w.kep) { w.kep = belyegkepek(v, mu); } KEP = w.kep; toltes = .985; await szunet(); if (!w.mel) { w.mel = new Melegito(v, mu, mu.t, HC.fx.m.uniforms.tA.value); [mu.t.agyu, mu.t.csap, HC.fx.m.uniforms.tA.value].forEach((q) => { try { v.R.initTexture(q); } catch (e) {} }); } toltes = .99; await szunet(); szinkron(0); G.be = 0; kamera(0); jelol(); if (v.R.compileAsync) { v.R.setRenderTarget(v.rt); try { await Promise.race([v.R.compileAsync(v.sc, v.cam), new Promise((ok) => setTimeout(ok, 6000))]); } catch (e) {} v.R.setRenderTarget(null); } if (zarva) return; v.rajz(); kesz = true; toltes = 1; G.be = 0; G.tet = performance.now(); G.gyo = S.st === "over" ? 1 : 0; G.gyoK = 0; if (B.hang) h.tenger(true); kiir(); maybeAI(); env.kesz && env.kesz();
    } catch (e) { console.warn(e); hiba = e && e.nincs ? "Ez a készülék vagy böngésző nem tudja megjeleníteni a 3D-s sakkot." : "Nem sikerült betölteni. Ellenőrizd az internetkapcsolatot!"; }
  }
  if (!load()) uresre(); else status(); S.flip = !S.two && S.human === "b"; kiir(); document.addEventListener("visibilitychange", lathato); indit();
  if (env.proba) window.__sakk = { S, F, G, KA, B, M, get v() { return v; }, get HC() { return HC; }, get L() { return L; }, get kesz() { return kesz; }, get w() { return w; }, doMove, szinkron, newGame, undo, gomb, bemutat, PR, pos, celpont, mezo, befejez, get AN() { return AN; }, J1, merj, mero, kiir, status, save };
  return J1;
};
