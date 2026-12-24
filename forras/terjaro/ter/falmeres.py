"""Falak helye közvetlenül a fotókból: minden fal–mennyezet (és fal–padló) él mentén, a fal teljes hosszán átlagolva keresi meg az élt a mostani
fal ±sáv környezetében. A hosszú átlag miatt a halvány élek is egyértelműek, a képek, árnyékok, bútorok kiesnek.
   python3 falmeres.py lakás [sáv cm] -> soronként: fal, fotó, eltérés cm (a fal ennyivel arrébb van), erősség"""
import sys; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
import shapely; from shapely.geometry import Polygon, LineString
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'; _K={}
def kep(k):
    if k not in _K:
        if len(_K)>8: _K.clear()
        _K[k]=cv2.cvtColor(cv2.resize(cv2.imread(IMG+k+'-8k.jpg'),(4096,2048),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2LAB).astype(np.float32)
    return _K[k]
def csik(k,r,t,q,w,a0,a1,y,sav,db=240,lep=.005):
    """a síkban (y magasság) fekvő sáv a fal vonala körül: sorok = merőleges eltolás, oszlopok = a fal mentén"""
    s=np.linspace(a0,a1,db); o=np.arange(-sav,sav+lep/2,lep); S,O=np.meshgrid(s,o); P=np.stack([w+O if q==0 else S,np.full(S.shape,y),S if q==0 else w+O],-1)-t; d=P@r; n=np.linalg.norm(d,axis=-1); u=(np.arctan2(d[...,2],d[...,0])/2/np.pi%1*4096-.5).astype(np.float32); v=(np.arccos(d[...,1]/n)/np.pi*2048-.5).astype(np.float32)
    return o,cv2.remap(kep(k),u,v,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP),np.hypot(P[...,0],P[...,2])
def el(o,C,reszek=6,d=3):
    """élek a sávban: a fal menti részekre külön átlagolt, előjeles különbségek összege; vissza: [(eltolás, erősség)]"""
    G=np.zeros(len(o))
    for q in np.array_split(np.arange(C.shape[1]),reszek):
        m=np.median(C[:,q],1); e=np.zeros((len(o),3)); e[d:-d]=m[2*d:]-m[:-2*d]; G+=np.minimum(np.linalg.norm(e,axis=1),12)
    G/=reszek; z=np.median(G)+.4; ki=[]
    for i in range(2,len(G)-2):
        if G[i]>=G[i-2:i+3].max() and G[i]>1.2: a,b,c=G[i-1],G[i],G[i+1]; ki.append((float(o[i]+.5*(a-c)/(a-2*b+c-1e-9)*(o[1]-o[0])),float(G[i]/z),float(G[i])))
    return sorted(ki,key=lambda x:-x[2])[:4]
def szakaszok(Sz):
    """falak: (szoba, irány 0:x 1:z, érték, a0, a1, befelé mutató előjel)"""
    ki=[]
    for m,L in Sz.items():
        A=np.array(L); F=Polygon(L)
        for i in range(len(A)):
            P,Q=A[i],A[(i+1)%len(A)]; q=0 if abs(P[0]-Q[0])<1e-6 else 1; a0,a1=sorted((P[1-q],Q[1-q])); w=P[q]; k=(a0+a1)/2; e=1 if F.contains(shapely.Point(*((w+.01,k) if q==0 else (k,w+.01)))) else -1; ki.append((m,q,float(w),float(a0),float(a1),e))
    return ki
def lathato(F,t,q,w,a0,a1,e,db=60):
    """a fal melyik része látszik a fotó helyéről (a szoba falai között)"""
    s=np.linspace(a0+.02,a1-.02,db); B=F.buffer(.03); return s,np.array([B.contains(LineString([(t[0],t[2]),(w+e*.02,x) if q==0 else (x,w+e*.02)])) for x in s])
def meres(nev,sav=.16,szint=('m','p')):
    """minden fal minden fotón: [(fal sorszáma, fotó, szint, távolság, [(eltolás, erő)…])]"""
    ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; Sz=pozok(nev)[4]; M=Z.MENNYEZET[nev]; F=szakaszok(Sz); ki=[]
    HL={k:min(Sz,key=lambda m:Polygon(Sz[m]).distance(shapely.Point(p[i][0],p[i][2]))) for i,k in enumerate(ids)}
    for j,(m,q,w,a0,a1,e) in enumerate(F):
        for sz in szint:
            y=ym+(M[m=='furdo'] if sz=='m' else 0)
            for i,k in enumerate(ids):
                if HL[k]!=m or k.endswith('-bejarat') or k.endswith('ajto') and HL[k]!=m: continue
                s,l=lathato(Polygon(Sz[m]),p[i],q,w,a0,a1,e); dt=abs(w-(p[i][0] if q==0 else p[i][2]))
                if l.sum()<12 or dt<.25: continue
                b=s[l]; o,C,D=csik(k,R[i],p[i],q,w,b.min(),b.max(),y,sav); L=[(x,f) for x,z_,f in el(o,C)]; ki.append((j,k,sz,dt,L,abs(p[i][1]-y),b.max()-b.min()))
    return F,ki
def megold(nev,ki=True,sav=.16):
    """a falak helye és a belmagasság hibája együtt: az a megoldás, amelyben a legtöbb erős él egybeesik"""
    F,L=meres(nev,sav); sz=lambda m:'furdo' if m=='furdo' else 'szoba'; vg={}; dMs=np.arange(-.05,.0501,.0025); W=np.arange(-sav,sav+.001,.0025)
    for h in ('szoba','furdo'):
        jo=(-1,)
        for dM in dMs:
            ossz=0; hely={}
            for j,(m,q,w,a0,a1,e) in enumerate(F):
                if sz(m)!=h: continue
                S=np.zeros(len(W))
                for jj,k,s_,dt,P,hh,l in L:
                    if jj!=j: continue
                    for x,f in P: x2=x-e*dt*dM/hh if s_=='m' else x-e*.008; S+=(1. if s_=='m' else .25)*min(f,8)*min(1.,l/1.)*np.exp(-(W-x2)**2/2/.007**2)
                b=int(S.argmax()); hely[j]=(float(W[b]),float(S[b])); ossz+=S[b]
            if ossz>jo[0]: jo=(ossz,dM,hely)
        vg[h]=jo
    if ki:
        print(nev,'belmagasság',{h:(round(Z.MENNYEZET[nev][h=='furdo'],3),round(Z.MENNYEZET[nev][h=='furdo']+float(vg[h][1]),3)) for h in vg})
        for j,(m,q,w,a0,a1,e) in enumerate(F): o,s=vg[sz(m)][2][j]; print('   %-8s %s=%8.3f → %8.3f  (%+.1f cm, erő %.1f)   '%(m,'xz'[q],w,w+o,100*o,s),' '.join('%s%s:%s'%(k.split('-',1)[1][:7],'' if s_=='m' else '/p','/'.join('%+.1f(%.0f)'%(100*(x-e*dt*vg[sz(m)][1]/hh if s_=='m' else x-e*.008),f) for x,f in P[:2])) for jj,k,s_,dt,P,hh,l in L if jj==j))
    return F,vg
if __name__=='__main__':
    for n in sys.argv[1:]: megold(n)
