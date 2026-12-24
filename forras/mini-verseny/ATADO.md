# MINI VITORLÁSVERSENY MEGÚJÍTÁSA – átadó jegyzet (2026-12-24 02:21)

## Balázs kérése (2026-12-23 20:06, a lényege)
A Zephyr Apartman dekorációs mini vitorlásversenye legyen sokkal részletgazdagabb és látványosabb: hajók, vitorlák, spinakkerek; forduláskor ne legyen kétdimenziós hatás; szebb bóják, tengeri szörny, kajakosok, rendőrhajó, helikopter, mentés (az ember most nem élethű), víz, felhő, vihar; esetleg több érdekes jelenet. Teljes átnézés, minden apró részlet szépen kidolgozva. Legnagyobb fokozat.

## Hol van most
- `weboldal/uj/index.html`, `zephyrRegatta(CID, MODE)` (4bff042: 5894–7449. sor). Három vászon: `#regatta` (kezdőoldal, 130 px magas, telefonon 54 px), `#evpRegatta` (programajánló fejléce), `#lbRegatta` (képnagyító).
- Külön példány a 3D bejárásban: `weboldal/virtualis-seta/index.html` (4bff042: 4333. sortól), csak PC-nézetben látszik.
- Próba: a cím végére írt `#regatta=police` (police, plane, blimp, steam, rescue, storm, kayak, buoy, sub, monster, race).
- A „lapos” fordulás oka: a hajó egyetlen oldalnézeti rajz, amelyet a program vízszintesen összenyom (`b.fx`).

## Állás (2026-12-24 02:21)
- KÉSZ, ELŐNÉZETBEN, ÉLESEN SEMMI: mind a 25 jelenet (a régiek + a 12 új + a polip új vége), mind a négy helyen (kezdőoldal, programajánló, képnagyító, 3D bejárás).
- Élő előnézet: https://claude.ai/artifact/KgmjRcPm8v2KwpUu9YkdkP („Nézd meg közelről”, „Jelenetek”, bal felül képfrissítés-kiírás; ezek a gombok csak az előnézetben vannak).
- 2026-12-24 01:36, Balázs: „Jobbra haladva a hajók oldalazva csúsznak a vízen és nem orral előre”; 01:38: „itt csalhatsz a széliránnyal a szebb megjelenés érdekében”. JAVÍTVA: a hajótest iránya (`th`) mindig a tényleges haladás iránya; a szélhez mért szög (`sze`) külön jár, abból dolgozik a vitorla, a dőlés, a legénység és a sebesség. Ezt a szétválasztást nem szabad visszavonni.
- Mérő: `node proba/csusz.js '[[1240,130,7.3,5,6,0]]' | python3 proba/csusz.py` (oldalazás fokban, minden testre); ütközés: `proba/szim2.js … | python3 proba/szk.py`; indulási esélyek: `proba/indul.js`; képsor: `proba/film.py`.
- Kiadás: `bash kiad.sh` (modellekkel) vagy `bash kiad.sh gyors`. Az ág a `vendegkezeles` 7fbd407 (élő) állapotával össze van fésülve; csak a verseny kódrésze különbözik: `weboldal/uj/index.html` (2 hely), `weboldal/virtualis-seta/index.html`, új mappa `weboldal/mini-verseny/`.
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
