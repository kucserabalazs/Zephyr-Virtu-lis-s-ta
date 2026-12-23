# felülnézeti falhelyzet-kép a falak pontos megadásához: vízszintes metszet 0,9–2,2 m között + a padló fotója
from makett import *
KER={'korvett':(-82.4,(-1.1,5.0,-2.9,4.0)),'dingi':(10.4,(-1.3,5.2,-3.9,2.9)),'kaloz':(10.4,(-1.2,5.0,-4.3,2.4)),'fregatt':(100.4,(-4.4,2.4,-15.0,-7.6)),'schooner':(4.0,(-2.4,3.9,-2.6,4.9))}
def kep(nev,S=150):
    sz,(x0,x1,z0,z1)=KER[nev]; a=-np.radians(sz); ca,sa=np.cos(a),np.sin(a); Q=np.array([[ca,0,-sa],[0,1,0],[sa,0,ca]]); w,h=int((x1-x0)*S),int((z1-z0)*S); fal=np.zeros((h,w),np.float32); pad=np.zeros((h,w,3),np.float32); ps=np.zeros((h,w),np.float32); ym=np.mean([G[k]['p'][1]-G[k]['h'] for k in LAK[nev]]); H=[]
    for k in LAK[nev]:
        D=mely_(k); im=cv2.imread(IMG+k+'.jpg'); hh,ww=D.shape; im=cv2.resize(im,(ww,hh),interpolation=cv2.INTER_AREA); u,v=np.meshgrid((np.arange(ww)+.5)/ww,(np.arange(hh)+.5)/hh); d=dir_uv(u,v); P=d*D[...,None]; s=2; Pu=np.roll(P,-s,1)-np.roll(P,s,1); Pv=np.zeros_like(P); Pv[s:-s]=P[2*s:]-P[:-2*s]; n=np.cross(Pu,Pv); n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9; R=Q@G[k]['R']; t=Q@G[k]['p']; X=P@R.T+t; ny=np.abs((n@R.T)[...,1]); y=X[...,1]-ym; i=((X[...,0]-x0)*S).astype(int); j=((X[...,2]-z0)*S).astype(int); jo=(i>=0)&(i<w)&(j>=0)&(j<h)&(D<6); a_=np.sin(np.pi*v)*D*D
        m=jo&(y>.9)&(y<2.25)&(ny<.35); np.add.at(fal,(j[m],i[m]),a_[m]*np.minimum(1,4/D[m]**2)); m=jo&(y<.12)&(y>-.15); W=1/(D[m]**2+.3); [np.add.at(pad[...,q],(j[m],i[m]),im[m][:,q]*W) for q in range(3)]; np.add.at(ps,(j[m],i[m]),W); H.append((k,t))
    for _ in range(2): pass
    pad=cv2.GaussianBlur(pad,(5,5),0);ps=cv2.GaussianBlur(ps,(5,5),0); o=np.where(ps[...,None]>1e-4,pad/np.maximum(ps,1e-4)[...,None],235).astype(np.float32); f=cv2.GaussianBlur(fal,(3,3),0); f=.55*np.clip(f/np.percentile(f[f>0],93),0,1)[...,None]; o=o*(1-f)+np.array([0,0,200],np.float32)*f; o=np.ascontiguousarray(np.clip(o,0,255).astype(np.uint8))
    for x in np.arange(np.ceil(x0*2)/2,x1,.5): i=int((x-x0)*S); cv2.line(o,(i,0),(i,h),(200,120,0),1); cv2.putText(o,f'{x:.1f}',(i+2,12),0,.42,(120,0,0),1,16)
    for z in np.arange(np.ceil(z0*2)/2,z1,.5): j=int((z-z0)*S); cv2.line(o,(0,j),(w,j),(200,120,0),1); cv2.putText(o,f'{z:.1f}',(2,j-3),0,.42,(120,0,0),1,16)
    import melykorr as MK; E=pickle.load(open('graf2.pkl','rb'))
    for (a_,b_),e in E.items():
        if a_ not in LAK[nev] or b_ not in LAK[nev]: continue
        A,B=e['A'],e['B']; za,zb,er,par=MK.haromszog(G[a_],G[b_],A,B); g=(za>.2)&(zb>.2)&(er<.35)&(par>4); X=(G[a_]['p']+(A*za[:,None])@G[a_]['R'].T)[g]@Q.T; y=X[:,1]-ym; m=(y>.35)&(y<2.35)
        for x,z in X[m][:,[0,2]]: i,j=int((x-x0)*S),int((z-z0)*S); (0<=i<w and 0<=j<h) and cv2.circle(o,(i,j),2,(0,0,0),-1)
    for k,t in H: c=(int((t[0]-x0)*S),int((t[2]-z0)*S)); cv2.circle(o,c,7,(0,140,0),-1); cv2.putText(o,k.split('-',1)[1],(c[0]+8,c[1]+4),0,.5,(0,100,0),2,16)
    return np.clip(o,0,255).astype(np.uint8)
if __name__=='__main__':
    for n in sys.argv[1:]: cv2.imwrite(f'/tmp/f-{n}.png',kep(n))
