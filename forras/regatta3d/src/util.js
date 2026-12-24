/* Zephyr Vitorlás-regatta 3D – közös segédek (2026-12-23) */
export const TAU = Math.PI * 2, R = Math.PI / 180;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const angd = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };          /* −π…π */
export const damp = (c, t, k, dt) => c + (t - c) * (1 - Math.exp(-k * dt));
export const dampAng = (c, t, k, dt) => c + angd(t - c) * (1 - Math.exp(-k * dt));
export const toward = (c, t, m) => c < t ? Math.min(t, c + m) : Math.max(t, c - m);
export const hyp = Math.hypot;
/* irányok: 0 = „fent” (−z), az óramutató járásával nő; előre = (sin h, −cos h), jobbra = (cos h, sin h) */
export const fx = (h) => Math.sin(h), fz = (h) => -Math.cos(h);
export const brg = (dx, dz) => Math.atan2(dx, -dz);
export const tab = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const p = T[i - 1], q = T[i]; return lerp(p[1], q[1], (x - p[0]) / (q[0] - p[0])); } return T[T.length - 1][1]; };
export function rng(seed) { let s = seed >>> 0 || 1; const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.r = (a, b) => a + (b - a) * f(); f.i = (n) => Math.floor(f() * n); f.pick = (a) => a[Math.floor(f() * a.length)]; f.n = () => (f() + f() + f() - 1.5) / 1.5; return f; }
/* két szakasz legkisebb távolsága (síkban); vissza: [távolság, nx, nz, s, t] – n az elsőtől a második felé */
export function segDist(ax, az, bx, bz, cx, cz, dx, dz) {
  const ux = bx - ax, uz = bz - az, vx = dx - cx, vz = dz - cz, wx = ax - cx, wz = az - cz;
  const a = ux * ux + uz * uz, b = ux * vx + uz * vz, c = vx * vx + vz * vz, d = ux * wx + uz * wz, e = vx * wx + vz * wz, D = a * c - b * b;
  let s, t;
  const cr = ux * vz - uz * vx;
  if (Math.abs(cr) > 1e-9) { /* metszés? */
    const s0 = (vx * wz - vz * wx) / cr, t0 = (ux * wz - uz * wx) / cr;
    if (s0 >= 0 && s0 <= 1 && t0 >= 0 && t0 <= 1) { const mx = (ax + bx) / 2, mz = (az + bz) / 2, ox = (cx + dx) / 2, oz = (cz + dz) / 2; let nx = ox - mx, nz = oz - mz; const l = Math.hypot(nx, nz) || 1; return [0, nx / l, nz / l, s0, t0]; }
  }
  s = D > 1e-9 ? clamp((b * e - c * d) / D, 0, 1) : 0; t = c > 1e-9 ? (b * s + e) / c : 0;
  if (t < 0) { t = 0; s = clamp(-d / a, 0, 1); } else if (t > 1) { t = 1; s = clamp((b - d) / a, 0, 1); }
  const px = ax + ux * s, pz = az + uz * s, qx = cx + vx * t, qz = cz + vz * t; let nx = qx - px, nz = qz - pz; const l = Math.hypot(nx, nz);
  if (l < 1e-6) return [0, 1, 0, s, t]; return [l, nx / l, nz / l, s, t];
}
export const fmtT = (s) => { s = Math.max(0, s); const m = Math.floor(s / 60), q = Math.floor(s % 60); return m + ":" + String(q).padStart(2, "0"); };
export const fmtT1 = (s) => { s = Math.max(0, s); const m = Math.floor(s / 60), q = s - m * 60; return m + ":" + q.toFixed(1).padStart(4, "0").replace(".", ","); };
