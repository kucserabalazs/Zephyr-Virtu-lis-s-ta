import re,os,json,subprocess,sys,html
from collections import Counter
from urllib.parse import unquote
W='/home/claude/egesz/weboldal'; os.chdir(W); T='/tmp/ell'; os.makedirs(T,exist_ok=True); hiba=0
def h(*a): 
    global hiba; hiba+=1; print('HIBA',*a)
lap=[os.path.join(d,f)[2:] for d,_,F in os.walk('.') for f in F]
for p in lap:
    if p.endswith('.json') or p.endswith('.webmanifest'):
        try: json.load(open(p,encoding='utf-8'))
        except Exception as e: h('json',p,e)
    if p.endswith('.php'):
        r=subprocess.run(['php','-l',p],capture_output=True,text=True) if subprocess.run(['which','php'],capture_output=True).returncode==0 else None
        if r and r.returncode: h('php',p,r.stdout[-300:])
    if p.endswith('.js'):
        s=open(p,encoding='utf-8').read(); m=bool(re.search(r'^\s*(import|export)\b',s,re.M)); f=f'{T}/a.{"mjs" if m else "cjs"}'; open(f,'w').write(s); r=subprocess.run(['node','--check',f],capture_output=True,text=True)
        if r.returncode: h('js',p,r.stderr[:400])
    if p.endswith('.css'):
        s=re.sub(r'/\*.*?\*/','',open(p,encoding='utf-8').read(),flags=re.S)
        if s.count('{')!=s.count('}'): h('css zárójel',p)
    if p.endswith('.html'):
        s=open(p,encoding='utf-8').read()
        for n,m in enumerate(re.finditer(r'<script\b([^>]*)>(.*?)</script>',s,re.S|re.I)):
            a,b=m.groups()
            if 'src=' in a or not b.strip(): continue
            if 'json' in a:
                try: json.loads(b)
                except Exception as e: h('ld+json',p,n,e)
                continue
            if 'text/' in a and 'javascript' not in a: continue
            f=f'{T}/b.{"mjs" if "module" in a else "cjs"}'; open(f,'w').write(b); r=subprocess.run(['node','--check',f],capture_output=True,text=True)
            if r.returncode: h('script',p,'#',n,'sor',s[:m.start()].count('\n')+1,r.stderr[:500])
        t=re.sub(r'<script\b.*?</script>|<!--.*?-->','',s,flags=re.S|re.I)
        d=[k for k,v in Counter(re.findall(r'\sid="([^"$]+)"',t)).items() if v>1]
        if d: h('kétszer szereplő id',p,d[:20])
        for m in re.finditer(r'<style[^>]*>(.*?)</style>',s,re.S):
            c=re.sub(r'/\*.*?\*/','',m.group(1),flags=re.S)
            if c.count('{')!=c.count('}'): h('css zárójel',p,c.count('{'),c.count('}'))
        refs=set(re.findall(r'(?:src|href|poster)="([^"#?${}]+)',t))|set(re.findall(r'url\(["\']?([^"\')$#{}]+)',t))
        for x in refs:
            if re.match(r'(https?:|data:|mailto:|tel:|//|javascript:|sms:|blob:)',x): continue
            q=os.path.normpath(os.path.join(os.path.dirname(p),unquote(html.unescape(x))))
            if not os.path.exists(q): h('hiányzó',p,x)
        ank=set(re.findall(r'href="#([\w-]+)"',t))-set(re.findall(r'\sid="([^"]+)"',s))
        if ank: h('horgony nincs meg',p,ank)
N='nyelv'; K={f:json.load(open(f'{N}/{f}',encoding='utf-8')) for f in sorted(os.listdir(N)) if f.endswith('.json')}
for elo in('','kaloz-'):
    S={f:set(d) for f,d in K.items() if f.startswith('kaloz-')==(elo!='')}; U=set.union(*S.values())
    print(elo or 'fő',len(S),'nyelv, kulcs',len(U)); 
    for f,k in S.items():
        if len(U-k): print('  hiányzik',f,len(U-k),list(U-k)[:3])
for f,d in K.items():
    u=[k for k,v in d.items() if v=='' or v is None]
    if u: h('üres fordítás',f,len(u),u[:3])
print('ÖSSZES HIBA',hiba,'fájl',len(lap))
