/* Versenyek visszanézése: a futam rögzítése (másodpercenként 5 állapot, köztük sima átmenettel), mentése ezen a készüléken,
   lejátszása bármelyik pillanattól, és a közvetítés kameraállásai. (2026-12-23, Balázs kérése: „lehessen a versenyeket visszanézni”) */
import { R, clamp, lerp, sstep, angd, damp, dampAng, toward, hyp, fx, fz, brg } from "./util.js";
import { KN } from "./sim.js";
const HZ = .2, K16 = 7, K8 = 5, KW = 7;
/* egy hajó jelzői egy bájtban */
const F = { side: 1, spi: 2, start: 4, ocs: 8, fin: 16, gone: 32, turn: 64 };
const i16 = (v) => clamp(Math.round(v), -32767, 32767);
export class Recorder {
  constructor(S, h) { const N = this.N = S.boats.length, M = this.M = S.W.cells.length; this.h = Object.assign({ v: 1, N, M, w0: S.W.t - S.t }, h); this.n = this.m = 0; this.T = new Float32Array(1024); this.A = new Int16Array(1024 * N * K16); this.B = new Uint8Array(1024 * N * K8); this.WT = new Float32Array(256); this.C = new Int16Array(256 * M * KW); this.E = []; this.nx = this.wx = -1e9; this.add(S); }
  big(k, n) { const a = this[k]; if (a.length >= n) return a; const b = new a.constructor(Math.max(n, a.length * 2)); b.set(a); return this[k] = b; }
  add(S) {
    const t = S.t, N = this.N; if (t < this.nx) return; this.nx = this.nx < -1e8 ? t + HZ : Math.max(this.nx + HZ, t + HZ * .5); const n = this.n++; this.big("T", n + 1)[n] = t; const A = this.big("A", (n + 1) * N * K16), B = this.big("B", (n + 1) * N * K8);
    S.boats.forEach((b, i) => { let o = (n * N + i) * K16; A[o++] = i16(b.x * 50); A[o++] = i16(b.z * 50); A[o++] = i16(angd(b.h) * 1e4); A[o++] = i16(b.v * 2000); A[o++] = i16(b.heel * 2e4); A[o++] = i16(b.boom * 2e4); A[o] = i16(b.rud * 2e4); o = (n * N + i) * K8; B[o++] = (b.side > 0 ? F.side : 0) | (b.spT > .5 ? F.spi : 0) | (b.started ? F.start : 0) | (b.ocs ? F.ocs : 0) | (b.fin && !b.dnf ? F.fin : 0) | (b.gone && !b.dnf ? F.gone : 0) | (b.spin ? F.turn : 0); B[o++] = b.leg; B[o++] = b.pen; B[o++] = b.pl; B[o] = Math.round(clamp(b.ease, 0, 1) * 200); });
    if (t >= this.wx) { this.wx = t + 1; const m = this.m++, M = this.M; this.big("WT", m + 1)[m] = t; const C = this.big("C", (m + 1) * M * KW); S.W.cells.forEach((c, i) => { let o = (m * M + i) * KW; C[o++] = i16(c.x * 50); C[o++] = i16(c.z * 50); C[o++] = i16(c.k * 3e4); C[o++] = i16(c.s * 3e4); C[o++] = i16(c.ra * 100); C[o++] = i16(c.rb * 100); C[o] = i16(c.fan * 3e4); }); }
  }
  ev(e) { const q = { t: +e.t.toFixed(2), k: e.k }, i = (b) => b ? b.i : -1; switch (e.k) { case "foul": q.b = i(e.off); q.o = i(e.vic); q.r = e.rule; break; case "bump": q.b = i(e.a); q.o = i(e.b); q.f = +e.f.toFixed(1); break; case "hail": return; case "round": q.b = i(e.b); q.l = e.leg; break; case "finish": q.b = i(e.b); q.pl = e.pl; break; case "penDone": q.b = i(e.b); q.l = e.left; break; case "markHit": case "wrong": q.b = i(e.b); q.m = e.m ? e.m.i : -1; break; default: if (e.b) q.b = i(e.b); } this.E.push(q); }
  /* a saját befutó utáni gyors lejátszás közben */
  tick(S) { for (const e of S.ev) this.ev(e); S.ev.length = 0; this.add(S); }
  done(S, o) { const N = this.N, n = this.n, m = this.m; Object.assign(this.h, o, { res: S.boats.map((b) => ({ p: b.fin || 0, t: +(b.finT || 0).toFixed(2), x: b.dnf ? 1 : 0 })) }); return { h: this.h, T: this.T.slice(0, n), A: this.A.slice(0, n * N * K16), B: this.B.slice(0, n * N * K8), WT: this.WT.slice(0, m), C: this.C.slice(0, m * this.M * KW), E: this.E }; }
}
/* ---------- tárolás a készüléken (IndexedDB); ha nem érhető el, csak a játék bezárásáig marad meg ---------- */
const COL = (a, nc, inv) => { /* oszloponként, különbségként tárolva sokkal kisebbre tömöríthető */ const n = a.length / nc, o = new a.constructor(a.length); let k = 0; for (let c = 0; c < nc; c++) { let p = 0; for (let i = 0; i < n; i++, k++) { if (inv) { p += a[k]; o[i * nc + c] = p; p = o[i * nc + c]; } else { const v = a[i * nc + c]; o[k] = v - p; p = v; } } } return o; };
const pipe = async (buf, S) => new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(S)).arrayBuffer());
async function pack(r) { const N = r.h.N, L = [r.T, COL(r.A, N * K16), COL(r.B, N * K8), r.WT, COL(r.C, r.h.M * KW)].map((a) => new Uint8Array(a.buffer, a.byteOffset, a.byteLength)), sz = L.map((a) => a.length); const all = new Uint8Array(sz.reduce((a, b) => a + b, 0)); let o = 0; for (const a of L) { all.set(a, o); o += a.length; } let gz = 0, buf = all; try { if (typeof CompressionStream !== "undefined") { buf = await pipe(all, new CompressionStream("gzip")); gz = 1; } } catch (e) { buf = all; gz = 0; } return { h: r.h, E: r.E, sz, gz, buf }; }
async function unpack(q) { const all = q.gz ? await pipe(q.buf, new DecompressionStream("gzip")) : q.buf; let o = 0; const P = q.sz.map((n) => { const a = all.slice(o, o + n); o += n; return a.buffer; }), N = q.h.N; return { h: q.h, E: q.E, T: new Float32Array(P[0]), A: COL(new Int16Array(P[1]), N * K16, 1), B: COL(new Uint8Array(P[2]), N * K8, 1), WT: new Float32Array(P[3]), C: COL(new Int16Array(P[4]), q.h.M * KW, 1) }; }
const MAX = 30;
export class Shelf {
  constructor() { this.mem = new Map(); }
  open() { return this.db || (this.db = new Promise((ok) => { setTimeout(() => ok(null), 4000); try { const q = indexedDB.open("zephyr-regatta3d-futamok", 2); q.onupgradeneeded = () => { /* 2: a pályák módosultak, a régi felvételek bójái már máshol vannak */ for (const n of ["fej", "adat"]) if (q.result.objectStoreNames.contains(n)) q.result.deleteObjectStore(n); q.result.createObjectStore("fej", { keyPath: "id" }); q.result.createObjectStore("adat", { keyPath: "id" }); }; q.onsuccess = () => ok(q.result); q.onerror = q.onblocked = () => ok(null); } catch (e) { ok(null); } })); }
  async tx(mode, f) { const d = await this.open(); if (!d) return null; return new Promise((ok, no) => { try { const t = d.transaction(["fej", "adat"], mode), r = f(t.objectStore("fej"), t.objectStore("adat")); t.oncomplete = () => ok(r && "result" in r ? r.result : true); t.onerror = t.onabort = () => no(t.error); } catch (e) { no(e); } }); }
  async put(m, rec) { this.mem.set(m.id, { m, rec }); try { const p = await pack(rec); m.sz = p.buf.length; const ok = await this.tx("readwrite", (f, a) => { f.put(m); a.put(Object.assign({ id: m.id }, p)); }); if (ok) { this.mem.get(m.id).ok = 1; const L = await this.list(); for (const x of L.slice(MAX)) await this.del(x.id); } } catch (e) { console.warn("a futam mentése nem sikerült", e); } /* a memóriában csak a legutóbbi néhány marad */ const K = [...this.mem.keys()]; for (const k of K.slice(0, Math.max(0, K.length - 3))) if (this.mem.get(k).ok) this.mem.delete(k); }
  async list() { let L = []; try { L = (await this.tx("readonly", (f) => f.getAll())) || []; } catch (e) {} for (const q of this.mem.values()) if (!L.some((x) => x.id === q.m.id)) L.push(q.m); return L.sort((a, b) => b.d - a.d); }
  async get(id) { const q = this.mem.get(id); if (q) return q.rec; try { const r = await this.tx("readonly", (f, a) => a.get(id)); return r ? await unpack(r) : null; } catch (e) { console.warn(e); return null; } }
  async del(id) { this.mem.delete(id); try { await this.tx("readwrite", (f, a) => { f.delete(id); a.delete(id); }); } catch (e) {} }
}
export { pack, unpack };
/* ---------- lejátszás: a rögzített állapotok visszaírása a futam hajóiba ---------- */
export class Replay {
  constructor(rec, S) { this.r = rec; this.S = S; this.n = rec.T.length; this.t0 = rec.T[0]; this.t1 = rec.T[this.n - 1]; this.i = this.w = this.ei = 0; this.t = this.t0; this.on = false; this.sp = 1; this.sdt = 0; this.end = false; const W = S.W; W.cells = Array.from({ length: rec.h.M }, () => ({ x: 0, z: 0, k: 0, s: 0, ra: 40, rb: 60, fan: 0, fxd: 0, fzd: -1 })); S.boats.forEach((b, i) => { b.finT = rec.h.res[i].t; b.dnf = !!rec.h.res[i].x; b.pens = []; }); }
  seg(T, n, i, t) { if (t < T[i] || t > T[Math.min(n - 1, i + 3)]) { let a = 0, b = n - 1; while (b - a > 1) { const m = (a + b) >> 1; if (T[m] <= t) a = m; else b = m; } i = a; } while (i < n - 2 && T[i + 1] <= t) i++; return i; }
  /* sima görbe négy szomszédos állapoton át */
  cr(k, c, i, u) { const A = this.r.A, N = this.r.h.N, n = this.n, q = (j) => A[(clamp(j, 0, n - 1) * N + k) * K16 + c], a = q(i - 1), b = q(i), d = q(i + 1), e = q(i + 2); return b + .5 * u * (d - a + u * (2 * a - 5 * b + 4 * d - e + u * (3 * (b - d) + e - a))); }
  hd(k, i, u) { const A = this.r.A, N = this.r.h.N, n = this.n, b0 = A[(i * N + k) * K16 + 2] / 1e4, q = (j) => angd(A[(clamp(j, 0, n - 1) * N + k) * K16 + 2] / 1e4 - b0), a = q(i - 1), d = q(i + 1), e = q(i + 2); return b0 + .5 * u * (d - a + u * (2 * a + 4 * d - e + u * (-3 * d + e - a))); }
  fl(k, t) { const T = this.r.T, i = this.seg(T, this.n, this.i, clamp(t, this.t0, this.t1)); return this.r.B[(i * this.r.h.N + k) * K8]; }
  pos(k, t) { const T = this.r.T, i = this.seg(T, this.n, this.i, t), u = clamp((t - T[i]) / (T[i + 1] - T[i]), 0, 1); return { x: this.cr(k, 0, i, u) / 50, z: this.cr(k, 1, i, u) / 50, h: this.hd(k, i, u), v: Math.max(0, this.cr(k, 3, i, u) / 2000) }; }
  apply(dt) {
    const r = this.r, S = this.S, T = r.T, t = this.t, N = r.h.N, i = this.i = this.seg(T, this.n, this.i, t), u = clamp((t - T[i]) / (T[i + 1] - T[i] || 1), 0, 1), W = S.W; S.t = t;
    /* szél: az alapirány képletből, a szélfoltok a felvételből */ W.t = t + r.h.w0; W.clock(); { const M = r.h.M, w = this.w = this.seg(r.WT, r.WT.length, this.w, t), l = Math.min(w + 1, r.WT.length - 1), q = clamp((t - r.WT[w]) / (r.WT[l] - r.WT[w] || 1), 0, 1), a = fx(W.dir), b = fz(W.dir); W.cells.forEach((c, k) => { const p = (w * M + k) * KW, s = (l * M + k) * KW, C = r.C, nw = Math.abs(C[p] - C[s]) + Math.abs(C[p + 1] - C[s + 1]) > 2500 || Math.abs(C[p + 4] - C[s + 4]) > 3, z = nw ? (q < .5 ? p : s) : p, g = nw ? 0 : q; c.x = lerp(C[z], C[s], g) / 50; c.z = lerp(C[z + 1], C[s + 1], g) / 50; c.k = (nw ? C[z + 2] * Math.abs(1 - 2 * q) : lerp(C[p + 2], C[s + 2], q)) / 3e4; c.s = C[z + 3] / 3e4; c.ra = C[z + 4] / 100; c.rb = C[z + 5] / 100; c.fan = C[z + 6] / 3e4; c.fxd = a; c.fzd = b; }); }
    const j = u < .5 ? i : i + 1, nq = j !== this.j; this.j = j;
    S.boats.forEach((b, k) => {
      b.x = this.cr(k, 0, i, u) / 50; b.z = this.cr(k, 1, i, u) / 50; b.h = this.hd(k, i, u); b.w = angd(r.A[((i + 1) * N + k) * K16 + 2] / 1e4 - r.A[(i * N + k) * K16 + 2] / 1e4) / (T[i + 1] - T[i] || 1); b.v = this.cr(k, 3, i, u) / 2000; b.heel = this.cr(k, 4, i, u) / 2e4; b.boom = clamp(this.cr(k, 5, i, u) / 2e4, -1.52, 1.52); b.rud = clamp(this.cr(k, 6, i, u) / 2e4, -1, 1);
      if (nq || !dt) { const o = (j * N + k) * K8, f = r.B[o], sd = f & F.side ? 1 : -1; if (sd !== b.side) { b.side = sd; if (Math.abs(b.twa) < 1.75) b.tackT = t; else b.gybeT = t; } b.spT = f & F.spi ? 1 : 0; b.started = !!(f & F.start); b.ocs = !!(f & F.ocs); b.fin = f & F.fin ? r.h.res[k].p : 0; b.gone = !!(f & F.gone); b.spin = f & F.turn ? 1 : 0; b.leg = r.B[o + 1]; b.pen = r.B[o + 2]; b.pl = r.B[o + 3]; b.ease = r.B[o + 4] / 200; }
      b.sp = dt ? toward(b.sp, b.spT, dt / 2.6) : b.spT;
    });
    if (nq || !S.ord) S.ord = S.boats.slice().sort((a, b) => a.pl - b.pl);
    for (const b of S.boats) { S.wind(b, 0); b.twa = angd(b.twd - b.h); const wx = fx(b.twa) * b.tws, wy = Math.cos(b.twa) * b.tws + b.v * KN; b.aws = hyp(wx, wy); b.awa = Math.atan2(wx, wy); }
    if (dt) for (const m of S.obst) { m.vx += ((m.ox - m.x) * 1.1 - m.vx * 1.4) * dt; m.vz += ((m.oz - m.z) * 1.1 - m.vz * 1.4) * dt; m.x += m.vx * dt; m.z += m.vz * dt; m.hit = Math.max(0, m.hit - dt); }
  }
  /* előre dt-vel; vissza: a közben történt események */
  step(dt) {
    this.sdt = this.on ? dt * this.sp : 0; if (!this.on) return []; this.t += this.sdt; if (this.t >= this.t1) { this.t = this.t1; this.on = false; this.end = true; } this.apply(this.sdt); const E = this.r.E, out = []; while (this.ei < E.length && E[this.ei].t <= this.t) { const e = E[this.ei++]; out.push(e); if (e.k === "markHit" && e.m >= 0) { const m = this.S.obst.find((q) => q.i === e.m), b = this.S.boats[e.b]; if (m) { const dx = m.x - b.x, dz = m.z - b.z, l = hyp(dx, dz) || 1; m.vx += dx / l * 1.6; m.vz += dz / l * 1.6; m.hit = 2.4; } } } return out;
  }
  /* ugrás egy pillanatra: minden (vitorla, legénység, sodorvíz) azonnal a helyére áll */
  seek(t, G) {
    this.t = clamp(t, this.t0, this.t1); this.end = false; this.j = -1; this.apply(0); const E = this.r.E; this.ei = 0; while (this.ei < E.length && E[this.ei].t <= this.t) this.ei++; for (const m of this.S.obst) { m.x = m.ox; m.z = m.oz; m.vx = m.vz = m.hit = 0; }
    for (const b of this.S.boats) { b.vis.cs = b.side; G.fl.anim(b, 5, G.vt); const s = b.spi; if (b.spT && this.fl(b.i, this.t - 2.4) & F.spi) s.full(b); else s.reset(); b.cs1 = b.pS = b.side; b.csL = 0; b.rA = 0; b.pA = null; b.tackT = b.gybeT = -99; for (const m of b.crew || []) { m.ready = false; m.path.length = 0; m.trail.length = 0; m.hc = 0; m.pend = 0; m.wait = 0; m.fb = null; m.gy = null; } }
    G.wk.H.forEach((h, k) => { h.p = []; h.t = 0; for (let q = 0; q < 34; q++) { const a = this.t - q * .32; if (a < this.t0) break; h.p.push(Object.assign(this.pos(k, a), { t: G.vt - q * .32 })); } });
  }
}
/* ---------- kameraállások a visszanézéshez ---------- */
export class Director {
  constructor(hz) { /* a csúszka állása kameránként */ this.hz = { tv: hz, kov: hz, kor: .3, palya: .5 }; this.m = "tv"; this.a = .7; this.p = .20; this.it = 9; this.sh = null; this.yh = null; this.last = ""; this.q = 0; this.swy = 0; }
  set(m) { this.m = m; this.sh = null; }
  cut() { this.sh = null; this.yh = null; }
  /* o: { b: követett hajó, S, dt (valódi idő), port: álló képernyő mértéke, z: csúszka 0…1 } → { p, q, f } */
  view(o) {
    const { b, S, dt, port, z, asp } = o; this.yh = this.yh == null || Math.abs(angd(b.h - this.yh)) > 2.6 ? b.h : dampAng(this.yh, b.h, 1.5, dt); this.it += dt;
    if (this.m === "kor") { if (this.it > 4) this.a += dt * .11; const d = 7.5 * Math.pow(11, z) * (1 + .30 * port), a = this.yh + this.a, h = clamp(this.p, .02, 1.35); const ty = lerp(2.2, 3.6, sstep(10, 26, d)); return { p: [b.x + Math.sin(a) * Math.cos(h) * d, Math.max(1.1, ty - 1 + Math.sin(h) * d), b.z - Math.cos(a) * Math.cos(h) * d], q: [b.x, ty, b.z], f: 46 + 8 * port }; }
    if (this.m === "palya") { /* akkora távolságból, hogy az egész pálya beleférjen a képbe; a csúszkával közelebb a követett hajóhoz */ this.swy += dt; const C = S.C; if (this.fc !== C) { this.fc = C; const ca = Math.cos(-C.ax), sa = Math.sin(-C.ax); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of [...C.marks, C.start.a, C.start.b, C.finish.a, C.finish.b]) { const X = p.x * ca - p.z * sa, Y = p.x * sa + p.z * ca; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; this.fb = [mx * ca + my * sa, -mx * sa + my * ca, x1 - x0 + 46, y1 - y0 + 60]; } const F = this.fb, f = 44, th = Math.tan(f / 2 * R), d = Math.max(F[2] / 2 / (th * Math.min(asp, 1.75) * (asp > 1 ? .80 : .94)), F[3] * .40 / th) * lerp(.34, 1.66, z), a = C.ax + Math.PI + Math.sin(this.swy * .07) * .22, k = 1 - sstep(.1, .5, z), X = lerp(F[0], b.x, k), Z = lerp(F[1], b.z, k); return { p: [X + Math.sin(a) * d * .62, d * .785, Z - Math.cos(a) * d * .62], q: [X, 0, Z], f }; }
    return this.tv(o);
  }
  tv({ b, S, dt, port }) {
    const C = S.C, t = S.t, q = b.started && !b.fin ? C.route[Math.min(b.leg, C.route.length - 1)] : null, pq = b.leg > 0 ? C.route[b.leg - 1] : null, f = [fx(this.yh), fz(this.yh)], r = [Math.cos(this.yh), Math.sin(this.yh)], lee = -b.side, A = Math.abs(b.twa) / R, D = 1 + .32 * port;
    /* helyzethez kötött állások */ let must = null, key = ""; const F0 = C.finish, near = (g, k) => g && hyp(g.x - b.x, g.z - b.z) < k;
    if (t < -7) must = "rajtfent"; else if (t < 8) must = "rajt"; else if (b.finT && !b.dnf && t > b.finT - 8 && t < b.finT + 6) must = "cel"; else if (q && !q.fin && near(q, 44)) { must = "boja"; key = b.leg + ""; } else if (pq && near(pq, 24)) { must = "boja"; key = b.leg - 1 + ""; }
    let s = this.sh; const id = must ? must + key : ""; if (!s || s.bi !== b.i || (must ? s.id !== id : s.must || s.t > s.len)) { const L = must ? [must] : A < 95 ? ["oldal", "kozel", "elol", "heli", "hatul", "viz", "arboc", "szel"] : ["elol", "oldal", "heli", "viz", "arboc", "hatul", "kozel"]; let k = L[0]; if (!must) { for (let i = 0; i < L.length; i++) { k = L[(this.q + i) % L.length]; if (k === this.last) continue; const e = this.shot(k, { b, S, f, r, lee, A, D, s: { t: 0, len: 8, i: 0 }, q, pq }); const cl = S.boats.some((o) => { if (o === b || o.gone) return false; const dx = o.x - e.p[0], dz = o.z - e.p[2]; if (hyp(dx, dz) < 7 && e.p[1] < 13) return true; const vx = b.x - e.p[0], vz = b.z - e.p[2], l2 = vx * vx + vz * vz, u = (dx * vx + dz * vz) / l2; return u > .05 && u < .9 && e.p[1] < 10 && Math.abs(dx * vz - dz * vx) / Math.sqrt(l2) < 3.6; }); if (!cl || i === L.length - 1) { this.q = (this.q + i + 1) % L.length; break; } } } s = this.sh = { k, id, must: !!must, t: 0, len: must ? 99 : k === "arboc" || k === "viz" ? 6.5 : 8.5, bi: b.i, leg: key ? +key : 0 }; this.last = k; }
    s.t += dt; return this.shot(s.k, { b, S, f, r, lee, A, D, s, q, pq });
  }
  shot(k, { b, S, f, r, lee, A, D, s, q }) {
    const C = S.C, at = (fw, rt, y) => [b.x + f[0] * fw + r[0] * rt, y, b.z + f[1] * fw + r[1] * rt], u = clamp(s.t / (s.len > 50 ? 12 : s.len), 0, 1), sp = b.sp > .4 || A > 100;
    switch (k) {
      case "rajtfent": { /* a mezőny mögül, a rajtvonal felé nézve */ const L = C.start, mx = (L.a.x + L.b.x) / 2, mz = (L.a.z + L.b.z) / 2; let cx = 0, cz = 0; for (const o of S.boats) { cx += o.x / S.boats.length; cz += o.z / S.boats.length; } const e = lerp(-16, 16, clamp(s.t / 14, 0, 1)), h = 46 * D; return { p: [cx - L.dx * h - L.dz * e, 13.5 + 3 * u, cz - L.dz * h + L.dx * e], q: [lerp(lerp(cx, mx, .45), b.x, (D - 1) * 1.8), 2.5, lerp(lerp(cz, mz, .45), b.z, (D - 1) * 1.8)], f: 46 }; }
      case "rajt": { const L = C.start, o = S.rc, l = hyp(L.a.x - L.b.x, L.a.z - L.b.z), px = (L.a.x - L.b.x) / l, pz = (L.a.z - L.b.z) / l, X = o.x + px * 4.5 + L.dx * 7, Z = o.z + pz * 4.5 + L.dz * 7, mx = lerp(L.b.x, L.a.x, .42), mz = lerp(L.b.z, L.a.z, .42), g = clamp(sstep(0, 7, S.t) * .8 + .15 + (D - 1) * 1.9, 0, .92); return { p: [X, 6.2, Z], q: [lerp(mx, b.x, g), 2.6, lerp(mz, b.z, g)], f: 50 }; }
      case "cel": { const G = C.finish, mx = (G.a.x + G.b.x) / 2, mz = (G.a.z + G.b.z) / 2, l = hyp(G.a.x - mx, G.a.z - mz), ax = (G.a.x - mx) / l, az = (G.a.z - mz) / l; return { p: [mx + G.dx * 19 * D + ax * 12, 3.4, mz + G.dz * 19 * D + az * 12], q: [lerp(mx, b.x, .7), 3.6, lerp(mz, b.z, .7)], f: 46 }; }
      case "boja": { const g = C.route[s.leg], m = g; let ex, ez; if (g.gate) { ex = g.d1[0]; ez = g.d1[1]; } else { ex = g.d1[0] - g.d2[0]; ez = g.d1[1] - g.d2[1]; const l = hyp(ex, ez); if (l < .35) { ex = -g.d1[1]; ez = g.d1[0]; } else { ex /= l; ez /= l; } } const e = 26 * D, w = 4 * Math.sin(s.t * .16); return { p: [m.x + ex * e - ez * w, 4.6 + Math.min(2.4, s.t * .10), m.z + ez * e + ex * w], q: [lerp(m.x, b.x, .66), 3.1, lerp(m.z, b.z, .66)], f: 45 }; }
      case "oldal": return { p: at(lerp(-5, 6, u), lee * (sp ? 21 : 16) * D, 2.6), q: at(sp ? 1.5 : .4, 0, sp ? 5 : 4.3), f: 45 };
      case "szel": return { p: at(lerp(6, -3, u), -lee * 13 * D, 3.3), q: at(0, 0, 3.4), f: 44 };
      case "elol": return { p: at(lerp(sp ? 27 : 18, sp ? 23 : 15, u) * D, lee * lerp(9, 5, u), sp ? 3.6 : 2.7), q: at(sp ? 2 : 0, 0, sp ? 5 : 3.7), f: 45 };
      case "hatul": return { p: at(-15 * D, lee * lerp(6, 2.5, u), 4.7), q: at(6, 0, 3), f: 50 };
      case "kozel": return { p: at(-8.8 * (1 + .12 * (D - 1)), lee * lerp(2.8, 1.2, u), 3.1), q: at(.2, b.side * .5, 1.5), f: 36 + 14 * (D - 1) };
      case "arboc": return { p: [b.x - f[0] * 4.4 + r[0] * Math.sin(b.heel) * 9, 12.8, b.z - f[1] * 4.4 + r[1] * Math.sin(b.heel) * 9], q: at(-.2, 0, .8), f: 62 };
      case "viz": return { p: at(lerp(12, 9.5, u) * D, lee * 8.5 * D, 1.05), q: at(.4, 0, 4.7), f: 52 };
      default: { const g = q || C.route[C.route.length - 1], h = brg(g.x - b.x, g.z - b.z), dx = fx(h), dz = fz(h), w = lerp(-9, 9, u); return { p: [b.x - dx * 44 * D - dz * w, 25, b.z - dz * 44 * D + dx * w], q: [b.x + dx * 20, 0, b.z + dz * 20], f: 46 }; }
    }
  }
}
