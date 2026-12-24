/* 3D MAKETT – Zephyr Apartmanház, virtuális séta (2026-12-23)
   A lakás kicsinyített, körbeforgatható mása: a falak és a padló a mért alaprajzból, a bútorok és minden szín a 360°-os fotókból
   készült (forras/terjaro/ – makett2.py, makett_ki.py). Csak az első megnyitáskor töltődik be, addig semmit nem lassít.
   • Megnyitáskor a kamera a mostani fotó helyéről emelkedik ki a szobából, bezáráskor oda száll vissza.
   • Húzás: forgatás · görgő / két ujj: nagyítás · két ujj vagy jobb gomb: tolás · koppintás egy helyre vagy a padlóra: belépés.
   Használat: ZephyrMakett.nyit(kapcsolat, lakas) – a kapcsolat függvényeit az index.html adja (makettKapcs). */
(() => {
  "use strict";
  const Z = window.ZephyrMakett = { nyitva: false };
  const ALAP = "makett/", PI = Math.PI, FOV = 34;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lag = (k) => { k = clamp(k, 0, 1); return k * k * k * (k * (6 * k - 15) + 10); }, ss = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  let K, T, AD = null, D = null, R = null, J, C, gyuruk, arnyek;
  let takarit = 0, lak = "", X = null, ut = null, raf = 0, elozo = 0, piszok = true, zarul = false, nyito = null;
  const tar = new Map();                     /* a már betöltött makettek (legfeljebb 2) */
  const N = { a: 0, e: 1, d: 10, A: 0, E: .92, G: 10, va: 0, ve: 0, magatol: false, felul: false, max: 20 };   /* nézet: a, e, d a mostani, A, E, G a kívánt */
  let c, cc;                                 /* a forgatás középpontja: mostani és kívánt */

  const CSS = `
.mk { position: fixed; inset: 0; z-index: 80; color: #fff; font-family: Inter, system-ui, sans-serif; overflow: hidden; -webkit-user-select: none; user-select: none; }
.mk[hidden] { display: none; }
.mk-h { position: absolute; inset: 0; opacity: 0; background: radial-gradient(120% 90% at 50% 38%, #24466b 0%, #12304f 46%, #07182C 100%); }
.mk-v { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; display: block; touch-action: none; cursor: grab; outline: none; }
.mk-v.fog { cursor: grabbing; } .mk-v.jel { cursor: pointer; }
.mk-u { position: absolute; inset: 0; opacity: 0; transition: opacity .3s; pointer-events: none; } .mk.kint .mk-u { opacity: 1; } .mk.kint .mk-u button { pointer-events: auto; }
.mk button { all: unset; box-sizing: border-box; cursor: pointer; -webkit-tap-highlight-color: transparent; } .mk button:focus-visible { outline: 3px solid #9fdcff; outline-offset: 2px; }
.mk-c { position: absolute; left: 0; top: 0; }
.mk .mk-c button { position: absolute; left: 0; top: 0; white-space: nowrap; padding: 8px 13px 8px 11px; border-radius: 99px; background: rgba(7,24,44,.86); border: 1.5px solid rgba(228,187,99,.75); font-size: 14.5px; font-weight: 650; line-height: 1; box-shadow: 0 5px 16px rgba(0,0,0,.4); will-change: transform; transition: background .15s, opacity .2s; }
.mk .mk-c button::after { content: ""; position: absolute; left: 50%; bottom: -7px; width: 10px; height: 10px; transform: translateX(-50%) rotate(45deg); background: inherit; border: solid rgba(228,187,99,.75); border-width: 0 1.5px 1.5px 0; }
.mk .mk-c button:hover, .mk .mk-c button.jel { background: #D4A13A; color: #07182C; } .mk .mk-c button.itt { background: #e2483d; border-color: #fff; color: #fff; } .mk .mk-c button.itt::after { border-color: #fff; } .mk .mk-c button.el { opacity: 0; pointer-events: none !important; }
.mk-f { position: absolute; left: 0; right: 0; top: 0; display: flex; align-items: center; gap: 12px; padding: calc(16px + env(safe-area-inset-top, 0px)) calc(20px + env(safe-area-inset-right, 0px)) 16px calc(22px + env(safe-area-inset-left, 0px)); }
.mk-n { margin: 0 auto 0 0; display: flex; align-items: baseline; gap: 12px; text-shadow: 0 2px 10px rgba(0,0,0,.45); } .mk-n b { font: 800 34px/1 "Big Shoulders Display", "Arial Narrow", sans-serif; letter-spacing: .01em; } .mk-n span { font-size: 16px; font-weight: 600; color: #E4BB63; }
.mk .mk-g { display: inline-flex; align-items: center; gap: 9px; min-height: 46px; padding: 0 17px 0 14px; border-radius: 13px; font-size: 15.5px; font-weight: 650; background: rgba(7,24,44,.72); border: 1px solid rgba(221,232,242,.3); }
.mk-g svg { width: 21px; height: 21px; fill: none; stroke: currentColor; stroke-width: 2.1; stroke-linecap: round; stroke-linejoin: round; flex: none; } .mk .mk-g:hover { border-color: #E4BB63; } .mk .mk-g[aria-pressed="true"] { background: #fff; color: #07182C; } .mk .mk-g.fo { background: linear-gradient(180deg, #E8C26C, #D4A13A); color: #07182C; border-color: transparent; }
.mk-a { position: absolute; left: 0; right: 0; bottom: calc(18px + env(safe-area-inset-bottom, 0px)); display: grid; justify-items: center; gap: 14px; padding: 0 12px; }
.mk-s { margin: 0; max-width: 620px; text-align: center; font-size: 15.5px; line-height: 1.4; font-weight: 550; color: #E9F1F8; text-shadow: 0 1px 6px rgba(0,0,0,.65); transition: opacity .5s; } .mk-s.el { opacity: 0; }
.mk-l { display: flex; gap: 6px; padding: 5px; border-radius: 17px; background: rgba(7,24,44,.72); border: 1px solid rgba(221,232,242,.2); max-width: 100%; box-sizing: border-box; overflow-x: auto; scrollbar-width: none; } .mk-l::-webkit-scrollbar { display: none; }
.mk .mk-l button { flex: none; min-height: 42px; padding: 0 16px; display: inline-flex; align-items: center; border-radius: 12px; font-size: 15.5px; font-weight: 650; color: #DCE8F2; } .mk .mk-l button:hover { background: rgba(255,255,255,.1); } .mk .mk-l button[aria-pressed="true"] { background: #fff; color: #07182C; }
.mk-t { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 13px; padding: 15px 22px; border-radius: 16px; background: rgba(7,24,44,.9); border: 1px solid rgba(228,187,99,.5); font-size: 16.5px; font-weight: 650; opacity: 0; transition: opacity .2s .15s; pointer-events: none; } .mk.tolt .mk-t { opacity: 1; }
.mk-t i { width: 22px; height: 22px; border-radius: 50%; border: 3px solid rgba(228,187,99,.3); border-top-color: #E4BB63; animation: mkForog .8s linear infinite; } @keyframes mkForog { to { transform: rotate(1turn); } }
@media (max-width: 700px) { .mk-n { flex-direction: column; gap: 3px; } .mk-n b { font-size: 31px; } .mk-f { padding-left: calc(16px + env(safe-area-inset-left, 0px)); padding-right: calc(12px + env(safe-area-inset-right, 0px)); gap: 8px; } .mk .mk-g { min-height: 50px; } .mk .mk-g[data-m="felul"] span { display: none; } .mk .mk-g[data-m="felul"] { padding: 0 14px; } .mk-s { font-size: 16.5px; } .mk .mk-l button { min-height: 46px; font-size: 16.5px; padding: 0 15px; } .mk .mk-c button { font-size: 15.5px; padding: 9px 14px 9px 12px; } }
@media (prefers-reduced-motion: reduce) { .mk-t i { animation-duration: 2.4s; } }`;

  /* ---------- felület ---------- */
  function epit() {
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    const el = document.createElement("div"); el.className = "mk"; el.id = "makett"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", K.t("3D alaprajz"));
    el.innerHTML = `<div class="mk-h"></div><canvas class="mk-v" tabindex="0"></canvas>
      <div class="mk-u"><div class="mk-c"></div>
        <div class="mk-f"><p class="mk-n"><b></b><span>${K.t("3D alaprajz")}</span></p>
          <button type="button" class="mk-g" data-m="felul" aria-pressed="false" title="${K.t("Felülnézet")}" aria-label="${K.t("Felülnézet")}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 13h8M12 4v16M12 10h8"/></svg><span>${K.t("Felülnézet")}</span></button>
          <button type="button" class="mk-g fo" data-m="zar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg><span>${K.t("Vissza a sétába")}</span></button></div>
        <div class="mk-a"><p class="mk-s">${K.t("Forgasd körbe, nagyíts bele, és koppints arra a helyre, ahová be szeretnél lépni.")}</p><div class="mk-l" role="group" aria-label="${K.t("Apartmanok")}"></div></div></div>
      <div class="mk-t" role="status"><i></i><span>${K.t("A 3D alaprajz betöltése…")}</span></div>`;
    const q = (s) => el.querySelector(s); D = { el, hatter: q(".mk-h"), cv: q(".mk-v"), cimke: q(".mk-c"), nev: q(".mk-n b"), sug: q(".mk-s"), lakasok: q(".mk-l"), felul: q('[data-m="felul"]') };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.m === "zar") zar(); else if (b.dataset.m === "felul") felul(!N.felul); else if (b.dataset.id) belep(b.dataset.id); else if (b.dataset.g && b.dataset.g !== lak) masik(b.dataset.g);
    });
    el.addEventListener("keydown", (e) => {
      e.stopPropagation(); if (zarul) return; const l = e.shiftKey ? .35 : .14;
      if (e.key === "Escape") { e.preventDefault(); zar(); }
      else if (e.key === "ArrowLeft") { mozdul(); N.A -= l; } else if (e.key === "ArrowRight") { mozdul(); N.A += l; } else if (e.key === "ArrowUp") { mozdul(); N.E = clamp(N.E + l * .7, .3, 1.553); } else if (e.key === "ArrowDown") { mozdul(); N.E = clamp(N.E - l * .7, .3, 1.553); }
      else if (e.key === "+" || e.key === "=") nagyit(.86); else if (e.key === "-") nagyit(1.16);
      else if (e.key === "Tab") { const g = [...el.querySelectorAll("button:not(.el)")], i = g.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === g.length - 1) { e.preventDefault(); g[e.shiftKey ? g.length - 1 : 0].focus(); } }
    });
    document.body.appendChild(el); mozgat(D.cv);
    /* a rajzoló: külön vászon a séta fölött, átlátszó háttérrel, hogy a fotóból folyamatosan válhasson át */
    c = new T.Vector3(); cc = new T.Vector3();
    R = new T.WebGLRenderer({ canvas: D.cv, antialias: true, alpha: true, powerPreference: "high-performance" }); R.setClearColor(0, 0); J = new T.Scene(); C = new T.PerspectiveCamera(FOV, 1, .04, 80);
    const kep = (m, f) => { const v = document.createElement("canvas"); v.width = v.height = m; f(v.getContext("2d"), m); const t = new T.CanvasTexture(v); t.colorSpace = T.SRGBColorSpace; return t; };
    arnyek = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-PI / 2), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: kep(256, (g, m) => { const r = g.createRadialGradient(m / 2, m / 2, m * .2, m / 2, m / 2, m / 2); r.addColorStop(0, "rgba(0,8,20,.62)"); r.addColorStop(.55, "rgba(0,8,20,.34)"); r.addColorStop(1, "rgba(0,8,20,0)"); g.fillStyle = r; g.fillRect(0, 0, m, m); }) })); arnyek.position.y = -.04; J.add(arnyek);
    gyuruk = new T.Group(); J.add(gyuruk); gyuruk.kep = kep(128, (g, m) => { g.lineWidth = 11; g.strokeStyle = "rgba(4,16,30,.55)"; g.beginPath(); g.arc(m / 2, m / 2, 50, 0, 7); g.stroke(); g.lineWidth = 7; g.strokeStyle = "#ffffff"; g.beginPath(); g.arc(m / 2, m / 2, 50, 0, 7); g.stroke(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(m / 2, m / 2, 21, 0, 7); g.fill(); });
    const sajat = R; D.cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (R !== sajat) return; if (Z.nyitva) azonnalZar(); eldob(); });
  }
  addEventListener("resize", () => meret());
  /* mindent elenged (grafikus memória elvesztésekor, telefonon pedig bezárás után pár másodperccel) – a következő megnyitás tiszta lappal indul */
  function eldob() { const r = R; clearTimeout(takarit); tar.forEach((p) => p.then((x) => x.cs.elveszt()).catch(() => {})); tar.clear(); X = null; lak = ""; if (D) D.el.remove(); D = R = null; if (r) { r.dispose(); r.forceContextLoss(); } }

  function meret() {
    if (!D || D.el.hidden) return; const w = D.el.clientWidth, h = D.el.clientHeight; if (!w || !h) return;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); if (X) { const G0 = N.max; N.max = tavolsag(N.A, N.E) * 1.35; if (!ut) N.G = clamp(N.G * N.max / (G0 || N.max), 2, N.max); } piszok = true;
  }

  /* ---------- betöltés ---------- */
  const kepTolt = (u) => new Promise((ok, nem) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = nem; i.src = u; });
  Z.vane = async (g) => { if (!AD) { const r = await fetch(ALAP + "makett.json?v=" + (Z.v || 0)); if (!r.ok) throw 0; AD = await r.json(); } return !!AD.l[g]; };
  /* előtöltés a böngésző gyorsítótárába, alacsony elsőbbséggel (index.html hívja, ha a vendég már egy ideje a lakásban van) */
  Z.elotolt = async (g) => { try { if (await Z.vane(g)) [".bin", "-f.webp", "-b.webp"].forEach((v) => fetch(ALAP + g + v + "?v=" + Z.v, { priority: "low" }).then((r) => r.blob()).catch(() => {})); } catch (e) {} };
  function tolt(g) {
    if (tar.has(g)) { const p = tar.get(g); tar.delete(g); tar.set(g, p); return p; }
    const p = (async () => {
      if (!await Z.vane(g)) throw new Error("nincs makett"); const L = AD.l[g], v = "?v=" + Z.v;
      const [bin, ib, iF] = await Promise.all([fetch(ALAP + g + ".bin" + v).then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); }), kepTolt(ALAP + g + "-b.webp" + v), kepTolt(ALAP + g + "-f.webp" + v)]);
      const tex = (i) => { const t = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; };
      const cs = new T.Group(), H = L.h, geo = (e) => { const x = new T.BufferGeometry(); x.setAttribute("position", new T.BufferAttribute(new Int16Array(bin, e.p, e.v * 3), 3, true)); if (e.u != null) x.setAttribute("uv", new T.BufferAttribute(new Uint16Array(bin, e.u, e.v * 2), 2, true)); x.setIndex(new T.BufferAttribute(new Uint16Array(bin, e.f, e.i), 1)); return x; };
      const lap = (k, o) => { const m = new T.Mesh(geo(H[k]), new T.MeshBasicMaterial({ toneMapped: false, ...o })); m.scale.setScalar(L.s); cs.add(m); return m; };
      const tb = tex(ib), tf = tex(iF); lap("f", { map: tf }); lap("b", { map: tb }); lap("t", { color: "#f3eee4", side: T.DoubleSide }); if (H.a) lap("a", { color: "#cfc6b8", side: T.DoubleSide });
      cs.elveszt = () => { cs.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); tb.dispose(); tf.dispose(); };
      return { L, cs, tex: [tb, tf], g };
    })();
    p.catch(() => tar.delete(g)); tar.set(g, p);
    for (const [k, r] of [...tar]) { if (tar.size <= 2) break; if (k === g || k === lak) continue; tar.delete(k); r.then((x) => x.cs.elveszt()).catch(() => {}); }
    return p;
  }
  /* a kész lakás kitétele az asztalra */
  function felrak(x) {
    if (X) J.remove(X.cs); X = x; lak = x.g; J.add(x.cs); x.tex.forEach((t) => R.initTexture(t));
    const [dx, dz] = x.L.d; arnyek.scale.set(dx * 3.1, 1, dz * 3.1); D.nev.textContent = K.lakasNev(lak);
    D.lakasok.textContent = ""; K.lakasok().filter((g) => AD.l[g]).forEach((g) => { const b = document.createElement("button"); b.type = "button"; b.dataset.g = g; b.textContent = K.lakasNev(g); b.setAttribute("aria-pressed", g === lak); D.lakasok.appendChild(b); });
    { const b = D.lakasok.querySelector('[aria-pressed="true"]'); if (b) D.lakasok.scrollLeft = b.offsetLeft - (D.lakasok.clientWidth - b.offsetWidth) / 2; }   /* keskeny telefonon a kiválasztott lakás gombja középre kerül */
    /* helyek: gyűrű a padlón, felirat fölötte (jel: ha a hely arról kapta a nevét, amit mutat – ágy, konyha –, a felirat oda kerül; a mostani helyé mindig a gyűrű
       fölé); az azonos nevűekből csak az első kap feliratot */
    D.cimke.textContent = ""; gyuruk.children.forEach((m) => m.material.dispose()); gyuruk.clear(); const volt = new Set(), itt = K.itt(); x.hely = Object.keys(x.L.hely).filter(K.lathato).map((id) => {
      const h = x.L.hely[id], n = K.nev(id), y = Math.max(.02, h[1] - 1.62), m = new T.Mesh(gyuruk.lap || (gyuruk.lap = new T.PlaneGeometry(.42, .42).rotateX(-PI / 2)), new T.MeshBasicMaterial({ map: gyuruk.kep, transparent: true, depthWrite: false, toneMapped: false, color: id === itt ? "#ff6a5e" : "#ffe2a0" }));
      m.position.set(h[0], y, h[2]); m.renderOrder = 2; gyuruk.add(m); const o = { id, p: new T.Vector3(h[0], h[1], h[2]), q: new T.Quaternion(h[3], h[4], h[5], h[6]), jel: id !== itt && x.L.jel && x.L.jel[id] ? new T.Vector3(...x.L.jel[id]) : new T.Vector3(h[0], y + .03, h[2]), m, b: null };
      if (!volt.has(n) || id === itt) { volt.add(n); const b = document.createElement("button"); b.type = "button"; b.dataset.id = id; b.textContent = n; if (id === itt) { b.className = "itt"; b.setAttribute("aria-label", `${n} – ${K.t("itt vagy")}`); } b.addEventListener("pointerenter", () => kijelol(o)); b.addEventListener("pointerleave", () => kijelol(null)); D.cimke.appendChild(b); o.b = b; o.w = 0; }
      return o;
    });
    piszok = true;
  }
  let kij = null; function kijelol(o) { if (kij === o) return; if (kij) { kij.m.scale.setScalar(1); if (kij.b) kij.b.classList.remove("jel"); } kij = o; if (o) { o.m.scale.setScalar(1.45); if (o.b) o.b.classList.add("jel"); } piszok = true; }

  /* ---------- nézet ---------- */
  /* akkora távolság, hogy a lakás minden sarka beleférjen a képbe (a felső és alsó sávot kihagyva) */
  function tavolsag(a, e) {
    const [dx, dz, y] = X.L.d, ty = Math.tan(FOV * PI / 360), tx = ty * C.aspect, h = D.el.clientHeight || 800, my = clamp(1 - 150 / h, .64, .92), mx = .95, f = [-Math.cos(e) * Math.cos(a), -Math.sin(e), -Math.cos(e) * Math.sin(a)], r = [Math.sin(a), 0, -Math.cos(a)], u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]]; let d = 0;
    for (const x of [-dx, dx]) for (const q of [0, y]) for (const z of [-dz, dz]) { const v = [x, q - .6, z], p = (b) => v[0] * b[0] + v[1] * b[1] + v[2] * b[2]; d = Math.max(d, Math.abs(p(r)) / (tx * mx) - p(f), Math.abs(p(u)) / (ty * my) - p(f)); }
    return d;
  }
  const allas = (a, e, d, k, p, q) => { p.set(k.x + d * Math.cos(e) * Math.cos(a), k.y + d * Math.sin(e), k.z + d * Math.cos(e) * Math.sin(a)); if (q) q.setFromRotationMatrix(new T.Matrix4().lookAt(p, k, new T.Vector3(0, 1, 0))); return p; };
  function mozdul() { N.magatol = false; if (N.va || N.ve) N.va = N.ve = 0; D.sug.classList.add("el"); }
  function nagyit(k, x, y) {
    mozdul(); const G = clamp(N.G * k, 1.9, N.max);
    if (x != null && k < 1) { const p = padlo(x, y); if (p) cc.lerp(p.setY(.4), (1 - G / N.G) * .9); } else if (k > 1) cc.lerp(new T.Vector3(0, .6, 0), clamp((G / N.G - 1) * .8, 0, 1));
    N.G = G; korlat();
  }
  const korlat = () => { const [dx, dz] = X.L.d; cc.x = clamp(cc.x, -dx, dx); cc.z = clamp(cc.z, -dz, dz); };
  function felul(be) { mozdul(); N.felul = be; D.felul.setAttribute("aria-pressed", be); if (be) { N.A = Math.round(N.A / (PI / 2)) * PI / 2; N.E = 1.553; } else N.E = .92; cc.set(0, .6, 0); N.max = tavolsag(N.A, N.E) * 1.35; N.G = tavolsag(N.A, N.E); }
  const sugar = (x, y) => { const r = D.cv.getBoundingClientRect(), s = new T.Raycaster(); s.setFromCamera(new T.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), C); return s; };
  const padlo = (x, y) => { const p = new T.Vector3(); return sugar(x, y).ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), p) ? p : null; };
  const benne = (P, x, z) => { let b = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) b = !b; return b; };
  /* melyik hely tartozik a képernyő egy pontjához: ugyanabban a szobában a legközelebbi */
  function helyIde(x, y) {
    const s = sugar(x, y), t = s.intersectObject(X.cs.children[0], false).concat(s.intersectObject(X.cs.children[1], false)).sort((a, b) => a.distance - b.distance)[0]; if (!t) return null; const p = t.point, sz = Object.values(X.L.szoba).find((P) => benne(P, p.x, p.z));
    const jo = X.hely.filter((h) => !sz || benne(sz, h.p.x, h.p.z)), L = jo.length ? jo : X.hely; let b = null, bd = 1e9; for (const h of L) { const d = Math.hypot(h.p.x - p.x, h.p.z - p.z); if (d < bd) { bd = d; b = h; } } helyIde.p = p; return b;
  }

  function mozgat(cv) {
    const u = new Map(); let f = null, cs = null; const ket = () => { const [a, b] = [...u.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
    const tol = (dx, dy) => { const k = 2 * Math.tan(FOV * PI / 360) * N.d / (cv.clientHeight || 800), s = Math.sin(N.a), o = Math.cos(N.a); cc.x += (-dx * s - dy * o / Math.max(.45, Math.sin(N.e))) * k; cc.z += (dx * o - dy * s / Math.max(.45, Math.sin(N.e))) * k; korlat(); };
    cv.addEventListener("contextmenu", (e) => e.preventDefault());
    cv.addEventListener("pointerdown", (e) => { if (ut || zarul) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} u.set(e.pointerId, { x: e.clientX, y: e.clientY }); N.va = N.ve = 0; f = u.size === 1 ? { x: e.clientX, y: e.clientY, huz: false, tol: e.button === 2 || e.button === 1 || e.shiftKey, m: performance.now() } : null; cs = u.size === 2 ? ket() : null; });
    cv.addEventListener("pointermove", (e) => {
      const p = u.get(e.pointerId); if (!p) { if (e.pointerType === "mouse" && !ut && !zarul && X) { const h = helyIde(e.clientX, e.clientY); kijelol(h); cv.classList.toggle("jel", !!h); } return; }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (ut || zarul) return;
      if (u.size === 2 && cs) { const k = ket(); mozdul(); N.G = clamp(N.G * cs.d / k.d, 1.9, N.max); tol(k.x - cs.x, k.y - cs.y); cs = k; return; }
      if (!f) return; if (!f.huz && Math.hypot(e.clientX - f.x, e.clientY - f.y) < 6) return; if (!f.huz) { f.huz = true; mozdul(); kijelol(null); cv.classList.add("fog"); }
      if (f.tol) { tol(dx, dy); return; }
      const most = performance.now(), dt = Math.max(5, most - f.m) / 1000; f.m = most; const ja = dx * .0062, je = dy * .0052; N.A += ja; N.E = clamp(N.E + je, .3, 1.553); const s = Math.min(1, dt * 20); N.va += (ja / dt - N.va) * s; N.ve += (je / dt - N.ve) * s; if (N.felul && N.E < 1.4) { N.felul = false; D.felul.setAttribute("aria-pressed", false); }
    });
    const fel = (e) => {
      if (!u.delete(e.pointerId)) return; cv.classList.remove("fog"); cs = null; if (u.size) { f = null; return; } const g = f; f = null; if (!g) return;
      if (!g.huz) { N.va = N.ve = 0; if (e.type === "pointerup" && !g.tol && !ut && !zarul) { const h = helyIde(e.clientX, e.clientY); if (h) belep(h.id, false, helyIde.p); } }
      else if (performance.now() - g.m > 80 || K.nyugodt()) N.va = N.ve = 0; else { N.va = clamp(N.va, -4, 4); N.ve = clamp(N.ve, -2, 2); }
    };
    cv.addEventListener("pointerup", fel); cv.addEventListener("pointercancel", fel); cv.addEventListener("pointerleave", (e) => { if (!u.size) { kijelol(null); cv.classList.remove("jel"); } });
    cv.addEventListener("wheel", (e) => { e.preventDefault(); if (!ut && !zarul) nagyit(Math.exp((e.deltaMode ? e.deltaY * 30 : e.deltaY) * .0012), e.clientX, e.clientY); }, { passive: false });
  }

  /* ---------- rajzolás ---------- */
  function cimkek() {
    if (!X || !D.el.classList.contains("kint")) return; const w = D.cv.clientWidth, h = D.cv.clientHeight, v = new T.Vector3(), fogl = [];
    const L = X.hely.filter((o) => o.b).map((o) => { v.copy(o.jel).project(C); return { o, x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h, z: v.z, r: o === kij ? 0 : o.b.classList.contains("itt") ? 1 : 2 }; }).sort((a, b) => a.r - b.r || a.z - b.z);
    for (const q of L) {
      const b = q.o.b; if (!q.o.w) { q.o.w = b.offsetWidth; q.o.h = b.offsetHeight; } const x = clamp(q.x - q.o.w / 2, 6, w - q.o.w - 6), y = q.y - q.o.h - 13, u = [x - 3, y - 3, x + q.o.w + 3, y + q.o.h + 3];
      const el = q.z > 1 || y < 64 || y > h - 120 || q.x < -20 || q.x > w + 20 || fogl.some((f) => u[0] < f[2] && u[2] > f[0] && u[1] < f[3] && u[3] > f[1]); b.classList.toggle("el", el); if (el) continue; fogl.push(u); b.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    }
  }
  function kocka(most) {
    raf = 0; if (!Z.nyitva) return; const dt = Math.min(.05, Math.max(0, (most - elozo) / 1000)); elozo = most; let m = piszok;
    if (ut) { const u = ut, k = clamp((most - u.t0) / u.ms, 0, 1); u.lep(k); m = true; if (k >= 1) { if (ut === u) ut = null; u.ok(); } }
    else if (X && !zarul) {
      if (N.magatol) { N.A += dt * .075; m = true; }
      if (N.va || N.ve) { N.A += N.va * dt; N.E = clamp(N.E + N.ve * dt, .3, 1.553); const k = Math.exp(-dt * 4.2); N.va *= k; N.ve *= k; if (Math.hypot(N.va, N.ve) < .015) N.va = N.ve = 0; }
      const s = 1 - Math.exp(-dt * 13), sd = 1 - Math.exp(-dt * 8), da = N.A - N.a, de = N.E - N.e, dd = N.G - N.d;
      if (Math.abs(da) + Math.abs(de) > .0002 || Math.abs(dd) > .002 || c.distanceToSquared(cc) > 1e-6) { N.a += da * s; N.e += de * s; N.d += dd * sd; c.lerp(cc, sd); m = true; } else { N.a = N.A; N.e = N.E; N.d = N.G; c.copy(cc); }
      if (m) allas(N.a, N.e, N.d, c, C.position, C.quaternion);
    }
    if (m) { piszok = false; R.render(J, C); cimkek(); }
    raf = requestAnimationFrame(kocka);
  }
  const fut = (ms, lep) => new Promise((ok) => { ut = { t0: performance.now(), ms, lep, ok }; });
  const atlatszo = (v, h) => { D.cv.style.opacity = v; D.hatter.style.opacity = h; };
  const fovBe = (f) => { C.fov = f; C.updateProjectionMatrix(); };
  /* Repülés a szoba és a madártávlat között. Mindkét végpont „körbeforgatós” állás (középpont, irány, magasság, távolság), ezért a kamera
     végig arra a helyre néz, ahonnan jön vagy ahová tart: kiszálláskor a nyitott tetőn át hátrál felfelé, belépéskor csigavonalban ereszkedik be. */
  const ir = (a, e) => new T.Vector3(Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a)), nezQ = (a, e) => new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(ir(a, e), new T.Vector3(), new T.Vector3(0, 1, 0)));
  /* a fotó kamerája a makett terében; h: hely, q: a kamera állása a fotó saját terében; m: a parányi maradék dőlés, hogy a váltás képpontra pontos legyen */
  function fotobol(h, q, f) { const t = h.q.clone().multiply(q), v = new T.Vector3(0, 0, -1).applyQuaternion(t), a = Math.atan2(-v.z, -v.x), e = Math.asin(clamp(-v.y, -1, 1)); return { c: h.p.clone(), a, e, d: 0, f, m: nezQ(a, e).invert().multiply(t) }; }
  function repul(A, B, ms, kozben) {
    const ki = B.d > A.d, F = ki ? A : B, p = new T.Vector3(), nulla = new T.Quaternion(); let da = B.a - A.a; da -= Math.round(da / (2 * PI)) * 2 * PI;
    return fut(ms, (k) => {
      const l = lag(k), t = ki ? k : 1 - k, tv = lag(t), em = lag(Math.min(1, t * 1.4)), a = A.a + da * (ki ? l : lag(Math.min(1, k * 1.3))), O = ki ? B : A, e = F.e + (O.e - F.e) * em, d = O.d * Math.pow(tv, 1.2);
      p.lerpVectors(F.c, O.c, tv); C.position.copy(ir(a, e)).multiplyScalar(d).add(p); C.quaternion.copy(nezQ(a, e)); if (F.m && t < .4) C.quaternion.multiply(nulla.identity().slerp(F.m, 1 - ss(0, .4, t))); fovBe(F.f + (O.f - F.f) * lag(Math.min(1, t * 1.15))); if (kozben) kozben(k);
    });
  }
  const mostani = () => ({ c: c.clone(), a: N.a, e: N.e, d: N.d, f: FOV });

  /* ---------- nyitás, lakásváltás, belépés, zárás ---------- */
  Z.nyit = async (kapcs, g) => {
    if (Z.nyitva) return false; K = kapcs; T = K.THREE; Z.nyitva = true; clearTimeout(takarit); zarul = false; nyito = document.activeElement;
    try {
      if (!D) epit(); D.el.hidden = false; D.el.classList.remove("kint"); D.el.classList.add("tolt"); atlatszo(0, 0); D.sug.classList.remove("el"); K.szunet(true);
      const x = await tolt(g); if (!Z.nyitva) return false; meret(); felrak(x); meret(); N.felul = false; D.felul.setAttribute("aria-pressed", false);
      const itt = X.hely.find((h) => h.id === K.itt()), kam = K.kamera(); let a = -2.2;
      if (itt) { const f = new T.Vector3(0, 0, -1).applyQuaternion(itt.q.clone().multiply(kam.q)); a = Math.atan2(-f.z, -f.x); }
      Object.assign(N, { A: a, a, E: .92, e: .92, va: 0, ve: 0, magatol: false }); cc.set(0, .6, 0); c.copy(cc); N.max = tavolsag(a, N.E) * 1.35; N.G = N.d = tavolsag(a, N.E);
      if (itt) { C.position.copy(itt.p); C.quaternion.copy(itt.q).multiply(kam.q); fovBe(kam.fov); } else { allas(N.a, N.e, N.d, c, C.position, C.quaternion); fovBe(FOV); }
      R.compile(J, C); R.render(J, C); D.el.classList.remove("tolt"); elozo = performance.now(); raf = requestAnimationFrame(kocka);
      if (itt && !K.nyugodt()) await repul(fotobol(itt, kam.q, kam.fov), mostani(), 2300, (k) => atlatszo(ss(0, .2, k), ss(.06, .34, k)));
      else await fut(450, (k) => atlatszo(lag(k), lag(k)));
      if (!Z.nyitva || zarul) return true; atlatszo(1, 1); allas(N.a, N.e, N.d, c, C.position, C.quaternion); fovBe(FOV); D.el.classList.add("kint"); piszok = true; N.magatol = !K.nyugodt(); D.cv.focus({ preventScroll: true });
      return true;
    } catch (e) { console.warn("makett:", e); azonnalZar(); K.uzenet(K.t("A 3D alaprajzot most nem sikerült betölteni.")); return false; }
  };
  async function masik(g) {
    if (ut || zarul) return; mozdul(); D.el.classList.add("tolt"); let x; try { x = await tolt(g); } catch (e) { D.el.classList.remove("tolt"); K.uzenet(K.t("A 3D alaprajzot most nem sikerült betölteni.")); return; }
    if (!Z.nyitva || zarul) return; D.el.classList.remove("kint"); await fut(220, (k) => { D.cv.style.opacity = 1 - lag(k); }); D.el.classList.remove("tolt"); kijelol(null); felrak(x); cc.set(0, .6, 0); c.copy(cc); N.max = tavolsag(N.A, N.E) * 1.35; N.G = tavolsag(N.A, N.E); N.d = N.G * 1.12; N.a = N.A; N.e = N.E; allas(N.a, N.e, N.d, c, C.position, C.quaternion); R.compile(J, C); D.el.classList.add("kint"); await fut(380, (k) => { D.cv.style.opacity = lag(k); N.d = N.G * (1.12 - .12 * lag(k)); allas(N.a, N.e, N.d, c, C.position, C.quaternion); }); piszok = true;
  }
  /* merre nézzen a belépő: arra, amire koppintott (ha az legalább egy lépésre van a helytől), különben a hely megszokott irányába */
  function irany(h, p) { if (p) { const v = p.clone().sub(h.p); if (Math.hypot(v.x, v.z) > .9) { v.applyQuaternion(h.q.clone().invert()); return Math.atan2(v.z, v.x) / (2 * PI); } } return K.irany(h.id); }
  /* belépés egy helyre: a kamera beszáll a szobába, közben betöltődik a 360°-os fotó, és a makett átadja a helyét neki */
  async function belep(id, vissza, pont) {
    if (zarul || !X) return; const h = X.hely.find((o) => o.id === id); if (!h) return; zarul = true; if (ut) ut = null; N.magatol = false; kijelol(null); D.el.classList.remove("kint");
    const kam = K.kamera(), u = irany(h, pont), th = (.75 - u) * 2 * PI, q = vissza ? kam.q : new T.Quaternion(0, Math.sin(th / 2), 0, Math.cos(th / 2)), f = vissza ? kam.fov : K.fov(), kesz = vissza ? Promise.resolve(null) : K.elotolt(id).catch(() => null);
    const cel = fotobol(h, q, f), nyugodt = K.nyugodt(); if (!nyugodt) await repul(mostani(), cel, 2000);
    const tex = await kesz; if (!vissza) { if (!K.atvesz(id, tex, th)) { azonnalZar(); K.ugrik(id); return; } } K.szunet(false); await new Promise((r) => setTimeout(r, 90));
    await fut(nyugodt ? 200 : 420, (k) => atlatszo(1 - lag(k), 1 - lag(k))); azonnalZar();
  }
  async function zar() {
    if (zarul || !Z.nyitva) return; const itt = X && X.hely.find((h) => h.id === K.itt()); if (itt) return belep(itt.id, true);
    zarul = true; ut = null; D.el.classList.remove("kint"); K.szunet(false); await fut(320, (k) => atlatszo(1 - lag(k), 1 - lag(k))); azonnalZar();
  }
  function azonnalZar() { Z.nyitva = false; zarul = false; if (raf) cancelAnimationFrame(raf); raf = 0; ut = null; if (D) { D.el.hidden = true; D.el.classList.remove("kint", "tolt"); atlatszo(0, 0); } K.szunet(false); if (K.telefon()) takarit = setTimeout(() => { if (!Z.nyitva) eldob(); }, 20000); try { if (nyito && nyito.focus) nyito.focus({ preventScroll: true }); } catch (e) {} }
  Z.zar = () => (Z.nyitva ? zar() : null);
})();
