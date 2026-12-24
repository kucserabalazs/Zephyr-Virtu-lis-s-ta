# a lakások pontos alaprajza a mért falhelyekből (a lakás saját tengelyein, méterben) – a felülnézeti rajz (meres/siklap.py) és a fotók sarkai alapján
# szoba: belső falsíkok sokszöge; ajto: (x0,x1,z0,z1) nyílás a falban, 2,05 m magasságig; furdo: a fürdőszoba fotójának helye és a doboz
from furdok import old
SZOG={'korvett':-82.4,'dingi':10.4,'kaloz':10.4,'fregatt':100.4,'schooner':4.0}
MENNYEZET={'korvett':(2.550,2.517),'dingi':(2.460,2.464),'kaloz':(2.515,2.495),'fregatt':(2.466,2.340),'schooner':(2.530,2.535)}      # belmagasság a szobákban és a fürdőben (ter/falpont.py)
SZOBA={
 'korvett':{'halo':[(-.82,-2.53),(1.25,-2.53),(1.25,1.755),(-.82,1.755)],
            'nappali':[(1.42,-2.53),(4.73,-2.53),(4.73,3.622),(.92,3.622),(.92,1.772),(1.42,1.772)]},
 'fregatt':{'halo':[(-3.72,-14.25),(-1.08,-14.25),(-1.08,-10.15),(-3.72,-10.15)],
            'nappali':[(-.93,-14.25),(1.692,-14.25),(1.692,-8.19),(-1.92,-8.19),(-1.92,-10.045),(-.93,-10.045)]},
 'schooner':{'halo':[(-1.965,-1.985),(3.475,-1.985),(3.475,.142),(-1.965,.142)],
            'nappali':[(-1.965,.272),(3.475,.272),(3.475,4.415),(-.29,4.415),(-.29,2.43),(.315,2.43),(.315,2.15),(-.42,2.15),(-.42,2.26),(-1.965,2.26)]},
 'dingi':{'szoba':[(-.8,-3.03),(.71,-3.03),(.71,-2.085),(1.63,-2.085),(1.63,-1.393),(3.027,-1.393),(3.027,2.25),(-.8,2.25)]},
 'kaloz':{'szoba':[(-.682,-3.487),(.88,-3.487),(.88,-2.555),(1.775,-2.555),(1.775,-1.832),(3.262,-1.832),(3.262,1.97),(-.682,1.97)]}}
AJTO={'korvett':('z',0.,.828),'fregatt':('x',-1.825,-1.155),'schooner':('x',-.475,.355)}      # a háló ajtónyílása: melyik irányban fut, és a tok belső élei között mérve; a két falsíkot a szobák adják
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
# a fürdőajtók tokjának belső élei, a padlón mérve (ter/siklap.py felülnézetben: a tok talpa a járólapon)
FAJTO={'korvett':(None,None,2.777,3.453),'fregatt':(None,None,-9.0,-8.347),'schooner':(None,None,3.526,4.212),'dingi':(2.262,2.913,None,None),'kaloz':(2.46,3.138,None,None)}
FURDOSZOBA={'korvett':[(-.685,1.878),(.76,1.878),(.76,3.622),(-.685,3.622)],
    'dingi':[(.821,-3.035),(3.027,-3.035),(3.027,-1.537),(1.73,-1.537),(1.73,-2.22),(.821,-2.22)],
    'kaloz':[(1.024,-3.487),(3.262,-3.487),(3.262,-1.956),(1.936,-1.956),(1.936,-2.66),(1.024,-2.66)],
    'fregatt':[(-3.617,-9.939),(-2.045,-9.939),(-2.045,-8.19),(-3.617,-8.19)],
    'schooner':[(-1.894,2.48),(-.415,2.48),(-.415,4.415),(-1.894,4.415)]}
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
