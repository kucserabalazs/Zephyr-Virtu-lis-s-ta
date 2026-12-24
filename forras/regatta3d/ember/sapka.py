"""Sapka (baseball), tányérsapka, szakáll – a fej valódi alakjára számolva (a játék rendszerében: előre −z, fel +y)"""
import numpy as np
from ember import normal
def sugar(V, F3, o, D):
    """sugarak a fej közepéből: távolság a háló legkülső metszéséig"""
    a, b, c = V[F3[:, 0]], V[F3[:, 1]], V[F3[:, 2]]; e1 = b - a; e2 = c - a; R = np.zeros(len(D)); s = o - a; q = np.cross(s, e1)
    for i, d in enumerate(D):
        h = np.cross(d, e2); A = (e1 * h).sum(1); k = np.abs(A) > 1e-12; f = np.where(k, 1 / np.where(k, A, 1), 0); u = f * (s * h).sum(1); v = f * (q @ d); t = f * (e2 * q).sum(1); m = k & (u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6) & (t > 0); R[i] = t[m].max() if m.any() else np.nan
    return R
def racs(P, zar=False, uv=None, ford=False):
    """rácspontok (nv+1, nu+1, 3) → háló"""
    m, n = P.shape[:2]; V = P.reshape(-1, 3); I = np.arange(m * n).reshape(m, n); a, b, c, d = I[:-1, :-1].ravel(), I[:-1, 1:].ravel(), I[1:, :-1].ravel(), I[1:, 1:].ravel(); F = np.r_[np.c_[a, b, c], np.c_[b, d, c]]
    if ford: F = F[:, [0, 2, 1]]
    N = normal(V, F)
    if zar: i0, i1 = I[:, 0], I[:, -1]; s = N[i0] + N[i1]; s /= np.linalg.norm(s, axis=1, keepdims=True); N[i0] = s; N[i1] = s
    v, u = np.meshgrid(np.linspace(0, 1, m), np.linspace(0, 1, n), indexing='ij'); return dict(v=V, n=N, ix=F, uv=np.c_[u.ravel(), v.ravel()] if uv is None else uv)
def csont(r, b, NB, k=(0, .8, 0, 0)): r['w'] = np.zeros((len(r['v']), NB)); r['w'][:, b] = 1; r['k'] = np.tile(np.array(k, float), (len(r['v']), 1)); r['m'] = []; return r
def ir(ph, el): return np.stack([np.sin(ph) * np.cos(el), np.sin(el), -np.cos(ph) * np.cos(el)], -1)       # ph 0 = előre, + = jobbra
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
class Fej:
    """a koponya alakja: a sugár irány szerint, simítva"""
    def __init__(s, V, F3, yc, zc): s.o = np.array([0, yc, zc]); s.V = V; s.F = F3; s.n = 48; s.m = 20; s.ph = np.linspace(0, 2 * np.pi, s.n + 1); s.el = np.linspace(-.35, np.pi / 2, s.m + 1); D = ir(*np.meshgrid(s.ph, s.el)); r = sugar(V, F3, s.o, D.reshape(-1, 3)).reshape(s.m + 1, s.n + 1); s.r = np.where(np.isnan(r), np.nanmean(r), r)
    def __call__(s, ph, el):
        x = (np.asarray(ph) % (2 * np.pi)) / (2 * np.pi) * s.n; y = np.clip((np.asarray(el) + .35) / (np.pi / 2 + .35) * s.m, 0, s.m - 1e-6); i = np.floor(x).astype(int) % s.n; j = np.floor(y).astype(int); a = x - np.floor(x); b = y - j; r = s.r; return (r[j, i] * (1 - a) + r[j, i + 1] * a) * (1 - b) + (r[j + 1, i] * (1 - a) + r[j + 1, i + 1] * a) * b
def el_szel(fej, ph, yf, yb):
    """a sapka alsó széle: elöl yf, hátul yb magasan → emelkedési szög irányonként"""
    y = yb + (yf - yb) * (.5 + .5 * np.cos(ph)); e = np.zeros_like(ph)
    for _ in range(12): e = np.arcsin(np.clip((y - fej.o[1]) / fej(ph, e), -.6, .95))
    return e
def sapka(fej, yf, yb, NB, haj=.0075):
    """fehér baseballsapka: korona (hat szelet), szegély, siltes ellenző"""
    nu, nv = 48, 12; ph = np.linspace(-np.pi, np.pi, nu + 1); e0 = el_szel(fej, ph, yf, yb); P = np.zeros((nv + 1, nu + 1, 3))
    for j in range(nv + 1):
        t = j / nv; el = e0 + (np.pi / 2 - e0) * t; fr = ss(1.25, .2, np.abs(ph)); off = haj + (.003 + .013 * fr * (1 - t * t)) * np.sin(np.pi * np.clip(t * .80 + .06, 0, 1)) + .004 * ss(.5, 1, t); P[j] = fej.o + ir(ph, el) * (fej(ph, el) + off)[:, None]
    P[-1] = P[-1].mean(0); k = racs(P, zar=True, ford=True); k['uv'] = np.c_[k['uv'][:, 0], k['uv'][:, 1] * .74]
    # ellenző: a homlok ívéből előre, oldalt lefelé hajlik; felül és alul külön felület
    nu, nv = 20, 7; a = np.linspace(-1.12, 1.12, nu + 1); e = el_szel(fej, a, yf, yb); b = fej.o + ir(a, e) * (fej(a, e) + haj + .002)[:, None]; B = []
    for sd in (1, -1):
        Q = np.zeros((nv + 1, nu + 1, 3))
        for j in range(nv + 1):
            t = j / nv; w = np.cos(a / 1.12 * np.pi / 2) ** .55; L = .080 * w * t; X = b[:, 0] * (1 - .10 * t * t); Q[j, :, 0] = X; Q[j, :, 2] = b[:, 2] - L; Q[j, :, 1] = b[:, 1] - .10 * L - 1.9 * (np.abs(X) ** 2) * t * .9 - .012 * t * t + sd * .0014 * (1 - .4 * t)
        r = racs(Q, ford=sd < 0); r['uv'] = np.c_[r['uv'][:, 0], .76 + (.0 if sd > 0 else .12) + r['uv'][:, 1] * .11]; B.append(r)
    gomb = np.array([[[np.sin(x) * q, h, -np.cos(x) * q] for x in np.linspace(0, 2 * np.pi, 11)] for q, h in ((.008, 0), (.0065, .003), (0, .0042))]) + P[-1][0] + [0, -.0012, 0]; g = racs(gomb, zar=True, ford=True); g['uv'] = g['uv'] * 0 + [.5, .70]
    return [csont(r, 4, NB) for r in (k, *B, g)], (e0, ph)
def nyomas(V, fej, yf, yb, hatar=.0065):
    """a haj a sapka alatt a fejhez simul: elmozdulás csúcsonként"""
    d = V - fej.o; r = np.linalg.norm(d, axis=1); u = d / r[:, None]; ph = np.arctan2(u[:, 0], -u[:, 2]); el = np.arcsin(np.clip(u[:, 1], -1, 1)); e0 = el_szel(fej, ph, yf, yb); k = ss(-.16, .02, el - e0); R = fej(ph, np.maximum(el, -.34)) + hatar * (.55 + .45 * (1 - k)); r2 = np.where(r > R, r + (R - r) * k, r); return u * (r2 - r)[:, None]
def profil(f, nu, zar=True, a0=-np.pi, a1=np.pi, ford=True):
    """f(ph) → [(kifelé, fel, …)…] pontsor irányonként → rács"""
    ph = np.linspace(a0, a1, nu + 1); P = np.stack([f(p) for p in ph], 1); return racs(P, zar=zar, ford=ford)
def tanyersapka(fej, yf, yb, NB, haj=.0075):
    """kapitányi tányérsapka: fekete szalag, fehér, elöl emelt tányér, fényes siltje, arany zsinór és jelvény. Az uv egy 1×1-es saját lapra megy: szalag, fehér, silt, jelvény, arany"""
    e1 = lambda p: el_szel(fej, np.array([p]), yf, yb)[0]; alap = lambda p: fej.o + ir(p, e1(p)) * (fej(p, e1(p)) + haj); ki_ = lambda p: np.array([np.sin(p), 0, -np.cos(p)]); up = np.array([0, 1., 0]); H = .044
    dol = lambda p: .5 + .5 * np.cos(p)                                                         # 1 = elöl, 0 = hátul
    def szalag(p): b = alap(p); o = ki_(p); return np.array([b - o * .002 - up * .001, b + o * .001, b + o * .0028 + up * H * .5, b + o * .0032 + up * H, b + o * .001 + up * (H + .001)])
    def tany(p):
        b = alap(p) + up * H; o = ki_(p); L = .012 + .030 * dol(p) ** 1.1; W = .040 + .004 * np.cos(2 * p); pr = [(.002, 0), (.012, .004 + L * .18), (.026, .010 + L * .46), (W - .003, .016 + L * .80), (W, .022 + L * .95), (W - .001, .027 + L), (W - .008, .0315 + L * 1.04), (W - .022, .0335 + L * 1.04)]; q = [b + o * a + up * h for a, h in pr]; c = fej.o * [0, 0, 1] + np.array([0, 0, 0.]); c = np.array([0, 0, fej.o[2] - .004]); y0 = alap(0)[1] + H; y1 = alap(np.pi)[1] + H; e = q[-1]
        for t in (.35, .7, 1.): r = e * (1 - t) + c * t; r[1] = e[1] * (1 - t) + ((y0 + .0335 + .042 * 1.04) + (y1 + .0335 + .012 * 1.04)) / 2 * t - .010 * np.sin(np.pi * t) * .6; q.append(r)
        return np.array(q)
    S = profil(szalag, 48); S['uv'] = np.c_[S['uv'][:, 0], .02 + .10 * S['uv'][:, 1]]; T = profil(tany, 48); T['uv'] = np.c_[S['uv'][0:1, 0].repeat(len(T['v'])) * 0 + T['uv'][:, 0], .15 + .20 * T['uv'][:, 1]]; R = [csont(S, 4, NB, (0, .62, 0, 0)), csont(T, 4, NB, (0, .70, 0, 0))]
    # silt: lefelé hajló, fényes
    nu, nv = 20, 6; a = np.linspace(-1.05, 1.05, nu + 1); b = np.stack([alap(p) + ki_(p) * .002 + up * .004 for p in a])
    for sd in (1, -1):
        Q = np.zeros((nv + 1, nu + 1, 3))
        for j in range(nv + 1): t = j / nv; w = np.cos(a / 1.05 * np.pi / 2) ** .6; L = .058 * w * t; Q[j, :, 0] = b[:, 0] * (1 - .06 * t); Q[j, :, 2] = b[:, 2] - L * .86; Q[j, :, 1] = b[:, 1] - L * .52 - 1.5 * b[:, 0] ** 2 * t + sd * .0013
        r = racs(Q, ford=sd < 0); r['uv'] = np.c_[r['uv'][:, 0], (.38 if sd > 0 else .57) + .16 * r['uv'][:, 1]]; R.append(csont(r, 4, NB, (0, .16, 0, 0)))
    # arany zsinór a silt fölött, két gombbal; jelvény elöl
    n = 26; q = np.linspace(-1.22, 1.22, n + 1); C = np.stack([alap(p) + ki_(p) * .0065 + up * (.0085 + .0015 * np.cos(p * 3)) for p in q]); m = 8; Z = np.zeros((n + 1, m + 1, 3))
    for i in range(n + 1): o = ki_(q[i]); g = np.linspace(0, 2 * np.pi, m + 1); r = .0030 * (1 + .16 * np.sin(i * 1.9)); Z[i] = C[i] + np.outer(np.cos(g), o) * r + np.outer(np.sin(g), up) * r
    r = racs(Z, zar=True, ford=False); r['uv'] = r['uv'] * 0 + [.94, .94]; R.append(csont(r, 4, NB, (1, .3, 0, 0)))
    for s in (-1, 1): p = s * 1.22; c = alap(p) + ki_(p) * .005 + up * .0085; g = np.linspace(0, 2 * np.pi, 11); t = np.array([np.cos(p), 0, np.sin(p)]); G = np.stack([c + ki_(p) * h + np.outer(np.cos(g), t) * k + np.outer(np.sin(g), up) * k for k, h in ((.0075, 0), (.0070, .003), (.004, .0045), (0, .005))]); r = racs(G, zar=True, ford=True); r['uv'] = r['uv'] * 0 + [.94, .94]; R.append(csont(r, 4, NB, (1, .3, 0, 0)))
    nu, nv = 24, 5; Q = np.zeros((nv + 1, nu + 1, 3)); U = np.zeros((nv + 1, nu + 1, 2))
    for j in range(nv + 1):
        for i in range(nu + 1): rr = j / nv; g = 2 * np.pi * i / nu; x = np.sin(g) * rr * .027; y = .030 - np.cos(g) * rr * .031; p = x / .10; b = alap(p) + up * (H * .30 + y); k = max(0, y - H * .70); f = np.interp(k, [0, .012, .03, .05], [.0045, .013, .028, .040]); Q[j, i] = b + ki_(p) * (f + .0050 * (1 - rr * rr) + .0002); U[j, i] = [.13 + .108 * np.sin(g) * rr, .87 + .108 * np.cos(g) * rr]
    r = racs(Q, zar=True, ford=False); r['uv'] = U.reshape(-1, 2); j = csont(r, 4, NB, (0, .35, 0, 0)); return R, j
def szakall(arc, uv0, fejo, NB, n=620, mag=3):
    """fehér körszakáll és bajusz: hajszál-csíkok az arc bőréről, a fésülés irányába hajolva. arc: a fej része (hely, normális, arcjáték), uv0: a bőr eredeti uv-ja (felülről)"""
    R = np.random.default_rng(mag); V, N, F = arc['v'], arc['n'], arc['ix']; x, y = uv0[:, 0], np.abs(uv0[:, 1] - .515)
    also = ss(0, .010, x - np.interp(y, [0, .036, .050, .085, .125, .135], [.920, .9145, .902, .884, .848, .840])) * ss(.137, .128, y) * ss(.992, .975, x) * (x > .70); bajusz = ss(.8815, .8855, x) * ss(.9035, .9005, x - .004 * ss(.02, .036, y)) * ss(.043, .036, y); szel = ss(.036, .040, y) * ss(.052, .046, y) * ss(.888, .893, x) * ss(.925, .918, x); d = np.clip(np.maximum(np.maximum(also, bajusz), szel), 0, 1)
    a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; A = np.linalg.norm(np.cross(b - a, c - a), axis=1) * (d[F].mean(1) > .3); T = R.choice(len(F), n, p=A / A.sum()); u = R.random((n, 2)); u[u.sum(1) > 1] = 1 - u[u.sum(1) > 1]; w = np.c_[1 - u.sum(1), u]; g = lambda q: (q[F[T]] * (w[:, :, None] if q.ndim > 1 else w)).sum(1); P, Q, xx, yy, bb = g(V), g(N), g(x), g(uv0[:, 1] - .515), g(bajusz); Q /= np.linalg.norm(Q, axis=1, keepdims=True); M = [(g(m[0]), g(m[1])) for m in arc['m']]
    hossz = np.where(bb > .4, .0145, np.interp(xx, [.85, .90, .93, .955, .98], [.012, .017, .027, .032, .022])) * R.uniform(.78, 1.18, n) * (.45 + .55 * ss(.3, .95, g(d))); le = np.array([0, -1., -.16]); kz = np.clip(np.abs(yy) / .016, 0, 1); old = (np.sign(yy) * kz)[:, None] * np.array([-1., 0, 0]); szeli = g(d); K = np.where((bb > .4)[:, None], old * .95 + [0, -.55, -.10], le + old * .10); K = K + R.normal(0, .13, (n, 3)); K -= Q * (K * Q).sum(1)[:, None]; K /= np.linalg.norm(K, axis=1, keepdims=True)
    S = 4; vs, ns, us, ix, ms = [], [], [], [], [[[], []] for _ in M]; B = np.cross(Q, K); B /= np.linalg.norm(B, axis=1, keepdims=True); sz = np.where(bb > .4, .0062, .0082) * R.uniform(.85, 1.25, n); lift = R.uniform(.34, .62, n); lap = R.integers(0, 4, n)
    for j in range(S + 1):
        t = j / S; p = P - Q * .0012 + K * (hossz * t)[:, None] + Q * (hossz * lift * (t - .52 * t * t))[:, None] + np.array([0, -1., 0]) * (hossz * .22 * t * t)[:, None]
        for s in (-1, 1):
            vs.append(p + B * (s * sz * (1 - .35 * t))[:, None]); nn = Q + B * s * .35 + K * .1 * t; ns.append(nn / np.linalg.norm(nn, axis=1, keepdims=True)); us.append(np.c_[(lap + .5 + s * .48) / 4, np.full(n, t)])
            for m, z in zip(M, ms): z[0].append(m[0]); z[1].append(m[1])
    I = np.arange(n)
    for j in range(S): a, b, c, d_ = [I + n * (2 * j + k) for k in (0, 1, 2, 3)]; ix += [np.c_[a, b, c], np.c_[b, d_, c]]
    r = dict(v=np.concatenate(vs), n=np.concatenate(ns), uv=np.concatenate(us), ix=np.concatenate(ix)); csont(r, 4, NB, (0, .7, 0, 0)); r['m'] = [(np.concatenate(z[0]), np.concatenate(z[1])) for z in ms]; return r, d
def szalcsikok(S=256, mag=5):
    """négy hajszál-csík egymás mellett (fehér–ezüst), alul elvékonyodva; RGBA"""
    import cv2
    R = np.random.default_rng(mag); k = 4; W = S * k; im = np.zeros((W, W, 4), np.uint8); im[..., :3] = 225
    for q in range(4):
        x0 = q * W / 4
        for i in range(26):
            a = x0 + W / 4 * R.uniform(.08, .92); L = W * R.uniform(.62, .99); b = R.uniform(-.045, .045) * W; c = int(R.uniform(188, 250)); n = 14; T = np.linspace(0, 1, n); X = a + b * T ** 1.6 + (x0 + W / 8 - a) * .25 * T; Y = L * T
            for j in range(n - 1): cv2.line(im, (int(X[j]), int(Y[j])), (int(X[j + 1]), int(Y[j + 1])), (c, c, min(255, c - 3), 255), max(1, int(k * 2.3 * (1 - T[j]) ** .7 + 1)), cv2.LINE_AA)
    return cv2.resize(im, (S, S), interpolation=cv2.INTER_AREA)
