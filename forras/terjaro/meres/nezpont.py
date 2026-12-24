# a nezet.py képének (1000x750) egy pontja -> metszés síkkal: nezpont.py hely dx dy dz látószög px py x|y|z érték
import sys,numpy as np; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from modellmely import *
k=sys.argv[1]; f=np.array([float(v) for v in sys.argv[2:5]]); lat,px,py=map(float,sys.argv[5:8]); s=sys.argv[8]; e=float(sys.argv[9])
nev=k.split('-')[0]; ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; t=p[ids.index(k)]-np.array([0,ym,0]); f/=np.linalg.norm(f); j=np.cross(f,[0,1,0]); j/=np.linalg.norm(j); u=np.cross(j,f); fo=500/np.tan(np.radians(lat/2)); d=f*fo+j*(px-500)+u*(375-py); q='xyz'.index(s); a=(e-t[q])/d[q]; print(k,np.round(t+d*a,3),'táv %.2f'%(np.linalg.norm(d*a)))
