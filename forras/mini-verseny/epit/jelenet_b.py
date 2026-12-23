# B csoport (13. és 18. képsor): kite-os felszerelése, hőlégballon, komp autókkal, biciklivel
from hajo import *
from alap import loft, kivag, kapaszkodo, vag, ablak, surit, gorbe
from jarmuvek import felirat_oldal, lampa, BOLD, COND
from jarmuvek2 import ablaksor
from jelenet_a import sg, vek
def szuper(a, e): c, s = np.cos(a), np.sin(a); return np.sign(c)*np.abs(c)**(2/e), np.sign(s)*np.abs(s)**(2/e)
# ---------- kite ----------
def sarkany():   # felfújható sárkány: +y a zsinóroktól elfelé, +x a belépőél felé, z a fesztáv
    m = Modell('sarkany'); R, A0 = 2.05, np.radians(80); na, b = '#ee5a1e', '#f5f3ee'
    def sz(s): a = s*A0; ch = 1.55*(1 - .56*abs(s)**2.3); return .55 - .62*abs(s)**2.1, ch, A(0, R*(np.cos(a) - 1), R*np.sin(a)), A(0, np.cos(a), np.sin(a))
    def pt(s, p, e=0): x, ch, k, n = sz(s); return k + A(x - ch*p, 0, 0) + n*(.17*ch*np.sin(np.pi*min(1, p**.62))*(1 - .30*p) + e)
    S = np.linspace(-1, 1, 33); Q = [0, .05, .11, .18, .30, .44, .58, .72, .86, .94, 1]
    def ls(P):
        s = np.arctan2(P[:, 2], P[:, 1] + R)/A0; x0 = .55 - .62*np.abs(s)**2.1; ch = 1.55*(1 - .56*np.abs(s)**2.3); p = (x0 - P[:, 0])/ch; k = np.floor((s + 1)*4 - 1e-6).astype(int); f = (p > .18) & (p < .86) & (k % 2 == 1) & (np.abs(s) < .8); c = np.where(f[:, None], szin(b), szin(na)); c = np.where(((p > .94) | (np.abs(s) > .93))[:, None], szin('#c93f10'), c); return c, None, None
    m.ad(racs([[pt(s, q) for q in Q] for s in S]), na, 'vaszon', lapszin=ls, ao=False, el=60, hajl=lambda V: np.clip((.0 - V[:, 0])/1.0, 0, 1)*.35)
    r = [.092 - .050*abs(s)**1.5 for s in S]; m.ad(cso([pt(s, 0) - sz(s)[3]*.045 for s in S], r, 10), '#d9470f', 'tomlo', ao=False, el=70); m.ad(cso([pt(s, 0) - sz(s)[3]*.045 + A(.004, 0, 0) for s in S[13:20]], [q*1.02 for q in r[13:20]], 10), '#1c222a', 'tomlo', ao=False, el=70)
    for s in (-.72, -.42, -.14, .14, .42, .72): m.ad(cso([pt(s, q, -.050) for q in np.linspace(.04, .90, 8)], np.linspace(.040, .024, 8), 8), '#20262e', 'tomlo', ao=False, el=70)
    for s, n in ((.98, 'J'), (-.98, 'B')): m.pont('el' + n, *pt(s, .06)).pont('hat' + n, *pt(s, .93)); m.pont('kan' + n, *pt(s*.55, .0)); m.pont('kam' + n, *pt(s*.78, .0))
    return m.kesz(sugar=0)
def kitedeszka():   # kétirányú deszka: +x a menetirány, tappancsok, pántok, uszonyok, fogantyú
    m = Modell('kitedeszka'); L, B = .70, .212; X = np.linspace(-1, 1, 25); w = lambda u: B*(1 - .10*u*u)*(1 - abs(u)**9)**.5*.999 + .001; h = lambda u: .052*u*u
    def ls(P):
        u = P[:, 0]/L; v = P[:, 2]/B; d = u*1.6 + v*.55; k = np.floor(d*2.2 + .5).astype(int); a = (k % 3 == 0); c = np.where(a[:, None], szin('#17588f'), szin('#d6d92f')); c = np.where(((k % 3) == 1)[:, None], szin('#2f9e8f'), c); c = np.where((np.abs(v) > .93)[:, None], szin('#12161b'), c); return c, None, None
    for y, f in ((.011, False), (-.011, True)): V, F = racs([[(u*L, h(u) + y - .006*(q*q), w(u)*q) for q in np.linspace(-1, 1, 9)] for u in X]); V, F = vag((V, F), *[(lambda P, kk=kk: (P[:, 0]/L*1.6 + P[:, 2]/B*.55) - (kk - .5)/2.2) for kk in range(-4, 6)], lambda P: P[:, 2] - .93*B, lambda P: P[:, 2] + .93*B); m.ad((V, [g[::-1] for g in F] if not f else F), '#d6d92f', 'fenyes', lapszin=ls, ao=False, el=50)
    m.ad(cso([(u*L, h(u) - .006, w(u)) for u in X] + [(u*L, h(u) - .006, -w(u)) for u in X[::-1]], .011, 6, zart=True), '#12161b', 'gumi', ao=False)
    for x in (-.27, .27): m.ad(tegla(.115, .026, .30, .012), '#2b3036', 'gumi', t=(x, h(x/L) + .024, 0), ao=False); m.ad(tegla(.10, .018, .10, .008), '#d6d92f', 'gumi', t=(x, h(x/L) + .040, .09), ao=False); P = gorbe([(x, .012, -.115), (x + .01, .075, -.085), (x + .015, .108, 0), (x + .01, .075, .085), (x, .012, .115)], 12); m.ad(mozg(racs([[p + A(d, 0, 0) for p in P] for d in (-.036, .036)]), None, t=(0, .03, 0)), '#1b2026', 'szovet', ao=False)
    m.ad(cso(gorbe([(-.07, .012, 0), (-.05, .060, 0), (.05, .060, 0), (.07, .012, 0)], 10), .011, 6), '#1b2026', 'gumi', ao=False)
    for x in (-.60, .60):
        for z in (-.13, .13): s = np.sign(x); m.ad(lap([(x + s*.03, -.0, z - .004), (x - s*.055, -.0, z - .004), (x - s*.045, -.048, z - .004), (x + s*.005, -.055, z - .004)], .008, (0, 0, 1)), '#12161b', 'fenyes', t=(0, h(x/L) - .012, 0), ao=False)
    m.pont('lE', .27, .075, 0).pont('lH', -.27, .075, 0).pont('szel', .05, .0, .212); return m.kesz(sugar=0)
def kitebar():   # irányítórúd: z mentén; a középső zsinór +y felé
    m = Modell('kitebar'); m.ad(cso([(0, 0, z) for z in np.linspace(-.27, .27, 9)], [.015, .017, .0165, .0165, .0165, .0165, .0165, .017, .015], 9), '#23282e', 'gumi', ao=False); m.ad(cso([(0, 0, -.24), (0, 0, -.05)], .0178, 9), '#d6401a', 'gumi', ao=False); m.ad(cso([(0, 0, .05), (0, 0, .24)], .0178, 9), '#d9d32c', 'gumi', ao=False)
    for o in (1, -1): m.ad(loft([(-.035, 0, .010, .010, .010), (0, 0, .022, .022, .022), (.055, 0, .016, .016, .016), (.08, 0, .005, .005, .005)], 10, 2), '#e8762a', 'tomlo', m=forg((0, 1, 0), -90*o), t=(0, .0, .265*o), ao=False)
    m.ad(cso([(0, -.24, 0), (0, .50, 0)], .0075, 6), '#c9302a', 'szovet', ao=False); m.ad(cso(gorbe([(0, -.24, 0), (.0, -.27, .035), (.0, -.32, .0), (.0, -.27, -.035), (0, -.24, 0)], 14), .012, 6), '#c4202a', 'gumi', ao=False); m.ad(tegla(.03, .07, .035, .01), '#1b2026', 'gumi', t=(0, .50, 0), ao=False); m.pont('kozep', 0, .52, 0).pont('J', 0, 0, .27).pont('B', 0, 0, -.27).pont('hurok', 0, -.30, 0); return m.kesz(sugar=0)
def trapez():   # derékheveder horoggal, a medencecsonthoz rögzítve (+x előre)
    m = Modell('trapez'); a = np.arange(28)*2*np.pi/28; V, F = racs([[((.128 + b)*np.cos(q) - .005, y, (.182 + b)*np.sin(q)) for q in a] for y, b in ((.035, .0), (.045, .014), (.10, .018), (.155, .014), (.165, .0))], zart_v=True); m.ad((V, [f[::-1] for f in F]), '#b3202a', 'szovet', ao=False, el=60); V, F = racs([[((.128 + b)*np.cos(q) - .005, y, (.182 + b)*np.sin(q)) for q in a] for y, b in ((.080, .0175), (.088, .021), (.112, .021), (.120, .0175))], zart_v=True); m.ad((V, [f[::-1] for f in F]), '#17191d', 'szovet', ao=False, el=60)
    m.ad(tegla(.018, .05, .20, .008), '#c4ccd3', 'fem', t=(.150, .10, 0), ao=False); m.ad(cso(gorbe([(.155, .085, 0), (.20, .080, 0), (.205, .115, 0), (.185, .13, 0)], 9), .009, 6), '#d5dce2', 'fem', ao=False); m.pont('horog', .20, .10, 0); return m.kesz(sugar=0)
# ---------- hőlégballon ----------
def kosarfon(m, prof, n, c1, c2, sx, sz, e=4.0, v=.030):   # lekerekített téglalap alakú vesszőfonat
    a = np.arange(n)*2*np.pi/n; px, pz = szuper(a, e)
    for j, (k, y) in enumerate(prof): hu = v*.42*np.cos(a*n/4 + (j % 2)*np.pi); P = [[((sx*k)*px[i] + (hu[i] + v*np.cos(q))*np.cos(a[i]), y + v*np.sin(q), (sz*k)*pz[i] + (hu[i] + v*np.cos(q))*np.sin(a[i])) for i in range(n)] for q in (-1.45, -.5, .5, 1.45)]; V, F = racs(P, zart_v=True); m.ad((V, [q[::-1] for q in F]), c1 if j % 2 else c2, 'fa', el=70, ao=False)
def ballon():   # a kosár feneke az origó; 10,4 m magas
    m = Modell('ballon'); Y = [0, .30, .65, 1.05, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.4, 4.8, 5.2, 5.6, 5.95, 6.25, 6.5, 6.7, 6.85, 6.95, 7.0]; ry = sg(Y, [0, .6, 1.4, 2.4, 3.4, 4.2, 5.0, 5.7, 6.3, 6.75, 6.95, 7.0], [.95, 1.40, 2.06, 2.70, 3.08, 3.18, 3.02, 2.60, 1.92, 1.08, .42, .02]); y0, ng, k = 3.98, 16, 5; n = ng*k; cs = [szin(c) for c in ('#c2202b', '#f4ecdb', '#f0a21c', '#f4ecdb')]; a = np.arange(n)*2*np.pi/n
    P = [[(r*(1 + .045*np.sin(np.pi*((i % k)/k))*min(1, r/1.2))*np.cos(a[i]), y0 + y, r*(1 + .045*np.sin(np.pi*((i % k)/k))*min(1, r/1.2))*np.sin(a[i])) for i in range(n)] for y, r in zip(Y, ry)]; V, F = racs(P, zart_v=True)
    def ls(C): g = np.floor((np.arctan2(C[:, 2], C[:, 0]) % (2*np.pi))/(2*np.pi)*ng + 1e-6).astype(int) % ng; return np.array([cs[q % 4] for q in g]), None, None
    m.ad((V, [f[::-1] for f in F]), '#ffffff', 'ballon', lapszin=ls, el=45); W = [[(q*np.cos(t), y0 + h, q*np.sin(t)) for t in a] for h, q in ((.0, .955), (-.18, .925), (-.36, .90))]; V, F = racs(W, zart_v=True); m.ad((V, F), '#ffffff', 'ballon', lapszin=ls, el=45); m.ad(cso([(.955*np.cos(t), y0, .955*np.sin(t)) for t in a[::2]], .022, 6, zart=True), '#8a1a20', 'szovet', ao=False); m.ad(cso([(.90*np.cos(t), y0 - .36, .90*np.sin(t)) for t in a[::2]], .016, 6, zart=True), '#5d3a20', 'szovet', ao=False)
    for g in range(ng): t = g*2*np.pi/ng; m.huzal([(r*1.004*np.cos(t), y0 + y, r*1.004*np.sin(t)) for y, r in zip(Y, ry)], '#5a2a20', .55)
    for y in (.65, 1.5, 2.5, 3.5, 4.4, 5.2, 5.95): i = Y.index(y); m.huzal([(P[i][j % n][0]*1.003, P[i][j % n][1], P[i][j % n][2]*1.003) for j in range(0, n + 1, 1)], '#5a3a2a', .28)
    # keret, égő, tartórudak, kötelek
    fx, fz, fy = .40, .30, 2.42; m.ad(cso([(fx, fy, fz), (-fx, fy, fz), (-fx, fy, -fz), (fx, fy, -fz)], .026, 8, zart=True), '#8d949b', 'fem', ao=False)
    for sx in (1, -1):
        for sz_ in (1, -1): m.ad(cso([(.68*sx, 1.02, .47*sz_), (fx*sx, fy, fz*sz_)], .024, 7), '#7a5230', 'bor', ao=False); [m.huzal([(fx*sx, fy, fz*sz_), (.90*np.cos(t), y0 - .35, .90*np.sin(t))], '#c9b48c', .95) for t in (np.arctan2(sz_, sx) + d for d in (-.55, -.18, .18, .55))]
    m.ad(cso([(-fx, fy, 0), (fx, fy, 0)], .02, 6), '#8d949b', 'fem', ao=False)
    for z in (-.0,): m.ad(forgas([(.001, 0), (.10, .0), (.125, .03), (.125, .30), (.145, .33), (.145, .36), (.12, .36), (.10, .33), (.001, .30)], 18), '#b98a3a', 'fem', t=(0, fy + .02, z), ao=False); [m.ad(cso([(.135*np.cos(q), fy + h + .012*q/6.28, .135*np.sin(q)) for q in np.linspace(0, 2*np.pi, 17)], .011, 5), '#d9b266', 'fem', ao=False) for h in (.09, .14, .19, .24)]; m.ad(cso(gorbe([(.06, fy, 0), (.10, fy - .18, .05), (.10, fy - .42, .08)], 8), .010, 5), '#20242a', 'gumi', ao=False); m.ad(tegla(.03, .13, .03, .01), '#c4202a', 'gumi', t=(.10, fy - .46, .08), ao=False)
    # kosár
    yk = np.linspace(.03, 1.04, 20); kosarfon(m, [(1 + .035*(y/1.04) - .02*np.sin(np.pi*y/1.04), y) for y in yk], 56, '#a8713a', '#855425', .74, .53)
    aa = np.arange(40)*2*np.pi/40; px, pz = szuper(aa, 4.0); m.ad(cso([(.775*px[i], 1.075, .56*pz[i]) for i in range(40)], .048, 9, zart=True), '#6b3f1e', 'bor', ao=False, el=60); m.ad(cso([(.755*px[i], .02, .545*pz[i]) for i in range(40)], .036, 8, zart=True), '#4d2c16', 'bor', ao=False, el=60); V, F = racs([[(.70*px[i]*q, y, .49*pz[i]*q) for i in range(40)] for y, q in ((1.06, 1), (.10, .97), (.08, .01))], zart_v=True); m.ad((V, F), '#4a2f18', 'matt', el=50); m.ad(lap([(.70*px[i], .015, .50*pz[i]) for i in range(40)], 0, (0, -1, 0)), '#3a2412', 'matt', ao=False)
    for x, z in ((-.60, .60), (.60, .60), (-.84, 0), (.84, 0), (-.60, -.60), (.60, -.60)): m.ad(loft([(0, 0, .02, .02, .02), (.05, 0, .035, .035, .035), (.09, 0, .085, .085, .085), (.20, 0, .115, .115, .115), (.30, 0, .110, .110, .110), (.35, 0, .05, .05, .05)], 14, 3), '#cbbd9d', 'szovet', m=forg((0, 0, 1), -90), t=(x*1.03, .92, z*1.06), ao=False); m.ad(cso(gorbe([(x*.96, 1.10, z*.96), (x*1.03, 1.02, z*1.05), (x*1.03, .90, z*1.06)], 7), .010, 5), '#e2d6ba', 'szovet', ao=False)
    m.pont('ego', 0, fy + .36, 0).pont('szaj', 0, y0, 0).pont('teteje', 0, y0 + 7, 0).pont('fogo', .10, fy - .46, .08); m.kesz(sugar=40, tav=1.2)
    b = m.M == ANYAG['ballon']; h = (m.P[:, 1] - y0)/7.0; m.AO = np.where(b, np.clip(np.exp(-np.clip(h, 0, 1)*3.3)*.98 + .04, 0, 1), m.AO).astype(np.float32); return m
# ---------- komp ----------
def auto():   # kis, kerekded városi autó az 1960-as évek stílusában; +x az eleje; tint 1: a fényezés
    m = Modell('auto'); f = '#ffffff'
    also = loft([(-1.50, .54, .10, .08, .46, 3), (-1.44, .55, .21, .19, .60, 3.4), (-1.20, .57, .27, .26, .665, 4), (-.6, .57, .29, .28, .685, 4.4), (.2, .57, .29, .28, .69, 4.4), (.85, .565, .27, .28, .68, 4.2), (1.25, .55, .24, .25, .65, 3.8), (1.45, .53, .18, .18, .58, 3.2), (1.52, .52, .09, .08, .44, 3)], 30, 3); m.ad(also, f, 'fenyes', tint=1, el=60)
    K = surit(loft([(-1.16, .82, .03, .05, .50, 3), (-1.02, .84, .20, .10, .56, 3.2), (-.80, .85, .36, .12, .585, 3.6), (-.40, .86, .455, .13, .60, 3.8), (0, .86, .45, .13, .60, 3.8), (.32, .85, .37, .12, .59, 3.6), (.58, .84, .20, .10, .57, 3.2), (.76, .82, .03, .05, .52, 3)], 30, 3), .16)
    o1 = ablak(-.80, -.27, .885, 1.175); o2 = ablak(-.20, .44, .885, 1.175); fr = lambda P: np.minimum(P[:, 1] - .895, np.minimum(P[:, 0] - (.44 - .0*(P[:, 1])), .50 - np.abs(P[:, 2]))); ha = lambda P: np.minimum(np.minimum(P[:, 1] - .90, -.90 - P[:, 0]), .42 - np.abs(P[:, 2])); K = vag(K, o1, o2, fr, ha)
    def ls(C): g = ((o1(C) > 0) | (o2(C) > 0)) & (np.abs(C[:, 2]) > .43) | (fr(C) > 0) | (ha(C) > 0); return np.where(g[:, None], szin('#16222e'), szin(f)), np.where(g, ANYAG['uveg'], ANYAG['fenyes']), np.where(g, 0, 1)
    m.ad(K, f, 'fenyes', tint=1, lapszin=ls, el=55)
    for x in (-.88, .90):
        for o in (1, -1): m.ad(forgas([(.001, -.085), (.20, -.085), (.265, -.07), (.285, -.03), (.285, .03), (.265, .07), (.20, .085), (.17, .070), (.001, .070)], 22, 'z') if o > 0 else nagyit(forgas([(.001, -.085), (.20, -.085), (.265, -.07), (.285, -.03), (.285, .03), (.265, .07), (.20, .085), (.17, .070), (.001, .070)], 22, 'z'), (1, 1, 1)), '#17191c', 'gumi', t=(x, .285, .60*o), ao=False); m.ad(kifele(*forgas([(.001, -.01), (.185, -.01), (.185, .012), (.15, .030), (.06, .036), (.001, .038)], 20, 'z')) if o > 0 else kifele(*nagyit(forgas([(.001, -.01), (.185, -.01), (.185, .012), (.15, .030), (.06, .036), (.001, .038)], 20, 'z'), (1, 1, -1))), '#dfe4e8', 'fem', t=(x, .285, .676*o), ao=False); m.ad(cso([(x + .325*np.cos(q), .285 + .325*np.sin(q), .655*o) for q in np.linspace(.12, np.pi - .12, 14)], .020, 6), f, 'fenyes', tint=1, ao=False)
    m.ad(cso(gorbe([(1.44, .36, -.60), (1.56, .36, -.40), (1.58, .36, 0), (1.56, .36, .40), (1.44, .36, .60)], 14), .035, 7), '#d9dfe4', 'fem', ao=False); m.ad(cso(gorbe([(-1.42, .38, -.60), (-1.54, .38, -.40), (-1.56, .38, 0), (-1.54, .38, .40), (-1.42, .38, .60)], 14), .035, 7), '#d9dfe4', 'fem', ao=False)
    for o in (1, -1): m.ad(forgas([(.001, .05), (.075, .035), (.092, 0), (.098, -.01), (.098, -.05)], 16, 'x') if False else mozg(forgas([(.098, -.05), (.098, -.01), (.092, 0), (.075, .035), (.001, .05)], 16), forg((0, 0, 1), -90)), '#fff4d6', 'lampa', t=(1.495, .62, .42*o), ao=False); m.ad(cso([(1.50, .62 + .102*np.cos(q), .42*o + .102*np.sin(q)) for q in np.arange(18)*2*np.pi/18], .016, 6, zart=True), '#dfe4e8', 'fem', ao=False); m.ad(mozg(forgas([(.10, -.12), (.104, .0)], 18), forg((0, 0, 1), -90)), f, 'fenyes', tint=1, t=(1.49, .62, .42*o), ao=False); m.ad(tegla(.04, .12, .08, .015), '#c4202a', 'fenyes', t=(-1.47, .60, .47*o), ao=False); m.ad(cso([(-1.15, .66, .672*o), (1.25, .66, .672*o)], .010, 5), '#dfe4e8', 'fem', ao=False); m.ad(tegla(.12, .022, .02, .006), '#e6eaee', 'fem', t=(-.30, .74, .694*o), ao=False); m.ad(cso([(.50, .90, .60*o), (.56, .96, .69*o)], .008, 5), '#dfe4e8', 'fem', ao=False); m.ad(gomb(.045, 9, 7), '#dfe4e8', 'fem', t=(.56, .97, .70*o), ao=False)
    m.ad(tegla(.015, .09, .30, .004), '#f4f6f7', 'fenyes', t=(1.575, .46, 0), ao=False); m.ad(tegla(.02, .06, .42, .01), '#23282e', 'matt', t=(1.515, .55, 0), ao=False); return m.kesz(sugar=48, tav=1.2)
def bicikli():   # a két kerék talaja y = 0
    m = Modell('bicikli'); r = .33; xk = (-.50, .50); T = lambda *p: tuple((q[0], q[1], 0) for q in p); c = '#1f6f78'
    for x in xk: m.ad(cso([(x + r*np.cos(a), r + r*np.sin(a), 0) for a in np.arange(26)*2*np.pi/26], .017, 6, zart=True), '#17191c', 'gumi', ao=False); m.ad(cso([(x + (r - .026)*np.cos(a), r + (r - .026)*np.sin(a), 0) for a in np.arange(26)*2*np.pi/26], .008, 5, zart=True), '#cfd5da', 'fem', ao=False); [m.huzal([(x, r, 0), (x + (r - .03)*np.cos(a), r + (r - .03)*np.sin(a), 0)], '#cfd5da', .55) for a in np.arange(14)*2*np.pi/14]; m.ad(mozg(forgas([(.022, -.05), (.022, .05)], 8), forg((1, 0, 0), 90)), '#cfd5da', 'fem', t=(x, r, 0), ao=False)
    B, S, H, H2 = (-.06, .29), (-.19, .80), (.33, .80), (.37, .66)
    for a, b in ((B, S), (S, H), (B, H2), (H, H2), (B, (xk[0], r)), (S, (xk[0], r)), (H2, (xk[1], r))): m.ad(cso(T(a, b), .0165, 7), c, 'fenyes', ao=False)
    m.ad(cso(T(S, (-.21, .90)), .012, 6), '#cfd5da', 'fem', ao=False); m.ad(loft([(-.15, 0, .012, .012, .062), (-.06, .01, .025, .02, .062), (.05, .0, .02, .02, .028), (.13, 0, .010, .010, .014)], 12, 2), '#3a2418', 'bor', t=(-.21, .915, 0), ao=False); m.ad(cso(gorbe([(.27, .99, -.24), (.33, .97, -.12), (.32, .95, 0), (.33, .97, .12), (.27, .99, .24)], 12), .012, 6), '#cfd5da', 'fem', ao=False); m.ad(cso(T(H, (.32, .95)), .013, 6), '#cfd5da', 'fem', ao=False)
    for o in (1, -1): m.ad(cso([(.27, .99, .24*o), (.20, .985, .27*o)], .016, 6), '#3a2418', 'bor', ao=False); m.ad(cso([(B[0], B[1], .05*o), (B[0] + .10*o, B[1] - .12*o, .06*o)], .010, 5), '#cfd5da', 'fem', ao=False); m.ad(tegla(.09, .02, .07, .004), '#17191c', 'gumi', t=(B[0] + .10*o, B[1] - .12*o, .10*o), ao=False)
    m.ad(mozg(forgas([(.001, -.006), (.085, -.006), (.085, .006), (.001, .006)], 18), forg((1, 0, 0), 90)), '#aeb6bd', 'fem', t=(B[0], B[1], .035), ao=False); m.ad(tegla(.28, .16, .20, .02), '#b98348', 'fa', t=(.52, .86, 0), ao=False); return m.kesz(sugar=0)
def kurt():   # sárgaréz kürt: a fúvóka az origó, +x felé szól
    m = Modell('kurt'); m.ad(nagyit(forgas([(.016, 0), (.018, .012), (.010, .03), (.011, .30), (.016, .46), (.028, .56), (.052, .63), (.095, .68), (.100, .682), (.090, .676), (.045, .62), (.012, .50)], 20, 'x'), (1, 1, 1)), '#d8a436', 'fem', ao=False, el=60); m.V0 = None; m.ad(cso(gorbe([(.10, 0, 0), (.13, -.05, 0), (.24, -.06, 0), (.36, -.05, 0), (.39, 0, 0)], 12), .008, 6), '#d8a436', 'fem', ao=False); return m.kesz(sugar=0)
def komp():   # balatoni autós komp: kék test, két rámpa, felső sétafedélzet, kormányállás hátul (bal oldalt)
    m = Modell('komp'); L, B, fy = 8.6, 2.45, 1.02; X = np.linspace(-L, L, 37); fen = lambda x: -.55 + 1.15*float(sima(.80, 1.0, abs(x)/L)); b = lambda x: B*(1 - .06*float(sima(.86, 1, abs(x)/L))); kek, feh = '#1d4f93', '#f1f4f6'
    P = [[(x, y, z) for y, z in ((fy + .16, b(x)), (fy + .02, b(x) + .03), (fy - .10, b(x) + .03), (fy - .14, b(x)), (.30, b(x)*.995), (.12, b(x)*.985), (min(.10, max(fen(x) + .02, fen(x)*.4)), b(x)*.96), (fen(x), b(x)*.80), (fen(x) - .02, 0))] for x in X]
    def ls(C): y = C[:, 1]; a = (y > fy - .13); v = (y < .12); return np.where(a[:, None], szin(feh), np.where(v[:, None], szin('#8c2420'), szin(kek))), None, None
    V, F = racs(P); m.ad((V, F), kek, 'fenyes', tukor=True, lapszin=ls, el=40)
    for s in (1, -1): Q = P[-1] if s > 0 else P[0]; m.ad(lap([tuple(q) for q in Q[:-1]] + [(q[0], q[1], -q[2]) for q in Q[:-1][::-1]], 0, (s, 0, 0)), feh, 'fenyes', el=30)
    m.ad(tegla(2*L - .1, .06, 2*B - .1, .01), '#59636c', 'matt', t=(0, fy - .02, 0)); [m.ad(tegla(1.4, .012, .10), '#f2c31a', 'fenyes', t=(x, fy + .018, 0), ao=False) for x in np.arange(-6.2, 6.5, 2.1)]
    # rámpák: rácsos acéllap, felhúzva; hidraulikus karral
    for s, fok, h, c in ((-1, 24, 2.35, '#3b5f8e'), (1, 20, 2.15, '#dfe4e8')):
        M = forg((0, 0, 1), -fok*s); p0 = A((L - .02)*s, fy + .02, 0); m.ad(tegla(.10, h, 2*B - .25, .02), c, 'fenyes', m=M, t=tuple(p0 + M @ A(0, h/2, 0)))
        for k in range(9): m.ad(tegla(.05, .05, 2*B - .45, .0), '#aab3bb' if s > 0 else '#2c4b74', 'fem', m=M, t=tuple(p0 + M @ A(.07*s, .22 + k*(h - .4)/8, 0)), ao=False); m.ad(tegla(.05, .05, 2*B - .45, .0), '#8b949c', 'fem', m=M, t=tuple(p0 + M @ A(-.07*s, .22 + k*(h - .4)/8, 0)), ao=False)
        for o in (1, -1): m.ad(tegla(.16, h, .09, .02), feh, 'fenyes', m=M, t=tuple(p0 + M @ A(0, h/2, (B - .10)*o))); m.ad(tegla(.34, 2.05, .16, .03), feh, 'fenyes', t=((L - .75)*s, fy + 1.0, (B - .08)*o)); m.ad(cso([((L - .75)*s, fy + 1.95, (B - .08)*o), tuple(p0 + M @ A(-.05*s, h*.78, (B - .16)*o))], .035, 6), '#c4ccd3', 'fem', ao=False)
    # mellvéd, korlát az autófedélzeten
    for o in (1, -1):
        m.ad(tegla(3.7, .82, .07, .02), feh, 'fenyes', t=(-5.75, fy + .52, (B - .04)*o)); m.ad(tegla(.9, .82, .07, .02), feh, 'fenyes', t=(6.95, fy + .52, (B - .04)*o))
        for y in (.32, .62, .92): m.ad(cso([(-3.9, fy + y, (B - .04)*o), (6.5, fy + y, (B - .04)*o)], .024, 6), feh, 'fenyes', ao=False)
        for x in np.linspace(-3.9, 6.5, 12): m.ad(cso([(x, fy + .10, (B - .04)*o), (x, fy + .92, (B - .04)*o)], .022, 6), feh, 'fenyes', ao=False)
    # alsó felépítmény hátul, oszlopok, felső fedélzet
    fd = 3.62; m.ad(tegla(1.7, fd - fy - .1, 2.6, .04), feh, 'fenyes', t=(-6.45, (fd + fy)/2, -.4)); ablaksor(m, -7.1, -5.8, 2, 2.65, .55, .91, kc='#8d99a5', tukor=False); m.ad(tegla(.62, 1.75, .03, .02), '#c9d2d9', 'fenyes', t=(-6.0, 1.95, .915))
    for o in (1, -1):
        for x0, x1 in ((-5.2, -5.2), (-1.9, -1.9), (1.7, 1.7)): m.ad(tegla(.20, fd - fy, .20, .03), feh, 'fenyes', t=(x0, (fd + fy)/2, (B - .22)*o))
        m.ad(lap([(5.0, fy, 0), (5.45, fy, 0), (6.45, fd, 0), (5.75, fd, 0)], .16, (0, 0, 1)), feh, 'fenyes', t=(0, 0, (B - .30)*o - .08)); m.ad(lap([(-7.55, fy, 0), (-7.15, fy, 0), (-6.7, fd, 0), (-7.35, fd, 0)], .16, (0, 0, 1)), feh, 'fenyes', t=(0, 0, (B - .30)*o - .08))
    m.ad(tegla(13.9, .20, 2*B - .10, .05), feh, 'fenyes', t=(-.45, fd, 0)); m.ad(tegla(13.7, .03, 2*B - .3, .0), '#7f8b86', 'matt', t=(-.45, fd + .115, 0)); m.ad(tegla(13.95, .07, 2*B - .04, .02), kek, 'fenyes', t=(-.45, fd - .09, 0))
    fd2 = fd + .13; zr = B - .14; X2 = np.linspace(-7.3, 6.4, 17)
    for o in (1, -1):
        for y in (.36, .70, 1.04): m.ad(cso([(-7.3, fd2 + y, zr*o), (6.4, fd2 + y, zr*o)], .020 if y < 1 else .028, 6), feh, 'fenyes', ao=False)
        for x in X2: m.ad(cso([(x, fd2, zr*o), (x, fd2 + 1.04, zr*o)], .020, 6), feh, 'fenyes', ao=False)
    for x in (-7.3, 6.4):
        for y in (.36, .70, 1.04): m.ad(cso([(x, fd2 + y, -zr), (x, fd2 + y, zr)], .020 if y < 1 else .028, 6), feh, 'fenyes', ao=False)
        for z in np.linspace(-zr, zr, 7)[1:-1]: m.ad(cso([(x, fd2, z), (x, fd2 + 1.04, z)], .018, 5), feh, 'fenyes', ao=False)
    for x, y, z in ((-6.6, fd2 + .55, zr + .05), (-1.2, fd2 + .55, zr + .05), (2.6, fd2 + .55, zr + .05), (5.5, fd2 + .55, zr + .05), (-6.9, fy + .55, B + .02)):
        R = .31; a = np.arange(24)*2*np.pi/24; V, F = cso([(x + R*np.cos(q), y + R*np.sin(q), z) for q in a], .075, 8, zart=True); m.ad((V, F), '#ef5a1c', 'fenyes', ao=False, lapszin=lambda C, x=x, y=y: (np.where(((np.degrees(np.arctan2(C[:, 1] - y, C[:, 0] - x)) + 8 + 360) % 90 < 18)[:, None], szin('#f6f7f8'), szin('#ef5a1c')), None, None)); m.ad(cso([(x + R*1.22*np.cos(q), y + R*1.22*np.sin(q), z + .02) for q in a[::2]], .008, 4, zart=True), '#f3f0e4', 'szovet', ao=False)
    # kormányállás: előredőlő ablakok, tető, radar, árboc, lámpák
    x0, x1, zz = -5.55, -2.75, 1.45; y0, y1, y2 = fd2, fd2 + .98, fd2 + 2.02; m.ad(tegla(x1 - x0, y1 - y0, 2*zz, .04), feh, 'fenyes', t=((x0 + x1)/2, (y0 + y1)/2, 0)); ki = .20
    also = [(x0, -zz), (x1, -zz), (x1, zz), (x0, zz)]; fel = [(x0 - ki, -zz - ki), (x1 + ki, -zz - ki), (x1 + ki, zz + ki), (x0 - ki, zz + ki)]
    for i, nn in ((0, 4), (1, 4), (2, 4), (3, 4)):
        a0, a1 = also[i], also[(i + 1) % 4]; b0, b1 = fel[i], fel[(i + 1) % 4]; pa = lambda u, v: A(a0[0] + (a1[0] - a0[0])*u, y1, a0[1] + (a1[1] - a0[1])*u)*(1 - v) + A(b0[0] + (b1[0] - b0[0])*u, y2, b0[1] + (b1[1] - b0[1])*u)*v
        cp = pa(.5, .5) - A((x0 + x1)/2, (y1 + y2)/2, 0); V = np.array([pa(0, 0), pa(1, 0), pa(1, 1), pa(0, 1)]); fn = np.cross(V[1] - V[0], V[2] - V[0]); m.ad((V, [(0, 1, 2, 3)] if np.dot(fn, cp) > 0 else [(3, 2, 1, 0)]), '#1b2a38', 'uveg', ao=False)
        for u in np.linspace(0, 1, nn): m.ad(cso([pa(u, 0), pa(u, 1)], .042, 6), feh, 'fenyes', ao=False)
        m.ad(cso([pa(0, 0), pa(1, 0)], .045, 6), feh, 'fenyes', ao=False)
    m.ad(tegla(x1 - x0 + .75, .16, 2*zz + .75, .06), feh, 'fenyes', t=((x0 + x1)/2, y2 + .07, 0)); m.ad(tegla(x1 - x0 + .79, .05, 2*zz + .79, .02), kek, 'fenyes', t=((x0 + x1)/2, y2 + .02, 0)); yt = y2 + .15
    for o in (1, -1): m.ad(cso([(x0 - .1, yt + .55, (zz + .15)*o), (x1 + .1, yt + .55, (zz + .15)*o)], .020, 6), feh, 'fenyes', ao=False); [m.ad(cso([(x, yt, (zz + .15)*o), (x, yt + .55, (zz + .15)*o)], .016, 5), feh, 'fenyes', ao=False) for x in np.linspace(x0 - .1, x1 + .1, 6)]
    m.ad(cso([(-3.35, yt, .2), (-3.35, yt + 1.0, .2)], .06, 8), feh, 'fenyes', ao=False); rr = m.resz('radar', (-3.35, yt + 1.08, .2)); m.ad(tegla(.10, .12, 1.25, .04), feh, 'fenyes', resz=rr, t=(-3.35, yt + 1.10, .2), ao=False); m.ad(tegla(.03, .05, 1.10, .01), '#c4202a', 'fenyes', resz=rr, t=(-3.29, yt + 1.10, .2), ao=False)
    m.ad(cso([(-4.95, yt, 0), (-4.95, yt + 2.35, 0)], [.055, .03], 8), feh, 'fenyes', ao=False); m.ad(cso([(-4.95, yt + 1.7, -.7), (-4.95, yt + 1.7, .7)], .022, 6), feh, 'fenyes', ao=False); lampa(m, -4.95, yt + 2.40, 0, .06); lampa(m, -4.95, yt + 1.78, .68, .045, '#ffd9a0'); lampa(m, -4.95, yt + 1.78, -.68, .045, '#ffd9a0'); m.huzal([(-4.95, yt + 2.3, 0), (6.3, fd2 + 1.05, 0)], '#c9d2d9', .55)
    for x in (.2, 2.4, 4.6): m.ad(tegla(1.5, .06, .42, .02), '#b98552', 'fa', t=(x, fd2 + .44, -1.1)); m.ad(tegla(1.5, .32, .05, .02), '#b98552', 'fa', t=(x, fd2 + .72, -1.32)); [m.ad(tegla(.06, .42, .36), '#8d99a5', 'fenyes', t=(x + d, fd2 + .21, -1.1)) for d in (-.6, .6)]
    zf = lambda x, y: B + .004; felirat_oldal(m, 'TIHANY', .40, -1.3, .42, zf, '#f4f6f7', BOLD)
    m.pont('auto0', -3.15, fy + .02, .55).pont('auto1', .15, fy + .02, .55).pont('auto2', 3.45, fy + .02, .55).pont('bic', 6.25, fy + .02, 1.1).pont('zaszlo', -4.98, yt + 1.62, 0).pont('kap', -2.05, fd2, 1.05).pont('fed', 0, fd2, 1.45).pont('kemeny', -6.9, fd2 + .2, -1.4); return m.kesz(sugar=64, tav=2.2)
def mind(): return [sarkany(), kitedeszka(), kitebar(), trapez(), ballon(), auto(), bicikli(), kurt(), komp()]
if __name__ == '__main__':
    c = Csomag()
    for q in mind(): c.ad(q); print(q.info())
    print(c.ir('/tmp/mvp/pb.bin')//1024, 'KB')
