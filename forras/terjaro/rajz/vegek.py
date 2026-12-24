# átmenetek eleje és vége sűrűbben (az ajtótok ilyenkor van a legközelebb a kamerához): python3 vegek.py ki.jpg a+b[+nézési elfordítás] ...
from rajz import *
ki=sys.argv[1]; F=[float(x) for x in os.environ.get('F','.45,.62,.76,.87,.95').split(',')]; r=[]
for q in sys.argv[2:]:
    p=q.split('+'); a,b=p[:2]; n=float(p[2]) if len(p)>2 else 0.; s=[atmenet(a,b,f,nezet=n)[0] for f in F]; cv2.putText(s[0],f'{a} - {b}',(8,22),0,.6,(0,0,255),2); r.append(np.hstack(s))
cv2.imwrite(ki,np.vstack(r),[1,86])
