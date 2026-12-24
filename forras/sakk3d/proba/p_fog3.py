"""valódi egér- és érintésesemények a kezdőállásban"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
j=Jatek(1797,833,1,False,lep=5); j.var(); j.js("()=>{__sakk.G.be=1;}"); j.fut(1.2); m=j.o.mouse; b=lambda: j.js("()=>[__sakk.S.sel,__sakk.S.kiir,__sakk.G.hov,document.querySelector('.gm-cv').style.cursor,__sakk.S.hist.length]")
m.move(942,540); j.fut(.2,16); print('egér e2 fölött',b()); j.kep('/tmp/f1.jpg'); m.move(942,562); j.fut(.2,16); print('a korábbi hibás pont fölött',b()); m.click(942,562); j.fut(.4); print('kattintás',b()); j.kep('/tmp/f2.jpg')
m.click(942,435); j.fut(.9); print('e4',b()); t0=time.time()
while time.time()-t0<20 and j.js("()=>__sakk.S.hist.length")<2: j.fut(.1); time.sleep(.1)
j.fut(1.5); print('gép válaszolt',b(),j.js("()=>[__sakk.S.s.b.join('')]")); m.move(942,650); j.fut(.2,16); print('király fölött (már léphet)',b()); m.click(942,650); j.fut(.4); print('király',b()); m.move(300,300); j.fut(.2,16); print('üres helyen',b()); m.click(300,300); j.fut(.3); print('üres kattintás',b()); j.js("()=>document.querySelector('.gm-vissza').click()"); j.fut(.6); print('kilépés után kurzor',j.js("()=>document.querySelector('.gm-cv').style.cursor")); j.vege()
