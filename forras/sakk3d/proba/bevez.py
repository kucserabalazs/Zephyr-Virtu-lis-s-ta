"""minden jelenet egy adott pillanatban, egy lapon: bevez.py t kimenet opt"""
import sys,base64,io,json; sys.path.insert(0,'/home/claude/munka/web'); from lo import *
from PIL import Image, ImageDraw
t=float(sys.argv[1]); ki=sys.argv[2]; opt=json.loads(sys.argv[3]); W,H=400,220; l=Lap(W,H); l.o.add_script_tag(path='/home/claude/munka/web/indul.js'); l.js("q=>indul({minoseg:q,reszl:1})",1)
ks=l.js("()=>Object.keys(P3.J).filter(k=>k!='alap')"); O=6; c=Image.new('RGB',(W*O,H*((len(ks)+O-1)//O)))
for i,k in enumerate(ks):
    d=l.js("([k,o])=>csata(k,o)",[k,opt]); l.js("t=>lepj(t)",t if t<20 else d+(t-20)); im=Image.open(io.BytesIO(base64.b64decode(l.js("()=>foto(.9)").split(',')[1]))).convert('RGB'); ImageDraw.Draw(im).text((4,2),k,fill=(255,255,120)); c.paste(im,((i%O)*W,(i//O)*H))
c.save(ki,quality=88); l.ir(6,600); l.vege()
