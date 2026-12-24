# nagyított részlet a mérőlapból: python3 nagyterkep.py ki.jpg lakás x0 x1 z0 z1 y0 y1 [px/m]
from terkep import *
def reszlet(nev,x0,x1,z0,z1,y0,y1,pm=300,mappa='melye',racs=.1,_t={}):
    k=(nev,mappa)
    if k not in _t: _t[k]=pontok(nev,-.05,2.6,mappa)
    P,C,Sz,Aj,ids,p,ym=_t[k]; r=.01; w,h=int((x1-x0)/r),int((z1-z0)/r); m=(P[:,1]>y0)&(P[:,1]<y1)&(P[:,0]>x0)&(P[:,0]<x1)&(P[:,2]>z0)&(P[:,2]<z1); P,C=P[m],C[m]; i=np.minimum(((P[:,0]-x0)/r).astype(int),w-1); j=np.minimum(((P[:,2]-z0)/r).astype(int),h-1); o=np.argsort(P[:,1]-.02*P[:,3]); I=np.full((h,w,3),40,np.uint8); I[j[o],i[o]]=C[o]; Y=np.zeros((h,w),np.float32); Y[j[o],i[o]]=P[o,1]
    q=cv2.applyColorMap(np.clip((Y-y0)/(y1-y0)*255,0,255).astype(np.uint8),cv2.COLORMAP_TURBO); q[Y==0]=30; ki=[]
    for A in (I,q):
        A=cv2.resize(A,(int((x1-x0)*pm),int((z1-z0)*pm)),interpolation=cv2.INTER_NEAREST); f=lambda x,z:(int((x-x0)*pm),int((z-z0)*pm))
        for t in Sz.values(): cv2.polylines(A,[np.array([f(*c) for c in t])],True,(0,0,255),1)
        H,W=A.shape[:2]
        for v in np.arange(np.ceil(x0/racs)*racs,x1,racs): e=abs(v*2-round(v*2))<.02; t=f(v,0)[0]; cv2.line(A,(t,0),(t,H),(255,255,255) if e else (130,130,130),1); cv2.putText(A,'%.1f'%v,(t+1,10),0,.36,(0,255,255),1)
        for v in np.arange(np.ceil(z0/racs)*racs,z1,racs): e=abs(v*2-round(v*2))<.02; t=f(0,v)[1]; cv2.line(A,(0,t),(W,t),(255,255,255) if e else (130,130,130),1); cv2.putText(A,'%.1f'%v,(1,t-1),0,.36,(0,255,255),1)
        for k_,c in zip(ids,p): cv2.circle(A,f(c[0],c[2]),4,(255,0,255),-1)
        ki.append(A)
    return np.hstack(ki)
if __name__=='__main__':
    a=sys.argv; cv2.imwrite(a[1],reszlet(a[2],*[float(t) for t in a[3:9]],pm=float(a[9]) if len(a)>9 else 300),[1,88])
