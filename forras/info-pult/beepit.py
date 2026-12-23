#!/usr/bin/env python3
"""Az Információs pult beillesztése a weboldal/uj/index.html-be (újrafuttatható, visszavonható).
Használat: python3 -I beepit.py <weboldal mappa>            – beillesztés
           python3 -I beepit.py <weboldal mappa> vissza     – a korábbi állapot visszaállítása
A weboldalból egyetlen rész változik: a KALOZ:sarok jelölések közti szekció helyére EGY sor kerül.
Az info-pult mappát a weboldal mappájába kell tenni (a uj mellé)."""
import json, os, re, sys
W = sys.argv[1]; P = os.path.join(W, "uj", "index.html"); H = os.path.join(W, "info-pult"); s = open(P, encoding="utf-8", newline="").read()
M = re.compile(r"(<!--KALOZ:sarok:ELEJE-->\n)(.*?)(\n<!--KALOZ:sarok:VEGE-->)", re.S); m = M.search(s); assert m and len(M.findall(s)) == 1, "a KALOZ:sarok rész nem található"
REGI = os.path.join(H, "regi-sarok.html")
if sys.argv[2:] == ["vissza"]: uj = open(REGI, encoding="utf-8").read()
else:
    if "info-pult/pult.js" not in m[2]: open(REGI, "w", encoding="utf-8").write(m[2])
    # a kapitány kérdéseinek sorszáma a tárgyakhoz (a program.js QA táblájából)
    a = s.index("const QA = ["); t = s[a:s.index("\n  ];", a)]; ids = re.findall(r'^    \["[a-z]*", "(?:[^"\\]|\\.)*", "(?:[^"\\]|\\.)*", "([a-z0-9]+)"', t, re.M); assert len(ids) > 40 and len(set(ids)) == len(ids), len(ids)
    open(os.path.join(H, "kerdesek.js"), "w", encoding="utf-8").write("// a beepit.py készíti: a kapitány kérdéseinek sorszáma\nexport default " + json.dumps({k: i for i, k in enumerate(ids)}, separators=(",", ":")) + ";\n")
    uj = '<section id="infopult" style="min-height:42.85vw"><div id="zksHely"></div></section><script type="module" src="../info-pult/pult.js"></script>'
s = s[:m.start(2)] + uj + s[m.end(2):]; open(P, "w", encoding="utf-8", newline="").write(s); print("kész:", "visszaállítva" if sys.argv[2:] else "beillesztve", len(s))
