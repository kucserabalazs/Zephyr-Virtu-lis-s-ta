# a 4096-os képek újraszámolása a (varratjavított) 8192-esekből: így a két felbontás színe és fénye pontosan egyezik
import cv2,glob,os,sys,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
S='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
def lepcso(I):
    I=I.astype(np.float32); H,W=I.shape[:2]; n=W//340; o=[]
    for v in np.linspace(.12,.88,60):
        y=int(v*H); a=I[y-H//200:y+H//200]; l=np.median(a[:,W-n-2:W-2].reshape(-1,3),0); r=np.median(a[:,2:n+2].reshape(-1,3),0); t=np.log((r+4)/(l+4)); o.append(t-t.mean())
    return np.abs(np.array(o)).max(1)
def egy(f):
    k=os.path.basename(f)[:-7]; A=cv2.imread(f); B=cv2.resize(A,(4096,2048),interpolation=cv2.INTER_AREA); R=cv2.imread(S+k+'.jpg')
    e=lepcso(R); u=lepcso(B); m0=os.path.getsize(S+k+'.jpg')
    Image.fromarray(B[...,::-1]).save(S+k+'.jpg',quality=84,subsampling=2,progressive=True,optimize=True)
    return k,float(np.percentile(e,95)),float(np.percentile(u,95)),m0//1024,os.path.getsize(S+k+'.jpg')//1024,float(cv2.PSNR(B,R))
F=sorted(glob.glob(S+'*-8k.jpg'))
with ThreadPoolExecutor(2) as ex:
    for r in ex.map(egy,F): print('%-20s színlépcső 4K %.3f → 8K-ból %.3f  méret %d → %d kB  eltérés a régitől %.1f dB'%r,flush=True)
