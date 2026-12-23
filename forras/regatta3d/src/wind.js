/* Szélmező: alapszél + lassú ingadozás + vándorló szélfoltok (erősebb és gyengébb foltok), a hajók szélárnyéka.
   Szélirány = ahonnan fúj. Erősség csomóban. */
import { TAU, R, clamp, lerp, rng, hyp, fx, fz } from "./util.js";
export class Wind {
  /* o: { kn: alapszél (csomó), dir: főirány, sh: szélforgás (rad), gust: 0–4 pöffösség, box: [x0,z0,x1,z1], seed } */
  constructor(o) {
    this.o = o; const r = this.r = rng(o.seed || 7); this.t = r.r(0, 60);
    this.kn = o.kn; this.d0 = o.dir; this.sh = o.sh; this.T1 = r.r(62, 96); this.T2 = r.r(24, 39); this.p1 = r.r(0, TAU); this.p2 = r.r(0, TAU); this.T3 = r.r(41, 58); this.p3 = r.r(0, TAU);
    this.dir = o.dir; this.spd = o.kn; this.cells = [];
    const n = Math.round(lerp(7, 15, clamp(o.gust / 4, 0, 1))); this.amp = lerp(.2, .46, clamp(o.gust / 4, 0, 1));
    for (let i = 0; i < n; i++) { const c = {}; this.spawn(c, i); c.age = r.r(0, c.life * .8); const a = this.spd * .514 * .9 * c.age * .8; c.x -= fx(this.d0) * a * .0; this.cells.push(c); }
    this.step(0);
  }
  spawn(c, i) {
    const r = this.r, [x0, z0, x1, z1] = this.o.box, m = 50;
    c.x = r.r(x0 - m, x1 + m); c.z = r.r(z0 - m, z1 + m); c.lull = (i != null ? i % 3 === 2 : r() < .34);
    c.s = c.lull ? -this.amp * r.r(.55, .95) : this.amp * r.r(.6, 1.15); c.ra = r.r(30, 62) * (c.lull ? 1.15 : 1); c.rb = c.ra * r.r(1.15, 1.9);   /* ra: keresztben, rb: a szél mentén */
    c.life = r.r(34, 74); c.age = 0; c.k = 0; c.fan = r.r(5, 11) * R; c.v = r.r(.72, .95); c.sd = r.r(0, 100);
  }
  /* a szél alapiránya és ereje az idő függvényében */
  clock() {
    const t = this.t;
    this.dir = this.d0 + this.sh * (.72 * Math.sin(t * TAU / this.T1 + this.p1) + .34 * Math.sin(t * TAU / this.T2 + this.p2));
    this.spd = this.kn * (1 + .07 * Math.sin(t * TAU / this.T3 + this.p3) + .035 * Math.sin(t * TAU / 17 + this.p1));
  }
  step(dt) {
    this.t += dt; this.clock();
    const vx = -fx(this.dir) * this.spd * .514 * 1.05, vz = -fz(this.dir) * this.spd * .514 * 1.05;
    for (const c of this.cells) {
      c.age += dt; c.x += vx * c.v * dt; c.z += vz * c.v * dt;
      c.k = clamp(c.age / 7, 0, 1) * clamp((c.life - c.age) / 9, 0, 1); if (c.age >= c.life) this.spawn(c);
      c.fxd = fx(this.dir); c.fzd = fz(this.dir);
    }
    if (dt && this.shadows) for (const s of this.shadows) s.k = 1;
  }
  /* helyi szél: out = { s: csomó, d: irány, g: −1…1 folt-erősség } */
  at(x, z, out) {
    out = out || {}; let g = 0, dd = 0;
    for (const c of this.cells) {
      if (c.k < .01) continue; const px = x - c.x, pz = z - c.z, al = px * c.fxd + pz * c.fzd, ac = -px * c.fzd + pz * c.fxd;   /* al: széllel szemben, ac: keresztben (jobbra +) */
      const q = (ac * ac) / (c.ra * c.ra) + (al * al) / (c.rb * c.rb); if (q > 6) continue; const e = Math.exp(-q * 1.15) * c.k; g += c.s * e;
      if (c.s > 0) dd += c.fan * clamp(-ac / c.ra, -1.2, 1.2) * e;      /* a pöff legyezőszerűen szétterül */
    }
    out.g = clamp(g / .5, -1, 1); out.s = Math.max(2.5, this.spd * (1 + g)); out.d = this.dir + dd; return out;
  }
}
/* a szélárnyék: egy álló/haladó hajó vitorlája mögött (a szél irányában) gyengébb a szél. boats: [{x,z,...}] */
export function shadowAt(b, boats, W) {
  let k = 1; const dx = fx(W.dir), dz = fz(W.dir);
  for (const o of boats) {
    if (o === b || o.fin && o.gone) continue; const px = b.x - o.x, pz = b.z - o.z, dn = -(px * dx + pz * dz); if (dn < 2 || dn > 44) continue;     /* csak a széllel lefelé eső hajókra hat */
    const cr = Math.abs(-px * dz + pz * dx), w = 2.6 + dn * .16; if (cr > w * 1.8) continue;
    k = Math.min(k, 1 - .34 * Math.exp(-(cr * cr) / (w * w) * 1.4) * Math.pow(clamp(1 - dn / 46, 0, 1), .6));
  }
  return k;
}
export { hyp };
