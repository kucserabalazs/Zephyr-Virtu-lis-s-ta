"""ChatGPT-képek -> a játék képfájljai (panoráma, márvány, mahagóni, deszka, hatás-atlasz)."""
import numpy as np, cv2, os, sys
from PIL import Image
G='/home/claude/munka/gpt/'; KI=sys.argv[1] if len(sys.argv)>1 else '/home/claude/munka/web/ki'; os.makedirs(KI,exist_ok=True)
def ment(im,n,q=80): Image.fromarray(im).save(KI+'/'+n,quality=q,method=6); print(n,im.shape,'%.0f KB'%(os.path.getsize(KI+'/'+n)/1024))
L=lambda n: np.asarray(Image.open(G+n).convert('RGB')).astype(np.float32)
# --- panoráma: bal + közép + jobb, a horizont egy vonalban, sima átmenettel
P=[L('sakk-hatter-03-bal.png'),L('sakk-hatter-01.png'),L('sakk-hatter-02-jobb.png')]; H,W=P[0].shape[:2]
def horizont(a):
    """a víz felső széle: ahol a sorátlag kékeszöldbe vált"""
    r=a[380:560].mean(1); d=(r[:,0]-r[:,2]); 
    g=np.abs(np.diff(cv2.GaussianBlur(a[380:560].mean(2),(1,9),0).mean(1))); return d,g
def viz_y(a,x0,x1):
    s=a[400:540,x0:x1]; sat=s[...,2]-s[...,0]; e=np.diff(cv2.GaussianBlur(s.mean(2),(31,1),0),axis=0); return 400+int(np.median(np.argmax(e,axis=0)))
hy=[viz_y(a,60,W-60) for a in P]; print('horizont sorok',hy)
T=470; al=60; S=[a[h-T:h+al] for a,h in zip(P,hy)]     # 470 sor az ég+hegyek, 60 sor víz
ov=150   # átfedés
def illeszt(a,b):
    """b színét a határ mentén a-hoz igazítja (soronként, fokozatosan elengedve)"""
    d=(a[:,-ov:].mean(1)-b[:,:ov].mean(1)); d=cv2.GaussianBlur(d,(1,61),0); return d
C=S[1]; d0=illeszt(S[0],C); w=np.clip(1-np.arange(W)/700,0,1)[None,:,None]; S0=S[0]-(d0[:,None]*np.clip((np.arange(W)-W+700)/700,0,1)[None,:,None]); d2=(C[:,-ov:].mean(1)-S[2][:,:ov].mean(1)); d2=cv2.GaussianBlur(d2,(1,61),0); S2=S[2]+d2[:,None]*w
a=np.linspace(0,1,ov)[None,:,None]; a=a*a*(3-2*a)
def fuz(x,y): return np.concatenate([x[:,:-ov],x[:,-ov:]*(1-a)+y[:,:ov]*a,y[:,ov:]],1)
pan=fuz(fuz(S0,C),S2); print('panorama',pan.shape); np.save('/home/claude/munka/kesz/pano_nyers.npy',pan.astype(np.float32)); pw=4096; ph=int(round((T+al)*pw/pan.shape[1]*1.0)); pan=cv2.resize(pan,(pw,ph),interpolation=cv2.INTER_AREA); 
print('horizont aranya felulrol',T/(T+al)); ment(np.clip(pan,0,255).astype(np.uint8),'pano.webp',82)
# nap helye
g=pan[:,:,0]+pan[:,:,1]+pan[:,:,2]*1.; y,x=np.unravel_index(np.argmax(cv2.GaussianBlur(g[:int(ph*.88)],(41,41),0)),(int(ph*.88),pw)); print('nap: u=%.4f v=%.4f (felulrol)'%(x/pw,y/ph))
# --- anyagok egy 2048-as lapon: világos márvány | kék márvány / mahagóni | deszka
q=[cv2.resize(L(n),(1024,1024),interpolation=cv2.INTER_AREA) for n in ('sakk-marvany-vilagos.png','sakk-marvany-kek.png','sakk-mahagoni.png','sakk-stegdeszka.png')]
for n,i in zip(('vilagos','kek','mahagoni','deszka'),q): print('  ',n,i.mean((0,1)).round(0))
ment(np.clip(q[0],0,255).astype(np.uint8),'marvany-v.webp',74); ment(np.clip(q[1],0,255).astype(np.uint8),'marvany-k.webp',78); ment(np.clip(q[2],0,255).astype(np.uint8),'fa.webp',74); ment(np.clip(q[3],0,255).astype(np.uint8),'deszka.webp',74)
# --- hatás-atlasz: bal fél víz (4x4), jobb fél tűz (4x4)
v=cv2.resize(L('sakk-fx-viz.png'),(1024,1024),interpolation=cv2.INTER_AREA); t=cv2.resize(L('sakk-fx-tuz.png'),(1024,1024),interpolation=cv2.INTER_AREA)
def cella(a,thr=9):
    """a cellák szélén nullára futtatva, hogy ne lógjon át a szomszéd"""
    a=np.maximum(a-thr,0)*255/(255-thr); k=256; r=np.minimum(np.arange(k),k-1-np.arange(k))/7.; r=np.clip(r,0,1); m=np.outer(r,r); return a*np.tile(m,(4,4))[...,None]
ment(np.clip(np.concatenate([cella(v),cella(t)],1),0,255).astype(np.uint8),'fx.webp',80)
