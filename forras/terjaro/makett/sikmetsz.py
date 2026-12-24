# egy fotón kijelölt pont helye egy ismert síkon: python3 sikmetsz.py lakás hely tengely(x|y|z) érték u,v u,v ...
from alap import *
if __name__=='__main__':
    nev,k,t,X=sys.argv[1],sys.argv[2],'xyz'.index(sys.argv[3]),float(sys.argv[4]); ids,R,p,ym,Sz,Aj=pozok(nev); i=ids.index(nev+'-'+k); X=X+ym if t==1 else X
    for q in sys.argv[5:]: u,v=[float(a) for a in q.split(',')]; d=R[i]@dir_uv(np.array(u),np.array(v)); s=(X-p[i][t])/d[t]; P=p[i]+d*s; print(q,'→ x %.2f y %.2f z %.2f'%(P[0],P[1]-ym,P[2]),'' if s>0 else 'MÖGÖTTE')
