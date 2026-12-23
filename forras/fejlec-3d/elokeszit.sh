#!/bin/bash
# A munkamappa felépítése a tárolóból (a szkriptek a /home/claude/munka útvonalat használják).
# Futtatás bárhonnan: bash forras/fejlec-3d/elokeszit.sh
set -e
R=$(cd "$(dirname "$0")/../.." && pwd); M=/home/claude/munka; F=$R/forras/fejlec-3d
mkdir -p $M/ki/v $M/ki/lap $M/film $M/eredeti $M/proba
cp -r $F/modell $F/tex $F/kod $M/; cp $F/*.py $F/*.c $F/*.sh $F/teszt/*.py $M/; chmod +x $M/*.sh
# az érintetlen eredeti fejléc (az átdolgozás előtti állapot): 4bff042
(cd $R && git archive 4bff042 weboldal | tar -x -C $M/eredeti --strip-components=1)
cp -r $R/weboldal/. $M/proba/
echo "kész: $M"
