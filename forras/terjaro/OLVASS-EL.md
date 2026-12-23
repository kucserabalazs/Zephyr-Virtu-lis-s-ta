# Térbeli séta és 3D alaprajz – hogyan készülnek az adatok (2026-12-23)

A weboldal két új adatcsomagot használ. Mindkettő kizárólag a meglévő 360°-os fotókból készül, fizetős szolgáltatás nélkül.

| Mi ez | Hol van | Melyik program használja |
|---|---|---|
| Térbeli séta: minden fotó mélysége és a fotóhelyek pontos helye | `weboldal/virtualis-seta/ter/` | `terjaro.js` |
| 3D alaprajz: a lakások körbeforgatható mása | `weboldal/virtualis-seta/makett/` | `makett.js` |

## Mikor kell újra futtatni?

- **Új vagy kicserélt fotó** (`img/<hely>.jpg` és `img/<hely>-8k.jpg`): az 1–8. lépés.
- **Csak a 3D alaprajz javítása** (fal helye, szekrény, ajtó): `szobak.py` vagy `makett2.py` átírása, majd a 8. lépés.
- Ha egy hely nincs benne a `ter/ter.json`-ban, ott a séta magától a régi, lágy áttűnéssel megy tovább – hiba nem lesz belőle.

## Sorrend

Minden a `/home/claude/build/ter` (térbeli séta) és `/home/claude/build/makett` (3D alaprajz) munkamappában futott; a fájlok ide lettek átmásolva.
Kell hozzá: Python (numpy, scipy, opencv, onnxruntime, scikit-image, shapely, xatlas, fast-simplification), gcc.

1. `varratjavit.py` – a panorámák bal és jobb széle közti látható varrat eltüntetése (csak a szélső 7 % változik).
2. `mely770l.py` – mélységbecslés minden fotóra (Depth-Anything V2 Small, helyben futtatva, kb. 45 mp / kép).
3. `celzott.py`, `celzott_lepcso.py` – közös pontok keresése a fotópárokon, a 8K képekbe célzottan belenagyítva (LightGlue + SIFT).
4. `graf2.py` – fotópáronként a legjobb elfordulás és irány kiválasztása.
5. `kozosmo3.py`, majd `furdopoz.py` – minden fotóhely közös térbeli helye (a lépték alapja: a kamera 1,6 m magasan volt). A csukott ajtós
   fürdőszobák helyét a szoba sarkaiból mért doboz adja (`furdok.py`), a tükörben látott pontok kimaradnak.
6. `tajolas.py`, `melykorr.py`, `laza.py` – irányok az alaprajzhoz, a mélységek helyesbítése a mért pontokkal, a parti út fotói.
7. `export3.py` – kiírás a weboldalnak: `ter/ter.json` és `ter/<csoport>.webp`.
8. `makett_ki.py korvett dingi kaloz fregatt schooner` – a 3D alaprajzok kiírása: `makett/<lakás>.bin`, `-b.webp`, `-f.webp`, `makett.json`.

A közös pontok és a helyek eredménye mentve van (`adat/graf2.pkl.xz`, `adat/helyek3.pkl.xz`), így a 3–5. lépés csak új fotónál kell.

## Pontosság (ellenőrzött számok)

- Két szomszédos fotó közös pontjainak eltérése séta közben: a helyesbítés előtt 0,98°, utána 0,25° (középérték).
- Mért és hivatalos méret, Korvett nappali·konyha: 3,34 × 6,01 m a hivatalos 3,30 × 5,90 m helyett; fürdő: 1,52 × 1,75 m a hivatalos 1,50 × 1,80 m helyett.

## Ellenőrzés

- `rajz/rajz.py kep.jpg hely1+hely2 …` – egy átsétálás öt képkockája böngésző nélkül, ugyanazzal a számítással, mint a weboldalon.
- `felulrol.py <lakás>` – felülnézeti ellenőrző rajz: a mért falpontok a padló fotóján.
- `makett_ki.py` a `/tmp/m-<lakás>.jpg` képet is elkészíti négy irányból.

## Fájlformátumok

- `ter.json` (v3): `h` – helyek (melyik kép hányadik sora, mélységhatár, kameramagasság, irány az alaprajzon), `e` – átjárások (honnan, hová, a cél
  helye és elfordulása, 1 = mért / 2 = laza kapcsolat, közbenső pont). A `.webp` képekben a zöld és piros csatorna a mélység 10 bitje, a kék a rácspont finom eltolása.
- `makett.json`: `h` – a hálók helye a `.bin`-ben (`f` falak és padló, `b` bútorok, `t` falak teteje, `a` ajtóbélés, `s` szekrénytetők), `hely` – a fotóhelyek
  helye és elfordulása, `szoba` – a szobák sokszöge, `s` – a kiterjedés, amivel a 16 bites koordináták szorzódnak.
