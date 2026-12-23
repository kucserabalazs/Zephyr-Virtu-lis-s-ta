"""A kezdőlap előnézete (claude.ai) a foglaló-javítással: a meglévő elonezet.py-re épül; csak a kezdőlap, a séta és a szótárak készülnek el."""
import sys, os, re, json
R='/home/claude/zephyr-virtu-lis-s-ta'; sys.path.insert(0,R+'/forras/eszkozok'); import elonezet as E
K='/home/claude/elonezet'; L=R+'/forras/eszkozok/elonezet-fajlok.txt'
E.main(L,K+'/index.html'); E.seta(K+'/virtualis-seta/index.html')
assert os.system(f'python3 -I {R}/forras/eszkozok/elonezet_kaloz.py {K}')==0
s=open(K+'/index.html',encoding='utf-8').read()
# az Információs pult 3D-s fájljai nem férnek az előnézet 512 fájlos korlátjába: a helyén egy rövid tájékoztató
p='<div id="zksHely"></div></section><script type="module" src="../info-pult/pult.js"></script>'; assert s.count(p)==1,s.count(p)
s=s.replace(p,'<div id="zksHely"></div><p style="margin:0;padding:18vw 24px;text-align:center;font:700 18px/1.5 Inter,sans-serif;color:#0B2F5E">Az Információs pult (kapitány) ebben az előnézetben nem fut, az élő oldalon változatlanul működik.</p></section>')
x='<section id="infopult" style="min-height:42.85vw">'; assert s.count(x)==1; s=s.replace(x,'<section id="infopult">').replace('padding:18vw 24px','padding:70px 24px')
s=re.sub(r'(<title>[^<]*</title>)',lambda m:m.group(1)+'\n<meta name="claude:search" content="A Zephyr Apartmanház (Zamárdi, Balaton) kezdőlapjának előnézete. Apartmanok, foglalás bemutató adatokkal, szolgáltatások, programok, kapcsolat. A foglaló ablakban az időpont és a létszám megadása után kész ajánlatok és másik időpontok választhatók. Weboldal-előnézet, szállásfoglaló oldal.">',s,count=1) if 'claude:search' not in s else s
import shutil; [shutil.copy(R+'/weboldal/nyelv/'+l+'.json',K+'/nyelv/') for l in ('en','de')]
# csak az előnézetben: a hivatkozás végére írt #foglalas rögtön a foglalót nyitja (Balázsnak közvetlen indítási link)
s=s.rstrip()+'\n<script>(function(){function n(){if(location.hash==="#foglalas"&&window.ZephyrBooking&&!ZephyrBooking.isOpen())ZephyrBooking.open({})}addEventListener("load",function(){setTimeout(n,600)});addEventListener("hashchange",n)})()</script>\n'
open(K+'/index.html','w',encoding='utf-8').write(s)
print({f:os.path.getsize(os.path.join(K,f)) for f in ('index.html','virtualis-seta/index.html')}, len(os.listdir(K+'/nyelv')))
