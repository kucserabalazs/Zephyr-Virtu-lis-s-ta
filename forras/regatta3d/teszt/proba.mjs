/* gépi próba: node teszt/proba.mjs [hány futam/pálya] [szint: v|sz] [hajók] */
import { PLACES } from "../src/courses.js"; import { Race } from "../src/sim.js";
const K = +(process.argv[2] || 2), LV = process.argv[3] || "v", N = +(process.argv[4] || 12), only = process.argv[5]; const tot = { dnf: 0, col: 0, foul: 0, ocs: 0, mk: 0, rc: 0, races: 0, pend: 0 }; const rules = {}; let hib = 0; let t0 = Date.now();
for (const P of PLACES) { if (only != null && only !== "" && P.i !== +only) continue; const T1 = [], Tn = []; let s = { col: 0, foul: 0, mk: 0, rc: 0, ocs: 0, dnf: 0, fin: 0 };
  for (let k = 0; k < K; k++) {
    const boats = Array.from({ length: N }, (_, i) => ({ n: "B" + i, sk: .84 + .16 * (i / (N - 1)), spd: .93 + .065 * (i / (N - 1)) })); const S = new Race({ place: P, level: LV, boats, seed: 11 + k * 7 });
    const dt = k % 2 ? 1 / 30 : 1 / 60; let g = 0; while (!S.over && S.t < 620) { S.step(dt, null); for (const e of S.ev) { if (e.k === "bump") { s.col++; } if (e.k === "foul") { s.foul++; const q = e.rule + (e.why === 'ütközés' ? 'ü' : e.why === 'kitérés' ? 'k' : ''); rules[q] = (rules[q] || 0) + 1; } if (e.k === "markHit") s.mk++; if (e.k === "rcHit") s.rc++; if (e.k === "ocs") s.ocs++; if (e.k === "finPen") tot.pend++; } S.ev.length = 0; }
    const dn = S.boats.filter((b) => !b.fin); s.dnf += dn.length; for (const b of dn.slice(0, 2)) if (hib++ < 12) console.log("   NEM ÉRT BE", P.n, "seed", 11 + k * 7, "hajó", b.i, "szakasz", b.leg, "st", b.st, "poz", b.x.toFixed(0), b.z.toFixed(0), "pen", b.pen, "ocs", b.ocs, "start", b.started, "v", b.v.toFixed(1), "twa", (b.twa * 57.3).toFixed(0));
    const f = S.boats.filter((b) => b.fin).map((b) => b.finT).sort((a, b) => a - b); T1.push(f[0]); Tn.push(f[f.length - 1]); tot.races++;
  }
  for (const q in s) if (tot[q] != null) tot[q] += s[q]; const av = (a) => (a.reduce((x, y) => x + (y || 0), 0) / a.length).toFixed(0);
  console.log(P.n.padEnd(16), P.ty.padEnd(10), "első", av(T1), "utolsó", av(Tn), "| összeérés/futam", (s.col / K).toFixed(1), "szabálytalanság", (s.foul / K).toFixed(1), "bója", (s.mk / K).toFixed(1), "zsűri", s.rc, "korai", s.ocs, "nem ért be", s.dnf);
}
console.log(JSON.stringify(tot), "szabályok:", JSON.stringify(rules), ((Date.now() - t0) / 1000).toFixed(1) + " s");
