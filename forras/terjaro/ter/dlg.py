import onnxruntime as ort,time; from kozos import *
so=ort.SessionOptions(); so.intra_op_num_threads=2
M='/home/claude/build/melyseg/'
EX=ort.InferenceSession(M+'disk.onnx',so,providers=['CPUExecutionProvider']); LG=ort.InferenceSession(M+'disk_lg.onnx',so,providers=['CPUExecutionProvider'])
S=544;FOV=84;VW=[(i/8,0) for i in range(8)]+[(i/4+.0625,-40) for i in range(4)]
RAYS=[view_rays(S,FOV,*v) for v in VW]
def ext(im,ray,n=800):
    w=render(im,ray); x=cv2.cvtColor(w,cv2.COLOR_BGR2RGB).astype(np.float32).transpose(2,0,1)[None]/255
    k,s,d=EX.run(None,{'image':x}); k=k[0].astype(np.float32);s=s[0];d=d.reshape(-1,128) if d.shape[-1]==128 else d[0].T
    o=np.argsort(-s)[:n]; return k[o],s[o],d[o].astype(np.float32)
def pano(k):
    f=f'jegy2/{k}.npz'
    if os.path.exists(f):
        z=np.load(f); return [(z[f'k{i}'],z[f'd{i}'],z[f'b{i}']) for i in range(len(VW))]
    os.makedirs('jegy2',exist_ok=True)
    im=cv2.imread(IMG+k+'.jpg'); im=cv2.GaussianBlur(im,(0,0),1.0); o={};R=[]
    for i,r in enumerate(RAYS):
        kp,s,d=ext(im,r); q=np.clip(kp.astype(int),0,S-1); b=r[q[:,1],q[:,0]]; b=(b/np.linalg.norm(b,axis=1,keepdims=True)).astype(np.float32)
        o[f'k{i}']=kp;o[f'd{i}']=d;o[f'b{i}']=b;R.append((kp,d,b))
    np.savez(f,**o); return R
def norm(k): return ((k-S/2)/(S/2)).astype(np.float32)
def lg(a,b,th=.25):
    m0,m1,s0,s1=LG.run(None,{'kpts0':norm(a[0])[None],'kpts1':norm(b[0])[None],'desc0':a[1][None],'desc1':b[1][None]})
    m=m0.reshape(-1);s=s0.reshape(-1);ok=(m>-1)&(s>th); return np.nonzero(ok)[0],m[ok],s[ok]
if __name__=='__main__':
    t=time.time();A=pano('fedett-bejaro');print('jegyek',time.time()-t,[len(x[0]) for x in A]);B=pano('korvett-eloszoba')
    t=time.time();i,j,s=lg(A[2],B[7]);print('párosítás',time.time()-t,len(i))
