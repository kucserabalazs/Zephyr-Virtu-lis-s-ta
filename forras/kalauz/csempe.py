# csempe.py – a helyiséggombok fényképei a 360°-os képekből (640×400), jól felismerhető kivágással
from nezet import *
import sys
SZ={ # irány, magasság, látószög
 'korvett-konyha':(-100,-22,88),'korvett-nappali':(62,-20,92),'korvett-halo':(8,-20,88),'korvett-furdo':(-150,-20,96),'korvett-terasz':(-24,-18,90),
 'dingi-konyha':(106,-20,88),'dingi-ablak':(-80,-20,90),'dingi-furdo':(-140,-16,100),'fedett-bejaro':(48,-18,90),
 'fregatt-konyha':(-64,-20,90),'fregatt-nappali':(120,-22,96),'fregatt-halo2':(-68,-22,96),'fregatt-furdo':(30,-14,100),'fregatt-erkely2':(-14,-16,90),
 'kaloz-konyha':(-80,-20,88),'kaloz-szoba':(-88,-20,90),'kaloz-furdo':(-70,-16,98),'emeleti-terasz':(-150,-18,90),
 'schooner-konyha':(-108,-20,90),'schooner-nappali':(-118,-20,92),'schooner-halo':(88,-20,88),'schooner-furdo':(-150,-14,100),'schooner-terasz2':(-84,-20,92)}
if __name__=='__main__':
    t=[]
    for n,(y,p,f) in SZ.items():
        im=nezet(n+'-8k',y,p,f,640,400); cv2.imwrite(f'mock/cs-{n}.png',im); k=cv2.resize(im,(400,250),interpolation=cv2.INTER_AREA); cv2.putText(k,n,(8,24),0,.7,(0,0,0),4); cv2.putText(k,n,(8,24),0,.7,(255,255,255),1); t.append(k)
    while len(t)%5: t.append(np.zeros((250,400,3),np.uint8))
    cv2.imwrite('mock/cs.jpg',np.vstack([np.hstack(t[i:i+5]) for i in range(0,len(t),5)]),[1,86])
