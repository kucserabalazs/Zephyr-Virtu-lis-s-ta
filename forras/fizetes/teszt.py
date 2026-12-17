import asyncio
from playwright.async_api import async_playwright
R='/home/claude/zephyr-virtu-lis-s-ta/weboldal'
L='hu ar bn cs de en es fr hi hr id it ja ko nl pl pt ro ru sk tr ur vi zh'.split()
TX="""(s)=>{const r=document.querySelector(s);const o=[];const w=document.createTreeWalker(r,4);for(let n;n=w.nextNode();){const p=n.parentElement;if(p.closest('[data-noi18n],svg,style,[id=fz-szep],[data-fz=szep]'))continue;if(p.closest('.zfb-csak-hu')&&getComputedStyle(p.closest('.zfb-csak-hu')).display=='none')continue;const t=n.nodeValue.replace(/\\s+/g,' ').trim();if(t.length>1&&/\\p{L}/u.test(t))o.push(t)}return o}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for n,w,h in(('gep',1720,1380),('tel',390,844),('kis',375,667),('nagy',430,932)):
      c=await b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',service_workers='block',locale='hu-HU')
      pg=await c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
      async def js(route):
        t=open(R+'/foglalas/zephyr-foglalo.js',encoding='utf-8').read(); a='  window.ZephyrBooking = {'; assert t.count(a)==1
        await route.fulfill(body=t.replace(a,'  window.__T={get st(){return st},get cfg(){return cfg},render:()=>render()};\n'+a),content_type='text/javascript; charset=utf-8')
      await pg.route('**/zephyr-foglalo.js*',js)
      await pg.goto('http://127.0.0.1:8123/uj/index.html',wait_until='domcontentloaded'); await pg.wait_for_timeout(2500)
      await pg.evaluate("()=>ZephyrBooking.open({})"); await pg.wait_for_timeout(1500)
      hu={}; bad=0
      for st in('naptar','elo','demo'):
        await pg.evaluate("""(m)=>{const s=__T.st;if(m=='naptar'){s.step=1;__T.render();return}
          __T.cfg.demo=m=='demo';s.apts=['korvett'];s.ci='2027-07-19';s.co='2027-07-22';s.form.email='vendeg@pelda.hu';s.form.name='Minta';
          s.result=m=='demo'?{ref:'ZEPHYR-DEMO'}:{ref:'ZA-1234',pay:'https://example.com/p',my:'https://example.com/m',deposit:37500,total:125100,instant:true,transfer:{ref:'ZA-1234',holder:'Kucsera Balázs',bank:'K&H Bank',account:'00000000-00000000'}};s.step=4;__T.render()}""",st)
        sel='.zfb-cal' if st=='naptar' else '.zfb-done'
        for l in L:
          await pg.evaluate("l=>document.querySelector(`[data-lang=\"${l}\"]`).click()",l)
          await pg.wait_for_function("l=>document.documentElement.lang===l",arg=l,timeout=8000); await pg.wait_for_timeout(250)
          if st=='naptar':
            T=await pg.evaluate(TX,'.zfb-trust'); T+=await pg.evaluate(TX,'.zfb-rules')
            li=await pg.locator('.zfb-csak-hu').first.is_visible()
            if li!=(l=='hu'): print('CIMKE HIBA',n,l,li); bad+=1
          else:
            T=await pg.evaluate(TX,sel); z=await pg.locator('[data-fz=szep]').count()
            if (z>0)!=(l=='hu'): print('SZEP HIBA',n,l); bad+=1
            ov=await pg.evaluate("()=>{const d=document.querySelector('.zfb-pay');const r=d.getBoundingClientRect();return [...d.querySelectorAll('*')].filter(x=>{const q=x.getBoundingClientRect();return q.width&&(q.right>r.right+1||q.left<r.left-1)}).length}")
            if ov: print('KILOG',n,l,ov); bad+=1
          if l=='hu': hu[st]=set(T)
          else:
            m=[t for t in T if t in hu[st]]
            if n=='gep' and l in('de','ar'): print(st,l,'valtozatlan:',m)
            extra=[t for t in m if any(x in t for x in 'áéőűíóúöü') and 'Kucsera' not in t]
            if extra: bad+=1; print('MAGYAR MARADT',n,st,l,extra[:6])
          if st=='elo' and (n,l) in(('tel','ar'),('kis','ru'),('tel','de'),('gep','fr')):
            await pg.set_viewport_size({'width':w,'height':2600}); await pg.wait_for_timeout(300); await pg.locator('.zfb-done').screenshot(path=f'/home/claude/munka/{n}-{l}.png'); await pg.set_viewport_size({'width':w,'height':h})
      print(n,'hiba:',bad,errs[:3]); await c.close()
    await b.close()
asyncio.run(main())
