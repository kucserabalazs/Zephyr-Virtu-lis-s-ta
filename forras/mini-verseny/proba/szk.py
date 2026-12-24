import sys,json
for l in sys.stdin:
    if l[0]!='{':
        if 'agent-proxy' in l or not l.strip(): break
        print(l[:300]); continue
    d=json.loads(l); print(d['w'],d['perc'],'perc; hiba',d['hib'],d['rossz'],'letszam',d['maxE'],'reszecske',d['maxP'],'ms',d['atlag_ms']); print('  ',{k:(v['db'],v['ido'],v.get('fut'),v.get('gy')) for k,v in d['J'].items()}); print('  ',d['kz'])
