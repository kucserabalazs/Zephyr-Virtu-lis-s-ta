"""Paraméteres figurák ellenőrző képe (Cycles). nezf.py out d fok... ; figurák: bak, kerék, torony"""
import bpy, sys, math, numpy as np
from mathutils import Vector
import figurak as fg
from geo import *
out=sys.argv[1]; d=int(sys.argv[2]); which=sys.argv[3].split(','); degs=[float(x) for x in sys.argv[4].split(',')]; W,H=[int(x) for x in (sys.argv[5] if len(sys.argv)>5 else '520x760').split('x')]; zoom=[float(x) for x in sys.argv[6].split(',')] if len(sys.argv)>6 else None   # y közép, skála
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=20; sc.cycles.use_denoising=True; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground')
im=bpy.data.images.load('/home/claude/munka/gpt/sakk-hatter-01.png'); tex=nt.nodes.new('ShaderNodeTexEnvironment'); tex.image=im; nt.links.new(tex.outputs['Color'],bg.inputs['Color']); bg.inputs['Strength'].default_value=1.15
def mat(n,col,met,r,em=None):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Metallic'].default_value=met; b.inputs['Roughness'].default_value=r
    if em: b.inputs['Emission Color'].default_value=(*em,1); b.inputs['Emission Strength'].default_value=3
    return m
def mats(gold):
    g=mat('fem',(1,.60,.17) if gold else (.84,.85,.88),1,.22 if gold else .20)
    return [g,mat('navy',(.012,.035,.14),.0,.12),mat('piros',(.55,.02,.02),.0,.14),mat('rubin',(.6,.0,.03),0,.05),mat('uveg',(.02,.04,.09),0,.06),mat('kotel',(1,.60,.17) if gold else (.84,.85,.88),1,.36),mat('ko',(.23,.19,.16),0,.85),mat('level',(.05,.20,.03),0,.55),mat('sotet',(.05,.05,.06),1,.4),mat('vaszon',(.85,.80,.68),0,.7),mat('arany',(1,.60,.17),1,.22),mat('feher',(.9,.9,.9),0,.3),mat('lampa',(1,.8,.4),0,.1,(1,.72,.3))]
def obj(m,name,ml,x):
    v,n,u,k,f=m.arr(); me=bpy.data.meshes.new(name); me.from_pydata([(a[0],-a[2],a[1]) for a in v],[],[tuple(int(i) for i in t) for t in f]); me.polygons.foreach_set('use_smooth',[True]*len(f))
    for a in ml: me.materials.append(a)
    me.polygons.foreach_set('material_index',[int(k[t[0]]) for t in f]); me.normals_split_custom_set_from_vertices([(a[0],-a[2],a[1]) for a in n]); o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); o.location.x=x; return o
ALL=[]
for i,wn in enumerate(which):
    gold=not wn.endswith('E'); wn=wn.rstrip('E'); m=M(); m.join(fg.talp(d))
    if wn=='bak': m.join(fg.bak(d)); m.join(fg.bak_kotel(d))
    if wn=='kerek': m.join(fg.oszlop(d)); m.join(fg.kerek(d),T((0,fg.YC,0)))
    if wn=='torony': m.join(fg.torony(d)); m.join(fg.sziklak(d)); m.join(fg.bokor(d))
    if wn=='hullam': m.join(fg.hullamtalp(d))
    if wn=='szobor': m.join(fg.szobortalp(d))
    ALL.append(obj(m,wn,mats(gold),i*3.3)); print(wn,m.tris())
bpy.ops.mesh.primitive_plane_add(size=60); pl=bpy.context.object; pl.data.materials.append(mat('t',(.10,.05,.03),0,.18))
for a,s,z,c in [((-4,-7,9),900,2,(1,.86,.66)),((7,-5,5),300,4,(.6,.75,1))]:
    l=bpy.data.lights.new('l','AREA'); l.energy=s*1.4; l.size=z; l.color=c; lo=bpy.data.objects.new('l',l); lo.location=a; lo.rotation_euler=(Vector((3,0,2))-Vector(a)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(lo)
n=len(which); sc.render.resolution_x=W*n; sc.render.resolution_y=H; cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; yc,sk=zoom if zoom else (2.85,6.4); cam.ortho_scale=sk*max(1,n*W/H) ; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; cx=(n-1)*3.3/2
if zoom and n==1: cam.ortho_scale=sk
for k,g in enumerate(degs):
    for o in ALL: o.rotation_euler[2]=math.radians(g)
    co.location=(cx,-20,yc+3.2); co.rotation_euler=(Vector((cx,0,yc))-co.location).to_track_quat('-Z','Y').to_euler(); sc.render.filepath='%s_%d.png'%(out,k); bpy.ops.render.render(write_still=True)
