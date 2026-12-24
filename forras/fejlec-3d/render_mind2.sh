#!/bin/bash
cd /home/claude/munka
while [ ! -f ki/v/kesz.txt ]; do sleep 3; done
python3 modell/rotor.py fo 160 12 > ki/v/n_rotor.txt 2>&1
python3 modell/rotor.py prop 160 10 > ki/v/n_prop.txt 2>&1
echo KESZ > ki/v/kesz2.txt
