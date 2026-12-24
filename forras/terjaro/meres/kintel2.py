import sys,os; os.chdir('/home/claude/build/ter'); sys.path.insert(0,'.'); ar=sys.argv[1:]; sys.argv=['x']
import export3 as EX, cv2, numpy as np
S=[]
for k in ar[1:]:
    L=np.log(EX.tile(k)[0]); H,W=L.shape; a,b=int(.2*H),int(.78*H); c=L[a:b]; im=cv2.imread('/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'+k+'.jpg'); f=cv2.resize(im,(1800,900),interpolation=cv2.INTER_AREA)[int(.2*900):int(.78*900)]; e=np.zeros(c.shape,np.uint8); e[:,1:]|=np.abs(np.diff(c,axis=1))>.07; e[1:]|=np.abs(np.diff(c,axis=0))>.07; g=cv2.applyColorMap((np.clip((c-np.log(.6))/(np.log(12)-np.log(.6)),0,1)*255).astype(np.uint8),cv2.COLORMAP_TURBO); g=cv2.resize(g,(1800,f.shape[0]),interpolation=cv2.INTER_NEAREST); f=f.copy(); f[cv2.resize(e,(1800,f.shape[0]),interpolation=cv2.INTER_NEAREST)>0]=(0,0,255); cv2.putText(f,k,(8,24),0,.8,(255,0,255),2); S+=[f,g]
cv2.imwrite(ar[0],np.vstack(S),[1,82])
