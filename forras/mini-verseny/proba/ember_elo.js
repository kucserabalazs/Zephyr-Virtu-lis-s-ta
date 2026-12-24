const V = window.V, { M4, RAD, Emberek, m3 } = V; let E, K;
const POZ = {
  all: { h: [0, .955, 0], hajl: .05, kJ: { d1: [.05, -1, .14], d2: [.3, -1, .02] }, kB: { d1: [-.05, -1, -.14], d2: [.2, -1, -.02] }, lJ: { c: [.02, .085, .12] }, lB: { c: [.05, .085, -.12] } },
  int: { h: [0, .955, 0], hajl: -.03, kJ: { d1: [.25, .55, 1], d2: [.1, 1, .1] }, kB: { c: [.22, .98, -.22] }, lJ: { c: [.02, .085, .14] }, lB: { c: [.0, .085, -.13] }, nez: [0, 1.6, 9] },
  ul: { h: [0, .55, 0], dol: -.12, hajl: .25, kJ: { c: [.3, .7, .2] }, kB: { c: [.3, .7, -.2] }, lJ: { c: [.45, .085, .13], p: [1, .8, .1] }, lB: { c: [.45, .085, -.13], p: [1, .8, -.1] } },
  korlat: { h: [0, .75, 0], dol: -.35, hajl: .45, kJ: { c: [.42, .95, .3] }, kB: { c: [.42, .95, -.3] }, lJ: { c: [.5, .28, .12], p: [1, .6, .05], log: true }, lB: { c: [.48, .28, -.12], p: [1, .6, -.05], log: true } },
  kormany: { h: [0, .93, 0], hajl: .12, kJ: { c: [.45, 1.15, .28] }, kB: { c: [.45, 1.15, -.28] }, lJ: { c: [.08, .085, .17] }, lB: { c: [-.1, .085, -.17] }, nez: [20, 2, 0] },
  guggol: { h: [-.12, .52, 0], dol: .25, hajl: .5, kJ: { c: [.45, .75, .15] }, kB: { c: [.5, .45, -.2] }, lJ: { c: [.18, .085, .16], p: [1, .5, .3] }, lB: { c: [-.22, .11, -.14], p: [1, -.1, -.3], saru: .5 }, nez: [3, .6, 0] },
  fut: { h: [0, .9, 0], hajl: .22, kJ: { d1: [.75, -.8, .1], d2: [.7, .55, -.1] }, kB: { d1: [-.8, -.8, -.1], d2: [.55, -.75, .1] }, lJ: { c: [-.42, .25, .09], p: [1, .1, .1], saru: .7 }, lB: { c: [.38, .1, -.09], p: [1, .3, -.1] } },
  uszik: { h: [0, .9, 0], dol: 1.35, hajl: -.15, kJ: { d1: [.3, 1, .2], d2: [.4, 1, .1] }, kB: { d1: [.2, -1, -.2], d2: [.4, -1, -.1] }, lJ: { d1: [.15, -1, .06], d2: [-.1, -1, .05] }, lB: { d1: [-.15, -1, -.06], d2: [-.35, -1, -.05] }, fejP: .75 },
};
window.meg = (mo, M, o) => {
  mo.lista.length = 0; if (!E) { E = new Emberek(mo, window.cs); if (o.L) E.fokep = o.L; K = [E.szereplo({ haj: "#4a3222", polo: "#f3f5f6", nadrag: "#24344d", cipo: "#e9ecee", sapka: "#f6f7f8", szemuveg: "#10141a" }), E.szereplo({ alak: "no", haj: "#8a5a2c", lofarok: "#8a5a2c", polo: "#c8232c", nadrag: "#1b2740", cipo: "#f0f0f0" }), E.szereplo({ alak: "gyerek", haj: "#c79a52", polo: "#2a66b8", nadrag: "#3a4350", cipo: "#d8392c", melleny: "#ff7a1a" }), E.szereplo({ haj: "#6b6b6b", szakall: "#77706a", polo: "#1f3f7a", ujj: 2, nadrag: "#d8d2c4", hosszu: true, cipo: "#3b2a1e", melleny: "#e0332b", kalap: "#e8d5a4" }), E.szereplo({ polo: "#e8481f", ujj: 2, nadrag: "#e8481f", hosszu: true, cipo: "#16181b", sisak: "#f3f3f3", plexi: "#122030", heveder: "#20242a" }), E.szereplo({ haj: "#2c211a", nadrag: "#1f5fae", felfujt: "#ffd21f" })]; }
  E.tiszta(); (o.em || []).forEach(([i, p, x, yaw, kieg]) => E.ad(K[i], M4.lanc(M4.tol(x, o.y0 || 0, 0), M4.fy(yaw * RAD)), { ...POZ[p], ...(kieg || {}) }));
};
