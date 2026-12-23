/* ======================================================================================================
   ZEPHYR APARTMANHÁZ – FELSZERELÉSI JEGYZÉK: AZ ADATOK
   Ez az egyetlen fájl, amelyet a jegyzék tartalmának módosításához szerkeszteni kell.
   (A kinézet és a működés: index.html · a rajzok és a hangok: rajzok.js · a fotók: img/)

   HOGYAN MÓDOSÍTSD
   – Szöveg vagy darabszám: írd át az idézőjelek közötti részt. Az idézőjelek és a sor végi vessző maradjon a helyén.
     Szövegen belül magyar idézőjelet használj: „így”.
   – Tétel kivétele mindenhonnan: a HELYISÉGEK résznél töröld a tétel jelét a „tetelek” sorból.
   – Tétel kivétele egyetlen apartmanból: az APARTMANOK résznél írd be a jelét a „nincs” sorba.
   – Tétel hozzáadása egyetlen apartmanhoz: az APARTMANOK résznél a „plusz” sorba, a helyiség neve alá.
   – Új tétel: a TÉTELEK résznél másolj le egy meglévőt új jellel, és a jelét írd be a megfelelő helyiséghez.
     Rajz nélkül is működik (ilyenkor egy horgony jelenik meg mellette).
   – Új fotó: tedd az img mappába <fotónév>-<apartman>.jpg néven, és a tételnél a „fotok” sorba írd be az apartmant.
   – A fordítások kulcsa maga a magyar szöveg (../nyelv/xx.json): ha egy magyar szöveg megváltozik, a fordítását is pótolni kell,
     addig idegen nyelven is magyarul látszik.
   PÓTÁGY SEHOL NEM SZEREPELHET.
   ====================================================================================================== */
window.FELSZERELES = {

  /* ---------- ELÉRHETŐSÉG (a „Wi-Fi és elérhetőség” lapon) ---------- */
  kapcsolat: {
    nev: "Zephyr Apartmanház",
    cim: "8621 Zamárdi, Gáspár András utca 58.",
    telefon: "+36 20 536 3120",
    hivo: "+36205363120",
    email: "info@balatoni-udules.hu",
    web: "balatoni-udules.hu",
    facebook: "facebook.com/zephyrapartman",
    instagram: "instagram.com/zephyrapartmanhaz",
    hazigazda: "Kucsera Balázs"
  },

  /* ---------- APARTMANOK ---------- */
  apartmanok: {
    korvett: {
      szam: 1, nev: "Korvett",
      helyisegek: ["konyha", "eszkoz", "furdo", "halo", "nappali", "terasz"],
      nincs: [],   /* ami ebben az apartmanban nincs */
      plusz: { },   /* ami csak itt van az adott helyiségben */
      wifi: { halozat: "Zephyr-Korvett", jelszo: "" },   /* amíg a jelszó üres, a Wi-Fi kártya nem jelenik meg */
      hajo: { cim: "A korvett – fürge őrhajó", szoveg: "A korvett kis, gyors hadihajó: a fregattnál kisebb, őrjáratra és kíséretre épült. A vitorlás korszakban egyetlen ágyúfedélzete volt." },
      seta: { konyha: "korvett-konyha", eszkoz: "korvett-konyha", furdo: "korvett-furdo", halo: "korvett-halo", nappali: "korvett-nappali", terasz: "korvett-terasz" }   /* a „Megmutatom a sétában” gomb ide visz */
    },
    dingi: {
      szam: 2, nev: "Dingi",
      helyisegek: ["konyha", "eszkoz", "nappali", "furdo"],
      nincs: ["washer", "pods"],   /* ami ebben az apartmanban nincs */
      plusz: { },   /* ami csak itt van az adott helyiségben */
      wifi: { halozat: "Zephyr-Dingi", jelszo: "" },   /* amíg a jelszó üres, a Wi-Fi kártya nem jelenik meg */
      hajo: { cim: "A dingi – a kishajók kishajója", szoveg: "A dingi kicsi, nyitott csónak vagy kisvitorlás. A nagy hajók kísérőcsónakja, és a legtöbb vitorlázó ilyenben tanulja meg a szelet olvasni." },
      seta: { konyha: "dingi-konyha", eszkoz: "dingi-konyha", furdo: "dingi-furdo" }   /* a „Megmutatom a sétában” gomb ide visz */
    },
    fregatt: {
      szam: 3, nev: "Fregatt",
      helyisegek: ["konyha", "eszkoz", "furdo", "halo", "nappali", "terasz"],
      nincs: [],   /* ami ebben az apartmanban nincs */
      plusz: { },   /* ami csak itt van az adott helyiségben */
      wifi: { halozat: "Zephyr-Fregatt", jelszo: "" },   /* amíg a jelszó üres, a Wi-Fi kártya nem jelenik meg */
      hajo: { cim: "A fregatt – háromárbócos gyorsjáró", szoveg: "A fregatt a vitorlás hadiflották gyors, háromárbócos hajója volt: felderített, üzenetet vitt és konvojt kísért." },
      seta: { konyha: "fregatt-konyha", eszkoz: "fregatt-konyha", furdo: "fregatt-furdo", halo: "fregatt-halo-ajto", nappali: "fregatt-nappali" }   /* a „Megmutatom a sétában” gomb ide visz */
    },
    kaloz: {
      szam: 4, nev: "Kalóz",
      helyisegek: ["konyha", "eszkoz", "nappali", "furdo", "terasz"],
      nincs: ["washer", "pods"],   /* ami ebben az apartmanban nincs */
      plusz: { nappali: ["charger"] },   /* ami csak itt van az adott helyiségben */
      wifi: { halozat: "Zephyr-Kaloz", jelszo: "" },   /* amíg a jelszó üres, a Wi-Fi kártya nem jelenik meg */
      hajo: { cim: "A Kalóz – balatoni klasszikus", szoveg: "A Kalóz magyar tervezésű, kétszemélyes jolle – a Balaton egyik legkedveltebb túra- és versenyhajó-osztálya." },
      seta: { konyha: "kaloz-konyha", eszkoz: "kaloz-konyha", furdo: "kaloz-furdo" }   /* a „Megmutatom a sétában” gomb ide visz */
    },
    schooner: {
      szam: 5, nev: "Schooner",
      helyisegek: ["konyha", "eszkoz", "furdo", "halo", "nappali", "terasz"],
      nincs: [],   /* ami ebben az apartmanban nincs */
      plusz: { },   /* ami csak itt van az adott helyiségben */
      wifi: { halozat: "Zephyr-Schooner", jelszo: "" },   /* amíg a jelszó üres, a Wi-Fi kártya nem jelenik meg */
      hajo: { cim: "A schooner – a szkúner", szoveg: "A schooner (magyarul szkúner) legalább kétárbócos vitorlás hosszvitorlákkal; kis legénységgel is gyors, ezért szerették a kereskedők és a halászok." },
      seta: { konyha: "schooner-konyha", eszkoz: "schooner-konyha", furdo: "schooner-furdo", halo: "schooner-haloajto", nappali: "schooner-nappali", terasz: "schooner-terasz2" }   /* a „Megmutatom a sétában” gomb ide visz */
    },
    kadett: {
      szam: 6, nev: "Kadett",
      helyisegek: ["konyha", "eszkoz", "furdo", "halo", "nappali", "terasz"],
      nincs: [],   /* ami ebben az apartmanban nincs */
      plusz: { },   /* ami csak itt van az adott helyiségben */
      fotok: "schooner",   /* belül a Schoonerrel egyezik: annak a fotóit és eszközadatait mutatja */
      wifi: { halozat: "Zephyr-Kadett", jelszo: "" },   /* amíg a jelszó üres, a Wi-Fi kártya nem jelenik meg */
      hajo: { cim: "A Kadett – az ifjú versenyzők hajója", szoveg: "A Kadett kétszemélyes ifjúsági versenydingi: ebben tanulnak meg a fiatalok csapatban versenyezni." },
      seta: { }   /* a „Megmutatom a sétában” gomb ide visz */
    }
  },
  haz: { cim: "Zephyr – a nyugati szél", szoveg: "Zephürosz a görög mitológiában az enyhe nyugati szél istene, a tavasz hírnöke. A vitorlázók ma is zefírnek hívják a lágy, kellemes szelet." },

  /* ---------- HELYISÉGEK – melyikben milyen tételek vannak (a tételek jele, a megjelenés sorrendjében) ---------- */
  helyisegek: {
    konyha: {
      nev: "Konyha", alcim: "Edények és evőeszközök", szin: "#d84315",
      tetelek: ["cutlery", "smallcut", "plates", "glasses", "pot", "pan", "crepe", "colander", "grater", "opener", "corkscrew", "canopener", "scissors", "kidset"]
    },
    eszkoz: {
      nev: "Konyhai eszközök", alcim: "Gépek, kellékek, alapanyagok", szin: "#ef6c00",
      tetelek: ["microwave", "coffee", "kettle", "toaster", "hob", "fridgefreezer", "washer", "pods", "dishsoap", "sponge", "cloth", "papertowel", "breadbasket", "bin", "binbag", "coffeebean", "tea", "sugar", "sweet", "salt", "saltpepper", "napkin", "toothpick", "extinguisher", "firstaid"]
    },
    furdo: {
      nev: "Fürdőszoba", alcim: "Tisztálkodás", szin: "#1565c0",
      tetelek: ["towel", "toothbrush", "comb", "hairdryer", "shower", "towelrad", "boiler", "toiletpaper", "bathmat", "handsoap", "amenity", "freshener"]
    },
    halo: {
      nev: "Hálószoba", alcim: "Kényelem éjjel", szin: "#6a1b9a",
      tetelek: ["charger", "nightlamp", "phoneholder", "towel", "balatonmap"]
    },
    nappali: {
      nev: "Nappali", alcim: "Szórakozás és klíma", szin: "#2e7d32",
      tetelek: ["tv", "tvremote", "ac", "acremote", "heater", "dining", "armchair", "wardrobe", "floorlamp", "zapper", "shutter", "mosquito", "bedding", "cushions", "walldecor", "sailphoto"]
    },
    terasz: {
      nev: "Terasz", alcim: "Szabadban", szin: "#00796b",
      tetelek: ["terraceset", "ashtray", "standash", "rack"]
    }
  },

  /* ---------- A HÁZBAN, KÖZÖSEN használható eszközök ---------- */
  kozos: [
    { nev: "Mentőmellény", leiras: "Ki van készítve – bárki elviheti, díj nélkül." },
    { nev: "Etetőszék", db: "2 db", leiras: "Egy a földszinten, egy az emeleten." },
    { nev: "Babafürdető", leiras: "Kis méretű, felfújható." },
    { nev: "Pelenkázó" },
    { nev: "Kerti hűtőszekrény", leiras: "A szabadtéri sütőhelynél, közös használatra." },
    { nev: "Kerti vízmelegítő", leiras: "A kerti konyhánál, meleg vizet ad a mosogatáshoz." }
  ],

  /* ---------- KÜLÖN KÉRÉSRE ---------- */
  keresre: [
    { nev: "Babaágy" },
    { nev: "Gyermekágynemű" },
    { nev: "Kézi mixer" },
    { nev: "Vasaló és kinyitható vasalódeszka" }
  ],

  /* ---------- TÉTELEK ----------
     nev, db (darabszám vagy üres), leiras, tudtad (érdekesség, elhagyható),
     eszkoz (elhagyható): a valódi készülék – tipus, marka, adatok, lepesek (használat), fontos (figyelmeztetés), utmutato (PDF címe), hol,
       foto = a kép neve; fotok = mely apartmanokból van kép; csak = csak ezekben az apartmanokban ez a típus van;
       elteres = ahol más a készülék, ott mi a különbség */
  tetelek: {
    cutlery: {
      nev: "Kanál, kés, villa", db: "6-6 db",
      leiras: "Evőeszközkészlet: 6 kanál, 6 kés és 6 villa."
    },
    smallcut: {
      nev: "Kiskanál és kisvilla", db: "",
      leiras: "Kávéhoz, teához és desszerthez."
    },
    plates: {
      nev: "Tányérok", db: "6-6-6 db",
      leiras: "6 lapostányér, 6 mélytányér és 6 kistányér."
    },
    glasses: {
      nev: "Poharak, bögrék", db: "5 + 5 + 5 + 4 db",
      leiras: "5 vizespohár, 5 pezsgőspohár, 5 üvegbögre és 4 kávésbögre."
    },
    pot: {
      nev: "Főzőlábos", db: "",
      leiras: "Fedeles lábas leveshez, főzelékhez és tésztafőzéshez."
    },
    pan: {
      nev: "Serpenyő", db: "",
      leiras: "Tapadásmentes serpenyő tükörtojáshoz, rántottához és pirításhoz."
    },
    crepe: {
      nev: "Palacsintasütő", db: "",
      leiras: "Lapos palacsintasütő – könnyen megfordíthatod benne a palacsintát."
    },
    colander: {
      nev: "Tésztaszűrő", db: "",
      leiras: "A szűrővel lecsöpögtetheted a kifőtt tésztát."
    },
    grater: {
      nev: "Sajtreszelő", db: "",
      leiras: "Négyoldalú reszelő sajthoz és zöldségekhez."
    },
    opener: {
      nev: "Sörnyitó", db: "",
      leiras: "Egy mozdulattal lepattintja a kupakot a sörösüvegről."
    },
    corkscrew: {
      nev: "Dugóhúzó", db: "",
      leiras: "Szárnyas dugóhúzó: csavard a dugóba, majd nyomd le a szárnyakat – így könnyen kihúzhatod a dugót."
    },
    canopener: {
      nev: "Konzervnyitó", db: "",
      leiras: "A konzervnyitóval a doboz pereme mentén haladva nyithatod fel a fedelet."
    },
    scissors: {
      nev: "Olló", db: "",
      leiras: "Konyhai olló – csomagolás, fűszernövények vagy pizza vágásához."
    },
    kidset: {
      nev: "Gyermek étkészlet", db: "",
      leiras: "Színes, törhetetlen tányérok, poharak és evőeszközök a legkisebbeknek."
    },
    microwave: {
      nev: "Mikrohullámú sütő", db: "",
      leiras: "Néhány perc alatt felmelegítheted az ételt; a készülék a végén csilingel.",
      eszkoz: {
        tipus: "Gorenje mikrohullámú sütő",
        marka: "kéttekerős, mechanikus kezelés · forgótányér",
        hol: "Konyha – a pulton (a Schoonerben a felső polcon)",
        foto: "mikro", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["2 tekerőgomb", "forgótányér", "a végén csenget"],
        lepesek: [
          ["Tedd be az ételt", "Mikróba való tányéron vagy edényben, a forgótányér közepére."],
          ["Csukd be az ajtót", "Nyitott ajtóval nem indul el."],
          ["Állítsd be az erősséget", "A felső gombbal: melegítéshez közepes vagy magas fokozat, kiolvasztáshoz a hópehely jel."],
          ["Tekerd fel az időt", "Az alsó gombbal. Amint eltekered, a sütő elindul – 1–2 perc elég egy tányér ételhez."],
          ["Csengetés jelzi, ha kész", "Ha előbb kivennéd, tekerd az időt nullára, csak utána nyisd ki."]
        ],
        fontos: [
          "Fémet, alufóliát, fémszélű tányért ne tegyél bele.",
          "Üresen ne indítsd el. Zárt edényt, héjas tojást ne melegíts benne."
        ]
      }
    },
    coffee: {
      nev: "Kávéfőző", db: "",
      leiras: "Eszpresszó kávéfőző őrölt kávéhoz – 2–6 adag friss, erős kávé pár perc alatt.",
      tudtad: "Az „eszpresszó” olasz szó, azt jelenti: kipréselt – a forró vizet a gőz nyomása hajtja át az őrölt kávén.",
      eszkoz: {
        tipus: "Szarvasi SZV-612/3 Mini Espresso",
        marka: "Szarvasi · magyar gyártmány",
        hol: "Konyha – a pulton, a mikró mellett",
        foto: "kavefozo", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["800 W", "3 bar nyomás", "2–6 adag", "őrölt kávéhoz", "víz: legfeljebb 4 dl"],
        lepesek: [
          ["Csavard le a zárócsavart", "A gép tetején lévő nagy, kerek kupak. Csak hideg gépnél nyisd ki!"],
          ["Töltsd be a vizet", "Az üvegkiöntővel mérd ki: a jelölés mutatja, mennyi kell 2, illetve 6 adaghoz. Legfeljebb 4 dl fér bele."],
          ["Csavard vissza szorosan", "A zárócsavarnak jól kell zárnia, különben a gőz elszökik."],
          ["Vedd le a szűrőtartót", "Alul, a nyelénél fogva. Tedd bele a kis szűrőt (2 adag) vagy a nagyot (6 adag)."],
          ["Töltsd meg kávéval", "Lazán, ne nyomkodd le. A szűrő pereméről töröld le a kávét."],
          ["Tedd vissza a szűrőtartót", "Illeszd a helyére, és a nyelével húzd meg."],
          ["Tedd alá az üvegkiöntőt", "Fedéllel együtt, pontosan a szűrőtartó alá."],
          ["Kapcsold be a piros gombbal", "A gomb világít. Pár perc múlva lefolyik a kávé – ha már nem csöpög, kapcsold ki."]
        ],
        fontos: [
          "A gép nyomás alatt működik: főzés közben, és amíg forró, TILOS lecsavarni a zárócsavart vagy levenni a szűrőtartót. Újabb főzés előtt várd meg, míg teljesen kihűl.",
          "Víz nélkül ne kapcsold be, és főzés közben ne hagyd magára.",
          "Az üvegkiöntőt ne tedd mikróba. Gyerek ne használja."
        ],
        utmutato: "http://szarvasi.hu/wp-content/uploads/2023/06/SZV_612-3_620_623_624_-_06-07-21-1.pdf"
      }
    },
    kettle: {
      nev: "Vízforraló", db: "",
      leiras: "A vízforralóval néhány perc alatt kész a forró víz teához vagy kávéhoz.",
      tudtad: "A tengerészek a sebességet ma is csomóban mérik: 1 csomó = 1 tengeri mérföld (1852 méter) óránként.",
      eszkoz: {
        tipus: "Elektromos vízforraló",
        marka: "fehér, vezeték nélküli kanna külön talppal",
        hol: "Konyha – a pulton",
        foto: "vizforralo", fotok: ["korvett", "dingi", "fregatt", "kaloz"],
        csak: ["korvett", "dingi", "fregatt", "kaloz"],
        adatok: ["automatikus kikapcsolás", "levehető kanna"],
        lepesek: [
          ["Töltsd meg vízzel", "A kanna oldalán lévő jelzés (min–max) között."],
          ["Tedd a talpára", "A kanna csak a talpon melegít."],
          ["Kapcsold be", "A fogantyúnál lévő kapcsolóval; a jelzőfény világít."],
          ["Magától kikapcsol", "Amikor felforrt a víz, kattanással leáll. Pár perc az egész."]
        ],
        fontos: [
          "Víz nélkül ne kapcsold be.",
          "Forrás közben ne nyisd fel a fedelét – forró gőz jön ki."
        ]
      }
    },
    toaster: {
      nev: "Kenyérpirító", db: "",
      leiras: "Ropogós pirítós reggelire – pirítás után kiugrik.",
      eszkoz: {
        tipus: "Esperanza kenyérpirító",
        marka: "kétszeletes, fehér",
        hol: "Konyha – a pulton",
        foto: "pirito", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["2 szelet", "állítható pirítás", "magától kiugrik"],
        lepesek: [
          ["Tedd be a szeleteket", "Egy vagy két szelet kenyér a két nyílásba."],
          ["Állítsd be a fokozatot", "Az oldalsó tekerővel: kisebb szám világosabb, nagyobb szám barnább pirítós."],
          ["Nyomd le a kart", "Ütközésig – ekkor kezd pirítani."],
          ["Magától kiugrik", "Ha előbb megállítanád, húzd fel a kart, vagy nyomd meg a megszakító gombot."]
        ],
        fontos: [
          "Ha beszorul a kenyér, előbb húzd ki a konnektorból – késsel, villával soha ne nyúlj bele.",
          "Ne tedd szekrény vagy függöny alá, használat közben forró a teteje."
        ]
      }
    },
    hob: {
      nev: "Főzőlap", db: "",
      leiras: "Kétlapos elektromos főzőlap a pultba építve – fokozatkapcsolóval.",
      eszkoz: {
        tipus: "Evido kétlapos elektromos főzőlap",
        marka: "beépített, rozsdamentes · két öntöttvas főzőlap",
        hol: "Konyha – a pultba építve",
        foto: "fozolap", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["2 főzőlap", "fokozatkapcsolók", "jelzőlámpa"],
        lepesek: [
          ["Tedd fel az edényt", "Lapos aljú lábas vagy serpenyő – nagyjából akkora, mint a főzőlap."],
          ["Kapcsold be a gombbal", "Minden laphoz saját tekerőgomb tartozik; a nagyobb szám erősebb fokozat. Bekapcsolva világít a jelzőlámpa."],
          ["Adj neki időt", "Az öntöttvas lap lassabban melegszik fel, mint a gáz – forraláshoz indíts a legerősebb fokozaton, aztán vedd vissza."],
          ["Kapcsold ki pár perccel előbb", "A lap sokáig meleg marad, a maradék hővel még elkészül az étel. A gombot tekerd 0-ra."]
        ],
        fontos: [
          "Kikapcsolás után is sokáig forró – ne érj hozzá, és ne tegyél rá semmit.",
          "Ne hagyd bekapcsolva felügyelet nélkül; távozás előtt nézd meg, hogy mindkét gomb 0-n áll."
        ]
      }
    },
    fridgefreezer: {
      nev: "Fagyasztós hűtőszekrény", db: "",
      leiras: "Hűtőszekrény fagyasztórekesszel – érkezéskor már hideg.",
      eszkoz: {
        tipus: "Candy pult alá épített hűtőszekrény",
        marka: "fehér, a konyhapult alatt",
        hol: "Konyha – a pult alatt",
        foto: "huto", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["hőfokszabályzó belül", "fagyasztórekesz"],
        lepesek: [
          ["Érkezéskor már be van kapcsolva", "Nem kell semmit állítanod – csak pakolj be."],
          ["Hőfok állítása", "Belül, a világításnál lévő tekerővel: a nagyobb szám hidegebb. A középső állás általában megfelelő."],
          ["Forrón ne tegyél be semmit", "Várd meg, míg az étel kihűl, és ne hagyd sokáig nyitva az ajtót."],
          ["Távozáskor", "Vidd el vagy dobd ki, ami a tiéd; a hűtőt ne kapcsold ki és ne húzd ki."]
        ],
        fontos: [
          "Üvegpalackot ne tegyél a fagyasztóba – megrepedhet."
        ],
        elteres: {
          schooner: {
            tipus: "Beko kombinált hűtőszekrény",
            marka: "fehér, szabadon álló · felül fagyasztó",
            hol: "Konyha – a bejárat mellett, a fal mellett áll",
            adatok: ["külön fagyasztó felül", "hőfokszabályzó belül"]
          }
        }
      }
    },
    washer: {
      nev: "Mosógép", db: "",
      leiras: "Beépített, elöltöltős mosógép. Mosókapszulával is használhatod.",
      eszkoz: {
        tipus: "Beko elöltöltős mosógép",
        marka: "a konyhapult alá építve",
        hol: "Konyha – a pult alatt, a hűtő mellett",
        foto: "mosogep", fotok: ["korvett", "fregatt", "schooner"],
        csak: ["korvett", "fregatt", "schooner"],
        adatok: ["elöltöltős", "programválasztó tekerő"],
        lepesek: [
          ["Tedd be a ruhát", "Ne tömd tele: maradjon egy tenyérnyi hely a dob tetején. Csukd be az ajtót kattanásig."],
          ["Mosószer", "Mosókapszulát a dobba, a ruhák közé; folyékony vagy por mosószert a mosószeres fiókba."],
          ["Válassz programot", "A tekerővel: hétköznapi ruhához a pamut vagy a vegyes program, 30–40 °C."],
          ["Indítsd el", "A Start gombbal. A végén az ajtózár 1–2 perc múlva enged ki."]
        ],
        fontos: [
          "Menet közben ne feszegesd az ajtót – zárva van, amíg víz van a dobban.",
          "Mosás után hagyd résnyire nyitva az ajtót, hogy kiszáradjon."
        ],
        elteres: {
          schooner: {
            hol: "Konyha – a pult alatt, az ablak felőli oldalon"
          },
          korvett: {
            tipus: "Candy Aquamatic mosógép",
            marka: "kompakt, elöltöltős · a konyhapult alá építve",
            hol: "Konyha – a pult jobb végén, a mikró alatt",
            adatok: ["kompakt méret", "legfeljebb 4 kg ruha", "elöltöltős", "programválasztó tekerő"]
          }
        }
      }
    },
    pods: {
      nev: "Mosókapszula", db: "",
      leiras: "Egy kapszula = egy mosás. Közvetlenül a dobba tedd."
    },
    dishsoap: {
      nev: "Mosogatószer", db: "",
      leiras: "Kíméletes mosogatószer a mosogatáshoz."
    },
    sponge: {
      nev: "Mosogatószivacs", db: "",
      leiras: "A szivacs puha és dörzsölős oldalával az edényeket is megtisztíthatod."
    },
    cloth: {
      nev: "Törölgetőrongy", db: "",
      leiras: "Konyharuhával szárazra törölheted a tiszta edényeket."
    },
    papertowel: {
      nev: "Papírtörlő", db: "",
      leiras: "Konyhai papírtörlő a kiömlött folyadékok feltörléséhez."
    },
    breadbasket: {
      nev: "Kenyérkosár", db: "",
      leiras: "Fonott kosár kenyér és péksütemény kínálásához."
    },
    bin: {
      nev: "Szemetes", db: "",
      leiras: "Pedálos szemetes – kérjük, szelektíven gyűjtsd a hulladékot. Köszönjük!"
    },
    binbag: {
      nev: "Szemeteszsák", db: "",
      leiras: "Tartalék szemeteszsákot a szekrényben találsz."
    },
    coffeebean: {
      nev: "Kávé", db: "",
      leiras: "Őrölt kávé a kávéfőzőhöz – jó reggelt!"
    },
    tea: {
      nev: "Tea", db: "",
      leiras: "Filteres teák – a vízforralóval gyorsan elkészítheted őket."
    },
    sugar: {
      nev: "Cukor", db: "",
      leiras: "Kristálycukor kávéhoz, teához és sütéshez."
    },
    sweet: {
      nev: "Édesítőszer", db: "",
      leiras: "Kalóriamentes édesítő tabletta."
    },
    salt: {
      nev: "Só", db: "",
      leiras: "Konyhasó a főzéshez."
    },
    saltpepper: {
      nev: "Só- és borsszóró", db: "",
      leiras: "Só- és borsszóró az asztalra."
    },
    napkin: {
      nev: "Szalvéta", db: "",
      leiras: "Papírszalvéta az étkezésekhez."
    },
    toothpick: {
      nev: "Fogvájó", db: "",
      leiras: "Fogvájó tartóban – falatkákhoz is használhatod."
    },
    extinguisher: {
      nev: "Porral oltó", db: "",
      leiras: "A tűzoltó készüléket a konyhaszekrény tetején találod."
    },
    firstaid: {
      nev: "Elsősegélycsomag", db: "",
      leiras: "Sebtapaszt, kötszert és fertőtlenítőt a konyhaszekrény tetején találsz."
    },
    towel: {
      nev: "Törölköző", db: "személyenként",
      leiras: "Puha frottír törölköző a házban, fürdés után. A strandra hozz sajátot!",
      tudtad: "A vitorlázók szerint a törölköző a hajó legfontosabb felszerelése – közvetlenül a mentőmellény után."
    },
    toothbrush: {
      nev: "Fogkefe", db: "",
      leiras: "Bekészített fogkefe – frissen bontható csomagolásban."
    },
    comb: {
      nev: "Fésű", db: "",
      leiras: "Fésű a hajad igazításához."
    },
    hairdryer: {
      nev: "Hajszárító", db: "",
      leiras: "Hajszárító két fokozattal és hideg levegő funkcióval."
    },
    shower: {
      nev: "Zuhany", db: "",
      leiras: "Zuhanyzó esőztető fejjel és kézi zuhannyal.",
      tudtad: "Egy átlagos zuhanyzás 40–60 liter vizet használ – a bojler 50 literes, ezért érdemes nem túl sokáig folyatni a meleg vizet.",
      eszkoz: {
        tipus: "Zuhany esőztető fejjel",
        marka: "felső esőztető + kézi zuhany, egykaros csappal",
        hol: "Fürdőszoba",
        foto: "zuhany", fotok: ["korvett", "dingi", "schooner"],
        adatok: ["esőztető fej", "kézi zuhany", "egykaros csap"],
        lepesek: [
          ["Nyisd meg a csapot", "A kart emeld fel; balra melegebb, jobbra hidegebb a víz."],
          ["Válts a két fej között", "A csaptelepen lévő váltógombot húzd vagy fordítsd el: felső esőztető vagy kézi zuhany."],
          ["Várj pár másodpercet", "Amíg a meleg víz a bojlerből odaér."],
          ["Zuhanyzás után", "Zárd el a csapot, és hagyd nyitva a kabin ajtaját vagy a függönyt, hogy kiszáradjon."]
        ],
        fontos: [
          "A zuhanytálca vizesen csúszik – óvatosan lépj ki.",
          "Zuhanyzás közben húzd be a kabinajtót vagy a függönyt, hogy ne ázzon el a padló."
        ]
      }
    },
    towelrad: {
      nev: "Törölközőszárító radiátor", db: "",
      leiras: "Elektromos, íves törölközőszárító – a vizes törölköző pár óra alatt megszárad rajta.",
      eszkoz: {
        tipus: "Elektromos törölközőszárító radiátor",
        marka: "fehér, íves csőradiátor · fűtőpatronnal",
        hol: "Fürdőszoba – a falon",
        foto: "torolkozoszarito", fotok: ["korvett", "dingi"],
        adatok: ["elektromos", "íves kivitel", "kapcsoló alul"],
        lepesek: [
          ["Terítsd rá a törölközőt", "Egy rétegben, a csövekre akasztva."],
          ["Kapcsold be", "A radiátor alján lévő fűtőpatron kapcsolójával."],
          ["Ha megszáradt, kapcsold ki", "Ne hagyd egész nap bekapcsolva."]
        ],
        fontos: [
          "Bekapcsolva forró – különösen gyerekekre figyelj.",
          "Műszálas ruhát, strandjátékot ne tegyél rá."
        ]
      }
    },
    boiler: {
      nev: "Meleg víz – villanybojler", db: "",
      leiras: "50 literes villanybojler adja a meleg vizet – magától fűt, nem kell kapcsolnod.",
      eszkoz: {
        tipus: "Ariston villanybojler",
        marka: "50 literes · érintőgombos kijelzővel (40–80 °C, ECO) · apartmanonként saját bojler",
        hol: "Fürdőszoba – a falon, a WC fölött",
        foto: "bojler", fotok: ["korvett", "dingi", "schooner"],
        adatok: ["50 liter", "elektromos", "önműködő"],
        lepesek: [
          ["Nincs vele teendőd", "A bojler folyamatosan melegen tartja a vizet, érkezéskor már meleg."],
          ["50 liter egyszerre", "Két-három zuhanyzásra elég. Ha többen fürödtök egymás után, a végére langyosabb lehet."],
          ["Ha elfogyott a meleg víz", "Várj nagyjából egy órát, a bojler magától újra felfűt."]
        ],
        fontos: [
          "A bojler csapjait, szelepeit és kapcsolóját ne állítsd el. Ha tartósan nincs meleg víz, szólj nekünk."
        ]
      }
    },
    toiletpaper: {
      nev: "WC-papír", db: "",
      leiras: "WC-papírt és tartalék tekercset is találsz."
    },
    bathmat: {
      nev: "Zuhanykilépő", db: "",
      leiras: "Csúszásgátló kilépő a zuhany elé."
    },
    handsoap: {
      nev: "Kézmosó folyadék", db: "",
      leiras: "Folyékony szappan a mosdónál, pumpás adagolóban."
    },
    amenity: {
      nev: "Fürdőszobai bekészítés", db: "",
      leiras: "Kis kiszerelésű sampon, tusfürdő, szappan és testápoló."
    },
    freshener: {
      nev: "Illatosító", db: "",
      leiras: "Légfrissítő a kellemes illatért."
    },
    charger: {
      nev: "Univerzális töltő", db: "",
      leiras: "USB-csatlakozós eszközöket tölthetsz vele, például telefont, tabletet vagy fejhallgatót."
    },
    nightlamp: {
      nev: "Érintős éjjeli lámpa", db: "",
      leiras: "Érintsd meg a lámpát a bekapcsoláshoz. Újabb érintéssel növelheted a fényerőt, a következővel pedig kikapcsolhatod."
    },
    phoneholder: {
      nev: "Mobiltartó", db: "",
      leiras: "Az ágy melletti csatlakozónál kényelmesen töltheted a telefonodat."
    },
    balatonmap: {
      nev: "Balaton-térkép", db: "",
      leiras: "Bekeretezett, nagy méretű Balaton-térkép a falon – tervezd meg rajta a kirándulást.",
      tudtad: "A Balaton Közép-Európa legnagyobb tava: mintegy 77 km hosszú, átlagos mélysége viszont alig több mint 3 méter.",
      eszkoz: {
        tipus: "Bekeretezett Balaton-térkép",
        marka: "domborzati térkép az egész tóról",
        hol: "A hálószoba falán",
        foto: "terkep", fotok: ["korvett", "schooner"],
        csak: ["korvett", "schooner"],
        adatok: ["az egész Balaton", "települések, utak", "Zamárdi a déli parton"],
        lepesek: [
          ["Keresd meg Zamárdit", "A déli parton, Siófoktól nyugatra, a tihanyi félszigettel szemben."],
          ["Tervezz kirándulást", "Szántódról komp visz át Tihanyba – a térképen a tó legkeskenyebb pontja."]
        ],
        fontos: [
          "A kép üveg alatt van – ne akassz rá semmit, és ne támaszkodj neki."
        ]
      }
    },
    tv: {
      nev: "Televízió", db: "",
      leiras: "Falra szerelt lapos tévé – az ágyból és az asztaltól is jól látszik.",
      tudtad: "A hajókon a bal oldal neve „port” (piros lámpa), a jobb oldalé „starboard” (zöld lámpa) – a távirányító piros gombját így könnyű megjegyezni.",
      eszkoz: {
        tipus: "Falra szerelt LED televízió",
        marka: "dönthető fali tartón",
        hol: "A nappali falán, a kis polc fölött",
        foto: "tv", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["LED kijelző", "fali tartón", "távirányítós"],
        lepesek: [
          ["Kapcsold be", "A távirányító piros gombjával. A tévé alján kis piros lámpa jelzi, hogy áram alatt van."],
          ["Csatornaváltás", "A számgombokkal vagy a CH ▲▼ gombbal."],
          ["Hangerő", "A VOL + / – gombbal; a némítás az áthúzott hangszóró jel."],
          ["Ha nincs kép", "A SOURCE (vagy INPUT) gombbal válaszd a TV / DTV bemenetet."],
          ["Lefekvés előtt kapcsold ki", "Ugyanazzal a piros gombbal."]
        ],
        fontos: [
          "A tévét ne billentsd és ne húzd lefelé – a fali tartó csak a súlyát bírja.",
          "A hátulján lévő kábeleket ne húzd ki."
        ],
        elteres: {
          dingi: {
            tipus: "Orion LED televízió"
          },
          fregatt: {
            tipus: "Orion LED televízió"
          },
          kaloz: {
            tipus: "Orion LED televízió"
          },
          schooner: {
            tipus: "Orion LED televízió"
          }
        }
      }
    },
    tvremote: {
      nev: "TV távirányító", db: "",
      leiras: "A távirányítóval be- és kikapcsolhatod a tévét, csatornát válthatsz és állíthatod a hangerőt."
    },
    ac: {
      nev: "Klíma", db: "",
      leiras: "Hűtő-fűtő klíma a nappaliban; a távirányítóval kapcsolod és állítod.",
      tudtad: "A ház névadója, Zephürosz, a görög mitológia enyhe nyugati szele – a klíma az ő hűsítő munkáját végzi el szélcsendben.",
      eszkoz: {
        tipus: "Airfel split klíma",
        marka: "hűt és fűt · távirányítóval",
        hol: "A nappali falán; a távirányító a bejáratnál, a fali tartóban",
        foto: "klima", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["2,6 kW", "hűtés és fűtés", "távirányítós"],
        lepesek: [
          ["Vedd le a távirányítót", "A bejáratnál, a fali tartóban találod. Irányítsd a klíma felé."],
          ["Kapcsold be", "Az ON/OFF gombbal; a klíma csippan, és kinyílik a lamellája."],
          ["Válassz üzemmódot", "A MODE gombbal: hópehely = hűtés, nap = fűtés."],
          ["Állítsd be a hőfokot", "A ▲ ▼ gombokkal. Nyáron 24–26 °C a kellemes és takarékos – ne állítsd 8 foknál többel a kinti hőmérséklet alá."],
          ["Csukd be az ajtót, ablakot", "Nyitott ablaknál a klíma hiába dolgozik."],
          ["Ha elmész, kapcsold ki", "Ugyanazzal az ON/OFF gombbal."]
        ],
        fontos: [
          "Nagy hidegben (–10 °C alatt) a klíma fűtése le van tiltva – ilyenkor a fali fűtőpanelek fűtenek.",
          "A beltéri egységet ne takard le, és ne akassz rá semmit."
        ]
      }
    },
    acremote: {
      nev: "Klímatávirányító", db: "",
      leiras: "A klíma távirányítóját a bejáratnál, a fali tartóban találod."
    },
    heater: {
      nev: "Fűtőpanel", db: "",
      leiras: "Fali elektromos fűtőpanel a hűvösebb napokra – a klíma mellett ez fűt.",
      eszkoz: {
        tipus: "Fali elektromos fűtőpanel (konvektor)",
        marka: "fehér, lapos · helyiségenként méretezve",
        hol: "A szobák falán, alul – az ablak alatt vagy a fotel mögött",
        foto: "futopanel", fotok: ["dingi", "kaloz", "schooner"],
        adatok: ["1600 W", "1200 W", "750 W", "termosztátos"],
        lepesek: [
          ["Kapcsold be", "A panel oldalán vagy alján lévő kapcsolóval."],
          ["Állítsd be a hőfokot", "A termosztát gombjával. Ha elérte a kívánt meleget, magától kikapcsol, majd visszakapcsol."],
          ["Távozáskor vedd vissza", "Ha hosszabb időre elmész, állítsd alacsonyra vagy kapcsold ki."]
        ],
        fontos: [
          "Ne teríts rá törölközőt, ruhát – letakarva túlmelegszik.",
          "Ne tolj elé bútort, hagyd szabadon a szellőzését."
        ]
      }
    },
    dining: {
      nev: "Étkezőasztal székekkel", db: "",
      leiras: "Étkezőasztal székekkel – reggelihez, vacsorához, társasjátékhoz.",
      eszkoz: {
        tipus: "Étkezőasztal székekkel",
        marka: "fa asztal alátétekkel",
        hol: "A nappaliban, a konyha mellett",
        foto: "etkezo", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["székek", "tányéralátétek"],
        lepesek: [
          ["Teríts meg", "Tányért, poharat, evőeszközt a konyhaszekrényben találsz; az alátétek az asztalon vannak."],
          ["Forró edény alá tegyél alátétet", "A fa asztallap nem szereti a forró lábast."],
          ["Evés után töröld le", "Nedves törlőkendővel – a konyhapulton találod."]
        ],
        fontos: [
          "A székekre ne állj fel."
        ],
        elteres: {
          korvett: {
            adatok: ["4 szék", "fa lécbetétes asztal", "tányéralátétek"]
          },
          fregatt: {
            adatok: ["4 szék", "fa lécbetétes asztal", "tányéralátétek"]
          },
          schooner: {
            tipus: "Kerek étkezőasztal 4 karfás székkel",
            marka: "fehér, egylábú asztal · sötét fa székek",
            hol: "A nappali étkezősarkában, a tévé alatt",
            adatok: ["4 karfás szék", "kerek asztal"]
          },
          dingi: {
            tipus: "Lehajtható étkezőasztal székkel",
            marka: "falhoz állított, félköríves asztal",
            hol: "A bejárat mellett, a tévé alatt",
            adatok: ["helytakarékos", "tányéralátét"]
          },
          kaloz: {
            tipus: "Lehajtható étkezőasztal székkel",
            marka: "falhoz állított, félköríves asztal",
            hol: "A bejárat mellett, a tévé alatt",
            adatok: ["helytakarékos", "tányéralátét"]
          }
        }
      }
    },
    armchair: {
      nev: "Fotel", db: "",
      leiras: "Kényelmes kárpitozott fotel olvasáshoz, tévézéshez.",
      eszkoz: {
        tipus: "Kárpitozott fotel",
        marka: "szövet ülőfelület, műbőr karfa",
        hol: "A nappaliban",
        foto: "fotel", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["kárpitozott", "karfás"],
        lepesek: [
          ["Ülj le, pihenj", "A fotel könnyen arrébb húzható, ha a tévé vagy az ablak felé fordítanád."],
          ["Ha valami ráömlik", "Azonnal itasd fel száraz törlőkendővel, és szólj nekünk – nem baj, megoldjuk."]
        ],
        fontos: [
          "Vizes fürdőruhában, naptejes bőrrel ne ülj rá – tegyél alá törölközőt."
        ],
        elteres: {
          schooner: {
            tipus: "Bársonyhuzatú kagylófotel",
            marka: "szürke, kerek háttámlával",
            hol: "A hálószobában, a kis asztal mellett"
          }
        }
      }
    },
    wardrobe: {
      nev: "Ruhásszekrény", db: "",
      leiras: "Tükrös ruhásszekrény akasztós résszel és polcokkal; a tetején a pótpárnák.",
      eszkoz: {
        tipus: "Tükrös ruhásszekrény",
        marka: "akasztós rész, polcok, fiókok",
        hol: "A szobában, a fal mellett",
        foto: "szekreny", fotok: ["korvett", "dingi", "kaloz", "schooner"],
        csak: ["korvett", "dingi", "kaloz", "schooner"],
        adatok: ["egész alakos tükör", "vállfák", "pótpárnák a tetején"],
        lepesek: [
          ["Vállfák és polcok", "Az akasztós részben vállfákat találsz, mellette polcok a hajtogatott ruháknak."],
          ["Pótpárna, takaró", "A szekrény tetején lévő díszpárnák a kanapéhoz, fotelhez tartoznak – nyugodtan használd."],
          ["Távozás előtt", "Nézz be a szekrénybe és a fiókokba, nehogy itt maradjon valami."]
        ],
        fontos: [
          "A tolóajtót (Schooner) ne rántsd meg, finoman gurul a sínen."
        ],
        elteres: {
          schooner: {
            tipus: "Tolóajtós, tükrös gardróbszekrény",
            marka: "két tükrös tolóajtó · akasztós rész és polcok",
            hol: "A hálószobában"
          },
          korvett: {
            hol: "A hálószobában"
          }
        }
      }
    },
    floorlamp: {
      nev: "Állólámpa", db: "",
      leiras: "Esténként meleg fényű világítás teszi otthonosabbá a szobát."
    },
    zapper: {
      nev: "Elektromos szúnyogcsapó", db: "",
      leiras: "Tölthető, ütő formájú elektromos szúnyogcsapó a talpán áll – ha mégis bejutna egy szúnyog.",
      eszkoz: {
        tipus: "Tölthető elektromos szúnyogcsapó",
        marka: "teniszütő formájú · álló töltőtalppal",
        hol: "A kisasztalon vagy az éjjeliszekrényen, a töltőtalpán",
        foto: "szunyogcsapo", fotok: ["dingi", "kaloz", "schooner"],
        csak: ["dingi", "kaloz", "schooner"],
        adatok: ["tölthető", "biztonsági rács", "nyomógombos"],
        lepesek: [
          ["Vedd le a talpáról", "A nyelénél fogva."],
          ["Tartsd nyomva a gombot", "Csak addig van áram a rácsban, amíg a nyelén lévő gombot nyomod."],
          ["Érintsd a szúnyoghoz", "Kis pattanás jelzi a találatot."],
          ["Tedd vissza a talpára", "Ott töltődik, így mindig használatra kész."]
        ],
        fontos: [
          "Nem játék – gyerek kezébe ne add.",
          "A rácsot bekapcsolva ne érintsd meg, és vízhez ne vidd közel."
        ]
      }
    },
    shutter: {
      nev: "Redőny", db: "",
      leiras: "Leengedve sötétít, és segít hűvösebben tartani a szobát nyáron."
    },
    mosquito: {
      nev: "Szúnyogháló", db: "",
      leiras: "Az ablakon lévő szúnyogháló segít távol tartani a rovarokat."
    },
    bedding: {
      nev: "Ágynemű – párna és paplan", db: "személyenként",
      leiras: "Frissen húzott párna és paplan vár, az ágyon összehajtott törölközővel.",
      tudtad: "A hajókon az ágyat kojának hívják, a függőágyat pedig a tengerészek évszázadokig minden reggel feltekerve vitték a fedélzetre.",
      eszkoz: {
        tipus: "Párna, paplan és ágyneműhuzat",
        marka: "személyenként egy párna és egy paplan · mintás huzatban",
        hol: "Az ágyon, megágyazva",
        foto: "agynemu", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["frissen mosott huzat", "személyenként 1 párna", "személyenként 1 paplan"],
        lepesek: [
          ["Érkezéskor meg van ágyazva", "Nem kell ágyneműt hoznod."],
          ["Ha fázol vagy pótpárna kell", "A szekrény tetején lévő díszpárnákat is használhatod; pótpaplant kérj tőlünk."],
          ["Távozáskor", "Az ágyneműt hagyd az ágyon, nem kell lehúznod."]
        ],
        fontos: [
          "Az ágyneműt és a párnát ne vidd ki a teraszra vagy a strandra.",
          "Ha allergiás vagy valamilyen töltetre, jelezd előre – megnézzük, mit tudunk adni."
        ]
      }
    },
    cushions: {
      nev: "Díszpárnák", db: "",
      leiras: "Szövet díszpárnák a szekrény tetején – a kanapéhoz, fotelhez, olvasáshoz.",
      eszkoz: {
        tipus: "Szövet díszpárnák",
        marka: "barna-bézs szövethuzattal",
        hol: "A ruhásszekrény tetején",
        foto: "diszparna", fotok: ["korvett", "dingi", "kaloz", "schooner"],
        csak: ["korvett", "dingi", "kaloz", "schooner"],
        adatok: ["szövethuzat", "háttámlának, deréktámasznak"],
        lepesek: [
          ["Vedd le, ha kell", "Tévézéshez, olvasáshoz jó háttámla a kanapén vagy az ágyon."],
          ["Használat után", "Tedd vissza a szekrény tetejére, hogy ne legyen útban."]
        ],
        fontos: [
          "A díszpárnák a szobába valók – a teraszra, strandra ne vidd ki őket."
        ]
      }
    },
    walldecor: {
      nev: "Fali vitorlás dísz", db: "",
      leiras: "Fémből készült vitorlás fali dísz – az apartman hajós hangulatának része.",
      tudtad: "A vitorlás hajó a széllel szemben is tud haladni: cikcakkban, „kreuzolva” jut el oda, ahonnan a szél fúj.",
      eszkoz: {
        tipus: "Fém vitorlás fali dísz",
        marka: "kézműves jellegű, fémből",
        hol: "A nappali falán",
        foto: "falidisz", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["fém", "falra rögzítve"],
        lepesek: [
          ["Csak nézni való", "A dísz a falra van rögzítve – a hajós nevű apartmanok hangulatához tartozik."]
        ],
        fontos: [
          "Ne akassz rá ruhát, törölközőt, és ne vedd le a falról."
        ]
      }
    },
    sailphoto: {
      nev: "Vitorlás fotók", db: "",
      leiras: "Bekeretezett balatoni vitorlás fotók a falakon.",
      tudtad: "A Kékszalag a Balaton nagy tókerülő vitorlásversenye – Európa legrégebbi és leghosszabb tókerülő versenye, 1934 óta rendezik.",
      eszkoz: {
        tipus: "Bekeretezett vitorlás fotók",
        marka: "balatoni vitorlások, regatták",
        hol: "A nappali falain",
        foto: "vitorlaskep", fotok: ["korvett", "dingi", "fregatt", "kaloz", "schooner"],
        adatok: ["fa keretben", "üveg alatt"],
        lepesek: [
          ["Balatoni hangulat", "A képeken balatoni vitorlások és versenyek láthatók – ha kedvet kaptál, a stégről te is nézheted őket."]
        ],
        fontos: [
          "A képek üveg alatt vannak – ne támaszkodj nekik, és ne vedd le őket a falról."
        ]
      }
    },
    terraceset: {
      nev: "Terasz – asztal és székek", db: "",
      leiras: "Kerti asztal és székek a teraszon – reggeli kávéhoz, esti beszélgetéshez.",
      tudtad: "Balatoni viharjelzés: percenként 45 villanás az elsőfok (figyelmeztetés), 90 villanás a másodfok – ilyenkor tilos fürdeni és vízre szállni.",
      eszkoz: {
        tipus: "Kerti asztal rakásolható székekkel",
        marka: "márvány mintás asztallap · fekete fémvázas, hálós székek",
        hol: "A teraszon, a nappali ajtaja előtt",
        foto: "terasz", fotok: ["korvett"],
        csak: ["korvett"],
        adatok: ["asztal", "4 szék az asztalnál", "2 pihenőszék"],
        lepesek: [
          ["Használd bátran", "A székek könnyűek, oda teszed őket, ahová süt (vagy nem süt) a nap."],
          ["Este, távozáskor", "Told vissza a székeket az asztalhoz, a fal mellé – szélben könnyen elindulnak."],
          ["Vizes holmi", "A fürdőruhát, törölközőt a ruhaszárítóra tedd, ne a szék támlájára."]
        ],
        fontos: [
          "A székekre ne állj fel.",
          "Este 10 után kérjük, halkan beszélgessetek a teraszon."
        ]
      }
    },
    ashtray: {
      nev: "Hamutál", db: "",
      leiras: "Dohányozni csak a teraszon szabad; kérjük, használd a hamutálat."
    },
    standash: {
      nev: "Álló hamutál", db: "",
      leiras: "A bejárat mellett álló hamutálba dobd a cigarettacsikket."
    },
    rack: {
      nev: "Ruhaszárító", db: "",
      leiras: "Kihajtható ruhaszárító fürdőruhákhoz és törölközőkhöz."
    }
  }
};
