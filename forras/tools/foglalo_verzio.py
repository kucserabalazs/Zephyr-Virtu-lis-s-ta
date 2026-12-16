"""A közös foglaló program (weboldal/foglalas/zephyr-foglalo.js) ujjlenyomatának beírása a 2 oldalba („?v=…”),
és a séta / játékoldal saját verziójelének frissítése (BV a lapban + verzio.json – ebből veszi észre a böngésző / a Quest,
hogy van újabb változat: „Új változat” gomb).
Futtatás a tároló gyökeréből, MINDEN olyan változtatás után, ami a foglaló programot, a sétát vagy a játékoldalt érinti:
    python3 forras/tools/foglalo_verzio.py"""
import hashlib, re, os, json
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
W = os.path.join(R, 'weboldal')
v = hashlib.md5(open(os.path.join(W, 'foglalas', 'zephyr-foglalo.js'), 'rb').read()).hexdigest()[:10]
for p in ('uj', 'virtualis-seta'):   # 2026-12-16: a VR játékoldal (vr-zephyr-games) lekerült a weboldalról
    f = os.path.join(W, p, 'index.html'); t = open(f, encoding='utf-8').read()
    t2, n = re.subn(r'(foglalas/zephyr-foglalo\.js\?v=)[0-9a-f]+', r'\g<1>' + v, t)
    assert n == 1, (p, n)
    bv = ''
    if p != 'uj':
        m = re.search(r'const BV = "([0-9a-f]{10})"', t2); assert m, p
        assert t2.count(m.group(1)) == 1, (p, 'a verziójel több helyen szerepel')
        base = t2.replace(m.group(1), '__BV__')           # a verziójel nélküli tartalom ujjlenyomata
        bv = hashlib.md5((base + v).encode('utf-8')).hexdigest()[:10]
        t2 = base.replace('__BV__', bv)
        open(os.path.join(W, p, 'verzio.json'), 'w', encoding='utf-8').write(json.dumps({'v': bv}, separators=(',', ':')) + '\n')
    if t2 != t: open(f, 'w', encoding='utf-8').write(t2)
    print(p, '| foglaló v =', v, ('| oldal BV = ' + bv) if bv else '')
