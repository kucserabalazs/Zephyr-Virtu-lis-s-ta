"""A weboldal vilag.js-ének összeállítása (2026-12-18, Balázs kérésére).
A weboldalon a 3D-világból már csak a HÁZ MAKETTJE fut (a VR-játékok 2026-12-16-án lekerültek), ezért a weboldalra
csak a makett moduljai kerülnek. A teljes VR-forrás (forras/vilag/*.js) érintetlen marad a VR-projekthez.
Futtatás a tároló gyökeréből:  python3 forras/tools/vilag_web.py   (utána: python3 forras/tools/foglalo_verzio.py)"""
import os, re, hashlib
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = os.path.join(R, 'forras', 'vilag')
MODULOK = ['01-mag.js', '02-kornyezet.js', '03-hajo.js', '04-regatta.js', '05-vitorlazas.js',
           '06-makett.js', '06b-makett-haz.js', '06c-makett-vilag.js', '06d-makett-boja.js',
           '06f-makett-sziget.js', '06g-balaton-part.js', '07-vezerlo.js']
# a kihagyott modulokra mutató hivatkozások törlése (csak a weboldal példányában)
CSERE = {
    '07-vezerlo.js': [
        ('    if (v && W.kind === "race" && VRR.replay) return;\n', ''),
        ('W.spec = kind === "harbor" ? buildHarbor() : kind === "race" ? buildVRace() : kind === "coaster" || kind === "table" ? buildCoaster() : kind === "chess" ? lodBuild(buildChess) : kind === "sail" ? buildSail() : buildMaquette();',
         'W.spec = buildMaquette();'),
        ('    try { uiCloseAll(); } catch (e) {}\n', ''),
    ],
    '04-regatta.js': [(' try { vrBake(g); } catch (e) {}', '')],
    '05-vitorlazas.js': [(' try { vrBake(boat); } catch (e) {}', ''), (' try { vrBake(g); } catch (e) {}', '')],
}
REGATTA = re.compile(r'\n    if \(kind === "regatta"\) \{\n.*?\n      return;\n    \}', re.S)
out = []
for m in MODULOK:
    t = open(os.path.join(V, m), encoding='utf-8').read()
    for a, b in CSERE.get(m, []):
        assert a in t, (m, a[:60]); t = t.replace(a, b)
    if m == '07-vezerlo.js': t, n = REGATTA.subn('', t); assert n == 1, n
    out.append(t)
s = ''.join(out)
dst = os.path.join(R, 'weboldal', 'virtualis-seta', 'vilag.js')
open(dst, 'w', encoding='utf-8').write(s)
# a weboldalon nem használt függvények / változók kigyomlálása (csak a weboldal példányából)
import subprocess
subprocess.run(['node', os.path.join(R, 'forras', 'tools', 'vilag_gyomlalo.js'), dst, os.path.join(R, 'weboldal', 'virtualis-seta', 'index.html')], check=True)
s = open(dst, encoding='utf-8').read()
wv = hashlib.md5(s.encode('utf-8')).hexdigest()[:10]
p = os.path.join(R, 'weboldal', 'virtualis-seta', 'index.html'); h = open(p, encoding='utf-8').read()
h2, n = re.subn(r'(ZEPHYR_WORLD_V \|\| ")[0-9a-f]{10}(")', r'\g<1>' + wv + r'\2', h); assert n == 1, n
open(p, 'w', encoding='utf-8').write(h2)
print('vilag.js:', len(s), 'karakter,', len(MODULOK), 'modul, WV =', wv)
