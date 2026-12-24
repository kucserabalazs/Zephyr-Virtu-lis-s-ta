"""../kesz/*.npz -> egyetlen tömör modellfájl (modellek.bin) + szürke WebP térképek. Az elrendezés leírása a fájl elején JSON-ban."""
import numpy as np, json, os, glob, sys, struct, io
import meshoptimizer as mo
from PIL import Image
KE='/home/claude/munka/kesz'; KI=sys.argv[1] if len(sys.argv)>1 else '/home/claude/munka/web/ki'; os.makedirs(KI,exist_ok=True)
blob=bytearray(); fej={}
def rak(b):
    while len(blob)%4: blob.append(0)
    o=len(blob); blob.extend(b); return [o,len(b)]
def okt(n):
    n=n/(np.abs(n).sum(1,keepdims=True)+1e-20); x,y=n[:,0].copy(),n[:,1].copy(); q=n[:,2]<0; sx,sy=np.where(x>=0,1,-1),np.where(y>=0,1,-1); X=np.where(q,(1-np.abs(y))*sx,x); Y=np.where(q,(1-np.abs(x))*sy,y); return np.clip(np.round(np.stack([X,Y],1)*32767),-32767,32767).astype(np.int16)
def halo(v,n,u,k,ao,f,lods=(),s=None):
    """egy csúcstár + egy vagy több indextár"""
    v=np.asarray(v,float); mn,mx=v.min(0),v.max(0); sz=np.maximum(mx-mn,1e-6); us=max(1.,float(np.abs(u).max())) if len(u) else 1.; kk=np.floor(k+1e-6).astype(int); tn=np.clip((k-kk)/.99,0,1)
    D=np.zeros(len(v),dtype=[('p',np.uint16,4),('n',np.int16,2),('u',np.uint16,2),('c',np.uint8,4)]); D['p'][:,:3]=np.round((v-mn)/sz*65535); D['p'][:,3]=0 if s is None else np.round(np.clip(s,0,1)*65535); D['n']=okt(n); D['u']=np.round(np.clip(u/us,0,1)*65535); D['c'][:,0]=np.round(np.clip(ao,0,1)*255); D['c'][:,1]=kk; D['c'][:,2]=np.round(tn*255)
    raw=np.frombuffer(D.tobytes(),np.uint8).reshape(len(v),20)
    idx=np.ascontiguousarray(np.concatenate([f.reshape(-1)]+[l.reshape(-1) for l in lods]).astype(np.uint32)); 
    # azonos csúcsok összevonása
    rm=np.zeros(len(v),np.uint32); nu=mo.generate_vertex_remap(rm,idx,len(idx),raw,len(v),20); r2=np.zeros((nu,20),np.uint8); ok=rm<nu; r2[rm[ok]]=raw[ok]; F=[f]+list(lods); F=[rm[x.reshape(-1)].astype(np.uint32) for x in F]; out=[]
    for x in F: y=np.zeros_like(x); mo.optimize_vertex_cache(y,np.ascontiguousarray(x),len(x),nu); out.append(y)
    fr=np.zeros(nu,np.uint32); allx=np.ascontiguousarray(np.concatenate(out)); k_=mo.optimize_vertex_fetch_remap(fr,allx,len(allx),nu); r3=np.zeros((nu,20),np.uint8); r3[fr]=r2; out=[fr[x] for x in out]
    vb=mo.encode_vertex_buffer(np.ascontiguousarray(r3),nu,20); L=[]
    for x in out: L.append([len(x)]+rak(mo.encode_index_buffer(np.ascontiguousarray(x),len(x),nu)))
    return dict(n=int(nu),v=rak(vb),i=L,mn=[round(float(q),5) for q in mn],sz=[round(float(q),5) for q in sz],us=round(us,4))
osz=0
for fn in sorted(glob.glob(KE+'/*.npz')):
    nev=os.path.basename(fn)[:-4]; z=np.load(fn,allow_pickle=True); t=str(z['tipus']); b0=len(blob)
    if t=='param':
        H=[]; 
        for d in (0,1):
            if 'v%d'%d not in z: continue
            H.append(halo(z['v%d'%d],z['n%d'%d],z['u%d'%d],z['k%d'%d],z['ao%d'%d],z['f%d'%d],[z['l1']] if 'l1' in z and d==0 else ()))
        fej[nev]=dict(r=H)
    else:
        l=[z[k] for k in ('l1','l2') if k in z]; h=halo(z['v'],z['n'],z['uv'],np.zeros(len(z['v'])),z['ao'],z['f'],l,z['s'] if 's' in z else None); fej[nev]=dict(r=[h])
        if 'csont' in z: fej[nev]['csont']=[[round(float(q),4) for q in p] for p in z['csont']]
        x=z['tex']; S=x.shape[0]; m=x[...,3].max()>0; im=np.zeros((S*2,S*2),np.uint8); im[:S,:S]=x[...,0]; im[:S,S:]=x[...,1]; im[S:,:S]=x[...,2]; im[S:,S:]=x[...,3]; p=os.path.join(KI,'t-%s.webp'%nev); Image.fromarray(im).save(p,quality=86,method=6); fej[nev]['t']=S; fej[nev]['m']=int(m); osz+=os.path.getsize(p); print('   terkep %s %d  %.0f KB'%(nev,S,os.path.getsize(p)/1024))
    print('%-10s %6.0f KB  %s'%(nev,(len(blob)-b0)/1024,[(q['n'],[i[0]//3 for i in q['i']]) for q in fej[nev]['r']]))
J=json.dumps(fej,separators=(',',':')).encode(); J+=b' '*((4-len(J)%4)%4); open(KI+'/modellek.bin','wb').write(struct.pack('<I',len(J))+J+bytes(blob)); print('modellek.bin %.0f KB, terkepek %.0f KB'%((len(J)+len(blob))/1024,osz/1024))
