import sys,json
for l in sys.stdin:
    if l[0]!='{':
        if 'agent-proxy' in l or not l.strip(): break
        print(l[:700]); continue
    d=json.loads(l); print(d['w'],'mag',d['mag'],'| előkészítés',d['kezd_ms'],'ms | hiba',d['hib'],'| egyszerre 0,1,2,3,4:',d['egyszerre'],'| leghosszabb üres',d['leghosszabb_ures'],'mp | összesen',d['db'])
    print('  FŐ   :',' '.join(f"{t//60}:{t%60:02d} {n}({h})" for n,t,h,f in d['L'] if f)); print('  MELL.:',' '.join(f"{t//60}:{t%60:02d} {n}({h})" for n,t,h,f in d['L'] if not f))
    for k in ('mentes','szorny','vihar','zephyr'): print('  ',k,[f"{t//60}:{t%60:02d}" for n,t,h,f in d['L'] if n==k],end='')
    print()
