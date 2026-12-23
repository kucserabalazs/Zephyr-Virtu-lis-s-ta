# 3D makett egy lakásról: tiszta falak és padló a mért alaprajzból (szobak.py), bútorok a fotók mélységéből, minden felület a 360°-os fotókból színezve
from keszit import *; import szobak as Z
from shapely.geometry import Polygon,box,Point; from shapely.ops import unary_union; import shapely
VAG=2.30; AJTOM=2.04; KIVAG={}
# szekrények: (x0,x1,z0,z1,magasság) – a dobozon belüli törmelék törlődik, a teteje és az oldala egyszínű lapot kap
# az utolsó adat: merre néz a szekrény eleje
SZEKR={'korvett':[(-.87,1.28,1.10,1.70,2.04,(0,-1))],'dingi':[(-.90,.62,-3.02,-2.43,1.98,(0,1))],'kaloz':[(-.74,.86,-3.46,-2.88,1.98,(0,1))],'fregatt':[(-3.93,-2.24,-10.80,-10.17,2.05,(0,-1))]}
TETO={'schooner':[(-.33,.24,2.46,3.02,1.46,(236,236,234))]}   # csak fedőlap (hűtő teteje)
BELUL=.07
def pozok(nev):
    a=-np.radians(Z.SZOG[nev]); ca,sa=np.cos(a),np.sin(a); Q=np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]]); Sz,Aj,F=Z.terv(nev); ids=list(LAK[nev]); R=[Q@G[k]['R'] for k in ids]; p=[Q@G[k]['p'] for k in ids]; ym=float(np.mean([q[1]-G[k]['h'] for k,q in zip(ids,p) if not k.endswith('furdo')])); i=ids.index(nev+'-furdo'); t=F['tengely']; R[i]=np.array([[np.cos(t),0,-np.sin(t)],[0,1,0],[np.sin(t),0,np.cos(t)]]); p[i]=np.array([F['hely'][0],ym+F['h'],F['hely'][1]]); return ids,np.stack(R),np.stack(p),ym,Sz,Aj
def racs(ids,R,p,lo,hi,s,tau):
    D=np.ascontiguousarray(np.stack([mely_(k) for k in ids])); C=np.ascontiguousarray(np.stack([megb(x) for x in D])); n=np.ceil((hi-lo)/s).astype(int); T=np.zeros((n[2],n[1],n[0]),np.float32); W=np.zeros_like(T); L.fuzio(D,C,len(ids),D.shape[1],D.shape[2],np.ascontiguousarray(R.reshape(-1,9)),np.ascontiguousarray(p),int(n[0]),int(n[1]),int(n[2]),lo.astype(float),s,tau,T,W); return T,W
def elek(Sz):
    """minden szoba minden fala: (szoba, A, B, befelé mutató normális, hossz)"""
    ki=[]
    for nev,P in Sz.items():
        P=np.array(P,float); ter=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))); P=P if ter>0 else P[::-1]
        for i in range(len(P)): A,B=P[i],P[(i+1)%len(P)]; d=B-A; l=np.linalg.norm(d); d/=l; ki.append((nev,A,B,np.array([-d[1],d[0]]),l))
    return ki
def butor(nev,ids,R,p,ym,Sz,Aj,s=.02,cel=52000):
    U=unary_union([Polygon(q) for q in Sz.values()]); x0,z0,x1,z1=U.bounds; lo=np.array([x0-.1,ym-.08,z0-.1]); hi=np.array([x1+.1,ym+VAG+.12,z1+.1]); t0=time.time(); T,W=racs(ids,R,p,lo,hi,s,.075); m=W>.03; v,f,_,_=marching_cubes(np.where(m,T,1.),0.,mask=m); v=v[:,[2,1,0]]*s+lo+s/2; f=f[:,::-1]; f=reszek(v,f,500); v,f=tomorit(v,f); v=simit(v,f,5); print('   háló',len(v),len(f),round(time.time()-t0,1),'s')
    def szur(v,f):
        c=v[f].mean(1); n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); a=np.linalg.norm(n,axis=1); n=n/(a[:,None]+1e-12); y=c[:,1]-ym; jo=(y>.02)&~((y<.055)&(np.abs(n[:,1])>.7)); q=c[:,[0,2]]; be=shapely.contains_xy(unary_union([Polygon(P).buffer(-.03) for P in Sz.values()]),q[:,0],q[:,1]); jo&=be
        for _,A,B,w,l in elek(Sz):
            d=(B-A)/l; s_=(q-A)@w; h=(q-A)@d; kz=(h>-.05)&(h<l+.05)&(s_>-.2); jo&=~(kz&(s_<.085)&(np.abs(n[:,[0,2]]@w)>.55)); jo&=~(kz&(s_<.035))
        for a_,b_,c_,d_ in Aj: jo&=~((q[:,0]>a_-.12)&(q[:,0]<b_+.12)&(q[:,1]>c_-.12)&(q[:,1]<d_+.12))
        for a_,b_,c_,d_,m_,_s in TETO.get(nev,[]): jo&=~((q[:,0]>a_-.03)&(q[:,0]<b_-.05)&(q[:,1]>c_-.03)&(q[:,1]<d_-.05)&(y<m_+.1)); jo&=~((q[:,0]>a_-.06)&(q[:,0]<b_+.02)&(q[:,1]>c_-.06)&(q[:,1]<d_+.02)&(y>m_-.02)&(y<m_+.12))
        for a_,b_,c_,d_,m_,_e in SZEKR.get(nev,[]):
            e_=lambda ert,hat,ir: BELUL if not any(abs((A if abs(w[k_])>.5 else A)[k_]-ert)<.03 and abs(w[k_])>.5 for _,A,B,w,l in elek(Sz) for k_ in [hat]) else -.05
            jo&=~((q[:,0]>a_+e_(a_,0,1))&(q[:,0]<b_-e_(b_,0,1))&(q[:,1]>c_+e_(c_,1,1))&(q[:,1]<d_-e_(d_,1,1)))
            jo&=~((q[:,0]>a_-.12)&(q[:,0]<b_+.12)&(q[:,1]>c_-.12)&(q[:,1]<d_+.12)&(y>m_-.03))
        for a_,b_,c_,d_,e_,g_ in KIVAG.get(nev,[]): jo&=~((q[:,0]>a_)&(q[:,0]<b_)&(q[:,1]>c_)&(q[:,1]<d_)&(y>e_)&(y<g_))
        return f[jo]
    f=szur(v,f); v,f=lathato(v,f,ids,R,p)
    def nagyok(v,f,mina):
        A=sp.coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),)*2); _,l=cg.connected_components(A,directed=False); a=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1)/2; t=np.bincount(l[f[:,0]],weights=a,minlength=l.max()+1); return f[t[l[f[:,0]]]>=mina]
    f=nagyok(v,f,.05); v,f=tomorit(v,f); print('   bútor',len(f)); r=max(0.,1-cel/len(f)); v,f=fast_simplification.simplify(v.astype(np.float32),f.astype(np.int32),target_reduction=r,agg=4); v=v.astype(np.float64); f=nagyok(v,f,.03); v,f=tomorit(v,f); v,f,_=vagas(v,f,ym+VAG); v,f=tomorit(v,f); print('   egyszerűsítve',len(f),round(time.time()-t0,1),'s'); return v,f.astype(np.int32)
def falkep(Q,A,B,w,y0,y1,at=1,r=.0075):
    """egy fal képe belülről nézve; az eltakart rész a fal saját színével pótolva"""
    l=np.linalg.norm(B-A); P0=np.array([B[0],y1,B[1]]); U=np.array([A[0]-B[0],0,A[1]-B[1]]); V_=np.array([0,y0-y1,0]); o,jo=sikkep(Q,P0.astype(float),U.astype(float),V_.astype(float),(w[0],0,w[1]),r,at); return P0,U,V_,potol(o,jo)
def semleges(k):
    """a padlón az ablak kék visszfénye letompítva (a járólap szürkésbézs)"""
    q=cv2.cvtColor(k,cv2.COLOR_RGB2LAB).astype(np.float32); b=q[...,2]-128; a=q[...,1]-128; t=np.clip((2-b)/6,0,1); q[...,1]=128+np.where(a<-1,-1+(a+1)*(1-.75*t),a); q[...,2]=128+np.where(b<-2,-2+(b+2)*.3,b); return cv2.cvtColor(np.clip(q,0,255).astype(np.uint8),cv2.COLOR_LAB2RGB)
def potol(o,jo,szaz=58,szurke=0.):
    k3=np.ones((3,3)); jo=cv2.erode(cv2.morphologyEx(jo,cv2.MORPH_OPEN,np.ones((7,7))),np.ones((5,5)))
    if jo.sum()<60: return None
    im=np.clip(kitolt(o,jo),0,255); m=(jo<.5); s=.25; k=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA).astype(np.uint8); km=cv2.resize(m.astype(np.uint8),(k.shape[1],k.shape[0]),interpolation=cv2.INTER_NEAREST)
    if km.any() and not km.all():
        szin=np.percentile(k[km==0].reshape(-1,3),szaz,axis=0); szin=szin*(1-szurke)+szin.mean()*szurke; k=cv2.inpaint(k,km,5,cv2.INPAINT_TELEA); lagy=cv2.GaussianBlur(k,(0,0),7).astype(np.float32); tv=cv2.distanceTransform(km,cv2.DIST_L2,5); a=np.clip((tv-3)/14,0,1)[...,None]*.85; lagy=lagy*(1-a)+szin*a; k=np.where(km[...,None]>0,cv2.GaussianBlur(lagy,(0,0),3),k).astype(np.uint8)
    t=cv2.GaussianBlur(m.astype(np.float32),(0,0),2.5)[...,None]; t=np.where(m[...,None],1,np.clip(t*2,0,1)*.9*(t>.02)); return np.clip(im*(1-t)+cv2.resize(k,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC)*t,0,255).astype(np.uint8)
def csomagol(L,sz=1800):
    """képek egy lapra (polcos elrendezés)"""
    L=sorted(L,key=lambda q:-q[-1].shape[0]); x=y=4; sor=0; hely=[]
    for q in L:
        h,w=q[-1].shape[:2]
        if x+w+4>sz: x=4; y+=sor+8; sor=0
        hely.append((x,y)); x+=w+8; sor=max(sor,h)
    H=y+sor+4; T=np.zeros((H,sz,3),np.uint8)
    for q,(x,y) in zip(L,hely): h,w=q[-1].shape[:2]; T[y-4:y+h+4,x-4:x+w+4]=cv2.copyMakeBorder(q[-1],4,4,4,4,cv2.BORDER_REPLICATE)
    return L,hely,T
def fedok(V,F,UV,tx,ym,Sz,r=.0075):
    """ágyak, asztalok, pultok vízszintes lapjának lyukai és csorba szélei: a lap felülnézeti képéből, a saját mintájával pótolva"""
    ki=[]; D=50.; h_=V[:,1]-ym; el=lambda q: cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*int(round(q/r))+1,)*2); oszt=lambda M: cv2.connectedComponentsWithStats(M.astype(np.uint8))[:3]
    for nev,P in Sz.items():
        if nev.endswith('furdo'): continue
        P=np.array(P,float); a,b=P.min(0),P.max(0); w,h=int((b[0]-a[0])/r),int((b[1]-a[1])/r); c=V[F].mean(1); k=(c[:,0]>a[0])&(c[:,0]<b[0])&(c[:,2]>a[1])&(c[:,2]<b[1])&(h_[F].max(1)<1.12); m=(D-h_)/D; X=np.stack([(V[:,0]-a[0]-w*r/2)*m,-(V[:,2]-a[1]-h*r/2)*m,h_-D],1).astype(np.float32); o=np.zeros((h,w,3),np.float32); zb=np.full((h,w),1e9,np.float32); f=np.ascontiguousarray(F[k])
        LH.texes(np.ascontiguousarray(X),np.ascontiguousarray(UV.astype(np.float32)),f,len(f),np.ascontiguousarray(tx),tx.shape[0],w,h,D/r,0,o,zb); H=np.where(zb<1e8,D-zb,0).astype(np.float32); C=np.clip(o*255,0,255).astype(np.uint8); S_=C.astype(np.int16); bent=np.zeros((h,w),np.uint8); cv2.fillPoly(bent,[np.round((P-a)/r).astype(np.int32)],1); bent=cv2.erode(bent,el(.02)); fogl=np.zeros((h,w),bool)
        def lapok(M,Z_,sig):
            """M: a meglévő lap, Z_: a lap teljes alakja; ami Z_-ből hiányzik, az pótlást kap"""
            G=lambda x: cv2.GaussianBlur(x,(0,0),sig/r); sima=lambda M: G(np.where(M,H,0).astype(np.float32))/(G(M.astype(np.float32))+1e-4); Hs=sima(M); targy=cv2.dilate(((H>Hs+.035)&(Z_>0)).astype(np.uint8),el(.03))>0; M=M&~targy; Hs=sima(M); Mv=(H>Hs-.07)&(H<Hs+.035)&(H>.2)&~targy; Mr=(H>Hs-.22)&(H<Hs+.035)&(H>.2)&~targy; g5=lambda x: cv2.GaussianBlur(x.astype(np.float32),(0,0),.05/r); Hk=(g5(H*Mr)+.01*Hs)/(g5(Mr)+.01)   # a lapon fekvő tárgyak (törölköző, párna) nem minta
            K_=(Z_>0)&(H<Hs-.09)&(bent>0)&~fogl&(Hs>.2); K_=cv2.morphologyEx(K_.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3))); n_,lb,st=oszt(K_); fogl[K_>0]=True
            for q in range(1,n_):
                if st[q,4]*r*r<.0012: continue
                e=int(.03/r); x0,y0,ww,hh=st[q,:4]; x1,y1=min(w,x0+ww+e),min(h,y0+hh+e); x0,y0=max(0,x0-e),max(0,y0-e); T_=(slice(y0,y1),slice(x0,x1)); kk=(lb[T_]==q).astype(np.uint8); nagy=cv2.dilate(kk,el(.02))&bent[T_]; gy=np.argwhere((cv2.dilate(kk,el(.03))>0)&Mr[T_]); be=np.argwhere(nagy>0); kep=None
                if len(gy)>40:
                    gy=gy[np.linspace(0,len(gy)-1,min(400,len(gy))).astype(int)]; bk=be[np.linspace(0,len(be)-1,min(260,len(be))).astype(int)]; t=int(.9/r); jo=[]
                    for dy in range(-t,t+1,2):
                        for dx in range(-t,t+1,2):
                            u=bk+(y0+dy,x0+dx)
                            if u.min()<0 or u[:,0].max()>=h or u[:,1].max()>=w or Mv[u[:,0],u[:,1]].mean()<.985: continue
                            z=gy+(y0+dy,x0+dx)
                            if z.min()<0 or z[:,0].max()>=h or z[:,1].max()>=w: continue
                            jo.append((float(np.abs(S_[z[:,0],z[:,1]]-S_[gy[:,0]+y0,gy[:,1]+x0]).mean()+.02*np.hypot(dx,dy)),dy,dx))
                    if jo: _,dy,dx=min(jo); yy,xx=np.mgrid[y0:y1,x0:x1]; kep=C[np.clip(yy+dy,0,h-1),np.clip(xx+dx,0,w-1)]; elt=(C[gy[:,0]+y0,gy[:,1]+x0].astype(float)-C[np.clip(gy[:,0]+y0+dy,0,h-1),np.clip(gy[:,1]+x0+dx,0,w-1)]).mean(0); kep=np.clip(kep+np.clip(elt,-25,25),0,255).astype(np.uint8)
                if kep is None: E_=int(.12/r); T2=(slice(max(0,y0-E_),y1+E_),slice(max(0,x0-E_),x1+E_)); kep=cv2.inpaint(C[T2],(~Mv[T2]).astype(np.uint8),5,cv2.INPAINT_TELEA)[y0-T2[0].start:,x0-T2[1].start:][:y1-y0,:x1-x0]
                ki.append(('fedo',nev,(a[0]+x0*r,a[1]+y0*r,r),(nagy,Hk[T_]-.012+ym),np.ascontiguousarray(kep)))
        g=cv2.boxFilter(H,-1,(9,9)); sik=(np.abs(g-H)<.018)
        # ágyak: nagy, folytonos felület – a falakkal párhuzamos, teli téglalapra egészítve
        n2,l2,s2=oszt(cv2.morphologyEx((sik&(H>.24)).astype(np.uint8),cv2.MORPH_OPEN,el(.03)))
        for q in range(1,n2):
            if s2[q,4]*r*r<1.1: continue
            B_=l2==q; ox=B_.sum(0); oy=B_.sum(1); xi=np.where(ox>.5*np.percentile(ox[ox>0],80))[0]; yi=np.where(oy>.5*np.percentile(oy[oy>0],80))[0]; Z_=np.zeros((h,w),np.uint8); Z_[yi[0]:yi[-1]+1,xi[0]:xi[-1]+1]=1; print('   ágy',nev,round((xi[-1]-xi[0])*r,2),'×',round((yi[-1]-yi[0])*r,2),'m'); lapok(B_&(Z_>0),Z_,.16); sik=sik&~(cv2.dilate(Z_,el(.05))>0)
        # asztalok, pultok: egy magasságban lévő lapok, a 24 cm-nél keskenyebb hiányok
        hist=np.bincount((H[sik&(H>.3)]/.02).astype(int),minlength=60).astype(float)*r*r; hist=np.convolve(hist,[.5,1,1,1,.5],'same')
        while hist.max()>=.12:
            i=int(hist.argmax()); h0=float(np.median(H[sik&(np.abs(H-(i+.5)*.02)<.05)])); hist[max(0,i-5):i+6]=0; M=(np.abs(H-h0)<.055)&sik; n_,lb,st=oszt(M); M=np.isin(lb,[q for q in range(1,n_) if st[q,4]*r*r>.02])
            if M.sum()*r*r<.1: continue
            Z_=cv2.copyMakeBorder(M.astype(np.uint8),60,60,60,60,cv2.BORDER_CONSTANT); lapok(M,cv2.morphologyEx(Z_,cv2.MORPH_CLOSE,el(.12))[60:-60,60:-60],.07)
    print('   pótolt lapok',len(ki),'db,',round(sum(q[3][0].sum() for q in ki)*r*r,3),'m2'); return ki
def epulet(Q,ym,Sz,Aj,nev_='',fed=()):
    """falak, padló, ajtónyílások: tiszta síkok"""
    L=[]; y0,y1,ya=ym,ym+VAG,ym+AJTOM
    for nev,P in Sz.items():
        P=np.array(P); a,b=P.min(0),P.max(0); o,jo=sikkep(Q,np.array([a[0],y0,a[1]],float),np.array([b[0]-a[0],0,0],float),np.array([0,0,b[1]-a[1]],float),(0,1,0),.0075,0); L.append(('padlo',nev,a,b,semleges(potol(o,jo,32,.55))))
    for i,q in enumerate(Aj):
        a,b=np.array([q[0],q[2]]),np.array([q[1],q[3]]); o,jo=sikkep(Q,np.array([a[0],y0,a[1]],float),np.array([b[0]-a[0],0,0],float),np.array([0,0,b[1]-a[1]],float),(0,1,0),.0075,0); k=potol(o,jo); L.append(('padlo',('ajto',i),a,b,k if k is not None else np.full((8,8,3),(120,110,100),np.uint8)))
    for nev,A,B,w,l in elek(Sz):
        d=(B-A)/l; ny=[]
        for q in Aj:
            c=np.array([[q[0],q[2]],[q[1],q[3]]]); h=sorted([(c[0]-A)@d,(c[1]-A)@d]); s=sorted([(c[0]-A)@w,(c[1]-A)@w])
            if s[0]<.02 and s[1]>-.02 and h[1]>.05 and h[0]<l-.05 and (s[1]-s[0])<.3: ny.append((max(0,h[0]),min(l,h[1])))
        ny.sort(); x=0.; dar=[]
        for a,b in ny:
            if a-x>.02: dar.append((x,a,y0,y1))
            dar.append((a,b,ya,y1)); x=b
        if l-x>.02: dar.append((x,l,y0,y1))
        for a,b,u,v in dar:
            r=falkep(Q,A+d*a,A+d*b,w,u,v)
            L.append(('fal',nev,(A+d*a,A+d*b,w,u,v),None,r[3] if r[3] is not None else np.full((max(8,int((v-u)/.0075)),max(8,int((b-a)/.0075)),3),(226,222,214),np.uint8)))
    for a,b,c,d,m,e in SZEKR.get(nev_,[]):      # a szekrény eleje síkként is (a tükör így a valódi tükörképet mutatja)
        w=np.array(e,float); z=(c if e[1]<0 else d)-.03*e[1]; A,B=np.array([a,z]),np.array([b,z]); 
        if e[1]<0: A,B=B,A
        d_=(B-A)/np.linalg.norm(B-A)
        if np.dot(np.array([-d_[1],d_[0]]),w)<0: A,B=B,A
        r=falkep(Q,A,B,w,y0,y0+m,1); L.append(('fal','szekreny',(A,B,w,y0,y0+m),None,r[3] if r[3] is not None else np.full((8,8,3),(168,146,124),np.uint8)))
    L,hely,T=csomagol(L+list(fed)); H,S=T.shape[:2]; V=[];F=[];UV=[]
    for q,(x,y) in zip(L,hely):
        h,w=q[-1].shape[:2]; n=len(V)
        if q[0]=='padlo':
            a,b=q[2],q[3]; P=np.array(Sz[q[1]]) if not isinstance(q[1],tuple) else np.array([(a[0],a[1]),(b[0],a[1]),(b[0],b[1]),(a[0],b[1])]); xs=np.unique(P[:,0]);zs=np.unique(P[:,1]); pg=Polygon(P)
            for i in range(len(xs)-1):
                for j in range(len(zs)-1):
                    if not pg.contains(Point((xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2)): continue
                    n=len(V); c=[(xs[i],zs[j]),(xs[i+1],zs[j]),(xs[i+1],zs[j+1]),(xs[i],zs[j+1])]; V+=[(X,y0,Z_) for X,Z_ in c]; UV+=[((x+(X-a[0])/(b[0]-a[0])*w)/S,(y+(Z_-a[1])/(b[1]-a[1])*h)/H) for X,Z_ in c]; F+=[(n,n+2,n+1),(n,n+3,n+2)]
        elif q[0]=='fedo':
            X0,Z0,r=q[2]; mk,hs=q[3]; l=3; idx={}
            def cs(i,j):
                if (i,j) not in idx: ii,jj=min(i*l,h-1),min(j*l,w-1); idx[i,j]=len(V); V.append((X0+min(j*l,w)*r,float(hs[ii,jj]),Z0+min(i*l,h)*r)); UV.append(((x+min(j*l,w))/S,(y+min(i*l,h))/H))
                return idx[i,j]
            for i in range((h+l-1)//l):
                for j in range((w+l-1)//l):
                    if mk[i*l:i*l+l,j*l:j*l+l].mean()>.3: A_,B_,C_,D_=cs(i,j),cs(i,j+1),cs(i+1,j+1),cs(i+1,j); F+=[(A_,C_,B_),(A_,D_,C_)]
        else:
            A,B,nn,u,v=q[2]; V+=[(B[0],v,B[1]),(A[0],v,A[1]),(A[0],u,A[1]),(B[0],u,B[1])]; UV+=[(x/S,y/H),((x+w)/S,y/H),((x+w)/S,(y+h)/H),(x/S,(y+h)/H)]; F+=[(n,n+1,n+2),(n,n+2,n+3)]
    return np.array(V,np.float32),np.array(F,np.int32),np.array(UV,np.float32),T
def teteje(ym,Sz,Aj,kulso=.17):
    """falkoronák + az ajtónyílások bélése, egyszínű"""
    U=unary_union([Polygon(q) for q in Sz.values()]); K=U.buffer(kulso,join_style=2).buffer(.35,join_style=2).buffer(-.35,join_style=2); K=Polygon(K.exterior) if K.geom_type=='Polygon' else unary_union([Polygon(g.exterior) for g in K.geoms]); T=K.difference(U); xs=np.unique(np.round(np.concatenate([np.array(g.exterior.coords)[:,0] for g in (list(T.geoms) if hasattr(T,'geoms') else [T])]+[np.array(q)[:,0] for q in Sz.values()]),4)); zs=np.unique(np.round(np.concatenate([np.array(g.exterior.coords)[:,1] for g in (list(T.geoms) if hasattr(T,'geoms') else [T])]+[np.array(q)[:,1] for q in Sz.values()]),4)); V=[];F=[]; y=ym+VAG
    for j in range(len(zs)-1):
        i=0
        while i<len(xs)-1:
            if xs[i+1]-xs[i]>1e-4 and zs[j+1]-zs[j]>1e-4 and T.contains(Point((xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2)):
                k=i+1
                while k<len(xs)-1 and T.contains(Point((xs[k]+xs[k+1])/2,(zs[j]+zs[j+1])/2)): k+=1
                n=len(V); V+=[(xs[i],y,zs[j]),(xs[k],y,zs[j]),(xs[k],y,zs[j+1]),(xs[i],y,zs[j+1])]; F+=[(n,n+2,n+1),(n,n+3,n+2)]; i=k
            else: i+=1
    n0=len(F); ya=ym+AJTOM; y0=ym+.002
    for a,b,c,d in Aj:
        def lapka(P): n=len(V); V.extend(P); F.extend([(n,n+1,n+2),(n,n+2,n+3)])
        # az ajtónyílás vastagsága a rövidebbik méret
        if b-a<d-c: s=[((a,c),(b,c)),((b,d),(a,d))]
        else: s=[((a,d),(a,c)),((b,c),(b,d))]
        for P,R_ in s: lapka([(P[0],y0,P[1]),(R_[0],y0,R_[1]),(R_[0],ya,R_[1]),(P[0],ya,P[1])])
    return np.array(V,np.float32),np.array(F,np.int32),n0,K
def szekrenyek(nev,ym,Q):
    """a szekrények teteje a front színével"""
    V=[];F=[];C=[]
    for a,b,c,d,m,_e in SZEKR.get(nev,[]):
        n=len(V); y=ym+m; V+=[(a,y,c),(b,y,c),(b,y,d),(a,y,d)]; F+=[(n,n+2,n+1),(n,n+3,n+2)]; C.append((168,146,124))
    for a,b,c,d,m,sz in TETO.get(nev,[]):
        n=len(V); y=ym+m; V+=[(a,y,c),(b,y,c),(b,y,d),(a,y,d)]; F+=[(n,n+2,n+1),(n,n+3,n+2)]; C.append(sz)
    return np.array(V,np.float32).reshape(-1,3),np.array(F,np.int32).reshape(-1,3),C
def keszit(nev):
    t0=time.time(); ids,R,p,ym,Sz,Aj=pozok(nev); v,f=butor(nev,ids,R,p,ym,Sz,Aj); n=normal(v,f); M=dict(v=v,f=f,n=n,ids=ids,R=R,p=p,ym=ym,S=2048); Q=Kepek(M); i=ids.index(nev+'-furdo'); Q.g=np.clip(Q.g,.86,1.2); Q.g[i]=1.06; Q.g=np.ascontiguousarray(Q.g.astype(np.float32)); V,F,UV,tx,N=sut(M,Q); eV,eF,eU,eT=epulet(Q,ym,Sz,Aj,nev,fedok(V,F,UV,tx,ym,Sz)); tV,tF,n0,K=teteje(ym,Sz,Aj); print(nev,'kész',round(time.time()-t0,1),'s; épület textúra',eT.shape); return dict(M=M,butor=(V,F,UV,tx),epulet=(eV,eF,eU,eT),teto=(tV,tF,n0),szekr=szekrenyek(nev,ym,Q),K=K,Sz=Sz,Aj=Aj)
def kep(X,nezet,w=1000,h=760):
    x0,z0,x1,z1=X['K'].bounds; cel=np.array([(x0+x1)/2,X['M']['ym']+.4,(z0+z1)/2]); V,F,UV,tx=X['butor']; eV,eF,eU,eT=X['epulet']; tV,tF,n0=X['teto']; res=[(eV,eF,eU,eT,1),(V,F,UV,tx,1),(tV,tF,None,None,0)]; sV,sF,sC=X['szekr']; res+=[(sV[4*i:4*i+4],np.array([[0,2,1],[0,3,2]],np.int32),np.zeros((4,2),np.float32),np.full((8,8,3),c,np.uint8),0) for i,c in enumerate(sC)]; tav=max(x1-x0,z1-z0)*1.72; return [rajzol(res,cel,tav,a,e,w,h) for a,e in nezet]
if __name__=='__main__':
    for nev in sys.argv[1:]:
        X=keszit(nev); pickle.dump(X,open(f'/home/claude/build/makett/{nev}2.pkl','wb')); k=kep(X,((70,50),(160,50),(250,50),(90,86))); cv2.imwrite(f'/tmp/m-{nev}.jpg',np.vstack([np.hstack(k[:2]),np.hstack(k[2:])]),[1,88])
