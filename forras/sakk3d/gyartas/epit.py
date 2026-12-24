"""Minden modell elkészítése és kisütése -> ../kesz/*.npz (külön-külön újrafuttatható: epit.py nev1 nev2 ...)"""
import sys,os,time,numpy as np
from geo import *; from suto import *; from nyers import nyers; import figurak as fg, kellekek as ke, busztok as bz, maszkok as mk
KI='/home/claude/munka/kesz'; os.makedirs(KI,exist_ok=True)
def ment(nev_,**k): np.savez(os.path.join(KI,nev_+'.npz'),**k)
def vf(m): v,n,u,k,f=m.arr(); return v,f
_t={}
def talaj(r=9.,y=-.004): return np.array([[-r,y,-r],[r,y,-r],[r,y,r],[-r,y,r]]),np.array([[0,2,1],[0,3,2]])
def heng(r,a,b): m=M(); lathe(m,[(r,a),(r,b),(0,b)],32); return vf(m)
def param(nev,fn,ctx=(),d2=True,maxd=2.6,rays=128,gm=.9,eps=5e-3):
    """paraméteres test: csúcsonkénti árnyék a környezetével együtt; két részletesség"""
    out={}
    for d in ((0,1) if d2 else (0,)):
        m=fn(d); v,n,u,k,f=m.arr(); V=[v];F=[f];n0=len(v)
        for c in ctx: cv,cf=c(d) if callable(c) else c; V.append(cv); F.append(cf+n0); n0+=len(cv)
        B=Fa(np.concatenate(V),np.concatenate(F)); ao=B.ao(v,n,rays,maxd,eps,gm); out.update({'v%d'%d:v,'n%d'%d:n,'u%d'%d:u,'k%d'%d:k,'f%d'%d:f,'ao%d'%d:ao}); print('   %s/%d: %d haromszog, %d csucs, arnyek %.2f'%(nev,d,len(f),len(v),ao.mean()))
    ment(nev,tipus='param',**out)
TV=lambda d:vf(fg.talp(d))
def lod(r,celok): 
    """közös csúcstárra épülő kisebb részletességek"""
    o={}
    for i,c in enumerate(celok):
        idx=np.ascontiguousarray(r['f'].reshape(-1),np.uint32); d=np.zeros_like(idx); at=f32(np.concatenate([r['n']*.4,r['uv']*1.0],1)); k=mo.simplify_with_attributes(d,idx,f32(r['v']),at,f32([.6]*3+[.25]*2),vertex_lock=np.zeros(len(r["v"]),np.uint8),target_index_count=c*3,target_error=.08,options=mo.SIMPLIFY_PRUNE); o['l%d'%(i+1)]=d[:k].reshape(-1,3).astype(int); print('      lod%d: %d'%(i+1,k//3))
    return o
def szobor(nev,r,celok,**k): ment(nev,tipus='szobor',v=r['v'],n=r['n'],uv=r['uv'],f=r['f'],ao=r['ao'],tex=r['tex'],**lod(r,celok),**k)
def f_talp(): param('talp',fg.talp,[talaj(),heng(.80,1.25,2.6)])
def f_bak(): param('bak',fg.bak,[talaj(),TV,lambda d:vf(fg.bak_kotel(d))])
def f_bakkotel(): param('bakkotel',fg.bak_kotel,[TV,lambda d:vf(fg.bak(d))])
def kerekhely(d): m=M(); m.join(fg.kerek(d),T((0,fg.YC,0))); return vf(m)
def f_oszlop(): param('oszlop',fg.oszlop,[talaj(),TV,kerekhely])
def f_kerek(): param('kerek',fg.kerek,[])
def f_torony(): param('torony',lambda d:fg.torony(d).join(fg.sziklak(d)).join(fg.bokor(d)),[talaj(),TV])
def f_hullam(): param('hullam',fg.hullamtalp,[talaj(),TV,heng(.30,1.3,2.6)])
def f_szobortalp(): param('talpk',lambda d:fg.szobortalp(d,.74),[talaj(),TV,heng(.70,1.5,3)]); param('talpq',lambda d:fg.szobortalp(d,.63),[talaj(),TV,heng(.58,1.5,3)])
def horgonylap(d):
    m=M(); ns=48 if d==0 else 20; t=np.arange(ns)/ns*TAU; m.join(fg.horgony(.62,d),T((0,.04,.02))); tube(m,np.stack([np.sin(t)*.93,np.cos(t)*.93,0*t+.02],1),.075,8 if d==0 else 5,ROPE,closed=True,uvl=.40,up=(0,0,1)); return m
def f_horgony(): param('horgony',horgonylap,[(np.array([[-2,-2,0],[2,-2,0],[2,2,0],[-2,2,0]],float),np.array([[0,1,2],[0,2,3]]))],maxd=.5)
def f_kellek():
    for n in ('szablya','pisztoly','rozsa','erme','szigony'): param(n,getattr(ke,n),[],maxd=.6)
def f_kapitany():
    K=bz.kapitany(); c=[vf(fg.szobortalp(1,.74))]; r=sut('kapitany',K['v'],K['f'],28000,1024,.10,c,1.1,mk.kapitany(K['v'],K['f'])); szobor('kapitany',r,[7000])
    r=sut('sapka',K['sapka'],K['sf'],9500,768,.06,[(K['v'],K['f'])],.9,mk.sapka(K['sapka_raw'],K['sf'])); szobor('sapka',r,[2200])
def f_kiralyno():
    Q=bz.kiralyno(); S=bz.szalag(Q,1); B=Fa(Q['v'],Q['f']); c=[vf(fg.szobortalp(1,.63)),vf(S)]; r=sut('kiralyno',Q['v'],Q['f'],26000,1024,.10,c,1.1,mk.kiralyno(Q['v'],Q['f'],B)); szobor('kiralyno',r,[6000])
    r=sut('korona',Q['korona'],Q['kf'],15000,768,.05,[(Q['v'],Q['f'])],.7,mk.korona(Q['korona_raw'],Q['kf'])); szobor('korona',r,[3400]); param('szalag',lambda d:bz.szalag(Q,d),[(Q['v'],Q['f'])],maxd=1.2,eps=.02)
# ---- csikóhal: gerincparaméter és csontok
GER=np.array([(-.0145,-.473),(-.0095,-.227),(-.008,-.009),(.0045,.0909),(.0145,.1909),(.002,.236),(-.0136,.2818),(-.027,.3136),(-.0305,.350),(-.021,.386),(.000,.409)])   # (előre, fel)
def surit(P,n=400):
    from scipy.interpolate import CubicSpline; s=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(P,axis=0).T))]); t=np.linspace(0,s[-1],n); q=np.stack([CubicSpline(s,P[:,i])(t) for i in (0,1)],1); s2=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(q,axis=0).T))]); return q,s2
def gerinc_s(z,y,q,s):
    from scipy.spatial import cKDTree; d,i=cKDTree(q).query(np.stack([z,y],1)); i0=np.clip(i,1,len(q)-2); t=q[i0+1]-q[i0-1]; t/=np.hypot(*t.T)[:,None]; return s[i0]+((np.stack([z,y],1)-q[i0])*t).sum(1),d
SCS=5.30
def f_csiko():
    v,f=nyers('csikohal-nyers-direct3dv3'); v=v*[-1,1,-1]; r=sut('csiko',v*SCS,f,30000,1024,.055*2,None,.8); q,s=surit(GER); P=r['v']/SCS; z,y=P[:,2],P[:,1]; sv,_=gerinc_s(z,y,q,s); S=s[-1]
    # a fej: a torok–tarkó vonal előtti rész, sima átmenettel
    a=np.array([.0109,.338]); b=np.array([-.0018,.4436]); n=np.array([b[1]-a[1],-(b[0]-a[0])]); n/=np.hypot(*n); dl=(z-a[0])*n[0]+(y-a[1])*n[1]; allk=(y>.338-.0)|((z>.058)&(y>.27)); dl=np.where(allk,dl,-1); w=np.clip((dl+.014)/.030,0,1); w=w*w*(3-2*w); sf=np.where(w>0,np.maximum(sv,S-.03)*(1-w)+(S+.03)*w,sv); sf=np.clip(sf,0,S+.03)
    # csontok: a farok hegyén sűrűn, a törzsön ritkábban, legvégül a fej
    J=[0.]; 
    while J[-1]<S-.004: J.append(J[-1]+np.interp(J[-1],[0,.10,.30,.46,.70,S],[.0085,.012,.0165,.024,.026,.022]))
    J=np.array(J); J=J*(S/J[-1]); J=np.append(J,S+.03); jp=np.stack([np.interp(np.minimum(J,S),s,q[:,0]),np.interp(np.minimum(J,S),s,q[:,1])],1); print('   csontok:',len(J),'gerinchossz',S)
    ip=np.interp(sf,J,np.arange(len(J))); szobor('csiko',r,[7000],s=ip/(len(J)-1),csont=np.stack([0*jp[:,0],jp[:,1],jp[:,0]],1)*SCS)
def f_csap():
    v,f=nyers('csap-nyers-direct3dv3'); v=v-[(v[:,0].max()+v[:,0].min())/2,v[:,1].min(),0]; n=26; ys=np.linspace(0,v[:,1].max(),n); c=np.array([v[np.abs(v[:,1]-y)<.02].mean(0) if (np.abs(v[:,1]-y)<.02).any() else [0,y,0] for y in ys]); c[:,1]=ys; r=sut('csap',v,f,9000,768,.012,None,.12); szobor('csap',r,[2600],s=np.clip(r['v'][:,1]/ys[-1],0,1),csont=c)
def f_agyu():
    v,f=nyers('agyu-nyers-direct3dv3'); w=np.ones(len(v)); d=np.hypot(v[:,1]-(.140+.162*v[:,0]),v[:,2]*.987); w[d<.112]=0; w[(np.abs(v[:,2])>.272)|((np.hypot(v[:,0]-.027,v[:,1]-.075)<.05)&(np.abs(v[:,2])>.12))]=0; r=sut('agyu',v-[0,v[:,1].min(),0],f,15000,768,.02,None,.25,w); szobor('agyu',r,[4000])
def f_galleon():
    v,f=nyers('galleon-nyers-direct3dv3',.0005); v=v-[0,v[:,1].min(),0]; n=csn(v,f); u,lf=ritkit(v,f,42000,.02,n,.2); lv=v[u]; ln=csn(lv,lf); B=Fa(v,f); ao=B.ao(lv,ln,96,.35,2e-3,.9); vit=np.where((np.abs(ln[:,2])>.45)&(lv[:,1]>.16),9.,0.); print('   galleon',len(lf),len(lv)); idx=np.ascontiguousarray(lf.reshape(-1),np.uint32); d=np.zeros_like(idx); k=mo.simplify(d,idx,f32(lv),target_index_count=12000*3,target_error=.05,options=mo.SIMPLIFY_PRUNE); ment('galleon',tipus='param',v0=lv,n0=ln,u0=np.zeros((len(lv),2)),k0=vit,f0=lf,ao0=ao,l1=d[:k].reshape(-1,3).astype(int)); print('      lod1',k//3)
if __name__=='__main__':
    A={k[2:]:v for k,v in globals().items() if k.startswith('f_')}; 
    for n in (sys.argv[1:] or A): t=time.time(); print(n); A[n](); print('   %.1f s'%(time.time()-t),flush=True)
