# gömbi mélységtérkép: 18 távlati nézet -> hálózat -> közös léptékre illesztés -> összefésülés
import onnxruntime as ort,time,sys; from kozos import *
from scipy.sparse import coo_matrix; from scipy.sparse.linalg import lsqr
M='/home/claude/build/melyseg/'
so=ort.SessionOptions(); so.intra_op_num_threads=2
S=518; FOV=96.0
VW=[(i/8,0.) for i in range(8)]+[(i/4+.0625,48.) for i in range(4)]+[(i/4+.0625,-48.) for i in range(4)]+[(0.,89.9),(0.,-89.9)]
RAY=[view_rays(S,FOV,*v).astype(np.float32) for v in VW]
f_=.5*S/np.tan(np.radians(FOV)/2)
W,H=1024,512
u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); DIR=dir_uv(u,v).astype(np.float32)
# minden nézethez: a gömbtérkép képpontjai hol vannak a nézetben
PROJ=[]
for y,p in VW:
    pr=np.radians(p);ph=2*np.pi*y; fw=np.array([np.cos(ph)*np.cos(pr),np.sin(pr),np.sin(ph)*np.cos(pr)]);ri=np.array([-np.sin(ph),0,np.cos(ph)]);up=np.cross(ri,fw)
    if up[1]<0 and abs(p)<85: up=-up
    c=RAY[len(PROJ)][S//2,S//2]; # ellenőrzés: középirány
    # a view_rays pontos tengelyei (előjelek) a sugarakból
    ex=RAY[len(PROJ)][S//2,-1]-RAY[len(PROJ)][S//2,0]; ex/=np.linalg.norm(ex); ey=RAY[len(PROJ)][0,S//2]-RAY[len(PROJ)][-1,S//2]; ey/=np.linalg.norm(ey); ez=(RAY[len(PROJ)][S//2,S//2]+RAY[len(PROJ)][S//2-1,S//2-1]); ez/=np.linalg.norm(ez)
    z=DIR@ez; x=DIR@ex; yy=DIR@ey; m=z>.05
    px=np.where(m,x/np.maximum(z,.05)*f_+S/2-.5,-1e4).astype(np.float32); py=np.where(m,-yy/np.maximum(z,.05)*f_+S/2-.5,-1e4).astype(np.float32)
    r=np.maximum(np.abs(px-S/2+.5),np.abs(py-S/2+.5))/(S/2); w=np.where(m&(r<.985),np.clip((1-r)/.35,0.02,1)**1.5,0).astype(np.float32)
    PROJ.append((px,py,w))
RL=[np.linalg.norm(r,axis=-1)/1.0 for r in RAY]  # |sugár| (z=1) -> távolság = z*|sugár|
def net(sess,img):
    out=[]
    for r in RAY:
        w=render(img,r); x=cv2.cvtColor(w,cv2.COLOR_BGR2RGB).astype(np.float32)/255; x=((x-[.485,.456,.406])/[.229,.224,.225]).astype(np.float32).transpose(2,0,1)[None]
        out.append(sess.run(None,{'image':x})[0][0])
    return out
def merge(ds,lo=.2,hi=80):
    """ds: nézetenként távolság (m). Nézetenkénti log-lépték + enyhe lejtés kiegyenlítése az átfedéseken."""
    L=[];Wt=[]
    for d,(px,py,w) in zip(ds,PROJ):
        L.append(cv2.remap(np.log(np.clip(d,lo,hi)).astype(np.float32),px,py,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)); Wt.append(w)
    L=np.stack(L);Wt=np.stack(Wt); n=len(ds)
    st=6; ys,xs=np.meshgrid(np.arange(2,H,st),np.arange(2,W,st),indexing='ij'); ys=ys.ravel();xs=xs.ravel(); area=np.sin(np.pi*(ys+.5)/H)
    rows=[];cols=[];vals=[];rhs=[];k=0; P=4 # lépték + x,y lejtés + görbület
    nx=np.stack([(p[0]-S/2)/(S/2) for p in PROJ]);ny=np.stack([(p[1]-S/2)/(S/2) for p in PROJ])
    for i in range(n):
        for j in range(i+1,n):
            m=(Wt[i][ys,xs]>.05)&(Wt[j][ys,xs]>.05); 
            if m.sum()<30: continue
            y,x=ys[m],xs[m]; df=L[j][y,x]-L[i][y,x]; med=np.median(df); w=np.sqrt(area[m]*np.minimum(Wt[i][y,x],Wt[j][y,x]))/(1+((df-med)/.12)**2)
            K=len(y); r=np.arange(k,k+K)
            for q,sg in((i,1),(j,-1)):
                a=nx[q][y,x];b=ny[q][y,x]
                for c,val in enumerate((np.ones(K),a,b,a*a+b*b)): rows.append(r);cols.append(np.full(K,q*P+c));vals.append(sg*w*val)
            rhs.append(w*df);k+=K
    # szabályozás: a lejtések és az átlagos lépték ne szaladjanak el
    reg=[(q*P+c,{0:.6,1:3.,2:3.,3:5.}[c]) for q in range(n) for c in range(P)]
    r=np.arange(k,k+len(reg)); rows.append(r);cols.append(np.array([a for a,_ in reg]));vals.append(np.array([b for _,b in reg]));rhs.append(np.zeros(len(reg)));k+=len(reg)
    A=coo_matrix((np.concatenate(vals),(np.concatenate(rows),np.concatenate(cols))),shape=(k,n*P)).tocsr(); x=lsqr(A,np.concatenate(rhs),iter_lim=400)[0].reshape(n,P)
    X=np.zeros((H,W));Z=np.zeros((H,W))
    for q in range(n):
        c=x[q]; l=L[q]+c[0]+c[1]*nx[q]+c[2]*ny[q]+c[3]*(nx[q]**2+ny[q]**2); w=Wt[q]**2; X+=np.where(w>0,l*w,0);Z+=w
    return np.exp(X/np.maximum(Z,1e-9)).astype(np.float32),x
OUT={'utca','kapu','oldal-bejaro','hatso-lepcso','kert','biciklik','sup','steg','steg-viz','korvett-terasz','parkolo','kerti-konyha','fregatt-erkely','fregatt-erkely2','fregatt-erkely-halo','schooner-terasz2','dingi-terasz','schooner-terasz'}
if __name__=='__main__':
    ids=sys.argv[1:] or [k for k in SC if not k.startswith('kadett')]+['emelet']
    os.makedirs('mely',exist_ok=True); sin=ort.InferenceSession(M+'da2s-in.onnx',so,providers=['CPUExecutionProvider']);sout=None
    for k in ids:
        f=f'mely/{k}.npy'
        if os.path.exists(f): continue
        t=time.time(); im=cv2.imread(IMG+k+'.jpg'); im=cv2.GaussianBlur(im,(0,0),1.2)
        kint=k in OUT or k.startswith('strand')
        if kint and sout is None: sout=ort.InferenceSession(M+'da2s-out.onnx',so,providers=['CPUExecutionProvider'])
        z=net(sout if kint else sin,im); d=[a*r for a,r in zip(z,RL)]
        D,x=merge(d); np.save(f,D); print(k,'kint' if kint else 'bent',D.shape,'tartomány',np.round(np.percentile(D,[1,25,50,75,99]),2),'lépték',np.round(x[:,0],2).tolist(),round(time.time()-t,1),'s',flush=True)
