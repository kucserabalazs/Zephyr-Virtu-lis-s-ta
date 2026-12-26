/* Zephyr Apartmanház – online foglalási felület (vendég oldal) – KÖZÖS FÁJL (2026-12-10, 33. pont)
   Ezt az egy fájlt tölti be a kezdőoldal (uj/) és a virtuális séta (virtualis-seta/):
     <script src="../foglalas/zephyr-foglalo.js?v=…"></script>
   A „?v=” a fájl ujjlenyomata – változtatás után frissíteni kell: python3 forras/tools/foglalo_verzio.py
   Használat: ZephyrBooking.open({ apt: "korvett" })
   API: window.ZEPHYR_API; ha nem érhető el, bemutató módban fut. A VR-séta saját térbeli foglalótáblája a ZephyrBooking.vr részt használja. */
(function () {
  "use strict";
  if (window.ZephyrBooking) return;

  /* ---------- dokumentumnéző (házirend, adatkezelési tájékoztató) ----------
     Az oldalon belül, a foglalás fölött nyílik: a „Vissza” gomb, az Esc és a telefon vissza-mozdulata is csak a dokumentumot zárja be,
     a félbehagyott foglalás (kitöltött adatok, kiválasztott napok) változatlanul ott marad alatta. Az oldalak előre elkészített képek
     (<pdf neve>/1.webp …, <pdf neve>/index.json); ha nincsenek, a PDF beágyazva nyílik, mellette „Megnyitás új lapon”. */
  if (!window.ZephyrDoc) window.ZephyrDoc = (function () {
    let dv = null, back = null, pushed = false, ignore = false, zoom = 1, lastFocus = null;
    const isOpen = () => !!(dv && !dv.hidden);
    const e2 = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    function build() {
      dv = document.createElement("div"); dv.className = "zdoc"; dv.hidden = true; dv.setAttribute("role", "dialog"); dv.setAttribute("aria-modal", "true");
      dv.innerHTML = `<header class="zdoc-hd"><button type="button" class="zdoc-back"><b>‹</b> <span>Vissza</span></button><div class="zdoc-t"></div><div class="zdoc-tools"><button type="button" data-z="-1" aria-label="Kicsinyítés">−</button><button type="button" data-z="1" aria-label="Nagyítás">+</button><a class="zdoc-dl" target="_blank" rel="noopener">PDF</a></div></header><div class="zdoc-body" tabindex="-1"><div class="zdoc-pages"></div></div><button type="button" class="zdoc-foot"><b>‹</b> <span>Vissza</span></button>`;
      document.body.appendChild(dv);
      dv.querySelector(".zdoc-back").addEventListener("click", () => close());
      dv.querySelector(".zdoc-foot").addEventListener("click", () => close());
      dv.querySelectorAll("[data-z]").forEach((b) => b.addEventListener("click", () => setZoom(zoom + (+b.dataset.z) * 0.5)));
      dv.querySelector(".zdoc-pages").addEventListener("dblclick", () => setZoom(zoom > 1 ? 1 : 2));
      ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "wheel"].forEach((t) => dv.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
    }
    function setZoom(z) { zoom = Math.max(1, Math.min(3, z)); dv.querySelector(".zdoc-pages").style.width = zoom === 1 ? "" : `${Math.round(Math.min(860, innerWidth - 24) * zoom)}px`; }
    function abs(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }
    async function open(url, title, opts) {
      opts = opts || {};
      if (!dv) build();
      back = typeof opts.back === "function" ? opts.back : null;
      const label = opts.backLabel || (window.ZephyrBooking && ZephyrBooking.isOpen && ZephyrBooking.isOpen() ? "Vissza a foglaláshoz" : "Vissza");
      dv.querySelectorAll(".zdoc-back span, .zdoc-foot span").forEach((s) => (s.textContent = label));
      dv.querySelector(".zdoc-back").setAttribute("aria-label", label);
      dv.querySelector(".zdoc-t").textContent = title || "Dokumentum";
      dv.setAttribute("aria-label", title || "Dokumentum");
      const href = abs(url); dv.querySelector(".zdoc-dl").href = href;
      const pages = dv.querySelector(".zdoc-pages"); pages.innerHTML = `<div class="zdoc-msg">Betöltés…</div>`; setZoom(1);
      lastFocus = document.activeElement;
      if (!pushed) { try { history.pushState({ zdoc: 1 }, "", location.href); pushed = true; } catch (e) {} }
      dv.hidden = false; requestAnimationFrame(() => dv.classList.add("on"));
      document.documentElement.classList.add("zdoc-lock");
      dv.querySelector(".zdoc-body").scrollTop = 0;
      setTimeout(() => { try { dv.querySelector(".zdoc-back").focus({ preventScroll: true }); } catch (e) {} }, 60);
      const base = href.replace(/\.pdf(?:[?#].*)?$/i, "");
      let n = 0;
      if (base !== href) { try { const r = await fetch(base + "/index.json", { cache: "no-cache" }); if (r.ok) n = +((await r.json()).pages) || 0; } catch (e) {} }
      if (!isOpen()) return;
      if (n > 0) {
        let h = ""; for (let i = 1; i <= n; i++) h += `<img src="${e2(base + "/" + i + ".webp")}" alt="${e2((title || "") + " – " + i + ". oldal")}" loading="${i <= 2 ? "eager" : "lazy"}" width="1240" height="1754">`;
        pages.innerHTML = h;
      } else {
        pages.innerHTML = `<iframe src="${e2(href)}" title="${e2(title || "")}" style="width:100%;height:calc(100vh - 190px);border:0;border-radius:4px;background:#fff"></iframe><div class="zdoc-msg"><span>A dokumentum itt nem jeleníthető meg.</span> <a href="${e2(href)}" target="_blank" rel="noopener">Megnyitás új lapon</a></div>`;
      }
    }
    function close(fromPop) {
      if (!isOpen()) return;
      dv.classList.remove("on"); document.documentElement.classList.remove("zdoc-lock");
      setTimeout(() => { if (!dv.classList.contains("on")) dv.hidden = true; }, 230);
      if (pushed) { pushed = false; if (!fromPop) { try { if (history.state && history.state.zdoc) { ignore = true; history.back(); } } catch (e) {} } }
      window.__zdocPop = Date.now();
      try { if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); } catch (e) {}
      const b = back; back = null; if (b) setTimeout(() => { try { b(); } catch (e) {} }, 240);
    }
    window.addEventListener("popstate", () => {
      if (ignore) { ignore = false; window.__zdocPop = Date.now(); return; }
      if (isOpen()) { pushed = false; close(true); }
    });
    /* Esc: csak a dokumentum záródjon be, a foglalás maradjon nyitva */
    document.addEventListener("keydown", (e) => { if (isOpen() && e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); close(); } }, true);
    /* bárhol az oldalon: a data-doc jelölésű linkek (pl. a lábléc házirend-linkje) is itt nyílnak */
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest("a[data-doc]");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0) return;
      e.preventDefault(); e.stopPropagation(); open(a.getAttribute("href"), a.dataset.doc || a.textContent.trim());
    }, true);
    /* a böngésző vissza-gombjának kezelői ezzel ellenőrzik, hogy a lépést már a dokumentumnéző kezelte-e */
    const busy = () => isOpen() || Date.now() - (window.__zdocPop || 0) < 450;
    return { open, close, isOpen, busy };
  })();
  const HU_M = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];
  const HU_WD = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];
  const money = (n) => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft";
  const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const pd = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ymd(d); };
  const diff = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
  const huDate = (s, wd) => { const d = pd(s); return d.getFullYear() + ". " + HU_M[d.getMonth()] + " " + d.getDate() + "." + (wd ? " (" + ["vasárnap", "hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat"][d.getDay()] + ")" : ""); };
  const capT = (a) => a.cap + " fős " + (a.cap > 2 ? "családi" : "stúdió") + " apartman";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* A foglalási program a séta mappájában: api/index.php (a weboldalra feltöltve). A claude.ai előnézetben bemutató mód. */
  function apiBase() {
    if (window.ZEPHYR_API) return String(window.ZEPHYR_API);
    if (!/^https?:$/.test(location.protocol)) return null;
    if (/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com|github\.io)$/i.test(location.hostname)) return null;
    try {  /* „…/virtualis-seta” (perjel nélkül) címen is a mappa api/ alkönyvtárát használja */
      let path = location.pathname; if (!/\/$/.test(path) && !/\.[a-z0-9]+$/i.test(path)) path += "/";
      return new URL("api/index.php", location.origin + path).href;
    } catch (e) { return null; }
  }
  function apiUrl(path) {
    const base = apiBase(); if (!base) return null;
    const p = String(path).replace(/^\//, ""), i = p.indexOf("?");
    const route = i < 0 ? p : p.slice(0, i), qs = i < 0 ? "" : p.slice(i + 1);
    return base + (base.indexOf("?") < 0 ? "?" : "&") + "r=" + encodeURIComponent(route) + (qs ? "&" + qs : "");
  }
  async function api(path, opt) {
    const url = apiUrl(path); if (!url) throw Object.assign(new Error("nincs API"), { offline: true });
    opt = opt || {};
    let r;
    const ac = window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), opt.method === "POST" ? 30000 : 15000) : 0;
    try { r = await fetch(url, { method: opt.method || "GET", headers: { "Content-Type": "application/json" }, body: opt.body ? JSON.stringify(opt.body) : undefined, cache: "no-store", signal: ac ? ac.signal : undefined }); }
    catch (e) { throw Object.assign(new Error(NEM_ELERHETO()), { offline: true }); }
    finally { clearTimeout(tm); }
    if (r.status >= 500) throw Object.assign(new Error(NEM_ELERHETO()), { offline: true });
    let j = null; try { j = await r.json(); } catch (e) {}
    if (!r.ok) throw Object.assign(new Error((j && j.message) || "Hiba történt (" + r.status + ")."), { field: (j && j.field) || "", status: r.status });
    return j;
  }
  const NEM_ELERHETO = () => "A foglalás most nem elérhető, kérjük, hívjon minket: " + ((cfg && cfg.phone) || "+36 20 536 3120");
  function nemElerheto() {
    const tel = (cfg && cfg.phone) || "+36 20 536 3120";
    paint(`<div class="zfb-off"><p class="zfb-err">${esc(NEM_ELERHETO())}</p><a class="zfb-btn" href="tel:${esc(tel.replace(/[^+\d]/g, ""))}">📞 ${esc(tel)}</a><button type="button" class="zfb-btn ghost" data-close="1">Bezárás</button></div>`);
  }
  /* ---------- bemutató adatok: csak ha egyáltalán nincs szerver (a claude.ai-előnézet), az éles oldalon soha ---------- */
  function demoConfig() {
    const t = new Date(); const today = ymd(t);
    return { demo: true, today, season_from: "05-15", season_to: "10-15", tax: 600, deposit_pct: 30, min_nights: 1, max_nights: 30, lead_days: 3, horizon_days: 400, checkin: "15:00", checkout: "10:00", phone: "+36 20 536 3120", email: "info@balatoni-udules.hu", address: "8621 Zamárdi, Gáspár András utca 58.", rules_url: "../Zephyr%20Apartman%20Kell%C3%A9kek/hazirend.pdf", privacy_url: "../Zephyr%20Apartman%20Kell%C3%A9kek/adatkezelesi-tajekoztato.pdf", ntak: "MA22033593 / MA22033128", szep: ["OTP", "MBH", "K&H"], card: true, intl: true,
      apartments: [{ id: "korvett", name: "Korvett", no: 1, cap: 4, price: 30000, color: "#e2483d" }, { id: "dingi", name: "Dingi", no: 2, cap: 2, price: 22000, color: "#3fb37f" }, { id: "fregatt", name: "Fregatt", no: 3, cap: 4, price: 30000, color: "#3d8fe2" }, { id: "kaloz", name: "Kalóz", no: 4, cap: 2, price: 22000, color: "#9b6be2" }, { id: "schooner", name: "Schooner", no: 5, cap: 4, price: 32000, color: "#2bb3c0" }] };
  }
  function demoDays(cfg, apt) {
    const a = cfg.apartments.find((x) => x.id === apt), out = []; let seed = apt.length * 7919;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    let busyLeft = 0, rEnd = -1;
    /* próbafoglalások a következő ~8 hétre (napok a mai naptól, éjszakák száma): egymásba csúsznak, hogy kipróbálható legyen
       a süllyedés, a FOGLALT zászló, a több apartmanos foglalás és a ±1 hetes eltolási javaslat */
    const DEMO = { korvett: [[3, 4], [17, 5], [31, 7], [45, 3]], dingi: [[5, 3], [12, 4], [24, 6], [40, 4]], fregatt: [[8, 5], [20, 3], [38, 6], [50, 2]],
                   kaloz: [[2, 6], [14, 3], [27, 4], [43, 5]], schooner: [[6, 4], [11, 2], [22, 5], [35, 4], [48, 3]] }[apt] || [];
    DEMO.push([33, 2]);   /* egy hétvége, amikor mind az öt apartman foglalt: a kezdő naptárban „foglalt”-ként látszik */
    /* PRÓBA MÓD ÉLETHŰEN (2026-11-10, a tulajdonos kérésére): a ház csak szezonban (május 15. – október 15.) foglalható – azon kívül
       minden nap zárt –, a próbafoglalások pedig a szezon ELEJÉRE esnek (ha épp szezon van: a mai naptól). Így a tesztoldalon a naptár
       ugyanúgy viselkedik, mint élesben: télen a következő szezon első hónapján nyílik, és ott rögtön látszanak foglalt napok,
       érkezések–távozások, a teljesen betelt hétvége – van mit kipróbálni. */
    const inSeason = (dt) => { const k = (dt.getMonth() + 1) * 100 + dt.getDate(); return k >= 515 && k <= 1015; };
    let s0i = 0; for (let i = 0; i < 400; i++) { if (inSeason(pd(addD(cfg.today, i)))) { s0i = i; break; } }
    const demoBusy = (i) => DEMO.some(([s0, n]) => i >= s0i + s0 && i < s0i + s0 + n);
    for (let i = 0; i < 400; i++) {
      const d = addD(cfg.today, i), dt = pd(d), m = dt.getMonth(), wk = dt.getDay() === 5 || dt.getDay() === 6;
      if (!inSeason(dt)) { busyLeft = 0; rEnd = -1; out.push({ d, p: Math.round(a.price / 500) * 500, free: false, arr: 0, dep: 0 }); continue; }
      const season = m === 6 || m === 7 ? 1.35 : m === 5 || m === 8 ? 1.1 : 1;
      let arr = DEMO.some(([s0]) => s0i + s0 === i) ? 1 : 0, dep = DEMO.some(([s0, n]) => s0i + s0 + n === i) ? 1 : 0;
      if (rEnd === i) dep = 1;
      if (i >= s0i + 60 && busyLeft <= 0 && rnd() < .07) { busyLeft = 2 + Math.floor(rnd() * 5); arr = 1; rEnd = i + busyLeft; }
      out.push({ d, p: Math.round(a.price * season * (wk ? 1.1 : 1) / 500) * 500, free: !demoBusy(i) && busyLeft-- <= 0, arr, dep });
    }
    return out;
  }

  /* előleg: a szerverrel azonosan apartmanonként számolva és kerekítve, majd összeadva (2026-12-18, 7. pont) – előbb minden apartmanba egy felnőtt, a többi sorban */
  function depSum(byApt, ids, adults, n) {
    const pct = (cfg && cfg.deposit_pct) || 0, tx = (cfg && cfg.tax) || 0, ad = ids.map(() => 1); let rest = adults - ids.length;
    for (let i = 0; rest > 0 && ids.length; i = (i + 1) % ids.length) { const a = (cfg.apartments || []).find((x) => x.id === ids[i]) || {}; if (ad[i] < (a.cap || 99)) { ad[i]++; rest--; } else if (ad.every((v, k) => v >= (((cfg.apartments || []).find((x) => x.id === ids[k]) || {}).cap || 99))) break; }
    return ids.reduce((c, id, i) => c + Math.round(((byApt[id] || 0) + ad[i] * n * tx) * pct / 100 / 100) * 100, 0);
  }
  /* ---------- állapot ---------- */
  let el = null, cfg = null, st = null;
  /* menet: 1. időpont és létszám (a vendég szabadsága fix) → 2. az abban az időszakban szabad apartmanok → 3. adatok → 4. kész */
  function reset(apt) { st = { step: 1, pre: apt || null, apt: null, apts: [], maps: {}, days: null, map: {}, ci: null, co: null, adults: 2, children: 0, paxOk: false, month: 0, form: {}, result: null, loading: false, err: "", view: "list", scr: 1 }; }   /* 2026-12-10 (23. pont): egy összevont nézet – fotós kártya, a sarkában a kis hajóval */

  /* visszalépés: bármelyik lépésből vissza oda, ahonnan a foglalást megnyitották (séta, játék, beállítások, kezdőoldal) */
  let backTo = null, histPushed = false, ignorePop = false;
  const isOpen = () => !!(el && !el.hidden && el.classList.contains("on"));
  window.addEventListener("popstate", () => {
    if (ignorePop) { ignorePop = false; window.__zbPop = Date.now(); return; }
    if (ZephyrDoc.busy()) { window.__zbPop = Date.now(); return; }   /* a vissza-lépés a dokumentumnézőt zárta be – a foglalás nyitva marad */
    if (isOpen()) {
      window.__zbPop = Date.now();
      if (vissza()) { try { history.pushState({ zfb: 1 }, "", location.href); } catch (e) {} histPushed = true; return; }   /* telefonon a vissza-mozdulat egy képernyőt lép */
      histPushed = false; close();
    }
  });
  let direct = false;   /* a galériából közvetlenül az apartmanba nyitva: a fejléc Vissza gombja oda visz vissza */
  async function open(opts) {
    opts = opts || {};
    if (!el) build();
    reset(null);
    backTo = typeof opts.back === "function" ? opts.back : null; direct = !!opts.direct;
    const lbl = el.querySelector(".zfb-back span"); if (lbl) { lbl.textContent = opts.backLabel || (/virtualis-seta|seta\.html$/.test(location.pathname) ? "Vissza a sétához" : "Vissza az oldalra"); lbl.dataset.orig = lbl.textContent; }
    /* ha az előzmények mostani bejegyzése már a foglalóé (pl. a felszerelési jegyzékből visszatérve újratöltött az oldal), nem teszünk rá még egyet */
    if (!histPushed) { try { if (!(history.state && history.state.zfb)) history.pushState({ zfb: 1 }, "", location.href); histPushed = true; } catch (e) {} }
    el.hidden = false; requestAnimationFrame(() => el.classList.add("on"));
    document.documentElement.classList.add("zfb-lock");
    if (!cfg) {
      paint(`<div class="zfb-loading"><i></i><span>Betöltés…</span></div>`);
      try { cfg = await api("/config"); if (!cfg || !Array.isArray(cfg.apartments)) throw 0; } catch (e) { if (apiBase()) { cfg = null; nemElerheto(); return; } cfg = demoConfig(); }
    }
    el.querySelector(".zfb-ntak").innerHTML = `<span>Zephyr Apartmanház · ${esc(cfg.address || "")}</span>` + (cfg.ntak ? `<span>NTAK regisztrációs szám: <b>${esc(cfg.ntak)}</b></span>` : "");
    const pre = opts.apt && cfg.apartments.find((a) => a.id === opts.apt);
    await loadAll();
    /* a félbehagyott foglalás visszatöltése; egy apartmanról vagy a VR-ből nyitva csak a beírt adatok (név, számlázás) jönnek vissza.
       st.ready: amíg ez nincs meg, a rajzolás nem menti a (még üres) állapotot – különben a betöltés képernyője felülírná a mentést */
    if (!opts.ci) { firstFreeMonth(); draftLoad(!!(pre || opts.apt)); st.ready = true; render(); }
    else { draftLoad(true); st.ready = true; }
    /* apartmanról (kártya, galéria, séta) nyitva is az új menet indul: előbb az időpont – az apartman szabad napjait mutatja,
       egy koppintással az összes apartman naptára; a régi, apartmanonkénti naptár csak a tavon az apartmanra koppintva nyílik */
    if (pre) { direct = false; st.pre = pre.id; buildMap(); fixSel(); if (!opts.ci) firstFreeMonth(); render(); }
    /* a VR-ben összeállított foglalás (időpont, létszám, apartmanok) – innen már csak a név, e-mail és a többi adat kell */
    if (opts.ci && opts.co && st.maps && Object.keys(st.maps).length) {
      st.ci = opts.ci; st.co = opts.co; st.adults = Math.max(1, +opts.adults || 2); st.children = Math.max(0, +opts.children || 0);
      const m0 = pd(cfg.today), m1 = pd(opts.ci); st.month = Math.max(0, (m1.getFullYear() - m0.getFullYear()) * 12 + m1.getMonth() - m0.getMonth());
      st.apts = (opts.apts || []).filter(aptFree); sortApts();
      if (st.apts.length && capTotal() >= st.adults + st.children) { st.back = 1; st.step = 3; } else st.scr = 2;
      render();
    }
  }
  /* VR-es ajánlatkérés: a megadott időszakra minden apartman szabad-e, és mennyibe kerül (a felület megnyitása nélkül) */
  let qMaps = null, qAt = 0;
  async function vrReady(force) {
    if (!cfg) { try { cfg = await api("/config"); if (!cfg || !Array.isArray(cfg.apartments)) throw 0; } catch (e) { if (apiBase()) { cfg = null; throw new Error(NEM_ELERHETO()); } cfg = demoConfig(); } }
    if (force || !qMaps || Date.now() - qAt > 120000) {
      const to = addD(cfg.today, Math.min(420, (cfg.horizon_days || 400) + 1)), ids = cfg.apartments.map((a) => a.id);
      const res = await Promise.all(ids.map((id) => cfg.demo ? Promise.resolve({ days: demoDays(cfg, id) }) : api("/availability?apt=" + id + "&from=" + cfg.today + "&to=" + to)));
      qMaps = {}; ids.forEach((id, k) => { const m = {}; res[k].days.forEach((d) => (m[d.d] = d)); qMaps[id] = m; }); qAt = Date.now();
    }
    return { cfg, maps: qMaps };
  }
  /* ---------- VR-ben, kilépés nélkül végigvihető foglalás (a 3D-s panel ezt hívja) ---------- */
  /* egy éjszaka a naptárban: hány apartman szabad, és a legolcsóbb ára */
  function vrNight(d) {
    if (!cfg || !qMaps) return null;
    let free = 0, min = 0;
    cfg.apartments.forEach((a) => { const x = (qMaps[a.id] || {})[d]; if (x && x.free) { free++; const p = x.p || a.price; if (!min || p < min) min = p; } });
    return { free, all: cfg.apartments.length, min };
  }
  /* ár tételesen (ugyanaz a számítás, mint a 2D űrlapon): szállásdíj, kedvezmény, IFA, összesen, előleg */
  function vrPrice(q) {
    if (!cfg || !qMaps || !q || !q.ci || !q.co) return null;
    const n = diff(q.ci, q.co); let acc = 0; const byApt = {};
    for (let d = q.ci; d < q.co; d = addD(d, 1)) (q.apts || []).forEach((id) => { const a = cfg.apartments.find((x) => x.id === id) || {}; const p = ((qMaps[id] || {})[d] || {}).p || a.price || 0; byApt[id] = (byApt[id] || 0) + p; acc += p; });
    const tax = (q.adults || 0) * n * (cfg.tax || 0), total = acc + tax, dep = depSum(byApt, q.apts || [], q.adults || 0, n);
    return { n, acc, byApt, tax, total, dep, rest: total - dep, taxPer: cfg.tax || 0, depPct: cfg.deposit_pct || 0 };
  }
  /* a 2D űrlappal azonos ellenőrzés; hiba esetén a mező neve is visszajön, hogy a VR-panel oda ugorjon */
  function vrCheck(F, q) {
    const v = (k) => String(F[k] == null ? "" : F[k]).trim();
    if (!v("name") || v("name").split(/\s+/).length < 2) return { err: "Kérjük, adja meg a teljes nevét (vezeték- és keresztnév).", field: "name" };
    if (v("phone").replace(/\D/g, "").length < 8) return { err: "Kérjük, adjon meg érvényes telefonszámot.", field: "phone" };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) return { err: "Kérjük, adjon meg érvényes e-mail címet.", field: "email" };
    /* számlázási cím (2026-12-10): a születési adatokat és az igazolványszámot a foglaláskor már nem kérjük – azok a vendégbejelentő lapra kerülnek */
    if (v("bill_zip").length < 3) return { err: "Kérjük, adja meg az irányítószámot.", field: "bill_zip" };
    if (v("bill_city").length < 2) return { err: "Kérjük, adja meg a települést.", field: "bill_city" };
    if (v("bill_addr").length < 3) return { err: "Kérjük, adja meg az utcát és a házszámot.", field: "bill_addr" };
    if ((q.apts || []).length > (q.adults || 0)) return { err: "Minden apartmanhoz legalább egy felnőtt vendég kell.", field: null };
    if (!F.accept) return { err: "A foglaláshoz el kell fogadnia a házirendet és az adatkezelési tájékoztatót.", field: "accept" };
    return null;
  }
  async function vrSubmit(q, F) {
    try { await vrReady(); } catch (e) { return { err: "A foglalási rendszer most nem érhető el – kérjük, próbálja újra.", field: null }; }
    const bad = vrCheck(F, q); if (bad) return bad;
    /* foglalás előtt friss szabad-napok: ha közben valaki lefoglalta, szólunk */
    try { await vrReady(true); } catch (e) {}
    const busy = (q.apts || []).filter((id) => { for (let d = q.ci; d < q.co; d = addD(d, 1)) { const x = (qMaps[id] || {})[d]; if (!x || !x.free) return true; } return false; });
    if (busy.length) return { err: "Közben valaki lefoglalta: " + busy.map((id) => (cfg.apartments.find((a) => a.id === id) || {}).name || id).join(", ") + ". Kérjük, válasszon újra.", field: null, stale: true };
    if (cfg.demo) { await new Promise((r) => setTimeout(r, 700)); return { ok: true, ref: "ZEPHYR-DEMO", demo: true }; }
    const as = (q.apts || []).map((id) => cfg.apartments.find((a) => a.id === id)).filter(Boolean);
    const out = as.map((a) => ({ apt: a.id, a, adults: 0, children: 0 }));
    const put = (k, n) => { let i = 0, guard = 0; while (n > 0 && guard++ < 200) { const o = out[i % out.length]; if (o.adults + o.children < o.a.cap) { o[k]++; n--; } i++; } };
    /* előbb minden apartmanba egy felnőtt, utána a többi vendég */
    out.forEach((o) => { if (q.adults > out.reduce((c, x) => c + x.adults, 0)) o.adults++; });
    put("adults", q.adults - out.reduce((c, x) => c + x.adults, 0)); put("children", q.children || 0);
    const body = { apt: q.apts[0], checkin: q.ci, checkout: q.co, adults: q.adults, children: q.children || 0, name: String(F.name).trim(), phone: String(F.phone).trim(), email: String(F.email).trim(),
      bill: { name: String(F.name).trim(), zip: String(F.bill_zip).trim(), city: String(F.bill_city).trim(), addr: String(F.bill_addr).trim(), country: "Magyarország", company: 0, cname: "", tax: "" }, note: (F.note || "") + (F.note ? " " : "") + "[VR-ben foglalva]", accept: true, website: "" };
    if (out.length > 1) body.apts = out.map((o) => ({ apt: o.apt, adults: o.adults, children: o.children }));
    try { body.lang = (localStorage.getItem("zephyr-lang") || document.documentElement.lang || "hu").slice(0, 5); } catch (e) { body.lang = "hu"; }
    try {
      const r = await api("/book", { method: "POST", body });
      qMaps = null;
      return { ok: true, ref: r && r.ref, demo: false, instant: !!(r && r.instant) };
    } catch (e) { return { err: e.message || "Hiba történt a küldéskor.", field: null }; }
  }
  async function vrQuote(q) {
    await vrReady();
    const n = diff(q.ci, q.co), minN = cfg.min_nights || 1, lead = addD(cfg.today, cfg.lead_days || 0);
    if (q.ci < lead) return { err: "Ilyen korán már nem foglalható – kérjük, válasszon későbbi érkezést." };
    if (n < minN) return { err: `Legalább ${minN} éjszakára foglalható.` };
    if (cfg.max_nights && n > cfg.max_nights) return { err: `Legfeljebb ${cfg.max_nights} éjszakára foglalható.` };
    const apts = cfg.apartments.map((a) => {
      const m = qMaps[a.id] || {}; let free = true, total = 0;
      for (let d = q.ci; d < q.co; d = addD(d, 1)) { if (!m[d] || !m[d].free) { free = false; break; } total += m[d].p || 0; }
      return { id: a.id, name: a.name, no: a.no, cap: a.cap, free, total };
    });
    return { demo: !!cfg.demo, apts };
  }
  /* ---------- „Mi van az apartmanban?” – az apartman felszerelési jegyzéke (2026-12-23 óta saját oldalán: ../felszereles/) ----------
     Minden oldalról a jegyzék oldalára visz (…/felszereles/#<apartman>&vissza=foglalas); onnan a „Vissza a foglaláshoz” gomb ide hoz vissza,
     és a félbehagyott foglalás (időpont, apartmanok, beírt adatok) magától újra megnyílik. */
  const INV_BACK = "zephyr-bk-vissza", INV_WAY = "zephyr-bk-ut";
  const jegyzekUrl = () => "../felszereles/" + (/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com|github\.io)$/i.test(location.hostname) || !/^https?:$/.test(location.protocol) ? "index.html" : "");
  const invUrl = (id, back) => jegyzekUrl() + "#" + id + (back ? "&vissza=foglalas" : "");
  async function reopen(apt2) { await open({}); if (apt2 && st && st.step === 1 && cfg && cfg.apartments.some((a) => a.id === apt2)) enterApt(apt2); }
  function openInv(id, done) {
    if (!cfg || !cfg.apartments.some((a) => a.id === id)) return;
    /* a „kész” oldalról (a kérés már elment): új lapon – a visszaigazolás így nem vész el */
    if (done) { window.open(invUrl(id, false), "_blank", "noopener"); return; }
    const apt2 = st && st.step === 2 ? id : null;   /* az apartman saját naptárából nyitva oda térünk vissza */
    draftSave();
    try { sessionStorage.setItem(INV_WAY, location.href.split("#")[0] + (window.ZephyrTour && ZephyrTour._t ? "#" + ZephyrTour._t.cur() : ""));   /* a sétából: ugyanarra a helyszínre */ sessionStorage.setItem(INV_BACK, JSON.stringify({ t: Date.now(), p: location.pathname, apt2 })); } catch (e) {}
    location.href = invUrl(id, true);
  }
  /* visszatérés a jegyzékből: ha ez az oldal indította (fél órán belül), a foglalás újra megnyílik ott, ahol abbamaradt */
  window.addEventListener("pageshow", () => {
    let d = null; try { d = JSON.parse(sessionStorage.getItem(INV_BACK) || "null"); if (d && d.p !== location.pathname) return; sessionStorage.removeItem(INV_BACK); sessionStorage.removeItem(INV_WAY); } catch (e) { return; }
    if (!d || Date.now() - d.t > 30 * 60000 || isOpen()) return;
    reopen(d.apt2 || null);
  });
  function close(mode) {
    if (!el || el.hidden) return; el.classList.remove("on"); document.documentElement.classList.remove("zfb-lock");
    setTimeout(() => { el.hidden = true; }, 300);
    if (histPushed) { histPushed = false; try { if (history.state && history.state.zfb) { ignorePop = true; history.back(); } } catch (e) {} }
    const b = backTo; backTo = null;
    if (b && mode !== "noret") setTimeout(() => { try { b(); } catch (e) {} }, 320);
  }
  function build() {
    el = document.createElement("div"); el.className = "zfb zfd"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Szállásfoglalás – Zephyr Apartmanház");
    el.innerHTML = `<div class="zfb-bg"></div><div class="zfb-card"><header class="zfb-hd"><button type="button" class="zfb-back" aria-label="Vissza"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4.5L7.5 12l7.5 7.5"/></svg> <span>Vissza</span></button><div class="zfb-logo"><b>ZEPHYR</b><span>Apartmanház · Zamárdi</span></div><ol class="zfb-steps"></ol><button type="button" class="zfb-x" aria-label="Bezárás"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>${HULLAM_GEP}</header><div class="zfb-body"></div><div class="zfb-selbar" hidden></div><footer class="zfb-ntak"></footer></div>`;
    document.body.appendChild(el);
    el.querySelector(".zfb-bg").addEventListener("click", () => close());
    el.querySelector(".zfb-x").addEventListener("click", () => close());
    el.querySelector(".zfb-back").addEventListener("click", () => { if (vissza()) return; if (st && st.step === 2 && !direct) toLake(); else close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && el && !el.hidden) close(); });
    el.addEventListener("click", onClick); el.addEventListener("submit", (e) => { e.preventDefault(); submit(); }); el.addEventListener("input", onInput); el.addEventListener("change", onInput);
    cimBind(); zfdCss();
  }
  /* sav: az alsó sáv tartalma – a görgetett rész ALATT van, ezért semmit nem takar el */
  function paint(html, sav) {
    const nt = el.querySelector(".zfb-ntak"), S = el.querySelector(".zfb-selbar");
    el.dataset.step = st ? st.step : 0; el.dataset.scr = st && st.step < 3 ? st.scr : 0; el.dataset.dated = st && hasDates() ? 1 : 0;
    el.querySelector(".zfb-body").classList.remove("zfd-lep");
    el.querySelector(".zfb-body").innerHTML = html + (nt && nt.innerHTML ? `<div class="zfb-ntak-in">${nt.innerHTML}</div>` : "") + (sav ? `<div class="zfd-wave" aria-hidden="true"></div>` : "");
    S.innerHTML = sav || ""; S.hidden = !sav; S.classList.toggle("on", !!sav);
  }
  /* 20. pont: a naptár csak a nyitvatartási hónapokat mutatja (season_from / season_to: „HH-NN”, az admin Beállításaiból) */
  function monthOpen(y, m) {
    const f = cfg.season_from, t = cfg.season_to; if (!f || !t) return true;
    const a = String(m + 1).padStart(2, "0") + "-01", z = String(m + 1).padStart(2, "0") + "-31";
    return f <= t ? !(z < f || a > t) : !(z < f && a > t);
  }
  function openOffs() { const b = pd(cfg.today), o = []; for (let i = 0; i <= 13; i++) { const d = new Date(b.getFullYear(), b.getMonth() + i, 1); if (monthOpen(d.getFullYear(), d.getMonth())) o.push(i); } return o.length ? o : [0]; }
  function openLine() {
    if (!cfg.season_from || !cfg.season_to) return "";
    const y = pd(cfg.today).getFullYear(), f = (s) => zxLang() === "hu" ? HU_M[+s.split("-")[0] - 1] + " " + +s.split("-")[1] + "." : new Intl.DateTimeFormat(zxLang(), { month: "long", day: "numeric" }).format(pd(y + "-" + s));
    return `<p class="zfb-open" data-noi18n><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><span>${esc(zxT("Nyitva: {D1} – {D2}", { D1: "\u0001", D2: "\u0002" })).replace("\u0001", "<b>" + esc(f(cfg.season_from))).replace("\u0002", esc(f(cfg.season_to)) + "</b>")}</span></p>`;
  }
  /* 13. pont: ha a kért apartman a választott napokon foglalt – a legközelebbi korábbi és későbbi időszak, amikor a már kiválasztottakkal együtt szabad */
  function wantHtml() {
    const id = st.want; if (!id || !st.ci || !st.co) return "";
    const a = cfg.apartments.find((x) => x.id === id); if (!a) return "";
    const n = diff(st.ci, st.co), min = addD(cfg.today, cfg.lead_days || 0), ids = st.apts.filter((x) => x !== id).concat(id);
    const find = (sg) => { for (let k = 1; k <= 120; k++) { const ci = addD(st.ci, k * sg), co = addD(ci, n); if (ci < min) return null; if (!st.maps[id][ci]) return null; if (ids.every((x) => freeAll(x, ci, co))) return { k, ci, co }; } return null; };
    const opts = [find(1), find(-1)].filter(Boolean).sort((x, y) => x.k - y.k);
    const who = ids.length === 1 ? zxT("a(z) {A} apartman", { A: a.name }) : ids.length === 2 ? zxT("mindkét apartman") : zxT("mind a {N} apartman", { N: ids.length });
    const sh = (s) => zxLang() === "hu" ? HU_M[pd(s).getMonth()] + " " + pd(s).getDate() + "." : new Intl.DateTimeFormat(zxLang(), { month: "long", day: "numeric" }).format(pd(s));
    let h = `<div class="zfw" style="--ac:${a.color}" data-noi18n><b class="zfw-h">${esc(zxT("A(z) {A} a választott napokon foglalt", { A: a.name }))}</b>`;
    if (!opts.length) h += `<p>${esc(zxT("A következő hónapokban nincs olyan {N} éjszakás időszak, amikor {W} szabad.", { N: n, W: who }))}</p>`;
    opts.forEach((o) => {
      const later = o.ci > st.ci;
      h += `<p>${esc(o.k <= 7 ? zxT(later ? "Ha {N} nappal később érkeznek ({D}), {W} szabad." : "Ha {N} nappal korábban érkeznek ({D}), {W} szabad.", { N: o.k, D: sh(o.ci), W: who }) : zxT(later ? "A legközelebbi későbbi időszak, amikor {W} szabad:" : "A legközelebbi korábbi időszak, amikor {W} szabad:", { W: who }))}</p>`;
      h += `<button type="button" class="zfb-btn zfw-go" data-shift="${id}|${o.ci}|${o.co}">${esc(zxT("Átállítom: {D1} – {D2} ›", { D1: sh(o.ci), D2: sh(o.co) }))}</button>`;
    });
    if (ids.length > 1) h += `<button type="button" class="zfb-link" data-common="1">${esc(zxT("Közös naptár: mikor szabad együtt a kiválasztott {N} apartman? ›", { N: ids.length }))}</button>`;
    return h + `<button type="button" class="zfb-link" data-goapt="${id}">${esc(zxT("A(z) {A} saját naptára ›", { A: a.name }))}</button></div>`;
  }
  function steps() {
    const names = ["Mikor", "Melyik apartman", "Adatok", "Kész"], cur = st.step >= 3 ? st.step : (st.step === 2 || (st.ci && st.co)) ? 2 : 1;   /* belső lépések: 1 (időpont + apartmanok a tavon), 3 adatok, 4 kész */
    el.querySelector(".zfb-steps").innerHTML = names.map((n, i) => { const k = cur > i + 1 || cur === 4; return `<li class="${cur === i + 1 ? "on" : ""}${k ? " done" : ""}"><i>${k ? "✓" : i + 1}</i><span>${n}</span></li>`; }).join("");   /* a kész foglalásnál a 4. lépés is pipa */
  }
  const apt = () => cfg.apartments.find((a) => a.id === st.apt);
  /* több apartman egy foglalásban (közös időszak): st.apts a kiválasztottak, st.apt az első */
  const selApts = () => st.apts.map((id) => cfg.apartments.find((a) => a.id === id)).filter(Boolean);
  const capTotal = () => selApts().reduce((n, a) => n + a.cap, 0);
  function sortApts() { st.apts.sort((x, y) => cfg.apartments.findIndex((a) => a.id === x) - cfg.apartments.findIndex((a) => a.id === y)); st.apt = st.apts[0] || null; }
  function toggleApt(id) {
    if (!aptFree(id)) return; st.auto = false;
    const i = st.apts.indexOf(id); if (i >= 0) st.apts.splice(i, 1); else st.apts.push(id);
    st.apts.sort((x, y) => cfg.apartments.findIndex((a) => a.id === x) - cfg.apartments.findIndex((a) => a.id === y));
    st.apt = st.apts[0] || null; render();
  }
  /* minden apartman szabad napjai egyszerre (az időpontválasztáshoz) */
  async function loadAll() {
    st.days = null; st.err = ""; render();
    try {
      const to = addD(cfg.today, Math.min(420, (cfg.horizon_days || 400) + 1)), ids = cfg.apartments.map((a) => a.id);
      const res = await Promise.all(ids.map((id) => cfg.demo ? Promise.resolve({ days: demoDays(cfg, id) }) : api("/availability?apt=" + id + "&from=" + cfg.today + "&to=" + to)));
      st.maps = {}; ids.forEach((id, k) => { const m = {}; res[k].days.forEach((d) => (m[d.d] = d)); st.maps[id] = m; });
      buildMap();
    } catch (e) { st.err = e.offline ? NEM_ELERHETO() : e.message; st.off = !!e.offline; }
    render();
  }
  /* a naptár egy napja akkor szabad, ha legalább egy (vagy az előre kiválasztott) apartman szabad; ár: a legolcsóbb szabad */
  function buildMap() {
    const common = !st.pre && st.common && st.apts.length > 1; if (!common) st.common = false;
    const ids = st.pre ? [st.pre] : common ? st.apts.slice() : cfg.apartments.map((a) => a.id), first = st.maps[ids[0]] || {};
    st.map = {}; st.days = Object.keys(first).sort().map((d) => {
      const fr = ids.map((id) => st.maps[id][d]).filter((q) => q && q.free);
      const all = ids.map((id) => st.maps[id][d]).filter(Boolean);
      const x = { d, free: common ? fr.length === ids.length : fr.length > 0, p: !fr.length ? 0 : common ? fr.reduce((c, q) => c + q.p, 0) : Math.min(...fr.map((q) => q.p)), n: fr.length,
        arr: all.filter((q) => q.arr).length, dep: all.filter((q) => q.dep).length };   /* hány apartmanba érkezik / honnan távozik vendég aznap */
      st.map[d] = x; return x;
    });
  }
  /* a naptár az első olyan hónapon nyíljon, ahol van szabad éjszaka (télen a ház zárva – ne csupa áthúzott hónapot lásson a vendég, és ne kelljen fél évet lapoznia) */
  function firstFreeMonth() {
    try {
      const lead = addD(cfg.today, cfg.lead_days || 0), q = (st.days || []).find((x) => x.d >= lead && x.free); if (!q) return;
      const m0 = pd(cfg.today), m1 = pd(q.d); st.month = Math.max(0, Math.min(12, (m1.getFullYear() - m0.getFullYear()) * 12 + m1.getMonth() - m0.getMonth()));
    } catch (e) {}
  }
  const freeAll = (id, ci, co) => { const m = st.maps[id] || {}; for (let d = ci; d < co; d = addD(d, 1)) { if (!m[d] || !m[d].free) return false; } return true; };
  const aptFree = (id) => !!(st.ci && st.co && freeAll(id, st.ci, st.co));
  const freeApts = (ci, co) => cfg.apartments.filter((a) => freeAll(a.id, ci || st.ci, co || st.co));
  const aptTotal = (id) => { let n = 0; for (let d = st.ci; d < st.co; d = addD(d, 1)) n += ((st.maps[id] || {})[d] || {}).p || 0; return n; };
  /* ---------- KÉSZ AJÁNLATOK ÉS MÁSIK IDŐPONT (2026-12-23, Balázs: „nagyobb létszám esetén nem kínálja fel automatikusan a megoldásokat… elakadtam a foglalással”) ----------
     A dátum és a létszám jóváhagyása után 2–3 kész összeállítás, teljes árral, egy koppintással választható. Ha a kért napokon nincs elég hely:
     a legközelebbi korábbi és későbbi időszak, ugyanazok a hétköznapok más héten, vagy rövidebb ideig – mindig a hozzá tartozó apartmanokkal és árral. */
  const need = () => st.adults + st.children;
  const hasDates = () => !!(st.ci && st.co);
  /* 2026-12-26 (Balázs): ha a társaság elfér egyetlen szabad apartmanban, az ennél kisebb apartman nem választható (elsüllyed); ha csak több apartmanban férnek el, a kisebb is kell */
  const tulKicsi = (a, ci, co) => need() > a.cap && freeApts(ci, co).some((x) => x.cap >= need());
  const houseCap = () => cfg.apartments.reduce((c, a) => c + a.cap, 0);
  const preApt = () => (st.pre && cfg.apartments.find((a) => a.id === st.pre)) || null;
  const firstDay = () => addD(cfg.today, cfg.lead_days || 0);
  /* a teljes ár: ugyanaz, mint a végösszeg (szállásdíj + idegenforgalmi adó) */
  function stayPrice(as, ci, co) { let t = st.adults * diff(ci, co) * cfg.tax; as.forEach((a) => { for (let d = ci; d < co; d = addD(d, 1)) t += ((st.maps[a.id] || {})[d] || {}).p || a.price; }); return t; }
  /* elfér-e a társaság: minden apartmanba kell legalább egy felnőtt, ezért legfeljebb annyi apartman jöhet szóba, ahány felnőtt van */
  function roomFor(list, must) {
    const as = list.slice().sort((x, y) => (y.id === must) - (x.id === must) || y.cap - x.cap); if (must && !(as[0] && as[0].id === must)) return false;
    return as.slice(0, st.adults).reduce((c, a) => c + a.cap, 0) >= need();
  }
  const fits = (ci, co, must) => roomFor(freeApts(ci, co), must);
  /* az összes értelmes összeállítás: mindenki elfér, és nincs benne fölösleges apartman; must: ennek benne kell lennie, min: legalább ennyi férőhely */
  function combos(ci, co, must, min) {
    const fa = freeApts(ci, co).filter((a) => a.id === must || !tulKicsi(a, ci, co)), nd = Math.max(need(), min || 0), out = []; if (must && !fa.some((a) => a.id === must)) return out;
    for (let m = 1; m < (1 << fa.length); m++) {
      const as = fa.filter((_, i) => m & (1 << i)), cap = as.reduce((c, a) => c + a.cap, 0);
      if (cap < nd || as.length > st.adults || (must && !as.some((a) => a.id === must)) || as.some((a) => a.id !== must && cap - a.cap >= nd)) continue;
      out.push({ as, cap, key: as.map((a) => a.id).join("+"), tot: stayPrice(as, ci, co) });
    }
    return out;
  }
  const OWN_TAG = "A(z) {A} apartmannal";
  /* a legfeljebb 3 ajánlat: a legjobb (ha egy apartman lapjáról indult a vendég, az benne van), ha van olcsóbb vagy kevesebb apartmanos, az is,
     egy másik összeállítás más apartmanokkal, és egy tágasabb */
  function offers(ci, co) {
    st.memo = st.memo || {}; const mk = [ci, co, st.adults, st.children, st.pre || ""].join("|"); if (st.memo[mk]) return st.memo[mk];
    const all = combos(ci, co), own = st.pre && !tulKicsi(preApt() || {}, ci, co) ? combos(ci, co, st.pre) : [], base = own.length ? own : all, R = [];
    if (base.length) {
      const cnt = (x, y) => x.as.length - y.as.length || x.tot - y.tot || y.cap - x.cap, left = (l) => l.filter((o) => !R.some((r) => r.key === o.key));
      const put = (o) => { if (o && R.length < 3) R.push(o); };
      put(base.slice().sort(cnt)[0]); const P = R[0], over = (o) => o.as.filter((a) => a.id !== st.pre && P.as.includes(a)).length;
      put(left(all).filter((o) => o.tot < P.tot).sort((x, y) => x.tot - y.tot || cnt(x, y))[0]);
      put(left(all).filter((o) => o.as.length < P.as.length).sort(cnt)[0]);
      put(left(base).sort((x, y) => x.as.length - y.as.length || over(x) - over(y) || x.tot - y.tot)[0]);
      put(left(combos(ci, co, own.length ? st.pre : null, P.cap + 1)).filter((o) => o.as.length <= P.as.length).sort(cnt)[0]);
      left(base).sort(cnt).concat(left(all).sort(cnt)).forEach((o) => { if (!R.some((r) => r.key === o.key)) put(o); });
      /* a kártya jelvénye: miért ezt ajánljuk */
      const lo = Math.min(...R.map((o) => o.tot)), few = Math.min(...R.map((o) => o.as.length)), many = Math.max(...R.map((o) => o.as.length)); let first = true;
      R.forEach((o) => {
        o.tag = o.tot === lo ? (first ? "Legkedvezőbb ár" : "Ugyanennyiért") : o.as.length === few && few < many ? (few === 1 ? "Egy apartmanban elférnek" : "Kevesebb apartman") : o.cap > P.cap ? "Több hely" : "Másik lehetőség";
        if (o.tot === lo) first = false;
        if (own.length && o === P && o.tot !== lo && !R.every((r) => r.as.some((a) => a.id === st.pre))) o.tag = OWN_TAG;
        if (R.length === 1) o.tag = "";
      });
    }
    return (st.memo[mk] = R);
  }
  /* ha a kért napokon nincs elég hely (vagy a választott apartman foglalt): a legközelebbi időpontok; must: ezzel az apartmannal */
  function altDates(must) {
    const n = diff(st.ci, st.co), first = firstDay(), days = st.maps[cfg.apartments[0].id] || {}, L = [];
    const mk = ["alt", st.ci, st.co, st.adults, st.children, st.pre || "", must || ""].join("|"); st.memo = st.memo || {}; if (st.memo[mk]) return st.memo[mk];
    const put = (r, tag) => { if (r && L.length < 4 && !L.some((x) => x.ci === r.ci && x.co === r.co)) { const o = offers(r.ci, r.co)[0]; if (o) L.push({ ci: r.ci, co: r.co, k: r.k || 0, o, tag }); } };
    const find = (sg, step, m) => { for (let k = step; k <= 420; k += step) { const ci = addD(st.ci, k * sg), co = addD(ci, n); if (sg < 0 ? ci < first : !days[addD(co, -1)]) return null; if (fits(ci, co, m)) return { ci, co, k: k * sg }; } return null; };
    if (must) { put(find(-1, 1, must), "Korábban"); put(find(1, 1, must), "Később"); }
    else {
      put(find(-1, 1), "Korábban"); put(find(1, 1), "Később");
      if (st.pre) { put(find(-1, 1, st.pre), OWN_TAG); put(find(1, 1, st.pre), OWN_TAG); }
      if (n <= 4) put([find(-1, 7), find(1, 7)].filter(Boolean).sort((x, y) => Math.abs(x.k) - Math.abs(y.k))[0], "Ugyanezek a napok, másik héten");
      for (let len = n - 1, ok = false; !ok && len >= Math.max(cfg.min_nights || 1, Math.ceil(n / 2)); len--) for (let i = 0; !ok && i + len <= n; i++) { const ci = addD(st.ci, i), co = addD(ci, len); if (ci >= first && fits(ci, co)) { ok = true; put({ ci, co }, "Rövidebb ideig"); } }
    }
    L.sort((x, y) => (x.k ? 0 : 1) - (y.k ? 0 : 1) || Math.abs(x.k) - Math.abs(y.k));
    return (st.memo[mk] = L);
  }
  /* feliratok a kiválasztott nyelven; magyarul az „A(z)” helyére a jó névelő kerül */
  const zxA = (hu, r) => { const x = zxT(hu, r); return zxLang() === "hu" ? x.replace(/([Aa])\(z\) (\S)/g, (m, a, c) => a + (/[aáeéiíoóöőuúüű]/i.test(c) ? "z " : " ") + c) : x; };
  /* időszak röviden: „június 10–14.”, „július 30. – augusztus 2.” (ha más évre esik, évszámmal) */
  function zxSpan(ci, co) {
    const a = pd(ci), b = pd(co), ev = ci.slice(0, 4) !== st.ci.slice(0, 4), m = (d) => HU_M[d.getMonth()] + " " + d.getDate();
    if (zxLang() === "hu") return (ev ? a.getFullYear() + ". " : "") + (a.getMonth() === b.getMonth() ? m(a) + "–" + b.getDate() + "." : m(a) + ". – " + m(b) + ".");
    const f = new Intl.DateTimeFormat(zxLang(), Object.assign({ month: "long", day: "numeric" }, ev ? { year: "numeric" } : {}));
    return f.formatRange ? f.formatRange(a, b) : f.format(a) + " – " + f.format(b);
  }
  const telBtn = () => { const t = String(cfg.phone || "+36 20 536 3120"); return `<a class="zfb-btn ghost" href="tel:${esc(t.replace(/[^+\d]/g, ""))}">📞 <span dir="ltr">${esc(t)}</span></a>`; };
  /* mikor látszik az ajánlatok doboza: ha a dátum ÉS a létszám is megvan; egy apartman saját naptáránál csak akkor, ha az apartman kevés vagy foglalt */
  function ofrOn() {
    if (!hasDates() || !st.paxOk) return false;
    const n = diff(st.ci, st.co), p = preApt(); if (n < cfg.min_nights || n > cfg.max_nights) return false;
    return st.step !== 2 || !p || need() > p.cap || !aptFree(p.id);
  }
  function ofrHtml() {
    if (!ofrOn()) return "";
    const nd = need(), n = diff(st.ci, st.co), p = preApt(), R = offers(st.ci, st.co), sel = st.apts.join("+"), fa = freeApts(), A = { A: p ? p.name : "" }; let vanTag = false;
    const wd = (d) => new Intl.DateTimeFormat(zxLang(), { weekday: "long" }).format(pd(d));
    const tag = (t) => t ? `<em class="zfo-tag${t === "Legkedvezőbb ár" ? " fo" : ""}">${t === "Legkedvezőbb ár" ? ik("star") : ""}<span>${esc(zxA(t, A))}</span></em>` : vanTag ? `<em class="zfo-tag ures"></em>` : "";
    /* 2026-12-26 (Balázs): az ajánlatok képein is ott a forgó 360°-os gömb, koppintásra a séta nyílik */
    const orb = (a) => BK_PHOTO[a.id] ? `<span class="zbl-orb zfo-orb" data-pano="${BK_PHOTO[a.id]}" title="${esc(zxT("Megnézem 360°-ban"))}"><span class="zbl-orb-in" style="background-image:url('${bkImg()}${BK_PHOTO[a.id]}-g.jpg')"></span><span class="zbl-orb-gl"></span><em>360°</em></span>` : "";
    const ph = (as) => `<span class="zfo-ph" data-n="${as.length}">${as.map((a) => `<i${bkPic(a.id) ? ` style="background-image:url('${bkPic(a.id)}')"` : ""}>${orb(a)}</i>`).join("")}</span>`;
    const nm = (as) => esc(as.map((a) => a.name).join(" + "));
    const inf = (o) => esc(o.as.length === 1 ? zxT(capT(o.as[0])) : zxT(o.as.length + " apartman") + " · " + zxT(o.cap + " férőhely"));
    const pr = (o, k) => `<span class="zfo-pr"><b>${money(o.tot)}</b><small>${esc(zxT(k + " éjszaka"))}</small></span>`;
    const card = (o) => { const on = o.key === sel; return `<button type="button" class="zfo-c${on ? " sel" : ""}" data-ofr="${o.key}" aria-pressed="${on}">${tag(o.tag)}${ph(o.as)}<span class="zfo-nm">${nm(o.as)}</span><span class="zfo-in">${inf(o)}</span>${pr(o, n)}<span class="zfo-go">${on ? ik("chk") : ""}<span>${esc(zxT(on ? "✓ Kiválasztva" : "Ezt választom").replace(/^✓\s*/, ""))}</span></span></button>`; };
    const alt = (x) => {
      const k = Math.abs(x.k), when = !x.k ? "" : k === 1 ? zxT(x.k < 0 ? "(1 nappal korábban)" : "(1 nappal később)") : zxT(x.k < 0 ? "({N} nappal korábban)" : "({N} nappal később)", { N: k });
      return `<button type="button" class="zfo-c alt" data-alt="${x.ci}|${x.co}|${x.o.key}">${tag(x.tag)}${ph(x.o.as)}<span class="zfo-nm">${esc(zxSpan(x.ci, x.co))}</span><span class="zfo-in">${esc(wd(x.ci) + " – " + wd(x.co) + (when ? " " + when : ""))}</span><span class="zfo-ap">${nm(x.o.as)}<small>${inf(x.o)}</small></span>${pr(x.o, diff(x.ci, x.co))}<span class="zfo-go">${esc(zxT("Ezt az időpontot kérem"))}</span></button>`;
    };
    const grid = (l, f) => { vanTag = l.some((o) => o.tag); return `<div class="zfo-g${vanTag ? "" : " nincstag"}" data-n="${l.length}">${l.map(f).join("")}</div>`; };
    const btns = (to, felirat) => `<div class="zfo-b"><button type="button" class="zfb-btn ghost" data-jump="${to}">${esc(zxT(felirat))}</button>${telBtn()}</div>`;
    let h, t, body;
    if (R.length && p && !aptFree(p.id)) {   /* a választott apartman foglalt, de más szabad ugyanazokon a napokon */
      const L = altDates(p.id);
      h = zxA("A(z) {A} apartman ezeken a napokon foglalt", A); t = zxT("Ugyanezeken a napokon ezeket ajánljuk:");
      body = grid(R, card) + (L.length ? `<h4 class="zfo-h2">${esc(zxA("A(z) {A} apartman a legközelebb ekkor szabad:", A))}</h4>` + grid(L, alt) : "");
    } else if (R.length) {
      h = zxT(`Ajánlatunk ${nd} főre`); t = (p && nd > p.cap ? zxA("A(z) {A} apartman önmagában kevés ennyi vendégnek.", A) + " " : "") + zxT("Az ár a teljes ár, idegenforgalmi adóval együtt.");
      body = grid(R, card);
    } else if (!roomFor(cfg.apartments)) {   /* a házban elférnének, de nincs annyi felnőtt, ahány apartman kell */
      const c = cfg.apartments.map((a) => a.cap).sort((x, y) => y - x); let k = 0, sum = 0; while (k < c.length && sum < nd) sum += c[k++];
      h = zxT("Minden apartmanba kell legalább egy felnőtt"); t = zxT(`Ennyi vendéghez legalább ${k} felnőtt szükséges.`); body = btns("pax", "Létszám módosítása ›");
    } else {
      const L = altDates(), cap = fa.map((a) => a.cap).sort((x, y) => y - x).slice(0, st.adults).reduce((c, x) => c + x, 0);
      h = zxT(fa.length ? `Ezeken a napokon ${nd} főnek nincs elég szabad hely` : "Ezeken a napokon minden apartman foglalt");
      t = (fa.length ? zxT(`Ekkor legfeljebb ${cap} fő fér el.`) + " " : "") + zxT(L.length ? "A legközelebbi szabad időpontok:" : "A következő hónapokban ennyi vendégnek nincs szabad időpont. Hívjon minket, segítünk!");
      body = (L.length ? grid(L, alt) : "") + btns("cal", "Más napokat választok ›");
    }
    return `<section class="zfo" data-noi18n aria-label="${esc(h)}">${st.elkelt ? `<p class="zfb-err" role="alert">${esc(zxT("Közben valaki lefoglalta. Ezek a most szabad lehetőségek – a beírt adatai megmaradtak."))}</p>` : ""}${fej(3, esc(h), "bed", true)}<p class="zfo-s"><b>${esc(zxSpan(st.ci, st.co) + " · " + zxT(n + " éjszaka") + " · " + zxT(nd + " fő"))}</b> <span>${esc(t)}</span></p>${body}</section>`;
  }
  /* a továbblépő gomb mindig él: ha még hiányzik valami, oda visz, ahol pótolható */
  function nextBtn(err) {
    const j = (to, t) => `<button type="button" class="zfb-btn ghost" data-jump="${to}">${t}</button>`;
    if (!hasDates()) return j("cal", "Időpont választása ›");
    if (!st.paxOk) return j("pax", "Létszám megadása ›");
    if (err && !roomFor(cfg.apartments)) return j("pax", "Létszám módosítása ›");
    if (err) return !ofrOn() ? j("cal", "Időpont választása ›") : offers(st.ci, st.co).length ? j("ofr", "Ajánlatok megnézése ›") : altDates().length ? j("ofr", "Szabad időpontok ›") : telBtn();
    return `<button type="button" class="zfb-btn" data-next="3">Tovább az adatokhoz ›</button>`;
  }
  function jump(to, ms) {
    if (PH()) { const n = { cal: 1, pax: 2, ofr: 3 }[to]; if (n && n !== st.scr) return goScr(n); }
    const q = { cal: ".zfb-cal", pax: ".zfb-pax", ofr: ".zfo" }[to], t = q && el.querySelector(q); if (!t) return;
    setTimeout(() => { t.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: to === "pax" ? "center" : "start" }); const n = PH() && !ms ? el.querySelector(to === "ofr" ? ".zfo-g" : to === "cal" ? ".zfb-months" : ".zfb-need") : null; if (n) { n.classList.remove("zfd-int"); void n.offsetWidth; n.classList.add("zfd-int"); } }, ms || 0);
  }
  /* telefon: a három képernyő külön szabályai (a gépes nézethez egyik sem nyúl) */
  const zfdTel = (kep) => `@media (max-width:700px){
.zfd{--cs:108px;--ch:56px}
.zfd .zfb-card{background:var(--kr)}
.zfd .zfb-card>.zfb-hd{display:flex;align-items:center;gap:7px;box-sizing:border-box;min-height:calc(60px + env(safe-area-inset-top,0px));padding:calc(6px + env(safe-area-inset-top,0px)) 9px 6px;background:linear-gradient(90deg,#061D3A,#0A2A55 70%)}
.zfd .zfd-hw{display:none}
.zfd .zfb-card>.zfb-hd .zfb-logo{display:block;min-width:0;flex:0 1 auto;padding-inline-start:3px}
.zfd .zfb-card>.zfb-hd .zfb-logo b{display:block;font-size:clamp(19px,5.75vw,24px)!important;line-height:1.1!important;letter-spacing:.035em!important}
.zfd .zfb-card>.zfb-hd .zfb-back,.zfd .zfb-card>.zfb-hd .zfb-x{flex:none;box-sizing:border-box;width:44px!important;height:44px!important;margin:0;padding:0;display:grid;place-items:center;border-radius:50%;border:1.5px solid rgba(255,255,255,.62);background:rgba(255,255,255,.07);box-shadow:none}
.zfd .zfb-back span{display:none}.zfd .zfb-back svg,.zfd .zfb-x svg{width:24px;height:24px}
.zfd .zfb-card>.zfb-hd .zfb-steps{flex:none;margin:0;margin-inline-start:auto;gap:0;padding-inline-end:2px}
.zfd .zfb-steps li,.zfd .zfb-steps li.done{gap:0;opacity:1;color:#CBD8E8}
.zfd .zfb-steps li i{box-sizing:border-box;width:28px;height:28px;font:700 16px/1 Inter,sans-serif;border:2px solid rgba(203,216,232,.8)}
.zfd .zfb-steps li.on i{color:#1D1503;border-color:#F0C24A;background:linear-gradient(180deg,#FBDC78,#E9B32A);transform:scale(1.12);box-shadow:0 0 0 3px rgba(240,194,74,.28)}
.zfd .zfb-steps li.done i{color:#fff;background:#2C9A57;border-color:#2C9A57}
.zfd .zfb-card>.zfb-hd .zfb-steps li+li::before{width:7px;margin:0 2.5px;border-top:2px solid rgba(203,216,232,.6)}
.zfd .zfb-steps li.on::after{left:auto;inset-inline-start:3px;top:-15px}.zfd .zfb-steps li+li.on::after{inset-inline-start:15px}
/* a három képernyő */
.zfd[data-step="1"] .zfb-body,.zfd[data-step="2"] .zfb-body{display:flex;flex-direction:column;padding:0 14px;overflow-x:hidden}
.zfd[data-step="1"] .zfb-body>*,.zfd[data-step="2"] .zfb-body>*{flex:none}
.zfd[data-step="1"] .zfb-cal-wrap,.zfd[data-step="2"] .zfb-cal-wrap{display:block}
.zfd[data-scr="1"] .zfb-side,.zfd[data-scr="1"] .zfo,.zfd[data-scr="1"][data-dated="1"] .zbl,.zfd[data-scr="2"] .zfb-cal,.zfd[data-scr="2"] .zfo,.zfd[data-scr="2"] .zbl,.zfd[data-scr="3"] .zfb-cal-wrap{display:none!important}
.zfd .zfb-body.zfd-lep>*{animation:zfdLep .24s ease-out}
@keyframes zfdLep{from{opacity:0;transform:translateX(16px)}}
/* tihanyi képsáv */
.zfd .zfd-taj{position:relative;height:var(--cs);margin:0 -14px;background:${kep("fejlec-tel")} center top/100% auto no-repeat,#1C64B4}
.zfd .zfd-taj svg{position:absolute;left:0;bottom:-1px;width:100%;height:32px;display:block}
.zfd .zfd-g{display:none}
.zfd .zfb-demo{font-size:15px}.zfd[data-step="1"] .zfb-demo,.zfd[data-step="2"] .zfb-demo{margin:8px 0 0}
.zfd .zfd-h{--ir:42px;gap:0 12px;margin:9px 0 6px;font-size:clamp(24px,7.15vw,28px);line-height:1.14}
.zfd .zfd-h>.zfi{width:39px;height:39px;stroke-width:1.75}
/* 1. képernyő: időpont */
.zfd .zfb-cal{display:flex;flex-direction:column}
.zfd .zfb-cal>*{order:9}.zfd .zfb-cal>.zfa-ban{order:0;margin:2px -4px 4px;padding:9px 14px 13px}.zfd .zfa-boat{width:84px;height:54px}.zfd .zfb-cal>.zfa-inv{order:7;margin:18px 0 0}.zfd .zfb-cal>.zfa-sw{order:8;margin:14px 0 0;gap:9px}.zfd .zfa-sw>span{font-size:17px}.zfd .zfa-sw button{padding:10px 15px 10px 9px;font-size:18px}.zfd .zfa-sw button i{width:27px;height:27px;font-size:15px}.zfd .zfb-cal>.zfa-back{align-self:stretch;justify-content:center;margin:20px 0 0;font-size:18px}
.zfd[data-step="2"]{--cs:27px}.zfd[data-step="2"] .zfd-taj{background:#0A2A55}
.zfd .zfb-cal>.zfd-h{order:1;flex-wrap:wrap;margin-bottom:2px}.zfd .zfb-cal>.zfd-h .zfd-w{flex:1 0 calc(100% - 12px);margin:2px 6px 4px}
.zfd .zfd-tip{display:contents}.zfd .zfd-tip p,.zfd .zfb-common{order:2;margin:0 2px 9px;font-size:17px;line-height:1.4}
.zfd .zfb-months{order:3;margin:0 -5px}
.zfd .zfb-cal>.zfd-torl{order:4;margin:13px 0 2px;padding:7px 12px;font-size:18px;align-self:center}
.zfd .zfd-tip .zfb-open{order:5;margin:14px 2px 0;font-size:18px}.zfd .zfd-tip .zfb-open svg{width:25px;height:25px}
.zfd .zfb-cal>.zfb-legend{order:6;gap:10px 20px!important;margin:14px 2px 0!important;font-size:17px!important}.zfd .zfb-legend i{width:25px!important;height:25px!important}
.zfd .zfb-cal>.zfd-info{order:7}.zfd .zfb-cal>.zfd-note{order:8;margin:14px 2px 0;font-size:17px}
.zfd .zfd-info{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:16px 0 0}
.zfd .zfd-info li{gap:8px;min-width:0;padding:10px 7px 10px 8px;border:1px solid #EDD9A6;border-radius:13px;background:linear-gradient(180deg,#FFFAEE,#FDF2DB);font:650 16px/1.2 Inter,sans-serif;color:#14284A}.zfd .zfd-info li span{min-width:0;overflow-wrap:anywhere}
.zfd .zfd-info .zfi{width:26px;height:26px;stroke:#B07F17;stroke-width:1.9}
.zfd .zfb-month{--hz:4px;padding:5px 8px 11px;border-radius:21px}
.zfd .zfb-mnav{grid-template-columns:52px minmax(0,1fr) 52px}.zfd .zfb-mnav button{width:52px;height:50px}.zfd .zfb-mnav svg{width:32px;height:32px}
.zfd .zfb-month h4{font-size:27px!important;line-height:1.15!important}
.zfd .zfb-wd,.zfd .zfb-days{gap:4px var(--hz)!important}
.zfd .zfb-wd span{font-size:16px!important;letter-spacing:0;padding:1px 0 7px!important}html.zi-rtl .zfd .zfb-wd span{font-size:12.5px!important}
.zfd .zfb-d{height:var(--ch);gap:5px}.zfd .zfb-d b{font-size:22px!important}.zfd .zfb-d small{font-size:15.5px!important}
/* 2. képernyő: létszám */
.zfd[data-step="1"] .zfb-side,.zfd[data-step="2"] .zfb-side{position:static;display:block;padding:0;border:0;border-radius:0;background:none;box-shadow:none}
.zfd .zfb-side>.zfd-h{margin:12px 0 9px;font-size:30px}.zfd .zfb-side>.zfd-h .zfi{width:46px;height:46px;stroke-width:1.6}.zfd .zfb-side>.zfd-h .zfd-w b{background-size:100% 14px,0 0}
.zfd .zfd-lap{gap:14px;margin:0 -4px;padding:16px 13px;border:1px solid #DCE5EE;border-radius:22px;background:#fff;box-shadow:0 8px 24px rgba(11,47,94,.10)}
.zfd .zfb-dwrap .zfb-dates{grid-template-columns:repeat(2,minmax(0,1fr))}
.zfd .zfb-dwrap .zfb-dates div{display:grid;grid-template-columns:32px minmax(0,1fr);column-gap:10px;align-content:center;padding:2px 0 2px 2px}
.zfd .zfb-dwrap .zfb-dates div+div{border-inline-start:1.5px solid #CFD9E4;padding-inline-start:13px}
.zfd .zfb-dwrap .zfb-dates .zfi{grid-row:1/4;align-self:center;width:33px;height:33px;color:#0A2A55}
.zfd .zfd-dl{font-size:18px;font-weight:500;line-height:1.25}.zfd .zfb-dwrap .zfb-dates b{font-size:21px;line-height:1.2}.zfd .zfb-dwrap .zfb-dates em{font-size:18px;line-height:1.25;color:#4F5F73}
.zfd .zfb-dates.hosszu .zfi{display:none}.zfd .zfb-dwrap .zfb-dates.hosszu div{grid-template-columns:minmax(0,1fr)}
.zfd .zfd-n{min-height:54px;margin-top:14px;font-size:25px}.zfd .zfd-n .zfi{width:46px;height:46px}
.zfd .zfb-pax{gap:0}.zfd .zfb-pax>*{margin-top:0}
.zfd .zfb-step{padding:13px 2px}.zfd .zfb-step+.zfb-step{border-top:1.5px solid #E4BC57}
.zfd .zfb-step>div:first-child{min-width:0}.zfd .zfb-step b{font-size:clamp(19px,5.9vw,25px);overflow-wrap:break-word}.zfd .zfb-step small{font-size:18.5px}
.zfd .zfb-st-c{gap:12px}.zfd .zfb-st-c button{width:56px;height:56px;font-size:35px}.zfd .zfb-st-c output{min-width:44px;font-size:37px}
.zfd .zfb-paxok{min-height:64px;margin-top:8px!important;padding:8px 12px;font-size:22px;border-radius:17px}
.zfd .zfb-needmsg{font-size:18px;text-align:center}.zfd .zfb-paxmax{margin:4px 0 10px!important;font-size:18px;line-height:1.4}.zfd .zfb-pax a.zfb-btn{margin-bottom:10px!important}
.zfd .zfb-tip{font-size:17px;line-height:1.45}.zfd .zfb-ok{font-size:18px}
.zfd .zfb-sum{font-size:17px}
/* 3. képernyő: ajánlatok */
.zfd .zfo{margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none}
.zfd .zfo>.zfd-h{margin:12px 0 4px;font-size:29px}.zfd .zfo>.zfd-h .zfi{width:46px;height:46px}.zfd .zfo>.zfd-h .zfd-w{display:none}.zfd .zfo>.zfd-h.hosszu{font-size:24px}.zfd .zfo>.zfd-h.hosszu .zfi{display:none}
.zfd .zfo-s{margin:0 1px 13px;font-size:17px}.zfd .zfo-s b{display:block}.zfd .zfo-s b::after{content:none}
.zfd .zfo-h2{margin:24px 1px 12px;font-size:23px;line-height:1.2}
.zfd .zfo-g,.zfd .zfo-g[data-n]{grid-template-columns:minmax(0,1fr);gap:17px}
.zfd .zfo-c{padding:0 9px 11px;border-radius:21px}
.zfd .zfo-tag{align-self:flex-start;margin:9px 0 8px 9px;min-height:36px;padding:2px 17px;border-radius:12px;font-size:19px}.zfd .zfo-tag.ures{display:none}.zfd .zfo-tag.ures+.zfo-ph{margin-top:9px}
.zfd .zfo-ph{height:112px}
.zfd .zfo-nm,.zfd .zfo-in,.zfd .zfo-ap,.zfd .zfo-pr{margin-left:9px;margin-right:9px}
.zfd .zfo-nm{margin-top:9px;font-size:27px}.zfd .zfo-in{margin-top:2px;font-size:18.5px}.zfd .zfo-ap{margin-top:8px;font-size:20px}.zfd .zfo-ap small{font-size:18.5px}
.zfd .zfo-pr{justify-content:space-between;margin-top:5px;margin-bottom:10px}.zfd .zfo-pr b{font-size:31px}.zfd .zfo-pr small{font-size:18.5px}
.zfd .zfo-go{min-height:56px;font-size:23px;border-radius:16px}
.zfd .zfo-b{margin-top:16px}.zfd .zfo-b .zfb-btn{flex:1 0 100%;box-sizing:border-box}
.zfd .zbl{margin:26px 0 0}.zfd .zfd-lh .zfd-h{margin:0 0 4px}.zfd .zfd-lh .zfd-h .zfi{display:none}.zfd .zfd-lh .zbl-tip{margin:0 1px 14px;font-size:17px;color:#3A4A5E}
.zfd[data-step="1"] .zfb-ntak-in,.zfd[data-step="2"] .zfb-ntak-in{margin:24px 0 0;border:0;text-align:center;font-size:14px}
/* a foglalás vége */
.zfd .zfb-done.dn>section{margin:18px -4px}
.zfd .dn-top{grid-template-columns:94px minmax(0,1fr);justify-items:start;align-items:center;gap:0 14px;padding:15px 16px 17px;text-align:start}
.zfd .zfb-done.dn>.dn-top{margin-top:6px}.zfd .dn-top>img{width:94px;height:94px}.zfd .dn-top>div{display:contents}
.zfd .zfb-done.dn .dn-top h2{font-size:clamp(19px,calc((100vw - 14px)/var(--bt,9)),37px);line-height:1.06}
.zfd .dn-top>div>p{grid-column:1/-1}
.zfd .dn-mit{margin-top:11px;font-size:19px;line-height:1.35}.zfd .dn-mikor{margin-top:3px;font-size:18.5px;line-height:1.4}
.zfd .dn-top .dn-ref{justify-content:flex-start;gap:6px 10px;margin-top:11px;font-size:17.5px}.zfd .dn-top .dn-ref b{padding:6px 12px;font-size:19px}.zfd .dn-top .zfb-status{margin-top:10px}
.zfd .dn-sec{padding:16px 12px 16px}.zfd .dn-h{margin-bottom:17px;font-size:26px}
.zfd .dn-tt{--k:72px;--g:14px;--p:14px;--b:14px}
.zfd .dn-tt ol{gap:var(--g)}.zfd .dn-tt li{grid-template-columns:var(--k) minmax(0,1fr);gap:0 15px;padding:var(--p) var(--b)}
.zfd .dn-tt li>div,.zfd .dn-tt li>.dn-fiz{display:contents}
.zfd .dn-tt li>i{grid-row:1/3}
.zfd .dn-c{grid-column:2;grid-row:1/3;font-size:22px}.zfd .dn-c .dn-d{display:block;margin-top:2px;font-size:18.5px;font-weight:650;white-space:normal}
.zfd .dn-tt li.most .dn-c{grid-row:1;align-self:end}.zfd .dn-tt li.most .dn-fiz strong{grid-column:2;grid-row:2;align-self:start;margin-top:3px;font-size:30px}
.zfd .dn-hat,.zfd .dn-tt small{grid-column:1/-1}.zfd .dn-hat{margin-top:12px;font-size:18px}.zfd .dn-hat b{display:block;margin-top:1px;font-size:21px;line-height:1.25}.zfd .dn-tt small{margin-top:7px;font-size:17px}
.zfd .dn-fiz em{grid-column:1/-1;margin-top:7px;font-size:17px}.zfd .dn-tt li:not(.most) .dn-fiz strong{grid-column:1/-1;margin-top:2px;font-size:25px}
.zfd .dn-fiz .zfb-btn{grid-column:1/-1;width:100%;box-sizing:border-box;min-height:60px;margin-top:13px;padding:8px 14px;border-radius:17px!important;font:750 23px/1.1 Inter,sans-serif!important}
.zfd .dn-tt .dn-mail{gap:13px;margin:16px 0 0;padding:14px 4px 0;font-size:17px}.zfd .dn-tt .dn-mail img{width:52px;height:52px}
.zfd .zfd-wave{height:74px;margin:auto -14px 0}
/* alsó sáv */
.zfd .zfb-card>.zfb-selbar{display:flex;flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:9px;margin:0;padding:11px 14px calc(13px + env(safe-area-inset-bottom,0px))}
.zfd .zfd-bi{justify-content:center;gap:13px}.zfd .zfd-bi>.zfi{width:35px;height:35px;color:#0A2A55}.zfd .zfd-bi b{font-size:21px}.zfd .zfd-bi small{margin-top:2px;font-size:16.5px}
.zfd .zfb-card>.zfb-selbar .zfb-btn{width:100%;box-sizing:border-box;min-height:60px;padding:8px 14px;border-radius:17px!important;font:750 24px/1.1 Inter,sans-serif!important}
.zfd .zfd-bi.hosszu b{font-size:17.5px;font-weight:700;line-height:1.3}
.zfd .zfd-ket{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:13px}
.zfd .zfd-ket .zfd-bi{justify-content:flex-start;gap:10px}.zfd .zfd-ket:has(.halk){grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}.zfd .zfd-ket:has(.halk) .zfd-bi b{font-size:20px}.zfd .zfd-ket.szoveg .zfi{display:none}.zfd .zfd-ket.szoveg .zfd-bi b{font-size:18px}.zfd .zfd-ket .zfi-coin{color:#9A6E12}.zfd .zfd-ket .zfd-bi b{font-size:23px}
.zfd .zfd-ket .zfd-bi small{max-width:132px;font-size:15.5px;line-height:1.25;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.zfd .zfb-card>.zfb-selbar .zfd-ket .zfb-btn{min-height:66px;font-size:21px!important;line-height:1.15!important}
}
/* telefon, a böngésző saját sávjaival (kb. 660–759 képpont magas): alacsonyabb képsáv, sűrűbb naptár, a gomb az időpont mellett */
@media (max-width:700px) and (max-height:779px){
.zfd{--cs:76px;--ch:49px}
.zfd .zfd-taj{background:linear-gradient(90deg,#0A2A55 0,rgba(10,42,85,.72) 5%,rgba(10,42,85,.2) 12%,rgba(10,42,85,0) 17%) right top/271px 82px no-repeat,${kep("fejlec-tel")} right top/271px 82px no-repeat,#0A2A55}
.zfd[data-scr="2"],.zfd[data-scr="3"]{--cs:27px}.zfd:is([data-scr="2"],[data-scr="3"]) .zfd-taj{background:#0A2A55}
.zfd .zfd-taj svg{height:25px}
.zfd .zfb-cal>.zfd-h{flex-wrap:nowrap;margin:3px 0 3px}.zfd .zfb-cal>.zfd-h .zfd-w{flex:1 1 0;margin:0}
.zfd .zfb-mnav button{height:44px}.zfd .zfb-wd span{padding-bottom:4px!important}.zfd .zfb-month{padding:2px 8px 9px}
.zfd[data-scr="1"] .zfb-card>.zfb-selbar{flex-direction:row;flex-wrap:nowrap;align-items:center;gap:12px;padding-top:9px;padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))}
.zfd[data-scr="1"] .zfb-selbar .zfd-bi{flex:1 1 auto;justify-content:flex-start;gap:11px}.zfd[data-scr="1"] .zfb-selbar .zfd-bi b{font-size:19.5px;line-height:1.2}
.zfd[data-scr="1"] .zfb-card>.zfb-selbar .zfb-btn{flex:none;width:auto;max-width:56%;min-height:56px;padding:8px 22px;font-size:22px!important}
.zfd .zfb-side>.zfd-h{margin:0 0 5px}.zfd .zfb-side>.zfd-h .zfi{width:40px;height:40px}.zfd .zfb-need{padding:9px 11px}.zfd .zfb-needmsg{font-size:17px;line-height:1.25}.zfd .zfd-lap{gap:10px;padding:11px 12px}.zfd .zfd-n{min-height:46px;margin-top:10px;font-size:23px}.zfd .zfb-step{padding:9px 2px}.zfd .zfb-paxok{min-height:58px;margin-top:6px!important}
.zfd .zfo>.zfd-h{margin-top:5px}
.zfd .zfb-done.dn>section{margin-block:14px}.zfd .dn-top{padding:10px 15px 13px}.zfd .dn-top>img{width:78px;height:78px}.zfd .dn-top{grid-template-columns:78px minmax(0,1fr)}.zfd .zfb-done.dn .dn-top h2{font-size:clamp(19px,calc((100vw - 14px)/var(--bt,9)),34px)}
.zfd .dn-mit{margin-top:7px}.zfd .dn-mikor{margin-top:1px}.zfd .dn-top .dn-ref{margin-top:8px}.zfd .dn-sec{padding-top:11px}.zfd .dn-h{margin-bottom:12px;font-size:24px}
.zfd .dn-tt{--k:64px;--g:12px;--p:11px}.zfd .dn-tt li.most .dn-fiz strong{margin-top:1px;font-size:28px}.zfd .dn-hat{margin-top:8px}.zfd .dn-tt small{margin-top:5px}.zfd .dn-fiz .zfb-btn{min-height:55px;margin-top:10px}
}
/* egészen alacsony telefonképernyő (pl. iPhone SE a böngésző sávjaival): kép helyett csak az aranyhullám, hogy a naptár és a jóváhagyó gomb is kiférjen */
@media (max-width:700px) and (max-height:619px){
.zfd,.zfd[data-scr="2"],.zfd[data-scr="3"]{--cs:27px;--ch:45px}.zfd .zfd-taj{background:#0A2A55}
.zfd .zfb-mnav button{height:40px}.zfd .zfb-d{gap:3px}.zfd .zfb-d b{font-size:21px!important}
.zfd .zfb-cal>.zfd-h{margin:0 0 2px}.zfd .zfd-n,.zfd .zfb-dwrap .zfb-dates em{display:none}.zfd .zfd-lap{gap:8px;padding:9px 11px}.zfd .zfb-step{padding:6px 2px}.zfd .zfb-st-c button{width:52px;height:52px}.zfd .zfb-paxok{min-height:54px}
.zfd .zfb-card>.zfb-selbar .zfb-btn{min-height:54px}
}
@media (max-width:374px){
.zfd .zfb-card>.zfb-hd{gap:5px;padding-inline:7px}.zfd .zfb-card>.zfb-hd .zfb-logo b{font-size:20px!important;letter-spacing:.03em!important}
.zfd .zfb-card>.zfb-hd .zfb-back,.zfd .zfb-card>.zfb-hd .zfb-x{width:42px!important;height:42px!important}
.zfd .zfb-steps li i{width:25px;height:25px;font-size:14px}.zfd .zfb-card>.zfb-hd .zfb-steps li+li::before{width:5px;margin:0 2px}
.zfd .zfd-h,.zfd .zfb-side>.zfd-h,.zfd .zfo>.zfd-h{font-size:24px}.zfd .zfd-h>.zfi{width:33px;height:33px}
.zfd .zfb-d b{font-size:20px!important}.zfd .zfb-d small{font-size:13.5px!important}.zfd .zfb-month{--hz:3px;padding-inline:5px}
.zfd .zfb-step b{font-size:22px}.zfd .zfb-st-c{gap:7px}.zfd .zfb-st-c button{width:52px;height:52px}.zfd .zfb-st-c output{min-width:38px;font-size:33px}
.zfd .zfd-ket .zfd-bi>.zfi{display:none}.zfd .zfd-info li{font-size:15px}.zfd .zbl-act .zbl-sea{left:calc(50% - 40px)}
}
@media (max-width:345px){.zfd .zfb-card>.zfb-hd .zfb-logo b{font-size:15.5px!important;letter-spacing:.01em!important}}`;
  /* ---------- a foglaló teljes kinézete (a két oldal régi foglaló-stílusai fölé kerül; máshol az oldalon semmit nem módosít) ---------- */
  const ZFD = ((document.currentScript && document.currentScript.src) || "").replace(/[^/]*$/, "");
  const zfdF = (n) => ZFD + n;   /* az előnézet-építő ezt a sort beágyazott fájlokra cseréli */
  function zfdCss() {
    if (document.getElementById("zfd-css")) return;
    const s = document.createElement("style"); s.id = "zfd-css"; const kep = (n) => `url("${zfdF("kep/" + n + ".webp")}")`;
    const betu = [["vietnamese", "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB"], ["greek", "U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF"], ["cyrillic", "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116"],
      ["latin-ext", "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF"], ["latin", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"]];
    const vonal = (w, h, d) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' preserveAspectRatio='none'><defs><linearGradient id='a' x1='0' x2='1' y1='0' y2='0'><stop offset='0' stop-color='#C08A1E'/><stop offset='.45' stop-color='#E3B23C'/><stop offset='1' stop-color='#C6912A'/></linearGradient></defs><path d='${d}' fill='url(#a)'/></svg>`)}")`;
    s.textContent = betu.map(([n, u]) => `@font-face{font-family:"Zephyr Talpas";font-style:normal;font-weight:700;font-display:swap;src:url("${zfdF("betu/source-serif-4-" + n + "-700-normal.woff2")}") format("woff2");unicode-range:${u}}`).join("\n") + `
/* ===== KÖZÖS ALAP ===== */
.zfd{--tal:"Zephyr Talpas",Georgia,"Times New Roman",serif;--n0:#061D3A;--n1:#0A2A55;--ar:#E2B84F;--kr:#FFFDF8}
.zfd .zfi{flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.zfd button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.zfd .zfb-hd{flex:none;color:#fff;border:0;background:var(--n1)}
.zfd .zfb-hd::after{content:none}
.zfd .zfb-back svg,.zfd .zfb-x svg,.zfd .zfb-mnav svg{fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
html.zi-rtl .zfd .zfb-back svg,html.zi-rtl .zfd .zfb-mnav svg{transform:scaleX(-1)}
.zfd .zfb-back:focus-visible,.zfd .zfb-x:focus-visible,.zfd .zfb-mnav button:focus-visible,.zfd .zfb-d:focus-visible,.zfd .zfb-btn:focus-visible,.zfd .zfb-paxok:focus-visible,.zfd .zfb-st-c button:focus-visible{outline:3px solid #2A86D0;outline-offset:2px}
.zfd .zfb-logo b{font-family:var(--tal)!important;font-weight:700!important;background:linear-gradient(180deg,#FFF0BC 0,#EBC25A 48%,#C9922A 100%);-webkit-background-clip:text;background-clip:text;color:transparent;animation:none;white-space:nowrap}
.zfd .zfb-body{flex:1 1 auto;min-height:0;font-size:17px;overscroll-behavior:contain;background:linear-gradient(180deg,#FFFEFB 0,#FEFCF8 45%,#F3F9FD 100%)!important}
.zfd .zfb-h{font-family:var(--tal);font-weight:700;letter-spacing:-.005em;color:var(--n1)}
.zfd .zfb-sec{font-family:var(--tal);font-weight:700;font-size:21px}.zfd .zfb-sec small{font-family:Inter,Manrope,sans-serif}
.zfd .zfd-h{display:flex;align-items:center;margin:0}
.zfd .zfd-h>.zfi{color:#B9861B}
.zfd .zfd-ht{flex:0 1 auto;min-width:0;text-wrap:balance}
.zfd .zfd-w{container-type:inline-size;flex:1 1 0;min-width:0;align-self:center;overflow:hidden}
.zfd .zfd-w b{display:block;background:${vonal(420, 16, "M0 9C70 -1 150 1 226 7 300 13 356 11 420 5 360 15 298 16.500 222 10.500 146 4.500 74 3.500 0 9Z")} left center/calc(100% - var(--ir) - 14px) 15px no-repeat,${kep("iranytu")} right center/var(--ir) var(--ir) no-repeat;height:var(--ir)}
html.zi-rtl .zfd .zfd-w b{transform:scaleX(-1)}
@container (max-width:150px){.zfd .zfd-w b{background-size:0 0,var(--ir) var(--ir)}}
@container (max-width:70px){.zfd .zfd-w b{background:none}}
.zfd .zfd-tip{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 18px;color:#3A4A5E}
.zfd .zfd-tip p{margin:0;font-family:Inter,Manrope,sans-serif;font-weight:550}
.zfd .zfd-tip .zfb-link,.zfd .zfd-torl,.zfd .zfb-common .zfb-link{font-size:inherit;font-weight:650;color:#0B2F5E;text-underline-offset:3px}
.zfd .zfb-open{gap:8px;font-family:Inter,Manrope,sans-serif}.zfd .zfb-open b{font-family:inherit;font-weight:700}
.zfd .zfb-open svg{stroke:#B9861B;width:21px;height:21px}
.zfd .zfd-int{animation:zfdInt .5s ease-in-out 2}
@keyframes zfdInt{0%,100%{transform:none}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
/* naptár */
.zfd .zfb-months{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.zfd .zfb-months[data-n="1"]{grid-template-columns:minmax(0,1fr)}
.zfd .zfb-month{border:1px solid #DCE5EE;background:#fff;box-shadow:0 8px 24px rgba(11,47,94,.10),0 1px 3px rgba(11,47,94,.06)}
.zfd .zfb-mnav{display:grid;grid-template-columns:46px minmax(0,1fr) 46px;align-items:center;margin:0}
.zfd .zfb-mnav button{width:46px;height:46px;border-radius:50%;background:none;color:var(--n1);display:grid;place-items:center;transition:background .15s}
.zfd .zfb-mnav button:hover:not(:disabled){background:#EEF3F9}.zfd .zfb-mnav button:disabled{opacity:.22}
.zfd .zfb-mnav svg{width:27px;height:27px}
.zfd .zfb-month h4{display:block;margin:0!important;text-align:center;font-family:var(--tal)!important;font-weight:700!important;letter-spacing:0;color:#0A2140;text-transform:capitalize}
.zfd .zfb-month h4::before,.zfd .zfb-month h4::after{content:none}
.zfd .zfb-wd{margin:0;border-bottom:1px solid #E3EAF1}
.zfd .zfb-wd span{font-family:Inter,sans-serif;font-weight:700;color:#42526A!important}
.zfd .zfb-days{isolation:isolate;padding-top:6px}
.zfd .zfb-d{aspect-ratio:auto;overflow:visible;border-radius:14px!important;border:1px solid #E1E8F0!important;background:#fff!important;box-shadow:0 1px 2px rgba(11,47,94,.05)}
.zfd .zfb-d b{font-weight:750;line-height:1;color:#0A2140;letter-spacing:-.01em}
.zfd .zfb-d small{font-weight:700;line-height:1;color:#157A34!important;letter-spacing:-.01em}
.zfd .zfb-days .zfb-d:is(:nth-child(7n),:nth-child(7n - 1)):not(.empty):not(.busy):not(.off):not(.in):not(.ci):not(.co):not(.outday){background:#fff!important;border-color:#E1E8F0!important}
.zfd .zfb-days .zfb-d.outday:nth-child(n):not(.empty):not(.busy):not(.off):not(.in):not(.ci):not(.co){background:linear-gradient(135deg,#F8CDC8 0,#FBE3E0 22%,#fff 46%)!important}
.zfd .zfb-d:hover:not(:disabled):not(.ci):not(.co):not(.in){transform:none;border-color:#D4A13A!important;box-shadow:0 0 0 2px rgba(212,161,58,.35)}
.zfd .zfb-d:hover:not(:disabled){transform:none}
.zfd .zfb-d.empty{background:none!important;border:0!important;box-shadow:none}
.zfd .zfb-d.off{background:#F1F4F8!important;border-color:transparent!important}.zfd .zfb-d.off b{color:#A6B2C0;font-weight:600}
.zfd .zfb-d.busy{background:#FBE1DE!important;border-color:#FBE1DE!important;box-shadow:none}.zfd .zfb-d.busy b{color:#A4544B;font-weight:650;text-decoration:none}
/* a kiválasztott napok: egybefüggő arany szalag, a két végén sötétkék nap */
.zfd .zfb-d.in{background:none!important;border-color:transparent!important;box-shadow:none}
.zfd .zfb-d.in::before,.zfd .zfb-d.rng::before{content:"";position:absolute;z-index:-1;inset:-1px calc(var(--hz)/-2 - 1px);width:auto;height:auto;opacity:1;border-radius:0;background:linear-gradient(180deg,#FFECB0,#FBD978)}
.zfd .zfb-d.rng.ci::before{inset-inline-start:50%}.zfd .zfb-d.rng.co::before{inset-inline-end:50%}
.zfd .zfb-d.rng.ci:nth-child(7n)::before,.zfd .zfb-d.rng.co:nth-child(7n + 1)::before,.zfd .zfb-d:not(.rng).ci::before{content:none}
.zfd .zfb-d.in:nth-child(7n)::before{inset-inline-end:-1px;border-start-end-radius:14px;border-end-end-radius:14px}
.zfd .zfb-d.in:nth-child(7n + 1)::before{inset-inline-start:-1px;border-start-start-radius:14px;border-end-start-radius:14px}
.zfd .zfb-d.in b{color:#2A1D02}.zfd .zfb-d.in small{color:#11662A!important}
.zfd .zfb-d.ci,.zfd .zfb-d.co{background:linear-gradient(180deg,#123F7A,#071F41)!important;border-color:#071F41!important;border-radius:14px!important;box-shadow:0 5px 12px rgba(7,31,65,.32)!important}
.zfd .zfb-d.ci b,.zfd .zfb-d.co b{color:#fff}.zfd .zfb-d.ci small,.zfd .zfb-d.co small{color:#FFD769!important}
.zfd .zfb-legend{display:flex!important;flex-wrap:wrap;padding:0;border:0;background:none;box-shadow:none;font-family:Inter,Manrope,sans-serif;font-weight:600;color:#3A4A5E!important}
.zfd .zfb-legend span{gap:8px}.zfd .zfb-legend i{width:21px!important;height:21px!important}
.zfd .zfb-legend .lf{background:#fff!important}.zfd .zfb-legend .lb{background:#FBE1DE!important;border-color:#F3C9C4!important}
.zfd .zfb-legend .ls{background:linear-gradient(180deg,#123F7A,#071F41)!important}.zfd .zfb-legend .lo{background:linear-gradient(135deg,#F8CDC8 0,#FBE3E0 26%,#fff 52%)!important}
.zfd .zfd-note{margin:0;font-family:Inter,Manrope,sans-serif;font-weight:550;line-height:1.45;color:#3A4A5E}
/* napok és létszám */
.zfd .zfd-lap{display:flex;flex-direction:column}
.zfd .zfb-dwrap .zfb-dates{border:0;border-radius:0;overflow:visible}
.zfd .zfb-dwrap .zfb-dates div{border:0;color:#0A2140;font-family:Inter,Manrope,sans-serif}
.zfd .zfb-dwrap .zfb-dates div::before{content:none}
.zfd .zfd-dl::after{content:":"}
.zfd .zfb-dwrap .zfb-dates b{font-weight:750}
.zfd .zfd-n{display:flex;align-items:center;justify-content:center;gap:14px;margin:12px 0 0;border-radius:14px;background:linear-gradient(180deg,#FFF4D8,#FBE5AC);color:#5E430C;font-family:Inter,Manrope,sans-serif}
.zfd .zfd-n .zfi{stroke-width:2.1;color:#7A5712}.zfd .zfd-n b{font-weight:750}
.zfd .zfb-step{gap:10px}.zfd .zfb-step b{font-weight:750;line-height:1.2;color:#0A2140}.zfd .zfb-step small{font-weight:550;color:#4F5F73}
.zfd .zfb-st-c{flex:none}
.zfd .zfb-st-c button{border:2px solid var(--n1);color:var(--n1);background:#fff;font-weight:500;line-height:1}
.zfd .zfb-st-c output{font-family:Inter,sans-serif;font-weight:800;color:#0A2140;line-height:1}
.zfd .zfb-paxok{display:flex;align-items:center;justify-content:center;gap:12px;border:0;border-radius:15px;color:#fff;background:linear-gradient(180deg,#123F7A,#0A2A55);font-family:Inter,Manrope,sans-serif;font-weight:750;line-height:1.15;text-align:center;box-shadow:0 6px 16px rgba(10,42,85,.25)}
.zfd .zfb-paxok:hover{background:linear-gradient(180deg,#17508F,#0E376D)}
.zfd .zfb-paxok.on{border:2px solid #37A265;color:#11542B;background:linear-gradient(180deg,#EDF9F0,#DDF3E3);box-shadow:none}
.zfd .zfb-paxok .zfi{width:1.35em;height:1.35em;stroke-width:3.2;color:#16803C}
.zfd .zfb-need{padding:12px}.zfd .zfb-needmsg{font-family:Inter,Manrope,sans-serif;font-weight:750}
.zfd .zfb-ok{margin:0;padding:0;background:none;color:#1A6B38;font-family:Inter,Manrope,sans-serif;font-weight:700;text-align:center}
.zfd .zfb-side a.zfb-btn,.zfd .zfo-b .zfb-btn,.zfd .zfb-selbar a.zfb-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none}
.zfd .zfb-paxmax{margin:0;font-family:Inter,Manrope,sans-serif;font-weight:700;color:var(--n1)}
/* ajánlatok */
.zfd .zfo{scroll-margin-top:0}
.zfd .zfo>.zfb-err{margin:12px 0 10px;font-family:Inter,Manrope,sans-serif;font-size:16px}
.zfd .zfo-s{margin:0;font-family:Inter,Manrope,sans-serif;font-weight:550;line-height:1.4;color:#3A4A5E}.zfd .zfo-s b{font-weight:750;color:#0A2140}.zfd .zfo-s b::after{content:" · ";font-weight:500}
.zfd .zfo-h2{font-family:var(--tal);font-weight:700;color:var(--n1)}
.zfd .zfo-g{display:grid}
.zfd .zfo-c{all:unset;box-sizing:border-box;position:relative;cursor:pointer;display:flex;flex-direction:column;background:#fff;box-shadow:0 0 0 1px #DCE5EE,0 8px 22px rgba(11,47,94,.10);transition:box-shadow .2s,transform .2s}
.zfd .zfo-c:hover{transform:translateY(-2px);box-shadow:0 0 0 1px #DCB65A,0 14px 30px rgba(11,47,94,.16)}
.zfd .zfo-c:focus-visible{outline:3px solid #2A86D0;outline-offset:4px}
.zfd .zfo-c.sel{box-shadow:0 0 0 3.5px #E2AE2C,0 14px 30px rgba(11,47,94,.14)}
.zfd .zfo-tag{align-self:center;display:inline-flex;align-items:center;justify-content:center;gap:9px;text-align:center;font-family:Inter,Manrope,sans-serif;font-weight:750;font-style:normal;line-height:1.15;color:#4A3305;background:linear-gradient(180deg,#FFF3D2,#FBE6B0)}
.zfd .nincstag .zfo-ph{margin-top:10px}.zfd .zfo-tag.fo{color:#2B1E02;background:linear-gradient(180deg,#FBDC78,#ECB934)}.zfd .zfo-tag.ures{visibility:hidden}
.zfd .zfo-tag .zfi{width:1.3em;height:1.3em}
.zfd .zfo-ph{display:flex;gap:5px}
.zfd .zfo-orb{top:8px;right:8px;width:84px;height:84px}.zfd .zfo-ph:not([data-n="1"]) .zfo-orb{top:7px;right:7px;width:60px;height:60px}.zfd .zfo-ph:not([data-n="1"]) .zfo-orb em{font-size:11px;padding:2px 7px;bottom:-10px}
.zfd .zfo-ph i{position:relative;flex:1;min-width:0;border-radius:3px;background:#0B2F5E center/cover no-repeat}
.zfd .zfo-nm{font-family:var(--tal);font-weight:700;line-height:1.2;color:#0A2140}
.zfd .zfo-in{font-family:Inter,Manrope,sans-serif;font-weight:550;line-height:1.35;color:#4F5F73}
.zfd .zfo-ap{font-family:Inter,Manrope,sans-serif;font-weight:750;line-height:1.35;color:#0A2140}.zfd .zfo-ap small{display:block;font-weight:550;color:#4F5F73}
.zfd .zfo-pr{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 14px}
.zfd .zfo-pr b{font-family:Inter,sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.1;color:#07182C;white-space:nowrap}
.zfd .zfo-pr small{font-family:Inter,Manrope,sans-serif;font-weight:550;color:#4F5F73}
.zfd .zfo-go{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:12px;text-align:center;border-radius:14px;color:#fff;background:linear-gradient(180deg,#123F7A,#0A2A55);font-family:Inter,Manrope,sans-serif;font-weight:750;line-height:1.15}
.zfd .zfo-go .zfi{width:1.35em;height:1.35em;stroke-width:3.2}
.zfd .zfo-c.sel .zfo-go{color:#1D1503;background:linear-gradient(180deg,#F8D364,#E5AF27)}
.zfd .zfo-b{display:flex;flex-wrap:wrap;gap:12px}
html.zi-rtl .zfd .zfo-pr b,html.zi-rtl .zbl-pr b,html.zi-rtl .zfb-selpr{direction:ltr;unicode-bidi:isolate}
html.zi-rtl .zfd .zfd-bi span{unicode-bidi:isolate}
.zfd .zfb-d.busy.ask{cursor:pointer}
/* apartmanlista: a kártyák változatlanok, csak a cím igazodik; a „Naptár és részletek” külön sorban, hogy a kis hajó ne takarja a szöveget */
.zfd .zbl-act .zbl-more{flex:1 0 100%}.zfd .zbl-act button{text-wrap:balance}
.zfd .zfd-lh .zbl-tip{max-width:none}
/* a foglalás vége: siker + hátralévő teendők */
.zfd .zfb-hd .zfb-steps li.on.done i{box-shadow:0 0 0 4px rgba(76,190,120,.32)}
.zfd .zfb-done.dn .dn-top h2{margin:0;font-family:var(--tal);font-weight:700;letter-spacing:-.012em;color:var(--n1);outline:0;text-wrap:balance}
.zfd .dn-h{font-family:var(--tal);font-weight:700;color:var(--n1)}
.zfd .dn-top p{font-family:Inter,Manrope,sans-serif}
.zfd .dn-mit{margin:0;font-weight:550;color:#3A4A5E}.zfd .dn-mit b{display:inline-block;font-weight:750;color:#0A2140}
.zfd .dn-mikor{margin:0;font-weight:650;color:#0A2140}.zfd .dn-mikor span{display:inline-block}
.zfd .dn-top .dn-ref{font-family:Inter,Manrope,sans-serif;font-weight:550}.zfd .dn-top .dn-ref b{font-family:Inter,sans-serif;font-weight:750}
.zfd .dn-tt ol{list-style:none;margin:0;padding:0;display:grid;counter-reset:tt}
.zfd .dn-tt li{position:relative;counter-increment:tt;display:grid;align-items:center;border-radius:20px;font-family:Inter,Manrope,sans-serif;color:#0A2140}
.zfd .dn-tt li.most{background:linear-gradient(180deg,#FFF7DF,#FCE9B4);box-shadow:0 0 0 2.5px #E2AE2C,0 12px 26px rgba(150,104,20,.18)}
.zfd .dn-tt li>i{position:relative;display:block;width:var(--k);height:var(--k);font-style:normal}
.zfd .dn-tt li>i img{display:block;box-sizing:border-box;width:100%;height:100%;padding:6%;border-radius:50%;object-fit:contain;background:radial-gradient(circle at 50% 35%,#fff,#E6EFF8 78%);box-shadow:0 0 0 2.5px #D9B467,0 0 0 5.5px #fff,0 8px 16px rgba(7,29,56,.18)}
.zfd .dn-tt li>i::before{content:counter(tt);position:absolute;z-index:1;inset-inline-start:-13px;top:-9px;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;font:800 19px/1 Inter,sans-serif;color:#0A2140;background:linear-gradient(180deg,#FFE39A,#D3A038);box-shadow:0 0 0 2.5px #fff,0 3px 8px rgba(90,66,20,.35)}
.zfd .dn-tt li+li::before{content:"";position:absolute;inset-inline-start:calc(var(--b) + var(--k)/2 - 2px);top:calc(var(--g)*-1 - var(--p) + 10px);height:calc(var(--g) + var(--p)*2 - 20px);border-inline-start:4px dotted #C9A25A}
.zfd .dn-tt li.most+li::before{top:calc(var(--g)*-1 + 6px);height:calc(var(--g) + var(--p) - 14px)}
.zfd .dn-c{display:block;font-weight:750;line-height:1.2;text-wrap:balance;overflow-wrap:break-word}.zfd .dn-c .dn-d{white-space:nowrap}
.zfd .dn-hat{margin:0;font-weight:600;line-height:1.35;color:#3A4A5E}.zfd .dn-hat b{font-weight:800;color:#B4281F}
.zfd .dn-tt small{display:block;font-weight:500;line-height:1.42;color:#3A4A5E}
.zfd .dn-fiz strong{font-weight:800;letter-spacing:-.02em;line-height:1.1;color:#07182C;white-space:nowrap;font-variant-numeric:tabular-nums}
.zfd .dn-fiz em{font-style:normal;font-weight:550;line-height:1.3;color:#3A4A5E}
html.zi-rtl .zfd .dn-fiz strong{direction:ltr;unicode-bidi:isolate;justify-self:start}
.zfd .dn-tt .dn-mail{display:flex;align-items:center;border-top:2px dashed #D9C48C;font-family:Inter,Manrope,sans-serif;font-weight:500;line-height:1.42;color:#26343F}.zfd .dn-mail b{font-weight:750}
.zfd .fz{scroll-margin-top:16px}
/* SZÉP-kártyák: melyik kártyával hol lehet fizetni */
.zfd .fz-szk{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:20px;border-radius:18px;font-family:Inter,Manrope,sans-serif;text-align:start}
.zfd .fz-szk img,.zfd .fz-szk i{display:block;box-sizing:border-box;width:var(--szk);height:auto;aspect-ratio:420/265;border-radius:calc(var(--szk)*.0405);filter:drop-shadow(0 6px 8px rgba(7,29,56,.30))}
.zfd .fz-szk i{display:grid;place-items:center;font:800 calc(var(--szk)*.2)/1 Inter,sans-serif;color:#0B2F5E;background:linear-gradient(160deg,#fff,#EEF3F9);box-shadow:inset 0 0 0 1.5px #D9B467}
.zfd .fz-szk p{margin:0}.zfd .fz-szk b{display:block;font-weight:750;line-height:1.2;color:#0A2140}.zfd .fz-szk em{font-style:normal;white-space:nowrap}
.zfd .fz-p .fz-way{margin-bottom:26px}
.zfd .fz-szk span{display:block;margin-top:4px;font-weight:550;line-height:1.4;color:#3A4A5E;text-wrap:balance}
.zfd .fz-szk.most{--szk:190px;margin-bottom:26px;padding:16px 22px 16px 16px;background:linear-gradient(180deg,#FFFDF6,#F8F1DF);box-shadow:0 0 0 1px #DCCB9F}
.zfd .fz-szk.most b{font-size:25px}.zfd .fz-szk.most span{font-size:18px}
.zfd .fz-szl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:22px 0 0;padding:0;list-style:none}.zfd .fz-szl.n1{grid-template-columns:minmax(0,1fr)}
.zfd .fz-szl .fz-szk{--szk:128px;gap:16px;padding:14px;background:#EEF4FA}
.zfd .fz-szl b{font-size:18px}.zfd .fz-szl span{font-size:16px}
@media (max-width:700px){
.zfd .fz-szk.most{--szk:112px;gap:12px;margin-bottom:22px;padding:12px}.zfd .fz-szk.most b{font-size:18.5px}.zfd .fz-szk.most span{font-size:17px}
.zfd .fz-szl{grid-template-columns:minmax(0,1fr);gap:10px}.zfd .fz-szl .fz-szk{--szk:112px;gap:12px;padding:12px}.zfd .fz-szl b{font-size:18.5px}.zfd .fz-szl span{font-size:17px}}
.zfd .zfd-wave{flex:none;background:${kep("hullam")} center bottom/100% 100% no-repeat;pointer-events:none}
/* alsó sáv */
.zfd .zfb-card>.zfb-selbar{position:relative;bottom:auto;z-index:5;flex:none;margin:0;border:0;border-top:2px solid var(--ar);border-radius:0;background:var(--kr);box-shadow:0 -10px 26px rgba(11,47,94,.10);backdrop-filter:none;-webkit-backdrop-filter:none;color:#0A2140;font-family:Inter,Manrope,sans-serif}
.zfd .zfb-card>.zfb-selbar[hidden]{display:none}
.zfd .zfd-bi{display:flex;align-items:center;min-width:0}.zfd .zfd-bi>div{min-width:0}
.zfd .zfd-bi b{font-weight:750;line-height:1.25}.zfd .zfd-bi b span{font-weight:inherit}.zfd .zfd-bi b span+span{white-space:nowrap}
.zfd .zfd-bi small{display:block;font-weight:550;line-height:1.35;color:#4F5F73}.zfd .zfd-bi small.zfb-selerr{color:#A3281E;font-weight:650}
.zfd .zfb-selpr{white-space:nowrap}
.zfd .zfb-btn:not(.ghost){background:linear-gradient(180deg,#F8D364 0,#EBB931 55%,#E0A823 100%)!important;color:#1D1503!important;box-shadow:0 7px 18px rgba(200,145,30,.34),inset 0 1px 0 rgba(255,255,255,.55)!important}
.zfd .zfb-btn.halk:not(.ghost){background:#F3E7C6!important;color:#5E4A16!important;box-shadow:inset 0 0 0 1.5px #E2C987!important}
/* ===== GÉP (701 képponttól) ===== */
@media (min-width:701px){
.zfd .zfb-hd{--fh:150px;--sh:66px;position:relative;overflow:hidden;display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:var(--fh) var(--sh);grid-template-areas:"l l l" "b s x";align-items:center;gap:0 24px;padding:0 24px;border-bottom:2px solid var(--ar);--kh:calc(var(--fh) + 20px);--kw:calc(var(--kh)*4.3716);background:linear-gradient(90deg,var(--n0) 0,var(--n0) 1%,rgba(6,29,58,.78) 14%,rgba(6,29,58,.32) 32%,rgba(6,29,58,0) 52%) 100% 0/var(--kw) var(--kh) no-repeat,${kep("fejlec-gep")} 100% 0/var(--kw) var(--kh) no-repeat,var(--n0)}
.zfd .zfb-hd::before{content:"";position:absolute;left:0;right:0;top:calc(var(--fh) + 14px);bottom:0;background:#0A2A55}
.zfd .zfd-hw{position:absolute;left:0;top:calc(var(--fh) - 50px);width:100%;height:66px;display:block}
.zfd .zfb-hd>*:not(.zfd-hw){position:relative;z-index:2}
.zfd .zfb-logo{grid-area:l;justify-self:start;direction:ltr;display:grid;grid-template-columns:auto auto;justify-content:start;column-gap:28px;padding:0 0 30px 34px}
html.zi-rtl .zfd .zfb-logo{justify-self:end}
.zfd .zfb-logo::before{content:"";grid-row:1/3;width:104px;height:85px;background:${kep("vitorla")} center/contain no-repeat}
.zfd .zfb-logo b{align-self:end;font-size:52px!important;line-height:1!important;letter-spacing:.115em!important}
.zfd .zfb-logo span{display:block;align-self:start;margin:7px 0 0 3px;font:650 16.5px/1.1 Inter,sans-serif;letter-spacing:.105em;color:#F6D98A;opacity:1}
.zfd .zfb-back{grid-area:b;height:46px;box-sizing:border-box;gap:10px;padding:0 20px 0 14px;border-radius:999px;border:1.5px solid rgba(246,217,138,.8);background:rgba(6,29,58,.4);box-shadow:none;font:700 17px/1 Inter,sans-serif}
.zfd .zfb-back:hover{background:#164A86}.zfd .zfb-back svg{width:20px;height:20px}.zfd .zfb-back span{display:inline}
.zfd .zfb-steps{grid-area:s;justify-self:start;margin:0;gap:0;min-width:0;flex-wrap:nowrap}
.zfd .zfb-steps li{gap:10px;min-width:0;font:650 18px/1.1 Inter,sans-serif;color:#B4C4D9;opacity:1}
.zfd .zfb-steps li span{display:inline}
.zfd .zfb-steps li.on,.zfd .zfb-steps li.done{color:#fff;opacity:1}.zfd .zfb-steps li.on{font-weight:750}
.zfd .zfb-steps li i{flex:none;width:38px;height:38px;font:700 18px/1 Inter,sans-serif;border:2.5px solid rgba(180,196,217,.8)}
.zfd .zfb-steps li.on i{transform:none;color:#1D1503;border-color:#F0C24A;background:linear-gradient(180deg,#FBDC78,#E9B32A);box-shadow:0 0 0 4px rgba(240,194,74,.22)}
.zfd .zfb-steps li.done i{color:#fff;background:#2C9A57;border-color:#2C9A57}
.zfd .zfb-steps li+li::before{flex:none;width:18px;margin:0 10px;border-top:2.5px solid rgba(180,196,217,.65)}
.zfd .zfb-steps li.on::after{left:auto;inset-inline-start:8px;top:-15px}.zfd .zfb-steps li+li.on::after{inset-inline-start:46px}
.zfd .zfb-x{grid-area:x;width:48px!important;height:48px!important;margin:0;box-sizing:border-box;border:1.5px solid rgba(246,217,138,.8);background:rgba(6,29,58,.4)}
.zfd .zfb-x svg{width:24px;height:24px}
.zfd[data-step="1"] .zfb-body,.zfd[data-step="2"] .zfb-body{padding:0 24px}
.zfd .zfb-ntak-in,.zfd .zfd-taj{display:none}
.zfd .zfd-info{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0;margin:0 -24px;padding:0 14px;min-height:54px;background:linear-gradient(180deg,#FFFAEE,#FDF1D8);border-bottom:1.5px solid #EACB80}
.zfd .zfd-info li{position:relative;gap:11px;margin:0;padding:5px 26px;border:0;border-radius:0;background:none;font:650 17px/1.2 Inter,sans-serif;color:#14284A}
.zfd .zfd-info li+li::before{content:"";position:absolute;inset-inline-start:0;top:15%;height:70%;border-inline-start:2px solid #C4A763}
.zfd .zfd-info .zfi{width:26px;height:26px;stroke:#B07F17;stroke-width:1.9}
.zfd[data-step="1"] .zfb-demo,.zfd[data-step="2"] .zfb-demo{margin:14px 0 0}
.zfd[data-step="1"] .zfb-cal-wrap,.zfd[data-step="2"] .zfb-cal-wrap{grid-template-columns:minmax(0,1fr) 340px;gap:20px;padding-top:12px}
.zfd .zfd-h{--ir:58px;gap:20px;font-size:33px;line-height:1.14;min-height:58px}
.zfd .zfd-h>.zfi{display:none}
.zfd .zfd-tip{margin:2px 2px 12px;font-size:16px}.zfd .zfd-tip p{font-size:16px;line-height:1.35}.zfd .zfb-open{margin:0;font-size:16px}
.zfd .zfb-months{gap:14px}
.zfd .zfb-month{--hz:4px;padding:8px 9px 13px;border-radius:20px}
.zfd .zfb-month h4{font-size:24px!important;line-height:1.2!important}
.zfd .zfb-wd,.zfd .zfb-days{gap:5px var(--hz)!important}
.zfd .zfb-wd span{font-size:14px!important;padding:3px 0 9px!important}html.zi-rtl .zfd .zfb-wd span{font-size:12.5px!important}
.zfd .zfb-d{height:50px;gap:4px}.zfd .zfb-d b{font-size:19px!important}.zfd .zfb-d small{font-size:13.5px!important}
.zfd .zfb-legend{gap:7px 20px!important;margin:13px 4px 0!important;font-size:14.5px!important}
.zfd .zfd-note{margin:9px 4px 0;font-size:15px}
.zfd[data-step="1"] .zfb-side,.zfd[data-step="2"] .zfb-side{top:12px;gap:8px;padding:8px 18px 18px;border:2px solid #E4BC57;border-radius:24px;background:linear-gradient(180deg,#FFFEFA,#FFFBF0);box-shadow:0 10px 28px rgba(11,47,94,.11)}
.zfd .zfb-side .zfd-w b{background-position:left center;background-size:100% 13px,0 0}
.zfd .zfd-lap{gap:13px}
.zfd .zfb-dwrap .zfb-dates{grid-template-columns:minmax(0,1fr);gap:9px}
.zfd .zfb-dwrap .zfb-dates div{flex-direction:row;flex-wrap:wrap;align-items:center;gap:2px 9px;padding:0;font-size:19px;line-height:1.25}
.zfd .zfb-dwrap .zfb-dates .zfi{width:27px;height:27px;margin-inline-end:4px;color:#0A2A55}
.zfd .zfb-dwrap .zfb-dates b{font-size:19px}.zfd .zfb-dwrap .zfb-dates em{display:none}.zfd .zfd-dl{font-weight:500}
.zfd .zfd-n{height:50px;font-size:21px}.zfd .zfd-n .zfi{width:37px;height:37px}
.zfd .zfb-pax{gap:14px;padding-top:14px;border-top:1.5px solid #E4BC57;border-radius:0}
.zfd .zfb-pax.zfb-need{border-top:0;border-radius:16px;margin:0 -9px;padding:12px 10px}.zfd .zfb-needmsg{font-size:15.5px}
.zfd .zfb-step b{font-size:20px}.zfd .zfb-step small{font-size:15px}
.zfd .zfb-st-c{gap:8px}.zfd .zfb-st-c button{width:49px;height:49px;font-size:31px}.zfd .zfb-st-c output{min-width:36px;font-size:30px}
.zfd .zfb-paxok{min-height:56px;padding:8px 12px;font-size:19px}
.zfd .zfb-ok{font-size:15.5px}.zfd .zfd-torl{font-size:15px}.zfd .zfb-paxmax{font-size:15.5px;line-height:1.4}
.zfd .zfo{margin:18px -24px 0;padding:6px 24px 8px;border:0;border-radius:0;box-shadow:none;background:linear-gradient(180deg,rgba(214,234,248,0),rgba(214,234,248,.55) 40%,rgba(214,234,248,0))}
.zfd .zfo-s{margin:2px 2px 14px;font-size:16.5px}
.zfd .zfo-h2{margin:26px 2px 14px;font-size:25px;line-height:1.2}
.zfd .zfo-g{gap:16px;grid-template-columns:repeat(3,minmax(0,1fr))}.zfd .zfo-g[data-n="1"]{grid-template-columns:minmax(0,480px)}.zfd .zfo-g[data-n="2"],.zfd .zfo-g[data-n="4"]{grid-template-columns:repeat(2,minmax(0,1fr))}
.zfd .zfo-c{padding:0 9px 11px;border-radius:20px}
.zfd .zfo-tag{margin:10px 0;min-height:38px;padding:2px 20px;border-radius:12px;font-size:17.5px}
.zfd .zfo-ph{height:148px}.zfd .zfo-g[data-n="2"] .zfo-ph,.zfd .zfo-g[data-n="4"] .zfo-ph{height:170px}
.zfd .zfo-nm,.zfd .zfo-in,.zfd .zfo-ap,.zfd .zfo-pr{margin-left:9px;margin-right:9px}
.zfd .zfo-nm{margin-top:12px;font-size:25px}.zfd .zfo-in{margin-top:3px;font-size:16.5px}.zfd .zfo-ap{margin-top:9px;font-size:17.5px}.zfd .zfo-ap small{font-size:16px}
.zfd .zfo-pr{margin-top:7px;margin-bottom:12px}.zfd .zfo-pr b{font-size:28px}.zfd .zfo-pr small{font-size:16.5px}
.zfd .zfo-go{min-height:54px;font-size:19px}
.zfd .zfo-b{margin-top:18px}
.zfd .zbl-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.zfd .zbl{margin:16px 0 0}.zfd .zfd-lh .zbl-tip{margin:2px 2px 14px;font-size:16px;color:#3A4A5E}
/* a foglalás vége */
.zfd .zfb-done.dn>section{margin-block:22px}
.zfd .dn-top{grid-template-columns:158px minmax(0,1fr);gap:26px;padding:20px 30px}.zfd .dn-top>img{width:158px;height:158px}
.zfd .zfb-done.dn .dn-top h2{font-size:47px;line-height:1.08}
.zfd .dn-mit{margin-top:9px;font-size:20px;line-height:1.35}.zfd .dn-mikor{margin-top:2px;font-size:19px;line-height:1.4}.zfd .dn-top .dn-ref{margin-top:11px;font-size:17px}
.zfd .dn-top .zfb-status{margin-top:10px}
.zfd .dn-sec{padding:18px 26px 20px}.zfd .dn-h{margin-bottom:18px;font-size:28px}
.zfd .dn-tt{--k:84px;--g:12px;--p:13px;--b:18px}
.zfd .dn-tt ol{gap:var(--g)}.zfd .dn-tt li{grid-template-columns:var(--k) minmax(0,1fr) auto;gap:22px;padding:var(--p) 20px var(--p) var(--b)}
html.zi-rtl .zfd .dn-tt li{padding:var(--p) var(--b) var(--p) 20px}
.zfd .dn-c{font-size:21px}.zfd .dn-c .dn-d::before{content:"· "}.zfd .dn-hat{margin-top:5px;font-size:17.5px}.zfd .dn-tt small{margin-top:4px;font-size:16px}
.zfd .dn-fiz{display:grid;justify-items:end;gap:9px;max-width:250px;text-align:end}.zfd .dn-fiz strong{font-size:29px}.zfd .dn-fiz em{font-size:15px;text-wrap:balance}.zfd li:not(.most)>.dn-fiz{gap:3px}.zfd li:not(.most)>.dn-fiz strong{font-size:23px}html.zi-rtl .zfd .dn-fiz strong{justify-self:end}
.zfd .dn-fiz .zfb-btn{min-height:54px;padding:8px 26px;border-radius:15px!important;font:750 19px/1.1 Inter,sans-serif!important}
.zfd .dn-tt .dn-mail{gap:16px;margin:16px 0 0;padding:14px 18px 0;font-size:16.5px}.zfd .dn-tt .dn-mail img{width:54px;height:54px}
.zfd .zfd-wave{height:86px;margin:14px -24px 0}
.zfd .zfb-card>.zfb-selbar{display:flex;flex-wrap:nowrap;justify-content:space-between;gap:22px;padding:14px 24px}
.zfd .zfd-bi{gap:20px}.zfd .zfd-bi>.zfi{width:50px;height:50px;color:#0A2A55}.zfd .zfd-bi b{font-size:25px}.zfd .zfd-bi small{font-size:16.5px}
.zfd .zfb-selbar .zfb-btn{flex:none;box-sizing:border-box;min-height:64px;padding:8px 34px;border-radius:16px!important;font:750 22px/1.1 Inter,sans-serif!important;max-width:46%}
.zfd .zfb-card>.zfb-ntak{flex:none;align-items:center;border:0;padding:9px 24px;font:600 13.5px/1.3 Inter,sans-serif;color:#0A2A55;background:${kep("hullam")} center 0/100% 170% no-repeat,linear-gradient(180deg,#E4F3FC,#C5E4F6)}.zfd .zfb-ntak b{color:#0A2140}
}
@media (min-width:761px){.zfd .zfb-card{width:min(1124px,calc(100vw - 32px));border-radius:26px;border:1.5px solid rgba(226,184,79,.75);background:var(--kr)}}
/* gép, közepes magasságú ablak (laptop): alacsonyabb fejléc és sávok, hogy a naptár kiférjen */
@media (min-width:701px) and (max-height:1000px){
.zfd .zfb-hd{--fh:88px;--sh:56px}
.zfd .zfd-hw{top:calc(var(--fh) - 30px);height:44px}
.zfd .zfb-logo{column-gap:20px;padding:0 0 18px 26px}.zfd .zfb-logo::before{width:68px;height:56px}.zfd .zfb-logo b{font-size:35px!important}.zfd .zfb-logo span{margin-top:5px;font-size:12.5px}
.zfd .zfb-back{height:40px;font-size:16px}.zfd .zfb-x{width:44px!important;height:44px!important}
.zfd .zfb-steps li{font-size:16.5px;gap:9px}.zfd .zfb-steps li i{width:33px;height:33px;font-size:16px}.zfd .zfb-steps li.on::after{inset-inline-start:5px;top:-15px}.zfd .zfb-steps li+li.on::after{inset-inline-start:43px}
.zfd .zfd-info{min-height:44px}.zfd .zfd-info li{font-size:16px;padding:3px 24px}.zfd .zfd-info .zfi{width:23px;height:23px}
.zfd .zfd-h{--ir:50px;font-size:30px;min-height:50px}
.zfd .zfb-card>.zfb-selbar{padding:10px 24px}.zfd .zfb-selbar .zfb-btn{min-height:56px;font-size:20px!important}.zfd .zfd-bi b{font-size:22px}.zfd .zfd-bi small{font-size:15.5px}.zfd .zfd-bi>.zfi{width:42px;height:42px}
.zfd .zfb-card>.zfb-ntak{padding:7px 24px;font-size:13px}
}
@media (min-width:701px) and (max-height:1000px){.zfd .zfb-done.dn>section{margin-block:18px}.zfd .dn-top{grid-template-columns:132px minmax(0,1fr);padding:14px 28px}.zfd .dn-top>img{width:132px;height:132px}.zfd .zfb-done.dn .dn-top h2{font-size:42px}.zfd .dn-mit{margin-top:6px}.zfd .dn-top .dn-ref{margin-top:8px}.zfd .dn-sec{padding:14px 24px 16px}.zfd .dn-h{margin-bottom:15px;font-size:26px}.zfd .dn-tt{--k:74px;--g:8px;--p:11px}.zfd .dn-tt li+li::before{content:none}.zfd .dn-tt .dn-mail{margin-top:12px;padding-top:11px}}
/* laptop böngészőablaka: sűrűbb naptár, hogy egyben látszódjon */
@media (min-width:701px) and (max-height:880px){.zfd .zfb-d{height:44px;gap:3px}.zfd .zfb-month{padding:5px 9px 9px}.zfd .zfd-tip{margin:0 2px 8px}.zfd .zfb-wd span{padding:1px 0 6px!important}.zfd .zfb-mnav button{height:42px}
.zfd[data-step="1"] .zfb-side,.zfd[data-step="2"] .zfb-side{padding:4px 18px 14px}.zfd .zfd-lap{gap:10px}.zfd .zfd-n{height:44px;margin-top:9px}.zfd .zfb-pax{gap:10px;padding-top:11px}.zfd .zfb-paxok{min-height:52px}}
/* gép, alacsony ablak: egysoros fejléc, kép nélkül */
@media (min-width:701px) and (max-height:740px){
.zfd .zfb-hd{grid-template-columns:auto auto minmax(0,1fr) auto;grid-template-rows:60px;grid-template-areas:"b l s x";gap:0 18px;background:linear-gradient(90deg,var(--n0),#0B2F5E)}
.zfd .zfd-hw,.zfd .zfb-hd::before{display:none}
.zfd .zfb-logo,html.zi-rtl .zfd .zfb-logo{justify-self:start;column-gap:12px;padding:0}.zfd .zfb-logo::before{grid-row:1;width:44px;height:36px}.zfd .zfb-logo b{font-size:25px!important;align-self:center}.zfd .zfb-logo span{display:none}
.zfd .zfb-steps{justify-self:end}.zfd .zfb-steps li{font-size:15px;gap:7px}.zfd .zfb-steps li i{width:30px;height:30px;font-size:15px}.zfd .zfb-steps li+li::before{width:10px;margin:0 7px}.zfd .zfb-steps li.on::after{top:-14px;inset-inline-start:4px}.zfd .zfb-steps li+li.on::after{inset-inline-start:28px}
.zfd .zfb-back{height:38px;font-size:15px;padding:0 15px 0 10px}
.zfd .zfb-card>.zfb-selbar{padding:8px 24px}.zfd .zfb-selbar .zfb-btn{min-height:50px}
.zfd .zfd-info{min-height:38px}.zfd .zfd-h{--ir:42px;font-size:27px;min-height:42px}.zfd[data-step="1"] .zfb-cal-wrap,.zfd[data-step="2"] .zfb-cal-wrap{padding-top:8px}.zfd .zfb-d{height:42px}
.zfd .zfb-card>.zfb-ntak{display:none}.zfd .zfb-ntak-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 18px;padding:14px 0 0;font-size:13px;color:#4F5F73}
}
@media (min-width:701px) and (max-width:1120px){.zfd .zbl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.zfd .zfb-wd span{font-size:12.5px!important;letter-spacing:0}html.zi-rtl .zfd .zfb-wd span{font-size:10.5px!important}}
@media (min-width:701px) and (max-width:1120px) and (max-height:740px){.zfd .zfb-steps li:not(.on) span{display:none}.zfd .zfb-steps li+li::before{width:12px;margin:0 7px}}
/* elfordított telefon: teljes képernyő, vékony fejléc és sáv, hogy a tartalomnak is jusson hely */
@media (min-width:701px) and (max-height:520px){
.zfd .zfb-card{width:100vw;max-height:100vh;max-height:100dvh;height:100dvh;border-radius:0;border:0}
.zfd .zfb-hd{grid-template-rows:46px;padding:0 max(16px,env(safe-area-inset-right,0px)) 0 max(16px,env(safe-area-inset-left,0px))}.zfd .zfb-logo::before{width:36px;height:30px}.zfd .zfb-logo b{font-size:21px!important}.zfd .zfb-back{height:34px}.zfd .zfb-x{width:36px!important;height:36px!important}.zfd .zfb-steps li i{width:26px;height:26px;font-size:14px}.zfd .zfb-steps li.on::after{content:none}
.zfd .zfd-info{min-height:36px}
.zfd .zfb-card>.zfb-selbar{padding:5px 18px}.zfd .zfd-bi>.zfi{width:30px;height:30px}.zfd .zfd-bi b{font-size:18px}.zfd .zfd-bi small{font-size:14px;line-height:1.2}.zfd .zfb-selbar .zfb-btn{min-height:44px;padding:4px 24px;font-size:18px!important}
}
/* keskenyebb gép / tábla: a létszám a naptár alá kerül */
@media (min-width:701px) and (max-width:940px){
.zfd[data-step="1"] .zfb-cal-wrap,.zfd[data-step="2"] .zfb-cal-wrap{grid-template-columns:minmax(0,1fr)}
.zfd[data-step="1"] .zfb-side,.zfd[data-step="2"] .zfb-side{position:static}
.zfd .zfo-g,.zfd .zfo-g[data-n],.zfd .zbl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.zfd .zfb-steps li:not(.on) span{display:none}.zfd .zfb-steps li+li::before{width:12px;margin:0 7px}
.zfd .zfd-info li{padding-inline:14px;font-size:15.5px}
.zfd .zfd-bi b{font-size:21px}.zfd .zfb-selbar .zfb-btn{padding-inline:26px;font-size:20px!important}
.zfd .zfb-hd{background:linear-gradient(90deg,var(--n0) 0,var(--n0) 40%,rgba(6,29,58,.6) 50%,rgba(6,29,58,0) 68%) 100% 0/var(--kw) var(--kh) no-repeat,${kep("fejlec-gep")} 100% 0/var(--kw) var(--kh) no-repeat,var(--n0)}
.zfd .dn-c .dn-d{display:block;margin-top:1px;font-size:18px}.zfd .dn-c .dn-d::before{content:none}
}
@media (min-width:701px) and (max-width:940px) and (max-height:740px){.zfd .zfb-hd{background:linear-gradient(90deg,var(--n0),#0B2F5E)}}
@media (hover:none){.zfd .zfb-st-c button:hover:not(:disabled){background:#fff;color:var(--n1);transform:none}.zfd .zfb-st-c button:active:not(:disabled){background:#E6EEF8}.zfd .zfo-c:hover{transform:none}}
@media (prefers-reduced-motion:reduce){.zfd .zfd-int,.zfd .zfb-body.zfd-lep>*{animation:none!important}.zfd .zfo-c,.zfd .zfb-d{transition:none}}
/* ===== TELEFON (≤700 képpont) – KÜLÖN SZABÁLYCSOPORT ===== */
${zfdTel(kep)}`;
    document.head.appendChild(s);
  }
  /* valódi szobafotó a választáshoz (a séta 360°-os képeiből), és átjárás a sétába */
  const BK_PHOTO = { korvett: "korvett-nappali", dingi: "dingi-ulosarok", fregatt: "fregatt-nappali", kaloz: "kaloz-szoba", schooner: "schooner-nappali" };
  /* a fotós listában a kezdőoldal valódi apartmanfotói (változtatás nélkül – a tulajdonos kérése, nov. 9.) */
  const BK_PIC = { korvett: "korvett-nappali", dingi: "dingi-szoba", fregatt: "fregatt-nappali", kaloz: "kaloz-szoba", schooner: "schooner-szoba" };
  const bkPic = (id) => BK_PIC[id] ? ZFD + "kep/galeria/" + BK_PIC[id] + ".jpg" : "";   /* 2026-12-24: a foglaló minden képe a saját mappájában (foglalas/kep) */
  const bkImg = () => ZFD + "kep/korkep/";
  /* létszám elosztása: felnőttek, majd gyermekek körforgásban a szabad helyekre */
  function distrib() {
    const as = selApts(), out = as.map((a) => ({ apt: a.id, a, adults: 0, children: 0 }));
    const put = (k, n) => { let i = 0, guard = 0; while (n > 0 && guard++ < 200) { const o = out[i % out.length]; if (o.adults + o.children < o.a.cap) { o[k]++; n--; } i++; } };
    put("adults", st.adults); put("children", st.children);
    return out;
  }

  /* ---------- további apartman a foglaláshoz (3. lépés): ugyanarra az időszakra, vagy ±1 héttel eltolva, amikor mind szabad ---------- */
  const HU_WDA = ["vasárnapi", "hétfői", "keddi", "szerdai", "csütörtöki", "pénteki", "szombati"];
  const shortD = (s) => { const d = pd(s); return HU_M[d.getMonth()].slice(0, 3) + ". " + d.getDate() + "."; };
  const SW0 = 7, SWMAX = 63;   /* kiinduló keresési sáv (±nap) és a felső határ */
  function shiftFor(id, w) {   /* a legkisebb eltolás (±w nap), amikor a már kiválasztott apartmanok ÉS ez is szabad a teljes, azonos hosszú időszakra */
    const ids = st.apts.concat(id), n = diff(st.ci, st.co), first = addD(cfg.today, cfg.lead_days || 0), last = addD(cfg.today, cfg.horizon_days || 400);
    for (let k = 1; k <= (w || SW0); k++) for (const sg of [-1, 1]) {
      const ci = addD(st.ci, k * sg), co = addD(ci, n); if (ci < first || co > last) continue;
      if (ids.every((x) => freeAll(x, ci, co))) return { ci, co, k: k * sg, n: ids.length };
    }
    return null;
  }
  addEventListener("zephyr-lang", () => { try { if (el && !el.hidden && cfg && st && (st.ready || st.step > 2)) render(); } catch (e) {} });
  /* a panel saját szövegei a kiválasztott nyelven állnak össze (sablon + napnév/dátum a nyelv szerint) */
  const zxLang = () => (window.ZI18N && ZI18N.lang) || "hu";
  const zxT = (hu, r) => { let x = (window.ZI18N && ZI18N.t(hu)) || hu; Object.keys(r || {}).forEach((k) => { x = x.split("{" + k + "}").join(r[k]); }); return x; };
  const zxWd = (dt) => zxLang() === "hu" ? HU_WDA[pd(dt).getDay()] : new Intl.DateTimeFormat(zxLang(), { weekday: "long" }).format(pd(dt));
  const zxD = (dt) => zxLang() === "hu" ? shortD(dt) : new Intl.DateTimeFormat(zxLang(), { month: "short", day: "numeric" }).format(pd(dt));
  const zxNarrow = (dt) => zxLang() === "hu" ? ["V", "H", "K", "Sz", "Cs", "P", "Sz"][pd(dt).getDay()] : new Intl.DateTimeFormat(zxLang(), { weekday: "narrow" }).format(pd(dt));
  const zxLong = (dt) => zxLang() === "hu" ? huDate(dt) : new Intl.DateTimeFormat(zxLang(), { year: "numeric", month: "long", day: "numeric" }).format(pd(dt));
  const zxCap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  /* kis idősáv: soronként az érintett apartmanok foglaltsága; szaggatott keret = a kért időszak, arany = a javasolt */
  function zxTimeline(ids, sh, win) {
    const n = diff(st.ci, st.co);
    let from = addD(st.ci, -(win != null ? win : 2)), to = addD(st.co, win != null ? win : 2);
    if (sh) { if (sh.ci < from) from = addD(sh.ci, -2); if (sh.co > to) to = addD(sh.co, 2); }
    let len = diff(from, to); if (len > 42) { const c = sh ? sh.ci : st.ci; from = addD(c, -14); to = addD(c, 28); len = 42; }
    const days = Array.from({ length: len }, (_, i) => addD(from, i)), today = cfg.today;
    const cell = (id, d) => { const q = (st.maps[id] || {})[d]; const busy = !q || !q.free || d < today; return busy ? "b" : "f"; };
    const inO = (d) => d >= st.ci && d < st.co, inS = (d) => sh && d >= sh.ci && d < sh.co;
    const head = days.map((d) => { const dt = pd(d); return `<span class="zxt-h${dt.getDay() === 0 || dt.getDay() === 6 ? " we" : ""}${dt.getDate() === 1 ? " m1" : ""}"><i>${zxNarrow(d)}</i><b>${dt.getDate()}</b></span>`; }).join("");
    const rows = ids.map((id) => { const a = cfg.apartments.find((x) => x.id === id);
      return `<div class="zxt-r"><span class="zxt-n" style="--ac:${a.color}"><i>${a.no}</i>${esc(a.name)}</span>${days.map((d) => `<span class="zxt-c ${cell(id, d)}${inO(d) ? " o" : ""}${inO(d) && !inO(addD(d, -1)) ? " os" : ""}${inO(d) && !inO(addD(d, 1)) ? " oe" : ""}${inS(d) ? " s" : ""}${inS(d) && !inS(addD(d, -1)) ? " ss" : ""}${inS(d) && !inS(addD(d, 1)) ? " se" : ""}"></span>`).join("")}</div>`; }).join("");
    const mon = zxLang() === "hu" ? HU_M[pd(from).getMonth()].slice(0, 3) + "." : new Intl.DateTimeFormat(zxLang(), { month: "short" }).format(pd(from));
    return `<div class="zxt" style="--n:${len}"><div class="zxt-scroll"><div class="zxt-r zxt-hr"><span class="zxt-n zxt-mon">${esc(zxCap(mon))}</span>${head}</div>${rows}</div>
      <div class="zxt-lg"><span><i class="f"></i>${esc(zxT("szabad"))}</span><span><i class="b"></i>${esc(zxT("foglalt"))}</span><span><i class="o"></i>${esc(zxT("a kért időszak"))}</span>${sh ? `<span><i class="s"></i>${esc(zxT("javasolt időszak"))}</span>` : ""}</div></div>`;
  }
  function addPanel() {
    const others = cfg.apartments.filter((a) => !st.apts.includes(a.id)), n = diff(st.ci, st.co);
    st.sw = st.sw || {};
    const ciWd = pd(st.ci).getDay();
    const art = (a) => `<span class="zfx-art" style="--ac:${a.color}">${shipArt(a.id, a.color, "")}</span>`;
    const card = (a) => {
      if (aptFree(a.id)) { const tot = aptTotal(a.id);
        return `<div class="zfx-apt ok" style="--ac:${a.color}">${art(a)}<div class="zfx-t"><b>${esc(a.name)}</b><small>${capT(a)} · szabad a választott időszakban</small><em>${money(tot)} · ${n} éj</em></div><button type="button" class="zfx-btn" data-addapt="${a.id}">+ Hozzáadom</button></div>`; }
      const w = st.sw[a.id] || SW0, sh = shiftFor(a.id, w), ids = st.apts.concat(a.id);
      const chip = `<span class="zfx-chip" data-noi18n><i class="zfx-radar" aria-hidden="true"></i>${esc(zxT("Keresési sáv: ±{N} nap", { N: w }))}</span>`;
      if (!sh) {
        const nw = Math.min(SWMAX, w + n), can = w < SWMAX;
        return `<div class="zfx-apt na" style="--ac:${a.color}">${art(a)}<div class="zfx-t"><div class="zfx-top"><b>${esc(a.name)}</b>${chip}</div><small>${capT(a)} · ebben az időszakban foglalt</small>
          <p class="zfx-opt none" data-noi18n><span class="zfx-ic" aria-hidden="true">🔎</span><span>${esc(zxT(st.apts.length > 1 ? "±{N} napon belül nincs olyan időszak, amikor a választott apartmanokkal együtt szabad lenne." : "±{N} napon belül nincs olyan időszak, amikor a választott apartmannal együtt szabad lenne.", { N: w }))}</span></p>
          ${zxTimeline(ids, null, Math.min(w, 10))}
          ${can ? `<button type="button" class="zfx-widen" data-widen="${a.id}" data-noi18n><span class="zfx-wi" aria-hidden="true"><i></i><i></i><i></i></span><span><b>${esc(zxT("Keresés kiterjesztése ±{N} napra", { N: nw }))}</b><small>${esc(zxT("+{N} nappal bővítve – ennyi éjszakára foglalsz", { N: nw - w }))}</small></span></button>`
                : `<p class="zfx-opt none" data-noi18n>${esc(zxT("A keresés elérte a foglalható időszak határát."))}</p>`}
        </div></div>`;
      }
      const nwd = pd(sh.ci).getDay(), days = Math.abs(sh.k), wk = days % 7 === 0 && nwd === ciWd;
      const how = zxCap(!wk ? zxT("{WD1} helyett {WD2} érkezéssel", { WD1: zxWd(st.ci), WD2: zxWd(sh.ci) })
        : days === 7 ? zxT(sh.k < 0 ? "Egy héttel korábbi érkezéssel" : "Egy héttel későbbi érkezéssel") : zxT(sh.k < 0 ? "{N} héttel korábbi érkezéssel" : "{N} héttel későbbi érkezéssel", { N: days / 7 }));
      const k1 = sh.k < 0 ? "(1 nappal korábban)" : "(1 nappal később)";
      const when = days === 1 && window.ZI18N && ZI18N.t(k1) !== k1 ? ZI18N.t(k1) : zxT(sh.k < 0 ? "({N} nappal korábban)" : "({N} nappal később)", { N: days });
      const all = sh.n === 2 ? zxT("mindkét apartman szabad:") : zxT("mind a {N} apartman szabad:", { N: sh.n });
      const tot = st.apts.concat(a.id).reduce((t, id) => { let x = 0; for (let d = sh.ci; d < sh.co; d = addD(d, 1)) x += ((st.maps[id] || {})[d] || {}).p || 0; return t + x; }, 0);
      return `<div class="zfx-apt na found" style="--ac:${a.color}">${art(a)}<div class="zfx-t"><div class="zfx-top"><b>${esc(a.name)}</b>${w > SW0 ? chip : ""}</div><small>${capT(a)} · a választott időszakban foglalt</small>
        <p class="zfx-opt" data-noi18n><span class="zfx-ic" aria-hidden="true">✨</span><span><b>${esc(how)}</b> ${esc(when)} ${esc(all)} <b>${esc(zxD(sh.ci))} – ${esc(zxD(sh.co))}</b>, ${esc(zxT("ugyanúgy {N} éj.", { N: diff(sh.ci, sh.co) }))}</span></p>
        ${zxTimeline(ids, sh)}
        <div class="zfx-sum"><span>${esc(zxT("Szállásdíj az új időszakra"))}</span><b>${money(tot)}</b></div>
        <button type="button" class="zfx-btn alt" data-shift="${a.id}|${sh.ci}|${sh.co}">Erre az időszakra váltok és hozzáadom</button></div></div>`;
    };
    const cap = capTotal(), adultErr = st.apts.length > st.adults;
    const fleet = st.apts.map((id) => cfg.apartments.find((x) => x.id === id)).filter(Boolean);
    return `<section class="zfx-panel" aria-label="További apartman">
      <header class="zfx-hd"><div class="zfx-sea" aria-hidden="true"><span class="zfx-fleet">${fleet.map((a) => `<span class="zfx-fl" style="--ac:${a.color}">${shipArt(a.id, a.color, "")}</span>`).join("")}<span class="zfx-fl add">+</span></span><i class="w1"></i><i class="w2"></i></div>
        <div class="zfx-ht"><h3>További apartman ugyanerre az időszakra</h3><p data-noi18n>${esc(zxLong(st.ci))} – ${esc(zxLong(st.co))} · ${esc((window.ZI18N && ZI18N.t(n + " éj")) || n + " éj")}</p></div><button type="button" class="zfx-x" data-addmore="0" aria-label="Bezárás">×</button></header>
      <div class="zfx-list">${others.length ? others.map(card).join("") : `<p class="zfx-opt none">Már minden apartman benne van a foglalásban.</p>`}</div>
      ${st.apts.length > 1 ? `<div class="zfx-guests"><p>Összesen ${cap} férőhely – állítsd be, hányan jöttök:</p>${stepper("adults", st.adults, Math.max(1, st.apts.length), cap - st.children, "Felnőtt", "18 év felett")}${stepper("children", st.children, 0, cap - st.adults, "Gyermek", "18 év alatt")}${adultErr ? `<p class="zfb-selerr">Minden apartmanhoz legalább egy felnőtt vendég kell.</p>` : ""}</div>` : ""}
    </section>`;
  }

  /* ---------- számítás ---------- */
  function rangeOk(ci, co) { return (st.pre ? [cfg.apartments.find((a) => a.id === st.pre)] : cfg.apartments).some((a) => a && freeAll(a.id, ci, co)); }
  function quote() {
    if (!st.ci || !st.co) return null;
    const n = diff(st.ci, st.co); let acc = 0; const per = [], byApt = {};
    for (let d = st.ci; d < st.co; d = addD(d, 1)) {
      let p = 0; st.apts.forEach((id) => { const a = cfg.apartments.find((x) => x.id === id), q = ((st.maps[id] || {})[d] || {}).p || a.price; byApt[id] = (byApt[id] || 0) + q; p += q; });
      acc += p; per.push([d, p]);
    }
    const tax = st.adults * n * cfg.tax, total = acc + tax, dep = depSum(byApt, st.apts, st.adults, n);
    return { n, per, acc, byApt, tax, total, dep, rest: total - dep };
  }
  const PAX_KER = "Kérjük, állítsa be, hányan érkeznek, és nyomja meg a „Létszám jóváhagyása” gombot.";
  function selError() {
    if (!st.ci) return "Válassza ki az érkezés napját a naptárban.";
    if (!st.co) return "Ezután válassza ki a távozás napját.";
    const n = diff(st.ci, st.co);
    if (n < cfg.min_nights) return `Legalább ${cfg.min_nights} éjszakára lehet foglalni.`;
    if (n > cfg.max_nights) return `Online legfeljebb ${cfg.max_nights} éjszakára foglalhat – hosszabb tartózkodáshoz kérjük, hívjon minket: ${cfg.phone}`;
    const fa = freeApts(), cap = fa.reduce((c, a) => c + a.cap, 0);
    if (!fa.length) return "Ebben az időszakban sajnos nincs szabad apartman.";
    if (need() > cap) return `Ebben az időszakban legfeljebb ${cap} főnek van szabad helyünk.`;
    if (!fits(st.ci, st.co)) return "Minden apartmanhoz legalább egy felnőtt vendég kell.";
    if (st.step === 2 && st.pre && !aptFree(st.pre)) return "Ebben az időszakban ez az apartman már foglalt – válasszon másik időpontot, vagy nézze meg a többi apartmant.";
    if (!st.paxOk) return PAX_KER;
    return "";
  }
  /* Balázs, 2026-12-19: a létszámot is jóvá kell hagyni (nem elég a beállított 2 fő) – továbblépni csak a dátum ÉS a létszám
     jóváhagyása után lehet; ami elmaradt, azt pirosan bekarikázzuk, rövid magyarázattal */
  function paxBox() {   /* 2026-12-23: a létszám mindig a ház férőhelyéig állítható, akkor is, ha egy apartman lapjáról indult a vendég */
    const kell = st.ci && st.co && !st.paxOk, cap = houseCap();
    return `<div class="zfb-pax${kell ? " zfb-need" : ""}">${kell ? `<p class="zfb-needmsg" role="alert">Hányan érkeznek? Állítsa be, majd hagyja jóvá!</p>` : ""}
        ${stepper("adults", st.adults, 1, cap - st.children, "Felnőtt", "18 év felett")}
        ${stepper("children", st.children, 0, cap - st.adults, "Gyermek", "18 év alatt")}
        ${need() >= cap ? `<p class="zfb-paxmax">A házban egyszerre ${cap} vendég fér el. Nagyobb társasággal hívjon minket!</p>${telBtn()}` : ""}
        <button type="button" class="zfb-paxok${st.paxOk ? " on" : ""}" data-paxok="1">${st.paxOk ? `${ik("chk")}<span>Létszám jóváhagyva</span>` : "<span>Létszám jóváhagyása</span>"}</button></div>`;
  }
  function datesBox() {
    const need = st.paxOk && !(st.ci && st.co), sor = (l, d, t) => `<div>${ik("cal")}<span class="zfd-dl">${l}</span><b data-noi18n>${d ? esc(zxDay(d)) : "–"}</b><em>${t}</em></div>`;
    return `<div class="zfb-dwrap${need ? " zfb-need" : ""}">${need ? `<p class="zfb-needmsg" role="alert">${st.ci ? "Válassza ki a távozás napját a naptárban!" : "Válassza ki az érkezés és a távozás napját a naptárban!"}</p>` : ""}<div class="zfb-dates${[st.ci, st.co].some((d) => d && zxDay(d).length > 11) || [zxT("Érkezés"), zxT("Távozás")].some((x) => x.length > 9) ? " hosszu" : ""}">${sor("Érkezés", st.ci, esc(cfg.checkin) + "-tól")}${sor("Távozás", st.co, esc(cfg.checkout) + "-ig")}</div>${hasDates() ? `<p class="zfd-n">${ik("bed")}<b>${diff(st.ci, st.co)} éjszaka</b></p>` : ""}</div>`;
  }
  /* foglalt napot választott érkezésnek: mondjuk meg előre, mi következik */
  const askTip = () => st.ci && !st.co && st.map[st.ci] && !st.map[st.ci].free ? "Ez a nap foglalt. Válassza ki a távozás napját is, és megmutatjuk a legközelebbi szabad időpontokat." : "";
  const longTel = () => hasDates() && diff(st.ci, st.co) > cfg.max_nights ? telBtn() : "";   /* a leghosszabb online foglalásnál is tovább: egy koppintással hívható */
  /* az apartmanválasztás hibája (2. lépés) */
  const aptMsg = (cap) => `A kiválasztott ${st.apts.length > 1 ? "apartmanokban" : "apartmanban"} legfeljebb ${cap} fő fér el – ${need()} főhöz válasszon még egy apartmant.`;
  const APT_KER = "Válasszon egy vagy több szabad apartmant.";
  function aptError() {
    if (!st.apts.length) return APT_KER;
    if (capTotal() < need()) return aptMsg(capTotal());
    if (st.apts.length > st.adults) return "Minden apartmanhoz legalább egy felnőtt vendég kell.";
    return "";
  }

  /* ================= A FOGLALÓ KINÉZETE (2026-12-23, a Balázs által jóváhagyott ChatGPT-látványterv szerint) =================
     Gépen egy lap, számozott részekkel: 1. Mikor érkeznének? – 2. Hányan? – 3. Ajánlatunk. Telefonon ugyanez három külön,
     nagybetűs képernyő (st.scr: 1–3), alul mindig egy nagy gombbal. A képek és a talpas címbetű a foglalas/kep és foglalas/betu mappában. */
  const PHQ = window.matchMedia ? window.matchMedia("(max-width: 700px)") : { matches: false }, PH = () => !!PHQ.matches;
  if (PHQ.addEventListener) PHQ.addEventListener("change", () => { if (isOpen() && st && cfg && st.step < 3 && st.ready) render(); });
  const IK = {
    cal: '<rect x="3.2" y="5" width="17.6" height="15.8" rx="3"/><path d="M3.2 10h17.6M8 2.8v4.4M16 2.8v4.4M9.2 15.4h5.6"/>',
    bed: '<path d="M2.8 5.6v13M2.8 15.6h18.4v3M21.2 15.6v-2.3a3.5 3.5 0 0 0-3.5-3.5h-6.5v5.8"/><circle cx="7" cy="11.7" r="2.1"/>',
    ppl: '<circle cx="12" cy="7" r="3.3"/><path d="M5.8 20.6c0-4 2.7-6.7 6.2-6.7s6.2 2.7 6.2 6.7z"/><circle cx="4.7" cy="10.7" r="2.2"/><circle cx="19.3" cy="10.7" r="2.2"/><path d="M1.3 18.4c0-2.3 1.1-3.8 2.9-4.3M22.7 18.4c0-2.3-1.1-3.8-2.9-4.3"/>',
    coin: '<ellipse cx="12" cy="5.4" rx="7.6" ry="2.9"/><path d="M4.4 5.4v4.4c0 1.6 3.4 2.9 7.6 2.9s7.6-1.3 7.6-2.9V5.4M4.4 9.8v4.4c0 1.6 3.4 2.9 7.6 2.9s7.6-1.3 7.6-2.9V9.8M4.4 14.2v4.4c0 1.6 3.4 2.9 7.6 2.9s7.6-1.3 7.6-2.9v-4.4"/>',
    star: '<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.4 1.1 6.3L12 17.2l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/>',
    zap: '<path d="M13.4 2.4L4.6 13.6h6l-1.3 8 9.1-11.6h-6.2z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.8V12l3.4 2.1"/>',
    card: '<rect x="2.6" y="5" width="18.8" height="14" rx="2.6"/><path d="M2.6 9.8h18.8"/>', chk: '<path d="M4.4 12.8l5 5L19.8 6.8"/>' };
  const ik = (n) => `<svg class="zfi zfi-${n}" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;
  /* rövid nap: „június 10.” (az évet a naptár mutatja) */
  const zxDay = (s) => zxLang() === "hu" ? HU_M[pd(s).getMonth()] + " " + pd(s).getDate() + "." : new Intl.DateTimeFormat(zxLang(), { month: "long", day: "numeric" }).format(pd(s));
  /* számozott, talpas betűs cím arany hullámvonallal és iránytűvel */
  const fej = (no, t, ic, kesz) => `<h2 class="zfb-h zfd-h zfd-h${no}${t.length > 25 ? " hosszu" : ""}">${ik(ic)}<span class="zfd-ht"${kesz ? " data-noi18n" : ""}>${no ? `<span>${no}. </span>` : ""}<span>${t}</span></span><i class="zfd-w" aria-hidden="true"><b></b></i></h2>`;
  /* az arany szalaghullám: gépen a fejléc képe alatt, telefonon a tihanyi képsáv alján */
  const ARANY = (id) => '<linearGradient id="' + id + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#C98F1E"/><stop offset=".18" stop-color="#F9DF8E"/><stop offset=".42" stop-color="#E0AC33"/><stop offset=".62" stop-color="#FBE7A4"/><stop offset=".84" stop-color="#D79D27"/><stop offset="1" stop-color="#F6D472"/></linearGradient>';
  const HULLAM_GEP = `<svg class="zfd-hw" viewBox="0 0 1124 72" preserveAspectRatio="none" aria-hidden="true"><defs>${ARANY("zfdA")}</defs><path d="M0 14C90 38 190 51 300 47 430 42 520 14 650 14 800 14 900 55 1010 53 1060 52 1095 42 1124 27V73H0Z" fill="#0A2A55"/><path d="M0 10C90 34 190 47 300 43 430 38 520 9 650 9 800 9 900 51 1010 49 1060 48 1095 38 1124 22V29C1095 45 1060 56 1010 57 900 59 800 18 650 18 520 18 430 46 300 51 190 55 90 42 0 18Z" fill="url(#zfdA)"/></svg>`;
  const taj = () => PH() ? `<div class="zfd-taj" aria-hidden="true"><svg viewBox="0 0 390 44" preserveAspectRatio="none"><defs>${ARANY("zfdB")}</defs><path d="M0 9C62 8 122 31 206 31 288 31 338 8 390 11V45H0Z" fill="#FFFDF8"/><path d="M0 9C62 8 122 31 206 31 288 31 338 8 390 11V25C338 24 288 41 206 41 122 41 62 26 0 26Z" fill="#CFE6F6"/><path d="M0 9C62 8 122 31 206 31 288 31 338 8 390 11V19C338 17 288 36 206 36 122 36 62 19 0 20Z" fill="#0A2A55"/><path d="M0 6C62 5 122 28 206 28 288 28 338 5 390 8V13C338 11 288 33 206 33 122 33 62 13 0 13Z" fill="url(#zfdB)"/></svg></div>` : "";
  /* fontos tudnivalók: gépen keskeny sáv a fejléc alatt, telefonon a naptár alatt */
  const tudni = () => `<ul class="zfb-rules zfd-info" aria-label="Fontos tudnivalók">${INST() ? `<li>${ik("zap")}<span>Azonnali foglalás</span></li>` : ""}<li>${ik("clock")}<span>Érkezés 15:00-tól</span></li><li>${ik("clock")}<span>Távozás 10:00-ig</span></li><li class="zfb-csak-hu">${ik("card")}<span>SZÉP-kártya</span></li></ul>`;
  const TORLES = `<button type="button" class="zfb-link zfd-torl" data-clear="1">dátumok törlése</button>`;
  /* a látható hónapok, a lapozó nyilak a hónap neve mellett */
  function honapok() {
    const base = pd(cfg.today), per = window.innerWidth < 760 ? 1 : 2, os = openOffs(), l = os.filter((o) => o >= st.month).slice(0, per);
    const nyil = (k) => `<button type="button" data-m="${k}"${os.some((o) => k < 0 ? o < st.month : o > st.month) ? "" : " disabled"} aria-label="${k < 0 ? "Előző hónap" : "Következő hónap"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${k < 0 ? "M15 4.5L7.5 12l7.5 7.5" : "M9 4.5l7.5 7.5L9 19.5"}"/></svg></button>`;
    return `<div class="zfb-months" data-n="${l.length}">` + l.map((o, i) => { const d = new Date(base.getFullYear(), base.getMonth() + o, 1); return monthGrid(d.getFullYear(), d.getMonth(), i ? "" : nyil(-1), i === l.length - 1 ? nyil(1) : ""); }).join("") + `</div>`;
  }
  const jelek = (egy) => `<div class="zfb-legend"><span><i class="lf"></i>${egy ? "szabad (ár / éj, ezer Ft)" : "van szabad apartman (legkedvezőbb ár / éj, ezer Ft)"}</span><span><i class="lb"></i>${egy ? "foglalt" : "minden apartman foglalt"}</span><span><i class="ls"></i>kiválasztva</span><span><i class="lo"></i>távozási nap – ${esc(cfg.checkin || "15:00")}-tól szabad</span></div>`;
  /* ---- telefon: a három képernyő közti váltás; a fejléc ‹ gombja és a készülék vissza-mozdulata egy képernyővel lép vissza ---- */
  function goScr(n) {
    st.scr = n; render(); const B = el.querySelector(".zfb-body"); B.scrollTop = 0;
    if (PH()) B.classList.add("zfd-lep");
  }
  function vissza() {
    if (!PH() || !st || !cfg || !st.days || st.step > 3) return false;
    if (st.loading) return true;   /* küldés közben nem lépünk el */
    if (st.step === 3) { st.step = st.back || 1; st.err = ""; st.addOpen = false; goScr(st.step === 2 ? 2 : 3); return true; }
    if (st.scr > 1) { goScr(st.scr - 1); return true; }
    if (st.step === 2 && !direct) { toLake(); return true; }
    return false;
  }
  /* ALSÓ SÁV – gépen a választott összeállítás és a továbblépő gomb; telefonon képernyőnként a következő lépés */
  function barHtml() {
    if (!st.days || st.err) return "";
    const err = selError() || aptError(), ajanl = err === APT_KER && ofrOn() && roomFor(cfg.apartments) ? (offers(st.ci, st.co).length ? "Válasszon ajánlatot!" : "Válasszon időpontot!") : "", q = err ? null : quote(), n = hasDates() ? diff(st.ci, st.co) : 0, sel = selApts(), rossz = hasDates() && (n < cfg.min_nights || n > cfg.max_nights);
    const sor = (ic, b, s, hiba) => `<div class="zfd-bi${b.replace(/<[^>]*>/g, "").length > 58 ? " hosszu" : ""}">${ik(ic)}<div><b>${b}</b>${s ? `<small${hiba ? ' class="zfb-selerr"' : ""}>${s}</small>` : ""}</div></div>`;
    const nap = hasDates() ? `<span data-noi18n>${esc(zxSpan(st.ci, st.co))}</span> · <span>${n} éjszaka</span>` : "", nevek = `<span data-noi18n>${esc(sel.map((a) => a.name).join(" + "))}</span>`;
    const go = (k, t, c) => `<button type="button" class="zfb-btn${c || ""}" data-scr="${k}">${t}</button>`, ar = q ? `<span class="zfb-selpr">${money(q.total)}</span>` : "";
    if (!PH()) return (q ? sor("bed", `<span>${sel.length} apartman</span> · <span>${need()} fő</span> · ${ar}`, `${nevek} · ${nap}`) : nap ? sor("cal", nap + (st.paxOk ? ` · <span>${need()} fő</span>` : ""), esc(ajanl || err), err !== PAX_KER && !ajanl) : sor("cal", esc(askTip() || err))) + nextBtn(err);
    if (st.scr === 1) return askTip() ? sor("cal", esc(askTip())) : !hasDates() ? sor("cal", esc(selError())) + `<button type="button" class="zfb-btn halk" data-jump="cal">Tovább ›</button>` : rossz ? sor("cal", nap, esc(selError()), 1) + (longTel() || go(1, "Időpont választása ›", " ghost")) : sor("cal", nap) + go(2, "Tovább ›");
    if (st.scr === 2) return !hasDates() || rossz ? go(1, "Időpont választása ›") : !st.paxOk ? `<button type="button" class="zfb-btn halk" data-jump="pax">Ajánlatok megnézése ›</button>` : st.step === 2 && q ? `<div class="zfd-ket">${sor("coin", ar)}${nextBtn("")}</div>` : go(3, offers(st.ci, st.co).length || !roomFor(cfg.apartments) ? "Ajánlatok megnézése ›" : "Szabad időpontok ›");
    const val = ajanl || (!q && ofrOn() && !offers(st.ci, st.co).length && altDates().length ? "Válasszon időpontot!" : "");   /* a cím már megmondta, miért; itt csak a teendő */
    return q ? `<div class="zfd-ket">${sor("coin", ar, nevek)}${nextBtn("")}</div>` : val ? `<div class="zfd-ket${zxT(val).split(/\s+/).some((x) => x.length > 9) ? " szoveg" : ""}">${sor(ajanl ? "bed" : "cal", val)}<button type="button" class="zfb-btn halk" data-jump="ofr">Tovább az adatokhoz ›</button></div>` : sor("bed", esc(err)) + nextBtn(err);
  }
  /* ---------- megjelenítés ---------- */
  const DRAFT = "zephyr-bk-draft";
  function draftSave() { try { if (!st || !cfg || !st.ready || st.step === 4) return; const f = Object.assign({}, st.form); delete f.accept; delete f.website; localStorage.setItem(DRAFT, JSON.stringify({ t: Date.now(), ci: st.ci, co: st.co, apts: st.apts, adults: st.adults, children: st.children, paxOk: !!st.paxOk, step: st.step === 3 ? 3 : 1, billOwn: !!st.billOwn, form: f })); } catch (e) {} }
  function draftClear() { try { localStorage.removeItem(DRAFT); } catch (e) {} }
  function draftLoad(formOnly) {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT) || "null"); if (!d || Date.now() - d.t > 7 * 864e5) return draftClear();
      if (d.form && typeof d.form === "object") { st.form = Object.assign({}, d.form, st.form); st.billOwn = !!d.billOwn; }
      if (formOnly) return;
      st.adults = Math.max(1, +d.adults || st.adults); st.children = Math.max(0, +d.children || 0); st.paxOk = !!d.paxOk;
      if (d.ci && d.co && d.ci >= addD(cfg.today, cfg.lead_days || 0) && rangeOk(d.ci, d.co)) {
        st.ci = d.ci; st.co = d.co; st.apts = (d.apts || []).filter(aptFree); sortApts(); st.apt = st.apts[0] || null;
        const m0 = pd(cfg.today), m1 = pd(d.ci); st.month = Math.max(0, (m1.getFullYear() - m0.getFullYear()) * 12 + m1.getMonth() - m0.getMonth());
        if (d.step === 3 && st.apts.length && capTotal() >= st.adults + st.children) { st.back = 1; st.step = 3; }
      }
    } catch (e) {}
  }
  function render() {
    steps(); draftSave();
    const bl = el.querySelector(".zfb-back span"); if (bl) { if (!bl.dataset.orig) bl.dataset.orig = bl.textContent; bl.textContent = st.step === 2 && !direct ? "Vissza a tóhoz" : bl.dataset.orig; }
    if (st.step === 1) { paint(viewCal(), barHtml()); return lakeAnim(); }
    if (st.step === 2) return paint(viewAptCal(), barHtml());
    if (st.step === 3) { paint(viewForm()); cimKezd(); el.querySelectorAll(".zxt-scroll").forEach((sc) => { const c = sc.querySelector(".zxt-c.s") || sc.querySelector(".zxt-c.o"); if (c && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = Math.max(0, c.offsetLeft - sc.clientWidth / 3); }); return; }
    if (st.step === 4) return paint(viewDone());
  }
  const PROBA = (() => { try { return (new URLSearchParams(location.search).get("proba") || "").replace(/[^a-f0-9]/g, ""); } catch (e) { return ""; } })();
  /* NYILVÁNOS TESZTLINK (2026-12-20): ?teszt=<kód> – idegenek végigpróbálhatják a foglalást; valódi foglalás nem jön létre (a szerver ellenőrzi a kódot) */
  const TESZT = (() => { try { return (new URLSearchParams(location.search).get("teszt") || "").replace(/[^a-f0-9]/g, ""); } catch (e) { return ""; } })();
  const TESZT_SAV = `<p class="zfb-demo zfb-teszt" style="background:#B3261E;color:#fff;border:0;font-weight:700"><b>TESZTFOGLALÁS</b> – nyugodtan próbálja ki a foglalást! Valódi foglalás nem jön létre, a napok szabadok maradnak, nem kell fizetni, és a visszaigazoló levelet csak Ön kapja meg.</p>`;
  function demoNote() { if (TESZT && !cfg.demo) return TESZT_SAV; if (PROBA && !cfg.demo) return `<p class="zfb-demo" data-noi18n><b>PRÓBAFOGLALÁS</b> – a tulajdonos próbája. Minden levél kimegy a megadott címre, de a foglalás nem zár le napot.</p>`; return cfg.demo ? `<p class="zfb-demo">Bemutató mód – a foglalási rendszer a weboldalra feltöltve, élő naptárral működik. Itt az árak és a foglaltság csak minták.</p>` : ""; }
  /* 2026-12-23: a foglalt nap is megkoppintható (a nyitvatartáson belül, a legkorábbi foglalható naptól) – ilyenkor a legközelebbi szabad időpontokat kínáljuk */
  function askable(d) {
    const f = cfg.season_from, t = cfg.season_to, k = d.slice(5); if (st.common || !st.map[d] || d < firstDay()) return false;
    return !f || !t || (f <= t ? k >= f && k <= t : k >= f || k <= t);
  }
  function monthGrid(y, m, bal, jobb) {
    const first = new Date(y, m, 1), start = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    let html = `<div class="zfb-month"><div class="zfb-mnav">${bal || "<i></i>"}<h4>${y}. ${HU_M[m]}</h4>${jobb || "<i></i>"}</div><div class="zfb-wd">${HU_WD.map((w) => `<span data-i18n="nap:${w}">${w}</span>`).join("")}</div><div class="zfb-days">`;
    for (let i = 0; i < start; i++) html += `<span class="zfb-d empty"></span>`;
    for (let d = 1; d <= days; d++) {
      const ds = ymd(new Date(y, m, d)), x = st.map[ds], prev = st.map[addD(ds, -1)];
      const free = x && x.free, past = ds < cfg.today, coOk = st.ci && !st.co && ds > st.ci && rangeOk(st.ci, ds), ask = askable(ds) || (st.ci && !st.co && ds > st.ci && askable(addD(ds, -1)));
      let cls = "zfb-d", dis = false;
      if (past || !x) { cls += " off"; dis = !coOk && !ask; }
      else if (!free) { cls += ask ? " busy ask" : " busy"; dis = !coOk && !ask; if (prev && prev.free && !(st.ci && !st.co)) cls += " half"; }
      else if (prev && !prev.free && prev.d >= cfg.today && !(st.ci && !st.co)) cls += " outday";   /* távozási nap: délelőtt még az előző vendég, 15:00-tól újra szabad */
      if (st.ci === ds) cls += " ci"; if (st.co === ds) cls += " co"; if (st.ci && st.co && (st.ci === ds || st.co === ds)) cls += " rng";
      if (st.ci && st.co && ds > st.ci && ds < st.co) cls += " in";
      if (st.ci && !st.co && ds > st.ci) cls += coOk ? " can" : " cant";
      if (ds === cfg.today) cls += " today";
      if (st.ci && !st.co && ds > st.ci && !coOk) dis = !free && !ask;
      const price = x && free ? `<small>${Math.round(x.p / 1000)}e</small>` : "";
      html += `<button type="button" class="${cls}" data-day="${ds}"${dis ? " disabled" : ""}${/ outday/.test(cls) ? ` title="Távozási nap: ${esc(cfg.checkin || "15:00")}-tól újra foglalható"` : ""} aria-label="${huDate(ds)}${free ? ", szabad" + (/ outday/.test(cls) ? " (távozási nap, " + (cfg.checkin || "15:00") + "-tól)" : "") + ", " + money(x.p) : ", foglalt"}"><b>${d}</b>${price}</button>`;
    }
    return html + `</div></div>`;
  }
  function stepper(k, v, min, max, label, sub) {
    return `<div class="zfb-step"><div><b>${label}</b><small>${sub}</small></div><div class="zfb-st-c"><button type="button" data-st="${k}" data-v="-1" ${v <= min ? "disabled" : ""} aria-label="kevesebb">−</button><output>${v}</output><button type="button" data-st="${k}" data-v="1" ${v >= max ? "disabled" : ""} aria-label="több">+</button></div></div>`;
  }
  function breakdown(q, compact) {
    if (!q) return "";
    const nights = q.per.map(([d, p]) => `<div><span>${huDate(d)}</span><span>${money(p)}</span></div>`).join("");
    return `<div class="zfb-sum">
      <div class="zfb-row"><span>Szállásdíj · ${q.n} éjszaka${st.apts.length > 1 ? ` · ${st.apts.length} apartman` : ""}</span><b>${money(q.acc)}</b></div>
      ${st.apts.length > 1 ? st.apts.map((id) => { const a = cfg.apartments.find((x) => x.id === id); return `<div class="zfb-row muted sub"><span>${a.no} · ${esc(a.name)}</span><b>${money(q.byApt[id])}</b></div>`; }).join("") : ""}
      <details class="zfb-nights"${compact ? "" : ""}><summary>Napi bontás</summary>${nights}</details>
      <div class="zfb-row"><span>Idegenforgalmi adó<small>${st.adults} fő (18+) × ${q.n} éj × ${money(cfg.tax)}</small></span><b>${money(q.tax)}</b></div>
      ${st.children ? `<div class="zfb-row muted"><span>${st.children} gyermek (18 év alatt) – adómentes</span><b>0 Ft</b></div>` : ""}
      <div class="zfb-row total"><span>Végösszeg</span><b>${money(q.total)}</b></div>
      <div class="zfb-row dep"><span>Előleg (${cfg.deposit_pct}%) – ${cfg.card ? "bankkártyával vagy átutalással" : "átutalással"}, ${INST() ? "a foglalás után azonnal" : "visszaigazolás után"}</span><b>${money(q.dep)}</b></div>
      <div class="zfb-row muted"><span>Fennmaradó összeg érkezéskor</span><b>${money(q.rest)}</b></div>
    </div>`;
  }
  function chips(extra, btn, rm) {
    return `<div class="zfb-chips">` + distrib().map((o) => `<div class="zfb-apt-chip${rm && st.apts.length > 1 ? " has-rm" : ""}" style="--ac:${o.a.color}"><span class="zfb-no">${o.a.no}</span><b>${esc(o.a.name)}</b><small>${extra ? extra : capT(o.a)}${st.apts.length > 1 ? ` · ${o.adults} felnőtt${o.children ? ", " + o.children + " gyermek" : ""}` : ""}</small>${rm && st.apts.length > 1 ? `<button type="button" class="zfx-rm" data-rmapt="${o.apt}" aria-label="${esc(o.a.name)} eltávolítása">×</button>` : ""}</div>`).join("")
      + (btn ? `<button type="button" class="zfb-chip-more" data-go="2">${st.apts.length > 1 ? "apartmanok módosítása" : "+ apartman hozzáadása / másik"}</button>` : "") + `</div>`;
  }
  /* ---------- a tó: felfújt, lebegő apartman-csónakok; ami nem felel meg az időpontnak / létszámnak, elsüllyed ---------- */
  /* süllyedő hajó: ami a kért napokon foglalt (FOGLALT zászló), és ami a társaságnak kicsi, miközben egy nagyobb szabad (MAX. zászló, 2026-12-26) */
  function aptState(a) {
    if (st.ci && st.co && !freeAll(a.id, st.ci, st.co)) return { down: true, why: "Ebben az időszakban foglalt" };
    if (st.ci && st.co && tulKicsi(a, st.ci, st.co)) return { down: true, kicsi: true, why: `legfeljebb ${a.cap} fő` };
    return { down: false, why: need() > a.cap ? `${a.cap} főnek – másikkal együtt` : "" };
  }
  /* a tavon: a névadó hajótípus részletes rajza – árnyalt, domborodó vitorlák varratokkal, kötélzet, árbockosár, deszkázott törzs rézborítással, tatablakok, hab */
  function shipArt(id, c, no) {
    const u = "zs" + id + (no || ""), WD = "#5a3a1e", L = "rgba(11,47,94,.28)", R = "rgba(40,28,16,.55)";
    const S = id === "kaloz" ? `url(#${u}k)` : `url(#${u}s)`;
    const mast = (x, y0, y1, w) => `<path d="M${x} ${y0} V${y1}" stroke="${WD}" stroke-width="${w || 2.4}" stroke-linecap="round"/><path d="M${x - .5} ${y0} V${y1}" stroke="#8a6238" stroke-width=".7" opacity=".7"/>`;
    const yard = (x, y, w) => `<path d="M${x - w / 2} ${y} H${x + w / 2}" stroke="${WD}" stroke-width="1.6" stroke-linecap="round"/>`;
    /* négyszögvitorla: domborodó, árnyalt, függőleges varratok, reffsor */
    const sq = (x, y, w, h, fill) => { const f = fill || S, x0 = x - w / 2, x1 = x + w / 2;
      return `<path d="M${x0} ${y} Q${x} ${y + 3.5} ${x1} ${y} L${x1 - 1.8} ${y + h} Q${x} ${y + h + 5} ${x0 + 1.8} ${y + h} Z" fill="${f}" stroke="${L}" stroke-width=".8"/>`
        + [1, 2, 3].map((k) => `<path d="M${x0 + w * k / 4} ${y + 1.6} Q${x0 + w * k / 4 + .6} ${y + h / 2} ${x0 + w * k / 4} ${y + h + 2.6}" stroke="${L}" stroke-width=".5" fill="none"/>`).join("")
        + `<path d="M${x0 + 1} ${y + h * .3} Q${x} ${y + h * .3 + 3} ${x1 - 1} ${y + h * .3}" stroke="${L}" stroke-width=".5" fill="none" stroke-dasharray="1 1.6"/>${yard(x, y, w + 5)}`; };
    const mastSq = (x, y0, n, w, h, fill) => Array.from({ length: n }, (_, k) => sq(x, y0 + k * (h + 2.5), w + k * 3.5, h, fill)).join("");
    const jib = (x0, y0, x1, y1, x2, y2, fill) => `<path d="M${x0} ${y0} L${x1} ${y1} Q${(x1 + x2) / 2 + 4} ${(y1 + y2) / 2 + 1} ${x2} ${y2} Z" fill="${fill || S}" stroke="${L}" stroke-width=".8"/><path d="M${(x0 + x2) / 2} ${(y0 + y2) / 2} L${x1 - 2} ${y1 - 1}" stroke="${L}" stroke-width=".5"/>`;
    const gaff = (x, y0, y1, w, fill) => `<path d="M${x + 1} ${y0} L${x + w} ${y0 + 6} Q${x + w + 4} ${(y0 + y1) / 2} ${x + w + 2} ${y1} L${x + 1} ${y1} Z" fill="${fill || S}" stroke="${L}" stroke-width=".8"/>${[.33, .66].map((k) => `<path d="M${x + 1} ${y0 + (y1 - y0) * k} L${x + w + 3} ${y0 + 6 + (y1 - y0 - 6) * k}" stroke="${L}" stroke-width=".5"/>`).join("")}<path d="M${x} ${y0} L${x + w + 1} ${y0 + 6}" stroke="${WD}" stroke-width="1.4"/><path d="M${x} ${y1} L${x + w + 3} ${y1}" stroke="${WD}" stroke-width="1.6"/>`;
    const nest = (x, y) => `<path d="M${x - 5} ${y} h10 l-1.5 4 h-7 Z" fill="${WD}"/><path d="M${x - 5} ${y} h10" stroke="#8a6238" stroke-width=".8"/>`;
    const flag = (x, y, col, big) => { const w = big ? 18 : 12; return `<path d="M${x} ${y} L${x + w} ${y + 3} L${x} ${y + 7} Z" fill="${col}"><animate attributeName="d" values="M${x} ${y} L${x + w} ${y + 3} L${x} ${y + 7} Z;M${x} ${y} L${x + w - 2} ${y + 1} L${x} ${y + 7} Z;M${x} ${y} L${x + w} ${y + 4.5} L${x} ${y + 7} Z;M${x} ${y} L${x + w} ${y + 3} L${x} ${y + 7} Z" dur="1.1s" repeatCount="indefinite"/></path>`; };
    const pennant = (x, y, col) => `<path d="M${x} ${y} L${x + 20} ${y + 2} L${x} ${y + 4} Z" fill="${col}"><animate attributeName="d" values="M${x} ${y} L${x + 20} ${y + 2} L${x} ${y + 4} Z;M${x} ${y} L${x + 18} ${y - 1} L${x} ${y + 4} Z;M${x} ${y} L${x + 20} ${y + 2} L${x} ${y + 4} Z" dur=".9s" repeatCount="indefinite"/></path>`;
    const shrouds = (x, yTop, xa, xb, yd) => `<path d="M${x} ${yTop} L${xa} ${yd} M${x} ${yTop} L${xb} ${yd}" stroke="${R}" stroke-width=".6"/>${[.55, .7, .85].map((k) => `<path d="M${x + (xa - x) * k} ${yTop + (yd - yTop) * k} L${x + (xb - x) * k} ${yTop + (yd - yTop) * k}" stroke="${R}" stroke-width=".4"/>`).join("")}`;
    const stay = (x0, y0, x1, y1) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${R}" stroke-width=".6"/>`;
    const ports = (x0, x1, y, n, lit) => Array.from({ length: n }, (_, k) => { const x = x0 + k * (x1 - x0) / (n - 1); return `<rect x="${x - 2.2}" y="${y}" width="4.4" height="3.4" rx=".7" fill="${lit || "#ffd978"}" stroke="#241608" stroke-width=".6"/><path d="M${x - 2.4} ${y - .6} h4.8" stroke="#241608" stroke-width=".6"/>`; }).join("");
    /* törzs: árnyalt test, deszkák, korlát, színcsík, rézborítás a vízvonal alatt */
    const hull = (x0, x1, y, h, col, stripe, sheer) => { const s2 = sheer || 4;
      const P = `M${x0} ${y - s2} Q${(x0 + x1) / 2} ${y + 1} ${x1} ${y - s2 - 3} Q${x1 - 6} ${y + h} ${x1 - 18} ${y + h} L${x0 + 12} ${y + h} Q${x0 + 2} ${y + h * .65} ${x0} ${y - s2} Z`;
      return `<path d="${P}" fill="${col}"/><path d="${P}" fill="url(#${u}h)"/>
        <path d="M${x0 + 10} ${y + h - 3} L${x1 - 16} ${y + h - 3} L${x1 - 18} ${y + h} L${x0 + 12} ${y + h} Z" fill="#b5652b" opacity=".85"/>
        ${[.32, .52, .72].map((k) => `<path d="M${x0 + 4} ${y - s2 + h * k} Q${(x0 + x1) / 2} ${y + 1 + h * k} ${x1 - 6} ${y - s2 - 3 + h * k}" stroke="rgba(0,0,0,.18)" stroke-width=".6" fill="none"/>`).join("")}
        <path d="M${x0 + 1} ${y - s2 + 3.2} Q${(x0 + x1) / 2} ${y + 4.2} ${x1 - 1} ${y - s2}" stroke="${stripe || c}" stroke-width="2.8" fill="none"/>
        <path d="M${x0} ${y - s2} Q${(x0 + x1) / 2} ${y + 1} ${x1} ${y - s2 - 3}" stroke="#e8d3a2" stroke-width="1.3" fill="none"/>`; };
    const stern = (x, y) => `<path d="M${x} ${y} l0 -11 l13 0 l0 11" fill="#2b1a0c" stroke="#d6b36a" stroke-width="1"/><rect x="${x + 2}" y="${y - 8.5}" width="3.2" height="3.4" fill="#ffd978"/><rect x="${x + 7.6}" y="${y - 8.5}" width="3.2" height="3.4" fill="#ffd978"/>`;
    const foam = `<g opacity=".9"><path d="M20 101 Q40 96 60 100 T100 99 T144 100" stroke="#fff" stroke-width="1.6" fill="none" stroke-dasharray="4 5"><animate attributeName="stroke-dashoffset" values="0;-18" dur="1.6s" repeatCount="indefinite"/></path><path d="M140 96 q6 -2 10 1" stroke="#fff" stroke-width="2" fill="none"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" repeatCount="indefinite"/></path></g>`;
    const A = {
      korvett: `${shrouds(52, 20, 40, 64, 80)}${shrouds(78, 14, 66, 90, 80)}${shrouds(102, 24, 92, 114, 80)}${stay(52, 22, 78, 16)}${stay(78, 16, 102, 26)}${stay(102, 26, 140, 68)}
        ${mast(52, 82, 18)}${mast(78, 82, 10)}${mast(102, 82, 22)}${mastSq(52, 26, 3, 22, 13)}${mastSq(78, 20, 3, 26, 14)}${mastSq(102, 30, 3, 20, 12)}${nest(78, 30)}
        ${jib(120, 78, 136, 70, 104, 30)}<path d="M120 77 L142 68" stroke="${WD}" stroke-width="1.8"/>${flag(78, 10, c, 1)}${pennant(52, 16, c)}${flag(102, 20, c)}
        ${hull(24, 142, 84, 16, "#13314f")}${ports(42, 122, 87, 8)}${stern(26, 82)}<path d="M140 76 l6 -3" stroke="#d6b36a" stroke-width="1.6"/>`,
      dingi: `${stay(84, 22, 112, 84)}${stay(84, 22, 60, 86)}${mast(84, 88, 20, 2.2)}
        <path d="M86 22 Q108 48 108 82 L86 82 Z" fill="${S}" stroke="${L}" stroke-width=".8"/><path d="M88 42 Q102 58 104 74 L88 74 Z" fill="${c}" opacity=".88"/>${[46, 60, 72].map((y) => `<path d="M86 ${y} L${86 + (y - 20) * .6} ${y + 2}" stroke="${L}" stroke-width=".5"/>`).join("")}
        <path d="M82 30 Q64 56 60 84 L82 84 Z" fill="${c}" stroke="${L}" stroke-width=".8"/><path d="M80 40 Q70 58 68 78" stroke="rgba(255,255,255,.35)" stroke-width="1.4" fill="none"/>
        <path d="M80 86 L114 84" stroke="${WD}" stroke-width="1.8"/>${hull(54, 118, 90, 9, "#fbf7ec", c, 2)}
        <g transform="translate(96 82)"><circle r="2.8" fill="#ffd9b8"/><path d="M-3 -1.5 q3 -3.5 6 0" fill="#e2483d"/><path d="M0 2.6 v5" stroke="#f2b233" stroke-width="3.4"/><path d="M1 4 l6 -3" stroke="#ffd9b8" stroke-width="1.4"/></g>${flag(84, 18, c)}`,
      fregatt: `${shrouds(44, 14, 32, 58, 80)}${shrouds(74, 8, 60, 88, 80)}${shrouds(102, 16, 92, 114, 80)}${stay(44, 16, 74, 10)}${stay(74, 10, 102, 18)}${stay(102, 18, 152, 62)}${stay(74, 12, 150, 66)}
        ${mast(44, 82, 14)}${mast(74, 82, 6, 2.8)}${mast(102, 82, 16)}${mastSq(44, 20, 3, 24, 14)}${mastSq(74, 14, 4, 28, 13)}${mastSq(102, 22, 3, 22, 13)}${nest(74, 28)}${nest(44, 34)}
        ${jib(120, 78, 146, 64, 104, 26)}${jib(124, 76, 150, 66, 108, 38)}<path d="M120 77 L154 61" stroke="${WD}" stroke-width="2"/>${flag(74, 4, c, 1)}${pennant(44, 10, c)}${pennant(102, 12, c)}
        ${hull(16, 148, 82, 21, "#163a66")}${ports(32, 128, 85, 9)}${ports(36, 124, 92, 8)}${stern(18, 80)}<path d="M146 72 q8 -4 10 2" stroke="#d6b36a" stroke-width="1.8" fill="none"/><circle cx="150" cy="70" r="1.6" fill="#d6b36a"/>`,
      kaloz: `${shrouds(60, 18, 48, 74, 82)}${shrouds(96, 12, 84, 110, 82)}${stay(60, 20, 96, 14)}${stay(96, 14, 136, 70)}
        ${mast(60, 84, 16)}${mast(96, 84, 8, 2.8)}${mastSq(60, 24, 3, 24, 14, `url(#${u}k)`)}${mastSq(96, 18, 3, 28, 15, `url(#${u}k)`)}${nest(96, 30)}
        <g transform="translate(96 44)"><circle r="5.4" fill="#f4f1ea"/><path d="M-3 3.2 h6 v2 h-6 Z" fill="#f4f1ea"/><circle cx="-2" cy="-.6" r="1.5" fill="#141414"/><circle cx="2" cy="-.6" r="1.5" fill="#141414"/><path d="M-.6 1.6 l.6 -1 l.6 1 Z" fill="#141414"/><path d="M-8 8 L8 13 M-8 13 L8 8" stroke="#f4f1ea" stroke-width="2" stroke-linecap="round"/></g>
        ${jib(112, 80, 134, 72, 98, 28, "#262626")}<path d="M114 79 L138 70" stroke="${WD}" stroke-width="1.8"/>
        <path d="M96 8 L114 11 L96 17 Z" fill="#111"><animate attributeName="d" values="M96 8 L114 11 L96 17 Z;M96 8 L112 9 L96 17 Z;M96 8 L114 13 L96 17 Z;M96 8 L114 11 L96 17 Z" dur="1s" repeatCount="indefinite"/></path><circle cx="102" cy="12" r="1.6" fill="#fff"/>${pennant(60, 14, c)}
        ${hull(28, 142, 86, 17, "#4a2f1c", c)}${ports(46, 120, 89, 6, "#e8b04a")}${stern(30, 84)}<circle cx="36" cy="70" r="2.6" fill="#ffd978"><animate attributeName="opacity" values="1;.45;1" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="36" cy="70" r="6" fill="#ffd978" opacity=".18"/>`,
      schooner: `${shrouds(66, 14, 56, 78, 84)}${shrouds(98, 8, 88, 110, 84)}${stay(66, 16, 22, 78)}${stay(98, 10, 66, 16)}
        ${mast(66, 84, 12)}${mast(98, 84, 6)}${gaff(66, 18, 78, 24)}${gaff(98, 12, 78, 26)}${jib(64, 78, 64, 18, 40, 78)}${jib(60, 80, 60, 26, 28, 80, `url(#${u}c)`)}
        <path d="M62 82 L20 80" stroke="${WD}" stroke-width="1.8"/>${flag(98, 6, c)}${pennant(66, 12, c)}
        ${hull(18, 142, 88, 12, "#f4f1e8", c, 3)}<path d="M28 95 Q80 99 132 94" stroke="${c}" stroke-width="1.1" fill="none" opacity=".55"/>${ports(60, 112, 90, 5, "#9fd0ea")}`,
      kadett: `${stay(84, 28, 112, 86)}${stay(84, 28, 64, 88)}${mast(84, 88, 26, 2.2)}<path d="M86 28 Q104 54 104 82 L86 82 Z" fill="${c}" stroke="${L}" stroke-width=".8"/><path d="M82 36 Q70 58 66 84 L82 84 Z" fill="${S}" stroke="${L}" stroke-width=".8"/>${hull(60, 116, 90, 8, "#fbf7ec", c, 2)}`
    };
    return `<svg class="zfl-svg" viewBox="0 0 160 112" aria-hidden="true"><defs>
        <linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e7dcc4"/><stop offset=".45" stop-color="#fffdf6"/><stop offset="1" stop-color="#d9ccb0"/></linearGradient>
        <linearGradient id="${u}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d0d0d"/><stop offset=".5" stop-color="#3a3a3a"/><stop offset="1" stop-color="#111"/></linearGradient>
        <linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}"/><stop offset=".6" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="${c}"/></linearGradient>
        <linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
      <g class="rk2">${A[id] || A.dingi}</g>${foam}
      ${no ? `<g transform="translate(18 24)"><circle r="11" fill="#fff" stroke="${c}" stroke-width="2.4"/><text y="5" text-anchor="middle" font-size="14" font-weight="900" font-family="Manrope, sans-serif" fill="${c}">${no}</text></g>` : ""}
      <ellipse cx="82" cy="106" rx="66" ry="4.5" fill="rgba(7,29,56,.2)"/></svg>`;
  }
  /* elsüllyedt apartman: egyetlen emberi kéz nyúl fel lassan a víz alól, ökölben tartja a zászlórudat, a zászlón „FOGLALT”, és lengeti (csuklóján egy kis hínár) */
  const FLAG_D = ["M31 8 Q50 2 78 9 L78 41 Q52 35 31 40 Z", "M31 8 Q54 14 78 6 L78 38 Q50 46 31 40 Z"];
  const HEM_D = ["M33 10.6 Q51 5 75.6 11.2 L75.6 38.6 Q52 33 33 37.5", "M33 10.6 Q54 16 75.6 8.4 L75.6 35.8 Q50 43.6 33 37.5"];
  const anim = (a, dur) => `<animate attributeName="d" values="${a[0]};${a[1]};${a[0]}" dur="${dur}" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;
  const HAND = `<span class="zfl-hand"><svg viewBox="0 0 80 150" aria-hidden="true"><defs>
      <linearGradient id="zhSkin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9774f"/><stop offset=".22" stop-color="#e2ad86"/><stop offset=".55" stop-color="#f8d6b8"/><stop offset=".82" stop-color="#eebf9a"/><stop offset="1" stop-color="#c88b65"/></linearGradient>
      <linearGradient id="zhSeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbdcc0"/><stop offset=".55" stop-color="#efc29e"/><stop offset="1" stop-color="#d49a73"/></linearGradient>
      <linearGradient id="zhArm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b6754d"/><stop offset=".3" stop-color="#e6b38c"/><stop offset=".62" stop-color="#f4cdac"/><stop offset="1" stop-color="#be7f59"/></linearGradient>
      <linearGradient id="zhWet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#3d8fbf" stop-opacity=".1"/><stop offset="1" stop-color="#1b6896" stop-opacity=".55"/></linearGradient>
      <radialGradient id="zhNail" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff6f2"/><stop offset=".7" stop-color="#f1c4b6"/><stop offset="1" stop-color="#d99d8c"/></radialGradient>
      <linearGradient id="zhFlag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a81c1c"/><stop offset=".18" stop-color="#e03431"/><stop offset=".42" stop-color="#c42424"/><stop offset=".66" stop-color="#e6403b"/><stop offset=".88" stop-color="#c22626"/><stop offset="1" stop-color="#d93330"/></linearGradient>
      <linearGradient id="zhPole" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2c15"/><stop offset=".45" stop-color="#9a6a3e"/><stop offset="1" stop-color="#53321a"/></linearGradient>
      <radialGradient id="zhGold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff2b8"/><stop offset=".5" stop-color="#e2b54e"/><stop offset="1" stop-color="#8a6326"/></radialGradient></defs>
    <g class="zh-arm">
      <rect x="25.7" y="7" width="2.6" height="88" rx="1.3" fill="url(#zhPole)"/><path d="M26.6 14 v18 M27.4 40 v22 M26.8 70 v14" stroke="#3c220f" stroke-width=".35" opacity=".6"/>
      <circle cx="27" cy="5.2" r="3" fill="url(#zhGold)" stroke="#7a5520" stroke-width=".5"/><circle cx="26" cy="4.2" r=".8" fill="#fff" opacity=".8"/>
      <path fill="url(#zhFlag)" stroke="#8e1717" stroke-width=".8" d="${FLAG_D[0]}">${anim(FLAG_D, "1.8s")}</path>
      <path fill="none" stroke="#ffd9d4" stroke-width=".55" stroke-dasharray="1.4 1.1" opacity=".75" d="${HEM_D[0]}">${anim(HEM_D, "1.8s")}</path>
      <rect x="28.2" y="7.2" width="3.4" height="33.6" rx="1.4" fill="#9e1a1a" stroke="#7a1212" stroke-width=".5"/><path d="M28.6 12 h2.6 M28.6 24 h2.6 M28.6 36 h2.6" stroke="#f3d27a" stroke-width="1.1"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 1.6;0 0" dur="1.8s" repeatCount="indefinite"/>
        <text x="55.2" y="28.3" text-anchor="middle" textLength="38" lengthAdjust="spacingAndGlyphs" font-family="Manrope, Arial, sans-serif" font-size="10" font-weight="900" fill="#6e0d0d" opacity=".55">FOGLALT</text>
        <text x="54.6" y="27.6" text-anchor="middle" textLength="38" lengthAdjust="spacingAndGlyphs" font-family="Manrope, Arial, sans-serif" font-size="10" font-weight="900" fill="#fff">FOGLALT</text></g>
      <g transform="translate(27 80) scale(.8) translate(-27 -80)">
        <path d="M19.5 79 C20.6 83.5 22.6 87 23 92 C23.6 110 22 140 21 172 L37 172 C36 140 34.8 110 35.3 92 C35.7 87 38.6 83.5 40 79 Z" fill="url(#zhArm)" stroke="#a46a46" stroke-width=".5"/>
        <path d="M23.2 89.5 q-1.8 2.6 -.2 5.4" stroke="#a46a46" stroke-width=".6" fill="none"/><path d="M22.6 90.4 q-.9 1.6 0 3.2" stroke="#fff" stroke-width=".5" fill="none" opacity=".5"/>
        <path d="M22.6 85.6 Q29 87.6 36.6 85.4 M23 88.2 Q29 89.8 36 88" stroke="#a46a46" stroke-width=".5" fill="none" opacity=".75"/>
        <path d="M31.2 93 C32.8 104 30.4 116 32.2 132 M31.6 106 q2 3 1.4 7" stroke="#8fa8c4" stroke-width=".75" fill="none" opacity=".55"/>
        <path d="M27 92 C27.6 106 27 122 26.4 144" stroke="#fff" stroke-width="1" fill="none" opacity=".28"/><path d="M34 96 C34.6 112 34 128 33.4 148" stroke="#9a5f3d" stroke-width=".8" fill="none" opacity=".35"/>
        ${[[25, 104], [29.5, 112], [24, 121], [32, 127], [27.5, 134], [30, 101]].map(([x, y]) => `<path d="M${x} ${y} l.5 -1.6" stroke="#8c5a3a" stroke-width=".3" opacity=".55"/>`).join("")}
        <path d="M17 60 C16 53 20 50 25 50 L35 50 C39 50 41.5 52.5 41.5 56 L41.5 74 C41.5 79.5 37.5 82 33.5 82 L24 82.5 C19.5 82.5 17.5 79 17.5 75 Z" fill="url(#zhSkin)" stroke="#a46a46" stroke-width=".55"/>
        <path d="M18.6 52.8 Q21.6 50.2 25.6 50.4" stroke="#fff" stroke-width="1" fill="none" opacity=".6" stroke-linecap="round"/><circle cx="20.2" cy="56.2" r=".55" fill="#b47a55" opacity=".6"/>
        ${[[50.3, 16.2, 7.6, 3.6], [57.3, 17, 7.4, 3.6], [64.1, 16.2, 6.9, 3.4], [70.4, 13.8, 6.2, 3.1]].map(([y, w, h, r]) => `<rect x="27" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#zhSeg)" stroke="#a46a46" stroke-width=".55"/><path d="M${29 + w * .25} ${y + 1.3} H${25 + w}" stroke="#fff" stroke-width=".65" opacity=".55" stroke-linecap="round"/><path d="M${28.5} ${y + h - .6} H${25.5 + w}" stroke="#b27750" stroke-width=".45" opacity=".55"/><path d="M${20 + w} ${y + 1} q1.7 ${h / 2 - 1} 0 ${h - 2}" stroke="#a96f4a" stroke-width=".5" fill="none"/><path d="M${21.4 + w} ${y + 1.6} q.9 ${h / 2 - 1.6} 0 ${h - 3.2}" stroke="#c98d68" stroke-width=".35" fill="none"/>`).join("")}
        <path d="M17 73 C15.8 64.5 19.5 58.3 26.5 55.6 L34.6 53.3 C38.4 52.6 40.2 54.8 39.3 57.4 C38.5 59.6 36 60.3 33.3 60.8 L27.6 62.6 C24.6 64 23.4 67.4 23.6 71.6 Z" fill="#7a4628" opacity=".3" transform="translate(.8 1.6)"/>
        <path d="M17 73 C15.8 64.5 19.5 58.3 26.5 55.6 L34.6 53.3 C38.4 52.6 40.2 54.8 39.3 57.4 C38.5 59.6 36 60.3 33.3 60.8 L27.6 62.6 C24.6 64 23.4 67.4 23.6 71.6 Z" fill="url(#zhSkin)" stroke="#a46a46" stroke-width=".55"/>
        <path d="M27.6 56.9 q2.4 .7 4.3 2.8 M29.4 56.4 q1.5 .5 2.6 1.7" stroke="#a96f4a" stroke-width=".5" fill="none"/>
        <ellipse cx="36.6" cy="55.9" rx="2.55" ry="1.75" transform="rotate(-16 36.6 55.9)" fill="url(#zhNail)" stroke="#c48a77" stroke-width=".4"/>
        <path d="M34.6 56.9 q.4 -1.6 1.6 -2.1" stroke="#fff" stroke-width=".5" fill="none" opacity=".9"/><path d="M38.4 54.6 q.9 .9 .7 2.2" stroke="#fffaf6" stroke-width=".45" fill="none"/><circle cx="36" cy="55.2" r=".45" fill="#fff"/>
        <path d="M18.4 67 Q19.6 61.2 24 58.4" stroke="#fff" stroke-width="1" fill="none" opacity=".5" stroke-linecap="round"/>
        <path d="M18.3 74 Q21.6 77.4 26 78.2 M17.6 76.6 C19 80 22 81.6 25 81.8" stroke="#a46a46" stroke-width=".5" fill="none" opacity=".7"/>
        <path d="M41 58 C41.6 64 41.6 70 40.6 77" stroke="#ffe7d4" stroke-width=".9" fill="none" opacity=".6"/>
        <path d="M17.5 60 C17 72 19 80 22 90 C23 120 22 150 21 172 L37 172 C36 150 35 120 36 90 C39 82 41.5 74 41.5 56 Z" fill="url(#zhWet)" opacity=".85"/>
        ${[[21, 63, 1], [33, 52, .8], [38.6, 67, .9], [28.6, 98, 1.1], [24.4, 116, .8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"/><circle cx="${x + .25}" cy="${y + .3}" r="${r * .45}" fill="#9fd2ef" opacity=".7"/>`).join("")}
        <g transform="translate(0 -3)"><g class="zh-weed"><path d="M22.6 93 C26 90 32 90.5 36 93.4 C38 95 38.6 99 37 103 C36 106.5 37.6 110 36.4 114 C35.6 117 36.4 120 35.4 123" stroke="#2f7d3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M22.6 93 C26 90 32 90.5 36 93.4 C38 95 38.6 99 37 103 C36 106.5 37.6 110 36.4 114" stroke="#7cc96f" stroke-width=".7" fill="none" opacity=".8"/>
          <path d="M23 93 C21 97 22.4 101 20.8 105 C19.8 108 21 111 19.8 114" stroke="#3b9145" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="37.4" cy="101" rx="1.4" ry="2.6" fill="#4fa457" transform="rotate(18 37.4 101)"/><ellipse cx="20.6" cy="107" rx="1.2" ry="2.3" fill="#58ad5c" transform="rotate(-14 20.6 107)"/></g></g>
        ${[0, 1, 2, 3].map((k) => `<ellipse cx="${[22, 28.5, 35, 31][k]}" cy="${[84, 91, 98, 76][k]}" rx=".75" ry="1.25" fill="#fff" opacity=".8"><animate attributeName="cy" values="${[84, 91, 98, 76][k]};${[114, 118, 122, 112][k]}" dur="${2 + k * .45}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;.9;0" dur="${2 + k * .45}s" repeatCount="indefinite"/></ellipse>`).join("")}
      </g>
    </g></svg><b class="zfl-collar"></b></span><span class="zfl-splash"><i></i><i></i><i></i></span>`;
  const ZBL_SUNK = new Map(), ZBL_RISE = new Map(), ZBL_MAX = new Set();
  function lakeHtml() {
    const dated = !!(st.ci && st.co), n = dated ? diff(st.ci, st.co) : 0;
    {
      /* LISTA (alapértelmezett, a ChatGPT-vel közös terv szerint): valódi szobafotó, nagy név, létszám, a választott időszak teljes ára, állapot */
      const order = cfg.apartments.slice().sort((x, y) => (dated ? (aptState(x).down ? 1 : 0) - (aptState(y).down ? 1 : 0) : 0));
      const cards = order.map((a) => { const s2 = aptState(a), on = st.apts.includes(a.id), ph = BK_PHOTO[a.id];
        const price = dated && !s2.down ? `<b>${money(aptTotal(a.id))}</b><small>${n} éjszaka</small>` : `<b>${money(a.price)}-tól</b><small>/ éj</small>`;
        /* 3D-s üveggömb a szoba valódi 360°-os képével (mint a VR-foglalásban): lassan forog, rákattintva a sétában körülnézhetsz */
        const orb = ph ? `<button type="button" class="zbl-orb" data-pano="${ph}" aria-label="${esc(a.name)} – megnézem 360°-ban" title="Megnézem 360°-ban"><span class="zbl-orb-in" style="background-image:url('${bkImg()}${ph}-g.jpg')"></span><span class="zbl-orb-gl"></span><span class="zbl-orb-crk"></span><em>360°</em></button>` : "";
        const dn = s2.down && dated, el0 = dn && ZBL_SUNK.has(a.id) ? Date.now() - ZBL_SUNK.get(a.id) : -1, fin = el0 > 12500;
        const kez = s2.kicsi || (!dn && ZBL_MAX.has(a.id)) ? HAND.replace(/>FOGLALT</g, `>MAX. ${a.cap}<`) : HAND;
        if (dn) ZBL_MAX[s2.kicsi ? "add" : "delete"](a.id);
        /* újra szabad: ami el volt süllyedve, az a víz alól emelkedik fel (előtte a kéz lemerül) */
        if (!dn && ZBL_SUNK.has(a.id)) { ZBL_SUNK.delete(a.id); ZBL_RISE.set(a.id, Date.now()); }
        let elR = !dn && ZBL_RISE.has(a.id) ? Date.now() - ZBL_RISE.get(a.id) : -1;
        if (elR > 10500) { ZBL_RISE.delete(a.id); elR = -1; }
        const rising = elR >= 0, zo = el0 > 0 && !fin ? el0 : elR > 60 ? elR : 0;
        return `<div class="zbl-c${on ? " sel" : ""}${fin ? " down sunk" : ""}${rising ? " rise" : ""}"${dn ? ` data-zdn="${a.id}"` : ""} style="--ac:${a.color}${zo ? `;--zo:-${(zo / 1000).toFixed(2)}s` : ""}">${orb}
          <button type="button" class="zbl-main" data-float="${a.id}" data-down="${s2.down ? 1 : ""}" aria-label="${esc(a.name)} – naptár és részletek">
            <span class="zbl-ph"${bkPic(a.id) ? ` style="background-image:url('${bkPic(a.id)}')"` : ""}><i class="zbl-no">${a.no}</i>${s2.down && dated ? `<em class="zbl-tag">${esc(s2.why)}</em>` : on ? `<em class="zbl-tag ok">✓ Kiválasztva</em>` : s2.why && dated ? `<em class="zbl-tag">${esc(s2.why)}</em>` : ""}</span>
            <span class="zbl-t"><b class="zbl-nm">${esc(a.name)}</b><span class="zbl-cap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.9.2 5 2.4 5 5.8"/></svg>${capT(a)}</span><span class="zbl-pr">${price}</span></span></button>
          <div class="zbl-act">${ph ? `<button type="button" class="zbl-360" data-pano="${ph}">Megnézem 360°-ban</button>` : ""}${!s2.down && dated ? `<button type="button" class="zbl-pick" data-float="${a.id}" data-pick="1" aria-pressed="${on}"><span class="zbl-sea" aria-hidden="true"><span class="zbl-boat">${shipArt(a.id, a.color, "")}</span>${dn || rising ? kez : ""}<i class="zbl-wv"></i><b class="zbl-bub"><i></i><i></i><i></i><i></i></b></span>${on ? "✓ Kiválasztva" : "Kiválasztom"}</button><button type="button" class="zbl-more" data-goapt="${a.id}">Naptár és részletek ›</button>` : `<button type="button" class="zbl-pick ghost" data-float="${a.id}"><span class="zbl-sea" aria-hidden="true"><span class="zbl-boat">${shipArt(a.id, a.color, "")}</span>${dn || rising ? kez : ""}<i class="zbl-wv"></i><b class="zbl-bub"><i></i><i></i><i></i><i></i></b></span>${s2.kicsi ? "Létszám módosítása ›" : dated ? "Mikor szabad? ›" : "Szabad napok ›"}</button>`}<button type="button" class="zbl-more zbl-inv" data-jegyzek="${a.id}">Mi van az apartmanban? ›</button></div></div>${PH() && st.want === a.id ? wantHtml() : ""}`; }).join("");
      return `<section class="zbl"><div class="zfd-lh">${fej(0, "Apartmanjaink", "bed")}<p class="zbl-tip">${dated ? "Felül azok, amelyek erre az időszakra szabadok. Koppintson egy kártyára a kiválasztáshoz – nagyobb társaság több apartmant is kijelölhet." : "Adja meg az időpontot – utána a teljes árat látja. Egy kártyára koppintva az apartman saját naptára nyílik."}</p></div>
        <div class="zbl-grid">${cards}${cfg.apartments.some((a) => a.id === "kadett") ? "" : `<div class="zbl-c priv" style="--ac:#f08a24" aria-disabled="true" title="A Kadett saját használatú – nem foglalható, nem látogatható">
          <span class="zbl-ph zbl-ph-priv"><i class="zbl-no">6</i><svg class="zbl-lock" viewBox="0 0 48 48" aria-hidden="true"><path d="M15 22v-6a9 9 0 0 1 18 0v6"/><rect x="11" y="22" width="26" height="19" rx="4"/><circle cx="24" cy="31" r="2.6"/></svg><em class="zbl-tag">Privát</em></span>
          <span class="zbl-t"><b class="zbl-nm">Kadett</b><span class="zbl-cap">4 fős családi apartman · Emelet</span><span class="zbl-pr"><small>Saját használatú lakás – nem foglalható, és a sétában sem látogatható.</small></span></span></div>`}</div></section>`;
    }
  }
  /* süllyedés/emelkedés: az előző állapotból indul, két képkocka múlva vált */
  /* 2026-12-15 (Balázs): foglalt apartman – a hajó 8 mp alatt elsüllyed, a helyén 3 mp alatt kiemelkedik a kéz és lengeti a zászlót,
     a fotó fekete-fehérre vált, a 360°-os gömb betört tükör lesz. Amelyik már elsüllyedt, újrarajzoláskor nem süllyed el újra. */
  function zblAnim() {
    const now = new Set();
    el.querySelectorAll(".zbl-c[data-zdn]").forEach((c) => now.add(c.dataset.zdn));
    [...ZBL_SUNK.keys()].forEach((id) => { if (!now.has(id)) ZBL_SUNK.delete(id); });
    /* ha közben újrarajzolódik a lista, a mozgás onnan folytatódik, ahol tartott (--zo: az eltelt idő) */
    const fresh = [...el.querySelectorAll(".zbl-c[data-zdn]:not(.down)")];
    fresh.forEach((c) => { if (!ZBL_SUNK.has(c.dataset.zdn)) ZBL_SUNK.set(c.dataset.zdn, Date.now()); });
    if (fresh.length) requestAnimationFrame(() => requestAnimationFrame(() => fresh.forEach((c) => c.classList.add("down"))));
    const up = [...el.querySelectorAll(".zbl-c.rise:not(.go)")];
    if (up.length) requestAnimationFrame(() => requestAnimationFrame(() => up.forEach((c) => c.classList.add("go"))));
  }
  function lakeAnim() {
    zblAnim();
    st.prevDown = {};
    el.querySelectorAll(".zfl[data-float]").forEach((b) => { st.prevDown[b.dataset.float] = !!b.dataset.down; });
    requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll(".zfl[data-float]").forEach((b) => b.classList.toggle("down", !!b.dataset.down))));
  }
  /* belépés egy apartmanba (a tavon a csónakra koppintva): a régi felület – az apartman saját naptára, időpont, létszám, ár */
  function enterApt(id) {
    st.pre = id; buildMap();   /* 2026-12-23: a beírt létszám megmarad (eddig az apartman férőhelyére csökkent) */
    if (st.ci && st.co && !freeAll(id, st.ci, st.co)) { st.ci = st.co = null; }
    const m0 = pd(cfg.today), m1 = pd(st.ci || cfg.today); st.month = Math.max(0, (m1.getFullYear() - m0.getFullYear()) * 12 + m1.getMonth() - m0.getMonth());
    if (!st.ci) firstFreeMonth();
    st.step = 2; st.err = ""; fixSel(); goScr(1);
  }
  function toLake() { direct = false; st.pre = null; buildMap(); fixSel(); st.step = 1; goScr(hasDates() ? (st.paxOk ? 3 : 2) : 1); }
  function viewAptCal() {
    const a = preApt() || apt(); if (!a) return viewCal();
    const err = selError(), fit = need() <= a.cap, q = !err && fit ? quote() : null;
    return taj() + demoNote() + `<div class="zfb-cal-wrap">
      <section class="zfb-cal">
        ${direct ? `<button type="button" class="zfa-back" data-closeback="1"><span>‹</span> Vissza a képekhez</button>` : `<button type="button" class="zfa-back" data-lake="1"><span>‹</span> Vissza a tóhoz – másik apartman</button>`}
        <div class="zfa-ban" style="--ac:${a.color}"><div class="zfa-boat">${shipArt(a.id, a.color, "")}</div><div class="zfa-t"><small>Most itt jár:</small><b>${esc(a.name)} apartman</b><span>${a.no}. apartman · ${capT(a)} · ${money(a.price)}-tól / éj</span></div></div>
        <p class="zfa-inv"><button type="button" class="zfb-link" data-jegyzek="${a.id}">Mi van az apartmanban? ›</button></p>
        <div class="zfa-sw"><span>Másik apartman:</span>${cfg.apartments.filter((x) => x.id !== a.id).map((x) => `<button type="button" data-goapt="${x.id}" style="--ac:${x.color}"><i>${x.no}</i>${esc(x.name)}</button>`).join("")}</div>
        ${fej(1, "Mikor érkeznének?", "cal")}
        <div class="zfd-tip"><p class="zfd-g">Válassza ki az érkezés, majd a távozás napját</p>${openLine()}</div>
        ${honapok()}
        ${jelek(true)}
        ${PH() && st.ci ? TORLES : ""}
      </section>
      <aside class="zfb-side">
        ${fej(2, "Hányan?", "ppl")}
        <div class="zfd-lap">${datesBox()}
        ${paxBox()}
        ${!hasDates() || err === PAX_KER ? "" : err ? `<p class="zfb-tip">${esc(err)}</p>${longTel()}` : fit ? breakdown(q) : `<p class="zfb-tip">${esc(aptMsg(a.cap))}</p>`}
        ${!PH() && st.ci ? TORLES : ""}</div>
      </aside></div>` + ofrHtml();
  }
  function viewCal() {
    const pa = preApt();
    if (st.err) return `<p class="zfb-err">${esc(st.err)}</p>${st.off ? `<a class="zfb-btn" href="tel:${esc(String(cfg.phone || "+36205363120").replace(/[^+\d]/g, ""))}">📞 ${esc(cfg.phone || "+36 20 536 3120")}</a>` : ""}<button type="button" class="zfb-btn ghost" data-close="1">Bezárás</button>`;
    if (!st.days) return `<div class="zfb-loading"><i></i><span>Szabad napok betöltése…</span></div>`;
    const err = selError(), van = hasDates() && freeApts().length, noFit = hasDates() && !st.paxOk && !fits(st.ci, st.co);
    return taj() + (PH() ? "" : tudni()) + demoNote() + `<div class="zfb-cal-wrap">
      <section class="zfb-cal">
        ${fej(1, "Mikor érkeznének?", "cal")}
        <div class="zfd-tip"><p${pa ? "" : ' class="zfd-g"'}>${pa ? `A(z) <b>${esc(pa.name)}</b> apartman szabad napjait látja. <button type="button" class="zfb-link" data-allapt="1">összes apartman naptára</button>` : "Válassza ki az érkezés, majd a távozás napját"}</p>${openLine()}</div>
        ${st.common ? `<p class="zfb-common"><span data-noi18n>${esc(zxT("Közös naptár: csak azok a napok szabadok, amikor {A} egyszerre szabad. Az ár a kiválasztott apartmanok együttes ára.", { A: st.apts.map((id) => (cfg.apartments.find((a) => a.id === id) || {}).name || id).join(" + ") }))}</span> <button type="button" class="zfb-link" data-common="0">vissza az összes apartman naptárához</button></p>` : ""}
        ${honapok()}
        ${jelek(!!pa)}
        ${PH() && st.ci ? TORLES : ""}
        ${PH() ? tudni() : ""}
        <p class="zfd-note">${INST() ? `<span>Azonnali foglalás – a foglalás rögtön érvényes.</span> <span>Utána azonnal fizethet: ${cfg.card ? "bankkártya, Apple Pay, Google Pay vagy átutalás" : "átutalás"}.</span>` : `<span>A foglalás a szállásadó visszaigazolásával válik érvényessé.</span> <span>24 órán belül válaszolunk.</span>`}</p>
      </section>
      <aside class="zfb-side">
        ${fej(2, "Hányan?", "ppl")}
        <div class="zfd-lap">${datesBox()}
        ${paxBox()}
        ${!hasDates() ? "" : err && err !== PAX_KER ? `<p class="zfb-tip">${esc(err)}</p>${longTel()}` : `<p class="zfb-ok">✓ ${van} apartman szabad erre az időszakra</p>`}
        ${noFit ? `<p class="zfb-tip">Hagyja jóvá a létszámot, és megmutatjuk a legközelebbi szabad időpontokat.</p>` : ""}
        ${PH() ? "" : wantHtml()}
        ${!PH() && st.ci ? TORLES : ""}</div>
      </aside></div>` + ofrHtml() + lakeHtml();
  }
  /* ---- Magyar címjavaslat a számlázási címhez (Balázs, 2026-12-19) – ugyanaz, mint a vendég-adatlapon:
     irányítószám → település és település → irányítószám magától; a 6 nagyvárosban (Budapest, Debrecen, Győr, Miskolc, Pécs,
     Szeged) az utca első betűire lenyíló utcalista. CSAK JAVASOL: a kézzel beírt szöveg (pl. „Darázs dűlő 22/1.”) mindig marad,
     átírható, és így is elfogadjuk. 2026-12-23: ha az irányítószám és a település ellentmond egymásnak (pl. 7634 és Zamárdi), a később beírt
     a mérvadó, a másik hozzá igazodik – így akkor is működik, ha a mezőkben egy félbehagyott foglalás korábbi adatai állnak. Amit a lista
     nem ismer (pl. „Siófok-Széplak”), ahhoz nem nyúlunk.
     2026-12-26 (Balázs: „most már ne kelljen miatta többször szólnom”): a listák (Posta) a foglaló saját mappájában vannak (foglalas/cim), ezért
     szerverprogram nélkül is működik (tesztoldal, előnézet), és egy elakadt válasz sem némítja el (cimGet). Az irányítószám első számjegyeire
     a lehetséges települések jönnek, a nagyvárosok elöl; a település mezőbe lépve a nagyvárosok; az utca mezőbe lépve az irányítószám utcái.
     KÖTELEZŐ PRÓBA minden átadás előtt: forras/foglalas/probak/cim.py (szerverrel, szerver nélkül, szerverhibával). */
  const CIM_MEZOK = ["bill_zip", "bill_city", "bill_addr", "bill_country"];
  function cimS() { return cimS.s || (cimS.s = { T: null, Tw: null, U: {}, Uw: {}, n: {}, BIG: { budapest: 1, debrecen: 1, gyor: 1, miskolc: 1, pecs: 1, szeged: 1 } }); }
  function cimNz(s) { s = String(s || "").toLowerCase().trim(); try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {} return s; }
  function cimGet(f) {
    const u = apiUrl("/irsz?f=" + f);
    /* sorban: saját fájl, még egyszer, a szerver, megint a saját fájl, megint a szerver – amíg egy ép listát nem kapunk */
    const s = ZFD ? ZFD + "cim/" + (f === "t" ? "telepulesek" : "utcak-" + f) + ".json" : "", H = [[s, 0], [s && s + "?u=1", 250], [u, 250], [s && s + "?u=2", 1200], [u, 3000]].filter((x) => x[0]);
    const egy = (i) => i >= H.length ? null : new Promise((ok) => setTimeout(ok, H[i][1])).then(() => {
      const ac = window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), 9000) : 0;
      return fetch(H[i][0], ac ? { signal: ac.signal } : undefined).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((a) => { clearTimeout(tm); return Array.isArray(a) && a.length ? a : egy(i + 1); });
    });
    return Promise.resolve(egy(0));
  }
  /* a nagyobb városok nagyság szerint – csak a javaslatok sorrendjéhez; az első 26: a főváros és a megyei jogú városok */
  const CIM_NAGY = "Budapest|Debrecen|Szeged|Miskolc|Pécs|Győr|Nyíregyháza|Kecskemét|Székesfehérvár|Szombathely|Érd|Tatabánya|Szolnok|Sopron|Kaposvár|Békéscsaba|Veszprém|Zalaegerszeg|Eger|Nagykanizsa|Dunaújváros|Hódmezővásárhely|Baja|Salgótarján|Szekszárd|Esztergom|Dunakeszi|Szigetszentmiklós|Cegléd|Vác|Gödöllő|Mosonmagyaróvár|Ózd|Hajdúböszörmény|Budaörs|Pápa|Gyöngyös|Kiskunfélegyháza|Gyula|Ajka|Orosháza|Jászberény|Szentes|Kiskunhalas|Siófok|Szentendre|Kazincbarcika|Tata|Gyál|Nagykőrös|Vecsés|Dunaharaszti|Hatvan|Törökszentmiklós|Göd|Karcag|Keszthely|Várpalota|Komló|Békés|Makó|Hajdúszoboszló|Komárom|Monor|Dombóvár|Paks|Oroszlány|Mohács|Tiszaújváros|Mezőtúr|Százhalombatta|Csongrád|Mezőkövesd|Balassagyarmat|Sárvár|Kisvárda|Mátészalka|Tapolca|Balatonfüred|Bonyhád|Kőszeg|Körmend|Szigetvár|Barcs|Marcali|Nagyatád|Siklós|Kalocsa|Szarvas|Sárospatak|Mór|Bicske|Csorna|Kapuvár|Celldömölk|Sümeg|Lenti|Hévíz|Fonyód|Balatonboglár|Balatonlelle|Tab|Tamási|Bátaszék|Pécsvárad|Harkány".split("|");
  function cimT() {   /* településlista: irányítószám → települések, település → irányítószámok */
    const S = cimS(); if (S.T) return Promise.resolve(S.T);
    if (!S.Tw) S.Tw = cimGet("t").then((a) => {
      if (!Array.isArray(a)) { S.Tw = null; return null; }
      const bz = {}, bc = {}, names = [];
      for (const r of a) { const z = String(r[0]), c = r[1], k = cimNz(c); (bz[z] = bz[z] || []).push(c); if (!bc[k]) { bc[k] = []; names.push(c); } bc[k].push(z); }
      const rg = {}; CIM_NAGY.forEach((c, i) => { rg[c] = i; });
      return (S.T = { bz, bc, names, rang: (c) => (c in rg ? rg[c] : 999) });
    });
    return S.Tw;
  }
  function cimU(k) {   /* egy nagyváros utcái: név → irányítószámok */
    const S = cimS(); if (S.U[k]) return Promise.resolve(S.U[k]);
    if (!S.Uw[k]) S.Uw[k] = cimGet(k).then((a) => {
      if (!Array.isArray(a)) { delete S.Uw[k]; return null; }
      const m = {}, names = [];
      for (const r of a) { const kk = cimNz(r[0]); if (!m[kk]) { m[kk] = { n: r[0], k: kk, z: [] }; names.push(m[kk]); } if (m[kk].z.indexOf(String(r[1])) < 0) m[kk].z.push(String(r[1])); }
      const abc = window.Intl && Intl.Collator ? new Intl.Collator("hu").compare : (x, y) => (x < y ? -1 : 1); names.sort((x, y) => abc(x.n, y.n));
      return (S.U[k] = { m, names });
    });
    return S.Uw[k];
  }
  function cimF(n) { return el && el.querySelector(`.zfb-form [name="${n}"]`); }
  function cimHU() { const v = cimNz(cimF("bill_country") && cimF("bill_country").value); return !v || /^(magyar|hungar|ungarn|hongrie|ungheria|hungria|wegry|venger|macar)/.test(v) || v === "hu" || v === "h"; }
  function cimBigKey() { const k = cimNz(cimF("bill_city") && cimF("bill_city").value).replace(/[^a-z]/g, ""); return cimS().BIG[k] ? k : ""; }
  /* a mező a most beírt adathoz igazítható, ha üres, ha mi töltöttük ki, vagy ha ismert, de a másiknak ellentmondó érték áll benne;
     ha a vendég ugyanazt az ellentmondó párt harmadszor is beírja, ráhagyjuk (z: irányítószám, k: település) */
  const cimMienk = (inp) => !inp.value.trim() || inp.dataset.auto === "1";
  function cimSzabad(inp, T, z, k) {
    if (cimMienk(inp)) return true;
    const S = cimS(), p = z + "|" + k; if (!T.bz[z] || !T.bc[k] || S.n[p] >= 2) return false;
    S.n[p] = (S.n[p] || 0) + 1; return true;
  }
  function cimPut(inp, v) {
    inp._o = []; cimHide(inp);
    inp.value = v; inp.dataset.auto = "1"; st.form[inp.name] = v;
    const l = inp.closest("label"); if (l) { l.classList.remove("bad"); const er = l.querySelector(".zfb-ferr"); if (er) er.remove(); }
  }
  function cimList(inp, vals) { if (!inp) return; inp._o = vals.slice(0, 900); if (document.activeElement === inp) cimShow(inp); else cimHide(inp); }
  function cimHide(inp) { const l = inp && inp.closest && inp.closest("label"), S = l && l.querySelector(".zfb-sug"); if (S) S.remove(); }
  function cimShow(inp) {
    const o = inp._o || [], l = inp.closest("label"); if (!l) return;
    let S = l.querySelector(".zfb-sug"); if (!o.length) { cimHide(inp); return; }
    if (!S) { S = document.createElement("div"); S.className = "zfb-sug"; S.setAttribute("role", "listbox"); S.addEventListener("mousedown", (e) => e.preventDefault()); l.appendChild(S); }
    S.innerHTML = o.map((x) => { const v = typeof x === "string" ? x : x[0], lb = typeof x === "string" ? "" : x[1]; return `<button type="button" role="option" data-sv="${esc(v)}"${x[2] === "t" ? ' data-sk="t"' : ""}>${esc(v)}${lb ? `<small>${esc(lb)}</small>` : ""}</button>`; }).join("");
    S.scrollTop = 0; cimLat(l, S);
  }
  /* 2026-12-23: a lista mindig látszódjon – ha a mező alatt nem fér el, a lap feljebb gördül (telefonon a billentyűzet fölé); ami még így sem fér ki, a listán belül görgethető */
  function cimLat(l, S) {
    const B = el.querySelector(".zfb-body"), V = window.visualViewport, b = B.getBoundingClientRect();
    const fent = Math.max(b.top, V ? V.offsetTop : 0) + 8, lent = Math.min(b.bottom, V ? V.offsetTop + V.height : innerHeight) - 10;
    S.style.maxHeight = ""; const kell = Math.min(S.getBoundingClientRect().bottom - lent, l.getBoundingClientRect().top - fent);
    if (kell > 1) { B.style.scrollBehavior = "auto"; B.scrollTop += kell; B.style.scrollBehavior = ""; }
    const r = S.getBoundingClientRect(); if (r.bottom > lent + 1) S.style.maxHeight = Math.max(110, lent - r.top) + "px";
  }
  /* település választása az irányítószám mezőben (2026-12-26): a település beíródik; ha az irányítószám még nem egyértelmű, a város számai közül lehet választani */
  function cimPickT(zi, v) {
    const ci = cimF("bill_city"), z = zi.value.replace(/\D/g, ""); cimHide(zi); zi._o = []; if (!ci) return;
    cimPut(ci, v); delete ci.dataset.auto;
    cimT().then((T) => {
      if (!T) return; const jo = (T.bc[cimNz(v)] || []).filter((x) => x.indexOf(z) === 0);
      if (z.length < 4) { if (jo.length === 1) cimPut(zi, jo[0]); else cimList(zi, jo); }
      cimStreet(false);
    });
  }
  function cimPick(inp, v) {
    const utca = inp.name === "bill_addr"; inp.value = utca ? v + " " : v; if (utca) delete inp.dataset.auto; else inp.dataset.auto = "1"; st.form[inp.name] = inp.value;   /* a listából választott irányítószám és település később is igazodhat */
    const l = inp.closest("label"); if (l) l.classList.remove("bad");
    cimHide(inp); inp._o = [];
    cimIn(inp, true, false);
    if (utca) { try { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} }   /* jöhet a házszám */
  }
  function cimStreet(fill) {
    const k = cimBigKey(), a = cimF("bill_addr"); if (!k || !a) { if (a) cimList(a, []); return; }
    cimU(k).then((U) => {
      if (!U) return;
      const q = cimNz(a.value), zi = cimF("bill_zip"), z = zi ? zi.value.replace(/\D/g, "") : "", ki = [];
      if (!q) return cimList(a, z.length === 4 ? U.names.filter((s) => s.z.indexOf(z) >= 0).map((s) => s.n) : []);   /* üres mezőnél az irányítószámhoz tartozó összes utca, ábécérendben */
      for (const s of U.names) {   /* elöl az a találat, amelyik a beírt irányítószámhoz tartozik */
        const e = s.k.indexOf(q) === 0 ? 0 : q.length >= 3 && s.k.indexOf(" " + q) > 0 ? 1 : 9;
        if (e < 9) ki.push([(s.z.indexOf(z) >= 0 ? 0 : 2) + e, s]);
      }
      const out = ki.sort((x, y) => x[0] - y[0]).slice(0, 300).map(([, s]) => [s.n, s.z.length === 1 ? s.z[0] : s.z.slice(0, 3).join(", ") + (s.z.length > 3 ? "…" : "")]);
      if (out.length === 1 && cimNz(out[0][0]) === q) out.length = 0;   /* már pontosan be van írva */
      cimList(a, out);
      if (fill) {   /* az utcához tartozó irányítószám, ha egyértelmű */
        let best = null; for (const kk in U.m) if (q.indexOf(kk) === 0 && (!best || kk.length > best.length)) best = kk;
        if (best && zi && cimMienk(zi) && U.m[best].z.length === 1) cimPut(zi, U.m[best].z[0]);
      }
    });
  }
  function cimIn(t, fin, byUser) {
    if (byUser && !fin) delete t.dataset.auto;   /* amit a vendég maga írt, az az övé */
    if (t.name === "bill_country") { if (!cimHU()) ["bill_zip", "bill_city", "bill_addr"].forEach((n) => { const f = cimF(n); if (f) { cimHide(f); f._o = []; } }); return; }
    const S = cimS(), zi = cimF("bill_zip"), ci = cimF("bill_city"), zam = () => zi.value.replace(/\D/g, ""); if (!zi || !ci || !cimHU()) return;
    clearTimeout(S.var); clearTimeout(S.zv);
    /* egy találatnál beírjuk, többnél (közös irányítószámú falvak, több irányítószámú városok) kiürítjük, és a mezőbe lépve kínáljuk a listát */
    const igazit = (f, jok, szabad) => { if (szabad && jok.length === 1) return cimPut(f, jok[0]); if (szabad && f.value) cimPut(f, ""); cimList(f, jok); };
    if (t.name === "bill_zip") {
      const z = zam();
      cimT().then((T) => {
        if (!T || zam() !== z) return;
        const cs = T.bz[z], k = cimNz(ci.value);
        if (z.length < 4) {   /* gépelés közben: a beírt város irányítószámai; ha nincs (vagy más) város, a számjegyekkel kezdődő települések, a nagyvárosok elöl */
          cimStreet(false); const sajat = ci.dataset.auto !== "1" ? cimZk(T, k, z) : [], l = sajat.length ? sajat : cimVar(T, z, "t"), S0 = zi.closest("label").querySelector(".zfb-sug");
          if (!l.length || S0 || sajat.length) return cimList(zi, l);
          zi._o = []; S.zv = setTimeout(() => { if (zam() === z) cimList(zi, l); }, 260); return;   /* aki egyben beírja a négy számot, annak ne ugráljon a lista */
        }
        if (z.length !== 4 || !cs) return cimList(zi, []);
        const uj = !cs.some((c) => cimNz(c) === k), sz = uj && cimSzabad(ci, T, z, k);
        if (uj) igazit(ci, cs, sz);
        cimList(zi, sz && cs.length > 1 ? cs.map((c) => [c, z, "t"]) : []);   /* több település egy irányítószámon: rögtön itt kínáljuk */
        cimStreet(false);
      });
    } else if (t.name === "bill_city") {
      cimT().then((T) => {
        if (!T) return;
        const q = cimNz(t.value);
        if (q.length >= (zxLang() === "hu" ? 1 : 2) && !fin) {   /* sorrend: a pontos név, a nagyvárosok nagyság szerint, majd az ékezettel is egyezők ábécérendben */
          const raw = t.value.toLowerCase().trim(), hit = [];
          for (const nm of T.names) if (cimNz(nm).indexOf(q) === 0) hit.push([nm.toLowerCase() === raw ? 0 : T.rang(nm) < 999 ? 1 : nm.toLowerCase().indexOf(raw) === 0 ? 2 : 3, nm]);
          hit.sort((a, b) => a[0] - b[0] || T.rang(a[1]) - T.rang(b[1]) || a[1].localeCompare(b[1], "hu"));
          const out = hit.slice(0, 40).map((h) => { const zz = T.bc[cimNz(h[1])]; return [h[1], zz.length === 1 ? zz[0] : zz.length + " irányítószám"]; });
          if (out.length === 1 && cimNz(out[0][0]) === q) out.length = 0;
          cimList(t, out);
        } else if (!q && !fin) { t._o = []; cimHide(t); cimUres(t); }   /* kitörölte: újra a lehetséges városok */
        else if (q.length < 2) cimList(t, []);
        const zs = T.bc[q]; if (!zs) return cimStreet(false);   /* az előző város utcái ne maradjanak ott */
        if (fin) cimList(t, []);   /* megvan a település: a lista nem takarja tovább a következő mezőt */
        else S.var = setTimeout(() => { if (cimNz(t.value) === q) cimIn(t, true, false); }, 800);   /* a gépelés megállt; a vendég saját irányítószámát is csak ekkor cseréljük (Bár… → Bárdudvarnok) */
        if (zs.indexOf(zam()) < 0) { if (fin || cimMienk(zi)) igazit(zi, zs, cimSzabad(zi, T, zam(), q)); if (zs.length > 25) zi._o = []; }
        cimStreet(false);   /* a nagyváros utcái előre betöltődnek */
      });
    } else if (t.name === "bill_addr") cimStreet(fin);
  }
  /* a beírt város irányítószámai a már beírt számjegyekkel szűkítve; a hosszú listát (Budapest: 161) csak az első számjegy után mutatjuk */
  const cimZk = (T, k, z) => { const l = (T.bc[k] || []).filter((x) => x.indexOf(z) === 0); return z || l.length <= 25 ? l : []; };
  /* a beírt számjegyekkel kezdődő irányítószámú települések, a nagyvárosok elöl; jel: „t” = az irányítószám mezőben kínált település (cimPickT).
     Csak magyar nyelvű oldalon: a külföldi vendég irányítószámára ne magyar városok jöjjenek. */
  function cimVar(T, z, jel) {
    if (!z || zxLang() !== "hu") return []; const m = {}, l = [];
    for (const zz in T.bz) if (zz.indexOf(z) === 0) for (const c of T.bz[zz]) { if (!m[c]) { m[c] = []; l.push(c); } m[c].push(zz); }
    return l.sort((a, b) => T.rang(a) - T.rang(b) || a.localeCompare(b, "hu")).slice(0, 60).map((c) => { const zz = m[c].sort(); return [c, zz.length === 1 ? zz[0] : zz[0] + "–" + zz[zz.length - 1], jel || ""]; });
  }
  /* üres mezőbe lépve a másik adatból ajánlunk (pl. félbehagyott foglalás után, vagy ha a vendég kitörölte); 2026-12-26: a település mezőben,
     ha még nincs irányítószám, a nagyvárosok; az utca mezőben az irányítószám utcái */
  function cimUres(t) {
    if (t.value.trim() || !cimHU()) return;
    if (t.name === "bill_addr") return cimStreet(false);
    cimT().then((T) => {
      const zi = cimF("bill_zip"), ci = cimF("bill_city"); if (!T || !zi || !ci || t.value.trim() || (t._o && t._o.length)) return; const z = zi.value.replace(/\D/g, "");
      const l = t === zi ? cimZk(T, cimNz(ci.value), "") : t === ci ? T.bz[z] || (z ? cimVar(T, z) : zxLang() === "hu" ? CIM_NAGY.slice(0, 26) : null) : null; if (l) cimList(t, l);
    });
  }
  /* az űrlap megnyílásakor: a listák előre betöltődnek, és ami egy félbehagyott foglalásból hiányzik, magától kitöltődik (pl. 7634 megvan, a település üres) */
  function cimKezd() {
    if (!cimF("bill_zip") || !cimHU()) return;
    cimT().then((T) => {
      const zi = cimF("bill_zip"), ci = cimF("bill_city"), o = document.activeElement; if (!T || !zi || !ci || !cimHU()) return;
      const cs = T.bz[zi.value.replace(/\D/g, "")], zs = T.bc[cimNz(ci.value)];
      if (cs && cs.length === 1 && !ci.value.trim() && o !== ci) cimPut(ci, cs[0]); else if (zs && zs.length === 1 && !zi.value.trim() && o !== zi) cimPut(zi, zs[0]);
      cimStreet(false);
    });
  }
  function cimBind() {
    if (!document.getElementById("zfb-sug-css")) {   /* a lenyíló lista kinézete a foglaló mezőihez igazítva; telefonon nagyobb betű */
      const s = document.createElement("style"); s.id = "zfb-sug-css";
      s.textContent = ".zfb-form .zfb-f{position:relative}" +
        ".zfb-sug{position:absolute;left:0;right:0;top:100%;z-index:40;margin-top:4px;background:#fff;border:2px solid #cfd6de;border-radius:12px;box-shadow:0 12px 28px rgba(11,47,94,.18);max-height:264px;overflow:auto;-webkit-overflow-scrolling:touch;transition:none!important}" +
        ".zfb-sug button{all:unset;display:block;width:100%;box-sizing:border-box;padding:11px 12px;font:600 15px/1.3 Manrope,sans-serif;color:#14202a;cursor:pointer;border-bottom:1px solid #eef1f4}" +
        ".zfb-sug button:last-child{border-bottom:0}.zfb-sug button:hover,.zfb-sug button:focus{background:#f2f6fb}" +
        ".zfb-f .zfb-sug small{display:inline;font:600 13px/1.3 Manrope,sans-serif;color:#66727b;margin-left:8px}" +
        "@media (max-width:700px){.zfb-sug button{font-size:17px;padding:13px 14px}.zfb-f .zfb-sug small{font-size:14px}}" +
        /* létszám-jóváhagyás és a piros bekarikázás */
        ".zfb-pax,.zfb-dwrap{border-radius:16px;transition:box-shadow .25s,background .25s}" +
        ".zfb-pax{display:flex;flex-direction:column;gap:10px}" +
        ".zfb-need{box-shadow:0 0 0 3px #c62828,0 0 0 8px rgba(198,40,40,.14);background:#fff5f5;padding:10px;animation:zfbNeed 1.6s ease-in-out 2}" +
        "@keyframes zfbNeed{50%{box-shadow:0 0 0 4px #c62828,0 0 0 12px rgba(198,40,40,.22)}}" +
        ".zfb-needmsg{margin:0;font:800 14px/1.35 Manrope,sans-serif;color:#c62828}" +
        ".zfb-paxok{all:unset;box-sizing:border-box;display:block;width:100%;text-align:center;padding:11px 12px;border-radius:12px;border:2px solid #0b2f5e;color:#0b2f5e;background:#fff;font:800 14.5px/1.3 Manrope,sans-serif;cursor:pointer}" +
        ".zfb-paxok:hover{background:#f2f6fb}.zfb-paxok.on{border-color:#2e7d4f;color:#2e7d4f;background:#eef8f1}" +
        "@media (max-width:700px){.zfb-needmsg{font-size:16px}.zfb-paxok{font-size:16.5px;padding:13px 14px}}";
      document.head.appendChild(s);
    }
    if (window.visualViewport) visualViewport.addEventListener("resize", () => { const t = document.activeElement; if (t && t._o && t._o.length && el.contains(t)) cimShow(t); });   /* a telefon billentyűzete közben nyílt ki */
    el.addEventListener("focusin", (e) => { const t = e.target; if (CIM_MEZOK.indexOf(t.name) < 0) return; if (cimHU()) cimT(); if (t._o && t._o.length) cimShow(t); else cimUres(t); });
    el.addEventListener("focusout", (e) => { const t = e.target; if (CIM_MEZOK.indexOf(t.name) < 0) return; setTimeout(() => { if (document.activeElement !== t) cimHide(t); }, 250); });
    el.addEventListener("keydown", (e) => {   /* Esc: csak a lista csukódik be, a foglalás nem */
      if (e.key !== "Escape") return; const S = e.target.closest && e.target.closest("label") && e.target.closest("label").querySelector(".zfb-sug");
      if (S) { S.remove(); e.target._o = []; e.stopPropagation(); }
    });
  }
  const FFIELDS = ["name", "phone", "email", "bill_name", "bill_zip", "bill_city", "bill_addr", "bill_country", "bill_cname", "bill_tax"];
  function inp(k, label, type, attrs, help) {
    const v = st.form[k] == null ? "" : st.form[k];
    return `<label class="zfb-f${attrs && attrs.indexOf("wide") >= 0 ? " wide" : ""}${st.err && st.errField === k ? " bad" : ""}"><span>${label}</span><input name="${k}" type="${type || "text"}" value="${esc(v)}" ${attrs || ""}>${help ? `<small>${help}</small>` : ""}${st.err && st.errField === k ? `<small class="zfb-ferr" role="alert">${esc(st.err)}</small>` : ""}</label>`;
  }
  function viewForm() {
    const a = apt(), q = quote();
    if (st.form.bill_country == null) st.form.bill_country = "Magyarország";
    if (!st.billOwn && !st.form.bill_name && st.form.name) st.form.bill_name = st.form.name;
    const rules = cfg.rules_url ? `<a href="${esc(cfg.rules_url)}" target="_blank" rel="noopener" data-doc="A Zephyr Apartmanház házirendje">házirendet</a>` : "házirendet";
    const priv = cfg.privacy_url ? `<a href="${esc(cfg.privacy_url)}" target="_blank" rel="noopener" data-doc="Adatkezelési tájékoztató">adatkezelési tájékoztatót</a>` : "adatkezelési tájékoztatót";
    return demoNote() + `<div class="zfb-cal-wrap"><form class="zfb-form" novalidate>
      <div class="zfb-topsum"><b>${st.apts.map((id) => esc((cfg.apartments.find((x) => x.id === id) || {}).name || id)).join(" + ")}</b><span>${huDate(st.ci)} – ${huDate(st.co)}</span><em>${q ? money(q.total) : ""}</em></div>
      <h2 class="zfb-h">A foglaló adatai</h2>
      ${st.addOpen ? addPanel() : `<button type="button" class="zfx-open" data-addmore="1"><span class="zfx-plus">+</span><span><b>További apartman foglalása erre az időszakra</b><small>Nagyobb társasággal több apartmant is foglalhatnak egyszerre</small></span></button>`}
      <div class="zfb-grid">
        ${inp("name", "Teljes név *", "text", 'autocomplete="name" required class="wide"')}
        ${inp("phone", "Telefonszám *", "tel", 'autocomplete="tel" required placeholder="+36 …"')}
        ${inp("email", "E-mail cím *", "email", 'autocomplete="email" required')}
        <h3 class="zfb-sec wide">Számlázási adatok<small>Erre a névre és címre állítjuk ki a számlát.</small></h3>
        ${inp("bill_name", "Számlázási név *", "text", 'autocomplete="section-bill name" required class="wide"')}
        ${inp("bill_zip", "Irányítószám *", "text", 'autocomplete="section-bill postal-code" required inputmode="text"')}
        ${inp("bill_city", "Település *", "text", 'autocomplete="section-bill address-level2" required')}
        ${inp("bill_addr", "Utca, házszám *", "text", 'autocomplete="section-bill street-address" required')}
        ${inp("bill_country", "Ország *", "text", 'autocomplete="section-bill country-name" required')}
        <label class="zfb-acc zfb-co wide"><input type="checkbox" name="bill_company" ${st.form.bill_company ? "checked" : ""}> <span>Cégre kérem a számlát</span></label>
        ${st.form.bill_company ? inp("bill_cname", "Cégnév *", "text", 'autocomplete="section-bill organization" required') + inp("bill_tax", "Adószám *", "text", 'required placeholder="12345678-1-12"') : ""}
        <label class="zfb-f wide"><span>Kérés vagy üzenet a szállásadónak</span><textarea name="note" rows="2" placeholder="${esc(zxT("pl. babaágy, késői érkezés, ételallergia"))}">${esc(st.form.note || "")}</textarea></label>
        <input name="website" type="text" class="zfb-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      </div>
      <label class="zfb-acc"><input type="checkbox" name="accept" ${st.form.accept ? "checked" : ""}> <span>Elolvastam és elfogadom a ${rules} és az ${priv}. Tudomásul veszem, hogy érkezéskor minden vendégnek (gyermekeknek is) fényképes igazolvány szükséges.</span></label>
      ${st.err && !FFIELDS.includes(st.errField) ? `<p class="zfb-err">${esc(st.err)}</p>` : ""}
      <div class="zfb-actions"><button type="button" class="zfb-btn ghost" data-go="${st.back || 1}">‹ Vissza</button><button type="submit" class="zfb-btn" ${st.loading ? "disabled" : ""}>${st.loading ? (INST() ? "Szabad napok ellenőrzése…" : "Küldés…") : (INST() ? "Foglalás" : "Foglalási kérés elküldése")}</button></div>
      <p class="zfb-fine">${INST() ? `A „Foglalás” gomb megnyomásakor néhány másodperc alatt még egyszer ellenőrizzük, hogy a napok szabadok-e. Ha igen, a foglalás azonnal érvényes, és a következő oldalon rögtön fizetheti az előleget (${cfg.deposit_pct}%) vagy a teljes összeget – az adatokat e-mailben is elküldjük.` : `A foglalás elküldésével a napokat ideiglenesen lefoglaljuk. A foglalás a szállásadó visszaigazolásával válik érvényessé – 24 órán belül válaszolunk. Jóváhagyás után e-mailben küldjük az előleg (${cfg.deposit_pct}%) fizetéséhez szükséges adatokat.`}</p>
    </form>
    <aside class="zfb-side">${st.apts.length > 1 ? chips("", false, true) : `<div class="zfb-apt-chip" style="--ac:${a.color}"><span class="zfb-no">${a.no}</span><b>${esc(a.name)}</b><small>${st.adults} felnőtt${st.children ? ", " + st.children + " gyermek" : ""}</small></div>`}
      <div class="zfb-dates"><div><small>Érkezés</small><b>${huDate(st.ci, true)}</b><em>${esc(cfg.checkin)}-tól</em></div><div><small>Távozás</small><b>${huDate(st.co, true)}</b><em>${esc(cfg.checkout)}-ig</em></div></div>
      ${breakdown(q)}</aside></div>`;
  }
  /* 2026-12-15 (Balázs): azonnali foglalás (jóváhagyás nélkül) – a szerver config-ja mondja meg; régi szervernél / bemutatóban az alapérték az azonnali */
  function INST() { return cfg.instant !== false; }
  /* ---------- FIZETŐFELÜLET (2026-12-17, Balázs): fejléc a két összeggel, három választható mód, egyszerre csak a kiválasztott nyílik ki ----------
     OTP SZÉP: egyenesen a saját elfogadóhelyi oldalunk nyílik meg; MBH és K&H: a bankoktól kért webes fizetés elkészültéig a helyszínen.
     SZÉP-kártya csak magyar nyelvnél látszik (külföldinek nincs), fordítani sem kell. */
  const SZEP_OTP_URL = "https://magan.szepkartya.otpportalok.hu/elfogadohelyek/adatlap/350122/Zephyr%20Apartman%201.%20%202.%20/";
  const FZ = ZFD + "kep/fizetes/";
  /* 2026-12-26 (Balázs): a SZÉP-kártyák képe a saját helyén (a K&H képe a bank elfogadóhelyeknek kiadott képe; a „Széchenyi Kártya” vállalkozói hitelkártya, az nem ide való). Kép nélküli kibocsátónál kártya alakú felirat áll. */
  const SZK = { "OTP": "szep-otp.webp", "MBH": "szep-mbh.webp", "K&H": "szep-kh.webp" };
  const szkSor = (n, t, o) => `<${o ? "div" : "li"} class="fz-szk${o ? " most" : ""}">${SZK[n] ? `<img src="${FZ}${SZK[n]}" alt="" width="420" height="265">` : `<i aria-hidden="true" data-noi18n>${esc(n)}</i>`}<p><b>${esc(n)} <em>SZÉP-kártya</em></b><span>${t}</span></p></${o ? "div" : "li"}>`;
  const fzCopy = (v) => `<button type="button" class="fz-copy" data-copy="${esc(v)}">Másolás</button>`;
  const fzRow = (k, v, raw, cls) => v ? `<div class="fz-r${cls ? " " + cls : ""}"><span>${k}</span><b${raw ? " data-noi18n" : ""}>${esc(v)}</b>${raw ? fzCopy(raw) : ""}</div>` : "";
  const fzHat = (tr) => !tr || !tr.deadline ? "" : (zxLang() === "hu" ? huDate(tr.deadline) : new Intl.DateTimeFormat(zxLang(), { year: "numeric", month: "long", day: "numeric" }).format(pd(tr.deadline))) + (tr.deadline_hm ? " " + tr.deadline_hm : "");   /* a fizetési határidő a vendég nyelvén */
  function payBox(r, q) {
    const teszt = !!(r && r.teszt), tr0 = (r && r.transfer) || {}, tr = teszt ? { ref: tr0.ref, deadline: tr0.deadline, deadline_hm: tr0.deadline_hm } : tr0, dep = q ? q.dep : (r && r.deposit) || 0, tot = q ? q.total : (r && r.total) || 0;
    const nemMegy = teszt ? "Tesztfoglalásnál nem kell fizetni – ez a gomb most nem indít fizetést." : "Bemutató módban ez a gomb nem működik.";
    const ref = tr.ref || (r && r.ref) || "", demo = !!cfg.demo || teszt, hu = (document.documentElement.lang || "hu").slice(0, 2) === "hu";
    const list = cfg.szep || [], otp = list.includes("OTP"), rest = list.filter((x) => x !== "OTP");
    const ways = []; if (demo || (r && r.pay)) ways.push("kartya"); ways.push("utalas"); if (hu && list.length) ways.push("szep");
    if (!ways.includes(st.fz)) st.fz = ways[0];
    const T = { kartya: ["Bankkártya", `<span data-noi18n>Apple Pay · Google Pay</span>`], utalas: ["Átutalás", "a saját bankjából"], szep: ["SZÉP-kártya", `<span data-noi18n>${esc(list.join(" · "))}</span>`] };
    const P = {
      kartya: () => `<div class="fz-kartya"><img class="fz-big" src="${FZ}kartya.webp" alt="" width="220" height="220">
        <div><p class="fz-txt">Bankkártya, Apple Pay, Google Pay – biztonságos fizetés a Barion oldalán. Választható: előleg vagy a teljes összeg.</p>
        ${demo ? `<button type="button" class="zfb-btn fz-go" data-fzdemo="1">Fizetés online ›</button><p class="fz-demo" hidden>${nemMegy}</p>` : `<a class="zfb-btn fz-go" href="${esc(r.pay)}" target="_blank" rel="noopener">Fizetés online ›</a>`}</div></div>`,
      utalas: () => `<div class="fz-slip"><h4><span>Átutalási adatok</span></h4>
        ${fzRow("Összeg (előleg)", money(dep), String(Math.round(dep)), "sum")}${fzRow("Közlemény", ref, ref)}
        ${fzRow("Kedvezményezett", tr.holder || (demo ? "Kucsera Balázs" : ""), tr.holder || (demo ? "Kucsera Balázs" : ""))}
        ${tr.account ? fzRow("Számlaszám", tr.account, tr.account) : demo ? fzRow("Számlaszám", teszt ? "(teszt – ne utaljon)" : "(bemutató)") : ""}${tr.bank ? `<div class="fz-r"><span>Bank</span><b data-noi18n>${esc(tr.bank)}</b></div>` : ""}
        ${tr.iban ? fzRow("IBAN", tr.iban, tr.iban) + (tr.swift ? fzRow("SWIFT/BIC", tr.swift, tr.swift) : "") : ""}
        ${fzRow("Határidő", fzHat(tr) || (cfg.pay_days ? cfg.pay_days + " napon belül" : ""), "", "due")}</div>`,
      szep: () => `${otp ? `${szkSor("OTP", "Most, online fizethet vele.", 1)}<ol class="fz-way">
          <li><img src="${FZ}lepes-1.webp" alt="" width="150" height="150"><b>Megnyílik az oldalunk az OTP-nél</b><small>Nyomja meg ott az „Előlegfizetés” gombot, és lépjen be.</small></li>
          <li><img src="${FZ}lepes-2.webp" alt="" width="150" height="150"><b>Írja be az összeget</b><small>Utána a kártyája hátulján lévő 3 számjegyű kódot.</small></li>
          <li><img src="${FZ}lepes-3.webp" alt="" width="150" height="150"><b>Küldje el a visszaigazolást</b><small>A „Visszaigazolás küldése” gombbal mi is értesülünk a fizetésről.</small></li></ol>
        <div class="fz-slip kis"><h4><span>Ezt kell beírnia</span></h4>${fzRow("Összeg (előleg)", money(dep), String(Math.round(dep)), "sum")}${fzRow("Megjegyzésbe a foglalási szám", ref, ref)}</div>
        ${teszt ? `<button type="button" class="zfb-btn fz-go" data-fzdemo="1">Fizetés OTP SZÉP-kártyával ›</button><p class="fz-demo" hidden>${nemMegy}</p>` : `<a class="zfb-btn fz-go" href="${SZEP_OTP_URL}" target="_blank" rel="noopener">Fizetés OTP SZÉP-kártyával ›</a>`}
        <p class="fz-note">A befizetést személyesen ellenőrizzük, utána küldjük a visszaigazoló levelet.</p>` : ""}
        ${rest.length ? `<ul class="fz-szl n${rest.length}">${rest.map((n) => szkSor(n, "Érkezéskor, a\u00a0helyszínen fizethet vele.")).join("")}</ul>` : ""}`
    };
    return `<section class="zfb-pay fz" data-fz-on="${st.fz}" style="--fz-hatter:url('${FZ}fejlec.webp')">
      <header class="fz-h"><h3>Fizetés most</h3>
        <div class="fz-sums"><div class="fz-dep"><span>Előleg</span><b>${money(dep)}</b></div><div><span>Teljes összeg</span><b>${money(tot)}</b></div></div></header>
      <div class="fz-ways n${ways.length}">${ways.map((w, i) => `<button type="button" class="fz-way-b" data-fz="${w}" aria-expanded="${w === st.fz}" aria-controls="fz-${w}" style="--i:${i + 1}"><img src="${FZ}${w}.webp" alt="" width="150" height="150"><span><b>${T[w][0]}</b><small>${T[w][1]}</small></span><i aria-hidden="true"></i></button>
        <div class="fz-p" id="fz-${w}" data-p="${w}" ${w === st.fz ? "" : "hidden"}>${P[w]()}</div>`).join("")}</div>
    </section>`;
  }
  function viewDone() {
    const r = st.result, q = quote(), a = apt();
    /* a szerver által számolt végösszeg és előleg a mérvadó – ezt mutatjuk (több apartmannál a kerekítés miatt eltérhetett) */
    if (q && r && r.total > 0) { q.total = r.total; q.dep = r.deposit; q.rest = r.total - r.deposit; if (r.tax != null) q.tax = r.tax; }
    const how = cfg.card ? "bankkártyával online vagy átutalással" : "átutalással", inst = r && r.instant != null ? !!r.instant : INST();
    const hat = fzHat(r && r.transfer), lap = "E-mailben küldünk egy linket. A most megadott adatai már szerepelnek rajta, csak a hiányzókat kell kitöltenie.", erk = `${esc(cfg.checkin)}-tól várjuk. Távozás: ${esc(cfg.checkout)}-ig.`;
    const steps = [["Jóváhagyás", "A kérést 24 órán belül átnézzük, és e-mailben válaszolunk."], ["Előleg", `A jóváhagyó levélben küldjük az előleg (${cfg.deposit_pct}%) adatait – ${how} fizethető.`],
      ["Vendégbejelentő lap", lap], ["Érkezés", erk]];
    /* 37. pont: „Foglalásom” – egy link: állapot, fizetés, vendégbejelentő lap, felszerelési jegyzék (a szerver adja: r.my); alatta a lefoglalt apartman(ok) jegyzéke */
    const myUrl = r && /^https?:\/\//.test(r.my || "") ? r.my : "", many = st.apts.length > 1;
    const KEP = { korvett: "korvett-nappali", dingi: "dingi-szoba", fregatt: "fregatt-nappali", kaloz: "kaloz-szoba", schooner: "schooner-szoba" }, kep = (id) => KEP[id] ? FZ.replace("fizetes/", "galeria/") + KEP[id] + ".jpg" : "", demo = !!cfg.demo, ref = (r && r.ref) || "";
    const IMG = [FZ + "kartya.webp", FZ + "lap.webp", FZ + "kulcs.webp"], pics = [FZ + "lepes-3.webp"].concat(IMG);
    /* 2026-12-23 (Balázs): egyértelmű befejezés – nagy „Sikeres foglalás!”, a lefoglalt apartman(ok) és időszak, alatta számozva a hátralévő teendők; a mostani (előleg) kiemelve, gombbal */
    const teendo = (kep, cim, szov, jobb, most) => `<li${most ? ' class="most"' : ""}><i><img src="${kep}" alt="" width="150" height="150"></i><div><b class="dn-c">${cim}</b>${szov}</div>${jobb ? `<div class="dn-fiz">${jobb}</div>` : ""}</li>`;
    const teendok = inst ? teendo(IMG[0], "Előleg befizetése", `${hat ? `<p class="dn-hat"><span>Határidő</span>: <b data-noi18n>${esc(hat)}</b></p>` : ""}<small>Ha az előleg eddig nem érkezik meg, a foglalás automatikusan törlődik.</small>`, `<strong>${money(q ? q.dep : (r && r.deposit) || 0)}</strong><button type="button" class="zfb-btn" data-fzgo="1"><span>Fizetés most</span> ›</button>`, 1)
      + teendo(IMG[1], "Vendégbejelentő lap kitöltése", `<small>${lap}</small>`)
      + teendo(IMG[2], `<span>Érkezés</span> <span class="dn-d" data-noi18n>${esc(zxLang() === "hu" ? huDate(st.ci, true) : new Intl.DateTimeFormat(zxLang(), { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(pd(st.ci)))}</span>`, `<small>${erk}</small>`, q && q.rest > 0 ? `<em>Fennmaradó összeg érkezéskor</em><strong>${money(q.rest)}</strong>` : "") : steps.map((x, n) => teendo(pics[n], x[0], `<small>${x[1]}</small>`)).join("");
    const cim = inst ? "Sikeres foglalás!" : "Foglalási kérelmét megkaptuk!", lang = zxLang(), fo = need();
    const mikor = lang === "hu" ? pd(st.ci).getFullYear() + ". " + zxSpan(st.ci, st.co) : ((f) => f.formatRange && lang !== "ja" ? f.formatRange(pd(st.ci), pd(st.co)) : f.format(pd(st.ci)) + " – " + f.format(pd(st.co)))(new Intl.DateTimeFormat(lang, { year: "numeric", month: "long", day: "numeric" }));
    const mail = `<p class="dn-mail"><img src="${FZ}lepes-3.webp" alt="" width="60" height="60"><span>${inst ? `A fizetési adatokat és a visszaigazolást e-mailben is elküldtük ide: <b>${esc(st.form.email)}</b>.` : `A kiválasztott napokat addig ideiglenesen fenntartjuk. A visszaigazolást (az előleg átutalásához szükséges adatokkal) ide küldjük: <b>${esc(st.form.email)}</b>.`}</span></p>`;
    const head = (t) => `<h3 class="dn-h"><span>${t}</span></h3>`;
    const invs = st.apts.map((id) => { const x = cfg.apartments.find((z) => z.id === id) || {}; return `<button type="button" class="dn-b" data-jegyzek="${id}" data-done="1">${many ? `<b data-noi18n>${esc(x.name || id)}</b>` : `<span>Mi van az apartmanban? ›</span>`}</button>`; }).join("");
    /* foglalásjegy: fotó, név, érkezés–távozás, árösszesítő */
    const day = (k, iso, t) => `<div><small>${k}</small><b>${huDate(iso)}</b><em>${t}</em></div>`;
    const jegy = `<section class="dn-jegy"><div class="dn-fej">${st.apts.map((id) => { const x = cfg.apartments.find((z) => z.id === id) || {}; return `<figure style="--ac:${x.color || "#c9a25a"}">${kep(id) ? `<img src="${kep(id)}" alt="">` : ""}<figcaption><i>${x.no || ""}</i><b data-noi18n>${esc(x.name || id)}</b></figcaption></figure>`; }).join("")}</div>
        <div class="dn-ido">${day("Érkezés", st.ci, esc(cfg.checkin) + "-tól")}<span class="dn-ej"><span>${q ? q.n : ""} éjszaka</span></span>${day("Távozás", st.co, esc(cfg.checkout) + "-ig")}</div>
        <div class="dn-ar">${breakdown(q)}</div></section>`;
    return `<div class="zfb-done dn">${r && r.teszt ? TESZT_SAV.replace("nyugodtan próbálja ki a foglalást! ", "köszönjük, hogy kipróbálta! ") : ""}
      <section class="dn-top${inst ? " siker" : ""}"><img src="${FZ}${inst ? "pecset" : "lepes-3"}.webp" alt="" width="190" height="190"><div>
        <h2 tabindex="-1" style="--bt:${Math.max(...zxT(cim).split(/\s+/).map((x) => x.length))}">${cim}</h2>
        <p class="dn-mit">${inst ? "<span>Lefoglaltuk Önnek:</span> " : ""}<b data-noi18n>${esc(selApts().map((x) => x.name).join(" + "))}</b></p>
        <p class="dn-mikor"><span data-noi18n>${esc(mikor)}</span> · <span>${q ? q.n : diff(st.ci, st.co)} éjszaka</span> · <span>${fo} fő</span></p>
        ${inst ? "" : `<p class="zfb-status"><i></i><span>Állapot: <b>jóváhagyásra vár</b> – a szállásadó ellenőrzi, és e-mailben értesíti a döntésről.</span></p>`}
        ${demo ? `<p class="dn-ref"><span>${inst ? "Bemutató mód – a foglalás nem lett elküldve." : "Bemutató mód – a kérés nem lett elküldve."}</span></p>` : `<p class="dn-ref"><span>Foglalási azonosító:</span> <b data-noi18n>${esc(ref)}</b></p>`}</div></section>
      <section class="dn-sec dn-tt">${head(inst ? "Hátralévő teendők" : "Mi következik?")}<ol>${teendok}</ol>${mail}</section>
      ${inst ? payBox(r, q) : ""}
      <section class="dn-two">
        <div><img src="${FZ}naplo.webp" alt="" width="170" height="170" loading="lazy"><p>Egy helyen: a foglalás állapota, a fizetés, a vendégbejelentő lap és a felszerelési jegyzék.</p>
          ${myUrl ? `<a class="dn-b" href="${esc(myUrl)}" target="_blank" rel="noopener">Foglalásom megnyitása ›</a><small>A linket e-mailben is elküldtük.</small>` : `<button type="button" class="dn-b" data-fzdemo="1">Foglalásom megnyitása ›</button><small class="fz-demo" hidden>Bemutató módban ez a gomb nem működik.</small>`}</div>
        <div><img src="${FZ}lada.webp" alt="" width="170" height="170" loading="lazy"><p>Az apartman felszerelési jegyzéke</p><div class="dn-bs">${many ? `<span class="dn-k">Mi van az apartmanban?</span>` : ""}${invs}</div></div>
      </section>
      ${jegy}
      <section class="dn-hiv"><img src="${FZ}harang.webp" alt="" width="110" height="110" loading="lazy"><div><b>Kérdése van? Hívjon minket:</b><p><a href="tel:${esc(cfg.phone.replace(/\s/g, ""))}" data-noi18n>${esc(cfg.phone)}</a><a href="mailto:${esc(cfg.email)}" data-noi18n>${esc(cfg.email)}</a></p></div></section>
      <button type="button" class="dn-b zar" data-close="1">Bezárás</button></div>`;
  }

  /* ---------- események ---------- */
  function onInput(e) {
    const t = e.target; if (!t.name) return;
    st.form[t.name] = t.type === "checkbox" ? t.checked : t.value;
    if (t.name === "bill_name") st.billOwn = !!t.value;
    if (t.name === "name" && !st.billOwn) { st.form.bill_name = t.value; const bn = el.querySelector('[name="bill_name"]'); if (bn) bn.value = t.value; }
    if (t.name === "bill_company") { render(); const cn = el.querySelector('[name="bill_cname"]'); if (cn) cn.focus(); }
    if (CIM_MEZOK.indexOf(t.name) >= 0) cimIn(t, e.type === "change", e.isTrusted !== false);
  }
  /* a kiválasztás igazítása: ami elsüllyedt, kikerül; az előre megnyitott apartman magától kijelölődik, ha szabad */
  function fixSel() {
    if (st.step === 3) { st.apts = st.apts.filter(aptFree); st.apt = st.apts[0] || null; return; }   /* az adatoknál hozzáadott apartmanok maradnak */
    const p = preApt(), jo = p && need() <= p.cap;
    if (st.step === 2 && p) { st.apts = jo ? [p.id] : []; st.auto = true; st.apt = st.apts[0] || null; return; }   /* az apartman saját naptárában maradunk, a foglalás innen végigvihető */
    st.apts = st.apts.filter((id) => aptFree(id) && !tulKicsi(cfg.apartments.find((a) => a.id === id), st.ci, st.co));
    /* amit a program jelölt ki (ajánlat, induló apartman), az csak addig marad, amíg a társaság épp elfér benne; a kézzel kijelölthöz nem nyúlunk */
    if (st.auto && st.apts.length && (capTotal() < need() || st.apts.length > st.adults || (st.apts.length > 1 && selApts().some((a) => a.id !== st.pre && capTotal() - a.cap >= need())))) st.apts = [];
    if (jo && !st.apts.length && aptFree(p.id)) { st.apts = [p.id]; st.auto = true; }
    st.apt = st.apts[0] || null;
  }
  async function onClick(e) {
    const sv = e.target.closest(".zfb-sug [data-sv]");
    if (sv) { const inp = sv.closest("label").querySelector("input"); if (inp) (sv.dataset.sk === "t" ? cimPickT : cimPick)(inp, sv.dataset.sv); return; }
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      const v = cp.dataset.copy; let ok = false;
      try { await navigator.clipboard.writeText(v); ok = true; } catch (x) {
        const ta = document.createElement("textarea"); ta.value = v; ta.readOnly = true; ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; cp.after(ta); ta.select(); ta.setSelectionRange(0, v.length);
        try { ok = document.execCommand("copy"); } catch (y) {} ta.remove();
      }
      if (ok) { cp.textContent = "Másolva ✓"; cp.classList.add("ok"); setTimeout(() => { cp.textContent = "Másolás"; cp.classList.remove("ok"); }, 2200); }
      return;
    }
    if (e.target.closest("[data-closeback]")) { close(); return; }
    const b = e.target.closest(".zfo-orb") || e.target.closest("button, [data-apt]"); if (!b || b.disabled) return;
    if (b.dataset.fz) {
      st.fz = b.dataset.fz; const bx = b.closest(".fz"); bx.dataset.fzOn = st.fz;
      bx.querySelectorAll("[data-fz]").forEach((x) => x.setAttribute("aria-expanded", x === b)); bx.querySelectorAll("[data-p]").forEach((x) => { x.hidden = x.dataset.p !== st.fz; });
      const top = b.getBoundingClientRect().top; if (top < 70) b.scrollIntoView({ block: "start" });
      return;
    }
    if (b.dataset.fzdemo) { b.nextElementSibling.hidden = false; return; }
    if (b.dataset.fzgo) { const f = el.querySelector(".fz"); if (f) f.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
    if (b.dataset.apt) return toggleApt(b.dataset.apt);
    if (b.dataset.jegyzek) return openInv(b.dataset.jegyzek, !!b.dataset.done);
    if (b.dataset.allapt) { st.pre = null; buildMap(); return render(); }
    if (b.dataset.lake) return toLake();
    if (b.dataset.goapt) return enterApt(b.dataset.goapt);
    if (b.dataset.pano) { const sc = b.dataset.pano; if (window.ZephyrTour && ZephyrTour.goScene) { close("noret"); setTimeout(() => ZephyrTour.goScene(sc), 60); } else location.href = "../virtualis-seta/?honnan=foglalas#" + sc; return; }
    if (b.dataset.float && !e.target.closest("[data-pick]") && !(st.step === 1 && st.ci && st.co)) return enterApt(b.dataset.float);
    if (b.dataset.float) {
      const id = b.dataset.float, dated = st.ci && st.co, down = dated && !freeAll(id, st.ci, st.co);   /* 2026-12-23: a „Mikor szabad?” gomb eddig kiválasztotta a foglalt apartmant */
      if (down) { st.want = st.want === id ? null : id; render(); const w = el.querySelector(".zfw"); if (w) w.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
      if (!dated) { st.pre = st.pre === id ? null : id; buildMap(); render(); el.querySelector(".zfb-body").scrollTop = 0; return; }
      const a0 = cfg.apartments.find((a) => a.id === id); if (dated && a0 && tulKicsi(a0, st.ci, st.co)) return jump("pax");
      st.auto = false;
      const i = st.apts.indexOf(id); if (i >= 0) st.apts.splice(i, 1); else st.apts.push(id);
      st.apts.sort((x, y) => cfg.apartments.findIndex((a) => a.id === x) - cfg.apartments.findIndex((a) => a.id === y)); st.apt = st.apts[0] || null; return render();
    }
    if (b.dataset.scr) return goScr(+b.dataset.scr);
    if (b.dataset.jump) { jump(b.dataset.jump); return; }
    if (b.dataset.ofr || b.dataset.alt) {   /* kész ajánlat vagy másik időpont: egy koppintás beállítja a napokat és az apartmanokat */
      const [ci, co, k] = b.dataset.alt ? b.dataset.alt.split("|") : [st.ci, st.co, b.dataset.ofr], ids = k.split("+"), uj = !!b.dataset.alt || st.step === 2;
      if (!ids.every((x) => freeAll(x, ci, co))) return render();
      st.ci = ci; st.co = co; st.want = null; st.common = false; st.elkelt = false; st.step = 1; if (st.pre && !ids.includes(st.pre)) st.pre = null;
      st.apts = ids; sortApts(); st.auto = true; buildMap();
      if (uj) { const m0 = pd(cfg.today), m1 = pd(ci); st.month = Math.max(0, (m1.getFullYear() - m0.getFullYear()) * 12 + m1.getMonth() - m0.getMonth()); }
      render(); if (uj) jump("ofr"); return;
    }
    if (b.dataset.addmore != null) { st.addOpen = b.dataset.addmore === "1"; render(); const pn = el.querySelector(".zfx-panel, .zfx-open"); if (pn) pn.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    if (b.dataset.widen) { const id = b.dataset.widen; st.sw = st.sw || {}; st.sw[id] = Math.min(SWMAX, (st.sw[id] || SW0) + diff(st.ci, st.co)); st.flash = id; render(); const c = el.querySelector(`[data-widen="${id}"], [data-shift^="${id}|"]`); if (c) c.closest(".zfx-apt").scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    if (b.dataset.addapt) { const id = b.dataset.addapt; if (aptFree(id) && !st.apts.includes(id)) { st.apts.push(id); st.auto = false; sortApts(); } return render(); }
    if (b.dataset.shift) { const [id, ci, co] = b.dataset.shift.split("|"); if (st.apts.concat(id).every((x) => freeAll(x, ci, co))) { st.ci = ci; st.co = co; st.sw = {}; st.want = null; st.auto = false; if (!st.apts.includes(id)) st.apts.push(id); sortApts(); const m0 = pd(cfg.today), m1 = pd(ci); st.month = Math.max(0, (m1.getFullYear() - m0.getFullYear()) * 12 + m1.getMonth() - m0.getMonth()); } return render(); }
    if (b.dataset.rmapt) { st.apts = st.apts.filter((x) => x !== b.dataset.rmapt); st.apt = st.apts[0]; const cap = capTotal(); st.adults = Math.min(st.adults, cap); st.children = Math.min(st.children, cap - st.adults); return render(); }
    if (b.dataset.go) { st.step = +b.dataset.go; st.err = ""; st.addOpen = false; return goScr(st.step === 2 ? 2 : 3); }
    if (b.dataset.close) return close();
    if (b.dataset.m) { const os = openOffs(), nx = +b.dataset.m > 0 ? os.find((o) => o > st.month) : os.filter((o) => o < st.month).pop(); if (nx != null) st.month = nx; return render(); }
    if (b.dataset.clear) { st.ci = st.co = null; st.apts = []; st.want = null; st.common = false; st.scr = 1; buildMap(); return render(); }
    if (b.dataset.common) { st.common = b.dataset.common === "1"; if (st.common) { st.ci = st.co = null; if (st.want && !st.apts.includes(st.want)) { st.apts.push(st.want); sortApts(); } st.want = null; } buildMap(); if (st.common) firstFreeMonth(); return goScr(1); }
    if (b.dataset.paxok) {
      st.paxOk = true; fixSel(); render();
      if (PH()) return;   /* telefonon a zöld jelzés után az alsó gomb visz tovább */
      if (ofrOn()) jump("ofr", 280);
      else if (!(st.ci && st.co)) { const dw = el.querySelector(".zfb-dwrap"); if (dw) dw.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      return;
    }
    if (b.dataset.st) { const k = b.dataset.st, cap = st.step === 3 ? capTotal() : houseCap(); st[k] = Math.max(k === "adults" ? 1 : 0, Math.min(cap - (k === "adults" ? st.children : st.adults), st[k] + +b.dataset.v)); fixSel(); return render(); }
    if (b.dataset.day) {
      const d = b.dataset.day, pick = askable(d) || (st.map[d] && st.map[d].free);
      if (!st.ci || st.co || d <= st.ci) { if (pick) { st.ci = d; st.co = null; } }
      else if (rangeOk(st.ci, d) || (diff(st.ci, d) <= cfg.max_nights && askable(addD(d, -1)))) st.co = d;   /* foglalt napokon át is: ilyenkor a legközelebbi szabad időpontokat kínáljuk */
      else if (pick) { st.ci = d; st.co = null; }
      st.want = null; st.elkelt = false; fixSel(); render();
      if (PH()) return;
      if (ofrOn()) jump("ofr", 280);
      else if (st.ci && st.co && !st.paxOk) { const px = el.querySelector(".zfb-pax"); if (px) setTimeout(() => px.scrollIntoView({ block: "nearest", behavior: "smooth" }), 120); }
      return;
    }
    if (b.dataset.next) {
      const nx = +b.dataset.next;
      if (nx === 3 && (selError() || aptError())) return render();
      if (nx === 3) st.back = st.step;
      if (nx === 2) { st.apts = st.apts.filter(aptFree); if (!st.apts.length) { const need = st.adults + st.children, fa = freeApts(); const one = (st.pre && fa.find((a) => a.id === st.pre)) || fa.find((a) => a.cap >= need && fa.length === 1); if (one) st.apts = [one.id]; } st.apt = st.apts[0] || null; }
      st.step = nx; st.err = ""; render(); el.querySelector(".zfb-body").scrollTop = 0; return;
    }
    if (b.type === "submit") { e.preventDefault(); return submit(); }
  }
  async function submit() {
    const f = el.querySelector(".zfb-form"); new FormData(f).forEach((v, k) => (st.form[k] = v)); st.form.accept = f.accept.checked; st.form.bill_company = f.bill_company.checked;
    const F = st.form, bad = (m, n) => { st.err = m; st.errField = n; render(); const i = el.querySelector(`[name="${n}"]`); if (i) { i.focus({ preventScroll: true }); (i.closest("label") || i).scrollIntoView({ block: "center", behavior: "smooth" }); } };
    if (!F.name || F.name.trim().split(/\s+/).length < 2) return bad("Kérjük, adja meg a teljes nevét (vezeték- és keresztnév).", "name");
    if (!F.phone || F.phone.replace(/\D/g, "").length < 8) return bad("Kérjük, adjon meg érvényes telefonszámot.", "phone");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(F.email || "")) return bad("Kérjük, adjon meg érvényes e-mail címet.", "email");
    const tv = (k) => String(F[k] == null ? "" : F[k]).trim();
    if (tv("bill_name").length < 3) return bad("Kérjük, adja meg a számlázási nevet.", "bill_name");
    if (tv("bill_zip").length < 3) return bad("Kérjük, adja meg az irányítószámot.", "bill_zip");
    if (tv("bill_city").length < 2) return bad("Kérjük, adja meg a települést.", "bill_city");
    if (tv("bill_addr").length < 3) return bad("Kérjük, adja meg az utcát és a házszámot.", "bill_addr");
    if (!tv("bill_country")) return bad("Kérjük, adja meg az országot.", "bill_country");
    if (F.bill_company && tv("bill_cname").length < 2) return bad("Kérjük, adja meg a cég nevét.", "bill_cname");
    if (F.bill_company && tv("bill_tax").replace(/[^0-9A-Za-z]/g, "").length < 8) return bad("Kérjük, adja meg a cég adószámát.", "bill_tax");
    if (st.apts.length > st.adults) { st.addOpen = true; st.err = "Minden apartmanhoz legalább egy felnőtt vendég kell – növelje a felnőttek számát, vagy vegyen ki egy apartmant."; return render(); }
    if (!F.accept) return bad("A foglaláshoz el kell fogadnia a házirendet és az adatkezelési tájékoztatót.", "accept");
    st.loading = true; st.err = ""; st.errField = ""; render(); let elkelt = false;
    try {
      if (cfg.demo) { await new Promise((r) => setTimeout(r, 700)); const h = new Date(Date.now() + 48 * 36e5); st.result = { ref: "ZEPHYR-DEMO", transfer: { deadline: ymd(h), deadline_hm: String(h.getHours()).padStart(2, "0") + ":" + String(h.getMinutes()).padStart(2, "0") } }; }
      else {
            const body = { apt: st.apt, checkin: st.ci, checkout: st.co, adults: st.adults, children: st.children, name: F.name.trim(), phone: F.phone.trim(), email: F.email.trim(), note: F.note || "", accept: true, website: F.website || "",
          bill: { name: tv("bill_name"), zip: tv("bill_zip"), city: tv("bill_city"), addr: tv("bill_addr"), country: tv("bill_country"), company: F.bill_company ? 1 : 0, cname: F.bill_company ? tv("bill_cname") : "", tax: F.bill_company ? tv("bill_tax") : "" } };
        if (st.apts.length > 1) body.apts = distrib().map((o) => ({ apt: o.apt, adults: o.adults, children: o.children }));
        if (PROBA) body.proba = PROBA;
        if (TESZT) body.teszt = TESZT;
        try { body.lang = (localStorage.getItem("zephyr-lang") || document.documentElement.lang || "hu").slice(0, 5); } catch (e) { body.lang = "hu"; }
        st.result = await api("/book", { method: "POST", body });
        }
      st.step = 4;
    } catch (e) { st.err = e.message; st.errField = e.field || ""; elkelt = e.status === 409; }
    st.loading = false;
    if (elkelt) {   /* 2026-12-23: közben lefoglalták – friss naptár, és rögtön a most szabad lehetőségek (a beírt adatok megmaradnak) */
      st.memo = {}; await loadAll(); if (st.err) return;
      st.step = 1; st.auto = true; st.elkelt = true; st.addOpen = false; fixSel(); goScr(3); if (!PH()) jump("ofr", 120); return;
    }
    render();
    if (st.err && st.errField) { const i = el.querySelector(`[name="${st.errField}"]`); if (i) { i.focus({ preventScroll: true }); (i.closest("label") || i).scrollIntoView({ block: "center", behavior: "smooth" }); } }
    if (st.step === 4) {   /* 2026-12-23: a kész lap mindig a „Sikeres foglalás!” felirattal nyílik (eddig ott állt, ahol az űrlap „Foglalás” gombja volt, így a visszaigazolás nem látszott) */
      draftClear(); const B = el.querySelector(".zfb-body"), h = B.querySelector(".dn-top h2");
      B.style.scrollBehavior = "auto"; B.scrollTop = 0; B.style.scrollBehavior = ""; if (h) h.focus({ preventScroll: true });
    }
  }

  if (PROBA || TESZT) setTimeout(() => { if (!isOpen()) open({}); }, 900);
  /* „…-tól” árak az apartmankártyákhoz; hiba esetén a kártyán nincs ár */
  async function arak() { if (!cfg) { const c = await api("/config").catch(() => null); if (c && Array.isArray(c.apartments)) cfg = cfg || c; else if (!apiBase()) return demoConfig(); } return cfg; }
  window.ZephyrBooking = { arak, open, close, isOpen, apiUrl, quote: vrQuote, reset: () => { cfg = null; qMaps = null; },
    vr: { ready: vrReady, night: vrNight, price: vrPrice, check: vrCheck, submit: vrSubmit, cfg: () => cfg, free: (id, d) => !!(qMaps && qMaps[id] && qMaps[id][d] && qMaps[id][d].free), docs: () => cfg ? { rules: cfg.rules_url, privacy: cfg.privacy_url } : {} } };
})();
