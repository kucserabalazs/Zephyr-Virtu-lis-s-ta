# Két belső ajtóban álló fotó (Fregatt és Schooner hálóajtó) közeli felületei pontos síkokból: tok, ajtólap, szekrényoldal, ajtófal.
# Saját tér: D előre (az ajtó síkjára merőlegesen, a panoráma u0 iránya), s jobbra (növekvő u), y felfelé, méterben, a kamerához képest.
from kozos import *
P2=2*np.pi
KAM={'fregatt-halo-ajto':dict(u0=.7727,h=1.526),'schooner-haloajto':dict(u0=.262,h=1.594)}
def teglalapok(k):
    """[(név, (s,D) kezdet, (s,D) vég, y alul, y felül)] álló síkok és [(név, y, s0, s1, D0, D1)] fekvők"""
    h=KAM[k]['h']
    if k=='fregatt-halo-ajto':
        T=.495; A=[('tok jobb',(.3536,-.051),(.3536,.0285),-h,T),('tok bal',(-.301,-.0558),(-.301,.028),-h,T),('ajtólap',(.377,.071),(.377,.81),-h+.01,.536),('rés',(.3536,.0285),(.377,.071),-h,T+.03),('szekrény',(-.65,.060),(-.65,.604),-h,.419)]
        B=[('tok felül',T,-.301,.3536,-.0535,.0285)]
    else:
        T=.447; d=.112; A=[('tok bal',(-.3028,d),(-.3028,.1958),-h,T),('tok jobb',(.4067,d),(.4067,.1958),-h,T),('szegély bal',(-.362,.107),(-.3028,.107),-h,T+.06),('szegély fent',(-.362,.107),(.44,.107),T,T+.06),('fal bal',(-2.2,.118),(-.362,.118),-h,.961),('fal fent',(-.362,.118),(1.3,.118),T+.06,.961),('ajtólap',(.4285,.0872),(.872,-.489),-h+.01,.455),('rés',(.4067,d),(.4285,.0872),-h,T)]
        B=[('tok felül',T,-.3028,.4067,d,.1958)]
    return A,B
def tengely(k): a=P2*KAM[k]['u0']; return np.array([np.cos(a),0,np.sin(a)]),np.array([-np.sin(a),0,np.cos(a)])
def felulet(k,d):
    n,e=tengely(k); A,B=teglalapok(k); best=np.full(d.shape[:2],np.inf); ix=np.zeros(d.shape[:2],np.uint8); H=lambda p,y:e*p[0]+n*p[1]+np.array([0,y,0]); Q=[(H(p,y0),H(q,y0)-H(p,y0),np.array([0,y1-y0,0])) for _,p,q,y0,y1 in A]+[(H((s0,d0),y),H((s1,d0),y)-H((s0,d0),y),H((s0,d1),y)-H((s0,d0),y)) for _,y,s0,s1,d0,d1 in B]
    for i,(P0,a,b) in enumerate(Q):
        m=np.cross(a,b); den=d@m; t=(P0@m)/np.where(np.abs(den)<1e-9,1e-9,den); X=d*np.where((t>0)&(t<1e3),t,0)[...,None]-P0; aa,bb=a@a,b@b; q=(X@a)/aa; r=(X@b)/bb; jo=(t>.02)&(q>=0)&(q<=1)&(r>=0)&(r<=1)&(t<best); best[jo]=t[jo]; ix[jo]=i+1
    return best,ix
def beilleszt(k,D,mennyezet=2.555):
    """a mélységtérkép közeli felületei a modellből; a padló és a mennyezet pontos sík, a modell szélei mellett a mögöttes felület tiszta értéke"""
    H,W=D.shape; u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); d=dir_uv(u,v); F,ix=felulet(k,d); hit=np.isfinite(F); D=D.astype(np.float32); h=KAM[k]['h']; c=mennyezet-h
    pl=np.where(d[...,1]<-.2,h/np.maximum(-d[...,1],.2),1e3); te=np.where(d[...,1]>.2,c/np.maximum(d[...,1],.2),1e3); E=np.where((~hit)&(np.abs(np.log(D/pl))<.13),pl,D); E=np.where((~hit)&(np.abs(np.log(E/te))<.10),te,E).astype(np.float32)
    p=64; pol=lambda a:np.hstack([a[:,-p:],a,a[:,:p]]); K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25)); jo=cv2.dilate(pol(hit.astype(np.uint8)),K)==0
    _,lab=cv2.distanceTransformWithLabels((~jo).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ert=np.zeros(lab.max()+1,np.float32); ert[lab[jo]]=pol(E)[jo]; X=ert[lab]
    for q in (pl,te): qq=pol(q.astype(np.float32)); X=np.where((np.abs(np.log(np.maximum(X,.05)/qq))<.5)&(qq<3),qq,X)
    X=np.where(jo,pol(E),X)[:,p:-p]; return np.where(hit,F,X).astype(np.float32),hit
def rajz(k,ki,w=1900,b=(.04,.95),el=0.):
    I=cv2.imread(IMG+k+'-8k.jpg'); I=I if I is not None else cv2.imread(IMG+k+'.jpg'); H,W=I.shape[:2]; I=np.roll(I,-int(el*W),1); C=I[int(b[0]*H):int(b[1]*H)]; s=w/W; C=cv2.resize(C,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); u,v=np.meshgrid((np.arange(C.shape[1])+.5)/C.shape[1]+el,b[0]+(np.arange(C.shape[0])+.5)/C.shape[0]*(b[1]-b[0])); _,ix=felulet(k,dir_uv(u%1,v)); e=cv2.dilate(ix,np.ones((2,2),np.uint8))!=ix; C[e]=(0,0,255); cv2.imwrite(ki,C,[1,90])
if __name__=='__main__': rajz('fregatt-halo-ajto','/tmp/ba1.jpg',el=.35); rajz('schooner-haloajto','/tmp/ba2.jpg',el=-.1)
