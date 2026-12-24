"""A fürdők falai és fotóinak helye a csempemérésből (csempemeres.py): a méretek a fugákból, a helyük az ajtófal vastagságából és a külső falakból.
Egyszer fut; utána a kotegelo.py ezeket a méreteket kötöttként kezeli."""
import sys, pickle, re, numpy as np
sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from csempemeres import meretek, sokszog, furdohely
from falpont import *
import szobak as Z
from falak import FALAK, MENNY
H=pickle.load(open('modellhely.pkl','rb'))
for nev in FALAK:
    x,z=furdohely(nev); f,h,t,ak=meretek(nev); S0={k:[tuple(q) for q in v] for k,v in pozok(nev)[4].items()}; S={**FALAK[nev],'furdo':[tuple(p) for p in sokszog(nev,x,z)]}; ym=pozok(nev)[3]
    if nev=='schooner' and len(S0['nappali'])==8: L=S0['nappali']; S0['nappali']=L[:6]+[(L[6][0],L[6][1]-.0002),(-.42,L[6][1]-.0002),(-.42,L[7][1]),L[7]]      # a hűtő melletti falcsonk külön
    print(nev); [print('   ',m,'\n      régi',S0[m],'\n      új  ',S[m]) for m in S]; falkovet(nev,S0,S); betolt(nev,S,(MENNY[nev],Z.MENNYEZET[nev][1])); sokszogek()
    c,s=np.cos(t),np.sin(t); H[nev+'-furdo']=(np.array([[c,0,-s],[0,1,0],[s,0,c]]),np.array([x,ym+h,z])); pickle.dump(H,open('modellhely.pkl','wb'))
    print('    akna',[round(x+ak[0],3),round(x+ak[1],3),round(z+ak[2],3),round(z+ak[3],3)])
