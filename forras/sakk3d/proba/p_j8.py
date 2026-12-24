"""kezelés: húzás egérrel, tipp, újratöltés mentésből, bezárás/újranyitás, környezetvesztés, átméretezés"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
j=Jatek(1100,700,1,False,lep=5); j.var(); j.js("()=>{__sakk.G.be=1;}"); j.fut(1.5)
xy=lambda sq,h=0.0: j.js("([s,h])=>{ const i=(8-+s[1])*8+'abcdefgh'.indexOf(s[0]); const p=__sakk.pos(i,h); const q=__sakk.v.vetit(p); return [q[0]*innerWidth,q[1]*innerHeight]; }",[sq,h])
b=lambda: j.js("()=>[__sakk.S.s.b.join('').replace(/\\./g,'').length,__sakk.S.s.turn,__sakk.S.hist.length,__sakk.S.sel,__sakk.S.kiir,__sakk.S.thinking]")
j.js("()=>{ __sakk.gomb('opp_2'); }"); j.fut(.5); print('két játékos',b())
# valódi egéresemények: e2 megfogása, húzás e4-re
x,y=xy('e2',.8); x2,y2=xy('e4'); m=j.o.mouse; m.move(x,y); m.down(); j.fut(.1); 
for k in range(1,9): m.move(x+(x2-x)*k/8,y+(y2-y)*k/8); j.fut(.05,16)
j.kep('/tmp/h1.jpg'); m.up(); j.fut(.8); print('húzás e2-e4',b(),j.js("()=>[__sakk.F[36]&&__sakk.F[36].p,__sakk.F[52]]"))
# szabálytalan húzás visszacsúszik
x,y=xy('d7',.6); x2,y2=xy('a4'); m.move(x,y); m.down(); j.fut(.05); m.move(x+20,y+20); j.fut(.1,16); m.move(x2,y2); j.fut(.3,16); m.up(); j.fut(.6); print('szabálytalan',b(),j.js("()=>__sakk.F[11].G.position.toArray().map(q=>+q.toFixed(2))"))
# koppintás: d7, d5
x,y=xy('d7',.6); m.click(x,y); j.fut(.3); print('kijelölés',b()); x,y=xy('d5'); m.click(x,y); j.fut(1.2); print('d7-d5',b())
# üres részen húzás: forog a kamera; görgetés: közelít; dupla koppintás: alaphelyzet
m.move(60,650); m.down(); m.move(260,600); j.fut(.4,16); m.up(); print('kamera',j.js("()=>[__sakk.KA.y,__sakk.KA.e,__sakk.KA.z].map(q=>+q.toFixed(2))")); m.wheel(0,-300); j.fut(.4,16); print('görgetés',j.js("()=>__sakk.KA.z")); j.kep('/tmp/h2.jpg'); j.js("()=>__sakk.gomb('alapnezet')"); j.fut(.6,16)
# tipp
j.js("()=>__sakk.gomb('hint')"); t0=time.time()
while time.time()-t0<20 and not j.js("()=>!!__sakk.S.hint"): j.fut(.1); time.sleep(.1)
print('tipp',j.js("()=>[__sakk.S.hint,__sakk.S.kiir]")); j.kep('/tmp/h3.jpg'); j.fut(8); print('tipp lejárt',j.js("()=>[__sakk.S.hint,__sakk.S.kiir]"))
# átméretezés állóra és vissza
j.o.set_viewport_size({'width':420,'height':860}); j.fut(.3); j.kep('/tmp/h4.jpg'); j.o.set_viewport_size({'width':1100,'height':700}); j.fut(.3)
# környezetvesztés
j.js("()=>{ window.__regi=__sakk.v; __sakk.v.R.forceContextLoss(); }"); t0=time.time(); time.sleep(.5)
while time.time()-t0<60: 
    j.fut(.05,16); time.sleep(.1)
    if j.js("()=>__sakk.kesz && __sakk.v!==window.__regi"): break
print('környezetvesztés után kész',j.js("()=>[__sakk.kesz,__sakk.v!==window.__regi]"),'%.1fs'%(time.time()-t0)); j.fut(3.5); j.kep('/tmp/h5.jpg'); print(b(),j.js("()=>__sakk.F.filter(q=>q).length"))
# bezárás, újranyitás (a világ megmarad)
j.js("()=>document.querySelector('.gm-vissza').click()"); j.fut(.6); time.sleep(.3); print('bezárva',j.js("()=>[document.querySelectorAll('.sakk-gl').length, document.querySelector('.sakk-gl')&&document.querySelector('.sakk-gl').style.display]")); j.vege()
