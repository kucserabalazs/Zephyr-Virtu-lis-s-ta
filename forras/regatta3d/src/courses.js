/* Pályák: 10 pályaforma × 20 balatoni helyszín. MINDEN pályán legalább 3 kerülőbója van (Balázs, 2026-12-23).
   Pályakoordináta: u = jobbra, v = széllel szemben (méter), a rajtvonal közepe a (0, 0) pont. Oldal: "P" = balkézről hagyjuk, "S" = jobbkézről. */
import { R, brg, angd, clamp } from "./util.js";

/* A pályaformák a pályaversenyzés szabványos pályái (háromszög, olimpiai, fel-le, trapéz belső/külső kör). Balázs, 2026-12-23: „a pályaverseny
   szabályainak megfelelően legyenek kiépítve” – ezért nincs csillag, nyolcas, pillangó, szlalom. Minden bóját balkézről kerülünk (bal oldalon hagyjuk),
   a rajtvonal merőleges a szélre és az alsó bója alatt van, a felső bója a rajtvonallal szemben, a befutót kék zászlós célhajó és célbója jelzi.
   A befutó sehol nem eshet a rajt utáni mezőny útjába: a cirkálva befutós pályákon fent, a felső bója mellett van; a többin a rajtvonal végén túl, a rajt után
   jobbcsapáson (balra) vagy balcsapáson (jobbra) 44 fokban induló hajók útján kívül.
   marks: [u, v, felirat]; route: bóják sorrendben, ["G", bal, jobb] = kapu; fin: [u, v, átlépés iránya fokban a széliránytól: 0 = szélbe, 180 = hátszélben, 90 = jobbra raumban] */
const LV = 62, H = (U) => U - LV;
const tri = (U) => [[0, U, "1"], [-.5 * H(U), LV + H(U) / 2, "2"], [0, LV, "3"]], fel = (U) => [.30 * U, LV + .80 * H(U), 0];
const wl = (U) => [[0, U, "1"], [-50, U - 7, "1a"]], G2 = [[24, LV + 4, "2s"], [-24, LV + 4, "2p"]], le = (U, L) => [L / 2 + 47, 14, 180];
const trp = (U) => [[.2 * U, U, "1"], [-.4 * U, LV + .8 * H(U), "2"]], TX = .62, tf = (U, L) => [-(L / 2 + 40), 6, 109];
export const TYPES = {
  haromszog: { n: "Háromszögpálya", d: "Cirkálás az 1-es bójáig, két raum szakasz a szárnybóján (2) át, majd cirkálva a befutó.", marks: tri, route: [0, 1, 2], fin: fel },
  olimpiai: { n: "Olimpiai háromszög", d: "Egy háromszög, utána egy fel-le kör – a klasszikus olimpiai pálya.", marks: tri, route: [0, 1, 2, 0, 2], fin: fel },
  ketharomszog: { n: "Dupla háromszögpálya", d: "Két teljes kör a háromszögön: minden körben cirkálás és két raum szakasz.", marks: tri, route: [0, 1, 2, 0, 1, 2], fin: fel },
  haromfel: { n: "Háromszög – fel-le – háromszög", d: "A leghosszabb klasszikus pálya: háromszög, fel-le kör, újabb háromszög.", marks: tri, route: [0, 1, 2, 0, 2, 0, 1, 2], fin: fel },
  felle: { n: "Fel-le pálya kapuval", d: "Az 1-es bója után az 1a terelőbóját is meg kell kerülni, alul a kapun kell átmenni. Befutó hátszélben.", marks: (U) => [...wl(U), ...G2], route: [0, 1, ["G", 2, 3], 0, 1], fin: le },
  felle3: { n: "Fel-le pálya, három kör", d: "Háromszor fel a szélbe, terelőbója, kétszer kapu. Befutó hátszélben.", marks: (U) => [...wl(U), ...G2], route: [0, 1, ["G", 2, 3], 0, 1, ["G", 2, 3], 0, 1], fin: le },
  felleb: { n: "Fel-le pálya alsó bójával", d: "Két kör az 1-es bója, az 1a terelőbója és a 2-es alsó bója körül, befutó cirkálva.", marks: (U) => [...wl(U), [0, LV, "2"]], route: [0, 1, 2, 0, 1, 2], fin: fel },
  feller: { n: "Fel-le pálya raum befutóval", d: "Két kör terelőbójával és kapuval, az utolsó alsó bója után gyors raum szakasz a célig.", marks: (U) => [...wl(U), ...G2], route: [0, 1, ["G", 2, 3], 0, 1, 3], fin: (U, L) => [L / 2 + 67, 36, 103] },
  trapez: { n: "Trapézpálya", d: "Cirkálás, raum, hátszél, végül raum befutó: minden szakaszon más vitorlaállás kell.", marks: (U) => [...trp(U), [-TX * U, 34, "3"]], route: [0, 1, 2], fin: tf },
  trapezk: { n: "Trapézpálya, külső kör", d: "Az 1-es és a 2-es bója után a külső fel-le kör következik a 3-as kapun át, befutó raumban.", marks: (U) => [...trp(U), [-TX * U + 24, 36, "3s"], [-TX * U - 24, 36, "3p"]], route: [0, 1, ["G", 2, 3], 1, 3], fin: tf },
  trapezb: { n: "Trapézpálya, belső kör", d: "Először a belső fel-le kör a 4-es kapun át, azután a raum szakasz a 2-esig, hátszél a 3-asig, befutó raumban.", marks: (U) => [...trp(U), [-TX * U, 34, "3"], [.2 * U + 24, LV + 4, "4s"], [.2 * U - 24, LV + 4, "4p"]], route: [0, ["G", 3, 4], 0, 1, 2], fin: tf }
};

/* 20 helyszín. id: a kép száma; ty: pályaforma; U: a felső bója távolsága a rajtvonaltól (m); kn: szél; sh: szélforgás (fok); g: pöffösség 0–4;
   ax: a szél iránya a parthoz képest (0 = a part felől fúj); tod: [kezdő, záró óra] – futam közben is halad az idő; sky: felhőzet */
export const PLACES = [
  { id: "02", n: "Zamárdi", sub: "hajnal", ty: "haromszog", U: 240, kn: 9, sh: 4, g: 1, ax: 10, tod: [6.0, 8.0], sky: "fatyol", tip: "Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés." },
  { id: "08", n: "Balatonfüred", sub: "délelőtt", ty: "trapez", U: 265, kn: 11, sh: 5, g: 1, ax: -14, tod: [9.5, 11.5], sky: "gomoly", tip: "A trapéz minden oldalán más vitorlaállás kell. A raum szakaszon húzd fel a spinakkert!" },
  { id: "01", n: "Tihany", sub: "aranyóra", ty: "olimpiai", U: 235, kn: 12, sh: 6, g: 2, ax: 0, tod: [17.7, 19.4], sky: "fatyol", tip: "A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni." },
  { id: "05", n: "Balatonboglár", sub: "este", ty: "felle", U: 235, kn: 12, sh: 6, g: 1, ax: 18, tod: [19.2, 20.7], sky: "este", tip: "A felső bójánál a balcsapáson érkezők nem kapnak elsőbbséget: nézd, ki van jobbcsapáson!" },
  { id: "03", n: "Badacsony", sub: "délután", ty: "trapezk", U: 255, kn: 14, sh: 7, g: 2, ax: -8, tod: [15, 17.6], sky: "gomoly", tip: "A 2-es bóját kétszer kell megkerülni, köztük a kapu bármelyik oldala jó." },
  { id: "04", n: "Siófok", sub: "éjszaka", ty: "haromszog", U: 265, kn: 11, sh: 6, g: 1, ax: 12, tod: [21.6, 23], sky: "csillag", tip: "Éjszakai futam a kikötő előtt: a bóják villognak." },
  { id: "06", n: "Szigliget", sub: "párás reggel", ty: "felleb", U: 225, kn: 8, sh: 11, g: 2, ax: 6, tod: [6.4, 8.4], sky: "para", tip: "Gyenge, forgolódó szél – figyeld a szélműszert!" },
  { id: "12", n: "Csopak", sub: "nappal", ty: "trapezb", U: 260, kn: 14, sh: 7, g: 2, ax: -20, tod: [11, 13], sky: "gomoly", tip: "Először a belső kört kell megtenni, csak utána jön a 2-es bója." },
  { id: "13", n: "Keszthely", sub: "naplemente", ty: "feller", U: 230, kn: 12, sh: 7, g: 2, ax: 15, tod: [18.6, 20.3], sky: "este", tip: "Az utolsó alsó bója után rövid, gyors raum szakasz visz a célba." },
  { id: "10", n: "Fonyód", sub: "nappal", ty: "ketharomszog", U: 240, kn: 14, sh: 8, g: 2, ax: 0, tod: [13, 15.2], sky: "fatyol", tip: "Két kör a háromszögön: a szárnybójánál halzolni kell." },
  { id: "15", n: "Révfülöp", sub: "alkony", ty: "olimpiai", U: 245, kn: 12, sh: 8, g: 2, ax: -10, tod: [19, 20.6], sky: "este", tip: "A háromszög után egy teljes fel-le kör jön, csak azután a befutó." },
  { id: "09", n: "Szántódi rév", sub: "zápor után", ty: "trapezk", U: 270, kn: 16, sh: 8, g: 3, ax: 24, tod: [16.2, 18.2], sky: "zapor", tip: "Friss, pöffös szél a zápor után." },
  { id: "16", n: "Balatonföldvár", sub: "éjszaka", ty: "felle", U: 245, kn: 13, sh: 8, g: 2, ax: -12, tod: [21.8, 23.2], sky: "csillag", tip: "Éjszakai fel-le pálya a völgyhíd fényei alatt." },
  { id: "07", n: "Tanúhegyek", sub: "viharos fények", ty: "ketharomszog", U: 250, kn: 18, sh: 10, g: 3, ax: 8, tod: [14, 16.4], sky: "zapor", tip: "Erős, pöffös szél a Szent György-hegy és a Gulács előtt." },
  { id: "17", n: "Balatonlelle", sub: "este", ty: "feller", U: 240, kn: 13, sh: 8, g: 2, ax: 5, tod: [20.2, 21.8], sky: "este", tip: "Esti fel-le pálya a nyári ünnep fényeinél." },
  { id: "18", n: "Balatongyörök", sub: "alkony", ty: "haromfel", U: 225, kn: 14, sh: 9, g: 2, ax: -16, tod: [18.9, 20.6], sky: "este", tip: "Hosszú pálya a Szépkilátó alatt: nyolc kerülés, oszd be a kockázatot!" },
  { id: "14", n: "Balatonalmádi", sub: "holdfény", ty: "felleb", U: 245, kn: 15, sh: 9, g: 3, ax: 14, tod: [22, 23.5], sky: "csillag", tip: "Holdfényes fel-le pálya az Óvári-kilátó alatt." },
  { id: "20", n: "Vonyarcvashegy", sub: "naplemente", ty: "trapezb", U: 270, kn: 16, sh: 10, g: 3, ax: -6, tod: [18.3, 20.2], sky: "gomoly", tip: "Trapézpálya a Szent Mihály-kápolna alatt, erősödő széllel." },
  { id: "11", n: "Balatonkenese", sub: "vihar előtt", ty: "felle3", U: 235, kn: 22, sh: 12, g: 4, ax: 10, tod: [16.5, 18.4], sky: "vihar", tip: "Viharos szél! A hajó nagyon gyors, de a pöffök erősek." },
  { id: "19", n: "Balatonvilágos", sub: "döntő – éjszaka", ty: "haromfel", U: 245, kn: 17, sh: 11, g: 3, ax: 0, tod: [20.6, 22.6], sky: "csillag", tip: "A nagydöntő: a leghosszabb pálya, erős szél a magaspart alatt." }
];
PLACES.forEach((p, i) => { p.i = i; p.t = TYPES[p.ty]; p.nr = TYPES[p.ty].route.length; });

/* a pálya felépítése világkoordinátában */
export function buildCourse(P, n) {
  const T = P.t, U = P.U, ax = P.ax * R, ca = Math.cos(ax), sa = Math.sin(ax);
  const W = (u, v) => [u * ca + v * sa, u * sa - v * ca];      /* v (széllel szemben) → a szél iránya: (sin ax, −cos ax) */
  const marks = T.marks(U).map((q, i) => { const w = W(q[0], q[1]); return { i, x: w[0], z: w[1], n: q[2], k: "kerulo" }; });
  const L = Math.max(66, n * 5.7 + 12);
  const pin = W(-L / 2, 0), rc = W(L / 2, 0);
  const f = T.fin(U, L), FL = 19, fd = f[2] * R, fc = W(f[0], f[1]), fx0 = Math.sin(ax + fd), fz0 = -Math.cos(ax + fd), fa = [fc[0] + fz0 * FL, fc[1] - fx0 * FL], fb = [fc[0] - fz0 * FL, fc[1] + fx0 * FL];
  const C = { P, T, U, ax, marks, L, W, wdir: ax, start: { a: { x: pin[0], z: pin[1] }, b: { x: rc[0], z: rc[1] }, dx: Math.sin(ax), dz: -Math.cos(ax) }, finish: { a: { x: fa[0], z: fa[1] }, b: { x: fb[0], z: fb[1] }, dx: fx0, dz: fz0, dir: f[2], up: f[2] === 0 } };
  /* útvonal */
  const rt = T.route.map((q) => q[0] === "G" ? { gate: [marks[q[1]], marks[q[2]]], x: (marks[q[1]].x + marks[q[2]].x) / 2, z: (marks[q[1]].z + marks[q[2]].z) / 2 } : { m: marks[q], x: marks[q].x, z: marks[q].z, s: 1 });
  const mid = { x: (C.finish.a.x + C.finish.b.x) / 2, z: (C.finish.a.z + C.finish.b.z) / 2 }; rt.push({ fin: true, x: mid.x, z: mid.z });
  let prev = { x: 0, z: 0 };
  rt.forEach((r, i) => {
    const nx = rt[i + 1]; r.i = i; r.px = prev.x; r.pz = prev.z; let dx = r.x - prev.x, dz = r.z - prev.z; const l = Math.hypot(dx, dz); dx /= l; dz /= l; r.len = l; r.d1 = [dx, dz];
    if (nx) { let ex = nx.x - r.x, ez = nx.z - r.z; const q = Math.hypot(ex, ez); ex /= q; ez /= q; r.d2 = [ex, ez]; r.turn = angd(brg(ex, ez) - brg(dx, dz)); }
    if (r.m) { r.n1 = [-dz * r.s, dx * r.s]; r.n2 = [-r.d2[1] * r.s, r.d2[0] * r.s]; r.turnOk = r.s > 0 ? -r.turn : r.turn; if (r.turnOk < -15 * R) r.turnOk += 2 * Math.PI; r.pass = false; }
    if (r.gate) { /* a kapu vonalára merőleges irány, az átmenés felé */ const [a, b] = r.gate, l1 = Math.hypot(b.x - a.x, b.z - a.z), gx = (b.z - a.z) / l1, gz = -(b.x - a.x) / l1, k = gx * dx + gz * dz < 0 ? -1 : 1; r.gn = [gx * k, gz * k]; }
    r.h = brg(dx, dz); r.twa = Math.abs(angd(ax - r.h)); prev = r;
  });
  C.route = rt; C.rounds = T.route.length;
  /* határok */
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of [...marks, C.start.a, C.start.b, C.finish.a, C.finish.b]) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
  C.box = [x0 - 40, z0 - 40, x1 + 40, z1 + 60]; C.cx = (x0 + x1) / 2; C.cz = (z0 + z1) / 2; C.rad = Math.hypot(x1 - x0, z1 - z0) / 2 + 60;
  C.lenTot = rt.reduce((s, r) => s + r.len, 0);
  return C;
}
export { clamp };
