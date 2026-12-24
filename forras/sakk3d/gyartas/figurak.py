"""A kikötőbak, a kormánykerék, a világítótorony és a közös talp – a ChatGPT-méretlap (sakk-harom-figura-lap.png) kimért arányai szerint."""
from geo import *
RY=1.03   # a zománcsáv sugara
def hajlit(q,r=RY):
    """síkban (x,y,mélység) megépített díszt a hengeres sávra hajlít, 4 irányban"""
    v,n,u,k,f=q.arr(); a=v[:,0]/r; R=r+v[:,2]; V=np.stack([np.sin(a)*R,v[:,1],np.cos(a)*R],1); N=np.stack([np.cos(a)*n[:,0]+np.sin(a)*n[:,2],n[:,1],-np.sin(a)*n[:,0]+np.cos(a)*n[:,2]],1); o=M(); o.add(V,N,u,k,f); return o
def horgony(s=1.0,d=0,k=METAL,lap=.55):
    """domború horgony: s = fél magasság"""
    q=M(); g=8 if d==0 else 5; w=.085*s
    def cs(P,r,kk=g,caps=True): tube(q,np.array(P,float),r,kk,k,caps=caps,up=(0,0,1))
    cs([(0,.62*s,0),(0,.2*s,0),(0,-.35*s,0),(0,-.86*s,0)],np.array([.8,.95,1.15,.7])*w)          # szár
    cs([(-.40*s,.46*s,0),(-.3*s,.46*s,0),(0,.46*s,0),(.3*s,.46*s,0),(.40*s,.46*s,0)],np.array([.8,.62,.9,.62,.8])*w)   # kereszt
    if d==0:
        for sg in (-1,1): ball(q,(sg*.42*s,.46*s,0),w*1.15,8,k)
    t=np.linspace(0,TAU,(12 if d==0 else 7)+1)[:-1]; tube(q,np.stack([np.sin(t)*.145*s,.77*s+np.cos(t)*.145*s,0*t],1),.052*s,g if d==0 else 4,k,closed=True,up=(0,0,1))   # karika
    a=np.linspace(-1.12,1.12,13 if d==0 else 7); P=np.stack([np.sin(a)*.70*s,-.86*s+(1-np.cos(a))*.74*s,0*a],1); cs(P,w*(1.15-.35*np.abs(a)/1.12))   # karok
    for sg in (-1,1):   # kapák
        b=np.array([sg*.66*s,-.86*s+.43*s,0]); tip=b+np.array([sg*.08,.34,0])*s; l=b+np.array([sg*.16,-.06,0])*s; r=b+np.array([-sg*.24,.09,0])*s; z=np.array([0,0,w*1.1]); 
        for A,B in ((tip,l),(l,r),(r,tip)):
            v=np.array([A,B,b*.6+tip*.4+z]); 
            nn=np.cross(v[1]-v[0],v[2]-v[0]); 
            if nn[2]<0: v=v[[1,0,2]]; nn=-nn
            q.add(v,np.tile(nn/np.linalg.norm(nn),(3,1)),np.zeros((3,2)),k,[(0,1,2)])
    v,n,u,kk,f=q.arr(); v=v*[1,1,lap]; n=n/[1,1,lap]; n/=np.linalg.norm(n,axis=1,keepdims=True); o=M(); o.add(v,n,u,kk,f); return o
def talp(d=0,irany=4):
    m=M(); sg=88 if d==0 else 36; nf=4 if d==0 else 2
    lathe(m,[(0,.0),(1.09,.0,.03),(1.15,.05,.06),(1.15,.27,.06),(1.10,.335,.04),(1.045,.36,.02),(1.02,.365)],sg,METAL,nf)
    lathe(m,[(RY,.36),(RY,.93)],sg,NAVY,uvs=(4,1))
    for y in (.415,.875): tube(m,circ(1.045,y,sg),.044,8 if d==0 else 5,ROPE,closed=True,uvl=.21)
    lathe(m,[(1.02,.915),(1.055,.93,.02),(1.075,.965,.04),(1.075,1.055,.05),(1.015,1.11,.04),(.99,1.13,.02),(.985,1.19,.04),(.945,1.235,.03),(.90,1.245,.0)],sg,METAL,nf)
    c=.652
    for i in range(irany):
        ns=44 if d==0 else 20; q=M(); t=np.arange(ns)/ns*TAU; tube(q,np.stack([np.sin(t)*.292,c+np.cos(t)*.292,0*t+.076],1),.036,7 if d==0 else 4,ROPE,closed=True,uvl=.185,up=(0,0,1))
        rr=np.array([0,.10,.20,.292]); zz=np.array([.084,.082,.076,.060]); V=np.concatenate([np.stack([np.sin(t)*r,c+np.cos(t)*r,0*t+z],1) for r,z in zip(rr,zz)]); fc=[]
        for g in range(3):
            for j in range(ns): a0,a1,b0,b1=g*ns+j,g*ns+(j+1)%ns,(g+1)*ns+j,(g+1)*ns+(j+1)%ns; fc+=[(a0,b0,b1),(a0,b1,a1)]
        q.add(V,np.tile([0,0,1.],(len(V),1)),V[:,:2],NAVY,np.array(fc)[:,::-1])
        w=M(); lathe(w,[(.300,-.06),(.300,.076)],ns,METAL); q.join(w,T((0,c,0),rot((1,0,0),np.pi/2)))
        q.join(horgony(.222,d),T((0,c-.004,.090)))
        o=hajlit(q); m.join(o,T(r=rot((0,1,0),i*TAU/irany)))
    return m
def fedo(m,r,y,sg,k=METAL): lathe(m,[(r,y),(0,y)],sg,k)
# ------------------------------------------------ kikötőbak
def bak_profil(): return [(.92,1.244),(.865,1.255,.03),(.815,1.30,.05),(.815,1.395,.05),(.745,1.455,.03),(.665,1.495,.03),(.605,1.55,.06),(.52,1.72,.35),(.455,1.95,.5),(.455,2.12,.5),(.49,2.30,.3),(.575,2.45,.2),(.70,2.56,.09),(.748,2.685,.14),(.70,2.83,.14),(.52,2.94,.25),(.20,2.985,.2),(0,2.992)]
def bak(d=0):
    m=M(); sg=80 if d==0 else 28; nf=5 if d==0 else 2; P=bak_profil(); lathe(m,P,sg,METAL,nf)
    lathe(m,[(.085,2.985),(.085,3.0,.01),(.06,3.02,.02),(0,3.03)],16 if d==0 else 8,METAL,2)
    for s in (-1,1): turned(m,[(.12,0),(.12,.10,.02),(.088,.16,.02),(.080,.50,.05),(.105,.56,.02),(.105,.62,.02),(.085,.65,.02),(.13,.71,.06),(.158,.83,.09),(.12,.96,.08),(0,1.0)],(s*.36,2.10,0),(s*.905,2.10,0),16 if d==0 else 8,METAL,3 if d==0 else 1)
    return m
def szar_r(P,y):
    p=fillet(P,6); i=np.argsort(p[:,1]); return np.interp(y,p[i,1],p[i,0])
def spiral_kotel(P,y0,y1,fordulat,r,n,a0=0,kilog=.8,ferde=.0):
    t=np.linspace(0,1,n); a=a0+t*fordulat*TAU; y=y0+(y1-y0)*t+ferde*np.sin(a); R=szar_r(P,y)+r*kilog; e=np.minimum(1,np.minimum(t,1-t)*n/5); R=R-(1-e)*r*1.6
    return np.stack([np.sin(a)*R,y,np.cos(a)*R],1)
def bak_kotel(d=0):
    m=M(); C=spiral_kotel(bak_profil(),1.545,1.80,2.35,.075,160 if d==0 else 46,2.6,ferde=.045); tube(m,C,.075,10 if d==0 else 5,ROPE,uvl=.36); return m
# ------------------------------------------------ kormánykerék
YC=3.68
def oszlop_profil(): return [(.92,1.244),(.845,1.26,.03),(.80,1.31,.04),(.80,1.42,.04),(.765,1.465,.02),(.70,1.50,.03),(.665,1.55,.03),(.60,1.64,.2),(.535,1.78,.4),(.48,1.95,.4),(.455,2.12,.3),(.445,2.42,.0),(.49,2.445,.02),(.495,2.50,.03),(.485,2.55,.02),(.425,2.575,.02),(.42,2.61,.02),(.455,2.635,.02),(.455,2.69,.02),(.36,2.72,.02),(.33,2.745,.02),(.33,2.84,.01),(0,2.842)]
def oszlop(d=0):
    m=M(); sg=72 if d==0 else 26; lathe(m,oszlop_profil(),sg,METAL,4 if d==0 else 2); P=oszlop_profil()
    tube(m,spiral_kotel(P,2.12,2.37,2.4,.078,150 if d==0 else 44,1.2,ferde=.035),.078,10 if d==0 else 5,ROPE,uvl=.37)
    tube(m,spiral_kotel(P,2.16,1.62,.62,.070,56 if d==0 else 18,-1.9,kilog=1.05),.070,10 if d==0 else 5,ROPE,uvl=.34); return m
def kerek(d=0):
    """a kerék a saját középpontja körül, tengelye z (a koszorú, küllők, agy, 8 fogantyú; a felső a gömbös csúcsdísz)"""
    m=M(); sg=96 if d==0 else 36; nf=3 if d==0 else 1; X=rot((1,0,0),np.pi/2); q=M()
    ring=[(.655,0),(.655,-.075,.02),(.685,-.105,.02),(.735,-.105,.0),(.745,-.092,.0),(.805,-.092,.0),(.815,-.105,.0),(.862,-.105,.02),(.895,-.07,.03),(.895,.07,.03),(.862,.105,.02),(.815,.105,.0),(.805,.092,.0),(.745,.092,.0),(.735,.105,.0),(.685,.105,.02),(.655,.075,.02),(.655,0)] if d==0 else [(.655,0),(.655,-.09,.02),(.70,-.105,.0),(.87,-.105,.02),(.895,-.07,.02),(.895,.07,.02),(.87,.105,.02),(.70,.105,.0),(.655,.09,.02),(.655,0)]
    lathe(q,ring,sg,METAL,nf)
    lathe(q,[(0,-.215),(.075,-.21,.03),(.115,-.18,.02),(.125,-.155,.01),(.175,-.15,.02),(.195,-.12,.02),(.255,-.115,.02),(.29,-.085,.03),(.29,.085,.03),(.255,.115,.02),(.195,.12,.02),(.175,.15,.02),(.125,.155,.01),(.115,.18,.02),(.075,.21,.03),(0,.215)],40 if d==0 else 18,METAL,nf)
    m.join(q,T(r=X))
    for i in range(8):
        a=i*TAU/8; D=np.array([np.sin(a),np.cos(a),0])
        turned(m,[(.062,0),(.062,.10),(.088,.16,.02),(.088,.22,.02),(.066,.28,.02),(.058,.40,.05),(.085,.52,.03),(.10,.62,.03),(.10,.70,.03),(.066,.78,.02),(.062,1.0)],D*.27,D*.67,12 if d==0 else 6,METAL,nf)
        for s in (-1,1): ball(m,D*.775+np.array([0,0,s*.092]),.04,10 if d==0 else 5,METAL,1)
        if i==0: continue
        turned(m,[(.085,0),(.085,.045),(.118,.07,.02),(.118,.13,.02),(.078,.17,.02),(.062,.27,.08),(.092,.43,.1),(.148,.62,.14),(.165,.78,.12),(.125,.94,.09),(0,1.0)],D*.885,D*1.455,18 if d==0 else 8,METAL,4 if d==0 else 2)
    # csúcsdísz gömbbel (a felső fogantyú helyén)
    lathe(m,[(.19,.86),(.205,.875,.01),(.205,.93,.02),(.155,.965,.02),(.135,1.00,.02),(.135,1.06,.02),(.20,1.09,.02),(.205,1.13,.03),(.165,1.165,.02),(.115,1.19,.02),(.115,1.215,.02),(.155,1.235,.02),(.155,1.27,.02),(.10,1.29,.01),(.10,1.31,.0)],28 if d==0 else 12,METAL,nf)
    ball(m,(0,1.50,0),.258,30 if d==0 else 14,METAL); lathe(m,[(.05,1.745),(.05,1.765),(.062,1.80,.03),(.03,1.845,.02),(0,1.85)],12 if d==0 else 6,METAL,2)
    return m
# ------------------------------------------------ világítótorony
def torony_r(y): return np.interp(y,[1.24,1.50,2.0,2.3,2.9,3.0],[.86,.80,.705,.655,.60,.585])
def torony(d=0):
    m=M(); sg=64 if d==0 else 26; nf=3 if d==0 else 1
    sz=lambda a,b,k,p=0: lathe(m,np.array([(torony_r(y)+p,y) for y in np.linspace(a,b,6 if d==0 else 3)]),sg,k)
    sz(1.24,2.045,METAL); lathe(m,[(torony_r(2.03),2.035),(torony_r(2.05)+.014,2.045,.004),(torony_r(2.07)+.014,2.075,.004),(torony_r(2.08),2.085)],sg,METAL,2)
    sz(2.08,2.485,RED,.003); lathe(m,[(torony_r(2.48),2.48),(torony_r(2.5)+.014,2.49,.004),(torony_r(2.52)+.014,2.52,.004),(torony_r(2.53),2.53)],sg,METAL,2); sz(2.525,3.0,METAL)
    lathe(m,[(.585,2.985),(.625,2.995,.01),(.632,3.03,.02),(.61,3.065,.01),(.632,3.09,.02),(.62,3.13,.01),(.598,3.145,.01),(.602,3.24,.05),(.64,3.34,.1),(.72,3.40,.05),(.80,3.415,.01),(.822,3.43,.01),(.822,3.49,.02),(.80,3.505,.01),(.47,3.508)],sg,METAL,nf)
    nk=16 if d==0 else 10
    for i in range(nk):   # tartókonzolok a körerkély alatt
        a=(i+.5)*TAU/nk; q=M(); c=np.array([(.60,3.13),(.625,3.25),(.68,3.34),(.775,3.40)]); w=.036
        for s in (-1,1):
            P=np.array([(s*w,y,r) for r,y in c]+[(s*w,3.415,.60)]); nn=np.tile([s,0,0.],(5,1)); q.add(P,nn,np.zeros((5,2)),METAL,[(4,0,1),(4,1,2),(4,2,3)] if s<0 else [(4,1,0),(4,2,1),(4,3,2)])
        for (r0,y0),(r1,y1) in zip(c[:-1],c[1:]):
            n=np.array([0,-(r1-r0),(y1-y0)]); n/=np.linalg.norm(n); q.add([(-w,y0,r0),(w,y0,r0),(w,y1,r1),(-w,y1,r1)],np.tile(n,(4,1)),np.zeros((4,2)),METAL,[(0,1,2),(0,2,3)])
        m.join(q,T(r=rot((0,1,0),a)))
    np_=20 if d==0 else 12   # korlát
    for y,r in ((3.785,.021),(3.655,.011),(3.525,.011)): tube(m,circ(.785,y,48 if d==0 else 24),r,6 if d==0 else 4,METAL,closed=True)
    for i in range(np_): a=i*TAU/np_; x,z=np.sin(a)*.785,np.cos(a)*.785; tube(m,[(x,3.50,z),(x,3.79,z)],.0135,5 if d==0 else 4,METAL,caps=False)
    if d==0:
        for i in range(0,np_,2): a=i*TAU/np_; ball(m,(np.sin(a)*.785,3.815,np.cos(a)*.785),.028,8,METAL)
    # lámpaház
    lathe(m,[(.50,3.505),(.50,3.62,.01),(.475,3.645,.01),(.44,3.65)],sg,METAL,nf)
    lens=[(.0,3.66),(.20,3.66)]; 
    for j in range(7 if d==0 else 3): y=3.68+(.44/(7 if d==0 else 3))*j; h=.44/(7 if d==0 else 3); b=.30-.10*abs((y+h/2-3.90)/.22)**2; lens+=[(b,y+.004),(b+.022,y+h*.5),(b,y+h-.004)]
    lens+=[(.18,4.13),(0,4.13)]; lathe(m,lens,28 if d==0 else 12,LAMP,1,hard=25)
    nm=8
    for i in range(nm): a=(i+.5)*TAU/nm; x,z=np.sin(a)*.468,np.cos(a)*.468; tube(m,[(x,3.63,z),(x,4.16,z)],.020,5 if d==0 else 4,METAL,caps=False)
    if d==0: tube(m,circ(.468,3.90,40),.010,5,METAL,closed=True)
    lathe(m,[(.44,4.14),(.60,4.15,.01),(.625,4.175,.02),(.625,4.215,.02),(.60,4.245,.02),(.575,4.255,.01),(.575,4.295,.01),(.54,4.31)],sg,METAL,nf)
    K=np.array([(.565,4.295),(.535,4.365),(.485,4.44),(.415,4.515),(.325,4.585),(.225,4.645),(.115,4.70)]); lathe(m,K,sg,RED)
    for i in range(8): a=(i+.5)*TAU/8; tube(m,np.stack([np.sin(a)*(K[:,0]+.004),K[:,1]+.004,np.cos(a)*(K[:,0]+.004)],1),.017,6 if d==0 else 4,METAL,caps=False)
    lathe(m,[(.15,4.675),(.155,4.70,.01),(.155,4.735,.02),(.09,4.765,.02),(.075,4.79,.01),(.11,4.815,.01),(.11,4.84,.01),(.06,4.86)],20 if d==0 else 10,METAL,2); ball(m,(0,4.965,0),.132,20 if d==0 else 10,METAL); lathe(m,[(.03,5.09),(.045,5.12,.02),(.03,5.16,.02),(0,5.165)],10 if d==0 else 6,METAL,2)
    # ablakok elöl-hátul (3 magasságban), oldalt egy
    for a,ys in ((0,(1.86,2.285,2.735)),(np.pi,(1.86,2.285,2.735)),(np.pi/2,(2.285,)),(-np.pi/2,(2.285,))):
        for y in ys: m.join(ablak(d),T((0,y,0),rot((0,1,0),a))@T((0,0,torony_r(y)+.002),rot((1,0,0),-.13)))
    return m
def ablak(d=0):
    q=M(); w,h=.066,.075; t=np.linspace(0,np.pi,9 if d==0 else 5); iv=np.stack([np.cos(t)*w,h+np.sin(t)*w,0*t],1); P=np.vstack([[(w,-h-.02,0)],iv,[(-w,-h-.02,0)]])
    q.add(np.vstack([[0,0,.006],P+[0,0,.006]]),np.tile([0,0,1.],(len(P)+1,1)),np.vstack([[.5,.5],P[:,:2]*4+.5]),GLASS,[(0,i,i+1) for i in range(1,len(P))]+[(0,len(P),1)])
    tube(q,P*[1.18,1.1,1]+[0,0,.012],.017,6 if d==0 else 4,METAL,up=(0,0,1)); tube(q,[(-w*1.6,-h-.03,.016),(w*1.6,-h-.03,.016)],.021,6 if d==0 else 4,METAL,up=(0,0,1))
    if d==0: tube(q,[(0,-h,.012),(0,h+w,.012)],.0065,4,METAL,caps=False); tube(q,[(-w,.0,.012),(w,.0,.012)],.0065,4,METAL,caps=False); tube(q,[(-w,h,.012),(w,h,.012)],.0065,4,METAL,caps=False)
    return q
def zaj(p,seed=0):
    r=np.random.RandomState(seed); s=0
    for o in range(5): f=1.3*1.9**o; w=r.normal(size=(3,3))*f; ph=r.uniform(0,TAU,3); s=s+np.sin(p@w.T+ph).prod(1)/1.75**o
    return s
def ico(n):
    import trimesh; q=trimesh.creation.icosphere(subdivisions=n); return np.array(q.vertices),np.array(q.faces)
def szikla(m,c,r,seed,d=0,sq=(1,.8,1),yaw=None):
    """lekerekített, lapolt kődarab"""
    v,fc=ico(3 if d==0 else 1); rs=np.random.RandomState(seed); w=v.copy(); k=9.
    H=[(q/np.linalg.norm(q),rs.uniform(.66,.90)) for q in rs.normal(size=(12,3))]
    D=np.stack([w@n/h for n,h in H],1); s=np.log(np.exp(k*np.maximum(D,0)).sum(1)/len(H)*2.2+1e-9)/k; w=w/np.maximum(s,.80)[:,None]*.95      # sima "legszorosabb sík" = kopott élek
    w=w*(1+.022*zaj(v*2.2,seed)[:,None]); w=w*r*np.array(sq); a=rot((0,1,0),rs.uniform(0,TAU) if yaw is None else yaw)@rot((0,0,1),rs.uniform(-.25,.25)); w=w@a.T+c; tint=rs.uniform(.05,.95)
    if d==0:
        e=np.cross(w[fc[:,1]]-w[fc[:,0]],w[fc[:,2]]-w[fc[:,0]]); N=np.zeros_like(w)
        for i in range(3): np.add.at(N,fc[:,i],e)
        N/=np.linalg.norm(N,axis=1,keepdims=True); m.add(w,N,w[:,[0,1]],STONE+tint*.99,fc)
    else:
        e=np.cross(w[fc[:,1]]-w[fc[:,0]],w[fc[:,2]]-w[fc[:,0]]); N=np.zeros_like(w)
        for i in range(3): np.add.at(N,fc[:,i],e)
        N/=np.linalg.norm(N,axis=1,keepdims=True); m.add(w,N,w[:,[0,1]],STONE+tint*.99,fc)
# szög, sugár, méret, magasság-arány, emelés
SZ=[(-.42,.80,.33,.82,0),(.13,.86,.31,.70,0),(.62,.80,.36,.92,0),(1.12,.86,.29,.72,0),(1.62,.80,.34,.95,.02),(2.15,.85,.30,.75,0),(2.72,.80,.35,.90,0),(3.25,.86,.30,.72,0),(3.80,.80,.34,.92,0),(4.32,.85,.29,.75,0),(4.85,.80,.33,.88,0),(5.38,.86,.28,.72,0),(-.62,.70,.30,1.0,.22),(.78,.71,.27,1.0,.20),(1.75,.70,.25,1.0,.20),(2.55,.70,.28,1.05,.22),(3.62,.70,.26,1.0,.20),(4.45,.70,.25,1.0,.20)]
def sziklak(d=0):
    m=M(); lathe(m,[(.90,1.243),(.6,1.30),(.5,1.32)],24,STONE+.4)
    for i,(a,r,s,h,y) in enumerate(SZ): szikla(m,(np.sin(a)*(r-.04),1.235+s*h*.62+y,np.cos(a)*(r-.04)),s*.94,10+i,d,(1.08,h,.86),a)
    return m
def bokor(d=0):
    """göndör levelű bokor: ágvégi levélrózsák"""
    m=M(); rs=np.random.RandomState(4); c0=np.array([np.sin(-1.02)*.74,1.60,np.cos(-1.02)*.74]); n=46 if d==0 else 15; pts=[]
    while len(pts)<n:
        a=rs.normal(size=3); a/=np.linalg.norm(a)
        if a[1]<-.35: continue
        p=c0+a*np.array([.285,.30,.265])*rs.uniform(.80,1.08)
        if all(np.linalg.norm(p-q[0])>.082 for q in pts) or rs.rand()<.03: pts.append((p,a))
    for p,a in pts:
        k=9 if d==0 else 5; s=np.cross(a,[.3,1,.2]); s/=np.linalg.norm(s); t=np.cross(a,s); sz=rs.uniform(.8,1.2)*(.098 if d==0 else .150); tn=rs.uniform(0,.9)
        for j in range(k):
            f_=j/k*TAU*1.62; up=.25+.75*j/k; u=(s*np.cos(f_)+t*np.sin(f_))*(1-.45*up)+a*up*.9; u/=np.linalg.norm(u); w=np.cross(a,u); w/=np.linalg.norm(w)+1e-9; nn=np.cross(u,w); nn=nn if nn@a>0 else -nn; L=sz*(1.05-.35*j/k); N=nn*.6+a*.5; N/=np.linalg.norm(N)
            if d==0: v=np.array([p,p+u*L*.35+w*L*.30,p+u*L*.70+w*L*.40+nn*L*.10,p+u*L*1.02+nn*L*.02,p+u*L*.70-w*L*.40+nn*L*.10,p+u*L*.35-w*L*.30,p+u*L*.62-nn*L*.06]); ff=[(0,1,6),(1,2,6),(2,3,6),(3,4,6),(4,5,6),(5,0,6)]
            else: v=np.array([p,p+u*L*.6+w*L*.42,p+u*L,p+u*L*.6-w*L*.42]); ff=[(0,1,2),(0,2,3)]
            ff=np.array(ff); e=np.cross(v[ff[0][1]]-v[ff[0][0]],v[ff[0][2]]-v[ff[0][0]]); ff=ff if e@N>0 else ff[:,::-1]
            m.add(v,np.tile(N,(len(v),1)),np.zeros((len(v),2)),LEAF+tn,ff)
    return m
# ------------------------------------------------ mellszobrok és csikóhal talapzata
def szobortalp(d=0,r=.74):
    m=M(); sg=80 if d==0 else 30; lathe(m,[(.92,1.244),(.905,1.255,.01),(.86,1.285,.10),(r+.045,1.40,.12),(r+.035,1.425,.02),(r+.075,1.445,.02),(r+.075,1.495,.03),(r+.02,1.515,.02),(r-.03,1.53,.02),(0,1.53)],sg,METAL,5 if d==0 else 2); return m
HULL=11
_hv={}
def hullam_test(d=0):
    """a hullámgyűrű egy darabból: térfogati (távolságmezős) modell, visszabukó tarajokkal; (csúcs, normál, fehérség, háromszög)"""
    if d in _hv: return _hv[d]
    from skimage.measure import marching_cubes; import fast_simplification as fs; from scipy.spatial import cKDTree; from scipy.ndimage import map_coordinates; import trimesh
    r0=.68; L=TAU*r0; h=.0105 if d==0 else .015; nx=int(L/h); hx=L/nx; X,Y,Z=np.meshgrid(np.arange(nx)*hx,np.arange(-.13,.62,h),np.arange(-.235,.25,h),indexing='ij'); F=.015+Y+.018*np.cos(X/L*TAU*11+Z*5)*np.cos(Z*8); F=np.maximum(F,np.abs(Z)-.215); FE=np.full_like(F,.10)+.0; BE=np.full_like(F,.05)
    smin=lambda a,b,k: -np.log(np.exp(-a/k)+np.exp(-b/k))*k
    H=[(.12,1.35),(.92,.98),(1.62,1.18),(2.40,.90),(3.10,1.02),(3.84,.86),(4.52,1.0),(5.28,1.10)]
    for a0,s in H:
        # középvonal: hosszan emelkedő hát -> előrebukó, becsavarodó taraj
        a=np.linspace(0,1,60); th=np.pi*.80-a*(1.18*TAU); r=.170*(1-a)**.72+.012; cx,cy=.05,.200; sq=.86; x=cx+np.cos(th)*r; y=cy+np.sin(th)*r*sq+.03*(1-a)
        k=24; q=np.linspace(0,1,k)[:-1]; bx=-.56+(x[0]+.56)*q; by=-.05+(y[0]+.05)*(q**1.9*.80+.20*q**5); x=np.concatenate([bx,x])*s; y=np.concatenate([by,y])*s; nq=len(x); u_=np.arange(nq)/(nq-1); q0=(k-1)/nq; qq=np.clip((u_-q0)/(1-q0),0,1)
        t=s*np.where(u_<q0,.022+.016*u_/q0,.038*(1-qq)**.45+.010); w=np.minimum(.210,s*np.where(u_<q0,.205-.045*u_/q0,.160*(1-qq)**.55+.016))
        dx=(X-a0*r0+L/2)%L-L/2; sel=(dx>-.60*s)&(dx<.34*s); px,py,pz=dx[sel],Y[sel],Z[sel]; best=np.full(len(px),9.); fe=np.zeros(len(px)); wr=np.zeros(len(px))
        for i in range(0,nq-1):
            ex,ey=x[i+1]-x[i],y[i+1]-y[i]; u=np.clip(((px-x[i])*ex+(py-y[i])*ey)/(ex*ex+ey*ey+1e-12),0,1); D=np.hypot(px-x[i]-u*ex,py-y[i]-u*ey); tt=t[i]*(1-u)+t[i+1]*u; ww=w[i]*(1-u)+w[i+1]*u; e=(np.sqrt((D/tt)**2+(np.abs(pz)/ww)**4+1e-9)-1)*tt; m_=e<best; best[m_]=e[m_]; fe[m_]=u_[i]; wr[m_]=(np.abs(pz)/ww)[m_]
        # a hát alatti tömör víztest: a hátvonal alatt, a homlokoldalon homorúan bevágva
        it=np.argmax(y[:k+20]); hy=np.interp(px,x[:it+1],y[:it+1],left=-.06,right=-.06); fr=x[k-2]+.02*s+.10*s*np.clip(1-py/(.30*s),0,1)**2; body=np.maximum(np.maximum(py-hy,np.abs(pz)-(min(.195*s,.208)-.10*np.clip(py,0,1))),(px-fr)*.8)
        G=smin(best,body*.85,.010); F[sel]=smin(F[sel],G,.020); m2=G<BE[sel]; f0=FE[sel]; edge=np.clip((wr-.62)/.25,0,1); tip=np.clip((fe-.60)/.18,0,1); cs=np.clip((fe-q0*.55)/(q0*.5),0,1); val=np.clip(np.maximum(tip,edge*cs)+.30*(np.sin(pz*62/s+1.)>.55)*np.clip((fe-.10)/.2,0,1),0,1); f0[m2]=.05+.95*val[m2]; FE[sel]=f0; b0=BE[sel]; b0[m2]=G[m2]; BE[sel]=b0
    F2=np.concatenate([F,F[:1]],0); v,fc,_,_=marching_cubes(F2,0.,spacing=(hx,h,h)); O=np.array([0,-.13,-.235]); v=v+O; A=v[:,0]/r0; R=r0+v[:,2]
    t_=trimesh.Trimesh(np.stack([np.sin(A)*R,v[:,1]+1.355,np.cos(A)*R],1),fc,process=False); t_.merge_vertices(digits_vertex=5); trimesh.smoothing.filter_taubin(t_,iterations=8)
    P2,fc=fs.simplify(np.array(t_.vertices).astype(np.float32),np.array(t_.faces).astype(np.int32),target_count=(17000 if d==0 else 2800),agg=5.0); P2=P2.astype(float); FF=np.concatenate([FE,FE[:1]],0); fw=map_coordinates(FF,np.stack([(np.arctan2(P2[:,0],P2[:,2])%TAU)*r0/hx,(P2[:,1]-1.355-O[1])/h,(np.hypot(P2[:,0],P2[:,2])-r0-O[2])/h]),order=1,mode='nearest')
    e=np.cross(P2[fc[:,1]]-P2[fc[:,0]],P2[fc[:,2]]-P2[fc[:,0]])
    if (P2[fc[:,0]]*e).sum()<0: fc=fc[:,::-1]; e=-e
    N=np.zeros_like(P2)
    for i in range(3): np.add.at(N,fc[:,i],e)
    N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; _hv[d]=(P2,N,fw,fc); return _hv[d]
def hullamtalp(d=0):
    """hullámzó tenger a csikóhal alatt: kék zománc, fehér tajték, fém perem"""
    m=M(); sg=80 if d==0 else 30; lathe(m,[(.925,1.243),(.945,1.262,.01),(.935,1.30,.02),(.905,1.305,.01),(.80,1.30)],sg,METAL,3); P,N,fw,fc=hullam_test(d); m.add(P,N,np.zeros((len(P),2)),HULL+.985*np.clip(fw,0,1),fc)
    lathe(m,[(.70,1.36),(.45,1.40),(0,1.41)],24,HULL+.05); return m
if __name__=='__main__':
    for n,fn in dict(talp=talp,bak=bak,bak_kotel=bak_kotel,oszlop=oszlop,kerek=kerek,torony=torony,sziklak=sziklak,bokor=bokor,szobortalp=szobortalp,hullamtalp=hullamtalp).items():
        r=[weld_check(fn(d)) for d in (0,1)]; print('%-11s'%n,'  '.join('%6d haromszog, %.1f%% forditott'%(x[1],x[0]*100) for x in r))
