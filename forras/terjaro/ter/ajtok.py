# A belső ajtónyílások (tok belső szélei, a két falsík, magasság, borítás szélessége) és az ajtólapok (szög, szélesség, magasság) mérése a fotókból:
# ott jó, ahol a tok és a lap élei együtt a legerősebben esnek a fotók vonalaira.   python3 ajtok.py [lakás…]
import sys; import pontosit as PO; from pontosit import *
def tok(ny,x,ym):
    """a tok lapjai: ny: (x0,x1,z0,z1) nyílás; x: [lo, hi, f0, f1, magasság, borítás]"""
    lo,hi,f0,f1,h,c=x; vx=ny[1]-ny[0]>ny[3]-ny[2]; P=(lambda s,y,f:(s,y+ym,f)) if vx else (lambda s,y,f:(f,y+ym,s)); V=(lambda a,b:(a,0.,b)) if vx else (lambda a,b:(b,0.,a)); Q=[]; N=[]
    fm=max(f0+.012,f1-.08); e=.035      # a tok 8 cm mély, mögötte a falnyílás körben 3,5 cm-rel szélesebb
    for f,ir,c_ in ((fm,-1.,e),(f1,1.,c)):
        for a,b in ((lo-c_,lo),(hi,hi+c_)): Q.append([P(a,0,f),P(b,0,f),P(b,h,f),P(a,h,f)]); N.append(V(0,ir))
        Q.append([P(lo-c_,h,f),P(hi+c_,h,f),P(hi+c_,h+c_,f),P(lo-c_,h+c_,f)]); N.append(V(0,ir))
    for a0,a1,k0,k1,y1 in ((lo,hi,fm,f1,h),(lo-e,hi+e,f0,fm,h+e)):
        for s,ir in ((a0,1.),(a1,-1.)): Q.append([P(s,0,k0),P(s,0,k1),P(s,y1,k1),P(s,y1,k0)]); N.append(V(ir,0))
        Q.append([P(a0,y1,k0),P(a1,y1,k0),P(a1,y1,k1),P(a0,y1,k1)]); N.append((0,-1.,0))
    return np.array(Q,float),np.array(N,float)
def lap(hz,za,ny,x,ym,vast=.02):
    """az ajtólap két oldala: x: [szög, szélesség, magasság, a zsanér eltolása a fal síkjában, és rá merőlegesen]"""
    a=np.radians(x[0]); za,ny=np.array(za,float),np.array(ny,float); d=np.cos(a)*za+np.sin(a)*ny; n=np.array([-d[1],d[0]]); A=np.array(hz)+za*x[3]+ny*x[4]; Q=[]; N=[]
    for o in (-vast,vast): p,q=A+n*o,A+n*o+d*x[1]; Q.append([(p[0],ym+.01,p[1]),(q[0],ym+.01,q[1]),(q[0],ym+x[2],q[1]),(p[0],ym+x[2],p[1])]); s=np.sign(o); N.append((n[0]*s,0,n[1]*s))
    p,q=A+n*vast+d*x[1],A-n*vast+d*x[1]; Q.append([(p[0],ym+.01,p[1]),(q[0],ym+.01,q[1]),(q[0],ym+x[2],q[1]),(p[0],ym+x[2],p[1])]); N.append((d[0],0,d[1])); return np.array(Q,float),np.array(N,float)
def ertek(QN,kepek,sz):
    PO.lapelek=lambda *a:QN; return josag(None,None,None,None,kepek,sz)
def kereso(f,x0,sig,rn,szint=((2,1.,8),(1,.35,7),(0,.12,7)),db=40,bunt=.10):
    """a legjobb x keresése durvától a finomig; f(x, simítás) -> jóság"""
    m=np.array(x0,float); x0=m.copy(); sig=np.array(sig,float)
    for sz,k,kor in szint:
        s_=sig*k; g=lambda x:f(x,sz)*(1-bunt*np.mean(((x-x0)/(sig*1.6+1e-9))**2)); legj=(g(m),m)
        for _ in range(kor):
            X=np.vstack([m,m+rn.normal(0,1,(db,len(m)))*s_]); v=np.array([g(x) for x in X]); o=np.argsort(-v)[:8]
            if v[o[0]]>legj[0]: legj=(v[o[0]],X[o[0]])
            m=X[o].mean(0); s_=np.maximum(X[o].std(0)*1.15,sig*k*.06)
        m=legj[1]
    return m
if __name__=='__main__':
    lapelek0=PO.lapelek
    for nev in sys.argv[1:] or LAK:
        PO.lapelek=lapelek0; src=open(FAJL).read(); D,ko=darabok(src,nev); ids,R,p,T,C,E,F=lakas(nev); ym,Sz,Aj=pozok(nev)[3:]; rn=np.random.default_rng(1); ID=[k for k in ids if not KINT(k)]; K=kepek_(nev,ids,R,p,D,ko,ym,Sz,Aj,None,-1)
        for ai,ny in enumerate(Aj):
            vx=ny[1]-ny[0]>ny[3]-ny[2]; x0=[ny[0],ny[1],ny[2],ny[3],2.06,.075] if vx else [ny[2],ny[3],ny[0],ny[1],2.06,.075]; koz=np.array([(ny[0]+ny[1])/2,(ny[2]+ny[3])/2]); KK=[(k,q) for k,q in zip(ID,K) if np.hypot(*(q[1][[0,2]]-koz))<4.5]
            # a nyílás széle a szoba mélységében: a tok a falnál közelebb/távolabb is lehet, ezért a takarást lazán veszi
            Kl=[(r,t,G,L*1.10) for _,(r,t,G,L) in KK]; f=lambda x,sz:ertek(tok(ny,x,ym),Kl,sz)[0]; x=kereso(f,x0,[.06,.06,.05,.05,.05,.025],rn); print('%s nyílás %d  jóság %.2f → %.2f   lo %.3f→%.3f  hi %.3f→%.3f  falsík %.3f→%.3f  %.3f→%.3f  magasság %.3f  borítás %.3f'%(nev,ai,f(np.array(x0),0),f(x,0),x0[0],x[0],x0[1],x[1],x0[2],x[2],x0[3],x[3],x[4],x[5]),flush=True)
            if ai<len(AJTOLAP[nev]):
                hz,za,nyi,w,szog,mas=AJTOLAP[nev][ai]
                for k,(r,t,G,L) in KK:
                    a0=mas.get(k.split('-',1)[1],szog); f2=lambda y,sz:(lambda e:e[0]*min(1,e[1]/60))(ertek(lap(hz,za,nyi,y,ym),[(r,t,G,L*1.10)],sz)); y0=np.array([a0,w,2.055,0,0]); y=kereso(f2,y0,[9 if a0 else 1e-6,.05,.05,.03,.03],rn); e0,e1=ertek(lap(hz,za,nyi,y0,ym),[(r,t,G,L*1.1)],0),ertek(lap(hz,za,nyi,y,ym),[(r,t,G,L*1.1)],0)
                    print('    lap %-10s %.2f → %.2f (%.0f képpont)  szög %.0f→%.1f  szélesség %.3f  magasság %.3f  zsanér %+.3f %+.3f'%(k.split('-',1)[1],e0[0],e1[0],e1[1],a0,*y),flush=True)
