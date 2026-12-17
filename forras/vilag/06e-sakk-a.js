  /* =====================================================================================================
     VITORLÁS SAKK – VR (2026. nov. 9.)
     A sakktábla maga a Balaton: 9 × 9 méteres vízmezők (világos: türkiz sekély víz, sötét: mélykék), a mezőket
     úszó kötélsorok választják el, körben mahagóni–sárgaréz úszóstég. A bábuk (nov. 9. hajnaltól) a tulajdonos
     képének életnagyságú figurái – lásd 06e-sakk-f.js (kikötőbak, csikóhal, hajókormány, világítótorony, királynő,
     kapitány; ezüst és arany, tengerkék zománccal). Az alábbi hajós készlet kódja megmaradt, de nem használt.
     Naplemente (a tulajdonos ChatGPT-képe: „Luxus tengerészeti sakk naplementében”).
     Nézőpontok: parancsnoki híd (saját oldal), stég (életnagyság), két oldaltorony, az ellenfél hídja,
     hőlégballon (madártávlat) és körrepülés a ballonnal; a stégre csippentve oda lépsz.
     Kezelés: VR-ben a kéz sugara + csippentés (kontrollerrel ravasz), 2D-ben egér / ujj.
     A szabályok és a gép a stégjáték (gameChess) motorja – a mentés is közös („zephyr-sakk”), így a 2D-ben
     elkezdett játszma itt folytatható, és fordítva.
     ===================================================================================================== */
  const SQ = 9, BH = SQ * 4, GAP = 1.6, BI = BH + GAP, RS = BI / 8, PONT = 2.8, PONT_Y = .55, TOWER_Y = 24, TOWER_D = BI + PONT + 11, PSC = .86;
  const CSUN = new THREE.Vector3(-.86, .105, -.5).normalize();   /* lemenő nap: nyugat-északnyugat, 6° magasan */
  const sqX = (i) => ((i & 7) - 3.5) * SQ, sqZ = (i) => ((i >> 3) - 3.5) * SQ;
  const PAL = {
    w: { name: "Világos", hull: "#f3ecdc", hull2: "#e6dcc4", trim: "#c9a227", trim2: "#8f6d1e", metal: "#d9b25a", sail: "#fbf7ec", sail2: "#d9b25a", flag: "#fbf7ec", flagC: "#c9a227",
      wood: "#c99a5e", wood2: "#a8763c", anti: "#efe9db", boot: "#c9a227", shirt: "#f6f4ee", pants: "#2a3a5a", tower: ["#f7f3e8", "#c9a227"], shield: ["#f3ecdc", "#c9a227"], dome: "#d9b25a", gem: "#2a64c8" },
    b: { name: "Sötét", hull: "#0e2142", hull2: "#16305a", trim: "#7d1b2c", trim2: "#b08d57", metal: "#b08d57", sail: "#5f2430", sail2: "#13284a", flag: "#0e2142", flagC: "#b08d57",
      wood: "#6a4628", wood2: "#4a2e18", anti: "#14171c", boot: "#7d1b2c", shirt: "#1b2b4a", pants: "#2b1a14", tower: ["#0e2142", "#7d1b2c"], shield: ["#0e2142", "#7d1b2c"], dome: "#8c6a3c", gem: "#c62828" }
  };
  const NAMES = { p: ["Gyalog", "evezős csónak"], n: ["Huszár", "lófejes viking hajó"], b: ["Futó", "versenyjacht"], r: ["Bástya", "világítótorony"], q: ["Vezér", "kétárbócos fregatt"], k: ["Király", "háromárbócos sorhajó"] };
  const GLYPH = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };

  /* ------------------------------------------------------------------ HAJÓTEST-GENERÁTOR
     u: 0 = tat, 1 = orr (az orr −z felé néz), a vízvonal y = 0. A szelvény szuperellipszis (teltebb közép, karcsú vég),
     a fedélzetvonal (sheer) az orrnál és a tatnál felível, az orr- és tattőke dől (rake). UV: u hosszában; v alul vízszintes
     sávokban (a vízvonal egyenes), a vízvonal fölött a fedélzetvonalat követi (a díszcsíkok és ágyúnyílások vele íveznek). */
  /* a hajótest festése: alul (vízvonal alatt) algagátló / rézlemez, csizmacsík, fölötte palánkok, díszcsíkok, ágyúnyílások */
  /* ------------------------------------------------------------------ alkatrész-segédek (csúcsszínes összevonáshoz) */
  const ROD = (a, b, r, col, key, seg) => { const [g, m] = rodGeom(a, b, r, seg || 6); return [g, col, m, key]; };
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mul = (A, B) => A.clone().multiply(B);
  /* vitorlák: domborodó (szél a tat felől → az orr felé, −z irányban dagad) */
  function triSailGeo(A, B, C, bulge, nu) {   /* háromszög-vitorla (orrvitorla, gaffvitorla közelítése): oldalra (x) dagad */
    nu = nu || 8; const pos = [], uv = [], idx = [], row = [];
    let n = 0; for (let j = 0; j <= nu; j++) { row[j] = n; for (let i = 0; i <= nu - j; i++) { const u = i / nu, v = j / nu, w0 = 1 - u - v, k = 27 * u * v * Math.max(0, w0) + 1.5 * u * Math.max(0, w0) * .0;
      pos.push(A[0] + (B[0] - A[0]) * u + (C[0] - A[0]) * v + bulge * k, A[1] + (B[1] - A[1]) * u + (C[1] - A[1]) * v, A[2] + (B[2] - A[2]) * u + (C[2] - A[2]) * v); uv.push(u + v * .5, v); n++; } }
    for (let j = 0; j < nu; j++) for (let i = 0; i < nu - j; i++) { const a = row[j] + i, b = a + 1, c = row[j + 1] + i; idx.push(a, b, c); if (i < nu - j - 1) idx.push(b, row[j + 1] + i + 1, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const SAILTX = {};
  /* lobogó: fát a rúdnál (x = 0) – a csúcsárnyalóban hullámzik */
  const FLAGU = { value: 0 };
  function flagMat(tex) {
    const m = std({ map: tex, side: THREE.DoubleSide, roughness: .8 });
    m.onBeforeCompile = (sh) => { sh.uniforms.uFT = FLAGU; sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float uFT;").replace("#include <begin_vertex>",
      "#include <begin_vertex>\n float fx = max(position.x, 0.); transformed.z += sin(fx * 3.1 - uFT * 6.4 + position.y * 1.4) * .13 * fx; transformed.y -= .035 * fx * fx;"); };
    m.customProgramCacheKey = () => "zflag"; return m;
  }
  function flagTexC(c, kind) {
    const P = PAL[c];
    return canvasTex(256, 160, (g, w, h) => {
      g.fillStyle = P.flag; g.fillRect(0, 0, w, h);
      if (kind === "royal") { g.fillStyle = c === "w" ? "#c9a227" : "#7d1b2c"; g.fillRect(0, 0, w, 22); g.fillRect(0, h - 22, w, 22); }
      else { g.fillStyle = c === "w" ? "#c9a227" : "#7d1b2c"; g.fillRect(0, h / 2 - 10, w, 20); }
      g.save(); g.translate(w * .5, h * .5); g.fillStyle = P.flagC; g.strokeStyle = c === "w" ? "#8f6d1e" : "#f0d9a0"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(-34, 18); g.lineTo(-40, -20); g.lineTo(-18, 2); g.lineTo(0, -30); g.lineTo(18, 2); g.lineTo(40, -20); g.lineTo(34, 18); g.closePath(); g.fill(); g.stroke(); g.fillRect(-36, 22, 72, 10);
      g.restore();
      g.fillStyle = "rgba(0,0,0,.08)"; for (let x = 0; x < w; x += 18) g.fillRect(x, 0, 1, h);
    });
  }
  function makeFlag(c, w, h, kind, parent, x, y, z) {
    const key = "flag" + c + kind; if (!VS.mats[key]) VS.mats[key] = flagMat(flagTexC(c, kind));
    /* a lobogó a rúdtól hátrafelé (+z) lobog: a geometria x mentén fut (a csúcsárnyaló ezt hullámoztatja), a háló −90°-kal elforgatva */
    const m = mesh(new THREE.PlaneGeometry(w, h, 10, 4).translate(w / 2, 0, 0), VS.mats[key], parent);
    m.position.set(x, y, z); m.rotation.y = -Math.PI / 2; m.userData.lod = 1;
    return m;
  }
  function pennantGeo(L, H) { const g = new THREE.BufferGeometry(), pos = [], idx = []; const N = 10; for (let i = 0; i <= N; i++) { const x = i / N * L, hh = H * (1 - i / N) + .01; pos.push(x, hh / 2, 0, x, -hh / 2, 0); if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  function makePennant(c, L, H, parent, x, y, z) {
    const key = "pen" + c; if (!VS.mats[key]) { const m = flagMat(canvasTex(8, 8, (g) => { g.fillStyle = c === "w" ? "#c9a227" : "#7d1b2c"; g.fillRect(0, 0, 8, 8); })); VS.mats[key] = m; }
    const m = mesh(pennantGeo(L, H), VS.mats[key], parent); m.position.set(x, y, z); m.rotation.y = -Math.PI / 2; m.userData.lod = 1; return m;
  }
  /* emberalak (ülő vagy álló), csúcsszínes alkatrészként */
  function figParts(L, base, o) {
    const B = (geo, col, m) => L.push([geo, col, mul(base, m), o.key]);
    const sk = o.skin || "#d9a988";
    if (o.sit) {
      B(CY(.075, .07, .44, 6).rotateX(Math.PI / 2), o.pants, M4(-.1, .42, -.2)); B(CY(.075, .07, .44, 6).rotateX(Math.PI / 2), o.pants, M4(.1, .42, -.2));
      B(CY(.06, .055, .42, 6), o.pants, M4(-.1, .22, -.42)); B(CY(.06, .055, .42, 6), o.pants, M4(.1, .22, -.42));
      B(CY(.16, .19, .55, 8), o.shirt, M4(0, .7 + .0, 0, 0, o.lean || 0));
    } else {
      B(CY(.075, .065, .82, 6), o.pants, M4(-.1, .41, 0)); B(CY(.075, .065, .82, 6), o.pants, M4(.1, .41, 0));
      B(CY(.17, .2, .62, 8), o.shirt, M4(0, 1.13, 0));
    }
    const ty = o.sit ? .7 : 1.13, hy = ty + .5;
    if (o.stripe) for (let k = 0; k < 3; k++) B(CY(.185, .19, .05, 8), o.stripe, M4(0, ty - .15 + k * .14, 0));
    B(CY(.055, .05, .5, 6), o.shirt, M4(-.24, ty - .02, -.1, 0, o.armA != null ? o.armA : -.5, .2)); B(CY(.055, .05, .5, 6), o.shirt, M4(.24, ty - .02, -.1, 0, o.armA != null ? o.armA : -.5, -.2));
    B(new THREE.SphereGeometry(.05, 6, 4), sk, M4(-.27, ty - .2, -.3)); B(new THREE.SphereGeometry(.05, 6, 4), sk, M4(.27, ty - .2, -.3));
    B(CY(.05, .055, .1, 6), sk, M4(0, hy - .2, 0)); B(new THREE.SphereGeometry(.12, 8, 6), sk, M4(0, hy - .02, 0));
    if (o.hat === "cap") { B(CY(.125, .125, .08, 10), o.capCol || "#1b2b4a", M4(0, hy + .1, 0)); B(CY(.15, .15, .015, 12), o.capCol || "#1b2b4a", M4(0, hy + .06, -.04)); }
    if (o.hat === "tri") { B(new THREE.ConeGeometry(.24, .12, 3), o.capCol || "#111", M4(0, hy + .12, 0, Math.PI)); B(new THREE.SphereGeometry(.03, 6, 4), "#d9b25a", M4(0, hy + .14, -.14), "m"); }
    if (o.hat === "helm") { B(new THREE.SphereGeometry(.135, 10, 6, 0, TAU, 0, Math.PI / 2), "#8a8f96", M4(0, hy + .0, 0)); B(BX(.03, .16, .03), "#8a8f96", M4(0, hy - .06, -.13)); }
    if (o.hair) B(new THREE.SphereGeometry(.125, 8, 6, 0, TAU, 0, Math.PI / 2.2), o.hair, M4(0, hy + .01, .01));
  }
  /* korona (vezér: 5 ágú; király: kereszttel) */
  /* kötélzet: vonalak (egy rajzolási hívás hajónként) */
  function rigLines(segs, parent, col) {
    const a = new Float32Array(segs.length * 6); segs.forEach(([p, q], i) => { a.set([p.x, p.y, p.z, q.x, q.y, q.z], i * 6); });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    const key = "rig" + (col || ""); if (!VS.mats[key]) VS.mats[key] = new THREE.LineBasicMaterial({ color: col || "#2a1f16", transparent: true, opacity: .85 }), W.disposables.push(VS.mats[key]);
    const l = new THREE.LineSegments(g, VS.mats[key]); l.userData.lod = 1; W.disposables.push(g); parent.add(l); return l;
  }
