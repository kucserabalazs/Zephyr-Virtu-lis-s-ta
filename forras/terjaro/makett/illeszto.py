# bútorok pontos helye: a test körvonalának szélei a fotókon (kijelölt képpontok) → legkisebb hiba
from berendezes import *; from scipy.optimize import minimize
PX=2003.
def csucsok(nev,fv,ym):
    s=Szoba(ym); fv(s); P=[]
    for q in s.L: P.append(q['negy'] if 'negy' in q else (np.array([q['P0'],q['P0']+q['U'],q['P0']+q['V'],q['P0']+q['U']+q['V']]) if 'P0' in q else np.array([(a,q['y'],b) for a,b in q['poly'].exterior.coords])))
    return np.concatenate(P)
def illeszt(nev,fv,x0,jel,lep,suly=None):
    """jel: {hely: {umin,umax,vmin,vmax (képpont a 2003 széles, 300-as eltolású csíkon)}}"""
    ids,R,p,ym,Sz,Aj=pozok(nev); K={k:i for i,k in enumerate(ids)}
    def hiba(x,reszlet=False):
        V=csucsok(nev,lambda s:fv(s,x),ym); e=0; ki={}
        for h,q in jel.items():
            i=K[nev+'-'+h]; d=(V-p[i])@R[i]; l=np.linalg.norm(d,axis=1); v=(np.arccos(d[:,1]/l)/np.pi*1024-300)/1.0225; u=(np.arctan2(d[:,2],d[:,0])/(2*np.pi))%1*PX; m=np.angle(np.exp(2j*np.pi*u/PX).mean())/(2*np.pi)*PX%PX; u=(u-m+PX/2)%PX-PX/2+m; M=dict(umin=u.min(),umax=u.max(),vmin=v.min(),vmax=v.max(),ukoz=(u.min()+u.max())/2)
            for n,w in q.items(): f=M[n]-w; f=(f+PX/2)%PX-PX/2 if n[0]=='u' else f; e+=min(f*f,3600); ki[h+' '+n]=round(float(f),1)
        return (e,ki) if reszlet else e+sum(((a-b)/c)**2 for a,b,c in zip(x,x0,lep))*6
    r=minimize(hiba,x0,method='Nelder-Mead',options=dict(initial_simplex=np.vstack([x0]+[np.array(x0)+np.eye(len(x0))[i]*lep[i] for i in range(len(x0))]),maxiter=400,xatol=.002,fatol=.5)); print(nev,np.round(r.x,3).tolist(),hiba(r.x,True)); return r.x
if __name__=='__main__':
    F=lambda **k:(lambda s,x:s.fotel(x[0],x[1],x[2],w=x[3],d=x[4],H=x[5],**k))
    illeszt('korvett',F(karsz=.13,karh=.62,ives=False),[1.86,-.62,8,.80,.78,1.02],{'konyha':dict(umin=1349,umax=1452,vmin=261,vmax=371),'nappali':dict(umin=640,umax=915,vmin=298,vmax=565)},[.08,.08,8,.05,.05,.05])
    illeszt('dingi',F(),[-.22,-1.14,0,.86,.84,.94],{'konyha':dict(umin=765,umax=894,vmin=276,vmax=405),'ablak':dict(umin=1318,umax=1657,vmin=352,vmax=579),'ulosarok':dict(umin=1622,umax=2415,vmin=395)},[.08,.08,6,.05,.05,.05])
    illeszt('kaloz',F(),[-.14,-1.40,0,.90,.86,.94],{'szoba':dict(umin=1203,umax=1737,vmin=368),'konyha':dict(umin=1717,umax=1861,vmin=272,vmax=404),'asztal':dict(umin=118,umax=447,vmin=340,vmax=603)},[.08,.08,6,.05,.05,.05])
    T=lambda s,x:s.tv(x[0],x[1],90+x[5],w=x[2],h=x[3],y=x[4])
    illeszt('dingi',T,[1.22,-1.97,.76,.45,1.78,0],{'konyha':dict(umin=962,umax=1037,vmin=131,vmax=187),'ablak':dict(umin=1677,umax=1788,vmin=107,vmax=179),'ulosarok':dict(umin=685,umax=896,vmax=153)},[.1,.08,.05,.04,.05,8])
    O=lambda s,x:s.henger(x[0],x[1],.01,.3,.9,(0,0,0),'',6)
    illeszt('dingi',O,[-.75,.05],{'konyha':dict(ukoz=674),'ablak':dict(ukoz=981),'ulosarok':dict(ukoz=1742)},[.1,.1])
    illeszt('korvett',O,[4.4,-1.3],{'konyha':dict(ukoz=1636),'nappali':dict(ukoz=1257)},[.1,.1])
    C=lambda s,x:s.doboz(x[0]-.2,x[0]+.2,x[1]-.2,x[1]+.2,.5,.9)
    illeszt('schooner',C,[-1.55,1.74],{'nappali':dict(ukoz=1335),'nappali2':dict(ukoz=1937)},[.1,.1]); illeszt('schooner',C,[-1.5,.60],{'nappali':dict(ukoz=1529),'nappali2':dict(ukoz=71)},[.1,.1])
