#!/usr/bin/env python3
"""2026-12-23 (Balázs): a harsány zöld és kék visszafogása. python3 -I szinek.py <gomb mappa> <lap-hatter.png> <lap.webp>"""
import sys, numpy as np, cv2
from PIL import Image
G, S, O = sys.argv[1:4]
for n, h0, h1, cel, med in (("kepek", 95, 170, (62, 108, 128), None), ("seta", 200, 250, (24, 66, 120), None)):
    i = np.array(Image.open(f"{G}/{n}.webp").convert("RGBA")); hsv = cv2.cvtColor(i[..., :3].astype("float32") / 255, cv2.COLOR_RGB2HSV)
    m = ((hsv[..., 0] > h0) & (hsv[..., 0] < h1) & (hsv[..., 1] > .35) & (i[..., 3] > 0)).astype("uint8")
    k, lab, st, _ = cv2.connectedComponentsWithStats(m, connectivity=4); jo = np.zeros_like(m)
    for c in range(1, k):
        if st[c, 4] > 900 and not (st[c, 0] > 60 and st[c, 0] + st[c, 2] < 250): jo[lab == c] = 1
    jo = cv2.morphologyEx(jo, cv2.MORPH_CLOSE, np.ones((3, 3), "uint8")); f = cv2.GaussianBlur(jo.astype("float32"), (0, 0), .8)[..., None]
    v = hsv[..., 2]; v = v / np.median(v[jo > 0]); fe = np.clip((v - 1.25) / 1.6, 0, 1)[..., None]; uj = np.clip(np.array(cel) * np.clip(v, .55, 1.35)[..., None], 0, 255) * (1 - fe) + 235 * fe
    i[..., :3] = (i[..., :3] * (1 - f) + uj * f).clip(0, 255); Image.fromarray(i).save(f"{G}/{n}.webp", quality=92, alpha_quality=95, method=6)
a = np.array(Image.open(S).convert("RGB")).astype("float32"); H = a.shape[0]; y = np.linspace(0, 1, H)[:, None, None]
w = np.clip((y - .5) / .16, 0, 1); g = a @ np.array([.3, .59, .11], "float32"); g = g[..., None]
halv = (a * .38 + g * .62) * np.array([.985, 1.0, 1.02], "float32"); halv = halv * .52 + np.array([243, 236, 220], "float32") * .48   # fakóbb, a papír színéhez közelítve
Image.fromarray((a * (1 - w) + halv * w).clip(0, 255).astype("uint8")).save(O, quality=84, method=6)
