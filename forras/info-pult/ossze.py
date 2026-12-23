import cv2,numpy as np,os
from kivag import dob
A=cv2.imread('alap3.png').astype(np.float32); H,W=A.shape[:2]
def sp(n,h,ton=(.86,.95,1.02)):
    k=cv2.imread(f'sprite/{n}.png',-1); b=dob(k,0); k=k[b[1]:b[3],b[0]:b[2]].astype(np.float32); a=k[:,:,3:]/255; k=np.dstack([k[:,:,:3]*np.float32(ton)*a,a])
    s=h/k.shape[0]; return cv2.resize(k,(round(k.shape[1]*s),round(h)),interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
def rak(k,x,y,er=1.):
    global A; h,w=k.shape[:2]; x,y=int(round(x)),int(round(y)); r=A[y:y+h,x:x+w]; r[:]=np.clip(r*(1-k[:,:,3:]*er)+k[:,:,:3]*er,0,255)
def hajo(n,x,vv,m):          # x, vízvonal, magasság a díszlet képpontjaiban
    k=sp(n,m*2); h,w=k.shape[:2]
    t=cv2.resize(k[::-1],(w,round(h*.55)),interpolation=cv2.INTER_AREA); hh=t.shape[0]; yy=np.arange(hh); o=np.zeros_like(t)
    for i in range(hh): o[i]=np.roll(t[i],int(round(np.sin(i*.9+np.sin(i*.23)*3)*(1+i/hh*4))),0)
    o=cv2.GaussianBlur(o,(0,0),1.3)*(np.linspace(.42,0,hh)*(.72+.28*np.sin(yy*1.1)))[:,None,None]
    rak(o,x*2,vv*2); rak(k,x*2,vv*2-h)
    c=np.zeros((14,w+12,4),np.float32); cv2.ellipse(c,((w+12)//2,6),(w//2-2,2),0,0,360,(200,215,235,1),-1); c=cv2.GaussianBlur(c,(0,0),1.6)*.45; rak(c,x*2-6,vv*2-7)
def madar(n,x,y,m):
    k=sp(n,m*2,(.88,.95,1.0)); h,w=k.shape[:2]; c=np.zeros((60,w+80,4),np.float32); cv2.ellipse(c,((w+80)//2+int(w*.02),30),(int(w*.32),11),0,0,360,(6,18,45,1),-1); c=cv2.GaussianBlur(c,(0,0),6)*.6; rak(c,x*2-40,y*2-33)
    t=cv2.GaussianBlur(k[::-1],(0,0),4); hh=int(h*.45); t=t[:hh]*(np.linspace(.2,0,hh)[:,None,None]); rak(t,x*2,y*2-5); rak(k,x*2,y*2-h)
hajo('hajo1',836,333,50); hajo('hajo5',602,338,76); hajo('hajo3',262,341,90)
madar('rece1',103,561,96); madar('hattyu1',192,558,186)
fg=cv2.imread('fuggony.png',-1); a=fg[:,:,3:]/255.; A=A*(1-a)+fg[:,:,:3]*a; D=np.clip(A,0,255).astype(np.uint8); cv2.imwrite('diszlet_kesz.png',D)
K='../pult/kep/'; w=lambda n,i,q:cv2.imwrite(K+n,i,[cv2.IMWRITE_WEBP_QUALITY,q])
w('diszlet.webp',D,82); 
v=cv2.imread('vaszon.png',-1); a=v[:,:,3]/255.*(1-fg[:,:,3]/255.); v[:,:,3]=(a*255).astype(np.uint8); v=v[60:1310,2460:3640]; w('vaszon.webp',v,84); print('vaszon x y w h',2460/2,30,1180/2,625)
w('fuggony-b.webp',fg[:,:500],82); w('fuggony-j.webp',fg[:,3380:],82)
for f in os.listdir(K): print(f,os.path.getsize(K+f)//1024,'KB')
cv2.imwrite('z1.jpg',D[380:1240,0:1960],[1,90])
