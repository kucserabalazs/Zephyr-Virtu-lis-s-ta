"""mennyi ideig tart egy jelenet felépítése (processzoridő)?"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
j=Jatek(500,320,1,False,lep=int(sys.argv[1]) if len(sys.argv)>1 else 0); j.var(); j.js("()=>{__sakk.G.be=1; const H=__sakk.HC, i0=H.indit.bind(H), d0=H.darabok.bind(H); window.__I={}; let da=0; H.darabok=(n,o)=>{ const t=Date.now(); const r=d0(n,o); const T=H.tor.bind(H); da+=Date.now()-t; return r; }; const t0=H.tor.bind(H); let ta=0; H.tor=(...a)=>{ const t=Date.now(); const r=t0(...a); ta+=Date.now()-t; return r; }; H.indit=(o)=>{ da=ta=0; const t=Date.now(); const r=i0(o); window.__I[o.a.t+'-'+o.b.t]=[Date.now()-t,da,ta]; return r; }; }")
K="p-p p-n p-b n-p n-n n-b b-p b-n b-b q-p r-p p-q p-r n-q n-r b-q b-r q-n q-b r-n r-b q-r q-q r-r r-q k-p k-n k-b k-r k-q q-k r-k b-k n-k p-k".split()
for k in K:
    j.js("(k)=>{ __sakk.bemutat(k,'w'); }",k); j.fut(.5)
r=j.js("()=>window.__I"); print('jelenet: összes ms (darabolás, törés)'); print('  '.join('%s %d(%d,%d)'%(k,*r.get(k,[0,0,0])) for k in K)); print('összeg',sum(v[0] for v in r.values())); j.vege(1)
