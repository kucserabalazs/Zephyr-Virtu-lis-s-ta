from wk import *
k=WK(480,320,5); t0=time.time(); k.pump(2)
while time.time()-t0<200:
    r=k.js("(()=>{ window.__ora&&__ora(16); return window.__sakk?[__sakk.kesz]:null; })()")
    if r and r[0]: break
    k.pump(.1)
print('betöltve',r); k.js("(()=>{ __sakk.G.be=1; __sakk.w.mel.lep=()=>false; const v=__sakk.v; v.__r=v.rajz.bind(v); v.rajz=()=>{ v.kamera(); }; return 1; })()"); k.js("__fut(.5)")
K="p-p p-n p-b n-p n-n n-b b-p b-n b-b q-p r-p p-q p-r n-q n-r b-q b-r q-n q-b r-n r-b q-r q-q r-r r-q k-p k-n k-b k-r k-q q-k r-k b-k n-k p-k".split(); L=[]
for q in K:
    k.js("(()=>{ __sakk.bemutat('%s','w'); return 1; })()"%q); k.js("__fut(.15)")
    for t in (1.6,3.2,4.8):
        k.js("(()=>{ let n=0; while(__sakk.HC.megy&&__sakk.HC.t<%f&&n++<400) __ora(33.3); return __sakk.HC.t; })()"%t); fn='/tmp/wk_%s_%.1f.jpg'%(q,t); k.kep(fn) and L.append(fn)
    k.js("(()=>{ __sakk.befejez(); return 1; })()"); k.js("__fut(.2)")
print('képek',len(L),'idő %.0f'%(time.time()-t0)); print('napló:',[x for x in k.log if 'Oscillator' not in x][:12])
open('/tmp/wk_lista.txt','w').write('\n'.join(L))
k.js("(()=>{ document.querySelector('.gm-vissza').click(); return 1; })()"); k.js("__fut(.6)"); k.pump(.5); print('kilépés',k.js("[document.querySelector('.sakk-gl')&&document.querySelector('.sakk-gl').style.display]"))
