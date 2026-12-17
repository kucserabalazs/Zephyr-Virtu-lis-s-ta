import asyncio,json,sys
from playwright.async_api import async_playwright
W=json.load(open('/home/claude/munka/wx.json')); P=sys.argv[1]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w in(320,360,375,390,430,600,641,768,820,1024,1180,1280,1440,1920):
      c=await b.new_context(viewport={'width':w,'height':900},device_scale_factor=2 if w<700 else 1,service_workers='block',locale='hu-HU',reduced_motion='reduce'); pg=await c.new_page()
      async def a(r):
        u=r.request.url; k='meteo' if 'open-meteo' in u else 'vihar' if 'r=vihar' in u else 'balaton' if 'r=balaton' in u else None
        await (r.fulfill(json=W[k],headers={'access-control-allow-origin':'*'}) if k else r.continue_())
      await pg.route('**/*',a); await pg.goto(f'http://127.0.0.1:{P}/uj/index.html',wait_until='domcontentloaded'); 
      await pg.evaluate("()=>document.querySelector('#biztonsag').scrollIntoView()"); await pg.wait_for_selector('.wz-g svg.lk-wd',timeout=15000)
      await pg.evaluate("()=>document.querySelector('.wz-hero').scrollIntoView({block:'center'})"); await pg.wait_for_timeout(1800)
      print(w,await pg.evaluate("()=>{const q=s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.width,r.height,r.top].map(x=>+x.toFixed(1))};return JSON.stringify([q('.wz-g1 .lk-tq'),q('.wz-g2 .lk-wd'),document.documentElement.scrollWidth-innerWidth])}"))
      if w in(375,390,1024,1440): await pg.locator('.wz-hero').screenshot(path=f'/home/claude/munka/ora-{w}.png')
      await c.close()
    await b.close()
asyncio.run(main())
