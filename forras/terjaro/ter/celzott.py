# célzott párosítás: ráközelített nézetek az összekötő ajtó / nyílás irányában, a teljes felbontású (8K) képekből
from dlg import *; import pickle,sys
from priorral import u_of,cons,O
from parok2 import solve
import functools
def big(k):
    f=IMG+k+'-8k.jpg'; im=cv2.imread(f if os.path.exists(f) else IMG+k+'.jpg'); return im
@functools.lru_cache(maxsize=2)
def bigc(k): return big(k)
def nezet(k,u,p,fov,n=900):
    im=bigc(k); px=im.shape[1]/360*fov/S; r=view_rays(S,fov,u%1,p); im2=im if px<1.4 else im
    w=render(im2,r) if px<1.6 else cv2.resize(render(im2,view_rays(S*2,fov,u%1,p)),(S,S),interpolation=cv2.INTER_AREA)
    x=cv2.cvtColor(w,cv2.COLOR_BGR2RGB).astype(np.float32).transpose(2,0,1)[None]/255
    kp,s,d=EX.run(None,{'image':x}); kp=kp[0].astype(np.float32);s=s[0];d=d.reshape(-1,128) if d.shape[-1]==128 else d[0].T
    o=np.argsort(-s)[:n]; kp=kp[o];d=d[o].astype(np.float32); q=np.clip(kp.astype(int),0,S-1); b=r[q[:,1],q[:,0]]; return kp,d,(b/np.linalg.norm(b,axis=1,keepdims=True)).astype(np.float32)
def par(a,b,ua,ub,pa=0,pb=0,extra=(),th=.2):
    VA={};VB={}
    def ga(*q): 
        if q not in VA: VA[q]=nezet(a,*q)
        return VA[q]
    def gb(*q):
        if q not in VB: VB[q]=nezet(b,*q)
        return VB[q]
    komb=[]
    for fa in (30,48): 
        for fb in (52,78): komb.append(((ua,pa,fa),(ub+.5,0,fb)))
    for fb in (30,48):
        for fa in (52,78): komb.append(((ua+.5,0,fa),(ub,pb,fb)))
    komb+=[((ua,0,78),(ub+.5,0,78)),((ua+.5,0,78),(ub,0,78)),((ua+.25,0,84),(ub-.25,0,84)),((ua-.25,0,84),(ub+.25,0,84))]+list(extra)
    X=[];Y=[];r=[]
    for va,vb in komb:
        A,B=ga(*va),gb(*vb)
        if len(A[0])<20 or len(B[0])<20: r.append(0); continue
        i,j,s=lg(A,B,th); r.append(len(i))
        if len(i)>=5: X.append(A[2][i]);Y.append(B[2][j])
    if not X: return None,r
    X=np.concatenate(X);Y=np.concatenate(Y); q=np.round(np.concatenate([X,Y],1)/.004).astype(int); _,ix=np.unique(q,axis=0,return_index=True); return (X[ix],Y[ix]),r
_G=pickle.load(open('helyek.pkl','rb'))
def u_poz(a,b):
    # irány a korábbi közös megoldásból, ha nincs nyíl (vagy a nyíl pontatlan)
    if a in _G and b in _G and _G[a]['resz']==_G[b]['resz']:
        d=_G[a]['R'].T@(_G[b]['p']-_G[a]['p']); return float((np.arctan2(d[2],d[0])/(2*np.pi))%1)
    return None
def fmt(c,s): return c,None if s is None else (round(float(np.degrees(s[0]))%360),np.round(s[1],2).tolist())
if __name__=='__main__':
    f='cel_par.pkl'; R=pickle.load(open(f,'rb')) if os.path.exists(f) else {}
    for q in sys.argv[1:]:
        t=time.time(); w=q.split('+'); a,b=w[:2]; ua,ub=u_poz(a,b),u_poz(b,a)
        if ua is None: ua,ub=u_of(a,b),u_of(b,a)
        if ua is None or ub is None: print(a,b,'nincs irány'); continue
        if (a,b) in R and len(w)==2: continue
        if len(w)>2: ua,ub=float(w[2]),float(w[3])
        m,r=par(a,b,ua,ub); 
        if m is None: print(a,b,'nincs',r); continue
        X,Y=m; old=O.get((a,b)); 
        st=a in('emelet','lepcsohaz') or b in('emelet','lepcsohaz')
        c1,s1,*_=solve(X,Y,.95 if st else .3,np.radians(.8)); c2,s2,A2,B2,y0,t0=cons(X,Y,ua,ub,th=np.radians(.8),ym=.95 if st else .35)
        R[(a,b)]=(X,Y,ua,ub); pickle.dump(R,open(f,'wb'))
        print(a,b,'párok',len(X),r,'| szabad',*fmt(c1,s1),'| nyilakkal',*fmt(c2,s2),'várt',round(y0),np.round(t0,2).tolist(),round(time.time()-t),'s',flush=True)
