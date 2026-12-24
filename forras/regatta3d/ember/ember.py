"""Emberalak építése: MakeHuman (CC0) alapháló + alakformák + ruha + haj → a játék 19 csontos vázára illesztve"""
import json, numpy as np
from pakk import pack, targets, cat, A
VAZ = json.load(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/vaz.json')); MJ = np.array(VAZ['J']); L = VAZ['L']; AB = VAZ['AB']; H = VAZ['H']
BM, BA = pack('base.pack'); P0 = BA['positions'].reshape(-1, 3).astype(float); NV = len(P0); BN = [b['name'] for b in BM['bones']]; BI = {n: i for i, n in enumerate(BN)}
TM, TA = targets()
def alak(w):
    """w: {alakforma: súly} → csúcshelyek"""
    P = P0.copy()
    for k, v in w.items():
        if not v: continue
        t = TM['targets'][k]; s, n, sc = t[0], t[1], t[2] if len(t) > 2 else .001; P[np.cumsum(TA['idx'][s:s + n].astype(np.int64))] += TA['d'][s:s + n] * sc * v
    return P
def makro(nem, kor=0., izom=.6, suly=.5, arany=.6, faj='caucasian'):
    """nem: 'male'/'female'; kor: 0 fiatal … 1 idős; izom, suly: 0…1 (0,5 átlagos)"""
    w = {}
    for a, ka in (('young', 1 - kor), ('old', kor)):
        if ka <= 0: continue
        w[f'macrodetails/{faj}-{nem}-{a}'] = ka
        im = {'averagemuscle': 1 - abs(izom - .5) * 2, 'maxmuscle': max(0, izom - .5) * 2, 'minmuscle': max(0, .5 - izom) * 2}; sm = {'averageweight': 1 - abs(suly - .5) * 2, 'maxweight': max(0, suly - .5) * 2, 'minweight': max(0, .5 - suly) * 2}
        for i, wi in im.items():
            for s, ws in sm.items():
                q = ka * wi * ws
                if q <= 0: continue
                w[f'macrodetails/universal-{nem}-{a}-{i}-{s}'] = q; w[f'macrodetails/proportions/{nem}-{a}-{i}-{s}-idealproportions'] = q * arany
    return w
def izuletek(P): return {k: P[v].mean(0) for k, v in BM['joints'].items()}
def csontsuly():
    W = np.zeros((NV, len(BN))); o = BA['wOff']
    for i in range(NV): W[i, BA['wBone'][o[i]:o[i + 1]]] = BA['wVal'][o[i]:o[i + 1]]
    s = W.sum(1, keepdims=True); s[s == 0] = 1; return W / s
if __name__ == '__main__':
    for nem in ('male', 'female'):
        P = alak(makro(nem)); J = izuletek(P); b = P[BA['regions'] != 255]; h = b[:, 1].max() - b[:, 1].min(); y0 = b[:, 1].min(); q = lambda a: J[a + '____head']; d = lambda a, c: np.linalg.norm(q(a) - q(c)) / h
        print(nem, 'magasság', round(h, 2), 'csípő y', round((q('upperleg01.L')[1] - y0) / h, 3), 'x', round(q('upperleg01.L')[0] / h, 3), 'váll y', round((q('upperarm01.L')[1] - y0) / h, 3), 'x', round(q('upperarm01.L')[0] / h, 3), 'felkar', round(d('upperarm01.L', 'lowerarm01.L'), 3), 'alkar', round(d('lowerarm01.L', 'wrist.L'), 3), 'comb', round(d('upperleg01.L', 'lowerleg01.L'), 3), 'lábszár', round(d('lowerleg01.L', 'foot.L'), 3), 'nyak y', round((q('neck01')[1] - y0) / h, 3), 'fej y', round((q('head')[1] - y0) / h, 3), 'boka y', round((q('foot.L')[1] - y0) / h, 3))

def ruha(nev, P, W=None):
    """rátét (ruha, haj, szem…) az alaphálóra illesztve → (csúcsok, négyszögek, uv-sarkok, uv, csontsúlyok, törlendő testcsúcsok, anyag)"""
    m, a = pack(nev); R = a['refs'].reshape(-1, 3); w = a['weights'].reshape(-1, 3); o = a['offsets'].reshape(-1, 3); s = []
    for k in range(3): v1, v2, d = m['scale'][k]; s.append(abs(P[int(v1)][k] - P[int(v2)][k]) / d)
    V = (P[R] * w[:, :, None]).sum(1) + o * np.array(s); SW = None
    if W is not None: SW = (W[R] * np.clip(w, 0, None)[:, :, None]).sum(1); t = SW.sum(1, keepdims=True); t[t == 0] = 1; SW /= t
    fs = a['faceSizes']; assert (fs <= 4).all(); F = np.full((len(fs), 4), -1, int); T = F.copy(); i = 0
    for q, n in enumerate(fs.astype(int)): F[q, :n] = a['faceVerts'][i:i + n]; T[q, :n] = a['faceUVs'][i:i + n]; i += n
    return V, F, T, a['uvs'].reshape(-1, 2), SW, a.get('deleteVerts', np.zeros(0, int)), m
def testlap():
    F = BA['faceVerts'].reshape(-1, 4).astype(int); T = BA['faceUVs'].reshape(-1, 4).astype(int); return F, T, BA['uvs'].reshape(-1, 2)
def harom(F, T):
    """négyszögek → háromszögek (sarok-indexekkel)"""
    a = []; b = []
    for f, t in zip(F, T):
        a.append((f[0], f[1], f[2])); b.append((t[0], t[1], t[2]))
        if f[3] >= 0: a.append((f[0], f[2], f[3])); b.append((t[0], t[2], t[3]))
    return np.array(a), np.array(b)
def normal(V, F3):
    n = np.zeros_like(V); e = np.cross(V[F3[:, 1]] - V[F3[:, 0]], V[F3[:, 2]] - V[F3[:, 0]])
    for k in range(3): np.add.at(n, F3[:, k], e)
    l = np.linalg.norm(n, axis=1, keepdims=True); l[l == 0] = 1; return n / l
def szet(V, N, F3, T3, UV, extra=()):
    """uv-varratok mentén szétválasztott csúcsok → (hely, normális, uv, index, extrák…)"""
    k = F3.reshape(-1).astype(np.int64) * 1000003 + T3.reshape(-1); u, i, inv = np.unique(k, return_index=True, return_inverse=True); f = F3.reshape(-1)[i]; t = T3.reshape(-1)[i]
    return V[f], N[f], UV[t], inv.reshape(-1, 3), f, *[e[f] for e in extra]

# ---------- átállítás a játék alaptartásába (egyenes állás, karok 40°-ra oldalra), 19 csont ----------
import re
def csop(n):
    s = 0 if n.endswith('.L') else 1 if n.endswith('.R') else None; b = n[:-2] if s is not None else n
    if b in ('root', 'pelvis', 'spine05'): return 0
    if b in ('spine04', 'spine03'): return 1
    if b in ('spine02', 'spine01', 'breast'): return 2
    if b.startswith('neck'): return 3
    if b in ('clavicle', 'shoulder01'): return [5, 9][s]
    if b.startswith('upperarm'): return [6, 10][s]
    if b.startswith('lowerarm'): return [7, 11][s]
    if b.startswith(('wrist', 'metacarpal', 'finger')): return [8, 12][s]
    if b.startswith('upperleg'): return [13, 16][s]
    if b.startswith('lowerleg'): return [14, 17][s]
    if b.startswith(('foot', 'toe')): return [15, 18][s]
    return 4
CS = np.array([csop(n) for n in BN])
# segédcsontok a szép ízületekhez: 19/20 váll fele-lendülés, 21/22 a felkar alsó fele (teljes elfordulás), 23/24 az alkar alsó fele (a kéz csavarodását követi)
NB = 25
def csop2(n):
    b = n[:-2]
    if n.endswith(('.L', '.R')):
        s = 0 if n.endswith('.L') else 1
        if b == 'shoulder01': return 19 + s
        if b == 'upperarm02': return 21 + s
        if b == 'lowerarm02': return 23 + s
    return csop(n)
CS2 = np.array([csop2(n) for n in BN])
def rot(a, b):
    """legrövidebb forgatás a → b"""
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def kor(t, a):
    a = a / np.linalg.norm(a); K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]]); return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K
FL = np.diag([-1., 1., -1.])                    # MakeHuman: előre +z, bal +x → játék: előre −z, bal −x
def talpszint(P): return P[BA['regions'] != 255][:, 1].min()
class Tart:
    """P: alakított alapháló; MJ: célváz (19 ízület); ujj: kézforma"""
    def __init__(s, P, MJ, Lc, ujj=None):
        b = P[BA['regions'] != 255]; y0 = b[:, 1].min(); s.k = H / (b[:, 1].max() - y0); s.o = np.array([0, y0, 0]); J = izuletek(P); q = {k: (v - s.o) @ FL.T * s.k for k, v in J.items()}; h = lambda n: q[n + '____head']; t = lambda n: q[n + '____tail']; s.q = q
        M = np.zeros((len(BN), 3, 4)); T = [None] * 19; I = np.eye(3)
        def put(g, R, a, b): T[g] = (R, b - R @ a)
        hip = (h('upperleg01.L') + h('upperleg01.R')) / 2; put(0, I, hip * [0, 1, 1], MJ[0]); put(1, I, h('spine04'), MJ[1] + [0, 0, 0]); put(2, I, h('spine02'), MJ[2]); put(3, I, h('neck01'), MJ[3]); put(4, I, h('head'), MJ[4])
        s.mh = {0: hip * [0, 1, 1], 1: h('spine04'), 2: h('spine02'), 3: h('neck01'), 4: h('head')}
        for i, sd in enumerate(('.L', '.R')):
            cl, ua, fa, ha, th, sh, ft = [[5, 9], [6, 10], [7, 11], [8, 12], [13, 16], [14, 17], [15, 18]]; a, e, w = h('upperarm01' + sd), h('lowerarm01' + sd), h('wrist' + sd); k, kn, an = h('upperleg01' + sd), h('lowerleg01' + sd), h('foot' + sd)
            def seg(A, B, C, D):  # A→B szakasz a C→D szakaszra, hosszirányú nyújtással
                R = rot(B - A, D - C); u = (D - C) / np.linalg.norm(D - C); z = np.linalg.norm(D - C) / np.linalg.norm(B - A); return (I + (z - 1) * np.outer(u, u)) @ R
            put(cl[i], I, a, MJ[ua[i]]); put(ua[i], seg(a, e, MJ[ua[i]], MJ[fa[i]]), a, MJ[ua[i]]); put(fa[i], seg(e, w, MJ[fa[i]], MJ[ha[i]]), e, MJ[fa[i]]); mid = (h('finger3-1' + sd) + h('finger4-1' + sd)) / 2; put(ha[i], rot(mid - w, MJ[ha[i]] - MJ[fa[i]]), w, MJ[ha[i]])
            put(th[i], seg(k, kn, MJ[th[i]], MJ[sh[i]]), k, MJ[th[i]]); put(sh[i], seg(kn, an, MJ[sh[i]], MJ[ft[i]]), kn, MJ[sh[i]]); tp = (h('toe2-1' + sd) + h('toe3-1' + sd)) / 2; d = (tp - an) * [1, 0, 1]; d /= np.linalg.norm(d); c = np.array([[-1, 1][i] * .10, 0, -1]); put(ft[i], rot(d, c), an, MJ[ft[i]]); s.mh.update({ua[i]: a, fa[i]: e, ha[i]: w, th[i]: k, sh[i]: kn, ft[i]: an})
        s.kez = []
        for i, sd in enumerate(('.L', '.R')):  # a kéz alapiránya: ujjak iránya, tenyér iránya (a játék rendszerében)
            w = h('wrist' + sd); a = h('finger2-1' + sd); c = h('finger5-1' + sd); pn = np.cross(a - w, c - w) * [-1, 1][i]; R = T[[8, 12][i]][0]; pn = R @ (pn / np.linalg.norm(pn)); f = MJ[[8, 12][i]] - MJ[[7, 11][i]]; s.kez.append(dict(f=(f / np.linalg.norm(f)).tolist(), n=pn.tolist()))
        # ujjak: hajlítás a tenyér síkjára merőleges tengely körül
        F = [np.eye(4) for _ in BN]
        if ujj:
            for i, sd in enumerate(('.L', '.R')):
                w = h('wrist' + sd); a, c = h('finger2-1' + sd), h('finger5-1' + sd); pn = np.cross(a - w, c - w) * [-1, 1][i]; pn /= np.linalg.norm(pn)   # tenyér felől kifelé mutató normális (a tenyér oldala)
                for f in range(1, 6):
                    X = np.eye(4)
                    for j in range(1, 4):
                        n = f'finger{f}-{j}{sd}'; p, r = h(n), t(n); d = r - p; g = ujj[f - 1][j - 1] * np.pi / 180
                        if f == 1: ax = np.cross(d, pn) * .55 + np.cross(a - w, d) * .0 + np.cross(d, c - a) * .45
                        else: ax = np.cross(d, pn)
                        R = np.eye(4); Q = kor(g, ax)
                        if f == 1 and len(ujj) > 5:  # a hüvelykujj célirányba áll: (ujjak felé, tenyér felé, a kisujj felé)
                            e0 = (a - w) / np.linalg.norm(a - w); ac = (c - a) / np.linalg.norm(c - a); z = ujj[5][j - 1]; cel = X[:3, :3].T @ (z[0] * e0 + z[1] * pn + z[2] * ac); Q = rot(d, cel)
                        R[:3, :3] = Q; R[:3, 3] = p - Q @ p; X = X @ R; F[BI[n]] = X
        for b in range(len(BN)):
            R, o = T[CS[b]]; A = np.eye(4); A[:3, :3] = R; A[:3, 3] = o; M[b] = (A @ F[b])[:3]
        s.M = M
    def __call__(s, V, SW):
        p = (V - s.o) @ FL.T * s.k; X = np.einsum('vb,bij->vij', SW, s.M); q = np.einsum('vij,vj->vi', X[:, :, :3], p) + X[:, :, 3]; G = np.zeros((len(V), NB))
        for g in range(NB): G[:, g] = SW[:, CS2 == g].sum(1)
        return q, G
UJJ = {'laza': [[12, 10, 8]] + [[18, 24, 14]] * 4, 'nyitott': [[4, 2, 0]] + [[4, 5, 3]] * 4, 'okol': [[0, 0, 0]] + [[78, 98, 60]] * 4 + [[(.62, .55, .10), (.42, .42, .72), (.05, .10, 1.)]], 'fogo': [[0, 0, 0]] + [[50, 64, 38]] * 4 + [[(.62, .62, .02), (.62, .55, .42), (.45, .30, .80)]]}
def cel_vaz(nem='male', **k0):
    """célváz a férfi vagy női alaphálóból (valódi arányok): ízületek és hosszak"""
    P = alak(makro(nem, **k0)); b = P[BA['regions'] != 255]; y0 = b[:, 1].min(); k = H / (b[:, 1].max() - y0); J = {n: (v - [0, y0, 0]) @ FL.T * k for n, v in izuletek(P).items()}; h = lambda n: J[n + '____head']; d = lambda a, c: np.linalg.norm(h(a) - h(c)); L = dict(ua=d('upperarm01.L', 'lowerarm01.L'), fa=d('lowerarm01.L', 'wrist.L'), hand=.108 * H, th=d('upperleg01.L', 'lowerleg01.L'), sh=d('lowerleg01.L', 'foot.L'), an=h('foot.L')[1]); Q = np.zeros((19, 3)); hip = (h('upperleg01.L') + h('upperleg01.R')) / 2; hy = L['th'] + L['sh'] + L['an']; Q[0] = [0, hy, hip[2]]
    Q[1] = h('spine04'); Q[2] = h('spine02'); Q[3] = h('neck01'); Q[4] = h('head'); dy = hy - hip[1]
    for i in range(1, 5): Q[i][1] += dy * (1 - (i - 1) * .33); Q[i][0] = 0
    for i, s in enumerate((-1, 1)):
        S = np.array([s * abs(h('upperarm01.L')[0]), h('upperarm01.L')[1], h('upperarm01.L')[2]]); u = np.array([s * np.sin(AB), -np.cos(AB), 0]); Q[[5, 9][i]] = [s * .03, h('clavicle.L')[1] + .02, h('clavicle.L')[2]]; Q[[6, 10][i]] = S; Q[[7, 11][i]] = S + u * L['ua']; Q[[8, 12][i]] = S + u * (L['ua'] + L['fa']); x = s * abs(h('upperleg01.L')[0]) * .86; Q[[13, 16][i]] = [x, hy, hip[2]]; Q[[14, 17][i]] = [x, hy - L['th'], hip[2]]; Q[[15, 18][i]] = [x, L['an'], hip[2]]
    return Q, L
