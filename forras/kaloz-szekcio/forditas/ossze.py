import json,re,os
from ford import F,NEV,darabok
D=darabok();ki='/home/claude/zephyr-virtu-lis-s-ta/weboldal/nyelv/';ext=json.load(open('ext.json')) if os.path.exists('ext.json') else {}
gy={}
for ny in NEV:
    R={};hi=[]
    for i,d in enumerate(D):
        x=json.load(open(f'ki/{ny}_{i}.json'));hi+=x['hiba'] if x['hiba']!=['vizi!'] else [];R.setdefault(d[0],{}).update(x['r'])
    f=R['felulet'];w=R['szavak'];X=ext.get(ny,{})
    uj=lambda k,i:list(dict.fromkeys(str(z).strip() for z in list(k)+X.get(i,[]) if str(z).strip()))
    sor=lambda L:[dict(id=x['id'],k=uj(R['V' if L is F['V'] else 'Su'][x['id']]['k'],x['id']),t=R['V' if L is F['V'] else 'Su'][x['id']]['t'],tel=x['tel'],cim=x['cim']) for x in L]
    P=dict(S=[uj(R['S'].get(x['i'],[]),x['i']) for x in F['S']],V=sor(F['V']),Su=sor(F['Su']),T={x['id']:dict(k=uj(R['T'][x['id']]['k'],'t:'+x['id']),t=R['T'][x['id']]['t']) for x in F['T']},QA={x['id']:R['QA'][x['id']] for x in F['QA']},**{k:f[k] for k in('ui','sz','gomb','tel','hely','sert','vedo','jelzes','host')},**{k:w[k] for k in('jel','tolt','koszon','hala','segits','kerd','nemj','test','baj')},elo=R['elo'])
    KO=r'kuch|kuhin|cocina|cuisine|cucina|cozinha|keuken|bucatar|mutfak|dapur|bep|bếp|кухн|厨房|台所|キッチン|부엌|주방|مطبخ|باورچی|کچن|रसोई|किचन|রান্নাঘর|কিচেন'
    HO=r'^=?(teplot|temper|temp|темпер|ates|suhu|nhiet|nhiệt|温度|온도|حرار|तापम|তাপম|درجہ|gorac|gorą|horuc|horko|chaud|calor|caldo|quente|warm|panas|jвар|жар|热|熱い|더[운워]|뜨거)\w*$'
    for x in P['V']:
        if x['id']=='olajtuz': x['k']=[k for k in x['k'] if not re.search(KO,k,re.I)]
    for x in P['Su']:
        if x['id']=='laz': x['k']=[k for k in x['k'] if not re.match(HO,k,re.I)]
    if ny=='ja': P['T']['csapviz']['k']=[k for k in P['T']['csapviz']['k'] if k!='蛇口']
    pk=[i for i,x in enumerate(F['S']) if x['cel']=='parkolo'];P['S'][pk[0]]=uj(P['S'][pk[0]],'park')
    P['V'].sort(key=lambda x:x['id']!='gyogyszer')   # túladagolás előre: ne legyen alkoholmérgezés
    P['Su'].sort(key=lambda x:x['id']!='csipes')   # csipes előre: a méhcsípés ne legyen harapás
    for k,t in json.load(open('/home/claude/ford/szoveg.json')).get(ny,{}).items():
        if k[:3]=='qa:': P['QA'][k[3:]][1]=t
        elif k[:6]=='kulcs:': P['T'].setdefault(k[6:],{'t':''})['k']=list(t)
        else: P['T'].setdefault(k,{'k':[]})['t']=t   # később változott válaszok
    P['olto']=X.get('olto',[]); P['biztos']={k[4:]:l for k,l in X.items() if k.startswith('cel:')}; P['biztosT']={k[2:]:l for k,l in X.items() if k in('t:klimahiba','t:parkdij','t:kave','t:torolkozo')}  # S_BIZT
    for k in ('kompido','horgaszjegy','kiszallitas'): P['biztosT'][k]=P['T'][k]['k']
    for k,l in X.items():
        if k.startswith('cel:'):
            i=[i for i,x in enumerate(F['S']) if x['cel']==k[4:]][0];P['S'][i]=uj(P['S'][i],k)
    if ny=='vi': s=json.dumps(P['elo'],ensure_ascii=False); P['elo']=json.loads(re.sub(r'("|\|)hoạt động(?="|\|)',r'\1hoạt động gì',s))
    s=json.dumps(P,ensure_ascii=False,separators=(',',':'));open(ki+f'kaloz-{ny}.json','w').write(s);gy[ny]=w['jel'][:60];print(ny,len(s.encode())//1024,'KB',hi)
json.dump(gy,open('gyakori.json','w'),ensure_ascii=False)
open('/home/claude/zephyr-virtu-lis-s-ta/forras/kaloz-szekcio/nyelvek/zz-gyakori.js','w').write('/* a letölthető nyelvek leggyakoribb szavai – ebből sejti meg a program, melyik nyelvcsomag kell */\nZephyrKapitany.gyakori('+json.dumps({k:v for k,v in gy.items() if k not in('ar','bn','hi','ja','ko','ru','ur','zh')},ensure_ascii=False,separators=(',',':'))+');\n')
