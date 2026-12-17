"""Nyelvcsomagok készítése a Claude Platformon (Balázs 100 dolláros kerete). A kulcsot fájlból olvassa, sehol nem írja ki."""
import json,re,sys,time,os,urllib.request,concurrent.futures as cf,threading
KU=re.search(r'sk-ant-[\w-]+',open('/mnt/user-data/uploads/BALATONI_UDULES.hu/claude-kulcs.txt').read())[0]
F=json.load(open('forras.json'));NEV=dict(ar='Arabic',bn='Bengali',cs='Czech',es='Spanish (Spain)',fr='French',hi='Hindi',hr='Croatian',id='Indonesian',it='Italian',ja='Japanese',ko='Korean',nl='Dutch',pl='Polish',pt='Portuguese (Portugal, also understandable in Brazil)',ro='Romanian',ru='Russian',sk='Slovak',tr='Turkish',ur='Urdu',vi='Vietnamese',zh='Chinese (Simplified)')
M=os.environ.get('MODELL','claude-sonnet-5-5');zar=threading.Lock();H={'be':0,'ki':0}
KULCS='''KEY RULES (the "k" arrays are search keys matched against what a guest types):
- A key is one or more space-separated words in {L}; ALL of its words must occur in the guest's sentence, in any order. A word matches when a typed word STARTS WITH it, so give word STEMS that cover inflected forms (but not so short that unrelated everyday words match; a short whole word gets "=" in front, meaning exact word only).
- "_" joins words that must be adjacent. Accents and case do not matter. No punctuation, no regex.
- Do not translate the English keys literally: write what real {L} speakers, including children, stressed people and people making typos or dropping accents, would type for this meaning. Cover the usual synonyms, verb and noun forms. 6-25 keys per item.
- A key must be specific to its item. Emergency keys must never match harmless everyday questions (a first-aid kit question, a spicy food question, booking "occupied" etc.): combine two words when one is ambiguous.{X}'''
CJ='\n- {L} is written without spaces: here a key word is a SUBSTRING of the sentence; never use "=" or "_"; use 1-4 character chunks, two chunks separated by a space when both are needed'
SYS='''You localise the website helper of a small holiday apartment house (Zephyr Apartmanház, Zamárdi, Lake Balaton, Hungary) into {L}. The speaker is a friendly old sea captain; guests read the answers on a phone, some in an emergency. Write natural, idiomatic, polite {L} as a native editor would (polite form of address), short sentences, not a word-for-word translation.
The Hungarian text is the authority for content; English is a helper. Never add, drop or soften any fact, number, warning, step or its order. Keep exactly: phone numbers, times, prices, names (Zephyr, Korvett, Dingi, Fregatt, Kalóz, Schooner, Balaton place names in Latin letters), placeholders like {{KIT}} {{OLTO}} {{s}}, "\\n" line breaks and "1." numbering. Use Western digits. "SZÉP card" stays "SZÉP". Medical wording must be exact and plain.
Reply with ONE valid JSON value only, no comments, no markdown. Inside JSON strings never use the plain double quote character; use the typographic quotes of {L} instead.'''
def hiv(sysm,usr,mx=32000):
    for k in range(4):
        try:
            q=urllib.request.Request('https://api.anthropic.com/v1/messages',json.dumps(dict(model=M,max_tokens=mx,system=sysm,messages=[dict(role='user',content=usr)],output_config=dict(effort='low'))).encode(),{'x-api-key':KU,'anthropic-version':'2023-06-01','content-type':'application/json'})
            r=json.load(urllib.request.urlopen(q,timeout=600))
            with zar: H['be']+=r['usage']['input_tokens'];H['ki']+=r['usage']['output_tokens']
            if r['stop_reason']=='max_tokens': raise ValueError('túl hosszú')
            t=''.join(b.get('text','') for b in r['content']);t=t[min([i for i in (t.find('{'),t.find('[')) if i>=0]):];return json.JSONDecoder(strict=False).raw_decode(t)[0]
        except urllib.error.HTTPError as e:
            b=e.read().decode()[:300]
            if e.code in (400,401,403) : raise SystemExit('API: '+b)
            time.sleep(6*(k+1))
        except (ValueError,OSError) as e: time.sleep(3)
    raise RuntimeError('nem sikerült')
ELO=json.load(open('elo_en.json'))
def darabok():
    D=[]
    def cs(nev,L,n):
        for i in range(0,len(L),n): D.append((nev,L[i:i+n]))
    cs('S',F['S'],24);cs('V',F['V'],7);cs('Su',F['Su'],7);cs('T',F['T'],23);cs('QA',F['QA'],24)
    for x in ('felulet','szavak','elo'): D.append((x,None))
    return D
def kesz(ny,D):
    nev,L=D;LN=NEV[ny];s=SYS.format(L=LN);kr=KULCS.format(L=LN,X=CJ.format(L=LN) if ny in('zh','ja') else '')
    if nev=='S': return hiv(s,kr+'\n\nFor each item write the keys for this topic ("cel" is an internal topic id, "k" the English keys showing the meaning; drop keys that make no sense in '+LN+'). Return {"<i>":["key",...],...} with every i.\n'+json.dumps(L,ensure_ascii=False))
    if nev in('V','Su','T'): return hiv(s,kr+'\n\nFor each item return the localised text "t" and the keys "k" ("k" in the input shows the English keys and thus the meaning). Return {"<id>":{"t":"...","k":["..."]},...} with every id.\n'+json.dumps([{a:x[a] for a in('id','hu','en','k')} for x in L],ensure_ascii=False))
    if nev=='QA': return hiv(s,'Localise question and answer. Keep the captain\'s humour natural. Return {"<id>":["question","answer"],...} with every id.\n'+json.dumps(L,ensure_ascii=False))
    if nev=='felulet': return hiv(s,'Localise these interface texts. Return {"ui":...,"sz":...,"gomb":{same Hungarian keys: localised label},"tel":...,"hely":{"KIT","OLTO","CIM"},"sert":"","vedo":"","jelzes":"","host":""} with the same structure and keys as the English ones; "ui.hello" and "ui.nope" are arrays.\n'+json.dumps(dict(hu=dict(ui=F['ui']['hu'],sz=F['sz']['hu'],tel=F['tel']['hu']),en=dict(ui=F['ui']['en'],sz=F['sz']['en'],gomb=F['gomb'],tel=F['tel']['en'],**json.load(open('kis_en.json')))),ensure_ascii=False))
    if nev=='szavak': return hiv(s,kr+'''

Return {"jel":[60 most frequent function words of LANG that identify the language (articles, pronouns, question words, prepositions, "is/have/can"), single words], "tolt":[150 words without topic meaning in holiday questions: function words, please, maybe, also, want, we, tomorrow, day, night, people, big, small, numbers as words, inflected forms], "koszon":[greetings], "hala":[thanks phrases], "segits":[whole messages that only cry for help: "help", "please help", "emergency", "SOS" ...], "kerd":[words that mark an inventory question: is there, do you have, where, need, bring, can, provide, included, how many, which; exact forms as typed, 25-40], "nemj":[words showing it is NOT an inventory question: buy, shop, restaurant, cafe, cost, price, lost, forgot, broken, rent, recipe, allergic; exact forms incl. inflections, 25-45], "test":[body part words exactly as typed in "my leg hurts / cut my finger", all usual inflected or possessive forms, 60-110], "baj":[injury words exactly as typed: hurts, pain, bleeding, blood, broken, swollen, numb, cut, burnt, stuck, knife, nail, glass, hook, hit, trapped; all usual forms, 50-90]}'''.replace('LANG',LN))
    return hiv(s,kr+'''

Localise the weather/water templates. Placeholders: {i} wind direction, {v}{g} km/h, {n} day, {w} weather, {lo}{hi} °C, {p} percent, {d} date, {c}{k}{a} cm, {s}{t} temperatures (in "jegV" {s} is a list), {x}{m} °C, {l} list/sunset, {k} in "nap" sunrise. Wind direction words must fit grammatically into the templates ("szelMost","szelNap"). Return {"sz":{same keys as the English "sz"},"tema":{same topics: {"igen":[keys that mean the topic],"nem":[keys that exclude it]}},"szo":{same keys: [keys]}}.
'''+json.dumps(ELO,ensure_ascii=False))
def jo(ny,D,r):
    nev,L=D;h=[]
    num=lambda t:sorted(re.findall(r'\d+',re.sub(r'(?<=\d)[ \u00a0\u202f.,](?=\d{3}\b)','',t)))
    if nev=='S': return [x['i'] for x in L if not isinstance(r.get(x['i']),list) or len(r[x['i']])<2]
    if nev in('V','Su','T'):
        for x in L:
            y=r.get(x['id'])
            if not y or not y.get('t') or len(y.get('k',[]))<3: h.append(x['id']);continue
            if nev!='T' and (y['t'].count('\n')!=x['hu'].count('\n') or sorted(re.findall(r'\{\w+\}',y['t']))!=sorted(re.findall(r'\{\w+\}',x['hu'])) or [z for z in('112','1830') if (z in x['hu'])!=(z in y['t'])]): h.append(x['id']+'!')
        return h
    if nev=='QA': return [x['id'] for x in L if len(r.get(x['id'],[]))!=2]
    if nev=='felulet': return [k for k in('ui','sz','gomb','tel','hely','sert','vedo','jelzes','host') if k not in r]+[k for k in F['gomb'] if k not in r.get('gomb',{})]+[k for k in F['sz']['hu'] if k not in r.get('sz',{})]+[k for k in F['ui']['en'] if k not in r.get('ui',{})]
    if nev=='szavak': return [k for k in('jel','tolt','koszon','hala','segits','kerd','nemj','test','baj') if len(r.get(k,[]))<(1 if k in('koszon','hala','segits') else 12)]
    return [k for k in ELO['sz'] if k not in r.get('sz',{})]+[k for k in ELO['tema'] if k not in r.get('tema',{})]+[k for k in ELO['szo'] if k not in r.get('szo',{})]
def oszt(ny,D):
    try:
        leg=None
        for k in range(2):
            r=kesz(ny,D);h=jo(ny,D,r)
            if leg is None or len(h)<len(leg[1]): leg=(r,h)
            if not h: return leg
    except RuntimeError: leg=None
    if D[1] and len(D[1])>1:
        f=len(D[1])//2;a=oszt(ny,(D[0],D[1][:f]));b=oszt(ny,(D[0],D[1][f:]));return ({**a[0],**b[0]},a[1]+b[1])
    if leg is None: raise RuntimeError(ny+D[0])
    return leg
def munka(a):
    try: munka0(a)
    except RuntimeError as e: print('HIBA',e,a[0],a[1],flush=True)
def munka0(a):
    ny,i,D=a;p=f'ki/{ny}_{i}.json'
    if os.path.exists(p): return
    if H['be']*2e-6+H['ki']*1e-5>float(os.environ.get('KERET','45')): return
    leg=oszt(ny,D)
    json.dump(dict(nev=D[0],r=leg[0],hiba=leg[1]),open(p,'w'),ensure_ascii=False)
    if leg[1]: print(ny,D[0],i,leg[1],flush=True)
if __name__=='__main__':
    os.makedirs('ki',exist_ok=True);ny=sys.argv[1].split(',') if len(sys.argv)>1 else list(NEV);J=[(n,i,d) for n in ny for i,d in enumerate(darabok())]
    t=time.time()
    with cf.ThreadPoolExecutor(int(os.environ.get('SZAL','16'))) as ex: list(ex.map(munka,J))
    print('kész',ny,round(time.time()-t),'mp',H)
