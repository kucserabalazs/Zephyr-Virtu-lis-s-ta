/* ==========================================================================
   VITORLÁS-REGATTA – betöltő (2026-12-23, Balázs kérése: sokkal szebb, használhatóbb regatta)
   Az új, valódi 3D-s játék programja: regatta3d.js (forrása: forras/regatta3d/, képei: img/regatta3d/).
   Csak akkor töltődik le, amikor valaki elindítja a játékot. Olyan régi készüléken, amelyik nem tud
   3D-t rajzolni (nincs WebGL2), a korábbi, síkban rajzolt regatta indul (regatta2d.js, képei: img/regatta/).
   ========================================================================== */
(function () {
  const VER = "20261224c";
  const tud3D = () => { try { return !!(window.WebGL2RenderingContext && document.createElement("canvas").getContext("webgl2")); } catch (e) { return false; } };
  const betolt = (u) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = u + "?v=" + VER; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(u)); }; document.head.appendChild(s); });
  function ZRegatta(env) {
    const host = document.querySelector(".gm-wrap"), T = (s) => { try { return ZI18N.t(s); } catch (e) { return s; } }; let g = null, regi = null, vege = false;
    const p = innerHeight > innerWidth, w = document.createElement("div"); w.setAttribute("data-noi18n", ""); w.style.cssText = `position:absolute;inset:0;z-index:1;background:#0b2f5e center/cover url('${env.src("img/regatta/kezdo_" + (p ? "a" : "f") + ".webp")}');display:flex;align-items:flex-end;justify-content:center;padding-bottom:calc(60px + env(safe-area-inset-bottom,0px));font:800 20px Manrope,Arial,sans-serif;color:#fff;text-shadow:0 2px 6px #000`;
    const uz = (t) => { w.textContent = t; }; uz(T("Betöltés…")); host.insertBefore(w, host.querySelector(".gm-hd")); const hd = host.querySelector(".gm-hd"), zi = hd.style.zIndex; hd.style.zIndex = 6;
    (async () => {
      try {
        if (tud3D()) { if (!window.ZRegatta3D) { try { await betolt("regatta3d.js"); } catch (e) { await betolt("regatta3d.js"); } } if (window.ZI18N && ZI18N.kesz) await Promise.race([ZI18N.kesz, new Promise((k) => setTimeout(k, 8000))]); if (window.ZRegatta3D.nyelv) await window.ZRegatta3D.nyelv(env); if (vege) return; g = window.ZRegatta3D(env, host); w.remove(); }
        else { if (!window.ZRegatta2D) { await betolt("regatta2d.js"); window.ZRegatta2D = window.ZRegatta; window.ZRegatta = ZRegatta; } if (vege) return; regi = window.ZRegatta2D(env); w.remove(); }
      } catch (e) { console.warn(e); uz(T("Nem sikerült betölteni. Ellenőrizd az internetkapcsolatot, és indítsd újra a játékot!")); }
    })();
    const r = (n) => (...a) => regi && regi[n] && regi[n](...a);
    return {
      title: "Vitorlás-regatta", help: "", step(dt, now) { if (g) g.step(dt, now); else if (regi) regi.step(dt, now); }, draw(c, W, H, t) { if (g) g.draw(); else if (regi) regi.draw(c, W, H, t); }, key(k, le) { if (g) g.key(k, le); else if (regi && regi.key) regi.key(k, le); },
      down: r("down"), move: r("move"), up: r("up"), cancel: r("cancel"), wheel: r("wheel"),
      close() { vege = true; hd.style.zIndex = zi; w.remove(); if (g) g.close(); if (regi && regi.close) regi.close(); g = regi = null; }
    };
  }
  window.ZRegatta = ZRegatta;
})();
