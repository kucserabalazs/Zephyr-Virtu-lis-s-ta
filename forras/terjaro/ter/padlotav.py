# a fotópárok távolsága a padló közös pontjaiból: a padlón fekvő pont távolsága a kameramagasságból pontosan ismert
from kozos import *; import pickle
_M={}
def padlo(k):
    """a padló a k képen (512 × 1024): (maszk, nyers kameramagasság)"""
    if k in _M: return _M[k]
    f=f'mely3/{k}.npy'; X=np.load(f if os.path.exists(f) else f'mely/{k}.npy').astype(np.float32); X=cv2.resize(X,(1024,512),interpolation=cv2.INTER_AREA); u,v=np.meshgrid((np.arange(1024)+.5)/1024,(np.arange(512)+.5)/512); d=dir_uv(u,v); P=d*X[...,None]
    Pu=np.roll(P,-4,1)-np.roll(P,4,1); Pv=np.zeros_like(P); Pv[4:-4]=P[8:]-P[:-8]; n=np.cross(Pu,Pv); n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9; H=-P[...,1]; el=np.degrees(np.arcsin(d[...,1])); c=(np.abs(n[...,1])>.95)&(el<-14)&(el>-75)&(H>0)
    w=np.cos(np.radians(el))*np.minimum(X/np.median(X),3)**2; h,b=np.histogram(np.log(H[c]),bins=160,range=(-1,3.2),weights=w[c]); h=np.convolve(h,np.hanning(7),'same'); i=[j for j in range(3,157) if h[j]==h[max(0,j-5):j+6].max() and h[j]>.22*h.max()]; j=max(i); hr=float(np.exp((b[j]+b[j+1])/2)); m=c&(np.abs(np.log(np.maximum(H,1e-3)/hr))<.075); m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
    _M[k]=(m,hr); return _M[k]
def tav(k,d,z,h=1.6):
    """d: irányok k-ban, z: a háromszögelt távolság L=1 mellett → (log L, szórás, db)"""
    m,_=padlo(k); u,v=uv_dir(d); q=m[np.clip((v*512).astype(int),0,511),(u*1024).astype(int)%1024]&(d[:,1]<-.2)
    if q.sum()<10: return None
    x=np.log(h/-d[q,1])-np.log(z[q]); me=float(np.median(x)); mad=float(np.median(np.abs(x-me))); g=np.abs(x-me)<max(.05,3*mad); return float(np.median(x[g])),mad,int(g.sum())
if __name__=='__main__':
    import sys
    from ba import refine_pair
    for f in ('uj_par.pkl',):
        for (a,b),(c,s,A,B) in pickle.load(open(f,'rb')).items():
            if s is None or c<60: continue
            Rm,t,inl,pos,neg,za,zb=refine_pair(s[0],np.asarray(s[1],float),np.asarray(A,float),np.asarray(B,float)); ang=np.degrees(np.arccos(np.clip(((A@Rm.T)*B).sum(1),-1,1))); g=inl&(ang>1.5)&(za>0)&(zb>0); ta=tav(a,A[g],za[g]); tb=tav(b,B[g],zb[g]); print('%-18s %-18s'%(a,b),' | '.join('-' if q is None else 'L %.2f ±%.0f%% (%d)'%(np.exp(q[0]),100*q[1],q[2]) for q in (ta,tb)))
