import asyncio,sys
from playwright.async_api import async_playwright
R='/home/claude/zephyr-virtu-lis-s-ta/weboldal'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for n,w,h in(('gep',1720,1380),('tel',390,844),('kis',375,667),('nagy',430,932)):
      c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,reduced_motion='reduce',service_workers='block',locale='hu-HU')
      pg=await c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.on('response',lambda r:er.append(r.url) if r.status>=400 and '127.0.0.1' in r.url else 0)
      async def js(route):
        t=open(R+'/foglalas/zephyr-foglalo.js',encoding='utf-8').read(); a='  window.ZephyrBooking = {'
        await route.fulfill(body=t.replace(a,'  window.__T={get st(){return st},get cfg(){return cfg},render:()=>render()};\n'+a),content_type='text/javascript; charset=utf-8')
      await pg.route('**/zephyr-foglalo.js*',js)
      await pg.goto('http://127.0.0.1:8123/uj/index.html',wait_until='domcontentloaded'); await pg.wait_for_timeout(2000)
      await pg.evaluate("()=>ZephyrBooking.open({})"); await pg.wait_for_timeout(1200)
      await pg.evaluate("()=>{const s=__T.st;s.apts=['korvett'];s.ci='2027-07-19';s.co='2027-07-22';s.form.email='vendeg@pelda.hu';s.result={ref:'ZA-1234'};s.step=4;__T.render()}")
      await pg.set_viewport_size({'width':w,'height':3200})
      for m in('kartya','utalas','szep'):
        await pg.locator(f'[data-fz={m}]').click(); await pg.wait_for_timeout(500)
        f=pg.locator('.fz'); await f.screenshot(path=f'/home/claude/munka/fz-{n}-{m}.png')
        print(n,m,await f.evaluate("e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),[...e.querySelectorAll('*')].filter(x=>{const q=x.getBoundingClientRect();return q.width&&(q.right>r.right+1||q.left<r.left-1||x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).display!='inline')}).map(x=>x.className||x.tagName)]}"))
      print(er[:4]); await c.close()
    await b.close()
asyncio.run(main())
