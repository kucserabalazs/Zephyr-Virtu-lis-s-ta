"""Javító köteg: fájlonként a fordítási hibák + a fájl szövege → keres/csere foltok (Batch API).
Használat: python3 javit.py kuld <kör>   |   python3 javit.py alkalmaz <kör>"""
import sys, os, json, re, glob, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
from koteg import SYS
D = os.path.dirname(os.path.abspath(__file__)); R = lambda n: open(os.path.join(D, n), encoding='utf-8').read()
G = os.path.join(D, 'BALATON_REGATTA_2.0/Assets/BR2/Game')
LOG = '/home/claude/br2check/g.log'
cmd, kor = sys.argv[1], sys.argv[2]

if cmd == 'kuld':
    errs = collections.defaultdict(list)
    for l in open(LOG, encoding='utf-8'):
        m = re.match(r'(.+?/Game/(G_[^(]+))\((\d+),(\d+)\): error (CS\d+): (.*)', l.strip())
        if m: errs[m.group(2)].append((int(m.group(3)), m.group(5), m.group(6)[:300]))
    reqs = []
    for fn, el in sorted(errs.items()):
        src = open(os.path.join(G, fn), encoding='utf-8').read()
        lines = src.split('\n')
        el.sort()
        etxt = '\n'.join(f"{ln}. sor: {code}: {msg}\n    > {lines[ln-1].strip()[:400] if ln-1 < len(lines) else ''}" for ln, code, msg in el)
        user = (f"JAVÍTÁS ({kor}. kör). A `{fn}` fájl a C#-fordítóban {len(el)} hibát ad (lent, a hibás sorral). A többi fájlt mások javítják; a réteg szerződése és a játék osztályai (lent) a mérvadók – azokhoz igazítsd ezt a fájlt.\n"
                "Szabályok: a JS-eredeti viselkedése nem változhat; számok, szövegek maradnak. Ha egy tag egy MÁSIK osztályból hiányzik, ne a hívást töröld: használd a JsObj-indexelést (`o[\"nev\"]`, `o.Get<T>(\"nev\")`) vagy a meglévő, egyenértékű tagot. Ha egy függvény más paramétertípust vár, alakítsd át a hívást (pl. JsObj-literál → a várt beállítás-osztály `new X {{ … }}`, double → (int), lista-elemek → a várt tuple). Lambda-paraméter típusát a várt delegate szerint add meg.\n"
                "Kimenet KIZÁRÓLAG foltok, ebben a formában (annyi, ahány kell; a KERES rész pontosan, karakterre egyezzen a fájl egy részletével, legyen egyedi, és egész sorokat tartalmazzon):\n"
                "<<<<<<< KERES\n(régi sor(ok))\n=======\n(új sor(ok))\n>>>>>>> CSERE\n\n"
                f"=== HIBÁK ===\n{etxt}\n\n=== A JÁTÉK OSZTÁLYAI (név alap [fájl]: tagok) ===\n{R('osztalyok2.md')}\n\n=== A FÁJL ({fn}) ===\n{src}")
        reqs.append({'custom_id': f'javit{kor}-' + fn[:-3], 'params': {'model': 'claude-opus-5-5', 'max_tokens': 64000, 'output_config': {'effort': 'low'},
                                                                      'system': SYS, 'messages': [{'role': 'user', 'content': user}]}})
    b = api.batch_create(reqs); open(os.path.join(D, f'javit{kor}_id.txt'), 'w').write(b['id'])
    print('fájl:', len(reqs), 'hiba:', sum(len(v) for v in errs.values()), 'köteg:', b['id'])

elif cmd == 'alkalmaz':
    bid = open(os.path.join(D, f'javit{kor}_id.txt')).read().strip()
    b = api.batch_get(bid); print(b['processing_status'], b['request_counts'])
    if b['processing_status'] != 'ended': sys.exit(1)
    res = api.batch_results(b['results_url'])
    json.dump(res, open(os.path.join(D, f'javit{kor}_eredmeny.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    PAT = re.compile(r'<<<<<<< KERES\n(.*?)\n=======\n(.*?)\n?>>>>>>> CSERE', re.S)
    ok = miss = usd = 0
    for r in res:
        if r['result']['type'] != 'succeeded': print('HIBA', r['custom_id']); continue
        m = r['result']['message']; usd += api.naplo('koteg:' + r['custom_id'], m['usage'], True, m.get('stop_reason'))
        txt = ''.join(c.get('text', '') for c in m['content'] if c.get('type') == 'text')
        fn = r['custom_id'].split('-', 1)[1] + '.cs'; p = os.path.join(G, fn)
        src = open(p, encoding='utf-8').read()
        for old, new in PAT.findall(txt):
            if old in src and src.count(old) == 1: src = src.replace(old, new); ok += 1
            else:
                o2 = old.strip()
                if o2 and src.count(o2) == 1: src = src.replace(o2, new.strip()); ok += 1
                else: miss += 1
        open(p, 'w', encoding='utf-8').write(src)
    print('alkalmazott folt:', ok, '| nem illeszkedő:', miss, '| költség:', round(usd, 2), '| összesen:', round(api.osszes(), 2))
