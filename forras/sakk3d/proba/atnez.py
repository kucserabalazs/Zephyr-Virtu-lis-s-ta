"""teljes átnézés: jelenetenként 20 kocka, két jelenet egy lapon: atnez.py kulcsok kimenet_elotag opt"""
import sys,base64,io,json,time,os; sys.path.insert(0,'/home/claude/munka/web'); from lo import *
from PIL import Image, ImageDraw
ks=sys.argv[1].split(','); ki=sys.argv[2]; opt=json.loads(sys.argv[3]); n=20; W,H=480,240; O=5
l=Lap(W,H); l.o.add_script_tag(path='/home/claude/munka/web/indul.js'); l.js("q=>indul({minoseg:q,reszl:1})",1); lap=[]
for k in ks:
    d=l.js("([k,o])=>csata(k,o)",[k,opt]); T=[round(-.35+i*(d+.35+.25)/(n-1),2) for i in range(n)]; c=Image.new('RGB',(W*O,(H-28)*(n//O)))
    for i,t in enumerate(T):
        l.js("t=>lepj(t)",t); q=l.js("()=>foto(.9)"); im=Image.open(io.BytesIO(base64.b64decode(q.split(',')[1]))).convert('RGB').crop((0,14,W,H-14)); ImageDraw.Draw(im).text((4,2),'%s %.2f'%(k,t),fill=(255,255,120)); c.paste(im,((i%O)*W,(i//O)*(H-28)))
    lap.append(c); print(k,flush=True)
for i in range(0,len(lap),2):
    P=lap[i:i+2]; c=Image.new('RGB',(P[0].width,sum(p.height for p in P)+6*(len(P)-1))); y=0
    for p in P: c.paste(p,(0,y)); y+=p.height+6
    c.save('%s%d.jpg'%(ki,i//2),quality=88)
l.ir(4,300); l.vege()
