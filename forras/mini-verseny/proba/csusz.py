import sys,json
for l in sys.stdin:
    if l[0]!='{':
        if 'agent-proxy' in l or not l.strip(): break
        print(l[:300]); continue
    d=json.loads(l)
    for k,o in sorted(d.items(),key=lambda q:-q[1]['atl']): print(f"{k:14s} {o['mp']:6} mp  átl {o['atl']:5}°  max {o['max']:3}°  >10°: {o['t10']:4s} hátra {o['hatra']}  {o['hol'][:150]}")
    print('---')
