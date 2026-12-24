# Ugyanaz a fal, mennyezet, pult több fotón: a közös térben egyetlen síkra hozva (a közelebbi, pontosabban mért fotó számít többet).
# Így átmenetnél a két kép fala egybeesik, és a 3D alaprajz bútorai sem csúsznak el egymáson.
from sikok import *
SL,MS=('siklabe','melye') if os.path.isdir('melye') else ('siklab','melys')      # az egyenesített élű változat (fuggoleges.py)
def tengelyek(G,V):
    """részenként (lakás / közös tér) a falak iránya a közös térben (fok, 0–90)"""
    cs={}
    for k in V:
        if k in G: cs.setdefault(SC[k]['g'],[]).append((V[k][0]-np.degrees(G[k]['psi']),min(V[k][1],2000)**.5))
    return {g:float(np.degrees(np.angle(sum(w*np.exp(4j*np.radians(a)) for a,w in L)))/4%90) for g,L in cs.items()}
def felmeres(k,G,B):
    """a k fotó síkjainak helye a közös térben"""
    z=np.load(f'{SL}/{k}.npz'); lab=z['lab']; E=np.load(f'{MS}/{k}.npy'); H,W=lab.shape; d,sa=gomb(W,H); st=3; l=lab[::st,::st]; X=(d[::st,::st]*E[::st,::st,None])@G[k]['R'].T.astype(np.float32)+G[k]['p'].astype(np.float32); sa=np.broadcast_to(sa[::st,::st],l.shape); b=np.radians(B[SC[k]['g']]); ki=[]
    for i,(w,s,nev) in enumerate(zip(z['w'],z['s'],z['nev'])):
        if nev=='padló' or 'ferde' in nev: continue
        m=l==i+1
        if m.sum()<40: continue
        nw=G[k]['R']@w; P=X[m]; t=sa[m]; c=(P*t[:,None]).sum(0)/t.sum()
        if nev in('mennyezet','bútorlap'): e=np.array([0,np.sign(nw[1]),0]); j=1
        else: a=np.arctan2(nw[2],nw[0]); q=np.round((a-b)/(np.pi/2)); a=b+q*np.pi/2; e=np.array([np.cos(a),0,np.sin(a)]); j=int(q)%4
        f=np.cross(e,[0,1,0]) if abs(e[1])<.5 else np.array([1,0,0]); g=np.array([0,1,0]) if abs(e[1])<.5 else np.array([0,0,1]); U=[np.percentile(P@f,[4,96]),np.percentile(P@g,[4,96])]; tav=float(np.linalg.norm(c-G[k]['p']))
        ki.append(dict(k=k,i=i,nev=str(nev),e=e,x=float(c@e),U=U,ter=float(t.sum()*(np.pi/H)*(2*np.pi/W)*st*st),tav=tav,s=float(s),j=(nev if nev in('mennyezet','bútorlap') else 'fal')+str(j if nev not in('mennyezet','bútorlap') else ''),sg=.012+.014*tav,g=SC[k]['g']))
    return ki
def atfed(a,b):
    r=[]
    for p,q in zip(a['U'],b['U']): h=min(p[1],q[1])-max(p[0],q[0]); r.append(h/max(.05,min(p[1]-p[0],q[1]-q[0])))
    return min(r)
def egyeztet(L):
    """azonos síkok csoportjai -> új távolságok"""
    n=len(L); sz=list(range(n)); 
    def gy(i):
        while sz[i]!=i: sz[i]=sz[sz[i]]; i=sz[i]
        return i
    P=[]
    for i in range(n):
        for j in range(i+1,n):
            a,b=L[i],L[j]
            if a['k']==b['k'] or a['j']!=b['j'] or a['e']@b['e']<.98: continue
            dx=abs(a['x']-b['x']); h=min(.10,.045+.9*np.hypot(a['sg'],b['sg'])) if a['nev']!='bútorlap' else .055
            if dx<h and atfed(a,b)>.25: P.append((dx/np.hypot(a['sg'],b['sg']),i,j))
    tag={i:{L[i]['k']} for i in range(n)}
    for _,i,j in sorted(P):
        a,b=gy(i),gy(j)
        if a!=b and not(tag[a]&tag[b]): sz[a]=b; tag[b]|=tag[a]           # egy fotó két külön síkja nem olvadhat egybe
    cs={}
    for i in range(n): cs.setdefault(gy(i),[]).append(i)
    U={}; el=[]
    for K in cs.values():
        if len(K)<2: continue
        w=np.array([min(L[i]['ter'],.25)**.5/L[i]['sg']**2 for i in K]); x=np.array([L[i]['x'] for i in K]); X=float((w*x).sum()/w.sum())
        for i in K: U[(L[i]['k'],L[i]['i'])]=L[i]['s']+X-L[i]['x']; el.append(abs(X-L[i]['x']))
    return U,cs,el
if __name__=='__main__':
    G=pickle.load(open('helyek3.pkl','rb')); V=pickle.load(open('vonalirany.pkl','rb')); B=tengelyek(G,V); print('falirány részenként',{g:round(b,2) for g,b in B.items()}); K=[f[:-4] for f in sorted(os.listdir(SL)) if f.endswith('.npz') and f[:-4] in G]; L=[q for k in K for q in felmeres(k,G,B)]; U,cs,el=egyeztet(L); os.makedirs('melyv',exist_ok=True)
    print('síkok',len(L),'közös (több fotón látszó)',len(U),'eltolás medián %.1f cm, 90%%: %.1f cm, legnagyobb %.1f cm'%(100*np.median(el),100*np.percentile(el,90),100*max(el)))
    for k in K:
        z=np.load(f'{SL}/{k}.npz'); lab=z['lab']; E=np.load(f'{MS}/{k}.npy').copy()
        for i,s in enumerate(z['s']):
            if (k,i) in U and U[(k,i)]>.05: m=lab==i+1; E[m]*=np.float32(U[(k,i)]/s)
        np.save(f'melyv/{k}.npy',E.astype(np.float32))
