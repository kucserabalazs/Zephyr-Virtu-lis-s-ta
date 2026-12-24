# A kezdőoldal fejléce – a jelenetek teljes újrakidolgozása (2026-12-23)

Balázs kérése: „A zephyr apartman fejlécét szeretném, ha szebben kidolgozottá, részletgazdagabbá tennéd a jeleneteket úgy, hogy a méreteket és a jeleneteket változatlanul hagyod! Csak a kidolgozottság, az effektek és a részletgazdagságot tedd a maximális szintre.”

**Nem változott:** a hét jelenet, a sorrendjük, az időrendjük, a logó, a feliratok és a gombok helye és mérete, a háttérvideó, a menü, az alsó vitorlásverseny.
**Változott:** a járművek, a víz, az effektek, a zászló rajza. A mérvadó kód a `weboldal/uj/index.html` `heroLogo()` része; a képei: `weboldal/uj/img/fejlec/`.
Az átdolgozás előtti, érintetlen állapot: `4bff042` (a Macen: `ETALONOK/Etalon Zephyr fejlec eredeti Ver 1.0 2026-12-23 1951.zip`).

## Változatok
- **Ver 1.0 – ETALON** (`ea767c4`, ág: `etalon-fejlec-ver-1-0-2026-12-23`; Mac: `ETALONOK/Etalon Zephyr fejlec uj Ver 1.0 2026-12-23 2245.zip`). Balázs, 2026-12-23 22:45: „Jobb lett maradhat!” Ehhez hozzányúlni nem szabad.
- **Ver 1.1 – javaslat** (`fejlec-kidolgozas-2026-12-23` ág): a Ver 1.0 másolata három apró hibajavítással (lásd lent, „Ver 1.1”). Balázs választása (2026-12-23 23:20): EZ VAN AZ ÉLES OLDALON.
- **Ver 1.2 – ÉLES** (2026-12-23 23:53, a foglalás új kinézetével összefésülve; Mac `ELIN-FELTOLTES-FEJLEC-Ver-1-2-2026-12-23`, benne VISSZAALLITO): a „Foglalás” gomb nem nyomódik össze 981–1120 képpont között (a hiányzó helyet a menüpontok közei adják), és törölve a videó betöltéséig látszó három kis hajó (`heroBoats`).
- **Ver 1.3 – ÉLES** (2026-12-24 00:15; Mac `ELIN-FELTOLTES-FEJLEC-Ver-1-3-2026-12-24`, benne VISSZAALLITO = Ver 1.2): arab és urdu nyelven 1240 képponttól a logó jobbra kerül, a menü a nyelvválasztó mellé – a magyar elrendezés tükörképe; a „Foglalás” gomb nem takarja a logót. A többi 22 nyelv változatlan.
- Éles: 2026-12-23 23:30-kor feltöltve (balatoni-udules.hu/uj/), a Ver 1.1. Visszaállítás: Mac `ELIN-FELTOLTES-FEJLEC-2026-12-23/VISSZAALLITO/uj/index.html` → /web/uj/.
- A feltöltött 16 kép az eredetiektől csak a fájl végére írt 5,8 kB-os eredetjelölő címkében tér el, képpontra azonos.

## Mi hogyan készül

| Kép | Mi ez | Miből készül |
|---|---|---|
| `hajo`, `hajoa` | vitorlás, 37 fordulási szög; `hajoa` az első kocka külön, hogy a jelenet azonnal indulhasson | `modell/hajo.py` + `tex_hajo.js` |
| `heli`, `heliw`, `rotor` | helikopter 37 szög; integető utas; forgószárny | `modell/heli.py`, `rotor.py`, `tex_heli.js` |
| `gep`, `prop` | műrepülőgép, légcsavar | `modell/gep.py`, `rotor.py`, `tex_gep.js` |
| `rendor` | vízirendőr hajó, a megafonos rendőrrel | `modell/rendor.py`, `ember.py`, `tex_rendor.js` |
| `kajak-n/s`, `evezos-n/s` | narancs és sárga kajak, evezősök 37 szög + hátranéző (a kar és az evező a programban rajzolódik) | `modell/kajak.py`, `ember.py` |
| `viz` | valódi hullámspektrumból számolt, körbefutó vízfelület (32 kocka) | `viz.c` → `effektek.py` |
| `csob` | részecskés vízszimuláció: csobbanás-korona (20 kocka) | `effekt.c` → `effektek.py` |
| `hab`, `fust` | habcsipke, füst- és páragomoly | `effektek.py` (a `hab` most használt képe egy korábbi futásból való; az új futás hasonló, nem bitre azonos) |

Képkészítő: Blender (`pip install bpy`), Cycles; a szkriptek a `/home/claude/munka` útvonalat használják.

```
bash forras/fejlec-3d/elokeszit.sh      # munkamappa, eredeti + próbaváltozat
cd /home/claude/munka
bash render_mind.sh; bash render_mind2.sh   # minden képkocka (2 magon kb. fél óra)
python3 pakol.py 2                      # képlapok; a 2 a változat száma – csere után mindig új szám (gyorsítótár)
./kiad.sh kep 2                         # beépítés a próbaváltozatba (beepit.py + kod/*.js az érintetlen eredetire)
```

`beepit.py`: az érintetlen eredetiből (4bff042) indul, és minden cserét ellenőriz. Későbbi kisebb módosítás közvetlenül az `index.html`-ben is mehet, akkor a `kod/` elavul.

## Betöltés
- 16 kép, összesen kb. 1,3 MB. A jelenet indulásához csak 5 kell (kb. 220 KB: víz, hab, csobbanás, füst, a vitorlás első képe), a többi menet közben jön, hármasával.
- Ha egy jármű képe még úton van, a jelenet órája megvárja; 8 mp után a kész logó jelenik meg. Hiányzó kép esetén azonnal a kész logó látszik.
- „Kevesebb mozgás” beállításnál (prefers-reduced-motion) egyetlen kép sem töltődik le, rögtön a kész logó látszik – mint eddig.

## Régi apró hibák, amelyek közben megszűntek
- A vitorlajel a helikopter alatt háromszor megrándult (24,4 / 26,5 / 30,4 mp) – most folyamatosan leng, ugyanazon az úton, ugyanoda érkezik.
- Az evező minden csapásnál egy kocka alatt átugrott a túloldalra – most folyamatos, elölről hátra húzó csapás.
- A kajakosok fordulásnál helyet cseréltek – most mindkettő a saját helyén fordul meg. A kézfelemelés és a menekülés kezdete is átmenettel történik.
- A kötelek a betűk mellett a levegőben végződtek – most a betű széléhez vannak kötve; a két kajak közti kötelet behúzzák, nem eltűnik.
- A rendőr szövegbuborékját telefonon az APARTMAN felirat eltakarta – most előtte van.
- A víz egyes csíkjai egy kocka alatt tűntek el – most elsimulnak.

**Ver 1.1 (az etalonban még nincs benne):**
- Az „Isten hozott!” az 53. másodpercben, amikor a rajzolt felirat helyét a lap saját felirata veszi át, kb. fél másodpercre elhalványult, majd visszajött (az eredetiben is). Most folyamatos.
- A felkiáltójel ferde, túllógó csúcsa fehér maradt a végső feliraton (az eredetiben is). Most az is nemzeti színű; a felirat helye és mérete azonos.
- Ha a lap a jelenet közben háttérbe kerül (másik fül, másik program), a jelenet megvárja a visszatérést, és onnan folytatódik; a cseppek, csobbanások nem ragadnak a képen.

## Ellenőrzés (`teszt/`)
`szerver.sh` két kaput indít: 8766 = eredeti, 8767 = új. `film.py` (kockák léptetett órával), `zoom.py` (nagyított kivágások), `meres.py` (a kész állapot helyei 13 képernyőméreten, régi és új összevetve), `ugras.py` + `ugras_ert.py` (mind az 1740 képkocka: hol változik ugrásszerűen a kép), `sebes.py` (rajzolási idő), `sullyed.py` (elsüllyedés és újraindulás).
2026-12-23-i eredmény: 13 méreten azonos helyek; 1740 kockán nincs ugrás gépen és telefonon; rajzolási idő az eredetivel azonos nagyságrend.
