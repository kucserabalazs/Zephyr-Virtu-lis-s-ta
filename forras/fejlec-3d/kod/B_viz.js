  /* ------------------------------------------------------------ hab, permet, nyomvonal */
  const lerp = (a, b, k) => a + (b - a) * k;
  const CTA_D0 = .6, CTA_STEP = .65, CTA_DUR = 2.4, CTA_ST = [], CTA_RIP = [];   /* a bója-gombok kiemelkedése (a CSS-sel azonos ütem) */
  const SINK_STEP = .3, SINK_DUR = 1.5;   /* a bóják elsüllyedése újraindításkor (a CSS buoySink ütemével azonos) */
  /* gyűrűző hullám: fényes gerinc, alatta sötét völgy; felénk eső oldala erősebb */
  function gyuru(x, y, rx, ry, a, w) {
    if (a <= 0) return; g.lineWidth = w; g.strokeStyle = `rgba(8,40,72,${a * .5})`; g.beginPath(); g.ellipse(x, y + w * .9, rx, ry, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = `rgba(225,242,252,${a * .55})`; g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI, Math.PI * 2); g.stroke(); g.lineWidth = w * 1.35; g.strokeStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI); g.stroke();
  }
  let utDt = 1 / 60;   /* az utolsó képkocka hossza: a gyűrűk 120 képkockás kijelzőn is ugyanolyan gyorsak */
  function drawCtaRip() { for (let k = CTA_RIP.length - 1; k >= 0; k--) { const q = CTA_RIP[k]; q.age += utDt; if (q.age > 2.2) { CTA_RIP.splice(k, 1); continue; }
    g.save(); if (q.bh && g.roundRect) { g.beginPath(); g.rect(q.x - 600, q.y - 200, 1200, 400); g.roundRect(q.x - q.bw / 2, q.y + 2 - q.bh, q.bw, q.bh, q.bh / 2); g.clip("evenodd"); }   /* a gyűrű hátsó fele a bója mögött marad */
    for (let m = 0; m < 3; m++) { const a = q.age - m * .28; if (a <= 0) continue; const rx = q.w * .5 + a * 52 * q.sc; gyuru(q.x, q.y, rx, rx * .14, .7 * Math.max(0, 1 - a / 2.0) * (1 - m * .22), Math.max(.9, 1.3 * q.sc * (1 - a / 2.6))); } g.restore(); } }
  let foamFront = false;   /* a Zamárdi buborékai és fröccsei a logó (vitorlajel) ELŐTT látszanak (2026-12-09) */
  function foam(x, y, n, spread, vx, vy, life, size, col) {
    for (let k = 0; k < n; k++) parts.push({ fr: foamFront, x: x + (rand() - .5) * spread, y: y + (rand() - .5) * spread * .3, vx: vx + (rand() - .5) * 40, vy: vy - rand() * 60, a: 1, life: life * (.6 + rand() * .6), age: 0, r: size * (.34 + 1.15 * Math.pow(rand(), 1.8)), c: col || "255,255,255", grav: 160 });
  }
  /* vízpára: lassan szétterülő, áttetsző felhőcske */
  function para(x, y, vx, vy, life, r, a) { parts.push({ fr: foamFront, para: Math.floor(Math.random() * 4), rot: Math.random() * 7, x, y, vx, vy, life, age: 0, r, al: a, grav: 0 }); }
  /* arany szikra a leváló feliratnál */
  function szikra(x, y, vx, vy, life, r) { parts.push({ fr: foamFront, szikra: Math.random() * 7, x, y, vx, vy, life, age: 0, r, grav: 60 }); }
  /* csobbanás-korona (előre kiszámolt vízszimuláció 20 kockája) */
  const KORONA = [];
  function korona(x, y, w, fr, kes) { KORONA.push({ x, y, w, age: -(kes || 0), fr: !!fr, tuk: Math.random() < .5 }); }
  /* széles test (bója) körül: szabálytalan, összeérő vízfüggöny több, eltérő nagyságú koronából */
  function koronaSor(x0, x1, y, m, fr) { const n = Math.max(3, Math.round((x1 - x0) / (m * .62))); for (let i = 0; i < n; i++) korona(x0 + (x1 - x0) * (i + .5 + (Math.random() - .5) * .7) / n, y + (Math.random() - .5) * m * .05, m * (.62 + Math.random() * .75), fr, Math.random() * .16); }
  function koronak(dt, fr) {
    const q = LAP.csob, im = KEP.csob; for (let i = KORONA.length - 1; i >= 0; i--) {
      const c = KORONA[i]; if (c.fr !== !!fr) continue; c.age += dt; if (c.age < 0) continue; const f = c.age / 1.15 * q.n; if (f >= q.n - 1) { KORONA.splice(i, 1); continue; } if (!im) continue;
      const m = c.w / 38, w = 100 * m, h = w * q.h / q.w, i0 = Math.floor(f), al = g.globalAlpha * Math.min(1, .12 + f * .34); g.save(); g.translate(c.x, c.y); if (c.tuk) g.scale(-1, 1);
      const rajz = (j, a) => { g.globalAlpha = al * a; g.drawImage(im, (j % q.c) * (q.w + q.g), Math.floor(j / q.c) * (q.h + q.g), q.w, q.h, -w / 2, -h * .8, w, h); }; { const u = f - i0; rajz(i0, 1 - u * u); rajz(i0 + 1, 1 - (1 - u) * (1 - u)); } g.restore();
    }
  }
  function stepParts(dt, fr) {
    g.lineCap = "round";
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i]; if (!!q.fr !== !!fr) continue; q.age += dt; if (q.age > q.life) { parts.splice(i, 1); continue; }
      q.vy += q.grav * dt; q.x += q.vx * dt; q.y += q.vy * dt; const k = 1 - q.age / q.life;
      if (q.para != null) { q.vx *= 1 - 1.6 * dt; q.vy *= 1 - 1.6 * dt; const im = KEP.fust, r = q.r * (.55 + 1.25 * (1 - k)); if (im) { g.save(); g.globalAlpha = q.al * Math.sin(Math.PI * Math.min(1, k * 1.15)) * k; g.translate(q.x, q.y); g.rotate(q.rot); g.drawImage(im, q.para * 112, 0, 112, 112, -r, -r, 2 * r, 2 * r); g.restore(); } continue; }
      if (q.szikra != null) { csillag(q.x, q.y, q.r * (1.6 + 1.6 * Math.sin(q.age * 17 + q.szikra)), k * (.55 + .45 * Math.sin(q.age * 23 + q.szikra)), q.szikra + q.age * 2, "255,224,140"); continue; }
      /* vízcsepp: a mozgása irányába megnyúlik, a felső oldalán csillan */
      const v = Math.hypot(q.vx, q.vy) + .01, nx = q.vx / v, ny = q.vy / v, L = q.r * .9 + Math.min(6, v * .02), r = q.r * .66, hx = q.x - nx * L, hy = q.y - ny * L; g.fillStyle = `rgba(${q.c},${k * .62})`;
      g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(q.x - nx * r - ny * r, q.y - ny * r + nx * r, q.x - ny * r, q.y + nx * r); g.arc(q.x, q.y, r, Math.atan2(nx, -ny), Math.atan2(nx, -ny) - Math.PI, true); g.quadraticCurveTo(q.x - nx * r + ny * r, q.y - ny * r - nx * r, hx, hy); g.fill();
      if (r > .55) { g.fillStyle = `rgba(255,255,255,${k})`; g.beginPath(); g.arc(q.x - r * .3, q.y - r * .34, r * .42, 0, 7); g.fill(); }
    }
  }
  /* segédvásznak: csak akkorák, amekkora a kirajzolt csík (nem a teljes fejléc) */
  function seged(nev, w, h) {
    const c = seged[nev] || (seged[nev] = document.createElement("canvas")), pw = Math.ceil(w * dpr) + 1, ph = Math.ceil(h * dpr) + 1; if (c.width < pw || c.height < ph) { c.width = Math.max(c.width, pw); c.height = Math.max(c.height, ph); }
    const o = c.getContext("2d"); o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = "source-over"; o.clearRect(0, 0, pw + 1, ph + 1); o.setTransform(dpr, 0, 0, dpr, 0, 0); return o;
  }
  const rakd = (o, x, y, w, h) => g.drawImage(o.canvas, 0, 0, w * dpr, h * dpr, x, y, w, h);
  const hullam = (x, t, s) => Math.sin(x * .045 / s + t * 2.2) * 1.6 * s + Math.sin(x * .013 / s - t * 1.3) * 1.2 * s;      /* a vízfelszín vonala */
  /* a víz: valódi hullámspektrumból számolt, körbefutó vízfelület (32 kocka, 3,2 mp), a kockák átúsznak egymásba; egy csempe 300 × 34 egység */
  function vizCsempe(o, x0, x1, y, s, t, le) {
    const im = KEP.viz, n = 32, f = (t / 3.2 * n) % n, i0 = Math.floor(f), tw = 300 * s, th = 34 * s + (le ? le + 2 * s : 0), a = o.globalAlpha;
    [[i0, 1], [(i0 + 1) % n, f - i0]].forEach(([i, al]) => { if (al < .03) return; o.globalAlpha = a * al; for (let x = Math.floor(x0 / tw) * tw; x < x1; x += tw) o.drawImage(im, (i % 2) * 484 + 2, (i >> 1) * 58 + 1, 480, 56, x, y, tw + .5, th); }); o.globalAlpha = a;
  }
  /* csipkés habsáv; dx: a minta eltolása (a hab a vízhez képest áll) */
  function habSav(o, x0, x1, y, h, a, dx) { const im = KEP.hab; if (!im || a <= 0) return; const tw = h * 512 / 48, al = o.globalAlpha; o.globalAlpha = al * Math.min(1, a); for (let x = Math.floor((x0 - dx) / tw) * tw + dx; x < x1; x += tw) o.drawImage(im, 0, 0, 512, 48, x, y - h * .36, tw + .5, h); o.globalAlpha = al; }
  /* a hajó nyomvonala: a megtett út mentén a vízen maradó, szétterülő és elhaló hab, két oldalán a széttartó hullámgerinccel */
  const NYOM = {};
  function wake(id, x, y, dir, a, s, t) {
    const v = NYOM[id] || (NYOM[id] = []), u0 = v[v.length - 1], EL = 1.9; if (!u0 || Math.abs(x - u0.x) > 2.6 * s || Math.abs(y - u0.y) > 2 * s) v.push({ x, y, t, a }); while (v.length && (t - v[0].t > EL || v.length > 150)) v.shift();
    const im = KEP.hab; if (!im || v.length < 2) return; const al = g.globalAlpha;
    for (let i = 1; i < v.length; i++) {
      const p = v[i - 1], q = v[i], u = (t - q.t) / EL, kp = (z) => Math.round(z * dpr) / dpr, X = kp(Math.min(p.x, q.x)), w = kp(Math.max(p.x, q.x)) - X, h = (4.8 + 15 * u) * s, sw = Math.min(90, w / s * 3.6), sx = ((X / s * 3.6) % 420 + 420) % 420; if (w <= 0) continue;   /* képpontra igazított, hézag és átfedés nélküli szakaszok */
      g.globalAlpha = al * q.a * Math.pow(1 - u, 1.6) * .95; g.drawImage(im, sx, 0, sw, 48, X, q.y - h * .34, w, h);
    }
    g.globalAlpha = al; g.lineCap = "round";
    for (const sg of [1, -1]) for (let i = 4; i < v.length; i += 4) { const p = v[i - 4], q = v[i], u = (t - q.t) / EL, up = (t - p.t) / EL, f = (z) => sg > 0 ? (1.5 + 11 * z) * s : -(1 + 3.2 * z) * s; const e2 = .55 + .45 * Math.sin(q.x * .11 / s + sg) * Math.sin(q.x * .047 / s); g.strokeStyle = `rgba(255,255,255,${al * q.a * .5 * e2 * Math.pow(1 - u, 2.2)})`; g.lineWidth = Math.max(.7, 1.3 * s * (1 - u * .7) * e2); line(p.x, p.y + f(up), q.x, q.y + f(u)); }
    const e = v[v.length - 1]; if (Math.abs(x - e.x) > .5) { g.globalAlpha = al * a; g.drawImage(im, 0, 0, 30, 48, Math.min(x, e.x), y - 1.6 * s, Math.abs(x - e.x), 4.6 * s); g.globalAlpha = al; }
  }
  /* orrhullám: kétfelé bukó, tajtékos hullám a hajó orránál (x, y: az orr a vízvonalon) */
  function orrhullam(x, y, dir, a, s, t) {
    if (a <= .03) return; const A = a * (.85 + .15 * Math.sin(t * 9)); g.save(); g.translate(x, y); g.scale(dir * s, s);
    const q = g.createLinearGradient(4, 0, -34, 0); q.addColorStop(0, `rgba(255,255,255,${.95 * a})`); q.addColorStop(.3, `rgba(236,247,253,${.8 * a})`); q.addColorStop(1, "rgba(200,228,242,0)");
    g.fillStyle = q; g.beginPath(); g.moveTo(3.4, .9); g.bezierCurveTo(1, -2.6 * A, -4, -4.6 * A, -9, -3.0 * A); g.bezierCurveTo(-16, -1.2 * A, -24, -.2, -35, 1.1); g.bezierCurveTo(-22, 3.4, -8, 4.0, 3.4, .9); g.fill();
    g.strokeStyle = `rgba(28,92,130,${.4 * a})`; g.lineWidth = .5; g.beginPath(); g.moveTo(0, .4); g.bezierCurveTo(-5, -1.9 * A, -11, -1.0 * A, -22, 1.0); g.stroke();
    g.restore(); const al = g.globalAlpha; g.globalAlpha = al * a; if (KEP.hab) g.drawImage(KEP.hab, ((t * 90) % 400), 0, 100, 48, dir > 0 ? x - 26 * s : x - 3 * s, y - 2.6 * s, 29 * s, 6.4 * s); g.globalAlpha = al;
  }
