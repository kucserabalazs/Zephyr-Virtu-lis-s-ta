#!/bin/bash
# saját, privát előnézet összeállítása: /home/claude/munka/elonezet
set -e; R=/home/claude/zephyr-virtu-lis-s-ta; E=/home/claude/munka/elonezet; mkdir -p $E/nyelv; (cd $E && find . -mindepth 1 -maxdepth 1 ! -name nyelv -exec rm -rf {} +); cp -r $R/weboldal/stegjatekok/. $E/
cd $R; for f in $(git ls-tree -r --name-only HEAD weboldal/nyelv | grep -v kaloz); do [ -s $E/nyelv/$(basename $f) ] || git show HEAD:$f > $E/nyelv/$(basename $f); done
for f in mahjong-balaton.webp mahjong-kezdokep-mobil.webp mahjong-kezdokep.webp zephyr-logo-feher.png zephyr-logo-s.png steg.jpg; do [ -s $E/img/$f ] || ls $E/img | grep -q $f || echo "hiányzó kép: $f"; done
python3 - <<'P'
p='/home/claude/munka/elonezet/index.html'; s=open(p,encoding='utf-8').read()
m='<meta name="claude:search" content="Vitorlás sakk: háromdimenziós tengerészeti sakkjáték naplementés balatoni stégen, ezüst és arany figurákkal (kapitány, királynő, világítótorony, kormánykerék, csikóhal, kikötőbak). Gép ellen 24 szinten vagy két játékossal játszható; minden ütés külön harcjelenet. 3D chess game, battle chess.">'
i=s.index('</title>')+8; s=s[:i]+'\n'+m+'\n<script>(()=>{ const h=location.hash; if(/sakkteszt/.test(h)) { window.ZSAKK_PROBA=/nema/.test(h)?2:1; if(/merj/.test(h)) window.__merj=1; const l=/lista_([a-z_-]+)/.exec(h); if(l) window.ZSAKK_LISTA=l[1].split("_").join(" "); } if(!/jatek/.test(h)) location.hash="#jatek=chess"; })();</script>'+s[i:]
open(p,'w',encoding='utf-8').write(s)
P
find $E -type f | wc -l; du -sh $E
