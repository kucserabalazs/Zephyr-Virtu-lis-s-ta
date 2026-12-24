# A Fregatt hálószobájának és erkélyének méretarány-javítása: az ágyon álló két hálószobai fotó magassága ismeretlen volt, ezért a szoba ~19%-kal nagyobbnak látszott;
# az erkély három fotójának helyét az ajtónyílások közös modellje (erkelymodell.py) adja. Egyszer kell futtatni a melykorr/sikok/szelkor után, a vilagsik előtt.
from kozos import *; import pickle,shutil,vilagsik,erkelymodell as EM
MF=.84                                                                     # hálószoba: tényleges / korábbi méret
def alk(k,f,G=None):
    """a hely összes mélységadata f-szeres"""
    for m in ('melyk','melys'):
        p=f'{m}/{k}.npy'
        if os.path.exists(p): np.save(p,(np.load(p)*np.float32(f)).astype(np.float32))
    p=f'siklab/{k}.npz'; z=dict(np.load(p)); z['s']=z['s']*f; np.savez_compressed(p,**z)
def sikra(k,i,uj):
    """egy sík (sorszám a siklab szerint) új távolsága"""
    p=f'siklab/{k}.npz'; z=dict(np.load(p)); m=z['lab']==i; D=np.load(f'melys/{k}.npy'); D[m]*=np.float32(uj/z['s'][i-1]); np.save(f'melys/{k}.npy',D); s=z['s'].copy(); s[i-1]=uj; z['s']=s; np.savez_compressed(p,**z)
if __name__=='__main__':
    if os.path.exists('fregattjav.kesz'): raise SystemExit('már lefutott')
    G=pickle.load(open('helyek3.pkl','rb')); V=pickle.load(open('vonalirany.pkl','rb')); shutil.copy('helyek3.pkl','helyek3-fregattelott.pkl'); os.makedirs('mentes-fregatt',exist_ok=True)
    for k in ('fregatt-halo','fregatt-halo2','fregatt-halo-ajto','fregatt-erkely','fregatt-erkely-halo','fregatt-erkely2'):
        for m,e in (('melyk','npy'),('melys','npy'),('siklab','npz')): 
            if os.path.exists(f'{m}/{k}.{e}'): shutil.copy(f'{m}/{k}.{e}',f'mentes-fregatt/{m}-{k}.{e}')
    b=np.radians(vilagsik.tengelyek(G,V)['fregatt']); ex=np.array([np.cos(b),0,np.sin(b)]); ez=np.array([-np.sin(b),0,np.cos(b)]); fel=np.array([0,1.,0])      # ex: a szobákból az erkély felé, ez: a nappali felé
    A=G['fregatt-halo-ajto']['p']
    for k in ('fregatt-halo','fregatt-halo2'): G[k]['p']=A+(G[k]['p']-A)*MF; G[k]['h']*=MF; alk(k,MF)
    sikra('fregatt-halo2',8,1.84*MF)                                         # fehér oldalfal: a mennyezet vonala adja a távolságát
    # a hálóajtóban álló fotó: az ajtón túli rész
    k='fregatt-halo-ajto'; z=np.load(f'siklab/{k}.npz'); lab=z['lab']; W=lab.shape[1]; u=(np.arange(W)+.5)/W; be=np.zeros(lab.shape,bool); be[:,(u>.6405)&(u<.839)]=True
    for m in ('melys','melyk'): D=np.load(f'{m}/{k}.npy'); uu=(np.arange(D.shape[1])+.5)/D.shape[1]; q=np.zeros(D.shape,bool); q[:,(uu>.6405)&(uu<.839)]=True; q&=D>1.25; l=cv2.resize(lab,(D.shape[1],D.shape[0]),interpolation=cv2.INTER_NEAREST); q&=~np.isin(l,[1,2,4,5,6,7,9]); D[q]*=np.float32(MF); np.save(f'{m}/{k}.npy',D)
    z=dict(z); s=z['s'].copy(); s[13]*=MF; s[12]*=MF; z['s']=s; np.savez_compressed(f'siklab/{k}.npz',**z)
    # erkély: a hálószobai ajtóban álló fotó a hálószobához, a másik kettő hozzá képest a közös modellből
    K=EM.KAM; H=G['fregatt-halo']; N=2.08; tav=N-K['fregatt-erkely-halo']['D']; r=.3729*tav; pe=H['p']+ex*tav+ez*r; pe[1]=H['p'][1]-H['h']+K['fregatt-erkely-halo']['h']
    print('erkély-háló: új',np.round([(pe-A)@ex,(pe-A)@ez,pe[1]],2),'régi',np.round([(G['fregatt-erkely-halo']['p']-A)@ex,(G['fregatt-erkely-halo']['p']-A)@ez,G['fregatt-erkely-halo']['p'][1]],2))
    for k in K:
        q=pe+ez*(K['fregatt-erkely-halo']['x']-K[k]['x'])+ex*(K['fregatt-erkely-halo']['D']-K[k]['D']); q[1]=pe[1]+K[k]['h']-K['fregatt-erkely-halo']['h']
        n,_=EM.tengely(k); nw=G[k]['R']@n; print(k,'új hely',np.round([(q-A)@ex,(q-A)@ez,q[1]],2),'régi',np.round([(G[k]['p']-A)@ex,(G[k]['p']-A)@ez,G[k]['p'][1]],2),'befelé mutató irány eltérése %.2f°'%np.degrees(np.arccos(np.clip(-nw@ex,-1,1)))); f=K[k]['hp']/G[k]['h']; alk(k,f); G[k]['p']=q; G[k]['h']=K[k]['hp']; print('   mélység szorzó %.3f'%f)
    pickle.dump(G,open('helyek3.pkl','wb')); open('fregattjav.kesz','w').write('1')
