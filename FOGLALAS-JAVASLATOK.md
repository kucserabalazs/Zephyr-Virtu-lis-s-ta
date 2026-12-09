# Foglalási rendszer – átnézés és javaslatlista (2026-12-09)

Állapot: a programban SEMMI nem változott. Munkaág: `vendegkezeles` = `705bff6`. Visszaállási pontok: `etalon-foglalas-elott-20261209` = `8f644cd` (19:32-es állapot) és `etalon-foglalas-elott-20261209-1958` = `705bff6` (a mostani állapot).
Jelölés: (látszik) = a vendég vagy te látod a változást · (nem látszik) = csak a működés változik.

## A. Adatok egyszer – foglalás ↔ vendégbejelentő lap ↔ admin
Mért tények:
- A foglalásnál 6 kötelező mező van: név, telefon, e-mail, születési hely, születési idő, okmányszám (uj/index.html 5078–5083. sor).
- A vendégbejelentő lap (vendegkezeles.php 213. sor) a foglalásból csak a nevet, e-mailt, telefont veszi át. A születési helyet, időt és az okmányszámot a vendég másodszor is beírja.
- A foglalás az okmányszámot titkosítás nélkül tárolja (index.php 1649. sor; az adatfájl sima szöveg, + 14 napi biztonsági másolat), miközben az űrlap ezt írja: „Titkosítva tároljuk”. A bejelentőlap adatai titkosítottak és törölhetők.
- Az adminban a foglaló születési adata és okmánya külön sorban áll (admin 1816–1817. sor), közben a „Vendégbejelentő lap: hiányzik” felirat látszik.
- Az „Üzenet a szállásadónak” (foglalás) és a „Speciális igény” (bejelentőlap) két külön helyre mentődik; az admin csak a másodikat emeli ki.

1. (látszik) A foglalásnál csak 3 kötelező mező marad: név, telefon, e-mail (+ üzenet). A születési hely, idő és okmányszám innen kikerül, csak a bejelentőlap kéri, egyszer, titkosítva. A nagykorúságot egy pipa igazolja.
   1b. (másik út) A mezők maradnak a foglalásnál, de a bejelentőlap 1. utasa előre ki lesz töltve belőlük, és a tárolás titkosított lesz.
2. (nem látszik) A bejelentőlap előre kitöltve nyílik: 1. utas neve, számlázási e-mail és telefon, a foglalásnál írt üzenet, az utasok száma.
3. (nem látszik) Az „Üzenet a szállásadónak” és a „Speciális igény” egy mező lesz, az adminban egy kiemelt helyen.
4. (látszik, csak admin) A foglaló születési adata és okmánya a „Vendégbejelentő lap” blokkba kerül, egy helyre.
5. (nem látszik) A már eltárolt okmányszámok (régi foglalások és a 14 napi másolatok): titkosítás, vagy törlés a távozás után. Balázs dönt.
6. (látszik) A „kész” oldal és a visszaigazoló levél megmondja, mi jön: 1. jóváhagyás e-mailben · 2. előleg · 3. vendégbejelentő lap linkje · 4. érkezés 15:00-tól.
7. (nem látszik) Az érkezés / távozás ideje és az előleg módja mindenhol a beállításból jön. Most a 15:00 és a 10:00 több helyen be van írva; a foglaló bekapcsolt bankkártyás fizetésnél (Barion) is csak átutalást ír.
8. (nem látszik) A „kész” oldal a szerver által számolt összeget mutatja. Több apartmannál a képernyő és a levél előlege 100 Ft-tal eltérhet (a szerver apartmanonként kerekít, a lap az összegre). Példa: 2 apartman, 1–1 felnőtt, 3 éj, 22 000 Ft/éj → képernyő 40 700 Ft, szerver 40 600 Ft.

## B. Biztonság
9–10. Két pont; a részletek csak a Mac-en lévő példányban vannak (`BALATONI_UDULES.hu/FOGLALAS-JAVASLATOK.md`).

## C. Egyszerűbb foglalási út
Mért tények telefonon (390×844; a látható rész 754 képpont magas):
- Dátumválasztás után az apartmanok 1 979 képponttal lejjebb kezdődnek (2,6 képernyő görgetés). 375×667-es telefonon ez 3,4 képernyő.
- A „Tovább az adatokhoz” gomb 2 909 képpontnál van (lista nézetben 4 601-nél), nem ragad a képernyő aljára.
- A dátum és az apartmanok között: „Rugalmas dátum” lista 456 képpont, jelmagyarázat 252 képpont (7 elem).
- A cím + NTAK-szám sáv állandóan 54 képpontot foglal a képernyő alján.
- Betűk: magyarázó szöveg 13,5 képpont, a naptár ára 11,5 képpont.

11. (látszik) Dátumválasztás után a lap magától az apartmanokhoz gördül.
12. (látszik, telefon) A „Tovább az adatokhoz” sáv a képernyő aljára ragad (apartman · dátum · ár · gomb). A cím + NTAK-szám a lap végére kerül.
13. (látszik) „Rugalmas dátum ±3 nap”: alapból csukva, egy sorban. Most 7 sor nyitva.
14. (látszik) Jelmagyarázat 7 helyett 4 elem: szabad · foglalt · kiválasztva · távozási nap. A „távozik vendég / érkezik vendég / váltónap” jelölés kikerül a vendég naptárából.
15. (látszik) Hajóra / kártyára koppintás = kijelölés, ha már van dátum. Most a koppintás másik képernyőre visz, kijelölni csak egy felirat nélküli kis körrel lehet.
16. (látszik) A fejléc lépései 3 helyett 4: 1 Mikor · 2 Melyik apartman · 3 Adatok · 4 Kész.
17. (látszik) A „Tulajdonosi belépés” link kikerül a vendég foglaló ablakából.
18. (látszik) Űrlap: hibaüzenet a hibás mező alatt; telefonon az összesítő (apartman, dátum, végösszeg) az űrlap tetején. Most a Küldés gomb alatt van.
19. (látszik, telefon) Betűméret: magyarázó szöveg 13,5 → 16 képpont, naptár ára 11,5 → 13 képpont.
20. (látszik) A naptár fölött egy sor: „Nyitva: május 15. – október 15.” Most télen magyarázat nélkül állnak az áthúzott hónapok.
21. (nem látszik) Ha a vendég bezárja az ablakot, a választott napok és a beírt adatok megmaradnak a saját böngészőjében.
22. (látszik) Egységes megszólítás. Most az űrlap tegez („add meg”), a kész oldal és a szerver hibaüzenetei magáznak („Hívjon minket”). Balázs dönt: tegezés vagy magázás.

## D. A két apartman-nézet összevonása
23. (látszik) Egy nézet, kapcsoló nélkül: fényképes apartmankártya, a sarkán az apartman névadó hajója úszik (a mostani hajórajz kicsiben). Szabad: a hajó úszik, „Kiválasztom” gomb, ár az időszakra. Foglalt: a kép elhalványul, a hajó elsüllyed, „FOGLALT” zászló. Telefonon alacsony kártya (most 400 képpont, lesz kb. 170).
   23b. (másik út) Marad a két nézet, de a fényképes az alap, a hajós „Játékos nézet” néven választható.

## E. Kidolgozottság – képek és ikonok a ChatGPT-vel
24. (látszik) Egységes ikonkészlet, kb. 24 db, a mostani kék–arany stílusban (lépések, érkezés, távozás, SZÉP-kártya, férőhely, ágy, fürdő, konyha, terasz, klíma, wifi, parkoló, babaágy stb.).
25. (látszik) Apartmankártyán 4–5 ikonos felszereltségsor. A pontos lista apartmanonként Balázstól kell, vagy a kezdőlap leírásaiból, jóváhagyással.
26. (látszik) A „kész” oldal új képe (vitorlás a kikötőben, zászlódísz). A ház nem lesz vízparti.
27. (látszik) A 4 lépéses menethez 4 kis kép (levél, előleg, bejelentőlap, kulcs).
28. (látszik) Halvány hullám-háttér a fejléc és az oldalsáv mögé; kép az üres állapothoz („nincs szabad apartman”).

## F. Hibák
29. (látszik) Az „Állapot: jóváhagyásra vár…” doboz szövege szétesik gépen és telefonon is (3 oszlopba törik).
30. (nem látszik) 5 szöveg nincs lefordítva (német és angol próbán magyar maradt): 3 jelmagyarázat-sor, a Kadett „Saját használatú lakás…” szövege, az üzenet mező mintaszövege.
31. (látszik) Az űrlap „Titkosítva tároljuk” mondata most nem igaz (lásd 1. és 5.).

## G. Kódtisztítás és törlés (valódi törlés)
32. (nem látszik) A vitorlásverseny programja 3 példány helyett 1. A kezdőlap 1 162 247 karakteréből kb. 338 ezer (29%) ismétlés; a 3 példány 1553 sorából 6–8 sor tér el.
33. (nem látszik) A foglaló program 3 lapon van másolatban (kezdőlap, séta, VR-játék; egyenként kb. 162 ezer karakter; a kezdőlapé és a sétáé betűre azonos, a VR-játéké 15 sorban tér el) → 1 közös fájl.
34. (látszik) A régi tulajdonosi felület törlése a 3 lapról (laponként kb. 50 ezer karakter); a lábléc és a séta „Tulajdonosi belépés” linkje az admin appra mutat.
35. (nem látszik) Soha nem futó programrészek törlése: a régi apartmanválasztó (`viewApts`, `boatArt`; a `render()` második `if (st.step === 2)` sora miatt nem fut le), és a törlések után feleslegessé váló stílusszabályok.
36. Fájlok. A kezdőlap és az admin mappáiban nincs biztosan használaton kívüli kép (a -xl és -k képeket a program futás közben tölti be). Jelöltek, Balázs döntése:
   - `archivum/wordpress-bovitmeny-elavult/` – 11 fájl
   - `forras/tools/build_home.py` – nem létező mappákra hivatkozik
   - `FELADAT_START.md` – a nov. 2-i éjszakai feladat
   - `weboldal/Zephyr Apartman Kellékek/Zephyr_Apartman_Zamardi_film.mp4` (54,5 MB) és `Zephyr_Apartman_1024x1024.png` (1 MB) – egyik lap sem hivatkozik rájuk
   - `forras/` – 536 fájl, 52 MB munkaanyag
   A séta (318 MB) és a VR-játék (37 MB) fájljai külön menetben nézhetők át: ott minden jelenetet be kell tölteni a biztos listához.

## H. További ötletek
37. (látszik) „Foglalásom” oldal a vendégnek: egy link, egy oldalon az állapot, a fizetés és a bejelentőlap. Most ez 2 külön oldal, 2 külön linkkel.
38. (látszik) A foglaló tetején 3 rövid sor: „Most nem kell fizetni · A tulajdonos hagyja jóvá · Nincs rejtett költség”. A válaszidőt Balázs adja meg.
39. (látszik) Az ár alatt: „Az ár tartalmazza: …” – amit Balázs megad.
40. (nem látszik) Gépi próbafoglalás minden módosítás után 4 képernyőméreten (1720×1380, 390×844, 375×667, 430×932), eltárolt mintaképekkel.

## Javasolt sorrend
1) B + F + A · 2) C · 3) D + E (ChatGPT-képek) · 4) G · H külön döntés.

## Fokozat a megvalósításhoz
A, B, D: Fable 5.2, Max · C, E, F: Fable 5.2, normál · G: Opus 5.5, normál.

## Az átnézés számai
- Beolvasva: vendégoldal 91 732, admin 27 594, bejelentőlap-program 11 901 karakter (együtt 131 227) + a szerverfájlból kb. 600 sor (kb. 63 ezer karakter, pontosan nem mérhető: az adatvédelmi szűrő a fájlt csak a Read eszközzel engedi olvasni) + a jegyzetből kb. 16 ezer. Összesen kb. 210 ezer karakter (a becslés 310 ezer volt).
- Képernyőfotó: 26 készült, 20-at néztem meg (13 képen).
- Próbák: a foglalás végigkattintva gépen (1720×1380) és telefonon (390×844) bemutató módban, hibaüzenet nélkül; német és angol nyelven; méretek 4 képernyőn; admin bemutató módban (foglaláslista, foglalás adatlapja).
- Nem néztem át: a levelek szövegét (index.php), a fizetőoldalt (fizetes.php), a bejelentőlap képét a vendég szemével, a sétában és a VR-ben megjelenő foglalót.
