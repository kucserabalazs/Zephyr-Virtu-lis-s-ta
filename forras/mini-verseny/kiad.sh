#!/bin/bash
# Kiadás: modellek, program, beépítés a másolatokba, előnézet. Használat: bash kiad.sh [gyors]   (gyors: a modelleket nem építi újra)
set -e; cd "$(dirname "$0")"; W=../../weboldal/mini-verseny; mkdir -p /tmp/mvp
if [ "$1" != "gyors" ]; then python3 epit/mind.py > /tmp/mvp/mind.log 2>&1; python3 epit/mind2.py > /tmp/mvp/mind2.log 2>&1; fi
python3 osszerak.py; python3 osszerak.py /tmp/mvp/verseny.js; node --check --input-type=module < /tmp/mvp/verseny.js
for f in modellek modellek2; do cp /tmp/mvp/$f.bin $W/$f.bin; gzip -9 -n -c $W/$f.bin > $W/$f.bin.gz; done
python3 beepit.py seta; python3 elonezet.py /tmp/elon; mkdir -p /home/claude/elon; cp -r /tmp/elon/. /home/claude/elon/; ls -la $W
