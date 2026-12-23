# a vászon kerete 110 díszletképponttal szélesebb: a rudak a kötelek közti sima szakaszokon nyúlnak, a jobb oszlop odébb kerül
import cv2,numpy as np
D=220; z=lambda v:(v/1.6+1180)*2; zy=lambda v:v/1.6*2          # a nagyított nézet koordinátái -> 2x képpont
def lekepezes(zonak,x0,x1):
    # x' (új) -> x (régi); a nyúlás csak a megadott sávokban
    h=sum(b-a for a,b in zonak); k=1+D/h; xs=[x0]; xo=[x0]
    for a,b in zonak: xs+= [xs[-1]+(a-xo[-1])]; xo+=[a]; xs+=[xs[-1]+(b-a)*k]; xo+=[b]
    xs+=[xs[-1]+(x1-xo[-1])]; xo+=[x1]; return np.array(xs),np.array(xo),k
def ferde(xa,ya,xb,yb): return lambda x: ya+(yb-ya)*(x-xa)/(xb-xa)
def sima(a,b,x): u=np.clip((x-a)/(b-a),0,1); return u*u*(3-2*u)
F=cv2.imread('F2b.png'); H,W=F.shape[:2]; X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
# ---- A) feltekert állapot, a rudak sávja
zon=[(z(218),z(270)),(z(322),z(430)),(z(478),z(611)),(z(658),z(700))]; xs,xo,k=lekepezes(zon,2400,3420); print('nyulas',round(k,3),'uj jobb szel',xs[-1])
sx=np.interp(X[0],xs,xo)
def korr(ya,yb): return ferde(z(200),zy(ya),z(735),zy(yb))(sx)-ferde(z(200),zy(ya),z(735)+D,zy(yb))(X[0])
d1,d2=korr(146,118),korr(229,221); q=np.clip((Y-zy(132))/(zy(225)-zy(132)),0,1); dy=d1[None]*(1-q)+d2[None]*q      # a két rúd egyenes marad
w=sima(zy(79),zy(96),Y); mx=np.broadcast_to(sx,(H,W)).astype(np.float32); my=(Y+dy*w*((X>z(200))&(X<z(735)+D))).astype(np.float32)
A=cv2.remap(F,mx,my,cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT)
# ---- B) a régi jobb oszlop eltüntetése az eredeti háttérből
B=F.astype(np.float32).copy(); a,b=3270,3383; n=b-a; u=sima(0,1,np.linspace(0,1,n))[None,:,None]
bal=F[:,a-n:a][:,::-1].astype(np.float32); jobb=F[:,b:b+n][:,::-1].astype(np.float32); ub=np.where((np.arange(H)>zy(430))&(np.arange(H)<zy(799)),1,0)[:,None,None]; u2=sima(.8,1,np.linspace(0,1,n))[None,:,None]; uu=u*(1-ub)+u2*ub; B[:,a:b]=bal*(1-uu)+jobb*uu
# a kerítésoszlop, amely eddig a keret oszlopa mögött volt: a szomszédos oszlop másolata a kötéllel
f0,f1,y0,y1=z(518),z(614),int(zy(640)),int(zy(799)); f0,f1=int(f0),int(f1); c=int(round((z(769)-z(566)))); t0=f0+c; n=f1-f0
blk=F[y0:y1,f0:f1].astype(np.float32); cel=F[y0:y1].astype(np.float32)
gl=(cel[:,t0-10:t0].mean(1)+4)/(blk[:,:10].mean(1)+4); gr=(cel[:,t0+n:t0+n+10].mean(1)+4)/(blk[:,-10:].mean(1)+4); gl=cv2.GaussianBlur(gl,(1,61),0); gr=cv2.GaussianBlur(gr,(1,61),0)
v=np.linspace(0,1,n)[None,:,None]; blk=np.clip(blk*gl[:,None],0,255)
al=np.minimum(sima(0,14,np.arange(n)),sima(0,14,np.arange(n)[::-1]))[None,:]*sima(0,16,np.arange(y1-y0))[:,None]; al=al[...,None]
B[y0:y1,t0:t0+n]=B[y0:y1,t0:t0+n]*(1-al)+blk*al
# az ég és a tó tónusa a két szomszéd közt egyenletesen megy át (soronként, a nádas képpontjai nélkül)
def ramp():
    y=np.arange(H); q=np.zeros((H,3),np.float32)
    for ya,yb in((330,int(zy(474))),(int(zy(474)),int(zy(504))),(int(zy(504)),int(zy(799))),(int(zy(799)),H)):   # ég, túlpart, tó, stég külön
        L=B[ya:yb,b-26:b-2]; P=F[ya:yb,b+2:b+40].astype(np.float32); ok=np.ones(P.shape[:2],bool); to=ya==int(zy(504))
        if to: ok=(P[...,1]-P[...,0]<14)&(P.sum(2)>260)&((np.arange(ya,yb)<zy(640))[:,None])
        n=ok.sum(1); r=(P*ok[...,None]).sum(1)/np.maximum(n,1)[:,None]; l=L.mean(1); jo=np.where(n>12)[0]
        for c in range(3): q[ya:yb,c]=np.interp(np.arange(yb-ya),jo,(r-l)[jo,c])
        ks=max(3,min(121,((yb-ya)//2)*2-1)); q[ya:yb]=cv2.GaussianBlur(q[ya:yb],(1,ks),0,borderType=cv2.BORDER_REPLICATE)
    return q
xr=np.arange(a-340,b); g=sima(a-340,b,xr); B[:,a-340:b]+=ramp()[:,None]*(g[None,:,None]*sima(330,360,np.arange(H))[:,None,None])
B=np.clip(B,0,255)
# ---- C) az új helyre tett oszlop
m=np.zeros((H,W),np.float32); m[:1245]=(sima(3282.2,3284.4,X[0])*(1-sima(3353.6,3355.8,X[0])))[None,:]
cv2.rectangle(m,(3280,1238),(3369,1282),1.,-1); m[1236:]=cv2.GaussianBlur(m,(5,5),0)[1236:]
arny=np.zeros((H,W),np.float32); cv2.ellipse(arny,(3325,1282),(66,11),0,0,360,.5,-1); arny=cv2.GaussianBlur(arny,(0,0),7)
M=np.float32([[1,0,D],[0,1,0]]); Fm=cv2.warpAffine(F,M,(W,H)); mm=cv2.warpAffine(m,M,(W,H))[...,None]; am=cv2.warpAffine(arny,M,(W,H))[...,None]
B=B*(1-am*np.float32([.9,.85,.75])); B=B*(1-mm)+Fm*mm
# ---- A és B egyesítése: fent a rudak sávja, lent az eredeti háttér
r=(1-sima(322,392,Y))*sima(2440,2500,X)*(1-sima(3636,3640,X)); r=np.where((mm[...,0]>0)&(Y>318),0,r)[...,None]
R=np.clip(A*r+B*(1-r),0,255).astype(np.uint8); cv2.imwrite('alap2.png',R)
