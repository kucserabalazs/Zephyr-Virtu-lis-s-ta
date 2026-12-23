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
    for i in range(n): xa = -7.6 + 3.9*i/n; m.ad(lap([(xa, 3.55, -1.75), (xa + 3.9/n, 3.55, -1.75), (xa + 3.9/n, 3.78, 0), (xa + 3.9/n, 3.55, 1.75), (xa, 3.55, 1.75), (xa, 3.78, 0)], 0) if False else racs([[(xa, 3.52, -1.72), (xa, 3.74, -.9), (xa, 3.82, 0), (xa, 3.74, .9), (xa, 3.52, 1.72)], [(xa + 3.9/n, 3.52, -1.72), (xa + 3.9/n, 3.74, -.9), (xa + 3.9/n, 3.82, 0), (xa + 3.9/n, 3.74, .9), (xa + 3.9/n, 3.52, 1.72)]], ford=True), '#c5302a' if i % 2 else '#f5efe2', 'vaszon', ao=False); [m.ad(lap([(xa, 3.52, z), (xa + 3.9/n, 3.52, z), (xa + 3.9/n, 3.34, z), (xa + 1.95/n, 3.26, z), (xa, 3.34, z)], 0, (0, 0, np.sign(z))), '#c5302a' if i % 2 else '#f5efe2', 'vaszon', ao=False) for z in (-1.73, 1.73)]
    for x in (-7.5, -5.7, -3.85):
        for z in (-1.4, 1.4): b = min(1.4, float(T.b(T.t(x))) - .1); m.ad(cso([(x, f(x), b*np.sign(z)), (x, 3.55, z)], .035, 6), '#f1e5c8', 'fenyes', ao=False)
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
    zf = lambda x, y: float(T.pont(T.t(x - .12*(y - .3)*float(sima(.72, 1, T.t(x)))), y)); felirat_oldal(m, 'BALATON', .46, 5.15, .98, zf, '#e6c063', SERIF); m.pont('kemeny', .55, 6.3, 0).pont('zaszlo', -8.72, 3.42, 0).pont('sip', .2, 4.9, 0); return m.kesz(sugar=64, tav=2.4)
def tengeralattjaro():
    m = Modell('sub'); S = [(-13, -.55, .05, .05, .05), (-12, -.45, .35, .4, .4), (-9.5, -.25, .85, 1.0, 1.0), (-6, -.12, 1.12, 1.4, 1.5), (0, -.10, 1.20, 1.5, 1.7), (6, -.12, 1.15, 1.45, 1.62), (9.2, -.2, .95, 1.15, 1.25), (10.8, -.3, .62, .75, .8), (11.6, -.4, .22, .26, .28), (11.8, -.42, .03, .03, .03)]; m.ad(loft(S, 40, 5, e=2.3), lambda V: szin('#3b434a') + .018*np.sin(V[:, 0]*9.5)[:, None], 'nedves', el=60)
    m.ad(loft([(-9.0, 1.02, .02, .05, .2, 4), (-7.5, 1.08, .12, .1, .62, 4), (6.2, 1.08, .12, .1, .70, 4), (7.6, 1.0, .02, .05, .25, 4)], 20, 3), '#2e353b', 'matt', el=45)
    m.ad(loft([(-2.4, 1.1, 1.9, .1, .05, 2.4), (-2.0, 1.1, 2.05, .1, .52, 2.6), (.2, 1.1, 2.1, .1, .72, 2.6), (1.5, 1.1, 2.1, .1, .58, 2.5), (2.05, 1.1, 2.0, .1, .10, 2.3)], 26, 4), lambda V: szin('#39424a') + .02*np.sin(V[:, 1]*14)[:, None], 'nedves', el=50); m.ad(tegla(2.6, .06, .86, .03), '#20262b', 'matt', t=(-.1, 3.16, 0))
    for o in (1, -1): m.ad(cso(gorbe([(-1.7, 3.72, .35*o), (0, 3.78, .60*o), (1.3, 3.76, .44*o), (1.75, 3.74, 0)], 16), .022, 6), '#aeb6bd', 'fem', ao=False); [m.ad(cso([(x, 3.15, z*o), (x, 3.74, z*o)], .016, 5), '#aeb6bd', 'fem', ao=False) for x, z in ((-1.7, .34), (-.6, .55), (.5, .57), (1.35, .42))]
    m.ad(cso([(-1.1, 3.1, 0), (-1.1, 6.0, 0)], [.09, .075], 10), '#6c757d', 'fem', ao=False); m.ad(cso(gorbe([(-1.1, 5.95, 0), (-1.08, 6.12, 0), (-.92, 6.18, 0), (-.80, 6.18, 0)], 8), .11, 10), '#4a5259', 'fem', ao=False); m.ad(cso([(-1.7, 3.1, .12), (-1.7, 5.1, .12)], .03, 6), '#6c757d', 'fem', ao=False)
    for a, b in ((2.6, 8.8), (-9.0, -2.8)): xs = np.linspace(a, b, 9); [m.ad(cso([(x, .95, .55*o), (x, 1.62, .55*o)], .014, 5), '#aeb6bd', 'fem', tukor=False, ao=False) for x in xs for o in (1, -1)]; [m.huzal([(x, 1.62, .55*o) for x in xs], '#c6ced4', .7) for o in (1, -1)]
    for x in (4.5, -5.0): m.ad(forgas([(.001, 0), (.36, 0), (.36, .10), (.30, .14), (.001, .14)], 18), '#2a3036', 'matt', t=(x, 1.18, 0))
    felirat_oldal(m, 'U-27', .62, .1, 1.95, lambda x, y: .72, '#c6cdd2', BOLD, ki=.03); m.pont('torony', .2, 3.19, 0); return m.kesz(sugar=64, tav=2.0)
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
    m = Modell('leghajo'); S = [(-8.0, 0, .02, .02, .02), (-7.4, 0, .55, .55, .55), (-6.0, 0, 1.12, 1.12, 1.12), (-3.5, 0, 1.78, 1.78, 1.78), (0, 0, 2.10, 2.10, 2.10), (3.5, 0, 2.02, 2.02, 2.02), (6.0, 0, 1.55, 1.55, 1.55), (7.4, 0, .90, .90, .90), (8.0, 0, .35, .35, .35), (8.15, 0, .02, .02, .02)]; VF = surit(loft(S, 48, 5), .6); f1 = lambda P: .34 - abs(P[:, 1] + .10); n16 = 16
    def sz(P): return np.where((f1(P) > 0)[:, None], szin('#1f3f86'), szin('#ece7da')), None, None
    m.ad(vag(VF, f1), '#ece7da', 'szovet', el=70, lapszin=sz)
    for k in range(n16): a = (k + .5)*2*np.pi/n16; ut = [(x, 1.004*r*np.sin(a), 1.004*r*np.cos(a)) for x, r in zip(np.linspace(-7.2, 7.8, 24), np.interp(np.linspace(-7.2, 7.8, 24), [s[0] for s in S], [s[2] for s in S]))]; m.huzal(ut, '#8f8a7c', .35)
    for x in np.linspace(-6, 6.8, 9): r = float(np.interp(x, [s[0] for s in S], [s[2] for s in S]))*1.004; m.huzal([(x, r*np.sin(a), r*np.cos(a)) for a in np.linspace(0, 2*np.pi, 33)], '#8f8a7c', .35)
    for k in range(4):
        a = k*np.pi/2 + 0; M = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); m.ad(mozg(lap([(-4.9, 1.0, -.05), (-6.6, 2.35, -.05), (-7.9, 2.45, -.05), (-7.7, .3, -.05)], .10, (0, 0, 1)), M), '#ece7da', 'szovet'); m.ad(mozg(lap([(-6.95, 2.38, -.06), (-7.9, 2.46, -.06), (-7.72, .5, -.06), (-6.8, 1.0, -.06)], .12, (0, 0, 1)), M), '#1f3f86', 'szovet')
    m.ad(loft([(-2.0, -2.45, .32, .05, .15, 3), (-1.8, -2.45, .36, .28, .52, 3.2), (1.7, -2.45, .36, .30, .56, 3.2), (2.3, -2.42, .30, .18, .34, 2.6), (2.5, -2.40, .1, .06, .1, 2)], 26, 3), '#f1ede2', 'fenyes', el=45); ablaksor(m, -1.6, 1.6, 7, -2.36, .30, .545, kc='#f1ede2'); m.ad(tegla(.03, .3, .5, .01), '#1a2430', 'uveg', t=(2.36, -2.33, 0))
    for o in (1, -1): m.ad(cso([(-.6, -2.3, .5*o), (-.6, -2.1, 1.25*o)], .05, 6), '#aab2b9', 'fem', ao=False); m.ad(loft([(-1.25, 0, .05, .05, .05), (-1.0, 0, .2, .2, .2), (-.3, 0, .24, .24, .24), (0, 0, .12, .12, .12)], 14, 3), '#c9ced3', 'fem', t=(-.2, -2.1, 1.35*o)); m.pont('prop' + ('J' if o > 0 else 'B'), -.14, -2.1, 1.35*o)
    zf = lambda x, y: np.interp(x, [s[0] for s in S], [s[2] for s in S])*np.sqrt(max(.01, 1 - (y/np.interp(x, [s[0] for s in S], [s[2] for s in S]))**2)); return m.kesz(sugar=48, tav=2.5)
def repulo():
    m = Modell('repulo'); S = [(-4.6, .28, .03, .03, .03), (-4.2, .24, .13, .10, .12), (-3.0, .12, .28, .24, .27), (-1.8, .02, .36, .36, .36), (2.6, 0, .37, .37, .37), (3.6, -.03, .32, .32, .32), (4.2, -.08, .20, .19, .20), (4.45, -.11, .03, .03, .03)]; f1 = lambda P: .035 - abs(P[:, 1] + .05); f2 = lambda P: np.minimum(P[:, 0] - 3.82, np.minimum(P[:, 1] - .02, .16 - P[:, 1])); far = lambda P: -2.9 - P[:, 0]; VF = vag(surit(loft(S, 24, 4), .3), f1, f2, far)
    m.ad(VF, '#f4f6f8', 'fenyes', el=60, lapszin=lambda P: (np.where((f2(P) > 0)[:, None], szin('#14202c'), np.where((far(P) > 0)[:, None], szin('#1f4fae'), np.where((f1(P) > 0)[:, None], szin('#c5202a'), szin('#f4f6f8')))), None, None))
    for o in (1, -1):
        sz_ = lambda pts, v, c: m.ad((lambda VF: (VF[0], VF[1] if o > 0 else [q[::-1] for q in VF[1]]))(lap([(x, y, z*o) for x, y, z in pts], v)), c, 'fenyes'); sz_([(1.15, -.16, .3), (-.75, .16, 4.3), (-1.15, .17, 4.35), (-.95, -.12, 1.4), (-1.15, -.16, .3)], .07, '#e8ecf0'); sz_([(-3.4, .22, .1), (-4.25, .30, 1.45), (-4.55, .31, 1.45), (-4.3, .22, .1)], .05, '#e8ecf0'); m.ad(loft([(-.35, 0, .12, .12, .12), (0, 0, .17, .17, .17), (.55, 0, .18, .18, .18), (.7, 0, .15, .15, .15)], 14, 2), '#c9ced3', 'fem', t=(.35, -.30, 1.45*o)); m.ad(loft([(-.3, 0, .10, .10, .10), (0, 0, .15, .15, .15), (.45, 0, .16, .16, .16), (.58, 0, .13, .13, .13)], 14, 2), '#c9ced3', 'fem', t=(-.35, -.20, 2.55*o)); m.pont('hm' + ('J' if o > 0 else 'B') + '1', -.1, -.30, 1.45*o).pont('hm' + ('J' if o > 0 else 'B') + '2', -.7, -.20, 2.55*o)
    m.ad(lap([(-3.1, .35, -.035), (-4.15, 1.75, -.035), (-4.65, 1.75, -.035), (-4.35, .35, -.035)], .07, (0, 0, 1)), '#1f4fae', 'fenyes'); return m.kesz(sugar=48, tav=1.2)
def siraly():   # test és két-két szárnyrész (tő, vég) külön forog
    m = Modell('siraly'); m.ad(loft([(-.30, .02, .01, .01, .05), (-.22, .02, .03, .02, .07), (-.10, .0, .06, .06, .075), (.05, .0, .075, .08, .08), (.18, .03, .06, .06, .06), (.26, .06, .055, .045, .05), (.32, .065, .035, .03, .032), (.35, .06, .012, .012, .012)], 16, 3), lambda V: np.where((V[:, 0:1] < -.20), szin('#f5f6f7'), szin('#fbfbfa')), 'matt', el=70); m.ad(cso([(.335, .06, 0), (.395, .052, 0), (.415, .040, 0)], [.014, .011, .004], 6), '#e8a317', 'fenyes', ao=False); [m.ad(gomb(.0075, 6, 5), '#0c0f12', 'uveg', t=(.29, .085, .040*o), ao=False) for o in (1, -1)]
    for o in (1, -1):
        R1 = m.resz('to' + ('J' if o > 0 else 'B'), (.05, .045, .045*o)); R2 = m.resz('veg' + ('J' if o > 0 else 'B'), (.07, .045, .34*o)); c1 = lambda V: np.where((abs(V[:, 2:3]) > .58), szin('#15181b'), szin('#b9c2ca'))
        P = [[(x0 + (x1 - x0)*q, .045 + h*np.sin(np.pi*min(1, q*1.2)), z*o) for q in np.linspace(0, 1, 5)] for z, x0, x1, h in ((.04, .14, -.10, .018), (.14, .16, -.09, .016), (.25, .165, -.055, .014), (.345, .155, -.03, .012))]; V, F = racs(P); m.ad((V, F), '#b9c2ca', 'matt', resz=R1, ao=False)
        P = [[(x0 + (x1 - x0)*q, .045 + h*np.sin(np.pi*min(1, q*1.2)), z*o) for q in np.linspace(0, 1, 5)] for z, x0, x1, h in ((.335, .156, -.03, .012), (.45, .12, -.06, .010), (.56, .05, -.10, .008), (.66, -.04, -.15, .005), (.72, -.13, -.17, .002))]; V, F = racs(P); m.ad((V, F), '#b9c2ca', 'matt', resz=R2, ao=False, lapszin=lambda P: (np.where((abs(P[:, 2]) > .56)[:, None], szin('#15181b'), szin('#b9c2ca')), None, None))
    R = m.resz('lab', (.0, -.06, 0)); [m.ad(cso([(0, -.06, .025*o), (-.02, -.15, .025*o), (.03, -.155, .025*o)], .006, 4), '#e8a317', 'fenyes', resz=R, ao=False) for o in (1, -1)]; return m.kesz(sugar=0)
def mind(): return [gozos(), tengeralattjaro(), periszkop(), zsurihajo(), leghajo(), repulo(), siraly()]
if __name__ == '__main__':
    import time; t = time.time(); c = Csomag()
    for m in mind(): c.ad(m); print(m.info(), round(time.time() - t, 1), 'mp')
    print(c.ir('/tmp/mvp/pb.bin')//1024, 'KB')
