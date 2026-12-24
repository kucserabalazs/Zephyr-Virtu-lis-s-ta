"""Az előnézet kipróbálása úgy, ahogy a claude.ai-n fut (bemutató adatokkal, szerver nélkül)."""
from seged import *
import mimetypes, os
E='/home/claude/elonezet/'; W='/home/claude/zephyr-virtu-lis-s-ta/weboldal/'
def ki(r):
    u=r.request.url.split('?')[0].split('#')[0]; p=u.replace('https://elonezet.claude.ai/','') or 'index.html'
    if p.endswith('/'): p+='index.html'
    import urllib.parse; p=urllib.parse.unquote(p)
    for c in (E+p, W+'uj/'+p, W+p):
        if os.path.isfile(c): return r.fulfill(body=open(c,'rb').read(),content_type=mimetypes.guess_type(c)[0] or 'application/octet-stream')
    r.fulfill(status=404,body='')
def elo(b,mob):
    c=b.new_context(viewport=dict(width=390 if mob else 1440,height=844 if mob else 900),locale='hu-HU',reduced_motion='reduce',is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1)
    c.route(re.compile('.*'), lambda r: ki(r) if r.request.url.startswith('https://elonezet.claude.ai/') else r.abort()); g=c.new_page(); g.set_default_timeout(20000); g.on('pageerror',lambda e:JS_HIBA.append(str(e)[:200])); g.goto('https://elonezet.claude.ai/index.html',wait_until='domcontentloaded'); g.wait_for_function('window.ZephyrBooking'); return g
if __name__=='__main__':
    with bongeszo() as b:
        for mob in (False,True):
            t='tel' if mob else 'gep'; g=elo(b,mob); nyit(g)
            dem=g.evaluate("[...document.querySelectorAll('.zfb-demo')].map(e=>e.textContent)"); print(t,dem)
            # a bemutató naptár telt napjai
            for ci,co,f in (('2027-06-01','2027-06-04',6),('2027-06-17','2027-06-19',6),('2027-06-05','2027-06-08',10)):
                nyit(g); nap(g,ci); nap(g,co); letszam(g,f); jovahagy(g); g.wait_for_timeout(400); print(' ',ci,co,f,'fő →',re.sub(r'\n+',' | ',g.locator('.zfo').inner_text())[:420]); kep(g,f'elo-{t}-{ci}-{f}',False)
            nyit(g,'dingi'); nap(g,'2027-06-02'); nap(g,'2027-06-05'); letszam(g,6); jovahagy(g); print('  Dingi, 6 fő →',re.sub(r'\n+',' | ',g.locator('.zfo').inner_text())[:300]); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300); print('  adatlap:',g.locator('.zfb.on .zfb-row.total').inner_text().replace('\n',' '))
            g.evaluate("ZephyrBooking.close()"); g.wait_for_timeout(500); g.evaluate("document.querySelector('#infopult').scrollIntoView()"); g.wait_for_timeout(600); kep(g,f'elo-{t}-pult',False); g.context.close()
    print('JS-hibák:',set(JS_HIBA))
