# A felhőképek elkészítése: python3 suto.py  -> felho1.webp (nagy viharfelhő), felho2.webp (kisebb gomolyfelhő)
import ctypes, numpy as np, subprocess, cv2, os, time
I = os.path.dirname(os.path.abspath(__file__)); subprocess.check_call(['gcc', '-O3', '-march=native', '-ffast-math', '-fopenmp', '-shared', '-fPIC', I + '/felho.c', '-o', '/tmp/felho.so', '-lm']); L = ctypes.CDLL('/tmp/felho.so'); f = ctypes.POINTER(ctypes.c_float)
def gombok(tornyok, szel, alap, sor):   # tornyok: (x, magasság, sugár); alul összefüggő pad, a tornyok karfiolszerű púpokból állnak
    R = np.random.RandomState(sor); G = []
    for x, m, r in tornyok:
        y = alap + r*.35; k = 0
        while y < m - r*.55: q = r*(1.12 - .42*(y - alap)/max(.1, m - alap))*R.uniform(.86, 1.12); G.append((x + R.uniform(-.38, .38)*r + .10*(y - alap), y, R.uniform(-.45, .45)*r, q)); y += q*.62; k += 1
    xs = [t[0] for t in tornyok]; x0, x1 = min(xs), max(xs); L = max(abs(x0), abs(x1)) + 1.6
    for u in np.linspace(-1, 1, int(L*3.2)): r = .95*(1 - .55*abs(u)**3) + R.uniform(-.16, .16); G.append((u*L, alap + r*.36, R.uniform(-.55, .55), r))
    K = list(G)
    for x, y, z, r in G:
        for _ in range(20):
            a = R.normal(size=3); a /= np.linalg.norm(a); a[1] = abs(a[1])*.95 - .12; q = r*R.uniform(.20, .44); K.append((x + a[0]*r*.88, y + a[1]*r*.82, z + a[2]*r*.88, q))
            if R.rand() < .7: b2 = R.normal(size=3); b2 /= np.linalg.norm(b2); b2[1] = abs(b2[1]); p = q*R.uniform(.35, .55); K.append((x + a[0]*r*.88 + b2[0]*q*.88, y + a[1]*r*.82 + b2[1]*q*.88, z + a[2]*r*.88 + b2[2]*q*.88, p))
    return np.array([(x, y, z, r, r*.9) for x, y, z, r in K if y > alap - .1][:15990], np.float32)
def sut(nev, W, H, szel, mag, alap, tornyok, sor, ext, lep=120, nap=(.74, .58, .34), rongy=0, min_=88):
    L.rongy(ctypes.c_float(rongy)); t = time.time(); G = gombok(tornyok, szel, alap, sor); ki = np.zeros((H, W, 4), np.float32); nap = np.array(nap, np.float32); nap /= np.linalg.norm(nap); L.felho(ki.ctypes.data_as(f), W, H, ctypes.c_float(szel), ctypes.c_float(mag), ctypes.c_float(alap), G.ctypes.data_as(f), len(G), ctypes.c_float(ext), nap.ctypes.data_as(f), lep, 1)
    print(nev, len(G), 'púp', round(time.time() - t, 1), 'mp'); np.save('/tmp/' + nev + '.npy', ki); o = np.clip(np.stack([ki[..., 2]/1.15, ki[..., 1]/1.05, ki[..., 0]/1.4, ki[..., 3]], 2), 0, 1); o = (np.where(o[..., 3:] > .004, o, 0)*255 + .5).astype(np.uint8); cv2.imwrite(I + '/' + nev + '.webp', o, [cv2.IMWRITE_WEBP_QUALITY, min_]); print(os.path.getsize(I + '/' + nev + '.webp')//1024, 'KB')
def pad(sor=3, W=62):   # széles viharfal: elöl (balra) alacsony, középen magasra törő tornyok, jobbra lelapul
    R = np.random.RandomState(sor); T = []
    for x, m, r in ((-31, 2.6, .8), (-29, 3.4, 1.0), (-26.8, 3.0, 1.1), (-24.6, 4.6, 1.3), (-22.4, 5.4, 1.4), (-20, 4.6, 1.5), (-17.6, 6.6, 1.6), (-15.2, 7.6, 1.7), (-12.8, 6.4, 1.7), (-10.4, 8.2, 1.8), (-7.8, 9.3, 1.9), (-5.2, 8.0, 1.9), (-2.6, 6.8, 1.8), (0, 8.4, 1.9), (2.6, 9.5, 2.0), (5.4, 9.1, 1.9), (8, 7.4, 1.8), (10.6, 8.3, 1.8), (13.2, 7.0, 1.7), (15.8, 5.6, 1.6), (18.2, 6.6, 1.5), (20.6, 5.2, 1.4), (23, 4.2, 1.3), (25.4, 4.8, 1.2), (27.8, 3.4, 1.0), (30, 2.8, .8)): T.append((x + R.uniform(-.4, .4), m, r)); T.append((x + R.uniform(.7, 1.6), 1.5 + (m - 1.5)*R.uniform(.45, .7), r*.8))
    return T
if __name__ == '__main__':
    sut('felho1', 1280, 240, 30, 5.6, .42, [(-10.2, 2.0, .9), (-7.6, 2.8, 1.1), (-5.2, 2.3, 1.0), (-3.2, 3.9, 1.3), (-.9, 5.3, 1.5), (1.4, 4.4, 1.35), (3.4, 5.0, 1.45), (5.6, 3.5, 1.3), (7.8, 3.9, 1.2), (10.1, 2.4, 1.0), (11.9, 1.7, .8)], 5, 5.0)
    sut('felho2', 480, 200, 11, 4.6, .4, [(-3.0, 1.9, .8), (-1.3, 3.2, 1.05), (.5, 4.1, 1.15), (2.1, 2.9, 1.0), (3.4, 1.7, .7)], 12, 4.6)
    sut('viharfal', 2048, 312, 68, 10.36, 1.6, pad(), 21, 4.0, lep=140, rongy=1.25, min_=84)
