# nagyobb felbontású mélység (770 képpontos nézetek, 2048 × 1024-es gömbtérkép)
import melyseg as M, sys,os,time; from kozos import *; import onnxruntime as ort
S=770; M.S=S; M.f_=.5*S/np.tan(np.radians(M.FOV)/2); M.W,M.H=2048,1024
M.RAY=[view_rays(S,M.FOV,*v).astype(np.float32) for v in M.VW]
u,v=np.meshgrid((np.arange(M.W)+.5)/M.W,(np.arange(M.H)+.5)/M.H); DIR=dir_uv(u,v).astype(np.float32); M.PROJ=[]
for R in M.RAY:
    ex=R[S//2,-1]-R[S//2,0]; ex=ex/np.linalg.norm(ex); ey=R[0,S//2]-R[-1,S//2]; ey=ey/np.linalg.norm(ey); ez=R[S//2,S//2]+R[S//2-1,S//2-1]; ez=ez/np.linalg.norm(ez)
    z=DIR@ez;x=DIR@ex;yy=DIR@ey;m=z>.05; px=np.where(m,x/np.maximum(z,.05)*M.f_+S/2-.5,-1e4).astype(np.float32); py=np.where(m,-yy/np.maximum(z,.05)*M.f_+S/2-.5,-1e4).astype(np.float32)
    r=np.maximum(np.abs(px-S/2+.5),np.abs(py-S/2+.5))/(S/2); w=np.where(m&(r<.985),np.clip((1-r)/.35,0.02,1)**1.5,0).astype(np.float32); M.PROJ.append((px,py,w))
M.RL=[np.linalg.norm(r,axis=-1) for r in M.RAY]
def merge(ds,lo=.2,hi=80):
    n=len(ds);P=4;W,H=M.W,M.H; L=[cv2.remap(np.log(np.clip(d,lo,hi)).astype(np.float32),px,py,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE) for d,(px,py,w) in zip(ds,M.PROJ)]; Wt=[p[2] for p in M.PROJ]
    NX=[(p[0]-S/2)/(S/2) for p in M.PROJ];NY=[(p[1]-S/2)/(S/2) for p in M.PROJ]
    st=12; ys,xs=np.meshgrid(np.arange(4,H,st),np.arange(4,W,st),indexing='ij'); ys=ys.ravel();xs=xs.ravel(); area=np.sin(np.pi*(ys+.5)/H); N=np.zeros((n*P,n*P));g=np.zeros(n*P)
    for i in range(n):
        for j in range(i+1,n):
            m=(Wt[i][ys,xs]>.05)&(Wt[j][ys,xs]>.05)
            if m.sum()<30: continue
            y,x=ys[m],xs[m]; df=L[j][y,x]-L[i][y,x]; med=np.median(df); w=area[m]*np.minimum(Wt[i][y,x],Wt[j][y,x])/(1+((df-med)/.12)**2)**2; J=[]
            for q,sg in((i,1.),(j,-1.)): a_=NX[q][y,x];b_=NY[q][y,x]; J.append(sg*np.stack([np.ones(len(y)),a_,b_,a_*a_+b_*b_],1))
            for u_,q in((0,i),(1,j)):
                g[q*P:q*P+P]+=(J[u_]*w[:,None]).T@df
                for v_,q2 in((0,i),(1,j)): N[q*P:q*P+P,q2*P:q2*P+P]+=(J[u_]*w[:,None]).T@J[v_]
    N[np.arange(n*P),np.arange(n*P)]+=np.tile(np.array([.6,3.,3.,5.])**2,n); x=np.linalg.solve(N,g).reshape(n,P); X=np.zeros((H,W),np.float32);Z=np.zeros((H,W),np.float32)
    for q in range(n): c=x[q]; l=L[q]+c[0]+c[1]*NX[q]+c[2]*NY[q]+c[3]*(NX[q]**2+NY[q]**2); w=Wt[q]**3; X+=np.where(w>0,l*w,0).astype(np.float32);Z+=w
    return np.exp(X/np.maximum(Z,1e-9)).astype(np.float32)
if __name__=='__main__':
    os.makedirs('mely3',exist_ok=True); ids=sys.argv[1:] or [k for k in SC if not k.startswith('kadett') and k not in('parkolo','kerti-konyha')]+['emelet']; sin=sout=None
    for k in ids:
        f=f'mely3/{k}.npy'
        if os.path.exists(f): continue
        t=time.time(); im=cv2.GaussianBlur(cv2.imread(IMG+k+'.jpg'),(0,0),.8); kint=k in M.OUT or k.startswith('strand')
        if kint: sout=sout or ort.InferenceSession(M.M+'da2s-out.onnx',M.so,providers=['CPUExecutionProvider'])
        else: sin=sin or ort.InferenceSession(M.M+'da2s-in.onnx',M.so,providers=['CPUExecutionProvider'])
        z=M.net(sout if kint else sin,im); D=merge([a*r for a,r in zip(z,M.RL)]); np.save(f,D.astype(np.float16)); print(k,round(time.time()-t,1),'s',flush=True)
    print('KESZ')
