# Nyitott ajtóban álló fotók közeli felületei (ajtótok, ajtólap, falmélyedés) méterre pontos síkokból.
# A gépi mélységbecslés 20–60 cm-ről nem elég pontos: séta közben hullámosnak látszana az ajtótok. Itt minden közeli felület egyenes sík;
# a méreteket a fotón mért pontok adják (ajtólap 2,00 m, belső nyílás kb. 0,84 m), a végét a kép valódi éleire finomítjuk.
from kozos import *
from scipy.optimize import minimize
import sys
P2=2*np.pi
# u0: a tok síkjára merőleges irány (panoráma x); d: a tok elejének távolsága; t: a nyílás mélysége (tok + falbélés); s1,s2: a nyílás két széle oldalirányban (+ = jobbra, növekvő x);
# yi: a nyílás teteje; S1,S2: a tok külső szélei; yt: a falmélyedés teteje; dn: a mélyedés eleje; h: padló a kamera alatt; mind méterben, a kamerához képest
# lap: ajtólap(ok): (u_a, r_a, u_b, r_b, y_alul, y_felul) – a két függőleges él iránya és távolsága
M={
 'korvett-bejarat':dict(u0=.2685,d=.205,t=.159,s1=-.460,s2=.380,yi=.364,S1=-.55,S2=.4616,yt=.434,dn=-.004,h=1.608,lap=[(.763,.530,1.087,.488,-1.598,.39)]),
 'schooner-bejarat':dict(u0=.7563,d=.311,t=.169,s1=-.520,s2=.320,yi=.4286,S1=-.60,S2=.365,yt=.455,dn=.085,h=1.576,lap=[(.356,.7237,.59,.630,-1.533,.4676)]),
 'fregatt-bejarat':dict(u0=.7465,d=.284,t=.165,s1=-.408,s2=.432,yi=.375,S1=-.470,S2=.52,yt=.408,dn=.070,h=1.628,lap=[(.906,.5208,1.165,.7178,-1.5915,.4086)]),
 'kaloz-bejarat':dict(u0=.2575,d=.209,t=.165,s1=-.381,s2=.459,yi=.385,S1=-.47,S2=.500,yt=.455,dn=.028,h=1.577,lap=[(.83,.7050,1.0755,.4320,-1.600,.3997)]),
 'korvett-teraszajto':dict(u0=.2714,d=.275,t=.158,t2=.102,s1=-.400,s2=.435,yi=.410,S1=-.433,S2=.505,yt=.440,dn=.012,h=1.587,tf=.028,szekreny=.166,yn=.80,dnt=.06,rogzit=1,lap=[(.3076,1.217,.4077,.5757,-1.53,.5217)]),
}
def tengely(m): a=P2*m['u0']; return np.array([np.cos(a),0,np.sin(a)]),np.array([-np.sin(a),0,np.cos(a)])
def elek(m):
    """a modell képen látható élei: (3D pontsor, súly)"""
    n,e=tengely(m); p=lambda s,y,d:n*d+e*s+np.array([0,y,0]); D2=m['d']+m['t']; q=np.linspace(0,1,40)[:,None]; sz=lambda a,b:a*(1-q)+b*q; L=[]
    yb=-m['h']; yi=m.get('belso_fent',m['yi']); D3=m['d']+m.get('t2',m['t'])
    L+=[(sz(p(m['s1'],yb+.25,D2),p(m['s1'],yi-.03,D2)),1.),(sz(p(m['s2'],yb+.25,D3),p(m['s2'],yi-.03,D3)),1.),(sz(p(m['s1']+.05,yi,D2),p(m['s2']-.05,yi,D2)),1.)]
    L+=[(sz(p(m['S2'],yb+.1,m['d']),p(m['S2'],m['yt'],m['d'])),.7),(sz(p(m['S2'],yb+.1,m['dn']),p(m['S2'],m['yt'],m['dn'])),1.),(sz(p(m['S1']+.1,m['yt'],m['d']),p(m['S2'],m['yt'],m['d'])),.7)]
    for (ua,ra,ub,rb,y0,y1) in m['lap']:
        A=np.array([ra*np.cos(P2*ua),0,ra*np.sin(P2*ua)]);B=np.array([rb*np.cos(P2*ub),0,rb*np.sin(P2*ub)]); y=lambda v:np.array([0,v,0]); L+=[(sz(A+y(y0),A+y(y1)),1.),(sz(A+y(y1),B+y(y1)),1.),(sz(B+y(y0+.2),B+y(y1)),.5)]
    return L
def reszek(m,d):
    """melyik képpont a modell melyik felülete (ellenőrzéshez)"""
    global _R; F=felulet(m,d); return np.where(np.isfinite(F),np.argmin(_R,0)+1,0)
def grad(k,s):
    I=cv2.imread(IMG+k+'.jpg'); I=cv2.resize(I,(2048,1024),interpolation=cv2.INTER_AREA); L=cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(np.float32); G=np.zeros((1024,2048),np.float32)
    for c,w in((0,1.),(1,1.5),(2,1.5)):
        x=np.hstack([L[:,-32:,c],L[:,:,c],L[:,:32,c]]); x=cv2.GaussianBlur(x,(0,0),1.2); gx=cv2.Sobel(x,cv2.CV_32F,1,0);gy=cv2.Sobel(x,cv2.CV_32F,0,1); G+=w*np.hypot(gx,gy)[:,32:-32]
    G=np.minimum(G,np.percentile(G,98)); G/=G.mean(); return cv2.GaussianBlur(np.hstack([G[:,-32:],G,G[:,:32]]),(0,0),s)[:,32:-32]
KUL=['u0','d','t','s1','s2','yi','S2','yt','dn']; SKALA=dict(u0=.003,d=.015,t=.015,s1=.02,s2=.02,yi=.015,S2=.02,yt=.015,dn=.02,belso_fent=.02)
def finomit(k,m):
    if m.get('rogzit'): return dict(m)
    kul=KUL+(['belso_fent'] if 'belso_fent' in m else []); x0=np.array([m[q] for q in kul]+[v for l in m['lap'] for v in l]); sk=np.array([SKALA[q] for q in kul]+[v for l in m['lap'] for v in (.003,.02,.003,.02,.02,.02)])
    def be(x): q=dict(m); q.update({a:float(b) for a,b in zip(kul,x)}); r=x[len(kul):]; q['lap']=[tuple(float(v) for v in r[i:i+6]) for i in range(0,len(r),6)]; return q
    for s in (7,3.5,1.8):
        G=grad(k,s)
        def f(z):
            q=be(x0+z*sk); c=0
            for P,w in elek(q):
                u,v=uv_dir(P); c-=w*float(cv2.remap(G,((u*2048-.5)%2047).astype(np.float32)[:,None],(v*1024-.5).astype(np.float32)[:,None],cv2.INTER_LINEAR).mean())
            return c+.012*float((z*z).sum())
        z=np.zeros(len(x0)); r=minimize(f,z,method='Powell',options=dict(maxiter=30,xtol=.01,ftol=1e-4),bounds=[(-2.5,2.5)]*len(z)); print('   él-egyezés',k,'σ',s,'%.2f → %.2f'%(-f(z),-r.fun)); x0=x0+r.x*sk
    return be(x0)
def sugarak(W=2048,H=1024): u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); return dir_uv(u,v)
def allo(d,A,B,y0,y1):
    """álló téglalap A–B alapvonallal: távolság a sugarak mentén"""
    w=B-A; det=d[...,0]*(-w[2])+d[...,2]*w[0]; det=np.where(np.abs(det)<1e-9,1e-9,det); r=(A[0]*(-w[2])+A[2]*w[0])/det; q=(d[...,0]*A[2]-d[...,2]*A[0])/det; y=r*d[...,1]; return np.where((r>0)&(q>=0)&(q<=1)&(y>=y0)&(y<=y1),r,np.inf)
def fekvo(d,y,n,e,d0,d1,s0,s1):
    r=y/np.where(np.abs(d[...,1])<1e-9,1e-9,d[...,1]); X=d*np.where(r>0,r,0)[...,None]; a=X@n; b=X@e; return np.where((r>0)&(a>=d0)&(a<=d1)&(b>=s0)&(b<=s1),r,np.inf)
def felulet(m,d):
    n,e=tengely(m); p=lambda s,D:n*D+e*s; D2=m['d']+m['t']; D3=m['d']+m.get('t2',m['t']); yb=-m['h']-.02; R=[]; yi=m['yi']; yi2=m.get('belso_fent',yi)
    R+=[allo(d,p(m['S1'],m['d']),p(m['s1'],m['d']),yb,m['yt']),allo(d,p(m['s2'],m['d']),p(m['S2'],m['d']),yb,m['yt']),allo(d,p(m['s1'],m['d']),p(m['s2'],m['d']),yi,m['yt'])]      # a tok eleje
    R+=[allo(d,p(m['s1'],m['d']),p(m['s1'],D2),yb,yi2),allo(d,p(m['s2'],m['d']),p(m['s2'],D3),yb,yi2),fekvo(d,yi2,n,e,m['d'],m['d']+m.get('tf',min(m['t'],m.get('t2',9))),m['s1'],m['s2'])]                                # a nyílás oldalai és teteje
    R+=[allo(d,p(m['S2'],m['dn']),p(m['S2'],m['d']),yb,m['yt']),allo(d,p(m['S1'],m['dn']),p(m['S1'],m['d']),yb,m['yt']),fekvo(d,m['yt'],n,e,m.get('szekreny',m['dn']),m['d'],m['S1'],m['S2'])]        # falmélyedés
    if 'yn' in m:       # redőnyszekrény a nyílás fölött, a falmélyedés teteje és oldalai fölötte
        R+=[allo(d,p(m['S1'],m['szekreny']),p(m['S2'],m['szekreny']),m['yt'],m['yn']),fekvo(d,m['yn'],n,e,m.get('dnt',m['dn']),m['szekreny'],m['S1'],m['S2'])]
        R+=[allo(d,p(q,m['dn']),p(q,m['szekreny']),m['yt'],m['yn']) for q in (m['S1'],m['S2'])]
    for (ua,ra,ub,rb,y0,y1) in m['lap']: A=np.array([ra*np.cos(P2*ua),0,ra*np.sin(P2*ua)]);B=np.array([rb*np.cos(P2*ub),0,rb*np.sin(P2*ub)]); R.append(allo(d,A,B,y0,y1))
    global _R; _R=R; return np.min(R,0)
def beilleszt(k,D,m):
    """D: a hely mélysége (1024 × 2048, m) → a közeli felületek a modellből; a modell szélei mellett a mögöttes felület tiszta értéke"""
    d=sugarak(D.shape[1],D.shape[0]); F=felulet(m,d); hit=np.isfinite(F); D=D.astype(np.float32)
    pl=np.where(d[...,1]<-.2,m['h']/np.maximum(-d[...,1],.2),1e3); E=np.where((~hit)&(np.abs(np.log(D/pl))<.13),pl,D).astype(np.float32)          # a padló pontos síkja – a bútorok, korlátok a helyükön maradnak
    p=64; pol=lambda a:np.hstack([a[:,-p:],a,a[:,:p]]); K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25)); hp=pol(hit.astype(np.uint8)); jo=cv2.dilate(hp,K)==0
    _,lab=cv2.distanceTransformWithLabels((~jo).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ert=np.zeros(lab.max()+1,np.float32); ert[lab[jo]]=pol(E)[jo]; X=ert[lab]
    pp=pol(pl.astype(np.float32)); X=np.where((np.abs(np.log(np.maximum(X,.05)/pp))<.5)&(pp<3),pp,X); X=np.where(jo,pol(E),X)[:,p:-p]
    return np.where(hit,F,X).astype(np.float32),hit
def rajz_el(k,m,ki):
    I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(2048,1024),interpolation=cv2.INTER_AREA)
    for P,w in elek(m):
        u,v=uv_dir(P); q=np.stack([u*2048,v*1024],1)
        for a,b in zip(q[:-1],q[1:]):
            if abs(a[0]-b[0])<900: cv2.line(I,tuple(int(z*8) for z in a),tuple(int(z*8) for z in b),(0,0,255),1,cv2.LINE_AA,3)
    cv2.imwrite(ki,I,[1,90])
if __name__=='__main__':
    import json
    F={}
    for k in sys.argv[1:] or M: F[k]=finomit(k,M[k]); print(k,{a:round(b,4) for a,b in F[k].items() if a!='lap'},[tuple(round(c,3) for c in l) for l in F[k]['lap']]); rajz_el(k,F[k],f'/tmp/el-{k}.jpg')
    try: R=json.load(open('ajtomodell.json'))
    except Exception: R={}
    R.update(F); json.dump(R,open('ajtomodell.json','w'),indent=1)
