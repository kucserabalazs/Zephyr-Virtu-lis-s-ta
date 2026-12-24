"""A foglalás vége sok képernyőméretben és minden változatban (fizetés kártyával is, kérelem mód, tesztfoglalás, 5 apartman)."""
from vege import *
E="""()=>{const B=document.querySelector('.zfb.on .zfb-body'),h=B.querySelector('.dn-top h2').getBoundingClientRect(),b=B.getBoundingClientRect(),g=B.querySelector('.dn-tt .zfb-btn'),r=g&&g.getBoundingClientRect(),t=B.querySelector('.dn-tt .dn-h').getBoundingClientRect();return {tetejen:B.scrollTop===0,cim:h.top>=b.top&&h.bottom<=b.bottom,teendok:t.bottom<=b.bottom,gomb:r?r.bottom<=b.bottom:null,oldalra:B.scrollWidth-B.clientWidth,fokusz:document.activeElement===B.querySelector('.dn-top h2')}}"""
if __name__=='__main__':
    with bongeszo() as b:
        for n,w,h,kw in (('390',390,844,{}),('375',375,664,{}),('360',360,640,{}),('320',320,568,{}),('430',430,932,{}),('1440',1440,900,{}),('1366',1366,650,{}),('1920',1920,1080,{}),('1024',1024,700,{}),('820',820,1100,{}),('fekvo',844,390,{}),
            ('kartya',1440,900,dict(card=True,iban=True)),('kartyatel',390,844,dict(card=True)),('kerelem',1440,900,dict(inst=False)),('kerelemtel',390,844,dict(inst=False)),('teszt',390,844,dict(teszt=True,url='uj/?teszt=67ea60f108d1ee9ca906')),('ot',390,844,dict(f=15)),('otgep',1440,900,dict(f=15)),('egy',390,844,dict(f=2,gy=2))):
            mob=w<=700; g=kesz(b,mob,w=w,h=h,**kw); m=g.evaluate(E); kep(g,'vm-'+n,False)
            gorg=''
            if g.locator('.dn-tt [data-fzgo]').count():
                g.locator('.dn-tt [data-fzgo]').click(); g.wait_for_timeout(400); gorg=g.evaluate("(()=>{const f=document.querySelector('.zfb.on .fz').getBoundingClientRect(),b=document.querySelector('.zfb.on .zfb-body').getBoundingClientRect();return Math.round(f.top-b.top)})()"); kep(g,'vm-'+n+'-fizet',False)
            print(('✓' if m['tetejen'] and m['cim'] and m['oldalra']<=0 and m['fokusz'] else '✗'),n,w,h,m,'a gomb után a fizetés teteje:',gorg,flush=True); g.context.close()
    print('JS:',set(JS_HIBA))
