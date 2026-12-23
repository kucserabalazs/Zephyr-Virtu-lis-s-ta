  /* ------------------------------------------------------------ helikopter (100 egység; dir = -1: balra néz, 1: jobbra, közte orral felénk fordul) */
  function heli(x, y, s, t, dir, tilt, szel) {
    const k = fordul(dir), th = (14 + 152 * k) * RAD, e = 5 * RAD, V = (X, Y, Z) => VP(X, Y, Z, th, e), ct = Math.cos(th), old = ct < 0 ? 1 : -1;   /* old: a felénk eső oldal */
    g.save(); g.translate(x, y); g.rotate(tilt * dir); g.lineJoin = "round"; g.lineCap = "round";
    const farok = () => {   /* farokrotor: elmosódott tárcsa két lapáttal */
      const p = V(-94, -4.8, 13); g.save(); g.scale(s, s); g.translate(p[0], p[1]); g.scale(Math.max(.1, Math.abs(ct)), 1);
      const q = g.createRadialGradient(0, 0, 1, 0, 0, 11); q.addColorStop(0, "rgba(214,222,230,.10)"); q.addColorStop(.72, "rgba(214,222,230,.30)"); q.addColorStop(.9, "rgba(242,190,80,.34)"); q.addColorStop(1, "rgba(242,190,80,0)"); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill();
      for (let b = 0; b < 2; b++) for (let h = 0; h < 5; h++) { const a = t * 55 + b * Math.PI - h * .13; g.fillStyle = `rgba(38,46,58,${.55 * (1 - h / 5)})`; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 10.6, a, a + .15); g.closePath(); g.fill(); }
      g.fillStyle = "#aab3bd"; g.beginPath(); g.arc(0, 0, 1.2, 0, 7); g.fill(); g.restore();
    };
    if (old > 0) farok();
    /* forró kipufogógáz */
    if (KEP.fust) for (const Y of [-5.6, 5.6]) for (let q = 0; q < 4; q++) { const p = (t * 1.5 + q / 4) % 1, c = V(-27 - p * 24, Y, 22.8 + p * 5), r = (1.8 + p * 6.5) * s; g.globalAlpha = .17 * (1 - p); g.drawImage(KEP.fust, q * 112, 0, 112, 112, c[0] * s - r, c[1] * s - r, 2 * r, 2 * r); } g.globalAlpha = 1;
    kocka("heli", k * 36, s); if (k > .985 && KEP.heliw) kocka("heliw", 2 + 1.99 * Math.sin(t * 7), s);   /* az utas az oldalablakban integet */
    if (old < 0) farok();
    g.scale(s, s);
    /* főrotor: valódi mozgási elmosással készült kockák, alatta a forgás áttetsző tárcsája */
    const f = V(0, 0, 35.4); g.save(); g.translate(f[0], f[1]); g.save(); g.scale(1, .088); const d = g.createRadialGradient(0, 0, 8, 0, 0, 80); d.addColorStop(0, "rgba(206,218,230,.05)"); d.addColorStop(.7, "rgba(206,218,230,.17)"); d.addColorStop(.93, "rgba(232,206,130,.26)"); d.addColorStop(1, "rgba(232,206,130,0)"); g.fillStyle = d; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.restore();
    kocka("rotor", Math.floor(((t * 34 / RAD) % 90) / 7.5), 1); const v = Math.pow(Math.max(0, Math.sin(t * 3.1)), 18); if (v > .05) csillag(-52 + 20 * Math.sin(t), -3, 12, .55 * v, .1); g.restore();
    /* helyzetfény, villogó, leszállófény sugara, a kabinüveg csillanása */
    g.save(); g.globalCompositeOperation = "lighter"; const h = V(-76, 16 * old, 6.8); fenyfolt(h[0], h[1], 4.5, old > 0 ? "255,70,50" : "60,240,130", .8); const o = V(37, 0, -11.8); fenyfolt(o[0], o[1], 7.5, "255,244,205", .9);
    if (szel > .05) { const w = 46, dx = Math.sign(ct) || -1; const q = g.createLinearGradient(o[0], o[1], o[0] + dx * w, o[1] + w * .75); q.addColorStop(0, `rgba(255,246,214,${.34 * szel})`); q.addColorStop(1, "rgba(255,246,214,0)"); g.fillStyle = q; g.beginPath(); g.moveTo(o[0], o[1] - 1); g.lineTo(o[0] + dx * w, o[1] + w * .44); g.lineTo(o[0] + dx * w * .72, o[1] + w * .92); g.lineTo(o[0], o[1] + 1.4); g.fill(); }
    const m = V(-9, 0, 28.4), vk = (t * 1.6) % 1; if (vk < .16) { const a = 1 - vk / .16; fenyfolt(m[0], m[1], 13, "255,60,40", .95 * a); g.restore(); csillag(m[0], m[1], 11, .8 * a, 0, "255,120,100"); } else g.restore();
    const cs = Math.pow(Math.max(0, Math.sin(t * .9 + .6)), 30); if (cs > .03) { const p = V(29, 9 * old, 11); csillag(p[0], p[1], 13, cs, .35); }
    g.restore();
  }
  /* acél emelőkötél és a horogtömb a kötélszemmel */
  function emelokotel(sx, sy, mx, my, ex, ey, s) {
    const ut = (d) => { g.beginPath(); g.moveTo(sx + d, sy); g.quadraticCurveTo(mx + d, my, ex + d, ey); g.stroke(); };
    g.save(); g.lineCap = "round"; g.strokeStyle = "#161c24"; g.lineWidth = Math.max(1.7, 2.1 * s); ut(0); g.strokeStyle = "#7d8894"; g.lineWidth = Math.max(1, 1.25 * s); ut(0); g.lineCap = "butt"; g.setLineDash([1.1 * s, 1.7 * s]); g.strokeStyle = "rgba(24,31,40,.5)"; ut(0); g.setLineDash([]); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = Math.max(.5, .45 * s); ut(-.32 * s);
    const a = Math.atan2(ey - my, ex - mx) - Math.PI / 2; g.translate(ex, ey); g.rotate(a); g.scale(s, s);
    /* forgószem, sárga-fekete csíkos tömb, csapszeg */
    g.fillStyle = "#aeb8c2"; g.fillRect(-1, -11.4, 2, 2.6); const q = g.createLinearGradient(-3, 0, 3, 0); q.addColorStop(0, "#b3780d"); q.addColorStop(.35, "#ffdc72"); q.addColorStop(.62, "#f2b233"); q.addColorStop(1, "#99650a"); g.beginPath(); g.moveTo(-2.1, -9.2); g.lineTo(2.1, -9.2); g.quadraticCurveTo(3.3, -8.6, 3.2, -6); g.quadraticCurveTo(3, -3, 1.4, -2.2); g.lineTo(-1.4, -2.2); g.quadraticCurveTo(-3, -3, -3.2, -6); g.quadraticCurveTo(-3.3, -8.6, -2.1, -9.2); g.fillStyle = q; g.fill();
    g.save(); g.clip(); g.fillStyle = "rgba(20,24,30,.9)"; for (let k = -2; k < 3; k++) { g.beginPath(); g.moveTo(-4, -4.4 + k * 3); g.lineTo(4, -7.2 + k * 3); g.lineTo(4, -5.9 + k * 3); g.lineTo(-4, -3.1 + k * 3); g.fill(); } g.restore(); g.strokeStyle = "rgba(60,36,0,.6)"; g.lineWidth = .35; g.stroke(); g.fillStyle = "#dfe5ea"; g.beginPath(); g.arc(0, -5.8, 1.0, 0, 7); g.fill(); g.fillStyle = "#6b7682"; g.beginPath(); g.arc(.15, -5.65, .45, 0, 7); g.fill();
    /* horog biztosítónyelvvel */
    g.lineCap = "round"; g.strokeStyle = "#59636e"; g.lineWidth = 1.9; g.beginPath(); g.moveTo(0, -2.2); g.lineTo(0, -1); g.arc(0, 1.4, 2.4, -Math.PI / 2, Math.PI * .92); g.stroke(); g.strokeStyle = "#d3dae1"; g.lineWidth = .7; g.beginPath(); g.arc(-.15, 1.25, 2.55, -Math.PI * .45, Math.PI * .7); g.stroke(); g.strokeStyle = "#e2483d"; g.lineWidth = .7; line(-2.2, 1.0, -.2, -1.6); g.restore();
  }
