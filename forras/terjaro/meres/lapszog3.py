import sys,os; os.chdir('/home/claude/build/ter'); sys.path.insert(0,'.'); sys.path.insert(0,'../makett'); ar=sys.argv[1:]; sys.argv=['x']
from modellmely import *
# python3 lapszog3.py 'hely ajtó fél-szél szabad-él-px [zsanér-px]' : milyen szögnél esik a lap szabad éle a megadott képpontra (640 széles kivágat)
for q in ar:
    q=q.split(); k,ai,w,px=q[0],int(q[1]),float(q[2]),float(q[3]); nev=k.split('-')[0]; ids,R,p=lakas(nev)[:3]; ym,Sz,Aj=pozok(nev)[3:]; i=ids.index(k); r,t=R[i],np.array(p[i]); ny=Aj[ai]; c=np.array([(ny[0]+ny[1])/2,ym+1.15,(ny[2]+ny[3])/2]); d=(c-t)@r; d/=np.linalg.norm(d); u=np.arctan2(d[2],d[0])/2/np.pi%1; W2=int(w*2048); x0=int(u*2048)-W2
    hz,za,nyi,wl,_,_=AJTOLAP[nev][ai]; o=[]
    def pxl(P): e=(np.array([P[0],ym+1.,P[1]])-t)@r; U=np.arctan2(e[2],e[0])/2/np.pi%1*2048; return ((U-x0+1024)%2048-1024)/(2*W2)*640
    for a in range(50,150,2): g=np.radians(a); D=np.cos(g)*np.array(za,float)+np.sin(g)*np.array(nyi,float); n=np.array([-D[1],D[0]]); A=np.array(hz)+D*wl; o.append((min(abs(pxl(A+n*.02)-px),abs(pxl(A-n*.02)-px)),a,round(pxl(A+n*.02)),round(pxl(A-n*.02))))
    o.sort(); print(k,'zsanér px %.0f'%pxl(np.array(hz)),'legjobb:',[(a,l,m) for _,a,l,m in o[:4]])
