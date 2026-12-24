"""jelenet.py kulcs[,kulcs2] idopontok|- [szelesseg magassag] [oszlop] -> /tmp/j_kulcs.jpg"""
import sys,base64,io,json,time; sys.path.insert(0,'/home/claude/munka/web'); from lo import *
from PIL import Image, ImageDraw
ks=sys.argv[1].split(','); idk=sys.argv[2]; W,H=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (640,400); osz=int(sys.argv[5]) if len(sys.argv)>5 else 4; opt=json.loads(sys.argv[6]) if len(sys.argv)>6 else {}
l=Lap(W,H); l.o.add_script_tag(path='/home/claude/munka/web/indul.js')
try:
    l.js("q=>indul({minoseg:q,reszl:1})",opt.get('q',1))
    for k in ks:
        t0=time.time(); d=l.js("([k,o])=>csata(k,o)",[k,opt]); T=[float(x) for x in idk.split(',')] if idk!='-' else [round(-.5+i*(d+.9)/11,2) for i in range(12)]
        ims=[]
        for t in T:
            r=l.js("t=>lepj(t)",t); b=l.js("()=>foto()"); im=Image.open(io.BytesIO(base64.b64decode(b.split(',')[1]))).convert('RGB'); ImageDraw.Draw(im).text((6,4),'%.2f'%t,fill=(255,255,120)); ims.append(im)
        s=(len(ims)+osz-1)//osz; c=Image.new('RGB',(W*osz,H*s)); [c.paste(i,((j%osz)*W,(j//osz)*H)) for j,i in enumerate(ims)]; c.save('/tmp/j_%s.jpg'%k,quality=88); print(k,'d=',d,'%.1fs'%(time.time()-t0),l.js("()=>v.stat"))
except Exception as e: print('KIVETEL',str(e)[:2500])
l.ir(8,1200); l.vege()
