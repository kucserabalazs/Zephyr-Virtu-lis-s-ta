# Pizza a kacsáknak – új változat (2026-12-18 éjjel)
- Ág: `pizza-jatek` (a `vendegkezeles` b04d954-ből). Csak a `weboldal/virtualis-seta/index.html` `gameDuck` része változott + új mappa: `weboldal/virtualis-seta/img/pizza/` (76 kép, 2,4 MB).
- A régi rajzolt madárkód (BIRDS, pizzaDraw, swimBird, flyBird…) TÖRÖLVE, helyette képes játék (PZ_*).
- Képek eredetije (ChatGPT): Mac `Downloads/BALATONI_UDULES.hu/PIZZA_A_KACSAKNAK_kepek_2026-12-18/` (26 PNG).
- Balázs döntései: madárhatározó-gyűjtemény (17 kártya), tolvaj sirály (elhessegethető), rekordlista érmekkel (bronz 300 / ezüst 700 / arany 1200) + a hét bajnoka, aranyérmesnek oklevél. TÖRÖLVE: eleségválaszték, pizzafeltétek. Nem kell: mentés, kiskacsa-mentés, időjárás, küldetések.
- Előnézet: https://claude.ai/artifact/VSfpPnNYQJdQ4862DVZpqP (a séta lapja a játékkal; csak a játék képei vannak benne). Az oklevél letöltése az előnézetben nem megy (a claude.ai tiltja), az élő oldalon igen.
- Próba: `?pzteszt=1` → `window.__pz`.
- Összefésülés a `vendegkezeles`-be: csak Balázs szavára (a független teszt javításai a közös ágon futnak).

## 2026-12-18 01:10 – állás (ág: `takaritas`, a `pizza-jatek` utódja; minden itt van)
- Pizza a kacsáknak: búbos vöcsök és szárcsa az 1. szinttől; minden szinten minden elérhető úszó faj jelen van; bukó madarak (búbos és kis vöcsök, szárcsa, kárókatona, üstökös- és cigányréce) időnként a víz alá buknak (1,5–8 mp), ilyenkor nem etethetők; hattyú L = 0,82, legalább 13 m-re úszik; hiba esetén „Hiba: …” sor a képen (Balázs a jobb oldali előnézetben kétszer jelezte, hogy a „Játék indítása” nem indít – nálunk indul, az oka nincs meg).
- Hibafotózó eszköz (📷/🖼, VR alkar- és tenyérgomb) teljesen törölve a sétából, a VR-ből, a stégjátékokból és a régi forrásból.
- Kódtisztítás: 57 sehonnan nem hívott függvény/változó törölve (séta 1, főoldal 4, foglaló 1, uzemeltetes.php 2, forras/vilag 49).
- Weboldal vilag.js: CSAK a ház makettje (12 modul). Előállítás: `NODE_PATH=… python3 forras/tools/vilag_web.py` (+ `vilag_gyomlalo.js`, kell: npm i acorn eslint-scope), utána `python3 forras/tools/foglalo_verzio.py`. 2 673 897 → 421 727 karakter. A forras/vilag VR-forrás teljes, érintetlen.
- Balázs döntései (01:00–01:03): marad a 2D séta, a VR-séta a VR-foglalással, a ház makettje (VR-ben is, később szépíteni) és mind a 6 stégjáték; minden más, ami nem kell, mehet.
- HÁTRA VAN (Balázs szavára): 317 név szerint nem hivatkozott fájl (81,7 MB) egyenkénti ellenőrzése és törlése (a nagy film a „Zephyr Apartman Kellékek” mappában: a kezdőkép vágott videója külön fájl, a nagy film a Mac-en / külső lemezen megmarad); a `takaritas` összefésülése a `vendegkezeles`-be a független teszt javításaival együtt; élesítés csak „mehet” után. Később: VR-foglalás ugyanúgy, mint a 2D (saját 3D-elemekkel).

## 2026-12-18 reggel
- Javítva: a regatta `lgr` segédje (a Pizza-átírásnál kikerült) – 7d3c5f2.
- Fájltakarítás (177f2f7): 117 fájl törölve, 60 666 181 bájt (Zamárdi film mp4, kit/ 3D-kellékek, tex/, p2p.js, melleny/, hero2.jpg, kapitanyi-hatter.jpg, favicon-48, 1024 px-es kép, 7 nem használt pizzás kép); a teszt/ és a FEJLEC-BEALLITASOK.md → forras/teszt-etalonok. A többi gyanús fájl (eszközjegyzék, kapuk, galéria/szolgáltatás bélyegképek, kalóz-nyelvi fájlok) használatban van – a kód menet közben rakja össze a nevüket.
