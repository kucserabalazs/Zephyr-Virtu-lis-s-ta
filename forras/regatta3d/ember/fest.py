"""Textúra-festés: a ruha minden képpontjához kiszámolja a testen lévő helyét, így a színek, csíkok, emblémák térben festhetők"""
import numpy as np, cv2
from PIL import Image
from pakk import A
def kep(n, meret=None, mod='RGB'):
    im = Image.open(A + 'textures/' + n).convert(mod)
    if meret: im = im.resize(meret, Image.LANCZOS)
    return np.asarray(im).astype(np.float32) / 255
def terkep(V, N, F3, T3, UV, C, S=1024):
    """képpontonként: hely (3), normális (3), darab-azonosító; ahol nincs ruha: −1"""
    P = np.zeros((S, S, 3), np.float32); M = np.zeros((S, S, 3), np.float32); K = np.full((S, S), -1, int); uv = np.c_[UV[:, 0] * S - .5, (1 - UV[:, 1]) * S - .5]
    for f, t, c in zip(F3, T3, C):
        a, b, d = uv[t]; x0, y0 = np.floor(np.minimum(np.minimum(a, b), d)).astype(int) - 1; x1, y1 = np.ceil(np.maximum(np.maximum(a, b), d)).astype(int) + 1; x0 = max(0, x0); y0 = max(0, y0); x1 = min(S - 1, x1); y1 = min(S - 1, y1)
        if x1 < x0 or y1 < y0: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); D = (b[1] - d[1]) * (a[0] - d[0]) + (d[0] - b[0]) * (a[1] - d[1])
        if abs(D) < 1e-9: continue
        u = ((b[1] - d[1]) * (X - d[0]) + (d[0] - b[0]) * (Y - d[1])) / D; v = ((d[1] - a[1]) * (X - d[0]) + (a[0] - d[0]) * (Y - d[1])) / D; w = 1 - u - v; e = -.02; k = (u >= e) & (v >= e) & (w >= e)
        if not k.any(): continue
        P[y0:y1 + 1, x0:x1 + 1][k] = u[k][:, None] * V[f[0]] + v[k][:, None] * V[f[1]] + w[k][:, None] * V[f[2]]; M[y0:y1 + 1, x0:x1 + 1][k] = u[k][:, None] * N[f[0]] + v[k][:, None] * N[f[1]] + w[k][:, None] * N[f[2]]; K[y0:y1 + 1, x0:x1 + 1][k] = c
    return P, M, K
def tagit(im, k, n=8):
    """a festett részek szélének kiterjesztése, hogy a varratoknál ne látsszon rés"""
    im = im.copy(); m = k.copy(); ker = np.ones((3, 3), np.uint8)
    for _ in range(n):
        g = cv2.dilate(m.astype(np.uint8), ker).astype(bool); new = g & ~m; s = cv2.blur(im * m[..., None].astype(np.float32), (3, 3)); c = cv2.blur(m.astype(np.float32), (3, 3)); im[new] = (s / np.maximum(c, 1e-6)[..., None])[new]; m = g
    return im
def darabok(F, n):
    """összefüggő darabok sorszáma laponként"""
    p = np.arange(n)
    def f(i):
        while p[i] != i: p[i] = p[p[i]]; i = p[i]
        return i
    for q in F:
        r = f(q[0])
        for i in q[1:]:
            if i >= 0: p[f(i)] = r
    c = np.array([f(q[0]) for q in F]); u, k = np.unique(c, return_inverse=True); return k, len(u)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def sav(x, a, b, l=.003): return ss(a - l, a + l, x) * (1 - ss(b - l, b + l, x))
