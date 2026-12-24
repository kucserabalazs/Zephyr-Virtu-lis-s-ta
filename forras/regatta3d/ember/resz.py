"""Emberalak részei: háló + varratok + csontsúlyok + arcjáték / kézformák; textúra-lapok (atlasz) összeállítása"""
import numpy as np, cv2
from PIL import Image
from ember import *
from fest import kep
UJJAK = ('nyitott', 'fogo', 'okol')             # az alap a laza kéz
class Alak:
    """egy ember: alap-alakformák + arcjáték-változatok; minden rész ugyanabba az alaptartásba kerül"""
    def __init__(s, w, arc=None, vaz=None, ujj='laza'):
        s.Q, s.L = vaz; s.P = alak(w); s.W = csontsuly(); s.Pm = [alak({**w, **{k: w.get(k, 0) + v for k, v in m.items()}}) for m in (arc or [])]; s.T = Tart(s.P, s.Q, s.L, UJJ[ujj]); s.Tk = [Tart(s.P, s.Q, s.L, UJJ[u]) for u in UJJAK]; s.torol = np.zeros(NV, bool)
    def _resz(s, V, Vm, SW, F, TT, UV, f3n=None, kez=False):
        V2, G = s.T(V, SW); f3, t3 = harom(F, TT); fn = f3 if f3n is None else f3n; n = normal(V2, fn); M = []
        if kez: M = [t(V, SW)[0] for t in s.Tk]
        elif Vm: M = [s.T(v, SW)[0] for v in Vm]
        D = []
        for m in M: D += [m - V2, normal(m, fn) - n]
        v, nn, u, ix, f, *D = szet(V2, n, f3, t3, UV, D); r = dict(v=v, n=nn, uv=np.c_[u[:, 0], 1 - u[:, 1]], ix=ix, k=np.tile([0., .75, 0., 0.], (len(v), 1))); r['m'] = [(D[i], D[i + 1]) for i in range(0, len(D), 2)]; r['w'] = G[f]; return r
    def ratet(s, nev, arc=False, W=None):
        V, F, TT, uv, sw, dl, m = ruha('proxies/' + nev + '.pack', s.P, s.W if W is None else W); s.torol[dl.astype(int)] = True; Vm = [ruha('proxies/' + nev + '.pack', p, None)[0] for p in s.Pm] if arc else None; return s._resz(V, Vm, sw, F, TT, uv)
    def bor(s, hol, arc=False, kez=False, mind=False):
        """a test bőrének egy része: hol = csontok (szóköz nélküli lista) – csak ami a ruha alól kilátszik"""
        F, TT, UV = testlap(); G = np.zeros((NV, NB))
        for g in range(NB): G[:, g] = s.W[:, CS2 == g].sum(1)
        g = G.argmax(1); k = (BA['regions'][F] != 255).all(1) & np.isin(g[F], hol).any(1)
        if not mind: k &= ~s.torol[F].all(1)
        return s._resz(s.P, s.Pm if arc else None, s.W, F[k], TT[k], UV, harom(F, TT)[0], kez)
def negy(w):
    """a négy legerősebb csont"""
    i = np.argsort(-w, 1)[:, :4]; v = np.take_along_axis(w, i, 1); v /= np.maximum(v.sum(1, keepdims=True), 1e-9); return i, v
class Lap:
    """textúra-lap: forrásképek téglalapjai egy közös képen; a részek uv-ja ide kerül át"""
    def __init__(s, w, h, alfa=False, hatter=(0, 0, 0)): s.w = w; s.h = h; s.im = np.zeros((h, w, 4 if alfa else 3), np.uint8); s.im[..., :3] = hatter
    def tesz(s, im, src, dst, forgat=False):
        """im: uint8 kép; src/dst: x, y, sz, m (képpont); → uv-átalakító a forráskép 0…1 uv-járól (felülről mérve)"""
        x, y, w, h = src; X, Y, Wd, Hd = dst; c = im[int(y):int(y + h), int(x):int(x + w)]
        if forgat: c = np.rot90(c, -1)
        if s.im.shape[2] == 4 and c.shape[2] == 3: c = np.dstack([c, np.full(c.shape[:2], 255, np.uint8)])
        c = cv2.resize(c, (int(Wd), int(Hd)), interpolation=cv2.INTER_AREA); s.im[int(Y):int(Y + Hd), int(X):int(X + Wd)] = c; ih, iw = im.shape[:2]
        def f(uv):
            a = (uv[:, 0] * iw - x) / w; b = (uv[:, 1] * ih - y) / h
            if forgat: a, b = 1 - b, a
            return np.c_[(X + a * Wd) / s.w, (Y + b * Hd) / s.h]
        return f
def u8(n, mod='RGB', meret=None): return np.asarray(kep(n, meret, mod) * 255 + .5).astype(np.uint8)
def ossze(L):
    """részek egyesítése egy hálóvá; r['lod'] = (részletes, távoli háromszögszám), r['err'] = megengedett eltérés"""
    a = 0; sub = []
    for r in L: sub.append([a, len(r['ix']), r.get('lod', (len(r['ix']),) * 2), r.get('err', .01)]); a += len(r['ix'])
    nm = max(len(r['m']) for r in L); o = 0; R = dict(v=[], n=[], uv=[], ix=[], k=[], w=[]); M = [([], []) for _ in range(nm)]
    for r in L:
        for q in ('v', 'n', 'uv', 'k', 'w'): R[q].append(r[q])
        R['ix'].append(r['ix'] + o); o += len(r['v'])
        for j in range(nm): z = r['m'][j] if j < len(r['m']) else (np.zeros_like(r['v']), np.zeros_like(r['v'])); M[j][0].append(z[0]); M[j][1].append(z[1])
    R = {q: np.concatenate(R[q]) for q in R}; R['m'] = [(np.concatenate(a), np.concatenate(b)) for a, b in M]; R['sub'] = sub; return R
def lod(r, a, b, err=.01): r['lod'] = (a, b); r['err'] = err; return r
