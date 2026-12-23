#!/usr/bin/env python3
"""Állomásképek a valódi 360°-os fotókból + arany gomb VR-szemüveggel + iránytű. python3 -I kepek.py <weboldal> <gombok.png> <latvanyterv.png> <hatter.png>"""
import sys, numpy as np, cv2
W, G, L = sys.argv[1:4]; O = W + "/uj/img/nezz/"; web = [cv2.IMWRITE_WEBP_QUALITY, 86]
for k, u, p, fov in (("kapu", .385, 14, 95), ("korvett-nappali", .71, -8, 95), ("kert", .30, -6, 85), ("steg", .43, -4, 80)):
    e = cv2.imread(f"{W}/virtualis-seta/img/{k}.jpg"); H, B = e.shape[:2]; n = 300; f = .5 / np.tan(np.radians(fov / 2))
    y, x = np.mgrid[0:n, 0:n]; x = (x + .5) / n - .5; y = .5 - (y + .5) / n; a = np.radians(p); d = np.sqrt(x * x + y * y + f * f)
    Y = (y * np.cos(a) + f * np.sin(a)) / d; Z = f * np.cos(a) - y * np.sin(a); lon = u + np.arctan2(x, Z) / 2 / np.pi; lat = np.arcsin(Y)
    cv2.imwrite(O + k + ".webp", cv2.remap(e, ((lon % 1) * B).astype("float32"), ((.5 - lat / np.pi) * H).astype("float32"), cv2.INTER_AREA if 0 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_WRAP), web)
g = cv2.imread(G, cv2.IMREAD_UNCHANGED).astype("float32"); g[..., 3] = np.clip(g[..., 3] / g[..., 3].max() * 255, 0, 255)
ar = cv2.resize(g[19:270, 117:1417], (1300, 240), interpolation=cv2.INTER_AREA); bal = ar[:, 1170:1300][:, ::-1]; koz = cv2.resize(ar[:, 500:1170], (80, 240), interpolation=cv2.INTER_AREA)
b = np.concatenate([bal, bal[:, -1:] * (1 - np.linspace(0, 1, 266)[None, :, None]) + koz[:, :1] * np.linspace(0, 1, 266)[None, :, None], koz, ar[:, 1170:1300]], 1)
k = cv2.resize(g[286:517, 117:1415], (1300, 240), interpolation=cv2.INTER_AREA)[:, :396]; hsv = cv2.cvtColor(k[..., :3] / 255, cv2.COLOR_BGR2HSV); m = ((hsv[..., 0] > 200) & (hsv[..., 0] < 250) & (hsv[..., 1] > .35)).astype("uint8")
n, lab, st, _ = cv2.connectedComponentsWithStats(m, connectivity=4); hat = np.zeros_like(m)
for c in range(1, n):
    if st[c, 4] > 900 and not (st[c, 0] > 150 and st[c, 0] + st[c, 2] < 345): hat[lab == c] = 1
ik = 1 - hat; ik[:14] = 0; ik[228:] = 0; ik[:, :52] = 0; ik = cv2.morphologyEx(ik, cv2.MORPH_OPEN, np.ones((3, 3), "uint8")); n, lab, st, _ = cv2.connectedComponentsWithStats(ik, connectivity=8); c = 1 + st[1:, 4].argmax(); ik = cv2.GaussianBlur((lab == c).astype("float32"), (0, 0), .9)[..., None]
b[:, :396, :3] = b[:, :396, :3] * (1 - ik) + k[..., :3] * ik; b[b[..., 3] < 16] = 0
cv2.imwrite(O + "belep.webp", cv2.resize(b, (404, 160), interpolation=cv2.INTER_AREA).clip(0, 255).astype("uint8"), web)
t = cv2.imread(L)[0:204, 12:216]; r = np.hypot(*np.mgrid[-102:102, -102:102]); al = np.clip(86 - r, 0, 1) * 255; cv2.imwrite(O + "iranytu.webp", np.dstack([t, al]).astype("uint8"), web)
h = cv2.imread(sys.argv[4]).astype("float32")
def ment(n, r, a=None, q=84):
    r = r if a is None else np.dstack([r, np.broadcast_to(a[:, None] * 255, r.shape[:2])]); cv2.imwrite(O + n + ".webp", r.clip(0, 255).astype("uint8"), [cv2.IMWRITE_WEBP_QUALITY, q])
ment("fej", h[:330], np.clip((330 - np.arange(330)) / 28, 0, 1)); ment("lab", h[820:], np.clip(np.arange(204) / 40, 0, 1)); ment("papir", h[340:800]); ment("fej-mobil", h[0:236, 830:1536])
for n, f, (x, y, m) in (("sup", "szolg-sup-naplemente-xl", (.31, .43, .46)), ("biciklik", "kerekpar0", (.33, .02, .98))):   # valódi fotók kivágása (bal, felső, oldalhossz a magassághoz)
    e = cv2.imread(f"{W}/uj/img/szolg/{f}.jpg"); H, B = e.shape[:2]; X, Y, M = int(x * B), int(y * H), int(m * H); cv2.imwrite(O + n + ".webp", cv2.resize(e[Y:Y + M, X:X + M], (300, 300), interpolation=cv2.INTER_AREA), web)
