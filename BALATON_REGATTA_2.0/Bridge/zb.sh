#!/bin/bash
# Zephyr: Balaton Regatta – segédszkript a Claude-hídhoz (a Mac-en futó Linux-munkakörnyezetből).
#   zb.sh refresh                 – fájlok beolvasása + fordítás, a fordítás eredményének kiírása
#   zb.sh menu "Zephyr/5 ..."     – menüpont; zb.sh method "Tipus.Metodus"; zb.sh status; zb.sh stop
#   zb.sh playtest nev [jelenet]  – gépi próbafutam indítása
B="$(cd "$(dirname "$0")" && pwd)"; IN="$B/inbox"; OUT="$B/outbox"
N="c$(date +%H%M%S)"
case "$1" in
  refresh) J='{"refresh":true}';;
  menu) J="{\"menu\":\"$2\"}";;
  method) J="{\"method\":\"$2\"}";;
  status) J='{"status":true}';;
  stop) J='{"stop":true}';;
  playtest) J="{\"playtest\":\"$2\",\"scene\":\"${3:-Assets/Scenes/ElsoJatszhato.unity}\"}";;
  *) echo "ismeretlen parancs"; exit 1;;
esac
A0="$(cat "$OUT/_bridge_alive.txt" 2>/dev/null)"; C0="$(head -1 "$OUT/_compile.txt" 2>/dev/null)"
rm -f "$OUT/$N.eredmeny.txt"; echo "$J" > "$IN/$N.json"
T=${ZB_TIMEOUT:-100}
for i in $(seq 1 $T); do sleep 1; [ -f "$OUT/$N.eredmeny.txt" ] && break; done
if [ ! -f "$OUT/$N.eredmeny.txt" ]; then echo "NINCS VÁLASZ ${T} mp alatt (a Unity dolgozik, felugró ablak áll, vagy nem fut?)"; ls "$IN" | grep -v kesz; exit 2; fi
echo "--- válasz:"; cat "$OUT/$N.eredmeny.txt"
if [ "$1" = "refresh" ]; then
  # várjuk meg a fordítás végét: vagy új _compile.txt (hibákkal / 0 hibával), vagy a híd újratöltődik
  for i in $(seq 1 ${ZB_COMPILE:-90}); do
    sleep 1
    C1="$(head -1 "$OUT/_compile.txt" 2>/dev/null)"; A1="$(cat "$OUT/_bridge_alive.txt" 2>/dev/null)"
    if [ "$C1" != "$C0" ] && ! grep -q "FOLYAMATBAN" "$OUT/_compile.txt" 2>/dev/null; then
      if grep -q "^0 hiba" "$OUT/_compile.txt"; then for k in $(seq 1 40); do sleep 1; A1="$(cat "$OUT/_bridge_alive.txt" 2>/dev/null)"; [ "$A1" != "$A0" ] && break; done; fi
      break
    fi
    [ "$A1" != "$A0" ] && break
    [ $i -ge 12 ] && [ "$C1" = "$C0" ] && [ "$A1" = "$A0" ] && { echo "(nem indult fordítás – nem volt változás?)"; break; }
  done
  echo "--- fordítás:"; cat "$OUT/_compile.txt" 2>/dev/null | head -60; echo "--- híd:"; cat "$OUT/_bridge_alive.txt"
fi
