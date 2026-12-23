# türkiz hátterű képsorból átlátszó sprite: ismeretlen sávban a legközelebbi biztos előtérszín vetítésével
import cv2,numpy as np
from scipy import ndimage as nd
def cella(im,i,oszlop=4,sor=2):
    H,W=im.shape[:2]; w=W/oszlop; h=H/sor; r,c=divmod(i-1,oszlop); m=9
    return im[int(r*h)+m:int((r+1)*h)-m,int(c*w)+m:int((c+1)*w)-m].copy()
def kivag(c,erem=(0,0,84,84),mag=9.,sav=2.6,folt=14):
    H,W=c.shape[:2]; f=c.astype(np.float32)
    y,x=np.mgrid[0:H,0:W].astype(np.float32); keret=np.zeros((H,W),bool); keret[-14:]=keret[:,:4]=keret[:,-4:]=True; keret[:4,100:]=True
    A=np.stack([np.ones(keret.sum()),x[keret],y[keret]],1); B=np.stack([(np.linalg.lstsq(A,f[keret][:,k],rcond=None)[0]*np.stack([np.ones((H,W)),x,y],-1)).sum(-1) for k in range(3)],-1).astype(np.float32)
    L=cv2.cvtColor(np.clip(f,0,255)/255,cv2.COLOR_BGR2Lab); LB=cv2.cvtColor(np.clip(B,0,255)/255,cv2.COLOR_BGR2Lab); d=np.linalg.norm(L-LB,axis=2)
    ex0,ey0,ex1,ey1=erem; d[ey0:ey1,ex0:ex1]=0
    # biztos háttér: a türkiz magja (a széltől elérhető rész és a nagyobb zárt nyílások, pl. a két vitorla között)
    lab,n=nd.label(d<mag); m=nd.sum(d<mag,lab,range(1,n+1)); hm=np.isin(lab,[i+1 for i in range(n) if m[i]>=folt])
    dh=nd.distance_transform_edt(~hm); bi=dh>sav                       # ami ennél beljebb van, az tömör
    lab,n=nd.label(bi); m=nd.sum(bi,lab,range(1,n+1)); bi=np.isin(lab,[i+1 for i in range(n) if m[i]>=40])
    dist,(iy,ix)=nd.distance_transform_edt(~bi,return_indices=True); F=f[iy,ix]
    a=np.clip(((f-B)*(F-B)).sum(2)/np.maximum(((F-B)**2).sum(2),1),0,1)
    messze=dist>sav+1.2; vil=L[:,:,0]>LB[:,:,0]; G=np.where(vil[...,None],np.float32([235,240,242]),np.float32([60,58,62]))   # drótkötelek
    a2=np.clip(((f-B)*(G-B)).sum(2)/((G-B)**2).sum(2),0,1); a=np.where(messze,np.where(d>5,a2,0),a); a[bi]=1; a[hm&(d<5)]=0
    lab,n=nd.label(a>.06); m=nd.sum(a>.06,lab,range(1,n+1)); a[np.isin(lab,[i+1 for i in range(n) if m[i]<25])]=0
    szin=(f-(1-a[...,None])*B)/np.maximum(a[...,None],.02); szin=np.where((a[...,None]<.6),np.where(messze[...,None],G,F),szin); szin[bi]=f[bi]
    szin=np.clip(szin,0,255); tul=np.minimum(szin[:,:,0],szin[:,:,1])-szin[:,:,2]; r=np.clip((tul-38)/60,0,1)[...,None]*(np.abs(szin[:,:,0]-szin[:,:,1])<48)[...,None]; vil2=szin.mean(2,keepdims=True); szin=szin*(1-r)+vil2*r*np.float32([.98,1,1.02])
    return np.dstack([np.clip(szin,0,255),a*255]).round().astype(np.uint8)
def dob(k,p=2):
    ys,xs=np.where(k[:,:,3]>8); return max(0,xs.min()-p),max(0,ys.min()-p),min(k.shape[1],xs.max()+p+1),min(k.shape[0],ys.max()+p+1)
def hatterre(k,szin):
    a=k[:,:,3:]/255.; return (k[:,:,:3]*a+np.float32(szin)*(1-a)).astype(np.uint8)
if __name__=='__main__':
    import os; os.makedirs('sprite',exist_ok=True)
    for nev in('hattyu','rece','hajo'):
        im=cv2.imread(f'kepsor-{nev}.png'); S=[]; 
        for i in range(1,9):
            k=kivag(cella(im,i),**(dict(mag=21.,sav=1.9,folt=3) if nev=='hajo' else {})); b=dob(k); print(nev,i,b,(b[2]-b[0],b[3]-b[1])); cv2.imwrite(f'sprite/{nev}{i}.png',k)
            S.append(np.vstack([hatterre(k,(40,70,130)),hatterre(k,(90,30,20))]))
        w=min(s.shape[1] for s in S); h=min(s.shape[0] for s in S); S=[s[:h,:w] for s in S]
        cv2.imwrite(f'sprite/_{nev}.jpg',cv2.resize(np.vstack([np.hstack(S[:4]),np.hstack(S[4:])]),None,fx=.8,fy=.8,interpolation=cv2.INTER_AREA),[1,90])
