import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
D = os.path.dirname(os.path.abspath(__file__))
R = lambda n: open(os.path.join(D, n), encoding='utf-8').read()

system = [{'type': 'text', 'text': R('SZABALYOK.md')}]
user = f"""ELSŐ LÉPÉS: A KOMPATIBILITÁSI RÉTEG SZERZŐDÉSE (csak a nyilvános felület).

Készítsd el a `Zephyr.BR2.Three` réteg TELJES nyilvános felületét C#-ban: minden osztály, mező, tulajdonság, konstruktor és metódus aláírása, amit a játékkód (lent: a használati leltár) igényel – a metódustörzsek helyén `{{ throw new System.NotImplementedException(); }}` vagy egyszerű mezők.
Ez lesz a közös szerződés: később párhuzamosan, egymástól függetlenül készül (a) a réteg megvalósítása modulonként, (b) a 37 játékfájl átírása. Ezért legyen pontos, teljes és egyértelmű; minden publikus tag mellett egy rövid magyar `///` megjegyzés arról, mit tud és mi a JS-megfelelője, ahol nem nyilvánvaló.

Modulok (külön fájlokba, mindegyik `// FILE:` fejléccel):
1. `Assets/BR2/Three/Js.cs` – `static class Js` (using static-kal használva): JS-szerű segédek (setTimeout/clearTimeout/setInterval, performance.now, JSON, localStorage, console, Math-megfelelők, typeof-szerű segédek), `JsObj` dinamikus objektum, `JsArray`-segédek ha kell.
2. `Assets/BR2/Three/ThreeCore.cs` – `public static partial class THREE`: Vector2/3/4, Quaternion, Euler, Matrix3/4, Color (CSS-szín és hex szám), Box3, Plane, Ray, Raycaster, MathUtils, Object3D, Group, Scene, Mesh, InstancedMesh, Points, Line, LineSegments, Sprite, PointLight, DirectionalLight, konstansok (DoubleSide stb.), a koordináta-átváltás egyetlen helye, a Unity GameObject-szinkron.
3. `Assets/BR2/Three/ThreeGeometry.cs` – BufferGeometry, BufferAttribute, Float32BufferAttribute, InstancedBufferAttribute/Geometry, minden használt *Geometry, Shape/Path/ShapeGeometry/ExtrudeGeometry/LatheGeometry/TubeGeometry, görbék (CatmullRomCurve3, SplineCurve, QuadraticBezierCurve3), BufferGeometryUtils.
4. `Assets/BR2/Three/ThreeMaterial.cs` – anyagok, textúrák (CanvasTexture, DataTexture, TextureLoader), ShaderMaterial-híd (uniforms szótár), keverési módok.
5. `Assets/BR2/Three/Canvas2D.cs` – `Canvas2D`, `HtmlCanvas`, gradiens, TextMetrics (SkiaSharp fölött).
6. `Assets/BR2/Three/WebAudio.cs` – AudioContext, AudioParam, Oscillator/Gain/BiquadFilter/BufferSource/StereoPanner/AudioBuffer stb.
7. `Assets/BR2/Three/Tour.cs` – a séta-motor (T) és az XR-bemenet (XRP) Unity-megfelelője, a userData.xr interakciós szerződéssel, a kézforrás-mezőkkel (jp, palmC, wristJ, handDir, tip, src.gamepad, hand), és egy `BR2Main : MonoBehaviour` belépési pont, ami létrehozza a jelenetet, és képkockánként hívja a játék frissítő listáját.
8. `Assets/BR2/Three/Dom.cs` – a böngészős DOM minimális csonkja (document.createElement("canvas") a Canvas2D-hez, a többi csonk).

A legvégén egy rövid `// MEGJEGYZÉS:` blokk: a játékfájlok átírójának szóló 10–20 soros útmutató a réteg használatáról (JS-minta → C#-minta párok: tömbök/forEach/map, Float32Array, Set/Map, objektum-literálok, nyílfüggvények, opcionális láncolás, || alapérték, sablon-sztring, try/catch).

=== HASZNÁLATI LELTÁR 1 (three.js) ===
{R('leltar.md')}

=== HASZNÁLATI LELTÁR 2 (canvas, hang, T, böngésző) ===
{R('leltar2.md')}

=== A SÉTA-MOTOR XR-BEMENETE (eredeti JS-részlet, ezt kell utánozni) ===
{R('xrp_minta.js')}
"""
params = {'model': 'claude-opus-5-5', 'max_tokens': 128000, 'output_config': {'effort': 'medium'}, 'system': system,
          'messages': [{'role': 'user', 'content': user}]}
txt, u, stop, usd = api.call_stream(params, 'fazis1-szerzodes')
open(os.path.join(D, 'fazis1_kimenet.md'), 'w', encoding='utf-8').write(txt)
print('stop:', stop, '| usage:', u, '| USD:', round(usd, 3), '| eddig összesen:', round(api.osszes(), 3))
