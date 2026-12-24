/* Csak az előnézetben (elonezet-seta.py): valódi gépen mért képkockaidők. A lap címe végén #meres-<lakás>, pl. #meres-korvett
   – magától végigkattint néhány átsétálást, megnyitja a 3D alaprajzot, és kiírja a mért számokat. Kattintás a táblára: eltűnik. */
(() => {
  const m = /^#meres-([a-z]+)/.exec(location.hash); if (!m) return; const g = m[1], sor = {
    korvett: ["nappali", "konyha", "eloszoba", "furdo", "eloszoba", "nappali", "halo", "nappali", "terasz"], dingi: ["konyha", "ulosarok", "eloter", "furdo"], fregatt: ["konyha", "nappali", "halo", "erkely-halo"],
    kaloz: ["konyha", "szoba", "asztal", "eloter", "furdo"], schooner: ["konyha", "nappali2", "haloajto", "halo", "haloajto"] }[g]; if (!sor) return;
  const d = document.createElement("pre"); d.style.cssText = "position:fixed;z-index:9999;right:14px;top:150px;margin:0;padding:14px 18px;background:rgba(0,0,0,.82);color:#fff;font:600 15px/1.5 Menlo,monospace;border-radius:12px;white-space:pre;cursor:pointer"; d.onclick = () => d.remove(); document.body.appendChild(d);
  const ki = ["Mérés: " + g + "  (" + innerWidth + "×" + innerHeight + " @" + devicePixelRatio + ")"], ir = (s) => { ki.push(s); d.textContent = ki.join("\n"); }, var_ = (f, ms) => new Promise((ok) => { const t0 = performance.now(); (function st() { if (f() || performance.now() - t0 > ms) return ok(f()); setTimeout(st, 60); })(); }), pihi = (ms) => new Promise((r) => setTimeout(r, ms));
  let T = null, elozo = 0; (function k(t) { if (T) T.push(t - elozo); elozo = t; requestAnimationFrame(k); })(performance.now());
  const stat = (nev, t0) => { const a = T.slice(2); T = null; if (!a.length) return ir(nev + ": nincs képkocka"); const s = [...a].sort((x, y) => x - y), o = a.reduce((x, y) => x + y, 0); ir(nev.padEnd(22) + " " + (1000 * a.length / o).toFixed(0).padStart(3) + " kép/mp · 99%: " + s[Math.floor(s.length * .99)].toFixed(0) + " ms · leghosszabb " + s[s.length - 1].toFixed(0) + " ms · " + ((performance.now() - t0) / 1000).toFixed(1) + " mp"); };
  const hol = () => { const t = document.querySelector('.thumb[aria-current="true"]'); return t && t.dataset.id; };
  addEventListener("load", async () => {
    ir("várakozás a betöltésre…"); await var_(() => document.getElementById("loader").classList.contains("done") && window.ZephyrTer && ZephyrTer.kesz, 60000); await pihi(1500);
    document.getElementById("tab-" + g).click(); await var_(() => (hol() || "").startsWith(g + "-"), 20000); await pihi(3500);
    for (const h of sor) { const id = g + "-" + h, b = document.getElementById("thumb-" + id); if (!b || hol() === id) continue; const t0 = performance.now(), honnan = hol(); T = []; b.click(); await var_(() => hol() === id, 20000); await pihi(150); stat((honnan || "").replace(g + "-", "") + " → " + h, t0); await pihi(2200); }
    const k = document.getElementById("btnMakett"); if (k) { let t0 = performance.now(); T = []; k.click(); await var_(() => window.ZephyrMakett && ZephyrMakett.nyitva && document.querySelector(".mk.kint"), 20000); stat("3D alaprajz nyitása", t0); await pihi(300); t0 = performance.now(); T = []; await pihi(2500); stat("3D alaprajz forgás", t0); t0 = performance.now(); T = []; document.querySelector('[data-m="zar"]').click(); await var_(() => !ZephyrMakett.nyitva, 20000); stat("vissza a szobába", t0); }
    ir("KÉSZ");
  });
})();
