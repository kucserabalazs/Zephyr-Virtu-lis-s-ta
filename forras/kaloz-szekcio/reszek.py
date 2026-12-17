from PIL import Image, ImageDraw, ImageFilter
import cv2,numpy as np
exec(open('/tmp/vag.py').read().split("o=Image.new")[0])
W,H=t.size
def maszk(p,soft=.8):
    m=Image.new('L',(W*4,H*4),0);ImageDraw.Draw(m).polygon([(x*4,y*4) for x,y in p],fill=255);return m.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft))
def ki(im,m,inv=False):
    A=np.array(im).astype(np.float32);M=np.array(m).astype(np.float32)/255;A[...,3]*=(1-M) if inv else M;return Image.fromarray(A.astype(np.uint8),'RGBA')
FA=[(0,460),(60,440),(112,424),(124,440),(140,455),(157,463),(150,485),(131,505),(128,540),(110,575),(96,620),(0,620)]
KB=[(436,476),(455,470),(474,446),(480,424),(520,430),(595,500),(595,620),(505,620),(508,545),(470,520),(448,500)]
MP=[(150,754),(186,754),(200,759),(225,766),(252,771),(262,772),(258,800),(236,1002),(150,1002)]
CS=[(330,790),(352,789),(380,788),(405,783),(425,778),(470,800),(475,1002),(330,1002)]
mf,mk,mp,mc=map(maszk,(FA,KB,MP,CS))
alkar=ki(t,mf);kampo=ki(t,mk);fal=ki(t,mp);csiz=ki(t,mc)
torzs=t
for m in(mf,mk,mp,mc):torzs=ki(torzs,m,True)
# ülő törzs: combok rövidülése
T=np.array(torzs).astype(np.float32);T[...,:3]*=T[...,3:]/255
y0,y1,k=590,712,.30;D=(y1-y0)*(1-k);H2=int(H-D)
def ul(im,lab=None):
    T=np.array(im).astype(np.float32);T[...,:3]*=T[...,3:]/255
    yy,xx=np.mgrid[0:H2,0:W].astype(np.float32);Y1=y0+(y1-y0)*k
    sy=np.where(yy<y0,yy,np.where(yy<Y1,y0+(yy-y0)/k,yy+D));s=np.clip((yy-565)/90,0,1);s=s*s*(3-2*s);c=292
    sx=np.where(xx<c,xx+s*26*np.clip((c-xx)/60,0,1),xx-s*22*np.clip((xx-c)/60,0,1))
    R=cv2.remap(T,sx.astype(np.float32),sy.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT);a=R[...,3:];R[...,:3]=np.where(a>0,R[...,:3]*255/np.maximum(a,1),0);return Image.fromarray(np.clip(R,0,255).astype(np.uint8),'RGBA')
tl=torzs.copy();tl.alpha_composite(fal);tl.alpha_composite(csiz);ulo=ul(tl)
hh=330;hordo=h.resize((int(hh*h.width/h.height*1.12),hh),Image.LANCZOS)
def forg(im,fok,c):return im.rotate(-fok,resample=Image.BICUBIC,center=c)   # fok>0: óramutató szerint
EB,EJ=(146,442),(452,458)
if __name__=='__main__':
    P=80
    def allo(dp=0,dc=0,a=0,b=0,rp=0,rc=0):
        o=Image.new('RGBA',(W+2*P,H+P),(240,235,222,255))
        o.alpha_composite(forg(fal,rp,(222,760)).transform(fal.size,Image.AFFINE,(1,0,0,0,1,dp)),(P,P));o.alpha_composite(forg(csiz,rc,(380,785)).transform(fal.size,Image.AFFINE,(1,0,0,0,1,dc)),(P,P))
        for im,c,g in((alkar,EB,a),(kampo,EJ,b)):
            big=Image.new('RGBA',(W+2*P,H+P));big.alpha_composite(im,(P,P));o.alpha_composite(forg(big,g,(c[0]+P,c[1]+P)))
        o.alpha_composite(torzs,(P,P));o.alpha_composite(f,(P,P));return o
    def ulos(a,b):
        o=Image.new('RGBA',(W+2*P,H+P),(240,235,222,255));o.alpha_composite(hordo,(P+292-hordo.width//2,H2-hordo.height-6+P));o.alpha_composite(ulo,(P,P))
        for im,c,g in((alkar,EB,a),(kampo,EJ,b)):
            big=Image.new('RGBA',(W+2*P,H+P));big.alpha_composite(im,(P,P));o.alpha_composite(forg(big,g,(c[0]+P,c[1]+P)))
        o.alpha_composite(f,(P,P));return o
    L=[allo(),allo(26,0,-8,8,8,-4),allo(0,30,8,-8,0,-8),ulos(-27,38),ulos(118,30)]
    o=Image.new('RGB',(sum(x.width for x in L),L[0].height));x=0
    for i in L:o.paste(i.convert('RGB'),(x,0));x+=i.width
    o.resize((o.width//2,o.height//2),Image.LANCZOS).save('/tmp/r/p.jpg',quality=90);print(H2)
    for n,i in(('torzs',torzs),('ulo',ulo),('alkar',alkar),('kampo',kampo),('falab',fal),('csizma',csiz),('hordo',hordo)):
        i.save(K+n+'.webp',quality=86,method=6)
