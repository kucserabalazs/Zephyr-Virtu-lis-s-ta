from wk import *
k=WK(640,400,6); t0=time.time(); k.pump(2)
print(k.js("(()=>{ const c=document.createElement('canvas'),g=c.getContext('webgl2'); if(!g) return 'nincs webgl2'; const e=g.getExtension('WEBGL_debug_renderer_info'); return [navigator.userAgent,g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER),g.getSupportedExtensions().length,!!g.getExtension('EXT_color_buffer_float'),!!g.getExtension('EXT_color_buffer_half_float'),typeof createImageBitmap]; })()"))
while time.time()-t0<200:
    r=k.js("(()=>{ window.__ora&&__ora(16); return window.__sakk?[__sakk.kesz]:null; })()"); 
    if r and r[0]: break
    k.pump(.1)
print('betöltve %.1f mp'%(time.time()-t0),r); print('\n'.join(k.log[:20]))
if r and r[0]:
    k.js("(()=>{ __sakk.G.be=1; const v=__sakk.v; v.__r=v.rajz.bind(v); v.rajz=()=>{ v.kamera(); }; return 1; })()"); k.js("__fut(1.2)"); k.kep('/tmp/wk1.jpg'); print(k.js("[__sakk.v.pw,__sakk.v.ph,__sakk.v.hdr,__sakk.w.lep]"))
