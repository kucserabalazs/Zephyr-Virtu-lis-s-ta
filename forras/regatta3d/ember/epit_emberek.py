"""A játék emberalakjai: vitorlázók (férfi, nő), hat arc, kapitány, közönség → nyers adatok, majd egyszerusit.mjs tömöríti"""
import sys, os, json, subprocess, numpy as np, cv2
from PIL import Image
from resz import *; from fest import terkep, tagit, darabok, ss, sav; import sapka as sp
D = os.path.dirname(os.path.abspath(__file__)); TMP = os.environ.get('EMBER_TMP', '/tmp/ember'); KI = os.path.join(D, '../../../weboldal/stegjatekok/img/regatta3d/ember'); os.makedirs(TMP, exist_ok=True); os.makedirs(KI, exist_ok=True)
VM, VF = cel_vaz('male'), cel_vaz('female'); E = 'expression/units/caucasian/'
SZ = lambda s: {E + 'eye-left-slit': s, E + 'eye-right-slit': s}
# barátságos tekintet: ívelt, nyugodt szemöldök (a belső végük nem húzódik le), kissé nagyobb szem
DERUS = lambda iv, szem, fel=0.: {'eyebrows/eyebrows-angle-up': iv, 'eyes/l-eye-scale-incr': szem, 'eyes/r-eye-scale-incr': szem, E + 'eyebrows-left-up': fel, E + 'eyebrows-right-up': fel}
MOS = {E + 'mouth-corner-puller': .78, **SZ(.10), **{f'cheek/{o}-cheek-{k}': v for o in 'lr' for k, v in (('trans-up', .35), ('volume-incr', .20))}}
ARC = [{E + 'mouth-corner-puller': .12, E + 'mouth-part-later': .28, E + 'mouth-upward-retraction': .04, **SZ(.16)}, {E + 'mouth-open': .80, E + 'mouth-corner-puller': .10, E + 'eyebrows-left-up': .4, E + 'eyebrows-right-up': .4}, {E + 'eye-left-closure': 1., E + 'eye-right-closure': 1., **SZ(-.26)}]
KEZ = [8, 12]; FEJ = [3, 4]
class Nyers:
    """egy kimeneti csomag: részek + képek"""
    def __init__(s, nev): s.nev = nev; s.b = []; s.n = 0; s.H = dict(p={}, img={}, sk={})
    def _a(s, a, t='<f4'): q = np.ascontiguousarray(a).astype(t).tobytes(); o = s.n; s.b.append(q); s.n += len(q); return [o, len(q) // 4]
    def resz(s, nev, L, flags=(), lock=None):
        r = ossze(L if isinstance(L, list) else [L])
        i, w = negy(r['w']); s.H['p'][nev] = dict(v=s._a(r['v']), n=s._a(r['n']), uv=s._a(r['uv']), k=s._a(r['k']), si=s._a(i), sw=s._a(w), ix=s._a(r['ix'], '<u4'), m=[[s._a(a), s._a(b)] for a, b in r['m']], sub=[[int(a), int(n), [int(x) for x in t], q] for a, n, t, q in r['sub']], flags=list(flags))
        if lock is not None: s.H['p'][nev]['lock'] = s._a(lock)
    def kep(s, nev, im, q=84):
        f = f'{TMP}/{s.nev}_{nev}.webp'; Image.fromarray(im).save(f, quality=q, method=6, alpha_quality=92, exact=True); s.H['img'][nev] = [f, 'image/webp']
    def ki(s):
        open(f'{TMP}/{s.nev}.bin', 'wb').write(b''.join(s.b)); json.dump(s.H, open(f'{TMP}/{s.nev}.json', 'w')); subprocess.run(['node', f'{D}/egyszerusit.mjs', f'{TMP}/{s.nev}', f'{KI}/{s.nev}.bin'], check=True)
def vaz(v, T): return dict(J=np.round(v[0], 5).tolist(), L={k: round(float(x), 5) for k, x in v[1].items()}, kez=T.kez)
# ---------- fej + kéz: bőrlap ----------
def borlap(bor, szem, borosta=0.):
    S = u8(bor); L = Lap(1024, 1536, hatter=tuple(int(x) for x in np.median(S[300:600, 700:900].reshape(-1, 3), 0))); f = {}; f['arc'] = L.tesz(S, (1300, 365, 736, 1385), (0, 0, 736, 1385)); f['nyak'] = L.tesz(S, (530, 10, 490, 240), (742, 1130, 282, 138)); f['szaj'] = L.tesz(S, (1540, 1755, 365, 262), (742, 1274, 150, 106)); f['godor'] = L.tesz(S, (8, 736, 312, 204), (896, 1274, 126, 84)); f['kez'] = L.tesz(S, (738, 1640, 836, 390), (742, 556, 266, 568), True)
    f['szem'] = L.tesz(hajkep(u8(szem, 'RGBA'))[..., :3], (0, 0, 1024, 1024), (740, 0, 284, 284)); f['fog'] = L.tesz(fogak(hajkep(u8('teeth_teeth_base.png', 'RGBA'))[..., :3]), (0, 0, 2048, 2048), (740, 286, 268, 268)); f['nyelv'] = L.tesz(u8('tongue_tongue01.jpg'), (0, 0, *u8('tongue_tongue01.jpg').shape[1::-1]), (0, 1388, 128, 128)); return L, f
def arcuv(uv, f):
    """a testbőr uv-ja a lapra: arc, nyakelő, szájüreg, szemgödör"""
    o = f['arc'](uv); x, y = uv[:, 0], uv[:, 1]; k = (y < .13) & (x < .55); o[k] = f['nyak'](uv)[k]; k = (y > .855) & (x > .70); o[k] = f['szaj'](uv)[k]; k = (x < .17); o[k] = f['godor'](uv)[k]; return o
def fej(nev, w, vz, ruhak, bor, szem, haj, hajszin, szemold, sapkas=True, hajlod=(9000, 2600), utan=None):
    a = Alak({**w, **MOS}, ARC, vz)
    for r in ruhak: a.ratet(r)
    L, f = borlap(bor, szem); arc = a.bor(FEJ, arc=True); arc['u0'] = arc['uv'][:, 0].copy(); arc['uv'] = arcuv(arc['uv'], f); arc['k'][:, 1] = .52; kez = a.bor(KEZ, kez=True); kez['uv'] = f['kez'](kez['uv']); kez['k'][:, 1] = .58
    sz = attetszo(a.ratet('eyes_high-poly', arc=True), szem); sz['uv'] = f['szem'](sz['uv']); sz['k'][:, 1] = .10; sz['k'][:, 2] = 1; fg = a.ratet('teeth_teeth_base', arc=True); fg['uv'] = f['fog'](fg['uv']); fg['k'][:, 1] = .3; ny = a.ratet('tongue_tongue01', arc=True); ny['uv'] = f['nyelv'](ny['uv']); ny['k'][:, 1] = .35
    N = Nyers('fej_' + nev); N.H['sk'] = vaz(vz, a.T); hv = a.ratet(haj); N.resz('fej', [lod(arc, 6200, 2200, .004), lod(sz, 640, 200, .01), lod(fg, 2400, 260, .01), lod(ny, 160, 40, .03)]); N.resz('kez', lod(kez, 4400, 1300, .004))
    # haj, szemöldök, szempilla: átlátszó lap
    H = Lap(1024, 768, True); hi = szinez(u8(haj + '.png', 'RGBA'), hajszin); fh = H.tesz(hajkep(hi), (0, 0, 2048, 2048), (0, 0, 768, 768)); s0 = szinez(u8(szemold + '.png', 'RGBA'), [min(1, c * (1.9 if max(hajszin) < .35 else .86) + .02) for c in hajszin]); fs = H.tesz(hajkep(s0), (0, 0, 512, 512), (768, 0, 256, 256)); fp = H.tesz(hajkep(u8('eyelashes_eyelashes01.png', 'RGBA')), (0, 0, 512, 512), (768, 256, 256, 256))
    hu0 = hv['uv'].copy(); hv['k'][:, 1] = .62; so = a.ratet(szemold, arc=True); so['uv'] = fs(so['uv']); sp_ = a.ratet('eyelashes_eyelashes01', arc=True); sp_['uv'] = fp(sp_['uv'])
    hajszel(L.im, arc, hv, hi, hajszin, .872 if nev[0] == 'm' else .828); hv['uv'] = fh(hv['uv']); N.kep('bor', utan(L.im, arc) if utan else L.im, 86); so['k'][:, 3] = sp_['k'][:, 3] = 1
    # sapka a fej alakjára, alatta lesimuló haj (4. alakváltozat)
    b = a.bor(FEJ, mind=True); FE = sp.Fej(b['v'], b['ix'], vz[0][4][1] + .055, vz[0][4][2] + .012); y0 = b['v'][:, 1].max(); yf, yb = y0 - .078, y0 - .118; z = np.zeros_like(hv['v']); hv['m'] = [(z, z)] * 3 + [(sp.nyomas(hv['v'], FE, yf, yb), z)]; N.resz('haj', [lod(hv, *hajlod, .01), so, sp_])
    if sapkas: S, _ = sp.sapka(FE, yf, yb, NB); N.resz('sapka', [lod(S[0], 2000, 500, .004)] + S[1:])
    N.kep('haj', H.im, 84); N.ki(); return a, FE, y0
def hajszel(im, arc, hv, hkep, szin, also):
    """a haj széle alatt és közvetlenül mellette a fejbőr a haj színébe megy át, apró szálakkal – így nem éles vonal a hajhatár"""
    from scipy.spatial import cKDTree
    al = hkep[..., 3]; h, w = al.shape; T = hv['ix']; P = []; r = np.random.default_rng(8)
    for _ in range(9): b = r.random((len(T), 2)); b[b.sum(1) > 1] = 1 - b[b.sum(1) > 1]; q = np.c_[1 - b.sum(1), b][:, :, None]; p = (hv['v'][T] * q).sum(1); u = (hv['uv'][T] * q).sum(1); k = al[np.clip((u[:, 1] * h).astype(int), 0, h - 1), np.clip((u[:, 0] * w).astype(int), 0, w - 1)] > 110; P.append(p[k])
    tr = cKDTree(np.concatenate(P)); d = np.minimum(tr.query(arc['v'])[0] + .03 * ss(also - .02, also + .012, arc['u0']), .05); H, W = im.shape[:2]; U = arc['uv'] * [W, H]; M = np.full((H, W), .05, np.float32)
    for t in arc['ix'][d[arc['ix']].min(1) < .035]:
        a_, b_, c_ = U[t]; x0, y0 = np.floor(U[t].min(0)).astype(int); x1, y1 = np.ceil(U[t].max(0)).astype(int); D = (b_[1] - c_[1]) * (a_[0] - c_[0]) + (c_[0] - b_[0]) * (a_[1] - c_[1])
        if abs(D) < 1e-9 or x0 < 0 or y0 < 0 or x1 >= W or y1 >= H: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); u = ((b_[1] - c_[1]) * (X - c_[0]) + (c_[0] - b_[0]) * (Y - c_[1])) / D; v = ((c_[1] - a_[1]) * (X - c_[0]) + (a_[0] - c_[0]) * (Y - c_[1])) / D; z = 1 - u - v; k = (u > -.05) & (v > -.05) & (z > -.05); q = u * d[t[0]] + v * d[t[1]] + z * d[t[2]]; M[y0:y1 + 1, x0:x1 + 1][k] = q[k]
    n = cv2.GaussianBlur(r.random((H, W)).astype(np.float32), (0, 0), sigmaX=5., sigmaY=.75); n = (n - n.mean()) / n.std(); g = np.clip(1 - (M - .0055 + n * .0016) / .0075, 0, 1); g = cv2.GaussianBlur(g, (0, 0), .8)[..., None] * .86; c = np.array(szin, np.float32) * 255 * (.62 + .10 * np.clip(n, -2, 2)[..., None]); im[:] = np.clip(im * (1 - g) + c * g, 0, 255).astype(np.uint8)
def attetszo(r, kepnev):
    """a teljesen átlátszó képrészre eső lapok (pl. a szaruhártya külső héja) elhagyása"""
    al = u8(kepnev, 'RGBA')[..., 3]; h, w = al.shape; c = r['uv'][r['ix']].mean(1); k = al[np.clip((c[:, 1] * h).astype(int), 0, h - 1), np.clip((c[:, 0] * w).astype(int), 0, w - 1)] > 60; r['ix'] = r['ix'][k]; return r
def fogak(im):
    """egészséges fehér fogak: a fogak közti sötét árnyék halványabb, az íny marad"""
    a = im.astype(np.float32) / 255; iny = ss(1.10, 1.45, a[..., 0] / np.maximum(a[..., 1], .02))[..., None]; l = a.mean(2, keepdims=True); f = np.array([.97, .945, .885]) * (.62 + .38 * np.clip(l * 1.35, 0, 1)); return (np.clip(f * (1 - iny) + a * np.array([.95, .85, .85]) * iny, 0, 1) * 255).astype(np.uint8)
def vilag(im, k): return np.clip(im.astype(np.float32) * np.array(k, np.float32), 0, 255).astype(np.uint8)
def szinez(im, c):
    """haj színezése: a fényesség marad, az árnyalat a megadott (0…1, sRGB)"""
    a = im[..., :3].astype(np.float32) / 255; l = a @ np.array([.3, .55, .15], np.float32); k = im[..., 3] > 100; m = l[k].mean() + 1e-6; q = np.clip(l / m, 0, 2.6); o = np.clip(np.array(c, np.float32) * (.42 + .58 * q[..., None]) + .10 * np.clip(q[..., None] - 1.4, 0, 1), 0, 1); return np.dstack([(o * 255).astype(np.uint8), im[..., 3]])
def hajkep(im):
    """az átlátszó képpontok színe a szomszédos hajszálaké legyen (nincs sötét szegély)"""
    k = im[..., 3] > 40; q = cv2.resize(im[..., :3] * k[..., None], (256, 256), interpolation=cv2.INTER_AREA).astype(np.float32); w = cv2.resize(k.astype(np.float32), (256, 256), interpolation=cv2.INTER_AREA)
    for _ in range(5): q = cv2.blur(q, (9, 9)) + q * .001; w = cv2.blur(w, (9, 9)) + w * .001
    b = cv2.resize(q / np.maximum(w[..., None], 1e-5), im.shape[1::-1], interpolation=cv2.INTER_LINEAR); o = im.copy(); o[~k, :3] = np.clip(b[~k], 0, 255).astype(np.uint8); return o
# ---------- vitorlásruha: szürke alap, a kabát és a nadrág színe a játékban állítható (maszk: R = kabát, G = nadrág, B = fém) ----------
def simit(l, s): return l / np.maximum(cv2.GaussianBlur(l, (0, 0), s), .05)
def ruhalap(r):
    """r: a ruha részei (hely, normális, uv) – a színek a testen lévő hely szerint festve"""
    S = 1024; dye = cv2.resize(u8('outfit_male_casualsuit05_dye.jpg'), (S, S), interpolation=cv2.INTER_AREA).astype(np.float32).mean(2) / 255; P, N, K = terkep(r['v'], r['n'], r['ix'], r['ix'], np.c_[r['uv'][:, 0], 1 - r['uv'][:, 1]], np.zeros(len(r['ix']), int), S); van = K >= 0
    X, Y = np.meshgrid((np.arange(S) + .5) / S, (np.arange(S) + .5) / S); q = lambda a, b, c, d: (X * 455 > a) & (X * 455 < b) & (Y * 455 > c) & (Y * 455 < d); ing = q(262, 318, 2, 139) | q(377, 440, 115, 254) | q(2, 78, 53, 102) | q(274, 366, 252, 290); nad = (Y * 455 > 252) & (X * 455 < 270) & ~ing; kab = van & ~ing & ~nad; nad &= van; ing &= van
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x); det = simit(dye, 9.); sz = np.ones((S, S, 3), np.float32) * .5; m = np.zeros((S, S, 3), np.float32)
    # kabát: a szövet finom rajzolata + varrások; váll és ujj betétje sötét, vékony világos paszpól
    w = kab; sz[w] = (.80 * np.clip(det, .55, 1.2)[..., None] * np.ones(3))[w]; m[w, 0] = 1; ny = N[..., 1]
    kar = (ax - .211) * np.sin(np.radians(40)) - (y - 1.425) * np.cos(np.radians(40)); tav = np.hypot((ax - .211) - kar * np.sin(np.radians(40)), (y - 1.425) + kar * np.cos(np.radians(40))); ujj = (ax > .22) & (kar > .02) & (tav < .14)
    vall = ss(1.402, 1.406, y) * ss(.268, .262, ax); man = ss(.4545, .4575, kar) * ujj; sot = np.clip(np.maximum(vall, man), 0, 1)
    varr = np.clip(1 - np.abs(y - 1.396) / .0016, 0, 1) * ss(.268, .262, ax) + np.clip(1 - np.abs(kar - .447) / .0016, 0, 1) * ujj; sz = sz * (1 - .30 * (varr * kab)[..., None]); k = sot * kab; sz = sz * (1 - k[..., None]) + np.array([.150, .155, .170], np.float32) * (.75 + .25 * det[..., None]) * k[..., None]
    # ing: sötét póló
    sz[ing] = (np.array([.060, .068, .092]) * np.clip(1 + (det[..., None] - 1) * .10, .8, 1.2))[ing]
    # nadrág: egyszínű erős vászon; térdbetét sötét
    d2 = np.clip(simit(dye, 5.), .7, 1.2); sz[nad] = (.78 * d2[..., None] * np.ones(3))[nad]; m[nad, 1] = 1; lab = np.abs(ax - .100); terd = ss(.078, .072, lab) * ss(.400, .406, y) * ss(.640, .634, y) * (N[..., 2] < -.18) * nad; sz = sz * (1 - terd[..., None]) + np.array([.085, .088, .098], np.float32) * (.8 + .2 * d2[..., None]) * terd[..., None]
    sz = tagit(sz, van, 10); m = tagit(m, van, 10); return sz, m, (P, N, van, kab, nad, ing)
def cipzar(sz, m, P, kab, v0):
    """cipzár a kabát elejének nyitott széle mentén: a szélső csúcsok közelében sötét sáv, benne ezüst fogak"""
    z = P[..., 2]; el = kab & (z < -.02); I = np.argwhere(el); 
    from scipy.spatial import cKDTree
    d, j = cKDTree(v0).query(P[el]); t = np.zeros(sz.shape[:2], np.float32); t[el] = d; k = np.zeros_like(t); k[el] = ss(.0155, .0140, d) * .86; f = np.zeros_like(t); f[el] = ss(.0062, .0052, d); fog = (.5 + .5 * np.sign(np.sin(P[..., 1] * 2 * np.pi / .0052))) * f
    sz[:] = sz * (1 - k[..., None]) + np.array([.11, .112, .12], np.float32) * k[..., None]; sz[:] = sz * (1 - .7 * fog[..., None]) + .50 * .7 * fog[..., None]; m[..., 2] = np.maximum(m[..., 2], fog * .0)
def test(nev, vz, w, lap=False, haromszog=(6400, 2100)):
    a = Alak(w, None, vz); r = a.ratet('outfit_male_casualsuit05'); c = a.ratet('shoes_shoes03'); r['k'][:, 1] = .82; c['k'][:, 1] = .45; T = None
    if lap:
        sz, m, (P, N_, van, kab, nad, ing) = ruhalap(r); hat = np.abs(P[..., 0]) < .001
        # a kabát elülső nyitott széle: egyszer szereplő élek, elöl, a két első rész belső oldalán
        f = r['ix']; _, ii = np.unique(np.round(r['v'], 5), axis=0, return_inverse=True); g = ii[f]; e = np.sort(np.concatenate([g[:, [0, 1]], g[:, [1, 2]], g[:, [2, 0]]]), 1); u, n = np.unique(e, axis=0, return_counts=True); b = np.unique(u[n == 1]); first = np.zeros(ii.max() + 1, int); first[ii] = np.arange(len(ii)); vb = r['v'][first[b]]; ub = r['uv'][first[b]]; k = (vb[:, 2] < -.04) & (np.abs(vb[:, 0]) < .145) & (vb[:, 1] > .87) & (vb[:, 1] < 1.52) & (ub[:, 1] * 455 > 300) & (ub[:, 0] * 455 > 270); print('cipzár-pontok', k.sum()); pts = vb[k]
        if len(pts): from_ = pts; L = np.concatenate([from_ + (np.roll(from_, -i, 0) - from_) * 0 for i in range(1)]); cipzar(sz, m, P, kab, suru(vb, u[n == 1], b, k))
        T = Lap(1024, 1280); im = (np.clip(sz, 0, 1) * 255).astype(np.uint8); fr = T.tesz(im, (0, 0, 1024, 1024), (0, 0, 1024, 1024)); ci = u8('outfit_shoes03.jpg'); fc = T.tesz(vilag(ci, (.55, .55, .6)), (0, 0, ci.shape[1], ci.shape[0]), (0, 1024, 256, 256)); M = Lap(512, 640); M.tesz((np.clip(m, 0, 1) * 255).astype(np.uint8), (0, 0, 1024, 1024), (0, 0, 512, 512)); nm = u8('outfit_male_casualsuit05_normal.jpg'); NM = Lap(1024, 1280, hatter=(128, 128, 255)); NM.tesz(nm, (0, 0, *nm.shape[1::-1]), (0, 0, 1024, 1024)); T = (T.im, M.im, NM.im)
    r['uv'] = np.c_[r['uv'][:, 0], r['uv'][:, 1] * .8]; c['uv'] = np.c_[c['uv'][:, 0] * .25, .8 + c['uv'][:, 1] * .2]; return a, [lod(r, *haromszog, .004), lod(c, 1500, 260, .01)], T
def suru(vb, el, b, k):
    """a szélső élek mentén sűrűn mintavett pontok"""
    ix = {int(q): i for i, q in enumerate(b)}; R = []
    for p, q in el:
        i, j = ix[int(p)], ix[int(q)]
        if k[i] and k[j]: t = np.linspace(0, 1, 9)[:, None]; R.append(vb[i] * (1 - t) + vb[j] * t)
    return np.concatenate(R)
# ---------- kapitány: fehér egyenruha arany gombokkal, vállap, tányérsapka, fehér szakáll ----------
def sapkalap(S=512):
    """a tányérsapka és a vállap képe: szalag, fehér tányér, silt arany tölgylevelekkel, jelvény (koszorús horgony), arany; + fém-maszk"""
    im = np.zeros((S, S, 3), np.float32); m = np.zeros((S, S, 3), np.float32); X, Y = np.meshgrid((np.arange(S) + .5) / S, (np.arange(S) + .5) / S); im[:] = (.93, .92, .885); k = Y < .135; im[k] = (.030, .032, .042); im[k] *= (1 + .25 * np.sin(X * S * 1.9))[k][:, None]; k = (Y > .365) & (Y < .745); im[k] = (.020, .021, .026); ar = np.array([.92, .66, .24], np.float32)
    def level(cx, cy, L, a):
        x = (X - cx) * np.cos(a) + (Y - cy) * np.sin(a); y = -(X - cx) * np.sin(a) + (Y - cy) * np.cos(a); t = x / L; w = L * .30 * np.sin(np.pi * np.clip(t, 0, 1)) * (1 + .28 * np.cos(t * 22)); return (t > 0) & (t < 1) & (np.abs(y) < w) & (np.abs(y) > L * .018)
    for s in (-1, 1):
        for i in range(7): c = .5 + s * (.05 + i * .062); g = level(c, .455 + .012 * (i % 2), .075, 0 if s > 0 else np.pi) | level(c + s * .02, .455, .055, (.75 if s > 0 else np.pi - .75)) | level(c + s * .02, .455, .055, (-.75 if s > 0 else np.pi + .75)); im[g] = ar * .95; m[g, 2] = 1
    k = (X > .88) & (Y > .88); im[k] = ar; m[k, 2] = 1
    # jelvény: fekete ovális, arany horgony, koszorú, korona
    cx, cy = .13, .87; x = (X - cx) / .11; y = (Y - cy) / .11; j = (X < .245) & (Y > .755); im[j] = (.03, .032, .042); r = np.hypot(x, y); g = np.zeros((S, S), bool); g |= (np.abs(x) < .055) & (y > -.42) & (y < .40); g |= (np.abs(y + .24) < .045) & (np.abs(x) < .24); g |= (np.abs(np.hypot(x, y + .50) - .095) < .035); g |= (np.abs(np.hypot(x, y - .06) - .34) < .055) & (y > .10); 
    for s in (-1, 1):
        for i in range(8): a = 1.15 - i * .29; px, py = s * np.cos(a) * .70, np.sin(a) * .70; g |= level(cx + px * .11, cy + py * .11, .036, np.arctan2(-np.cos(a), s * -np.sin(a) * -1) + s * .5)
    g &= j; im[g] = ar; m[g, 2] = 1; alfa = j & (r > .98); return im, m, alfa
def vallap(a, r):
    """vállapok: fekete lemez négy arany sávval, a vállvonalra simulva"""
    V, N = r['v'], r['n']; from scipy.spatial import cKDTree; k = (N[:, 1] > .5) & (V[:, 1] > 1.38); tr = cKDTree(V[k][:, [0, 2]]); H = V[k][:, 1]; R = []
    for s in (-1, 1):
        nu, nv = 4, 10; P = np.zeros((nv + 1, nu + 1, 3))
        for j in range(nv + 1):
            for i in range(nu + 1): x = s * (.108 + .115 * j / nv); z = -.022 + (i / nu - .5) * .052 * (1 if j < nv - 1 else .55 if j == nv else .85); d, q = tr.query([x, z], k=8); w = 1 / (d + .006) ** 2; P[j, i] = [x, (H[q] * w).sum() / w.sum() + .0075, z]
        P[1:-1, :, 1] = (P[:-2, :, 1] + 2 * P[1:-1, :, 1] + P[2:, :, 1]) / 4; q = sp.racs(P, ford=s > 0); q['uv'] = np.c_[q['uv'][:, 0], q['uv'][:, 1]]; j = 0; q['w'] = np.zeros((len(q['v']), NB)); t = ss(.16, .235, np.abs(q['v'][:, 0])); q['w'][:, 5 if s < 0 else 9] = 1 - t; q['w'][:, 19 if s < 0 else 20] = t; q['k'] = np.tile([0., .55, 0, 0], (len(q['v']), 1)); q['m'] = []; R.append(q)
    return R
def kapitany():
    vz = cel_vaz('male', kor=.8, suly=.58); w = {**makro('male', kor=1., izom=.52, suly=.60), 'head/head-square': .3, **{k: v * 1.05 for k, v in MOS.items()}}; a = Alak(w, ARC, vz); r = a.ratet('outfit_toigo_male_double-breasted_suit'); c = a.ratet('shoes_shoes03'); r['k'][:, 1] = .78; c['k'][:, 1] = .4; N = Nyers('kapitany'); N.H['sk'] = vaz(vz, a.T)
    S = 1024; dye = cv2.resize(u8('outfit_toigo_male_double-breasted_suit_dye.jpg'), (S, S)).astype(np.float32).mean(2) / 255; X, Y = np.meshgrid((np.arange(S) + .5) / S, (np.arange(S) + .5) / S); im = np.clip(simit(dye, 14.) ** .45, .84, 1.05)[..., None] * np.array([.90, .892, .862], np.float32); m = np.zeros((S, S, 3), np.float32); q = lambda x0, x1, y0, y1: (X * 455 > x0) & (X * 455 < x1) & (Y * 455 > y0) & (Y * 455 < y1)
    nyak = q(205, 252, 84, 138); im[nyak] = np.array([.030, .032, .045]); gomb = q(368, 436, 18, 90); gx, gy = (X * 455 - 402) / 31, (Y * 455 - 54) / 31; gr = np.hypot(gx, gy); im[gomb] = (np.array([.90, .64, .22])[None] * (.62 + .5 * np.clip(dye[gomb], .4, 1)[:, None])); m[gomb, 2] = 1
    sl, sm, al = sapkalap(); T = Lap(1024, 1536); T.tesz((np.clip(im, 0, 1) * 255).astype(np.uint8), (0, 0, S, S), (0, 0, S, S)); ci = u8('outfit_shoes03.jpg'); T.tesz(vilag(ci, (2.6, 2.6, 2.5)) if False else np.clip(ci.astype(np.float32) * .35 + 175, 0, 255).astype(np.uint8), (0, 0, *ci.shape[1::-1]), (0, 1024, 256, 256)); fs = T.tesz((np.clip(sl, 0, 1) * 255).astype(np.uint8), (0, 0, 512, 512), (512, 1024, 512, 512)); v = np.zeros((128, 64, 3), np.uint8); v[:] = (9, 9, 12); vm = np.zeros((128, 64, 3), np.uint8)
    for i in range(4): v[62 + i * 14:69 + i * 14] = (235, 172, 66); vm[62 + i * 14:69 + i * 14, :, 2] = 255
    fv = T.tesz(v, (0, 0, 64, 128), (300, 1056, 64, 128)); M = Lap(1024, 1536); M.tesz((m * 255).astype(np.uint8), (0, 0, S, S), (0, 0, S, S)); M.tesz((sm * 255).astype(np.uint8), (0, 0, 512, 512), (512, 1024, 512, 512)); M.tesz(vm, (0, 0, 64, 128), (300, 1056, 64, 128)); nm = u8('outfit_toigo_male_double-breasted_suit_normal.jpg'); NM = Lap(1024, 1536, hatter=(128, 128, 255)); NM.tesz(nm, (0, 0, *nm.shape[1::-1]), (0, 0, 1024, 1024))
    E3 = vallap(a, r); 
    for e_ in E3: e_['uv'] = fv(e_['uv'])
    r['uv'] = np.c_[r['uv'][:, 0], r['uv'][:, 1] * 2 / 3]; c['uv'] = np.c_[c['uv'][:, 0] * .25, 2 / 3 + c['uv'][:, 1] / 6]
    # fej
    L, f = borlap('skin_old_caucasian_male.jpg', 'eyes_blue.png'); arc = a.bor(FEJ, arc=True); uv0 = arc['uv'].copy(); arc['uv'] = arcuv(arc['uv'], f); arc['k'][:, 1] = .55; kez = a.bor(KEZ, kez=True); kez['uv'] = f['kez'](kez['uv']); kez['k'][:, 1] = .6
    sz = attetszo(a.ratet('eyes_high-poly', arc=True), 'eyes_blue.png'); sz['uv'] = f['szem'](sz['uv']); sz['k'][:, 1] = .10; sz['k'][:, 2] = 1; fg = a.ratet('teeth_teeth_base', arc=True); fg['uv'] = f['fog'](fg['uv']); fg['k'][:, 1] = .3
    N.resz('fej', [lod(arc, 6600, 2200, .004), lod(sz, 640, 200, .01), lod(fg, 1600, 160, .01)]); N.resz('kez', lod(kez, 4400, 1300, .004)); H = Lap(1024, 768, True); feher = [.86, .86, .86]; hn = 'hair_short02'; fh = H.tesz(hajkep(szinez(u8(hn + '.png', 'RGBA'), [.80, .80, .81])), (0, 0, 2048, 2048), (0, 0, 768, 768)); fe = H.tesz(hajkep(szinez(u8('eyebrows_eyebrow003.png', 'RGBA'), [.80, .80, .80])), (0, 0, 512, 512), (768, 0, 256, 256)); fp = H.tesz(hajkep(u8('eyelashes_eyelashes01.png', 'RGBA')), (0, 0, 512, 512), (768, 256, 256, 256)); fz = H.tesz(sp.szalcsikok(), (0, 0, 256, 256), (768, 512, 256, 256))
    hv = a.ratet(hn); hv['uv'] = fh(hv['uv']); hv['k'][:, 1] = .62; so = a.ratet('eyebrows_eyebrow003', arc=True); so['uv'] = fe(so['uv']); pi = a.ratet('eyelashes_eyelashes01', arc=True); pi['uv'] = fp(pi['uv']); so['k'][:, 3] = pi['k'][:, 3] = 1; b = a.bor(FEJ, mind=True); FE = sp.Fej(b['v'], b['ix'], vz[0][4][1] + .055, vz[0][4][2] + .012); y0 = b['v'][:, 1].max(); yf, yb = y0 - .080, y0 - .112; z = np.zeros_like(hv['v']); hv['m'] = [(z, z)] * 3 + [(sp.nyomas(hv['v'], FE, yf, yb), z)]
    bs, d = sp.szakall(arc, uv0, FE.o, NB); bs['uv'] = fz(bs['uv']); N.resz('haj', [lod(hv, 4000, 1400, .01), so, pi, lod(bs, 9000, 9000)])
    # a szakáll alatt a bőr is fehérlik
    P, K = L.im.astype(np.float32), None; D_ = np.zeros((1536, 1024), np.float32); tri = arc['ix']; U = arc['uv'] * [1024, 1536]
    for t in tri[d[tri].max(1) > .05]:
        cv2.fillConvexPoly(D_, (U[t] * 16).round().astype(np.int32), float(d[t].mean()), cv2.LINE_8, 4)
    D_ = cv2.GaussianBlur(D_, (0, 0), 2.2)[..., None] * .72; L.im = np.clip(P * (1 - D_) + np.array([205, 200, 194]) * D_, 0, 255).astype(np.uint8)
    S_, jel = sp.tanyersapka(FE, yf, yb, NB); 
    for q_ in (*S_, jel): q_['uv'] = fs(q_['uv'])
    r2 = [lod(r, 7600, 2600, .003), lod(c, 1500, 260, .01), *E3, *S_, jel]; N.resz('test', r2); N.kep('ruha', T.im, 86); N.kep('ruha_m', cv2.resize(M.im, (512, 768), interpolation=cv2.INTER_AREA), 90); N.kep('ruha_n', cv2.resize(NM.im, (512, 768), interpolation=cv2.INTER_AREA), 88); N.kep('bor', L.im, 86); N.kep('haj', H.im, 84); N.ki()
FERFI = lambda **k: makro('male', **{**dict(izom=.62, suly=.5), **k}); NO = lambda **k: makro('female', **{**dict(izom=.55, suly=.46), **k})
O5 = ['outfit_male_casualsuit05']
FEJEK = dict(
    m1=dict(w={**FERFI(), **DERUS(.35, .20), 'chin/chin-prominent-incr': .3, 'chin/chin-width-incr': .25, 'head/head-rectangular': .3}, vz=VM, ruhak=O5, bor='skin_young_caucasian_male.jpg', szem='eyes_brown.png', haj='hair_short01', hajszin=[.20, .135, .09], szemold='eyebrows_eyebrow001'),
    m2=dict(w={**FERFI(izom=.55), **DERUS(.95, .22, .08), 'head/head-oval': .5, 'chin/chin-width-decr': .25, 'cheek/l-cheek-bones-incr': .3, 'cheek/r-cheek-bones-incr': .3}, vz=VM, ruhak=O5, bor='skin_young_caucasian_male2.jpg', szem='eyes_blue.png', haj='hair_short04', hajszin=[.17, .115, .08], szemold='eyebrows_eyebrow004'),
    m3=dict(w={**FERFI(suly=.55), **DERUS(.75, .22, .08), 'head/head-round': .35, 'chin/chin-prominent-incr': .2}, vz=VM, ruhak=O5, bor='skin_middleage_caucasian_male.jpg', szem='eyes_green.png', haj='hair_short02', hajszin=[.52, .38, .22], szemold='eyebrows_eyebrow003'),
    f1=dict(w={**NO(), **DERUS(.85, .30, .10), 'head/head-oval': .4, 'chin/chin-width-decr': .3}, vz=VF, ruhak=O5, bor='skin_young_caucasian_female.jpg', szem='eyes_bluegreen.png', haj='hair_ponytail01', hajszin=[.60, .44, .27], szemold='eyebrows_eyebrow005'),
    f2=dict(w={**NO(), **DERUS(.85, .35, .10), 'head/head-oval': .5, 'chin/chin-width-decr': .35}, vz=VF, ruhak=O5, bor='skin_young_caucasian_female2.jpg', szem='eyes_brown.png', haj='hair_toigo_curled_under_bob', hajszin=[.26, .155, .10], szemold='eyebrows_eyebrow005'),
    f3=dict(w={**NO(izom=.5), **DERUS(.85, .30, .10), 'head/head-invertedtriangular': .3, 'cheek/l-cheek-bones-incr': .3, 'cheek/r-cheek-bones-incr': .3}, vz=VF, ruhak=O5, bor='skin_young_caucasian_female.jpg', szem='eyes_green.png', haj='hair_toigo_blunt_bob', hajszin=[.42, .21, .12], szemold='eyebrows_eyebrow005'))
# ---------- közönség: 12 egyszerűbb alak egy közös textúra-lapon, nyitott (tapsoló) kézzel ----------
NEP = [('male', dict(kor=0., suly=.5), 'outfit_male_casualsuit02', 'shoes_shoes05', 'hair_short01', [.22, .15, .10], 'skin_young_caucasian_male2.jpg', 'eyes_brown.png', 0, ('csik', [.86, .85, .82], [.05, .08, .20])), ('female', dict(kor=0., suly=.45), 'outfit_female_casualsuit01', 'shoes_shoes06', 'hair_long01', [.45, .30, .17], 'skin_young_caucasian_female2.jpg', 'eyes_blue.png', 0, ('sima', [.78, .30, .24])), ('male', dict(kor=.45, suly=.62), 'outfit_male_casualsuit03', 'shoes_shoes03', 'hair_short03', [.30, .22, .15], 'skin_middleage_caucasian_male.jpg', 'eyes_blue.png', 1, None), ('female', dict(kor=.5, suly=.58), 'outfit_female_elegantsuit01', 'shoes_shoes06', 'hair_toigo_blunt_bob', [.55, .40, .25], 'skin_middleage_caucasian_female.jpg', 'eyes_green.png', 0, ('sima', [.62, .73, .86], [.07, .09, .17])),
       ('male', dict(kor=1., suly=.55), 'outfit_male_elegantsuit01', 'shoes_shoes03', 'hair_short02', [.72, .72, .72], 'skin_old_caucasian_male.jpg', 'eyes_blue.png', 0, ('szovet', [.66, .60, .49])), ('male', dict(kor=0., suly=.45), 'outfit_male_casualsuit04', 'shoes_shoes05', 'hair_short04', [.14, .10, .08], 'skin_young_caucasian_male.jpg', 'eyes_brown.png', 1, ('sima', [.88, .87, .84])), ('female', dict(kor=0., suly=.5), 'outfit_female_casualsuit02', 'shoes_shoes06', 'hair_ponytail01', [.28, .17, .10], 'skin_young_caucasian_female.jpg', 'eyes_brown.png', 1, ('csik', [.86, .84, .80], [.62, .07, .08])), ('male', dict(kor=.6, suly=.70), 'outfit_male_worksuit01', 'shoes_shoes03', 'hair_short03', [.42, .38, .34], 'skin_middleage_caucasian_male.jpg', 'eyes_brown.png', 1, None),
       ('female', dict(kor=1., suly=.55), 'outfit_female_elegantsuit01', 'shoes_shoes06', 'hair_toigo_curled_under_bob', [.74, .73, .72], 'skin_old_caucasian_female.jpg', 'eyes_blue.png', 0, ('sima', [.84, .78, .66], [.36, .30, .25])), ('male', dict(kor=0., suly=.55), 'outfit_male_casualsuit05', 'shoes_shoes05', 'hair_short01', [.42, .30, .18], 'skin_young_caucasian_male2.jpg', 'eyes_green.png', 0, None), ('male', dict(kor=0., suly=.5), 'outfit_male_casualsuit01', 'shoes_shoes03', 'hair_short04', [.33, .23, .14], 'skin_young_caucasian_male.jpg', 'eyes_blue.png', 0, None), ('female', dict(kor=.2, suly=.48), 'outfit_female_sportsuit01', 'shoes_shoes05', 'hair_ponytail01', [.20, .12, .08], 'skin_young_caucasian_female2.jpg', 'eyes_green.png', 1, ('sima', [.10, .46, .50]))]
def nepruha(r, t, st, nev):
    """a néző ruhájának átfestése: felsőrész és alsórész külön, a varrások rajzolatával"""
    if st is None: return t
    S = 768; t = cv2.resize(t, (S, S), interpolation=cv2.INTER_AREA); d = cv2.resize(u8('outfit_' + nev + '_dye.jpg'), (S, S), interpolation=cv2.INTER_AREA).astype(np.float32).mean(2) / 255; _, ii = np.unique(np.round(r['v'], 5), axis=0, return_inverse=True); c, nc = darabok(ii[r['ix']], ii.max() + 1); P, _, K = terkep(r['v'], r['n'], r['ix'], r['ix'], np.c_[r['uv'][:, 0], 1 - r['uv'][:, 1]], c, S); y = r['v'][r['ix']].mean(1)[:, 1]; top = np.array([y[c == i].mean() > 1.02 for i in range(nc)]); f = t.astype(np.float32) / 255; u = (K >= 0) & top[np.maximum(K, 0)]; a = (K >= 0) & ~u; det = np.clip(simit(d, 7.), .72, 1.18)[..., None]
    if st[0] == 'szovet': k = K >= 0; f[k] = (np.array(st[1]) * np.clip(d[..., None] / np.median(d[k]), .4, 1.45))[k]
    else:
        q = np.ones((S, S, 3), np.float32) * np.array(st[1], np.float32)
        if st[0] == 'csik': s = P[..., 1] + 0; w = (s % .042) < .0145; w &= s < 1.40; q[w] = st[2]
        f[u] = q[u]
        if st[0] == 'sima' and len(st) > 2: f[a] = (np.array(st[2]) * det)[a]
    return (np.clip(tagit(f.astype(np.float32), K >= 0, 8), 0, 1) * 255).astype(np.uint8)
def kozonseg(N):
    CW, CH, KO = 640, 640, 4; L = Lap(CW * KO, CH * 3, True); L.im[..., 3] = 255
    for n, (nem, mk, ruha_, cipo, haj, hc, bor, szem, sapk, stil) in enumerate(NEP):
        vz = VM if nem == 'male' else VF; a = Alak({**makro(nem, izom=.5, **mk), **MOS}, None, vz, 'nyitott'); X, Y = n % KO * CW, n // KO * CH; r = a.ratet(ruha_); r['k'][:, 3] = 1; r['k'][:, 1] = .85; t = nepruha(r, u8(ruha_ + '.jpg'), stil, ruha_.split('outfit_')[1]); f = L.tesz(t, (0, 0, *t.shape[1::-1]), (X, Y, 372, 372)); r['uv'] = f(r['uv']); c = a.ratet(cipo); t = u8('outfit_' + cipo.split('_')[1] + '.jpg'); f = L.tesz(t, (0, 0, *t.shape[1::-1]), (X + 264, Y + 488, 108, 108)); c['uv'] = f(c['uv'])
        S = u8(bor); fa = L.tesz(S, (1300, 365, 736, 1385), (X + 376, Y, 260, 489)); fk = L.tesz(S, (738, 1640, 836, 390), (X + 376, Y + 493, 260, 121)); fe = a.bor(list(range(NB))); u0 = fe['uv'].copy(); ke = fe; cv2.rectangle(L.im, (X + 264, Y + 600), (X + 372, Y + 638), (*[int(q) for q in np.median(S[1000:1200, 500:900].reshape(-1, 3), 0)], 255), -1); g = fe['w'].argmax(1); fej_ = np.isin(g, FEJ) & (u0[:, 0] > .635); kz = np.isin(g, KEZ) & (u0[:, 1] > .80) & (u0[:, 0] > .35) & (u0[:, 0] < .78); fe['uv'] = u0 * 0 + [(X + 318) / (CW * KO), (Y + 619) / (CH * 3)]; fe['uv'][fej_] = fa(u0)[fej_]; fe['uv'][kz] = fk(u0)[kz]; fe['k'][:, 1] = .57
        e_ = attetszo(a.ratet('eyes_high-poly'), szem); t = hajkep(u8(szem, 'RGBA'))[..., :3]; f = L.tesz(t, (0, 0, *t.shape[1::-1]), (X + 264, Y + 376, 108, 108)); e_['uv'] = f(e_['uv']); e_['k'][:, 1] = .2; h = a.ratet(haj); t = hajkep(szinez(u8(haj + '.png', 'RGBA'), hc)); f = L.tesz(t, (0, 0, *t.shape[1::-1]), (X, Y + 376, 260, 260)); h['uv'] = f(h['uv']); h['k'][:, 1] = .65; P = [lod(r, 1250, 430, .02), lod(c, 150, 40, .05), lod(fe, 1500, 480, .02), lod(e_, 90, 24, .05), lod(h, 1400, 420, .03)]
        if sapk:  # sapkás néző: a haj a sapka alá simul
            b = a.bor(FEJ, mind=True); FE = sp.Fej(b['v'], b['ix'], vz[0][4][1] + .055, vz[0][4][2] + .012); y0 = b['v'][:, 1].max(); yf, yb = y0 - .078, y0 - .118; h['v'] = h['v'] + sp.nyomas(h['v'], FE, yf, yb); S_, _ = sp.sapka(FE, yf, yb, NB); ci = [(238, 238, 234), (24, 40, 84), (196, 178, 140), (150, 24, 30)][n % 4]; cv2.rectangle(L.im, (X + 374, Y + 616), (X + 636, Y + 638), (*ci, 255), -1)
            for q in S_: q['uv'] = q['uv'] * 0 + [(X + 420) / (CW * KO), (Y + 627) / (CH * 3)]
            P += [lod(S_[0], 260, 110, .02), lod(S_[1], 60, 20, .03), lod(S_[2], 60, 20, .03)]
        for q in P: q['m'] = []
        N.resz('n%d' % n, P); N.H['p']['n%d' % n]['nem'] = nem[0]
    N.kep('nep', L.im, 80); return L.im
if __name__ == '__main__':
    mit = sys.argv[1:] or [*FEJEK, 'kapitany', 'kozos', 'nep']
    for n in mit:
        if n in FEJEK: fej(n, **FEJEK[n])
        if n == 'kapitany': kapitany()
        if n == 'kozos':
            N = Nyers('kozos'); a, R, T = test('m', VM, FERFI(), True); N.resz('test_m', R); a, R, _ = test('f', VF, NO()); N.resz('test_f', R); N.kep('ruha', T[0], 84); N.kep('ruha_m', T[1], 88); N.kep('ruha_n', T[2], 86); N.H['sk'] = vaz(VM, Alak(FERFI(), None, VM).T); N.H['skf'] = vaz(VF, Alak(NO(), None, VF).T); N.ki()
        if n == 'nep': N = Nyers('nep'); N.H['sk'] = vaz(VM, Alak(FERFI(), None, VM, 'nyitott').T); N.H['skf'] = vaz(VF, Alak(NO(), None, VF, 'nyitott').T); kozonseg(N); N.ki()
