#!/usr/bin/env python3
"""A stégjátékok privát előnézete claude.ai-artifacthoz (a 3D regatta bemutatásához):
    python3 -I forras/regatta3d/eszkozok/elonezet.py <kimeneti mappa>
A weboldal/stegjatekok mappa változatlanul, mellette a szótárak (nyelv/) és a regatta betűi (uj/fonts/).
Egyetlen eltérés az élestől: a játékválasztó „Vissza” gombja nem visz ki az előnézetből (a kezdőoldal nincs benne)."""
import os, shutil, subprocess, sys, json, hashlib
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); K = os.path.abspath(sys.argv[1]); W = os.path.join(R, "weboldal")
if os.path.isdir(K): shutil.rmtree(K)
shutil.copytree(os.path.join(W, "stegjatekok"), K); os.makedirs(os.path.join(K, "nyelv")); os.makedirs(os.path.join(K, "uj", "fonts"))
for f in sorted(os.listdir(os.path.join(W, "nyelv"))):
    if f.endswith(".json") and not f.startswith("kaloz"): shutil.copy(os.path.join(W, "nyelv", f), os.path.join(K, "nyelv", f))
for f in sorted(os.listdir(os.path.join(W, "uj", "fonts"))):
    if f.startswith("manrope-latin") and any(x in f for x in ("-600-", "-700-", "-800-")): shutil.copy(os.path.join(W, "uj", "fonts", f), os.path.join(K, "uj", "fonts", f))
os.makedirs(os.path.join(K, "virtualis-seta", "img")); shutil.copy(os.path.join(W, "virtualis-seta", "img", "zephyr-zene.mp3"), os.path.join(K, "virtualis-seta", "img", "zephyr-zene.mp3"))   # a Zephyr-dallam a séta mappájában van
p = os.path.join(K, "index.html"); s = open(p, encoding="utf-8").read()
a = 'if (e.target.closest(".zgv-home")) { goHome(); return; }'; assert s.count(a) == 1
s = s.replace(a, 'if (e.target.closest(".zgv-home")) { alert("Az előnézetben csak a stégjátékok vannak benne. Az éles oldalon ez a gomb a kezdőoldalra visz."); return; }')
open(p, "w", encoding="utf-8").write(s)
L = []
for d, _, fk in os.walk(K):
    for f in sorted(fk):
        u = os.path.join(d, f); L.append({"as": os.path.relpath(u, K).replace(os.sep, "/"), "path": u, "meret": os.path.getsize(u), "ujj": hashlib.sha256(open(u, "rb").read()).hexdigest()})
print(len(L), "fájl,", round(sum(x["meret"] for x in L) / 1e6, 1), "MB")
json.dump(L, open(K + "-lista.json", "w"))
