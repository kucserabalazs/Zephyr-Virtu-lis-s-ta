"""minden jelenet azonos véletlennel, azonos pillanatokban: képek egy mappába (két változat összevetéséhez)"""
import sys,os; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
ki=sys.argv[1]; os.makedirs(ki,exist_ok=True); K=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='mind' else "p-p p-n p-b n-p n-n n-b b-p b-n b-b q-p r-p p-q p-r n-q n-r b-q b-r q-n q-b r-n r-b q-r q-q r-r r-q k-p k-n k-b k-r k-q q-k r-k b-k n-k p-k".split(); I=[float(x) for x in (sys.argv[3] if len(sys.argv)>3 else '-.6,1.4,2.6,3.8,5.0,6.4').split(',')]
j=Jatek(560,350,1,False,lep=3); j.var(); j.js("()=>{ __sakk.G.be=1; window.__mag=(s)=>{ let a=s|0; Math.random=()=>{ a=(a+0x6d2b79f5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; }; __sakk.w.mel.lep=()=>false; }")
for n,k in enumerate(K):
    j.js("([k,n])=>{ __mag(1000+n); __sakk.KA.y=__sakk.KA.e=0; __sakk.bemutat(k,'w'); }",[k,n]); j.fut(.1)
    for t in I:
        for _ in range(400):
            if not j.js("([t])=>{ const H=__sakk.HC; if(!H.megy) return false; if(H.t>=t-1e-6) return false; __ora(33.333333); return true; }",[t]): break
        j.kep('%s/%s_%+.1f.jpg'%(ki,k,t),92)
    j.js("()=>__sakk.befejez()"); j.fut(.3)
j.vege(3)
