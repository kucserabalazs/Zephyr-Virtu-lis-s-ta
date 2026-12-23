from makett import *
LH=ctypes.CDLL('/home/claude/build/makett/libharom.so'); i_=np.ctypeslib.ndpointer(np.int32,flags='C'); LH.harom.argtypes=[f_,f_,i_,I,I,I,ctypes.c_float,I,f_,f_]
def szinez(v,n,ids,R,p,D):
    best=np.full(len(v),-1.,np.float32); C=np.zeros((len(v),3),np.float32)+.6
    for k,r,t,d_k in zip(ids,R,p,D):
        im=cv2.cvtColor(cv2.imread(IMG+k+'.jpg'),cv2.COLOR_BGR2RGB); q=(v-t)@r; z=np.linalg.norm(q,axis=1); d=q/z[:,None]; u,w=uv_dir(d); H,W=d_k.shape; j=(np.clip((w*H).astype(int),0,H-1),(u*W).astype(int)%W); dz=d_k[j]; vis=np.abs(dz-z)<.05+.03*z; dw=(v-t)/z[:,None]; c=-(dw*n).sum(1); s=np.where(vis&(c>.08),c/(.4+z*z),-1); g=s>best; h,b=im.shape[:2]; C[g]=im[np.clip((w[g]*h).astype(int),0,h-1),(u[g]*b).astype(int)%b]/255.; best[g]=s[g]
    return C,best
def nez(v,f,C,cel,tav,az,el,w=900,h=700,fov=45,cull=1,vag=None):
    a,e=np.radians(az),np.radians(el); irany=np.array([np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)]); cp=cel+irany*tav; fw=-irany; r=np.cross(fw,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,fw); M=np.stack([r,u,-fw]); V=((v-cp)@M.T).astype(np.float32); out=np.ones((h,w,3),np.float32)*np.array([.93,.95,.97],np.float32); zb=np.full((h,w),1e9,np.float32); ff=f
    if vag is not None: ff=f[(v[f][:,:,1]<vag).all(1)]
    LH.harom(np.ascontiguousarray(V),np.ascontiguousarray(C.astype(np.float32)),np.ascontiguousarray(ff.astype(np.int32)),len(ff),w,h,h/2/np.tan(np.radians(fov)/2),cull,out,zb); return cv2.cvtColor((np.clip(out,0,1)*255).astype(np.uint8),cv2.COLOR_RGB2BGR)
if __name__=='__main__':
    nev=sys.argv[1]; T,W,lo,s,R,p,ym=halo(nev,LAK[nev],forg=float(sys.argv[2]) if len(sys.argv)>2 else 0); m=W>0; v,f,n,_=marching_cubes(np.where(m,T,1.),0.,mask=m); v=v[:,[2,1,0]]*s+lo+s/2; n=n[:,[2,1,0]]
    # legnagyobb összefüggő részek
    import scipy.sparse as sp, scipy.sparse.csgraph as cg
    A=sp.coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),)*2); _,l=cg.connected_components(A,directed=False); c=np.bincount(l); jo=c[l]>1500; f=f[jo[f[:,0]]]; D=[mely_(k) for k in LAK[nev]]
    C,best=szinez(v,n,LAK[nev],R,p,D); C2,b2=szinez(v,-n,LAK[nev],R,p,D); print('láthatóság n / -n',float((best>0).mean()),float((b2>0).mean()));
    if (b2>0).mean()>(best>0).mean(): C=C2
    cel=np.array([np.median(p[:,0]),ym+.8,np.median(p[:,2])]); K=[nez(v,f,C,cel,9.5,a,e,cull=q,vag=ym+2.25) for q,a,e in((1,60,55),(-1,60,55),(1,240,50),(-1,240,50))]; cv2.imwrite('/tmp/m1.jpg',np.vstack([np.hstack(K[:2]),np.hstack(K[2:])]),[1,88])
