"""Pótköteg: a félbeszakadt réteg-modulok (Core, Geometry, WebAudio) hiányzó részei."""
import sys, os, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
from koteg import SYS
D = os.path.dirname(os.path.abspath(__file__))
TH = os.path.join(D, 'BALATON_REGATTA_2.0/Assets/BR2/Three')
kesz = lambda pat: '\n\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(TH, pat))))

FELADAT = [
    ('Core-A', 'ThreeCore.cs', 'ThreeCore.Math.cs', 'Quaternion, Euler, Matrix3, Matrix4, Color, HSL, Box3, Sphere, Plane, Ray, Layers'),
    ('Core-B', 'ThreeCore.cs', 'ThreeCore.Objects.cs', 'Face, Intersection, Raycaster, Object3D, Group, FogBase, Fog, FogExp2, Scene, Mesh, SkinnedMesh, Coord (a jobb→bal sodrású átváltás egyetlen helye), SceneSync (a Unity GameObject-szinkron)'),
    ('Core-C', 'ThreeCore.cs', 'ThreeCore.Render.cs', 'InstancedMesh, Points, Line, LineSegments, LineLoop, Sprite, LightShadow, Light, PointLight, DirectionalLight, AmbientLight, HemisphereLight, Camera, PerspectiveCamera, OrthographicCamera, ArrayCamera – a Coord és SceneSync osztályt egy másik fájl valósítja meg, a szerződés szerinti felületükre támaszkodj'),
    ('Geo-Shape', 'ThreeGeometry*.cs', 'ThreeGeometryShape.cs', 'ShapeGeometry, ExtrudeOptions, ExtrudeGeometry (a three.js algoritmusával, Earcut-háromszögelővel), Path, ShapePoints, Shape, ShapeUtils (Earcut is), CurvePath2'),
    ('Geo-Curve', 'ThreeGeometry*.cs', 'ThreeGeometryCurves.cs', 'FrenetFrames, Curve2, Curve3, LineCurve, QuadraticBezierCurve, CubicBezierCurve, EllipseCurve, ArcCurve, SplineCurve, CatmullRomCurve3 (centripetal/chordal/catmullrom), QuadraticBezierCurve3, CubicBezierCurve3, LineCurve3, BufferGeometryUtils (mergeGeometries, mergeVertices, toTrianglesDrawMode ha a szerződésben van)'),
    ('Audio-Nodes', 'WebAudio*.cs', 'WebAudioNodes.cs', 'GainNode, OscillatorNode, BiquadFilterNode (a WebAudio-szabvány képleteivel), AudioBufferSourceNode, ConstantSourceNode, StereoPannerNode, DynamicsCompressorNode, DelayNode, WaveShaperNode, ConvolverNode'),
]
reqs = []
for cid, pat, out, mit in FELADAT:
    user = (f"MEGVALÓSÍTÁS – PÓTLÁS. A réteg modulja egy korábbi menetben félbeszakadt. Az alábbi fájl(ok) KÉSZEK, ne írd újra őket. "
            f"Írd meg a `Assets/BR2/Three/{out}` fájlt (`public static partial class THREE` stb., a szerződés szerinti névtérrel), amely PONTOSAN ezeket az osztályokat valósítja meg teljesen, működő kóddal, a szerződés nyilvános felülete szerint: {mit}.\n"
            "Csak ezeket; minden más osztályt más fájl ad. Ha egy fájlba nem fér, oszd `{név}.2.cs` stb. fájlokra. Tömören, de teljesen: minden metódus kész, nincs kihagyás.\n\n"
            f"=== A MODUL MÁR KÉSZ FÁJLJAI ===\n{kesz(pat)}")
    reqs.append({'custom_id': 'potlas-' + cid, 'params': {'model': 'claude-opus-5-5', 'max_tokens': 128000, 'output_config': {'effort': 'low'},
                                                          'system': SYS, 'messages': [{'role': 'user', 'content': user}]}})
print('kérés:', len(reqs))
if len(sys.argv) > 1 and sys.argv[1] == 'kuld':
    b = api.batch_create(reqs); open(os.path.join(D, 'koteg2_id.txt'), 'w').write(b['id']); print('elküldve:', b['id'])
