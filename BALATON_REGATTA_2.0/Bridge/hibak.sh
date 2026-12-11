#!/bin/bash
# a Unity Editor.log új részéből a fordítási hibák (a megadott bájt-pozíciótól)
L="$HOME/mnt/BALATONI_UDULES.hu/BALATON_REGATTA_2.0/unity/Logs/Editor.log"
case "$1" in
  jel) wc -c < "$L";;
  var) P=$2; for i in $(seq 1 ${3:-16}); do sleep 10; tail -c +$P "$L" | grep -qE "Tundra build (success|failed)|CompileScripts|Reloading assemblies|error CS" && sleep 8 && break; done
       tail -c +$P "$L" | grep -E "error CS" | sed -E 's#^.*(Assets/)#\1#' | sort -u > /tmp/hibak.txt
       echo "HIBA: $(wc -l < /tmp/hibak.txt)"; grep -oE "error CS[0-9]+" /tmp/hibak.txt | sort | uniq -c | sort -rn | head; head -${4:-40} /tmp/hibak.txt | cut -c1-240
       tail -c +$P "$L" | grep -E "Tundra build|Reloading assemblies" | tail -2;;
esac
