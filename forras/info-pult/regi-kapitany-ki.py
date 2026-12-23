#!/usr/bin/env python3
"""2026-12-23 (Balázs: „Kerüljön ki”): a régi, rajzolt 2D kapitány végleges törlése a kezdőlapból (figura, séta, buborék, pergamentekercs).
A kérdés–válasz program megmarad, azt az Információs pult (weboldal/info-pult) használja. Egyszer fut: python3 -I regi-kapitany-ki.py <index.html>"""
import re, sys
P = sys.argv[1]; s = open(P, encoding="utf-8", newline="").read()
def ki(a, b, uj="", meddig=True):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70]); i = s.index(a); j = s.index(b, i + len(a)); s = s[:i] + uj + s[j + (len(b) if not meddig else 0):]
def cs(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
# HTML
ki('    <button type="button" class="zk-rud zk-rud-fel"', '  </div>\n  <button type="button" class="zk-tip"')
ki('  <button type="button" class="zk-tip"', '</aside>')
cs("<!-- ============ A KAPITÁNY – az oldalon járó kalóz, a bagoly mintájára (2026-12-17) – forrás: forras/kaloz-szekcio ============ -->", "<!-- ============ A KAPITÁNY kérdező lapja – az Információs pult vászna (weboldal/info-pult) használja; a régi rajzolt figura 2026-12-23-án törölve ============ -->")
# program
cs(', pir = $("zkPirate")', '')
cs('    clearTimeout(talkT); if (!o.mute) { pir.classList.add("zk-talk"); talkT = setTimeout(() => pir.classList.remove("zk-talk"), Math.min(6500, 900 + t.length * 34)); }\n', '')
cs('let talkT = 0, nopeI = 0', 'let nopeI = 0')
cs(' nyit(); if (cur >= 0 || !calm) mutat(); }', ' }')
cs('  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; let nopeI', '  let nopeI')
ki('  /* ================= FIGURA –', '  /* saját, piros görgetősáv a pergamenen', '  const panel = $("zkPanel");\n')
ki('  function panelHaza() {', '  /* az oldal nyelvváltása:')
cs(' tipZar();\n    ir("zkCim"', '\n    ir("zkCim"'); cs(' K.setAttribute("aria-label", z.cim);', ' $("kapitany").setAttribute("aria-label", z.cim);')
cs('for (const [id, t] of [["zkKat", z.cim], ["zkHivo", z.cim], ["zkZar", z.zar], ["zkEl", z.el]]) { $(id).setAttribute("aria-label", t); if (id !== "zkKat") $(id).title = t; }', '$("zkZar").setAttribute("aria-label", z.zar);')
ki('  /* a saját sarkába: kisétál', '  const HIVAS = {')
cs('const t = PULT[k] || PULT.en, e = (id) => document.getElementById(id); $("zkHivas")', '$("zkHivas")'); ki(' if (!e("zksCim")) return;', ' }\n  addEventListener("zephyr-lang", (e) => pultNyelv')
ki('  /* 2026-12-17 (Balázs): a nyitóképnél nem zavar', '})();\n</script><!--KALOZ:program:VEGE-->')
# stílus: a figura szabályai
a = s.index("<!--KALOZ:stilus:ELEJE-->"); b = s.index("<!--KALOZ:stilus:VEGE-->"); t = s[a:b]; KI = re.compile(r"\.(zk-(pirate|pb|shadow|labak|all|ulo|head|lid|hordo|tip|hivo|kat|el|rud|talk|ul|kesz|otthon|tekert)|zks-[a-z]+)(?![\w-])"); n = 0
def szab(m):
    global n
    sel = [x for x in m[1].split(",")]; marad = [x for x in sel if not KI.search(x)]
    if len(marad) == len(sel): return m[0]
    n += 1; return (",".join(marad).strip() + " {" + m[2] + "}") if marad else ""
t = re.sub(r"(?<=[}\n;{])\s*([^{}@/;]+?)\s*\{([^{}]*)\}", lambda m: (lambda r: r if r == m[0] else (m[0][:len(m[0]) - len(m[0].lstrip())] + r))(szab(m)), t); s = s[:a] + t + s[b:]
open(P, "w", encoding="utf-8", newline="").write(s); print("stílusszabály módosítva:", n, "méret:", len(s))
