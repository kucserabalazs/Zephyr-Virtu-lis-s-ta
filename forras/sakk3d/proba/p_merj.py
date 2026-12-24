"""az automatikus finomságállítás próbája mesterséges képközökkel"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
def futas(kijelzo,terheles,lep,mp=12):
    j=Jatek(500,320,1,False,lep=lep); j.var(); j.js("()=>{ window.__merj=1; __sakk.G.be=1; __sakk.G.tet=-1e6; }")
    # tétlen szakasz: a kijelző képköze; utána harc: a terhelés szerinti képköz
    j.js("([k])=>{ for(let i=0;i<60;i++) __ora(k); }",[kijelzo]); a=j.js("()=>[__sakk.mero.K&&__sakk.mero.K.length]")
    j.js("()=>__sakk.bemutat('p-p','w')"); L=[]
    for s in range(int(mp)):
        j.js("([m,n])=>{ for(let i=0;i<n;i++) __ora(m); }",[terheles,int(1000/terheles)]); L.append(j.js("()=>__sakk.w.lep"))
    print('kijelző %d ms, képköz %.1f ms, kezdő lépcső %d ->'%(kijelzo,terheles,lep),L,a,'átlag',j.js("()=>[__sakk.mero.u,__sakk.mero.kij]")); j.vege(1)
futas(16.7,16.7,0); futas(16.7,22,0); futas(16.7,22,3); futas(33.4,33.4,1); futas(16.7,33,2); futas(20,20,0)
