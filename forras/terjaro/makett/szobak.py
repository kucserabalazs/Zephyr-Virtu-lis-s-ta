# a lakások pontos alaprajza a mért falhelyekből (a lakás saját tengelyein, méterben) – a felülnézeti rajz (felulrol.py) és a fotók sarkai alapján
# szoba: belső falsíkok sokszöge; ajto: (x0,x1,z0,z1) nyílás a falban, 2,05 m magasságig; furdo: a fürdőszoba fotójának helye és a doboz
from furdok import old
SZOG={'korvett':-82.4,'dingi':10.4,'kaloz':10.4,'fregatt':100.4,'schooner':4.0}
MENNYEZET={'korvett':(2.567,2.569),'dingi':(2.528,2.619),'kaloz':(2.550,2.540),'fregatt':(2.514,2.505),'schooner':(2.562,2.484)}      # belmagasság a szobákban és a fürdőben (ter/falpont.py)
SZOBA={
 'korvett':{'halo':[(-.914,-2.663),(1.379,-2.663),(1.379,1.772),(-.914,1.772)],
            'nappali':[(1.379,-2.663),(4.823,-2.663),(4.823,3.692),(.874,3.692),(.874,1.775),(1.379,1.775)]},
 'fregatt':{'halo':[(-3.559,-13.923),(-1.02,-13.923),(-1.02,-10.198),(-3.559,-10.198)],
            'nappali':[(-.93,-14.574),(1.779,-14.574),(1.779,-8.133),(-1.918,-8.133),(-1.918,-9.999),(-.93,-9.999)]},
 'schooner':{'halo':[(-2.022,-2.312),(3.725,-2.312),(3.725,.173),(-2.022,.173)],
            'nappali':[(-2.022,.248),(3.47,.248),(3.47,4.432),(-.324,4.432),(-.324,2.418),(.254,2.418),(.254,2.276),(-2.022,2.276)]},
 'dingi':{'szoba':[(-.859,-2.856),(.676,-2.856),(.676,-2.149),(1.617,-2.149),(1.617,-1.422),(3.159,-1.422),(3.159,2.203),(-.859,2.203)]},
 'kaloz':{'szoba':[(-.711,-3.549),(.887,-3.549),(.887,-2.569),(1.817,-2.569),(1.817,-1.865),(3.322,-1.865),(3.322,2.024),(-.711,2.024)]}}
AJTO={'korvett':('z',-.01,.80),'fregatt':('x',-1.80,-1.16),'schooner':('x',-.47,.33)}      # a háló ajtónyílása: melyik irányban fut, és a tok belső élei között mérve; a két falsíkot a szobák adják
# bejárati ajtó (és a Korvett teraszajtaja): a nyílás iránya, két széle, a fal síkja (a szobából), melyik oldalon van a szoba, magasság
def kulso(nev):
    S=SZOBA[nev]; n=S.get('nappali') or S['szoba']; x1=max(q[0] for q in n); z0,z1=min(q[1] for q in n),max(q[1] for q in n)
    return {'korvett':[('x',1.10,2.06,z1,-1,2.13),('x',1.42,2.36,z0,1,2.12)],'dingi':[('z',-1.38,-.46,x1,-1,2.13)],'kaloz':[('z',-1.79,-.90,x1,-1,2.13)],'fregatt':[('x',-1.83,-.86,z1,-1,2.13)],'schooner':[('x',.64,1.64,z1,-1,2.13)]}[nev]
# fürdő: a kamera helye a lakás tengelyein + lépték (kameramagasság / 1,6); A az ajtófal, B az ablakfal, C a bojler fala, D a szárító fala
FURDO={'korvett':(-.17,2.89,1.),'fregatt':(-3.07,-9.18,1.025),'schooner':(-1.27,3.49,1.03),'dingi':(2.27,-2.65,1.),'kaloz':(2.68,-2.79,1.)}
def furdo(nev):
    """a fürdő sokszöge, ajtónyílása, a fotó helye és elfordulása (a panoráma tengelyének iránya a lakásban)"""
    s,L=old(nev+'-furdo'); q=s.x; X,Z,m=FURDO[nev]; import numpy as np
    if L:
        S,Rr,B,A,K,V=[float(t)*m for t in q[1:7]]
        if nev=='dingi': S,Rr,B,A,K,V=1.53,.52,.88,1.13,.60,.40      # a sarkok és a törölközőszárító közös pontjai együtt (a zuhany álmennyezete miatt a sarkok önmagukban nem elég pontosak)
        p=[(X-S,Z-Rr),(X+B,Z-Rr),(X+B,Z+A),(X-K,Z+A),(X-K,Z+V),(X-S,Z+V)]; tengely=np.pi-q[0]     # q0: a zuhany iránya a képen -> a lakásban balra (180 fok)
    else:
        A,B,C,D=[float(t)*m for t in q[1:5]]; p=[(X-C,Z-D),(X+A,Z-D),(X+A,Z+B),(X-C,Z+B)]; tengely=-q[0]       # q0: az ajtófal iránya a képen -> jobbra (0 fok)
    return [(round(a,3),round(b,3)) for a,b in p],(X,Z),float(tengely),1.6*m
FAJTO={'korvett':(None,None,2.81,3.475),'fregatt':(None,None,-9.06,-8.33),'schooner':(None,None,3.51,4.185),'dingi':(2.20,2.87,None,None),'kaloz':(2.43,3.10,None,None)}
FURDOSZOBA={'korvett':[(-.819,1.851),(.754,1.851),(.754,3.692),(-.819,3.692)],
    'dingi':[(.711,-3.232),(3.2,-3.232),(3.2,-1.422),(1.619,-1.422),(1.619,-2.263),(.711,-2.263)],
    'kaloz':[(.919,-3.42),(3.34,-3.42),(3.34,-1.911),(1.939,-1.911),(1.939,-2.638),(.919,-2.638)],
    'fregatt':[(-3.589,-9.896),(-2.143,-9.896),(-2.143,-8.255),(-3.589,-8.255)],
    'schooner':[(-1.991,2.461),(-.529,2.461),(-.529,4.33),(-1.991,4.33)]}
def terv(nev,pontos=False):
    """a szobák falai, az ajtónyílások, és a fürdőfotó helye; pontos: a fürdő falai is a fotók vonalaihoz igazítva (ter/falpont.py)"""
    p,c,t,h=furdo(nev); p=FURDOSZOBA.get(nev,p) if pontos else p; Sz=dict(SZOBA[nev]); a=FAJTO[nev]; xs=[q[0] for q in p]; zs=[q[1] for q in p]; n=Sz.get('nappali') or Sz['szoba']; A=[]
    if nev in AJTO:
        ir,lo,hi=AJTO[nev]; H=Sz['halo']; A=[(max(q[0] for q in H),n[0][0],lo,hi) if ir=='z' else (lo,hi,max(q[1] for q in H),n[4][1] if nev=='fregatt' else n[0][1])]
    Sz['furdo']=p; d=(max(xs),n[3][0],a[2],a[3]) if a[0] is None else (a[0],a[1],max(zs),n[4][1])
    return Sz,A+[d],dict(hely=c,tengely=t,h=h)
if __name__=='__main__':
    import numpy as np; from alap import G,Ry
    for n in SZOBA:
        Sz,Aj,F=terv(n); a=-np.radians(SZOG[n]); ca,sa=np.cos(a),np.sin(a); Q=np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]]); R=Q@G[n+'-furdo']['R']; fej=np.degrees(np.arctan2(R[2,0],R[0,0]))   # a panoráma u=0 iránya a lakásban
        el={'korvett':'korvett-eloszoba','fregatt':'fregatt-eloszoba','schooner':'schooner-eloter','dingi':'dingi-eloter','kaloz':'kaloz-eloter'}[n]; pe=Q@G[el]['p']; pf=Q@G[n+'-furdo']['p']; L=np.hypot(pe[0]-F['hely'][0],pe[2]-F['hely'][1])
        print(n,'fürdő',Sz['furdo'],'ajtó',np.round(Aj[-1],2),'| u=0 iránya: háló %.1f doboz %.1f'%(fej,np.degrees(F['tengely'])),'| hely háló',np.round(pf[[0,2]],2),'doboz',F['hely'],'| L doboz %.2f most %.2f'%(L,np.hypot(*(pe-pf)[[0,2]])))
