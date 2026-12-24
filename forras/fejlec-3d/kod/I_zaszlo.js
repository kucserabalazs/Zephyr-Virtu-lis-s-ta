  /* ------------------------------------------------------------ molinó: a szöveg előre megrajzolva, a selyem redői minden képkockán kiszámolva */
  let ban = null;
  function makeBanner() {
    /* a vendéglátó ország tisztelgése: valódi magyar zászló (piros–fehér–zöld, egyenlő sávok) selyemfényű anyagból,
       arany rojttal, varrott sávhatárokkal, megerősített rúdszéllel; a felirat pontosan a zászló közepén */
    const el = hero.querySelector(".hello"); if (!el) return null;
    const cs = getComputedStyle(el), hr = hero.getBoundingClientRect(), fs = parseFloat(cs.fontSize), text = el.textContent.trim();
    const node = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()) || el.firstChild;
    const font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    g.save(); g.font = font; const m = g.measureText(text); g.restore();
    const fa = m.fontBoundingBoxAscent || fs * .9, fd = m.fontBoundingBoxDescent || fs * .25, aa = m.actualBoundingBoxAscent || fs * .75, ad = m.actualBoundingBoxDescent || fs * .15;
    let left, base;
    try { const rg = document.createRange(); rg.selectNodeContents(node); const bb = rg.getBoundingClientRect(); left = bb.left - hr.left; base = bb.top - hr.top + (bb.height - (fa + fd)) / 2 + fa; }
    catch (e) { const r = el.getBoundingClientRect(); left = r.left - hr.left; base = r.top - hr.top + fa; }
    const pad = fs * .55, w = Math.ceil(m.width + pad * 2), h = Math.ceil(fs * 1.72), band = h / 3;
    const tyText = h / 2 + (aa - ad) / 2;                       /* a felirat optikai közepe = a zászló közepe */
    const mk = (draw) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr); const o = c.getContext("2d"); o.scale(dpr, dpr); draw(o); return c; };
    const cloth = mk((o) => {
      const stripe = (y0, c0, c1, c2) => { const gr = o.createLinearGradient(0, y0, 0, y0 + band); gr.addColorStop(0, c0); gr.addColorStop(.5, c1); gr.addColorStop(1, c2); o.fillStyle = gr; o.fillRect(0, y0, w, band + .5); };
      stripe(0, "#dd3a48", "#d02b3f", "#bb2436");               /* piros */
      stripe(band, "#ffffff", "#fbfaf6", "#efede6");            /* fehér */
      stripe(band * 2, "#4e7d58", "#436f4d", "#365c3f");        /* zöld */
      /* selyemfény: ferde, lágy csillanás */
      const sh = o.createLinearGradient(0, 0, w, h); sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(.35, "rgba(255,255,255,.16)"); sh.addColorStop(.45, "rgba(255,255,255,0)"); sh.addColorStop(.7, "rgba(255,255,255,.1)"); sh.addColorStop(1, "rgba(255,255,255,0)");
      o.fillStyle = sh; o.fillRect(0, 0, w, h);
      /* selyem: sima, fényes felület (a szemcsés szövésminta törölve, 2026-12-09) – a sávok közepén lágy, hosszanti fényvonal */
      [0, band, band * 2].forEach((y0, k) => { const lg = o.createLinearGradient(0, y0, 0, y0 + band); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(.32, `rgba(255,255,255,${k === 1 ? .0 : .14})`); lg.addColorStop(.5, "rgba(255,255,255,0)"); lg.addColorStop(1, "rgba(0,0,0,.06)"); o.fillStyle = lg; o.fillRect(0, y0, w, band); });
      /* varrott sávhatárok: árnyék + szaggatott öltés */
      [band, band * 2].forEach((y) => {
        const vg = o.createLinearGradient(0, y - 4.5, 0, y + 4.5); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(.28, "rgba(255,255,255,.26)"); vg.addColorStop(.46, "rgba(255,255,255,.05)"); vg.addColorStop(.52, "rgba(0,0,0,.30)"); vg.addColorStop(.72, "rgba(0,0,0,.10)"); vg.addColorStop(1, "rgba(0,0,0,0)"); o.fillStyle = vg; o.fillRect(0, y - 4.5, w, 9);
        o.setLineDash([3, 2]); o.lineCap = "round"; [[-2.7, "rgba(0,0,0,.28)", .5], [-3.1, "rgba(255,246,226,.85)", 0], [3.0, "rgba(0,0,0,.24)", .5], [2.6, "rgba(255,250,240,.7)", 0]].forEach(([d, c, e]) => { o.strokeStyle = c; o.lineWidth = .8; o.beginPath(); o.moveTo(10 + e, y + d); o.lineTo(w - 4, y + d); o.stroke(); }); o.setLineDash([]); o.lineCap = "butt";
      });
      /* szegélyvarrás körben */
      [["rgba(0,0,0,.22)", 3.5], ["rgba(255,240,200,.72)", 3]].forEach(([c, d]) => { o.setLineDash([3, 2]); o.lineWidth = .8; o.strokeStyle = c; o.strokeRect(d, d, w - 2 * d, h - 2 * d); }); o.setLineDash([]);
      [[0, "rgba(255,255,255,.34)", "rgba(255,255,255,0)"], [h - 5, "rgba(0,0,0,0)", "rgba(0,0,0,.26)"]].forEach(([y, a, b2]) => { const eg = o.createLinearGradient(0, y, 0, y + 5); eg.addColorStop(0, a); eg.addColorStop(1, b2); o.fillStyle = eg; o.fillRect(0, y, w, 5); });
      /* megerősített rúdszél (dupla anyag, fehér pánt) fémkarikákkal */
      const ps = o.createLinearGradient(0, 0, 14, 0); ps.addColorStop(0, "#f4f1e8"); ps.addColorStop(1, "#d9d4c6"); o.fillStyle = ps; o.fillRect(0, 0, 14, h);
      o.strokeStyle = "rgba(0,0,0,.18)"; o.lineWidth = 1; o.beginPath(); o.moveTo(14, 0); o.lineTo(14, h); o.stroke();
      [h * .1, h * .5, h * .9].forEach((gy) => { const r = 3.7; o.fillStyle = "rgba(60,44,10,.35)"; o.beginPath(); o.arc(7.5, gy + .9, r, 0, 7); o.fill(); const mg = o.createLinearGradient(4, gy - 3, 10, gy + 3); mg.addColorStop(0, "#fff6cf"); mg.addColorStop(.42, "#d9ae42"); mg.addColorStop(1, "#7a5b16"); o.fillStyle = mg; o.beginPath(); o.arc(7, gy, r, 0, 7); o.fill(); const mb2 = o.createLinearGradient(5, gy - 2, 9, gy + 2); mb2.addColorStop(0, "#8a6a1e"); mb2.addColorStop(1, "#f3d98a"); o.fillStyle = mb2; o.beginPath(); o.arc(7, gy, 2.3, 0, 7); o.fill(); o.fillStyle = "rgba(14,18,24,.86)"; o.beginPath(); o.arc(7, gy, 1.5, 0, 7); o.fill(); });
    });
    /* felirat: sötétkék, fehér és arany kontúrral, hogy mindhárom sávon olvasható legyen */
    const txt = (col, sh) => mk((o) => {
      o.font = font; o.textBaseline = "alphabetic"; o.lineJoin = "round";
      if (sh) { o.shadowColor = "rgba(0,0,0,.5)"; o.shadowBlur = 18; o.shadowOffsetY = 4; o.fillStyle = col; o.fillText(text, pad, tyText); return; }
      const ag = o.createLinearGradient(0, tyText - aa, w * .12, tyText + ad); [[0, "#fff0b8"], [.22, "#e3b748"], [.45, "#9c7420"], [.6, "#f6d987"], [.8, "#c4942f"], [1, "#7d5a14"]].forEach(([k, c]) => ag.addColorStop(k, c));
      o.shadowColor = "rgba(0,0,0,.42)"; o.shadowBlur = 6 * dpr; o.shadowOffsetY = 2.4 * dpr; o.strokeStyle = ag; o.lineWidth = Math.max(4, fs * .085); o.strokeText(text, pad, tyText);
      o.shadowColor = "transparent"; o.strokeStyle = "#dfe6ee"; o.lineWidth = Math.max(2, fs * .047); o.strokeText(text, pad, tyText + fs * .006); o.strokeStyle = "#ffffff"; o.lineWidth = Math.max(1.8, fs * .040); o.strokeText(text, pad, tyText - fs * .004);
      const tg = o.createLinearGradient(0, tyText - aa, 0, tyText + ad); [[0, "#3a78c4"], [.3, "#1b4f93"], [.52, "#0f376f"], [.62, "#1c5196"], [1, "#0a2a56"]].forEach(([k, c]) => tg.addColorStop(k, c)); o.fillStyle = tg; o.fillText(text, pad, tyText);
      /* domborítás: felül-balról fényes, alul-jobbról sötét él, csak a betűtesten belül */
      const el2 = (c, dx, dy) => { const m = document.createElement("canvas"); m.width = o.canvas.width; m.height = o.canvas.height; const p = m.getContext("2d"); p.scale(dpr, dpr); p.font = font; p.textBaseline = "alphabetic"; p.fillStyle = c; p.fillText(text, pad, tyText); p.globalCompositeOperation = "destination-out"; p.fillText(text, pad + dx, tyText + dy); o.save(); o.setTransform(1, 0, 0, 1, 0, 0); o.drawImage(m, 0, 0); o.restore(); };
      el2("rgba(190,222,255,.75)", fs * .012, fs * .016); el2("rgba(2,12,30,.55)", -fs * .012, -fs * .014);
    });
    /* nemzeti színű felirat (a lap „Isten hozott!” feliratával azonos színek): már így folyik le a zászlóról (a tulajdonos kérése, 2026-12-09) */
    const tri = mk((o) => {
      /* pontosan a lap „Isten hozott!” felirata: a színátmenet a sor dobozára feszül, fehér és arany szegélyfény, sötét árnyék (2026-12-09) */
      o.font = font; o.textBaseline = "alphabetic";
      const top = tyText - fa - (fs - (fa + fd)) / 2;
      const tg = o.createLinearGradient(0, top, 0, top + fs);
      [[0, "#ef4655"], [.36, "#ce2939"], [.495, "#a81d2c"], [.5, "#ffffff"], [.615, "#f3f1ea"], [.62, "#5b8c66"], [.76, "#477050"], [1, "#2f5236"]].forEach(([k, c]) => tg.addColorStop(k, c));
      const pass = (col, blur, oy) => { o.shadowColor = col; o.shadowBlur = blur * dpr; o.shadowOffsetX = 0; o.shadowOffsetY = oy * dpr; o.fillStyle = tg; o.fillText(text, pad, tyText); };
      pass("rgba(0,0,0,.5)", 24, 4); pass("rgba(0,0,0,.55)", 14, 4); pass("rgba(212,169,60,.95)", 1.5, 0); pass("rgba(255,255,255,.9)", 1, 0);
      o.shadowColor = "transparent"; o.fillStyle = tg; o.fillText(text, pad, tyText);
    });
    const arny = document.createElement("canvas"); { arny.width = 160; arny.height = 60; const o = arny.getContext("2d"); o.shadowColor = "#000"; o.shadowBlur = 14; o.shadowOffsetX = 1000; o.fillStyle = "#000"; o.fillRect(-984, 16, 128, 28); }   /* a zászló árnyéka: egyszer elmosva */
    const redo = document.createElement("canvas"); redo.width = 144; redo.height = 34; const ossz = document.createElement("canvas"); ossz.width = cloth.width; ossz.height = cloth.height;
    return { el, w, h, pad, band, cloth, arny, redo, ossz, navy: txt(NAVY), white: tri, tx: left - pad, ty: base - tyText };
  }
  /* a selyem redői: haladó főhullám ferde és kisebb hullámokkal, a rúdnál feszülő ráncokkal; a felület lejtéséből fény, árnyék és selyemcsillanás */
  function redok(b, t) {
    const o = b.redo.getContext("2d"), SW = b.redo.width, SH = b.redo.height, im = b.kep || (b.kep = o.createImageData(SW, SH)), d = im.data;
    for (let i = 0; i < SW; i++) {
      const u = i / SW, am = .28 + u * 1.05, a1 = u * 37.8 - t * 10, a2 = u * 23 - t * 7.4, a3 = u * 66 - t * 13.5, rud = Math.exp(-u * 11);
      for (let j = 0; j < SH; j++) {
        const v = j / SH, p1 = a1 + Math.sin(u * 5.1 + v * 2.4) * .8 + v * 1.1, p2 = a2 + v * 4.6, p3 = a3 - v * 6.5;
        const su = Math.cos(p1) * am + .42 * Math.cos(p2) * am + .20 * Math.cos(p3) * u, sv = .20 * Math.cos(p1) * am + .34 * Math.cos(p2) * am - .20 * Math.cos(p3) * u + rud * 1.15 * Math.cos(v * 25 + u * 20);
        const f = su * .60 + sv * .46, cs = Math.max(0, f - .52), k = (j * SW + i) * 4; let w = f > 0 ? f * .20 + cs * cs * .85 : 0, s = f < 0 ? -f * .25 : 0;
        if (w > 0) { d[k] = 255; d[k + 1] = 252; d[k + 2] = 244; d[k + 3] = Math.min(190, w * 255); } else { d[k] = 8; d[k + 1] = 12; d[k + 2] = 26; d[k + 3] = Math.min(150, s * 255); }
      }
    }
    o.putImageData(im, 0, 0);
  }
  /* hullámzó kép: képpontra igazított keskeny szeletek, mindegyik a hullám lejtésével megdöntve – az élek simák, lépcső és varrat nélkül (rá: ennyi képponttal ér rá a következőre) */
  function hullamKep(im, X, Y, px, f, ra) {
    const w = im.width, h = im.height; let y0 = f(0) * dpr; g.save();
    for (let sx = 0; sx < w; sx += px) { const sw = Math.min(px, w - sx), y1 = f((sx + sw) / w) * dpr, m = (y1 - y0) / sw, sz = Math.min(sw + ra, w - sx); g.setTransform(1, m, 0, 1, 0, Y + y0 - m * (X + sx)); g.drawImage(im, sx, 0, sz, h, X + sx, 0, sz, h); y0 = y1; }
    g.restore();
  }
  function drawBanner(x, y, wave, clothA, whiteK, t, noText) {
    x = Math.round(x * dpr) / dpr; const b = ban, N = Math.max(90, Math.ceil(b.w / 2)), hul = (u) => { const ph = u * 37.8 - t * 10, amp = wave * (.2 + u * 1.2) + Math.max(0, u - .85) * 30 * Math.sin(t * 23 + u * 90) * wave / 6; return Math.sin(ph) * amp; };   /* a lobogás a jóváhagyott mozgás: hátrafelé erősödik, a vége csapkod */
    g.save(); g.globalAlpha = .22 * clothA; g.drawImage(b.arny, x - 8, y + b.h * .24 + 10, b.w + 34, b.h * .98); g.restore();
    /* a zászló egy képkockája: kelme + felirat + redők fény-árnyéka */
    redok(b, t); const o = b.ossz.getContext("2d"); o.globalCompositeOperation = "source-over"; o.globalAlpha = 1; o.imageSmoothingEnabled = true; o.imageSmoothingQuality = "high"; o.drawImage(b.cloth, 0, 0); o.globalCompositeOperation = "source-atop"; const redo = (a) => { o.globalAlpha = a; o.drawImage(b.redo, 0, 0, b.ossz.width, b.ossz.height); o.globalAlpha = 1; };
    if (noText) redo(1); else { redo(.68); o.globalCompositeOperation = "source-over"; o.drawImage(b.navy, 0, 0); o.globalCompositeOperation = "source-atop"; redo(.36); } o.globalCompositeOperation = "source-over";
    g.globalAlpha = clothA; hullamKep(b.ossz, Math.round(x * dpr), y * dpr, Math.max(2, Math.round(b.w * dpr / 170)), hul, 1);
    /* arany rojt: sodrott szegélyzsinór, kéttónusú, egyenként lengő szálak */
    const fl = Math.max(5, b.h * .07), ex = x + b.w; g.lineCap = "round";
    const szal = (x0, y0, dx, dy, k, sw2) => { g.strokeStyle = k % 3 === 0 ? "#fbe6a2" : k % 3 === 1 ? "#d9ae42" : "#a87a1d"; g.lineWidth = 1.25; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + dx * .5 + sw2 * .2, y0 + dy * .55, x0 + dx + sw2, y0 + dy); g.stroke(); };
    for (let fxp = 1, k = 0; fxp < b.w; fxp += 2.3, k++) { const u = fxp / b.w, l = fl * (.94 + .10 * Math.sin(k * 2.7)), hid = Math.sin(t * 8 + k * .32) * 1.7 + Math.cos(u * 37.8 - t * 10) * 1.6 * u; szal(x + fxp, y + hul(u) + b.h - .4, -wave * .35, l, k, hid); }
    for (let yy = 0, k = 0; yy <= b.h; yy += 2.3, k++) szal(ex - .4, y + hul(1) + yy, fl * (.95 + .1 * Math.sin(k * 1.9)), 1.4, k, Math.sin(t * 9 + yy * .2) * 1.9);
    const zsin = (ut) => { g.strokeStyle = "#7d5a14"; g.lineWidth = 2.9; ut(); g.strokeStyle = "#dcb24a"; g.lineWidth = 2.1; ut(); g.setLineDash([1.8, 1.8]); g.strokeStyle = "rgba(255,244,196,.95)"; g.lineWidth = 1.1; ut(); g.setLineDash([]); };
    zsin(() => { g.beginPath(); for (let i = 0; i <= N; i += 3) { const u = i / N; i ? g.lineTo(x + u * b.w, y + hul(u) + b.h - .6) : g.moveTo(x, y + hul(0) + b.h - .6); } g.stroke(); }); zsin(() => { g.beginPath(); g.moveTo(ex, y + hul(1)); g.lineTo(ex, y + hul(1) + b.h); g.stroke(); });
    /* elöl esztergált fa tartórúd rézgyűrűkkel, a rúdtól kantárkötelek futnak össze a vontatókötél szeménél */
    const kx = x - 26, ky = y + b.h / 2; [y - 5, y + b.h * .5, y + b.h + 5].forEach((yy) => kotel(x, yy, (x + kx) / 2, (yy + ky) / 2 + 1.5, kx, ky, 1.5));
    const pg = g.createLinearGradient(x - 2.6, 0, x + 2.6, 0); [[0, "#4a2f12"], [.28, "#a87438"], [.45, "#e2b67a"], [.62, "#a06a30"], [1, "#3e260d"]].forEach(([k, c]) => pg.addColorStop(k, c)); g.fillStyle = pg; g.beginPath(); g.roundRect ? g.roundRect(x - 2.5, y - 7, 5, b.h + 14, 1.6) : g.rect(x - 2.5, y - 7, 5, b.h + 14); g.fill();
    const rez = g.createLinearGradient(x - 3.4, 0, x + 3.4, 0); [[0, "#6d4e10"], [.35, "#ffe9a8"], [.6, "#d3a438"], [1, "#5f430c"]].forEach(([k, c]) => rez.addColorStop(k, c)); g.fillStyle = rez; [y - 7.5, y + b.h * .5 - 1.4, y + b.h + 4.2].forEach((yy) => g.fillRect(x - 3.2, yy, 6.4, 2.9));
    /* a kötélszem és a rúd aranygombja */
    g.strokeStyle = "#7d5a14"; g.lineWidth = 2.4; g.beginPath(); g.arc(kx, ky, 2.6, 0, 7); g.stroke(); g.strokeStyle = "#f3d98a"; g.lineWidth = 1.1; g.beginPath(); g.arc(kx - .3, ky - .3, 2.6, 0, 7); g.stroke();
    const kg = g.createRadialGradient(x - 1.7, y - 12, .4, x, y - 10.4, 5); [[0, "#fffbe2"], [.3, "#f5d67c"], [.7, "#b98a27"], [1, "#6d4e10"]].forEach(([k, c]) => kg.addColorStop(k, c)); g.fillStyle = kg; g.beginPath(); g.arc(x, y - 10.4, 4.6, 0, 7); g.fill(); csillag(x - 1.4, y - 12, 8, .35 + .35 * Math.sin(t * 2.6), .3, "255,240,190");
    g.globalAlpha = 1;
  }
  /* a zászlóról lefolyó felirat: a helyén marad, a lobogás hulláma rajta lassan lecsendesedik, cseppek peregnek le róla */
  function drawFlagText(t, r, whiteK, tunik) {   /* tunik: már csak elhalványul (alatta a lap saját felirata teljes) */
    const b = ban, X = Math.round(b.tx * dpr), px = Math.max(2, Math.round(b.w * dpr / 170));
    const f = (u) => Math.sin(u * 37.8 - t * 10) * 5 * (.2 + u * 1.2) * Math.exp(-r * 2.2 - u * .5) + Math.max(0, 1 - r * 3) * 2; g.save();
    if (whiteK < 1 && !tunik) { g.globalAlpha = 1 - whiteK; hullamKep(b.navy, X, b.ty * dpr, px, f, 0); }
    if (whiteK > 0) { g.globalAlpha = whiteK; hullamKep(b.white, X, b.ty * dpr, px, f, 0); }
    g.restore();
  }
