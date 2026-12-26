from seged import *
import db
def all_(g): return {x['id']:(x['down'],x['tag'],x['btn'],x['flag']) for x in g.evaluate("""()=>[...document.querySelectorAll('.zfb.on .zbl-c:not(.priv)')].map(c=>({id:c.querySelector('.zbl-main').dataset.float,down:c.classList.contains('down')?1:0,tag:(c.querySelector('.zbl-tag')||{}).textContent||'',btn:c.querySelector('.zbl-pick').textContent.replace(/\\s+/g,' ').replace(/FOGLALT|MAX\\. \\d/g,'').trim(),flag:((c.querySelector('.zh-arm text')||{}).textContent)||''}))""")}
def ofr(g): return [x.get_attribute('data-ofr') for x in g.locator('.zfo [data-ofr]').all()]
with bongeszo() as b:
    for es,sorok in (('ures',[(2,0),(3,0),(3,1),(1,3),(4,1),(6,0),(8,0),(9,0),(10,0)]),('kicsik',[(2,0),(3,1),(4,0)]),('vegyes',[(4,0),(6,0)]),('dingifoglalt',[(2,0),(4,0)])):
        db.ir(db.ESET[es]); 
        for f,gy in sorok:
            g=lap(b,False); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,f,gy); jovahagy(g); g.wait_for_timeout(500)
            A=all_(g); print(es,f'{f}+{gy}','| sullyed:',{k:v[1:] for k,v in A.items() if v[0]},'| ajanlat',ofr(g),'| gomb',g.locator('.zfo .zfo-orb').count()); g.context.close()
    db.ir([])
    for mob in (False,True):   # valasztas utan letszamnoveles, vissza; kattintas a sullyedt kartyara
        g=lap(b,mob); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,2,0); jovahagy(g); g.locator('.zbl-pick[data-float="dingi"]').click(); g.wait_for_timeout(300)
        kiv=lambda:g.evaluate("[...document.querySelectorAll('.zfb.on .zbl-c.sel .zbl-main')].map(x=>x.dataset.float)"); print('mob' if mob else 'gep','2 fo:',kiv())
        letszam(g,3,1); jovahagy(g); print(' 4 fo:',kiv(),{k for k,v in all_(g).items() if v[0]}); g.locator('.zbl-c[data-zdn="dingi"] .zbl-pick').click(); g.wait_for_timeout(500); print(' kattintas utan:',kiv(),lepes(g))
        kepre(g,3); 
        if tel(g): jovahagy(g)
        g.locator('.zbl-c[data-zdn="kaloz"] .zbl-main').click(); g.wait_for_timeout(500); print(' foto utan:',kiv(),lepes(g))
        letszam(g,2,0); jovahagy(g); print(' vissza 2:',{k for k,v in all_(g).items() if v[0]}); g.context.close()
    g=lap(b,False); nyit(g,'dingi'); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,4,0); jovahagy(g); print('dingi lapja 4 fo:',ofr(g)); letszam(g,6,0); jovahagy(g); print('dingi lapja 6 fo:',ofr(g)); g.context.close()
    print('JS',JS_HIBA)
