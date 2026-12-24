# Eredeti 360°-os felvétel (DJI Osmo 360, 15520 × 7760) → a séta képei: <id>-8k.jpg, <id>.jpg, <id>-t.jpg
# A stílus (árnyékemelés, helyi kontraszt) a 2026. novemberi képekéhez illesztve (illeszt.py → stilus.json), hogy az új helyek ugyanúgy nézzenek ki.
import cv2,json,numpy as np,sys,os
from PIL import Image
P=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'stilus.json')))
def tonus(L):
    """L: uint8 világosság, teljes felbontás. Az emelést és a helyi kontrasztot kis képen számoljuk (ott lett illesztve), és simán nagyítva visszük át."""
    h,w=L.shape; k=cv2.resize(L,(1024,512),interpolation=cv2.INTER_AREA); x=k.astype(np.float32)/255
    kor=np.hstack([x[:,-64:],x,x[:,:64]]); b=cv2.GaussianBlur(kor,(0,0),P['s'],borderType=cv2.BORDER_REFLECT)[:,64:-64]
    g=1+P['a']*np.clip((P['t']-b)/P['t'],0,1)**P['k']
    G=cv2.resize(np.hstack([g[:,-8:],g,g[:,:8]]),None,fx=w/1024,fy=h/512,interpolation=cv2.INTER_CUBIC)[:,8*w//1024:-8*w//1024 or None]
    y=np.clip(L.astype(np.float32)*G,0,255).astype(np.uint8)
    # CLAHE: a kis képre illesztett rács arányosan (a hisztogram-csempék száma ugyanaz)
    c=cv2.createCLAHE(P['c'],(P['n'],P['n']*P['r'])); m=12*w//1024*8; kb=np.hstack([y[:,-m:],y,y[:,:m]]); z=c.apply(kb)[:,m:-m]
    return cv2.addWeighted(y,1-P['b'],z,P['b'],0)
def zajszures(lab):
    """színzaj mindenhol, világosságzaj csak a sötét részeken"""
    L,a,b=cv2.split(lab); a=cv2.bilateralFilter(cv2.medianBlur(a,3),7,10,4); b=cv2.bilateralFilter(cv2.medianBlur(b,3),7,10,4)
    D=cv2.fastNlMeansDenoising(L,None,4,5,11); s=cv2.GaussianBlur(cv2.resize(L,None,fx=.125,fy=.125,interpolation=cv2.INTER_AREA),(0,0),6); s=cv2.resize(s,(L.shape[1],L.shape[0]),interpolation=cv2.INTER_LINEAR)
    k=np.interp(np.arange(256),[60,130],[1,.25]).astype(np.float32)[s]; L=(D*k+L*(1-k)+.5).astype(np.uint8); return cv2.merge([L,a,b])
def elesit(L,m=.35,r=1.1): return cv2.addWeighted(L,1+m,cv2.GaussianBlur(L,(0,0),r),-m,0)
def feldolgoz(be,ki,mappa,szin=(0,0),zaj=True):
    M=cv2.imread(be); assert M.shape[1]==15520,M.shape
    I=cv2.resize(M,(8192,4096),interpolation=cv2.INTER_AREA); del M
    lab=cv2.cvtColor(I,cv2.COLOR_BGR2LAB)
    if zaj: lab=zajszures(lab)
    L,a,b=cv2.split(lab); L=elesit(tonus(L)); a=cv2.add(a,float(szin[0])); b=cv2.add(b,float(szin[1])); I=cv2.cvtColor(cv2.merge([L,a,b]),cv2.COLOR_LAB2BGR)
    os.makedirs(mappa,exist_ok=True); R=I[...,::-1]
    ment(R,mappa+'/'+ki+'-8k.jpg'); ment(cv2.resize(R,(4096,2048),interpolation=cv2.INTER_AREA),mappa+'/'+ki+'.jpg'); ment(cv2.resize(R,(320,160),interpolation=cv2.INTER_AREA),mappa+'/'+ki+'-t.jpg'); return I
def ment(R,f): Image.fromarray(np.ascontiguousarray(R)).save(f,quality=82,progressive=True,optimize=True)
if __name__=='__main__':
    U='/mnt/user-data/uploads/Zephyr Apartman  Osmo 360 mastercop VR/'; par=json.load(open('par.json'))
    for s in sys.argv[2:]: feldolgoz(U+par[s],s,sys.argv[1]); print(s,flush=True)
