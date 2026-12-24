#!/bin/bash
# A munkamappa felállítása (a programok ezeket az útvonalakat várják): bash forras/terjaro/epit.sh
set -e
I="$(cd "$(dirname "$0")" && pwd)"; B=/home/claude/build
mkdir -p $B/ter $B/makett $B/rajz $B/proba $B/elemzes
cp -n "$I"/ter/* $B/ter/; cp -n "$I"/makett/* $B/makett/; cp -n "$I"/rajz/* $B/rajz/; cp -n "$I"/proba/* $B/proba/
for f in "$I"/adat/*.pkl.xz; do n=$(basename "$f" .xz); [ -f $B/ter/$n ] || xz -dkc "$f" > $B/ter/$n; done
[ -f $B/elemzes/adat.json ] || xz -dkc "$I"/adat/adat.json.xz > $B/elemzes/adat.json
O="-O3 -march=native -ffast-math -shared -fPIC"
gcc $O $B/ter/szel.c -o $B/ter/libszel.so -lm
gcc $O $B/makett/sugar.c -o $B/makett/libsugar.so -lm
gcc $O $B/makett/haromszog.c -o $B/makett/libharom.so -lm
gcc $O $B/makett/sut.c -o $B/makett/libsut.so -lm
gcc $O $B/rajz/rajz.c -o $B/rajz/librajz.so -lm
echo "kész: $B – ezután a gépi mélységtérképek kellenek (mely770l.py), utána melykorr.py, modellmelyseg.py és a kiírók futtathatók (sorrend: OLVASS-EL.md)"
