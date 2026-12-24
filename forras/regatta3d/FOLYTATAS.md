# Vitorlás-regatta (stégjáték, 3D) – itt tartunk

**Ver 1.0 – 2026-12-24.** A játék kész, a weboldalba bekötve, NEM ÉLES: élesben a régi regatta fut.

- GitHub ág: `regatta-3d` (a `vendegkezeles` ágból indult 2026-12-23-án). Csak ide szabad dolgozni, amíg Balázs nem kéri a beépítést.
- Próbaoldal (csak Balázs látja): https://claude.ai/artifact/JrD4zc5X4dFLE2jG4yVvnb
- Mentés a Mac-en: `BALATONI_UDULES.hu/REGATTA_3D_2026-12-23/`

## Balázs döntései (2026-12-23)
- Legalább 12 hajó, minden pályán legalább 3 kerülőbója, minden hajó minden bóját megkerül, szabályos versenypályák.
- Cikcakkos cirkálóvonalat NEM rajzolunk a pályára.
- Két szint: Versenyző (minden szabály, 360°-os büntetés) és Szabadidős (ütközni is lehet).
- A három ChatGPT-képsort jóváhagyta („mehet”): 1. a legénység mozgása fordulónál, 2. spinakker, 3. éremátadás. A mozdulatok ezeket követik.
- Hang: halkítható, kikapcsolható, zene külön ki-be. A nézet csúszkája hátra is távolít. A versenyek visszanézhetők.

## Felépítés
- `src/` a játék forrása, `node epit.mjs` egyetlen fájlba fordítja: `weboldal/stegjatekok/regatta3d.js`. Kell hozzá: `npm install` ebben a mappában.
- Képek: `weboldal/stegjatekok/img/regatta3d/`, alakok: `…/ember/*.bin`, hangok: `weboldal/stegjatekok/snd/regatta/`, címkép: `weboldal/stegjatekok/img/regatta/kezdo_*`.
- `ember/OLVASS.md`: hogyan készülnek az emberalakok (szabadon használható alapadatokból).

## Próbák (mind `node teszt/…`)
| fájl | mit mér | 2026-12-24-i eredmény |
|---|---|---|
| `kerules.mjs 2 v`, `kerules.mjs 2 sz 16` | bójakerülés, kapu, célba érés | 1120 hajóból 1120 befutott, 5544 bójakerülés és 560 kapu, hibás: 0 |
| `iranymutato.mjs v 12 3` | a zöld ívet követő játékos | 60 futamból 60 befutott, bójaérintés 2 |
| `utkozes.mjs` | összeérések a 12 gépi hajó közt | 20 futam |
| `vissza.mjs` | a visszanézés pontossága | átlagos eltérés 0,7 cm, legnagyobb 7 cm |
| `izulet.mjs` | a legénység ízületei minden képkockán | minden szög emberi határon belül |
| `utem.mjs` | a felbontás igazítása gyenge és erős gépeken | gyors gépen mindig teljes élesség, háttérben töltött idő után is |

Élő mérés Balázs Mac minijén (próbaoldal, 12 hajó, 1765×1246 képpont): 60 kép/mp, a leghosszabb képkocka 17,7 ezredmásodperc.

## Állapot
1. Ver 1.0 ÉLES 2026-12-24 02:50 óta (`vendegkezeles` 1e9066c): 98 fájl, ujjlenyomattal ellenőrizve; a kezdőoldal regatta-kártyájának szövege is új.
2. Ver 1.1 ÉLES 2026-12-24 03:37 óta (26 fájl, ujjlenyomattal ellenőrizve; visszaállító a Mac-en: `ELIN-FELTOLTES-REGATTA-3D-Ver-1-1-FORDITAS-2026-12-24/VISSZAALLITO`): a játék mind a 23 idegen nyelven. Szövegek: `nyelv/xx.txt` (299 sor, `src/kulcs.json` sorrendjében); ellenőrzés és átalakítás: `python3 eszkozok/szotar.py` → `weboldal/stegjatekok/img/regatta3d/nyelv/xx.json`. Új magyar szöveghez a kulcsot és mind a 23 sort is pótolni kell. Arab és urdu: a lapok tükrözve, a kormány és a műszerek a helyükön.
3. A címkép „Vitorlás-regatta” felirata a képbe van rajzolva, minden nyelven magyar. A hajók és a helyek neve szándékosan magyar.

A weboldal kezdőképe, fejléce és a „Pizza a kacsáknak” játék tabu: ehhez a munkához egyikhez sem kell hozzányúlni.
