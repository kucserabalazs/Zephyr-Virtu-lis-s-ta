/* ======================================================================================================
   ZEPHYR APARTMANHÁZ – FELSZERELÉSI JEGYZÉK: A MOZGÓ RAJZOK ÉS A HANGOK
   Minden rajz a tétel jele alatt van (ugyanaz a jel, mint az adatok.js-ben).
   rajz(g, t, A): g = vászon, t = eltelt idő (mp), A = mozog-e; a színpad közepe 0,0, mérete ±150 × ±100.
   hang: [[mikor (mp), melyik hang], …] – a hangok neve a lap alján, a lejatszHang részben.
   ====================================================================================================== */
window.FELSZERELES_RAJZ = (() => {
  const BO = "#14202a";
  const k01 = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  function bP(g, d, fill, stroke, lw) { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (stroke !== 0) { g.strokeStyle = stroke || BO; g.lineWidth = lw || 2.5; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(p); } }
  function bR(g, x, y, w, h, r, fill, stroke, lw) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke !== 0) { g.strokeStyle = stroke || BO; g.lineWidth = lw || 2.5; g.stroke(); } }
  function bC(g, x, y, r, fill, stroke, lw) { g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke !== 0) { g.strokeStyle = stroke || BO; g.lineWidth = lw || 2.5; g.stroke(); } }
  function bE(g, x, y, rx, ry, fill, stroke, lw, rot) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot || 0, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke !== 0) { g.strokeStyle = stroke || BO; g.lineWidth = lw || 2.5; g.stroke(); } }
  function bL(g, pts, stroke, lw) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = stroke || BO; g.lineWidth = lw || 2.5; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); }
  function bT(g, txt, x, y, size, color, weight, align) { g.font = `${weight || 800} ${size}px Manrope, Arial, sans-serif`; g.textAlign = align || "center"; g.textBaseline = "middle"; g.fillStyle = color || BO; g.fillText(txt, x, y); }
  function chip(g, txt, x, y, a) {  /* darabszám-jelvény */
    if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); const s = .6 + .4 * Math.min(1, a); g.scale(s, s);
    g.font = "900 15px Manrope, Arial, sans-serif"; const w = g.measureText(txt).width + 18;
    bR(g, -w / 2, -12, w, 24, 12, "#f2b233", BO, 2); bT(g, txt, 0, 1, 15, BO, 900); g.restore();
  }
  function steam(g, x, y, t, n, h, a) { for (let k = 0; k < (n || 3); k++) { const q = ((t * .6 + k / (n || 3)) % 1); g.strokeStyle = `rgba(150,160,170,${(a == null ? .7 : a) * (1 - q)})`; g.lineWidth = 3; g.beginPath(); const xx = x + (k - 1) * 9; g.moveTo(xx, y - q * (h || 40)); g.bezierCurveTo(xx + 8, y - q * (h || 40) - 8, xx - 8, y - q * (h || 40) - 16, xx, y - q * (h || 40) - 24); g.stroke(); } }
  function sparkle(g, x, y, s, a) { g.save(); g.translate(x, y); g.globalAlpha = a == null ? 1 : a; g.fillStyle = "#fff59d"; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? s * .35 : s; const an = k * Math.PI / 4; g.lineTo(Math.cos(an) * r, Math.sin(an) * r); } g.closePath(); g.fill(); g.restore(); }
  function heart(g, x, y, s, col) { g.fillStyle = col || "#e91e63"; g.beginPath(); g.moveTo(x, y + s * .8); g.bezierCurveTo(x - s * 1.4, y - s * .2, x - s * .5, y - s * 1.2, x, y - s * .35); g.bezierCurveTo(x + s * .5, y - s * 1.2, x + s * 1.4, y - s * .2, x, y + s * .8); g.fill(); }
  function drip(g, x, y, t, col, n) { for (let k = 0; k < (n || 2); k++) { const q = ((t * 1.2 + k / (n || 2)) % 1); g.fillStyle = col || "rgba(100,181,246,.9)"; g.beginPath(); g.arc(x, y + q * 40, 3.2 * (1 - q * .3), 0, Math.PI * 2); g.fill(); } }
  function hand(g, x, y, s, rot) {  /* mutatóujj (érintéshez) */
    g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s || 1, s || 1);
    bP(g, "M0 0 C -4 0 -5 4 -5 8 L -5 26 C -11 22 -16 24 -14 30 L -2 46 C 2 52 8 54 16 54 L 22 54 C 30 54 34 48 34 40 L 34 26 C 34 20 26 20 26 24 C 26 18 18 18 18 22 C 18 16 10 16 10 20 L 5 20 L 5 8 C 5 4 4 0 0 0 Z", "#f6d1b1", BO, 2);
    g.restore();
  }
  function cup(g, x, y, col, s, steamT) { g.save(); g.translate(x, y); g.scale(s || 1, s || 1); bP(g, "M-18 -14 L18 -14 L15 14 Q14 18 10 18 L-10 18 Q-14 18 -15 14 Z", col || "#fff", BO, 2.5); bP(g, "M17 -6 C 28 -6 28 10 15 9", null, BO, 2.5); if (steamT != null) steam(g, 0, -20, steamT, 2, 30); g.restore(); }
  function bottle(g, x, y, body, label, s, h) { g.save(); g.translate(x, y); g.scale(s || 1, s || 1); const H = h || 60; bP(g, `M-11 0 L-11 ${-H * .55} Q-11 ${-H * .7} -4 ${-H * .8} L-4 ${-H} L4 ${-H} L4 ${-H * .8} Q11 ${-H * .7} 11 ${-H * .55} L11 0 Q11 4 7 4 L-7 4 Q-11 4 -11 0 Z`, body, BO, 2.5); if (label) bR(g, -11, -H * .45, 22, H * .28, 2, label, BO, 1.5); g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(-8, -H * .62, 3, H * .55); g.restore(); }
  function plate(g, x, y, rx, ry, col, deep) { bE(g, x, y, rx, ry, col || "#fff", BO, 2.5); bE(g, x, y - (deep ? 2 : 0), rx * .62, ry * .62, deep ? "#eef3f7" : "rgba(0,0,0,0)", "rgba(20,32,42,.35)", 1.5); }
  function flame(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const f = 1 + Math.sin(t * 20) * .08; bP(g, `M0 0 C -8 0 -10 -8 -6 -14 C -4 -10 -2 -10 -2 -12 C -3 -18 0 -22 2 ${-26 * f} C 4 -20 10 -16 8 -6 C 7 -2 4 0 0 0 Z`, "#ff9800", 0); bP(g, "M0 0 C -4 0 -5 -5 -2 -9 C 0 -6 2 -8 2 -10 C 5 -6 5 -1 0 0 Z", "#ffeb3b", 0); g.restore(); }
  function phone(g, x, y, s, screen) { g.save(); g.translate(x, y); g.scale(s || 1, s || 1); bR(g, -14, -26, 28, 52, 5, "#263238", BO, 2); bR(g, -11, -21, 22, 40, 2, screen || "#90caf9", 0); bC(g, 0, 22.5, 1.6, "#90a4ae", 0); g.restore(); }
  function battery(g, x, y, lvl, s) { g.save(); g.translate(x, y); g.scale(s || 1, s || 1); bR(g, -14, -7, 26, 14, 3, "#fff", BO, 2); bR(g, 12, -3, 3, 6, 1, BO, 0); bR(g, -12, -5, 22 * lvl, 10, 2, lvl > .8 ? "#43a047" : lvl > .3 ? "#fbc02d" : "#e53935", 0); g.restore(); }
  const jar = (g, x, y, col, lab, cnt) => { bR(g, x - 26, y - 34, 52, 72, 8, "rgba(255,255,255,.6)", BO, 2.5); bR(g, x - 28, y - 46, 56, 14, 4, col, BO, 2); bR(g, x - 22, y - 10, 44, 46, 5, cnt, 0); bR(g, x - 20, y - 26, 40, 16, 3, "#fff", BO, 1.2); bT(g, lab, x, y - 18, 8, BO, 900); };
  const RAJZ = {
    cutlery: { hang: [[0.2,"pop"],[1.4,"chime"]],
      rajz(g, t, A) {
      const draw = (k, x, y, rot, s) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
        if (k === 0) { bE(g, 0, -34, 9, 13, "#cfd8dc", BO, 2.5); bP(g, "M-2.5 -21 L-3 40 Q0 44 3 40 L2.5 -21", "#cfd8dc", BO, 2.5); }
        else if (k === 1) { bP(g, "M-4 40 L-4 -4 L4 -4 L4 40 Q0 44 -4 40 Z", "#5d4037", BO, 2.5); bP(g, "M-4 -4 L-4 -46 Q8 -40 6 -4 Z", "#eceff1", BO, 2.5); }
        else { bP(g, "M-3 40 L-3 -14 L3 -14 L3 40 Q0 44 -3 40 Z", "#cfd8dc", BO, 2.5); bP(g, "M-9 -14 L-9 -44 M-3 -14 L-3 -44 M3 -14 L3 -44 M9 -14 L9 -44 M-9 -24 Q0 -10 9 -24", null, BO, 2.5); bP(g, "M-10 -26 Q-10 -12 0 -12 Q10 -12 10 -26", null, BO, 2.5); }
        g.restore(); };
      if (!A) { draw(0, -22, 4, -.25, .9); draw(1, 0, 0, 0, .9); draw(2, 22, 4, .25, .9); return; }
      const up = k01(t, .2, 1);
      if (t < 1.6) { [0, 1, 2].forEach((k) => draw(k, (k - 1) * (22 + 40 * up), 4 - 40 * up + Math.sin(t * 6 + k) * 3 * up, (k - 1) * .25 * (1 - up), .9 + .1 * up)); return; }
      [0, 1, 2].forEach((k) => { for (let i = 0; i < 6; i++) { const q = k01(t, 1.6 + i * .1 + k * .05, 1.9 + i * .1 + k * .05); if (q <= 0) continue; g.save(); g.globalAlpha = q; draw(k, -120 + k * 95 + i * 11, 2 - 10 * (1 - q), 0, .62); g.restore(); } chip(g, "6 db", -92 + k * 95, 72, k01(t, 2.3 + k * .15, 2.6 + k * .15)); });
    } },
    smallcut: { hang: [[0.4,"stir"]],
      rajz(g, t, A) {
      if (A) { cup(g, -30, 30, "#fff", 1.6, t); g.save(); g.translate(-30 + Math.sin(t * 6) * 10, -4); g.rotate(.4 + Math.sin(t * 6) * .1); bE(g, 0, 26, 6, 8, "#cfd8dc", BO, 2); bP(g, "M-1.5 18 L-2 -30 L2 -30 L1.5 18", "#cfd8dc", BO, 2); g.restore();
        bR(g, 30, 40, 80, 8, 4, "#fff", BO, 2); g.save(); g.translate(60, 20); g.rotate(-.3); bP(g, "M-2 30 L-2 -6 L2 -6 L2 30 Z M-6 -6 L-6 -22 M-2 -6 L-2 -22 M2 -6 L2 -22 M6 -6 L6 -22 M-7 -12 Q0 -2 7 -12", "#cfd8dc", BO, 2); g.restore(); bP(g, "M40 34 Q60 20 80 34 Z", "#8d6e63", BO, 2); return; }
      g.save(); g.translate(-14, 0); g.rotate(-.2); bE(g, 0, -26, 8, 10, "#cfd8dc", BO, 2.5); bP(g, "M-2 -16 L-2 36 L2 36 L2 -16", "#cfd8dc", BO, 2.5); g.restore();
      g.save(); g.translate(14, 0); g.rotate(.2); bP(g, "M-2 36 L-2 -10 L2 -10 L2 36 Z M-7 -10 L-7 -32 M-2 -10 L-2 -32 M2 -10 L2 -32 M7 -10 L7 -32 M-8 -18 Q0 -4 8 -18", "#cfd8dc", BO, 2.5); g.restore();
    } },
    plates: { hang: [[0.4,"clink"],[1.1,"clink"],[1.8,"clink"]],
      rajz(g, t, A) {
      if (!A) { plate(g, 0, 22, 54, 15); plate(g, 0, 6, 44, 12, "#e3f2fd", true); plate(g, 0, -8, 32, 9, "#fff8e1"); return; }
      [["Lapos", 46, 12, "#fff", false], ["Mély", 40, 12, "#e3f2fd", true], ["Kis", 30, 9, "#fff8e1", false]].forEach(([nm, rx, ry, col, deep], k) => {
        const x = -95 + k * 95;
        for (let i = 0; i < 6; i++) { const q = k01(t, .3 + k * .7 + i * .09, .55 + k * .7 + i * .09); if (q <= 0) continue; plate(g, x, 40 - i * 7 - (1 - q) * 30, rx, ry, col, deep); }
        bT(g, nm, x, 70, 14, BO, 800); chip(g, "6 db", x, -40, k01(t, 1 + k * .7, 1.3 + k * .7));
      });
    } },
    glasses: { hang: [[0.3,"clink"],[1,"clink"],[1.7,"clink"],[2.4,"pop"]],
      rajz(g, t, A) {
      const water = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); bP(g, "M-12 -20 L12 -20 L9 20 L-9 20 Z", "rgba(187,222,251,.55)", BO, 2); bP(g, "M-10 -4 L10 -4 L9 20 L-9 20 Z", "rgba(100,181,246,.55)", 0); g.restore(); };
      const flute = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); bP(g, "M-7 -28 L7 -28 L4 2 Q0 6 -4 2 Z", "rgba(255,236,179,.75)", BO, 2); bL(g, [[0, 4], [0, 20]], BO, 2); bL(g, [[-8, 21], [8, 21]], BO, 2.5); for (let k = 0; k < 3; k++) bC(g, -1 + k, -6 - k * 7, 1.2, "#fff", 0); g.restore(); };
      const gmug = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); bR(g, -11, -16, 22, 34, 3, "rgba(187,222,251,.5)", BO, 2); bP(g, "M11 -8 C 20 -8 20 8 11 8", null, BO, 2); bR(g, -9, -2, 18, 18, 2, "rgba(121,85,72,.55)", 0); g.restore(); };
      const cmug = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); bR(g, -11, -14, 22, 30, 4, "#fff", BO, 2); bP(g, "M11 -6 C 20 -6 20 8 11 8", null, BO, 2); bR(g, -11, -4, 22, 5, 0, "#1f5fa8", 0); g.restore(); };
      if (!A) { water(-36, 8, 1.2); flute(-6, 6, 1.1); gmug(22, 10, 1.1); cmug(48, 12, 1.1); return; }
      const rows = [[water, 5, -75, "5 vizes"], [flute, 5, -25, "5 pezsgős"], [gmug, 5, 25, "5 üvegbögre"], [cmug, 4, 75, "4 kávés"]];
      rows.forEach(([fn, n, yy], r) => { for (let i = 0; i < n; i++) { const q = k01(t, .3 + r * .7 + i * .08, .6 + r * .7 + i * .08); if (q <= 0) continue; g.save(); g.globalAlpha = q; fn(-125 + i * 30, yy - 8 * (1 - q), .8); g.restore(); } chip(g, rows[r][3], 85, yy, k01(t, .6 + r * .7, .9 + r * .7)); });
    } },
    pot: { hang: [[1,"boil"]],
      rajz(g, t, A) {
      const b = A ? k01(t, .4, 1.4) : 0, rattle = A && t > 1.4 ? Math.sin(t * 40) * 2 : 0;
      if (A) { bR(g, -70, 50, 140, 12, 3, "#455a64", BO, 2); for (let k = 0; k < 7; k++) flame(g, -48 + k * 16, 50, .9, t + k); }
      bR(g, -54, -10, 108, 58, 8, "#b0bec5", BO, 2.5); bR(g, -74, 2, 22, 8, 4, BO, 0); bR(g, 52, 2, 22, 8, 4, BO, 0);
      g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(-46, -2, 8, 44);
      if (b > 0) for (let k = 0; k < 6; k++) { const q = ((t * 1.5 + k / 6) % 1); bC(g, -36 + k * 14, -12 - q * 8, 4 * b, "rgba(255,255,255,.9)", 0); }
      g.save(); g.translate(rattle, -12 - Math.abs(rattle)); bP(g, "M-56 0 Q0 -22 56 0 Z", "#cfd8dc", BO, 2.5); bR(g, -9, -18, 18, 8, 4, BO, 0); g.restore();
      if (b > 0) steam(g, 0, -30, t, 3, 50);
    } },
    pan: { hang: [[0.6,"sizzle"]],
      rajz(g, t, A) {
      bE(g, -10, 20, 70, 22, "#37474f", BO, 2.5); bE(g, -10, 16, 58, 16, "#263238", 0); bR(g, 58, 12, 70, 12, 6, "#5d4037", BO, 2.5);
      if (A) { const e = k01(t, .3, .7); g.save(); g.translate(-12, 16 - (1 - e) * 60); bP(g, "M-30 0 C -34 -14 -10 -16 0 -12 C 14 -18 32 -10 28 2 C 24 14 -26 14 -30 0 Z", "#fff", "#e0e0e0", 1.5); bC(g, 0, -2, 10, "#ffb300", "#ef8f00", 1.5); bC(g, -3, -5, 3, "rgba(255,255,255,.7)", 0); g.restore();
        if (t > .7) { for (let k = 0; k < 6; k++) { const q = ((t * 2 + k / 6) % 1); bC(g, -50 + k * 18, 6 - q * 26, 1.8, `rgba(255,214,0,${1 - q})`, 0); } steam(g, -10, -4, t, 3, 40, .45); } }
    } },
    crepe: { hang: [[1,"whoosh"],[1.7,"pop"]],
      rajz(g, t, A) {
      const fl = A ? k01(t, .9, 1.7) : 0;
      g.save(); g.rotate(A && t > .7 && t < 1.1 ? -.15 : 0);
      bE(g, -10, 22, 68, 14, "#263238", BO, 2.5); bR(g, 56, 16, 66, 10, 5, "#5d4037", BO, 2.5);
      g.restore();
      g.save(); g.translate(-10, 18 - Math.sin(fl * Math.PI) * 80); g.rotate(fl * Math.PI * 2); g.scale(1, A ? Math.cos(fl * Math.PI * 2) * .9 + .1 : 1);
      bE(g, 0, 0, 52, 11, fl > .25 && fl < .75 ? "#d7a86e" : "#f6d38c", "#c49a52", 2); for (let k = 0; k < 6; k++) bC(g, -30 + k * 12, (k % 2) * 3 - 1, 2.5, "rgba(160,110,40,.5)", 0);
      g.restore();
      if (A && fl >= 1) bT(g, "Hopp!", 0, -70, 20, "#c2185b", 900);
    } },
    colander: { hang: [[0.3,"pour"]],
      rajz(g, t, A) {
      bP(g, "M-60 -20 L60 -20 Q56 40 0 44 Q-56 40 -60 -20 Z", "#ffb74d", BO, 2.5); bR(g, -78, -26, 20, 8, 4, "#ffb74d", BO, 2); bR(g, 58, -26, 20, 8, 4, "#ffb74d", BO, 2);
      for (let r = 0; r < 3; r++) for (let k = -4; k <= 4; k++) bC(g, k * 11 * (1 - r * .12), 2 + r * 12, 2.4, "#6d4c41", 0);
      if (A) { const p = k01(t, .2, .8); for (let k = 0; k < 14; k++) { const x = -40 + (k * 13) % 80, y = -60 + p * 50 + (k % 3) * 6; g.strokeStyle = "#fff176"; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 10, y - 10, x + 20, y + 10, x + 28, y); g.stroke(); }
        for (let k = 0; k < 9; k++) drip(g, -32 + k * 8, 44, t + k * .13, "rgba(100,181,246,.9)", 1); steam(g, 0, -40, t, 3, 40, .5); }
      else for (let k = 0; k < 6; k++) { g.strokeStyle = "#fbc02d"; g.lineWidth = 4; g.beginPath(); g.moveTo(-30 + k * 10, -24); g.bezierCurveTo(-24 + k * 10, -34, -16 + k * 10, -18, -10 + k * 10, -26); g.stroke(); }
    } },
    grater: { hang: [[0.3,"grate"],[0.9,"grate"],[1.5,"grate"]],
      rajz(g, t, A) {
      bP(g, "M-30 50 L-22 -40 L22 -40 L30 50 Z", "#cfd8dc", BO, 2.5); bR(g, -14, -58, 28, 18, 8, null, BO, 3);
      for (let r = 0; r < 7; r++) for (let k = 0; k < 4; k++) bE(g, -16 + k * 10 + r % 2 * 4, -28 + r * 11, 2.8, 1.4, BO, 0);
      if (A) { const y = -20 + Math.abs(Math.sin(t * Math.PI / .6)) * 50, cs = Math.max(.3, 1 - t / 4); g.save(); g.translate(48, y); bP(g, `M-12 ${-30 * cs} L28 ${-30 * cs} L28 ${30 * cs} L-12 ${30 * cs} Z`, "#ffd54f", BO, 2); for (let k = 0; k < 3; k++) bC(g, k * 8, -8 + k * 9, 3, "#ffb300", 0); g.restore();
        for (let k = 0; k < Math.min(30, t * 10); k++) { const xx = 40 + (k * 7) % 40 - 10, yy = 52 - (k % 5) * 3; g.strokeStyle = "#fbc02d"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + 3, yy - 5, xx + 7, yy - 1); g.stroke(); } }
    } },
    opener: { hang: [[1.25,"pop"],[1.35,"fizz"]],
      rajz(g, t, A) {
      const tilt = A ? (t < .5 ? 0 : t < 1.25 ? -k01(t, .5, 1.25) * .5 : 0) : 0, capT = A ? Math.max(0, t - 1.25) : 0;
      if (A || 1) { bottle(g, A ? -10 : 18, 70, "#6d4c41", "#ffd54f", A ? 1.4 : 1, 80);
        if (capT <= 0) bR(g, (A ? -10 : 18) - 7, 70 - 80 * (A ? 1.4 : 1) - 5, 14, 6, 2, "#ffc107", BO, 2);
        else { const cx = -10 + capT * 90, cy = 70 - 112 - 5 - capT * 120 + capT * capT * 160; g.save(); g.translate(cx, cy); g.rotate(capT * 12); bR(g, -7, -3, 14, 6, 2, "#ffc107", BO, 2); g.restore();
          for (let k = 0; k < 8; k++) { const q = ((capT * .9 + k / 8) % 1); bC(g, -10 + Math.sin(k * 3) * 6 * q, 70 - 112 - q * 34, 4 * (1 - q) + 1, "rgba(255,255,255,.95)", 0); } } }
      g.save(); g.translate(A ? 6 : -14, A ? -48 : -8); g.rotate((A ? -.9 : -.6) + tilt);
      bR(g, -6, -8, 66, 16, 8, "#b0bec5", BO, 2.5); bC(g, 4, 0, 6, "#eceff1", BO, 2); bR(g, 34, -8, 26, 16, 8, "#1f5fa8", BO, 2);
      g.restore();
    } },
    corkscrew: { hang: [[2.4,"cork"]],
      rajz(g, t, A) {
      if (!A) { g.translate(0, 20); g.scale(.72, .72); }
      const scr = A ? k01(t, .2, 1.3) : 1, wing = A ? k01(t, 1.3, 2.2) : .3, pull = A ? k01(t, 2.2, 2.8) : 0;
      bottle(g, 0, 90, "#4a148c", "#f3e5f5", 1.5, 90);
      const top = 90 - 135, cork = top - 2 - pull * 46;
      bR(g, -6, cork - 2, 12, 22, 2, "#d7a86e", BO, 2);
      g.save(); g.translate(0, cork - 30 - (1 - scr) * 20);
      bR(g, -9, -10, 18, 40, 4, "#90a4ae", BO, 2.5);
      for (let k = 0; k < 6; k++) bL(g, [[-6, 32 + k * 4 + ((t * 20) % 4) * (A && scr < 1 ? 1 : 0)], [6, 34 + k * 4]], "#78909c", 2);
      [-1, 1].forEach((s) => { const a = (-.4 - wing * 1.1) * s; g.save(); g.translate(s * 9, 6); g.rotate(-a + (s > 0 ? 0 : 0)); bR(g, s > 0 ? 0 : -34, -4, 34, 8, 4, "#b0bec5", BO, 2); g.restore(); });
      bR(g, -16, -22, 32, 10, 5, "#b0bec5", BO, 2); bR(g, -3, -14, 6, 6, 1, "#78909c", 0);
      g.restore();
      if (pull >= 1) bT(g, "POP!", 40, cork - 10, 20, "#c2185b", 900);
    } },
    canopener: { hang: [[0.3,"crank"],[2.6,"pop"]],
      rajz(g, t, A) {
      const rot = A ? Math.min(1, t / 2.4) : 0, lift = A ? k01(t, 2.5, 3) : 0;
      bR(g, -40, -20, 80, 70, 4, "#cfd8dc", BO, 2.5); bR(g, -40, 0, 80, 34, 0, "#e53935", 0); bT(g, "KUKORICA", 0, 17, 11, "#fff", 900); bR(g, -40, -20, 80, 70, 4, null, BO, 2.5);
      bE(g, 0, -20, 40, 9, "#eceff1", BO, 2.5);
      if (lift > 0) { for (let k = 0; k < 9; k++) bC(g, -28 + k * 7, -22 - (k % 3), 4, "#fdd835", "#c49000", 1); g.save(); g.translate(30, -24 - lift * 30); g.rotate(-lift * .9); bE(g, -30, 0, 40, 9, "#eceff1", BO, 2.5); g.restore(); }
      else if (A) { g.strokeStyle = "rgba(20,32,42,.6)"; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -20, 36, 7, 0, Math.PI * .5, Math.PI * .5 + rot * Math.PI * 2); g.stroke(); }
      const an = Math.PI * .5 + rot * Math.PI * 2, ox = Math.cos(an) * 40, oy = -20 + Math.sin(an) * 9;
      if (lift < 1) { g.save(); g.translate(ox, oy - 6); g.rotate(-.3);
        bR(g, -6, -8, 12, 14, 3, "#455a64", BO, 2); bR(g, -4, -48, 8, 42, 3, "#1f5fa8", BO, 2);
        g.save(); g.translate(0, -2); g.rotate(A ? t * 9 : 0); bR(g, -3, -3, 26, 6, 3, "#90a4ae", BO, 1.5); bC(g, 22, 0, 5, "#1f5fa8", BO, 1.5); g.restore();
        g.restore(); }
    } },
    scissors: { hang: [[0.3,"snip"],[0.85,"snip"],[1.4,"snip"],[1.95,"snip"]],
      rajz(g, t, A) {
      const x = A ? -110 + Math.min(1, t / 2.4) * 180 : 0, open = A ? Math.abs(Math.sin(t * Math.PI / .55)) * .45 : .3;
      if (A) { const cut = Math.max(-120, Math.min(120, x + 20)); if (cut > -120) { bR(g, -120, 20, cut + 120, 28, 0, "#fff8e1", "#bcaaa4", 1.5); bR(g, -120, 52, cut + 120, 28, 0, "#fff8e1", "#bcaaa4", 1.5); } bR(g, cut, 20, 120 - cut, 60, 0, "#fff8e1", "#bcaaa4", 1.5);
        g.strokeStyle = "rgba(0,0,0,.25)"; g.setLineDash([5, 5]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(cut, 50); g.lineTo(120, 50); g.stroke(); g.setLineDash([]); }
      g.save(); g.translate(x, A ? 50 : 0); g.scale(A ? 1 : 1.1, A ? 1 : 1.1);
      [-1, 1].forEach((s) => { g.save(); g.rotate(s * open); bP(g, `M0 0 L56 ${-s * 3} L0 ${s * 5} Z`, "#cfd8dc", BO, 2.2); bP(g, `M0 0 L-16 ${s * 10}`, null, BO, 3); bE(g, -26, s * 16, 12, 8, s > 0 ? "#e53935" : "#e53935", BO, 2.5, s * .3); bE(g, -26, s * 16, 6, 3.5, A ? "#fff8e1" : "#fff", 0, 0, s * .3); g.restore(); });
      bC(g, 0, 0, 3, "#455a64", BO, 1.5);
      g.restore();
    } },
    kidset: { hang: [[0.3,"giggle"]],
      rajz(g, t, A) {
      const b = A ? Math.abs(Math.sin(t * 5)) * 6 : 0;
      plate(g, -20, 30, 50, 15, "#81d4fa"); bC(g, -32, 26, 3, BO, 0); bC(g, -10, 26, 3, BO, 0); bP(g, "M-34 33 Q-21 42 -8 33", null, BO, 2.5);
      g.save(); g.translate(48, 10 - b); bP(g, "M-14 -24 L14 -24 L11 22 L-11 22 Z", "#ffb74d", BO, 2.5); bC(g, 0, -4, 5, "#fff", BO, 1.5); g.restore();
      g.save(); g.translate(-70, 4); g.rotate(-.3 + (A ? Math.sin(t * 4) * .2 : 0)); bE(g, 0, -24, 7, 9, "#aed581", BO, 2); bP(g, "M-3 -15 L-3 30 L3 30 L3 -15", "#aed581", BO, 2); g.restore();
      if (A) { heart(g, -60, -50 - (t % 1.5) * 10, 7, "#f06292"); sparkle(g, 70, -40, 8, .5 + .5 * Math.sin(t * 6)); }
    } },
    microwave: { hang: [[2.6,"ding"]],
      rajz(g, t, A) {
      bR(g, -78, -42, 156, 84, 8, "#eceff1", BO, 2.5); bR(g, -68, -32, 100, 64, 4, A && t < 2.6 ? "#fff3c4" : "#37474f", BO, 2);
      if (A) { const a = t * 2.2; g.save(); g.translate(-18, 18); bE(g, 0, 6, 34, 6, "rgba(255,255,255,.6)", BO, 1.5); g.translate(Math.sin(a) * 6, 0); bP(g, "M-16 0 L16 0 L12 -14 L-12 -14 Z", "#ef5350", BO, 2); g.restore(); if (t > 1) steam(g, -18, -6, t, 2, 20, .5); }
      bR(g, 40, -32, 30, 64, 3, "#cfd8dc", BO, 1.5); bR(g, 44, -26, 22, 10, 2, "#102027", 0);
      bT(g, A ? (t < 2.6 ? "0:0" + Math.max(0, 3 - Math.floor(t)) : "KÉSZ") : "1:30", 55, -21, 7, "#76ff03", 800);
      for (let k = 0; k < 3; k++) bC(g, 55, -2 + k * 11, 3.5, "#90a4ae", BO, 1);
      if (A && t > 2.6) { bT(g, "Ding!", 0, -60, 20, "#c2185b", 900); sparkle(g, 64, -50, 9, .8); }
    } },
    coffee: { hang: [[0.5,"brew"]],
      rajz(g, t, A) {
      bR(g, -48, -66, 96, 22, 6, "#37474f", BO, 2.5); bR(g, -48, -44, 26, 100, 4, "#37474f", BO, 2.5); bR(g, -56, 56, 112, 12, 4, "#263238", BO, 2.5);
      bP(g, "M-16 -44 L40 -44 L32 -30 L-8 -30 Z", "#546e7a", BO, 2);
      bP(g, "M-16 4 L40 4 L38 50 Q38 56 30 56 L-6 56 Q-14 56 -14 50 Z", "rgba(187,222,251,.45)", BO, 2.5); bP(g, "M40 12 C 52 12 52 40 38 40", null, BO, 2.5);
      const lvl = A ? Math.min(1, t / 4) : .55; bR(g, -13, 54 - 44 * lvl, 50, 44 * lvl, 2, "#5d4037", 0);
      if (A && t < 4) for (let k = 0; k < 3; k++) { const q = ((t * 2 + k / 3) % 1); bC(g, 12, -28 + q * (82 - 44 * lvl), 2.4, "#6d4c41", 0); }
      bC(g, -35, -10, 3, A ? "#ff1744" : "#7f0000", 0);
      if (A) steam(g, 12, 0, t, 3, 30, .6);
    } },
    kettle: { hang: [[0.2,"boil"],[2.8,"click"]],
      rajz(g, t, A) {
      bR(g, -50, 56, 100, 10, 4, "#455a64", BO, 2);
      bP(g, "M-38 54 L-30 -30 Q0 -44 30 -30 L38 54 Z", "#eceff1", BO, 2.5); bP(g, "M30 -20 C 62 -20 62 40 36 44", null, BO, 4); bP(g, "M-32 -18 L-58 -36 L-54 -26 L-36 -6", "#eceff1", BO, 2.5);
      bR(g, -10, -42, 20, 8, 3, "#455a64", BO, 2); bR(g, -24, -4, 10, 46, 3, "rgba(144,202,249,.7)", BO, 1.5);
      const on = A && t < 2.8; bC(g, 46, 46, 3.5, on ? "#29b6f6" : "#546e7a", 0);
      if (A) { for (let k = 0; k < 4; k++) { const q = ((t * 1.6 + k / 4) % 1); bC(g, -19, 40 - q * 40, 2 * Math.min(1, t), "rgba(255,255,255,.9)", 0); } steam(g, -56, -40, t, 3, 50, Math.min(1, t / 1.5)); }
    } },
    toaster: { hang: [[2.2,"toast"]],
      rajz(g, t, A) {
      const up = A ? (t < .6 ? 1 - k01(t, 0, .6) : t < 2.2 ? 0 : Math.sin(Math.min(1, (t - 2.2) / .35) * Math.PI) * 1.1 + Math.min(1, (t - 2.2) / .35) * .4) : .35;
      const brown = A ? Math.min(1, t / 2.2) : .5;
      [-18, 18].forEach((x) => { g.save(); g.translate(x, -30 - up * 40); bP(g, "M-14 20 L-14 -12 Q-14 -24 0 -24 Q14 -24 14 -12 L14 20 Z", `rgb(${Math.round(250 - 70 * brown)},${Math.round(215 - 100 * brown)},${Math.round(150 - 90 * brown)})`, "#8d6e63", 2); g.restore(); });
      bR(g, -54, -32, 108, 80, 18, "#ef5350", BO, 2.5); bR(g, -32, -34, 22, 6, 2, BO, 0); bR(g, 10, -34, 22, 6, 2, BO, 0); bR(g, 54, -8, 8, A && t < 2.2 ? 30 : 12, 2, "#455a64", BO, 1.5);
      g.fillStyle = "rgba(255,255,255,.3)"; g.fillRect(-46, -24, 10, 60);
      if (A && t < 2.2) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,120,40,.25)"; g.fillRect(-40, -40, 80, 12); g.restore(); }
    } },
    hob: { hang: [[0.3,"click"]],
      rajz(g, t, A) {
      bR(g, -84, -40, 168, 80, 6, "#cfd8dc", BO, 2.5);
      [-40, 40].forEach((x, i) => { const glow = A ? k01(t, .3 + i * .8, 1.3 + i * .8) : 0; bC(g, x, -2, 26, `rgb(${Math.round(55 + 200 * glow)},${Math.round(71 - 30 * glow)},${Math.round(79 - 60 * glow)})`, BO, 2.5); for (let r = 0; r < 3; r++) bC(g, x, -2, 8 + r * 6, null, `rgba(0,0,0,${.3 - glow * .2})`, 1.2); if (glow > .5) steam(g, x, -32, t, 2, 24, .35 * glow); });
      [-60, 60].forEach((x, i) => { g.save(); g.translate(x, 30); bC(g, 0, 0, 7, "#eceff1", BO, 2); g.rotate(A ? k01(t, .3 + i * .8, .8 + i * .8) * 2.4 : 0); bL(g, [[0, 0], [0, -6]], BO, 2); g.restore(); });
    } },
    fridgefreezer: { hang: [[0.3,"door"]],
      rajz(g, t, A) {
      const o = A ? k01(t, .3, 1.1) : 0;
      bR(g, -40, -76, 80, 152, 8, "#fafafa", BO, 2.5); bL(g, [[-40, -30], [40, -30]], BO, 2);
      if (o > 0) { bR(g, -36, -26, 72, 98, 3, "#e3f2fd", 0); [0, 30].forEach((y) => bL(g, [[-36, y], [36, y]], "#90caf9", 2)); bottle(g, -22, -2, "#2e7d32", "#ffd54f", .5, 40); bR(g, -2, -18, 16, 16, 2, "#fff", BO, 1.2); bR(g, 16, 14, 16, 16, 3, "#ef5350", BO, 1.2); bE(g, -16, 26, 10, 4, "#ffcc80", BO, 1.2); for (let k = 0; k < 5; k++) { const q = ((t + k / 5) % 1); bC(g, -30 + k * 14, -20 + q * 60, 3, `rgba(225,245,255,${.6 * (1 - q)})`, 0); } }
      g.save(); g.translate(-40, 0); g.scale(Math.cos(o * 1.9), 1); bR(g, 0, -26, 80, 102, 6, "#ffffff", BO, 2.5); bR(g, 8, -18, 4, 24, 2, BO, 0); g.restore();
      bR(g, -32, -66, 4, 22, 2, BO, 0);
      if (A) { bC(g, 60, -60, 12, "rgba(225,245,255,.9)", "#90caf9", 1.5); bT(g, "❄", 60, -60, 16, "#1e88e5", 900); bR(g, 52, -30, 16, 16, 3, "rgba(178,235,242,.8)", "#4dd0e1", 1.5); }
    } },
    washer: { hang: [[0.3,"wash"]],
      rajz(g, t, A) {
      bR(g, -54, -64, 108, 128, 8, "#fafafa", BO, 2.5); bR(g, -54, -64, 108, 22, 8, "#eceff1", BO, 2); bC(g, 32, -53, 6, "#90a4ae", BO, 1.5); bR(g, -44, -58, 34, 10, 2, "#cfd8dc", BO, 1);
      bC(g, 0, 14, 38, "#b0bec5", BO, 2.5); bC(g, 0, 14, 30, "#90caf9", BO, 2);
      g.save(); g.beginPath(); g.arc(0, 14, 29, 0, Math.PI * 2); g.clip();
      if (A) { const a = t * 6; g.translate(0, 14); g.rotate(a); [["#e53935", 0], ["#fdd835", 2], ["#1e88e5", 4]].forEach(([c, o]) => bR(g, Math.cos(o) * 12 - 9, Math.sin(o) * 12 - 6, 18, 12, 4, c, 0)); g.rotate(-a); for (let k = 0; k < 6; k++) bC(g, Math.sin(k * 2 + t * 3) * 18, 20 - ((t * 25 + k * 9) % 40), 3, "rgba(255,255,255,.85)", 0); g.translate(0, -14); }
      g.restore();
      g.fillStyle = "rgba(255,255,255,.5)"; g.beginPath(); g.ellipse(-12, 2, 8, 14, -.5, 0, Math.PI * 2); g.fill();
      if (A) g.translate(Math.sin(t * 40) * 1, 0);
    } },
    pods: { hang: [[0.5,"pop"]],
      rajz(g, t, A) {
      const pod = (x, y, s, r) => { g.save(); g.translate(x, y); g.rotate(r || 0); g.scale(s, s); bP(g, "M-18 -14 Q0 -26 18 -14 L18 12 Q0 22 -18 12 Z", "rgba(100,181,246,.85)", BO, 2); bP(g, "M-16 -4 Q0 -14 16 -4 L16 10 Q0 20 -16 10 Z", "rgba(76,175,80,.85)", 0); bC(g, 8, -6, 5, "rgba(255,255,255,.5)", 0); g.restore(); };
      if (!A) { pod(-16, 6, 1.4, -.2); pod(20, -2, 1.2, .3); return; }
      bC(g, 50, 30, 36, "#b0bec5", BO, 2.5); bC(g, 50, 30, 28, "#90caf9", BO, 2);
      const q = k01(t, .2, 1.1); pod(-70 + q * 120, -40 + q * 70 - Math.sin(q * Math.PI) * 50, 1.2, q * 4);
      if (t > 1.1) for (let k = 0; k < 8; k++) { const r = ((t * .8 + k / 8) % 1); bC(g, 50 + Math.sin(k * 2.3) * 18 * r, 30 - r * 20, 3 + r * 4, `rgba(255,255,255,${1 - r})`, 0); }
    } },
    dishsoap: { hang: [[0.4,"squirt"]],
      rajz(g, t, A) {
      g.save(); if (A) g.rotate(-k01(t, .1, .5) * .5);
      bP(g, "M-24 60 L-24 -20 Q-24 -36 -10 -40 L-6 -56 L6 -56 L10 -40 Q24 -36 24 -20 L24 60 Z", "rgba(129,199,132,.85)", BO, 2.5); bR(g, -7, -68, 14, 14, 3, "#fff", BO, 2); bR(g, -18, -6, 36, 32, 4, "#fff", BO, 1.5); bT(g, "MOSOGATÓ", 0, 10, 6.5, "#2e7d32", 900);
      g.restore();
      if (A) for (let k = 0; k < 12; k++) { const q = ((t * .8 + k / 12) % 1); if (t < .5) break; bC(g, 30 + Math.sin(k * 2) * 40 * q, -30 - q * 50 + Math.sin(t * 3 + k) * 5, 4 + q * 8, `rgba(225,245,255,${.85 * (1 - q)})`, `rgba(130,180,220,${.8 * (1 - q)})`, 1.2); }
    } },
    sponge: { hang: [[0.3,"scrub"]],
      rajz(g, t, A) {
      if (A) plate(g, 0, 40, 70, 18, "#fff");
      g.save(); g.translate(A ? Math.sin(t * 9) * 30 : 0, A ? 18 : 0); g.rotate(A ? Math.sin(t * 9) * .1 : -.1);
      bR(g, -36, -16, 72, 22, 6, "#fdd835", BO, 2.5); bR(g, -36, 4, 72, 12, 4, "#43a047", BO, 2.5); for (let k = 0; k < 8; k++) bC(g, -26 + k * 7.5, -6 + (k % 2) * 4, 2, "#f9a825", 0);
      g.restore();
      if (A) for (let k = 0; k < 7; k++) { const q = ((t * .7 + k / 7) % 1); bC(g, -40 + k * 13, 24 - q * 40, 3 + q * 5, `rgba(225,245,255,${.9 * (1 - q)})`, `rgba(130,180,220,${1 - q})`, 1); }
      if (A && t > 2) sparkle(g, 40, 30, 10, .5 + .5 * Math.sin(t * 8));
    } },
    cloth: { hang: [[0.3,"whoosh"]],
      rajz(g, t, A) {
      if (A) { plate(g, -10, 34, 60, 16, "#fff"); for (let k = 0; k < 3; k++) { const q = Math.max(0, 1 - t / 2) ; bC(g, -30 + k * 20, 34, 4 * q, `rgba(100,181,246,${q})`, 0); } }
      g.save(); g.translate(A ? Math.sin(t * 6) * 26 : 0, A ? 0 : 0); g.rotate(A ? Math.sin(t * 6) * .15 : 0);
      bP(g, "M-40 -50 L40 -50 L44 20 L-44 20 Z", "#fff", BO, 2.5);
      g.save(); g.clip(new Path2D("M-40 -50 L40 -50 L44 20 L-44 20 Z")); for (let k = 0; k < 6; k++) { g.fillStyle = "rgba(229,57,53,.75)"; g.fillRect(-50, -46 + k * 12, 100, 4); g.fillRect(-36 + k * 14, -60, 4, 90); } g.restore();
      g.restore();
      if (A && t > 2) sparkle(g, 30, 20, 10, .5 + .5 * Math.sin(t * 8));
    } },
    papertowel: { hang: [[0.3,"rip"]],
      rajz(g, t, A) {
      const pull = A ? k01(t, .2, 1.2) : 0;
      bR(g, -8, 56, 16, 10, 2, "#8d6e63", BO, 2); bR(g, -2, -70, 4, 128, 2, "#8d6e63", BO, 1.5);
      bR(g, -30, -56, 60, 108, 8, "#fff", BO, 2.5); for (let k = 0; k < 4; k++) bL(g, [[-28, -30 + k * 24], [28, -30 + k * 24]], "#e0e0e0", 1.5);
      if (A) { g.save(); g.translate(30, -20 + pull * 10); g.rotate(pull * .4); bR(g, 0, 0, 40 + pull * 40, 40, 2, "#fff", BO, 2); for (let k = 1; k < 4; k++) bC(g, 10 + k * 15, 20, 2, "#e0e0e0", 0); g.restore(); }
    } },
    breadbasket: { hang: [[0.3,"pop"]],
      rajz(g, t, A) {
      const b = (x, y, rot) => { g.save(); g.translate(x, y); g.rotate(rot); bE(g, 0, 0, 30, 14, "#d7a86e", "#8d6e63", 2); for (let k = -1; k <= 1; k++) bL(g, [[k * 12 - 4, -8], [k * 12 + 4, 6]], "#a1887f", 2); g.restore(); };
      const q = A ? k01(t, .2, .8) : 1;
      b(-16, -6 - (1 - q) * 60, -.2); bE(g, 24, -8 - (1 - k01(t, .5, 1.1)) * 70 * (A ? 1 : 0), 16, 14, "#f0c27b", "#8d6e63", 2);
      bP(g, "M-62 -6 L62 -6 L50 44 Q48 50 40 50 L-40 50 Q-48 50 -50 44 Z", "#c49a52", BO, 2.5);
      for (let k = 0; k < 4; k++) bL(g, [[-58 + k * 2, 6 + k * 11], [58 - k * 2, 6 + k * 11]], "#8d6e63", 2);
      for (let k = -5; k <= 5; k++) bL(g, [[k * 11, -6], [k * 9, 50]], "rgba(93,64,55,.5)", 1.5);
      bP(g, "M-40 -6 Q-30 -20 0 -16 Q30 -20 40 -6", "#fff", "#e57373", 1.5);
    } },
    bin: { hang: [[0.3,"click"],[1.6,"thunk"]],
      rajz(g, t, A) {
      const lid = A ? (t < .3 ? 0 : t < 1.5 ? k01(t, .3, .6) : 1 - k01(t, 1.5, 1.7)) : 0;
      bP(g, "M-36 -40 L36 -40 L30 60 Q30 66 24 66 L-24 66 Q-30 66 -30 60 Z", "#90a4ae", BO, 2.5); bR(g, -20, 60, 18, 8, 2, BO, 0);
      g.save(); g.translate(38, -40); g.rotate(-lid * 1.6); bR(g, -76, -8, 78, 10, 4, "#b0bec5", BO, 2.5); g.restore();
      if (A && t > .5 && t < 1.6) { const q = k01(t, .5, 1.4); g.save(); g.translate(-60 + q * 60, -90 + q * 100); g.rotate(q * 5); bP(g, "M-10 -10 L10 -8 L8 10 L-8 10 Z", "#e0e0e0", BO, 1.5); g.restore(); }
      bL(g, [[-24, -20], [-22, 50]], "rgba(255,255,255,.4)", 4);
    } },
    binbag: { hang: [[0.4,"rip"]],
      rajz(g, t, A) {
      const u = A ? k01(t, .3, 1.6) : 0;
      bR(g, -50, 10, 50, 50, 25, "#263238", BO, 2.5); bC(g, -25, 35, 10, "#90a4ae", BO, 1.5);
      g.save(); g.translate(0, 0); bP(g, `M0 30 L${50 + u * 60} 30 L${50 + u * 60} ${-10 - u * 30} L0 ${-10 - u * 30} Z`, "#37474f", BO, 2); for (let k = 1; k < 4; k++) bL(g, [[10 + k * (12 + u * 15), 30], [10 + k * (12 + u * 15), -10 - u * 30]], "rgba(255,255,255,.15)", 1.5); g.restore();
      if (u >= 1) { bP(g, "M60 -40 Q80 -70 100 -40 Q110 -20 100 0 L60 0 Q50 -20 60 -40 Z", "#37474f", BO, 2.5); bL(g, [[74, -58], [80, -70], [86, -58]], BO, 2.5); }
    } },
    coffeebean: { hang: [[0.3,"pour"]],
      rajz(g, t, A) { jar(g, -20, 10, "#6d4c41", "KÁVÉ", "#4e342e"); for (let k = 0; k < 5; k++) { g.save(); g.translate(-30 + k * 6, 30 - (k % 2) * 10); bE(g, 0, 0, 5, 3.5, "#3e2723", 0, 0, .5); g.restore(); } if (A) { cup(g, 60, 30, "#fff", 1.2, t); bT(g, "☕", 60, -40, 22, BO, 400); } else cup(g, 46, 36, "#fff", .8); } },
    tea: { hang: [[0.4,"pour"]],
      rajz(g, t, A) { cup(g, 0, 30, "#fff", 1.6, A ? t : null); if (A) { const d = k01(t, 0, .8); bR(g, -40, 10, 56, 20, 0, `rgba(141,110,99,${.4 * d + .1})`, 0); } g.save(); g.translate(10, A ? -40 + k01(t, 0, .8) * 40 + Math.sin(t * 3) * 6 : -30); bL(g, [[0, -30], [0, 10]], "#9e9e9e", 1.5); bR(g, -8, 10, 16, 20, 2, "#bcaaa4", "#8d6e63", 1.5); bR(g, -6, -44, 12, 14, 2, "#e53935", BO, 1.2); g.restore(); } },
    sugar: { hang: [[0.4,"pour"]],
      rajz(g, t, A) { jar(g, -20, 10, "#eceff1", "CUKOR", "#fafafa"); if (A) { cup(g, 60, 34, "#fff", 1.2, t); for (let k = 0; k < 14; k++) { const q = ((t * 1.5 + k / 14) % 1); bR(g, 50 + (k % 4) * 5, -40 + q * 60, 3, 3, .5, "#fff", "#b0bec5", .8); } } } },
    sweet: { hang: [[0.4,"click"],[0.9,"click"]],
      rajz(g, t, A) { g.save(); g.translate(-20, 0); bR(g, -22, -50, 44, 100, 10, "#ffffff", BO, 2.5); bR(g, -22, -50, 44, 22, 8, "#26a69a", BO, 2); bT(g, "ÉDES", 0, 6, 9, "#26a69a", 900); g.restore(); if (A) { cup(g, 60, 34, "#fff", 1.2, t); for (let k = 0; k < 2; k++) { const q = k01(t, .4 + k * .5, .9 + k * .5); bC(g, 0 + q * 60, -30 + q * 60 - Math.sin(q * Math.PI) * 30, 4, "#fff", BO, 1.2); } } } },
    salt: { hang: [[0.4,"shake"]],
      rajz(g, t, A) { jar(g, -30, 10, "#1f5fa8", "SÓ", "#fff"); if (A) { bE(g, 60, 50, 40, 10, "#fff", BO, 2); for (let k = 0; k < 16; k++) { const q = ((t * 1.3 + k / 16) % 1); bC(g, 50 + (k % 5) * 5, -30 + q * 78, 1.6, "#90a4ae", 0); } } } },
    saltpepper: { hang: [[0.4,"shake"]],
      rajz(g, t, A) {
      [[-24, "#fff", "S"], [24, "#424242", "B"]].forEach(([x, c, l], i) => { g.save(); g.translate(x + (A && i === 0 ? Math.sin(t * 20) * 4 : 0), A && i === 0 ? -10 : 0); g.rotate(A && i === 0 ? Math.PI * .85 + Math.sin(t * 20) * .1 : 0); bP(g, "M-16 40 L-16 -16 Q-16 -36 0 -36 Q16 -36 16 -16 L16 40 Z", c, BO, 2.5); bR(g, -16, -40, 32, 14, 6, "#b0bec5", BO, 2); for (let k = 0; k < 3; k++) bC(g, -6 + k * 6, -34, 1.6, BO, 0); bT(g, l, 0, 12, 18, c === "#fff" ? BO : "#fff", 900); g.restore(); });
      if (A) { bE(g, -24, 70, 36, 9, "#fff", BO, 2); for (let k = 0; k < 10; k++) { const q = ((t * 1.6 + k / 10) % 1); bC(g, -30 + (k % 4) * 4, 34 + q * 34, 1.5, "#90a4ae", 0); } }
    } },
    napkin: { hang: [[0.3,"whoosh"]],
      rajz(g, t, A) { for (let k = 0; k < 4; k++) { const q = A ? k01(t, .2 + k * .25, .6 + k * .25) : 0; g.save(); g.translate(-20 + k * 4 + q * (k - 1.5) * 50, 20 - k * 6 - q * 30); g.rotate(-.1 + q * (k - 1.5) * .3); bP(g, "M-40 -30 L40 -30 L40 30 L-40 30 Z", ["#fff", "#fff8e1", "#e3f2fd", "#fce4ec"][k], BO, 2); bL(g, [[-40, 30], [40, -30]], "rgba(0,0,0,.12)", 1.5); g.restore(); } } },
    toothpick: { hang: [[0.3,"pop"]],
      rajz(g, t, A) { bR(g, -22, -10, 44, 60, 6, "#d7ccc8", BO, 2.5); for (let k = 0; k < 9; k++) { const up = A && k === 4 ? k01(t, .3, .9) * 50 : 0; bL(g, [[-16 + k * 4, -10 - up], [-16 + k * 4 + (k - 4) * 1.2, -40 - up]], "#c49a52", 2); } if (A && t > 1) { bC(g, 50, 0, 14, "#ffcc80", BO, 2); bC(g, 50, 0, 7, "#e53935", 0); bL(g, [[50, -30], [50, 10]], "#c49a52", 2); } } },
    extinguisher: { hang: [[0.6,"spray"]],
      rajz(g, t, A) {
      bR(g, -22, -40, 44, 104, 18, "#e53935", BO, 2.5); bR(g, -14, -10, 28, 30, 3, "#fff", BO, 1.5); bT(g, "ABC", 0, 0, 8, "#c62828", 900); bT(g, "6 kg", 0, 12, 7, BO, 800);
      bR(g, -8, -56, 16, 18, 3, BO, 0); bP(g, "M8 -52 L34 -60 L36 -54 L10 -46 Z", "#455a64", BO, 2); bP(g, "M-8 -50 C -40 -50 -40 20 -30 40", null, BO, 3);
      if (A && t > .5) { for (let k = 0; k < 24; k++) { const q = ((t * 1.4 + k / 24) % 1); bC(g, -30 - q * 60 + Math.sin(k) * 8 * q, 42 + Math.cos(k * 2) * 16 * q, 3 + q * 10, `rgba(250,250,250,${.9 * (1 - q)})`, 0); } }
      if (A) bT(g, "Szekrény tetején", 70, -70, 11, "#c62828", 800);
    } },
    firstaid: { hang: [[0.3,"pop"]],
      rajz(g, t, A) {
      const o = A ? k01(t, .3, 1) : 0;
      bR(g, -54, -30, 108, 70, 8, "#43a047", BO, 2.5); bR(g, -8, -18, 16, 46, 2, "#fff", 0); bR(g, -23, -3, 46, 16, 2, "#fff", 0); bR(g, -14, -42, 28, 12, 4, null, BO, 3);
      if (o > 0) { [[-60, -60, "#ffe0b2"], [0, -80, "#fff"], [60, -60, "#e3f2fd"]].forEach(([x, y, c], i) => { const q = k01(t, .3 + i * .2, .9 + i * .2); g.save(); g.globalAlpha = q; g.translate(x * q, -20 + (y + 20) * q); bR(g, -16, -8, 32, 16, 6, c, BO, 1.5); if (i === 0) { bC(g, -6, 0, 2, "#bcaaa4", 0); bC(g, 6, 0, 2, "#bcaaa4", 0); } g.restore(); }); }
      if (A) bT(g, "Szekrény tetején", 0, 66, 11, "#2e7d32", 800);
    } },
    towel: { hang: [[0.3,"whoosh"]],
      rajz(g, t, A) {
      const unf = A ? k01(t, .2, 1) : 0;
      if (!A) { for (let k = 0; k < 3; k++) { bR(g, -54, 24 - k * 22, 108, 22, 6, ["#26a69a", "#fff", "#1e88e5"][k], BO, 2.5); bL(g, [[-54, 30 - k * 22], [54, 30 - k * 22]], "rgba(0,0,0,.15)", 2); } return; }
      bL(g, [[-90, -60], [90, -60]], "#90a4ae", 4);
      g.save(); g.translate(0, -60); const sw = Math.sin(t * 2) * .05; g.rotate(sw);
      bP(g, `M-60 0 L60 0 L${60} ${110 * unf + 10} Q0 ${118 * unf + 12} -60 ${110 * unf + 10} Z`, "#26a69a", BO, 2.5);
      g.fillStyle = "#fff"; g.fillRect(-60, 20 * unf + 6, 120, 6); g.fillRect(-60, 90 * unf + 6, 120, 6);
      g.restore();
    } },
    toothbrush: { hang: [[0.3,"brush"]],
      rajz(g, t, A) {
      g.save(); g.translate(A ? Math.sin(t * 14) * 14 : 0, 0); g.rotate(-.5);
      bR(g, -60, -6, 96, 12, 6, "#29b6f6", BO, 2.5); bR(g, 34, -10, 26, 10, 2, "#fff", BO, 1.5); for (let k = 0; k < 6; k++) bL(g, [[37 + k * 4, -10], [37 + k * 4, -20]], "#e0e0e0", 2.2);
      bP(g, "M38 -22 Q48 -32 58 -22", "#fff", "#4fc3f7", 2);
      g.restore();
      if (A) for (let k = 0; k < 6; k++) { const q = ((t + k / 6) % 1); bC(g, 30 + Math.sin(k * 3) * 30, -30 - q * 40, 4 + q * 5, `rgba(255,255,255,${1 - q})`, `rgba(79,195,247,${1 - q})`, 1); }
    } },
    comb: { hang: [[0.3,"whoosh"]],
      rajz(g, t, A) {
      if (A) { bC(g, 0, 40, 34, "#ffd7a8", BO, 2); for (let k = 0; k < 9; k++) { const p = Math.min(1, t / 2); g.strokeStyle = "#6d4c41"; g.lineWidth = 3; g.beginPath(); g.moveTo(-30 + k * 7.5, 18); g.quadraticCurveTo(-30 + k * 7.5 + (1 - p) * Math.sin(k * 2) * 12, 0, -28 + k * 7.5 + p * 4, -12 + (1 - p) * Math.cos(k) * 8); g.stroke(); } }
      g.save(); g.translate(A ? -80 + ((t * 70) % 160) : 0, A ? -26 : 0); bR(g, -54, -10, 108, 14, 4, "#8d6e63", BO, 2.5); for (let k = 0; k < 18; k++) bL(g, [[-48 + k * 5.6, 4], [-48 + k * 5.6, k < 8 ? 22 : 18]], BO, 2); g.restore();
    } },
    hairdryer: { hang: [[0.3,"blow"]],
      rajz(g, t, A) {
      bR(g, -60, -26, 90, 44, 22, "#7e57c2", BO, 2.5); bP(g, "M30 -18 L56 -14 L56 10 L30 14 Z", "#5e35b1", BO, 2.5); bP(g, "M-30 14 L-20 70 L-2 70 L-6 14 Z", "#7e57c2", BO, 2.5); bR(g, -18, 40, 8, 12, 2, "#ffeb3b", BO, 1.2);
      for (let k = 0; k < 5; k++) bL(g, [[-52, -14 + k * 7], [-44, -14 + k * 7]], "#4527a0", 2);
      if (A) { for (let k = 0; k < 9; k++) { const q = ((t * 1.8 + k / 9) % 1); g.strokeStyle = `rgba(255,${Math.round(160 + 60 * q)},120,${.9 * (1 - q)})`; g.lineWidth = 3; g.beginPath(); const y = -10 + (k - 4) * 6 * (1 + q); g.moveTo(60 + q * 70, y); g.quadraticCurveTo(70 + q * 80, y - 6, 80 + q * 80, y); g.stroke(); } }
    } },
    shower: { hang: [[0.3,"boil"]],
      rajz(g, t, A) { bL(g, [[30, 70], [30, -50], [-10, -50]], "#90a4ae", 5); bR(g, -44, -56, 50, 10, 4, "#cfd8dc", BO, 2); for (let k = 0; k < 5; k++) { const x = -38 + k * 10, y = -40 + ((t * 60 + k * 17) % 70); bL(g, [[x, y], [x, y + 10]], "#4fc3f7", 2.5); } bR(g, 22, 20, 16, 12, 3, "#b0bec5", BO, 1.5); } },
    towelrad: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bL(g, [[-40, -70], [-40, 70]], "#eceff1", 7); bL(g, [[40, -70], [40, 70]], "#eceff1", 7); for (let k = 0; k < 9; k++) bL(g, [[-40, -62 + k * 15], [40, -62 + k * 15]], "#cfd8dc", 4); bR(g, 34, 66, 12, 12, 3, "#ff7043", BO, 1.2); bR(g, -30, -30, 60, 46, 4, "#80deea", BO, 2); } },
    boiler: { hang: [[0.3,"boil"]],
      rajz(g, t, A) {
      bR(g, -34, -72, 68, 124, 30, "#f5f7fa", BO, 2.5); bR(g, -34, 30, 68, 22, 8, "#cfd8dc", BO, 2); bR(g, -8, 36, 16, 10, 3, "#ef5350", BO, 1.2);
      bL(g, [[-16, 52], [-16, 74]], "#1e88e5", 4); bL(g, [[16, 52], [16, 74]], "#e53935", 4);
      for (let k = 0; k < 3; k++) { const y = -40 + k * 22 + Math.sin(t * 2 + k) * 2; bL(g, [[-14, y], [-5, y - 5], [5, y + 5], [14, y]], "#ffb74d", 2.5); }
    } },
    toiletpaper: { hang: [[0.3,"rip"]],
      rajz(g, t, A) {
      const u = A ? k01(t, .2, 1.4) : 0;
      bE(g, 0, 0, 40, 40, "#fff", BO, 2.5); bC(g, 0, 0, 12, "#d7ccc8", BO, 2); bP(g, `M40 0 L40 ${30 + u * 60} L4 ${30 + u * 60} L4 36`, "#fff", BO, 2.5); for (let k = 1; k <= 3; k++) bL(g, [[6, 30 + k * 20 * u], [38, 30 + k * 20 * u]], "rgba(0,0,0,.18)", 1.5);
      if (A) bR(g, -80, 30, 40, 50, 18, "#fff", BO, 2);
    } },
    bathmat: { hang: [[0.3,"step"]],
      rajz(g, t, A) {
      bR(g, -74, 10, 148, 50, 14, "#80cbc4", BO, 2.5); for (let k = 0; k < 10; k++) for (let r = 0; r < 3; r++) bC(g, -60 + k * 13.3, 22 + r * 13, 2.5, "#4db6ac", 0);
      if (A) { [[-24, .2], [24, .9]].forEach(([x, d]) => { const q = k01(t, d, d + .5); if (q <= 0) return; g.save(); g.globalAlpha = q; g.translate(x, 34 - (1 - q) * 40); bE(g, 0, 0, 13, 22, "rgba(255,213,168,.95)", BO, 2); for (let k = 0; k < 5; k++) bC(g, -9 + k * 4.5, -24 - (k === 0 ? 2 : 0), 3, "rgba(255,213,168,.95)", BO, 1); g.restore(); }); for (let k = 0; k < 6; k++) drip(g, -40 + k * 16, -60, t + k * .2, "rgba(100,181,246,.8)", 1); }
    } },
    handsoap: { hang: [[0.5,"squirt"]],
      rajz(g, t, A) {
      const press = A ? Math.max(0, Math.sin(Math.min(t, 1.2) * Math.PI / .6)) * 6 : 0;
      bR(g, -26, -20, 52, 80, 10, "rgba(255,183,77,.85)", BO, 2.5); bR(g, -6, -36 + press, 12, 18, 2, "#fff", BO, 2); bP(g, `M-6 ${-38 + press} L28 ${-38 + press} L28 ${-32 + press} L-6 ${-32 + press} Z`, "#fff", BO, 2);
      if (A) { bE(g, 54, 54, 34, 12, "#ffd7a8", BO, 2); if (t > .6) bC(g, 52, 44 - Math.max(0, 1 - (t - .6) * 3) * 60, 7, "rgba(255,183,77,.9)", BO, 1.2); for (let k = 0; k < 8; k++) { const q = ((t * .8 + k / 8) % 1); if (t < 1.2) break; bC(g, 40 + (k % 4) * 9, 40 - q * 50, 3 + q * 5, `rgba(255,255,255,${1 - q})`, `rgba(130,180,220,${1 - q})`, 1); } }
    } },
    amenity: { hang: [[0.3,"pop"],[0.6,"pop"],[0.9,"pop"]],
      rajz(g, t, A) {
      [["#4fc3f7", "SAMPON"], ["#81c784", "TUSFÜRDŐ"], ["#ffb74d", "TESTÁPOLÓ"]].forEach(([c, l], i) => { const q = A ? k01(t, .2 + i * .3, .5 + i * .3) : 1; if (q <= 0) return; g.save(); g.translate(-50 + i * 50, 20 - (1 - q) * 40); g.globalAlpha = q; bR(g, -14, -36, 28, 64, 8, c, BO, 2); bR(g, -8, -46, 16, 12, 3, "#fff", BO, 1.5); g.save(); g.rotate(-Math.PI / 2); bT(g, l, 0, 0, 7, "#fff", 900); g.restore(); g.restore(); });
      if (!A || t > 1.2) { bR(g, -30, 50, 60, 18, 8, "#fff", BO, 2); bT(g, "SZAPPAN", 0, 59, 7, "#7e57c2", 900); }
      if (A && t > 1.2) sparkle(g, 70, -40, 10, .5 + .5 * Math.sin(t * 6));
    } },
    freshener: { hang: [[0.4,"spray"]],
      rajz(g, t, A) {
      bR(g, -18, -30, 36, 90, 8, "#ab47bc", BO, 2.5); bR(g, -12, -46, 24, 18, 4, "#ce93d8", BO, 2); bR(g, -12, 0, 24, 30, 3, "#fff", BO, 1.2); bT(g, "✿", 0, 15, 16, "#ab47bc", 900);
      if (A) { for (let k = 0; k < 14; k++) { const q = ((t * .9 + k / 14) % 1); bC(g, 16 + q * 90, -40 - Math.sin(k * 2.1) * 30 * q, 2 + q * 6, `rgba(206,147,216,${.8 * (1 - q)})`, 0); } for (let k = 0; k < 3; k++) { const q = ((t * .5 + k / 3) % 1); bT(g, "✿", 60 + k * 26, -10 - q * 50, 14, `rgba(171,71,188,${1 - q})`, 900); } }
    } },
    charger: { hang: [[0.6,"plug"]],
      rajz(g, t, A) {
      bR(g, -90, -24, 50, 48, 8, "#fafafa", BO, 2.5); for (let k = 0; k < 3; k++) bR(g, -80, -14 + k * 12, 30, 6, 2, BO, 0); bC(g, -46, 16, 3, A ? "#00e676" : "#9e9e9e", 0);
      const lv = A ? Math.min(1, Math.max(.12, (t - .6) / 3)) : .12;
      [[30, -10, 1], [90, 10, .7]].forEach(([x, y, s], i) => { const pl = A ? k01(t, .2 + i * .3, .6 + i * .3) : 1; g.strokeStyle = BO; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-40, -6 + i * 12); g.bezierCurveTo(-10, -6 + i * 12, x - 30, y + 40, x - 4, y + 30 * s * pl); g.stroke(); phone(g, x, y, s, A && t > .6 ? "#1e88e5" : "#90caf9"); if (A && t > .6) { battery(g, x, y - 6 * s, lv, .7 * s); bT(g, "⚡", x, y + 12 * s, 12 * s, "#ffeb3b", 900); } });
    } },
    nightlamp: { hang: [[0.8,"click"],[1.8,"click"]],
      rajz(g, t, A) {
      const lvl = A ? (t < .8 ? 0 : t < 1.8 ? .5 : 1) : 0;
      if (lvl > 0) { const gr = g.createRadialGradient(0, -24, 4, 0, -24, 110); gr.addColorStop(0, `rgba(255,236,150,${.7 * lvl})`); gr.addColorStop(1, "rgba(255,236,150,0)"); g.fillStyle = gr; g.beginPath(); g.arc(0, -24, 110, 0, Math.PI * 2); g.fill(); }
      bC(g, 0, -24, 36, lvl > 0 ? `rgb(255,${Math.round(236 + 19 * lvl)},${Math.round(160 + 60 * lvl)})` : "#eceff1", BO, 2.5); bR(g, -6, 10, 12, 34, 3, "#90a4ae", BO, 2); bE(g, 0, 48, 30, 8, "#78909c", BO, 2.5);
      if (A) { const ty = t < .8 ? k01(t, 0, .7) : t < 1.1 ? 1 - k01(t, .8, 1.1) : t < 1.8 ? k01(t, 1.1, 1.7) : 1 - k01(t, 1.8, 2.1); hand(g, 40 - ty * 10, 60 - ty * 22, .9, -.6); if ((t > .75 && t < 1) || (t > 1.75 && t < 2)) bC(g, 6, 44, 10, null, "rgba(255,193,7,.9)", 2); }
    } },
    phoneholder: { hang: [[0.5,"click"]],
      rajz(g, t, A) {
      const d = A ? k01(t, .2, .9) : 1;
      bP(g, "M-50 50 L50 50 L40 40 L-40 40 Z", "#90a4ae", BO, 2.5); bP(g, "M-6 40 L-6 0 L6 0 L6 40", "#b0bec5", BO, 2.5); bP(g, "M-30 4 L30 4 L36 -6 L-36 -6 Z", "#b0bec5", BO, 2.5);
      g.save(); g.translate(0, -40 - (1 - d) * 60); g.rotate(-.08); phone(g, 0, 0, 1.3, A && d >= 1 ? "#1e88e5" : "#90caf9"); if (A && d >= 1) { bT(g, "22:30", 0, -8, 9, "#fff", 900); bT(g, "Jó éjt!", 0, 6, 6, "#fff", 700); } g.restore();
    } },
    balatonmap: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -74, -40, 148, 80, 4, "#6d4c41", BO, 2.5); bR(g, -68, -34, 136, 68, 2, "#e8f0d8", BO, 1); bP(g, "M-56 14 C-36 -6 -8 6 6 -2 C22 -12 44 -14 60 -22 C50 -4 26 4 10 10 C-10 18 -34 12 -56 14 Z", "#81d4fa", BO, 1.5); bR(g, 2, -6, 6, 6, 3, "#e53935", BO, 1); } },
    tv: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -70, -46, 140, 84, 6, "#263238", BO, 2.5); bR(g, -63, -40, 126, 72, 3, "#37474f", BO, 1); bL(g, [[-50, -30], [-20, -30]], "#78909c", 2); bR(g, -4, 40, 8, 5, 2, Math.sin(t * 3) > 0 ? "#ef5350" : "#b71c1c", BO, 1); bR(g, -46, 52, 92, 8, 2, "#d7b98a", BO, 2); } },
    tvremote: { hang: [[0.7,"beep"]],
      rajz(g, t, A) {
      const on = A && t > .8;
      if (A) { bR(g, -10, -94, 150, 92, 6, "#212121", BO, 2.5); bR(g, -4, -88, 138, 80, 2, on ? "#4fc3f7" : "#37474f", 0);
        if (on) { g.save(); g.beginPath(); g.rect(-4, -88, 138, 80); g.clip(); bR(g, -4, -40, 138, 32, 0, "#1565c0", 0); bC(g, 100, -70, 10, "#fff59d", 0); for (let k = 0; k < 3; k++) bP(g, `M${10 + k * 40 + ((t * 20) % 40)} -30 l14 -26 l2 26 Z`, "#fff", 0); bT(g, "Zamárdi TV", 66, -16, 8, "#fff", 900); g.restore(); }
        bR(g, 50, -2, 40, 8, 2, "#212121", BO, 1.5);
        if (t > .5 && t < 1) for (let k = 0; k < 3; k++) { const q = ((t * 3 + k / 3) % 1); g.strokeStyle = `rgba(244,67,54,${1 - q})`; g.lineWidth = 2; g.beginPath(); g.arc(-70, -10, 8 + q * 30, -1.2, -.2); g.stroke(); } }
      g.save(); g.translate(A ? -90 : 0, A ? 30 : 0); g.rotate(A ? -.5 : 0); bR(g, -16, -54, 32, 108, 10, "#263238", BO, 2.5); bC(g, 0, -40, 5, "#e53935", 0); for (let k = 0; k < 9; k++) bC(g, -8 + (k % 3) * 8, -22 + Math.floor(k / 3) * 10, 2.6, "#90a4ae", 0); bR(g, -6, 14, 12, 26, 5, "#455a64", 0); g.restore();
    } },
    ac: { hang: [[0.3,"beep"],[0.6,"wind"]],
      rajz(g, t, A) {
      bR(g, -90, -60, 180, 50, 10, "#fafafa", BO, 2.5); const fl = A ? k01(t, .3, .9) : 0; g.save(); g.translate(-80, -16); g.rotate(fl * .35); bR(g, 0, -4, 160, 8, 3, "#eceff1", BO, 2); g.restore(); bC(g, 74, -48, 3, A ? "#29b6f6" : "#9e9e9e", 0); bT(g, A ? "22°C" : "", 50, -48, 9, "#29b6f6", 900);
      if (A && t > .6) { for (let k = 0; k < 10; k++) { const q = ((t * .8 + k / 10) % 1); g.strokeStyle = `rgba(79,195,247,${.9 * (1 - q)})`; g.lineWidth = 3; g.beginPath(); const x = -70 + k * 16; g.moveTo(x, -6 + q * 70); g.quadraticCurveTo(x + 8, 4 + q * 70, x, 14 + q * 70); g.stroke(); } for (let k = 0; k < 4; k++) { const q = ((t * .5 + k / 4) % 1); bT(g, "❄", -60 + k * 40, 10 + q * 70, 14, `rgba(79,195,247,${1 - q})`, 900); } }
    } },
    acremote: { hang: [[0.4,"whoosh"],[1.6,"beep"]],
      rajz(g, t, A) {
      if (A) {  /* fal, ajtó, tartó: kiemelkedik a távirányító */
        bR(g, -150, -100, 300, 200, 0, "#f5f1e8", 0); bR(g, -130, -80, 70, 170, 3, "#8d6e63", BO, 2.5); bC(g, -70, 10, 4, "#ffd54f", BO, 1.5); bT(g, "BEJÁRAT", -95, -88, 9, BO, 900);
        bR(g, -20, -16, 34, 50, 4, "#fff", BO, 2); bL(g, [[-20, -8], [14, -8]], "rgba(0,0,0,.2)", 1.5);
        const up = k01(t, .6, 1.3), x = -3 + up * 90, y = 2 - up * 30;
        if (up > 0) bL(g, [[-3, 2], [x, y]], "rgba(255,193,7,.6)", 2);
        g.save(); g.translate(x, y); g.scale(1 + up * .5, 1 + up * .5); bR(g, -11, -26, 22, 56, 6, "#fafafa", BO, 2); bR(g, -7, -20, 14, 10, 2, "#102027", 0); bT(g, up > .9 ? "22°" : "", 0, -15, 6, "#4fc3f7", 900); for (let k = 0; k < 3; k++) bC(g, -4 + (k % 2) * 8, 0 + k * 8, 2.5, "#90a4ae", 0); bC(g, 0, 22, 3, "#1e88e5", 0); g.restore();
        if (t > 1.6) for (let k = 0; k < 3; k++) { const q = ((t * 1.5 + k / 3) % 1); g.strokeStyle = `rgba(30,136,229,${1 - q})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y - 40, 8 + q * 22, -2.4, -.7); g.stroke(); }
        bT(g, "Fali tartó a bejáratnál", 40, 84, 12, "#1f5fa8", 900);
        return;
      }
      bR(g, -18, -50, 36, 100, 10, "#fafafa", BO, 2.5); bR(g, -12, -40, 24, 18, 3, "#102027", 0); bT(g, "22°", 0, -31, 9, "#4fc3f7", 900); for (let k = 0; k < 4; k++) bC(g, -6 + (k % 2) * 12, -6 + Math.floor(k / 2) * 14, 4, "#90a4ae", 0); bC(g, 0, 34, 6, "#1e88e5", 0);
    } },
    heater: { hang: [[0.3,"click"]],
      rajz(g, t, A) {
      bR(g, -66, -40, 132, 80, 8, "#fafafa", BO, 2.5); for (let k = 0; k < 9; k++) bL(g, [[-52 + k * 13, -32], [-52 + k * 13, -22]], "#b0bec5", 2);
      bR(g, 44, 20, 14, 12, 3, "#ff7043", BO, 1.2); bL(g, [[-50, 40], [-50, 54]], "#90a4ae", 4); bL(g, [[50, 40], [50, 54]], "#90a4ae", 4);
      for (let k = 0; k < 3; k++) { const x = -30 + k * 30, y = -52 - Math.abs(Math.sin(t * 1.6 + k)) * 6; bL(g, [[x, y + 8], [x + 5, y + 2], [x - 5, y - 4], [x, y - 10]], "#ff8a65", 2.5); }
    } },
    dining: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -56, -14, 112, 12, 4, "#a9764a", BO, 2.5); bL(g, [[0, -2], [0, 50]], BO, 5); bL(g, [[-24, 52], [24, 52]], BO, 5); bR(g, -86, -20, 22, 44, 5, "#4e342e", BO, 2); bL(g, [[-82, 24], [-82, 56]], BO, 3.5); bR(g, 64, -20, 22, 44, 5, "#4e342e", BO, 2); bL(g, [[82, 24], [82, 56]], BO, 3.5); bR(g, -22, -24, 44, 8, 4, "#e6d3a8", BO, 1.5); } },
    armchair: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -46, -50, 92, 70, 14, "#8d8d8d", BO, 2.5); bR(g, -60, -10, 26, 60, 10, "#3e3e3e", BO, 2.5); bR(g, 34, -10, 26, 60, 10, "#3e3e3e", BO, 2.5); bR(g, -36, 6, 72, 34, 8, "#a5a5a5", BO, 2.5); bL(g, [[-44, 52], [-44, 64]], BO, 4); bL(g, [[44, 52], [44, 64]], BO, 4); } },
    wardrobe: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -56, -70, 112, 140, 5, "#c9a77a", BO, 2.5); bL(g, [[-18, -70], [-18, 70]], BO, 2); bL(g, [[18, -70], [18, 70]], BO, 2); bR(g, -14, -56, 28, 78, 2, "#b3e5fc", BO, 1.5); bL(g, [[-24, -4], [-24, 12]], "#607d8b", 3); bL(g, [[24, -4], [24, 12]], "#607d8b", 3); bL(g, [[-18, 34], [18, 34]], BO, 1.5); bL(g, [[-18, 52], [18, 52]], BO, 1.5); } },
    floorlamp: { hang: [[0.5,"click"]],
      rajz(g, t, A) {
      const on = A ? k01(t, .5, .9) : 0;
      if (on > 0) { const gr = g.createRadialGradient(0, -50, 4, 0, -10, 140); gr.addColorStop(0, `rgba(255,224,130,${.75 * on})`); gr.addColorStop(1, "rgba(255,224,130,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(-24, -40); g.lineTo(24, -40); g.lineTo(110, 90); g.lineTo(-110, 90); g.closePath(); g.fill(); }
      bP(g, "M-26 -40 L26 -40 L18 -84 L-18 -84 Z", on > 0 ? "#fff8e1" : "#f5f5f5", BO, 2.5); bL(g, [[0, -40], [0, 80]], BO, 4); bE(g, 0, 84, 30, 7, "#546e7a", BO, 2.5);
      bL(g, [[6, -10], [12, 6]], "#9e9e9e", 1.5); bC(g, 12, 8, 3, "#9e9e9e", 0);
    } },
    zapper: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -26, -72, 52, 76, 22, "#eceff1", BO, 2.5); for (let k = 0; k < 5; k++) bL(g, [[-16 + k * 8, -62], [-16 + k * 8, -6]], "#90a4ae", 1.5); bL(g, [[0, 4], [0, 56]], "#b0bec5", 8); bR(g, -18, 56, 36, 12, 5, "#cfd8dc", BO, 2); if (Math.sin(t * 5) > .8) bL(g, [[-6, -40], [2, -34], [-4, -28], [6, -22]], "#ffd54f", 2.5); } },
    shutter: { hang: [[0.3,"roll"]],
      rajz(g, t, A) {
      bR(g, -70, -70, 140, 140, 3, "#81d4fa", BO, 2.5); bC(g, 40, -40, 14, "#fff59d", 0); bR(g, -70, 20, 140, 50, 0, "#a5d6a7", 0); bL(g, [[0, -70], [0, 70]], BO, 2.5);
      const dn = A ? (t < 2 ? k01(t, .2, 1.8) : 1 - k01(t, 2.6, 4)) : .35;
      bR(g, -74, -70, 148, 140 * dn, 0, "#cfd8dc", BO, 2); for (let y = -70; y < -70 + 140 * dn; y += 9) bL(g, [[-74, y], [74, y]], "#90a4ae", 1.5);
      bR(g, -78, -84, 156, 16, 3, "#eceff1", BO, 2.5);
      if (A && dn > .95) { g.fillStyle = "rgba(0,0,0,.15)"; g.fillRect(-150, -100, 300, 200); bT(g, "Zzz", 100, -40, 16, "#1f5fa8", 900); }
    } },
    mosquito: { hang: [[0.8,"bzz"]],
      rajz(g, t, A) {
      bR(g, -60, -70, 120, 140, 3, "rgba(200,230,201,.4)", BO, 2.5); g.strokeStyle = "rgba(20,32,42,.25)"; g.lineWidth = 1; for (let k = -60; k <= 60; k += 7) { g.beginPath(); g.moveTo(k, -70); g.lineTo(k, 70); g.stroke(); } for (let k = -70; k <= 70; k += 7) { g.beginPath(); g.moveTo(-60, k); g.lineTo(60, k); g.stroke(); }
      if (A) { for (let i = 0; i < 3; i++) { const ph = (t * .9 + i * .33) % 1, x = 140 - Math.abs(Math.sin(ph * Math.PI)) * 74 - (i * 6), y = -30 + i * 30 + Math.sin(t * 12 + i) * 6; g.save(); g.translate(x, y); bL(g, [[0, 0], [12, 0]], "#424242", 2); bE(g, 4, -4, 6, 3, "rgba(200,220,255,.7)", "#424242", 1, -.4 + Math.sin(t * 60) * .3); bL(g, [[-8, 0], [0, 0]], "#424242", 1.2); if (ph > .45 && ph < .55) { bT(g, "!", 0, -14, 12, "#e53935", 900); } g.restore(); } bT(g, "Kint maradnak!", 0, 86, 13, "#2e7d32", 900); }
      else { g.save(); g.translate(80, -20); bL(g, [[0, 0], [12, 0]], "#424242", 2); bE(g, 4, -4, 6, 3, "rgba(200,220,255,.7)", "#424242", 1, -.4); g.restore(); }
    } },
    bedding: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -70, -6, 140, 50, 10, "#bfa58a", BO, 2.5); bR(g, -62, -34, 56, 34, 10, "#fafafa", BO, 2.5); bR(g, 6, -34, 56, 34, 10, "#fafafa", BO, 2.5); for (let k = 0; k < 5; k++) bR(g, -54 + k * 26, 10 + (k % 2) * 12, 8, 8, 4, "#fff8e1", BO, 1); bL(g, [[-70, 44], [-70, 58]], BO, 4); bL(g, [[70, 44], [70, 58]], BO, 4); } },
    cushions: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -60, -10, 60, 44, 14, "#a1887f", BO, 2.5); bR(g, -4, -22, 62, 46, 14, "#8d6e63", BO, 2.5); bR(g, -30, 20, 70, 38, 14, "#bcaaa4", BO, 2.5); } },
    walldecor: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -50, -64, 100, 128, 4, "rgba(0,0,0,0)", "#8d6e63", 2.5); bP(g, "M-6 -48 L-6 30 L-40 30 Z", "#78909c", BO, 2); bP(g, "M2 -36 L2 30 L34 30 Z", "#26a69a", BO, 2); bP(g, "M-44 36 L40 36 L28 52 L-32 52 Z", "#6d4c41", BO, 2); bL(g, [[20, -50], [28, -56], [36, -50]], BO, 2); } },
    sailphoto: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -66, -46, 132, 92, 4, "#d7b98a", BO, 2.5); bR(g, -58, -38, 116, 76, 2, "#b3e5fc", BO, 1); bR(g, -58, 14, 116, 24, 0, "#4fc3f7", BO, 0); bP(g, "M-20 -26 L-20 14 L-44 14 Z", "#fafafa", BO, 1.5); bP(g, "M-14 -18 L-14 14 L8 14 Z", "#ef5350", BO, 1.5); bP(g, "M28 -20 L28 14 L10 14 Z", "#fafafa", BO, 1.5); } },
    terraceset: { hang: [[0.3,"click"]],
      rajz(g, t, A) { bR(g, -40, -18, 80, 10, 3, "#eceff1", BO, 2.5); bL(g, [[0, -8], [0, 46]], BO, 5); bL(g, [[-18, 48], [18, 48]], BO, 5); bP(g, "M-84 -40 L-64 -40 L-60 14 L-88 14 Z", "#37474f", BO, 2); bL(g, [[-86, 14], [-90, 52]], BO, 3); bL(g, [[-62, 14], [-58, 52]], BO, 3); bP(g, "M64 -40 L84 -40 L88 14 L60 14 Z", "#37474f", BO, 2); bL(g, [[62, 14], [58, 52]], BO, 3); bL(g, [[86, 14], [90, 52]], BO, 3); } },
    ashtray: { hang: [[0.3,"pop"]],
      rajz(g, t, A) {
      bE(g, 0, 30, 60, 16, "#90a4ae", BO, 2.5); bE(g, 0, 26, 44, 10, "#546e7a", 0); [-1, 1].forEach((s) => bR(g, s * 52 - 6, 18, 12, 6, 2, "#78909c", BO, 1.2));
      if (A) { g.save(); g.translate(-10, 22); g.rotate(-.15); bR(g, -2, -4, 50, 8, 2, "#fff", BO, 1.5); bR(g, 34, -4, 14, 8, 1, "#ffb74d", 0); bC(g, -3, 0, 4, `rgb(255,${Math.round(90 + 60 * Math.sin(t * 6))},40)`, 0); g.restore(); steam(g, -14, 10, t, 2, 60, .45); bT(g, "Csak a teraszon", 0, -60, 13, "#c62828", 900); }
    } },
    standash: { hang: [[0.9,"thunk"]],
      rajz(g, t, A) {
      bR(g, -18, -50, 36, 120, 10, "#b0bec5", BO, 2.5); bE(g, 0, -50, 18, 6, "#546e7a", BO, 2); bE(g, 0, 70, 30, 8, "#78909c", BO, 2.5);
      if (A) { const q = k01(t, .2, .9); g.save(); g.translate(-90 + q * 90, -90 + q * 40 - Math.sin(q * Math.PI) * 30); g.rotate(q * 6); bR(g, -10, -2, 20, 5, 2, "#fff", BO, 1); bR(g, 4, -2, 6, 5, 1, "#ffb74d", 0); g.restore(); if (t > .9) bT(g, "Köszönjük!", 60, -60, 13, "#2e7d32", 900); }
    } },
    rack: { hang: [[0.3,"whoosh"]],
      rajz(g, t, A) {
      const op = A ? k01(t, .2, 1) : .2;
      bL(g, [[-4, -40], [-30 - 30 * op, 70]], BO, 3.5); bL(g, [[4, -40], [30 + 30 * op, 70]], BO, 3.5);
      [-40, -30, -20].forEach((y) => bL(g, [[-50 - 40 * op, y + (1 - op) * 30], [50 + 40 * op, y + (1 - op) * 30]], "#90a4ae", 3));
      if (A) [["#1e88e5", -70], ["#ef5350", -10], ["#26a69a", 40]].forEach(([c, x], i) => { const q = k01(t, 1 + i * .4, 1.4 + i * .4); if (q <= 0) return; g.save(); g.translate(x, -40 - (1 - q) * 60); g.rotate(Math.sin(t * 2 + i) * .05); g.globalAlpha = q; bR(g, 0, 0, 34, 50, 2, c, BO, 2); g.fillStyle = "#fff"; g.fillRect(0, 8, 34, 4); g.restore(); });
    } }
  };

  /* ---------- hangok (gép által előállított, rövid hangok – hangfájl nem kell hozzájuk) ---------- */
  let AC = null, KI = null; const ZAJ = new Map();
  function ac() { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { AC = null; } return AC; }
  function outBus() { const a = ac(); if (!KI) { KI = a.createGain(); KI.gain.value = .8; KI.connect(a.destination); } return KI; }
  function noiseBuf(sec) { const a = ac(), n = Math.ceil(a.sampleRate * Math.max(.05, Math.round(sec * 20) / 20)); let b = ZAJ.get(n); if (b) return b;
    b = a.createBuffer(1, n, a.sampleRate); const d = b.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1; ZAJ.set(n, b); return b; }
  function fxLoop(type, freq, q, vol, sec) {
    const a = ac(); if (!a) return { set() {}, stop() {}, f: null };
    const s = a.createBufferSource(); s.buffer = noiseBuf(sec || 3); s.loop = true;
    const f = a.createBiquadFilter(), g = a.createGain();
    f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; g.gain.setTargetAtTime(vol, a.currentTime, .08);
    s.connect(f).connect(g).connect(outBus()); s.start();
    let off = false;
    return { f, set(v, tc) { if (!off) g.gain.setTargetAtTime(v, a.currentTime, tc || .1); }, stop(tc) { if (off) return; off = true; tc = tc || .15; g.gain.setTargetAtTime(0, a.currentTime, tc); setTimeout(() => { try { s.stop(); } catch (e) {} }, tc * 8000); } };
  }
  function fxBurst(freq, dur, vol, type, q, sweep) {
    const a = ac(); if (!a) return; const t = a.currentTime;
    const s = a.createBufferSource(); s.buffer = noiseBuf(Math.max(.2, dur + .1));
    const f = a.createBiquadFilter(), g = a.createGain();
    f.type = type || "bandpass"; f.frequency.setValueAtTime(freq, t); if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur); f.Q.value = q || 1;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    s.connect(f).connect(g).connect(outBus()); s.start(t); s.stop(t + dur + .05);
  }
  function fxTone(f0, f1, dur, vol, type) {
    const a = ac(); if (!a) return; const t = a.currentTime;
    const o = a.createOscillator(), g = a.createGain(); o.type = type || "sine";
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    o.connect(g).connect(outBus()); o.start(t); o.stop(t + dur + .05);
  }
  function lejatszHang(n) {
    try {
      switch (n) {
        case "pop": fxTone(500, 900, .09, .12, "sine"); break;
        case "chime": [880, 1175, 1568].forEach((f, i) => setTimeout(() => fxTone(f, f, .5, .06, "triangle"), i * 90)); break;
        case "clink": fxTone(2600, 2500, .35, .06, "sine"); fxTone(3900, 3800, .25, .03, "sine"); break;
        case "fizz": fxBurst(6000, .9, .12, "highpass", .5); break;
        case "cork": fxTone(300, 900, .08, .25, "sine"); fxBurst(1200, .1, .2, "bandpass", 2); break;
        case "crank": for (let k = 0; k < 8; k++) setTimeout(() => fxBurst(2200, .03, .1, "bandpass", 6), k * 280); break;
        case "snip": fxBurst(4200, .05, .2, "bandpass", 5); break;
        case "boil": { const l = fxLoop("bandpass", 600, .7, .1); setTimeout(() => l.stop(), 2200); break; }
        case "pour": { const l = fxLoop("bandpass", 1500, .8, .1); setTimeout(() => l.stop(), 1400); break; }
        case "grate": fxBurst(3000, .35, .15, "bandpass", 1.5); break;
        case "sizzle": { const l = fxLoop("highpass", 4000, .5, .12); setTimeout(() => l.stop(), 2500); break; }
        case "whoosh": fxBurst(600, .4, .15, "bandpass", .8, 2000); break;
        case "stir": for (let k = 0; k < 6; k++) setTimeout(() => fxTone(3000, 2900, .08, .03, "sine"), k * 170); break;
        case "giggle": [900, 1100, 950, 1200].forEach((f, i) => setTimeout(() => fxTone(f, f * 1.2, .1, .05, "triangle"), i * 120)); break;
        case "ding": fxTone(1568, 1560, 1.2, .12, "sine"); fxTone(3136, 3130, .8, .04, "sine"); break;
        case "wash": { const l = fxLoop("lowpass", 300, .7, .12); setTimeout(() => l.stop(), 3000); break; }
        case "brew": { const l = fxLoop("bandpass", 900, 2, .06); setTimeout(() => l.stop(), 3500); break; }
        case "click": fxBurst(3000, .03, .2, "bandpass", 5); break;
        case "toast": fxBurst(1800, .05, .25, "bandpass", 4); fxTone(700, 1200, .12, .08, "triangle"); break;
        case "door": fxBurst(400, .2, .15, "lowpass"); break;
        case "rip": fxBurst(2500, .3, .15, "bandpass", .8, 5000); break;
        case "squirt": fxBurst(1800, .25, .15, "bandpass", 1.5, 900); break;
        case "scrub": for (let k = 0; k < 5; k++) setTimeout(() => fxBurst(3500, .12, .08, "bandpass", 1), k * 330); break;
        case "thunk": fxBurst(200, .3, .4, "lowpass"); break;
        case "shake": for (let k = 0; k < 6; k++) setTimeout(() => fxBurst(5000, .04, .08, "highpass", 1), k * 150); break;
        case "spray": fxBurst(5000, 1, .12, "highpass", .5); break;
        case "brush": for (let k = 0; k < 8; k++) setTimeout(() => fxBurst(4500, .07, .06, "bandpass", 1), k * 220); break;
        case "blow": { const l = fxLoop("bandpass", 1300, .5, .1); setTimeout(() => l.stop(), 2500); break; }
        case "step": fxBurst(300, .15, .15, "lowpass"); setTimeout(() => fxBurst(300, .15, .15, "lowpass"), 700); break;
        case "plug": fxBurst(2000, .04, .2, "bandpass", 4); setTimeout(() => fxTone(880, 1320, .2, .06, "triangle"), 200); break;
        case "beep": fxTone(2000, 2000, .1, .07, "square"); break;
        case "wind": { const l = fxLoop("lowpass", 900, .5, .08); setTimeout(() => l.stop(), 3000); break; }
        case "roll": { const l = fxLoop("bandpass", 250, 3, .1); setTimeout(() => l.stop(), 1600); break; }
        case "bzz": { const a = ac(); if (!a) break; const o = a.createOscillator(), gg = a.createGain(), t = a.currentTime; o.type = "sawtooth"; o.frequency.value = 520; gg.gain.setValueAtTime(.03, t); gg.gain.linearRampToValueAtTime(0, t + 1.5); o.connect(gg).connect(outBus()); o.start(t); o.stop(t + 1.6); break; }
        case "flip": fxBurst(1500, .25, .15, "bandpass", .7, 4000); break;
      }
    } catch (e) {}
  }
  return { RAJZ, lejatszHang };
})();
