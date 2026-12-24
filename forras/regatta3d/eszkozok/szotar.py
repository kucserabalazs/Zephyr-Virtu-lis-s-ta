"""A nyelv/xx.txt fordításokból elkészíti a játék szótárait: python3 eszkozok/szotar.py. Minden sor a src/kulcs.json egy szövege, a § a szakaszhatár, a ~ üres szöveg."""
import json,os,re,sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); K=json.load(open('src/kulcs.json',encoding='utf-8')); H=[44,44,47,36,38,22,20,48]; KI='../../weboldal/stegjatekok/img/regatta3d/nyelv'; os.makedirs(KI,exist_ok=True); rossz=0
for f in sorted(os.listdir('nyelv')):
    l=f[:-4]; R=[x.strip().split('\n') for x in open('nyelv/'+f,encoding='utf-8').read().strip().split('§')]; n=[len(x) for x in R]
    if n!=H: print(l,'SZAKASZ',n,'kell',H); rossz=1; continue
    V=[('' if y.strip()=='~' else y.strip()) for x in R for y in x]
    for k,v in zip(K,V):
        if k in('hely','bója megkerülve!','HELYEZÉST','@next') or k.startswith('bója: fordulj'):
            if v.count('#')!=1: print(l,k[:20],'HIÁNYZÓ #',v); rossz=1
        elif k=='@cert':
            if not all(x in v for x in('#a','#b','#c')): print(l,'@cert',v); rossz=1
        elif '#' in v: print(l,'fölös #',k,v); rossz=1
        if ('360' in k)!=('360' in v): print(l,'360?',k[:40],'→',v[:60])
        if sorted(re.findall(r'\d',k.replace('360','')))!=sorted(re.findall(r'\d',v.replace('360',''))) and not k.startswith('@'): print(l,'szám?',k[:60],'→',v[:70])
    json.dump(V,open(f'{KI}/{l}.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':')); print(l,'rendben',sum(map(len,V)))
sys.exit(rossz)
