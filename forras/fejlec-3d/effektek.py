# A fejléc effekt-képlapjai: vízfelület (viz), habcsipke (hab), csobbanás-korona (csob), füst- és páragomoly (fust).
# Előtte: gcc -O3 -march=native -ffast-math viz.c -o viz -lm && ./viz 480 56 32 300 3.2 3 /tmp/viz.raw
#         gcc -O3 -march=native -ffast-math effekt.c -o effekt -lm && ./effekt 176 132 20 1.15 /tmp/csob.raw
# Futtatás: python3 effektek.py [célmappa]   (alapból ki/lap/)
import numpy as np, cv2, os, sys
from PIL import Image
KI = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/munka/ki/lap/'; os.makedirs(KI, exist_ok=True)
def ment(im, nev, **k): f = os.path.join(KI, nev + '.webp'); Image.fromarray(im).save(f, 'WEBP', method=6, **k); print(nev, im.shape[1], 'x', im.shape[0], os.path.getsize(f) // 1024, 'KB')
def fbm(sz, seed, oct=5):
    q = np.random.default_rng(seed); r = np.zeros((sz, sz), np.float32); amp = 1; s = 0
    for o in range(oct): g = q.random((4 * 2 ** o + 2,) * 2).astype(np.float32); r += amp * cv2.resize(g, (sz, sz), interpolation=cv2.INTER_CUBIC); s += amp; amp *= .5
    return r / s
# --- füstgomoly: 4 változat, sok átfedő, felülről-balról világított gömbből
sz = 112; y, x = np.mgrid[-1:1:sz * 1j, -1:1:sz * 1j]; P = np.zeros((sz, sz * 4, 4), np.uint8)
for k in range(4):
    q = np.random.default_rng(60 + k); D = np.zeros((sz, sz), np.float32); L = np.zeros((sz, sz), np.float32); w1 = (fbm(sz, 20 + k, 4) - .5) * .34; w2 = (fbm(sz, 30 + k, 4) - .5) * .34
    bl = [(q.normal(0, .27), q.normal(0, .24), q.uniform(.17, .36)) for _ in range(26)]; bl.sort(key=lambda b: b[2], reverse=True)
    for bx, by, br in bl:
        dx = (x + w1 - bx) / br; dy = (y + w2 - by) / br; r2 = dx * dx + dy * dy; h = np.sqrt(np.clip(1 - r2, 0, 1)); a = np.clip(h * 1.25, 0, 1) * .62; l = np.clip(.62 + .40 * (-dx * .45 - dy * .75 + h * .35), .5, 1.05); L = L * (1 - a) + l * a; D = D * (1 - a) + a
    lit = np.where(D > 1e-3, L / np.maximum(D, 1e-3), 1); lit = .80 + .20 * np.clip((lit - .55) / .42, 0, 1); D = cv2.GaussianBlur(D, (0, 0), 1.6); D *= np.clip((1 - np.sqrt(x * x + y * y)) * 4, 0, 1)
    P[:, k * sz:(k + 1) * sz, :3] = np.stack([lit * 252, lit * 253, np.minimum(255, lit * 255 + 3)], -1).astype(np.uint8); P[:, k * sz:(k + 1) * sz, 3] = np.clip(D * 240, 0, 255)
ment(P, 'fust', quality=72, alpha_quality=78)
# --- vízcsempe: 32 kocka, vízszintesen és időben is körbefut; 2 oszlop, 2/1 képpont perem
a = np.fromfile('/tmp/viz.raw', np.uint8).reshape(32, 56, 480, 3); w, h = 484, 58; S = np.zeros((16 * h, 2 * w, 3), np.uint8)
for i in range(32):
    t = np.concatenate([a[i][:, -2:], a[i], a[i][:, :2]], 1); t = np.concatenate([t[:1], t, t[-1:]], 0); S[(i // 2) * h:(i // 2) * h + h, (i % 2) * w:(i % 2) * w + w] = t
ment(S, 'viz', quality=62)
# --- habcsipke: vízszintesen körbefutó sejtes (Worley) háló, függőleges kifutással
W, H = 512, 48; r = np.random.default_rng(5); pt = r.random((430, 2)) * [W, H]; yy, xx = np.mgrid[0:H, 0:W]; d = []
for px, py in pt: dx = np.abs(xx - px); dx = np.minimum(dx, W - dx); d.append(np.hypot(dx, yy - py))
d = np.sort(np.array(d, np.float32), 0)[:2]; edge = np.clip(1 - (d[1] - d[0]) / 3.4, 0, 1) ** 1.3
def zaj(k, s):
    g = np.random.default_rng(100 + s).random((max(2, 6 * k // 4), 16 * k)).astype(np.float32); g = np.concatenate([g, g[:, :1]], 1); return cv2.resize(g, (W, H), interpolation=cv2.INTER_CUBIC)
v = np.linspace(0, 1, H)[:, None]; prof = np.exp(-((v - .36) / .24) ** 2); N1, N2 = zaj(4, 1), zaj(5, 7); al = np.clip(edge * (.35 + .95 * N1) + np.clip(N2 - .55, 0, 1) * 1.5, 0, 1) * prof
F = np.zeros((H, W, 4), np.uint8); F[..., :3] = (246, 251, 255); F[..., 3] = np.clip(al * 255, 0, 255); ment(F, 'hab', quality=70, alpha_quality=75)
# --- csobbanás-korona: 20 kocka, 4 oszlop, 2 képpont hézag
a = np.fromfile('/tmp/csob.raw', np.uint8).reshape(20, 132, 176, 4); S = np.zeros((5 * 134, 4 * 178, 4), np.uint8)
for i in range(20): S[(i // 4) * 134:(i // 4) * 134 + 132, (i % 4) * 178:(i % 4) * 178 + 176] = a[i]
ment(S, 'csob', quality=74, alpha_quality=80)
