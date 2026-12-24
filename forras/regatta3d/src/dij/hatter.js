/* Az éremátadás háttere: a mezőny hajói lassan vitorláznak el a stég mögött a naplementében */
import { R, clamp, lerp, angd } from "../util.js";
import { fx, fz } from "../util.js";
export function parade(E, D, bs, C, first) {
  /* helyi sávok a stég mögött: távolság (z), kezdő x, irány; a szél oldalról fúj, így szépen állnak a vitorlák */ const L = [[34, 8, 1], [47, -13, 1], [40, 19, -1], [62, 3, -1], [56, -24, 1], [78, 26, 1], [88, -12, 1], [104, 34, -1], [116, -30, 1], [72, -34, -1], [134, 10, -1], [150, -46, 1], [126, 52, -1], [165, 22, 1], [176, -8, -1], [186, -60, 1]];
  const th = D.g.rotation.y, c = Math.cos(th), s = Math.sin(th), X = D.g.position.x, Z = D.g.position.z, P = bs.map((b, i) => { const l = L[i % L.length]; return { z: l[0], x: l[1], d: l[2], v: .9 + (i * .37 % 1) * .7, q: i * 1.7 }; });
  return (t, dt) => { bs.forEach((b, i) => { const p = P[i], W = 16 + p.z * .42, u = ((p.x + p.d * p.v * (t % 4000) * .55 + W * 40) % (2 * W)) - W, z = p.z + 2.5 * Math.sin(t * .05 + p.q); b.x = X + u * c + z * s; b.z = Z - u * s + z * c; /* helyi +x irány a világban: heading */ const hx = p.d * c, hz = -p.d * s, h = Math.atan2(hx, -hz) + .05 * Math.sin(t * .11 + p.q); b.h = h; b.v = p.v * 1.6; b.tws = 7; b.spT = 0; b.spin = 0; b.ease = 0; b.sp = 0; b.rud = 0; b.fin = true; b.started = true; /* oldalszél: 78° a vitorlák lágy íve */ const sd = p.d > 0 ? 1 : -1; b.side = sd; b.twa = sd * 84 * R; b.awa = sd * 66 * R; b.aws = 8; b.boom = sd * 34 * R; b.heel = -sd * (5 + 1.5 * Math.sin(t * .4 + p.q)) * R; if (b.spi) b.spi.up = false; }); };
}
