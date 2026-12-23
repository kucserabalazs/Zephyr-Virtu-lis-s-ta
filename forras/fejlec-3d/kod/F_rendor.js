  function police(x, y, s, dir, t, say) {
    const e = 9 * RAD, th = 166 * RAD, rot = (-.05 + Math.sin(t * 6) * .012) * dir, bob = Math.sin(t * 5) * .8 * s, lift = say != null ? 1 + Math.sin(t * 5) : 1;
    const V = (X, Y, Z) => VP(X, Y, Z, th, e), on = Math.floor(t * 6) % 2, fel = (t * 6) % 1, ero = (v) => v ? Math.pow(1 - fel, .6) : 0;
    tukorkep("rendor", 1, x, y + 1.4 * s, s, t, .5, 18, -rot);
    g.save(); g.translate(x, y + bob); g.rotate(rot); kocka("rendor", lift, s); g.scale(s, s);
    /* tatzászló */
    const z = V(-49.4, -9, 20.6); lobogo(z[0], z[1], 7.2, 4.6, 1, t * 1.1, TRIKOLOR);
    /* villogó kék fényhíd: két lámpa felváltva, ragyogással, a kabintetőn és a testen végigfutó fénnyel */
    [[-6.6, on], [6.6, 1 - on]].forEach(([Y, v]) => {
      const k = ero(v), p = V(-4, Y, 28.4); if (k <= .02) return; g.save(); g.globalCompositeOperation = "lighter"; fenyfolt(p[0], p[1], 18, "70,170,255", .85 * k); fenyfolt(p[0], p[1], 5, "215,240,255", 1 * k);
      g.save(); g.translate(p[0], p[1] + 5.5); g.scale(1, .3); fenyfolt(0, 0, 19, "70,160,255", .5 * k); g.restore(); g.restore(); csillag(p[0], p[1], 15, .75 * k, .12, "150,210,255");
    });
    /* a hangosbeszélő hanghullámai */
    if (say != null) { const m = V(-22.3, -3.4, 23.6); for (let q = 0; q < 3; q++) { const p = (t * 1.6 + q / 3) % 1; g.strokeStyle = `rgba(255,255,255,${.85 * (1 - p)})`; g.lineWidth = .95 * (1 - p * .5); g.beginPath(); g.arc(m[0], m[1], 3 + p * 14, Math.PI - .62 + .1, Math.PI + .62 + .1); g.stroke(); } }
    /* reflektor csillanása */
    { const p = V(4.9, -3.4, 27.6); csillag(p[0], p[1], 7 + Math.sin(t * 3), .55, .5, "255,246,214"); }
    g.restore();
    merules(x, y + 2 * s / 1.3, 47, t, s / 1.3, .86);
  }
  /* szövegbuborék a megafonból (képernyő-koordinátában, nem tükrözve) – a feliratok előtt, hogy telefonon is végig olvasható legyen */
  function buborek(x, y, s, dir, t, say) {
    {
      const L = MEGA[(document.documentElement.lang || "hu").slice(0, 2)] || MEGA.en;
      const txt = L[say];
      const fs = Math.max(14, 9.5 * s), bx0 = x + dir * 10 * s, by0 = y - 44 * s;
      g.save(); g.font = `800 ${fs}px Manrope, "Segoe UI", sans-serif`; const tw = g.measureText(txt).width, pw = tw + fs * 1.2, ph = fs * 1.9;
      const left = dir < 0 ? bx0 - pw + 10 * s : bx0 - 10 * s, top = by0 - ph;
      if (buborek.mit !== say || t < buborek.tol) { buborek.mit = say; buborek.tol = t; }   /* új mondatnál a buborék kipattan */
      const u = clamp((t - buborek.tol) / .32, 0, 1) - 1, pop = (.92 + .08 * Math.abs(Math.sin(t * 3))) * (.3 + .7 * (1 + 2.7 * u * u * u + 1.7 * u * u)); g.globalAlpha *= clamp((t - buborek.tol) / .1, .15, 1);
      g.translate(bx0, by0); g.scale(pop, pop); g.translate(-bx0, -by0); g.lineJoin = "round";
      const alak = () => { const r = ph / 2, x1 = left + pw, y1 = top + ph; g.beginPath(); g.moveTo(left + r, top); g.lineTo(x1 - r, top); g.arc(x1 - r, top + r, r, -Math.PI / 2, Math.PI / 2); const a = bx0 - dir * 4 * s, b = bx0 + dir * 9 * s; g.lineTo(Math.max(a, b), y1); g.lineTo(bx0 + dir * 2 * s, by0 + 8 * s); g.lineTo(Math.min(a, b), y1); g.lineTo(left + r, y1); g.arc(left + r, top + r, r, Math.PI / 2, Math.PI * 1.5); g.closePath(); };
      g.shadowColor = "rgba(4,22,48,.45)"; g.shadowBlur = 10; g.shadowOffsetY = 3; const bg = g.createLinearGradient(0, top, 0, top + ph); bg.addColorStop(0, "#ffffff"); bg.addColorStop(.55, "#f6faff"); bg.addColorStop(1, "#dbe8f7"); g.fillStyle = bg; alak(); g.fill(); g.shadowColor = "transparent"; g.strokeStyle = "#1b4a9e"; g.lineWidth = 2.2; g.stroke();
      g.save(); alak(); g.clip(); g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(left + ph * .42, top + 3); g.lineTo(left + pw - ph * .42, top + 3); g.stroke(); g.restore();
      const tg = g.createLinearGradient(0, top + ph * .2, 0, top + ph * .8); tg.addColorStop(0, "#2a62c4"); tg.addColorStop(1, "#143a82"); g.fillStyle = tg; g.textBaseline = "middle"; g.fillText(txt, left + fs * .6, top + ph / 2 + 1);
      g.restore();
    }
  }
