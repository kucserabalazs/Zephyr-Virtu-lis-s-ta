/* A felbontás igazítása a gép erejéhez. A képernyő saját üteméhez képest kihagyott képkockák aránya számít, ez látszik akadásnak.
   Ha a kisebb felbontás nem gyorsít (a lap a háttérben fut, takarékos mód 30 kép/mp-cel, vagy nem a rajzolás a szűk keresztmetszet), visszaáll az eredeti élesség.
   s: a felbontás szorzója; bad: a gép ehhez a kidolgozottsághoz gyenge, a következő pályán egy fokkal egyszerűbb jön */
export class Pace {
  constructor() { this.reset(); }
  reset() { this.s = 1; this.lo = this.hi = 0; this.bad = 0; this.a = []; this.hz = 0; this.cap = 9; this.ct = -1e9; this.up = -1e9; this.wait = 20; this.ref = null; this.lock = -1e9; this.lk = 120; this.js = 0; this.ms = 0; }
  clear() { this.a = []; }
  /* raw: két képkocka közti idő (ms), t: eltelt idő (s), js: a számítás ideje a képkockában (ms) */
  tick(raw, t, js) {
    if (raw > 120 || raw <= 1) return; if (js >= 0) this.js += (js - this.js) * .06; const a = this.a; a.push(raw); if (a.length < 90) return; const q = [...a].sort((x, y) => x - y), ms = this.ms = q[45]; this.a = [];
    /* a kijelző üteme: a leggyorsabb képkockák ideje (60, 90, 120 Hz) */ this.hz = Math.min(this.hz || 20.5, Math.max(7.5, q[9])); const hz = this.hz, base = hz > 13 ? hz : ms < 13 ? hz : 16.7, miss = a.filter((x) => x > base * 1.55).length / a.length, poor = miss > .05 || ms > base * 1.3;
    if (poor) { this.lo++; this.hi = 0; } else if (miss < .012) { this.hi++; this.lo = 0; } else this.lo = 0; if (t < this.lock) return;
    if (poor && this.ref && this.s <= .68 && this.lo >= 2 && ms > this.ref.ms * .9 && miss > this.ref.miss * .75) { this.s = this.ref.s; this.ref = null; this.lock = t + this.lk; this.lk = Math.min(3600, this.lk * 5); this.lo = 0; this.cap = 9; if (this.js > ms * .5 || ms > 42) this.bad = 1; return; }
    if (this.lo >= 4 && this.s <= .6) this.bad = 1;
    if (this.lo >= (this.s < 1 ? 2 : 1) && this.s > .58) { if (!this.ref) this.ref = { ms, miss, s: this.s }; if (t - this.up < 12) this.wait = Math.min(900, this.wait * 3); this.cap = this.s * .99; this.ct = t; this.s = Math.max(.56, this.s * (miss > .3 ? .8 : .9)); this.lo = 0; }
    else if (this.hi >= 4 && this.s < 1) { const n = Math.min(1, this.s * 1.15); if (n < this.cap || t - this.ct > this.wait) { if (n >= this.cap) this.cap = 9; this.s = n; this.up = t; this.hi = 0; if (n === 1) this.ref = null; } }
  }
}
