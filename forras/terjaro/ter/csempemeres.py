"""A fürdők pontos méretei a csempék fugáiból. Minden fürdőben ugyanaz a csempe van, a függőleges fugák egyenlő osztásúak, ezért egyetlen
fotóból is megmérhető, milyen messze van a kamera a falaktól (csempében; méterben a kamera magasságából).
A leolvasások (u: képoszlop a 2048-as képen, v: sor) a 8k-s fotók nagyított sávjairól valók.
   python3 csempemeres.py      -> csempemeres.pkl: {hely: {'D': {fal: távolság m}, 'M': kamera magassága m, 'szog': a +x fal merőlegesének képoszlopa, 'dol': dőlés}}"""
import numpy as np, pickle
from scipy.optimize import least_squares
# falak: merőleges irány a lakás tengelyein ('+x','-z' …); 'akna1': az akna szemközti lapja (a bojlerfallal párhuzamos), 'akna2': az oldala (az ablakfallal párhuzamos), 'fulke': a zuhanyfülke végfala, 'ful2': a fülke bal oldala
V0={'kaloz':620,'dingi':620,'korvett':620,'fregatt':630,'schooner':630}
IR={'kaloz':1611.,'dingi':1091.5,'korvett':835.3,'fregatt':1463.7,'schooner':612.6}    # a +x irány képoszlopa (közelítő); a +z ettől +512
FAL={'kaloz':{'abl':0,'ajto':1,'mosdo':2,'boj':3,'veg':2,'fulbal':1,'aknas':3,'aknao':0},'dingi':{'abl':0,'ajto':1,'mosdo':2,'boj':3,'veg':2,'fulbal':1,'aknas':3,'aknao':0},
 'korvett':{'ajto':0,'abl':1,'boj':2,'rad':3,'aknas':2,'aknao':1},'fregatt':{'ajto':0,'abl':1,'boj':2,'rad':3,'aknas':2,'aknao':1},'schooner':{'ajto':0,'abl':1,'boj':2,'rad':3,'aknas':2,'aknao':1}}
D0={'kaloz':dict(abl=3.7,ajto=5.3,mosdo=4.8,boj=4.4,veg=10.6,fulbal=.8,aknas=3.2,aknao=2.5),'dingi':dict(abl=4.8,ajto=7,mosdo=3.9,boj=3.2,veg=9.6,fulbal=2.2,aknas=2.,aknao=3.6),
 'korvett':dict(ajto=6,abl=5,boj=3.4,rad=6.4,aknas=2.2,aknao=3.8),'fregatt':dict(ajto=6.3,abl=6.1,boj=3.6,rad=5,aknas=2.4,aknao=4.9),'schooner':dict(ajto=4.6,abl=5.2,boj=4.5,rad=7.5,aknas=3.3,aknao=4)}
FUGA={
 'kaloz':{'ajto':[206.75,255,296],'mosdo':[335.5,373.25,None,474.25],'veg':[584,614.75,645,674.5,702],'boj':[725.25,739,755.75,'?',866.5,912.5,965.75,None,1094.5,1164,1229],'abl':[1419.25,1487,1568.5,1655.75,1737.5,1805.25,1858.5,1899]},
 'dingi':{'veg':[1-2048,33.5-2048,66.25-2048,99-2048,131-2048],'boj':[162.25,175.5,'?',325.25,389.25,471.25,None,659.25,738.25,799.25],'aknao':[869.75],'abl':[979.5,1043.75,1109.5,1176,1234.75],'ajto':[1671.25,1714.5],'mosdo':[1766.25,None,1829.25,1875],'fulbal':[1966,1985.5,2000,2011.5]},
 'korvett':{'boj':[1587.25,1639.25,1708.5,1794.5,1889.5,None,None,2099.75,2142,2175.5],'rad':[190,227.75,278,330,None,431.25,475.5,514.25,548],'ajto':[597.5,None,671.25,717.75],'abl':[1089.25,1124.5,1163.25,1209,1267.75,1332,1398.5,1460.25],'aknao':[1550]},
 'fregatt':{'abl':[1737,1767.5,1803,1843.75,1889.25,1939,1989,2037.75,2084.25],'aknao':[102],'boj':[149.25,187.25,236,298.5,374.25,457.75,538.5,608,664,708],'rad':[776,826,883,944.75,1003.25,None,1110.75,None,1194,1225.25],'ajto':[1277.75,None,1357.25,1404]},
 'schooner':{'rad':[1986-2048,2022-2048,15.25,None,101.5,147,191.25,231.75,269],'ajto':[319.75,348,383.25,426.5,478.5,538.75],'abl':[923,965,1013.5,1069.25,1127.75,1188.25,1244.75,1294.5],'aknas':[1336.25],'boj':[1439.5,1491.25,1551.5,1618,1686,1749.75,1805,1851.75,1889.75,1920.75]}}
SAROK={   # (egyik fal, másik fal, képoszlop)
 'kaloz':[('ajto','mosdo',317.25),('mosdo','fulbal',536.25),('veg','fulbal',563.75),('veg','boj',717.75),('boj','aknao',1275.5),('aknas','aknao',1332),('aknas','abl',1381),('abl','ajto',1926)],
 'dingi':[('veg','boj',153),('boj','aknao',829.75),('aknas','aknao',920),('aknas','abl',948),('ajto','mosdo',1754),('mosdo','fulbal',1935.5),('veg','fulbal',2027.5)],
 'korvett':[('rad','ajto',568.5),('ajto','abl',1065.25),('abl','aknas',1482),('aknao','aknas',1514.5),('aknao','boj',1580)],
 'fregatt':[('rad','ajto',1246),('ajto','abl',1715),('abl','aknas',60.5),('aknao','aknas',77),('aknao','boj',123.25)],
 'schooner':[('rad','ajto',296.5),('ajto','abl',886.75),('abl','aknas',1319.25),('aknao','aknas',1358),('aknao','boj',1398)]}
PADLO={
 'korvett':[('abl',1124.5,845.75),('abl',1163,858),('abl',1207,869),('abl',1265,877.5),('abl',1295,880.5)],'fregatt':[('abl',1766.5,813.75),('abl',1802,825),('abl',1843,835),('abl',1889,842.25),('abl',1937.5,846.5),('abl',1955,847.25)],
 'schooner':[('abl',917,836.75),('abl',959,848.75),('abl',1008.5,859.5),('abl',1067,865.75),('abl',1125,868.5)],'dingi':[('abl',1046,884.75),('abl',1115,885),('abl',1178,879.5),('veg',1,778.75),('veg',34,780.5),('veg',67,780.25),('veg',99.5,778.75),('veg',131.5,775.75)],
 'kaloz':[('veg',584.5,761),('veg',615,761),('veg',645,759),('veg',674,755.5),('veg',702,751)]}
def irany(u,v,dx,dz):
    """vízszintes szög és a lejtés tangense, a kis dőlés levonása után"""
    a=np.asarray(u,float)/2048*2*np.pi; e=(512-np.asarray(v,float))/1024*np.pi; d=np.stack([np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)],-1); d=d+np.cross(np.array([dx,0,dz]),d); return np.arctan2(d[...,2],d[...,0]),d[...,1]/np.hypot(d[...,0],d[...,2])
def illeszt(nev,ki=True):
    F=FAL[nev]; nevek=sorted(F); fg=[(w,L) for w,L in FUGA[nev].items()]; szak=[]      # fugacsoportok: ugyanazon a falon a '?' új, egész csempével eltolt számozást kezd
    for w,L in fg:
        n=0; el=0
        for q in L:
            if q=='?': el+=1; continue
            if q is not None: szak.append((w,el,n,q))
            n+=1
    cs=sorted({(w) for w,*_ in szak}); ug=sorted({(w,e) for w,e,*_ in szak if e>0})
    def bont(x): i=4+len(nevek); return x[0],x[1],x[2],x[3],dict(zip(nevek,x[4:i])),dict(zip(cs,x[i:i+len(cs)])),dict(zip(cs,x[i+len(cs):]))
    egesz={}
    def res(x,reszl=False):
        t,dx,dz,h,D,c,fe=bont(x); R=[]; N=[]
        A=lambda w:t+F[w]*np.pi/2; wr=lambda q:(q+np.pi)%(2*np.pi)-np.pi
        for w,e,n,u in szak:
            a,_=irany(u,V0[nev],dx,dz); g=wr(a-A(w)-fe[w]); s=D[w]*np.tan(g); m=n+c[w]
            if e>0: m+=egesz.setdefault((w,e),round(float(s-m-0*e)) if (w,e) not in egesz else 0)
            R.append((s-m)*np.cos(g)**2/D[w]*2048/2/np.pi); N.append((w,n,u))
        for a_,b_,u in SAROK[nev]:
            a,_=irany(u,V0[nev],dx,dz); k=(F[b_]-F[a_])%4; o=1 if k==1 else -1; g=np.arctan2(o*D[b_],D[a_]); R.append(wr(a-A(a_)-g)*2048/2/np.pi*2.5); N.append((a_,b_,u))
        for w,u,v in PADLO[nev]:
            a,l=irany(u,v,dx,dz); g=wr(a-A(w)); y=l*D[w]/np.cos(g); R.append((y+h)*np.cos(np.arctan(l))**2/(D[w]/np.cos(g))*2048/2/np.pi*.7); N.append((w,'padló',u))
        if reszl: return np.array(R),N
        return np.r_[np.array(R),dx/np.radians(.3)*2.,dz/np.radians(.3)*2.,np.array([fe[w] for w in cs])/np.radians(.8)*2.]
    x0=np.r_[IR[nev]/2048*2*np.pi,0,0,10.15,[D0[nev][w] for w in nevek],np.zeros(2*len(cs))]
    for i,w in enumerate(cs):      # kezdő fázis
        L=[(e,n,u) for q,e,n,u in szak if q==w and e==0]; a=np.array([u for *_,u in L])/2048*2*np.pi; g=(a-x0[0]-F[w]*np.pi/2+np.pi)%(2*np.pi)-np.pi; x0[4+len(nevek)+i]=np.mean(D0[nev][w]*np.tan(g)-np.array([n for _,n,_ in L]))
    jo=None
    for kor in range(4):
        egesz.clear(); r=least_squares(res,x0 if jo is None else jo.x,loss='soft_l1',f_scale=1.); jo=r
    t,dx,dz,h,D,c,fe=bont(jo.x); R,N=res(jo.x,True)
    if ki:
        print(nev,'eltérés %.2f képpont (legnagyobb %.2f: %s)'%(np.sqrt((R**2).mean()),np.abs(R).max(),N[int(np.abs(R).argmax())]),'magasság %.3f csempe'%h,'dőlés %.2f %.2f fok'%(np.degrees(dx),np.degrees(dz)),'irány %.1f'%(t/2/np.pi*2048),'falak elfordulása',{w:round(float(np.degrees(v)),1) for w,v in fe.items()}); print('    ',{k:round(float(v),3) for k,v in D.items()}); print('    ',[(n,round(float(q),1)) for q,n in zip(R,N) if abs(q)>1.2])
    return t,dx,dz,h,D
from falak import CSEMPE, FURDOVEG      # egy csempe a fugával az adott lakás léptékében; a fürdő helye
def meretek(nev):
    """a kamera távolsága a fürdő falaitól a lakás tengelyein: {('x'|'z', 'min'|'max'|'be'): előjeles távolság m}, a kamera magassága, a kép elfordulása"""
    t,dx,dz,h,D=pickle.load(open('/home/claude/build/ter/csempemeres.pkl','rb'))[nev]; w=CSEMPE[nev]
    if nev in('kaloz','dingi'): f={(0,'max'):D['abl'],(0,'be'):-D['mosdo'],(0,'min'):-D['veg'],(1,'max'):D['ajto'],(1,'be'):D['fulbal'],(1,'min'):-D['boj']}; akna=(D['aknao'],D['abl'],-D['boj'],-D['aknas'])
    else: f={(0,'max'):D['ajto'],(0,'min'):-D['boj'],(1,'max'):D['abl'],(1,'min'):-D['rad']}; akna=(-D['boj'],-D['aknas'],D['aknao'],D['abl'])
    return {k:float(v*w) for k,v in f.items()},float(h*w),-t,[float(q*w) for q in akna]
def furdohely(nev):
    """a fürdőfotó helye (x, z) a lakás tengelyein"""
    f=meretek(nev)[0]; return FURDOVEG[nev][0]-f[0,'max'],FURDOVEG[nev][1]-f[1,'max']
def sokszog(nev,x,z):
    f=meretek(nev)[0]; g=lambda q,m:round((x,z)[q]+f[q,m],3)
    if (0,'be') in f: return [(g(0,'min'),g(1,'min')),(g(0,'max'),g(1,'min')),(g(0,'max'),g(1,'max')),(g(0,'be'),g(1,'max')),(g(0,'be'),g(1,'be')),(g(0,'min'),g(1,'be'))]
    return [(g(0,'min'),g(1,'min')),(g(0,'max'),g(1,'min')),(g(0,'max'),g(1,'max')),(g(0,'min'),g(1,'max'))]
if __name__=='__main__':
    ki={n:illeszt(n) for n in ('korvett','dingi','kaloz','fregatt','schooner')}; pickle.dump(ki,open('/home/claude/build/ter/csempemeres.pkl','wb'))
