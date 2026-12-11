#!/usr/bin/env python3
"""A kezdőoldal claude.ai-előnézetének (https://claude.ai/artifact/WehAkHNWGr8toMUp1vQyPJ) összeállítása.

Használat (a repó gyökeréből):
    python3 -I forras/eszkozok/elonezet.py <az előnézet fájllistája.txt> <kimenet/index.html>

A fájllista: az előnézetben már meglévő fájlok útvonalai soronként (list_files kimenetéből).
Az előnézet legfeljebb 512 fájlt tarthat (most 511), ezért új fájl nem kerülhet bele:
  - a weboldal/uj/index.html-ben hivatkozott, de az előnézetben nem szereplő képek
    data: URI-ként beágyazódnak (csak a szó szerint kiírt útvonalak!);
  - a ../foglalas/zephyr-foglalo.js beágyazódik a lapba;
  - a ../virtualis-seta/ hivatkozások virtualis-seta/-ra változnak (az előnézetben a séta
    a kezdőoldal mellett van, nem eggyel feljebb).
Csak az index.html-t kell közzétenni (publish_files, a többi fájl marad).
"""
import base64, mimetypes, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
UJ = os.path.join(ROOT, "weboldal", "uj")

def main(lista, kimenet):
    art = set(x.strip() for x in open(lista, encoding="utf-8") if x.strip())
    s = open(os.path.join(UJ, "index.html"), encoding="utf-8").read()

    # 1. a foglaló beágyazása
    js_tag = re.search(r'<script src="\.\./foglalas/zephyr-foglalo\.js[^"]*"></script>', s)
    if js_tag:
        js = open(os.path.join(ROOT, "weboldal", "foglalas", "zephyr-foglalo.js"), encoding="utf-8").read()
        js = js.replace("</script", "<\\/script")
        s = s[:js_tag.start()] + "<script>\n" + js + "\n</script>" + s[js_tag.end():]

    # 2. a séta útvonala
    s = s.replace("../virtualis-seta/", "virtualis-seta/")

    # 3. hiányzó képek beágyazása
    beagyazva, hianyzik = [], []
    minta = re.compile(r'(?<![\w/.\-])((?:img|video)/[A-Za-z0-9_\-./]+\.(?:webp|jpg|jpeg|png|svg|gif))')
    for ut in sorted(set(minta.findall(s))):
        if ut in art:
            continue
        hely = os.path.join(UJ, ut)
        if not os.path.isfile(hely):
            hianyzik.append(ut); continue
        mime = mimetypes.guess_type(hely)[0] or "application/octet-stream"
        uri = "data:%s;base64,%s" % (mime, base64.b64encode(open(hely, "rb").read()).decode())
        s = re.sub(r'(?<![\w/.\-])' + re.escape(ut) + r'(?![\w.\-])', lambda m: uri, s)
        beagyazva.append(ut)

    os.makedirs(os.path.dirname(os.path.abspath(kimenet)), exist_ok=True)
    open(kimenet, "w", encoding="utf-8").write(s)
    print("beágyazott képek:", len(beagyazva))
    if hianyzik:
        print("NINCS MEG (nem ágyazható be):", ", ".join(hianyzik))
    print("méret:", os.path.getsize(kimenet), "bájt ->", kimenet)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
