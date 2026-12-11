import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
D = os.path.dirname(os.path.abspath(__file__)); R = lambda n: open(os.path.join(D, n), encoding='utf-8').read()
t = R('fazis1_kimenet.md'); cut = t.rfind('```cs\n// FILE: Assets/BR2/Three/Tour.cs'); cut = cut if cut > 0 else t.rfind('// FILE: Assets/BR2/Three/Tour.cs')
eddig = t[:cut]
user = f"""A kompatibilitási réteg szerződésének első hat fájlja elkészült (lent). A 7. (Tour.cs) félbeszakadt, a 8. (Dom.cs) és a záró útmutató hiányzik.
Írd meg TELJESEN, az első hat fájl típusaihoz pontosan illeszkedve:
- `Assets/BR2/Three/Tour.cs` (a séta-motor T és az XR-bemenet XRP, a userData.xr interakciós szerződés, a kézforrás mezői, `BR2Main : MonoBehaviour` belépési pont),
- `Assets/BR2/Three/Dom.cs`,
- a végén a `// MEGJEGYZÉS:` útmutató a játékfájlok átírójának (10–20 sor JS-minta → C#-minta).
Ugyanaz a szabály: nyilvános felület, a törzsek helyén NotImplementedException vagy egyszerű mezők.

=== HASZNÁLATI LELTÁR (canvas, hang, T, böngésző) ===
{R('leltar2.md')}

=== A SÉTA-MOTOR XR-BEMENETE (eredeti JS) ===
{R('xrp_minta.js')}

=== AZ ELSŐ HAT FÁJL ===
{eddig}
"""
params = {'model': 'claude-opus-5-5', 'max_tokens': 48000, 'output_config': {'effort': 'low'},
          'system': [{'type': 'text', 'text': R('SZABALYOK.md')}], 'messages': [{'role': 'user', 'content': user}]}
txt, u, stop, usd = api.call_stream(params, 'fazis1b-tour-dom')
open(os.path.join(D, 'fazis1b_kimenet.md'), 'w', encoding='utf-8').write(txt)
open(os.path.join(D, 'szerzodes.md'), 'w', encoding='utf-8').write(eddig + '\n' + txt)
print('stop:', stop, '| out:', u.get('output_tokens'), u.get('output_tokens_details'), '| USD:', round(usd, 3), '| összesen:', round(api.osszes(), 3))
