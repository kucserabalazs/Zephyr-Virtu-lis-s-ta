from vege import *
with bongeszo() as b:
    for n,w,h in (('390',390,664),('375',375,664),('360',360,640),('1440',1440,900)):
        g=kesz(b,w<=700,w=w,h=h); r=g.evaluate("(()=>{const e=document.querySelector('.zfb.on .dn-ref'),s=e.children,a=s[0].getBoundingClientRect(),b=s[1].getBoundingClientRect(),k=e.getBoundingClientRect(),z=document.querySelector('.zfb.on .dn-tt .zfb-btn').getBoundingClientRect();return {egySor:Math.abs(a.top-b.top)<14,kilog:b.right>k.right+1,gombAlja:Math.round(z.bottom)}})()"); print(n,r); kep(g,'id-'+n,False); g.context.close()
