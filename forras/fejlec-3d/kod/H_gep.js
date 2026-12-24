  /* ------------------------------------------------------------ piros műrepülőgép (100 egység; balra repül, orral kissé felénk) */
  const smoke = [];
  /* műrepülő-füst: gomolygó, lassan szétterülő fehér csík; a zászló MÖGÖTT húzódik */
  function fust(x, y, s, dt) {
    const im = KEP.fust, EL = 3; let u = smoke[smoke.length - 1], lep = 3.2 * s;
    const uj = (px, py, kor) => { u = { x0: px, y0: py, x: px, y: py, age: kor, k: Math.floor(Math.random() * 4), rot: Math.random() * 7, vr: (Math.random() - .5) * .7, r: .8 + Math.random() * .5 }; smoke.push(u); };
    if (!u) uj(x, y, 0); else { const d = Math.hypot(x - u.x0, y - u.y0), n = Math.min(12, Math.floor(d / lep)), x0 = u.x0, y0 = u.y0; for (let i = 1; i <= n; i++) { const f = i * lep / d; uj(x0 + (x - x0) * f, y0 + (y - y0) * f, dt * (1 - f)); } }   /* sűrű, összefüggő csík: a megtett úton egyenletesen */
    for (let i = smoke.length - 1; i >= 0; i--) { const q = smoke[i]; q.age += dt; if (q.age > EL) smoke.splice(i, 1); } if (!im) return;
    g.save(); const al = g.globalAlpha; smoke.forEach((q) => { const v = q.age / EL, r = q.r * (3.6 + 11 * (1 - Math.exp(-q.age * 1.1))) * s; g.globalAlpha = al * .36 * Math.pow(1 - v, 1.7) * Math.min(1, .5 + q.age * 6); g.save(); g.translate(q.x + q.age * 5 * s, q.y + q.age * 4 * s); g.rotate(q.rot + q.vr * q.age); g.drawImage(im, q.k * 112, 0, 112, 112, -r, -r, 2 * r, 2 * r); g.restore(); }); g.restore();
  }
  function plane(x, y, s, t, dir) {
    const e = 7 * RAD, V = (X, Y, Z) => VP(X, Y, Z, 166 * RAD, e);
    g.save(); g.translate(x, y); g.rotate(Math.sin(t * 2.3) * .025 * dir); kocka("gep", 0, s); g.scale(s, s);
    /* légcsavar: elmosódott tárcsa, mozgási elmosással készült tollak, a napon átvillanó fény */
    const p = V(46.5, 0, 0); g.save(); g.translate(p[0], p[1]); g.save(); g.scale(.245, 1); const q = g.createRadialGradient(0, 0, 2, 0, 0, 16.8); q.addColorStop(0, "rgba(224,232,240,.10)"); q.addColorStop(.78, "rgba(224,232,240,.30)"); q.addColorStop(.93, "rgba(246,200,96,.46)"); q.addColorStop(1, "rgba(246,200,96,0)"); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 16.8, 0, 7); g.fill(); g.restore(); kocka("prop", Math.floor(t * 47) % 10, 1); g.restore();
    const vi = Math.pow(Math.max(0, Math.sin(t * 5.3)), 12); if (vi > .05) csillag(p[0] - .5, p[1] - 7, 9, .7 * vi, .2);
    /* villogó szárnyvégfények, a kabintető és a burkolat csillanása */
    const f = (t * 1.1) % 1, st = f < .06 || (f > .13 && f < .19) ? 1 : 0; if (st) { const a = V(10, -62, 3.4), b = V(10, 62, 3.4); csillag(b[0], b[1] + 5.2, 10, .9, 0); csillag(a[0], a[1] - 5.2, 7, .6, 0); }
    const cs = Math.pow(Math.max(0, Math.sin(t * 1.4 + 1)), 26); if (cs > .03) { const c = V(6, 3, 18); csillag(c[0], c[1], 12, cs, .3); }
    g.restore();
  }
