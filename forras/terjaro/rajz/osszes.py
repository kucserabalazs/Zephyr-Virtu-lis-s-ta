# minden átsétálás ellenőrző lapjai: élenként három képkocka (30, 50, 70 %), oda irányban
from rajz import *
def lapok(ki,elek,cel=330,sor=9,F=(.3,.5,.7)):
    w,h=cel,int(cel*.625); n=0; L=[]
    for (a,b) in elek:
        s=[]
        for f in F: im,_,_=atmenet(a,b,f,w=w*2,h=h*2,lep=1); s.append(cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA))
        o=np.hstack(s); cv2.rectangle(o,(0,0),(w*3-1,15),(255,255,255),-1); cv2.putText(o,f'{len(L)+n*2*sor}: {a} -> {b}  {np.linalg.norm(EL[(a,b)][1]):.1f} m'+(' LAZA' if EL[(a,b)][2]==2 else ' UGRO' if EL[(a,b)][2]==3 else '')+(' ives' if EL[(a,b)][3] is not None else ''),(4,12),0,.42,(0,0,200),1,16); L.append(cv2.copyMakeBorder(o,1,1,1,1,cv2.BORDER_CONSTANT,value=(0,0,0)))
        if len(L)==2*sor: n=irj(ki,L,n); L=[]
    if L: n=irj(ki,L,n)
    print(n,'lap')
def irj(ki,L,n):
    if len(L)%2: L.append(np.zeros_like(L[0]))
    cv2.imwrite(f'{ki}{n}.jpg',np.vstack([np.hstack(L[i:i+2]) for i in range(0,len(L),2)]),[1,84]); return n+1
if __name__=='__main__':
    E=[(e[0],e[1]) for e in J['e']]; sz=sys.argv[2] if len(sys.argv)>2 else ''; E=[e for e in E if not sz or any(x in e[0]+'|'+e[1] for x in sz.split(','))]; vissza=len(sys.argv)>3; lapok(sys.argv[1],[(b,a) for a,b in E] if vissza else E)
