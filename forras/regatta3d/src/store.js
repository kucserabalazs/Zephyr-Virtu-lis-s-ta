/* Mentett adatok ezen a készüléken: név, beállítások, pályacsúcsok, érmek, kupa */
const KEY = "zephyr-regatta3d"; const D0 = { v: 1, name: "", set: { lv: "sz", n: 12, tod: "palya", snd: 1, sv: .7, mus: 0, mv: .5, trk: "zephyr", help: 1, q: "auto", hgt: .30 }, best: {}, med: {}, cup: {}, rec: [], last: 0, runs: 0 };
export class Store {
  constructor() { let d = null; try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} this.d = Object.assign({}, D0, d || {}); const o = this.d.set || {}; this.d.set = Object.assign({}, D0.set, o); if (o.sv == null) { this.d.set.mus = 0; this.d.set.snd = 1; } }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { try { this.d.rec.forEach((r) => delete r.a); localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (x) {} } }
  /* egy befutott futam bejegyzése; vissza: { rekord, helyezés a pálya ranglistáján, új érem } */
  add(r) {
    const d = this.d, k = r.c; const out = {}; const L = d.rec.filter((x) => x.c === k && x.lv === r.lv).sort((a, b) => a.t - b.t); out.rank = L.filter((x) => x.t < r.t).length + 1; out.record = out.rank === 1; d.rec.push(r); const by = {}; d.rec = d.rec.sort((a, b) => a.t - b.t).filter((x) => { const q = x.c + "|" + x.lv; by[q] = (by[q] || 0) + 1; return by[q] <= 10; });
    if (r.pl <= 3 && (!d.med[k] || r.pl < d.med[k])) { d.med[k] = r.pl; out.newMed = true; } if (!d.best[k] || r.t < d.best[k].t) d.best[k] = { t: r.t, pl: r.pl }; d.runs++; this.save(); return out;
  }
  /* kupa: minden pálya utolsó sorrendje számít; pontok helyezés szerint */
  cupAdd(c, order) { this.d.cup[c] = order; this.save(); }
  cupTable(n) { const pt = PTS, s = {}; let k = 0; for (const c in this.d.cup) { k++; this.d.cup[c].forEach((i, p) => { s[i] = (s[i] || 0) + (pt[p] || 0); }); } return { k, rows: Object.entries(s).map(([i, p]) => ({ i: +i, p })).sort((a, b) => b.p - a.p) }; }
}
export const PTS = [25, 20, 16, 13, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1];
