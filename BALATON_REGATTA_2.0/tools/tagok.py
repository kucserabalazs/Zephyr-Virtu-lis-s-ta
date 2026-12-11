import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import api
from koteg import SYS
D = os.path.dirname(os.path.abspath(__file__)); R = lambda n: open(os.path.join(D, n), encoding='utf-8').read()
user = f"""TAG-EGYEZTETÉS. A párhuzamosan átírt darabok olyan tagokat használnak az alábbi osztályokon, amelyeket az osztály definiáló darabja nem vett fel. A `VRR` (és a `var S = VRR;` álnév) a JS-ben `const VRR = {{}}` – mezői a játék során bővülnek; most új osztály lesz: `public class VrrState : JsObj` (a JsObj nem lesz lezárt, így az indexelős `VRR["x"]` hozzáférés is megmarad).

Feladat: minden osztályhoz add meg a hiányzó tagok C#-deklarációját (public mezők, kezdőérték ahol a JS-ben nyilvánvaló, egyébként alapérték), a minták alapján kikövetkeztetett típussal: szám → double; egész számláló / index → int csak ha a minták egyértelműen int-et kívánnak (pl. listaindex, `.Count`-tal vetve), egyébként double; logikai → bool; szöveg → string; THREE-objektum → a megfelelő THREE típus; lista → List<…> a minták szerinti elemtípussal; függvény → Action/Func; ha a típus nem dönthető el biztosan → JsObj (szótárszerű objektumnál) vagy object.

Kimenet PONTOSAN így, osztályonként egy kódblokk, más szöveg nélkül:
```cs
// CLASS: <osztálynév, ahogy a fejlécben áll>
public double x;
public List<VrMark> marks = new List<VrMark>();
...
```
(a `VrrState`-hez csak a tagokat írd, az osztály fejlécét én teszem köré).

=== HIÁNYZÓ TAGOK, MINTÁKKAL ===
{R('tagok_felmeres.md')}

=== A JÁTÉKFÁJLOK OSZTÁLYAI (név (fájl): tag:típus) – a típusnevek innen valók ===
{R('osztalyok.md')}
"""
params = {'model': 'claude-opus-5-5', 'max_tokens': 64000, 'output_config': {'effort': 'medium'}, 'system': SYS, 'messages': [{'role': 'user', 'content': user}]}
txt, u, stop, usd = api.call_stream(params, 'tagok-1')
open(os.path.join(D, 'tagok_kimenet.md'), 'w', encoding='utf-8').write(txt)
print('stop:', stop, '| ki:', u.get('output_tokens'), u.get('output_tokens_details'), '| USD:', round(usd, 3), '| összesen:', round(api.osszes(), 3))
