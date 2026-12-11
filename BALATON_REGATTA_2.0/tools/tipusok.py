import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
from koteg import SYS
D = os.path.dirname(os.path.abspath(__file__)); R = lambda n: open(os.path.join(D, n), encoding='utf-8').read()
user = f"""TÍPUS-EGYEZTETÉS. A játék 53 darabja párhuzamosan, egymástól függetlenül készült, ezért néhány darab olyan G-beli osztályra hivatkozik, amit senki nem definiált (lent: a hiányzó típusok, minden előfordulásukkal és a rajtuk használt tagokkal), és több darab ugyanarra a JS-objektumra más-más nevű osztályt hozott létre (lent: a már definiált osztályok listája).

Írd meg az `Assets/BR2/Game/G_Tipusok.cs` fájlt (`namespace Zephyr.BR2.Game`, `public static partial class G` beágyazott osztályaiként), amely MINDEN hiányzó típust definiál:
- Ha a hiányzó típus ugyanazt a JS-objektumot jelenti, mint egy már definiált osztály (pl. a versenyhajó: VrBoat / VrBoatSt / VrBoatState), akkor a hiányzó típus legyen annak leszármazottja (`public class VrBoatSt : VrBoat {{ }}` csak akkor, ha a már definiált osztály nem `sealed`; ha `sealed`, írd meg önálló osztályként a használt tagok uniójával), és írd a sor végére megjegyzésben: `// EGYEZTETÉS: azonos a(z) X osztállyal`.
- Egyébként önálló osztály a használt tagok UNIÓJÁVAL, a JS-ben szokásos típusokkal (szám → double, szöveg → string, logikai → bool, 3D-objektum → THREE.Object3D/Group/Mesh, ismeretlen alakú → JsObj, függvény → Action/Func a használat szerint).
- `dynamic_S`, `dynamicVenue`, `dynamicRival` jellegű nevek az átíró elírásai (a „dynamic” szó odaragadt): ezekhez is definiáld a nevet a fenti szabály szerint.
- Csak a hiányzó típusokat definiáld, a meglévőket ne írd újra. Tömören, teljesen.

=== HIÁNYZÓ TÍPUSOK (használat) ===
{R('tipus_felmeres.md')}

=== A JÁTÉKFÁJLOKBAN MÁR DEFINIÁLT OSZTÁLYOK (név (fájl): tag:típus) ===
{R('osztalyok.md')}
"""
params = {'model': 'claude-opus-5-5', 'max_tokens': 64000, 'output_config': {'effort': 'medium'}, 'system': SYS, 'messages': [{'role': 'user', 'content': user}]}
txt, u, stop, usd = api.call_stream(params, 'tipusok-1')
open(os.path.join(D, 'tipusok_kimenet.md'), 'w', encoding='utf-8').write(txt)
print('stop:', stop, '| ki:', u.get('output_tokens'), u.get('output_tokens_details'), '| USD:', round(usd, 3), '| összesen:', round(api.osszes(), 3))
