/* ===== A KAPITÁNY ESZE – az ügyvédi oldal kis baglyának programja (ugyvedhez.hu, p/utbaigazito.js) szállásos szótárral – 2026-12-17 =====
   - Ingyenes, nincs szerver és nincs MI: a beírt kérdés sehova nem megy el, a vendég gépén marad.
   - Kezeli a magyar szóvégeket, az igekötőket, az ékezet nélküli írást és az egy betűs elírást; több szavas kifejezéseket együtt figyel.
   - Ha bizonytalan, visszakérdez; ha nincs rá szava, megmondja.
   Használat: ZephyrKapitany.elemez(szöveg) → { tipus: "valasz" | "kerdes" | "nincs" | "lemondas" | "koszon" | "hala" | "segitseg" | "ures", … } */
(() => {
  /* szótár: [kifejezések, cél (válasz azonosítója vagy „T:téma”), súly]
     A kifejezés szavai ékezet nélküli szótövek, a szó elejére illeszkednek, igekötővel is. „=szó”: csak pontosan az. „!szó”: elírást nem enged. Több szó: mindnek szerepelnie kell, a sorrend mindegy. „a_b”: közvetlenül egymás után. */
  const S = [
    /* ---- foglalás ---- */
    [["hogyan foglal", "hogy foglal", "hogy kell foglal", "foglalas menete", "szeretnek foglal", "szeretnenk foglal", "foglalni szeret", "foglalni akar", "lefoglal", "hol foglal", "lehet foglal", "foglalhat", "kivenni", "kivennenk", "kiberel", "berelni apartman", "berelnenk", "szallast keres", "szobat keres", "apartmant keres", "foglalas online", "honlapon foglal", "weboldalon foglal"], "foglalas", 3.2],
    [["foglal", "szallas", "apartmanfoglal"], "T:fogl", 1.6],
    [["vegleges foglal", "ervenyes foglal", "foglalas vegleges", "foglalas ervenyes", "visszaigazol", "megerosit foglal", "jovahagy", "sikerult foglal", "megkaptak foglal", "megjott foglal", "nem kaptam email", "nem kaptam visszaigazol", "nem jott email", "nem jott level", "mikor vegleges", "biztos foglal", "ez vegleges", "mar vegleges", "akkor vegleges"], "vegleges", 4],
    [["tobb apartman", "ket_apartman", "2_apartman", "harom_apartman", "3_apartman", "ossz apartman", "osszes apartman", "egesz haz", "egesz apartmanhaz", "tobb szoba", "nagyobb tarsasag", "nagy tarsasag", "nagy csalad", "barati tarsasag", "baratokkal", "csoport", "nagytarsasag", "hat_fo", "het_fo", "nyolc_fo", "tiz_fo", "hatan", "heten", "nyolcan", "kilencen", "=tizen", "tizenketten", "ket_csalad", "masik csalad", "nyolcan mennenk"], "tobb", 4],
    [["milyen adat", "adat megad", "adatot kell megad", "adatokat kell megad", "adatot ker", "adatokat ker", "mit kell megadni", "adatkezel", "gdpr", "szemelyes adat", "szuletesi datum", "szuletesi adat"], "adatok", 4],
    [["egy_ejszaka", "1_ejszaka", "egyetlen ejszaka", "egy_ej", "1_ej", "egy_nap", "minimum ejszaka", "minimalis ejszaka", "legalabb hany ejszaka", "hany ejszaka minimum", "legkevesebb", "hetvegere", "ket_ejszaka csak"], "egyej", 4],
    [["minimum ejszaka", "minimalis ejszaka", "legalabb ejszaka", "minimum nap"], "egyej", 5],
    [["nyitva", "nyitvatart", "szezon", "mettol meddig", "zarva", "teli idoszak", "telen", "=tel", "osszel", "tavasszal", "nyit", "egesz evben", "karacsony", "szilveszter", "husvet", "januar", "februar", "marcius", "november", "december"], "szezon", 3.6],
    [["majus", "aprilis", "oktober", "punkosd"], "szezon", 2.6],
    [["junius", "julius", "augusztus", "szeptember", "jovo het", "melyik hetvege", "hetvegen ures", "eltolteni par nap", "ures szallas", "van szabad", "szabad hely", "szabad apartman", "szabad szoba", "ures apartman", "ures szoba", "kiado apartman", "szabad idopont", "szabad nap", "melyik nap szabad", "van hely", "elerheto idopont", "mostani hetvege"], "foglalas", 2.9],
    [["=foglalt", "!foglaltak", "betelt", "nincs szabad", "nem szabad idopont", "rugalmas", "masik idopont", "mas idopont", "masik datum", "mas datum", "mas napokon szabad"], "foglalt", 4],
    /* ---- fizetés ---- */
    [["hogyan fizet", "hogy fizet", "hogy lehet fizet", "mivel fizet", "fizetesi mod", "fizetesi lehetoseg", "bankkartya", "keszpenz", "kp", "atutal", "utalas", "utalni", "utalhat", "kartyaval fizet", "kartyas fizet", "kartyat elfogad", "revolut", "apple pay", "google pay", "terminal", "euro", "euroval", "online fizet", "penznem", "bankszamla", "szamlaszam"], "fizetes", 3.8],
    [["fizet"], "T:fiz", 2],
    [["eloleg", "foglalo osszeg", "foglalot kell", "eloleget", "elore fizet", "elore kell fizet", "harminc szazalek", "=30 szazalek", "hany szazalek"], "eloleg", 4.2],
    [["maradek", "fennmarado", "hatralek", "hatralevo", "tobbit mikor", "mikor kell fizet", "mikor fizet", "meddig kell fizet", "fizetesi hatarido", "helyszinen fizet", "erkezeskor fizet", "ott fizet", "kint fizet"], "maradek", 4.3],
    [["pihenokarty", "szechenyi", "szep kartya", "szepkartya", "szep-kartya", "=otp", "=mbh", "=mkb", "=szep", "=k&h", "=kh", "vendeglatas alszamla", "szallashely alszamla", "cafeteria", "udulesi csekk", "erzsebet utalvany"], "szep", 4.6],
    [["!mennyi", "=ar", "=ara", "=arak", "=arat", "=arakat", "=araik", "=aruk", "=arlista", "arajanlat", "=tarifa", "forint", "=huf", "draga", "olcso", "szallasdij", "napi ar", "ejszakankent", "mennyiert szoba", "mennyiert apartman"], "ar", 2.5],
    [["mennyibe kerul", "mennyi ar", "mennyi az ar", "mennyi szallas", "mennyi ejszaka", "mennyi apartman", "mennyit kell fizet", "mennyit fizet", "mennyi lenne", "mennyiert ad", "arajanlat", "mennyibe kerulne", "mi az ara"], "ar", 4.2],
    [["kedvezmeny", "akcio", "kupon", "arengedmeny", "olcsobb", "hetvege draga", "hetvegi ar"], "ar", 6.5],
    [["kulon koltseg", "tovabbi koltseg", "egyeb koltseg", "rejtett", "idegenforgalmi", "=ifa", "=ado", "=adot", "takaritasi dij", "felar", "plusz koltseg", "kulon kell fizet", "kulon fizet", "mit tartalmaz ar", "benne van ar", "tartalmazza", "ingyenes", "ingyen van", "kaucio", "rezsi"], "koltseg", 4.3],
    [["!szamla", "afas", "ceges szamla", "cegnevre", "cegre", "adoszam", "nyugta", "szamlazas"], "szamla", 3.9],
    /* ---- érkezés ---- */
    [["delutan mehet", "delutan erkez", "kettokor", "haromkor", "negykor", "otkor", "=14 ora", "=15 ora", "mar mehetunk", "szombaton erkez", "vasarnap tavoz", "mikor erkez", "mikortol", "hany ora", "hanytol", "hanyra", "hany orara", "mikor lehet menni", "mikor mehet", "mikor lehet elfoglal", "elfoglal", "erkezes", "erkezni", "erkezhet", "bejelentkez", "becsekkol", "check in", "checkin", "check-in", "tavoz", "kijelentkez", "kicsekkol", "check out", "checkout", "check-out", "meddig marad", "meddig kell elhagy", "elhagyni", "kikoltoz", "mikor kell menni", "mikor kell elmenni", "hanyig", "bekoltoz", "mikor kell kimenni", "mikor johet", "mikor lehet jonni", "mikor lehet bemenni", "hanykor", "atadni szoba", "delben johet", "tizenkettokor"], "ido", 3.4],
    [["kesoi erkez", "keson erkez", "keso este", "kesobb erkez", "ejjel erkez", "ejszaka erkez", "este erkez", "estere er", "=ejfel", "ejfelkor", "ejfel utan", "munka utan indul", "este tiz", "este kilenc", "este nyolc", "este =8", "este =9", "este =10", "este =11", "=22 ora", "=23 ora", "=21 ora", "=20 ora", "kulcs", "kulcsatadas", "kulcsszef", "ki enged be", "bejutunk", "hogyan jutunk be", "hogy jutunk be", "keson ern", "keson er", "kesve", "dugoban", "dugoba", "ejszaka er", "ejjel er", "kesve er"], "keso", 4.4],
    [["delutan is marad", "delutan is maradhat", "vasarnap delutan", "tovabb maradhat", "ott maradhat", "bent maradhat", "delig maradhat", "egykor mehet", "delben mehet", "korabban erkez", "delelott menni", "reggel menni", "delben menni", "elobb erkez", "hamarabb", "korabbi erkez", "korai erkez", "delben erkez", "delelott erkez", "reggel erkez", "korabban mehet", "korabban jon", "korabban el foglal", "kesobb tavoz", "kesoi tavoz", "kesobb elhagy", "tovabb marad", "csomagmegorz", "csomagokat", "csomagot hagy", "delig marad", "korabban lehet", "korabban be"], "korai", 4.6],
    [["motoromnak", "=motor", "=motort", "motorkerekpar", "=motorom", "bicikli tarol", "parkol", "parkolo", "kocsi", "garazs", "autoval", "autonk", "=auto", "=autot", "=autok", "ket auto", "motorral", "elektromos auto", "utanfuto", "lakokocsi", "hova allhat", "beallhat", "hely motor", "hely kocsi", "hely auto", "lakoauto", "kisbusz"], "parkolo", 4],
    [["mennyi ido alatt er", "milyen messze budapest", "budapestrol", "hany kilometer", "=km", "autoval mennyi ido", "hogyan jutok oda", "hol van", "hol talal", "merre van", "=cim", "=cime", "=cimuk", "=cimet", "pontos cim", "terkep", "megkozelit", "hogy jutunk oda", "odajut", "utvonal", "gps", "navigacio", "melyik utca", "gaspar andras", "vonattal", "vasutallomas", "allomas", "busszal", "autopalya", "melyik reszen", "merre talal", "melyik resze", "talalunk oda", "hogy talal oda"], "cim", 2.9],
    [["igazolvany", "okmany", "=irat", "=iratot", "=iratok", "=iratokat", "szemelyi", "utlevel", "viza", "vendegem", "bejelentolap", "bejelento lap", "mit kell vinni", "mit vigyek", "mit hozz", "milyen papir", "gyerek igazolvany"], "irat", 4],
    [["nyuszi", "=nyul", "tengerimalac", "haziked", "kedvenc", "=madar", "teknos", "kutya", "kutyus", "kutyabarat", "=eb", "haziallat", "kisallat", "allatot", "allattal", "macska", "cica", "negylabu", "papagaj", "=horcsog", "nyulat"], "allat", 4.8],
    /* ---- apartmanok ---- */
    [["hany_fo", "hany szemely", "hany ember", "hanyan", "ferohely", "kistarsasag", "negy_fo", "ket_fo", "harom_fo", "ket_szemely", "negy_szemely", "milyen apartman", "melyik apartman", "apartmanok kozul", "mekkora apartman", "apartman meret", "negyzetmeter", "!korvett", "!dingi", "!fregatt", "!kaloz", "!schooner", "par vagyunk", "egy_par", "melyik jo nekunk", "melyik legnagyobb", "melyik szallas", "ajanlana apartman", "melyiket ajanl", "hany apartman", "negyen", "harman", "ketten", "otfos", "negyfos", "ketfos", "otagu"], "apartmanok", 3.3],
    [["haloszoba", "kulon szoba", "=hany_szoba", "ket szobas", "egy legter", "egyteru", "studio", "csaladi apartman", "kulon halo", "franciaagy", "kanape", "=hany agy", "emeletes agy", "milyen agy", "=agyak", "=agy", "agyelrendez"], "halo", 4],
    [["foldszint", "emelet", "lepcso", "akadalymentes", "kerekesszek", "mozgasserult", "nehezen jar", "babakocsi", "tolokocsi", "=fent", "=lent", "idos szul", "lift"], "szint", 4.2],
    [["klima", "klimma", "legkondi", "legkondicional", "=ac", "hutes", "futes", "futheto", "meleg van", "hutheto", "hideg van", "homerseklet szabaly", "homerseklet szoba", "homersekletet allit", "huvos", "=fut", "futeni", "befut", "kifut", "hutsuk"], "klima", 4.6],
    [["wifi", "wify", "vifi", "wi_fi", "jelszo", "internet", "=net", "netflix", "teve", "=tv", "televizio", "csatorna", "wlan", "home office", "laptoppal dolgoz"], "wifi", 4.6],
    [["torolkoz", "agynemu", "lepedo", "paplan", "parna", "takaro", "huzat", "=torulkozo", "furdolepedo", "strandtorolkozo"], "agynemu", 4.6],
    [["kenyer pirit", "kenyeret pirit", "pirit", "mosogatoszer", "fuszer", "=tea", "=teat", "=olaj", "edenyek", "konyha", "fozni", "fozes", "fozolap", "tuzhely", "edeny", "tanyer", "evoeszkoz", "pohar", "=huto", "hutoszekreny", "fagyaszto", "mikro", "kavefozo", "kavegep", "=kave", "vizforralo", "kenyerpirito", "serpeny", "labas", "mosogat", "=suto", "melegit etel", "palacsinta", "vagodeszka", "=kes", "bogre"], "konyha", 4],
    [["mosogep", "=mosas", "=mosni", "kimosni", "ruhaszarit", "szaritogep", "teregetni", "mosokapszula", "koszos ruha", "ruha tisztit", "kimos", "moshat"], "mosogep", 4.6],
    [["hajszarit", "vasalo", "vasalni", "vasalodeszka", "=mixer", "botmixer", "sampon", "tusfurdo", "szappan", "piperecikk"], "hajszarito", 4.6],
    [["dohany", "cigi", "cigaretta", "cigarett", "fustol", "hamutal", "vape", "pipa", "bagozni", "ragyujt"], "dohany", 4.8],
    [["eszkoz szoba", "milyen eszkoz", "milyen eszkozok", "mi van szoba", "mi van benne", "butor", "felszerel", "felszerelt", "mi van az apartman", "mi van apartman", "mi talalhato apartman", "eszkozlista", "leltar", "mit nem kell vinni", "mit talal apartman", "mit talal szoba", "mi all rendelkez"], "felszereles", 4.2],
    /* ---- gyerekekkel ---- */
    [["kislany alud", "kisfiu alud", "baba alud", "gyerek alud", "honapos alud", "hol fog alud", "hol alud baba", "honapos", "babaagy", "!kisagy", "utazoagy", "racsos agy", "gyerekagy", "gyermekagy", "gyermekagynemu", "baba agy", "hol alszik baba", "gyereknek agy", "babanak agy", "baba alvas", "babank alvas", "pici alvas"], "babaagy", 5],
    [["etetoszek", "eteto szek", "magas szek"], "etetoszek", 5],
    [["babafurdeto", "babakad", "pelenkazo", "pelenka", "baba furdet", "babat furdet", "furdetokad"], "babafurdeto", 5],
    [["gyerekek elfoglal", "mivel foglalhat gyerek", "elfoglalhat magukat gyerek", "gyerekek csinal", "mit csinal gyerek", "jatszoter", "gyerek jatsz", "gyerekeknek jatsz", "csuszda", "hinta", "homokozo", "gyerekbarat", "gyerekprogram", "unatkoz gyerek"], "jatszoter", 4.8],
    [["gyerek", "gyermek", "=baba", "=babaval", "=babat", "babaval", "kisbaba", "csecsemo", "kisgyerek", "eves", "unoka", "totyogo"], "T:baba", 2],
    /* ---- strand, kert ---- */
    [["homokos", "kavicsos", "=mely", "=sekely", "milyen mely", "part homok", "etterem", "ettermek", "vendeglo", "langos", "buf", "enni kozel", "hol lehet enni", "strandbelepo", "belepojegy", "strand", "milyen messze", "messze van", "!mennyire van", "!mennyire balaton", "!mennyire part", "tavolsag", "vizpart", "balatonpart", "part messze", "part mennyire", "furodni", "furdozni", "furdohely", "nagystrand", "kozel part", "kozel balaton", "kozel van", "hany meter", "hany_perc gyalog", "hany_perc strand", "lemenni viz", "pancsol", "furdik", "lubickol", "mennyi a viz", "milyen_a_viz", "vizmelyseg"], "strand", 3.5],
    [["steg", "napozosteg", "napozo", "napernyo", "privat steg", "sajat steg", "napozoagy", "gumimatrac", "matrac"], "steg", 4.6],
    [["kerekpar", "bicikli", "bicajoz", "bicaj", "bringa", "=sup", "=supok", "=supot", "=suppal", "szup", "evez", "kajak", "kenu", "vizibicikli", "kolcsonoz", "sup_deszka", "=deszka"], "bicikli", 4.6],
    [["tuzet rak", "tuzet gyujt", "tuz rak", "tabortuz", "pecsenye", "huskot sut", "grill", "gril", "bogracs", "gulyas", "halaszle", "=sutni", "kisutni", "sutoget", "szalonna", "faszen", "tuzrak", "tuzifa", "=kert", "=kertben", "=kertjuk", "udvar", "kerti", "kinti etkez", "szabad tuz", "sut hus", "suthet", "sutogethet"], "grill", 4.2],
    [["mentomelleny", "melleny", "uszni nem tud", "nem tud uszni", "uszogumi", "karuszo"], "melleny", 4.8],
    [["vihar", "viharjelz", "villog", "sarga villog", "hullamok", "jelzes viz", "idojaras", "meleg viz", "hideg viz", "milyen meleg viz", "homerseklet", "vizhomerseklet", "hany fokos viz", "hany fokos balaton", "vizallas", "jelzes balaton", "piros jelzes", "masodfok", "elsofok"], "vihar", 4.4],
    [["jo kirandulas", "kirandulas", "mozi", "borkostol", "borasz", "szolohegy", "kalandpark", "program", "latnivalo", "kirandul", "kornyek", "mit lehet csinal", "mit erdemes", "megnez kornyek", "fesztival", "koncert", "rendezveny", "kilato", "szamarko", "tihany", "tura", "muzeum", "hajokaz", "setahajo", "=komp", "szorakozas", "esos ido", "mit csinal"], "kornyek", 3.7],
    /* ---- séta, játékok ---- */
    [["latni belul", "belulrol", "belso kep", "megnezni szoba", "korbenezhet", "milyen belul", "szobak kinez", "virtualis", "=kep", "=kepek", "=kepet", "=kepeket", "foto", "fenykep", "korbenez", "megnezhet elore", "hogy nez ki", "hogyan nez ki", "panorama", "=360", "bejar", "megmutat apartman", "video", "latni apartman", "megnezni apartman", "megnezhet apartman", "kepeken", "fotokon", "megnezni fregatt", "megnezni korvett", "megnezni dingi", "megnezni kaloz", "megnezni schooner"], "seta", 4],
    [["=vr", "szemuveg", "=quest", "oculus", "3d"], "vr", 4.8],
    [["jatek", "jatszani", "sakk", "mahjong", "vitorlasverseny", "regatta", "pizza kacsa"], "jatekok", 3.6],
    /* ---- amire nincs adat: a szállásadóhoz irányít (nem találgat) ---- */
    [["=boltok", "bevasarl", "elelmiszer", "=lidl", "=tesco", "eldugul", "nem mukodik", "elromlott", "meghibasod", "nem megy", "=wc", "csotores", "aramszunet", "=zajos", "csendes", "csillag", "masik vendeg", "szomszed", "riaszto", "szef", "gyerekfelugyel", "baj van", "=taxi", "=busz", "pesztra", "reggeli", "ebed", "vacsora", "felpanzio", "ellatas", "teljes panzio", "svedasztal", "medence", "jakuzzi", "jacuzzi", "szauna", "wellness", "masszazs", "potagy", "transzfer", "reptér", "repuloter", "kikotohely", "kikotes", "hajot kikot", "eskuvo", "legenybucsu", "lanybucsu", "buli", "hangoskod", "elveszett", "ottfelejt", "ott hagytam", "ottmaradt", "allas", "munkat keres", "horgasz", "horgaszat", "=bolt", "=boltba", "=boltot", "kozert", "patika", "gyogyszertar", "elektromos tolt", "autotolt", "ferges", "takarit"], "NINCS", 4.4],
    /* ---- lemondás, módosítás: a szállásadóhoz irányít ---- */
    [["eljonni mi lesz penz", "nem tudunk eljon", "nem tudunk elmenni", "nem megyunk", "eltolnam", "eltolnank", "mas idopontra tesz", "beteg lett", "nem tudunk megerkez", "visszaterit", "lemond", "=le mond", "mondanom foglal", "=at tenni", "=at tudom", "masik het foglal", "lemondas", "visszamond", "torles foglal", "torol foglal", "torolni foglal", "storno", "visszajar", "visszakap", "visszater", "visszafizet", "modosit", "attenni", "athelyez foglal", "megvaltoztat", "nem tudunk menni", "nem tudok menni", "megse megy", "megsem megy", "kozbejott", "megbeteged", "megsem tud", "megse tud", "megsem jovunk", "megse jovunk", "megsem er"], "LEMOND", 5],
    [["telefon", "telefonszam", "elerhetoseg", "kapcsolat", "email cim", "e mail cim", "kivel beszel", "felhiv", "hivhat", "tulajdonos", "szallasado", "beszelni valaki", "ugyintezo", "kapcsolatfelvet", "emailcim", "=email", "=e_mail", "email"], "telefon", 3.8]
  ];

  /* vészhelyzet: a helyzethez illő, egy koppintással hívható segélyszámok (az oldal Biztonság részével egyezően) */
  const T = { s112: ["112 – segélyhívó", "tel:112"], vizi: ["+36 30 383 8383 – vízimentők", "tel:+36303838383"], s1817: ["1817 – vízi segélyhívó", "tel:1817"], tuz: ["105 – tűzoltók", "tel:105"], mento: ["104 – mentők", "tel:104"], rendor: ["107 – rendőrség", "tel:107"], lelki: ["116-123 – Lelki Elsősegély", "tel:116123"] };
  const VESZ = [
    [["fuldoklik", "fuldokol", "fulladozik", "megfullad", "elmerult", "eltunt viz", "eltunt to", "viz alatt van", "bajban viz", "bajba viz", "felborult hajo", "felborult csonak", "felborult sup", "elsodor", "elvitte szel", "nem tud kijon viz", "nem jon ki viz", "nem tudunk kijon", "sullyed"], "Ha valaki bajban van a vízen, azonnal hívja a 112-t vagy a vízimentőket! Ússzon érte csak az, aki képzett rá; dobjon be mentőövet vagy bármit, ami fennmarad a vízen.", [T.s112, T.vizi, T.s1817]],
    [["tuz van", "tuz utott", "kigyulladt", "langol", "=langok", "fust van", "gazszag", "gaz szivarog", "robbanas", "szenmonoxid"], "Tűz, füst vagy gázszag esetén azonnal hívja a 112-t vagy a tűzoltókat, és hagyja el a veszélyes helyet!", [T.s112, T.tuz]],
    [["rosszul lett", "rosszul van", "eszmeletlen", "elajult", "nem lelegzik", "nem kap levego", "erosen verzik", "szivroham", "stroke", "osszeesett", "mergezes", "sulyosan megserult", "nem ebred", "mentot hiv", "kell mento", "=mentot"], "Ha valaki rosszul van vagy megsérült, azonnal hívja a 112-t vagy a mentőket!", [T.s112, T.mento]],
    [["ongyilkos", "meg akarok halni", "nem akarok elni", "veget vetek eletem", "megolom magam"], "Ha most nagyon nehéz, kérem, beszéljen valakivel még ma: a Lelki Elsősegély éjjel-nappal, ingyen hívható. Közvetlen veszélyben hívja a 112-t.", [T.lelki, T.s112]],
    [["betoro", "betort", "betortek", "kiraboltak", "megtamadtak", "elloptak", "ellopta", "megvert", "bantalmaz", "fegyver", "eltunt gyerek", "eltunt gyermek"], "Ha veszélyben van, vagy bűncselekmény történt, hívja a 112-t vagy a rendőrséget!", [T.s112, T.rendor]]
  ];

  /* ---------- szövegfeldolgozás (a bagolyé) ---------- */
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9=&!_]+/g, " ").replace(/\s+/g, " ").trim();
  const IGEKOTO = ["vissza", "ossze", "tovabb", "meg", "el", "ki", "be", "fel", "le", "at", "ra", "ide", "oda", "szet", "hozza", "ala"];
  const valtozatok = (t) => { const v = [t]; for (const p of IGEKOTO) if (t.startsWith(p) && t.length - p.length >= 4) v.push(t.slice(p.length)); return v; };
  const tav1 = (a, b) => { if (a === b) return true; const la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false; let i = 0, j = 0, d = 0;
    while (i < la && j < lb) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (la > lb) i++; else if (lb > la) j++; else { if (a[i + 1] === b[j] && a[i] === b[j + 1]) { i += 2; j += 2; } else { i++; j++; } } } return d + (la - i) + (lb - j) <= 1; };
  function illik(szo, to) {   /* 1 = biztos, 0.8 = elírással, 0 = nem */
    if (to[0] === "=") return szo === to.slice(1) ? 1 : 0;
    const szigoru = to[0] === "!"; if (szigoru) to = to.slice(1);
    for (const v of valtozatok(szo)) { if (v.startsWith(to)) return 1; if (to.length >= 6 && v.includes(to)) return .9;   /* összetett szó: „borfesztivál”, „lakóautóval” */
     
      if (!szigoru && to.length >= 6 && v[0] === to[0]) for (const h of [to.length, to.length - 1, to.length + 1]) if (v.length >= h && !to.startsWith(v.slice(0, h)) && tav1(v.slice(0, h), to)) return .8; }
    return 0;
  }
  const RESZ = new Map(), reszek = (k) => { let r = RESZ.get(k); if (!r) { r = norm(k).split(" ").filter(Boolean).map((x) => x.split("_").map((y) => y.length <= 2 && !/^[=!]/.test(y) ? "=" + y : y)); RESZ.set(k, r); } return r; };
  function kifejezes(szavak, kif) { const R = reszek(kif); let min = 1; let db = 0; for (const r of R) { let leg = 0; db += r.length; for (let i = 0; i + r.length <= szavak.length; i++) { let m = 1; for (let j = 0; j < r.length && m; j++) m = Math.min(m, illik(szavak[i + j], r[j])); if (m > leg) leg = m; if (leg === 1) break; } if (!leg) return 0; if (leg < min) min = leg; } return db > 1 ? min * (1 + .35 * (db - 1)) : min; }
  /* a vendég szavai; a létszámot („10-en”, „6 fő”) külön jelként is hozzáteszi */
  const szavai = (szoveg) => { const n = norm(szoveg).replace(/[=!_]/g, " "), sz = n.split(" ").filter(Boolean); const honap = /\b(januar|februar|marcius|aprilis|majus|junius|julius|augusztus|szeptember|oktober|november|december)/.test(n); for (const m of n.matchAll(/(\d+) ?(en|an|on|fo|fos|fore|fonek|fovel|szemely\w*)\b/g)) if (m[2].length > 2 || m[2] === "fo" || !honap && +m[1] < 25) sz.push(+m[1] > 4 ? "nagytarsasag" : "kistarsasag"); return sz; };
  function pontoz(szoveg) {
    const szavak = szavai(szoveg), v = {}, t = {};
    for (const [lista, cel, suly] of S) { let leg = 0; for (const k of lista) { const m = kifejezes(szavak, k); if (m > leg) leg = m; } if (!leg) continue; if (cel.startsWith("T:")) t[cel.slice(2)] = Math.max(t[cel.slice(2)] || 0, leg * suly); else v[cel] = Math.max(v[cel] || 0, leg * suly); }
    /* ellensúlyok: ugyanaz a szó mást jelent más környezetben */
    const van = (k) => (v[k] || 0) > 0, le = (k, x) => { if (v[k]) v[k] *= x; };
    if (van("szep") || van("eloleg") || van("maradek") || van("szamla") || van("koltseg")) { le("fizetes", .7); le("ar", .5); }
    if (van("maradek") && van("eloleg")) le("maradek", .8);
    if (van("keso") || van("korai")) le("ido", .5); if (van("keso") && van("korai")) le("keso", .6);
    if (van("babaagy") || van("halo") && van("babaagy")) le("halo", .2); if (van("babaagy") || van("etetoszek") || van("babafurdeto") || van("jatszoter")) t.baba = 0;
    if (van("jatszoter")) { le("jatekok", .2); le("strand", .5); } if (van("strand") || van("cim")) le("ar", .5); if (van("NINCS") || van("program") || van("kornyek")) le("strand", .6); if (van("jatszoter")) le("foglalas", .4); if (van("babaagy")) le("ido", .5); if (van("ido") && v.ido >= v.foglalas) le("foglalas", .5); if ((v.ar || 0) > 6) le("korai", .5); if (van("egyej") && v.egyej > 6) le("ar", .5); if (van("babafurdeto")) le("strand", .2);
    if (van("parkolo")) le("foglalas", .6); if (van("klima")) le("vihar", .6); if (van("mosogep")) le("kornyek", .5); if (van("vr")) le("seta", .4); if (van("grill")) { le("strand", .5); le("konyha", .5); }
    if (van("bicikli") || van("grill") || van("steg") || van("melleny") || van("parkolo") || van("wifi") || van("klima") || van("agynemu")) { le("koltseg", .6); le("ar", .5); le("irat", .55); }
    if (/emeletes/.test(szavak.join(" "))) le("szint", .3); if (van("strand") && /\bviz/.test(szavak.join(" "))) le("ar", .3);
    if (van("halo") || van("mosogep") || van("szint") || van("klima") || van("wifi") || van("konyha") || van("hajszarito") || van("agynemu") || van("ar") || van("foglalas") || van("seta") || van("felszereles")) le("apartmanok", .6);
    if (van("strand") || van("parkolo") || van("steg") || van("bicikli") || van("grill") || van("kornyek") || van("keso") || van("telefon")) le("cim", .6);
    if (van("tobb")) { le("foglalas", .7); le("apartmanok", .6); } if (van("egyej")) { le("foglalas", .7); if ((v.ar || 0) > 3.5) le("egyej", .5); }
    if (van("foglalt")) le("foglalas", .6); if (van("szezon")) le("foglalas", .7); if (van("vegleges")) le("foglalas", .6); if (van("adatok")) { le("foglalas", .5); le("irat", .6); }
    if (van("ido") && /elfoglal/.test(szavak.join(" "))) le("foglalas", .3);
    if (van("LEMOND")) Object.keys(v).forEach((k) => { if (k !== "LEMOND") v[k] *= .45; });
    return { v, t, szavak };
  }
  const rendez = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]);
  function elemez(szoveg) {
    const n = norm(szoveg).replace(/[=!_]/g, " "), szavak = szavai(szoveg); if (n.replace(/ /g, "").length < 2) return { tipus: "ures" };
    for (const [l, sz, tel] of VESZ) if (l.some((k) => kifejezes(szavak, k) >= 1)) return { tipus: "segitseg", szoveg: sz, tel };
    if (szavak.length < 5 && /^(szia|sziasztok|hello|hali|ahoj|szep (napot|estet|delutant|jo)|jo (napot|reggelt|estet)|udv)/.test(n)) return { tipus: "koszon" };
    const { v, t } = pontoz(szoveg), r = rendez(v).filter((x) => x[1] >= 2);
    if (!r.length) {
      const tr = rendez(t).filter((x) => x[1] >= 1.5); if (tr.length) return { tipus: "kerdes", tema: tr[0][0] };
      if (/^(szia|sziasztok|hello|hali|ahoj|szep napot|jo (napot|reggelt|estet)|udv)/.test(n)) return { tipus: "koszon" };
      if (/(koszon|koszi|kosz |hala)/.test(n + " ")) return { tipus: "hala" };
      return { tipus: "nincs" };
    }
    const [a, p] = r[0]; if (a === "LEMOND") return { tipus: "lemondas" };
    const kozel = r.slice(1).filter((x) => x[0] !== "LEMOND" && x[0] !== "NINCS"); if (a === "NINCS") return { tipus: "nincs" };
    if (p < 2.4 || (kozel[0] && kozel[0][1] >= p * .88)) { const l = [a, ...kozel.filter((x) => x[1] >= p * .7).map((x) => x[0])].slice(0, 3); if (l.length > 1) return { tipus: "kerdes", lehet: l }; }
    return { tipus: "valasz", id: a, meg: kozel.filter((x) => x[1] >= p * .6).slice(0, 2).map((x) => x[0]) };
  }
  const K = { elemez, pontoz, S, kifejezes, norm }; if (typeof window !== "undefined") window.ZephyrKapitany = K; if (typeof module !== "undefined") module.exports = K;
})();
