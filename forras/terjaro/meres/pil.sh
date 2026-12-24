# pil.sh ki 'a b f1,f2,…' … – valódi böngészős képkockák egy lapra
cd /home/claude/zephyr-virtu-lis-s-ta && python3 forras/tools/foglalo_verzio.py >/dev/null; cd /home/claude/build/proba; ki=$1; shift; rm -rf /tmp/pil; mkdir -p /tmp/pil; F=""
for q in "$@"; do set -- $q; timeout 200 node pillanat.js $1 $2 $3 /tmp/pil 1000 625 2>&1 | grep -v "proxy\|accounts\|allowed\|Allowed\|Use the\|^$" | head -5 | cut -c1-300; for f in ${3//,/ }; do F="$F $1--$2-$(echo $f | sed 's/^\./0./; s/\./_/')"; done; done
python3 - $ki $F <<'P'
import cv2,numpy as np,sys,os
S=[]
for f in sys.argv[2:]:
    im=cv2.imread('/tmp/pil/%s.jpg'%f)
    if im is None: print('nincs',f); continue
    im=cv2.resize(im,(900,562),interpolation=cv2.INTER_AREA); cv2.putText(im,f,(8,18),0,.5,(0,0,255),1,cv2.LINE_AA); S.append(im)
if len(S)%2: S.append(np.zeros_like(S[0]))
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(S[i:i+2]) for i in range(0,len(S),2)]),[1,86])
P
