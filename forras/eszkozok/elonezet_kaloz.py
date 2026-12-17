#!/usr/bin/env python3
"""Csak a claude.ai előnézethez (ott legfeljebb 512 fájl lehet): a kapitány nyelvi csomagja a nyelv/xx.json végére kerül, "@kaloz" néven.
Az éles oldalon külön fájl marad (nyelv/kaloz-xx.json). Használat az elonezet.py után: python3 -I elonezet_kaloz.py <előnézet mappája>"""
import json, os, sys
ki = sys.argv[1]; W = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "weboldal", "nyelv"); p = os.path.join(ki, "index.html")
s = open(p, encoding="utf-8").read()
for a, b in (('b + "kaloz-" + k + ".json?v=', 'b + k + ".json?kaloz='), ("AGY.csomag(k, await x.json())", 'AGY.csomag(k, (await x.json())["@kaloz"])')):
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
open(p, "w", encoding="utf-8").write(s); os.makedirs(os.path.join(ki, "nyelv"), exist_ok=True)
for f in sorted(os.listdir(W)):
    if f.startswith("kaloz-"):
        k = f[6:]; d = json.load(open(os.path.join(W, k), encoding="utf-8")); d["@kaloz"] = json.load(open(os.path.join(W, f), encoding="utf-8"))
        json.dump(d, open(os.path.join(ki, "nyelv", k), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
