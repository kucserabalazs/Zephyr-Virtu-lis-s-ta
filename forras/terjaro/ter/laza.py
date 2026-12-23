# a stéghez vezető út: a fotók messze vannak egymástól; a tájolást a nap állása adja, az irányt a nyilak – a séta itt rövidített előrelépés
from kozos import *; import pickle
from priorral import u_of
def nap(k):
    im=cv2.imread(IMG+k+'.jpg'); s=cv2.resize(im[:1024],(1024,256),interpolation=cv2.INTER_AREA).astype(np.float32).min(2); s=cv2.GaussianBlur(np.hstack([s[:,-40:],s,s[:,:40]]),(0,0),3)[:,40:-40]; y,x=np.unravel_index(s.argmax(),s.shape); return (x+.5)/1024,90-(y+.5)/256*90,float(s.max())
P=[('strand-ut1','strand-ut2'),('strand-bejarat','strand-ut2'),('strand-bejarat','strand-part'),('strand-pallo','strand-part'),('strand-lepcso','strand-pallo'),('strand-lepcso','strand-viz'),('steg-viz','strand-viz'),('steg','steg-viz'),('strand-ut1','utca')]
if __name__=='__main__':
    N={k:nap(k) for k in sorted({k for p in P for k in p})}
    for k,v in N.items(): print(k,'nap u %.3f magasság %.0f fény %.0f'%v)
    O=pickle.load(open('par2.pkl','rb')); O.update(pickle.load(open('par3.pkl','rb')))
    for a,b in P:
        ua,ub=u_of(a,b),u_of(b,a); y=None if ua is None or ub is None else (ua-ub)*360-180
        o=O.get((a,b)); g='' if o is None or o[1] is None else f'{o[0]} db szög {np.degrees(o[1][0])%360:.0f}'
        print(a,b,'nyilak',ua,ub,'szög',None if y is None else round(y%360),'nap szerint',round((N[a][0]-N[b][0])*360%360),'| mérés',g)
    # élek: a séta a nyíl irányába indul és a másik helyen a nyíl felől érkezik; rövidített (legfeljebb 5,5 m) úttal
    import leptek as LP
    L={('strand-lepcso','strand-pallo'):4.2,('strand-lepcso','strand-viz'):5.0}; Z={}
    for a,b in P[:-1]:
        ua,ub=u_of(a,b),u_of(b,a); y=2*np.pi*(ua-ub)-np.pi; l=L.get((a,b),5.5); Z[(a,b)]=(Ry(y).T,np.array([np.cos(2*np.pi*ua),0,np.sin(2*np.pi*ua)])*l)
        # ellenőrzés: b-ből nézve a az ub irányban van
        d=-Ry(y)@Z[(a,b)][1]; assert abs(((np.arctan2(d[2],d[0])/2/np.pi-ub+.5)%1)-.5)<1e-6
    pickle.dump(Z,open('laza.pkl','wb')); os.makedirs('melyk',exist_ok=True)
    for k in {k for p in P for k in p if k!='utca'}: np.save(f'melyk/{k}.npy',(np.load(f'mely/{k}.npy')*LP.HK/LP.PAD[k][0]).astype(np.float32)); print(k,'lépték',round(LP.HK/LP.PAD[k][0],3))
