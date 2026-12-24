# adott (x,z) függőlegesen mekkora a magasság a képponton: magas.py hely dx dy dz látószög px py x z
import sys,numpy as np; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from modellmely import *
k=sys.argv[1]; f=np.array([float(v) for v in sys.argv[2:5]]); lat,px,py,X,Z_=map(float,sys.argv[5:10])
nev=k.split('-')[0]; ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; t=p[ids.index(k)]-np.array([0,ym,0]); f/=np.linalg.norm(f); j=np.cross(f,[0,1,0]); j/=np.linalg.norm(j); u=np.cross(j,f); fo=500/np.tan(np.radians(lat/2)); d=f*fo+j*(px-500)+u*(375-py); h=np.hypot(X-t[0],Z_-t[2]); print('y=%.3f'%(t[1]+d[1]/np.hypot(d[0],d[2])*h),'irányeltérés %.2f°'%np.degrees(np.arctan2(d[0]*(Z_-t[2])-d[2]*(X-t[0]),d[0]*(X-t[0])+d[2]*(Z_-t[2]))),'kamera',np.round(t,3))
