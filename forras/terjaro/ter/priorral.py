# páronkénti megoldás a nyilak irányából vett előzetes tudással
import pickle; from kozos import *; from parok2 import score; from poz0 import linkset
rng=np.random.default_rng(5)
O=pickle.load(open('par2.pkl','rb')); O3=pickle.load(open('par3.pkl','rb')); O.update(O3)
def u_of(a,b):
    if a not in SC: return None
    for to,u,v in linkset(a):
        if to==b: return u
    s=(SC.get(a) or {}).get('sign')
    if s:
        for r in s[2]:
            if r[0]==b: return s[0]
    return None
def cons(A,B,uab,uba,th=np.radians(1.0),dy=32,dt=38,ym=.35):
    """uab: A-ból B felé, uba: B-ből A felé (panoráma x)"""
    g=(np.abs(A[:,1])<.86)&(np.abs(B[:,1])<.86); A,B=A[g].astype(np.float32),B[g].astype(np.float32)
    pab,pba=2*np.pi*uab,2*np.pi*uba; t0=np.array([np.cos(pba),0,np.sin(pba)])
    # Ry(y) d_ab = -d_ba ; Ry(y): atan2(z,x)=phi -> phi - y
    y0=pab-(pba+np.pi); ii=rng.integers(0,len(A),(900,2)); ii=ii[ii[:,0]!=ii[:,1]]; best=(0,None)
    for y in y0+np.radians(np.arange(-dy,dy+.1,1.0)):
        a=A@Ry(y).T.astype(np.float32); n=np.cross(a,B); nn=np.linalg.norm(n,axis=1); n1=n/np.maximum(nn,1e-6)[:,None]
        t=np.cross(n1[ii[:,0]],n1[ii[:,1]]); tn=np.linalg.norm(t,axis=1); k=tn>.02; t=t[k]/tn[k][:,None]; t*=np.sign(t@t0)[:,None]; t=t[(t@t0>np.cos(np.radians(dt)))&(np.abs(t[:,1])<ym)]
        if not len(t): continue
        E=np.abs(n@t.T)/np.maximum(nn,.03)[:,None]<th; c=E.sum(0)
        for j in np.argsort(-c)[:4]:
            if c[j]<=best[0]: break
            from parok2 import cheir
            p,m=cheir(a,B,t[j]); q=int((E[:,j]&p).sum())
            if q>best[0]: best=(q,(float(y),t[j]))
    return best[0],best[1],A.astype(float),B.astype(float),np.degrees(y0)%360,t0
if __name__=='__main__':
    out={}
    for p in sorted(O):
        c,s,A,B=O[p]
        if A is None or len(A)<20: continue
        ua,ub=u_of(*p),u_of(p[1],p[0])
        if ua is None or ub is None: continue
        st='emelet' in p or 'lepcsohaz' in p or p==('fedett-bejaro','folyoso-fregatt')
        c2,s2,A2,B2,y0,t0=cons(A,B,ua,ub,ym=.95 if st else .35)
        if s2 is None: print(p,'nincs'); continue
        egy=s is not None and abs((np.degrees(s[0]-s2[0])+180)%360-180)<4 and s[1]@s2[1]>.97
        out[p]=(c2,s2,A2,B2,c,egy); 
        if not egy or c<60: print(f'{p[0]:20s}{p[1]:20s} párok {len(A):4d} | szabad {c:4d} {None if s is None else (round(np.degrees(s[0])%360),np.round(s[1],2).tolist())} | nyilakkal {c2:4d} {(round(np.degrees(s2[0])%360),np.round(s2[1],2).tolist())} várt {y0:.0f} {np.round(t0,2).tolist()} {"EGYEZIK" if egy else ""}',flush=True)
    pickle.dump(out,open('par4.pkl','wb')); print('kész',len(out))
