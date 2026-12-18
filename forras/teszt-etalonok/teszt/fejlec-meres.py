import asyncio, sys, json, time
from playwright.async_api import async_playwright
SIZES=[(int(a),int(b)) for a,b in (s.split('x') for s in sys.argv[1].split(','))]
SHOTS=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2] else []
TAG=sys.argv[3] if len(sys.argv)>3 else 'm'
JS="""(()=>{const q=s=>{const e=document.querySelector(s); if(!e) return null; const r=e.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]};
 const bt=[...document.querySelectorAll('.hero-cta .btn')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]});
 return {nav:q('header')||q('.nav'),hero:q('.hero'),logo:q('#heroLogo'),place:q('.hero .place'),hello:q('.hero .hello'),cta:q('.hero-cta'),btns:bt,cue:q('.hero-cue'),note:q('.hero-note'),reg:q('#regatta'),cls:document.documentElement.className, dev:document.documentElement.dataset.device}})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def one(w,h):
            mob = w<=1366 and (w<h or w<=1180)
            ctx=await b.new_context(viewport={'width':w,'height':h},locale='hu-HU',device_scale_factor=1,is_mobile=w<=1024 or h>w, has_touch=w<=1366 and h>=w*0.6 and w<1400)
            pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
            await pg.goto('http://localhost:8766/uj/index.html')
            await pg.wait_for_function("document.documentElement.classList.contains('logo-anim')", timeout=30000)
            t0=time.time()
            for t in SHOTS:
                await asyncio.sleep(max(0,t-(time.time()-t0)))
                await pg.screenshot(path=f'{TAG}{w}x{h}_{int(t*10):04d}.png')
            try: await pg.wait_for_function("document.documentElement.classList.contains('logo-done')", timeout=120000)
            except Exception as e: errs.append('nincs logo-done')
            await asyncio.sleep(2.5)
            r=await pg.evaluate(JS); await pg.screenshot(path=f'{TAG}{w}x{h}_fin.png')
            print(json.dumps({'size':f'{w}x{h}','errs':errs,**r}),flush=True); await ctx.close()
        await asyncio.gather(*[one(w,h) for w,h in SIZES])
        await b.close()
asyncio.run(main())
