import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
W,H,d,m,ki=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4]=='1',sys.argv[5]
j=Jatek(W,H,d,m,lep=1 if d==1 else 2); print('betöltés',round(j.var(),1)); j.fut(.2); j.kep(ki+'1.jpg'); j.fut(3.6); j.kep(ki+'2.jpg')
def p(id): j.js("(i)=>__sakk.gomb(i)",id); j.fut(.3)
j.js("()=>{ const J=__sakk.J1,L=__sakk.L,v=__sakk.v; }")
p('menu'); j.kep(ki+'3.jpg'); p('lvlm'); j.kep(ki+'4.jpg'); p('legend'); j.kep(ki+'5.jpg'); p('close'); print(j.js("()=>[__sakk.S.kiir,__sakk.L.alap]")); j.vege()
