# Modellező alapok a mini vitorlásversenyhez: testek, forgástestek, csövek, bordázott hajótest; csúcsnormálok, AO, tömör kivitel.
# Hajó-helyi tengelyek: +x előre (orr), +y fel, +z jobbra (starboard). Mértékegység: méter.
import numpy as np, ctypes, json, struct, os, subprocess
ITT = os.path.dirname(os.path.abspath(__file__))
if not os.path.exists('/tmp/ao.so'): subprocess.check_call(['gcc', '-O3', '-march=native', '-shared', '-fPIC', ITT + '/ao.c', '-o', '/tmp/ao.so', '-lm'])
_ao = ctypes.CDLL('/tmp/ao.so')
ANYAG = dict(matt=0, fenyes=1, fem=2, gumi=3, uveg=4, fa=5, szovet=6, lampa=7, bor=8, nedves=9, karbon=10, kendo=11, tomlo=12, vaszon=13, ballon=14)   # ballon: az AO-csatorna a belső fény erőssége
def szin(h):
    if isinstance(h, str): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) / 255 for i in (0, 2, 4)])
    return np.asarray(h, float)
def A(*x): return np.array(x, float)
def norm(v): v = np.asarray(v, float); return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)
def forg(tengely, fok):
    a = norm(np.asarray(tengely, float)); t = np.radians(fok); c, s = np.cos(t), np.sin(t); x, y, z = a
    return np.array([[c + x*x*(1-c), x*y*(1-c) - z*s, x*z*(1-c) + y*s], [y*x*(1-c) + z*s, c + y*y*(1-c), y*z*(1-c) - x*s], [z*x*(1-c) - y*s, z*y*(1-c) + x*s, c + z*z*(1-c)]])
class Modell:
    def __init__(s, nev): s.nev = nev; s.h = []; s.reszek = []; s.vonal = []; s.pontok = {}
    def resz(s, nev, forgpont=(0, 0, 0)):   # mozgó rész (rotor, kerék, kormány…) – a forgáspontjával
        s.reszek.append((nev, [float(q) for q in forgpont])); return len(s.reszek)
    def ad(s, VF, c, anyag='fenyes', resz=0, tint=0, el=38, m=None, t=None, tukor=False, ao=True, hajl=0.0, lapszin=None):   # lapszin(középpontok) -> (szín, anyag|None, tint|None) laponként
        V, F = VF[0], VF[1]; V = np.asarray(V, float); 
        if m is not None: V = V @ np.asarray(m).T
        if t is not None: V = V + np.asarray(t, float)
        F3 = []
        for f in F:
            for k in range(1, len(f) - 1): F3.append((f[0], f[k], f[k+1]))
        F3 = np.asarray(F3, int)
        if len(F3) == 0: return s
        cc = c(V) if callable(c) else np.broadcast_to(szin(c), V.shape); C = np.array(cc, float)[F3]; An = np.full(len(F3), ANYAG[anyag]); Ti = np.full(len(F3), tint)
        if lapszin is not None:
            q = lapszin(V[F3].mean(1)); C = np.repeat(np.asarray(q[0], float)[:, None, :], 3, 1)
            if q[1] is not None: An = np.asarray(q[1], int)
            if q[2] is not None: Ti = np.asarray(q[2], int)
        hj = np.broadcast_to(np.asarray(hajl(V) if callable(hajl) else hajl, float), (len(V),))
        s.h.append(dict(V=V, F=F3, C=C, a=An, r=resz, t=Ti, el=el, ao=ao, hajl=hj))
        if tukor:
            W = V * A(1, 1, -1); s.h.append(dict(V=W, F=F3[:, ::-1], C=C[:, ::-1], a=An, r=resz, t=Ti, el=el, ao=ao, hajl=hj))
        return s
    def huzal(s, pts, c='#d5dde4', a=.6, resz=0, tukor=False):   # vékony kötél, drót: vonalként rajzolódik
        p = np.asarray(pts, float); s.vonal.append((p, szin(c), a, resz))
        if tukor: s.vonal.append((p * A(1, 1, -1), szin(c), a, resz))
        return s
    def pont(s, nev, *p): s.pontok[nev] = [float(q) for q in p]; return s
    def kesz(s, sugar=96, tav=3.0, aoero=1.0, vizalatt=-0.35):
        PP, NN, CC, AA, RR, HH, II = [], [], [], [], [], [], []; n0 = 0
        for h in s.h:
            V, F = h['V'], h['F']; e1 = V[F[:, 1]] - V[F[:, 0]]; e2 = V[F[:, 2]] - V[F[:, 0]]; fn = np.cross(e1, e2); ar = np.linalg.norm(fn, axis=1); jo = ar > 1e-9; F, fn, ar = F[jo], fn[jo], ar[jo]; fu = fn / ar[:, None]
            hely = np.round(V * 2000, 0).astype(np.int64); _, hin = np.unique(hely, axis=0, return_inverse=True); hin = hin.ravel(); C, An, Ti = h['C'][jo], h['a'][jo], h['t'][jo]
            szom = [[] for _ in range(hin.max() + 1)]
            for i, f in enumerate(F):
                for k in f: szom[hin[k]].append(i)
            cosE = np.cos(np.radians(h['el'])); cache = {}
            for i, f in enumerate(F):   # csúcsonként az élszögön belüli lapok átlaga; a színhatár éles marad, az árnyalás sima
                tri = []
                for e, k in enumerate(f):
                    L = np.asarray(szom[hin[k]]); L2 = L[fu[L] @ fu[i] > cosE]; n = norm((fn[L2]).sum(0)); c = C[i, e]; key = (hin[k], *np.round(c * 255).astype(int), An[i], Ti[i], *np.round(n * 60).astype(int))
                    if key not in cache: cache[key] = n0; n0 += 1; PP.append(V[k]); NN.append(n); CC.append(c); AA.append(An[i] + 32 * Ti[i]); RR.append(h['r']); HH.append((h['ao'], h['hajl'][k]))
                    tri.append(cache[key])
                II.append(tri)
        P = np.asarray(PP, np.float32); N = np.asarray(NN, np.float32); I = np.asarray(II, np.int32); C = np.asarray(CC, np.float32)
        ao = np.ones(len(P), np.float32)
        if sugar:
            Pc, Ic = np.ascontiguousarray(P), np.ascontiguousarray(I); f = ctypes.POINTER(ctypes.c_float); g = ctypes.POINTER(ctypes.c_int); Nc = np.ascontiguousarray(N)
            _ao.ao(Pc.ctypes.data_as(f), len(Pc), Ic.ctypes.data_as(g), len(Ic), Pc.ctypes.data_as(f), Nc.ctypes.data_as(f), len(Pc), sugar, ctypes.c_float(tav), ctypes.c_float(.012), ao.ctypes.data_as(f))
            ao = np.clip(ao, 0, 1) ** aoero; ao = np.where([h[0] for h in HH], ao, 1).astype(np.float32)
        s.P, s.N, s.C, s.I, s.AO, s.M, s.R = P, N, C, I, ao, np.asarray(AA), np.asarray(RR); s.H = np.asarray([h[1] for h in HH], np.float32)
        return s
    def info(s): return f'{s.nev}: {len(s.P)} csúcs, {len(s.I)} háromszög, {len(s.vonal)} huzal, {len(s.reszek)} mozgó rész'
# ---------- testek ----------
def racs(P, zart_u=False, zart_v=False, ford=False):   # P[i][j] pontrács -> négyszögek
    P = np.asarray(P, float); a, b = P.shape[:2]; V = P.reshape(-1, 3); F = []
    for i in range(a if zart_u else a - 1):
        for j in range(b if zart_v else b - 1):
            i2, j2 = (i + 1) % a, (j + 1) % b; q = (i*b + j, i2*b + j, i2*b + j2, i*b + j2); F.append(q[::-1] if ford else q)
    return V, F
def fuz(*vf):
    V, F, n = [], [], 0
    for v, f in vf: V.append(np.asarray(v, float)); F += [tuple(k + n for k in q) for q in f]; n += len(v)
    return np.vstack(V), F
def mozg(vf, m=None, t=None):
    V = np.asarray(vf[0], float)
    if m is not None: V = V @ np.asarray(m).T
    if t is not None: V = V + np.asarray(t, float)
    return V, vf[1]
def nagyit(vf, s): return np.asarray(vf[0], float) * np.asarray(s, float), vf[1]
def tegla(lx, ly, lz, r=0.0, n=2):   # lekerekített élű tégla, középpontos
    if r <= 0:
        x, y, z = lx/2, ly/2, lz/2; V = A(*[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]]); return V, [(0,3,2,1),(4,5,6,7),(0,1,5,4),(2,3,7,6),(1,2,6,5),(0,4,7,3)]
    r = min(r, lx/2, ly/2, lz/2); a = np.linspace(0, np.pi/2, n + 1); S = []
    prof = [(np.cos(t), np.sin(t)) for t in a]; ring = []
    for q in range(4):
        for t in a: ring.append((np.cos(t + q*np.pi/2), np.sin(t + q*np.pi/2), q))
    sx = [1, -1, -1, 1]; sz = [1, 1, -1, -1]; rows = []
    def sor(y, k): return [(sx[q]*(lx/2 - r) + c*r*k, y, sz[q]*(lz/2 - r) + s2*r*k) for c, s2, q in ring]
    for c, s2 in prof: rows.append(sor(ly/2 - r + r*s2, c))
    rows = rows[::-1] + [sor(-ly/2 + r - r*s2, c) for c, s2 in prof]
    V, F = racs(rows, zart_v=True); m = len(ring); k = len(rows); F = F + [tuple(range(m)), tuple(range((k-1)*m, k*m))[::-1]]
    return kifele(V, F)
def kifele(V, F):   # zárt test lapjai kifelé nézzenek (előjeles térfogat)
    V = np.asarray(V, float); t = 0; c = V.mean(0)
    for f in F:
        for k in range(1, len(f) - 1): t += np.dot(V[f[0]] - c, np.cross(V[f[k]] - c, V[f[k+1]] - c))
    return (V, F) if t >= 0 else (V, [f[::-1] for f in F])
def forgas(prof, n=24, tengely='y', a0=0, a1=360):   # forgástest: prof = [(r, magasság)…]
    zart = abs(a1 - a0 - 360) < 1e-6; k = n if zart else n + 1; P = []
    for r, h in prof: P.append([(r*np.cos(np.radians(a0 + (a1 - a0)*i/n)), h, r*np.sin(np.radians(a0 + (a1 - a0)*i/n))) for i in range(k)])
    V, F = racs(P, zart_v=zart)
    if tengely == 'x': V = V[:, [1, 0, 2]] * A(1, -1, 1)
    if tengely == 'z': V = V[:, [0, 2, 1]] * A(1, -1, 1)
    return V, F
def gomb(r, n=16, m=10): return forgas([(max(1e-4, np.sin(np.pi*i/m))*r, -np.cos(np.pi*i/m)*r) for i in range(m + 1)], n)
def cso(ut, r, n=8, zart=False, veg=True):   # cső egy pontsor mentén (r lehet lista)
    P = np.asarray(ut, float); k = len(P); R = np.broadcast_to(r, (k,)).astype(float); T = np.zeros_like(P)
    for i in range(k): T[i] = P[(i+1) % k] - P[i-1] if zart else P[min(i+1, k-1)] - P[max(i-1, 0)]
    T = norm(T); u = np.cross(T[0], A(0, 1, 0)); u = norm(u if np.linalg.norm(u) > .05 else np.cross(T[0], A(1, 0, 0))); S = []
    for i in range(k):
        u = norm(u - T[i]*np.dot(u, T[i])); v = np.cross(T[i], u); S.append([P[i] + R[i]*(np.cos(q)*u + np.sin(q)*v) for q in np.arange(n)*2*np.pi/n])
    V, F = racs(S, zart_u=zart, zart_v=True, ford=False)
    if veg and not zart: F = F + [tuple(range(n)), tuple(range((k-1)*n, k*n))[::-1]]
    return kifele(V, F)
def gorbe(pts, n=24, zart=False):   # sima görbe a pontokon át (Catmull–Rom)
    P = np.asarray(pts, float); k = len(P); out = []; sz = k if zart else k - 1; per = max(1, int(np.ceil(n / sz)))
    for i in range(sz):
        p0, p1, p2, p3 = (P[(i-1) % k], P[i], P[(i+1) % k], P[(i+2) % k]) if zart else (P[max(i-1, 0)], P[i], P[i+1], P[min(i+2, k-1)])
        for j in range(per):
            t = j/per; out.append(.5*((2*p1) + (-p0+p2)*t + (2*p0-5*p1+4*p2-p3)*t*t + (-p0+3*p1-3*p2+p3)*t**3))
    if not zart: out.append(P[-1])
    return np.asarray(out)
def lap(pts, vast=0.0, irany=(0, 1, 0)):   # síkidom, vastagsággal
    P = np.asarray(pts, float); n = len(P)
    if vast == 0:
        F = haromszogel(P, irany); fn = sum(np.cross(P[f[1]] - P[f[0]], P[f[2]] - P[f[0]]) for f in F)
        return P, F if np.dot(fn, irany) >= 0 else [f[::-1] for f in F]
    d = np.asarray(irany, float)*vast; V = np.vstack([P, P + d]); fed = haromszogel(P, irany); F = [tuple(k + n for k in f) for f in fed] + [f[::-1] for f in fed] + [(i, (i+1) % n, (i+1) % n + n, i + n) for i in range(n)]
    e = sum(np.cross(P[f[1]] - P[f[0]], P[f[2]] - P[f[0]]) for f in fed)   # az oldallapok iránya igazodjon a fedőlapéhoz
    ar = 0.0
    for i in range(n): ar += np.dot(np.cross(P[i] - P[0], P[(i+1) % n] - P[0]), irany)
    fel = [tuple(k + n for k in f) for f in fed]; al = [tuple(f) for f in fed]
    if np.dot(e, irany) < 0: fel = [f[::-1] for f in fel]; al = [f[::-1] for f in al]
    old = [(i, (i+1) % n, (i+1) % n + n, i + n) for i in range(n)]
    if ar < 0: old = [f[::-1] for f in old]
    F = fel + [f[::-1] for f in al] + old
    return V, F
def haromszogel(P, irany):   # fülvágás
    ir = norm(np.asarray(irany, float)); u = np.cross(ir, A(1, 0, 0)); u = norm(u if np.linalg.norm(u) > .1 else np.cross(ir, A(0, 0, 1))); v = np.cross(ir, u); Q = np.c_[P @ u, P @ v]; n = len(Q)
    ter = lambda a, b, c: (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])
    ar = sum(Q[i][0]*Q[(i+1) % n][1] - Q[(i+1) % n][0]*Q[i][1] for i in range(n)); idx = list(range(n)) if ar > 0 else list(range(n))[::-1]; F = []; g = 0
    while len(idx) > 3 and g < 9999:
        g += 1; ok = False
        for i in range(len(idx)):
            a, b, c = idx[i-1], idx[i], idx[(i+1) % len(idx)]
            if ter(Q[a], Q[b], Q[c]) <= 1e-12: continue
            if any(ter(Q[a], Q[b], Q[k]) >= -1e-12 and ter(Q[b], Q[c], Q[k]) >= -1e-12 and ter(Q[c], Q[a], Q[k]) >= -1e-12 for k in idx if k not in (a, b, c)): continue
            F.append((a, b, c)); idx.pop(i); ok = True; break
        if not ok: break
    F.append(tuple(idx)); return F
# ---------- kivitel ----------
class Csomag:
    def __init__(s): s.d = {}; s.b = bytearray()
    def _be(s, x):
        while len(s.b) % 4: s.b.append(0)
        o = len(s.b); s.b += x.tobytes(); return o
    def ad(s, m):
        lo, hi = m.P.min(0), m.P.max(0); kp = (lo + hi)/2; fel = np.maximum((hi - lo)/2, 1e-4); q = np.round((m.P - kp)/fel*32767).astype(np.int16); n = len(q)
        rec = np.zeros(n, dtype=[('p', '<i2', 3), ('r', 'u1'), ('m', 'u1'), ('n', 'i1', 3), ('h', 'i1'), ('c', 'u1', 4)]); rec['p'] = q; rec['r'] = m.R; rec['m'] = m.M; rec['n'] = np.round(m.N*127).astype(np.int8); rec['h'] = np.round(np.clip(m.H, 0, 1)*127).astype(np.int8)
        rec['c'][:, :3] = np.round(np.clip(m.C, 0, 1)*255).astype(np.uint8); rec['c'][:, 3] = np.round(m.AO*255).astype(np.uint8)
        e = dict(v=n, i=int(m.I.size), vo=s._be(rec), k=[round(float(x), 5) for x in kp], f=[round(float(x), 5) for x in fel], r=[[a, b] for a, b in m.reszek], p=m.pontok); e['io'] = s._be(m.I.astype(np.uint16 if n < 65536 else np.uint32)); e['iw'] = 2 if n < 65536 else 4
        if m.vonal:
            L = []
            for p, c, a, r in m.vonal:
                for k in range(len(p) - 1): L += [(*p[k], *c, a, r), (*p[k+1], *c, a, r)]
            L = np.asarray(L, np.float32); e['lo'] = s._be(L); e['l'] = len(L)
        s.d[m.nev] = e
    def nyers(s, nev, tomb, **kw): s.d[nev] = dict(o=s._be(tomb), n=int(tomb.size), **kw)
    def ir(s, fajl):
        j = json.dumps(s.d, separators=(',', ':')).encode(); j += b' ' * ((4 - len(j) % 4) % 4); open(fajl, 'wb').write(b'MV01' + struct.pack('<I', len(j)) + j + bytes(s.b)); return 8 + len(j) + len(s.b)
def loft(all_, n=28, bont=1, zar=True, e=2.0):   # áramvonalas test keresztmetszetekből: állomás = (x, yközép, fel, le, félszélesség[, kitevő]); tengely: x
    S = np.array([list(q) + ([e] if len(q) < 6 else []) for q in all_], float)
    if bont > 1: S = gorbe(S, (len(S) - 1)*bont); S[:, 2:5] = np.maximum(S[:, 2:5], .002)
    a = np.arange(n)*2*np.pi/n; R = []
    for x, y, f, l, w, k in S:
        c, s = np.cos(a), np.sin(a); pc = np.sign(c)*np.abs(c)**(2/k); ps = np.sign(s)*np.abs(s)**(2/k); R.append(np.c_[np.full(n, x), y + np.where(ps > 0, f, l)*ps, w*pc])
    V, F = racs(np.array(R), zart_v=True); m = len(R)
    if zar: F = F + [tuple(range(n)), tuple(range((m-1)*n, m*n))[::-1]]
    return kifele(V, F)
def kivag(VF, jo):   # lapok elhagyása: jo(középpontok) -> megtartandók
    V, F = VF; c = np.array([V[list(f)].mean(0) for f in F]); j = jo(c); return V, [f for f, q in zip(F, j) if q]
def rud_(a, b, r, n=6): return cso([a, b], r, n)
def kapaszkodo(m, pts, r=.02, c='#dfe5ea', lab=None, y0=None, **k):   # korlát: cső + lábak
    P = gorbe(pts, max(6, 6*len(pts))) if len(pts) > 2 else np.array(pts, float); m.ad(cso(P, r, 6), c, 'fem', ao=False, **k)
    for x in (lab or []): i = int(round(x*(len(P) - 1))); q = P[i]; m.ad(cso([(q[0], y0 if y0 is not None else q[1] - .6, q[2]), q], r*.9, 5), c, 'fem', ao=False, **k)
def vag(VF, *fgv):   # háromszögek szétvágása a megadott függvények nulla-vonalán, hogy a színhatár éles legyen; fgv(P[n,3]) -> előjeles érték
    V = [tuple(q) for q in np.asarray(VF[0], float)]; T = [(f[0], f[k], f[k+1]) for f in VF[1] for k in range(1, len(f) - 1)]
    for fn in fgv:
        P = np.asarray(V); d = np.asarray(fn(P), float); d = np.where(abs(d) < 1e-5, 1e-5, d); C = {}; U = []
        def metsz(a, b):
            k = (min(a, b), max(a, b))
            if k not in C:
                lo, hi = (a, b) if d[a] < 0 else (b, a); pa, pb = P[lo], P[hi]
                for _ in range(14):
                    m = (pa + pb)/2
                    if fn(m[None])[0] < 0: pa = m
                    else: pb = m
                C[k] = len(V); V.append(tuple((pa + pb)/2))
            return C[k]
        for a, b, c in T:
            s = (d[a] > 0, d[b] > 0, d[c] > 0)
            if s[0] == s[1] == s[2]: U.append((a, b, c)); continue
            while not (s[0] != s[1] and s[0] != s[2]): a, b, c = b, c, a; s = (s[1], s[2], s[0])
            p, q = metsz(a, b), metsz(a, c); U += [(a, p, q), (p, b, c), (p, c, q)]
        T = U
    return np.asarray(V), T
def ablak(x0, x1, y0, y1): return lambda P: np.minimum(np.minimum(P[:, 0] - x0, x1 - P[:, 0]), np.minimum(P[:, 1] - y0, y1 - P[:, 1]))
def surit(VF, h):   # hosszú élek felezése, hogy a szín- és ablakhatár pontos lehessen
    V = [tuple(q) for q in np.asarray(VF[0], float)]; T = [(f[0], f[k], f[k+1]) for f in VF[1] for k in range(1, len(f) - 1)]
    for _ in range(6):
        P = np.asarray(V); C = {}; U = []; ny = False
        def fel(a, b):
            k = (min(a, b), max(a, b))
            if k not in C: C[k] = len(V); V.append(tuple((P[a] + P[b])/2))
            return C[k]
        for a, b, c in T:
            L = [np.linalg.norm(P[a] - P[b]) > h, np.linalg.norm(P[b] - P[c]) > h, np.linalg.norm(P[c] - P[a]) > h]
            if not any(L): U.append((a, b, c)); continue
            ny = True; m = [fel(a, b) if L[0] else None, fel(b, c) if L[1] else None, fel(c, a) if L[2] else None]
            if all(L): U += [(a, m[0], m[2]), (m[0], b, m[1]), (m[2], m[1], c), (m[0], m[1], m[2])]
            else:
                poly = [a] + ([m[0]] if m[0] is not None else []) + [b] + ([m[1]] if m[1] is not None else []) + [c] + ([m[2]] if m[2] is not None else []); k = next(i for i, q in enumerate(poly) if q in (m[0], m[1], m[2])); poly = poly[k:] + poly[:k]; U += [(poly[0], poly[i], poly[i+1]) for i in range(1, len(poly) - 1)]
        T = U
        if not ny: break
    return np.asarray(V), T
