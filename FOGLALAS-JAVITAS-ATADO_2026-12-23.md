# FOGLALÁSI RENDSZER JAVÍTÁSA ÉS SZÉPÍTÉSE – átadó jegyzet új beszélgetéshez (2026-12-23 18:45)

## Balázs kérése (2026-12-23 18:35, szó szerint)
„Hibát találtam a foglalási rendszerben. Ha mondjuk 6 fő szeretne foglalni akkor a + 2 főnek nem válik elérhetővé a két fős apartmanok illetve nagyobb létszám esetén nem kínálja fel automatikusan a megoldásokat esetleg, ha nincs az adott időszakban szállás az alternatív dátumok és apartmanok lehetőségét. Gyakorlatilag elakadtam a foglalással. Ez súlyos hiba és azonnali megoldásra szorul. Azon kívül a foglalási oldal számomra még mindig nem elég szép és átlátható! szeretném a jelenlegi külsőt megőrizve szebbé, jobban kezelhetőbbé tenni. Ennek érdekében a legmagasabb fokozaton szeretném, hogy megvizsgáld és kijavítsd, és a megjelenés szebbé tétele érdekében használd a ChatGPT-t is.”

## Kiindulás
- GitHub: kucserabalazs/Zephyr-Virtu-lis-s-ta, `vendegkezeles` ág, 90a25da vagy frissebb (= az élő oldal). Új ágon kell dolgozni.
- Fájl: `weboldal/foglalas/zephyr-foglalo.js` (140 870 bájt, 1256 sor; a kezdőlap és a 3D bejárás is ezt használja). Szerver: `weboldal/virtualis-seta/api/index.php` (csak Read/Edit eszközzel szerkeszthető).
- Mac: BALATONI_UDULES.hu/Zephyr_weboldal_TELJES_mentes_2026-12-23_1840_informacios-pult-es-kalauz_11caab1.zip
- Próba: PHP-kiszolgáló az oldal másolatán, `uj/?teszt=67ea60f108d1ee9ca906`; minta: `forras/info-pult/probak/fog5.py` (végig a foglaláson, gépen és telefonon).

## A hiba okai (kipróbálva, nem feltételezés)
1. ELAKADÁS. Ha a vendég egy apartman kártyájáról nyitja a foglalót (`st.pre`), a létszám annak a férőhelyénél megáll: 6 főt kérve 4 maradt, a + gomb pedig működőnek látszik. Hely: a `b.dataset.st` kezelője (kb. 1196. sor): `cap = … pa ? pa.cap : …`. Ugyanez a korlát: 823. és 846. sor (`paxBox(a.cap …)`).
2. SZABAD APARTMAN „FOGLALT” ZÁSZLÓVAL. 3–4 főnél a szabad Dingi és Kalóz letiltva, „Legfeljebb 2 főnek” felirattal és piros FOGLALT zászlóval jelenik meg, ezért a Dingi + Kalóz páros sem választható. Hely: `aptState()`, 655. sor: `need() > a.cap && need() <= maxCap()`.
3. NINCS AUTOMATIKUS AJÁNLAT. 6 és 10 főnél a rendszer csak ennyit ír: „Jelöljön ki egy vagy több apartmant”. A legolcsóbb kombinációt kiszámoló `bestFor()` megvan (428. sor), de a program sehol nem hívja meg; ráadásul `st.pre` esetén csak azt az egy apartmant nézi.
4. NINCS VALÓDI ALTERNATÍVA. A `nearest()` (415. sor) csak ±21 napot néz, egyetlen időszakot ad, és `st.pre` esetén a többi apartmant kihagyja. Más apartman ugyanarra a napra, rövidebb vagy eltolt időszak nincs felkínálva.
5. A számláló a ház férőhelyénél (4+2+4+2+4 = 16 fő) áll meg. A kódban nincs hozzá felirat; ezt ki kell próbálni, és meg kell írni a vendégnek, mi a teendő (telefonszám).

## Elvárt működés
- Bármilyen létszám beírható a ház férőhelyéig, akkor is, ha egy apartman lapjáról indult a vendég.
- A dátum és a létszám jóváhagyása után rögtön 2–3 kész ajánlat, teljes árral, egy koppintással kiválasztható (legolcsóbb; legkevesebb apartman; ha indulásnál volt kiválasztott apartman, az benne legyen).
- Ha nincs elég hely: a legközelebbi korábbi és későbbi időszak, másik apartman vagy kombináció ugyanarra a napra. Soha ne legyen zsákutca, mindig legyen továbblépő gomb.
- FOGLALT zászló csak valóban foglalt apartmanon.
- Minden apartmanba kell legalább egy felnőtt (ez a szabály marad).
- A létszámot és a dátumot továbbra is jóvá kell hagyni (Balázs, 2026-12-19).

## Megjelenés
- A jelenlegi külső marad, csak szebb, szellősebb, áttekinthetőbb. Előbb ChatGPT-vel készült látványterv, Balázs „mehet”-je után kód.
- A gépes és a telefonos beállítás külön kezelendő. Balázs nem lát jól: nagy betűk telefonon.
- Az adattitkosítással nem foglalkozunk. Az admin Próbafoglalás gombját nem kell neki említeni.

## Menet
1. A hiba javítása és próbája: 1–17 fő, apartman lapjáról és a főgombról indulva, telt háznál, gépen és 390 képpontos telefonon, 24 nyelv, közben a látványterv a ChatGPT-vel.
2. Bemutatás az előnézetben → Balázs „mehet”-je → feltöltés (FileZilla: fw.elin.hu:2101, web10918_balaton, /web) → élő próbafoglalás.
A hibajavítás a szépítés előtt, külön is élesíthető, ha Balázs rábólint.

## Tilos
A nyitóképhez, a fejléchez és a „Pizza a kacsáknak” játékhoz nyúlni. Élesíteni „mehet” nélkül. A `proba` mappát törölni.
