# Három bója a jóváhagyott képsorok szerint: narancs felfújt henger fehér sávval, sárga henger 3-as számmal, piros-fehér kúp zászlóval.
from hajo import *
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def felfujt(m, r, h, c, sav=None, y0=-.35, bordak=0):   # légpárnás henger: domború palást, varratok, kidagadó tető
    prof = [(.001, y0), (r*.80, y0), (r*.97, y0 + .10), (r, y0 + .28)]; n = 14
    for i in range(1, n): v = i/n; prof.append((r*(1 + .018*np.sin(v*np.pi)), y0 + .28 + (h - .62 - y0)*v))
    if sav: prof = sorted(prof[:4], key=lambda q: 0) + sorted([q for q in prof[4:]] + [(r*1.018, sav[0]), (r*1.018, sav[1])], key=lambda q: q[1])
    prof += [(r, h - .34), (r*.985, h - .22), (r*.93, h - .10), (r*.80, h - .02), (r*.55, h + .03), (r*.22, h + .045), (.001, h + .05)]
    V, F = forgas(prof, 40)
    def ls(P): y = P[:, 1]; b = np.zeros(len(P), bool); b = (y > sav[0]) & (y < sav[1]) if sav else b; return np.where(b[:, None], szin('#f6f6f2'), szin(c)), None, None
    if bordak: k = np.arctan2(V[:, 2], V[:, 0]); V[:, [0, 2]] *= (1 + .012*np.cos(k*bordak))[:, None]
    m.ad((V, F), c, 'tomlo', el=50, lapszin=ls)
    for y in ([sav[0], sav[1]] if sav else []) + [y0 + .36, h - .36]: m.ad(cso([(r*1.012*np.cos(a), y, r*1.012*np.sin(a)) for a in np.arange(40)*2*np.pi/40], .012, 4, zart=True), '#c9651a' if c == '#ee6a1c' else '#c99a12', 'gumi')
def szerelvenyek(m, r, h, c='#1c2126', sz=(.35, 1.9, 3.5, 5.0)):   # fogófülek, szelep, vontatószem
    for a in sz:
        ca, sa = np.cos(a), np.sin(a)
        for y in (.55, h - .62): m.ad(mozg(cso(gorbe([(0, -.10, 0), (.06, -.07, 0), (.075, 0, 0), (.06, .07, 0), (0, .10, 0)], 8), .018, 5), np.array([[ca, 0, -sa], [0, 1, 0], [sa, 0, ca]])), c, 'gumi', t=(r*1.0*ca, y, r*1.0*sa)); m.ad(mozg(tegla(.02, .30, .14, .01), np.array([[ca, 0, -sa], [0, 1, 0], [sa, 0, ca]])), c, 'gumi', t=(r*1.005*ca, y, r*1.005*sa))
    m.ad(cso([(.11*np.cos(a), h + .12 + .11*np.sin(a), 0) for a in np.arange(14)*2*np.pi/14], .022, 5, zart=True), '#aab2b9', 'fem'); m.ad(forgas([(.001, 0), (.05, 0), (.05, .06), (.001, .07)], 8), c, 'gumi', t=(r*.5, h - .02, .1))
def hengerre(vf, r, y, fok, dy=0):   # felirat ráhajlítása a hengerre
    V, F = vf; a = np.radians(fok) - V[:, 0]/r; return np.c_[r*np.cos(a), V[:, 1] + y, r*np.sin(a)], F
def bojak():
    ki = []; m = Modell('boja1'); felfujt(m, .86, 2.75, '#ee6a1c', (1.02, 1.62)); szerelvenyek(m, .86, 2.75); ki.append(m.kesz(sugar=64))
    m = Modell('boja3'); felfujt(m, .84, 2.55, '#f2b51d'); szerelvenyek(m, .84, 2.55, sz=(.12, 2.95, 3.35, 6.1)); vf = betu('3', 1.15, BOLD, 5)
    for a in (90, 270): V, F = hengerre(vf, .872, .72, a); m.ad((V, F), '#171b20', 'fenyes', ao=False, el=70)
    ki.append(m.kesz(sugar=64))
    m = Modell('boja2'); sav = [(0, .55), (.55, 1.2), (1.2, 1.85), (1.85, 2.5), (2.5, 3.0)]; cs = ['#d42a2c', '#f6f6f2', '#d42a2c', '#f6f6f2', '#d42a2c']; r = lambda y: .98*(1 - np.clip(y, 0, 3.2)/3.2)**.86 + .05
    for (a, b), c in zip(sav, cs): V, F = forgas([(r(y), y) for y in np.linspace(a, b, 6)], 36); m.ad((V, F), c, 'tomlo', el=50)
    V, F = forgas([(.001, -.4), (.7, -.4), (.98, -.18), (r(0), 0)], 36); m.ad((V, F), '#a81f24', 'tomlo', el=50); m.ad(cso([(1.03*np.cos(a), .02, 1.03*np.sin(a)) for a in np.arange(36)*2*np.pi/36], .06, 6, zart=True), '#1c2126', 'gumi')
    m.ad(forgas([(r(3.0), 3.0), (.07, 3.12), (.001, 3.14)], 16), '#d42a2c', 'tomlo'); m.ad(cso([(0, 3.05, 0), (0, 4.35, 0)], .028, 6), '#e9eef2', 'fem', ao=False); m.ad(gomb(.05, 8, 6), '#e8b23a', 'fem', t=(0, 4.37, 0), ao=False)
    for a in (.6, 2.7, 4.8): ca, sa = np.cos(a), np.sin(a); m.ad(mozg(cso(gorbe([(0, -.10, 0), (.08, 0, 0), (0, .10, 0)], 6), .018, 5), np.array([[ca, 0, -sa], [0, 1, 0], [sa, 0, ca]])), '#1c2126', 'gumi', t=(r(.4)*ca, .4, r(.4)*sa))
    m.pont('zaszlo', 0, 4.1, 0); ki.append(m.kesz(sugar=64)); return ki
if __name__ == '__main__':
    for m in bojak(): print(m.info())
