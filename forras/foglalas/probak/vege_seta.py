"""A foglalás vége és a címkitöltés a 3D bejárás oldalán."""
from cim import *
import vege
with bongeszo() as b:
    for mob in (False,True):
        db.ir([]); g=lap(b,mob,url='virtualis-seta/?teszt=67ea60f108d1ee9ca906'); g.wait_for_timeout(1500); nyit(g); nap(g,'2027-06-01'); nap(g,'2027-06-04'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300)
        for n,v_ in dict(name='Kovács Anna',phone='+36301234567',email='kovacs.anna@example.com').items(): g.fill(f'.zfb.on [name={n}]',v_)
        ir(g,'bill_zip','7634'); a=v(g,'bill_city'); ir(g,'bill_addr','Dar'); l=lista(g); g.locator('.zfb.on .zfb-sug button[data-sv="Darázs dűlő"]').click(); g.keyboard.type('22/1.'); g.wait_for_timeout(200)
        g.check('.zfb.on [name=accept]',force=True); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .zfb-done',timeout=20000); g.wait_for_timeout(500)
        print('telefon' if mob else 'gép','település:',a,'| lista:',l and (l['n'],l['lat']),'| tetején:',g.evaluate("document.querySelector('.zfb.on .zfb-body').scrollTop")==0,'|',re.sub(r'\s+',' ',g.locator('.zfb.on .dn-top').inner_text())); kep(g,'seta-vege-'+('tel' if mob else 'gep'),False); g.context.close()
    print('JS:',set(JS_HIBA))
