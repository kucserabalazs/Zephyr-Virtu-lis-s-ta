#!/usr/bin/env python3
"""2026-12-23 (Balázs): a „Minden apartmanban” felszereltség a kártyákra kerül, érmékkel; az alsó lista kikerül. python3 -I felszereltseg.py [ermek.png]"""
import re, sys
import numpy as np
if len(sys.argv) > 1:
    from PIL import Image
    a = np.array(Image.open(sys.argv[1]).convert("RGBA"))
    for n, x, y in (("konyha", 252, 250), ("kave", 767, 250), ("tv", 1279, 250), ("wifi", 252, 763), ("fuzet", 767, 763), ("baba", 1279, 763)):
        k = a[y - 240:y + 240, x - 240:x + 240].copy(); r = np.hypot(*np.mgrid[-239.5:240, -239.5:240]); k[..., 3] = np.clip(236.5 - r, 0, 1) * 255
        Image.fromarray(k).resize((132, 132), Image.LANCZOS).save(f"weboldal/uj/img/kartya/erem-{n}.webp", quality=88, alpha_quality=92, method=6)
p = "weboldal/uj/index.html"; s = open(p, encoding="utf-8", newline="").read()
i = s.index('    <div class="amen" aria-label="Minden apartmanban">'); j = s.index("    </div>\n", i) + 11; s = s[:i] + s[j:]
s = re.sub(r"(?m)^\.amen[ .:][^\n]*\n|^\.am-(pot|mw|tv|wifi|book|baby)[^\n]*\n", "", s); s = s.replace(".compass-wm, .amen svg, .svc-ico", ".compass-wm, .svc-ico")
for k in ("amLed", "amTv", "amWifi", "amPg", "amRk"):
    if len(re.findall(k, s)) == 1: s = re.sub(r"(?m)@keyframes %s \{(?:[^{}]*\{[^{}]*\})*[^{}]*\}\n?" % k, "", s)
a = '      ${!a.off && APT_ORB[a.id] ? `<a class="apt-kor"'; assert s.count(a) == 1
s = s.replace(a, '      <div class="apt-minden"><h4>Minden apartmanban</h4><ul>${MINDEN}</ul></div>\n' + a)
b = "  const HAJOK = {"; assert s.count(b) == 1
s = s.replace(b, '  const MINDEN = [' + ", ".join('["img/kartya/erem-%s.webp", "%s"]' % x for x in (("konyha", "felszerelt konyha"), ("kave", "mikró, kávéfőző, vízforraló"), ("tv", "TV, 102 csatorna"), ("wifi", "Wi-Fi"), ("fuzet", "tájékoztató füzet"), ("baba", "babafelszerelés kérésre"))) + '].map(([k, t]) => `<li><img src="${k}" alt="" width="132" height="132" loading="lazy"><span>${t}</span></li>`).join("");\n' + b)
css = '''/* minden apartmanban megtalálható felszereltség – külön sor a kártyán */
.apt-minden { grid-column: 1 / -1; position: relative; padding: 17px 26px 22px; color: #0b2347; background: linear-gradient(180deg, rgba(255,250,240,.35), rgba(243,226,188,.55)), #f6eedd url("img/nezz/papir.webp") 50% 50% / cover no-repeat; box-shadow: inset 0 2px 0 #d4a13a, inset 0 -2px 0 #d4a13a; }
.apt-minden h4 { display: flex; align-items: center; gap: 18px; margin: 0 0 14px; font: 900 25px/1 var(--display); text-transform: uppercase; letter-spacing: .04em; text-align: center; } .apt-minden h4::before, .apt-minden h4::after { content: ""; flex: 1; height: 2px; background: linear-gradient(90deg, transparent, #c9973a); } .apt-minden h4::after { transform: scaleX(-1); }
.apt-minden ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, .96fr) minmax(0, 1.36fr) minmax(0, .92fr) minmax(0, .72fr) minmax(0, 1.04fr) minmax(0, 1.26fr); gap: 12px; } .apt-minden li { display: flex; align-items: center; gap: 11px; min-width: 0; font: 800 16px/1.2 var(--body); } .apt-minden img { flex: none; width: 66px; height: 66px; filter: drop-shadow(0 4px 5px rgba(20,32,42,.32)); } .apt-minden span { display: block; min-width: 0; hyphens: auto; } .apt-minden span::first-letter { text-transform: uppercase; }
@media (max-width: 1180px) { .apt-minden ul { grid-template-columns: repeat(3, minmax(0, 1fr)); } .apt-minden li { font-size: 17px; } }
@media (max-width: 700px) { .apt-minden { padding: 18px 16px 20px; } .apt-minden h4 { font-size: 23px; gap: 12px; } .apt-minden ul { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 13px 6px; } .apt-minden li { gap: 7px; font-size: 15px; } .apt-minden img { width: 46px; height: 46px; } }
@media (max-width: 374px) { .apt-minden li { font-size: 14px; gap: 5px; } .apt-minden img { width: 40px; height: 40px; } }
'''
m = s.index("/* élő 360°-os sáv"); s = s[:m] + css + s[m:]
open(p, "w", encoding="utf-8", newline="").write(s); print("ok", len(re.findall(r"\bamen\b|am-pot", s)))
