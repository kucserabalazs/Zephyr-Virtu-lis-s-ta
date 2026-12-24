# nyelvuj.py nyelvek… – az új telefonos jegyzék feliratai minden nyelven: kiférnek-e, elég nagyok-e
import sys,collections
from playwright.sync_api import sync_playwright
L=sys.argv[1].split(','); S=[(390,664),(360,640),(768,1024),(844,390)]
P='korvett korvett/konyha korvett/nappali korvett/halo korvett/furdo korvett/terasz dingi/szoba korvett/konyha/tray korvett/konyha/bin korvett/konyha/pan korvett/furdo/vanity korvett/halo/nightlamp korvett/halo/blanket korvett/konyha/corkscrew korvett/furdo/amenity'.split()
JS='''()=>{const o=[],H=document.documentElement,q=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetWidth&&e.getClientRects().length),fs=e=>parseFloat(getComputedStyle(e).fontSize),t=e=>e.textContent.trim().slice(0,34),r=e=>e.getBoundingClientRect();
 if(H.scrollWidth>innerWidth+1)o.push('OLDAL KILÓG '+(H.scrollWidth-innerWidth));
 const sor=e=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect()};
 for(const e of q('.rekesz b')){if(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)o.push('REKESZ VÁGVA '+t(e));if(fs(e)<13.5)o.push('REKESZ APRÓ '+fs(e)+' '+t(e))}
 for(const e of q('#szobasav b')){const a=sor(e);if(e.scrollWidth>e.clientWidth+1||a.left<0||a.right>innerWidth)o.push('SÁV VÁGVA '+t(e));if(fs(e)<12)o.push('SÁV APRÓ '+fs(e)+' '+t(e))}
 const sb=q('#szobasav b').map(sor);for(let i=1;i<sb.length;i++){const a=sb[i-1],b=sb[i];if(Math.max(a.left,b.left)<Math.min(a.right,b.right)-.5)o.push('SÁV ÖSSZEÉR '+i)}
 for(const e of q('.szobaracs b,.szobak b')){const a=sor(e),p=r(e.closest('a'));if(a.left<p.left+1||a.right>p.right-1)o.push('CSEMPE KILÓG '+t(e));if(fs(e)<(e.closest('.szobak')?11:14))o.push('CSEMPE APRÓ '+fs(e)+' '+t(e))}
 for(const e of q('.dolog .c b,.nyfoto .mz b')){const p=r(e.closest('.dolog,.mz')),a=r(e);if(e.scrollWidth>e.clientWidth+2||a.left<p.left-2||a.right>p.right+2)o.push('POLC KILÓG '+t(e));if(e.closest('.dolog')&&a.height>58)o.push('POLC 3+ SOR '+Math.round(a.height)+' '+t(e))}
 for(const e of q('#dokk a span')){const a=sor(e),p=r(e.closest('a'));if(a.left<p.left-1||a.right>p.right+1)o.push('DOKK KILÓG '+t(e));if(fs(e)<10.4)o.push('DOKK APRÓ '+fs(e)+' '+t(e))}
 const T=document.querySelector('#targylap');if(!T.hidden){const a=r(T),d=Math.min(innerHeight,r(document.querySelector('#dokk')).top),f=r(document.querySelector('#fej')).bottom,x=r(T.querySelector('.bz'));if(d-a.bottom<96)o.push('KEVÉS POLC '+Math.round(d-a.bottom));if(H.classList.contains('kepes')&&a.top-f<112)o.push('ALACSONY KÉP '+Math.round(a.top-f));if(T.scrollWidth>T.clientWidth+1)o.push('TÁBLA KILÓG');for(const e of T.querySelectorAll('b,.holvan')){const c=sor(e);if(c.left<x.right&&c.right>x.left&&c.top<x.bottom-2&&c.bottom>x.top)o.push('X ALATT '+t(e))}}
 return o}'''
R=collections.OrderedDict(); T=collections.Counter()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for l in L:
        for w,h in S:
            c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,reduced_motion='reduce'); g=c.new_page(); g.goto(f'http://127.0.0.1:8101/felszereles/?lang={l}#korvett'); g.wait_for_timeout(1500)
            for x in P:
                g.evaluate('u=>{location.hash="#"+u}',x); g.wait_for_timeout(420)
                for e in g.evaluate(JS): R.setdefault((l,w,e),x); T[l]+=1
            c.close()
        print(l,T[l],flush=True)
    b.close()
for (l,w,e),x in R.items(): print(l,w,x,'|',e)
print('összes',len(R))
