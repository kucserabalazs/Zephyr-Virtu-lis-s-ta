# Forgó főrotor és légcsavar, valódi mozgási elmosással (4 lapát: 90 foknyi ismétlődés; légcsavar 3 toll: 120 fok)
import sys; sys.path.insert(0, '/home/claude/munka/modell')
from kozos import *
def forgo(root, a0, blur, axis):
    """a gyökér a0 fokról indul, és a zár nyitva tartása alatt blur fokot fordul"""
    s = bpy.context.scene; s.frame_start = 0; s.frame_end = 2; s.render.use_motion_blur = True; s.render.motion_blur_shutter = 1.0; s.render.motion_blur_position = 'START'
    root.rotation_mode = 'XYZ'
    for f, a in ((0, a0 - blur), (1, a0), (2, a0 + blur), (3, a0 + 2 * blur)):
        root.rotation_euler[axis] = math.radians(a); root.keyframe_insert('rotation_euler', index=axis, frame=f)
    ac = root.animation_data.action
    fcs = getattr(ac, 'fcurves', None)
    if fcs is None: fcs = [fc for l in ac.layers for st in l.strips for cb in st.channelbags for fc in cb.fcurves]
    for fc in fcs:
        for k in fc.keyframe_points: k.interpolation = 'LINEAR'
    s.frame_set(1)
def lapat(root, ang, r0, r1, c0, c1, m, mt, tipl, cone, tw0, tw1, axis='Z'):
    rg = []; q = math.radians(ang); n = 14
    for i in range(n + 1):
        f = i / n; r = r0 + (r1 - r0) * f; c = c0 + (c1 - c0) * f; tw = math.radians(tw0 + (tw1 - tw0) * f); pts = []
        for s_, t_ in ((-.35, 0), (-.2, .085), (.1, .10), (.65, 0), (.1, -.05), (-.2, -.055)):
            u, w = s_ * c * math.cos(tw) - t_ * c * math.sin(tw), s_ * c * math.sin(tw) + t_ * c * math.cos(tw); p = Vector((r, u, w + r * math.tan(math.radians(cone)))); pts.append(p)
        rg.append(pts)
    R = Matrix.Rotation(q, 4, 'Z') if axis == 'Z' else Matrix.Rotation(q, 4, 'X') @ Matrix.Rotation(math.radians(-90), 4, 'Y')
    k = max(1, round(n * (1 - tipl))); loft('lapat', [[R @ p for p in r] for r in rg[:k + 1]], m, parent=root); loft('lapatveg', [[R @ p for p in r] for r in rg[k:]], mt, parent=root)
if __name__ == '__main__':
    mi = sys.argv[1]; smp = int(sys.argv[2]); N = int(sys.argv[3])
    if mi == 'fo':
        px = 3
        for k in range(N):
            W_, H_ = 170, 26; root = reset((W_ * px, H_ * px), px, (0, 2.6), elev=5, samples=smp)
            DK = mat('lapat', '#39434f', .35, .1, coat=.5); YE = mat('sarga', '#f2b233', .4, coat=.4); ST = mat('acel', '#aab3bd', .25, 1.0); rr = bpy.data.objects.new('forog', None); bpy.context.scene.collection.objects.link(rr)
            for j in range(4): lapat(rr, j * 90, 8, 79, 5.6, 5.0, DK, YE, .09, 1.6, 9, 2); tube('szar', [(3, 0, 0), (0, 0, 0)], .1, ST, rr)
            for j in range(4): q = math.radians(j * 90); tube('kar', [(2 * math.cos(q), 2 * math.sin(q), 0), (9 * math.cos(q), 9 * math.sin(q), .25)], .75, ST, rr)
            forgo(rr, 90 * k / N, 15, 2); render(f'{KI}v/rotor_{k:02d}.png')
    else:
        px = 4
        for k in range(N):
            W_, H_ = 14, 38; root = reset((W_ * px, H_ * px), px, (0, 0), elev=7, samples=smp)
            DK = mat('toll', '#2b323b', .3, .1, coat=.7); YE = mat('sarga', '#f2b233', .4, coat=.4); rr = bpy.data.objects.new('forog', None); bpy.context.scene.collection.objects.link(rr)
            for j in range(3): lapat(rr, j * 120, 2.5, 16.5, 3.6, 2.6, DK, YE, .15, 0, 38, 16, axis='X')
            forgo(rr, 120 * k / N, 34, 0); pp = bpy.data.objects.new('gep', None); bpy.context.scene.collection.objects.link(pp); rr.parent = pp; pp.rotation_euler = (0, 0, math.radians(-166)); render(f'{KI}v/prop_{k:02d}.png')
