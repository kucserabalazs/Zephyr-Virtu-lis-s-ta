import sys; sys.path.insert(0, '/home/claude/munka/modell')
from kozos import *; from ember import ember
NAVY, RED = '#0b2f5e', '#e2483d'; T = TEX
def cbz(a, c, d, b, n=24): return [tuple((1 - t) ** 3 * p + 3 * t * (1 - t) ** 2 * q + 3 * t * t * (1 - t) * r + t ** 3 * s for p, q, r, s in zip(a, c, d, b)) for t in [k / n for k in range(n + 1)]]
OUT = cbz((-28, 14), (-12, 25), (20, 24), (33, 12.4)) + cbz((33, 12.4), (43.2, 2), (39.5, -11), (24, -14)) + [(-22, -13)] + cbz((-22, -13), (-32, -11), (-35, 5), (-28, 14))
def prof(x):
    zs = []
    for (x0, z0), (x1, z1) in zip(OUT, OUT[1:] + OUT[:1]):
        if (x0 - x) * (x1 - x) <= 0 and x0 != x1: zs.append(z0 + (z1 - z0) * (x - x0) / (x1 - x0))
    return (max(zs), min(zs)) if zs else (0, 0)
XMIN, XMAX = min(p[0] for p in OUT), max(p[0] for p in OUT)
def side_paint(name, ta, tb, bump=None, **k):
    m = mat(name, **k); nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); q = []
    for f in (ta, tb): t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f, check_existing=True); t.extension = 'EXTEND'; q.append(t)
    g = nt.nodes.new('ShaderNodeTexCoord'); s = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Object'], s.inputs[0]); c = nt.nodes.new('ShaderNodeMath'); c.operation = 'GREATER_THAN'; c.inputs[1].default_value = 0; nt.links.new(s.outputs['Y'], c.inputs[0])
    x = nt.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; nt.links.new(c.outputs[0], x.inputs['Factor']); nt.links.new(q[0].outputs[0], x.inputs[6]); nt.links.new(q[1].outputs[0], x.inputs[7]); nt.links.new(x.outputs[2], b.inputs['Base Color']); return m
def heli(root, wave=0.0):
    PNT = side_paint('festes', T + 'heli_a.png', T + 'heli_b.png', rough=.2, coat=1.0, coat_rough=.025); GL = glass('uveg', '#8cc3e6', dark=.18, refl=.62); SH = mask_mat('hej', PNT, GL, T + 'heli_maszk.png')
    W = mat('feher', '#f7f9fb', .22, coat=1.0); GR = mat('szurke', '#8b95a0', .4, .3); DK = mat('sotet', '#20262e', .5); BLK = mat('fekete', '#0e1217', .6); STEEL = mat('acel', '#aab3bd', .25, 1.0); NV = mat('kek', NAVY, .25, coat=1.0); GOLD = mat('sarga', '#f2b233', .4, coat=.5); BELS = mat('belso', '#a9b4c0', .8); FINM = mat('finm', tex=T + 'fin.png', rough=.22, coat=1.0)
    uv = (-102, -18, 144, 50)
    # törzs: kerekített keresztmetszetek a jóváhagyott oldalrajz körvonalából
    def w(x):
        if x > 14: return 13.6 * max(0, 1 - ((x - 14) / (XMAX - 14)) ** 2.25) ** .5
        if x < -12: return 13.6 - 8.4 * ((-12 - x) / (-12 - XMIN)) ** 1.7
        return 13.6
    N, M = 60, 44; rg = []
    for k in range(N + 1):
        x = XMIN + .12 + (XMAX - XMIN - .16) * (.5 - .5 * math.cos(math.pi * k / N)); zt, zb = prof(x); c, h = (zt + zb) / 2, max(.05, (zt - zb) / 2); e = .78
        rg.append([Vector((x, w(x) * math.copysign(abs(math.cos(q)) ** e, math.cos(q)), c + h * math.copysign(abs(math.sin(q)) ** e, math.sin(q)))) for q in [2 * math.pi * j / M for j in range(M)]])
    loft('torzs', rg, SH, parent=root, uv=uv)
    # belső tér: padló, hátfal, műszerfal, ülések, személyzet
    box('padlo', (6, 0, -9.0), (44, 19, 1), BELS, .2, parent=root); box('valaszfal', (8.6, 0, 3.4), (.8, 21, 20), BELS, .2, parent=root); box('hatfal', (-16, 0, 3.4), (.8, 20, 20), BELS, .2, parent=root); box('muszerfal', (31, 0, -4.4), (4, 13, 5), DK, .8, (0, -18, 0), root); box('konzol', (27, 0, -7), (8, 4, 4), DK, .6, parent=root)
    for x, p_ in ((19, 5200), (-4, 3000)):
        l = bpy.data.lights.new('belsofeny', 'POINT'); l.energy = p_; l.shadow_soft_size = 3; l.color = (1, .97, .92); o = bpy.data.objects.new('belsofeny', l); o.location = (x + 5, -4, 15.5 if x > 0 else 14); o.parent = root; bpy.context.scene.collection.objects.link(o)
    BOR = mat('bor', '#e2a981', .5, sub=.1); K = dict(bor=BOR, sotet=BLK, csik=mat('csik', '#f0f4f6', .3), szemuveg=mat('szu', '#0d141c', .08, coat=1), also=mat('nadr', '#24344a', .8), cipo=BLK, plexi=mat('plexi', '#6b4a14', .06, .7, coat=1))
    def ules(x, y): box('ules', (x - 1.5, y, -5.6), (9, 8, 2.6), DK, .9, parent=root); box('tamla', (x - 6.8, y, 1.4), (2.2, 8, 14), DK, .9, (0, -9, 0), root); box('fejtamla', (x - 8.1, y, 9.6), (1.8, 4.6, 3.4), DK, .8, (0, -9, 0), root)
    for x, y, sis, ruh in ((22.4, -5.8, '#f4f5f7', '#1f3a60'), (20.6, 5.8, '#c8322b', '#46566b')):
        ules(x, y); K['felso'] = mat('overall', ruh, .75); ember(root, 14.6, (x - 2.6, y, -3.4), (-.12, 0, 1), (1, 0, 0), [(x + 6.4, y + 2.6, -.8), (x + 6.4, y - 1.2, -.6)], [(x + 7.6, y + 1.4, -7.4), (x + 7.6, y - 1.0, -7.4)], K, terd_pole=(.2, 0, 1), sisak=mat('sisak', sis, .18, coat=1), kesztyu=DK)
    ules(-4.5, 6.6); K['felso'] = mat('ing', '#e9eef3', .8); HJ = mat('haj', '#5a3a22', .8)
    ember(root, 13.8, (-6.0, 6.4, -1.2), (-.04, .05, 1), (.42, 1, 0), [(-6.4, 8.8, 1.6), (-1.0 + wave * 1.8, 9.4, 9.6 - abs(wave) * .4)], [(-1, 7.6, -7.2), (-3.4, 7.6, -7.2)], K, kez_pole=((0, .2, -1), (.9, 0, -1)), terd_pole=(1, .2, .5), haj=HJ, melleny=mat('mell', '#f2b233', .6), szemuveg=False)
    tube('fejhallgato', [(-6.4 + 1.9 * math.cos(q), 6.9, 8.4 + 2.05 * math.sin(q)) for q in [math.pi * k / 12 for k in range(13)]], .28, BLK, root)
    # hajtóműburkolat, szellőzők, kipufogó, árboc, lapátfej
    rg = []
    def ctop(x): return 16 + 11 * math.sin(math.pi / 2 * min(1, (x + 24.5) / 13)) ** .75 if x < -11.5 else (27 if x < 10 else 27 - 9.5 * ((x - 10) / 10.6) ** 2.1)
    for x in [-24 + 44.4 * (.5 - .5 * math.cos(math.pi * k / 26)) for k in range(27)]:
        zt = ctop(x); wd = 7.6 * min(1, .45 + .55 * math.sin(math.pi / 2 * min(1, (x + 25) / 10))) * (1 if x < 8 else 1 - .45 * ((x - 8) / 12.4) ** 2); rg.append([Vector((x, wd * math.copysign(abs(math.cos(q)) ** .6, math.cos(q)), 15 + (zt - 15) * abs(math.sin(q)) ** .62)) for q in [math.pi * j / 18 for j in range(19)]])
    loft('burkolat', rg, W, closed=False, parent=root, sub=1)
    for sg in (-1, 1):
        for k in range(6): box('racs', (-13 + k * 2.3, sg * 7.55, 21.4), (1.2, .5, 4.4), DK, .15, (0, 14, 0), root)
        cyl('kipufogo', (-19, sg * 4.4, 21.2), (-26.4, sg * 5.6, 22.6), 1.75, STEEL, root, r2=2.0); cyl('kipufogob', (-26.3, sg * 5.58, 22.58), (-26.6, sg * 5.62, 22.64), 1.55, BLK, root)
        box('beomlo', (12.4, sg * 5.2, 23.6), (2.6, 2.6, 2.6), DK, .6, (0, 20, 0), root)
    cyl('arboc', (0, 0, 25), (0, 0, 35), 1.35, STEEL, root); cyl('billeg', (0, 0, 28.2), (0, 0, 29.3), 4.3, GR, root, bevel=.3); cyl('billeg2', (0, 0, 29.6), (0, 0, 30.3), 3.6, STEEL, root, bevel=.2); cyl('fej', (0, 0, 33.4), (0, 0, 36.4), 3.1, DK, root, bevel=.6); ball('fejsapka', (0, 0, 36.3), (2.3, 2.3, 1.5), STEEL, root)
    for a in range(4): q = math.radians(a * 90 + 38); tube('allitorud', [(3.4 * math.cos(q), 3.4 * math.sin(q), 29.8), (3.8 * math.cos(q + .4), 3.8 * math.sin(q + .4), 34)], .3, STEEL, root); tube('fejkar', [(2 * math.cos(q), 2 * math.sin(q), 34.9), (7.4 * math.cos(q), 7.4 * math.sin(q), 35)], .9, DK, root)
    # farokgerenda, vezérsíkok
    rg = []
    for k in range(17):
        x = -20 - 68.5 * k / 16; f = (x + 24) / -64; zt = 12 - 3.8 * f; zb = -5 + 8.6 * f; c, h = (zt + zb) / 2, (zt - zb) / 2; wd = 6.6 - 4.4 * f; rg.append([Vector((x, wd * math.cos(q), c + h * math.sin(q))) for q in [2 * math.pi * j / 28 for j in range(28)]])
    loft('gerenda', rg, PNT, parent=root, uv=uv)
    def lap(name, pts, th_, m, uvv=None, y=0):
        V = [Vector((x, y - th_, z)) for x, z in pts] + [Vector((x, y + th_, z)) for x, z in pts]; n = len(pts); F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(j, (j + 1) % n, (j + 1) % n + n, j + n) for j in range(n)]; return obj(name, V, F, m, uv=uvv, parent=root, bevel=.45)
    lap('fuggoleges', [(-81.5, 7), (-92.6, 28), (-94, 29.4), (-96.5, 29.6), (-98.6, 28.6), (-99.2, 27), (-93.4, 3.4), (-86, 3)], .8, FINM, (-102, 0, 24, 34)); tube('farokkengyel', [(-88, 0, 4), (-92, 0, -1.5), (-97, 0, -3)], .45, STEEL, root, smooth_pts=True)
    V = [(-69.5, -15, 3.1), (-69.5, 15, 3.1), (-80, 15, 2.7), (-80, -15, 2.7), (-69.9, -15, 2.2), (-69.9, 15, 2.2), (-80, 15, 2.3), (-80, -15, 2.3)]; obj('vizszintes', [Vector(v) for v in V], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], W, parent=root, bevel=.3)
    for sg in (-1, 1): lap('veglap', [(-70.5, 6), (-80.5, 7.4), (-83, 6.4), (-83, -1), (-78, -2)], .42, NV, y=sg * 15.2)
    cyl('hajtomu', (-94, -.4, 13), (-94, -3.6, 13), 1.9, GR, root, bevel=.4); cyl('hajtomu2', (-94, -3.6, 13), (-94, -5.2, 13), .8, STEEL, root)
    # talpak
    for sg in (-1, 1):
        y = sg * 12.8; tube('talp', [(-31, y, -21.6), (-10, y, -21.6), (12, y, -21.6), (27, y, -21.6), (32.6, y, -20.4), (36, y, -16.6)], 1.05, DK, root, smooth_pts=True); tube('talpko', [(-29, y, -22.5), (25, y, -22.5)], .35, STEEL, root)
        for x, d in ((-13.4, -1.6), (15.6, 1.4)): tube('lab', [(x, sg * 4, -12.6), (x + d * .3, sg * 9.4, -14), (x + d, y, -21)], .95, W, root, smooth_pts=True); cyl('bilincs', (x + d - 1.4, y, -21.5), (x + d + 1.4, y, -21.5), 1.4, STEEL, root)
        box('fellepo', (1, sg * 11.6, -14.4), (13, 1.8, .7), GR, .2, parent=root)
    # csörlő, antennák, fényszóró, drótvágó, helyzetfények
    box('csorlo', (0, 0, -15.6), (7.4, 6, 5.8), DK, .8, parent=root); cyl('dob', (0, -3.2, -16.2), (0, 3.2, -16.2), 2.3, STEEL, root); cyl('vezeto', (0, 0, -18.2), (0, 0, -21), 1.0, GOLD, root)
    cyl('fenyszoro', (33.4, 0, -10.6), (36.6, 0, -11.6), 2.0, STEEL, root, r2=2.3); ball('fenyszorouveg', (36.8, 0, -11.7), (1.1, 1.9, 1.9), mat('feny', '#fffbe6', .1, emit='#fff3c4', power=5), root)
    tube('pitot', [(37.6, 3.4, 2), (42.4, 3.4, 1.2)], .3, STEEL, root); tube('drotvago', [(24, 0, 19.4), (28.4, 0, 24.6), (29.8, 0, 24.8)], .4, DK, root); tube('antenna', [(-20, 0, 25.6), (-25, 0, 32)], .24, DK, root); lap('uszony', [(-34, 11), (-38, 16), (-40.5, 16), (-39.6, 10.7)], .25, W)
    ball('villogo', (-9, 0, 27.6), (1.15, 1.15, 1.3), mat('voros', '#c3170f', .15, coat=1, emit='#ff3020', power=.6), root)
    for sg, c in ((-1, '#19c25a'), (1, '#ff2a1c')): ball('helyzetfeny', (-76, sg * 16.0, 6.8), .7, mat('hf%d' % sg, c, .2, emit=c, power=3), root)
if __name__ == '__main__':
    px = float(sys.argv[2]); smp = int(sys.argv[3]); pre = sys.argv[4]; wv = [float(x) for x in sys.argv[5].split(',')] if len(sys.argv) > 5 else [0]
    for th in [float(x) for x in sys.argv[1].split(',')]:
        for k, w_ in enumerate(wv):
            W_, H_ = 210, 66; root = reset((round(W_ * px), round(H_ * px)), px, (0, 7), elev=5, samples=smp)
            heli(root, w_); yaw(root, th); render(f'{KI}{pre}_{th:06.2f}' + (f'_{k}' if len(wv) > 1 else '') + '.png')
