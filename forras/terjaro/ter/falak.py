"""A lakások falai és belmagassága a fotókból közvetlenül lemérve (2026-12-24): minden falnál a padló és a mennyezet síkjába kiterített,
nagyított sávokról leolvasva (falmeres.py + a sávok), két-két fotóból. Ezek a méretek kötöttek: a kiegyenlítés (kotegelo.py) már csak a fotók
helyét igazítja hozzájuk. CSEMPE: a fürdők csempeosztása az adott lakás léptékében; FURDOVEG: a fürdő x és z irányú legnagyobb falhelye."""
FALAK={
 'korvett':{'halo':[(-.82,-2.53),(1.25,-2.53),(1.25,1.755),(-.82,1.755)],'nappali':[(1.42,-2.53),(4.73,-2.53),(4.73,3.622),(.92,3.622),(.92,1.772),(1.42,1.772)]},
 'fregatt':{'halo':[(-3.72,-14.25),(-1.08,-14.25),(-1.08,-10.15),(-3.72,-10.15)],'nappali':[(-.93,-14.25),(1.692,-14.25),(1.692,-8.19),(-1.92,-8.19),(-1.92,-10.045),(-.93,-10.045)]},
 'schooner':{'halo':[(-1.965,-1.985),(3.475,-1.985),(3.475,.142),(-1.965,.142)],'nappali':[(-1.965,.272),(3.475,.272),(3.475,4.415),(-.29,4.415),(-.29,2.43),(.315,2.43),(.315,2.15),(-.42,2.15),(-.42,2.26),(-1.965,2.26)]},
 'dingi':{'szoba':[(-.80,-3.03),(.71,-3.03),(.71,-2.085),(1.63,-2.085),(1.63,-1.393),(3.027,-1.393),(3.027,2.25),(-.80,2.25)]},
 'kaloz':{'szoba':[(-.682,-3.487),(.88,-3.487),(.88,-2.555),(1.775,-2.555),(1.775,-1.832),(3.262,-1.832),(3.262,1.97),(-.682,1.97)]}}
MENNY={'korvett':2.55,'dingi':2.46,'kaloz':2.515,'fregatt':2.466,'schooner':2.53}
CSEMPE={'dingi':.1505,'kaloz':.1534,'korvett':.1547,'schooner':.1530,'fregatt':.1490}
FURDOVEG={'korvett':(.76,3.622),'fregatt':(-2.045,-8.19),'schooner':(-.415,4.415),'dingi':(3.027,-1.537),'kaloz':(3.262,-1.956)}
# falak, amelyeknél a mennyezet találkozása nem egyenes él (ívelt vakolat, karnis, szekrény tetején párnák): ezek a vonalak nem számítanak a fotók igazításánál
NEMEL={'korvett':[('halo',1,-2.53),('halo',1,1.755),('nappali',1,-2.53),('nappali',0,4.73)],'fregatt':[('halo',1,-14.25),('halo',0,-3.72),('nappali',1,-14.25),('nappali',0,-.93)],
 'schooner':[('halo',0,3.475),('halo',0,-1.965)],'dingi':[],'kaloz':[]}
def nemel(nev,f,Sz,ym):
    """az él egy ilyen fal mennyezeti vonala-e; f: (P, Q), a lakás tengelyein"""
    (a,b,c),(d,e,g)=f
    if abs(b-e)>1e-6 or b-ym<2.2: return False
    for m,q,w in NEMEL[nev]:
        u,v=(a,d) if q==0 else (c,g); k=((c+g)/2 if q==0 else (a+d)/2); L=[P[1-q] for P in Sz[m]]
        if abs(u-w)<.004 and abs(v-w)<.004 and min(L)-.01<k<max(L)+.01 and any(abs(P[q]-w)<.004 for P in Sz[m]): return True
    return False
