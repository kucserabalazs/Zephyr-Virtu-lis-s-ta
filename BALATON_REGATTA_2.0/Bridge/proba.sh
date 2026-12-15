#!/bin/bash
# fordítás + próbafutás a szerkesztőben + a futási hibák kigyűjtése (a Unity naplójából)
B="$HOME/mnt/BALATONI_UDULES.hu/BALATON_REGATTA_2.0/Bridge"; L="$B/../unity/Logs/Editor.log"; cd "$B"
ZB_TIMEOUT=40 bash zb.sh stop >/dev/null 2>&1
ZB_TIMEOUT=60 ZB_COMPILE=150 bash zb.sh refresh | sed -n '/--- fordítás:/,/--- híd:/p' | head -25
grep -q "^0 hiba" outbox/_compile.txt || exit 1
P=$(wc -c < "$L"); ZB_TIMEOUT=60 bash zb.sh playtest "${1:-proba}" Assets/Scenes/BR2.unity >/dev/null; sleep ${2:-40}
tail -c +$P "$L" > /tmp/futas.txt
echo "=== FUTÁSI HIBÁK (egyedi) ==="
python3 - <<'P'
import re
t=open('/tmp/futas.txt',encoding='utf-8',errors='replace').read().split('\n')
seen={}
for i,l in enumerate(t):
    if re.search(r'(Exception|BR2 betöltés hiba|BR2:.*hiba)',l) and 'OpenXR' not in l and '[XR]' not in l:
        key=l.strip()[:160]
        if key in seen: seen[key][0]+=1; continue
        frames=[x.strip() for x in t[i+1:i+14] if 'Assets/BR2' in x][:4]
        seen[key]=[1,frames]
for k,(n,fr) in list(seen.items())[:25]:
    print(f"[{n}x] {k}"); [print("     ",f[:200]) for f in fr]
P
