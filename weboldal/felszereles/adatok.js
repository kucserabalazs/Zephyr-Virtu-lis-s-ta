/* ======================================================================================================
   ZEPHYR APARTMANKALAUZ – A TARTALOM
   Ez az egyetlen fájl, amelyet a szövegek módosításához szerkeszteni kell.
   (Kinézet: kalauz.css · működés: kalauz.js · a tárgyak helye a 360°-os képeken: jelek.js · térkép: terkep.js
    · Wi-Fi-adatok titkosítva: wifi.js, ezt a tulajdonos.html lap készíti el)

   HOGYAN MÓDOSÍTSD
   – Szöveg vagy darabszám: írd át az idézőjelek közötti részt. Az idézőjelek és a sor végi vessző maradjon a helyén.
     Szövegen belül magyar idézőjelet használj: „így”. Rövid mondatok: a lap attól jó, hogy alig kell olvasni.
   – Tárgy kivétele mindenhonnan: a HELYISÉGEK résznél töröld a jelét (pl. "crepe") a felsorolásból.
   – Tárgy kivétele egyetlen apartmanból: az APARTMANOK résznél írd be a jelét a „nincs” sorba.
     Ha csak az egyik helyiségből hiányzik: "halo:balatonmap" (helyiség:tárgy).
   – Tárgy hozzáadása egyetlen apartmanhoz: az APARTMANOK résznél a „plusz” sorba, a helyiség jele mellé.
   – Új tárgy: a TÁRGYAK résznél másolj le egy meglévőt új jellel, majd a jelét írd be a megfelelő helyiséghez.
     Képe: img/rajz/<jel>.webp (átlátszó hátterű rajz) vagy img/<fotónév>-<apartman>.jpg (valódi fotó).
   – Új étterem, bolt, látnivaló: a KÖRNYÉK résznél másolj le egy sort. A „hely” két száma a Google Térképből való:
     jobb kattintás a helyre → a legfelső sor a két szám.
   – A fordítások kulcsa maga a magyar szöveg (../nyelv/xx.json): ha egy magyar szöveg megváltozik, a fordítását is
     pótolni kell, addig idegen nyelven is magyarul látszik.
   PÓTÁGY SEHOL NEM SZEREPELHET.
   ====================================================================================================== */
window.FELSZERELES = {

  /* ---------- ELÉRHETŐSÉG ---------- */
  kapcsolat: {
    nev: "Zephyr Apartmanház",
    cim: "8621 Zamárdi, Gáspár András utca 58.",
    hely: [46.88939, 17.96305],
    telefon: "+36 20 536 3120",
    hivo: "+36205363120",
    email: "info@balatoni-udules.hu",
    hazigazda: "Kucsera Balázs",
    web: "balatoni-udules.hu",
    facebook: "facebook.com/zephyrapartman",
    instagram: "instagram.com/zephyrapartmanhaz"
  },

  /* ---------- APARTMANOK ----------
     udv: a köszöntés (a magyar névelő és rag miatt apartmanonként külön) · kepek: a helyiségek 360°-os képe */
  apartmanok: {
    korvett: {
      szam: 1, nev: "Korvett", tipus: "4 fős családi apartman", udv: "Üdv a Korvettben!",
      kepek: { konyha: "korvett-konyha", nappali: "korvett-nappali", halo: "korvett-halo", furdo: "korvett-furdo", terasz: "korvett-terasz" },
      nincs: ["konyha:broom"],
      plusz: {},
      hajo: { cim: "A korvett – fürge őrhajó", szoveg: "A korvett kis, gyors hadihajó: a fregattnál kisebb, őrjáratra és kíséretre épült. A vitorlás korszakban egyetlen ágyúfedélzete volt." }
    },
    dingi: {
      szam: 2, nev: "Dingi", tipus: "2 fős stúdió apartman", udv: "Üdv a Dingiben!",
      kepek: { konyha: "dingi-konyha", szoba: "dingi-ablak", furdo: "dingi-furdo", terasz: "fedett-bejaro" },
      nincs: ["washer", "pods", "rack", "furdo:broom"],
      plusz: {},
      hajo: { cim: "A dingi – a kishajók kishajója", szoveg: "A dingi kicsi, nyitott csónak vagy kisvitorlás. A nagy hajók kísérőcsónakja, és a legtöbb vitorlázó ilyenben tanulja meg a szelet olvasni." }
    },
    fregatt: {
      szam: 3, nev: "Fregatt", tipus: "4 fős családi apartman", udv: "Üdv a Fregattban!",
      kepek: { konyha: "fregatt-konyha", nappali: "fregatt-nappali", halo: "fregatt-halo2", furdo: "fregatt-furdo", terasz: "fregatt-erkely2" },
      nincs: ["balatonmap", "konyha:broom"],
      plusz: { halo: ["ac", "heater"] },
      hajo: { cim: "A fregatt – háromárbócos gyorsjáró", szoveg: "A fregatt a vitorlás hadiflották gyors, háromárbócos hajója volt: felderített, üzenetet vitt és konvojt kísért." }
    },
    kaloz: {
      szam: 4, nev: "Kalóz", tipus: "2 fős stúdió apartman", udv: "Üdv a Kalózban!",
      kepek: { konyha: "kaloz-konyha", szoba: "kaloz-szoba", furdo: "kaloz-furdo", terasz: "emeleti-terasz" },
      nincs: ["washer", "pods", "furdo:broom"],
      plusz: { szoba: ["barometer"] },
      hajo: { cim: "A Kalóz – balatoni klasszikus", szoveg: "A Kalóz magyar tervezésű, kétszemélyes jolle – a Balaton egyik legkedveltebb túra- és versenyhajó-osztálya." }
    },
    schooner: {
      szam: 5, nev: "Schooner", tipus: "4 fős családi apartman", udv: "Üdv a Schoonerben!",
      kepek: { konyha: "schooner-konyha", nappali: "schooner-nappali", halo: "schooner-halo", furdo: "schooner-furdo", terasz: "schooner-terasz2" },
      nincs: ["nappali:armchair", "konyha:broom"],
      plusz: { halo: ["armchair"] },
      hajo: { cim: "A schooner – a szkúner", szoveg: "A schooner (magyarul szkúner) legalább kétárbócos vitorlás hosszvitorlákkal; kis legénységgel is gyors, ezért szerették a kereskedők és a halászok." }
    },
    kadett: {
      szam: 6, nev: "Kadett", tipus: "4 fős családi apartman", udv: "Üdv a Kadettben!",
      zarva: "Jelenleg nem kiadó",
      fotok: "schooner",   /* belül a Schoonerrel egyezik: annak a képeit mutatja */
      megjegyzes: "A képek a belül azonos Schoonerben készültek.",
      kepek: { konyha: "schooner-konyha", nappali: "schooner-nappali", halo: "schooner-halo", furdo: "schooner-furdo", terasz: "foto:img/galeria/kadett-terasz" },
      nincs: ["nappali:armchair", "konyha:broom"],
      plusz: { halo: ["armchair"] },
      hajo: { cim: "A Kadett – az ifjú versenyzők hajója", szoveg: "A Kadett kétszemélyes ifjúsági versenydingi: ebben tanulnak meg a fiatalok csapatban versenyezni." }
    }
  },

  /* ---------- HELYISÉGEK – mi hol van (a tárgyak jele, a megjelenés sorrendjében) ---------- */
  helyisegek: {
    konyha: {
      nev: "Konyha", polc: "tolgy",
      csoportok: [
        ["Gépek", ["coffee", "kettle", "toaster", "microwave", "hob", "fridgefreezer", "washer"]],
        ["Bekészítve, a szekrényben", ["coffeebean", "tea", "sugar", "sweet", "salt", "toothpick", "sewing"]],
        ["A fiókokban", ["bowls", "cuttingboard", "tray", "citrus", "funnel", "sponge", "binbag"]],
        ["Terítéshez", ["placemat", "plates", "cutlery", "smallcut", "glasses", "kidset", "breadbasket", "saltpepper", "napkin"]],
        ["Főzéshez", ["pot", "pan", "crepe", "colander", "grater", "scissors", "canopener", "opener", "corkscrew", "microcover"]],
        ["Mosogatás, mosás", ["dishrack", "dishsoap", "cloth", "papertowel", "bin", "broom", "pods"]],
        ["Biztonság", ["extinguisher", "firstaid"]],
        ["A falon", ["clock", "alarm", "fusebox"]]
      ]
    },
    nappali: {
      nev: "Nappali", polc: "sonoma",
      csoportok: [
        ["Gépek", ["ac", "tv", "heater"]],
        ["Kéznél van", ["acremote", "tvremote", "konyvek", "floorlamp", "shutter", "mosquito"]],
        ["Berendezés", ["bedding", "dining", "armchair", "sailphoto", "walldecor"]]
      ]
    },
    szoba: {
      nev: "Szoba", polc: "sonoma",
      csoportok: [
        ["Gépek", ["ac", "tv", "zapper", "heater"]],
        ["Kéznél van", ["acremote", "tvremote", "konyvek", "charger", "phoneholder", "nightlamp", "floorlamp", "shutter", "mosquito", "towel"]],
        ["A beépített szekrényben", ["blanket", "beachmat", "hangers"]],
        ["Berendezés", ["bedding", "wardrobe", "dining", "armchair", "cushions", "sailphoto", "walldecor"]]
      ]
    },
    halo: {
      nev: "Hálószoba", rovid: "Háló", polc: "sonoma",
      csoportok: [
        ["A beépített szekrényben", ["blanket", "beachmat", "hangers"]],
        ["Kéznél van", ["towel", "charger", "phoneholder", "nightlamp", "shutter", "mosquito"]],
        ["Berendezés", ["bedding", "wardrobe", "zapper", "cushions", "balatonmap"]]
      ]
    },
    furdo: {
      nev: "Fürdőszoba", rovid: "Fürdő", polc: "csempe",
      csoportok: [
        ["Meleg víz, szárítás", ["boiler", "shower", "towelrad"]],
        ["A szekrényben", ["hairdryer", "toiletpaper"]],
        ["Bekészítve", ["towel", "showergel", "amenity", "handsoap", "toothbrush", "comb", "vanity", "nailbrush", "bathmat", "freshener"]],
        ["Takarítás", ["mop", "broom", "floorcleaner", "toiletbrush", "bin"]]
      ]
    },
    terasz: {
      nev: "Terasz", polc: "terasz",
      csoportok: [
        ["Berendezés", ["terraceset"]],
        ["Kint", ["ashtray", "standash", "rack"]]
      ]
    }
  },

  /* ---------- TÁRGYAK ----------
     nev · db (darabszám, elhagyható) · rovid (egy mondat, koppintásra látszik) · szavak (ezekre a szavakra is megtalálja a kereső)
     Készülékeknél még:
       tipus · adatok (rövid címkék) · lepesek: [mit csinálj, megjegyzés] · fontos (figyelmeztetés) · utmutato (PDF címe)
       foto = a kép neve; fotok = mely apartmanokból van kép; elteres = ahol más a készülék, ott mi a különbség */
  tetelek: {

    /* --- konyha: gépek --- */
    coffee: {
      nev: "Kávéfőző", szavak: "kávé eszpresszó presszó espresso reggeli kotyogó szarvasi",
      tipus: "Szarvasi SZV-612/3 Mini Espresso", adatok: ["2–6 adag", "őrölt kávéhoz"],
      foto: "kavefozo", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Csavard le a zárócsavart", "Csak hideg gépnél!"],
        ["Töltsd be a vizet", "Legfeljebb 4 dl"],
        ["Csavard vissza szorosan", ""],
        ["Vedd le a szűrőtartót", "A nyelénél fogva"],
        ["Töltsd meg kávéval", "Lazán, ne nyomkodd le"],
        ["Tedd vissza a szűrőtartót", "Húzd meg a nyelével"],
        ["Tedd alá az üvegkiöntőt", "Fedéllel együtt"],
        ["Kapcsold be a piros gombbal", "Ha már nem csöpög, kapcsold ki"]
      ],
      fontos: [
        "Nyomás alatt van! Főzés közben, és amíg forró, tilos lecsavarni a zárócsavart vagy levenni a szűrőtartót.",
        "Újabb főzés előtt hagyd teljesen kihűlni.",
        "Víz nélkül ne kapcsold be, főzés közben ne hagyd magára. Gyerek ne használja.",
        "Az üvegkiöntő nem mehet mikróba."
      ],
      utmutato: "http://szarvasi.hu/wp-content/uploads/2023/06/SZV_612-3_620_623_624_-_06-07-21-1.pdf"
    },
    kettle: {
      nev: "Vízforraló", szavak: "tea forró víz kanna",
      foto: "vizforralo", fotok: ["korvett", "dingi", "fregatt", "kaloz"],
      lepesek: [
        ["Töltsd meg vízzel", "A min és a max jel között"],
        ["Tedd a talpára", ""],
        ["Kapcsold be", "A jelzőfény világít"],
        ["Magától kikapcsol", "Kattanás jelzi"]
      ],
      fontos: ["Víz nélkül ne kapcsold be.", "Forrás közben ne nyisd fel: forró gőz jön ki."]
    },
    toaster: {
      nev: "Kenyérpirító", szavak: "pirítós toast melegszendvics reggeli",
      foto: "pirito", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Tedd be a szeleteket", "Egyet vagy kettőt"],
        ["Állítsd be a fokozatot", "Nagyobb szám: barnább"],
        ["Nyomd le a kart", "Ütközésig"],
        ["Magától kiugrik", ""]
      ],
      fontos: ["Beszorult a kenyér? Előbb húzd ki a konnektorból. Késsel, villával soha ne nyúlj bele!", "Ne tedd szekrény vagy függöny alá."]
    },
    microwave: {
      nev: "Mikrohullámú sütő", szavak: "mikró melegítés kiolvasztás",
      foto: "mikro", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Tedd be az ételt", "Mikrózható tányéron, középre"],
        ["Takard le a fedővel", "Így nem fröccsen szét"],
        ["Csukd be az ajtót", ""],
        ["Felső gomb: erősség", "Kiolvasztás: hópehely jel"],
        ["Alsó gomb: idő", "Egy tányérhoz 1–2 perc elég"],
        ["Csenget, ha kész", ""]
      ],
      fontos: ["Melegítéshez mindig használd a fröccsenésgátló fedőt: így marad tiszta mindenkinek.", "Fémet, alufóliát, fémszélű tányért ne tegyél bele.", "Üresen ne indítsd el.", "Zárt edényt, héjas tojást ne melegíts benne."]
    },
    hob: {
      nev: "Főzőlap", szavak: "tűzhely főzés rezsó platni sütés",
      adatok: ["két lap", "elektromos"],
      foto: "fozolap", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Tedd fel az edényt", "Lapos aljút, akkorát, mint a lap"],
        ["Kapcsold be a gombbal", "Nagyobb szám: erősebb"],
        ["Adj neki időt", "Lassan melegszik, lassan hűl"],
        ["Kapcsold ki pár perccel előbb", "A maradék hő befejezi a főzést"]
      ],
      fontos: ["Kikapcsolás után is sokáig forró!", "Ne hagyd bekapcsolva felügyelet nélkül.", "Távozás előtt mindkét gomb álljon 0-n."]
    },
    fridgefreezer: {
      nev: "Hűtőszekrény", szavak: "hűtő fagyasztó jég frizsider mélyhűtő",
      foto: "huto", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Érkezéskor már hideg", "Csak pakolj be"],
        ["Hőfok: a belső tekerővel", "Nagyobb szám: hidegebb"],
        ["Távozáskor ürítsd ki", "Kikapcsolni nem kell"]
      ],
      fontos: ["Üvegpalackot ne tegyél a fagyasztóba: megrepedhet."]
    },
    washer: {
      nev: "Mosógép", szavak: "mosás ruha szennyes centrifuga",
      foto: "mosogep", fotok: ["korvett", "fregatt", "schooner"],
      lepesek: [
        ["Tedd be a ruhát", "Maradjon egy tenyérnyi hely"],
        ["Mosókapszula a dobba", "Folyékony vagy por: a fiókba"],
        ["Válassz programot", "Hétköznapi ruhához 30–40 °C"],
        ["Csukd be, és Start", "Kattanásig csukd"],
        ["A végén várj 1–2 percet", "Akkor enged ki az ajtózár"]
      ],
      fontos: ["Menet közben ne feszegesd az ajtót.", "Mosás után hagyd résnyire nyitva."],
      elteres: { korvett: { adatok: ["legfeljebb 4 kg ruha"] } }
    },

    /* --- konyha: apróságok --- */
    plates: { nev: "Tányérok", db: "6-6-6 db", rovid: "6 lapostányér, 6 mélytányér és 6 kistányér.", szavak: "edény mélytányér" },
    cutlery: { nev: "Kanál, kés, villa", db: "6-6 db", rovid: "Evőeszközkészlet: 6 kanál, 6 kés és 6 villa.", szavak: "evőeszköz" },
    smallcut: { nev: "Kiskanál és kisvilla", rovid: "Kávéhoz, teához és desszerthez.", szavak: "evőeszköz kávéskanál" },
    glasses: { nev: "Poharak, bögrék", db: "5 + 5 + 5 + 4 db", rovid: "5 vizespohár, 5 pezsgőspohár, 5 üvegbögre és 4 kávésbögre.", szavak: "csésze pezsgő bor" },
    kidset: { nev: "Gyermek étkészlet", rovid: "Színes, törhetetlen tányérok, poharak és evőeszközök a legkisebbeknek.", szavak: "gyerek baba" },
    breadbasket: { nev: "Kenyérkosár", rovid: "A mikró tetején.", szavak: "kenyér kosár pékáru" },
    saltpepper: { nev: "Só- és borsszóró", rovid: "Só- és borsszóró az asztalra.", szavak: "bors fűszer" },
    napkin: { nev: "Szalvéta", rovid: "Papírszalvéta az étkezésekhez." },
    toothpick: { nev: "Fogpiszkáló", rovid: "Falatkákhoz is jó.", szavak: "fogvájó" },
    pot: { nev: "Főzőlábos", rovid: "Fedeles lábas leveshez, főzelékhez és tésztafőzéshez.", szavak: "fazék lábas edény" },
    pan: { nev: "Serpenyő", rovid: "Tapadásmentes serpenyő tükörtojáshoz, rántottához és pirításhoz.", szavak: "sütés rántotta" },
    crepe: { nev: "Palacsintasütő", rovid: "Lapos palacsintasütő – könnyen megfordíthatod benne a palacsintát." },
    colander: { nev: "Tésztaszűrő", rovid: "A szűrővel lecsöpögtetheted a kifőtt tésztát." },
    dishrack: { nev: "Edényszárító", rovid: "A frissen mosott edénynek.", szavak: "edényszárító csepegtető tálca" },
    citrus: { nev: "Citromfacsaró", rovid: "Limonádéhoz, teához, halhoz.", szavak: "citrom narancs facsaró" },
    clock: { nev: "Falióra", rovid: "A hőfokot és a páratartalmat is mutatja.", szavak: "óra idő hőmérő páramérő hidrométer" },
    alarm: { nev: "Riasztó", rovid: "Kérjük, ne nyúlj hozzá!", szavak: "riasztóberendezés kezelő" },
    fusebox: { nev: "Kapcsolószekrény", rovid: "A zöld ajtós doboz a falon.", szavak: "biztosíték villany áram kismegszakító" },
    grater: { nev: "Sajtreszelő", rovid: "Négyoldalú reszelő sajthoz és zöldségekhez." },
    scissors: { nev: "Olló", rovid: "Konyhai olló – csomagolás, fűszernövények vagy pizza vágásához." },
    canopener: { nev: "Konzervnyitó", rovid: "A konzervnyitóval a doboz pereme mentén haladva nyithatod fel a fedelet." },
    opener: { nev: "Sörnyitó", rovid: "Egy mozdulattal lepattintja a kupakot a sörösüvegről.", szavak: "sör üvegnyitó" },
    corkscrew: { nev: "Dugóhúzó", rovid: "Szárnyas dugóhúzó: csavard a dugóba, majd nyomd le a szárnyakat – így könnyen kihúzhatod a dugót.", szavak: "bor bornyitó" },
    coffeebean: { nev: "Kávé", rovid: "Őrölt kávé a kávéfőzőhöz – jó reggelt!", szavak: "őrölt" },
    sewing: { nev: "Varrókészlet", rovid: "Apró javításokhoz. A konyhaszekrényben.", szavak: "varró tű cérna gomb javítás" },
    tea: { nev: "Teafilter", rovid: "Filteres teák – a vízforralóval gyorsan elkészítheted őket.", szavak: "tea" },
    sugar: { nev: "Kockacukor", rovid: "Kávéhoz, teához. A konyhaszekrényben van.", szavak: "cukor" },
    sweet: { nev: "Édesítőszer", rovid: "Kalóriamentes tabletta, adagolóban.", szavak: "édesítő cukor" },
    salt: { nev: "Só", rovid: "Konyhasó a főzéshez." },
    dishsoap: { nev: "Mosogatószer", rovid: "Kíméletes mosogatószer a mosogatáshoz." },
    sponge: { nev: "Mosogatószivacs", rovid: "Egy a mosogatónál, a tartalék a fiókban.", szavak: "szivacs tartalék" },
    cloth: { nev: "Törölgetőrongy", rovid: "Konyharuhával szárazra törölheted a tiszta edényeket.", szavak: "konyharuha" },
    papertowel: { nev: "Papírtörlő", rovid: "Konyhai papírtörlő a kiömlött folyadékok feltörléséhez." },
    pods: { nev: "Mosókapszula", rovid: "Egy kapszula = egy mosás. Közvetlenül a dobba tedd.", szavak: "mosószer mosópor" },
    bin: { nev: "Szemetes", rovid: "Pedálos szemetes – kérjük, szelektíven gyűjtsd a hulladékot. Köszönjük!", szavak: "kuka hulladék szelektív" },
    binbag: { nev: "Tartalék szemeteszsák", rovid: "A kihúzható fiókban.", szavak: "kukazsák zacskó" },
    bowls: { nev: "Műanyag tálak", db: "5 db", rovid: "Öt kerek tál, egymásba rakva.", szavak: "tál tálkészlet saláta keverőtál" },
    cuttingboard: { nev: "Vágódeszka", rovid: "Mindig ezen vágj, ne a pulton.", szavak: "deszka szeletelés" },
    tray: { nev: "Műanyag tálca", rovid: "Reggelihez a teraszra.", szavak: "tálca" },
    funnel: { nev: "Tölcsér", rovid: "A kihúzható fiókban.", szavak: "töltés palack" },
    placemat: { nev: "Tányéralátét", rovid: "Az étkezőasztalon.", szavak: "alátét terítő asztal" },
    microcover: { nev: "Mikró fedő", rovid: "Melegítésnél tedd az étel fölé: nem fröccsen szét.", szavak: "fröccsenésgátló mikrohullámú fedő bura" },
    extinguisher: { nev: "Porral oltó", rovid: "A tűzoltó készüléket a konyhaszekrény tetején találod.", szavak: "tűz poroltó" },
    firstaid: { nev: "Elsősegélycsomag", rovid: "Sebtapaszt, kötszert és fertőtlenítőt a konyhaszekrény tetején találsz.", szavak: "ragtapasz kötszer seb sérülés" },

    /* --- szobák --- */
    ac: {
      nev: "Klíma", szavak: "légkondi hűtés fűtés meleg hideg légkondicionáló",
      foto: "klima", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Vedd le a távirányítót", "A bejáratnál, a fali tartóban van"],
        ["ON/OFF: be és ki", "A klíma csippan"],
        ["MODE: hűtés vagy fűtés", "Hópehely: hűt · nap: fűt"],
        ["▲ ▼: hőfok", "Nyáron 24–26 °C a kellemes"],
        ["Csukj be ajtót, ablakot", "Csak így szabad használni"],
        ["Ha elmész, kapcsold ki", ""]
      ],
      fontos: ["–10 °C alatt a klíma nem fűt: ilyenkor a fűtőpanel melegít.", "Ne takard le, és ne akassz rá semmit."]
    },
    tv: {
      nev: "Tévé", szavak: "televízió csatorna film foci netflix okostévé",
      adatok: ["102 csatorna", "nem okostévé"],
      foto: "tv", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Piros gomb: be és ki", ""],
        ["CH ▲▼: csatorna", "Vagy a számgombokkal"],
        ["VOL + −: hangerő", ""],
        ["Nincs kép?", "SOURCE vagy INPUT gomb, majd TV / DTV"]
      ],
      fontos: ["Ne billentsd, ne húzd: a fali tartó csak a súlyát bírja.", "A kábeleket ne húzd ki."]
    },
    heater: {
      nev: "Fűtőpanel", szavak: "fűtés radiátor konvektor hideg",
      foto: "futopanel", fotok: ["dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Kapcsold be", "A panel oldalán vagy alján"],
        ["Állítsd be a hőfokot", "Utána magától kapcsol"],
        ["Távozáskor kapcsold ki", ""]
      ],
      fontos: ["Ne teríts rá semmit: letakarva túlmelegszik.", "Ne tolj elé bútort."]
    },
    zapper: {
      nev: "Szúnyogcsapó", szavak: "szúnyog rovar légy elektromos ütő",
      foto: "szunyogcsapo", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Vedd le a talpáról", ""],
        ["Tartsd nyomva a gombot", "Csak addig van áram a rácsban"],
        ["Érintsd a szúnyoghoz", ""],
        ["Tedd vissza a talpára", "Ott töltődik"]
      ],
      fontos: ["Nem játék: gyerek kezébe ne add.", "Bekapcsolva ne érints a rácshoz, és víztől tartsd távol."]
    },
    acremote: { nev: "Klímatávirányító", rovid: "A bejáratnál, a fali tartóban találod.", szavak: "távkapcsoló légkondi" },
    tvremote: { nev: "TV távirányító", rovid: "A távirányítóval be- és kikapcsolhatod a tévét, csatornát válthatsz és állíthatod a hangerőt.", szavak: "távkapcsoló tévé" },
    charger: { nev: "Univerzális töltő", rovid: "USB-csatlakozós eszközöket tölthetsz vele, például telefont, tabletet vagy fejhallgatót.", szavak: "telefontöltő usb konnektor hosszabbító" },
    phoneholder: { nev: "Mobiltartó", rovid: "Az ágy melletti csatlakozónál kényelmesen töltheted a telefonodat.", szavak: "telefontartó" },
    nightlamp: { nev: "Érintős éjjeli lámpa", rovid: "Érintsd meg a lámpát a bekapcsoláshoz. Újabb érintéssel növelheted a fényerőt, a következővel pedig kikapcsolhatod.", szavak: "világítás fény" },
    floorlamp: { nev: "Állólámpa", rovid: "Esténként meleg fényű világítás teszi otthonosabbá a szobát.", szavak: "világítás fény" },
    shutter: { nev: "Redőny", rovid: "Leengedve sötétít, és segít hűvösebben tartani a szobát nyáron.", szavak: "sötétítő ablak" },
    mosquito: { nev: "Szúnyogháló", rovid: "Az ablakon lévő szúnyogháló segít távol tartani a rovarokat.", szavak: "szúnyog rovar ablak" },
    towel: { nev: "Törölköző", db: "személyenként", rovid: "Puha frottír törölköző a házban, fürdés után. A strandra hozz sajátot!", szavak: "fürdőlepedő" },
    bedding: { nev: "Ágynemű", rovid: "Érkezéskor meg van ágyazva. Távozáskor hagyd az ágyon.", foto: "agynemu", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"], szavak: "párna paplan takaró lepedő ágy" },
    wardrobe: { nev: "Beépített szekrény", rovid: "Vállfák, polcok, tükör. Itt van a 2 pokróc és a napozógyékény is.", foto: "szekreny", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"], szavak: "gardrób ruhásszekrény fogas tükör" },
    cushions: { nev: "Díszpárnák", rovid: "A szekrény tetején. Használd bátran, de csak bent.", foto: "diszparna", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"], szavak: "párna" },
    balatonmap: { nev: "Balaton-térkép", rovid: "Zamárdi a déli parton van, Tihannyal szemben.", foto: "terkep", fotok: ["korvett", "schooner"], szavak: "kirándulás" },
    dining: { nev: "Étkezőasztal", rovid: "Forró edény alá tegyél alátétet.", foto: "etkezo", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"], szavak: "asztal szék" },
    armchair: { nev: "Fotel", rovid: "Vizes fürdőruhában ne ülj rá.", foto: "fotel", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"], szavak: "ülés kanapé" },
    sailphoto: { nev: "Vitorlás fotók", rovid: "Balatoni vitorlások a falon.", foto: "vitorlaskep", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"], szavak: "kép" },
    walldecor: { nev: "Vitorlás fali dísz", rovid: "Csak nézni való: ne akassz rá semmit.", foto: "falidisz", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"], szavak: "dekoráció" },
    konyvek: { nev: "Olvasnivaló", rovid: "Gyerekeknek és felnőtteknek is.", foto: "konyv", fotok: ["fregatt"], rajz: true, szavak: "könyv olvasás mese regény gyerek újság" },
    blanket: { nev: "Pokróc", db: "2 db", rovid: "A beépített szekrényben.", szavak: "takaró pléd fázom hideg" },
    beachmat: { nev: "Napozógyékény", rovid: "Viheted a strandra. Utána kerüljön vissza a szekrénybe.", szavak: "strand matrac fürdőlepedő napozás gyékény" },
    hangers: { nev: "Vállfák", rovid: "A beépített szekrényben.", szavak: "akasztó fogas ruha" },
    barometer: { nev: "Barométer", rovid: "Ha a mutatója gyorsan süllyed, vihar jöhet.", foto: "barometer", fotok: ["kaloz"], szavak: "légnyomás időjárás vihar" },

    /* --- fürdőszoba --- */
    boiler: {
      nev: "Meleg víz", szavak: "bojler villanybojler hideg víz zuhany ariston",
      adatok: ["50 liter"],
      foto: "bojler", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Magától fűt", "Nincs vele teendőd"],
        ["2–3 zuhanyzásra elég", "Egymás után"],
        ["Elfogyott?", "Kb. 1 óra alatt újra felmelegszik"]
      ],
      fontos: ["A csapjait, szelepeit és a kapcsolóját ne állítsd el."]
    },
    shower: {
      nev: "Zuhany", szavak: "fürdés tusoló csap",
      foto: "zuhany", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Emeld fel a kart", "Balra meleg, jobbra hideg"],
        ["Válts a két fej között", "A csaptelep váltógombjával"],
        ["Várj pár másodpercet", "Amíg megjön a meleg víz"]
      ],
      fontos: ["Vizesen csúszik: óvatosan lépj ki.", "Húzd be az ajtót vagy a függönyt."]
    },
    towelrad: {
      nev: "Törölközőszárító", szavak: "radiátor fűtés törölköző szárítás",
      foto: "torolkozoszarito", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
      lepesek: [
        ["Terítsd rá a törölközőt", "Egy rétegben"],
        ["Kapcsold be", "A gomb a radiátor alján van"],
        ["Ha megszáradt, kapcsold ki", ""]
      ],
      fontos: ["Bekapcsolva forró! Figyelj a gyerekekre.", "Műszálas ruhát, strandjátékot ne tegyél rá."]
    },
    amenity: { nev: "Sampon és testápoló", rovid: "Kis kiszerelésben, mindig bekészítve.", szavak: "hajmosó krém bekészítés" },
    showergel: { nev: "Tusfürdő", rovid: "A zuhanyzóban, a kis polcon.", szavak: "szappan fürdés tusolás zuhany" },
    handsoap: { nev: "Kézmosó folyadék", rovid: "A mosdókagylón, pumpás adagolóban.", szavak: "szappan" },
    toothbrush: { nev: "Fogkefe", rovid: "Bekészített fogkefe – frissen bontható csomagolásban." },
    vanity: { nev: "Piperekészlet", rovid: "A kis sárga dobozban: zuhanysapka, fültisztító és más apróság.", szavak: "pipere vatta fültisztító fülpiszkáló zuhanysapka" },
    nailbrush: { nev: "Körömkefe", rovid: "A fürdőszobai kosárban.", szavak: "köröm kefe" },
    comb: { nev: "Fésű", rovid: "Fésű a hajad igazításához.", szavak: "haj" },
    hairdryer: { nev: "Hajszárító", rovid: "A fürdőszobaszekrényben.", szavak: "fön haj" },
    toiletpaper: { nev: "Tartalék WC-papír", rovid: "A tekercsek a fürdőszobaszekrényben vannak.", szavak: "vécépapír" },
    mop: { nev: "Felmosószett", rovid: "A fürdőszobában, felmosófolyadékkal.", szavak: "felmosó vödör takarítás kiömlött seprű" },
    floorcleaner: { nev: "Felmosófolyadék", rovid: "Egy kevés elég a vödörbe. Gyerek elől zárd el.", szavak: "tisztítószer takarítás" },
    broom: { nev: "Söprű és lapát", rovid: "Gyors takarításhoz.", szavak: "seprű partvis lapát szemétlapát takarítás" },
    toiletbrush: { nev: "WC-kefe", rovid: "A WC mellett.", szavak: "vécékefe takarítás" },
    bathmat: { nev: "Zuhanykilépő", rovid: "Csúszásgátló kilépő a zuhany elé." },
    freshener: { nev: "Légfrissítő", rovid: "A WC-tartályon.", szavak: "illatosító illat szag" },

    /* --- terasz --- */
    terraceset: { nev: "Asztal és székek", rovid: "Este told a székeket az asztalhoz: a szél elviheti.", foto: "terasz", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner", "kadett"], szavak: "terasz kerti bútor erkély" },
    ashtray: { nev: "Hamutál", rovid: "Dohányozni csak a teraszon szabad; kérjük, használd a hamutálat.", szavak: "cigaretta dohányzás" },
    standash: { nev: "Álló hamutál", rovid: "A bejárat mellett álló hamutálba dobd a cigarettacsikket.", szavak: "cigaretta dohányzás" },
    rack: { nev: "Ruhaszárító", rovid: "Kihajtható ruhaszárító fürdőruhákhoz és törölközőkhöz.", szavak: "száradás teregetés fregoli" }
  },

  /* ---------- ELSŐKÉNT EZEK ÉRDEKLIK A VENDÉGET (a kezdőlap képei, sorrendben) ---------- */
  gyors: ["coffee", "ac", "boiler", "washer", "tv", "hob"],
  /* kezdőlap, „Hol találom?”: amit a vendégek a legtöbbször keresnek (6 tárgy) */
  holvan: ["hairdryer", "toiletpaper", "binbag", "corkscrew", "blanket", "broom"],

  /* ---------- KÜLÖN KÉRÉSRE (kiválasztás után kész üzenetet ír a házigazdának) ---------- */
  keresre: [
    { jel: "crib", nev: "Babaágy", szavak: "kiságy baba" },
    { jel: "kidbedding", nev: "Gyermekágynemű", szavak: "baba gyerek" },
    { jel: "iron", nev: "Vasaló, vasalódeszka", szavak: "vasalás ing" },
    { jel: "mixer", nev: "Kézi mixer", szavak: "habverő turmix" },
    { jel: "bogracs", nev: "Bogrács", szavak: "gulyás főzés tűz" },
    { jel: "faszen", nev: "Faszén", megj: "Használat után pótold", szavak: "grill begyújtó" }
  ],

  /* ---------- NINCS A HÁZBAN – a kereső ezekre is őszintén válaszol ---------- */
  nemvan: [
    { nev: "Sütő", helyette: "Van helyette kétlapos főzőlap és mikró.", szavak: "tepsi" },
    { nev: "Mosogatógép", helyette: "Mosogatószer, szivacs és konyharuha be van készítve.", szavak: "" },
    { nev: "Porszívó", helyette: "Felmosószett van a fürdőszobában. Ha más kell, szólj nekünk.", szavak: "takarítás seprű" },
    { nev: "Széf", helyette: "Nagy értékű tárgyat ne hozz magaddal.", szavak: "páncélszekrény" },
    { nev: "Turmixgép", helyette: "Kézi mixert kérésre adunk.", szavak: "smoothie" },
    { nev: "Étolaj", helyette: "Ezt neked kell hoznod.", szavak: "olaj sütés" },
    { nev: "Társasjáték", helyette: "Hozz magaddal, vagy játssz a honlapunkon.", szavak: "kártya játék" },
    { nev: "Medence, szauna", helyette: "Van viszont saját napozóstégünk.", szavak: "wellness jakuzzi" },
    { nev: "Elektromosautó-töltő", helyette: "A közelieket a térkép mutatja.", szavak: "villanyautó tesla" },
    { nev: "Lift", helyette: "Az emeletre lépcső vezet.", szavak: "kerekesszék akadálymentes" },
    { nev: "Fürdőköpeny, papucs", helyette: "Ezt hozd magaddal.", szavak: "köntös" }
  ],

  /* ---------- A HÁZ KÖZÖS HELYEI ----------
     kep: 360°-os kép · foto: valódi fotó · tudni: rövid mondatok · polc: rajzok a polcon [jel, felirat] */
  haz: [
    {
      id: "steg", nev: "Napozóstég", kep: "steg", foto: "img/szolg/szolg-steg-naplemente",
      tudni: ["Csak a vendégeinké, ingyen", "Az ülőrész felhajtható: benne a napernyő", "Vizesen csúszik, saját felelősségre", "Sekély a víz: fejest ugrani tilos"],
      ut: ["Indulj jobbra, a kis csendes strandig", "Menj végig a strand stégjén", "Onnan a vízben, a nádas fölött balra"],
      polc: [["napernyo", "Napernyő a stégen"], ["beachmat", "Napozógyékény a szekrényben"]],
      szavak: "stég napozás fürdés tó víz strand napernyő"
    },
    {
      id: "sup", nev: "SUP", kep: "sup", foto: "img/szolg/szolg-sup-naplemente",
      tudni: ["Ingyen vihető", "14 éves kortól, úszni tudóknak", "Mentőmellénnyel vagy biztosítókötéllel", "Viharjelzéskor tilos!"],
      utana: "Vidd vissza a helyére.",
      polc: [["sup", "SUP evezővel"], ["lifejacket", "Mentőmellény"]],
      szavak: "deszka evezés állószörf paddle"
    },
    {
      id: "biciklik", nev: "Kerékpárok", kep: "biciklik", foto: "img/szolg/kerekpar0",
      tudni: ["Ingyen vihető", "Lapos a gumi? Kompresszor az udvaron", "Hibás? Válassz másikat, és szólj"],
      utana: "Vidd vissza a helyére.",
      polc: [["bicikli", "Kerékpárok"], ["kompresszor", "Kompresszor"]],
      szavak: "bicikli bringa tekerés pumpa kompresszor"
    },
    {
      id: "kert", nev: "Kert és grill", kep: "kert", foto: "img/szolg/grill1",
      tudni: ["Tüzet csak itt, és előtte szólj", "Teraszon, bent grillezni tilos", "Csend 22:00-tól"],
      polc: [["grill", "Kerti grill"], ["nyugagy", "Nyugágyak"], ["kertizuhany", "Kerti zuhany"], ["bogracs", "Bogrács: kérésre"], ["faszen", "Faszén: kérésre"]],
      szavak: "grillezés bográcsozás tűz sütögetés udvar nyugágy tűzrakó kerti zuhany homok"
    },
    {
      id: "kerti-konyha", nev: "Kerti konyha", kep: "kerti-konyha", foto: "img/szolg/grill2",
      tudni: ["Meleg víz, közös hűtő", "Halat itt pucolni tilos"],
      polc: [["kertimosogato", "Mosogató"], ["gardenfridge", "Közös hűtő"], ["waterheater", "Meleg víz"]],
      szavak: "mosogató hűtő"
    },
    {
      id: "parkolo", nev: "Parkoló", kep: "parkolo", foto: "",
      tudni: ["Ingyenes, 6 hely", "2 a ház előtt, 4 a hátsó udvarban", "A kapu nincs zárva, csak behúzva"],
      polc: [["auto", "2 elöl, 4 hátul"]],
      szavak: "autó parkolás kapu"
    },
    {
      id: "baba", nev: "Babával", kep: "", foto: "",
      tudni: ["Mindez ingyenes"],
      polc: [["highchair", "Etetőszék: földszint, emelet"], ["babybath", "Babafürdető"], ["changing", "Pelenkázó"], ["crib", "Babaágy: kérésre"], ["kidbedding", "Gyermekágynemű: kérésre"], ["kidset", "Gyermek étkészlet"]],
      szavak: "gyerek etetőszék babafürdető pelenkázó kiságy csecsemő"
    }
  ],

  /* ---------- HÁZIREND – jelzőzászlók ----------
     zaszlo: img/zaszlo/<jel>.webp · nev: 2–4 szó · szoveg: egy-két mondat, koppintásra */
  hazirend: {
    pdf: "../Zephyr%20Apartman%20Kell%C3%A9kek/hazirend.pdf",
    zaszlok: [
      { zaszlo: "csend", nev: "Csend 22:00-tól", szoveg: "Este tíztől a teraszon és az udvaron is." },
      { zaszlo: "buli", nev: "Nincs buli", szoveg: "Hangos zene napközben sem: kisbabás családok is pihennek itt." },
      { zaszlo: "dohany", nev: "Bent nem dohányzunk", szoveg: "Az e-cigaretta is tilos. A teraszon és az udvaron szabad, hamutállal." },
      { zaszlo: "vendeg", nev: "Csak bejelentett vendég", szoveg: "Látogatót várnál? Szólj előre. Létszámon felüli vendég: 12 000 Ft/éj." },
      { zaszlo: "irat", nev: "Igazolvány mindenkinek", szoveg: "Érkezéskor fényképes igazolvány kell, a gyerekeké is." },
      { zaszlo: "klima", nev: "Klíma csak csukott ablaknál", szoveg: "Ha elmész, kapcsold ki." },
      { zaszlo: "torolkozo", nev: "Törölköző, párna: bent marad", szoveg: "Az apartman textíliáit és felszerelését ne vidd ki a házból. A napozógyékényt viheted." },
      { zaszlo: "gyerek", nev: "14 év alatt felügyelettel", szoveg: "A gyerekekért a szülő felel, az udvaron és a vízben is." },
      { zaszlo: "tuz", nev: "Tűz csak a kijelölt helyen", szoveg: "Előtte kérj engedélyt. A teraszon grillezni tilos." },
      { zaszlo: "hal", nev: "Halpucolás tilos", szoveg: "A kerti mosogatóban is. Takarítási díj: 15 000 Ft." },
      { zaszlo: "kamera", nev: "Kint kamera figyel", szoveg: "Az utcai oldalon és az udvaron, éjjel-nappal, a vendégek biztonságáért." }
    ]
  },

  /* ---------- KÖRNYÉK ----------
     hely: [szélesség, hosszúság] · csoport: lásd lent · sor: egy rövid mondat · nyitva · cim (az útvonaltervezőnek) · foto */
  kornyek: {
    csoportok: [
      { id: "etel", nev: "Étterem, büfé", ikon: "hal" },
      { id: "bolt", nev: "Piac, bolt", ikon: "kosar" },
      { id: "strand", nev: "Strand", ikon: "mentoov" },
      { id: "lat", nev: "Látnivaló", ikon: "tavcso" },
      { id: "ut", nev: "Utazás", ikon: "komp" },
      { id: "gyogy", nev: "Patika", ikon: "patika" }
    ],
    helyek: [
      { id: "chef", csoport: "etel", nev: "Chef Beach", sor: "Étterem és bár a parton, itt az utca sarkánál", nyitva: "szezonban 11–22", hely: [46.88926, 17.96104], cim: "Chef Beach, Zamárdi, Táncsics Mihály utca 27." },
      { id: "patko", csoport: "etel", nev: "Patkó Büfé", sor: "Balatoni büfé helyi alapanyagokból", hely: [46.88554, 17.96302], cim: "Patkó Büfé, Zamárdi, Táncsics Mihály utca 7." },
      { id: "paprika", csoport: "etel", nev: "Paprika Csárda", sor: "Egész évben, házhoz is szállít", nyitva: "11–22", telefon: "+36 20 961 9706", hely: [46.87931, 17.94517], cim: "Paprika Csárda, Zamárdi, Honvéd utca 1." },
      { id: "bufesor", csoport: "etel", nev: "Büfésor", sor: "A zamárdi kikötőnél", hely: [46.88575, 17.94108], cim: "Zamárdi kikötő büfésor" },
      { id: "piac", csoport: "bolt", nev: "Termelői piac", sor: "A Patkó Büfé udvarán, szeptember végéig", nyitva: "vasárnap 8–12", hely: [46.88554, 17.96302], cim: "Patkó Büfé, Zamárdi, Táncsics Mihály utca 7." },
      { id: "tbeach", csoport: "strand", nev: "Táncsics strand", sor: "Játszótér, étterem, néhány lépés balra", hely: [46.88936, 17.96058], cim: "Táncsics strand, Zamárdi" },
      { id: "nagystrand", csoport: "strand", nev: "Nagystrand", sor: "Három kilométer, ingyenes", hely: [46.88458, 17.93245], cim: "Zamárdi Nagystrand" },
      { id: "kilato", csoport: "lat", nev: "Kőhegyi kilátó", sor: "Kenesétől Badacsonyig látni a tavat", foto: "kohegyi-kilato", hely: [46.87111, 17.93314], cim: "Kőhegyi kilátó, Zamárdi" },
      { id: "szamarko", csoport: "lat", nev: "Szamárkő", sor: "Legendás kő a Kiserdő dombjai között", foto: "szamarko", hely: [46.87474, 17.934], cim: "Szamárkő, Zamárdi" },
      { id: "tajhaz", csoport: "lat", nev: "Tájház", sor: "Balatoni parasztház 1847-ből", foto: "tajhaz", hely: [46.87591, 17.94169], cim: "Tájház, Zamárdi, Fő utca 83." },
      { id: "kalandpark", csoport: "lat", nev: "Kalandpark", sor: "35 000 négyzetméteres ligetben", foto: "kalandpark", hely: [46.88513, 17.96909], cim: "Zamárdi Kalandpark" },
      { id: "szive", csoport: "lat", nev: "Balaton Szíve tér", sor: "Sokan innen nézik a naplementét", foto: "balaton-szive-ter", hely: [46.88586, 17.94066], cim: "Balaton Szíve tér, Zamárdi" },
      { id: "muzeum", csoport: "lat", nev: "Világháborúk Múzeuma", sor: "Nyáron minden nap", nyitva: "nyáron 10–18", foto: "vilaghaboruk-muzeuma", hely: [46.88895, 17.98458], cim: "Világháborúk Múzeuma, Zamárdi" },
      { id: "templom", csoport: "lat", nev: "Barokk templom", sor: "Francia barokk orgonával", foto: "templom-orgona", hely: [46.8781, 17.94717], cim: "Kisboldogasszony-templom, Zamárdi" },
      { id: "avar", csoport: "lat", nev: "Avar temető", sor: "2365 sír a VII. századból", foto: "avarkori-temeto", hely: [46.87917, 17.97781], cim: "Avar kori temető, Zamárdi" },
      { id: "vasut", csoport: "ut", nev: "Zamárdi állomás", sor: "Vonat Budapestre és Siófokra", hely: [46.8799, 17.94484], cim: "Zamárdi vasútállomás" },
      { id: "felso", csoport: "ut", nev: "Zamárdi felső", sor: "A közelebbi megálló", hely: [46.88654, 17.97188], cim: "Zamárdi felső vasúti megálló" },
      { id: "komp", csoport: "ut", nev: "Komp Tihanyba", sor: "Szántódrév, 8 perc a túlpart", nyitva: "reggel 7-től", hely: null, tav: "kb. 5 km", cim: "Szántódrév kompkikötő" },
      { id: "patika", csoport: "gyogy", nev: "Gyógyszertár", sor: "Kossuth utca 9.", nyitva: "H–P 8–12:30, 13–16:30 · nyáron 18 óráig és szombaton 8–12", hely: [46.88182, 17.94459], cim: "Gyógyszertár, Zamárdi, Kossuth Lajos utca 9." }
    ],
    /* amiből sok van, vagy gyakran változik: a Google Térkép friss találatai */
    keresok: [
      ["Élelmiszerbolt", "élelmiszerbolt Zamárdi"], ["Pékség", "pékség Zamárdi"], ["Bankautomata", "bankautomata Zamárdi"],
      ["Játszótér", "játszótér Zamárdi"], ["Benzinkút", "benzinkút Zamárdi"], ["Taxi", "taxi Zamárdi"], ["Autótöltő", "elektromos autó töltő Zamárdi"]
    ]
  },

  /* ---------- SEGÍTSÉG ---------- */
  segitseg: {
    szamok: [
      { szam: "112", hivo: "112", nev: "Mentő, tűzoltó, rendőr" },
      { szam: "1817", hivo: "1817", nev: "Vízi segélyhívó, 0–24" },
      { szam: "1830", hivo: "1830", nev: "Orvosi ügyelet" }
    ],
    /* targy: ide fordul a szoba · lepesek: rövid sorok · hivj: a végén a házigazda hívógombja */
    bajok: [
      { id: "viz", nev: "Folyik a víz", ikon: "ikon/vizcsap", targy: "vizelzaro", surgos: true, lepesek: ["Nyisd ki a mosogató alatti szekrényt", "A szemetes mögött két csap van: bármelyiket zárd el", "Vízben álló géphez, konnektorhoz ne nyúlj", "Hívj minket"], szavak: "csőtörés beázás ázik elzáró főcsap" },
      { id: "tuz", nev: "Tűz, füst", ikon: "rajz/extinguisher", targy: "extinguisher", surgos: true, lepesek: ["Mindenki menjen ki", "Hívd a 112-t", "Kis tűzhöz porral oltó a konyhaszekrény tetején"], hivo: ["112", "112"], szavak: "ég láng füstjelző" },
      { id: "aram", nev: "Nincs áram", ikon: "ikon/lampas", targy: "biztositek", lepesek: ["Nézd meg a zöld ajtós biztosítéktáblát", "Kapcsold vissza, amelyik lekapcsolt", "Újra leold? Ne próbáld tovább, hívj minket"], szavak: "villany biztosíték sötét konnektor" },
      { id: "melegviz", nev: "Nincs meleg víz", ikon: "rajz/waterheater", targy: "boiler", lepesek: ["Várj kb. 1 órát: a bojler újra felfűt", "Utána sincs? Hívj minket"], szavak: "hideg víz bojler zuhany" },
      { id: "klima", nev: "Nem hűt a klíma", ikon: "rajz/acremote", targy: "ac", lepesek: ["Hópehely látszik a távirányítón?", "Legyen alacsonyabb a beállított hőfok, mint a szobáé", "Csukd be az ablakokat", "Pár perc múlva sem jó? Hívj minket"], szavak: "légkondi meleg van" },
      { id: "tv", nev: "Nincs kép a tévén", ikon: "rajz/tvremote", targy: "tv", lepesek: ["SOURCE vagy INPUT gomb, majd TV / DTV", "Kapcsold ki, majd be a tévé saját gombjával", "Még mindig nincs? Hívj minket"], szavak: "televízió jel csatorna" },
      { id: "wifi", nev: "Nem megy a Wi-Fi", ikon: "ikon/wifi", lepesek: ["Kapcsold ki, majd be a Wi-Fit a telefonodon", "Olvasd be újra a QR-kódot", "Még mindig nem? Hívj minket"], wifi: true, szavak: "internet net jelszó" },
      { id: "seb", nev: "Kisebb sérülés", ikon: "rajz/firstaid", targy: "firstaid", lepesek: ["Elsősegélycsomag a konyhaszekrény tetején", "Orvosi ügyelet: 1830", "Súlyos baj: 112"], hivo: ["1830", "1830"], szavak: "vérzik vágás ragtapasz orvos beteg láz" }
    ]
  },

  /* ---------- TÁVOZÁS – kipipálható lista ---------- */
  indulas: [
    { jel: "hob", nev: "Főzőlap kikapcsolva" },
    { jel: "ac", nev: "Klíma, fűtés kikapcsolva" },
    { jel: "fridgefreezer", nev: "Hűtő kiürítve" },
    { jel: "wardrobe", nev: "Szekrény, fiókok üresek" },
    { jel: "charger", nev: "Telefontöltő eltéve" },
    { jel: "bin", nev: "Szemét a kukában, az udvaron" },
    { jel: "shower", nev: "Csapok elzárva, villany le" },
    { jel: "shutter", nev: "Ablak, ajtó csukva" },
    { jel: "kulcs", nev: "Kulcs leadva" }
  ],

  /* ---------- A HÁZ NÉVADÓJA ---------- */
  nevado: { cim: "Zephyr – a nyugati szél", szoveg: "Zephürosz a görög mitológiában az enyhe nyugati szél istene, a tavasz hírnöke. A vitorlázók ma is zefírnek hívják a lágy, kellemes szelet." }
};
