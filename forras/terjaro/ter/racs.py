# a mélységtérképből rács: pontonként távolság + kis eltolás, hogy a rács pontosan a tárgyak szélére illeszkedjen (sima körvonal)
from kozos import *
import ctypes
W,H=1024,512
_L=ctypes.CDLL('/home/claude/build/ter/libszel.so'); _f=np.ctypeslib.ndpointer(np.float32,flags='C'); _L.igazit.argtypes=[_f,_f,ctypes.c_int,ctypes.c_int,ctypes.c_int,ctypes.c_int,ctypes.c_float,ctypes.c_float,_f]
def szelre(L,k,band=4,R=10,lam=.7):
    """a mélységugrások a kép valódi széleire kerülnek"""
    h,w=L.shape; im=cv2.imread(IMG+k+'.jpg'); im=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA); I=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32); I[...,0]*=.8; I[...,1:]=(I[...,1:]-128)*1.6; o=np.zeros_like(L); _L.igazit(np.ascontiguousarray(L),np.ascontiguousarray(I),h,w,band,R,.12,lam,o); return o
def pol(a,p): return np.hstack([a[:,-p:],a,a[:,:p]])
def elok(D,kx=17,ky=17,kep=None,tomor=0):
    """D: mélység (h×w, w=1024 vagy 2048) -> simított, éles szélű log-mélység ugyanabban a felbontásban"""
    h,w=D.shape; s=w//W; L=np.log(np.maximum(D,.05)).astype(np.float32); p=40*s; P=pol(L,p)
    if tomor: P=cv2.morphologyEx(P,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(tomor*s|1,tomor*s|1)))      # a széktámla léceinek közei: a szék egyetlen tömör alak lesz
    if kx: P=cv2.morphologyEx(P,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(kx*s|1,ky*s|1)))
    for _ in range(2 if s==1 else 4):   # a közeli és a távoli felület közti „lebegő” értékek a közelebbi oldalhoz kerülnek
        mn=cv2.erode(P,np.ones((3,3),np.uint8));mx=cv2.dilate(P,np.ones((3,3),np.uint8)); m=mx-mn>.10; P=np.where(m,np.where(P-mn<mx-P,mn,mx),P)
    P=cv2.medianBlur(P,5) if s>1 else cv2.medianBlur(P,3)
    P=P[:,p:-p].copy()
    if kep:
        for b in (4*s//2+1,2*s//2+1): P=szelre(P,kep,b,9 if s>1 else 6)
        P=cv2.medianBlur(pol(P,8),5 if s>1 else 3)[:,8:-8].copy()
    return P
def pontosel(P,M,B=17):
    """ahol a modell a mérvadó, ott a mélység pontosan a modellé (egyenes pultszél, falsarok, szekrény, ajtótok); a képre igazított szél csak a nem modellezett tárgyak körül marad meg.
    M: (a modell log-mélysége, hol a modell a mérvadó, a kész egyesített log-mélység)"""
    p=24; m,s,d=(pol(np.asarray(x,np.float32),p) for x in M); s=s>0; Q=pol(P,p); K=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n)); R=Q.copy()
    # a modell képpontjai; kivétel a nem modellezett, közelebbi tárgy képre igazított széle
    t0=cv2.erode(np.where(s,99.,d).astype(np.float32),K(11)); targy=s&(Q<m-.07)&(np.abs(t0-Q)<.12); R[s&~targy]=m[s&~targy]
    # a modell élein túl, a nem modellezett távolabbi felületre „átfolyt” közeli mélység visszakerül a távolira
    k3=np.ones((3,3),np.uint8); a,b=cv2.erode(m,k3),cv2.dilate(m,k3); el=(b-a>.07)&(m-a<.4*(b-a))&s; n,cc,st,_=cv2.connectedComponentsWithStats(cv2.dilate(el.astype(np.uint8),k3)); el&=st[cc,cv2.CC_STAT_AREA]>40
    kd=cv2.erode(np.where(el,m,99.).astype(np.float32),K(B)); td=cv2.dilate(np.where(el,b,-99.).astype(np.float32),K(B)); sav=(kd<90)&(td>-90); t=(kd+td)/2; x=sav&~s&(m>=t)&(R<t)&(R>kd-.07); R[x&(d>=t)]=d[x&(d>=t)]
    y=x&(d<t); F=cv2.dilate(np.where(~s&(R>=t),R,-99.).astype(np.float32),K(B)); g=y&(F>-90); R[g]=np.minimum(F[g],m[g]); g=y&~(F>-90); R[g]=m[g]; return R[:,p:-p]
def racs(D,kx=17,ky=17,eltol=True,kusz=.12,kep=None,modell=None):
    # a modellel pontosított fotókon elég a kisebb simítás: a székek, tárgyak külön, tömör alakok maradnak
    L=elok(D,9,9,kep,9) if modell is not None else elok(D,kx,ky,kep); L=pontosel(L,modell) if modell is not None else L; h,w=L.shape; s=w/W; p=12*int(s); P=pol(L,p); gx,gy=np.meshgrid(np.arange(W),np.arange(H)); X=(gx*s-.5+p).astype(np.float32); Y=(gy/(H-1)*h-.5).astype(np.float32)
    S=lambda x,y,i=cv2.INTER_NEAREST: cv2.remap(P,x.astype(np.float32),np.clip(y,0,h-1).astype(np.float32),i,borderMode=cv2.BORDER_REPLICATE)
    v0=S(X,Y); vl=S(X,Y,cv2.INTER_LINEAR); r=int(np.ceil(1.25*s)); K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)); mn=cv2.erode(P,K);mx=cv2.dilate(P,K); a=cv2.remap(mn,X,np.clip(Y,0,h-1),cv2.INTER_NEAREST);b=cv2.remap(mx,X,np.clip(Y,0,h-1),cv2.INTER_NEAREST)
    el=(b-a)>kusz; t=(a+b)/2; kozel=v0<t; Z=np.where(np.abs(vl-v0)<.03,vl,v0); dx=np.zeros((H,W),np.float32);dy=np.zeros((H,W),np.float32)
    if eltol:
        j,i=np.nonzero(el&(gy>8)&(gy<H-9)); xs=X[j,i];ys=Y[j,i];tt=t[j,i];kk=kozel[j,i]; N=24; an=np.arange(N)*2*np.pi/N; st=np.arange(.125,1.26,.125)*s; best=np.full(len(j),9.,np.float32); 
        # irányonként az első átlépés távolsága; a legközelebbi átlépés iránya a szél normálisa
        TA=np.zeros((N,len(j)),np.float32)+9
        for n in range(N):
            talalt=np.zeros(len(j),bool)
            for q in st:
                C=256; x=xs+np.cos(an[n])*q; y=ys+np.sin(an[n])*q; m=(len(x)+C-1)//C; xx=np.zeros(m*C,np.float32);yy=np.zeros(m*C,np.float32); xx[:len(x)]=x;yy[:len(y)]=y; v=cv2.remap(P,xx.reshape(m,C),np.clip(yy,0,h-1).reshape(m,C),cv2.INTER_NEAREST).ravel()[:len(x)]
                uj=(~talalt)&((v<tt)!=kk); TA[n][uj]=q/s; talalt|=uj
        # normális: a legközelebbi átlépések súlyozott iránya
        w_=np.exp(-((TA-TA.min(0))/.10)**2)*(TA<8.9); cx=(w_*np.cos(an)[:,None]).sum(0); cy=(w_*np.sin(an)[:,None]).sum(0); nn=np.hypot(cx,cy)+1e-6; ok=(TA.min(0)<1.2)&(nn/np.maximum(w_.sum(0),1e-6)>.6); d=np.clip(TA.min(0)-.0625-.06,0,.95)
        dx[j,i]=np.where(ok,cx/nn*d,0); dy[j,i]=np.where(ok,cy/nn*d,0)
    Z[0]=Z[0].mean();Z[-1]=Z[-1].mean(); return np.exp(Z).astype(np.float32),dx,dy
