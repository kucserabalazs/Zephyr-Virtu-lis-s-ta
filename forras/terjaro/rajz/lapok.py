# minden átjárás mindkét irányban, 3–3 képkocka: áttekintő lapok hibakereséshez
from rajz import *
import itertools
N=int(os.environ.get('N','9')); F=[float(x) for x in os.environ.get('F','.3,.55,.8').split(',')]; W2,H2=430,269
P=[(e[0],e[1]) for e in J['e'] if not e[0].startswith(('strand','steg')) and not e[1].startswith(('strand','steg'))]
if len(sys.argv)>2: P=[p for p in P if any(p[0].startswith(q) or p[1].startswith(q) for q in sys.argv[2:])]
P.sort(); sorok=[]; lap=0
for i,(a,b) in enumerate(P):
    r=[]
    for x,y in ((a,b),(b,a)):
        for f in F: im=atmenet(x,y,f)[0]; r.append(cv2.resize(im,(W2,H2),interpolation=cv2.INTER_AREA))
    s=np.hstack(r); cv2.putText(s,f'{i+1}. {a} > {b}',(5,16),0,.5,(0,0,255),2); cv2.putText(s,f'{b} > {a}',(5+3*W2,16),0,.5,(0,0,255),2); sorok.append(s)
    if len(sorok)==N or i==len(P)-1: lap+=1; cv2.imwrite(f'{sys.argv[1]}-{lap}.jpg',np.vstack(sorok),[1,84]); sorok=[]; print('lap',lap,flush=True)
