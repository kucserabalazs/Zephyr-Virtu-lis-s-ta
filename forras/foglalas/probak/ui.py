"""Kezelési próbák az új kinézettel: gép (egy lap) és telefon (három képernyő)."""
from seged import *
from vegig import T, dbol, adatok
R=[]
def ell(nev,ok,adat=''): R.append(bool(ok)); print('✓' if ok else '✗',nev,adat,flush=True)
def lsz(g): return tuple(int(g.evaluate("(k)=>document.querySelector(`.zfb.on .zfb-step:has([data-st=\"${k}\"]) output`).textContent",k)) for k in ('adults','children'))
def sav(g): return re.sub(r'\s+',' ',g.locator('.zfb.on .zfb-selbar').inner_text())
def sel(g): return g.evaluate("document.querySelectorAll('.zfb.on .zfo-c.sel').length")
def latszik(g,s): return g.locator(s).first.is_visible() if g.locator(s).count() else False
def takar(g):
    """az alsó sáv a görgetett rész alatt van-e, és a továbblépő gomb teljes egészében látszik-e"""
    return g.evaluate("(()=>{const q=(s)=>document.querySelector('.zfb.on '+s).getBoundingClientRect(),b=q('.zfb-body'),s=q('.zfb-selbar'),c=q('.zfb-card'),n=document.querySelector('.zfb.on .zfb-selbar .zfb-btn').getBoundingClientRect();return Math.abs(b.bottom-s.top)<1.5&&n.bottom<=c.bottom+.5&&n.top>=s.top&&n.right<=c.right&&n.left>=c.left})()")
CARD="(id)=>{const c=[...document.querySelectorAll('.zfb.on .zbl-c')].find(e=>e.querySelector(`[data-float=\"${id}\"]`)); return {down:c.classList.contains('down')||!!c.dataset.zdn, tag:(c.querySelector('.zbl-tag')||{}).textContent||'', sel:c.classList.contains('sel')}}"
def kat(g,s): g.evaluate("(s)=>document.querySelector('.zfb.on '+s).click()",s); g.wait_for_timeout(350)
with bongeszo() as b:
    for mob in (True,False):
        t='[telefon]' if mob else '[gép]'
        # létszám egy apartman lapjáról
        db.ir([]); g=lap(b,mob); nyit(g,'dingi'); ell(t+' az alsó sáv nem takar, a gomb látszik',takar(g))
        if mob:
            ell(t+' 1. képernyő: naptár látszik, a létszám és az ajánlat nem',latszik(g,'.zfb.on .zfb-months') and not latszik(g,'.zfb.on .zfb-pax') and lepes(g)==(1,1))
            g.locator('.zfb-selbar .zfb-btn').click(); g.wait_for_timeout(200); ell(t+' időpont nélkül a Tovább nem lép tovább, a naptárra mutat',lepes(g)==(1,1) and 'Válassza ki az érkezés' in sav(g),sav(g))
        nap(g,'2027-06-10'); nap(g,'2027-06-14')
        if mob: ell(t+' időpont után a sávban az időpont és a Tovább gomb',('június 10–14.' in sav(g)) and g.locator('.zfb-selbar [data-scr="2"]').count()==1,sav(g))
        ell(t+' Dingi lapjáról 6 fő beállítható',letszam(g,6)==(6,0)); ell(t+' 16 fő beállítható',letszam(g,16)==(16,0))
        p=g.locator('.zfb.on [data-st="adults"][data-v="1"]'); ell(t+' 16-nál a + gomb nem él, és kiírja a teendőt',p.is_disabled() and '16 vendég' in g.locator('.zfb-paxmax').inner_text() and g.locator('.zfb.on .zfb-pax a[href^="tel:+36205363120"]').count()==1); letszam(g,6)
        if mob: g.locator('.zfb-selbar .zfb-btn').click(); g.wait_for_timeout(250); ell(t+' jóváhagyás nélkül az „Ajánlatok megnézése” nem lép tovább, a jóváhagyásra mutat',lepes(g)==(1,2) and g.locator('.zfb.on .zfb-need').count()==1 and g.locator('.zfo').count()==0)
        else: ell(t+' jóváhagyás nélkül nincs ajánlat, a gomb a létszámhoz visz',g.locator('.zfo').count()==0 and 'Létszám megadása' in sav(g))
        jovahagy(g,False)
        if mob:
            ell(t+' jóváhagyás után zöld jelzés, és ugyanott marad',lepes(g)==(1,2) and 'jóváhagyva' in g.locator('.zfb.on [data-paxok]').inner_text() and 'Ajánlatok megnézése' in sav(g)); kepre(g,3); ell(t+' 3. képernyő: csak az ajánlatok és az apartmanok',lepes(g)==(1,3) and latszik(g,'.zfb.on .zfo') and not latszik(g,'.zfb.on .zfb-months') and not latszik(g,'.zfb.on .zfb-pax')); ell(t+' a sáv itt sem takar',takar(g))
        else:
            vis=g.evaluate("(()=>{const r=document.querySelector('.zfb.on .zfo').getBoundingClientRect(),b=document.querySelector('.zfb.on .zfb-body').getBoundingClientRect();return [Math.round(r.top-b.top),Math.round(b.height)]})()"); ell(t+' magától az ajánlatokhoz gördül',-5<=vis[0]<vis[1]*.35,vis)
        ell(t+' 3 ajánlat, mind a Dingivel',['dingi' in x.get_attribute('data-ofr') for x in g.locator('[data-ofr]').all()]==[True]*3)
        if mob: g.locator('.zfb-selbar .zfb-btn').click(); g.wait_for_timeout(200); ell(t+' választás nélkül a Tovább nem lép tovább',lepes(g)==(1,3) and 'Válasszon ajánlatot' in sav(g),sav(g))
        g.locator('[data-ofr]').first.click(); g.wait_for_timeout(300); ell(t+' egy koppintás: kiválasztva, a sávban az ár, a Tovább gomb él',sel(g)==1 and g.locator('.zfb-selbar [data-next="3"]').count()==1 and '222 400 Ft' in sav(g),sav(g)); ell(t+' a sáv a választás után sem takar',takar(g))
        letszam(g,7); kepre(g,3); ell(t+' létszámváltásnál a kevés ajánlat kijelölése törlődik, új ajánlatok jönnek',sel(g)==0 and g.locator('[data-ofr]').count()>0); letszam(g,6); kepre(g,3)
        kat(g,'[data-goapt="kaloz"]'); ell(t+' Kalóz saját naptára: a 6 fő megmarad',lsz(g)==(6,0) and lepes(g)[0]==2,lsz(g)); ell(t+' ott is ajánlatot ad, mind a Kalózzal',g.locator('[data-ofr]').count()==3 and all('kaloz' in x.get_attribute('data-ofr') for x in g.locator('[data-ofr]').all()))
        if mob: ell(t+' a naptár az apartman lapján is az első képernyőn látszik',g.evaluate("(()=>{const m=document.querySelector('.zfb.on .zfb-month').getBoundingClientRect(),s=document.querySelector('.zfb.on .zfb-selbar').getBoundingClientRect();return m.top<s.top-200})()"))
        kat(g,'[data-lake]'); ell(t+' visszalépve is 6 fő, a listánál',lsz(g)==(6,0) and (lepes(g)==(1,3) if mob else lepes(g)[0]==1),lepes(g)); g.context.close()
        # kézi választás, FOGLALT csak a foglaltakon
        db.ir(db.ESET['kicsik']); g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,4); jovahagy(g); s={i:g.evaluate(CARD,i) for i in ('korvett','dingi','fregatt','kaloz','schooner')}
        ell(t+' FOGLALT csak a foglaltakon',[k for k,v in s.items() if v['down']]==['korvett','fregatt','schooner'],{k:v['tag'] for k,v in s.items()})
        for i in ('dingi','kaloz'): kat(g,f'.zbl-pick[data-float="{i}"]')
        ell(t+' Dingi + Kalóz kézzel kiválasztható 4 főre, mehet tovább',g.locator('.zfb-selbar [data-next="3"]').count()==1,sav(g))
        kat(g,'.zbl-c .zbl-pick.ghost'); ell(t+' foglalt apartman „Mikor szabad?” doboza él és látszik',g.locator('.zfw').count()==1 and latszik(g,'.zfb.on .zfw')); x=g.locator('.zfw [data-shift]').first.get_attribute('data-shift').split('|'); g.locator('.zfw [data-shift]').first.click(); g.wait_for_timeout(350); ell(t+' „Átállítom”: az új időpont él',g.evaluate("document.querySelector('.zfb.on .zfb-d.ci').dataset.day")==x[1],x); g.context.close()
        # telt ház
        db.ir(db.ESET['telt']); g=lap(b,mob); nyit(g); nap(g,'2027-07-07'); ell(t+' foglalt nap választható, megmondja a következő lépést','Ez a nap foglalt' in sav(g)); nap(g,'2027-07-10'); kepre(g,2); ell(t+' telt ház, létszám előtt: kéri a jóváhagyást','Hagyja jóvá' in g.locator('.zfb-side').inner_text()); jovahagy(g)
        ell(t+' telt ház: van korábbi és későbbi időpont',g.locator('[data-alt]').count()>=2,[x.get_attribute('data-alt') for x in g.locator('[data-alt]').all()]); a=g.locator('[data-alt]').nth(1).get_attribute('data-alt'); g.locator('[data-alt]').nth(1).click(); g.wait_for_timeout(500)
        ell(t+' időpont egy koppintással átvált, kiválasztva, mehet tovább',sel(g)==1 and g.locator('.zfb-selbar [data-next="3"]').count()==1 and g.locator(f'.zfb-d.ci[data-day="{a.split("|")[0]}"]').count()==1,a)
        kat(g,'[data-clear]'); ell(t+' dátumok törlése: vissza a naptárhoz',lepes(g)==(1,1) and g.locator('.zfb-d.ci').count()==0)
        for _ in range(6):
            x=g.locator('.zfb.on .zfb-mnav [data-m="-1"]')
            if x.is_disabled(): break
            x.click(); g.wait_for_timeout(60)
        ell(t+' május 14. zárva, május 15. nyitva',g.locator('.zfb-d[data-day="2027-05-14"]').is_disabled() and not g.locator('.zfb-d[data-day="2027-05-15"]').is_disabled()); g.context.close()
        # 30 éjszakánál hosszabb
        db.ir([]); g=lap(b,mob); nyit(g); nap(g,'2027-06-01'); nap(g,'2027-07-05'); ell(t+' 34 éj: üzenet és hívható telefonszám','30 éjszakára' in (sav(g) if mob else g.locator('.zfb-side').inner_text()) and g.locator('.zfb-selbar > a[href^="tel:"]' if mob else '.zfb-side a[href^="tel:"]').count()==1,sav(g)); g.context.close()
        # piszkozat, vissza az adatoktól
        db.ir([]); g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').nth(1).click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(200); ell(t+' az adatoknál nincs alsó sáv, az űrlap saját gombja él',not latszik(g,'.zfb.on .zfb-selbar') and latszik(g,'.zfb.on button[type=submit]')); g.locator('.zfb.on [data-go="1"]').first.click(); g.wait_for_timeout(250); ell(t+' az adatoktól visszalépve megmarad a választás',sel(g)==1 and lepes(g)==(1,3),lepes(g))
        g.reload(); g.wait_for_function('window.ZephyrBooking'); nyit(g); ell(t+' újratöltés után is megvan az idő, a létszám és a választás',lsz(g)==(6,0) and sel(g)==1 and lepes(g)==(1,1)); g.context.close()
        if mob:
            # a készülék vissza-mozdulata és a fejléc ‹ gombja
            db.ir([]); g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(250); L=[lepes(g)]
            for _ in range(3): g.evaluate("history.back()"); g.wait_for_timeout(350); L.append(lepes(g))
            ell(t+' vissza-mozdulat: adatok → ajánlatok → létszám → időpont',L==[(3,0),(1,3),(1,2),(1,1)],L); g.evaluate("history.back()"); g.wait_for_timeout(700); ell(t+' az első képernyőről a vissza-mozdulat bezárja a foglalót, az oldal marad',g.locator('.zfb.on').count()==0 and '/uj/' in g.url,g.url)
            nyit(g); kepre(g,2); g.locator('.zfb.on .zfb-back').click(); g.wait_for_timeout(200); ell(t+' a fejléc ‹ gombja egy képernyőt lép',lepes(g)==(1,1)); g.locator('.zfb.on .zfb-back').click(); g.wait_for_timeout(700); ell(t+' az elsőről a ‹ bezár',g.locator('.zfb.on').count()==0)
            nyit(g); kepre(g,3); g.set_viewport_size(dict(width=844,height=390)); g.wait_for_timeout(500); ell(t+' elfordítva a gépes elrendezés: minden rész egy lapon, a gomb látszik',latszik(g,'.zfb.on .zfb-months') and latszik(g,'.zfb.on .zfb-pax') and latszik(g,'.zfb.on .zfo') and takar(g)); kep(g,'ui-fekvo',False); g.set_viewport_size(dict(width=390,height=844)); g.wait_for_timeout(500); ell(t+' visszafordítva ugyanaz a képernyő',lepes(g)==(1,3) and not latszik(g,'.zfb.on .zfb-months')); g.context.close()
            # ujjal kényelmesen eltalálható gombok
            db.ir([]); g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); mer="(s)=>[...document.querySelectorAll('.zfb.on '+s)].map(e=>e.getBoundingClientRect()).filter(r=>r.width).map(r=>[Math.round(r.width),Math.round(r.height)]).filter(r=>r[0]<44||r[1]<44)"; k=g.evaluate(mer,'.zfb-back, .zfb-x, .zfb-mnav button, .zfb-selbar .zfb-btn, .zfb-d[data-day]'); kepre(g,2); k+=g.evaluate(mer,'.zfb-st-c button, .zfb-paxok, .zfb-selbar .zfb-btn'); jovahagy(g); k+=g.evaluate(mer,'.zfo-c, .zfo-go, .zfb-selbar .zfb-btn'); ell(t+' minden gomb legalább 44 képpontos',not k,k); g.context.close()
        else:
            db.ir([]); g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); g.locator('.zfb-selbar .zfb-btn').click(); g.wait_for_timeout(700); ell(t+' „Létszám megadása” a létszámhoz görget',latszik(g,'.zfb.on [data-paxok]')); g.keyboard.press('Escape'); g.wait_for_timeout(500); ell(t+' Esc bezár',g.locator('.zfb.on').count()==0); g.context.close()
        # közben elkelt
        db.ir([]); g=lap(b,mob,url=T); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(250); adatok(g); db.ir([('dingi','2027-06-09','2027-06-12')]); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .zfo .zfb-err',timeout=20000); g.wait_for_timeout(500)
        ell(t+' közben elkelt: friss ajánlatok, a Dingi már nincs köztük',latszik(g,'.zfb.on .zfo .zfb-err') and g.locator('[data-ofr]').count()>0 and all('dingi' not in x.get_attribute('data-ofr') for x in g.locator('[data-ofr]').all()),g.locator('.zfo .zfb-err').inner_text()); kep(g,f"ui-elkelt-{'tel' if mob else 'gep'}",False)
        g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(250); ell(t+' a beírt adatok megmaradtak',g.input_value('.zfb.on [name=name]')=='Teszt Elek' and g.input_value('.zfb.on [name=email]')=='teszt@example.com'); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .dn-h',timeout=20000); ell(t+' és így végigmegy a foglalás',len([x for x in dbol()['bookings'] if x.get('test')])==2); g.context.close()
print('ÖSSZESEN',sum(R),'jó',len(R)-sum(R),'hibás; JS-hibák:',JS_HIBA)
