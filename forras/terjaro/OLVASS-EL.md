# Térbeli séta és 3D alaprajz – hogyan készülnek az adatok (2026-12-23)

A weboldal két új adatcsomagot használ. Mindkettő kizárólag a meglévő 360°-os fotókból készül, fizetős szolgáltatás nélkül.

| Mi ez | Hol van | Melyik program használja |
|---|---|---|
| Térbeli séta: minden fotó mélysége és a fotóhelyek pontos helye | `weboldal/virtualis-seta/ter/` | `terjaro.js` |
| 3D alaprajz: a lakások körbeforgatható mása | `weboldal/virtualis-seta/makett/` | `makett.js` |

**Minden módosítás után:** `python3 forras/tools/foglalo_verzio.py` – ez írja be az új változatszámokat, különben a vendégek böngészője a régi fájlokat használná.

## Mikor kell újra futtatni?

- **Új vagy kicserélt fotó** (`img/<hely>.jpg` és `img/<hely>-8k.jpg`): az 1–8. lépés.
- **Egy átsétálás finomítása** (hol tűnjön át az egyik kép a másikba, ne menjen át falon): az `export3.py` elején lévő táblázatok, majd a 7. lépés.
- **Csak a 3D alaprajz javítása** (fal helye, szekrény, ajtó): `szobak.py` vagy `makett2.py` átírása, majd a 8. lépés.
- Ha egy hely nincs benne a `ter/ter.json`-ban, ott a séta magától a régi, lágy áttűnéssel megy tovább – hiba nem lesz belőle.

## Sorrend

A programok a `/home/claude/build` munkamappában futnak; ezt a `bash forras/terjaro/epit.sh` állítja fel (átmásolja a fájlokat, kicsomagolja az adatokat, lefordítja a C-részeket).
Kell hozzá: Python (numpy, scipy, opencv, onnxruntime, scikit-image, shapely, xatlas, fast-simplification), gcc.

1. `ter/varratjavit.py` – a panorámák bal és jobb széle közti látható varrat eltüntetése (csak a szélső 7 % változik).
2. `ter/mely770l.py` – mélységbecslés minden fotóra (Depth-Anything V2 Small, helyben futtatva, kb. 45 mp / kép).
3. `ter/celzott.py`, `ter/celzott_lepcso.py` – közös pontok keresése a fotópárokon, a 8K képekbe célzottan belenagyítva (LightGlue + SIFT).
4. `ter/graf2.py` – fotópáronként a legjobb elfordulás és irány kiválasztása.
5. `ter/kozosmo3.py`, majd `ter/furdopoz.py` – minden fotóhely közös térbeli helye (a lépték alapja: a kamera 1,6 m magasan volt). A csukott ajtós
   fürdőszobák helyét a szoba sarkaiból mért doboz adja (`makett/furdok.py`), a tükörben látott pontok kimaradnak.
6. `ter/tajolas.py`, `ter/melykorr.py`, `ter/laza.py` – irányok az alaprajzhoz, a mélységek helyesbítése a mért pontokkal, a parti út fotói.
7. `ter/export3.py` – kiírás a weboldalnak: `ter/ter.json` és `ter/<csoport>.webp` (kb. 100 mp; a végén a `rajz/szinek.py` a két kép színét is összehangolja).
8. `makett/makett_ki.py korvett dingi kaloz fregatt schooner` – a 3D alaprajzok kiírása: `makett/<lakás>.bin`, `-b.webp`, `-f.webp`, `makett.json`.

A közös pontok és a helyek eredménye mentve van (`adat/*.pkl.xz`), így a 3–5. lépés csak új fotónál kell.

### Az `export3.py` kézi táblázatai

| Név | Mire való |
|---|---|
| `VIA` | közbenső pont, ha egyenesen korláton vagy falon menne át (lépcsőház) |
| `AJTO` | csukott bejárati ajtón át vezető séta (pl. fedett bejáró → Korvett) |
| `FURDOAJTO`, `KOZEP` | hol legyen az áttűnés közepe, ha az egyik fotón csukva van az ajtó |
| `UGRO` | túl messze lévő kinti fotók: 2,8 méternyi lépés és egyenletes áttűnés |
| `KIHAGY` | sövényen, falon át vezetne: a séta más helyen keresztül megy |

## Pontosság (ellenőrzött számok)

- Két szomszédos fotó közös pontjainak eltérése séta közben: a helyesbítés előtt 1,15°, utána 0,28° (középérték).
- Mért és hivatalos méret, Korvett nappali·konyha: 3,34 × 6,01 m a hivatalos 3,30 × 5,90 m helyett; fürdő: 1,52 × 1,75 m a hivatalos 1,50 × 1,80 m helyett.

## Ellenőrzés

- `rajz/osszes.py <előtag> [szűrő] [vissza]` – minden átsétálás három-három képkockája egy lapon, böngésző nélkül, ugyanazzal a számítással, mint a weboldalon.
- `makett/felulrol.py <lakás>` – felülnézeti ellenőrző rajz: a mért falpontok a padló fotóján. A `makett_ki.py` a `/tmp/m-<lakás>.jpg` képet is elkészíti négy irányból.
- Böngészőben (`proba/`, előbb `node szerver.js <weboldal mappa> 8099`): `setaproba.js` átsétálás képkockánként, `makettproba.js` 3D alaprajz, `mukodes.js` kattintás, billentyűk,
  térkép és vezetett séta, `modok.js` szerkesztők, 2D tartalék, nyelvek, `vr.js` utánzott Quest 2-vel.

## Fájlformátumok

- `ter.json` (v4): `h` – helyek (melyik kép hányadik sora, mélységhatár, kameramagasság, irány az alaprajzon); `e` – átjárások:
  `[honnan, hová, a cél helye, elfordulása, 1 = mért · 2 = laza · 3 = ugró, közbenső pont vagy 0, az áttűnés közepe vagy 0, színkiegyenlítés (log2 × 100) vagy 0]`.
  A `.webp` képekben a zöld és piros csatorna a mélység 10 bitje, a kék a rácspont finom eltolása.
- `makett.json`: `h` – a hálók helye a `.bin`-ben (`f` falak és padló, `b` bútorok, `t` falak teteje, `a` ajtóbélés, `s` szekrénytetők), `hely` – a fotóhelyek
  helye és elfordulása, `jel` – hová kerüljön a felirat, ha a név nem a helyet, hanem az onnan látható dolgot nevezi meg, `szoba` – a szobák sokszöge, `s` – a kiterjedés, amivel a 16 bites koordináták szorzódnak.
