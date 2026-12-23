import sys; sys.path.insert(0, '/home/claude/munka/modell')
from kozos import *; from ember import ember; from heli import side_paint
T = TEX
def q2(a, c, b, t): return tuple((1 - t) ** 2 * p + 2 * t * (1 - t) * q + t * t * r for p, q, r in zip(a, c, b))
def rendor(root, lift=0.0):
    PNT = side_paint('festes', T + 'rendor_a.png', T + 'rendor_b.png', rough=.2, coat=1.0, coat_rough=.03); uv = (-54, -8, 112, 38); GL = glass('uveg', '#8cc3e6', dark=.2, refl=.8); CAB = mask_mat('kabinhej', PNT, GL, T + 'rendor_maszk.png')
    W = mat('feher', '#f7f9fb', .22, coat=1.0); DK = mat('sotet', '#232b35', .5); BLK = mat('fekete', '#0f141a', .45, coat=.6); GUM = mat('gumi', '#171c22', .75); STEEL = mat('acel', '#dfe4e9', .14, 1.0); GR = mat('padlo', '#7f8a95', .85); BL = mat('kek', '#1b4a9e', .3, coat=.8)
    # siklótest: lapos fenék, éles borda, felhúzott orr
    def sec(u, sg):
        x = -48 + 100 * u; f = min(1, max(0, (u - .58) / .42)); zs = 12 + 1.4 * math.sin(math.pi * min(1, u) * .9) - 3.2 * f ** 4; zk = -2.4 + (zs - .9 + 2.4) * f ** 3.1; b = 15.2 * (1 - f ** 2.6) ** .62 * (.93 + .07 * min(1, u * 4))
        zc = zk + (1.6 + 5.2 * f) * (1 - f ** 5); bc = b * (.90 - .34 * f); pr = f ** 2 * 3.0
        pts = [(0, zk), (bc * .5, zk + (zc - zk) * .42), (bc, zc), (bc * 1.03, zc + .35), (bc + (b - bc) * .45, zc + (zs - zc) * .45), (b * .985, zc + (zs - zc) * .8), (b, zs)]
        return [Vector((x + pr * (z - zk) / max(.1, zs - zk), sg * y, z)) for y, z in pts]
    NU = 54
    for sg in (-1, 1): sheet('test', lambda i, j: sec(i, sg)[round(j * 6)], NU, 6, PNT, parent=root, uv=uv, sub=2)
    l, r = sec(0, -1), sec(0, 1); obj('tukor', l + r[::-1], [tuple(range(14))], W, smooth=False, parent=root)
    def S(x): u = (x + 48) / 100; p = sec(max(0, min(1, u)), 1)[-1]; return p
    for sg in (-1, 1):
        tube('gumiperem', [Vector((p.x, sg * (p.y + .15), p.z - .3)) for p in [sec(k / 50, 1)[-1] for k in range(50)]], .75, GUM, root); tube('perem', [Vector((p.x, sg * p.y * .985, p.z + .35)) for p in [sec(k / 50, 1)[-1] for k in range(50)]], .3, STEEL, root)
        tube('vizterelo', [Vector((p.x, sg * p.y * .93, p.z)) for p in [sec(k / 40, 1)[2] for k in range(2, 38)]], .4, W, root)
    # fedélzet elöl, süllyesztett tatfedélzet padlóval
    def deck(i, j): p = sec(.27 + .73 * i ** .9, 1)[-1]; y = p.y * (2 * j - 1) * .985; return Vector((p.x, y, p.z + .1 + 1.6 * (1 - (2 * j - 1) ** 2) * min(1, p.y / 6)))
    sheet('elofedelzet', deck, 40, 14, mat('fed', '#e8ecef', .55), parent=root); box('tatpadlo', (-34, 0, 3.4), (27, 24, .8), GR, .1, parent=root)
    for sg in (-1, 1): box('mellvedbelso', (-34, sg * 12.0, 8), (27, .6, 9), W, .2, parent=root); box('mellvedperem', (-34, sg * 13.2, 12.7), (27.5, 2.6, .7), W, .3, parent=root)
    box('tatfal', (-46.8, 0, 8), (1.4, 24, 8.4), W, .4, parent=root); box('lada', (-43, 5, 5.6), (6, 9, 4.4), W, .5, parent=root)
    # kabin: oldalfalak ablakkal, dőlt szélvédő, tető, belső
    P = [(-20, 12.6), (-18, 25), (6.8, 25), (18.6, 13.2)]; yb, yt = 10.4, 9.2; yy = lambda z: yb + (yt - yb) * (z - 12.6) / 12.4
    for sg in (-1, 1):
        def side(u, v, sg=sg): a, b = P[0], P[1]; c, d = P[3], P[2]; x0 = a[0] + (b[0] - a[0]) * v; x1 = c[0] + (d[0] - c[0]) * v; z = 12.6 + 12.4 * v; return Vector((x0 + (x1 - x0) * u, sg * yy(z), z))
        sheet('kabinoldal', side, 20, 10, CAB, parent=root, uv=uv, solid=.35)
        tube('oszlopA', [(18.4, sg * yb, 13), (6.6, sg * yt, 25)], .8, W, root)
    obj('szelvedo', [Vector((18.2, -yb, 13.6)), Vector((18.2, yb, 13.6)), Vector((6.8, yt, 24.8)), Vector((6.8, -yt, 24.8))], [(0, 1, 2, 3)], GL, parent=root, smooth=False); tube('oszlopK', [(18.4, 0, 13.4), (6.8, 0, 25)], .5, W, root); tube('szelvedoalj', [(18.6, -yb, 13.4), (18.8, 0, 13.6), (18.6, yb, 13.4)], .5, GUM, root)
    for sg in (-1, 1): tube('ablaktorlo', [(17.6, sg * 5, 14.6), (12.4, sg * 2.2, 19.6)], .25, BLK, root)
    box('teto', (-6.6, 0, 25.6), (28, 20.6, 1.5), W, .6, parent=root); box('hatfal', (-19.4, 0, 18.6), (.8, 19.6, 12), W, .2, (0, 9, 0), root); box('hatajto', (-19.9, 1, 18), (.6, 7, 10), GL, .2, (0, 9, 0), root)
    box('muszerpult', (10, 0, 13.4), (6, 17, 4.6), DK, .8, parent=root); cyl('kormany', (5.2, 3.6, 16.2), (6.2, 3.6, 16.9), 2.4, BLK, root, bevel=.3); box('kabinpadlo', (-4, 0, 5), (34, 19, .8), GR, .1, parent=root)
    l = bpy.data.lights.new('belso', 'POINT'); l.energy = 2600; l.shadow_soft_size = 3; o = bpy.data.objects.new('belso', l); o.location = (0, 0, 23.4); o.parent = root; bpy.context.scene.collection.objects.link(o)
    # fényhíd: kék lámpák, reflektor, kürt, radar, antennák
    box('hidtalp', (-4, 0, 26.7), (5, 19, 1), DK, .3, parent=root); BLU = mat('keklampa', '#1f63d6', .08, coat=1, emit='#2f7dff', power=.9)
    for y in (-6.6, 6.6): box('lampa', (-4, y, 28.1), (4.4, 6.0, 2.4), BLU, .8, parent=root)
    box('lampakozep', (-4, 0, 28.0), (3.6, 6.4, 2.0), W, .5, parent=root); cyl('reflektor', (2.6, -3.4, 27.6), (4.8, -3.4, 27.6), 1.35, STEEL, root); ball('refluveg', (4.9, -3.4, 27.6), (.4, 1.2, 1.2), mat('ref', '#fffbe6', .1, emit='#fff3c4', power=3), root); cyl('radar', (-13, 0, 26.2), (-13, 0, 28.8), 3.1, W, root, bevel=.8)
    tube('antenna', [(-16, -5, 26), (-19.4, -5, 37)], .2, BLK, root); tube('antenna2', [(-16, 6, 26), (-18.4, 6, 34)], .18, W, root)
    # korlátok, mentőgyűrű, bika, ütközők
    for sg in (-1, 1):
        tube('tatkorlat', [(-46.4, sg * 13.2, 12.6), (-46.4, sg * 13.2, 17.4), (-31, sg * 13.4, 17.8), (-22, sg * 13.2, 17.6), (-21, sg * 12.8, 13)], .34, STEEL, root); tube('tatkorlat2', [(-38.4, sg * 13.3, 12.6), (-38.4, sg * 13.3, 17.5)], .3, STEEL, root); tube('tatkorlat3', [(-30, sg * 13.4, 12.6), (-30, sg * 13.4, 17.7)], .3, STEEL, root)
        pts = [S(x) for x in (20, 28, 36, 43, 48)]; tube('orrkorlat', [Vector((p.x, sg * p.y * .9, p.z + 5.0 * min(1, .55 + .1 * k))) for k, p in enumerate(pts)] + [Vector((50.6, 0, 15.6))], .3, STEEL, root, smooth_pts=True)
        for p in pts[:4]: tube('orroszlop', [Vector((p.x, sg * p.y * .9, p.z)), Vector((p.x, sg * p.y * .9, p.z + 4.4))], .25, STEEL, root)
        for x in (-27, 26): p = S(x); cyl('utkozo', (x, sg * (p.y + 1.6), 5.4), (x, sg * (p.y + 1.6), 11.2), 1.25, GUM, root, bevel=.6)
    ME = mat('mentogyuru', '#f0641e', .5); bpy.ops.mesh.primitive_torus_add(major_radius=3.0, minor_radius=.85, major_segments=36, minor_segments=12, location=(-26, -14.9, 14.6), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; o.data.materials.append(ME); o.parent = root
    bpy.ops.mesh.primitive_torus_add(major_radius=3.0, minor_radius=.85, major_segments=36, minor_segments=12, location=(-26, 14.9, 14.6), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; o.data.materials.append(ME); o.parent = root
    for q in o.data.polygons: q.use_smooth = True
    for sg in (-1, 1):
        for a in range(4): q = math.radians(45 + a * 90); box('gyurucsik', (-26 + 3 * math.cos(q), sg * 14.9, 14.6 + 3 * math.sin(q)), (1.0, 1.9, 1.95), W, .2, (0, -math.degrees(q), 0), root)
    box('bika', (40, 0, 15.4), (2.6, 1.0, 1.0), STEEL, .3, parent=root)
    # külmotor
    rg = []
    for z, x0, x1, w_ in ((8.6, -57.2, -50.2, 3.0), (10.4, -58.4, -49.6, 3.8), (14, -58.6, -49.4, 4.0), (17.0, -57.6, -49.8, 3.7), (18.8, -55.8, -51, 2.6)): rg.append([Vector(((x0 + x1) / 2 + (x1 - x0) / 2 * math.copysign(abs(math.cos(q)) ** .6, math.cos(q)), w_ * math.copysign(abs(math.sin(q)) ** .6, math.sin(q)), z)) for q in [2 * math.pi * j / 24 for j in range(24)]])
    loft('motorhaz', rg, BLK, parent=root, sub=2); box('motorcsik', (-54, 0, 13.2), (9.3, 8.1, .9), BL, .2, parent=root); box('motorszar', (-53.4, 0, 3.6), (4.2, 2.6, 11), DK, .6, parent=root); box('konzol', (-49.6, 0, 7.4), (3.6, 7, 5), DK, .4, parent=root); box('kavitacios', (-54.4, 0, -1.4), (8, 5.4, .6), DK, .2, parent=root)
    tube('zaszlorud', [(-47.6, -9, 12.4), (-49.4, -9, 20.8)], .25, STEEL, root)
    # rendőrök: egyik a kormánynál, másik a tatfedélzeten hangosbeszélővel
    K = dict(bor=mat('bor', '#e2a981', .5, sub=.1), sotet=BLK, csik=mat('csik', '#f5d21e', .35, emit='#f5d21e', power=.15), szemuveg=mat('szu', '#0d141c', .08, coat=1), also=mat('nadr', '#1b2840', .8), cipo=BLK, plexi=GL); KK = mat('egyenruha', '#203252', .75); SAP = mat('sapka', '#17243c', .6); HAJ = mat('haj', '#2b1d13', .8)
    K['felso'] = mat('ing', '#9fc0e6', .75); ember(root, 13.0, (-3.6, 3.4, 11.2), (.06, 0, 1), (1, 0, 0), [(4.6, 5.4, 16.8), (4.6, 1.6, 16.8)], [(3, 5, 5.4), (3, 2, 5.4)], K, sapka=SAP, haj=HAJ)
    K['felso'] = KK; a = lift * .10
    P0, U0, F0 = Vector((-33, -4.6, 14.2)), Vector((.05, 0, 1)).normalized(), Vector((1, .12, 0)).normalized(); m_ = 13.4; H0 = P0 + U0 * .665 * m_ + F0 * .02 * m_
    d = (F0 + Vector((0, 0, .12 + a))).normalized(); base = H0 + F0 * .118 * m_ - U0 * .042 * m_; fog = base + d * 2.6 + Vector((0, 0, -2.3))
    ember(root, m_, P0, U0, F0, [(-27.6, 5.6, 17.8), fog - Vector((.3, 0, .1))], [(-34.4, -3.0, 4.2), (-31.8, -6.4, 4.2)], K, kez_pole=((0, .4, -1), (-.2, -.5, -1)), terd_pole=(1, 0, .2), sapka=SAP, haj=HAJ, ov=K['csik'])
    cyl('megafon1', base, base + d * 2.4, .72, DK, root, r2=.95); cyl('megafon2', base + d * 2.4, base + d * 8.6, .95, W, root, r2=3.2); bpy.ops.mesh.primitive_torus_add(major_radius=3.2, minor_radius=.34, major_segments=32, minor_segments=8, location=base + d * 8.6, rotation=d.to_track_quat('Z', 'Y').to_euler()); o = bpy.context.object; o.data.materials.append(mat('pirosperem', '#d5281d', .35, coat=.6)); o.parent = root
    tube('fogantyu', [base + d * 2.6 + Vector((0, 0, -.6)), fog - Vector((0, 0, .6))], .5, DK, root)
if __name__ == '__main__':
    px = float(sys.argv[2]); smp = int(sys.argv[3]); pre = sys.argv[4]; lf = [float(x) for x in sys.argv[5].split(',')] if len(sys.argv) > 5 else [0]
    for th in [float(x) for x in sys.argv[1].split(',')]:
        for k, l_ in enumerate(lf):
            W_, H_ = 126, 54; root = reset((round(W_ * px), round(H_ * px)), px, (0, 16), elev=9, samples=smp)
            rendor(root, l_); yaw(root, th); render(f'{KI}{pre}_{th:06.2f}' + (f'_{k}' if len(lf) > 1 else '') + '.png')
