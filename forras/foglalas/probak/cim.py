"""Automata címkitöltés: irányítószám ↔ település, nagyváros → utcalista. Valódi gépeléssel, gépen és telefonon.  Használat: cim.py [elo]  (elo = az előnézet építménye, szerver nélkül)"""
import sys
from seged import *
from vegig import T
def urlap(g):
    nyit(g); nap(g,'2027-06-01'); nap(g,'2027-06-04'); letszam(g,2); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300)
def v(g,n): return g.input_value(f'.zfb.on [name={n}]')
def ir(g,n,t,torol=True,var=450):
    f=g.locator(f'.zfb.on [name={n}]'); f.click()
    if torol: f.press('Control+a'); f.press('Delete')
    f.press_sequentially(t,delay=40); g.wait_for_timeout(var)
def el(g): g.locator('.zfb.on [name=bill_name]').click(); g.wait_for_timeout(350)
def lista(g):
    """a látható javaslatok: szöveg, és hogy ténylegesen látszik-e az első és az utolsó (nem takarja, nem vágja le semmi)"""
    return g.evaluate("""()=>{const s=document.querySelector('.zfb.on .zfb-sug');if(!s)return null;const b=[...s.querySelectorAll('button')],R=s.getBoundingClientRect(),
      lat=(x,y)=>{const e=document.elementFromPoint(x,y);return !!(e&&e.closest('.zfb-sug'))},i=s.closest('label').querySelector('input').getBoundingClientRect(),m=document.elementFromPoint(i.left+20,i.top+i.height/2);
      return {n:b.length,elso:b.slice(0,3).map(x=>x.dataset.sv+' '+(x.querySelector('small')||{textContent:''}).textContent),lat:lat(R.left+30,R.top+14)&&lat(R.left+30,R.bottom-8),mezo:!!(m&&m.tagName==='INPUT'),mag:Math.round(R.height),betu:getComputedStyle(b[0]).fontSize}}""")
def proba(g,cimke):
    J=[]
    def e(n,ok,a=''): J.append(bool(ok)); print(('✓' if ok else '✗'),cimke,n,a,flush=True)
    lt=lambda l: l and l['lat'] and l['mezo']
    ir(g,'bill_zip','8621'); e('8621 → Zamárdi',v(g,'bill_city')=='Zamárdi',v(g,'bill_city'))
    ir(g,'bill_zip','7634'); e('7634 → Pécs',v(g,'bill_city')=='Pécs',v(g,'bill_city'))
    ir(g,'bill_addr','Dar'); l=lista(g); e('Pécs, „Dar”: utcalista látszik, elöl a 7634-es',lt(l) and '7634' in l['elso'][0],l)
    if l: g.locator('.zfb.on .zfb-sug button[data-sv="Darázs dűlő"]').click(); g.wait_for_timeout(300); g.keyboard.type('22/1.'); g.wait_for_timeout(300); e('utca kiválasztva, házszám hozzáírva',v(g,'bill_addr')=='Darázs dűlő 22/1.' and not lista(g),repr(v(g,'bill_addr')))
    ir(g,'bill_city','Zamárdi',var=1100); e('fordítva: Zamárdi begépelve → 8621',v(g,'bill_zip')=='8621',v(g,'bill_zip'))
    ir(g,'bill_zip','7634'); e('újra 7634 → Pécs',v(g,'bill_city')=='Pécs',v(g,'bill_city'))
    ir(g,'bill_city','Siófok',var=100); el(g); e('Siófok beírva, mezőből kilépve → 8600',v(g,'bill_zip')=='8600',v(g,'bill_zip'))
    ir(g,'bill_city','Zam'); l=lista(g); e('„Zam” → településlista látszik',lt(l) and l['elso'][0].startswith('Zamárdi'),l)
    if l: g.locator('.zfb.on .zfb-sug button').first.click(); g.wait_for_timeout(400); e('listából Zamárdi → 8621',v(g,'bill_zip')=='8621',v(g,'bill_zip'))
    ir(g,'bill_zip','3882'); e('3882: két falu, a régi település kiürül',v(g,'bill_city')=='',repr(v(g,'bill_city')))
    g.locator('.zfb.on [name=bill_city]').click(); g.wait_for_timeout(350); l=lista(g); e('… és a mezőbe lépve a két falut kínálja',lt(l) and l['n']==2,l)
    if l: g.locator('.zfb.on .zfb-sug button').nth(1).click(); g.wait_for_timeout(300); e('… a választott falu beíródik',v(g,'bill_city')=='Abaújkér' and v(g,'bill_zip')=='3882',(v(g,'bill_zip'),v(g,'bill_city')))
    for z,c,u,va in (('1111','Budapest','Bart','Bartók Béla út'),('4024','Debrecen','Piac','Piac utca'),('9021','Győr','Baross','Baross Gábor út'),('3525','Miskolc','Széch','Széchenyi István út'),('6720','Szeged','Kár','Kárász utca')):
        ir(g,'bill_addr',''); ir(g,'bill_zip',z); ok=v(g,'bill_city')==c; ir(g,'bill_addr',u); l=lista(g); e(f'{z} → {c}, „{u}” → {va}',ok and lt(l) and any(x.startswith(va) for x in l['elso']),(v(g,'bill_city'),l and l['elso'][:2]))
    ir(g,'bill_addr',''); ir(g,'bill_city','Budapest',var=1100); e('Szeged után Budapest: a régi irányítószám kiürül',v(g,'bill_zip')=='',repr(v(g,'bill_zip')))
    ir(g,'bill_zip','111',torol=False); l=lista(g); e('… „111” → a budapesti 111-esek',lt(l) and l['n']>=5 and all(x.startswith('111') for x in l['elso']),l)
    ir(g,'bill_zip','1118'); e('… 1118 után a lista eltűnik, a város marad',not lista(g) and v(g,'bill_city')=='Budapest',v(g,'bill_city'))
    ir(g,'bill_zip',''); e('üres irányítószámnál Budapestnél nincs 40 elemű lista',not lista(g),lista(g)); ir(g,'bill_addr','Kárász utca 5'); ir(g,'bill_city','Szeged',var=1100); g.locator('.zfb.on [name=bill_addr]').click(); g.keyboard.press('End'); g.keyboard.type('.'); el(g); e('város + utca → irányítószám',v(g,'bill_zip')=='6720',v(g,'bill_zip'))
    ir(g,'bill_zip','8600'); ir(g,'bill_city','Siófok-Széplak',var=1100); el(g); e('ismeretlen településnév megmarad',(v(g,'bill_zip'),v(g,'bill_city'))==('8600','Siófok-Széplak'),(v(g,'bill_zip'),v(g,'bill_city')))
    ir(g,'bill_zip','7478'); ir(g,'bill_city','Bárdudvarnok',var=1100); e('Bár… → Bárdudvarnok: a saját irányítószám marad',v(g,'bill_zip')=='7478',v(g,'bill_zip'))
    ir(g,'bill_zip','H-7634'); e('H-7634 → Pécs',v(g,'bill_city')=='Pécs',v(g,'bill_city'))
    g.locator('.zfb.on [name=bill_company]').check(force=True); g.wait_for_timeout(300); ir(g,'bill_zip','8621'); e('céges pipa után is követi',v(g,'bill_city')=='Zamárdi',v(g,'bill_city')); g.locator('.zfb.on [name=bill_company]').uncheck(force=True); g.wait_for_timeout(200)
    for _ in range(2): ir(g,'bill_zip','9999',var=100); ir(g,'bill_city','Zamárdi',var=900); ir(g,'bill_zip','7621',var=500)
    ir(g,'bill_city','Zamárdi',var=1100); ir(g,'bill_zip','7621',var=500); e('harmadszorra ráhagyjuk a vendégre',(v(g,'bill_zip'),v(g,'bill_city'))==('7621','Zamárdi'),(v(g,'bill_zip'),v(g,'bill_city')))
    ir(g,'bill_country','Ausztria'); ir(g,'bill_zip','8010'); ir(g,'bill_city','Graz'); e('külföldi cím: nem szól bele',(v(g,'bill_zip'),v(g,'bill_city'))==('8010','Graz') and not lista(g),(v(g,'bill_zip'),v(g,'bill_city')))
    ir(g,'bill_country','Magyarország'); ir(g,'bill_zip','7634'); ir(g,'bill_city','Pécs',var=1100); e('Pécs begépelve: a lista magától becsukódik',not lista(g),lista(g)); ir(g,'bill_addr','Darázs dűlő 22/1.'); el(g); e('kézzel beírt cím megmarad',v(g,'bill_addr')=='Darázs dűlő 22/1.',v(g,'bill_addr'))
    return J
def ujra(g,cimke):
    """félbehagyott foglalás: az oldal újratöltése után a mezők a korábbi adatokkal töltődnek – a kitöltés ott is működjön"""
    J=[]
    def e(n,ok,a=''): J.append(bool(ok)); print(('✓' if ok else '✗'),cimke,n,a,flush=True)
    for _ in range(2): g.locator('.zfb.on [name=bill_company]').click(force=True); g.wait_for_timeout(200)   # újrarajzolás: ekkor mentődik a félbehagyott foglalás
    g.reload(); g.wait_for_function('window.ZephyrBooking && window.ZI18N'); g.evaluate("ZephyrBooking.open({})"); g.wait_for_selector('.zfb.on [name=bill_zip], .zfb.on .zfb-month'); g.wait_for_timeout(600)
    if not g.locator('.zfb.on [name=bill_zip]').count(): e('a félbehagyott foglalás az adatoknál nyílik',False,szoveg(g)[:200]); return J
    e('visszatöltött adatok',v(g,'bill_city')=='Pécs' and v(g,'bill_addr')=='Darázs dűlő 22/1.',(v(g,'bill_zip'),v(g,'bill_city'),v(g,'bill_addr')))
    ir(g,'bill_zip','8621'); e('visszatöltött mezőknél 8621 → Zamárdi',v(g,'bill_city')=='Zamárdi',v(g,'bill_city'))
    ir(g,'bill_city','Pécs',var=1100); e('Pécs → a régi irányítószám kiürül',v(g,'bill_zip')=='',repr(v(g,'bill_zip'))); g.locator('.zfb.on [name=bill_zip]').click(); g.wait_for_timeout(300); l=lista(g); e('… és a pécsieket kínálja',l and l['lat'] and l['n']==21,l)
    return J
if __name__=='__main__':
    R=[]; elo='elo' in sys.argv
    if elo: from elo_teszt import elo as elolap
    with bongeszo() as b:
        for mob in (False,True):
            if not elo: db.ir([])
            g=elolap(b,mob) if elo else lap(b,mob,url=T); c=('[előnézet, ' if elo else '[')+('telefon]' if mob else 'gép]'); urlap(g); R+=proba(g,c); R+=ujra(g,c)
            ir(g,'bill_zip','7634'); ir(g,'bill_addr','Dar'); kep(g,'cim-'+('elo-' if elo else '')+('tel' if mob else 'gep'),False); g.context.close()
    print('ÖSSZESEN',sum(R),'jó',len(R)-sum(R),'hibás; JS:',JS_HIBA)
