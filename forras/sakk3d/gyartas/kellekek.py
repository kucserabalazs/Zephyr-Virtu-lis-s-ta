"""Paraméteres kellékek: szablya, kovás pisztoly, rózsa, horgonyérme, szigony. A fegyverek a +x irányba mutatnak, fel = +y."""
from geo import *
import figurak as fg
WOOD=13
def lap(m,P,N,U,k,ny,nx,ford=False):
    f=[]
    for i in range(ny-1):
        for j in range(nx-1): a,b,c,d=i*nx+j,i*nx+j+1,(i+1)*nx+j+1,(i+1)*nx+j; f+=[(a,b,c),(a,c,d)]
    f=np.array(f); P=np.asarray(P).reshape(-1,3); N=np.asarray(N).reshape(-1,3); e=np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]])
    if ((e*N[f[:,0]]).sum(1)<0).mean()>.5: f=f[:,::-1]
    m.add(P,N,U,k,f)
def szablya(d=0):
    m=M(); n=60 if d==0 else 20; L=2.35; t=np.linspace(0,1,n); R=3.6; a=t*L/R; cx=np.sin(a)*R; cy=(1-np.cos(a))*R*.92; tx,ty=np.cos(a),np.sin(a)*.92; q=np.hypot(tx,ty); tx/=q; ty/=q
    w=.135*(1-.18*t)*np.where(t>.80,np.sqrt(np.clip(1-((t-.80)/.2)**1.7,0,1)),1); w=np.maximum(w,.002); th=.034*(1-.55*t); sh=np.where(t>.80,((t-.8)/.2)**2*.10,0)   # a hegy a fok (felső él) felé fut
    # keresztmetszet: fok (vastag, felül), vércsatorna, él (alul)
    S=[(1.0,.0),(1.0,.75),(.86,1.0),(.70,.98),(.52,.52),(.36,.50),(.16,.92),(-.20,.80),(-1.0,.0)]; prof=np.array(S+[(p[0],-p[1]) for p in S[-2:0:-1]]+[S[0]]); V=[]
    for i in range(n):
        up=np.array([-ty[i],tx[i],0]); c=np.array([cx[i],cy[i]+0,0]); 
        for h,z in prof: V.append(c+up*(h*w[i]+sh[i]*0)+np.array([0,0,1.])*z*th[i]*min(1,w[i]/.05))
    V=np.array(V).reshape(n,len(prof),3); du=np.gradient(V,axis=0); dv=np.stack([V[:,(j+1)%(len(prof)-1)]-V[:,(j-1)%(len(prof)-1)] for j in range(len(prof))],1); N=np.cross(du,dv); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12; cc=V.mean(1,keepdims=True); 
    if ((N*(V-cc)).sum(-1)).mean()<0: N=-N
    lap(m,V,N,np.zeros((n*len(prof),2)),METAL,n,len(prof))
    if d==0:   # vésett indák a markolat felőli harmadon
        for sg in (1,-1):
            for kk in range(5):
                x0=.10+kk*.15; b=np.linspace(0,1,18); r=.040*(1-b)+.004; an=b*TAU*1.2+(0 if kk%2 else np.pi); X=x0+.075*b*0+np.cos(an)*r+.03; Y=(.02 if kk%2 else -.025)+np.sin(an)*r+(x0**2)/(2*R)*.92; tube(m,np.stack([X,Y,0*X+sg*.034],1),.0055*(1-.5*b),4,GOLD,caps=False)
    # markolat
    lathe_x=lambda P,sg,k,x=0,y=0: m.join((lambda q:(lathe(q,P,sg,k,3),q)[1])(M()),T((x,y,0),rot((0,0,1),-np.pi/2)))
    sg=20 if d==0 else 10
    lathe_x([(.0,-.02),(.10,-.02,.01),(.125,.02,.02),(.10,.06,.02),(.06,.08)],sg,GOLD,-.04)          # gallér
    g=np.linspace(0,1,30 if d==0 else 10); gc=np.stack([-.08-.62*g,-.02-.10*np.sin(g*np.pi*.9)+.0*g,0*g],1); tube(m,gc,.078+.012*np.sin(g*np.pi),12 if d==0 else 7,DARK+.3)
    ts=np.linspace(0,1,150 if d==0 else 40); an=ts*TAU*11; b=np.stack([np.interp(ts,g,gc[:,0]),np.interp(ts,g,gc[:,1])+np.cos(an)*(.080+.012*np.sin(ts*np.pi)),np.sin(an)*(.080+.012*np.sin(ts*np.pi))],1); tube(m,b,.0095,5 if d==0 else 4,GOLD)
    ball(m,(-.755,-.05,0),.105,18 if d==0 else 9,GOLD); ball(m,(-.855,-.052,0),.035,10 if d==0 else 6,GOLD)
    # kézvédő kosár és keresztvas
    u=np.linspace(0,1,34 if d==0 else 12); G=np.stack([-.03-.74*u,-.10-.30*np.sin(np.pi*u**.85)**.9+.04*u,0*u],1); G[0]=(-.03,-.05,0); G[-1]=(-.76,-.12,0); tube(m,G,.026+.012*np.sin(u*np.pi),9 if d==0 else 5,GOLD)
    for z in (-1,1): tube(m,np.stack([-.03-.55*u,-.09-.235*np.sin(np.pi*u**.8)**.9,z*.085*np.sin(np.pi*u)],1),.013,6 if d==0 else 4,GOLD)
    u=np.linspace(0,1,24 if d==0 else 9); tube(m,np.stack([-.03+.03*np.sin(u*3),.04+.26*u,0*u],1),.030*(1-.35*u),9 if d==0 else 5,GOLD); ball(m,(-.02+.02,.32,0),.045,12 if d==0 else 7,GOLD)
    qd=M(); lathe(qd,[(0,-.05),(.10,-.045,.01),(.112,-.02,.01),(.112,.02,.01),(.10,.045,.01),(0,.05)],28 if d==0 else 12,GOLD,2); m.join(qd,T((-.02,-.02,0),rot((1,0,0),np.pi/2)))
    for z in (1,-1): m.join(fg.horgony(.075,d,GOLD),T((-.02,-.015,z*.048),rot((0,1,0),0 if z>0 else np.pi)))
    return m
def pisztoly(d=0):
    m=M(); sg=18 if d==0 else 9; lx=lambda P,k,x=0,y=0,s=sg: m.join((lambda q:(lathe(q,P,s,k,3),q)[1])(M()),T((x,y,0),rot((0,0,1),-np.pi/2)))
    # cső (nyolcszögletű tő, hengeres vég, trombitás torkolat, furat)
    lx([(.0,0),(.092,0,.01),(.092,.50),(.098,.505,.005),(.098,.54,.005),(.078,.56,.01),(.066,1.38),(.074,1.385,.005),(.074,1.42,.005),(.068,1.43,.005),(.074,1.52,.03),(.092,1.555,.01),(.092,1.585,.01),(.060,1.590,.005),(.050,1.55),(.048,1.2)],GOLD,.0,.075); lx([(.048,1.2),(0,1.2)],DARK,0,.075)
    # tus
    g=np.linspace(0,1,46 if d==0 else 16); X=np.where(g<.55,1.18-g/.55*1.30,0); Y=np.where(g<.55,-.030,0); i=g>=.55; h=(g[i]-.55)/.45; X[i]=-.12-.52*np.sin(h*1.15)/np.sin(1.15)*.92; Y[i]=-.030-.42*(1-np.cos(h*1.35))/(1-np.cos(1.35)); C=np.stack([X,Y,0*X],1)
    ry=np.where(g<.55,.062+.045*np.clip(g/.55,0,1)**2,.107-.018*np.sin(np.clip((g-.55)/.45,0,1)*np.pi)); rz=np.where(g<.55,.075+.025*np.clip(g/.55,0,1)**2,.098-.012*np.sin(np.clip((g-.55)/.45,0,1)*np.pi)); t,A,B=frames(C,up=(0,0,1)); ph=np.linspace(0,TAU,(15 if d==0 else 9)); V=C[:,None]+np.cross(t,[0,0,1.])[:,None]*(np.sin(ph)[None,:,None]*ry[:,None,None])+np.array([0,0,1.])*(np.cos(ph)[None,:,None]*rz[:,None,None]); N=np.cross(t,[0,0,1.])[:,None]*(np.sin(ph)[None,:,None]/ry[:,None,None])+np.array([0,0,1.])*(np.cos(ph)[None,:,None]/rz[:,None,None]); N/=np.linalg.norm(N,axis=-1,keepdims=True); lap(m,V,N,np.stack(np.meshgrid(ph/TAU,g*4),-1).reshape(-1,2),WOOD+.4,len(g),len(ph))
    e=C[-1]; tn=t[-1]; q=M(); lathe(q,[(.100,-.05),(.118,-.035,.01),(.122,.02,.02),(.150,.07,.04),(.150,.12,.05),(.09,.175,.04),(.045,.185,.01),(.040,.205,.01),(0,.21)],sg,GOLD,3); y=tn; x=np.cross(y,[0,0,1.]); x/=np.linalg.norm(x); R=np.stack([x,y,np.cross(x,y)],1); m.join(q,T(e-tn*.02,R)); lx([(.0,0),(.086,0,.01),(.092,.02,.01),(.086,.05,.01),(0,.05)],GOLD,1.14,-.012)
    # zárlemez, kakas, serpenyő, ravaszvédő, ravasz, tölténytöm-vessző
    for z in (1,-1):
        pl=np.array([(.16,.035),(.10,.075),(-.10,.08),(-.24,.045),(-.30,-.005),(-.22,-.055),(-.05,-.075),(.10,-.06),(.17,-.01)]); zz=z*.108; c=pl.mean(0); k=len(pl); V=np.array([[c[0],c[1],zz]]+[[p[0],p[1],zz] for p in pl]); ff=[(0,1+j,1+(j+1)%k) for j in range(k)]; ff=np.array(ff); 
        if np.cross(V[ff[0][1]]-V[0],V[ff[0][2]]-V[0])[2]*z<0: ff=ff[:,::-1]
        m.add(V,np.tile([0,0,float(z)],(k+1,1)),np.zeros((k+1,2)),GOLD,ff); tube(m,np.stack([pl[:,0],pl[:,1],0*pl[:,0]+z*.102],1),.012,6 if d==0 else 4,GOLD,closed=True)
    z=.135; tube(m,[(-.13,.0,z),(-.15,.09,z),(-.12,.18,z),(-.06,.235,z),(-.005,.225,z)],np.array([.040,.034,.030,.028,.022]),9 if d==0 else 5,GOLD); tube(m,[(-.02,.255,z),(.0,.20,z),(.035,.175,z)],.020,6 if d==0 else 4,DARK); tube(m,[(-.10,.20,z),(-.15,.25,z),(-.205,.245,z)],np.array([.024,.02,.026]),7 if d==0 else 4,GOLD); ball(m,(-.13,.0,z+.01),.045,12 if d==0 else 6,GOLD)
    tube(m,[(.03,.045,z),(.07,.05,z),(.11,.045,z)],np.array([.030,.040,.026]),8 if d==0 else 5,GOLD); tube(m,[(.10,.05,z),(.085,.14,z),(.055,.21,z)],np.array([.016,.024,.028]),7 if d==0 else 4,GOLD)
    u=np.linspace(0,1,26 if d==0 else 9); tube(m,np.stack([.10-.42*u,-.085-.155*np.sin(np.pi*u**.85),0*u],1),.017+.008*np.sin(np.pi*u),7 if d==0 else 4,GOLD); tube(m,[(-.10,-.09,0),(-.105,-.15,0),(-.075,-.195,0)],.013,6 if d==0 else 4,GOLD); tube(m,[(1.45,-.018,0),(.45,-.055,0)],.018,7 if d==0 else 4,WOOD+.8); ball(m,(1.46,-.018,0),.024,8 if d==0 else 5,GOLD)
    return m
def rozsa(d=0):
    """kinyílt rózsa (Nylander-féle rózsafelület), sugár ~1; alul csészelevelek"""
    m=M(); nx,nt=(9,430) if d==0 else (7,270); x=np.linspace(0,1,nx)**.9; th=np.linspace(-2*np.pi,15*np.pi,nt); X_,TH=np.meshgrid(x,th); ph=(np.pi/2)*np.exp(-TH/(8*np.pi)); X=1-.5*((5/4)*(1-np.mod(3.6*TH,2*np.pi)/np.pi)**2-.25)**2; y=1.95653*X_**2*(1.27689*X_-1)**2*np.sin(ph); r=X*(X_*np.sin(ph)+y*np.cos(ph)); h=X*(X_*np.cos(ph)-y*np.sin(ph)); P=np.stack([r*np.sin(TH),h,r*np.cos(TH)],-1); N=np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0)); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12; N=np.where(N[...,1:2]<0,-N,N) if False else N
    c=np.stack([0*r,0*r+.2,0*r],-1); s=np.sign(((c-P)*N).sum(-1,keepdims=True).mean()); N=N*s; tone=np.clip(X_*.95,0,.95); lap(m,P,N,np.zeros((nx*nt,2)),(GOLD+tone).reshape(-1),nt,nx); lap(m,P-N*.012,-N,np.zeros((nx*nt,2)),(GOLD+tone*.8).reshape(-1),nt,nx)
    for i in range(5):
        a=i*TAU/5+.3; t=np.linspace(0,1,8 if d==0 else 4); w=.17*np.sin(np.pi*np.clip(.18+.8*t,0,1)); c=np.stack([0*t,-.05-.24*t+.30*t**3,.05+.95*t],1); P=np.stack([c+np.array([-1,0,0])*w[:,None],c+np.array([0,-.05,0]),c+np.array([1,0,0])*w[:,None]],1); R=rot((0,1,0),a); P=P@R.T; N=np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0)); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12; N*=-np.sign(N[...,1:2]+1e-9); lap(m,P,N,np.zeros((len(t)*3,2)),GOLD+.2,len(t),3); lap(m,P+[0,.012,0],-N,np.zeros((len(t)*3,2)),GOLD+.2,len(t),3)
    lathe(m,[(.0,-.16),(.10,-.14,.03),(.17,-.05,.05),(.10,.04)],14 if d==0 else 7,GOLD,2); return m
def erme(d=0):
    """álló horgonyérme (sugár 1), lapja ±z"""
    m=M(); q=M(); ns=96 if d==0 else 36; lathe(q,[(0,-.055),(.80,-.055),(.82,-.085,.01),(.965,-.085,.03),(1.0,-.05,.03),(1.0,.05,.03),(.965,.085,.03),(.82,.085,.01),(.80,.055),(0,.055)],ns,METAL,3); m.join(q,T(r=rot((1,0,0),np.pi/2))); t=np.arange(ns)/ns*TAU
    for z in (1,-1): tube(m,np.stack([np.sin(t)*.89,np.cos(t)*.89,0*t+z*.092],1),.040,7 if d==0 else 4,ROPE,closed=True,uvl=.21,up=(0,0,1)); m.join(fg.horgony(.66,d),T((0,.05,z*.058),rot((0,1,0),0 if z>0 else np.pi)))
    if d==0:
        for i in range(ns): a=i*TAU/ns; tube(m,[(np.sin(a)*1.0,np.cos(a)*1.0,-.045),(np.sin(a)*1.0,np.cos(a)*1.0,.045)],.014,4,METAL,caps=False)
    return m
def szigony(d=0):
    m=M(); sg=10 if d==0 else 6; turned(m,[(.0,0),(.030,0),(.032,.95),(.0,.95)],(-1.9,0,0),(0,0,0),sg,WOOD+.6); turned(m,[(.030,0),(.050,.02,.01),(.050,.25,.01),(.030,.35),(.022,.8),(.018,1.0)],(-.14,0,0),(.42,0,0),sg,DARK+.8,2)
    for z in (0,1): R=rot((1,0,0),z*np.pi/2); v=np.array([(.82,0,0),(.40,.115,0),(.52,.0,0),(.40,-.115,0),(.60,0,.030),(.60,0,-.030)])@R.T; ff=np.array([(0,1,4),(1,2,4),(2,3,4),(3,0,4),(1,0,5),(2,1,5),(3,2,5),(0,3,5)]); V=v[ff].reshape(-1,3); e=np.cross(V[1::3]-V[0::3],V[2::3]-V[0::3]); e/=np.linalg.norm(e,axis=1,keepdims=True); c=V.reshape(-1,3,3).mean(1)-v.mean(0); fl=(e*c).sum(1)<0; F=np.arange(len(V)).reshape(-1,3); F[fl]=F[fl][:,::-1]; e[fl]*=-1; m.add(V,np.repeat(e,3,0),np.zeros((len(V),2)),METAL,F)
    t=np.linspace(0,1,60 if d==0 else 16); tube(m,np.stack([-.40+.16*t,np.cos(t*TAU*5)*.045,np.sin(t*TAU*5)*.045],1),.014,5 if d==0 else 4,ROPE,uvl=.07); return m
