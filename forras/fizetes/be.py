import json,re,os
R='/home/claude/zephyr-virtu-lis-s-ta/weboldal/'
K="""Fizetés most|Fizetés online ›|Bankkártya, Apple Pay, Google Pay – biztonságos fizetés a Barion oldalán. Választható: előleg ({#} Ft) vagy a teljes összeg ({#} Ft).|vagy átutalással|Összeg (előleg)|Közlemény|Kedvezményezett|Bank|(bemutató)|Határidő|{#} napon belül|Foglalását visszaigazoltuk!|Így nézne ki a visszaigazolt foglalás|lefoglalva|– az előleg befizetésével minden rendben lesz.|Bemutató mód – a foglalás nem lett elküldve.|A fizetési adatokat és a visszaigazolást e-mailben is elküldtük ide:|Fizetés|Előleg ({#}%) vagy a teljes összeg – bankkártyával online vagy átutalással. A befizetés után visszaigazoló levelet küldünk.|Előleg ({#}%) vagy a teljes összeg – átutalással. A befizetés után visszaigazoló levelet küldünk.|Azonnali foglalás – a foglalás rögtön érvényes.|Utána azonnal fizethet: bankkártya, Apple Pay, Google Pay vagy átutalás.|Utána azonnal fizethet: átutalás.""".split('|')
T={}
for b in open('/home/claude/munka/ford.txt',encoding='utf-8').read().split('@')[1:]:
    l=b.strip('\n').split('\n'); T[l[0]]=l[1:]
T['hu']=K; assert len(T)==24
for c,v in T.items():
    assert len(v)==len(K),(c,len(v))
    for k,x in zip(K,v): assert k.count('{#}')==x.count('{#}') and x.strip(),(c,k)
    p=f'{R}nyelv/{c}.json'; s=open(p,encoding='utf-8').read(); d=json.loads(s); n=len(d)
    new=[(k,x) for k,x in zip(K,v) if k not in d]
    s=s.rstrip()[:-1].rstrip()+',\n'+',\n'.join(' '+json.dumps(k,ensure_ascii=False)+': '+json.dumps(x,ensure_ascii=False) for k,x in new)+'\n}\n'
    assert len(json.loads(s))==n+len(new); open(p,'w',encoding='utf-8').write(s)
    print(c,n,len(new),end='; ')
J=R+'foglalas/zephyr-foglalo.js'; s=open(J,encoding='utf-8').read()
m=re.findall(r'<li>(?=<svg viewBox="0 0 24 24"><rect x="3" y="6"[^§]{0,120}?</svg>SZÉP-kártya</li>)',s); assert len(m)==1
s=re.sub(r'<li>(?=<svg viewBox="0 0 24 24"><rect x="3" y="6"[^§]{0,120}?</svg>SZÉP-kártya</li>)','<li class="zfb-csak-hu">',s); open(J,'w',encoding='utf-8').write(s)
a='/* 2026-12-17 (Balázs): SZÉP-kártyás fizetés gombbal (OTP) */\n'
for p in('uj','virtualis-seta'):
    f=f'{R}{p}/index.html'; t=open(f,encoding='utf-8',newline='').read(); assert t.count(a)==1
    open(f,'w',encoding='utf-8',newline='').write(t.replace(a,a+'html:not([lang^="hu"]) .zfb-rules .zfb-csak-hu { display: none; }   /* SZÉP-kártya: csak magyar nyelvnél */\n'))
