# egy hely fotójának kivágata a lakás terében megadott pont felé: python3 nezet.py lakás hely x y z látószög [ki.jpg]
from alap import *
IM='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
def nezet(nev,k,cel,fov=62,w=900,h=640):
    ids,R,p,ym,Sz,Aj=pozok(nev); i=ids.index(k); f_=[IM+k+e for e in ('.webp','.jpg') if os.path.exists(IM+k+e)][0]; im=cv2.imread(f_); t=np.array(cel,float)+[0,ym,0]; z=t-p[i]; z/=np.linalg.norm(z); x=np.cross(z,[0,1.,0]); x/=np.linalg.norm(x); y=np.cross(x,z); f=w/2/np.tan(np.radians(fov/2)); a,b=np.meshgrid(np.arange(w)-w/2+.5,np.arange(h)-h/2+.5); d=(a[...,None]/f)*x+(-b[...,None]/f)*y+z; d/=np.linalg.norm(d,axis=-1,keepdims=True); d=d@R[i]
    v=np.arccos(np.clip(d[...,1],-1,1))/np.pi; u=(np.arctan2(d[...,2],d[...,0])/(2*np.pi))%1; o=cv2.remap(im,(u*im.shape[1]-.5).astype(np.float32),(v*im.shape[0]-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP); return o
if __name__=='__main__':
    a=sys.argv; o=nezet(a[1],a[2],[float(q) for q in a[3:6]],float(a[6]),1300,760); cv2.imwrite(a[7] if len(a)>7 else f'/tmp/nez-{a[1]}.jpg',o,[1,88])
