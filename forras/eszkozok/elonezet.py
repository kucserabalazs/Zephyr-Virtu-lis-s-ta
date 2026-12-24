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

def kozos_ut(s):
    """2026-12-24 óta minden oldalrész a saját másolataiból dolgozik (sajat_masolatok.py). Az előnézet 512 fájlos korlátjába a másolatok
    nem férnek be, ezért itt – csak az előnézetben – visszaállnak az eredeti képek útjára."""
    for a, b in (('IMG = "img/korkep/"', 'IMG = "../virtualis-seta/img/"'), ('KORKEP = "korkep/"', 'KORKEP = "../virtualis-seta/img/"'), ("url(betu/", "url(../uj/fonts/"),
                 ('const bkImg = () => ZFD + "kep/korkep/";', 'const bkImg = () => (location.pathname.indexOf("/virtualis-seta") >= 0 ? "img/" : "../virtualis-seta/img/");'),
                 ('ZFD + "kep/galeria/" + BK_PIC', '(location.pathname.indexOf("/virtualis-seta") >= 0 ? "../img/galeria/" : "img/galeria/") + BK_PIC')): s = s.replace(a, b)
    return s

def foglalo(ut):
    """A közös foglaló program az előnézethez: beágyazva, a fizetőfelület képeivel együtt. ut: "" = kezdőoldal, "../" = séta."""
    js = kozos_ut(open(os.path.join(ROOT, "weboldal", "foglalas", "zephyr-foglalo.js"), encoding="utf-8").read())
    # a fizetőfelület képei (uj/img/fizetes) nem férnek be külön fájlként: a program egy beágyazott képtárból veszi őket
    if "${FZ}" in js:
        K = os.path.join(UJ, "img", "fizetes"); kt = {f[:-5]: "data:image/webp;base64," + base64.b64encode(open(os.path.join(K, f), "rb").read()).decode() for f in sorted(os.listdir(K)) if f.endswith(".webp")}
        js, n = re.subn(r'\n  const FZ = [^\n]*', lambda m: '\n  const FZ = "' + ut + 'img/fizetes/";', js, count=1); assert n == 1, "fizetési képek"
        js = "(() => { const K = " + json.dumps(kt) + ", cs = (t) => typeof t === 'string' && t.includes('img/fizetes/') ? t.replace(/(?:\\.\\.\\/)?img\\/fizetes\\/([a-z0-9-]+)\\.webp/g, (m, k) => K[k] || m) : t; for (const [P, n] of [[Element.prototype, 'innerHTML'], [HTMLImageElement.prototype, 'src']]) { const d = Object.getOwnPropertyDescriptor(P, n); Object.defineProperty(P, n, Object.assign({}, d, { set(v) { d.set.call(this, cs(v)); } })); } })();\n" + js
    # a foglaló saját képei és talpas címbetűje (foglalas/kep, foglalas/betu, 2026-12-23) szintén beágyazva
    if "const zfdF = " in js:
        F = os.path.join(ROOT, "weboldal", "foglalas"); kt = {}
        for d, m in (("kep", "image/webp"), ("betu", "font/woff2")):
            for f in sorted(os.listdir(os.path.join(F, d))):
                if f.endswith((".webp", ".woff2")): kt[d + "/" + f] = "data:" + m + ";base64," + base64.b64encode(open(os.path.join(F, d, f), "rb").read()).decode()
        js, n = re.subn(r"\n  const zfdF = [^\n]*", lambda m: "\n  const zfdF = (n) => (" + json.dumps(kt) + ")[n] || n;", js, count=1); assert n == 1, "a foglaló képei"
    # a címkitöltés adatai (irányítószám, település, a 6 nagyváros utcái, 2026-12-23): az élesben a szerver adja (api/index.php?r=irsz), az előnézet mögött nincs szerver
    if "function cimGet(f) {" in js:
        A = os.path.join(ROOT, "weboldal", "virtualis-seta", "api", "irsz")
        kt = {k: open(os.path.join(A, f + ".json"), encoding="utf-8").read() for k, f in [("t", "telepulesek")] + [(v, "utcak-" + v) for v in ("budapest", "debrecen", "gyor", "miskolc", "pecs", "szeged")]}
        js, n = re.subn(r'\n    const u = apiUrl\("/irsz\?f=" \+ f\);', lambda m: '\n    if (IRSZ_MINTA[f]) return Promise.resolve(JSON.parse(IRSZ_MINTA[f]));' + m.group(0), js, count=1); assert n == 1, "címlista"
        js = "const IRSZ_MINTA = " + json.dumps(kt, ensure_ascii=False) + ";\n" + js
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

def felszereles(kimenet, art):
    """2026-12-23: az apartmankalauz az előnézethez – egyetlen fájl. A képek (kisebbre véve) a KEPEK táblában vannak, és betöltéskor
    blob-címet kapnak; az oldal kódja változatlan, csak a képcímeket cseréli át egy kis átirányító. Az élesben erre nincs szükség."""
    import io
    from PIL import Image
    G = os.path.join(ROOT, "weboldal", "felszereles"); W = os.path.join(ROOT, "weboldal"); kt = {}
    SAJAT = ("tajak", "kartya", "latnivalo", "szolg", "galeria")   # a kezdőoldal képeinek saját másolatai
    olv = lambda f: re.sub(r"(?<![\w/.-])img/(%s)/" % "|".join(SAJAT), r"../uj/img/\1/", kozos_ut(open(os.path.join(G, f), encoding="utf-8").read()))
    def kep(ut, hely, meret=None, q=76):
        k = Image.open(hely); k = k.convert("RGBA" if k.mode in ("RGBA", "LA", "P") else "RGB")
        if meret: k.thumbnail(meret)
        b = io.BytesIO(); k.save(b, "WEBP", quality=q); kt[ut] = base64.b64encode(b.getvalue()).decode()
    for d, _, fk in os.walk(os.path.join(G, "img")):
        if os.path.basename(d) in SAJAT: continue
        for f in sorted(fk): kep(os.path.relpath(os.path.join(d, f), G).replace(os.sep, "/"), os.path.join(d, f), (640, 640), 74)
    js, css = olv("kalauz.js"), olv("kalauz.css")
    kell = set(re.findall(r'\.\./uj/(img/tajak/[\w-]+\.webp)', css))
    for a in re.findall(r'^    (\w+): \{\n      szam:', olv("adatok.js"), re.M): kell |= {"img/kartya/hajo-%s.webp" % a, "img/tajak/taj-%s.webp" % a, "img/tajak/mob-%s.webp" % a}
    kell |= {"img/latnivalo/%s.jpg" % x for x in re.findall(r'foto: "([\w-]+)", hely', olv("adatok.js"))} | {"img/szolg/%s-k.jpg" % x for x in re.findall(r'\.\./uj/img/szolg/([\w-]+)"', olv("adatok.js"))}
    for u in sorted(kell):
        if u not in art: kep("../uj/" + u, os.path.join(UJ, u), (960, 960), 74)
    for n in re.findall(r'^  "([\w-]+)": \{ nezet', olv("jelek.js"), re.M):
        for v in ("-t.jpg", ".jpg"):
            u = "virtualis-seta/img/" + n + v
            if u not in art: kep("../" + u, os.path.join(W, u), (3072, 1536), 62)
    s = olv("index.html"); a = s.index("<script>\n/* a fájlok 10 percenként"); e = s.index("</script>\n", a) + 10
    css = re.sub(r"url\(\.\./uj/fonts/", "url(../fonts/", css)
    iranyito = """<script>
/* csak az előnézetben: a beágyazott képek kiosztása */
window.ZEPHYR_I18N_BASE = "../nyelv/"; window.KALAUZ_MINTA = { halozat: "Zephyr-{apt}", jelszo: "minta-jelszo-2026" }; window.KALAUZ_ELO_MINTA = { viz: 24.6, lev: 29, szel: 14, irany: 310, vihar: 0 };
(() => {
  const K = %s, C = {}, cim = (p) => C[p] || (C[p] = URL.createObjectURL(new Blob([Uint8Array.from(atob(K[p]), (c) => c.charCodeAt(0))], { type: "image/webp" })));
  const at = (h) => String(h).replace(/(?:\\.\\.\\/(?:uj|virtualis-seta)\\/)?img\\/[\\w\\/.-]+\\.(?:webp|jpg|png)/g, (p) => K[p] ? cim(p) : p.replace("../uj/img/", "../img/"));
  for (const n of ["innerHTML", "outerHTML"]) { const d = Object.getOwnPropertyDescriptor(Element.prototype, n); Object.defineProperty(Element.prototype, n, Object.assign({}, d, { set(v) { d.set.call(this, at(v)); } })); }
  const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src"); Object.defineProperty(HTMLImageElement.prototype, "src", Object.assign({}, d, { set(v) { d.set.call(this, at(v)); } }));
  const b = CSSStyleDeclaration.prototype, o = Object.getOwnPropertyDescriptor(b, "backgroundImage"); if (o && o.set) Object.defineProperty(b, "backgroundImage", Object.assign({}, o, { set(v) { o.set.call(this, at(v)); } }));
  const st = document.createElement("style"); st.textContent = at(%s); document.head.appendChild(st);
  addEventListener("DOMContentLoaded", () => document.querySelectorAll("img[src^='img/']").forEach((i) => { i.src = i.getAttribute("src"); }));
})();
</script>
""" % (json.dumps(kt), json.dumps(css).replace("</", "<\\/"))
    s = s[:a] + iranyito + s[e:]
    for x, y in (('HONLAP = "../uj/"', 'HONLAP = "../index.html"'), ('SETA = "../virtualis-seta/"', 'SETA = "../virtualis-seta/index.html"')):
        assert js.count(x) == 1, x; js = js.replace(x, y)
    a = s.index('<script>\n["nyelv.js"'); e = s.index("</script>\n", a) + 10
    be = "".join("<script>\n" + (js if f == "kalauz.js" else olv(f)).replace("</script", "<\\/script") + "\n</script>\n" for f in ("nyelv.js", "adatok.js", "jelek.js", "terkep.js", "wifi.js", "kalauz.js"))
    be = be.replace("../Zephyr%20Apartman%20Kell%C3%A9kek/hazirend.pdf", "https://www.balatoni-udules.hu/Zephyr%20Apartman%20Kell%C3%A9kek/hazirend.pdf")
    s = s[:a] + be + s[e:]; s = s.replace('href="../uj/"', 'href="../index.html"')
    os.makedirs(os.path.dirname(kimenet), exist_ok=True); open(kimenet, "w", encoding="utf-8").write(s); print("apartmankalauz:", len(s), "bájt,", len(kt), "beágyazott kép")

def main(lista, kimenet):
    art = set(x.strip() for x in open(lista, encoding="utf-8") if x.strip())
    s = kozos_ut(open(os.path.join(UJ, "index.html"), encoding="utf-8").read())
    s = s.replace("img/jatekok/", "../stegjatekok/img/jatekok/")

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
    felszereles(os.path.join(os.path.dirname(os.path.abspath(sys.argv[2])), "felszereles", "index.html"), set(x.strip() for x in open(sys.argv[1], encoding="utf-8") if x.strip()))
