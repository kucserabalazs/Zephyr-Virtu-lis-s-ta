# A séta mélységtérképei a pontosított modellből: fotónként megkeresi az ajtónyílások és a nyitott/csukott ajtólapok pontos szélét, a bútorok éleit a fotóra
# igazítja, majd a fotóból mért mélységgel egyesíti.   python3 modellmelyseg.py [lakás…]   → melyw/<hely>.npy (+ -m.npz: hol a modell a mérvadó)
import sys; import ajtok; from ajtok import *; import export3 as EX
def fulke(ir,x,sik,ym):
    """a fülke oldalai és a tok síkja; x: [lo, hi, magasság, mélység]"""
    lo,hi,h,m=x; P=(lambda s,y,f:(s,y+ym,f)) if ir=='x' else (lambda s,y,f:(f,y+ym,s)); V=(lambda a,b:(a,0.,b)) if ir=='x' else (lambda a,b:(b,0.,a)); f0,f1=sik,sik+m
    return np.array([[P(lo,0,f0),P(lo,0,f1),P(lo,h,f1),P(lo,h,f0)],[P(hi,0,f0),P(hi,0,f1),P(hi,h,f1),P(hi,h,f0)],[P(lo,h,f0),P(hi,h,f0),P(hi,h,f1),P(lo,h,f1)],[P(lo,0,f1),P(hi,0,f1),P(hi,h,f1),P(lo,h,f1)]],float),np.array([V(1.,0),V(-1.,0),(0,-1.,0),V(0,-1.)],float)
def bejaro(nev,k,r,t,ym,De,DP):
    """a bejárati ajtó fülkéje a fotóhoz pontosítva; csukott ajtónál az ajtólap síkja is"""
    ir,lo,hi,sik,ol_,_=Z.kulso(nev)[0]; m=.14; g=[(r,t,ELK(k),De*1.20)]; rn=np.random.default_rng(2); x0=np.array([lo,hi,2.13,m]); f=lambda x,sz:(lambda e:e[0]*min(1,e[1]/150))(ertek(fulke(ir,x,sik,ym),g,sz)); x=kereso(f,x0,[.06,.06,.05,.04],rn); e0,e1=ertek(fulke(ir,x0,sik,ym),g,0),ertek(fulke(ir,x,sik,ym),g,0)
    if not(e1[1]>120 and e1[0]>3.5 and e1[0]>e0[0]*1.03): x=x0
    lo,hi,h,m=x; ny=(lo,hi,sik,sik+m) if ir=='x' else (sik,sik+m,lo,hi); a,b=np.meshgrid(np.linspace(lo+.12,hi-.12,14),np.linspace(ym+.5,ym+1.9,14)); S=np.zeros((196,3)); S[:,0 if ir=='x' else 2]=a.ravel(); S[:,1]=b.ravel(); S[:,2 if ir=='x' else 0]=sik+m; u,v,z=vet(S,r,t); ui,vi=np.round(u).astype(int)%W_,np.clip(np.round(v).astype(int),0,H_-1); d_=(S-t)/z[:,None]; o=2 if ir=='x' else 0; zf=(sik-t[o])/np.where(np.abs(d_[:,o])<.02,.02,d_[:,o]); lat=(zf>0)&(zf<z)&(De[vi,ui]>zf*.96)      # a fal síkjáig szabad a rálátás
    q=float(np.median(np.log(DP[vi,ui]/z)[lat])) if lat.sum()>15 else 9.; zart=abs(q)<.085; L=fulke(ir,x,sik,ym)[0][3:] if zart else np.zeros((0,4,3)); return ny,float(h),L,('bejárat %s %.2f→%.2f'%('csukva' if zart else 'nyitva' if q<9 else 'nem látszik',e0[0],e1[0]))
def egyezes(Q,r,t,De,DP):
    """az ajtólap látható pontjain mennyire esik egybe a fotóból mért mélység a lapéval (0…1)"""
    a,b=np.meshgrid(np.linspace(.08,.92,12),np.linspace(.12,.9,12)); S=Q[0][None]+(Q[1]-Q[0])[None]*a.ravel()[:,None]+(Q[3]-Q[0])[None]*b.ravel()[:,None]; u,v,z=vet(S,r,t); ui,vi=np.round(u).astype(int)%W_,np.clip(np.round(v).astype(int),0,H_-1); lat=De[vi,ui]>z*.97
    return (float((np.abs(np.log(DP[vi,ui]/z))[lat]<.13).mean()) if lat.sum()>12 else .4)*min(1,lat.sum()/30)
def ajtoi(nev,k,r,t,Aj,ym,De,DP):
    """a fotóhoz pontosított nyílások, magasságuk, és az ajtólapok (négyszögek)"""
    g=[(r,t,ELK(k),De*1.10)]; uj=[]; mag=[]; lapok=[]; rn=np.random.default_rng(1); h=k.split('-',1)[1]; ir=[]
    for ai,ny in enumerate(Aj):
        vx=ny[1]-ny[0]>ny[3]-ny[2]; koz=np.array([(ny[0]+ny[1])/2,(ny[2]+ny[3])/2]); tav=np.hypot(*(t[[0,2]]-koz)); ny2=list(ny); m=2.10; x0=[ny[0],ny[1],ny[2],ny[3],2.10,.062] if vx else [ny[2],ny[3],ny[0],ny[1],2.10,.062]; x=np.array(x0)
        if tav<4.6:
            f=lambda y,sz:(lambda e:e[0]*min(1,e[1]/200))(ertek(tok(ny,y,ym),g,sz)); y=kereso(f,x0,[.05,.05,.008,.008,.04,.006],rn); e0,e1=ertek(tok(ny,x0,ym),g,0),ertek(tok(ny,y,ym),g,0)
            if e1[1]>150 and e1[0]>4 and e1[0]>e0[0]*1.05: x=y; m=float(y[4]); ny2=[y[0],y[1],ny[2],ny[3]] if vx else [ny[0],ny[1],y[0],y[1]]; ir.append('nyílás%d %.2f→%.2f'%(ai,e0[0],e1[0]))
        uj.append(tuple(ny2)); mag.append(m); hz,za,nyi,w,szog,mas=AJTOLAP[nev][ai]; a0=mas.get(h,szog); q=0 if vx else 1; lo,hi=(ny[0],ny[1]) if vx else (ny[2],ny[3]); d=(x[0]-x0[0]) if abs(hz[q]-lo)<abs(hz[q]-hi) else (x[1]-x0[1]); hz=(hz[0]+d,hz[1]) if vx else (hz[0],hz[1]+d); w=float(x[1]-x[0])+.02
        if tav>5: continue
        # a lap állása: a nyitott ajtónál végigpróbálja a szögeket; az élek és a mért mélység együtt döntenek (a csukott ajtók a táblázatban vannak)
        zart=a0==0; jel=lambda q:np.array([q,w,m+.005,0,0]); a1=0.
        if not zart:
            sor=[]
            for q in (np.arange(a0-4,a0+5,1.) if h in mas else np.arange(66,136,2.)): Q=lap(hz,za,nyi,jel(q),ym); e1,e0=ertek(Q,g,1),ertek(Q,g,0); sor.append((q,e1[0]/8+e0[0]/12,e1[1],egyezes(Q[0][0],r,t,De,DP)))
            nm=max(q[2] for q in sor); a1=max(sor,key=lambda q:q[1]*min(1,q[2]/(.4*nm+1))+1.1*q[3]+.2*np.exp(-((q[0]-a0)/18)**2))[0]
        f=lambda y,sz:(lambda e:e[0]*min(1,e[1]/80))(ertek(lap(hz,za,nyi,y,ym),g,sz))
        y0=jel(a1); y=kereso(f,y0,[.7 if zart else 2.5,.03,.03,.02,.02],rn,szint=((1,1.,7),(0,.3,7)),bunt=.25); e0,e1=ertek(lap(hz,za,nyi,y0,ym),g,0),ertek(lap(hz,za,nyi,y,ym),g,0)
        if e1[1]<40: continue      # innen nem látszik
        if not(e1[0]>e0[0]*1.03): y=y0
        ir.append('lap%d %.0f° %.2f→%.2f egyezés %.2f'%(ai,y[0],e0[0],e1[0],egyezes(lap(hz,za,nyi,y,ym)[0][0],r,t,De,DP)))
        lapok.append(lap(hz,za,nyi,y,ym,.006 if zart else .02)[0])
    return uj,mag,(np.concatenate(lapok) if lapok else np.zeros((0,4,3))),ir
def ELK(k):
    if k not in ELKEP: g=kep_fel(k); ELKEP[k]=[np.stack([cv2.GaussianBlur(q,(0,0),1.2) for q in g])]+[np.stack([cv2.resize(cv2.GaussianBlur(q,(0,0),sg),(1024,512),interpolation=cv2.INTER_AREA) for q in g]) for sg in (3.,6.)]
    return ELKEP[k]
def modell(nev,k,r,t,Aj,ym,De,DP):
    """a lakás felületei a fotóhoz pontosított ajtókkal"""
    uj,mag,L,ir=ajtoi(nev,k,r,t,Aj,ym,De,DP); ny,h,Lb,ib=bejaro(nev,k,r,t,ym,De,DP); uj.append(ny); mag.append(h); L=np.concatenate([L,Lb,uveglapok(nev,k,ym)]); ir.append(ib); _,_,_,T,C,E,F=lakas(nev,uj,mag); Tl=np.concatenate([L[:,[0,1,2]],L[:,[0,2,3]]]) if len(L) else np.zeros((0,3,3)); El=[(q[i],q[(i+1)%4]) for q in L for i in range(4)]; return np.concatenate([T,Tl]),np.r_[C,np.full(len(Tl),3)],E+El,ir
# az ajtóban, kint álló fotók: melyik falnyíláson át látnak be (a fal iránya, a nyílás két széle kis ráhagyással, a fal síkja, melyik oldalon van a szoba, magasság)
def belato(k):
    ir,lo,hi,sik,ol,h=Z.kulso(k.split('-')[0])[1 if k.endswith('teraszajto') else 0]
    return (ir,lo-.10,hi+.17,sik,ol,h+.03) if k.endswith('teraszajto') else (ir,lo-.03,hi+.03,sik,ol,h+.03)      # a teraszajtó kávája befelé tágul
def belatas(k,r,t,ym,DM):
    """hol lát be a fotó a nyíláson át a lakásba"""
    ir,lo,hi,sik,ol,h=belato(k); o,s_=(2,0) if ir=='x' else (0,2); d=dir_uv(*np.meshgrid((np.arange(W_)+.5)/W_,(np.arange(H_)+.5)/H_))@r.T; zf=(sik-t[o])/np.where(np.abs(d[...,o])<1e-4,1e-4,d[...,o]); m=(zf>0)&(DM>zf+.02)&(d[...,o]*ol>0); P=t+d*zf[...,None]; m&=(P[...,s_]>lo)&(P[...,s_]<hi)&(P[...,1]<ym+h)&(P[...,1]>ym-.05); return m|((t[o]-sik)*ol>0)&(d[...,o]*ol>-.0)
if __name__=='__main__':
    os.makedirs('melyw',exist_ok=True); H=pickle.load(open('modellhely.pkl','rb')); G_=EX.G
    for nev in sys.argv[1:] or LAK:
        ids,R,p,T0,C0,E0,F0=lakas(nev); ym,Sz,Aj=pozok(nev)[3:]; print(nev)
        for k,r,t in zip(ids,R,p):
            DP=EX.melyseg0(k); DP=cv2.resize(DP,(W_,H_),interpolation=cv2.INTER_NEAREST) if DP.shape!=(H_,W_) else DP
            if KINT(k):      # ajtóban álló fotó: a helye is a modellhez igazodik, és csak a nyíláson át belátható rész jön a modellből
                ir_,lo,hi,sik,ol,h=belato(k); ny=(lo,hi,*sorted((sik,sik-ol*.12))) if ir_=='x' else (*sorted((sik,sik-ol*.12)),lo,hi); _,_,_,T1,C1,E1,F1=lakas(nev,list(Aj)+[ny],[2.10]*len(Aj)+[h]); _,De,_=sugarak(r,t,T1,C1); uj,mag,L,ir=ajtoi(nev,k,r,t,Aj,ym,De,DP); L=np.concatenate([L,uveglapok(nev,k,ym)]); _,_,_,T,C,E,F=lakas(nev,uj+[ny],mag+[h]); Tl=np.concatenate([L[:,[0,1,2]],L[:,[0,2,3]]]) if len(L) else np.zeros((0,3,3)); T,C,E=np.concatenate([T,Tl]),np.r_[C,np.full(len(Tl),3)],E+[(q[i],q[(i+1)%4]) for q in L for i in range(4)]
            else: _,De,_=sugarak(r,t,T0,C0); T,C,E,ir=modell(nev,k,r,t,Aj,ym,De,DP)
            DM,f,lap_,sik_=igazit(k,r,t,T,C,E,True)
            if KINT(k):
                Q=uveglapok(nev,k,ym); uv=np.zeros(DM.shape,bool)
                if len(Q): _,Dl,_=sugarak(r,t,np.concatenate([Q[:,[0,1,2]],Q[:,[0,2,3]]]),np.full(2*len(Q),3)); uv=np.abs(Dl-DM)<.012
                f=np.where(belatas(k,r,t,ym,DM)|uv,f,-1).astype(f.dtype)
            D,s=egyesit(DP,DM,f,lap_,sik_,kilatas(nev,r,t,DM)); D=targyak(nev,k,r,t,T,C,DP,D,s)
            np.save(f'melyw/{k}.npy',D); np.savez_compressed(f'melyw/{k}-m.npz',s=s,f=f.astype(np.int8)); print('     a modellből %.0f%%   %s'%(100*np.average(s,weights=np.sin(np.pi*(np.arange(H_)+.5)/H_)[:,None]*np.ones((1,W_))),'  '.join(ir)),flush=True)
    pickle.dump(H,open('modellhely.pkl','wb')); MM={}
    for nev in LAK: ids,_,p,*_e=lakas(nev); ym=pozok(nev)[3]; MM.update({k:(nev,float(t[1]-ym)) for k,t in zip(ids,p) if k in H})
    pickle.dump(MM,open('modellmag.pkl','wb'))
