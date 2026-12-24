# végleges párosítási gráf: SIFT + DISK/LightGlue + célzott (ráközelített) mérések, a nyilak irányával ellenőrizve
from ba import refine_pair; from kozos import *; import pickle,sys
from parok2 import solve; from priorral import u_of,cons
O=pickle.load(open('par2.pkl','rb')); O3=pickle.load(open('par3.pkl','rb')); O.update(O3); P4=pickle.load(open('par4.pkl','rb')); C=pickle.load(open('cel_par.pkl','rb'))
MIN=36; ST={'emelet','lepcsohaz'}
KIHAGY={('fedett-bejaro','folyoso-fregatt'),('fedett-bejaro','folyoso-kaloz'),('emeleti-terasz','fedett-bejaro'),('folyoso-fregatt','folyoso-kaloz'),('schooner-halo','schooner-konyha')}
DM={}
def depth_at(k,b):
    if k not in DM: DM[k]=np.log(np.load(f'mely/{k}.npy'))
    D=DM[k]; u,v=uv_dir(b); H,W=D.shape
    return cv2.remap(D,(u*W-.5).astype(np.float32)[:,None],(v*H-.5).astype(np.float32)[:,None],cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)[:,0]
def irany(u,el): a=2*np.pi*u; e=np.radians(el); return np.array([np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)])
# lépcsőház: a mélységgel segített keresésből ismert körülbelüli helyzet (szög, irány), erre szűkítve keressük a pontosat
HELYI={('emelet','folyoso-kaloz'):(92,irany(.615,-20)),('emelet','folyoso-fregatt'):(267,irany(.118,-20)),('emelet','lepcsohaz'):(84,irany(.786,36)),('emelet','fedett-bejaro'):(276,irany(.095,37)),('fedett-bejaro','lepcsohaz'):(162,irany(.945,-1))}
L_=pickle.load(open('lepcso_par.pkl','rb'))
def helyi(A,B,y0,t0,dy=11,dt=17,th=np.radians(.9),n=5000):
    from parok2 import cheir
    rng=np.random.default_rng(1); g=(np.abs(A[:,1])<.95)&(np.abs(B[:,1])<.95); A,B=A[g].astype(np.float32),B[g].astype(np.float32); ii=rng.integers(0,len(A),(n,2)); ii=ii[ii[:,0]!=ii[:,1]]; best=(0,None)
    for y in np.radians(y0+np.arange(-dy,dy+.1,.5)):
        a=A@Ry(y).T.astype(np.float32); nr=np.cross(a,B); nn=np.linalg.norm(nr,axis=1); n1=nr/np.maximum(nn,1e-6)[:,None]; t=np.cross(n1[ii[:,0]],n1[ii[:,1]]); tn=np.linalg.norm(t,axis=1); k=tn>.03; t=t[k]/tn[k][:,None]; t*=np.sign(t@t0)[:,None]; t=t[t@t0>np.cos(np.radians(dt))]
        if not len(t): continue
        E=np.abs(nr@t.T)/np.maximum(nn,.03)[:,None]<th; c=E.sum(0)
        for j in np.argsort(-c)[:4]:
            if c[j]<=best[0]: break
            p,m=cheir(a,B,t[j]); q=int((E[:,j]&p).sum())
            if q>best[0]: best=(q,(float(y),t[j]))
    return best[0],best[1],A.astype(float),B.astype(float)
def valaszt(p):
    if p in HELYI:
        X=[];Y=[]
        if L_.get(p) is not None: X.append(L_[p][0]);Y.append(L_[p][1])
        if p in O and O[p][2] is not None: X.append(np.asarray(O[p][2]));Y.append(np.asarray(O[p][3]))
        return (*helyi(np.concatenate(X),np.concatenate(Y),*HELYI[p]),'lépcső')
    # minden mérés együtt; a jelölt megoldások közül az, amelyiket a legtöbb pontpár támasztja alá – a nyíllal ellentétes (tükörben látott) megoldás kizárva
    from parok2 import cheir
    a,b=p; ua,ub=u_of(a,b),u_of(b,a); st=a in ST or b in ST; X=[];Y=[];J=[]; ym=.95 if st else .35
    if p in C:
        A,B,uc,vc=C[p]; X.append(np.asarray(A,float));Y.append(np.asarray(B,float)); c1,s1,*_=solve(A,B,ym,np.radians(.8)); J.append((s1,'cél szabad'))
        if uc is not None: c2,s2,*_=cons(A,B,uc,vc,th=np.radians(.8),ym=ym); J.append((s2,'cél+irány'))
        if ua is not None and ub is not None: c3,s3,*_=cons(A,B,ua,ub,th=np.radians(.8),ym=ym); J.append((s3,'cél+nyíl'))
    if p in O and O[p][2] is not None and len(O[p][2]): X.append(np.asarray(O[p][2],float));Y.append(np.asarray(O[p][3],float)); J.append((O[p][1],'szabad'))
    if p in P4: J.append((P4[p][1],'nyíl'))
    X=np.concatenate(X);Y=np.concatenate(Y); g=(np.abs(X[:,1])<.95)&(np.abs(Y[:,1])<.95); X,Y=X[g],Y[g]; E=[]
    for s_,m in J:
        if s_ is None: continue
        R=Ry(s_[0]); t=np.asarray(s_[1],float); t=t/np.linalg.norm(t); A=X@R.T; n=np.cross(A,Y); nn=np.linalg.norm(n,axis=1); e=np.abs(n@t)/np.maximum(nn,.03)<np.radians(.8); pz,_=cheir(A,Y,t); c=int((e&pz).sum()); el=0
        if ua is not None and ub is not None:
            f=-R.T@t; h=lambda x,u:abs(((np.degrees(np.arctan2(x[2],x[0]))-360*u+180)%360)-180); el=max(h(f,ua),h(t,ub))
        E.append((c,el,s_,m))
    mx=max(e[0] for e in E); jo=[e for e in E if e[1]<62 and e[0]>=.55*mx] or E; c,el,s_,m=max(jo,key=lambda e:e[0]); return c,s_,X,Y,m
if __name__=='__main__':
    E={}
    for p in sorted(set(O)|set(C)|set(HELYI)):
        a,b=p
        if p in KIHAGY or not(os.path.exists(f'mely/{a}.npy') and os.path.exists(f'mely/{b}.npy')): continue
        if p not in C and p not in HELYI and (O[p][1] is None or O[p][0]<MIN): continue
        c,s,A,B,m=valaszt(p)
        if s is None or c<(20 if p in HELYI else MIN): print('kimarad',p,c); continue
        Rm,tt,inl,pos,neg,za,zb=refine_pair(s[0],np.asarray(s[1]),A,B)
        ang=np.arccos(np.clip(((A@Rm.T)*B).sum(1),-1,1)); g=inl&(ang>np.radians(2))&(za>0)&(zb>0)
        if g.sum()<(6 if p in HELYI else 8): print('kevés parallaxis',p,int(inl.sum()),int(g.sum())); continue
        la=depth_at(a,A[g])-np.log(za[g]); lb=depth_at(b,B[g])-np.log(zb[g]); ma,mb=np.median(la),np.median(lb); sa,sb=np.median(np.abs(la-ma)),np.median(np.abs(lb-mb))
        # a nyilaktól való eltérés
        ua,ub=u_of(a,b),u_of(b,a); el=''
        if ua is not None and ub is not None:
            t0=np.array([np.cos(2*np.pi*ub),0,np.sin(2*np.pi*ub)]); f0=np.array([np.cos(2*np.pi*ua),0,np.sin(2*np.pi*ua)]); fa=-Rm.T@tt; h=lambda x,y:np.degrees(np.arccos(np.clip(x[[0,2]]@y[[0,2]]/np.linalg.norm(x[[0,2]])/np.linalg.norm(y[[0,2]]),-1,1))); el=(round(h(fa,f0)),round(h(tt,t0)))
        E[p]=dict(R=Rm,t=tt,n=int(inl.sum()),ng=int(g.sum()),ma=ma,mb=mb,sa=sa,sb=sb,A=A[inl],B=B[inl],el=el,m=m)
        if m!='szabad' or (el and max(el)>25) or sa+sb>.32: print(f'{a:20s}{b:20s} n {int(inl.sum()):4d} ({m}) szög {np.degrees(np.arctan2(Rm[0,2],Rm[0,0]))%360:5.0f} t {np.round(tt,2).tolist()} mélységszórás {sa:.2f} {sb:.2f} eltérés a nyíltól {el}',flush=True)
    pickle.dump(E,open('graf2.pkl','wb')); print('élek',len(E))
