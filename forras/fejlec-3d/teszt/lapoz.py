# képsor egy lapra: python3 lapoz.py <minta> <ki.jpg> <oszlop> <lepték> [y0:y1] [x0:x1]
import cv2, glob, sys, numpy as np, re
f=sorted(glob.glob(sys.argv[1])); c=int(sys.argv[3]); s=float(sys.argv[4]); y=[int(v) for v in sys.argv[5].split(':')] if len(sys.argv)>5 else None; x=[int(v) for v in sys.argv[6].split(':')] if len(sys.argv)>6 else None; th=[]
for q in f:
    im=cv2.imread(q)
    if y: im=im[y[0]:y[1]]
    if x: im=im[:,x[0]:x[1]]
    im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC); cv2.putText(im,re.findall(r'([\d.]+)\.(?:jpg|png)$',q)[0],(8,24),cv2.FONT_HERSHEY_SIMPLEX,.7,(0,255,255),2); th.append(cv2.copyMakeBorder(im,0,3,0,3,cv2.BORDER_CONSTANT))
while len(th)%c: th.append(np.zeros_like(th[0]))
o=np.vstack([np.hstack(th[i:i+c]) for i in range(0,len(th),c)]); cv2.imwrite(sys.argv[2],o,[1,90]); print(len(f),o.shape)
