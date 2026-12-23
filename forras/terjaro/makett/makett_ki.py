# a makettek kiírása a weboldalnak: makett/<lakás>.bin (hálók), -b.webp (bútorok színe), -f.webp (falak, padló színe) és makett.json
from makett2 import *
from scipy.spatial.transform import Rotation as Rot
KI='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/makett/'
# ahol a hely neve azt mondja meg, amit onnan látni (pl. „Konyha” a fotel mellől), ott a felirat a megnevezett dolog fölé kerül: hely → x, magasság, z a makett közepétől
JEL={'schooner':{'schooner-nappali':[1.75,.95,2.55],'schooner-konyha':[1.75,.6,.1]}}
def ir(nev,X,J):
    os.makedirs(KI,exist_ok=True); M=X['M']; x0,z0,x1,z1=X['K'].bounds; c=np.array([(x0+x1)/2,M['ym'],(z0+z1)/2]); S=float(max(x1-x0,z1-z0)/2+.05); bin_=b''; H={}
    def halo_(kulcs,V,F,UV=None):
        nonlocal bin_
        V=np.asarray(V,float)-c; q=np.clip(np.round(V/S*32767),-32767,32767).astype('<i2'); e={'v':len(V),'i':int(F.size),'p':len(bin_)}; bin_+=q.tobytes(); bin_+=b'\0'*(-len(bin_)%4)
        if UV is not None: e['u']=len(bin_); bin_+=np.clip(np.round(np.asarray(UV,float)*65535),0,65535).astype('<u2').tobytes()
        assert len(V)<65536; e['f']=len(bin_); bin_+=np.asarray(F).astype('<u2').tobytes(); bin_+=b'\0'*(-len(bin_)%4); H[kulcs]=e
    V,F,UV,tx=X['butor']; halo_('b',V,F[:,::1],UV); eV,eF,eU,eT=X['epulet']; halo_('f',eV,eF,eU); tV,tF,n0=X['teto']; halo_('t',tV,tF[:n0]); 
    if len(tF)>n0: u,i=np.unique(tF[n0:],return_inverse=True); halo_('a',tV[u],i.reshape(-1,3))
    sV,sF,sC=X['szekr']
    if len(sC): halo_('s',sV,sF); H['s']['c']=[list(map(int,x)) for x in sC]
    open(KI+nev+'.bin','wb').write(bin_); cv2.imwrite(KI+nev+'-b.webp',cv2.cvtColor(tx,cv2.COLOR_RGB2BGR),[cv2.IMWRITE_WEBP_QUALITY,80]); cv2.imwrite(KI+nev+'-f.webp',cv2.cvtColor(eT,cv2.COLOR_RGB2BGR),[cv2.IMWRITE_WEBP_QUALITY,82])
    hely={k:[round(float(t),4) for t in np.r_[p-c,Rot.from_matrix(r).as_quat()]] for k,r,p in zip(M['ids'],M['R'],M['p'])}
    J['l'][nev]={'s':round(S,4),'d':[round(float((x1-x0)/2),3),round(float((z1-z0)/2),3),VAG],'h':H,'hely':hely,'fal':[[round(float(q),3) for q in (a-c[0],b-c[0],d-c[2],e-c[2])] for a,b,d,e in X['Aj']],'szoba':{k:[[round(float(a-c[0]),3),round(float(b-c[2]),3)] for a,b in P] for k,P in X['Sz'].items()}}
    if nev in JEL: J['l'][nev]['jel']=JEL[nev]
    print(nev,'bin',len(bin_)//1024,'kB, képek',os.path.getsize(KI+nev+'-b.webp')//1024,'+',os.path.getsize(KI+nev+'-f.webp')//1024,'kB, háromszög',len(F)+len(eF)+len(tF))
if __name__=='__main__':
    J=json.load(open(KI+'makett.json')) if os.path.exists(KI+'makett.json') else {'v':1,'l':{}}
    for nev in sys.argv[1:]:
        X=pickle.load(open(f'/home/claude/build/makett/{nev}2.pkl','rb')) if '--kesz' in os.environ.get('MK','') else keszit(nev); pickle.dump(X,open(f'/home/claude/build/makett/{nev}2.pkl','wb')); k=kep(X,((70,50),(160,50),(250,50),(90,86))); cv2.imwrite(f'/tmp/m-{nev}.jpg',np.vstack([np.hstack(k[:2]),np.hstack(k[2:])]),[1,88]); ir(nev,X,J)
    json.dump(J,open(KI+'makett.json','w'),separators=(',',':')); print('makett.json',os.path.getsize(KI+'makett.json'),'B')
