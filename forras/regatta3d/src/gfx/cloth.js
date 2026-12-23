/* A spinakker szövete: valódi szövet-számítás (tömegpontok, varratirányú nyúlás-korlát, szélnyomás a pillanatnyi felületre).
   A vitorla nyugalmi alakja a kész, domború „ballon” (3 dimenzióban szabott vászon), ezért teli széllel ezt veszi fel, szél nélkül összeesik.
   Koordináta: a hajó saját rendszere (jobbra +x, fel +y, hátra +z). u: bal (0) → jobb (1) belépő él, v: talp (0) → fej (1). */
import { D, deckY } from "./boatgeo.js";
import { clamp, lerp, sstep, toward, damp, tab, R } from "../util.js";
export const NU = 17, NV = 21, N = NU * NV, TW = NU + 2, TH = NV + 2;
const H = 8.55, WT = [[0, 2.60], [.12, 2.72], [.3, 2.74], [.5, 2.56], [.68, 2.12], [.82, 1.50], [.92, .86], [1, .035]], DT = [[0, 1.12], [.2, 1.80], [.45, 2.10], [.65, 1.92], [.82, 1.34], [.93, .66], [1, .02]], PM = 72 * R;
const smt = (T, v) => (tab(T, clamp(v - .05, 0, 1)) + tab(T, v) * 2 + tab(T, clamp(v + .05, 0, 1))) / 4;
/* a szabott alak egy pontja: x oldalra, y a talptól felfelé, z a domborulat kifelé (szél alá) */
export function mold(u, v, o) { const s = 2 * u - 1, w = v > .97 || v < .03 ? tab(WT, v) : smt(WT, v), d = v > .97 || v < .03 ? tab(DT, v) : smt(DT, v), a = s * PM, c0 = Math.cos(PM); o[0] = w * Math.sin(a) / Math.sin(PM); o[1] = H * v - .46 * (1 - s * s) * Math.pow(1 - v, 5) + .16 * (1 - s * s) * Math.sin(Math.PI * v); o[2] = d * (Math.cos(a) - c0) / (1 - c0) + .34 * Math.sin(Math.PI * Math.min(1, v * 1.04)); return o; }
/* nyugalmi hosszak: vízszintes, függőleges, két átló, két hajlítási irány; a csúcsok felülete */
const RH = new Float64Array(N), RV = new Float64Array(N), R1 = new Float64Array(N), R2 = new Float64Array(N), BH = new Float64Array(N), BV = new Float64Array(N), RA = new Float64Array(N), GW = new Float64Array(NV);
const M0 = new Float64Array(N * 3), MU = new Float64Array(N * 2);
{ const p = [0, 0, 0]; for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = j * NU + i; MU[k * 2] = i / (NU - 1); MU[k * 2 + 1] = j / (NV - 1); mold(i / (NU - 1), j / (NV - 1), p); M0[k * 3] = p[0]; M0[k * 3 + 1] = p[1]; M0[k * 3 + 2] = p[2]; }
  const L = (a, b) => Math.hypot(M0[a * 3] - M0[b * 3], M0[a * 3 + 1] - M0[b * 3 + 1], M0[a * 3 + 2] - M0[b * 3 + 2]);
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = j * NU + i; if (i < NU - 1) { RH[k] = L(k, k + 1); GW[j] += RH[k]; } if (j < NV - 1) RV[k] = L(k, k + NU); if (i < NU - 1 && j < NV - 1) { R1[k] = L(k, k + NU + 1); R2[k] = L(k + 1, k + NU); } if (i < NU - 2) BH[k] = L(k, k + 2); if (j < NV - 2) BV[k] = L(k, k + 2 * NU); }
  const c = [0, 0, 0]; for (let k = 0; k < N; k++) RA[k] = Math.max(.02, crossAt(M0, k, c)); }
/* a felület (kifelé, szél alá mutató) normálisa a szomszédokból; visszaadja a hosszát */
function crossAt(X, k, o) { const i = k % NU, j = (k - i) / NU, a = (i ? k - 1 : k) * 3, b = (i < NU - 1 ? k + 1 : k) * 3, c = (j ? k - NU : k) * 3, d = (j < NV - 1 ? k + NU : k) * 3; const ux = X[b] - X[a], uy = X[b + 1] - X[a + 1], uz = X[b + 2] - X[a + 2], vx = X[d] - X[c], vy = X[d + 1] - X[c + 1], vz = X[d + 2] - X[c + 2]; o[0] = vy * uz - vz * uy; o[1] = vz * ux - vx * uz; o[2] = vx * uy - vy * ux; return Math.hypot(o[0], o[1], o[2]); }
export const LUFF = (() => { let s = 0; for (let j = 0; j < NV - 1; j++) s += RV[j * NU]; return s; })();
export const GIRTH = GW;
/* helyek a hajón: zsák a fedélzeten, a spinakkerhúzó csigája az árbóccsúcsnál, árbócgyűrű a rúdnak */
export const BAG = [0, deckY(0, -2.72) + .30, -2.72], TOP = [0, D.spHead[1] + .12, D.spHead[2] - .02], RING = [0, D.poleY, D.poleZ - .01];
export const stayZ = (y) => lerp(-4.05, -.98, clamp((y - 1) / 8.42, 0, 1));
const TA = [0, 0, 0], TB = [0, 0, 0];
/* a spinakkerrúd vége és a szkótasarok helye adott látszólagos szélnél (oldal: a szél felőli oldal, + = jobb) */
export function trim(A, side, o, ez) {
  const th = clamp((A - 90) * .70, 4, 61) * R, c = Math.cos(th), s = Math.sin(th), L = D.poleL; o.tx = RING[0] + side * L * s; o.ty = RING[1] + .10; o.tz = RING[2] - L * c;
  const be = tab([[80, 34], [100, 39], [135, 60], [160, 80], [180, 91]], A), fc = (180 - A + be) * R, F = 5.14; o.cx = o.tx - side * Math.sin(fc) * F; o.cy = o.ty + .08 + .25 * sstep(150, 95, A) + (ez || 0) * .4; o.cz = o.tz - Math.cos(fc) * F - (ez || 0) * .5; return o;
}
const qb = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * b + t * t * c;
export class Spin {
  constructor(seed) {
    this.X = new Float64Array(N * 3); this.Q = new Float64Array(N * 3); this.V = new Float64Array(N * 3); this.W = new Float64Array(N); this.F = new Float64Array(N * 3); this.G = new Float64Array(N * 3); this.seed = seed || 0; this.on = false; this.reset();
    this.P = [0, 0, 0]; this.S = [0, 0, 0]; this.Hd = [0, 0, 0]; this.e1 = [0, 0, 0]; this.e2 = [0, 0, 0]; this.t1 = {}; this.t2 = {}; this.acc = 0; this.pop = 0;
  }
  /* állapotok: h = felhúzás (0…1), g = összefogva a zsáknál (1) / szétnyitva (0), pl = rúd fent, pg = a rúd oldala (−1…1), fl = teltség */
  reset() { this.h = 0; this.g = 1; this.pl = 0; this.pg = 1; this.fl = 0; this.A = 150; this.U = 4; this.fr = true; this.vis = false; this.ez = 0; this.wv = 0; }
  /* egyből teljesen felhúzott állapot (visszanézéskor, tekerés után) */
  full(b) { this.h = 1; this.g = 0; this.pl = 1; this.pg = b.side; this.fl = 1; this.A = Math.abs(b.awa) / R; this.U = b.aws * .5144; this.vis = true; this.fr = true; }
  /* a felhúzás és a leszedés egymás utáni mozzanatai */
  phase(b, dt) {
    const up = b.spT > .5, A = Math.abs(b.awa) / R; this.up = up;
    if (up) { this.pl = this.g < .72 ? toward(this.pl, 1, dt / .8) : this.pl; this.h = toward(this.h, 1, dt / 1.75); if (this.h > .84) this.g = toward(this.g, 0, dt / 1.05); }
    else { this.pl = toward(this.pl, 0, dt / .7); if (this.h > .02) this.g = toward(this.g, 1, dt / 1.0); if (this.g > .80) this.h = toward(this.h, 0, dt / 1.75); }
    if (this.vis && this.h > .5) this.pg = toward(this.pg, b.side, dt * 1.15); else this.pg = toward(this.pg, b.side, dt * 6);
    const tgt = up ? lerp(.10, 1, sstep(.70, .98, this.h)) : lerp(.06, 1, sstep(.55, .05, this.g)); this.fl = damp(this.fl, tgt, up ? 3.4 : 5, dt); this.A = damp(this.A, clamp(A, 60, 180), 2.4, dt); this.U = damp(this.U, clamp(b.aws * .5144, 1.4, 9), 2, dt); this.vis = this.h > .015 || up;
  }
  /* a sarkok, a rúd és a fej helye most */
  rig(b, dt, t) {
    const T1 = trim(this.A, 1, this.t1, this.ez), T2 = trim(this.A, -1, this.t2, this.ez), k = sstep(-1, 1, this.pg), op = sstep(0, 1, 1 - this.g), P = this.P, S = this.S, B = this.B || (this.B = [0, 0, 0]); B[0] = BAG[0]; B[1] = BAG[1]; B[2] = BAG[2];
    /* a trimmer: engedi a szkótát, amíg a belépő él meg nem rezzen, aztán visszahúzza; lökésben kiereszt */ const cyc = Math.sin(t * 1.55 + this.seed + .7 * Math.sin(t * .53 + this.seed * 2)); this.ez = damp(this.ez, .45 * cyc * cyc * cyc + clamp(b.g || 0, -.6, .8) * .5, 1.8, dt);
    /* jobbcsapás (oldal +1): a rúd a jobb sarkon; balcsapás: a bal sarkon */ const dip = Math.sin(Math.PI * k) * .25; const sx = lerp(T2.cx, T1.tx, k), sy = lerp(T2.cy, T1.ty, k) + dip, sz = lerp(T2.cz, T1.tz, k), px = lerp(T2.tx, T1.cx, k), py = lerp(T2.ty, T1.cy, k) + dip, pz = lerp(T2.tz, T1.cz, k);
    /* nyitáskor a sarkok a zsáktól az előstag előtt kerülnek a helyükre */ const mid = .9 * Math.sin(Math.PI * op); P[0] = qb(B[0], -1.2, px, op); P[1] = qb(B[1], 2.1, py, op); P[2] = qb(B[2], -4.4, pz, op); S[0] = qb(B[0], 1.2, sx, op); S[1] = qb(B[1], 2.1, sy, op); S[2] = qb(B[2], -4.4, sz, op);
    /* fej: a zsáktól a csigáig, a húzásra rándulva */ const hh = this.h, e = hh * hh * (3 - 2 * hh) * .55 + hh * .45, H1 = this.Hd; H1[0] = lerp(B[0], TOP[0], e); H1[1] = lerp(B[1] + .1, TOP[1] - .26, e); H1[2] = lerp(B[2], TOP[2] - .16, e); this.eh = e;
    /* rúd: a fedélzetről emelkedik a helyére; halzoláskor végestől vándorol át a másik oldalra */ const E1 = this.e1, E2 = this.e2, q = sstep(0, 1, this.pl), sd = this.pg >= 0 ? 1 : -1; { let ax = lerp(P[0], RING[0], k), ay = lerp(P[1], RING[1], k), az = lerp(P[2], RING[2], k), bx = lerp(RING[0], S[0], k), by = lerp(RING[1], S[1], k), bz = lerp(RING[2], S[2], k); const c = Math.sin(Math.PI * k) * .34; az -= c; bz -= c; const kx = sd * .60, ky = deckY(.6, -2) + .07; ax = lerp(sd > 0 ? kx : kx * .62, ax, q); ay = lerp(ky, ay, q); az = lerp(sd > 0 ? -.55 : -3.55, az, q); bx = lerp(sd > 0 ? kx * .62 : kx, bx, q); by = lerp(ky, by, q); bz = lerp(sd > 0 ? -3.55 : -.55, bz, q); const dx = bx - ax, dy = by - ay, dz = bz - az, l = Math.hypot(dx, dy, dz) || 1, L = D.poleL; /* állandó hossz: a rögzített vég (az árbócgyűrű) marad a helyén */ const f = k > .5 ? 0 : 1; if (k > .98 || k < .02) { if (f) { ax = bx - dx / l * L; ay = by - dy / l * L; az = bz - dz / l * L; } else { bx = ax + dx / l * L; by = ay + dy / l * L; bz = az + dz / l * L; } } else { const mx = (ax + bx) / 2, my = (ay + by) / 2, mz = (az + bz) / 2, w = L / 2 / l; ax = mx - dx * w; ay = my - dy * w; az = mz - dz * w; bx = mx + dx * w; by = my + dy * w; bz = mz + dz * w; } E1[0] = ax; E1[1] = ay; E1[2] = az; E2[0] = bx; E2[1] = by; E2[2] = bz; }
    this.k = k; this.op = op;
  }
  /* számítás nélküli alak (távoli hajók, induló helyzet): zsák + hurka + teli ballon */
  shape(t, X) {
    const P = this.P, S = this.S, Hd = this.Hd, B = this.B, op = this.op, fl = this.fl; let ex = S[0] - P[0], ey = S[1] - P[1], ez = S[2] - P[2]; const el = Math.hypot(ex, ey, ez) || 1; const mx = (P[0] + S[0]) / 2, my = (P[1] + S[1]) / 2, mz = (P[2] + S[2]) / 2; let ux = Hd[0] - mx, uy = Hd[1] - my, uz = Hd[2] - mz; const ul = Math.hypot(ux, uy, uz) || 1; if (el < .3) { ex = 1; ey = 0; ez = 0; } else { ex /= el; ey /= el; ez /= el; } ux /= ul; uy /= ul; uz /= ul;
    /* kifelé (szél alá) = v × u */ let nx = uy * ez - uz * ey, ny = uz * ex - ux * ez, nz = ux * ey - uy * ex; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl; const wd = el / 5.2, hs = ul / H, br = 1 + .03 * Math.sin(t * 1.2 + this.seed) + .02 * Math.sin(t * 3.1 + this.seed);
    for (let k = 0; k < N; k++) { const u = MU[k * 2], v = MU[k * 2 + 1], s = 2 * u - 1; const top = clamp(fl * 1.35 - (1 - v) * .35, 0, 1), o = Math.max(op, top * sstep(0, .5, v)), w = lerp(lerp(.10, wd, 1 - v), 1, sstep(0, .55, v)) * lerp(.10, 1, o), x = M0[k * 3] * w, y = M0[k * 3 + 1] * hs, z = M0[k * 3 + 2] * lerp(.10, 1, o) * br + (1 - o) * (.10 * Math.sin(v * 9 - t * 6 + s * 2) + .06 * Math.sin(v * 17 - t * 9.5)) * v; X[k * 3] = mx + ex * x + ux * y + nx * z; X[k * 3 + 1] = my + ey * x + uy * y + ny * z; X[k * 3 + 2] = mz + ez * x + uz * y + nz * z; }
  }
  /* szövetszámítás: dt idő alatt kis lépésekben */
  sim(b, dt, t, roll) {
    const X = this.X, V = this.V, Q = this.Q, W = this.W, F = this.F; if (this.fr) { this.shape(t, X); V.fill(0); this.fr = false; this.acc = 0; this.E = this.fl; }
    this.acc += Math.min(dt, .05); const hs = 1 / 360; let n = Math.floor(this.acc / hs + .001); if (n < 1) return; this.acc -= n * hs; if (n > 16) n = 16;
    /* szél a hajó (megdőlt) rendszerében */ const A = clamp(Math.abs(b.awa), .9, Math.PI) * (b.awa < 0 ? -1 : 1), U = this.U, sr = Math.sin(roll), cr = Math.cos(roll); const wx0 = -Math.sin(A), wz0 = Math.cos(A), ex = wx0 * cr, ey = -wx0 * sr, ez = wz0; const gx = -2.3 * sr, gy = -2.3 * cr;
    const q = clamp(3.4 + U * 1.35, 5, 13), fl = this.fl, turn = clamp(-(b.w || 0), -1, 1) * .55; let sum = 0, tot = 0; const c = TA, sd = this.seed; const fillA = q * 1.95 * fl * this.E, plate = q * .95 * lerp(.55, 1, fl), rowOut = this.eh * 9.25 + .75, cu = sstep(112, 76, this.A);   /* cu: raumban, élesedéskor a szél már a belépő él külső oldalát éri – ott hajlik be a vászon */
    /* „kifelé” irány: a szél iránya és az egész vitorla síkjának merőlegese együtt – a befordult redőket is erre fújja ki a szél */ const PP = this.P, SS = this.S, HH = this.Hd; let dx = ex, dy = ey, dz = ez; { const ax = SS[0] - PP[0], ay = SS[1] - PP[1], az = SS[2] - PP[2], bx = HH[0] - (SS[0] + PP[0]) / 2, by = HH[1] - (SS[1] + PP[1]) / 2, bz = HH[2] - (SS[2] + PP[2]) / 2; let nx = by * az - bz * ay, ny = bz * ax - bx * az, nz = bx * ay - by * ax; const l = Math.hypot(nx, ny, nz); if (l > 3) { dx += nx / l * 1.2; dy += ny / l * 1.2; dz += nz / l * 1.2; const m = Math.hypot(dx, dy, dz) || 1; dx /= m; dy /= m; dz /= m; } }
    for (let k = 0; k < N; k++) { const k3 = k * 3, l = crossAt(X, k, c), r = RA[k], nx = c[0] / r, ny = c[1] / r, nz = c[2] / r; const u = MU[k * 2], v = MU[k * 2 + 1]; sum += nx * ex + ny * ey + nz * ez > 0 ? (nx * ex + ny * ey + nz * ez) * r : 0; tot += r;
      /* örvénylés: a szélben utazó lökések, amelyek végigfutnak a vásznon */ const tb = 1 + .20 * Math.sin(t * 5.1 - v * 6 + u * 3 + sd) + .16 * Math.sin(t * 8.7 + v * 9 - u * 7 + sd * 2) + .10 * Math.sin(t * 13.9 - v * 15 + u * 11), wl = 1 / (l / r + 1e-6); const rx = ex * U * tb - V[k3] * .9, ry = ey * U * tb - V[k3 + 1] * .9, rz = ez * U * tb - V[k3 + 2] * .9; const s = (rx * nx + ry * ny + rz * nz) * wl / Math.max(1.2, U), into = s > 0 ? 1 : clamp(1 + s * 1.5 * cu, .1, 1); const co = (nx * dx + ny * dy + nz * dz) * wl, cc = co < -.12 ? 0 : co > .30 ? 1 : (co + .12) / .42, pf = fillA * (.93 + .07 * tb), p = pf * into * cc + plate * (s > 0 ? s : s * cu), o = pf * (1 - cc) * .85, dg = .32 * (1 - fl * .55); const fx = p * nx + o * dx + rx * dg, fy = p * ny + o * dy + ry * dg, fz = p * nz + o * dz + rz * dg; F[k3] = fx + gx + turn * -X[k3 + 2] * 2.2; F[k3 + 1] = fy + gy; F[k3 + 2] = fz + turn * X[k3] * 2.2; }
    this.E = damp(this.E, clamp(sum / tot * 2.1, .12, 1), 5.5, dt);
    /* a zsákban lévő sorok rögzítve; a kihúzottak szabadok */ const B = this.B, out = rowOut, g = this.g; for (let j = 0; j < NV; j++) { const arc = (1 - j / (NV - 1)) * LUFF, inb = arc > out; for (let i = 0; i < NU; i++) { const k = j * NU + i, k3 = k * 3; if (inb) { if (W[k]) { V[k3] = V[k3 + 1] = V[k3 + 2] = 0; } W[k] = 0; const a = i * .82 + j * .5 + sd, r = .10 + .05 * Math.sin(i * 2.1); const tx = B[0] + Math.cos(a) * r, ty = B[1] - .10, tz = B[2] + Math.sin(a) * r, m = this.up ? 1 : Math.min(1, dt * 14); X[k3] += (tx - X[k3]) * m; X[k3 + 1] += (ty - X[k3 + 1]) * m; X[k3 + 2] += (tz - X[k3 + 2]) * m; } else W[k] = 1; } }
    /* a szabás „emlékezete”: jó széliránynál a vászon a szabott, redőtlen alakja felé rendeződik (a beragadt gyűrődések maguktól kisimulnak) */ const mem = sstep(.55, .95, fl) * sstep(.55, .05, g) * sstep(74, 96, this.A) * 1.5; if (mem > .02) { const Y = this.G, m = 1 - Math.exp(-mem * dt); this.shape(t, Y); for (let k = 0; k < N; k++) if (W[k]) { const i = k * 3; X[i] += (Y[i] - X[i]) * m; X[i + 1] += (Y[i + 1] - X[i + 1]) * m; X[i + 2] += (Y[i + 2] - X[i + 2]) * m; } }
    const P = this.P, S = this.S, Hd = this.Hd, sg = this.pg > 0 ? 1 : 0, set = sstep(.05, 0, g) * sstep(.9, 1, Math.abs(this.pg)) * (this.pl > .95 ? 1 : 0), rT = lerp(.30, .0, set), rC = lerp(.32, .16, sstep(.25, 0, g)), rS = sg ? rT : rC, rP = sg ? rC : rT; const kP = 0, kS = NU - 1, dmp = Math.exp(-lerp(1.9, .9, fl) * hs), cs = .03 + .10 * fl;
    for (let st = 0; st < n; st++) {
      for (let k3 = 0, k = 0; k < N; k++, k3 += 3) { if (!W[k]) { Q[k3] = X[k3]; Q[k3 + 1] = X[k3 + 1]; Q[k3 + 2] = X[k3 + 2]; continue; } V[k3] = V[k3] * dmp + F[k3] * hs; V[k3 + 1] = V[k3 + 1] * dmp + F[k3 + 1] * hs; V[k3 + 2] = V[k3 + 2] * dmp + F[k3 + 2] * hs; Q[k3] = X[k3]; Q[k3 + 1] = X[k3 + 1]; Q[k3 + 2] = X[k3 + 2]; X[k3] += V[k3] * hs; X[k3 + 1] += V[k3 + 1] * hs; X[k3 + 2] += V[k3 + 2] * hs; }
      this.pin(kP, P, rP); this.pin(kS, S, rS); this.pinHead(Hd);
      const odd = (this.od = !this.od); edges(X, W, NU, NV, RV, NU, odd, 1, cs); edges(X, W, NU - 1, NV, RH, 1, odd, 1, cs); if (odd) edges(X, W, NU - 1, NV - 1, R1, NU + 1, odd, .55, .02); else edges2(X, W, R2, .55, .02); if (st & 1) { edges(X, W, NU, NV - 2, BV, 2 * NU, odd, .16, .05 * fl + .008); edges(X, W, NU - 2, NV, BH, 2, odd, .16, .04 * fl + .006); }
      this.pin(kP, P, rP); this.pin(kS, S, rS); this.pinHead(Hd);
      for (let k3 = 0, k = 0; k < N; k++, k3 += 3) if (W[k]) { V[k3] = (X[k3] - Q[k3]) / hs; V[k3 + 1] = (X[k3 + 1] - Q[k3 + 1]) / hs; V[k3 + 2] = (X[k3 + 2] - Q[k3 + 2]) / hs; }
    }
    /* fedélzet, víz: a vászon nem megy át rajtuk (az előstag előtt a szabás és a rúd szöge miatt mindig szabadon áll – teszt/stag.mjs) */ for (let k3 = 0, k = 0; k < N; k++, k3 += 3) { if (!W[k]) continue; const x = X[k3], y = X[k3 + 1], z = X[k3 + 2]; const on = Math.abs(x) < 1.25 && z > -4.2 && z < 3.9, fy = on ? deckY(clamp(x, -1.2, 1.2), z) + .05 : -x * sr / cr + .12; if (y < fy) { X[k3 + 1] = fy; if (V[k3 + 1] < 0) V[k3 + 1] = 0; V[k3] *= .8; V[k3 + 2] *= .8; } }
  }
  pin(k, T, r) { if (!this.W[k]) return; const X = this.X, i = k * 3, dx = X[i] - T[0], dy = X[i + 1] - T[1], dz = X[i + 2] - T[2], d = Math.sqrt(dx * dx + dy * dy + dz * dz); if (d > r) { const f = r / (d || 1); X[i] = T[0] + dx * f; X[i + 1] = T[1] + dy * f; X[i + 2] = T[2] + dz * f; } }
  pinHead(T) { const X = this.X; let i = (NV - 1) * NU; for (let c = 0; c < NU; c++, i++) { if (!this.W[i]) continue; const k = i * 3, o = (c / (NU - 1) - .5) * .06; X[k] = T[0] + o; X[k + 1] = T[1]; X[k + 2] = T[2]; } }
}
/* egy él-csoport kiegyenlítése: nyúlás ellen kemény (ks), összenyomás ellen lágy (kc), ezért a vászon ráncolódhat */
function edges(X, W, ni, nj, L, d, odd, ks, kc) { const D3 = d * 3; for (let jj = 0; jj < nj; jj++) { const j = odd ? jj : nj - 1 - jj; if (d === NU && j >= NV - 1) continue; let k = j * NU, a = k * 3; for (let i = 0; i < ni; i++, k++, a += 3) { const b = a + D3, wa = W[k], wb = W[k + d], w = wa + wb; if (w === 0) continue; const x = X[b] - X[a], y = X[b + 1] - X[a + 1], z = X[b + 2] - X[a + 2], l2 = x * x + y * y + z * z, r = L[k]; const l = Math.sqrt(l2) + 1e-9, e = l - r, f = e * (e > 0 ? ks : kc) / (l * w); X[a] += x * f * wa; X[a + 1] += y * f * wa; X[a + 2] += z * f * wa; X[b] -= x * f * wb; X[b + 1] -= y * f * wb; X[b + 2] -= z * f * wb; } } }
function edges2(X, W, L, ks, kc) { for (let j = NV - 2; j >= 0; j--) for (let i = 0; i < NU - 1; i++) { const k = j * NU + i, a = (k + 1) * 3, b = (k + NU) * 3, wa = W[k + 1], wb = W[k + NU], w = wa + wb; if (w === 0) continue; const x = X[b] - X[a], y = X[b + 1] - X[a + 1], z = X[b + 2] - X[a + 2], l = Math.sqrt(x * x + y * y + z * z) + 1e-9, e = l - L[k], f = e * (e > 0 ? ks : kc) / (l * w); X[a] += x * f * wa; X[a + 1] += y * f * wa; X[a + 2] += z * f * wa; X[b] -= x * f * wb; X[b + 1] -= y * f * wb; X[b + 2] -= z * f * wb; } }
/* átírás a kártyának szánt táblába: a rács körül egy-egy tükrözött sorral (így a sima felület a széleken is pontos); a 4. szám a vízszintes összenyomottság (redőkhöz) */
export function pack(X, T, o, g) { const cg = 1 - .46 * (g || 0);
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = j * NU + i, q = o + ((j + 1) * TW + i + 1) * 4, k3 = k * 3; T[q] = X[k3]; T[q + 1] = X[k3 + 1]; T[q + 2] = X[k3 + 2]; const a = i ? k - 1 : k, b = i < NU - 1 ? k + 1 : k, r = (i ? RH[k - 1] : 0) + (i < NU - 1 ? RH[k] : 0), a3 = a * 3, b3 = b * 3; let l = 0; if (i) l += Math.hypot(X[k3] - X[a3], X[k3 + 1] - X[a3 + 1], X[k3 + 2] - X[a3 + 2]); if (i < NU - 1) l += Math.hypot(X[b3] - X[k3], X[b3 + 1] - X[k3 + 1], X[b3 + 2] - X[k3 + 2]); T[q + 3] = l / r * cg; }
  const at = (i, j) => o + (j * TW + i) * 4; for (let j = 1; j <= NV; j++) { for (let c = 0; c < 4; c++) { T[at(0, j) + c] = 2 * T[at(1, j) + c] - T[at(2, j) + c]; T[at(TW - 1, j) + c] = 2 * T[at(TW - 2, j) + c] - T[at(TW - 3, j) + c]; } }
  for (let i = 0; i < TW; i++) for (let c = 0; c < 4; c++) { T[at(i, 0) + c] = 2 * T[at(i, 1) + c] - T[at(i, 2) + c]; T[at(i, TH - 1) + c] = 2 * T[at(i, TH - 2) + c] - T[at(i, TH - 3) + c]; }
}
/* legnagyobb nyúlás (ellenőrzéshez) */
export function stretch(X) { let m = 0, s = 0, n = 0; const f = (a, b, r) => { const l = Math.hypot(X[a * 3] - X[b * 3], X[a * 3 + 1] - X[b * 3 + 1], X[a * 3 + 2] - X[b * 3 + 2]) / r; m = Math.max(m, l); s += l; n++; }; for (let j = 0; j < NV - 1; j++) for (let i = 0; i < NU; i++) { const k = j * NU + i; f(k, k + NU, RV[k]); if (i < NU - 1) f(k, k + 1, RH[k]); } return [m, s / n]; }
