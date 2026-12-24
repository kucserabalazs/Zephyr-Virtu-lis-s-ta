import sys; sys.path.insert(0, '/home/claude/munka/modell')
from kozos import *; from ember import ember; from heli import side_paint
NAVY, RED = '#0b2f5e', '#e2483d'; T = TEX
def q2(a, c, b, n=20): return [tuple((1 - t) ** 2 * p + 2 * t * (1 - t) * q + t * t * r for p, q, r in zip(a, c, b)) for t in [k / n for k in range(n + 1)]]
TOP = q2((-57, 6.5), (-20, 12.5), (16, 10.5)) + q2((16, 10.5), (33, 9.5), (40, 4.6)); BOT = q2((-57, 2), (-22, -6.5), (12, -8.5)) + q2((12, -8.5), (30, -8.5), (40, -4.6))
def at(P, x):
    for (a, b), (c, d) in zip(P, P[1:]):
        if a <= x <= c and c > a: return b + (d - b) * (x - a) / (c - a)
    return P[0][1] if x < P[0][0] else P[-1][1]
def gep(root):
    PNT = side_paint('festes', T + 'gep_a.png', T + 'gep_b.png', rough=.18, coat=1.0, coat_rough=.02); uv = (-66, -14, 118, 44)
    WNG = mat('szarny', tex=T + 'szarny.png', rough=.2, coat=1.0); STEEL = mat('acel', '#c3cad2', .14, 1.0); DK = mat('sotet', '#20262e', .5); BLK = mat('fekete', '#0e1217', .7); W = mat('feher', '#f7f9fb', .2, coat=1.0); GL = glass('uveg', '#8cc3e6', dark=.16, refl=.8); PR = mat('piros', '#d9291f', .2, coat=1.0)
    def wd(x): return 7.4 * (1 - .34 * max(0, (x - 20) / 20) ** 1.6) if x > 4 else 7.4 - 6.2 * ((4 - x) / 61) ** 1.25
    rg = []
    for k in range(47):
        x = -57 + 97 * k / 46; zt, zb = at(TOP, x), at(BOT, x); c, h = (zt + zb) / 2, (zt - zb) / 2; e = .82; rg.append([Vector((x, wd(x) * math.copysign(abs(math.cos(q)) ** e, math.cos(q)), c + h * math.copysign(abs(math.sin(q)) ** e, math.sin(q)))) for q in [2 * math.pi * j / 32 for j in range(32)]])
    loft('torzs', rg, PNT, parent=root, uv=uv)
    # szárny (alsószárnyas, enyhe V-állás), magassági és oldalkormány
    def prof(n=14):
        P = []
        for i in range(n + 1): s = .5 - .5 * math.cos(math.pi * i / n); P.append((s, .60 * (.2969 * s ** .5 - .126 * s - .3516 * s * s + .2843 * s ** 3 - .1015 * s ** 4)))
        return P + [(s, -t * .7) for s, t in P[-2:0:-1]]
    def szarny(name, secs, m, uvf=None):
        rg = []
        for (le, te, y, z, tk) in secs: rg.append([Vector((le + (te - le) * s, y, z + t * (le - te) * tk)) for s, t in prof()])
        return loft(name, rg, m, parent=root, uv=uvf)
    szarny('szarny', [(18.5, -.5, -62.5, 3.4, .5), (21, -3, -60, 3.0, 1.1), (27, -9, -5, -2.6, 1.35), (27, -9, 5, -2.6, 1.35), (21, -3, 60, 3.0, 1.1), (18.5, -.5, 62.5, 3.4, .5)], WNG, lambda p: ((p.y + 64) / 128, 1 - (18 - (-p.x) - 0) / 46 if False else (p.x + 14) / 46))
    szarny('vizszintes', [(-47, -58, -22, 5.2, .8), (-42.5, -60, -2, 4.6, 1.0), (-42.5, -60, 2, 4.6, 1.0), (-47, -58, 22, 5.2, .8)], PR); 
    for sg in (-1, 1): box('fehercsik', (-52.6, sg * 15, 5.45), (11.5, 3.4, 1.0), W, .3, parent=root)
    P = [(-40, 8), (-54.6, 25.4), (-57.5, 26.7), (-61, 26.4), (-63, 24.4), (-60.6, 14), (-58.2, 6), (-50, 6)]; n = len(P); V = [Vector((x, -.95, z)) for x, z in P] + [Vector((x, .95, z)) for x, z in P]
    obj('fuggoleges', V, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(j, (j + 1) % n, (j + 1) % n + n, j + n) for j in range(n)], PNT, uv=uv, parent=root, bevel=.7)
    # légcsavarkúp, beömlők, kipufogók
    rg = []
    for k in range(13): s = k / 12; r = 5.0 * math.sqrt(max(0, 1 - s ** 1.7)) + .02; rg.append([Vector((40 + 9.6 * s, r * math.cos(q), r * math.sin(q))) for q in [2 * math.pi * j / 28 for j in range(28)]])
    loft('kup', rg, mat('kup', '#f4f6f8', .08, .35, coat=1.0), parent=root)
    for sg in (-1, 1): cyl('beomlo', (38.5, sg * 3.5, 1.2), (40.7, sg * 3.5, 1.2), 1.7, BLK, root)
    for k in range(3):
        for sg in (-1, 1): cyl('kipufogo', (31 - k * 3.2, sg * 4.6, -6.8), (28.6 - k * 3.2, sg * 5.6, -9.0), .85, STEEL, root)
    # pilótafülke
    K = dict(bor=mat('bor', '#e2a981', .5), sotet=BLK, csik=W, szemuveg=mat('szu', '#0d141c', .08, coat=1), also=DK, cipo=BLK, plexi=mat('plexi', '#101820', .05, coat=1), felso=mat('ov', '#1f3a60', .8))
    box('kad', (1, 0, 9.4), (26, 9.6, 1.4), BLK, .4, parent=root); box('tamla', (-6.4, 0, 12.4), (1.8, 6, 7), DK, .8, (0, -10, 0), root)
    ember(root, 13.0, (-3.4, 0, 6.0), (-.10, 0, 1), (1, 0, 0), [(4.6, 2, 9.2), (4.6, -2, 9.2)], [(8, 1.4, 2), (8, -1.4, 2)], K, sisak=mat('sisak', '#f5f6f8', .15, coat=1), labbal=False)
    box('muszerfal', (9.2, 0, 10.8), (2.6, 7, 2.6), DK, .6, parent=root)
    rg = []
    for k in range(23):
        s = k / 22; x = -13.6 + 29.2 * s; h = 9.6 * math.sin(math.pi * (s ** .92)) ** .62 + .02; w_ = 5.7 * math.sin(math.pi * s) ** .42 + .02; b0 = at(TOP, x) - .5; rg.append([Vector((x, w_ * math.cos(q), b0 + h * math.sin(q))) for q in [math.pi * j / 20 for j in range(21)]])
    loft('kabinteto', rg, GL, closed=False, caps=(False, False), parent=root)
    for x in (-13.2, 4.8, 15.0):
        s = (x + 13.6) / 29.2; h = 9.6 * math.sin(math.pi * (s ** .92)) ** .62; w_ = 5.7 * math.sin(math.pi * s) ** .42; tube('keret', [Vector((x, w_ * math.cos(q) * 1.01, at(TOP, x) - .5 + h * 1.01 * math.sin(q))) for q in [math.pi * j / 20 for j in range(21)]], .34, PR, root)
    for sg in (-1, 1): tube('keretsin', [Vector((-13.6 + 29.2 * s, sg * (5.7 * math.sin(math.pi * max(.002, min(.998, s))) ** .42 + .1), at(TOP, -13.6 + 29.2 * s) - .3)) for s in [k / 24 for k in range(25)]], .3, PR, root)
    # futómű áramvonalas burkolattal
    for sg in (-1, 1):
        tube('rugoslab', [(19, sg * 4, -6), (18.2, sg * 9.5, -10), (16.6, sg * 14, -14.6)], .95, W, root, smooth_pts=True); ball('kerekburkolat', (15.4, sg * 14.4, -15.6), (7.2, 2.3, 3.5), PNT if False else PR, root); ball('burkolatcsik', (15.0, sg * 14.4, -15.2), (7.0, 2.36, 1.0), W, root)
        cyl('kerek', (16, sg * 14.4 - 1.1, -17.6), (16, sg * 14.4 + 1.1, -17.6), 2.7, BLK, root, bevel=.5); cyl('agy', (16, sg * 14.4 - 1.25, -17.6), (16, sg * 14.4 + 1.25, -17.6), 1.0, STEEL, root)
    tube('farokrugo', [(-50, 0, 2.6), (-54.6, 0, .2)], .4, STEEL, root); cyl('farokkerek', (-55, -.5, -.4), (-55, .5, -.4), 1.4, BLK, root)
    box('horog', (-59.4, 0, 3.2), (3.4, 1.4, 1.2), STEEL, .3, parent=root); tube('antenna', [(-22, 0, 11), (-26, 0, 16.4)], .2, DK, root); tube('pitot', [(20, -56, 2.4), (28.6, -56, 1.8)], .22, STEEL, root)
    for sg, c in ((-1, '#19c25a'), (1, '#ff2a1c')): ball('helyzetfeny', (10, sg * 62.8, 3.6), (1.6, .7, .6), mat('hf%d' % sg, c, .2, emit=c, power=3), root)
if __name__ == '__main__':
    px = float(sys.argv[2]); smp = int(sys.argv[3]); pre = sys.argv[4]; bank = float(sys.argv[5]) if len(sys.argv) > 5 else 5
    for th in [float(x) for x in sys.argv[1].split(',')]:
        W_, H_ = 132, 62; root = reset((round(W_ * px), round(H_ * px)), px, (0, 4), elev=7, samples=smp)
        gep(root); a = math.radians(-th); root.rotation_mode = 'XYZ'; root.matrix_world = Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(math.radians(bank * (1 if th < 90 else -1)), 4, 'X'); render(f'{KI}{pre}_{th:06.2f}.png')
