import cv2,json,numpy as np,random,sys
from concurrent.futures import ThreadPoolExecutor
U='/mnt/user-data/uploads/Zephyr Apartman  Osmo 360 mastercop VR/';S='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
par=json.load(open('par.json')); N=['korvett-terasz','fedett-bejaro','schooner-terasz2','folyoso-kaloz','kaloz-bejarat','fregatt-bejarat','emeleti-terasz','fregatt-erkely-halo']
W,H=1024,512
adat=[]
for s in N:
    m=cv2.resize(cv2.imread(U+par[s],cv2.IMREAD_REDUCED_COLOR_4),(W,H),interpolation=cv2.INTER_AREA); a=cv2.resize(cv2.imread(S+s+'.jpg',cv2.IMREAD_REDUCED_COLOR_2),(W,H),interpolation=cv2.INTER_AREA)
    adat.append((cv2.cvtColor(m,cv2.COLOR_BGR2LAB)[...,0],cv2.cvtColor(a,cv2.COLOR_BGR2LAB)[...,0]))
sul=np.sin(np.linspace(0.02,np.pi-.02,H))[:,None].astype(np.float32)
def f(L,p):
    x=L.astype(np.float32)/255; b=cv2.GaussianBlur(x,(0,0),p['s'],borderType=cv2.BORDER_REFLECT)
    if p['g']: b=cv2.ximgproc.guidedFilter(x,x,int(p['s']*2),p['e']) if hasattr(cv2,'ximgproc') else b
    t=np.clip((p['t']-b)/p['t'],0,1)**p['k']; g=1+p['a']*t
    # gamma-szeru emeles: vilagos kepponton kevesebb
    y=x*g if p['m']==0 else np.where(True, x*(1+(g-1)*(1-x)**p['q']),0)
    y=np.clip(y,0,1); z=(y*255+.5).astype(np.uint8)
    c=cv2.createCLAHE(p['c'],(p['n'],p['n']*p['r'])).apply(z).astype(np.float32)/255
    return y*(1-p['b'])+c*p['b']
def hiba(p,db=None):
    e=[]
    for L,A in (adat if db is None else adat[:db]):
        d=(f(L,p)*255-A)*sul; e.append(np.sqrt((d*d).mean()))
    return float(np.mean(e)),e
random.seed(3)
def uj(): return dict(s=random.choice([8,15,25,40,60]),g=0,e=.01,t=random.uniform(.35,.8),k=random.uniform(.6,2),a=random.uniform(.2,1.1),m=random.choice([0,1]),q=random.uniform(.5,3),c=random.uniform(1,3.5),n=random.choice([4,6,8,12,16]),r=random.choice([1,2]),b=random.uniform(.1,.9))
def mozd(p):
    q=dict(p); 
    for k in random.sample(['s','t','k','a','q','c','b','n','r','m'],3):
        if k=='s': q[k]=max(2,q[k]*random.uniform(.6,1.6))
        elif k in('t','k','a','q','c','b'): q[k]=q[k]*random.uniform(.8,1.25)
        elif k=='n': q[k]=max(2,min(20,q[k]+random.choice([-2,-1,1,2])))
        elif k=='r': q[k]=3-q[k]
        elif k=='m': q[k]=1-q[k]
    q['c']=max(1.0,q['c']); q['b']=min(1,q['b']); return q
P=[uj() for _ in range(160)]
with ThreadPoolExecutor(2) as ex: E=list(ex.map(lambda p:hiba(p)[0],P))
o=sorted(zip(E,range(len(P)))); leg=[(e,P[i]) for e,i in o[:6]]
for kor in range(14):
    J=[mozd(random.choice(leg)[1]) for _ in range(24)]
    with ThreadPoolExecutor(2) as ex: E=list(ex.map(lambda p:hiba(p)[0],J))
    leg=sorted(leg+list(zip(E,J)),key=lambda t:t[0])[:6]
print('kiindulas (feldolgozas nelkul):',np.mean([np.sqrt((((L.astype(np.float32)-A)*sul)**2).mean()) for L,A in adat]))
print(leg[0][0],{k:(round(v,3) if isinstance(v,float) else v) for k,v in leg[0][1].items()}); print([round(x,1) for x in hiba(leg[0][1])[1]])
json.dump(leg[0][1],open('stilus.json','w'))
