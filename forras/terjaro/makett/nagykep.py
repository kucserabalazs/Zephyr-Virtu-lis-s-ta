# nagyított ellenőrző képek: python3 nagykep.py lakás az el [közelítés] [x z] -> /tmp/n-<lakás>.jpg
from berendezes import *
nev,az,el=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]); koz=float(sys.argv[4]) if len(sys.argv)>4 else 1.; X=pickle.load(open(f'{MAPPA}/{nev}.pkl','rb')); x0,z0,x1,z1=X['K'].bounds; cel=np.array([(x0+x1)/2,X['M']['ym']+.6,(z0+z1)/2]); 
if len(sys.argv)>6: cel=np.array([float(sys.argv[5]),X['M']['ym']+.6,float(sys.argv[6])])
V,F,UV,tx=X['butor']; eV,eF,eU,eT=X['epulet']; tV,tF,n0=X['teto']; res=[(eV,eF,eU,eT,1),(V,F,UV,tx,1),(tV,tF,None,None,0)]; cv2.imwrite(f'/tmp/n-{nev}.jpg',rajzol(res,cel,max(x1-x0,z1-z0)*1.72/koz,az,el,1900,1350),[1,90])
