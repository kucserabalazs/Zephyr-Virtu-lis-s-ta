import sys; sys.path.insert(0, '/home/claude/munka/modell')
from kozos import *; from ember import ember
ELEV = math.degrees(math.asin(.296))     # ugyanaz az enyhe felülnézet, mint a jóváhagyott rajzon
SZIN = {'n': ('#e85d2a', '#b53a10', '#f2b233', '#1f4fa0'), 's': ('#f5b52c', '#c98308', '#e2483d', '#f4f6f8')}   # hajótest, árnyalat, mellény, sapka
def wv(u): return 6.3 * max(0, 1 - abs(u) ** 2.15) ** .74
def zg(u): return 5.1 + 1.75 * abs(u) ** 2.6 * (1.15 if u > 0 else .75)
def zd(u): return zg(u) + (1.75 - .9 * abs(u)) * max(0, 1 - abs(u) ** 5)
def zk(u): return -2.5 + 6.2 * max(0, (abs(u) - .74) / .26) ** 2.1
def kajak(root, k):
    c, c2, _, _ = SZIN[k]; HULL = mat('gelcoat', c, .13, coat=1.0, coat_rough=.02); W = mat('feher', '#fbfbf8', .16, coat=1.0); BLK = mat('fekete', '#12171d', .5); NEO = mat('neoprén', '#1b222b', .85, sheen=.4); GUM = mat('gumi', '#1a1f26', .7); STEEL = mat('acel', '#dfe4e9', .14, 1.0); RED = mat('piros', '#d8372d', .4)
    N = 72; n1, n2 = 9, 7
    def ring(u):
        w, g, d, kz = wv(u), zg(u), zd(u), zk(u); x = 50 * u; r = []
        for sg in (1, -1):
            pts = []
            for j in range(n1 + 1): v = j / n1; pts.append((w * math.sin(math.pi / 2 * v) ** .62, kz + (g - kz) * v ** 1.9))
            for j in range(1, n2 + 1): v = j / n2; pts.append((w * math.cos(math.pi / 2 * v) ** .9, g + (d - g) * math.sin(math.pi / 2 * v)))
            pts = pts[:-1] if sg == -1 else pts; pts = pts if sg == 1 else pts[::-1][:-1]; r += [Vector((x, sg * y, z)) for y, z in pts]
        return r
    us = [-.9985 + 1.997 * (.5 - .5 * math.cos(math.pi * i / N)) * 1.0 for i in range(N + 1)]
    loft('test', [ring(u) for u in us], HULL, parent=root, sub=1)
    for sg in (-1, 1): tube('varrat', [Vector((50 * u, sg * (wv(u) + .04), zg(u))) for u in us[1:-1]], .30, W, root)       # fehér illesztési csík
    # ülésnyílás, perem, kötényszoknya
    cx = -4; cz = zd(cx / 50) + .25
    tube('perem', [Vector((cx + 7.4 * math.cos(q), 3.75 * math.sin(q), cz + .25 + .3 * math.cos(q))) for q in [2 * math.pi * j / 48 for j in range(48)]], .42, BLK, root, cyclic=True)
    rg = []
    for t in (0, .35, .7, 1): rg.append([Vector((cx + (7.2 - 4.4 * t) * math.cos(q), (3.6 - .9 * t) * math.sin(q), cz + .25 + 2.0 * t ** 1.4)) for q in [2 * math.pi * j / 32 for j in range(32)]])
    loft('koteny', rg, NEO, parent=root, sub=1)
    # rakodónyílások, gumikötelek, körbefutó kötél, fogantyúk, iránytű, kormánylapát
    for x, a, b in ((25, 4.6, 2.7), (-26, 5.2, 3.2)):
        z = zd(x / 50) + .02; o = ball('fedel', (x, 0, z - .15), (a, b, .75), GUM, root); tube('fedelperem', [Vector((x + a * math.cos(q), b * math.sin(q), z + .05)) for q in [2 * math.pi * j / 36 for j in range(36)]], .22, BLK, root, cyclic=True)
    def fel(x, f): u = x / 50; return Vector((x, wv(u) * f, zg(u) + (zd(u) - zg(u)) * math.sqrt(max(0, 1 - abs(f) ** 2.2)) + .22))
    for x0 in (10.5, 15.0, 31.5, 36):
        for a, b in ((-.78, .78), (.78, -.78)): tube('gumi', [fel(x0 + 4.2 * t, a + (b - a) * t) for t in [k / 8 for k in range(9)]], .17, BLK, root)
    for x0 in (-14.5, -19): tube('gumi', [fel(x0, -.8 + 1.6 * t) for t in [k / 8 for k in range(9)]], .17, BLK, root)
    for sg in (-1, 1): tube('kotel', [fel(x, sg * .86) for x in range(-43, 45, 2)], .13, RED if k == 's' else W, root)
    for x in (10.5, 14.7, 19.2, 31.5, 35.7, 40.2, -14.5, -19, -35):
        for sg in (-1, 1): ball('szem', fel(x, sg * .82), .42, BLK, root, seg=10)
    for s in (-1, 1): z = zd(s * .95); tube('fogantyu', [Vector((s * 46.5, 0, z)), Vector((s * 48.4, 0, z + 1.5)), Vector((s * 50.2, 0, z + .4))], .2, BLK, root, smooth_pts=True); cyl('fogo', (s * 49.6, -1.5, z + 1.0), (s * 49.6, 1.5, z + 1.0), .42, BLK, root, bevel=.1)
    ball('iranytu', (17.6, 0, zd(.35) + .3), (1.25, 1.25, .95), mat('it', '#0c1218', .05, coat=1), root); box('kormany', (-50.6, 0, 5.2), (1.4, .5, 5.2), BLK, .2, (0, -14, 0), root)
def evezos(root, k, hatra=0):
    _, _, mv, sp = SZIN[k]; K = dict(bor=mat('bor', '#e2a981', .5, sub=.12), sotet=mat('heveder', '#1a222c', .6), csik=mat('csik', '#f2f6f8', .22, coat=.5), szemuveg=mat('szu', '#0d141c', .06, coat=1), also=mat('nadr', '#1d2a3a', .8), cipo=mat('cipo', '#111111', .6), plexi=None, felso=mat('polo', '#28548c' if k == 's' else '#e9edf0', .8))
    NEO = mat('neopren', '#1b222b', .85, sheen=.4); rg = []       # a kötényszoknya dereka: a mellény alól az ülésnyílás pereméig
    for z, a, b in ((-1.9, 6.6, 3.5), (-.9, 5.0, 3.35), (.2, 3.75, 3.2), (1.3, 3.45, 3.1), (1.8, 3.35, 3.0)): rg.append([Vector((a * math.cos(q), b * math.sin(q), z)) for q in [2 * math.pi * j / 32 for j in range(32)]])
    loft('kotenyderek', rg, NEO, parent=root, sub=1)
    ember(root, 20.0, (0, 0, -.4), (.03, 0, 1), (1, 0, 0), [None, None], None, K, sapka=mat('sapka', sp, .65), haj=mat('haj', '#4a3020', .8), melleny=mat('melleny', mv, .55, coat=.15), labbal=False, fej_fordul=hatra)
if __name__ == '__main__':
    mi, k = sys.argv[1], sys.argv[2]; px = float(sys.argv[4]); smp = int(sys.argv[5]); pre = sys.argv[6]; hat = float(sys.argv[7]) if len(sys.argv) > 7 else 0
    for th in [float(x) for x in sys.argv[3].split(',')]:
        if mi == 'test': W_, H_ = 108, 38; root = reset((round(W_ * px), round(H_ * px)), px, (0, 2), elev=ELEV, samples=smp); kajak(root, k)
        else: W_, H_ = 20, 22; root = reset((round(W_ * px), round(H_ * px)), px, (0, 8.6), elev=ELEV, samples=smp); evezos(root, k, hat)
        yaw(root, th); render(f'{KI}{pre}_{k}_{th:05.1f}.png')
