#!/bin/bash
# a foglaló új változatjele (a fájl md5-jének első 10 jele) a két oldalon, hogy a böngészők a frisset töltsék
cd /home/claude/zephyr-virtu-lis-s-ta && V=$(md5sum weboldal/foglalas/zephyr-foglalo.js | cut -c1-10)
for f in weboldal/uj/index.html weboldal/virtualis-seta/index.html; do N=$(grep -c 'zephyr-foglalo.js?v=[0-9a-f]\{10\}' $f); [ "$N" = 1 ] || { echo "HIBA $f: $N"; exit 1; }; sed -i "s/zephyr-foglalo\.js?v=[0-9a-f]\{10\}/zephyr-foglalo.js?v=$V/" $f; done
grep -o 'zephyr-foglalo.js?v=[0-9a-f]*' weboldal/uj/index.html weboldal/virtualis-seta/index.html
