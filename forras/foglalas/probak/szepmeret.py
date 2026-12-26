"""SZÉP-kártyák mérése több kijelzőszélességen: nem lóg ki, nem törik szét, képek betöltve, betűméret, kattintható magasság."""
from szepkep import *
M='''()=>{const f=document.querySelector('.zfb.on .fz'),p=f.querySelector('.fz-p:not([hidden])'),r=(e)=>e.getBoundingClientRect(),P=r(p),o=[];
 p.querySelectorAll('.fz-szk').forEach(k=>{const K=r(k),i=k.querySelector('img,i'),I=r(i),b=k.querySelector('b'),em=k.querySelector('em'),s=k.querySelector('span');const l=e=>{const g=document.createRange();g.selectNodeContents(e);return new Set([...g.getClientRects()].map(x=>Math.round(x.top/4))).size};
  o.push({n:b.textContent,kilog:K.right>P.right+.5||K.left<P.left-.5||r(b).right>K.right-4||r(s).right>K.right-4,kep:Math.round(I.width)+'x'+Math.round(I.height),jo:i.tagName!=='IMG'||i.naturalWidth===420,cimsor:l(b),emsor:l(em),szoveg:l(s),b:getComputedStyle(b).fontSize,s:getComputedStyle(s).fontSize})});
 const w=p.querySelector('.fz-way'),c=[...p.querySelectorAll('.fz-way small')].map(x=>r(x).bottom),sl=p.querySelector('.fz-slip'),sc=document.querySelector('.zfb.on .zfb-bd, .zfb.on');
 return {szeles:Math.round(P.width),k:o,res:Math.round(r(sl).top-Math.max(...c)),oldalra:document.documentElement.scrollWidth>innerWidth+1}}'''
F='''()=>{const s=document.querySelector('footer .szep'),S=s.getBoundingClientRect();return {w:Math.round(S.width),oldalra:document.documentElement.scrollWidth>innerWidth+1,k:[...s.children].map(x=>{const i=x.querySelector('img,i').getBoundingClientRect(),e=x.querySelector('img');return [Math.round(i.width)+'x'+Math.round(i.height),x.innerText.trim().replace(/\\s+/g,' '),e?e.naturalWidth:'jel',i.right<=S.right+.5]})}}'''
def lap2(b,w,h,mob,url):
    c=b.new_context(viewport={'width':w,'height':h},locale='hu-HU',is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1); g=c.new_page(); g.goto(U+url if 'U' in globals() else 'http://127.0.0.1:8123/'+url,wait_until='domcontentloaded'); return g
if __name__=='__main__':
    baj=0; n=0
    with bongeszo() as b:
        for w,h,mob in ((320,640,True),(360,740,True),(390,844,True),(430,932,True),(700,900,False),(820,1100,False),(1024,768,False),(1440,900,False),(1920,1080,False)):
            g=kesz(b,mob); g.set_viewport_size({'width':w,'height':h}); g.wait_for_timeout(300); g.locator('.zfb.on [data-fz="szep"]').click(); g.wait_for_timeout(500)
            for i in g.locator('.zfb.on .fz-szk img').all(): i.scroll_into_view_if_needed()
            g.wait_for_timeout(300); m=g.evaluate(M); hib=[x['n'] for x in m['k'] if x['kilog'] or not x['jo'] or x['emsor']!=1 or x['cimsor']>2]; r=bool(hib) or m['res']<14 or m['oldalra'] or len(m['k'])!=3; baj+=r; n+=1
            print('✗' if r else '✓',w,'fizetés',m,flush=True); g.context.close()
            g=lap(b,mob,url='uj/?nointro'); g.set_viewport_size({'width':w,'height':h}); g.wait_for_timeout(900); g.locator('footer .szep').scroll_into_view_if_needed(); g.wait_for_timeout(700); m=g.evaluate(F); r=m['oldalra'] or any((k[2]!='jel' and k[2]!=420) or not k[3] for k in m['k']); baj+=r; n+=1; print('✗' if r else '✓',w,'lábléc',m,flush=True); g.context.close()
    print('ÖSSZESEN',n-baj,'jó',baj,'hibás; JS-hibák:',JS_HIBA)
