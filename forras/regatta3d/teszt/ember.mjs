/* Kipróbálás „emberi” kormányzással: csak azt látja, amit a képernyő mutat (a zöld ív iránya), fél másodpercenként dönt, és csak a két nyilat nyomja.
   node teszt/ember.mjs <szint v|sz> <hajók> [pálya] [mag] */
import { PLACES } from "../src/courses.js";
import { Race, UA } from "../src/sim.js";
import { angd, clamp, R, lerp, fmtT } from "../src/util.js";
const [lv = "sz", nb = 12, ci = -1, seeds = 1] = process.argv.slice(2); const N = +nb; let sum = [], bad = 0;
for (const P of PLACES) { if (+ci >= 0 && P.i !== +ci) continue; for (let sd = 1; sd <= +seeds; sd++) {
  const sk = lv === "v" ? [.88, 1, .955, 1.0] : [.82, .96, .935, .995], boats = [...Array(N).keys()].map((i) => { const u = i ? ((i * 7 + sd * 3) % (N - 1)) / Math.max(1, N - 2) : 0; return { n: "h" + i, me: i === 0, look: {}, sk: i ? lerp(sk[0], sk[1], u) : .95, spd: i ? lerp(sk[2], sk[3], u) : 1 }; });
  const S = new Race({ place: P, level: lv, boats, seed: sd * 17 + P.i, prep: lv === "v" ? 34 : 28 }), b = S.me; let tm = 0, r = 0, spin = 0, n = 0, fouls = {}, wait = 0;
  while (!b.fin && S.t < 900 && n < 40000) { n++; tm -= 1 / 30; if (tm <= 0) { tm = .35 + Math.random() * .25; if (b.pen && S.t > 0) { if (!spin) { spin = Math.abs(b.twa) < 95 * R ? (b.twa > 0 ? -1 : 1) : (b.twa > 0 ? 1 : -1); b.acc = 0; } b.spin = spin; r = spin; } else { spin = 0; b.spin = 0; const q = S.nav(b); let e = angd(q.rec - b.h); if (!b.started && !b.ocs) { /* rajt előtt: a vonal mögött marad, ha túl közel jár, elfordul */ const d = -S.lineV(b, 4), tt = d / Math.max(1.5, b.v); if (S.t < 0 && tt < -S.t - 1) { S._ease = 1; } else S._ease = 0; } else S._ease = 0; r = Math.abs(e) < 5 * R ? 0 : Math.sign(e) * (Math.abs(e) > 20 * R ? 1 : .55); } } S.step(1 / 30, { rud: r, ease: S._ease || 0, spin: null }); for (const e of S.ev) if (e.k === "foul" && e.off === b) fouls[e.rule] = (fouls[e.rule] || 0) + 1; S.ev.length = 0; }
  const ok = !!b.fin; if (!ok) bad++; sum.push(ok ? b.pl : N); console.log(String(P.i + 1).padStart(2), P.n.padEnd(16), P.ty.padEnd(10), ok ? `${b.pl}. hely  ${fmtT(b.finT)}` : `NEM ÉRT BE (szakasz ${b.leg}/${S.C.route.length}, t=${S.t.toFixed(0)})`, "büntetés:", JSON.stringify(fouls));
} } console.log("átlagos hely:", (sum.reduce((a, b) => a + b, 0) / sum.length).toFixed(1), "nem ért be:", bad);
