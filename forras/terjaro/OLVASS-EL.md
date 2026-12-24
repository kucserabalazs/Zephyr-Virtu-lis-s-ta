# Térbeli séta, 3D alaprajz és telefonos csempék – hogyan készülnek az adatok (2026-12-24)

A weboldal három adatcsomagot használ. Mindegyik kizárólag a meglévő 360°-os fotókból készül, fizetős szolgáltatás nélkül.

| Mi ez | Hol van | Melyik program használja |
|---|---|---|
| Térbeli séta: minden fotó mélysége és a fotóhelyek pontos helye | `weboldal/virtualis-seta/ter/` | `terjaro.js` |
| 3D alaprajz: a lakások körbeforgatható mása | `weboldal/virtualis-seta/makett/` | `makett.js` |
| A 8192-es fotók 96 darabra vágva, telefonra és táblagépre (csak az jön le, amerre a vendég néz) | `weboldal/virtualis-seta/cs/` | `csempe.js` |

**Minden módosítás után:** `python3 forras/tools/foglalo_verzio.py` – ez írja be az új változatszámokat, különben a vendégek böngészője a régi fájlokat használná.

## Mikor kell újra futtatni?

- **Új vagy kicserélt fotó** (`img/<hely>.jpg` és `img/<hely>-8k.jpg`): az 1–9. lépés, a végén `python3 forras/tools/csempek.py` (csak a változott helyekkel dolgozik).
- **Csak a fotó színe, élessége változott, a képpontok a helyükön maradtak:** elég a 7. lépés második fele (`export3.py`), a 9. lépés és a `csempek.py`.
- **Egy átsétálás finomítása** (hol tűnjön át az egyik kép a másikba, ne menjen át falon): az `export3.py` elején lévő táblázatok, majd a 7. lépés.
- **Fal, ajtó, bútor helyének javítása**: a falak `ter/falak.py`, a bútorok `makett/berendezes.py` (méréshez `meres/siklap.py`), majd a 7–8. lépés. Ugyanaz a modell adja a 3D alaprajzot és a séta
  mélységét is, ezért a kettő mindig egyezik.
- Ha egy hely nincs benne a `ter/ter.json`-ban, ott a séta magától a régi, lágy áttűnéssel megy tovább – hiba nem lesz belőle.

## Sorrend

A programok a `/home/claude/build` munkamappában futnak; ezt a `bash forras/terjaro/epit.sh` állítja fel (átmásolja a fájlokat, kicsomagolja az adatokat, lefordítja a C-részeket).
Kell hozzá: Python (numpy, scipy, opencv, onnxruntime, scikit-image, shapely, xatlas, fast-simplification), gcc.

1. `ter/varratjavit.py <kimenő mappa> <8K fotó>…` – a panorámák bal és jobb széle közti látható varrat eltüntetése. Az EREDETI (javítatlan) fotóból kell indulni; soronként és
   világosságonként méri a két szél eltérését (a fényképezőgép a világos falat és a sötét tévét másképp világosítja), csak a szélső 7 % változik, a többi bitre azonos marad.
   Utána a 4096-os képek a javított 8192-esekből (`mester/negyk.py`).
2. `ter/mely770l.py` – mélységbecslés minden fotóra (Depth-Anything V2 Small, helyben futtatva, kb. 45 mp / kép).
3. `ter/celzott.py`, `ter/celzott_lepcso.py` – közös pontok keresése a fotópárokon, a 8K képekbe célzottan belenagyítva (LightGlue + SIFT).
4. `ter/graf2.py` – fotópáronként a legjobb elfordulás és irány kiválasztása.
5. `ter/kozosmo3.py`, majd `ter/furdopoz.py` – minden fotóhely közös térbeli helye (a lépték alapja: a kamera 1,6 m magasan volt). A csukott ajtós
   fürdőszobák helyét a szoba sarkaiból mért doboz adja (`makett/furdok.py`), a tükörben látott pontok kimaradnak.
6. `ter/tajolas.py`, `ter/melykorr.py`, `ter/laza.py` – irányok az alaprajzhoz, a mélységek helyesbítése a mért pontokkal, a parti út fotói.
7. A lakások pontos modellje (falak, ajtók, bútorok egyenes síkokból) és a séta mélysége:
   - `ter/falmeres.py`, `ter/csempemeres.py` – a falak helye a padlóra és a mennyezetre kiterített fotókról, a fürdők mérete a csempék fugáiról; az eredmény kézzel a `ter/falak.py`-ba kerül;
   - `ter/furdobeallit.py` – a mért falak beírása (`makett/szobak.py`), a bútorok hozzájuk igazítása;
   - `ter/kotegelo.py kotott b=.3 szuk` – a falak és a mennyezet rögzítve, csak a fotók helye mozdul; `ter/pontosit.py finom laza` – a bútorok élei a fotókon látható élekhez;
   - `ter/tevek.py`, `ter/bojlerek.py`, `ter/allolampak.py` – a falikaros (lefelé billentett) tévék, a vízmelegítők és az állólámpák pontos helye több fotóról egyszerre; a számok a
     `makett/berendezes.py`-ba kerülnek; az ajtótokok belső élei: `makett/szobak.py` (`AJTO`, `FAJTO`), a padlón, felülnézetben mérve (`meres/siklap.py ki y 0 …`);
   - `ter/modellmelyseg.py` – fotónként a pontos mélység (kb. 3 perc): ami a modellben benne van, sík és egyenes; ami nincs (szék, fotel, növény, kilátás), marad a mért mélység. Itt dől el
     fotónként az ajtólapok szöge is; amelyik ajtó egy fotón máshogy áll, mint a többin (pl. csukva van), az „vitatott” jelet kap: séta közben a másik fotó számít, az ajtó „kinyílik”;
     a nyitva álló bejárati ajtók zsanérja és nyitási szöge a `ZSANER` táblában van. Aminek a fotón nem látszik a széle, az nem tárgy, hanem mérési hiba: ott a fal számít (`peremnelkuli`).
   - `ter/export3.py` – kiírás a weboldalnak: `ter/ter.json` és `ter/<csoport>.webp` (kb. 2 perc; a végén a `rajz/szinek.py` a két kép színét is összehangolja). A tárgyak szélét a `ter/racs.py`
     igazítja: ahol a modell a mérvadó, ott a modell egyenes élére (`pontosel`), a nem modellezett tárgyaknál a fotó színeihez.
8. `makett/berendezes.py korvett dingi fregatt kaloz schooner`, majd `makett/makett_ki.py` ugyanígy – a 3D alaprajzok: `makett/<lakás>.bin`, `-b.webp`, `-f.webp`, `makett.json`
   (kb. 1,5 perc; `/tmp/b-<lakás>.jpg` négy irányból mutatja az eredményt).
9. `python3 forras/tools/foglalo_verzio.py` – változatszámok (kétszer futtatva már nem változhat).

A közös pontok és a helyek eredménye mentve van (`adat/*.pkl.xz`), így a 3–5. lépés csak új fotónál kell.

### Az `export3.py` kézi táblázatai

| Név | Mire való |
|---|---|
| `VIA` | közbenső pont, ha egyenesen korláton vagy falon menne át (lépcsőház) |
| `KOZEP` | egyszerű áttűnés az ajtó síkjánál, ahol a mélység nem elég pontos a képpontonkénti keveréshez (Fregatt erkélyajtói, fedett bejáró → Korvett) |
| `CSUKVA` | a közös terek fotóin csukva látszó bejárati ajtók lapja – séta közben az ajtóban álló, nyitott ajtós fotó számít |
| `HOMLOK` | tükröződő ablak miatt rosszul mért homlokzat síkja (Korvett terasz) |
| `UGRO` | túl messze lévő kinti fotók: 2,8 méternyi lépés és egyenletes áttűnés |
| `KIHAGY` | sövényen, falon át vezetne: a séta más helyen keresztül megy |

## Pontosság (ellenőrzött számok)

- Két szomszédos fotó közös pontjainak eltérése séta közben a lakásokban: középérték 0,30°, az esetek 90 %-ában 0,62° alatt (2026-12-24, 39 átjárás). Helyesbítés előtt 1,15° volt.
- A háromszögeléssel mért pontok és a modell falai: középértékben 0–1,5 cm.
- Mért és hivatalos méret, Korvett nappali·konyha: 3,31 × 6,15 m a hivatalos 3,30 × 5,90 m helyett (a lakás léptéke a kamera feltételezett 1,6 m-es magasságából jön, nem hivatalos adat;
  a lakáson belüli arányok számítanak). A hivatalos méret mindig az építési tervrajz.

## Ellenőrzés

- `rajz/osszes.py <előtag> [szűrő] [vissza]` – minden átsétálás három-három képkockája egy lapon, böngésző nélkül, ugyanazzal a számítással, mint a weboldalon.
- `meres/elker2.py <kép> <hely>…` – a modell vonalai a fotókon (minden fal-, ajtó- és bútorélnek a fotó élén kell futnia); `meres/siklap.py` – egy fotó kiterítve bármely síkra, 10 cm-es ráccsal
  (innen közvetlenül leolvasható egy bútor helye); `meres/korvonal.py` – a modell körvonalai a fotó kivágatán; `meres/ajtok3.py` – az ajtónyílások és ajtólapok szélei; `meres/mwnez.py <hely>` – zöld: ahol nem a modell, hanem a mért mélység számít; `meres/szellem2.py <régi ter> <új ter>` – kettős kép mértéke párosonként.
- `meres/butoraudit.py [lakás]` – bútordarabonként és fotónként, mennyire esnek az élek a fotó vonalaira (0–8; sok képponttal 4 alatt: rossz helyen van); `meres/dobozill.py`, `meres/felsoill.py` – a dobozok (pult, hűtő, ágy,
  faliszekrény) pontos méretének javaslata a fotókból, ezt kell a `makett/berendezes.py`-be átírni; `meres/nyilasell.py` – nem maradt-e fal valahol egy ajtónyílás helyén; `meres/bejk.py` – a bejárati ajtók széle a fotókon.
- `proba/sok.js <mappa> .25,.5,.75 900 560 "a b" "b a" …` – az átsétálások pillanatképei valódi böngészőben (a `rajz/` gyorsabb, de a képkeverés utolsó finomításait nem tudja).
- Böngészőben (`proba/`, előbb `node szerver.js <weboldal mappa> 8099`): `setaproba.js` átsétálás képkockánként, `makettproba.js` 3D alaprajz, `mukodes.js` kattintás, billentyűk,
  térkép és vezetett séta, `modok.js` szerkesztők, 2D tartalék, nyelvek, `vr.js` utánzott Quest 2-vel.
- A képen nincs közlekedési tábla (2026-12-24), ezért minden változtatás után: `mind.js <gep|tel>` minden helyről minden szomszédba valódi kattintással vagy koppintással, oda és vissza;
  `mindvr.js` ugyanez utánzott Quest 2-ben (rámutatás, csippentés); `tablanelkul.js <gep|tel>` gyors ellenőrzés (8 mp): van-e hely, ahonnan kattintással vagy az „Előre” gombbal nem lehet továbbjutni.

## Közlekedés tábla nélkül

- **Gép, táblagép, telefon:** `terjaro.js` → `celpont()` dönti el, hová visz egy kattintás: a ponthoz legközelebbi hely, különben az abba az irányba eső szomszéd (a távoli is: kapu, hátsó kert);
  a lépcsőfokokra kattintva `lepcso()` a lépcső túlsó végére; másik szinten lévő hely csak akkor jön szóba, ha a kattintott pont is azon a szinten van.
- **Szemüveg:** a jelzők felépülnek, de rejtve vannak; `index.html` → `vrnArra()`: amerre a kéz mutat, ott gyullad ki a hely neve és a padlókarika, csippentésre (`xrSelect`) odalép.
- **Tulajdonosi szerkesztő:** ott minden jelző látszik és húzható. Az irányok adatai (`l`, `pl`, `wl`) ezért maradnak a kódban.

## Fájlformátumok

- `ter.json` (v4): `h` – helyek (melyik kép hányadik sora, mélységhatár, kameramagasság, irány az alaprajzon); `e` – átjárások:
  `[honnan, hová, a cél helye, elfordulása, 1 = mért · 2 = laza · 3 = ugró, közbenső pont vagy 0, az áttűnés közepe vagy 0, színkiegyenlítés (log2 × 100) vagy 0]`.
  A `.webp` képekben a zöld csatorna és a piros felső két bitje a mélység 10 bitje, a piros 32-es bitje a „vitatott ajtólap” jel, a kék a rácspont finom eltolása.
- `makett.json`: `h` – a hálók helye a `.bin`-ben (`f` falak és padló, `b` bútorok, `t` falak teteje, `a` ajtóbélés), `hely` – a fotóhelyek
  helye és elfordulása, `jel` – hová kerüljön a felirat, ha a név nem a helyet, hanem az onnan látható dolgot nevezi meg, `szoba` – a szobák sokszöge, `s` – a kiterjedés, amivel a 16 bites koordináták szorzódnak.
