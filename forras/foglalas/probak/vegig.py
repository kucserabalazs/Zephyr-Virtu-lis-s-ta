"""Teljes foglalás végig (helyi kiszolgáló, tesztkód): az ajánlat ára = a szerver végösszege, mindenki elfér, minden apartmanban van felnőtt."""
from seged import *
import json, time
T='uj/?teszt=67ea60f108d1ee9ca906'
def dbol(): return json.loads(open(db.P,encoding='utf-8').read().split('\n',1)[1])
def ar(t): return int(re.sub(r'[^\d]','',t))
CAP=dict(korvett=4,dingi=2,fregatt=4,kaloz=2,schooner=4)
def adatok(g):
    for n,v in dict(name='Teszt Elek',phone='+36301234567',email='teszt@example.com',bill_name='Teszt Elek',bill_zip='7634',bill_addr='Darázs dűlő 22/1').items(): g.fill(f'.zfb.on [name={n}]',v)
    g.press('.zfb.on [name=bill_zip]','Tab'); g.wait_for_timeout(500)
    if not g.input_value('.zfb.on [name=bill_city]'): g.fill('.zfb.on [name=bill_city]','Pécs')
    g.check('.zfb.on [name=accept]',force=True)
def egy(b,mob,pre,f,gy,melyik=0,foglalt=(),ci='2027-06-10',co='2027-06-14',alt=None):
    db.ir(list(foglalt)); g=lap(b,mob,url=T); nyit(g,pre); nap(g,ci); nap(g,co); l=letszam(g,f,gy); assert l==(f,gy),('létszám',l); jovahagy(g); g.wait_for_timeout(200)
    k=g.locator('.zfo [data-alt]' if alt is not None else '.zfo [data-ofr]').nth(alt if alt is not None else melyik); p=ar(k.locator('.zfo-pr b').inner_text()); kulcs=k.get_attribute('data-alt') or k.get_attribute('data-ofr'); k.click(); g.wait_for_timeout(300)
    sav=g.locator('.zfb-selbar').inner_text(); assert ar(sav.split('·')[-1].split('Ft')[0])==p,('sáv ára',sav,p)
    g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(250); veg=ar(g.locator('.zfb.on .zfb-row.total b').inner_text()); assert veg==p,('végösszeg',veg,p); elo=ar(g.locator('.zfb.on .zfb-row.dep b').inner_text())
    adatok(g); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .zfb-done, .zfb.on .dn-h, .zfb.on .zfb-err',timeout=20000); g.wait_for_timeout(200); t=szoveg(g)
    B_=[x for x in dbol()['bookings'] if x.get('test')]; ids=kulcs.split('|')[-1].split('+')
    assert [x['apt'] for x in B_]==ids,('apartmanok',[x['apt'] for x in B_],ids); assert sum(x['adults'] for x in B_)==f and sum(x['children'] for x in B_)==gy,'létszám a szerveren'
    assert all(x['adults']>=1 and x['adults']+x['children']<=CAP[x['apt']] for x in B_),'férőhely'; assert sum(x['total'] for x in B_)==p,('szerver ára',sum(x['total'] for x in B_),p); assert sum(x['deposit'] for x in B_)==elo,('előleg',sum(x['deposit'] for x in B_),elo)
    if alt is not None: assert (B_[0]['checkin'],B_[0]['checkout'])==tuple(kulcs.split('|')[:2])
    g.context.close(); return f"{'+'.join(ids)} {p} Ft, előleg {elo}"
if __name__=='__main__':
    ok=0; rossz=0
    def fut(nev,*a,**k):
        global ok,rossz
        try: print('✓',nev,'→',egy(b,*a,**k),flush=True); ok+=1
        except Exception as e: print('✗',nev,'→',str(e)[:400].replace('\n',' '),flush=True); rossz+=1
    with bongeszo() as b:
        for n in range(1,17): fut(f'{n} fő, főgomb, {"telefon" if n%2 else "gép"}',bool(n%2),None,n,0,min(n%3,0 if n in (15,16) else 1))
        for pre,n in (('dingi',6),('kaloz',10),('korvett',7),('fregatt',12),('schooner',16)): fut(f'{n} fő a(z) {pre} lapjáról',n%4!=0,pre,n,0)
        for f,gy in ((2,2),(2,4),(3,5),(1,3),(4,10)): fut(f'{f} felnőtt + {gy} gyermek',True,None,f,gy)
        fut('telt ház, 6 fő, korábbi időpont',True,None,6,0,foglalt=db.ESET['telt'],ci='2027-07-06',co='2027-07-09',alt=0)
        fut('telt ház, 6 fő, későbbi időpont',False,None,6,0,foglalt=db.ESET['telt'],ci='2027-07-06',co='2027-07-09',alt=1)
        fut('Dingi foglalt, másik apartman',True,'dingi',2,0,foglalt=db.ESET['dingifoglalt'])
        fut('Dingi foglalt, Dingi máskor',False,'dingi',2,0,foglalt=db.ESET['dingifoglalt'],alt=1)
        fut('csak Dingi+Kalóz szabad, 4 fő',True,None,4,0,foglalt=db.ESET['kicsik'])
    print('ÖSSZESEN',ok,'jó',rossz,'hibás; JS-hibák:',JS_HIBA)
