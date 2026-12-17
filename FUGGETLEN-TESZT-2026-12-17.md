# Független ellenőrzés – Zephyr Apartmanház, új weboldal

Vizsgált változat: `vendegkezeles` ág, 771f04d, másolatban, helyi próbaszerveren (valódi PHP-vel, üres adatokkal). Dátum: 2026-12-17.
A vizsgálat közben új mentés került az ágra (b04d954). A 3., 4. és 6. hibát azon is újramértem: mindhárom megvan. A többi hibát azon nem néztem újra.
Az élő oldalra semmi nem ment, a tárolóban semmit nem módosítottam. A képek a `dokumentumok/fuggetlen-teszt-2026-12-17/` mappában vannak.

## 1. Rövid ítélet

**Így még ne kerüljön a régi oldal helyére.** Az alap jó: a foglalás végigmegy, az árak helyesek, dupla foglalást nem enged, programhiba nem volt. Öt dolgot viszont előtte rendezni kell:
1. az adatkezelési tájékoztató még tervezet,
2. kitalált kóddal 5% kedvezmény kérhető,
3. telefonon a foglaló bezáró gombja kilóg,
4. ha a szerver nem válaszol, minta árak és minta programok jelennek meg,
5. feltöltéskor ellenőrizni kell a naptárszinkront és az oldal címét (8. és 9. pont).

## 2. Hibák

Jelölés: **[biztos]** = legalább kétszer, vagy két külön módon (méréssel és képpel vagy a kódban) igazolva. Kivétel a 22., 29., 30., 31. és 33. pont: ezeket egyszer futtattam le, a működés ott nem függ véletlentől. **[feltételes]** = a próbaszerveren biztos, de az éles beállítástól függ, hogy ott is jelentkezik-e.

### SÚLYOS

**1. Az adatkezelési tájékoztató közzé nem tehető tervezet. [biztos]**
Hol: `Zephyr Apartman Kellékek/adatkezelesi-tajekoztato.pdf`. Innen nyílik a láblécből és a foglalás kötelező jelölőnégyzetéből.
Mit látni: az első oldalon „Tervezet – 2026. október 30.” és „FONTOS – KÖZZÉTÉTEL ELŐTT VÉGLEGESÍTENDŐ”; több helyen „PONTOSÍTANDÓ”, a végén belső ellenőrzőlista. A vendégnek ezt kell elfogadnia. Nem találtam benne a kapitánynak írt kérdések megőrzését sem (90, illetve 30 nap).

**2. Bármilyen kitalált kóddal jár az 5% stégjáték-kedvezmény. [biztos]**
Hol: `virtualis-seta/api/index.php`, `book` rész: a kódnak csak a formáját nézi, azt nem, hogy a játék tényleg kiadta-e.
Ismétlés: Schooner, 5 éj, 2 fő. Kód nélkül 166 000 Ft; `STEG-KITALALT-123` és `STEG-MASIK01-999` kóddal egyaránt 158 000 Ft.

**3. Telefonon a foglaló bezáró × gombja kilóg. [biztos]**
Hol: foglaló fejléce. 375 képpont széles telefonon a gomb 373-nál kezdődik, vagyis nem látszik és nem nyomható. 390-en csak a szélső kb. 16 képpont látszik. 430-on rendben van. A fejléc össze is lapul (kb. 30 képpont magas), gépen 1280×800-ban is levágja a kis vitorlást. Kilépni a bal felső ‹ gombbal lehet.
Kép: `H-foglalo-fejlec-390.png`, `F-kis-1-naptar.jpg`.

**4. A kapitány ott marad a nyitóképen, és gombot takar. [biztos]**
Betöltéskor helyesen nincs ott. De ha a vendég legörgetett az apartmanokhoz, majd visszagörget, a kapitány látható marad a nyitóképen (60 mp múlva is).
1280×800-ban a beszédbuboréka a „Stégjátékok” gombot 100%-ban, a „Virtuális séta” gombot 60%-ban takarja; 375×667-en 80%, illetve 27%. Amíg sétál, az „Apartman foglalás” elé is beáll.
Kép: `H-kapitany-nyitokepen-lap-3.jpg`, `H-kapitany-nyitokepen-kis-3.jpg`, `H-kapitany-gep-seta-gomb.jpg`.

**5. Ha a szerver hibázik, az oldal minta adatokra vált. [biztos]**
Ismétlés: a szerver 500-as hibát ad, vagy nem érhető el.
- A rendezvényeknél kitalált programok jelennek meg („Példa: nyári fesztivál a szabadstrandon”), „3 közelgő program” felirattal.
- A foglaló „Bemutató módba” vált, minta árakkal és minta szabad napokkal. A végén zöld pipa, „Állapot: lefoglalva” és „e-mailben is elküldtük” áll, miközben csak apró betűvel írja, hogy a foglalás nem lett elküldve. A vendég azt hiheti, hogy foglalt.
- Ha a szerver csak nagyon lassú, a foglaló 45 mp után is „Betöltés…” feliraton áll, hibaüzenet nélkül.
Kép: `H-api-hiba-foglalo.jpg`, `H-api-hiba-kesz.jpg`, `X-api-500-programok.jpg`.

### KÖZEPES

**6. Táblagépen „A Balaton most” doboz szétcsúszik. [biztos]**
768, 820, 900 és 1024 képpont szélességen a vízhőfokot eltakarja a másik műszer, a vízállás számai pedig kilógnak és levágódnak. Kép: `H-balaton-most-820.png`.

**7. Több apartmannál más előleget ír a foglaló, mint amit a végén kér. [biztos]**
Korvett + Dingi, 3 éj, 2 felnőtt: az űrlapon 47 900 Ft, a kész oldalon és a levélben 47 800 Ft. Másik időpontra 31 900, illetve 32 000 Ft. Ok: az egyik hely az összesből, a másik apartmanonként kerekít.

**8. A naptárszinkron és néhány vendégoldal „nem található” jelzéssel megy ki. [feltételes]**
Ha az éles `titkos.php` a mintafájl szerint készült (benne van a `http_response_code(404);` sor), akkor a naptár-export, a „Foglalásom” és a „Fizetés” oldal 404-es kóddal érkezik. A böngésző ettől még megmutatja az oldalt, a naptárt viszont a Szállás.hu vagy az Airbnb hibásnak veheti. A sort kivéve a naptár-export 200-as (jó) lett, visszatéve megint 404-es.
Teendő: megnézni az éles fájlt. A jelzést jó kódra állítani az `index.php`-ban is lehet.

**9. A `weboldal/` mappában nincs kezdőfájl. [feltételes]**
Az új oldal az `uj/` almappában van. Ha a `weboldal/` tartalma a tárhely gyökerébe kerül, a balatoni-udules.hu cím nem az új oldalt nyitja, amíg nincs ott átirányító `index.html`. Az `uj/` tartalma önmagában nem tehető a gyökérbe, mert a hivatkozások `../` kezdetűek. A régi oldal címeinek átirányítására sem találtam semmit.

**10. Idegen nyelven a teljes haltetem-rész magyar marad. [biztos]**
Angol, német, arab, francia és kínai nyelven is. Szintén magyar: „biztonság és előrejelzés” (címsor), „Szél ereje”, „szél most, ÉNy”, „levegő:”, „Előrejelzés – 4 nap”, „frissítve”, a műszerek képbe rajzolt feliratai; a programajánlóban „Milyen messze?”, „kb. 1 km a háztól”, „Tovább”, „menetrend”, „Küldd be a programodat”.
Kép: `I-en-haltetem.jpg`, `I-en-idojaras.jpg`, `I-en-programok.jpg`.

**11. Arabul a gépes fejlécben a Foglalás gomb ráfekszik a logóra. [biztos]** 1280 szélességen a logóból csak a csücske látszik. A számok sorrendje is felborul („km/h 14”, „C° 24,2”). Kép: `I-ar-lap-apt.jpg`, `I-ar-idojaras.jpg`.

**12. A házirend 14:00-s érkezést ír, minden más hely 15:00-t. [biztos]** (`hazirend.pdf`, 2022. május 1.)

**13. A be nem fizetett foglalás soha nem szabadul fel. [biztos]**
Egy 60 nappal visszadátumozott, kifizetetlen foglalás ugyanúgy zárta a napokat. A levél 5 napos fizetési határidőt ír, de a lejáratára nem találtam sem felszabadítást, sem figyelmeztetést. Mellé: egyetlen küldéssel mind az öt apartman lefoglalható 30 éjre (4 170 000 Ft), ellenőrzés nélkül. Egy rosszindulatú küldés az egész főszezont lezárhatja.

**14. A „Foglalásom” oldal nem egyezik a kész oldallal. [biztos]**
Csoportos foglalásnál a kész oldal és a levél egy közös összeget és közleményt ad (pl. ZG-…, 32 000 Ft), a „Foglalásom” viszont kettőt, más közleménnyel (ZB-…, 18 400 és 13 600 Ft). Azt is írja, hogy „Foglalását jóváhagytuk”, pedig azonnali foglalásnál nincs jóváhagyás.

**15. A böngésző Vissza gombja nem lépésenként megy vissza. [biztos]**
- Nyitott galériánál nem a galériát zárja, hanem elhagyja az oldalt (telefonon ez a megszokott mozdulat).
- A foglaló 3. lépésénél az egész foglalót bezárja. A dátum és az apartman megmarad, a beírt név elvész.

**16. A múzeum képén horogkereszt és birodalmi sas látszik. [biztos]**
„Világháborúk Múzeuma” kártya, jól kivehetően. Szálláshirdetésen rossz benyomást kelthet, és a tiltott jelképek közzététele jogi kérdés is lehet; ezt nem tudom eldönteni. Másik képet javaslok. Kép: `H-muzeum-kep.jpg`.

**17. Telefonon sok az apró betű. [biztos]**
Apartmantípus, férőhely, emelet: 13 képpont; kártyagombok: 13,5; látnivalók szövege: 14,5; programcímkék: 11–12; foglaló mezői: 15. 16 alatti mezőnél az iPhone koppintáskor magától ránagyít. A hibaüzenet a mező alatt szintén apró.

**18. Gyenge kontraszt. [biztos]**
A színes apartmansorok fehér alapon (elvárt legalább 4,5): Kadett 2,5 · Schooner 2,5 · Dingi 2,6 · Fregatt 3,4 · Kalóz 3,8 · Korvett 4,0. Az időjárás alatti figyelmeztetés („40 km/h feletti lökéseknél…”) fehér betű világoskék alapon, szemre alig olvasható.

**19. Nagy az első betöltés. [biztos]**
Görgetés nélkül gépen 13,1 MB, telefonon 10,5 MB; végiggörgetve 17,7, illetve 16,4 MB. Ebből a nyitóvideó 5,2, illetve 4,2 MB; a többi főleg kép, amely előre letöltődik. 55 képből 18 nem várja meg a görgetést. Lassú mobilneten (1,6 Mbit/mp, lassított processzor) a fő kép 9,2 mp után jelent meg.

**20. Tegezés és magázás keveredik. [biztos]**
A főoldal tegez, a foglaló, a kapitány és a segélykérő rész magáz. Egy szakaszon belül is: „Mentsd el a telefonodba” mellett „ezt a címet mondja be”, „Ne tegye le elsőként!”.

**21. A kereső keveset tud az oldalról. [biztos]**
A cím csak „Zephyr Apartman Zamárdi”. Nincs megosztási kép és leírás (Facebook, Messenger), nincs szállásként megadott cím, telefon és ár a Google-nek, nincs megjelölve az oldal hivatalos címe és a 24 nyelv, nincs oldaltérkép. Megosztáskor üres vagy véletlenszerű előnézet várható.

**22. Billentyűzettel a nyitott foglaló mögé lehet lépni. [biztos]** A Tab a háttérben lévő gombokra visz, nem a foglalóba.

### KICSI

23. A séta telefonos fejlécében a „Menü” gomb vége kilóg (390 széles: 307–411). [biztos] Kép: `S-seta-tel.jpg`
24. A séta visszagombja angolul „BACK”, és a felirat alja levágódik. [biztos]
25. Telefonon a nyerőautomata karja kilóg, a fényképező gombok a játékokra ülnek. [biztos] Kép: `S-jatekok-tel.jpg`
26. A haltetem-rész „a mi lejáróinknál… szólj az egyesületnek” mondata a Zephyr oldalán értelmetlen; a más oldalról átvett szövegből maradt. [biztos]
27. A vendég látja a „Programok szerkesztése (tulajdonos)” hivatkozást. [biztos]
28. A naptár a zárt szezont „foglalt”-nak mutatja; május 15. „távozási nap” jelölést kap, pedig nincs távozó. Szezonon kívül a szerver is „már foglalt”-at ír. [biztos]
29. A „Kell fizetni a bicikliért?” kérdésre a kapitány válasza „Igen, a kerékpárok…” kezdetű, pedig ingyenes. [biztos]
30. A „Mennyibe kerül egy éjszaka?” kérdésre a kapitány nem mond összeget. [biztos]
31. A kapitány szerint az előleg a szállásdíj 30%-a, a foglaló az adóval növelt végösszegből számolja. [biztos]
32. „Hat hajó”, „hat apartman” áll több helyen, de öt kiadó; a Kadettnél a „Saját használatú – hamarosan” félreérthető. [biztos]
33. Nyitott telefonmenü mellé koppintva a menü nyitva marad, sőt a mögötte lévő gomb is működésbe léphet; az Esc sem zárja. [biztos]
34. Telefonon a foglaló kártyáján a hajórajz ráül a „7 éjszaka” szövegre. [biztos] Kép: `F-tel-2-datum.jpg`
35. „Kissé Felhős” – fölösleges nagybetű. [biztos]
36. Az admin, a séta és a VR külső szolgáltatóktól tölt betűt és programot (Google, cdnjs, jsdelivr, unpkg), a főoldal nem. [biztos]
37. Ha a kapitányt séta közben nyitják meg, pár másodpercig a saját ablaka elé áll. [bizonytalan: egyszer láttam] Kép: `K-lap-1-nyitva.jpg`

## 3. Kézzel ellenőrzött árak

Próbaárakkal; az éles árakat nem láttam.

| Foglalás | Számítás | Végösszeg | 30% előleg | Eredmény |
|---|---|---|---|---|
| Korvett + Dingi, 3 éj, 2 felnőtt | 90 000 + 66 000 + 2×3×600 | 159 600 | 47 880 → 47 900 | végösszeg jó, előleg eltér (7. hiba) |
| Korvett, 7 éj, 2 felnőtt | 210 000 + 8 400 | 218 400 | 65 520 → 65 500 | jó |
| Dingi, 2 éj, 2 felnőtt | 44 000 + 2 400 | 46 400 | 13 920 → 13 900 | jó |
| Korvett, 2 éj, 2 felnőtt + 2 gyerek | 60 000 + 2 400 | 62 400 | 18 720 → 18 700 | jó, gyerek után nincs adó |

## 4. Mi működik jól

- A foglalás gépen és két telefonméreten végigmegy; a hibás név, telefonszám, e-mail, hiányzó cím és elfogadás a megfelelő mezőnél jelez.
- Négy egyszerre küldött azonos foglalásból egy ment át. Más által közben elvitt napnál érthető üzenet jön. A távozás napja újra foglalható.
- A visszaigazoló levél és a tulajdonosi értesítő elkészül, a beírt programkód ártalmatlan szövegként jelenik meg.
- A főoldalon nem volt programhiba, hiányzó kép, oldalra görgetés vagy leírás nélküli kép egyik méretben sem.
- Menü, galéria (nyilak, Esc), látnivalók és programablak rendben. A nyelvet megjegyzi, német böngészőben magától németül nyílik.
- A kapitány 23 kérdésből a legtöbbre pontosan felelt. Vészhelyzetnél a hívógombok elöl vannak, és az admin riasztást kap. Elrejtve frissítés után is elrejtve marad.
- A séta, a mélyhivatkozás és mind a hat stégjáték elindul; a visszagomb a főoldalra visz.
- Az admin jelszót, majd e-mailes kódot kér; a hibás jelszót elutasítja.
- Nyitóvideó nélkül is teljes a nyitókép, a gombok működnek.

## 5. Amit nem tudtam kipróbálni

- Valódi bankkártyás (Barion) fizetés, számlázás, VENDÉGEM, valódi levélkézbesítés.
- Az éles szerver: árak, bankszámlaadatok, `titkos.php`. **Ha a bankszámla nincs kitöltve az adminban, a kész oldalon és a levélben számlaszám nélkül jelenik meg az átutalás.**
- Valódi naptárszinkron a Szállás.hu és az Airbnb felé.
- Valódi iPhone és Safari, VR-szemüveg, képernyőolvasó. Mindent Chromiumban néztem, telefonméretre állítva.
- A külső hivatkozások élnek-e, és a feltüntetett orvosi és egyéb telefonszámok helyesek-e.
- Az élő időjárás, viharjelzés, vízállás és programok: próbaadatokkal néztem.
- A maradék 18 nyelv (magyar + 5 nyelvet néztem), a játékok végigjátszása, az admin részletes működése, a vendégbejelentő lap kitöltése.

## 6. Használhatósági ajánlások (fontossági sorrendben)

1. Szerverhiba esetén minta adatok helyett ez jelenjen meg: „Most nem elérhető, kérjük, hívjon: +36 20 536 3120”, nagy hívógombbal. Lassú válasznál 10–15 mp után ugyanez.
2. Az apartmankártyákra kerüljön ár („22 000 Ft-tól / éj”). Most csak a foglalóban derül ki.
3. A kapitány a nyitóképen tűnjön el visszagörgetéskor is. Telefonon alapból csak a kis arca legyen a sarokban: most nagyjából a képernyő alsó ötödében, a jobb szélen mindig takar valamit.
4. A lejárt, kifizetetlen foglalásra az admin figyelmeztessen egy gombbal („Felszabadítom”). Hogy magától felszabaduljon-e, Balázs döntése.
5. A telefonos oldal kb. 28 000 képpont, vagyis 33 képernyőnyi. Ennek nagyjából 40–45%-a a biztonság és a haltetem. A haltetem-rész legyen egy összecsukott sor, amely koppintásra nyílik.
6. Telefonon legalább 16 képpontos szöveg és mezők, 44–48 képpont magas gombok.
7. A Vissza gomb zárja a galériát, a foglalóban pedig egy lépést menjen vissza.
8. Egységes megszólítás. A foglaló és a levelek magáznak, ezért a magázás kevesebb átírással járna; a döntés Balázsé.
9. A menüben „Rendezvények” és „Programajánló” két külön szakasz, de mindkettő címkéje „Programajánló”. A második legyen „Látnivalók”.
10. Telefonon a képernyő alján állandó „Foglalás” sáv (ár + gomb), a kapitány helyén.

## 7. Kinézeti ajánlások a főoldalra (fontossági sorrendben)

A nyitóképre nem teszek ajánlást, mert védett.

**1. Apartmankártyák.**
Most: hat egyforma fehér kártya 3×2-es rácsban, mindegyiken hasonló kanapés fotó és egy kerek, aranykeretes 360°-os kép. Ez épp a kerülendő rács és képkeret.
Helyette: minden apartman egy széles „hajólap”, váltakozva jobbra-balra. Nagy fotó, mellette a névadó hajó rajza (a foglalóban már megvan), alatta az ár, a férőhely és 3 egyedi jellemző (pl. mosógép, terasz). A 360° jel legyen szögletes zászló. A Kadett külön, kisebb sor legyen a végén.
Miért: most az apartmanok összekeverhetők, pedig ez az oldal fő ajánlata.

**2. Haltetem-rész.**
Most: zöld, másik betűtípusú (a böngésző alapbetűjére visszaeső), éles sarkú doboz, idegen test az oldalon.
Helyette: navy-arany stílus, egy kép, három rövid lépés, alapból összecsukva.
Miért: egy szállásoldalon az elpusztult hal ne kapjon nagyobb helyet, mint az apartmanok.

**3. Szolgáltatások.**
Most: négy egyforma sor, a fotók közt ismétlődő képek (a kert és a SUP többször), sötét „+2 kép” csempék.
Helyette: a privát napozóstég kapjon teljes szélességű naplementés képet nagy felirattal, hiszen ez a ház legerősebb érve. A kerékpár, a SUP és a grill maradjon alatta kisebben, váltakozó elrendezésben.
Miért: most a legvonzóbb szolgáltatás a negyedik, utolsó helyen áll. A szöveg továbbra is jelezze, hogy a stég néhány perc sétára van.

**4. Helyi szépségek.**
Most: kilenc egyforma kártya 3×3-ban, plusz egy térképtábla és a múzeumkép.
Helyette: rajzolt tengerészeti térkép Zamárdiról, számozott zászlókkal és a háztól mért távolsággal; mellette egy nagy kiemelt hely, alatta oldalra húzható képsor.
Miért: a vendég azt is látná, mi hol van és milyen messze.

**5. Biztonság.**
Most: sok információ, öt különböző dobozstílus (barna, kék, navy, fehér, zöld) egymás után.
Helyette: egy közös „hajóhíd” műszerfal navy alapon, arany szegéllyel: viharjelző, szél, víz egy sorban. A négy segélykérő lépés legyen közvetlenül a 112 alatt.
Miért: a műszerek szépek, de most szétesnek.

**6. Átmenetek.**
Most: ugyanaz a kötél aranyhorgonnyal öt helyen.
Helyette: a kötél maradjon két fontos helyen, a többinél hullámvonal, bójasor vagy jelzőzászlósor.
Miért: az ismétlés elveszi az értékét.

**7. Rendezvények.**
Most: szép ünnepi fejléc, alatta visszafogott lista. Program nélkül üres üzenet.
Helyette: a legközelebbi program legyen nagy „belépőjegy”, saját képpel. Télen visszaszámlálás a szezonnyitásig.
Miért: az oldal holt időben is élőnek hat.

**8. Lábléc.**
Most: négy szűk oszlop apró betűvel.
Helyette: elöl nagy telefonszám és Foglalás gomb, egyszerű megközelítési térkép, alatta kisebben a hivatalos adatok.
Miért: ide az ér le, aki már kapcsolatot keres.
