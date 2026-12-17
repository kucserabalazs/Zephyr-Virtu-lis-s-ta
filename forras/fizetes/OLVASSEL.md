# Fizetőfelület és visszaigazoló oldal – munkaeszközök (2026-12-17)
- `kepek/`: a ChatGPT-vel készült eredeti képlapok (a weboldalon a kivágott .webp fájlok: `weboldal/uj/img/fizetes/`).
- `teszt.py`: 24 nyelv × 4 képernyőméret (magyarul maradt szöveg, SZÉP-kártya láthatósága, kilógás). Helyi kiszolgáló kell: `python3 -m http.server 8123` a `weboldal/` mappában.
- `ora-teszt.py <port>`: a hőmérő és a szélmérő óra mérete 14 képernyőszélességen. `nezd*.py`: képernyőképek a kész oldalról.
- `epit.py`: az önálló előnézet összeállítása (a `wx.json` a 2026-12-17 18:00-s időjárás, csak az előnézethez). Az útvonalak a munkagép mappáira mutatnak (`/home/claude/…`).
- `fz.css`, `dn.css`: a két oldalba (`uj/index.html`, `virtualis-seta/index.html`) beépített stílus másolata. `uj.py`, `be*.py`, `dn.py`, `orak.py`: a már lefutott beépítő szkriptek, újra NE futtasd.
