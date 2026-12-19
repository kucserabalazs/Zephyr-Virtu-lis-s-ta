/* Zephyr Apartmanház – Vitorlás-regatta (stégjáték)
   2026-12-19 (Balázs): teljes újraírás. Felülről-ferdén nézett pálya, saját rajzolt, tiszta vízfelület, 20 balatoni helyszín
   (10 nappali, 10 esti/éjszakai), valódi bójakerülés (a bóját a jelzett oldalról teljesen meg kell kerülni), rajtvonal a
   zsűrihajó és a rajtbója között, gépi ellenfelek útjogszabályokkal, minden pálya előtt bemutató.
   Képek: img/regatta/ (ChatGPT; a Mac-en: BALATONI_UDULES.hu/REGATTA_KEPEK_2026-12-19).
   A játék keretét (vászon, vissza gomb, hang) a stegjatekok/index.html adja: window.ZRegatta(env) -> játékobjektum. */
(function () {
"use strict";
const TAU = Math.PI * 2, R = Math.PI / 180;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const angd = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const FONT = "Manrope, Arial, sans-serif";
/* háttérképek adatai: ref = a vízfelület kezdete a kivágott képen (0–1), ar = szélesség/magasság, col = a víz színei fentről le */
const BG = /*BG*/{"01":{"a":{"ref":0.7078,"ar":2.9968,"col":["#2e9ca1","#219786","#0b8a7a","#017464","#00514b"],"ramp":0.02},"ej":false,"f":{"ref":0.6858,"ar":6.2257,"col":["#389792","#208f88","#0d8676","#02786a","#00594d"],"ramp":0.02}},"02":{"a":{"ref":0.7483,"ar":2.5781,"col":["#4db2c5","#27a4a6","#0a958f","#017f75","#005551"],"ramp":0.02},"ej":false,"f":{"ref":0.6922,"ar":6.0837,"col":["#50b2c8","#3da2ab","#2a9c98","#0e8a85","#006968"],"ramp":0.02}},"03":{"a":{"ref":0.7483,"ar":2.5781,"col":["#29b1c7","#07a4ab","#019285","#01836d","#006556"],"ramp":0.02},"ej":false,"f":{"ref":0.7399,"ar":5.1447,"col":["#2ba4b7","#109a9e","#029390","#008675","#007263"],"ramp":0.02}},"04":{"a":{"ref":0.81,"ar":1.9442,"col":["#012f4c","#002b43","#002c44","#00263b","#002336"],"ramp":0.03},"ej":true,"f":{"ref":0.8159,"ar":3.6446,"col":["#003651","#00324b","#003048","#003149","#002d44"],"ramp":0.05}},"05":{"a":{"ref":0.7544,"ar":2.516,"col":["#034f7b","#014a70","#01486c","#004261","#01374f"],"ramp":0.03},"ej":true,"f":{"ref":0.7874,"ar":4.2105,"col":["#135b87","#07537c","#01496c","#014464","#003b54"],"ramp":0.05}},"06":{"a":{"ref":0.7996,"ar":2.0546,"col":["#7eb5d7","#4999c3","#2d86b0","#0e698b","#045977"],"ramp":0.03},"ej":false,"f":{"ref":0.8136,"ar":3.6866,"col":["#739aaf","#65a2c2","#408baf","#307da0","#17627c"],"ramp":0.05}},"07":{"a":{"ref":0.7587,"ar":2.4763,"col":["#4da9c8","#2292bd","#077da6","#026f93","#005775"],"ramp":0.03},"ej":false,"f":{"ref":0.7987,"ar":3.99,"col":["#5e9caa","#3b98b9","#2186a9","#097494","#016583"],"ramp":0.05}},"08":{"a":{"ref":0.7719,"ar":2.3408,"col":["#1f99c9","#0682b3","#016e98","#005d81","#005474"],"ramp":0.03},"ej":false,"f":{"ref":0.8014,"ar":3.9312,"col":["#288eb3","#138bb8","#0883b1","#01719a","#016686"],"ramp":0.05}},"09":{"a":{"ref":0.7715,"ar":2.3408,"col":["#0b91be","#017fb2","#016c99","#00628b","#00597e"],"ramp":0.03},"ej":false,"f":{"ref":0.8159,"ar":3.6446,"col":["#2597b9","#0d8bb4","#0582aa","#01769e","#016387"],"ramp":0.05}},"10":{"a":{"ref":0.7751,"ar":2.3064,"col":["#0695d1","#017bb5","#0174a6","#00638e","#005776"],"ramp":0.03},"ej":false,"f":{"ref":0.8039,"ar":3.8835,"col":["#2099c6","#0e8aba","#0581b0","#006b93","#006186"],"ramp":0.05}},"11":{"a":{"ref":0.7755,"ar":2.3007,"col":["#0c4d54","#09444c","#0b474e","#013637","#012b2b"],"ramp":0.03},"ej":false,"f":{"ref":0.808,"ar":3.7915,"col":["#2c666e","#2a646b","#225b62","#1f575d","#104747"],"ramp":0.05}},"12":{"a":{"ref":0.7567,"ar":2.496,"col":["#139ad5","#0387c2","#006f9a","#016992","#005775"],"ramp":0.03},"ej":false,"f":{"ref":0.8055,"ar":3.8462,"col":["#2098c1","#118cb8","#027ca8","#01729d","#006992"],"ramp":0.05}},"13":{"a":{"ref":0.8125,"ar":1.9204,"col":["#023379","#012561","#002058","#001e52","#00143a"],"ramp":0.03},"ej":true,"f":{"ref":0.8014,"ar":3.9312,"col":["#124b91","#094387","#013270","#002a63","#001d4a"],"ramp":0.05}},"14":{"a":{"ref":0.8088,"ar":1.9604,"col":["#011742","#00133b","#000d31","#000c2c","#000821"],"ramp":0.03},"ej":true,"f":{"ref":0.8244,"ar":3.4707,"col":["#07244b","#021c46","#00143b","#00153d","#000f33"],"ramp":0.05}},"15":{"a":{"ref":0.8024,"ar":2.0237,"col":["#021c4c","#011746","#00123f","#00113d","#000c2b"],"ramp":0.03},"ej":true,"f":{"ref":0.8065,"ar":3.8278,"col":["#072d66","#02255e","#011c52","#001444","#00103d"],"ramp":0.05}},"16":{"a":{"ref":0.805,"ar":1.9979,"col":["#001133","#000e32","#000b2b","#000a29","#000924"],"ramp":0.03},"ej":true,"f":{"ref":0.8244,"ar":3.4707,"col":["#011638","#001338","#000e30","#000f32","#000a28"],"ramp":0.05}},"17":{"a":{"ref":0.8076,"ar":1.9727,"col":["#000d32","#000c31","#000c2f","#000724","#000720"],"ramp":0.03},"ej":true,"f":{"ref":0.8244,"ar":3.4707,"col":["#011238","#001037","#000c2f","#000a2c","#000722"],"ramp":0.05}},"18":{"a":{"ref":0.8137,"ar":1.9087,"col":["#01113a","#000c34","#000b31","#000729","#000724"],"ramp":0.03},"ej":true,"f":{"ref":0.8322,"ar":3.3195,"col":["#001644","#001443","#00113e","#000e37","#00092e"],"ramp":0.05}},"19":{"a":{"ref":0.816,"ar":1.8858,"col":["#000a2a","#000828","#000624","#000624","#00051f"],"ramp":0.03},"ej":true,"f":{"ref":0.8256,"ar":3.4483,"col":["#001032","#000e31","#000c2d","#000a29","#000723"],"ramp":0.05}},"20":{"a":{"ref":0.7999,"ar":2.0501,"col":["#010e37","#000930","#00072a","#000627","#000522"],"ramp":0.03},"ej":true,"f":{"ref":0.8276,"ar":3.4043,"col":["#01123e","#000d35","#00092d","#00092d","#000524"],"ramp":0.05}}}/*BG*/;
/* a 20 pálya: [kép, név, napszak, pályatípus, a felső bója távolsága (m), szél (csomó), szélerő, szélforgás (°), szélfoltok, ellenfelek, ellenfelek tudása, megjegyzés] */
const COURSES = [
  ["02", "Zamárdi", "hajnal", "A", 250, 8, .88, 4, 0, 3, .86, "Gyenge, egyenletes szél – ideális bemelegítés a Kőhegy alatt."],
  ["04", "Siófok", "éjszaka", "A", 260, 10, .94, 5, 0, 3, .88, "Éjszakai futam a kikötő előtt: a bóják világítanak."],
  ["01", "Tihany", "napnyugta", "A", 280, 11, .98, 6, 1, 3, .9, "A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni."],
  ["05", "Balatonboglár", "este", "A", 280, 12, 1, 6, 1, 4, .9, "Este a Gömbkilátó színes fényei alatt."],
  ["08", "Balatonfüred", "nappal", "B", 290, 12, 1, 7, 1, 4, .91, "Új elem: a felső bója után a piros-fehér terelőbóját is meg kell kerülni."],
  ["13", "Keszthely", "este", "B", 290, 11, .98, 7, 1, 4, .92, "Esti futam a keszthelyi móló előtt."],
  ["03", "Badacsony", "nappal", "B", 300, 14, 1.05, 8, 2, 4, .93, "Élénk szél a Badacsony alatt."],
  ["14", "Balatonalmádi", "éjszaka", "B", 300, 13, 1.02, 8, 2, 4, .93, "Holdfényes éjszaka az Óvári-kilátó alatt."],
  ["06", "Szigliget", "párás reggel", "C", 250, 7, .86, 12, 1, 4, .94, "Két kör. Gyenge, forgolódó szél – figyeld a széljelzőt!"],
  ["15", "Révfülöp", "este", "C", 260, 12, 1, 8, 2, 4, .94, "Két kör: a felső bója után az alsót is meg kell kerülni."],
  ["09", "Szántódi rév", "eső után", "C", 270, 15, 1.08, 8, 2, 5, .95, "Friss szél a zápor után, a komp előtt."],
  ["16", "Balatonföldvár", "éjszaka", "C", 270, 13, 1.03, 9, 2, 5, .95, "Éjszaka a kőröshegyi völgyhíd alatt."],
  ["10", "Fonyód", "nappal", "D", 280, 14, 1.06, 8, 2, 5, .96, "Háromszögpálya: a felső bója után a bal oldali, majd az alsó bója következik."],
  ["17", "Balatonlelle", "éjszaka", "D", 280, 12, 1, 9, 2, 5, .96, "Háromszögpálya a tűzijáték fényeinél."],
  ["07", "Tanúhegyek", "nappal", "D", 300, 16, 1.1, 10, 3, 5, .97, "Erős, pöffös szél a Szent György-hegy és a Gulács előtt."],
  ["18", "Balatongyörök", "este", "D", 300, 13, 1.03, 10, 2, 5, .97, "Esti háromszögpálya a Szépkilátó alatt."],
  ["12", "Csopak", "nappal", "E", 280, 15, 1.08, 9, 3, 5, .98, "Hosszú futam: két kör, terelőbójával."],
  ["20", "Vonyarcvashegy", "este", "E", 280, 14, 1.05, 10, 3, 5, .98, "Hosszú esti futam a Szent Mihály-kápolna alatt."],
  ["11", "Balatonkenese", "vihar előtt", "C", 300, 22, 1.25, 12, 4, 5, .99, "Viharos szél! A hajó gyors, de a pöffök erősek."],
  ["19", "Balatonvilágos", "éjszaka", "E", 300, 16, 1.1, 11, 3, 5, 1, "A döntő: hosszú éjszakai futam a világosi magaspart alatt."]
].map((a, i) => ({ i, id: a[0], n: a[1], sub: a[2], ty: a[3], d: a[4], kn: a[5], ws: a[6], sh: a[7], gust: a[8], ai: a[9], sk: a[10], tip: a[11] }));
const CREW = [
  { n: "Zephyr", spr: "hajo1", main: ["#ee4a3d", "#a81d14"], band: null, spin: ["#ffffff", "#e2483d"], c: "#ff5546" },   /* a tulajdonos hajója: piros grósz, fehér spinakker */
  { n: "Kék Fecske", spr: "hajo2", main: ["#ffffff", "#ccd6e2"], band: "#1f4fa0", spin: ["#2a6fd6", "#ffffff"], c: "#4c8dff" },
  { n: "Sárga Szél", spr: "hajo3", main: ["#fffdf3", "#ddd5b8"], band: "#f2b233", spin: ["#f6bd2c", "#ffffff"], c: "#ffd23f" },
  { n: "Tihanyi Csillag", spr: "hajo4", main: ["#ffffff", "#cfd9d2"], band: "#2e7d32", spin: ["#2f9e44", "#fff36b"], c: "#4fcf6a" },
  { n: "Narancs Villám", spr: "hajo5", main: ["#ffffff", "#ddd2c8"], band: "#f07a1a", spin: ["#f58220", "#ffffff"], c: "#ff9838" },
  { n: "Lila Köd", spr: "hajo6", main: ["#ffffff", "#d6cfe2"], band: "#7a3fb8", spin: ["#8d55d6", "#ffd9ff"], c: "#b884ff" }
];
const POLAR = [[0, 0], [25, .05], [34, .3], [41, .68], [48, .83], [60, .92], [75, .98], [90, 1], [110, 1.03], [130, 1.02], [155, .96], [180, .8]];
function polar(a) { a = Math.abs(a) / R; for (let i = 1; i < POLAR.length; i++) if (a <= POLAR[i][0]) { const p = POLAR[i - 1], q = POLAR[i]; return lerp(p[1], q[1], (a - p[0]) / (q[0] - p[0])); } return .8; }
const V0 = 10.5, TURN = 62 * R, UA = 46 * R, DA = 22 * R;      /* alapsebesség (m/s), fordulási sebesség, cirkáló- és hátszélszög */
const LV = 14, HM = 17.5, MZ = 1.4, LB = 7;                    /* a hajó látszó hossza, árbóc, árbóc helye, bumm */
const DC = 260, PIT = 44 * R, SP = Math.sin(PIT), CP = Math.cos(PIT);   /* kamera: távolság és dőlés (50° – felülről-ferdén) */
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

window.ZRegatta = function (env) {
  const IMG = {}, TINT = {};
  const img = (n) => { let o = IMG[n]; if (!o) { o = IMG[n] = new Image(); o.src = env.src("img/regatta/" + n + ".webp"); } return o.complete && o.naturalWidth ? o : null; };
  ["hajo1", "hajo2", "hajo3", "hajo4", "hajo5", "hajo6", "b_ford", "b_rajt", "b_cel", "b_kapu", "zsuri", "tarcsa", "nyil", "g_bal", "g_jobb", "g_szunet", "panel"].forEach(img);
  /* éjszakai (sötétített) hajótest */
  const tint = (n) => { if (TINT[n]) return TINT[n]; const im = img(n); if (!im) return null; const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext("2d"); x.drawImage(im, 0, 0); x.globalCompositeOperation = "source-atop"; x.fillStyle = "rgba(6,16,58,.46)"; x.fillRect(0, 0, c.width, c.height); return (TINT[n] = c); };
  const KEY = "zephyr-regatta-v2";
  let SV = { best: {}, last: 0 }; try { SV = Object.assign(SV, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SV)); } catch (e) {} };
  const S = { mode: "title", ci: 0, t: 0, cd: 0, wd: 0, boats: [], route: [], marks: [], gusts: [], msg: null, btn: [], paused: false, endT: 0, selScroll: 0 };
  let C = COURSES[0], ME = null;
  const V = { W: 800, H: 600 }, cam = { x: 0, z: 0 }, ptr = {}, keys = {};
  S.ci = clamp(COURSES.findIndex((c) => !SV.best[c.id]), 0, COURSES.length - 1); if (S.ci < 0) S.ci = 0; C = COURSES[S.ci];

  /* ---------- vízfelület: két rétegű, ismétlődő fodormintázat ---------- */
  function mkTile(seed, light) {
    const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 170; i++) {
      const px = rnd() * 256, py = rnd() * 256, rx = 7 + rnd() * 26, ry = .9 + rnd() * 2.2, a = (light ? .1 : .08) + rnd() * (light ? .3 : .2), ro = (rnd() - .5) * .22;
      for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) {
        if (px + ox + rx < 0 || px + ox - rx > 256 || py + oy + 8 < 0 || py + oy - 8 > 256) continue;
        x.save(); x.translate(px + ox, py + oy); x.rotate(ro); x.scale(rx, ry);
        const gr = x.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, light ? `rgba(255,255,255,${a})` : `rgba(0,22,48,${a})`); gr.addColorStop(1, light ? "rgba(255,255,255,0)" : "rgba(0,22,48,0)");
        x.fillStyle = gr; x.beginPath(); x.arc(0, 0, 1, 0, TAU); x.fill(); x.restore();
      }
    }
    return c;
  }
  let LAY = null;
  function layers(g) { if (LAY) return LAY; LAY = [{ c: mkTile(7, false), m: 44 / 256, vz: 2.2, vx: .5, a: .9 }, { c: mkTile(91, true), m: 30 / 256, vz: 3.4, vx: -.3, a: 1 }, { c: mkTile(333, true), m: 74 / 256, vz: 1.5, vx: .9, a: .7 }]; LAY.forEach((L) => { L.p = g.createPattern(L.c, "repeat"); }); return LAY; }

  /* ---------- nézet és vetítés ---------- */
  function view(W, H) {
    const land = W >= H, d = BG[C.id][land ? "f" : "a"];
    V.W = W; V.H = H; V.land = land; V.d = d; V.bw = W * 1.06; V.bh = V.bw / d.ar; V.hor = d.ref * V.bh;
    V.yH = Math.round(Math.min(V.hor, (land ? (H < 480 ? .3 : .36) : .24) * H)); V.ramp = d.ramp * V.bw * (land ? .5635 : 1.777);
    V.ppm = clamp(Math.min(W, H) * .105, 50, 88) / LV; V.F = V.ppm * DC; V.cx = W / 2; V.cy = V.yH + (H - V.yH) * .6;
    V.col = d.col.map(hex); V.ej = BG[C.id].ej; V.fs = clamp(Math.min(W, H) * .042, 15, 22);
  }
  function proj(x, h, z) { const dz = z - cam.z, dep = Math.max(30, DC + dz * CP - h * SP), k = V.F / dep; return [V.cx + (x - cam.x) * k, V.cy - (h * CP + dz * SP) * k, k]; }
  function zAt(y) { const q = (V.cy - y) / V.F, den = SP - q * CP; return cam.z + (den < .04 ? 6000 : q * DC / den); }

  /* ---------- pálya felépítése ---------- */
  function build(ci) {
    S.ci = ci; C = COURSES[ci]; SV.last = ci; save();
    const n = C.ai + 1, Ls = Math.max(100, n * 28 + 20), D = C.d;
    S.pin = { x: -Ls / 2, z: 0, k: "pin", r: 3.2 }; S.rc = { x: Ls / 2 + 8, z: 1, k: "rc", r: 8.5 }; S.xL = -Ls / 2 + 3; S.xR = Ls / 2 + 1;
    const M1 = { x: 0, z: D, k: "ford", r: 3.6, nm: "1" }, O1 = { x: -48, z: D - 6, k: "kapu", r: 2.6, nm: "T" }, M2 = { x: 0, z: 52, k: "ford", r: 3.6, nm: "2" }, M3 = { x: -D * .44, z: D * .5 + 26, k: "kapu", r: 2.6, nm: "3" };
    let seq, marks;
    if (C.ty === "A") { seq = [M1]; marks = [M1]; }
    else if (C.ty === "B") { seq = [M1, O1]; marks = [M1, O1]; }
    else if (C.ty === "C") { seq = [M1, M2, M1]; marks = [M1, M2]; }
    else if (C.ty === "D") { M2.nm = "3"; M3.nm = "2"; seq = [M1, M3, M2, M1]; marks = [M1, M3, M2]; }
    else { seq = [M1, O1, M2, M1, O1]; marks = [M1, O1, M2]; }
    S.marks = marks; S.Bx = Math.max(Ls / 2 + 70, D * .56); S.zTop = D + 70; S.zBot = -95;
    S.route = seq.map((m, i) => {
      const P = i ? seq[i - 1] : { x: 0, z: 0 }, N = i < seq.length - 1 ? seq[i + 1] : { x: 0, z: 0 };
      let ax = P.x - m.x, az = P.z - m.z, bx = N.x - m.x, bz = N.z - m.z; const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz); ax /= la; az /= la; bx /= lb; bz /= lb;
      let ux = -(ax + bx), uz = -(az + bz); const lu = Math.hypot(ux, uz) || 1; ux /= lu; uz /= lu;
      return { m, ux, uz, ex: uz, ez: -ux, side: 1 };   /* u: a kanyar külső oldala felé mutat; e: a belépő oldal (bal kézről kerülésnél) */
    });
    S.stat = { col: 0, mark: 0 }; S.t = 0; S.cd = 20; S.wph = Math.random() * 9; S.wd = 0; S.finOpen = false; S.msg = null; S.endT = 0; S.res = null; S.paused = false; S.place = 1;
    S.gusts = []; for (let i = 0; i < C.gust; i++) S.gusts.push({ x: (Math.random() * 2 - 1) * S.Bx, z: Math.random() * (D + 120) - 40, r: 34 + Math.random() * 26, s: .16 + Math.random() * .1 });
    /* rajthelyek: a vonal mentén egyenletesen, hogy minden hajó elférjen */
    const slots = []; for (let i = 0; i < n; i++) slots.push(lerp(S.xL + 26, S.xR - 24, n > 1 ? i / (n - 1) : .5));
    const mine = 1 + Math.floor(Math.random() * Math.max(1, n - 2)), free = slots.filter((_, i) => i !== mine), order = [0, 1, 2, 3, 4].sort(() => Math.random() - .5);
    S.boats = [];
    for (let i = 0; i < n; i++) {
      const cr = CREW[i ? 1 + order[i - 1] : 0], sx = i ? free[i - 1] : slots[mine];
      S.boats.push({ i, me: !i, cr, x: i ? sx + 20 : sx + 6, z: i ? -50 - (i % 2) * 9 : -62, h: i ? 85 * R : -UA, v: i ? 4 : 2, rud: 0, twa: 0, thr: 1, skill: i ? C.sk * (.985 + Math.random() * .03) : 1, leg: 0, cnt: 0,
        started: false, ocs: false, fin: 0, tr: [], trT: 0, pen: 0, heel: 0, sd: 0, spin: 0, slotX: sx, dirM: 1, go: false, lastTack: -9, tk: 1, bob: Math.random() * 9, hit: 0, back: false });
    }
    ME = S.boats[0]; cam.x = ME.x; cam.z = ME.z + 30;
  }

  /* ---------- szél ---------- */
  function gustAt(x, z) { let f = 1; for (const q of S.gusts) { const d = Math.hypot(x - q.x, (z - q.z) * 1.25) / q.r; if (d < 1) f += q.s * (1 - d * d); } return f; }

  /* ---------- útjog: ki köteles kitérni? ---------- */
  function keepClear(b, o) {
    const tb = b.twa >= 0 ? 1 : -1, to = o.twa >= 0 ? 1 : -1;
    if (tb !== to) return tb < 0;                                   /* a bal csapáson (balról kapja a szelet) haladó tér ki */
    const rx = o.x - b.x, rz = o.z - b.z, al = rx * Math.sin(b.h) + rz * Math.cos(b.h);
    if (Math.abs(al) > 11) return al > 0;                            /* a hátulról érkező tér ki */
    return -(rx * Math.sin(S.wd) + rz * Math.cos(S.wd)) > 0;         /* azonos csapáson a szél felőli tér ki */
  }

  /* ---------- gépi kormányos ---------- */
  /* előrejelzés: ha a hajó a megadott irányba, a megadott sebességgel menne 6 másodpercig, mennyire közelít meg másokat? (>= 0: szabad az út)
     all = true: mindenkit figyel (forduláshoz); különben csak azokat, akiknek kitérni köteles, az útjogosoknál csak a közvetlen vészhelyzetet. */
  function mkSim(b, all) {
    const th = [], obs = [], own = !b.fin && b.started && b.leg < S.route.length ? S.route[b.leg].m : null;
    for (const o of S.boats) { if (o === b) continue; const rx = o.x - b.x, rz = o.z - b.z; if (Math.abs(rx) > 85 || Math.abs(rz) > 85) continue;
      const hh = !o.me && o.desH != null && Math.abs(angd(o.desH - o.h)) > 25 * R ? o.desH : o.h, sh = Math.sin(hh), ch = Math.cos(hh), ov = hh === o.h ? o.v : Math.max(o.v, 3.5);
      th.push({ x: o.x, z: o.z, vx: sh * ov, vz: ch * ov, sx: sh * 3.6, sz: ch * 3.6, give: all || (o.fin ? true : b.fin ? false : keepClear(b, o)) }); }
    for (const m of S.obst) if (Math.abs(m.x - b.x) < 60 && Math.abs(m.z - b.z) < 60) obs.push(m);
    if (!th.length && !obs.length) return null;
    return (h, sp) => { const vx = Math.sin(h) * sp, vz = Math.cos(h) * sp, ax = Math.sin(h) * 3.6, az = Math.cos(h) * 3.6; let worst = 99;
      for (let t = .4; t <= 6.01; t += .4) { const mx = b.x + vx * t, mz = b.z + vz * t;
        for (const q of th) { const lim = q.give ? 11 : (t < 2.2 ? 7.5 : 0); if (!lim) continue; const ox = q.x + q.vx * t, oz = q.z + q.vz * t;
          for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { const d = Math.hypot(mx + ax * sa - ox - q.sx * sb, mz + az * sa - oz - q.sz * sb) - lim; if (d < worst) worst = d; } }
        for (const m of obs) { const lim = m.r + (m === own ? 4.5 : 6.5); for (let sa = -1; sa <= 1; sa += 2) { const d = Math.hypot(mx + ax * sa - m.x, mz + az * sa - m.z) - lim; if (d < worst) worst = d; } }
        if (worst < -4) break; }
      return worst; };
  }
  /* fordulás / perdülés előtt körülnéz: szabad-e az út az új irányban? */
  function clearFor(b, hNew) { const sim = mkSim(b, true); return !sim || sim(hNew, Math.max(b.v * .8, 4)) >= 0; }
  function steerTo(b, tx, tz) {
    const dx = tx - b.x, dz = tz - b.z, dist = Math.hypot(dx, dz), bear = Math.atan2(dx, dz), be = angd(bear - S.wd), tack = b.twa >= 0 ? 1 : -1, can = S.t - b.lastTack > 3.2;
    if (Math.abs(be) < UA) {                                         /* széllel szemben van a cél: cirkálás */
      let tk = b.tk || tack; const lay = UA - 2.5 * R;
      if (can) {
        if (tk > 0 && (be > lay || b.x < -S.Bx + 30) && (b.x < -S.Bx + 9 || be > UA + 6 * R || clearFor(b, S.wd + UA))) { tk = -1; b.lastTack = S.t; }
        else if (tk < 0 && (be < -lay || b.x > S.Bx - 30) && (b.x > S.Bx - 9 || be < -UA - 6 * R || clearFor(b, S.wd - UA))) { tk = 1; b.lastTack = S.t; }
      }
      b.tk = tk; return S.wd - tk * UA;
    }
    const ga = angd(bear - (S.wd + Math.PI));
    if (Math.abs(ga) < DA && dist > 46) {                           /* pont hátszélben van a cél: hátszélszögben, perdülésekkel */
      let gk = b.gk || (tack > 0 ? 1 : -1); const lay = DA - 2.5 * R;
      if (can) {
        if (gk > 0 && (ga < -lay || b.x < -S.Bx + 26)) { gk = -1; b.lastTack = S.t; }
        else if (gk < 0 && (ga > lay || b.x > S.Bx - 26)) { gk = 1; b.lastTack = S.t; }
      }
      b.gk = gk; b.tk = 0; return S.wd + Math.PI + gk * DA;
    }
    b.tk = 0; b.gk = 0; return bear;
  }
  /* a gépi kormányos kívánt iránya: rajt, bójakerülés, cél */
  function aiCourse(b) {
    if (b.fin) return steerTo(b, clamp(b.x * .7 + (b.i - 2.5) * 14, -S.Bx + 30, S.Bx - 30), S.zBot - 60);
    if (!b.started) { if (b.z > 1.5 && !b.back) b.back = true; if (b.back && b.z < -16) b.back = false; return b.back ? steerTo(b, clamp(b.x, S.xL + 14, S.xR - 14), -30) : steerTo(b, clamp(b.slotX, S.xL + 12, S.xR - 12), 9); }
    if (b.leg >= S.route.length) return steerTo(b, clamp(b.x * .6, S.xL + 16, S.xR - 18), -10);
    /* bójakerülés: távolról a belépő oldal felé tart, a bója közelében körpályán megy a kerülés irányában, amíg teljesen meg nem kerülte –
       így mindig a jó oldalról kerül, és nem ér hozzá a bójához. Ahol a körpálya iránya szél ellen lenne, az a csapás marad, amelyik a bója felé visz. */
    const r = S.route[b.leg], m = r.m, px = b.x - m.x, pz = b.z - m.z, d = Math.hypot(px, pz) || 1, R0 = 20;
    if (d > 46) return steerTo(b, m.x + r.ex * R0 * 1.15, m.z + r.ez * R0 * 1.15);
    const rx = px / d, rz = pz / d, kr = clamp((R0 - d) / 8, -.55, 1.3), vx = -rz * r.side + kr * rx, vz = rx * r.side + kr * rz; let des = Math.atan2(vx, vz);
    if (Math.abs(angd(S.wd - des)) < UA) {
      const bx = vx - .5 * rx, bz = vz - .5 * rz, hA = S.wd - UA, hB = S.wd + UA, dA = Math.sin(hA) * bx + Math.cos(hA) * bz, dB = Math.sin(hB) * bx + Math.cos(hB) * bz;
      let tk = b.tk || (b.twa >= 0 ? 1 : -1); if (S.t - b.lastTack > 3 && ((tk > 0 && dB > dA + .25) || (tk < 0 && dA > dB + .25)) && clearFor(b, tk > 0 ? hB : hA)) { tk = -tk; b.lastTack = S.t; }
      b.tk = tk; des = tk > 0 ? hA : hB;
    } else { b.tk = 0; b.gk = 0; }
    return des;
  }
  function ai(b, dt) {
    let des, thr = b.fin ? .5 : 1;
    if (S.mode === "count") {
      const px = b.slotX, pz = -4, dist = Math.hypot(px - b.x, pz - b.z), est = dist / (V0 * C.ws * .7 * b.skill) + 2.4;
      if (!b.go && S.cd <= est) b.go = true;
      if (!b.go) {
        const hx = Math.min(b.slotX + 20, S.xR - 10), hz = -52;
        if (b.x > hx + 15) b.dirM = -1; else if (b.x < hx - 15) b.dirM = 1;
        des = S.wd + b.dirM * (88 * R - clamp((hz - b.z) * 2 * R, -35 * R, 35 * R)); thr = .5;
      } else {
        des = steerTo(b, px, pz); const eta = dist / Math.max(b.v, 2); thr = eta < S.cd - .5 ? .22 : 1;
        if (b.z + Math.cos(b.h) * b.v * S.cd > -1.5 && S.cd > .5) thr = .1;
      }
    } else des = aiCourse(b);
    if (S.t < (b.ovrT || 0)) des = b.ovrH;                             /* ütközés utáni eltávolodás */
    /* kitérés: néhány lehetséges irányt / lassítást előre „lejátszik” 6 másodpercre, és a legkisebb eltérést választja, amellyel senkihez és semmihez nem ér hozzá.
       Akinek útjoga van, tartja az irányát; a kitérésre kötelezett tér ki (ejt, feljebb megy vagy lassít). Bójákat, zsűrihajót mindenki kerüli. */
    { const sim = mkSim(b, false);
      if (sim) {
        const tb = b.twa >= 0 ? 1 : -1, v0 = Math.max(b.v, 3.5);
        const CAND = [[0, 1], [-14, 1], [12, 1], [-28, 1], [0, .45], [-44, 1], [26, 1], [-62, 1], [0, .15], [-85, 1]];
        let pick = -1, bestW = -99, bestI = 0;
        const tryC = (i) => { const c = CAND[i], h = angd(des + tb * c[0] * R); if (c[0] && Math.abs(angd(S.wd - h)) < 41 * R) return -99; return sim(h, v0 * c[1]); };
        if (b.avI > 0 && S.t < b.avT && tryC(b.avI) >= 0 && tryC(0) < 0) pick = b.avI;
        else for (let i = 0; i < CAND.length; i++) { const w = tryC(i); if (w >= 0) { pick = i; break; } if (w > bestW) { bestW = w; bestI = i; } }
        if (pick < 0) pick = bestI; if (pick !== b.avI) { b.avI = pick; b.avT = S.t + .7; }
        const c = CAND[pick]; if (c[0]) des = angd(des + tb * c[0] * R); thr *= c[1];
      } else b.avI = 0;
    }
    /* soha ne kormányozzon a holt szögbe */
    const tw = angd(S.wd - des); if (Math.abs(tw) < 41 * R) des = S.wd - (Math.abs(tw) < 5 * R ? (b.twa >= 0 ? 1 : -1) : (tw >= 0 ? 1 : -1)) * 41 * R;
    if (b.v < 1.6 && Math.abs(b.twa) < 36 * R && S.mode === "race" && S.t > (b.ovrT || 0)) { b.ovrH = S.wd + (angd(des - S.wd) >= 0 ? 1 : -1) * 72 * R; b.ovrT = S.t + 2.6; des = b.ovrH; }   /* ha megállt a szélben, arra ejt, amerre menni akar, és ott újra felgyorsul */
    b.desH = des; b.thr += (thr - b.thr) * Math.min(1, dt * 3); b.rud = clamp(angd(des - b.h) * 3.2, -1, 1);
  }

  /* ---------- hajómozgás ---------- */
  function phys(b, dt) {
    const ox = b.x, oz = b.z, ws = C.ws * gustAt(b.x, b.z);
    b.twa = angd(S.wd - b.h);
    let tgt = V0 * ws * polar(b.twa) * b.thr * b.skill; if (b.pen > 0) { tgt *= .45; b.pen -= dt; }
    b.v += (tgt - b.v) * dt * (tgt > b.v ? .5 : .55);
    b.h = angd(b.h + b.rud * TURN * clamp(.42 + b.v / 9, .42, 1) * dt); b.v *= 1 - Math.abs(b.rud) * .1 * dt;
    b.x += Math.sin(b.h) * b.v * dt; b.z += Math.cos(b.h) * b.v * dt;
    if (Math.abs(b.twa) < 30 * R) { b.x -= Math.sin(S.wd) * .7 * dt; b.z -= Math.cos(S.wd) * .7 * dt; }
    /* pályahatár */
    if (Math.abs(b.x) > S.Bx) { b.x = clamp(b.x, -S.Bx, S.Bx); if (b.me) say("Ez már a pálya széle – fordulj vissza!"); }
    if (b.fin) { if (b.z < S.zBot - 40) { b.v = 0; b.thr = 0; } } else if (b.z > S.zTop || b.z < S.zBot) { b.z = clamp(b.z, S.zBot, S.zTop); if (b.me) say("Ez már a pálya széle – fordulj vissza!"); }
    /* dőlés, vitorlaállás, spinakker */
    const at = Math.abs(b.twa), hf = at < 30 * R ? 0 : clamp((150 * R - at) / (100 * R), 0, 1);
    b.heel += (hf * 22 * R * clamp(ws, .6, 1.3) * clamp(b.thr + .2, 0, 1) - b.heel) * Math.min(1, dt * 2.5);
    const dl = clamp((at / R - 30) * .57, at < 30 * R ? 5 : 12, 86) * R, sg = at < 8 * R ? (b.sd >= 0 ? 1 : -1) : (b.twa > 0 ? -1 : 1);
    b.sd += (sg * dl - b.sd) * Math.min(1, dt * 4.5);
    b.spin += ((at > 122 * R && b.started && !b.fin && b.thr > .8 ? 1 : 0) - b.spin) * Math.min(1, dt * 2.2);
    /* sodorvonal */
    b.trT -= dt; if (b.trT <= 0 && b.v > 1.6) { b.trT = .1; b.tr.push({ x: b.x - Math.sin(b.h) * 6, z: b.z - Math.cos(b.h) * 6, t: S.t, hx: Math.cos(b.h), hz: -Math.sin(b.h) }); }
    while (b.tr.length && S.t - b.tr[0].t > 2.7) b.tr.shift();
    progress(b, ox, oz);
  }
  function say(s, dur) { if (S.msg && S.msg.s === s && S.t - S.msg.t < 1.2) { S.msg.t0 = S.msg.t0; S.msg.e = S.t + (dur || 2.6); return; } S.msg = { s, t: S.t, e: S.t + (dur || 2.6) }; }
  function progress(b, ox, oz) {
    if (S.mode !== "race" || b.fin) return;
    if (!b.started) {
      if (b.ocs && b.z < -2) b.ocs = false;
      if (oz < 0 && b.z >= 0) { const xi = lerp(ox, b.x, -oz / (b.z - oz)); if (xi > S.xL && xi < S.xR) { b.started = true; b.ocs = false; b.t0 = S.t; } else if (b.me) say("A rajtvonalon kell áthaladnod: a zsűrihajó és a sárga bója között!", 4); }
      return;
    }
    if (b.leg < S.route.length) {
      const r = S.route[b.leg], m = r.m, p0x = ox - m.x, p0z = oz - m.z, p1x = b.x - m.x, p1z = b.z - m.z, s0 = r.ux * p0z - r.uz * p0x, s1 = r.ux * p1z - r.uz * p1x;
      if ((s0 < 0) !== (s1 < 0)) { const d = r.ux * p1x + r.uz * p1z; if (d > 0 && d < 170) {
        b.cnt += (s1 > 0 ? 1 : -1) * r.side;
        if (b.cnt >= 1) { b.leg++; b.cnt = 0; if (b.leg >= S.route.length) S.finOpen = true; if (b.me) say(b.leg >= S.route.length ? "Megvan! Irány a cél: a zsűrihajó és a kockás zászlós bója között!" : "Bója megkerülve – jöhet a következő!", 3.2); }
        else if (b.me && b.cnt < 0) say("Rossz oldal! A bóját bal kéz felől kell megkerülni – a sárga nyíl mutatja.", 4);
      } }
    } else if (oz > 0 && b.z <= 0) { const xi = lerp(ox, b.x, oz / (oz - b.z)); if (xi > S.xL && xi < S.xR) { b.fin = S.t; S.res.push(b); if (b.me) { S.endT = S.t + 2.2; } } }
  }
  function rank(b) { if (b.fin) return 1e6 - b.fin; if (!b.started) return -1e4 + b.z; const tg = b.leg < S.route.length ? S.route[b.leg].m : { x: clamp(b.x, S.xL, S.xR), z: 0 }; return b.leg * 1e4 - Math.hypot(tg.x - b.x, tg.z - b.z); }

  /* ---------- ütközések ---------- */
  function collide() {
    const B = S.boats;
    for (let i = 0; i < B.length; i++) { const a = B[i]; if (a.fin && S.t - a.fin > 4) continue;
      for (const m of S.obst) { const dx = a.x - m.x, dz = a.z - m.z, d = Math.hypot(dx, dz), lim = m.r + 3.4; if (d < lim && d > .01) { a.x = m.x + dx / d * lim; a.z = m.z + dz / d * lim; if (S.t - a.hit > 1) { a.v *= .6; a.hit = S.t; S.stat.mark++; (S.stat.ml = S.stat.ml || []).push([Math.round(S.t - (S.t0 || 0)), a.i, m.k, a.leg, a.fin ? 1 : 0, S.mode]); if (a.me) say(m.k === "rc" ? "Nekimentél a zsűrihajónak!" : "Hozzáértél a bójához!"); } } }
      for (let j = i + 1; j < B.length; j++) { const o = B[j]; if (o.fin && S.t - o.fin > 4) continue; if (Math.abs(a.x - o.x) > 16 || Math.abs(a.z - o.z) > 16) continue;
        let hitc = false;
        for (const fa of [-3.6, 3.6]) for (const fo of [-3.6, 3.6]) { const ax = a.x + Math.sin(a.h) * fa, az = a.z + Math.cos(a.h) * fa, bx = o.x + Math.sin(o.h) * fo, bz = o.z + Math.cos(o.h) * fo, dx = ax - bx, dz = az - bz, d = Math.hypot(dx, dz); if (d < 5 && d > .01) { const p = (5 - d) / 2; a.x += dx / d * p; a.z += dz / d * p; o.x -= dx / d * p; o.z -= dz / d * p; hitc = true; } }
        if (hitc) for (const [q, w] of [[a, o], [o, a]]) if ((!q.me || S.auto) && S.t > (q.ovrT || 0)) { let hh = Math.atan2(q.x - w.x, q.z - w.z); const tw = angd(S.wd - hh); if (Math.abs(tw) < 42 * R) hh = S.wd - (tw >= 0 ? 1 : -1) * 44 * R; q.ovrH = hh; q.ovrT = S.t + 1.8; }
        if (hitc && S.t - a.hit > 1.5 && S.t - o.hit > 1.5 && S.mode === "race" && !a.me && !o.me) { a.hit = o.hit = S.t; a.v *= .92; o.v *= .92; S.stat.col++; (S.stat.log = S.stat.log || []).push([Math.round(S.t - S.t0), a.i, o.i, a.leg, o.leg, Math.round(a.x), Math.round(a.z), Math.round(a.twa / R), Math.round(o.twa / R), a.started ? 1 : 0, o.started ? 1 : 0, a.fin ? 1 : 0, o.fin ? 1 : 0]); }
        else if (hitc && S.t - a.hit > 3 && S.t - o.hit > 3 && S.mode === "race") { a.hit = o.hit = S.t; a.v *= .72; o.v *= .72; S.stat.col++; (S.stat.log = S.stat.log || []).push([Math.round(S.t - S.t0), a.i, o.i, a.leg, o.leg, Math.round(a.x), Math.round(a.z), Math.round(a.twa / R), Math.round(o.twa / R), a.started ? 1 : 0, o.started ? 1 : 0, a.fin ? 1 : 0, o.fin ? 1 : 0]); const bad = keepClear(a, o) ? a : o; bad.pen = 3; if (a.me || o.me) say(bad.me ? "Ütközés – neked kellett volna kitérned! Büntetés: lassulsz." : "Ütközés – a másik hajó hibázott, ő lassul.", 3.4); }
      }
    }
  }

  /* ---------- egy lépés ---------- */
  function step(dt) {
    if (S.mode !== "count" && S.mode !== "race") return; if (S.paused) return;
    S.t += dt; S.wd = (C.sh * Math.sin(TAU * S.t / 47 + S.wph) + C.sh * .4 * Math.sin(TAU * S.t / 19 + S.wph * 2)) * R;
    for (const q of S.gusts) { q.z -= 6.5 * dt; q.x += Math.sin(S.wd) * -6.5 * dt; if (q.z < S.zBot - 40) { q.z = S.zTop + 40; q.x = (Math.random() * 2 - 1) * S.Bx; } }
    if (S.mode === "count") { S.cd -= dt; if (S.cd <= 0) { S.mode = "race"; S.t0 = S.t; S.res = []; for (const b of S.boats) if (b.z > 0) { b.ocs = true; if (b.me) say("Korai rajt! Térj vissza a rajtvonal alá, és onnan indulj újra.", 4.5); } if (!ME.ocs) say("RAJT!", 1.6); } }
    S.obst = S.marks.concat([S.pin, S.rc]);
    let inp = 0; for (const k in ptr) inp += ptr[k]; if (keys.l) inp -= 1; if (keys.r) inp += 1; inp = clamp(inp, -1, 1);
    for (const b of S.boats) {
      if (b.me && !S.auto && !b.fin) { b.rud += (inp - b.rud) * Math.min(1, dt * 7); b.thr = 1; } else ai(b, dt);
      phys(b, dt);
    }
    collide();
    if (S.mode === "race") {
      const ord = S.boats.slice().sort((a, b) => rank(b) - rank(a)); S.place = ord.indexOf(ME) + 1; S.ord = ord;
      if (!ME.started && !ME.ocs && S.t - S.t0 > 9 && ME.z > 6) say("Nem a rajtvonalon mentél át – menj vissza alá, és a két jel között haladj át!", 3);
      if (Math.abs(ME.twa) < 30 * R && ME.v < 3 && ME.started) say("Szemből fúj a szél – így megáll a hajó. Fordulj el balra vagy jobbra!", 2);
      if (S.endT && S.t >= S.endT) finish();
      if (!S.endT && S.t - S.t0 > 600) { S.endT = S.t; }
    }
    /* kamera: a saját hajót követi, kicsit előre néz a következő cél felé */
    const tg = !ME.started ? [clamp(ME.x, S.xL, S.xR), 0] : ME.leg < S.route.length ? [S.route[ME.leg].m.x, S.route[ME.leg].m.z] : [clamp(ME.x, S.xL, S.xR), 0];
    const dx = tg[0] - ME.x, dz = tg[1] - ME.z, dd = Math.hypot(dx, dz) || 1, la = Math.min(dd * .5, (V.H - V.yH) / V.ppm * .27);
    cam.x += (ME.x + dx / dd * la * .8 - cam.x) * Math.min(1, dt * 2.2); cam.z += (ME.z + dz / dd * la - cam.z) * Math.min(1, dt * 2.2);
  }
  function finish() {
    const ord = S.boats.slice().sort((a, b) => rank(b) - rank(a)); S.ord = ord; S.place = ord.indexOf(ME) + 1; S.mode = "done"; S.doneT = performance.now();
    let lastT = 0; for (const b of ord) { if (!b.fin) { let d = 0, px = b.x, pz = b.z; for (let i = b.leg; i < S.route.length; i++) { const m = S.route[i].m; d += Math.hypot(m.x - px, m.z - pz) * (i === b.leg || m.z > pz ? 1.35 : 1.08); px = m.x; pz = m.z; } d += Math.hypot(px, pz) * 1.08; b.est = Math.max(S.t + d / (V0 * C.ws * .78 * b.skill), lastT + 1.5); } lastT = b.fin || b.est; }
    S.time = ME.fin ? ME.fin - S.t0 : 0; const o = SV.best[C.id];
    if (ME.fin && (!o || S.place < o.p || (S.place === o.p && S.time < o.t))) { SV.best[C.id] = { p: S.place, t: Math.round(S.time * 10) / 10 }; save(); }
  }

  /* ================= RAJZ ================= */
  function drawBack(g, W, H, t) {
    const im = img("h" + C.id + (V.land ? "f" : "a")), c = V.col, yH = V.yH;
    const ox = (W - V.bw) / 2 - clamp(cam.x * .12 * V.ppm, -W * .028, W * .028), oy = yH - V.hor;
    if (im) g.drawImage(im, ox, oy, V.bw, V.bh); else { g.fillStyle = rgba(mix(c[0], [255, 255, 255], V.ej ? 0 : .5), 1); g.fillRect(0, 0, W, yH + 2); }
    if (C.id === "05" && im) globe(g, ox, oy, t);
    /* a saját, tiszta vízfelület: a kép vízszíneiből kevert átmenet – fent finoman olvad a part tükröződésébe */
    const gr = g.createLinearGradient(0, yH, 0, H), p = clamp(V.ramp / (H - yH), .01, .3);
    gr.addColorStop(0, rgba(c[0], 0)); gr.addColorStop(p, rgba(mix(c[0], c[1], p * 2), 1)); gr.addColorStop(.3, rgba(c[1], 1)); gr.addColorStop(.52, rgba(c[2], 1)); gr.addColorStop(.78, rgba(c[3], 1)); gr.addColorStop(1, rgba(c[4], 1));
    g.fillStyle = gr; g.fillRect(0, yH, W, H - yH);
    /* fodrok: sávonként, távlatban */
    const L = layers(g), n = 38; let y0 = yH + V.ramp * .35;
    try {
      for (let i = 0; i < n; i++) {
        const y1 = yH + V.ramp * .35 + (H - yH - V.ramp * .35) * Math.pow((i + 1) / n, 1.55), z0 = zAt(y0), z1 = zAt(y1), zm = (z0 + z1) / 2, k = V.F / Math.max(30, DC + (zm - cam.z) * CP);
        const fade = clamp((y0 - yH) / (V.ramp * 2.2 + 1), 0, 1) * clamp(k / V.ppm * 1.5, .25, 1);
        for (let j = 0; j < L.length; j++) { const q = L[j], a = k * q.m, d = (y1 - y0) / (z0 - z1) * q.m, tw = 256 * a, th = 256 * d;
          let e = (V.cx - (cam.x + q.vx * t) * k) % tw, f = (y0 + (z0 + q.vz * t) / q.m * d) % th;
          q.p.setTransform(new DOMMatrix([a, 0, 0, d, e, f])); g.globalAlpha = fade * q.a * (V.ej ? (j ? .34 : .75) : (j ? .8 : .6)); g.fillStyle = q.p; g.fillRect(0, y0, W, y1 - y0 + .7); }
        y0 = y1;
      }
    } catch (e) {}
    g.globalAlpha = 1;
    /* szélfoltok (pöffök): sötétebb, fodrosabb víz – itt erősebb a szél */
    for (const q of S.gusts) { const p0 = proj(q.x, 0, q.z); if (p0[1] < yH + 8 || p0[1] > H + 200) continue; const rx = q.r * p0[2], ry = q.r * .8 * p0[2] * SP; if (p0[0] + rx < 0 || p0[0] - rx > W) continue;
      g.save(); g.translate(p0[0], p0[1]); g.scale(rx, ry); const gg = g.createRadialGradient(0, 0, 0, 0, 0, 1); gg.addColorStop(0, V.ej ? "rgba(0,4,20,.34)" : "rgba(0,26,56,.3)"); gg.addColorStop(.7, V.ej ? "rgba(0,4,20,.2)" : "rgba(0,26,56,.17)"); gg.addColorStop(1, "rgba(0,26,56,0)"); g.fillStyle = gg; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); }
  }
  /* Balatonboglár: a Gömbkilátó fénye váltakozik (kék, piros, sárga), mint a valóságban */
  function globe(g, ox, oy, t) {
    const gp = V.land ? [.5967, .205, .0236] : [.6137, .283, .0445], x = ox + gp[0] * V.bw, y = oy + gp[1] * V.bh, r = gp[2] * V.bw;
    const cols = [[40, 110, 255], [255, 40, 40], [255, 205, 30]], ph = (t / 3.2) % 3, i = Math.floor(ph), fr = ph - i, c = mix(cols[i], cols[(i + 1) % 3], fr < .75 ? 0 : (fr - .75) * 4);
    g.save(); g.beginPath(); g.rect(x - r * 1.1, y - r * 1.1, r * 2.2, r * 1.9); g.clip(); g.beginPath(); g.arc(x, y, r * 1.03, 0, TAU); g.clip(); g.globalCompositeOperation = "multiply"; g.fillStyle = rgba(c, 1); g.fillRect(x - r * 1.1, y - r * 1.1, 2.2 * r, 2.2 * r); g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createRadialGradient(x, y, r * .2, x, y, r * 2.6); gr.addColorStop(0, rgba(c, .5)); gr.addColorStop(.4, rgba(c, .2)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); g.restore();
  }
  function line3(g, a, b) { const p = proj(a.x, 0, a.z), q = proj(b.x, 0, b.z); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); }
  function drawLines(g, t) {
    const racing = S.mode === "race", a = { x: S.xL - 3, z: 0 }, b = { x: S.xR + 1, z: 0 }; g.save(); g.beginPath(); g.rect(0, V.yH + 2, V.W, V.H); g.clip(); g.lineCap = "round";
    const k = proj(0, 0, 0)[2]; g.lineWidth = Math.max(2, .55 * k);
    if (S.mode === "done") { g.strokeStyle = "rgba(255,255,255,.8)"; g.setLineDash([k * 1.6, k * 1.6]); line3(g, a, b); g.setLineDash([]); }
    else if (!racing) { g.strokeStyle = "rgba(255,70,60,.85)"; g.setLineDash([k * 2.4, k * 2]); line3(g, a, b); g.setLineDash([]); }
    else if (S.finOpen) { g.strokeStyle = "rgba(255,255,255,.9)"; g.setLineDash([k * 1.6, k * 1.6]); g.lineDashOffset = -t * 14; line3(g, a, b); }
    else if (!ME.started) { g.strokeStyle = "rgba(120,255,140,.9)"; g.setLineDash([k * 2.4, k * 2]); g.lineDashOffset = -t * 14; line3(g, a, b); }
    /* a következő bója: sárga, forgó nyíl mutatja, melyik oldalról kell megkerülni */
    if ((racing || S.mode === "count") && ME.leg < S.route.length && (ME.started || S.mode === "count" || !ME.started)) {
      const r = S.route[ME.leg], m = r.m, RR = 13, a0 = Math.atan2(r.ez, r.ex) - 35 * R, sw = 215 * R, n = 26; g.save(); g.lineCap = "round"; g.lineJoin = "round";
      const pts = []; for (let i = 0; i <= n; i++) { const an = a0 + sw * i / n * r.side; pts.push(proj(m.x + Math.cos(an) * RR, 0, m.z + Math.sin(an) * RR)); }
      const kk = pts[0][2], pl = .75 + .25 * Math.sin(t * 5); g.strokeStyle = `rgba(255,221,60,${pl})`; g.lineWidth = Math.max(2.5, .7 * kk); g.setLineDash([kk * 2.2, kk * 1.5]); g.lineDashOffset = -t * 18;
      g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.setLineDash([]);
      const e = pts[n], d = pts[n - 2], an = Math.atan2(e[1] - d[1], e[0] - d[0]), hs = Math.max(9, 2.6 * kk); g.fillStyle = `rgba(255,221,60,${pl})`; g.beginPath(); g.moveTo(e[0] + Math.cos(an) * hs, e[1] + Math.sin(an) * hs); g.lineTo(e[0] + Math.cos(an + 2.4) * hs, e[1] + Math.sin(an + 2.4) * hs); g.lineTo(e[0] + Math.cos(an - 2.4) * hs, e[1] + Math.sin(an - 2.4) * hs); g.closePath(); g.fill(); g.restore();
    }
    g.restore();
  }
  function drawWake(g, b) {
    const n = b.tr.length; if (n < 2) return; g.save(); g.lineCap = "round";
    for (const sd of [-1, 1]) for (let i = 1; i < n; i++) { const p = b.tr[i - 1], q = b.tr[i], ap = S.t - p.t, aq = S.t - q.t, a = Math.pow(Math.max(0, 1 - aq / 2.6), 1.6) * (V.ej ? .26 : .46); if (a <= 0) continue;
      const wp = 1 + ap * 2.1, wq = 1 + aq * 2.1, P = proj(p.x + p.hx * wp * sd, 0, p.z + p.hz * wp * sd), Q = proj(q.x + q.hx * wq * sd, 0, q.z + q.hz * wq * sd);
      g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = Math.max(1, (.55 + aq * .35) * Q[2]); g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(Q[0], Q[1]); g.stroke(); }
    for (let i = 0; i < n; i += 2) { const q = b.tr[i], aq = S.t - q.t, a = (1 - aq / 2.4) * (V.ej ? .12 : .22); if (a <= 0) continue; const Q = proj(q.x, 0, q.z); g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.ellipse(Q[0], Q[1], (1.2 + aq * 1.5) * Q[2], (1.2 + aq * 1.5) * Q[2] * SP, 0, 0, TAU); g.fill(); }
    g.restore();
  }
  function drawBoat(g, b, t) {
    const s = Math.sin(b.h), c = Math.cos(b.h), P0 = proj(b.x, 0, b.z), k = P0[2]; if (P0[0] < -140 || P0[0] > V.W + 140 || P0[1] < V.yH + 3 || P0[1] > V.H + 160) return;
    const W3 = (lx, lz, h) => [b.x + lx * c + lz * s, h, b.z - lx * s + lz * c], PJ = (w) => proj(w[0], w[1], w[2]);
    const luff = Math.abs(b.twa) < 33 * R || b.thr < .45, sdv = b.sd + (luff ? Math.sin(t * 21 + b.i) * 5 * R : 0), sg = sdv >= 0 ? 1 : -1, dl = Math.abs(sdv), he = b.heel * .36, sh = Math.sin(he), ch = Math.cos(he);
    const mast = (f) => W3(sg * f * HM * sh, MZ, .8 + f * HM * ch), fill = luff ? .35 + .3 * Math.sin(t * 17 + b.i) : 1, ej = V.ej, nightMix = (col) => ej ? rgba(mix(hex(col), [10, 22, 70], .38), 1) : col;
    /* árnyék a vízen: test és vitorla */
    const sdw = (w) => proj(w[0] + w[1] * .5, 0, w[2] - w[1] * .38);
    g.save(); g.translate(P0[0] + 2.2 * k, P0[1] + 1.6 * k * SP); g.scale(k, k * SP); g.rotate(b.h); g.fillStyle = ej ? "rgba(0,4,20,.3)" : "rgba(0,22,45,.26)"; g.beginPath(); g.ellipse(0, .3, 2.9, 7.1, 0, 0, TAU); g.fill(); g.restore();
    const A = mast(.1), B = mast(1), CL = W3(sg * Math.sin(dl) * LB + sg * .1 * HM * sh, MZ - Math.cos(dl) * LB, 2.1);
    { const a = sdw(A), q = sdw(B), d = sdw(CL); g.fillStyle = ej ? "rgba(0,4,20,.16)" : "rgba(0,22,45,.15)"; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(q[0], q[1]); g.lineTo(d[0], d[1]); g.closePath(); g.fill(); }
    /* test (felülnézeti kép, a nézőszög szerint lapítva) */
    const bob = Math.sin(t * 1.7 + b.bob) * .12 * k, sp = ej ? tint(b.cr.spr) : img(b.cr.spr);
    g.save(); g.translate(P0[0], P0[1] + bob); g.scale(k, k * SP); g.rotate(b.h);
    if (sp) { const w = LV * (sp.naturalWidth || sp.width) / (sp.naturalHeight || sp.height); g.drawImage(sp, -w / 2, -LV / 2, w, LV); } else { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(0, 0, 2.4, 7, 0, 0, TAU); g.fill(); }
    /* orrhullám */
    if (b.v > 3) { g.strokeStyle = `rgba(255,255,255,${clamp(b.v / 14, .2, .7) * (ej ? .6 : 1)})`; g.lineWidth = .45; g.lineCap = "round"; g.beginPath(); g.moveTo(0, -7.3); g.quadraticCurveTo(-2.9, -5.6, -3.5, -2.2); g.moveTo(0, -7.3); g.quadraticCurveTo(2.9, -5.6, 3.5, -2.2); g.stroke(); }
    g.restore();
    const mid = (u, v, f) => [lerp(u[0], v[0], f), lerp(u[1], v[1], f), lerp(u[2], v[2], f)];
    const path = (pts) => { g.beginPath(); const p = PJ(pts[0]); g.moveTo(p[0], p[1] + bob); for (let i = 1; i < pts.length; i++) { const q = pts[i]; if (q.c) { const cc = PJ(q.c), e = PJ(q.p); g.quadraticCurveTo(cc[0], cc[1] + bob, e[0], e[1] + bob); } else { const e = PJ(q); g.lineTo(e[0], e[1] + bob); } } g.closePath(); };
    const grad = (u, v, c0, c1) => { const p = PJ(u), q = PJ(v), gr = g.createLinearGradient(p[0], p[1], q[0], q[1]); gr.addColorStop(0, nightMix(c0)); gr.addColorStop(1, nightMix(c1)); return gr; };
    const pcx = sg * Math.cos(dl), pcz = Math.sin(dl);                                  /* a bummra merőleges, szél alatti irány */
    const off = (w, lx, lz, dh) => [w[0] + lx * c + lz * s, w[1] + dh, w[2] - lx * s + lz * c];
    /* spinakker (hátszélben) vagy orrvitorla */
    const T = W3(0, 6.4, 1), HD = mast(.8);
    if (b.spin > .05) {
      const q = b.spin, base = mast(.6), L = (w) => mid(base, w, q), HS = mast(.97), TS = L(W3(-sg * 2.9, 7.6, 2.2)), CS = L(W3(sg * 4.7, 2.8, 2.4));
      const c1 = L(W3(-sg * 4.4, 9.6, 10)), c2 = L(W3(sg * 1.1, 12.2, .8)), c3 = L(W3(sg * 6.6, 6.6, 10));
      path([HS, { c: c1, p: TS }, { c: c2, p: CS }, { c: c3, p: HS }]); g.fillStyle = grad(TS, CS, b.cr.spin[0], b.cr.spin[0]); g.globalAlpha = Math.min(1, q * 1.4); g.fill();
      const m1 = mid(TS, CS, .3), m2 = mid(TS, CS, .7), cm = L(W3(sg * 1, 11.4, 1.2)), k1 = mid(c1, c3, .34), k2 = mid(c1, c3, .66);
      path([HS, { c: k1, p: m1 }, { c: cm, p: m2 }, { c: k2, p: HS }]); g.fillStyle = nightMix(b.cr.spin[1]); g.fill();
      path([HS, { c: c1, p: TS }, { c: c2, p: CS }, { c: c3, p: HS }]); g.strokeStyle = "rgba(0,20,50,.25)"; g.lineWidth = Math.max(.6, .12 * k); g.stroke(); g.globalAlpha = 1;
    }
    if (b.spin < .9) {
      const dj = clamp(dl * .85 + 9 * R, 12 * R, 68 * R), CJ = W3(sg * Math.sin(dj) * 5.7, 6.4 - Math.cos(dj) * 5.7, 1.6), jb = off(mid(T, HD, .5), sg * Math.cos(dj) * 2.3 * fill, Math.sin(dj) * 2.3 * fill, 0), cc = off(mid(HD, CJ, .5), sg * Math.sin(dj) * .6, -Math.cos(dj) * .6, .3);
      g.globalAlpha = 1 - b.spin; path([T, { c: jb, p: HD }, { c: cc, p: CJ }, { c: off(mid(T, CJ, .5), sg * Math.cos(dj) * .9 * fill, Math.sin(dj) * .9 * fill, -.2), p: T }]); g.fillStyle = grad(jb, CJ, "#c3ccd8", "#ffffff"); g.fill(); g.strokeStyle = "rgba(0,20,50,.22)"; g.lineWidth = Math.max(.6, .1 * k); g.stroke(); g.globalAlpha = 1;
    }
    /* árbóc és bumm */
    { const p = PJ(mast(0)), q = PJ(B), e = PJ(CL), a = PJ(A); g.strokeStyle = ej ? "#2a3350" : "#3a4048"; g.lineCap = "round"; g.lineWidth = Math.max(1.2, .3 * k); g.beginPath(); g.moveTo(p[0], p[1] + bob); g.lineTo(q[0], q[1] + bob); g.stroke(); g.lineWidth = Math.max(1, .26 * k); g.beginPath(); g.moveTo(a[0], a[1] + bob); g.lineTo(e[0], e[1] + bob); g.stroke(); }
    /* nagyvitorla (grósz) */
    { const bl = off(mid(A, B, .5), pcx * 2.9 * fill, pcz * 2.9 * fill, 0), lc = off(mid(B, CL, .45), sg * Math.sin(dl) * 1.2, -Math.cos(dl) * 1.2, .8), fc = off(mid(A, CL, .5), pcx * 1.5 * fill, pcz * 1.5 * fill, -.3), shape = [A, { c: bl, p: B }, { c: lc, p: CL }, { c: fc, p: A }];
      path(shape); g.fillStyle = grad(bl, CL, b.cr.main[1], b.cr.main[0]); g.fill();
      if (b.cr.band) { const f0 = .6, f1 = .8, q0 = mid(B, CL, (1 - f0) * .95), q1 = mid(B, CL, (1 - f1) * .95); g.save(); path(shape); g.clip(); path([off(mast(f0), pcx * 4, pcz * 4, 0), off(mast(f1), pcx * 4, pcz * 4, 0), off(q1, sg * Math.sin(dl), -Math.cos(dl), 0), off(q0, sg * Math.sin(dl), -Math.cos(dl), 0)]); g.fillStyle = nightMix(b.cr.band); g.fill(); g.restore(); }
      path(shape); g.strokeStyle = "rgba(0,20,50,.32)"; g.lineWidth = Math.max(.7, .12 * k); g.stroke();
      { const p = PJ(A), q = PJ(B); g.strokeStyle = "rgba(0,20,50,.2)"; g.lineWidth = Math.max(.6, .1 * k); g.beginPath(); g.moveTo(p[0], p[1] + bob); g.lineTo(q[0], q[1] + bob); g.stroke(); } }
    /* éjszaka: helyzetfények */
    if (ej) { g.save(); g.globalCompositeOperation = "lighter"; for (const [lx, lz, h, col] of [[-.9, 6.2, 1, [255, 40, 40]], [.9, 6.2, 1, [50, 255, 90]], [0, -6.6, 1.2, [255, 255, 255]]]) { const p = PJ(W3(lx, lz, h)), rr = 1.5 * k; const gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr); gr.addColorStop(0, rgba(col, .95)); gr.addColorStop(.3, rgba(col, .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(p[0] - rr, p[1] - rr, rr * 2, rr * 2); } g.restore(); }
    /* a saját hajó jelölése */
    if (b.me) { const p = PJ(mast(1.12)); g.fillStyle = "#ffdd3c"; g.strokeStyle = "rgba(0,20,50,.6)"; g.lineWidth = 1.5; const r0 = Math.max(6, .5 * k * 1.6); g.beginPath(); g.moveTo(p[0], p[1] + r0 * .2); g.lineTo(p[0] - r0, p[1] - r0 * 1.3); g.lineTo(p[0] + r0, p[1] - r0 * 1.3); g.closePath(); g.fill(); g.stroke(); }
  }
  const BSPEC = { ford: ["b_ford", 9.6, [255, 240, 200], .09], kapu: ["b_kapu", 5.4, [255, 60, 50], .1], pin: ["b_rajt", 9, [255, 210, 60], .4], cel: ["b_cel", 9.6, [70, 140, 255], .36] };
  function drawBuoy(g, m, t, nm) {
    const kind = m.k === "pin" && S.finOpen ? "cel" : m.k, sp = BSPEC[kind], ej = V.ej, im = img(sp[0] + (ej ? "_e" : "")) || img(sp[0]), P = proj(m.x, 0, m.z), k = P[2]; if (P[1] < V.yH + 3 || P[1] > V.H + 200) return;
    const h = sp[1] * k, bob = Math.sin(t * 1.9 + m.x) * .18 * k, pulse = .6 + .4 * Math.sin(t * 4.2 + m.z);
    if (ej) { g.save(); g.globalCompositeOperation = "lighter"; g.translate(P[0], P[1]); g.scale(1, SP * .8); const rr = 15 * k, gr = g.createRadialGradient(0, 0, 0, 0, 0, rr); gr.addColorStop(0, rgba(sp[2], .34 * pulse)); gr.addColorStop(1, rgba(sp[2], 0)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rr, 0, TAU); g.fill(); g.restore(); }
    if (im) { const w = h * im.naturalWidth / im.naturalHeight; g.save(); g.translate(P[0], P[1] + bob); g.rotate(Math.sin(t * 1.3 + m.z) * .035); g.drawImage(im, -w / 2, -h * .88, w, h); g.restore(); }
    if (ej) { g.save(); g.globalCompositeOperation = "lighter"; const lx = P[0], ly = P[1] + bob - h * (.88 - sp[3]), rr = 5.5 * k * (.7 + .5 * pulse), gr = g.createRadialGradient(lx, ly, 0, lx, ly, rr); gr.addColorStop(0, rgba(sp[2], .9 * pulse)); gr.addColorStop(.25, rgba(sp[2], .4 * pulse)); gr.addColorStop(1, rgba(sp[2], 0)); g.fillStyle = gr; g.fillRect(lx - rr, ly - rr, rr * 2, rr * 2); g.restore(); }
    if (nm) { const y = P[1] + bob - h * .98, r0 = Math.max(10, V.fs * .62); g.fillStyle = "rgba(8,26,60,.85)"; g.strokeStyle = "#ffdd3c"; g.lineWidth = 2; g.beginPath(); g.arc(P[0], y - r0, r0, 0, TAU); g.fill(); g.stroke(); txt(g, nm, P[0], y - r0 + 1, r0 * 1.15, "#fff", "center"); }
  }
  function drawRC(g, t) { const m = S.rc, im = img(V.ej ? "zsuri_e" : "zsuri") || img("zsuri"), P = proj(m.x, 0, m.z), k = P[2], h = 19 * k; g.save(); g.translate(P[0] + 2 * k, P[1] + 1.5 * k); g.scale(1, SP); g.fillStyle = "rgba(0,18,40,.25)"; g.beginPath(); g.ellipse(0, 0, 5.2 * k, 9.5 * k, 0, 0, TAU); g.fill(); g.restore(); if (im) { const w = h * im.naturalWidth / im.naturalHeight; g.drawImage(im, P[0] - w / 2, P[1] - h * .56 + Math.sin(t * 1.4) * .12 * k, w, h); } }
  function drawScene(g, W, H, t) {
    drawBack(g, W, H, t); drawLines(g, t);
    g.save(); g.beginPath(); g.rect(0, V.yH + 3, W, H); g.clip(); for (const b of S.boats) drawWake(g, b); g.restore();
    const items = S.boats.map((b) => ({ z: b.z, b })).concat(S.marks.map((m) => ({ z: m.z, m })), [{ z: S.pin.z, m: S.pin }, { z: S.rc.z - 3, rc: 1 }]).sort((a, b) => b.z - a.z);
    const nx = ME && ME.leg < S.route.length ? S.route[ME.leg].m : null;
    for (const it of items) { if (it.b) drawBoat(g, it.b, t); else if (it.rc) drawRC(g, t); else drawBuoy(g, it.m, t, it.m === nx ? it.m.nm : null); }
  }

  /* ---------- feliratok, gombok, tábla ---------- */
  function txt(g, s, x, y, size, col, al, wt, maxw) { g.font = `${wt || 800} ${Math.round(size)}px ${FONT}`; g.textAlign = al || "left"; g.textBaseline = "middle"; g.fillStyle = col || "#fff"; if (maxw) g.fillText(s, x, y, maxw); else g.fillText(s, x, y); }
  function wrap(g, s, maxw, size, wt) { g.font = `${wt || 700} ${Math.round(size)}px ${FONT}`; const out = []; let cur = ""; for (const w of String(s).split(" ")) { const tr = cur ? cur + " " + w : w; if (g.measureText(tr).width > maxw && cur) { out.push(cur); cur = w; } else cur = tr; } if (cur) out.push(cur); return out; }
  function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function pill(g, x, y, w, h, label, kind, fn, size) {
    g.save(); g.shadowColor = "rgba(0,0,0,.4)"; g.shadowBlur = 10; g.shadowOffsetY = 3; rr(g, x, y, w, h, h / 2);
    const gr = g.createLinearGradient(0, y, 0, y + h); if (kind === "gold") { gr.addColorStop(0, "#ffe08a"); gr.addColorStop(.5, "#e3ae3c"); gr.addColorStop(1, "#b9811c"); } else { gr.addColorStop(0, "#1b3f7c"); gr.addColorStop(1, "#0c2450"); }
    g.fillStyle = gr; g.fill(); g.restore(); rr(g, x + 1, y + 1, w - 2, h - 2, h / 2); g.strokeStyle = kind === "gold" ? "#fff3c4" : "#d8a93b"; g.lineWidth = 2; g.stroke();
    txt(g, label, x + w / 2, y + h / 2 + 1, size || h * .42, kind === "gold" ? "#0d2a52" : "#fff", "center", 800, w - 20); if (fn) S.btn.push({ x, y, w, h, fn });
  }
  /* a ChatGPT-s rézkeretes tábla: sarkok és díszek méretarányosan, a közte lévő részek nyújtva */
  function panel(g, x, y, w, h) {
    const im = img("panel"); if (!im) { rr(g, x, y, w, h, 22); g.fillStyle = "#0d2450"; g.fill(); g.strokeStyle = "#d8a93b"; g.lineWidth = 5; g.stroke(); return { cs: Math.min(1, w / 880), x: x + 26, y: y + 30, w: w - 52, h: h - 90, py: y + h - 60, pw: 180, ph: 44 }; }
    const cs = Math.min(1, w / 880, h / 520), IW = 1200, IH = 754, rows = [[0, 170], [170, 430], [600, 154]], dh = [170 * cs, h - 324 * cs, 154 * cs];
    const colsT = [[0, 190], [190, 300], [490, 220], [710, 300], [1010, 190]], colsM = [[0, 190], [190, 820], [1010, 190]], colsB = [[0, 190], [190, 170], [360, 480], [840, 170], [1010, 190]];
    let dy = y;
    for (let r = 0; r < 3; r++) { const cols = r === 0 ? colsT : r === 1 ? colsM : colsB, fix = cols.reduce((a, c, i) => a + ((cols.length === 3 ? i !== 1 : i % 2 === 0) ? c[1] * cs : 0), 0), nst = cols.length === 3 ? 1 : 2, st = (w - fix) / nst; let dx = x;
      cols.forEach((c, i) => { const stretch = cols.length === 3 ? i === 1 : i % 2 === 1, dw = stretch ? st : c[1] * cs; g.drawImage(im, c[0], rows[r][0], c[1], rows[r][1], dx, dy, dw + .6, dh[r] + .6); dx += dw; }); dy += dh[r]; }
    return { cs, x: x + 78 * cs, y: y + 162 * cs, w: w - 156 * cs, h: h - 162 * cs - 150 * cs, px: x + w / 2 - 190 * cs, py: y + h - 121 * cs, pw: 380 * cs, ph: 82 * cs };
  }
  function plaque(g, P, label, fn) { txt(g, label, P.px + P.pw / 2, P.py + P.ph / 2 + 1, clamp(P.ph * .44, 13, 26), "#ffe9a8", "center", 800, P.pw - 10); S.btn.push({ x: P.px - 10, y: P.py - 8, w: P.pw + 20, h: P.ph + 16, fn }); }

  /* ---------- kezelőfelület verseny közben ---------- */
  function hud(g, W, H, t) {
    const top = 8, ds = clamp(Math.min(W, H) * .17, 76, 124), dx = W - ds / 2 - 10, dy = top + ds / 2, fs = V.fs;
    /* széljelző: a nyíl arra mutat, amerre a szél fúj; a piros ív a holt szög (szemből nem megy a hajó) */
    const dial = img("tarcsa"), nd = img("nyil"); if (dial) g.drawImage(dial, dx - ds / 2, dy - ds / 2, ds, ds);
    g.save(); g.translate(dx, dy); g.fillStyle = "rgba(255,70,60,.42)"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, ds * .31, -Math.PI / 2 + S.wd - 38 * R, -Math.PI / 2 + S.wd + 38 * R); g.closePath(); g.fill();
    g.save(); g.rotate(ME.h); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(0, -ds * .15); g.quadraticCurveTo(ds * .07, -ds * .02, ds * .045, ds * .12); g.lineTo(-ds * .045, ds * .12); g.quadraticCurveTo(-ds * .07, -ds * .02, 0, -ds * .15); g.fill(); g.restore();
    if (nd) { g.rotate(S.wd + Math.PI); const ah = ds * .5, aw = ah * nd.naturalWidth / nd.naturalHeight; g.globalAlpha = .96; g.drawImage(nd, -aw / 2, -ds * .4, aw, ah); } g.restore(); g.globalAlpha = 1;
    { const lw = fs * 6.6; rr(g, dx - lw / 2, dy + ds / 2 + 2, lw, fs * 1.15, fs * .5); g.fillStyle = "rgba(8,26,60,.72)"; g.fill(); } txt(g, `Szél: ${C.kn} csomó`, dx, dy + ds / 2 + fs * .62, fs * .72, "#fff", "center", 800);
    /* szünet */
    const ps = ds * .56, pxx = dx - ds / 2 - ps - 8, pim = img("g_szunet"); if (pim) g.drawImage(pim, pxx, top + 2, ps, ps); S.btn.push({ x: pxx - 4, y: top - 2, w: ps + 8, h: ps + 8, fn: () => { S.paused = true; } });
    /* kis térkép */
    const small = H < 480, mw = small ? ds * .8 : ds * .92, mh = small ? ds : ds * 1.3, mx = small ? pxx - mw - 10 : W - mw - 12, my = small ? top + 2 : dy + ds / 2 + fs * 1.55;
    minimap(g, mx, my, mw, mh, t);
    /* állapot: helyezés, következő cél, idő */
    const ty = env.top() + fs * .2, nxt = !ME.started ? "Rajtvonal" : ME.leg < S.route.length ? `${S.route[ME.leg].m.nm === "T" ? "Terelőbója" : S.route[ME.leg].m.nm + ". bója"} (${ME.leg + 1}/${S.route.length})` : "Cél";
    const s1 = S.mode === "race" ? `${S.place}. hely` : "Rajt előtt", s2 = S.mode === "race" ? env.fmt(Math.max(0, S.t - S.t0) * 1000) : "";
    g.font = `800 ${Math.round(fs)}px ${FONT}`; const wA = Math.max(g.measureText(s1 + "   " + s2).width, g.measureText("Következő: " + nxt).width) + 26, hx = 10;
    rr(g, hx, ty, wA, fs * 2.9, 14); g.fillStyle = "rgba(8,26,60,.72)"; g.fill(); g.strokeStyle = "rgba(216,169,59,.9)"; g.lineWidth = 1.5; g.stroke();
    txt(g, s1, hx + 13, ty + fs * .85, fs * 1.08, "#ffdd3c"); if (s2) txt(g, s2, hx + wA - 13, ty + fs * .85, fs, "#fff", "right");
    txt(g, "Következő: " + nxt, hx + 13, ty + fs * 2.1, fs * .8, "#dfe9f5", "left", 700);
    /* kormánygombok – a képernyő bal / jobb felén bárhol nyomva is kormányoz */
    const bs = clamp(Math.min(W, H) * .2, 74, 112), by = H - bs - 16, inp = (keys.l ? -1 : 0) + (keys.r ? 1 : 0) + Object.values(ptr).reduce((a, b) => a + b, 0);
    for (const [nm, bx, on] of [["g_bal", 14, inp < 0], ["g_jobb", W - bs - 14, inp > 0]]) { const im = img(nm); if (!im) continue; const sc = on ? .92 : 1; g.globalAlpha = on ? 1 : .9; g.drawImage(im, bx + bs * (1 - sc) / 2, by + bs * (1 - sc) / 2, bs * sc, bs * sc); } g.globalAlpha = 1;
    /* a következő cél iránya, ha nincs a képen */
    const tg = !ME.started ? { x: clamp(ME.x, S.xL + 6, S.xR - 6), z: 0 } : ME.leg < S.route.length ? S.route[ME.leg].m : { x: clamp(ME.x, S.xL + 6, S.xR - 6), z: 0 }, P = proj(tg.x, 3, tg.z), mgn = 46;
    if (P[0] < mgn || P[0] > W - mgn || P[1] < V.yH + 20 || P[1] > H - mgn) { const ex = clamp(P[0], mgn, W - mgn), ey = clamp(P[1], V.yH + 34, H - bs - 40), an = Math.atan2(P[1] - ey, P[0] - ex), r0 = fs * .95, dist = Math.round(Math.hypot(tg.x - ME.x, tg.z - ME.z));
      g.save(); g.translate(ex, ey); g.fillStyle = "rgba(8,26,60,.8)"; g.beginPath(); g.arc(0, 0, r0 * 1.25, 0, TAU); g.fill(); g.strokeStyle = "#ffdd3c"; g.lineWidth = 2; g.stroke(); g.rotate(an); g.fillStyle = "#ffdd3c"; g.beginPath(); g.moveTo(r0 * .95, 0); g.lineTo(-r0 * .5, -r0 * .7); g.lineTo(-r0 * .2, 0); g.lineTo(-r0 * .5, r0 * .7); g.closePath(); g.fill(); g.restore();
      txt(g, dist + " m", ex, ey + (ey < V.yH + 80 ? r0 * 2.2 : -r0 * 2.2), fs * .78, "#fff", "center"); }
    /* visszaszámlálás */
    if (S.mode === "count") { const n = Math.ceil(S.cd), y = V.yH + (H - V.yH) * .2, sc = 1 + (1 - (S.cd % 1)) * .0; g.save(); g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 14; txt(g, "Rajtig", W / 2, y - fs * 2.5, fs * 1.1, "#fff", "center"); txt(g, String(n), W / 2, y, fs * 3.6 * sc, n <= 5 ? "#ff6a5c" : "#ffdd3c", "center", 900); g.restore();
      if (S.cd > 13) { const ls = wrap(g, "Maradj a piros rajtvonal alatt! A rajt pillanatában haladj át rajta a zsűrihajó és a sárga bója között.", Math.min(W - 40, 560), fs * .86); ls.forEach((s, i) => { g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 8; txt(g, s, W / 2, y + fs * 2.6 + i * fs * 1.15, fs * .86, "#fff", "center", 700); g.restore(); }); } }
    /* üzenet */
    if (S.msg && S.t < S.msg.e) { const ls = wrap(g, S.msg.s, Math.min(W - 36, 620), fs, 800), bh = ls.length * fs * 1.3 + fs * .9, bw = Math.min(W - 20, 660), by2 = Math.max(env.top() + fs * 3.4, V.yH + 8), a = clamp((S.msg.e - S.t) * 3, 0, 1); g.globalAlpha = a; rr(g, W / 2 - bw / 2, by2, bw, bh, 14); g.fillStyle = "rgba(8,26,60,.82)"; g.fill(); g.strokeStyle = "#ffdd3c"; g.lineWidth = 2; g.stroke(); ls.forEach((s, i) => txt(g, s, W / 2, by2 + fs * 1.05 + i * fs * 1.3, fs, "#fff", "center", 800)); g.globalAlpha = 1; }
  }
  function minimap(g, x, y, w, h, t, big) {
    rr(g, x, y, w, h, big ? 16 : 10); g.fillStyle = big ? "rgba(10,40,84,.55)" : "rgba(8,26,60,.66)"; g.fill(); g.strokeStyle = "rgba(216,169,59,.9)"; g.lineWidth = 1.5; g.stroke();
    const x0 = -S.Bx, x1 = S.Bx, z0 = -70, z1 = C.d + 40, pad = big ? 22 : 7, sc = Math.min((w - pad * 2) / (x1 - x0), (h - pad * 2) / (z1 - z0)), cx = x + w / 2, cy = y + h / 2 + (z1 + z0) / 2 * sc;
    const mp = (px, pz) => [cx + px * sc, cy - pz * sc]; S.mp = mp;
    g.strokeStyle = "#fff"; g.lineWidth = big ? 2.5 : 1.5; g.setLineDash(big ? [6, 5] : [3, 3]); const a = mp(S.xL, 0), b = mp(S.xR, 0); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.setLineDash([]);
    const dot = (m, col, r0) => { const p = mp(m.x, m.z); g.fillStyle = col; g.beginPath(); g.arc(p[0], p[1], r0, 0, TAU); g.fill(); g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 1; g.stroke(); return p; };
    const nx = ME && ME.leg < S.route.length && !big ? S.route[ME.leg].m : null;
    for (const m of S.marks) { const p = dot(m, m.k === "ford" ? "#ff7a1a" : "#ff4040", (big ? 7 : 3.2) * (m === nx ? 1.25 + .3 * Math.sin(t * 6) : 1)); if (big) { txt(g, m.nm === "T" ? "T" : m.nm, p[0], p[1] - 17, 15, "#ffdd3c", "center"); } }
    dot(S.pin, S.finOpen ? "#4c8dff" : "#ffd23f", big ? 6 : 3); { const p = mp(S.rc.x, S.rc.z); g.fillStyle = "#fff"; g.fillRect(p[0] - (big ? 5 : 2.5), p[1] - (big ? 9 : 4.5), big ? 10 : 5, big ? 18 : 9); }
    if (!big) for (const o of S.boats.slice().reverse()) { const p = mp(o.x, o.z), r0 = o.me ? 4.6 : 3.3; g.save(); g.translate(clamp(p[0], x + 4, x + w - 4), clamp(p[1], y + 4, y + h - 4)); g.rotate(o.h); g.fillStyle = o.cr.c; g.beginPath(); g.moveTo(0, -r0 * 1.5); g.lineTo(r0, r0); g.lineTo(-r0, r0); g.closePath(); g.fill(); if (o.me) { g.strokeStyle = "#fff"; g.lineWidth = 1.4; g.stroke(); } g.restore(); }
  }

  /* ---------- pályabemutató ---------- */
  function briefing(g, W, H, t) {
    g.fillStyle = V.ej ? "rgba(2,8,26,.5)" : "rgba(4,20,46,.42)"; g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 16, 980), ph = Math.min(H - env.top() - 14, V.land ? 700 : 760), px = (W - pw) / 2, py = env.top() + (H - env.top() - ph) / 2, P = panel(g, px, py, pw, ph), fs = clamp(Math.min(P.w / 26, P.h / 17), 13, 21);
    txt(g, `${C.i + 1}. pálya – ${C.n}`, P.x + P.w / 2, P.y + fs * .5, fs * 1.5, "#ffe08a", "center", 900, P.w);
    txt(g, `${C.sub}  ·  szél: ${C.kn} csomó  ·  ${C.ai} ellenfél`, P.x + P.w / 2, P.y + fs * 2.1, fs * .9, "#dfe9f5", "center", 700, P.w);
    const side = P.w > P.h * 1.35, cy0 = P.y + fs * 3.2, ch = P.h - fs * 3.2, mw = side ? P.w * .4 : P.w, mh = side ? ch : ch * .46, mx = P.x, my = cy0;
    minimap(g, mx, my, mw, mh, t, true); const mp = S.mp;
    /* az útvonal: szaggatott, mozgó vonal a bóják körül, a kerülés irányában */
    const pts = [[0, -30]]; S.route.forEach((r) => { const m = r.m, RR = 26; for (const an of [-70, -20, 30, 80]) { const a = Math.atan2(r.ez, r.ex) + (an + 20) * R * r.side; pts.push([m.x + Math.cos(a) * RR, m.z + Math.sin(a) * RR]); } }); pts.push([0, 6], [0, -32]);
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.strokeStyle = "#ffdd3c"; g.lineWidth = 3; g.lineJoin = "round"; g.lineCap = "round"; g.setLineDash([9, 8]); g.lineDashOffset = -t * 26; g.beginPath(); pts.forEach((p, i) => { const q = mp(p[0], p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.stroke(); g.setLineDash([]);
    { const f = (t * .12) % 1, tot = pts.length - 1, fi = f * tot, i = Math.min(tot - 1, Math.floor(fi)), u = fi - i, a = mp(pts[i][0], pts[i][1]), b = mp(pts[i + 1][0], pts[i + 1][1]), an = Math.atan2(b[0] - a[0], -(b[1] - a[1])); g.translate(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); g.rotate(an); g.fillStyle = "#ff5546"; g.strokeStyle = "#fff"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -11); g.lineTo(6.5, 8); g.lineTo(-6.5, 8); g.closePath(); g.fill(); g.stroke(); } g.restore();
    { const a = mp(0, 0); txt(g, "RAJT / CÉL", a[0], a[1] + 17, 12, "#fff", "center"); txt(g, "SZÉL", mx + mw - 32, my + 18, 12, "#bfe0ff", "center"); g.strokeStyle = "#bfe0ff"; g.fillStyle = "#bfe0ff"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(mx + mw - 32, my + 30); g.lineTo(mx + mw - 32, my + 56); g.stroke(); g.beginPath(); g.moveTo(mx + mw - 32, my + 64); g.lineTo(mx + mw - 39, my + 52); g.lineTo(mx + mw - 25, my + 52); g.closePath(); g.fill(); }
    /* szöveg: a cél és az útvonal */
    const tx = side ? P.x + mw + fs * 1.2 : P.x + 4, tw = side ? P.w - mw - fs * 1.2 : P.w - 8; let ty = side ? cy0 + fs * .6 : my + mh + fs * 1.1;
    const nmOf = (m) => m.nm === "T" ? "terelőbója" : m.nm + ". bója", way = ["rajt"].concat(S.route.map((r) => nmOf(r.m)), ["cél"]).join(" → ");
    const lines = [["Cél", "Érj elsőként célba!"], ["Útvonal", way], ["Szabály", "Minden bóját bal kéz felől, teljesen meg kell kerülni – a sárga nyíl mutatja az irányt."], ["Rajt és cél", "A zsűrihajó és a zászlós bója közötti vonalon."], ["Tipp", C.tip]];
    for (const [h, s] of lines) { const ls = wrap(g, s, tw, fs * .9, 700); if (ty + (ls.length + 1) * fs * 1.12 > P.y + P.h + fs * .3) break; txt(g, h, tx, ty, fs * .82, "#ffdd3c", "left", 800); ty += fs * 1.12; ls.forEach((l) => { txt(g, l, tx, ty, fs * .9, "#fff", "left", 700); ty += fs * 1.14; }); ty += fs * .34; }
    plaque(g, P, "Rajthoz ›", () => { S.mode = "count"; });
    const bw = Math.min(150, P.w * .3), bh = clamp(P.ph * .62, 30, 44); pill(g, P.x, P.py + (P.ph - bh) / 2, bw, bh, "‹ Pályák", "navy", () => { S.mode = "sel"; }, clamp(bh * .4, 12, 17));
  }
  function results(g, W, H, t) {
    g.fillStyle = "rgba(4,16,40,.5)"; g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 16, 760), ph = Math.min(H - env.top() - 14, 600), px = (W - pw) / 2, py = env.top() + (H - env.top() - ph) / 2, P = panel(g, px, py, pw, ph), fs = clamp(Math.min(P.w / 22, P.h / 12.5), 13, 22);
    const win = S.place === 1 && ME.fin; txt(g, !ME.fin ? "A futam véget ért" : win ? "Győzelem!" : `${S.place}. hely`, P.x + P.w / 2, P.y + fs * .6, fs * 1.7, "#ffe08a", "center", 900);
    txt(g, `${C.i + 1}. pálya – ${C.n}`, P.x + P.w / 2, P.y + fs * 2.3, fs * .9, "#dfe9f5", "center", 700);
    let y = P.y + fs * 4; const rh = Math.min(fs * 1.75, (P.h - fs * 4.2) / S.ord.length);
    S.ord.forEach((b, i) => { if (b.me) { rr(g, P.x, y - rh / 2, P.w, rh, 8); g.fillStyle = "rgba(255,221,60,.16)"; g.fill(); }
      txt(g, (i + 1) + ".", P.x + fs * 1.6, y, fs, "#ffdd3c", "right"); g.fillStyle = b.cr.c; g.beginPath(); g.arc(P.x + fs * 2.5, y, fs * .36, 0, TAU); g.fill();
      txt(g, b.me ? "Te (Zephyr)" : b.cr.n, P.x + fs * 3.3, y, fs, "#fff", "left", b.me ? 900 : 700, P.w - fs * 8); txt(g, env.fmt(((b.fin || b.est || S.t) - S.t0) * 1000), P.x + P.w - fs * .5, y, fs * .95, "#fff", "right", 700); y += rh; });
    const last = S.ci >= COURSES.length - 1; plaque(g, P, last ? "Pályák ›" : "Következő pálya ›", () => { if (last) S.mode = "sel"; else { build(S.ci + 1); S.mode = "brief"; } });
    const bw = Math.min(140, P.w * .28), bh = clamp(P.ph * .62, 30, 44), by = P.py + (P.ph - bh) / 2; pill(g, P.x, by, bw, bh, "↻ Újra", "navy", () => { build(S.ci); S.mode = "brief"; }, clamp(bh * .4, 12, 17)); pill(g, P.x + P.w - bw, by, bw, bh, "Pályák", "navy", () => { S.mode = "sel"; }, clamp(bh * .4, 12, 17));
  }
  function pauseScr(g, W, H) {
    g.fillStyle = "rgba(4,16,40,.6)"; g.fillRect(0, 0, W, H); const fs = V.fs * 1.1, bw = Math.min(W - 60, 320), bh = fs * 2.7, x = (W - bw) / 2; let y = H / 2 - bh * 2;
    txt(g, "Szünet", W / 2, y - fs * 1.6, fs * 2, "#ffe08a", "center", 900);
    pill(g, x, y, bw, bh, "▶ Folytatás", "gold", () => { S.paused = false; }); y += bh + 14; pill(g, x, y, bw, bh, "↻ Újrakezdés", "navy", () => { build(S.ci); S.mode = "brief"; }); y += bh + 14; pill(g, x, y, bw, bh, "Pályák", "navy", () => { S.paused = false; S.mode = "sel"; });
  }
  /* ---------- belépő képernyő és pályaválasztó ---------- */
  function cover(g, im, W, H, fy) { const s = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; g.drawImage(im, (W - w) / 2, (H - h) * (fy == null ? .5 : fy), w, h); }
  function title(g, W, H, t) {
    const im = img(W >= H ? "kezdo_f" : "kezdo_a"); if (im) cover(g, im, W, H, .3); else { g.fillStyle = "#0d2a52"; g.fillRect(0, 0, W, H); txt(g, "Betöltés…", W / 2, H / 2, 22, "#fff", "center"); }
    const fs = clamp(Math.min(W, H) * .05, 17, 26), bw = Math.min(W - 40, 380), bh = fs * 2.9, x = (W - bw) / 2, y = H - bh * 2 - 54, gr = g.createLinearGradient(0, y - 60, 0, H); gr.addColorStop(0, "rgba(4,20,46,0)"); gr.addColorStop(1, "rgba(4,20,46,.7)"); g.fillStyle = gr; g.fillRect(0, y - 60, W, H - y + 60);
    pill(g, x, y, bw, bh, `▶  Verseny: ${C.i + 1}. ${C.n}`, "gold", () => { build(S.ci); S.mode = "brief"; }, fs); pill(g, x + bw * .14, y + bh + 14, bw * .72, bh * .82, "Pályaválasztó (20 helyszín)", "navy", () => { S.mode = "sel"; }, fs * .78);
  }
  function select(g, W, H, t) {
    const im = img(W >= H ? "kezdo_f" : "kezdo_a"); if (im) cover(g, im, W, H, .3); g.fillStyle = "rgba(4,18,44,.84)"; g.fillRect(0, 0, W, H);
    const top = env.top() + 4, fs = clamp(Math.min(W, H) * .04, 14, 20); txt(g, "Válassz pályát!", W / 2, top + fs * .8, fs * 1.5, "#ffe08a", "center", 900);
    const cols = W > 1000 ? 5 : W > 640 ? 4 : 2, gap = 10, cw = (Math.min(W, 1240) - 24 - gap * (cols - 1)) / cols, rows = Math.ceil(COURSES.length / cols), y0 = top + fs * 2.2, chh = clamp((H - y0 - 12 - gap * (rows - 1)) / rows, fs * 2.6, 128), x0 = (W - (cw * cols + gap * (cols - 1))) / 2;
    const totalH = rows * (chh + gap), maxS = Math.max(0, totalH - (H - y0 - 8)); S.selScroll = clamp(S.selScroll, 0, maxS); S.selMax = maxS;
    g.save(); g.beginPath(); g.rect(0, y0 - 4, W, H - y0 + 4); g.clip();
    COURSES.forEach((c, i) => { const x = x0 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (chh + gap) - S.selScroll; if (y > H || y + chh < y0 - 4) return; const b = BG[c.id], col = b.f.col.map(hex), best = SV.best[c.id];
      rr(g, x, y, cw, chh, 14); const gr = g.createLinearGradient(0, y, 0, y + chh); gr.addColorStop(0, rgba(mix(col[0], b.ej ? [20, 20, 70] : [255, 255, 255], b.ej ? .3 : .25), 1)); gr.addColorStop(1, rgba(col[4], 1)); g.fillStyle = gr; g.fill(); g.strokeStyle = i === S.ci ? "#ffdd3c" : "rgba(216,169,59,.75)"; g.lineWidth = i === S.ci ? 3.5 : 1.5; g.stroke();
      txt(g, `${i + 1}. ${c.n}`, x + 12, y + chh * .3, Math.min(fs * 1.02, chh * .26), "#fff", "left", 900, cw - 48); txt(g, `${c.sub} · ${c.kn} csomó`, x + 12, y + chh * .62, Math.min(fs * .76, chh * .2), "rgba(255,255,255,.9)", "left", 700, cw - 20);
      txt(g, b.ej ? "☾" : "☀", x + cw - 20, y + chh * .3, Math.min(fs * 1.2, chh * .3), b.ej ? "#cfd9ff" : "#ffe66b", "center");
      if (best) txt(g, `Legjobb: ${best.p}. hely · ${env.fmt(best.t * 1000)}`, x + 12, y + chh * .86, Math.min(fs * .7, chh * .18), "#ffdd3c", "left", 800, cw - 20);
      if (y + chh > y0) S.btn.push({ x, y: Math.max(y, y0), w: cw, h: chh, fn: () => { build(i); S.mode = "brief"; } }); });
    g.restore();
  }

  build(S.ci); S.mode = "title";
  const API = {
    step(dt) { step(dt); },
    draw(g, W, H, t) {
      view(W, H); S.btn = [];
      if (S.mode === "title") return title(g, W, H, t);
      if (S.mode === "sel") return select(g, W, H, t);
      S.obst = S.obst || S.marks.concat([S.pin, S.rc]);
      if (S.mode === "brief") { cam.x += (0 - cam.x) * .05; cam.z += (30 - cam.z) * .05; }
      drawScene(g, W, H, t);
      if (S.mode === "brief") return briefing(g, W, H, t);
      if (S.mode === "done") { if (performance.now() - S.doneT > 500) results(g, W, H, t); return; }
      hud(g, W, H, t); if (S.paused) { S.btn = []; pauseScr(g, W, H); }
    },
    down(x, y, W, H, e) {
      for (let i = S.btn.length - 1; i >= 0; i--) { const b = S.btn[i]; if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { if (S.mode === "sel") { S.dragY = y; S.dragS = S.selScroll; S.dragBtn = b; return; } b.fn(); return; } }
      if (S.mode === "sel") { S.dragY = y; S.dragS = S.selScroll; S.dragBtn = null; return; }
      if ((S.mode === "count" || S.mode === "race") && !S.paused) ptr[(e && e.pointerId) || 0] = x < W / 2 ? -1 : 1;
    },
    move(x, y) { if (S.mode === "sel" && S.dragY != null) { S.selScroll = S.dragS - (y - S.dragY); if (Math.abs(y - S.dragY) > 8) S.dragBtn = null; } },
    up(x, y, W, H, e) { delete ptr[(e && e.pointerId) || 0]; if (S.mode === "sel" && S.dragY != null) { const b = S.dragBtn; S.dragY = null; S.dragBtn = null; if (b) b.fn(); } },
    cancel(e) { delete ptr[(e && e.pointerId) || 0]; S.dragY = null; },
    wheel(dy) { if (S.mode === "sel") S.selScroll += dy; },
    key(k, on) {
      if (k === "ArrowLeft" || k === "a" || k === "A") keys.l = on; else if (k === "ArrowRight" || k === "d" || k === "D") keys.r = on;
      else if (on && (k === "p" || k === "P" || k === " ") && (S.mode === "count" || S.mode === "race")) S.paused = !S.paused;
      else if (on && k === "Enter") { if (S.mode === "title") { build(S.ci); S.mode = "brief"; } else if (S.mode === "brief") S.mode = "count"; }
    },
    close() { for (const k in ptr) delete ptr[k]; },
    _dbg: { S, cam, build, COURSES, get ME() { return ME; }, set auto(v) { S.auto = v; } },
    help: ""
  };
  window.__zreg = API; return API;
};
})();
