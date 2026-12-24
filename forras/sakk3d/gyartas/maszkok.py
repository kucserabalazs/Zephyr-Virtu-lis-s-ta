"""Anyagmaszkok a nagy hálók csúcsaira. Sapka/kapitány: 0 fém, .5 sötétkék, 1 elefántcsont. Korona/királynő: 1 rubin. Ágyú: 1 fa."""
import numpy as np
from suto import csn
from matplotlib.path import Path
def poly(x,y,d=4): return np.stack([x**i*y**j for i in range(d+1) for j in range(d+1-i)],1)
def sapka(v,f):
    n=csn(v,f); x,y,z=v.T; w=np.ones(len(v)); seam=.030+.2436*(z-.34); cz=-.02; ki=(n[:,0]*x+n[:,2]*(z-cz))/(np.hypot(x,z-cz)+1e-9)
    also=y<seam; w[also]=.5; benn=(ki<-.25)&(y<.12); w[benn]=.5
    # tetején belül (bélés): a felső lap alatti, lefelé néző belső oldal
    w[(n[:,1]<-.35)&(np.hypot(x/.27,(z-cz)/.34)<1.)]=.5
    # zsinór
    zs=(z>.080)&(y>-.114)&(y<-.034+.05*np.clip((.34-z)/.25,0,1)*-.5)&(ki>-.1)&also; w[zs]=0
    for s in (-1,1): w[(np.abs(z-.122)<.047)&(np.abs(y+.098)<.047)&(s*x>.262)]=0
    # jelvény: a homloklapból kiemelkedő részek
    e=(x/.142)**2+((y-.089)/.132)**2; elo0=(z>.15)&(ki>.2); elo=elo0&(~also); fit=elo&(e>1.03)&(e<2.3); c,*_=np.linalg.lstsq(poly(x[fit],y[fit]),z[fit],rcond=None); ins=elo0&(e<=1.0)&(y>-.040); r=np.zeros(len(v)); r[ins]=z[ins]-poly(x[ins],y[ins])@c; w[ins&(r>.0040)&~(also&(r<.010))]=0
    # ellenző: babérág és perem
    el=(y<-.108)&(z>.10)&(n[:,1]>.15)&(np.hypot(x/.30,(z-.0)/.36)>1.0); q=el.copy()
    for _ in range(5): c,*_=np.linalg.lstsq(poly(x[q],z[q],4),y[q],rcond=None); r=y-poly(x,z,4)@c; q=el&(r<.0016)
    g=el&(r>.0030); w[g]=0; print('   sapka: jelveny %d, babér %d, zsinor %d csucs'%((ins&(w==0)).sum(),g.sum(),zs.sum())); return w
JEL=[-180.,-135.5,-85.3,-47.3,-.2,49.,86.9,135.7]
def korona(v,f):
    n=csn(v,f); x,y,z=v.T; th=np.degrees(np.arctan2(x,z)); ki=(n[:,0]*x+n[:,2]*z)/np.hypot(x,z); w=np.zeros(len(v))
    for a in JEL: d=(th-a+180)%360-180; w[((d/4.35)**2+((y+.133)/.040)**2<1)&(ki>.1)]=1
    return w
def kiralyno(v,f,B):
    w=np.zeros(len(v)); 
    for c in fulbevalok(B): w[(((v-c)/np.array([.066,.112,.066]))**2).sum(1)<1]=1
    return w
def fulbevalok(B):
    o=[]; t,d,_=B.sugar(np.array([[.216,3.648,5.]]),np.array([[0,0,-1.]]),10.); o.append(np.array([.216,3.640,5-d[0]-.045]))
    p=np.array([-.302,3.576,-.523]); fw=np.array([.8660,0,-.5]); t,d,_=B.sugar((p-fw*5)[None],fw[None],10.); o.append(p-fw*5+fw*(d[0]+.045)+np.array([0,-.004,0])); return o
def kapitany(v,f):
    x,y,z=v.T; p=Path([(-.068,3.262),(.150,3.268),(.148,3.17),(.085,3.075),(.060,2.99),(.004,2.930),(-.024,3.02),(-.058,3.10),(-.066,3.2)]); m=p.contains_points(np.stack([x,y],1))&(z>.0)&(z<.300)&~((y>3.235)&(z<.12)); w=np.zeros(len(v)); w[m]=.5; return w
