#!/bin/bash
# wk.sh <kimenet.jpg> <szél>x<mag> "útvonal" … – Safari-motoros képek egymás mellett
xvfb-run -a -s "-screen 0 3200x2400x24 +extension GLX" /usr/bin/python3.12 "$(dirname "$0")/wk.py" "$@" 2>&1 | grep -v -i "warning\|dconf\|gtk\|libEGL\|MESA\|^$\|dbus"
python3 - <<'P'
import json,cv2,numpy as np
ki,fs=json.load(open('/tmp/wk.json')); kk=[cv2.imread(f) for f in fs]; kk=[k for k in kk if k is not None]; cel=min(620,int(2560/len(kk))-12); o=[]
for i in kk:
    k=cel/i.shape[1]; o+=[cv2.resize(i,(cel,int(i.shape[0]*k)),interpolation=cv2.INTER_AREA),np.full((int(i.shape[0]*k),12,3),120,np.uint8)]
cv2.imwrite(ki,np.hstack(o[:-1]),[1,87])
P
