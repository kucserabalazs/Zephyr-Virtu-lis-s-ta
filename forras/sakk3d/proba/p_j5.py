import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
exec(open('/home/claude/munka/proba/p_j4.py').read().split("j.fut(.2)")[0].split("import *",1)[1])
j.fut(.2)
allas("r1bqkb1r/pp3ppp/2n1pn2/3p4/2PP4/2N2N2/PP3PPP/R1BQKB1R w KQkq -")
j.js("()=>{ __sakk.S.capW='PPPPNB'.split(''); __sakk.S.capB='ppppnbrq'.split(''); }")
def kop(sq,h=.35):
    j.js("([s,h])=>{ const i=(8-+s[1])*8+'abcdefgh'.indexOf(s[0]); const p=__sakk.pos(i,h); const q=__sakk.v.vetit(p); const x=q[0]*innerWidth,y=q[1]*innerHeight,J=__sakk.J1,e={pointerId:1}; J.down(x,y,innerWidth,innerHeight,e); J.up(x,y,innerWidth,innerHeight,e); }",[sq,h])
kop('c4'); j.fut(.5); kep('kijelölés, ütés'); kop('d1',.9); j.fut(.4); kep('vezér kijelölve')
allas("1n1rk3/P7/8/8/8/8/8/4K3 w - -"); kop('a7'); j.fut(.3); kop('a8',0); j.fut(.3); kep('átváltozás panel')
j.js("()=>{ __sakk.S.promo=null; }")
allas("6k1/5ppp/8/8/8/8/5PPP/R5K1 w - -",False,'w'); j.js("()=>{__sakk.B.harc=0}"); print(lep('a1a8')); j.fut(3.4); kep('tűz1'); j.fut(.5); kep('tűz2'); j.fut(.5); kep('tűz3'); print(st())
j.vege()
