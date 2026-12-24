# a bejárati ajtó környéke: a számolt mélység ugrásai a fotón. python3 bejk.py ki 'hely w' …
import sys,os; os.chdir('/home/claude/build/ter'); sys.path.insert(0,'.'); sys.path.insert(0,'../makett'); ar=sys.argv[1:]; sys.argv=['x']
from modellmely import *
import ajtok as AJ
Z=AJ.Z
S=[]
for q in ar[1:]:
    k,w=q.split()[:2]; nev=k.split('-')[0]; ids,R,p=lakas(nev)[:3]; ym=pozok(nev)[3]; ir,lo,hi,sik,ol,_=Z.kulso(nev)[0]; i=ids.index(k); r,t=R[i],np.array(p[i]); c=np.array([(lo+hi)/2,ym+1.05,sik]) if ir=='x' else np.array([sik,ym+1.05,(lo+hi)/2]); d=(c-t)@r; d/=np.linalg.norm(d); u=np.arctan2(d[2],d[0])/2/np.pi%1; v=np.arccos(d[1])/np.pi; w=float(w)
    D=np.load(f'melyw/{k}.npy'); L=np.log(D); H,W=L.shape; W2=int(w*W); x0,y0=int(u*W)-W2,int(v*H)-int(W2*1.1); y0=max(0,y0); xs=np.arange(x0,x0+2*W2)%W; h=int(2.2*W2); cc=L[y0:y0+h][:,xs]; e=np.zeros(cc.shape,np.uint8); e[:,1:]|=np.abs(np.diff(cc,axis=1))>.05; e[1:]|=np.abs(np.diff(cc,axis=0))>.05
    im=cv2.imread('/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'+k+'-8k.jpg'); f=im[4*y0:4*(y0+h)][:,(xs[:,None]*4+np.arange(4)).ravel()]; f=cv2.resize(f,(640,int(640*f.shape[0]/f.shape[1])),interpolation=cv2.INTER_AREA); m=cv2.resize(e,(f.shape[1],f.shape[0]),interpolation=cv2.INTER_NEAREST)>0; f[m]=(0,0,255); f=f[:704]; f=cv2.copyMakeBorder(f,0,704-f.shape[0],0,4,cv2.BORDER_CONSTANT); cv2.putText(f,k,(8,20),0,.6,(255,0,255),2); S.append(f)
while len(S)%4: S.append(np.zeros_like(S[0]))
cv2.imwrite(ar[0],np.vstack([np.hstack(S[i:i+4]) for i in range(0,len(S),4)]),[1,86])
