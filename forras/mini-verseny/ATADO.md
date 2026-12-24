# MINI VITORLÁSVERSENY MEGÚJÍTÁSA – átadó jegyzet (2026-12-24 03:40)

## Balázs kérése (2026-12-23 20:06, a lényege)
A Zephyr Apartman dekorációs mini vitorlásversenye legyen sokkal részletgazdagabb és látványosabb: hajók, vitorlák, spinakkerek; forduláskor ne legyen kétdimenziós hatás; szebb bóják, tengeri szörny, kajakosok, rendőrhajó, helikopter, mentés (az ember most nem élethű), víz, felhő, vihar; esetleg több érdekes jelenet. Teljes átnézés, minden apró részlet szépen kidolgozva. Legnagyobb fokozat.

## Hol van most
- `weboldal/uj/index.html`, `zephyrRegatta(CID, MODE)` (4bff042: 5894–7449. sor). Három vászon: `#regatta` (kezdőoldal, 130 px magas, telefonon 54 px), `#evpRegatta` (programajánló fejléce), `#lbRegatta` (képnagyító).
- Külön példány a 3D bejárásban: `weboldal/virtualis-seta/index.html` (4bff042: 4333. sortól), csak PC-nézetben látszik.
- Próba: a cím végére írt `#regatta=police` (police, plane, blimp, steam, rescue, storm, kayak, buoy, sub, monster, race).
- A „lapos” fordulás oka: a hajó egyetlen oldalnézeti rajz, amelyet a program vízszintesen összenyom (`b.fx`).

## Állás (2026-12-24 03:40, Ver 3.1)
- KÉSZ, ELŐNÉZETBEN, ÉLESEN SEMMI: mind a 24 választható jelenet (13 régi + 11 új) és a polip új befejezése, mind a négy helyen (kezdőoldal, programajánló, képnagyító, 3D bejárás).
- Élő előnézet: https://claude.ai/artifact/KgmjRcPm8v2KwpUu9YkdkP („Nézd meg közelről”, „Jelenetek”, bal felül kép/mp és a futó jelenetek nevei; ezek csak az előnézetben vannak, forrásuk `probapult.html`). Pontosan 1111 képpont széles ablakban rejtett akadásmérő is látszik (45 ms-nál hosszabb kockák, jelenetindítások).
- 01:36, 01:38, Balázs: a hajók ne oldalazva csússzanak; a széliránnyal csalni szabad. JAVÍTVA: a hajótest iránya (`th`) mindig a tényleges haladás iránya; a szélhez mért szög (`sze`) külön jár, abból dolgozik a vitorla, a dőlés, a legénység és a sebesség. Ezt a szétválasztást nem szabad visszavonni.
- 02:29, Balázs: a hajók hagyják el a képet jobbra is, balra is, ne csak a bóják körül keringjenek; hol a polip, a viharfelhő, a helikopteres mentés és a többi? KÉSZ: a hajók többsége (66 : 19 arány) kimegy a képből, és kintről jön vissza (`60-verseny.js`: `ki`, `kimegy`, `bejohet`, `bejon`, `donto`); új műsorrend (`65-jelenet.js`: `MUSOR`, `HOSSZ`, `SZEREP`, `szervez`): egy fő szál (mentés, polip, vihar elöl) és közben gépen legfeljebb 2, telefonon 1 mellékszál. A három kiemelt jelenet kb. 2–2,7 percen belül megjelenik, üresjárat legfeljebb kb. 3 mp.
- 02:57, Balázs: a léghajóról hiányzik a Zephyr-logó. KÉSZ: az eredeti logó a léghajó mindkét oldalán (`epit/jarmuvek2.py` `leghajologo()`, `matricaL` a csomagban).
- 03:16, Balázs: az „Isten hozott!” z betűje g-nek látszik. OK: az előnézeti csomagból kimaradt a felirat saját betűkészlete (Alex Brush), ezért a Mac a „Brush Script MT” betűt tette a helyére, annak a z-je lefelé hurkolt. Az élő oldalon az Alex Brush betöltődik, ott a z rendes. JAVÍTVA: a betűkészlet bekerült az előnézetbe; `uj/index.html`: a „Brush Script MT” kikerült a tartalékok közül (helyette Snell Roundhand, Apple Chancery – mindkettő z-je rendes, a Mac-en megnézve), az Alex Brush előre töltődik, és betöltés közben nem villan be más betű (`font-display: block`).
- 03:16, Balázs: a „8621 Zamárdi, Gáspár András utca 58.” kis felirat kerüljön le a nyitóképről. KÉSZ: a `hero-note` HTML- és CSS-sorai törölve; a lap alján, a biztonsági résznél a cím megmaradt. Az elrendezés nem mozdult (hat képméreten mérve).
- Mérők: oldalazás `node proba/csusz.js '[[1240,130,7.3,5,6,0]]' | python3 proba/csusz.py`; minden vízi test ütközése `node proba/testek.js '[[1240,130,7.3,5,20,false]]' | python3 proba/testek.py`; műsor idővonala `proba/musor.js | proba/musor.py`; kimenők aránya `proba/arany.js`; képsor `proba/film.py`; egész oldal `proba/seta.js`.
- Mac-en mérve (a Claude app böngészője, 1111×760): átlag 16,8 ms kockánként (60 kép/mp), 65 mp alatt nem volt 45 ms-nál hosszabb kocka.
- Minőségtartás (`90-indit.js` `merleg`): ha lassú a gép, kisebb felbontást próbál, de csak akkor marad annál, ha tényleg gyorsabb lett; ha van tartalék, később visszapróbálja az éleset. (Korábban egy átmeneti lassulás, pl. háttérbe tett ablak után a sáv végig homályos maradt volna.) Próbája kitalált gépekkel: 12 eset, mind jó.
- A jelenetek saját rajzolóprogramjai a nyitó felirat alatt, a háttérben elkészülnek (`Motor.elore`), így a vihar, a polip, a repülő, a tűzijáték indulása nem akaszthatja meg az oldalt. Új rajzolóprogramnál az `elore()` listájába is fel kell venni.
- Kiadás: `bash kiad.sh` (modellekkel) vagy `bash kiad.sh gyors`. Az ág a `vendegkezeles` 1e9066c (élő) állapotával össze van fésülve; különbség: `weboldal/uj/index.html` (a verseny kódja, betűkészlet, címfelirat), `weboldal/virtualis-seta/index.html` (a verseny kódja), új mappa `weboldal/mini-verseny/`.
- KÖVETKEZŐ LÉPÉS: Balázs „mehet”-je az élesítésre. Előtte újra össze kell fésülni a `vendegkezeles` akkori legfrissebb állapotával.

## Balázs döntései (2026-12-23 20:48 és 20:51)
1. A képsorok MEHETNEK (minden jelenet, 02–10).
2. A 12 új jelenet MIND mehet (11-otletek.jpg). A mozdulataikhoz a szabálya szerint még több kockás ChatGPT-képsor kell, bemutatással.
3. A szörny ELVISZI a hajót („vigye csak el”), nem engedi el: az 1–5. kocka után lehúzza a mélybe, mint a régi változatban.
4. Mind a négy helyen cserélni kell: kezdőoldal, programajánló fejléce, képnagyító, 3D bejárás.

## Megkötések
- A sáv helye és mérete nem változik. A nyitóképhez (szerkezet, háttérvideó, vezérlés) és a fejléchez tilos nyúlni; a fejlécen egy másik beszélgetés dolgozik, a stégjátékos regattán egy harmadik.
- Külön ág: `mini-verseny-2026-12-23` (a `vendegkezeles` 4bff042 állapotából).
- Balázs 2026-11-10-i döntése: a kis dekorációs verseny is előre kisütött fényű, valódi modellekből készüljön, takarékosan (ha nem látszik, álljon le).
- A Zephyr valódi kinézete: FOLYTATAS.md, „2026-11-11 01:50 – A VALÓDI ZEPHYR HAJÓ”.
- Bemutatás előtt minden jelenetet képkockánként, nagyítva meg kell nézni; élesítés csak a „mehet” után.
