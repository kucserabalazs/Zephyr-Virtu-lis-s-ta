"""A köteg eredményeinek letöltése, költségnaplózás és a fájlok kibontása a BR2 mappába."""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, 'BALATON_REGATTA_2.0')
bid = open(os.path.join(D, 'koteg_id.txt')).read().strip()
b = api.batch_get(bid)
print('állapot:', b['processing_status'], b['request_counts'])
if b['processing_status'] != 'ended':
    sys.exit(0)
res = api.batch_results(b['results_url'])
json.dump(res, open(os.path.join(D, 'koteg_eredmeny.json'), 'w', encoding='utf-8'), ensure_ascii=False)
FILE_RE = re.compile(r'```[a-zA-Z]*\s*\n// FILE: (\S+)\n(.*?)```', re.S)
hibas, osszeg, fajlok = [], 0.0, 0
for r in sorted(res, key=lambda x: x['custom_id']):
    cid = r['custom_id']; rr = r['result']
    if rr['type'] != 'succeeded':
        hibas.append((cid, rr['type'], str(rr.get('error'))[:200])); continue
    m = rr['message']; u = m['usage']
    osszeg += api.naplo('koteg:' + cid, u, True, m.get('stop_reason'))
    txt = ''.join(c.get('text', '') for c in m['content'] if c.get('type') == 'text')
    if m.get('stop_reason') == 'max_tokens':
        hibas.append((cid, 'max_tokens', 'félbeszakadt'))
    found = FILE_RE.findall(txt)
    if not found:
        hibas.append((cid, 'nincs-fajl', txt[:150]))
    for path, body in found:
        p = os.path.join(OUT, path)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        if os.path.exists(p):  # azonos néven két darab: ne vesszen el
            p = p[:-3] + '__' + cid + p[-3:] if p.endswith('.cs') else p + '__' + cid
        open(p, 'w', encoding='utf-8').write('// FILE: ' + path + '\n' + body)
        fajlok += 1
    open(os.path.join(D, 'nyers', cid + '.md'), 'w', encoding='utf-8').write(txt) if os.path.isdir(os.path.join(D, 'nyers')) else None
print('köteg költsége (USD):', round(osszeg, 2), '| összes eddig:', round(api.osszes(), 2), '| kibontott fájl:', fajlok)
print('hibás / figyelendő:', len(hibas))
for h in hibas: print('  ', h)
