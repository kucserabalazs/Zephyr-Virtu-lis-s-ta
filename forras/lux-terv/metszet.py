# a fekete alapú arany metszetekből átlátszó kép: a fényerő lesz az átlátszóság (maszknak és képnek is jó)
import sys, numpy as np
from PIL import Image
S, O = sys.argv[1:3]
def alfa(im, also=.07, felso=.72):
    a = np.asarray(im.convert("RGB")).astype(float) / 255; l = a.max(2); return np.clip((l - also) / (felso - also), 0, 1)
i = Image.open(S + "/metszet-2.png"); A = alfa(i); H, W = A.shape; print(W, H)
def futam(v, kusz, hez):
    o = []; s = None; u = None
    for k, x in enumerate(v):
        if x > kusz:
            if s is None: s = k
            u = k
        elif s is not None and k - u > hez: o.append((s, u)); s = None
    if s is not None: o.append((s, u))
    return o
sorok = [r for r in futam((A > .3).sum(1), 2, 14) if r[1] - r[0] > 150]; print("sorok", sorok)
nev = [["korvett", "dingi", "fregatt"], ["kaloz", "schooner", "kadett"]]
for r, (y0, y1) in enumerate(sorok):
    osz = [c for c in futam((A[y0:y1] > .3).sum(0), 1, 10) if c[1] - c[0] > 120]; print("oszlopok", osz)
    for n, (x0, x1) in zip(nev[r], osz):
        b = A[max(0, y0 - 6):y1 + 7, max(0, x0 - 6):x1 + 7]; ys = np.where((b > .3).sum(1) > 0)[0]; b = b[max(0, ys[0] - 4):ys[-1] + 5]
        z = np.zeros(b.shape + (4,), "uint8"); z[..., :3] = (201, 162, 90); z[..., 3] = (b * 255).astype("uint8"); Image.fromarray(z).save(f"{O}/hajo-{n}.webp", quality=90, alpha_quality=92); print(n, b.shape)
p = Image.open(S + "/metszet-1.png"); a = alfa(p, .06, .8); c = np.asarray(p.convert("RGB")); ys = np.where((a > .25).sum(1) > 3)[0]; print("panoráma", p.size, ys[0], ys[-1])
y0 = max(0, ys[0] - 12); z = np.dstack([np.full(a.shape, 230, "uint8"), np.full(a.shape, 205, "uint8"), np.full(a.shape, 152, "uint8"), (a * 255).astype("uint8")])[y0:]
Image.fromarray(z).save(O + "/panorama.webp", quality=88, alpha_quality=90)
