#!/bin/bash
# a végleges képkockák: minden jármű, minden fordulási szög
cd /home/claude/munka
S=${S:-150}
python3 modell/rendor.py 166 3.5 $S v/rendor -1,0,1 > ki/v/n_rendor.txt 2>&1
python3 modell/gep.py 166 3.5 $S v/gep > ki/v/n_gep.txt 2>&1
python3 modell/heli.py $(python3 -c "print(','.join('%.2f' % (14+152*k/36) for k in range(37)))") 3 $S v/heli > ki/v/n_heli.txt 2>&1
python3 modell/hajo.py $(python3 -c "print(','.join('%.2f' % (12+156*k/36) for k in range(37)))") 2.5 $S v/hajo > ki/v/n_hajo.txt 2>&1
A=$(python3 -c "print(','.join('%d' % (5*k) for k in range(37)))")
for k in n s; do python3 modell/kajak.py test $k $A 3 $S v/kajak > ki/v/n_kajak_$k.txt 2>&1; python3 modell/kajak.py ember $k $A 5 $S v/evezos > ki/v/n_ev_$k.txt 2>&1; python3 modell/kajak.py ember $k 180 5 $S v/evhatra 105 > ki/v/n_evh_$k.txt 2>&1; done
python3 modell/heli.py 166 3 $S v/heliw -1,-0.5,0,0.5,1 > ki/v/n_heliw.txt 2>&1
echo KESZ > ki/v/kesz.txt
