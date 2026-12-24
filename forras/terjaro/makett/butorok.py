# A 3D alaprajz bútorai tiszta testekből (egyenes pult, szekrény, ágy, asztal, szék…), a helyük és a méretük a fotókból mérve (meres/siklap.py),
# a felületük a 360°-os fotókból. Így semmi nem hajlik el, és nincsenek rongyos szélek.
from alap import *
RS=.005      # a makett képeinek felbontása: méter / képpont
ARNY={'fel':1.0,'le':.55,'x+':.80,'x-':.88,'z+':.84,'z-':.93}
def arny(n):
    """egyszínű lapok világossága az irányuk szerint (a formák így térben is olvashatók)"""
    n=np.asarray(n,float); n=n/(np.linalg.norm(n)+1e-9); s=ARNY['fel'] if n[1]>.7 else ARNY['le'] if n[1]<-.7 else (abs(n[0])*(ARNY['x+'] if n[0]>0 else ARNY['x-'])+abs(n[2])*(ARNY['z+'] if n[2]>0 else ARNY['z-']))/(abs(n[0])+abs(n[2])+1e-9); return s
class Szoba:
    """lapok gyűjtője: minden lap (P0, él1, él2, kifelé mutató irány, fajta, szín)"""
    teto=2.292      # eddig érnek a falak a 3D alaprajzon; a mennyezet alatt lévő testek (klíma, biztosítékdoboz) itt el vannak vágva
    menny=(2.555,2.555)      # belmagasság a szobákban és a fürdőben (szobak.MENNYEZET)
    def __init__(s,ym): s.L=[]; s.S=[]; s.ym=ym; s.M=[]
    def maszk(s,x0,x1,z0,z1,y0,y1,fotok=None,but=False,forg=0.):
        """nem rajzolt test: ami a fotókon itt áll (elmozdított puff, virág, lámpa pereme), az ne kerüljön a mögötte lévő falra, padlóra"""
        n=len(s.L); s.doboz(x0,x1,z0,z1,y0,y1,forg=forg); s.M+=[dict(q,fotok=fotok,but=but) for q in s.L[n:]]; del s.L[n:]
    def lap(s,P0,U,V_,n,foto,szin,cs=None): s.L.append(dict(P0=np.array(P0,float)+[0,s.ym,0],U=np.array(U,float),V=np.array(V_,float),n=np.array(n,float),foto=foto,szin=szin,cs=cs))
    def doboz(s,x0,x1,z0,z1,y0,y1,szin=(200,196,188),foto='',ki='',forg=0.,k=None):
        """téglatest; foto: mely lapok kapjanak fotót (f fel, a x−, b x+, c z−, d z+; '*' mind), ki: elhagyott lapok; forg: elforgatás fokban a k pont körül"""
        cx,cz=k or ((x0+x1)/2,(z0+z1)/2); a=np.radians(forg); ca,sa=np.cos(a),np.sin(a); f=lambda x,y,z:np.array([cx+(x-cx)*ca-(z-cz)*sa,y,cz+(x-cx)*sa+(z-cz)*ca]); g=lambda x,z:np.array([x*ca-z*sa,0,x*sa+z*ca]); cs=len(s.S); s.S.append(szin)
        Q={'f':(f(x0,y1,z0),f(x1,y1,z0),f(x0,y1,z1),(0,1,0)),'a':(f(x0,y1,z0),f(x0,y1,z1),f(x0,y0,z0),g(-1,0)),'b':(f(x1,y1,z1),f(x1,y1,z0),f(x1,y0,z1),g(1,0)),'c':(f(x1,y1,z0),f(x0,y1,z0),f(x1,y0,z0),g(0,-1)),'d':(f(x0,y1,z1),f(x1,y1,z1),f(x0,y0,z1),g(0,1)),'u':(f(x0,y0,z1),f(x1,y0,z1),f(x0,y0,z0),(0,-1,0))}
        for q,(A,B,C,n) in Q.items():
            if q in ki or (q=='u' and (y0<.06 or 'u' in ki)): continue
            s.lap(A,B-A,C-A,n,('*' in foto and q!='u') or q in foto,szin,cs)
    def menlampa(s,x,z,meret,d):
        """mennyezeti lámpatest: csak a séta mélységtérképéhez kell (a felülről nézett maketten nincs mennyezet)"""
        if getattr(s,'melyseghez',False): m=s.menny[0]; h=meret/2; s.doboz(x-h,x+h,z-h,z+h,m-d,m,(250,248,242),'*')
    def henger(s,x,z,r,y0,y1,szin,foto='',n=20,r2=None,teto=True):
        """henger vagy csonkakúp (r alul, r2 felül)"""
        r2=r if r2 is None else r2; cs=len(s.S); s.S.append(szin); t=np.linspace(0,2*np.pi,n+1); P=lambda q,rr,y:np.array([x+rr*np.cos(q),y,z+rr*np.sin(q)])
        for i in range(n):
            a,b=t[i],t[i+1]; m=(a+b)/2; A,B,C,D=P(a,r2,y1),P(b,r2,y1),P(b,r,y0),P(a,r,y0); s.L.append(dict(negy=np.array([A,B,C,D])+[0,s.ym,0],n=np.array([np.cos(m),0,np.sin(m)]),foto=False,szin=szin,cs=cs))
        if teto and r2>.004: s.kor(x,z,r2,y1,szin,'f' in foto,n,cs)
    def kor(s,x,z,r,y,szin,foto,n=28,cs=None,rz=None):
        t=np.linspace(0,2*np.pi,n,endpoint=False); s.L.append(dict(poly=Polygon(np.c_[x+r*np.cos(t),z+(rz or r)*np.sin(t)]),y=y+s.ym,n=np.array([0,1.,0]),foto=foto,szin=szin,cs=cs))
    def lapos(s,P,y,szin,foto=True): s.L.append(dict(poly=Polygon(P),y=y+s.ym,n=np.array([0,1.,0]),foto=foto,szin=szin,cs=None))
    def hasab(s,P,y0,y1,szin,foto=True):
        """tetszőleges alaprajzú lap (pl. félköríves asztal): teteje fotóból, oldala egyszínű"""
        P=np.array(P,float); a=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))); P=P if a>0 else P[::-1]; s.lapos(P,y1,szin,foto); cs=len(s.S); s.S.append(szin)
        for i in range(len(P)): A,B=P[i],P[(i+1)%len(P)]; d=B-A; n=np.array([d[1],0,-d[0]])/(np.hypot(*d)+1e-9); s.L.append(dict(negy=np.array([[A[0],y1,A[1]],[B[0],y1,B[1]],[B[0],y0,B[1]],[A[0],y0,A[1]]])+[0,s.ym,0],n=n,foto=False,szin=szin,cs=cs))
    # ---- összetett bútorok ----
    def _hely(s,x,z,irany): a=np.radians(irany); ca,sa=np.cos(a),np.sin(a); return lambda p,q:(x+p*ca-q*sa,z+p*sa+q*ca)      # irany: merre néz (0: +x, 90: +z)
    def _d(s,x,z,irany,p0,p1,q0,q1,y0,y1,szin,foto='',ki=''): s.doboz(x+p0,x+p1,z+q0,z+q1,y0,y1,szin,foto,ki,irany,(x,z))
    def _negy(s,P,kozep,szin,cs,minta=''):
        """négyszög; a kifelé mutató irányát a test közepéhez képest találja meg"""
        P=np.array(P,float); n=np.cross(P[1]-P[0],P[2]-P[0]); n=n if np.linalg.norm(n)>1e-9 else np.cross(P[2]-P[0],P[3]-P[0]); n=n/(np.linalg.norm(n)+1e-12); n=n if (P.mean(0)-kozep)@n>0 else -n; s.L.append(dict(negy=P+[0,s.ym,0],n=n,foto=False,szin=szin,cs=cs,minta=minta))
    def puha(s,x,z,irany,p0,p1,q0,q1,y0,y1,szin,r=.04,dol=0.,minta='szovet',also=0.):
        """lekerekített élű test (párna, ülés, háttámla): (x,z) a bútor közepe, irany: merre néz; dol: a teteje ennyivel hátrébb; also: az alja ennyivel beljebb"""
        f=s._hely(x,z,irany); cs=len(s.S); s.S.append(szin); H=y1-y0; sor=[(also,y0),(0,y0+min(r,H*.4)),(0,y1-r),(r*.30,y1-r*.30),(r,y1)] if also else [(0,y0),(0,y1-r),(r*.30,y1-r*.30),(r,y1)]; G=[]
        for b,y in sor: e=-dol*(y-y0)/H; G.append([(lambda c:(c[0],y,c[1]))(f(p+e,q)) for p,q in ((p0+b,q0+b),(p1-b,q0+b),(p1-b,q1-b),(p0+b,q1-b))])
        k=np.mean(np.array(G).reshape(-1,3),0)
        for A,B in zip(G[:-1],G[1:]):
            for i in range(4): j=(i+1)%4; s._negy([B[i],B[j],A[j],A[i]],k,szin,cs,minta)
        s._negy(G[-1],k,szin,cs,minta)
    def oldalhasab(s,x,z,irany,profil,q0,q1,szin,minta=''):
        """oldalnézeti körvonal (p előre, y fel) végighúzva keresztben: karfa"""
        f=s._hely(x,z,irany); cs=len(s.S); s.S.append(szin); pr=np.array(profil,float); W=lambda p,q,y:(lambda c:(c[0],y,c[1]))(f(p,q)); k=np.array(W(pr[:,0].mean(),(q0+q1)/2,pr[:,1].mean())); y0=pr[:,1].min()
        for (a,b),(c,d) in zip(pr[:-1],pr[1:]):
            s._negy([W(a,q0,b),W(a,q1,b),W(c,q1,d),W(c,q0,d)],k,szin,cs,minta)
            if abs(c-a)>1e-6: [s._negy([W(a,q,b),W(c,q,d),W(c,q,y0),W(a,q,y0)],k,szin,cs,minta) for q in (q0,q1)]
    def parna(s,x0,x1,z0,z1,y0,y1,szin,forg=0.): s.puha((x0+x1)/2,(z0+z1)/2,forg,-(x1-x0)/2,(x1-x0)/2,-(z1-z0)/2,(z1-z0)/2,y0,y1,szin,r=min(.055,(y1-y0)*.45),also=.05)
    def parnasor(s,x0,z0,z1,y,sor,irany=1):
        """szekrény tetején fekvő párnák: sor = [(szélesség, 'v' világos | 's' sötét | 'f' fehér, darab egymáson)], x0-tól az irany felé"""
        SZ={'v':(176,158,140),'s':(104,86,78),'f':(232,226,218)}; x=x0; rn=np.random.default_rng(int(abs(x0)*100)+7)
        for w,t,db in sor:
            for j in range(db): a,b=sorted((x+irany*.008,x+irany*(w-.008))); m=.135 if t!='f' else .12; k=rn.uniform(.95,1.04); s.parna(a+rn.uniform(0,.012),b-rn.uniform(0,.012),z0+rn.uniform(0,.03),z1-rn.uniform(0,.03),y+j*m,y+(j+1)*m,tuple(int(c*k) for c in SZ[t]),forg=float(rn.uniform(-3,3)))
            x+=irany*w
    def szek(s,x,z,irany,szin=(52,44,40),ules=None,m=.44,h=.46,H=.90,lecek=3,karfa=False):
        """támlás szék; (x,z) az ülés közepe, irany: merre néz"""
        l=.034; b=m/2; d=lambda *a,**k:s._d(x,z,irany,*a,**k); s.maszk(x-.35,x+.35,z-.35,z+.35,0,H+.08); u=ules or tuple(int(c*1.08) for c in szin); d(-b,b,-b,b,h-.045,h,u)
        for p in (-1,1):
            d(b-l,b,p*(b-l/2)-l/2,p*(b-l/2)+l/2,0,h-.045,szin); d(-b,-b+l,p*(b-l/2)-l/2,p*(b-l/2)+l/2,0,h-.045,szin); d(-b-.015,-b+l-.015,p*(b-l/2)-l/2,p*(b-l/2)+l/2,h,H,szin)
            if karfa: d(-b,b*.8,p*(b-l/2)-l/2,p*(b-l/2)+l/2,h+.17,h+.20,szin); d(b*.8-l,b*.8,p*(b-l/2)-l/2,p*(b-l/2)+l/2,h,h+.17,szin)
        d(-b-.02,-b+l-.012,-b,b,H-.085,H,szin)
        for i in range(lecek): q=-b+l+(i+1)*(m-2*l)/(lecek+1); d(-b-.010,-b+.012,q-.017,q+.017,h,H-.085,szin)
    def asztal(s,x0,x1,z0,z1,h=.75,szin=(150,120,92),lab=(60,50,45),vast=.035,foto='f',be=.06,l=.05,forg=0.):
        k=((x0+x1)/2,(z0+z1)/2); s.doboz(x0,x1,z0,z1,h-vast,h,szin,foto,'',forg,k)
        for a in (x0+be,x1-be-l):
            for b in (z0+be,z1-be-l): s.doboz(a,a+l,b,b+l,0,h-vast,lab,'','fu',forg,k)
    def kerekasztal(s,x,z,r,h=.75,szin=(236,234,230),lab=(225,222,216),rz=None,talp=.28): s.kor(x,z,r,h,szin,True,36,None,rz); s.henger(x,z,r,h-.03,h-.001,szin,'',36,None,False) if rz is None else 0; s.henger(x,z,.04,.03,h-.03,lab,'',12,None,False); s.henger(x,z,talp,0,.03,lab,'',24,talp*.8)
    def fotel(s,x,z,irany,w=.80,d=.80,h=.43,H=1.0,szin=(112,106,102),kar=(34,32,33),karsz=.15,karh=.58,ives=True,hatd=.13):
        """fotel: (x,z) a közepe, irany: merre néz; magas, hátradőlő háttámla, elöl lekerekített karfák"""
        g=s._hely(x,z,irany); c=g(.02,0); s.maszk(c[0]-d/2-.06,c[0]+d/2+.06,c[1]-w/2-.06,c[1]+w/2+.06,0,karh+.05,forg=irany); c=g(-d/2+.05,0); s.maszk(c[0]-.17,c[0]+.17,c[1]-w/2+karsz-.05,c[1]+w/2-karsz+.05,0,H+.04,forg=irany)
        b=w/2-karsz; s.puha(x,z,irany,-d/2+.10,d/2-.01,-b+.004,b-.004,.14,h,szin,r=.05); s.puha(x,z,irany,-d/2+.05,-d/2+.05+hatd+.05,-b+.012,b-.012,h-.06,H,szin,r=.05,dol=.11)
        t=np.linspace(0,np.pi/2,7); r=min(.26,karh-.12) if ives else .05; P=[(-d/2+.10,.08),(-d/2+.05,karh-.06),(-d/2+.09,karh)]+[(d/2-r+r*np.sin(a),karh-r+r*np.cos(a)) for a in t]+[(d/2-.015,.08)]
        for q0,q1 in ((-w/2,-b),(b,w/2)): s.oldalhasab(x,z,irany,P,q0,q1,kar,'bor')
    def kagylofotel(s,x,z,irany,r=.37,h=.42,H=.76,karh=.60,szin=(74,76,80)):
        """hordó alakú fotel: kerek ülés, körbefutó háttámla (hátul magasabb), rövid lábak"""
        cs=len(s.S); s.S.append(szin); f=s._hely(x,z,irany); v=.10; T=np.radians(np.linspace(62,298,15)); y=lambda a:karh+(H-karh)*max(0,-np.cos(a))**.8; W=lambda a,rr,yy:(lambda c:(c[0],yy,c[1]))(f(rr*np.cos(a),rr*np.sin(a)*1.02)); E_=np.radians(np.linspace(-62,62,9)); U=[W(a,r*.94,h) for a in E_]+[W(a,r-v,h) for a in T]
        P=np.array([(c[0],c[2]) for c in U]); s.maszk(x-r-.10,x+r+.10,z-r-.10,z+r+.10,0,H+.08); s.lapos(P if Polygon(P).exterior.is_ccw else P[::-1],h,tuple(int(c*1.10) for c in szin),False)
        for a,b in zip(E_[:-1],E_[1:]): s._negy([W(a,r*.94,h),W(b,r*.94,h),W(b,r*.90,.13),W(a,r*.90,.13)],np.array([x,.3,z]),szin,cs,'szovet')
        for a,b in zip(T[:-1],T[1:]):
            m=(a+b)/2; k0=np.array(W(m,r-v/2,.4))
            s._negy([W(a,r,y(a)-.03),W(b,r,y(b)-.03),W(b,r*.96,.10),W(a,r*.96,.10)],k0,szin,cs,'szovet'); s._negy([W(a,r-v,y(a)-.03),W(b,r-v,y(b)-.03),W(b,r-v,h-.01),W(a,r-v,h-.01)],k0,szin,cs,'szovet'); s._negy([W(a,r-.03,y(a)),W(b,r-.03,y(b)),W(b,r,y(b)-.03),W(a,r,y(a)-.03)],k0,szin,cs,'szovet'); s._negy([W(a,r-v+.03,y(a)),W(b,r-v+.03,y(b)),W(b,r-v,y(b)-.03),W(a,r-v,y(a)-.03)],k0,szin,cs,'szovet'); s._negy([W(a,r-v+.03,y(a)),W(b,r-v+.03,y(b)),W(b,r-.03,y(b)),W(a,r-.03,y(a))],k0,szin,cs,'szovet')
        for a in (T[0],T[-1]): s._negy([W(a,r-v,y(a)-.01),W(a,r,y(a)-.01),W(a,r,.10),W(a,r-v,.10)],np.array(W(a+(.2 if a==T[0] else -.2),r-v/2,.4)),szin,cs,'szovet')
        for p,q in ((.24,-.20),(.24,.20),(-.24,-.18),(-.24,.18)): c=f(p,q); s.henger(c[0],c[1],.022,0,.12,(40,36,34),'',8,None,False)
    def asztalilampa(s,x,z,y,r=.052,H=.235): s.henger(x,z,r*.95,y,y+.04,(150,146,140),'',16); s.henger(x,z,r,y+.04,y+H,(250,246,238),'',16); s.maszk(x-r-.03,x+r+.03,z-r-.03,z+r+.03,y,y+H+.02,but=True)
    def vizforralo(s,x,z,y): s.henger(x,z,.078,y,y+.03,(60,60,62),'',18); s.henger(x,z,.076,y+.03,y+.21,(238,238,236),'',18,.058); s.henger(x,z,.05,y+.21,y+.225,(70,70,72),'',14); s.doboz(x-.012,x+.012,z-.115,z-.095,y+.05,y+.20,(238,238,236)); s.doboz(x-.012,x+.012,z-.10,z-.05,y+.185,y+.20,(238,238,236)); s.maszk(x-.12,x+.12,z-.13,z+.12,y,y+.25,but=True)
    def papirtorlo(s,x,z,y): s.henger(x,z,.07,y,y+.012,(150,150,152),'',18); s.henger(x,z,.056,y+.012,y+.25,(246,246,244),'',18); s.henger(x,z,.006,y+.25,y+.29,(170,170,172),'',6); s.maszk(x-.09,x+.09,z-.09,z+.09,y,y+.31,but=True)
    def orchidea(s,x,z,y,szirom=(250,246,240),ir=0.,m=.26):
        """cserepes orchidea: barna cserép, sötét levelek, ívelt szár, virágok"""
        s.henger(x,z,.032,y,y+.075,(142,108,84),'',12,.042); cs=len(s.S); s.S.append((60,92,48)); a0=np.radians(ir); d0=np.array([np.cos(a0),0,np.sin(a0)]); A=np.array([x,y+.07,z])
        for i in range(5): a=a0+i*2*np.pi/5+.4; d=np.array([np.cos(a),0,np.sin(a)]); o=np.array([-d[2],0,d[0]])*.018; B=A+d*.05+[0,.045,0]; C=A+d*.105+[0,.035,0]; [s.L.append(dict(negy=np.array(q)+[0,s.ym,0],n=n,foto=False,szin=(60,92,48),cs=cs)) for q in ([A-o*.4,A+o*.4,B+o,B-o],[B-o,B+o,C+o*.2,C-o*.2]) for n in (np.array([0,1.,0]),np.array([0,-1.,0]))]
        S_=[A+[0,0,0],A+[0,m*.6,0]+d0*.015,A+[0,m*.92,0]+d0*.06,A+[0,m,0]+d0*.13]; o=np.array([-d0[2],0,d0[0]])*.003
        for p,q in zip(S_[:-1],S_[1:]): [s.L.append(dict(negy=np.array([p-o,p+o,q+o,q-o])+[0,s.ym,0],n=n,foto=False,szin=(92,104,62),cs=cs)) for n in (d0*[-1,0,-1]+[0,.4,0],d0+[0,-.4,0])]
        rn=np.random.default_rng(int(abs(x*991+z*77)))
        for i in range(6):
            t=.45+.11*i; k=min(2,int(t*3)); c=S_[k]+(S_[k+1]-S_[k])*(t*3-k)+np.array([rn.uniform(-.02,.02),rn.uniform(-.012,.02),rn.uniform(-.02,.02)]); g=rn.uniform(0,np.pi)
            u=np.array([np.cos(g),.1,np.sin(g)])*.036; v=np.array([-np.sin(g),.1,np.cos(g)])*.036; [s.L.append(dict(negy=np.array([c-u,c-v,c+u,c+v])+[0,s.ym,0],n=n,foto=False,szin=szirom,cs=cs)) for n in (np.array([0,1.,0]),np.array([0,-1.,0]))]
            for a in (g,g+np.pi/2): u=np.array([np.cos(a),.25,np.sin(a)])*.033; v=np.array([0,1.,0])*.030; [s.L.append(dict(negy=np.array([c-u+v*.2,c+v,c+u+v*.2,c-v])+[0,s.ym,0],n=n,foto=False,szin=szirom,cs=cs)) for n in (np.cross(u,v)/9e-4,np.cross(v,u)/9e-4)]
        s.maszk(x-.10,x+.10,z-.10,z+.10,y,y+m+.12,but=True); s.maszk(min(x,x+d0[0]*.2)-.05,max(x,x+d0[0]*.2)+.05,min(z,z+d0[2]*.2)-.05,max(z,z+d0[2]*.2)+.05,y+m*.5,y+m+.12,but=True)
    def agy(s,x0,x1,z0,z1,h=.50,fej=None,fejh=.95,fejsz=(60,48,44),keret=(92,74,60),matrac=(214,208,200),kv=.24,foto='f*'):
        """ágy: keret + matrac (a teteje és az oldala fotóból); fej: melyik oldalon a fejtámla ('x0','x1','z0','z1')"""
        s.doboz(x0,x1,z0,z1,.05,kv,keret,''); s.doboz(x0+.01,x1-.01,z0+.01,z1-.01,kv,h,matrac,foto)
        if fej: v=.07; B={'x0':(x0-v,x0,z0,z1),'x1':(x1,x1+v,z0,z1),'z0':(x0,x1,z0-v,z0),'z1':(x0,x1,z1,z1+v)}[fej]; s.doboz(*B,.05,fejh,fejsz,{'x0':'b','x1':'a','z0':'d','z1':'c'}[fej])
    def gomb(s,x,y,z,r,szin,n=14,m=7):
        """gömb (lámpabúra)"""
        cs=len(s.S); s.S.append(szin); P=lambda i,j:np.array([x+r*np.sin(np.pi*i/m)*np.cos(2*np.pi*j/n),y+r*np.cos(np.pi*i/m),z+r*np.sin(np.pi*i/m)*np.sin(2*np.pi*j/n)])
        for i in range(m):
            for j in range(n): Q=np.array([P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j)]); v=Q.mean(0)-[x,y,z]; s.L.append(dict(negy=Q+[0,s.ym,0],n=v/np.linalg.norm(v)*[1,1,1]+[0,.35,0],foto=False,szin=szin,cs=cs))
    def bisztroasztal(s,x0,x1,z0,z1,h=.735,szin=(140,88,54),vas=(44,44,46)):
        """lécezett falap két vasoszlopon, X alakú talpakkal"""
        s.doboz(x0,x1,z0,z1,h-.032,h,szin,'f'); zc=(z0+z1)/2; w=x1-x0
        for x in (x0+w*.27,x0+w*.73):
            s.doboz(x-.022,x+.022,zc-.022,zc+.022,.05,h-.032,vas,'','fu'); s.doboz(x-.16,x+.16,zc-.02,zc+.02,h-.055,h-.032,vas)
            for g in (45,-45): s.doboz(x-.27,x+.27,zc-.018,zc+.018,.012,.045,vas,'','',g)
        s.maszk(x0+.06,x1-.06,zc-.24,zc+.24,0,h-.03)
    def lampa(s,x,z,H=1.55,r=.19,mag=.26,ernyo=(222,204,178),rud=(70,66,62),talp=.14):
        s.maszk(x-r-.05,x+r+.05,z-r-.05,z+r+.05,H-mag-.06,H+.06); s.maszk(x-.07,x+.07,z-.07,z+.07,0,H); s.henger(x,z,talp,0,.025,rud,'',20); s.henger(x,z,.012,.025,H-mag,rud,'',8,None,False); s.henger(x,z,r,H-mag,H,ernyo,'',32)
    def fali(s,tengely,fal,ir,c,y,w,h,d,szin):
        """falra szerelt doboz (klíma, biztosítékszekrény): fal: a fal síkja, ir: merre áll ki belőle, c, y: a közepe"""
        a,b=sorted((fal,fal+ir*d)); y0,y1=y-h/2,min(y+h/2,s.teto); s.doboz(a,b,c-w/2,c+w/2,y0,y1,szin,'*') if tengely=='x' else s.doboz(c-w/2,c+w/2,a,b,y0,y1,szin,'*')
    def tv(s,x,z,irany,w=.90,h=.52,y=1.25,vast=.05,szin=(18,20,24),foto='b'): s._d(x,z,irany,-vast,0,-w/2,w/2,y,y+h,szin,foto)
    def ferdetv(s,x,y,z,yaw,pit,rol,w=.735,h=.431,vast=.045,szin=(18,20,24)):
        """falikaron álló, lefelé billentett tévé: a középpontja, az iránya, a dőlése és a csavarodása fokban (ter/tevek.py méri a fotókból)"""
        a,b,c=np.radians([yaw,pit,rol]); U=np.array([-np.sin(a),0,np.cos(a)]); N=np.array([np.cos(a),0,np.sin(a)]); Y=np.array([0,1.,0]); V=Y*np.cos(b)+N*np.sin(b); U2=U*np.cos(c)+V*np.sin(c); V2=V*np.cos(c)-U*np.sin(c); n=np.cross(V2,U2); n=n if n@N>0 else -n; C=np.array([x,y,z],float); cs=len(s.S); s.S.append(szin)
        q=lambda i,j,k:C+U2*(i*w/2)+V2*(j*h/2)-n*(vast*k); L=lambda A,B,D,m,f:s.lap(A,B-A,D-A,m,f,szin,cs)
        L(q(-1,1,0),q(1,1,0),q(-1,-1,0),n,True); L(q(1,1,1),q(-1,1,1),q(1,-1,1),-n,False); L(q(-1,1,1),q(1,1,1),q(-1,1,0),V2,False); L(q(1,-1,1),q(-1,-1,1),q(1,-1,0),-V2,False); L(q(-1,1,1),q(-1,1,0),q(-1,-1,1),-U2,False); L(q(1,1,0),q(1,1,1),q(1,-1,0),U2,False)
    def parnak(s,x0,x1,z0,z1,y,n=4,sor=1,szin=(150,134,120),m=.14):
        """szekrény tetején sorakozó párnák"""
        rn=np.random.default_rng(n*7+sor); w=(x1-x0)/n
        for j in range(sor):
            for i in range(n): c=tuple(int(v*rn.uniform(.86,1.1)) for v in szin); g=rn.uniform(-4,4); s.doboz(x0+i*w+.015,x0+(i+1)*w-.015,z0+rn.uniform(0,.03),z1-rn.uniform(0,.05),y+j*m,y+(j+1)*m-.01,c,forg=g)
    def polc(s,x,z,irany,w=.95,d=.24,y=1.12,vast=.035,szin=(196,160,124),h=.17):
        """falipolc két, előre keskenyedő tartóval"""
        s._d(x,z,irany,0,d,-w/2,w/2,y,y+vast,szin,'f'); f=s._hely(x,z,irany); e=d*.84; W=lambda p,q,yy:(lambda c:(c[0],yy,c[1]))(f(p,q))
        for o in (-1,1):
            q0,q1=sorted((o*(w/2-.065),o*(w/2-.10))); cs=len(s.S); s.S.append(szin); k=np.array(W(e*.4,(q0+q1)/2,y-h*.4)); [s._negy([W(0,q,y),W(e,q,y),W(e,q,y-h*.30),W(0,q,y-h)],k,szin,cs) for q in (q0,q1)]; s._negy([W(e,q0,y),W(e,q1,y),W(e,q1,y-h*.30),W(e,q0,y-h*.30)],k,szin,cs); s._negy([W(e,q0,y-h*.30),W(e,q1,y-h*.30),W(0,q1,y-h),W(0,q0,y-h)],k,szin,cs)
    def wc(s,x,z,irany,szin=(244,244,242)): D=lambda *a,**k:s._d(x,z,irany,*a,**k); D(-.36,-.18,-.20,.20,.42,.84,szin); D(-.30,-.24,-.03,.03,.10,.42,szin); D(-.20,.02,-.15,.15,.0,.38,szin); p=s._hely(x,z,irany); c=p(.06,0); s.henger(c[0],c[1],.15,0,.36,szin,'',20,.19); s.henger(c[0],c[1],.195,.36,.405,szin,'',24)
    def mosdo(s,x,z,irany,w=.50,d=.40,h=.84,szin=(244,244,242)): D=lambda *a,**k:s._d(x,z,irany,*a,**k); D(0,d,-w/2,w/2,h-.15,h,szin,'f'); D(.02,.18,-.09,.09,0,h-.15,szin)
    def bojler(s,x,z,irany,d=.265,y0=1.69,w=.506,h=.776,r=.045,hat=.035):
        """lapos fali vízmelegítő (Ariston Velis): kissé domború előlap, lekerekített sarkok, alul ezüst sáv; (x,z) a fal síkjának pontja a készülék közepénél, irany: merre néz,
        d: az előlap közepe a faltól – a helyüket a ter/bojlerek.py méri a fekete kezelőlapból"""
        f=s._hely(x,z,irany); e=w/2-r; dm=lambda b:d-.030*(b/e)**2; B=np.linspace(-e,e,9); a=np.linspace(0,np.pi/2,5)[1:]; P=[f(hat,-w/2)]+[f(dm(e)-r*1.3+r*1.3*np.sin(q),-e-r*np.cos(q)) for q in np.linspace(0,np.pi/2,5)[:-1]]+[f(dm(b),b) for b in B]+[f(dm(e)-r*1.3+r*1.3*np.cos(q),e+r*np.sin(q)) for q in a]+[f(hat,w/2)]
        y1=min(y0+h,s.teto); k=y0+.150; s.hasab(P,y0,k,(188,191,195),True); s.hasab(P,k,y1,(244,243,241),True); P=np.array(P); s.L.append(dict(poly=Polygon(P),y=y0+s.ym,n=np.array([0,-1.,0]),foto=False,szin=(150,152,155),cs=None))
        q=np.array([f(a,b_) for a in (0,d+.03) for b_ in (-w/2-.03,w/2+.03)]); s.maszk(q[:,0].min(),q[:,0].max(),q[:,1].min(),q[:,1].max(),y0-.04,y1+.03)
    def szarito(s,x,z,irany,w=.5,y0=.82,y1=1.95,szin=(247,247,246)):
        """törölközőszárító radiátor: két álló cső, csoportokban sorakozó, kifelé ívelt keresztrudak"""
        n=int(round((y1-y0-.14)/.053)); hol=[i for i in range(n) if i not in (round(n*.30),round(n*.55),round(n*.78))]
        for i in hol:
            y=y0+.04+i*(y1-y0-.10)/(n-1)
            s._d(x,z,irany,.066,.090,-w/2+.012,w/2-.012,y,y+.024,szin)
        [s._d(x,z,irany,.035,.075,p*(w/2)-.018,p*(w/2)+.018,y0,y1,szin) for p in (-1,1)]
        q=[s._hely(x,z,irany)(a,b_) for a in (0,.16) for b_ in (-w/2-.07,w/2+.07)]; s.maszk(min(c[0] for c in q),max(c[0] for c in q),min(c[1] for c in q),max(c[1] for c in q),y0-.12,y1+.07)
_RN=np.random.default_rng(5); _SZ=_RN.normal(0,1,(96,96)).astype(np.float32); _SZ=.55*cv2.blur(_SZ,(1,3))*1.7+.55*cv2.blur(_RN.normal(0,1,(96,96)).astype(np.float32),(3,1))*1.7
def SZOVET(c,all,m=22):
    """szőtt kárpit képe: finom rostok a megadott alapszínnel; m: képpont a lapon (a kis lapok kevesebbet kapnak)"""
    i,j=_RN.integers(0,96-m,2); t=1+.045*_SZ[i:i+m,j:j+m]*(.4 if min(c)>190 else 1.); t=t*(np.linspace(1.04,.88,m)[:,None] if all else 1.); return np.ascontiguousarray(np.clip(np.asarray(c)[None,None]*t[...,None],0,255).astype(np.uint8))
def kepez(C,N,ids,R,p,im,g,Dk,m=RS):
    """tetszőleges állású lap képe (lapkep általánosítva)"""
    q=dict(ax=None); J=[]; h,w=C.shape[:2]
    for k,rr,t in zip(ids,R,p):
        D=Dk[k]; z,c,j,x,u,v=vetit(C,k,rr,t,N,*D.shape); mn=cv2.erode(np.hstack([D[:,-4:],D,D[:,:4]]),np.ones((3,3)))[:,4:-4]; lat=(c>.09)&(mn[j,x]>z*.955-.035)&(D[j,x]<z*1.09+.07)
        if lat.sum()<30: continue
        J.append((float(np.where(lat,c/(.25+z*z),0).sum()),k,lat,u,v,z))
    if not J: return None,None
    J.sort(key=lambda q:-q[0]); o=np.zeros((h,w,3),np.float32); kesz=np.zeros((h,w),np.float32)
    for _,k,lat,u,v,z in J:
        I=im[k]; f=min(8,max(1,int(np.floor(m/(float(np.median(z[lat]))*2*np.pi/I.shape[1]))))); I=cv2.resize(I,(I.shape[1]//f,I.shape[0]//f),interpolation=cv2.INTER_AREA) if f>1 else I; H,W=I.shape[:2]; I=np.hstack([I[:,-2:],I,I[:,:2]]); c=cv2.remap(I,(u*W+1.5).astype(np.float32),(v*H-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)*np.float32(g[k])
        l=cv2.erode(lat.astype(np.uint8),np.ones((5,5),np.uint8))
        if not l.any(): continue
        t=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(l,1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,3)[1:-1,1:-1]*m/.03,0,1); be=(1-kesz)*t
        if kesz.max()>.5:
            z_=(kesz>.9)&(l>0)
            if z_.sum()>80: c=c*np.clip(np.median((o[z_]/np.maximum(kesz[z_],.01)[:,None]+4)/(c[z_]+4),axis=0),.75,1.33)
        o+=c*be[...,None]; kesz+=be
        if kesz.min()>.98: break
    return o/np.maximum(kesz,1e-3)[...,None],(kesz>.25).astype(np.float32)
def elemek(S,ids,R,p,Q,r=RS,Dk=None):
    """a testek lapjai képpel az épület textúralapjára"""
    Dk=Dk or {k:mely_(k) for k in ids}; im=dict(zip(ids,Q.im)); g=dict(zip(ids,Q.g)); ki=[]; kozep={}
    def egysz(sz,n,minta='',m=22):
        c=np.array(sz,float)*arny(n); n=np.asarray(n,float)/(np.linalg.norm(n)+1e-9)
        if minta=='szovet': return SZOVET(c,abs(n[1])<.5,m)
        if abs(n[1])<.5: return np.clip(np.linspace(1.05,.84,12)[:,None,None]*c*np.ones((12,4,1)),0,255).astype(np.uint8)
        return np.full((4,4,3),np.clip(c,0,255).astype(np.uint8),np.uint8)
    for q in S.L:
        if 'negy' in q: ki.append(('negy','',q['negy'],q['n'],egysz(q['szin'],q['n'],q.get('minta',''),int(np.clip(np.linalg.norm(q['negy'].max(0)-q['negy'].min(0))/.0085,8,72))))); continue
        if 'poly' in q:
            P=dict(ax=1,X=q['y'],N=q['n'],poly=q['poly']); k=None
            if q['foto']:
                o,jo=lapkep(P,ids,R,p,im,g,Dk,r)
                if o is not None and jo.mean()>.10: k=potol(np.clip(o,0,255),jo)
            ki.append(('lap','',P,None,np.ascontiguousarray(k if k is not None else egysz(q['szin'],q['n'])))); continue
        P0,U,V_,n=q['P0'],q['U'],q['V'],q['n']; k=None
        if q['foto']:
            w,h=max(8,int(round(np.linalg.norm(U)/r))),max(8,int(round(np.linalg.norm(V_)/r))); a,b=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); C=P0+a[...,None]*U+b[...,None]*V_; o,jo=kepez(C,n,ids,R,p,im,g,Dk)
            if o is not None and jo.mean()>.12: k=potol(np.clip(o,0,255),jo)
            if k is not None and jo.mean()>.5: kozep.setdefault(q['cs'],[]).append(np.median(k.reshape(-1,3),0))
            if k is None: q=dict(q,szin=tuple(np.mean(kozep[q['cs']],0)) if q['cs'] in kozep else q['szin'])
        ki.append(('negy','',np.array([P0,P0+U,P0+U+V_,P0+V_]),n,np.ascontiguousarray(k) if k is not None else egysz(q['szin'],n)))
    return ki

def osszerak(L,sz=2400):
    """lapok -> egyetlen háló és textúralap"""
    L,hely,T=csomagol(L,sz); H,S=T.shape[:2]; V=[];F=[];UV=[]
    for q,(x,y) in zip(L,hely):
        h,w=q[-1].shape[:2]; n=len(V)
        if q[0]=='negy':
            P=q[2]; e=.5; V+=[tuple(c) for c in P]; UV+=[((x+e)/S,(y+e)/H),((x+w-e)/S,(y+e)/H),((x+w-e)/S,(y+h-e)/H),((x+e)/S,(y+h-e)/H)]; jo=np.cross(P[1]-P[0],P[2]-P[0])@q[3]>0; F+=[(n,n+1,n+2),(n,n+2,n+3)] if jo else [(n,n+2,n+1),(n,n+3,n+2)]
        else:
            P=q[2]; a0,b0,a1,b1=P['poly'].bounds; ia,ib=tgely(P['ax']); pv,pf=haromszogel(P['poly']); C=np.zeros((len(pv),3)); C[:,P['ax']]=P['X']; C[:,ia]=pv[:,0]; C[:,ib]=pv[:,1]; V+=[tuple(c) for c in C]; UV+=[((x+.5+(t[0]-a0)/(a1-a0)*(w-1))/S,(y+.5+(t[1]-b0)/(b1-b0)*(h-1))/H) for t in pv]
            nn=np.cross(C[pf[:,1]]-C[pf[:,0]],C[pf[:,2]]-C[pf[:,0]])@P['N']; F+=[(n+int(i),n+int(j),n+int(k)) if s_>0 else (n+int(i),n+int(k),n+int(j)) for (i,j,k),s_ in zip(pf,nn)]
    return np.array(V,np.float32),np.array(F,np.int32),np.array(UV,np.float32),T
