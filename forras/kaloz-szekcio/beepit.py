#!/usr/bin/env python3
"""A kalóz-szekció beépítése a weboldal/uj/index.html-be (újrafuttatható). Használat a repó gyökeréből: python3 -I forras/kaloz-szekcio/beepit.py"""
import glob, hashlib, os, re
H = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(H, "..", "..", "weboldal", "uj", "index.html")
rd = lambda n: open(os.path.join(H, n), encoding="utf-8").read().strip()
s = open(P, encoding="utf-8", newline="").read()
V = hashlib.md5(b"".join(open(f, "rb").read() for f in sorted(glob.glob(os.path.join(H, "..", "..", "weboldal", "nyelv", "kaloz-*.json"))))).hexdigest()[:8]   # ha a nyelvi csomag változik, a böngésző újat tölt
for n in ("stilus", "szekcio", "program", "sarok"):   # a korábbi beépítés kivétele
    s = re.sub(r"\n?(?:<!--|/\*)KALOZ:%s:ELEJE(?:-->|\*/).*?(?:<!--|/\*)KALOZ:%s:VEGE(?:-->|\*/)" % (n, n), "", s, flags=re.S)
j = s.index("<!-- ============ LÁTNIVALÓK ============ -->"); s = s[:j] + "<!--KALOZ:sarok:ELEJE-->\n" + rd("sarok.html") + "\n<!--KALOZ:sarok:VEGE-->\n" + s[j:]   # 2026-12-18: Információs pult a programajánló alatt
i = s.index("</main>") + 7; s = s[:i].rstrip("\n") + "\n<!--KALOZ:szekcio:ELEJE-->\n" + rd("szekcio.html") + "\n<!--KALOZ:szekcio:VEGE-->\n" + s[i:]
h = s.index("<!--KALOZ:szekcio:ELEJE-->"); s = s[:h] + "<!--KALOZ:stilus:ELEJE--><style>\n" + rd("stilus.css") + "\n</style><!--KALOZ:stilus:VEGE-->\n" + s[h:]
b = s.rindex("<script>/* zászlós nyelvválasztó"); s = s[:b].rstrip("\n") + "\n<!--KALOZ:program:ELEJE--><script>\n" + "\n".join([rd("agy.js")] + [rd("nyelvek/" + n) for n in sorted(os.listdir(os.path.join(H, "nyelvek"))) if n.endswith(".js")] + [rd("elsosegely.js"), rd("tudas.js"), rd("elo.js"), rd("program.js").replace("@KALOZ_V@", V)]) + "\n</script><!--KALOZ:program:VEGE-->\n" + s[b:]
open(P, "w", encoding="utf-8", newline="").write(s); print("kész", len(s))
