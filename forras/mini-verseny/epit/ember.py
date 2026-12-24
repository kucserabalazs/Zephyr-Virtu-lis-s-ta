# Élethű ember a versenyhez: anatómiailag helyes test (CC0 alaptest), ruhák, sapka, sisak, mellény, haj; 19 csont. Három testalkat (férfi, nő, gyerek), két részletesség.
import bpy, numpy as np, ctypes
from mathutils.bvhtree import BVHTree
from ember_nyers import *
from alap import _ao, norm, cso, gorbe, gomb, fuz, forgas, racs, A
W0 = sulyok(); dom = W0.argmax(1); R_ = dict(bor_fej=0, bor_torzs=1, bor_felkar=2, bor_alkar=3, bor_kez=4, bor_comb=5, bor_szar=6, bor_lab=7, haj=8, lofarok=9, sapka=10, kalap=11, sisak=12, szemuveg=13, polo=14, ujj=15, hosszuujj=16, rovidnadrag=17, hosszunadrag=18, cipo=19, melleny=20, felfujt=21, heveder=22, szoknya=23, szem=24, sisakuveg=25, szakall=26, cilinder=27, hajteto=28)
BODY = [f for f in G['body']]; TIG = [f for f in G['helper-tights']]
def ujjhajlit(V):   # lazán behajlított ujjak
    V = V.copy(); full = {}
    for old, jel in (('r', 1), ('l', -1)):
        cs = izulet(V, f'{old}-hand'); t = [izulet(V, f'{old}-finger-{k}-1') for k in range(1, 6)]; irany = norm(np.mean(t[1:], 0) - cs); ker = norm(t[4] - t[1]); ker = norm(ker - irany*np.dot(ker, irany)); te = np.cross(irany, ker)*jel
        for k, q, szog in ((2, 'index', (26, 40, 26)), (3, 'middle', (32, 46, 30)), (4, 'ring', (36, 50, 32)), (5, 'pinky', (40, 52, 32)), (1, 'thumb', (8, 16, 14))):
            for i in (3, 2, 1):   # a hegyétől a tő felé
                w = np.zeros(N)
                for j in range(i, 4):
                    for a, b in SULY.get(f'{q}_0{j}_{old}', []): w[a] += b
                w = np.clip(w, 0, 1); p = izulet(V, f'{old}-finger-{k}-{i}'); ax = ker*jel if k > 1 else norm(np.cross(te, norm(izulet(V, f'{old}-finger-{k}-{min(i+1, 4)}') - p)))*1.0
                t_ = np.radians(szog[i-1]); x = V - p; r = x*np.cos(t_) + np.cross(ax, x)*np.sin(t_) + np.outer(x @ ax, ax)*(1 - np.cos(t_)); V = V + (r - x)*w[:, None]
    return V
AL = {k: ujjhajlit(v) for k, v in ALAK.items()}
FOLD = {k: min(v[np.unique(np.concatenate([np.array(f) for f in BODY]))][:, 1]) for k, v in AL.items()}
for k in AL: AL[k] = AL[k] - A(0, FOLD[k], 0)
KF = {k: izulet(AL[k], 'head') for k in AL}
def szemkoz(V): i = np.unique(np.concatenate([np.array(f) for f in G['helper-r-eye']])); j = np.unique(np.concatenate([np.array(f) for f in G['helper-l-eye']])); return (V[i].mean(0) + V[j].mean(0))/2, np.linalg.norm(V[i].mean(0) - V[j].mean(0))
SZ = {k: szemkoz(AL[k]) for k in AL}
def fejhely(P, k):   # férfi fejhez tervezett kellék átültetése a másik két fejre
    c0, d0 = SZ['ferfi']; c, d = SZ[k]; s = (d/d0)**.6*(1 if k != 'gyerek' else 1.0); return (np.asarray(P) - c0)*s + c
class Reszek:
    def __init__(s): s.D = {k: dict(P=[], ) for k in AL}; s.F = []; s.W = []; s.R = []; s.T = []; s.n = 0
    def be(s, P3, F, W, regio, ton=None):
        for k in AL: s.D[k]['P'].append(P3[k])
        s.F.append(np.asarray(F) + s.n); s.W.append(W); s.R.append(np.full(len(W), R_[regio])); s.T.append(np.ones(len(W)) if ton is None else ton); s.n += len(W)
def lapnormal(V, F):
    n = np.zeros_like(V)
    for f in F:
        a = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]) + (np.cross(V[f[2]] - V[f[0]], V[f[3]] - V[f[0]]) if len(f) > 3 else 0)
        for q in f: n[q] += a
    return norm(n)
def simit(V, F, n, l=.5, rogz=None):
    sz = [set() for _ in range(len(V))]
    for f in F:
        for i in range(len(f)): sz[f[i]].add(f[i-1]); sz[f[i]].add(f[(i+1) % len(f)])
    I = np.array([i for i, q in enumerate(sz) for _ in q]); J = np.array([j for q in sz for j in q]); d = np.array([max(1, len(q)) for q in sz]); V = V.copy()
    for _ in range(n): M = np.zeros_like(V); np.add.at(M, I, V[J]); M /= d[:, None]; nv = V + (M - V)*l; V = nv if rogz is None else np.where(rogz[:, None], V, nv)
    return V
def ritkit(V, F, arany):   # Blender egyszerűsítés
    me = bpy.data.meshes.new('m'); me.from_pydata([tuple(v) for v in V], [], [tuple(int(q) for q in f) for f in F]); me.validate(); ob = bpy.data.objects.new('m', me); bpy.context.scene.collection.objects.link(ob)
    md = ob.modifiers.new('t', 'TRIANGULATE'); md2 = ob.modifiers.new('d', 'DECIMATE'); md2.ratio = arany; dg = bpy.context.evaluated_depsgraph_get(); e = ob.evaluated_get(dg).to_mesh(); P = np.array([v.co[:] for v in e.vertices]); T = np.array([p.vertices[:] for p in e.polygons]); bpy.data.objects.remove(ob); return P, T
def novel(faces, tar, n=1):   # a kijelölés növelése n lapsorral (hogy a szomszéd darabok átfedjék egymást)
    benne = {tuple(f) for f in faces}; ki = list(faces); V = set(q for f in ki for q in f)
    for _ in range(n):
        uj = [f for f in tar if tuple(f) not in benne and any(q in V for q in f)]
        for f in uj: benne.add(tuple(f)); ki.append(f)
        V |= set(q for f in uj for q in f)
    return ki
def hurkok(F):   # peremhurkok
    el = {}
    for f in F:
        for i in range(len(f)): e = (f[i], f[(i+1) % len(f)]); k = (min(e), max(e)); el.setdefault(k, []).append(e)
    kov = {}
    for k, l in el.items():
        if len(l) == 1: kov.setdefault(l[0][0], []).append(l[0][1])
    ki = []; volt = set()
    for a in list(kov):
        if a in volt: continue
        h = [a]; volt.add(a); b = kov[a][0]
        while b not in volt and b in kov: h.append(b); volt.add(b); b = kov[b][0]
        if len(h) > 4: ki.append(np.array(h))
    return ki
def szegely(V, H, ero=1.0, sim=3):   # a ruhák széle sík, egyenletes vonal legyen
    V = V.copy()
    for h in H:
        P = V[h]; c = P.mean(0); u, w, vt = np.linalg.svd(P - c, full_matrices=False); n = vt[2]; 
        if w[2] > .8*w[1]: continue
        P = P - np.outer((P - c) @ n, n)*ero
        for _ in range(sim): P = P*.5 + (np.roll(P, 1, 0) + np.roll(P, -1, 0))*.25
        V[h] = P
    return V
RES = dict(no=.0135, ferfi=.0105, gyerek=.010)
def darab(s, faces, regio, arany, tol=0.0, sim=0, fn=None, ton=None, wfn=None, szeg=False, res=None):
    I = np.unique(np.concatenate([np.array(f) for f in faces])); ide = -np.ones(N, int); ide[I] = np.arange(len(I)); F = [[ide[q] for q in f] for f in faces]; Q = {}; HU = hurkok(F) if szeg else []
    for k in AL:
        V = AL[k][I]; V0 = V; V = simit(V, F, sim) if sim else V; n = lapnormal(V, F); d = tol(V, k) if callable(tol) else tol; V = V + n*np.asarray(d).reshape(-1, 1)
        if sim: n0 = lapnormal(V0, F); V = V + n0*np.maximum(0, (res(V0, k) if res else RES.get(k, .010)) - ((V - V0)*n0).sum(1)).reshape(-1, 1)   # a ruha sehol ne menjen a bőr alá
        V = szegely(V, HU) if szeg else V; Q[k] = fn(V, k) if fn else V
    P, T = ritkit(Q['ferfi'], F, arany); tri = [(f[0], f[a], f[a+1]) for f in F for a in range(1, len(f) - 1)]; bvh = BVHTree.FromPolygons([tuple(v) for v in Q['ferfi']], tri); w = wfn(W0[I]) if wfn else W0[I]; OW = []; O = {k: [] for k in AL}
    for p in P:
        h, _, i, _ = bvh.find_nearest(tuple(p)); a, b, c = tri[i]; A_, B_, C_ = (Q['ferfi'][q] for q in (a, b, c)); v0, v1, v2 = B_ - A_, C_ - A_, np.array(h) - A_; d00, d01, d11, d20, d21 = v0@v0, v0@v1, v1@v1, v2@v0, v2@v1; de = d00*d11 - d01*d01 + 1e-15; y = (d11*d20 - d01*d21)/de; z = (d00*d21 - d01*d20)/de; x = 1 - y - z; OW.append(w[a]*x + w[b]*y + w[c]*z)
        for k in AL: O[k].append(Q[k][a]*x + Q[k][b]*y + Q[k][c]*z)
    s.be({k: np.array(O[k]) for k in AL}, T, np.clip(np.array(OW), 0, 1), regio, None if ton is None else ton(P))
def targy(s, VF, regio, csont, fej=False, ton=1.0, keveres=None):   # merev kellék egy csonthoz kötve
    V, F = VF; V = np.asarray(V, float); T = np.array([(f[0], f[k], f[k+1]) for f in F for k in range(1, len(f) - 1)]); w = np.zeros((len(V), 19)); w[:, CSONT.index(csont)] = 1
    if keveres is not None: w = keveres(V)
    ar = {}
    for k in AL:
        if fej: ar[k] = fejhely(V, k)
        else:
            m0, m1 = csontfejek(AL['ferfi']), csontfejek(AL[k]); a = CSONT.index('mell'); sc = (m1[CSONT.index('fej')][1] - m1[0][1])/(m0[CSONT.index('fej')][1] - m0[0][1]); ar[k] = (V - m0[a])*sc + m1[a]
    s.be(ar, T, w, regio, np.full(len(V), ton) if np.isscalar(ton) else ton)
def keszit(q=1.0):   # q: részletesség
    s = Reszek(); M = AL['ferfi']; c = lambda f: M[list(f)].mean(0); H = csontfejek(M); e0, _ = SZ['ferfi']
    d = lambda f: np.bincount(dom[list(f)], minlength=19).argmax()
    fejL, nyL, toL, fkL, akL, keL, coL, szL, laL = [], [], [], [], [], [], [], [], []
    for f in BODY:
        b, p = d(f), c(f)
        if b in (3, 4):
            if b == 4 and p[0] < e0[0] - .005 and abs(p[2]) < .03 and e0[1] - .1 < p[1] < e0[1] - .03 and p[0] > e0[0] - .06: continue   # szájüreg
            (fejL).append(f)
        elif b in (0, 1, 2, 5, 9): toL.append(f)
        elif b in (6, 10): fkL.append(f)
        elif b in (7, 11): akL.append(f)
        elif b in (8, 12): keL.append(f)
        elif b in (13, 16) and p[1] > .60: coL.append(f)
        elif b in (13, 16, 14, 17): szL.append(f)
        elif b in (15, 18): laL.append(f)
    def arcton(P):   # szemöldök, ajak, szemgödör, orca finom színei
        r = P - e0; t = np.ones(len(P)); elo = r[:, 0] > -.01; t = np.where(elo & (r[:, 1] > .012) & (r[:, 1] < .026) & (abs(r[:, 2]) > .012) & (abs(r[:, 2]) < .052), .42, t); t = np.where(elo & (r[:, 1] < -.066) & (r[:, 1] > -.082) & (abs(r[:, 2]) < .024) & (r[:, 0] > .0), .72, t); t = np.where(elo & (abs(r[:, 1]) < .010) & (abs(r[:, 2]) > .014) & (abs(r[:, 2]) < .046), .74, t); return t
    nv = lambda l, n=1: novel(l, BODY, n)
    darab(s, fejL, 'bor_fej', .20*q, ton=arcton); darab(s, nv(toL), 'bor_torzs', .16*q); darab(s, nv(fkL), 'bor_felkar', .2*q); darab(s, nv(akL), 'bor_alkar', .2*q); darab(s, nv(keL), 'bor_kez', .15*q); darab(s, nv(coL), 'bor_comb', .2*q); darab(s, nv(szL, 2), 'bor_szar', .2*q); darab(s, nv(laL), 'bor_lab', .085*q)
    # szem
    for j, h in (('helper-r-eye', 1), ('helper-l-eye', -1)): 
        darab(s, G[j], 'szem', .55 if q > .5 else .3, ton=lambda P: np.where(P[:, 0] > P[:, 0].max() - .0035, .12, 1.0))
    # haj: a fejbőr kidomborítva
    def hajvonal(p): return p[1] > e0[1] + .062 - np.clip((e0[0] + .012 - p[0])*1.15, 0, .175) and not (abs(p[2]) > .062 and p[1] < e0[1] + .012 and p[0] > e0[0] - .115)
    hj = [f for f in fejL if d(f) == 4 and hajvonal(c(f))]
    def vast(V, k): r = V - SZ[k][0]; return .010 + .010*np.clip((r[:, 1] - .04)/.06, 0, 1) + .006*np.sin(V[:, 2]*160 + V[:, 0]*90)*.5
    sapkavonal = lambda p: e0[1] + .050 - np.clip((e0[0] - .02 - p[0])*.18, 0, .03)
    hton = lambda P: .82 + .3*(np.sin(P[:, 2]*210 + P[:, 0]*130)*.5 + .5)
    ha, hf = [f for f in hj if c(f)[1] <= sapkavonal(c(f)) + .012], [f for f in hj if c(f)[1] > sapkavonal(c(f)) - .004]
    darab(s, ha, 'haj', .32*q, tol=lambda V, k: vast(V, k)*.75, sim=1, ton=hton); darab(s, hf, 'hajteto', .30*q, tol=vast, sim=1, ton=hton)
    ut = gorbe([e0 + A(-.165, .045, 0), e0 + A(-.205, .04, 0), e0 + A(-.225, -.03, 0), e0 + A(-.215, -.12, 0), e0 + A(-.20, -.19, .01)], 8); targy(s, cso(ut, np.interp(np.linspace(0, 1, len(ut)), [0, .15, .4, .8, 1], [.02, .034, .036, .026, .006]), 7), 'lofarok', 'fej', True)
    # szakáll
    sk = [f for f in fejL if d(f) == 4 and c(f)[1] < e0[1] - .052 and c(f)[1] > e0[1] - .135 and c(f)[0] > e0[0] - .075 and not (abs(c(f)[2]) < .022 and e0[1] - .084 < c(f)[1] < e0[1] - .064)]
    darab(s, sk, 'szakall', .4*q, tol=lambda V, k: np.full(len(V), .013), fn=lambda V, k: V + A(.0, -.02, 0)*np.clip((SZ[k][0][1] - .1 - V[:, 1:2])/.04, 0, 1))
    # baseball-sapka: a fejtető + ellenző
    sp = [f for f in fejL if d(f) == 4 and c(f)[1] > sapkavonal(c(f)) - .004]
    darab(s, sp, 'sapka', .24*q, tol=.019, sim=3, szeg=True)
    L = [[e0 + A(.018 + .088*u*np.cos(a)**.5 - .035*(1 - np.cos(a)), .058 - .018*u - .022*np.sin(a)**2, .078*np.sin(a)*(1 - .1*u)) for a in np.linspace(-1.25, 1.25, 9)] for u in (0, .5, 1)]; V, F = racs(L); V2 = V - A(0, .006, 0); targy(s, fuz((V, F), (V2, [f[::-1] for f in F])), 'sapka', 'fej', True, .86)
    # szalmakalap: kupak + karima; cilinder (régi utasoknak)
    fej0 = e0 + A(-.085, .055, 0)
    targy(s, (lambda q_: (q_[0]*A(1.12, 1, .92) + fej0, q_[1]))(forgas([(.215, -.012), (.2, 0), (.11, .008), (.105, .03), (.098, .085), (.075, .105), (.001, .108)][::1], 18)), 'kalap', 'fej', True)
    targy(s, (lambda q_: (q_[0]*A(1.12, 1, .92) + fej0, q_[1]))(forgas([(.15, .006), (.15, .0), (.098, .004), (.092, .02), (.09, .16), (.098, .185), (.001, .187)], 16)), 'cilinder', 'fej', True)
    # sisak (mentő): vastag héj, arcnyílással, plexi
    si = [f for f in fejL if d(f) == 4 and (c(f)[1] > e0[1] + .040 or (c(f)[0] < e0[0] - .055 and c(f)[1] > e0[1] - .055))]
    darab(s, si, 'sisak', .22*q, tol=.034, sim=4)
    L = [[e0 + A(.062*np.cos(a) - .012 + .012*u, .058 - .075*u, .098*np.sin(a)) for a in np.linspace(-1.35, 1.35, 9)] for u in (0, .5, 1)]; targy(s, racs(L), 'sisakuveg', 'fej', True)
    # napszemüveg
    L = [[e0 + A(.022*np.cos(a*1.1) - .002, .013 - .030*u*(1 - .35*(abs(a) < .12)), .058*np.sin(a)/np.sin(1.2)) for a in np.linspace(-1.2, 1.2, 9)] for u in (0, 1)]; V, F = racs(L); sz = fuz((V, F), (V - A(.003, 0, 0), [f[::-1] for f in F]))
    for z in (-1, 1): sz = fuz(sz, cso([e0 + A(.004, .008, z*.058), e0 + A(-.075, .006, z*.076)], .0035, 4))
    targy(s, sz, 'szemuveg', 'fej', True)
    # ruhák a simított testfelületből
    tb = lambda f: np.bincount(dom[list(f)], minlength=19).argmax(); Y = lambda f: c(f)[1]
    tor = [f for f in TIG if tb(f) in (0, 1, 2, 3, 5, 9) and Y(f) > .89 or (tb(f) in (13, 16) and Y(f) > .89)]; fk = [f for f in TIG if tb(f) in (6, 10)]; ak = [f for f in TIG if tb(f) in (7, 11, 8, 12)]; nd = [f for f in TIG if (tb(f) in (0, 13, 16)) and .56 < Y(f) < 1.03]; sr = [f for f in TIG if tb(f) in (0, 13, 14, 16, 17) and Y(f) < 1.03]
    hC = H
    def ranc(V, e=1.0): return e*(.0045*np.sin(V[:, 1]*62 + V[:, 2]*24 + V[:, 0]*18) + .003*np.sin(V[:, 1]*31 - V[:, 2]*55 + 1.7))
    def tors(V, k): h = V[:, 1]/ALAKM[k]; return .012 + .020*np.clip((.63 - h)/.08, 0, 1) + ranc(V)
    ALAKM = {k: SZ[k][0][1]/SZ['ferfi'][0][1]*1.0 for k in AL}
    darab(s, tor, 'polo', .42*q, tol=tors, sim=6, szeg=True, res=lambda V, k: RES[k] + .014*np.clip((1.075 - V[:, 1]/ALAKM[k])/.06, 0, 1))
    def ujj(V, k): return .012 + .006 + ranc(V)
    darab(s, novel(fk, TIG, 2), 'ujj', .5*q, tol=lambda V, k: ujj(V, k)*(1 - .8*np.clip((.215*ALAKM[k]*(1 if k != 'gyerek' else .8) - abs(V[:, 2]))/.05, 0, 1)), sim=3, szeg=True); darab(s, novel(ak, TIG, 1), 'hosszuujj', .45*q, tol=lambda V, k: .011 + ranc(V, .8), sim=3, szeg=True)
    def nadr(V, k): h = V[:, 1]/ALAKM[k]; return .012 + .034*np.clip((.80 - h)/.2, 0, 1) + ranc(V, 1.2)
    darab(s, nd, 'rovidnadrag', .42*q, tol=nadr, sim=6, szeg=True); darab(s, sr, 'hosszunadrag', .42*q, tol=lambda V, k: .014 + .012*np.clip((.35 - V[:, 1]/ALAKM[k])/.2, 0, 1) + ranc(V, 1.2), sim=5, szeg=True)
    darab(s, laL, 'cipo', .06*q, tol=.012, sim=7, fn=lambda V, k: np.c_[V[:, 0], np.maximum(V[:, 1], -.012), V[:, 2]], ton=lambda P: np.where(P[:, 1] < .012, .5, 1.0))
    # habos mentőmellény: vastag, ujjatlan, sötét hevederekkel
    me = [f for f in TIG if tb(f) in (1, 2, 5, 9) and 1.04 < Y(f) < 1.455 and abs(c(f)[2]) < .185]
    darab(s, me, 'melleny', .42*q, tol=lambda V, k: np.full(len(V), .050) + .004*np.sin(V[:, 1]*60), sim=26, szeg=True, ton=lambda P: np.where((abs(P[:, 1] - 1.14) < .016) | (abs(P[:, 1] - 1.27) < .014) | ((abs(P[:, 2]) < .010) & (P[:, 0] > 0)), .22, 1.0))
    # felfújt mentőgallér
    g1 = gorbe([(.155, 1.17, -.075), (.165, 1.27, -.088), (.135, 1.385, -.105), (.05, 1.475, -.125), (-.055, 1.505, -.085), (-.085, 1.512, 0), (-.055, 1.505, .085), (.05, 1.475, .125), (.135, 1.385, .105), (.165, 1.27, .088), (.155, 1.17, .075)], 30); r = .058 + .010*np.cos(np.linspace(-np.pi, np.pi, len(g1))*1.0); targy(s, cso(g1, r, 9), 'felfujt', 'mell')
    # hevederek (mentőöv-heveder, beülő)
    hv = cso([(.02 + .148*np.cos(a), 1.09 + .01*np.sin(a), .172*np.sin(a)) for a in np.arange(18)*2*np.pi/18], .017, 5, zart=True)
    for z in (-1, 1): hv = fuz(hv, cso(gorbe([(.158, 1.09, z*.055), (.168, 1.26, z*.08), (.10, 1.44, z*.10), (-.06, 1.44, z*.10), (-.125, 1.26, z*.05), (-.115, 1.09, z*.05)], 14), .014, 5))
    targy(s, hv, 'heveder', 'mell')
    darab(s, G['helper-skirt'], 'szoknya', .32*q, tol=lambda V, k: .012 + .05*np.clip((.85*ALAKM[k] - V[:, 1])/.8, 0, 1), sim=2, fn=lambda V, k: V*A(1, 1, 1))
    return s
def tomorit(s, k, sugar=64):
    P = np.vstack(s.D[k]['P']); F = np.vstack(s.F); n = np.zeros_like(P); fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    for i in range(3): np.add.at(n, F[:, i], fn)
    n = norm(n).astype(np.float32); R = np.concatenate(s.R)
    # környezeti árnyék az alap öltözetben (bőr, haj, póló, nadrág, cipő)
    ok = np.isin(R, [R_[q] for q in ('bor_fej', 'bor_alkar', 'bor_kez', 'bor_szar', 'haj', 'polo', 'ujj', 'rovidnadrag', 'cipo')]); Fa = F[ok[F[:, 0]]].astype(np.int32); Pf = P.astype(np.float32); ao = np.ones(len(P), np.float32); f = ctypes.POINTER(ctypes.c_float); g = ctypes.POINTER(ctypes.c_int); Pc, Fc, nc = np.ascontiguousarray(Pf), np.ascontiguousarray(Fa), np.ascontiguousarray(n)
    _ao.ao(Pc.ctypes.data_as(f), len(Pc), Fc.ctypes.data_as(g), len(Fc), Pc.ctypes.data_as(f), nc.ctypes.data_as(f), len(Pc), sugar, ctypes.c_float(.5), ctypes.c_float(.02), ao.ctypes.data_as(f)); ao = np.where(np.isin(R, [R_['bor_torzs'], R_['bor_felkar'], R_['bor_comb'], R_['bor_lab']]), .85, ao)
    q = np.zeros(len(P), dtype=[('p', '<i2', 3), ('r', 'u1'), ('t', 'u1'), ('n', 'i1', 3), ('a', 'u1')]); q['p'] = np.round(P/2.0*32767); q['r'] = R; q['t'] = np.round(np.clip(np.concatenate(s.T), 0, 1.2)/1.2*255); q['n'] = np.round(n*127); q['a'] = np.round(np.clip(.25 + .75*ao, 0, 1)*255); return q
def csomagol(cs):
    for nev, q in (('ember', 1.0), ('emberkis', .30), ('embermini', .085)):
        s = keszit(q); F = np.vstack(s.F).astype(np.uint16); W = np.vstack(s.W); o = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, o, 1); w = w/w.sum(1, keepdims=True); wi = np.round(w*255).astype(int); wi[:, 0] += 255 - wi.sum(1); b = np.hstack([o, wi]).astype(np.uint8)
        cs.nyers(nev + '_i', F.ravel()); cs.nyers(nev + '_b', b)
        for k in AL: cs.nyers(f'{nev}_{k}', tomorit(s, k)); cs.d[f'{nev}_{k}']['n'] = s.n
        print(nev, s.n, 'csúcs', len(F), 'háromszög')
    cs.d['csontok'] = dict(nev=CSONT, regio=R_, fej={k: np.round(csontfejek(AL[k]), 4).tolist() for k in AL}, kezv={k: [np.round((izulet(AL[k], 'r-finger-3-1') + izulet(AL[k], 'r-finger-4-1'))/2, 4).tolist(), np.round((izulet(AL[k], 'l-finger-3-1') + izulet(AL[k], 'l-finger-4-1'))/2, 4).tolist()] for k in AL}, szem={k: np.round(SZ[k][0], 4).tolist() for k in AL}, talp={k: [np.round(izulet(AL[k], 'r-foot-1'), 4).tolist(), np.round(izulet(AL[k], 'l-foot-1'), 4).tolist()] for k in AL})
if __name__ == '__main__':
    from alap import Csomag
    c = Csomag(); csomagol(c); print(c.ir('/tmp/ember.bin')//1024, 'KB'); import json; print(json.dumps(c.d['csontok']['talp']), json.dumps(c.d['csontok']['kezv']))
