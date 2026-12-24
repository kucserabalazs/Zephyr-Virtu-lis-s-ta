// A Balaton hajói és a sorban álló madarak – a jóváhagyott képsorok szerint.
const kepet = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; });
const sima = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
function hurok(rajz, fps) { let id = 0, el = 0, be = false; const l = n => { id = requestAnimationFrame(l); if (n - el < 1000 / fps - 4) return; const d = Math.min((n - el) / 1000, .1); el = n; rajz(d); }; return v => { if (v === be) return; be = v; if (v) { el = performance.now(); id = requestAnimationFrame(l); } else cancelAnimationFrame(id); }; }

/* ===== HAJÓK. A szél végig északnyugati (a túlpart felől, balról): a piros nagyvitorlás raumszélben jobbra, a kék cirkáló élesen balra halad.
   A magasság a vízvonal és a szemvonal távolságából jön (valós távlat), a sebesség ebből: 5 és 4 csomó. ===== */
export function hajok(k, alap, nyugi) {
  const g = k.getContext('2d'), M = k.width / 1916, Y0 = 200, HOR = 323, K = {}; let t = 0, kesz = false, vaszon = false;
  const px = vv => (vv - HOR) / 2.4;                       // képpont / méter ezen a vízvonalon
  const H = [ // tipus, irány, vízvonal, sebesség (m/s), kezdő hely, fázis
    {k: 'r', i: 1, vv: 341, v: 2.6, x: 262, f: 0, sp: 1}, {k: 'k', i: -1, vv: 338.5, v: 2.1, x: 640, f: 2, sp: 0}, {k: 'r', i: 1, vv: 332.5, v: 2.4, x: 850, f: 4, sp: 0}, {k: 'k', i: -1, vv: 333.5, v: 2, x: 1190, f: 5, sp: 0}];
  Promise.all(['h1', 'h2', 'h3', 'h4'].map(n => kepet(alap + 'kep/' + n + '.webp').then(i => { K[n] = i; }))).then(() => { kesz = true; rajz(0); });
  function test(h, dx, dy) {                                // egy hajó a saját helyén
    const s = px(h.vv) * 12.4 / 268 * M, w = 215 * s, m = 274 * s, bol = Math.sin(t * 1.05 + h.f), tar = Math.sin(t * .63 + h.f * 2) * .5 + Math.sin(t * .29 + h.f) * .5;
    g.save(); g.translate(dx, dy);
    if (h.k === 'r') { g.rotate(-(.012 + .012 * bol)); g.translate(0, -bol * .5 * M); }        // 3. és 4. fázis: az orr emelkedik, süllyed
    else { const po = sima(.15, .95, tar) * .085; g.rotate(.010 + .014 * bol); g.transform(1, 0, -po - .02, 1, 0, 0); g.scale(1, 1 - po * .25); }   // 5–8. fázis: pöffre megdől
    const r = (n, a) => { if (a > .01 && K[n]) { g.globalAlpha = a; g.drawImage(K[n], -w / 2, -m + 1.5 * s, w, m); } };
    if (h.k === 'k') r('h4', 1); else if (!h.sp) r('h1', 1); else { const u = h.nyit; if (u < 1) r('h1', 1 - sima(.05, .3, u)); r('h2', sima(.05, .3, u) * (1 - sima(.6, .95, u))); r('h3', sima(.6, .95, u)); }
    g.restore();
  }
  const kis = document.createElement('canvas').getContext('2d');
  function rajz(d) {
    if (!kesz) return; t += d; g.clearRect(0, 0, k.width, k.height);
    for (const h of [H[2], H[3], H[1], H[0]]) {
      h.x += h.i * h.v * px(h.vv) * d; const fel = px(h.vv) * 5.5; if (vaszon && h.i > 0 && h.x > 1330 && h.x < 1900) h.x = 1961; if (vaszon && h.i < 0 && h.x > 1330) h.x = 1330;   // a kinyitott vászon mögött nem időzik
      if (h.i > 0 && h.x > 1960) { h.x = 20 - fel; h.nyit = 0; h.kezd = 1; } if (h.i < 0 && h.x < 20 - fel) h.x = 1960;
      if (h.sp) h.nyit = h.kezd ? Math.min(1, Math.max(0, (h.x - 120) / 70)) : (1);   // a kép elején orrvitorlával jön, aztán bontja a spinakkert
      const X = h.x * M, Y = (h.vv - Y0) * M, m = Math.ceil(px(h.vv) * 12.4 * M);
      // tükörkép: vízszintes csíkokban, a hullámokkal szétszabdalva
      const w = Math.ceil(px(h.vv) * 11 * M); kis.canvas.width = w; kis.canvas.height = m;
      { const s = px(h.vv) * 12.4 / 268 * M, n = h.k === 'k' ? 'h4' : !h.sp ? 'h1' : h.nyit > .7 ? 'h3' : 'h1'; kis.save(); kis.translate(w / 2, 0); kis.scale(1, -1); kis.drawImage(K[n], -107.5 * s, -m + 1.5 * s, 215 * s, 274 * s); kis.restore(); }
      const mag = m * .5; for (let i = 0; i < mag; i += 2) { const a = .34 * (1 - i / mag) * (.7 + .3 * Math.sin(i * .8 + t * 2.1 + h.f)); if (a > .01) { g.globalAlpha = a; g.drawImage(kis.canvas, 0, Math.min(m - 4, i * 2), w, 4, X - w / 2 + Math.sin(i * .55 + t * 1.7 + h.f) * (1 + i / mag * 3) * M * .6, Y + i, w, 2); } }
      g.globalAlpha = 1; test(h, X, Y);
      // orrhullám és sodor
      const L = px(h.vv) * 8.2 * M; g.globalAlpha = .5; g.strokeStyle = '#fff3e2'; g.lineWidth = Math.max(.7, .055 * px(h.vv) * M); g.beginPath(); for (let i = 0; i <= 14; i++) { const x = X + (i / 14 - .5) * L * 1.04, y = Y + Math.sin(i * 1.3 + t * 3) * .35 * M; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      g.globalAlpha = .22; g.beginPath(); for (let i = 0; i <= 10; i++) { const x = X - h.i * (L / 2 + i / 10 * L * .9), y = Y + .5 * M + Math.sin(i * 1.7 - t * 2.4) * .4 * M; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.globalAlpha = 1;
    }
  }
  const fut = hurok(rajz, 30); return {fut: v => { if (!nyugi) fut(v); }, lep: d => rajz(d), takar: v => { vaszon = v; }, H};
}

/* ===== MADARAK: a képsor fázisai közt köztes kockák vannak (állás: 0 = 1. fázis, 1 = a célfázis) ===== */
const HA = {"m":0.86,"talp":[203.0,385.0],"f":{"1":[[0,0,233,294,84.9,64.0,0]],"2":[[235,0,239,288,87.2,70.9,0.1],[476,0,245,281,89.5,79.1,0.2],[723,0,250,275,93.0,86.0,0.3],[975,0,256,269,95.3,93.0,0.4],[1233,0,261,263,98.8,100.0,0.5],[1496,0,267,256,101.2,107.0,0.6],[1765,0,273,250,103.5,114.0,0.7],[2040,0,278,243,107.0,122.1,0.8],[0,296,285,237,109.3,129.1,0.9],[287,296,290,231,112.8,136.0,1.0]],"3":[[579,296,228,293,84.9,65.1,0.1],[809,296,224,293,84.9,65.1,0.2],[1035,296,219,292,84.9,66.3,0.3],[1256,296,215,293,84.9,66.3,0.4],[1473,296,217,292,84.9,67.4,0.48],[1692,296,217,289,86.0,70.9,0.88],[1911,296,217,289,86.0,70.9,0.92],[2130,296,217,289,86.0,70.9,0.96],[0,591,217,289,86.0,70.9,1.0]],"4":[[219,591,224,299,86.0,58.1,0.12],[445,591,225,250,86.0,115.1,0.3],[672,591,228,252,83.7,112.8,0.55],[902,591,232,255,81.4,110.5,0.8],[1136,591,234,256,80.2,109.3,1]],"5":[[1372,591,228,294,86.0,64.0,0.1],[1602,591,222,294,88.4,64.0,0.2],[1826,591,223,295,89.5,62.8,0.28],[2051,591,225,294,93.0,62.8,0.62],[0,892,232,294,90.7,62.8,0.7],[234,892,240,294,87.2,62.8,0.78],[476,892,247,294,86.0,62.8,0.86],[725,892,254,293,82.6,62.8,0.93],[981,892,261,293,80.2,62.8,1.0]],"6":[[1244,892,222,294,87.2,64.0,0.1],[1468,892,212,295,89.5,62.8,0.2],[1682,892,203,295,93.0,62.8,0.3],[1887,892,200,296,95.3,61.6,0.4],[2089,892,197,297,97.7,60.5,0.48],[0,1191,193,296,101.2,60.5,0.6],[195,1191,189,297,104.7,59.3,0.7],[386,1191,186,297,107.0,59.3,0.8],[574,1191,182,298,110.5,58.1,0.9],[758,1191,178,298,114.0,58.1,1.0]],"7":[[938,1191,237,293,87.2,65.1,0.1],[1177,1191,240,291,91.9,67.4,0.2],[1419,1191,245,290,94.2,68.6,0.3],[1666,1191,248,289,97.7,70.9,0.4],[1916,1191,253,288,100.0,72.1,0.5],[0,1491,256,286,103.5,74.4,0.6],[258,1491,260,285,107.0,75.6,0.7],[520,1491,265,283,109.3,77.9,0.8],[787,1491,268,282,112.8,79.1,0.9],[1057,1491,273,280,115.1,81.4,1.0]],"8":[[1332,1491,233,294,86.0,64.0,0.1],[1567,1491,232,295,88.4,64.0,0.2],[1801,1491,231,295,90.7,64.0,0.3],[2034,1491,231,295,93.0,65.1,0.4],[0,1788,230,296,95.3,64.0,0.5],[232,1788,228,293,97.7,64.0,0.6],[462,1788,227,293,100.0,64.0,0.7],[691,1788,226,293,102.3,64.0,0.8],[919,1788,226,294,104.7,64.0,0.9],[1147,1788,225,293,107.0,65.1,1.0]]}};
const RE = {"m":0.62,"talp":[192.0,398.0],"f":{"1":[[0,0,175,198,79.0,91.9,0]],"2":[[177,0,174,199,79.0,90.3,0.1],[353,0,172,199,80.6,90.3,0.2],[527,0,172,200,80.6,88.7,0.3],[701,0,170,200,82.3,88.7,0.4],[873,0,169,201,82.3,87.1,0.5],[1044,0,167,201,83.9,87.1,0.6],[1213,0,167,201,83.9,87.1,0.7],[1382,0,166,202,83.9,85.5,0.8],[1550,0,164,202,85.5,85.5,0.9],[1716,0,162,205,87.1,80.6,1.0]],"3":[[1880,0,177,198,79.0,91.9,0.1],[2059,0,179,198,79.0,91.9,0.2],[0,207,180,198,80.6,91.9,0.3],[182,207,181,198,80.6,91.9,0.4],[365,207,183,198,80.6,91.9,0.5],[550,207,184,198,82.3,91.9,0.6],[736,207,186,198,82.3,91.9,0.7],[924,207,188,199,82.3,90.3,0.8],[1114,207,188,199,83.9,90.3,0.9],[1304,207,190,199,83.9,90.3,1.0]],"4":[[1496,207,175,198,79.0,91.9,0.1],[1673,207,176,197,79.0,93.5,0.2],[1851,207,176,197,79.0,93.5,0.3],[2029,207,178,196,79.0,95.2,0.4],[2209,207,178,195,79.0,96.8,0.5],[0,408,179,195,79.0,96.8,0.6],[181,408,180,194,79.0,98.4,0.7],[363,408,180,193,79.0,100.0,0.8],[545,408,180,193,79.0,100.0,0.9],[727,408,181,193,79.0,100.0,1.0]],"5":[[910,408,175,185,80.6,112.9,0.1],[1087,408,176,173,82.3,132.3,0.2],[1265,408,178,160,82.3,153.2,0.3],[1445,408,178,148,83.9,172.6,0.4],[1625,408,179,136,85.5,191.9,0.5],[1806,408,181,131,87.1,198.4,0.68],[1989,408,181,131,88.7,198.4,0.76],[2172,408,181,131,90.3,198.4,0.84],[0,605,183,132,90.3,196.8,0.92],[185,605,183,132,91.9,196.8,1.0]],"6":[[370,605,174,198,80.6,87.1,0.1],[546,605,171,198,83.9,83.9,0.2],[719,605,180,203,83.9,74.2,0.28],[901,605,175,201,85.5,71.0,0.5],[1078,605,181,201,80.6,67.7,0.6],[1261,605,189,202,77.4,62.9,0.7],[1452,605,197,202,74.2,59.7,0.8],[1651,605,205,204,71.0,54.8,0.9],[1858,605,214,205,66.1,50.0,1.0]],"7":[[2074,605,178,187,80.6,109.7,0.1],[0,812,181,176,82.3,125.8,0.2],[183,812,184,164,83.9,143.5,0.3],[369,812,187,153,85.5,161.3,0.4],[558,812,191,142,87.1,179.0,0.5],[751,812,197,127,88.7,211.3,0.68],[950,812,199,117,90.3,225.8,0.76],[1151,812,201,111,91.9,235.5,0.84],[1354,812,204,108,93.5,238.7,0.92],[1560,812,207,105,93.5,241.9,1.0]],"8":[[1769,812,175,196,80.6,93.5,0.1],[1946,812,175,194,82.3,96.8,0.2],[2123,812,176,194,82.3,98.4,0.3],[0,1010,177,192,83.9,101.6,0.4],[179,1010,177,191,85.5,103.2,0.5],[358,1010,177,188,87.1,104.8,0.6],[537,1010,178,186,87.1,108.1,0.7],[717,1010,179,185,88.7,109.7,0.8],[898,1010,179,183,90.3,112.9,0.9],[1079,1010,179,182,91.9,114.5,1.0]]}};
export function madarak(k, alap, nyugi) {
  const g = k.getContext('2d'), M = k.width / 400, OX = 40, OY = 320; let t = 0;
  const uj = (A, x, y, mag, cella, elsok) => ({A, x, y, s: mag / cella, sor: [], var: elsok, t: 0, f: '1', u: 0, dy: 0, kep: null});
  const h = uj(HA, 256, 558, 186, 344, 1.5), r = uj(RE, 139, 561, 96, 322, 2.6);   // a talpak helye a díszleten
  kepet(alap + 'kep/hattyu.webp').then(i => { h.kep = i; rajz(0); }); kepet(alap + 'kep/rece.webp').then(i => { r.kep = i; rajz(0); });
  /* egy mozdulat: [fázis, be, tartás, ki, mód]; mód: ling = ismétlődő mozgás a tartás alatt [legkisebb állás, másodpercenkénti ismétlés] */
  const MO = {h: {2: [.75, 1.3, .8], 3: [.42, 1.6, .45], 4: [.9, 2.4, .8], 5: [.35, 1.7, .5, [.62, 2.6]], 6: [.26, 1.1, .8], 7: [.32, 1.9, .5, [.62, 3.2]], 8: [.5, .35, .5]}, r: {2: [.45, 1.6, .5], 3: [.16, 1.3, .25, [.1, 3.4]], 4: [.3, 1.1, .4, [.55, 6]], 5: [.6, 1.5, .55, [.72, 2.4]], 6: [.2, .62, .35, [.55, 7]], 7: [.4, 2.6, .7], 8: [.36, .25, .4]}};
  const kezd = (m, n, f, azonnal) => { if (azonnal || !m.most) { m.most = {f: String(f), d: MO[n][f], t: 0}; m.sor.length = 0; } else m.sor.push(f); };
  const ea = u => u * u * (3 - 2 * u);
  function lep(m, n, d) {
    if (!m.most) { m.f = '1'; m.u = 0; m.dy = 0; m.var -= d; if (m.sor.length) kezd(m, n, m.sor.shift()); else if (m.var <= 0) { const v = n === 'h' ? [2, 3, 4, 4, 3] : [2, 4, 5, 5, 3, 2]; let f; do f = v[Math.random() * v.length | 0]; while (f === m.utolso); m.utolso = f; m.var = 2.2 + Math.random() * 4.5; kezd(m, n, f); } return; }
    const o = m.most, [be, tart, ki, ling] = o.d; o.t += d; const q = o.t; let u;
    if (q < be) u = ea(q / be); else if (q < be + tart) { u = 1; if (ling) u = 1 - (1 - ling[0]) * (.5 - .5 * Math.cos((q - be) * ling[1] * 6.283)); } else if (q < be + tart + ki) { const e0 = ling ? 1 - (1 - ling[0]) * (.5 - .5 * Math.cos(tart * ling[1] * 6.283)) : 1; u = e0 * (1 - ea((q - be - tart) / ki)); } else { m.most = null; m.f = '1'; m.u = 0; m.dy = 0; return; }
    m.f = o.f; m.u = u; m.dy = 0;
    if (n === 'h' && o.f === '4') { if (u < .5) { m.f = '6'; m.u = u * 1.7; } else { m.f = '4'; m.u = (u - .5) * 2; if (q > be && q < be + tart) m.u = .9 + .1 * Math.sin(q * 9); } }   // hátrahúzza a nyakát, majd hátrafordul
    if (n === 'r' && o.f === '6') { const p = Math.max(0, Math.min(1, (q - be * .5) / (be * .5 + tart + ki * .6))); m.dy = -46 * 4 * p * (1 - p); }                          // ijedt ugrás
  }
  function raj(m, i) {
    if (!m.kep) return; const L = m.A.f[m.f]; let c = m.A.f['1'][0]; if (m.f !== '1' && m.u > .05) { let b = m.u; for (const x of L) { const e = Math.abs(x[6] - m.u); if (e < b) { b = e; c = x; } } }
    const s = m.s, q = s / m.A.m, le = 1 + .0055 * Math.sin(t * (i ? 2.3 : 1.6) + i), X = (m.x - OX) * M, Y = (m.y - OY) * M, w = c[2] * q * M, hh = c[3] * q * M, dx = (c[4] - m.A.talp[0]) * s * M, dy = (c[5] - m.A.talp[1]) * s * M, av = (i ? 42 : 72) * M, tav = 1 + m.dy / 90;
    g.save(); g.translate(X + (i ? 12 : 14) * M, Y + 3 * M); g.scale(1, .19); const G = g.createRadialGradient(0, 0, 0, 0, 0, av); G.addColorStop(0, `rgba(40,14,4,${.5 * tav})`); G.addColorStop(.55, `rgba(40,14,4,${.24 * tav})`); G.addColorStop(1, 'rgba(40,14,4,0)'); g.fillStyle = G; g.beginPath(); g.arc(0, 0, av, 0, 7); g.fill(); g.restore();
    g.save(); g.globalAlpha = .1 * tav; g.translate(X, Y + 5 * M - m.dy * M * .4); g.scale(1, -.42); g.drawImage(m.kep, c[0], c[1], c[2], c[3], dx, dy, w, hh); g.restore();
    g.save(); g.translate(X, Y + m.dy * M); g.scale(1, le); g.drawImage(m.kep, c[0], c[1], c[2], c[3], dx, dy, w, hh); g.restore();
  }
  function rajz(d) { t += d; lep(r, 'r', d); lep(h, 'h', d); g.clearRect(0, 0, k.width, k.height); raj(r, 1); raj(h, 0); }
  const fut = hurok(rajz, 40);
  /* a belépő jelenet pillanatai: [másodperc, ki, melyik fázis] */
  const JEL = [[.35, 'h', 2], [.8, 'r', 2], [6.45, 'h', 6], [6.55, 'r', 6], [8.6, 'r', 7], [9.1, 'h', 6], [14.3, 'h', 3], [18.05, 'h', 7], [18.2, 'r', 3], [20.4, 'h', 7], [21, 'r', 3], [24.5, 'r', 4], [31.4, 'h', 5], [31.7, 'r', 8]];
  return {fut: v => { if (!nyugi) fut(v); }, lep: () => { kezd(h, 'h', 8, 1); kezd(r, 'r', 8, 1); r.sor.push(3); }, nez: () => { if (!h.most || h.most.f !== '3') kezd(h, 'h', 3, 1); }, jelenet: (a, b) => { for (const [q, m, f] of JEL) if (a < q && b >= q) kezd(m === 'h' ? h : r, m, f, 1); if (b < 33) { h.var = Math.max(h.var, 1.5); r.var = Math.max(r.var, 1.8); } }, kocka: d => rajz(d), kezd: (m, f) => kezd(m === 'h' ? h : r, m, f, 1), h, r};
}
