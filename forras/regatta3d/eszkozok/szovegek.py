"""A játék összes fordítandó szövege: python3 szovegek.py → sorszámozott lista (src/nyelv/hu.json)"""
import re,glob,json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); S=[]
def add(x):
    if x and re.search(r'[A-Za-zÁ-ű]',x) and x not in S: S.append(x)
F={f:open(f,encoding='utf-8').read() for f in ['src/main.js','src/texts.js','src/courses.js','src/cert.js','src/ui/draw.js','src/dij/gala.js','src/dij/dij.js','src/sound.js','src/replay.js','src/names.js']}
STR=r'"((?:[^"\\]|\\.)*)"'
for f,t in F.items():
    for m in re.finditer(r'\bT\(',t):
        i=m.end(); d=1; j=i; q=None
        while d and j<len(t):
            c=t[j]
            if q:
                if c=='\\': j+=1
                elif c==q: q=None
            elif c in '"\'`': q=c
            elif c=='(': d+=1
            elif c==')': d-=1
            j+=1
        a=t[i:j-1]
        if f.endswith('dij.js') and re.match(r'^(f|"\w+"),',a): continue
        for x in re.findall(STR,a):
            if x not in('v','mus','R'): add(x)
t=F['src/texts.js']; t=t[t.index('export const RULE'):]
for x in re.findall(STR,t): add(x)
t=F['src/courses.js']
for k in ('n','d'):
    for x in re.findall(r'\b'+k+r': '+STR,t[:t.index('export const PLACES')]): add(x)
for x in re.findall(r'\btip: '+STR,t): add(x)
for x in re.findall(r'\bsub: '+STR,t): add(x)
print(len(S),sum(map(len,S)))
json.dump(S,open('/tmp/hu.json','w'),ensure_ascii=False)
