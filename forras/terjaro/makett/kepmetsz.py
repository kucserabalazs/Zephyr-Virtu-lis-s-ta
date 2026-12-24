# a nezet.py kivágatán kijelölt képpontok helye egy ismert síkon (x|y|z = érték)
from nezet import *
def sugar(nev,k,cel,fov,w,h,px,py):
    ids,R,p,ym,Sz,Aj=pozok(nev); i=ids.index(k); t=np.array(cel,float)+[0,ym,0]; z=t-p[i]; z/=np.linalg.norm(z); x=np.cross(z,[0,1.,0]); x/=np.linalg.norm(x); y=np.cross(x,z); f=w/2/np.tan(np.radians(fov/2)); d=((px-w/2)/f)*x+(-(py-h/2)/f)*y+z; return p[i]-[0,ym,0],d/np.linalg.norm(d)
def metsz(nev,k,cel,fov,px,py,t,X,w=1300,h=760): o,d=sugar(nev,k,cel,fov,w,h,px,py); s=(X-o['xyz'.index(t)])/d['xyz'.index(t)]; return o+d*s
