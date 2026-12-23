/* Pályák: 10 pályaforma × 20 balatoni helyszín. MINDEN pályán legalább 3 kerülőbója van (Balázs, 2026-12-23).
   Pályakoordináta: u = jobbra, v = széllel szemben (méter), a rajtvonal közepe a (0, 0) pont. Oldal: "P" = balkézről hagyjuk, "S" = jobbkézről. */
import { R, brg, angd, clamp } from "./util.js";

/* bóják: [név, u/U, v/U, oldal]; a „v” negatív értéke fix méter helyett az alsó bóják helye (LV) */
const LV = 62;
export const TYPES = {
  haromszog: { n: "Háromszögpálya", d: "Fel a szélbe, majd két gyors raum szakasz a szárnybóján át.",
    marks: (U) => [[0, U], [-.54 * U, .55 * U], [-.03 * U, LV]], route: [[0, "P"], [1, "P"], [2, "P"]], fin: (U) => [.2 * U, .5 * U, "fel"] },
  olimpiai: { n: "Olimpiai háromszög", d: "Egy háromszög, utána egy teljes fel-le kör – a klasszikus olimpiai pálya.",
    marks: (U) => [[0, U], [-.52 * U, .54 * U], [-.02 * U, LV]], route: [[0, "P"], [1, "P"], [2, "P"], [0, "P"], [2, "P"]], fin: (U) => [.22 * U, .48 * U, "fel"] },
  felle: { n: "Fel-le pálya terelőbójával és kapuval", d: "Felső bója, terelőbója, majd hátszélben a kapun át – kétszer.",
    marks: (U) => [[0, U], [-46, U - 9], [-18, LV + 6], [18, LV + 6]], route: [[0, "P"], [1, "P"], ["G", 2, 3], [0, "P"], [1, "P"]], fin: (U) => [.24 * U, .17 * U, "le"], gate: true },
  trapez: { n: "Trapézpálya", d: "Négy sarokbója: cirkálás, raum, hátszél és félszél is van benne.",
    marks: (U) => [[.17 * U, U], [-.42 * U, .84 * U], [-.42 * U, LV + 6], [.17 * U, LV + 22]], route: [[0, "P"], [1, "P"], [2, "P"], [3, "P"]], fin: (U) => [.17 * U, .62 * U, "fel"] },
  nyolcas: { n: "Nyolcas pálya", d: "A mezőny középen keresztezi önmagát – nagyon figyelj az elsőbbségre!",
    marks: (U) => [[-.31 * U, .96 * U], [.31 * U, .28 * U], [.31 * U, .96 * U], [-.31 * U, .28 * U]], route: [[0, "S"], [1, "P"], [2, "P"], [3, "S"]], fin: (U) => [0, .72 * U, "fel"] },
  szlalom: { n: "Szlalompálya", d: "Hátszélben cikkcakk a bóják között, minden bójánál halzolás.",
    marks: (U) => [[.14 * U, U], [-.25 * U, .79 * U], [.25 * U, .6 * U], [-.25 * U, .41 * U], [.25 * U, .23 * U]], route: [[0, "P"], [1, "P"], [2, "S"], [3, "P"], [4, "P"]], fin: (U) => [.44 * U, .56 * U, "fel"] },
  csillag: { n: "Csillagpálya", d: "Öt bója, ötágú csillag alakban: minden szakaszon más irányból kapod a szelet.",
    marks: (U) => { const c = .57 * U, r = .43 * U; return [90, 162, 234, 306, 18].map((a) => [r * Math.cos(a * R), c + r * Math.sin(a * R)]); }, route: [[0, "P"], [2, "P"], [4, "P"], [1, "P"], [3, "P"]], fin: (U) => [.09 * U, .62 * U, "fel"] },
  korut: { n: "Nagy körút", d: "Hat bója kígyózó vonalban – itt a pontos bójakerülés dönt.",
    marks: (U) => [[.04 * U, U], [-.44 * U, .82 * U], [-.27 * U, .56 * U], [-.5 * U, .27 * U], [0, .17 * U], [.42 * U, .37 * U]], route: [[0, "P"], [1, "P"], [2, "S"], [3, "P"], [4, "P"], [5, "P"]], fin: (U) => [.24 * U, .66 * U, "fel"] },
  pillango: { n: "Pillangópálya", d: "Két szárny: az elsőt balkézről, a másodikat jobbkézről kerüljük.",
    marks: (U) => [[0, U], [-.46 * U, .54 * U], [0, LV + 8], [.46 * U, .54 * U]], route: [[0, "P"], [1, "P"], [2, "P"], [0, "S"], [3, "S"], [2, "S"]], fin: (U) => [0, .52 * U, "fel"] },
  cikkcakk: { n: "Cikkcakk pálya", d: "Felfelé is bóják között kell haladni, a végén hosszú hátszél és befutó.",
    marks: (U) => [[-.26 * U, .42 * U], [.27 * U, .68 * U], [-.12 * U, U], [0, LV]], route: [[0, "S"], [1, "P"], [2, "P"], [3, "P"]], fin: (U) => [.2 * U, .46 * U, "fel"] }
};

/* 20 helyszín. id: a kép száma; ty: pályaforma; mir: tükrözve; U: szárhossz (m); kn: szél; sh: szélforgás (fok); g: pöffösség 0–4;
   ax: a szél iránya a parthoz képest (0 = a part felől fúj); tod: [kezdő, záró óra] – futam közben is halad az idő; sky: felhőzet */
export const PLACES = [
  { id: "02", n: "Zamárdi", sub: "hajnal", ty: "haromszog", U: 250, kn: 9, sh: 4, g: 1, ax: 10, tod: [5.3, 7.2], sky: "fatyol", tip: "Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés." },
  { id: "08", n: "Balatonfüred", sub: "délelőtt", ty: "trapez", U: 270, kn: 11, sh: 5, g: 1, ax: -14, tod: [9.5, 11.5], sky: "gomoly", tip: "A trapéz minden oldalán más vitorlaállás kell." },
  { id: "01", n: "Tihany", sub: "aranyóra", ty: "olimpiai", U: 235, kn: 12, sh: 6, g: 2, ax: 0, tod: [17.7, 19.4], sky: "fatyol", tip: "A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni." },
  { id: "05", n: "Balatonboglár", sub: "este", ty: "nyolcas", U: 260, kn: 12, sh: 6, g: 1, ax: 18, tod: [19.2, 20.7], sky: "este", tip: "A pálya közepén a szembejövők keresztezik az utadat: nézd, ki van jobbcsapáson!" },
  { id: "03", n: "Badacsony", sub: "délután", ty: "felle", U: 250, kn: 14, sh: 7, g: 2, ax: -8, tod: [15, 17.6], sky: "gomoly", tip: "A felső bója után a terelőbóját is meg kell kerülni, alul a kapu bármelyik oldala jó." },
  { id: "04", n: "Siófok", sub: "éjszaka", ty: "haromszog", mir: 1, U: 270, kn: 11, sh: 6, g: 1, ax: 12, tod: [21.6, 23], sky: "csillag", tip: "Éjszakai futam a kikötő előtt: a bóják villognak. Itt jobbkézről kerülünk!" },
  { id: "06", n: "Szigliget", sub: "párás reggel", ty: "korut", U: 250, kn: 8, sh: 11, g: 2, ax: 6, tod: [6.4, 8.4], sky: "para", tip: "Gyenge, forgolódó szél – figyeld a szélműszert!" },
  { id: "12", n: "Csopak", sub: "nappal", ty: "szlalom", U: 290, kn: 14, sh: 7, g: 2, ax: -20, tod: [11, 13], sky: "gomoly", tip: "Lefelé minden bójánál halzolni kell: fordulj időben!" },
  { id: "13", n: "Keszthely", sub: "naplemente", ty: "pillango", U: 235, kn: 12, sh: 7, g: 2, ax: 15, tod: [18.6, 20.3], sky: "este", tip: "Az első kört balkézről, a másodikat jobbkézről kerüljük." },
  { id: "10", n: "Fonyód", sub: "nappal", ty: "csillag", U: 290, kn: 14, sh: 8, g: 2, ax: 0, tod: [13, 15.2], sky: "fatyol", tip: "Ötágú csillag: a szakaszok keresztezik egymást." },
  { id: "15", n: "Révfülöp", sub: "alkony", ty: "cikkcakk", U: 290, kn: 12, sh: 8, g: 2, ax: -10, tod: [19, 20.6], sky: "este", tip: "Az első bójánál jobbra, a másodiknál balra fordulunk." },
  { id: "09", n: "Szántódi rév", sub: "zápor után", ty: "trapez", mir: 1, U: 280, kn: 16, sh: 8, g: 3, ax: 24, tod: [16.2, 18.2], sky: "zapor", tip: "Friss, pöffös szél a zápor után. Tükrözött trapéz: jobbkézről kerülünk." },
  { id: "16", n: "Balatonföldvár", sub: "éjszaka", ty: "olimpiai", mir: 1, U: 235, kn: 13, sh: 8, g: 2, ax: -12, tod: [21.8, 23.2], sky: "csillag", tip: "Éjszakai olimpiai pálya a völgyhíd fényei alatt." },
  { id: "07", n: "Tanúhegyek", sub: "viharos fények", ty: "nyolcas", mir: 1, U: 285, kn: 18, sh: 10, g: 3, ax: 8, tod: [14, 16.4], sky: "zapor", tip: "Erős, pöffös szél a Szent György-hegy és a Gulács előtt." },
  { id: "17", n: "Balatonlelle", sub: "este", ty: "felle", mir: 1, U: 255, kn: 13, sh: 8, g: 2, ax: 5, tod: [20.2, 21.8], sky: "este", tip: "Esti fel-le pálya a nyári ünnep fényeinél." },
  { id: "18", n: "Balatongyörök", sub: "alkony", ty: "korut", mir: 1, U: 270, kn: 14, sh: 9, g: 2, ax: -16, tod: [18.9, 20.6], sky: "este", tip: "Kígyózó pálya a Szépkilátó alatt: tervezd előre a következő bóját is!" },
  { id: "14", n: "Balatonalmádi", sub: "holdfény", ty: "szlalom", mir: 1, U: 300, kn: 15, sh: 9, g: 3, ax: 14, tod: [22, 23.5], sky: "csillag", tip: "Holdfényes szlalom az Óvári-kilátó alatt." },
  { id: "20", n: "Vonyarcvashegy", sub: "naplemente", ty: "csillag", mir: 1, U: 300, kn: 16, sh: 10, g: 3, ax: -6, tod: [18.3, 20.2], sky: "gomoly", tip: "Csillagpálya a Szent Mihály-kápolna alatt, erősödő széllel." },
  { id: "11", n: "Balatonkenese", sub: "vihar előtt", ty: "cikkcakk", mir: 1, U: 310, kn: 22, sh: 12, g: 4, ax: 10, tod: [16.5, 18.4], sky: "vihar", tip: "Viharos szél! A hajó nagyon gyors, de a pöffök erősek." },
  { id: "19", n: "Balatonvilágos", sub: "döntő – éjszaka", ty: "pillango", mir: 1, U: 275, kn: 17, sh: 11, g: 3, ax: 0, tod: [20.6, 22.6], sky: "csillag", tip: "A nagydöntő: két kör, két irány, erős szél a magaspart alatt." }
];
PLACES.forEach((p, i) => { p.i = i; p.t = TYPES[p.ty]; p.nr = TYPES[p.ty].route.length; });

const MARKC = ["1", "2", "3", "4", "5", "6", "7"];
/* a pálya felépítése világkoordinátában */
export function buildCourse(P, n) {
  const T = P.t, U = P.U, m = P.mir ? -1 : 1, ax = P.ax * R, ca = Math.cos(ax), sa = Math.sin(ax);
  const W = (u, v) => [u * ca + v * sa, u * sa - v * ca];      /* v (széllel szemben) → a szél iránya: (sin ax, −cos ax) */
  const marks = T.marks(U).map((q, i) => { const w = W(q[0] * m, q[1]); return { i, x: w[0], z: w[1], n: MARKC[i], k: "kerulo" }; });
  const L = Math.max(66, n * 5.7 + 12);
  const pin = W(-L / 2, 0), rc = W(L / 2, 0);
  const f = T.fin(U), FL = 19, fd = f[2] === "fel" ? 1 : -1, fa = W((f[0] - FL / U * 0) * m - FL, f[1]), fb = W(f[0] * m + FL, f[1]);
  const C = { P, T, U, ax, marks, L, W, wdir: ax, start: { a: { x: pin[0], z: pin[1] }, b: { x: rc[0], z: rc[1] }, dx: Math.sin(ax), dz: -Math.cos(ax) }, finish: { a: { x: fa[0], z: fa[1] }, b: { x: fb[0], z: fb[1] }, dx: Math.sin(ax) * fd, dz: -Math.cos(ax) * fd, up: fd > 0 } };
  /* útvonal */
  const rt = T.route.map((q) => q[0] === "G" ? { gate: [marks[q[1]], marks[q[2]]], x: (marks[q[1]].x + marks[q[2]].x) / 2, z: (marks[q[1]].z + marks[q[2]].z) / 2 } : { m: marks[q[0]], x: marks[q[0]].x, z: marks[q[0]].z, s: (q[1] === "P" ? 1 : -1) * m });
  const mid = { x: (C.finish.a.x + C.finish.b.x) / 2, z: (C.finish.a.z + C.finish.b.z) / 2 }; rt.push({ fin: true, x: mid.x, z: mid.z });
  let prev = { x: 0, z: 0 };
  rt.forEach((r, i) => {
    const nx = rt[i + 1]; r.i = i; r.px = prev.x; r.pz = prev.z; let dx = r.x - prev.x, dz = r.z - prev.z; const l = Math.hypot(dx, dz); dx /= l; dz /= l; r.len = l; r.d1 = [dx, dz];
    if (nx) { let ex = nx.x - r.x, ez = nx.z - r.z; const q = Math.hypot(ex, ez); ex /= q; ez /= q; r.d2 = [ex, ez]; r.turn = angd(brg(ex, ez) - brg(dx, dz)); }
    if (r.m) { r.n1 = [-dz * r.s, dx * r.s]; r.n2 = [-r.d2[1] * r.s, r.d2[0] * r.s]; r.turnOk = r.s > 0 ? -r.turn : r.turn; if (r.turnOk < -15 * R) r.turnOk += 2 * Math.PI; r.pass = r.turnOk < 12 * R; }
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
