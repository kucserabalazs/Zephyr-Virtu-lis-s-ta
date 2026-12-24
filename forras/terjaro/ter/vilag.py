# egyetlen közös tér: a ház (földszint, lépcső, emelet), a Korvett és a Schooner az új ajtófotókon át pontosan összekapcsolva; a kinti fotóhelyek
# (kapu, udvar, teraszok) távolsága így már mért pontokhoz rögzül. A lakásokon belüli, már ellenőrzött viszonyok nem változnak.
from ba import refine_pair; from kozos import *; import pickle,sys
from scipy.optimize import least_squares
from padlotav import tav
import kozosmo3 as KM
G=pickle.load(open('helyek3-alap.pkl' if os.path.exists('helyek3-alap.pkl') else 'helyek3.pkl','rb')); P=pickle.load(open('uj_helyek.pkl','rb')); E0=pickle.load(open('graf2.pkl','rb')); UJP=pickle.load(open('uj_par.pkl','rb')); HK=1.6
KB,KT,DT,SB,ST='korvett-bejarat','korvett-teraszajto','dingi-terasz','schooner-bejarat','schooner-terasz'
def atv(R,t,g): Rn=R@g['R']; q=dict(g,R=Rn,p=R@g['p']+t); q['psi']=float(np.arctan2(Rn[0,2],Rn[0,0])); return q
def mozg(a,b): R=a['R']@b['R'].T; return R,a['p']-R@b['p']      # b terét a terébe vivő mozgás
W={k:dict(v) for k,v in G.items() if v['resz']==G['fedett-bejaro']['resz']}
W[KB]=P['ház'][KB]; W[DT]=P['ház'][DT]; R,t=mozg(P['ház'][KB],P['korvett'][KB])
for k,v in G.items():
    if v['resz']==G['korvett-eloszoba']['resz']: W[k]=atv(R,t,v)
W[KT]=atv(R,t,P['korvett'][KT])
# a Schooner az épület alakjából: ugyanazok az oldalfalak, a hátsó fala a Dingi hátsó falával közös (28 cm); az egyetlen lakás, amit semmilyen fotó nem köt a ház többi részéhez
import epulet as EP
Rk,tk,ak,_=EP.illeszt('korvett',W); Rd,td,ad,_=EP.illeszt('dingi',W); an=np.radians((ak+ad+90)/2); ax=np.array([np.cos(an+np.pi/2),np.sin(an+np.pi/2)]); bx=np.array([np.cos(an),np.sin(an)])
ossz=lambda g,R,t:np.concatenate(list(EP.sokszog(g,R,t).values())); D_=ossz('dingi',Rd,td); K_=ossz('korvett',Rk,tk); hossz=(D_@ax).max()+.28; ker=((D_@bx).min()+(D_@bx).max())/2+.25*(((D_@bx).min()+(D_@bx).max())/2-((K_@bx).min()+(K_@bx).max())/2)*.6
Rs=np.array([[np.cos(an),-np.sin(an)],[np.sin(an),np.cos(an)]]); S0=np.concatenate([np.array(p) for p in EP.J['schooner']['szoba'].values()]); mag=np.array([(S0[:,0].min()+S0[:,0].max())/2,S0[:,1].min()]); ts=hossz*ax+ker*bx-Rs@mag
SG={k:v for k,v in G.items() if v['resz']==G['schooner-eloter']['resz']}; Rg,tg,ag,eg=EP.illeszt('schooner',SG); y=np.arctan2(*(Rs@Rg.T)[1,[0,0]]) if False else None
M2=Rs@Rg.T; yaw=np.arctan2(M2[1,0],M2[0,0]); R3=np.array([[M2[0,0],0,M2[0,1]],[0,1,0],[M2[1,0],0,M2[1,1]]]); t2=ts-M2@tg; pad=np.median([v['p'][1]-v['h'] for k,v in SG.items() if k!='schooner-halo']); pw=np.median([W[k]['p'][1]-W[k]['h'] for k in ('korvett-eloszoba','fedett-bejaro','dingi-eloter')]); t3=np.array([t2[0],pw-pad,t2[1]])
for k,v in dict(SG,**{SB:P['schooner'][SB]}).items(): W[k]=atv(R3,t3,v)
print('Schooner helye: hossz mentén %.2f–%.2f, bejárata %.2f'%(hossz,hossz+S0[:,1].max()-S0[:,1].min(),W[SB]['p'][[0,2]]@ax)); FIX=set(W)
K=G['kapu']['resz']; U=sorted([k for k,v in G.items() if v['resz']==K]+[ST])
E={}
def fel(p,Rm,t,A,B):
    a=A@Rm.T; ab=(a*B).sum(1);at=a@t;bt=B@t;den=np.maximum(1-ab**2,1e-9); za=(-at+ab*bt)/den; zb=(bt-ab*at)/den; ang=np.degrees(np.arccos(np.clip(ab,-1,1))); g=(ang>1.2)&(za>0)&(zb>0); E[p]=dict(R=Rm,t=t,A=A,B=B,n=len(A),ga=A[g],gb=B[g],za=za[g],zb=zb[g])
KI={('kert','sup'),('kert','schooner-terasz2'),('schooner-terasz','schooner-terasz2')}-{('schooner-terasz','schooner-terasz2')}
for p,e in E0.items():
    if all(k in FIX or k in U for k in p) and any(k in U for k in p) and p not in KI and not any(k.startswith('strand') for k in p): fel(p,e['R'],e['t'],e['A'],e['B'])
for p,(c,s,A,B) in UJP.items():
    if s is None or c<60 or not all(k in FIX or k in U for k in p) or not any(k in U for k in p): continue
    Rm,t,inl,*_=refine_pair(s[0],np.asarray(s[1],float),np.asarray(A,float),np.asarray(B,float)); fel(p,Rm,t,np.asarray(A,float)[inl],np.asarray(B,float)[inl])
for p in [('korvett-nappali','korvett-terasz'),('korvett-konyha','korvett-terasz')]: E.pop(p,None)
# kiindulás: a régi kinti tér léptékét és helyét a D és KT helyhez igazítjuk
k1={k:P['kint'][k] for k in (DT,KT,ST)}; old=dict({k:G[k] for k in U if k in G},**k1); a0,b0=old[DT]['p'],old[KT]['p']; a1,b1=W[DT]['p'],W[KT]['p']; v0,v1=(b0-a0)[[0,2]],(b1-a1)[[0,2]]; sc=np.linalg.norm(v1)/np.linalg.norm(v0); y0=np.arctan2(*(W[DT]['R']@old[DT]['R'].T)[0,[2,0]])
print('régi kinti lépték hibája: ×%.2f'%sc); X0={k:(Ry(y0)@old[k]['R'],a1+sc*(Ry(y0)@(old[k]['p']-a0))) for k in U}
def rot(psi,ax,az): return cv2.Rodrigues(np.array([ax,0.,az]))[0]@Ry(psi)
x=[]
for k in U: Rk,p=X0[k]; psi=np.arctan2(Rk[0,2],Rk[0,0]); q=cv2.Rodrigues(Rk@Ry(psi).T)[0].ravel(); x+=[psi,np.clip(q[0],-.03,.03),np.clip(q[2],-.03,.03),*p,np.log(HK)]
nU=len(x); x=np.array(x+[0.,0.,0.]); SCS={SB}|set(SG); p0=W[SB]['p'].copy(); ix={k:i for i,k in enumerate(U)}; rng=np.random.default_rng(0); th=np.radians(.3); S={p:rng.permutation(e['n'])[:320] for p,e in E.items()}; NEMP={ST,'schooner-terasz2'}
PD={p:[(i,q) for i,q in((0,tav(p[0],e['ga'],e['za'])),(1,tav(p[1],e['gb'],e['zb']))) if q and p[i] not in NEMP] for p,e in E.items()}
import leptek as LP
TV={}
for p in E:
    if p in E0 and not PD[p] and p!=('fedett-bejaro','oldal-bejaro'):
        TV[p]=KM.tavok(p,E0[p]); print('   mélység szerinti táv',p,[(round(float(np.exp(v)*HK),2),round(float(sg),2)) for i,v,sg in TV[p]])
s1=lambda e:np.sign(e)*np.sqrt(2*(np.sqrt(1+np.minimum(e*e,900))-1))
def hely(x,k):
    if k in ix: q=x[ix[k]*7:ix[k]*7+7]; return rot(*q[:3]),q[3:6],np.exp(q[6])
    if k in SCS: q=x[nU:]; Rq=Ry(q[2]); return Rq@W[k]['R'],Rq@(W[k]['p']-p0)+p0+np.array([ax[0]*q[0]+bx[0]*q[1],0,ax[1]*q[0]+bx[1]*q[1]]),W[k]['h']
    return W[k]['R'],W[k]['p'],W[k]['h']
GY={}
def f(x,reszlet=False):
    o=[]
    for (a,b),e in E.items():
        (Ra,pa,ha),(Rb,pb,hb)=hely(x,a),hely(x,b); j=S[(a,b)]; ra=e['A'][j]@Ra.T; rb=e['B'][j]@Rb.T; c=pb-pa; L=np.linalg.norm(c)+1e-6; cr=np.cross(ra,rb); nn=np.linalg.norm(cr,axis=1); w=.35*min(1.6,np.sqrt(320/max(len(j),80)))*GY.get((a,b),1); o.append(s1((cr@(c/L))/np.maximum(nn,.06)/th)*w)
        for i,(me,mad,n) in PD[(a,b)]: o.append(np.array([(np.log(L)-me-np.log((ha,hb)[i]/HK))/(.012+mad+.05/np.sqrt(n))]))
        for i,v,sg in TV.get((a,b),()): o.append(s1(np.array([(np.log(L)-np.log((ha,hb)[i])-v)/(.10+1.5*sg)])))
    o.append(x[nU:]/np.array([.15,.35,np.radians(.8)])*2); X=x[:nU].reshape(-1,7); o.append((X[:,1:3]/np.radians(.8)).ravel()*1.5); o.append((X[:,6]-np.log(HK))/np.array([.3 if k==ST else .06 for k in U])); return np.concatenate(o)
for kor in range(3):
    x=least_squares(f,x,method='trf',x_scale='jac',max_nfev=300).x
print('költség %.0f'%(.5*(f(x)**2).sum()))
for (a,b),e in E.items():
    (Ra,pa,ha),(Rb,pb,hb)=hely(x,a),hely(x,b); ra=e['A']@Ra.T; rb=e['B']@Rb.T; c=pb-pa; L=np.linalg.norm(c); cr=np.cross(ra,rb); ep=np.degrees(np.arcsin(np.clip(np.abs(cr@(c/L))/np.maximum(np.linalg.norm(cr,axis=1),.06),0,1))); Lr=np.linalg.norm(G[a]['p']-G[b]['p']) if a in G and b in G and G[a]['resz']==G[b]['resz'] else np.nan
    print('   %-18s %-18s n=%4d epip %.2f°  L=%5.2f m (volt %5.2f) padló: %s'%(a,b,e['n'],np.median(ep),L,Lr,' '.join('%.2f(%d)'%(np.exp(q[0])*(ha,hb)[i]/HK,q[2]) for i,q in PD[(a,b)])))
print('Schooner finomítás: hossz %+.2f m, kereszt %+.2f m, elfordulás %+.2f°'%(x[nU],x[nU+1],np.degrees(x[nU+2])))
UJW={k:hely(x,k) for k in SCS}
for k,(Rk,p,h) in UJW.items(): W[k]=dict(W[k],R=Rk,p=p.copy(),psi=float(np.arctan2(Rk[0,2],Rk[0,0])))
for k in U: Rk,p,h=hely(x,k); W[k]=dict(R=Rk,p=p.copy(),h=float(h),psi=float(x[ix[k]*7]),tilt=np.degrees(x[ix[k]*7+1:ix[k]*7+3])); print('   ',k,np.round(p,2).tolist(),'h %.2f'%h,'dőlés',W[k]['tilt'].round(2).tolist())
for k in W: W[k]['resz']='W'
for k in U: q=W[k]['p'][[0,2]]; print('   %-18s hossz %.2f kereszt %.2f'%(k,q@ax,q@bx))
print('helyek:',len(W),'szintek (padló y):',{k:round(float(W[k]['p'][1]-W[k]['h']),2) for k in ('fedett-bejaro','korvett-eloszoba','korvett-nappali',KB,KT,DT,'oldal-bejaro','kapu','utca','korvett-terasz','hatso-lepcso','schooner-terasz2',SB,'schooner-eloter','schooner-halo','kert')})
if not os.path.exists('helyek3-alap.pkl'): os.rename('helyek3.pkl','helyek3-alap.pkl')
pickle.dump(W,open('helyek3.pkl','wb')); pickle.dump(E,open('vilag_par.pkl','wb'))
