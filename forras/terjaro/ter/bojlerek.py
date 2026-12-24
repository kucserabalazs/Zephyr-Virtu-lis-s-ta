# A fürdőszobai vízmelegítők (Ariston Velis, 506 × 776 × 275 mm) pontos helye: a fekete kezelőlap közepét két fotóról háromszögeli; a lap az előlap közepén, a készülék aljától 9 cm-re van.
#   python3 bojlerek.py   → a makett/berendezes.py bojler(…) soraihoz; ellenőrző kép: /tmp/bojlerek.jpg
import sys; sys.argv=['x']
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
B={'korvett':((-.675,3.28,0),('furdo','eloszoba')),'dingi':((2.65,-3.025,90),('furdo','eloter')),'fregatt':((-3.607,-8.50,0),('furdo','eloszoba')),'kaloz':((2.94,-3.477,90),('furdo','eloter')),'schooner':((-1.884,3.94,0),('furdo','eloter'))}
def nezo(k,R,t,P,m,n=900):
    f=(P-t)/np.linalg.norm(P-t); j=np.cross(f,[0,1,0]); j/=np.linalg.norm(j); u=np.cross(j,f); fo=n*np.linalg.norm(P-t)/m; X,Y=np.meshgrid(np.arange(n)-n/2+.5,n/2-np.arange(n)-.5); d=(f*fo+X[...,None]*j+Y[...,None]*u)@R; l=np.linalg.norm(d,axis=-1); im=cv2.imread(IMG+k+'-8k.jpg')
    o=cv2.remap(im,(np.arctan2(d[...,2],d[...,0])/2/np.pi%1*8192-.5).astype(np.float32),(np.arccos(d[...,1]/l)/np.pi*4096-.5).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_WRAP); return o,(lambda q:(lambda v:v/np.linalg.norm(v))(f*fo+j*(q[0]-n/2+.5)+u*(n/2-.5-q[1]))),(lambda Q:np.array([n/2-.5+fo*((Q-t)@j)/((Q-t)@f),n/2-.5-fo*((Q-t)@u)/((Q-t)@f)]))
def lapkozep(o,vart=None):
    """a fekete, lekerekített sarkú kezelőlap négy oldalából a közepe; vart: nagyjából mekkora (képpont)"""
    g=cv2.GaussianBlur(cv2.cvtColor(o,cv2.COLOR_BGR2GRAY),(0,0),1.5); jo=None; N=len(g)
    for kusz in (50,62,75,88,100,112):
        m=cv2.morphologyEx((g<kusz).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((21,21),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((21,21),np.uint8)); n,cc,st,ce=cv2.connectedComponentsWithStats(m)
        for i in range(1,n):
            x,y,w,h,a=st[i]
            if x<3 or y<3 or x+w>N-3 or y+h>N-3 or not .3<w/h<1.6 or not .6*vart<h<1.5*vart: continue
            c=max(cv2.findContours((cc==i).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=len)[:,0].astype(np.float32); hz=cv2.convexHull(c); q=a/max(cv2.contourArea(hz),1)-.25*abs(np.log(h/vart))-.3*np.hypot(*(ce[i]-N/2))/N
            if jo is None or q>jo[0]: jo=(q,c)
    if jo is None or jo[0]<.72: return None
    c=jo[1]; M=cv2.moments(c[:,None]); k=np.array([M['m10'],M['m01']])/M['m00']; e=[]; d=c-k
    # a négy oldal: a kontúr azon pontjai, amelyek érintője közel függőleges, illetve vízszintes-ferde
    kn=np.roll(c,-9,0)-np.roll(c,9,0); fg=np.abs(kn[:,0])<.28*np.abs(kn[:,1]); 
    for s_ in ((fg&(d[:,0]<0)),(~fg&(d[:,1]<0)),(fg&(d[:,0]>0)),(~fg&(d[:,1]>0))):
        z=c[s_]; 
        if len(z)<20: return None
        a_=0 if fg[s_].any() else 1; b_=1-a_; q1,q2=np.percentile(z[:,b_],[22,78]); z=z[(z[:,b_]>q1)&(z[:,b_]<q2)]; vx,vy,x0,y0=cv2.fitLine(z,cv2.DIST_HUBER,0,.01,.01).ravel(); e.append((np.array([x0,y0]),np.array([vx,vy])))
    mt=lambda a,b:a[0]+a[1]*np.linalg.solve(np.array([a[1],-b[1]]).T,b[0]-a[0])[0]; C=np.array([mt(e[0],e[1]),mt(e[1],e[2]),mt(e[2],e[3]),mt(e[3],e[0])]); return mt((C[0],C[2]-C[0]),(C[1],C[3]-C[1])),C
if __name__=="__main__":
    S=[]
    for nev,((x,z,ir),F) in B.items():
        ids,R,p=lakas(nev)[:3]; ym=pozok(nev)[3]; a=np.radians(ir); P=np.array([x+.28*np.cos(a),1.80+ym,z+.28*np.sin(a)])
        for kor in range(3):
            s=[]; L=[]
            for h in F:
                k=nev+'-'+h; i=ids.index(k); r,t=R[i],np.array(p[i]); m_=1.1 if kor==0 else .5; o,sug,ve=nezo(k,r,t,P,m_); q=lapkozep(o,.135/m_*900)
                if q is not None: s.append((t,sug(q[0]),k)); cv2.polylines(o,[q[1].astype(int)],True,(0,255,0),2); cv2.circle(o,tuple(q[0].astype(int)),5,(0,0,255),-1)
                L.append(o)
            if len(s)<2: print(nev,'nem látszik mindkét fotón',[q[2] for q in s]); break
            M=sum(np.eye(3)-np.outer(d,d) for _,d,_ in s); b=sum((np.eye(3)-np.outer(d,d))@t for t,d,_ in s); P=np.linalg.solve(M,b)
        S+= [cv2.resize(o,(600,600),interpolation=cv2.INTER_AREA) for o in L]
        if len(s)==2: h_=[round(float(np.linalg.norm(np.cross(P-t,d)))*100,1) for t,d,_ in s]; q=(P[0]-x)*np.cos(a)+(P[2]-z)*np.sin(a); print('%-9s kezelőlap közepe x %.3f  z %.3f  y %.3f (padlótól)   a faltól %.3f   sugárhiba cm %s   eddigi közép: %s'%(nev,P[0],P[2],P[1]-ym,q,h_,z if ir==0 else x))
    while len(S)%4: S.append(np.zeros_like(S[0]))
    cv2.imwrite('/tmp/bojlerek.jpg',np.vstack([np.hstack(S[i:i+4]) for i in range(0,len(S),4)]),[1,86])
