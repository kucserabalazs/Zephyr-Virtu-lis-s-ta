# a mélységtérképek helyesbítése a képpárokból háromszögelt pontokkal: simán változó, felületenként külön szorzó
from kozos import *; import pickle,sys
import leptek as LP, kozosmo3 as KM
sys.path.append('/home/claude/build/makett')
KINTI=lambda k: SC.get(k,{'g':'haz'})['g'] in('haz','strand') and k not in('fedett-bejaro','lepcsohaz','emelet','folyoso-fregatt','folyoso-kaloz','emeleti-terasz') or k in('korvett-terasz','korvett-teraszajto','schooner-terasz','schooner-terasz2') or k in LP.ERK
def forras(k): return 'mely3' if os.path.exists(f'mely3/{k}.npy') else 'mely'
_D={}
def mely(k):
    if k not in _D: _D[k]=np.log(np.load(f'{forras(k)}/{k}.npy').astype(np.float32))
    return _D[k]
def minta(L,b):
    b=np.asarray(b); n=len(b); C=256; m=(n+C-1)//C; u,v=uv_dir(b); H,W=L.shape; x=np.zeros(m*C,np.float32); y=np.zeros(m*C,np.float32); x[:n]=u*W-.5; y[:n]=np.clip(v*H-.5,0,H-1)
    return cv2.remap(L,x.reshape(m,C),y.reshape(m,C),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP).ravel()[:n]
def haromszog(Ga,Gb,A,B):
    """A, B: irányok a két képben -> távolságok és szöghiba (fok), parallaxis (fok)"""
    a=A@Ga['R'].T; b=B@Gb['R'].T; c=Gb['p']-Ga['p']; ab=(a*b).sum(1); ac=a@c; bc=b@c; den=np.maximum(1-ab**2,1e-9)
    za=(ac-ab*bc)/den; zb=(ab*ac-bc)/den; P=Ga['p']+a*za[:,None]; Q=Gb['p']+b*zb[:,None]; M=(P+Q)/2
    er=lambda p,d:np.degrees(np.arccos(np.clip(((M-p)/np.linalg.norm(M-p,axis=1,keepdims=True)*d).sum(1),-1,1)))
    return za,zb,np.maximum(er(Ga['p'],a),er(Gb['p'],b)),np.degrees(np.arccos(np.clip(ab,-1,1)))
def parhely(p,e,G):
    a,b=p
    if a in G and b in G and G[a]['resz']==G[b]['resz']: return G[a],G[b]
    if p not in KM.GYENGE: return None
    tv=KM.tavok(p,e); L=float(np.exp(np.average([q[1]+np.log(G[p[q[0]]]['h'] if p[q[0]] in G else 1.6) for q in tv],weights=[1/q[2]**2 for q in tv]))); return dict(R=np.eye(3),p=np.zeros(3)),dict(R=e['R'].T,p=-e['R'].T@e['t']*L)
def padlominta(k,G):
    """a padló síkja: ott a távolság a kameramagasságból pontosan ismert"""
    if k in KM.HALO or k=='emelet': return np.zeros((0,5))
    GH=128; u,v=np.meshgrid((np.arange(2*GH)+.5)/(2*GH),(np.arange(GH)+.5)/GH); d=dir_uv(u,v); L=minta(mely(k),d.reshape(-1,3)).reshape(GH,2*GH)+np.log(G[k]['s']); P=d*np.exp(L)[...,None]; h=G[k]['h']
    Pu=np.roll(P,-2,1)-np.roll(P,2,1); Pv=np.zeros_like(P); Pv[2:-2]=P[4:]-P[:-4]; n=np.cross(Pu,Pv); n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9; hr=-P[...,1]/h; kint=KINTI(k)
    m=(np.abs(n[...,1])>.93)&(hr>.76)&(hr<1.16)&(d[...,1]<(-.36 if kint else -.2)); m=cv2.erode(m.astype(np.uint8),np.ones((3,3),np.uint8))>0; q=d[m]; j=np.random.default_rng(0).permutation(len(q))[:1400]; q=q[j]
    return np.c_[q,np.log(h/-q[:,1]),np.full(len(q),1/(.10 if kint else .035)**2)]
def dobozminta(k,G):
    """fürdőszoba: a csempés falak távolsága a szobadobozból pontosan ismert (makett/szobak.py); a bútoros képrészek kimaradnak"""
    import szobak as Z; n=k.split('-')[0]; Sz,_,F=Z.terv(n); P=np.array(Sz['furdo']); c=np.array(F['hely']); th=F['tengely']; H=96; u,v=np.meshgrid((np.arange(2*H)+.5)/(2*H),(np.arange(H)+.5)/H); d=dir_uv(u,v); a=2*np.pi*u+th; e=np.stack([np.cos(a),np.sin(a)],-1); D=np.full(a.shape,1e9); N=np.zeros(a.shape+(2,))
    for i in range(len(P)):
        A,B=P[i]-c,P[(i+1)%len(P)]-c; w=B-A; det=e[...,0]*(-w[1])+e[...,1]*w[0]; det=np.where(np.abs(det)<1e-9,1e-9,det); t=(A[0]*(-w[1])+A[1]*w[0])/det; q=(e[...,0]*A[1]-e[...,1]*A[0])/det; jo=(t>0)&(q>=0)&(q<=1)&(t<D); D=np.where(jo,t,D); nn=np.array([w[1],-w[0]])/np.linalg.norm(w); N=np.where(jo[...,None],nn,N)
    ce=np.sqrt(np.maximum(1-d[...,1]**2,1e-9)); W=D/ce; L=minta(mely(k),d.reshape(-1,3)).reshape(H,2*H)+np.log(G[k]['s']); X=d*np.exp(L)[...,None]; Pu=np.roll(X,-2,1)-np.roll(X,2,1); Pv=np.zeros_like(X); Pv[2:-2]=X[4:]-X[:-4]; m_=np.cross(Pu,Pv); m_/=np.linalg.norm(m_,axis=-1,keepdims=True)+1e-9
    nx=np.cos(th)*m_[...,0]-np.sin(th)*m_[...,2]; nz=np.sin(th)*m_[...,0]+np.cos(th)*m_[...,2]; y=d[...,1]*W; g=(np.abs(nx*N[...,0]+nz*N[...,1])>.94)&(y>-G[k]['h']+.05)&(y<.75)&(v>.2)&(v<.86); r=np.log(W)-L
    med=np.median(r[g]); g&=np.abs(r-med)<.35; f=cv2.GaussianBlur(np.where(g,r,0).astype(np.float32),(0,0),9)/np.maximum(cv2.GaussianBlur(g.astype(np.float32),(0,0),9),1e-3); g&=np.abs(r-f)<.09; g=cv2.erode(g.astype(np.uint8),np.ones((3,3),np.uint8))>0; print('   doboz',k,'falpont',int(g.sum()),'közép %.2f'%med)
    return np.c_[d[g],np.log(W[g]),np.full(int(g.sum()),1/.02**2)]
def mintak(E,G):
    S={k:[] for k in G}
    for (a,b),e in E.items():
        if (a,b) in KM.ROSSZ: continue
        q=parhely((a,b),e,G)
        if q is None: continue
        za,zb,er,par=haromszog(*q,e['A'],e['B']); g=(za>.15)&(zb>.15)&(er<.45)&(par>.3); sg=.10/np.maximum(par,1e-3)  # várható relatív hiba
        if b.endswith('-furdo'):
            from furdopoz import tukorben; g&=~tukorben(b.split('-')[0],e['B'])
        for k,d,z in((a,e['A'],za),(b,e['B'],zb)):
            if k in S: S[k].append(np.c_[d[g],np.log(np.minimum(z[g],70)),1/(sg[g]**2+.012**2)])
    N={k:sum(len(q) for q in v) for k,v in S.items()}
    for k in S:
        S[k].append(padlominta(k,G))
        if k.endswith('-furdo'): S[k].append(dobozminta(k,G))
    return {k:np.concatenate(v) for k,v in S.items()}
def mezo(k,G,s,GH=96):
    kint=KINTI(k) or k in('emeleti-terasz','fedett-bejaro','folyoso-fregatt','folyoso-kaloz','lepcsohaz','emelet')
    """szorzómező (log) GH×2GH rácson; s: minták (irány, log távolság, súly)"""
    GW=2*GH; L=mely(k); ls=np.log(G[k]['s']); u,v=np.meshgrid((np.arange(GW)+.5)/GW,(np.arange(GH)+.5)/GH); d=dir_uv(u,v).reshape(-1,3).astype(np.float32); LG=minta(L,d)
    if len(s)<12: return np.zeros((GH,GW),np.float32),0,0,0
    D=s[:,:3].astype(np.float32); w=s[:,4].astype(np.float32); LS=minta(L,D); r=(s[:,3]-LS-ls).astype(np.float32)
    g=(r>-.6)&(r<(2.3 if kint else .7)); D,w,LS,r=D[g],w[g],LS[g],r[g]
    if len(r)>5000: j=np.random.default_rng(0).choice(len(r),5000,replace=False); D,w,LS,r=D[j],w[j],LS[j],r[j]
    w=np.minimum(w,np.percentile(w,80))
    def simit(P,LP,sz,sl,alap,eps):
        C=np.clip(P@D.T,-1,1); K=np.exp((C-1)/np.radians(sz)**2)*np.exp(-.5*((LP[:,None]-LS[None])/sl)**2)*w[None]; W=K.sum(1); return (K@r+eps*alap)/(W+eps),W
    # kiugrók kiszűrése a helyi átlaghoz képest
    for _ in range(2):
        c0=np.average(r,weights=w); f,_w=simit(D,LS,14,.25,np.full(len(D),c0,np.float32),.3*w.mean()); g=np.abs(r-f)<max(.05,2.8*np.median(np.abs(r-f))); D,w,LS,r=D[g],w[g],LS[g],r[g]
    c0=float(np.average(r,weights=w)); wm=float(w.mean()); f1,_=simit(d,LG,34,.6,np.full(len(d),c0,np.float32),1.5*wm); f2,_=simit(d,LG,12,.22,f1,1.0*wm); f3,_=simit(d,LG,4.5,.10,f2,1.2*wm)
    fs,_=simit(D,LS,4.5,.10,simit(D,LS,12,.22,simit(D,LS,34,.6,np.full(len(D),c0,np.float32),1.5*wm)[0],1.0*wm)[0],1.2*wm)
    return f3.reshape(GH,GW),len(r),float(np.median(np.abs(r))),float(np.median(np.abs(r-fs)))
def alkalmaz(k,G,f):
    """helyesbített mélység méterben (a mélységtérkép teljes felbontásában); felületérzékeny felnagyítás"""
    L=mely(k); H,W=L.shape; GH,GW=f.shape; p=4; fp=np.hstack([f[:,-p:],f,f[:,:p]]).astype(np.float32)
    x=((np.arange(W)+.5)/W*GW-.5+p).astype(np.float32); y=np.clip((np.arange(H)+.5)/H*GH-.5,0,GH-1).astype(np.float32); X,Y=np.meshgrid(x,y)
    # a rácspontok mélysége: csak hasonló távolságú rácspontból vegyen értéket
    u,v=np.meshgrid((np.arange(GW)+.5)/GW,(np.arange(GH)+.5)/GH); LG=minta(L,dir_uv(u,v).reshape(-1,3)).reshape(GH,GW); LP=np.hstack([LG[:,-p:],LG,LG[:,:p]]).astype(np.float32)
    x0=np.floor(X).astype(int); y0=np.floor(Y).astype(int); fx=X-x0; fy=Y-y0; num=np.zeros((H,W),np.float32); den=np.zeros((H,W),np.float32)
    for dy in(0,1):
        for dx in(0,1):
            xi=np.clip(x0+dx,0,GW+2*p-1); yi=np.clip(y0+dy,0,GH-1); w=(fx if dx else 1-fx)*(fy if dy else 1-fy)+1e-4; w=w*np.exp(-.5*((LP[yi,xi]-L)/.12)**2)+1e-7*w; num+=w*fp[yi,xi]; den+=w
    return np.exp(L+np.log(G[k]['s'])+num/den)
def szellemkep(E,G,Dm):
    """két kép felületének eltérése az út felénél nézve (fok): ez látszana kettős képként"""
    ki={}
    for (a,b),e in E.items():
        if a not in G or b not in G or G[a]['resz']!=G[b]['resz'] or (a,b) in KM.ROSSZ: continue
        A,B=e['A'],e['B']; Pa=G[a]['p']+(A*np.exp(minta(np.log(Dm[a]),A))[:,None])@G[a]['R'].T; Pb=G[b]['p']+(B*np.exp(minta(np.log(Dm[b]),B))[:,None])@G[b]['R'].T; m=(G[a]['p']+G[b]['p'])/2
        n=lambda x:x/np.linalg.norm(x,axis=1,keepdims=True); ki[(a,b)]=float(np.median(np.degrees(np.arccos(np.clip((n(Pa-m)*n(Pb-m)).sum(1),-1,1)))))
    return ki
def tukorsik(G,D1):
    """a fürdőszobák tükre a fal síkjában legyen (különben séta közben kidudorodik) – a fürdő saját képén és az előtér képén is"""
    import furdopoz as FP; from furdopoz import EL,TUKOR,falpont
    for n,a in EL.items():
        b=n+'-furdo'
        if a not in D1 or b not in D1: continue
        u0,u1,v0,v1=TUKOR[n]; u0+=.004;u1-=.004;v0+=.006;v1-=.006; H,W=D1[b].shape; u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); m=((u>u0)&(u<u1)|(u+1<u1)&(u+1>u0))&(v>v0)&(v<v1); d=dir_uv(u,v)[m]; _,r=falpont(n,d); D1[b][m]=r
        # ugyanez az előtérből: a tükör négyszöge a térben, és a sugár metszéspontja a síkjával
        c=np.array([[u0,v0],[u1,v0],[u1,v1],[u0,v1]]); e=dir_uv(c[:,0]%1,c[:,1]); _,rr=falpont(n,e); P=((e*rr[:,None])@G[b]['R'].T+G[b]['p']-G[a]['p'])@G[a]['R']; nn=np.cross(P[1]-P[0],P[3]-P[0]); nn/=np.linalg.norm(nn); H,W=D1[a].shape; u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); d=dir_uv(u,v); q=(d@nn); t=(P[0]@nn)/np.where(np.abs(q)<1e-6,1e-6,q); X=d*t[...,None]; U,V=P[1]-P[0],P[3]-P[0]; x=((X-P[0])@U)/(U@U); y=((X-P[0])@V)/(V@V); m=(t>0)&(x>0)&(x<1)&(y>0)&(y<1)&(D1[a]>t*.93); D1[a][m]=t[m]; print('   tükör',n,'előtérben',int(m.sum()),'képpont')
if __name__=='__main__':
    E=pickle.load(open('graf2.pkl','rb')); G=pickle.load(open('helyek3.pkl','rb'))
    for k in G: G[k]['s']=G[k]['h']/(LP.PAD[k][0]*(1 if forras(k)=='mely' else np.exp(np.median(mely(k)))/np.median(np.load(f'mely/{k}.npy'))))
    from padlotav import padlo
    for k in ('korvett-bejarat','korvett-teraszajto','dingi-terasz','schooner-bejarat','schooner-terasz'): G[k]['s']=G[k]['h']/padlo(k)[1]   # az új (ajtóban, asztalon álló) helyeken a padlót a mélységtérképből keressük meg
    # a belső+kinti hálózatból összefűzött mélységű helyek léptéke a háromszögelt pontokból
    HP=pickle.load(open('haromszogelt.pkl','rb')) if os.path.exists('haromszogelt.pkl') else {}
    for k in [f[:-10] for f in os.listdir('kulso') if f.endswith('-mely3.npy')]+['korvett-teraszajto']:
        if k.startswith('fregatt-erkely'):          # erkély: a kamera alatti padló a biztos támpont (a közös pontok zöme a messzi kertben van)
            X=np.exp(mely(k)); H_,W_=X.shape; j=slice(int(.90*H_),int(.94*H_)); y=-np.cos(np.pi*(np.arange(H_)+.5)/H_)[j,None]; G[k]['s']=float(G[k]['h']/np.median(X[j]*y)); print('   lépték',k,'a kamera alatti padlóból %.3f'%G[k]['s']); continue
        if k in G and len(HP.get(k,()))>40:
            T=HP[k]; q=T[:,3]-minta(mely(k),T[:,:3]); g=np.exp(T[:,3])<9; o=np.argsort(q[g]); c=np.cumsum(np.minimum(T[g,4],np.percentile(T[g,4],80))[o]); s=float(np.exp(q[g][o][np.searchsorted(c,c[-1]/2)])); print('   lépték',k,'padlóból %.3f'%G[k]['s'],'háromszögelésből %.3f'%s,int(g.sum())); G[k]['s']=s
    S=mintak(E,G); F={}; D0={};D1={}; CSAK=sys.argv[1:]
    if CSAK: G={k:v for k,v in G.items() if any(k.startswith(c) for c in CSAK)}
    for k in G:
        f,n,m0,m1=mezo(k,G,S[k]); F[k]=f; D0[k]=np.exp(mely(k)+np.log(G[k]['s'])); D1[k]=alkalmaz(k,G,f); print(f'{k:22s} pontok {n:5d} mélységeltérés {100*m0:5.1f}% -> {100*m1:4.1f}%  mező {np.percentile(f,[2,50,98]).round(2).tolist()}',flush=True)
    tukorsik(G,D1); a=szellemkep(E,G,D0); b=szellemkep(E,G,D1); print('kettős kép (fok) előtte medián %.2f legrosszabb %.2f | utána medián %.2f legrosszabb %.2f'%(np.median(list(a.values())),max(a.values()),np.median(list(b.values())),max(b.values())))
    for p in sorted(b,key=lambda p:-b[p])[:12]: print('  ',p,round(a[p],2),'->',round(b[p],2))
    pickle.dump(F,open('mezok.pkl','wb')); os.makedirs('melyk',exist_ok=True)
    for k in G: np.save(f'melyk/{k}.npy',D1[k].astype(np.float32))
