# pont térbeli helye több nezet.py-képből: harom.py "hely dx dy dz látószög px py" "…" …   (px,py az 1000x750-es képen)
import sys,numpy as np; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from modellmely import *
M=np.zeros((3,3)); b=np.zeros(3); L=[]
for a in sys.argv[1:]:
    k,*v=a.split(); f=np.array([float(q) for q in v[:3]]); lat,px,py=map(float,v[3:6]); nev=k.split('-')[0]; ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; t=p[ids.index(k)]-np.array([0,ym,0]); f/=np.linalg.norm(f); j=np.cross(f,[0,1,0]); j/=np.linalg.norm(j); u=np.cross(j,f); fo=500/np.tan(np.radians(lat/2)); d=f*fo+j*(px-500)+u*(375-py); d/=np.linalg.norm(d); P=np.eye(3)-np.outer(d,d); M+=P; b+=P@t; L.append((t,d))
X=np.linalg.solve(M,b); print('hely',np.round(X,3),'eltérések cm',[round(float(np.linalg.norm(np.cross(X-t,d)))*100,1) for t,d in L])
