# Zephyr fejléc – közös modellező és képkészítő segédek (Blender / bpy). 1 egység = 1 „hajóegység” (a régi rajz mértéke), X előre, Z fel, a néző −Y felől néz.
import bpy, bmesh, math, os
from mathutils import Vector, Matrix
TEX = '/home/claude/munka/tex/'; KI = '/home/claude/munka/ki/'

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1.0,)

def reset(res=(400, 400), px=3.0, center=(0, 0), elev=6.0, samples=64, sun=4.6, sunrot=(54, 0, -56), world=1.0, exposure=0.0):
    """res: képpont, px: képpont/egység, center: a kép közepe (egységben, x és z), elev: enyhe felülnézet fokban"""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.device = 'CPU'; c.samples = samples; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.use_adaptive_sampling = True; c.adaptive_threshold = .015
    c.max_bounces = 8; c.transparent_max_bounces = 16; c.transmission_bounces = 8; c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 6
    s.render.film_transparent = True; s.cycles.film_transparent_glass = True; c.pixel_filter_type = 'BLACKMAN_HARRIS'; c.filter_width = 1.3
    s.render.resolution_x, s.render.resolution_y = res; s.render.resolution_percentage = 100
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.color_depth = '8'
    s.render.threads_mode = 'FIXED'; s.render.threads = 2; s.render.use_persistent_data = True
    s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.view_settings.exposure = exposure
    # kamera: párhuzamos vetítés
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = max(res) / px; cam.clip_end = 3000
    o = bpy.data.objects.new('cam', cam); s.collection.objects.link(o); e = math.radians(elev)
    fwd = Vector((0, math.cos(e), -math.sin(e))); up = Vector((0, math.sin(e), math.cos(e))); right = Vector((1, 0, 0))
    o.matrix_world = Matrix(((right.x, up.x, -fwd.x, 0), (right.y, up.y, -fwd.y, 0), (right.z, up.z, -fwd.z, 0), (0, 0, 0, 1)))
    o.location = right * center[0] + up * center[1] - fwd * 800; s.camera = o
    # nap (balról, felülről, a néző háta mögül) és égbolt
    l = bpy.data.lights.new('nap', 'SUN'); l.energy = sun; l.angle = math.radians(2.5); l.color = (1.0, .955, .88)
    lo = bpy.data.objects.new('nap', l); lo.rotation_euler = [math.radians(a) for a in sunrot]; s.collection.objects.link(lo)
    w = bpy.data.worlds.new('eg'); s.world = w
    try: w.use_nodes = True
    except Exception: pass
    nt = w.node_tree; nt.nodes.clear()
    tc = nt.nodes.new('ShaderNodeTexCoord'); sx = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'], sx.inputs[0])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -1; mr.inputs['From Max'].default_value = 1; nt.links.new(sx.outputs['Z'], mr.inputs['Value'])
    cr = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(mr.outputs[0], cr.inputs[0]); el = cr.color_ramp.elements
    while len(el) > 1: el.remove(el[-1])
    el[0].position = 0; el[0].color = lin('#10303f')
    for pos, col in ((.44, '#1f5468'), (.492, '#5f93a6'), (.505, '#e9f1f5'), (.56, '#c3dcee'), (.72, '#7fb0dc'), (1, '#3f7fc4')): q = el.new(pos); q.color = lin(col)
    # felhők: lágy fehér foltok, hogy a fényes felületeken legyen mit tükrözni
    ns = nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 3.2; ns.inputs['Detail'].default_value = 5; nt.links.new(tc.outputs['Generated'], ns.inputs['Vector'])
    cl = nt.nodes.new('ShaderNodeMapRange'); cl.inputs['From Min'].default_value = .5; cl.inputs['From Max'].default_value = .66; nt.links.new(ns.outputs[0], cl.inputs['Value'])
    up2 = nt.nodes.new('ShaderNodeMapRange'); up2.inputs['From Min'].default_value = .02; up2.inputs['From Max'].default_value = .2; nt.links.new(sx.outputs['Z'], up2.inputs['Value'])
    ml = nt.nodes.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; nt.links.new(cl.outputs[0], ml.inputs[0]); nt.links.new(up2.outputs[0], ml.inputs[1])
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; nt.links.new(ml.outputs[0], mx.inputs['Factor']); nt.links.new(cr.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = (1.25, 1.25, 1.22, 1)
    bg = nt.nodes.new('ShaderNodeBackground'); bg.inputs['Strength'].default_value = world; nt.links.new(mx.outputs[2], bg.inputs['Color'])
    ou = nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(bg.outputs[0], ou.inputs[0])
    root = bpy.data.objects.new('root', None); s.collection.objects.link(root)
    return root

_M = {}
def mat(name, color='#ffffff', rough=.4, metal=0.0, coat=0.0, coat_rough=.04, emit=None, power=0.0, trans=0.0, ior=1.45, sheen=0.0, tex=None, spec=.5, sub=0.0, bump=None, bump_k=.3, alpha=None):
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree; b = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if b is None:
        nt.nodes.clear(); b = nt.nodes.new('ShaderNodeBsdfPrincipled'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(b.outputs[0], o.inputs[0])
    I = b.inputs
    I['Base Color'].default_value = lin(color) if isinstance(color, str) else color
    I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['IOR'].default_value = ior
    I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = coat_rough; I['Specular IOR Level'].default_value = spec
    I['Transmission Weight'].default_value = trans; I['Sheen Weight'].default_value = sheen
    if sub: I['Subsurface Weight'].default_value = sub; I['Subsurface Radius'].default_value = (1.0, .45, .25); I['Subsurface Scale'].default_value = .6
    if emit: I['Emission Color'].default_value = lin(emit); I['Emission Strength'].default_value = power
    def img(path, cs='sRGB'):
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path, check_existing=True); t.image.colorspace_settings.name = cs; t.extension = 'EXTEND'; t.interpolation = 'Cubic'; return t
    if tex: t = img(tex); nt.links.new(t.outputs['Color'], I['Base Color'])
    if bump: t = img(bump, 'Non-Color'); bn = nt.nodes.new('ShaderNodeBump'); bn.inputs['Strength'].default_value = bump_k; bn.inputs['Distance'].default_value = .5; nt.links.new(t.outputs['Color'], bn.inputs['Height']); nt.links.new(bn.outputs[0], I['Normal'])
    if alpha: t = img(alpha, 'Non-Color'); nt.links.new(t.outputs['Color'], I['Alpha'])
    return m

def glass(name, tint='#8fb8d2', rough=.0, dark=.35, refl=1.0):
    """vékony üveg: tükröz (Fresnel) és átlátszó, enyhe színnel"""
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial')
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); c = lin(tint); tr.inputs[0].default_value = tuple(1 - (1 - x) * dark for x in c[:3]) + (1,)
    gl = nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = rough + .02; gl.inputs['Color'].default_value = (refl, refl, refl, 1)
    fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs[0].default_value = 1.6
    ad = nt.nodes.new('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = 1.6; ad.inputs[2].default_value = .035; nt.links.new(fr.outputs[0], ad.inputs[0])
    mx = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(ad.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0])
    return m

def mask_mat(name, a, b, mask):
    """két anyag egy maszk-kép szerint keverve (fekete = a, fehér = b) – pl. festés és üveg ugyanazon a héjon"""
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial')
    def copy(src):
        mp = {}
        for n in src.node_tree.nodes:
            if n.type == 'OUTPUT_MATERIAL': continue
            k = nt.nodes.new(n.bl_idname); mp[n] = k
            for p in n.bl_rna.properties:
                if p.is_readonly or p.identifier in ('name', 'label', 'parent', 'select', 'location', 'width', 'height', 'color', 'use_custom_color', 'show_options', 'show_preview', 'hide', 'mute', 'show_texture', 'location_absolute', 'warning_propagation'): continue
                try: setattr(k, p.identifier, getattr(n, p.identifier))
                except Exception: pass
            for i, q in enumerate(n.inputs):
                if hasattr(q, 'default_value') and i < len(k.inputs):
                    try: k.inputs[i].default_value = q.default_value
                    except Exception: pass
        so = None
        for l in src.node_tree.links:
            if l.to_node.type == 'OUTPUT_MATERIAL': so = mp[l.from_node].outputs[l.from_socket.identifier] if False else [q for q, r in zip(mp[l.from_node].outputs, l.from_node.outputs) if r == l.from_socket][0]; continue
            fs = [q for q, r in zip(mp[l.from_node].outputs, l.from_node.outputs) if r == l.from_socket][0]; ts = [q for q, r in zip(mp[l.to_node].inputs, l.to_node.inputs) if r == l.to_socket][0]; nt.links.new(fs, ts)
        return so
    sa, sb = copy(a), copy(b)
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(mask, check_existing=True); t.image.colorspace_settings.name = 'Non-Color'; t.extension = 'EXTEND'
    mx = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(t.outputs['Color'], mx.inputs[0]); nt.links.new(sa, mx.inputs[1]); nt.links.new(sb, mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0])
    return m

def obj(name, verts, faces, m=None, smooth=True, sub=0, parent=None, uv=None, solid=0.0, crease=None, bevel=0.0):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in verts], [], faces); me.validate(); me.update()
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    if m: (me.materials.append(m) if not isinstance(m, (list, tuple)) else [me.materials.append(x) for x in m])
    if uv:   # oldalnézeti kép-vetítés: uv = (x0, z0, szélesség, magasság) vagy függvény(v) -> (u, v)
        ul = me.uv_layers.new(name='UVMap'); vs = me.vertices
        for li in me.loops:
            p = vs[li.vertex_index].co; ul.data[li.index].uv = uv(p) if callable(uv) else ((p.x - uv[0]) / uv[2], (p.z - uv[1]) / uv[3])
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = smooth
    if bevel: q = ob.modifiers.new('b', 'BEVEL'); q.width = bevel; q.segments = 3; q.limit_method = 'ANGLE'; q.angle_limit = math.radians(40); q.harden_normals = False
    if sub: q = ob.modifiers.new('s', 'SUBSURF'); q.levels = sub; q.render_levels = sub
    if solid: q = ob.modifiers.new('v', 'SOLIDIFY'); q.thickness = solid; q.offset = 0
    if parent: ob.parent = parent
    return ob

def loft(name, rings, m, closed=True, caps=(True, True), **k):
    n = len(rings[0]); V = [p for r in rings for p in r]; F = []
    for i in range(len(rings) - 1):
        for j in range(n if closed else n - 1): a = i * n + j; b = i * n + (j + 1) % n; F.append((a, b, b + n, a + n))
    if caps[0]: F.append(tuple(range(n)))
    if caps[1]: F.append(tuple((len(rings) - 1) * n + j for j in range(n)))
    return obj(name, V, F, m, **k)

def sheet(name, f, nu, nv, m, **k):
    V = [f(i / nu, j / nv) for i in range(nu + 1) for j in range(nv + 1)]
    F = [(i * (nv + 1) + j, (i + 1) * (nv + 1) + j, (i + 1) * (nv + 1) + j + 1, i * (nv + 1) + j + 1) for i in range(nu) for j in range(nv)]
    return obj(name, V, F, m, **k)

def tube(name, pts, r, m, parent=None, taper=None, cyclic=False, smooth_pts=False, res=6):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 3; cu.use_fill_caps = True
    if smooth_pts:
        sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1); cu.resolution_u = res
        for q, p in zip(sp.bezier_points, pts): q.co = p; q.handle_left_type = q.handle_right_type = 'AUTO'
        if taper:
            for q, w in zip(sp.bezier_points, taper): q.radius = w
    else:
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for i, p in enumerate(pts): sp.points[i].co = (*p, 1); sp.points[i].radius = taper[i] if taper else 1
    sp.use_cyclic_u = cyclic; ob = bpy.data.objects.new(name, cu); cu.materials.append(m); bpy.context.scene.collection.objects.link(ob)
    if parent: ob.parent = parent
    return ob

def box(name, c, s, m, bevel=.3, rot=(0, 0, 0), parent=None, smooth=True):
    x, y, z = s[0] / 2, s[1] / 2, s[2] / 2; V = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
    F = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    o = obj(name, V, F, m, smooth=smooth, bevel=bevel); o.location = c; o.rotation_euler = [math.radians(a) for a in rot]
    if parent: o.parent = parent
    return o

def ball(name, c, r, m, parent=None, seg=24, rot=(0, 0, 0), cut=None):
    r = r if isinstance(r, (tuple, list)) else (r, r, r); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(8, seg // 2), radius=1)
    if cut is not None: bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, cut), plane_no=(0, 0, 1), clear_inner=True)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.scale = r; o.location = c; o.rotation_euler = [math.radians(a) for a in rot]
    if parent: o.parent = parent
    return o

def cyl(name, a, b, r, m, parent=None, r2=None, seg=28, bevel=0.0):
    a, b = Vector(a), Vector(b); d = b - a; L = d.length; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=L); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m)
    for p in me.polygons: p.use_smooth = len(p.vertices) == 4
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.matrix_world = Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    if bevel: q = o.modifiers.new('b', 'BEVEL'); q.width = bevel; q.segments = 2; q.limit_method = 'ANGLE'
    if parent: mw = o.matrix_world.copy(); o.parent = parent; o.matrix_world = mw
    return o

def limb(name, pts, rad, m, parent=None):
    """végtag: ízületről ízületre vastagodó-vékonyodó, gömbvégű cső"""
    os_ = [tube(name, pts, 1.0, m, parent, taper=rad, smooth_pts=False)]
    for p, r in zip(pts, rad): os_.append(ball(name + 'g', p, r, m, parent, seg=14))
    return os_

def yaw(root, deg): root.rotation_euler = (0, 0, math.radians(-deg))    # 0: jobbra néz, 90: orral a néző felé, 180: balra néz

def render(path):
    bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True)
