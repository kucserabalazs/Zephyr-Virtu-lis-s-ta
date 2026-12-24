"""gyenge készülék: sikertelen visszaállás-próbák száma véges-e?"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
j=Jatek(500,320,1,False,lep=0); j.var(); j.js("()=>{ window.__merj=1; __sakk.G.be=1; __sakk.G.tet=-1e6; window.__lassu=0; const v=__sakk.v,r=v.rajz; window.__db=0; v.rajz=()=>{ r.call(v); if(window.__lassu){ window.__db++; } }; }")
# a rajzolás ideje: a performance.now-t léptetjük meg rajzolásonként 20 ms-mal
j.js("()=>{ const p=performance.now; let plusz=0; performance.now=()=>p()+plusz; const v=__sakk.v,r=v.rajz; v.rajz=()=>{ r.call(v); if(window.__lassu) plusz+=20; }; }")
fut=lambda ms,mp: j.js("([m,n])=>{ for(let i=0;i<n;i++) __ora(m); }",[ms,int(mp*1000/ms)])
fut(16.7,2); j.js("()=>__sakk.bemutat('p-p','w')"); fut(24,8); print('lassú harc után lépcső',j.js("()=>[__sakk.w.lep,__sakk.mero.db]")); j.js("()=>{ __sakk.befejez(); window.__lassu=1; }")
for k in range(12): fut(50,10); print((k+1)*10,j.js("()=>[__sakk.w.lep,__sakk.mero.db]"),end=' ')
print(); j.vege(2)
