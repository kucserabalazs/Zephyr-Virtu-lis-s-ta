# fürdőszobák: a közös pontok egyetlen falon vannak (kétértelmű), ezért az elfordulást és a helyet a szobadoboz rögzíti, a pontok csak finomítanak
import sys; sys.path[:0]=['/home/claude/build/makett','/home/claude/build/ter']
from kozos import *; import pickle
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as Ro
import szobak as Z
EL={'korvett':'korvett-eloszoba','fregatt':'fregatt-eloszoba','schooner':'schooner-eloter','dingi':'dingi-eloter','kaloz':'kaloz-eloter'}
def tukorben(n,B):
    u,v=uv_dir(B); m=TUKOR[n]; return ((u>m[0])&(u<m[1])|(u+1<m[1]))&(v>m[2])&(v<m[3])
TUKOR={'korvett':(.925,1.02,.365,.62),'schooner':(.824,.90,.365,.595),'fregatt':(.185,.29,.375,.64),'dingi':(.864,.915,.395,.61),'kaloz':(.164,.227,.39,.585)}   # a tükörben látott pontok nem valódi helyek
def falpont(n,B):
    """a fürdő fotóján látott irányok falpontjai a szobadobozon (a doboz saját tengelyein), és hogy melyik használható"""
    Sz,_,F=Z.terv(n); P=np.array(Sz['furdo']); c=np.array(F['hely']); th=F['tengely']; ca,sa=np.cos(th),np.sin(th); d=np.stack([ca*B[:,0]-sa*B[:,2],B[:,1],sa*B[:,0]+ca*B[:,2]],1); D=np.full(len(B),1e9); h=np.hypot(d[:,0],d[:,2]); ex,ez=d[:,0]/h,d[:,2]/h
    for i in range(len(P)):
        A,Q=P[i]-c,P[(i+1)%len(P)]-c; w=Q-A; det=-ex*w[1]+ez*w[0]; det=np.where(np.abs(det)<1e-9,1e-9,det); t=(-A[0]*w[1]+A[1]*w[0])/det; q=(ex*A[1]-ez*A[0])/det; jo=(t>0)&(q>=0)&(q<=1)&(t<D); D=np.where(jo,t,D)
    return d*(D/h)[:,None],D/h
def poz(n,G,E,verb=1):
    """a két kamera viszonya: a fürdő falain lévő közös pontok térbeli helye a dobozból ismert, ehhez illesztjük az előtér kameráját (a távolság is ebből adódik)"""
    p=(EL[n],n+'-furdo'); e=E[p]; g=~tukorben(n,e['B']); A,B=e['A'][g],e['B'][g]; a=-np.radians(Z.SZOG[n]); ca,sa=np.cos(a),np.sin(a); Q=np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]]); Ra=Q@G[p[0]]['R']; _,_,F=Z.terv(n); th=F['tengely']
    Rb=np.array([[np.cos(th),0,-np.sin(th)],[0,1,0],[np.sin(th),0,np.cos(th)]]); pa=Q@G[p[0]]['p']; pb=np.array([F['hely'][0],pa[1]+(F['h']-G[p[0]]['h'])*.5,F['hely'][1]]); X,r=falpont(n,B); X=X+0.       # X: a fürdő kamerájához képest, a lakás tengelyein
    # a falon lévő pontok: amelyek a mélységtérképen is a fal távolságában látszanak
    import melykorr as M; Dk=M.mely(p[1]); dk=np.exp(M.minta(Dk,B)); q=dk/r; fal=(np.abs(np.log(q/np.percentile(q,70)))<.10)
    if n=='dingi':      # nyitott ajtó: a fürdő falán csak a törölközőszárító közös a két képen; síkja 8 cm-re van a faltól
        u,v=uv_dir(B); fal=(u>.15)&(u<.243)&(v>.2)&(v<.85); X=X*(1-.08/.52)
    def par(x): return Ro.from_rotvec(x[:3]).as_matrix()@Rb,pb+x[3:]
    def ir(x):      # hol látná az előtér kamerája a fal pontjait
        Rw,q=par(x); W=(X[fal]@Rb)@Rw.T+q; v=(W-pa)@Ra; return v/np.linalg.norm(v,axis=1,keepdims=True)
    def ep(x): Rw,q=par(x); R=Rw.T@Ra; t=Rw.T@(pa-q); c=np.cross(t/np.linalg.norm(t),(A@R.T)); return np.degrees(np.arcsin(np.clip(np.abs((c*B).sum(1))/np.maximum(np.linalg.norm(c,axis=1),.02),0,1)))
    sg=lambda r:np.sqrt(2*(np.sqrt(1+r*r)-1))
    def f(x): return np.r_[sg(np.degrees(np.linalg.norm(ir(x)-A[fal],axis=1))/.5)*np.sqrt(60/max(20,fal.sum())),sg(ep(x)/.4)*np.sqrt(30/len(A)),x[:3]/np.radians([.6,2.,.6]),x[3:]/([.03,.03,.03] if n=='korvett' else [.06,.03,.06])]     # a Korvettnél a közös pontok jó része cső és tükör: ott a tervrajz szerinti hely a mérvadó
    s=least_squares(f,np.zeros(6)); Rw,q=par(s.x); R=Rw.T@Ra; t=Rw.T@(pa-q); h0=np.degrees(np.linalg.norm(ir(np.zeros(6))-A[fal],axis=1)); h1=np.degrees(np.linalg.norm(ir(s.x)-A[fal],axis=1))
    if verb: print(f'{n:9s} falpont {fal.sum()}/{len(A)}: hiba {np.median(h0):.2f}° -> {np.median(h1):.2f}°, epipoláris {np.median(ep(np.zeros(6))):.2f}° -> {np.median(ep(s.x)):.2f}° | elfordulás {np.degrees(s.x[:3]).round(2)} eltolás {s.x[3:].round(3)} | L {np.linalg.norm(t):.2f}')
    return p,R,t,(Q.T@q)
if __name__=='__main__':
    E=pickle.load(open('graf2.pkl','rb')); G=pickle.load(open('helyek3.pkl','rb')); K={}
    for n in EL:
        p,R,t,_=poz(n,G,E); K[p]=(R,t); a,b=p; g=G[b]; g['R']=G[a]['R']@R.T; g['p']=G[a]['p']-g['R']@t; g['psi']=float(np.arctan2(g['R'][0,2],g['R'][0,0])); g['h']=float(Z.terv(n)[2]['h'])     # X_b = R X_a + t
    pickle.dump(K,open('furdopoz.pkl','wb')); pickle.dump(G,open('helyek3.pkl','wb')); print('a fürdők helye a közös hálóban felülírva')
