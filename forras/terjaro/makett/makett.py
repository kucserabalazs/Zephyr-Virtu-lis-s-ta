import sys,os; sys.path[:0]=['/home/claude/build/ter','/home/claude/build/rajz']; os.chdir('/home/claude/build/ter')
from kozos import *; import pickle,ctypes
from skimage.measure import marching_cubes
import fast_simplification
L=ctypes.CDLL('/home/claude/build/makett/libfuzio.so'); f_=np.ctypeslib.ndpointer(np.float32,flags='C'); d_=np.ctypeslib.ndpointer(np.float64,flags='C'); I=ctypes.c_int
L.fuzio.argtypes=[f_,f_,I,I,I,d_,d_,I,I,I,d_,ctypes.c_double,ctypes.c_double,f_,f_]
G=pickle.load(open('helyek3.pkl','rb')); LAK={'korvett':['korvett-eloszoba','korvett-furdo','korvett-konyha','korvett-nappali','korvett-halo','korvett-halo2'],'dingi':['dingi-ablak','dingi-eloter','dingi-furdo','dingi-konyha','dingi-ulosarok'],'kaloz':['kaloz-asztal','kaloz-bejarat','kaloz-eloter','kaloz-furdo','kaloz-konyha','kaloz-szoba'],'fregatt':['fregatt-bejarat','fregatt-eloszoba','fregatt-furdo','fregatt-konyha','fregatt-nappali','fregatt-halo-ajto','fregatt-halo','fregatt-halo2'],'schooner':['schooner-eloter','schooner-furdo','schooner-konyha','schooner-nappali','schooner-nappali2','schooner-haloajto','schooner-halo']}
def mely_(k):
    D=np.load(f'melyk/{k}.npy').astype(np.float32); return D
def megb(D):
    h,w=D.shape; u,v=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); d=dir_uv(u,v); P=d*D[...,None]; s=max(2,w//512); Pu=np.roll(P,-s,1)-np.roll(P,s,1); Pv=np.zeros_like(P); Pv[s:-s]=P[2*s:]-P[:-2*s]; n=np.cross(Pu,Pv); n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9; c=np.abs((n*d).sum(-1)); C=np.clip((c-.10)/.35,0,1).astype(np.float32); C=cv2.erode(np.hstack([C[:,-8:],C,C[:,:8]]),np.ones((3,3)))[:,8:-8]; return C
def halo(nev,ids,s=.03,tau=.12,forg=0.):
    D=[mely_(k) for k in ids]; C=[megb(x) for x in D]; H_,W_=D[0].shape
    # a lakás tengelyeihez forgatott világ
    ca,sa=np.cos(forg),np.sin(forg); Q=np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]]); R=np.stack([Q@G[k]['R'] for k in ids]); p=np.stack([Q@G[k]['p'] for k in ids]); P=[]
    for k,x,r,t in zip(ids,D,R,p):
        u,v=np.meshgrid((np.arange(128)+.5)/128,(np.arange(64)+.5)/64); d=dir_uv(u,v); z=cv2.resize(x,(128,64),interpolation=cv2.INTER_NEAREST); m=(v>.1)&(v<.9); P.append((d*z[...,None])[m]@r.T+t)
    P=np.concatenate(P); lo=np.percentile(P,1.0,axis=0)-.25;hi=np.percentile(P,99.0,axis=0)+.25; ym=np.mean([t[1]-G[k]['h'] for k,t in zip(ids,p)]); lo[1]=ym-.12;hi[1]=ym+2.85; n=np.ceil((hi-lo)/s).astype(int); print(nev,'méret',np.round(hi-lo,2),'rács',n)
    T=np.zeros((n[2],n[1],n[0]),np.float32);W=np.zeros_like(T); L.fuzio(np.ascontiguousarray(np.stack(D)),np.ascontiguousarray(np.stack(C)),len(ids),H_,W_,np.ascontiguousarray(R.reshape(-1,9)),np.ascontiguousarray(p),int(n[0]),int(n[1]),int(n[2]),lo.astype(float),s,tau,T,W)
    return T,W,lo,s,R,p,ym
if __name__=='__main__':
    nev=sys.argv[1]; T,W,lo,s,R,p,ym=halo(nev,LAK[nev]); m=W>0; v,f,_,_=marching_cubes(np.where(m,T,1.),0.,mask=cv2.dilate((m).astype(np.uint8).reshape(m.shape[0],-1),np.ones((1,1))).reshape(m.shape)>0); v=v[:,[2,1,0]]*s+lo+s/2; print('csúcs',len(v),'lap',len(f)); np.savez_compressed(f'/home/claude/build/makett/{nev}.npz',v=v.astype(np.float32),f=f.astype(np.int32),ym=ym)
