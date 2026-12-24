/* ======================================================================================================
   ZEPHYR APARTMANKALAUZ – MŰKÖDÉS
   (A szövegek: adatok.js. Ehhez a fájlhoz a tartalom módosításához nem kell hozzányúlni.)

   Címek:  …/felszereles/                      – apartmanválasztó
           …/felszereles/#korvett              – a Korvett kalauza (vendégnek küldhető; ?lang=de is megadható)
           …#korvett/konyha/coffee             – egyenesen a kávéfőzőhöz · #korvett/hazirend · #korvett/kornyek · #korvett/segitseg
           …#korvett&kod=XXXX-XXXX             – a szobai kártya QR-kódja: a Wi-Fi-adatokat is megnyitja
           …#korvett&vissza=foglalas           – a foglalóból nyitva: „Vissza a foglaláshoz” gomb
           …#korvett&vissza=seta-<helyszín>    – a 3D bejárásból nyitva: „Vissza a sétába” gomb
   ====================================================================================================== */
(() => {
  "use strict";
  const HONLAP = "../uj/", SETA = "../virtualis-seta/", KORKEP = "korkep/";
  const F = window.FELSZERELES, J = window.KALAUZ_JELEK || {}, TK = window.KALAUZ_TERKEP, WF = window.KALAUZ_WIFI || {}, MINTA = window.KALAUZ_MINTA || null;
  const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const H = document.documentElement, NYUGI = matchMedia("(prefers-reduced-motion: reduce)");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = (s) => (window.ZI18N ? ZI18N.t(s) : s);
  const norm = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const tar = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };

  /* ha az adatok.js hibás (pl. szerkesztéskor kimaradt egy vessző), ne üres lap fogadja a vendéget */
  if (!F || !F.apartmanok || !F.tetelek || !F.helyisegek) {
    document.body.innerHTML = `<p style="margin:0;padding:18vh 24px;text-align:center;color:#fff;font:700 22px/1.6 system-ui,sans-serif">Az apartmankalauz most nem érhető el.<br><a style="color:#ffd978" href="tel:+36205363120">+36 20 536 3120</a><br><a style="color:#ffd978" href="${HONLAP}">balatoni-udules.hu</a></p>`; return;
  }

  /* ---------- kis rajzok a gombokhoz ---------- */
  const IK = {
    nagyito: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.800"/><path d="m20.500 20.500-5-5"/></svg>',
    nyil: '<svg class="ny" viewBox="0 0 11 19" aria-hidden="true"><path d="m1.500 1.500 8 8-8 8"/></svg>',
    visszanyil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M11 4.500 3.500 12l7.500 7.500"/></svg>',
    balra: '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="m10 2-8 8 8 8"/></svg>',
    le: '<svg viewBox="0 0 22 14" aria-hidden="true"><path d="m2 2 9 9 9-9"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    qr: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v3M17.500 21H21v-1M14 21v-1"/></svg>',
    masol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8h12v13H8zM16 8V3H4v13h4"/></svg>',
    telefon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.500 1.600a12 12 0 0 0 5.900 5.900L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    level: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM3.500 6l8.500 7 8.500-7"/></svg>',
    sms: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v13H11l-5 4v-4H3zM8 10.500h.1M12 10.500h.1M16 10.500h.1"/></svg>',
    ut: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.300 7-11.500A7 7 0 0 0 5 9.500C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.400"/></svg>',
    pipa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.500 12.500 5 5L19.500 7"/></svg>',
    nagyit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    seta: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.300" r="2"/><path d="m9 21 2.500-6L14 17.500V21M8 12l1.500-3.500L13 8l2 3.500 3 1"/></svg>',
    oszt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7.500 7.500 12 3l4.500 4.500M5 12v8h14v-8"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h6M9 16h6"/></svg>',
    ki: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 13v7H4V6h7"/></svg>',
    plusz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minusz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
    vigyazz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1.800 21h20.400z" fill="#d9480f"/><path d="M12 9.500v5M12 17.600v.2" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/></svg>'
  };
  const rajz = (j) => `img/rajz/${j}.webp`, kepUt = (p) => `img/${p}.webp`;
  const KEPERE = { hob: "fozolap", ac: "acremote", fridgefreezer: "gardenfridge", wardrobe: "fiok", shower: "csap", shutter: "ablak", bin: "kukak", boiler: "waterheater", tv: "tvremote", bedding: "kidbedding" };   /* rajz ott, ahol a tárgynak csak fotója van */

  /* ---------- honnan jött a vendég – oda visz vissza ---------- */
  const APT = Object.keys(F.apartmanok);
  const elsoCim = location.hash;
  const vissza = (() => {
    const h = elsoCim, foglalas = /[#&]vissza=foglalas\b/.test(h) || /(^|[?&])honnan=foglalas\b/.test(location.search), s = /[#&]vissza=seta(?:-([\w-]+))?/.exec(h);
    if (foglalas) {   /* a foglaló oldal címe a munkamenet-tárolóban van; ott a félbehagyott foglalás magától újra megnyílik (foglalas/zephyr-foglalo.js) */
      let ut = ""; try { ut = sessionStorage.getItem("zephyr-bk-ut") || ""; const u = ut ? new URL(ut, location.href) : null; if (!u || u.origin !== location.origin || u.protocol !== location.protocol || !/^(https?|file):$/.test(u.protocol)) ut = ""; } catch (e) { ut = ""; }
      return { felirat: "Vissza a foglaláshoz", megy: () => { location.href = ut || HONLAP; } };
    }
    if (s) return { felirat: "Vissza a sétába", megy: () => { location.href = SETA + (s[1] ? "#" + s[1] : ""); } };
    return null;
  })();
  const farok = (() => { const m = /&vissza=[\w-]+/.exec(elsoCim); return m ? m[0] : ""; })();
  let hazai = false; try { hazai = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
  const belepoHossz = history.length;
  /* visszanyíl: pontosan oda visz, ahonnan a vendég belépett (ugyanarra az oldalra, ugyanahhoz a részhez). A kalauzban megtett lépések száma a böngésző előzményeiben, a „zk” jelben van. */
  let mely = history.state && history.state.zk >= 0 ? history.state.zk : 0;
  const jelol = () => { try { history.replaceState(Object.assign({}, history.state, { zk: mely }), ""); } catch (e) {} };
  jelol(); addEventListener("hashchange", () => { if (history.state && history.state.zk >= 0) mely = history.state.zk; else { mely++; jelol(); } });
  function visszaOda() {
    if (vissza) { vissza.megy(); return; }
    let innen = false; try { innen = !!sessionStorage.getItem("zephyr-kal"); if (innen) sessionStorage.setItem("zephyr-kal-vissza", "1"); } catch (e) {}
    const elonezet = /(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/i.test(location.hostname), id = (/^#(\w+)/.exec(elsoCim) || [])[1];
    const haza = () => { location.href = HONLAP + ((innen || hazai || elonezet) && APT.includes(id) ? "#vissza-" + id : ""); };
    if (!hazai || elonezet) { haza(); return; }
    let el = false; addEventListener("pagehide", () => { el = true; }, { once: true });
    history.go(-(mely + 1)); setTimeout(() => { if (!el) haza(); }, 1500);
  }
  function bezar() { if (vissza) vissza.megy(); else if (hazai && history.length === belepoHossz && history.length > 1) history.back(); else location.href = HONLAP; }

  /* ---------- hol járunk ---------- */
  const S = { id: "", ut: [], hely: "", el: null };
  const A = () => F.apartmanok[S.id];
  const cim = (...r) => "#" + [S.id, ...r].filter(Boolean).join("/") + farok;
  function olvas() {
    let h = location.hash; try { h = decodeURIComponent(h); } catch (e) {}
    const r = h.replace(/^#(leltar-?)?/, "").split("&"), ut = r[0].split("/").filter(Boolean), id = APT.includes(ut[0]) ? ut[0] : "";
    const kod = r.slice(1).map((x) => /^kod=([\w-]+)$/.exec(x)).find(Boolean);
    return { id, ut: id ? ut.slice(1) : [], kod: kod ? kod[1] : "" };
  }

  /* ---------- az apartman tartalma ---------- */
  const fotoApt = (id) => F.apartmanok[id].fotok || id;
  function tetelei(h, id = S.id) {
    const a = F.apartmanok[id], P = F.helyisegek[h], ki = []; if (!P) return ki;
    P.csoportok.forEach(([nev, l], i) => {
      let t = l.slice(); if (i === (P.csoportok.length > 1 && h !== "terasz" ? P.csoportok.findIndex((c) => c[0] === "Berendezés" || c[0] === "Gépek") : 0) && a.plusz && a.plusz[h]) t = t.concat(a.plusz[h]);
      t = t.filter((x, n) => F.tetelek[x] && t.indexOf(x) === n && !(a.nincs || []).includes(x) && !(a.nincs || []).includes(h + ":" + x)); if (t.length) ki.push([nev, t]);
    });
    return ki;
  }
  const szobai = (id = S.id) => Object.keys(F.apartmanok[id].kepek);
  const lapos = (h, id) => tetelei(h, id).flatMap((c) => c[1]);
  /* melyik helyiségben van a tárgy (előbb ott, ahol a körképen meg is mutatható) */
  function holVan(t) { const l = szobai().filter((h) => lapos(h).includes(t)); return l.find((h) => jelHelye(A().kepek[h], t)) || l[0] || ""; }
  const JEL = {}; Object.entries(J).forEach(([s, v]) => { JEL[s] = {}; v.jelek.split(";").forEach((q) => { const [n, y, p] = q.trim().split(" "); JEL[s][n] = [+y, +p]; }); (v.rejtett || []).forEach(([hol, y, p, l]) => l.split(" ").forEach((n) => { JEL[s][n] = [y, p, hol]; })); });
  const jelHelye = (s, t) => (JEL[s] || {})[t] || null;
  function keszulek(t, id = S.id) { const E = F.tetelek[t]; return E && E.lepesek ? Object.assign({}, E, (E.elteres || {})[fotoApt(id)] || {}) : null; }
  function foto(t, id = S.id) { const E = F.tetelek[t]; if (!E || !E.foto) return ""; const l = E.fotok || [], g = l.includes(id) ? id : l.includes(fotoApt(id)) ? fotoApt(id) : E.rajz ? "" : l[0]; return g ? `img/${E.foto}-${g}.jpg` : ""; }
  const kisKep = (t) => (foto(t) ? { src: foto(t), fo: true } : { src: rajz(t), fo: false });

  /* ======================================================================================================
     A VALÓDI SZOBA – 360°-os kép, amely odafordul a keresett tárgyhoz
     ====================================================================================================== */
  const MERET = { tv: 54, ac: 48, wardrobe: 78, blanket: 78, beachmat: 78, hangers: 78, bedding: 84, dining: 74, armchair: 66, terraceset: 84, heater: 56, boiler: 56, shower: 70, towelrad: 76, fridgefreezer: 62, washer: 62, hob: 48, coffee: 42, kettle: 40, toaster: 40, microwave: 46, balatonmap: 60, cushions: 58, shutter: 72, walldecor: 52, sailphoto: 52, konyvek: 66, biztositek: 48, vizelzaro: 66, floorlamp: 64, rack: 62, steg: 84, sup: 76, bicikli: 84, kozoshuto: 60, highchair: 60, barometer: 40 };
  const szalag = document.createElement("i"); szalag.style.cssText = "position:fixed;left:-9px;top:0;width:1px;visibility:hidden;pointer-events:none"; document.body.appendChild(szalag);
  const meret = (v) => { szalag.style.height = `var(${v})`; return szalag.offsetHeight; };
  const SZIN = (() => {
    const el = $("#szin"), cv = $("#vaszon"), jl = $("#jelek"), sima = $("#sima"), DEG = Math.PI / 180;
    let gl = null, w2 = true;
    const opt = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" };
    try { gl = cv.getContext("webgl2", opt); if (!gl) { w2 = false; gl = cv.getContext("webgl", opt); } } catch (e) { gl = null; }
    let u = null, MAXT = 0, vege = false;
    if (gl) {
      const FO = `vec3 d=normalize(vec3((v-K.zw)*K.xy,1.));float s=sin(N.y),c=cos(N.y);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);vec2 q=vec2(N.x/6.2831853+.5+atan(d.x,d.z)/6.2831853,.5-asin(clamp(d.y,-1.,1.))/3.14159265);`;
      const VS = w2 ? "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}" : "attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}";
      const FS = w2 ? `#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D T;uniform vec4 K;uniform vec2 N;uniform float L,A;void main(){${FO}o=vec4(textureLod(T,q,L).rgb,A);}`
        : `precision highp float;varying vec2 v;uniform sampler2D T;uniform vec4 K;uniform vec2 N;uniform float L,A;void main(){${FO}q.x=fract(q.x);gl_FragColor=vec4(texture2D(T,q).rgb,A);}`;
      const P = gl.createProgram(); let jo = true;
      for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { jo = false; console.warn(gl.getShaderInfoLog(x)); } gl.attachShader(P, x); }
      gl.bindAttribLocation(P, 0, "a"); gl.linkProgram(P);
      if (!jo || !gl.getProgramParameter(P, gl.LINK_STATUS)) gl = null;
      else {
        gl.useProgram(P); u = {}; ["T", "K", "N", "L", "A"].forEach((n) => { u[n] = gl.getUniformLocation(P, n); }); gl.uniform1i(u.T, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); MAXT = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      }
    }
    cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); vege = true; });
    cv.addEventListener("webglcontextrestored", () => location.reload());

    /* képek: először a pici, elmosott, aztán az éles; gépen a legnagyobb is. Csak néhány nagy kép marad a memóriában. */
    const KEPEK = new Map(), nagyGep = () => innerWidth >= 1000 && MAXT >= 8192 && (navigator.deviceMemory || 8) >= 4 && !(navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || "")));
    function textura(i) {
      const t = gl.createTexture(); let q = i; if (i.width > MAXT) { q = document.createElement("canvas"); q.width = MAXT; q.height = MAXT / 2; q.getContext("2d").drawImage(i, 0, 0, MAXT, MAXT / 2); }
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, q);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w2 ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (w2) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, w2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return { t, w: q.width };
    }
    const tolt = (src) => new Promise((jo, no) => { const i = new Image(); i.decoding = "async"; i.onload = () => { (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => jo(i)); }; i.onerror = no; i.src = src; });
    function kep(nev) {
      let k = KEPEK.get(nev); if (k) { KEPEK.delete(nev); KEPEK.set(nev, k); if (k.szint < 2 && !k.tolt) nagyit(k); return k; }
      k = { nev, szint: 0, t: null, elozo: null, ota: 0, tolt: false, kesz: null }; k.kesz = new Promise((r) => { k.jelez = r; }); KEPEK.set(nev, k);
      tolt(KORKEP + nev + "-t.jpg").then((i) => { if (k.szint < 1 && !vege) { k.t = textura(i); k.szint = 1; k.jelez(); indit(); } }).catch(() => {}); nagyit(k); return k;
    }
    function nagyit(k) {
      k.tolt = true; tolt(KORKEP + k.nev + ".jpg").then((i) => { if (vege) return; szint(k, i, 2); k.jelez(); takarit(); if (nagyGep()) setTimeout(() => { if (!A_ || A_.k !== k || k.szint > 2) return; tolt(KORKEP + k.nev + "-8k.jpg").then((q) => { if (!vege && A_ && A_.k === k) szint(k, q, 3); }).catch(() => {}); }, 900); })
        .catch(() => { k.jelez(); }).finally(() => { k.tolt = false; });
    }
    function szint(k, i, sz) { if (k.szint >= sz) return; if (k.elozo) gl.deleteTexture(k.elozo.t); k.elozo = k.t; k.t = textura(i); k.szint = sz; k.ota = performance.now(); indit(); }
    function takarit() { const n = innerWidth < 1000 ? 3 : 5; let nagyok = [...KEPEK.values()].filter((k) => k.szint >= 2); for (const k of nagyok) { if (nagyok.length <= n) break; if ((A_ && A_.k === k) || (B_ && B_.k === k)) continue; gl.deleteTexture(k.t.t); if (k.elozo) gl.deleteTexture(k.elozo.t); KEPEK.delete(k.nev); nagyok = nagyok.filter((q) => q !== k); } }

    /* nézet: irány, magasság (fok), látószög – a látható rész rövidebb oldalára */
    const n = { y: 0, p: 0, f: 80 }; let A_ = null, B_ = null, kev = 1, ut = null, lend = null, huz = null, raf = 0, elozoT = 0, sodr = 0, sodrTol = 0, W = 1, H_ = 1, lr = { x: 0, y: 0, w: 1, h: 1 }, dpr = 1, nev = "", jelek = [], valasztott = "", nyugtaTol = 0, felir = false, lrc = null, mert = false;
    const szog = (a) => ((a + 180) % 360 + 360) % 360 - 180, simit = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), fok = (f) => .5 * Math.min(lr.w, H.dataset.elrendezes === "szeles" ? lr.h : Math.max(lr.h, lr.w * .62)) / Math.tan(f * DEG / 2);
    function meretez(azonnal) {
      const r = el.getBoundingClientRect(); W = Math.max(1, r.width); H_ = Math.max(1, r.height); dpr = Math.min(2, devicePixelRatio || 1);
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H_ * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H_ * dpr); }
      const sz = H.dataset.elrendezes === "szeles", cs = getComputedStyle(H), iv = parseFloat(cs.getPropertyValue("--iv")) || 0, dk = parseFloat(cs.getPropertyValue("--dokk")) || 0, nagy = H.classList.contains("nagyszin");
      const szobas = !sz && H.classList.contains("szobas"), nezos = szobas && H.classList.contains("nezos") && H.classList.contains("kepes");
      const c = sz ? { x: 0, y: 70, w: W - iv * .72, h: H_ - 70 - dk } : nagy ? { x: 0, y: 60, w: W, h: H_ - 130 } : szobas ? { x: 0, y: 0, w: W, h: Math.min(H_, meret(nezos ? "--nezoh" : "--csik")) } : { x: 0, y: 50, w: W, h: H_ - 82 }; if (sz && H.dir === "rtl") c.x = iv * .72;
      H.classList.toggle("lapos", !sz && !nagy && !nezos && c.h < 150);
      if (azonnal === true || sz || !mert || NYUGI.matches || Math.abs(c.w - lr.w) > 2) { lr = c; lrc = null; } else lrc = c; mert = true; indit();
    }
    const kozep = () => [lr.x + lr.w / 2, lr.y + lr.h / 2];
    function rajzolKep(k, v, a) {
      const f = fok(v.f), [cx, cy] = kozep(); gl.uniform4f(u.K, W / 2 / f, H_ / 2 / f, cx / W * 2 - 1, 1 - cy / H_ * 2); gl.uniform2f(u.N, v.y * DEG, v.p * DEG);
      const egy = (t, al) => { gl.bindTexture(gl.TEXTURE_2D, t.t); gl.uniform1f(u.L, Math.max(0, Math.log2(t.w / (2 * Math.PI * f * dpr)) - .35)); gl.uniform1f(u.A, al); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      const e = k.elozo ? Math.min(1, (performance.now() - k.ota) / 350) : 1; if (k.elozo && e < 1) { egy(k.elozo, a); egy(k.t, a * e); return true; } if (k.elozo) { gl.deleteTexture(k.elozo.t); k.elozo = null; } egy(k.t, a); return false;
    }
    function vetit(y, p) {   /* fokból képernyőpont */
      const a = (y - n.y) * DEG, b = p * DEG, q = n.p * DEG; let dx = Math.sin(a) * Math.cos(b), dy = Math.sin(b), dz = Math.cos(a) * Math.cos(b); const y2 = dy * Math.cos(q) - dz * Math.sin(q), z2 = dz * Math.cos(q) + dy * Math.sin(q);
      if (z2 < .12) return null; const f = fok(n.f), [cx, cy] = kozep(); return [cx + f * dx / z2, cy - f * y2 / z2];
    }
    function kor(t) {
      raf = 0; const dt = Math.min(50, t - (elozoT || t)); elozoT = t; let megy = false; if (document.hidden) { elozoT = 0; return; }
      if (lrc) { const k = 1 - Math.exp(-dt / 95); let d = 0; for (const x of ["x", "y", "w", "h"]) { const e = lrc[x] - lr[x]; lr[x] += e * k; d += Math.abs(e); } if (d < 1) { lr = lrc; lrc = null; } megy = true; }
      if (ut) { const e = Math.min(1, (t - ut.t0) / ut.ms), s = simit(e); n.y = ut.a.y + ut.dy * s; n.p = ut.a.p + (ut.b.p - ut.a.p) * s; n.f = Math.exp(Math.log(ut.a.f) + (Math.log(ut.b.f) - Math.log(ut.a.f)) * s) + ut.pup * Math.sin(Math.PI * s); if (e >= 1) { n.y = szog(ut.b.y); n.p = ut.b.p; n.f = ut.b.f; ut = null; } megy = true; }
      else if (lend) { n.y += lend.y * dt; n.p = hat(n.p + lend.p * dt); const f = Math.exp(-dt / 260); lend.y *= f; lend.p *= f; if (Math.abs(lend.y) + Math.abs(lend.p) < .0012) lend = null; megy = true; }
      else if (sodr && !huz && t > sodrTol) { n.y += sodr * dt * Math.min(1, (t - sodrTol) / 2500); if (t > sodrTol + 45000) sodr = 0; megy = true; }
      if (B_) { kev = Math.min(1, kev + dt / 520); if (kev >= 1) { A_ = null; A_ = { k: B_.k }; B_ = null; takarit(); } megy = true; }
      n.y = szog(n.y);
      if (gl && !vege && A_ && A_.k.t) { gl.viewport(0, 0, cv.width, cv.height); if (B_ && B_.k.t) { if (rajzolKep(A_.k, A_.v || n, 1)) megy = true; if (rajzolKep(B_.k, n, kev)) megy = true; } else if (rajzolKep(A_.k, n, 1)) megy = true; }
      jelekRajz(megy); if (megy || felirMozog) raf = requestAnimationFrame(kor); else { elozoT = 0; if (sodr) raf = requestAnimationFrame(kor); }
    }
    const indit = () => { if (!raf) raf = requestAnimationFrame(kor); }, hat = (p) => Math.max(-86, Math.min(86, p));

    /* ---- jelölők: pötty + felirat, köztük aranyvonal; nyugalomban a feliratok szabad helyet keresnek ---- */
    let vonal = null, felirMozog = false, utolso = 0;
    function jelekUj(lista) {
      jl.innerHTML = '<svg id="vonalak" aria-hidden="true"><path/></svg>'; vonal = $("path", jl); jelek = lista.map((q) => {
        const a = document.createElement("a"); a.className = "jel" + (q.fo ? "" : " apro"); a.href = q.href; a.dataset.t = q.t; a.setAttribute("aria-label", q.nev); a.title = q.nev; a.innerHTML = "<i></i>"; jl.appendChild(a); let b = null;
        if (q.fo) { b = document.createElement("a"); b.className = "felirat"; b.href = q.href; b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); b.textContent = q.nev; jl.appendChild(b); }
        return Object.assign({}, q, { el: a, b, ox: 0, oy: -46, tx: 0, ty: -46, lat: false, w: 0, h: 0 });
      }); utolso = 0; indit();
    }
    const IRANY = [[0, -1], [.75, -1], [-.75, -1], [1.15, -.35], [-1.15, -.35], [0, 1], [.9, .8], [-.9, .8]];
    function helyez() {   /* melyik felirat hova fér ki */
      const foglalt = [], db = H.dataset.elrendezes === "szeles" ? 9 : 5; let k = 0;
      jelek.forEach((j) => { if (j.xy && j.lt) foglalt.push([j.xy[0] - 13, j.xy[1] - 13, 26, 26, j]); });
      jelek.forEach((j) => { if (!j.b) return; if (!j.w) { j.w = j.b.offsetWidth; j.h = j.b.offsetHeight; } let jo = null;
        if (j.lt && k < db && !valasztott) for (const m of [1, 1.7]) { for (const [ix, iy] of IRANY) { const ox = ix * (j.w / 2 + 14) * (Math.abs(ix) > 1 ? 1 : .8), oy = iy * (j.h / 2 + 26) * m, x = j.xy[0] + ox - j.w / 2, y = j.xy[1] + oy - j.h / 2;
          if (x < lr.x + 10 || y < lr.y + 6 || x + j.w > lr.x + lr.w - 8 || y + j.h > lr.y + lr.h - (H.dataset.elrendezes === "szeles" ? 4 : 58)) continue; if (foglalt.some((q) => q[4] !== j && x < q[0] + q[2] + 5 && x + j.w > q[0] - 5 && y < q[1] + q[3] + 4 && y + j.h > q[1] - 4)) continue; jo = [ox, oy, x, y]; break; } if (jo) break; }
        if (jo) { k++; foglalt.push([jo[2], jo[3], j.w, j.h, j]); j.tx = jo[0]; j.ty = jo[1]; if (!j.lat) { j.ox = j.tx * .6; j.oy = j.ty * .6; } j.lat = true; } else j.lat = false; });
    }
    function jelekRajz(megy) {
      const m = performance.now(); jelek.forEach((j) => { j.xy = vetit(j.y, j.p); const q = j.xy; j.lt = !!q && q[0] > lr.x + 4 && q[0] < lr.x + lr.w - 4 && q[1] > lr.y - 14 && q[1] < lr.y + lr.h + 6; j.el.style.visibility = j.lt ? "visible" : "hidden"; if (j.lt) j.el.style.transform = `translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`; });
      if (!utolso || (!megy && felir) || m - utolso > 420) { helyez(); utolso = m; felir = megy; } else if (megy) felir = true;
      let d = "", mozog = false; jelek.forEach((j) => { if (!j.b) return; const l = j.lat && j.lt && !valasztott; j.b.classList.toggle("lat", l); if (!l) return; const ex = j.tx - j.ox, ey = j.ty - j.oy; if (Math.abs(ex) + Math.abs(ey) > .4) { j.ox += ex * .2; j.oy += ey * .2; mozog = true; } else { j.ox = j.tx; j.oy = j.ty; }
        const x = j.xy[0] + j.ox, y = j.xy[1] + j.oy; j.b.style.transform = `translate(${(x - j.w / 2).toFixed(1)}px,${(y - j.h / 2).toFixed(1)}px)`; d += `M${j.xy[0].toFixed(1)} ${j.xy[1].toFixed(1)}L${(j.xy[0] + j.ox * .82).toFixed(1)} ${y.toFixed(1)}`; });
      if (vonal) vonal.setAttribute("d", d); felirMozog = mozog;
    }

    /* ---- odafordulás, helyváltás ---- */
    function fordul(b, ms) { sodr = 0; lend = null; const dy = szog(b.y - n.y), tav = Math.hypot(dy, b.p - n.p); if (NYUGI.matches || ms === 0) { n.y = b.y; n.p = b.p; n.f = b.f; ut = null; } else ut = { a: { ...n }, b, dy, t0: performance.now(), ms: ms || Math.min(1700, 620 + tav * 7.500), pup: tav > 50 ? Math.min(16, (tav - 50) * .2) : 0 }; indit(); }
    async function menj(hely, cel, azonnal) {
      el.classList.remove("fenykep", "terkepes"); if (hely.startsWith("foto:")) { nev = hely; const i = hely.slice(5) + ".jpg"; sima.style.backgroundImage = `url("${i}")`; el.classList.add("fenykep"); return; }
      if (!gl) { nev = hely; const x = (cel.y + 180) / 360; sima.style.backgroundImage = `url("${KORKEP}${hely}.jpg")`; sima.style.backgroundSize = "auto 230%"; sima.style.backgroundPosition = `${(x * 100).toFixed(1)}% ${(50 - cel.p * .7).toFixed(1)}%`; el.classList.add("fenykep"); return; }
      if (hely === nev && A_) { fordul(cel, azonnal ? 0 : 0 || undefined); return; }
      nev = hely; const k = kep(hely); if (k.szint < 1) await k.kesz; if (nev !== hely || !k.t) return;
      /* megérkezéskor kicsit távolabbról, oldalról fordul be */
      const be = NYUGI.matches || !A_ ? { ...cel } : { y: cel.y - 26, p: cel.p, f: Math.min(96, cel.f + 12) }; if (A_) { A_ = { k: (B_ || A_).k, v: { ...n } }; B_ = { k }; kev = 0; } else A_ = { k };
      Object.assign(n, be); ut = null; lend = null; fordul(cel, A_ && B_ ? 1300 : 0);
    }
    function nezet(hely, t) { const j = J[hely]; if (!j) return { y: 0, p: 0, f: 80 }; const q = t && jelHelye(hely, t); if (q) { const f = MERET[t] || 46; return { y: q[0], p: hat(q[1]), f }; } const m = (lrc || lr).h, le = H.dataset.elrendezes === "szeles" || H.classList.contains("nagyszin") ? 0 : 15 * Math.max(0, Math.min(1, (300 - m) / 210)); return { y: j.nezet[0], p: j.nezet[1] - le, f: j.nezet[2] }; }

    /* ---- kézzel körbenézés ---- */
    const ujj = new Map(); let csip = 0;
    cv.addEventListener("pointerdown", (e) => { if (e.button) return; cv.setPointerCapture(e.pointerId); ujj.set(e.pointerId, [e.clientX, e.clientY]); sodr = 0; ut = null; lend = null; cv.classList.add("fogja"); if (ujj.size === 1) huz = { x: e.clientX, y: e.clientY, t: performance.now(), vy: 0, vp: 0, ut: 0 }; else { const [a, b] = [...ujj.values()]; csip = Math.hypot(a[0] - b[0], a[1] - b[1]) * 1; huz = { ...huz, f: n.f }; } });
    cv.addEventListener("pointermove", (e) => { if (!ujj.has(e.pointerId) || !huz) return; ujj.set(e.pointerId, [e.clientX, e.clientY]);
      if (ujj.size >= 2) { const [a, b] = [...ujj.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); n.f = Math.max(26, Math.min(100, (huz.f || n.f) * csip / Math.max(30, d))); indit(); return; }
      const f = fok(n.f), t = performance.now(), dt = Math.max(4, t - huz.t), dy = -(e.clientX - huz.x) / f / DEG / Math.max(.45, Math.cos(n.p * DEG)), dp = (e.clientY - huz.y) / f / DEG; n.y += dy; n.p = hat(n.p + dp); huz.vy = huz.vy * .6 + dy / dt * .4; huz.vp = huz.vp * .6 + dp / dt * .4; huz.ut += Math.abs(e.clientX - huz.x) + Math.abs(e.clientY - huz.y); huz.x = e.clientX; huz.y = e.clientY; huz.t = t; indit(); });
    const el_ = (e) => { if (!ujj.delete(e.pointerId)) return; if (ujj.size) { const [a] = [...ujj.values()]; huz = { x: a[0], y: a[1], t: performance.now(), vy: 0, vp: 0, ut: 99 }; return; } cv.classList.remove("fogja"); if (huz && performance.now() - huz.t < 70 && !NYUGI.matches) lend = { y: Math.max(-.32, Math.min(.32, huz.vy)), p: Math.max(-.2, Math.min(.2, huz.vp)) }; huz = null; indit(); };
    cv.addEventListener("pointerup", (e) => { const kopp = huz && ujj.size === 1 && huz.ut < 8; el_(e); if (kopp && H.classList.contains("lapos")) TETT.kinagyit(); }); cv.addEventListener("pointercancel", el_);
    cv.addEventListener("wheel", (e) => { e.preventDefault(); sodr = 0; ut = null; n.f = Math.max(26, Math.min(100, n.f * Math.exp(e.deltaY * .0011))); indit(); }, { passive: false });
    cv.addEventListener("keydown", (e) => { const q = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]; if (!q) return; e.preventDefault(); fordul({ y: n.y + q[0], p: hat(n.p + q[1]), f: n.f }, 320); });
    new ResizeObserver(() => { jelek.forEach((j) => { j.w = 0; }); utolso = 0; meretez(); }).observe(el); document.addEventListener("visibilitychange", () => { if (!document.hidden) indit(); });
    return {
      meretez, menj, nezet, jelek: jelekUj, get hely() { return nev; }, allapot: () => ({ ...n, nev, szint: A_ ? A_.k.szint : 0, mozog: !!(raf || ut) }),
      valaszt(t) { valasztott = t || ""; el.classList.toggle("valasztott", !!t); jelek.forEach((j) => j.el.classList.toggle("on", j.t === t)); utolso = 0; indit(); },
      sodrodj() { if (NYUGI.matches) return; sodr = .0011; sodrTol = performance.now() + 5000; indit(); }, elore(h) { if (gl && J[h] && innerWidth >= 1000) kep(h); }, terkep(be) { el.classList.toggle("terkepes", be); if (be) nev = "terkep"; }
    };
  })();

  /* a körképen látszó tárgyak pöttyei egy helyiségben */
  function jeloloLista(hely, h, kiemelt) {
    const l = h && F.helyisegek[h] ? lapos(h) : [], ki = [], van = JEL[hely] || {};
    Object.entries(van).forEach(([t, q]) => { if (q[2] && t !== kiemelt) return; const E = F.tetelek[t]; if (kiemelt === t && !E) { ki.push({ t, nev: "", href: location.hash, y: q[0], p: q[1], fo: false }); return; } if (!E || !l.includes(t)) return; ki.push({ t, nev: T(E.nev), href: cim(h, t), y: q[0], p: q[1], fo: !!(E.lepesek || (E.foto && S.hely)), sor: E.lepesek ? 0 : 1 }); });
    return ki.sort((a, b) => (a.sor || 0) - (b.sor || 0));
  }
  function szinre(hely, h, t, azonnal) {
    if (!hely) return; TERKEP.el(false); const v = SZIN.nezet(hely, t); SZIN.jelek(jeloloLista(hely, h, t)); SZIN.valaszt(t && jelHelye(hely, t) ? t : ""); SZIN.menj(hely, v, azonnal);
  }

  /* ======================================================================================================
     A KÖRNYÉK TÉRKÉPE
     ====================================================================================================== */
  const TERKEP = (() => {
    const [LA, LO] = (TK && TK.kozep) || F.kapcsolat.hely, KX = 111320 * Math.cos(LA * Math.PI / 180), KY = 111180; let host = null, g = null, jz = null, v = { x: 0, y: 300, z: .15 }, cel = null, raf = 0, P = [], W = 1, H_ = 1, bal = 0, lent = 0, on = "", csop = "";
    const xy = (h) => [(h[1] - LO) * KX, -(h[0] - LA) * KY];
    const tav = (h) => Math.hypot(...xy(h)); const tavSzoveg = (m) => (m < 975 ? Math.max(50, Math.round(m / 50) * 50) + " m" : (m / 1000).toLocaleString(H.lang || "hu", { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + " km");
    function epit() {
      host = document.createElement("div"); host.id = "terkep"; const rozsa = `<g transform="translate(74 74)"><circle r="58" fill="rgba(255,252,242,.55)" stroke="#2a5a78" stroke-width="1.500"/><circle r="48" fill="none" stroke="#2a5a78" stroke-width="1" stroke-dasharray="1.500 4.780"/><path d="M0-46 8-8 46 0 8 8 0 46-8 8-46 0-8-8Z" fill="#fffaf0" stroke="#8a5f1c" stroke-width="1.200"/><path d="M0-46V0L-8-8ZM46 0H0L8-8ZM0 46V0L8 8ZM-46 0H0L-8 8Z" fill="#c48c31"/><path d="M0-40 6-6 0 0-6-6Z" fill="#c22d20"/></g>`;
      const viz = TK.part.replace(/^M/, "M-9000 1900L") + "L9000-2600V-9000H-9000Z";
      host.innerHTML = `<svg class="alap" aria-hidden="true"><defs><pattern id="tk-nad" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M5 24V9M5 9l-3-5M5 9l3-6M17 26V14M17 14l-3-5M17 14l3-6" stroke="#5f7d2c" stroke-width="2.200" fill="none"/></pattern><clipPath id="tk-viz"><path d="${viz}"/></clipPath></defs>
        <rect width="100%" height="100%" fill="#f4e6bf"/><g id="tk-g"><path d="${viz}" fill="#d9eef5"/><g clip-path="url(#tk-viz)" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${TK.part}" stroke="#c6e4ef" stroke-width="1900"/><path d="${TK.part}" stroke="#b2d9e8" stroke-width="1100"/><path d="${TK.part}" stroke="#9ccde0" stroke-width="560"/><path d="${TK.part}" stroke="#86bfd7" stroke-width="210"/></g>
        <path d="${TK.utca}" class="u" fill="none" stroke="#dcc794" stroke-width="13"/><path d="${TK.utca}" fill="none" stroke="#fffdf4" stroke-width="8.500"/><path d="${TK.nadas}" fill="#b9cf83"/><path d="${TK.nadas}" fill="url(#tk-nad)"/><path d="${TK.strand}" fill="#ffd879" stroke="#d9a53a" stroke-width="5"/>
        <path d="${TK.part}" fill="none" stroke="#6b5426" stroke-width="7"/><path d="${TK.molo}" fill="none" stroke="#6b5426" stroke-width="8" stroke-linecap="round"/>
        <path d="${TK.vasut}" fill="none" stroke="#2f2a26" stroke-width="13"/><path d="${TK.vasut}" fill="none" stroke="#fffdf4" stroke-width="7" stroke-dasharray="42 42"/>
        <path d="${TK.fout}" fill="none" stroke="#a8792c" stroke-width="27"/><path d="${TK.fout}" fill="none" stroke="#ffd98a" stroke-width="19"/><path d="${TK.m7}" fill="none" stroke="#8a3f1c" stroke-width="46"/><path d="${TK.m7}" fill="none" stroke="#f08a4b" stroke-width="34"/>
        <text transform="translate(-1250 -330) rotate(-14)" font-family="Big Shoulders Display,Arial Narrow,sans-serif" font-weight="900" font-size="330" letter-spacing="150" fill="#1d6a90" fill-opacity=".26">BALATON</text></g></svg>
        <div class="jelzok"></div><svg class="alap" aria-hidden="true" style="pointer-events:none"><g id="tk-rozsa">${rozsa}</g></svg><div class="meret" data-noi18n><b></b><i></i></div><div class="forras" data-noi18n>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></div>
        <div class="nagyit"><button type="button" class="kgomb csak" data-z="1.500" aria-label="Nagyítás">${IK.plusz}</button><button type="button" class="kgomb csak" data-z=".667" aria-label="Kicsinyítés">${IK.minusz}</button></div>`;
      $("#szin").appendChild(host); g = $("#tk-g", host); jz = $(".jelzok", host);
      jz.innerHTML = `<a class="tj itthon" href="${esc("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(F.kapcsolat.nev + ", " + F.kapcsolat.cim))}" target="_blank" rel="noopener" data-noi18n><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2v15H3.500C5 11 8 6 11 2zM13 5c3.500 3 6 7 7 12h-7zM2 19h20l-3 3.500H5z" fill="#ffd978"/></svg>Zephyr</span></a>` + F.kornyek.helyek.filter((h) => h.hely).map((h) => `<a class="tj" data-h="${h.id}" href="${cim("kornyek", h.id)}"><span><img src="${kepUt("ikon/" + F.kornyek.csoportok.find((c) => c.id === h.csoport).ikon)}" alt=""></span><b>${esc(h.nev)}</b></a>`).join("");
      P = [{ el: $(".itthon", jz), p: [0, 0] }, ...F.kornyek.helyek.filter((h) => h.hely).map((h) => ({ id: h.id, cs: h.csoport, el: $(`[data-h="${h.id}"]`, jz), p: xy(h.hely) }))];
      let fog = null; const uj = new Map();
      host.addEventListener("pointerdown", (e) => { if (e.target.closest("a,button")) return; host.setPointerCapture(e.pointerId); uj.set(e.pointerId, [e.clientX, e.clientY]); cel = null; host.classList.add("fogja"); const a = [...uj.values()]; fog = { x: e.clientX, y: e.clientY, d: a.length > 1 ? Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) : 0, z: v.z }; });
      host.addEventListener("pointermove", (e) => { if (!uj.has(e.pointerId)) return; uj.set(e.pointerId, [e.clientX, e.clientY]); const a = [...uj.values()]; if (a.length > 1) { v.z = hatar(fog.z * Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) / Math.max(30, fog.d)); } else { v.x -= (e.clientX - fog.x) / v.z; v.y -= (e.clientY - fog.y) / v.z; fog.x = e.clientX; fog.y = e.clientY; } ind(); });
      const el = (e) => { uj.delete(e.pointerId); if (!uj.size) host.classList.remove("fogja"); else { const [a] = [...uj.values()]; fog = { x: a[0], y: a[1], d: 0, z: v.z }; } }; host.addEventListener("pointerup", el); host.addEventListener("pointercancel", el);
      host.addEventListener("wheel", (e) => { e.preventDefault(); const r = host.getBoundingClientRect(), mx = e.clientX - r.left - kx(), my = e.clientY - r.top - ky(), z0 = v.z; cel = null; v.z = hatar(v.z * Math.exp(-e.deltaY * .0014)); v.x += mx / z0 - mx / v.z; v.y += my / z0 - my / v.z; ind(); }, { passive: false });
      $$("[data-z]", host).forEach((b) => b.addEventListener("click", () => ugrik({ x: v.x, y: v.y, z: hatar((cel ? cel.b.z : v.z) * +b.dataset.z) }, 350)));
      new ResizeObserver(() => { const elso = W === 1; meret(); if (elso) illeszt(true); ind(); }).observe(host);
    }
    const hatar = (z) => Math.max(.06, Math.min(1.6, z)), kx = () => bal + (W - bal * 2 - job()) / 2 + bal, job = () => (H.dataset.elrendezes === "szeles" ? (parseFloat(getComputedStyle(H).getPropertyValue("--iv")) || 0) * .75 : 0), ky = () => (60 + H_ - lent) / 2;
    function meret() { const r = host.getBoundingClientRect(); W = Math.max(1, r.width); H_ = Math.max(1, r.height); lent = H.dataset.elrendezes === "szeles" ? parseFloat(getComputedStyle(H).getPropertyValue("--dokk")) || 0 : 40; }
    const ind = () => { if (!raf) raf = requestAnimationFrame(kor); };
    function kor(t) { raf = 0; if (cel) { const e = Math.min(1, (t - cel.t0) / cel.ms), s = e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2; v.z = Math.exp(Math.log(cel.a.z) + (Math.log(cel.b.z) - Math.log(cel.a.z)) * s); v.x = cel.a.x + (cel.b.x - cel.a.x) * s; v.y = cel.a.y + (cel.b.y - cel.a.y) * s; if (e >= 1) cel = null; else ind(); }
      v.x = Math.max(-2900, Math.min(2100, v.x)); v.y = Math.max(-900, Math.min(2200, v.y)); const x0 = kx() - v.x * v.z, y0 = ky() - v.y * v.z; g.setAttribute("transform", `translate(${x0.toFixed(1)} ${y0.toFixed(1)}) scale(${v.z.toFixed(4)})`);
      P.forEach((q) => { const x = x0 + q.p[0] * v.z, y = y0 + q.p[1] * v.z; q.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
      let m = [100, 200, 500, 1000, 2000].find((q) => q * v.z > 70) || 2000; $(".meret b", host).textContent = m < 1000 ? m + " m" : m / 1000 + " km"; $(".meret i", host).style.width = m * v.z + "px"; $("#tk-rozsa", host).setAttribute("transform", H.dataset.elrendezes === "szeles" ? `translate(${H.dir === "rtl" ? W - 190 : 26} ${96})` : "translate(-300 0)"); }
    function ugrik(b, ms = 900) { if (NYUGI.matches || !ms) { cel = null; Object.assign(v, b); } else cel = { a: { ...v }, b, t0: performance.now(), ms }; ind(); }
    function illeszt(azonnal) { const l = P.filter((q) => (on ? q.id === on || !q.id : csop ? q.cs === csop || !q.id : true)); const xs = l.map((q) => q.p[0]), ys = l.map((q) => q.p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), szh = H.dataset.elrendezes === "szeles", bw = Math.max(120, W - job() - (szh ? 190 : 150)), bh = Math.max(90, H_ - lent - 60 - (szh ? 190 : 104)); const z = hatar(Math.min(bw / Math.max(260, x1 - x0), bh / Math.max(200, y1 - y0), .95)); ugrik({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 - (szh ? 26 : 22) / z, z }, azonnal ? 0 : 950); }
    return {
      tav, tavSzoveg, el(be) { if (host) host.hidden = !be; SZIN.terkep(be); },
      mutat(cs, id) { if (!TK) return; const uj = !host; if (uj) epit(); $$(".tj[data-h]", jz).forEach((e) => { e.href = cim("kornyek", e.dataset.h); }); host.hidden = false; SZIN.terkep(true); on = id || ""; csop = cs || ""; P.forEach((q) => { if (!q.id) return; q.el.classList.toggle("on", q.id === on); q.el.classList.toggle("halv", !!csop && q.cs !== csop && q.id !== on); }); if (!uj) { meret(); illeszt(); } }
    };
  })();

  /* ======================================================================================================
     WI-FI – titkosítva tárolt adatok, amelyeket csak a vendég belépőkódja nyit
     ====================================================================================================== */
  const NYITOTT = {}; const kodTiszta = (k) => norm(k).toUpperCase().replace(/[^A-Z0-9]/g, "");
  async function wifiNyit(id, kod) {
    const w = WF[id], k = kodTiszta(kod); if (!w || k.length < 8 || !window.crypto || !crypto.subtle) return null;
    const b = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
    try { const a = await crypto.subtle.importKey("raw", new TextEncoder().encode(k), "PBKDF2", false, ["deriveKey"]); const kulcs = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b(w.s), iterations: w.n }, a, { name: "AES-GCM", length: 256 }, false, ["decrypt"]); const d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b(w.i) }, kulcs, b(w.d)))); NYITOTT[id] = d; tar.set("zephyr-kalauz-kod-" + id, k); d.kod = k; return d; } catch (e) { return null; }
  }
  const wifiAdat = () => NYITOTT[S.id] || (MINTA && MINTA.halozat ? Object.assign({ minta: true }, MINTA, { halozat: MINTA.halozat.replace("{apt}", A().nev.normalize("NFD").replace(/[\u0300-\u036f]/g, "")) }) : null);
  const wifiSzoveg = (d) => { const e = (s) => String(s).replace(/([\\;,:"])/g, "\\$1"); return `WIFI:T:WPA;S:${e(d.halozat)};P:${e(d.jelszo)};;`; };

  /* ======================================================================================================
     A LAPOK
     ====================================================================================================== */
  const visszaGomb = (fel, ...hova) => `<a class="vissza" href="${cim(...hova)}">${IK.balra}<span>${esc(fel)}</span></a>`;
  const dologHtml = (j, nev, o = {}) => `<${o.href ? `a href="${esc(o.href)}"` : `button type="button"${o.attr || ""}`} class="dolog${o.on ? " on" : ""}" data-j="${j}"><span class="d"><img src="${rajz(j)}" alt="" style="--n:${NAGY[j] || .92}" loading="lazy" decoding="async"></span>${o.db ? `<span class="db">${esc(o.db)}</span>` : ""}${o.pipa ? `<span class="pipa">${IK.pipa}</span>` : ""}<span class="c"><b>${esc(nev)}</b></span></${o.href ? "a" : "button"}>`;
  const NAGY = { placemat: .56, funnel: .74, kettle: .86, blanket: .8, beachmat: .72, konyvek: .86, microcover: .62, dishrack: .62, clock: .78, citrus: .56, alarm: .5, fusebox: .74, mop: 1, broom: 1, nailbrush: .6, vanity: .72, sewing: .74, floorcleaner: .92, toiletbrush: .9, hangers: .74, bowls: .78, tray: .62, cuttingboard: .74, toothpick: .6, salt: .62, saltpepper: .62, sugar: .84, sweet: .66, opener: .78, smallcut: .8, cutlery: .92, plates: .72, napkin: .68, breadbasket: .74, coffeebean: .8, tea: .74, sponge: .56, cloth: .62, binbag: .66, bin: 1, papertowel: .92, dishsoap: .86, pods: .72, pan: .74, crepe: .72, pot: .8, colander: .74, grater: .86, scissors: .84, canopener: .8, corkscrew: .86, kidset: .74, glasses: .96, towel: .78, toothbrush: .78, comb: .66, hairdryer: .84, toiletpaper: .74, bathmat: .66, handsoap: .8, amenity: .78, freshener: .86, charger: .7, phoneholder: .84, nightlamp: .8, floorlamp: 1, acremote: .82, tvremote: .82, shutter: .96, mosquito: .94, ashtray: .54, standash: 1, rack: .92, extinguisher: 1, firstaid: .8 };
  /* polcsorok: annyi tárgy egy sorban, amennyi kényelmesen elfér, a sorok egyenletesen telnek meg */
  function rendez(gy = document) { $$(".polc", gy).forEach((p) => { const d = $$(".dolog", p), N = d.length; if (!N) return; const w = p.clientWidth || 360, max = Math.max(3, Math.floor(w / (H.dataset.elrendezes === "szeles" || innerWidth >= 700 ? 122 : 106))), sorok = Math.ceil(N / max), al = Math.floor(N / sorok), tobb = N % sorok; if (p.dataset.n === max + ":" + N) return; p.dataset.n = max + ":" + N; const tu = $(".tudni", p); let i = 0; const r = []; for (let s = 0; s < sorok; s++) { const db = al + (s < tobb ? 1 : 0), e = document.createElement("div"); e.className = "sorp"; e.style.setProperty("--db", db); d.slice(i, i + db).forEach((x) => e.appendChild(x)); i += db; r.push(e); } p.replaceChildren(...r); if (tu) { const on = $(".dolog.on", p); on ? on.closest(".sorp").after(tu) : p.append(tu); } }); }
  const MINTAK = { 1: ["k6 s2"], 2: ["s2", "s2"], 3: ["s2", "", ""], 4: ["k4 s2", "k2", "k2", "k6"], 5: ["s2", "", "", "", ""], 6: ["s2", "", "", "k2", "k2", "k2"], 7: ["s2", "", "", "k2", "k2", "k2 s2", "k4"], 8: ["s2", "", "", "k2", "k2", "k2", "", ""], 9: ["s2", "", "", "k2", "k2", "k2", "k2", "k2", "k2"] };
  function mozaik(l, h) { const m = MINTAK[Math.min(9, l.length)] || []; return `<div class="mozaik">${l.map((t, i) => `<a class="mz ${m[i] == null ? "k2" : m[i]}" href="${cim(h || holVan(t), t)}"><img src="${foto(t)}" alt="" loading="lazy" decoding="async"><b>${esc(F.tetelek[t].nev)}</b></a>`).join("")}</div>`; }

  function wifiKartya() {
    const d = wifiAdat(), torony = `<span class="feny" aria-hidden="true"></span><div class="torony"><img src="${kepUt("ikon/wifi")}" alt=""></div>`;
    if (d) return `<section class="wifi" id="wifi">${torony}<div class="sz"><h2>Wi-Fi</h2><p class="halo" data-noi18n>${esc(d.halozat)}</p>${d.minta ? '<p class="kis">Minta: a valódi adatok még hiányoznak.</p>' : ""}</div><div class="gombsor"><button type="button" class="gomb arany" data-tett="qr">${IK.qr}<span>QR-kód nagyban</span></button><button type="button" class="gomb vil" data-tett="jelszo">${IK.masol}<span>Jelszó másolása</span></button></div></section>`;
    if (WF[S.id]) return `<section class="wifi" id="wifi">${torony}<div class="sz"><h2>Wi-Fi</h2><p class="kis">Írd be a kódot a szobában lévő kártyáról.</p></div><form class="kod" data-tett="kod"><input type="text" name="kod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9" placeholder="ABCD-1234" aria-label="Belépőkód" data-noi18n><button class="gomb arany"><span>Mehet</span></button></form></section>`;
    return `<section class="wifi" id="wifi">${torony}<div class="sz"><h2>Wi-Fi</h2><p class="kis">Ingyenes. A jelszó a szobában, a tájékoztató füzetben van.</p></div></section>`;
  }
  function napSor() {
    const x = (o) => ((o - 6.5) / 18.5 * 100).toFixed(1), m = new Date(), o = m.getHours() + m.getMinutes() / 60, l = [[10, "ikon/ora10", "10:00", "Távozás"], [15, "ikon/ora15", "15:00", "Érkezés"], [22, "zaszlo/csend", "22:00", "Csend"]];
    return `<ul class="nap" aria-label="A nap rendje"><svg viewBox="0 0 600 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0 11${"q12.500-10 25 0t25 0".repeat(12)}" fill="none" stroke="var(--f)" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>${o > 7.5 && o < 24 ? `<img class="most" style="inset-inline-start:${x(o)}%" src="img/kartya/hajo-${S.id}.webp" alt="">` : ""}${l.map(([h, k, b, s]) => `<li style="inset-inline-start:${x(h)}%"><img src="${kepUt(k)}" alt=""><b data-noi18n>${b}</b><span>${s}</span></li>`).join("")}</ul>`;
  }
  const MIK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.500" y="2.500" width="7" height="12" rx="3.500"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500v3M8.500 21.500h7"/></svg>';
  /* ======================================================================================================
     A JEGYZÉK TELEFONON – helyiségsáv (mindig fent), rekeszek (a helyiség egy képernyőn), tárgy nézet (fent a kép, alatta a tudnivaló)
     ====================================================================================================== */
  const szobaKep = (x) => { const q = A().kepek[x]; return q.startsWith("foto:") ? q.slice(5) + "-k.jpg" : `img/szoba/${q}.webp`; };
  const szobaLinkek = (h) => szobai().map((x) => `<a href="${cim(x)}"${x === h ? ' aria-current="page"' : ""}><i style="background-image:url('${szobaKep(x)}')"></i><b>${esc(F.helyisegek[x].rovid || F.helyisegek[x].nev)}</b></a>`).join("");
  const SAVH = $("#szobasav"), TL = $("#targylap"), NYIT = new Map(), nyitKulcs = (h) => S.id + "/" + h;
  function szobaSav(h) { if (SAVH.dataset.apt !== S.id) { SAVH.dataset.apt = S.id; SAVH.innerHTML = szobaLinkek(h); } $$("a", SAVH).forEach((a, i) => (szobai()[i] === h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"))); }
  /* a rekesz rövid neve, és hogy melyik tárgyak rajza látszik rajta elöl */
  const RNEV = { "Bekészítve, a szekrényben": "Bekészítve", "A beépített szekrényben": "Beépített szekrény" };
  const ELOL = new Set("plates cutlery glasses kidset bowls cuttingboard citrus sponge pot pan grater corkscrew dishrack dishsoap bin pods tvremote konyvek floorlamp acremote mosquito towel nightlamp charger toothbrush comb handsoap showergel mop broom".split(" "));
  function rekeszHtml(P, [nev, l], i, n) {
    const szel = n % 2 === 1 && i === n - 1, nagy = n <= 4, f = l.filter((x) => foto(x)), fo = f.length > 1 || f.length === l.length;
    const m = fo ? f.slice(0, szel ? 5 : nagy ? 4 : 3) : l.filter((x) => !foto(x)).sort((a, b) => ELOL.has(b) - ELOL.has(a)).slice(0, szel || nagy ? 8 : 4);
    return `<button type="button" class="rekesz${szel ? " szel" : ""}" data-tett="rekesz" data-k="${i}" aria-expanded="false" aria-controls="nyitott"><span class="fulke ${fo ? "fo" : P.polc}${!fo && nagy && !szel && m.length > 4 ? ` ketto" style="--o:${Math.ceil(m.length / 2)}` : ""}" aria-hidden="true">${m.map((x) => (fo ? `<i style="background-image:url('${foto(x)}')"></i>` : `<img src="${rajz(x)}" alt="" style="--n:${NAGY[x] || .92}" decoding="async">`)).join("")}</span><b>${esc(RNEV[nev] || nev)}</b></button>`;
  }
  function nyitottHtml(h, i, t) {
    const P = F.helyisegek[h], [nev, l] = tetelei(h)[i], f = l.filter((x) => foto(x)), p = l.filter((x) => !foto(x));
    return `<section class="nyitott" id="nyitott" aria-label="${esc(T(nev))}"><div>${f.length ? `<div class="nyfoto${f.length % 2 ? " ptl" : ""}">${f.map((x) => `<a class="mz${x === t ? " on" : ""}" data-j="${x}" href="${cim(h, x)}"><img src="${foto(x)}" alt="" decoding="async"><b>${esc(F.tetelek[x].nev)}</b></a>`).join("")}</div>` : ""}${p.length ? `<div class="polc ${P.polc}">${p.map((x) => dologHtml(x, F.tetelek[x].nev, { href: cim(h, x), db: F.tetelek[x].db, on: x === t })).join("")}</div>` : ""}</div></section>`;
  }
  const dokkTeteje = () => Math.min(innerHeight - 8, $("#dokk").getBoundingClientRect().top + 1), ablakTeteje = () => meret("--keret") + (H.classList.contains("nezos") ? meret("--nh") + TL.offsetHeight : 0);
  /* egy elem a fenti sáv (vagy a tárgy nézet) és a dokk közötti ablakba kerül, a lehető legkisebb mozgással */
  function ablakba(e, azonnal, magas) { const q = e.getBoundingClientRect(), nev = $(".c b", e), fent = ablakTeteje() + 8, al = magas || Math.max(q.bottom, nev ? nev.getBoundingClientRect().bottom + 2 : 0), lent = dokkTeteje(); let d = 0; if (q.top < fent) d = q.top - fent; else if (al > lent) d = Math.min(al - lent, q.top - fent); if (Math.abs(d) > 2) window.scrollBy({ top: d, behavior: azonnal || NYUGI.matches ? "auto" : "smooth" }); }
  /* kinyitja az i. rekeszt (–1: mind csukva); egyszerre egy van nyitva, és a megkoppintott rekesz a helyén marad a képernyőn */
  function nyit(h, i, azonnal) {
    const k = $$(".rekesz", tart), b = k[i], y0 = b ? b.getBoundingClientRect().top : 0, regi = $(".nyitott", tart); if (regi) regi.remove(); NYIT.set(nyitKulcs(h), b ? i : -1); k.forEach((x) => x.setAttribute("aria-expanded", x === b)); if (!b) return;
    let v = b; for (let n = i + 1; n < k.length && k[n].offsetTop === b.offsetTop; n++) v = k[n]; const uj = document.createElement("div"); uj.innerHTML = nyitottHtml(h, i, S.ut[1]); v.after(uj.firstElementChild);
    const ny = $(".nyitott", tart), r1 = b.getBoundingClientRect(), r2 = ny.getBoundingClientRect(); ny.style.setProperty("--nx", (r1.left + r1.width / 2 - r2.left).toFixed(1) + "px"); if (!azonnal) ny.classList.add("nyilik"); rendez(ny);
    if (azonnal) return; const d = b.getBoundingClientRect().top - y0; if (Math.abs(d) > 1) window.scrollBy(0, d); ablakba(b, false, ny.getBoundingClientRect().bottom);
  }
  function racsKesz(h, t) {
    const cs = tetelei(h), kl = nyitKulcs(h); let i = t ? cs.findIndex(([, l]) => l.includes(t)) : NYIT.has(kl) ? NYIT.get(kl) : -1;
    /* ha a képernyőre úgy is minden rekesz ráfér, az első eleve nyitva van */
    if (i < 0 && !t && !NYIT.has(kl)) { nyit(h, 0, true); const u = $(".racs", tart).lastElementChild, lap = $("#lap"); if (meret("--keret") + meret("--csik") + u.getBoundingClientRect().bottom - lap.getBoundingClientRect().top > dokkTeteje() + 4) nyit(h, -1); NYIT.delete(kl); }
    if (i >= 0) nyit(h, i, true); rekeszIlleszt(); nezo(h, t, true);
  }
  /* a kiválasztott tárgy: ha a fényképen megmutatható, előjön a kép; alatta a neve, a helye és a tudnivaló. A lista a helyén marad. */
  function nezo(h, t, azonnal) {
    const be = !!t && !szeles(), y0 = tart.getBoundingClientRect().top;
    if (be) { const E = F.tetelek[t], q = kisKep(t), hol = holRejtve(t, true); TL.innerHTML = `<img class="${q.fo ? "fo" : ""}" src="${q.src}" alt=""><div><button type="button" class="bz" data-tett="zar" aria-label="${esc(T("Bezárás"))}">${IK.x}</button><b>${esc(torheto(T(E.nev)))}</b>${hol}${E.rovid ? `<p>${esc(torheto(T(E.rovid)))}</p>` : ""}</div>`; TL.hidden = false; TL.classList.remove("rajztalan"); } else TL.hidden = true;
    H.classList.toggle("kepes", be && !!jelHelye(A().kepek[h], t)); H.classList.toggle("nezos", be); if (be && TL.offsetHeight > 140) TL.classList.add("rajztalan");   /* hosszabb szövegnél a rajz helyét is a szöveg kapja */ H.style.setProperty("--tlh", (be ? TL.offsetHeight : 0) + "px"); SZIN.meretez(azonnal);
    if (azonnal) return; const d = tart.getBoundingClientRect().top - y0; if (Math.abs(d) > 1) window.scrollBy(0, d); const e = be && $(".racs .on", tart); if (e) ablakba(e);
  }
  function kijelol(h, t) {
    const kl = nyitKulcs(h), most = $$(".rekesz", tart).findIndex((e) => e.getAttribute("aria-expanded") === "true"), i = t ? tetelei(h).findIndex(([, l]) => l.includes(t)) : NYIT.has(kl) ? NYIT.get(kl) : most;
    if (t && i >= 0 && most !== i) nyit(h, i, true); $$(".racs .on", tart).forEach((e) => e.classList.remove("on")); const e = t && $(`.nyitott [data-j="${t}"]`, tart); if (e) e.classList.add("on"); nezo(h, t); if (!t && most !== i) nyit(h, i);
  }
  /* új oldal azonnal, a koppintás pillanatában (így iPhone-on a billentyűzet is előjön) · a tárgy nézet bezárása a vissza gombbal egyenértékű */
  const helyben = (c) => { history.replaceState(history.state, "", c); verem.pop(); rajzol(); };
  function zar() { if (!S.ut[1]) return; if (verem[verem.length - 2] === nyitKulcs(S.ut[0])) history.back(); else helyben(cim(S.ut[0])); }

  const LAPOK = {
    kezdo() {
      const a = A(), van = new Set(szobai().flatMap((h) => lapos(h))), gy = [...F.gyors.filter((t) => van.has(t)), "microwave", "shower", "towelrad"].filter((t, i, l) => van.has(t) && l.indexOf(t) === i).slice(0, 6), z = F.hazirend.zaszlok, n = szobai().length;
      return { cim: a.udv, hely: a.kepek.nappali || a.kepek.szoba, h: a.kepek.nappali ? "nappali" : "szoba", sodr: true, html: `
        <header class="udv"><div><h1 class="cim">${esc(a.udv)}</h1>${a.zarva ? `<span class="meg">${esc(a.zarva)}</span>` : ""}</div><div class="viz" aria-hidden="true"><img class="hajo" src="img/kartya/hajo-${S.id}.webp" alt=""></div></header>
        <div class="kereso">${IK.nagyito}<input type="search" id="keres" placeholder=" " aria-label="Mit keresel?" enterkeyhint="search" autocomplete="off"><span class="kerd" aria-hidden="true" data-noi18n>${esc(T("Mit keresel?")).replace(/\s*[?？؟]/, (q) => `<b>${q}</b>`)}</span><button type="button" class="mik" data-tett="hang" aria-label="Keresés hanggal" aria-pressed="false">${MIK}</button></div><div id="talalat" hidden></div>
        <div id="otthon">
          <h2 class="csop elso">Felszerelési jegyzék</h2><nav class="szobaracs n${n}" style="--n:${n}" aria-label="Helyiségek">${szobai().map((x) => `<a href="${cim(x)}"><i style="background-image:url('${szobaKep(x)}')"></i><b>${esc(F.helyisegek[x].rovid || F.helyisegek[x].nev)}</b></a>`).join("")}</nav>
          ${wifiKartya()}${napSor()}
          <h2 class="csop">Hol találom?</h2><div class="polc tolgy">${F.holvan.filter((t) => van.has(t)).map((t) => dologHtml(t, F.tetelek[t].nev, { href: cim(holVan(t), t) })).join("")}</div>
          <h2 class="csop">Így működik</h2>${mozaik(gy)}
          <div class="kapuk"><a class="kapu" href="${cim("hazirend")}"><b>Házirend</b><span class="kp"><img src="${kepUt("zaszlo/" + z[0].zaszlo)}" alt=""><img src="${kepUt("zaszlo/" + z[2].zaszlo)}" alt=""></span></a>
            <a class="kapu" href="${cim("indulas")}"><b>Indulás előtt</b><span class="kp"><img src="${rajz("borond")}" alt=""></span></a>
            <a class="kapu" href="${cim("keresre")}"><b>Külön kérésre</b><span class="kp"><img src="${rajz("crib")}" alt=""></span></a>
            <button type="button" class="kapu" data-tett="oszt"><b>Küldd el a társaidnak</b><span class="kp"><img src="${kepUt("ikon/telefon")}" alt=""></span></button></div>
          <section class="nevado"><img src="img/kartya/hajo-${S.id}.webp" alt="" loading="lazy"><div><b>${esc(a.hajo.cim)}</b><p>${esc(a.hajo.szoveg)}</p></div></section>
        </div>`, kesz: udvIlleszt };
    },
    helyiseg(h, t) {
      const P = F.helyisegek[h], a = A(), cs = tetelei(h), E = t && F.tetelek[t];
      if (E && E.lepesek && lapos(h).includes(t)) return LAPOK.keszulek(h, t);
      const kep = (x) => a.kepek[x], alja = `<a class="kapu alja" href="${cim("keresre")}"><b>Külön kérésre</b><span class="kp"><img src="${rajz("crib")}" alt=""><img src="${rajz("iron")}" alt=""></span></a>`, meg = a.megjegyzes && !kep(h).startsWith("foto:") ? `<p class="alcim">${esc(a.megjegyzes)}</p>` : "";
      if (!szeles()) return { cim: P.nev, hely: kep(h), h, targy: t, html: `<h1 class="sr">${esc(P.nev)}</h1><div class="racs${cs.length <= 4 ? " nagy" : ""}" style="--n:${cs.length}">${cs.map((c, i) => rekeszHtml(P, c, i, cs.length)).join("")}</div>${meg}${alja}`, kesz: () => racsKesz(h, t) };
      const szobak = `<nav class="szobak" aria-label="Helyiségek">${szobaLinkek(h)}</nav>`;
      return { cim: P.nev, hely: kep(h), h, targy: t, html: `${szobak}<h1 class="cim">${esc(P.nev)}</h1>${meg}${cs.map(([nev, l], i) => {
        const f = l.filter((x) => foto(x)), r = l.filter((x) => !foto(x)); return `${i ? `<h2 class="csop">${esc(nev)}</h2>` : `<h2 class="csop" style="margin-top:20px">${esc(nev)}</h2>`}${f.length ? mozaik(f, h) : ""}${f.length && r.length ? '<div style="height:14px"></div>' : ""}${r.length ? `<div class="polc ${P.polc}">${r.map((x) => dologHtml(x, F.tetelek[x].nev, { href: cim(h, x), db: F.tetelek[x].db, on: x === t })).join("")}${r.includes(t) ? tudniHtml(t) : ""}</div>` : ""}${f.includes(t) && t ? `<div class="polc-tudni">${tudniHtml(t)}</div>` : ""}`; }).join("")}${alja}` };
    },
    keszulek(h, t) {
      const E = keszulek(t), k = foto(t), P = F.helyisegek[h];
      return { cim: E.nev, hely: A().kepek[h], h, targy: t, html: `<div class="keszulek">${visszaGomb(P.nev, h)}<h1 class="cim">${esc(E.nev)}</h1>${E.tipus ? `<p class="tip" data-noi18n>${esc(E.tipus)}</p>` : ""}
        ${E.adatok ? `<ul class="cimkek">${E.adatok.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${k ? `<figure class="fotok"><img src="${k}" alt="${esc(T(E.nev))}"></figure>` : ""}
        <ol class="lepesek">${E.lepesek.map(([c, d]) => `<li><button type="button" class="lepes" data-tett="lepes" aria-pressed="false"><i></i><span><b>${esc(c)}</b>${d ? `<span>${esc(d)}</span>` : ""}</span></button></li>`).join("")}</ol>
        ${E.fontos ? `<section class="figy"><h2>${IK.vigyazz}<span>Fontos</span></h2><ul>${E.fontos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
        <div class="gombsor utana">${E.utmutato ? `<a class="gomb vil" href="${esc(E.utmutato)}" target="_blank" rel="noopener">${IK.pdf}<span>Gyári útmutató (PDF)</span></a>` : ""}<a class="gomb zold" href="tel:${F.kapcsolat.hivo}">${IK.telefon}<span>Nem megy? Hívj minket</span></a></div></div>` };
    },
    haz(k) {
      const l = F.haz, x = l.find((q) => q.id === k), d = NYITOTT[S.id];
      return { cim: "A ház", hely: x && x.kep ? x.kep : "kert", h: "", targy: "", sima: !x, html: `<h1 class="cim">A ház</h1><p class="alcim">Mindez ingyenes, és a tiéd is.</p>
        <div class="helyek" style="margin-top:20px">${l.map((q) => `<section class="hely${q === x ? " nyit" : ""}" id="h-${q.id}"><button type="button" data-tett="hely" data-k="${q.id}" aria-expanded="${q === x}">${q.foto ? `<img class="ft" src="${q.foto}-k.jpg" alt="" loading="lazy">` : q.kep ? `<img class="ft" src="img/szoba/${q.kep}.webp" alt="" loading="lazy">` : `<img class="rj" src="${rajz(q.polc[0][0])}" alt="">`}<b>${esc(q.nev)}</b>${IK.le}</button>${q === x ? `<div class="bel"><ul class="tudnivalok">${q.tudni.map((s) => `<li${/tilos/i.test(s) ? ' class="tilos"' : ""}>${esc(s)}</li>`).join("")}${q.utana ? `<li>${esc(q.utana)}</li>` : ""}</ul>
          ${q.ut ? `<h3>Így találod meg</h3><ol class="utv">${q.ut.map((s) => `<li><span>${esc(s)}</span></li>`).join("")}</ol>${d && d.kulcs ? `<p class="kulcsjegy" data-noi18n>${esc(d.kulcs)}</p>` : ""}` : ""}${q.polc.length ? `<div class="polc ${q.id === "baba" ? "baba" : "terasz"}">${q.polc.map(([j, n]) => dologHtml(j, n, { href: cim("haz", q.id) })).join("")}</div>` : ""}</div>` : ""}</section>`).join("")}</div>
        <a class="kapu" style="margin-top:22px" href="${cim("hazirend")}"><b>Házirend</b><span class="kp"><img src="${kepUt("zaszlo/csend")}" alt=""><img src="${kepUt("zaszlo/dohany")}" alt=""></span></a>
        <section class="nevado"><img src="img/zephyr-logo-s.png" alt="" style="filter:brightness(.55)" loading="lazy"><div><b>${esc(F.nevado.cim)}</b><p>${esc(F.nevado.szoveg)}</p></div></section>` };
    },
    hazirend(z) {
      return { cim: "Házirend", hely: "kert", h: "", sima: true, html: `${visszaGomb("A ház", "haz")}<h1 class="cim">Házirend</h1><p class="alcim">Koppints egy zászlóra.</p>
        <div class="zsinor">${F.hazirend.zaszlok.map((q, i) => `<a class="zaszlo${q.zaszlo === z ? " on" : ""}" href="${cim("hazirend", q.zaszlo)}" data-z="${q.zaszlo}" style="--kes:${(-i * .73).toFixed(2)}s"><span class="l"><img src="${kepUt("zaszlo/" + q.zaszlo)}" alt="" loading="lazy"></span><b>${esc(q.nev)}</b></a>`).join("")}</div>
        <div class="gombsor utana"><a class="gomb vil teli" href="${F.hazirend.pdf}" target="_blank" rel="noopener">${IK.pdf}<span>A teljes házirend (PDF)</span></a></div>`, kesz: zsinor };
    },
    kornyek(k) {
      const K = F.kornyek, x = K.helyek.find((q) => q.id === k), cs = x ? x.csoport : K.csoportok.some((c) => c.id === k) ? k : "etel", C = K.csoportok.find((c) => c.id === cs), t = (q) => (q.hely ? TERKEP.tavSzoveg(TERKEP.tav(q.hely)) : q.tav || ""), ut = (q) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q.cim);
      return { cim: "Környék", terkep: [cs, x ? x.id : ""], html: `<h1 class="cim">Környék</h1>
        <div class="szurok" role="group" aria-label="Mit keresel?">${K.csoportok.map((c) => `<button type="button" data-tett="szuro" data-k="${c.id}" aria-pressed="${c.id === cs}"><img src="${kepUt("ikon/" + c.ikon)}" alt=""><span>${esc(c.nev)}</span></button>`).join("")}</div>
        ${x ? `<article class="hkartya">${x.foto ? `<img class="ft" src="img/latnivalo/${x.foto}.jpg" alt="">` : ""}<div class="bel"><h2 data-noi18n>${esc(T(x.nev))}</h2><p>${esc(x.sor)}</p><ul class="cimkek">${t(x) ? `<li data-noi18n>${esc(T(t(x)))}</li>` : ""}${x.nyitva ? `<li>${esc(x.nyitva)}</li>` : ""}</ul><div class="gombsor"><a class="gomb" href="${esc(ut(x))}" target="_blank" rel="noopener">${IK.ut}<span>Útvonal</span></a>${x.telefon ? `<a class="gomb zold" href="tel:${x.telefon.replace(/\s/g, "")}">${IK.telefon}<span data-noi18n>${esc(x.telefon)}</span></a>` : ""}</div></div></article>` : ""}
        <h2 class="csop">${esc(C.nev)}</h2><div class="sorok">${K.helyek.filter((q) => q.csoport === cs && q !== x).map((q) => `<a class="sor" href="${cim("kornyek", q.id)}"><span class="kp${q.foto ? " fo" : ""}"><img src="${q.foto ? `img/latnivalo/${q.foto}.jpg` : kepUt("ikon/" + C.ikon)}" alt="" loading="lazy"></span><span><b>${esc(q.nev)}</b><span>${esc(q.sor)}</span></span><em data-noi18n>${esc(T(t(q)))}</em></a>`).join("")}</div>
        <h2 class="csop">Keresés a térképen</h2><div class="keresok">${K.keresok.map(([n, q]) => `<a href="${esc("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q))}" target="_blank" rel="noopener"><span>${esc(n)}</span>${IK.ki}</a>`).join("")}</div>
        <p class="megj">A távolság légvonalban értendő. Indulás előtt nézd meg a nyitvatartást.</p>` };
    },
    segitseg(k) {
      const G = F.segitseg, x = G.bajok.find((q) => q.id === k), h = "konyha", hivas = `<a class="hivas" href="tel:${F.kapcsolat.hivo}"><img src="${kepUt("ikon/telefon")}" alt=""><span>Hívj minket</span><b data-noi18n>${esc(F.kapcsolat.telefon)}</b></a>`;
      if (x) { const sz = x.targy ? (jelHelye(A().kepek.konyha, x.targy) ? "konyha" : holVan(x.targy)) : ""; return { cim: x.nev, hely: A().kepek[sz || "konyha"], h: sz, targy: x.targy, html: `<div class="sos">${visszaGomb("Segítség", "segitseg")}<h1 class="cim"><img src="${kepUt(x.ikon)}" alt=""><span>${esc(x.nev)}</span></h1>
        <ol class="lepesek">${x.lepesek.map((c) => `<li><button type="button" class="lepes" data-tett="lepes" aria-pressed="false"><i></i><span><b>${esc(c)}</b></span></button></li>`).join("")}</ol>${x.hivo ? `<div class="szamok"><a class="szeles" style="background:linear-gradient(180deg,#c22d20,#8e1a10);border-color:#ffd9ce" href="tel:${x.hivo[0]}"><b data-noi18n>${x.hivo[1]}</b><span>Hívás</span></a></div>` : ""}${x.wifi ? wifiKartya() : ""}${hivas}</div>` }; }
      return { cim: "Segítség", hely: A().kepek.konyha, h: "konyha", sima: true, html: `<h1 class="cim">Segítség</h1>${hivas}
        <div class="szamok">${G.szamok.map((s) => `<a href="tel:${s.hivo}"><b data-noi18n>${s.szam}</b><span>${esc(s.nev)}</span></a>`).join("")}<a class="szeles" href="tel:+36303838383"><b data-noi18n>+36 30 383 8383</b><span>Vízimentők – riasztás</span></a></div>
        <h2 class="csop">Mi a baj?</h2><div class="bajok">${G.bajok.map((q) => `<a class="baj${q.surgos ? " surgos" : ""}" href="${cim("segitseg", q.id)}"><img src="${kepUt(q.ikon)}" alt="" loading="lazy"><span>${esc(q.nev)}</span></a>`).join("")}</div>
        <h2 class="csop">Kapcsolat</h2><div class="sorok"><a class="sor" href="mailto:${F.kapcsolat.email}"><span class="kp"><img src="${rajz("fuzet")}" alt=""></span><span><b data-noi18n>${F.kapcsolat.email}</b><span data-noi18n>${esc(F.kapcsolat.hazigazda)}</span></span>${IK.nyil}</a>
        <button type="button" class="sor" data-tett="cim"><span class="kp"><img src="${rajz("kulcs")}" alt=""></span><span><b data-noi18n>${esc(F.kapcsolat.cim)}</b><span>Koppints a másoláshoz</span></span>${IK.nyil}</button></div>` };
    },
    keresre() {
      const v = KOSAR(); return { cim: "Külön kérésre", hely: A().kepek.halo || A().kepek.szoba, h: A().kepek.halo ? "halo" : "szoba", sima: true, html: `${visszaGomb("Kezdőlap")}<h1 class="cim">Külön kérésre</h1><p class="alcim">Ingyen adjuk. Jelöld be, amire szükséged van.</p>
        <div class="polc baba" style="margin-top:20px">${F.keresre.map((q) => dologHtml(q.jel, q.nev, { pipa: true, attr: ` data-tett="ker" data-k="${q.jel}" aria-pressed="${v.has(q.jel)}"` })).join("")}</div><div id="kosar"></div>`, kesz: kosarRajz };
    },
    indulas() {
      const v = PIPAK(); return { cim: "Indulás előtt", hely: A().kepek.konyha, h: "konyha", sima: true, html: `${visszaGomb("Kezdőlap")}<h1 class="cim">Indulás előtt</h1><p class="alcim">Távozás 10:00-ig</p>
        <div class="ut" aria-hidden="true"><div class="hullam h2"></div><img class="vit" src="img/kartya/hajo-${S.id}.webp" alt=""><div class="hullam"></div></div>
        <ul class="pipak">${F.indulas.map((q, i) => `<li><button type="button" data-tett="pipa" data-k="${i}" data-t="${q.jel}" aria-pressed="${v.has(i)}"><span class="kp"><img src="${rajz(KEPERE[q.jel] || q.jel)}" alt=""></span><span>${esc(q.nev)}</span><i>${IK.pipa}</i></button></li>`).join("")}</ul><div id="kesz"></div>`, kesz: pipaRajz };
    }
  };
  function holRejtve(t, ford) { const h = szobai().find((x) => location.hash.includes("/" + x)) || holVan(t), q = h && jelHelye(A().kepek[h], t); return q && q[2] && !(F.tetelek[t].rovid || "").startsWith(q[2]) ? `<span class="holvan">${esc(ford ? T(q[2]) : q[2])}</span>` : ""; }
  function tudniHtml(t) { const E = F.tetelek[t], q = kisKep(t); return `<div class="tudni" role="status">${q.fo ? "" : `<img src="${q.src}" alt="">`}<p><b>${esc(E.nev)}</b>${holRejtve(t)}${esc(E.rovid || "")}</p></div>`; }

  /* a zászlósor kötelei: minden sor fölött egy, enyhén belógva */
  function zsinor(el) {
    const zs = $(".zsinor", el); if (!zs) return; $$(".kotel,.tudni", zs).forEach((k) => k.remove()); const l = $$(".zaszlo", zs), on = $(".zaszlo.on", zs), n = getComputedStyle(zs).gridTemplateColumns.split(" ").length;
    if (on) { const i = l.indexOf(on), q = F.hazirend.zaszlok.find((z) => z.zaszlo === on.dataset.z), d = document.createElement("div"); d.className = "tudni"; d.setAttribute("role", "status"); d.innerHTML = `<p><b>${esc(q.nev)}</b>${esc(q.szoveg)}</p>`; d.style.gridColumn = "1/-1"; l[Math.min(l.length - 1, Math.floor(i / n) * n + n - 1)].after(d); }
    let y = null; l.forEach((z) => { const t = z.offsetTop; if (t === y) return; y = t; const s = document.createElement("div"); s.className = "kotel"; s.style.top = t - 5 + "px"; s.innerHTML = '<svg width="100%" height="34" viewBox="0 0 600 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2C200 15 400 15 600 2" fill="none" stroke="#7a4f1c" stroke-width="7" vector-effect="non-scaling-stroke"/><path d="M0 2C200 15 400 15 600 2" fill="none" stroke="#e9c483" stroke-width="4.500" stroke-dasharray="7 4" vector-effect="non-scaling-stroke"/></svg>'; zs.prepend(s); });
  }

  /* ---------- kérések, távozás ---------- */
  const halmaz = (kulcs) => { const m = {}; return () => { if (!m[S.id]) { m[S.id] = new Set(); try { const r = JSON.parse(tar.get(kulcs + S.id) || "null"); if (r && Date.now() - r.t < 864e5) m[S.id] = new Set(r.l); } catch (e) {} } return m[S.id]; }; };
  const KOSAR = halmaz("zephyr-kalauz-keres-"), PIPAK = halmaz("zephyr-kalauz-pipa-"), mentes = (kulcs, s) => tar.set(kulcs + S.id, JSON.stringify({ t: Date.now(), l: [...s] }));
  function kosarRajz() {
    const v = KOSAR(), k = $("#kosar"); if (!k) return; const l = F.keresre.filter((q) => v.has(q.jel)); if (!l.length) { k.className = ""; k.innerHTML = ""; return; }
    const sz = `Zephyr – ${A().nev}: kérjük a következőket: ${l.map((q) => q.nev.toLowerCase()).join(", ")}. Köszönjük!`; k.className = "kosar";
    const uj = !k.innerHTML; k.innerHTML = `<p>${l.map((q) => `<span>${esc(q.nev)}</span>`).join(", ")}</p><div class="gombsor"><a class="gomb arany" href="sms:${F.kapcsolat.hivo}?&body=${encodeURIComponent(sz)}">${IK.sms}<span>SMS</span></a><a class="gomb vil" href="mailto:${F.kapcsolat.email}?subject=${encodeURIComponent("Kérés – " + A().nev)}&body=${encodeURIComponent(sz)}">${IK.level}<span>E-mail</span></a></div>`; if (uj && !elso) lathato(k);
  }
  function pipaRajz() { const v = PIPAK(), n = F.indulas.length, u = $(".ut"), k = $("#kesz"); if (u) u.style.setProperty("--e", v.size / n); if (k) k.innerHTML = v.size === n ? `<div class="keszvan">Jó szelet hazafelé!<span>Köszönjük, hogy nálunk pihentél.</span></div>` : ""; }

  /* ======================================================================================================
     KERESŐ – tárgyak, tudnivalók, helyek egyben; arra is válaszol, ami nincs
     ====================================================================================================== */
  function keresSor(q) {
    const s = norm(q).trim(); if (s.length < 2) return []; const ki = [], szavak = s.split(/\s+/);
    const pont = (nev, ...tobb) => { const n = [norm(nev), norm(T(nev))]; let p = 0; if (n.some((x) => x.startsWith(s))) p = 100; else if (n.some((x) => x.split(/[\s,–-]+/).some((w) => w.startsWith(s)))) p = 80; else if (n.some((x) => s.length > 2 && x.includes(s))) p = 60; else { const t = tobb.filter(Boolean).flatMap((x) => [norm(x), norm(T(x))]).join(" ").split(/[\s,.:–-]+/); if (szavak.every((w) => t.some((x) => x.startsWith(w)) || n.some((x) => x.includes(w)))) p = 40; } return p; };
    const be = (p, o) => { if (p) ki.push(Object.assign({ p }, o)); };
    const volt = new Set(); szobai().forEach((h) => lapos(h).forEach((t) => { if (volt.has(t)) return; volt.add(t); const E = F.tetelek[t], hol = holVan(t), k = kisKep(t); be(pont(E.nev, E.szavak, E.rovid) + (E.lepesek ? 6 : 0) * 1, { nev: E.nev, sor: F.helyisegek[hol].nev, href: cim(hol, t), kep: k.src, fo: k.fo, van: pont(E.nev, E.szavak, E.rovid) }); }));
    F.keresre.forEach((x) => be(pont(x.nev, x.szavak), { nev: x.nev, sor: "Külön kérésre", href: cim("keresre"), kep: rajz(x.jel) }));
    F.nemvan.forEach((x) => be(pont(x.nev, x.szavak), { nev: x.nev, sor: x.helyette, nincs: true }));
    F.haz.forEach((x) => be(pont(x.nev, x.szavak, x.tudni.join(" ")), { nev: x.nev, sor: "A ház", href: cim("haz", x.id), kep: x.foto ? x.foto + "-k.jpg" : x.polc.length ? rajz(x.polc[0][0]) : rajz("auto"), fo: !!x.foto }));
    F.hazirend.zaszlok.forEach((x) => be(pont(x.nev, x.szoveg), { nev: x.nev, sor: "Házirend", href: cim("hazirend", x.zaszlo), kep: kepUt("zaszlo/" + x.zaszlo) }));
    F.kornyek.helyek.forEach((x) => { const c = F.kornyek.csoportok.find((q) => q.id === x.csoport); be(pont(x.nev, c.nev, x.sor, { etel: "enni ebéd vacsora reggeli pizza kaja vendéglő", bolt: "vásárlás élelmiszer zöldség", strand: "fürdés part", lat: "kirándulás program", ut: "vonat busz közlekedés", gyogy: "gyógyszer orvos beteg" }[x.csoport]), { nev: x.nev, sor: c.nev, href: cim("kornyek", x.id), kep: x.foto ? `img/latnivalo/${x.foto}.jpg` : kepUt("ikon/" + c.ikon), fo: !!x.foto }); });
    F.segitseg.bajok.forEach((x) => be(pont(x.nev, x.szavak), { nev: x.nev, sor: "Segítség", href: cim("segitseg", x.id), kep: kepUt(x.ikon) }));
    [["Wi-Fi", "internet jelszó net wifi qr", "", "ikon/wifi", "Kezdőlap"], ["Érkezés 15:00", "bejelentkezés checkin mikor", "", "ikon/ora15", "Kezdőlap"], ["Távozás 10:00", "kijelentkezés checkout mikor indulás elmenni", "indulas", "ikon/ora10", "Indulás előtt"], ["Hívj minket", "telefon szám házigazda kapcsolat balázs elérhetőség segítség", "segitseg", "ikon/telefon", "Segítség"]].forEach(([n, w, h, k, s2]) => be(pont(n, w), { nev: n, sor: s2, href: cim(h), kep: kepUt(k), wifi: n === "Wi-Fi" }));
    return ki.filter((x) => x.van !== 0).sort((a, b) => b.p - a.p).slice(0, 14);
  }
  /* egész mondat, ragozott szó („hol van a hajszárítót”): ha így nincs találat, szavanként, a szóvégéből elhagyva próbálja */
  function okosSor(q) {
    const l = keresSor(q); if (l.length) return l; const KI = /^(hol|van|vannak|merre|talalom|talalhato|keresem|szeretnem|kerem|mutasd|hogyan|hogy|kell|egy|hova|hova|lehet|tudok|keresek|tegyem|the|where|how|what|find|wo|ist|die|der|das|wie)$/;
    const sz = norm(q).split(/[^\p{L}\p{N}-]+/u).filter((x) => x.length > 2 && !KI.test(x)).sort((a, b) => b.length - a.length);
    for (let i = 0; i < 5; i++) for (const w of sz) { if (i && w.length - i < 4) continue; const m = keresSor(w.slice(0, w.length - i)); if (m.length) return m; }
    return [];
  }
  /* keresés hanggal: a böngésző saját beszédfelismerője, a kalauz nyelvén */
  const HANGNY = { hu: "hu-HU", en: "en-GB", de: "de-DE", cs: "cs-CZ", sk: "sk-SK", pl: "pl-PL", ro: "ro-RO", hr: "hr-HR", nl: "nl-NL", fr: "fr-FR", it: "it-IT", es: "es-ES", pt: "pt-PT", ru: "ru-RU", tr: "tr-TR", zh: "zh-CN", ja: "ja-JP", ko: "ko-KR", vi: "vi-VN", id: "id-ID", hi: "hi-IN", bn: "bn-BD", ur: "ur-PK", ar: "ar-SA" };
  let fules = null;
  function hang() {
    if (fules) { fules.stop(); return; } const R = window.SpeechRecognition || window.webkitSpeechRecognition, i = $("#keres"); if (!R) { i.focus(); uzen(T("Ez a böngésző nem ért beszédet. Gépeld be!")); return; }
    const r = new R(), all = (b) => { const g = $(".mik"); if (g) g.setAttribute("aria-pressed", b); const m = $(".kereso"); if (m) m.classList.toggle("hallgat", b); }; let volt = false, hiba = "";
    r.lang = HANGNY[H.lang] || "hu-HU"; r.interimResults = true; r.maxAlternatives = 1; i.value = ""; keres("");
    r.onstart = () => { all(true); uzen(T("Hallgatlak…")); };
    r.onresult = (e) => { const s = [...e.results].map((x) => x[0].transcript).join("").replace(/[.?!。？！]+\s*$/, "").trim(), m = $("#keres"); if (!s || !m) return; volt = true; m.value = s; keres(s); };
    r.onerror = (e) => { hiba = e.error; }; r.onend = () => { fules = null; all(false); if (/not-allowed|service|audio-capture/.test(hiba)) uzen(T("Engedélyezd a mikrofont a böngészőben.")); else if (!volt && hiba !== "aborted") uzen(T("Nem értettem. Mondd újra!")); };
    fules = r; try { r.start(); } catch (e) { fules = null; all(false); uzen(T("Engedélyezd a mikrofont a böngészőben.")); }
  }
  function keres(q) {
    const t = $("#talalat"), o = $("#otthon"); if (!t) return; const ures = norm(q).trim().length < 2; t.hidden = ures; o.hidden = !ures; if (ures) { t.innerHTML = ""; return; } const l = okosSor(q);
    t.innerHTML = `<div class="sorok" style="margin-top:16px">${l.map((x) => { const b = `<span class="kp${x.fo ? " fo" : ""}">${x.nincs ? '<span class="nincs">Nincs</span>' : `<img src="${x.kep}" alt="" loading="lazy">`}</span><span><b>${esc(x.nev)}</b><span>${esc(x.sor)}</span></span>`; return x.nincs ? `<div class="sor sima">${b}</div>` : `<a class="sor" href="${x.href}"${x.wifi ? ' data-tett="wifihez"' : ""}>${b}${IK.nyil}</a>`; }).join("")}</div>${l.length ? "" : `<p class="alcim" style="margin:18px 4px">Nem találtuk. Kérdezz minket!</p>`}<a class="hivas" href="tel:${F.kapcsolat.hivo}"><img src="${kepUt("ikon/telefon")}" alt=""><span>Hívj minket</span><b data-noi18n>${esc(F.kapcsolat.telefon)}</b></a>`;
  }

  /* ======================================================================================================
     TELJES KÉPERNYŐS QR-KÓD · megosztás · másolás
     ====================================================================================================== */
  async function masol(sz, uz) { let ok = false; try { await navigator.clipboard.writeText(sz); ok = true; } catch (e) { try { const t = document.createElement("textarea"); t.value = sz; t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); t.select(); ok = document.execCommand("copy"); t.remove(); } catch (e2) {} } uzen(ok ? uz : sz); return ok; }
  let uzIdo = 0; function uzen(s) { const u = $("#uzenet"); u.textContent = s; u.classList.add("lat"); clearTimeout(uzIdo); uzIdo = setTimeout(() => u.classList.remove("lat"), 2600); }
  let ebren = null, qrElozo = null;
  function teljes(o) {
    const t = $("#teljes"); qrElozo = document.activeElement; t.innerHTML = `<div class="fel"><b>${esc(o.cim)}</b><span data-noi18n>${esc(o.al || "")}</span></div><img class="qr" src="${QR.kep(o.szoveg, 14, 2)}" alt="${esc(T("QR-kód"))}"><div class="also"><p>${esc(o.lab)}</p><div class="gombsor">${o.gombok || ""}</div></div><button type="button" class="bez" data-tett="qrzar" aria-label="Bezárás">${IK.x}</button>`; t.hidden = false; $(".bez", t).focus();
    try { if (navigator.wakeLock) navigator.wakeLock.request("screen").then((w) => { ebren = w; }).catch(() => {}); } catch (e) {}
  }
  function qrZar() { const t = $("#teljes"); if (t.hidden) return false; t.hidden = true; t.innerHTML = ""; if (ebren) { ebren.release().catch(() => {}); ebren = null; } if (qrElozo && qrElozo.isConnected) qrElozo.focus({ preventScroll: true }); return true; }
  const kalauzCim = () => { const d = NYITOTT[S.id]; return location.origin.replace(/^null$/, "https://www.balatoni-udules.hu") + location.pathname + "#" + S.id + (d && d.kod ? "&kod=" + d.kod.slice(0, 4) + "-" + d.kod.slice(4) : ""); };
  const TETT = {
    rekesz(b) { const h = S.ut[0], k = b.getAttribute("aria-expanded") !== "true" ? +b.dataset.k : -1; if (S.ut[1]) { NYIT.set(nyitKulcs(h), k); zar(); } else nyit(h, k); }, zar,
    hang() { hang(); },
    lejjebb() { (szeles() ? gorgo : window).scrollBy({ top: innerHeight * .55, behavior: NYUGI.matches ? "auto" : "smooth" }); },
    qr() { const d = wifiAdat(); if (d) teljes({ cim: "Wi-Fi", al: d.halozat, szoveg: wifiSzoveg(d), lab: "Irányítsd rá egy másik telefon kameráját.", gombok: `<button type="button" class="gomb" data-tett="jelszo">${IK.masol}<span>Jelszó másolása</span></button>` }); },
    jelszo() { const d = wifiAdat(); if (d) masol(d.jelszo, T("Jelszó másolva. Illeszd be a Wi-Fi beállításnál.")); },
    oszt() { teljes({ cim: "Apartmankalauz", al: A().nev, szoveg: kalauzCim(), lab: "Irányítsd rá egy másik telefon kameráját.", gombok: `<button type="button" class="gomb" data-tett="kuld">${IK.oszt}<span>Link küldése</span></button>` }); },
    kuld() { const u = kalauzCim(); if (navigator.share) navigator.share({ title: "Zephyr – " + A().nev, url: u }).catch(() => {}); else masol(u, T("Link másolva")); },
    qrzar: qrZar, cim() { masol(F.kapcsolat.nev + ", " + F.kapcsolat.cim, T("Cím másolva")); },
    lepes(b) { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); },
    hely(b) { const k = b.dataset.k, on = b.getAttribute("aria-expanded") === "true"; location.hash = cim("haz", on ? "" : k); },
    szuro(b) { location.hash = cim("kornyek", b.dataset.k); },
    ker(b) { const v = KOSAR(), k = b.dataset.k; v.has(k) ? v.delete(k) : v.add(k); b.setAttribute("aria-pressed", v.has(k)); mentes("zephyr-kalauz-keres-", v); kosarRajz(); },
    pipa(b) { const v = PIPAK(), k = +b.dataset.k, t = b.dataset.t; v.has(k) ? v.delete(k) : v.add(k); b.setAttribute("aria-pressed", v.has(k)); mentes("zephyr-kalauz-pipa-", v); pipaRajz(); if (v.has(k)) { const h = F.tetelek[t] && holVan(t); if (h) szinre(A().kepek[h], h, t); if (v.size === F.indulas.length) $("#kesz").scrollIntoView({ block: "center", behavior: NYUGI.matches ? "auto" : "smooth" }); } },
    wifihez(b, e) { e.preventDefault(); const i = $("#keres"); i.value = ""; keres(""); i.blur(); $("#wifi").scrollIntoView({ block: "center", behavior: NYUGI.matches ? "auto" : "smooth" }); },
    kinagyit() { const be = H.classList.toggle("nagyszin"); $("#kinagyit").innerHTML = be ? IK.x : IK.nagyit; $("#kinagyit").setAttribute("aria-label", T(be ? "Bezárás" : "Kép nagyban")); },
    nagyito() { if (S.ut.length) { history.pushState({ zk: ++mely }, "", cim()); rajzol(); } const i = $("#keres"); if (i) { tetejere(0); i.focus({ preventScroll: true }); } },
    bezar
  };

  /* ---------- QR-kód készítése (bájt mód, M hibajavítás, 1–12. méret) ---------- */
  const QR = (() => {
    const EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22], BL = [0, [1, 16], [1, 28], [1, 44], [2, 32], [2, 43], [4, 27], [4, 31], [2, 38, 2, 39], [3, 36, 2, 37], [4, 43, 1, 44], [1, 50, 4, 51], [6, 36, 2, 37]], AL = [0, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58]];
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256); for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
    const rs = (d, n) => { let g = [1]; for (let i = 0; i < n; i++) { const h = new Array(g.length + 1).fill(0); g.forEach((c, j) => { h[j] ^= c; h[j + 1] ^= mul(c, EXP[i]); }); g = h; } const r = d.concat(new Array(n).fill(0)); for (let i = 0; i < d.length; i++) { const c = r[i]; if (c) g.forEach((q, j) => { r[i + j] ^= mul(q, c); }); } return r.slice(d.length); };
    function matrix(sz) {
      const b = Array.from(new TextEncoder().encode(sz)); let v = 1, blokk; for (; v <= 12; v++) { const l = BL[v]; blokk = []; for (let i = 0; i < l.length; i += 2) for (let k = 0; k < l[i]; k++) blokk.push(l[i + 1]); if (b.length + (v < 10 ? 2 : 3) <= blokk.reduce((a, c) => a + c, 0)) break; } if (v > 12) throw new Error("túl hosszú");
      const ossz = blokk.reduce((a, c) => a + c, 0); let bit = "0100" + b.length.toString(2).padStart(v < 10 ? 8 : 16, "0") + b.map((x) => x.toString(2).padStart(8, "0")).join(""); bit += "0".repeat(Math.min(4, ossz * 8 - bit.length)); while (bit.length % 8) bit += "0"; const d = bit.match(/.{8}/g).map((x) => parseInt(x, 2)); for (let i = 0; d.length < ossz; i++) d.push(i % 2 ? 17 : 236);
      const D = [], E = []; let p = 0; blokk.forEach((n) => { const q = d.slice(p, p + n); p += n; D.push(q); E.push(rs(q, EC[v])); }); const ki = []; for (let i = 0; i < Math.max(...blokk); i++) D.forEach((q) => { if (i < q.length) ki.push(q[i]); }); for (let i = 0; i < EC[v]; i++) E.forEach((q) => ki.push(q[i]));
      const N = v * 4 + 17, M = Array.from({ length: N }, () => new Array(N).fill(null)), be = (r, c, x) => { if (r >= 0 && c >= 0 && r < N && c < N) M[r][c] = x; };
      const szem = (r, c) => { for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) be(r + i, c + j, i >= 0 && i < 7 && j >= 0 && j < 7 && (i % 6 === 0 || j % 6 === 0 || (i > 1 && i < 5 && j > 1 && j < 5)) ? 1 : 0); }; szem(0, 0); szem(0, N - 7); szem(N - 7, 0);
      AL[v].forEach((r) => AL[v].forEach((c) => { if (M[r][c] != null) return; for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) M[r + i][c + j] = Math.max(Math.abs(i), Math.abs(j)) !== 1 ? 1 : 0; })); for (let i = 8; i < N - 8; i++) { if (M[6][i] == null) M[6][i] = i % 2 ? 0 : 1; if (M[i][6] == null) M[i][6] = i % 2 ? 0 : 1; }
      const forma = (m, K) => { let f = m, r = f << 10; for (let i = 14; i > 9; i--) if (r >> i & 1) r ^= 1335 << (i - 10); f = (m << 10 | r) ^ 21522; for (let i = 0; i < 15; i++) { const x = f >> i & 1; if (i < 6) K[i][8] = x; else if (i < 8) K[i + 1][8] = x; else K[N - 15 + i][8] = x; if (i < 8) K[8][N - 1 - i] = x; else if (i < 9) K[8][7] = x; else K[8][14 - i] = x; } K[N - 8][8] = 1; }; forma(0, M);
      if (v > 6) { let r = v << 12; for (let i = 17; i > 11; i--) if (r >> i & 1) r ^= 7973 << (i - 12); const f = v << 12 | r; for (let i = 0; i < 18; i++) { const x = f >> i & 1; M[Math.floor(i / 3)][i % 3 + N - 11] = x; M[i % 3 + N - 11][Math.floor(i / 3)] = x; } }
      const hely = []; let fel = true; for (let c = N - 1; c > 0; c -= 2) { if (c === 6) c--; for (let i = 0; i < N; i++) { const r = fel ? N - 1 - i : i; for (const q of [c, c - 1]) if (M[r][q] == null) hely.push([r, q]); } fel = !fel; }
      const bitek = ki.flatMap((x) => [7, 6, 5, 4, 3, 2, 1, 0].map((s) => x >> s & 1)), MF = [(r, c) => (r + c) % 2, (r) => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
      let legjobb = null, lp = 1e9; for (let m = 0; m < 8; m++) { const K = M.map((r) => r.slice()); hely.forEach(([r, c], i) => { K[r][c] = (bitek[i] || 0) ^ (MF[m](r, c) === 0 ? 1 : 0); }); forma(m, K); let p2 = 0, sot = 0; const sor = (g) => { for (let i = 0; i < N; i++) { let h = 1, s = "" + g(i, 0); for (let j = 1; j < N; j++) { s += g(i, j); if (g(i, j) === g(i, j - 1)) { h++; if (h === 5) p2 += 3; else if (h > 5) p2++; } else h = 1; } for (let j = s.indexOf("10111010000"); j >= 0; j = s.indexOf("10111010000", j + 1)) p2 += 40; for (let j = s.indexOf("00001011101"); j >= 0; j = s.indexOf("00001011101", j + 1)) p2 += 40; } }; sor((i, j) => K[i][j]); sor((i, j) => K[j][i]);
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { sot += K[i][j]; if (i && j && K[i][j] === K[i - 1][j] && K[i][j] === K[i][j - 1] && K[i][j] === K[i - 1][j - 1]) p2 += 3; } p2 += Math.floor(Math.abs(sot / N / N * 20 - 10)) * 10; if (p2 < lp) { lp = p2; legjobb = K; } } return legjobb;
    }
    function kep(sz, k = 14, q = 4) { const m = matrix(sz), N = m.length + 2 * q, c = document.createElement("canvas"); c.width = c.height = N * k; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#000"; m.forEach((r, i) => r.forEach((x, j) => { if (x) g.fillRect((j + q) * k, (i + q) * k, k, k); })); return c.toDataURL("image/png"); }
    return { matrix, kep };
  })();
  window.KalauzQR = QR; window.KalauzWifiSzoveg = wifiSzoveg;

  /* ======================================================================================================
     VEZÉRLÉS
     ====================================================================================================== */
  const gorgo = $(".gorgo"), tart = $("#tartalom"), szeles = () => H.dataset.elrendezes === "szeles";
  const hol = () => (szeles() ? gorgo.scrollTop : scrollY); function tetejere(y) { if (szeles()) gorgo.scrollTop = y || 0; else window.scrollTo(0, y || 0); }
  function elrendez() { const w = innerWidth, h = innerHeight, e = w >= 1000 || (w > h * 1.15 && w >= 640) ? "szeles" : "allo"; if (H.dataset.elrendezes === e) return false; H.dataset.elrendezes = e; return true; }
  elrendez(); addEventListener("resize", () => { if (elrendez() && S.id) { SZIN.meretez(true); rajzolUjra(); } $$(".polc").forEach((p) => { p.dataset.n = ""; }); rendez(); zsinor(document); SZIN.meretez(); });

  /* hosszabb idegen feliratok: amelyik szó nem fér ki, annak a betűje addig kisebb, amíg kifér (magyarul nem változtat semmin) */
  const ILLESZT = ".szurok button span,.szamok span,.szamok b,.zaszlo b,.kapu b,.baj span,.mz b,.cim,.sos .cim span,[data-elrendezes=szeles] #dokk a span,#szinnev b";
  function tulLog(e) { const p = e.closest("#szobasav a,.szobaracs a,#dokk a,.szurok button,.szamok a,.baj,.dolog,.kapu,.szobak a,.mz") || e.parentElement, r = document.createRange(); r.selectNodeContents(e); const a = r.getBoundingClientRect(), b = p.getBoundingClientRect(); return a.width > 0 && (a.right > b.right + .5 || a.left < b.left - .5 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline"); }
  function rekeszIlleszt() { $$(".rekesz b").forEach((e) => { e.style.fontSize = ""; e.classList.remove("ket"); if (!e.offsetWidth) return; let m = parseFloat(getComputedStyle(e).fontSize); const also = m * .74; while (m > also && e.scrollWidth > e.clientWidth + .5) { m -= .5; e.style.fontSize = m + "px"; } if (e.scrollWidth > e.clientWidth + .5) { e.style.fontSize = ""; e.classList.add("ket"); } }); }
  /* a köszöntés telefonon egy sorba kerül, ha kis kicsinyítéssel elfér (idegen nyelven legfeljebb kettőbe); ha a helyiségek gombjai így sem férnek az első képernyőre, a kép lesz alacsonyabb */
  function udvIlleszt() {
    const k = $(".kereso .kerd"); if (k) { k.style.fontSize = ""; let q = parseFloat(getComputedStyle(k).fontSize); while (q > 13 && k.scrollWidth > k.clientWidth + .5) { q -= .5; k.style.fontSize = q + "px"; } }
    const e = $(".udv .cim"); if (!e) return; e.style.fontSize = ""; e.style.whiteSpace = ""; if (szeles() || innerWidth >= 700) return; const alap = parseFloat(getComputedStyle(e).fontSize); let m = alap; e.style.whiteSpace = "nowrap";
    while (m > alap * .84 && e.scrollWidth > e.clientWidth + .5) { m -= .5; e.style.fontSize = m + "px"; }
    if (e.scrollWidth > e.clientWidth + .5) { e.style.whiteSpace = ""; m = alap; e.style.fontSize = m + "px"; while (m > alap * .68 && (e.offsetHeight > parseFloat(getComputedStyle(e).lineHeight) * 2.4 || e.scrollWidth > e.clientWidth + .5)) { m -= .5; e.style.fontSize = m + "px"; } }
    const g = $(".szobaracs"); H.style.removeProperty("--szinh"); if (!g || !g.offsetWidth) return; const tul = g.getBoundingClientRect().bottom + scrollY - $("#dokk").getBoundingClientRect().top + 5; if (tul > 0) H.style.setProperty("--szinh", Math.max(100, Math.round(meret("--szinh") - tul)) + "px");
  }
  /* egy sor gombjai (helyiségsáv): ha nem férnek el, mind egyformán lesznek kisebbek */
  function sorIlleszt(c, legkisebb) {
    const l = c ? $$("a b", c) : []; if (!l.length || !c.offsetWidth) return; l.forEach((e) => { e.style.fontSize = ""; }); let m = parseFloat(getComputedStyle(l[0]).fontSize); const q = document.createRange(), cs = getComputedStyle(l[0]), koz = (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)) * l.length + (parseFloat(getComputedStyle(c).columnGap) || 0) * (l.length - 1) + 10;
    const szel = () => l.reduce((s, e) => { q.selectNodeContents(e); return s + q.getBoundingClientRect().width; }, koz); while (m > legkisebb && szel() > c.clientWidth) { m -= .25; l.forEach((e) => { e.style.fontSize = m + "px"; }); }
  }
  const savIlleszt = () => { sorIlleszt(SAVH, 11); if (szeles()) { const c = $(".szobak"); if (c && innerHeight <= 560) sorIlleszt(c, 10.5); else if (c) { const l = $$("b", c); l.forEach((e) => { e.style.fontSize = ""; }); let m = parseFloat(getComputedStyle(l[0]).fontSize); while (m > 11 && l.some((e) => e.scrollWidth > e.parentNode.clientWidth)) { m -= .5; l.forEach((e) => { e.style.fontSize = m + "px"; }); } } } };
  /* hol törhet ketté egy hosszú szó: magyarul az összetétel határán (elválasztójellel), japánul a ragok után */
  const OSSZETETT = new Map("Napozó|gyékény szemetes|zsák Kapcsoló|szekrény Elsősegély|csomag Klíma|távirányító Törölköző|szárító vasaló|deszka Mosogató|szivacs Felmosó|folyadék Mikro|hullámú Palacsinta|sütő Törölgető|rongy Gyermek|ágynemű Citrom|facsaró Pipere|készlet táv|irányító Kenyér|pirító Hűtő|szekrény Edény|szárító Konzerv|nyitó Varró|készlet Mosogató|szer Mosó|kapszula Tányér|alátét Szúnyog|csapó Étkező|asztal Felmosó|szett Zuhany|kilépő Mentő|mellény Kenyér|kosár Fog|piszkáló Tészta|szűrő Sajt|reszelő Édesítő|szer Szúnyog|háló Olvasni|való Lég|frissítő Ruha|szárító Baba|fürdető Víz|forraló Kocka|cukor Papír|törlő Vágó|deszka Mobil|tartó Dísz|párnák Haj|szárító Kerék|párok szekrény|ben".split(" ").map((x) => [x.replace("|", ""), x.replace("|", "\u00ad")]));
  const torheto = (s) => (H.lang === "hu" ? s.replace(/[^\s,:–\u00ad-]{9,}/g, (w) => OSSZETETT.get(w) || w) : H.lang === "ja" ? s.replace(/([とのや、・式])(?=[^\u200b])/g, "$1\u200b") : s);
  /* polcfelirat: legfeljebb két sor; idegen nyelven előbb kicsit kisebb betűvel, hogy ne kelljen szót törni, és csak aztán választ el */
  function polcIlleszt() {
    $$(".dolog .c b").forEach((e) => {
      e.style.fontSize = ""; e.classList.remove("egyben"); if (!e.offsetWidth) return; const n = e.firstChild; if (n && n.nodeType === 3) { const u = torheto(n.data); if (u !== n.data) n.data = u; }
      const c = e.parentNode, mag = c.offsetHeight + 10, alap = parseFloat(getComputedStyle(e).fontSize), szel = () => e.scrollWidth > e.clientWidth + 1 || e.offsetWidth > c.offsetWidth + 1; let m = alap; const le = () => { m -= .5; e.style.fontSize = m + "px"; };
      if (!/^(hu|ja|zh)$/.test(H.lang)) { e.classList.add("egyben"); while (m > 13 && szel()) le(); if (szel()) { e.classList.remove("egyben"); m = alap; e.style.fontSize = ""; } }
      while ((m > 10.5 && e.offsetHeight > mag) || (m > 10 && szel())) le();
    });
  }
  /* alsó sáv telefonon: a hosszabb szó szélesebb helyet kap; ha így sem fér ki mind az öt, együtt kisebbek */
  function dokkIlleszt() { const u = $("#dokk ul"), l = $$("a", u); l.forEach((a) => { a.style.fontSize = ""; }); if (szeles() || !l.length) return; let m = parseFloat(getComputedStyle(l[0]).fontSize); while (m > 10.5 && u.scrollWidth > u.clientWidth + .5) { m -= .25; l.forEach((a) => { a.style.fontSize = m + "px"; }); } }
  /* a kezdőlap helyiséggombjai: a hosszabb név kisebb, vagy két sorba törik; széles nézetben ilyenkor háromoszlopos a sor */
  function csempeIlleszt() {
    const g = $(".szobaracs"); if (!g || !g.offsetWidth) return; g.classList.remove("harom"); const l = $$("b", g), kint = (e, k = 1) => e.scrollWidth > e.clientWidth * k + .5; l.forEach((e) => { e.style.fontSize = ""; e.classList.remove("ket"); });
    if (szeles() && l.some((e) => kint(e, H.lang === "hu" ? 1 : 1.25))) g.classList.add("harom");
    l.forEach((e) => { const a = parseFloat(getComputedStyle(e).fontSize); let m = a; const le = (also) => { while (m > also && kint(e)) { m -= .5; e.style.fontSize = m + "px"; } }; le(a * .8); if (kint(e) && /\S\s+\S/.test(e.textContent)) { e.classList.add("ket"); m = a * .84; e.style.fontSize = m + "px"; } le(12.5); });
  }
  function illeszt() { rekeszIlleszt(); udvIlleszt(); polcIlleszt(); dokkIlleszt(); csempeIlleszt(); savIlleszt(); if (H.lang === "hu") return; const kicsi = !szeles() && innerWidth < 700; $$(ILLESZT).forEach((e) => { if (kicsi && e.closest(".udv")) return; e.style.fontSize = ""; if (!e.offsetWidth || !tulLog(e)) return; let m = parseFloat(getComputedStyle(e).fontSize); const also = Math.max(10.5, m * .58); while (m > also && tulLog(e)) { m *= .95; e.style.fontSize = m.toFixed(1) + "px"; } }); }
  let illK = 0; const illesztKesobb = () => { if (!illK) illK = requestAnimationFrame(() => { illK = 0; illeszt(); }); };
  new MutationObserver(illesztKesobb).observe(document.body, { subtree: true, childList: true, characterData: true }); addEventListener("resize", illesztKesobb); if (document.fonts) { document.fonts.ready.then(illesztKesobb); document.fonts.addEventListener("loadingdone", illesztKesobb); }

  /* jól látható görgetősáv + lefelé mutató gomb; a kezdőlap magától lassan lejjebb megy egy kicsit, majd vissza – az első mozdulatra megáll */
  const SAV = (() => {
    const b = document.createElement("div"); b.id = "sav"; b.setAttribute("aria-hidden", "true"); b.innerHTML = "<i></i>"; const g = document.createElement("button"); g.id = "le"; g.type = "button"; g.dataset.tett = "lejjebb"; g.setAttribute("aria-label", "Lejjebb"); g.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.500l7 7 7-7M5 12.500l7 7 7-7"/></svg>'; document.body.append(b, g);
    const p = b.firstChild, mer = () => (szeles() ? [gorgo.scrollHeight, gorgo.clientHeight, gorgo.scrollTop] : [H.scrollHeight, innerHeight, scrollY]); let kep = 0, fut = 0, ido = 0, kezi = false;
    function rajz2() { kep = 0; const [o, l, y] = mer(), t = b.clientHeight, m = o - l; b.hidden = m < 24; g.classList.toggle("lat", m > 60 && y < m - 40 && !kezi); if (b.hidden || !t) return; const h = Math.max(54, t * l / o); p.style.height = h + "px"; p.style.transform = `translateY(${(t - h) * Math.min(1, Math.max(0, y / m))}px)`; }
    const kell = () => { if (!kep) kep = requestAnimationFrame(rajz2); };
    const all = () => { clearTimeout(ido); cancelAnimationFrame(fut); fut = 0; }; const ember = () => { all(); if (!kezi) { kezi = true; kell(); } };
    gorgo.addEventListener("scroll", kell, { passive: true }); addEventListener("scroll", kell, { passive: true }); addEventListener("resize", kell); new ResizeObserver(kell).observe(tart);
    ["wheel", "touchmove", "keydown"].forEach((n) => addEventListener(n, ember, { passive: true })); addEventListener("pointerdown", all, { passive: true });
    p.addEventListener("pointerdown", (e) => { e.preventDefault(); ember(); p.setPointerCapture(e.pointerId); const [o, l, y] = mer(), ar = (o - l) / Math.max(1, b.clientHeight - p.offsetHeight), y0 = e.clientY; b.classList.add("fog"); const mo = (q) => tetejere(y + (q.clientY - y0) * ar), ve = () => { p.removeEventListener("pointermove", mo); b.classList.remove("fog"); }; p.addEventListener("pointermove", mo); p.addEventListener("pointerup", ve, { once: true }); p.addEventListener("pointercancel", ve, { once: true }); });
    function csorog() {
      all(); if (NYUGI.matches) return; const kulcs = location.hash;
      ido = setTimeout(() => { const [o, l, y] = mer(), cel = Math.min(szeles() ? 230 : 190, o - l); if (y > 4 || cel < 60 || location.hash !== kulcs || document.activeElement === $("#keres")) return; const t0 = performance.now(), sima = (x) => x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
        const lep = (t) => { const s = (t - t0) / 1000; if (location.hash !== kulcs) { fut = 0; return; } const v = s < 4.2 ? sima(s / 4.2) : s < 5.4 ? 1 : s < 7.6 ? 1 - sima((s - 5.4) / 2.2) : 0; tetejere(cel * v); fut = s < 7.6 ? requestAnimationFrame(lep) : 0; }; fut = requestAnimationFrame(lep); }, 2600);
    }
    return { kell, csorog, ujlap() { all(); kezi = false; kell(); } };
  })();
  const csorgott = new Set();

  const ALLOMAS = { kezdo: "", wifi: "", indulas: "", keresre: "", haz: "haz", hazirend: "haz", kornyek: "kornyek", segitseg: "segitseg" };
  const verem = [], hely0 = {}; let elso = true, ujra = false;
  /* telefonon a fejléc háttere: amint a lap alá csúszik, sötét sávot kap, hogy a gombok mögött ne látszódjon át semmi */
  const fejSav = () => H.classList.toggle("gorgult", !szeles() && $("#lap").getBoundingClientRect().top < 44); addEventListener("scroll", fejSav, { passive: true });
  function rajzol() {
    const u = olvas(), kulcs = [u.id, ...u.ut].join("/");
    if (u.kod) { history.replaceState(history.state, "", location.pathname + location.search + "#" + kulcs + farok); if (u.id) wifiNyit(u.id, u.kod).then((d) => { if (d && S.id === u.id) ujWifi(); }); }
    const elozoKulcs = [S.id, ...S.ut].join("/"); if (!elso) hely0[elozoKulcs] = hol();
    const visszafele = verem.length > 1 && verem[verem.length - 2] === kulcs; if (visszafele) verem.pop(); else if (verem[verem.length - 1] !== kulcs) verem.push(kulcs); if (verem.length > 60) verem.shift();
    const ujApt = S.id !== u.id; S.id = u.id; S.ut = u.ut; H.classList.remove("nagyszin"); H.style.removeProperty("--szinh"); $("#kinagyit").innerHTML = IK.nagyit; qrZar();
    if (!u.id) { H.classList.remove("szobas", "gepes", "nezos", "kepes", "gorgult"); delete H.dataset.lap; TL.hidden = true; valaszto(); elso = false; return; }
    H.classList.remove("valasztos"); document.body.classList.remove("valaszt"); $("#valaszto").hidden = true; H.dataset.apt = u.id; const a = A();
    if (ujApt) { $("#aptvalt b").textContent = a.nev; dokk(); if (!NYITOTT[u.id] && !u.kod && WF[u.id]) { const k = tar.get("zephyr-kalauz-kod-" + u.id); if (k) wifiNyit(u.id, k).then((d) => { if (d && S.id === u.id) ujWifi(); }); } }
    const [p, q] = u.ut; let L; S.hely = p || "";
    const szob = !!(p && F.helyisegek[p] && a.kepek[p]), gep = szob && !!(q && F.tetelek[q] && F.tetelek[q].lepesek && lapos(p).includes(q)), telefon = !szeles();
    H.dataset.lap = szob ? "jegyzek" : LAPOK[p] ? p : "kezdo"; H.classList.toggle("szobas", szob); H.classList.toggle("gepes", gep); if (szob) szobaSav(p); if (!szob || gep || !telefon) { H.classList.remove("nezos", "kepes"); TL.hidden = true; }
    if (!p) L = LAPOK.kezdo(); else if (F.helyisegek[p] && a.kepek[p]) L = LAPOK.helyiseg(p, q); else if (LAPOK[p] && !["helyiseg", "keszulek", "kezdo"].includes(p)) L = LAPOK[p](q); else { S.hely = ""; L = LAPOK.kezdo(); }
    /* ugyanazon a lapon belüli lépésnél (polcon tárgy, zászló, ház egyik helye) a görgetés helyben marad */
    const belul = !elso && !ujra && !ujApt && elozoKulcs.split("/")[1] === p && p && ((F.helyisegek[p] && !(q && F.tetelek[q] && F.tetelek[q].lepesek) && !(F.tetelek[elozoKulcs.split("/")[2]] || {}).lepesek) || p === "haz" || p === "hazirend"), y = hol();
    document.title = `${T(L.cim)} – ${a.nev} | Zephyr`; const csere = belul && telefon && szob && !!$(".racs", tart);
    if (csere) kijelol(p, q); else {
    SZIN.meretez(true); tart.innerHTML = L.html; rendez(tart); if (L.kesz) L.kesz(tart);
    if (!belul) { tart.classList.remove("valt"); void tart.offsetWidth; if (!elso) tart.classList.add("valt"); }
    if (telefon && szob && !gep) { tetejere(visszafele && hely0[kulcs] != null ? hely0[kulcs] : 0); const e = q && $(".racs .on", tart); if (e) ablakba(e, true); } else if (visszafele && hely0[kulcs] != null) tetejere(hely0[kulcs]); else if (belul) { tetejere(y); const c = $(".tudni, .hely.nyit", tart); if (c) requestAnimationFrame(() => lathato(c)); } else { tetejere(0); const c = $(".polc .tudni, .polc-tudni" + (szeles() ? ", .hely.nyit" : ""), tart); if (c) requestAnimationFrame(() => lathato(c)); }
    if (!elso && !belul) tart.focus({ preventScroll: true });
    }
    if (!belul) SAV.ujlap(); if (!p && !csorgott.has(u.id)) { csorgott.add(u.id); SAV.csorog(); }
    const all = p && a.kepek[p] ? "jegyzek" : ALLOMAS[p || "kezdo"] || ""; if (p && a.kepek[p]) { S.szoba = p; $('#dokk a[data-a="jegyzek"]').href = cim(p); } $$("#dokk a").forEach((x) => { x.dataset.a === all ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current"); });
    /* a valódi szoba */
    const nev = $("#szinnev b"), st = $("#setagomb"); if (L.terkep) { TERKEP.mutat(...L.terkep); nev.textContent = ""; st.hidden = true; } else { szinre(L.hely, L.h, L.targy, elso); if (L.sodr) SZIN.sodrodj(); const h = L.h && F.helyisegek[L.h]; nev.textContent = L.targy || !h ? "" : h.nev; st.hidden = L.hely.startsWith("foto:"); st.href = SETA + "#" + L.hely; }
    $("#kinagyit").hidden = !!L.terkep; if (elso) { requestAnimationFrame(() => H.classList.add("indul")); setTimeout(() => H.classList.remove("indul"), 1500); } elso = false; fejSav();
    if (ujApt && innerWidth >= 1000) setTimeout(() => { if (S.id === u.id) SZIN.elore(a.kepek.konyha); }, 2500);
  }
  function lathato(e) { const r = e.getBoundingClientRect(), f = szeles() ? 90 : 0, al = innerHeight - (parseFloat(getComputedStyle(H).getPropertyValue("--dokk")) || 100) - 10; let d = 0; if (r.top < f + 60) d = r.top - f - 110; else if (r.bottom > al) d = Math.min(r.bottom - al, r.top - f - 110); if (Math.abs(d) < 8) return; (szeles() ? gorgo : window).scrollBy({ top: d, behavior: NYUGI.matches ? "auto" : "smooth" }); }
  function ujWifi() { const w = $("#wifi"); if (w) w.outerHTML = wifiKartya(); }
  function dokk() {
    const l = [["", "Kezdőlap", rajz("lampas_")], ["jegyzek", "Jegyzék", rajz("fuzet")], ["haz", "A ház", rajz("napernyo")], ["kornyek", "Környék", kepUt("ikon/tavcso")], ["segitseg", "Segítség", kepUt("ikon/mentoov")]]; l[0][2] = kepUt("ikon/lampas");
    $("#dokk ul").innerHTML = l.map(([a, n, k]) => `<li><a data-a="${a}" href="${a === "jegyzek" ? cim(szobai()[0]) : cim(a)}"><img src="${k}" alt=""><span>${n}</span></a></li>`).join("");
  }
  function valaszto() {
    H.classList.add("valasztos"); document.body.classList.add("valaszt"); delete H.dataset.apt; const v = $("#valaszto"); v.hidden = false; document.title = T("Apartmankalauz") + " | Zephyr";
    v.innerHTML = `<header><h1>Melyik apartmanban laksz?</h1></header><ul>${APT.map((id) => { const a = F.apartmanok[id]; return `<li data-apt="${id}"><a class="va" href="#${id}${farok}"><picture><source media="(max-width:699px)" srcset="img/tajak/mob-${id}.webp"><img class="t" src="img/tajak/taj-${id}.webp" alt=""></picture><b data-noi18n><i>${a.szam}</i>${esc(a.nev)}</b><span>${esc(a.tipus)}</span>${a.zarva ? `<em>${esc(a.zarva)}</em>` : ""}</a></li>`; }).join("")}</ul>`; window.scrollTo(0, 0);
  }

  document.addEventListener("click", (e) => { const b = e.target.closest("[data-tett]"); if (!b || b.tagName === "FORM") return; const f = TETT[b.dataset.tett]; if (f) f(b, e); });
  document.addEventListener("submit", async (e) => { const f = e.target.closest('[data-tett="kod"]'); if (!f) return; e.preventDefault(); f.classList.remove("rossz"); const d = await wifiNyit(S.id, f.kod.value); if (d) { ujWifi(); uzen(T("Sikerült!")); } else { void f.offsetWidth; f.classList.add("rossz"); f.kod.select(); uzen(T("Ez a kód nem jó.")); } });
  document.addEventListener("input", (e) => { if (e.target.id === "keres") keres(e.target.value); else if (e.target.name === "kod") { const k = kodTiszta(e.target.value).slice(0, 8); e.target.value = k.length > 4 ? k.slice(0, 4) + "-" + k.slice(4) : k; } });
  document.addEventListener("keydown", (e) => { if (e.key !== "Escape" || $(".zi-pick.open")) return; if (qrZar()) return; if (H.classList.contains("nagyszin")) { TETT.kinagyit(); return; } if (S.ut.length > 1) location.hash = cim(S.ut[0]); else if (S.ut.length) location.hash = cim(); });
  addEventListener("hashchange", rajzol);
  /* a tárgy nézetben a következő tárgy a helyére lép (egyetlen vissza bezárja); ugyanarra koppintva bezárul · a már nyitott helyiség gombja a lap tetejére visz */
  tart.addEventListener("click", (e) => { const l = e.target.closest(".racs a"); if (!l || szeles() || !S.ut[1] || e.ctrlKey || e.metaKey || e.shiftKey || F.tetelek[l.dataset.j].lepesek) return; e.preventDefault(); if (l.dataset.j === S.ut[1]) zar(); else helyben(l.getAttribute("href")); });
  SAVH.addEventListener("click", (e) => { const l = e.target.closest("a"); if (l && l.getAttribute("href") === location.hash) { e.preventDefault(); window.scrollTo({ top: 0, behavior: NYUGI.matches ? "auto" : "smooth" }); } });
  new ResizeObserver(() => { if (!TL.hidden) H.style.setProperty("--tlh", TL.offsetHeight + "px"); }).observe(TL);
  /* telefonon a kereső a képernyő tetejére ugrik, hogy a billentyűzet fölött is férjen el találat */
  document.addEventListener("focusin", (e) => { if (e.target.id === "keres" && !szeles()) setTimeout(() => { const q = $(".kereso"); if (q) window.scrollBy({ top: q.getBoundingClientRect().top - $("#fej").offsetHeight - 8, behavior: NYUGI.matches ? "auto" : "smooth" }); }, 30); });
  addEventListener("zephyr-lang", () => { if (S.id) { S.ujra = true; const y = hol(); rajzolUjra(); tetejere(y); } SZIN.meretez(); });
  function rajzolUjra() { const e = elso; elso = false; ujra = true; delete SAVH.dataset.apt; const k = verem[verem.length - 1]; rajzol(); ujra = false; if (verem[verem.length - 1] !== k) verem.push(k); elso = e; }

  /* fejléc */
  { const f = $("#fej"); { const b = $("#visszagomb"), n = vissza ? vissza.felirat : "Vissza"; b.innerHTML = `${IK.visszanyil}<span>${esc(n)}</span>`; b.setAttribute("aria-label", n); b.addEventListener("click", visszaOda); const mer = () => { const l = $("#logo").getBoundingClientRect(); if (l.width) H.style.setProperty("--cimbal", Math.round(document.documentElement.dir === "rtl" ? innerWidth - l.left : l.right) + 26 + "px"); }; mer(); addEventListener("resize", mer); if (window.ResizeObserver) new ResizeObserver(mer).observe(b); } $("#nagyito").innerHTML = $("#nagyito2").innerHTML = IK.nagyito; $("#bezar").innerHTML = IK.x; $("#aptvalt").insertAdjacentHTML("beforeend", IK.le); $("#aptvalt").addEventListener("click", () => { location.hash = farok ? "#" + farok : "#"; }); if (window.ZI18N) ZI18N.mountPicker($("#nyelv")); $("#setagomb").insertAdjacentHTML("afterbegin", IK.seta); }
  SZIN.meretez(); rajzol();
  window.Kalauz = { SZIN, TERKEP, S, keresSor };
})();
