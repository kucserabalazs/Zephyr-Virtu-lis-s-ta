# teraszok, erkélyek, udvari helyek: a ház falai, a födém és a padló a belső terekre tanított hálózatból (egyenesebb falak), a kert és az utca a kinti hálózatból
from kozos import *
import sys,shutil
os.makedirs('kulso',exist_ok=True)
for k in sys.argv[1:]:
    f0=f'kulso/{k}-mely3.npy'
    if not os.path.exists(f0): shutil.copy(f'mely3/{k}.npy',f0); shutil.copy(f'mely/{k}.npy',f'kulso/{k}-mely.npy')
    a=np.load(f'mely3in/{k}.npy').astype(np.float32); b=np.load(f0).astype(np.float32); H,W=a.shape; g=(a>3.5)&(a<6.5); r=float(np.median(a[g]/b[g]))
    t=np.clip((np.log(a)-np.log(5.))/(np.log(9)-np.log(5.)),0,1); w=t*t*(3-2*t); D=np.exp((1-w)*np.log(a)+w*np.log(np.maximum(b*r,a*.8))); np.save(f'mely3/{k}.npy',D.astype(np.float16)); np.save(f'mely/{k}.npy',cv2.resize(D,(1024,512),interpolation=cv2.INTER_AREA).astype(np.float32)); print(k,'kinti/belső szorzó %.2f'%r,'távoli rész %d%%'%(100*w.mean()))
