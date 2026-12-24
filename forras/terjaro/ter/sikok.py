# A fotók mélységének síkokra illesztése: padló, mennyezet, falak (a ház falirányai szerint) és más nagy sík felületek (nyitott ajtólap, szekrény) –
# séta közben az egyenes vonalak így egyenesek maradnak, a falak nem hullámoznak. A felületek határa a fotó valódi széleihez igazodik.
# (darabonként sík mélység, költségtérfogat-szűréssel: minden képponthoz az a sík, amelyik a legjobban illik, a képhez igazodó simítással)
from kozos import *
import pickle,sys,time
XG=cv2.ximgproc
SZABAD={'kert','utca','biciklik','sup','kapu','steg','steg-viz','emelet'}     # kinti, sík falak nélküli helyek és a lépcső felső fotója: marad a mért mélység
BELM=2.555      # belmagasság (m): 13 szobasarokból mérve; a gépi becslés a sima mennyezetet 5–25%-kal magasabbra tette
BELMAG={'folyoso-fregatt':[2.92],'folyoso-kaloz':[2.92],'emeleti-terasz':[2.92],'fregatt-bejarat':[BELM,2.92],'kaloz-bejarat':[BELM,2.92],'korvett-terasz':[2.65],'korvett-teraszajto':[BELM,2.65],'fregatt-erkely':[2.563-.02],'fregatt-erkely2':[2.563-.02],'fregatt-erkely-halo':[2.563-.02],'lepcsohaz':[],'oldal-bejaro':[],'hatso-lepcso':[]}
def mennyezetek(k,h,CS):
    """a talált mennyezetsíkok a ház ismert belmagasságára igazítva"""
    M=BELMAG.get(k,[BELM]); ki={}
    for s,m in CS:
        t=[b-h for b in M if abs(np.log(s/(b-h)))<.42]; c=min(t,key=lambda x:abs(np.log(s/x))) if t else s; ki[c]=ki.get(c,0)+m
    if k not in BELMAG and k in SC and not ki: ki[BELM-h]=.004
    return sorted(ki.items(),key=lambda q:-q[1])
def gomb(W,H): u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); return dir_uv(u,v).astype(np.float32),np.sin(np.pi*v).astype(np.float32)
def normalis(D,W=512,H=256,q=3):
    L=cv2.resize(np.log(D),(W,H),interpolation=cv2.INTER_AREA); L=cv2.GaussianBlur(np.hstack([L[:,-16:],L,L[:,:16]]),(0,0),1.0)[:,16:-16]; d,s=gomb(W,H); P=d*np.exp(L)[...,None]
    Pu=np.roll(P,-q,1)-np.roll(P,q,1); Pv=np.zeros_like(P); Pv[q:-q]=P[2*q:]-P[:-2*q]; n=np.cross(Pu,Pv); n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9; n*=-np.sign((n*P).sum(-1,keepdims=True)); return n.astype(np.float32),P,s
def csucsok(s,w,mini,elny=.13,sav=(.10,.08,.07),db=9,lo=.12,hi=40.,bn=.01):
    """egy irányban a síkok távolságai (súlyozott hisztogram csúcsai)"""
    ki=[]; l=np.log(np.clip(s,lo,hi)); w=w.copy(); n=int(np.log(hi/lo)/bn)+1; K=np.exp(-.5*(np.arange(-9,10)/3.)**2); K/=K.sum()
    for _ in range(db):
        H_=np.bincount(((l-np.log(lo))/bn).astype(int).ravel(),weights=w.ravel(),minlength=n+2); S=np.convolve(H_,K,'same'); i=S.argmax(); s0=lo*np.exp((i+.5)*bn)
        for t in sav:
            g=np.abs(l-np.log(s0))<t; 
            if w[g].sum()<=0: break
            o=np.argsort(l[g]); c=np.cumsum(w[g][o]); s0=float(np.exp(l[g][o][np.searchsorted(c,c[-1]/2)]))
        g=np.abs(l-np.log(s0))<sav[-1]; m=float(w[g].sum())
        if m<mini: break
        ki.append((s0,m)); w[np.abs(l-np.log(s0))<elny]=0
    return ki
def sikjai(k,D,c,R,h):
    """[(egységvektor a kamerától a sík felé, távolság, név)]"""
    n,P,sa=normalis(D); sa=sa/sa.sum(); up=R.T@np.array([0,1.,0]); a0=np.array([np.cos(np.radians(c)),0,np.sin(np.radians(c))]); a0-=up*(a0@up); a0/=np.linalg.norm(a0); a1=np.cross(up,a0); S=[]
    szabad=np.ones(sa.shape,bool)
    for nev,w in (('padló',-up),('mennyezet',up),('fal0',a0),('fal180',-a0),('fal90',a1),('fal270',-a1)):
        ag=-(n@w); s=P@w; ww=np.where((ag>.9)&(s>.12),sa*np.clip((ag-.9)/.06,0,1),0)
        if nev=='padló': CS=[(h,float(ww[np.abs(np.log(np.maximum(s,.05)/h))<.07].sum()))]+[('b',*q) for q in csucsok(s,np.where((s>.80*h)&(s<1.35*h),0,ww),.0025,.09,(.06,.05,.04),5) if not .78*h<q[0]<1.38*h]
        elif nev=='mennyezet': CS=mennyezetek(k,h,csucsok(s,ww,.004,.22,(.15,.12,.10),2))
        else: CS=csucsok(s,ww,.003)
        for q in CS:
            butor=len(q)==3; s0,m=q[-2:]; S.append((w,s0,'bútorlap' if butor else nev,m,.042 if butor else .16 if nev=='mennyezet' else .10 if nev=='padló' else .07)); szabad&=~((ag>.80)&(np.abs(np.log(np.maximum(s,.05)/s0))<.12))
    # ferde függőleges síkok: nyitott ajtólap, kihajtott ablak
    f=np.abs(n@up)<.2; w=np.where(szabad&f&(np.linalg.norm(P,axis=-1)<9),sa,0)
    for _ in range(5):
        if w.sum()<.002: break
        e0=n@a0; e1=n@a1; az=np.degrees(np.arctan2(e1,e0))%360; s=-(n*P).sum(-1); hh=np.zeros((120,300)); i=(az/3).astype(int)%120; j=np.clip((np.log(np.clip(s,.12,30)/.12)/.02).astype(int),0,299); np.add.at(hh,(i.ravel(),j.ravel()),w.ravel()); hh=cv2.GaussianBlur(np.vstack([hh[-6:],hh,hh[:6]]),(0,0),1.3)[6:-6]; ii,jj=np.unravel_index(hh.argmax(),hh.shape)
        an=np.radians(ii*3+1.5); nn=np.cos(an)*a0+np.sin(an)*a1; s0=.12*np.exp((jj+.5)*.02); jo=False
        for t in (.08,.05,.03):
            s1=-(P@nn); g=(w>0)&(np.abs(np.log(np.maximum(s1,.03)/s0))<t)&(n@nn>.9)
            if w[g].sum()<.0008: break
            X=np.c_[(P[g]@a0),(P[g]@a1)]; q=w[g]; mu=(X*q[:,None]).sum(0)/q.sum(); Y=(X-mu)*np.sqrt(q)[:,None]; _,_,V=np.linalg.svd(Y,full_matrices=False); m2=V[1]; m2=m2*(-np.sign(mu@m2)); nn=m2[0]*a0+m2[1]*a1; s0=float(-(mu@m2)); jo=True
        g=(w>0)&(np.abs(np.log(np.maximum(-(P@nn),.03)/max(s0,.03)))<.05)&(n@nn>.88); m=float(w[g].sum()); w[g]=0
        if jo and g.any():
            e_=np.cross(nn,up); x_=P[g]@e_; y_=P[g]@up; q_=lambda t:float(np.percentile(t,96)-np.percentile(t,4)); jo=q_(x_)<1.25 and q_(y_)<2.35
        if jo and m>.0025 and s0>.1: S.append((-nn,s0,'ferde %.0f°'%((np.degrees(np.arctan2(-nn@a1,-nn@a0)))%360),m,.045))
        elif m<.0005: w[max(0,0):][...]=np.where((az//3==ii),0,w)
    return S
def simit(k,D,S,r=7,eps=.0009,cnp=1.15,be=None):
    """D (1024×2048) -> síkokra illesztett mélység, címketérkép (0: nem sík)"""
    H,W=D.shape; p=48; pol=lambda a:np.concatenate([a[:,-p:],a,a[:,:p]],1); d,_=gomb(W,H); I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(W,H),interpolation=cv2.INTER_AREA) if be is None else be; G=XG.createGuidedFilter(pol(I).astype(np.float32)/255,r,eps)
    n,_,_=normalis(D); L=np.log(D).astype(np.float32); best=np.full((H,W+2*p),cnp,np.float32); lab=np.zeros((H,W+2*p),np.uint8); E=pol(D.astype(np.float32)).copy()
    for i,(w,s0,nev,m,tu) in enumerate(S):
        c=d@w.astype(np.float32); jo=c>.02; Lp=np.where(jo,np.log(s0/np.maximum(c,.02)),9).astype(np.float32); tol=np.sqrt(tu**2+(.010/np.maximum(c,.02))**2); tol=np.minimum(tol,.16); a=cv2.resize(-(n@w.astype(np.float32)),(W,H),interpolation=cv2.INTER_LINEAR)
        C=np.minimum(np.abs(L-Lp)/tol,3.)+np.clip((.80-a)/.35,0,1.)*.9; C=np.where(jo,C,4.).astype(np.float32); F=G.filter(pol(C)); u=F<best; best[u]=F[u]; lab[u]=i+1; E[u]=pol(np.exp(Lp))[u]
    lab=lab[:,p:-p]; E=E[:,p:-p]
    # apró szigetek vissza a környezetükhöz
    for i in range(0,len(S)+1):
        m=(lab==i).astype(np.uint8); z,cc,st,_=cv2.connectedComponentsWithStats(m,connectivity=4)
        for j in range(1,z):
            if st[j,4]<(60 if i else 110):
                x,y,ww,hh=st[j,:4]; x0,x1,y0,y1=max(0,x-3),min(W,x+ww+3),max(0,y-3),min(H,y+hh+3); q=cc[y0:y1,x0:x1]==j; ring=(cv2.dilate(q.astype(np.uint8),np.ones((3,3),np.uint8))>0)&~q; t=np.bincount(lab[y0:y1,x0:x1][ring],minlength=len(S)+1); b=int(t.argmax()) if t.sum() else i
                if b!=i:
                    lab[y0:y1,x0:x1][q]=b; dd=d[y0:y1,x0:x1][q]
                    if b: E[y0:y1,x0:x1][q]=S[b-1][1]/np.maximum(dd@S[b-1][0].astype(np.float32),.02)
                    else: E[y0:y1,x0:x1][q]=D[y0:y1,x0:x1][q]
    # a nem sík tárgyak széle: a becslés elmosódott pereme helyett a tárgy belsejének értéke
    np_=(lab==0).astype(np.uint8); mag=cv2.erode(np.hstack([np_[:,-8:],np_,np_[:,:8]]),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))[:,8:-8]>0; per=(np_>0)&~mag
    if mag.any():
        dist,lb=cv2.distanceTransformWithLabels((~mag).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ert=np.zeros(lb.max()+1,np.float32); ert[lb[mag]]=D[mag]; X=ert[lb]; u=per&(dist<7); E[u]=np.where(np.abs(np.log(X[u]/D[u]))<.5,X[u],D[u])
    return E,lab
def kiterjeszt(r,w,L,ax=24,bl=.11,s=(1.6,1.6,1.3)):
    """a helyesbítés (log szorzó) átvitele a hasonló távolságú szomszédos felületekre: háromdimenziós (irány, távolság) rács"""
    H,W=L.shape; gw,gh=W//ax,H//ax+2; lo=float(np.percentile(L,.2)); gl=int((min(float(np.percentile(L,99.8)),4.)-lo)/bl)+3; y,x=np.mgrid[0:H:2,0:W:2]; z=np.clip((L[::2,::2]-lo)/bl,0,gl-1.001)+0.; xi=(x/ax+.5).astype(int)%gw; yi=np.clip((y/ax+.5).astype(int),0,gh-1); zi=np.clip((z+.5).astype(int),0,gl-1); ix=(zi*gh+yi)*gw+xi; n=gl*gh*gw; ww=w[::2,::2]
    A=np.bincount(ix.ravel(),weights=(r[::2,::2]*ww).ravel(),minlength=n).reshape(gl,gh,gw); B=np.bincount(ix.ravel(),weights=ww.ravel(),minlength=n).reshape(gl,gh,gw)
    from scipy.ndimage import gaussian_filter,map_coordinates
    g=lambda a:gaussian_filter(a,(s[2],s[1],s[0]),mode=('nearest','nearest','wrap')); A,B=g(A),g(B); y,x=np.mgrid[0:H,0:W]; co=np.stack([np.clip((L-lo)/bl,0,gl-1),y/ax,x/ax]).reshape(3,-1).astype(np.float32); f=lambda a:map_coordinates(a,co,order=1,mode='grid-wrap').reshape(H,W); b=f(B); return (f(A)/(b+.35)).astype(np.float32),b.astype(np.float32)
def pontos(S,lab,T,h):
    """a síkok távolsága a háromszögelt (több fotón mért) pontokból"""
    if not len(T): return S
    d=T[:,:3]; z=np.exp(T[:,3]); u,v=uv_dir(d); H,W=lab.shape; l=lab[np.clip((v*H).astype(int),0,H-1),(u*W).astype(int)%W]; ki=[]
    for i,q in enumerate(S):
        w,s0,nev,m,tu=q; c=d@w; g=(l==i+1)&(c>.12); 
        if nev in('padló','mennyezet') or g.sum()<10: ki.append(q); continue
        s=np.log(np.maximum(z[g]*c[g],.05)/s0); wt=np.minimum(T[g,4],np.percentile(T[g,4],80))*c[g]**2
        for t in (.25,.12,.07):
            j=np.abs(s)<t
            if j.sum()<8: break
            o=np.argsort(s[j]); cs=np.cumsum(wt[j][o]); e=float(s[j][o][np.searchsorted(cs,cs[-1]/2)]); s=s-e; s0*=np.exp(e)
        ki.append((w,s0,nev,m,tu))
    return ki
def elkep(k,W=2048,H=1024,hossz=45):
    """a fotón látható összefüggő élek (a vakolat, szövet apró mintája nem számít élnek)"""
    I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(W,H),interpolation=cv2.INTER_AREA); L=cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(np.float32); e=np.zeros((H,W+64),np.uint8)
    for c,sz in ((0,1.),(1,1.4),(2,1.4)):
        x=cv2.GaussianBlur(np.hstack([L[:,-32:,c],L[:,:,c],L[:,:32,c]]),(0,0),1.7); dx,dy=[(cv2.Sobel(x,cv2.CV_32F,a,b)*8*sz).clip(-32000,32000).astype(np.int16) for a,b in((1,0),(0,1))]; e|=cv2.Canny(dx,dy,48,96,L2gradient=True)
    z,cc,st,_=cv2.connectedComponentsWithStats((e>0).astype(np.uint8),connectivity=8); jo=np.r_[False,st[1:,4]>=hossz]; return cv2.dilate(jo[cc].astype(np.uint8),np.ones((5,5),np.uint8))[:,32:-32]
def osszevon(k,D,X,S,lab,T,g,Q=None):
    """egy összefüggő, látható él nélküli folt (falmező) irányonként csak egyetlen sík lehet: hullámos mélységnél a több fotón mért pontok döntik el, melyik"""
    H,W=lab.shape; d,_=gomb(W,H); n=len(S); X=X.copy(); valt=0; p=40; pol=lambda a:np.hstack([a[:,-p:],a,a[:,:p]])
    Dp=[None]+[np.minimum(q[1]/np.maximum(d@q[0].astype(np.float32),.02),80).astype(np.float32) for q in S]; jo=lambda i:S[i-1][2]!='padló'; bl=lambda i:S[i-1][2]=='bútorlap'
    if len(T): u,v=uv_dir(T[:,:3]); ty=np.clip((v*H).astype(int),0,H-1); tx=(u*W).astype(int)%W; tz=np.exp(T[:,3]); tl=lab[ty,tx]; egy=lambda m,q:float(np.exp(-(np.log(np.maximum(tz[m]*(T[m,:3]@q[0]),.03)/q[1])/.022)**2).sum())
    else: egy=lambda m,q:0.
    tam=[0]+[egy(tl==i+1,q) if len(T) else 0. for i,q in enumerate(S)]
    z,cc,st,_=cv2.connectedComponentsWithStats((pol(g)==0).astype(np.uint8),connectivity=4); cc=cc[:,p:-p]; ter=np.bincount(cc.ravel(),minlength=z)
    for c in np.argsort(-ter):
        if ter[c]<700: break
        if c==0: continue
        y0,x0=0,0; m=cc==c; l=lab[m]; h_=np.bincount(l,minlength=n+1); J=[i for i in range(1,n+1) if jo(i) and h_[i]>max(60,.004*ter[c])]
        if not J: continue
        if len(T): mm=cv2.dilate(m.astype(np.uint8),np.ones((21,21),np.uint8))>0; tb=mm[ty,tx]
        tc={i:egy(tb&((tl==i)|(tl==0)),S[i-1]) if len(T) else 0. for i in J}; pt=lambda i:tc[i]+.35*tam[i]+6*h_[i]/ter[c]-(1e3 if 'ferde' in S[i-1][2] else 0); marad=[]
        for i in sorted(J,key=lambda i:-pt(i)):
            t=[a for a in marad if S[a-1][0]@S[i-1][0]>.80 and bl(a)==bl(i)]
            if t and bl(i) and abs(np.log(S[t[0]-1][1]/S[i-1][1]))>.17: marad.append(i); continue
            if not t:
                # merőleges síknak vett hullám a falmező közepén: mért pont nem támasztja alá, kisebb, és a fal síkjához közel van
                a=marad[0] if marad else 0
                if a and not bl(a) and not bl(i) and h_[i]<.35*h_[a] and tc[i]<.15*tc[a]+2 and S[a-1][2]!='mennyezet' and S[i-1][2]!='mennyezet':
                    mi=m&(lab==i)
                    if np.median(np.abs(np.log(Dp[a][mi]/X[mi])))<.30: X[mi]=Dp[a][mi]; valt+=int(mi.sum()); continue
                marad.append(i); continue
            a=t[0]; mi=m&(lab==i); r=np.abs(np.log(Dp[a][mi]/Dp[i][mi]))
            if np.median(r)>.45 or (tc[i]>18 and len(T) and egy(tb&(tl==i),S[a-1])<.3*tc[i] and h_[i]>.12*ter[c]): marad.append(i); continue      # tényleg külön felület
            X[mi]=Dp[a][mi]; valt+=int(mi.sum())
        # a falmező „lebegő” pontjai a mező síkjai közül a közelebbire (szobasarok)
        m0=m&(lab==0); fm=[i for i in marad if not bl(i)]
        if fm and m0.sum()>40 and h_[0]<.7*ter[c]:
            Qm=np.stack([Dp[i][m0] for i in fm]).min(0); r=np.abs(np.log(Qm/X[m0]))
            if np.median(r)<.30: t=X[m0]; X[m0]=np.where(r<.42,Qm,t); valt+=int((r<.42).sum())
    B=[i for i in range(1,n+1) if bl(i)]; ta=np.bincount(lab.ravel(),minlength=n+1)
    for i in sorted(B,key=lambda i:ta[i]+400*tam[i]):
        mi=(lab==i); 
        if not mi.any(): continue
        kz=lab[(cv2.dilate(pol(mi.astype(np.uint8)),np.ones((13,13),np.uint8))[:,p:-p]>0)&~mi]; o=[(int((kz==a).sum()),a) for a in B if a!=i and ta[a]+400*tam[a]>ta[i]+400*tam[i] and abs(np.log(S[a-1][1]/S[i-1][1]))<.17]
        if o and max(o)[0]>60: a=max(o)[1]; X[mi]=Dp[a][mi]; valt+=int(mi.sum())
    zz,c2,s2,_=cv2.connectedComponentsWithStats(pol((lab==0).astype(np.uint8)),connectivity=4); c2=c2[:,p:-p]; ter2=np.bincount(c2.ravel(),minlength=zz)
    hv=[(c2[:,:-1],lab[:,1:]),(c2[:,1:],lab[:,:-1]),(c2[:-1],lab[1:]),(c2[1:],lab[:-1])]; tab=np.zeros((zz,n+1),np.int64)
    for a,b in hv: q=(a>0)&(b>0); np.add.at(tab,(a[q],b[q]),1)
    for j in np.nonzero((ter2>40)&(ter2<60000))[0]:
        if j==0: continue
        t=tab[j]; i=int(t.argmax())
        if t.sum()<12 or t[i]<.80*t.sum() or S[i-1][2] in('padló','bútorlap') or 'ferde' in S[i-1][2]: continue
        q=c2==j; r=np.abs(np.log(Dp[i][q]/X[q]))
        if np.median(r)<.30: X[q]=np.where(r<.5,Dp[i][q],X[q]); valt+=int(q.sum())
    return X,valt
def szelek(k,E,lab,D,X,S):
    """a felületek közti elmosódott átmenet („lebegő” pontok, pl. az ajtótok szélén): minden pont az egyik vagy a másik felülethez kerül; a határ a mélységugrás legmeredekebb, a fotón is látható vonala"""
    from skimage.segmentation import watershed
    H,W=lab.shape; p=48; pol=lambda a:np.concatenate([a[:,-p:],a,a[:,:p]],1); L=cv2.GaussianBlur(pol(np.log(D).astype(np.float32)),(0,0),1.2); gx=cv2.Sobel(L,cv2.CV_32F,1,0)/8; gy=cv2.Sobel(L,cv2.CV_32F,0,1)/8; g=np.hypot(gx,gy)
    I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(W,H),interpolation=cv2.INTER_AREA); Q=cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(np.float32); e=np.zeros_like(g)
    for c in range(3): x=cv2.GaussianBlur(pol(Q[...,c]),(0,0),1.); e=np.maximum(e,np.hypot(cv2.Sobel(x,cv2.CV_32F,1,0),cv2.Sobel(x,cv2.CV_32F,0,1))/8*(1 if c==0 else 1.4))
    e=np.clip(e/6,0,1); l=pol(lab).astype(np.int32); n=len(S); K=np.ones((3,3),np.uint8)
    atm=(l==0)&(cv2.dilate((g>.011).astype(np.uint8),K,iterations=2)>0)                       # átmeneti (meredek) pontok a nem sík részen
    targy=((l==0)&~atm).astype(np.uint8); targy=cv2.morphologyEx(targy,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))); z,cc,st,_=cv2.connectedComponentsWithStats(targy,connectivity=4)
    M=np.zeros_like(l); 
    for i in range(1,n+1):
        m=(l==i).astype(np.uint8)
        if m.any(): M[cv2.erode(m,K,iterations=2)>0]=i
    big=np.r_[False,st[1:,4]>=90]; t=big[cc]; M[t]=n+cc[t]
    R=watershed(g*(1+1.5*e)+.004*e,M); uj=np.where(l>0,l,R)                                     # a már síkhoz sorolt pontok maradnak
    ki=E.copy(); d,_=gomb(W,H)
    # síkba zárt keskeny folt (pl. az ajtólap közepén): ha közel esik a síkhoz, oda tartozik
    hv=[(uj[:,:-1],uj[:,1:]),(uj[:,1:],uj[:,:-1]),(uj[:-1],uj[1:]),(uj[1:],uj[:-1])]; tab=np.zeros((z,n+1),np.int64)
    for a,b in hv: q=(a>n)&(b<=n)&(b>0); np.add.at(tab,(a[q]-n,b[q]),1)
    ter=np.bincount((uj[uj>n]-n).ravel(),minlength=z)
    for j in np.nonzero((ter>0)&(ter<30000))[0]:
        t_=tab[j]; i=int(t_.argmax())
        if i==0 or t_[i]<.72*max(1,t_.sum()): continue
        yy,xx=np.nonzero(uj[:,p:-p]==n+j)
        if not len(yy): continue
        r=np.abs(np.log(S[i-1][1]/np.maximum(d[yy,xx]@S[i-1][0].astype(np.float32),.02)/X[yy,xx]))
        if np.median(r)<.17: uj[uj==n+j]=i; t=t&~(cc==j)
    u=uj[:,p:-p]; v=(lab==0)
    for i in range(1,n+1):
        m=v&(u==i)
        if m.any(): c=d[m]@S[i-1][0].astype(np.float32); Dp=S[i-1][1]/np.maximum(c,.02); jo=(c>.03)&(np.abs(np.log(Dp/X[m]))<1.1); y=np.nonzero(m); ki[y[0][jo],y[1][jo]]=Dp[jo]; lab=lab.copy() if not lab.flags.writeable else lab; lab[y[0][jo],y[1][jo]]=i
    # tárgyakhoz sorolt átmeneti pontok: a tárgy legközelebbi biztos pontjának távolsága
    tm=t[:,p:-p]; m=v&(u>n)&~tm
    if tm.any() and m.any():
        Xp=pol(X); _,lb=cv2.distanceTransformWithLabels((~t).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ert=np.zeros(lb.max()+1,np.float32); ert[lb[t]]=Xp[t]; ki[m]=ert[lb][:,p:-p][m]
    return ki,lab
def szamol(k,D,G,V,T=None,korok=5):
    import vonalas as VO; VG=VO.vilagos(k)
    c=V[k][0]; L0=np.log(D).astype(np.float32); X=D; g=elkep(k); T=np.zeros((0,5)) if T is None else T
    for kor in range(korok):
        S=sikjai(k,X,c,G[k]['R'],G[k]['h']); E,lab=simit(k,X,S); S=pontos(S,lab,T,G[k]['h']); S,naplo=VO.merd(k,S,lab,T,G[k]['R'],G[k]['h'],VG); E,lab=simit(k,X,S)
        r=np.log(E)-L0; f,b=kiterjeszt(np.clip(r,-.8,.8),(lab>0).astype(np.float32),L0); X=np.where(lab>0,E,np.exp(L0+f)).astype(np.float32); Z=X
        if kor==korok-1: break
        X,valt=osszevon(k,D,X,S,lab.copy(),T,g)
        if kor and valt<400: break
    Z,lab=szelek(k,Z,lab.copy(),D,Z,S)
    return Z,lab,S
def szinek(S):
    """padló zöld, mennyezet kék, bútorlap sárga, falak irányonként más színárnyalat (távolság szerint világosabb), ferde szárny lila"""
    ki=[(0,0,0)]
    for q in S:
        n=q[2]; f=min(1.,.45+.18*np.log(1+q[1])); h,s_=(60,150) if n=='padló' else (100,150) if n=='mennyezet' else (28,230) if n=='bútorlap' else (145,230) if 'ferde' in n else ({'fal0':0,'fal90':12,'fal180':165,'fal270':85}[n]+int(5*np.sin(9*q[1])),210); ki.append(tuple(int(x) for x in cv2.cvtColor(np.uint8([[[h%180,s_,int(255*f)]]]),cv2.COLOR_HSV2BGR)[0,0]))
    return np.array(ki,np.uint8)
if __name__=='__main__':
    G=pickle.load(open('helyek3.pkl','rb')); V=pickle.load(open('vonalirany.pkl','rb')); TP=pickle.load(open('haromszogelt.pkl','rb')); os.makedirs('melys',exist_ok=True); 
    for k in sys.argv[1:] or [k for k in G if k not in SZABAD]:
        t=time.time(); D=np.load(f'melyk/{k}.npy').astype(np.float32); E,lab,S=szamol(k,D,G,V,TP.get(k)); np.save(f'melys/{k}.npy',E.astype(np.float32)); np.savez_compressed(f'siklab/{k}.npz',lab=lab,w=np.array([q[0] for q in S]),s=np.array([q[1] for q in S]),nev=np.array([q[2] for q in S]),m=np.array([q[3] for q in S])); r=np.abs(np.log(E/D))[lab>0]
        print(f'{k:20s} sík: {100*(lab>0).mean():.0f}%  eltérés a becsülttől: medián {100*np.median(r):.1f}%  '+', '.join('%s %.2f'%(q[2],q[1]) for q in S),'  %.1f s'%(time.time()-t),flush=True)
        I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(2048,1024),interpolation=cv2.INTER_AREA); cv2.imwrite(f'/tmp/sik-{k}.jpg',cv2.resize(np.where((lab>0)[...,None],(I*.55+szinek(S)[lab]*.45).astype(np.uint8),(cv2.cvtColor(cv2.cvtColor(I,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR)*.45).astype(np.uint8)),(1500,750),interpolation=cv2.INTER_AREA),[1,85])
