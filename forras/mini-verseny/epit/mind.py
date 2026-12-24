# Minden modell egy fájlba: modellek.bin
import sys, cv2, numpy as np, os
from alap import *
import hajo, ember, zephyr, bojak, jarmuvek, jarmuvek2, polip
ITT = os.path.dirname(os.path.abspath(__file__))
def logo():   # az eredeti Zephyr logó (jel + név) a hajóra, a spinakkerre
    i = cv2.imread(ITT + '/../../../weboldal/uj/img/zephyr-logo.png', -1); h, w = i.shape[:2]; i[int(h*.748):, int(w*.285):] = 0; ys, xs = np.where(i[..., 3] > 20); i = i[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; h, w = i.shape[:2]; i = cv2.resize(i, (640, round(640*h/w)), interpolation=cv2.INTER_AREA); i = cv2.copyMakeBorder(i, 8, 8, 8, 8, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)); ok, b = cv2.imencode('.webp', i, [cv2.IMWRITE_WEBP_QUALITY, 92]); return b.ravel(), i.shape
def epit(ki='/tmp/mvp/modellek.bin'):
    c = Csomag()
    for m in [hajo.versenyhajo(), hajo.bum(), hajo.rud(), zephyr.zephyr(), hajo.bum('bumZ', 3.15, .06, zephyr.EZ, 'fem', zephyr.BORDO), hajo.rud('rudZ', 3.2, zephyr.EZ)] + zephyr.zaszlok() + bojak.bojak() + jarmuvek.mind() + jarmuvek2.mind() + polip.mind(): c.ad(m); print(m.info())
    ember.csomagol(c); b, s = logo(); c.nyers('logo', b, w=s[1], h=s[0]); T = hajo.Test(**zephyr.TZ); a = zephyr.matricafelulet(T, 1.75, 3.85, .22, .22 + 2.1*s[0]/s[1]); [c.nyers(n, np.frombuffer(open(ITT + '/../felho/' + n + '.webp', 'rb').read(), np.uint8)) for n in ('felho1', 'felho2', 'viharfal')]; c.nyers('matricaZ', a, v=len(a)); aL = jarmuvek2.leghajologo(s[0]/s[1]); c.nyers('matricaL', aL, v=len(aL)); print(c.ir(ki)//1024, 'KB')
if __name__ == '__main__': epit(*sys.argv[1:])
