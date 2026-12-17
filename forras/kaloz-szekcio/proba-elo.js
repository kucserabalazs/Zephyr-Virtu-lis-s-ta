/* Élő adatos kérdések próbája rögzített adattal, 2026-12-17 (csütörtök) napra. Futtatás: node forras/kaloz-szekcio/proba-elo.js */
global.window = {}; const K = global.ZephyrKapitany = require("./agy.js"); for (const n of ["en", "de"]) require("./nyelvek/" + n + ".js"); const E = require("./elo.js"), M = new Date(2026, 11, 17, 11);
const nap = (n) => { const d = new Date(2026, 11, 17 + n, 12); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }, D = (k) => { const i = [...Array(k).keys()]; return { time: i.map(nap), sunrise: i.map((n) => nap(n) + "T07:25"), sunset: i.map((n) => nap(n) + "T15:56"), weather_code: i.map((n) => [3, 61, 2, 0][n % 4]), temperature_2m_max: i.map((n) => 5 + n), temperature_2m_min: i.map((n) => n - 2), wind_speed_10m_max: i.map((n) => 20 + n), wind_gusts_10m_max: i.map((n) => 38 + 3 * n), wind_direction_10m_dominant: i.map((n) => n * 45 % 360), precipitation_probability_max: i.map((n) => n * 5) }; };
window.ZephyrAdat = { vihar: null, ido: { current: { temperature_2m: 4.2, apparent_temperature: .8, weather_code: 3, wind_speed_10m: 24, wind_gusts_10m: 43, wind_direction_10m: 315 }, daily: D(4) }, to: { lake: { date: "2026-12-17", st: { siofok: { lv: 46, chg: 2, wt: .6, ice: "parti" }, tihany: { lv: 41, wt: 5.8, ice: "" }, avg: { lv: 40 } } }, met: { date: "2026-12-17", siofok: { tmax: 3.8, tmin: 1.4, psum: .1 } } }, programok: [{ title: "Adventi vásár", from: nap(2), to: nap(3), time: "10:00", town: "Siófok" }, { title: "Szilveszteri koncert", from: nap(14), time: "20:00", town: "Zamárdi" }] };
global.fetch = async () => ({ json: async () => ({ daily: D(16) }) });
const P = `az elmúlt héten hány centit emelkedett a Balaton vízállása? => vizallas
Mi lenne most az optimális vízállása a Balatonnak? => vizallas
Hány fokos a víz? => vizho
Milyen meleg a Balaton? => vizho
Milyen szél lesz csütörtökön? => szel
Milyen szél lesz jövő hét csütörtökön? => szel
Fúj most a szél? => szel
Milyen idő lesz holnap? => ido
Esni fog a hétvégén? => ido
Fog esni az eső szombaton? => ido
Hány fok lesz december 24-én? => ido
Van most viharjelzés? => viharj
Mikor megy le a nap ma? Mikor van naplemente? => nap
Be van fagyva a Balaton? => jeg
Mennyi eső esett tegnap? => mert
Milyen programok lesznek a hétvégén? => prog
Milyen programok vannak mostanában? => prog
Milyen idő lesz január 20-án? => ido
Mit tegyek viharjelzéskor? => -
Esik az eső, unatkozunk => -
Mit lehet csinálni esőben? => -
Nincs meleg víz => -
Mennyi idő a komp? => -
Mennyi idő alatt érünk oda Budapestről? => -
Visszafizetik ha esik az eső? => -
Mikor kapok számlát? => -
Van klíma? => -
Hol van a konnektor? => -
Van széles ágy? => -
Mi van ha vihar jön? => -
Lehet szabályozni a hőmérsékletet? => -
Ki lehet menni suppal naplementében? => -
Mikor van viharjelzés? => -
Hol szállhatunk sétahajóra naplementében? => -
What is the water temperature? => vizho
How windy will it be on Saturday? => szel
Will it rain tomorrow? => ido
Has the water level risen in the last week? => vizallas
There is no hot water => -
What can we do when it rains? => -
Wie warm ist der See? => vizho
Wie wird das Wetter am Wochenende? => ido
Wie viel Wind gibt es morgen? => szel
Wie hoch ist der Wasserstand? => vizallas`.split("\n").map((l) => l.split(" => "));
(async () => { let j = 0; for (const [q, e] of P) { const r = K.elemez(q, "hu"), k = !["segitseg", "lemondas", "hiba"].includes(r.tipus) && E.mi(q, r.nyelv) || "-"; if (k === e) j++; else console.log("ROSSZ", q, "→", k, "elvárt", e, r.nyelv); if (k !== "-" && process.argv[2]) console.log(`${q}\n   ${(await E.felel(k, q, r.nyelv, M)).t}`); } console.log(`${P.length} kérdés, jó ${j}`); process.exitCode = j < P.length ? 1 : 0; })();
