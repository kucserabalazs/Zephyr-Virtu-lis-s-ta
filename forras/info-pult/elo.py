import sys,os,re,shutil,json
sys.path.insert(0,'/home/claude/web/s/forras/eszkozok'); import elonezet as E
K='/home/claude/web/elo'; shutil.rmtree(K,ignore_errors=True); os.makedirs(K); L='/home/claude/web/s/forras/eszkozok/elonezet-fajlok.txt'
E.main(L,K+'/index.html'); os.system(f'python3 -I /home/claude/web/s/forras/eszkozok/elonezet_kaloz.py {K}')
s=open(K+'/index.html',encoding='utf-8').read(); s=s.replace('../info-pult/','info-pult/')
R='https://claude.ai/artifact/WehAkHNWGr8toMUp1vQyPJ'
for x in('virtualis-seta','stegjatekok','felszereles'):
    print(x,[m.group(0)[:150] for m in re.finditer('.{40}'+x+'/.{40}',s)])
open(K+'/index.html','w',encoding='utf-8').write(s)
W='/home/claude/web/s/weboldal'
for u in open(L).read().split():
    if u.split('/')[0] in('fonts','img','video'):
        os.makedirs(os.path.dirname(f'{K}/{u}'),exist_ok=True); shutil.copy(f'{W}/uj/{u}',f'{K}/{u}')
shutil.copytree(W+'/info-pult',K+'/info-pult',ignore=shutil.ignore_patterns('*.py','regi-sarok.html','*.md'))
s=open(K+'/index.html',encoding='utf-8').read()
s=re.sub(r'virtualis-seta/\?honnan=kezdolap',R,s); s=re.sub(r'href="stegjatekok/[^"]*"',f'target="_blank" rel="noopener" href="{R}"',s); s=s.replace('"stegjatekok/"]',f'"{R}"]').replace('"felszereles/index.html"]',f'"{R}"]')
open(K+'/index.html','w',encoding='utf-8').write(s)
for m in re.finditer(r'IMG \+ .{60}|\$\{IMG\}.{60}',s): print(m.group(0))
import glob
s=open(K+'/index.html',encoding='utf-8').read()
for a in('"img/galeria/" + id + "-xl.jpg"','"img/szolg/" + f + "-xl.jpg"'):
    assert a in s; s=s.replace(a,a.replace('-xl',''))
open(K+'/index.html','w',encoding='utf-8').write(s)
for f in glob.glob(K+'/img/**/*-xl.jpg',recursive=True):
    if os.path.relpath(f,K) not in s: os.remove(f)
for f in glob.glob(K+'/fonts/inter-*'): os.remove(f)
