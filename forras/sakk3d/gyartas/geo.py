"""Paraméteres mértani építőkockák a sakkfigurákhoz (numpy). Egység: a talp-ív sugara = 1 (a ChatGPT-méretlap szerint)."""
import numpy as np
TAU=2*np.pi
METAL,NAVY,RED,RUBY,GLASS,ROPE,STONE,LEAF,DARK,CLOTH,GOLD,ENAMELW,LAMP=range(13)
class M:
    """hálógyűjtő: V csúcs, N normál, U uv, K anyag, F háromszög, G rész-azonosító"""
    def __init__(s): s.V=[];s.N=[];s.U=[];s.K=[];s.F=[];s.n=0
    def add(s,v,n,u,k,f):
        v=np.asarray(v,float).reshape(-1,3); n=np.asarray(n,float).reshape(-1,3); u=np.asarray(u,float).reshape(-1,2)
        s.V.append(v); s.N.append(n); s.U.append(u); s.K.append(np.full(len(v),k,float) if np.isscalar(k) else np.asarray(k,float)); s.F.append(np.asarray(f,int).reshape(-1,3)+s.n); s.n+=len(v); return s
    def join(s,o,T=None):
        v,n,u,k,f=o.arr()
        if T is not None:
            T=np.asarray(T,float); v=v@T[:3,:3].T+T[:3,3]; A=np.linalg.inv(T[:3,:3]); n=n@A; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12
            if np.linalg.det(T[:3,:3])<0: f=f[:,::-1]
        s.V.append(v); s.N.append(n); s.U.append(u); s.K.append(k); s.F.append(f+s.n); s.n+=len(v); return s
    def arr(s): return np.concatenate(s.V),np.concatenate(s.N),np.concatenate(s.U),np.concatenate(s.K),np.concatenate(s.F)
    def tris(s): return sum(len(f) for f in s.F)
def T(t=(0,0,0),r=None,s=1.0):
    m=np.eye(4); m[:3,:3]=(np.eye(3) if r is None else r)*np.asarray(s,float) if np.ndim(s)==0 else (np.eye(3) if r is None else r)@np.diag(s); m[:3,3]=t; return m
def rot(ax,a):
    ax=np.asarray(ax,float); ax/=np.linalg.norm(ax); c,s=np.cos(a),np.sin(a); x,y,z=ax
    return np.array([[c+x*x*(1-c),x*y*(1-c)-z*s,x*z*(1-c)+y*s],[y*x*(1-c)+z*s,c+y*y*(1-c),y*z*(1-c)-x*s],[z*x*(1-c)-y*s,z*y*(1-c)+x*s,c+z*z*(1-c)]])
def fillet(P,n=4):
    """sokszögvonal lekerekítése: P = [(r,y,sugár)] -> pontok + kifelé mutató normálok (r,y)"""
    P=[(p[0],p[1],p[2] if len(p)>2 else 0) for p in P]; out=[]
    for i,(x,y,fr) in enumerate(P):
        p=np.array([x,y])
        if i==0 or i==len(P)-1 or fr<=0:
            out.append((p,i)); continue
        a=np.array(P[i-1][:2])-p; b=np.array(P[i+1][:2])-p; la,lb=np.linalg.norm(a),np.linalg.norm(b); a/=la; b/=lb
        th=np.arccos(np.clip(a@b,-1,1))
        if th>np.pi-.02: out.append((p,i)); continue
        d=min(fr/np.tan(th/2),la*.49,lb*.49); r=d*np.tan(th/2); c=p+(a+b)/np.linalg.norm(a+b)*(r/np.sin(th/2))
        p0,p1=p+a*d,p+b*d; a0=np.arctan2(*(p0-c)[::-1]); a1=np.arctan2(*(p1-c)[::-1]); da=(a1-a0+np.pi)%TAU-np.pi
        m=max(2,int(np.ceil(n*abs(da)/(np.pi/2)))+1)
        for k in range(m): q=a0+da*k/(m-1); out.append((c+r*np.array([np.cos(q),np.sin(q)]),i))
    pts=np.array([o[0] for o in out]); keep=[0]
    for i in range(1,len(pts)):
        if np.linalg.norm(pts[i]-pts[keep[-1]])>1e-5: keep.append(i)
    return pts[keep]
def pnorm(p):
    d=np.diff(p,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-12; n=np.stack([d[:,1],-d[:,0]],1)   # felfelé haladó profilnál kifelé
    return n
def lathe(m,P,seg=64,k=METAL,n=4,hard=40,a0=0,a1=TAU,uvs=(1,1),fn=None):
    """forgástest; éles szögnél (hard fok) külön normál. fn(theta,pts)->pontok módosítása (pl. bordázat)"""
    p=fillet(P,n) if not isinstance(P,np.ndarray) else P; sn=pnorm(p); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]); L=L/L[-1]
    rows=[]   # (pont, normál, v)
    for i in range(len(p)):
        if i==0: rows.append((p[i],sn[0],L[i]))
        elif i==len(p)-1: rows.append((p[i],sn[-1],L[i]))
        else:
            c=np.clip(sn[i-1]@sn[i],-1,1)
            if np.degrees(np.arccos(c))>hard: rows.append((p[i],sn[i-1],L[i])); rows.append(None); rows.append((p[i],sn[i],L[i]))
            else: a=sn[i-1]+sn[i]; rows.append((p[i],a/np.linalg.norm(a),L[i]))
    full=abs(a1-a0-TAU)<1e-6; t=np.linspace(a0,a1,seg+1); c,s=np.sin(t),np.cos(t)
    strip=[]
    def flush():
        if len(strip)<2: strip.clear(); return
        R=np.array([q[0][0] for q in strip]); Y=np.array([q[0][1] for q in strip]); NR=np.array([q[1][0] for q in strip]); NY=np.array([q[1][1] for q in strip]); VV=np.array([q[2] for q in strip])
        a=len(strip); V=np.stack([np.outer(R,c),np.repeat(Y[:,None],seg+1,1),np.outer(R,s)],-1); N=np.stack([np.outer(NR,c),np.repeat(NY[:,None],seg+1,1),np.outer(NR,s)],-1)
        U=np.stack([np.repeat((t[None,:]-a0)/(a1-a0)*uvs[0],a,0),np.repeat(VV[:,None]*uvs[1],seg+1,1)],-1)
        f=[]; W=seg+1
        for i in range(a-1):
            for j in range(seg):
                q=[i*W+j,i*W+j+1,(i+1)*W+j+1,(i+1)*W+j]
                if R[i]>1e-6: f.append((q[0],q[1],q[2])) if R[i+1]>1e-6 else f.append((q[0],q[1],q[3]))
                if R[i]<=1e-6: f.append((q[0],q[2],q[3]))
                elif R[i+1]>1e-6: f.append((q[0],q[2],q[3]))
        m.add(V,N,U,k,f); strip.clear()
    for r in rows:
        if r is None: flush()
        else: strip.append(r)
    flush(); return m
def frames(C,closed=False,up=None):
    """párhuzamosan szállított keret egy görbén"""
    C=np.asarray(C,float); n=len(C)
    if closed: t=np.roll(C,-1,0)-np.roll(C,1,0)
    else: t=np.gradient(C,axis=0)
    t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-12
    u=np.array([0,1,0.]) if up is None else np.asarray(up,float)
    if abs(t[0]@u)>.95: u=np.array([1,0,0.])
    A=np.zeros((n,3)); a=np.cross(t[0],u); A[0]=a/np.linalg.norm(a)
    for i in range(1,n):
        v=np.cross(t[i-1],t[i]); s=np.linalg.norm(v); a=A[i-1]
        if s>1e-9: a=rot(v,np.arctan2(s,t[i-1]@t[i]))@a
        a=a-(a@t[i])*t[i]; A[i]=a/np.linalg.norm(a)
    if closed:   # záródási csavarodás elosztása
        v=np.cross(t[-1],t[0]); s=np.linalg.norm(v); a=A[-1]
        if s>1e-9: a=rot(v,np.arctan2(s,t[-1]@t[0]))@a
        ang=np.arctan2(np.cross(a,A[0])@t[0],a@A[0])
        for i in range(n): A[i]=rot(t[i],ang*i/n)@A[i]
    B=np.cross(t,A); return t,A,B
def tube(m,C,r,seg=8,k=METAL,closed=False,caps=True,uvl=1.0,rfn=None,up=None):
    """cső egy görbe mentén; r lehet tömb; rfn(u01,phi)->sugárszorzó (sodrás)"""
    C=np.asarray(C,float); n=len(C); r=np.full(n,r) if np.isscalar(r) else np.asarray(r,float); t,A,B=frames(C,closed,up)
    d=np.linalg.norm(np.diff(C,axis=0),axis=1); s=np.concatenate([[0],np.cumsum(d)]); L=s[-1]+(np.linalg.norm(C[0]-C[-1]) if closed else 0)
    if closed: C=np.vstack([C,C[:1]]); r=np.append(r,r[0]); A=np.vstack([A,A[:1]]); B=np.vstack([B,B[:1]]); t=np.vstack([t,t[:1]]); s=np.append(s,L); n+=1
    ph=np.linspace(0,TAU,seg+1); cp,sp=np.cos(ph),np.sin(ph)
    rr=r[:,None]*np.ones(seg+1)
    if rfn is not None: rr=rr*rfn(s[:,None]/L,ph[None,:])
    D=A[:,None,:]*cp[None,:,None]+B[:,None,:]*sp[None,:,None]; V=C[:,None,:]+D*rr[...,None]
    if rfn is None and np.allclose(r,r[0]): N=D
    else:
        du=np.gradient(V,axis=0); dv=np.gradient(V,axis=1)
        if closed: du[0]=du[-1]=(V[1]-V[-2])/2
        dv[:,0]=dv[:,-1]=(V[:,1]-V[:,-2])/2
        N=np.cross(dv,du); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12; sg=np.sign((N*D).sum(-1,keepdims=True)); sg[sg==0]=1; N=N*sg
    U=np.stack([np.repeat((s/uvl)[:,None],seg+1,1),np.repeat((ph/TAU)[None,:],n,0)],-1); W=seg+1; f=[]
    for i in range(n-1):
        for j in range(seg): a,b,c,e=i*W+j,(i+1)*W+j,(i+1)*W+j+1,i*W+j+1; f+= [(a,c,b),(a,e,c)]
    f=np.array(f); 
    # körüljárás ellenőrzése
    v0,v1,v2=V.reshape(-1,3)[f[0]]; 
    if np.cross(v1-v0,v2-v0)@N.reshape(-1,3)[f[0][0]]<0: f=f[:,::-1]
    m.add(V,N,U,k,f)
    if caps and not closed:
        for e,sg in ((0,-1),(n-1,1)):
            if r[e]<1e-4: continue
            vv=np.vstack([C[e],V[e]]); nn=np.tile(t[e]*sg,(seg+2,1)); ff=[(0,1+j,2+j) if True else 0 for j in range(seg)]; ff=np.array(ff)
            if np.cross(vv[1]-vv[0],vv[2]-vv[0])@nn[0]<0: ff=ff[:,::-1]
            m.add(vv,nn,np.zeros((seg+2,2)),k,ff)
    return m
def turned(m,P,a,b,seg=12,k=METAL,n=3):
    """esztergált pálca a és b pont között; P=[(r,t,fr)] t: 0..1"""
    a,b=np.asarray(a,float),np.asarray(b,float); L=np.linalg.norm(b-a); y=(b-a)/L; x=np.cross(y,[0,0,1.]); 
    if np.linalg.norm(x)<1e-3: x=np.cross(y,[1.,0,0])
    x/=np.linalg.norm(x); z=np.cross(x,y); q=M(); lathe(q,[(p[0],p[1]*L,p[2] if len(p)>2 else 0) for p in P],seg,k,n); R=np.stack([x,y,z],1); mm=np.eye(4); mm[:3,:3]=R; mm[:3,3]=a
    return m.join(q,mm)
def ball(m,c,r,seg=16,k=METAL,sy=1.0):
    q=M(); a=np.linspace(-np.pi/2,np.pi/2,seg//2+1); p=np.stack([np.cos(a)*r,np.sin(a)*r*sy],1); p[0,0]=p[-1,0]=0; lathe(q,p,seg,k,hard=80); return m.join(q,T(c))
def circ(r,y=0,n=64,c=(0,0),a0=0): t=np.arange(n)/n*TAU+a0; return np.stack([c[0]+r*np.sin(t),np.full(n,float(y)),c[1]+r*np.cos(t)],1)
def ropew(turns): return lambda u,p: 1+.16*np.abs(np.cos((p*3-u*turns*TAU*3)/2))**.6-.10
def weld_check(m):
    v,n,u,k,f=m.arr(); a=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); s=np.einsum('ij,ij->i',a,n[f].sum(1)); return (s<0).mean(), len(f)
