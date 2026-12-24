# mentett párosításokból újraszámolt helyzet: pozitív mélység ellenőrzéssel, a függőleges elmozdulás korlátozásával
from kozos import *; import pickle,sys,time
rng=np.random.default_rng(3)
def cheir(a,B,t):
    ab=(a*B).sum(1);at=a@t;bt=B@t;den=1-ab**2
    za=(-at+ab*bt)/np.maximum(den,1e-9);zb=(bt-ab*at)/np.maximum(den,1e-9)
    small=den<np.sin(np.radians(1.2))**2
    return ((za>0)&(zb>0))|(small&(ab>0)), ((za<0)&(zb<0))|(small&(ab>0))
def score(A,B,yaws,th,ii,ymax,topk=4):
    best=(0,None)
    for y in yaws:
        a=A@Ry(y).T.astype(np.float32); n=np.cross(a,B); nn=np.linalg.norm(n,axis=1)
        n1=n/np.maximum(nn,1e-6)[:,None]; t=np.cross(n1[ii[:,0]],n1[ii[:,1]]); tn=np.linalg.norm(t,axis=1); g=tn>.02; t=t[g]/tn[g][:,None]
        t=t[np.abs(t[:,1])<ymax]
        if not len(t): continue
        E=np.abs(n@t.T)/np.maximum(nn,.03)[:,None]<th; c=E.sum(0)
        for j in np.argsort(-c)[:topk]:
            if c[j]<=best[0]: break
            p,m=cheir(a,B,t[j]); cp=int((E[:,j]&p).sum()); cm=int((E[:,j]&m).sum())
            if max(cp,cm)>best[0]: best=(max(cp,cm),(float(y),t[j]*(1 if cp>=cm else -1)))
    return best
def solve(A,B,ymax=.35,th=np.radians(.9)):
    g=(np.abs(A[:,1])<.86)&(np.abs(B[:,1])<.86); A,B=A[g].astype(np.float32),B[g].astype(np.float32)
    if len(A)<12: return 0,None,A,B
    ii=rng.integers(0,len(A),(300,2)); ii=ii[ii[:,0]!=ii[:,1]]
    c,s=score(A,B,np.radians(np.arange(0,360,3.)),th*1.5,ii,ymax)
    if s is None: return 0,None,A,B
    ii=rng.integers(0,len(A),(700,2)); ii=ii[ii[:,0]!=ii[:,1]]
    c,s=score(A,B,s[0]+np.radians(np.arange(-4,4.1,.5)),th,ii,ymax)
    return c,s,A.astype(float),B.astype(float)
if __name__=='__main__':
    R=pickle.load(open('sift_par.pkl','rb')); O={}; t0=time.time()
    ST={'emelet','lepcsohaz'}
    for (a,b),(c,s,A,B) in R.items():
        ym=.95 if (a in ST or b in ST or {a,b}=={'fedett-bejaro','folyoso-fregatt'} or {a,b}=={'fedett-bejaro','folyoso-kaloz'}) else .22
        O[(a,b)]=solve(A,B,ym)
    pickle.dump(O,open('par2.pkl','wb')); print('idő',time.time()-t0)
    for (a,b),(c,s,A,B) in sorted(O.items(),key=lambda q:-q[1][0]):
        if s is None or c<22: continue
        print(f'{a:20s}{b:20s}{len(A):5d}{c:5d} szög {np.degrees(s[0])%360:6.1f} t {np.round(s[1],2)}  (régi {R[(a,b)][0]})')
