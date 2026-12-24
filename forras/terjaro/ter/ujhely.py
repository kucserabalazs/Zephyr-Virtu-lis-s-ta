# új fotóhelyek beillesztése a már kész közös térbe: a meglévő helyek nem mozdulnak, az újak helyét és elfordulását a szomszédaikkal közös pontok adják.
# Egy nyitott ajtóban álló új hely két külön csoporthoz is kapcsolódik (kint és bent) – mindkettőben külön helyzetet kap, így mindkét átmenet pontos.
from ba import refine_pair; from kozos import *; import pickle,sys
from scipy.optimize import least_squares
import melykorr as MK; from padlotav import tav
R_=pickle.load(open('uj_par.pkl','rb')); G=pickle.load(open('helyek3.pkl','rb')); HK=1.6
UJ=['korvett-bejarat','korvett-teraszajto','dingi-terasz','schooner-bejarat','schooner-terasz']; ASZTAL={'schooner-terasz'}; SAJAT={'dingi-terasz'}   # ahol a kamera alatt sima, jól mért padló van
def rot(psi,ax,az): return cv2.Rodrigues(np.array([ax,0.,az]))[0]@Ry(psi)
KULON={('hatso-lepcso','schooner-bejarat'),('kapu','korvett-teraszajto'),('dingi-eloter','dingi-terasz'),('korvett-eloszoba','korvett-teraszajto')}   # távoli vagy ajtón át látott párok: csak ellenőrzésre
E={}
for (a,b),(c,s,A,B) in R_.items():
    if s is None or c<60: continue
    Rm,t,inl,pos,neg,za,zb=refine_pair(s[0],np.asarray(s[1],float),np.asarray(A,float),np.asarray(B,float)); ang=np.degrees(np.arccos(np.clip(((A@Rm.T)*B).sum(1),-1,1))); g=inl&(ang>1.5)&(za>0)&(zb>0)
    if inl.sum()<50 or g.sum()<20: print('gyenge',a,b,int(inl.sum()),int(g.sum())); continue
    E[(a,b)]=dict(R=Rm,t=t,A=A[inl],B=B[inl],n=int(inl.sum()),ga=A[g],gb=B[g],za=za[g],zb=zb[g])
D={}
def dep(k,d):
    """kész, helyesbített mélység a meglévő helyeken"""
    if k not in D:
        if k in UJ:   # új hely: a becsült mélység, a kamera alatti padló szerint méterre állítva
            X=np.load(f'mely3/{k}.npy').astype(np.float32); X=cv2.resize(X,(1024,512),interpolation=cv2.INTER_AREA); u,v=np.meshgrid((np.arange(1024)+.5)/1024,(np.arange(512)+.5)/512); d_=dir_uv(u,v); el=np.degrees(np.arcsin(d_[...,1])); m=(el>=-62)&(el<-38); p=(-X*d_[...,1])[m]; h=np.median(p); print('   ',k,'nyers kameramagasság %.2f (szórás %.0f%%)'%(h,100*np.median(np.abs(p/h-1)))); D[k]=np.log(X*HK/h)
        else: D[k]=np.log(np.load(f'melyk/{k}.npy'))
    return MK.minta(D[k],d)
def lepték(a,b,e):
    """az alapvonal hossza méterben a már ismert hely mélységéből (kinti távoli pontok nélkül)"""
    o=[]
    for k,d,z in((a,e['ga'],e['za']),(b,e['gb'],e['zb'])):
        if k in UJ and k not in SAJAT: continue
        ld=dep(k,d); m=ld<np.log(7.); x=(ld-np.log(z))[m]
        if len(x)<15: continue
        me=np.median(x); mad=np.median(np.abs(x-me)); o.append((me,mad,len(x)))
    return o
RESZ={}
for k,v in G.items(): RESZ.setdefault(v['resz'],set()).add(k)
NEV={'biciklik':'kint','dingi-ablak':'ház','korvett-eloszoba':'korvett','schooner-eloter':'schooner'}
def megold(r):
    """r: egy meglévő csoport; a hozzá kapcsolódó új helyek helyzete az ő terében"""
    U=set()
    while True:
        n=len(U)
        for (a,b),e in E.items():
            if (a,b) in KULON: continue
            for x,y in((a,b),(b,a)):
                if x in UJ and x not in U and (y in RESZ[r]): U.add(x)
        if len(U)==n: break
    if not U: return {}
    U=sorted(U); ed=[(p,e) for p,e in E.items() if all(k in U or k in RESZ[r] for k in p) and p not in KULON]; T={}
    # kiindulás: a legerősebb ismert szomszédból
    pose={k:(G[k]['R'],G[k]['p']) for k in RESZ[r]}
    while any(k not in pose for k in U):
        best=None
        for (a,b),e in ed:
            if (a in pose)!=(b in pose) and (best is None or e['n']>best[0]): best=(e['n'],a,b,e)
        _,a,b,e=best; l=lepték(a,b,e); L=float(np.exp(l[0][0])) if l else 2.
        if a in pose: W,p=pose[a]; Wb=W@e['R'].T; pose[b]=(Wb,p-Wb@(e['t']*L))
        else: W,p=pose[b]; pose[a]=(W@e['R'],p+W@(e['t']*L))
    x=[]
    for k in U:
        W,p=pose[k]; psi=np.arctan2(W[0,2],W[0,0]); q=cv2.Rodrigues(W@Ry(psi).T)[0].ravel(); x+=[psi,np.clip(q[0],-.02,.02),np.clip(q[2],-.02,.02),*p,np.log(HK)]
    x=np.array(x); ix={k:i for i,k in enumerate(U)}; rng=np.random.default_rng(0); th=np.radians(.25); PD={p:[(i,q) for i,q in((0,tav(p[0],e['ga'],e['za'])),(1,tav(p[1],e['gb'],e['zb']))) if q and p[i] not in ASZTAL|{'schooner-terasz2'}] for p,e in ed}; LE={p:lepték(*p,e) for p,e in ed}; S={p:rng.permutation(e['n'])[:320] for p,e in ed}
    s1=lambda e:np.sign(e)*np.sqrt(2*(np.sqrt(1+np.minimum(e*e,900))-1))
    def hely(x,k):
        if k in ix: q=x[ix[k]*7:ix[k]*7+7]; return rot(*q[:3]),q[3:6],np.exp(q[6])
        return G[k]['R'],G[k]['p'],G[k]['h']
    def f(x):
        o=[]
        for (a,b),e in ed:
            (Ra,pa,ha),(Rb,pb,hb)=hely(x,a),hely(x,b); j=S[(a,b)]; ra=e['A'][j]@Ra.T; rb=e['B'][j]@Rb.T; c=pb-pa; L=np.linalg.norm(c)+1e-6; cr=np.cross(ra,rb); nn=np.linalg.norm(cr,axis=1); o.append(s1((cr@(c/L))/np.maximum(nn,.06)/th)*.35*min(1.6,np.sqrt(320/max(len(j),80))))
            for i,(me,mad,n) in PD[(a,b)]: o.append(np.array([(np.log(L)-me-np.log((ha,hb)[i]/HK))/(.012+mad+.05/np.sqrt(n))]))
            if not PD[(a,b)]:
                for me,mad,n in LE[(a,b)]: o.append(s1(np.array([(np.log(L)-me)/(.03+.7*mad)])))
        X=x.reshape(-1,7); o.append((X[:,1:3]/np.radians(.6)).ravel()*1.5)
        for k in U:
            if k in ASZTAL: o.append(np.array([(X[ix[k],6]-np.log(1.82))/.3])); continue
            o.append(np.array([(X[ix[k],6]-np.log(HK))/.035]))
            szomsz=[y for (a,b),e in ed for z,y in((a,b),(b,a)) if z==k and y in G]
            for y in szomsz: o.append(np.array([((X[ix[k],4]-np.exp(X[ix[k],6]))-(G[y]['p'][1]-G[y]['h']))/.06]))
        return np.concatenate(o)
    sol=least_squares(f,x,method='trf',x_scale='jac',max_nfev=200); x=sol.x; print('==',NEV.get(r,r),'csoport, új helyek:',U,'költség %.0f'%sol.cost)
    for (a,b),e in ed:
        (Ra,pa,ha),(Rb,pb,hb)=hely(x,a),hely(x,b); ra=e['A']@Ra.T; rb=e['B']@Rb.T; c=pb-pa; L=np.linalg.norm(c); cr=np.cross(ra,rb); ep=np.degrees(np.arcsin(np.clip(np.abs(cr@(c/L))/np.maximum(np.linalg.norm(cr,axis=1),.06),0,1)))
        print('   %-20s %-20s n=%4d epipoláris %.2f° L=%.2f m | mélység szerint %s %s %s'%(a,b,e['n'],np.median(ep),L,' '.join('%.2f±%.0f%%(%d)'%(np.exp(m),100*s,n) for m,s,n in LE[(a,b)]),'| padló szerint',' '.join('%.2f(%d)'%(np.exp(q[0])*(ha,hb)[i]/HK,q[2]) for i,q in PD[(a,b)])))
    ki={}
    for k in U: Rk,p,h=hely(x,k); ki[k]=dict(R=Rk,p=p.copy(),h=float(h),psi=float(x[ix[k]*7]),tilt=np.degrees(x[ix[k]*7+1:ix[k]*7+3])); print('   ',k,'p',np.round(p,2).tolist(),'h %.2f'%h,'dőlés',ki[k]['tilt'].round(2).tolist())
    return ki
if __name__=='__main__':
    P={NEV[r]:megold(r) for r in RESZ}
    pickle.dump(P,open('uj_helyek.pkl','wb'))
    # hurok: kint → Dingi terasz → ház → Korvett bejárat → Korvett → teraszajtó → kint: mennyit téved összesen
    def T(k,a,b):   # b csoport terét a csoport terébe vivő mozgás a k helyen át
        A,B=P[a][k],P[b][k]; R=A['R']@B['R'].T; return R,A['p']-R@B['p']
    R1,t1=T('dingi-terasz','kint','ház'); R2,t2=T('korvett-bejarat','ház','korvett'); R3,t3=T('korvett-teraszajto','korvett','kint'); R=R1@R2@R3; t=R1@(R2@t3+t2)+t1
    p=P['kint']['korvett-teraszajto']['p']; q=R@p+t; print('hurokzárás: eltérés %.2f m (%s), elfordulás %.2f°'%(np.linalg.norm(q-p),np.round(q-p,2).tolist(),np.degrees(np.linalg.norm(cv2.Rodrigues(R)[0]))))
