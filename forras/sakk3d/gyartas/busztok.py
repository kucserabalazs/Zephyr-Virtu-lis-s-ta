"""A két mellszobor, a sapka, a korona, a szalag és a csikóhal végleges helyen (R-egység: a talp-ív sugara 1)."""
import numpy as np
from nyers import nyers,kulso; from geo import *; from suto import *
import figurak as fg
def tr(v,s,ry,rx,rz,t): R=rot((0,1,0),np.radians(ry))@rot((1,0,0),np.radians(rx))@rot((0,0,1),np.radians(rz)); return (v*s)@R.T+np.array(t)
def alap(v,s,y0,sz=.03):
    """talpszelet közepe az origóba, alja y0 magasságba"""
    b=v[:,1].min(); q=v[(v[:,1]>b+.01)&(v[:,1]<b+sz)]; c=(q.max(0)+q.min(0))/2; print('   talpszelet fel-meretek',np.round((q.max(0)-q.min(0))/2*s,3)); return lambda p:(p-np.array([c[0],b,c[2]]))*s+np.array([0,y0,0])
SK,SQ=3.30,3.46; YB=1.505
def kapitany():
    v,f=kulso(*nyers('kapitany-nyers-trellis2')); A=alap(v,SK,YB); c,cf=nyers('sapka-nyers-direct3dv3'); cap=tr(c,.555,-27,-7,4,(.030,.452,-.030)); return dict(v=A(v),f=f,sapka_raw=c,sapka=A(cap),sf=cf,A=A)
CRO=(.365,-30,-19,4,(.016,.462,-.072))
def kiralyno():
    v,f=nyers('kiralyno-nyers-direct3dv3'); A=alap(v,SQ,YB); c,cf=nyers('korona-nyers-direct3dv3'); return dict(v=A(v),f=f,korona_raw=c,korona=A(tr(c,*CRO)),kf=cf,A=A)
def szalag(q,d=0,w=.155,also=False):
    """vörös díszszalag: ferde síkmetszet mentén a testre simul; arany szegéllyel, alul horgonyos medállal"""
    A=q['A']; B=Fa(q['v'],q['f']); a=A(np.array([[.262,-.052,-.035]]))[0]; b=A(np.array([[-.100,-.322,.095]]))[0]          # váll teteje, elöl lent
    c=(a+b)/2; u=norm(a-b); z=np.array([0,0,1.]); z=norm(z-(z@u)*u+np.array([.0,.12,0])); z=norm(z-(z@u)*u); nrm=np.cross(z,u); O=c-z*.36   # a sík: u és z feszíti ki, a szalag szélessége az nrm irány
    n=150 if d==0 else 56; m=9 if d==0 else 4; ph=np.arange(n)/n*TAU; ss=np.linspace(-1,1,m)*w; R=np.zeros((n,m)); Dd=np.stack([np.cos(ph)[:,None]*u+np.sin(ph)[:,None]*z]*m,1); Oo=O+ss[None,:,None]*nrm+np.zeros((n,1,1)); far=6.
    t,di,_=B.sugar((Oo+Dd*far).reshape(-1,3),(-Dd).reshape(-1,3),far); R=np.where(t>=0,far-di,np.nan).reshape(n,m)
    for j in range(m):   # hiányok + burkoló simítás (a szalag a mélyedések felett feszül)
        r=R[:,j]; ok=~np.isnan(r); r=np.interp(np.arange(n),np.arange(n)[ok],r[ok],period=n); k=max(3,n//18); e=np.stack([np.roll(r,i)-abs(i)/k*.10*0 for i in range(-k,k+1)],0); hull=np.max(e*np.cos(np.arange(-k,k+1)/n*TAU)[:,None],0); g=np.exp(-.5*(np.arange(-k,k+1)/(k*.55))**2); g/=g.sum(); hull=sum(np.roll(hull,i)*gg for i,gg in zip(range(-k,k+1),g)); R[:,j]=np.maximum(r,hull*.985+.0)
    R=.25*np.roll(R,1,0)+.5*R+.25*np.roll(R,-1,0); R=R*.55+R.mean(1,keepdims=True)*.45; R=np.maximum(R,0)+.030; R+=.012*np.cos(np.linspace(-np.pi,np.pi,m))[None,:]*1.0
    P=O+ss[None,:,None]*nrm+Dd*R[...,None]; o=M(); W=m; fc=[]
    for i in range(n):
        for j in range(m-1): p0,p1,p2,p3=i*W+j,((i+1)%n)*W+j,((i+1)%n)*W+j+1,i*W+j+1; fc+=[(p0,p1,p2),(p0,p2,p3)]
    fc=np.array(fc); V=P.reshape(-1,3); N=csn(V,fc); 
    if (N*Dd.reshape(-1,3)).sum(1).mean()<0: fc=fc[:,::-1]; N=-N
    o.add(V,N,np.stack([np.repeat(ph/TAU*8,m),np.tile(np.linspace(0,1,m),n)],1),RED+.5,fc); V2=V-N*.030; o.add(V2,-N,np.zeros((len(V),2)),RED+.2,fc[:,::-1])
    for j in (0,m-1): tube(o,P[:,j],.021 if d==0 else .024,7 if d==0 else 4,METAL,closed=True)
    if d==0:
        for s in (.68,-.68): jj=(s+1)/2*(m-1); j0=int(jj); tube(o,P[:,j0]*(1-jj+j0)+P[:,min(j0+1,m-1)]*(jj-j0)+N.reshape(n,m,3)[:,j0]*.004,.0085,4,METAL,closed=True)
    # medál a szalag alsó végén
    i=int(np.argmin(np.linalg.norm(P[:,m//2]-b,axis=1))); p=P[i,m//2]; nn=norm(N.reshape(n,m,3)[i,m//2]+np.array([0,.05,0])); x=norm(np.cross([0,1,0],nn)); y=np.cross(nn,x); q_=M(); ns=36 if d==0 else 14; rr=.165; tt=np.arange(ns)/ns*TAU
    lathe(q_,[(rr,-.05),(rr,.012,.01),(rr-.02,.030,.01),(rr-.035,.022,.005),(rr-.045,.012),(0,.016)],ns,METAL,2); mm=M(); mm.join(q_,T(r=rot((1,0,0),np.pi/2))); tube(mm,np.stack([np.sin(tt)*(rr-.008),np.cos(tt)*(rr-.008),0*tt+.024],1),.016,6 if d==0 else 4,ROPE,closed=True,uvl=.09,up=(0,0,1)); mm.join(fg.horgony(.105,d),T((0,0,.022)))
    MM=np.eye(4); MM[:3,:3]=np.stack([x,y,nn],1); MM[:3,3]=p+nn*.018; o.join(mm,MM); return o
