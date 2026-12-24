# kiírás a weboldal számára: ter/ter.json (helyek, átjárások) és ter/<csoport>.webp (mélységtérképek)
from kozos import *; import pickle,json,sys,itertools
from scipy.spatial.transform import Rotation as Rot
from poz0 import yaw0
import kozosmo3 as KM
from utak import Ut
from priorral import u_of
OUTD='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/ter/'
G=pickle.load(open('helyek3.pkl','rb')); E=pickle.load(open('graf2.pkl','rb')); W,H=1024,512
_,TF,FF=pickle.load(open('tajolas.pkl','rb'))
from racs import racs
SURU={'lepcsohaz':(27,21),'emelet':(27,21)}      # a lépcsőkorlát pálcái a mögöttük lévő felületre kerülnek
import ajtomodell as AM, erkelymodell as EM, belsoajto as BA
AJT=json.load(open('ajtomodell.json'))      # nyitott ajtóban álló fotók: az ajtótok, az ajtólap és a falmélyedés pontos síkjai (ajtomodell.py)
# homlokzatok, amelyeket a síkillesztés (tükröződő ablak miatt) több síkra bontott: a fal síkja a kamerától, a szakasz (u), és a benne lévő nyitott ajtó (u0,u1,v0,v1)
HOMLOK={'korvett-terasz':('z',2.215,(.1075,.399),(.2296,.2833,.454,.679))}
def homlokzat(k,D):
    if k not in HOMLOK: return D
    ten,z,(u0,u1),(a,b,c,e)=HOMLOK[k]; h,w=D.shape; u,v=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); q=dir_uv(u,v)[...,0 if ten=='x' else 2]; f=z/np.where(np.abs(q)<1e-3,1e-3,q); m=(u>u0)&(u<u1)&(f>0)&(D>f*.93)&~((u>a)&(u<b)&(v>c)&(v<e)); return np.where(m,f,D).astype(D.dtype)
def melyseg0(k):
    f=f'melyv/{k}.npy'; D=np.load(f if os.path.exists(f) else f'melyk/{k}.npy')          # síkokra illesztett (sikok.py, vilagsik.py); ahol nincs ilyen, a helyesbített mélység
    D=homlokzat(k,D)
    return AM.beilleszt(k,D,AJT[k])[0] if k in AJT else EM.beilleszt(k,D)[0] if k in EM.KAM else BA.beilleszt(k,D)[0] if k in BA.KAM else D
def melyseg(k): f=f'melyw/{k}.npy'; return np.load(f) if os.path.exists(f) else melyseg0(k)          # a lakásokban a berendezett 3D alaprajz pontos felületeivel (modellmelyseg.py)
MH=pickle.load(open('modellhely.pkl','rb')) if os.path.exists('modellhely.pkl') else {}      # a lakásbeli fotók helye és iránya a 3D alaprajzhoz igazítva (pontosit.py): {hely: (forgatás, hely)}
MM=pickle.load(open('modellmag.pkl','rb')) if MH else {}      # {hely: (lakás, kameramagasság)}
def viszony(a,b):
    """b tájolása és helye az a terében; egy lakáson belül a 3D alaprajzból, máshol a fotók közös pontjaiból"""
    (Ra,pa),(Rb,pb)=(MH[a],MH[b]) if a in MM and b in MM and MM[a][0]==MM[b][0] else ((G[a]['R'],G[a]['p']),(G[b]['R'],G[b]['p'])); return Ra.T@Rb,Ra.T@(pb-pa)
def pontos(k):
    f=f'melyw/{k}-m.npz'; z=np.load(f) if os.path.exists(f) else {}; return (z['dm'],z['s'],np.log(np.maximum(melyseg(k),.05))) if 'dm' in z else None
def tile(k): return racs(melyseg(k),*SURU.get(k,(17,17)),kep=k,modell=pontos(k))
# a közös terek fotóin csukva látszó bejárati ajtók lapja (u0,u1,v0,v1 a panorámán); az ajtóban álló fotókon ezek nyitva vannak, a séta közben tehát „kinyílnak”
CSUKVA={'fedett-bejaro':[(.2037,.2694,.444,.690)],'lepcsohaz':[(.853,.880,.470,.615)],'folyoso-fregatt':[(.736,.806,.440,.700)],'folyoso-kaloz':[(.723,.789,.435,.6875)],'emelet':[(.2125,.2706,.3375,.5775),(.415,.449,.391,.5625)],'emeleti-terasz':[(.900,.9295,.425,.5725)]}
def vitas(k):
    """ahol a fotón olyan ajtó látszik, amely a többi fotón máshogy áll (modellmelyseg.py: vitatott)"""
    f=f'melyw/{k}-m.npz'; z=np.load(f) if os.path.exists(f) else {}; m=cv2.resize(z['z'].astype(np.uint8),(W,H),interpolation=cv2.INTER_NEAREST).astype(np.int32) if 'z' in z else np.zeros((H,W),np.int32)
    for u0,u1,v0,v1 in CSUKVA.get(k,()): m[int(round(v0*H)):int(round(v1*H)),int(round(u0*W)):int(round(u1*W))]=1
    return m
def d_at(D,d):
    u,v=uv_dir(d); return float(cv2.remap(np.log(D),np.array([[u*W]],np.float32),np.array([[v*(H-1)]],np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)[0,0])
KINTI=lambda k: SC.get(k,{'g':'haz'})['g'] in('haz','strand') or k in('korvett-terasz','schooner-terasz','schooner-terasz2')
LEPCSO={'lepcsohaz','emelet'}; FENT={'folyoso-fregatt','folyoso-kaloz','emeleti-terasz'}
VIA={('emelet','folyoso-fregatt'):np.array([-.15,.72,1.30]),('emelet','folyoso-kaloz'):np.array([-.15,.72,1.30])}   # (a,b): közbenső pont a saját terében – a felső lépcsőkar teteje, hogy a kamera ne menjen át a korláton
# ajtók, ahol a két fotó közös pontjai kevesen vannak: a cél iránya a panorámán (u) és távolsága (m) – None: a mért marad; közbenső pont (u, m) az ajtónyílásban; az áttűnés közepe az úton (0–1)
ZSAK={'schooner-terasz'}
AJTO={}   # 2026-12-24 óta minden lakásba nyitott ajtón álló fotón át vezet az út (korvett-bejarat, korvett-teraszajto, schooner-bejarat)
pont=lambda u,L:np.array([L*np.cos(2*np.pi*u),0.,L*np.sin(2*np.pi*u)])
# nagyon távoli kinti képpárok: a program lerövidíti az utat, és középen egyenletesen átúsztat (ok = 3)
UGRO={('biciklik','kert'),('hatso-lepcso','kert'),('hatso-lepcso','schooner-terasz2'),('kert','schooner-terasz2'),('kert','schooner-terasz'),('kert','sup')}
KIHAGY={('korvett-terasz','utca'),('fregatt-furdo','fregatt-halo-ajto'),('fedett-bejaro','korvett-eloszoba'),('korvett-nappali','korvett-terasz'),('schooner-eloter','schooner-terasz2'),('schooner-eloter','schooner-terasz'),('kert','schooner-terasz'),('hatso-lepcso','schooner-terasz'),('hatso-lepcso','schooner-bejarat'),('dingi-terasz','korvett-bejarat'),('fregatt-halo-ajto','fregatt-nappali'),('fregatt-halo-ajto','fregatt-konyha')}      # sövényen, falon át vezetne: a séta a kapun, illetve az előszobán keresztül megy
# ahol a két fotó mélysége nem elég pontos a képpontonkénti keveréshez (erkélyajtók): egyszerű áttűnés, az ajtó síkjánál
KOZEP={('fregatt-erkely','fregatt-nappali'):.19,('fregatt-erkely-halo','fregatt-halo'):.24,('fregatt-erkely-halo','fregatt-halo2'):.24,
    # ajtóban álló fotók: odáig a távolabbi kép visz, és közvetlenül az ajtó előtt vált (közelről nézve az ajtótok szélei így nem torzulnak; a csukott ajtó „kinyílik”)
    ('fedett-bejaro','korvett-bejarat'):.70}   # az egyik fotón csukva van az ajtó: odáig a csukott ajtóhoz sétálunk, és az nyílik át a másik képbe
def atjaro():
    """az erkélyajtókon át vezető út közbenső pontja: a nyitott ajtólap és a függöny között, a nyílás közepén"""
    p=lambda k,x,D:EM.tengely(k)[0]*(D-EM.KAM[k]['D'])+EM.tengely(k)[1]*(x-EM.KAM[k]['x']); return {('fregatt-erkely','fregatt-nappali'):p('fregatt-erkely',.08,.35),('fregatt-erkely-halo','fregatt-halo'):p('fregatt-erkely-halo',1.0,.45),('fregatt-erkely-halo','fregatt-halo2'):p('fregatt-erkely-halo',1.0,.45)}
def nappali_erkely():
    """a Fregatt nappalijának helye az erkélyajtóban álló fotóhoz képest: az ajtónyílás a nappali fotóján is mérhető (2,60 m-re a redőnysínektől)"""
    n,e=EM.tengely('fregatt-erkely'); return n*2.90-e*.87+np.array([0,-.005,0])
def tajol():
    """a panoráma 0 irányának szöge az alaprajzon, fokban: részenként és lakásonként egységes negyed"""
    O={}
    cs={}
    for k in G:
        if k in SC: cs.setdefault((G[k]['resz'],SC[k]['g']),[]).append(k)
    for (r,g),K in cs.items():
        z=sum(np.exp(4j*np.radians(FF[k][0]-np.degrees(G[k]['psi'])))*max(0,FF[k][1]-1.5) for k in [k for k in G if G[k]['resz']==r and k in FF]); base=np.degrees(np.angle(z))/4%90; best=None
        for q in range(4):
            an=base+90*q; s=0
            for k in K:
                y,c=yaw0(k)
                if r==G['fedett-bejaro']['resz'] and g=='haz' and k!='fedett-bejaro': continue   # a térképen a két szint pontjai egy sorban vannak, csak a földszinti a mérvadó
                if y is not None: s+=min(c,4)*np.cos(y-np.radians(np.degrees(G[k]['psi'])+an))
            if best is None or s>best[0]: best=(s,an)
        for k in K: O[k]=np.degrees(G[k]['psi'])+best[1]
        print('tájolás',g,len(K),'irány %.0f°'%(best[1]%360),'egyezés %.2f'%(best[0]/sum(min(yaw0(k)[1],4) for k in K if yaw0(k)[0] is not None)))
    for k in SC:
        if k not in O and os.path.exists(f'mely/{k}.npy') and yaw0(k)[0] is not None: g=np.degrees(yaw0(k)[0]); O[k]=g   # stéghez vezető út: a nyilakból
    return O
if __name__=='__main__':
    os.makedirs(OUTD,exist_ok=True); IDS=[k for k in G]+[k for k in LAZA_IDS] if 'LAZA_IDS' in globals() else [k for k in G]
    LZ=pickle.load(open('laza.pkl','rb')) if os.path.exists('laza.pkl') else {}
    IDS+=sorted({k for p in LZ for k in p if k not in IDS}); TT={k:tile(k) for k in IDS}; T={k:v[0] for k,v in TT.items()}; O=tajol(); cs={}
    for k in IDS: cs.setdefault(SC[k]['g'] if k in SC else 'haz',[]).append(k)
    J={'v':4,'W':W,'H':H,'cs':{},'h':{},'e':[]}
    for g,L in cs.items():
        L=sorted(L); im=np.zeros((H*len(L),W,3),np.uint8)
        for i,k in enumerate(L):
            lo=float(T[k].min()*.999);hi=float(min(np.percentile(T[k],99.8)*1.05,T[k].max(),70)*1.001); q=np.clip(np.round(np.log(np.clip(T[k],lo,hi)/lo)/np.log(hi/lo)*1023),0,1023).astype(np.int32); dx,dy=TT[k][1:]
            e=np.clip(np.round(dx*7.5),-7,7).astype(int)+8; f=np.clip(np.round(dy*7.5),-7,7).astype(int)+8; im[i*H:(i+1)*H,:,1]=q>>2; im[i*H:(i+1)*H,:,2]=((q&3)<<6)|(vitas(k)<<5); im[i*H:(i+1)*H,:,0]=(e<<4)|f
            h=MM[k][1] if k in MM else G[k]['h'] if k in G else 1.6; J['h'][k]={'cs':g,'i':i,'lo':round(lo,4),'hi':round(hi,4),'m':round(float(h),3)}
            if k in O: J['h'][k]['t']=round(float(np.radians((O[k]+180)%360-180)),3)
            if k=='emelet': J['h'][k]['at']=1
        f=f'{g}.webp'; cv2.imwrite(OUTD+f,im,[cv2.IMWRITE_WEBP_QUALITY,101]); J['cs'][g]={'f':f}; b=cv2.imread(OUTD+f); assert (b==im).all(); print(g,len(L),'hely',os.path.getsize(OUTD+f)//1024,'kB')
    ki=[]; jel=[]; HOSSZ={}; U=Ut(T)
    def el(a,b,Rel,t,ok=1,via=None,kozep=None):
        """t: b helye a terében; Rel: b tájolása a terében (b -> a)"""
        q=Rot.from_matrix(Rel).as_quat(); kr=lambda v,n:[round(float(y),n) for y in v]; J['e'].append([a,b,kr(t,4),kr(q,5),ok,0 if via is None else kr(via,3),kozep or 0,0])
    for a,b in itertools.combinations(sorted(G),2):
        if G[a]['resz']!=G[b]['resz']: continue
        Rel,t=viszony(a,b); t=nappali_erkely() if (a,b)==('fregatt-erkely','fregatt-nappali') else t; l=np.linalg.norm(t); ti=-Rel.T@t
        if abs(t[1])>.45 and not({a,b}&LEPCSO): continue                  # két szint között csak a lépcsőn át
        if 'emelet' in (a,b) and not({a,b}-{'emelet'}<={'lepcsohaz','folyoso-fregatt','folyoso-kaloz'}): continue
        if 'lepcsohaz' in (a,b) and {a,b}-{'lepcsohaz'}&FENT: continue
        if l>(16 if KINTI(a) and KINTI(b) else 5.2) or l<.02: continue
        if 'emelet' in (a,b): el(a,b,Rel,t,1,VIA.get((a,b))); continue
        if (a,b) in KIHAGY: continue
        la,lb=np.exp(d_at(T[a],t/l)),np.exp(d_at(T[b],ti/l)); lat=la>.86*l and lb>.86*l; ny=u_of(a,b) is not None or u_of(b,a) is not None; kint=KINTI(a) and KINTI(b)
        if kint:
            if (a,b) in KIHAGY: continue
            if lat or (ny and ((a,b) in E or (a,b) in UGRO)): el(a,b,Rel,t,3 if (a,b) in UGRO else 1,None,KOZEP.get((a,b))); HOSSZ[(a,b)]=l
            continue
        if l<.35: el(a,b,Rel,t); continue
        HOSSZ[(a,b)]=l
        v,mg=U.keres(a,b,Rel,t); egy=v is None; ATJ=atjaro()
        if (a,b) in ATJ: v,mg,egy=ATJ[(a,b)],.2,False
        # közvetlen átjárás: ha átlátni, vagy ha nyíl köti össze és van köztük bejárható út
        if isinstance(v,str) or not(lat or ny) or (not egy and not ny): ki.append((a,b,round(l,2),'nincs út' if isinstance(v,str) else 'takarva',mg)); continue
        el(a,b,Rel,t,1,None if egy else v,KOZEP.get((a,b))); jel.append((a,b,round(l,2),'egyenes' if egy else 'íves '+str(np.round(v,2).tolist()),mg,'' if lat else 'nem lát át','nyíl' if ny else ''))
    # a nem belátható, hosszú átjárás csak akkor marad, ha nincs hozzá hasonló hosszú út a többi helyen át (közbenső képekkel szebb a séta)
    HB={(q[0],q[1]):q[2] for q in jel if q[5]}
    def rovid(a,b,ki_):
        import heapq; D={a:0}; Q=[(0,a)]
        while Q:
            d,u=heapq.heappop(Q)
            if u==b: return d
            for e in J['e']:
                if (e[0],e[1])==ki_ or (e[0],e[1]) in torol: continue
                if u in ZSAK and u!=a: continue                             # az asztalon álló fotón át nem vezet tovább út
                for x,y in((e[0],e[1]),(e[1],e[0])):
                    if x==u:
                        n=d+float(np.linalg.norm(e[2]))+.15
                        if n<D.get(y,1e9): D[y]=n; heapq.heappush(Q,(n,y))
        return 1e9
    torol=set()
    for p,l in sorted(HB.items(),key=lambda q:-q[1]):
        if rovid(*p,p)<max(1.75*l,l+1.4): torol.add(p)
    # a közvetlen út helyett a köztük álló fotóhelyeken át megyünk, ha az alig hosszabb: több valódi kép, kevesebb nyújtás
    for p,l in sorted(HOSSZ.items(),key=lambda q:-q[1]):
        if l>1.6 and p not in torol and any((e[0],e[1])==p and e[4]==1 for e in J['e']) and rovid(*p,p)<1.12*l+.42: torol.add(p)
    J['e']=[e for e in J['e'] if (e[0],e[1]) not in torol]; print('közbenső helyeken át szebb:',sorted(torol))
    # lakásajtók, teraszajtók: a páronként mért viszony
    for p in sorted(KM.GYENGE):
        e=E[p]; a,b=p; tv=KM.tavok(p,e); L=float(np.exp(np.average([q[1]+np.log(G[p[q[0]]]['h'] if p[q[0]] in G else 1.6) for q in tv],weights=[1/q[2]**2 for q in tv]))); t=-e['R'].T@e['t']*L; A_=AJTO.get(p,{}); t=pont(*A_['cel']) if A_.get('cel') else t
        if A_: v=pont(*A_['via']) if A_.get('via') else None; mg=0
        else: v,mg=U.keres(a,b,e['R'].T,t)
        el(a,b,e['R'].T,t,1,None if v is None or isinstance(v,str) else v,A_.get('kozep')); print('ajtó',p,'táv %.2f'%np.linalg.norm(t),'út',None if v is None else v if isinstance(v,str) else np.round(v,2).tolist(),mg)
    for (a,b),(Rel,t) in LZ.items(): el(a,b,Rel,t,3)
    json.dump(J,open(OUTD+'ter.json','w'),separators=(',',':')); import subprocess; subprocess.run([sys.executable,'/home/claude/build/rajz/szinek.py'],check=True); J=json.load(open(OUTD+'ter.json')); print('átjárás',len(J['e']),os.path.getsize(OUTD+'ter.json')//1024,'kB')
    [print('   ',*q) for q in jel]; print('kihagyva:',[q for q in ki if u_of(q[0],q[1]) is not None or u_of(q[1],q[0]) is not None])
    from collections import Counter; c=Counter(k for e in J['e'] for k in e[:2]); print('átjárás nélkül:',[k for k in IDS if k not in c])
