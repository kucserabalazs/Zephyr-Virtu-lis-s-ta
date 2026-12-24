import sys; sys.path.insert(0, '/home/claude/munka/modell')
from kozos import *; from ember import ember
NAVY, RED = '#0b2f5e', '#e2483d'; T = TEX
def qb(a, c, b, t): return tuple((1 - t) ** 2 * p + 2 * t * (1 - t) * q + t * t * r for p, q, r in zip(a, c, b))
def cb(a, c, d, b, t): return tuple((1 - t) ** 3 * p + 3 * t * (1 - t) ** 2 * q + 3 * t * t * (1 - t) * r + t ** 3 * s for p, q, r, s in zip(a, c, d, b))
B = 14.5
def fel(u): return B * (.70 + .30 * math.sin(math.pi / 2 * u / .42)) if u < .42 else B * max(0, 1 - ((u - .42) / .58) ** 2.3) ** .78
def sheer(u): return qb((-48, 10), (0, 8.8), (50.5, 13.5), u)
def gerinc(u): return qb((-44.5, -3.4), (0, -5.6), (38, -2.6), u)
def dz(x):  # peremmagasság x-nél
    u = (x + 48) / 98.5; return sheer(max(0, min(1, u)))[1]
def fx_(x): return fel(max(0, min(1, (x + 48) / 98.5)))
def two_side(name, ta, tb, **k):
    m = mat(name, **k); nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    A, C = nt.nodes.new('ShaderNodeTexImage'), nt.nodes.new('ShaderNodeTexImage')
    for q, f in ((A, ta), (C, tb)): q.image = bpy.data.images.load(f, check_existing=True); q.extension = 'EXTEND'
    return m, nt, b, A, C
def hull_mat():
    m, nt, b, A, C = two_side('hajotest', T + 'hajo_a.png', T + 'hajo_b.png', rough=.22, coat=1.0, coat_rough=.03)
    g = nt.nodes.new('ShaderNodeTexCoord'); s = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Object'], s.inputs[0]); c = nt.nodes.new('ShaderNodeMath'); c.operation = 'GREATER_THAN'; c.inputs[1].default_value = 0; nt.links.new(s.outputs['Y'], c.inputs[0])
    x = nt.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; nt.links.new(c.outputs[0], x.inputs['Factor']); nt.links.new(A.outputs[0], x.inputs[6]); nt.links.new(C.outputs[0], x.inputs[7]); nt.links.new(x.outputs[2], b.inputs['Base Color']); return m
def sail_mat(name, ta, tb, tr=.32):
    """vitorlavászon: matt, a fény átdereng rajta; a két oldalon külön (olvasható) felirat"""
    m, nt, b, A, C = two_side(name, ta, tb, rough=.55, spec=.25); g = nt.nodes.new('ShaderNodeNewGeometry')
    x = nt.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; nt.links.new(g.outputs['Backfacing'], x.inputs['Factor']); nt.links.new(A.outputs[0], x.inputs[6]); nt.links.new(C.outputs[0], x.inputs[7]); nt.links.new(x.outputs[2], b.inputs['Base Color'])
    t = nt.nodes.new('ShaderNodeBsdfTranslucent'); nt.links.new(x.outputs[2], t.inputs[0]); mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = tr; o = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
    nt.links.new(b.outputs[0], mx.inputs[1]); nt.links.new(t.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0]); return m

def hajo(root, th):
    """th: fordulási szög (0: jobbra, 90: orral felénk, 180: balra). A szél mindig a néző felől fúj: fordulás közben a vitorla átcsapódik."""
    a = max(-1, min(1, (90 - th) / 42.0)); side = math.copysign(abs(a) ** .8, a) if abs(a) > 1e-6 else 0.0    # +1: a vitorla a hajó bal (+Y) oldalán, -1: a jobbon
    luff = 1 - abs(side)
    W = mat('feher', '#fbfbf8', .28, coat=.8); ALU = mat('alu', '#e6eaee', .34, .55, coat=.4); INOX = mat('inox', '#e4e8ec', .12, 1.0); FEK = mat('fekete', '#1a2029', .45); ABL = mat('ablak', '#0c1826', .06, coat=1.0)
    KOT = mat('kotel', '#2a3442', .7); KEK = mat('kekponyva', NAVY, .75, sheen=.5); TEAK = mat('teak', tex=T + 'fedelzet.png', rough=.6); FEH2 = mat('csuszasgatlo', '#e6e6e0', .7); PIROSKOTEL = mat('pkotel', '#d43b30', .7); FA = mat('fa', '#8a5a2c', .35, coat=.8)
    HM = hull_mat(); hu = (-52, -8, 106, 26)
    # hajótest
    NU, NV = 46, 18; rings = []
    def sec(u, sg):
        d, k = sheer(u), gerinc(u); b = fel(u); p = .60 + .55 * max(0, (u - .45) / .55) ** 1.4; r = []
        for j in range(NV + 1):
            v = j / NV; z = k[1] + (d[1] - k[1]) * v ** 1.55; stem = v ** (.8); x = k[0] + (d[0] - k[0]) * stem; y = b * math.sin(math.pi / 2 * min(1, v * 1.02)) ** p * (1 + .035 * math.sin(math.pi * v)); r.append(Vector((x, sg * y, z)))
        return r
    for sg in (-1, 1):
        sheet('test', lambda i, j: sec(i, sg)[round(j * NV)], NU, NV, HM, parent=root, uv=hu, sub=1)
    l, r = sec(0, -1), sec(0, 1); obj('tukor', l + r[::-1], [tuple(range(len(l) * 2))], mat('tukor', '#f7f7f4', .22, coat=1), smooth=False, parent=root)
    # fedélzet, peremléc
    def deck(i, j):
        x, z = sheer(i); y = fel(i) * (2 * j - 1); return Vector((x, y, z - .15 + .9 * (1 - (2 * j - 1) ** 2) * min(1, fel(i) / 6)))
    obj_ = sheet('fedelzet', deck, 40, 16, TEAK, parent=root, uv=lambda p: ((p.x + 52) / 106, (p.y + 20) / 40), sub=1)
    for sg in (-1, 1): tube('peremlec', [Vector((sheer(u)[0], sg * fel(u) * .995, sheer(u)[1] + .28)) for u in [k / 40 for k in range(41)]], .34, FA, root)
    # kabin: domború tetőszekrény, ablakok, kézléc, tetőnyílás
    def cw(x): return 8.2 - 3.4 * max(0, (x + 4) / 28) ** 1.6
    def ct(x):
        if x < 20: return -qb((-15, -15.5), (4, -16.9), (20, -14.8), (x + 15) / 35)[1]
        return 14.8 - (x - 20) / 5 * 4.4
    rg = []
    for x in [-15.2 + 40.2 * k / 26 for k in range(27)]:
        w, t, b0 = cw(x), ct(x), dz(x) - .4; rg.append([Vector((x, w * .0 + w * math.copysign(abs(math.cos(q)) ** .35, math.cos(q)), b0 + (t - b0) * abs(math.sin(q)) ** .42)) for q in [math.pi * k / 20 for k in range(21)]] + [Vector((x, -w, b0 - .3)), Vector((x, w, b0 - .3))])
    loft('kabin', rg, W, parent=root, sub=1)
    for sg in (-1, 1):
        for x, w in ((-10, 2.5), (-2, 2.5), (6, 2.5), (13, 1.8)):
            y = cw(x) * 1.0; o = ball('ablak', (x, sg * (y - .12), 12.7), (w, .5, 1.05), ABL, root); o = tube('ablakkeret', [Vector((x + w * math.cos(q), sg * (y + .22), 12.7 + 1.05 * math.sin(q))) for q in [2 * math.pi * k / 24 for k in range(24)]], .17, INOX, root, cyclic=True)
        tube('kezlec', [Vector((x, sg * (cw(x) - 2.2), ct(x) + .55)) for x in [-9 + 24 * k / 12 for k in range(13)]], .22, FA, root)
    box('tetonyilas', (15, 0, ct(15) + .25), (5.2, 5.2, .7), ABL, .25, parent=root)
    # kokpit: süllyesztett rész, padok, kormányrúd
    box('kokpitpad1', (-31, -6.2, 9.7), (24, 4.2, 1.4), W, .3, parent=root); box('kokpitpad2', (-31, 6.2, 9.7), (24, 4.2, 1.4), W, .3, parent=root); box('kokpit', (-31, 0, 9.05), (24, 8.2, .6), mat('mely', '#5b4630', .8), .1, parent=root)
    for sg in (-1, 1): box('szegely', (-30, sg * 8.6, 11.2), (27, .8, 2.6), W, .35, parent=root)
    tube('kormanyrud', [(-46, 0, 11.4), (-40, 0, 12.6), (-34.5, 1.4 * side, 13.4)], .42, FA, root); box('kormanylapat', (-47.6, 0, 6), (1.6, .8, 12), W, .3, parent=root)
    # ponyva (sprayhood)
    rg = []
    for k in range(9):
        q = k / 8; x = -20.5 + 9.0 * q; h = 11.2 + 6.4 * math.sin(math.pi / 2 * min(1, .35 + q * .9)) * (1 - .10 * q); w = 7.6; rg.append([Vector((x, w * math.cos(a_), 10.4 + (h - 10.4) * math.sin(a_) ** .7)) for a_ in [math.pi * j / 16 for j in range(17)]])
    loft('ponyva', rg, KEK, closed=False, caps=(False, False), parent=root, solid=.3, sub=1); tube('ponyvaablak', [(-12.2, -4.6, 15.2), (-11.6, 0, 16.6), (-12.2, 4.6, 15.2)], .8, ABL, root, smooth_pts=True)
    # csörlők, bikák
    for x, y, z in ((-27, -9.3, 13), (-27, 9.3, 13), (-20.5, -9.3, 12.9), (-20.5, 9.3, 12.9), (9, -3.6, 17), (9, 3.6, 17)): cyl('csorlo', (x, y, z - .7), (x, y, z + .5), 1.05, INOX, root, r2=.82, bevel=.15); cyl('csorlo2', (x, y, z + .5), (x, y, z + .8), .95, FEK, root)
    # korlát, orr- és farkosár
    for sg in (-1, 1):
        st = [x for x in range(-40, 38, 9)]
        for x in st: y = sg * (fx_(x) - .5); tube('oszlop', [(x, y, dz(x)), (x, y, dz(x) + 4.7)], .17, INOX, root)
        for h, r_ in ((4.6, .11), (2.5, .09)): tube('korlatkotel', [Vector((x, sg * (fx_(x) - .5), dz(x) + h)) for x in [-45 + 88 * k / 30 for k in range(31)]], r_, INOX, root)
    for h, r_ in ((5.2, .26), (2.7, .18)):
        tube('orrkosar', [(39, -(fx_(39) - .3), dz(39) + h), (45, -(fx_(45) * .8), dz(45) + h), (50.3, 0, dz(50) + h - .4), (45, fx_(45) * .8, dz(45) + h), (39, fx_(39) - .3, dz(39) + h)], r_, INOX, root, smooth_pts=True)
        tube('farkosar', [(-38, -(fx_(-38) - .4), dz(-38) + h), (-46.6, -(fx_(-47) - .8), dz(-47) + h), (-47.2, -3, dz(-47) + h)], r_, INOX, root); tube('farkosar', [(-38, fx_(-38) - .4, dz(-38) + h), (-46.6, fx_(-47) - .8, dz(-47) + h), (-47.2, 3, dz(-47) + h)], r_, INOX, root)
    for x, y in ((45, -(fx_(45) * .8)), (45, fx_(45) * .8), (-46.6, -(fx_(-47) - .8)), (-46.6, fx_(-47) - .8)): tube('oszlop', [(x, y, dz(x)), (x, y, dz(x) + 5.2)], .2, INOX, root)
    # árboc, szálingok, drótkötelek
    mx = 6.0; tube('arboc', [(mx, 0, 15.5), (mx, 0, 70), (mx, 0, 131.6)], 1.0, ALU, root, taper=[1.15, 1.08, .72])
    for z, w in ((84, 7.2), (54, 8.4)): tube('szaling', [(mx - 1.2, -w, z - .6), (mx, 0, z + .5), (mx - 1.2, w, z - .6)], .42, ALU, root)
    for sg in (-1, 1):
        y = sg * (fx_(4) - 1.4); tube('oldalkotel', [(4, y, dz(4)), (mx - 1.2, sg * 8.4, 53.4), (mx - 1.2, sg * 7.2, 83.4), (mx, 0, 122)], .15, INOX, root); tube('oldalkotel', [(2.5, y, dz(4)), (mx, 0, 53)], .13, INOX, root)
    tube('orrkotel', [(49, 0, 13.2), (mx + 1, 0, 120)], .16, INOX, root); tube('farkotel', [(-47, 0, 11), (mx - 1, 0, 131)], .14, INOX, root)
    ball('arboccsucs', (mx, 0, 132.6), .95, mat('lampa', '#f4f6f8', .2, coat=1), root); tube('antenna', [(mx, 0, 132), (mx, 0, 138.5)], .12, FEK, root); tube('szelmero', [(mx, 0, 133), (mx + 3.2, 0, 134.2)], .12, FEK, root)
    # nagyvitorla: hasas, csavarodó; fordulás közben lobog
    d0, tw = 15, 11
    def main(u, v):
        zl = 24.5 + 102.5 * v; L = cb((-41, -23.5), (-32, -64), (-24, -92), (2.2, -127), v); xe, ze = L[0], -L[1]; c = mx - 1.2 - xe; s = u
        dl = math.radians(d0 + tw * v) * side; cam = (.115 * (1 - .25 * v)) * c * (s * (1 - s)) ** .8 * 3.0 * (1 - .25 * (s - .4)) * side * (1 if abs(side) > .3 else .6)
        lob = luff * 2.2 * math.sin(6.3 * s * 1.6 + 5 * v + th * .11) * s * (.4 + .6 * math.sin(math.pi * min(1, v + .15)))
        x = mx - 1.2 - s * c * math.cos(dl) + cam * math.sin(dl) * .5; y = s * c * math.sin(dl) + cam * math.cos(dl) + lob; return Vector((x, y, zl + (ze - zl) * s)), Vector((mx - 1.2 - s * c, 0, zl + (ze - zl) * s))
    NM, NK = 26, 44; V = []; UV = []
    for i in range(NM + 1):
        for j in range(NK + 1): p, q = main(i / NM, j / NK); V.append(p); UV.append(((q.x + 46) / 56, (q.z - 18) / 116))
    F = [(i * (NK + 1) + j, (i + 1) * (NK + 1) + j, (i + 1) * (NK + 1) + j + 1, i * (NK + 1) + j + 1) for i in range(NM) for j in range(NK)]
    def raw(name, V, F, UV, m):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V], [], F); me.update(); ul = me.uv_layers.new(name='UVMap')
        for li in me.loops: ul.data[li.index].uv = UV[li.vertex_index]
        for p in me.polygons: p.use_smooth = True
        me.materials.append(m); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.parent = root; return o
    raw('nagyvitorla', V, F, UV, sail_mat('nagyvaszon', T + 'nagyv_b.png', T + 'nagyv_a.png'))
    # bum, kötelek, latnivégek
    dl = math.radians(d0) * side; be = Vector((mx - 1.2 - 45.5 * math.cos(dl), 45.5 * math.sin(dl), 22.0)); tube('bum', [(mx - .6, 0, 22.6), tuple(be)], .95, ALU, root); bm_ = Vector((mx, 0, 22.6)).lerp(be, .78)
    tube('shott', [tuple(bm_), (-30, 0, 10.6)], .22, PIROSKOTEL, root); tube('shott2', [tuple(bm_ + Vector((.9, 0, 0))), (-29, 0, 10.6)], .2, PIROSKOTEL, root); tube('bumhuzo', [tuple(Vector((mx, 0, 22.6)).lerp(be, .28)), (mx - .6, 0, 16.4)], .3, FEK, root)
    # orrvitorla
    def jib(u, v):
        a_ = Vector((48.3, 0, 12.9)).lerp(Vector((mx + 2, 0, 116)), v); L = cb((4, -15), (14, -55), (4, -90), (mx + 2, -116), v); xe, ze = L[0], -L[1]; foot = 2.6 * math.sin(math.pi * u) * max(0, 1 - v * 6); c = max(.01, a_.x - xe); s = u
        dl = math.radians(12 + 10 * v) * side; cam = .15 * c * (s * (1 - s)) ** .75 * 2.8 * (1 - .3 * (s - .4)) * side; lob = luff * 2.4 * math.sin(7 * s + 4 * v + th * .13) * s
        return Vector((a_.x - s * c * math.cos(dl), s * c * math.sin(dl) + cam + lob, a_.z + (ze - a_.z) * s - foot)), Vector((a_.x - s * c, 0, a_.z + (ze - a_.z) * s - foot))
    V, UV = [], []
    for i in range(NM + 1):
        for j in range(NK + 1): p, q = jib(i / NM, j / NK); V.append(p); UV.append(((q.x + 2) / 54, (q.z - 8) / 112))
    raw('orrvitorla', V, F, UV, sail_mat('orrvaszon', T + 'orrv.png', T + 'orrv.png', .30)); cl = V[NM * (NK + 1)]
    tube('orrshott', [tuple(cl), (-8, 9.6 * side, 12.6), (-20.5, 9.3 * side, 13.2)], .2, KOT, root)
    # legénység: a szél felőli (néző felőli) oldalon ülnek; forduláskor átülnek
    BOR = mat('bor', '#e2a981', .5, sub=.12); K = dict(bor=BOR, sotet=FEK, csik=mat('csik', '#f0f4f6', .3), szemuveg=mat('szemuveg', '#0d141c', .08, coat=1), also=mat('nadrag', '#22344d', .8), cipo=mat('cipo', '#f1f1ee', .6), plexi=ABL)
    hs = -side if abs(side) > .15 else -.15 * (1 if side >= 0 else -1); y0 = 9.4 * hs; z0 = 13.4
    def tag(x, felso, sapka, haj, kz, fd):
        K['felso'] = felso; K['alkar'] = felso; fw = Vector((.62, -hs * .78, 0)); ember(root, 12.6, (x, y0, z0), (-.02, .20 * hs, 1), tuple(fw), kz, [(x + 3.4, y0 - 6.6 * hs, 9.6), (x + 5.4, y0 - 6.2 * hs, 9.6)], K, kez_pole=((-.4, 0, -1), (-.4, 0, -1)), sapka=sapka, haj=haj, melleny=None, fej_fordul=fd)
    f_ = 40 * (1 if hs < 0 else -1)
    tag(-39, mat('sargakabat', '#f2b126', .55, coat=.3), mat('keksapka', '#123a73', .7), mat('haj1', '#4a3322', .8), [(-34.6, y0 - 4.6 * hs, 15.2), (-33.8, y0 - 3.6 * hs, 16.0)], -f_ * -1)
    tag(-28.5, mat('piroskabat', '#d8372d', .55, coat=.3), mat('fehersapka', '#f4f4f0', .7), mat('haj2', '#2a1c12', .8), [(-23.4, y0 - 4.4 * hs, 16.6), (-22.6, y0 - 3.2 * hs, 17.2)], -f_ * -1)

if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
    px = float(args[1]); smp = int(args[2]); pre = args[3]
    for th in [float(x) for x in args[0].split(',')]:
        W_, H_ = 124, 156; root = reset((round(W_ * px), round(H_ * px)), px, (0, H_ / 2 - 9), elev=9, samples=smp)
        hajo(root, th); yaw(root, th); render(f'{KI}{pre}_{th:06.2f}.png')
