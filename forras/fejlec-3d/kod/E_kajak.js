  /* ------------------------------------------------------------ két kajakos (100 egység hosszú kajak, vízvonal y=0). A kajak, a mellényes törzs és a
     fej térbeli modellből készült képlap; a kar és az evező ugyanazzal a (jóváhagyott) térbeli mozdulattal, domború árnyalással rajzolva */
  function cso(a, b, ra, rb, szin) {   /* domború végtag: a fény balról-felülről éri */
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || .01; let nx = -dy / L, ny = dx / L; if (nx * -.5 + ny * -.86 < 0) { nx = -nx; ny = -ny; }
    const r = Math.max(ra, rb), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, q = g.createLinearGradient(mx - nx * r, my - ny * r, mx + nx * r, my + ny * r); q.addColorStop(0, shade(szin, -.46)); q.addColorStop(.42, shade(szin, -.08)); q.addColorStop(.76, shade(szin, .26)); q.addColorStop(1, shade(szin, .02));
    const f = Math.atan2(ny, nx); g.fillStyle = q; g.beginPath(); g.arc(a[0], a[1], ra, f, f + Math.PI, (dx * -ny + dy * nx) > 0); g.arc(b[0], b[1], rb, f + Math.PI, f + 2 * Math.PI, (dx * -ny + dy * nx) > 0); g.closePath(); g.fill();
  }
  const konyok = (S, H, l1, l2, oy) => {   /* két csont a térben: váll – könyök – csukló, a könyök lefelé-kifelé hajlik */
    const d = [H[0] - S[0], H[1] - S[1], H[2] - S[2]], L = Math.max(.01, Math.hypot(...d)), l = Math.min(L, (l1 + l2) * .999), n = d.map((v) => v / L), x = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    let p = [-.1, oy, -1]; const dt = p[0] * n[0] + p[1] * n[1] + p[2] * n[2]; p = p.map((v, i) => v - n[i] * dt); const pl = Math.hypot(...p) || 1; return S.map((v, i) => v + n[i] * x + p[i] / pl * h);
  };
  function kayak(x, y, s, fx, t, col, deck, ph, fast, mood, ev, fel, nez) {   /* ev: az evezőütem fázisa; fel (0–1): mennyire van a feje fölé emelve az evező; nez (0–1): mennyire néz hátra */
    fx = clamp(fx, -1, 1); fel = fel || 0; nez = nez || 0;
    const c = fx, sn = -Math.sqrt(Math.max(0, 1 - c * c)), ce = .955, se = .296, jel = col === "#e85d2a" ? "n" : "s";    /* elfordulás (az orr felénk jön) és enyhe felülnézet */
    const P = (q) => [q[0] * c - q[1] * sn, -q[2] * ce - (q[0] * sn + q[1] * c) * se], mely = (q) => q[0] * sn + q[1] * c;   /* mely: nagyobb = távolabb */
    const fi = fordul(fx) * 36, bob = Math.sin(t * 3 + ph) * .8 * s;
    tukorkep("kajak_" + jel, fi, x, y + 1.6 * s, s, t, .5, 13);
    g.save(); g.translate(x, y + bob); g.rotate(Math.sin(t * 2.4 + ph) * .012); g.lineJoin = "round"; g.lineCap = "round";
    /* evező: tengely a vállak előtt, a merülő lapát lent a vízben, a másik fent; előre-hátra húzás */
    const cx3 = -4, cz = 7.08, st = (ev == null ? t * 4.2 : ev) + ph, sw = Math.sin(st), sh = cz + 7.4, ul = [cx3, 0, cz - 1.1];
    /* egy ütem: a bal lapát elöl bemerül, végighúz hátra, kijön, közben a jobb előreér – aztán ugyanez a jobb oldalon; ijedtükben a fejük fölé emelik */
    const ff = Math.cos(st) * 9, bi = 2 * sw / Math.sqrt(sw * sw + .03), pi = .5 * Math.abs(sw), lift = Math.sin(t * 9 + ph) * .8, kev = (q, r) => q.map((v, i) => lerp(v, r[i], fel));
    const BAL = kev([cx3 + 4 + ff, 20, sh - 11.5 * sw - bi - pi], [cx3 + 1, 21, sh + 11 + lift]), JOBB = kev([cx3 + 4 - ff, -20, sh + 11.5 * sw + bi - pi], [cx3 + 1, -21, sh + 11 - lift]), A3 = sw >= 0 ? BAL : JOBB, B3 = sw >= 0 ? JOBB : BAL;   /* A3: a merülő, B3: a kiemelt lapát */
    const K3 = A3.map((v, i) => (v + B3[i]) / 2), at = (q, f) => K3.map((v, i) => v + (q[i] - v) * f), PA = P(A3), PB = P(B3), PK = P(K3);
    const bodyRot = -.08 + sw * .06, U = P(ul), fr = bodyRot * (Math.abs(c) > .3 ? 1 : .4), dolt = (q) => { const dx = q[0] - U[0], dy = q[1] - U[1], C = Math.cos(fr), S = Math.sin(fr); return [U[0] + dx * C - dy * S, U[1] + dx * S + dy * C]; };
    const lapat = (q, r, tavol) => {   /* kanalas lapát: gerinc, élfény, vízfilm */
      const ang = Math.atan2(r[1] - q[1], r[0] - q[0]); g.save(); g.translate(q[0], q[1]); g.rotate(ang);
      const ut = () => { g.beginPath(); g.moveTo(1.6, -.42); g.bezierCurveTo(-1.6, -1.0, -3.4, -2.25, -6.4, -1.95); g.quadraticCurveTo(-9.1, -1.5, -9.0, .25); g.quadraticCurveTo(-8.7, 1.75, -5.8, 1.8); g.bezierCurveTo(-3.2, 1.85, -1.4, .95, 1.6, .42); g.closePath(); };
      const q1 = g.createLinearGradient(0, -2.2, 0, 2); q1.addColorStop(0, tavol ? "#f0c264" : "#ffe08c"); q1.addColorStop(.48, tavol ? "#d79a2e" : "#f2b233"); q1.addColorStop(.52, "#c17f16"); q1.addColorStop(1, "#8f5a0c"); ut(); g.fillStyle = q1; g.fill(); g.strokeStyle = "rgba(70,40,4,.55)"; g.lineWidth = .28; g.stroke();
      g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = .32; g.beginPath(); g.moveTo(-1.4, -.95); g.bezierCurveTo(-3.4, -1.95, -5.4, -1.8, -7.6, -1.25); g.stroke(); g.strokeStyle = "rgba(120,70,8,.7)"; g.lineWidth = .4; line(1, 0, -7, .05);
      g.fillStyle = "#e2483d"; g.save(); ut(); g.clip(); g.fillRect(-9.4, -3, 1.7, 6); g.restore(); g.restore();
    };
    const szar = (a, b) => { g.strokeStyle = "#14181e"; g.lineWidth = 1.12; line(a[0], a[1], b[0], b[1]); g.strokeStyle = "#4a5462"; g.lineWidth = .52; line(a[0], a[1] - .16, b[0], b[1] - .16); g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = .2; line(a[0], a[1] - .32, b[0], b[1] - .32); };
    const SK = "#e6b088", polo = jel === "s" ? "#2f5f9a" : "#e6eaee", FOG = .335;
    const kar = (q, old) => {   /* váll, könyök, csukló: valódi csonthosszakkal; a kéz az evező nyelén */
      const H = at(q, FOG), V = [ul[0] - .1, old * 3.56, ul[2] + 8.5], E = konyok(V, H, 5.9, 5.5, old * .55), v = dolt(P(V)), e = P(E), h = P(H), z = [e[0] + (h[0] - e[0]) * .18, e[1] + (h[1] - e[1]) * .18];
      cso(v, e, 1.22, .98, polo); cso(e, z, 1.02, .98, polo); cso(z, h, .86, .62, SK); g.fillStyle = "#1f2731"; g.beginPath(); g.ellipse(h[0], h[1], 1.02, .92, 0, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.ellipse(h[0] - .22, h[1] - .34, .46, .28, 0, 0, 7); g.fill();
    };
    const tA = mely(A3) > mely(B3), T = tA ? A3 : B3, N = tA ? B3 : A3, pT = P(T), pN = P(N), oT = Math.sign(T[1]) || 1;   /* T: a távolabbi, N: a közelebbi vég */
    /* a lapát vízbe merült része áttetszően, a vízen át látszik; a túloldali evezőt a hajótest eltakarja */
    const szint = (q) => .3 - mely(q) * se, evezo = (Q, q, tavol) => {
      const rajz = () => { lapat(q, PK, tavol); szar(PK, q); }, yv = szint(Q), al = q[1] + 9 * (q[1] - PK[1]) / (Math.hypot(q[0] - PK[0], q[1] - PK[1]) || 1); if (al <= yv) { rajz(); return; }
      g.save(); g.beginPath(); g.rect(-90, -90, 180, 90 + yv); g.clip(); rajz(); g.restore(); g.save(); g.globalAlpha *= .3; g.beginPath(); g.rect(-90, yv, 180, 40); g.clip(); rajz(); g.restore();
    };
    const kk = fel < .1 ? clamp((Math.abs(sw) - .72) * 4, 0, 1) : 0, kozel = A3 === N, orv = () => { if (kk > 0) gyuru(PA[0], szint(A3), 3 + kk * 3.4, .8 + kk * .9, .6 * kk, Math.max(.6, .7 / s)); };
    g.save(); g.scale(s, s); if (!kozel) orv(); evezo(T, pT, true); g.restore();
    kocka("kajak_" + jel, fi, s); g.scale(s, s); kar(T, oT);
    g.save(); g.translate(U[0], U[1]); g.rotate(fr); if (nez < 1) kocka("evezos_" + jel, fi, 1); if (nez > 0) { g.globalAlpha *= nez; kocka("evezos_" + jel, 37, 1); } g.restore();
    evezo(N, pN, false); kar(N, -oT);
    g.restore();
    merules(x, y + 2 * s / 1.6, 40, t, s / 1.6 * 1.25, .8 * oldalt(c)); orveny(x, y + 1.6 * s, 50 * s, 50 * se * s, c, t, s * .8);
    /* ijedtség: felkiáltójel; menekülés: verejtékcseppek */
    if (fel > .02) { const b2 = Math.abs(Math.sin(t * 6 + ph)) * 2 * s; g.save(); g.globalAlpha *= fel; g.font = `900 ${Math.max(12, 10 * s)}px Manrope, sans-serif`; g.textAlign = "center"; g.lineJoin = "round"; g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 5; g.strokeStyle = "#ffffff"; g.lineWidth = Math.max(2.6, 2.2 * s); g.strokeText("!", x + U[0] * s, y - 30 * s - b2); g.shadowColor = "transparent"; const eg = g.createLinearGradient(0, y - 38 * s - b2, 0, y - 30 * s - b2); eg.addColorStop(0, "#ff6a5c"); eg.addColorStop(1, "#c4241a"); g.fillStyle = eg; g.fillText("!", x + U[0] * s, y - 30 * s - b2); g.restore(); }
    if (mood === 2 && rand() < .08) foam(x + U[0] * s, y - 20 * s, 1, 2 * s, -Math.sign(c) * 20, -30, .5, .9 * s, "190,225,255");
    /* a merülő lapát fröccsenése, örvénye és a kiemelt lapátról csepegő víz */
    if (kozel && kk > 0) { g.save(); g.translate(x, y + bob); g.scale(s, s); orv(); g.restore(); }
    if (fel < .1 && Math.abs(sw) > (fast ? .8 : .9) && rand() < .55) foam(x + PA[0] * s, y + szint(A3) * s, kozel ? 3 : 1, 4 * s, -Math.sign(c) * 40, -60, .45, 1.1 * s, "240,248,255");
    if (rand() < .22) foam(x + PB[0] * s, y + PB[1] * s, 1, 1 * s, 0, 20, .5, .7 * s, "220,240,255");
  }
  /* ------------------------------------------------------------ vízirendőrség motorcsónakja (100 egység); balra halad, orral kissé felénk */
