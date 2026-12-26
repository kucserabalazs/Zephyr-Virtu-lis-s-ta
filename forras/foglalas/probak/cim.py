"""Automata címkitöltés: irányítószám ↔ település, lehetséges városok, nagyváros → utcalista. Valódi gépeléssel, gépen és telefonon.
KÖTELEZŐ minden átadás és feltöltés előtt (Balázs, 2026-12-26: „most már ne kelljen miatta többször szólnom”):
    cim.py          a helyi szerverrel (mint az éles oldal), a kezdőoldalon és a 3D bejárás oldalán
    cim.py teszt    a GitHub-tesztoldal (github.io): ott nincs szerverprogram – a tesztoldal.sh építménye kell hozzá
    cim.py hiba     elakadt, hibás vagy lassú válaszok: a kitöltésnek akkor is meg kell jönnie
    cim.py elo      a claude.ai-előnézet építménye, szerver nélkül"""
import sys, json, mimetypes, os, urllib.parse
from seged import *
from vegig import T
def utak(g):
    """a megnyílt lista elemei: érték + kis felirat"""
    return g.evaluate("[...document.querySelectorAll('.zfb.on .zfb-sug button')].map(b=>[b.dataset.sv,(b.querySelector('small')||{textContent:''}).textContent])")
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
    # 2026-12-26: üres űrlapon a lehetséges városok, az első számjegyre a települések, az utcák maguktól
    f=lambda n: g.locator(f'.zfb.on [name={n}]')
    f('bill_city').click(); g.wait_for_timeout(400); l=lista(g); u=utak(g); e('üres település mező: a 26 nagyváros, Budapesttel elöl, köztük Pécs',lt(l) and len(u)==26 and u[0][0]=='Budapest' and ['Pécs',''] in u,(l,[x[0] for x in u][:6]))
    ir(g,'bill_city','p'); u=[x[0] for x in utak(g)]; e('„p” → Pécs az első, utána a nagyobb p-s városok',lt(lista(g)) and u[:3]==['Pécs','Pápa','Paks'],u[:5])
    ir(g,'bill_city','pec'); u=[x[0] for x in utak(g)]; e('„pec” ékezet nélkül is Pécs az első',u[:1]==['Pécs'],u[:4])
    ir(g,'bill_city',''); e('kitörölve újra a 26 nagyváros jön',len(utak(g))==26,len(utak(g)))
    ir(g,'bill_zip','7',var=700); l=lista(g); u=utak(g); e('„7” → a 7-tel kezdődő városok, Pécs, Kaposvár, Szekszárd elöl',lt(l) and [x[0] for x in u][:3]==['Pécs','Kaposvár','Szekszárd'],u[:4])
    ir(g,'bill_zip','76',var=700); u=utak(g); e('„76” → Pécs az első, az irányítószámaival',u[0][0]=='Pécs' and u[0][1].startswith('76') and '–' in u[0][1],u[:3])
    if u: g.locator('.zfb.on .zfb-sug button[data-sv="Pécs"]').click(); g.wait_for_timeout(400); l=lista(g); u=utak(g); e('Pécs kiválasztva → beíródik, és jönnek a pécsi irányítószámok',v(g,'bill_city')=='Pécs' and lt(l) and ['7634',''] in u and all(x[0].startswith('76') for x in u),(v(g,'bill_city'),len(u)))
    if ['7634',''] in u: g.locator('.zfb.on .zfb-sug button[data-sv="7634"]').click(); g.wait_for_timeout(400); e('7634 kiválasztva, a lista becsukódik',v(g,'bill_zip')=='7634' and v(g,'bill_city')=='Pécs' and not lista(g),(v(g,'bill_zip'),v(g,'bill_city')))
    f('bill_addr').click(); g.wait_for_timeout(500); l=lista(g); u=[x[0] for x in utak(g)]; e('üres utca mezőbe lépve a 7634 összes (190) utcája, ábécérendben',lt(l) and len(u)==190 and u[0]=='Áfonya utca' and 'Darázs dűlő' in u,(len(u),u[:3]))
    if 'Darázs dűlő' in u: g.locator('.zfb.on .zfb-sug button[data-sv="Darázs dűlő"]').click(); g.wait_for_timeout(250); g.keyboard.type('22/1.'); g.wait_for_timeout(300); e('… onnan választva, házszámmal',v(g,'bill_addr')=='Darázs dűlő 22/1.' and not lista(g),repr(v(g,'bill_addr')))
    ir(g,'bill_addr',''); ir(g,'bill_city','Siófok',var=1100); f('bill_addr').click(); g.wait_for_timeout(400); e('más városnál nem maradnak ott a pécsi utcák',not lista(g) and v(g,'bill_zip')=='8600',(v(g,'bill_zip'),lista(g)))
    ir(g,'bill_city',''); ir(g,'bill_zip','862',var=700); u=utak(g); e('„862” → köztük Zamárdi 8621',['Zamárdi','8621'] in u,u[:8])
    if ['Zamárdi','8621'] in u: g.locator('.zfb.on .zfb-sug button[data-sv="Zamárdi"]').click(); g.wait_for_timeout(400); e('Zamárdi kiválasztva → 8621 is beíródik',(v(g,'bill_zip'),v(g,'bill_city'))==('8621','Zamárdi') and not lista(g),(v(g,'bill_zip'),v(g,'bill_city')))
    ir(g,'bill_city',''); ir(g,'bill_zip',''); g.evaluate("""()=>{window.__vill=0;const m=new MutationObserver(x=>{for(const r of x)for(const n of r.addedNodes)if(n.classList&&n.classList.contains('zfb-sug'))__vill++});m.observe(document.querySelector('.zfb.on'),{childList:true,subtree:true});window.__mo=m}""")
    ir(g,'bill_zip','7634',torol=False); n=g.evaluate("(__mo.disconnect(),__vill)"); e('egyben beírt 7634 → Pécs, közben nem ugrál a lista',v(g,'bill_city')=='Pécs' and n==0,(v(g,'bill_city'),n))
    ir(g,'bill_zip','8621'); e('8621 → Zamárdi',v(g,'bill_city')=='Zamárdi',v(g,'bill_city'))
    ir(g,'bill_zip','7634'); e('7634 → Pécs',v(g,'bill_city')=='Pécs',v(g,'bill_city'))
    ir(g,'bill_addr','Dar'); l=lista(g); e('Pécs, „Dar”: utcalista látszik, elöl a 7634-es',lt(l) and '7634' in l['elso'][0],l)
    if l: g.locator('.zfb.on .zfb-sug button[data-sv="Darázs dűlő"]').click(); g.wait_for_timeout(300); g.keyboard.type('22/1.'); g.wait_for_timeout(300); e('utca kiválasztva, házszám hozzáírva',v(g,'bill_addr')=='Darázs dűlő 22/1.' and not lista(g),repr(v(g,'bill_addr')))
    ir(g,'bill_city','Zamárdi',var=1100); e('fordítva: Zamárdi begépelve → 8621',v(g,'bill_zip')=='8621',v(g,'bill_zip'))
    ir(g,'bill_zip','7634'); e('újra 7634 → Pécs',v(g,'bill_city')=='Pécs',v(g,'bill_city'))
    ir(g,'bill_city','Siófok',var=100); el(g); e('Siófok beírva, mezőből kilépve → 8600',v(g,'bill_zip')=='8600',v(g,'bill_zip'))
    ir(g,'bill_city','Zam'); l=lista(g); e('„Zam” → településlista látszik',lt(l) and l['elso'][0].startswith('Zamárdi'),l)
    if l: g.locator('.zfb.on .zfb-sug button').first.click(); g.wait_for_timeout(400); e('listából Zamárdi → 8621',v(g,'bill_zip')=='8621',v(g,'bill_zip'))
    ir(g,'bill_zip','3882'); e('3882: két falu, a régi település kiürül',v(g,'bill_city')=='',repr(v(g,'bill_city'))); u=utak(g); e('… és a két falu rögtön ott van az irányítószám alatt',lt(lista(g)) and [x[0] for x in u]==['Abaújalpár','Abaújkér'],u)
    el(g); g.locator('.zfb.on [name=bill_city]').click(); g.wait_for_timeout(350); l=lista(g); e('… és a mezőbe lépve a két falut kínálja',lt(l) and l['n']==2,l)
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
    ir(g,'bill_city',''); ir(g,'bill_zip','7634',var=60)   # mint 2026-12-26-án Balázsnál: 7634 megvan, a település üres
    g.evaluate("""()=>{const k='zephyr-bk-draft',d=JSON.parse(localStorage.getItem(k));d.form.bill_zip='7634';d.form.bill_city='';d.form.bill_addr='';localStorage.setItem(k,JSON.stringify(d));localStorage.setItem=()=>{}}"""); g.reload(); g.wait_for_function('window.ZephyrBooking && window.ZI18N'); g.evaluate("ZephyrBooking.open({})"); g.wait_for_selector('.zfb.on [name=bill_zip]'); g.wait_for_timeout(900)
    e('félbehagyott 7634, üres település → megnyitáskor magától Pécs',(v(g,'bill_zip'),v(g,'bill_city'))==('7634','Pécs'),(v(g,'bill_zip'),v(g,'bill_city')))
    ir(g,'bill_zip','8621'); ir(g,'bill_city','Pécs',var=1100); e('Pécs → a régi irányítószám kiürül',v(g,'bill_zip')=='',repr(v(g,'bill_zip'))); g.locator('.zfb.on [name=bill_zip]').click(); g.wait_for_timeout(300); l=lista(g); e('… és a pécsieket kínálja',l and l['lat'] and l['n']==21,l)
    return J
GH='https://kucserabalazs.github.io/Zephyr-Virtu-lis-s-ta/'; GD='/home/claude/pages/Zephyr-Virtu-lis-s-ta/'
def ghlap(b,mob,ut='weboldal/uj/'):
    """a GitHub-tesztoldal utánzata: ugyanaz a cím, a fájlok a tesztoldal.sh építményéből, szerverprogram nincs (404)"""
    def ki(r):
        u=r.request.url
        if not u.startswith(GH): return r.abort()
        p=urllib.parse.unquote(u[len(GH):].split('?')[0].split('#')[0]); p+='index.html' if p.endswith('/') else ''
        if p.endswith(('.mp4','.webm')) or not os.path.isfile(GD+p): return r.fulfill(status=404,body='')
        r.fulfill(body=open(GD+p,'rb').read(),content_type='text/javascript' if p.endswith('.js') else mimetypes.guess_type(p)[0] or 'application/octet-stream')
    c=b.new_context(viewport=dict(width=390 if mob else 1440,height=844 if mob else 900),locale='hu-HU',reduced_motion='reduce',is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1)
    c.route(re.compile('.*'),ki); g=c.new_page(); g.set_default_timeout(20000); g.on('pageerror',lambda e:JS_HIBA.append(str(e)[:300])); g.goto(GH+ut,wait_until='domcontentloaded'); g.wait_for_function('window.ZephyrBooking && window.ZI18N'); return g
def rovid(g,cimke):
    J=[]
    def e(n,ok,a=''): J.append(bool(ok)); print(('✓' if ok else '✗'),cimke,n,a,flush=True)
    urlap(g); ir(g,'bill_zip','7634'); e('7634 → Pécs',v(g,'bill_city')=='Pécs',v(g,'bill_city')); g.locator('.zfb.on [name=bill_addr]').click(); g.wait_for_timeout(500); e('a 190 utca magától',len(utak(g))==190,len(utak(g))); return J
def hibak(b):
    """a lista akkor is megjön, ha a saját fájl vagy a szerver elakad, hibázik (520), vagy csak lassan válaszol"""
    J=[]
    def e(n,ok,a=''): J.append(bool(ok)); print(('✓' if ok else '✗'),'[hiba]',n,a,flush=True)
    F=re.compile(r'foglalas/cim/'); S=re.compile(r'r=irsz')
    for nev,fajl,szerver,var in (('a saját fájl kétszer 520, harmadszorra jó',(520,520),(520,),6000),('a saját fájl hiányzik (404), a szerver adja',(404,)*9,(),3500),('mindkettő hibázik kétszer-kétszer, utána jó',(500,520),(520,),6000),('megszakadt kapcsolat, utána jó',(0,),(),2500),('hibás tartalom (HTML) a fájl helyett, a szerver adja',(-1,)*9,(),3500),('lassú (2 mp) válasz: a hamarabb beírt 7634 is Pécs lesz',(-2,),(),4500)):
        db.ir([]); g=lap(b,False,url=T); n=dict(f=0,s=0)
        def rout(r,mi,L):
            i=n[mi]; n[mi]+=1; k=L[i] if i<len(L) else 200
            if k==200: return r.continue_()
            if k==0: return r.abort()
            if k==-1: return r.fulfill(status=200,content_type='text/html',body='<!doctype html><p>hiba</p>')
            if k==-2: import time; time.sleep(2); return r.continue_()
            r.fulfill(status=k,body='')
        g.route(F,lambda r: rout(r,'f',fajl)); g.route(S,lambda r: rout(r,'s',szerver))
        urlap(g); ir(g,'bill_zip','7634',var=var); e(nev,v(g,'bill_city')=='Pécs',(v(g,'bill_city'),n)); g.context.close()
    return J
def idegen(b):
    """külföldi vendég: német oldalon az irányítószám első számjegyeire ne jöjjenek magyar városok; a teljes magyar szám ott is kitölt"""
    J=[]
    def e(n,ok,a=''): J.append(bool(ok)); print(('✓' if ok else '✗'),'[német oldal]',n,a,flush=True)
    db.ir([]); g=lap(b,False,lang='de',url=T); urlap(g); ir(g,'bill_zip','80',var=700); e('„80” → nincs lista',not lista(g),lista(g)); g.locator('.zfb.on [name=bill_city]').click(); g.wait_for_timeout(400); e('üres település mezőben nincs lista',not lista(g),lista(g))
    ir(g,'bill_zip','7634'); e('7634 → Pécs',v(g,'bill_city')=='Pécs',v(g,'bill_city')); g.context.close(); return J
if __name__=='__main__':
    R=[]; M=[x for x in sys.argv[1:]] or ['szerver']
    if 'elo' in M: from elo_teszt import elo as elolap
    with bongeszo() as b:
        for m in M:
            if m=='hiba': R+=hibak(b); continue
            for mob in (False,True):
                if m=='szerver': db.ir([])
                g=elolap(b,mob) if m=='elo' else ghlap(b,mob) if m=='teszt' else lap(b,mob,url=T); c={'elo':'[előnézet, ','teszt':'[tesztoldal, ','szerver':'['}[m]+('telefon]' if mob else 'gép]'); urlap(g); R+=proba(g,c); R+=ujra(g,c)
                ir(g,'bill_zip','7634'); ir(g,'bill_addr','Dar'); kep(g,'cim-'+m+('-tel' if mob else '-gep'),False); g.context.close()
            if m=='szerver': R+=idegen(b); db.ir([]); g=lap(b,False,url='virtualis-seta/?noxr&teszt=67ea60f108d1ee9ca906'); R+=rovid(g,'[3D bejárás oldala]'); g.context.close()
            if m=='teszt': g=ghlap(b,False,'weboldal/virtualis-seta/?noxr'); R+=rovid(g,'[tesztoldal, 3D bejárás]'); g.context.close()
    print('ÖSSZESEN',sum(R),'jó',len(R)-sum(R),'hibás; JS:',JS_HIBA)
    sys.exit(0 if all(R) and not JS_HIBA else 1)
