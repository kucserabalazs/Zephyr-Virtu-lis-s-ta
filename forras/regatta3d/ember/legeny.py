"""A hajók legénysége: kormányos (férfi, hosszú ujjú póló, óra), férfi vitorlázó (rövid ujj), orrember (nő, lófarok).
   Mentőmellény, rövidnadrág, sapka, napszemüveg, edzőcipő – három részletességgel, egyetlen közös képlappal → img/regatta3d/ember/legeny.bin
   A képlap átlátszósága a színezés maszkja: 1 = a hajó színével szorzódik (mellény, nadrág, sapka, póló, haj), 0 = saját színe marad."""
import sys, struct, numpy as np, cv2
import epit_emberek as e
from epit_emberek import *
from fest import terkep, tagit, darabok, ss, sav
import sapka as sp
AW, AH = 2048, 1024
# zónák: 0 bőr, 1 póló, 2 nadrág, 3 sapka, 4 mellény, 5 haj, 6 cipő és apróságok, 7 napszemüveg
def zona(r, z, rough=.8): r['k'] = np.tile([z / 255., rough, 0., 0.], (len(r['v']), 1)); return r
def lod3(r, a, b, c, err=.006): r['lod'] = (a, b, c); r['err'] = err; return r
# ---------- háló-műveletek ----------
def valogat(r, k):
    """csak a kijelölt háromszögek; a nem használt csúcsok elhagyásával"""
    F = r['ix'][k]; u, i = np.unique(F, return_inverse=True); q = {n: r[n][u] for n in ('v', 'n', 'uv', 'k', 'w')}; q['ix'] = i.reshape(-1, 3); q['m'] = [(a[u], b[u]) for a, b in r['m']]; return q
def vag(r, f):
    """vágás egy felületi mező mentén: ahol f > 0, az marad; a határ sima vonal. Vissza: (rész, határélek)"""
    F = r['ix']; n0 = len(r['v']); A = {n: r[n] for n in ('v', 'n', 'uv', 'k', 'w')}; M = r['m']; f = np.where(np.abs(f) < 1e-7, 1e-7, f); s = f[F] > 0; c = s.sum(1); ki = [F[c == 3]]; E = {}; uj = []; el = []
    def pont(a, b):
        k = (a, b) if a < b else (b, a)
        if k not in E: E[k] = n0 + len(uj); uj.append((k[0], k[1], f[k[0]] / (f[k[0]] - f[k[1]])))
        return E[k]
    T = []
    for t, q in zip(F[(c == 1) | (c == 2)], s[(c == 1) | (c == 2)]):
        if q.sum() == 1: i = int(np.argmax(q)); a, b, d = t[i], t[(i + 1) % 3], t[(i + 2) % 3]; p, g = pont(a, b), pont(a, d); T.append((a, p, g)); el.append((p, g))
        else: i = int(np.argmin(q)); a, b, d = t[i], t[(i + 1) % 3], t[(i + 2) % 3]; p, g = pont(a, b), pont(a, d); T += [(p, b, d), (p, d, g)]; el.append((g, p))
    if T: ki.append(np.array(T))
    if uj: i0 = np.array([u[0] for u in uj]); i1 = np.array([u[1] for u in uj]); t = np.array([u[2] for u in uj])[:, None]; mix = lambda a: np.concatenate([a, a[i0] * (1 - t) + a[i1] * t]); A = {n: mix(a) for n, a in A.items()}; M = [(mix(a), mix(b)) for a, b in M]
    q = dict(A, ix=np.concatenate(ki), m=M); l = np.linalg.norm(q['n'], axis=1, keepdims=True); q['n'] = q['n'] / np.maximum(l, 1e-9); F = q['ix']; u, i = np.unique(F, return_inverse=True); at = np.full(len(q['v']), -1); at[u] = np.arange(len(u)); o = {n: q[n][u] for n in ('v', 'n', 'uv', 'k', 'w')}; o['ix'] = i.reshape(-1, 3); o['m'] = [(a[u], b[u]) for a, b in M]; return o, at[np.array(el)] if el else np.zeros((0, 2), int)
def perem(r, el, lep, uvk=None):
    """a vágott szélre visszahajló perem: lep(v, n) → pontsorok listája (befelé); ettől vastagnak látszik az anyag"""
    a = np.unique(el); at = {int(x): i for i, x in enumerate(a)}; S = lep(r['v'][a], r['n'][a]); m = len(a); V = [r['v'][a]] + S; vs = np.concatenate(V); I = []
    for j in range(len(V) - 1):
        for p, q in el: x, y = at[int(p)] + j * m, at[int(q)] + j * m; I += [(x, x + m, y), (y, x + m, y + m)]
    I = np.array(I); n = normal(vs, I); rep = lambda q: np.concatenate([q[a]] * len(V)); o = dict(v=vs, n=n, uv=rep(r['uv']), k=rep(r['k']), w=rep(r['w']), ix=I, m=[(rep(x), rep(y)) for x, y in r['m']])
    if uvk is not None: o['uv'] = uvk(o)
    return o
def egybe(*L):
    """részek egyetlen résszé (közös egyszerűsítéshez)"""
    o = 0; R = dict(v=[], n=[], uv=[], k=[], w=[], ix=[]); nm = max(len(r['m']) for r in L); M = [([], []) for _ in range(nm)]
    for r in L:
        for q in ('v', 'n', 'uv', 'k', 'w'): R[q].append(r[q])
        R['ix'].append(r['ix'] + o); o += len(r['v'])
        for j in range(nm): z = r['m'][j] if j < len(r['m']) else (np.zeros_like(r['v']), np.zeros_like(r['v'])); M[j][0].append(z[0]); M[j][1].append(z[1])
    R = {q: np.concatenate(x) for q, x in R.items()}; R['m'] = [(np.concatenate(a), np.concatenate(b)) for a, b in M]; return R
def heg(r):
    """azonos helyű csúcsok összevonása (varratok nélkül)"""
    _, i, j = np.unique(np.round(r['v'], 5), axis=0, return_index=True, return_inverse=True); F = j.reshape(-1)[r['ix']]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; return r['v'][i], F, r['w'][i], i
def simit_halo(V, F, n, l=.5, k=None):
    import scipy.sparse as S
    e_ = np.unique(np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1), axis=0); A = S.coo_matrix((np.ones(len(e_) * 2), (np.r_[e_[:, 0], e_[:, 1]], np.r_[e_[:, 1], e_[:, 0]])), shape=(len(V),) * 2).tocsr(); d = np.maximum(np.asarray(A.sum(1)).ravel(), 1)[:, None]; V = V.copy(); k = 1 if k is None else k[:, None]
    for _ in range(n): V += l * k * (A @ V / d - V)
    return V
def sulysima(r, k, n=12):
    """csontsúlyok simítása a kijelölt helyen (k: 0…1 csúcsonként), hogy hajlításkor ne gyűrődjön össze a szövet"""
    _, i, j = np.unique(np.round(r['v'], 5), axis=0, return_index=True, return_inverse=True); j = j.reshape(-1); W = simit_halo(r['w'][i], j[r['ix']], n, .5, k[i]); r['w'] = W[j] / np.maximum(W[j].sum(1, keepdims=True), 1e-9); return r
def suritt(r):
    """minden háromszög négyfelé osztva"""
    F = r['ix']; n0 = len(r['v']); E = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, i = np.unique(E, axis=0, return_inverse=True); i = i.reshape(-1); m = len(F); a, b, c = n0 + i[:m], n0 + i[m:2 * m], n0 + i[2 * m:]; q = {k: np.concatenate([r[k], (r[k][u[:, 0]] + r[k][u[:, 1]]) / 2]) for k in ('v', 'n', 'uv', 'k', 'w')}; q['ix'] = np.concatenate([np.c_[F[:, 0], a, c], np.c_[a, F[:, 1], b], np.c_[c, b, F[:, 2]], np.c_[a, b, c]]); q['m'] = [(np.concatenate([x, (x[u[:, 0]] + x[u[:, 1]]) / 2]), np.concatenate([y, (y[u[:, 0]] + y[u[:, 1]]) / 2])) for x, y in r['m']]; return q
# ---------- mentőmellény ----------
KAR = [5, 6, 7, 8, 19, 21, 23, 9, 10, 11, 12, 20, 22, 24]
def smax(a, b, k): h = np.clip(.5 + .5 * (a - b) / k, 0, 1); return b * (1 - h) + a * h + k * h * (1 - h)
def smin(a, b, k): return -smax(-a, -b, k)
def mell_mezo(P, J):
    """a mellény határa a testen: alul derék, a karöltő kivágása, nyaknál elöl V alakban; > 0 belül, méterben"""
    x, y, z = P[:, 0], P[:, 1], P[:, 2]; ax = np.abs(x); xs, ys, zs = abs(J[6][0]), J[6][1], J[6][2]; yn = J[3][1]; zn = J[3][2] + .012
    d_b = y - (J[1][1] - .012 + .014 * ss(.08, .15, ax)); ea = np.hypot((y - (ys - .045)) / .148, (z - zs) / .102); d_a = smax((ea - 1) * .115, (xs - .040 - .026 * ss(ys + .015, ys - .075, y)) - ax, .020); d_p = (np.sqrt((x / .076) ** 2 + ((z - zn) / .070) ** 2 + ((y - (yn + .035)) / .100) ** 2) - 1) * .074; yv = yn - .158; d_v = np.where(z < zn - .01, (yv + 1.55 * ax - y) / 1.845, 9.); return np.minimum.reduce([d_b, d_a, smin(d_p, d_v, .015), xs - .004 - ax])
def melleny(a, J, sima=14):
    r = a.bor(list(range(NB)), mind=True); V, F, W, _ = heg(r); y = V[:, 1]; k = (y > .86) & (y < J[4][1] - .02); F = F[k[F].all(1)]; m0 = J[2][2] - .100; V = simit_halo(V, F, sima, .5, ss(.9, .97, y) * ss(J[3][1] + .02, J[3][1] - .05, y)); z_ = V[:, 2]; V[:, 2] = np.where(z_ < m0, m0 + (z_ - m0) * (.45 if sima > 100 else 1), z_); V = simit_halo(V, F, 10, .5, ss(.9, .97, V[:, 1])) if sima > 100 else V; N = normal(V, F)
    W2 = W.copy(); sm = W2[:, KAR].sum(1); W2[:, KAR] *= .22; W2[:, 2] += sm * .78 * .8; W2[:, 5] += sm * .78 * .2 * (V[:, 0] < 0); W2[:, 9] += sm * .78 * .2 * (V[:, 0] >= 0); W2[:, 2] += W2[:, 3] + W2[:, 4]; W2[:, 3:5] = 0; b = dict(v=V, n=N, uv=np.zeros((len(V), 2)), k=np.zeros((len(V), 4)), w=W2, ix=F, m=[]); b = suritt(b)
    f = mell_mezo(b['v'], J); b = valogat(dict(b, m=[(f[:, None] * [1, 0, 0], b['v'] * 0)]), np.ones(len(b['ix']), bool)); f = b['m'][0][0][:, 0]; q, _ = vag(b, f); jo = legnagyobb(q); c0 = q['v'][np.unique(q['ix'][~jo])]; f = np.where(kozel(b['v'], c0), -abs(f) - .001, f) if len(c0) else f; q, el = vag(b, f); fv = q['m'][0][0][:, 0]; q['m'] = []; ph = np.arctan2(q['v'][:, 0], -(q['v'][:, 2] - J[2][2])); old = ss(.95, 1.10, np.abs(ph)) * ss(1.98, 1.84, np.abs(ph)) * ss(J[6][1] - .10, J[6][1] - .14, q['v'][:, 1]); t = .008 + (.026 - .011 * old) * ss(0, .024, fv) ** .7; alap = q['v'].copy(); nv, nf, _, _ = heg(q); ns_ = normal(simit_halo(nv, nf, 24), nf); from scipy.spatial import cKDTree; n1_ = ns_[cKDTree(nv).query(q['v'])[1]]; q['v'] = q['v'] + n1_ * t[:, None]; q['n'] = n1_; q['n'] = normal(q['v'], q['ix']); p = perem(q, el, lambda v, n: [v - n * .004 * 0 - nb(alap, el, q) * .010])
    return q, p, fv, el, (b['v'], normal(b['v'], b['ix']), f)
def kozel(V, C, d=.022):
    from scipy.spatial import cKDTree; return cKDTree(C).query(V)[0] < d
def legnagyobb(r):
    _, j = np.unique(np.round(r['v'], 5), axis=0, return_inverse=True); c, n = darabok(j.reshape(-1)[r['ix']], j.max() + 1); return c == np.bincount(c).argmax()
def nb(alap, el, q): a = np.unique(el); return q['n'][a]

# ---------- ruhák, végtagok ----------
def fel_al(r):
    """a ruha felső (póló) és alsó (nadrág) darabjai"""
    _, F, _, _ = heg(r); _, j = np.unique(np.round(r['v'], 5), axis=0, return_inverse=True); c, n = darabok(j.reshape(-1)[r['ix']], j.max() + 1); y = r['v'][r['ix']].mean(1)[:, 1]; t = np.array([y[c == i].mean() > 1.02 for i in range(n)])[c]; return valogat(r, t), valogat(r, ~t)
def nadrag(r, J, yh, bo=.012):
    """rövidnadrág: a hosszú nadrág a térd fölött levágva, lazán álló szárral, belül visszahajtott szegéllyel"""
    x0 = abs(J[14][0]); z0 = J[14][2]; q = dict(r); V = q['v'].copy(); s = np.where(V[:, 0] < 0, -1, 1); yc = J[13][1] - .085; k = ss(yc + .03, yh, V[:, 1]); d = np.c_[V[:, 0] - s * x0, np.zeros(len(V)), V[:, 2] - z0]; l = np.linalg.norm(d, axis=1, keepdims=True); V += d / np.maximum(l, 1e-6) * (bo * k)[:, None]; q['v'] = V; o, el = vag(q, V[:, 1] - yh - .006 * np.sin(V[:, 2] * 31 + V[:, 0] * 11)); a = np.unique(el)
    def lep(v, n): s = np.where(v[:, 0] < 0, -1, 1); d = np.c_[v[:, 0] - s * x0, np.zeros(len(v)), v[:, 2] - z0]; d /= np.linalg.norm(d, axis=1, keepdims=True); return [v - d * .007 + [0, -.001, 0], v - d * .010 + [0, .030, 0]]
    p = perem(o, el, lep); return o, p
def szemuveg(FE, y0, J):
    """körbefutó sportszemüveg: két lencse egy darabban, orrkivágással, vékony szárral a fülig"""
    nu, nv = 28, 6; ph = np.linspace(-1.12, 1.12, nu + 1); yk = y0 - .118; P = np.zeros((nv + 1, nu + 1, 3)); ax = np.abs(ph); fel = .0205 - .006 * ss(.6, 1.12, ax) - .003 * ss(.14, .0, ax); al = -.0225 * ss(.02, .30, ax) * (1 - .62 * ss(.68, 1.12, ax)) - .0015
    R = np.array([FE(p, np.arcsin(np.clip((yk - FE.o[1]) / .10, -.9, .9))) for p in ph]); R = np.convolve(np.r_[[R[0]] * 3, R, [R[-1]] * 3], np.ones(7) / 7, 'valid')
    for j in range(nv + 1): t = j / nv; h = al + (fel - al) * t; P[j, :, 0] = np.sin(ph) * (R + .0105 - .004 * ss(.75, 1.12, ax)); P[j, :, 2] = FE.o[2] - np.cos(ph) * (R + .0105 - .004 * ss(.75, 1.12, ax)) + .0035 * (t - .5) ** 2 * 4 - .003 * t; P[j, :, 1] = yk + h
    L = [sp.racs(P, ford=False)]
    for s in (-1, 1):  # szárak
        n = 7; Q = np.zeros((3, n + 1, 3)); a = np.linspace(1.10, 1.92, n + 1) * s; r = np.array([FE(p, 0.) for p in a]) + .0045
        for j, h in enumerate((.0035, -.0035, .0035)): Q[j, :, 0] = np.sin(a) * (r - (.0025 if j == 2 else 0)); Q[j, :, 2] = FE.o[2] - np.cos(a) * (r - (.0025 if j == 2 else 0)); Q[j, :, 1] = yk + .009 + h - .006 * np.linspace(0, 1, n + 1) ** 2
        L.append(sp.racs(Q, ford=s > 0))
    return [sp.csont(q, 4, NB) for q in L]
def ora(kez_v, J, i=0):
    """karóra a csukló fölött: szíj és számlap; a kar valódi vastagságára"""
    A, B = J[[7, 11][i]], J[[8, 12][i]]; u = (B - A) / np.linalg.norm(B - A); c = B - u * .022; d = kez_v - c; h = d @ u; k = np.abs(h) < .02; q = d[k] - np.outer(h[k], u); e0 = np.cross(u, [0, 0, 1.]); e0 /= np.linalg.norm(e0); e1 = np.cross(u, e0); an = np.arctan2(q @ e1, q @ e0); r = np.linalg.norm(q, axis=1); g = np.linspace(0, 2 * np.pi, 17); R = np.array([np.median(r[np.abs((an - t + np.pi) % (2 * np.pi) - np.pi) < .5]) if (np.abs((an - t + np.pi) % (2 * np.pi) - np.pi) < .5).any() else .028 for t in g]) + .0035; pr = [(-.010, -.003), (-.010, 0), (.010, 0), (.010, -.003)]; P = np.stack([c + u * a + (np.outer(np.cos(g), e0) + np.outer(np.sin(g), e1)) * (R + b)[:, None] for a, b in pr]); L = [sp.racs(P, zar=True, ford=False)]
    # számlap a kézháton (a kar külső oldalán)
    o = np.array([[-1, 1][i] * np.cos(np.radians(40)), np.sin(np.radians(40)), 0]); o -= u * (o @ u); o /= np.linalg.norm(o); t = np.cross(u, o); rr = R.mean(); g2 = np.linspace(0, 2 * np.pi, 13); S = np.stack([c + o * (rr + hh) + (np.outer(np.cos(g2), u) + np.outer(np.sin(g2), t)) * q_ for q_, hh in ((.0165, -.004), (.0165, .0045), (.0145, .0065), (0, .0065))]); L.append(sp.racs(S, zar=True, ford=False)); return L

# ---------- közeli árnyék ----------
def arnyek(L, R=.11, ns=40):
    """minden rész minden csúcsára: mennyire takarják a közeli felületek (k[:, 3], 1 = szabad)"""
    exe = '/tmp/arnyek'; subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-w', '-o', exe, D + '/arnyek.c', '-lm'], check=True); V = np.concatenate([np.c_[r['v'], r['n']] for r in L]).astype('<f4'); T = np.concatenate([r['v'][r['ix']].reshape(-1, 9) for r in L]).astype('<f4'); open('/tmp/ao.bin', 'wb').write(struct.pack('<iiif', len(V), len(T), ns, R) + V.tobytes() + T.tobytes()); subprocess.run([exe, '/tmp/ao.bin', '/tmp/ao.ki'], check=True); a = np.fromfile('/tmp/ao.ki', '<f4'); o = 0
    for r in L: r['k'][:, 3] = np.clip(a[o:o + len(r['v'])], 0, 1); o += len(r['v'])
# ---------- képlap ----------
F_ = {'k': (0, 0), 'f': (256, 0), 'n': (512, 0)}; FO = {'k': (768, 0), 'f': (852, 0), 'n': (936, 0)}; HA = {'k': (1024, 864), 'f': (1184, 864), 'n': (1344, 864)}; RU = {'k': (1024, 544), 'f': (1344, 544), 'n': (1664, 544)}; TE = {'k': (0, 480), 'f': (0, 480), 'n': (512, 480)}
KE = (768, 92, 256, 120); CI = (1792, 0, 256, 256); ME = (1024, 0, 768, 384); SA = ((1024, 384, 512, 160), (1536, 384, 512, 160)); AP = (1504, 864)       # apróságok 32×32-es színmintái
APRO = dict(fekete=0, ezust=1, lencse=2, szaj=3, sotet=4, feher=5)
def folt(r, nev): r['uv'] = np.tile([(AP[0] + APRO[nev] * 40 + 20) / AW, (AP[1] + 20) / AH], (len(r['v']), 1)); return r
def ruhakep(L, NL, nev, ruha_, po, J, hosszu):
    """póló és nadrág képe: világos, színezhető szövet; ráncok domborzata"""
    X, Y = RU[nev]; S = 1024; d = cv2.resize(u8(ruha_ + '_dye.jpg'), (S, S), interpolation=cv2.INTER_AREA).astype(np.float32).mean(2) / 255; nm = cv2.resize(u8(ruha_ + '_normal.jpg'), (S, S), interpolation=cv2.INTER_AREA).astype(np.float32) / 255 * 2 - 1
    P, N, K = terkep(po['v'], po['n'], po['ix'], po['ix'], np.c_[po['uv'][:, 0], 1 - po['uv'][:, 1]], np.zeros(len(po['ix']), int), S); pk = K >= 0; pk2 = cv2.dilate(pk.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool); im = np.ones((S, S, 4), np.float32); na = ~pk2; det = np.clip(simit(d, 26.), .72, 1.22); im[..., :3] = np.where(na[..., None], (.80 * det)[..., None], .93)
    # a póló ráncai: a könyöknél, a hónaljnál és a kézelőnél gyűrűs, a deréknál függőleges redők
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x); sg = np.sign(x); xs, ys, zs = abs(J[6][0]), J[6][1], J[6][2]; ka = (ax - xs) * np.sin(np.radians(40)) - (y - ys) * np.cos(np.radians(40)); q = (ax - xs) * np.cos(np.radians(40)) + (y - ys) * np.sin(np.radians(40)); th = np.arctan2(z - zs, q); ua = np.linalg.norm(J[7] - J[6]); R = np.random.default_rng(11); zaj = lambda f, s: sum(np.sin(x * f * R.uniform(-1, 1) * 6.28 + y * f * R.uniform(-1, 1) * 6.28 + z * f * R.uniform(-1, 1) * 6.28 + R.uniform(0, 6.28)) for _ in range(5)) / 5 * s
    kr = (ka > .02) & (ax > xs - .03); w = np.exp(-((ka - ua) / .055) ** 2) * (.35 + .65 * ss(-.4, .8, np.cos(th - np.pi))) + .75 * np.exp(-((ka - .06) / .045) ** 2) * ss(.2, -.8, np.cos(th)) + (.8 * np.exp(-((ka - ua * 1.95) / .05) ** 2) if hosszu else 0) + .16; fi = ka / .031 + .55 * np.cos(th + .6 * sg) + zaj(9, 1.1); h = np.where(kr, .0052 * w * (np.sin(fi * 6.28) * .5 + .5) ** 1.7 + zaj(16, .0007), 0); al = ss(J[1][1] + .10, J[1][1] - .06, y); h += np.where(~kr & pk, .0060 * al * (np.sin((np.arctan2(x, -(z - .02)) * 6.2 + zaj(5, 1.6)) * 2) * .5 + .5) + zaj(13, .0009), 0)
    h = cv2.GaussianBlur(np.where(pk, h, 0).astype(np.float32), (0, 0), 1.6); dp = np.linalg.norm(np.gradient(P, axis=1), axis=2); dq = np.linalg.norm(np.gradient(P, axis=0), axis=2); g = lambda a: np.clip(cv2.GaussianBlur(np.where(cv2.erode(pk.astype(np.uint8), np.ones((3, 3))) > 0, a, np.median(a[pk])).astype(np.float32), (0, 0), 3), 1e-5, 1); gx, gy = np.gradient(h, axis=1) / g(dp), np.gradient(h, axis=0) / g(dq); n2 = np.stack([-gx, gy, np.ones_like(gx)], -1); n2 /= np.linalg.norm(n2, axis=2, keepdims=True); nm = np.where(pk2[..., None], n2, nm * [1.25, 1.25, 1]); nm /= np.linalg.norm(nm, axis=2, keepdims=True); arny = np.clip(1 - (cv2.GaussianBlur(h, (0, 0), 5) - h) * 95, .72, 1.08); im[..., :3] *= np.where(pk2, arny, 1)[..., None]
    f = L.tesz((np.clip(im, 0, 1) * 255).astype(np.uint8), (0, 0, S, S), (X, Y, 320, 320)); NL.tesz((nm * 127.5 + 127.5).clip(0, 255).astype(np.uint8), (0, 0, S, S), (X, Y, 320, 320)); return f
def mellenykep(L, NL):
    """mentőmellény kiterítve: u = irányszög (0,5 = elöl), v = magasság; piros habtömbök, fekete oldal, hevederek csattal, cipzár"""
    X, Y, W, H = ME; S = 2; w, h = W * S, H * S; x, y = np.meshgrid(np.arange(w) + .5, np.arange(h) + .5); ph = (x / S - 24) / 720 * 2 * np.pi - np.pi; t = 1.12 - (y / S) / H * 1.24; mm = lambda a: a * 160.; vm = lambda a: a * 475.; ap = np.abs(((ph + np.pi) % (2 * np.pi)) - np.pi); im = np.zeros((h, w, 4), np.float32); im[..., :3] = (.052, .054, .062); hh = np.zeros((h, w), np.float32)
    def tomb(a0, a1, t0, t1, vast=5., r=9.):  # lekerekített habtömb: távolság a szélétől mm-ben
        dx = np.minimum(mm(ap - a0), mm(a1 - ap)); dy = np.minimum(vm(t - t0), vm(t1 - t)); d = np.where((dx < r) & (dy < r), r - np.hypot(np.maximum(r - dx, 0), np.maximum(r - dy, 0)), np.minimum(dx, dy)); k = d > 0; p = (1 - np.exp(-np.maximum(d, 0) / 7.)) * vast; hh[:] = np.where(k, p, hh); sz = .90 * (.62 + .38 * ss(0, 6, d)); im[k, :3] = sz[k][:, None]; im[k, 3] = 1; v = k & (np.abs(d - 3.6) < .55) & (((x + y) / S * 1.4 % 3.4) < 2.1); im[v, :3] = .60
    tomb(.050, 1.00, .475, 1.30); tomb(.050, 1.00, -.20, .445); tomb(1.92, 4.0, .33, 1.30); tomb(1.92, 4.0, -.20, .30); tomb(1.02, 1.90, .62, 1.30)
    k = (ap > 1.03) & (ap < 1.90) & (t < .60); im[k, :3] = (.060 + .018 * np.sin(x * 1.57) * np.sin(y * 1.57))[k][:, None]                       # oldalt hálószövet
    for tk in (.13, .35):  # hevederek körben elöl-oldalt
        d = np.abs(vm(t - tk)); k = (d < 12.5) & (ap < 2.02) & (ap > .035); sz = .066 + .020 * np.sin(x * 1.1) * np.sign(np.sin(y * 2.2)); im[k, :3] = sz[k][:, None]; im[k, 3] = 0; hh[k] = 7.2; sv = k & (np.abs(d - 10.3) < .7); im[sv, :3] = .13
        c = np.where(ph > 0, 1, 0) * 0 + mm(np.abs(ph - .235)); k = (c < 25) & (d < 16.5); im[k, :3] = .030; im[k, 3] = 0; hh[k] = 11.5; k = (c < 25) & (np.abs(d - 9) < 1.1) & (c > 4); im[k, :3] = .10; k = (c < 2) & (d < 16); im[k, :3] = .012; hh[k] = 9.
        for a in (.62, -.62): c = mm(np.abs(ph - a)); k = (c < 7) & (d < 15.5); im[k, :3] = .036; im[k, 3] = 0; hh[k] = 10.
    d = mm(ap); k = d < 7.5; im[k, :3] = .040; im[k, 3] = 0; hh[k] = 2.; k = d < 2.6; fog = (vm(t) % 3.2) < 1.7; im[k & fog, :3] = .62; hh[k] = 3.2; k = (d < 4) & (np.abs(vm(t - .705)) < 11); im[k, :3] = .55; hh[k] = 5.
    k = (ap > 2.84) & (np.abs(vm(t - .84)) < 15); im[k, :3] = .80; im[k, 3] = 0; hh[k] = 6.2; k2 = k & (((x / S) % 9 < 1.0) | ((y / S) % 9 < 1.0)); im[k2, :3] = .66                 # fényvisszaverő csík a háton
    zaj = cv2.GaussianBlur(np.random.default_rng(3).random((h, w)).astype(np.float32), (0, 0), 7); zaj = (zaj - zaj.mean()) / zaj.std(); hh += zaj * .55 * im[..., 3]; hs = cv2.GaussianBlur(hh, (0, 0), 1.3); im[..., :3] *= np.clip(1 - (cv2.GaussianBlur(hs, (0, 0), 9) - hs) * .055, .62, 1.12)[..., None]; gx = np.gradient(hs, axis=1) / (160. * 2 * np.pi / 720 / S); gy = np.gradient(hs, axis=0) / (475. * 1.24 / H / S); n = np.stack([-gx * .62, gy * .62, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=2, keepdims=True); L.tesz((np.clip(im, 0, 1) * 255).astype(np.uint8), (0, 0, w, h), ME); NL.tesz((n * 127.5 + 127.5).clip(0, 255).astype(np.uint8), (0, 0, w, h), ME)
def mellenyuv(r, J):
    """hengeres kiterítés; a hátsó középvonalon a lap ráhagyására fut át"""
    v = r['v']; ph = np.arctan2(v[:, 0], -(v[:, 2] - J[2][2])); F = r['ix'].copy(); t = (v[:, 1] - J[1][1]) / (J[3][1] - J[1][1]); p = ph[F]; sp_ = (p.max(1) - p.min(1)) > np.pi; uj = {}; add = []
    for i in np.nonzero(sp_)[0]:
        for c in range(3):
            a = F[i, c]
            if ph[a] < 0:
                if a not in uj: uj[a] = len(v) + len(add); add.append(a)
                F[i, c] = uj[a]
    a = np.array(add, int); q = {k: np.concatenate([r[k], r[k][a]]) for k in ('v', 'n', 'uv', 'k', 'w')}; ph = np.r_[ph, ph[a] + 2 * np.pi]; t = np.r_[t, t[a]]; X, Y, W, H = ME; q['uv'] = np.c_[(X + 24 + (ph + np.pi) / (2 * np.pi) * 720) / AW, (Y + np.clip((1.12 - t) / 1.24, .004, .996) * H) / AH]; q['ix'] = F; q['m'] = []; return q
def sapkakep(L, NL):
    """fehér sapka varrásokkal; a második változaton elöl a Zephyr embléma (a saját hajó legénységének)"""
    lo = np.asarray(Image.open(D + '/../../../weboldal/stegjatekok/img/zephyr-logo-s.png').convert('RGBA')); a = lo[..., 3] > 12; yy, xx = np.nonzero(a); lo = lo[yy.min():yy.max() + 1, xx.min():xx.max() + 1]
    for i, (X, Y, W, H) in enumerate(SA):
        S = 3; w, h = W * S, H * S; x, y = np.meshgrid((np.arange(w) + .5) / w, (np.arange(h) + .5) / h); im = np.ones((h, w, 4), np.float32); im[..., :3] = .95; hh = np.zeros((h, w), np.float32); k = y < .74; b = np.abs(((x * 6 + .5) % 1) - .5) / 6 * 560                    # mm a szeletvarrástól
        im[k, :3] *= (1 - .30 * np.exp(-(b / 1.1) ** 2))[k][:, None]; hh -= 1.1 * np.exp(-(b / 1.6) ** 2) * k; v = k & (np.abs(b - 3.4) < .45) & ((y * 340 % 3.2) < 2.); im[v, :3] = .80; s = y / .74 * 150; k = (y < .74) & (np.abs(s - 14) < .5) & ((x * 560 % 3.2) < 2.); im[k, :3] = .78
        for q in range(6): c = (q + .5) / 6; k = np.hypot((x - c) * 560, s - 88) < 2.6; im[k, :3] = .55; hh[k] = -1.4
        k = (y > .75) & (y < .875); r_ = ((y - .76) / .11) * 78; m = k & (np.abs((r_ % 9.5) - 4.7) < .5) & ((x * 260 % 3.2) < 2.1); im[m, :3] = .82; k = y > .875; im[k, :3] = .70
        if i: lw = 128 * S; lh = int(lw * lo.shape[0] / lo.shape[1] * 1.12); q = cv2.resize(lo, (lw, lh), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; x0 = w // 2 - lw // 2; y0 = int(h * .74 * .40) - lh // 2; c = q[::-1, ::-1]; R = im[y0:y0 + lh, x0:x0 + lw]; al = c[..., 3:4]; R[..., :3] = R[..., :3] * (1 - al) + c[..., :3] * al; R[..., 3:4] = np.minimum(R[..., 3:4], 1 - al)
        hs = cv2.GaussianBlur(hh, (0, 0), 1.2); n = np.stack([-np.gradient(hs, axis=1) / (560. / w), -np.gradient(hs, axis=0) / (200. / h), np.ones_like(hs)], -1); n /= np.linalg.norm(n, axis=2, keepdims=True); L.tesz((np.clip(im, 0, 1) * 255).astype(np.uint8), (0, 0, w, h), (X, Y, W, H)); NL.tesz((n * 127.5 + 127.5).clip(0, 255).astype(np.uint8), (0, 0, w, h), (X, Y, W, H))
def cipokep(L):
    c = u8('outfit_shoes05.jpg').astype(np.float32); g = c @ np.array([.3, .55, .15], np.float32); z = c[..., 1] - np.maximum(c[..., 0], c[..., 2]); g = np.where(z > 14, g * .45, g); o = np.dstack([g * .98, g * 1.0, g * 1.04]); o = np.clip((o / 255) ** .92 * 255 * 1.05, 0, 255).astype(np.uint8); o = np.dstack([o, np.zeros(o.shape[:2], np.uint8)]); return L.tesz(o, (0, 0, *o.shape[1::-1]), CI)

# ---------- összeállítás ----------
MOSOLY = {E + 'mouth-corner-puller': .42, **{f'cheek/{o}-cheek-trans-up': .15 for o in 'lr'}}
LEG = dict(
    k=dict(nem='m', w={**FERFI(), **DERUS(.35, .0), 'chin/chin-prominent-incr': .3, 'chin/chin-width-incr': .25, 'head/head-rectangular': .3}, ruha='outfit_male_casualsuit02', haj='hair_short01', bor='skin_young_caucasian_male.jpg', yh=.080, sima=40),
    f=dict(nem='m', w={**FERFI(izom=.55), **DERUS(.9, .0), 'head/head-oval': .5, 'chin/chin-width-decr': .25, 'cheek/l-cheek-bones-incr': .3, 'cheek/r-cheek-bones-incr': .3}, ruha='outfit_male_casualsuit04', haj='hair_short04', bor='skin_young_caucasian_male2.jpg', yh=.080, sima=40),
    n=dict(nem='f', w={**NO(), **DERUS(.85, .0), 'head/head-oval': .4, 'chin/chin-width-decr': .3}, ruha='outfit_female_casualsuit01', haj='hair_ponytail01', bor='skin_young_caucasian_female.jpg', yh=.110, sima=130))
def epit(nev, L, NL, kesz):
    c = LEG[nev]; vz = VM if c['nem'] == 'm' else VF; J = np.array(vz[0]); a = Alak({**c['w'], **MOSOLY}, None, vz, 'laza'); q, p, fv, el, (bv, bn, bf) = melleny(a, J, c['sima']); test_ = a.bor(list(range(NB)), mind=True); r = a.ratet(c['ruha']); cip = a.ratet('shoes_shoes05'); po, na = fel_al(r); hosszu = nev == 'k'
    # póló: a mellény alatt a testhez simul; ami nem látszik, elmarad
    fr = ruhakep(L, NL, nev, c['ruha'], po, J, hosszu); from scipy.spatial import cKDTree; d, j = cKDTree(bv).query(po['v']); n_ = bn[j]; o = po['v'] - bv[j]; s = (o * n_).sum(1); m = bf[j]; lim = .0040 + .026 * ss(0, .085, -m); d2, j2 = cKDTree(bv).query(na['v']); sn = ((na['v'] - bv[j2]) * bn[j2]).sum(1); s2 = np.minimum(sn, .009 + .05 * ss(J[0][1] + .005, J[0][1] - .06, na['v'][:, 1])); na['v'] = na['v'] + bn[j2] * (s2 - sn)[:, None]; sn = s2; d3, j3 = cKDTree(na['v']).query(po['v'], k=6); felt = np.where((po['v'][:, 1] < na['v'][:, 1].max() + .012) & (d3[:, 0] < .06), sn[j3].max(1) + .006, -9.); po['v'] = po['v'] + n_ * (np.maximum(np.minimum(s, lim), felt) - s)[:, None]; po['uv'] = fr(po['uv']); po, _ = vag(po, .030 - m); hem = po['v'][:, 1][np.abs(po['v'][:, 0]) < .1].min(); zona(po, 1, .88); KK = [6, 7, 19, 21, 23, 10, 11, 20, 22, 24]; g = (.62 * ss(J[10][0] + .012, J[10][0] - .045, np.abs(po['v'][:, 0])) * ss(J[10][1] + .02, J[10][1] - .06, po['v'][:, 1]))[:, None]; ki_ = (po['w'][:, KK] * g).sum(1); po['w'][:, KK] *= 1 - g; po['w'][:, 2] += ki_
    na['uv'] = fr(na['uv']); yh = J[14][1] + c['yh']; v_ = na['v']; sulysima(na, ss(.085, .035, np.abs(v_[:, 0])) * ss(J[13][1] - .22, J[13][1] - .15, v_[:, 1]) * ss(J[13][1] + .03, J[13][1] - .02, v_[:, 1]), 26); n1, n2 = nadrag(na, J, yh); nad = egybe(n1, n2); d4, j4 = cKDTree(na['v']).query(po['v'], k=8); g = (ss(na['v'][:, 1].max() + .03, na['v'][:, 1].max() - .02, po['v'][:, 1]) * (np.abs(po['v'][:, 0]) < .24))[:, None]; sw = (na['w'][j4] * (1 / (d4 + .01))[:, :, None]).sum(1); sw /= sw.sum(1, keepdims=True); po['w'] = po['w'] * (1 - g) + sw * g; sulysima(po, ss(hem + .10, hem + .05, po['v'][:, 1]), 6); nad, _ = vag(nad, hem + .034 - nad['v'][:, 1]); zona(nad, 2, .86)
    # mellény: a szélén fekete szegély (k[2] = távolság a széltől)
    q['m'] = []; p['m'] = []; mel = egybe(q, p); mel['k'] = np.c_[np.full(len(mel['v']), 4 / 255.), np.full(len(mel['v']), .74), np.r_[np.clip(fv / .030, 0, 1), np.zeros(len(p['v']))], np.zeros(len(mel['v']))]; mel = mellenyuv(mel, J)
    # bőr: lábszár, kar, kéz, fej
    S = u8(c['bor']); tk = TE[nev]
    if tk not in kesz: kesz[tk] = L.tesz(np.dstack([S, np.zeros(S.shape[:2], np.uint8)]), (0, 0, 2048, 2048), (*tk, 512, 512))
    ft = kesz[tk]; lab = a.bor([13, 14, 15, 16, 17, 18], mind=True); lab, _ = vag(lab, np.minimum(yh + .045 - lab['v'][:, 1], lab['v'][:, 1] - .096)); lab['uv'] = ft(lab['uv']); zona(lab, 0, .55); kar = a.bor([5, 6, 7, 9, 10, 11, 19, 20, 21, 22, 23, 24]); hossz = lambda v: (np.abs(v[:, 0]) - J[10][0]) * np.sin(np.radians(40)) - (v[:, 1] - J[10][1]) * np.cos(np.radians(40)); ve = hossz(po['v'])[po['w'][:, [6, 7, 10, 11, 21, 22, 23, 24]].sum(1) > .7].max(); kar, _ = vag(kar, hossz(kar['v']) - ve + .055); kar['uv'] = ft(kar['uv']); zona(kar, 0, .55)
    if nev == 'n': yn = J[3][1]; v_ = test_['v']; nyak, _ = vag(test_, np.minimum.reduce([v_[:, 1] - (yn - .060), yn + .02 - v_[:, 1], .040 - np.abs(v_[:, 0]), .02 - v_[:, 2]])); nyak['uv'] = ft(nyak['uv']); zona(nyak, 0, .55); kar = egybe(kar, nyak)
    kez = a.bor(KEZ, kez=True); kez['m'] = [kez['m'][1]]
    if 'kez' not in kesz: kesz['kez'] = L.tesz(np.dstack([S, np.zeros(S.shape[:2], np.uint8)]), (738, 1640, 836, 390), KE)
    kez['uv'] = kesz['kez'](kez['uv']); zona(kez, 0, .58); sock = cip; cip, _ = vag(sock, .108 - sock['v'][:, 1]); fc = kesz.setdefault('cipo', None) or cipokep(L); kesz['cipo'] = fc; cip['uv'] = fc(cip['uv']); zona(cip, 6, .62); a.talp = float(-cip['v'][:, 1].min())
    B, fb = borlap(c['bor'], 'eyes_brown.png'); fej_ = a.bor(FEJ, mind=True); u = arcuv(fej_['uv'], fb) * [1024, 1536]; bal = u[:, 0] < 737; X, Y = F_[nev]; X2, Y2 = FO[nev]; al = lambda im: np.dstack([im, np.zeros(im.shape[:2], np.uint8)]); L.tesz(al(B.im), (0, 0, 736, 1385), (X, Y, 256, 480)); L.tesz(al(B.im), (742, 1130, 282, 248), (X2, Y2, 82, 84)); fej_['uv'] = np.where(bal[:, None], np.c_[X + u[:, 0] * 256 / 736, Y + u[:, 1] * 480 / 1385], np.c_[X2 + (u[:, 0] - 742) * 82 / 282, Y2 + (u[:, 1] - 1130) * 84 / 248]) / [AW, AH]; zona(fej_, 0, .52)
    FE = sp.Fej(fej_['v'], fej_['ix'], J[4][1] + .055, J[4][2] + .012); y0 = fej_['v'][:, 1].max(); yf, yb = y0 - .078, y0 - .118; szel = lambda v: yb + (yf - yb) * (.5 + .5 * np.cos(np.arctan2(v[:, 0], -(v[:, 2] - FE.o[2])))); hv = a.ratet(c['haj']); hv['v'] = hv['v'] + sp.nyomas(hv['v'], FE, yf, yb); hi = szinez(u8(c['haj'] + '.png', 'RGBA'), [.74, .74, .74]); hx = HA[nev]; hv['uv'] = L.tesz(hajkep(hi), (0, 0, 2048, 2048), (*hx, 160, 160))(hv['uv']); hv, _ = vag(hv, szel(hv['v']) + .016 - hv['v'][:, 1]); zona(hv, 5, .60); v_ = fej_['v']; fej_, _ = vag(fej_, np.minimum(szel(v_) + .012 - v_[:, 1], np.maximum(.086 - np.hypot(v_[:, 0], v_[:, 2] - J[3][2] - .010), v_[:, 1] - J[3][1] - .012)))
    S_, _ = sp.sapka(FE, yf, yb, NB); sx, sy, sw, sh = SA[0]
    for g in S_: g['uv'] = np.c_[(sx + g['uv'][:, 0] * sw) / AW, (sy + g['uv'][:, 1] * sh) / AH]; zona(g, 3, .82)
    G = szemuveg(FE, y0, J); [folt(zona(g, 7, .10), 'lencse' if i == 0 else 'fekete') for i, g in enumerate(G)]
    for g in G: g['ix'] = g['ix'][:, [0, 2, 1]]; g['n'] = -g['n']
    P = [lod3(fej_, 1000, 330, 110, .008), lod3(hv, 900 if nev == 'n' else 600, 240, 80, .02), lod3(S_[0], 300, 100, 40, .02), lod3(S_[1], 100, 34, 14, .02), lod3(S_[2], 80, 20, 10, .02), lod3(S_[3], 16, 0, 0, .1), lod3(G[0], 130, 44, 14, .02), lod3(egybe(*G[1:]), 28, 8, 0, .05), lod3(mel, 1650, 480, 150, .012), lod3(po, 1150 if hosszu else 900, 340, 120, .012), lod3(nad, 560, 180, 70, .012), lod3(lab, 700, 230, 80, .012), lod3(kez, 940, 260, 72, .02), lod3(cip, 620, 170, 60, .02)]
    if len(kar['ix']) > 60: P.append(lod3(kar, 130 if hosszu else 520, 40 if hosszu else 170, 12 if hosszu else 56, .012))
    if nev == 'f': O = ora(np.concatenate([kez['v'], kar['v']]), J, 0); folt(zona(O[0], 6, .5), 'sotet'); folt(zona(O[1], 6, .22), 'fekete'); w_ = np.zeros(NB); w_[23] = 1; [o_.update(w=np.tile(w_, (len(o_['v']), 1)), m=[]) for o_ in O]; P.append(lod3(egybe(*O), 90, 24, 0, .05))
    arnyek(P); return a, P, vz
def legenyseg():
    L = Lap(AW, AH, True, (128, 128, 128)); NL = Lap(AW, AH, hatter=(128, 128, 255)); mellenykep(L, NL); sapkakep(L, NL); N = Nyers('legeny'); kesz = {}; V = {}
    for i, k in enumerate(((.022, .023, .027), (.62, .63, .65), (.030, .034, .046), (.30, .12, .10), (.045, .047, .055), (.93, .93, .92))): cv2.rectangle(L.im, (AP[0] + i * 40, AP[1]), (AP[0] + i * 40 + 39, AP[1] + 39), (*[int((x ** (1 / 2.2) if False else x) * 255) for x in k], 0), -1)
    for nev in LEG:
        a, P, vz = epit(nev, L, NL, kesz); N.resz(nev, P); N.H['p'][nev]['nem'] = LEG[nev]['nem']; V[LEG[nev]['nem']] = dict(vaz(vz, a.T), an=round(vz[0][15][1] + a.talp, 4))
    N.H['sk'], N.H['skf'] = V['m'], V['f']; N.kep('lap', L.im, 86); N.kep('nrm', NL.im, 88); N.ki(); json.dump({k: dict(J=v['J'], L=v['L'], an=v['an']) for k, v in V.items()}, open(D + '/../src/gfx/vazak.json', 'w'), separators=(',', ':')); return L, NL
if __name__ == '__main__': legenyseg()
