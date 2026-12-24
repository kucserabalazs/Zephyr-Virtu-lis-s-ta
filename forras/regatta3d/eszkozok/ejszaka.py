#!/usr/bin/env python3
"""Regatta 3D – az éjszakai part-képek (rg_ej_NN.png) igazítása a nappali kivágáshoz: nNN.webp (átlátszóság nélkül, azt a nappali kép adja).
Használat: python3 -I ejszaka.py <éjszakai képek mappája> <a pNN.webp és partok.json mappája>"""
import sys, os, json, glob
import numpy as np, cv2
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "partok.py"), encoding="utf-8").read(); exec(src[src.index("def kulcs"):src.index("def fenyek")])
IN, OUT = sys.argv[1], sys.argv[2]; J = json.load(open(os.path.join(OUT, "partok.json")))
for f in sorted(glob.glob(os.path.join(IN, "rg_ej_*.png"))):
    nn = os.path.basename(f)[6:8]; h = J[nn]["h"]; im = cv2.imread(f); 
    if im.shape[1] != 1672 or im.shape[0] != 941: im = cv2.resize(im, (1672, 941), interpolation=cv2.INTER_AREA)
    day = cv2.imread(os.path.join(OUT, "p%s.webp" % nn), cv2.IMREAD_UNCHANGED); c, a = kulcs(im)
    # függőleges–vízszintes finomigazítás a körvonal alapján
    dm = np.zeros((941, 1672), np.float32); dm[560 - h:560] = day[..., 3].astype(np.float32) / 255; best = (-1, 0, 0)
    for dy in range(-4, 5):
        for dx in range(-3, 4):
            s = np.roll(np.roll(a, dy, 0), dx, 1)[:, 90:-90]; d = dm[:, 90:-90]; q = float((np.minimum(s, d)).sum() / np.maximum(s, d).sum())
            if q > best[0]: best = (q, dy, dx)
    c = np.roll(np.roll(c, best[1], 0), best[2], 1)[560 - h:560]; a = np.roll(np.roll(a, best[1], 0), best[2], 1)[560 - h:560]
    mk = (a < .96).astype(np.uint8); mk = cv2.dilate(mk, np.ones((2, 2), np.uint8)); d, lb = cv2.distanceTransformWithLabels(mk, cv2.DIST_L2, 3, labelType=cv2.DIST_LABEL_PIXEL); idx = np.zeros(lb.max() + 1, np.int64); fl = np.where(mk.ravel() == 0)[0]; idx[lb.ravel()[fl]] = fl; r = c.reshape(-1, 3)[idx[lb].ravel()].reshape(c.shape); out = np.where((mk == 1)[..., None], r, c); far = np.clip((d - 8) / 10, 0, 1)[..., None]; out = out * (1 - far) + np.array([24, 18, 12]) * far
    cv2.imwrite(os.path.join(OUT, "n%s.webp" % nn), np.clip(out, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82]); print(nn, "átfedés %.3f" % best[0], "eltolás", best[1:], os.path.getsize(os.path.join(OUT, "n%s.webp" % nn)) // 1024, "KB")
