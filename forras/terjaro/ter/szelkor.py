# a síkillesztés utolsó lépése (szelek) minden helyre, a már kiszámolt síkokból: python3 szelkor.py [helyek]
from sikok import *
import shutil
for m in ('melys','siklab'):
    if not os.path.isdir(m+'0'): shutil.copytree(m,m+'0')
for k in sys.argv[1:] or [f[:-4] for f in sorted(os.listdir('siklab0'))]:
    D=np.load(f'melyk/{k}.npy').astype(np.float32); Z=np.load(f'melys0/{k}.npy'); z=np.load(f'siklab0/{k}.npz'); S=[(w,s,str(n),m) for w,s,n,m in zip(z['w'],z['s'],z['nev'],z['m'])]; E,lab=szelek(k,Z,z['lab'].copy(),D,Z,S); np.save(f'melys/{k}.npy',E.astype(np.float32)); np.savez_compressed(f'siklab/{k}.npz',lab=lab,w=z['w'],s=z['s'],nev=z['nev'],m=z['m']); print(k,round(100*(z['lab']>0).mean(),1),'->',round(100*(lab>0).mean(),1),flush=True)
    I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(2048,1024),interpolation=cv2.INTER_AREA); cv2.imwrite(f'/tmp/sik-{k}.jpg',cv2.resize(np.where((lab>0)[...,None],(I*.55+szinek(S)[lab]*.45).astype(np.uint8),(cv2.cvtColor(cv2.cvtColor(I,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR)*.45).astype(np.uint8)),(1500,750),interpolation=cv2.INTER_AREA),[1,85])
