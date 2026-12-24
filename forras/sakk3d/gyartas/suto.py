"""Kisütés: nagy felbontású szobor -> könnyű háló + domborzat-, árnyék- és anyagtérkép (a three.js saját érintősík-képletéhez igazítva)."""
import numpy as np, meshoptimizer as mo, xatlas, cv2
from sugar import *
import ctypes as _C
_f=mo.simplifier.lib.meshopt_simplifyWithAttributes; _u=_C.POINTER(_C.c_uint); _fl=_C.POINTER(_C.c_float); _f.argtypes=[_u,_u,_C.c_size_t,_fl,_C.c_size_t,_C.c_size_t,_fl,_C.c_size_t,_fl,_C.c_size_t,_C.POINTER(_C.c_ubyte),_C.c_size_t,_C.c_float,_C.c_uint,_fl]; _f.restype=_C.c_size_t
def norm(a): return a/(np.linalg.norm(a,axis=-1,keepdims=True)+1e-20)
def csn(v,f,weld=True):
    """szöggel súlyozott csúcsnormálok"""
    N=np.zeros_like(v,dtype=float); p=v[f]; fn=norm(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]))
    for i in range(3):
        a=norm(p[:,(i+1)%3]-p[:,i]); b=norm(p[:,(i+2)%3]-p[:,i]); w=np.arccos(np.clip((a*b).sum(1),-1,1)); 
        for k in range(3): N[:,k]+=np.bincount(f[:,i],fn[:,k]*w,len(v))
    return norm(N)
def ritkit(v,f,cel,err=.02,n=None,ns=.0,opt=0):
    """egyszerűsítés cel háromszögre (meshoptimizer), felesleges csúcsok nélkül"""
    v=f32(v); i=np.ascontiguousarray(f.reshape(-1),np.uint32); d=np.zeros_like(i); 
    if n is None: k=mo.simplify(d,i,v,target_index_count=int(cel)*3,target_error=err,options=opt)
    else: k=mo.simplify_with_attributes(d,i,v,f32(n),f32([ns]*n.shape[1]),vertex_lock=np.zeros(len(v),np.uint8),target_index_count=int(cel)*3,target_error=err,options=opt)
    f2=d[:k].reshape(-1,3).astype(int); u,inv=np.unique(f2,return_inverse=True); return u,inv.reshape(-1,3)
def gorbulet(v,f,n,it=3):
    e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); c=np.bincount(e[:,0],minlength=len(v)).astype(float)+1e-9; d=v[e[:,1]]-v[e[:,0]]; L=np.linalg.norm(d,axis=1)+1e-12; k=-np.bincount(e[:,0],(n[e[:,0]]*d).sum(1)/L**2,len(v))/c
    for _ in range(it): k=.4*k+.6*np.bincount(e[:,0],k[e[:,1]],len(v))/c
    return k
def simit(v,f,it,l=.6):
    e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); c=np.bincount(e[:,0],minlength=len(v)).astype(float)+1e-9; v=v.copy()
    for i in range(it):
        for s in (l,-l*.94): m=np.stack([np.bincount(e[:,0],v[e[:,1],k],len(v))/c for k in range(3)],1); v+=s*(m-v)
    return v
def atlasz(v,f,n,S,pad=5,it=14):
    vs=simit(v,f,it); n=csn(vs,f); a=xatlas.Atlas(); a.add_mesh(f32(vs),f.astype(np.uint32),f32(n)); co=xatlas.ChartOptions(); co.max_cost=16.0; co.max_iterations=5; co.normal_deviation_weight=.9; co.roundness_weight=.01; co.straightness_weight=2.; co.normal_seam_weight=0.; po=xatlas.PackOptions(); po.resolution=S; po.padding=pad; po.bilinear=True; po.bruteForce=False; a.generate(co,po); vm,idx,uv=a[0]; w,h=a.width,a.height; uv=np.array(uv)
    print('   atlasz: %d darab, kitoltes %.2f, %dx%d'%(a.chart_count,a.utilization if np.isscalar(a.utilization) else a.utilization[0],w,h)); return np.array(vm),np.array(idx).astype(int),uv
def mintaz(w,hf,a,q,hit):
    f=hf[np.maximum(a,0)]; r=w[f[:,0]]*(1-q[:,0]-q[:,1])+w[f[:,1]]*q[:,0]+w[f[:,2]]*q[:,1]; r[~hit]=0; return r
def sut(nev,hv,hf,cel,S,cage,ctx=None,aod=1.0,maszk=None,err=.02,sugarak=56,hn=None,simit=0):
    """hv,hf: a nagy háló (már végleges helyén, R-egységben); ctx: [(v,f)] környezet az árnyékhoz; maszk: a nagy háló csúcsaihoz rendelt 0..1 érték"""
    hn=csn(hv,hf) if hn is None else hn; u,lf=ritkit(hv,hf,cel,err,hn,.35); lv=hv[u]; ln=csn(lv,lf); vm,lf,uv=atlasz(lv,lf,ln,S); lv=lv[vm]; ln=ln[vm]
    # szögfordulás ellenőrzése uv-ben nem kell: a képlet előjelesen kezeli
    V=[hv];F=[hf];n0=len(hv)
    for (cv,cf) in (ctx or []): V.append(cv); F.append(cf+n0); n0+=len(cv)
    B0=Fa(hv,hf); B=Fa(np.concatenate(V),np.concatenate(F)) if ctx else B0
    ti,ba=raszter(S,uv,lf); m=ti>=0; t=ti[m]; b=ba[m]; b=np.clip(b,-.6,1.6); b/=b.sum(1,keepdims=True); T=lf[t]; P=(lv[T]*b[...,None]).sum(1); N=norm((ln[T]*b[...,None]).sum(1))
    a1,d1,q1=B0.sugar(P-N*1e-5,N,cage); a2,d2,q2=B0.sugar(P+N*1e-5,-N,cage)
    def hitn(a,q): f=hf[np.maximum(a,0)]; return norm(hn[f[:,0]]*(1-q[:,0:1]-q[:,1:2])+hn[f[:,1]]*q[:,0:1]+hn[f[:,2]]*q[:,1:2])
    h1,h2=hitn(a1,q1),hitn(a2,q2); g1=(a1>=0)&((h1*N).sum(1)>.05); g2=(a2>=0)&((h2*N).sum(1)>.05); d1=np.where(g1,d1,9e9); d2=np.where(g2,d2,9e9); k1=d1<d2; H=np.where(k1[:,None],h1,h2); hit=g1|g2; H[~hit]=N[~hit]; Q=np.where(k1[:,None],P+N*np.minimum(d1,cage)[:,None],P-N*np.minimum(d2,cage)[:,None]); Q[~hit]=P[~hit]
    e1,e2=lv[lf[:,1]]-lv[lf[:,0]],lv[lf[:,2]]-lv[lf[:,0]]; s1,s2=uv[lf[:,1]]-uv[lf[:,0]],uv[lf[:,2]]-uv[lf[:,0]]; c2=np.cross(e2[t],N); c1=np.cross(N,e1[t]); Tt=c2*s1[t,0:1]+c1*s2[t,0:1]; Bt=c2*s1[t,1:2]+c1*s2[t,1:2]; sc=1/np.sqrt(np.maximum((Tt*Tt).sum(1),(Bt*Bt).sum(1))+1e-30); M=np.stack([Tt*sc[:,None],Bt*sc[:,None],N],-1); de=np.linalg.det(M); ok=np.abs(de)>1e-6; c=np.zeros_like(H); c[:,2]=1; c[ok]=np.linalg.solve(M[ok],H[ok][...,None])[...,0]; c=norm(c); c[c[:,2]<.05]=norm(c[c[:,2]<.05]*[1,1,0]+[0,0,.05])
    ao=B.ao(Q,H,sugarak,aod,1.5e-3,.8); k=gorbulet(hv,hf,hn); ks=np.percentile(np.abs(k),92); fi=hf[np.maximum(np.where(k1,a1,a2),0)]; cv=np.clip(.5+.5*k[fi].mean(1)/ks,0,1); cv[~hit]=.5; g=np.clip(ao*(.78+.22*cv),0,1)
    tex=np.zeros((S,S,4),np.float32); tex[...,:2]=.5; tex[m,0]=c[:,0]*.5+.5; tex[m,1]=c[:,1]*.5+.5; tex[m,2]=g; tex[m,3]=0 if maszk is None else mintaz(maszk,hf,np.where(k1,a1,a2),np.where(k1[:,None],q1,q2),hit)
    # résfeltöltés a legközelebbi kitöltött képponttal
    _,lb=cv2.distanceTransformWithLabels((~m).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); yy,xx=np.nonzero(m); lut=np.zeros(lb.max()+1,int); lut[lb[yy,xx]]=yy*S+xx; tex=tex.reshape(-1,4)[lut[lb]].reshape(S,S,4)
    print('   %s: %d haromszog, %d csucs, talalat %.1f%%, atlag arnyek %.2f'%(nev,len(lf),len(lv),hit.mean()*100,g.mean()))
    vao=B.ao(lv,ln,96,3.2,4e-3,1.0) if True else None
    return dict(v=lv,n=ln,uv=uv,f=lf,ao=vao,tex=(np.clip(tex,0,1)*255+.5).astype(np.uint8))
