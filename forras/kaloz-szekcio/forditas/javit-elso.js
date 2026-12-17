/* Az elsősegély-szövegek javítása soronként, mind a 24 nyelven (2026-12-17, ChatGPT-ellenőrzés után).
   Futtatás: node forras/kaloz-szekcio/forditas/javit-elso.js javit.json   – javit.json: {nyelv:{kulcs:szöveg}}; amelyik nyelv nincs benne, az kimarad. Kétszer futtatva sem ront el semmit. */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "../../.."), H = path.join(R, "forras/kaloz-szekcio");
const J = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const sor = (t, i, uj) => { const s = t.split("\n"); if (i >= s.length) throw Error("nincs ilyen sor " + i); s[i] = uj; return s.join("\n"); };
const zart = new Set(["zh", "ja"]);
const hozza = (t, i, uj, ny) => { const s = t.split("\n"); if (s[i].includes(uj)) return t; const k = zart.has(ny) ? "" : " ", p = s[i].indexOf("{OLTO}"); s[i] = p < 0 ? s[i].trimEnd() + k + uj : s[i].slice(0, p).trimEnd() + k + uj + " " + s[i].slice(p); return s.join("\n"); };
const MIT = {
  csonkolas: (t, d, n) => hozza(t, 1, d.csonkolas, n), verzes: (t, d) => sor(t, 4, d.verzes), infarktus: (t, d) => sor(t, 3, d.infarktus), bentrekedt: (t, d) => sor(t, 4, d.bentrekedt),
  tuz: (t, d) => sor(t, 2, d.tuz), olajtuz: (t, d, n) => hozza(t, 3, d.olajtuz, n), kiutottfog: (t, d) => sor(t, 3, d.kiutottfog), eltunt: (t, d) => d.eltunt, krizis: (t, d) => d.krizis,
  vizi: (t, d) => t.includes(d.vizi) ? t : t + "\n" + d.vizi,
  rosszullet: (t, d) => t.includes(d.rosszullet1) ? t : [t.split("\n")[0], d.rosszullet1, d.rosszullet2, d.rosszullet3, d.rosszullet4].join("\n"),
  hoguta: (t, d) => sor(sor(sor(t, 2, d.hoguta2), 3, d.hoguta3), 5, d.hoguta5), csipes: (t, d, n) => hozza(t, 0, d.csipes, n)
};
let db = 0;
const csere = (f, regi, uj) => { if (regi === uj) return; let s = fs.readFileSync(f, "utf8"); const a = JSON.stringify(regi), n = s.split(a).length - 1; if (n !== 1) throw Error(path.basename(f) + ": " + n + " találat: " + a.slice(0, 80)); fs.writeFileSync(f, s.replace(a, () => JSON.stringify(uj))); db++; };
const K = globalThis.ZephyrKapitany = require(path.join(H, "agy.js")); for (const n of ["en", "de"]) require(path.join(H, "nyelvek", n + ".js"));
const REG = { eltunt: 2, vizi: 6, rosszullet: 8, krizis: 9 }, regi = {}; for (const n of ["hu", "en", "de"]) regi[n] = K.NYELV[n].VESZ.slice();
require(path.join(H, "elsosegely.js"));
["hu", "en", "de"].forEach((n, i) => { const d = J[n]; if (!d) return;
  for (const id in MIT) if (id in REG) { const t = regi[n][REG[id]][1]; csere(path.join(H, n === "hu" ? "agy.js" : "nyelvek/" + n + ".js"), t, MIT[id](t, d, n)); }
    else { const e = K.elso.find((x) => x[0] === id), t = e[4 + i * 2]; csere(path.join(H, "elsosegely.js"), t, MIT[id](t, d, n)); } });
for (const n in J) { const f = path.join(R, "weboldal/nyelv/kaloz-" + n + ".json"); if (["hu", "en", "de"].includes(n)) continue; const P = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const id in MIT) { const x = [...P.V, ...P.Su].find((y) => y.id === id); if (!x) throw Error(n + " " + id); const u = MIT[id](x.t, J[n], n); if (u !== x.t) { x.t = u; db++; } } fs.writeFileSync(f, JSON.stringify(P)); }
console.log("módosított szöveg:", db);
