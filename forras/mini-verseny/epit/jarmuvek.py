# Járművek a jóváhagyott képsorok (05–09) szerint. 1. rész: mentőhelikopter, kajakok, rendőrhajó, gumicsónak, kisebb tárgyak.
from hajo import *
from alap import loft, kivag, kapaszkodo, vag, ablak, surit
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; COND = '/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf'
PIROS, SARGA = '#cf2219', '#f3c019'
def lampa(m, x, y, z, r=.07, c='#fff6d8'): m.ad(gomb(r, 10, 7), c, 'lampa', t=(x, y, z), ao=False)
def felirat_oldal(m, sz, h, x, y, zf, c, font=BOLD, olds=(1, -1), ki=.012, anyag='fenyes', dolt=0):   # felirat ráhajlítva egy zf(x, y) felületre, mindkét oldalon olvashatóan
    V0, F = betu(sz, h, font, 3)
    for old in olds: V = V0.copy(); V[:, 0] += V[:, 1]*dolt; X = x + V[:, 0]*old; Y = y + V[:, 1]; Z = np.array([zf(a, b) for a, b in zip(X, Y)]) + ki; m.ad((np.c_[X, Y, Z*old], F), c, anyag, ao=False, el=60)
def helikopter():
    m = Modell('heli'); S = [(3.62, 1.12, .03, .03, .03), (3.5, 1.14, .20, .19, .24), (3.15, 1.20, .42, .38, .52), (2.6, 1.34, .66, .55, .78), (1.95, 1.50, .84, .68, .94), (1.1, 1.56, .92, .74, 1.02), (.0, 1.56, .93, .74, 1.03), (-1.0, 1.58, .91, .72, 1.01), (-1.9, 1.68, .78, .60, .90), (-2.6, 1.86, .56, .42, .64), (-3.2, 2.0, .36, .28, .38), (-4.2, 2.10, .25, .22, .23), (-5.6, 2.22, .19, .17, .16), (-6.9, 2.36, .15, .13, .11)]
    AJ = (-1.05, .62, .98, 2.16)   # ajtónyílás a jobb oldalon
    sarga = lambda P: 1.36 + .16*np.sin((P[:, 0] + 1.5)*.55) + np.clip(-P[:, 0] - 2.2, 0, 9)*.20 - P[:, 1]
    szelv = lambda P: np.minimum.reduce([P[:, 0] - (1.86 + .30*np.clip(P[:, 1] - 1.5, 0, 1)), 3.30 - P[:, 0], P[:, 1] - (1.40 + .05*np.clip(3 - P[:, 0], 0, 2)), abs(P[:, 2]) - .03])
    oldal = lambda P: np.minimum(ablak(.86, 1.66, 1.52, 2.10)(P), abs(P[:, 2]) - .5); hatso = lambda P: np.minimum(ablak(-1.88, -1.28, 1.64, 2.08)(P), abs(P[:, 2]) - .4); bal = lambda P: np.minimum(ablak(-.92, .52, 1.55, 2.08)(P), -P[:, 2] - .5); alsoab = lambda P: np.minimum(ablak(2.92, 3.30, .90, 1.12)(P), .3 - abs(P[:, 2])); ajto = lambda P: np.minimum(ablak(*AJ)(P), P[:, 2] - .35)
    V, F = vag(surit(loft(S, 44, 4, e=2.35), .24), sarga, szelv, oldal, hatso, bal, alsoab, ajto); jo = lambda c: ajto(c) < 0
    def szinek(P):
        C = np.where((sarga(P) > 0)[:, None], szin(SARGA), szin(PIROS)); G = np.maximum.reduce([szelv(P), oldal(P), hatso(P), bal(P), alsoab(P)]) > 0; return np.where(G[:, None], szin('#0c1621'), C), np.where(G, ANYAG['uveg'], ANYAG['fenyes']), None
    m.ad(kivag((V, F), jo), PIROS, el=50, lapszin=szinek)
    # utastér a nyitott ajtó mögött
    b = '#3a4148'; m.ad(lap([(AJ[0], .98, -.55), (AJ[1], .98, -.55), (AJ[1], .98, 1.0), (AJ[0], .98, 1.0)], 0), '#6d757c', 'matt'); m.ad(lap([(AJ[0], .98, -.55), (AJ[1], .98, -.55), (AJ[1], 2.2, -.55), (AJ[0], 2.2, -.55)], 0, (0, 0, 1)), b, 'matt'); m.ad(lap([(AJ[0], .98, -.55), (AJ[0], .98, .96), (AJ[0], 2.2, .8), (AJ[0], 2.2, -.55)], 0, (1, 0, 0)), b, 'matt'); m.ad(lap([(AJ[1], .98, -.55), (AJ[1], .98, .98), (AJ[1], 2.2, .8), (AJ[1], 2.2, -.55)], 0, (-1, 0, 0)), b, 'matt'); m.ad(lap([(AJ[0], 2.2, -.55), (AJ[1], 2.2, -.55), (AJ[1], 2.2, .84), (AJ[0], 2.2, .84)], 0, (0, -1, 0)), '#2a3036', 'matt')
    m.ad(tegla(1.2, .28, .4, .05), '#2c343c', 'szovet', t=(-.25, 1.14, -.3))
    for a, b2 in (((AJ[0], .97), (AJ[1], .97)), ((AJ[0], 2.17), (AJ[1], 2.17))): m.ad(cso([(a[0], a[1], .985 if a[1] < 1.5 else .80), (b2[0], b2[1], .985 if a[1] < 1.5 else .80)], .025, 5), '#9aa3ab', 'fem', ao=False)
    # ajtó hátratolva, ablakkal
    abl, sv = ablak(-2.12, -1.38, 1.56, 2.0), lambda P: 1.38 - P[:, 1]; VF = vag(surit(racs([[(x, y, 1.075 - .17*max(0, (y - 1.55))**1.4 - .10*max(0, -1.4 - x)) for y in np.linspace(.98, 2.12, 7)] for x in np.linspace(-2.35, -1.15, 6)]), .16), abl, sv); m.ad(VF, PIROS, el=40, lapszin=lambda P: (np.where((abl(P) > 0)[:, None], szin('#0c1621'), np.where((sv(P) > 0)[:, None], szin(SARGA), szin(PIROS))), np.where(abl(P) > 0, ANYAG['uveg'], ANYAG['fenyes']), None))
    # hajtóműburkolat, rotorfej, kipufogók, beömlők
    m.ad(loft([(1.35, 2.42, .02, .05, .20), (1.1, 2.46, .20, .15, .42), (.4, 2.52, .40, .2, .58), (-.6, 2.54, .44, .2, .60), (-1.6, 2.48, .36, .2, .50), (-2.35, 2.32, .20, .2, .32), (-2.7, 2.22, .05, .1, .12)], 24, 3, e=2.6), PIROS, 'fenyes', el=45)
    for z in (-1, 1): m.ad(cso([(-1.65, 2.62, .30*z), (-2.1, 2.70, .46*z)], [.13, .15], 10), '#4a4f54', 'fem'); m.ad(nagyit(gomb(.12, 10, 7), (1.3, .8, .4)), '#12181e', 'matt', t=(.55, 2.62, .55*z))
    m.ad(forgas([(.16, 2.9), (.10, 3.1), (.10, 3.34), (.17, 3.38), (.17, 3.46), (.05, 3.52), (.001, 3.52)], 12), '#30363c', 'fem', t=(-.1, 0, 0))
    R = m.resz('rotor', (-.1, 3.42, 0))
    for k in range(4): a = k*np.pi/2; M = np.array([[np.cos(a), 0, -np.sin(a)], [0, 1, 0], [np.sin(a), 0, np.cos(a)]]); m.ad(mozg(tegla(.62, .06, .10, .02), M), '#30363c', 'fem', resz=R, t=(-.1 + .3*np.cos(a), 3.42, .3*np.sin(a)), ao=False)
    # farok: vízszintes és függőleges vezérsík, faroklégcsavar
    m.ad(lap([(-5.5, 2.24, -1.15), (-6.05, 2.24, -1.15), (-6.15, 2.24, 0), (-6.05, 2.24, 1.15), (-5.5, 2.24, 1.15), (-5.35, 2.24, 0)], .05), PIROS, 'fenyes')
    for z in (-1.15, 1.15): m.ad(lap([(-5.4, 1.95, z), (-6.1, 1.95, z), (-6.3, 2.72, z), (-5.75, 2.72, z)], .04, (0, 0, 1)), SARGA, 'fenyes')
    m.ad(lap([(-6.35, 2.38, -.05), (-6.95, 2.2, -.05), (-7.15, 1.75, -.05), (-7.4, 1.75, -.05), (-7.35, 2.4, -.05), (-7.75, 3.72, -.05), (-7.25, 3.75, -.05)], .10, (0, 0, 1)), PIROS, 'fenyes'); m.ad(lap([(-7.0, 2.95, -.056), (-7.52, 2.95, -.056), (-7.62, 3.3, -.056), (-7.13, 3.3, -.056)], .112, (0, 0, 1)), SARGA, 'fenyes')
    m.ad(forgas([(.001, -.09), (.09, -.09), (.09, .09), (.001, .09)], 10, 'z'), '#30363c', 'fem', t=(-7.42, 3.42, .14)); lampa(m, -7.5, 3.78, 0, .07, '#ff5a3c')
    # talpak
    for z in (-1.12, 1.12): m.ad(cso(gorbe([(2.55, .16, z), (2.25, -.06, z), (1.7, -.14, z), (-.6, -.15, z), (-1.9, -.14, z), (-2.1, -.10, z)], 20), .055, 7), '#20262c', 'gumi', ao=False)
    for x in (1.15, -.95): m.ad(cso(gorbe([(x, -.12, -1.12), (x, .55, -.86), (x, .86, -.45), (x, .86, .45), (x, .55, .86), (x, -.12, 1.12)], 16), .045, 6), '#20262c', 'gumi', ao=False)
    m.ad(tegla(1.5, .035, .22, .01), '#343b42', 'matt', t=(.2, .30, 1.12)); [m.ad(cso([(x, .30, 1.1), (x, -.12, 1.12)], .02, 5), '#20262c', 'gumi', ao=False) for x in (-.4, .8)]
    # csörlő az ajtó fölött
    m.ad(cso([(-.15, 2.42, .62), (-.12, 2.52, 1.05), (-.1, 2.50, 1.38)], .05, 7), '#c9d0d6', 'fem', ao=False); m.ad(mozg(forgas([(.001, -.14), (.13, -.14), (.13, .14), (.001, .14)], 12), forg((1, 0, 0), 90)), '#3a4148', 'fem', t=(-.1, 2.46, 1.34)); lampa(m, 2.95, .74, .22, .10); lampa(m, 2.95, .74, -.22, .10); lampa(m, -.9, 2.98, 0, .08, '#ff5a3c')
    zf = lambda x, y: np.interp(x, [-4.6, -3.2, -2.6, -1.9], [.235, .40, .66, .92])*max(.2, 1 - (abs(y - np.interp(x, [-4.6, -3.2, -2.6], [2.12, 2.0, 1.86]))/np.interp(x, [-4.6, -3.2, -2.6], [.27, .40, .62]))**2.4)**(1/2.4)
    felirat_oldal(m, 'MENTŐ', .20, -3.85, 2.0, zf, '#ffffff', COND)
    m.pont('csorlo', -.1, 2.36, 1.38).pont('ajto', -.2, .98, .55).pont('rotor', -.1, 3.46, 0).pont('farok', -7.42, 3.42, .22).pont('fart', 2.95, .7, 0); return m.kesz(sugar=80, tav=2.0)
def kajak(nev, L=4.6, B=.31, ulesek=(0.,), c='#d3241c', c2=None):
    m = Modell(nev); S = []
    for t in np.linspace(0, 1, 23): x = L*(t - .5); w = B*np.sin(np.pi*np.clip(t*.985 + .0075, 0, 1))**.62; r = abs(2*t - 1); S.append((x, .10 + .12*r**3.2, .10 + .04*(1 - r), .13 - .02*r, max(w, .006), 2.2))
    V, F = loft(S, 26); csn = lambda c_: ~np.any([((c_[:, 0] - u)**2/.36**2 + c_[:, 2]**2/.215**2 < 1) & (c_[:, 1] > .14) for u in ulesek], axis=0); var = lambda P: .009 - abs(P[:, 1] - (.125 + .12*abs(P[:, 0]*2/L)**3.2)); viz = lambda P: .062 - P[:, 1]; VF = vag(surit((V, F), .22), viz); ls = lambda P: (np.where((viz(P) > 0)[:, None], szin(c2 or '#f2f2ee'), szin(c)), None, None); m.ad(kivag(VF, csn), c, 'fenyes', el=60, lapszin=ls)
    for u in ulesek:
        m.ad(cso([(u + .37*np.cos(a), .235 + .015*np.cos(a), .225*np.sin(a)) for a in np.arange(28)*2*np.pi/28], .02, 6, zart=True), '#15191d', 'gumi'); m.ad(nagyit(forgas([(.001, -.02), (.7, .0), (1.0, .55), (1.0, .85)], 20), (.36, .20, .215)), '#22282e', 'matt', t=(u, .03, 0)); m.ad(tegla(.05, .22, .34, .02), '#15191d', 'szovet', t=(u - .27, .30, 0))
    for x in (.62, .95, -.75, -1.1):
        if abs(x) < L/2 - .7 and all(abs(x - u) > .55 for u in ulesek): r = abs(2*x/L); m.ad(cso([(x, .24 + .02, -B*.55), (x + .12, .262, 0), (x, .24 + .02, B*.55)], .008, 4), '#15191d', 'szovet', ao=False)
    for s in (-1, 1): m.ad(cso([(s*(L/2 - .05), .32, 0), (s*(L/2 + .02), .30, 0), (s*(L/2 - .02), .24, 0)], .012, 5), '#15191d', 'gumi', ao=False)
    return m.kesz(sugar=48, tav=.8)
def lapat(nev='lapat', c='#cf2219', L=2.2):   # kétvégű evező: a közepe az origó, z-tengely mentén
    m = Modell(nev); m.ad(cso([(0, 0, -L/2 + .35), (0, 0, L/2 - .35)], .017, 6), '#15191d', 'karbon', ao=False)
    for s in (-1, 1):
        P = []
        for t in np.linspace(0, 1, 7): w = .012 + .092*np.sin(np.pi*np.clip(.10 + t*.80, 0, 1))**.8; z = s*(L/2 - .42 + .50*t); P.append([(.02*np.sin(np.pi*t), q*w, z) if s > 0 else (q*w, .02*np.sin(np.pi*t), z) for q in (-1, -.5, 0, .5, 1)])
        V, F = racs(P); m.ad((V, F), c, 'fenyes', ao=False); m.ad((V + A(.004, .004, 0), [f[::-1] for f in F]), c, 'fenyes', ao=False)
    return m.kesz(sugar=0)
def egylapat(nev='evezo', c='#c8905a', L=1.75):   # egytollú evező (SUP, csónak): fogantyú fent (+y), toll lent
    m = Modell(nev); m.ad(cso([(0, .95, 0), (0, -L + 1.25, 0)], .016, 6), c, 'fa', ao=False); m.ad(cso([(0, .95, -.09), (0, .95, .09)], .017, 5), '#15191d', 'gumi', ao=False); P = []
    for t in np.linspace(0, 1, 6): w = .015 + .10*np.sin(np.pi*np.clip(.12 + t*.75, 0, 1))**.7; y = -L + 1.35 - .52*t; P.append([(.02, y, q*w) for q in (-1, 0, 1)])
    V, F = racs(P); m.ad((V, F), '#e8edf0', 'fenyes', ao=False); m.ad((V - A(.006, 0, 0), [f[::-1] for f in F]), '#e8edf0', 'fenyes', ao=False); return m.kesz(sugar=0)
def rendorhajo():
    m = Modell('rendor'); T = Test(x0=-3.7, x1=4.1, B=1.38, Bt=1.30, csucs=.46, yt=.86, ym=.92, yo=1.36, mer=.42, tele=2.3, viz=.80); H = T.felulet(34, .26); KEK = '#12295a'
    def testszin(P): yd = T.yd(T.t(P[:, 0])); y = P[:, 1]; fe = (y > yd - .16) | ((y < .20) & (y > .06)); al = y <= .06; return np.where(al[:, None], szin('#1a2333'), np.where(fe[:, None], szin('#f4f6f7'), szin(KEK))), None, None
    V, F = racs(H); m.ad((V, [q[::-1] for q in F]), KEK, 'fenyes', tukor=True, el=50, lapszin=testszin); r = H[0]; m.ad(lap([tuple(q) for q in r] + [tuple(q*A(1, 1, -1)) for q in r[::-1][1:]], 0, (-1, 0, 0)), '#eef1f3', 'fenyes')
    f = fedelzet(m, T, -3.5, -1.1, 1.05, .42, '#dfe4e8', n=24, dom=.04); m.ad(cso(np.r_[[(x, float(T.yd(T.t(x))) - .03, float(T.b(T.t(x))) + .03) for x in np.linspace(T.x0 + .05, T.x1 - .05, 30)]], .055, 7), '#2a3036', 'gumi', tukor=True)
    # kabin: fehér, nagy ablakokkal, keményteto
    P = [];
    for y, x0, x1, w in ((0, -1.35, 1.75, .98), (.45, -1.35, 1.62, .97), (.62, -1.33, 1.50, .95), (1.18, -1.22, .82, .84), (1.26, -1.20, .72, .82)): b = 5; P.append([(x0, w), (x0 + .15, w), (x1 - .55, w), (x1 - .18, w*.80), (x1, w*.42), (x1 + .03, 0)]); P[-1] = [(x, y + .92, z) for x, z in P[-1]]
    P = np.array(P); V, F = racs(P)
    def abl(q):   # szélvédő és oldalablakok, köztük vékony oszlopok
        x, y, z = q[:, 0], q[:, 1] - .92, q[:, 2]; o = np.minimum(y - .55, 1.13 - y); return np.minimum.reduce([o, x + 1.20, abs(x + .27) - .035 + 9*(z < .4), abs(x - (.80 - .52*(y - .55))) - .035 + 9*(z < .45), z - .03])
    VF = vag(surit((V, F), .16), abl); m.ad(VF, '#f3f5f6', 'fenyes', tukor=True, el=45, lapszin=lambda q: (np.where((abl(q) > 0)[:, None], szin('#0c1621'), szin('#f3f5f6')), np.where(abl(q) > 0, ANYAG['uveg'], ANYAG['fenyes']), None))
    m.ad(lap([(-1.35, .92, -.98), (-1.35, .92, .98), (-1.2, 2.18, .82), (-1.2, 2.18, -.82)], 0, (-1, 0, 0)), '#e6eaed', 'fenyes'); m.ad(lap([(-1.37, .95, -.34), (-1.37, .95, .34), (-1.24, 2.0, .32), (-1.24, 2.0, -.32)], 0, (-1, 0, 0)), '#0c1621', 'uveg')
    m.ad(loft([(-1.65, 2.24, .02, .03, .80, 4), (-1.55, 2.24, .06, .05, .90, 4), (.2, 2.25, .08, .05, .92, 4), (.95, 2.20, .06, .04, .80, 3.4), (1.12, 2.18, .02, .03, .66, 3)], 28), '#f3f5f6', 'fenyes', el=45)
    # kék lámpasor, radar, antennák, hangszóró
    m.ad(tegla(.30, .06, 1.16, .02), '#20262c', 'gumi', t=(-.05, 2.35, 0)); R = m.resz('kek1'); 
    for z in (-.40, .40): m.ad(nagyit(gomb(.13, 12, 8), (1, .8, 1.5)), '#2f7bff', 'lampa', t=(-.05, 2.44, z), ao=False)
    for z in (-.12, .12): m.ad(gomb(.09, 10, 7), '#2f7bff', 'lampa', t=(-.05, 2.43, z), ao=False)
    m.ad(cso([(-1.0, 2.3, 0), (-1.05, 3.0, 0)], .05, 7), '#eef1f3', 'fenyes', ao=False); m.ad(forgas([(.001, 0), (.26, .02), (.28, .10), (.22, .18), (.001, .20)], 16), '#f3f5f6', 'fenyes', t=(-1.05, 2.98, 0))
    for x, z, h in ((-1.3, .7, 1.7), (-1.3, -.7, 1.9)): m.ad(cso([(x, 2.26, z), (x - .12, 2.26 + h, z)], .014, 5), '#f3f5f6', 'fem', ao=False)
    # orrkorlát, külmotorok
    t0 = 1.2; kor = [(x, float(T.yd(T.t(x))) + .66, float(T.b(T.t(x))) - .06) for x in (t0, 2.2, 3.1, 3.75)] + [(4.2, 2.02, .12), (4.24, 2.03, 0)]
    for old in (1, -1): kapaszkodo(m, [(x, y, z*old) for x, y, z in kor], .022); [m.ad(cso([(x, float(T.yd(T.t(x))), (float(T.b(T.t(x))) - .06)*old), (x, float(T.yd(T.t(x))) + .66, (float(T.b(T.t(x))) - .06)*old)], .02, 5), '#dfe5ea', 'fem', ao=False) for x in (1.2, 2.0, 2.8, 3.55)]
    for z in (-.42, .42): m.ad(mozg(tegla(.52, .44, .36, .12, 3), forg((0, 0, 1), 5)), '#1a1f26', 'fenyes', t=(-3.98, 1.12, z)); m.ad(tegla(.5, .06, .365, .02), '#c9d0d6', 'fenyes', t=(-3.98, .97, z)); m.ad(tegla(.24, .9, .18, .05), '#1a1f26', 'fenyes', t=(-3.96, .5, z))
    zf = lambda x, y: float(T.pont(T.t(x - .26*(y - .3)*float(sima(.72, 1, T.t(x)))), y)); felirat_oldal(m, 'RENDŐRSÉG', .36, .55, .33, zf, '#ffffff', BOLD); m.pont('orr', 2.55, float(T.yd(T.t(2.55))) + .03, 0).pont('lampa', -.05, 2.5, 0).pont('korlat', 3.35, 2.0, 0); return m.kesz(sugar=80, tav=2.2)
def megafon():
    m = Modell('megafon'); m.ad(forgas([(.045, -.16), (.05, -.05), (.06, .06), (.10, .16), (.155, .24), (.16, .245), (.10, .16), (.05, .05)], 16, 'x'), '#f3f5f6', 'fenyes', ao=False); m.ad(forgas([(.001, -.17), (.05, -.17), (.05, -.10)], 12, 'x'), '#c62828', 'fenyes', ao=False); m.ad(cso([(-.04, -.04, 0), (-.05, -.20, 0)], .018, 5), '#20262c', 'gumi', ao=False); return m.kesz(sugar=0)
def gumicsonak(nev='rib', c='#2b3036', c2='#f28a1c', nevfel='RENDEZŐ'):
    m = Modell(nev); L = 5.6; ut = [(-2.75, .46, .86), (-1.6, .46, .92), (0, .47, .92), (1.2, .52, .84), (2.05, .60, .56), (2.62, .70, .16), (2.68, .71, 0)]; ut2 = ut + [(x, y, -z) for x, y, z in ut[::-1][1:]]; P = gorbe(ut2, 60); r = np.full(len(P), .235); r[:3] = r[-3:] = [.10, .19, .23][0]; r[1] = r[-2] = .18; r[2] = r[-3] = .22; m.ad(cso(P, r, 14), c, 'tomlo', el=60)
    for k in (8, 16, 24, len(P) - 9, len(P) - 17, len(P) - 25): t = norm(P[k+1] - P[k-1]); m.ad(cso([P[k] - t*.05, P[k] + t*.05], .242, 14, veg=False), c2, 'tomlo', el=60, ao=False)
    P2 = gorbe([(x, y + .08, z + .235*np.sign(z) if abs(z) > .1 else z) for x, y, z in ut2], 60); m.ad(cso(P2, .022, 5), '#e8edf0', 'szovet', ao=False)
    S = [(-2.55, .20, .10, .34, .62, 2.2), (-1, .20, .10, .38, .66, 2.2), (.6, .24, .10, .38, .60, 2.2), (1.7, .34, .10, .34, .38, 2.1), (2.35, .48, .08, .20, .12, 2), (2.55, .55, .04, .06, .03, 2)]; m.ad(loft(S, 22, 2), '#e9edf0', 'fenyes'); m.ad(lap([(-2.6, .30, -.72), (1.4, .34, -.62), (1.9, .40, -.40), (1.9, .40, .40), (1.4, .34, .62), (-2.6, .30, .72)], 0), '#8d959c', 'matt'); m.ad(tegla(.06, .5, 1.5, .02), '#e9edf0', 'fenyes', t=(-2.62, .42, 0))
    m.ad(tegla(.5, .62, .62, .08, 3), '#f3f5f6', 'fenyes', t=(-.1, .64, 0)); m.ad(mozg(tegla(.03, .34, .56, .02), forg((0, 0, 1), 18)), '#1a2836', 'uveg', t=(.10, 1.10, 0)); m.ad(mozg(cso([(0, .17*np.cos(a), .17*np.sin(a)) for a in np.arange(18)*2*np.pi/18], .016, 5, zart=True), forg((0, 0, 1), -25)), '#15191d', 'gumi', t=(-.42, .98, 0)); m.ad(tegla(.95, .34, .42, .06, 3), '#2f363d', 'szovet', t=(-1.15, .50, 0)); m.ad(tegla(.12, .42, .42, .05), '#2f363d', 'szovet', t=(-1.62, .82, 0))
    m.ad(mozg(tegla(.50, .42, .36, .11, 3), forg((0, 0, 1), 6)), '#161b21', 'fenyes', t=(-2.95, 1.02, 0)); m.ad(tegla(.48, .05, .365, .02), '#c62832', 'fenyes', t=(-2.95, .86, 0)); m.ad(tegla(.22, .86, .17, .05), '#161b21', 'fenyes', t=(-2.93, .44, 0))
    for z in (-.62, .62): m.ad(cso(gorbe([(-2.45, .55, z), (-2.35, 1.5, z*.98), (-2.25, 1.86, z*.7), (-2.25, 1.9, 0)], 12), .03, 6), '#dfe5ea', 'fem', ao=False)
    m.ad(forgas([(.001, 0), (.2, .01), (.22, .09), (.001, .15)], 14), '#f3f5f6', 'fenyes', t=(-2.25, 1.92, 0)); m.ad(cso([(-2.3, 1.88, .5), (-2.36, 3.0, .5)], .011, 4), '#f3f5f6', 'fem', ao=False); lampa(m, -2.25, 2.12, 0, .05, '#ffd27a')
    zf = lambda x, y: .92 + .232*np.sqrt(max(0, 1 - ((y - .47)/.235)**2)); felirat_oldal(m, nevfel, .155, .42, .325, zf, '#ffffff', BOLD); m.pont('kormany', -1.15, .67, 0).pont('orr', 1.55, .38, 0); return m.kesz(sugar=64, tav=1.5)
def vodor():
    m = Modell('vodor'); m.ad(forgas([(.001, -.15), (.115, -.15), (.15, .15), (.155, .15), (.145, .14), (.11, -.13), (.001, -.13)], 16), '#eef1f3', 'fenyes', ao=False); m.ad(cso([(.15*np.cos(a), .14 + .13*np.sin(a), 0) for a in np.linspace(0, np.pi, 9)], .007, 4), '#8d97a0', 'fem', ao=False); return m.kesz(sugar=0)
def horog():   # bójafogó rúd / horgászbot-szerű egyenes rúd: +x felé
    m = Modell('horog'); m.ad(cso([(0, 0, 0), (2.4, 0, 0)], [.022, .016], 6), '#c9d0d6', 'fem', ao=False); m.ad(cso(gorbe([(2.4, 0, 0), (2.55, .02, 0), (2.6, -.06, 0), (2.52, -.13, 0)], 8), .014, 5), '#c9d0d6', 'fem', ao=False); return m.kesz(sugar=0)
def resz1(): return [helikopter(), kajak('kajak1', 4.4, .31, (-.05,), '#d3241c'), kajak('kajak2', 5.4, .34, (.72, -.62), '#f0b818'), kajak('kajak3', 4.4, .31, (-.05,), '#53b431'), lapat(), lapat('lapatK', '#22282e'), egylapat(), rendorhajo(), megafon(), gumicsonak(), vodor(), horog()]
def mind(): return resz1()
if __name__ == '__main__':
    import sys, time; t = time.time(); c = Csomag()
    for m in resz1(): c.ad(m); print(m.info(), round(time.time() - t, 1), 'mp')
    print(c.ir('/tmp/mvp/proba1.bin')//1024, 'KB')
