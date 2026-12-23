/* ======================================================================================================
   ZEPHYR APARTMANKALAUZ – HOL VAN A TÁRGY A VALÓDI 360°-OS KÉPEN?
   (Ezt a fájlt nem kell kézzel szerkeszteni. A tartalom: adatok.js)
   Minden sor egy körkép (../virtualis-seta/img/<név>.jpg):
     nezet: [irány, magasság, látószög]  – ahogyan a helyiség megnyílik (fokban)
     jelek: "tárgy irány magasság; …"    – a tárgy helye a képen (fokban; 0 = a kép közepe, + = jobbra / fel)
   ====================================================================================================== */
window.KALAUZ_JELEK = {
  "korvett-konyha": { nezet: [-104, -8, 82], jelek: "kettle -143.4 -20.4; toaster -138 -20.8; dishsoap -109.2 -30.4; papertowel -101.8 -30.8; hob -83.6 -42.4; coffeebean -72 -33.2; coffee -63.6 -29; microwave -46.4 -29.6; breadbasket -47.2 -20.4; washer -35.6 -53.6; fridgefreezer -152 -39.6; cloth -139.8 -51; extinguisher -140.6 18.8; acremote -40.6 -10.4; dining 138 -34; tvremote 48.2 -32.8; saltpepper 153.4 -25.6; vizelzaro -138.4 -54.4; biztositek -44 27.4" },
  "korvett-furdo": { nezet: [-140, -4, 84], jelek: "shower -71 10; towelrad -137 -12; boiler 108 19; toiletpaper 20.6 -41; handsoap -172 -49; amenity -159 -29.6; toothbrush -156.4 -23; comb -163 -29" },
  "korvett-halo": { nezet: [10, -8, 82], jelek: "balatonmap -47 9.6; wardrobe -158 -14; cushions -158 30; zapper -10.4 -9.4; charger -6 -15.8; bedding 18 -39; towel 35 -55; shutter 13 3" },
  "korvett-nappali": { nezet: [74, -6, 84], jelek: "tv -37.6 17.6; ac 88 21.4; armchair -41.6 -36; bedding 68 -32; towel 90 -37; walldecor 87.4 0.6; sailphoto 51 4.6; floorlamp 46 -5; dining 135 -26; tvremote -136 -40.6; shutter 17 2" },
  "korvett-terasz": { nezet: [-24, -8, 84], jelek: "terraceset -30 -26; ashtray -28.8 -21.6" },
  "dingi-konyha": { nezet: [106, -8, 80], jelek: "toaster 61.4 -18.8; kettle 67.2 -19.6; papertowel 72.4 -19.6; hob 78 -28.8; dishsoap 110.6 -22.2; coffee 117 -20; microwave 129.2 -20.6; breadbasket 127.6 -13.6; fridgefreezer 133 -42; extinguisher 128.6 17; firstaid 124 15.4; acremote 52.6 -6; saltpepper 54.4 -18.8; vizelzaro 107.6 -47.8; biztositek 54.9 17.8" },
  "dingi-ablak": { nezet: [-92, -8, 84], jelek: "ac -115 10.4; tv 131.4 12; sailphoto -33 6.6; floorlamp -7.6 -29; bedding -80 -40; towel -84 -58; zapper -110.2 -17.6; nightlamp -104.4 -22; charger -108.8 -23.6; walldecor 64.6 3.6; wardrobe 97 -12; cushions 97 11.6; dining 136 -26; armchair 84 -42; heater 51 -52.4; shutter -82.6 -2" },
  "dingi-furdo": { nezet: [-160, -2, 88], jelek: "shower -167.6 8; towelrad -104 -4; boiler -46 16; handsoap 141.6 -43.6; amenity 124 -20.4; toothbrush 128.6 -16.6; toiletpaper 36.6 -44" },
  "fedett-bejaro": { nezet: [48, -10, 84], jelek: "terraceset 45 -26; ashtray 52 -19.6; standash -65 -31; lifejacket -161 -22" },
  "fregatt-konyha": { nezet: [-64, -8, 84], jelek: "toaster -126.4 -28.4; kettle -121 -23; dishsoap -82 -26.6; papertowel -72 -24; hob -57.6 -30.4; coffeebean -56.4 -23; coffee -48.6 -19; microwave -39.4 -18.4; breadbasket -40.6 -12.4; washer -54 -49; fridgefreezer -34.4 -39; extinguisher -121.6 22; firstaid -114.4 20.6; cloth -87 -53.4; acremote -40 -6.6; dining 90 -50; tvremote 119 -48; saltpepper 131.4 -39.6; vizelzaro -88 -56.4; biztositek -47.6 19" },
  "fregatt-nappali": { nezet: [128, -6, 84], jelek: "tv 20.4 18; ac 165 24.6; armchair -159 -42; dining -110 -27; tvremote -118.4 -24.4; walldecor -156.6 9; sailphoto 142.4 1; floorlamp 172 -15; bedding 104 -44; towel 133 -58.4; shutter 100 2; heater 104 -23.6; konyvek -40 -28" },
  "fregatt-halo2": { nezet: [-60, -10, 88], jelek: "ac -84.4 32.4; bedding -92 -47; towel 111 -55.6; cushions -160 20.4; wardrobe -158 -9; zapper -40.6 -12.4; nightlamp -48.4 -22; charger -44 -23.6; heater -7.6 -30; shutter -6 2" },
  "fregatt-furdo": { nezet: [30, -2, 88], jelek: "shower 53 14; towelrad -31 -13; boiler -153 9; amenity -59 -32; toothbrush -54.4 -24.4; handsoap -78.6 -51.6; toiletpaper 142 -36" },
  "fregatt-erkely2": { nezet: [-14, -8, 84], jelek: "terraceset -14 -28; ashtray -18 -24.6" },
  "kaloz-konyha": { nezet: [-80, -8, 82], jelek: "kettle -131.8 -16.6; papertowel -123.4 -18; hob -107.6 -29.4; dishsoap -70 -22; coffee -64.6 -19.6; microwave -51.4 -20.4; toaster -49.4 -11.6; breadbasket -56.4 -13.6; fridgefreezer -106 -49; cloth -71 -47; extinguisher -51.6 20.4; firstaid -58 19; acremote -132.4 -5.2; tvremote 31 -52.4; vizelzaro -71.5 -50.4; biztositek -131.2 19.8" },
  "kaloz-szoba": { nezet: [-94, -8, 84], jelek: "tv 127.4 12; wardrobe 94.4 -12; cushions 94 14; dining 136 -26; armchair 74 -44; floorlamp 15.4 -22; heater 38 -50; walldecor 50 9.6; sailphoto -43.4 7; bedding -90 -39; towel -87 -56.4; ac -112.6 11; zapper -113.2 -17.6; charger -108 -21.6; nightlamp -104 -19.6; shutter -84 1; barometer -112.6 -1.6" },
  "kaloz-furdo": { nezet: [-70, -2, 86], jelek: "shower -63 2; towelrad -17.6 -5; boiler 29 16.4; handsoap -103.4 -41.4; amenity -97 -25; toothbrush -103.4 -19; comb -108.8 -23.6; toiletpaper 127.4 -52" },
  "emeleti-terasz": { nezet: [-150, -10, 84], jelek: "terraceset -168 -39; rack -113 -23; highchair -98 -27; kozoshuto -127.6 -13; standash 121.6 -35.6; ashtray 176.4 -33.2" },
  "schooner-konyha": { nezet: [-108, -8, 84], jelek: "microwave -144.4 1; coffee -146 -22; toaster -139 -22.6; dishsoap -114.6 -26; hob -80 -33.6; extinguisher -165 31.6; firstaid 138 31; breadbasket 141 -33; saltpepper 152.2 -34; papertowel 162.8 -34; washer -156 -56.4; fridgefreezer -8.4 -19; acremote -81.6 -9.4; cloth -115.6 -52.4; vizelzaro -109.1 -54.4; biztositek -84.8 25.6" },
  "schooner-nappali": { nezet: [-118, -6, 84], jelek: "tv 79.6 11.4; ac 51 19; dining 82.6 -26; tvremote 82.6 -30.6; sailphoto -159 4.6; walldecor -130.6 3.6; heater -102.6 -20.2; bedding -100 -33; towel -83.4 -28.4; armchair 169 -44; nightlamp -145 -33.6; shutter -101.6 -2; washer -58.6 -21" },
  "schooner-halo": { nezet: [88, -8, 84], jelek: "balatonmap -0.4 17.6; wardrobe -85 -4; cushions -80 20.6; armchair -60.6 -26; zapper 67.6 -6; charger 64.4 -11.8; bedding 90 -36; towel 106 -58; shutter 87 4" },
  "schooner-furdo": { nezet: [-150, -2, 88], jelek: "shower -139 16; towelrad 171.4 -12; boiler 74 15; handsoap 144.2 -39; amenity 154 -22; toiletpaper -4.6 -39.6" },
  "schooner-terasz2": { nezet: [-84, -14, 86], jelek: "terraceset -81 -39; ashtray -78.4 -44; rack -103.6 -21; standash -114.6 -26" },
  "kert": { nezet: [-78, -4, 84], jelek: "grill -61.4 -26; kertikonyha -99 -12.4; mosogato -101.6 -8.4; nyugagy -140 -22; pavilon 35 -19; parkolo 71 -3; bicikli -55 -8" },
  "kerti-konyha": { nezet: [-118, -4, 84], jelek: "mosogato -103.4 -17; bicikli 46 -17; sup -33 -13; grill -171 -28; nyugagy -126 -15" },
  "sup": { nezet: [84, -4, 84], jelek: "sup 87.2 -29.4; bicikli -97 -17" },
  "biciklik": { nezet: [-54, -6, 84], jelek: "bicikli -58.2 -27.2; sup 105.2 -17.4" },
  "steg-viz": { nezet: [78, 4, 84], jelek: "steg 72 13; letra 93 -8" },
  "steg": { nezet: [0, -4, 88], jelek: "steg -6 -24" },
  "parkolo": { nezet: [30, -6, 84], jelek: "parkolo 30.4 -24" }
};
