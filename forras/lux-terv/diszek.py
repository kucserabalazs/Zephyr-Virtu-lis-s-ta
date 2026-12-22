#!/usr/bin/env python3
"""ChatGPT-vel készült aranydíszek kivágása: python3 -I diszek.py <forrásmappa> <kimenet>"""
import sys, numpy as np
from PIL import Image, ImageDraw
S, O = sys.argv[1:3]
nyit = lambda f: np.array(Image.open(f"{S}/{f}.png").convert("RGBA")).astype(float)
def ment(a, n, w=None, h=None, q=88):
    a = a.copy(); a[a[..., 3] < 14] = 0; i = Image.fromarray(a.clip(0, 255).astype("uint8"))
    if w: i = i.resize((w, h or round(i.height * w / i.width)), Image.LANCZOS)
    i.save(f"{O}/{n}.webp", quality=q, alpha_quality=92, method=6); print(n, i.size)
def csempe(s, p0, ter, F=18):
    # s[hossz, vastagság, 4] – egész számú kötélcsavarás, a végén átúsztatva
    P = min(ter, key=lambda P: np.abs(s[p0:p0 + 60] - s[p0 + P:p0 + P + 60]).mean() if p0 + P + 60 <= len(s) else 1e9)
    t = s[p0:p0 + P].copy(); w = np.linspace(0, 1, F)[:, None, None]; e = s[p0 + P:p0 + P + F]
    t[:F] = e * (1 - w) + t[:F] * w   # az eleje a vége folytatásából indul: ismétlődve nincs varrat
    return t
def kilenc(k, cx, cy, tx, ty, n, sc=1):
    H, W = k.shape[:2]; tr = lambda a: a.transpose(1, 0, 2)
    f = tr(csempe(tr(k[:cy]), cx, tx)); Pw = f.shape[1]; l = tr(csempe(tr(k[H - cy:]), cx, [Pw])); b = csempe(k[:, :cx], cy, ty); Ph = b.shape[0]; j = csempe(k[:, W - cx:], cy, [Ph])
    z = np.zeros((2 * cy + Ph, 2 * cx + Pw, 4)); X, Y = cx + Pw, cy + Ph
    z[:cy, :cx], z[:cy, X:], z[Y:, :cx], z[Y:, X:] = k[:cy, :cx], k[:cy, W - cx:], k[H - cy:, :cx], k[H - cy:, W - cx:]
    z[:cy, cx:X], z[Y:, cx:X], z[cy:Y, :cx], z[cy:Y, X:] = f, l, b, j
    print("  csempe", Pw, Ph); ment(z, n, round(z.shape[1] * sc), round(z.shape[0] * sc)); print("  szelet: %g %g" % (cy * sc, cx * sc))
K = nyit("keret"); kilenc(K, 292, 230, range(180, 330), range(180, 330), "keret-nagy")
g = nyit("gyuru")
# kis képkeret: a tiszta jobb oldal tükrözve
kk = g[44:573, 1187:1521]; kk = np.concatenate([kk[:, ::-1], kk], 1); kilenc(kk, 168, 180, range(120, 300), range(100, 165), "keret-kis")
# 360°-os gyűrű
cx, cy = 449, 475; yy, xx = np.mgrid[0:1024, 0:1536]; r = np.hypot(xx - cx, yy - cy); ok = (r <= 433) | ((abs(xx - cx) < 26) & (r <= 456)) | ((abs(yy - cy) < 9) & (r <= 430))
ok &= ~((xx > cx + 360) & (r > 419) & (abs(yy - cy) >= 9)); gy = g.copy(); gy[~ok] = 0; gy = np.pad(gy, ((0, 0), (12, 0), (0, 0)))[cy - 456:cy + 456 if cy + 456 <= 1024 else 1024, cx + 12 - 456:cx + 12 + 456]; ment(gy, "gyuru", 520, 520)
for n, (x0, x1) in dict(bal=(829, 1152), jobb=(1166, 1490)).items():
    q = g[628:956, x0:x1].copy(); Y2, X2 = np.mgrid[0:q.shape[0], 0:q.shape[1]]; q[np.hypot((X2 - q.shape[1] / 2) / (q.shape[1] / 2), (Y2 - q.shape[0] / 2) / (q.shape[0] / 2)) > 1.02] = 0; ment(q, "nyil-" + n, 128, 130)
# ikonérmék
e = nyit("ermek"); X = [(9, 498), (521, 1010), (1033, 1522)]; Y = [(14, 502), (526, 1014)]
for n, (c, s) in dict(agy=(0, 0), kanape=(1, 0), terasz=(2, 0), klima=(1, 1), parkolo=(2, 1)).items(): ment(e[Y[s][0]:Y[s][1], X[c][0]:X[c][1]], "erem-" + n, 200, 200)
# táblák: a két díszes vég + rövidített középső rész
t = nyit("tablak")
def tabla(b, L, ter, n, H):
    k = t[b[1]:b[3], b[0]:b[2]]; W = k.shape[1]; tr = k.transpose(1, 0, 2); m = csempe(tr, L, ter).transpose(1, 0, 2); z = np.concatenate([k[:, :L], m, k[:, W - L:]], 1); return z
nev = tabla((40, 80, 1496, 299), 228, range(380, 520), "", 0); ment(nev, "tabla-nev", round(nev.shape[1] * .75))
ar = tabla((40, 323, 1496, 542), 228, range(380, 520), "", 0)
rgb = ar[..., :3] / 255; mx, mn = rgb.max(2), rgb.min(2); d = mx - mn + 1e-6; hu = np.where(mx == rgb[..., 0], (rgb[..., 1] - rgb[..., 2]) / d * 60, 90); w = (np.clip((14 - abs(hu)) / 6, 0, 1) * np.clip((d / (mx + 1e-6) - .5) / .2, 0, 1) * np.clip((.72 - mx) / .1, 0, 1))[..., None]
for n, h in dict(korvett="", dingi="#0a6a48", fregatt="#1557b4", kaloz="#5f2a9c", schooner="#0b7480", kadett="#a4540c").items():
    a = ar.copy()
    if h: c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]); a[..., :3] = a[..., :3] * (1 - w) + np.clip(c * (mx[..., None] / .42), 0, 255) * w
    ment(a, "tabla-ar-" + n, round(a.shape[1] * .75))
go = tabla((42, 562, 1491, 777), 228, range(300, 420), "", 0); ment(go, "tabla-gomb", round(go.shape[1] * .75))
kg = tabla((66, 799, 753, 963), 100, range(180, 260), "", 0); ment(kg, "tabla-kek", round(kg.shape[1] * .75))
v = nyit("elvalaszto"); ment(v[258:748], "elvalaszto", 1536)
# ismétlődő aranykötél az elválasztó két széléből
ko = v[430:580, 0:130].copy(); al = ko[..., 3].max(1) > 40; y0, y1 = np.where(al)[0][[0, -1]]; ko = ko[y0:y1 + 1]
kt = csempe(ko.transpose(1, 0, 2), 4, range(18, 90), 8).transpose(1, 0, 2); kt = np.concatenate([kt] * 6, 1); ment(kt, "kotel"); print("  kötél", y0 + 430 - 258, y1 + 430 - 258)
# zománc: varrat nélküli, finom szemcse
rs = np.random.default_rng(7); f = np.fft.fft2(rs.normal(size=(320, 320))); q = np.hypot(*np.meshgrid(np.fft.fftfreq(320), np.fft.fftfreq(320))); n = np.fft.ifft2(f * (np.exp(-(q / .16) ** 2) + 5 * np.exp(-(q / .02) ** 2))).real; n /= n.std()
z = np.zeros((320, 320, 4)); z[..., :3] = np.where(n > 0, 255, 0)[..., None]; z[..., 3] = np.clip(abs(n) * 6, 0, 30); Image.fromarray(z.astype("uint8")).save(f"{O}/zomanc.webp", quality=60, alpha_quality=60, method=6)
