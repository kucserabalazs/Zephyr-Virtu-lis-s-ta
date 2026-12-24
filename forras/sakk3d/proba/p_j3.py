"""játszma: megadott lépések, közben képek. argumentumok: W H dpr mobil kimenet"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
W,H,d,m,ki=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4]=='1',sys.argv[5]
j=Jatek(W,H,d,m,lep=1 if d==1 else 2,mentes=None); j.var(); j.js("()=>{ __sakk.S.two=true; __sakk.status(); __sakk.kiir(); }"); j.fut(3.5); n=[0]
def kep(): n[0]+=1; j.kep(ki+'%d.jpg'%n[0])
def xy(sq,h=0.0): return j.js("([s,h])=>{ const i=(8-+s[1])*8+'abcdefgh'.indexOf(s[0]); const p=__sakk.pos(i,h); const q=__sakk.v.vetit(p); return [q[0]*innerWidth,q[1]*innerHeight]; }",[sq,h])
def kop(sq,h=0.0):
    x,y=xy(sq,h); j.js("([x,y])=>{ const J=__sakk.J1,e={pointerId:1}; J.down(x,y,innerWidth,innerHeight,e); J.up(x,y,innerWidth,innerHeight,e); }",[x,y])
kop('e2',.4); j.fut(.4); print(j.js("()=>[__sakk.S.sel,__sakk.S.moves.length,__sakk.S.kiir]")); kep(); kop('e4'); j.fut(.25); kep(); j.fut(1.2)
kop('d7',.4); j.fut(.1); kop('d5'); j.fut(1.4); kop('e4',.4); j.fut(.4); kep(); kop('d5',.3); j.fut(.7); kep(); j.fut(2.0); kep(); j.fut(2.4); kep(); j.fut(4.2); kep()
print(j.js("()=>[__sakk.S.kiir,__sakk.S.capB,__sakk.S.anim,__sakk.HC.megy,__sakk.S.s.b.join('')]")); j.vege()
