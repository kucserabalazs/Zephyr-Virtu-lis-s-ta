#!/bin/bash
# resz.sh <Metódus> [várakozás mp] – a futó próbában megnyit egy részt, vár, kigyűjti az új hibákat, és képet készít
B="$HOME/mnt/BALATONI_UDULES.hu/BALATON_REGATTA_2.0/Bridge"; L="$B/../unity/Logs/Editor.log"; cd "$B"
P=$(wc -c < "$L"); ZB_TIMEOUT=40 bash zb.sh method "BR2Diag.$1" >/dev/null; sleep ${2:-20}
ZB_TIMEOUT=30 bash zb.sh method BR2Diag.Kep >/dev/null; sleep 2; f=$(ls -t ../BR2_kep_*.jpg | head -1); mv "$f" "../kepek_proba/$1.jpg"
tail -c +$P "$L" > /tmp/resz.txt
grep -m3 "BR2NYIT\|BR2KEP" /tmp/resz.txt
python3 - <<'P'
import re
t=open('/tmp/resz.txt',encoding='utf-8',errors='replace').read().split('\n'); seen={}
for i,l in enumerate(t):
    if re.search(r'(Exception|BR2.*hiba|^world )',l) and 'OpenXR' not in l:
        k=l.strip()[:170]
        if k in seen: seen[k][0]+=1; continue
        seen[k]=[1,[x.strip() for x in t[i+1:i+16] if 'Assets/BR2' in x][:4]]
print("HIBÁK:",len(seen))
for k,(n,f) in list(seen.items())[:20]:
    print(f"[{n}x] {k}"); [print("    ",x[:200]) for x in f]
P
