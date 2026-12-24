"""Teljes foglalás a valódi szerverprogrammal (tesztkód): a kész lap adatai egyeznek-e azzal, amit a szerver eltárolt."""
from vegig import *
def fut(b,mob,f,gy,ci,co):
    db.ir([]); g=lap(b,mob,url=T); nyit(g); nap(g,ci); nap(g,co); letszam(g,f,gy); jovahagy(g); g.wait_for_timeout(200); g.locator('.zfo [data-ofr]').first.click(); g.wait_for_timeout(300); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(250); adatok(g)
    g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .zfb-done',timeout=20000); g.wait_for_timeout(500)
    B_=[x for x in dbol()['bookings'] if x.get('test')]; tot=sum(x['total'] for x in B_); dep=sum(x['deposit'] for x in B_); ft=lambda n:f'{n:,}'.replace(',',' ')+' Ft'
    felul=re.sub(r'\s+',' ',g.locator('.dn-top').inner_text()); teend=re.sub(r'\s+',' ',g.locator('.dn-tt').inner_text()); y=g.evaluate("document.querySelector('.zfb.on .zfb-body').scrollTop")
    hat=time.localtime(B_[0]['created']+48*3600); H=['január','február','március','április','május','június','július','augusztus','szeptember','október','november','december']; hs=f"{hat.tm_year}. {H[hat.tm_mon-1]} {hat.tm_mday}. "
    J=dict(siker='Sikeres foglalás!' in felul,azonosito=(B_[0].get('group') or B_[0]['ref']) in felul,letszam=f'{f+gy} fő' in felul,eloleg=ft(dep) in teend,maradek=ft(tot-dep) in teend,hatarido=hs in teend,teteje=y==0)
    print('✓' if all(J.values()) else '✗','telefon' if mob else 'gép',f,gy,J,felul,'|',teend[:330],flush=True); kep(g,'szerver-'+('tel' if mob else 'gep'),False)
    # vissza a fejléc nyilával / bezárás, majd újranyitás: új foglalás indul, nem a régi kész lap marad
    g.locator('.zfb.on .zfb-x').click(); g.wait_for_timeout(500); g.evaluate("ZephyrBooking.open({})"); g.wait_for_timeout(700); print('   újranyitva:',lepes(g),'naptár' if g.locator('.zfb.on .zfb-month').count() else g.locator('.zfb.on .zfb-body').inner_text()[:80]); g.context.close()
with bongeszo() as b:
    fut(b,False,6,1,'2027-06-10','2027-06-14'); fut(b,True,2,0,'2027-07-05','2027-07-06'); print(set(JS_HIBA))
