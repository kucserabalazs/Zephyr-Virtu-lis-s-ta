/* ================= VITORLÁK: élő vászon ================= */
class Vaszon {   /* nu × nv rács, képkockánként újraszámolt helyekkel és normálisokkal; elem: hely(3) normál(3) uv(2) */
  constructor(mo, nu, nv) { this.nu = nu; this.nv = nv; this.db = (nu + 1) * (nv + 1); this.a = new Float32Array(this.db * 8); const I = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = j * (nu + 1) + i; I.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1); } const gl = mo.gl, q = mo.vao([[this.a, [[0, 3, gl.FLOAT, false, 32, 0], [1, 3, gl.FLOAT, false, 32, 12], [2, 2, gl.FLOAT, false, 32, 24]], true]], new Uint16Array(I)); this.vao = q.v; this.b = q.B[0]; this.n = I.length; this.mo = mo; this.p = [0, 0, 0, 0, 0]; }
  szamol(f) {   /* f(u, v, p): p = [x, y, z, tu, tv] */
    const { nu, nv, a, p } = this, w = (nu + 1) * 8; for (let j = 0, k = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, k += 8) { f(i / nu, j / nv, p); a[k] = p[0]; a[k + 1] = p[1]; a[k + 2] = p[2]; a[k + 6] = p[3]; a[k + 7] = p[4]; }
    for (let j = 0, k = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, k += 8) { const l = i ? k - 8 : k, r = i < nu ? k + 8 : k, d = j ? k - w : k, u = j < nv ? k + w : k; const ax = a[r] - a[l], ay = a[r + 1] - a[l + 1], az = a[r + 2] - a[l + 2], bx = a[u] - a[d], by = a[u + 1] - a[d + 1], bz = a[u + 2] - a[d + 2]; let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const s = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) + 1e-9); a[k + 3] = nx * s; a[k + 4] = ny * s; a[k + 5] = nz * s; }
    const gl = this.mo.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, a);
  }
}
const hajlat = (u) => { const q = Math.pow(u, .78); return 4 * q * (1 - q); };   /* a vászon hasa: a legmélyebb pont kicsit a közép előtt */
/* Grósz. r: {nyak, fej, E, has}; s: {b: bumszög (+ jobbra), h: has iránya és mértéke -1..1, l: lobogás 0..1, cs: csavarodás, t} */
function groszAlak(r, s) {
  const N = r.nyak, F = r.fej, P = F[1] - N[1]; const { b, h, l, t } = s, sz = Math.sign(h) || 1;
  return (u, v, p) => {
    const c = r.E * (Math.pow(1 - v, .6) * .97 + .045), bv = b + sz * (s.cs || .16) * v * (.35 + .65 * Math.abs(h)), co = Math.cos(bv), si = Math.sin(bv);
    let m = c * (.075 + .055 * Math.sin(Math.PI * Math.min(1, v * 1.05)) + .02 * v) * hajlat(u) * h; const A = l * c * Math.pow(u, 1.25) * (.055 + .05 * v);
    m += A * (Math.sin(u * 7.5 - t * 15 + v * 4) + .55 * Math.sin(u * 13 - t * 23.5 + v * 9 + 1.3) + .3 * Math.sin(v * 17 + t * 19)); const x = c * u * (1 - .05 * l * u);
    p[0] = lerp(N[0], F[0], v) + .10 * Math.sin(Math.PI * v) - co * x + si * m; p[1] = N[1] + P * v - .10 * u * (1 - v) * (1 - v) + .12 * l * u * Math.sin(t * 11 + v * 6) * (1 - v); p[2] = si * x + co * m; p[3] = c * u / r.E; p[4] = v;
  };
}
/* Fock / génua. r: {al, fel, L, em}; s: {g: szög, h: has, l: lobogás, ro: rövidülés 0..1 (áthúzáskor), t} */
function fockAlak(r, s) {
  const A = r.al, F = r.fel, fe = s.fe == null ? 1 : s.fe, le = 1 - fe, fy = r.fed == null ? 1.32 : r.fed; const { g, h, l, t } = s, ro = s.ro || 0, sz = Math.sign(h) || 1, lazul = 1 - le * .75;
  return (u, v, p) => {   /* fe: felhúzva 0..1 – leeresztéskor az alja redőkben a fedélzetre gyűlik, a teteje a merevítőn csúszik lefelé */
    const vs = v - le, w = Math.max(0, vs), c = r.L * (Math.pow(1 - v, 1.02) + .02) * (1 - ro * .3 * (1 - v * .4)) * lazul, gv = g + sz * .22 * v * Math.abs(h), co = Math.cos(gv), si = Math.sin(gv);
    let m = c * (.11 + .05 * v) * hajlat(u) * h * lazul; const am = l * c * Math.pow(u, .85) * (.12 + .11 * (1 - v)), nagyh = l * l * c * u * (.30 * Math.sin(u * 3.9 - t * 6.4 + v * 2.6) + .16 * Math.sin(t * 9.1 + v * 4.4)); m += nagyh; m += am * (Math.sin(u * 6.2 - t * 13.5 + v * 5.5) + .6 * Math.sin(u * 11.5 - t * 21 + v * 11 + 2.1) + .35 * Math.sin(u * 19 - t * 30 + v * 3));
    const x = c * u, ls = -.05 * Math.sin(Math.PI * v) * r.L * Math.abs(h) * .25; p[0] = lerp(A[0], F[0], w) - co * x + si * m; p[1] = lerp(A[1], F[1], w) + r.em * u * (1 - v) * lazul - le * u * .5 * Math.min(1, w * 8) + am * .5 * Math.sin(t * 17 + u * 5 + v * 13) * u; p[2] = si * x + co * m + sz * ls; p[3] = c / lazul * u / r.L; p[4] = v;
    if (le > 0) { const hev = 1 - sima(-.02, .10, vs); if (hev > 0) { const a = v * 34 + u * 3.7, ny = .35 + .65 * sima(0, .5, le), hx = A[0] - .30 - 2.2 * (u * (1 - v * .45) * .6 + .4 * (.5 + .5 * Math.sin(v * 13.3))) * ny, hy = fy + .04 + .13 * (.5 + .5 * Math.sin(a * 1.3 + u * 7)) * (1.1 - Math.abs(u - .5)), hz = .5 * Math.sin(a) * (1 - .55 * clamp((hx - 3.2) / 1.6)); p[0] = lerp(p[0], hx, hev); p[1] = lerp(p[1], hy, hev); p[2] = lerp(p[2], hz, hev); } p[1] = Math.max(p[1], fy + .03); }
  };
}
/* Spinakker. r: {fej, y0, W, D}; s: {fel: 0..1 felhúzás, ny: 0..1 kinyílás, old: a szél felőli (rúd-) oldal +1/-1, t, lb: lobogás, el: előrébb/oldalra dőlés, csom: összegyűjtés pontja} */
function spiAlak(r, s) {
  const { fel, ny, old, t } = s, lb = s.lb || 0, yb = r.fed || 1.3, fy = lerp(yb + .15, r.fej[1], fel), ho = r.fej[1] - r.y0; const q = 1 + .035 * Math.sin(t * 1.9) + .02 * Math.sin(t * 3.1 + 1);
  return (u, v, p) => {
    const a = (u - .5) * Math.PI, sa = Math.sin(a), ca = Math.cos(a); const nyit = sima(0, 1, ny * 1.75 - (1 - v) * .75), kc = 1 - nyit, y = fy - (1 - v) * ho, lent = Math.max(0, yb + .1 - y);   /* ami még a zsákban van, az a fedélzeten gyűlik */
    const wv = Math.pow(Math.sin(Math.PI * clamp(.16 + v * .84, 0, 1)), .62) * Math.pow(1 - Math.pow(v, 5), .8), dv = Math.pow(Math.sin(Math.PI * clamp(.24 + v * .76, 0, 1)), .7) * Math.pow(1 - Math.pow(v, 6), .7);
    const W = r.W * wv * q, D = r.D * dv * q, csav = kc * (v * 7 + t * 1.2), kis = (.16 + .22 * (1 - v)) * (.55 + .9 * Math.sin(Math.PI * Math.min(1, v * 1.2)));
    let z = W * Math.sign(sa) * Math.pow(Math.abs(sa), .92), x = D * Math.pow(Math.max(0, ca), .82); const zc = kis * Math.sin(a * 1.6 + csav), xc = kis * Math.cos(a * 1.6 + csav) + .25 * Math.sin(v * 5 + t * 5) * kc * v;
    const lo = lb * nyit * .34 * Math.sin(u * 9 + v * 8 - t * 12) * (1 - v * .4) + kc * nyit * 1.5 * Math.sin(u * 11 + v * 6 - t * 14) + ny * .05 * Math.sin(u * 15 + v * 11 - t * 8); z = lerp(zc, z, nyit) + lo * .5; x = lerp(xc, x, nyit) + lo;
    const ax = lerp(lerp(r.x0 + .9, r.fej[0], sima(0, .9, v)), lerp(r.tx || 4.1, r.fej[0] + .15, Math.pow(clamp((y - yb) / Math.max(.5, r.fej[1] - yb)), .9)) + (.55 + .35 * Math.sin(t * 2.3)) * Math.sin(Math.PI * v) * sima(.45, 1, fel), kc);
    p[0] = ax + x + (s.el || 0) * nyit; p[1] = y - (1 - Math.pow(Math.abs(sa), 2)) * .75 * Math.pow(1 - v, 3) * nyit + .35 * nyit * Math.pow(1 - v, 2) * (sa * old > 0 ? .1 : -.1); p[2] = z + old * .35 * nyit * (1 - v) + (s.ol || 0) * nyit - old * kc * (.55 * Math.sin(Math.PI * Math.min(1, v * 1.15)) + .15) * sima(.2, .7, fel); p[3] = u; p[4] = v;
    if (lent > 0) { const k = clamp(lent / .5); p[0] = lerp(p[0], (r.tx || 4.1) - .55 + .42 * Math.sin(v * 37 + u * 5), k); p[1] = lerp(p[1], yb + .05 + .13 * (.5 + .5 * Math.sin(u * 13 + v * 21)), k); p[2] = lerp(p[2], .36 * Math.sin(v * 29 + u * 9), k); }
  };
}
/* ---- vitorlaképek (egyszer rajzolódnak ki) ---- */
function vlap(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; }
function groszKep(o) {   /* o: szin, varrat, lec, szam, jel, sav */
  return vlap(256, 640, (g, w, h) => { g.fillStyle = o.szin; g.fillRect(0, 0, w, h); const Y = (v) => h * (1 - v);
    if (o.sugaras !== false) { g.strokeStyle = o.varrat; g.lineWidth = 1.1; for (const [x, y, a0, a1, L, n] of [[w * 1.0, h, Math.PI, Math.PI * 1.47, h * .52, 9], [0, h, -Math.PI * .5, 0, h * .30, 7], [w * .05, 0, .02, Math.PI * .5, h * .34, 6]]) for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); } }
    g.strokeStyle = o.varrat; g.lineWidth = 1.4; for (let k = 1; k < 11; k++) { const y = Y(k / 11 - .02); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w * .5, y + 7, w, y - 5); g.stroke(); }
    (o.savok || []).forEach(([v0, v1, c]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, Y(v0)); g.lineTo(w, Y(v0) - 26); g.lineTo(w, Y(v1) - 26); g.lineTo(0, Y(v1)); g.fill(); });
    [.18, .36, .55, .74, .88].forEach((v) => { const y = Y(v); g.strokeStyle = o.lec; g.lineWidth = 4.2; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y - 6); g.stroke(); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, y - 2.6); g.lineTo(w, y - 8.6); g.stroke(); });
    g.fillStyle = "rgba(30,40,55,.55)"; g.fillRect(0, 0, 4, h); for (const v of [.12, .24]) { g.fillStyle = "rgba(40,50,62,.35)"; for (let x = 14; x < w; x += 24) { g.beginPath(); g.arc(x, Y(v), 1.8, 0, TAU); g.fill(); } } });
}
function fockKep(o) { return vlap(256, 640, (g, w, h) => { g.fillStyle = o.szin; g.fillRect(0, 0, w, h); (o.csikok || []).forEach(([a, b, c]) => { g.fillStyle = c; const y = (q) => h * (1 - q); g.beginPath(); g.moveTo(0, y(a)); g.bezierCurveTo(w * .4, y(a) - 4, w * .7, y(a) + 34, w, y(a) + 78); g.lineTo(w, y(b) + 78); g.bezierCurveTo(w * .7, y(b) + 34, w * .4, y(b) - 4, 0, y(b)); g.fill(); });
  g.strokeStyle = o.varrat; g.lineWidth = 1.1; for (let i = 0; i <= 8; i++) { const a = Math.PI + Math.PI * .46 * i / 8; g.beginPath(); g.moveTo(w, h); g.lineTo(w + Math.cos(a) * h * .5, h + Math.sin(a) * h * .5); g.stroke(); } g.lineWidth = 1.4; for (let k = 1; k < 10; k++) { const y = h * (1 - k / 10); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w * .4, y + 5, w, y + 16); g.stroke(); }
  if (o.szel) { g.fillStyle = o.szel; g.fillRect(0, h - 13, w, 13); g.save(); g.beginPath(); for (let v = 0; v <= 1.001; v += .05) { const x = (Math.pow(1 - v, 1.02) + .02) * w; v === 0 ? g.moveTo(x, h) : g.lineTo(x, h * (1 - v)); } for (let v = 1; v >= -.001; v -= .05) { const x = Math.max(0, (Math.pow(Math.max(0, 1 - v), 1.02) + .02) * w - 15); g.lineTo(x, h * (1 - v)); } g.fill(); g.restore(); } }); }
function spiKep(o) { return vlap(512, 512, (g, w, h) => { const S = o.savok; let y0 = 0; g.fillStyle = S[0][1]; g.fillRect(0, 0, w, h); for (const [m, c] of S) { const y1 = y0 + m * h; g.fillStyle = c; g.beginPath(); const iv = (y) => 26 * Math.sin(Math.PI * y / h); g.moveTo(0, y0); g.quadraticCurveTo(w / 2, y0 + iv(y0) * 2, w, y0); g.lineTo(w, y1 + 1); g.quadraticCurveTo(w / 2, y1 + 1 + iv(y1) * 2, 0, y1 + 1); g.fill(); y0 = y1; }
  if (o.kozep) { g.fillStyle = o.kozep; g.beginPath(); g.moveTo(w * .5, 0); g.bezierCurveTo(w * .62, h * .3, w * .66, h * .7, w * .6, h); g.lineTo(w * .4, h); g.bezierCurveTo(w * .34, h * .7, w * .38, h * .3, w * .5, 0); g.fill(); }
  if (o.kocka) { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) { g.fillStyle = o.kocka; g.fillRect(i * w / 4, h * (.18 + j * .27), w / 4, h * .27); } }
  g.strokeStyle = o.varrat; g.lineWidth = 1.3; for (let k = 1; k < 12; k++) { const y = k * h / 12, iv = 26 * Math.sin(Math.PI * y / h); g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w / 2, y + iv * 2, w, y); g.stroke(); } for (const [x, y, s] of [[0, h, 1], [w, h, -1]]) for (let i = 1; i < 11; i++) { const a = -Math.PI / 2 * i / 11; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * Math.cos(a) * h * .55, y + Math.sin(a) * h * .55); g.stroke(); } for (let i = -7; i <= 7; i++) { g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2 + i * w * .11, h * .34); g.stroke(); } }); }
function szamKep(sorok, c) { return vlap(256, 256, (g, w, h) => { g.fillStyle = c; g.textAlign = "center"; g.textBaseline = "middle"; sorok.forEach(([s, y, m, st]) => { let f = m; do { g.font = `${st || 900} ${f}px "Saira Semi Condensed", "Arial Narrow", Arial, sans-serif`; f -= 2; } while (g.measureText(s).width > w * .96 && f > 8); g.fillText(s, w / 2, y); }); }); }
function hullamJel(g, x, y, m, c) { g.strokeStyle = c; g.lineWidth = m * .2; g.lineCap = "round"; for (const d of [0, m * .42]) { g.beginPath(); g.moveTo(x - m, y + d + m * .12); g.bezierCurveTo(x - m * .5, y + d - m * .5, x - m * .1, y + d + m * .5, x + m * .35, y + d); g.quadraticCurveTo(x + m * .7, y + d - m * .28, x + m, y + d - m * .02); g.stroke(); } }
