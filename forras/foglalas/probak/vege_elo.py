"""Az előnézet építménye: teljes bemutató foglalás gépen és telefonon, a kész lap képe."""
from cim import *
from elo_teszt import elo
with bongeszo() as b:
    for mob in (False,True):
        g=elo(b,mob); c='telefon' if mob else 'gép'; nyit(g); nap(g,'2027-06-01'); nap(g,'2027-06-04'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300)
        for n,v_ in dict(name='Kovács Anna',phone='+36301234567',email='kovacs.anna@example.com').items(): g.fill(f'.zfb.on [name={n}]',v_)
        ir(g,'bill_zip','7634'); a=v(g,'bill_city'); ir(g,'bill_addr','Dar'); l=lista(g); kep(g,'elo-cim-'+('tel' if mob else 'gep'),False); g.locator('.zfb.on .zfb-sug button[data-sv="Darázs dűlő"]').click(); g.keyboard.type('22/1.'); g.wait_for_timeout(200)
        g.check('.zfb.on [name=accept]',force=True); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .zfb-done',timeout=15000); g.wait_for_timeout(500)
        print(c,'település:',a,'| lista:',l and (l['n'],l['lat']),'| tetején:',g.evaluate("document.querySelector('.zfb.on .zfb-body').scrollTop")==0,'|',re.sub(r'\s+',' ',g.locator('.zfb.on .dn-top').inner_text()),'|',re.sub(r'\s+',' ',g.locator('.zfb.on .dn-tt').inner_text())[:260]); kep(g,'elo-vege-'+('tel' if mob else 'gep'),False); kep(g,'elo-vege-'+('tel' if mob else 'gep')+'-teljes')
        g.locator('.zfb.on [data-fzgo]').click(); g.wait_for_timeout(500); kep(g,'elo-vege-'+('tel' if mob else 'gep')+'-fizet',False); g.context.close()
    print('JS:',set(JS_HIBA))
