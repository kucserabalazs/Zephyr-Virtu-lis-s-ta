# a legördülő vászon darabjai, háttér madarak és hajók nélkül, előtér, hajók
import cv2,numpy as np,os
from szelesit import sima,z,zy,D
K='../pult/kep/'; w=lambda n,i,q=84:(cv2.imwrite(K+n+'.webp',i,[cv2.IMWRITE_WEBP_QUALITY,q]),print(n,i.shape,os.path.getsize(K+n+'.webp')//1024,'KB'))
A=cv2.imread('alap3.png'); fg=cv2.imread('fuggony.png',-1); a=fg[:,:,3:]/255.; A2=np.clip(A*(1-a)+fg[:,:,:3]*a,0,255).astype(np.uint8)
w('hatter',A2,82); w('hatter-kicsi',cv2.resize(A2,(1916,821),interpolation=cv2.INTER_AREA),80)
M=cv2.imread('eloter.png',-1); M[:,:,3]=(M[:,:,3]*(1-0*a[400:840,:,0])).astype(np.uint8); w('eloter',M,84)
v=cv2.imread('vaszon.png',-1).astype(np.float32); H,W=v.shape[:2]; X,Y=np.meshgrid(np.arange(W),np.arange(H))
m=((X>=2566)&(X<=3509)&(Y>=150)&(Y<=1201)).astype(np.float32); kn=np.zeros((H,W),np.float32)
cv2.circle(kn,(round(z(144)),round(zy(930))),30,1.,-1,cv2.LINE_AA); cv2.circle(kn,(round(z(778))+D,round(zy(940))),36,1.,-1,cv2.LINE_AA); cv2.rectangle(kn,(round(z(150)),round(zy(908))),(round(z(215)),round(zy(962))),1.,-1); cv2.rectangle(kn,(round(z(740))+D,round(zy(912))),(round(z(778))+D,round(zy(964))),1.,-1)
cv2.rectangle(kn,(round(z(700))+D,1100),(round(z(752))+D,1216),1.,-1); cv2.rectangle(kn,(round(z(178)),1100),(round(z(212)),1210),1.,-1)
m=cv2.GaussianBlur(np.maximum(m,kn),(3,3),0); r=((Y>zy(958))&(X>z(212))&(X<z(705)+D)); m[r]*=np.clip((zy(963)-Y[r])/4,0,1)
l=v.copy(); l[:,:,3]=np.minimum(v[:,:,3],255)*m; lx=l[150:1230,2460:3640]
b_=lx[940:]; g=np.where(b_[:,:,3]>30,cv2.GC_PR_BGD,cv2.GC_BGD).astype(np.uint8); hs=cv2.cvtColor(b_[:,:,:3].astype(np.uint8),cv2.COLOR_BGR2HSV); g[(b_[:,:,3]>30)&(((hs[:,:,0]>95)&(hs[:,:,1]>150))|((hs[:,:,1]>185)&(hs[:,:,2]>120)))]=cv2.GC_FGD; g[:30][b_[:30,:,3]>30]=cv2.GC_FGD; cv2.grabCut(b_[:,:,:3].astype(np.uint8),g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK); q=((g==1)|(g==3)).astype(np.float32); q[:62]=1; b_[:,:,3]*=cv2.GaussianBlur(q,(3,3),0); w('lepel',lx.round().astype(np.uint8),84)
# foltok: a feltekert állapot alsó rúdvégei helyén csak az oszlop és az ég marad
def folt(x0,x1,y0,y1,px0,px1,n,egx):
    t=A[y0:y1,x0:x1].astype(np.float32); p=A[y1+4:y1+34,px0:px1].astype(np.float32).mean(0)
    eg=A[y0:y1,egx:egx+(x1-x0)][:,::-1].astype(np.float32); t[:]=eg; t[:,px0-x0:px1-x0]=p[None]+np.random.default_rng(1).normal(0,.8,(y1-y0,1,1))
    f=1-a[y0:y1,x0:x1,0]; al=np.ones(t.shape[:2],np.float32); al[:10]*=np.linspace(0,1,10)[:,None]; al[-10:]*=np.linspace(1,0,10)[:,None]; al[:,:8]*=np.linspace(0,1,8); w(n,np.dstack([np.clip(t,0,255),al*f*255]).astype(np.uint8),88); print(x0/2,y0/2)
folt(2490,2606,236,336,2536,2606,'folt-b',2374); folt(3500,3600,226,330,3503,3575,'folt-j',2374)
# lelógó kötelek a képsor 2. mezőjéből
ks=cv2.imread('kepsor-vaszon.png'); L=[]
for cx in(683,821,963):
    t=ks[206:432,cx-26:cx+26]; h_=cv2.cvtColor(t,cv2.COLOR_BGR2HSV); mk=np.where((h_[:,:,1]>125)&(np.abs(np.arange(52)-26)[None]<24),cv2.GC_PR_FGD,cv2.GC_PR_BGD).astype(np.uint8); mk[:,:3]=mk[:,-3:]=0; cv2.grabCut(t,mk,None,np.zeros((1,65)),np.zeros((1,65)),5,cv2.GC_INIT_WITH_MASK)
    q=cv2.GaussianBlur(((mk==1)|(mk==3)).astype(np.float32),(3,3),0); q[:18]*=np.linspace(0,1,18)[:,None]; L.append(np.dstack([t,(q*255).astype(np.uint8)]))
w('kotelek',np.hstack(L),88)
for n,i in(('h1',1),('h2',2),('h3',4),('h4',8)):
    from kivag import dob
    k=cv2.imread(f'sprite/hajo{i}.png',-1); b=(20,4,366,446); k=k[b[1]:b[3],b[0]:b[2]].astype(np.float32); k[:,:,:3]*=np.float32([.86,.95,1.02]); w(n,cv2.resize(np.clip(k,0,255),None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA).astype(np.uint8),88)
t=np.zeros((1500,2400,3),np.uint8); t[:]=(120,160,90)
def ra(i,x,y):
    i=cv2.imread(K+i+'.webp',-1); h,w_=i.shape[:2]; q=i[:,:,3:]/255.; t[y:y+h,x:x+w_]=np.clip(t[y:y+h,x:x+w_]*(1-q)+i[:,:,:3]*q,0,255)
ra('lepel',0,0); ra('folt-b',1300,20); ra('folt-j',1600,20); ra('kotelek',1300,200); [ra(n,1200+i*260,500) for i,n in enumerate(('h1','h2','h3','h4'))]
cv2.imwrite('z.jpg',t[::2,::2])
