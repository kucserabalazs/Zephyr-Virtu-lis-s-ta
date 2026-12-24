# Az óriáspolip a 6. képsor szerint: fej (szemekkel, mozgó szemhéjjal) és egy hajlékony csáp tapadókorongokkal (a hajlítást az árnyaló végzi).
from hajo import *
from alap import loft, gorbe
def zaj(P, f, mag=0):   # térbeli értékzaj -1..1
    P = np.asarray(P, float)*f + 100; I = np.floor(P).astype(np.int64); F = P - I; F = F*F*(3 - 2*F)
    def h(i, j, k): n = (i*374761393 + j*668265263 + k*2147483647 + mag*1274126177) & 0xffffffff; n = ((n ^ (n >> 13))*1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffff)/32767.5 - 1
    r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): r = r + h(I[:, 0] + a, I[:, 1] + b, I[:, 2] + c)*(F[:, 0] if a else 1 - F[:, 0])*(F[:, 1] if b else 1 - F[:, 1])*(F[:, 2] if c else 1 - F[:, 2])
    return r
ALAPSZ, VILAGOS, SOTETB = szin('#8e3430'), szin('#d59a86'), szin('#4a1719')
def borszin(P, hat=0.0):   # foltos, pettyes bőr
    a = zaj(P, 1.1, 3)*.5 + zaj(P, 2.6, 5)*.35; p = zaj(P, 7.0, 9); v = np.clip(.5 + a, 0, 1)[:, None]; C = SOTETB*(1 - v) + ALAPSZ*v*1.05 + 0; C = np.where((p > .42)[:, None], C*.55 + VILAGOS*.5, C); return np.clip(C + hat, 0, 1)
def fej():
    m = Modell('polipfej'); nu, nv = 66, 42; P = []
    for j in range(nv + 1):
        t = j/nv; s = []
        for i in range(nu):
            a = i*2*np.pi/nu; ph = np.pi*t; y = np.cos(ph); r = np.sin(ph)**.86; x = np.cos(a)*r; z = np.sin(a)*r; s.append((x*2.75 - .55*max(0, y)*1.0, y*3.25 + .55, z*2.55))
        P.append(s)
    P = np.array(P); Q = P.reshape(-1, 3); c = A(-.2, .5, 0); d = norm(Q - c); y = Q[:, 1]
    k = .16*zaj(Q, .75, 1) + .07*zaj(Q, 1.9, 2) + .035*zaj(Q, 4.5, 4)
    # homlokráncok, szemöldökívek, szemgödrök
    for sz in (1, -1):
        e = A(1.95, 1.18, 1.30*sz); r = np.linalg.norm(Q - e, axis=1); k = k - .34*np.exp(-(r/.62)**2) + .42*np.exp(-((np.linalg.norm((Q - (e + A(-.15, .78, -.05*sz)))*A(1, 1.7, .8), axis=1))/.62)**2) + .20*np.exp(-((np.linalg.norm((Q - (e + A(-.05, -.74, .05*sz)))*A(1, 1.8, .8), axis=1))/.6)**2)
    k = k + .05*np.sin(y*7)*np.exp(-((Q[:, 0] - 1.2)/1.2)**2)*(y > 1.9)*(y < 3.2); Q = Q + d*k[:, None]; V, F = racs(Q.reshape(nv + 1, nu, 3), zart_v=True); V, F = kifele(V, F); m.ad((V, F), lambda V: np.clip(szin('#7a3029') + .09*zaj(V, .8, 3)[:, None], 0, 1), 'nedves', el=80)
    # szemölcsök
    R = np.random.RandomState(4)
    for _ in range(230):
        i = R.randint(len(Q)); p = Q[i]
        if p[1] < .1 or (np.linalg.norm(p - A(1.95, 1.18, 1.3)) < .85) or (np.linalg.norm(p - A(1.95, 1.18, -1.3)) < .85): continue
        s = R.uniform(.04, .15)**1.0; m.ad(nagyit(gomb(s, 7, 4), (1, .8, 1)), VILAGOS*.45 + ALAPSZ*.55 if R.rand() < .5 else ALAPSZ*1.1, 'nedves', t=p - d[i]*s*.25, ao=False)
    # szemek
    for sz in (1, -1):
        e = A(1.93, 1.18, 1.30*sz); n = norm(A(.80, .10, .62*sz)); u = norm(np.cross(A(0, 1, 0), n)); v = np.cross(n, u); G, Fg = gomb(.56, 30, 20); from alap import vag
        ro = lambda q: np.hypot(q @ u, q @ v) + 9*((q @ n) < 0); f1 = lambda q: .44 - ro(q); f2 = lambda q: .37 - ro(q); f3 = lambda q: 1 - np.hypot((q @ u)/.088, (q @ v)/.31) - 9*((q @ n) < 0)
        def lk(Pp, e=e, f1=f1, f2=f2, f3=f3, u=u, v=v): q = Pp - e; an = np.arctan2(q @ v, q @ u); r = np.hypot(q @ u, q @ v); return np.where((f3(q) > 0)[:, None], szin('#080504'), np.where((f2(q) > 0)[:, None], np.clip(szin('#f2a60e') + (.13*np.cos(an*19) + .35*(.25 - r))[:, None]*A(1, .8, .2), 0, 1), np.where((f1(q) > 0)[:, None], szin('#4a1a08'), szin('#d8c7a2')))), None, None
        m.ad(vag((G, Fg), f1, f2, f3), '#f0a915', 'uveg', t=e, ao=False, el=80, lapszin=lk)
        # szemhéj: mozgó félgömb (forgatva záródik)
        R_ = m.resz('hej' + ('J' if sz > 0 else 'B'), e); H, Fh = forgas([(np.sin(np.pi*i/18)*.61, np.cos(np.pi*i/18)*.61) for i in range(10)], 26); B = np.stack([u, v, n], 1); M2 = np.stack([u, n*.0 + v, n], 1); m.ad((H @ np.array([u, v, n]), Fh), lambda V: szin('#74302a') + 0*V, 'nedves', resz=R_, t=e, el=80, ao=False); m.pontok['hejt' + ('J' if sz > 0 else 'B')] = [float(q) for q in u]
    return m.kesz(sugar=64, tav=2.0)
def csap():   # egységcsáp: x = helyzet a hossz mentén (0..1), (y, z) = keresztmetszeti eltolás a helyi sugár arányában; +y a tapadókorongos oldal
    m = Modell('csap'); ns, na = 64, 18; P = []
    for i in range(ns + 1):
        s = i/ns; s2 = []
        for j in range(na): a = j*2*np.pi/na; c, q = np.cos(a), np.sin(a); lapos = 1 - .16*np.clip(c, 0, 1)**2; r = 1 + .05*np.sin(s*90)*(c < .2) ; s2.append((s, c*lapos*r, q*1.02*r))
        P.append(s2)
    P = np.array(P); V, F = racs(P, zart_v=True); F = F + [tuple(range(na)), tuple(range(ns*na, (ns + 1)*na))[::-1]]
    def sz(V): X = np.c_[V[:, 0]*22, V[:, 1]*1.1, V[:, 2]*1.1]; C = np.clip(szin('#7a3029') + .08*zaj(X, .8, 3)[:, None], 0, 1); b = np.clip((V[:, 1] - .25)/.5, 0, 1)[:, None]; return C*(1 - b) + (szin('#d9a795')*.95 + .06*zaj(X, 3, 2)[:, None])*b
    # a lapirányt a nyújtatlan alakon állítjuk be: s 12-szeres hosszú
    W = V*A(12, 1, 1); W2, F = kifele(W, F); m.ad((W2, F), lambda Q: sz(Q/A(12, 1, 1)), 'nedves', el=80, ao=False); n = 30
    for k in range(n):
        s = .045 + .90*(k/(n - 1))**1.0; r = .30*(1 - .15*s)
        for z in (-.40, .40):
            K = forgas([(r*.98, .0), (r*1.0, .16), (r*.80, .24), (r*.55, .16), (r*.35, .04), (.001, .02)], 12); Q = K[0]; R_l = lambda s: 1.0; T = np.c_[Q[:, 0]*.92 + s*12, Q[:, 1] + .80, Q[:, 2] + z*1.0]; m.ad((T, K[1]), lambda V, c=(s*12, z): np.where((np.hypot(V[:, 0] - c[0], V[:, 2] - c[1]) < r*.62)[:, None], szin('#a8574c'), szin('#f0d3c2')), 'nedves', el=60, ao=False)
    m.kesz(sugar=0); return m
def mind(): return [fej(), csap()]
if __name__ == '__main__':
    c = Csomag()
    for m in mind(): c.ad(m); print(m.info(), m.P.min(0), m.P.max(0))
    print(c.ir('/tmp/mvp/pb.bin')//1024, 'KB')
