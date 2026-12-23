# 3D makett egy lakásról a 360°-os fotókból: összeolvasztás -> takarítás -> síkok kiegyenesítése -> egyszerűsítés -> textúra -> kiírás
from makett import *; from nezo import LH,i_
import xatlas,scipy.sparse as sp,scipy.sparse.csgraph as cg,time,json
LS=ctypes.CDLL('/home/claude/build/makett/libsut.so'); u8=np.ctypeslib.ndpointer(np.uint8,flags='C'); PP=ctypes.POINTER(ctypes.POINTER(ctypes.c_uint8))
LS.sut.argtypes=[f_,f_,f_,i_,I,I,PP,I,I,f_,I,I,d_,d_,I,f_,f_,f_,f_]; LS.orto.argtypes=[f_,f_,I,PP,I,I,f_,I,I,d_,d_,I,f_,I,f_,f_]; LH.texes.argtypes=[f_,f_,i_,I,u8,I,I,I,ctypes.c_float,I,f_,f_]
# lakásonként: alaprajzi tengely szöge (fok) és a külső falak helye (x0,x1,y0,y1) az elforgatott közös térben
KERET=json.load(open('/home/claude/build/makett/keret.json')) if os.path.exists('/home/claude/build/makett/keret.json') else {}
VAG=2.32; FALV=.10
def reszek(v,f,minl):
    A=sp.coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),)*2); _,l=cg.connected_components(A,directed=False); c=np.bincount(l[f[:,0]],minlength=l.max()+1); return f[c[l[f[:,0]]]>=minl]
def tomorit(v,f): u,i=np.unique(f,return_inverse=True); return v[u],i.reshape(-1,3).astype(np.int32)
def normal(v,f):
    n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); N=np.zeros_like(v)
    for q in range(3): np.add.at(N,f[:,q],n)
    return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-12)
def simit(v,f,it=6,l=.5,m=-.53):
    n=len(v); i=np.r_[f[:,0],f[:,1],f[:,2],f[:,1],f[:,2],f[:,0]]; j=np.r_[f[:,1],f[:,2],f[:,0],f[:,0],f[:,1],f[:,2]]; A=sp.coo_matrix((np.ones(len(i)),(i,j)),shape=(n,n)).tocsr(); A.data[:]=1; d=np.asarray(A.sum(1)).ravel(); d[d==0]=1; D=sp.diags(1/d)@A; e=sp.coo_matrix((np.ones(len(f)*3),(np.r_[f[:,0],f[:,1],f[:,2]],np.r_[f[:,1],f[:,2],f[:,0]])),shape=(n,n)).tocsr(); per=np.unique(np.concatenate((e-e.T).nonzero())); fix=np.zeros(n,bool); fix[per]=True
    for _ in range(it):
        for q in (l,m): dv=D@v-v; dv[fix]*=.3; v=v+q*dv
    return v
def sikok(v,n,ax,w,kusz=.18):
    """fal-síkok helye egy tengely mentén"""
    m=np.abs(n[:,ax])>.85; h,e=np.histogram(v[m,ax],bins=np.arange(v[:,ax].min()-.1,v[:,ax].max()+.1,.02),weights=w[m]); h=np.convolve(h,np.hanning(7),'same'); return [float(e[j]+.01) for j in range(5,len(h)-5) if h[j]==h[j-5:j+6].max() and h[j]>kusz*h.max()]
def vagas(v,f,y):
    """a makett teteje: pontos vízszintes metszés; vissza: új háló + a metszésvonal szakaszai"""
    s=v[:,1]-y; k=(s[f]<=0).sum(1); ki=[f[k==3]]; uj=[]; sz=[]; V=[v]; n=len(v); idx={}
    def metsz(a,b):
        nonlocal n
        q=(min(a,b),max(a,b))
        if q not in idx: t=s[q[0]]/(s[q[0]]-s[q[1]]); V.append((v[q[0]]+(v[q[1]]-v[q[0]])*t)[None]); idx[q]=n; n+=1
        return idx[q]
    for t in f[(k==1)|(k==2)]:
        a=[x for x in range(3) if s[t[x]]<=0]
        if len(a)==1: i=a[0]; A,B,C=t[i],t[(i+1)%3],t[(i+2)%3]; p,q=metsz(A,B),metsz(A,C); uj.append((A,p,q)); sz.append((p,q))
        else: i=[x for x in range(3) if x not in a][0]; A,B,C=t[i],t[(i+1)%3],t[(i+2)%3]; p,q=metsz(A,B),metsz(A,C); uj+=[(p,B,C),(p,C,q)]; sz.append((q,p))
    if uj: ki.append(np.array(uj,int))
    return np.concatenate(V),np.concatenate(ki),np.array(sz,int).reshape(-1,2)
def kitolt(im,jo,it=11):
    """hiányzó textúra-képpontok kitöltése a környezetből (piramis)"""
    I=[im*jo[...,None]];M=[jo.astype(np.float32)]
    for _ in range(it):
        a=cv2.resize(I[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);b=cv2.resize(M[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); I.append(a);M.append(b)
        if min(a.shape[:2])<=2: break
    r=I[-1]/np.maximum(M[-1],1e-6)[...,None]
    for i,m in zip(I[-2::-1],M[-2::-1]): u=cv2.resize(r,(i.shape[1],i.shape[0]),interpolation=cv2.INTER_LINEAR); t=np.clip(m*4,0,1)[...,None]; r=i/np.maximum(m,1e-6)[...,None]*t+u*(1-t)
    return np.where(jo[...,None]>0,im,r)
def lathato(v,f,ids,R,p):
    c=v[f].mean(1); n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; S=[np.zeros(len(f),np.float32),np.zeros(len(f),np.float32)]
    for k,r,t in zip(ids,R,p):
        D=mely_(k); H,W=D.shape; mn=cv2.erode(D,np.ones((3,3)));mx=cv2.dilate(D,np.ones((3,3))); d=c-t; z=np.linalg.norm(d,axis=1); d=d/z[:,None]; u,w=uv_dir(d@r); j=(np.clip((w*H).astype(int),0,H-1),(u*W).astype(int)%W); ok=(mn[j]-.06-.025*z<z)&(z<mx[j]+.06+.025*z); q=-(d*n).sum(1)
        for i,e in((0,1),(1,-1)): S[i]=np.maximum(S[i],np.where(ok,e*q,0))
    if (S[1]>.06).sum()>(S[0]>.06).sum(): f=f[:,::-1].copy(); S=S[::-1]
    f=f[S[0]>.05]; f=reszek(v,f,60); return tomorit(v,f)
def kesz(nev,cel=70000,S=2048,s=.025):
    t0=time.time(); K=KERET[nev]; ids=[k for k in LAK[nev] if k not in K.get('nelkul',[])]; T,W,lo,s,R,p,ym=halo(nev,ids,s=s,tau=.09,forg=-np.radians(K['szog'])); x0,x1,z0,z1=K['fal']; nz,ny,nx=T.shape; X=lo[0]+(np.arange(nx)+.5)*s;Z=lo[2]+(np.arange(nz)+.5)*s; kiv=(X<x0-.05)|(X>x1+.05); W[:,:,kiv]=0; W[(Z<z0-.05)|(Z>z1+.05)]=0
    for a,b,c,d in K.get('kivag',[]): W[np.ix_((Z>c)&(Z<d),np.ones(ny,bool),(X>a)&(X<b))]=0
    m=W>K.get('kusz',.02); v,f,_,_=marching_cubes(np.where(m,T,1.),0.,mask=m); v=(v[:,[2,1,0]]*s+lo+s/2); f=f[:,::-1]; f=reszek(v,f,K.get('minl',900)); v,f=tomorit(v,f); v=simit(v,f); n=normal(v,f)
    a=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1)/2; w=np.zeros(len(v)); [np.add.at(w,f[:,q],a/3) for q in range(3)]
    # normális a szoba felé: a látó kamerák irányába
    print('   háló',len(v),len(f),round(time.time()-t0,1),'s')
    # síkok: padló és falak kiegyenesítése
    d=np.abs(v[:,1]-ym); q=np.clip((.11-d)/.05,0,1)*(np.abs(n[:,1])>.6); v[:,1]+=(ym-v[:,1])*q
    for ax in (0,2):
        for c in sikok(v,n,ax,w): d=v[:,ax]-c; q=np.clip((.085-np.abs(d))/.035,0,1)*np.clip((np.abs(n[:,ax])-.55)/.25,0,1); v[:,ax]-=d*q
        print('   fal-síkok','xyz'[ax],np.round(sikok(v,n,ax,w),2).tolist())
    v,f=np.asarray(v,np.float32),f.astype(np.int32); r=max(0.,1-cel/len(f)); v,f=fast_simplification.simplify(v,f,target_reduction=r,agg=4); v=v.astype(np.float64); f=reszek(v,f,40); v,f=tomorit(v,f); print('   egyszerűsítve',len(v),len(f),round(time.time()-t0,1),'s')
    v,f=lathato(v,f,ids,R,p); print('   láthatóság után',len(f))
    v,f,sz=vagas(v,f,ym+VAG); v,f2=tomorit(v,np.concatenate([f.reshape(-1),sz.reshape(-1)]).reshape(-1,3)) if False else (v,f); n=normal(v,f)
    return dict(v=v,f=f.astype(np.int32),n=n,sz=sz,ym=ym,ids=ids,R=R,p=p,fal=(x0,x1,z0,z1),S=S)
class Kepek:
    """a fotók, mélységek és a köztük lévő fényerő / színhőmérséklet kiegyenlítése"""
    def __init__(q,M):
        q.D=np.ascontiguousarray(np.stack([mely_(k) for k in M['ids']])); q.im=[np.ascontiguousarray(cv2.cvtColor(cv2.imread(IMG+k+'.jpg'),cv2.COLOR_BGR2RGB)) for k in M['ids']]; q.P=(ctypes.POINTER(ctypes.c_uint8)*len(q.im))(*[x.ctypes.data_as(ctypes.POINTER(ctypes.c_uint8)) for x in q.im]); q.h,q.w=q.im[0].shape[:2]; q.R=np.ascontiguousarray(M['R'].reshape(-1,9)); q.p=np.ascontiguousarray(M['p']); q.K=len(q.im); q.g=np.ones((q.K,3),np.float32); q.kiegyenlit(M)
    def szin(q,k,v,n):
        """v pontok színe a k. képen, láthatósággal"""
        r=q.R[k].reshape(3,3); d=(v-q.p[k]); z=np.linalg.norm(d,axis=1); d=d/z[:,None]; u,w=uv_dir(d@r); H,W=q.D.shape[1:]; dz=q.D[k][np.clip((w*H).astype(int),0,H-1),(u*W).astype(int)%W]; c=-(d*n).sum(1); ok=(np.abs(dz-z)<.05+.025*z)&(c>.25); j=(np.clip((w*q.h).astype(int),0,q.h-1),(u*q.w).astype(int)%q.w); return q.kis[k][j]/255.,ok
    def kiegyenlit(q,M):
        q.kis=[cv2.blur(x,(25,25)) for x in q.im]; v,n=M['v'],M['n'].copy(); i=np.random.default_rng(0).permutation(len(v))[:30000]; v,n=v[i],n[i]
        C=[q.szin(k,v,n) for k in range(q.K)]; C2=[q.szin(k,v,-n) for k in range(q.K)]
        if sum(c[1].sum() for c in C2)>sum(c[1].sum() for c in C): C=C2
        A=[];B=[];G_=[]
        for a in range(q.K):
            for b in range(a+1,q.K):
                m=C[a][1]&C[b][1]&(C[a][0].min(1)>.06)&(C[b][0].min(1)>.06)&(C[a][0].max(1)<.93)&(C[b][0].max(1)<.93)
                if m.sum()<60: continue
                l=np.median(np.log(C[a][0][m]/C[b][0][m]),axis=0); w=np.sqrt(min(m.sum(),1500)/1500); r=np.zeros(q.K); r[a]=w;r[b]=-w; A.append(r);B.append(-l*w)
        for a in range(q.K): r=np.zeros(q.K); r[a]=.45; A.append(r);B.append(np.zeros(3))
        x=np.linalg.lstsq(np.array(A),np.array(B),rcond=None)[0]; x=np.clip(x,-.35,.35); q.g=np.ascontiguousarray(np.exp(x).astype(np.float32)); print('   színkiegyenlítés',dict(zip([k.split('-',1)[1] for k in M['ids']],np.round(q.g,2).tolist())))
def sut(M,Q):
    v,f,n,S=M['v'],M['f'],M['n'],M['S']; t0=time.time(); at=xatlas.Atlas(); u,i=np.unique(f,return_inverse=True); vv=v[u].astype(np.float32); ff=i.reshape(-1,3).astype(np.uint32); at.add_mesh(vv,ff,n[u].astype(np.float32)); co=xatlas.ChartOptions(); co.max_iterations=1; co.max_cost=6.; co.normal_deviation_weight=1.2; po=xatlas.PackOptions(); po.resolution=S; po.padding=2; po.bilinear=True; po.create_image=False; at.generate(co,po); vm,fi,uv=at[0]; print('   kiterítve: lapfoltok',at.chart_count,'méret',at.width,at.height,'texel/m',round(at.texels_per_unit*S/max(at.width,at.height),1),round(time.time()-t0,1),'s')
    k=S/max(at.width,at.height); uv=uv*np.array([at.width,at.height])*k; V=vv[vm].astype(np.float32); N=n[u][vm].astype(np.float32); F=fi.astype(np.int32); o=np.zeros((S,S,3),np.float32); su=np.zeros((S,S),np.float32); jo=np.zeros((S,S),np.float32)
    LS.sut(V,N,np.ascontiguousarray(uv.astype(np.float32)),np.ascontiguousarray(F),len(F),S,Q.P,Q.w,Q.h,Q.D,Q.D.shape[2],Q.D.shape[1],Q.R,Q.p,Q.K,Q.g,o,su,jo); lat=jo>0; print('   látott textúra',round(float(lat.sum()/max(1,(su>0).sum())),3),round(time.time()-t0,1),'s')
    o=kitolt(o,lat.astype(np.float32)); return V,F,(uv/S).astype(np.float32),np.clip(o,0,255).astype(np.uint8),N
def sikkep(Q,P0,U,Vv,nrm,m_per_px,at):
    """P0 sarokból U és V irányban kiterített sík képe; vissza: kép, látott-maszk"""
    lu,lv=np.linalg.norm(U),np.linalg.norm(Vv); w,h=max(8,int(round(lu/m_per_px))),max(8,int(round(lv/m_per_px))); a,b=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); P=(P0+a[...,None]*U+b[...,None]*Vv).reshape(-1,3).astype(np.float32); N=np.tile(np.asarray(nrm,np.float32),(len(P),1)); o=np.zeros((len(P),3),np.float32); jo=np.zeros(len(P),np.float32); LS.orto(np.ascontiguousarray(P),np.ascontiguousarray(N),len(P),Q.P,Q.w,Q.h,Q.D,Q.D.shape[2],Q.D.shape[1],Q.R,Q.p,Q.K,Q.g,at,o,jo); return o.reshape(h,w,3),jo.reshape(h,w)
def nezT(V,F,UV,tx,cel,tav,az,el,w=1000,h=760,fov=40,cull=1):
    a,e=np.radians(az),np.radians(el); ir=np.array([np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)]); cp=cel+ir*tav; fw=-ir; r=np.cross(fw,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,fw); K=np.stack([r,u,-fw]); q=2; o=np.ones((h*q,w*q,3),np.float32)*np.array([.90,.93,.96],np.float32); zb=np.full((h*q,w*q),1e9,np.float32); LH.texes(np.ascontiguousarray(((V-cp)@K.T).astype(np.float32)),np.ascontiguousarray(UV),np.ascontiguousarray(F),len(F),np.ascontiguousarray(tx),tx.shape[0],w*q,h*q,h*q/2/np.tan(np.radians(fov)/2),cull,o,zb); return cv2.cvtColor(cv2.resize((np.clip(o,0,1)*255).astype(np.uint8),(w,h),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2BGR)
def lap(P0,U,V_,uv):
    """téglalap két háromszögből; uv: (u0,v0,u1,v1) a textúrán"""
    P=np.array([P0,P0+U,P0+U+V_,P0+V_]); u0,v0,u1,v1=uv; return P,np.array([[0,2,1],[0,3,2]]),np.array([[u0,v0],[u1,v0],[u1,v1],[u0,v1]])
def hatterek(M,Q):
    """padló és a négy külső fal képe egyetlen kis textúrán: a makett lyukai (ágy alatt, ablakban, ajtóban) mögött ez látszik"""
    x0,x1,z0,z1=M['fal']; y0=M['ym']; H=VAG; r=.0085; e=np.array; L=[]
    for nev,P0,U,V_,n,at in [('padlo',e([x0,y0,z0]),e([x1-x0,0,0]),e([0,0,z1-z0]),(0,1,0),0),('x0',e([x0,y0+H,z1]),e([0,0,z0-z1]),e([0,-H,0]),(1,0,0),1),('x1',e([x1,y0+H,z0]),e([0,0,z1-z0]),e([0,-H,0]),(-1,0,0),1),('z0',e([x0,y0+H,z0]),e([x1-x0,0,0]),e([0,-H,0]),(0,0,1),1),('z1',e([x1,y0+H,z1]),e([x0-x1,0,0]),e([0,-H,0]),(0,0,-1),1)]:
        o,jo=sikkep(Q,P0.astype(float),U.astype(float),V_.astype(float),n,r,at); jo=cv2.morphologyEx(jo,cv2.MORPH_OPEN,np.ones((5,5))); im=np.clip(kitolt(o,jo),0,255).astype(np.uint8); m=(jo<.5).astype(np.uint8); s=.25; k=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); km=cv2.resize(m,(k.shape[1],k.shape[0]),interpolation=cv2.INTER_NEAREST); k=cv2.inpaint(k,km,4,cv2.INPAINT_TELEA); im=np.where(m[...,None]>0,cv2.resize(k,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC),im); L.append((nev,P0,U,V_,n,im,float(jo.mean())))
    w=max(q[5].shape[1] for q in L)+8; h=sum(q[5].shape[0]+8 for q in L); T=np.zeros((h,w,3),np.uint8); y=4; V=[];F=[];UV=[]
    for nev,P0,U,V_,n,im,jo in L:
        a,b=im.shape[:2]; T[y-4:y+a+4,:b+8]=cv2.copyMakeBorder(im,4,4,4,4,cv2.BORDER_REPLICATE); P,f,uv=lap(P0-np.array(n)*.03,U,V_,(4/w,y/h,(4+b)/w,(y+a)/h)); F.append(f+4*len(V)); V.append(P);UV.append(uv); y+=a+8
    print('   háttérlapok',[(q[0],round(q[6],2)) for q in L],T.shape); return np.concatenate(V).astype(np.float32),np.concatenate(F).astype(np.int32),np.concatenate(UV).astype(np.float32),T
def peremek(M):
    """a falak felső pereme: a metszésvonal mentén vékony, világos sáv a fal belseje felé + a külső fal vastagsága"""
    v,sz,n=M['v'],M['sz'],M['n']; y=M['ym']+VAG; V=[];F=[]; x0,x1,z0,z1=M['fal']; A,B=v[sz[:,0]],v[sz[:,1]]; d=B-A; l=np.linalg.norm(d,axis=1); jo=l>1e-4; A,B,d,l=A[jo],B[jo],d[jo],l[jo]
    # összefüggő vonalak: a rövidek (növény, lámpa) kimaradnak; a sarkoknál közös irány, hogy a sáv folytonos legyen
    u,q=np.unique(sz[jo],return_inverse=True); q=q.reshape(-1,2); _,c=cg.connected_components(sp.coo_matrix((np.ones(len(q)),(q[:,0],q[:,1])),shape=(len(u),)*2),directed=False); ossz=np.bincount(c[q[:,0]],weights=l); k=ossz[c[q[:,0]]]>.6; sn=np.stack([d[:,2],np.zeros(len(d)),-d[:,0]],1); sn/=np.linalg.norm(sn,axis=1,keepdims=True)+1e-9; nn=n[sz[jo][:,0]]+n[sz[jo][:,1]]; sn*=-np.sign((sn*nn).sum(1))[:,None]   # a szobától elfelé
    vn=np.zeros((len(u),3)); [np.add.at(vn,q[:,i],sn*l[:,None]) for i in(0,1)]
    for _ in range(3):   # simítás a vonal mentén
        w=vn/(np.linalg.norm(vn,axis=1,keepdims=True)+1e-9); vn=w.copy(); np.add.at(vn,q[:,0],w[q[:,1]]*.7); np.add.at(vn,q[:,1],w[q[:,0]]*.7)
    vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9; P=v[u]; be=P+vn*FALV*.55; V=list(P)+list(be); m=len(u); F=[]
    for i,(a,b_) in enumerate(q):
        if k[i]: F+=[(a,b_,b_+m),(a,b_+m,a+m)]
    t=.22; e=np.array
    for P0,U,W_ in [(e([x0-t,y,z0-t]),e([t,0,0]),e([0,0,z1-z0+2*t])),(e([x1,y,z0-t]),e([t,0,0]),e([0,0,z1-z0+2*t])),(e([x0,y,z0-t]),e([x1-x0,0,0]),e([0,0,t])),(e([x0,y,z1]),e([x1-x0,0,0]),e([0,0,t]))]: b=len(V); V+=[P0,P0+W_,P0+W_+U,P0+U]; F+=[(b,b+1,b+2),(b,b+2,b+3)]
    V=np.array(V,np.float32); V[:,1]=y+.002; return V,np.array(F,np.int32)
def rajzol(res,cel,tav,az,el,w=1000,h=760,fov=40,q=2):
    a,e=np.radians(az),np.radians(el); ir=np.array([np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)]); cp=cel+ir*tav; fw=-ir; r=np.cross(fw,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,fw); K=np.stack([r,u,-fw]); o=np.ones((h*q,w*q,3),np.float32)*np.array([.10,.17,.27],np.float32); zb=np.full((h*q,w*q),1e9,np.float32); fl=h*q/2/np.tan(np.radians(fov)/2); c=lambda V:np.ascontiguousarray(((V-cp)@K.T).astype(np.float32))
    for V,F,UV,T,cull in res:
        if UV is None: LH.harom(c(V),np.ascontiguousarray(np.tile(np.array([.95,.93,.89],np.float32),(len(V),1))),np.ascontiguousarray(F),len(F),w*q,h*q,fl,0,o,zb)
        else:
            S=max(T.shape[:2]); 
            if T.shape[0]!=T.shape[1]: X=np.zeros((S,S,3),np.uint8); X[:T.shape[0],:T.shape[1]]=T; UV=UV*np.array([T.shape[1]/S,T.shape[0]/S],np.float32); T=X
            LH.texes(c(V),np.ascontiguousarray(UV.astype(np.float32)),np.ascontiguousarray(F),len(F),np.ascontiguousarray(T),S,w*q,h*q,fl,cull,o,zb)
    return cv2.cvtColor(cv2.resize((np.clip(o,0,1)*255).astype(np.uint8),(w,h),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2BGR)
if __name__=='__main__':
    nev=sys.argv[1]; M=kesz(nev); Q=Kepek(M); V,F,UV,tx,N=sut(M,Q); HV,HF,HU,HT=hatterek(M,Q); PV,PF=peremek(M); cv2.imwrite(f'/tmp/{nev}-tex.jpg',cv2.cvtColor(tx,cv2.COLOR_RGB2BGR),[1,85]); cv2.imwrite(f'/tmp/{nev}-hat.jpg',cv2.cvtColor(HT,cv2.COLOR_RGB2BGR),[1,85]); x0,x1,z0,z1=M['fal']; cel=np.array([(x0+x1)/2,M['ym']+.5,(z0+z1)/2]); res=[(HV,HF,HU,HT,1),(V,F,UV,tx,1),(PV,PF,None,None,0)]
    # a háttérlapok csak a hiányzó helyeken látszanak: a padló 3 cm-rel lejjebb, a falak 3 cm-rel kijjebb vannak
    pickle.dump((M,res,N),open(f'/home/claude/build/makett/{nev}.pkl','wb')); cv2.imwrite(f'/tmp/m-{nev}.jpg',np.vstack([np.hstack([rajzol(res,cel,11.5,a,e) for a,e in q]) for q in (((70,50),(160,50)),((250,50),(90,84)))]),[1,88])
