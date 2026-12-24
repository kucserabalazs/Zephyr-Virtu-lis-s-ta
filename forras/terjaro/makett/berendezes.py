# Az öt lakás bútorai a lakás saját terében (x, z méterben a falak mentén, y a padlótól). A helyek és a méretek a fotókból mérve:
# terkep.py / nagyterkep.py (felülnézeti mérőlapok) és siklista.py (falak, szekrények, pultok síkjai).
from butorok import *
FA=(196,160,124); FAV=(214,196,170); SOTET=(46,40,38); FEHER=(242,241,238); FEM=(176,180,184); PULT=(186,142,96); KLIMA=(240,240,238); BIZT=(38,120,100)
def zuhany_iv(s,cx,cz,r,iranyok,H=1.95):
    """íves zuhanykabin a sarokban: fehér tálca, króm keret; (cx,cz) a sarok, iranyok: (sx,sz) merre van a szoba belseje"""
    sx,sz=iranyok; t=np.linspace(0,np.pi/2,13); P=[(cx,cz)]+[(cx+sx*r*np.cos(a),cz+sz*r*np.sin(a)) for a in t]; s.lapos(P,.13,FEHER,False); cs=len(s.S); s.S.append(FEHER)
    for y0,y1,sz_,v in ((0,.13,FEHER,0),(H-.045,H,FEM,0),(.13,.155,FEM,0)):
        for a,b in zip(t[:-1],t[1:]):
            A,B=[np.array([cx+sx*r*np.cos(q),0,cz+sz*r*np.sin(q)]) for q in (a,b)]; m=(a+b)/2; s.L.append(dict(negy=np.array([A+[0,y1,0],B+[0,y1,0],B+[0,y0,0],A+[0,y0,0]])+[0,s.ym,0],n=np.array([sx*np.cos(m),0,sz*np.sin(m)]),foto=False,szin=sz_,cs=cs))
            if y1>1: s.L.append(dict(negy=np.array([A+[0,y1,0],B+[0,y1,0],B*[1,0,1]+[-sx*.03*np.cos(b),y1,-sz*.03*np.sin(b)],A+[-sx*.03*np.cos(a),y1,-sz*.03*np.sin(a)]])+[0,s.ym,0],n=np.array([0,1.,0]),foto=False,szin=sz_,cs=cs))
    for a in (0,.30,np.pi/2-.30,np.pi/2): x,z=cx+sx*r*np.cos(a),cz+sz*r*np.sin(a); s.doboz(x-.014,x+.014,z-.014,z+.014,.13,H,FEM)
def noveny(s,x,z,y,r=.045,m=.2,szin=(96,132,62),cserep=(238,236,232)):
    """kis cserepes fű"""
    s.maszk(x-.14,x+.14,z-.14,z+.14,y,y+m+.18,but=True); s.henger(x,z,r*.8,y,y+.07,cserep,'',12,r); rn=np.random.default_rng(int(abs(x*1000+z*77))); cs=len(s.S); s.S.append(szin)
    for i in range(16): a=i*2*np.pi*.382+rn.uniform(-.2,.2); d=np.array([np.cos(a),0,np.sin(a)]); o=np.array([-d[2],0,d[0]])*.008; A=np.array([x,y+.06,z]); B=A+d*rn.uniform(.02,.10)+[0,m*rn.uniform(.65,1.),0]; [s.L.append(dict(negy=np.array([A-o,A+o,B+o*.3,B-o*.3])+[0,s.ym,0],n=n,foto=False,szin=tuple(int(c*rn.uniform(.8,1.15)) for c in szin),cs=cs)) for n in (d*[-1,0,-1]+[0,.3,0],d+[0,-.3,0])]
def puff(s,x,z,r,h=.395): s.henger(x,z,r,0,h-.025,(61,45,41),'',28,None,False); s.henger(x,z,r,h-.025,h,(66,50,46),'',28,r*.88)
def konyhapult(s,x0,x1,z0,z1,eleje,h,also='*'):
    """alsó szekrénysor + egybefüggő munkalap; eleje: 'c' (z−), 'd' (z+), 'a' (x−), 'b' (x+)"""
    b=.035; k={'c':(0,0,b,0),'d':(0,0,0,-b),'a':(b,0,0,0),'b':(0,-b,0,0)}[eleje]; s.doboz(x0+k[0]+(.045 if eleje=='c' else .01),x1+k[1]-.01,z0+k[2],z1+k[3],0,h-.04,FAV,also,'fu'); s.doboz(x0,x1,z0,z1,h-.04,h,PULT,'*','u')
def furdo(s,x,z,irany,w,d=.44,szek=(112,94,80)):
    """mosdó szekrénnyel; (x,z) a fal pontja, irany: merre néz"""
    s._d(x,z,irany,.01,d-.03,-w/2+.02,w/2-.02,.22,.72,szek); s._d(x,z,irany,0,d,-w/2,w/2,.72,.84,FEHER,'f')
def dkorlap(x0,x1,z0,z1,merre):
    """egyik végén félköríves asztallap: merre: 'z1' vagy 'z0' a kerek vég"""
    r=(x1-x0)/2; cx=(x0+x1)/2; k=min(r,z1-z0-.1); t=np.linspace(0,np.pi,15)
    return [(x0,z0),(x1,z0)]+[(cx+r*np.cos(a),z1-k+k*np.sin(a)) for a in t] if merre=='z1' else [(x1,z1),(x0,z1)]+[(cx-r*np.cos(a),z0+k-k*np.sin(a)) for a in t]
def falipolc_tv(s,x,z,irany,w=.80,h=.47,y=1.80,ki=.16,yp=1.69,pw=.76,tvx=None,ford=0.):
    """polc a falon, fölötte tévé; tvx: a karon kinyúló, ford fokkal elfordított tévé helye"""
    s.polc(x,z,irany,w=pw,d=.23,y=yp,szin=FA); f=s._hely(x,z,irany); p=tvx or f(ki,0); s.tv(p[0],p[1],irany+ford,w=w,h=h,y=y); k=.5*(w+.16); s.maszk(p[0]-.09,p[0]+.05,p[1]-k,p[1]+k,y-.08,y+h+.08,forg=irany+ford)
    if tvx: c=((p[0]-x)*np.cos(np.radians(irany))+(p[1]-z)*np.sin(np.radians(irany)))-.05; o=-(p[0]-x)*np.sin(np.radians(irany))+(p[1]-z)*np.cos(np.radians(irany)); s._d(x,z,irany,0,max(.02,c),o-.02,o+.02,y+h*.45,y+h*.55,(28,28,30))
    q=[f(a,b) for a in (0,.27) for b in (-pw/2-.06,pw/2+.06)]; s.maszk(min(c[0] for c in q),max(c[0] for c in q),min(c[1] for c in q),max(c[1] for c in q),yp-.20,yp+.07)
def gomblampa(s,x,z,H=1.42,ir=(1,0),r=.09):
    """ívelt fekete állólámpa fehér gömbbel"""
    X,Z=x+ir[0]*.157,z+ir[1]*.157; s.maszk(x-.07,x+.07,z-.13,z+.13,0,H+.05); s.maszk(min(x,X)-.05,max(x,X)+.05,min(z,Z)-.05,max(z,Z)+.05,H-.12,H+.06); s.maszk(X-.16,X+.16,Z-.16,Z+.16,H-.34,H); s.henger(x,z,.13,0,.025,(26,26,28),'',22); s.henger(x,z,.012,.025,H-.05,(26,26,28),'',8,None,False); n=7; I=[(x+(X-x)*(1-np.cos(a))/2,H-.05+.05*np.sin(a),z+(Z-z)*(1-np.cos(a))/2) for a in np.linspace(0,np.pi,n)]
    for A,B in zip(I[:-1],I[1:]): m=[(p+q)/2 for p,q in zip(A,B)]; l=np.hypot(B[0]-A[0],B[2]-A[2])/2+.008; s.doboz(m[0]-l,m[0]+l,m[2]-.011,m[2]+.011,min(A[1],B[1])-.011,max(A[1],B[1])+.011,(26,26,28),'','',float(np.degrees(np.arctan2(Z-z,X-x))))
    s.henger(X,Z,.022,H-.13,H-.04,(26,26,28),'',10); s.gomb(X,H-.13-r*.85,Z,r,(246,244,238))
def dohanyzo(s,x0,x1,z0,z1,h=.44,szin=(150,130,114)):
    """dohányzóasztal alsó polccal"""
    s.asztal(x0,x1,z0,z1,h=h,szin=szin,lab=tuple(int(c*.88) for c in szin),vast=.055,be=.02,l=.08); s.doboz(x0+.05,x1-.05,z0+.05,z1-.05,.13,.165,tuple(int(c*.9) for c in szin))
def radiator_fal(s,x,z,irany,w=.7,y0=.07,y1=.50): s._d(x,z,irany,.01,.085,-w/2,w/2,y0,y1,(244,243,240),'b'); q=[s._hely(x,z,irany)(a,b) for a in (0,.14) for b in (-w/2-.08,w/2+.08)]; s.maszk(min(c[0] for c in q),max(c[0] for c in q),min(c[1] for c in q),max(c[1] for c in q),0,y1+.08)
def felso(s,tengely,elol,fal,sorok,polc=None,y0=1.41,y1=2.06):
    """faliszekrények: tengely 'x' (a hátsó fal mentén, z- felé néz) vagy 'z' (az oldalfal mentén, x- felé néz); polc: a két szekrény közti keskeny polc"""
    for a,b in sorok: s.doboz(a,b,elol,fal,y0,y1,FAV,'cab') if tengely=='x' else s.doboz(elol,fal,a,b,y0,y1,FAV,'acd')
    if polc: a,b=polc; s.doboz(a,b,fal-.20,fal,y0,y0+.022,(160,120,86)) if tengely=='x' else s.doboz(fal-.20,fal,a,b,y0,y0+.022,(160,120,86))
def mikro(s,x0,x1,z0,z1,eleje,y,h=.27): s.doboz(x0,x1,z0,z1,y,y+h,(232,232,230),eleje+'f')
def kavefozo(s,x0,x1,z0,z1,y,h=.31): s.doboz(x0,x1,z0,z1,y,y+h,(92,94,98),'*')
def haz(s,x,z,y,forg=0.): s.doboz(x-.055,x+.055,z-.015,z+.015,y,y+.12,(30,30,32),'','',forg); s.maszk(x-.09,x+.09,z-.06,z+.06,y,y+.18,but=True)
def korvett(s):
    s.fali('x',4.787,-1,.228,2.295,.745,.27,.18,KLIMA); s.fali('z',3.668,-1,2.304,2.281,.514,.438,.146,BIZT); P=.853
    # konyha a hátsó fal mentén
    konyhapult(s,1.992,4.812,2.996,3.702,'c',P); felso(s,'x',3.338,3.702,((3.938,4.812),(2.583,3.003)),(3.002,3.846)); mikro(s,2.255,2.667,3.301,3.674,'cb',P); kavefozo(s,2.7,2.9,3.43,3.63,P); s.papirtorlo(3.51,3.5,P); s.vizforralo(4.62,3.33,P)
    # előszoba: kis kerek asztal, fogas polc
    s.kerekasztal(1.193,2.236,.186,h=.357,szin=FEHER,lab=(196,160,118),talp=.03,rz=.39); [s.doboz(x-.015,x+.015,z-.015,z+.015,0,.45,(196,160,118)) for x,z in ((1.00,2.10),(1.27,2.14),(1.10,2.58))]; s.orchidea(1.06,1.99,.46,ir=40); s.polc(.88,2.065,0,w=.782,d=.225,y=2.067,szin=FA)
    # nappali
    dohanyzo(s,1.39,2.11,.906,1.643,szin=(166,144,124)); noveny(s,1.52,1.24,.44)
    s.fotel(1.845,-.557,9,w=.85,d=.78,h=.43,H=1.02,szin=(134,116,102),kar=(74,58,52),karsz=.13,karh=.62,ives=False)
    s.doboz(2.531,4.4,-2.34,-1.662,-.013,.184,(104,92,82)); s.doboz(2.527,4.484,-2.544,-1.709,.158,.364,(226,220,212),'f*'); s.doboz(2.568,4.421,-2.637,-2.557,.055,.734,(112,98,88),'fdab')
    s.doboz(3.732,4.504,-1.074,.745,.067,.156,(104,92,82)); s.doboz(3.694,4.487,-1.167,.801,.213,.407,(226,220,212),'f*'); s.doboz(4.737,4.802,-1.178,.697,.072,.747,(112,98,88),'acd')
    s.lampa(4.48,-1.47,H=1.465,r=.184,mag=.231)
    s.bisztroasztal(3.452,4.706,1.293,1.885)
    for x,z,i in ((3.73,1.08,104),(4.29,1.10,101),(3.71,2.12,-90),(4.39,2.10,-88)): s.szek(x,z,i,(122,80,44),(136,92,52),m=.41,H=.88,lecek=4)
    falipolc_tv(s,1.38,-.958,0,w=.745,h=.484,y=1.876,tvx=(1.536,-1.136),ford=.372)
    # hálószoba
    s.maszk(-.87,1.24,.93,1.0,0,2.05,['korvett-halo'],but=True); s.maszk(.03,.79,-1.56,-.70,.50,1.30,['korvett-halo2'],but=True); s.agy(-.48,1.226,-2.237,-.247,h=.487,fej='z0',fejh=.931,fejsz=(44,34,32),keret=(58,46,42),matrac=(168,148,132)); s.doboz(-.896,-.457,-2.637,-2.304,0,.759,(62,50,44),'*f'); puff(s,-.50,.24,.215); s.asztalilampa(-.80,-2.53,.64)
    s.doboz(-.906,.86,1.121,1.769,0,2.057,(168,146,124),'cb'); s.parnasor(.83,1.14,1.60,2.04,((.52,'v',2),(.32,'s',2),(.32,'s',2),(.52,'v',2)),-1); s.doboz(.901,1.367,1.048,1.433,0,.761,(240,238,234),'cf'); s.doboz(.9,1.08,1.101,1.366,.9,.999,(150,132,84)); s.maszk(-.40,.24,.42,1.04,0,.45,['korvett-'+q for q in ('halo','nappali','konyha','eloszoba','teraszajto')])
    # fürdő
    zuhany_iv(s,.73,1.89,.82,(-1,1)); s.szarito(-.43,1.88,90,w=.56,y0=.71,y1=1.98); furdo(s,-.814,2.643,0,.614); s.wc(-.34,3.30,0); s.bojler(-.785,3.28,0)
def dingi(s):
    s.fali('z',2.32,-1,1.61,2.089,.745,.27,.18,KLIMA); s.fali('x',3.143,-1,-.267,2.241,.463,.458,.096,BIZT); P=.874
    s.doboz(-.852,.658,-2.841,-2.46,0,1.988,(176,154,130),'d'); s.parnasor(-.93,-2.95,-2.48,1.98,((.30,'s',1),(.50,'v',1),(.52,'v',1),(.20,'s',1)))
    s.agy(-.769,.717,.165,2.185,h=.396,keret=(110,94,84),matrac=(216,206,194)); dohanyzo(s,.923,1.624,1.602,2.185,szin=(128,108,94)); s.asztalilampa(1.13,2.19,.44); s.maszk(-.97,-.28,-.62,.12,0,.10); gomblampa(s,-.64,.156,H=1.45,ir=(1,0),r=.076)
    s.fotel(-.24,-1.063,-2.4,w=.85,d=.84,h=.43,H=.90); radiator_fal(s,-.867,-.959,0,.76)
    s.hasab(dkorlap(.691,1.616,-2.152,-1.043,'z1'),.698,.72,(196,162,126)); s.doboz(.731,.699,-2.09,-1.608,0,.74,(190,156,120)); s.doboz(1.184,1.263,-1.433,-1.328,0,.702,(190,156,120)); noveny(s,1.12,-2.03,.74,m=.24); haz(s,1.38,-2.05,.74,20); s.szek(.94,-1.42,-9,(34,32,32),(40,38,38),m=.42,H=.86,lecek=2); falipolc_tv(s,1.101,-2.162,90,w=.712,h=.453,y=1.81,ki=.39,tvx=(1.068,-1.79),ford=18.601)
    s.doboz(2.464,3.15,-.434,2.298,P-.04,P,PULT,'*','u'); s.doboz(2.5,3.15,.133,2.163,0,P-.04,FAV,'ac','fu'); s.doboz(2.452,3.208,-.409,-.344,0,P-.04,(240,238,234)); s.szek(2.59,.01,0,(32,30,30),(38,36,36),m=.42,H=.84,lecek=2)
    felso(s,'z',2.763,3.15,((.133,.533),(1.403,2.174)),(.505,1.42)); mikro(s,2.783,3.208,1.777,2.174,'ac',P); kavefozo(s,2.92,3.12,1.58,1.77,P); s.papirtorlo(2.98,.38,P); s.vizforralo(2.97,.2,P); s.doboz(3.,3.204,-.096,.122,P,P+.18,(236,236,234)); s.maszk(2.94,3.13,-.2,.13,P,P+.22,but=True)
    # fürdő
    furdo(s,1.619,-1.925,0,.565); s.wc(2.60,-2.80,90); s.bojler(2.54,-3.17,90); s.szarito(2.03,-3.17,90,w=.46,y0=.92,y1=2.0); s.doboz(1.636,1.609,-3.212,-2.834,.127,1.966,(236,232,226),'*'); s.doboz(1.631,1.627,-3.222,-2.251,2.155,2.16,FEHER)
def fregatt(s):
    s.fali('x',1.791,-1,-12.371,2.241,.745,.27,.18,KLIMA); s.fali('x',-3.601,1,-12.258,2.158,.69,.27,.14,KLIMA); s.fali('z',-8.151,-1,-.301,2.26,.445,.468,.143,BIZT); P=.865
    konyhapult(s,-.893,1.754,-8.804,-8.153,'c',P); felso(s,'x',-8.492,-8.153,((.95,1.764),),(-.105,.907),1.398); mikro(s,-.763,-.324,-8.511,-8.228,'cb',P); kavefozo(s,-.25,-.05,-8.42,-8.2,P); s.papirtorlo(.56,-8.32,P); s.vizforralo(1.6,-8.3,P)
    s.doboz(-.913,-.579,-11.467,-9.97,0,1.479,(206,180,148),'bcd'); falipolc_tv(s,-.928,-12.425,0,w=.703,h=.444,y=1.799,tvx=(-.792,-12.415),ford=-1.814)
    s.bisztroasztal(.49,1.764,-10.576,-9.893)
    for x,z,i in ((.82,-10.68,90),(1.43,-10.69,90),(.81,-9.86,-90),(1.42,-9.88,-90)): s.szek(x,z,i,(34,32,32),(42,40,40),m=.42,H=.86,lecek=4)
    s.fotel(1.22,-11.62,180,w=.90,d=.90,h=.43,H=1.0); s.lampa(1.555,-12.17,H=1.43,r=.16,mag=.243,talp=.13)
    s.agy(.159,1.744,-14.258,-12.394,h=.352,keret=(96,82,74),matrac=(120,118,120))
    # hálószoba
    s.agy(-3.541,-1.628,-12.977,-11.42,h=.408,fej='x0',fejh=.932,fejsz=(34,32,34),keret=(44,38,38),matrac=(120,118,120)); s.doboz(-3.53,-3.393,-13.365,-12.995,0,.737,(240,238,234),'*'); s.doboz(-3.53,-3.37,-11.364,-10.952,0,.713,(240,238,234),'*'); puff(s,-3.36,-13.62,.205); s.asztalilampa(-3.53,-13.16,.70); radiator_fal(s,-3.049,-13.909,90,.742,.11,.418); s.doboz(-3.54,-2.168,-10.588,-10.202,0,2.019,(184,156,126),'cb'); s.parnasor(-2.12,-10.64,-10.24,1.97,((.52,'v',1),(.46,'v',1),(.26,'s',1),(.25,'s',1)),-1)
    # fürdő
    zuhany_iv(s,-2.11,-9.93,.80,(-1,1)); s.szarito(-3.32,-9.94,90,w=.48,y0=.82,y1=1.95); furdo(s,-3.589,-9.242,0,.743); s.wc(-3.20,-8.52,0); s.bojler(-3.637,-8.50,0)
def kaloz(s):
    s.fali('z',1.995,-1,1.543,2.121,.745,.27,.18,KLIMA); s.fali('x',3.314,-1,-.635,2.257,.398,.433,.172,BIZT); P=.892
    s.doboz(-.699,.863,-3.531,-2.849,0,2.058,(176,150,124),'d'); s.parnasor(-.72,-3.40,-2.94,1.98,((.28,'f',1),(.30,'s',2),(.44,'v',1),(.55,'v',1)))
    s.fotel(-.03,-1.361,1.5,w=.82,d=.94,h=.43,H=.91); s.doboz(-.618,-.233,-.474,-.124,0,.78,(240,238,234),'*'); s.lampa(-.446,-.683,H=1.483,r=.183,mag=.24); s.orchidea(-.50,-.30,.74,ir=60)
    s.agy(-.592,1.045,-.099,1.919,h=.445,keret=(120,98,84),matrac=(110,112,120)); dohanyzo(s,1.029,1.687,1.241,1.964,szin=(138,116,102)); s.asztalilampa(1.22,1.84,.44)
    s.hasab(dkorlap(.92,1.784,-2.551,-1.483,'z1'),.705,.755,(202,166,130)); s.doboz(.94,1.029,-2.551,-2.194,0,.742,(192,156,120)); s.doboz(1.434,1.509,-1.866,-1.753,0,.705,(192,156,120)); noveny(s,1.68,-2.44,.74,m=.26); haz(s,1.70,-2.28,.74,70); s.szek(1.09,-1.95,-6,(34,32,32),(40,38,38),m=.42,H=.86,lecek=3); falipolc_tv(s,1.333,-2.561,90,w=.787,h=.451,y=1.836,yp=1.756,tvx=(1.317,-2.427),ford=.291)
    s.doboz(2.636,3.31,-.771,1.9,P-.04,P,PULT,'*','u'); s.doboz(2.653,3.31,-.011,1.928,0,P-.04,FAV,'ad','fu'); s.doboz(2.655,3.3,-.768,-.736,0,P-.04,(240,238,234)); s.szek(2.66,-.31,-3,(32,30,30),(38,36,36),m=.42,H=.86,lecek=3)
    felso(s,'z',2.967,3.31,((-.264,.095),(1.065,1.891)),(.265,.99),1.434,2.054); mikro(s,2.926,3.3,1.437,1.81,'ac',P); kavefozo(s,3.08,3.28,1.25,1.44,P); s.papirtorlo(3.2,-.3,P); s.vizforralo(3.19,-.62,P)
    # fürdő
    furdo(s,1.938,-2.249,0,.637); s.wc(2.86,-3.05,90); s.bojler(2.94,-3.41,90); s.szarito(2.30,-3.42,90,w=.48,y0=.94,y1=2.02); s.doboz(1.908,1.968,-3.4,-3.273,.112,1.929,(236,232,226),'*'); s.doboz(1.839,1.908,-3.4,-2.62,2.11,2.111,FEHER)
def schooner(s):
    s.fali('z',2.226,-1,-1.083,2.243,.745,.27,.18,KLIMA); s.fali('z',4.447,-1,1.926,2.259,.427,.394,.154,BIZT); P=.917
    # hálószoba
    s.doboz(-2.016,-1.525,-2.287,.147,0,min(2.386,s.teto),(40,34,34),'b'); s.agy(1.152,3.47,-1.548,.14,h=.445,fej='x1',fejh=.845,fejsz=(38,32,32),keret=(52,42,40),matrac=(168,148,132)); s.doboz(3.313,3.704,-2.099,-1.747,0,.747,(48,40,38),'*')
    s.kagylofotel(-.36,-1.62,52,r=.38); s.maszk(-.86,.10,-2.10,-1.18,0,.84); s.maszk(.62,.80,-1.98,-1.72,.46,.90,but=True); s.orchidea(.27,-1.94,.46,(232,132,160),ir=200); haz(s,.12,-1.90,.46,-15); s.kerekasztal(.371,-1.753,.404,h=.448,szin=FEHER,lab=(196,160,118),rz=.27,talp=.03); s.asztalilampa(3.52,-1.72,.64); [s.doboz(x-.016,x+.016,z-.016,z+.016,0,.445,(196,160,118)) for x,z in ((.18,-1.66),(.72,-1.66),(.44,-1.96))]
    # nappali
    s.kerekasztal(-1.042,1.135,.518,h=.792,szin=FEHER,lab=(232,230,226)); s.orchidea(-1.21,1.23,.74,ir=-60)
    for x,z,g in ((-.56,.83,146),(-.70,1.59,-131),(-1.44,1.94,-64),(-1.535,.62,48)): s.szek(x,z,g,(30,29,30),(36,35,36),m=.44,H=.90,lecek=5,karfa=False)
    falipolc_tv(s,-2.026,1.234,0,w=.741,h=.449,y=1.891,yp=1.838,tvx=(-1.711,1.21),ford=-.051)
    s.doboz(-.24,.252,2.499,3.052,0,1.523,(228,232,236),'*'); s.fotel(.705,.744,91.6,w=.80,d=.86,h=.43,H=1.07,szin=(134,116,102),kar=(74,58,52),karsz=.13,karh=.62,ives=False); dohanyzo(s,1.105,1.811,.257,.984,szin=(116,98,88)); noveny(s,1.50,.44,.44,m=.24); s.asztalilampa(1.75,.38,.44)
    s.agy(1.839,3.466,.284,2.441,h=.447,keret=(112,96,88),matrac=(172,154,140))
    # konyha: L alakú pult
    s.doboz(2.851,3.46,2.473,4.423,P-.04,P,PULT,'*','ud'); s.doboz(1.667,2.775,3.778,4.423,P-.04,P,PULT,'*','ub'); s.doboz(2.853,3.46,3.105,4.34,0,P-.04,FAV,'ac','fu'); s.doboz(1.759,2.852,3.804,4.34,0,P-.04,FAV,'ca','fub'); s.doboz(2.803,3.45,2.525,2.602,0,P-.04,(240,238,234))
    felso(s,'z',3.173,3.46,((2.562,3.816),),None,1.482,2.102); s.doboz(3.15,3.46,3.86,4.33,1.48,1.5,(176,128,84)); mikro(s,3.164,3.45,3.811,4.273,'a',1.492); kavefozo(s,3.27,3.47,4.15,4.35,P); s.papirtorlo(3.33,3.1,P)
    # fürdő
    zuhany_iv(s,-.49,2.35,.84,(-1,1)); s.szarito(-1.73,2.35,90,w=.48,y0=.79,y1=1.95); furdo(s,-1.991,3.105,0,.677); s.wc(-1.60,3.98,0); s.bojler(-2.056,3.94,0)
B=dict(korvett=korvett,dingi=dingi,fregatt=fregatt,kaloz=kaloz,schooner=schooner)
def mintapotlas(im,lat,be,csempe=11,ker=5,le=6,tav=62,minta=None):
    """a padló nem látott részei: kis négyzetenként a látható padlóból átmásolt, a szomszédaihoz legjobban illő folt (a fuga és az erezet így folytatódik)"""
    h,w=im.shape[:2]; H,W=h//le,w//le; k=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA).astype(np.int16); is_=cv2.resize(lat.astype(np.uint8),(W,H),interpolation=cv2.INTER_NEAREST)>0; is_=cv2.erode(is_.astype(np.uint8),np.ones((3,3),np.uint8))>0; bent=cv2.resize(be.astype(np.uint8),(W,H),interpolation=cv2.INTER_NEAREST)>0; ered=is_.copy() if minta is None else is_&(cv2.resize(minta.astype(np.uint8),(W,H),interpolation=cv2.INTER_NEAREST)>0); ki=im.astype(np.float32).copy(); suly=(lat>0).astype(np.float32); kell=bent&~is_
    dy,dx=np.meshgrid(np.arange(-tav,tav+1,2),np.arange(-tav,tav+1,2),indexing='ij'); el=np.c_[dy.ravel(),dx.ravel()]; el=el[np.hypot(el[:,0],el[:,1])>csempe*.7]; rn=np.random.default_rng(0); egesz=cv2.integral(ered.astype(np.uint8)); db=0
    tv=cv2.distanceTransform((~is_).astype(np.uint8),cv2.DIST_L2,5); L=[(tv[i:i+csempe,j:j+csempe][kell[i:i+csempe,j:j+csempe]].mean(),i,j) for i in range(0,H,csempe) for j in range(0,W,csempe) if kell[i:i+csempe,j:j+csempe].any()]
    for _,i,j in sorted(L):
        i0,i1,j0,j1=max(0,i-ker),min(H,i+csempe+ker),max(0,j-ker),min(W,j+csempe+ker); v=is_[i0:i1,j0:j1]; yy,xx=np.nonzero(v); a=el[(el[:,0]+i0>=0)&(el[:,0]+i1<=H)&(el[:,1]+j0>=0)&(el[:,1]+j1<=W)]
        if not len(a): continue
        A0,A1,B0,B1=a[:,0]+i0,a[:,0]+i1,a[:,1]+j0,a[:,1]+j1; t=egesz[A1,B1]-egesz[A0,B1]-egesz[A1,B0]+egesz[A0,B0]; a=a[t>=.985*(i1-i0)*(j1-j0)]
        if not len(a): continue
        if len(yy)>12:
            s=rn.permutation(len(yy))[:110]; yy,xx=yy[s]+i0,xx[s]+j0; D=k[yy[None]+a[:,:1],xx[None]+a[:,1:]].astype(np.float32)-k[yy,xx][None]; m=np.clip(D.mean(1,keepdims=True),-14,14); c=np.abs(D-m).mean((1,2))+.35*np.abs(m).mean((1,2)); q=int(c.argmin()); elt=m[q,0]
        else: q=int(rn.integers(len(a))); elt=np.zeros(3,np.float32)
        dY,dX=a[q]*le; b=ker*le//2; I0,I1,J0,J1=max(0,i*le-b),min(h,(i+csempe)*le+b),max(0,j*le-b),min(w,(j+csempe)*le+b); I0,I1=max(I0,-dY),min(I1,h-dY); J0,J1=max(J0,-dX),min(J1,w-dX); f=im[I0+dY:I1+dY,J0+dX:J1+dX].astype(np.float32)-elt; r=np.ones(f.shape[:2],np.float32); r[0]=r[-1]=0; r[:,0]=r[:,-1]=0; r=np.clip(cv2.distanceTransform((r>0).astype(np.uint8),cv2.DIST_L2,3)/(2*b),0,1); s0=suly[I0:I1,J0:J1]; uj=r*(1-s0); n=s0+uj; T=ki[I0:I1,J0:J1]; ki[I0:I1,J0:J1]=np.where(n[...,None]>1e-3,(T*s0[...,None]+f*uj[...,None])/np.maximum(n,1e-3)[...,None],T); suly[I0:I1,J0:J1]=np.minimum(1,n); db+=1
        u=(slice(i,min(H,i+csempe)),slice(j,min(W,j+csempe))); is_[u]|=kell[u]; k[u]=cv2.resize(np.clip(ki[u[0].start*le:u[0].stop*le,u[1].start*le:u[1].stop*le],0,255),(u[1].stop-u[1].start,u[0].stop-u[0].start),interpolation=cv2.INTER_AREA).reshape(u[0].stop-u[0].start,u[1].stop-u[1].start,3).astype(np.int16)
    return np.clip(ki,0,255).astype(np.uint8),suly,db
lab=lambda x: cv2.cvtColor(np.ascontiguousarray(np.clip(x,0,255)/255).astype(np.float32),cv2.COLOR_RGB2LAB)
def simamezo(k,s,alap,skalak=(.5,.25,.12,.06)):
    """súlyozott képpontokból lágy színmező: durvától a finom felé, ahol nincs adat, ott a durvább (végül az alap) marad"""
    h,w=s.shape; S=np.broadcast_to(np.asarray(alap,np.float32),(h,w,3)).copy(); s=s.astype(np.float32)
    for q in skalak: g=max(1.2,q*max(h,w)); G=lambda x: cv2.GaussianBlur(x,(0,0),g,borderType=cv2.BORDER_REFLECT_101); d=G(s); a=(d/(d+.03))[...,None]; S=G(k*s[...,None])/np.maximum(d,1e-5)[...,None]*a+S*(1-a)
    return S
def falmezo(o,jo,alap,le=9):
    """a fal saját, lágyan változó színe: a képek, függönyök, bútorok nem számítanak bele"""
    h,w=jo.shape; H,W=max(6,h//le),max(6,w//le); m=cv2.resize(jo.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA); k=cv2.resize((o*jo[...,None]).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)/np.maximum(m,1e-3)[...,None]; m=(m>.9).astype(np.float32); L=lab(k); g=cv2.magnitude(cv2.Sobel(L[...,0],cv2.CV_32F,1,0),cv2.Sobel(L[...,0],cv2.CV_32F,0,1)); sima=np.exp(-(g/14)**2); S=np.broadcast_to(np.asarray(alap,np.float32),(H,W,3)).copy()
    for sg in (34,24,18,16,16): d=np.sqrt((((L-lab(S))*np.float32([1,1.5,1.5]))**2).sum(-1)); s=m*sima*np.exp(-(d/sg)**2); S=simamezo(k,s,alap)
    nagy=lambda x,m=cv2.INTER_CUBIC:cv2.resize(x,(w,h),interpolation=m); return nagy(simamezo(k,s,alap,(.5,.25,.12,.06,.03,.015))),nagy(s,cv2.INTER_LINEAR),nagy(simamezo(k,s,alap,(.5,.3)))
def falalap(L):
    """a lakás falainak jellemző színe (a falképek világos, színtelen részéből)"""
    P=[]
    for o,jo in L:
        k=o[::9,::9][jo[::9,::9]>.5]
        if len(k)>50: q=lab(k[None])[0]; v=(q[:,0]>np.percentile(q[:,0],55))&(np.hypot(q[:,1],q[:,2])<16); P.append(k[v])
    P=np.concatenate(P); return np.median(P,0).astype(np.float32)
def csempe(S,o,j,m=.20,r=RS):
    """a fürdő falának nem látott része: fehér csempe a szoba fényében, 20 cm-es fugaráccsal; a rács helye a látszó fugákhoz igazodik"""
    h,w=j.shape; q=m/r; kul=np.clip(cv2.GaussianBlur(o,(0,0),6).mean(-1)-o.mean(-1),0,30)*(j>.5); y,x=np.arange(h),np.arange(w); faz=lambda ertek,n:int(np.argmax([ertek[np.minimum(n-1,np.round(np.arange(f,n,q)).astype(int))].mean() if f<n else 0 for f in np.arange(0,q,1)])); fx,fy=faz(kul.sum(0)/np.maximum(1,(j>.5).sum(0)),w),faz(kul.sum(1)/np.maximum(1,(j>.5).sum(1)),h)
    tav=lambda a,f:np.abs((a-f+q/2)%q-q/2); vx,vy=np.clip(1.6-tav(x,fx),0,1),np.clip(1.6-tav(y,fy),0,1); v=np.maximum(vx[None],vy[:,None])[...,None]*.55; return S*(1-v)+S*np.float32([.66,.72,.76])*v
def falpotol(o,jo,alap,csempes):
    """a falnak a bútorok által eltakart része: a fal saját színe (fürdőben a csempe mintája)"""
    j=cv2.erode(cv2.morphologyEx(jo.astype(np.float32),cv2.MORPH_OPEN,np.ones((7,7))),np.ones((5,5))); h,w=j.shape; o=np.clip(o,0,255).astype(np.float32); t=np.clip(cv2.distanceTransform((j>.5).astype(np.uint8),cv2.DIST_L2,3)/5,0,1)[...,None]; S,sj,N=falmezo(o,j,alap)
    D=np.clip(.88*(N-S),-45,45)*np.clip(cv2.GaussianBlur(sj,(0,0),27)/.35,0,1)[...,None]; o=o+D*np.clip(o/90,0,1); S=S+D      # a fotók eltérő fényéből adódó foltok kisimítva
    if csempes: S=csempe(S,o,j)
    return np.clip(o*t+S*(1-t),0,255).astype(np.uint8)
def padlopotol(o,jo,bel=None):
    """a padló képe: a nem látott részek a járólap mintájával, a fotók közti fényfoltok kisimítva"""
    j=cv2.erode(cv2.morphologyEx(jo.astype(np.float32),cv2.MORPH_OPEN,np.ones((7,7))),np.ones((5,5))); im=np.clip(kitolt(o,j),0,255).astype(np.uint8); ki,s,_=mintapotlas(im,j>.5,np.ones(j.shape,bool),minta=bel); s=s[...,None]; K=ki*s+cv2.GaussianBlur(im,(0,0),9)*(1-s)
    h,w=j.shape; c=20; H,W=max(3,h//c),max(3,w//c); k=cv2.resize(K.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA); L=lab(cv2.GaussianBlur(k,(0,0),.8)); y,x=np.mgrid[:H,:W]; P=np.c_[y.ravel(),x.ravel()].astype(np.float32); Q=L.reshape(-1,3)*np.float32([1,1.6,1.6]); ny=L[...,0].ravel(); ki_=np.empty(len(P),np.float32)
    for a in range(0,len(P),800): d=((P[a:a+800,None]-P[None])**2).sum(-1)/(2*6.5**2)+((Q[a:a+800,None]-Q[None])**2).sum(-1)/(2*13**2); q=np.exp(-d); ki_[a:a+800]=(q*ny).sum(1)/q.sum(1)
    c_=np.maximum(ki_.reshape(H,W),np.median(L[...,0])-13); d=cv2.GaussianBlur(c_-L[...,0],(0,0),.7); d=cv2.resize(d,(w,h),interpolation=cv2.INTER_CUBIC); q=lab(K); q[...,0]=np.clip(q[...,0]+.8*d,0,100); return semleges(np.clip(cv2.cvtColor(q,cv2.COLOR_LAB2RGB)*255,0,255).astype(np.uint8))
def arnyekok(T,C,ym,a,b,r,alak):
    """a bútorok lágy árnyéka a padlón, a felületek alaprajzi vetületéből"""
    h,w=alak; t=T[C>=2]; y=t[...,1].min(1)-ym; M=[np.zeros((h,w),np.uint8) for _ in range(2)]; q=np.round((t[...,[0,2]]-a)/r*8).astype(np.int32)
    for m,also in zip(M,(.32,.95)): [cv2.fillConvexPoly(m,P,255,cv2.LINE_AA,3) for P in q[(y<also)&(y>-.01)]]
    g=lambda m,s:cv2.GaussianBlur(m,(0,0),s/r).astype(np.float32)/255; return 1-np.clip(.30*g(M[0],.05)+.16*g(M[0],.16)+.14*g(M[1],.12),0,.5)
NEMMINTA={'dingi':[(-.97,-.02,-.85,.40)],'fregatt':[(-2.9,-1.3,-14.36,-13.6)]}      # padlórészek, amik (zsinór, függöny alja miatt) nem lehetnek minta a pótláshoz
def epulet(Q,ym,Sz,Aj,T,C,r=RS):
    """falak, padló, küszöbök: tiszta síkok a fotókból"""
    L=[]; y0,y1,ya=ym,ym+VAG,ym+AJTOM; sik=lambda P0,U,V_,n,at:sikkep(Q,np.array(P0,float),np.array(U,float),np.array(V_,float),n,r,at); F_=[]
    for nev,P in Sz.items(): P=np.array(P); a,b=P.min(0),P.max(0); o,jo=sik((a[0],y0,a[1]),(b[0]-a[0],0,0),(0,0,b[1]-a[1]),(0,1,0),0); bel=np.zeros(jo.shape,np.uint8); cv2.fillPoly(bel,[np.round((P-a)/r).astype(np.int32)],1); [cv2.rectangle(bel,(int((q[0]-a[0])/r),int((q[2]-a[1])/r)),(int((q[1]-a[0])/r),int((q[3]-a[1])/r)),0,-1) for q in NEMMINTA.get(Q.lakas,[])]; bel=cv2.erode(cv2.copyMakeBorder(bel,1,1,1,1,cv2.BORDER_CONSTANT),np.ones((41,41),np.uint8))[1:-1,1:-1]>0; k=padlopotol(o,jo,bel); L.append(('padlo',nev,a,b,np.clip(k*arnyekok(T,C,ym,a,b,r,k.shape[:2])[...,None],0,255).astype(np.uint8)))
    for i,q in enumerate(Aj): a,b=np.array([q[0],q[2]]),np.array([q[1],q[3]]); o,jo=sik((a[0],y0,a[1]),(b[0]-a[0],0,0),(0,0,b[1]-a[1]),(0,1,0),0); k=potol(o,jo); L.append(('padlo',('ajto',i),a,b,k if k is not None else np.full((8,8,3),(120,110,100),np.uint8)))
    for nev,A,B,w,l in elek(Sz):
        d=(B-A)/l; ny=[]
        for q in Aj:
            c=np.array([[q[0],q[2]],[q[1],q[3]]]); h=sorted([(c[0]-A)@d,(c[1]-A)@d]); s=sorted([(c[0]-A)@w,(c[1]-A)@w])
            if s[0]<.02 and s[1]>-.02 and h[1]>.05 and h[0]<l-.05 and (s[1]-s[0])<.3: ny.append((max(0,h[0]),min(l,h[1])))
        ny.sort(); x=0.; dar=[]
        for a,b in ny: dar+=[(x,a,y0,y1)] if a-x>.02 else []; dar.append((a,b,ya,y1)); x=b
        if l-x>.02: dar.append((x,l,y0,y1))
        for a,b,u,v in dar: A_,B_=A+d*a,A+d*b; o,jo=sik((B_[0],v,B_[1]),(A_[0]-B_[0],0,A_[1]-B_[1]),(0,u-v,0),(w[0],0,w[1]),1); F_.append((nev,(A_,B_,w,u,v),o,jo))
    alap={False:falalap([(o,jo) for nev,_,o,jo in F_ if not nev.endswith('furdo')]),True:np.float32([214,213,211])}; L+=[('fal',nev,g,None,falpotol(o,jo,alap[nev.endswith('furdo')],nev.endswith('furdo'))) for nev,g,o,jo in F_]
    L,hely,Tx=csomagol(L,2600); H,S=Tx.shape[:2]; V=[];F=[];UV=[]
    for q,(x,y) in zip(L,hely):
        h,w=q[-1].shape[:2]; n=len(V)
        if q[0]=='padlo':
            a,b=q[2],q[3]; P=np.array(Sz[q[1]]) if not isinstance(q[1],tuple) else np.array([(a[0],a[1]),(b[0],a[1]),(b[0],b[1]),(a[0],b[1])]); xs=np.unique(P[:,0]);zs=np.unique(P[:,1]); pg=Polygon(P)
            for i in range(len(xs)-1):
                for j in range(len(zs)-1):
                    if not pg.contains(Point((xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2)): continue
                    n=len(V); c=[(xs[i],zs[j]),(xs[i+1],zs[j]),(xs[i+1],zs[j+1]),(xs[i],zs[j+1])]; V+=[(X,y0,Z_) for X,Z_ in c]; UV+=[((x+(X-a[0])/(b[0]-a[0])*w)/S,(y+(Z_-a[1])/(b[1]-a[1])*h)/H) for X,Z_ in c]; F+=[(n,n+2,n+1),(n,n+3,n+2)]
        else: A,B,nn,u,v=q[2]; V+=[(B[0],v,B[1]),(A[0],v,A[1]),(A[0],u,A[1]),(B[0],u,B[1])]; UV+=[(x/S,y/H),((x+w)/S,y/H),((x+w)/S,(y+h)/H),(x/S,(y+h)/H)]; F+=[(n,n+1,n+2),(n,n+2,n+3)]
    return np.array(V,np.float32),np.array(F,np.int32),np.array(UV,np.float32),Tx
LSU=ctypes.CDLL(MAPPA+'/libsugar.so'); LSU.sugar.argtypes=[np.ctypeslib.ndpointer(np.float64,flags='C'),I,I,I,np.ctypeslib.ndpointer(np.float32,flags='C'),np.ctypeslib.ndpointer(np.int32,flags='C')]
def haromszogek(S_,Sz,Aj,ym,mag=None):
    """a makett minden felülete háromszögekből: (n,3,3) és a fajtája (0: fal, 1: padló, 2: bútor teteje, 3: bútor); mag: az ajtónyílások magassága"""
    T=[];C=[]; add=lambda P,c:(T.extend([[P[0],P[1],P[2]],[P[0],P[2],P[3]]]),C.extend([c,c])); y0=ym; y1=lambda n:ym+S_.menny[n=='furdo']; mag=mag or [AJTOM]*len(Aj)
    for q in S_.L:
        if 'negy' in q: add(q['negy'],3)
        elif 'poly' in q: v,f=haromszogel(q['poly']); T.extend([[(v[i][0],q['y'],v[i][1]) for i in t] for t in f]); C.extend([2]*len(f))
        else: P0,U,V_=q['P0'],q['U'],q['V']; add([P0,P0+U,P0+U+V_,P0+V_],2 if q['n'][1]>.7 else 3)
    for n_,P in Sz.items(): v,f=haromszogel(Polygon(P)); T.extend([[(v[i][0],y0,v[i][1]) for i in t] for t in f]); C.extend([1]*len(f)); T.extend([[(v[i][0],y1(n_),v[i][1]) for i in t] for t in f]); C.extend([0]*len(f))
    for (a,b,c,d),m in zip(Aj,mag): ya=ym+m; add([(a,y0,c),(b,y0,c),(b,y0,d),(a,y0,d)],1); add([(a,ya,c),(b,ya,c),(b,ya,d),(a,ya,d)],0)
    for nev,A,B,w,l in elek(Sz):
        d=(B-A)/l; ny=[]
        for q,m in zip(Aj,mag):
            c=np.array([[q[0],q[2]],[q[1],q[3]]]); h=sorted([(c[0]-A)@d,(c[1]-A)@d]); s=sorted([(c[0]-A)@w,(c[1]-A)@w])
            if s[0]<.02 and s[1]>-.02 and h[1]>.05 and h[0]<l-.05 and (s[1]-s[0])<.3: ny.append((max(0,h[0]),min(l,h[1]),ym+m))
        ny.sort(); x=0.; dar=[]
        for a,b,ya in ny: dar+=[(x,a,y0,y1(nev))] if a-x>.02 else []; dar.append((a,b,ya,y1(nev))); x=b
        if l-x>.02: dar.append((x,l,y0,y1(nev)))
        for a,b,u,v in dar: p,q=A+d*a,A+d*b; add([(p[0],u,p[1]),(q[0],u,q[1]),(q[0],v,q[1]),(p[0],v,p[1])],0)
    return np.array(T,float),np.array(C)
def modellmely(k,rr,t,T,C,Mk=(),H=1024,W=2048):
    """a hely mélysége a makett saját felületeiből; ahol a fotón ennél jóval közelebb van valami (a makettből hiányzó apróság), ott a fotóé marad"""
    q=[m for m in Mk if m['fotok'] is None or k in m['fotok']]
    if q: e=[]; [e.extend([[P[0],P[1],P[2]],[P[0],P[2],P[3]]]) for P in [(m['P0'],m['P0']+m['U'],m['P0']+m['U']+m['V'],m['P0']+m['V']) for m in q]]; T=np.concatenate([T,np.array(e)]); C=np.r_[C,np.full(len(e),3)]
    X=np.ascontiguousarray(((T-t)@rr).reshape(-1,9)); D=np.full((H,W),60,np.float32); ix=np.full((H,W),-1,np.int32); LSU.sugar(X,len(X),W,H,D,ix); f=np.where(ix>=0,C[np.maximum(ix,0)],0); N=mely_(k); ar=np.choose(f,[.70,.70 if k.endswith('furdo') else .86,.68 if k.startswith('fregatt') else .80,.80]); el=(N<D*ar-.03).astype(np.uint8); el=cv2.morphologyEx(el,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))>0
    # a bútorok széle mentén keskeny sáv bizonytalan (a makett bútora és a fotó néhány cm-rel eltérhet): a mögöttes fal ott ne kapja meg a bútor színét
    but=((f>=2)&(ix>=0)).astype(np.uint8); s=cv2.dilate(np.hstack([but[:,-8:],but,but[:,:8]]),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))[:,8:-8]; kozel=(s>0)&(but==0)&(D>.6); D2=D.copy(); mn=cv2.erode(np.hstack([D[:,-8:],D,D[:,:8]]),np.ones((11,11),np.uint8))[:,8:-8]; D2[kozel&(mn<D*.93)]=mn[kozel&(mn<D*.93)]; return np.where(el,np.minimum(N,D2),D2).astype(np.float32)
def keszit(nev):
    """a lakás makettje: falak és padló a fotókból, bútorok tiszta testekből"""
    t0=time.time(); ids,R,p,ym,Sz,Aj=pozok(nev); M=dict(ids=ids,R=R,p=p,ym=ym,S=2048); v,n=mintapontok(ids,R,p); M['v'],M['n']=v,n; Q=Kepek(M); i=ids.index(nev+'-furdo'); Q.g=np.clip(Q.g,.86,1.2); Q.g[i]=1.06; Q.g=np.ascontiguousarray(Q.g.astype(np.float32)); S_=Szoba(ym); B[nev](S_); Q.lakas=nev
    T,C=haromszogek(S_,Sz,Aj,ym); Dk={k:modellmely(k,r,t,T,C,S_.M) for k,r,t in zip(ids,R,p)}; Q.D=np.ascontiguousarray(np.stack([Dk[k] for k in ids]))
    eV,eF,eU,eT=epulet(Q,ym,Sz,Aj,T,C)
    tV,tF,n0,K=teteje(ym,Sz,Aj); DkB={k:modellmely(k,r,t,T,C,[m for m in S_.M if m['but']]) for k,r,t in zip(ids,R,p)}; X=osszerak(elemek(S_,ids,R,p,Q,Dk=DkB)); print(nev,'kész',round(time.time()-t0,1),'s; bútorlap',len(S_.L),'textúra',X[3].shape,'épület',eT.shape); return dict(M=M,butor=X,epulet=(eV,eF,eU,eT),teto=(tV,tF,n0),K=K,Sz=Sz,Aj=Aj)
def mintapontok(ids,R,p,n=30000):
    """felületi pontok a fotók fényerejének összehangolásához"""
    P=[];N=[]
    for k,r,t in zip(ids,R,p):
        D=mely_(k); u,v=np.meshgrid((np.arange(512)+.5)/512,(np.arange(256)+.5)/256); d=dir_uv(u,v); z=cv2.resize(D,(512,256),interpolation=cv2.INTER_NEAREST); X=(d*z[...,None])@r.T+t; a=np.roll(X,-2,1)-np.roll(X,2,1); b=np.zeros_like(X); b[2:-2]=X[4:]-X[:-4]; m=np.cross(a,b); m/=np.linalg.norm(m,axis=-1,keepdims=True)+1e-9; m*=-np.sign((m*(X-t)).sum(-1,keepdims=True)); j=(v>.15)&(v<.85)&(z<5); P.append(X[j]); N.append(m[j])
    P=np.concatenate(P); N=np.concatenate(N); i=np.random.default_rng(1).permutation(len(P))[:n]; return P[i],N[i]
if __name__=='__main__':
    for nev in sys.argv[1:]: X=keszit(nev); pickle.dump(X,open(f'{MAPPA}/{nev}.pkl','wb')); k=kep(X,((70,50),(160,50),(250,50),(90,86)),1200,900); cv2.imwrite(f'/tmp/b-{nev}.jpg',np.vstack([np.hstack(k[:2]),np.hstack(k[2:])]),[1,88])
