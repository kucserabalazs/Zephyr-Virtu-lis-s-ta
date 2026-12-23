"""24 nyelv: maradt-e magyar szöveg a foglalóban, és elfér-e minden (gép 1440, telefon 390)."""
from seged import *
L='en de fr es it pt nl pl cs sk hr ro ru tr id vi ja ko zh ar ur hi bn'.split()
SZ="""()=>{const r=document.querySelector('.zfb.on .zfb-card'),o=new Set(),w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode()){const e=n.parentElement;if(e.closest('svg,style,.zfb-ntak,.zfb-ntak-in,.zfb-logo'))continue;const t=n.nodeValue.replace(/\\s+/g,' ').trim();if(/[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű]{2}/.test(t))o.add(t)}r.querySelectorAll('[placeholder]').forEach(e=>o.add(e.placeholder));return [...o]}"""
KIL="""()=>{const o=[],W=document.querySelector('.zfb.on .zfb-body'),wr=W.getBoundingClientRect();if(W.scrollWidth>W.clientWidth+1)o.push('oldalirányú görgetés '+W.scrollWidth+'>'+W.clientWidth);document.querySelectorAll('.zfb.on .zfo *, .zfb.on .zfb-side *, .zfb.on .zfb-selbar *').forEach(e=>{if(e.closest('svg'))return;const r=e.getBoundingClientRect();if(!r.width)return;if(r.right>wr.right+1||r.left<wr.left-1)o.push('kilóg: '+e.className+' '+e.textContent.slice(0,40));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&!/zfb-btn/.test(e.className))o.push('belül nem fér el: '+e.className+' '+e.textContent.slice(0,40))});return [...new Set(o)].slice(0,6)}"""
ENG={'Korvett','Dingi','Fregatt','Kalóz','Schooner','Kadett','Email','Pécs'}
def allapotok(g):
    def a(): db.ir([]); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6,1); jovahagy(g); g.locator('.zfo-c').first.click()
    def b(): db.ir(db.ESET['telt']); nyit(g); nap(g,'2027-07-06'); nap(g,'2027-07-09'); letszam(g,16,0); jovahagy(g)
    def b2(): db.ir(db.ESET['telt']); nyit(g); nap(g,'2027-07-03'); nap(g,'2027-07-08'); letszam(g,2,0); jovahagy(g)
    def c(): db.ir(db.ESET['dingifoglalt']); nyit(g,'dingi'); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,4,0); jovahagy(g)
    def d(): db.ir([]); nyit(g,'dingi'); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,4,0); jovahagy(g)
    def e(): db.ir([]); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,1,6); jovahagy(g)
    def f(): db.ir(db.ESET['telt']); nyit(g); nap(g,'2027-07-06')
    def f2(): db.ir(db.ESET['telt']); nyit(g); nap(g,'2027-07-06'); nap(g,'2027-07-08')
    def h(): db.ir(db.ESET['mindig']); nyit(g); nap(g,'2027-07-06'); nap(g,'2027-07-08'); jovahagy(g)
    def i(): db.ir([]); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6,1); jovahagy(g); g.locator('.zfo-c').first.click(); g.locator('.zfb-selbar [data-next]').click()
    def j(): db.ir([]); nyit(g); g.evaluate("document.querySelector('.zfb.on [data-goapt], .zfb.on .zbl-main').click()"); g.wait_for_timeout(200); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6,0); jovahagy(g)
    return dict(ajanlat=a,telt16=b,telt2=b2,dingifoglalt=c,dingi4=d,felnottszabaly=e,foglaltnap=f,foglaltido=f2,nincs=h,adatok=i,sajatnaptar=j)
if __name__=='__main__':
    hiany={}; kilog={}
    with bongeszo() as b:
        for mob in (True,False):
            g=lap(b,mob)
            for nev,fn in allapotok(g).items():
                g.evaluate("localStorage.removeItem('zephyr-bk-draft')"); g.evaluate("ZI18N.setLang('hu')"); g.wait_for_timeout(120); fn(); g.wait_for_timeout(350); hu=set(g.evaluate(SZ))
                k=g.evaluate(KIL); 
                if k: kilog.setdefault(('hu',mob,nev),k)
                for l in L:
                    g.evaluate("(l)=>ZI18N.setLang(l)",l); g.wait_for_timeout(110); m=[t for t in g.evaluate(SZ) if t in hu and not all(x in ENG or not re.search('[a-záéíóöőúüű]{2}',x) for x in re.split(r'[\s·+–,()/]+',t))]
                    for t in m: hiany.setdefault(t,set()).add(l)
                    k=g.evaluate(KIL)
                    if k: kilog.setdefault((l,mob,nev),k)
                    if l in ('de','ru','ar','ja') and nev in ('ajanlat','telt2'): g.evaluate("document.querySelector('.zfb.on .zfo').scrollIntoView()"); g.wait_for_timeout(120); kep(g,f"ny-{l}-{'tel' if mob else 'gep'}-{nev}",False)
                g.evaluate("ZephyrBooking.close()"); g.wait_for_timeout(450)
            g.context.close()
    print('LEFORDÍTATLAN:'); [print('  ',repr(t[:150]),len(v),'nyelven') for t,v in sorted(hiany.items(),key=lambda x:-len(x[1]))]
    print('KILÓG:'); [print('  ',k,v) for k,v in list(kilog.items())[:30]]; print('JS-hibák:',JS_HIBA)
