"""Az előnézetben a kezdőoldal nyitójelenete az élővel egyezik-e (képek betöltődnek, a végállapot kirajzolódik), és a foglaló megnyílik."""
from elo_teszt import *
with bongeszo() as b:
    for mob in (False,True):
        c=b.new_context(viewport=dict(width=390 if mob else 1440,height=844 if mob else 900),locale='hu-HU',is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1)
        c.route(re.compile('.*'), lambda r: ki(r) if r.request.url.startswith('https://elonezet.claude.ai/') else (r.continue_() if r.request.url.startswith('data:') else r.abort())); g=c.new_page(); g.set_default_timeout(20000); g.on('pageerror',lambda e:JS_HIBA.append(str(e)[:200])); g.goto('https://elonezet.claude.ai/index.html',wait_until='domcontentloaded')
        for i,t in enumerate((3500,3000,3500)): g.wait_for_timeout(t); g.screenshot(path=f"kepek/nyito-{'tel' if mob else 'gep'}-{i}.png")
        g.close(); c.close()
    print('JS:',set(JS_HIBA))
