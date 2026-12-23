"""Kezelési próbák: minden, ami a hibajelentésben szerepelt, és ami közben elromolhatott volna."""
from seged import *
from vegig import T, dbol, adatok
R=[]
def ell(nev,ok,adat=''): R.append(ok); print('✓' if ok else '✗',nev,adat,flush=True)
def lsz(g): return tuple(int(g.locator(f'.zfb.on .zfb-step:has([data-st="{k}"]) output').first.inner_text()) for k in ('adults','children'))
CARD="(id)=>{const c=[...document.querySelectorAll('.zfb.on .zbl-c')].find(e=>e.querySelector(`[data-float=\"${id}\"]`)); return {down:c.classList.contains('down')||!!c.dataset.zdn, tag:(c.querySelector('.zbl-tag')||{}).textContent||'', sel:c.classList.contains('sel'), pick:(c.querySelector('.zbl-pick')||{}).textContent}}"
with bongeszo() as b:
    for mob in (True,False):
        t='[telefon]' if mob else '[gép]'
        db.ir([]); g=lap(b,mob); nyit(g,'dingi'); ell(t+' Dingi lapjáról 6 fő beállítható',letszam(g,6)==(6,0)); ell(t+' 16 fő beállítható',letszam(g,16)==(16,0))
        p=g.locator('.zfb.on [data-st="adults"][data-v="1"]'); ell(t+' 16-nál a + gomb nem él, és kiírja a teendőt',p.is_disabled() and '16 vendég' in g.locator('.zfb-paxmax').inner_text() and g.locator('.zfb.on .zfb-pax a[href^="tel:+36205363120"]').count()==1)
        letszam(g,6); nap(g,'2027-06-10'); nap(g,'2027-06-14'); ell(t+' jóváhagyás nélkül nincs ajánlat, a gomb a létszámhoz visz',g.locator('.zfo').count()==0 and 'Létszám megadása' in g.locator('.zfb-selbar .zfb-btn').inner_text()); jovahagy(g)
        ell(t+' jóváhagyás után 3 ajánlat, mind a Dingivel',[ 'dingi' in x.get_attribute('data-ofr') for x in g.locator('[data-ofr]').all()]==[True]*3)
        vis=g.evaluate("(()=>{const r=document.querySelector('.zfb.on .zfo').getBoundingClientRect(),b=document.querySelector('.zfb.on .zfb-body').getBoundingClientRect();return [Math.round(r.top-b.top),Math.round(b.height)]})()"); ell(t+' magától az ajánlatokhoz gördül',-5<=vis[0]<vis[1]*.35,vis)
        g.locator('[data-ofr]').first.click(); g.wait_for_timeout(300); ell(t+' egy koppintás: kiválasztva, a Tovább gomb él',g.locator('.zfo-c.sel').count()==1 and g.locator('.zfb-selbar [data-next="3"]').count()==1)
        letszam(g,7); g.wait_for_timeout(150); ell(t+' létszámváltásnál a kevés ajánlat kijelölése törlődik, új ajánlatok jönnek',g.locator('.zfo-c.sel').count()==0 and g.locator('[data-ofr]').count()>0); letszam(g,6)
        g.evaluate("document.querySelector('.zfb.on [data-goapt=\"kaloz\"]').click()"); g.wait_for_timeout(300); ell(t+' Kalóz saját naptára: a 6 fő megmarad',lsz(g)==(6,0),lsz(g)); ell(t+' ott is ajánlatot ad, mind a Kalózzal',g.locator('[data-ofr]').count()==3 and all('kaloz' in x.get_attribute('data-ofr') for x in g.locator('[data-ofr]').all()))
        g.evaluate("document.querySelector('.zfb.on [data-lake]').click()"); g.wait_for_timeout(300); ell(t+' visszalépve is 6 fő',lsz(g)==(6,0)); g.context.close()
        # Dingi + Kalóz páros kézzel is választható, és nincs téves FOGLALT
        db.ir(db.ESET['kicsik']); g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,4); jovahagy(g); s={i:g.evaluate(CARD,i) for i in ('korvett','dingi','fregatt','kaloz','schooner')}
        ell(t+' FOGLALT csak a foglaltakon',[k for k,v in s.items() if v['down']]==['korvett','fregatt','schooner'],{k:v['tag'] for k,v in s.items()})
        for i in ('dingi','kaloz'): g.evaluate("(i)=>document.querySelector(`.zfb.on .zbl-pick[data-float=\"${i}\"]`).click()",i); g.wait_for_timeout(200)
        ell(t+' Dingi + Kalóz kézzel kiválasztható 4 főre, mehet tovább',g.locator('.zfb-selbar [data-next="3"]').count()==1,g.locator('.zfb-selbar').inner_text().replace('\n',' | '))
        g.evaluate("document.querySelector('.zfb.on .zbl-c .zbl-pick.ghost').click()"); g.wait_for_timeout(300); ell(t+' foglalt apartman „Mikor szabad?” doboza él',g.locator('.zfw').count()==1); g.context.close()
        # telt ház: a foglalt nap megkoppintható, a zárt és a múltbeli nem
        db.ir(db.ESET['telt']); g=lap(b,mob); nyit(g); nap(g,'2027-07-07'); ell(t+' foglalt nap választható, megmondja a következő lépést','Ez a nap foglalt' in g.locator('.zfb-side .zfb-tip').inner_text()); nap(g,'2027-07-10'); ell(t+' telt ház, létszám előtt: kéri a jóváhagyást','Hagyja jóvá' in g.locator('.zfb-side').inner_text()); jovahagy(g)
        ell(t+' telt ház: van korábbi és későbbi időpont',g.locator('[data-alt]').count()>=2,[x.get_attribute('data-alt') for x in g.locator('[data-alt]').all()]); a=g.locator('[data-alt]').nth(1).get_attribute('data-alt'); g.locator('[data-alt]').nth(1).click(); g.wait_for_timeout(500)
        ell(t+' időpont egy koppintással átvált, kiválasztva, mehet tovább',g.locator('.zfo-c.sel').count()==1 and g.locator('.zfb-selbar [data-next="3"]').count()==1 and g.locator(f'.zfb-d.ci[data-day="{a.split("|")[0]}"]').count()==1,a)
        ell(t+' zárt nap (nov. / máj. 14.) nem választható',g.evaluate("(()=>{document.querySelector('.zfb.on [data-clear]').click();return 1})()")==1); 
        for _ in range(6): 
            x=g.locator('.zfb.on .zfb-mnav [data-m="-1"]')
            if x.is_disabled(): break
            x.click(); g.wait_for_timeout(60)
        ell(t+' május 14. zárva, május 15. nyitva',g.locator('.zfb-d[data-day="2027-05-14"]').is_disabled() and not g.locator('.zfb-d[data-day="2027-05-15"]').is_disabled()); g.context.close()
        # 30 éjszakánál hosszabb
        db.ir([]); g=lap(b,mob); nyit(g); nap(g,'2027-06-01'); nap(g,'2027-07-05'); jovahagy(g); ell(t+' 34 éj: üzenet és telefonszám','30 éjszakára' in g.locator('.zfb-side').inner_text() and g.locator('.zfb-side > a[href^="tel:"]').count()==1); g.context.close()
        # piszkozat: újratöltés után ugyanott
        db.ir([]); g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').nth(1).click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(200); g.locator('.zfb.on [data-go="1"]').first.click(); g.wait_for_timeout(250); ell(t+' az adatoktól visszalépve megmarad a választás',g.locator('.zfo-c.sel').count()==1)
        g.reload(); g.wait_for_function('window.ZephyrBooking'); nyit(g); ell(t+' újratöltés után is megvan az idő, a létszám és a választás',lsz(g)==(6,0) and g.locator('.zfo-c.sel').count()==1); g.context.close()
        # közben elkelt
        db.ir([]); g=lap(b,mob,url=T); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(250); adatok(g); db.ir([('dingi','2027-06-09','2027-06-12')]); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .zfo .zfb-err',timeout=20000); g.wait_for_timeout(500)
        ell(t+' közben elkelt: friss ajánlatok, a Dingi már nincs köztük',g.locator('[data-ofr]').count()>0 and all('dingi' not in x.get_attribute('data-ofr') for x in g.locator('[data-ofr]').all()),g.locator('.zfo .zfb-err').inner_text()); kep(g,f"ui-elkelt-{'tel' if mob else 'gep'}",False)
        g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(250); ell(t+' a beírt adatok megmaradtak',g.input_value('.zfb.on [name=name]')=='Teszt Elek' and g.input_value('.zfb.on [name=email]')=='teszt@example.com'); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .dn-h',timeout=20000); ell(t+' és így végigmegy a foglalás',len([x for x in dbol()['bookings'] if x.get('test')])==2); g.context.close()
print('ÖSSZESEN',sum(R),'jó',len(R)-sum(R),'hibás; JS-hibák:',JS_HIBA)
