/* Futam-motor: hajófizika, rajt, valódi bójakerülés, ütközés, szabályok (Vitorlázás Versenyszabályai), 360°-os büntetőforduló.
   A megjelenítéstől teljesen független, gépi próbához külön is futtatható. */
import { TAU, R, clamp, lerp, sstep, angd, damp, dampAng, toward, hyp, fx, fz, brg, tab, rng, segDist } from "./util.js";
import { Wind, shadowAt } from "./wind.js";
import { buildCourse } from "./courses.js";
import { think } from "./ai.js";

/* sebesség a széliránnyal bezárt szög szerint (a legjobb = 1) – spinakker nélkül és spinakkerrel */
export const POL = [[0, -.12], [20, 0], [28, .16], [34, .42], [39, .68], [43, .81], [48, .87], [58, .93], [75, .98], [92, 1], [112, 1], [130, .93], [150, .8], [166, .71], [180, .66]];
export const POS = [[70, .5], [84, .8], [95, 1], [106, 1.09], [120, 1.16], [136, 1.15], [150, 1.07], [165, .97], [180, .87]];
export const UA = 44 * R, DA = 157 * R;                    /* legjobb cirkáló- és hátszélszög */
export const vmax = (kn) => 7 * Math.pow(clamp(kn, 3, 30) / 12, .52);
export const KN = 1.03;                                    /* kijelzett csomó = pályasebesség (m/s) × KN */
export const LH = 8.1, HB = 1.18, ZONE = 24;               /* hajóhossz, fél szélesség, a bója körüli zóna (3 hajóhossz) */
export const bestV = (kn, twa, sp) => vmax(kn) * Math.max(tab(POL, twa / R), sp ? tab(POS, twa / R) : 0);

export class Boat {
  constructor(i, o) {
    Object.assign(this, { i, n: "", me: false, sk: 1, spd: 1, x: 0, z: 0, h: 0, v: 0, w: 0, rud: 0, rudT: 0, ease: 0, easeT: 0, heel: 0, bx: 0, bz: 0, tws: 10, twd: 0, twa: 1, awa: 1, aws: 10, g: 0, side: 1, boom: .2, sp: 0, spT: 0, spH: 0, leg: 0, st: 0, started: false, ocs: false, fin: 0, pl: 0, pen: 0, pens: [], acc: 0, accT: 0, spin: 0, tacking: 0, tackT: -99, gybeT: -99, hist: [], hitT: -99, dirty: 1, dist: 0, vis: {} }, o || {});
    this.ai = { des: 0, off: 0, next: 0, side: 0, lane: 0, err: 0, mode: "" };
  }
}
export class Race {
  /* o: { place, level: "v" | "sz", boats: [{n, me, sk, …}], seed, prep } */
  constructor(o) {
    this.o = o; this.P = o.place; this.lv = o.level || "sz"; const N = o.boats.length; this.C = buildCourse(o.place, N); this.r = rng((o.seed || 1) * 7919 + o.place.i * 131);
    const C = this.C, P = o.place; this.W = new Wind({ kn: P.kn, dir: C.ax, sh: P.sh * R, gust: P.g, box: C.box, seed: (o.seed || 1) * 31 + P.i });
    this.t = -(o.prep || 30); this.prep = o.prep || 30; this.ev = []; this.nf = 0; this.zone = new Map(); this.cool = new Map(); this.over = false; this.first = 0; this.log = [];
    this.marks = C.marks.map((m) => ({ ...m, ox: m.x, oz: m.z, vx: 0, vz: 0, hit: 0 }));
    this.sm = [{ ...C.start.a, ox: C.start.a.x, oz: C.start.a.z, vx: 0, vz: 0, hit: 0, k: "rajt" }, { ...C.finish.a, ox: C.finish.a.x, oz: C.finish.a.z, vx: 0, vz: 0, hit: 0, k: "cel" }];
    C.route.forEach((q) => { if (q.m) q.mk = this.marks[q.m.i]; if (q.gate) q.gk = q.gate.map((g) => this.marks[g.i]); });
    /* a zsűrihajó a rajtvonal jobb végén, a vonalon kívül horgonyoz, a széllel szemben */
    const rx = Math.cos(C.ax), rz = Math.sin(C.ax); this.rc = { x: C.start.b.x + rx * 3.6, z: C.start.b.z + rz * 3.6, h: C.ax, L: 5.6, r: 2.2 };
    /* a célhajó a befutóvonal másik végén, szintén a széllel szemben horgonyoz */
    { const F = C.finish, l = hyp(F.b.x - F.a.x, F.b.z - F.a.z), nx = (F.b.x - F.a.x) / l, nz = (F.b.z - F.a.z) / l, al = Math.abs(nx * fx(C.ax) + nz * fz(C.ax)), of = lerp(4.6, 8.5, al); this.fc = { x: F.b.x + nx * of, z: F.b.z + nz * of, h: C.ax, L: 5.6, r: 2.2 }; } this.cb = [this.rc, this.fc];
    this.obst = [...this.marks, ...this.sm];
    /* rajthelyek: a mezőny jobbcsapáson, a vonal alatt sorakozik */
    const slots = []; for (let i = 0; i < N; i++) slots.push(-C.L / 2 + 9 + (C.L - 18) * (i + .5) / N);
    const me = o.boats.findIndex((b) => b.me), order = [...Array(N).keys()].filter((i) => i !== me); for (let i = order.length - 1; i > 0; i--) { const j = this.r.i(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
    if (me >= 0) order.splice(Math.round(N * .58), 0, me);
    this.boats = o.boats.map((b, i) => new Boat(i, b));
    order.forEach((bi, s) => {
      const b = this.boats[bi], a = b.ai, h = C.ax - UA, back = (s % 2 ? 78 : 96) + this.r.r(-4, 4), u = slots[s] + Math.sin(UA) * back, v = -Math.cos(UA) * back, p = C.W(u, v);
      a.slot = slots[s]; a.late = this.r.r(.15, .5) + (1 - b.sk) * this.r.r(.4, 2.2); b.x = p[0]; b.z = p[1]; b.h = h; b.v = 2.6; b.twa = UA; b.side = 1; a.des = h; a.pref = this.r.pick([-1, -.4, .2, .7, 1]) * this.r.r(.4, 1); a.rr = 5.5 + this.r.r(0, 1.5); a.next = this.r.r(0, .15); a.seed = this.r.r(0, 100); a.bold = this.r();
    });
    this.me = me >= 0 ? this.boats[me] : null; this._w = {};
    for (const b of this.boats) this.wind(b, 0);
  }
  say(k, o) { const e = Object.assign({ k, t: this.t }, o); this.ev.push(e); return e; }
  wind(b, dt) {
    const w = this.W.at(b.x, b.z, this._w), d = shadowAt(b, this.boats, this.W); b.dirty = dt ? damp(b.dirty, d, 2.2, dt) : d; b.g = w.g; b.tws = w.s * b.dirty; b.twd = w.d;
  }
  /* egy lépés; inp: { rud: −1…1, ease: 0…1, spin: null | true | false } a játékos hajójához */
  step(dt, inp) {
    if (this.over) return; const C = this.C; this.t += dt; this.W.step(dt); const T = this.t;
    if (T >= 0 && T - dt < 0) { this.say("start"); for (const b of this.boats) { const s = this.lineV(b, 4); if (s > 0) { b.ocs = true; if (this.lv === "v") this.say("ocs", { b }); else { b.ocs = false; b.slow = T + 3.5; if (b.me) this.say("early", { b }); } } } }
    for (const b of this.boats) { this.wind(b, dt); if (!b.me || b.auto) think(this, b, dt); else { b.rudT = clamp(inp ? inp.rud || 0 : 0, -1, 1); b.easeT = inp ? inp.ease || 0 : 0; this.spinSet(b, inp ? inp.spin : null); } this.move(b, dt); }
    this.contacts(dt); if (T > -2) this.rules(dt);
    for (const b of this.boats) this.progress(b, dt);
    for (const m of this.obst) { m.vx += ((m.ox - m.x) * 1.1 - m.vx * 1.4) * dt; m.vz += ((m.oz - m.z) * 1.1 - m.vz * 1.4) * dt; m.x += m.vx * dt; m.z += m.vz * dt; m.hit = Math.max(0, m.hit - dt); }
    this.places();
  }
  spinSet(b, man) {
    if (b.fin && b.finT + 5 < this.t) { b.spT = 0; return; } const A = Math.abs(b.twa) / R; if (man === true) { b.spT = A > 62 ? 1 : 0; return; } if (man === false) { b.spT = 0; return; }
    const q = C_route(this, b); let want = b.spT; if (!b.started) want = 0; else if (A > 104 && b.spin === 0) { b.spOn = (b.spOn || 0) + 1; if (b.spOn > 26) want = 1; } else b.spOn = 0;
    if (A < 88) want = 0; if (q && q.twaN < 78 * R && hyp(q.x - b.x, q.z - b.z) < 30) want = 0; if (b.pen && b.spin) want = 0; b.spT = want;
  }
  move(b, dt) {
    const T = this.t; b.rud = toward(b.rud, b.rudT, dt * 4.6); b.ease = toward(b.ease, b.easeT, dt * 2.4);
    const A0 = b.twa; b.twa = angd(b.twd - b.h); const A = Math.abs(b.twa) / R;
    /* bumm oldala: szélbe állva átcsap; hátszélben 7° „visszafekvés” után halzol */
    const s = b.twa >= 0 ? 1 : -1; if (s !== b.side) { if (A < 100) { b.side = s; b.tacking = 1; b.tackT = T; } else if (A < 173) { b.side = s; b.gybeT = T; } }
    if (b.tacking && A > 38) b.tacking = 0;
    /* spinakker: felhúzás 2,8 s, leszedés 2,4 s */
    b.sp = toward(b.sp, b.spT, dt / (b.spT > b.sp ? 2.8 : 2.4)); const spk = sstep(.62, 1, b.sp) * sstep(74, 92, A);
    let p = tab(POL, A); if (spk > 0) p = lerp(p, Math.max(p * .9, tab(POS, A)), spk); if (b.sp > .5 && A < 80) p *= .72;
    let vt = vmax(b.tws) * p * b.spd * (1 - .84 * b.ease) * (1 - .3 * Math.abs(b.w) / .85); if (b.slow > T) vt *= .3; if (b.fin) vt *= .5; if (b.out) vt *= .8;
    if (b.me && this.lv === "sz" && A < 34) vt = Math.max(vt, .6);
    b.v += (vt - b.v) * (vt > b.v ? .36 : A < 34 ? .3 : .55) * dt; if (b.v < -.7) b.v = -.7;
    /* fordulás: a kormánylap ereje a sebességgel nő, de álló hajó is elfordul lassan */
    const wm = .84 * clamp(.34 + Math.abs(b.v) / 5.2, .34, 1) * (b.spin ? 1.12 : 1); let wt = b.rud * wm; if (A < 30 && b.v < 1.5 && Math.abs(b.rud) < .15 && !b.spin) wt = -(b.twa >= 0 ? 1 : -1) * .22;    /* szélbe ragadt hajó magától kiesik */
    b.w += (wt - b.w) * Math.min(1, dt * 5.5); b.h = angd(b.h + b.w * dt);
    /* sodródás szél alá, lökés-sebesség (ütközés után) */
    const lee = (A > 25 && A < 100 ? 3.4 * R * (1 - A / 110) : 0) * -b.side, cr = b.h + lee * 1; b.x += fx(cr) * b.v * dt + b.bx * dt; b.z += fz(cr) * b.v * dt + b.bz * dt; b.bx *= Math.exp(-1.9 * dt); b.bz *= Math.exp(-1.9 * dt); b.dist += Math.abs(b.v) * dt;
    /* látszólagos szél, dőlés, bumm */
    const wx = fx(b.twa) * b.tws, wy = Math.cos(b.twa) * b.tws + b.v * KN; b.aws = hyp(wx, wy); b.awa = Math.atan2(wx, wy); const AA = Math.abs(b.awa) / R;
    const ht = b.side * -1 * (1 - .8 * b.ease) * clamp((b.aws - 3) / 17, 0, 1.25) * (A < 100 ? sstep(16, 42, A) * (1 - .55 * sstep(60, 105, A)) * 27 : 5) * R * (1 - Math.min(1, Math.abs(b.w) * .25)); b.heel = damp(b.heel, ht, 2.6, dt);
    const bt = clamp((AA - 21) * .93, 5, 80) * R * (1 - b.ease * .0) + b.ease * 22 * R; b.boom = damp(b.boom, b.side * bt, T - b.gybeT < 1.6 ? 6.5 : 3.6, dt);
    /* 360°-os forduló mérése: egy irányban összegyűlt elfordulás */
    if (Math.abs(b.w) > .14) { if (b.acc * b.w < 0 && Math.abs(b.acc) > .5) b.acc = 0; b.acc += b.w * dt; b.accT = T; } else if (T - b.accT > 1.3) b.acc = 0;
    if (b.pen > 0 && Math.abs(b.acc) > TAU * .985) { b.pen--; b.acc = 0; b.spin = 0; b.penEnd = T; this.say("penDone", { b, left: b.pen }); }
    if ((b._hT || 0) < T) { b._hT = T + .2; b.hist.push([T, b.h, b.x, b.z]); if (b.hist.length > 12) b.hist.shift(); }
  }
  hOld(b, s) { const q = b.hist; for (let i = q.length - 1; i >= 0; i--) if (this.t - q[i][0] >= s) return q[i][1]; return q.length ? q[0][1] : b.h; }
  /* a hajó orra (o = eltolás előre) a rajtvonalhoz képest: + = túl rajta */
  lineV(b, o) { const S = this.C.start; return (b.x + fx(b.h) * o - (S.a.x + S.b.x) / 2) * S.dx + (b.z + fz(b.h) * o - (S.a.z + S.b.z) / 2) * S.dz; }
  crossSeg(x0, z0, x1, z1, L) { /* átlépte-e az L szakaszt a (dx, dz) irányban: 1, vissza: −1, nem: 0 */
    const f = (x, z) => (x - L.a.x) * L.dx + (z - L.a.z) * L.dz, a = f(x0, z0), b = f(x1, z1); if (a * b > 0 || a === b) return 0; const k = a / (a - b), X = lerp(x0, x1, k), Z = lerp(z0, z1, k), ux = L.b.x - L.a.x, uz = L.b.z - L.a.z, u = ((X - L.a.x) * ux + (Z - L.a.z) * uz) / (ux * ux + uz * uz); if (u < 0 || u > 1) return 0; return b > a ? 1 : -1;
  }
  progress(b, dt) {
    const T = this.t, C = this.C, bow = 3.9, x1 = b.x + fx(b.h) * bow, z1 = b.z + fz(b.h) * bow, x0 = b.px == null ? x1 : b.px, z0 = b.px == null ? z1 : b.pz; b.px = x1; b.pz = z1; const ox = b.qx, oz = b.qz; b.cx = ox; b.cz = oz; b.qx = b.x; b.qz = b.z; if (b.fin) return;
    if (T < 0) return;
    if (b.ocs && this.lineV(b, 4) < -.2) { b.ocs = false; if (this.lv === "v") this.say("ocsOk", { b }); }
    if (!b.started) { if (!b.ocs && this.crossSeg(x0, z0, x1, z1, C.start) > 0 || (this.lv === "sz" && !b.ocs && T < 1 && this.lineV(b, 4) > 0)) { b.started = true; b.startT = T; b.leg = 0; b.st = 0; this.say("cross", { b }); } return; }
    const q = C.route[b.leg]; if (!q) return;
    if (q.m) {
      /* bójakerülés: a hajó útja (a „kifeszített zsinór”) a bója körül mért elfordulás szerint. Csak az számít teljesítettnek, aki a megadott
         oldalról, teljesen megkerülte: 90° az érkezés oldalába, plusz a két szakasz közti szög. Rossz oldalról elmenve vissza kell fordulni. */
      const a = brg(b.x - q.x, b.z - q.z); if (b.swl !== b.leg) { b.swl = b.leg; b.sw = angd(a - brg(-q.d1[0], -q.d1[1])); b.wrong = false; } else b.sw += angd(a - b.sa); b.sa = a; const g = -b.sw * q.s, need = Math.PI / 2 + q.turnOk;
      b.st = g >= Math.PI / 2 ? 1 : 0; if (g < -Math.PI / 2 && !b.wrong) { b.wrong = true; this.say("wrong", { b, m: q.m }); } else if (g > 0) b.wrong = false; if (g >= need) this.nextLeg(b);
    } else if (q.gate) { /* kapu: a hajótest közepének kell a két bója között átmennie */ const G = { a: q.gate[0], b: q.gate[1], dx: q.gn[0], dz: q.gn[1] }, cx = b.cx == null ? b.x : b.cx, cz = b.cx == null ? b.z : b.cz; if (this.crossSeg(cx, cz, b.x, b.z, G) > 0) this.nextLeg(b); }
    else if (q.fin) { if (this.crossSeg(x0, z0, x1, z1, C.finish) > 0) { if (b.pen > 0 && this.lv === "v") { if ((b.fpT || -9) < T - 4) { b.fpT = T; this.say("finPen", { b }); } } else { b.fin = ++this.nf; b.finT = T; b.pl = b.fin; if (!this.first) this.first = T; this.say("finish", { b, pl: b.fin }); if (this.nf === this.boats.length) { this.over = true; this.say("over"); } } } }
  }
  nextLeg(b) { b.leg++; b.st = 0; b.legT = this.t; this.say("round", { b, leg: b.leg }); }
  /* hátralévő út (a sorrendhez) */
  remain(b) {
    const C = this.C; if (b.fin) return -1e5 + b.fin; let q = C.route[b.leg], s; if (!b.started) s = C.route[0].len + Math.max(0, -this.lineV(b, 0)) + 5; else { s = hyp(q.x - b.x, q.z - b.z); if (q.m && b.st === 1) s = Math.min(s, 6) * .5; } for (let i = b.leg + 1; i < C.route.length; i++) s += C.route[i].len; return s + (b.ocs ? 120 : 0);
  }
  places() { const a = this.boats.slice(); for (const b of a) b.rem = this.remain(b); a.sort((x, y) => x.rem - y.rem); a.forEach((b, i) => { if (!b.fin) b.pl = i + 1; }); this.ord = a; }

  /* ---------------- ütközések ---------------- */
  contacts(dt) {
    const B = this.boats, T = this.t, hl = LH / 2 - HB;
    for (let i = 0; i < B.length; i++) {
      const a = B[i], ax = fx(a.h) * hl, az = fz(a.h) * hl; if (a.gone) continue;
      for (let j = i + 1; j < B.length; j++) {
        const b = B[j]; if (b.gone) continue; const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 90) continue; const bx = fx(b.h) * hl, bz = fz(b.h) * hl;
        const q = segDist(a.x - ax, a.z - az, a.x + ax, a.z + az, b.x - bx, b.z - bz, b.x + bx, b.z + bz), g = q[0] - HB * 2; if (g > 0) continue;
        const nx = q[1], nz = q[2], pen = -g; const ka = a.me ? .5 : .5; a.x -= nx * pen * ka; a.z -= nz * pen * ka; b.x += nx * pen * (1 - ka); b.z += nz * pen * (1 - ka);
        const va = [fx(a.h) * a.v + a.bx, fz(a.h) * a.v + a.bz], vb = [fx(b.h) * b.v + b.bx, fz(b.h) * b.v + b.bz], rel = (va[0] - vb[0]) * nx + (va[1] - vb[1]) * nz;
        if (rel > 0) { const im = rel * .62; a.bx -= nx * im; a.bz -= nz * im; b.bx += nx * im; b.bz += nz * im; const la = Math.abs(nx * fx(a.h) + nz * fz(a.h)), lb = Math.abs(nx * fx(b.h) + nz * fz(b.h)); a.v *= 1 - clamp(rel * .05, 0, .3) * (.35 + la); b.v *= 1 - clamp(rel * .05, 0, .3) * (.35 + lb); const ca = (q[3] - .5) * 2, cb = (q[4] - .5) * 2, tq = clamp(rel * .05, 0, .3); a.w += tq * ca * Math.sign(nx * Math.cos(a.h) + nz * Math.sin(a.h) || 1) * -1; b.w += tq * cb * Math.sign(nx * Math.cos(b.h) + nz * Math.sin(b.h) || 1); }
        const key = i * 64 + j; if ((this.cool.get(key) || -9) < T - 2.2) { this.cool.set(key, T); this.say("bump", { a, b, f: Math.max(0, rel), x: (a.x + b.x) / 2, z: (a.z + b.z) / 2 }); this.touch(a, b); }
      }
      for (const m of this.obst) { const px = m.x - a.x, pz = m.z - a.z; if (px * px + pz * pz > 40) continue; const rad = m.k === "kerulo" ? .95 : .55, u = clamp((px * fx(a.h) + pz * fz(a.h)) / hl, -1, 1), qx = a.x + ax * u, qz = a.z + az * u; let nx = m.x - qx, nz = m.z - qz; const l = hyp(nx, nz) || .01, g = l - HB - rad; if (g > 0) continue; nx /= l; nz /= l;
        m.x += nx * -g; m.z += nz * -g; const vn = (fx(a.h) * a.v) * nx + (fz(a.h) * a.v) * nz; if (vn > 0) { m.vx += nx * vn * .7; m.vz += nz * vn * .7; a.v *= 1 - clamp(vn * .035, 0, .16); }
        if (m.hit <= 0) { const own = this.is31(a, m); this.say("markHit", { b: a, m, own }); if (own && this.lv === "v" && T > 0 && !a.fin && (a.mkT || -9) < T - 5) { a.mkT = T; this.foul(a, null, 31, "jel"); } } m.hit = 2.4; }
      for (const o of this.cb) { const hx = fx(o.h) * o.L, hz = fz(o.h) * o.L, px = o.x - a.x, pz = o.z - a.z; if (px * px + pz * pz < 200) { const q = segDist(a.x - ax, a.z - az, a.x + ax, a.z + az, o.x - hx, o.z - hz, o.x + hx, o.z + hz), g = q[0] - HB - o.r; if (g < 0) { a.x += q[1] * g; a.z += q[2] * g; const vn = fx(a.h) * a.v * q[1] + fz(a.h) * a.v * q[2]; if (vn > 0) { a.bx -= q[1] * vn * .8; a.bz -= q[2] * vn * .8; a.v *= 1 - clamp(vn * .05, 0, .3); } if ((a.rcT || -9) < T - 4) { a.rcT = T; this.say("rcHit", { b: a, f: vn }); if (this.lv === "v" && T > 0 && !a.fin && this.is31(a, o)) this.foul(a, null, 31, "zsuri"); } } } }
    }
  }
  /* ---------------- szabályok ---------------- */
  overlap(a, b) { const lon = (b.x - a.x) * fx(a.h) + (b.z - a.z) * fz(a.h), lo2 = (a.x - b.x) * fx(b.h) + (a.z - b.z) * fz(b.h); return Math.abs(lon) < LH && Math.abs(lo2) < LH ? 0 : lon < 0 ? -1 : 1; }   /* 0 = fedésben; −1 = b tisztán hátul; 1 = b tisztán elöl */
  /* ki tér ki: [kitérő hajó, szabály száma] */
  role(a, b) {
    if (!!a.fin !== !!b.fin) return a.fin ? [a, 23] : [b, 23]; if (!!a.spin !== !!b.spin) return a.spin ? [a, 21] : [b, 21];
    if (this.t > 0 && !!a.ocs !== !!b.ocs) return a.ocs ? [a, 21] : [b, 21];
    if (!!a.tacking !== !!b.tacking) return a.tacking ? [a, 13] : [b, 13];
    const z = this.zone.get(a.i < b.i ? a.i * 64 + b.i : b.i * 64 + a.i); if (z) return [this.boats[z.g], 18];
    const sa = a.side, sb = b.side; if (sa !== sb) return sa < 0 ? [a, 10] : [b, 10];
    const o = this.overlap(a, b); if (o === 0) { const wx = fx(this.W.dir), wz = fz(this.W.dir), up = (a.x - b.x) * wx + (a.z - b.z) * wz; return up > 0 ? [a, 11] : [b, 11]; }
    return o < 0 ? [b, 12] : [a, 12];
  }
  zones() {
    const B = this.boats, C = this.C;
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j], key = i * 64 + j, z = this.zone.get(key);
      if (z) { const e = B[z.i], q = z.q; if (e.leg !== z.leg || e.fin || hyp(e.x - q.x, e.z - q.z) > ZONE + 6) this.zone.delete(key); continue; }
      if (a.leg !== b.leg || !a.started || !b.started || a.fin || b.fin) continue; const q = C.route[a.leg]; if (!q || !q.m) continue;
      const da = hyp(a.x - q.x, a.z - q.z), db = hyp(b.x - q.x, b.z - q.z); if (Math.min(da, db) > ZONE || Math.max(da, db) > ZONE + 14) continue; if (q.twa < 48 * R && a.side !== b.side) continue;     /* 18.1: ellentétes csapáson, cirkálva nem érvényes */
      const o = this.overlap(a, b), ent = o === 0 ? (da < db ? a : b) : o < 0 ? a : b; this.zone.set(key, { i: ent.i, g: ent === a ? b.i : a.i, leg: a.leg, q });
    }
  }
  /* 31. szabály: a rajt jelei a rajtolás előtt, utána a mostani szakaszt kezdő, határoló vagy záró jelek számítanak; más szakasz bójáját érinteni nem hiba */
  is31(b, m) {
    const Q = this.C.route, q = Q[b.leg]; if (m === this.sm[0] || m === this.rc) return !b.started; if (!b.started) return false; if (m === this.sm[1] || m === this.fc) return !!(q && q.fin);
    for (const o of [q, Q[b.leg - 1]]) if (o && (o.mk === m || o.gk && o.gk.includes(m))) return true; return false;
  }
  touch(a, b) {      /* összeérés: ki a hibás */
    if (this.lv !== "v" || this.t < 0 && this.t < -1 || (a.fin && b.fin)) return; let [g, r] = this.role(a, b); const s = g === a ? b : a;
    /* 16.1: a jogos hajó hirtelen a másik felé fordult; 15: most szerezte meg a jogot és nem hagyott helyet */
    const dh = angd(s.h - this.hOld(s, 1.3)), to = angd(brg(g.x - s.x, g.z - s.z) - this.hOld(s, 1.3)); if (r !== 13 && r !== 21 && Math.abs(dh) > 26 * R && dh * to > 0) { if (this.t - Math.max(s.tackT, s.gybeT) < 2.2) this.foul(s, g, 15, "hely"); else this.foul(s, g, 16, "irany"); return; }
    this.foul(g, s, r, "ütközés");
  }
  foul(off, vic, rule, why) {
    const T = this.t; if (this.lv !== "v" || off.fin || (off.foulT || -9) > T - 6.5) return; if (rule === 31 && (off.pen > 0 || off.spin || (off.penEnd || -9) > T - 4)) return;    /* 44.1(a): ugyanabban az esetben a bója érintéséért nem jár külön büntetés */ off.foulT = T; off.pen++; const f = { t: T, rule, why, vic, off, side: off.side, vside: vic ? vic.side : 0 }; off.pens.push(f); off.ai.penAt = T + 1.6 + this.r() * 2; this.say("foul", f);
  }
  rules(dt) {
    this._rz = (this._rz || 0) - dt; if (this._rz > 0) return; this._rz = .12; this.zones(); const B = this.boats, T = this.t;
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j]; if (a.fin || b.fin) continue; const dx = b.x - a.x, dz = b.z - a.z, d = hyp(dx, dz); if (d > 52) continue;
      const [g, r] = this.role(a, b), s = g === a ? b : a, c = this.cpa(g, s); const key = 4096 + i * 64 + j;
      /* felszólítás: a jogos hajó időben rákiált a kitérőre */
      if (c.t > .2 && c.t < 5.2 && c.d < 2.6 && (g.me || s.me) && (this.cool.get(key) || -9) < T - 7) { this.cool.set(key, T); this.say("hail", { from: s, to: g, rule: r, eta: c.t }); }
      /* kitérésre kényszerítés: a jogos hajónak kellett kerülnie */
      if (this.lv === "v" && T > 0 && !s.me && s.ai.evade === g && s.ai.evT > .45 && c.t < 1.9 && c.d < .7 && d < 13) { s.ai.evT = 0; if (g.me || this.r() < .07) this.foul(g, s, r, "kitérés"); }
    }
  }
  /* legközelebbi pont becslése állandó iránnyal */
  cpa(a, b) {
    const vx = fx(b.h) * b.v - fx(a.h) * a.v, vz = fz(b.h) * b.v - fz(a.h) * a.v, px = b.x - a.x, pz = b.z - a.z, v2 = vx * vx + vz * vz; let t = v2 > .02 ? clamp(-(px * vx + pz * vz) / v2, 0, 9) : 0;
    const hl = LH / 2 - HB, X = px + vx * t, Z = pz + vz * t, q = segDist(-fx(a.h) * hl, -fz(a.h) * hl, fx(a.h) * hl, fz(a.h) * hl, X - fx(b.h) * hl, Z - fz(b.h) * hl, X + fx(b.h) * hl, Z + fz(b.h) * hl); return { t, d: q[0] - HB * 2 };
  }
  /* a játékos segítői: a következő pont iránya és a javasolt irány */
  nav(b) {
    const C = this.C; let q = null; const c = b.started ? C.route[Math.min(b.leg, C.route.length - 1)] : null, own = !c ? NONE : c.own || (c.own = c.m ? [this.marks[c.m.i]] : c.gate ? c.gate.map((g) => this.marks[g.i]) : NONE);
    if (!b.started) { const S = C.start, on = (k) => ({ x: lerp(S.a.x, S.b.x, k), z: lerp(S.a.z, S.b.z, k) }), k = ((b.x - S.a.x) * (S.b.x - S.a.x) + (b.z - S.a.z) * (S.b.z - S.a.z)) / (C.L * C.L); let p, l;
      if (b.ocs) { l = on(clamp(k, .1, .9)); p = { x: l.x - S.dx * 14, z: l.z - S.dz * 14 }; } else { p = toLine(this, b, S, this.rc); l = on(clamp(p.k, .1, .9)); }
      const h = brg(p.x - b.x, p.z - b.z), D = Math.max(3, hyp(p.x - b.x, p.z - b.z)); return { q, x: l.x, z: l.z, brg: h, rec: dodge(this, b, tackTo(this, b, h, D, 0), own), d: hyp(l.x - b.x, l.z - b.z) }; }
    {
      q = C.route[Math.min(b.leg, C.route.length - 1)]; const p = aim(this, b, q, 5.8), hq = p.h != null ? p.h : brg(p.x - b.x, p.z - b.z), D = Math.max(3, hyp(p.x - b.x, p.z - b.z)), f = q.m ? q.s : 0; let rec;
      if (p.h != null && Math.abs(angd(hq - b.twd)) < UA) { if (b.st === 1) { /* kerülés után cirkálni kell: élesre húz a mostani csapáson, és csak a bójától eltávolodva fordul át */ const nt = angd(hq - b.twd) < 0 ? 1 : -1, past = (b.x - q.x) * q.d2[0] + (b.z - q.z) * q.d2[1]; rec = Math.abs(b.twa) < 90 * R || this.t - b.tackT < 4 ? b.twd - b.side * UA : b.twd - nt * UA; if (past < 0 && hyp(b.x - q.x, b.z - q.z) > 11 && this.t - b.tackT > 3) rec = b.twd + b.side * UA; }
        else { const x = q.x + q.n1[0] * 5.8 + q.d1[0] * 3 - b.x, z = q.z + q.n1[1] * 5.8 + q.d1[1] * 3 - b.z; rec = tackTo(this, b, brg(x, z), Math.max(4, hyp(x, z)), f); } }
      else rec = p.h != null ? hq : tackTo(this, b, hq, D, f);
      const o = { q, x: p.x, z: p.z, brg: hq, rec: dodge(this, b, rec, own), d: hyp(q.x - b.x, q.z - b.z) }; if (p.h != null) { o.h = b.h; o.arc = true; } return o;
    }
  }
  /* a hátralévő mezőny gyors lejátszása a végeredményhez */
  finishAll(max, cb) { let n = 0; const me = this.me; if (me && !me.fin) { me.dnf = true; me.fin = 99; me.finT = this.t; me.gone = true; me.pl = this.boats.length; } while (!this.over && n < (max || 420) * 20) { this.step(1 / 20, null); n++; if (cb) cb(); if (me && me.dnf && this.nf >= this.boats.length - 1) break; if (this.first && this.t > this.first + 420) break; } if (!this.over) { for (const b of this.ord) if (!b.fin) { b.fin = ++this.nf; b.finT = this.t; b.dnf = true; b.pl = b.fin; } this.over = true; } if (me && me.dnf) me.fin = me.pl = this.boats.length; }
}
const NONE = [];
function C_route(R0, b) { const q = R0.C.route[b.leg], n = R0.C.route[b.leg + 1]; if (!q) return null; if (q.twaN == null) q.twaN = n ? n.twa : 0; return q; }
/* a befutó (és a rajtvonal): a bója és a célhajó közti nyílásnak az a legközelebbi pontja, amelyhez egyenesen, a célhajót és a bójáját elkerülve el lehet jutni;
   ha nincs ilyen (a célhajó mellől vagy a vonal mögül jön), előbb a vonal elé, szükség esetén a célhajó orra előtt vagy a bója mellett */
function toLine(R0, b, F, o) {
  const ux = F.b.x - F.a.x, uz = F.b.z - F.a.z, l = hyp(ux, uz), ex = ux / l, ez = uz / l, s = (b.x - F.a.x) * ex + (b.z - F.a.z) * ez, f = -((b.x - F.a.x) * F.dx + (b.z - F.a.z) * F.dz), P = (k, m) => ({ x: F.a.x + ex * k - F.dx * m, z: F.a.z + ez * k - F.dz * m, k: k / l }), ox = fx(o.h) * o.L, oz = fz(o.h) * o.L;
  const free = (p) => segDist(b.x, b.z, p.x, p.z, o.x - ox, o.z - oz, o.x + ox, o.z + oz)[0] > o.r + HB + 2.6 && segDist(b.x, b.z, p.x, p.z, F.a.x, F.a.z, F.a.x + .01, F.a.z)[0] > HB + 3.2;
  if (f > -.5 && Math.abs(angd(brg(F.dx, F.dz) - b.twd)) < 60 * R && Math.abs(b.twa) < 80 * R) { const hc = b.twd - b.side * UA, w = fx(hc) * F.dx + fz(hc) * F.dz, a = (fx(hc) * ex + fz(hc) * ez) / w, k = s + f * a; if (w > .3 && k > l * .13 && k < l * .82) { const p = P(k + 9 * a, -9); if (free(p)) return p; } }
  if (f > -.5) { const k0 = clamp(s, l * .16, l * (b.me && !b.auto ? .8 : .66)); for (let d = 0; d < l; d += 1.5) for (const k of d ? [k0 - d, k0 + d] : [k0]) { if (k < l * .14 || k > l * .82) continue; const p = P(k, -9); if (free(p)) return p; } }
  const near = s > l * .72 ? [[l * .5, 17], [l * .6, 27], [l + 9, 25], [l + 21, 15], [l + 24, -4], [-10, 15], [-12, -4]] : [[l * .5, 17], [-9, 15], [-12, -4], [l + 9, 25], [l + 21, 15]]; for (const [k, m] of near) { if (f < 0 && m > 0 && k > 0 && k < l) continue; const p = P(k, m); if (free(p) && hyp(p.x - b.x, p.z - b.z) > 5) return p; }
  return P(s > l * .72 ? l + 21 : -10, 15);
}
/* a javasolt irány nem vezethet neki a rajt- vagy célhajónak, sem egy útba eső másik bójának: a legkisebb kitérés, amellyel mellettük szabadon elfér */
function dodge(R0, b, h, own) {
  const L = R0._dl || (R0._dl = []); L.length = 0; for (const o of R0.cb) if (hyp(o.x - b.x, o.z - b.z) < 48) for (let i = -1; i <= 1; i += .5) L.push([o.x + fx(o.h) * o.L * i - b.x, o.z + fz(o.h) * o.L * i - b.z, o.r + HB + 2.2]); for (const m of R0.obst) if (!own.includes(m) && hyp(m.x - b.x, m.z - b.z) < 26) L.push([m.x - b.x, m.z - b.z, HB + 3]);
  if (!L.length) { b._ds = 0; return h; } const bad = (k) => { const X = fx(k), Z = fz(k); for (const [x, z, r] of L) { const al = x * X + z * Z; if (al > -1 && Math.abs(x * Z - z * X) < Math.min(r, hyp(x, z) * .92)) return true; } return false; };
  if (!bad(h)) { b._ds = 0; return h; } const go = (s) => { for (let d = 3; d <= 130; d += 3) { const k = h + s * d * R; if (Math.abs(angd(k - b.twd)) > UA - 3 * R && !bad(k)) return d; } return 999; }, dl = go(-1) - (b._ds === -1 ? 14 : 0), dr = go(1) - (b._ds === 1 ? 14 : 0); if (Math.min(dl, dr) > 900) return h; const s = dl <= dr ? -1 : 1; const d = (s < 0 ? dl : dr) + (b._ds === s ? 14 : 0); b._ds = s; return h + s * d * R;
}
/* célpont egy szakaszhoz: a bóját a jó oldalról, érintő mentén közelítjük; közel érve köríven megyünk körbe */
export function aim(R0, b, q, rr) {
  if (q.fin) return toLine(R0, b, R0.C.finish, R0.fc);
  if (q.gate) { const [g0, g1] = q.gate, u = b.ai.gate == null ? .5 : b.ai.gate, n = q.gn, past = (b.x - q.x) * n[0] + (b.z - q.z) * n[1] > 1; if (past) { const s = hyp(b.x - g0.x, b.z - g0.z) < hyp(b.x - g1.x, b.z - g1.z) ? 1 : -1, g = s > 0 ? g0 : g1; return { x: g.x - n[0] * 20 - (g1.x - g0.x) * .5 * s, z: g.z - n[1] * 20 - (g1.z - g0.z) * .5 * s }; } return { x: lerp(g0.x, g1.x, u) + n[0] * 8, z: lerp(g0.z, g1.z, u) + n[1] * 8 }; }
  const px = q.x - b.x, pz = q.z - b.z, D = hyp(px, pz), B = brg(px, pz), s = q.s;
  const al = -(px * q.d1[0] + pz * q.d1[1]), on = (-px) * q.n1[0] + (-pz) * q.n1[1];       /* al > 0: már túl a bóján; on > 0: a jó oldalon */
  if (b.st === 0 && al > 0 && on < 0) return { x: q.x - q.d1[0] * 14 + q.n1[0] * 12, z: q.z - q.d1[1] * 14 + q.n1[1] * 12, back: true };   /* rossz oldalon ment el: vissza elé */
  if (b.st === 1 && D > rr * 1.7) { /* már túl van rajta, de messze: a kerülő kör 65 fokkal előrébb lévő pontja felé */ const a = brg(-px, -pz) - s * 65 * R; return { x: q.x + fx(a) * rr, z: q.z + fz(a) * rr }; }
  if (b.st === 1 || D < rr * 1.45) { const tx = s * -pz / D, tz = s * px / D; let h = brg(tx, tz); h += -s * clamp((D - rr) * .13, -.75, .95); if (b.st === 0 && D > rr) { const h2 = B + s * Math.asin(clamp(rr / D, 0, 1)); h = h2 + angd(h - h2) * .45; } return { x: q.x, z: q.z, h, arc: true }; }
  const h = B + s * Math.asin(clamp(rr / D, 0, 1)); return { x: b.x + fx(h) * D, z: b.z + fz(h) * D };
}
/* a játékos iránymutatója cirkálásnál: kevés, hosszú csapás. A bójához a kerülés oldaláról, legalább 30 méterről fordul rá (f: 1 = jobbcsapás, −1 = balcsapás, 0 = mindegy),
   így az utolsó szakaszon már nem kell fordulni; a ráfordulásnál 2,5 fokot ráhagy */
function tackTo(R0, b, h, D, f) {
  const d = angd(h - b.twd), A = Math.abs(d), cur = b.side, own = d === 0 || (d < 0 ? 1 : -1) === cur; if (A >= UA + 2.5 * R || own && A >= UA - 4 * R) return h; if (Math.abs(b.twa) > 95 * R) return A >= UA ? h : b.twd - (f && D < 60 ? -f : d < 0 ? 1 : -1) * UA;
  const u = D / Math.sin(2 * UA), st = u * Math.sin(UA - d), pt = u * Math.sin(UA + d), rem = cur > 0 ? st : pt, oth = cur > 0 ? pt : st, hold = b.twd - cur * UA, turn = b.twd + cur * UA, late = R0.t - b.tackT < 6;
  if (A >= UA || rem < 1) return hold; if (b.tacking) return hold;
  if (f && cur === f && oth > 3 && rem < 34 && rem > 7) return turn;
  if (!late && D > 80 && oth > rem * 3 && oth > 34) return turn;
  return hold;
}
