# Az állólámpák pontos helye és mérete: a búra (csonkakúp) körvonalát minden fotón egyszerre illeszti a kép éleire.   python3 allolampak.py  → a makett/berendezes.py lampa(…) soraihoz; ellenőrző kép: /tmp/allolampak.jpg
import sys
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
L={'kaloz':((-.45,-.70,1.50,.24,.183,.97),('szoba','konyha','eloter','asztal')),'korvett':((4.4,-1.373,1.465,.231,.184,.97),('nappali','konyha','eloszoba')),'fregatt':((1.476,-12.04,1.43,.243,.16,.97),('nappali','konyha','eloszoba'))}
def korvonalak(q,t,ym):
    """a búra látható körvonalai: két alkotó, a felső perem (teljes kör), az alsó perem felénk eső fele"""
    x,z,H,mag,r,a=q; r1=r*a; v=np.array([t[0]-x,t[2]-z]); D=np.hypot(*v); f=np.arctan2(v[1],v[0]); w=np.arccos(np.clip(r/D,-1,1)); s=np.linspace(0,1,40)[:,None]; o=[]
    for e in (-1,1):
        g=f+e*w; al=np.array([x+r*np.cos(g),ym+H-mag,z+r*np.sin(g)]); fe=np.array([x+r1*np.cos(g),ym+H,z+r1*np.sin(g)]); o.append((al+(fe-al)*s,1.))
    g=f+np.linspace(-w,w,50); o.append((np.stack([x+r*np.cos(g),np.full(50,ym+H-mag),z+r*np.sin(g)],1),1.)); o.append((np.stack([x+r1*np.cos(g),np.full(50,ym+H),z+r1*np.sin(g)],1),1.))
    if t[1]>ym+H+.02: g=f+np.pi+np.linspace(-(np.pi-w),np.pi-w,50); o.append((np.stack([x+r1*np.cos(g),np.full(50,ym+H),z+r1*np.sin(g)],1),.7))
    return o
def elkep(k,sg):
    g=cv2.cvtColor(cv2.imread(IMG+k+'-8k.jpg'),cv2.COLOR_BGR2LAB).astype(np.float32); o=[]
    for s in sg: h=cv2.GaussianBlur(g,(0,0),s*2); h=cv2.resize(h,(4096,2048),interpolation=cv2.INTER_AREA); gx=cv2.Sobel(h,-1,1,0,ksize=3,scale=.125); gy=cv2.Sobel(h,-1,0,1,ksize=3,scale=.125); o.append((gx*s,gy*s))
    return o
def pont(q,F,ym,sz):
    e=0.
    for r,t,K in F:
        gx,gy=K[sz]; n=0.; w_=0.
        for P,su in korvonalak(q,t,ym):
            d=(P-t)@r; d/=np.linalg.norm(d,axis=1)[:,None]; u=np.unwrap(np.arctan2(d[:,2],d[:,0]))/2/np.pi*4096-.5; v=np.arccos(d[:,1])/np.pi*2048-.5; du,dv=np.gradient(u),np.gradient(v); l=np.hypot(du,dv)+1e-6; nx,ny=-dv/l,du/l; m=lambda a:cv2.remap(a,(u%4096).astype(np.float32)[None],v.astype(np.float32)[None],cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)[0]
            G=np.abs(m(gx)*nx[:,None]+m(gy)*ny[:,None]); G=np.sqrt((G*G*[1,2,2]).sum(1)); n+=su*np.minimum(G,6).mean()*l.sum()**.5; w_+=su*l.sum()**.5
        e+=n/max(w_,1e-6)
    return e
if __name__=='__main__':
    S=[]
    for nev,(q0,F) in L.items():
        ids,R,p=lakas(nev)[:3]; ym=pozok(nev)[3]; K=[(R[ids.index(nev+'-'+h)],np.array(p[ids.index(nev+'-'+h)]),elkep(nev+'-'+h,(6.,3.,1.3))) for h in F]; rn=np.random.default_rng(1); q=np.array(q0); q[3:]=(.234,.180,1.)
        for sz,szor,n in ((0,1.,1500),(0,.4,900),(1,.3,1200),(1,.12,900),(2,.08,1200),(2,.03,900)):
            jo=pont(q,K,ym,sz); s=np.array([.10,.10,.05,.01,.01,.01])*szor
            for i in range(n):
                w=q+rn.normal(size=6)*s*rn.choice([.15,.4,1.])*(rn.random(6)<.6); w[3:]=(.234,.180,1.) if nev!='kaloz' else w[3:]; e=pont(w,K,ym,sz)      # mindhárom ugyanaz a lámpa: a méretét a legközelebbről látszó adja
                if e>jo: jo,q=e,w
        print('%-8s lampa(%.3f,%.3f,H=%.3f,r=%.3f,mag=%.3f)  felül/alul %.2f   pont %.2f'%(nev,q[0],q[1],q[2],q[4],q[3],q[5],jo),' fotónként',[round(pont(q,[k],ym,2),2) for k in K],flush=True)
        for h,(r,t,_) in zip(F,K):
            c=np.array([q[0],ym+q[2]-q[3]/2,q[1]]); d=(c-t)@r; d/=np.linalg.norm(d); u,v=np.arctan2(d[2],d[0])/2/np.pi%1*8192,np.arccos(d[1])/np.pi*4096; a=int(np.clip(8192/2/np.pi*.42/np.linalg.norm(c-t),60,900)); x0,y0=int(u-a),int(v-a); im=cv2.imread(IMG+nev+'-'+h+'-8k.jpg'); o=np.ascontiguousarray(im[max(0,y0):y0+2*a][:,np.arange(x0,x0+2*a)%8192])
            for P,_s in korvonalak(q,t,ym):
                d=(P-t)@r; d/=np.linalg.norm(d,axis=1)[:,None]; U=np.arctan2(d[:,2],d[:,0])/2/np.pi*8192; U=(U-u+4096)%8192-4096+a; V=np.arccos(d[:,1])/np.pi*4096-max(0,y0); cv2.polylines(o,[np.stack([U,V],1).astype(int)],False,(0,0,255),max(1,a//250),cv2.LINE_AA)
            o=cv2.resize(o,(520,520),interpolation=cv2.INTER_AREA); cv2.putText(o,nev+'-'+h,(6,20),0,.6,(255,0,255),2); S.append(o)
    while len(S)%5: S.append(np.zeros_like(S[0]))
    cv2.imwrite('/tmp/allolampak.jpg',np.vstack([np.hstack(S[i:i+5]) for i in range(0,len(S),5)]),[1,88])
