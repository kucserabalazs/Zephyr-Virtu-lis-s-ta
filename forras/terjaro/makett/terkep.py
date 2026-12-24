# mérőlap a bútorokhoz: a lakás felülnézete a fotók mélységéből, 1 cm-es ráccsal: python3 terkep.py <lakás> [y alsó] [y felső]
from alap import *
def pontok(nev,y0,y1,mappa='melye'):
    ids,R,p,ym,Sz,Aj=pozok(nev); P=[];C=[]
    for k,r,t in zip(ids,R,p):
        f=f'{mappa}/{k}.npy'; D=np.load(f) if os.path.exists(f) else mely_(k); H,W=D.shape; I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(W,H),interpolation=cv2.INTER_AREA); u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); d=dir_uv(u,v); X=(d*D[...,None])@r.T+t; y=X[...,1]-ym; m=(y>y0)&(y<y1)&(v>.06)&(v<.955)&(D<5.5); P.append(np.c_[X[m][:,0],y[m],X[m][:,2],D[m]]); C.append(I[m])
    return np.concatenate(P),np.concatenate(C),Sz,Aj,ids,p,ym
def terkep(nev,y0=.05,y1=2.0,r=.01,mappa='melye',fel=True):
    P,C,Sz,Aj,ids,p,ym=pontok(nev,y0,y1,mappa); U=unary_union([Polygon(q) for q in Sz.values()]); a0,b0,a1,b1=U.bounds; a0-=.15;b0-=.15;a1+=.15;b1+=.15; w,h=int((a1-a0)/r),int((b1-b0)/r); i=((P[:,0]-a0)/r).astype(int); j=((P[:,2]-b0)/r).astype(int); jo=(i>=0)&(i<w)&(j>=0)&(j<h); i,j,P,C=i[jo],j[jo],P[jo],C[jo]; o=np.argsort((P[:,1]-.02*P[:,3])*(1 if fel else -1)); I=np.full((h,w,3),40,np.uint8); Y=np.zeros((h,w),np.float32); I[j[o],i[o]]=C[o]; Y[j[o],i[o]]=P[o,1]; return I,Y,(a0,b0,r),Sz,Aj,ids,p,ym
def rajzol_(nev,y0,y1,s=2,mappa='melye',ki=None,szin=False):
    I,Y,(a0,b0,r),Sz,Aj,ids,p,ym=terkep(nev,y0,y1,mappa=mappa)
    if szin: q=cv2.applyColorMap(np.clip(Y/2.1*255,0,255).astype(np.uint8),cv2.COLORMAP_TURBO); q[Y==0]=30; I=q
    I=cv2.resize(I,None,fx=s,fy=s,interpolation=cv2.INTER_NEAREST); f=lambda x,z:(int((x-a0)/r*s),int((z-b0)/r*s))
    for P in Sz.values(): cv2.polylines(I,[np.array([f(*q) for q in P])],True,(0,0,255),1)
    for a,b,c,d in Aj: cv2.rectangle(I,f(a,c),f(b,d),(0,255,0),1)
    H,W=I.shape[:2]
    for x in np.arange(np.ceil(a0*4)/4,a0+W*r/s,.25): t=f(x,0)[0]; cv2.line(I,(t,0),(t,H),(255,255,255) if abs(x*2-round(x*2))<.01 else (150,150,150),1); (cv2.putText(I,'%.1f'%x,(t+2,10),0,.38,(0,255,255),1) if abs(x*2-round(x*2))<.01 else 0)
    for z in np.arange(np.ceil(b0*4)/4,b0+H*r/s,.25): t=f(0,z)[1]; cv2.line(I,(0,t),(W,t),(255,255,255) if abs(z*2-round(z*2))<.01 else (150,150,150),1); (cv2.putText(I,'%.1f'%z,(2,t-2),0,.38,(0,255,255),1) if abs(z*2-round(z*2))<.01 else 0)
    for k,q in zip(ids,p): cv2.circle(I,f(q[0],q[2]),4,(255,0,255),-1)
    return I
if __name__=='__main__':
    nev=sys.argv[1]; y0,y1=(float(sys.argv[2]),float(sys.argv[3])) if len(sys.argv)>3 else (.05,2.0); a=rajzol_(nev,y0,y1); b=rajzol_(nev,y0,y1,szin=True); cv2.imwrite(f'/tmp/t-{nev}.jpg',np.hstack([a,b]),[1,88]); print(a.shape)
