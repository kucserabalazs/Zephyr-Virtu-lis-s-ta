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
- PROGRAM MÉG NINCS. Balázs szabálya szerint a „mehet” előtt egy sor kód sem írható a mozdulatokhoz és a jelenetekhez.
- ÉLESÍTVE SEMMI.

## Balázs döntésére vár
1. Mehetnek-e a képsorok?
2. A 12 új jelenetötletből (11-otletek.jpg) melyik kell?
3. A szörny elengedje a hajót (képsor), vagy lehúzza a mélybe (mostani)?
4. Mind a négy helyen lecseréljük, vagy csak a kezdőoldalon?

## Megkötések
- A sáv helye és mérete nem változik. A nyitóképhez (szerkezet, háttérvideó, vezérlés) és a fejléchez tilos nyúlni; a fejlécen egy másik beszélgetés dolgozik, a stégjátékos regattán egy harmadik.
- Külön ág: `mini-verseny-2026-12-23` (a `vendegkezeles` 4bff042 állapotából).
- Balázs 2026-11-10-i döntése: a kis dekorációs verseny is előre kisütött fényű, valódi modellekből készüljön, takarékosan (ha nem látszik, álljon le).
- A Zephyr valódi kinézete: FOLYTATAS.md, „2026-11-11 01:50 – A VALÓDI ZEPHYR HAJÓ”.
- Bemutatás előtt minden jelenetet képkockánként, nagyítva meg kell nézni; élesítés csak a „mehet” után.
