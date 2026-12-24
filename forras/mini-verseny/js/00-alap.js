/* Zephyr – mini vitorlásverseny (a kezdőoldal alján futó dekorációs sáv). Saját, könnyű térbeli megjelenítő (WebGL2), külső programkönyvtár nélkül.
   Források: forras/mini-verseny/js/*.js – ezeket az osszerak.py fűzi egybe. Mértékegység: méter. +x jobbra, +y fel, +z a néző felé. A szél jobbról balra fúj. */
const TAU = Math.PI * 2, RAD = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
const sima = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const kozelit = (v, cel, seb, dt) => v + (cel - v) * (1 - Math.exp(-seb * dt));   /* képkockasebességtől független simítás */
const szogkul = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
function vel(mag) { let s = mag >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const v3 = (x = 0, y = 0, z = 0) => [x, y, z], ossz = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], kul = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], szor = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const pontsz = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kereszt = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], hossz = (a) => Math.hypot(a[0], a[1], a[2]);
const egys = (a) => { const l = hossz(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, kever = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/* 4×4-es mátrixok oszlopfolytonosan */
const M4 = {
  egy: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  szor(a, b, o = new Float32Array(16)) { for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  tol: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  nagy: (x, y = x, z = x) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]),
  fx(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  fy(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  fz(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
  tengely(x, y, z, a) { const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; const c = Math.cos(a), s = Math.sin(a), t = 1 - c; return new Float32Array([t * x * x + c, t * x * y + s * z, t * x * z - s * y, 0, t * x * y - s * z, t * y * y + c, t * y * z + s * x, 0, t * x * z + s * y, t * y * z - s * x, t * z * z + c, 0, 0, 0, 0, 1]); },
  lanc(...m) { let r = m[0]; for (let i = 1; i < m.length; i++) r = M4.szor(r, m[i]); return r; },
  pont: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]],
  irany: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2], m[1] * p[0] + m[5] * p[1] + m[9] * p[2], m[2] * p[0] + m[6] * p[1] + m[10] * p[2]],
  tengelyek: (x, y, z, p) => new Float32Array([x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, p[0], p[1], p[2], 1]),
  inv(m) { const a = egys([m[0], m[1], m[2]]), k = 1 / (m[0] * m[0] + m[1] * m[1] + m[2] * m[2]); void a; const o = new Float32Array(16); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o[c * 4 + r] = m[r * 4 + c] * k; const t = [m[12], m[13], m[14]]; for (let r = 0; r < 3; r++) o[12 + r] = -(o[r] * t[0] + o[4 + r] * t[1] + o[8 + r] * t[2]); o[15] = 1; return o; }   /* egyenletes nagyítású mátrix inverze */
};
const hex = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)); };   /* sRGB -> lineáris */
