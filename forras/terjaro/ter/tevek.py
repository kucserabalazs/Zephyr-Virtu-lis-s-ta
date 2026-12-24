# A falikaros tévék pontos helye, iránya, lefelé dőlése: ismert méretű (32 colos, 0,735 × 0,431 m) téglalapot illeszt a fotókra, hogy mind a négy éle a világos fal és a sötét
# keret határán fusson, minden fotón egyszerre.   python3 tevek.py   → a számok a makett/berendezes.py falipolc_tv(…, tv=(…)) soraiba kerülnek; ellenőrző kép: /tmp/tevek.jpg
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'; KEP={}
def nezet_(k,C,m=1.55):
    nev=k.split('-')[0]; ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; i=ids.index(k); r,t=R[i],p[i]-np.array([0,ym,0]); f=C.mean(0)-t; dist=np.linalg.norm(f); f/=dist; j=np.cross(f,[0,1,0]); j/=np.linalg.norm(j); u=np.cross(j,f); W,H=1100,825; fo=W/(2*m*.45/dist)/2
    X,Y=np.meshgrid(np.arange(W)-W/2,H/2-np.arange(H)); d=(f*fo+X[...,None]*j+Y[...,None]*u)@r; n=np.linalg.norm(d,axis=-1); im=KEP.setdefault(k,cv2.imread(IMG+k+'-8k.jpg') if k not in KEP else None)
    o=cv2.remap(im,(np.arctan2(d[...,2],d[...,0])/2/np.pi%1*8192-.5).astype(np.float32),(np.arccos(d[...,1]/n)/np.pi*4096-.5).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_WRAP)
    vet_=lambda P:np.array([W/2+fo*((P-t)@j)/((P-t)@f),H/2-fo*((P-t)@u)/((P-t)@f)]); ir=lambda q:(lambda v:v/np.linalg.norm(v))(f*fo+j*(q[0]-W/2)+u*(H/2-q[1])); return o,vet_,ir,t,dist
W0,H0=.735,.431
def quad(p):
    cx,cy,cz,yaw,pit,rol=p; a,b,c=np.radians([yaw,pit,rol]); U=np.array([-np.sin(a),0,np.cos(a)]); N=np.array([np.cos(a),0,np.sin(a)]); Y=np.array([0,1.,0]); V=Y*np.cos(b)+N*np.sin(b); U2=U*np.cos(c)+V*np.sin(c); V2=V*np.cos(c)-U*np.sin(c); C=np.array([cx,cy,cz]); return np.array([C-U2*W0/2-V2*H0/2,C+U2*W0/2-V2*H0/2,C+U2*W0/2+V2*H0/2,C-U2*W0/2+V2*H0/2])
def kesz(nev,C0,F):
    K=[]
    for h_ in F:
        k=nev+'-'+h_; o,v,ir,t,dist=nezet_(k,C0,2.2); g=cv2.cvtColor(o,cv2.COLOR_BGR2GRAY).astype(np.float32); K.append((k,v,[cv2.GaussianBlur(g,(0,0),s) for s in (6.,3.,1.4)],dist,o))
    return K
def pont(C,K,sz):
    e=[]; 
    for k,v,G,dist,o in K:
        q=np.array([v(P) for P in C]); c=q.mean(0); ar=0.
        d=(7.,4.,2.5)[sz]
        for a in range(4):
            P,Q=q[a],q[(a+1)%4]; l=np.linalg.norm(Q-P)
            if l<8: continue
            u=(Q-P)/l; n=np.array([u[1],-u[0]]); n=n if n@((P+Q)/2-c)>0 else -n; s=np.linspace(.05,.95,40); X=P[None]+(Q-P)[None]*s[:,None]; g=lambda D:cv2.remap(G[sz],(X+n*D)[:,0].astype(np.float32)[None],(X+n*D)[:,1].astype(np.float32)[None],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[0]
            i,o_=g(-d),g(d); ar+=(np.clip(o_-i,-20,70)*np.clip((110-i)/40,0,1)).mean()*min(1,l/90)
        e.append(ar)
    return float(np.sum(e))
def keres(nev,p0,F,it=4):
    rn=np.random.default_rng(1); C0=quad(p0); K=kesz(nev,C0,F); p=np.array(p0,float); jo=pont(quad(p),K,0)
    for sz,szor,n in ((0,1.,2500),(0,.5,1500),(1,.35,1500),(1,.15,1200),(2,.08,1500),(2,.03,1200)):
        jo=pont(quad(p),K,sz); s=np.array([.10,.10,.10,18,12,5])*szor
        for i in range(n):
            q=p+rn.normal(size=6)*s*rn.choice([.15,.4,1.])*(rn.random(6)<.6); e=pont(quad(q),K,sz)-.02*abs(q[5])-.004*abs(q[4])
            if e>jo: jo,p=e,q
    return p,jo,K
if __name__=='__main__':
  T={'korvett':((1.60,2.07,-1.09,-12,8,0),('nappali','konyha')),'kaloz':((1.293,2.07,-2.40,90,5,0),('konyha','szoba','asztal')),'dingi':((1.136,2.04,-1.773,111,10,0),('ablak','ulosarok','konyha')),'fregatt':((-.832,1.983,-12.365,-1,10,0),('nappali','konyha')),'schooner':((-1.735,2.095,1.236,-1,6,0),('nappali','haloajto','nappali2'))}
  lap=[]
  for nev,(p0,F) in T.items():
      p,jo,K=keres(nev,p0,F); C=quad(p); print(nev,'közép',np.round(p[:3],3),'irány %.1f° dőlés %.1f° csavar %.1f°'%tuple(p[3:]),'pont %.0f'%jo,'sarkok',np.round(C,3).tolist())
      for k,v,G,dist,o in K: o=o.copy(); cv2.polylines(o,[np.array([v(P) for P in C]).astype(int)],True,(0,0,255),1,cv2.LINE_AA); c=np.array([v(P) for P in C]).mean(0).astype(int); x0,y0=max(0,min(1100-560,c[0]-280)),max(0,min(825-420,c[1]-210)); z=o[y0:y0+420,x0:x0+560].copy(); cv2.putText(z,k,(8,20),0,.6,(255,0,255),2); lap.append(z)
  while len(lap)%3: lap.append(np.zeros_like(lap[0]))
  cv2.imwrite('/tmp/tevek.jpg',np.vstack([np.hstack(lap[i:i+3]) for i in range(0,len(lap),3)]),[1,88])
