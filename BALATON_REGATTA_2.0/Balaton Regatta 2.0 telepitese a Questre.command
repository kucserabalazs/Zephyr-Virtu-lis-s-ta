#!/bin/bash
# Balaton Regatta 2.0 – a legújabb csomag telepítése a Quest szemüvegre és indítása.
# A szemüveg legyen bekapcsolva és USB-kábellel a Mac-hez kötve, majd kattints duplán erre a fájlra.
ADB="/Applications/Unity/Hub/Editor/6000.6.9f1/PlaybackEngines/AndroidPlayer/SDK/platform-tools/adb"
APK="$(cd "$(dirname "$0")" && pwd)/Builds/balaton_regatta_2.apk"
PKG=com.kucserabalazs.balatonregatta2
echo; echo "=== Balaton Regatta 2.0 – telepítés a szemüvegre ==="; echo
[ -x "$ADB" ] || { echo "HIBA: nincs adb: $ADB"; read -n 1 -s -r -p "Nyomj meg egy gombot."; exit 1; }
[ -f "$APK" ] || { echo "HIBA: nincs csomag: $APK"; read -n 1 -s -r -p "Nyomj meg egy gombot."; exit 1; }
"$ADB" devices | grep -q "device$" || { echo "A szemüveg nem látszik. Kösd a Mac-hez USB-n, és a szemüvegben fogadd el: Allow USB debugging."; read -n 1 -s -r -p "Nyomj meg egy gombot."; exit 1; }
echo "Telepítés… (kb. fél perc)"; "$ADB" install -r -g "$APK" || { echo "A telepítés nem sikerült."; read -n 1 -s -r -p "Nyomj meg egy gombot."; exit 1; }
"$ADB" shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1
echo; echo "KÉSZ. Vedd fel a szemüveget. Ha nem indul: Könyvtár (App Library) → Ismeretlen források (Unknown Sources) → Balaton Regatta 2.0"
read -n 1 -s -r -p "Nyomj meg egy gombot a bezáráshoz."
