import sys,json
for l in sys.stdin:
    if l[0]!='{':
        if 'agent-proxy' in l or not l.strip(): break
        print(l[:700]); continue
    d=json.loads(l); print('==',d['w'],'mag',d['mag'],'hiba',d['hib'])
    for k,o in sorted(d['K'].items(),key=lambda q:q[1]['min']): print(f"  {k:24s} {o['mp']:6} mp  legkisebb {o['min']:.2f}  {o['hol'][:170]}  {o.get('pl')}")
