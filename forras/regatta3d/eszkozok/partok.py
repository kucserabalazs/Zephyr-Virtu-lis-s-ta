#!/usr/bin/env python3
"""Regatta 3D – a ChatGPT-vel készült, bíbor hátterű part-képek kivágása (átlátszó ég és víz), az éjszakai fények rétegével.
Használat: python3 -I partok.py <a rg_part_NN.png képek mappája> <kimenet mappa>
Kimenet: pNN.webp (nappali part, átlátszó), pNN_e.webp (éjszakai fények, fekete alapon), partok.json (méretek)."""
import sys, os, json, glob
import numpy as np, cv2
IN, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)

def kulcs(im):
    """bíbor kulcsolás: visszaadja a tiszta színt és az átlátszóságot (0–1)"""
    f = im.astype(np.float32); B, G, R = f[..., 0], f[..., 1], f[..., 2]
    m = np.minimum(R, B) - G; a = 1 - np.clip((m - 14) / (238 - 14), 0, 1); a = np.where(a < .06, 0, np.where(a > .93, 1, a))
    ma = np.array([255, 0, 255], np.float32); k = np.maximum(a, .08)[..., None]; c = (f - (1 - a[..., None]) * ma) / k; c = np.clip(c, 0, 255)
    sp = np.clip(np.minimum(c[..., 2], c[..., 0]) - c[..., 1], 0, 255); sel = (a < 1) | (sp > 26); c[..., 2] -= np.where(sel, sp * .9, 0); c[..., 0] -= np.where(sel, sp * .9, 0)
    return c, a

def fenyek(c, a, seed, base):
    """éjszakai fények: kivilágított falak, ablakok, parti lámpasor"""
    h, w = a.shape; rs = np.random.RandomState(seed); u8 = np.clip(c, 0, 255).astype(np.uint8); hsv = cv2.cvtColor(u8, cv2.COLOR_BGR2HSV).astype(np.float32); H, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    green = (H > 30) & (H < 95) & (S > 55); wall = np.clip((V - 150) / 60, 0, 1) * np.clip((105 - S) / 50, 0, 1) * (~green) * (a > .9)
    wall = cv2.GaussianBlur(wall.astype(np.float32), (0, 0), 1.2); dens = cv2.GaussianBlur(wall, (0, 0), 7)
    L = np.zeros((h, w, 3), np.float32); warm = np.array([70, 150, 255], np.float32) / 255
    flood = wall * np.clip(dens * 2.2, 0, 1); L += flood[..., None] * warm * .62
    roof = ((H < 12) | (H > 170)) & (S > 90) & (V > 90) & (a > .9); L += (roof.astype(np.float32) * np.clip(dens * 1.6, 0, .5))[..., None] * np.array([40, 60, 190], np.float32) / 255 * .5
    # ablakok: világos falon a sötétebb foltok
    loc = cv2.GaussianBlur(V, (0, 0), 4); win = np.clip((loc - V - 16) / 26, 0, 1) * np.clip(dens * 3 - .5, 0, 1) * (~green)
    cell = rs.rand(h // 5 + 2, w // 4 + 2) < .62; cell = np.repeat(np.repeat(cell, 5, 0), 4, 1)[:h, :w]; L += (win * cell)[..., None] * np.array([110, 200, 255], np.float32) / 255 * 1.25
    # házak, amiknek a fala a fák között van: apró ablakpontok a piros tetők alatt
    n, lab, st, ce = cv2.connectedComponentsWithStats(roof.astype(np.uint8))
    pts = np.zeros((h, w), np.float32)
    for i in range(1, n):
        x, y, ww, hh, ar = st[i]
        if ar < 14: continue
        for k in range(1 + int(ww / 9)):
            px = x + rs.randint(0, max(1, ww)); py = y + hh + rs.randint(1, 5)
            if py < h and px < w and a[py, px] > .9: pts[py, px] += rs.uniform(.6, 1.3)
    # parti sétány lámpái
    x = rs.randint(4, 16)
    while x < w - 4:
        col = np.where(a[:, x] > .9)[0]
        if len(col):
            yb = col[-1]; hgt = rs.randint(5, 11)
            if yb > base - 26 and yb - hgt > 0 and a[yb - hgt, x] > .5: pts[yb - hgt, x] += rs.uniform(1.0, 1.7)
        x += rs.randint(13, 34)
    core = cv2.GaussianBlur(pts, (0, 0), .75) * 3.6; halo = cv2.GaussianBlur(pts, (0, 0), 4.2) * 20
    L += core[..., None] * np.array([150, 215, 255], np.float32) / 255 + (halo * a)[..., None] * warm * .42
    return np.clip(L * a[..., None] * 255, 0, 255).astype(np.uint8)

ADAT = {}
for f in sorted(glob.glob(os.path.join(IN, "rg_part_*.png"))):
    nn = os.path.basename(f)[8:10]; im = cv2.imread(f, cv2.IMREAD_COLOR); c, a = kulcs(im); h, w = a.shape
    a[-6:, :] = 0; a[:, :1] = a[:, 1:2]; a[:, -1:] = a[:, -2:-1]
    # apró, különálló pöttyök törlése (kivéve a nagyokat)
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > .25).astype(np.uint8), connectivity=8); big = max(range(1, n), key=lambda i: st[i][4]); keep = np.zeros(n, bool)
    for i in range(1, n): keep[i] = st[i][4] > 60 and st[i][1] + st[i][3] > st[big][1] - 60
    a *= keep[lab] | (a <= .25) * 0
    rows = np.where((a > .5).sum(1) > w * .02)[0]; low = [np.where(a[:, x] > .5)[0][-1] for x in range(0, w, 4) if (a[:, x] > .5).any()]; base = int(np.percentile(low, 80)); bot = min(h, int(np.percentile(low, 99)) + 2); top = max(0, np.where((a > .3).any(1))[0][0] - 3)
    # a vízvonal alatti rész lassú elhalványítása helyett éles alsó él; a két szél lágyan elfogy (mögötte a távoli part folytatódik)
    e = np.minimum(np.arange(w), np.arange(w)[::-1]) / 78.; e = np.clip(e, 0, 1); e = e * e * (3 - 2 * e); nz = cv2.GaussianBlur(np.random.RandomState(int(nn)).rand(h, w).astype(np.float32), (0, 0), 2.2); nz = (nz - nz.min()) / (nz.max() - nz.min()); aa = a * np.clip(e[None, :] * 1.7 - nz * .7, 0, 1)
    L = fenyek(c, a, int(nn) * 7, base) if nn != "xx" else None
    cr = slice(top, bot); rgba = np.dstack([np.clip(c, 0, 255), aa * 255]).astype(np.uint8)[cr]
    # a teljesen átlátszó részek színe a legközelebbi parté (különben bíbor szegély látszana kicsinyítéskor)
    rgb = rgba[..., :3]; mk = (rgba[..., 3] < 8).astype(np.uint8); d, lb = cv2.distanceTransformWithLabels(mk, cv2.DIST_L2, 3, labelType=cv2.DIST_LABEL_PIXEL); idx = np.zeros(lb.max() + 1, np.int64); fl = np.where(mk.ravel() == 0)[0]; idx[lb.ravel()[fl]] = fl; near = idx[lb]; rgb2 = rgb.reshape(-1, 3)[near.ravel()].reshape(rgb.shape); sel = (mk == 1) & (d < 14); rgb[sel] = rgb2[sel]; rgb[(mk == 1) & (d >= 14)] = (60, 80, 60)
    cv2.imwrite(os.path.join(OUT, "p%s.webp" % nn), rgba, [cv2.IMWRITE_WEBP_QUALITY, 84]); Lc = (L.astype(np.float32) * np.clip(e, 0, 1)[None, :, None]).astype(np.uint8)[cr]; cv2.imwrite(os.path.join(OUT, "p%s_e.webp" % nn), Lc, [cv2.IMWRITE_WEBP_QUALITY, 80])
    ADAT[nn] = {"w": int(w), "h": int(bot - top), "b": int(base - top)}
    print(nn, "méret", w, bot - top, "vízvonal", base - top, os.path.getsize(os.path.join(OUT, "p%s.webp" % nn)) // 1024, "+", os.path.getsize(os.path.join(OUT, "p%s_e.webp" % nn)) // 1024, "KB")
json.dump(ADAT, open(os.path.join(OUT, "partok.json"), "w"))
