/* a csaták rendezője: helyszín, kamera, fények, hatások, idő – a jelenetek (jelenet-*.js) erre épülnek */
import * as THREE from "three";
import { A, KOZ, figAnyag, hatU, tab } from "./anyag.js";
import { Reszek, KE, Lokes, Nyomok, Cso, Kotel, Villam, nyalab, vizAnyag, torzGomb, Sav, vagasAnyag, Raj, Uszaly } from "./hatas.js";
import { Torott, voronoi, szeletek, cikkek, magpontok, talajM } from "./torik.js";
import { SK, MAG, YC, HELY, CSN } from "./figura.js";
import { mag, V, kor, lp, sima, sz, kb, kb2, ki2, ki3, be2, be3, TAU, zaj1, kulcs } from "./kozos.js";
export const J = {};   /* "p-n": jelenet */
export const D0 = 1.7;
const UP = V(0, 1, 0);
export class Harc {
  constructor(v, mu, tk, atl, hang) { this.v = v; this.mu = mu; this.tk = tk; this.h = hang; this.fx = new Reszek(v.fxk, atl); this.lo = new Lokes(v); this.ny = new Nyomok(v); this.megy = false; this.T = new THREE.Group(); v.fxk.add(this.T); this.torl = []; }
  /* o: { a: {t, cs, x, z}, b: {t, cs, x, z, ry}, jel, mag, kesz, matt } */
  indit(o) {
    this.o = o; this.megy = true; this.t = -.95; this.vt = 0; this.seb = 1; this.esem = []; this.raztr = 0; this.K = null; this.kv = null; this.kk = null; this.vv = null; this.fosz = new Map(); this.csM = 0; this.csH = 0; this.torl = []; this.sim = []; this.tl = []; this.hal = []; this.r = mag(o.mag || 7); const v = this.v, r = this.r;
    const ax = o.a.x, az = o.a.z, bx = o.b.x, bz = o.b.z, d = Math.hypot(bx - ax, bz - az) || 1, dx = (bx - ax) / d, dz = (bz - az) / d; { const jl = (o.jel && J[o.jel]) || J[o.a.t + "-" + o.b.t] || J.alap; this.D = o.D || jl.D || D0; } this.O = V(bx - dx * this.D / 2, 0, bz - dz * this.D / 2); this.ang = Math.atan2(-dz, dx); this.T.position.copy(this.O); this.T.rotation.y = this.ang; this.T.updateMatrixWorld(true);
    /* a két szereplő saját, hatásokkal felszerelt példánya */
    this.A = this.szerep(o.a.t, o.a.cs); this.B = this.szerep(o.b.t, o.b.cs); this.a0 = this.be(V(ax, 0, az)); const by = o.b.ry == null ? null : o.b.ry - this.ang; this.A.G.position.copy(this.a0); this.B.G.position.set(this.D / 2, 0, 0); this.A.ry0 = o.a.ry == null ? this.nezA(o.a.t) : szogk(o.a.ry - this.ang); this.B.ry0 = by == null ? this.nezB(o.b.t) : szogk(by); this.A.ry = this.nezA(o.a.t); this.B.ry = this.nezB(o.b.t); this.A.G.rotation.y = this.A.ry0; this.B.G.rotation.y = this.B.ry0; this.T.updateMatrixWorld(true);
    /* környezet elforgatása: a kamera mögött mindig a legszebb panoráma legyen */
    this.y0 = v.yw || 0; const vx = dz, vz = -dx; this.y1 = this.y0 + szogk(Math.atan2(vx, -vz) - this.y0); this.nap0 = Object.assign({}, v.napIr); this.kam0 = { p: v.kam.p.clone(), l: v.kam.l.clone(), fov: v.kam.fov, elt: v.kam.elt }; this.sz0 = { uB: v.sz.uB.value, uV: v.sz.uV.value, uSa: v.sz.uSa.value, uEx: v.sz.uEx.value }; this.leg = { env: 1, nap: 1, vih: 0, szin: [1, 1, 1], sot: 0, ex: 1, sa: 1.10, iz: .34, vi: .42 }; this.legc = Object.assign({}, this.leg);
    this.jel = (o.jel && J[o.jel]) || J[o.a.t + "-" + o.b.t] || J.alap; const s = this.sc = this.jel(this); this.d = s.d; this.hat = s;
    /* a kellékek már a bevezetés alatt is a jelenet nulladik pillanatának állapotában legyenek (semmi ne lógjon ki előre) */
    if (s.f && !s.elo && !s.nemNulla) { const m = [this.A.G, this.B.G].map((g) => [g, g.position.clone(), g.quaternion.clone(), g.scale.clone(), g.visible]); s.f(0, 1e-4); m.forEach(([g, p, q, k, v2]) => { g.position.copy(p); g.quaternion.copy(q); g.scale.copy(k); g.visible = v2; }); this.raztr = 0; }
    v.elokell = 1; return this;
  }
  szerep(t, cs) { const f = this.mu.uj(t, cs, this.v.q > 0 ? 0 : 1, {}); this.T.add(f.G); f.t = t; f.minden = (g) => { for (const n in f.hat) g(f.hat[n], n); }; f.G.traverse((q) => { q.frustumCulled = false; }); return f; }
  /* alap nézési irányok: a mellszobrok fejfordulata miatt mindkét arc látszik */
  nezA(t) { return t === "k" ? 1.62 : t === "q" ? 1.70 : t === "n" ? Math.PI / 2 : 0; }
  nezB(t) { return t === "k" ? -.62 : t === "q" ? -.55 : t === "n" ? -Math.PI / 2 : 0; }
  /* helyi <-> világ */
  ki(p) { return p.clone().applyMatrix4(this.T.matrixWorld); }
  be(p) { return this.T.worldToLocal(p.clone()); }
  W(x, y, z) { return V(x, y, z).applyMatrix4(this.T.matrixWorld); }
  Wd(x, y, z) { return V(x, y, z).applyAxisAngle(UP, this.ang); }
  W3(x, y, z) { const p = this.W(x, y, z); return [p.x, p.y, p.z]; }
  D3(x, y, z) { const p = this.Wd(x, y, z); return [p.x, p.y, p.z]; }
  /* időzített esemény */
  at(t, f) { this.esem.push({ t, f, k: 0 }); }
  /* ismétlődő kibocsátás: másodpercenként n */
  foly(t0, t1, n, f) { this.sim.push({ m: 0, lep: (dt, t) => { if (t < t0 || t > t1) return; const s = this.sim_; f; }, t0, t1, n, f, fo: 1 }); }
  /* képkockánként futó kisebb mozgatók */
  fut(f) { this.sim.push({ lep: f }); }
  tesz(o, sz = this.T) { sz.add(o); this.torl.push(() => o.removeFromParent()); return o; }
  takar(f) { this.torl.push(f); }
  /* egy figura modellpontja a helyszín helyi terében */
  pont(f, x, y, z) { const k = SK[f.t]; f.G.updateMatrix(); return V(x * k, y * k, z * k).applyMatrix4(f.G.matrix); }
  /* a figura ledöntése a talpa széle körül: szög, dőlésirány (helyi szög a függőleges körül) */
  dont(f, x, z, szog, ir, em = 0, talp = null) { const r = talp == null ? SK[f.t] * 1.15 : talp, dx = Math.cos(ir), dz = Math.sin(ir), s = Math.sign(szog) || 1; const ax = _w.set(dz, 0, -dx).normalize(); f.G.quaternion.setFromAxisAngle(ax, szog); f.G.quaternion.multiply(_q3.setFromAxisAngle(UP, f.ry)); const px = x + dx * r * s, pz = z + dz * r * s; _w2.set(-dx * r * s, 0, -dz * r * s).applyQuaternion(_q3.setFromAxisAngle(ax, szog)); f.G.position.set(px + _w2.x, _w2.y + em, pz + _w2.z); }
  /* kamera kulcskockák: {t, p, l, f, r, v} – v: vágás előtte */
  kam(K) { this.K = K; }
  razd(e) { this.raztr = Math.min(1.4, this.raztr + e); }
  villan(sz, e, ido = .25) { const f = this.v.sz.uFe.value; let t = 0; this.fut((dt) => { t += dt / Math.max(.2, this.seb); const k = Math.max(0, 1 - t / ido); f.set(sz[0], sz[1], sz[2], e * k * k); }); }
  feny(i, p, sz, e) { const q = KOZ.uPl.value[i]; if (p) q.set(p.x, p.y, p.z, e); else q.w = 0; if (sz) KOZ.uPc.value[i].set(...sz); }
  /* törés előkészítése (nyugalmi helyzetből), majd élesítése a figura pillanatnyi helyén */
  tor(f, cel, o = {}) {
    f.G.updateMatrixWorld(true); const L = []; for (const n in f.r) { if (o.nelkul && o.nelkul.includes(n)) continue; const m = f.r[n], tx = { buszt: f.tip === "k" ? "kapitany" : "kiralyno", sapka: "sapka", korona: "korona", csiko: "csiko" }[n]; const g = n === "csiko" ? f.lanc.suto() : null; L.push({ mesh: m, geo: g, tex: tx, maszk: tx && m.material.userData.U.uMs.value.toArray(), belul: !["kotel", "szalag", "korona", "sapka", "kerek"].includes(n) }); }
    const t = new Torott(this.v, this.tk, f.cs, L, cel, Object.assign({ k: 1 }, o)); t.G.visible = false; t.M0 = new THREE.Matrix4().copy(f.G.matrixWorld).invert(); t.MR = new Map(L.map((l) => [l.mesh, l.mesh.matrixWorld.clone().invert()])); t.fig = f; t.rej = L.map((l) => l.mesh); this.v.fxk.add(t.G); this.takar(() => t.torol()); (this.tl = this.tl || []).push(t); return t;
  }
  eles(t, o = {}) { const f = t.fig; f.G.updateMatrixWorld(true); if (o.mesh) { o.mesh.updateWorldMatrix(true, false); t.illeszt(new THREE.Matrix4().multiplyMatrices(o.mesh.matrixWorld, t.MR.get(o.mesh))); } else t.illeszt(new THREE.Matrix4().multiplyMatrices(f.G.matrixWorld, t.M0)); t.G.visible = true; t.rej.forEach((m) => { m.visible = false; }); t.fut = 1; const cs = { talaj: o.talaj, g: o.g, pattan: o.pattan, csobb: (b) => { this.csobban([b.p.x, -1.40, b.p.z], .35 + b.r * 1.6); if (o.csobb) o.csobb(b); }, koppan: (b, e) => { if (o.koppan) o.koppan(b, e); else if (e > 1.6 && this.r() < .35) this.h.fem(kor(e * .05, .03, .22), 500 + 900 * this.r() / (b.r * 4 + .3), .35); } }; this.fut((dt) => { if (t.fut) t.lep(dt, typeof o.dt === "function" ? cs : cs); }); return t; }
  /* véletlen Voronoi-darabok */
  darabok(n, o = {}) { return (bel, dob) => { const P = magpontok(bel, dob, n, this.r, Object.assign({ tav: .13, hatar: .015 }, o)); return voronoi(P, { zaj: o.zaj == null ? .025 : o.zaj, zf: o.zf || 5, sk: o.sk }); }; }
  sikok(L, o) { return szeletek(L.map((l) => { const n = this.Wd(...l.n); const p = this.W(...l.p); return { n: [n.x, n.y, n.z], d: n.dot(p) }; }), o); }
  /* csobbanás a tóban vagy a táblán */
  csobban(p, m = 1, o = {}) { const fx = this.fx, r = this.r; fx.uj({ p: [p[0], p[1] + m * .30, p[2]], v: [0, m * .55, 0], g: m * 1.3, k: KE.KORONA + 1 + r.e(3), e: .60 * Math.sqrt(m) + .22, s: [m * .32, m * .92], ar: .85, ro: 0, sz: [.95, .98, 1], f: [.04, .62] }); fx.uj({ p: [p[0], p[1] + m * .30, p[2]], v: [0, m * 1.25, 0], g: m * 2.6, k: [1, 3, 14][r.e(3)], e: .70 * Math.sqrt(m) + .25, s: [m * .26, m * .80], ar: 1.05, sz: [.95, .98, 1], f: [.06, .66], kes: .04 }); if (m > .9) fx.n(2, () => ({ p: [p[0] + r.p() * m * .3, p[1] + m * .15, p[2] + r.p() * m * .2], v: [r.p() * m * .5, m * .7, r.p() * .3], g: m * 2, k: KE.HAB + 1 + r.e(3), e: .7 * Math.sqrt(m) + .3, s: [m * .2, m * .6], sz: [.92, .96, 1], a: .85, f: [.05, .7], kes: .05 })); fx.n(Math.round(10 * m + 4), () => { const a = r() * TAU, s = (.5 + r()) * m * 1.1; return { p: [p[0], p[1] + .05, p[2]], v: [Math.cos(a) * s, (1.4 + r() * 2.2) * Math.sqrt(m), Math.sin(a) * s], g: 6.5, k: KE.PONT, e: .7 + r() * .5, s: [.03 * m + .012, .012], sz: [.9, .97, 1], f: [.02, .3] }; }); const viz = p[1] < -1; if (viz) { const H = this.v.vizU.uHab.value, i = (this.hk = ((this.hk || 0) + 1) % 4), q = H[i]; q.set(p[0], p[2], .1, 1); let t = 0; this.fut((dt) => { t += dt; q.z = .15 + t * 1.6 * Math.sqrt(m); q.w = Math.max(0, 1 - t / 2.4) * Math.min(1, m); }); } if (m > .5) this.h.csobb(kor(m * .7, .2, 1.1)); else if (r() < .5) this.h.csobb(m * .4); }
  /* por, szikra, füst rövidítések: p, v világban */
  por(p, n, o = {}) { const r = this.r; this.fx.n(n, () => { const a = r() * TAU, s = (o.v || 1) * (.3 + r()); return { p: [p[0] + r.p() * (o.sz || .15), p[1] + r() * (o.m || .1), p[2] + r.p() * (o.sz || .15)], v: [Math.cos(a) * s, (o.fel == null ? .35 : o.fel) * (.3 + r()), Math.sin(a) * s], le: 2.2, k: KE.FUST + r.e(4), e: (o.e || 1.3) * (.7 + r() * .6), s: [(o.s || .22) * .5, (o.s || .22) * (1.6 + r())], ro: r() * TAU, vr: r.p() * .7, sz: o.c || [.86, .74, .60], a: (o.a || .55) * .8, f: [.08, .7], ka: .5 }; }); }
  szikra(p, n, o = {}) { const r = this.r, d = o.d || [0, 1, 0], sp = o.sp == null ? 1 : o.sp; this.fx.n(n, () => { const s = (o.v || 3) * (.35 + r()); return { p: [p[0], p[1], p[2]], v: [(d[0] + r.p() * sp) * s, (d[1] + r.p() * sp) * s, (d[2] + r.p() * sp) * s], g: o.g == null ? 7 : o.g, le: .6, k: KE.CSIK, ny: o.ny || .055, ar: .5, e: (o.e || .55) * (.5 + r()), s: [(o.s || .035), .008], sz: o.c || [5, 2.4, .7], sz2: o.c2 || [2.4, .5, .08], add: 1, f: [.01, .5], ta: o.ta == null ? .01 : o.ta, pt: .35 }; }); }
  robbanas(p, m = 1, o = {}) { const r = this.r, fx = this.fx; fx.uj({ p, k: KE.PONT, e: .22, s: [m * .8, m * 1.9], sz: [9, 6, 3], add: 1, f: [0, .8] }); if (o.tuz !== 0) fx.n(Math.round(5 + 4 * m), (i) => ({ p: [p[0] + r.p() * .16 * m, p[1] + r.p() * .16 * m, p[2] + r.p() * .16 * m], v: [r.p() * 1.2 * m, (r() * 1.1 + .1) * m, r.p() * 1.2 * m], le: 3, k: KE.TUZG + r.e(4), e: .5 + r() * .45, s: [.18 * m, (.42 + r() * .3) * m], ro: r() * TAU, vr: r.p() * 1.5, sz: o.c || [2.6, 1.9, 1.3], sz2: [.6, .35, .3], add: .25, f: [.02, .55], kes: i * .018 })); this.szikra(p, Math.round(26 * m), { v: 4.2 * Math.sqrt(m), sp: 1, c: o.sc }); if (o.fust !== 0) fx.n(Math.round(7 * m), () => ({ p: [p[0] + r.p() * .2 * m, p[1] + r() * .2 * m, p[2] + r.p() * .2 * m], v: [r.p() * .7, .5 + r() * .8, r.p() * .7], le: 1.2, k: KE.FUST + r.e(4), e: 1.4 + r() * 1.1, s: [.22 * m, (.6 + r() * .5) * m], ro: r() * TAU, vr: r.p() * .5, sz: o.fc || [.16, .145, .14], a: .7, f: [.18, .7], kes: .12 + r() * .15 })); this.lo.uj(V(...p), 1.9 * m, .42, .085); this.razd(.45 * m); let t = 0; const c = V(...p); this.fut((dt) => { t += dt; const k = Math.max(0, 1 - t / .55); this.feny(2, k > 0 ? c : null, o.lc || [1, .62, .28], 9 * m * k * k); }); }
  /* egy alkatrész (korona, sapka) leválasztása saját, a figurával egyező állású csoportba */
  levesz(f, nev) { const m = f.r[nev]; f.G.updateMatrixWorld(true); const w = new THREE.Box3().setFromObject(m).getCenter(V(0, 0, 0)), g = new THREE.Group(); this.tesz(g); g.position.copy(this.be(w)); g.quaternion.copy(f.G.quaternion); g.updateMatrixWorld(true); const mm = g.matrixWorld.clone().invert().multiply(m.matrixWorld); g.add(m); m.matrixAutoUpdate = false; m.matrix.copy(mm); m.matrixWorldNeedsUpdate = true; return g; }
  /* gyorsan forgó kerék elmosódása: áttetsző másolatok a forgás mentén */
nyomok(f, n = 5) { const L = [], k = f.r.kerek; for (let i = 0; i < n; i++) { const m = figAnyag({ cs: f.cs, k: .32, attetszo: 1 }), q = new THREE.Mesh(k.geometry, m); q.renderOrder = 6; q.frustumCulled = false; q.visible = false; k.add(q); L.push({ q, m }); this.takar(() => { q.removeFromParent(); m.dispose(); }); } return (szog, w) => { const e = kor((Math.abs(w) - 9) / 26); L.forEach((l, i) => { l.q.visible = e > .02 && k.visible; l.q.rotation.z = -Math.sign(w) * (i + 1) * Math.min(.13, Math.abs(w) / 60 / n * 1.15); l.m.userData.U.uAt.value = e * .40 * (1 - i / (n + 1)); }); }; }
  /* tó felé eső legközelebbi irány (helyi szögben a háttér felé); [irány x, z, távolság a vízig] */
  toIrany(p, lim = 1.25) { let b = null; const w = this.ki(p); for (let a = -lim; a <= lim; a += .1) { const lx = Math.sin(a + .35), lz = -Math.cos(a + .35), d = this.Wd(lx, 0, lz); let t = 0; while (t < 16 && talajM(w.x + d.x * t, w.z + d.z * t) !== null) t += .1; const s = t + Math.abs(a) * .8; if (!b || s < b[3]) b = [lx, lz, t, s]; } return b; }
  /* ----------- egy képkocka ----------- */
  lepes(dt0) {
    if (!this.megy) return; const v = this.v, dt = Math.min(.05, dt0) * this.seb; this.t += dt; this.vt += dt0; const t = this.t, d = this.d; let el = sima(-.95, -.15, t), vi = sima(d, d + .75, t);
    /* a többi bábu elhalványul, majd visszatér */
    const lat = 1 - sima(-.95, -.35, t) + sima(d + .05, d + .7, t); this.halvany(kor(lat));
    /* bevezetés: a támadó a helyére csúszik, mindkét fél szembefordul */
    if (t < 0) { const k = kb(sz(t, -.85, 0)); this.A.G.position.lerpVectors(this.a0, _v.set(-this.D / 2, 0, 0), k); this.A.G.rotation.y = this.A.ry0 + szogk(this.A.ry - this.A.ry0) * k; this.B.G.rotation.y = this.B.ry0 + szogk(this.B.ry - this.B.ry0) * k; if (this.A.t === "n") this.A.G.position.y = Math.sin(k * Math.PI) * .32; }
    for (const e of this.esem) if (!e.k && t >= e.t) { e.k = 1; e.f(); }
    for (const s of this.sim.slice()) { if (s.fo) { if (t >= s.t0 && t <= s.t1) { s.m += dt * (typeof s.n === "function" ? s.n(t) : s.n); while (s.m >= 1) { s.m--; s.f(t); } } } else s.lep(dt, t); }
    if (t >= 0 || this.sc.elo) this.sc.f && this.sc.f(Math.min(t, d + 9), dt);
    this.A.elet && t < 0 && this.A.elet(KOZ.uT.value); if (t < 0) this.B.elet(KOZ.uT.value);
    /* a maradványok a jelenet végén szétfoszlanak */
    const fz = sima(d - 1.05, d - .28, t); if (fz > 0 && !this.sc.sajatVeg) { const c = this.B.cs === "w" ? [.80, .95, 1.25] : [1.35, .80, .24], f = (u) => { if (!u || !u.uFos) return; if (!this.fosz.has(u)) this.fosz.set(u, u.uFos.value.x > 0); if (this.fosz.get(u)) return; u.uFos.value.set(fz * .999, 0, 0, 0); u.uFosC.value.set(c[0], c[1], c[2]); }; this.tl.forEach((q) => f(q.hat)); for (const n in this.B.hat) f(this.B.hat[n]); this.csillamlik(dt, t, d, c); }
    const mk = 1 - sima(d - .85, d - .25, t); if (mk < 1) { this.hal.forEach((m) => { if (m.userData.U) m.userData.U.uAt.value = mk; else if (m.uniforms && m.uniforms.uA) m.uniforms.uA.value *= mk; }); }
    /* fényhangulat */
    const L = this.leg, c = this.legc, kk = Math.min(1, dt0 * 5.5); const cel = vi > 0 ? { env: 1, nap: 1, vih: 0, szin: [1, 1, 1], sot: 0, ex: 1, sa: 1.10, iz: .34, vi: .34 } : L; for (const n of ["env", "nap", "vih", "sot", "ex", "sa", "iz", "vi"]) c[n] = lp(c[n], cel[n], kk); c.szin = c.szin.map((x, i) => lp(x, cel.szin[i], kk)); this.fenyIr(c);
    const ya = this.y0 + (this.y1 - this.y0) * (el - vi); v.yaw(ya); v.napIr.az = lp(this.nap0.az, -112, el - vi); v.napIr.el = lp(this.nap0.el, 44, el - vi); const fk = el - vi; const sc = v.nap.shadow.camera, sr = lp(7.2, 3.4, fk); if (Math.abs(sc.right - sr) > .001) { sc.left = sc.bottom = -sr; sc.right = sc.top = sr; sc.updateProjectionMatrix(); } v.napAllit(ya, _v.copy(this.O).multiplyScalar(fk));
    this.kamera(t, el, vi, dt0); this.fx.lep(dt); this.lo.lep(dt, v.cam); if (t > d + .8) this.vege();
  }
  /* a szétfoszló maradványokból felszálló csillámpor */
  csillamlik(dt, t, d, c) {
    if (t > d - .30) return; const r = this.r, fx = this.fx, H = []; this.tl.forEach((q) => { if (q.G.visible) q.t.forEach((b) => { if (b.el && b.p.y > -.3) H.push([b.p, Math.min(.16, b.r * .7)]); }); }); if (this.B.G.visible && this.B.r.test && this.B.r.test.visible) for (let i = 0; i < 10; i++) H.push([this.ki(this.pont(this.B, r.p() * .8, .3 + r() * 1.0, r.p() * .8)), .06]); if (!H.length) return;
    this.csM = (this.csM || 0) + dt * 150; if (!this.csH) { this.csH = 1; this.h.varazs(.30, 1.0, 0, this.B.cs === "w" ? 988 : 784); } while (this.csM >= 1) { this.csM--; const [p, s] = H[r.e(H.length)]; fx.uj({ p: [p.x + r.p() * s, Math.max(.02, p.y + r.p() * s), p.z + r.p() * s], v: [r.p() * .22, .25 + r() * .55, r.p() * .22], g: -.25, le: .9, k: r() < .30 ? KE.CSILLAG : KE.PONT, e: .55 + r() * .55, s: [.020 + r() * .026, .004], sz: [c[0] * 2.6, c[1] * 2.6, c[2] * 2.6], add: 1, ka: .8, f: [.12, .5] }); }
  }
  /* egy tárgy támaszpontjai a szülőcsoport terében: így bármilyen állásban pontosan felfekszik a táblára */
  tamaszok(o, g) { g.updateMatrixWorld(true); o.updateWorldMatrix(true, false); const M = g.matrixWorld.clone().invert().multiply(o.matrixWorld), P = o.geometry.attributes.position, L = [], p = V(0, 0, 0), D = Array.from({ length: 40 }, (_, i) => { const y = 1 - (i + .5) / 20, q = Math.sqrt(1 - y * y), a = i * 2.39996; return V(Math.cos(a) * q, y, Math.sin(a) * q); }), mx = D.map(() => -1e9); for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i).applyMatrix4(M); D.forEach((q, k) => { const e = q.dot(p); if (e > mx[k]) { mx[k] = e; L[k] = p.clone(); } }); } return L; }
  alj(L, q) { let m = 1e9; for (const p of L) { _w.copy(p).applyQuaternion(q); if (_w.y < m) m = _w.y; } return m; }
  halvany(k) { for (const kl in this.mu.an) this.mu.an[kl].userData.U.uAt.value = k; this.v.babuk.visible = k > .004; }
  fenyIr(c) { const v = this.v; v.sc.environmentIntensity = v.envE * c.env; v.nap.intensity = 0; v.napE = 3.0 * c.nap; v.U.uVih.value = c.vih; v.vizU.uSot.value = c.sot; v.bT.uSot2.value = kor(Math.max(c.sot, c.vih) * .85); v.sz.uSz.value.set(...c.szin); v.sz.uEx.value = c.ex; v.sz.uSa.value = c.sa; v.sz.uB.value = c.iz; v.sz.uV.value = c.vi; }
  kamera(t, el, vi, dt) {
    const v = this.v, K = this.K, a = v.pw / v.ph; let i = 0; while (i < K.length - 1 && K[i + 1].t <= t) i++; const k0 = K[i], k1 = K[i + 1]; let p, l, f, r; if (!k1 || k1.v || t <= k0.t) { p = k0.p; l = k0.l; f = k0.f; r = k0.r || 0; } else { const q = (k1.e || kb2)(kor((t - k0.t) / (k1.t - k0.t))); const m = (x, y) => x.map((u, j) => lp(u, y[j], q)); p = m(k0.p, k1.p); l = m(k0.l, k1.l); f = lp(k0.f, k1.f, q); r = lp(k0.r || 0, k1.r || 0, q); }
    if (this.sc.kam) { const o = this.sc.kam(t, { p: p.slice(), l: l.slice(), f, r }); if (o) { p = o.p; l = o.l; f = o.f; r = o.r || 0; } }
    /* záró kép: a győztes teljes alakja a sávok között, a nap és a hegyek előtt */
    if (!this.sc.sajatVeg) { if (this.vv == null) { this.vv = this.d - 1.75; K.forEach((q) => { if (q.v && q.t < this.d) this.vv = Math.max(this.vv, q.t); }); } const w = kb2(sz(t, this.vv, this.d - .45)); if (w > 0) { const h = MAG[this.A.t] * SK[this.A.t], X = this.D / 2, m = (x, y) => x.map((u, j) => lp(u, y[j], w)); p = m(p, [X * .28, .98, Math.max(4.1, h * 2.66)]); l = m(l, [X * .50, Math.max(.56, h * .5 + .02), 0]); f = lp(f, 32, w); r = lp(r, 0, w); } }
    /* keskeny képernyőn a teljes jelenet szélességben is elfér */
    let kell = Math.max(this.sc.sz || 0, 1.12), elt = 0; if (a < 1.12) { const ker = this.keret(p, l, f); if (K[i] !== this.kv && (k0.v || !this.kv)) this.kk = null; this.kv = K[i]; if (ker) { const cel = [kor(ker[0], .82, 1.6), kor(ker[1], -.7, .7)]; if (!this.kk) this.kk = cel; else { const q = 1 - Math.exp(-dt * 3.2); this.kk = this.kk.map((x, j) => lp(x, cel[j], q)); } } if (this.kk) { kell = this.kk[0]; elt = this.kk[1] / (2 * kell); } }
    const tf = Math.tan(f * Math.PI / 360) * Math.max(1, kell / a); f = Math.atan(Math.min(tf, 1.25)) * 360 / Math.PI;
    const P = this.W(...p), L2 = this.W(...l), k = v.kam, e = el - vi; if (P.y < .12) P.y = .12; k.p.lerpVectors(this.kam0.p, P, e); if (e > .001 && e < .999) k.p.y += Math.sin(e * Math.PI) * .6; k.l.lerpVectors(this.kam0.l, L2, e); k.fov = lp(this.kam0.fov, f, e); k.r = r * e; { const z = this.kam0.elt || [0, 0]; k.elt = [z[0] * (1 - e) + elt * e, z[1] * (1 - e) + (a < 1.12 ? (this.eltY || 0) * e : 0)]; }
    this.raztr = Math.max(0, this.raztr - dt * 1.7); const s = this.raztr * this.raztr, n = this.vt * 23; v.raz(V(zaj1(n) * .055 * s, zaj1(n + 40) * .055 * s, zaj1(n + 80) * .055 * s), _q.setFromEuler(_e.set(zaj1(n + 120) * .016 * s, zaj1(n + 160) * .016 * s, zaj1(n + 200) * .022 * s)));
  }
  /* álló képernyő: mekkora vízszintes látószög kell, hogy a küzdők kiférjenek, és hol a közepük (a függőleges félszög egységében) */
  keret(p, l, f) {
    const P = _w.set(...p), D = _w2.set(...l).sub(P).normalize(), rx = -D.z, rz = D.x, rl = Math.hypot(rx, rz) || 1, th = Math.tan(f * Math.PI / 360); let x0 = 1e9, x1 = -1e9; for (const g of [this.A, this.B]) { if (!g.G.visible) continue; const q = g.G.position, vx = q.x - P.x, vy = q.y + .6 - P.y, vz = q.z - P.z, z = vx * D.x + vy * D.y + vz * D.z; if (z < .4) continue; const X = (vx * rx + vz * rz) / rl / z / th, r = ((g === this.B ? this.sc.rB : this.sc.rA) || .47) / z / th; if (Math.abs(X) > 1.5) continue; x0 = Math.min(x0, X - r); x1 = Math.max(x1, X + r); }
    return x1 < x0 ? null : [(x1 - x0) / 2 * 1.04, (x0 + x1) / 2];
  }
  /* a támadó elfoglalja a mezőt */
  bevonul(t, t0, t1, fgv) { const k = kb(sz(t, t0, t1)); this.A.G.position.x = lp(-this.D / 2, this.D / 2, k); if (this.A.t === "n") this.A.G.position.y = Math.sin(k * Math.PI) * .30; if (fgv) fgv(k); }
  ugrik() { if (this.megy) this.vege(1); }
  vege(ugr) { if (!this.megy) return; this.megy = false; const v = this.v; try { this.sc.vege && this.sc.vege(); } catch (e) {} this.torl.forEach((f) => { try { f(); } catch (e) {} }); this.torl = []; this.sim = []; this.esem = []; this.A.torol(); this.B.torol(); while (this.T.children.length) this.T.children[0].removeFromParent(); this.fx.torol(); this.lo.torol(); this.ny.torol(); this.halvany(1); v.babuk.visible = true; KOZ.uPl.value.forEach((p) => { p.w = 0; }); v.vizU.uHab.value.forEach((q) => { q.w = 0; }); v.bT.uLyuk.value.z = 0; v.bT.uAjt.value.forEach((q) => { q.w = 0; }); v.bT.uNed.value = 0; v.sz.uFe.value.w = 0; v.sz.uSu.value.z = 0; v.U.uVil3.value.set(0, 0, 0); v.raz(null); KOZ.uLamp.value = 1; this.fenyIr({ env: 1, nap: 1, vih: 0, sot: 0, szin: [1, 1, 1], ex: 1, sa: 1.10, iz: .34, vi: .34 }); v.napIr = this.nap0; v.yaw(this.y0); v.napAllit(this.y0, V(0, 0, 0)); const sc = v.nap.shadow.camera; sc.left = sc.bottom = -7.2; sc.right = sc.top = 7.2; sc.updateProjectionMatrix(); const k = v.kam; k.p.copy(this.kam0.p); k.l.copy(this.kam0.l); k.fov = this.kam0.fov; k.r = 0; k.elt = this.kam0.elt; if (ugr) this.h.vege(); this.o.kesz && this.o.kesz(); }
}
export const szogk = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const _w = V(0, 0, 0), _w2 = V(0, 0, 0), _q3 = new THREE.Quaternion();
const _v = V(0, 0, 0), _q = new THREE.Quaternion(), _e = new THREE.Euler();
/* gyakori kellékek */
export { A, KOZ, KE, figAnyag, hatU, tab, Cso, Kotel, Villam, nyalab, vizAnyag, torzGomb, Sav, vagasAnyag, Raj, Uszaly, Torott, voronoi, szeletek, cikkek, magpontok, talajM, SK, MAG, YC, HELY, CSN, THREE, V, mag, kor, lp, sima, sz, kb, kb2, ki2, ki3, be2, be3, TAU, zaj1, kulcs };
/* sima görbe pontokon át -> n pont */
export function gorb(P, n) { const c = new THREE.CatmullRomCurve3(P, false, "centripetal"), o = []; for (let i = 0; i < n; i++) o.push(c.getPoint(i / (n - 1))); return o; }
/* belógó kötél a és b között */
export function belog(a, b, m, n = 30, rez = 0, t = 0) { const o = []; for (let i = 0; i < n; i++) { const k = i / (n - 1), p = a.clone().lerp(b, k); p.y -= m * 4 * k * (1 - k); if (rez) { p.y += Math.sin(k * Math.PI) * Math.sin(t * 46) * rez; p.z += Math.sin(k * Math.PI * 2) * Math.sin(t * 39 + 1) * rez * .7; } o.push(p); } return o; }
/* kötél hurokkal */
export class Laszo {
  constructor(c, cs, o = {}) { this.c = c; const m = figAnyag({ cs, k: 1 }); this.m = m; this.k = new Cso(o.n || 70, 9, m, { uv: .092 }); this.h = new Cso(46, 9, m, { uv: .092 }); c.tesz(this.k.mesh); c.tesz(this.h.mesh); this.r = o.r || .0235; c.hal.push(m); c.takar(() => { this.k.g.dispose(); this.h.g.dispose(); m.dispose(); }); }
  ut(P) { this.k.mesh.visible = !!P; if (P) this.k.ir(P, this.r); }
  /* hurok: közép, a sík normálisa, sugár (vagy [a,b] ellipszis), csúcsosodás a húzás felé */
  hurok(C, n, R, huz, csucs = 0) { this.h.mesh.visible = R > .001; if (!this.h.mesh.visible) return; const u = V(0, 0, 0), w = V(0, 0, 0), N = n.clone().normalize(); u.copy(huz || V(1, 0, 0)); u.addScaledVector(N, -u.dot(N)); if (u.lengthSq() < 1e-6) u.set(0, 0, 1).addScaledVector(N, -N.z); u.normalize(); w.copy(N).cross(u); const L = []; for (let i = 0; i < 46; i++) { const a = i / 45 * TAU, q = 1 + csucs * Math.pow(Math.max(0, Math.cos(a)), 6); L.push(C.clone().addScaledVector(u, Math.cos(a) * R * q).addScaledVector(w, Math.sin(a) * R)); } this.h.ir(L, this.r); return C.clone().addScaledVector(u, R * (1 + csucs)); }
}
/* egyszerű alapjelenet, ha valamiért nincs külön jelenet */
J.alap = (c) => { const { A: a, B: b } = c; const t = c.tor(b, c.darabok(26)); c.kam([{ t: -1, p: [0, .9, 4.2], l: [0, .6, 0], f: 34 }]); c.at(1.2, () => { c.eles(t); t.robban(c.W(.2, .5, 0), 3, .4, 7); c.h.roppan(1); c.razd(.6); }); return { d: 3.4, f(t2) { c.bevonul(t2, 2.4, 3.3); } }; };
