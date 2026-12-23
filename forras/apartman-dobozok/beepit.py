#!/usr/bin/env python3
"""Az apartmankártyák helyére a „Nézz körül nálunk” mintájú dobozok + a kalóz csak az Információs pultnál (a 5522f35 állapotra). A repó gyökeréből: python3 -I forras/apartman-dobozok/beepit.py"""
import re, os
p = 'weboldal/uj/index.html'; K = 'forras/apartman-dobozok/'; s = open(p, encoding='utf-8', newline='').read(); ol = lambda f: open(K + f, encoding='utf-8').read()
L = s.split('\n'); vege = next(i for i, x in enumerate(L) if x == '</style>' and i > 1500)
gomb = [x for x in L if x.startswith(('/* a ChatGPT-vel rajzolt gombok', '.apt-g ', '.apt-g::', '.g-foglalas'))]; ado = [x for x in L if x.startswith('.apts-ado')]
i0 = next(i for i, x in enumerate(L) if 'nagy apartmankártyák – ugyanaz a stílus' in x); L[i0:vege] = (ol('stilus.css').rstrip() + '\n' + '\n'.join(gomb + ado) + '\n' + ol('kisebb.css').rstrip()).split('\n')
# a régi kártyák szabályai (sima fehér kártya, sarokgömb) törölve
ki, benn = [], False
for i, x in enumerate(L):
    if i < i0:
        if x.startswith('.apt-orb-gl {') or x.startswith('.apt-orb { position'): benn = True
        if benn:
            if x.rstrip().endswith('}'): benn = False
            continue
        if re.match(r'\.apts? |\.apt[:.-]|\.apts \{|@keyframes apt(Orb|Kor)', x) or 'sarokban' in x and '.apt' in x or x.startswith('/* 360°-os üveggömb az apartmankártyákon') or '.apt-orb' in x or 'a „Képek” gomb ugyanolyan kidolgozott' in x or '@keyframes flagWave' in x: continue
    ki.append(x)
ki = [x.replace('#14437f', 'var(--s1, #14437f)').replace('#0a2a55', 'var(--s2, #0a2a55)') if x.startswith(('.nz-ny', '.nz-ut')) else x for x in ki]   # az apartmanok saját színe a közös elemeken is
s = '\n'.join(ki)
a = s.index('  /* forgó 360°-os üveggömb az apartmanképek jobb felső sarkában'); b = s.index('\n', s.index('const APT_ORB', a)) + 1; s = s[:a] + s[b:]
s = re.sub(r'  const KORK = [^\n]*\n', '', s)
a = s.index('  const leltar = (id)'); b = s.index('  /* ---------------------------------------------------------------- szolgáltatások */')
js = ol('dobozok.js'); k = sorted(set(re.findall(r'"((?:korvett|dingi|fregatt|kaloz|schooner|fedett|emeleti)-[a-z0-9]+)"', js)))
s = s[:a] + js.replace('@@GOMBK@@', ', '.join(f'"{x}": "img/gomb360/{x}.webp"' for x in k)).rstrip() + '\n\n' + s[b:]
# a kalóz: nem járkál az oldalon, csak a saját helyén, az Információs pultnál látható
a = s.index('  async function jojjon()'); b = s.index('\n', a); s = s[:a] + '  /* 2026-12-23 (Balázs): egyelőre nem járkál végig az oldalon, csak a saját helyén, az Információs pultnál látható */\n  async function jojjon() {}' + s[b:]
# 2026-12-23: a felszerelési jegyzék saját oldalra költözött (weboldal/felszereles/)
r = '"../virtualis-seta/?honnan=kezdolap#leltar"'; assert s.count(r) == 1; s = s.replace(r, '"../felszereles/"')
import hashlib   # a közös foglaló program új változatának jele
v = hashlib.md5(open('weboldal/foglalas/zephyr-foglalo.js', 'rb').read()).hexdigest()[:10]; s = re.sub(r'(zephyr-foglalo\.js\?v=)[0-9a-f]+', lambda m: m.group(1) + v, s)
open(p, 'w', encoding='utf-8', newline='').write(s)
