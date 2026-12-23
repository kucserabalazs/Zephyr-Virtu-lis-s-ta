# közös megoldás: minden fotóhely tájolása, helye és kameramagassága. A méretarányt a padlópontok adják (kamera ~1,6 m magasan),
# mert azok 1-3 %-ra pontosak; a mélységháló léptéke csak ott szól bele, ahol nincs közös padlópont.
from kozos import *; import pickle,sys
from scipy.optimize import least_squares
import leptek as LP
HK=1.6; KINT={'utca','kapu','oldal-bejaro','hatso-lepcso','kert','biciklik','sup','steg','steg-viz','korvett-terasz','schooner-terasz2','fregatt-erkely','fregatt-erkely2','fregatt-erkely-halo'}
HALO={'fregatt-halo','fregatt-halo2','korvett-halo2','schooner-halo'}
def rot(psi,ax,az): return cv2.Rodrigues(np.array([ax,0.,az]))[0]@Ry(psi)
def szint(k):
    if k in KINT or k in HALO or k.startswith('strand') or k=='emelet': return None
    g=SC[k]['g'] if k in SC else 'haz'; return {'haz':'folyoso' if k in('folyoso-fregatt','folyoso-kaloz','emeleti-terasz') else 'fold','korvett':'fold','dingi':'fold','kaloz':'folyoso','fregatt':'folyoso','schooner':'sch'}.get(g,g)
# fürdőszobák: a csukott ajtó mögött nincs közös padlópont, ezért a távolságot a szoba sarkaiból számolt doboz adja (makett/furdok.py, furdotav.py)
FURDO_L={("korvett-eloszoba","korvett-furdo"):1.90,("fregatt-eloszoba","fregatt-furdo"):1.61,("schooner-eloter","schooner-furdo"):2.46,("kaloz-eloter","kaloz-furdo"):1.36,("dingi-eloter","dingi-furdo"):1.62}
def tavok(p,e):
    if p in FURDO_L: return [(1,float(np.log(FURDO_L[p]/HK)),.015)]
    """[(csomópont-index 0/1, log(L/h), szórás)]"""
    r=LP.becsles(p,e); ki=[]; van=False; pq=[(i,r['padlo'+n]) for i,n in((0,'A'),(1,'B')) if 'padlo'+n in r and r['padlo'+n][1]<.12 and p[i] not in HALO]
    for i,q in pq:   # ha a két kép padlópontjai ugyanazt mondják, megbízható; ha csak az egyikből van, óvatosabban
        el=abs(np.log(pq[0][1][0]/pq[1][1][0])) if len(pq)==2 else .06; ki.append((i,np.log(q[0]/HK),.012+q[1]/np.sqrt(q[2]/8)+.8*el)); van=van or el<.12
    a,b=r['kozelA'],r['kozelB']; s=.16+.5*abs(np.log(a/b)); s=s*(3 if van else 1)
    ki+=[(0,np.log(a/HK),s),(1,np.log(b/HK),s)]; return ki
def solve(E,ids,verb=True):
    n=len(ids);ix={k:i for i,k in enumerate(ids)}; rng=np.random.default_rng(0); T={p:tavok(p,e) for p,e in E.items()}
    L0={p:float(np.exp(np.average([q[1] for q in t],weights=[1/q[2]**2 for q in t])+np.log(HK))) for p,t in T.items()}
    deg={k:sum(e['n'] for p,e in E.items() if k in p) for k in ids}; root=max(deg,key=deg.get); pose={root:(np.eye(3),np.zeros(3))}
    while len(pose)<n:
        best=None
        for (a,b),e in E.items():
            if (a in pose)!=(b in pose):
                q=e['n']/(1+8*(e['sa']+e['sb']))
                if best is None or q>best[0]: best=(q,a,b,e)
        _,a,b,e=best; L=L0[(a,b)]
        if a in pose: W,p=pose[a]; Wb=W@e['R'].T; pose[b]=(Wb,p-Wb@(e['t']*L))
        else: W,p=pose[b]; pose[a]=(W@e['R'],p+W@(e['t']*L))
    x=np.zeros(n*7)
    for k,(W,p) in pose.items():
        i=ix[k]; psi=np.arctan2(W[0,2],W[0,0]); x[i*7]=psi; r=cv2.Rodrigues(W@Ry(psi).T)[0].ravel(); x[i*7+1]=np.clip(r[0],-.02,.02);x[i*7+2]=np.clip(r[2],-.02,.02); x[i*7+3:i*7+6]=p; x[i*7+6]=np.log(HK)
    ed=[]
    for (a,b),e in E.items():
        m=len(e['A']); j=rng.permutation(m)[:260]; ed.append((ix[a],ix[b],e['A'][j],e['B'][j],T[(a,b)],np.sqrt(260/max(len(j),60))))
    szl={}
    for k in ids:
        if szint(k): szl.setdefault(szint(k),[]).append(ix[k])
    szl=[np.array(v) for v in szl.values() if len(v)>1]; EM=('fedett-bejaro','folyoso-fregatt'); em=all(k in ix for k in EM)
    th=np.radians(.3); r0=ix[root]; hs=np.array([.25 if k in HALO else .10 if (k in KINT or k=='emelet') else .035 for k in ids])
    s1=lambda e:np.sign(e)*np.sqrt(2*(np.sqrt(1+np.minimum(e*e,900))-1))
    def f(x):
        X=x.reshape(n,7); Rs=[rot(*q[:3]) for q in X]; out=[]
        for a,b,A,B,tv,w in ed:
            ra=A@Rs[a].T; rb=B@Rs[b].T; c=X[b,3:6]-X[a,3:6]; L=np.linalg.norm(c)+1e-6; cr=np.cross(ra,rb); nn=np.linalg.norm(cr,axis=1)
            out.append(s1((cr@(c/L))/np.maximum(nn,.06)/th)*.35*min(w,1.6)); h=(X[a,6],X[b,6]); out.append(s1(np.array([(np.log(L)-h[i]-v)/s for i,v,s in tv]))*1.6)
        out.append((X[:,1:3]/np.radians(.6)).ravel()*1.5); out.append((X[:,6]-np.log(HK))/hs)
        for v in szl: out.append((X[v,4]-X[v,4].mean())/.03)
        if em:
            a,b=ix[EM[0]],ix[EM[1]]; t=Rs[b].T@(X[a,3:6]-X[b,3:6]); out.append(np.array([(t[1]+2.85)/.02]))
        out.append(np.array([X[r0,0]*100,X[r0,3]*100,X[r0,4]*100,X[r0,5]*100])); return np.concatenate(out)
    sol=least_squares(f,x,method='trf',x_scale='jac',max_nfev=70); X=sol.x.reshape(n,7); Rs=[rot(*q[:3]) for q in X]; rep=[]
    for (a,b),e in E.items():
        i,j=ix[a],ix[b]; ra=e['A']@Rs[i].T; rb=e['B']@Rs[j].T; c=X[j,3:6]-X[i,3:6]; L=np.linalg.norm(c); cr=np.cross(ra,rb); ep=np.degrees(np.arcsin(np.clip(np.abs(cr@(c/L))/np.maximum(np.linalg.norm(cr,axis=1),.06),0,1)))
        rep.append((float(np.median(ep)),a,b,L,[(('ab'[q[0]]),round(float(np.log(L)-X[(i,j)[q[0]],6]-q[1]),2),round(q[2],2)) for q in T[(a,b)]],e['n']))
    if verb:
        for r in sorted(rep,reverse=True)[:verb if verb>1 else 12]: print('   epip %.2f° %s–%s L=%.2f m tábv %s n=%d'%r)
        w=[r for r in rep if any(abs(q[1])>3*q[2] and q[2]<.1 for q in r[4])]
        for r in w: print('   PADLÓ-ELTÉRÉS %s–%s L=%.2f %s'%(r[1],r[2],r[3],r[4]))
        print('   költség',round(sol.cost,1),'kameramagasság',{k:round(float(np.exp(X[ix[k],6])),2) for k in ids})
    return {k:dict(R=Rs[i],p=X[i,3:6].copy(),h=float(np.exp(X[i,6])),psi=float(X[i,0]),tilt=np.degrees(X[i,1:3])) for k,i in ix.items()},rep
def umeyama2(P,Q):
    mp,mq=P.mean(0),Q.mean(0); A=(P-mp)[:,0]+1j*(P-mp)[:,1]; B=(Q-mq)[:,0]+1j*(Q-mq)[:,1]; z=(np.conj(A)@B)/(np.conj(A)@A).real; return abs(z),np.angle(z),mp,mq
GYENGE={('strand-ut1','utca'),('fedett-bejaro','korvett-eloszoba'),('korvett-nappali','korvett-terasz'),('schooner-eloter','schooner-terasz2'),('fedett-bejaro','oldal-bejaro')}
ROSSZ={('schooner-furdo','schooner-konyha'),('kert','schooner-terasz2'),('korvett-konyha','korvett-terasz'),('kert','sup'),('schooner-halo','schooner-nappali2')}
if __name__=='__main__':
    E=pickle.load(open('graf2.pkl','rb')); G={}; REP=[]
    V={p:e for p,e in E.items() if p not in GYENGE and e['sa']+e['sb']<1.2 and p not in GYENGE|ROSSZ and not any(k.startswith('strand') or k in('steg','steg-viz') for k in p)}
    par={k:k for p in V for k in p}
    def find(x):
        while par[x]!=x: x=par[x]
        return x
    for a,b in V: par[find(a)]=find(b)
    cs={}
    for k in par: cs.setdefault(find(k),[]).append(k)
    for c in cs.values():
        if len(c)<2: continue
        print('RÉSZ',len(c)); P,rep=solve({p:e for p,e in V.items() if p[0] in c},c,16); REP+=rep; G.update({k:dict(v,resz=c[0]) for k,v in P.items()})
        for g in sorted({SC[k]['g'] for k in c if k in SC}):
            K=[k for k in c if k in SC and SC[k]['g']==g]
            if len(K)<3: continue
            A=np.array([[P[k]['p'][0],P[k]['p'][2]] for k in K]);B=np.array([SC[k]['m'][:2] for k in K]); z,an,mp,mq=umeyama2(A,B); Rz=np.array([[np.cos(an),-np.sin(an)],[np.sin(an),np.cos(an)]]); err=np.linalg.norm((A-mp)@Rz.T*z+mq-B,axis=1)
            print(f'   {g}: alaprajz/mérés lépték {z:.2f}, elfordulás {np.degrees(an):.0f}°, eltérés átlag {err.mean():.2f} m, legnagyobb {err.max():.2f} m ({K[err.argmax()]})')
    pickle.dump(G,open('helyek3.pkl','wb')); pickle.dump(REP,open('jelentes3.pkl','wb'))
