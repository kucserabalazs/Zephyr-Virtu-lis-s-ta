# Az öt lakás bútorai a lakás saját terében (x, z méterben a falak mentén, y a padlótól). A helyek és a méretek a fotókból mérve:
# meres/siklap.py (a fotók kiterítve egy adott síkra, 10 cm-es ráccsal), a falak: falak.py.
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
def kerek3(a,b,c,r):
    """lekerekített háromszög alaprajzú asztallap"""
    return [tuple(q) for q in np.array(Polygon([a,b,c]).buffer(r,8).exterior.coords)[:-1]]
def konyhapult(s,x0,x1,z0,z1,eleje,h,also='*',be=(.045,.035)):
    """alsó szekrénysor + egybefüggő munkalap; eleje: 'c' (z−), 'd' (z+), 'a' (x−), 'b' (x+); be: a szekrénysor beljebb áll a munkalap végénél és elejénél"""
    b=be[1]; k={'c':(0,0,b,0),'d':(0,0,0,-b),'a':(b,0,0,0),'b':(0,-b,0,0)}[eleje]; s.doboz(x0+k[0]+(be[0] if eleje=='c' else .01),x1+k[1]-.01,z0+k[2],z1+k[3],0,h-.04,FAV,also,'fu'); s.doboz(x0,x1,z0,z1,h-.04,h,PULT,'*','u')
def furdo(s,x,z,irany,w,d=.44,szek=(112,94,80)):
    """mosdó szekrénnyel; (x,z) a fal pontja, irany: merre néz"""
    s._d(x,z,irany,.01,d-.03,-w/2+.02,w/2-.02,.22,.72,szek); s._d(x,z,irany,0,d,-w/2,w/2,.72,.84,FEHER,'f')
def dkorlap(x0,x1,z0,z1,merre):
    """egyik végén félköríves asztallap: merre: 'z1' vagy 'z0' a kerek vég"""
    r=(x1-x0)/2; cx=(x0+x1)/2; k=min(r,z1-z0-.1); t=np.linspace(0,np.pi,15)
    return [(x0,z0),(x1,z0)]+[(cx+r*np.cos(a),z1-k+k*np.sin(a)) for a in t] if merre=='z1' else [(x1,z1),(x0,z1)]+[(cx-r*np.cos(a),z0+k-k*np.sin(a)) for a in t]
def falipolc_tv(s,x,z,irany,yp=1.69,pw=.72,tv=None):
    """polc a falon, fölötte a falikaron álló, lefelé billentett tévé; tv: (x,y,z közép, irány, dőlés, csavar) – ter/tevek.py méri"""
    s.polc(x,z,irany,w=pw,d=.23,y=yp,szin=FA); f=s._hely(x,z,irany); c=np.array(tv[:3]); s.ferdetv(*tv); s.maszk(c[0]-.13,c[0]+.10,c[2]-.52,c[2]+.52,c[1]-.36,c[1]+.38,forg=tv[3])
    a=(c[0]-x)*np.cos(np.radians(irany))+(c[2]-z)*np.sin(np.radians(irany)); o=-(c[0]-x)*np.sin(np.radians(irany))+(c[2]-z)*np.cos(np.radians(irany)); s._d(x,z,irany,0,max(.02,a-.05),o-.02,o+.02,c[1]-.03,c[1]+.02,(28,28,30))
    q=[f(a,b) for a in (0,.27) for b in (-pw/2-.06,pw/2+.06)]; s.maszk(min(c[0] for c in q),max(c[0] for c in q),min(c[1] for c in q),max(c[1] for c in q),yp-.20,yp+.07)
def gomblampa(s,x,z,H=1.42,ir=(1,0),r=.09):
    """ívelt fekete állólámpa fehér gömbbel"""
    X,Z=x+ir[0]*.157,z+ir[1]*.157; s.maszk(x-.07,x+.07,z-.13,z+.13,0,H+.05); s.maszk(min(x,X)-.05,max(x,X)+.05,min(z,Z)-.05,max(z,Z)+.05,H-.12,H+.06); s.maszk(X-.16,X+.16,Z-.16,Z+.16,H-.34,H); s.henger(x,z,.13,0,.025,(26,26,28),'',22); s.henger(x,z,.012,.025,H-.05,(26,26,28),'',8,None,False); n=7; I=[(x+(X-x)*(1-np.cos(a))/2,H-.05+.05*np.sin(a),z+(Z-z)*(1-np.cos(a))/2) for a in np.linspace(0,np.pi,n)]
    for A,B in zip(I[:-1],I[1:]): m=[(p+q)/2 for p,q in zip(A,B)]; l=np.hypot(B[0]-A[0],B[2]-A[2])/2+.008; s.doboz(m[0]-l,m[0]+l,m[2]-.011,m[2]+.011,min(A[1],B[1])-.011,max(A[1],B[1])+.011,(26,26,28),'','',float(np.degrees(np.arctan2(Z-z,X-x))))
    s.henger(X,Z,.022,H-.075,H-.03,(26,26,28),'',10); s.gomb(X,H-.062-r*.85,Z,r,(246,244,238))
def dohanyzo(s,x0,x1,z0,z1,h=.44,szin=(150,130,114)):
    """dohányzóasztal alsó polccal"""
    s.asztal(x0,x1,z0,z1,h=h,szin=szin,lab=tuple(int(c*.88) for c in szin),vast=.055,be=.02,l=.08); s.doboz(x0+.05,x1-.05,z0+.05,z1-.05,.13,.165,tuple(int(c*.9) for c in szin))
def radiator_fal(s,x,z,irany,w=.7,y0=.07,y1=.50): s._d(x,z,irany,.01,.085,-w/2,w/2,y0,y1,(244,243,240),'b'); q=[s._hely(x,z,irany)(a,b) for a in (0,.14) for b in (-w/2-.08,w/2+.08)]; s.maszk(min(c[0] for c in q),max(c[0] for c in q),min(c[1] for c in q),max(c[1] for c in q),0,y1+.08)
def felso(s,tengely,elol,fal,sorok,polc=None,y0=1.41,y1=2.06):
    """faliszekrények: tengely 'x' (a hátsó fal mentén, z- felé néz) vagy 'z' (az oldalfal mentén, x- felé néz); polc: a két szekrény közti keskeny polc;
    sorok: (eleje, vége) a fal mentén, vagy (eleje, vége, a front síkja, alja, teteje), ha a szekrények nem egyformák"""
    for a,b,*q in sorok:
        e_,a0,a1=q or (elol,y0,y1); s.doboz(a,b,e_,fal,a0,a1,FAV,'cab') if tengely=='x' else s.doboz(e_,fal,a,b,a0,a1,FAV,'acd')
    if polc: a,b=polc; s.doboz(a,b,fal-.20,fal,y0,y0+.022,(160,120,86)) if tengely=='x' else s.doboz(fal-.20,fal,a,b,y0,y0+.022,(160,120,86))
def mikro(s,x0,x1,z0,z1,eleje,y,h=.27): s.doboz(x0,x1,z0,z1,y,y+h,(232,232,230),eleje+'f')
def kavefozo(s,x0,x1,z0,z1,y,h=.31): s.doboz(x0,x1,z0,z1,y,y+h,(92,94,98),'*')
def haz(s,x,z,y,forg=0.): s.doboz(x-.055,x+.055,z-.015,z+.015,y,y+.12,(30,30,32),'','',forg); s.maszk(x-.09,x+.09,z-.06,z+.06,y,y+.18,but=True)
def korvett(s):
    s.menlampa(3.071,.421,.605,.03); s.menlampa(.312,-.564,.225,.03)
    s.fali('x',4.73,-1,.288,2.285,.72,.33,.19,KLIMA); s.fali('z',3.622,-1,2.28,2.318,.455,.487,.146,BIZT); P=.908
    # konyha a hátsó fal mentén
    konyhapult(s,2.074,4.719,2.991,3.632,'c',P,be=(.041,.026)); felso(s,'x',3.341,3.622,((3.906,4.70,3.35,1.465,2.088),(2.547,2.968,3.326,1.461,2.079)),(2.968,3.906),1.46,2.088); mikro(s,2.235,2.667,3.284,3.582,'cb',P); kavefozo(s,2.695,2.869,3.37,3.595,P); s.papirtorlo(3.467,3.437,P); s.vizforralo(4.535,3.272,P)
    # előszoba: kis kerek asztal, fogas polc
    s.kerekasztal(1.236,2.222,.209,h=.44,szin=FEHER,lab=(196,160,118),talp=.03,rz=.39); [s.doboz(x-.015,x+.015,z-.015,z+.015,0,.45,(196,160,118)) for x,z in ((1.00,2.10),(1.27,2.14),(1.10,2.58))]; s.orchidea(1.06,1.99,.46,ir=40); s.polc(.92,2.14,0,w=.72,d=.25,y=2.075,szin=FA)
    # nappali
    dohanyzo(s,1.431,2.119,.918,1.587,szin=(166,144,124)); noveny(s,1.52,1.24,.44)
    s.fotel(1.868,-.557,9,w=.85,d=.78,h=.43,H=1.02,szin=(134,116,102),kar=(74,58,52),karsz=.13,karh=.62,ives=False)
    s.doboz(2.573,4.68,-2.258,-1.562,.056,.23,(104,92,82)); s.doboz(2.577,4.716,-2.317,-1.542,.23,.441,(226,220,212),'f*'); s.doboz(2.629,4.723,-2.446,-2.328,.06,.782,(112,98,88),'fdab')
    s.doboz(3.756,4.70,-1.55,.729,.06,.188,(104,92,82)); s.doboz(3.729,4.646,-1.475,.768,.188,.417,(226,220,212),'f*'); s.doboz(4.646,4.715,-1.35,.735,.06,.822,(112,98,88),'acd')
    s.lampa(4.534,-1.449,H=1.495,r=.18,mag=.228)
    s.bisztroasztal(3.457,4.714,1.301,1.843)
    for x,z,i in ((3.73,1.08,104),(4.29,1.10,101),(3.71,2.12,-90),(4.39,2.10,-88)): s.szek(x,z,i,(122,80,44),(136,92,52),m=.41,H=.88,lecek=4)
    falipolc_tv(s,1.421,-.985,0,yp=1.70,tv=(1.612,2.083,-1.046,.4,10.1,1.0))
    # hálószoba
    s.maszk(-.779,1.125,.942,1.008,0,2.05,['korvett-halo'],but=True); s.maszk(.032,.718,-1.463,-.633,.50,1.30,['korvett-halo2'],but=True); s.agy(-.392,1.07,-2.188,-.2,h=.465,fej='z0',fejh=.902,fejsz=(44,34,32),keret=(58,46,42),matrac=(168,148,132)); s.doboz(-.804,-.471,-2.505,-2.145,0,.75,(62,50,44),'*f'); puff(s,-.446,.275,.215); s.asztalilampa(-.717,-2.401,.64)
    s.doboz(-.812,.848,1.111,1.746,0,2.051,(168,146,124),'cb'); s.parnasor(.83,1.145,1.59,2.04,((.52,'v',2),(.32,'s',2),(.32,'s',2),(.52,'v',2)),-1); s.doboz(.917,1.26,1.095,1.468,0,.797,(240,238,234),'cf'); s.doboz(.818,.98,1.121,1.363,.924,1.023,(150,132,84)); s.maszk(-.356,.221,.448,1.048,0,.45,['korvett-'+q for q in ('halo','nappali','konyha','eloszoba','teraszajto')])
    # fürdő
    zuhany_iv(s,.76,1.878,.82,(-1,1)); s.szarito(-.43,1.888,90,w=.56,y0=.71,y1=1.98); furdo(s,-.68,2.608,0,.67); s.wc(-.32,3.23,0); s.bojler(-.685,3.176,0,d=.275,y0=1.696); s.doboz(-.68,-.498,3.447,3.622,0,s.teto,(236,232,226),'*')
def dingi(s):
    s.menlampa(1.054,.126,.60,.055)
    s.fali('z',2.25,-1,1.478,2.03,.725,.31,.19,KLIMA); s.fali('x',3.027,-1,-.226,2.239,.45,.483,.096,BIZT); P=.869
    s.doboz(-.806,.665,-3.04,-2.374,0,2.001,(176,154,130),'d'); s.parnasor(-.93,-2.823,-2.383,1.98,((.34,'s',1),(.537,'v',1),(.556,'v',1),(.20,'s',1)))
    s.agy(-.711,.751,.202,2.232,h=.396,keret=(110,94,84),matrac=(216,206,194)); dohanyzo(s,.951,1.636,1.646,2.232,szin=(128,108,94)); s.asztalilampa(1.154,2.237,.44); s.maszk(-.911,-.231,-.587,.157,0,.10); gomblampa(s,-.637,.11,H=1.455,ir=(1,0),r=.10); s.maszk(-.80,-.30,-.03,.35,0,1.46)
    s.fotel(-.24,-1.063,-2.4,w=.85,d=.84,h=.43,H=.90); radiator_fal(s,-.808,-.937,0,.766)
    s.hasab(dkorlap(.725,1.629,-2.087,-1.012,'z1'),.698,.72,(196,162,126)); s.doboz(.738,.733,-1.933,-1.567,0,.728,(190,156,120)); s.doboz(1.27,1.3,-1.42,-1.294,0,.69,(190,156,120)); noveny(s,1.12,-2.03,.74,m=.24); haz(s,1.398,-1.992,.74,20); s.szek(.94,-1.391,-9,(34,32,32),(40,38,38),m=.42,H=.86,lecek=2); falipolc_tv(s,1.149,-2.086,90,yp=1.71,pw=.71,tv=(1.134,2.039,-1.773,111.5,12.1,.8))
    s.doboz(2.423,3.019,-.405,2.341,P-.04,P,PULT,'*','u'); s.doboz(2.462,3.019,.19,2.244,0,P-.04,FAV,'ac','fu'); s.doboz(2.439,3.092,-.372,-.318,0,P-.04,(240,238,234)); s.szek(2.59,.046,0,(32,30,30),(38,36,36),m=.42,H=.84,lecek=2)
    felso(s,'z',2.757,3.019,((.159,.578,2.757,1.42,2.026),(1.434,2.263,2.765,1.415,2.021)),(.578,1.434),1.42,2.02); mikro(s,2.73,3.026,1.84,2.206,'ac',P); kavefozo(s,2.81,2.992,1.624,1.815,P); s.papirtorlo(2.865,.419,P); s.vizforralo(2.856,.238,P); s.doboz(2.895,2.995,-.042,.151,P,P+.18,(236,236,234)); s.maszk(2.828,3.001,-.165,.167,P,P+.22,but=True)
    # fürdő
    furdo(s,1.73,-1.873,0,.646); s.wc(2.67,-2.685,90); s.bojler(2.611,-3.035,90,d=.253,y0=1.626); s.szarito(2.03,-3.025,90,w=.46,y0=.92,y1=2.0); s.maszk(2.80,2.94,-2.27,-1.51,0,2.12,['dingi-furdo'],forg=-8.7); s.maszk(2.68,2.92,-2.27,-1.51,.35,2.12,['dingi-furdo'],forg=-8.7); s.doboz(1.78,1.812,-3.018,-2.778,.13,1.938,(236,232,226),'*'); s.doboz(1.72,1.74,-3.035,-2.22,2.124,2.125,FEHER); s.doboz(2.831,3.027,-3.035,-2.908,0,s.teto,(236,232,226),'*')
def fregatt(s):
    s.menlampa(.406,-11.253,.605,.06); s.menlampa(-2.417,-12.302,.22,.065)
    s.fali('x',1.692,-1,-12.255,2.15,.71,.33,.19,KLIMA); s.fali('x',-3.72,1,-12.48,2.11,.70,.34,.14,KLIMA); s.fali('z',-8.19,-1,-.34,2.261,.452,.429,.143,BIZT); P=.877
    konyhapult(s,-.789,1.695,-8.797,-8.21,'c',P,be=(.001,.012)); felso(s,'x',-8.455,-8.21,((.886,1.66),),(-.024,.886),1.407,2.015); mikro(s,-.807,-.38,-8.494,-8.208,'cb',P); kavefozo(s,-.306,-.101,-8.438,-8.246,P); s.papirtorlo(.512,-8.376,P); s.vizforralo(1.519,-8.356,P)
    s.doboz(-.914,-.58,-11.441,-10.017,0,1.457,(206,180,148),'bcd'); falipolc_tv(s,-.930,-12.385,0,yp=1.668,tv=(-.841,1.980,-12.370,.1,10.2,1.9))
    s.bisztroasztal(.452,1.677,-10.534,-9.94)
    for x,z,i in ((.82,-10.68,90),(1.43,-10.69,90),(.81,-9.86,-90),(1.42,-9.88,-90)): s.szek(x,z,i,(34,32,32),(42,40,40),m=.42,H=.86,lecek=4)
    s.fotel(1.22,-11.62,180,w=.90,d=.90,h=.43,H=1.0); s.lampa(1.531,-12.063,H=1.421,r=.18,mag=.234,talp=.13)
    s.agy(.124,1.658,-13.959,-12.246,h=.352,keret=(96,82,74),matrac=(120,118,120))
    # hálószoba
    s.agy(-3.701,-1.683,-13.209,-11.612,h=.439,fej='x0',fejh=.85,fejsz=(34,32,34),keret=(44,38,38),matrac=(120,118,120)); s.doboz(-3.69,-3.401,-13.547,-13.254,0,.717,(240,238,234),'*'); s.doboz(-3.66,-3.368,-11.596,-11.277,0,.756,(240,238,234),'*'); puff(s,-3.513,-13.917,.205); s.asztalilampa(-3.69,-13.411,.70); radiator_fal(s,-3.033,-14.235,90,.69,.154,.521); s.doboz(-3.715,-2.218,-10.70,-10.155,0,2.02,(184,156,126),'cb'); s.parnasor(-2.12,-10.67,-10.21,2.02,((.52,'v',1),(.46,'v',1),(.26,'s',1),(.25,'s',1)),-1)
    # fürdő
    zuhany_iv(s,-2.045,-9.939,.80,(-1,1)); s.szarito(-3.32,-9.929,90,w=.48,y0=.82,y1=1.95); furdo(s,-3.617,-9.259,0,.739); s.wc(-3.28,-8.506,0); s.bojler(-3.617,-8.581,0,d=.265,y0=1.607); s.doboz(-3.617,-3.455,-8.308,-8.19,0,s.teto,(236,232,226),'*')
def kaloz(s):
    s.menlampa(1.193,-.254,.61,.035)
    s.fali('z',1.97,-1,1.535,2.11,.72,.33,.19,KLIMA); s.fali('x',3.262,-1,-.645,2.256,.421,.414,.172,BIZT); P=.915
    s.doboz(-.665,.849,-3.462,-2.795,0,2.053,(176,150,124),'d'); s.parnasor(-.72,-3.294,-2.885,1.98,((.287,'f',1),(.305,'s',2),(.443,'v',1),(.55,'v',1)))
    s.fotel(-.03,-1.361,1.5,w=.82,d=.94,h=.43,H=.91); s.doboz(-.648,-.265,-.466,-.102,0,.792,(240,238,234),'*'); s.lampa(-.464,-.667,H=1.510,r=.18,mag=.233); s.orchidea(-.50,-.30,.74,ir=60)
    s.agy(-.575,1.024,-.144,1.855,h=.46,keret=(120,98,84),matrac=(110,112,120)); dohanyzo(s,.991,1.685,1.316,1.969,szin=(138,116,102)); s.asztalilampa(1.2,1.79,.44)
    s.hasab(dkorlap(.911,1.744,-2.536,-1.459,'z1'),.705,.755,(202,166,130)); s.doboz(.941,.957,-2.55,-2.193,0,.744,(192,156,120)); s.doboz(1.474,1.488,-1.85,-1.741,0,.69,(192,156,120)); noveny(s,1.68,-2.418,.74,m=.26); haz(s,1.662,-2.259,.74,70); s.szek(1.09,-1.92,-6,(34,32,32),(40,38,38),m=.42,H=.86,lecek=3); falipolc_tv(s,1.328,-2.555,90,yp=1.747,pw=.74,tv=(1.304,2.070,-2.412,92.0,12.2,1.8))
    s.doboz(2.635,3.25,-.766,1.946,P-.04,P,PULT,'*','u'); s.doboz(2.668,3.25,.045,2.012,0,P-.04,FAV,'ad','fu'); s.doboz(2.581,3.24,-.747,-.729,0,P-.04,(240,238,234)); s.szek(2.66,-.312,-3,(32,30,30),(38,36,36),m=.42,H=.86,lecek=3)
    felso(s,'z',2.971,3.25,((-.295,.156),(1.121,1.965)),(.156,1.121),1.46,2.076); mikro(s,2.975,3.24,1.466,1.926,'ac',P); kavefozo(s,2.999,3.22,1.298,1.452,P); s.papirtorlo(3.141,-.302,P); s.vizforralo(3.131,-.615,P)
    # fürdő
    furdo(s,1.935,-2.249,0,.637); s.wc(2.90,-3.115,90); s.bojler(2.844,-3.487,90,d=.256,y0=1.660); s.szarito(2.30,-3.477,90,w=.48,y0=.94,y1=2.02); s.doboz(1.889,1.909,-3.477,-3.334,.12,1.936,(236,232,226),'*'); s.doboz(1.926,1.946,-3.487,-2.66,2.078,2.087,FEHER); s.doboz(3.121,3.262,-3.487,-3.301,0,s.teto,(236,232,226),'*')
def schooner(s):
    s.menlampa(1.926,2.295,.605,.045); s.menlampa(.779,-.957,.225,.05)
    s.fali('z',2.26,-1,-1.11,2.23,.725,.33,.145,KLIMA); s.fali('z',4.415,-1,1.959,2.242,.393,.349,.154,BIZT); P=.92
    # hálószoba
    s.doboz(-1.959,-1.373,-1.963,.119,0,min(2.214,s.teto),(40,34,34),'b'); s.agy(1.153,2.855,-1.393,.11,h=.522,fej='x1',fejh=.933,fejsz=(38,32,32),keret=(52,42,40),matrac=(168,148,132)); s.doboz(3.137,3.465,-1.982,-1.632,0,.744,(48,40,38),'*')
    s.kagylofotel(-.392,-1.392,52,r=.38); s.maszk(-.864,.044,-1.803,-1.017,0,.84); s.maszk(.536,.706,-1.702,-1.479,.46,.90,but=True); s.orchidea(.27,-1.898,.46,(232,132,160),ir=200); haz(s,.063,-1.633,.46,-15); s.hasab(kerek3((.08,-1.755),(.594,-1.742),(.309,-1.612),.189),.375,.375,FEHER); s.asztalilampa(3.282,-1.479,.64); [s.doboz(x-.016,x+.016,z-.016,z+.016,0,.375,(196,160,118)) for x,z in ((.08,-1.72),(.66,-1.70),(.34,-1.52))]
    # nappali
    s.kerekasztal(-.992,1.151,.518,h=.782,szin=FEHER,lab=(232,230,226)); s.orchidea(-1.21,1.23,.74,ir=-60)
    for x,z,g in ((-.56,.83,146),(-.70,1.59,-131),(-1.44,1.94,-64),(-1.535,.62,48)): s.szek(x,z,g,(30,29,30),(36,35,36),m=.44,H=.90,lecek=5,karfa=False)
    falipolc_tv(s,-1.965,1.274,0,yp=1.811,pw=.73,tv=(-1.717,2.088,1.227,-3.4,6.6,-.3))
    s.doboz(-.196,.333,2.488,3.077,0,1.513,(228,232,236),'*'); s.fotel(.705,.744,91.6,w=.80,d=.86,h=.43,H=1.07,szin=(134,116,102),kar=(74,58,52),karsz=.13,karh=.62,ives=False); dohanyzo(s,1.111,1.838,.281,.972,szin=(116,98,88)); noveny(s,1.50,.44,.44,m=.24); s.asztalilampa(1.785,.394,.44)
    s.agy(1.873,3.471,.305,2.453,h=.447,keret=(112,96,88),matrac=(172,154,140))
    # konyha: L alakú pult
    s.doboz(2.852,3.465,2.543,4.406,P-.04,P,PULT,'*','ud'); s.doboz(1.675,2.852,3.787,4.406,P-.04,P,PULT,'*','ub'); s.doboz(2.875,3.465,3.122,4.318,0,P-.04,FAV,'ac','fu'); s.doboz(1.829,2.838,3.792,4.35,0,P-.04,FAV,'ca','fub'); s.doboz(2.83,3.465,2.553,2.643,0,P-.04,(240,238,234))
    felso(s,'z',3.196,3.465,((2.569,3.824),),None,1.46,2.082); s.doboz(3.278,3.465,3.868,4.376,1.446,1.464,(176,128,84)); mikro(s,3.193,3.455,3.829,4.203,'a',1.465); kavefozo(s,3.254,3.475,4.089,4.339,P); s.papirtorlo(3.337,3.102,P)
    # fürdő
    zuhany_iv(s,-.415,2.48,.84,(-1,1)); s.szarito(-1.60,2.49,90,w=.48,y0=.79,y1=1.95); furdo(s,-1.894,3.101,0,.713); s.wc(-1.51,4.02,0); s.bojler(-1.894,3.971,0,d=.266,y0=1.699); s.doboz(-1.894,-1.746,4.224,4.415,0,s.teto,(236,232,226),'*')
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
            if s[0]<.02 and s[1]>-.02 and h[1]>.05 and h[0]<l-.05 and (s[1]-s[0])<.45: ny.append((max(0,h[0]),min(l,h[1])))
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
    T=[];C=[]; bz=getattr(S_,'melyseghez',False); add=lambda P,c:(T.extend([[P[0],P[1],P[2]],[P[0],P[2],P[3]]]),C.extend([c,c])); y0=ym; y1=lambda n:ym+S_.menny[n=='furdo']; mag=mag or [AJTOM]*len(Aj)
    for q in S_.L:
        if 'negy' in q: add(q['negy'],5 if bz and q.get('bz') else 3)
        elif 'poly' in q: v,f=haromszogel(q['poly']); T.extend([[(v[i][0],q['y'],v[i][1]) for i in t] for t in f]); C.extend([5 if bz and q.get('bz') else 2]*len(f))
        else: P0,U,V_=q['P0'],q['U'],q['V']; add([P0,P0+U,P0+U+V_,P0+V_],5 if bz and q.get('bz') else 2 if q['n'][1]>.7 else 3)
    for n_,P in Sz.items(): v,f=haromszogel(Polygon(P)); T.extend([[(v[i][0],y0,v[i][1]) for i in t] for t in f]); C.extend([1]*len(f)); T.extend([[(v[i][0],y1(n_),v[i][1]) for i in t] for t in f]); C.extend([0]*len(f))
    for (a,b,c,d),m in zip(Aj,mag): ya=ym+m; add([(a,y0,c),(b,y0,c),(b,y0,d),(a,y0,d)],1); add([(a,ya,c),(b,ya,c),(b,ya,d),(a,ya,d)],0)
    for nev,A,B,w,l in elek(Sz):
        d=(B-A)/l; ny=[]
        for q,m in zip(Aj,mag):
            c=np.array([[q[0],q[2]],[q[1],q[3]]]); h=sorted([(c[0]-A)@d,(c[1]-A)@d]); s=sorted([(c[0]-A)@w,(c[1]-A)@w])
            if s[0]<.02 and s[1]>-.02 and h[1]>.05 and h[0]<l-.05 and (s[1]-s[0])<.45: ny.append((max(0,h[0]),min(l,h[1]),ym+m))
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
    t0=time.time(); ids,R,p,ym,Sz,Aj=pozok(nev); M=dict(ids=ids,R=R,p=p,ym=ym,S=2048); v,n=mintapontok(ids,R,p); M['v'],M['n']=v,n; Q=Kepek(M); i=ids.index(nev+'-furdo'); Q.g=np.clip(Q.g,.86,1.2); Q.g[i]=1.06; Q.g=np.ascontiguousarray(Q.g.astype(np.float32)); S_=Szoba(ym); S_.menny=Z.MENNYEZET[nev]; B[nev](S_); Q.lakas=nev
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
