"""jelenetcím olvashatósága fekvő és álló képernyőn a kész oldalon"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
for i,(W,H,m,l) in enumerate([(1280,720,False,2),(390,844,True,3)]):
    j=Jatek(W,H,1 if not m else 2,m,lep=l); j.var(); j.js("()=>{__sakk.G.be=1;}"); j.fut(1.0)
    for k,(a,t) in enumerate([('k-r',2.0),('q-n',2.0),('b-k',2.2)]): j.js("(a)=>__sakk.bemutat(a,'w')",a); j.fut(t); j.kep('/tmp/cim_%d_%d.jpg'%(i,k))
    j.vege(2)
from PIL import Image
c=Image.new('RGB',(1280+3*390,720+720),(20,20,20)); 
for k in range(2): c.paste(Image.open('/tmp/cim_0_%d.jpg'%k),(0,k*720))
for k in range(3): c.paste(Image.open('/tmp/cim_1_%d.jpg'%k).resize((390,844)),(1280+k*390,0))
c.save('/tmp/ossz.jpg',quality=88)
