#!/usr/bin/env python3
"""A 3D bejárás önálló claude.ai-előnézete (2026-12-24): a séta lapja a gyökérben, mellette a saját fájljai.

    python3 forras/eszkozok/elonezet-seta.py <kimeneti mappa>

A foglaló beágyazva (elonezet.py), a többi oldalra mutató hivatkozás az élő honlapra visz. A változatlan fájlokat
nem írja újra. Közzététel: publish_files, legfeljebb 256 fájl és 64 MB hívásonként."""
import hashlib, json, os, re, sys, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import elonezet as E
W = os.path.join(E.ROOT, "weboldal"); V = os.path.join(W, "virtualis-seta"); ELO = "https://www.balatoni-udules.hu/"
def main(ki):
    os.makedirs(ki, exist_ok=True); s = open(os.path.join(V, "index.html"), encoding="utf-8").read()
    s, n = re.subn(r'<script src="\.\./foglalas/zephyr-foglalo\.js[^"]*"></script>', lambda m: "<script>\n" + E.foglalo("../") + "\n</script>", s); assert n == 1
    for a, b in (('"../nyelv/"', '"nyelv/"'), ('"../uj/"', '"%s"' % ELO), ('"../index.html"', '"%s"' % ELO), ('"../stegjatekok/', '"%sstegjatekok/' % ELO), ('"../felszereles/', '"%sfelszereles/' % ELO), ('"../Zephyr%20', '"%sZephyr%%20' % ELO), ('"../mini-verseny/', '"./mini-verseny/'), ('"../virtualis-seta/img/"', '"img/"'), ('"../virtualis-seta/?', '"index.html?')): s = s.replace(a, b)
    s, n = re.subn(r"(<title>[^<]*</title>)", r'\1\n<meta name="claude:search" content="A Zephyr Apartmanház (Zamárdi) 360 fokos, térben bejárható virtuális sétája: a látogató a fotók között valóban végigsétál, vezetett sétát indíthat, és a lakásokat körbeforgatható 3D alaprajzon is megnézheti. Virtuális túra, 3D bejárás, Matterport-szerű alaprajz.">', s, count=1); assert n == 1
    # az előnézet egy változata legfeljebb 256 MB lehet: a 61 nagy (8192-es) fotó külön feltöltve él a tárhelyen (upload_asset), itt csak a címük kerül a lapba
    KP = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "elonezet-seta-kepek.json"))); regi = [k for k, (i, h) in KP.items() if hashlib.sha256(open(os.path.join(V, "img", k + "-8k.jpg"), "rb").read()).hexdigest()[:12] != h]
    if regi: print("FIGYELEM, megváltozott, újra fel kell tölteni:", " ".join(regi))
    s, n = re.subn(r"const hiUrl = \(id\) => (`[^`]*`);", lambda m: "const NAGYK = " + json.dumps({k: i for k, (i, h) in KP.items()}) + "; const hiUrl = (id) => { const k = (SCENES[id] && SCENES[id].img) || id; return NAGYK[k] ? \"/_blob/\" + NAGYK[k] : " + m.group(1) + "; };", s); assert n == 1
    s = s.rstrip() + '\n<script src="meres.js"></script>\n'; shutil.copyfile(os.path.join(os.path.dirname(os.path.abspath(__file__)), "meres.js"), os.path.join(ki, "meres.js"))   # mérés valódi gépen: #meres-<lakás>
    open(os.path.join(ki, "index.html"), "w", encoding="utf-8").write(s); db = 2
    lista = [("nyelv", os.path.join(W, "nyelv"))] + [(d, os.path.join(V, d)) for d in ("img", "ter", "makett", "cs", "fonts")]
    for cel, hon in lista:
        for d, _, F in os.walk(hon):
            for f in F:
                if cel == "img" and f.endswith("-8k.jpg") and f[:-7] in KP: continue
                c = os.path.join(ki, cel, os.path.relpath(os.path.join(d, f), hon)); os.makedirs(os.path.dirname(c), exist_ok=True); db += 1
                if not os.path.exists(c) or os.path.getsize(c) != os.path.getsize(os.path.join(d, f)) or open(c, "rb").read() != open(os.path.join(d, f), "rb").read(): shutil.copyfile(os.path.join(d, f), c)
    # az előnézet tárhelye a .bin kiterjesztésű képeket visszautasítja: itt a csempefájlok elé 16 bájtos fejléc kerül (cs.json: f = az első csempe helye)
    for f in os.listdir(os.path.join(ki, "cs")):
        c = os.path.join(ki, "cs", f)
        if f.endswith(".bin"): open(c, "wb").write(b"ZEPHYRCSEMPE" + bytes(4) + open(os.path.join(V, "cs", f), "rb").read())
        else: j = json.load(open(os.path.join(V, "cs", f))); j["f"] = 16; json.dump(j, open(c, "w"), separators=(",", ":"))
    for f in ("terjaro.js", "makett.js", "csempe.js", "vilag.js", "verzio.json"): shutil.copyfile(os.path.join(V, f), os.path.join(ki, f)); db += 1
    os.makedirs(os.path.join(ki, "mini-verseny"), exist_ok=True)   # a kis vitorlásverseny (a tömörített modellek elegendők)
    for f in ("verseny.js", "allokep.webp", "modellek.bin.gz", "modellek2.bin.gz"): shutil.copyfile(os.path.join(W, "mini-verseny", f), os.path.join(ki, "mini-verseny", f)); db += 1
    G = os.path.join(W, "foglalas", "kep", "galeria"); os.makedirs(os.path.join(ki, "img", "galeria"), exist_ok=True)   # a foglaló lakásképei
    for f in sorted(os.listdir(G)): shutil.copyfile(os.path.join(G, f), os.path.join(ki, "img", "galeria", f)); db += 1
    print("séta-előnézet:", db, "fájl; index.html", os.path.getsize(os.path.join(ki, "index.html")) // 1024, "kB")
if __name__ == "__main__": main(sys.argv[1])
