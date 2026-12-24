"""lapok.py kulcsok kimeneti_konyvtar [n W H oszlop] [opt-json]: fekvő kontaktlapok, jelenetenként egy"""
import sys,base64,io,json,time,os; sys.path.insert(0,'/home/claude/munka/web'); from lo import *
from PIL import Image, ImageDraw
ks=sys.argv[1].split(','); ki=sys.argv[2]; n=int(sys.argv[3]); W,H=int(sys.argv[4]),int(sys.argv[5]); osz=int(sys.argv[6]); opt=json.loads(sys.argv[7]) if len(sys.argv)>7 else {}
os.makedirs(ki,exist_ok=True); l=Lap(W,H); l.o.add_script_tag(path='/home/claude/munka/web/indul.js'); l.js("q=>indul({minoseg:q,reszl:1})",opt.get('q',1))
for k in ks:
    try:
        t0=time.time(); d=l.js("([k,o])=>csata(k,o)",[k,opt]); a=opt.get('t0',.2); b=opt.get('t1',0) or d-.1; T=[round(a+i*(b-a)/(n-1),2) for i in range(n)]; ims=[]
        for t in T:
            l.js("t=>lepj(t)",t); q=l.js("()=>foto(.9)"); im=Image.open(io.BytesIO(base64.b64decode(q.split(',')[1]))).convert('RGB'); D=ImageDraw.Draw(im); D.rectangle((0,0,W,int(H*.075)),fill=(0,0,0)); D.rectangle((0,H-int(H*.075),W,H),fill=(0,0,0)); D.text((6,4),'%s %.2f'%(k,t),fill=(255,255,120)); ims.append(im)
        s=(n+osz-1)//osz; c=Image.new('RGB',(W*osz,H*s)); [c.paste(i,((j%osz)*W,(j//osz)*H)) for j,i in enumerate(ims)]; c.save('%s/%s.jpg'%(ki,k),quality=88); print(k,'d=%.2f'%d,'%.1fs'%(time.time()-t0),flush=True)
    except Exception as e: print(k,'KIVETEL',str(e)[:600],flush=True)
l.ir(6,500); l.vege()
