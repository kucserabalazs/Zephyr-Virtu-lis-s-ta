  /* a vízcsík a felirat alatt – „mintha vízen vontatnák”: valódi vízfelület, rajta a felirat remegő tükörképével, a vízvonalon habbal,
     napcsillanással; két szélén és lefelé elhalványul. szo: { names, dx, k } – a tükröződő betűk, elmozdulásuk és erősségük */
  function water(y, x0, x1, a, t, s, szo, le, el) {   /* le: ennyivel nyúlik lejjebb; el: a felszínvonal erőssége (alapból 1) */
    if (a <= 0 || !KEP.viz) return; le = le || 0; if (el == null) el = 1;
    const fade = 70 * s, X0 = Math.floor(Math.max(-8, x0 - fade) * dpr) / dpr, X1 = Math.min(W + 8, x1 + fade), top = Math.floor((y - 8 * s) * dpr) / dpr, w = X1 - X0, h = 42 * s + le; if (w <= 2) return;
    const o = seged("viz", w, h); o.translate(-X0, -top);
    o.save(); o.beginPath(); o.moveTo(X0, y + 34 * s + le); for (let x = X0; x <= X1 + 6; x += 6) o.lineTo(x, y + hullam(x, t, s)); o.lineTo(X1 + 6, y + 34 * s + le); o.closePath(); o.clip();
    vizCsempe(o, X0, X1, y - 4 * s, s, t, le);
    if (szo && szo.k > .02) {
      const mely = 24 * s, r = seged("tukor", w, mely), g0 = g; r.translate(-X0, -y); r.translate(0, y); r.scale(1, -.62); r.translate(0, -y);
      g = r; szo.rajz ? szo.rajz() : szo.names.forEach((n) => drawPiece(n, szo.dx, 0, {})); g = g0;
      const lep = Math.max(1.5, 1.7 * s), n = Math.floor(mely / lep);
      for (let i = 0; i < n; i++) { const el = (Math.sin(i * .9 + t * 5.1) * (.7 + i * .16) + Math.sin(i * .37 - t * 3.2) * i * .17) * s; o.globalAlpha = .62 * szo.k * (1 - i / n); o.drawImage(r.canvas, 0, i * lep * dpr, w * dpr, lep * dpr, X0 + el, y + i * lep, w, lep + .5); }
      o.globalAlpha = 1;
    }
    /* a felszín pereme: fényes él, alatta árnyék */
    const vonal = (dy) => { o.beginPath(); for (let x = X0; x <= X1 + 6; x += 6) { const yy = y + hullam(x, t, s) + dy; x === X0 ? o.moveTo(x, yy) : o.lineTo(x, yy); } o.stroke(); };
    if (el > .02) { o.strokeStyle = `rgba(6,40,70,${.34 * el})`; o.lineWidth = 2.6 * s; vonal(2.8 * s); o.strokeStyle = `rgba(214,238,250,${.40 * el})`; o.lineWidth = Math.max(1, 1.9 * s); vonal(.7 * s); o.strokeStyle = `rgba(255,255,255,${.62 * el})`; o.lineWidth = Math.max(.8, .8 * s); vonal(.3 * s); } o.restore();
    habSav(o, X0, X1, y + 1.4 * s, Math.min(7 * s, 3.5 + 3 * s), .8 * el, t * 5 * s);
    /* napcsillanás: a hullámhátakon felvillanó pontok */
    for (let c = Math.floor(X0 / (17 * s)); c * 17 * s < X1; c++) { const q = Math.sin(c * 127.1) * 43758.5453, f = q - Math.floor(q), v = Math.pow(Math.max(0, Math.sin(t * (1.3 + f) + f * 40)), 22); if (v < .05) continue; const cx = (c + f) * 17 * s, cy = y + (3 + ((f * 7.7) % 1) * 11) * s; o.fillStyle = `rgba(255,255,255,${v})`; o.beginPath(); o.ellipse(cx, cy, 2.1 * s, .55 * s, 0, 0, 7); o.fill(); o.beginPath(); o.ellipse(cx, cy, .5 * s, 1.5 * s, 0, 0, 7); o.fill(); }
    /* maszk */
    o.globalCompositeOperation = "destination-in"; const lg = o.createLinearGradient(x0 - fade, 0, x1 + fade, 0), p = fade / (x1 - x0 + 2 * fade); lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(p * .55, "rgba(0,0,0,.55)"); lg.addColorStop(p, "#000"); lg.addColorStop(1 - p, "#000"); lg.addColorStop(1 - p * .55, "rgba(0,0,0,.55)"); lg.addColorStop(1, "rgba(0,0,0,0)"); o.fillStyle = lg; o.fillRect(X0, top, w + 2, h + 2);
    const vg = o.createLinearGradient(0, y - 8 * s, 0, y + 31 * s + le), q = le / (39 * s + le); (q ? [[0, 1], [.42 + .4 * q, .96], [.62 + .3 * q, .7], [.8 + .1 * q, .3], [1, 0]] : [[0, 1], [.42, .96], [.72, .55], [1, 0]]).forEach(([k, m]) => vg.addColorStop(k, `rgba(0,0,0,${m})`)); o.fillStyle = vg; o.fillRect(X0, top, w + 2, h + 2);
    const al = g.globalAlpha; g.globalAlpha = al * Math.min(1, a * 1.04); rakd(o, X0, top, w, h); g.globalAlpha = al;
  }
  /* sodrott kötél: sötét körvonal, világos test, ferde sodratminta, felül fényes él */
  function kotel(sx, sy, mx, my, ex, ey, w) {
    const ut = (d) => { g.beginPath(); g.moveTo(sx, sy + d); g.quadraticCurveTo(mx, my + d, ex, ey + d); g.stroke(); };
    g.save(); g.lineCap = "round"; g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 2.5; g.strokeStyle = "#5d4020"; g.lineWidth = w * 1.35; ut(0); g.shadowColor = "transparent";
    g.strokeStyle = "#dcb873"; g.lineWidth = w; ut(0); g.lineCap = "butt"; g.setLineDash([w * .5, w * .62]); g.strokeStyle = "rgba(112,74,28,.85)"; g.lineWidth = w * .92; ut(0);
    g.lineDashOffset = w * .5; g.setLineDash([w * .22, w * .9]); g.strokeStyle = "rgba(255,240,200,.95)"; g.lineWidth = w * .6; ut(-w * .14); g.setLineDash([]); g.restore();
  }
