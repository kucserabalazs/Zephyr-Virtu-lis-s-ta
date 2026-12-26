#!/usr/bin/env python3
"""Minden oldalrész a saját mappájából dolgozik (Balázs, 2026-12-24: „legyen minden szépen külön elhatárolva egymástól”).

A kezdőoldal (uj), az eszközlista (felszereles), a foglaló (foglalas) és a stégjátékok (stegjatekok) régebben egymás mappájából
vették át a képeket, betűket, zenét. Azóta mindegyiknek saját másolata van. Ez a program tartja frissen a másolatokat:

    python3 forras/eszkozok/sajat_masolatok.py            # a másolatok elkészítése / frissítése az eredetiből
    python3 forras/eszkozok/sajat_masolatok.py ellenoriz  # semmit nem ír; kiírja, ha hiányzik vagy eltér valami

Ha egy eredeti kép változik (pl. a 3D bejárás javított körképei), futtasd le; ami változott, azt kiírja (csak azt kell feltölteni).
Az eredetik helye: virtualis-seta/img (körképek), uj/img és uj/fonts (a kezdőoldal képei, betűi), stegjatekok/img/jatekok.
Közös marad: foglalas (a foglaló program), nyelv (fordítások), „Zephyr Apartman Kellékek” (logó, ikonok, házirend), virtualis-seta/api (szerver).
"""
import os, re, shutil, sys

W = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "weboldal")
olv = lambda p: open(os.path.join(W, p), encoding="utf-8").read()
van = lambda p: os.path.exists(os.path.join(W, p))
APT = ["korvett", "dingi", "fregatt", "kaloz", "schooner", "kadett"]


def terv():
    """[(eredeti, másolat)] – a nevek a programkódból jönnek, így új helyiség vagy látnivaló magától bekerül."""
    L = []
    def be(honnan, hova, nevek, kell=True):
        for n in nevek:
            if van(honnan + "/" + n): L.append((honnan + "/" + n, hova + "/" + n))
            elif kell: raise SystemExit("HIÁNYZIK az eredeti: " + honnan + "/" + n)

    # ---- eszközlista (felszereles)
    kor = re.findall(r'^\s*"([\w-]+)":\s*\{\s*nezet', olv("felszereles/jelek.js"), re.M)
    be("virtualis-seta/img", "felszereles/korkep", [k + v for k in kor for v in ("-t.jpg", ".jpg")])
    be("virtualis-seta/img", "felszereles/korkep", [k + "-8k.jpg" for k in kor], kell=False)   # két helynek nincs 8k változata
    be("uj/fonts", "felszereles/betu", sorted(set(re.findall(r"url\((?:\.\./uj/fonts|betu)/([\w-]+\.woff2)\)", olv("felszereles/kalauz.css")))))
    be("uj/img/tajak", "felszereles/img/tajak", [t + "-" + a + ".webp" for a in APT for t in ("taj", "mob", "pap", "sot")])
    be("uj/img/kartya", "felszereles/img/kartya", ["hajo-" + a + ".webp" for a in APT])
    ad = olv("felszereles/adatok.js")
    be("uj/img/latnivalo", "felszereles/img/latnivalo", [x + ".jpg" for x in sorted(set(re.findall(r'foto: "([\w-]+)", hely', ad)))])
    for m, n in sorted(set(re.findall(r'(?:\.\./uj/)?img/(szolg|galeria)/([\w-]+)"', ad))):
        be("uj/img/" + m, "felszereles/img/" + m, [n + ".jpg", n + "-k.jpg"])

    # ---- kezdőoldal (uj)
    s = olv("uj/index.html"); i = s.index('"kapu": { n: "Épület"'); h = s[i:s.index("};", i)]
    kor = [m.group(1) for m in re.finditer(r'"([\w-]+)": \{([^}]*)\}', h) if " f:" not in m.group(2)]
    j = s.index("HELYEK = {"); kor += re.findall(r'\["[^"]*",\s*"([\w-]+)"', s[j:s.index("};", j)])
    be("virtualis-seta/img", "uj/img/korkep", [k + v for k in sorted(set(kor)) for v in ("-t.jpg", ".jpg")])
    be("stegjatekok/img/jatekok", "uj/img/jatekok", [f for f in sorted(os.listdir(os.path.join(W, "stegjatekok/img/jatekok"))) if f not in ("hatter_allo.webp", "szalag.webp")])

    # ---- foglaló (foglalas)
    f = olv("foglalas/zephyr-foglalo.js")
    nev = lambda k: re.findall(r': "([\w-]+)"', re.search(r"const " + k + r" = \{([^}]*)\}", f).group(1))
    be("virtualis-seta/img", "foglalas/kep/korkep", [n + "-g.jpg" for n in nev("BK_PHOTO")])
    be("uj/img/galeria", "foglalas/kep/galeria", [n + ".jpg" for n in nev("BK_PIC")])
    be("uj/img/fizetes", "foglalas/kep/fizetes", sorted(os.listdir(os.path.join(W, "uj/img/fizetes"))))
    be("virtualis-seta/api/irsz", "foglalas/cim", ["telepulesek.json"] + ["utcak-%s.json" % v for v in ("budapest", "debrecen", "gyor", "miskolc", "pecs", "szeged")])   # 2026-12-26: címkitöltés szerverprogram nélkül is

    # ---- stégjátékok (stegjatekok): a regatta betűi és a Zephyr-dallam
    be("uj/fonts", "stegjatekok/betu", ["manrope-%s-%d-normal.woff2" % (t, w) for t in ("latin", "latin-ext") for w in (600, 700, 800)])
    be("virtualis-seta/img", "stegjatekok/snd/regatta", ["zephyr-zene.mp3"])
    return list(dict.fromkeys(L))


def main():
    csak = "ellenoriz" in sys.argv[1:]; T = terv(); uj, eltero, bajt = [], [], 0
    for e, m in T:
        a = open(os.path.join(W, e), "rb").read(); bajt += len(a); c = os.path.join(W, m)
        if os.path.exists(c) and open(c, "rb").read() == a: continue
        (eltero if os.path.exists(c) else uj).append(m)
        if not csak: os.makedirs(os.path.dirname(c), exist_ok=True); shutil.copyfile(os.path.join(W, e), c)
    print("%d másolat, %.1f MB; %s: %d hiányzott, %d eltért az eredetitől" % (len(T), bajt / 1e6, "ellenőrzés" if csak else "frissítve", len(uj), len(eltero)))
    for m in (uj + eltero)[: 400 if csak else 12]: print("  ", m)
    if csak and (uj or eltero): sys.exit(1)


if __name__ == "__main__": main()
