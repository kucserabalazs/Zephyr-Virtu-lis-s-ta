const V = window.V, { M4, RAD, Vaszon, groszAlak, fockAlak, spiAlak, groszKep, fockKep, spiKep, szamKep, hullamJel, vlap } = V;
const RIG = { g: { nyak: [.9, 2.0, 0], fej: [.98, 12.15, 0], E: 3.95 }, f: { al: [4.78, 1.55, 0], fel: [1.12, 11.3, 0], L: 4.35, em: .55 }, s: { fej: [1.3, 12.2, 0], y0: 2.9, W: 3.3, D: 4.3, x0: 1.3 } };
let G, F, S, T;
window.meg = (mo, M, o) => {
  if (!G) { G = new Vaszon(mo, 14, 18); F = new Vaszon(mo, 14, 18); S = new Vaszon(mo, 22, 20);
    const v = "rgba(120,130,140,.30)"; T = { g: mo.kepbol(groszKep({ szin: "#eef0ef", varrat: v, lec: "rgba(70,80,92,.45)" })), f: mo.kepbol(fockKep({ szin: "#eef0ef", varrat: v, csikok: [[.18, .36, "#1d3a78"], [.54, .72, "#1d3a78"]] })), s: mo.kepbol(spiKep({ savok: [[.34, "#d3222c"], [.31, "#f4f5f4"], [.35, "#1f4fae"]], varrat: "rgba(20,30,60,.28)" })),
      j: mo.kepbol(vlap(256, 256, (g, w, h) => { hullamJel(g, w / 2, 58, 52, "#1d3a78"); g.fillStyle = "#1d3a78"; g.textAlign = "center"; g.font = '900 74px "Saira Semi Condensed","Arial Narrow",Arial'; g.fillText("HUN-527", w / 2, 196, w * .98); })) }; }
  const b = (o.b || 0) * RAD, st = { b, h: o.h == null ? 1 : o.h, l: o.l || 0, t: o.t || 1, cs: o.cs };
  if (o.gro !== 0) { G.szamol(groszAlak(RIG.g, st)); mo.vaszon(G, M, { kep: T.g, jel: T.j, jk: [.33, .52, .30, .105], at: .5 }); }
  if (o.g != null) { F.szamol(fockAlak(RIG.f, { g: o.g * RAD, h: o.fh == null ? st.h : o.fh, l: o.fl == null ? st.l : o.fl, ro: o.ro, t: st.t })); mo.vaszon(F, M, { kep: T.f, at: .5 }); }
  if (o.spi) { S.szamol(spiAlak(RIG.s, { fel: o.spi[0], ny: o.spi[1], old: o.spi[2], t: st.t, lb: o.spi[3] || 0 })); mo.vaszon(S, M, { kep: T.s, at: .75 }); }
  const bm = mo.mesh.bum || mo.modell(window.cs, "bum"); mo.test(bm, M4.lanc(M, M4.tol(...RIG.g.nyak), M4.fy(-b * -1), M4.egy()));
  if (o.spi && o.spi[1] > .3) { const r = mo.mesh.rud || mo.modell(window.cs, "rud"); mo.test(r, M4.lanc(M, M4.tol(1.15, 3, 0), M4.fy(-o.spi[2] * 68 * RAD))); }
};
