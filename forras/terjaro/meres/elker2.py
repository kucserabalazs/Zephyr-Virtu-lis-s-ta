# több fotó: a modell látható élei (piros), 2048 széles sáv
import sys; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'; ki=sys.argv[1]; S=[]
for k in sys.argv[2:]:
    nev=k.split('-')[0]; ids,R,p,T,C,E,F=lakas(nev); ym=pozok(nev)[3]; i=ids.index(k); r,t=R[i],p[i]; Ta,Ea=ajtolapok(nev,k,ym); T=np.concatenate([T,Ta]); C=np.r_[C,np.full(len(Ta),3)]; out=cv2.resize(cv2.imread(IMG+k+'.jpg'),(2048,1024),interpolation=cv2.INTER_AREA); X,D,ix=sugarak(r,t,T,C)
    for P,Q in E+Ea+F:
        s_=np.linspace(0,1,160)[:,None]; x,y,z=vet(P+(Q-P)*s_,r,t); L=D[np.clip(np.round(y).astype(int),0,1023),np.round(x).astype(int)%2048]
        for a in range(159):
            if abs(x[a+1]-x[a])<60 and z[a]<L[a]*1.035: cv2.line(out,(int(x[a]*16),int(y[a]*16)),(int(x[a+1]*16),int(y[a+1]*16)),(40,40,255),1,cv2.LINE_AA,4)
    S.append(out[250:860])
cv2.imwrite(ki,np.concatenate(S,0),[1,88])
