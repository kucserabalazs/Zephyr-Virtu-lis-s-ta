"""mentés visszatöltése + nyelvek"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
m=json.loads(open('/tmp/mentes_6.json').read())
for k,ny in enumerate(sys.argv[1].split(',')):
    j=Jatek(1100,700,1,False,lep=6,mentes=m,nyelv=None if ny=='hu' else ny); j.var(); j.js("()=>{__sakk.G.be=1;}"); j.fut(1.5)
    print(ny,j.js("()=>[__sakk.S.hist.length,__sakk.S.s.b.join('').replace(/\\./g,'').length,__sakk.S.kiir,__sakk.S.lvl,window.ZI18N&&ZI18N.lang]"))
    j.js("()=>__sakk.gomb('menu')"); j.fut(.4); j.kep('/tmp/ny_%s_1.jpg'%ny); j.js("()=>{__sakk.gomb('menu'); __sakk.gomb('legend');}"); j.fut(.3); j.kep('/tmp/ny_%s_2.jpg'%ny)
    j.js("()=>{__sakk.gomb('close'); __sakk.bemutat('q-n','w');}"); j.fut(2.2); j.kep('/tmp/ny_%s_3.jpg'%ny); j.vege(3)
