# A lakás fotóinak helye és a falak, a mennyezet helye EGYÜTT: a szobasarkok és a mennyezet vonalai a fotók éleire, a fotópárok közös pontjai (képek, minták a falon) pedig a
# falak síkjára essenek – így séta közben a két fotó pontosan egymásra vetül.   python3 kotegelo.py [lakás…]   → modellhely.pkl, makett/szobak.py, a falhoz simuló bútoroldalak
import sys; import falpont as FP; from falpont import *; from csempemeres import meretek; from falak import nemel
# ismert összefüggések: közös külső falak (0), illetve a válaszfalak vastagsága (m); (szoba, irány 0:x 1:z, melyik: legkisebb / legnagyobb / a szoba i. sarka), (…), különbség, bizonytalanság
KOT={'korvett':[(('nappali',0,0),('halo',0,'max'),.115,.015),(('nappali',0,3),('furdo',0,'max'),.155,.02),(('halo',1,'min'),('nappali',1,'min'),0.,.02),(('nappali',1,'max'),('furdo',1,'max'),.0,.02)],
 'dingi':[(('szoba',1,4),('furdo',1,'max'),.19,.04),(('szoba',0,'max'),('furdo',0,'max'),.0,.015),(('szoba',1,0),('furdo',1,'min'),.01,.015)],'kaloz':[(('szoba',1,4),('furdo',1,'max'),.09,.03),(('szoba',0,'max'),('furdo',0,'max'),.0,.015),(('szoba',1,0),('furdo',1,'min'),.0,.02)],
 'fregatt':[(('nappali',1,4),('halo',1,'max'),.115,.015),(('nappali',0,3),('furdo',0,'max'),.11,.02),(('nappali',1,'max'),('furdo',1,'max'),.0,.02)],
 'schooner':[(('nappali',1,0),('halo',1,'max'),.115,.015),(('nappali',0,3),('furdo',0,'max'),.12,.02),(('halo',0,'min'),('nappali',0,'min'),0.,.02),(('nappali',1,'max'),('furdo',1,'max'),.0,.02)]}
KOTOTT='kotott' in sys.argv      # a falak és a belmagasság a lemért helyükön maradnak (falak.py), csak a fotók mozdulnak
def furdosorok(nev,ids,S,R,p,ym,par,N0,db):
    """a fürdő falai a fürdőfotóhoz kötve (csempemérés): a méret nem mozdulhat, csak az egész fürdő"""
    i=ids.index(nev+'-furdo'); f,h,t,_=meretek(nev); ki=[]; sor=lambda ix,cel,sz:ki.append((ix,cel,14./sz))
    for (q,m),d in f.items(): v=sorted({P[q] for P in S['furdo']}); c=v[0] if m=='min' else v[-1] if m=='max' else v[1]; o=0 if q==0 else 2; sor({N0+par.index(('furdo',q,c)):1.,6*i+o:-1.},d-(c-p[i][o]),.004)
    sor({6*i+1:1.},ym+h-p[i][1],.008); c_,s_=np.cos(t),np.sin(t); rv=cv2.Rodrigues(R[i]@np.array([[c_,0,-s_],[0,1,0],[s_,0,c_]]).T)[0].ravel()
    for a in range(3): sor({6*i+3+a:1.},-rv[a],np.radians(.2))
    for ix,cel,w in ki: e=np.zeros((1,db)); e[0,list(ix)]=list(ix.values()); yield e,np.array([cel]),np.array([w]),9.
def melyik(S,k): n,q,m=k; v=[P[q] for P in S[n]]; return n,q,(min(v) if m=='min' else max(v) if m=='max' else v[m])
def eltol2(S,sz,ir,ert,d): return {n:([tuple(round(c+(d if q==ir and abs(c-ert)<1e-6 else 0),5) for q,c in enumerate(P)) for P in L] if n==sz else L) for n,L in S.items()}
def lap2(nev,ids,T,C,E):
    ym=pozok(nev)[3]; lat={}; El={}
    for k in ids: Ta,Ea=ajtolapok(nev,k,ym); lat[k]=(np.concatenate([T,Ta]),np.r_[C,np.full(len(Ta),3)]); El[k]=E+Ea
    return lat,El
def egyutt_fal(nev,S,M,H,sav,sg,wb=.35,we=90.,ws=60.):
    """egy lépés; vissza: új falak, belmagasság, helyek"""
    betolt(nev,S,M); ids,R,p,T,C,E,F=lakas(nev); _,R0,p0,ym=pozok0(nev); lat,El=lap2(nev,ids,T,C,E); O=np.arange(-sav,sav+.5,.5); par=sorted({(m,q,c) for m,L in S.items() for P in L for q,c in enumerate(P)}); nf=len(par); SE=elek(S); n=len(ids); N0=6*n; FA=np.array(felek(S,ym,M),float); KIZ={a for a,f in enumerate(FA) if nemel(nev,f,S,ym)}; F2=[np.array(felek(eltol2(S,m,q,c,.002),ym,M),float) for m,q,c in par]+[np.array(felek(S,ym,(M[0]+.002*(a==0),M[1]+.002*(a==1))),float) for a in (0,1)]; sor=[]; hb=[]; he=[]; hs=[]
    for i,k in enumerate(ids):
        g=ELG(k); X,D,ix=sugarak(R[i],p[i],*lat[k]); L=np.log(D)
        for q_,ug in ((elmeres(g,L,R[i],p[i],El[k],True,O,sg),True),(elmeres(g,L,R[i],p[i],[tuple(f) for f in FA],False,O,sg),False)):
            for x,y,nx,ny_,o,h,jo,er,S3,ei,se in q_:
                if not jo or (not ug and (er<1.7 or ei in KIZ)): continue
                a=np.linspace(0,len(x)-1,min(10,len(x))).round().astype(int); Sp=S3[a]; J=np.zeros((len(a),N0+nf+2)); x1,y1,_=vet(Sp,R[i],p[i]); dif=lambda x2,y2,l:(((x2-x1+W_/2)%W_-W_/2)*nx[a]+(y2-y1)*ny_[a])/l
                for q in range(6): d=np.zeros(6); d[q]=.002; r2,t2=mozdit(R[i],p[i],d); x2,y2,_=vet(Sp,r2,t2); J[:,6*i+q]=dif(x2,y2,.002)
                if not ug:
                    for b,e2 in enumerate(F2):
                        if np.abs(e2[ei]-FA[ei]).max()>1e-6: x2,y2,_=vet(e2[ei][0]+(e2[ei][1]-e2[ei][0])*((se[a]+1)/2)[:,None],R[i],p[i]); J[:,N0+b]=dif(x2,y2,.002)
                sor.append((J,o[a],np.full(len(a),(wb if ug else 1.)*np.sqrt(min(h,400)/len(a))*min(1.5,er-1)),1.2)); hb.append((abs(float(np.mean(o))),h,ug))
    for i,j,A,B in parok(ids):
        f=lambda di,dj:epi(*mozdit(R[i],p[i],di),*mozdit(R[j],p[j],dj),A,B); z=np.zeros(6); e0=f(z,z); J=np.zeros((len(A),N0+nf+2))
        for q in range(6): d=z.copy(); d[q]=.0005; J[:,6*i+q]=(f(d,z)-e0)/.0005; J[:,6*j+q]=(f(z,d)-e0)/.0005
        sor.append((J,-e0,np.full(len(A),we*np.sqrt(100/len(A))/3.),.5)); he.append(float(np.median(np.abs(e0))))
    irx=np.array([q for _,q,_ in par])
    for i,j,A,B,ti,ni,ci in sikpontok(ids,R,p,lat):
        fj=lat[ids[i]][1][ti]; z=(ci-(ni*p[i]).sum(1))/((A@R[i].T)*ni).sum(1); P=p[i]+(A@R[i].T)*z[:,None]; w=np.full(len(A),-1)      # melyik fal (vagy mennyezet) síkja
        for m_,A_,B_,wn,l_ in SE:      # a fal, amelynek a szakaszán a pont fekszik
            q=0 if abs(wn[0])>.5 else 1; u=(P[:,[0,2]]-A_)@((B_-A_)/l_); g=(fj==0)&(np.abs(ni[:,0 if q==0 else 2])>.99)&(np.abs((P[:,[0,2]]-A_)@wn)<.004)&(u>-.03)&(u<l_+.03)&(((p[i][[0,2]]-A_)@wn)>0); w[g]=par.index((m_,q,min((c for n_,q_,c in par if n_==m_ and q_==q),key=lambda c:abs(c-A_[q]))))
        for b in (0,1): w[(fj==0)&(np.abs(ni[:,1])>.99)&(np.abs(P[:,1]-ym-M[b])<.004)]=nf+b
        m=(w>=0)|(fj==1)
        if m.sum()<6: continue
        A,B,ni,ci,w=A[m],B[m],ni[m],ci[m],w[m]; f=lambda di,dj,dc:sikhiba(*mozdit(R[i],p[i],di),*mozdit(R[j],p[j],dj),A,B,ni,ci+dc).ravel(); z=np.zeros(6); o=np.zeros(len(A)); e0=f(z,z,o); J=np.zeros((len(e0),N0+nf+2))
        for q in range(6): d=z.copy(); d[q]=.0005; J[:,6*i+q]=(f(d,z,o)-e0)/.0005; J[:,6*j+q]=(f(z,d,o)-e0)/.0005
        el=np.where(w<0,0,np.where(w>=nf,ni[:,1],np.where(irx[np.clip(w,0,nf-1)]==0,ni[:,0],ni[:,2]))); dJ=(f(z,z,el*.0005)-e0)/.0005; r_=np.arange(len(e0)); w2=np.repeat(w,2); g=w2>=0; J[r_[g],N0+w2[g]]=dJ[g]
        sor.append((J,-e0,np.full(len(e0),ws*np.sqrt(100/max(len(A),25))/3.),1.5)); hs.append((float(np.median(np.abs(e0).reshape(-1,2).max(1))),len(A)))
    for a,b_,kul,sz in KOT[nev]: e=np.zeros((1,N0+nf+2)); ka,kb=melyik(S,a),melyik(S,b_); e[0,N0+par.index(ka)]+=1; e[0,N0+par.index(kb)]-=1; sor.append((e,np.array([kul-(ka[2]-kb[2])]),np.array([14./sz]),9.))
    sor+=list(furdosorok(nev,ids,S,R,p,ym,par,N0,N0+nf+2))
    J=np.concatenate([q[0] for q in sor]); J[:,N0:N0+nf+1]*=not KOTOTT; b=np.concatenate([q[1] for q in sor]); w=np.concatenate([q[2] for q in sor]); c=np.concatenate([np.full(len(q[1]),q[3]) for q in sor]); x=np.zeros(N0+nf+2); Pr=np.r_[np.tile(np.r_[1/np.array([.25]*3)**2,1/np.radians([3.]*3)**2],n),np.full(nf,1/.20**2),np.full(2,1/.08**2)]*2.; rog=np.concatenate([np.r_[p[i]-p0[i],cv2.Rodrigues(R[i]@R0[i].T)[0].ravel()] for i in range(n)]+[np.zeros(nf+2)])
    for _ in range(14): e=b-J@x; q=w**2/(1+(e/c)**2); x=np.linalg.solve((J*q[:,None]).T@J+np.diag(Pr),(J*q[:,None]).T@b-Pr*rog)
    x=np.clip(x,-.12,.12); H={**H,**{k:mozdit(R[i],p[i],x[6*i:6*i+6]) for i,k in enumerate(ids)}}; S={m:[tuple(round(float(c+x[N0+par.index((m,q,c))]),4) for q,c in enumerate(P)) for P in L] for m,L in S.items()}; M=tuple(round(float(M[a]+x[N0+nf+a]),4) for a in (0,1)); hb=np.array(hb); at=lambda g:np.average(np.minimum(hb[g,0],8),weights=np.minimum(hb[g,1],400))
    print('  ±%-2d  bútorok élei %.2f  falak élei %.2f  közös pontok %.2f  falra vetítve %.2f képpont (%d pont)  legnagyobb falmozdulás %.1f cm  belmagasság %.3f %.3f'%(sav,at(hb[:,2]==1),at(hb[:,2]==0),np.mean(he),np.average([q[0] for q in hs],weights=[q[1] for q in hs]),sum(q[1] for q in hs),100*np.abs(x[N0:N0+nf]).max(),*M),flush=True); return S,M,H
if __name__=='__main__':
    H=pickle.load(open('modellhely.pkl','rb')); wb=float([a[2:] for a in sys.argv if a.startswith('b=')][0]) if any(a.startswith('b=') for a in sys.argv) else .35
    for nev in [a for a in sys.argv[1:] if a in LAK] or LAK:
        S0={k:[tuple(q) for q in v] for k,v in pozok(nev)[4].items()}; S,M=dict(S0),Z.MENNYEZET[nev]; print(nev)
        for sav,sg in ((16,8.),(16,8.),(14,7.),(12,6.),(12,6.),(9,4.5),(9,4.5),(7,3.2),(7,3.2),(7,3.2))[5*('szuk' in sys.argv):]: S,M,H=egyutt_fal(nev,S,M,H,sav,sg,wb); pickle.dump(H,open('modellhely.pkl','wb'))
        S={n:[tuple(round(float(c),3) for c in P) for P in L] for n,L in S.items()}; falkovet(nev,S0,S); betolt(nev,S,M); sokszogek()
        for n in S: print('   ',n,'régi',S0[n],'\n    ',' '*len(n),'új  ',S[n])
