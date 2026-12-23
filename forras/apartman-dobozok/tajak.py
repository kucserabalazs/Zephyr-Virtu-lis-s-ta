#!/usr/bin/env python3
"""Apartmanonkénti tájképek, hullámok és papír a ChatGPT-festményekből + mosógép-érme. python3 -I tajak.py <tajak mappa> <alap hatter.png> <weboldal/uj/img>"""
import sys, os, cv2, numpy as np
B, A, O = sys.argv[1:4]; D = O + "/tajak/"; os.makedirs(D, exist_ok=True)
def ment(n, r, q=84): cv2.imwrite(n, r.clip(0, 255).astype("uint8"), [cv2.IMWRITE_WEBP_QUALITY, q])
def vonal(i):   # oszloponként az első krémszínű sor az arany hullám alatt
    kr = (i[..., 0] > 185) & (i[..., 1] > 205) & (i[..., 2] > 228); s = np.zeros(1536)
    c = np.cumsum(kr[:372].astype(int), 0)
    for x in range(1536):
        ok = np.nonzero((c[214 + 14:372, x] - c[214:372 - 14, x]) >= 13)[0]; s[x] = 214 + ok[0] + 1 if len(ok) else np.nan
    ix = np.arange(1536); j = ~np.isnan(s); s = np.interp(ix, ix[j], s[j]); return cv2.GaussianBlur(cv2.medianBlur(s.astype("float32")[None], 5), (31, 1), 6)[0]
for k, f in dict(korvett="korvett-siofok", dingi="dingi-badacsony", fregatt="fregatt-tihany", kaloz="kaloz-szigliget", schooner="schooner-boglar", kadett="kadett-zamardi").items():
    i = cv2.resize(cv2.imread(f"{B}/{f}.png"), (1536, 1024), interpolation=cv2.INTER_AREA); s = vonal(i); y, x = np.mgrid[0:330, 0:1536]; v = (s - 15)[None]
    t = cv2.remap(i, x.astype("float32"), np.where(y > v, 2 * v - y, y).astype("float32"), cv2.INTER_LINEAR)
    a = np.clip((308 - np.arange(330)) / 2, 0, 1)[:, None] * 255 * np.ones((1, 916)); ment(D + f"taj-{k}.webp", np.dstack([t[:, 620:], a]), 88)
    ment(D + f"mob-{k}.webp", t[0:236, 830:1536], 86); ment(D + f"sot-{k}.webp", i[0:212, 0:600], 70)
    ment(D + f"hul-{k}.webp", np.dstack([i[820:], np.clip(np.arange(204) / 40, 0, 1)[:, None] * 255 * np.ones((1, 1536))]), 82); ment(D + f"pap-{k}.webp", cv2.resize(i[345:800], (1100, 326), interpolation=cv2.INTER_AREA), 70)
    h = lambda c: "#%02x%02x%02x" % tuple(int(q) for q in c[::-1]); print(k, "fej", h(i[20:200, 20:560].mean((0, 1))), "lab", h(np.median(i[985:1010, 30:1500], (0, 1))), "vonal", s.min(), s.max())
i = cv2.resize(cv2.imread(A), (1536, 1024)); s = vonal(cv2.resize(cv2.imread(B + "/dingi-badacsony.png"), (1536, 1024), interpolation=cv2.INTER_AREA)); u = i[:330].astype(int); y = np.arange(330)[:, None]
arany = (u[..., 2] > u[..., 0] + 60) & (u[..., 2] > 170) & (y > s[None] - 17); f = np.where(arany.any(0), arany.argmax(0), np.nan); j = ~np.isnan(f); f = np.interp(np.arange(1536), np.nonzero(j)[0], f[j])
import statistics
f = np.array([statistics.median(f[max(0, x - 45):x + 46]) for x in range(1536)]); f = cv2.GaussianBlur(np.pad(f, 60, mode="reflect", reflect_type="odd")[None].astype("float32"), (0, 0), 14)[0][60:-60]; print("arany él", f[::200])
a = np.clip(y - f[None] - .3, 0, 1) * np.clip((330 - y) / 20, 0, 1); ment(D + "hullam.webp", np.dstack([i[:330], a * 255]), 92)
m = cv2.imread(B + "/erem-mosogep.png"); n = min(m.shape[:2]); g = (cv2.cvtColor(m, cv2.COLOR_BGR2HSV)[..., 1] > 90).astype("uint8"); ys, xs = np.nonzero(cv2.morphologyEx(g, cv2.MORPH_OPEN, np.ones((5, 5), "uint8"))); cx, cy, R = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2, (xs.max() - xs.min() + ys.max() - ys.min()) / 4; print("érme", cx, cy, R, m.shape)
Y, X = np.mgrid[0:n, 0:n]; al = np.clip(R - 3 - np.hypot(X - cx, Y - cy), 0, 1) * 255; r = int(R); k = np.dstack([m, al])[int(cy) - r:int(cy) + r, int(cx) - r:int(cx) + r]; ment(O + "/kartya/erem-mosogep.webp", cv2.resize(k, (132, 132), interpolation=cv2.INTER_AREA), 90)
