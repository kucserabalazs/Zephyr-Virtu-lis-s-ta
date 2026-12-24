# Függőleges élek (ajtótok, szekrény, falsarok, ajtólap) kiegyenesítése a mélységtérképen: ami a valóságban függőleges, az a panorámán egyetlen oszlop.
# A gépi mélység széle ettől néhány képponttal ide-oda ingadozik – séta közben ez hullámos ajtófélfának látszik. Itt minden hosszabb, közel függőleges mélységugrás
# a fotón látható függőleges él oszlopára kerül. Utána a síkok (falak, szekrények) vízszintes szélei ugyanígy, a saját síkjukban egyetlen magasságra.
from sikok import *
W_,H_=2048,1024
def eltolas(R,W=W_,H=H_):
    """a kamera dőlése miatt egy függőleges vonal az egyes sorokban ennyivel tér el a horizonton mért oszlopától: δ(y; x0) = a(y)·cos + b(y)·sin"""
    fi=np.radians((.5-(np.arange(H)+.5)/H)*180); x0=np.arange(0,W,64); T=np.zeros((H,len(x0)),np.float32)
    # szintezett irány -> fotó: d_foto = Rt · d_szint, ahol Rt a dőlés
    up=R.T@np.array([0,1.,0]); up/=np.linalg.norm(up); ax=np.cross([0,1.,0],up); s=np.linalg.norm(ax); Q=np.eye(3) if s<1e-9 else cv2.Rodrigues(ax/s*np.arcsin(min(1,s)))[0]
    for j,x in enumerate(x0): a=2*np.pi*(x+.5)/W; d=np.stack([np.cos(a)*np.cos(fi),np.sin(fi),np.sin(a)*np.cos(fi)],1)@Q.T; u,_=uv_dir(d); T[:,j]=((u*W-.5-x+W/2)%W)-W/2
    return T
def kep_fel(k):
    I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(W_,H_),interpolation=cv2.INTER_AREA); Q=cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(np.float32); g=np.zeros((2,H_,W_),np.float32)
    for c in range(3):
        x=cv2.GaussianBlur(np.hstack([Q[:,-16:,c],Q[...,c],Q[:,:16,c]]),(0,0),1.0); s=1 if c==0 else 1.5
        for i,(a,b) in enumerate(((1,0),(0,1))): g[i]=np.maximum(g[i],np.abs(cv2.Sobel(x,cv2.CV_32F,a,b))[:,16:-16]*s/8)
    return np.minimum(g,14.)
def siktav(S,i,d): q=d@S[i-1][0]; return S[i-1][1]/np.maximum(q,.02)
def fuggo(E,lab,S,R,gx,ug=.10,w=13,nmin=64,sor=(.13,.90)):
    H,W=E.shape; L=np.log(E).astype(np.float32); d,_=gomb(W,H); y0,y1=int(sor[0]*H),int(sor[1]*H); T=eltolas(R); J=np.roll(L,-1,1)-L; n=0; mozg=0; ossz=0
    dl=lambda x:T[:,int((x%W)/64+.5)%T.shape[1]]
    for sg in (1,-1):
        B=(sg*J>ug); B[:y0]=False; B[y1:]=False
        for kor in range(160):
            K=cv2.dilate(np.hstack([B[:,-16:],B,B[:,:16]]).astype(np.uint8),np.ones((1,11),np.uint8))[:,16:-16]; o=K.sum(0).astype(int); c=int(o.argmax())
            if o[c]<nmin: break
            xs=c+np.round(dl(c)).astype(int); e=np.full(H,-9999); s_=np.zeros(H,np.float32)
            for q in sorted(range(-w,w+1),key=lambda q:-abs(q)):
                m=B[np.arange(H),(xs+q)%W]; e[m]=q
            r=np.nonzero(e>-9999)[0]
            # összefüggő szakaszok (legfeljebb 14 sor hézaggal)
            db=np.split(r,np.nonzero(np.diff(r)>14)[0]+1); jo=[q for q in db if len(q)>=nmin*.8]
            for q in db:
                if len(q)<nmin*.8: B[q[:,None],(xs[q][:,None]+np.arange(-5,6))%W]=False
            for q in jo:
                v=e[q]; med=int(np.median(v)); a_=q[np.abs(v-med)<=6]
                B[q[:,None],(xs[q][:,None]+np.arange(-w,w+1))%W]=False
                if len(a_)<nmin*.6 or len(a_)<.45*len(q): continue
                # a fotó függőleges éle a közelben
                P=np.arange(med-7,med+8); en=np.array([np.mean(gx[q,(xs[q]+p)%W]+gx[q,(xs[q]+p+1)%W]) for p in P])*np.exp(-.5*((P-med)/5.)**2); i=int(en.argmax()); cel=int(P[i]) if en[i]>1.45*np.median(en)+.25 else med
                ys=np.arange(q[0],q[-1]+1); er=np.interp(ys,q,v).round().astype(int); van=np.isin(ys,q); n+=1
                for y,x,vn in zip(ys,er,van):
                    if x==cel or abs(x-cel)>w: continue
                    X=xs[y]
                    if not vn:
                        t=[p for p in range(-w,w+1) if sg*J[y,(X+p)%W]>ug*.5]
                        if not t: continue
                        x=min(t,key=lambda p:abs(p-x))
                    if x<cel: cols=(X+np.arange(x+1,cel+1))%W; src=(X+x)%W; sr2=(X+x-2)%W
                    else: cols=(X+np.arange(cel+1,x+1))%W; src=(X+x+1)%W; sr2=(X+x+3)%W
                    l=int(lab[y,src]); 
                    if l: f=siktav(S,l,d[y,cols]); f=np.where(np.abs(np.log(f)-L[y,src])<.5,f,np.exp(L[y,src]))
                    else: f=np.exp(np.full(len(cols),L[y,sr2] if abs(L[y,sr2]-L[y,src])<.06 else L[y,src]))
                    E[y,cols]=f; L[y,cols]=np.log(f); lab[y,cols]=l; mozg+=len(cols); ossz+=1
        J=np.roll(L,-1,1)-L
    return E,lab,n,mozg/max(1,ossz)
def vizszintes(E,lab,S,R,gy,ug=.10,tu=.05,nmin=46):
    """a közelebbi sík (fal, szekrény, ajtólap) vízszintes széle: egyetlen magasság a síkban"""
    H,W=E.shape; L=np.log(E).astype(np.float32); d,_=gomb(W,H); up=R.T@np.array([0,1.,0]); n=0; mozg=0; ossz=0; y0,y1=int(.10*H),int(.92*H)
    for i,(w,s,nev,_,_) in enumerate(S):
        if nev in('padló','mennyezet','bútorlap'): continue
        for sg in (1,-1):                                              # +1: a sík alul van és fölötte messzebb (felső szél); −1: alsó szél
            m=lab==i+1; o=np.roll(m,sg,0) if sg==1 else np.roll(m,-1,0)
            # él: m[y] igaz, m[y-1] hamis (felső szél), illetve m[y+1] hamis (alsó szél)
            fs=m.copy(); fs[1:]&=~m[:-1]; fs[0]=False
            if sg==-1: fs=m.copy(); fs[:-1]&=~m[1:]; fs[-1]=False
            Lk=np.roll(L,sg,0) if sg==1 else np.roll(L,-1,0); fs&=(Lk-L>ug); fs[:y0]=False; fs[y1:]=False
            yy,xx=np.nonzero(fs)
            if len(yy)<nmin: continue
            q=d[yy,xx]; r=s/np.maximum(q@w,.02); Y=r*(q@up); hz=r*np.linalg.norm(q-(q@up)[:,None]*up,axis=1); hiba=np.minimum(tu,.045*hz+.012)
            maradt=np.ones(len(yy),bool)
            for _ in range(14):
                if maradt.sum()<nmin: break
                h_,b=np.histogram(Y[maradt],bins=np.arange(Y[maradt].min()-.05,Y[maradt].max()+.06,.02)); hs=np.convolve(h_,[.5,1,.5],'same'); j=int(hs.argmax()); y_=b[j]+.01
                if hs[j]<nmin*.5: break
                g=maradt&(np.abs(Y-y_)<hiba*1.2); x=np.unique(xx[g]); 
                if len(x)<nmin*.6: maradt&=np.abs(Y-y_)>.02; continue
                # összefüggő oszlopszakaszok
                for seg in np.split(x,np.nonzero(np.diff(x)>10)[0]+1):
                    if len(seg)<nmin*.6: continue
                    gs=g&(xx>=seg[0])&(xx<=seg[-1]); ym=float(np.median(Y[gs])); xs=np.arange(seg[0],seg[-1]+1); a=2*np.pi*(xs+.5)/W; e=np.stack([np.cos(a),0*a,np.sin(a)],1); e-=(e@up)[:,None]*up; e/=np.linalg.norm(e,axis=1,keepdims=True); hh=s/np.maximum(e@w,.02)
                    def sorok(yv): X=e*hh[:,None]+up*yv; _,v=uv_dir(X); return np.clip(np.round(v*H-.5).astype(int),2,H-3)
                    cand=np.arange(-.035,.036,.007); en=np.array([np.mean(gy[sorok(ym+c),xs]) for c in cand])*np.exp(-.5*(cand/.025)**2); k=int(en.argmax()); cel=ym+cand[k] if en[k]>1.4*np.median(en)+.25 else ym; yc=sorok(cel); n+=1
                    er=np.full(W,-1); er[xx[gs]]=yy[gs]
                    for x_,t in zip(xs,yc):
                        y=er[x_]
                        if y<0 or abs(y-t)>16 or y==t: continue
                        if (t<y)==(sg==1): r_=np.arange(t,y) if sg==1 else np.arange(y+1,t+1); f=siktav(S,i+1,d[r_,x_]); E[r_,x_]=f; lab[r_,x_]=i+1; L[r_,x_]=np.log(f)      # a sík kiterjesztése
                        else:
                            r_=np.arange(y,t) if sg==1 else np.arange(t+1,y+1); src=y-1 if sg==1 else y+1; l=int(lab[src,x_]); f=siktav(S,l,d[r_,x_]) if l else np.full(len(r_),E[src,x_]); f=np.where(np.abs(np.log(f/E[src,x_]))<.5,f,E[src,x_]); E[r_,x_]=f; lab[r_,x_]=l; L[r_,x_]=np.log(f)
                        mozg+=abs(t-y); ossz+=1
                maradt&=~g
    return E,lab,n,mozg/max(1,ossz)
def sarkok(E,lab,S,sav=26):
    """két sík közös éle (fal–mennyezet, fal–padló, falsarok) a síkok valódi metszésvonalára kerül; ami a mennyezeten vagy a padlón túl lenne, az a mennyezet, illetve a padló"""
    H,W=E.shape; d,_=gomb(W,H); n=len(S); D=[None]+[np.minimum(q[1]/np.maximum(d@q[0],.02),200).astype(np.float32) for q in S]; ter=np.bincount(lab.ravel(),minlength=n+1); valt=0; p=40; pol=lambda a:np.hstack([a[:,-p:],a,a[:,:p]])
    for nev,ha in (('mennyezet',1.38),('padló',1.38)):
        C=[i for i in range(1,n+1) if S[i-1][2]==nev and ter[i]>.02*H*W]
        if not C: continue
        i=max(C,key=lambda i:ter[i]) if nev=='padló' else min(C,key=lambda i:S[i-1][1]) if len(C)>1 and S[min(C,key=lambda i:S[i-1][1])-1][1]>.8*S[max(C,key=lambda i:ter[i])-1][1] else max(C,key=lambda i:ter[i])
        m=(lab!=i)&(E>D[i]*1.004)&(E<D[i]*ha); E[m]=D[i][m]; lab[m]=i; valt+=int(m.sum())
    P=pol(lab.astype(np.int32)); par={}
    for a,b in ((P[:,:-1],P[:,1:]),(P[:-1],P[1:])):
        q=(a!=b)&(a>0)&(b>0); u,c=np.unique(np.minimum(a[q],b[q])*1000+np.maximum(a[q],b[q]),return_counts=True)
        for x,y in zip(u,c): par[int(x)]=par.get(int(x),0)+int(y)
    K=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)); no=0
    for x,c in sorted(par.items(),key=lambda q:-q[1]):
        a,b=divmod(x,1000)
        if c<36 or abs(S[a-1][0]@S[b-1][0])>.94: continue
        A=pol((lab==a).astype(np.uint8)); B=pol((lab==b).astype(np.uint8)); hat=(cv2.dilate(A,np.ones((3,3),np.uint8))&cv2.dilate(B,np.ones((3,3),np.uint8))); s1=cv2.dilate(hat,K(sav))[:,p:-p]>0; q=np.log(D[a]/D[b]); A=A[:,p:-p]>0; B=B[:,p:-p]>0; za=s1&A; zb=s1&B; fa=float((q[za]<0).mean()) if za.any() else .5; fb=float((q[zb]>0).mean()) if zb.any() else .5; ug=np.abs(q[hat[:,p:-p]>0])
        if len(ug)==0 or np.median(ug)>.14: continue                          # takarási él, nem közös sarok
        if fa>.62 and fb>.62: r=q<0
        elif fa<.38 and fb<.38: r=q>0
        else: continue
        z=s1&(A|B); ua=z&r&B&(np.abs(q)<.30); ub=z&~r&A&(np.abs(q)<.30)
        # csak az a folt kerül át, amelyik a régi határ és a metszésvonal között van – ami a vizsgált sáv szélén nagy ugrással végződne, az marad
        f=pol((ua|ub).astype(np.uint8)); nc,cc,st,_=cv2.connectedComponentsWithStats(f,connectivity=4); cc=cc[:,p:-p]; ku=cv2.erode(pol(s1.astype(np.uint8)),np.ones((3,3),np.uint8))[:,p:-p]==0; rossz=np.bincount(cc[(cc>0)&ku&(np.abs(q)>.045)],minlength=nc)>3; rossz[0]=False; ny=rossz[cc]; ua&=~ny; ub&=~ny; E[ua]=D[a][ua]; lab[ua]=a; E[ub]=D[b][ub]; lab[ub]=b; valt+=int(ua.sum()+ub.sum()); no+=1
    return E,lab,no,valt
def egyenes(k,G,ki=None,be='melys'):
    z=dict(np.load(f'siklab/{k}.npz')); lab=z['lab'].astype(np.uint8).copy(); E=np.load(f'{be}/{k}.npy').astype(np.float32).copy(); S=[(z['w'][i].astype(np.float32),float(z['s'][i]),str(z['nev'][i]),0,0) for i in range(len(z['s']))]; g=kep_fel(k); R=G[k]['R']
    E,lab,n0,m0=sarkok(E,lab,S); E,lab,n1,m1=fuggo(E,lab,S,R,g[0]); E,lab,n2,m2=vizszintes(E,lab,S,R,g[1]); E,lab,n3,m3=fuggo(E,lab,S,R,g[0]); E,lab,_,_=sarkok(E,lab,S,12); z['lab']=lab; return E,z,(n0,m0,n1,round(m1,1),n2,round(m2,1),n3,round(m3,1))
if __name__=='__main__':
    G=pickle.load(open('helyek3.pkl','rb')); K=sys.argv[1:] or [f[:-4] for f in sorted(os.listdir('siklab')) if f.endswith('.npz')]; os.makedirs('melye',exist_ok=True); os.makedirs('siklabe',exist_ok=True)
    for k in K: t=time.time(); E,z,r=egyenes(k,G); np.save(f'melye/{k}.npy',E); np.savez_compressed(f'siklabe/{k}.npz',**z); print(k,'sarkok %d (%d képpont), függőleges élek %d (átlagos igazítás %s képpont), vízszintes %d (%s), 2. kör %d (%s)'%r,'%.1f s'%(time.time()-t),flush=True)
