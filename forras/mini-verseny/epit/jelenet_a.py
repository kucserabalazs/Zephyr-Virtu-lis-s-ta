# Az új jelenetek modelljei (képsorok: 12–21, jóváhagyva 2026-12-23 23:20). A csoport: Optimist, hattyúk, evezős csónak, harcsa, apró kellékek.
from hajo import *
from alap import loft, kivag, kapaszkodo, vag, ablak, surit, gorbe
from jarmuvek import felirat_oldal, lampa, BOLD, COND, gumicsonak
def sg(t, T, V):   # sima görbe megadott pontokon át, tetszőleges helyen kiolvasva
    P = gorbe([(a, b, 0) for a, b in zip(T, V)], 90); o = np.argsort(P[:, 0]); return np.interp(t, P[o, 0], P[o, 1])
def vek(pts, r0, r1, n=7, s=18): P = gorbe(pts, s); return cso(P, np.linspace(r0, r1, len(P)), n)   # elvékonyodó hajlékony szál
def nyitott(m, X, b, yg, bc, yc, yk, kul, bel, vast=.03, perem='#b98552', nj=6, nb=3, has=.0, palank=0, tatc=None, orrc=None, pr=.022, anyag='fenyes', belanyag='fa', fenek=None, viz=None):   # nyitott csónaktest: kívül-belül héj, perem, tat- és orrtükör
    K, B = [], []
    for i in range(len(X)):
        k, h = [], []
        for j in range(nj + 1):
            u = j/nj; z = b[i] + (bc[i] - b[i])*u + has*np.sin(np.pi*u)*(b[i]/max(b)); y = yg[i] + (yc[i] - yg[i])*u; k.append((X[i], y, z)); h.append((X[i], y + vast*.7*u, max(0, z - vast)))
        for j in range(1, nb + 1): u = j/nb; k.append((X[i], yc[i] + (yk[i] - yc[i])*u, bc[i]*(1 - u))); h.append((X[i], yc[i] + vast*.7 + (max(yk[i] + vast, yc[i]*.0 + yk[i] + vast) - yc[i] - vast*.7)*u, max(0, bc[i] - vast)*(1 - u)))
        K.append(k); B.append(h)
    if palank:   # palánkok lépcsője: minden sorban kicsit kiugró alsó él
        Q = []
        for k in K:
            q = []
            for j in range(nj): a, c = np.array(k[j]), np.array(k[j + 1]); q += [tuple(a), tuple(c + A(0, .004, palank*(1 if c[2] > .03 else 0)))]
            q.append(k[nj]); Q.append(q + list(k[nj + 1:]))
        K = Q
    ls = None
    if fenek: ls = lambda P: (np.where((P[:, 1] < viz)[:, None], szin(fenek), szin(kul)), None, None)
    V, F = racs(K); m.ad((V, [q[::-1] for q in F]), kul, anyag, tukor=True, el=50 if not palank else 28, lapszin=ls); V, F = racs(B); m.ad((V, F), bel, belanyag, tukor=True, el=40)
    for i, c, ir in ((0, tatc, -1), (len(X) - 1, orrc, 1)):
        if c is None: continue
        k = [np.array(q) for q in K[i]]; W = [[q + A(-ir*.0, 0, 0), q*A(1, 1, -1)] for q in k]; V, F = racs(W); m.ad((V, F if ir > 0 else [q[::-1] for q in F]), c, 'fenyes', el=30, ao=False); h = [np.array(q) for q in B[i]]; V, F = racs([[q + A(-ir*.022, 0, 0), q*A(1, 1, -1) + A(-ir*.022, 0, 0)] for q in h]); m.ad((V, [q[::-1] for q in F] if ir > 0 else F), c, belanyag, el=30); m.ad(cso([tuple(k[0] + A(0, .004, 0)), tuple(k[0]*A(1, 1, -1) + A(0, .004, 0))], pr, 7), perem, 'gumi', ao=False)
    g = [(X[i], yg[i] + .004, b[i] - vast*.4) for i in range(len(X))]; m.ad(cso(g, pr, 7), perem, 'fa' if perem[1] in '789ab' else 'gumi', tukor=True, ao=False)
    return K, B
def opti():   # Optimist: 2,30 m-es gyerekhajó, lapos orr- és tattükörrel
    m = Modell('opti'); X = np.linspace(-1.15, 1.15, 19); t = (X + 1.15)/2.3; b = sg(t, [0, .25, .5, .75, 1], [.49, .555, .565, .50, .31]); bc = sg(t, [0, .25, .5, .75, 1], [.43, .475, .47, .40, .225]); yg = sg(t, [0, .3, .6, 1], [.355, .325, .335, .43]); yc = sg(t, [0, .3, .6, .85, 1], [.045, -.02, -.02, .07, .17]); yk = sg(t, [0, .3, .6, .85, 1], [.025, -.05, -.05, .045, .15])
    nyitott(m, X, b, yg, bc, yc, yk, '#f7f8f8', '#eef0f1', .028, '#2a3a52', nj=5, nb=3, has=.012, tatc='#f3f5f6', orrc='#f3f5f6', pr=.019, belanyag='fenyes')
    f = lambda x, a: float(np.interp(x, X, a)); 
    for x, y, w in ((.30, .235, .11), (.80, .315, .09)): z = f(x, b) - .03; m.ad(tegla(w, .022, 2*z, .005), '#b98552' if x < .5 else '#f1f3f4', 'fa' if x < .5 else 'fenyes', t=(x, y, 0))
    m.ad(tegla(.34, .235, .045, .008), '#f1f3f4', 'fenyes', t=(.16, .115, 0)); m.ad(tegla(.29, .13, .022, .006), '#c89a62', 'fa', t=(.16, .30, 0)); m.ad(cso([(.06, .345, 0), (.26, .345, 0)], .010, 6), '#1b2026', 'gumi', ao=False)   # uszonytok, uszony fogantyúja
    for x0, x1, z, r in ((-1.02, -.30, .40, .085), (.62, 1.06, 0, .10)):   # légzsákok
        if z: m.ad(loft([(x0, .16, .03, .03, .03), (x0 + .07, .16, r, r, r), (x1 - .07, .15, r, r, r), (x1, .15, .03, .03, .03)], 14, 3), '#dfe4e8', 'tomlo', t=(0, .02, z), tukor=False); m.ad(loft([(x0, .16, .03, .03, .03), (x0 + .07, .16, r, r, r), (x1 - .07, .15, r, r, r), (x1, .15, .03, .03, .03)], 14, 3), '#dfe4e8', 'tomlo', t=(0, .02, -z))
        else: m.ad(loft([(x0, .22, .03, .03, .06), (x0 + .08, .22, .07, .09, .24), (x1 - .10, .27, .06, .08, .17), (x1, .29, .03, .03, .05)], 14, 3), '#dfe4e8', 'tomlo')
    for z in (-.035, .035): m.ad(cso(gorbe([(.02, .10, z), (-.35, .055, z), (-.80, .055, z), (-1.08, .10, z)], 8), .012, 5), '#1b2026', 'gumi', ao=False)   # kiülőheveder
    m.ad(forgas([(.045, .02), (.05, .03), (.05, .05), (.045, .06)], 14), '#2a3a52', 'gumi', t=(.80, .30, 0)); m.huzal([(1.13, .40, 0), (.86, .36, 0)], '#d7dde2', .8); m.ad(cso(gorbe([(.52, .03, .12), (.42, .02, .20), (.48, .02, .28), (.60, .03, .22)], 10, zart=False), .009, 4), '#2f6db3', 'szovet', ao=False)
    m.ad(tegla(.05, .10, .17, .01), '#dfe3e6', 'fenyes', t=(-1.165, .25, 0))   # kormányvas
    m.pont('arboc', .80, .06, 0).pont('korm', -1.175, .34, 0).pont('orr', 1.14, .38, 0); return m.kesz(sugar=64, tav=1.0)
def optirig():   # árboc (áll); bum és a feszítőrúd külön, mert átlendül
    a = Modell('optiarboc'); a.ad(cso([(0, 0, 0), (0, 1.3, 0), (0, 2.36, 0)], [.024, .023, .020], 9), '#c9cfd4', 'fem', ao=False); a.ad(cso([(0, 2.35, 0), (0, 2.40, 0)], [.022, .012], 8), '#1b2026', 'gumi', ao=False); a.ad(cso([(0, 2.38, 0), (.02, 2.60, 0)], .004, 4), '#1b2026', 'fem', ao=False)
    b = Modell('optibum'); b.ad(cso([(.02, .66, 0), (-2.02, .80, 0)], .017, 8), '#c9cfd4', 'fem', ao=False); b.ad(cso([(.03, 1.02, .02), (-.93, 3.19, .02)], .0125, 7), '#c9cfd4', 'fem', ao=False); b.ad(tegla(.07, .05, .05, .012), '#1b2026', 'gumi', t=(.0, .66, 0)); b.ad(gomb(.022, 8, 6), '#1b2026', 'gumi', t=(-.94, 3.21, .02), ao=False); b.huzal([(-.02, 1.35, 0), (-.01, 1.02, .02)], '#2f6db3', .9); b.huzal([(-.25, .66, 0), (-.01, .30, 0)], '#e2e6ea', .8)
    k = Modell('optikorm'); k.ad(lap([(-.02, .16, -.009), (-.02, -.55, -.009), (-.22, -.60, -.009), (-.27, -.30, -.009), (-.24, .16, -.009)], .018, (0, 0, 1)), '#f3f5f6', 'fenyes'); k.ad(tegla(.17, .16, .045, .01), '#c89a62', 'fa', t=(-.06, .10, 0)); k.ad(cso([(-.02, .14, 0), (.60, .17, 0)], [.018, .014], 7), '#c89a62', 'fa', ao=False); k.pont('rudveg', .58, .18, 0)
    return [a.kesz(sugar=0), b.kesz(sugar=0), k.kesz(sugar=0)]
def tollszarny(m, R, o, z0, z1, x0, x1, h0, h1, n, y=0, sz='#fbfbf8', sz2='#eceeea', fok=(0, 0), vege=None):   # kiterjesztett szárny egy tagja: fedőtollak héja + n evezőtoll legyezőben
    S = []
    for q in np.linspace(0, 1, 7): z = z0 + (z1 - z0)*q; xe = x0 + (x1 - x0)*q; c = (h0 + (h1 - h0)*q)*.52; S.append([(xe - c*p, y + .045*(1 - .5*q)*np.sin(np.pi*min(1, p*1.15))**.7*(1 - p*.35), z*o) for p in np.linspace(0, 1, 8)])
    V, F = racs(S); m.ad((V, F), sz, 'vaszon', resz=R, ao=False, el=70); m.ad((V*A(1, 1, 1) - A(0, .012, 0), [q[::-1] for q in F]), sz2, 'vaszon', resz=R, ao=False, el=70)
    for k in range(n):
        q = (k + .5)/n; z = z0 + (z1 - z0)*q; xe = x0 + (x1 - x0)*q; h = h0 + (h1 - h0)*q; a = np.radians(fok[0] + (fok[1] - fok[0])*q); w = abs(z1 - z0)/n*.62; d = A(-np.cos(a), 0, np.sin(a)*o); s = A(np.sin(a)*o, 0, np.cos(a)) if False else np.cross(d, A(0, 1, 0)); p0 = A(xe - h*.25, y + .004 + .006*(k % 2), z*o)
        if vege: h = h*(1 + vege*q)
        P = [p0 + s*w, p0 + d*h*.55 + s*w, p0 + d*h*.70 + s*w*.75 + A(0, -.006, 0), p0 + d*h*.76 + A(0, -.008, 0), p0 + d*h*.70 - s*w*.75 + A(0, -.006, 0), p0 + d*h*.55 - s*w, p0 - s*w]; m.ad(lap(P, .003, (0, 1, 0)), sz if k % 2 else sz2, 'vaszon', resz=R, ao=False)
def hattyu():   # bütykös hattyú: hajlékony nyak öt taggal, csukott és kitárt szárny
    m = Modell('hattyu'); fe, fa = '#fcfcfa', '#e4e6e2'
    m.ad(loft([(-.80, .25, .004, .004, .03), (-.70, .235, .035, .03, .10), (-.56, .20, .085, .08, .17), (-.32, .15, .16, .19, .255), (0, .12, .20, .24, .29), (.24, .13, .19, .23, .25), (.40, .17, .15, .18, .175), (.50, .22, .09, .10, .10), (.55, .25, .03, .03, .03)], 30, 4), fe, 'vaszon', el=75)
    for k in range(5): z = (k - 2)*.045; m.ad(lap([(-.62, .255 + .004*k, z - .03), (-.62, .255 + .004*k, z + .03), (-.84 - .015*(k % 2), .285, z*1.3 + .022), (-.86, .288, z*1.3), (-.84, .285, z*1.3 - .022)], .006, (0, 1, 0)), fe if k % 2 else fa, 'vaszon', ao=False)
    # nyak: S-ív, tagonként; a tagok gömbcsuklóval fedik egymást
    P = [A(.40, .22, 0), A(.545, .40, 0), A(.545, .60, 0), A(.47, .78, 0), A(.455, .95, 0), A(.53, 1.06, 0)]; r = [.098, .070, .056, .049, .046, .044]; R = []
    for i in range(5): R.append(m.resz('ny%d' % i, tuple(P[i])))
    for i in range(5):
        a, b = P[i], P[i + 1]; el = P[i - 1] if i else a - A(.10, .06, 0); ut = P[i + 2] if i + 2 < 6 else b + (b - a); T = [.5*((2*a) + (b - el)*s + (2*el - 5*a + 4*b - ut)*s*s + (3*a - el - 3*b + ut)*s**3) for s in np.linspace(0, 1, 6)]; m.ad(cso(T, np.linspace(r[i], r[i + 1], 6), 14), fe, 'vaszon', resz=R[i], el=75, ao=False); m.ad(gomb(r[i + 1]*1.005, 14, 9), fe, 'vaszon', resz=R[i], t=tuple(b), el=75, ao=False)
    m.ad(gomb(.098, 14, 9), fe, 'vaszon', t=tuple(P[0]), el=75, ao=False)
    H = m.resz('fej', tuple(P[5])); m.ad(mozg(loft([(-.05, 0, .030, .030, .032), (-.015, .006, .050, .046, .047), (.035, .006, .052, .046, .046), (.085, -.004, .036, .034, .035), (.105, -.008, .026, .026, .028)], 18, 3), None, t=tuple(P[5] + A(.01, .012, 0))), fe, 'vaszon', resz=H, el=75, ao=False)
    m.ad(mozg(loft([(.095, -.010, .026, .026, .030), (.14, -.022, .017, .020, .026), (.20, -.036, .011, .014, .027), (.232, -.043, .004, .006, .016)], 14, 3), None, t=tuple(P[5] + A(.01, .012, 0))), '#e8762a', 'fenyes', resz=H, ao=False); m.ad(gomb(.019, 10, 7), '#15171a', 'fenyes', resz=H, t=tuple(P[5] + A(.112, .022, 0)), ao=False)
    for o in (1, -1): m.ad(mozg(lap([(.055, .004, 0), (.112, .012, 0), (.135, -.012, 0), (.100, -.026, 0)], .004, (0, 0, o)), None, t=tuple(P[5] + A(.012, .010, .040*o))), '#15171a', 'fenyes', resz=H, ao=False); m.ad(gomb(.0085, 8, 6), '#08090b', 'uveg', resz=H, t=tuple(P[5] + A(.060, .022, .043*o)), ao=False)
    for o, j in ((1, 'J'), (-1, 'B')):
        C = m.resz('cs' + j, (.28, .24, .16*o))   # csukott szárny: a test oldalán, enyhén megemelve
        m.ad(mozg(loft([(.33, .02, .02, .02, .015), (.24, .02, .11, .10, .045), (.05, .02, .16, .13, .060), (-.22, .03, .155, .11, .058), (-.48, .055, .10, .07, .040), (-.68, .085, .035, .03, .018), (-.76, .10, .006, .006, .006)], 20, 4), None, t=(0, .235, .215*o)), fe, 'vaszon', resz=C, el=75, ao=False)
        for s_ in range(3):
            for k in range(6 - s_): x = .06 - .125*k - .05*s_; y = .30 - .055*s_ + .012*k; m.ad(lap([(x, y - .022, .272*o - .012*k*o*.55), (x, y + .024, .268*o - .012*k*o*.55), (x - .19, y + .036, .243*o - .012*k*o*.6), (x - .235, y + .020, .236*o - .012*k*o*.6), (x - .19, y - .006, .245*o - .012*k*o*.6)], .004, (0, 0, o)), fe if (k + s_) % 2 else fa, 'vaszon', resz=C, ao=False)
    return m.kesz(sugar=48, tav=.6)
def hattyuszarny():   # kitárt szárny (szárnycsapáskor látszik), két ízülettel; a tő az origó
    ki = []
    for o, j in ((1, 'J'), (-1, 'B')):
        m = Modell('hszarny' + j); R1 = m.resz('to', (0, 0, 0)); R2 = m.resz('veg', (.02, 0, .56*o)); tollszarny(m, R1, o, .0, .58, .10, .17, .34, .42, 8); tollszarny(m, R2, o, .54, 1.18, .17, .02, .42, .40, 10, fok=(0, 38), vege=.25); ki.append(m.kesz(sugar=0))
    return ki
def kishattyu():
    m = Modell('kishattyu'); c, c2 = '#847f78', '#a19c94'; m.ad(loft([(-.21, .10, .01, .01, .015), (-.15, .085, .045, .04, .055), (-.03, .06, .075, .09, .095), (.09, .065, .065, .08, .080), (.15, .085, .035, .035, .04), (.17, .09, .01, .01, .01)], 18, 3), lambda V: szin(c) + .05*np.sin(V[:, 0]*70)[:, None]*np.sin(V[:, 1]*60 + V[:, 2]*50)[:, None], 'vaszon', el=75); m.ad(cso(gorbe([(.11, .09, 0), (.155, .15, 0), (.155, .20, 0)], 6), .030, 10), c, 'vaszon', ao=False, el=75); m.ad(loft([(.115, .225, .02, .02, .02), (.15, .228, .036, .034, .034), (.19, .222, .026, .026, .026), (.205, .218, .014, .014, .014)], 14, 3), c2, 'vaszon', ao=False, el=75); m.ad(loft([(.20, .217, .012, .012, .013), (.245, .208, .005, .006, .012)], 8, 2), '#3b3a3c', 'fenyes', ao=False)
    for o in (1, -1): m.ad(gomb(.0055, 6, 5), '#08090b', 'uveg', t=(.178, .234, .025*o), ao=False); m.ad(loft([(.05, 0, .01, .01, .01), (-.03, 0, .035, .03, .014), (-.14, .015, .012, .012, .008)], 10, 2), c2, 'vaszon', t=(0, .10, .088*o), ao=False)
    return m.kesz(sugar=24, tav=.2)
def csonak():   # zöld, palánkos evezős csónak: hegyes orr (+x), tattükör, három ülőpad
    m = Modell('csonak'); X = np.linspace(-2.05, 2.15, 25); t = (X + 2.05)/4.2; b = np.maximum(sg(t, [0, .2, .42, .65, .85, 1], [.50, .66, .72, .60, .30, .012]), .012); bc = np.maximum(sg(t, [0, .2, .42, .65, .85, 1], [.36, .48, .52, .38, .13, .010]), .010); yg = sg(t, [0, .3, .6, .85, 1], [.55, .46, .46, .58, .74]); yc = sg(t, [0, .2, .5, .8, 1], [.10, .02, -.02, .06, .30]); yk = sg(t, [0, .2, .5, .8, 1], [.02, -.07, -.10, -.04, .12])
    nyitott(m, X, b, yg, bc, yc, yk, '#285a3d', '#9c7044', .032, '#8a5a31', nj=5, nb=3, has=.05, palank=.012, tatc='#a8794a', pr=.027)
    f = lambda x, a: float(np.interp(x, X, a)); m.ad(cso([(2.13, .10, 0), (2.17, .42, 0), (2.18, .80, 0)], [.03, .034, .03], 7), '#8a5a31', 'fa', ao=False)
    def zy(x, y): u = np.clip((f(x, yg) - y)/(f(x, yg) - f(x, yc)), 0, 1); return f(x, b) + (f(x, bc) - f(x, b))*u
    for x, w in ((-1.45, .34), (-.25, .27), (1.05, .25)): z = min(zy(x - w/2, .34), zy(x + w/2, .34)) - .015; m.ad(tegla(w, .035, 2*z, .008), '#b98552', 'fa', t=(x, .345, 0)); [m.ad(tegla(w*.6, .10, .03, .006), '#8a5a31', 'fa', t=(x, .285, s*z*.70)) for s in (-1, 1)]
    for x in np.linspace(-1.7, 1.6, 9):   # bordák
        z, zc, y1, y2, y3 = f(x, b) - .04, f(x, bc) - .035, f(x, yg) - .03, f(x, yc) + .035, f(x, yk) + .045; m.ad(cso(gorbe([(x, y1, z), (x, (y1 + y2)/2, (z + zc)/2 + .035), (x, y2, zc), (x, y3, 0), (x, y2, -zc), (x, (y1 + y2)/2, -(z + zc)/2 - .035), (x, y1, -z)], 16), .014, 5), '#8a5a31', 'fa', ao=False)
    for z in np.linspace(-.26, .26, 5): m.ad(tegla(2.5, .012, .085, .004), '#b98552', 'fa', t=(-.2, .02, z))
    for s in (1, -1): x = .10; z = f(x, b); m.ad(cso([(x, .46, z*s), (x, .53, z*s)], .012, 5), '#9aa3aa', 'fem', ao=False); m.ad(cso([(x + .035*np.cos(q), .56 + .035*np.sin(q), z*s) for q in np.linspace(-.4*np.pi, 1.4*np.pi, 10)], .009, 5), '#9aa3aa', 'fem', ao=False)
    m.ad(cso(gorbe([(2.05, .66, .02), (1.75, .44, .10), (1.5, .10, .08), (1.35, .06, -.06), (1.55, .06, -.10)], 14), .013, 5), '#d8cfae', 'szovet', ao=False)
    m.pont('evezo', .10, .57, f(.10, b)).pont('pad', -.25, .365, 0).pont('hatso', -1.45, .365, 0); return m.kesz(sugar=64, tav=1.4)
def evezofa():   # a lapátja lent: +y a fogantyú felé, hossza 2,1 m, a villa a 0 pontnál
    m = Modell('evezofa'); m.ad(cso([(0, .72, 0), (0, .55, 0), (0, -.75, 0)], [.017, .021, .020], 8), '#c79a5e', 'fa', ao=False); S = [(-.70, .02, .021), (-.85, .045, .014), (-1.05, .068, .010), (-1.28, .072, .009), (-1.38, .060, .008), (-1.42, .03, .006)]
    P = [[(w*np.cos(a), y, v*np.sin(a)) for a in np.arange(12)*2*np.pi/12] for y, w, v in S]; V, F = racs(P, zart_v=True); m.ad((V, F + [tuple(range(60, 72))]), '#c79a5e', 'fa', ao=False); m.ad(cso([(0, .02, 0), (0, -.08, 0)], .027, 8), '#5d3a20', 'bor', ao=False); return m.kesz(sugar=0)
def fonott(m, prof, n, c1, c2, t=(0, 0, 0), sz=1.0, mz=1.0, resz=0, v=None):   # vesszőből font felület: egymáson fekvő, váltakozva ki-be hullámzó vesszősorok
    v = v or abs(prof[1][1] - prof[0][1])*.56; a = np.arange(n)*2*np.pi/n
    for j, (r, y) in enumerate(prof):
        hu = v*.42*np.cos(a*n/4 + (j % 2)*np.pi); P = [[((r + hu[i] + v*np.cos(q))*sz*np.cos(a[i]), y + v*np.sin(q), (r + hu[i] + v*np.cos(q))*mz*np.sin(a[i])) for i in range(n)] for q in (-1.45, -.5, .5, 1.45)]; V, F = racs(P, zart_v=True); m.ad((V, [q[::-1] for q in F]), c1 if j % 2 else c2, 'fa', t=t, el=70, resz=resz, ao=False)
def halaskosar():
    m = Modell('halaskosar'); Y = np.linspace(.01, .295, 13); fonott(m, [(.17 + .03*np.sin(np.pi*(y/.30)), y) for y in Y], 40, '#b98348', '#96683a', sz=1.15, mz=.85); m.ad(nagyit(forgas([(.001, .0), (.168, .0), (.196, .15), (.168, .30)], 28), (1.14, 1, .84)), '#5a3c20', 'matt', ao=False); m.ad(cso([(.205*1.0*np.cos(a), .305, .152*np.sin(a)) for a in np.arange(28)*2*np.pi/28], .014, 6, zart=True), '#8a5a2c', 'fa', ao=False); m.ad(nagyit(forgas([(.001, .035), (.10, .033), (.19, .012), (.195, 0)], 28), (1.03, 1, .78)), '#b07c40', 'fa', t=(0, .305, 0)); m.ad(tegla(.05, .012, .06, .003), '#5d3a20', 'bor', t=(0, .345, 0), ao=False); return m.kesz(sugar=32, tav=.3)
def kelllekek():
    r = Modell('rudka'); r.ad(cso([(0, 0, 0), (1, 0, 0)], 1, 10), '#ffffff', 'karbon', tint=1, ao=False); r.kesz(sugar=0)   # egység hosszú, egység sugarú rúd +x felé, színezhető
    f = Modell('fafog'); f.ad(cso([(0, 0, 0), (1, 0, 0)], 1, 10), '#ffffff', 'fa', tint=1, ao=False); f.kesz(sugar=0)
    u = Modell('pedzo'); u.ad(forgas([(.001, -.09), (.012, -.085), (.030, -.045), (.040, .0)], 14), '#f4f4f0', 'fenyes', ao=False); u.ad(forgas([(.040, 0), (.034, .04), (.014, .075), (.010, .085), (.001, .09)], 14), '#d8261f', 'fenyes', ao=False); u.ad(cso([(0, .08, 0), (0, .17, 0)], .005, 5), '#d8261f', 'fenyes', ao=False); u.kesz(sugar=0)
    k = Modell('szalmakalap'); Y = [(.205, -.006), (.19, .006), (.125, .010), (.112, .018), (.108, .060), (.100, .092), (.080, .108), (.045, .112), (.001, .113)]; k.ad(nagyit(forgas(Y, 30), (1.08, 1, .95)), '#d9b978', 'szovet', el=30, ao=False); k.ad(nagyit(forgas([(.205, -.006), (.12, .002), (.10, .004)], 30), (1.08, 1, .95)), '#b9975a', 'szovet', ao=False); k.ad(nagyit(forgas([(.1145, .020), (.1125, .046)], 30), (1.08, 1, .95)), '#5a3a24', 'szovet', ao=False); k.kesz(sugar=0)
    s = Modell('sip'); s.ad(cso([(0, 0, 0), (.05, 0, 0)], .010, 7), '#e8b321', 'fenyes', ao=False); s.ad(gomb(.016, 8, 6), '#e8b321', 'fenyes', t=(-.004, -.006, 0), ao=False); s.kesz(sugar=0); return [r, f, u, k, s]
def harcsa():   # óriásharcsa ívben: a gerinc görbéje mentén, tátott szájjal; a farokvég és az alsó állkapocs külön mozog
    m = Modell('harcsa'); G = gorbe([(0, 0, 0), (.32, -.05, 0), (.75, -.22, 0), (1.18, -.58, 0), (1.46, -1.08, 0), (1.52, -1.66, 0), (1.36, -2.22, 0), (1.06, -2.66, 0)], 40); k = len(G); s = np.linspace(0, 1, k); fel = np.interp(s, [0, .06, .14, .26, .45, .7, .9, 1], [.10, .17, .235, .255, .215, .15, .085, .05]); le = np.interp(s, [0, .06, .14, .26, .45, .7, .9, 1], [.045, .10, .19, .275, .24, .165, .095, .05]); sz = np.interp(s, [0, .06, .14, .26, .45, .7, .9, 1], [.20, .30, .335, .29, .20, .115, .05, .02])
    T = np.array([norm(G[min(i + 1, k - 1)] - G[max(i - 1, 0)]) for i in range(k)]); N = np.c_[T[:, 1], -T[:, 0], T[:, 2]]*-1; N = np.where((N[:, :1]*0 + 1) > 0, N, N); n = 26; a = np.arange(n)*2*np.pi/n   # N a hát felé
    def bor(V): q = np.sin(V[:, 0]*9 + 2*np.sin(V[:, 1]*7))*np.sin(V[:, 1]*11 + V[:, 2]*8) + .5*np.sin(V[:, 0]*23 + V[:, 2]*19)*np.sin(V[:, 1]*27); d = ((V[:, None, :] - G[None])**2).sum(2).argmin(1); h = ((V - G[d])*N[d]).sum(1); has = np.clip((-h - .06)/.10, 0, 1)[:, None]; return (szin('#434b52') + .045*q[:, None])*(1 - has) + (szin('#c9c4b2') + .03*q[:, None])*has
    R = m.resz('farok', tuple(G[int(k*.72)])); i0 = int(k*.72)
    def cs(i): return np.array([G[i] + N[i]*(fel[i] if np.sin(q) > 0 else le[i])*np.sin(q) + A(0, 0, 1)*sz[i]*np.cos(q)*abs(np.cos(q))**-.12 if abs(np.cos(q)) > 1e-3 else G[i] + N[i]*(fel[i] if np.sin(q) > 0 else le[i])*np.sin(q) for q in a])
    i1 = 5; V, F = racs([cs(i) for i in range(i1, i0 + 2)], zart_v=True); m.ad(kifele(V, F), bor, 'nedves', el=75); V, F = racs([cs(i) for i in range(i0 - 1, k)], zart_v=True); m.ad(kifele(V, F), bor, 'nedves', el=75, resz=R)
    # fej: felső állkapocs, belső száj, alsó állkapocs nyitva
    def ajak(i, j0, j1, f=1): c = cs(i); return c
    U = []
    for i in range(0, i1 + 1): c = cs(i); U.append([c[j] for j in range(0, n//2 + 1)])
    V, F = racs(U); m.ad((V, F), bor, 'nedves', el=75); J = m.resz('all', tuple(G[i1] - N[i1]*.02)); L = []
    for i in range(0, i1 + 1): c = cs(i); L.append([c[j % n] for j in range(n//2, n + 1)])
    V, F = racs(L); m.ad((V, F), bor, 'nedves', el=75, resz=J); W = []   # szájpadlás és nyelv: sötétvörös
    for i in range(0, i1 + 2): W.append([G[i] + N[i]*fel[i]*.72*np.sin(q) + A(0, 0, 1)*sz[i]*.90*np.cos(q) for q in np.linspace(0, np.pi, 9)])
    V, F = racs(W); m.ad((V, F), '#7d2a2a', 'nedves', ao=False); W = []
    for i in range(0, i1 + 2): W.append([G[i] - N[i]*le[i]*.62*np.sin(q) + A(0, 0, 1)*sz[i]*.90*np.cos(q) for q in np.linspace(0, np.pi, 9)])
    V, F = racs(W); m.ad((V, F), '#93373a', 'nedves', ao=False, resz=J); c = cs(0); m.ad(cso([c[j] for j in range(0, n//2 + 1)], .020, 6), '#6a5a55', 'nedves', ao=False); m.ad(cso([c[j % n] for j in range(n//2, n + 1)], .020, 6), '#8a7a70', 'nedves', ao=False, resz=J)
    for o in (1, -1):   # szem, bajuszok
        e = G[4] + N[4]*fel[4]*.70 + A(0, 0, sz[4]*.72*o); m.ad(gomb(.030, 10, 8), '#d8c06a', 'nedves', t=tuple(e), ao=False); m.ad(gomb(.017, 8, 6), '#0a0b0d', 'uveg', t=tuple(e + A(-.012, .010, .016*o)), ao=False)
        p = G[1] + N[1]*fel[1]*.55 + A(0, 0, sz[1]*.92*o); m.ad(vek([p, p + A(-.22, .16, .24*o), p + A(-.52, .10, .46*o), p + A(-.80, -.16, .56*o), p + A(-.96, -.52, .52*o)], .022, .004, 7, 18), '#5a5550', 'nedves', ao=False)
        for z, l in ((.10, .26), (.17, .34)): p = G[1] - N[1]*le[1]*.9 + A(0, 0, z*o); m.ad(vek([p, p + A(-.12, -.08, .05*o), p + A(-.16, -l*.8, .08*o)], .012, .003, 5, 8), '#b8ae9c', 'nedves', ao=False, resz=J)
        p = G[11] - N[11]*le[11]*.45 + A(0, 0, sz[11]*.9*o); m.ad(lap([p, p + A(.16, -.10, .10*o), p + A(.28, -.30, .30*o), p + A(.12, -.36, .34*o), p + A(-.02, -.22, .20*o)], .02, tuple(N[11]*.3 + A(0, 0, o))), '#39414a', 'nedves', ao=False)
    q = 13; p = G[q] + N[q]*fel[q]*.92; m.ad(lap([p, p + T[q]*.20, p + T[q]*.20 + N[q]*.15, p + T[q]*.06 + N[q]*.22], .014, (0, 0, 1)), '#39414a', 'nedves', ao=False)
    U = []; 
    for i in range(int(k*.42), k): U.append([G[i] - N[i]*le[i]*.85, G[i] - N[i]*(le[i] + .13*np.sin(np.pi*min(1, (i - k*.42)/(k*.50)))**.6)])
    for a0, a1, r in ((0, i0 - int(k*.42) + 1, 0), (i0 - int(k*.42), len(U), R)): V, F = racs(U[a0:a1]); m.ad((V, F), '#39414a', 'nedves', ao=False, resz=r)
    e = G[-1]; d = T[-1]; m.ad(lap([e - N[-1]*.05 - d*.06, e + d*.10 - N[-1]*.20, e + d*.30 - N[-1]*.22, e + d*.36, e + d*.30 + N[-1]*.20, e + d*.10 + N[-1]*.18, e + N[-1]*.05 - d*.06], .018, (0, 0, 1)), '#39414a', 'nedves', ao=False, resz=R); m.pont('szaj', -.02, -.02, 0); return m.kesz(sugar=48, tav=.5)
def mind(): return [opti()] + optirig() + [gumicsonak('edzorib', '#8f989f', '#4c5760', 'EDZŐ')] + [hattyu()] + hattyuszarny() + [kishattyu(), csonak(), evezofa(), halaskosar()] + kelllekek() + [harcsa()]
if __name__ == '__main__':
    import time; t = time.time(); c = Csomag()
    for m in mind(): c.ad(m); print(m.info(), round(time.time() - t, 1), 'mp')
    print(c.ir('/tmp/mvp/pb.bin')//1024, 'KB')
