# Járművek a jóváhagyott 9. képsor szerint. 2. rész: gőzös, tengeralattjáró, periszkóp, zsűrihajó rajtágyúval, léghajó, repülő, sirály.
from hajo import *
from alap import loft, kivag, kapaszkodo, vag, ablak, surit, gorbe
from jarmuvek import felirat_oldal, lampa, BOLD, COND
SERIF = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def ablaksor(m, x0, x1, n, y, h, z, c='#1a2430', kc='#c9a35a', w=.62, tukor=True):   # ablakok kerettel egy z síkban álló falon
    L = (x1 - x0)/n
    for i in range(n): xc = x0 + L*(i + .5); m.ad(tegla(L*w + .05, h + .05, .03, .01), kc, 'fa', t=(xc, y, z), tukor=tukor, ao=False); m.ad(tegla(L*w, h, .04, .01), c, 'uveg', t=(xc, y, z + .003), tukor=tukor, ao=False)
def gozos():
    m = Modell('gozos'); T = Test(x0=-8.2, x1=8.8, B=1.95, Bt=1.35, csucs=.46, yt=1.55, ym=1.30, yo=2.05, mer=.5, tele=2.0, viz=.90); H = T.felulet(44, .12)
    def sz(P): yd = T.yd(T.t(P[:, 0])); y = P[:, 1]; a = (y < yd - .11) & (y > yd - .29); v = y < .13; return np.where(a[:, None], szin('#d3a94e'), np.where(v[:, None], szin('#a3271f'), szin('#16181b'))), None, None
    V, F = racs(H); m.ad((V, [q[::-1] for q in F]), '#16181b', 'fenyes', tukor=True, el=50, lapszin=sz); r = H[0]; m.ad(lap([tuple(q) for q in r] + [tuple(q*A(1, 1, -1)) for q in r[::-1][1:]], 0, (-1, 0, 0)), '#16181b', 'fenyes')
    X = np.linspace(T.x0 + .05, T.x1 - .05, 40); f = lambda x, z=0: float(T.yd(T.t(x))) - .02; P = [[(x, f(x), z) for z in np.linspace(-1, 1, 5)*(float(T.b(T.t(x))) - .03)] for x in X]; V, F = racs(P); m.ad((V, F), '#b98852', 'fa')
    # felépítmény: krém faburkolat ablaksorral, felső fedélzet
    m.ad(tegla(5.6, 1.55, 2.5, .05), '#f1e5c8', 'fenyes', t=(1.0, 2.15, 0)); m.ad(tegla(5.7, .22, 2.56, .04), '#8a4a26', 'fa', t=(1.0, 1.52, 0)); ablaksor(m, -1.6, 3.6, 9, 2.35, .62, 1.262); m.ad(tegla(6.1, .10, 2.95, .03), '#8a5a31', 'fa', t=(1.0, 2.97, 0)); m.ad(tegla(1.9, 1.25, 1.7, .05), '#f1e5c8', 'fenyes', t=(2.6, 3.62, 0)); ablaksor(m, 1.75, 3.45, 3, 3.78, .55, .862); m.ad(tegla(.03, .55, 1.3, .01), '#1a2430', 'uveg', t=(3.56, 3.78, 0)); m.ad(tegla(2.3, .10, 2.1, .04), '#8a5a31', 'fa', t=(2.6, 4.30, 0))
    # kémény, réz harang, szellőzők
    m.ad(forgas([(.46, 2.9), (.44, 3.2), (.40, 3.25), (.39, 5.5)], 20), '#efe0b8', 'fenyes', t=(.55, 0, 0)); m.ad(forgas([(.40, 5.5), (.42, 5.55), (.42, 6.1), (.50, 6.18), (.50, 6.32), (.40, 6.34), (.36, 6.0), (.001, 5.9)], 20), '#17191c', 'fenyes', t=(.55, 0, 0)); m.ad(forgas([(.405, 4.6), (.43, 4.62), (.43, 4.74), (.405, 4.76)], 20), '#c8963a', 'fem', t=(.55, 0, 0))
    for x, z in ((-.9, .7), (-.9, -.7), (1.4, .75)): m.ad(cso(gorbe([(x, 3.0, z), (x, 3.6, z), (x + .12, 3.78, z), (x + .30, 3.80, z)], 10), [.11]*9 + [.16, .19][:2] if False else .12, 8), '#c8963a', 'fem'); m.ad(mozg(forgas([(.12, 0), (.22, .16), (.20, .16), (.02, .02)], 12), forg((0, 0, 1), -90)), '#c8963a', 'fem', t=(x + .28, 3.80, z))
    # lapátkerekek dobozzal, mindkét oldalon forgó rész
    xk, yk, r = -3.35, 1.18, 1.62
    for o in (1, -1):
        R = m.resz('kerek' + ('J' if o > 0 else 'B'), (xk, yk, 0)); zk = 2.52*o
        for dz in (-.42, .42):
            m.ad(cso([(xk + r*.97*np.cos(a), yk + r*.97*np.sin(a), zk + dz) for a in np.arange(32)*2*np.pi/32], .055, 6, zart=True), '#c23126', 'fenyes', resz=R, ao=False); m.ad(cso([(xk + r*.55*np.cos(a), yk + r*.55*np.sin(a), zk + dz) for a in np.arange(24)*2*np.pi/24], .035, 5, zart=True), '#c23126', 'fenyes', resz=R, ao=False)
            for k in range(12): a = k*np.pi/6; m.ad(cso([(xk, yk, zk + dz), (xk + r*np.cos(a), yk + r*np.sin(a), zk + dz)], .035, 5), '#c23126', 'fenyes', resz=R, ao=False)
        for k in range(12): a = k*np.pi/6; m.ad(mozg(tegla(.40, .045, .92, .01), forg((0, 0, 1), np.degrees(a))), '#e6cf9c', 'fa', resz=R, t=(xk + r*.86*np.cos(a), yk + r*.86*np.sin(a), zk), ao=False)
        m.ad(mozg(forgas([(.001, -.55), (.17, -.55), (.17, .55), (.001, .55)], 12), forg((1, 0, 0), 90)), '#c8963a', 'fem', resz=R, t=(xk, yk, zk))
        iv = np.linspace(-.05, np.pi + .05, 26); P = [[(xk + q*np.cos(a), yk + q*np.sin(a), z*o) for (q, z) in ((1.86, 1.98), (1.86, 3.12))] for a in iv]; V, F = racs(P); m.ad((V, F if o > 0 else [g[::-1] for g in F]), '#f1e5c8', 'fenyes'); P = [[(xk + q*np.cos(a), yk + q*np.sin(a), 3.13*o) for q in (1.52, 1.90)] for a in iv]; V, F = racs(P); m.ad((V, F), '#8a4a26', 'fa', ao=False); m.ad(cso([(xk + 1.88*np.cos(a), yk + 1.88*np.sin(a), 3.14*o) for a in iv], .05, 6), '#d3a94e', 'fem', ao=False); m.ad(tegla(4.2, .08, .9, .02), '#8a5a31', 'fa', t=(xk, 1.42, 2.3*o))
    # hátsó fedélzet csíkos napellenzővel, padok, oszlopok
    n = 14
    for i in range(n): xa = -7.6 + 3.9*i/n; m.ad(lap([(xa, 3.55, -1.75), (xa + 3.9/n, 3.55, -1.75), (xa + 3.9/n, 3.78, 0), (xa + 3.9/n, 3.55, 1.75), (xa, 3.55, 1.75), (xa, 3.78, 0)], 0) if False else racs([[(xa, 3.80, -1.72), (xa, 4.02, -.9), (xa, 4.10, 0), (xa, 4.02, .9), (xa, 3.80, 1.72)], [(xa + 3.9/n, 3.80, -1.72), (xa + 3.9/n, 4.02, -.9), (xa + 3.9/n, 4.10, 0), (xa + 3.9/n, 4.02, .9), (xa + 3.9/n, 3.80, 1.72)]], ford=True), '#c5302a' if i % 2 else '#f5efe2', 'vaszon', ao=False); [m.ad(lap([(xa, 3.80, z), (xa + 3.9/n, 3.80, z), (xa + 3.9/n, 3.62, z), (xa + 1.95/n, 3.54, z), (xa, 3.62, z)], 0, (0, 0, np.sign(z))), '#c5302a' if i % 2 else '#f5efe2', 'vaszon', ao=False) for z in (-1.73, 1.73)]
    for x in (-7.5, -5.7, -3.85):
        for z in (-1.4, 1.4): b = min(1.4, float(T.b(T.t(x))) - .1); m.ad(cso([(x, f(x), b*np.sign(z)), (x, 3.83, z)], .035, 6), '#f1e5c8', 'fenyes', ao=False)
    for x in (-7.0, -5.8, -4.9): m.ad(tegla(.42, .07, 2.0, .02), '#8a5a31', 'fa', t=(x, f(x) + .42, 0)); [m.ad(tegla(.06, .42, .1), '#5d3a20', 'fa', t=(x, f(x) + .2, z)) for z in (-.8, .8)]
    # korlátok elöl, hátul és a felső fedélzeten
    for a, b in ((-8.0, -5.6), (4.0, 8.4)):
        xs = np.linspace(a, b, 12); P = [(x, f(x) + .78, float(T.b(T.t(x))) - .05) for x in xs]
        for o in (1, -1): m.ad(cso([(x, y, z*o) for x, y, z in P], .032, 6), '#f1e5c8', 'fenyes', ao=False); [m.ad(cso([(x, y - .78, z*o), (x, y, z*o)], .018, 5), '#f1e5c8', 'fenyes', ao=False) for x, y, z in P]; m.ad(cso([(x, y - .38, z*o) for x, y, z in P], .016, 5), '#f1e5c8', 'fenyes', ao=False)
    for o in (1, -1): m.ad(cso([(-1.95, 3.72, 1.38*o), (1.5, 3.72, 1.38*o)], .026, 5), '#f1e5c8', 'fenyes', ao=False); [m.ad(cso([(x, 3.0, 1.38*o), (x, 3.72, 1.38*o)], .016, 5), '#f1e5c8', 'fenyes', ao=False) for x in np.linspace(-1.95, 1.5, 12)]
    # árbocok, zászlófüzér
    for x, y in ((7.0, 5.6), (-2.6, 6.0)): m.ad(cso([(x, 1.5, 0), (x, y, 0)], [.07, .04], 8), '#8a5a31', 'fa', ao=False)
    ut = [np.array([lerp_a, 5.5 - 0*0 - .75*np.sin(np.pi*u) + .4*u, 0]) for u, lerp_a in [(u, 7.0 + (-2.6 - 7.0)*u) for u in np.linspace(0, 1, 25)]]; m.huzal(ut, '#e8e2d2', .7); cs = ['#d8322a', '#f2b51d', '#2a6bbd', '#f5f5f0', '#2f8f4e']
    for i in range(1, 24):
        p = ut[i]; m.ad(([p + A(-.15, 0, 0), p + A(.15, 0, 0), p + A(-.02, -.34, 0)], [(0, 1, 2)]), cs[i % 5], 'vaszon', hajl=lambda V, y=p[1]: np.clip((y - V[:, 1])/.34, 0, 1)*.55, ao=False)
    m.ad(cso([(-8.15, 1.6, 0), (-8.75, 3.5, 0)], .03, 6), '#8a5a31', 'fa', ao=False); m.ad(cso([(8.6, 2.1, 0), (9.7, 2.6, 0)], [.06, .03], 7), '#d3a94e', 'fem')
    zf = lambda x, y: float(T.pont(T.t(x - .12*(y - .3)*float(sima(.72, 1, T.t(x)))), y)); felirat_oldal(m, 'BALATON', .46, 5.15, .98, zf, '#e6c063', SERIF); [m.pont('u%d' % i, x, f(x) + .02, z) for i, (x, z) in enumerate(((7.35, .10), (6.55, .72), (5.75, -.35), (5.05, .95), (4.45, .30), (-7.35, .55), (-6.60, .98), (-5.90, .55), (-5.22, 1.02)))]; m.pont('kemeny', .55, 6.3, 0).pont('zaszlo', -8.72, 3.42, 0).pont('sip', .2, 4.9, 0); return m.kesz(sugar=64, tav=2.4)
def tengeralattjaro():   # kerek orrú, nedves acéltest lemezvarratokkal, toronnyal
    m = Modell('sub'); S = [(-13.4, .16, .03, .03, .03), (-12.6, .10, .40, .40, .34), (-10.6, .05, .98, 1.10, .95), (-7, .02, 1.42, 1.65, 1.58), (-2, 0, 1.58, 1.9, 1.84), (4, 0, 1.60, 1.9, 1.86), (7.6, 0, 1.55, 1.82, 1.78), (9.8, -.02, 1.36, 1.6, 1.54), (11.3, -.05, 1.02, 1.2, 1.14), (12.2, -.08, .62, .74, .70), (12.65, -.10, .28, .32, .30), (12.78, -.10, .03, .03, .03)]; VF = surit(loft(S, 48, 6, e=2.15), .8); m.ad(VF, lambda V: szin('#46525c') + (.022*np.sin(V[:, 0]*3.93)*np.sin(V[:, 1]*5 + V[:, 2]*3))[:, None], 'fenyes', el=70); X = [q[0] for q in S]; al = lambda x, a: ((np.interp(x, X, [q[2] if np.sin(a) > 0 else q[3] for q in S])*1.006*np.sin(a) + np.interp(x, X, [q[1] for q in S])), np.interp(x, X, [q[4] for q in S])*1.006*np.cos(a))
    for x in np.arange(-12, 12.2, 1.6): m.huzal([(x, *al(x, a)) for a in np.linspace(-.3, np.pi + .3, 25)], '#2b343b', .8)
    for a in (.42, .95, np.pi - .42, np.pi - .95): m.huzal([(x, *al(x, a)) for x in np.linspace(-12.2, 12.1, 40)], '#2b343b', .7)
    D = .56; m.ad(loft([(-9.0, .86, .02, .05, .2, 4), (-7.6, .98, .12, .16, .52, 4), (-2, 1.04 + .0, .62, .1, .66, 4), (6.2, 1.04, .62, .1, .70, 4), (8.0, 1.0, .58, .1, .5, 4), (9.0, .95, .40, .05, .2, 4)], 20, 3), '#3d474f', 'matt', el=45)
    m.ad(surit(loft([(-2.5, 1.1 + D, 1.9, .1, .05, 2.4), (-2.05, 1.1 + D, 2.05, .1, .54, 2.6), (.2, 1.1 + D, 2.1, .1, .74, 2.6), (1.5, 1.1 + D, 2.1, .1, .60, 2.5), (2.08, 1.1 + D, 2.0, .1, .10, 2.3)], 30, 4), .5), '#43505a', 'fenyes', el=50); m.ad(tegla(2.7, .07, .90, .03), '#2b343b', 'matt', t=(-.1, 3.16 + D, 0)); [m.huzal([(-2.15, y + D, .50*o), (-1.0, y + D, .70*o), (.2, y + D, .755*o), (1.3, y + D, .65*o), (1.9, y + D, .32*o)], '#2b343b', .8) for y in (1.55, 2.95) for o in (1, -1)]
    for o in (1, -1): m.ad(cso(gorbe([(-1.7, 3.72 + D, .36*o), (0, 3.78 + D, .62*o), (1.3, 3.76 + D, .46*o), (1.78, 3.74 + D, 0)], 16), .026, 6), '#c3cad0', 'fem', ao=False); [m.ad(cso([(x, 3.15 + D, z*o), (x, 3.74 + D, z*o)], .018, 5), '#c3cad0', 'fem', ao=False) for x, z in ((-1.7, .35), (-.6, .57), (.5, .59), (1.35, .44))]
    m.ad(cso([(-1.1, 3.1 + D, 0), (-1.1, 6.0 + D, 0)], [.10, .085], 12), '#8a949c', 'fem', ao=False); m.ad(cso(gorbe([(-1.1, 5.95 + D, 0), (-1.08, 6.14 + D, 0), (-.92, 6.20 + D, 0), (-.78, 6.20 + D, 0)], 8), .125, 12), '#6b757d', 'fem', ao=False); m.ad(mozg(nagyit(gomb(.10, 12, 8), (1, .35, 1)), forg((0, 0, 1), -90)), '#bfe3ff', 'uveg', t=(-.76, 6.20 + D, 0)); m.ad(cso([(-1.7, 3.1 + D, .12), (-1.7, 5.1 + D, .12)], .035, 6), '#8a949c', 'fem', ao=False)
    for a, b in ((2.6, 8.4), (-8.4, -2.9)): xs = np.linspace(a, b, 8); [m.ad(cso([(x, 1.5, .55*o), (x, 2.2, .55*o)], .018, 5), '#c3cad0', 'fem', ao=False) for x in xs for o in (1, -1)]; [(m.huzal([(x, 2.2, .55*o) for x in xs], '#dfe5ea', .9), m.huzal([(x, 1.88, .55*o) for x in xs], '#dfe5ea', .7)) for o in (1, -1)]
    for x in (4.5, -5.0): m.ad(forgas([(.001, 0), (.36, 0), (.36, .10), (.30, .14), (.001, .14)], 18), '#2f383f', 'matt', t=(x, 1.62, 0))
    for o in (1, -1): m.ad(lap([(-11.2, .55, .9*o), (-12.4, .55, 2.2*o), (-12.9, .55, 2.2*o), (-12.6, .55, .3*o)] if o < 0 else [(-12.6, .55, .3), (-12.9, .55, 2.2), (-12.4, .55, 2.2), (-11.2, .55, .9)], .09, (0, 1, 0)), '#3d4851', 'fenyes')
    m.ad(lap([(-11.4, .6, -.06), (-12.4, 2.6, -.06), (-13.1, 2.6, -.06), (-13.1, .2, -.06)], .12, (0, 0, 1)), '#3d4851', 'fenyes')
    felirat_oldal(m, 'U-27', .66, .1, 1.92 + D, lambda x, y: .745, '#e3e8ec', BOLD, ki=.03); m.pont('torony', .2, 3.20 + D, 0); return m.kesz(sugar=64, tav=2.0)
def periszkop():
    m = Modell('periszkop'); m.ad(cso(gorbe([(0, -1.6, 0), (0, 0, 0), (0, 1.35, 0), (.03, 1.55, 0), (.18, 1.70, 0), (.40, 1.74, 0), (.52, 1.74, 0)], 26), .155, 14), '#737c84', 'fem', el=60); m.ad(mozg(forgas([(.15, 0), (.20, .02), (.20, .14), (.15, .16)], 16), forg((0, 0, 1), -90)), '#5b646c', 'fem', t=(.42, 1.74, 0)); m.ad(mozg(nagyit(gomb(.145, 14, 9), (1, .35, 1)), forg((0, 0, 1), -90)), '#bfe3ff', 'uveg', t=(.57, 1.74, 0)); m.ad(forgas([(.155, .3), (.18, .32), (.18, .42), (.155, .44)], 16), '#5b646c', 'fem'); m.ad(forgas([(.155, 1.0), (.18, 1.02), (.18, 1.10), (.155, 1.12)], 16), '#5b646c', 'fem'); m.pont('szem', .6, 1.74, 0); return m.kesz(sugar=32, tav=.8)
def zsurihajo():
    m = Modell('zsuri'); T = Test(x0=-5.6, x1=6.0, B=1.75, Bt=1.55, csucs=.44, yt=1.25, ym=1.22, yo=1.85, mer=.5, tele=2.25, viz=.86); H = T.felulet(38, .20)
    def sz(P): y = P[:, 1]; v = (y < .20) & (y > .04); return np.where(v[:, None], szin('#1d3a78'), np.where((y <= .04)[:, None], szin('#232d38'), szin('#f4f6f7'))), None, None
    V, F = racs(H); m.ad((V, [q[::-1] for q in F]), '#f4f6f7', 'fenyes', tukor=True, el=50, lapszin=sz); r = H[0]; m.ad(lap([tuple(q) for q in r] + [tuple(q*A(1, 1, -1)) for q in r[::-1][1:]], 0, (-1, 0, 0)), '#f4f6f7', 'fenyes'); f = fedelzet(m, T, -5.3, -2.6, 1.2, .72, '#e6d9bd', n=26, dom=.04, teak='#c39a63')
    # kabin, kormányállás tetővel
    P = []
    for y, x0, x1, w in ((0, -2.6, 2.6, 1.22), (.55, -2.6, 2.35, 1.20), (.98, -2.55, 1.7, 1.12), (1.04, -2.55, 1.6, 1.10)): P.append([(x0, y + 1.2, w), (x0 + .2, y + 1.2, w), (x1 - .7, y + 1.2, w), (x1 - .2, y + 1.2, w*.78), (x1, y + 1.2, w*.4), (x1 + .02, y + 1.2, 0)])
    ab = lambda q: np.minimum.reduce([q[:, 1] - 1.62, 2.08 - q[:, 1], q[:, 0] + 2.3, np.abs(((q[:, 0] + 2.6) % .92) - .46)*-1 + .38, q[:, 2] - .5]); VF = vag(surit(racs(P), .2), ab); m.ad(VF, '#f4f6f7', 'fenyes', tukor=True, el=45, lapszin=lambda q: (np.where((ab(q) > 0)[:, None], szin('#101a26'), szin('#f4f6f7')), np.where(ab(q) > 0, ANYAG['uveg'], ANYAG['fenyes']), None)); m.ad(lap([(-2.6, 1.2, -1.22), (-2.6, 1.2, 1.22), (-2.55, 2.24, 1.1), (-2.55, 2.24, -1.1)], 0, (-1, 0, 0)), '#eef1f3', 'fenyes'); m.ad(lap([(-2.55, 2.24, -1.10), (-2.55, 2.24, 1.10), (.9, 2.24, 1.10), (1.4, 2.24, .86), (1.6, 2.24, .44), (1.6, 2.24, -.44), (1.4, 2.24, -.86), (.9, 2.24, -1.10)], 0), '#f4f6f7', 'fenyes')
    m.ad(loft([(-3.6, 3.86, .02, .03, 1.15, 4), (-3.45, 3.86, .07, .05, 1.28, 4), (-.2, 3.90, .09, .05, 1.28, 4), (.5, 3.88, .02, .03, 1.05, 3.4)], 28), '#f4f6f7', 'fenyes', el=45)
    for x in (-3.3, -1.4, .2):
        for z in (-1.1, 1.1): m.ad(cso([(x, 1.25 if x < -2.6 else 2.24, z), (x, 3.86, z)], .03, 6), '#dfe5ea', 'fem', ao=False)
    m.ad(mozg(tegla(.04, .62, 2.0, .02), forg((0, 0, 1), 14)), '#17222e', 'uveg', t=(.38, 2.58, 0)); m.ad(tegla(.45, .62, .9, .06), '#f4f6f7', 'fenyes', t=(.05, 2.55, 0))
    # árboc zászlókkal
    xa = -1.0; m.ad(cso([(xa, 3.9, 0), (xa, 7.6, 0)], [.05, .03], 8), '#c9d0d6', 'fem', ao=False); m.ad(cso([(xa, 6.6, -.6), (xa, 6.6, .6)], .02, 5), '#c9d0d6', 'fem', ao=False); m.ad(forgas([(.001, 0), (.22, .02), (.24, .1), (.001, .17)], 14), '#f4f6f7', 'fenyes', t=(-2.4, 3.95, .3))
    for x, z in ((-3.0, .8), (-3.0, -.8)): m.ad(cso([(x, 3.9, z), (x - .1, 6.0, z)], .012, 4), '#f4f6f7', 'fem', ao=False)
    ut = [A(xa + .06 + 3.4*u, 7.45 - 4.9*u - .35*np.sin(np.pi*u), 0) for u in np.linspace(0, 1, 9)]; m.huzal(ut, '#e8ecef', .7); mint = [('#1f5fa8', '#f5f5f0', 'k'), ('#f2c11c', '#1f5fa8', 'v'), ('#d8322a', '#f5f5f0', 'n'), ('#f5f5f0', '#d8322a', 'k'), ('#1f5fa8', '#f2c11c', 'v'), ('#d8322a', '#f2c11c', 'x')]
    for i, (a, b, t) in enumerate(mint):
        p = ut[i + 1] + A(-.02, -.05, 0); w, h = .52, .42
        for q in range(4):
            for s_ in range(4): jo = {'k': (q + s_) % 2 == 0, 'v': q < 2, 'n': q in (1, 2) and s_ in (1, 2), 'x': q == s_ or q == 3 - s_}[t]; m.ad(racs([[(p[0] - w*(q + d)/4, p[1] - h*(s_ + e)/4, 0) for e in (0, 1)] for d in (0, 1)]), a if jo else b, 'vaszon', hajl=lambda V, x=p[0]: np.clip((x - V[:, 0])/w, 0, 1)*.6, ao=False, el=80)
    # rajtágyú az orron: réz cső, állvány
    ya = float(T.yd(T.t(3.9))) + .04; m.ad(cso([(3.75, ya, 0), (3.75, ya + .72, 0)], [.16, .10], 10), '#7a5a2a', 'fem'); M = forg((0, 0, 1), 14); m.ad(mozg(forgas([(.001, -.72), (.10, -.72), (.16, -.66), (.17, -.2), (.145, -.15), (.15, .1), (.115, .15), (.105, .85), (.14, .88), (.14, .98), (.085, .98), (.08, .6), (.001, .6)], 16, 'x'), M), '#c8963a', 'fem', t=(3.75, ya + .92, 0)); m.ad(tegla(.5, .10, .5, .02), '#7a5a2a', 'fa', t=(3.75, ya + .04, 0))
    # korlát, ütközők, létra
    for a, b in ((2.4, 5.6), (-5.4, -2.7)):
        xs = np.linspace(a, b, 8); P = [(x, float(T.yd(T.t(x))) + .72, float(T.b(T.t(x))) - .06) for x in xs]
        for o in (1, -1): m.ad(cso([(x, y, z*o) for x, y, z in P], .024, 6), '#dfe5ea', 'fem', ao=False); [m.ad(cso([(x, y - .72, z*o), (x, y, z*o)], .018, 5), '#dfe5ea', 'fem', ao=False) for x, y, z in P]; m.huzal([(x, y - .34, z*o) for x, y, z in P], '#dfe5ea', .6)
    m.ad(cso(gorbe([(5.6, 2.45, .50), (6.05, 2.52, .2), (6.1, 2.52, -.2), (5.6, 2.45, -.50)], 10), .024, 6), '#dfe5ea', 'fem', ao=False)
    for x in (-3.8, -1.2, 1.6): z = float(T.b(T.t(x))) + .13; m.ad(nagyit(gomb(.16, 12, 8), (1, 2.4, 1)), '#f4f6f7', 'tomlo', t=(x, .72, z), tukor=True); m.huzal([(x, 1.1, z), (x, 1.35, z - .1)], '#dfe5ea', .8, tukor=True)
    zf = lambda x, y: float(T.pont(T.t(x - .20*(y - .3)*float(sima(.72, 1, T.t(x)))), y)); felirat_oldal(m, 'ZSŰRI', .40, 2.9, .72, zf, '#1d3a78', BOLD); m.pont('zaszlo', xa, 7.3, 0).pont('agyu', 4.70, ya + 1.16, 0).pont('agyus', 3.0, ya, 0).pont('ho', .5, 2.24, 0); return m.kesz(sugar=72, tav=2.2)
def leghajo():
    m = Modell('leghajo'); S = [(-8.0, 0, .02, .02, .02), (-7.4, 0, .55, .55, .55), (-6.0, 0, 1.12, 1.12, 1.12), (-3.5, 0, 1.78, 1.78, 1.78), (0, 0, 2.10, 2.10, 2.10), (3.5, 0, 2.02, 2.02, 2.02), (6.0, 0, 1.55, 1.55, 1.55), (7.4, 0, .90, .90, .90), (8.0, 0, .35, .35, .35), (8.15, 0, .02, .02, .02)]; VF = surit(loft(S, 56, 6), .45); leghajo.V = np.asarray(VF[0] if isinstance(VF, (tuple, list)) else VF, float).reshape(-1, 3); fa = lambda P: P[:, 1] + 1.46; fb = lambda P: -1.02 - P[:, 1]; f1 = lambda P: np.minimum(fa(P), fb(P)); n16 = 16
    def sz(P): return np.where((f1(P) > 0)[:, None], szin('#1f3f86'), szin('#ece7da')), None, None
    m.ad(vag(VF, fa, fb), '#ece7da', 'szovet', el=70, lapszin=sz)
    for k in range(n16): a = (k + .5)*2*np.pi/n16; ut = [(x, 1.004*r*np.sin(a), 1.004*r*np.cos(a)) for x, r in zip(np.linspace(-7.2, 7.8, 24), np.interp(np.linspace(-7.2, 7.8, 24), [s[0] for s in S], [s[2] for s in S]))]; m.huzal(ut, '#8f8a7c', .35)
    for x in np.linspace(-6, 6.8, 9): r = float(np.interp(x, [s[0] for s in S], [s[2] for s in S]))*1.004; m.huzal([(x, r*np.sin(a), r*np.cos(a)) for a in np.linspace(0, 2*np.pi, 33)], '#8f8a7c', .35)
    for k in range(4):
        a = k*np.pi/2 + 0; M = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); m.ad(mozg(lap([(-4.9, 1.0, -.05), (-6.6, 2.35, -.05), (-7.9, 2.45, -.05), (-7.7, .3, -.05)], .10, (0, 0, 1)), M), '#ece7da', 'szovet'); m.ad(mozg(lap([(-6.95, 2.38, -.06), (-7.9, 2.46, -.06), (-7.72, .5, -.06), (-6.8, 1.0, -.06)], .12, (0, 0, 1)), M), '#1f3f86', 'szovet')
    m.ad(loft([(-2.0, -2.45, .32, .05, .15, 3), (-1.8, -2.45, .36, .28, .52, 3.2), (1.7, -2.45, .36, .30, .56, 3.2), (2.3, -2.42, .30, .18, .34, 2.6), (2.5, -2.40, .1, .06, .1, 2)], 26, 3), '#f1ede2', 'fenyes', el=45); ablaksor(m, -1.6, 1.6, 7, -2.36, .30, .580, kc='#d9d2c0'); m.ad(tegla(.03, .3, .5, .01), '#1a2430', 'uveg', t=(2.36, -2.33, 0))
    for o in (1, -1): m.ad(cso([(-.6, -2.3, .5*o), (-.6, -2.1, 1.25*o)], .05, 6), '#aab2b9', 'fem', ao=False); m.ad(loft([(-1.25, 0, .05, .05, .05), (-1.0, 0, .2, .2, .2), (-.3, 0, .24, .24, .24), (0, 0, .12, .12, .12)], 14, 3), '#c9ced3', 'fem', t=(-.2, -2.1, 1.35*o)); m.pont('prop' + ('J' if o > 0 else 'B'), -.14, -2.1, 1.35*o)
    zf = lambda x, y: np.interp(x, [s[0] for s in S], [s[2] for s in S])*np.sqrt(max(.01, 1 - (y/np.interp(x, [s[0] for s in S], [s[2] for s in S]))**2)); return m.kesz(sugar=48, tav=2.5)
def repulo():
    m = Modell('repulo'); S = [(-4.6, .28, .03, .03, .03), (-4.2, .24, .13, .10, .12), (-3.0, .12, .28, .24, .27), (-1.8, .02, .36, .36, .36), (2.6, 0, .37, .37, .37), (3.6, -.03, .32, .32, .32), (4.2, -.08, .20, .19, .20), (4.45, -.11, .03, .03, .03)]; f1a = lambda P: P[:, 1] + .085; f1b = lambda P: -.015 - P[:, 1]; f1 = lambda P: np.minimum(f1a(P), f1b(P)); g1 = lambda P: P[:, 0] - 3.82; g2 = lambda P: P[:, 1] - .02; g3 = lambda P: .16 - P[:, 1]; f2 = lambda P: np.minimum(g1(P), np.minimum(g2(P), g3(P))); far = lambda P: -2.9 - P[:, 0]; VF = vag(surit(loft(S, 28, 4), .25), f1a, f1b, g1, g2, g3, far)
    m.ad(VF, '#f4f6f8', 'fenyes', el=60, lapszin=lambda P: (np.where((f2(P) > 0)[:, None], szin('#14202c'), np.where((far(P) > 0)[:, None], szin('#1f4fae'), np.where((f1(P) > 0)[:, None], szin('#c5202a'), szin('#f4f6f8')))), None, None))
    for o in (1, -1):
        sz_ = lambda pts, v, c: m.ad((lambda VF: (VF[0], VF[1] if o > 0 else [q[::-1] for q in VF[1]]))(lap([(x, y, z*o) for x, y, z in pts], v)), c, 'fenyes'); sz_([(1.15, -.16, .3), (-.75, .16, 4.3), (-1.15, .17, 4.35), (-.95, -.12, 1.4), (-1.15, -.16, .3)], .07, '#e8ecf0'); sz_([(-3.4, .22, .1), (-4.25, .30, 1.45), (-4.55, .31, 1.45), (-4.3, .22, .1)], .05, '#e8ecf0'); m.ad(loft([(-.35, 0, .12, .12, .12), (0, 0, .17, .17, .17), (.55, 0, .18, .18, .18), (.7, 0, .15, .15, .15)], 14, 2), '#c9ced3', 'fem', t=(.35, -.30, 1.45*o)); m.ad(loft([(-.3, 0, .10, .10, .10), (0, 0, .15, .15, .15), (.45, 0, .16, .16, .16), (.58, 0, .13, .13, .13)], 14, 2), '#c9ced3', 'fem', t=(-.35, -.20, 2.55*o)); m.pont('hm' + ('J' if o > 0 else 'B') + '1', -.1, -.30, 1.45*o).pont('hm' + ('J' if o > 0 else 'B') + '2', -.7, -.20, 2.55*o)
    m.ad(lap([(-3.1, .35, -.035), (-4.15, 1.75, -.035), (-4.65, 1.75, -.035), (-4.35, .35, -.035)], .07, (0, 0, 1)), '#1f4fae', 'fenyes'); return m.kesz(sugar=48, tav=1.2)
def siraly():   # test és két-két szárnyrész (tő, vég) külön forog; a szárny szelvényekből álló vékony test: felül szürke, alul fehér, a hegye fekete, fehér pöttyel
    m = Modell('siraly'); m.ad(loft([(-.34, .03, .004, .004, .085), (-.27, .025, .016, .014, .075), (-.20, .015, .040, .042, .068), (-.08, .0, .068, .075, .082), (.06, .0, .080, .086, .086), (.17, .028, .066, .062, .064), (.24, .055, .054, .046, .050), (.30, .068, .046, .038, .042), (.345, .066, .026, .024, .026), (.365, .060, .010, .010, .011)], 20, 4), '#fbfbf9', 'matt', el=75)
    m.ad(loft([(.345, .060, .013, .012, .012, 2), (.395, .054, .011, .011, .009, 2), (.425, .044, .009, .012, .006, 2), (.440, .030, .003, .006, .003, 2)], 10, 3), '#eda31c', 'fenyes', ao=False); m.ad(gomb(.006, 6, 5), '#d2301e', 'fenyes', t=(.412, .032, 0), ao=False)
    for o in (1, -1): m.ad(gomb(.0085, 8, 6), '#0c0f12', 'uveg', t=(.302, .082, .038*o), ao=False)
    def szarny(S, o, R):   # S: (z, elöl x, hátul x, vastagság, y)
        n = 9; F, L = [], []
        for z, a, b, v, y in S: q = np.linspace(0, 1, n); f = np.sqrt(np.clip(q, 0, 1))*(1 - q)*2.6*v + v*.25*(1 - q); X = a + (b - a)*q; F.append([(x, y + h, z*o) for x, h in zip(X, f)]); L.append([(x, y - h*.35 + .25*v*np.sin(np.pi*p), z*o) for x, h, p in zip(X, f, q)])
        ff = lambda P: abs(P[:, 2]) - .555 - .30*np.clip(P[:, 0] + .02, -.2, .2); f1 = lambda P: .021 - np.hypot(abs(P[:, 2]) - .655, P[:, 0] + .055); f2 = lambda P: .017 - np.hypot(abs(P[:, 2]) - .70, P[:, 0] + .125); fh = lambda P: np.interp(abs(P[:, 2]), [s[0] for s in S], [s[2] for s in S]) + .016 - P[:, 0]
        def sz(also): return lambda P: (np.where(((f1(P) > 0) | (f2(P) > 0))[:, None], szin('#f8f8f6'), np.where((ff(P) > 0)[:, None], szin('#15171a'), np.where((fh(P) > 0)[:, None], szin('#fdfdfb'), szin('#fbfbf9' if also else '#b4bfc9')))), None, None)
        V, Fk = racs(F); W = vag(surit((V, Fk if o < 0 else [q[::-1] for q in Fk]), .055), ff, f1, f2, fh); m.ad(W, '#a9b4be', 'vaszon', resz=R, ao=False, lapszin=sz(False), el=80); V, Fk = racs(L); W = vag(surit((V, Fk if o > 0 else [q[::-1] for q in Fk]), .055), ff, f1, f2, fh); m.ad(W, '#f3f4f4', 'vaszon', resz=R, ao=False, lapszin=sz(True), el=80)
    for o in (1, -1):
        j = 'J' if o > 0 else 'B'; R1 = m.resz('to' + j, (.05, .045, .045*o)); R2 = m.resz('veg' + j, (.07, .045, .34*o))
        szarny([(.030, .135, -.105, .020, .045), (.10, .150, -.108, .020, .045), (.18, .168, -.092, .018, .045), (.26, .178, -.068, .016, .045), (.348, .172, -.045, .014, .045)], o, R1); szarny([(.332, .174, -.046, .014, .045), (.42, .150, -.058, .012, .045), (.51, .104, -.078, .010, .045), (.59, .050, -.104, .008, .045), (.66, -.008, -.134, .006, .045), (.715, -.066, -.160, .004, .045), (.745, -.120, -.170, .002, .045)], o, R2)
    R = m.resz('lab', (.0, -.06, 0)); [(m.ad(cso([(0, -.06, .028*o), (-.008, -.12, .028*o), (.0, -.165, .028*o)], .0065, 5), '#e39a1b', 'fenyes', resz=R, ao=False), m.ad(lap([(-.004, -.168, .028*o - .004), (.052, -.168, .028*o - .030), (.058, -.168, .028*o), (.052, -.168, .028*o + .030), (-.004, -.168, .028*o + .004)], .004, (0, 1, 0)), '#e39a1b', 'fenyes', resz=R, ao=False)) for o in (1, -1)]
    m.ad(lap([(-.30, .022, -.075), (-.30, .022, .075), (-.42, .030, .098), (-.445, .032, .0), (-.42, .030, -.098)], .006, (0, 1, 0)), '#fbfbf9', 'matt', ao=False); return m.kesz(sugar=0)
def latcso():   # kézi távcső: a két tubus +x felé néz
    m = Modell('latcso')
    for o in (1, -1): m.ad(forgas([(.020, -.075), (.026, -.07), (.024, -.02), (.034, .02), (.040, .085), (.034, .087), (.001, .080)], 12, 'x'), '#1a1d21', 'gumi', t=(0, 0, .036*o), ao=False)
    m.ad(tegla(.07, .02, .05, .006), '#2b3036', 'gumi', ao=False); return m.kesz(sugar=0)
def irotabla():
    m = Modell('irotabla'); m.ad(tegla(.24, .008, .33, .004), '#8a5a31', 'fa', ao=False); m.ad(tegla(.205, .003, .27, .001), '#fbfbf7', 'matt', t=(.004, .006, 0), ao=False); m.ad(tegla(.02, .014, .11, .004), '#b9c0c6', 'fem', t=(.105, .010, 0), ao=False); [m.ad(tegla(.004, .001, .18, 0), '#6d7a88', 'matt', t=(.06 - .024*i, .0085, .01), ao=False) for i in range(6)]; return m.kesz(sugar=0)
def ernyo():   # fehér csipkés napernyő: a nyél alja az origó
    m = Modell('ernyo'); n = 16; P = []
    for q, y in ((.02, 1.02), (.16, .995), (.32, .945), (.46, .865), (.55, .775)): P.append([(q*(1 + (.045 if (q > .5 and k % 2 == 0) else 0))*np.cos(k*2*np.pi/n), y - (.035 if (q > .5 and k % 2) else 0), q*(1 + (.045 if (q > .5 and k % 2 == 0) else 0))*np.sin(k*2*np.pi/n)) for k in range(n + 1)])
    V, F = racs(P); m.ad((V, F), '#f7f3e8', 'vaszon', ao=False, el=50); m.ad((V - A(0, .006, 0), [f[::-1] for f in F]), '#e9e2d0', 'vaszon', ao=False, el=50); m.ad(cso([(0, -.10, 0), (0, 1.06, 0)], .010, 5), '#8a5a31', 'fa', ao=False); m.ad(cso([(.55*np.cos(a), .782, .55*np.sin(a)) for a in np.arange(n)*2*np.pi/n], .010, 4, zart=True), '#ffffff', 'vaszon', ao=False)
    for k in range(8): a = k*np.pi/4; m.ad(cso([(0, .74, 0), (.40*np.cos(a), .885, .40*np.sin(a))], .004, 3), '#b9c0c6', 'fem', ao=False)
    return m.kesz(sugar=0)
# a léghajó kék csíkja a logó alatt fut (y: -1,46 … -1,02)
def leghajologo(ar, x0=-3.95, x1=3.65, a0=.16, nx=18, ny=10, ki=.022):   # az eredeti Zephyr logó a léghajó két oldalán, a burok ívére simítva; ar: magasság/szélesség
    V = leghajo.V; r = np.hypot(V[:, 1], V[:, 2]); X = np.round(V[:, 0], 2); ux = np.unique(X); R = np.array([r[X == u].max() for u in ux]); H = (x1 - x0)*ar; P = []
    for old in (1, -1):
        G = np.zeros((nx + 1, ny + 1, 8))
        for i in range(nx + 1):
            for j in range(ny + 1):
                u, v = i/nx, j/ny; x = x0 + (x1 - x0)*(u if old == 1 else 1 - u); q = float(np.interp(x, ux, R)); a = a0 + (v - .5)*H/2.08; dr = float(np.interp(x + .1, ux, R) - np.interp(x - .1, ux, R))/.2; n = np.array([-dr, np.sin(a), np.cos(a)*old]); n /= np.linalg.norm(n); G[i, j] = (x, (q + ki)*np.sin(a), (q + ki)*np.cos(a)*old, *n, u, v)
        for i in range(nx):
            for j in range(ny):
                for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j), (i + 1, j + 1), (i, j + 1)): P.append(G[a, b])
    return np.array(P, np.float32)
def mind(): return [gozos(), tengeralattjaro(), periszkop(), zsurihajo(), leghajo(), repulo(), siraly(), latcso(), irotabla(), ernyo()]
if __name__ == '__main__':
    import time; t = time.time(); c = Csomag()
    for m in mind(): c.ad(m); print(m.info(), round(time.time() - t, 1), 'mp')
    print(c.ir('/tmp/mvp/pb.bin')//1024, 'KB')
