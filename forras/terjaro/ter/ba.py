from kozos import *; import pickle,sys,itertools
from scipy.optimize import least_squares
from scipy.sparse import lil_matrix, coo_matrix
from scipy.sparse.linalg import lsqr
R=pickle.load(open('sift_par.pkl','rb'))
try: R.update(pickle.load(open('extra_par.pkl','rb')))
except Exception: pass
rng=np.random.default_rng(0)
def signs(y,t,A,B):
    a=A@Ry(y).T; # z_a*a + t = z_b*B  -> legkisebb négyzetes z
    ab=(a*B).sum(1); at=a@t; bt=B@t; den=1-ab**2; g=den>np.sin(np.radians(1.5))**2
    za=(-at+ab*bt)/np.maximum(den,1e-9); zb=(bt-ab*at)/np.maximum(den,1e-9)
    return za,zb,g
def refine_pair(y,t,A,B,th=np.radians(.9),it=6):
    """páros finomítás: elfordulás (3 szög) + irány, robusztus"""
    def unpack(x): 
        rx,ry,rz=x[:3]; Rm=cv2.Rodrigues(np.array([rx,0,rz],float))[0]@Ry(ry); tt=x[3:]/np.linalg.norm(x[3:]); return Rm,tt
    x=np.array([0,y,0,*t]); 
    for k in range(it):
        Rm,tt=unpack(x); a=A@Rm.T; n=np.cross(a,B); nn=np.linalg.norm(n,axis=1); e=np.abs(n@tt)/np.maximum(nn,.03); inl=e<th*(1.6 if k<2 else 1.0)
        def f(x): Rm,tt=unpack(x); a=A[inl]@Rm.T; n=np.cross(a,B[inl]); return np.concatenate([(n@tt)/np.maximum(np.linalg.norm(n,axis=1),.03)/th, x[[0,2]]/np.radians(1.0)*1.0, [np.linalg.norm(x[3:])-1]])
        x=least_squares(f,x,loss='soft_l1',max_nfev=30).x
    Rm,tt=unpack(x); a=A@Rm.T; n=np.cross(a,B); e=np.abs(n@tt)/np.maximum(np.linalg.norm(n,axis=1),.03); inl=e<th
    za,zb,g=signs(0,tt,a,B); pos=((za>0)&(zb>0)&g&inl).sum(); neg=((za<0)&(zb<0)&g&inl).sum()
    if neg>pos: tt=-tt; za,zb=-za,-zb; pos,neg=neg,pos
    inl&=~(g&((za<=0)|(zb<=0)))
    return Rm,tt,inl,pos,neg,za,zb
if __name__=='__main__':
    P={}
    for (a,b),(c,s,A,B) in R.items():
        if s is None or c<34: continue
        Rm,tt,inl,pos,neg,za,zb=refine_pair(s[0],s[1],A,B)
        yaw=np.degrees(np.arctan2(Rm[0,2],Rm[0,0]))%360; tilt=np.degrees(np.arccos(np.clip(Rm[1,1],-1,1)))
        # parallaxis középértéke
        ang=np.degrees(np.arccos(np.clip(((A@Rm.T)*B).sum(1)[inl],-1,1)))
        P[(a,b)]=dict(R=Rm,t=tt,inl=inl,n=int(inl.sum()),pos=int(pos),neg=int(neg),par=float(np.median(ang)) if len(ang) else 0,A=A,B=B)
        print(f'{a:20s}{b:20s} n {inl.sum():5d}/{len(A):4d} poz {pos:4d} neg {neg:4d} szög {yaw:6.1f} dőlés {tilt:4.2f} t {np.round(tt,2)} parallaxis {np.median(ang) if len(ang) else 0:5.1f}',flush=True)
    pickle.dump(P,open('par_fin.pkl','wb'))
