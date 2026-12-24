# A Zephyr (Raptor 27) a jóváhagyott 10. képsor szerint: krém test, sötétkék csíkok, tíkfa fedélzet, kabin hosszú sötét ablakokkal, ezüst árboc, külmotor, létra, kormányrúd. És a zászlók.
from hajo import *
KR, KEK, TIK, EZ, BORDO = '#f4ecd9', '#1b2c52', '#b9824c', '#cdd4da', '#7a1f2e'
TZ = dict(x0=-4.05, x1=4.4, B=1.44, Bt=1.12, csucs=.42, yt=.96, ym=.93, yo=1.22, mer=.36, tele=2.25, viz=.88)
def zephyr():
    m = Modell('zephyr'); T = Test(**TZ); H = T.felulet(34, .16)
    def testszin(P):
        yd = T.yd(T.t(P[:, 0])); y = P[:, 1]; csik = (y < yd - .11) & (y > yd - .29); viz = (y < .125) & (y > .02); al = y <= .02
        C = np.where((csik | viz)[:, None], szin(KEK), np.where(al[:, None], szin('#23304c'), szin(KR))); return C, np.where(al, ANYAG['matt'], ANYAG['fenyes']), None
    V, F = racs(H); m.ad((V, [q[::-1] for q in F]), KR, tukor=True, el=50, lapszin=testszin); r = H[0]
    m.ad(lap([tuple(q) for q in r] + [tuple(q*A(1, 1, -1)) for q in r[::-1][1:]], 0, (-1, 0, 0)), KR, 'fenyes')
    fk = lambda y: -.13*(y - .3) + T.x0
    # szögletes csík a fedélzet alatt a taton is
    m.ad(lap([(fk(.84) - .008, .84, -1.0), (fk(.84) - .008, .84, 1.0), (fk(.70) - .008, .70, .99), (fk(.70) - .008, .70, -.99)], 0, (-1, 0, 0)), KEK, 'fenyes')
    for z in (.18, .52): m.ad(cso([(T.x0 - .10, 1.42, z), (T.x0 - .09, .10, z)], .017, 5), '#e2e8ed', 'fem', ao=False)
    for y in (.2, .42, .64, .86): m.ad(tegla(.05, .03, .36, .01), '#e2e8ed', 'fem', t=(T.x0 - .10, y, .35), ao=False)
    f = fedelzet(m, T, -3.95, -1.0, .72, .46, KR, teak=TIK, szel='#efe7d4', n=26, dom=.05)
    m.ad(cso(np.r_[[(x, float(T.yd(T.t(x))) + .025, float(T.b(T.t(x))) - .012) for x in np.linspace(T.x0 + .05, T.x1 - .02, 40)]], .026, 5), '#9a6a3a', 'fa', tukor=True)
    # kabin: fehér, tíkfa kapaszkodókkal, hosszú sötét ablak
    kabin(m, T, f, -1.0, 2.35, .92, .42, .50, .24, '#f7f3ea', [(.08, .50), (.55, .74)])
    for z in (.5, -.5): m.ad(cso(gorbe([(-.7, f(-.7, 0) + .54, z), (-.6, f(-.6, 0) + .60, z), (.5, f(.5, 0) + .56, z*.86), (1.3, f(1.3, 0) + .47, z*.66), (1.4, f(1.4, 0) + .40, z*.64)], 14), .02, 5), TIK, 'fa')
    m.ad(tegla(.05, .62, .6, .02), '#6d4526', 'fa', t=(-1.02, .86, 0)); m.ad(tegla(.03, .40, .46, .01), '#1a1512', 'uveg', t=(-1.05, .92, 0))   # fa lejáró
    m.ad(tegla(.85, .05, .70, .02), '#8a5a31', 'fa', t=(-.52, f(-.5, 0) + .555, 0)); m.ad(tegla(.42, .045, .42, .02), '#16202c', 'uveg', t=(1.35, f(1.35, 0) + .44, 0)); m.ad(tegla(.42, .05, .42, .02), '#16202c', 'uveg', t=(2.95, f(2.95, 0) + .02, 0)); m.ad(tegla(.5, .03, .5, .015), TIK, 'fa', t=(2.95, f(2.95, 0) + .01, 0))
    # kokpit: tíkfa ülőpadok, háttámla, csörlők, kötelek
    m.ad(tegla(2.7, .05, .34, .015), TIK, 'fa', t=(-2.4, .80, .56), tukor=True); m.ad(tegla(2.7, .32, .3, .02), '#efe7d4', 'fenyes', t=(-2.4, .63, .56), tukor=True); m.ad(tegla(.4, .05, 1.4, .015), TIK, 'fa', t=(-3.72, .82, 0))
    for x, z in ((-2.0, .98), (-1.2, .98)):
        for q in (1, -1): csorlo(m, x, f(x, z) - .01, z*q, .85)
    for k, (c, z) in enumerate((('#c62832', .30), ('#e8edf2', .22), ('#1f5fa8', -.3))): m.ad(cso(gorbe([(-1.0, f(-1, 0) + .46, z), (-.2, f(-.2, 0) + .53, z*.95), (.7, f(.7, 0) + .44, z*.4)], 8), .015, 4), c, 'szovet')
    for k in range(3): m.ad(cso([(-1.12, .80 + .12*np.cos(a), .52 + (.09 + .012*k)*np.sin(a)) for a in np.arange(14)*2*np.pi/14], .013, 4, zart=True), '#c62832', 'szovet', t=(-.02*k, 0, 0))
    m.ad(tegla(.07, .05, 1.3, .02), '#2a3036', 'fem', t=(-2.75, .50, 0))
    # külmotor a taton (bal oldalt)
    z = -.52; x = T.x0 - .22; m.ad(tegla(.16, .26, .24, .03), '#30363d', 'fem', t=(x + .10, .70, z)); m.ad(mozg(tegla(.44, .34, .30, .10, 3), forg((0, 0, 1), 6)), '#121a2a', 'fenyes', t=(x - .06, 1.06, z)); m.ad(tegla(.40, .05, .305, .02), '#c62832', 'fenyes', t=(x - .06, .945, z)); m.ad(tegla(.2, .78, .15, .05), '#1a2333', 'fenyes', t=(x - .04, .50, z)); m.ad(tegla(.34, .03, .22, .01), '#1a2333', 'fem', t=(x - .05, .14, z)); m.ad(cso([(x + .1, 1.0, z + .05), (x + .55, 1.12, z + .1)], .02, 5), '#20262c', 'gumi')
    # kormányrúd (mozgó rész) és kormánylapát
    R = m.resz('rud', (T.x0 + .22, 1.0, 0)); m.ad(cso(gorbe([(0, 0, 0), (.45, .05, 0), (1.0, .10, 0), (1.35, .13, 0)], 10), [.035, .034, .034, .033, .032, .031, .030, .029, .028, .027][:10] if False else .028, 6), '#a06a36', 'fa', resz=R, t=(T.x0 + .22, 1.0, 0)); m.ad(tegla(.2, .14, .09, .02), EZ, 'fem', resz=R, t=(T.x0 + .22, 1.0, 0))
    # korlát, orr- és farkosár, zászlórúd
    orrkosar(m, T, 3.25, .58, c='#dfe5ea'); farkosar(m, T, -3.25, .58, nyit=.62); t0, t1 = T.t(-3.25), T.t(3.25)
    korlat(m, T, (-1.9, -.6, .7, 2.0), h=.58, veg=((-3.25, float(T.yd(t0)) + .58, float(T.b(t0)) - .06), (3.25, float(T.yd(t1)) + .58, float(T.b(t1)) - .05)))
    m.ad(cso([(T.x0 + .12, .95, .78), (T.x0 - .32, 2.05, .86)], .018, 6), '#e9eef2', 'fem', ao=False); m.ad(gomb(.035, 8, 6), '#e8b23a', 'fem', t=(T.x0 - .325, 2.07, .86), ao=False)
    # árboc (ezüst), kötélzet
    xa = .72; ym0, ymt = f(xa, 0) + .44, 11.5; tip = arboc(m, xa, ym0, ymt, .085, EZ, 'fem', szal=((.5, .82),), hat=.12); w = (xa - .22, float(T.yd(T.t(xa - .22))) + .02, float(T.b(T.t(xa - .22))) - .1); hd = (xa - .04, 10.35, 0)
    m.huzal([w, tip[0], hd], '#eef2f5', .75, tukor=True); m.huzal([w, (xa - .05, tip[0][1] - .1, 0)], '#eef2f5', .55, tukor=True); m.huzal([(T.x0 + .1, 1.0, .82), (T.x0 + 1.5, 3.4, 0)], '#eef2f5', .75, tukor=True); m.huzal([(T.x0 + 1.5, 3.4, 0), (xa - .1, ymt, 0)], '#eef2f5', .8)
    m.ad(forgas([(.001, 0), (.15, 0), (.14, .05), (.001, .06)], 12), '#8d97a0', 'fem', t=(xa, ym0 - .02, 0)); m.ad(tegla(.26, .09, .14, .02), '#8d97a0', 'fem', t=(T.x1 - .05, 1.25, 0)); m.ad(cso([(T.x1 - .05, 1.27, 0), (T.x1 + .18, 1.24, 0), (T.x1 + .24, 1.06, 0)], .03, 6), '#aab2b9', 'fem', ao=False)
    tokesuly(m, .3, -1.7, 1.15); kormanylap(m, T.x0 + .18, .25, -1.25, .36, KR)
    m.pont('nyak', xa - .13, 2.36, 0).pont('fej', xa - .06, 11.35, 0).pont('zaszlo', T.x0 - .31, 2.02, .86).pont('rudveg', T.x0 + 1.55, 1.13, 0)
    return m.kesz(sugar=80, tav=2.2)
def matricafelulet(T, x0, x1, y0, y1, nx=10, ny=4, ki=.014):   # a logó helye a hajótest két oldalán: hely + normál + uv
    P = []
    for old in (1, -1):
        G = [[None]*(ny + 1) for _ in range(nx + 1)]
        for i in range(nx + 1):
            for j in range(ny + 1):
                u, v = i/nx, j/ny; x = x0 + (x1 - x0)*(u if old == 1 else 1 - u); y = y0 + (y1 - y0)*v; y2 = y + (x - (x0 + x1)/2)*.03; z = float(T.pont(T.t(x - .16*(y2 - .3)*float(sima(.72, 1, T.t(x)))), y2)); G[i][j] = (x, y2, (z + ki)*old, u, v)
        G = np.array(G); dx = np.gradient(G[..., :3], axis=0); dy = np.gradient(G[..., :3], axis=1); n = norm(np.cross(dx, dy)); n = n*np.sign(n[..., 2:3])*old
        for i in range(nx):
            for j in range(ny):
                for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j), (i + 1, j + 1), (i, j + 1)): P.append([*G[a, b, :3], *n[a, b], *G[a, b, 3:]])
    return np.array(P, np.float32)
def zaszlo(nev, savok, w=.72, h=.46, rud=0.0, rudszin='#e9eef2'):   # lobogó zászló: a rúdtól +x felé; savok: [(arány, szín)] fentről lefelé
    m = Modell(nev); n = 12; y = h/2
    for a, c in savok:
        P = [[(w*i/n, y - h*a*j, 0) for j in (0, 1)] for i in range(n + 1)]; V, F = racs(P); m.ad((V, F), c, 'vaszon', hajl=lambda V: np.clip(V[:, 0]/w, 0, 1)**.8, ao=False, el=80); y -= h*a
    if rud: m.ad(cso([(0, -rud, 0), (0, h/2 + .06, 0)], .02, 5), rudszin, 'fem', ao=False)
    return m.kesz(sugar=0)
def zaszlok(): return [zaszlo('zaszloHU', [(1/3, '#cd2a3e'), (1/3, '#f7f7f5'), (1/3, '#436f4d')]), zaszlo('zaszloP', [(1, '#d8262c')], .8, .5), zaszlo('zaszloO', [(1, '#ff7a14')], 1.5, 1.0)]
if __name__ == '__main__':
    m = zephyr(); print(m.info())
