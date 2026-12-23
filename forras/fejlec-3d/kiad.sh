#!/bin/bash
# próbaváltozat összeállítása: képlapok + kód -> /home/claude/munka/proba/uj (8767-es kapu)
cd /home/claude/munka
[ "$1" = "kep" ] && { python3 pakol.py ${2:-1} || exit 1; }
python3 - <<'PY'
import json, shutil, os
K='/home/claude/munka/ki/lap/'; C='/home/claude/munka/proba/uj/img/fejlec/'
for k,f in json.load(open(K+'nevek.json')).items(): shutil.copyfile(K+k+'.webp', C+f)
PY
python3 beepit.py proba/uj/index.html
