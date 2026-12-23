# A versenyhajó (10 m-es, a jóváhagyott képsor HUN-527 hajója nyomán): test, fedélzet, kabintető, kokpit, kormánykerék, korlát, árboc, kötélzet.
from alap import *
FEHER, SOTET, KREM, SZURKE = '#f3f5f6', '#14213a', '#f1ead9', '#c9ced3'
def sima(a, b, x): t = np.clip((np.asarray(x, float) - a)/(b - a), 0, 1); return t*t*(3 - 2*t)
class Test:   # hajótest-alak: t 0 = tat, 1 = orr
    def __init__(s, x0=-4.9, x1=5.1, B=1.62, Bt=1.34, csucs=.42, yt=.98, ym=.97, yo=1.24, mer=.42, tele=2.15, viz=.9):
        s.x0, s.x1, s.B, s.Bt, s.cs, s.yt, s.ym, s.yo, s.mer, s.tele, s.viz = x0, x1, B, Bt, csucs, yt, ym, yo, mer, tele, viz
    def x(s, t): return s.x0 + (s.x1 - s.x0)*t
    def t(s, x): return (x - s.x0)/(s.x1 - s.x0)
    def b(s, t):   # fél-szélesség a fedélzeten
        t = np.asarray(t, float); h = s.Bt + (s.B - s.Bt)*np.sin(np.clip(t/s.cs, 0, 1)*np.pi/2); e = s.B*(1 - np.clip((t - s.cs)/(1 - s.cs), 0, 1)**s.tele); return np.where(t < s.cs, h, np.maximum(e, .035))
    def yd(s, t): t = np.asarray(t, float); return s.ym + (s.yt - s.ym)*(1 - np.clip(t/.4, 0, 1))**2 + (s.yo - s.ym)*np.clip((t - .35)/.65, 0, 1)**1.8
    def yk(s, t): t = np.asarray(t, float); return -s.mer*np.clip(np.sin(np.clip((t + .04)/1.04, 0, 1)**.85*np.pi), 0, 1)**.75 + .02*(1 - t) - .16*sima(.8, 1, t)
    def bw(s, t): return s.b(t)*(s.viz - .34*sima(.55, 1, t))
    def pont(s, t, y):   # a test felületének z-je adott magasságban
        yd = s.yd(t); bw, bd = s.bw(t), s.b(t); yk = s.yk(t)
        return np.where(y >= 0, bw + (bd - bw)*np.clip(y/yd, 0, 1)**.85, bw*np.clip(1 - (np.minimum(y, 0)/np.minimum(yk, -1e-3))**2.2, 0, 1)**.5)
    def felulet(s, n=34, orrdol=.10):   # rács a tattól az orrig; sorok a fedélzettől a gerincig
        T = 1 - (1 - np.linspace(0, 1, n))**1.25; R = []
        for t in T:
            yd, yk = float(s.yd(t)), float(s.yk(t)); ys = [yd, yd - .07, yd - .11, yd - .29, yd - .33, yd*.45, .13, .03, -.05] + [yk*k for k in (.35, .65, .86, .96, 1)]
            R.append([(s.x(t) + orrdol*(y - .3)*sima(.72, 1, t) - .13*(y - .3)*(1 - sima(0, .12, t)), y, float(s.pont(t, y))) for y in ys])
        return np.asarray(R)
def kerek_szalag(pts, r, **k): return cso(gorbe(pts, 40), r, **k)
def csorlo(m, x, y, z, s=1.0):
    m.ad(forgas([(.001, 0), (.105, 0), (.1, .03), (.07, .05), (.062, .13), (.08, .15), (.078, .17), (.001, .175)], 12), '#8d97a0', 'fem', t=(x, y, z), m=np.eye(3)*s)
def korlat(m, T, xs, h=.6, be=.06, r=.02, c='#dfe5ea', veg=None, dupla=True):
    P = []
    for x in xs:
        t = T.t(x); z = float(T.b(t)) - be; y = float(T.yd(t)); m.ad(cso([(x, y - .02, z), (x, y + h, z + .015)], r, 5), c, 'fem', tukor=True, ao=False); m.huzal([(x, y, z), (x, y + h, z)], c, .5, tukor=True); P.append((x, y + h, z + .015))
    if veg is not None: P = [veg[0]] + P + [veg[1]]
    m.huzal(P, c, .75, tukor=True)
    if dupla: m.huzal([(p[0], p[1] - h*.48, p[2]) for p in P], c, .55, tukor=True)
def orrkosar(m, T, x0, h=.62, r=.022, c='#dfe5ea'):
    t0 = T.t(x0); z0 = float(T.b(t0)) - .05; y0 = float(T.yd(t0)); xo = T.x1 + .1; yo = T.yo + h + .02; ut = gorbe([(x0, y0 + h, z0), (x0 + .55*(xo - x0), (y0 + h + yo)/2, z0*.62), (xo - .02, yo, .14), (xo + .05, yo + .01, 0), (xo - .02, yo, -.14), (x0 + .55*(xo - x0), (y0 + h + yo)/2, -z0*.62), (x0, y0 + h, -z0)], 36)
    m.ad(cso(ut, r, 6), c, 'fem', ao=False); m.huzal(ut, c, .6); x1 = x0 + .62*(xo - x0); z1 = float(T.b(T.t(x1))) - .03
    for x, z in ((x0, z0), (x1, z1)): m.ad(cso([(x, float(T.yd(T.t(x))), z), (x + .04, float(T.yd(T.t(x))) + h, z)], r, 5), c, 'fem', tukor=True, ao=False)
    m.huzal([(x0, y0 + h*.5, z0), (x1, y0 + h*.52, z1), (xo - .2, T.yo + h*.45, .06)], c, .45, tukor=True)
def farkosar(m, T, x1, h=.62, nyit=.45, r=.022, c='#dfe5ea'):
    x0 = T.x0 + .12; z0 = float(T.b(0)) - .08; y0 = float(T.yd(0)); z1 = float(T.b(T.t(x1))) - .06; y1 = float(T.yd(T.t(x1)))
    ut = gorbe([(x1, y1 + h, z1), (x0 + .25, y0 + h, z0), (x0, y0 + h, z0 - .18), (x0 - .02, y0 + h, nyit)], 20); m.ad(cso(ut, r, 6), c, 'fem', tukor=True, ao=False); m.huzal(ut, c, .6, tukor=True); m.huzal(ut - A(0, h*.48, 0), c, .45, tukor=True)
    for x, z, y in ((x1, z1, y1), (x0 + .12, z0, y0), (x0 - .02, nyit, y0)): m.ad(cso([(x, y, z), (x, y + h, z)], r, 5), c, 'fem', tukor=True, ao=False)
def fedelzet(m, T, xk0, xk1, zk, yfen, c, anyag='matt', szel='#ffffff', n=30, dom=.05, teak=None):   # fedélzet kokpit-kivágással, kokpitfal, kokpitfenék
    X = np.unique(np.r_[np.linspace(T.x0 + .06, xk0, 3), np.linspace(xk0, xk1, 12), np.linspace(xk1, T.x1 - .02, n)]); R = []
    def f(x, z): t = T.t(x); b = float(T.b(t)); return float(T.yd(t)) + dom*(1 - (z/b)**2)
    K = []
    for x in X:
        b = float(T.b(T.t(x))) - .012; be = zk if xk0 - 1e-6 <= x <= xk1 + 1e-6 else 0.0; be = min(be, b*.9); K.append([(x, f(x, z), z) for z in be + (b - be)*np.array([0, .3, .62, .88, .94, 1])])
    K = np.asarray(K); i0 = int(np.argmin(abs(X - xk0))); i1 = int(np.argmin(abs(X - xk1)))
    sz, aa = szin(c), szin(szel)
    def ls(P): z = P[:, 2]; b = T.b(T.t(P[:, 0])); s2 = abs(z) > b*.9; return np.where(s2[:, None], aa, szin(teak) if teak else sz), np.where(s2, ANYAG['fenyes'], ANYAG['fa'] if teak else ANYAG[anyag]), None
    for a, b_ in ((0, i0 + 1), (i0, i1 + 1), (i1, len(X))):
        if b_ - a > 1:
            Q = K[a:b_].copy()
            if a == i1: Q[0] = [(X[i1], f(X[i1], z), z) for z in (float(T.b(T.t(X[i1]))) - .012)*np.array([0, .3, .62, .88, .94, 1])]
            if b_ == i0 + 1: Q[-1] = [(X[i0], f(X[i0], z), z) for z in (float(T.b(T.t(X[i0]))) - .012)*np.array([0, .3, .62, .88, .94, 1])]
            V, F = racs(Q); m.ad((V, [q[::-1] for q in F]), c, anyag, tukor=True, el=30, lapszin=ls)
    # kokpitfal és fenék
    y1 = np.array([f(x, zk) for x in X[i0:i1+1]]); W = [[(x, y, zk), (x, y*.5 + yfen*.5, zk - .01), (x, yfen, zk - .03)] for x, y in zip(X[i0:i1+1], y1)]; V, F = racs(W); m.ad((V, [q[::-1] for q in F]), '#eceff1', 'fenyes', tukor=True)
    m.ad(lap([(xk0, yfen, -zk + .03), (xk1, yfen, -zk + .03), (xk1, yfen, zk - .03), (xk0, yfen, zk - .03)], 0), teak or '#d9dde0', 'fa' if teak else 'matt')
    m.ad(lap([(xk1, yfen, -zk + .03), (xk1, yfen, zk - .03), (xk1, y1[-1], zk), (xk1, y1[-1], -zk)], 0, (-1, 0, 0)), '#e7eaec', 'fenyes')
    return f
def kabin(m, T, f, x0, x1, z0, z1, h0, h1, c, ablak, teto=None):   # kabintető: x0 hátul, x1 elöl
    n = 16; R = []
    for i in range(n + 1):
        u = i/n; x = x0 + (x1 - x0)*u; w = z0 + (z1 - z0)*u**1.35; h = h0 + (h1 - h0)*u**1.2; w *= 1 - .45*sima(.86, 1, u)**1.5; h *= 1 - .92*sima(.82, 1, u)**1.3; yb = f(x, w) - .02
        R.append([(x, yb, w + .07), (x, yb + h*.45, w + .035), (x, yb + h*.82, w - .01), (x, yb + h*.97, w - .07), (x, yb + h*1.03, w*.6), (x, yb + h*1.05, 0)])
    V, F = racs(R); cf, ca = szin(c), szin(teto or c)
    m.ad((V, F), c, 'fenyes', tukor=True, el=50); R = np.asarray(R)
    he = [tuple(q) for q in R[0]] + [tuple(q*A(1, 1, -1)) for q in R[0][::-1][1:]]; m.ad(lap(he, 0, (-1, 0, 0)), c, 'fenyes')
    for a, b in ablak:   # sötét oldalablakok a kabin oldalán
        I = np.linspace(a, b, 15); P = []
        for u in I:
            i = u*n; k = min(int(i), n - 1); q = i - k; r = R[k]*(1 - q) + R[k+1]*q; e = np.sin(np.clip((u - a)/(b - a), 0, 1)*np.pi)**.22; mid = (r[0]*.42 + r[2]*.58); fel = r[2] - mid; al = r[0]*.72 + r[1]*.28 - mid; P.append([mid + fel*e*.95 + A(0, 0, .012), mid + al*e*.8 + A(0, 0, .012)])
        V, F = racs(P); m.ad((V, F), '#0d1722', 'uveg', tukor=True, el=70)
    return R
def arboc(m, x, y0, y1, r=.09, c='#1b2026', anyag='karbon', szal=((.38, .98), (.68, .74)), hat=.16):
    H = y1 - y0; m.ad(nagyit(cso([(0, y0, 0), (0, y0 + H*.6, 0), (0, y1, 0)], [r, r*.95, r*.55], 10), (1.35, 1, .85)), c, anyag, t=(x, 0, 0), ao=False); tip = []
    for v, L in szal:
        y = y0 + H*v; m.ad(cso([(x, y, 0), (x - hat, y + .05, L)], [.045, .022], 6), c, anyag, tukor=True, ao=False); tip.append((x - hat, y + .05, L))
    m.ad(tegla(.3, .05, .06), c, anyag, t=(x - .02, y1 + .02, 0), ao=False); m.huzal([(x - .1, y1, 0), (x - .1, y1 + .55, 0)], '#e8edf2', .8); m.huzal([(x + .02, y1 + .04, 0), (x + .02, y1 + .26, 0)], '#20262c', .8); m.ad(lap([(x + .2, y1 + .27, -.005), (x + .02, y1 + .31, -.005), (x - .22, y1 + .34, -.005), (x - .22, y1 + .2, -.005), (x + .02, y1 + .23, -.005)], .01, (0, 0, 1)), '#d8262c', 'matt', ao=False)
    return tip
def kerek(m, x, y, z, r=.55, dol=8):   # kormánykerék (forgó rész), állvánnyal
    R = m.resz('kerek', (x, y, z)); M = forg((0, 0, 1), dol)
    m.ad(mozg(cso([(0, r*np.cos(a), r*np.sin(a)) for a in np.arange(40)*2*np.pi/40], .024, 7, zart=True), M), '#15191d', 'gumi', resz=R, t=(x, y, z))
    for k in range(5): a = k*2*np.pi/5; m.ad(mozg(cso([(0, 0, 0), (0, r*np.cos(a), r*np.sin(a))], .014, 5), M), '#cfd6dc', 'fem', resz=R, t=(x, y, z))
    m.ad(mozg(forgas([(.001, -.05), (.07, -.05), (.07, .05), (.001, .05)], 10, 'x'), M), '#cfd6dc', 'fem', resz=R, t=(x, y, z)); return R
def tokesuly(m, x=.35, mely=-2.15, L=1.2, c='#2a3238'):
    P = []
    for v in np.linspace(0, 1, 5):
        l = L*(1 - .35*v); y = -.25 + (mely + .25)*v; P.append([(x - .25*v + l*.5*np.cos(a), y, .07*(1 - .3*v)*np.sin(a)*(1 + .4*np.cos(a))) for a in np.arange(12)*2*np.pi/12])
    V, F = racs(P, zart_v=True); m.ad(kifele(V, F), c, 'matt', ao=False); m.ad(nagyit(gomb(1, 12, 8), (1.05, .17, .17)), c, 'matt', t=(x - .2, mely, 0), ao=False)
def kormanylap(m, x, y0, y1, L=.42, c='#f0f2f3'):
    P = [[(x - .1*v + L*(1 - .3*v)*.5*np.cos(a), y0 + (y1 - y0)*v, .045*np.sin(a)) for a in np.arange(10)*2*np.pi/10] for v in np.linspace(0, 1, 4)]; V, F = racs(P, zart_v=True); m.ad(kifele(V, F), c, 'fenyes', ao=False)
def betu(szoveg, h, font=None, ritkit=3):   # felirat valódi betűformából: sík háló (x jobbra, y fel), h magas
    import bpy
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = szoveg; cu.size = 1; cu.resolution_u = ritkit; cu.fill_mode = 'FRONT'
    if font: cu.font = bpy.data.fonts.load(font, check_existing=True)
    ob = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(ob); dg = bpy.context.evaluated_depsgraph_get(); me = ob.evaluated_get(dg).to_mesh(); V = np.array([v.co[:] for v in me.vertices]); F = [tuple(p.vertices) for p in me.polygons]; bpy.data.objects.remove(ob)
    n = sum(np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]])[2] for f in F)
    if n < 0: F = [f[::-1] for f in F]
    V = V[:, :3]*1.0; lo, hi = V.min(0), V.max(0); s = h/(hi[1] - lo[1]); V = (V - A((lo[0] + hi[0])/2, lo[1], 0))*s; return V, F
def oldalra(m, T, vf, x, y, c, anyag='fenyes', tint=0, ki=.012, dolt=0.0, lejt=0.0):   # felirat rásimítása a hajó két oldalára (mindkettőn olvashatóan)
    V, F = vf; V = np.asarray(V, float).copy(); V[:, 0] += V[:, 1]*dolt
    for old in (1, -1):
        X = x + V[:, 0]*old; Y = y + V[:, 1] + V[:, 0]*old*lejt; Z = np.array([float(T.pont(T.t(a), b)) for a, b in zip(X, Y)]) + ki; W = np.c_[X, Y, Z*old]; m.ad((W, F if old == 1 else F), c, anyag, tint=tint, ao=False, el=60)
def versenyhajo():
    m = Modell('hajo'); T = Test(); H = T.felulet()
    def testszin(P):
        yd = T.yd(T.t(P[:, 0])); y = P[:, 1]; csik = (y < yd - .11) & (y > yd - .29); viz = (y < .125) & (y > .02); al = y <= .02
        C = np.where(csik[:, None] | viz[:, None], szin('#ffffff'), np.where(al[:, None], szin('#232d38'), szin('#ffffff'))); return C, np.where(al, ANYAG['matt'], ANYAG['fenyes']), np.where(csik | viz, 2, np.where(al, 0, 1))
    V, F = racs(H); m.ad((V, [q[::-1] for q in F]), FEHER, tukor=True, el=50, lapszin=testszin)
    # tatlemez: két oldalsó mező, középen nyitott lejárat létrával
    r = H[0]; zn = .55; jobb = [q for q in r if q[2] > zn]; ye = [q for q in r]
    fk = lambda y: -.13*(y - .3) + T.x0
    m.ad(lap([tuple(q) for q in r] + [tuple(q*A(1, 1, -1)) for q in r[::-1][1:]], 0, (-1, 0, 0)), '#ffffff', 'fenyes', tint=1)
    m.ad(lap([(fk(.95) - .015, .97, -zn), (fk(.95) - .015, .97, zn), (fk(.5) - .015, .5, zn - .04), (fk(.5) - .015, .5, -zn + .04)], 0, (-1, 0, 0)), '#aeb6bc', 'matt')
    for z in (-.16, .16): m.ad(cso([(T.x0 - .06, .93, z), (T.x0 - .05, .12, z)], .016, 5), '#dfe5ea', 'fem', ao=False)
    for y in (.25, .45, .65, .85): m.ad(cso([(T.x0 - .055, y, -.16), (T.x0 - .055, y, .16)], .014, 5), '#dfe5ea', 'fem', ao=False)
    f = fedelzet(m, T, -4.8, -1.35, .92, .46, '#e9ecee')
    m.ad(cso(np.r_[[(x, float(T.yd(T.t(x))) + .02, float(T.b(T.t(x))) - .01) for x in np.linspace(T.x0 + .05, T.x1 - .02, 40)]], .02, 5), '#c4cad0', 'fem', tukor=True)
    R = kabin(m, T, f, -1.35, 2.75, 1.02, .5, .46, .25, FEHER, [(.1, .3), (.34, .52), (.56, .72)])
    m.ad(tegla(.05, .5, .62, .02), '#121a22', 'uveg', t=(-1.37, .93, 0)); m.ad(tegla(.72, .05, .7, .02), '#dfe4e8', 'fenyes', t=(-.95, f(-.95, 0) + .5, 0))   # lejáró, tolótető
    for x, s in ((1.7, .46), (3.35, .5)): m.ad(tegla(s, .05, s, .02), '#141d27', 'uveg', t=(x, f(x, 0) + (.36 if x < 2.7 else .03), 0)); m.ad(tegla(s + .07, .03, s + .07, .015), '#cdd3d8', 'fem', t=(x, f(x, 0) + (.35 if x < 2.7 else .015), 0))
    # csúszásgátló mezők az oldalfedélzeten és az orron
    for x0, x1 in ((-1.1, .9), (1.1, 2.7)):
        P = [[(x, f(x, z) + .006, z) for z in np.linspace(1.18 if x < 1 else 1.0, float(T.b(T.t(x))) - .2, 3)] for x in np.linspace(x0, x1, 6)]; V, F = racs(P); m.ad((V, [q[::-1] for q in F]), '#cdd4da', 'matt', tukor=True)
    # kokpit: ülőpadok, kormányállvány, kerék, sínek, csörlők, kötelek
    m.ad(tegla(2.0, .28, .3, .05, 3), '#f1f3f4', 'fenyes', t=(-2.45, .6, .74), tukor=True)
    m.ad(tegla(.2, .62, .3, .07, 3), '#f1f3f4', 'fenyes', t=(-3.35, .76, 0)); m.ad(nagyit(gomb(.1, 12, 8), (1, .7, 1)), '#10161c', 'uveg', t=(-3.3, 1.1, 0)); kerek(m, -3.52, 1.0, 0, .62)
    m.ad(tegla(.08, .05, 1.75, .02), '#2a3036', 'fem', t=(-2.95, .52, 0)); m.ad(tegla(.12, .07, .12, .02), '#c62828', 'fenyes', t=(-2.95, .57, .1))
    for x, z in ((-2.5, 1.08), (-1.65, 1.1)):
        for q in (1, -1): csorlo(m, x, f(x, z) - .01, z*q)
    for q in (1, -1): csorlo(m, -.95, f(-1, 0) + .44, .52*q, .9)
    for q in (1, -1): m.ad(cso([(-.35, f(0, 1.2) + .02, 1.22*q), (1.4, f(1.4, 1.05) + .02, 1.08*q)], .02, 5), '#3a4148', 'fem')
    for k, (c, z) in enumerate((('#d8262c', .24), ('#1f5fa8', .16), ('#e8edf2', .08), ('#e8a21b', -.1), ('#2e8b57', -.2))): m.ad(cso(gorbe([(-1.32, f(-1, 0) + .42, z), (-.6, f(-1, 0) + .47, z*.95), (.5, f(.5, 0) + .43, z*.55), (.98, f(1, 0) + .4, z*.3)], 10), .016, 4), c, 'szovet')
    for z, c in ((.62, '#d8262c'), (-.6, '#1f5fa8')):   # feltekert kötelek
        for k in range(3): m.ad(cso([(-1.45, .74 + .13*np.cos(a), z + (.1 + .012*k)*np.sin(a)) for a in np.arange(14)*2*np.pi/14], .014, 4, zart=True), c, 'szovet', t=(-.02*k, 0, 0))
    m.ad(forgas([(.001, 0), (.09, 0), (.1, .04), (.055, .08), (.055, .2), (.09, .24), (.001, .26)], 12), '#20262c', 'gumi', t=(4.78, T.yo + .03, 0))   # orrvitorla-dob
    m.ad(tegla(.3, .1, .16, .02), '#8d97a0', 'fem', t=(5.08, 1.27, 0))
    # korlátok, orr- és farkosár
    orrkosar(m, T, 3.75); farkosar(m, T, -3.9); t0, t1 = T.t(-3.9), T.t(3.75)
    korlat(m, T, (-2.6, -1.3, 0.0, 1.3, 2.55), veg=((-3.9, float(T.yd(t0)) + .62, float(T.b(t0)) - .06), (3.75, float(T.yd(t1)) + .62, float(T.b(t1)) - .05)))
    # árboc, kötélzet
    ym0, ymt = f(1.05, 0) + .34, 12.35; tip = arboc(m, 1.05, ym0, ymt); w = (.72, float(T.yd(T.t(.72))) + .02, float(T.b(T.t(.72))) - .1); hd = (1.0, 11.35, 0)
    m.huzal([w, tip[0], tip[1], hd], '#e4eaef', .75, tukor=True); m.huzal([w, (1.0, tip[0][1] - .1, 0)], '#e4eaef', .55, tukor=True); m.huzal([(T.x0 + .15, 1.0, 1.05), (T.x0 + 1.9, 3.6, 0)], '#e4eaef', .7, tukor=True); m.huzal([(T.x0 + 1.9, 3.6, 0), (.92, ymt, 0)], '#e4eaef', .75)
    m.ad(forgas([(.001, 0), (.16, 0), (.15, .05), (.001, .06)], 14), '#343b42', 'fem', t=(1.05, ym0 - .02, 0))
    for z in (.1, -.1): m.ad(tegla(.03, .2, .15, .01), '#0c1218', 'uveg', t=(.9, ym0 + .55 + (.24 if z < 0 else 0), 0))
    tokesuly(m); kormanylap(m, -4.15, -.1, -1.6)
    m.pont('nyak', .9, 2.85, 0).pont('fej', .98, 12.15, 0).pont('elo_al', 4.78, 1.55, 0).pont('elo_fel', 1.12, 11.3, 0).pont('kerek', -3.52, 1.0, 0).pont('sin', -2.95, .6, 0)
    return m.kesz(sugar=80, tav=2.6)
def bum(nev='bum', L=3.95, r=.075, c='#1b2026', anyag='karbon', zsak=None):   # bum: a nyaktól hátra (−x), az origóban forog
    m = Modell(nev); m.ad(nagyit(cso([(-.02, 0, 0), (-L*.6, 0, 0), (-L, .02, 0)], [r, r, r*.8], 10), (1, 1.25, .85)), c, anyag)
    m.ad(tegla(.12, .16, .1, .02), '#aab2b9', 'fem', t=(-.03, 0, 0)); m.ad(tegla(.1, .13, .09, .02), '#aab2b9', 'fem', t=(-L + .02, .01, 0)); m.ad(tegla(.07, .12, .1, .02), '#aab2b9', 'fem', t=(-L*.62, -.12, 0))
    if zsak:
        P = []
        for u in np.linspace(0, 1, 9):
            w = .17*(1 - .55*u); h = .42*(1 - .62*u); x = -.06 - (L - .35)*u; P.append([(x, .05, -w*.55), (x, .05 + h*.5, -w), (x, .05 + h, -w*.62), (x, .05 + h*.86, 0), (x, .05 + h, w*.62), (x, .05 + h*.5, w), (x, .05, w*.55)])
        V, F = racs(P, zart_v=True); m.ad(kifele(V, F + [tuple(range(7)), tuple(range(56, 63))[::-1]]), zsak, 'szovet', el=60)
    return m.kesz(sugar=64, tav=1.2)
def rud(nev='rud', L=3.7, c='#1b2026'):   # spinakkerrúd: az árboctól kifelé (+x)
    m = Modell(nev); m.ad(cso([(0, 0, 0), (.25, 0, 0), (L*.5, 0, 0), (L - .25, 0, 0), (L, 0, 0)], [.035, .055, .06, .055, .035], 8), c, 'karbon', ao=False); m.ad(tegla(.16, .1, .07, .02), '#aab2b9', 'fem', t=(.02, 0, 0), ao=False); m.ad(tegla(.16, .1, .07, .02), '#aab2b9', 'fem', t=(L, 0, 0), ao=False); return m.kesz(sugar=0)
if __name__ == '__main__':
    m = versenyhajo(); print(m.info()); c = Csomag(); c.ad(m); c.ad(bum()); c.ad(rud()); print(c.ir('/tmp/proba.bin')//1024, 'KB')
