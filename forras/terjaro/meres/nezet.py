# síkképernyős (perspektivikus) nézet egy fotóból, a modell éleivel: nezet.py ki hely irány_x irány_y(fel) irány_z látószög [vonal]
import sys; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'; ki,k=sys.argv[1:3]; f=np.array([float(v) for v in sys.argv[3:6]]); lat=float(sys.argv[6]); W,H2=1000,750
nev=k.split('-')[0]; ids,R,p,T,C,E,F=lakas(nev); ym=pozok(nev)[3]; i=ids.index(k); r,t=R[i],p[i]; f/=np.linalg.norm(f); j=np.cross(f,[0,1,0]); j/=np.linalg.norm(j); u_=np.cross(j,f); fo=W/2/np.tan(np.radians(lat/2))
X,Y=np.meshgrid(np.arange(W)-W/2,H2/2-np.arange(H2)); d=(f*fo+X[...,None]*j+Y[...,None]*u_)@r; n=np.linalg.norm(d,axis=-1); im=cv2.imread(IMG+k+'-8k.jpg'); o=cv2.remap(im,(np.arctan2(d[...,2],d[...,0])/2/np.pi%1*8192-.5).astype(np.float32),(np.arccos(d[...,1]/n)/np.pi*4096-.5).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_WRAP)
if 'vonal' in sys.argv:
    Ta,Ea=ajtolapok(nev,k,ym); T2=np.concatenate([T,Ta]); C2=np.r_[C,np.full(len(Ta),3)]; X_,D,ix=sugarak(r,t,T2,C2)
    for P,Q in E+Ea+F:
        s=np.linspace(0,1,200)[:,None]; S=P+(Q-P)*s; x,y,z=vet(S,r,t); L=D[np.clip(np.round(y).astype(int),0,1023),np.round(x).astype(int)%2048]; v=S-t; c=v@f; g=(c>.05)&(z<L*1.035); px=np.where(c>.05,W/2+fo*(v@j)/np.maximum(c,.05),0); py=np.where(c>.05,H2/2-fo*(v@u_)/np.maximum(c,.05),0)
        for a in range(199):
            if g[a] and g[a+1] and abs(px[a])<4000 and abs(py[a])<4000: cv2.line(o,(int(px[a]*16),int(py[a]*16)),(int(px[a+1]*16),int(py[a+1]*16)),(40,40,255),1,cv2.LINE_AA,4)
cv2.imwrite(ki,o,[1,90])
