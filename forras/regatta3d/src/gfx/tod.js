/* Napszak: az óra szerint folyamatosan változó fények és színek (hajnal → dél → naplemente → éjszaka). Lineáris színtér. */
import { clamp, lerp, sstep, R } from "../util.js";
const h2l = (h) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); });
/* óra, zenit, közép, horizont, nap felőli izzás, napfény színe, napfény ereje, égi szórt fény, köd/pára, izzás ereje, éjszaka 0–1, parti nappali fény szorzó */
const K = [
  [0, "#050d24", "#0a1a42", "#15305f", "#15305f", "#a9c0ff", .25, "#1c3060", "#132a55", 0, 1, "#101b38"],
  [4.4, "#040a1e", "#0a1838", "#1a2f5c", "#23305c", "#9db8ff", .13, "#152649", "#14274e", .1, 1, "#0e1830"],
  [5.1, "#14264f", "#3c4f80", "#c98a7c", "#ff9a5c", "#ffb48a", .10, "#4a5a86", "#8a7f98", .75, .55, "#4c4c62"],
  [5.7, "#2c5290", "#7e9cc4", "#ffc49a", "#ffa055", "#ffa868", .95, "#7f95bd", "#d9b6a4", 1, .1, "#d8a68c"],
  [6.6, "#2f69ae", "#86b3dc", "#ffdcb4", "#ffc887", "#ffce98", 2.1, "#93b2da", "#e2cfbc", .8, 0, "#f4d0ab"],
  [8.2, "#2a6fc0", "#76b0e6", "#d8e9f2", "#fff0d2", "#ffe9cf", 2.8, "#9cc0ea", "#cfe1ee", .4, 0, "#fbeedd"],
  [11, "#1f66bd", "#5ea3e4", "#c2e0f4", "#fffaf0", "#fff5e8", 3.25, "#9fc6f0", "#c6def0", .22, 0, "#ffffff"],
  [15, "#2167bb", "#64a6e4", "#c9e2f2", "#fff4dc", "#fff0dc", 3.1, "#9fc4ec", "#cbdfec", .3, 0, "#fffaf0"],
  [17, "#2667b2", "#78abdc", "#f0dcb8", "#ffdc9c", "#ffdca4", 2.7, "#9ab4d8", "#dfd2bc", .6, 0, "#ffe6bd"],
  [18.4, "#2c5c9f", "#86a2c8", "#ffc882", "#ffae52", "#ffbc6a", 2.1, "#8f9fc2", "#e6bd92", 1, 0, "#ffc27c"],
  [19.3, "#2a4d8e", "#7f8bb4", "#eda27c", "#ff7a34", "#ff8e48", 1.15, "#7e88ad", "#cf9d8a", 1.15, .1, "#e88a58"],
  [19.9, "#1d3a74", "#566293", "#c07f78", "#ff6a3c", "#ff8a5e", .32, "#5c6995", "#8f7488", 1.0, .46, "#7a6070"],
  [20.5, "#122a5c", "#2f4680", "#66608f", "#c06a72", "#9fb2ee", .16, "#3d4f86", "#47507c", .5, .82, "#343d60"],
  [21.3, "#091a40", "#152b61", "#2a4380", "#33457f", "#a9c0ff", .24, "#263c6e", "#22396c", .08, 1, "#18264a"],
  [24, "#050d24", "#0a1a42", "#15305f", "#15305f", "#a9c0ff", .25, "#1c3060", "#132a55", 0, 1, "#101b38"]
].map((k) => k.map((v) => typeof v === "string" ? h2l(v) : v));
export const RISE = 5.45, SETT = 19.75;
export function tod(hr, sky, out) {
  hr = ((hr % 24) + 24) % 24; let i = 1; while (i < K.length - 1 && K[i][0] < hr) i++; const a = K[i - 1], b = K[i], t = clamp((hr - a[0]) / (b[0] - a[0]), 0, 1), q = t * t * (3 - 2 * t), m = (j) => a[j].map((v, k) => lerp(v, b[j][k], q)), s = (j) => lerp(a[j], b[j], q);
  const o = out || {}; o.hr = hr; o.zen = m(1); o.mid = m(2); o.hor = m(3); o.glow = m(4); o.sun = m(5); o.sunI = s(6); o.amb = m(7); o.fog = m(8); o.glowI = s(9); o.night = s(10); o.land = m(11);
  /* a nap útja: kel jobbra elöl, délben a nézőhöz képest hátul, lenyugszik balra elöl; éjjel a hold világít */
  const d = (hr - RISE) / (SETT - RISE), el = d >= 0 && d <= 1 ? 58 * Math.sin(Math.PI * d) : d < 0 ? d * 90 : (1 - d) * 90, az = lerp(66, 299, d); o.sunEl = el; o.sunAz = az; o.day = sstep(-2, 6, el);
  const se = clamp(el, -12, 90) * R, sa = az * R; o.sunDir = [Math.cos(se) * Math.sin(sa), Math.sin(se), -Math.cos(se) * Math.cos(sa)];
  const mh = hr < 12 ? hr + 24 : hr, md = (mh - 19) / 11, me = 14 + 34 * Math.sin(Math.PI * clamp(md, .06, .94)), ma = lerp(-38, 96, md); o.moonDir = [Math.cos(me * R) * Math.sin(ma * R), Math.sin(me * R), -Math.cos(me * R) * Math.cos(ma * R)];
  const mo = o.night > .7 || el < -1.5; o.key = mo ? o.moonDir : [o.sunDir[0], Math.max(o.sunDir[1], .045), o.sunDir[2]]; { const l = Math.hypot(...o.key); o.key = o.key.map((v) => v / l); } o.isMoon = mo;
  /* felhőzet hatása */
  const S = SKY[sky] || SKY.fatyol; o.cover = S.cover; o.dark = S.dark; o.soft = S.soft; o.stretch = S.st; o.cscale = S.sc; o.haze = S.haze; o.sunI *= S.sun; const dk = S.dark; if (dk) { const g = [.33, .38, .45], L = (c) => c[0] * .3 + c[1] * .55 + c[2] * .15; for (const k of ["zen", "mid", "hor", "amb", "fog"]) { const l = L(o[k]); o[k] = o[k].map((v, j) => lerp(v, l * g[j] * 2.1, dk * .62) * (1 - dk * .36)); } o.land = o.land.map((v) => v * (1 - dk * .33)); }
  return o;
}
/* cover: felhőborítás, soft: lágyság, st: elnyújtás, sc: méret, dark: sötét viharfelhő, haze: pára, sun: a napfény átjutása */
export const SKY = {
  gomoly: { cover: .47, soft: .2, st: 1, sc: 1, dark: 0, haze: .3, sun: 1 }, fatyol: { cover: .4, soft: .5, st: 2.6, sc: .8, dark: 0, haze: .35, sun: 1 }, este: { cover: .46, soft: .4, st: 2.3, sc: 1.1, dark: 0, haze: .4, sun: 1 },
  para: { cover: .33, soft: .55, st: 2, sc: .8, dark: 0, haze: 1, sun: .85 }, zapor: { cover: .62, soft: .24, st: 1.1, sc: .9, dark: .34, haze: .42, sun: .92 }, vihar: { cover: .84, soft: .32, st: 1.3, sc: .85, dark: .85, haze: .5, sun: .55 }, csillag: { cover: .3, soft: .42, st: 1.7, sc: 1, dark: 0, haze: .25, sun: 1 }
};
