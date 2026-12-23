"""24 nyelv: maradt-e magyar szöveg a foglalóban, és elfér-e minden (gép 1440, telefon 390)."""
from seged import *
L='en de fr es it pt nl pl cs sk hr ro ru tr id vi ja ko zh ar ur hi bn'.split()
SZ="""()=>{const r=document.querySelector('.zfb.on .zfb-card'),o=new Set(),w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode()){const e=n.parentElement;if(e.closest('svg,style,.zfb-ntak,.zfb-ntak-in,.zfb-logo'))continue;const t=n.nodeValue.replace(/\\s+/g,' ').trim();if(/[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű]{2}/.test(t))o.add(t)}r.querySelectorAll('[placeholder]').forEach(e=>o.add(e.placeholder));return [...o]}"""
KIL="""()=>{const o=[],R=document.querySelector('.zfb.on'),W=R.querySelector('.zfb-body'),cr=R.querySelector('.zfb-card').getBoundingClientRect(),wr=W.getBoundingClientRect(),v=(e)=>{const r=e.getBoundingClientRect();return r.width&&r.height?r:null};
if(W.scrollWidth>W.clientWidth+1)o.push('oldalirányú görgetés '+W.scrollWidth+'>'+W.clientWidth);
const q=(s)=>[...R.querySelectorAll(s)].filter(e=>!e.closest('svg')&&v(e)), t=(e)=>(e.className||e.tagName)+' „'+e.textContent.trim().slice(0,46)+'”';
q('.zfo *, .zfb-cal *, .zfb-side *, .zfb-selbar *, .zfb-hd *').forEach(e=>{const r=v(e),h=e.closest('.zfb-hd,.zfb-selbar')?cr:wr;if(r.right>h.right+1||r.left<h.left-1)o.push('kilóg: '+t(e));const c=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+1&&c.display!=='inline'&&!/zfb-btn|zfa-|zfb-d |zfd-w/.test(e.className+' ')&&!e.closest('.zfa-ban')&&!e.closest('.zfb-steps')&&!(e.matches('.zfd-lap')&&e.querySelector('.zfb-need')))o.push('belül nem fér el: '+t(e));});
/* gombfelirat a gombján belül, a fejléc részei és a sáv részei nem érnek össze */
q('.zfb-btn, .zfo-go, .zfb-paxok, .zfb-back').forEach(b=>{const r=v(b);[...b.querySelectorAll('span,b')].concat(b).forEach(e=>{const g=document.createRange();g.selectNodeContents(e);const k=g.getBoundingClientRect();if(k.width&&(k.right>r.right+.5||k.left<r.left-.5||k.bottom>r.bottom+.5||k.top<r.top-.5))o.push('felirat kilóg a gombból: '+t(b))})});
const x=(a,b,n)=>{const p=q(a)[0],s=q(b)[0];if(!p||!s)return;const r=v(p),u=v(s);if(r.left<u.right-1&&u.left<r.right-1&&r.top<u.bottom-1&&u.top<r.bottom-1)o.push('összeér: '+n)};
x('.zfb-steps','.zfb-x','lépések–bezárás');x('.zfb-steps','.zfb-back','lépések–vissza');x('.zfb-logo b','.zfb-steps','logó–lépések');x('.zfb-selbar .zfd-bi','.zfb-selbar .zfb-btn','sáv szöveg–gomb');
q('.zfb-steps li').forEach((e,i,l)=>{if(i&&v(e).left<v(l[i-1]).right-1&&v(e).right>v(l[i-1]).left+1)o.push('lépések összeérnek '+t(e))});
q('.zfb-logo b').forEach(e=>{if(e.scrollWidth>e.clientWidth+1||v(e).width<e.scrollWidth-1)o.push('a ZEPHYR felirat levágva')});
const B=q('.zfb-selbar')[0];if(B&&v(B).height>(innerWidth<=700?innerHeight*.29:130))o.push('magas alsó sáv: '+Math.round(v(B).height));
return [...new Set(o)].slice(0,7)}"""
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
    import sys
    MERET=[(390,844,True),(375,664,True),(1440,900,False)] if len(sys.argv)<2 else [tuple(int(x) for x in a.split('x'))+(int(a.split('x')[0])<=700,) for a in sys.argv[1:]]
    hiany={}; kilog={}; db_=0
    with bongeszo() as b:
        for w,h,mob in MERET:
            g=lap(b,mob,w=w,h=h)
            for nev,fn in allapotok(g).items():
                g.evaluate("localStorage.removeItem('zephyr-bk-draft')"); g.evaluate("ZI18N.setLang('hu')"); g.wait_for_timeout(120); fn(); g.wait_for_timeout(300)
                KP=[None] if not mob or lepes(g)[0]>2 else list(range(lepes(g)[1],0,-1))
                for kp in KP:
                    g.evaluate("ZI18N.setLang('hu')"); g.wait_for_timeout(100)
                    if kp: kepre(g,kp)
                    hu=set(g.evaluate(SZ)); k=g.evaluate(KIL); db_+=1
                    if k: kilog.setdefault(('hu',w,nev,kp),k)
                    for l in L:
                        g.evaluate("(l)=>ZI18N.setLang(l)",l); g.wait_for_function("()=>{const e=document.querySelector('.zfb.on .zfb-steps li span');return e&&e.textContent!=='Mikor'}",timeout=9000); g.wait_for_timeout(70); db_+=1
                        for t in [t for t in g.evaluate(SZ) if t in hu and not all(x in ENG or not re.search('[a-záéíóöőúüű]{2}',x) for x in re.split(r'[\s·+–,()/]+',t))]: hiany.setdefault(t,set()).add(l)
                        k=g.evaluate(KIL)
                        if k: kilog.setdefault((l,w,nev,kp),k)
                        if w in (390,1440) and l in ('de','ru','ar','ja') and nev in ('ajanlat','telt2'): g.wait_for_timeout(60); kep(g,f"ny-{l}-{w}-{nev}-{kp or 0}",False)
                g.evaluate("ZephyrBooking.close()"); g.wait_for_timeout(400)
            g.context.close(); print(w,h,'kész',flush=True)
    print('LEFORDÍTATLAN:'); [print('  ',repr(t[:150]),len(v),'nyelven') for t,v in sorted(hiany.items(),key=lambda x:-len(x[1]))]
    print('KILÓG:',len(kilog)); [print('  ',k,v) for k,v in list(kilog.items())[:26]]; print('ellenőrzött nézet:',db_,'JS-hibák:',JS_HIBA)
