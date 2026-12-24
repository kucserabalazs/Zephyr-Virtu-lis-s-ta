/* A felbontás-igazító kipróbálása különféle gépeken: node teszt/utem.mjs */
import { Pace } from "../src/ui/pace.js";
const vs = (c, hz) => Math.max(1, Math.ceil(c / hz - .02)) * hz, R = () => .94 + Math.random() * .12;
const G = {
  "gyors gép": (s) => [vs(8 * s * s * R(), 16.67), 1.5],
  "gyors gép, 20–60 mp között a lap a háttérben (17–34 ms)": (s, t) => t > 20 && t < 60 ? [Math.random() < .45 ? 33.3 : 16.7, 1.5] : [vs(8 * s * s * R(), 16.67), 1.5],
  "gyors gép, 20–24 mp között 2 kép/mp, utána 10 mp vegyes": (s, t) => t > 20 && t < 24 ? [500, 1.5] : t < 34 && t >= 24 ? [Math.random() < .5 ? 33.3 : 16.7, 1.5] : [vs(8 * s * s * R(), 16.67), 1.5],
  "telefon takarékos módban (30 kép/mp)": (s) => [33.33, 4],
  "gyengébb videókártya (22 ms teljes felbontáson)": (s) => [vs((3 + 19 * s * s) * R(), 16.67), 3],
  "nagyon gyenge videókártya (60 ms)": (s) => [vs((14 + 46 * s * s) * R(), 16.67), 4],
  "lassú processzor (26 ms számítás)": (s) => [vs((26 + 3 * s * s) * R(), 16.67), 26],
  "120 Hz-es kijelző, gyors gép": (s) => [vs(5 * s * s * R(), 8.33), 1.5]
};
for (const [n, f] of Object.entries(G)) { const p = new Pace(); let t = 0, L = [], l = 1, sum = 0, lowT = 0; while (t < 300) { const [raw, js] = f(p.s, t); t += raw / 1000; p.tick(raw, t, js); if (p.s !== l) { L.push(t.toFixed(0) + "s:" + p.s.toFixed(2)); l = p.s; } if (p.s < .99) lowT += raw / 1000; } console.log(n + "\n   végén ×" + p.s.toFixed(2) + ", egyszerűbb fokozat kell: " + (p.bad ? "igen" : "nem") + ", csökkentett felbontás összesen " + lowT.toFixed(0) + " mp a 300-ból | " + L.slice(0, 16).join(" ")); }
/* rajzolási teher (ms teljes felbontáson) és kijelző-ütem szerint: hol áll meg, és mennyi a kimaradó képkocka az utolsó 100 másodpercben */
for (const [c, hz] of [[9, 60], [14.5, 60], [18, 60], [22, 60], [30, 60], [40, 60], [9, 120], [6, 120]]) { const p = new Pace(), T = 1000 / hz; let t = 0, m = 0, k = 0, ch = 0, l = 1; while (t < 400) { const raw = vs((2 + (c - 2) * p.s * p.s) * R(), T); t += raw / 1000; p.tick(raw, t, 2); if (t > 300) { k++; if (raw > T * 1.5) m++; } if (p.s !== l) { ch++; l = p.s; } } console.log(String(c).padStart(5) + " ms, " + h2(hz) + " → ×" + p.s.toFixed(2) + ", kimaradó képkocka " + (m / k * 100).toFixed(1) + "%, váltások száma " + ch); }
function h2(h) { return String(h).padStart(3) + " Hz"; }
