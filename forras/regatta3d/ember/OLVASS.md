# Emberalakok (legénység, dobogósok, közönség)

A testek, ruhák, hajak és bőrök a MakeHuman CC0-s (szabadon felhasználható) anyagaiból készülnek, az `ara3d-data@1.4.0` npm-csomag adataiból
(CC0 1.0, lásd a csomag LICENSE.txt fájlját). A csomagból csak adatot olvasunk, a programját nem futtatjuk.

Építés: `npm pack ara3d-data@1.4.0`, kicsomagolás, majd `EMBER_ADAT=<…/package/assets> python3 epit_emberek.py`

- `pakk.py` – az adatcsomagok olvasója
- `ember.py` – alakformák, ruha illesztése, átállítás a játék 19 csontos alaptartásába, kézformák
- `epit_emberek.py` – a játék szereplői: textúra-festés, sapka, szakáll, kiírás a `weboldal/stegjatekok/img/regatta3d/ember/` mappába
- `legeny.py` – a hajók legénysége (kormányos, vitorlázó, orrember): mentőmellény a test alakjára szabva, póló, rövidnadrág, sapka, napszemüveg,
  cipő; három részletesség, közös 2048×1024-es képlap és domborzat → `ember/legeny.bin`, a csontvázak → `src/gfx/vazak.json`.
  A képlap átlátszósága a színezés maszkja (a hajó színei a játékban szorzódnak rá). `arnyek.c`: közeli árnyékok csúcsonként (gcc kell hozzá).
- `egyszerusit.mjs` – a hálók egyszerűsítése (`meshoptimizer`, MIT) és tömör kiírása
