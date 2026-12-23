# C csoport (14., 16., 19. képsor): befutó kellékei, kalózhajó, tűzijátékos tutaj, szörf
from hajo import *
from alap import loft, kivag, kapaszkodo, vag, ablak, surit, gorbe
from jarmuvek import felirat_oldal, lampa, BOLD, COND
from jelenet_a import sg, vek
from jelenet_b import szuper
# ---------- befutó ----------
def kupa():   # arany vándorkupa: a talp alja az origó
    m = Modell('kupa'); c = '#e2b13c'; m.ad(forgas([(.001, 0), (.105, 0), (.108, .012), (.108, .062), (.100, .070), (.088, .074)], 24), '#2a1a12', 'fa', ao=False); m.ad(forgas([(.088, .072), (.080, .082), (.045, .096), (.026, .12), (.022, .15), (.034, .168), (.022, .186), (.030, .205), (.075, .232), (.112, .280), (.128, .340), (.130, .405), (.142, .428), (.144, .436), (.134, .434), (.122, .405), (.118, .34), (.10, .285), (.001, .25)], 28), c, 'fem', ao=False, el=50)
    for o in (1, -1): m.ad(cso(gorbe([(.118*o, .395, 0), (.175*o, .420, 0), (.208*o, .375, 0), (.190*o, .310, 0), (.135*o, .270, 0), (.095*o, .262, 0)], 14), .0125, 7), c, 'fem', ao=False)
    m.ad(forgas([(.1305, .335), (.1325, .345), (.1325, .362), (.1310, .372)], 24), '#f4d27a', 'fem', ao=False); m.ad(tegla(.055, .030, .006, .002), '#f3e3b0', 'fem', t=(0, .036, .108), ao=False); return m.kesz(sugar=0)
def pezsgo():   # pezsgősüveg: az alja az origó, +y a nyak
    m = Modell('pezsgo'); m.ad(forgas([(.001, .006), (.036, .0), (.044, .006), (.045, .03), (.045, .165), (.040, .195), (.024, .235), (.0165, .262), (.0155, .30), (.0175, .302), (.0175, .312), (.013, .314), (.001, .312)], 18), '#1c4a2a', 'uveg', ao=False); m.ad(forgas([(.0262, .230), (.0185, .262), (.0175, .301)], 18), '#e2b13c', 'fem', ao=False); m.ad(forgas([(.0458, .055), (.0458, .135)], 18), '#efe6cd', 'fenyes', ao=False); m.ad(forgas([(.0462, .085), (.0462, .108)], 18), '#b3202a', 'fenyes', ao=False); d = Modell('dugo'); d.ad(forgas([(.001, 0), (.010, 0), (.010, .022), (.014, .026), (.0145, .038), (.008, .044), (.001, .045)], 12), '#c79a62', 'fa', ao=False); return [m.kesz(sugar=0), d.kesz(sugar=0)]
def erem():   # nyakba akasztott érem: a mellkascsonthoz; +x előre
    m = Modell('erem'); 
    for o in (1, -1): V, F = racs([[tuple(p + A(0, 0, d)) for p in gorbe([(.02, .245, .062*o), (.092, .200, .050*o), (.128, .10, .024*o), (.136, .02, .004*o)], 9)] for d in (-.011, .011)]); m.ad((V, F), '#2a5fae', 'szovet', ao=False)
    m.ad(mozg(forgas([(.001, -.004), (.034, -.004), (.036, 0), (.034, .004), (.001, .004)], 18), forg((0, 0, 1), -90)), '#e2b13c', 'fem', t=(.140, -.015, 0), ao=False); return m.kesz(sugar=0)
# ---------- tűzijáték ----------
def tutaj():   # fatutaj tizenkét kilövőcsővel
    m = Modell('tutaj')
    for i in range(9): z = -1.12 + .28*i; m.ad(cso([(-1.75 + .06*(i % 2), .10, z), (1.75 - .05*(i % 3), .10, z)], .135, 10), ['#7a5532', '#8a6239', '#6f4c2c'][i % 3], 'fa')
    for x in (-1.25, 0, 1.25): m.ad(tegla(.16, .08, 2.5, .015), '#5d3f24', 'fa', t=(x, .27, 0))
    for x in (-1.25, 1.25):
        for z in (-.84, 0, .84): m.ad(cso([(x - .11, .22, z), (x - .07, .33, z), (x + .07, .33, z), (x + .11, .22, z)], .022, 6), '#d9c79a', 'szovet', ao=False)
    k = 0
    for i in range(4):
        for j in range(3): x = -.72 + .48*i; z = -.46 + .46*j; h = [.62, .78, .70, .86][(i + j) % 4]; m.ad(cso([(x, .30, z), (x, .30 + h, z)], .105, 14, veg=False), '#2f3338', 'matt'); m.ad(cso([(x, .30 + h - .005, z), (x, .30 + h + .012, z)], .112, 14), '#8f2a22', 'fenyes'); m.ad(cso([(x, .40, z), (x, .47, z)], .109, 14), '#c9a24a', 'fenyes'); m.pont('cs%d' % k, x, .33 + h, z); k += 1
    m.ad(tegla(2.0, .07, .07, .01), '#5d3f24', 'fa', t=(0, .62, -.62)); m.ad(tegla(2.0, .07, .07, .01), '#5d3f24', 'fa', t=(0, .62, .62)); m.ad(cso(gorbe([(-.72, .36, .62), (-.3, .33, .72), (.3, .36, .66), (.9, .30, .80), (1.3, .30, .4)], 16), .014, 5), '#d8d2c0', 'gumi', ao=False)
    for x in (-1.6, 1.6): lampa(m, x, .42, .95, .055, '#ffb45a'); m.ad(cso([(x, .22, .95), (x, .40, .95)], .02, 6), '#30353c', 'fem', ao=False)
    m.pont('kotel', 1.85, .15, 0); return m.kesz(sugar=48, tav=.8)
# ---------- szörf ----------
def szorfdeszka():   # orr: +x; árboctalp a (.12, .13)-nál
    m = Modell('szorfdeszka'); X = np.linspace(-1.22, 1.22, 27); u = (X + 1.22)/2.44; w = sg(u, [0, .06, .22, .5, .75, .92, 1], [.10, .19, .27, .325, .285, .15, .012]); t = sg(u, [0, .1, .4, .7, 1], [.030, .05, .068, .06, .018]); y = sg(u, [0, .15, .6, .85, 1], [.02, .0, .0, .055, .17])
    def ls(P): x = P[:, 0]; z = np.abs(P[:, 2]); W = np.interp(x, X, w); a = z > W*.80; c = np.where(a[:, None], szin('#1f2a36'), szin('#eef2f4')); c = np.where(((x > .62) & (x < .80))[:, None], szin('#ef6a1f'), c); c = np.where(((x > .84) & (x < .90))[:, None], szin('#1f2a36'), c); return c, None, None
    fe = [[(X[i], y[i] + t[i]*(.62 + .38*(1 - (q*q)**2)), w[i]*q) for q in np.linspace(-1, 1, 11)] for i in range(27)]; al = [[(X[i], y[i] - .004*(1 - q*q), w[i]*.93*q) for q in np.linspace(-1, 1, 11)] for i in range(27)]; V, F = racs(fe); V, F = vag((V, F), lambda P: P[:, 0] - .62, lambda P: P[:, 0] - .80, lambda P: P[:, 0] - .84, lambda P: P[:, 0] - .90); m.ad((V, [q[::-1] for q in F]) if False else kifele_(V, F, 1), '#eef2f4', 'fenyes', lapszin=ls, ao=False, el=55); m.ad(kifele_(*racs(al), -1), '#2b3642', 'fenyes', ao=False)
    for o in (1, -1): m.ad(racs([[fe[i][10 if o > 0 else 0], al[i][10 if o > 0 else 0]] for i in range(27)]), '#1f2a36', 'fenyes', ao=False)
    for x, z in ((-.52, .12), (-.52, -.12), (-.86, .10), (-.86, -.10)): m.ad(tegla(.16, .014, .11, .005), '#2a3038', 'gumi', t=(x, .078, z), ao=False); P = gorbe([(x - .01, .07, z - .062), (x, .125, z - .040), (x, .145, z), (x, .125, z + .040), (x + .01, .07, z + .062)], 10); m.ad(racs([[p + A(d, 0, 0) for p in P] for d in (-.026, .026)]), '#ef6a1f', 'szovet', ao=False)
    m.ad(forgas([(.045, .060), (.05, .085), (.035, .10), (.028, .15), (.001, .155)], 14), '#1b2026', 'gumi', t=(.12, 0, 0), ao=False); m.ad(lap([(-.98, .0, -.005), (-1.16, .0, -.005), (-1.24, -.30, -.005), (-1.15, -.30, -.005)], .010, (0, 0, 1)), '#1f2a36', 'fenyes', ao=False); m.pont('talp', .12, .145, 0).pont('lE', -.52, .155, .12).pont('lH', -.86, .155, .0); return m.kesz(sugar=0)
def kifele_(V, F, ir):   # lapos felület lapjai felfelé (1) vagy lefelé (-1) nézzenek
    V = np.asarray(V, float); G = []
    for f in F: n = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]); G.append(tuple(f) if n[1]*ir >= 0 else tuple(f[::-1]))
    return V, G
def szorfarboc():   # árboc, villabum, csatlakozók: az árboctalp az origó; a vitorla hátrafelé (−x)
    m = Modell('szorfarboc'); ut = [(-.055*(y/4.5)**2*4.2*(1 if y > 0 else 0)*.35 + .02*np.sin(np.pi*y/4.5), y, 0) for y in np.linspace(0, 4.52, 16)]; m.ad(cso(ut, np.linspace(.027, .013, 16), 10), '#15181c', 'karbon', ao=False); m.ad(cso([(0, -.02, 0), (0, .16, 0)], .034, 10), '#1b2026', 'gumi', ao=False)
    for o in (1, -1): m.ad(cso(gorbe([(.055, 1.40, 0), (.03, 1.40, .10*o), (-.30, 1.39, .235*o), (-.80, 1.37, .27*o), (-1.40, 1.33, .19*o), (-1.86, 1.29, .05*o), (-1.93, 1.285, 0)], 22), .0165, 8), '#17191d', 'gumi', ao=False)
    m.ad(tegla(.10, .10, .11, .02), '#ef6a1f', 'fenyes', t=(.02, 1.40, 0), ao=False); m.ad(tegla(.07, .05, .10, .012), '#ef6a1f', 'fenyes', t=(-1.92, 1.285, 0), ao=False); [m.huzal(gorbe([(-.55, 1.37, .262*o), (-.68, 1.05, .30*o), (-.86, 1.36, .262*o)], 10), '#ef6a1f', .9) for o in (1, -1)]; m.pont('k1', -.38, 1.385, .25).pont('k2', -.98, 1.355, .25); return m.kesz(sugar=0)
# ---------- kalózok ----------
def kalozhajo():
    m = Modell('kalozhajo'); T = Test(x0=-6.2, x1=5.7, B=1.80, Bt=1.42, csucs=.44, yt=3.35, ym=1.92, yo=2.85, mer=.62, tele=2.05, viz=.90); yd = lambda x: float(T.yd(T.t(x))); b = lambda x: float(T.b(T.t(x))); arany, sot, vil = '#c99a35', '#4d2f1a', '#6e4626'
    # palánkozott héj: a rács sorai a deszkák és a köztük lévő fugák szélén futnak, így a színhatár pontos
    xo = lambda t, y: .10*(y - .3)*float(sima(.72, 1, t)) - .13*(y - .3)*(1 - float(sima(0, .12, t))); TT = 1 - (1 - np.linspace(0, 1, 50))**1.25; PL = .205; R = []
    for t in TT:
        y0, yk_ = float(T.yd(t)), float(T.yk(t)); q = []
        for k in range(17):
            for e in ((0,) if k == 0 else (.013, -.013)): q.append(max(y0 - k*PL + e, yk_*.55))
        R.append([(T.x(t) + xo(t, y), y, float(T.pont(t, y))) for y in q])
    R = np.asarray(R)
    for j in range(R.shape[1] - 1):   # soronként: páros = deszka, páratlan = fuga
        k = j//2
        def ls(P, k=k, j=j):
            n = np.floor(P[:, 0]*.42 + k*1.37).astype(int); v = ((n*7 + k*13) % 6)/6.; c = szin('#6f4827')*(.78 + .36*v)[:, None]
            if k < 1: c = szin('#8d5d32')*(.92 + .1*v)[:, None]
            c = np.where((P[:, 1] < -.02)[:, None], szin("#3d2a20")*(.9 + .2*v)[:, None], c); return np.clip(c if j % 2 == 0 else np.broadcast_to(szin('#26160c'), c.shape), 0, 1), None, None
        V, F = racs(R[:, j:j + 2]); m.ad((V, [q[::-1] for q in F]), vil, 'fa', tukor=True, el=45, lapszin=ls)
    r = R[0]
    tl = lambda y: T.x0 + xo(0, y); zt = lambda y: float(T.pont(0, y)); ys = [q for q in np.arange(-.1, 3.36, .1725)]
    for i in range(len(ys) - 1): ya, yb = ys[i], ys[i + 1]; m.ad(racs([[(tl(y), y, z*zt(y)) for z in (-1, -.5, 0, .5, 1)] for y in (ya, yb - .012)], ford=True), ['#7a4f2c', '#6b4425', '#84562f'][i % 3], 'fa', ao=False); m.ad(racs([[(tl(y), y, z*zt(y)) for z in (-1, 0, 1)] for y in (yb - .012, yb)], ford=True), '#26160c', 'fa', ao=False)
    X = np.linspace(T.x0 + .06, T.x1 - .12, 44)
    for dy, rr, c in ((-.02, .055, sot), (-.30, .040, arany), (-.98, .036, arany)):
        for o in (1, -1): P = []; [P.append(tuple(A(*T.pont(T.t(x), yd(x) + dy)) if False else (x, yd(x) + dy, (float(T.pont(T.t(x), yd(x) + dy)) + .012)*o))) for x in X]; m.ad(cso(P, rr, 7), c, 'fa' if c == sot else 'fem', ao=False)
    # belső mellvéd, fedélzet, hátsó emelvény
    dk = lambda x: max(1.34, yd(x) - .74) if x > -3.0 else 2.42; P = [[(x, yd(x) - .02, (b(x) - .07)*1.0), (x, dk(x), b(x) - .10)] for x in X]; V, F = racs(P); m.ad((V, F), '#5d3b20', 'fa', tukor=True, el=40); XX = sorted(list(X) + [-3.0001, -3.0]); P = [[(x, dk(x), z) for z in np.linspace(-1, 1, 9)*(b(x) - .09)] for x in XX]; V, F = racs(P); m.ad((V, F), '#8d6338', 'fa', lapszin=lambda C: (szin('#8d6338')*(.82 + .3*((np.floor(C[:, 2]/.2).astype(int)*5) % 4)/4.)[:, None], None, None))
    # korlát: oszlopok és felső fogódzó
    for a, c_ in ((-5.9, 5.2),):
        xs = np.linspace(a, c_, 27)
        for o in (1, -1): m.ad(cso([(x, yd(x) + .40, (b(x) - .06)*o) for x in np.linspace(a, c_, 34)], .045, 7), '#7a4e2a', 'fa', ao=False); [m.ad(forgas([(.022, 0), (.034, .08), (.020, .16), (.036, .24), (.022, .38)], 8), '#8d6338', 'fa', t=(x, yd(x), (b(x) - .06)*o), ao=False) for x in xs]
    # ágyúk nyílással, felhajtott fedéllel
    for i, x in enumerate((-3.4, -1.9, -.4, 1.1, 2.6)):
        y = yd(x) - .62; z = float(T.pont(T.t(x), y))
        for o in (1, -1):
            m.ad(tegla(.50, .46, .05, .012), sot, 'fa', t=(x, y, (z + .012)*o)); m.ad(tegla(.38, .34, .05, .008), '#120c08', 'matt', t=(x, y, (z + .024)*o), ao=False); m.ad(tegla(.46, .40, .04, .01), '#6a4325', 'fa', m=forg((1, 0, 0), -62*o), t=(x, y + .36, (z + .20)*o))
            G = forgas([(.001, -.30), (.085, -.30), (.085, .10), (.098, .115), (.098, .15), (.078, .17), (.074, .52), (.098, .55), (.100, .62), (.062, .625), (.055, .35), (.001, .35)], 16, 'z'); G = (np.asarray(G[0])*A(1, 1, -1*1.0), [f[::-1] for f in G[1]]) if False else G; V = np.asarray(G[0], float); zmax = 1 if V[:, 2].max() > .5 else -1; V = V*A(1, 1, zmax*o); m.ad(kifele(V, G[1]), '#8c6a2c', 'fem', t=(x, y - .01, (z - .02)*o)); m.pont('ag%d%s' % (i, 'J' if o > 0 else 'B'), x, y, (z + .62)*o)
    # tat: ablakok aranykeretben, lámpás; orrdísz, orrárboc
    fo = np.degrees(np.arctan(.13)); M_ = forg((0, 0, 1), fo); q_ = lambda y, d=.0: (tl(y) - d, y)
    [m.ad(tegla(.03, .50, .40, .01), '#f0b03a', 'lampa', m=M_, t=(*q_(2.30, .012), z), ao=False) for z in (-.88, -.30, .30, .88)]; [m.ad(tegla(.07, .06, 2*zt(y) - .06, .015), arany, 'fem', m=M_, t=(*q_(y, .025), 0), ao=False) for y in (1.96, 2.64, 3.06, 3.32)]; [m.ad(tegla(.07, .70, .06, .015), arany, 'fem', m=M_, t=(*q_(2.30, .025), z), ao=False) for z in (-1.16, -.59, 0, .59, 1.16)]; [m.ad(tegla(.05, .50, .022), arany, 'fem', m=M_, t=(*q_(2.30, .03), z), ao=False) for z in (-.88, -.30, .30, .88)]; [m.ad(tegla(.05, .022, .42), arany, 'fem', m=M_, t=(*q_(2.36, .03), z), ao=False) for z in (-.88, -.30, .30, .88)]
    m.ad(nagyit(gomb(.17, 16, 10), (.35, 1, 1)), arany, 'fem', t=(*q_(2.86, .03), 0), ao=False); [m.ad(cso(gorbe([(*q_(2.86, .03), .2*o), (*q_(2.94, .03), .5*o), (*q_(2.82, .03), .85*o), (*q_(2.90, .03), 1.12*o)], 14), np.linspace(.045, .02, len(gorbe([(0, 0, 0), (1, 0, 0), (2, 0, 0), (3, 0, 0)], 14))), 7), arany, 'fem', ao=False) for o in (1, -1)]
    m.ad(cso(gorbe([(tl(3.3), 3.35, 0), (tl(3.3) - .22, 3.66, 0), (tl(3.3) - .30, 4.05, 0)], 8), .028, 6), '#2a2f36', 'fem', ao=False); m.ad(forgas([(.001, 0), (.10, .02), (.13, .10), (.13, .34), (.09, .42), (.03, .50), (.001, .54)], 8), '#ffd27a', 'lampa', t=(tl(3.3) - .30, 3.52, 0), ao=False); [m.ad(cso([(tl(3.3) - .30 + .13*np.cos(a), 3.60, .13*np.sin(a)), (tl(3.3) - .30 + .13*np.cos(a), 3.88, .13*np.sin(a))], .012, 5), '#2a2f36', 'fem', ao=False) for a in np.arange(8)*np.pi/4]
    m.ad(cso(gorbe([(5.35, 1.55, 0), (5.85, 2.05, 0), (6.15, 2.62, 0), (6.02, 3.0, 0), (5.76, 2.92, 0), (5.80, 2.66, 0), (5.98, 2.70, 0)], 22), np.linspace(.15, .05, 25)[:len(gorbe([(5.35, 1.55, 0), (5.85, 2.05, 0), (6.15, 2.62, 0), (6.02, 3.0, 0), (5.76, 2.92, 0), (5.80, 2.66, 0), (5.98, 2.70, 0)], 22))], 9), arany, 'fem', ao=False); m.ad(cso([(4.4, 2.62, 0), (8.3, 4.15, 0)], [.13, .06], 9), vil, 'fa', ao=False)
    # árbocok, vitorlarudak, kosár, kötélzet
    for x, top, yr, w in ((1.75, 9.0, 7.35, 2.35), (-1.95, 10.7, 8.75, 2.75)):
        m.ad(cso([(x, 1.3, 0), (x, top, 0)], [.155, .07], 11), '#6e4626', 'fa', ao=False); m.ad(gomb(.10, 10, 7), arany, 'fem', t=(x, top + .05, 0), ao=False); [m.ad(cso([(x, y, 0), (x, y + .09, 0)], .165 - .008*(y - 2), 11), '#d9c79a', 'szovet', ao=False) for y in (2.9, 4.6, yr - .5)]; m.ad(forgas([(.16, 0), (.34, .05), (.36, .30), (.34, .30), (.30, .06), (.10, .04)], 14), '#7a4e2a', 'fa', t=(x, yr + .42, 0), ao=False)
        for o in (1, -1):
            for k, dx in enumerate((-.75, -.25, .30)): p = (x + dx, yd(x + dx) + .1, (b(x + dx) + .05)*o); q = (x, yr + .30, 0); m.huzal([p, q], '#3a2a1c', .95)
            for u in np.linspace(.08, .80, 13): m.huzal([tuple(A(x + dx, yd(x + dx) + .1, (b(x + dx) + .05)*o)*(1 - u) + A(x, yr + .30, 0)*u) for dx in (-.75, .30)], '#3a2a1c', .7)
    m.huzal([(8.2, 4.12, 0), (1.75, 8.6, 0)], '#3a2a1c', .95).huzal([(6.6, 3.5, 0), (1.75, 7.4, 0)], '#3a2a1c', .9).huzal([(1.75, 8.8, 0), (-1.95, 10.3, 0)], '#3a2a1c', .9).huzal([(-1.95, 10.3, 0), (-5.9, 3.7, 0)], '#3a2a1c', .9)
    m.ad(cso([(4.75, 2.50, .72), (4.9, 1.2, .62)], .035, 6), '#2a2f36', 'fem', ao=False); m.ad(cso(gorbe([(4.62, 1.22, .60), (4.78, 1.02, .62), (5.02, 1.06, .62), (5.16, 1.26, .62)], 10), .045, 7), '#2a2f36', 'fem', ao=False); m.ad(cso([(-4.0, 2.42, .0), (-4.0, 3.3, 0)], .06, 8), sot, 'fa', ao=False)
    kk = m.resz('kormany', (-4.12, 3.25, 0)); R = .42; m.ad(cso([(-4.12, 3.25 + R*np.cos(a), R*np.sin(a)) for a in np.arange(22)*2*np.pi/22], .032, 6, zart=True), '#8d6338', 'fa', resz=kk, ao=False); [m.ad(cso([(-4.12, 3.25, 0), (-4.12, 3.25 + (R + .15)*np.cos(a), (R + .15)*np.sin(a))], .020, 5), '#8d6338', 'fa', resz=kk, ao=False) for a in np.arange(8)*np.pi/4]
    m.pont('fo', -1.95, 8.75, 0).pont('elo', 1.75, 7.35, 0).pont('zaszlo', -1.95, 10.62, 0).pont('kap', 3.35, dk(3.35), 0).pont('m1', 2.25, dk(2.25), 0).pont('m2', 1.05, dk(1.05), 0).pont('korm', -4.55, 2.42, 0).pont('nez', .2, dk(.2), 0); return m.kesz(sugar=56, tav=1.8)
def vitorlarud():   # vitorlarúd: z mentén, középen az origó, egységnyi félhosszra
    m = Modell('vitorlarud'); m.ad(cso([(0, 0, -1), (0, 0, -.5), (0, 0, 0), (0, 0, .5), (0, 0, 1)], [.022, .032, .038, .032, .022], 9), '#6e4626', 'fa', ao=False); return m.kesz(sugar=0)
def haromszogkalap():   # felhajtott karimájú háromszögletű kalap aranyszegéllyel, alatta hosszú fekete haj
    m = Modell('haromszogkalap'); n = 36; a = np.arange(n)*2*np.pi/n; R = lambda q: .158 + .052*np.cos(3*q); Y = lambda q: .030 + .078*(.5 - .5*np.cos(3*q))**1.4*1.0 + .020*np.cos(q); m.ad(nagyit(forgas([(.118, -.012), (.116, .03), (.106, .075), (.075, .098), (.001, .104)], 24), (1.08, 1, .96)), '#17181b', 'szovet', ao=False)
    ke = [[(.112*1.08*np.cos(q), -.004, .112*.96*np.sin(q)) for q in a], [((.112 + (R(q) - .112)*.62)*np.cos(q), -.004 + (Y(q) - .0)*.30, (.112 + (R(q) - .112)*.62)*np.sin(q)) for q in a], [(R(q)*np.cos(q), Y(q), R(q)*np.sin(q)) for q in a]]; V, F = racs(ke, zart_v=True); m.ad((V, F), '#1b1c20', 'szovet', ao=False, el=60); m.ad((V + A(0, -.004, 0), [f[::-1] for f in F]), '#141518', 'szovet', ao=False, el=60); m.ad(cso([(R(q)*np.cos(q), Y(q), R(q)*np.sin(q)) for q in a], .0072, 6, zart=True), '#d8a93c', 'fem', ao=False)
    return m.kesz(sugar=0)
def hosszuhaj():   # hosszú, hullámos fekete haj a kapitánynak: a fejcsonthoz; tint 1
    m = Modell('hosszuhaj'); m.ad(nagyit(forgas([(.104, -.02), (.108, .01), (.104, .045), (.085, .075), (.045, .092), (.001, .097)], 24), (1.06, 1, .98)), '#ffffff', 'szovet', tint=1, ao=False, el=60)
    for q0 in (np.pi*.56, np.pi*.70, np.pi*.85, np.pi, np.pi*1.15, np.pi*1.30, np.pi*1.44): p = A(.098*np.cos(q0), -.03, .098*np.sin(q0)); m.ad(vek([p + A(0, .02, 0), p + A(.018*np.cos(q0), -.08, .018*np.sin(q0)), p + A(.030*np.cos(q0) + .004, -.17, .030*np.sin(q0)), p + A(.040*np.cos(q0), -.245, .034*np.sin(q0))], .036, .012, 9, 12), '#ffffff', 'szovet', tint=1, ao=False)
    return m.kesz(sugar=0)
def kendo():   # fejkendő hátul csomóval: tint 1
    m = Modell('kendo'); m.ad(nagyit(forgas([(.1085, -.018), (.1115, .0), (.108, .035), (.092, .068), (.055, .090), (.001, .098)], 26), (1.09, 1, .95)), '#ffffff', 'szovet', tint=1, ao=False, el=60); m.ad(cso([(.1155*1.08*np.cos(q), -.010 + .006*np.sin(q*3), .1155*.94*np.sin(q)) for q in np.arange(26)*2*np.pi/26], .0085, 6, zart=True), '#ffffff', 'szovet', tint=1, ao=False); m.ad(nagyit(gomb(.022, 10, 7), (1, .8, 1.1)), '#ffffff', 'szovet', tint=1, t=(-.130, -.012, 0), ao=False)
    for z in (.018, -.014): m.ad(vek([(-.132, -.014, z*.5), (-.158, -.040, z*1.6), (-.168, -.085, z*2.2), (-.186, -.125, z*2.4)], .014, .007, 6, 9), '#ffffff', 'szovet', tint=1, ao=False)
    return m.kesz(sugar=0)
def szemkoto(): m = Modell('szemkoto'); m.ad(nagyit(gomb(.021, 12, 8), (.42, .9, 1)), '#0c0d0f', 'bor', t=(.098, .062, .034), ao=False); m.ad(cso([(.1085*np.cos(q), .070 + .036*np.sin(q + .2), .092*np.sin(q)) for q in np.linspace(-np.pi, np.pi, 26)], .0042, 5), '#0c0d0f', 'bor', ao=False); return m.kesz(sugar=0)
def tavcso1(): m = Modell('tavcso1'); m.ad(cso([(0, 0, 0), (.24, 0, 0)], .017, 12), '#c8963a', 'fem', ao=False); m.ad(cso([(.21, 0, 0), (.44, 0, 0)], .022, 12), '#7a4e2a', 'bor', ao=False); m.ad(cso([(.42, 0, 0), (.62, 0, 0)], .028, 12), '#c8963a', 'fem', ao=False); [m.ad(cso([(x, 0, 0), (x + .014, 0, 0)], r, 12), '#e8c46a', 'fem', ao=False) for x, r in ((0, .021), (.21, .025), (.42, .031), (.61, .032))]; return m.kesz(sugar=0)
def kanoc(): m = Modell('kanoc'); m.ad(cso([(0, 0, 0), (.52, 0, 0)], .011, 7), '#8d6338', 'fa', ao=False); m.ad(cso(gorbe([(.50, 0, 0), (.56, .015, 0), (.60, .0, 0), (.64, .01, 0)], 7), .008, 5), '#d9c79a', 'szovet', ao=False); m.ad(gomb(.016, 8, 6), '#ff8a2a', 'lampa', t=(.65, .01, 0), ao=False); m.pont('izzo', .65, .01, 0); return m.kesz(sugar=0)
def kabat():   # a kapitány kabátjának eleje: aranygombos hajtóka, fehér nyakfodor; a mellkascsonthoz, +x előre
    m = Modell("kabat"); d = .060
    for o in (1, -1): V, F = racs([[(.020 + d, .245, .070*o), (.045 + d, .25, .108*o)], [(.105 + d, .16, .048*o), (.098 + d, .17, .118*o)], [(.142 + d, .05, .044*o), (.128 + d, .06, .118*o)], [(.142 + d, -.10, .048*o), (.128 + d, -.09, .118*o)], [(.128 + d, -.24, .054*o), (.112 + d, -.23, .120*o)]], ford=o > 0); m.ad((V, F), '#6d1519', 'szovet', ao=False, el=70); [m.ad(cso(gorbe([tuple(np.array(q) + A(.004, 0, 0)) for q in L], 12), .0075, 6), '#d8a93c', 'fem', ao=False) for L in ([(.045 + d, .25, .108*o), (.098 + d, .17, .118*o), (.128 + d, .06, .118*o), (.128 + d, -.09, .118*o), (.112 + d, -.23, .120*o)], [(.020 + d, .245, .070*o), (.105 + d, .16, .048*o), (.142 + d, .05, .044*o), (.142 + d, -.10, .048*o), (.128 + d, -.24, .054*o)])]; [m.ad(gomb(.0125, 9, 7), '#f0cf6a', 'fem', t=(.143 + d - abs(y + .02)*.06, y, .082*o), ao=False) for y in (.10, .02, -.06, -.14, -.21)]
    m.ad(racs([[(.02 + d, .245, z) for z in (-.066, 0, .066)], [(.10 + d, .16, z) for z in (-.05, 0, .05)], [(.133 + d, .05, z) for z in (-.046, 0, .046)], [(.133 + d, -.10, z) for z in (-.05, 0, .05)], [(.12 + d, -.24, z) for z in (-.056, 0, .056)]]), '#ded8c8', 'szovet', ao=False, el=70)
    for k in range(4): y = .235 - .05*k; x = .055 + .030*k + d; m.ad(nagyit(gomb(.040, 12, 7), (.70, .66, 1.12 - .07*k)), '#f4f1e8', 'szovet', t=(x, y, 0), ao=False)
    return m.kesz(sugar=0)
def mind(): return [kupa()] + pezsgo() + [erem(), tutaj(), szorfdeszka(), szorfarboc(), kalozhajo(), vitorlarud(), haromszogkalap(), hosszuhaj(), kendo(), szemkoto(), tavcso1(), kanoc(), kabat()]
if __name__ == '__main__':
    c = Csomag()
    for q in mind(): c.ad(q); print(q.info())
    print(c.ir('/tmp/mvp/pb.bin')//1024, 'KB')
