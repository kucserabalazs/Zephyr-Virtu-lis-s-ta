# Képkockákból képlap (WebP) + adatok: közös befoglaló dobozra vágva
import cv2, glob, json, math, numpy as np, os, sys
from PIL import Image
V = '/home/claude/munka/ki/v/'; KI = '/home/claude/munka/ki/lap/'; os.makedirs(KI, exist_ok=True)
def lap(nev, fajlok, px, kozep, cel_px=None, q=82, oszlop=None, aq=88, ure=2):
    """px: képpont/egység a képen; kozep: a kép közepe egységben (x, z). Vissza: az origó helye a kockában, kockaméret, px, oszlopok"""
    ims = [cv2.imread(f, -1) for f in fajlok]; H, W = ims[0].shape[:2]; k = (cel_px / px) if cel_px else 1
    if k < .999: ims = [cv2.resize(premul(i), None, fx=k, fy=k, interpolation=cv2.INTER_AREA) for i in ims]; ims = [unpremul(i) for i in ims]; px = px * k; H, W = ims[0].shape[:2]
    a = np.max([i[..., 3] for i in ims], 0) > 4; ys, xs = np.where(a); x0, x1, y0, y1 = max(0, xs.min() - 1), min(W, xs.max() + 2), max(0, ys.min() - 1), min(H, ys.max() + 2); w, h = x1 - x0, y1 - y0
    n = len(ims); c = oszlop or max(1, round(math.sqrt(n * h / w))); r = math.ceil(n / c); S = np.zeros((r * (h + ure), c * (w + ure), 4), np.uint8)
    for i, im in enumerate(ims): S[(i // c) * (h + ure):(i // c) * (h + ure) + h, (i % c) * (w + ure):(i % c) * (w + ure) + w] = im[y0:y1, x0:x1]
    ki = KI + nev + '.webp'; Image.fromarray(cv2.cvtColor(S, cv2.COLOR_BGRA2RGBA)).save(ki, 'WEBP', quality=q, alpha_quality=aq, method=6, exact=False)
    ox = W / 2 - kozep[0] * px - x0; oy = H / 2 + kozep[1] * px - y0
    d = dict(w=int(w), h=int(h), c=c, n=n, px=round(px, 4), ox=round(ox, 2), oy=round(oy, 2), g=ure); print(f'{nev:10s} {S.shape[1]}x{S.shape[0]} {os.path.getsize(ki) / 1024:.0f} KB', d); return d
def premul(i): f = i.astype(np.float32); f[..., :3] *= f[..., 3:4] / 255; return f
def unpremul(f): a = np.maximum(f[..., 3:4], 1e-3) / 255; g = f.copy(); g[..., :3] = np.clip(g[..., :3] / a, 0, 255); return np.clip(g + .5, 0, 255).astype(np.uint8)
def ablak(nev, fajlok, px, kozep, cel_px, x, z, w, h, alap, q=86):
    """csak egy kis kivágás (az integető utas ablaka) – a fő képlap megfelelő kockájával képpontra egyező léptékben"""
    k = cel_px / px; ims = [unpremul(cv2.resize(premul(cv2.imread(f, -1)), None, fx=k, fy=k, interpolation=cv2.INTER_AREA)) for f in fajlok]; H, W = ims[0].shape[:2]; p = cel_px
    x0, x1 = int(round(W / 2 + (x - kozep[0]) * p)), int(round(W / 2 + (x + w - kozep[0]) * p)); y0, y1 = int(round(H / 2 - (z + h - kozep[1]) * p)), int(round(H / 2 - (z - kozep[1]) * p)); ww, hh = x1 - x0, y1 - y0; n = len(ims)
    S = np.zeros((hh, n * (ww + 2), 4), np.uint8)
    mx = np.clip(np.minimum(np.arange(ww), np.arange(ww)[::-1]) / 3.0, 0, 1)[None, :]; my = np.clip(np.minimum(np.arange(hh), np.arange(hh)[::-1]) / 3.0, 0, 1)[:, None]
    for i, im in enumerate(ims): c = im[y0:y1, x0:x1].copy(); c[..., 3] = (c[..., 3] * mx * my).astype(np.uint8); S[:, i * (ww + 2):i * (ww + 2) + ww] = c
    ki = KI + nev + '.webp'; Image.fromarray(cv2.cvtColor(S, cv2.COLOR_BGRA2RGBA)).save(ki, 'WEBP', quality=q, alpha_quality=92, method=6)
    d = dict(w=ww, h=hh, c=n, n=n, px=round(p, 4), ox=round(W / 2 - kozep[0] * p - x0, 2), oy=round(H / 2 + kozep[1] * p - y0, 2), g=2); print(f'{nev:10s} {S.shape[1]}x{S.shape[0]} {os.path.getsize(ki) / 1024:.0f} KB', d); return d
if __name__ == '__main__':
    M = {}; J = lambda m: sorted(glob.glob(V + m)); VER = sys.argv[1] if len(sys.argv) > 1 else '1'
    def van(nev, f, *a, **k):
        if f: M[nev] = lap(nev, f, *a, **k)
        else: print('HIÁNYZIK', nev)
    h = J('hajo_*.png'); van('hajoa', h[:1], 2.5, (0, 156 / 2 - 9), q=86); van('hajo', h, 2.5, (0, 156 / 2 - 9), 2.2, q=74, aq=80)
    van('heli', J('heli_*.png'), 3, (0, 7), 2.5, q=74, aq=80); van('rotor', J('rotor_*.png'), 3, (0, 2.6), 2.5, q=78, oszlop=1); van('gep', J('gep_*.png'), 3.5, (0, 4), 3, q=86); van('prop', J('prop_*.png'), 4, (0, 0), 3, q=80); van('rendor', J('rendor_*.png'), 3.5, (0, 16), 3, q=86)
    for k in 'ns': van('kajak_' + k, J(f'kajak_{k}_*.png'), 3, (0, 2), 2.7, q=82); e = J(f'evezos_{k}_*.png'); van('evezos_' + k, e + J(f'evhatra_{k}_*.png'), 5, (0, 8.6), 4, q=84)
    w = J('heliw_*.png')
    if w: M['heliw'] = ablak('heliw', w, 3, (0, 7), 2.5, -4.6, 3.6, 21, 13.5, 'heli')
    M['csob'] = dict(w=176, h=132, c=4, n=20, px=1, ox=0, oy=0, g=2)
    json.dump(M, open(KI + 'lapok.json', 'w')); nev = {k: k.replace('_', '-') + '-' + VER + '.webp' for k in list(M) + ['viz', 'hab', 'fust']}; json.dump(nev, open(KI + 'nevek.json', 'w')); print(sum(os.path.getsize(KI + k + '.webp') for k in nev) // 1024, 'KB összesen')
