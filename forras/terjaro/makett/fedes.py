# ellenőrzés: a berendezett makett élei a fotókra rajzolva (python3 fedes.py lakás [hely…]) -> /tmp/f-<hely>.jpg
from berendezes import *
IM='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
if __name__=='__main__':
    nev=sys.argv[1]; ids,R,p,ym,Sz,Aj=pozok(nev); S_=Szoba(ym); B[nev](S_); T,C=haromszogek(S_,Sz,Aj,ym); jel=np.zeros(len(T),np.int32)
    for k,r,t in zip(ids,R,p):
        h=k[len(nev)+1:]
        if len(sys.argv)>2 and h not in sys.argv[2:]: continue
        H,W=1024,2048; X=np.ascontiguousarray(((T-t)@r).reshape(-1,9)); D=np.full((H,W),60,np.float32); ix=np.full((H,W),-1,np.int32); LSU.sugar(X,len(X),W,H,D,ix); f=np.where(ix>=0,C[np.maximum(ix,0)],0); f_=[IM+k+e for e in ('.webp','.jpg') if os.path.exists(IM+k+e)][0]; im=cv2.resize(cv2.imread(f_),(W,H),interpolation=cv2.INTER_AREA)
        E=np.zeros((H,W),np.uint8); L=np.log(D); d1=np.abs(np.roll(L,-1,1)-L)>.03; d2=np.zeros_like(d1); d2[:-1]=np.abs(L[1:]-L[:-1])>.03; e=(d1|d2)&((f>=2)|(np.roll(f,-1,1)>=2)|(np.vstack([f[1:],f[-1:]])>=2)); im[e]=(60,60,255); cv2.imwrite(f'/tmp/f-{k}.jpg',im[300:930],[1,90])
