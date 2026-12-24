# bejárható út két fotóhely között: a kamera ne menjen át ajtófélfán, falon – ha kell, a nyíláson át hajlik
from kozos import *
W,H=1024,512
class Ut:
    def __init__(s,T): s.T={k:np.log(v) for k,v in T.items()}
    def tav(s,k,d):
        d=np.asarray(d); sh=d.shape[:-1]; f=d.reshape(-1,3); C=256; n=len(f); m=(n+C-1)//C; u,v=uv_dir(f); x=np.zeros(m*C,np.float32); y=np.zeros(m*C,np.float32); x[:n]=u*W; y[:n]=v*(H-1)
        return np.exp(cv2.remap(s.T[k],x.reshape(m,C),y.reshape(m,C),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP).ravel()[:n]).reshape(sh)
    def lat(s,k,P,marg):
        """P: (n,3) pontok k saját terében; szabad-e az út odáig (marg: oldaltávolság méterben)"""
        r=np.linalg.norm(P[:,[0,2]],axis=1); a=np.arctan2(P[:,2],P[:,0]); ok=np.ones(len(P),bool)
        for q in np.linspace(-1,1,7):
            da=np.arctan2(marg*q,np.maximum(r,.05)); e0=np.arctan2(P[:,1],np.maximum(r,.05))
            for el in (-14,-5,5):
                e=e0+np.radians(el); d=np.stack([np.cos(a+da)*np.cos(e),np.sin(e),np.sin(a+da)*np.cos(e)],-1); ok&=s.tav(k,d)*np.cos(e)>np.hypot(r,marg*q)*1.02+.02
        return ok
    def keres(s,a,b,Rel,t):
        """Rel: b -> a forgatás, t: b helye a-ban. Vissza: None = egyenes jó; 'nincs'; vagy közbenső pont (a terében)"""
        t=np.asarray(t,float); vb=lambda P:(P-t)@Rel      # a tere -> b tere
        L=np.linalg.norm(t); f=np.linspace(.08,.92,25)[:,None]
        def szakasz(marg):
            P=f*t; return bool((s.lat(a,P,marg)|s.lat(b,vb(P),marg)).all())
        # egyenes: minden pontját lássa legalább az egyik hely, és a felezőt mindkettő
        if szakasz(.20) and s.lat(a,t[None]*.98,.02)[0]: return None,.20
        n=np.array([-t[2],0,t[0]])/max(L,1e-6); G=np.stack(np.meshgrid(np.linspace(-.15,1.15,53),np.linspace(-1.5,1.5,61),indexing='ij'),-1).reshape(-1,2); V=G[:,:1]*t+G[:,1:]*n; hossz=np.linalg.norm(V,axis=1)+np.linalg.norm(V-t,axis=1)
        for marg in (.32,.26,.20,.15,.10,.06):
            ok=s.lat(a,V,marg)&s.lat(b,vb(V),marg)&(np.linalg.norm(V,axis=1)>.12)&(np.linalg.norm(V-t,axis=1)>.12)
            if ok.any():
                j=np.where(ok)[0]; i=j[(hossz[j]).argmin()]
                if marg<.2 and szakasz(marg): return None,marg
                # a legrövidebb megfelelő út környékén a középsőt választjuk (ajtónyílás közepe)
                kz=j[(hossz[j]<hossz[i]+.05)]; c=V[kz].mean(0); m=V[kz[np.linalg.norm(V[kz]-c,axis=1).argmin()]]; return m,marg
        return 'nincs',0.
