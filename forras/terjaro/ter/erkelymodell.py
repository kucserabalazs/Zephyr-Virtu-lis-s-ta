# A Fregatt két erkélyajtajában álló két fotó közeli felületei egy közös, méterre pontos modellből (falmélyedés, tokok, redőnyszekrények, nyitott ajtólapok).
# Falrendszer: x az ajtófal mentén (kintről nézve jobbra, a nappali ajtajában álló kamerától), D a redőnysínek síkjától befelé, y a szoba padlójától felfelé (m).
# A lépték a szobából nézve is mért ajtónyílásból jön: a redőny alsó éle 1,86 m, a kamera mindkét helyen 1,62 m magasan van.
from kozos import *
P2=2*np.pi
KAM={'fregatt-erkely':dict(u0=.2736,x=0.,D=-.30,h=1.620,hp=1.60),'fregatt-erkely-halo':dict(u0=.2570,x=0.9200,D=-.4083,h=1.6275,hp=1.60),'fregatt-erkely2':dict(u0=0.2770,x=.685,D=-1.085,h=1.59,hp=1.60)}      # hp: kameramagasság az erkély padlója fölött
A1=(-0.3008,0.4050); A2=(0.6758,1.3574); NX=(-0.3425,1.3991); NF=-0.200; NT=2.072; OT=1.8575; TOK=0.129; VEG=(-1.93,3.16); MENNY=2.563      # az erkély két vége, a födém alja
LAP={'fregatt-erkely':[('u',.3228,1.183,.3985,0.578,0.189,1.956)],'fregatt-erkely-halo':[('u',.1808,0.667,.2285,1.183,0.184,1.955)],'fregatt-erkely2':[]}      # nyitott ajtólapok a saját fotón: (u, r) két függőleges éle, alja, teteje
def tengely(k): a=P2*KAM[k]['u0']; return np.array([np.cos(a),0,np.sin(a)]),np.array([-np.sin(a),0,np.cos(a)])     # n: befelé, e: kintről nézve jobbra
def hely(k,x,D,y): c=KAM[k]; n,e=tengely(k); return n*(D-c['D'])+e*(x-c['x'])+np.array([0,1.,0])*(y-c['h'])
def negyszogek(k):
    """[(név, P0, él1, él2)] – síkbeli téglalapok"""
    R=[]; f=lambda nev,a,b,c:R.append((nev,a,b-a,c-a)); H=lambda x,D,y:hely(k,x,D,y)
    f('homlokzat bal',H(VEG[0],NF,-.02),H(NX[0],NF,-.02),H(VEG[0],NF,MENNY)); f('homlokzat jobb',H(NX[1],NF,-.02),H(VEG[1],NF,-.02),H(NX[1],NF,MENNY)); f('homlokzat fent',H(NX[0],NF,NT),H(NX[1],NF,NT),H(NX[0],NF,MENNY))
    f('fülke bal',H(NX[0],NF,-.02),H(NX[0],0,-.02),H(NX[0],NF,NT)); f('fülke jobb',H(NX[1],NF,-.02),H(NX[1],0,-.02),H(NX[1],NF,NT)); f('fülke teteje',H(NX[0],NF,NT),H(NX[1],NF,NT),H(NX[0],0,NT))
    f('pillér',H(A1[1],0,-.02),H(A2[0],0,-.02),H(A1[1],0,OT)); f('tok bal',H(NX[0],0,-.02),H(A1[0],0,-.02),H(NX[0],0,OT)); f('tok jobb',H(A2[1],0,-.02),H(NX[1],0,-.02),H(A2[1],0,OT)); f('fal az ajtók fölött',H(NX[0],0,OT),H(NX[1],0,OT),H(NX[0],0,NT))
    for x0,x1 in (A1,A2): f('bélés bal',H(x0,0,-.02),H(x0,TOK,-.02),H(x0,0,OT)); f('bélés jobb',H(x1,0,-.02),H(x1,TOK,-.02),H(x1,0,OT)); f('bélés felső',H(x0,0,OT),H(x1,0,OT),H(x0,TOK,OT))
    for x0,x1 in ((-0.3258,0.4491),(0.6008,1.3841)):
        f('redőny alja',H(x0,-.108,1.8633),H(x1,-.108,1.8633),H(x0,0,1.8633)); f('redőny ferde',H(x0,-.108,1.8633),H(x1,-.108,1.8633),H(x0,-.15,1.9133)); f('redőny eleje',H(x0,-.15,1.9133),H(x1,-.15,1.9133),H(x0,-.15,2.0217)); f('redőny teteje',H(x0,-.15,2.0217),H(x1,-.15,2.0217),H(x0,0,2.0217))
        for x in (x0,x1): f('redőny vége',H(x,-.15,1.8633),H(x,0,1.8633),H(x,-.15,2.0217))
    [f('csukott ajtó',H(x0,.06,-.02),H(x1,.06,-.02),H(x0,.06,OT)) for x0,x1 in ((A2,) if k=='fregatt-erkely' else (A1,) if k=='fregatt-erkely-halo' else (A1,A2))]
    for _,ua,ra,ub,rb,y0,y1 in LAP[k]: h=KAM[k]['h']; A=np.array([ra*np.cos(P2*ua),y0-h,ra*np.sin(P2*ua)]); B=np.array([rb*np.cos(P2*ub),y0-h,rb*np.sin(P2*ub)]); f('ajtólap',A,B,A+np.array([0,y1-y0,0]))
    return R
def felulet(k,d):
    """távolság a sugarak mentén a legközelebbi modellfelületig (inf: nincs), és a felület sorszáma"""
    best=np.full(d.shape[:2],np.inf); ix=np.zeros(d.shape[:2],np.uint8)
    for i,(nev,P0,a,b) in enumerate(negyszogek(k)):
        n=np.cross(a,b); den=d@n; t=(P0@n)/np.where(np.abs(den)<1e-9,1e-9,den); X=d*np.where((t>0)&(t<1e3),t,0)[...,None]-P0; aa,bb,ab=a@a,b@b,a@b; q=X@a; r=X@b; de=aa*bb-ab*ab; s=(q*bb-r*ab)/de; m=(r*aa-q*ab)/de; jo=(t>.02)&(s>=0)&(s<=1)&(m>=0)&(m<=1)&(t<best); best[jo]=t[jo]; ix[jo]=i+1
    return best,ix
def beilleszt(k,D):
    """D: a hely mélysége (1024 × 2048, m) → a közeli felületek a közös modellből; az erkély és a szoba padlója pontos sík; a modell szélei mellett a mögöttes felület tiszta értéke"""
    H,W=D.shape; u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); d=dir_uv(u,v); F,ix=felulet(k,d); hit=np.isfinite(F); D=D.astype(np.float32); h=KAM[k]['hp']; c=MENNY-KAM[k]['h']; Q=negyszogek(k)
    el=D<.74*F; el=cv2.morphologyEx(el.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))>0; hom=np.isin(ix,[i+1 for i,q in enumerate(Q) if k=='fregatt-erkely2' or q[0].startswith('homlokzat')]); targy=hit&el&hom; hit&=~targy          # a fal előtt álló szék, asztal, kültéri egység a saját távolságán marad
    pl=np.where(d[...,1]<-.15,h/np.maximum(-d[...,1],.15),1e3); te=np.where(d[...,1]>.15,c/np.maximum(d[...,1],.15),1e3); E=np.where((~hit)&(np.abs(np.log(D/pl))<.13),pl,D); n,e=tengely(k); kint=(d@n)<.02; E=np.where((~hit)&kint&(np.abs(np.log(E/te))<.22),te,E).astype(np.float32)
    p=64; pol=lambda a:np.hstack([a[:,-p:],a,a[:,:p]]); K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25)); hp=pol(hit.astype(np.uint8)); jo=cv2.dilate(hp,K)==0
    _,lab=cv2.distanceTransformWithLabels((~jo).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ert=np.zeros(lab.max()+1,np.float32); ert[lab[jo]]=pol(E)[jo]; X=ert[lab]
    pp=pol(pl.astype(np.float32)); X=np.where((np.abs(np.log(np.maximum(X,.05)/pp))<.5)&(pp<3),pp,X); X=np.where(jo|pol(targy),pol(E),X)[:,p:-p]
    return np.where(hit,F,X).astype(np.float32),hit
def rajz(k,ki,box=None,w=1500):
    I=cv2.imread(IMG+k+'-8k.jpg'); I=I if I is not None else cv2.imread(IMG+k+'.jpg'); H,W=I.shape[:2]; I=np.hstack([I,I[:,:W//2]]); a0,a1,b0,b1=box or (0,1,.2,.85); C=I[int(b0*H):int(b1*H),int(a0*W):int(a1*W)]; s=w/C.shape[1]; C=cv2.resize(C,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); u,v=np.meshgrid(a0+(np.arange(C.shape[1])+.5)/C.shape[1]*(a1-a0),b0+(np.arange(C.shape[0])+.5)/C.shape[0]*(b1-b0)); _,ix=felulet(k,dir_uv(u%1,v)); e=(cv2.dilate(ix,np.ones((2,2),np.uint8))!=ix); C[e]=(0,0,255); cv2.imwrite(ki,C,[1,90]); return ix
if __name__=='__main__':
    import sys
    for k in KAM: rajz(k,f'/tmp/em-{k}.jpg')
