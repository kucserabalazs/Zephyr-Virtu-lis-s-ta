"""gyors sugárkövetett előnézet: részek listája (v,f,n|None,szín(3)|csúcsszín,fém 0/1,érdesség)"""
import numpy as np
from PIL import Image
from sugar import *
_env=None
def env():
    global _env
    if _env is None:
        im=np.asarray(Image.open('/home/claude/munka/gpt/sakk-hatter-01.png').convert('RGB').resize((768,512)),np.float32)/255; im=im**2.2; sky=im[:250]; H,W=256,1024; e=np.zeros((H,W,3),np.float32)
        for y in range(H):
            el=(H/2-y)/(H/2)*90
            if el>=0: row=sky[int(np.clip(249-el/38*249,0,249))]; k=min(1,max(0,(el-30)/45)); row=row*(1-k)+np.array([.32,.42,.62])*k
            else: row=np.full((768,3),[.10,.065,.045])*(1+el/140); 
            e[y]=np.concatenate([row,row[::-1]])[(np.arange(W)*1536//W)]
        yy,xx=np.mgrid[0:H,0:W]; 
        for (az,el,r,c) in ((170,28,16,(9,7,4.6)),(330,40,20,(3.2,3.6,4.4)),(60,55,14,(4,3.8,3.4))):
            x0=az/360*W; y0=H/2-el/90*H/2; dx=np.minimum(abs(xx-x0),W-abs(xx-x0))/W*360*np.cos(np.radians(el)); dy=(yy-y0)/H*180; e+=np.exp(-((dx**2+dy**2)/r**2)**2)[...,None]*np.array(c)
        import cv2; _env=[e]+[cv2.GaussianBlur(np.concatenate([e,e,e],1),(0,0),s)[:,W:2*W] for s in (3,9,40)]
    return _env
def lk(d,l):
    e=env()[l]; H,W=e.shape[:2]; a=(np.arctan2(d[...,0],d[...,2])/(2*np.pi)+.5)%1; b=np.arccos(np.clip(d[...,1],-1,1))/np.pi; return e[np.minimum((b*H).astype(int),H-1),np.minimum((a*W).astype(int),W-1)]
ARANY=(1.,.70,.26); EZUST=(.93,.93,.95); NAVYC=(.012,.03,.12); REDC=(.42,.012,.018)
def kep(parts,W=600,H=800,yaw=0,pitch=8,cen=(0,2.6,0),scale=6.,fov=None,ao=True,bg=(.18,.13,.10)):
    V=[];F=[];N=[];C=[];MT=[];R=[];n0=0
    for p in parts:
        v,f,n,c,mt,r=p; V.append(v); F.append(f+n0)
        if n is None: 
            e=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); n=np.zeros_like(v)
            for i in range(3): np.add.at(n,f[:,i],e)
            n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12
        N.append(n); c=np.asarray(c,float); C.append(np.broadcast_to(c,(len(v),3)) ); MT.append(np.full(len(v),mt,float) if np.isscalar(mt) else mt); R.append(np.full(len(v),r,float) if np.isscalar(r) else r); n0+=len(v)
    V=np.concatenate(V);F=np.concatenate(F);N=np.concatenate(N);C=np.concatenate(C);MT=np.concatenate(MT);R=np.concatenate(R); b=Fa(V,F)
    a,p=np.radians(yaw),np.radians(pitch); fw=-np.array([np.sin(a)*np.cos(p),np.sin(p),np.cos(a)*np.cos(p)]); rt=np.array([np.cos(a),0,-np.sin(a)]); up=np.cross(rt,fw); x=(np.arange(W)+.5-W/2)/H*scale; y=-(np.arange(H)+.5-H/2)/H*scale; X,Y=np.meshgrid(x,y); O=np.array(cen)+X[...,None]*rt+Y[...,None]*up-fw*50; D=np.broadcast_to(fw,O.shape)
    t,d,uv=b.sugar(O.reshape(-1,3),D.reshape(-1,3),1e3); out=np.full((W*H,3),bg,float); h=t>=0; T=F[t[h]]; u,w=uv[h,0:1],uv[h,1:2]; q=1-u-w; I=lambda A:A[T[:,0]]*q+A[T[:,1]]*u+A[T[:,2]]*w
    n=I(N); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9; P=O.reshape(-1,3)[h]+D.reshape(-1,3)[h]*d[h,None]; bk=(n@fw)>0.25; c=I(C); mt=I(MT[:,None]); r=I(R[:,None])[:,0]; dr=D.reshape(-1,3)[h]; rf=dr-2*(n*dr).sum(1,keepdims=True)*n; k=np.clip(1+(n*dr).sum(1,keepdims=True),0,1)**5
    e0,e1,e2=lk(rf,0),lk(rf,1),lk(rf,2); rr=r[:,None]; sp=np.where(rr<.12,e0,np.where(rr<.3,e1,e2)); df=lk(n,3); o=b.ao(P,n,24,1.2,2e-3)[:,None] if ao else 1.
    met=sp*(c+(1-c)*k)*o; die=c*df*o+sp*(.04+.96*k)*o; col=met*mt+die*(1-mt); col[bk]=[.8,0,.8]; out[h]=col; out=out*1.05; out=out*(1+out/9)/(1+out); return Image.fromarray((np.clip(out,0,1)**(1/2.2)*255).astype(np.uint8).reshape(H,W,3))
def lap(ims): w=sum(i.size[0] for i in ims); c=Image.new('RGB',(w,max(i.size[1] for i in ims))); x=0; 
def sor(ims,fn,q=90):
    w=sum(i.size[0] for i in ims); c=Image.new('RGB',(w,max(i.size[1] for i in ims))); x=0
    for i in ims: c.paste(i,(x,0)); x+=i.size[0]
    c.save(fn,quality=q)
