  /* ------------------------------------------------------------ képlapok (2026-12-23): a járművek valódi térbeli modellekről készült
     képei, minden fordulási szögben; a modellek és a képkészítő: forras/fejlec-3d/. w, h: egy kocka mérete; c: oszlopok; n: kockák száma;
     px: képpont egységenként; ox, oy: a jármű nullpontja a kockában; g: köz a kockák között. 1 egység = a jármű hosszának századrésze. */
  const LAP = /*LAPOK*/{};
  const KEP = {}, RAD = Math.PI / 180;
  function betolt(k, elso) {
    const q = LAP[k]; if (q.p) return q.p;
    const im = new Image(); im.decoding = "async"; if (elso === true) im.fetchPriority = "high";
    q.p = new Promise((ok) => {
      im.onerror = () => ok(false);
      im.onload = () => { const kesz = (x) => { KEP[k] = x; ok(true); }; if (window.createImageBitmap) createImageBitmap(im).then(kesz, () => kesz(im)); else kesz(im); };
      im.src = q.src;
    });
    return q.p;
  }
  /* egy kocka kirajzolása; tört sorszámnál a két szomszédos kocka átúszik egymásba, így a fordulás folyamatos */
  function kocka(k, i, s) {
    const q = LAP[k], im = KEP[k]; if (!im) return;
    const v = q.el == null ? 0 : Math.abs(i - q.el) / Math.max(.2, utDt * 30); q.el = i;      /* a fordulás sebessége (kocka / 1/30 mp): gyors fordulásnál egyre rövidebb az átúszás, hogy ne legyen szellemkép */
    const i0 = clamp(Math.floor(i + 1e-4), 0, q.n - 1), f = clamp((i - i0 - .5) / Math.max(.04, 1 - v / .3) + .5, 0, 1), m = s / q.px, al = g.globalAlpha;
    const rajz = (j) => g.drawImage(im, (j % q.c) * (q.w + q.g), Math.floor(j / q.c) * (q.h + q.g), q.w, q.h, -q.ox * m, -q.oy * m, q.w * m, q.h * m);
    /* átúszás: előbb a következő kocka erősödik fel, aztán az előző tűnik el alóla – se átlátszóság, se ugrás */
    if (i0 >= q.n - 1 || f < .02) { rajz(i0); return; } if (f < .98) { g.globalAlpha = al * Math.min(1, 2 - 2 * f); rajz(i0); } g.globalAlpha = al * Math.min(1, 2 * f); rajz(i0 + 1); g.globalAlpha = al;
  }
  /* a modell egy pontja a képen (egységben): X előre, Y oldalra, Z fel; th: a fordulás szöge, e: a kamera enyhe felülnézete */
  const VP = (X, Y, Z, th, e) => { const c = Math.cos(th), s = Math.sin(th); return [X * c + Y * s, -(Z * Math.cos(e) + (Y * c - X * s) * Math.sin(e))]; };
  const fordul = (fx) => Math.acos(clamp(fx, -1, 1)) / Math.PI;      /* 0: jobbra néz, 1: balra néz */
  const NAVY = "#0b2f5e", RED = "#e2483d";
  function line(a, b, c, d) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
    const m = f < 0 ? 0 : 255, a = Math.abs(f); r = Math.round(r + (m - r) * a); gg = Math.round(gg + (m - gg) * a); b = Math.round(b + (m - b) * a);
    return `rgb(${r},${gg},${b})`;
  }
  /* lágy fényfolt és négyágú csillanás */
  function fenyfolt(x, y, r, c, a) { if (a <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .42})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
  function csillag(x, y, r, a, rot, c) {
    if (a <= .02) return; c = c || "255,255,255"; g.save(); g.globalCompositeOperation = "lighter"; g.translate(x, y); g.rotate(rot || 0); fenyfolt(0, 0, r * .5, c, a * .8);
    for (let k = 0; k < 2; k++) { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.save(); g.scale(k ? .07 : 1, k ? 1 : .07); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); }
    g.restore();
  }
  /* lobogó zászló szeletekben, a hullám fény-árnyékával; csikok: [szín, arány] fentről lefelé */
  function lobogo(x, y, w, h, dir, t, csikok) {
    const N = 9; for (let i = 0; i < N; i++) {
      const u = i / N, hu = (v) => Math.sin(t * 8 - v * 5.2) * h * .16 * (.25 + v), y0 = y + hu(u), y1 = y + hu(u + 1 / N), d = Math.cos(t * 8 - u * 5.2); let e = 0;
      csikok.forEach(([c, a]) => { g.fillStyle = shade(c, d * .2); g.beginPath(); g.moveTo(x + dir * u * w, y0 + e * h); g.lineTo(x + dir * ((u + 1 / N) * w + .12), y1 + e * h); g.lineTo(x + dir * ((u + 1 / N) * w + .12), y1 + (e + a) * h + .06); g.lineTo(x + dir * u * w, y0 + (e + a) * h + .06); g.fill(); e += a; });
    }
  }
  const TRIKOLOR = [["#ce2939", 1 / 3], ["#ffffff", 1 / 3], ["#477050", 1 / 3]];
  /* a jármű tükörképe a vízen: a hullámokkal együtt remegő, lefelé halványuló szeletekben */
  function tukorkep(k, i, x, y, s, t, a, mely, rot) {
    const q = LAP[k], im = KEP[k]; if (!im) return;
    const j = clamp(Math.round(i), 0, q.n - 1), sx = (j % q.c) * (q.w + q.g), sy = Math.floor(j / q.c) * (q.h + q.g), m = s / q.px, lep = Math.max(1.5, 1.6 * s), n = Math.ceil(mely * s / lep), ny = .72;   /* ny: a lapos rálátás összenyomja a tükörképet */
    const al = g.globalAlpha;
    for (let r = 0; r < n; r++) {
      const yy = r * lep, fel = yy / ny / m, sh = lep / ny / m, py = sy + q.oy - fel - sh; if (py < sy) break;
      const el = (Math.sin(r * .95 + t * 5.2) * (.5 + r * .10) + Math.sin(r * .41 - t * 3.3) * r * .12) * s;
      g.globalAlpha = al * a * (1 - r / n); g.drawImage(im, sx, py, q.w, sh, x - q.ox * m + el + (rot || 0) * yy / ny, y + yy, q.w * m, lep + .4);
    }
    g.globalAlpha = al;
  }
  /* ------------------------------------------------------------ a vitorlás: 100 egység hosszú, vízvonal y=0; fordulásnál valóban elfordul,
     közben a vitorlája átcsapódik, a legénység átül a másik oldalra */
  function sailBoat(o, t) {
    /* o: { x, y (vízvonal, px), s (px / egység), fx (1 jobbra, -1 balra, közte fordul), ph } */
    const s = o.s, k = fordul(o.fx), i = k * 36, th = (12 + 156 * k) * RAD, e = 9 * RAD, lap = i < .02 && !KEP.hajo ? "hajoa" : "hajo";
    const rot = (-.08 + Math.sin(t * 1.7 + o.ph) * .025 + Math.sin(t * 2.6 + o.ph) * .02) * o.fx, bob = Math.sin(t * 2.2 + o.ph) * 1.6 * s / 1.4;
    tukorkep(lap, i, o.x, o.y + 2.4 * s, s, t, .5, 25, -rot);
    g.save(); g.translate(o.x, o.y + bob); g.rotate(rot);
    kocka(lap, i, s);
    g.scale(s, s);
    /* árboccsúcs-zászló és a magyar tatzászló */
    const a = VP(6, 0, 133.5, th, e), b = VP(-47.4, 0, 11, th, e), c = VP(-50.6, 0, 23.4, th, e), sz = Math.max(.16, Math.abs(o.fx)) * (o.fx >= 0 ? -1 : 1);
    g.strokeStyle = "#7c8894"; g.lineWidth = .55; g.lineCap = "round"; line(b[0], b[1], c[0], c[1]);
    lobogo(a[0], a[1] - 2.6, 9.6 * Math.abs(sz), 5, Math.sign(sz), t + o.ph, [[RED, 1]]);
    lobogo(c[0], c[1], 9.4 * Math.abs(sz), 6, Math.sign(sz), t * 1.05 + o.ph, TRIKOLOR);
    /* napfény csillanása a hajótesten */
    const cs = Math.pow(Math.max(0, Math.sin(t * 1.25 + o.ph)), 24); if (cs > .03 && k < .02) csillag(33, -9.4, 9, cs * .9, .3);
    g.restore();
    merules(o.x, o.y + 2 * s, 47, t, s, .86 * oldalt(o.fx)); orveny(o.x, o.y + 2 * s, 46 * s, 46 * Math.sin(e) * s, o.fx, t, s);
  }
  /* mennyire áll oldalt a hajó (1: teljesen); fordulás közben a vízvonala ferde, ilyenkor örvénylő víz veszi körül */
  const oldalt = (fx) => { const q = clamp((Math.abs(fx) - .8) / .18, 0, 1); return q * q * (3 - 2 * q); };
  function orveny(x, y, rx, ry, fx, t, s) {
    const a = 1 - oldalt(fx); if (a <= .02) return; const c = Math.abs(fx), n = Math.sqrt(1 - c * c);
    for (let q = 0; q < 3; q++) { const p = (t * .8 + q / 3) % 1; gyuru(x, y, (rx * c + 11 * s) * (.92 + p * .5), (ry * n + 3 * s) * (.92 + p * .6), .5 * a * (1 - p), Math.max(.7, .9 * s)); }
  }
  /* a víz a hajótest alja előtt: a fenék áttetszően a víz alatt marad, a vízvonalon hab */
  function merules(x, y, fel, t, s, a) {
    if (!KEP.viz) return; const L = (fel + 9) * s, x0 = x - L, x1 = x + L, o = seged("mer", 2 * L, 12 * s); o.translate(-x0, -(y - 3 * s));
    o.save(); o.beginPath(); o.moveTo(x0, y + 9 * s); for (let q = x0; q <= x1 + 4; q += 4) o.lineTo(q, y + hullam(q, t, s)); o.lineTo(x1 + 4, y + 9 * s); o.closePath(); o.clip(); vizCsempe(o, x0, x1, y - 4 * s, s, t); o.restore();
    habSav(o, x0, x1, y + .4 * s, 5.4 * s, .95, x * .35);
    o.globalCompositeOperation = "destination-in"; const h = o.createLinearGradient(x0, 0, x1, 0), p = 9 / (fel + 9) * .5; h.addColorStop(0, "rgba(0,0,0,0)"); h.addColorStop(p, "#000"); h.addColorStop(1 - p, "#000"); h.addColorStop(1, "rgba(0,0,0,0)"); o.fillStyle = h; o.fillRect(x0, y - 3 * s, 2 * L, 12 * s);
    const v = o.createLinearGradient(0, y - 3 * s, 0, y + 9 * s); v.addColorStop(0, "#000"); v.addColorStop(.5, "#000"); v.addColorStop(1, "rgba(0,0,0,0)"); o.fillStyle = v; o.fillRect(x0, y - 3 * s, 2 * L, 12 * s);
    const al = g.globalAlpha; g.globalAlpha = al * a; rakd(o, x0, y - 3 * s, 2 * L, 12 * s); g.globalAlpha = al;
  }
