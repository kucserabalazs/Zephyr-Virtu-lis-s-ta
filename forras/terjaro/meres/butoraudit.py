# bútordarabonként és fotónként: mennyire esnek az élek a fotó vonalaira (alacsony, sok képponttal: rossz helyen van)
import sys,os; os.chdir('/home/claude/build/ter'); sys.path.insert(0,'.'); sys.path.insert(0,'../makett'); ar=sys.argv[1:]; sys.argv=['x']
from pontosit import *
for nev in ar or LAK:
    src=open(FAJL).read(); D,ko=darabok(src,nev); ids,R,p,T,C,E,F=lakas(nev); ym,Sz,Aj=pozok(nev)[3:]; K=kepek_(nev,ids,R,p,D,ko,ym,Sz,Aj,None,-1); I=[k for k in ids if k in HELY0]; print(nev,len(D),'darab',flush=True)
    for d in D:
        try: Q=lapelek(d,d['p'],ko[0],ym)[0]
        except Exception as e: continue
        if not len(Q): continue
        v=[(k.split('-',1)[1],*josag(d,d['p'],ko[0],ym,[q])) for k,q in zip(I,K)]; ossz=josag(d,d['p'],ko[0],ym,K); rossz=[q for q in v if q[1]<4.3 and q[2]>220]
        if rossz or (ossz[0]<4.8 and ossz[1]>300): print('  %3d. sor %-14s %.2f/%d   %s'%(d['sor'],d['nev'],ossz[0],ossz[1],'  '.join('%s%s %.1f/%d'%('!' if q in rossz else '',*q) for q in v if q[2]>60)),flush=True)
