/* ================= SEGÉDEK az új jelenetekhez ================= */
Object.assign(Verseny.prototype, {
  szinT(c) { const T = this._szinT || (this._szinT = {}); if (!T[c]) { const a = new Float32Array(18).fill(1); a.set(hex(c), 0); T[c] = a; } return T[c]; },
  /* két pont közé fektetett rúd (a, b a szülő rendszerében, r: sugár) */
  rud(M, a, b, r, szin, nev = "rudka") { const d = kul(b, a), l = hossz(d) || 1e-3, x = szor(d, 1 / l), y = meroleges(Math.abs(x[1]) > .9 ? [1, 0, 0] : [0, 1, 0], x), z = kereszt(x, y); this.mo.test(this.M[nev], M4.lanc(M, M4.tengelyek(x, y, z, a), M4.nagy(l, r, r)), { T: this.szinT(szin), arny: r > .012 }); },
  /* belógó kötél két világpont között; lo: belógás méterben */
  kotel(a, b, lo, c = [.92, .88, .76], al = .95, n = 10) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([lerp(a[0], b[0], u), Math.max(.03, lerp(a[1], b[1], u) - lo * 4 * u * (1 - u)), lerp(a[2], b[2], u)]); } this.mo.vonal(P, c, al); return P; },
  /* hajlékony bot: a tő iránya d0, a hegye a húzás (p) felé hajlik; be: hajlás 0..1; visszaadja a hegyét */
  bot(M, a, d0, p, be, L, r0, r1, szin, n = 8) { let q = a.slice(); const P = [q]; for (let i = 0; i < n; i++) { const w = be * Math.pow((i + 1) / n, 1.5), d = egys(kever(d0, p, w)), e = [q[0] + d[0] * L / n, q[1] + d[1] * L / n, q[2] + d[2] * L / n]; this.rud(M, q, e, lerp(r0, r1, (i + .5) / n), szin); q = e; P.push(q); } this.mo.vonal(P.map((v) => M4.pont(M, v)), [.35, .27, .2], .9); return q; },
  /* kis hajó hulláma: emelkedés, bólintás, billegés */
  ring(x, ph, k = 1) { const t = this.t + ph, vh = 1 + this.viharnal(x) * 1.8; return [Math.sin(t * 1.6) * .045 * k * vh, Math.sin(t * 1.35 + 1) * .022 * k * vh, Math.sin(t * 1.12 + 2) * .035 * k * vh]; }
});
/* fröccsenés egy mozgó test orránál vagy oldalánál */
function froccs(V, x, z, vx, vz, n, m, h, o = {}) { for (let i = 0; i < n; i++) V.hab.be({ x: x + (V.R() - .5) * (o.sz || .5), y: .08 + V.R() * .15, z: z + (V.R() - .5) * (o.sz || .5), vx: vx + (V.R() - .5) * 2, vy: h * (.5 + V.R()), vz: vz + (V.R() - .5) * 2, m: m * (.6 + V.R()), no: .12, e: .5 + V.R() * .4, sz: [.94, .98, 1], a: .85, f: V.R() < .3 ? 1 : 0, le: .5 }); }
/* Tárgy ráültetése egy ember csontjára: a tárgy a csont ízületéhez képest, nyugalmi állásban, méterben van megadva */
function raultet(V, k, i, M, nev, o = {}) { const B = M4.szor(M, V.E.csontM(k, i)); V.mo.test(V.M[nev], o.T ? M4.lanc(B, ...o.T) : B, o.test || {}); return B; }
