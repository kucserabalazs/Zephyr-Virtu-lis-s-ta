# A 3D alaprajz közös alapja: a fotók helye és mélysége, a falak és a padló képe, összerakás, ellenőrző rajz.
# A lakások alaprajza a szobak.py-ban, a bútorok a butorok.py és a berendezes.py fájlban vannak.
import sys,os; sys.path[:0]=['/home/claude/build/ter','/home/claude/build/rajz']; MAPPA=os.path.dirname(os.path.abspath(__file__)); os.chdir('/home/claude/build/ter')
from kozos import *; import pickle,ctypes,json,time
import ajtomodell as AM, belsoajto as BA, szobak as Z
from shapely.geometry import Polygon,Point; from shapely.ops import unary_union; import mapbox_earcut as EC
f_=np.ctypeslib.ndpointer(np.float32,flags='C'); d_=np.ctypeslib.ndpointer(np.float64,flags='C'); i_=np.ctypeslib.ndpointer(np.int32,flags='C'); u8=np.ctypeslib.ndpointer(np.uint8,flags='C'); I=ctypes.c_int; PP=ctypes.POINTER(ctypes.POINTER(ctypes.c_uint8))
LS=ctypes.CDLL(MAPPA+'/libsut.so'); LS.orto.argtypes=[f_,f_,I,PP,I,I,f_,I,I,d_,d_,I,f_,I,f_,f_]      # sík képe a fotókból (sut.c)
LH=ctypes.CDLL(MAPPA+'/libharom.so'); LH.harom.argtypes=[f_,f_,i_,I,I,I,ctypes.c_float,I,f_,f_]; LH.texes.argtypes=[f_,f_,i_,I,u8,I,I,I,ctypes.c_float,I,f_,f_]      # ellenőrző rajz (haromszog.c)
VAG=2.30; AJTOM=2.08      # a falak levágási magassága, az ajtónyílások magassága
G=pickle.load(open('helyek3-alap.pkl','rb')); LAK={'korvett':['korvett-eloszoba','korvett-furdo','korvett-konyha','korvett-nappali','korvett-halo','korvett-halo2'],'dingi':['dingi-ablak','dingi-eloter','dingi-furdo','dingi-konyha','dingi-ulosarok'],'kaloz':['kaloz-asztal','kaloz-bejarat','kaloz-eloter','kaloz-furdo','kaloz-konyha','kaloz-szoba'],'fregatt':['fregatt-bejarat','fregatt-eloszoba','fregatt-furdo','fregatt-konyha','fregatt-nappali','fregatt-halo-ajto','fregatt-halo','fregatt-halo2'],'schooner':['schooner-eloter','schooner-furdo','schooner-konyha','schooner-nappali','schooner-nappali2','schooner-haloajto','schooner-halo']}
_AJT=json.load(open('ajtomodell.json')); TOBBI={'korvett-teraszajto':'korvett-nappali','korvett-bejarat':'korvett-eloszoba','schooner-bejarat':'schooner-eloter'}      # újabb fotók: a szomszédos helyhez mért helyzetükkel kerülnek a lakás saját terébe
_U=pickle.load(open('helyek3.pkl','rb'))
for _k,_r in TOBBI.items(): _T=G[_r]['R']@_U[_r]['R'].T; G[_k]=dict(_U[_k],R=_T@_U[_k]['R'],p=_T@(_U[_k]['p']-_U[_r]['p'])+G[_r]['p']); _g=_k.split('-')[0]; LAK[_g]=LAK[_g]+[_k]
def mely_(k):
    f=f'melyv/{k}.npy'; D=np.load(f if os.path.exists(f) else f'melyk/{k}.npy').astype(np.float32); return AM.beilleszt(k,D,_AJT[k])[0] if k in _AJT else BA.beilleszt(k,D)[0] if k in BA.KAM else D
def pozok0(nev):
    """a fotók helye és iránya a lakás tengelyein a közös pontokból (a pontosítás kiindulása)"""
    a=-np.radians(Z.SZOG[nev]); ca,sa=np.cos(a),np.sin(a); Q=np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]]); _,_,F=Z.terv(nev); ids=list(LAK[nev]); R=[Q@G[k]['R'] for k in ids]; p=[Q@G[k]['p'] for k in ids]; ym=float(np.mean([q[1]-G[k]['h'] for k,q in zip(ids,p) if not k.endswith('furdo')]))
    i=ids.index(nev+'-furdo'); t=F['tengely']; R[i]=np.array([[np.cos(t),0,-np.sin(t)],[0,1,0],[np.sin(t),0,np.cos(t)]]); p[i]=np.array([F['hely'][0],ym+F['h'],F['hely'][1]]); return ids,np.stack(R),np.stack(p),ym
HELYEK='/home/claude/build/ter/modellhely.pkl'      # a fotók végleges helye: a bútorok, falak vonalaihoz és egymáshoz igazítva (ter/pontosit.py)
def pozok(nev):
    """fotók, forgatásuk, helyük, a padló szintje, a szobák falai, az ajtónyílások"""
    ids,R,p,ym=pozok0(nev); H=pickle.load(open(HELYEK,'rb')) if os.path.exists(HELYEK) else {}; Sz,Aj,_=Z.terv(nev,True); return ids,np.stack([H[k][0] if k in H else r for k,r in zip(ids,R)]),np.stack([H[k][1] if k in H else t for k,t in zip(ids,p)]),ym,Sz,Aj
def elek(Sz):
    """minden szoba minden fala: (szoba, A, B, befelé mutató normális, hossz)"""
    ki=[]
    for nev,P in Sz.items():
        P=np.array(P,float); ter=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))); P=P if ter>0 else P[::-1]
        for i in range(len(P)): A,B=P[i],P[(i+1)%len(P)]; d=B-A; l=np.linalg.norm(d); d/=l; ki.append((nev,A,B,np.array([-d[1],d[0]]),l))
    return ki
def kitolt(im,jo,it=11):
    """hiányzó textúra-képpontok kitöltése a környezetből (piramis)"""
    I=[im*jo[...,None]];M=[jo.astype(np.float32)]
    for _ in range(it):
        a=cv2.resize(I[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);b=cv2.resize(M[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); I.append(a);M.append(b)
        if min(a.shape[:2])<=2: break
    r=I[-1]/np.maximum(M[-1],1e-6)[...,None]
    for i,m in zip(I[-2::-1],M[-2::-1]): u=cv2.resize(r,(i.shape[1],i.shape[0]),interpolation=cv2.INTER_LINEAR); t=np.clip(m*4,0,1)[...,None]; r=i/np.maximum(m,1e-6)[...,None]*t+u*(1-t)
    return np.where(jo[...,None]>0,im,r)
class Kepek:
    """a fotók, mélységek és a köztük lévő fényerő / színhőmérséklet kiegyenlítése"""
    def __init__(q,M):
        q.D=np.ascontiguousarray(np.stack([mely_(k) for k in M['ids']])); q.im=[np.ascontiguousarray(cv2.cvtColor(cv2.imread(IMG+k+'.jpg'),cv2.COLOR_BGR2RGB)) for k in M['ids']]; q.P=(ctypes.POINTER(ctypes.c_uint8)*len(q.im))(*[x.ctypes.data_as(ctypes.POINTER(ctypes.c_uint8)) for x in q.im]); q.h,q.w=q.im[0].shape[:2]; q.R=np.ascontiguousarray(M['R'].reshape(-1,9)); q.p=np.ascontiguousarray(M['p']); q.K=len(q.im); q.g=np.ones((q.K,3),np.float32); q.kiegyenlit(M)
    def szin(q,k,v,n):
        """v pontok színe a k. képen, láthatósággal"""
        r=q.R[k].reshape(3,3); d=(v-q.p[k]); z=np.linalg.norm(d,axis=1); d=d/z[:,None]; u,w=uv_dir(d@r); H,W=q.D.shape[1:]; dz=q.D[k][np.clip((w*H).astype(int),0,H-1),(u*W).astype(int)%W]; c=-(d*n).sum(1); ok=(np.abs(dz-z)<.05+.025*z)&(c>.25); j=(np.clip((w*q.h).astype(int),0,q.h-1),(u*q.w).astype(int)%q.w); return q.kis[k][j]/255.,ok
    def kiegyenlit(q,M):
        q.kis=[cv2.blur(x,(25,25)) for x in q.im]; v,n=M['v'],M['n'].copy(); i=np.random.default_rng(0).permutation(len(v))[:30000]; v,n=v[i],n[i]
        C=[q.szin(k,v,n) for k in range(q.K)]; C2=[q.szin(k,v,-n) for k in range(q.K)]
        if sum(c[1].sum() for c in C2)>sum(c[1].sum() for c in C): C=C2
        A=[];B=[];G_=[]
        for a in range(q.K):
            for b in range(a+1,q.K):
                m=C[a][1]&C[b][1]&(C[a][0].min(1)>.06)&(C[b][0].min(1)>.06)&(C[a][0].max(1)<.93)&(C[b][0].max(1)<.93)
                if m.sum()<60: continue
                l=np.median(np.log(C[a][0][m]/C[b][0][m]),axis=0); w=np.sqrt(min(m.sum(),1500)/1500); r=np.zeros(q.K); r[a]=w;r[b]=-w; A.append(r);B.append(-l*w)
        for a in range(q.K): r=np.zeros(q.K); r[a]=.45; A.append(r);B.append(np.zeros(3))
        x=np.linalg.lstsq(np.array(A),np.array(B),rcond=None)[0]; x=np.clip(x,-.35,.35); q.g=np.ascontiguousarray(np.exp(x).astype(np.float32)); print('   színkiegyenlítés',dict(zip([k.split('-',1)[1] for k in M['ids']],np.round(q.g,2).tolist())))
def sikkep(Q,P0,U,Vv,nrm,m_per_px,at):
    """P0 sarokból U és V irányban kiterített sík képe; vissza: kép, látott-maszk"""
    lu,lv=np.linalg.norm(U),np.linalg.norm(Vv); w,h=max(8,int(round(lu/m_per_px))),max(8,int(round(lv/m_per_px))); a,b=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); P=(P0+a[...,None]*U+b[...,None]*Vv).reshape(-1,3).astype(np.float32); N=np.tile(np.asarray(nrm,np.float32),(len(P),1)); o=np.zeros((len(P),3),np.float32); jo=np.zeros(len(P),np.float32); LS.orto(np.ascontiguousarray(P),np.ascontiguousarray(N),len(P),Q.P,Q.w,Q.h,Q.D,Q.D.shape[2],Q.D.shape[1],Q.R,Q.p,Q.K,Q.g,at,o,jo); return o.reshape(h,w,3),jo.reshape(h,w)
def semleges(k):
    """a padlón az ablak kék visszfénye letompítva (a járólap szürkésbézs)"""
    q=cv2.cvtColor(k,cv2.COLOR_RGB2LAB).astype(np.float32); b=q[...,2]-128; a=q[...,1]-128; t=np.clip((2-b)/6,0,1); q[...,1]=128+np.where(a<-1,-1+(a+1)*(1-.75*t),a); q[...,2]=128+np.where(b<-2,-2+(b+2)*.3,b); return cv2.cvtColor(np.clip(q,0,255).astype(np.uint8),cv2.COLOR_LAB2RGB)
def potol(o,jo,szaz=58,szurke=0.):
    k3=np.ones((3,3)); jo=cv2.erode(cv2.morphologyEx(jo,cv2.MORPH_OPEN,np.ones((7,7))),np.ones((5,5)))
    if jo.sum()<60: return None
    im=np.clip(kitolt(o,jo),0,255); m=(jo<.5); s=.25; k=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA).astype(np.uint8); km=cv2.resize(m.astype(np.uint8),(k.shape[1],k.shape[0]),interpolation=cv2.INTER_NEAREST)
    if km.any() and not km.all():
        szin=np.percentile(k[km==0].reshape(-1,3),szaz,axis=0); szin=szin*(1-szurke)+szin.mean()*szurke; k=cv2.inpaint(k,km,5,cv2.INPAINT_TELEA); lagy=cv2.GaussianBlur(k,(0,0),7).astype(np.float32); tv=cv2.distanceTransform(km,cv2.DIST_L2,5); a=np.clip((tv-3)/14,0,1)[...,None]*.85; lagy=lagy*(1-a)+szin*a; k=np.where(km[...,None]>0,cv2.GaussianBlur(lagy,(0,0),3),k).astype(np.uint8)
    t=cv2.GaussianBlur(m.astype(np.float32),(0,0),2.5)[...,None]; t=np.where(m[...,None],1,np.clip(t*2,0,1)*.9*(t>.02)); return np.clip(im*(1-t)+cv2.resize(k,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC)*t,0,255).astype(np.uint8)
def csomagol(L,sz=1800):
    """képek egy lapra (polcos elrendezés)"""
    L=sorted(L,key=lambda q:-q[-1].shape[0]); x=y=4; sor=0; hely=[]
    for q in L:
        h,w=q[-1].shape[:2]
        if x+w+4>sz: x=4; y+=sor+8; sor=0
        hely.append((x,y)); x+=w+8; sor=max(sor,h)
    H=y+sor+4; T=np.zeros((H,sz,3),np.uint8)
    for q,(x,y) in zip(L,hely): h,w=q[-1].shape[:2]; T[y-4:y+h+4,x-4:x+w+4]=cv2.copyMakeBorder(q[-1],4,4,4,4,cv2.BORDER_REPLICATE)
    return L,hely,T
def teteje(ym,Sz,Aj,kulso=.17):
    """falkoronák + az ajtónyílások bélése, egyszínű"""
    U=unary_union([Polygon(q) for q in Sz.values()]); K=U.buffer(kulso,join_style=2).buffer(.35,join_style=2).buffer(-.35,join_style=2); K=Polygon(K.exterior) if K.geom_type=='Polygon' else unary_union([Polygon(g.exterior) for g in K.geoms]); T=K.difference(U); xs=np.unique(np.round(np.concatenate([np.array(g.exterior.coords)[:,0] for g in (list(T.geoms) if hasattr(T,'geoms') else [T])]+[np.array(q)[:,0] for q in Sz.values()]),4)); zs=np.unique(np.round(np.concatenate([np.array(g.exterior.coords)[:,1] for g in (list(T.geoms) if hasattr(T,'geoms') else [T])]+[np.array(q)[:,1] for q in Sz.values()]),4)); V=[];F=[]; y=ym+VAG
    for j in range(len(zs)-1):
        i=0
        while i<len(xs)-1:
            if xs[i+1]-xs[i]>1e-4 and zs[j+1]-zs[j]>1e-4 and T.contains(Point((xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2)):
                k=i+1
                while k<len(xs)-1 and T.contains(Point((xs[k]+xs[k+1])/2,(zs[j]+zs[j+1])/2)): k+=1
                n=len(V); V+=[(xs[i],y,zs[j]),(xs[k],y,zs[j]),(xs[k],y,zs[j+1]),(xs[i],y,zs[j+1])]; F+=[(n,n+2,n+1),(n,n+3,n+2)]; i=k
            else: i+=1
    n0=len(F); ya=ym+AJTOM; y0=ym+.002
    for a,b,c,d in Aj:
        def lapka(P): n=len(V); V.extend(P); F.extend([(n,n+1,n+2),(n,n+2,n+3)])
        # az ajtónyílás vastagsága a rövidebbik méret
        if b-a<d-c: s=[((a,c),(b,c)),((b,d),(a,d))]
        else: s=[((a,d),(a,c)),((b,c),(b,d))]
        for P,R_ in s: lapka([(P[0],y0,P[1]),(R_[0],y0,R_[1]),(R_[0],ya,R_[1]),(P[0],ya,P[1])])
    return np.array(V,np.float32),np.array(F,np.int32),n0,K
def tgely(ax): return {0:(2,1),1:(0,2),2:(0,1)}[ax]
def vetit(C,k,rr,t,N,H,W):
    d=C-t; z=np.linalg.norm(d,axis=-1); c=-(d@N)/z; u,v=uv_dir((d/z[...,None])@rr); return z,c,np.clip((v*H).astype(int),0,H-1),(u*W).astype(int)%W,u,v
def lapkep(q,ids,R,p,im,g,Dk,m=.0075):
    """egy lap képe: a legjobban látó fotó az alap, a takart részek a következő fotókból, lágy illesztéssel"""
    a,b=tgely(q['ax']); a0,b0,a1,b1=q['poly'].bounds; w,h=max(8,int(np.ceil((a1-a0)/m))),max(8,int(np.ceil((b1-b0)/m))); GA,GB=np.meshgrid(a0+(np.arange(w)+.5)*(a1-a0)/w,b0+(np.arange(h)+.5)*(b1-b0)/h); C=np.zeros((h,w,3)); C[...,q['ax']]=q['X']; C[...,a]=GA; C[...,b]=GB; J=[]
    for k,rr,t in zip(ids,R,p):
        D=Dk[k]; z,c,j,x,u,v=vetit(C,k,rr,t,q['N'],*D.shape); mn=cv2.erode(np.hstack([D[:,-4:],D,D[:,:4]]),np.ones((3,3)))[:,4:-4]; D_=D[j,x]; lat=(c>.07)&(mn[j,x]>z*.972-.03)&(D_<z*1.07+.06)
        if lat.sum()<30: continue
        s=np.where(lat,c/(.25+z*z),0); J.append((float(s.sum()),k,lat,u,v,z,s))
    if not J: return None,None
    J.sort(key=lambda q:-q[0]); o=np.zeros((h,w,3),np.float32); kesz=np.zeros((h,w),np.float32)
    for _,k,lat,u,v,z,s in J:
        I=im[k]; f=max(1,int(np.floor(m/(float(np.median(z[lat]))*2*np.pi/I.shape[1])))); f=min(f,8); I=cv2.resize(I,(I.shape[1]//f,I.shape[0]//f),interpolation=cv2.INTER_AREA) if f>1 else I; H,W=I.shape[:2]; I=np.hstack([I[:,-2:],I,I[:,:2]]); c=cv2.remap(I,(u*W+1.5).astype(np.float32),(v*H-.5).astype(np.float32),cv2.INTER_LINEAR).astype(np.float32)*g[k]
        l=cv2.erode(lat.astype(np.uint8),np.ones((5,5),np.uint8)); 
        if not l.any(): continue
        t=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(l,1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,3)[1:-1,1:-1]*m/.03,0,1) if kesz.any() or True else l; be=(1-kesz)*t
        if kesz.max()>.5:   # fényerő az átfedésen az alaphoz igazítva
            z_=(kesz>.9)&(l>0)
            if z_.sum()>80: k_=np.clip(np.median((o[z_]/np.maximum(kesz[z_],.01)[:,None]+4)/(c[z_]+4),axis=0),.75,1.33); c=c*k_
        o+=c*be[...,None]; kesz+=be
        if kesz.min()>.98: break
    return o/np.maximum(kesz,1e-3)[...,None],(kesz>.25).astype(np.float32)
def haromszogel(P):
    """sokszög -> pontok, háromszögek"""
    g=[np.array(P.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in P.interiors]; v=np.concatenate(g).astype(np.float64); f=EC.triangulate_float64(v,np.cumsum([len(x) for x in g]).astype(np.uint32)).reshape(-1,3); return v,f.astype(int)
def rajzol(res,cel,tav,az,el,w=1000,h=760,fov=40,q=2):
    a,e=np.radians(az),np.radians(el); ir=np.array([np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)]); cp=cel+ir*tav; fw=-ir; r=np.cross(fw,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,fw); K=np.stack([r,u,-fw]); o=np.ones((h*q,w*q,3),np.float32)*np.array([.10,.17,.27],np.float32); zb=np.full((h*q,w*q),1e9,np.float32); fl=h*q/2/np.tan(np.radians(fov)/2); c=lambda V:np.ascontiguousarray(((V-cp)@K.T).astype(np.float32))
    for V,F,UV,T,cull in res:
        if UV is None: LH.harom(c(V),np.ascontiguousarray(np.tile(np.array([.95,.93,.89],np.float32),(len(V),1))),np.ascontiguousarray(F),len(F),w*q,h*q,fl,0,o,zb)
        else:
            S=max(T.shape[:2]); 
            if T.shape[0]!=T.shape[1]: X=np.zeros((S,S,3),np.uint8); X[:T.shape[0],:T.shape[1]]=T; UV=UV*np.array([T.shape[1]/S,T.shape[0]/S],np.float32); T=X
            LH.texes(c(V),np.ascontiguousarray(UV.astype(np.float32)),np.ascontiguousarray(F),len(F),np.ascontiguousarray(T),S,w*q,h*q,fl,cull,o,zb)
    return cv2.cvtColor(cv2.resize((np.clip(o,0,1)*255).astype(np.uint8),(w,h),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2BGR)
def kep(X,nezet,w=1000,h=760):
    x0,z0,x1,z1=X['K'].bounds; cel=np.array([(x0+x1)/2,X['M']['ym']+.4,(z0+z1)/2]); V,F,UV,tx=X['butor']; eV,eF,eU,eT=X['epulet']; tV,tF,n0=X['teto']; res=[(eV,eF,eU,eT,1),(V,F,UV,tx,1),(tV,tF,None,None,0)]; tav=max(x1-x0,z1-z0)*1.72; return [rajzol(res,cel,tav,a,e,w,h) for a,e in nezet]
