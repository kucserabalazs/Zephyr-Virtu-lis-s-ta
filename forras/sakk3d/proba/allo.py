"""álló (telefonos) kontaktlap: allo.py kulcsok kimenet [idok szama] [W H]"""
import sys,base64,io,json,time; sys.path.insert(0,'/home/claude/munka/web'); from lo import *
from PIL import Image, ImageDraw
ks=sys.argv[1].split(','); ki=sys.argv[2]; n=int(sys.argv[3]) if len(sys.argv)>3 else 6; W,H=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (260,562)
l=Lap(W,H); l.o.add_script_tag(path='/home/claude/munka/web/indul.js'); l.js("q=>indul({minoseg:q,reszl:1})",1); R=[]
for k in ks:
    try:
        d=l.js("([k,o])=>csata(k,o)",[k,{}]); T=[round(.35+i*(d-.75)/(n-1),2) for i in range(n)]; S=[]
        for t in T:
            l.js("t=>lepj(t)",t); b=l.js("()=>foto(.85)"); im=Image.open(io.BytesIO(base64.b64decode(b.split(',')[1]))).convert('RGB'); b1=int(H*.155); b2=int(H*.115); D=ImageDraw.Draw(im); D.rectangle((0,0,W,b1),fill=(0,0,0)); D.rectangle((0,H-b2,W,H),fill=(0,0,0)); D.text((6,4),'%s %.2f'%(k,t),fill=(255,255,120)); S.append(im)
        R.append(S)
    except Exception as e: print(k,'KIVETEL',str(e)[:600])
c=Image.new('RGB',(W*n*(2 if len(R)>2 else 1),H*((len(R)+1)//2 if len(R)>2 else len(R))))
for i,S in enumerate(R):
    for j,q in enumerate(S):
        if len(R)>2: c.paste(q,((j+(i%2)*n)*W,(i//2)*H))
        else: c.paste(q,(j*W,i*H))
c.save(ki,quality=85); l.ir(4,300); l.vege()
