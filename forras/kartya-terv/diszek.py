# kötélkeret színváltozatai (9 részre vágható) + érmék kivágása
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, colorsys
S='/home/claude/kep/d/'; O='/home/claude/kep/kesz/'
k=Image.open(S+'keret.png').convert('RGBA'); W,H=k.size
C=124
K=np.array(k).astype(float); T=132; F=26
from scipy import ndimage as nd
def csempe(sv,p0,n,rng):
    # sv: a kötél sávja (hossz, vastagság, 4); egy ismétlés, a végén átúsztatva
    P=min(rng,key=lambda P:np.abs(sv[p0-F:p0+F]-sv[p0+P-F:p0+P+F]).mean()); t=sv[p0:p0+P].copy()
    w=np.linspace(0,1,F)[:,None,None]; t[-F:]=t[-F:]*(1-w)+sv[p0-F:p0]*w; print('ismétlés',P)
    return np.array(Image.fromarray(t.clip(0,255).astype('uint8')).resize((t.shape[1],n),Image.LANCZOS)).astype(float)
N=2*C+T; Z=np.zeros((N,N,4))
bal=csempe(K[:,:C],600,T,range(138,150)); job=csempe(K[:,W-C:],600,T,range(138,150))
fel=csempe(K[:C].transpose(1,0,2),400,T,range(117,127)).transpose(1,0,2); le=csempe(K[H-C:].transpose(1,0,2),400,T,range(117,127)).transpose(1,0,2)
Z[C:C+T,:C]=bal; Z[C:C+T,C+T:]=job; Z[:C,C:C+T]=fel; Z[C+T:,C:C+T]=le
E=30
for (y0,x0,sy,sx) in ((0,0,0,0),(0,C+T,0,W-C),(C+T,0,H-C,0),(C+T,C+T,H-C,W-C)):
    c=K[sy:sy+C,sx:sx+C]; q=c[...,:3]/255; mx,mn=q.max(2),q.min(2); d=mx-mn+1e-6
    hu=np.where(mx==q[...,0],(q[...,1]-q[...,2])/d*60,0); gold=(hu>24)&(hu<62)&(d/(mx+1e-6)>.42)&(c[...,3]>120)
    lb,n=nd.label(nd.binary_opening(gold,iterations=2)); gold=lb==(np.bincount(lb.ravel())[1:].argmax()+1); gold=nd.binary_dilation(nd.binary_fill_holes(nd.binary_closing(gold,iterations=6)),iterations=2)
    m=nd.gaussian_filter(gold.astype(float),.8)[...,None]; u=np.zeros((C,C,4)); L=y0==0; B=x0==0
    ro=(fel if L else le); co=(bal if B else job)
    if B: u[:,C-E:]=ro[:,T-E:]
    else: u[:,:E]=ro[:,:E]
    v=np.zeros_like(u)
    if L: v[C-E:]=co[T-E:]
    else: v[:E]=co[:E]
    u=np.where(u[...,3:]>v[...,3:],u,v); Z[y0:y0+C,x0:x0+C]=c*m+u*(1-m)
o=Image.fromarray(Z.clip(0,255).astype('uint8'))
a=np.array(o).astype(float)
# apró zaj le
al=a[...,3]; al[al<24]=0
rgb=a[...,:3]/255; mx=rgb.max(2); mn=rgb.min(2); d=mx-mn+1e-6; r,g,b=[rgb[...,i] for i in range(3)]
hue=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60; hue=np.where(hue>180,hue-360,hue); sat=d/(mx+1e-6)
w=np.clip((22-np.abs(hue))/8,0,1)*np.clip((sat-.25)/.3,0,1)*(1-0)
szin=dict(korvett='#e2483d',dingi='#2f9e6b',fregatt='#2f7fd0',kaloz='#8656d2',schooner='#1f9fac',kadett='#e8801c')
for n,h in szin.items():
    t=np.array([int(h[i:i+2],16) for i in (1,3,5)])/255
    # a piros szál fényereje viszi a mintát
    L=np.clip(mx/.80,0,1.25)[...,None]; hi=np.clip((mn-.10)/.6,0,1)[...,None]
    c=np.clip(t*L*(1-hi)+hi,0,1)
    m=rgb*(1-w[...,None])+c*w[...,None]
    Image.fromarray(np.dstack([np.clip(m*255,0,255),al]).astype('uint8')).save(O+f'kotel-{n}.webp',quality=90)
def erem(im,box,n,px=168):
    x0,y0,x1,y1=box; cx,cy=(x0+x1)/2,(y0+y1)/2; R=min(x1-x0,y1-y0)/2-3
    s=int(2*R); q0,q1=round(cx-R),round(cy-R); c=im.crop((q0,q1,q0+s,q1+s)).convert('RGBA')
    bg=Image.new('RGBA',c.size,(150,100,20,255)); bg.alpha_composite(c)
    m=Image.new('L',(s*4,s*4)); ImageDraw.Draw(m).ellipse((4,4,s*4-5,s*4-5),fill=255); bg.putalpha(m.resize((s,s),Image.LANCZOS)); bg=bg.resize((px,px),Image.LANCZOS); bg.save(O+n+'.webp',quality=88)
i=Image.open(S+'ikonok.png').convert('RGBA'); X=[(29,314),(332,614),(632,917),(936,1219)]; Y=[(27,313),(334,620),(636,918),(931,1217)]
N=['korvett dingi fregatt kaloz','schooner kadett agy kanape','- - klima parkolo','steg sup bicikli bogracs']
for r,l in enumerate(N):
    for c,n in enumerate(l.split()):
        if n!='-': erem(i,(X[c][0],Y[r][0],X[c][1],Y[r][1]),'erem-'+n,220 if r==0 or n in('schooner','kadett') else 120)
j=Image.open(S+'ikon-terasz-erkely.png').convert('RGBA')
A=np.array(j)[...,3]>200
for n,(x0,x1) in dict(terasz=(20,755),erkely=(768,1510)).items():
    ys=np.where(A[:,x0:x1].sum(1)>90)[0]; xs=np.where(A[ys[0]:ys[-1],x0:x1].sum(0)>90)[0]; print(n,xs[0]+x0,xs[-1]+x0,ys[0],ys[-1]); erem(j,(xs[0]+x0,ys[0],xs[-1]+x0,ys[-1]),'erem-'+n,120)
bg=Image.new('RGB',(1560,960),(235,225,205)); x=10
for q,n in enumerate(szin): z=Image.open(O+f'kotel-{n}.webp'); bg.paste(z.resize((250,250)),(10+q*256,10),z.resize((250,250)))
for q,n in enumerate('korvett dingi fregatt kaloz schooner kadett agy kanape klima parkolo terasz erkely steg sup bicikli bogracs'.split()): z=Image.open(O+f'erem-{n}.webp').resize((185,185)); bg.paste(z,(10+q%8*192,290+q//8*200),z)
bg.crop((0,0,1560,700)).save('/home/claude/kep/diszek.png')
