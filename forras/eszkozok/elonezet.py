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
import base64, json, mimetypes, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
UJ = os.path.join(ROOT, "weboldal", "uj")

def foglalo(ut):
    """A közös foglaló program az előnézethez: beágyazva, a fizetőfelület képeivel együtt. ut: "" = kezdőoldal, "../" = séta."""
    js = open(os.path.join(ROOT, "weboldal", "foglalas", "zephyr-foglalo.js"), encoding="utf-8").read()
    # a fizetőfelület képei (uj/img/fizetes) nem férnek be külön fájlként: a program egy beágyazott képtárból veszi őket
    if "${FZ}" in js:
        K = os.path.join(UJ, "img", "fizetes"); kt = {f[:-5]: "data:image/webp;base64," + base64.b64encode(open(os.path.join(K, f), "rb").read()).decode() for f in sorted(os.listdir(K)) if f.endswith(".webp")}
        js, n = re.subn(r'\n  const FZ = [^\n]*', lambda m: '\n  const FZ = "' + ut + 'img/fizetes/";', js, count=1); assert n == 1, "fizetési képek"
        js = "(() => { const K = " + json.dumps(kt) + ", cs = (t) => typeof t === 'string' && t.includes('img/fizetes/') ? t.replace(/(?:\\.\\.\\/)?img\\/fizetes\\/([a-z0-9-]+)\\.webp/g, (m, k) => K[k] || m) : t; for (const [P, n] of [[Element.prototype, 'innerHTML'], [HTMLImageElement.prototype, 'src']]) { const d = Object.getOwnPropertyDescriptor(P, n); Object.defineProperty(P, n, Object.assign({}, d, { set(v) { d.set.call(this, cs(v)); } })); } })();\n" + js
    js = js.replace("</script", "<\\/script")
    return js

def seta(kimenet):
    """A séta lapja az előnézethez (virtualis-seta/index.html): beágyazott foglaló, a kezdőoldal a ../index.html."""
    s = open(os.path.join(ROOT, "weboldal", "virtualis-seta", "index.html"), encoding="utf-8").read()
    s, n = re.subn(r'<script src="\.\./foglalas/zephyr-foglalo\.js[^"]*"></script>', lambda m: "<script>\n" + foglalo("../") + "\n</script>", s); assert n == 1
    assert s.count('"../uj/"') == 3, s.count('"../uj/"'); s = s.replace('"../uj/"', '"../index.html"')
    os.makedirs(os.path.dirname(kimenet), exist_ok=True); open(kimenet, "w", encoding="utf-8").write(s); print("séta:", len(s))

def main(lista, kimenet):
    art = set(x.strip() for x in open(lista, encoding="utf-8") if x.strip())
    s = open(os.path.join(UJ, "index.html"), encoding="utf-8").read()

    # 1. a foglaló beágyazása
    js_tag = re.search(r'<script src="\.\./foglalas/zephyr-foglalo\.js[^"]*"></script>', s)
    if js_tag:
        js = foglalo("")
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
    main(sys.argv[1], sys.argv[2]); seta(os.path.join(os.path.dirname(os.path.abspath(sys.argv[2])), "virtualis-seta", "index.html"))
