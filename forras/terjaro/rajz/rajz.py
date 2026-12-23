import numpy as np,cv2,json,ctypes,sys,os
from concurrent.futures import ThreadPoolExecutor
from scipy.spatial.transform import Rotation as Rot
WEB='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/'; TER=os.environ.get('TER',WEB+'ter/')
L=ctypes.CDLL('/home/claude/build/rajz/librajz.so'); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); dp=np.ctypeslib.ndpointer(np.float64,flags='C'); u8=np.ctypeslib.ndpointer(np.uint8,flags='C'); ip=np.ctypeslib.ndpointer(np.int32,flags='C')
L.rajz.argtypes=[fp,fp,fp,ctypes.c_int,ctypes.c_int,ctypes.c_int,dp,ctypes.POINTER(ctypes.POINTER(ctypes.c_uint8)),ip,ip,ctypes.c_int,ctypes.c_int,ctypes.c_float,ctypes.c_float,fp,fp,ctypes.c_int,ctypes.c_int]; L.kever.argtypes=[fp,fp,ctypes.c_int,ctypes.c_float,ctypes.c_float,u8]
J=json.load(open(TER+'ter.json')); W,H=J['W'],J['H']; EL={}
UGRO=2.8      # a nagyon távoli helyek közti út ennyi méterre rövidül (ok = 3), középen egyenletes áttűnéssel
def el_be(e):
    a,b,t,q,ok,via,c,sz=e; t=np.array(t,float); R=Rot.from_quat(q).as_matrix(); via=np.array(via,float) if via else None; c=c or None; sz=np.array(sz,float)/100 if sz else np.zeros(3)
    if ok==3: t=t*min(1,UGRO/np.linalg.norm(t))
    EL[(a,b)]=(R,t,ok,via,c,sz); EL[(b,a)]=(R.T,-R.T@t,ok,None if via is None else R.T@(via-t),None if c is None else 1-c,-sz)
for e in J['e']: el_be(e)
_at={};_d={};_k={};_o={}
NULLA=np.zeros((H,W),np.float32)
def melyseg(k):
    if k in _d: return _d[k]
    h=J['h'][k]; f=J['cs'][h['cs']]['f']
    if f not in _at: _at[f]=cv2.imread(TER+f)
    I=_at[f][h['i']*H:(h['i']+1)*H].astype(np.int32); q=(I[...,1]<<2)|(I[...,2]>>6); _d[k]=np.ascontiguousarray((h['lo']*np.exp(q*np.log(h['hi']/h['lo'])/1023)).astype(np.float32))
    e=I[...,0]; _o[k]=(np.ascontiguousarray((((e>>4)-8)/7.5).astype(np.float32)),np.ascontiguousarray((((e&15)-8)/7.5).astype(np.float32))); return _d[k]
def kep(k):
    if k in _k: return _k[k]
    im=cv2.cvtColor(cv2.imread(WEB+'img/'+k+'.jpg'),cv2.COLOR_BGR2RGB); M=[np.ascontiguousarray(im)]
    for _ in range(6): M.append(np.ascontiguousarray(cv2.resize(M[-1],(M[-1].shape[1]//2,M[-1].shape[0]//2),interpolation=cv2.INTER_AREA)))
    P=(ctypes.POINTER(ctypes.c_uint8)*7)(*[m.ctypes.data_as(ctypes.POINTER(ctypes.c_uint8)) for m in M]); _k[k]=(M,P,np.array([m.shape[1] for m in M],np.int32),np.array([m.shape[0] for m in M],np.int32))
    if len(_k)>6: _k.pop(next(iter(_k)))
    return _k[k]
def felulet(k,Rw,pw,C,cp,w,h,fov,lep=1):
    """Rw,pw: a hely tájolása és helye a közös térben; C: kamera tengelyei (oszlopok: jobb, fel, hátra), cp: kamera helye"""
    M=np.zeros((3,4)); M[:,:3]=C.T@Rw; M[:,3]=C.T@(pw-cp); D=melyseg(k); Mi,P,mw,mh=kep(k); out=np.zeros((h,w,5),np.float32); zb=np.full((h,w),1e9,np.float32); r=np.linalg.norm(pw-cp); q=np.clip((r-.02)/.28,0,1); kz=float(q*q*(3-2*q)); n=4
    with ThreadPoolExecutor(2) as ex: list(ex.map(lambda i:L.rajz(D,*_o.get(k,(NULLA,NULLA)),W,H,lep,M.copy(),P,mw,mh,w,h,np.radians(fov),kz,out,zb,h*i//n,h*(i+1)//n),range(n)))
    # háttér: ahol a felületnek nincs pontja, ott a fotó irány szerinti színe
    if (out[...,3]<=0).any():
        fl=w/2/np.tan(np.radians(fov)/2); x,y=np.meshgrid(np.arange(w)+.5-w/2,h/2-np.arange(h)-.5); d=np.stack([x/fl,y/fl,-np.ones_like(x)],-1); d/=np.linalg.norm(d,axis=-1,keepdims=True); d=d@C.T@Rw; u=(np.arctan2(d[...,2],d[...,0])/2/np.pi)%1; v=np.arccos(np.clip(d[...,1],-1,1))/np.pi; im=_k[k][0][2]; hg=cv2.remap(im,(u*im.shape[1]).astype(np.float32),(v*im.shape[0]).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP); z=out[...,3]<=0; out[z]=np.c_[hg[z].astype(np.float32),np.full(int(z.sum()),.004,np.float32),np.ones(int(z.sum()),np.float32)]
    return np.ascontiguousarray(out)
def kamera(d,fel=0.):
    """nézési irány (x,z) és emelkedés -> tengelyek"""
    f=np.array([d[0],0,d[1]],float); f/=np.linalg.norm(f); f=f*np.cos(fel)+np.array([0,np.sin(fel),0]); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f); return np.stack([r,u,-f],1)
def smooth(x): x=np.clip(x,0,1); return x*x*(3-2*x)
def ut(a,b):
    R,t,ok,via,_,_=EL[(a,b)]
    if via is None: return lambda f:t*f
    k=2*via-t/2; n=64; P=np.array([2*f*(1-f)*k+f*f*t for f in np.linspace(0,1,n+1)]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; return lambda f:np.array([np.interp(f*s[-1],s,P[:,i]) for i in range(3)])
def atmenet(a,b,f,w=640,h=400,fov=75,nezet=0.,lep=1,irany=None):
    R,t,ok,via,c,sz=EL[(a,b)]; P=ut(a,b); p=P(f); q=P(min(1,f+.12))-P(max(0,f-.12)) if irany is None else np.asarray(irany); an=np.arctan2(q[2],q[0])+np.radians(nezet); C=kamera((np.cos(an),np.sin(an)))
    A=felulet(a,np.eye(3),np.zeros(3),C,p,w,h,fov,lep); B=felulet(b,R,t,C,p,w,h,fov,lep); x=(f-c+.14)/.28 if c is not None else (f-.34)/.32 if ok>=2 else (f-.2)/.6; m=float(smooth(x)) if ok>=2 or c is not None else float(np.clip(smooth(x),.015,.985)); o=np.zeros((h,w,3),np.uint8); A[...,:3]=np.clip(A[...,:3]*2**(sz*m),0,255); B[...,:3]=np.clip(B[...,:3]*2**(-sz*(1-m)),0,255); L.kever(np.ascontiguousarray(A),np.ascontiguousarray(B),w*h,m,0. if ok>=2 or c is not None else 1.,o); return cv2.cvtColor(o,cv2.COLOR_RGB2BGR),A,B
if __name__=='__main__':
    ki=sys.argv[1]; r=[]
    for q in sys.argv[2:]:
        a,b=q.split('+')[:2]; s=[]
        for f in (.15,.35,.5,.65,.85):
            im,_,_=atmenet(a,b,f); s.append(im)
        cv2.putText(s[0],f'{a} - {b} {np.linalg.norm(EL[(a,b)][1]):.1f}m',(8,22),0,.6,(0,0,255),2); r.append(np.hstack(s))
    cv2.imwrite(ki,np.vstack(r),[1,85])
