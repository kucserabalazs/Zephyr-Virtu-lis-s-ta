# a fürdőszobák pontos szobadoboza a fotó sarkaiból: a kamera távolsága a falaktól (1,6 m kameramagasság mellett)
import numpy as np
from scipy.optimize import least_squares
# (melyik két fal találkozása, u, mennyezet v vagy None, padló v vagy None)   falak: A ajtó, B ablak, C bojler/csap, D törölközőszárító ; egyenes fal-távolságok
P={'korvett-furdo':[('DA',.2776,None,None),('AB',.520,.289,.8025),('BC',.772,None,None),('CD',.0747,.284,None)],
 'fregatt-furdo':[('DA',.6083,.3167,None),('AB',.8377,.3267,.7733),('CD',.3617,.2833,None),('C',.06,None,None,'dobozC'),('B',.03,None,None,'dobozB')],
 'schooner-furdo':[('DA',.1447,.3213,None),('AB',.4333,.3067,.804),('CD',.9523,.3213,None),('C',.6823,None,None,'dobozC'),('B',.6447,None,None,'dobozB')]}
# L alakú fürdők: A ajtó, B ablak, R radiátor/bojler, S zuhany hátfal, K csap fala (S-sel párhuzamos), V válaszfal (A-val párhuzamos)
PL={'dingi-furdo':[('SR',.075,.3433,.7567),('RB',.4627,.232,None),('BA',.675,.3033,None),('AK',.856,.305,None),('KV',.9453,.218,.853),('VS',.99,None,.753)],
 'kaloz-furdo':[('SR',.3503,.3433,.732),('RB',.6743,.2153,None),('BA',.94,.262,.8187),('AK',.155,.2867,None),('KV',.2617,.228,.853),('VS',.2753,.342,.743)]}
H=1.6
def sarok(nev,q,L):
    """fal-metszéspont a szoba saját tengelyein (x: S/… irány)"""
    if L: # tengely: S=+x ; R = +y (az u növekedésével S után) ; B=-x ; A=-y ; K=+x (kisebb) ; V=-y (kisebb)
        s,r,b,a,k,v=q[1:7]; return {'SR':(s,r),'RB':(-b,r),'BA':(-b,-a),'AK':(k,-a),'KV':(k,-v),'VS':(s,-v)}[nev]
    a,b,c,d=q[1:5]; return {'DA':(a,-d),'AB':(a,b),'BC':(-c,b),'CD':(-c,-d)}[nev]     # A=+x, B=+y, C=-x, D=-y
def maradek(q_,O,L):
    q=q_[:-2]; gx,gz=q_[-2:]; r=[]; hc=q[-1]
    for o in O:
        if len(o)==5:   # a csődoboz éle a falon van: csak annyit tudunk, hogy a C ill. B falon fekszik
            th=2*np.pi*o[1]-q[0]; c,s=np.cos(th),np.sin(th); 
            if o[4]=='dobozC': y=-q[3]/c*s; r.append((q[2]-y-q[-2])*1.0)      # C fal: x=-c ; az ablakfaltól mért doboz-szélesség = q[-2]
            else: x=q[2]/s*c; r.append((x+q[3]-q[-3])*1.0)                    # B fal: y=b ; a bojlerfaltól mért mélység = q[-3]
            continue
        x,y=sarok(o[0],q,L); th=np.arctan2(y,x)+q[0]; D=np.hypot(x,y); r.append(((th-2*np.pi*o[1]+np.pi)%(2*np.pi)-np.pi)*D*1.5)
        dl=gx*np.cos(th)+gz*np.sin(th)
        if o[2]: r.append((np.arctan2(hc,D)+dl-np.pi*(.5-o[2]))*D*.7)
        if o[3]: r.append((np.arctan2(H,D)-dl-np.pi*(o[3]-.5))*D*1.)
    if not L: r+=[(q[-2]-.17)*.3,(q[-3]-.14)*.3]
    r.append((hc-.95)*.1); r+=[gx*.35,gz*.35]; return r
def old(k):
    L=k in PL; O=PL[k] if L else P[k]; best=None
    for ph in np.arange(0,2*np.pi,np.pi/6):
        x0=[ph,1.5,.9,.9,1.2,.8,.4,.95] if L else [ph,.9,.8,.7,.9,.14,.17,.95]; s=least_squares(maradek,x0+[0,0],args=(O,L),bounds=([-10]+[.05]*(len(x0)-1)+[-.1]*2,[20]+[3.]*(len(x0)-1)+[.1]*2))
        if best is None or s.cost<best.cost: best=s
    best.d=best.x[-2:]; return best,L
if __name__=='__main__':
    for k in list(P)+list(PL):
        s,L=old(k); q=s.x[:-2]; print('dőlés (fok)',np.degrees(s.x[-2:]).round(2),end=' '); print(k,'költség %.5f'%s.cost,'tengely %.1f°'%(np.degrees(q[0])%360),'mennyezet %.2f'%(H+q[-1]))
        if L: print('   S %.2f R %.2f B %.2f A %.2f K %.2f V %.2f | szélesség (S-B) %.2f mélység (R-A) %.2f'%(*q[1:7],q[1]+q[3],q[2]+q[4]))
        else: print('   A(ajtó) %.2f B(ablak) %.2f C(bojler) %.2f D(szárító) %.2f | %.2f x %.2f  csődoboz %.2f x %.2f'%(*q[1:5],q[1]+q[3],q[2]+q[4],q[-3],q[-2]))
        print('   maradékok',np.round(s.fun,3).tolist())
