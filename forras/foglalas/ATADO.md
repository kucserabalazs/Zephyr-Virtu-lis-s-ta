# FOGLALÁSI RENDSZER – átadó a párhuzamosan dolgozó beszélgetéseknek (2026-12-24 04:20)

Cél: a kezdőoldalon, a sétán, a fordításokon vagy a foglalón dolgozó többi beszélgetés ne írja felül a kész foglalást, és egymás munkáját se.

## Állapot
- A foglalás 2026-12-23 23:47 óta ÉLES. Balázs jóváhagyta („Mehet”, 23:45). Benne van a GitHub `vendegkezeles` ágában (2fe0a35 és minden újabb mentés).
- 2026-12-24 04:13-kor ellenőrizve: a foglaló, a 23 nyelvi fájl és a két index.html az élő oldalon ugyanaz, mint a `vendegkezeles` 9deb7e9-ben. Az élő foglaló a Fejléc Ver 1.3 és a 3D regatta feltöltése után is működik.
- A GitHub-on lévő friss ágak közül egyik sem módosítja a `weboldal/foglalas` mappát. Szerveroldali fájl (`virtualis-seta/api/index.php`) ebben a munkában NEM változott.

## Mi készült el
1. Létszám: mindig a ház férőhelyéig (16 fő) állítható, apartman lapjáról indulva is. A szabad apartman nem kap téves FOGLALT zászlót.
2. A dátum és a létszám jóváhagyása után kész ajánlatok, teljes árral. Ha nincs elég hely: másik időpont, másik apartman vagy párosítás.
3. Új kinézet a ChatGPT-vel készült látványterv szerint, gépre és telefonra külön.
4. Címkitöltés: irányítószám ↔ település oda-vissza, a nagyvárosokban utcalista. A később beírt adat a mérvadó. 2026-12-26 óta a listák a foglaló saját mappájából jönnek (`weboldal/foglalas/cim/`), szerverprogram nélkül is működik.
   **KÖTELEZŐ minden átadás és feltöltés előtt** (Balázs: „Most már ne kelljen miatta többször szólnom”): `forras/foglalas/probak/cim.py`, `cim.py teszt`, `cim.py hiba`, majd a valódi oldalon: 7634 → Pécs, az utca mezőben 190 utca.
5. A végén „Sikeres foglalás!” és „Hátralévő teendők” (előleg, határidő, vendégbejelentő lap, érkezés, fennmaradó összeg).
6. 2026-12-26 (Balázs): a három SZÉP-kártya képe a helyén – a fizetés SZÉP-kártya részében (OTP: a saját lépései fölött; MBH és K&H: „érkezéskor, a helyszínen”), és a kezdőoldal láblécében a „SZÉP-kártya elfogadóhely” alatt. Képek: `weboldal/uj/img/fizetes/szep-{otp,mbh,kh}.webp` (a foglaló saját másolata: `foglalas/kep/fizetes/`), nagyobb eredetik: `forras/foglalas/szep-kartyak/`. Az OTP és az MBH képét Balázs küldte (az OTP-ről a rárajzolt piros karika lekerült), a K&H-é a bank elfogadóhelyeknek kiadott képe (www.kh.hu). A „Széchenyi KÁRTYA” feliratú kép NEM SZÉP-kártya, hanem vállalkozói hitelkártya: nem kerülhet ki.

## Mely fájlokban van
| Fájl | Mi van benne | Szabály |
|---|---|---|
| `weboldal/foglalas/zephyr-foglalo.js` | a teljes foglaló, az új stílusokkal együtt | más munkából ne módosuljon |
| `weboldal/foglalas/kep/` (5), `weboldal/foglalas/betu/` (6) | a foglaló képei és címbetűje | ne törlődjön |
| `weboldal/uj/img/fizetes/szep-*.webp` (3) és `weboldal/foglalas/kep/fizetes/szep-*.webp` (3) | a SZÉP-kártyák képe | ne törlődjön; csere: az `uj/img/fizetes` mappában, utána `forras/eszkozok/sajat_masolatok.py` |
| `weboldal/foglalas/cim/` (7) | a települések és a 6 nagyváros utcái (Posta-jegyzék) | ne törlődjön; frissítés: `forras/eszkozok/sajat_masolatok.py` |
| `weboldal/nyelv/*.json` (23 idegen nyelv) | 65 új foglaló-szöveg nyelvenként | KÖZÖS: csak hozzáadni szabad; régebbi fájllal felülírni vagy újragenerálni tilos |
| `weboldal/uj/index.html`, `weboldal/virtualis-seta/index.html` | a foglaló behívása (`zephyr-foglalo.js?v=165f86c60b`) és az alapstílusa (`.zfb`, `.zad`, `.zbl`, `.zfl` kezdetű sorok) | KÖZÖS: ezek a sorok maradjanak |
| `weboldal/virtualis-seta/vilag.js` | a `ZephyrBooking` hívásai | a hívások neve ne változzon |

A foglaló kívülről a `window.ZephyrBooking` néven érhető el (`open`, `close`, `isOpen`, `arak`, `quote`, `reset`, `apiUrl`, `vr`).

## Menet minden beszélgetésnek
1. Kezdés: `git fetch`, és új ág a friss `origin/vendegkezeles`-ből. Régebbi ágról, zipből vagy a Mac-en lévő feltöltő mappából ne induljon munka.
2. Feltöltés előtt: `git fetch`, a friss `origin/vendegkezeles` beolvasztása a saját ágba, utána a lenti ellenőrzés és a saját próbák.
3. Feltöltés előtt az élő fájlokat össze kell vetni a `vendegkezeles` ággal. Ha eltérnek, egy másik beszélgetés közben élesített: előbb azt kell beolvasztani.
4. Csak azok a fájlok menjenek fel, amelyek a `vendegkezeles` ághoz képest változtak. Egyszerre egy beszélgetés töltsön fel.
5. Feltöltés után rögtön a `vendegkezeles` ágat az élő állapotra kell hozni és felküldeni. Erőltetett felküldés (`--force`) tilos.
6. Élesíteni csak Balázs „mehet” szava után szabad.

## Ellenőrzés beolvasztás után (a repó gyökerében)
```
git diff --stat origin/vendegkezeles -- weboldal/foglalas                                   # üres legyen
grep -o 'zephyr-foglalo.js?v=[0-9a-f]*' weboldal/uj/index.html weboldal/virtualis-seta/index.html   # mindkettőben 165f86c60b
md5sum weboldal/foglalas/zephyr-foglalo.js | cut -c1-10                                     # 165f86c60b
grep -l '"Sikeres foglalás!"' weboldal/nyelv/*.json | wc -l                                 # 23
```
Ha valaki Balázs kérésére a foglalót módosítja: utána `bash forras/foglalas/verzio.sh` (átírja a `?v=` jelet mindkét oldalon), és a három fájl együtt megy fel. A próbák: `forras/foglalas/probak/`.

Élő próba valódi foglalás nélkül: https://balatoni-udules.hu/uj/?teszt=67ea60f108d1ee9ca906

## A párhuzamos ágak helyzete (2026-12-24 04:15)
| Ág | A foglalás benne van? | Teendő |
|---|---|---|
| `mini-verseny-2026-12-23` (ecc6318) | igen | A két index.html-ből kb. 1500–1500 sort kivesz (a régi mini verseny). Ütközik a `bejaras-3d` ággal. A kezdőoldal nyitóképén is változtat: a jobb alsó címfelirat (`hero-note`) kikerül. A nyitókép tabu, ezért ez csak Balázs külön engedélyével mehet ki. |
| `bejaras-3d-2026-12-23` (9c9791d) | igen | A `vendegkezeles` 00:16-os állapotán áll, hiányzik belőle a 3D sakk és a 3D regatta: feltöltés előtt be kell olvasztani. 18 új szöveget ad a nyelvi fájlokhoz, a foglalás szövegei megvannak. |
| `kapitany-pult-ver-0.3.1` (235e9a1) | igen | Az `info-pult` mappában dolgozik, a foglalással nem ütközik. |

ÜTKÖZÉS: `mini-verseny` ↔ `bejaras-3d`, a `virtualis-seta/index.html` egy helyén (a „Regatta: kis vitorlások versenypályán” rész, kb. 1460 sor: a mini-verseny törli, a bejaras-3d megtartja). Amelyik később megy ki, az előbb olvassa be a másikat, és ezt a részt kézzel rendezze. A többi páros próbaösszefésülése 0 ütközés.

## Amit NEM szabad feltölteni a Mac-ről
- `ELIN-FELTOLTES-FOGLALAS-SZEPITES-2026-12-23`: már felment. A benne lévő `uj/index.html` azóta régi, visszahozná a Fejléc Ver 1.1-et.
- `NE-TOLTSD-FEL-regi-ELIN-FELTOLTES-FOGLALAS-2026-12-23`: még régebbi.

## Visszaállítás, ha a foglalóval baj lenne
Csak három fájl: a `weboldal/foglalas/zephyr-foglalo.js` a 0f5380b-ből, és a MOSTANI két index.html-ben a `?v=` jel (`verzio.sh`). Régi index.html-t nem szabad visszatenni. A nyelvi fájlok, a `kep` és a `betu` maradhat. Ezzel a régi hibák (létszámkorlát, hiányzó ajánlatok) is visszajönnek.

## Tabu (Balázs külön engedélye nélkül)
A kezdőoldal nyitóképe, a weboldal fejléce, a „Pizza a kacsáknak” játék. A `proba` mappát tilos törölni. Az `api/index.php` csak Read/Edit eszközzel szerkeszthető.

## Nincs kipróbálva
Valódi iPhone. Telefonos méretben az élő oldalon ki van próbálva (390×844).
