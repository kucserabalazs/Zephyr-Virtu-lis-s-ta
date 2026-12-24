# A 360°-os képek két szélének találkozásánál (a „varratnál") látszó fényerő-ugrás kiegyenlítése. A fényképezőgép helyi árnyalása a két szélen kicsit másképp világosít, és nem
# egyformán: a világos falat máshogy, mint a sötét tévét. Ezért soronként és világosságonként külön méri az ugrást, csak a sima (él nélküli) helyeken, a színhez alig nyúl.
# Csak a két szélső 7 %-os sáv változik; a kép többi része bitre pontosan az eredeti marad (jpegtran -drop, újratömörítés nélkül).
#   python3 varratjavit.py <kimenő mappa> <8k fotó>…
from kozos import *; from PIL import Image; import sys,subprocess,tempfile
SAV=np.arange(0,257,16.)      # világosság-osztályok
def ugras(a):
    """a: a kép (H,W,3); vissza: DY[osztály, sor] (log arány), DC[sor,2] (Cb, Cr eltérés): mennyivel más a jobb szél, mint a bal, ugyanazon a felületen"""
    H,W=a.shape[:2]; n,g=8,1; yc=lambda s:cv2.cvtColor(s,cv2.COLOR_RGB2YCrCb).astype(np.float32); R,L=yc(a[:,W-g-n:W-g]),yc(a[:,g:g+n]); simit=lambda q:cv2.blur(q,(1,5)); R,L=simit(R),simit(L)
    x=np.arange(n)-(n-1)/2; sl=lambda q:(q*x[None,:,None]).sum(1)/(x*x).sum(); mr,ml,sr,s_l=R.mean(1),L.mean(1),sl(R),sl(L); k=n/2+g; fr,fl=mr+np.clip(sr*k,-3,3),ml-np.clip(s_l*k,-3,3)
    r=np.log((fr[:,0]+10)/(fl[:,0]+10)); c=fr[:,1:]-fl[:,1:]; v=(fr[:,0]+fl[:,0])/2; mar=lambda q,s,m:np.abs(q-(m[:,None]+s[:,None]*x[None,:,None])).max(1)
    w=np.exp(-((np.abs(sr[:,0])*n/9)**2)-((np.abs(s_l[:,0])*n/9)**2)-(mar(R,sr,mr)[:,0]/7)**2-(mar(L,s_l,ml)[:,0]/7)**2)*(np.abs(r)<.45)*np.clip((250-v)/12,0,1)*np.clip((v-8)/14,0,1)*np.exp(-(np.abs(c).max(1)/14)**2)
    y=np.arange(H); DY=None; ido=[H/70,H/22,H/7]; B=np.exp(-.5*((SAV[:,None]-v[None])/20)**2).astype(np.float32); w0=w.copy()
    for kor in range(4):
        sz=np.zeros((len(SAV),H),np.float32); su=np.full((len(SAV),H),1e-3,np.float32); suly=1.
        for s in ido:
            G=lambda q:cv2.GaussianBlur(q.astype(np.float32),(0,0),sigmaX=s,sigmaY=1e-6,borderType=cv2.BORDER_REPLICATE)*(s*2.5066); a1,a2=G(B*(w*r)[None]),G(B*w[None]); sz+=suly*a1; su+=suly*a2; suly*=.03
        DY=sz/(su+1.2)
        # az osztályok között is simítva (egy szürke fal nem kaphat egészen mást, mint egy kicsit világosabb)
        DY=cv2.GaussianBlur(DY,(0,0),sigmaX=1e-6,sigmaY=.8,borderType=cv2.BORDER_REPLICATE); i=np.clip(v/16,0,len(SAV)-1.001); j=i.astype(int); f=i-j; becs=DY[j,y]*(1-f)+DY[j+1,y]*f; w=w0*np.exp(-((r-becs)/(.10 if kor==0 else .05))**2)
    wc=w[:,None]*np.ones((1,2)); s=H/16; G1=lambda q:cv2.GaussianBlur(q.astype(np.float32),(1,0),0) if 0 else cv2.GaussianBlur(q.astype(np.float32).T,(0,0),sigmaX=s,sigmaY=1e-6,borderType=cv2.BORDER_REPLICATE).T
    DC=np.clip(G1(c*wc)/(G1(wc)+.03),-3.5,3.5); return np.clip(DY,-.30,.30),DC,(r,w,v)
def sav(b,DY,DC,s,jobb):
    """b: a szélső sáv (H,B,3), s: +1/-1; a javítás a varratnál a legnagyobb (a fele), befelé lágyan elfogy"""
    H,B=b.shape[:2]; t=(.5+.5*np.cos(np.pi*(np.arange(B)+.5)/B)).astype(np.float32)*.5; t=t[::-1] if jobb else t; q=cv2.cvtColor(b,cv2.COLOR_RGB2YCrCb).astype(np.float32); l=cv2.GaussianBlur(q[...,0],(0,0),4)
    m=cv2.remap(DY.T.astype(np.float32),(l/16).astype(np.float32),np.repeat(np.arange(H,dtype=np.float32)[:,None],B,1),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); q[...,0]=(q[...,0]+10)*np.exp(s*m*t[None])-10; q[...,1:]+=s*DC[:,None]*t[None,:,None]
    dz=np.random.default_rng(0).uniform(-.5,.5,(H,B)).astype(np.float32)*np.minimum(1,t[None]*4); q[...,0]+=dz; return cv2.cvtColor(np.clip(q+.5,0,255).astype(np.uint8),cv2.COLOR_YCrCb2RGB)
def egy(f,o):
    im=Image.open(f); q=im.quantization; a=np.asarray(im.convert('RGB')); H,W=a.shape[:2]; DY,DC,_=ugras(a); B=int(W*.07)//16*16; bal,jobb=sav(a[:,:B],DY,DC,1,False),sav(a[:,W-B:],DY,DC,-1,True)
    with tempfile.TemporaryDirectory() as d:
        for t,p in((bal,'b'),(jobb,'j')): Image.fromarray(t).save(f'{d}/{p}.jpg',qtables=q,subsampling=im.layer and {(2,2):'4:2:0',(2,1):'4:2:2',(1,1):'4:4:4'}[im.layer[0][1:3]])
        subprocess.check_call(['jpegtran','-copy','all','-drop','+0+0',f'{d}/b.jpg','-outfile',f'{d}/1.jpg',f]); subprocess.check_call(['jpegtran','-copy','all','-optimize','-progressive','-drop',f'+{W-B}+0',f'{d}/j.jpg','-outfile',o,f'{d}/1.jpg'])
    b=np.asarray(Image.open(o).convert('RGB')); assert b.shape==a.shape; return float(np.abs(DY).max()),bool((b[:,B+16:W-B-16]!=a[:,B+16:W-B-16]).any())
if __name__=='__main__':
    OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
    for f in sys.argv[2:]: m,v=egy(f,OUT+'/'+os.path.basename(f)); print(os.path.basename(f),'legnagyobb javítás %.0f%%'%(100*m),'KÖZÉPEN VÁLTOZOTT' if v else 'középen bitre azonos',os.path.getsize(f)//1024,'->',os.path.getsize(OUT+'/'+os.path.basename(f))//1024,'kB',flush=True)
