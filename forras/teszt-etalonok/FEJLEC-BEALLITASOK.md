# A kezdőoldal fejléce (nyitó jelenet) – végleges beállítások

Állapot: 2026-12-09. Balázs jóváhagyta a gépes nézetet, ezután készült el a táblagépes és a telefonos nézet.
Etalon: a GitHubon a `vendegkezeles` ág `bf38517` mentése (a program állapota). Ehhez bármikor pontosan vissza lehet térni: `git checkout bf38517 -- weboldal/uj/index.html`.
Mintaképek mind a 13 képernyőméretre: `teszt/fejlec-etalon/*.jpg`. A mért helyek: `teszt/fejlec-etalon/meretek.jsonl`.

**2026-12-23 – a jelenetek teljes újrakidolgozása** (térbeli modellekből készült járművek, valódi vízfelület, hab, csobbanás, füst, selyemzászló). A méretek, a helyek, a jelenetek és az időrend változatlanok, az alábbi szabályok mind érvényesek. Leírás, modellek, ellenőrző szkriptek: `forras/fejlec-3d/README.md`. Az átdolgozás előtti állapot: `4bff042`.

Fájl: `uj/index.html`. A jelenet programja a `heroLogo()` rész, a stílus a „fejléc” szabályoknál van.

---

## Állandó szabályok (minden méreten érvényesek, a program magától betartja)

1. **A jelenet mérete.**
   - A fejléc a képernyő magasságának legalább 85%-a.
   - Ha a tartalma ennél több helyet kér, legfeljebb a teljes képernyő. A „Görgess” és a vitorlásverseny mindig látszik.
   - Ha nem férne ki, a logó, az „Isten hozott!” és a helikopter helye arányosan kisebb lesz (a programban: `fitHero()`, `--hf`).
   - Ahol kifér (1400×854, 1720×1380, 1920×1080), ott semmi nem kicsinyedik.
2. **Logó.** Középen áll. Gépen 16 képponttal feljebb van a helyénél, hogy a helikopternek legyen helye.
3. **Zamárdi.**
   - Betűje Saira Semi Condensed 900, a logó APARTMAN feliratához hasonló, lapos tetejű A-val.
   - Pontosan 28°-ban dől, mint az APARTMAN. Süllyedéskor is megtartja a dőlést.
   - A vitorlajel legalsó sarkának vonalában kezdődik.
   - Ott ér véget, ahol a ZEPHYR Z és E betűje közötti ferde rés lefelé meghosszabbítva metszi. A betűméretet a program ehhez igazítja.
   - **Az Á ékezete bármekkora logónál épp csak elfér a vitorlajel (fehér szegélyes) alja alatt.**
   - Ugyanígy néz ki gépen, táblagépen és telefonon.
4. **„Isten hozott!”**
   - Vízszintesen középen áll.
   - Függőlegesen a sorának közepe kerül középre a Zamárdi alja és a felső bója-sor teteje között. A repülő ebben a sávban repül.
   - Nemzeti színekben csúszik le a molinóról, utólagos átszíneződés és fehér fénycsík nélkül.
5. **Molinó.**
   - Selymes, élethű zászló.
   - **A zászló és a rúdja soha nem takarhatja a Zamárdit.** Ha takarná, az „Isten hozott!” annyival lejjebb kerül.
6. **Helikopter.**
   - **Soha nem ér bele a menüsorba, egyik méreten sem.** Ha kevés a hely a logó fölött, rövidebb az emelőkötél. Ha a legrövidebb kötél sem elég, kisebb a gép.
   - A ZEPHYR felirat az ajtón van, a HA-ZPH lajstromjel a farokgerendán.
7. **A négy gomb bója.**
   - Sorrend: Apartmanjaink (arany), Apartman foglalás (piros), Virtuális séta (kék), Stégjátékok (türkiz).
   - Vízen fekvő, ringatózó bóják. A vitorlásversenybe nem lógnak bele.
   - Elrendezés:
     - gépen és fekvő táblagépen egy sorban;
     - álló táblagépen (701–900 képpont széles) 2×2-ben, egyforma szélesen;
     - telefonon egy oszlopban, egyforma szélesen, 16 képpontos betűvel.
     - Alacsony telefonon (720 képpontnál alacsonyabb képernyő) kicsit kisebbek.
8. **A vitorlásversenyhez nem nyúlunk.**

## Időrend (a jelenet kb. 1 perc, minden lépés 3-szoros lassítással)

| Esemény | Kezdet (mp) |
|---|---|
| ZEPHYR betűit motorcsónakok húzzák be balról | 0,6 |
| APARTMAN betűit két kajakos húzza be jobbról (utána a vízirendőrség elzavarja őket) | 6,0 |
| Helikopter hozza a vitorlajelet: beérkezés, lebegés, ereszkedés, igazítás, letétel, távozás jobbra | 16,2 |
| Zamárdi feljön a vízből (buborékok a jel előtt) | 37,8 |
| Repülő a molinóval, az „Isten hozott!” lecsúszik róla | 45,0 |
| A jelenet vége, fényes csík a logón | kb. 57 |

**A négy bója a jelenet elején:**
- A víz alatt vannak, és sorban felúsznak. Indulásuk: 0,6 / 1,25 / 1,9 / 2,55 mp. Egy bója kiemelkedése 2,4 mp.
- Közben buborékok szállnak, csobban a víz, gyűrűző hullám indul, lefolyik a vízfilm, csöpög a víz. Utána ringatóznak.

**Újraindítás (kattintás a menüsor kis logójára):**
- A Zamárdi, az „Isten hozott!”, a logó betűi és a négy bója sorban elsüllyed.
- A bóják indulása: 0 / 0,3 / 0,6 / 0,9 mp, egy bója 1,5 mp alatt merül el. Közben fodrozódik a víz, összecsapódik a bója fölött, gyűrűző hullám és buborékok jönnek.
- 3,25 mp múlva az egész jelenet elölről indul, a bóják újra felúsznak.

## Mért helyek (2026-12-09, a jelenet végén, képpontban: bal, fent, jobb, lent)

| Képernyő | Jelenet magassága | Logó | Zamárdi | Isten hozott! | Bóják (teteje–alja) | Görgess teteje | Vitorlásverseny teteje |
|---|---|---|---|---|---|---|---|
| 1720×1380 (Balázs gépe) | 1173 | 415,261 – 1305,573 | 407,529 – 646,569 | 566,677 – 1154,815 | 926–976 | 1002 | 1043 |
| 1920×1080 | 918 | 639,191 – 1281,417 | 633,386 – 806,415 | 747,493 – 1173,592 | 671–721 | 747 | 788 |
| 1400×854 | 847 | 390,172 – 1010,389 | 385,358 – 552,386 | 495,461 – 905,557 | 597–653 | 677 | 717 |
| 1366×768 (laptop) | 768 | 428,154 – 938,332 | 424,307 – 561,330 | 515,392 – 851,471 | 521–571 | 599 | 638 |
| 1180×820 (fekvő táblagép) | 821 | 294,168 – 886,375 | 289,345 – 449,372 | 410,438 – 770,523 | 573–625 | 652 | 691 |
| 1024×768 (fekvő iPad) | 768 | 246,158 – 778,344 | 242,318 – 385,342 | 371,398 – 653,464 | 521–571 | 594 | 638 |
| 1024×1366 (álló iPad Pro) | 1161 | 202,309 – 822,527 | 196,497 – 363,524 | 337,677 – 687,759 | 914–964 | 992 | 1031 |
| 820×1180 (álló iPad Air) | 1003 | 100,213 – 720,430 | 94,400 – 261,428 | 270,524 – 550,589 | 686–806 (2×2) | 834 | 873 |
| 768×1024 (álló iPad) | 874 | 84,172 – 684,382 | 79,353 – 240,380 | 253,437 – 515,498 | 553–681 (2×2) | 700 | 744 |
| 430×932 (nagy iPhone) | 792 | 34,168 – 396,295 | 31,278 – 127,294 | 107,341 – 323,392 | 437–685 (oszlop) | 692 | 738 |
| 390×844 (iPhone) | 737 | 31,156 – 359,271 | 29,256 – 115,270 | 97,310 – 293,356 | 380–632 (oszlop) | 642 | 683 |
| 375×667 (iPhone SE) | 667 | 59,141 – 316,231 | 57,219 – 140,233 | 111,266 – 264,302 | 324–560 (oszlop) | 569 | 613 |
| 360×780 (Android) | 725 | 29,156 – 331,262 | 27,247 – 110,261 | 89,300 – 271,343 | 369–618 (oszlop) | 624 | 671 |

## Ellenőrzés egy esetleges módosítás után

`teszt/fejlec-meres.py` (Playwright). Indítás a `weboldal` mappából, helyi kiszolgálóval (`python3 -m http.server 8766`):

```
python3 teszt/fejlec-meres.py 1720x1380,1024x768,820x1180,390x844 "" M
```

Kimenete méretenként egy sor a fenti adatokkal, és egy kép (`M<méret>_fin.png`). Ezeket kell összevetni a `teszt/fejlec-etalon` képeivel és számaival.
