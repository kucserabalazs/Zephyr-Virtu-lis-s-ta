# a lakások pontos alaprajza a mért falhelyekből (a lakás saját tengelyein, méterben) – a felülnézeti rajz (felulrol.py) és a fotók sarkai alapján
# szoba: belső falsíkok sokszöge; ajto: (x0,x1,z0,z1) nyílás a falban, 2,05 m magasságig; furdo: a fürdőszoba fotójának helye és a doboz
from furdok import old
SZOG={'korvett':-82.4,'dingi':10.4,'kaloz':10.4,'fregatt':100.4,'schooner':4.0}
SZOBA={
 'korvett':{'halo':[(-.87,-2.62),(1.28,-2.62),(1.28,1.70),(-.87,1.70)],
            'nappali':[(1.41,-2.62),(4.78,-2.62),(4.78,3.64),(.87,3.64),(.87,1.79),(1.41,1.79)]},
 'fregatt':{'halo':[(-3.95,-14.42),(-1.10,-14.42),(-1.10,-10.17),(-3.95,-10.17)],
            'nappali':[(-.97,-14.42),(1.72,-14.42),(1.72,-8.15),(-1.97,-8.15),(-1.97,-10.05),(-.97,-10.05)]},
 'schooner':{'halo':[(-1.50,-2.18),(3.62,-2.18),(3.62,.13),(-1.50,.13)],
            'nappali':[(-2.05,.27),(3.50,.27),(3.50,4.45),(-.36,4.45),(-.36,2.42),(.27,2.42),(.27,2.21),(-2.05,2.21)]},
 'dingi':{'szoba':[(-.97,-3.02),(.65,-3.02),(.65,-2.13),(1.58,-2.13),(1.58,-1.42),(3.14,-1.42),(3.14,2.32),(-.97,2.32)]},
 'kaloz':{'szoba':[(-.76,-3.46),(.89,-3.46),(.89,-2.56),(1.82,-2.56),(1.82,-1.82),(3.31,-1.82),(3.31,1.98),(-.76,1.98)]}}
AJTO={'korvett':[(1.28,1.41,-.07,.85)],'fregatt':[(-1.94,-1.12,-10.17,-10.05)],'schooner':[(-.52,.33,.13,.27)],'dingi':[],'kaloz':[]}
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
FAJTO={'korvett':(None,None,2.77,3.44),'fregatt':(None,None,-9.07,-8.35),'schooner':(None,None,3.10,3.78),'dingi':(2.12,2.80,None,None),'kaloz':(2.45,3.12,None,None)}
def terv(nev):
    p,c,t,h=furdo(nev); Sz=dict(SZOBA[nev]); Sz['furdo']=p; a=FAJTO[nev]; xs=[q[0] for q in p]; zs=[q[1] for q in p]
    if a[0] is None: d=(max(xs),{'korvett':.87,'fregatt':-1.97,'schooner':-.36}[nev],a[2],a[3])
    else: d=(a[0],a[1],max(zs),{'dingi':-1.42,'kaloz':-1.82}[nev])
    return Sz,AJTO[nev]+[d],dict(hely=c,tengely=t,h=h)
if __name__=='__main__':
    import numpy as np; from makett import G,Ry
    for n in SZOBA:
        Sz,Aj,F=terv(n); a=-np.radians(SZOG[n]); ca,sa=np.cos(a),np.sin(a); Q=np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]]); R=Q@G[n+'-furdo']['R']; fej=np.degrees(np.arctan2(R[2,0],R[0,0]))   # a panoráma u=0 iránya a lakásban
        el={'korvett':'korvett-eloszoba','fregatt':'fregatt-eloszoba','schooner':'schooner-eloter','dingi':'dingi-eloter','kaloz':'kaloz-eloter'}[n]; pe=Q@G[el]['p']; pf=Q@G[n+'-furdo']['p']; L=np.hypot(pe[0]-F['hely'][0],pe[2]-F['hely'][1])
        print(n,'fürdő',Sz['furdo'],'ajtó',np.round(Aj[-1],2),'| u=0 iránya: háló %.1f doboz %.1f'%(fej,np.degrees(F['tengely'])),'| hely háló',np.round(pf[[0,2]],2),'doboz',F['hely'],'| L doboz %.2f most %.2f'%(L,np.hypot(*(pe-pf)[[0,2]])))
