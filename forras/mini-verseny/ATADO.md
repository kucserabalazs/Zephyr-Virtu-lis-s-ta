# MINI VITORLÁSVERSENY MEGÚJÍTÁSA – átadó jegyzet (2026-12-23 20:50)

## Balázs kérése (2026-12-23 20:06, a lényege)
A Zephyr Apartman dekorációs mini vitorlásversenye legyen sokkal részletgazdagabb és látványosabb: hajók, vitorlák, spinakkerek; forduláskor ne legyen kétdimenziós hatás; szebb bóják, tengeri szörny, kajakosok, rendőrhajó, helikopter, mentés (az ember most nem élethű), víz, felhő, vihar; esetleg több érdekes jelenet. Teljes átnézés, minden apró részlet szépen kidolgozva. Legnagyobb fokozat.

## Hol van most
- `weboldal/uj/index.html`, `zephyrRegatta(CID, MODE)` (4bff042: 5894–7449. sor). Három vászon: `#regatta` (kezdőoldal, 130 px magas, telefonon 54 px), `#evpRegatta` (programajánló fejléce), `#lbRegatta` (képnagyító).
- Külön példány a 3D bejárásban: `weboldal/virtualis-seta/index.html` (4bff042: 4333. sortól), csak PC-nézetben látszik.
- Próba: a cím végére írt `#regatta=police` (police, plane, blimp, steam, rescue, storm, kayak, buoy, sub, monster, race).
- A „lapos” fordulás oka: a hajó egyetlen oldalnézeti rajz, amelyet a program vízszintesen összenyom (`b.fx`).

## Állás
- KÉSZ: átnézés; etalon az eredetiről a Mac-en: `ETALONOK/Etalon Mini vitorlasverseny eredeti Ver 1.0 2026-12-23 2025.zip`.
- KÉSZ: ChatGPT-képsorok (ebben a mappában: `kepsorok-2026-12-23/`), vitorlás szempontból ellenőrizve és javíttatva. A szél mindenhol jobbról balra fúj.
- „MEHET” megvan (2026-12-23 20:51). Az építés elkezdődött: saját mappa `weboldal/mini-verseny/`, források `forras/mini-verseny/`.
- ÉLESÍTVE SEMMI.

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
