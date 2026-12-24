# A 3D alaprajz bútorainak pontos mérete és helye a fotókból: a makett éleit minden olyan fotón megkeresi, amelyiken látszanak, és a bútorlistában
# (makett/berendezes.py) álló számokat a legkisebb hibára állítja; közben a fotók helyét is finomítja.   python3 pontosit.py [lakás…]
from falak import nemel
import ast,sys; import modellmely as MM; from modellmely import *
FAJL='/home/claude/build/makett/berendezes.py'; SZOG={'ford','forg'}; NEM={'vast','be','l','talp','kv','rz','szin','keret','matrac','lab','fejsz','m','H','lecek'}
def darabok(src,nev):
    """a lakás bútorlistája: [(a hívás kódja, a benne álló számok, helyük a fájlban, szögek-e)], és a pult közös magassága"""
    f=[n for n in ast.parse(src).body if isinstance(n,ast.FunctionDef) and n.name==nev][0]; ki=[]; kozos=None
    for st in f.body:
        if isinstance(st,ast.Assign): kozos=(float(st.value.value),(st.value.lineno,st.value.col_offset,st.value.end_col_offset)); continue
        if not(isinstance(st,ast.Expr) and isinstance(st.value,ast.Call)): continue
        szam=[]; hol=[]; sz=[]; fagy=set()
        class Cs(ast.NodeTransformer):
            kw=None
            def visit_keyword(s,n):
                if n.arg in NEM: return n
                s.kw=n.arg; n.value=s.visit(n.value); s.kw=None; return n
            def tesz(s,n,v): szam.append(v); hol.append((n.lineno,n.col_offset,n.end_col_offset)); sz.append(s.kw in SZOG); return ast.copy_location(ast.Subscript(ast.Name('_p',ast.Load()),ast.Constant(len(szam)-1),ast.Load()),n)
            def visit_BinOp(s,n): return n      # P-.04 és hasonlók: a közös magassághoz kötött számok
            def visit_UnaryOp(s,n): return n if id(n) in fagy else s.tesz(n,-n.operand.value) if isinstance(n.op,ast.USub) and isinstance(n.operand,ast.Constant) and isinstance(n.operand.value,float) else n
            def visit_Constant(s,n): return s.tesz(n,n.value) if isinstance(n.value,float) and id(n) not in fagy else n
        nevu=ast.unparse(st.value.func); van=any(isinstance(q,ast.Name) and q.id=='P' for q in ast.walk(st.value)); fagy.clear()
        if nevu=='s.fali': fagy.update(id(st.value.args[a]) for a in ((1,5,6,7) if ast.unparse(st.value.args[8])=='KLIMA' else (1,7)))      # a fal síkja és a (gömbölyű elejű) klímák ismert mérete nem változik
        e=ast.fix_missing_locations(ast.Expression(Cs().visit(st.value))); ki.append(dict(nev=nevu,kod=compile(e,nev,'eval'),p=np.array(szam),hol=hol,szog=np.array(sz,bool),P=van,sor=st.lineno))
    return ki,kozos
def elek_(d,p,P,ym):
    """egy bútordarab élei a megadott számokkal"""
    s=Szoba(ym); eval(d['kod'],{**BE.__dict__,'s':s,'_p':p,'P':P}); E=[]
    for q in s.L:
        if q.get('kb'): continue
        if 'P0' in q: P0,U,V_=q['P0'],q['U'],q['V']; E+=[(P0,P0+U),(P0+U,P0+U+V_),(P0+U+V_,P0+V_),(P0+V_,P0)]
        elif 'poly' in q: c=np.array(q['poly'].exterior.coords); E+=[(np.array([a[0],q['y'],a[1]]),np.array([b[0],q['y'],b[1]])) for a,b in zip(c[:-1],c[1:])]
    return np.array(E,float).reshape(-1,2,3)
def lapelek(d,p,P,ym):
    """a darab lapjai: [(négy sarok, kifelé mutató irány)] – a közelítő testek nélkül"""
    s=Szoba(ym); eval(d['kod'],{**BE.__dict__,'s':s,'_p':p,'P':P}); Q=[]; N=[]
    for q in s.L:
        if q.get('kb'): continue
        if 'P0' in q: P0,U,V_=q['P0'],q['U'],q['V']; Q.append([P0,P0+U,P0+U+V_,P0+V_]); N.append(q['n'])
        elif 'poly' in q: c=np.array(q['poly'].exterior.coords); c=c[np.linspace(0,len(c)-1,9).round().astype(int)]; Q+=[[(a[0],q['y'],a[1]),(b[0],q['y'],b[1])]*2 for a,b in zip(c[:-1],c[1:])]; N+=[q['n']]*8
    return np.array(Q,float).reshape(-1,4,3),np.array(N,float).reshape(-1,3)
U_=(np.arange(28)+.5)/28
def josag(d,p,P,ym,kepek,sz=0):
    """mennyire esnek a darab felénk néző lapjainak élei a fotók vonalaira (nagyobb: jobb); kepek: [(forgatás, hely, [élkép simítva…], a többi tárgy mélysége)]"""
    Q,N=lapelek(d,p,P,ym); o=n=0.
    if not len(Q): return 0.,0.
    E=np.stack([Q,np.roll(Q,-1,1)],2)      # lap, él, vég, xyz
    for r,t,G,L in kepek:
        e=E[((t-Q.mean(1))*N).sum(1)>.01].reshape(-1,2,3)
        if not len(e): continue
        S=e[:,None,0]+(e[:,None,1]-e[:,None,0])*U_[None,:,None]; x,y,z=vet(S,r,t); dx=(np.roll(x,-1,1)-x+W_/2)%W_-W_/2; dy=np.roll(y,-1,1)-y; dx[:,-1],dy[:,-1]=dx[:,-2],dy[:,-2]; h=np.hypot(dx,dy)+1e-6; ok=(y>40)&(y<H_-60)&(h<40)&(h.sum(1)>10)[:,None]
        xi,yi=np.round(x).astype(int)%W_,np.clip(np.round(y).astype(int),0,H_-1); ok&=z<L[yi,xi]*1.03; g=G[sz]; f=g.shape[2]/W_; v=[cv2.remap(g[a],np.float32((x+.5)*f-.5),np.float32((y+.5)*f-.5),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP) for a in (0,1)]; w=np.minimum(h,12)*ok; o+=float((np.minimum(np.abs(v[0]*dy/h)+np.abs(v[1]*dx/h),8)*w).sum()); n+=float(w.sum())
    return o/max(n,1),n
def kepek_(nev,ids,R,p,D,ko,ym,Sz,Aj,H,kihagy):
    """a fotók élképei három simítással, és a lakás mélysége a vizsgált darab nélkül"""
    s_=Szoba(ym); [eval(d['kod'],{**BE.__dict__,'s':s_,'_p':d['p'],'P':ko[0]}) for j,d in enumerate(D) if j!=kihagy]; T,_=haromszogek(s_,Sz,Aj,ym); ki=[]
    for k,r,t in zip(ids,R,p):
        if k not in HELY0: continue
        if k not in ELKEP: g=kep_fel(k); ELKEP[k]=[cv2.GaussianBlur(g[0],(0,0),1.2)[None],None,None]; ELKEP[k]=[np.stack([cv2.GaussianBlur(q,(0,0),1.2) for q in g])]+[np.stack([cv2.resize(cv2.GaussianBlur(q,(0,0),sg),(1024,512),interpolation=cv2.INTER_AREA) for q in g]) for sg in (3.,6.)]
        X,De,ix=sugarak(r,t,np.concatenate([T,ajtolapok(nev,k,ym)[0]]),None); ki.append((r,t,ELKEP[k],De))
    return ki
ELKEP={}; HELY0=pickle.load(open('modellhely.pkl','rb'))
def keres(nev,mi=None,nagy=.07):
    """minden bútordarab helyének és méretének keresése durvától a finomig: ahol az élei együtt a legerősebben esnek a fotók vonalaira"""
    src=open(FAJL).read(); D,ko=darabok(src,nev); ids,R,p,T,C,E,F=lakas(nev); ym,Sz,Aj=pozok(nev)[3:]; cs=[]; rn=np.random.default_rng(3)
    for j,d in enumerate(D):
        if (mi and d['nev'] not in mi) or not len(d['p']) or d['P'] or not len(lapelek(d,d['p'],ko[0],ym)[0]): continue
        fix,ten=kotott(d,elek_(d,d['p'],ko[0],ym),ko[0],ym,Sz); fix[[b for a,b in ten]]=True; sza=np.where(~fix)[0]; K=kepek_(nev,ids,R,p,D,ko,ym,Sz,Aj,None,j)
        if not len(sza): continue
        def tel(x): q=d['p'].copy(); q[sza]=x; [q.__setitem__(b,q[a]+d['p'][b]-d['p'][a]) for a,b in ten]; return q
        x0=d['p'][sza].copy(); eg=np.where(d['szog'][sza],40.,1.); m=x0.copy(); regi=josag(d,d['p'],ko[0],ym,K)
        if regi[1]<150: continue
        for sz,sg,kor in ((2,nagy,7),(1,.022,6),(0,.008,6)):
            s_=np.ones(len(sza))*sg*eg; f=lambda x:josag(d,tel(x),ko[0],ym,K,sz)[0]*(1-.10*np.mean(((x-x0)/(eg*.10))**2)); legj=(f(m),m)
            for _ in range(kor):
                X=np.vstack([m,m+rn.normal(0,1,(35,len(m)))*s_]); v=np.array([f(x) for x in X]); o=np.argsort(-v)[:7]; legj=max(legj,(v[o[0]],X[o[0]]),key=lambda q:q[0]); m=X[o].mean(0); s_=np.maximum(X[o].std(0)*1.15,sg*eg*.06)
            m=legj[1]
        uj=josag(d,tel(m),ko[0],ym,K); jo=uj[0]>regi[0]*1.07 and uj[1]>regi[1]*.7; q=tel(m); print('   %-14s %5.2f → %5.2f %s %s'%(d['nev'],regi[0],uj[0],'✓' if jo else '–','  '.join('%.3f→%.3f'%z if abs(z[0]-z[1])>.0095 else '%.2f'%z[0] for z in zip(d['p'],q))),flush=True)
        if jo: d['p']=q; cs+=list(zip(d['hol'],q))
    open(FAJL,'w').write(ir(src,cs)); exec(compile(ast.Module([n for n in ast.parse(open(FAJL).read()).body if isinstance(n,ast.FunctionDef) and n.name==nev],[]),nev,'exec'),BE.__dict__); BE.B[nev]=getattr(BE,nev)
def haromsz(d,p,P,ym):
    """a bútordarab háromszögei (a közelítő testek nélkül), az épületmodellel azonos sorrendben"""
    s=Szoba(ym); eval(d['kod'],{**BE.__dict__,'s':s,'_p':p,'P':P}); s.L=[q for q in s.L if not q.get('kb')]; return haromszogek(s,{},[],ym)[0].reshape(-1,3,3) if s.L else np.zeros((0,3,3))
def sikja(T): N=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; return N,(N*T[:,0]).sum(1)
def egyutt(nev,sav,sg,korok=2,ir=''):
    """a lakás fotóinak helye együtt: a vonalak a fotók éleire, a fotópárok közös pontjai egymásra essenek (modellmely.helyek)"""
    ids,R,p,T,C,E,F=lakas(nev); _,R0,p0,ym=pozok0(nev); F=[f for f in F if not nemel(nev,f,pozok(nev)[4],ym)]; lat={}; El={}
    for k in ids: Ta,Ea=ajtolapok(nev,k,ym); lat[k]=(np.concatenate([T,Ta]),np.r_[C,np.full(len(Ta),3)]); El[k]=E+Ea
    R,p=helyek(ids,R,p,lat,El,F,parok(ids),sav,sg,korok,R0=R0,p0=p0,ir=ir); return {k:(r,t) for k,r,t in zip(ids,R,p)}
def ir(src,csere):
    """a számok visszaírása a fájlba"""
    L=src.encode().split(b'\n')
    for (sor,a,b),v in sorted(csere,reverse=True): t=('%.3f'%v).rstrip('0').rstrip('.'); t='.0' if t in('0','-0') else t+('.' if '.' not in t else ''); t=t.replace('-0.','-.') if t.startswith('-0.') else t[1:] if t.startswith('0.') else t; L[sor-1]=L[sor-1][:a]+t.encode()+L[sor-1][b:]
    return b'\n'.join(L).decode()
def kotott(d,E,P,ym,Sz):
    """melyik szám egy fal síkjára eső oldal (az nem mozdulhat), és melyik két szám egy vékony lap két oldala"""
    fx=np.array([x for Q in Sz.values() for x,_ in Q]); fz=np.array([z for Q in Sz.values() for _,z in Q]); fix=np.zeros(len(d['p']),bool); ten=[]
    for q in range(len(d['p'])):
        p2=d['p'].copy(); p2[q]+=.01; e=elek_(d,p2,P,ym)
        if len(e)!=len(E) or not len(E): ten.append(-1); continue
        m=np.abs(e-E).reshape(-1,3).max(0); ten.append(int(m.argmax()) if m.max()>1e-4 else -1)
        if ten[-1] in (0,2) and not d['szog'][q] and np.abs((fx if ten[-1]==0 else fz)-d['p'][q]).min()<.036: fix[q]=True
    return fix,[(a,a+1) for a in range(len(d['p'])-1) if ten[a]>=0 and ten[a]==ten[a+1] and .005<d['p'][a+1]-d['p'][a]<.13]
if __name__=='__main__':
    if 'keres' in sys.argv: [ (print(n),keres(n,mi=sys.argv[3].split('+') if len(sys.argv)>3 else None,nagy=float(sys.argv[4]) if len(sys.argv)>4 else .07)) for n in sys.argv[2].split('+')]; sys.exit()
    KOR=((12,6.),(9,4.5),(7,3.2),(7,3.2),(7,3.2)) if 'finom' in sys.argv else ((26,12.),(18,9.),(12,6.),(9,4.5),(7,3.2),(7,3.2),(7,3.2)); LAZA=3. if 'laza' in sys.argv else 1.; sys.argv=[a for a in sys.argv if a not in('finom','laza')]
    for nev in sys.argv[1:] or LAK:
        H=pickle.load(open('modellhely.pkl','rb')); src=open(FAJL).read(); D0,k0=darabok(src,nev); G={}; ym=pozok(nev)[3]; KT=[kotott(d,elek_(d,d['p'],k0[0],ym),k0[0],ym,pozok(nev)[4]) for d in D0]
        for sav,sg in KOR:
            exec(compile(ast.Module([n for n in ast.parse(src).body if isinstance(n,ast.FunctionDef) and n.name==nev],[]),nev,'exec'),BE.__dict__); BE.B[nev]=getattr(BE,nev); D,ko=darabok(src,nev); ids,R,p,T,C,E,F=lakas(nev); ym=pozok(nev)[3]; O=np.arange(-sav,sav+.5,.5)
            El=[elek_(d,d['p'],ko[0],ym) for d in D]; hat=[]      # élek darabonként, az ismétlődők nélkül
            for e in El: k=np.round(np.sort(e,axis=1),3).reshape(len(e),-1) if len(e) else np.zeros((0,6)); hat.append(np.unique(k,axis=0,return_index=True)[1] if len(e) else np.zeros(0,int))
            ossz=[(j,i) for j,h in enumerate(hat) for i in h]; EE=[tuple(El[j][i]) for j,i in ossz]; mer=[[] for _ in D]; hiba=[]; be=[d['P'] or d['nev'] in ('felso','mikro','s.fali','konyhapult') or sav<=9 or LAZA>1 for d in D]      # a konyhát nagyobb, a többit (már kimért) bútort csak szűk sávban keresi
            for k,r,t in zip(ids,R,p):
                if k not in HELY0: continue
                Ta,_=ajtolapok(nev,k,ym); g=kep_fel(k); X,De,ix=sugarak(r,t,np.concatenate([T,Ta]),None); L=np.log(De)
                for ug,ku,s_ in ((True,1.35,1.),(False,1.9,.5)):
                    for x,y,nx,ny,o,h,jo,er,S3,ei,se in elmeres(g,L,r,t,EE,ug,O,sg):
                        if jo and er>ku and be[ossz[ei][0]]: j,i=ossz[ei]; q=np.linspace(0,len(x)-1,min(10,len(x))).round().astype(int); mer[j].append((r,t,i,se[q],nx[q],ny[q],o[q],s_*np.sqrt(min(h,400)/len(q))*min(1.5,er-1)*np.ones(len(q)))); hiba+= [(abs(float(np.mean(o))),h)]
            lat={k:(lambda Ta:(np.concatenate([T,Ta]),np.r_[C,np.full(len(Ta),3)]))(ajtolapok(nev,k,ym)[0]) for k in ids}; HT=[haromsz(d,d['p'],ko[0],ym) for d in D]; kulcs=lambda T_:[tuple(x) for x in np.round(T_.reshape(len(T_),9),3)]; hol_={x:(j,a) for j,T_ in enumerate(HT) for a,x in enumerate(kulcs(T_))}; pont=[[] for _ in D]; ph=[]
            for i,j2,A,B,ti,ni,ci in sikpontok(ids,R,p,lat):
                hv=[hol_.get(x) for x in kulcs(lat[ids[i]][0][ti])]
                for j in {h[0] for h in hv if h}: m=np.array([h is not None and h[0]==j for h in hv]); pont[j].append((i,j2,A[m],B[m],np.array([h[1] for h in hv if h and h[0]==j]))); ph.append((float(np.median(np.linalg.norm(sikhiba(R[i],p[i],R[j2],p[j2],A[m],B[m],ni[m],ci[m]),axis=1))),int(m.sum())))
            cs=[]; cso=[[j for j,d in enumerate(D) if d['P']]]+[[j] for j,d in enumerate(D) if not d['P']]      # a pulthoz kötött darabok együtt
            for c in cso:
                sz=[(j,q) for j in c for q in range(len(D[j]['p'])) if not KT[j][0][q]]; kp=[('P',0)] if c and D[c[0]]['P'] else []; v=sz+kp; M=[m+(j,) for j in c for m in mer[j]]
                if (not M and not any(pont[j] for j in c)) or not v: continue
                vet2=lambda P_,r,t:vet(P_,r,t)[:2]; J=[]; b=[]; w=[]; alap={j:El[j] for j in c}; h_=[np.radians(1)*57.3*.2 if D[j]['szog'][q] else .002 for j,q in sz]+[.002]*len(kp); El2=[]
                for (j,q),dd in zip(v,h_):
                    if j=='P': El2.append({a:elek_(D[a],D[a]['p'],ko[0]+dd,ym) for a in c}); continue
                    p2=D[j]['p'].copy(); p2[q]+=dd; El2.append({j:elek_(D[j],p2,ko[0],ym)})
                for r,t,i,se,nx,ny,o,ww,j in M:
                    f=lambda e:e[i][0]+(e[i][1]-e[i][0])*((se+1)/2)[:,None]; x0,y0=vet2(f(alap[j]),r,t); Z=np.zeros((len(o),len(v)))
                    for a,(e2,dd) in enumerate(zip(El2,h_)):
                        if j in e2 and len(e2[j])==len(alap[j]): x1,y1=vet2(f(e2[j]),r,t); Z[:,a]=(((x1-x0+W_/2)%W_-W_/2)*nx+(y1-y0)*ny)/dd
                    J.append(Z); b.append(o); w.append(ww)
                for j in c:
                    if not pont[j]: continue
                    n0,c0=sikja(HT[j]); valt=[]
                    for (jj,q),dd in zip(v,h_):
                        if jj=='P': valt.append(sikja(haromsz(D[j],D[j]['p'],ko[0]+dd,ym)))
                        elif jj==j: p2=D[j]['p'].copy(); p2[q]+=dd; valt.append(sikja(haromsz(D[j],p2,ko[0],ym)))
                        else: valt.append(None)
                    for i,j2,A,B,a_ in pont[j]:
                        f=lambda nc:sikhiba(R[i],p[i],R[j2],p[j2],A,B,nc[0][a_],nc[1][a_]).ravel(); e0=f((n0,c0)); Z=np.zeros((len(e0),len(v)))
                        for a,(nc,dd) in enumerate(zip(valt,h_)):
                            if nc is not None and len(nc[1])==len(c0): Z[:,a]=(f(nc)-e0)/dd
                        J.append(Z); b.append(-e0); w.append(np.full(len(e0),45.*np.sqrt(100/max(len(A),25))/3.))
                J,b,w=np.concatenate(J),np.concatenate(b),np.concatenate(w); most=np.array([D[j]['p'][q] for j,q in sz]+[ko[0]]*len(kp)); reg=np.array([D0[j]['p'][q] for j,q in sz]+[k0[0]]*len(kp)); sp=np.array([2. if D[j]['szog'][q] else LAZA*(.05 if D[j]['P'] or D[j]['nev'] in ('felso','mikro','s.fali','konyhapult') else .022) for j,q in sz]+[.08]*len(kp)); lep=np.array([2. if D[j]['szog'][q] else .05 for j,q in sz]+[.05]*len(kp)); Pr=np.diag(6./sp**2); x=np.zeros(len(v)); hy={z:a for a,z in enumerate(v)}
                for j in c:
                    for q1,q2 in KT[j][1]:
                        if (j,q1) in hy and (j,q2) in hy: z=np.zeros(len(v)); z[hy[(j,q1)]],z[hy[(j,q2)]]=1,-1; Pr+=np.outer(z,z)*6/.0015**2
                for _ in range(15): e=b-J@x; q=w**2/(1+(e/1.5)**2); x=np.linalg.solve((J*q[:,None]).T@J+Pr,(J*q[:,None]).T@b-Pr@(most-reg))
                x=np.clip(x,-lep,lep); uj=most+x; cs+=[(D[j]['hol'][q],uj[a]) for a,(j,q) in enumerate(sz)]+([(ko[1],uj[-1])] if kp else [])
                for a,(j,q) in enumerate(v): G[(j,q)]=(reg[a],uj[a])
            hi=np.array(hiba); print('%s  sáv ±%d  élek %d  átlagos eltérés %.2f képpont, a bútorlapokra vetített közös pontok %.2f képpont (%d pont)'%(nev,sav,len(hi),np.average(hi[:,0],weights=np.minimum(hi[:,1],400)),np.average([q[0] for q in ph],weights=[q[1] for q in ph]) if ph else 0,sum(q[1] for q in ph)),flush=True); src=ir(src,cs)
            exec(compile(ast.Module([n for n in ast.parse(src).body if isinstance(n,ast.FunctionDef) and n.name==nev],[]),nev,'exec'),BE.__dict__); BE.B[nev]=getattr(BE,nev); ids,R,p,T,C,E,F=lakas(nev)
            H.update(egyutt(nev,sav,sg))
            pickle.dump(H,open('modellhely.pkl','wb'))
        D,ko=darabok(src,nev); ids,R,p,T,C,E,F=lakas(nev); vissza=[]; Sz,Aj=pozok(nev)[4:]
        for j,(d,d0) in enumerate(zip(D,D0)):
            if not len(d['p']) or d['P'] or np.abs(d['p']-d0['p']).max()<.004 or not len(lapelek(d,d['p'],ko[0],ym)[0]): continue
            K=kepek_(nev,ids,R,p,D,ko,ym,Sz,Aj,None,j); uj,regi=josag(d,d['p'],ko[0],ym,K)[0],josag(d,d0['p'],ko[0],ym,K)[0]
            if uj<regi*1.02: vissza+=[(h,v) for h,v in zip(d['hol'],d0['p'])]; [G.pop((j,q),None) for q in range(len(d['p']))]; print('   marad a régi: %s (%.2f → %.2f)'%(d['nev'],regi,uj))
        src=ir(src,vissza); open(FAJL,'w').write(src)
        for j,d in enumerate(D0):
            v=[(a,b) for (jj,q),(a,b) in G.items() if jj==j]; v and print('   %-14s %s'%(d['nev'],'  '.join('%.3f→%.3f'%z if abs(z[0]-z[1])>.0149 else '%.2f'%z[0] for z in v)))
        if ('P',0) in G: print('   pult magassága %.3f→%.3f'%G[('P',0)])
