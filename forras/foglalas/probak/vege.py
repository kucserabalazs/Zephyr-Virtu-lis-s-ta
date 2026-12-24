"""A foglalás vége (kész lap) képekben: a szerver válaszát a próba adja meg, így minden változat megnézhető."""
import sys, json
from seged import *
def valasz(q,card=False,inst=True,teszt=False,iban=False):
    """q: a program saját árajánlata → olyan válasz, amilyet az éles szerver küld"""
    return dict(ok=True,teszt=teszt,instant=inst,pay='https://pelda.hu/fizetes' if card else '',transfer=dict(holder='Kucsera Balázs',bank='K&H Bank',account='10400000-00000000-00000000',iban='HU00 0000 0000 0000 0000 0000 0000' if iban else '',swift='OKHBHUHB' if iban else '',ref='ZG-261223-FA9E',deadline='2026-12-25',deadline_hm='23:04',hours=48,card_min=30) if inst else None,
        ref='ZG-261223-FA9E',refs=['ZG-261223-FA9E'],total=q['total'],deposit=q['dep'],tax=q.get('tax',10800),my='https://balatoni-udules.hu/virtualis-seta/api/index.php?r=my&b=ZG-261223-FA9E&k=minta')
def kesz(b,mob=False,lang=None,w=None,h=None,f=6,gy=0,url='uj/',**k):
    db.ir([]); g=lap(b,mob,lang=lang,w=w,h=h,url=url)
    nyit(g); nap(g,'2027-06-01'); nap(g,'2027-06-04'); letszam(g,f,gy); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200)
    g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300)
    for n,v in dict(name='Kovács Anna',phone='+36301234567',email='kovacs.anna@example.com',bill_name='Kovács Anna',bill_zip='7634',bill_city='Pécs',bill_addr='Darázs dűlő 22/1.').items(): g.fill(f'.zfb.on [name={n}]',v)
    g.check('.zfb.on [name=accept]',force=True)
    ar=lambda s:int(re.sub(r'\D','',g.locator(s).inner_text()) or 0); q=dict(total=ar('.zfb.on .zfb-row.total b'),dep=ar('.zfb.on .zfb-row.dep b'))
    g.route(re.compile(r'r=(book|foglal|booking)'),lambda r: r.fulfill(status=200,content_type='application/json',body=json.dumps(valasz(q,**k))) if r.request.method=='POST' else r.continue_())
    g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .zfb-done',timeout=15000); g.wait_for_timeout(500); return g
if __name__=='__main__':
    n=sys.argv[1] if len(sys.argv)>1 else 'vege'
    with bongeszo() as b:
        for mob in (False,True):
            g=kesz(b,mob); t='tel' if mob else 'gep'; kep(g,f'{n}-{t}-elso',False); kep(g,f'{n}-{t}'); print(t,szoveg(g)[:1800]); g.context.close()
    print(set(JS_HIBA))
