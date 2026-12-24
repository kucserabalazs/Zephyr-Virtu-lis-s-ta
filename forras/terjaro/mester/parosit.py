import cv2,numpy as np,glob,os,json
from concurrent.futures import ThreadPoolExecutor
U='/mnt/user-data/uploads/Zephyr Apartman  Osmo 360 mastercop VR/'
S='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
def kis(p):
    I=cv2.imread(p,cv2.IMREAD_REDUCED_GRAYSCALE_8); I=cv2.resize(I,(256,128),interpolation=cv2.INTER_AREA).astype(np.float32)
    I=I-cv2.GaussianBlur(I,(0,0),12); I/=np.sqrt((I*I).mean())+1e-6; return I
M=sorted(glob.glob(U+'*/*.[jJ][pP]*[gG]')); M=[m for m in M if 'IMG_3793' not in m]
A=sorted(f for f in glob.glob(S+'*.jpg') if not f.endswith('-t.jpg') and not f.endswith('-8k.jpg') and cv2.imread(f,cv2.IMREAD_REDUCED_GRAYSCALE_8).shape[1]==512)
with ThreadPoolExecutor(2) as ex: m=list(ex.map(kis,M)); a=list(ex.map(kis,A))
C=np.array([[float((x*y).mean()) for y in a] for x in m])
par={}
for i,p in enumerate(M):
    j=int(C[i].argmax()); print('%.2f  %-26s %s'%(C[i,j],os.path.basename(A[j])[:-4] if C[i,j]>.5 else '— NINCS A SÉTÁBAN —',p[len(U):])); 
    if C[i,j]>.5: par[os.path.basename(A[j])[:-4]]=p[len(U):]
print('mester nélkül:',[os.path.basename(x)[:-4] for x in A if os.path.basename(x)[:-4] not in par])
json.dump(par,open('par.json','w'),ensure_ascii=False,indent=1)
