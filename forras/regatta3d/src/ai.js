/* Gépi ellenfelek: rajt, cirkálás (szélforgás, pöffök, zavart szél), hátszél, bójakerülés, előrelátó kitérés az útjogszabályok szerint. */
import { TAU, R, clamp, lerp, angd, hyp, fx, fz, brg } from "./util.js";
import { bestV, vmax, UA, DA, LH, HB, aim } from "./sim.js";

const TT = [.45, .95, 1.5, 2.15, 2.9, 3.8, 4.8, 6, 7.4], NK = TT.length, OFF = [0, -6, 6, -12, 12, -20, 20, -30, 30, -42, 42, -57, 57, -76, 76].map((d) => d * R);
const P = { x: new Float64Array(NK), z: new Float64Array(NK), h: new Float64Array(NK) };

export function think(S, b, dt) {
  const a = b.ai, T = S.t;
  if (b.fin) { parkIt(S, b, dt); return; }
  if (S.lv === "v" && b.pen > 0 && T > 0) {
    if (!b.spin && T > (a.penAt || 0)) { let cl = 1e9; for (const o of S.boats) { if (o === b || o.gone) continue; const c = S.cpa(b, o); cl = Math.min(cl, hyp(o.x - b.x, o.z - b.z) * .8, c.t < 7 ? c.d + 4 + c.t * .4 : 99); } let mk = 1e9; for (const m of S.obst) mk = Math.min(mk, hyp(m.x - b.x, m.z - b.z)); /* a rajt- és célhajó mellett sem kezd büntetőfordulóba */ for (const o of S.cb) for (let i = -1; i <= 1; i++) mk = Math.min(mk, hyp(o.x + fx(o.h) * 4.6 * i - b.x, o.z + fz(o.h) * 4.6 * i - b.z) - 5); const w8 = T - a.penAt; if (cl > 15 - w8 * .3 && mk > 17 - w8 * .3) { b.spin = b.twa > 0 ? -1 : 1; if (Math.abs(b.twa) > 95 * R) b.spin *= -1; b.acc = 0; S.say("penStart", { b }); } }
    if (b.spin) { b.rudT = b.spin; b.easeT = .42; b.spT = 0; a.cmd = b.h; return; }
  }
  a.next -= dt; if (a.next <= 0 || a.cmd == null) { a.dt = .15; a.next = .13 + S.r() * .04; decide(S, b); }
  const e = angd(a.cmd - b.h); b.rudT = clamp(e * 2.7 - b.w * .85, -1, 1); b.easeT = a.ease || 0;
  if (!b.started || b.ocs) b.spT = 0; else S.spinSet(b, null);
}
function parkIt(S, b, dt) {      /* befutás után a pálya szélén megáll */
  const a = b.ai, C = S.C; if (!a.park) { const s = (b.x - C.cx) * Math.cos(C.ax) + (b.z - C.cz) * Math.sin(C.ax) >= 0 ? 1 : -1, n = b.fin; const lo = C.finish.dir > 80, p = lo ? C.W(s * (C.L / 2 + 62 + (n % 3) * 15), -46 - 11 * n) : C.W(s * (C.U * .62 + 46 + (n % 3) * 15), C.U * (.25 + .085 * n)); a.park = p; }
  const d = hyp(a.park[0] - b.x, a.park[1] - b.z); if (d < 16) b.gone = true; let h = brg(a.park[0] - b.x, a.park[1] - b.z); if (Math.abs(angd(h - b.twd)) < UA) h = b.twd + (angd(h - b.twd) >= 0 ? UA : -UA); if (b.gone) h = b.twd - 62 * R;
  a.next -= dt; if (a.next <= 0) { a.next = .2; near(S, b); const r = best(S, b, h, 0); a.cmd = r; } b.rudT = clamp(angd(a.cmd - b.h) * 2.4 - b.w * .8, -1, 1); b.easeT = b.gone ? .97 : .3; b.spT = 0;
}
/* a közeli hajók előre becsült útja */
function near(S, b) {
  const L = b._near || (b._near = []); L.length = 0; const T = S.t, a = b.ai;
  for (const o of S.boats) {
    if (o === b || o.gone) continue; const dx = o.x - b.x, dz = o.z - b.z, d = hyp(dx, dz); if (d > 62) continue; const cl = (fx(b.h) * b.v - fx(o.h) * o.v) * dx + (fz(b.h) * b.v - fz(o.h) * o.v) * dz; if (d > 20 && cl < 0) continue;
    if (a.blind && a.blind.o === o && a.blind.t > T && d > 7) continue;
    let q = o._p; if (!q || q.t !== T) { q = o._p = o._p || { x: new Float64Array(NK), z: new Float64Array(NK), h: new Float64Array(NK) }; q.t = T; const cmd = o.me && !o.auto ? o.h + clamp(o.w, -.8, .8) * .9 : o.spin ? o.h + o.spin * 1.6 : o.ai.cmd == null ? o.h : o.ai.cmd; roll(o, cmd, Math.max(0, o.v), q); }
    const ro = S.role(b, o); L.push({ o, d, give: ro[0] === b || !!o.spin || o.ocs, r: o.spin ? 21 : ro[1], q });
  }
  return L;
}
function roll(b, h, v, q) { const d0 = angd(h - b.h); let x = b.x, z = b.z, t0 = 0; for (let k = 0; k < NK; k++) { const t = TT[k], m = (t + t0) / 2, hm = b.h + clamp(d0, -.6 * m, .6 * m); x += fx(hm) * v * (t - t0); z += fz(hm) * v * (t - t0); q.x[k] = x; q.z[k] = z; q.h[k] = b.h + clamp(d0, -.6 * t, .6 * t); t0 = t; } }
const CO = 2.05, CR = 1.62;
function gap(x, z, h, X, Z, H) { const ax = fx(h) * CO, az = fz(h) * CO, bx = fx(H) * CO, bz = fz(H) * CO, dx = X - x, dz = Z - z; let m = hyp(dx + bx - ax, dz + bz - az); m = Math.min(m, hyp(dx + bx + ax, dz + bz + az), hyp(dx - bx - ax, dz - bz - az), hyp(dx - bx + ax, dz - bz + az)); return m - CR * 2; }
let WHO = null;
function risk(S, b, h, ease, all) {
  const kn = b.tws, A = Math.abs(angd(b.twd - h)); let v = Math.max(1.2, lerp(Math.max(0, b.v), bestV(kn, A, b.sp > .5) * b.spd, .5)) * (1 - .6 * ease); roll(b, h, v, P); let c = 0, wc = 0; WHO = null;
  for (const n of b._near) {
    const gv = n.give || all, hz = gv ? 7.4 : 3.5, mg = n.o.spin ? 5.5 : gv ? (n.r === 11 || n.r === 18 ? 1.9 : 3) : 1.35; let s = 0;
    for (let k = 0; k < NK && TT[k] <= hz; k++) { const g = gap(P.x[k], P.z[k], P.h[k], n.q.x[k], n.q.z[k], n.q.h[k]); if (g < mg) { const e = (mg - g) / mg; s += e * e * (1.2 - TT[k] / 9) * 26; } }
    if (n.o.gone) s *= 1.2; if (s > wc) { wc = s; WHO = n; } c += s;
  }
  for (const m of S.obst) { const d = hyp(m.x - b.x, m.z - b.z); if (d > 40) continue; const rad = m.k === "kerulo" ? 2.95 : 2.4; for (let k = 0; k < 7; k++) { const x = P.x[k], z = P.z[k], q = Math.min(hyp(m.x - x, m.z - z), hyp(m.x - x - fx(P.h[k]) * 3, m.z - z - fz(P.h[k]) * 3), hyp(m.x - x + fx(P.h[k]) * 2.6, m.z - z + fz(P.h[k]) * 2.6)); if (q < rad) c += ((rad - q) / rad) * 30 * (1.1 - TT[k] / 7); } }
  for (const o of S.cb) { const d = hyp(o.x - b.x, o.z - b.z); if (d < 55) for (let k = 0; k < NK; k++) for (let i = -1; i <= 1; i++) { const q = hyp(o.x + fx(o.h) * 4.6 * i - P.x[k], o.z + fz(o.h) * 4.6 * i - P.z[k]); if (q < 6.8) c += (6.8 - q) * 14 * (1.12 - TT[k] / 9); } }
  return c;
}
function best(S, b, des, ease) {
  const a = b.ai, T = S.t; const up = angd(des - b.twd); let bc = 1e9, bh = des, bo = 0, base = 0; a.es = 0; const c0 = risk(S, b, des, ease), who = WHO; base = c0; if (c0 < .02) { a.off = 0; a.evade = null; a.evT = 0; return des; }
  for (let i = 0; i < OFF.length; i++) {
    const h = des + OFF[i], A = Math.abs(angd(h - b.twd)); let c = i ? risk(S, b, h, ease) : c0; if (A < 37 * R) c += 14 + (37 * R - A) * 40;
    const dev = Math.abs(OFF[i]) / R; c += dev * .075 + dev * dev * .0011; if (a.off && Math.sign(OFF[i]) === Math.sign(a.off)) c -= .5; if (Math.abs(OFF[i] - a.off) < .02) c -= .35;
    if (c < bc) { bc = c; bh = h; bo = OFF[i]; }
  }
  /* lassítás a mögé-engedéshez */
  if (bc > 2.4) for (const f of [0, -18 * R, 18 * R, -44 * R, 44 * R]) { const h = des + f; if (Math.abs(angd(h - b.twd)) < 37 * R) continue; const c = risk(S, b, h, .85) + 3 + Math.abs(f) * 2; if (c < bc) { bc = c; bh = h; bo = f; a.es = .85; } }
  /* átfordulás mint kitérés (cirkálásnál) */
  if (Math.abs(up) < 62 * R && T - b.tackT > 5 && T - b.gybeT > 4 && !b.tacking) { const h = b.twd + (b.side > 0 ? UA : -UA); const c = risk(S, b, h, ease, true) * 1.6 + 4.6; if (c < bc) { bc = c; bh = h; bo = 0; a.tackH = b.side; a.hold = T + 4.5; } }
  a.off = bo; if (who && !who.give && (Math.abs(bo) > 11 * R || a.es) && !who.o.fin) { if (a.evade !== who.o) { a.evade = who.o; a.evT = 0; } a.evT += a.dt; } else { a.evade = null; a.evT = 0; }
  /* néha nem veszik észre a másikat (a kevésbé jó versenyzők gyakrabban) */
  if (who && who.give && (a.blT || 0) < T) { a.blT = T + 9; if (S.r() < (1 - b.sk) * .3) a.blind = { o: who.o, t: T + 3.2 }; }
  return bh;
}
/* ferde haladás felbontása a két csapásra: [jobbcsapás hossza, balcsapás hossza] */
function split(d, D, U) { const X = D * Math.sin(d), Y = D * Math.cos(d); return [(Y / Math.cos(U) - X / Math.sin(U)) / 2, (Y / Math.cos(U) + X / Math.sin(U)) / 2]; }
const G1 = {}, G2 = {};
function beat(S, b, h, D, q) {
  const a = b.ai, T = S.t, d = angd(h - b.twd), [st, pt] = split(d, D, UA), cur = b.side > 0 ? st : pt, oth = b.side > 0 ? pt : st, hs = b.twd - UA, hp = b.twd + UA; let side = b.side;
  if (a.hold > T) return side > 0 ? hs : hp;
  const since = T - b.tackT; let go = false;
  const lay = 1.5 + a.err; if (cur < lay && oth > 7) go = since > 2.2; else if (since > 8 && oth > Math.max(18, .16 * D) && cur > 0) {
    const sh = angd(b.twd - S.C.ax) / R * b.side; let s = -1.75; s += -sh * .23;                       /* sh < 0: orrszélre fordult */
    S.W.at(b.x + fx(hs) * 48, b.z + fz(hs) * 48, G1); S.W.at(b.x + fx(hp) * 48, b.z + fz(hp) * 48, G2); s += ((b.side > 0 ? G2.s - G1.s : G1.s - G2.s) / S.W.spd) * 3.2;
    if (b.dirty < .87) s += 1.5; if (since < 15) s -= (15 - since) * .16; if (cur < .2 * (cur + oth)) s += .7;
    const g = q || S.C.route[0], u = ((b.x - (g.px + g.x) / 2) * Math.cos(S.C.ax) + (b.z - (g.pz + g.z) / 2) * Math.sin(S.C.ax)) / S.C.U, want = a.pref * .34 * clamp(D / 170, 0, 1); s += (b.side > 0 ? want - u : u - want) * 2.1; s += (S.r() - .5) * .8 * (1.4 - b.sk);
    go = s > 0;
  }
  if (go && Math.abs(b.twa) < 75 * R) { const nh = side > 0 ? hp : hs; const c = risk(S, b, nh, 0, true); if (c < .5 || cur < -18) { side = -side; a.hold = T + 3.6; a.err = S.r.r(-.5, 1.5) + (1 - b.sk) * S.r.r(-3, 7); } else a.wait = T; }
  return side > 0 ? hs : hp;
}
function run(S, b, h, D) {
  const a = b.ai, T = S.t, dn = b.twd + Math.PI, d = angd(h - dn), U = Math.PI - DA; if (D < 34) return h; const X = D * Math.sin(d), Y = D * Math.cos(d), k1 = (Y / Math.cos(U) - X / Math.sin(U)) / 2, k2 = (Y / Math.cos(U) + X / Math.sin(U)) / 2;   /* k1: a szélhátra nézve balra, k2: jobbra tartó szakasz */
  const hL = dn - U, hR = dn + U; let s = a.run || (Math.abs(angd(b.h - hL)) < Math.abs(angd(b.h - hR)) ? -1 : 1); const cur = s < 0 ? k1 : k2, oth = s < 0 ? k2 : k1, since = T - (a.runT || -99);
  if (cur < 1 && oth > 5 && since > 2) { s = -s; a.runT = T; } else if (since > 13 && oth > 30 && cur > 12) { S.W.at(b.x + fx(hL) * 45, b.z + fz(hL) * 45, G1); S.W.at(b.x + fx(hR) * 45, b.z + fz(hR) * 45, G2); const g = (s < 0 ? G2.s - G1.s : G1.s - G2.s) / S.W.spd * 3 + (b.dirty < .88 ? 1.4 : 0) - 1.5 + (S.r() - .5) * .8; if (g > 0) { s = -s; a.runT = T; } }
  a.run = s; return s < 0 ? hL : hR;
}
function decide(S, b) {
  const a = b.ai, C = S.C, T = S.t; near(S, b); let des, ease = 0;
  if (!b.started) {
    const D = -S.lineV(b, 4), dl = D / Math.cos(UA), vf = bestV(b.tws, UA, false) * b.spd, need = (Math.max(0, dl) + (vf - Math.max(0, b.v)) * 2.2) / vf, u = (b.x) * Math.cos(C.ax) + (b.z) * Math.sin(C.ax);
    if (T < 0) { const slack = -T + a.late * .55 - need; des = b.twd - UA; const cu = u - Math.tan(UA) * Math.max(0, D), er = a.slot - cu; des += clamp(er * .014, -.42, .07); if (slack > .25) ease = clamp(slack / 2.4, 0, 1); if (D < 1.2) { des = b.twd - 80 * R; ease = 1; } if (D < 8 && T < -2.5) ease = 1; if (b.v < .9 && ease > .6) ease = .62; }
    else if (b.ocs) { const S0 = C.start, h = brg(-S0.dx, -S0.dz); des = h - .35 * b.side; ease = 0; if (D > -6) des = h; }
    else { const L2 = C.L * C.L, S0 = C.start, k = clamp(((b.x - S0.a.x) * (S0.b.x - S0.a.x) + (b.z - S0.a.z) * (S0.b.z - S0.a.z)) / L2, .1, .9), tx = lerp(S0.a.x, S0.b.x, k) + S0.dx * 6, tz = lerp(S0.a.z, S0.b.z, k) + S0.dz * 6, h = brg(tx - b.x, tz - b.z); des = Math.abs(angd(h - b.twd)) < UA ? beat(S, b, h, hyp(tx - b.x, tz - b.z), null) : h; }
    a.cmd = best(S, b, des, ease); a.ease = Math.max(ease, a.es); return;
  }
  const q = C.route[b.leg]; if (!q) { a.cmd = b.h; return; }
  if (q.gate && a.gate == null) a.gate = S.r() < .5 ? .3 : .7; if (!q.gate) a.gate = null;
  let rr = a.rr; if (q.m) { const D = hyp(q.x - b.x, q.z - b.z); if (D < 46) { let n = 0; for (const e of b._near) if (e.o.leg === b.leg && e.give && hyp(q.x - e.o.x, q.z - e.o.z) < D + 1.5) n++; a.rrx = lerp(a.rrx || 0, Math.min(3, n) * 3.1, .12); } else a.rrx = 0; rr += a.rrx; }
  const p = aim(S, b, q, rr); let h = p.h != null ? p.h : brg(p.x - b.x, p.z - b.z), D = Math.max(3, hyp(p.x - b.x, p.z - b.z)), A = Math.abs(angd(h - b.twd));
  if (p.arc) { if (A < UA) { if (b.st === 1) { const nt = angd(h - b.twd) < 0 ? 1 : -1;   /* a kerülés után cirkálni kell: a jelenlegi csapáson élesre húz, és csak akkor fordul át, ha a következő szakasz úgy kívánja */
        des = Math.abs(b.twa) < 90 * R || T - b.tackT < 4 ? b.twd - b.side * UA : b.twd - nt * UA; const past = (b.x - q.x) * q.d2[0] + (b.z - q.z) * q.d2[1]; if (past < 0 && hyp(b.x - q.x, b.z - q.z) > rr * 1.9 && T - b.tackT > 3) des = b.twd + b.side * UA; }
      else des = beat(S, b, brg(q.x + q.n1[0] * rr - b.x + q.d1[0] * 3, q.z + q.n1[1] * rr - b.z + q.d1[1] * 3), Math.max(4, hyp(q.x + q.n1[0] * rr - b.x, q.z + q.n1[1] * rr - b.z)), q); } else des = h; }
  else if (A < UA) des = beat(S, b, h, D, q); else if (A > DA) des = run(S, b, h, D); else { des = h + (A < 100 * R ? 2.6 * R * -b.side * -1 : 0); a.run = 0; }
  /* ha szélbe állva elakadt (például a célhajó mellett), 75 fokra kifordul a szélből a szabad oldal felé, amíg fel nem gyorsul */
  a.slow = b.v < .9 ? (a.slow || 0) + a.dt : b.v > 2.6 ? 0 : a.slow || 0; if (a.slow > 5) { let m = null, d = 1e9; for (const o of [...S.cb, ...S.obst]) { const q = hyp(o.x - b.x, o.z - b.z); if (q < d) { d = q; m = o; } } const k = m && d < 22 && angd(brg(b.x - m.x, b.z - m.z) - b.twd) < 0 ? -1 : m && d < 22 ? 1 : -b.side; a.cmd = b.twd + (a.esc || (a.esc = k)) * 75 * R; a.ease = 0; return; } a.esc = 0;
  a.cmd = best(S, b, des, 0); a.ease = a.es;
}
