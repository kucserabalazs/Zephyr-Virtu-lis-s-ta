"""átmeneti lassulás után visszaáll-e a szebb kép?"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
j=Jatek(500,320,1,False,lep=0); j.var(); j.js("()=>{ window.__merj=1; __sakk.G.be=1; __sakk.G.tet=-1e6; const R=__sakk.v; window.__ido=5; }")
# a mérés helyett rögzített rajzolási idő: a rajz() lép az órával
j.js("()=>{ const v=__sakk.v, r=v.rajz; v.rajz=()=>{ r.call(v); if(window.__mer) { const t=performance.now; } }; }")
fut=lambda ms,mp: j.js("([m,n])=>{ for(let i=0;i<n;i++) __ora(m); }",[ms,int(mp*1000/ms)])
fut(16.7,2); j.js("()=>__sakk.bemutat('p-p','w')"); fut(24,8); print('lassú harc után lépcső',j.js("()=>[__sakk.w.lep,__sakk.mero.db,Math.round(__sakk.mero.le)]"))
j.js("()=>{ __sakk.befejez(); }"); 
for k in range(9): fut(16.7,10); print((k+1)*10,'mp nyugalom ->',j.js("()=>[__sakk.w.lep,__sakk.HC.megy]"),end=' ')
print(); j.vege(2)
