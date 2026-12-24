# Az apartmankalauz (weboldal/felszereles) próbái

Kiszolgáló a próbákhoz: `cd weboldal && python3 -m http.server 8101`

- `bejar.py 390x664 360x640 … [apt=korvett]` – minden apartman, helyiség, rekesz és tárgy megnyitása valódi koppintással; hibalistát ír (takarásban maradt felirat, nem látszó jelölő, hibás X, új előzmény).
- `kezel.py 390x664` – a kezelés végig: gombok, vissza, X, teljes képernyős fotó, kereső, elforgatás, apartmanváltás.
- `nyelvuj.py de,ru,ja` – kiférnek-e a feliratok az adott nyelveken (4 képernyőméret).
- `wk.sh kep.jpg 390x664 "korvett" "korvett/konyha/tray"` – képek a Safari motorjával (WebKitGTK: `apt-get install gir1.2-webkit2-4.1 python3-gi python3-gi-cairo xvfb`).
- `csempe.py` – a helyiségek képeinek (img/szoba) elkészítése a 360°-os képekből.
- `osszevet.py` – régi és új elrendezés: mennyit kell görgetni egy tárgyig.

A fájlokban lévő /home/claude/… útvonalakat a saját géphez kell igazítani.
