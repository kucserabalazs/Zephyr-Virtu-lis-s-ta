"""A regatta hangjai valódi felvételekből (mind CC0 – szabadon használható, lásd FORRASOK.md).
   python3 epit_hang.py <nyers mappa> <zene mappa> <kimenet mappa>
   Hurkok: a végük a saját elejükbe úszik át, és mindkét végükön van ráhagyás, így megszakítás nélkül ismételhetők."""
import sys, os, subprocess, json, numpy as np
from scipy.signal import butter, sosfiltfilt
NY, ZE, KI = sys.argv[1:4]; SR = 44100; os.makedirs(KI, exist_ok=True)
def be(f, t0=0, t1=None, ch=1):
    a = ['ffmpeg', '-v', 'error', '-ss', str(t0)] + (['-t', str(t1 - t0)] if t1 else []) + ['-i', f, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(a, capture_output=True).stdout, np.float32).astype(np.float64); return x.reshape(-1, ch)
def szuro(x, lo=None, hi=None, r=2):
    if lo: x = sosfiltfilt(butter(r, lo / (SR / 2), 'high', output='sos'), x, axis=0)
    if hi: x = sosfiltfilt(butter(r, hi / (SR / 2), 'low', output='sos'), x, axis=0)
    return x
def rms(x): return np.sqrt((x ** 2).mean())
def egyenget(x, ab=.35, k=.75):
    """a felvétel lassú hangerő-ingadozásának csillapítása (a hangerőt a játék vezérli)"""
    n = int(ab * SR); e = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(n) / n, 'same')) + 1e-6; g = (np.median(e) / e) ** k; return x * np.clip(g, .3, 3)[:, None]
def hurok(x, L, X=1.2):
    """L mp hosszú, varratmentes hurok; a legjobb kezdőpontot a két vég hasonlósága szerint keresi"""
    n, c = int(L * SR), int(X * SR); best = None; sm = np.convolve((x ** 2).mean(1), np.ones(2205) / 2205, 'same')
    for s in range(0, len(x) - n - c, SR // 4):
        w = sm[s:s + n + c]; v = np.sqrt(w).std() / np.sqrt(w).mean() + abs(np.sqrt(w[:c].mean()) - np.sqrt(w[n:].mean())) / np.sqrt(w.mean()); best = min(best or (9, 0), (v, s))
    s = best[1]; y = x[s:s + n + c].copy(); u = np.linspace(0, np.pi / 2, c)[:, None]; y[:c] = y[:c] * np.sin(u) + y[n:n + c] * np.cos(u); y = y[:n]; p = int(.12 * SR); return np.vstack([y[-p:], y, y[:p]]), round(best[0], 2)
def korlat(x, cs=.92):
    """lágy csúcskorlátozás: a csattanások nem torzulnak, de nem is nyomják el a többit"""
    return cs * np.tanh(x / cs) if np.abs(x).max() > cs * .8 else x
def uszas(x, be_=.004, ki=.06):
    a, b = int(be_ * SR), int(ki * SR); x = x.copy(); x[:a] *= np.linspace(0, 1, a)[:, None]; x[-b:] *= (np.cos(np.linspace(0, np.pi, b)) * .5 + .5)[:, None]; return x
OSSZ = {}
def ki(nev, x, br, r=None):
    if r:
        for _ in range(4): x = x * (r / rms(korlat(x)))
    x = korlat(x); p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(x.shape[1]), '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{br}k', '-map_metadata', '-1', f'{KI}/{nev}.mp3'], input=x.astype(np.float32).tobytes()); OSSZ[nev] = [round(len(x) / SR, 2), round(float(rms(x)), 3), round(float(np.abs(x).max()), 2), os.path.getsize(f'{KI}/{nev}.mp3')]
N = lambda i: f'{NY}/{i}.mp3'
# --- folyamatos hangok
y, v = hurok(egyenget(szuro(be(N(360631), 5, 36, 2), 70)), 9.0); ki('viz', y, 80, .13); print('viz', v)                                     # orrhullám közelről
y, v = hurok(egyenget(szuro(be(N(371171), 28, 44), 90)), 7.0); ki('viz_gyors', y, 56, .13); print('viz_gyors', v)                         # zúgó víz nagy sebességnél
y, v = hurok(egyenget(szuro(be(N(360633), 0, 60, 2), 110, 9000)), 11.0, 1.6); ki('szel', y, 72, .11); print('szel', v)                      # szél a kötélzetben
y, v = hurok(egyenget(szuro(be(N(265622), 4, 56, 2), 120)), 13.0, 1.6); ki('hajo', y, 72, .08); print('hajo', v)                            # vitorlázó hajó finom zajai
y, v = hurok(szuro(be(N(448975), 16.6, 22.4, 2), 95), 4.15, .5); ki('csattog', y, 80, .12); print('csattog', v)                             # csattogó vászon
# --- egyszeri hangok
ki('spi_fel', uszas(np.vstack([szuro(be(N(448975), 9.0, 12.2, 2), 90)]) * np.linspace(.35, 1.1, int(3.2 * SR))[:, None][:len(be(N(448975), 9.0, 12.2, 2))], .15, .4), 80, .10)
ki('spi_telik', uszas(szuro(be(N(465605), 2.05, 3.05, 2), 35), .05, .25), 96, .20)
ki('spi_le', uszas(szuro(be(N(448975), 14.3, 16.6, 2), 80), .08, .5), 80, .11)
ki('csorlo', uszas(szuro(be(N(265621), 20.36, 22.16), 750), .01, .12), 64, .07)
k = szuro(be(N(68999), .2, 3.05, 2), 90, 9000); ki('kurt', uszas(k, .01, .25), 80, .20); ki('kurt_rovid', uszas(k[:int(.95 * SR)], .01, .22), 80, .20)
ki('sip', uszas(szuro(be(N(218318), .02, 1.25), 400), .004, .12), 64, .14)
ki('sip_rovid', uszas(szuro(be(N(568995), 15.52, 15.86, 2), 400), .004, .08), 64, .10)
ki('koccan', uszas(szuro(be(N(457741), .36, 1.05, 2), 45), .003, .2), 80, .20); ki('koppan', uszas(szuro(be(N(449955)), 60), .003, .1), 48, .16)
ki('harang', uszas(szuro(be(N(353233), 0, 3.6), 200), .002, .8), 64, .11)
t = szuro(be(N(430046), 0, 12.5, 2), 120); ki('taps', uszas(t, .1, 2.5), 80, .13); u = szuro(be(N(365132), 0, 13, 2), 120); ki('eljenzes', uszas(u, .05, 2.5), 80, .13)
f = be(f'{ZE}/Fanfare_X.mp3', 0, 21, 2); ki('diszzene', uszas(f, .005, 3.0), 112, .15)
# --- zenék (hangerejük azonos szintre állítva)
for nev, src in {'z_vidam': 'Happy_Whistling_Ukulele', 'z_kaland': 'Heroic_Adventure', 'z_repules': 'Inventing_Flight', 'z_hajozas': 'HoliznaCC0_-_Sailing_Away'}.items():
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{ZE}/{src}.mp3', '-af', 'loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '96k', '-map_metadata', '-1', f'{KI}/{nev}.mp3']); OSSZ[nev] = ['zene', os.path.getsize(f'{KI}/{nev}.mp3')]
for n, q in OSSZ.items(): print(n.ljust(12), *q)
print('összesen', sum(q[-1] for q in OSSZ.values()) // 1024, 'KB; zene nélkül', sum(q[-1] for n, q in OSSZ.items() if n[:2] != 'z_') // 1024, 'KB')
