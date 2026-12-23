#!/usr/bin/env python3
"""A kezdőoldal claude.ai-előnézetének (https://claude.ai/artifact/WehAkHNWGr8toMUp1vQyPJ) összeállítása.

Használat (a repó gyökeréből):
    python3 -I forras/eszkozok/elonezet.py <az előnézet fájllistája.txt> <kimenet/index.html>

A fájllista: az előnézetben már meglévő fájlok útvonalai soronként (list_files kimenetéből).
Az előnézet legfeljebb 512 fájlt tarthat (2026-12-18 óta 512: a virtualis-seta/stegjatekok.html volt az utolsó hely), ezért új fájl nem kerülhet bele:
  - a weboldal/uj/index.html-ben hivatkozott, de az előnézetben nem szereplő képek
    data: URI-ként beágyazódnak (csak a szó szerint kiírt útvonalak!);
  - a ../foglalas/zephyr-foglalo.js beágyazódik a lapba;
  - a ../virtualis-seta/ hivatkozások virtualis-seta/-ra változnak (az előnézetben a séta
    a kezdőoldal mellett van, nem eggyel feljebb).
Közzétenni: index.html, virtualis-seta/index.html és stegjatekok/index.html (publish_files, a többi fájl marad).
2026-12-19: a stégjátékok saját mappába költöztek (weboldal/stegjatekok/); az előnézetben a régi virtualis-seta/stegjatekok.html helyére
lép a stegjatekok/index.html (remove + új fájl, így a fájlszám nem nő).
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
    assert s.count('"../uj/"') == 2, s.count('"../uj/"'); s = s.replace('"../uj/"', '"../index.html"')
    s = s.replace('"../felszereles/#"', '"../felszereles/index.html#"').replace('location.replace("../felszereles/" +', 'location.replace("../felszereles/index.html" +')
    os.makedirs(os.path.dirname(kimenet), exist_ok=True); open(kimenet, "w", encoding="utf-8").write(s); print("séta:", len(s))

def jatekok(kimenet):
    """2026-12-18: a stégjátékok külön oldala az előnézethez (virtualis-seta/stegjatekok.html) – a játékok már nem a sétában vannak.
    Az előnézet 512 fájlos korlátja miatt ez az egyetlen új fájl; a képei és hangjai beágyazva."""
    G = os.path.join(ROOT, "weboldal", "stegjatekok")
    s = open(os.path.join(G, "index.html"), encoding="utf-8").read()
    # 2026-12-19: a regatta háttere, a mahjong képei és a kis logó az előnézetben a 3D bejárás mappájában vannak meg (új fájl nem fér be)
    for k in ("steg.jpg", "mahjong-balaton.webp", "mahjong-kezdokep.webp", "mahjong-kezdokep-mobil.webp", "zephyr-logo-s.png"):
        n0 = s.count('"img/' + k); s = s.replace('"img/' + k, '"../virtualis-seta/img/' + k)
    s, n = re.subn(r"`img/\$\{", "`../virtualis-seta/img/${", s); assert n == 1, "regatta háttér"
    s = s.replace("<head>", "<head>\n<script>window.ZEPHYR_I18N_BASE = '../nyelv/';</script>", 1)
    # a stégjáték-választó képei (img/jatekok/) nem férnek be külön fájlként az előnézetbe: beágyazva
    J = os.path.join(G, "img", "jatekok")
    kt = {f[:-5]: "data:image/webp;base64," + base64.b64encode(open(os.path.join(J, f), "rb").read()).decode() for f in sorted(os.listdir(J)) if f.endswith(".webp")}
    s = re.sub(r'img/jatekok/([a-z0-9_]+)\.webp', lambda m: kt.get(m.group(1), m.group(0)), s)
    s, n = re.subn(r'src="img/jatekok/\$\{q\.id\}\.webp"', 'src="${(window.ZS_IMG || {})[q.id] || ""}"', s); assert n == 1, "játékkártya képe"
    s = s.replace("<head>", "<head>\n<script>window.ZS_IMG = " + json.dumps(kt) + ";</script>", 1)
    # 2026-12-18: a Pizza a kacsáknak képei és hangjai (img/pizza, snd/pz) sem férnek be külön fájlként: beágyazva (window.ZPV), a játék a pzSrc()-n át veszi őket
    V = G; zpv = {}
    for d, mime in (("img/pizza", None), ("snd/pz", "audio/mpeg"), ("img/regatta", "image/webp")):   # 2026-12-19: az új regatta képei is beágyazva
        for f in sorted(os.listdir(os.path.join(V, d))):
            p = os.path.join(V, d, f); m = mime or mimetypes.guess_type(p)[0] or "application/octet-stream"
            zpv[d + "/" + f] = "data:%s;base64,%s" % (m, base64.b64encode(open(p, "rb").read()).decode())
    lg = os.path.join(V, "img", "zephyr-logo-feher.png"); s = s.replace("img/zephyr-logo-feher.png", "data:image/png;base64," + base64.b64encode(open(lg, "rb").read()).decode())
    s = s.replace("<head>", "<head>\n<script>window.ZPV = " + json.dumps(zpv) + ";</script>", 1)
    # 2026-12-19: az új regatta külön fájlja (regatta.js) az előnézetben beágyazva (új fájl nem fér be)
    rj = open(os.path.join(G, "regatta.js"), encoding="utf-8").read()
    s, n = re.subn(r'<script src="regatta\.js[^"]*"></script>', lambda m: "<script>\n" + rj.replace("</script", "<\\/script") + "\n</script>", s); assert n == 1, "regatta.js"
    open(kimenet, "w", encoding="utf-8").write(s); print("stégjátékok:", len(s))

def felszereles(kimenet):
    """2026-12-23: a felszerelési jegyzék önálló oldala az előnézethez – egyetlen fájl: az adatok, a rajzok és (kisebbre vett) képek beágyazva."""
    import io
    from PIL import Image
    G = os.path.join(ROOT, "weboldal", "felszereles"); s = open(os.path.join(G, "index.html"), encoding="utf-8").read(); kt = {}
    for f in sorted(os.listdir(os.path.join(G, "img"))):
        k = Image.open(os.path.join(G, "img", f)); k = k.convert("RGBA" if k.mode in ("RGBA", "LA", "P") else "RGB"); k.thumbnail((660, 660)); b = io.BytesIO(); k.save(b, "WEBP", quality=76)
        kt["img/" + f] = "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()
    a = s.index("<script>\n/* a két adatfájl"); e = s.index("</script>\n", a) + 10
    s = s[:a] + "".join("<script>\n" + open(os.path.join(G, f), encoding="utf-8").read().replace("</script", "<\\/script") + "</script>\n" for f in ("adatok.js", "rajzok.js")) + s[e:]
    for x, y in (('HONLAP = "../uj/"', 'HONLAP = "../index.html"'), ('SETA = "../virtualis-seta/"', 'SETA = "../virtualis-seta/index.html"'), ('url("img/hatter-${id}.webp")', 'url("${KT[`img/hatter-${id}.webp`]}")'),
                 ('src="img/hajo-${id}.webp"', 'src="${KT[`img/hajo-${id}.webp`]}"'), ('src="img/zephyr-logo-s.png"', 'src="${KT["img/zephyr-logo-s.png"]}"'), ("? `img/${E.foto}-${g}.jpg`", "? KT[`img/${E.foto}-${g}.jpg`]")):
        assert s.count(x) == 1, x; s = s.replace(x, y)
    s = s.replace("url(../uj/fonts/", "url(../fonts/")
    s = s.replace("<head>", "<head>\n<script>window.ZEPHYR_I18N_BASE = '../nyelv/'; const KT = " + json.dumps(kt) + ";</script>", 1)
    os.makedirs(os.path.dirname(kimenet), exist_ok=True); open(kimenet, "w", encoding="utf-8").write(s); print("felszerelési jegyzék:", len(s))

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

    s = s.replace("../felszereles/index.html", "felszereles/index.html").replace("../felszereles/", "felszereles/")   # 2026-12-23: a jegyzék saját oldala
    s = s.replace('"felszereles/"]', '"felszereles/index.html"]')
    # 2b. 2026-12-18: a Stégjátékok szakasz képei (virtualis-seta/img/jatekok) beágyazva; a nyerőautomata-dísz a window.ZS_IMG-ből veszi a jeleit
    s = s.replace("../stegjatekok/", "stegjatekok/")   # 2026-12-19: a játékok saját mappája
    J = os.path.join(ROOT, "weboldal", "stegjatekok", "img", "jatekok")
    kt = {f[:-5]: "data:image/webp;base64," + base64.b64encode(open(os.path.join(J, f), "rb").read()).decode() for f in sorted(os.listdir(J)) if f.endswith(".webp")}
    s = re.sub(r'stegjatekok/img/jatekok/([a-z0-9_]+)\.webp', lambda m: kt.get(m.group(1), m.group(0)), s)
    s = s.replace("<head>", "<head>\n<script>window.ZS_IMG = " + json.dumps({k: v for k, v in kt.items() if k.startswith("nyero_")}) + ";</script>", 1)

    # 2c. 2026-12-22: az előnézetben nem szereplő betűkészletek beágyazva
    s = re.sub(r"url\((fonts/[a-z0-9-]+\.woff2)\)", lambda m: m.group(0) if m.group(1) in art else "url(data:font/woff2;base64,%s)" % base64.b64encode(open(os.path.join(UJ, m.group(1)), "rb").read()).decode(), s)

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
    D = os.path.join(os.path.dirname(os.path.abspath(sys.argv[2])), "virtualis-seta")
    main(sys.argv[1], sys.argv[2]); seta(os.path.join(D, "index.html")); G = os.path.join(os.path.dirname(os.path.abspath(sys.argv[2])), "stegjatekok"); os.makedirs(G, exist_ok=True); jatekok(os.path.join(G, "index.html"))
    felszereles(os.path.join(os.path.dirname(os.path.abspath(sys.argv[2])), "felszereles", "index.html"))
