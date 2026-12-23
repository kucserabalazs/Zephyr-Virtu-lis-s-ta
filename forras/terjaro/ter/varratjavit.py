# a 360°-os képek két szélének találkozásánál látszó fényerő-ugrás kiegyenlítése.
# Csak a két szélső 7%-os sáv változik; a kép többi része bitre pontosan az eredeti marad (jpegtran -drop, újratömörítés nélkül).
from kozos import *; from PIL import Image; import sys,subprocess,tempfile
def egy(f,o):
    im=Image.open(f); q=im.quantization; a=np.asarray(im.convert('RGB')); H,W=a.shape[:2]; n=max(4,W//400)
    R=np.median(a[:,W-n-2:W-2].astype(np.float32),axis=1)+2; L=np.median(a[:,2:n+2].astype(np.float32),axis=1)+2
    r=np.log(R/L); r=np.stack([cv2.medianBlur(r[:,c].astype(np.float32)[:,None],5)[:,0] for c in range(3)],1)
    s=H/45; k=int(6*s)|1; med=cv2.GaussianBlur(np.stack([cv2.medianBlur(cv2.resize(r[:,c:c+1],(1,512)).astype(np.float32),5)[:,0] for c in range(3)],1),(1,41),9); med=cv2.resize(med,(3,H))
    w=np.exp(-((r-med)/.05)**2)+1e-3; r=np.clip(cv2.GaussianBlur(r*w,(1,k),s)/cv2.GaussianBlur(w,(1,k),s),-.14,.14)
    B=int(W*.07)//16*16; w=(.5+.5*np.cos(np.pi*(np.arange(B)+.5)/B)).astype(np.float32)*.5; dz=np.random.default_rng(0).uniform(-.45,.45,(H,B,1)).astype(np.float32)
    bal=np.clip(a[:,:B]*np.exp(r[:,None,:]*w[None,:,None]).astype(np.float32)+.5+dz*w[None,:,None]*2,0,255).astype(np.uint8)
    jobb=np.clip(a[:,W-B:]*np.exp(-r[:,None,:]*w[::-1][None,:,None]).astype(np.float32)+.5+dz*w[::-1][None,:,None]*2,0,255).astype(np.uint8)
    with tempfile.TemporaryDirectory() as d:
        for t,p in((bal,'b'),(jobb,'j')): Image.fromarray(t).save(f'{d}/{p}.jpg',qtables=q,subsampling='4:2:0')
        subprocess.check_call(['jpegtran','-copy','all','-drop','+0+0',f'{d}/b.jpg','-outfile',f'{d}/1.jpg',f]); subprocess.check_call(['jpegtran','-copy','all','-optimize','-progressive','-drop',f'+{W-B}+0',f'{d}/j.jpg','-outfile',o,f'{d}/1.jpg'])
    # ellenőrzés: a sávokon kívül változatlan
    b=np.asarray(Image.open(o).convert('RGB')); assert b.shape==a.shape; m=(b[:,B+16:W-B-16]!=a[:,B+16:W-B-16]).any(); return r,B,m
if __name__=='__main__':
    OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
    for k in sys.argv[2:]:
        for v in ('','-8k'):
            f=IMG+k+v+'.jpg'
            if not os.path.exists(f): continue
            r,B,m=egy(f,f'{OUT}/{k}{v}.jpg'); print(k+v,'javítás átlag %.1f%%'%(100*np.abs(r).mean()),'középen változott' if m else 'középen bitre azonos',os.path.getsize(f)//1024,'->',os.path.getsize(f'{OUT}/{k}{v}.jpg')//1024,'kB',flush=True)
