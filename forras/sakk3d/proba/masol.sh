#!/bin/bash
# a kész fájlok átmásolása a weboldalba
K=/home/claude/munka/web/ki; C=/home/claude/zephyr-virtu-lis-s-ta/weboldal/stegjatekok/sakk
for f in modellek.bin pano.webp marvany-v.webp marvany-k.webp fa.webp deszka.webp fx.webp ui.webp t-kapitany.webp t-kiralyno.webp t-csiko.webp t-sapka.webp t-korona.webp t-agyu.webp t-csap.webp sakk.js; do cmp -s $K/$f $C/$f || cp $K/$f $C/$f; done; du -sh $C
