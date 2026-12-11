"""A fő köteg: a réteg 8 moduljának megvalósítása + az 53 játékdarab átírása (Batch API, Opus 5.5)."""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
D = os.path.dirname(os.path.abspath(__file__)); R = lambda n: open(os.path.join(D, n), encoding='utf-8').read()

SYS = [{'type': 'text', 'text': R('SZABALYOK.md')},
       {'type': 'text', 'text': '=== A KOMPATIBILITÁSI RÉTEG SZERZŐDÉSE (kötelező nyilvános felület; a játékkód csak ezt használhatja, a réteg pontosan ezt valósítja meg) ===\n' + R('szerzodes.md')},
       {'type': 'text', 'text': R('terkep.md'), 'cache_control': {'type': 'ephemeral'}}]

MODULOK = {
    'Js': ('Assets/BR2/Three/Js.cs', 'JS-szerű segédek, JsObj, időzítő (a BR2Main Update-jéből léptetve), localStorage (PlayerPrefs, JSON-szöveggel), JSON (Unity-n belül működő saját JSON-olvasó/-író, JsObj/List/double/string/bool/null), console.'),
    'Core': ('Assets/BR2/Three/ThreeCore.cs', 'a matematikai típusok (three.js-algoritmusokkal: Matrix4.compose/decompose/makeRotation*, Quaternion.setFromEuler/slerp, Euler sorrendek), Object3D-fa saját Unity GameObject-tel, a jobb→bal sodrású átváltás egyetlen helyen (pozíció z tükrözés, forgatás: (x,y,z,w) → (-x,-y,z,w) kvaternió, háló: csúcs z tükrözés + háromszög-körüljárás megfordítása), matrixAutoUpdate/updateMatrixWorld, visible, renderOrder, frustumCulled, layers, InstancedMesh (Graphics.RenderMeshInstanced vagy GPU-instancing anyag), Points, Line, Sprite (kamera felé forduló négyszög), fények (URP), Raycaster (saját háromszög-metszés a three.js szerint, a Unity-fizika nélkül).'),
    'Geometry': ('Assets/BR2/Three/ThreeGeometry.cs', 'BufferGeometry (attribútumok, index, groups, translate/rotateX/Y/Z/scale/applyMatrix4, computeVertexNormals, toNonIndexed, clone, dispose, boundingBox/Sphere) és a Unity Mesh-be töltés (32 bites index, színek, uv, uv2), minden használt geometria a three.js r16x forráskódjával azonos algoritmussal (Box, Plane, Circle, Ring, Sphere, Cylinder, Cone, Capsule, Torus, Lathe, Tube, Shape, Extrude a háromszögelővel (Earcut), Icosahedron/Octahedron/Dodecahedron (Polyhedron), Edges), görbék, BufferGeometryUtils.mergeGeometries/mergeVertices.'),
    'Material': ('Assets/BR2/Three/ThreeMaterial.cs', 'anyagok URP-re (Lit/Unlit/Particles), átlátszóság, side (Cull mód), depthWrite/depthTest, blending (Additive), vertexColors, polygonOffset, alphaTest, emissive, map/normalMap/roughnessMap, onBeforeCompile csonk BR2-TODO-val; textúrák (CanvasTexture a Canvas2D-ből, DataTexture, TextureLoader a Resources-ból / StreamingAssets-ből), wrap, repeat/offset, colorSpace (sRGB), mipmap, anisotropy; ShaderMaterial: uniforms szótár → Material.SetFloat/SetVector/SetColor/SetTexture/SetMatrix, a shadert név alapján keresi (Shader.Find("BR2/<név>")).'),
    'Canvas2D': ('Assets/BR2/Three/Canvas2D.cs', 'a teljes HTML Canvas 2D API SkiaSharp-pal (SKSurface/SKCanvas/SKPaint/SKPath/SKShader): állapotverem save/restore, transzformációk, útvonalak (arc, ellipse, roundRect, quadratic/bezier), fill/stroke/clip, fillRect/strokeRect/clearRect, gradiensek, setLineDash, lineCap/Join, globalAlpha, globalCompositeOperation (SKBlendMode), shadowBlur/Color, szöveg (font CSS-szöveg értelmezése: súly, méret px, család; textAlign, textBaseline, fillText/strokeText maxWidth-tel, measureText), drawImage (másik vászonból / textúrából), getImageData/putImageData ha a leltárban van; CSS-színek (névvel, #rgb, #rrggbb, rgb(), rgba(), hsl(), hsla()); a kész kép Texture2D-be (sRGB, a three.js flipY szerinti tájolással).'),
    'WebAudio': ('Assets/BR2/Three/WebAudio.cs', 'a WebAudio-gráf saját szintetizátorként: AudioContext (currentTime a DSP-időből), csomópontok (Oscillator sine/square/sawtooth/triangle, Gain, BiquadFilter a WebAudio-képletekkel, BufferSource loop-pal és playbackRate-tel, StereoPanner, Destination), AudioParam időzítés (setValueAtTime, linear/exponentialRampToValueAtTime, setTargetAtTime, cancelScheduledValues) mintapontos számítással, a gráf kiértékelése egy AudioSource OnAudioFilterRead-jében, szálbiztosan (a főszálról érkező parancsok sorban).'),
    'Tour': ('Assets/BR2/Three/Tour.cs', 'a séta-motor (T) és az XRP: Unity XR Origin (OpenXR), fejkamera, a két kéz (XR Hands: XRHandSubsystem, a joint-nevek leképezése: thumb-tip, index-finger-tip, …) és a kontrollerek (InputDevices: trigger, grip, thumbstick, haptika), sugár-találat a userData.xr-es objektumokra az XRP.extra halmazból (a réteg Raycasterével), a hover/move/down/up/click/drag hívások PONTOSAN a mellékelt séta-motor kód sorrendje és feltételei szerint (csippentés kézzel: hüvelyk- és mutatóujjhegy < 0,028 m; kontrollerrel a ravasz), xrPulse (haptika), a BR2Main MonoBehaviour: jelenet, a játék indítása (G.Load_*() a fájlsorrendben, majd ZephyrWorld.open), képkockánkénti frissítés, időzítő léptetése.'),
    'Dom': ('Assets/BR2/Three/Dom.cs', 'a DOM-csonk: document.createElement("canvas") → HtmlCanvas (Canvas2D), a többi elem üres csonk, ami nem dob kivételt, és egyszer naplózza: BR2-TODO (2D felület).'),
}


def impl_req(k, path, mit):
    user = (f"MEGVALÓSÍTÁS: a réteg `{path}` fájlja.\nÍrd meg a szerződésben szereplő TELJES nyilvános felületet működő kóddal (a NotImplementedException helyett valódi megvalósítás). "
            f"A nyilvános felület (nevek, aláírások, típusok) PONTOSAN a szerződés szerinti maradjon – szabad belső (private/internal) segédeket hozzáadni. Teendő: {mit}\n"
            "Ha a fájl túl hosszú lenne egy blokkhoz, oszd több fájlra ugyanabban a mappában (`partial` osztályokkal), mindegyik saját `// FILE:` fejléccel.")
    return {'custom_id': 'reteg-' + k, 'params': {'model': 'claude-opus-5-5', 'max_tokens': 128000, 'output_config': {'effort': 'medium'},
                                                  'system': SYS, 'messages': [{'role': 'user', 'content': user}]}}


def game_req(d):
    kod = re.sub(r'[^0-9a-z]', '', d['file'].split('-')[0].lower())
    nev = d['file'][:-3].replace('-', '_')
    if d['of'] == 1:
        hova = f"Kimenet: `Assets/BR2/Game/G_{nev}.cs`, benne `Load_{kod}()`."
    else:
        hova = (f"Ez a fájl {d['of']} darabból áll, ez a {d['part']}. darab (eredeti sorok: {d['first_line']}–{d['last_line']}). "
                f"Kimenet: `Assets/BR2/Game/G_{nev}_{d['part']}.cs`, a fájlszintű végrehajtható utasítások ebben a darabban `Load_{kod}_{d['part']}()` metódusba kerülnek"
                + (f"; ebbe a darabba írd meg a `Load_{kod}()` metódust is, ami sorban hívja a `Load_{kod}_1()` … `Load_{kod}_{d['of']}()` metódusokat." if d['part'] == 1 else '.')
                + " A darab határán kezdődő vagy végződő, félbevágott szerkezet (ha van) a G osztály része marad; ne zárd és ne nyisd újra a JS IIFE-t.")
    user = (f"ÁTÍRÁS: `{d['file']}` → C# (a `public static partial class G` része, névtér `Zephyr.BR2.Game`). {hova}\n"
            "Sorról sorra, teljesen, semmit nem kihagyva; minden szám, szöveg és magyar megjegyzés marad. Csak a szerződés rétegét és a térképen szereplő G-tagokat használd.\n\n"
            f"=== EREDETI JS ({d['file']}, {d['part']}/{d['of']}) ===\n" + d['text'])
    return {'custom_id': f"jatek-{d['file'][:-3]}-{d['part']}", 'params': {'model': 'claude-opus-5-5', 'max_tokens': 128000, 'output_config': {'effort': 'low'},
                                                                         'system': SYS, 'messages': [{'role': 'user', 'content': user}]}}


if __name__ == '__main__':
    reqs = [impl_req(k, p, m) for k, (p, m) in MODULOK.items()] + [game_req(d) for d in json.load(open(os.path.join(D, 'darabok.json'), encoding='utf-8'))]
    json.dump(reqs, open(os.path.join(D, 'koteg_keresek.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print('kérés:', len(reqs))
    if len(sys.argv) > 1 and sys.argv[1] == 'kuld':
        b = api.batch_create(reqs)
        open(os.path.join(D, 'koteg_id.txt'), 'w').write(b['id'])
        print('köteg elküldve:', b['id'], b.get('processing_status'))
