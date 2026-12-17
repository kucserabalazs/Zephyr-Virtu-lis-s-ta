import asyncio,os,re,shutil,urllib.parse
from playwright.async_api import async_playwright
W='/home/claude/zephyr-virtu-lis-s-ta/weboldal/'; O='/home/claude/elonezet/oldal/'
shutil.rmtree(O,ignore_errors=True); os.makedirs(O)
js=open(W+'foglalas/zephyr-foglalo.js',encoding='utf-8').read()
a='  const FZ = ((document.currentScript && document.currentScript.src) || "").replace(/foglalas\\/[^/]*$/, "") + "uj/img/fizetes/";'; assert js.count(a)==1
js=js.replace(a,'  const FZ = "img/fizetes/";')
b='  window.ZephyrBooking = {'; assert js.count(b)==1
js=js.replace(b,'''  window.__FIZ = async () => { await open({}); const t = Date.now(); while (!(cfg && st && el) && Date.now() - t < 8000) await new Promise((r) => setTimeout(r, 100));
    st.apts = ["korvett"]; st.ci = "2027-07-19"; st.co = "2027-07-22"; st.adults = 2; st.form = { name: "Minta Vendég", email: "vendeg@pelda.hu" }; st.result = { ref: "ZEPHYR-DEMO" }; st.step = 4; render();
    const p = el.querySelector(".dn-top"); if (p) p.scrollIntoView({ block: "start" }); };
'''+b)
h=open(W+'uj/index.html',encoding='utf-8').read()
h,n=re.subn(r'<script src="\.\./foglalas/zephyr-foglalo\.js[^"]*"></script>',lambda m:'<script>\n'+js.replace('</script','<\\/script')+'\n</script>\n<script>addEventListener("load",()=>setTimeout(()=>window.__FIZ(),900));</script>',h); assert n==1
h=h.replace('../virtualis-seta/','virtualis-seta/').replace('../nyelv/','nyelv/').replace('../Zephyr Apartman Kellékek/','kellekek/')
h=re.sub(r'<title>[^<]*</title>','<title>Zephyr fizetőfelület – előnézet</title><meta name="claude:search" content="Előnézet: a Zephyr Apartmanház weboldala, megnyitva a foglalás utáni új fizetőfelületnél, mintaadatokkal.">',h,count=1)
WX=open('/home/claude/munka/wx.json',encoding='utf-8').read().strip()
h,n=re.subn(r'(<head[^>]*>)',lambda q:q.group(1)+'<script>(()=>{const W='+WX+',f=window.fetch.bind(window);window.fetch=(u,o)=>{const s=String(u&&u.url||u);const k=/open-meteo/.test(s)?"meteo":/r=vihar/.test(s)?"vihar":/r=balaton/.test(s)?"balaton":"";return k?Promise.resolve(new Response(JSON.stringify(W[k]),{headers:{"Content-Type":"application/json"}})):f(u,o)}})()</script>',h,count=1); assert n==1
for k in('vihar','balaton'):
    h,n=re.subn(r'if \(PREVIEW\) throw new Error\("preview"\);(\s*const r = await fetch\(\(window\.ZEPHYR_API \|\| ""\) \+ "\?r='+k+')',r'\1',h); print(k,n); assert n==1
open(O+'index.html','w',encoding='utf-8').write(h)
for r,_,q in os.walk(W+'uj/img/muszer'):
    for f in q: os.makedirs(O+'img/muszer',exist_ok=True); shutil.copy(r+'/'+f,O+'img/muszer/'+f)
def tesz(rel):
    src=W+('virtualis-seta/'+rel[15:] if rel.startswith('virtualis-seta/') else 'nyelv/'+rel[6:] if rel.startswith('nyelv/') else 'uj/'+rel)
    if os.path.isfile(src): os.makedirs(os.path.dirname(O+rel),exist_ok=True); shutil.copy(src,O+rel); return True
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); hi=set()
    for w,hh in((1440,900),(390,844)):
      c=await br.new_context(viewport={'width':w,'height':hh},service_workers='block',locale='hu-HU'); pg=await c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
      async def ad(route):
        u=urllib.parse.unquote(urllib.parse.urlparse(route.request.url).path).lstrip('/')
        if u in('','index.html'): return await route.fulfill(path=O+'index.html',content_type='text/html; charset=utf-8')
        if os.path.isfile(O+u) or tesz(u): return await route.fulfill(path=O+u)
        hi.add(u); await route.fulfill(status=404)
      await pg.route('https://elo.claudeusercontent.com/**',ad); await pg.goto('https://elo.claudeusercontent.com/index.html',wait_until='load'); await pg.wait_for_timeout(5000)
      await pg.screenshot(path=f'/home/claude/munka/elo-{w}.png')
      for m in('kartya','utalas','szep'): await pg.locator(f'[data-fz={m}]').click(); await pg.wait_for_timeout(300)
      await pg.screenshot(path=f'/home/claude/munka/elo2-{w}.png')
      await pg.keyboard.press('Escape'); await pg.evaluate("()=>ZephyrBooking.close&&ZephyrBooking.close()"); H=await pg.evaluate('document.body.scrollHeight')
      for y in range(0,H,700): await pg.evaluate('y=>scrollTo(0,y)',y); await pg.wait_for_timeout(150)
      for a,b in(('levego2','a'),('vizallas','v'),('vizho2','w')):
        print(a,await pg.evaluate("a=>{const g=[...document.querySelectorAll('image')].find(i=>(i.getAttribute('href')||'').includes(a));if(!g)return 'NINCS';g.closest('svg').scrollIntoView({block:'center'});return 'van'}",a)); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'/home/claude/munka/wx-{w}-{b}.png')
      await pg.wait_for_timeout(1500); print(w,er[:3]); await c.close()
    print('hianyzik:',sorted(hi)[:20]); await br.close()
asyncio.run(main())
for l in('de','en','hu'): tesz(f'nyelv/{l}.json')
fs=[os.path.join(r,f) for r,_,q in os.walk(O) for f in q]; print(len(fs),sum(map(os.path.getsize,fs))/1e6,sorted(((os.path.getsize(f)/1e6,f[len(O):]) for f in fs),reverse=True)[:5])
print(open(O+'index.html').read().count('data:'))
