# a 4096-os képek újraszámolása a (varratjavított) 8192-esekből: így a két felbontás színe és fénye pontosan egyezik.   python3 negyk.py [hely…]
import cv2,glob,os,sys,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
S='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
def egy(k):
    A=cv2.imread(S+k+'-8k.jpg'); B=cv2.resize(A,(4096,2048),interpolation=cv2.INTER_AREA); m0=os.path.getsize(S+k+'.jpg') if os.path.exists(S+k+'.jpg') else 0
    Image.fromarray(B[...,::-1]).save(S+k+'.jpg',quality=84,subsampling=2,progressive=True,optimize=True); return k,m0//1024,os.path.getsize(S+k+'.jpg')//1024
if __name__=='__main__':
    with ThreadPoolExecutor(2) as ex:
        for r in ex.map(egy,sys.argv[1:] or [os.path.basename(f)[:-7] for f in sorted(glob.glob(S+'*-8k.jpg'))]): print('%-20s %d → %d kB'%r,flush=True)
