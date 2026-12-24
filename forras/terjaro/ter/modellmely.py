# A séta mélységtérképei a berendezett 3D alaprajz pontos felületeivel (makett/berendezes.py): a falak, szekrények, pultok, tévék, polcok, ágyak lapja sík,
# a szélük egyenes. A bútorok éleit a program a fotón látható élhez igazítja (néhány képpont), és csak ott cserél, ahol a fotóból mért mélység is ezt a felületet
# mutatja; a makettből hiányzó vagy csak közelítő tárgyak (növény, szék, fotel, függöny, nyitott ajtólap) megmaradnak a mért mélységgel.
import sys; sys.path.insert(0,'/home/claude/build/makett')
import berendezes as BE; from berendezes import *
from fuggoleges import kep_fel; import szobak as Z
W_,H_=2048,1024; KINT=lambda k:k in TOBBI or k.endswith('-bejarat')      # az ajtóban, kint álló fotóknak saját ajtómodelljük van (ajtomodell.py)
def kozelito(f):
    """a függvény által rajzolt testek alakja csak közelítő"""
    def g(s,*a,**k): n=len(s.L); s.kbdb=getattr(s,'kbdb',0)+1; m=s.kbdb; r=f(s,*a,**k); [q.__setitem__('kb',m) for q in s.L[n:]]; return r      # a közelítő test sorszáma
    return g
for _n in ('szek','fotel','kagylofotel','parna','asztalilampa','vizforralo','papirtorlo','orchidea','wc','szarito'): setattr(Szoba,_n,kozelito(getattr(Szoba,_n)))
def biztos(f):
    """pontosan bemért test, amely előtt nem áll semmi: a mélysége mindig a modellé"""
    def g(s,*a,**k): n=len(s.L); r=f(s,*a,**k); [q.__setitem__('bz',1) for q in s.L[n:]]; return r
    return g
for _n in ('fali','ferdetv','bojler','lampa','menlampa'): setattr(Szoba,_n,biztos(getattr(Szoba,_n)))
BE.felso=biztos(BE.felso)
for _n in ('noveny','zuhany_iv','gomblampa','haz','kavefozo','puff'): setattr(BE,_n,kozelito(getattr(BE,_n)))
Szoba.teto=9.
# nyitott (és egyes fotókon csukott) belső ajtólapok: zsanér (x,z), a csukott lap iránya, a nyílás iránya, szélesség, szög fokban, eltérő szögek fotónként
AJTOLAP={'korvett':[((1.32,.828),(0,-1),(-1,0),.82,100,{'halo2':0,'nappali':101}),((.82,2.777),(0,1),(-1,0),.696,86,{'furdo':0})],'dingi':[((2.913,-1.495),(-1,0),(0,-1),.66,81,{'eloter':80,'furdo':81,'konyha':81})],
    'fregatt':[((-1.155,-10.145),(-1,0),(0,-1),.67,97,{'eloszoba':87,'halo-ajto':90,'bejarat':88}),((-2.02,-9.0),(0,1),(-1,0),.673,85,{'furdo':0})],'kaloz':[((3.138,-1.932),(-1,0),(0,-1),.698,88,{'furdo':0})],
    'schooner':[((-.475,.172),(1,0),(0,-1),.84,110,{'halo':0,'haloajto':126,'nappali2':124}),((-.39,3.526),(0,1),(-1,0),.70,90,{'furdo':0})]}
# nyitva álló üveges teraszajtók (a zsanér és a szabad él helye, alja, teteje; mely fotókon látszik)
UVEG={'korvett':[((1.5415,-2.726),(1.724,-2.026),.06,2.045,('teraszajto','nappali'))]}
def uveglapok(nev,k,ym): return np.array([[(a[0],ym+y0,a[1]),(b[0],ym+y0,b[1]),(b[0],ym+y1,b[1]),(a[0],ym+y1,a[1])] for a,b,y0,y1,h in UVEG.get(nev,()) if k.split('-',1)[1] in h],float).reshape(-1,4,3)
def ajtolapok(nev,k,ym):
    """a fotón látható ajtólapok háromszögei és élei"""
    T=[]; E=[]; h=k.split('-',1)[1]
    for hz,za,ny,w,sz,mas in AJTOLAP[nev]:
        a=np.radians(mas.get(h,sz)); d=np.cos(a)*np.array(za,float)+np.sin(a)*np.array(ny,float); n=np.array([-d[1],d[0]]); y0,y1=ym+.012,ym+2.055; A=np.array(hz)
        for o in (-.02,.02): p,q=A+n*o,A+n*o+d*w; P=[(p[0],y0,p[1]),(q[0],y0,q[1]),(q[0],y1,q[1]),(p[0],y1,p[1])]; T+=[[P[0],P[1],P[2]],[P[0],P[2],P[3]]]; E+=[(P[1],P[2]),(P[2],P[3]),(P[0],P[1]),(P[0],P[3])]
        p,q=A+n*.02+d*w,A-n*.02+d*w; P=[(p[0],y0,p[1]),(q[0],y0,q[1]),(q[0],y1,q[1]),(p[0],y1,p[1])]; T+=[[P[0],P[1],P[2]],[P[0],P[2],P[3]]]
    return np.array(T,float),[(np.array(a,float),np.array(b,float)) for a,b in E]
def nyilaselek(Aj,ym,mag=None,n=0):
    """az ajtónyílások két oldalfala (háromszögek) és az igazítandó élei"""
    J=[]; E=[]
    for i,((a,b,c,d),m) in enumerate(zip(Aj,mag or [AJTOM]*len(Aj))):
        E_=E; E=E if not(i<2*n and i%2) else []      # a szélesebb falnyílás élei nem vesznek részt az igazításban
        y0,ya=ym,ym+m; s=[((a,c),(b,c)),((a,d),(b,d))] if b-a<d-c else [((a,c),(a,d)),((b,c),(b,d))]
        for P,Q in s: J+=[[(P[0],y0,P[1]),(Q[0],y0,Q[1]),(Q[0],ya,Q[1])],[(P[0],y0,P[1]),(Q[0],ya,Q[1]),(P[0],ya,P[1])]]; E+=[((P[0],y0,P[1]),(P[0],ya,P[1])),((Q[0],y0,Q[1]),(Q[0],ya,Q[1]))]
        E+=[((a,ya,c),(b,ya,c)),((a,ya,d),(b,ya,d))] if b-a>d-c else [((a,ya,c),(a,ya,d)),((b,ya,c),(b,ya,d))]
        E=E_
    return np.array(J,float).reshape(-1,3,3),E
TOKM,FALC=.08,.035      # a belső ajtók tokja az előoldaltól 8 cm mély, mögötte a falnyílás körben 3,5 cm-rel szélesebb
def falcok(Aj,mag,n):
    """az első n nyílás (belső ajtók) két részben: a tok, és mögötte a szélesebb falnyílás; vissza: nyílások, magasságok, a lépcső lapjai"""
    A=[];M=[];L=[]
    for i,((a,b,c,d),m) in enumerate(zip(Aj,mag)):
        if i>=n: A.append((a,b,c,d)); M.append(m); continue
        vx=b-a>d-c; lo,hi,f0,f1=(a,b,c,d) if vx else (c,d,a,b); fm=max(f0+.012,f1-TOKM); ki=lambda u,v,s,t:(u,v,s,t) if vx else (s,t,u,v); A+=[ki(lo,hi,fm,f1),ki(lo-FALC,hi+FALC,f0,fm)]; M+=[m,m+FALC]; P=(lambda s,y:(s,y,fm)) if vx else (lambda s,y:(fm,y,s))
        for s0,s1,y0,y1 in ((lo-FALC,lo,0,m+FALC),(hi,hi+FALC,0,m+FALC),(lo,hi,m,m+FALC)): L.append([P(s0,y0),P(s1,y0),P(s1,y1),P(s0,y1)])
    return A,M,L
def kulsok(nev,m=.12):
    """a bejárati ajtó (és a Korvett teraszajtaja) nyílása a falban: (x0, x1, z0, z1), magasság"""
    ki=[]
    for ir,lo,hi,sik,ol,h in Z.kulso(nev): f=sorted((sik,sik-ol*m)); ki.append(((lo,hi,*f) if ir=='x' else (*f,lo,hi),h))
    return ki
def felek(Sz,ym,menny):
    """a szobák függőleges sarkai és a mennyezet vonalai"""
    F=[]
    for n,P in Sz.items(): m=ym+menny[n=='furdo']; F+=[((x,ym+.12,z),(x,m,z)) for x,z in P]+[((P[i][0],m,P[i][1]),(P[(i+1)%len(P)][0],m,P[(i+1)%len(P)][1])) for i in range(len(P))]
    return F
KBID={}      # lakásonként: hol kezdődnek a közelítő testek háromszögei, és melyik háromszög melyik testé
def lakas(nev,Aj_=None,mag=None):
    """a lakás felületei: háromszögek, fajtájuk (0 fal, 1 padló, 2 bútor teteje, 3 bútor, 4 közelítő test) és az igazítandó egyenes élek; Aj_, mag: egy fotóhoz pontosított ajtónyílások"""
    ids,R,p,ym,Sz,Aj=pozok(nev)
    if Aj_ is None: q=kulsok(nev); Aj_,mag=list(Aj)+[a for a,_ in q],[AJTOM]*len(Aj)+[h for _,h in q]
    Aj=Aj_; S_=Szoba(ym); S_.menny=Z.MENNYEZET[nev]; S_.melyseghez=True; BE.B[nev](S_); mind=S_.L; S_.L=[q for q in mind if not q.get('kb')]; Aj2,mag2,Lf=falcok(Aj,mag,len(pozok(nev)[5])); T,C=haromszogek(S_,Sz,Aj2,ym,mag2); J,E=nyilaselek(Aj2,ym,mag2,len(pozok(nev)[5])); Lf=np.array([[(p[0],p[1]+ym,p[2]) for p in q] for q in Lf]).reshape(-1,4,3); J=np.concatenate([J,Lf[:,[0,1,2]],Lf[:,[0,2,3]]])
    F=felek(Sz,ym,Z.MENNYEZET[nev])
    for q in S_.L:
        if 'P0' in q: P0,U,V_=q['P0'],q['U'],q['V']; E+=[(P0,P0+U),(P0+U,P0+U+V_),(P0+U+V_,P0+V_),(P0+V_,P0)]
        elif 'poly' in q: c=np.array(q['poly'].exterior.coords); E+=[((a[0],q['y'],a[1]),(b[0],q['y'],b[1])) for a,b in zip(c[:-1],c[1:]) if np.hypot(*(b-a))>.30]
    KBL={}; [KBL.setdefault(q['kb'],[]).append(q) for q in mind if q.get('kb')]; T2=[]; id_=[]
    for o,L_ in KBL.items(): K=Szoba(ym); K.L=L_; t2,_=haromszogek(K,{},[],ym); T2.append(t2); id_+=[o]*len(t2)
    T2=np.concatenate(T2) if T2 else np.zeros((0,3,3)); KBID[nev]=(len(T)+len(J),np.array(id_,int)); T=np.concatenate([T,J,T2]); C=np.r_[C,np.zeros(len(J),int),np.full(len(T2),4)]
    e={}
    for A,B_ in E: k=tuple(sorted([tuple(np.round(A,3)),tuple(np.round(B_,3))])); e[k]=(np.array(A,float),np.array(B_,float))
    return ids,R,p,T,C,[v for v in e.values() if np.linalg.norm(v[1]-v[0])>.05],[(np.array(a,float),np.array(b,float)) for a,b in F]
def vet(P,r,t): q=(np.asarray(P)-t)@r; z=np.linalg.norm(q,axis=-1); u,v=uv_dir(q/z[...,None]); return u*W_-.5,v*H_-.5,z
def sugarak(r,t,T,C):
    X=np.ascontiguousarray(((T-t)@r).reshape(-1,9)); D=np.full((H_,W_),60,np.float32); ix=np.full((H_,W_),-1,np.int32); LSU.sugar(X,len(X),W_,H_,D,ix); return X.reshape(-1,3,3),D,ix
def elmeres(g,L,r,t,E,ugras=True,O=np.arange(-7,7.5,.5),sg=3.2):
    """a makett éleinek helye a fotón: [(minta képpontjai, normálisai, eltolás a normális mentén, hossz, talált-e, mennyire biztos, a minták 3D pontjai, az él sorszáma, a minták helye az élen)]"""
    G=lambda a,x,y:cv2.remap(a,np.float32(x%W_),np.float32(np.clip(y,0,H_-1)),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP); Dn=lambda x,y:L[np.clip(np.round(y).astype(int),0,H_-1),np.round(x).astype(int)%W_]; ki=[]; om=O[-1]; dO=O[1]-O[0]
    for ei,(P,Q) in enumerate(E):
        s=np.linspace(-1,1,161); S3=P+(Q-P)*((s+1)/2)[:,None]; x,y,z=vet(S3,r,t); dx=(np.roll(x,-1)-x+W_/2)%W_-W_/2; dy=np.roll(y,-1)-y; dx[-1],dy[-1]=dx[-2],dy[-2]; h=np.hypot(dx,dy)+1e-6; hossz=h[:-1].sum()
        if hossz<14 or not np.isfinite(hossz) or h.max()>60: continue
        nx,ny=-dy/h,dx/h; ok=(y>40)&(y<H_-60); a1,a2=Dn(x+3.*nx,y+3.*ny),Dn(x-3.*nx,y-3.*ny); lz=np.log(z)
        ok&=((np.abs(a1-a2)>.03)&(np.minimum(np.abs(a1-lz),np.abs(a2-lz))<.03)) if ugras else (np.maximum(np.abs(a1-lz),np.abs(a2-lz))<.05)      # ahol az él valóban látszik, és (kérésre) mélységugrás van rajta
        if ok.sum()<10: continue
        x_,y_,nx_,ny_,s_=x[ok],y[ok],nx[ok],ny[ok],s[ok]; xo,yo=x_[None]+O[:,None]*nx_[None],y_[None]+O[:,None]*ny_[None]; g_=np.abs(G(g[0],xo,yo)*nx_[None])+np.abs(G(g[1],xo,yo)*ny_[None]); M=[]; mer=[0] if hossz<90 else [-3,-2,-1,0,1,2,3]
        for m in mer: q=s_*m*.5; i0=np.clip(((O[:,None]+q[None]+om)/dO),0,len(O)-1.001); i=i0.astype(int); w=i0-i; j=np.arange(len(s_))[None]; e=(g_[i,j]*(1-w)+g_[i+1,j]*w); M.append(np.minimum(e,8).mean(1)*np.exp(-.5*(O/sg)**2)*np.exp(-.5*(m/2.4)**2))
        M=np.array(M); mi,oi=np.unravel_index(M.argmax(),M.shape); er=M[mi,oi]/(np.median(M)+.1); jo=M[mi,oi]>1.35*np.median(M)+.15; ki.append((x_,y_,nx_,ny_,(O[oi]+s_*mer[mi]*.5) if jo else np.zeros(len(s_)),hossz*ok.mean(),bool(jo),float(er),S3[ok],ei,s[ok]))
    return ki
SOR=((18,9.),(18,9.),(10,5.),(10,5.),(7,3.2),(7,3.2))      # keresési sáv (képpont) körönként: egyre szűkebb
def hely(k,r,t,T,C,E,F,sor=SOR,ir=True):
    """a fotó pontos helye és iránya a makettben: a bútorok, ajtónyílások, falsarkok és a mennyezet vonalai a fotó éleire essenek"""
    g=kep_fel(k); r0,t0=r.copy(),t.copy(); ny=[]
    for sav,sg in sor:
        X,D,ix=sugarak(r,t,T,C); L=np.log(D); O=np.arange(-sav,sav+.5,.5); K=[q for q in elmeres(g,L,r,t,E,True,O,sg) if q[6]]+[q for q in elmeres(g,L,r,t,F,False,O,sg) if q[6] and q[7]>1.8]; A=[]; b=[]; w=[]
        for x,y,nx,ny_,o,h,_,er,S3,*_e in K:
            i=np.linspace(0,len(x)-1,min(12,len(x))).round().astype(int); S=S3[i]; J=np.zeros((len(i),6))
            for q in range(6):
                d=np.zeros(3); d[q%3]=.002; r2=cv2.Rodrigues(d)[0]@r if q>=3 else r; t2=t+d if q<3 else t; x2,y2,_=vet(S,r2,t2); x1,y1,_=vet(S,r,t); J[:,q]=(((x2-x1+W_/2)%W_-W_/2)*nx[i]+(y2-y1)*ny_[i])/.002
            A.append(J); b.append(o[i]); w.append(np.full(len(i),np.sqrt(min(h,400)/len(i))*min(1.5,er-1)))
        A,b,w=np.concatenate(A),np.concatenate(b),np.concatenate(w); P=np.diag(np.r_[1/np.array([.10,.10,.10])**2,1/np.radians([1.5,1.5,1.5])**2])*2.; x=np.zeros(6); rog=np.r_[t-t0,cv2.Rodrigues(r@r0.T)[0].ravel()]
        for _ in range(12): e=b-A@x; q=w**2/(1+(e/1.2)**2); x=np.linalg.solve((A*q[:,None]).T@A+P,(A*q[:,None]).T@b-P@rog)
        r=cv2.Rodrigues(x[3:])[0]@r; t=t+x[:3]; e=np.abs(b); ny.append(float(np.average(np.minimum(e,8),weights=w**2)))
    d=np.degrees(np.linalg.norm(cv2.Rodrigues(r@r0.T)[0])); ir and print('  %-20s élek %3d  eltérés %.2f → %.2f képpont   elmozdulás %s cm, %.2f°'%(k,len(K),ny[0],ny[-1],np.round((t-t0)*100,1).tolist(),d)); return r,t
GRAF=None
def parok(ids,n=140):
    """a lakás fotópárjainak közös pontjai (irányok a két fotón): [(i, j, A, B)]"""
    global GRAF
    if GRAF is None: GRAF=pickle.load(open('graf2.pkl','rb'))
    ki=[]; rn=np.random.default_rng(4)
    for (a,b),e in sorted(GRAF.items()):
        if a in ids and b in ids and len(e['A'])>=60: q=rn.permutation(len(e['A']))[:n]; ki.append((ids.index(a),ids.index(b),e['A'][q].astype(float),e['B'][q].astype(float)))
    return ki
def epi(Ra,ta,Rb,tb,A,B):
    """mennyire áll szemben a két sugár a fotók összekötő vonalával (képpont a 2048 széles képen): 0, ha a két fotó egymáshoz képesti helye pontos"""
    t=tb-ta; n=np.cross(t/(np.linalg.norm(t)+1e-9),A@Ra.T); l=np.linalg.norm(n,axis=1); return np.arcsin(np.clip(((B@Rb.T)*n).sum(1)/np.maximum(l,.06),-1,1))*W_/(2*np.pi)
def sikhiba(Ra,ta,Rb,tb,A,B,n,c):
    """az a fotó pontja a felületre vetítve, onnan a b fotóra: mennyivel esik a párja mellé (két irányban, képpont a 2048 széles képen) – ez látszana kettős képként"""
    a=A@Ra.T; q=(a*n).sum(1); z=(c-n@ta)/np.where(np.abs(q)<.03,.03,q); X=(ta+a*z[:,None]-tb)@Rb; X/=np.linalg.norm(X,axis=1,keepdims=True)+1e-9; e1=np.cross(B,[0.,1.,0.]); e1/=np.linalg.norm(e1,axis=1,keepdims=True)+1e-9; e2=np.cross(B,e1); d=X-B; return np.stack([(d*e1).sum(1),(d*e2).sum(1)],1)*W_/(2*np.pi)
def sikpontok(ids,R,p,latv,n=170,tures=22.):
    """azok a közös pontok, amelyek mindkét fotón ugyanarra a felületre esnek: [(i, j, A, B, a háromszögek sorszáma, normálisok, távolságok)], mindkét irányban"""
    global GRAF
    if GRAF is None: GRAF=pickle.load(open('graf2.pkl','rb'))
    K=[]; ki=[]; rn=np.random.default_rng(6)
    for i,k in enumerate(ids):
        T,C=latv[k]; X,D,ix=sugarak(R[i],p[i],T,C); N=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; K.append((D,ix,N,(N*T[:,0]).sum(1),C))
    kp=lambda d:(lambda u,v:(np.clip((v*H_).astype(int),0,H_-1),(u*W_).astype(int)%W_))(*uv_dir(d))
    for (a,b),e in sorted(GRAF.items()):
        if a not in ids or b not in ids or len(e['A'])<60: continue
        i,j=ids.index(a),ids.index(b); q=rn.permutation(len(e['A']))[:n*2]
        for i,j,A,B in ((i,j,e['A'][q].astype(float),e['B'][q].astype(float)),(j,i,e['B'][q].astype(float),e['A'][q].astype(float))):
            ti,tj=K[i][1][kp(A)],K[j][1][kp(B)]; ok=(ti>=0)&(tj>=0); ti,tj=np.maximum(ti,0),np.maximum(tj,0); ok&=(K[i][4][ti]<=3)&(K[j][4][tj]<=3); ni,ci,nj,cj=K[i][2][ti],K[i][3][ti],K[j][2][tj],K[j][3][tj]; ok&=(np.abs((ni*nj).sum(1))>.99)&(np.abs(ci-np.sign((ni*nj).sum(1))*cj)<.05)
            if ok.sum()<8: continue
            h=np.linalg.norm(sikhiba(R[i],p[i],R[j],p[j],A,B,ni,ci),axis=1); ok&=h<tures*1.6; m=np.flatnonzero(ok)[:n]
            if len(m)>=8: ki.append((i,j,A[m],B[m],ti[m],ni[m],ci[m]))
    return ki
def mozdit(r,t,x): return cv2.Rodrigues(np.asarray(x[3:],float))[0]@r,t+x[:3]
def helyek(ids,R,p,latv,E_,F,PA,sav,sg,korok=3,we=90.,R0=None,p0=None,ir='',ws=45.,wb=1.):
    """a lakás összes fotójának helye és iránya együtt: a bútorok, ajtók, falsarkok vonalai essenek a fotók éleire, ÉS a fotópárok közös pontjai is egyezzenek.
    latv: hely → (háromszögek, fajta), E_: hely → élek"""
    n=len(ids); R,p=[r.copy() for r in R],[t.copy() for t in p]; R0,p0=R0 if R0 is not None else [r.copy() for r in R],p0 if p0 is not None else [t.copy() for t in p]; O=np.arange(-sav,sav+.5,.5); ny=[]
    for kor in range(korok):
        S=[]; hb=[]; he=[]
        for i,k in enumerate(ids):
            T,C=latv[k]; g=ELG(k); X,D,ix=sugarak(R[i],p[i],T,C); L=np.log(D); K=[q for q in elmeres(g,L,R[i],p[i],E_[k],True,O,sg) if q[6]]+[q for q in elmeres(g,L,R[i],p[i],F,False,O,sg) if q[6] and q[7]>1.8]
            for x,y,nx,ny_,o,h,_,er,S3,*_e in K:
                a=np.linspace(0,len(x)-1,min(10,len(x))).round().astype(int); Sp=S3[a]; J=np.zeros((len(a),6)); x1,y1,_=vet(Sp,R[i],p[i])
                for q in range(6): d=np.zeros(6); d[q]=.002; r2,t2=mozdit(R[i],p[i],d); x2,y2,_=vet(Sp,r2,t2); J[:,q]=(((x2-x1+W_/2)%W_-W_/2)*nx[a]+(y2-y1)*ny_[a])/.002
                S.append(((i,),J,o[a],np.full(len(a),wb*np.sqrt(min(h,400)/len(a))*min(1.5,er-1)),1.2)); hb.append((abs(float(np.mean(o))),h))
        for i,j,A,B in PA:
            f=lambda di,dj:epi(*mozdit(R[i],p[i],di),*mozdit(R[j],p[j],dj),A,B); z=np.zeros(6); e0=f(z,z); J=np.zeros((len(A),12))
            for q in range(6): d=z.copy(); d[q]=.0005; J[:,q]=(f(d,z)-e0)/.0005; J[:,6+q]=(f(z,d)-e0)/.0005
            S.append(((i,j),J,-e0,np.full(len(A),we*np.sqrt(100/len(A))/3.),.5)); he.append(float(np.median(np.abs(e0))))
        hs=[]
        for i,j,A,B,ti,ni,ci in (sikpontok(ids,R,p,latv) if ws else []):
            f=lambda di,dj:sikhiba(*mozdit(R[i],p[i],di),*mozdit(R[j],p[j],dj),A,B,ni,ci).ravel(); z=np.zeros(6); e0=f(z,z); J=np.zeros((len(e0),12))
            for q in range(6): d=z.copy(); d[q]=.0005; J[:,q]=(f(d,z)-e0)/.0005; J[:,6+q]=(f(z,d)-e0)/.0005
            S.append(((i,j),J,-e0,np.full(len(e0),ws*np.sqrt(100/len(A))/3.),1.5)); hs.append((float(np.median(np.abs(e0).reshape(-1,2).max(1))),len(A)))
        x=np.zeros(6*n); Pr=np.tile(np.r_[1/np.array([.15]*3)**2,1/np.radians([2.5]*3)**2]*2.,n); rog=np.concatenate([np.r_[p[i]-p0[i],cv2.Rodrigues(R[i]@R0[i].T)[0].ravel()] for i in range(n)])
        for _ in range(12):
            N=np.diag(Pr.copy()); v=-Pr*rog
            for ii,J,b,w,c in S:
                hol=np.concatenate([np.arange(6*i,6*i+6) for i in ii]); e=b-J@x[hol]; q=w**2/(1+(e/c)**2); N[np.ix_(hol,hol)]+=(J*q[:,None]).T@J; v[hol]+=(J*q[:,None]).T@b
            x=np.linalg.solve(N,v)
        for i in range(n): R[i],p[i]=mozdit(R[i],p[i],np.clip(x[6*i:6*i+6],-.08,.08))
        hb=np.array(hb); ny.append((float(np.average(np.minimum(hb[:,0],8),weights=np.minimum(hb[:,1],400))),float(np.mean(he)),float(np.average([q[0] for q in hs],weights=[q[1] for q in hs])) if hs else 0.))
    ir and print('  %s  él-eltérés %.2f → %.2f képpont, a fotópárok közös pontjai %.2f → %.2f, a felületekre vetítve %.2f → %.2f képpont'%(ir,ny[0][0],ny[-1][0],ny[0][1],ny[-1][1],ny[0][2],ny[-1][2]),flush=True); return R,p
_EL={}
def ELG(k):
    if k not in _EL: _EL[k]=kep_fel(k)
    return _EL[k]
def igazit(k,r,t,T,C,E,mutat=False):
    """a makett mélysége a fotó élein; vissza: mélység, fajta, a lap sorszáma, a lapok (normális, távolság)"""
    X,D,ix=sugarak(r,t,T,C); f=np.where(ix>=0,C[np.maximum(ix,0)],-1).astype(np.int16); g=kep_fel(k); A=np.zeros((H_,W_,3),np.float32); b=np.zeros((H_,W_,2),np.float32); stat=[]
    for x_,y_,nx_,ny_,o,hossz,jo,er,*_e in elmeres(g,np.log(D),r,t,E):
        stat.append((hossz,jo,float(np.abs(o).mean()))); n=max(2,int(hossz/2)); si=np.linspace(0,len(x_)-1,min(n,len(x_))).round().astype(int)
        for i in np.unique(si):
            X0,Y0=int(round(x_[i])),int(round(y_[i])); yy,xx=np.mgrid[max(0,Y0-14):min(H_,Y0+15),X0-14:X0+15]; w=np.exp(-((xx-x_[i])**2+(yy-y_[i])**2)/(2*5.5**2)).astype(np.float32); xx%=W_; A[yy,xx,0]+=w*nx_[i]**2; A[yy,xx,1]+=w*nx_[i]*ny_[i]; A[yy,xx,2]+=w*ny_[i]**2; b[yy,xx,0]+=w*nx_[i]*o[i]; b[yy,xx,1]+=w*ny_[i]*o[i]
    e=.25; a11,a12,a22=A[...,0]+e,A[...,1],A[...,2]+e; de=a11*a22-a12*a12; ex=(a22*b[...,0]-a12*b[...,1])/de; ey=(a11*b[...,1]-a12*b[...,0])/de; gx,gy=np.meshgrid(np.arange(W_,dtype=np.float32),np.arange(H_,dtype=np.float32)); mx,my=np.round(gx-ex).astype(int)%W_,np.clip(np.round(gy-ey),0,H_-1).astype(int); D2,f2=D[my,mx],f[my,mx]
    # a lap mélysége az elcsúsztatás után is a saját síkjában: a sugár újra a háromszög síkjával metszve
    ix2=ix[my,mx]; d=dir_uv((gx+.5)/W_,(gy+.5)/H_).reshape(-1,3); N=np.cross(X[:,1]-X[:,0],X[:,2]-X[:,0]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; c=(N*X[:,0]).sum(1); N[c<0]*=-1; c=np.abs(c); j=np.maximum(ix2.ravel(),0); q=(d*N[j]).sum(1); z=(c[j]/np.where(np.abs(q)<1e-3,1e-3,q)).reshape(H_,W_); D2=np.where((ix2>=0)&(z>D2*.9)&(z<D2*1.1),z,D2).astype(np.float32)
    if mutat: q=np.array(stat); print('  %-20s élek %d, igazítva %.0f%%, átlagos eltolás %.1f képpont'%(k,len(q),100*np.average(q[:,1],weights=q[:,0]),np.average(q[:,2],weights=q[:,0])))
    _,g_=np.unique(np.c_[np.round(N,2),np.round(c/.02)],axis=0,return_inverse=True); return D2,f2,np.where(ix2>=0,g_.ravel()[np.maximum(ix2,0)],-1),(N[np.unique(g_,return_index=True)[1]],c[np.unique(g_,return_index=True)[1]])
# a teraszra nyíló üvegajtók helye: itt a mért mélység marad (ki lehet látni); minden más falnál a fal mögötti mérés tévedés
KILATO={'korvett':[(-2.53,1.42,2.42)],'fregatt':[(-14.25,-2.05,-1.08),(-14.25,-.93,.05)]}
def kilatas(nev,r,t,DM):
    d=dir_uv(*np.meshgrid((np.arange(W_)+.5)/W_,(np.arange(H_)+.5)/H_))@r.T; P=t+d*DM[...,None]; m=np.zeros(DM.shape,bool)
    for z,a,b in KILATO.get(nev,()): m|=(np.abs(P[...,2]-z)<.12)&(P[...,0]>a)&(P[...,0]<b)
    return m
def helyiseg(Sz,x,z):
    """melyik helyiségben van a pont (sorszám, -1: egyikben sem)"""
    o=np.full(np.shape(x),-1,np.int16)
    for i,P in enumerate(Sz.values()):
        P=np.asarray(P,float); b=np.zeros(np.shape(x),bool)
        for (x0,z0),(x1,z1) in zip(P,np.roll(P,-1,0)): b^=((z0>z)!=(z1>z))&(x<(x1-x0)*(z-z0)/((z1-z0) if z1!=z0 else 1e-9)+x0)
        o[b]=i
    return o
def messze(r,t,DM,f,Sz):
    """a másik helyiségben lévő (nyíláson át látszó) és a messzi falak, padlók, bútorfrontok: itt a gépi mélység a legpontatlanabb, a szabadon álló tárgyak pedig mind szerepelnek a modellben"""
    d=dir_uv(*np.meshgrid((np.arange(W_)+.5)/W_,(np.arange(H_)+.5)/H_))@r.T; P=t+d*(DM*.985)[...,None]; m=helyiseg(Sz,P[...,0],P[...,2]); sajat=int(helyiseg(Sz,np.array([t[0]]),np.array([t[2]]))[0]); kb=cv2.dilate(np.hstack([(f==4)[:,-16:],f==4,(f==4)[:,:16]]).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)))[:,16:-16]>0
    return ((f==0)|(f==1)|(f==3))&~kb&((DM>2.6)|((m>=0)&(m!=sajat)))
def egyesit(DP,DM,f,lap,sik,kilat=None,messzi=None):
    """a mért és a modellből számolt mélység egyesítése: laponként előbb a mért mélység lassan változó hibája (a gépi mélység egy sima falnál, mennyezetnél akár
    10 cm-t is téved, és meg is görbíti), majd ami ehhez tartozik, az a modell pontos síkjára kerül; a lap előtt álló tárgyak megmaradnak"""
    bz=f==5; f=np.where(bz,3,f); d=dir_uv(*np.meshgrid((np.arange(W_)+.5)/W_,(np.arange(H_)+.5)/H_)); N,c=sik; j=np.maximum(lap,0); q=np.maximum((d*N[j]).sum(-1),.02); e=DP*q-c[j]; sa=(np.sin(np.pi*(np.arange(H_)+.5)/H_)[:,None]*np.ones((1,W_))); pontos=(f>=0)&(f<=3)&(lap>=0); v=pontos&(np.abs(e)<.24); E=np.zeros(DP.shape,np.float32)
    ld=np.log(np.maximum(DP,.05)/np.maximum(DM,.05)); fl=lap[pontos]; hol=np.flatnonzero(pontos.ravel()); o=np.argsort(fl,kind='stable'); fl,hol=fl[o],hol[o]; u,i0,n=np.unique(fl,return_index=True,return_counts=True); rn=np.random.default_rng(0)
    for g,i,m in zip(u,i0,n):
        if m<150: continue
        id_=hol[i:i+m]; ee,ss=e.ravel()[id_],sa.ravel()[id_]; b_=np.abs(ee)<.24
        if b_.sum()<100: continue
        h,b=np.histogram(ee[b_],bins=np.arange(-.24,.245,.01),weights=ss[b_]); ff=f.ravel()[id_[0]]; h=np.convolve(h,[.5,1,.5],'same')*np.exp(-.5*(((b[:-1]+b[1:])/2)/(.12 if ff<2 else .06))**2); a=h.argmax(); m0=(b[a]+b[a+1])/2; t=np.abs(ee-m0)<.02
        if ss[t].sum()<.18*ss.sum(): continue
        P=(d.reshape(-1,3)[id_]*DM.ravel()[id_][:,None]); C0=P.mean(0); U,S_,Vt=np.linalg.svd(P[rn.integers(0,m,min(m,3000))]-C0,full_matrices=False); xy=(P-C0)@Vt[:2].T; sk=np.maximum(np.percentile(np.abs(xy),98,axis=0),.05); x,y=(xy/sk).T; k0=np.log1p(m0/c[g]); fok=0 if m<1500 else 1 if m<6000 else 2 if m<20000 else 3
        Bz=[np.ones(m)]+([x,y] if fok>0 else [])+([x*x,x*y,y*y] if fok>1 else [])+([x**3,x*x*y,x*y*y,y**3] if fok>2 else []); Bz=np.stack(Bz,1); pr=np.r_[[1/.10],[1/.06]*2,[1/.05]*3,[1/.03]*4][:Bz.shape[1]]; z=ld.ravel()[id_]; idx=rn.integers(0,m,min(m,8000)); Bi,zi,wi=Bz[idx],z[idx],ss[idx]; w0=np.zeros(Bz.shape[1]); w0[0]=k0; sk_=.05
        for kor in range(14): r_=zi-Bi@w0; w=wi/(1+(r_/sk_)**2)**2; A=(Bi*w[:,None]).T@Bi+np.diag(pr**2)*.012**2*w.sum()/20; w0=np.linalg.solve(A,(Bi*w[:,None]).T@zi); sk_=max(.014,sk_*.82)
        E.ravel()[id_]=np.clip(Bz@w0,-.17,.17)
    DE=np.where(pontos,DM*np.exp(E),DM).astype(np.float32); ab=lambda a,fv,n:fv(np.hstack([a[:,-16:],a,a[:,:16]]),np.ones((n,n),np.uint8))[:,16:-16]; l,u=ab(DE,cv2.erode,23),ab(DE,cv2.dilate,23); r=DP/DE; u=np.minimum(u,DE*2.2); el=(u/l>1.10); tur=np.maximum(.03/np.maximum(DP*q,.3),.030)
    use=pontos&np.where(el,(DP>l*.955)&(DP<u*1.045),np.abs(r-1)<np.clip(tur,.030,.07)); use|=pontos&(f==3)&(r>.90)&(r<1.6); use|=pontos&(f==2)&(r>.935)&(r<1.22); use|=bz&pontos; use|=pontos&messzi&~(kilat if kilat is not None else False) if messzi is not None else False; use|=pontos&(f==0)&(DM<1.15)      # üvegajtó, tükör: a bútor síkja számít; a karnyújtásnyira lévő falaknál a gépi mélység megbízhatatlan
    # a padló alatt és a fal mögött nincs semmi: ami a mérés szerint kicsit mögötte van, az maga a fal (a nyitott ajtón, ablakon kilátó rész messze van, az marad)
    use|=pontos&(f==1)&(r>.97)&(r<2.); mg=pontos&(f==0)&~use&(r>.985); kilat=np.zeros(DP.shape,bool) if kilat is None else kilat; use|=mg&~kilat&(r<2.6); mg&=kilat; nn,cc,st,_=cv2.connectedComponentsWithStats(mg.astype(np.uint8),connectivity=4)
    for i in range(1,nn):
        if st[i,4]<60: continue
        x,y,w,h=st[i,:4]; m=cc[y:y+h,x:x+w]==i
        if np.percentile(r[y:y+h,x:x+w][m],97)<1.12: use[y:y+h,x:x+w]|=m
    # nagy, sima falszakasz, amelyet a gépi mélység egészben közelebb vagy távolabb tett (a nagy bútorok mind benne vannak a modellben, tehát ott nincs más)
    mg=pontos&(f==0)&~use&(np.abs(e)<.30)&(r<1.12); mg=cv2.morphologyEx(mg.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); nn,cc,st,_=cv2.connectedComponentsWithStats(mg,connectivity=4)
    for i in range(1,nn):
        if st[i,4]<1200: continue
        x,y,w,h=st[i,:4]; m=cc[y:y+h,x:x+w]==i; vv,uu=np.nonzero(m); ev=e[y:y+h,x:x+w][m]; M=np.stack([np.ones(len(ev)),uu/w,vv/h],1); w_=np.ones(len(ev))
        for _k in range(8): b_=np.linalg.solve((M*w_[:,None]).T@M+np.eye(3)*1e-6,(M*w_[:,None]).T@ev); rr=np.abs(ev-M@b_); w_=1/(1+(rr/.02)**2)
        if np.percentile(rr,75)<.022: use[y:y+h,x:x+w]|=m
    s=use.astype(np.uint8); s=cv2.morphologyEx(np.hstack([s[:,-16:],s,s[:,:16]]),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))); s=cv2.morphologyEx(s,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))[:,16:-16]>0; s&=pontos
    # ami a falon, padlón, pulton eltér, de a pereme mentén nincs ugrás: a mérés lassú elkúszása, nem tárgy (és az egészen kicsi szigetek is csak zajok)
    ki=pontos&~s; nn,cc,st,_=cv2.connectedComponentsWithStats(ki.astype(np.uint8),connectivity=4); s|=ki&(st[cc,cv2.CC_STAT_AREA]<90); lr=ld.astype(np.float32); lr=np.where(pontos,lr,0); ki=ki&(f<=2)&~s; oszt=lap.astype(np.int64)*(1<<16)
    for a in np.unique(lap[ki]):
        lat=lap==a; ossz_=lat.sum(); k_=(ki&lat).astype(np.uint8); nn,cc,st,_=cv2.connectedComponentsWithStats(k_,connectivity=4)
        for i in range(1,nn):
            if st[i,4]<60: continue
            x,y,w,h=st[i,:4]; y0,y1,x0,x1=max(0,y-6),min(H_,y+h+6),max(0,x-6),min(W_,x+w+6); m=cc[y0:y1,x0:x1]==i; L=lr[y0:y1,x0:x1]; S=(s&pontos)[y0:y1,x0:x1]; M=L[m]
            if np.percentile(np.abs(M),80)>.45: continue
            n1=n2=n3=0; kicsi=np.abs(M).max()<=.45 and np.percentile(np.abs(M),80)<=.30
            for dy,dx in ((0,4),(0,-4),(4,0),(-4,0)):
                S2=np.roll(S,(-dy,-dx),(0,1)); L2=np.roll(L,(-dy,-dx),(0,1)); v=m&S2; n1+=v.sum(); ug=np.abs(L2-L)[v]>.028; n2+=ug.sum(); n3+=(ug&np.roll(lat[y0:y1,x0:x1],(-dy,-dx),(0,1))[v]).sum()
            # egész falszakasz mérése csúszott el: a pereme nem a falon belül, hanem a fal széleinél ugrik
            if n1>12 and ((kicsi and n2<.30*n1) or (st[i,4]>.30*ossz_ and st[i,4]>2500 and n3<.9*np.sqrt(st[i,4]))): s[y0:y1,x0:x1]|=m
    s|=bz&pontos; s|=pontos&messzi&~kilat if messzi is not None else False; return np.where(s,DM,DP).astype(np.float32),s

def peremnelkuli(k,D,DM,f,s):
    """sima falon, padlón a gépi mélység néha „tárgyat” lát ott, ahol semmi sincs: aminek a fotón nem látszik a széle, az nem tárgy – ott a modell a mérvadó"""
    im=cv2.resize(cv2.imread('/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'+k+'-8k.jpg'),(W_,H_),interpolation=cv2.INTER_AREA); L=cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32),(0,0),1.); g=cv2.dilate(np.sqrt((cv2.Sobel(L,-1,1,0,ksize=3,scale=.125)**2+cv2.Sobel(L,-1,0,1,ksize=3,scale=.125)**2).sum(2)),np.ones((9,9),np.uint8)); s=s.copy(); db=0
    n,cc,st,_=cv2.connectedComponentsWithStats((((f>=0)&(f<=3))&~s).astype(np.uint8),connectivity=4)
    for i in range(1,n):
        if st[i,4]<60: continue
        x,y,w,h=st[i,:4]; o=(slice(max(0,y-1),y+h+1),slice(max(0,x-1),x+w+1)); m=(cc[o]==i).astype(np.uint8); per=(m&~cv2.erode(m,np.ones((3,3),np.uint8),borderValue=1))>0
        if per.sum()>12 and (g[o][per]>3.).mean()<.55: s[o]|=m>0; db+=1
    return np.where(s&(f>=0)&(f<=3),DM,D).astype(np.float32),s,db
def targyak(nev,k,r,t,T,C,DP,D,s,ir=None):
    """a székek, fotelek, kis tárgyak gépi mélysége fotónként más-más arányban téved: a közelítő test helyéhez igazítja, így két fotóról ugyanott áll a tárgy;
    csak a mért mélységű képpontokat mozdítja, és azok közül is azokat, amelyek mélysége a tárgyéhoz van közelebb, nem a mögötte lévő falhoz, padlóhoz"""
    b,id_=KBID[nev]; _,D1,ix=sugarak(r,t,T,C); m=(ix>=b)&(ix<b+len(id_)); O=np.where(m,id_[np.clip(ix-b,0,len(id_)-1)] if len(id_) else 0,0); jo=C!=4; _,D0,_=sugarak(r,t,T[jo],C[jo]); DU=D.copy()
    for o in np.unique(O[O>0]):
        q=O==o; q2=cv2.erode(q.astype(np.uint8),np.ones((3,3),np.uint8))>0; q2=q2 if q2.sum()>60 else q
        if q2.sum()<40: continue
        l=np.log(DP[q2]/D1[q2]); hat=np.log(D0[q2]/D1[q2]); l=l[np.abs(l)<np.minimum(.35,np.maximum(.10,hat*.6))]
        if len(l)<.35*q2.sum(): continue
        med=float(np.median(l)); szor=float(np.median(np.abs(l-med)))
        if ir is not None: ir.append((o,int(q2.sum()),round(med,3),round(szor,3)))
        if abs(med)<.006 or szor>.09: continue
        x=cv2.dilate(q.astype(np.uint8),np.ones((25,25),np.uint8))>0; ys,xs=np.nonzero(x); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; w=np.zeros((y1-y0,x1-x0),np.float32); qq=q[y0:y1,x0:x1]
        lob=cv2.inpaint((np.where(qq,np.clip((np.log(D1[y0:y1,x0:x1])+2)/5,0,1),0)*255).astype(np.uint8),(~qq).astype(np.uint8),3,cv2.INPAINT_TELEA).astype(np.float32)/255*5-2; lob=np.where(qq,np.log(D1[y0:y1,x0:x1]),lob)+med
        lp,lb=np.log(DP[y0:y1,x0:x1]),np.log(D0[y0:y1,x0:x1]); a=x[y0:y1,x0:x1]&~s[y0:y1,x0:x1]&(np.abs(lp-lob)<.6*np.maximum(lb-lob,.05))&(np.abs(lp-lob)<.30); u=np.where(a,np.minimum(DP[y0:y1,x0:x1]*np.exp(-np.clip(med,-.2,.2)),np.maximum(D0[y0:y1,x0:x1]*.997,DP[y0:y1,x0:x1]*.9)),DU[y0:y1,x0:x1]); DU[y0:y1,x0:x1]=u
    return DU
