# fotók kiterítése egy síkra, 10 cm-es ráccsal: siklap.py ki x|y|z érték a0 a1 b0 b1 px/m hely[,hely…]   (x síknál a=z, b=magasság; z síknál a=x, b=magasság; y síknál a=x, b=z)
import sys; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'; ki,s=sys.argv[1:3]; e,a0,a1,b0,b1,m=map(float,sys.argv[3:9]); L=[]
for k in sys.argv[9].split(','):
    nev=k.split('-')[0]; ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; i=ids.index(k); r,t=R[i],p[i]-np.array([0,ym,0]); W,H2=int((a1-a0)*m),int((b1-b0)*m); a,b=np.meshgrid(a0+(np.arange(W)+.5)/m,(b1-(np.arange(H2)+.5)/m) if s!='y' else (b0+(np.arange(H2)+.5)/m)); c=np.full_like(a,e)
    P=np.stack([c,b,a] if s=='x' else [a,b,c] if s=='z' else [a,c,b],-1); d=(P-t)@r; n=np.linalg.norm(d,axis=-1); im=cv2.imread(IMG+k+'-8k.jpg'); o=cv2.remap(im,(np.arctan2(d[...,2],d[...,0])/2/np.pi%1*8192-.5).astype(np.float32),(np.arccos(d[...,1]/n)/np.pi*4096-.5).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_WRAP)
    for q in np.arange(np.ceil(a0*10-1e-6),a1*10+1e-6): x=int((q/10-a0)*m); cv2.line(o,(x,0),(x,H2),(0,0,255) if q%5==0 else (90,200,255),1); cv2.putText(o,'%.1f'%(q/10),(x+2,10),0,.34,(0,0,255),1,cv2.LINE_AA)
    for q in np.arange(np.ceil(b0*10-1e-6),b1*10+1e-6): y=int((b1-q/10)*m) if s!='y' else int((q/10-b0)*m); cv2.line(o,(0,y),(W,y),(0,0,255) if q%5==0 else (90,200,255),1); cv2.putText(o,'%.1f'%(q/10),(2,y-2),0,.34,(0,0,255),1,cv2.LINE_AA)
    cv2.putText(o,k,(30,H2-8),0,.5,(255,0,255),1,cv2.LINE_AA); L.append(o); L.append(np.full((H2,6,3),255,np.uint8))
cv2.imwrite(ki,np.hstack(L[:-1]),[1,90]); print(np.hstack(L[:-1]).shape)
