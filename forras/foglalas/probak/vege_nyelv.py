"""A foglalás vége 24 nyelven: maradt-e magyar szöveg, elfér-e minden; és hogy a lap a „Sikeres foglalás!” felirattal nyílik."""
import sys
from vege import *
from nyelvek import L,SZ,ENG
KIL="""()=>{const o=[],R=document.querySelector('.zfb.on'),W=R.querySelector('.zfb-body'),wr=W.getBoundingClientRect(),v=(e)=>{const r=e.getBoundingClientRect();return r.width&&r.height?r:null},t=(e)=>(e.className||e.tagName)+' „'+e.textContent.trim().slice(0,50)+'”';
if(W.scrollWidth>W.clientWidth+1)o.push('oldalirányú görgetés '+W.scrollWidth+'>'+W.clientWidth);
const q=(s)=>[...R.querySelectorAll(s)].filter(e=>!e.closest('svg')&&v(e));
q('.dn-top *, .dn-tt *').forEach(e=>{const s=e.closest('section').getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const k=g.getBoundingClientRect();if(k.width&&(k.right>s.right-4||k.left<s.left+4))o.push('kilóg a kártyából: '+t(e));if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')o.push('belül nem fér el: '+t(e))});
q('.dn-tt .zfb-btn').forEach(b=>{const r=v(b),g=document.createRange();g.selectNodeContents(b);const k=g.getBoundingClientRect();if(k.right>r.right-4||k.left<r.left+4||k.bottom>r.bottom||k.top<r.top)o.push('felirat kilóg a gombból: '+t(b))});
/* a kép, a cím, az összeg és a gomb nem érnek össze */
q('.dn-tt li').forEach(l=>{const e=['i','.dn-c','.dn-hat','small','.dn-fiz strong','.dn-fiz em','.zfb-btn'].map(s=>l.querySelector(s)).filter(Boolean).map(x=>{const g=document.createRange();g.selectNodeContents(x);return [x,x.tagName==='I'?x.getBoundingClientRect():g.getBoundingClientRect()]});
for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++){const a=e[i][1],b=e[j][1];if(a.left<b.right-2&&b.left<a.right-2&&a.top<b.bottom-3&&b.top<a.bottom-3)o.push('összeér: '+t(e[i][0])+' / '+t(e[j][0]))}});
const h=q('.dn-top h2')[0],hr=v(h),i=q('.dn-top>img')[0].getBoundingClientRect(),g=document.createRange();g.selectNodeContents(h);const k=g.getBoundingClientRect();if(k.left<i.right&&k.right>i.left&&k.top<i.bottom&&k.bottom>i.top)o.push('a cím ráér a képre');
return [...new Set(o)].slice(0,8)}"""
if __name__=='__main__':
    MERET=[(390,844),(360,640),(1440,900),(1024,700)] if len(sys.argv)<2 else [tuple(int(x) for x in a.split('x')) for a in sys.argv[1:]]
    hi={}; ki={}; n=0
    with bongeszo() as b:
        for w,h in MERET:
            mob=w<=700
            for f,kw in ((6,dict(card=True,iban=True)),(2,dict(inst=False))):
                g=kesz(b,mob,w=w,h=h,f=f,**kw); hu=set(g.evaluate(SZ)); k=g.evaluate(KIL); n+=1
                if k: ki[('hu',w,f)]=k
                for l in L:
                    g.evaluate("(l)=>ZI18N.setLang(l)",l); g.wait_for_function("()=>{const e=document.querySelector('.zfb.on .zfb-steps li span');return e&&e.textContent!=='Mikor'}",timeout=9000); g.wait_for_timeout(90); n+=1
                    for t in [t for t in g.evaluate(SZ) if t in hu and not all(x in ENG or not re.search('[a-záéíóöőúüű]{2}',x) for x in re.split(r'[\s·+–,()/]+',t))]: hi.setdefault(t,set()).add(l)
                    k=g.evaluate(KIL)
                    if k: ki[(l,w,f)]=k
                    if f==6 and w in (390,1440) and l in ('de','nl','ru','ar','ja','fr','vi','pl'): g.evaluate("document.querySelector('.zfb.on .zfb-body').scrollTop=0"); g.wait_for_timeout(60); kep(g,f'vny-{l}-{w}',False)
                    g.evaluate("ZI18N.setLang('hu')"); g.wait_for_timeout(30)
                g.context.close()
            print(w,h,'kész',flush=True)
    print('LEFORDÍTATLAN:'); [print('  ',repr(t[:150]),len(v),sorted(v)[:5]) for t,v in sorted(hi.items(),key=lambda x:-len(x[1]))]
    print('GOND:',len(ki)); [print('  ',k,v) for k,v in list(ki.items())[:30]]; print('ellenőrzött nézet:',n,'JS-hibák:',JS_HIBA)
