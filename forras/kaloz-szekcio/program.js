/* ===== KÉRDEZZE A KAPITÁNYT – előre megírt válaszok (nincs fizetős MI) és a bemutatkozó jelenet – 2026-12-17 ===== */
(() => {
  const $ = (i) => document.getElementById(i), sec = $("kapitany"); if (!sec) return;
  const CATS = [["fogl", "Foglalás"], ["fiz", "Fizetés"], ["erk", "Érkezés"], ["apt", "Apartmanok"], ["baba", "Gyerekekkel"], ["part", "Strand, kert"], ["jatek", "Séta, játékok"]];
  /* gombok a válasz alatt */
  const B = ["Foglalás megnyitása", "book"], TEL = ["+36 20 536 3120", "tel:+36205363120"], INV = ["Mi van az apartmanban?", "../virtualis-seta/?honnan=kezdolap#leltar"], SETA = ["Virtuális séta", "../virtualis-seta/?honnan=kezdolap"], JAT = ["Játékok", "../virtualis-seta/?honnan=kezdolap#jatekok"], PROG = ["Programajánló", "#rendezvenyek"], LAT = ["Látnivalók", "#latnivalok"], BIZT = ["Biztonság", "#biztonsag"], APT = ["Apartmanok", "#apartmanok"];
  /* [téma, kérdés, válasz, kulcsszavak (szótövek), gombok] */
  const QA = [
    ["fogl", "Hogyan foglalhatok?", "Válassza ki az érkezés és a távozás napját, a vendégek számát és az apartmant, majd adja meg az adatait. A szabad apartmant azonnal lefoglalhatja, és rögtön fizethet is. Egyszerűbb, mint horgonyt vetni!", "foglal foglalhat lefoglal foglalas menete hogyan kell szabad", [B]],
    ["fogl", "Mikor végleges a foglalásom?", "A foglalás azonnal rögzül, és a befizetés beérkezésével válik véglegessé. Erről e-mailben küldünk visszaigazolást. Utána már a vitorlát is bonthatja!", "vegleges ervenyes visszaigazol jovahagy megerosit", [B]],
    ["fogl", "Foglalhatok több apartmant?", "Igen, egyszerre több apartmant is foglalhat, akár az összes kiadót. Minden apartmanhoz legalább egy felnőtt vendég szükséges. Egész flottát is szívesen vízre bocsátunk!", "tobb apartman egyszerre egesz haz csoport tarsasag nagyobb baratok", [B]],
    ["fogl", "Milyen adatokat kell megadnom?", "A nevét, a telefonszámát, az e-mail-címét és a számlázási címét kérjük, cégnél a cégnevet és az adószámot is. A többi adat a vendégbejelentő lapra kerül, azt érkezés előtt töltheti ki. Kevés papír, több Balaton!", "adat nev szamlazas szamla ceg adoszam ceges megad", [B]],
    ["fogl", "Foglalható egyetlen éjszaka is?", "Igen, akár egy éjszakára is szívesen látjuk. A foglalóban azonnal látja, melyik nap szabad. Egy éjszaka alatt is lehet jókat álmodni a hullámokról!", "egy ejszaka egyetlen minimum minimalis hetvege ejszakara hany ejszaka", [B]],
    ["fogl", "Mikor vannak nyitva?", "Május 15. és október 15. között várjuk vendégeinket. Télen a ház és a kapitány is szélcsendben pihen.", "szezon nyitva nyitvatartas tel teli honap mettol januar februar marcius aprilis majus junius julius augusztus szeptember oktober november december", [B]],
    ["fogl", "Mi van, ha foglalt az időpontom?", "Ilyenkor a foglaló megmutatja, mikor szabad a kiszemelt apartman, és melyik másik szabad a választott napokon. A szél is fordul néha, a terv is fordulhat!", "foglalt idopont rugalmas masik datum betelt nincs szabad hely", [B]],

    ["fiz", "Hogyan fizethetek?", "Foglaláskor kifizetheti a teljes összeget vagy csak az előleget, a maradékot pedig később, akár a helyszínen. Fizethet átutalással és SZÉP-kártyával, a helyszínen bankkártyával és készpénzzel is. Aranydublont sajnos már nem váltunk!", "fizet fizetes mod bankkartya keszpenz utalas atutalas kartya hogyan", [B]],
    ["fiz", "Mennyi az előleg?", "Az előleg a teljes szállásdíj 30 százaléka. Ha kényelmesebb, a foglaláskor az egész összeget is kifizetheti. A kincsesláda mindkettőnek örül!", "eloleg szazalek mennyi foglalo elore", [B]],
    ["fiz", "Mikor kell fizetnem a maradékot?", "Amikor Önnek kényelmes: érkezés előtt bármikor, vagy legkésőbb érkezéskor a helyszínen. Átutalással, SZÉP-kártyával, bankkártyával vagy készpénzzel is rendezheti.", "maradek fennmarado hatralek mikor fizet erkezeskor helyszin", []],
    ["fiz", "Elfogadják a SZÉP-kártyát?", "Igen, mindhárom kibocsátó SZÉP-kártyáját elfogadjuk: OTP, MBH és K&H. Ez a kártya a kapitánynak kedvesebb, mint egy kincses térkép!", "szep kartya szepkartya otp mbh mkb k&h kh szallashely alszamla", [B]],
    ["fiz", "Mennyibe kerül a szállás?", "Az ár az időponttól, az apartmantól és a létszámtól függ. Adja meg ezeket a foglalóban, és azonnal látja a teljes összeget. A kapitány fejben nem számol, de a foglaló annál ügyesebb!", "ar mennyi mennyibe kerul koltseg dij arak forint", [B]],
    ["fiz", "Van külön költség az áron felül?", "Nincs, az ár mindent tartalmaz. A kerékpárok, a SUP-ok, a grillező és a napozóstég használata is ingyenes. Igazi kalózkincs, és még ásni sem kell érte!", "kulon koltseg idegenforgalmi ado ifa rejtett takaritasi dij felar ingyen tartalmaz benne", [B]],
    ["fiz", "Kapok számlát?", "Igen, minden befizetésről számlát adunk. Ha cégnek kéri, a foglaláskor jelölje be, és adja meg a cégnevet és az adószámot.", "szamla afa ceg nyugta", []],

    ["erk", "Mikor érkezhetek, és meddig maradhatok?", "Érkezni 15:00-tól lehet, távozni 10:00-ig kell. Addig a kapitány fényesre suvickolja Önnek a fedélzetet!", "erkezes tavozas mikor hany ora orakor ido check in checkin checkout kijelentkezes bejelentkezes meddig elfoglal elfoglalni elhagy elhagyni szobat atvenni", []],
    ["erk", "Mi van, ha későn érkezem?", "A késői érkezés sem gond. A pontos tudnivalókat a foglalás után e-mailben elküldjük Önnek. A kapitány amúgy is éjszakai bagoly!", "keso kesoi kesn este ejjel ejszaka kulcs kulcsatadas atvetel", [TEL]],
    ["erk", "Érkezhetek korábban?", "Ha 15:00 előtt érkezne, vagy 10:00 után távozna, kérem, egyeztesse velünk telefonon. Ha a menetrend engedi, kikötünk hamarabb!", "korabban elobb hamarabb kesobb tavozas csomag csomagmegorzes", [TEL]],
    ["erk", "Van parkoló?", "Igen, hat parkolóhelyünk van: kettő az épület előtt, négy a hátsó udvarban. Az Ön járgánya is biztonságban kiköthet nálunk!", "parkolo parkolas parkolni auto kocsi garazs parkolohely autoval autonk", []],
    ["erk", "Hol található a ház?", "Zamárdiban várjuk, a Gáspár András utca 58. alatt, néhány lépésre a Balatontól. A falábammal is gyorsan odaérek!", "cim hol utca zamardi terkep megkozelites talalhato hely", [["Útvonal a térképen", "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("Zamárdi, Gáspár András utca 58.")]]],
    ["erk", "Milyen iratot vigyek magammal?", "Minden vendégnek, a gyermekeknek és a kisbabáknak is, fényképes igazolvány szükséges. A kapitány is mindig magánál tartja a sajátját, a kalapja alatt!", "irat igazolvany szemelyi okmany utlevel dokumentum papir viza baba", []],
    ["erk", "Hozhatok háziállatot?", "Háziállatot sajnos nem tudunk fogadni. Még a papagájom is az otthoni kikötőben maradt!", "haziallat kutya macska allat kisallat kutyabarat eb", []],

    ["apt", "Milyen apartmanok közül választhatok?", "Öt kiadó apartman várja: a Korvett, a Fregatt és a Schooner négyfős, a Dingi és a Kalóz kétfős. A Kalóz nevűre különösen büszke vagyok!", "apartman melyik valaszt korvett fregatt schooner dingi kaloz hany fo ferohely letszam szemely meret", [APT, B]],
    ["apt", "Melyikben van külön hálószoba?", "A négyfős apartmanokban: a Korvettben, a Fregattban és a Schoonerben. A Dingi és a Kalóz egyterű, barátságos kajüt két főre.", "haloszoba kulon szoba halo csaladi studio egyteru", [APT]],
    ["apt", "Melyik van a földszinten?", "A földszinten a Korvett, a Dingi és a Schooner található, az emeleten a Fregatt és a Kalóz. Oda lépcső vezet, amit a falábammal is vidáman megmászom!", "foldszint emelet lepcso fent lent akadalymentes kerekesszek mozgasserult", [APT]],
    ["apt", "Van klíma?", "Igen, mindegyik apartmanban van klíma, hűt és fűt is. Trópusi melegben is hűvös fejjel kormányozhat!", "klima legkondi legkondicionalo hutes futes meleg hideg futheto", [INV]],
    ["apt", "Van wifi és tévé?", "Igen, ingyenes wifi és tévé is van minden apartmanban. A palackposta mellett ez is megbízható!", "wifi internet net teve tv televizio csatorna", [INV]],
    ["apt", "Van ágynemű és törölköző?", "Igen, minden vendégünknek bekészítünk ágyneműt és törölközőt. Vászonvitorlával nem kell takaróznia!", "agynemu torolkozo takaro parna paplan lepedo huzat", [INV]],
    ["apt", "Milyen a konyha felszerelése?", "Van főzőlap, mikrohullámú sütő, hűtőszekrény, kávéfőző, vízforraló, kenyérpirító, edények és étkészlet. A hajószakács is megirigyelné!", "konyha fozes fozni edeny tanyer huto mikro kavefozo kave vizforralo tuzhely fozolap pirito", [INV]],
    ["apt", "Melyikben van mosógép?", "A Korvettben, a Fregattban és a Schoonerben van mosógép. A csíkos ingem is ott lett ilyen szép tiszta!", "mosogep mosas mosni ruhaszarito szarito ruha", [INV]],
    ["apt", "Van hajszárító és vasaló?", "Hajszárító minden apartmanban van, vasalót vasalódeszkával kérésre adunk. Egy rendes kalóz haja és inge is rendben van!", "hajszarito vasalo vasalodeszka haj mixer", [INV]],
    ["apt", "Szabad dohányozni?", "Az apartmanokban nem, a teraszokon és az udvaron igen. Ez az elektromos cigarettára is vonatkozik. A pipámat én is kint gyújtom meg!", "dohany cigaretta cigi dohanyzas dohanyozni fust", []],

    ["baba", "Kaphatunk babaágyat?", "Igen, kérésre babaágyat és gyermekágyneműt is adunk, külön díj nélkül. A legkisebb matrózok is kényelmesen horgonyozhatnak le!", "babaagy kisagy baba csecsemo gyerekagy gyermekagynemu utazoagy", [INV]],
    ["baba", "Van etetőszék?", "Igen, két etetőszékünk van: egy a földszinten, egy az emeleten. Kapitányi szavamra, a pépes ebéd nálunk is ünnep!", "etetoszek baba eves", [INV]],
    ["baba", "Van babafürdető és pelenkázó?", "Igen, felfújható babafürdető és pelenkázó is van a házban. A fürdetés nálunk vihar nélkül, vidám pancsolással zajlik!", "babafurdeto pelenkazo pelenka kad furdetes baba", [INV]],
    ["baba", "Hol játszhatnak a gyerekek?", "Balra indulva néhány lépésre játszóteres, éttermes strandot talál. Esős napokra itt vannak a weboldal játékai. Kis matrózok, sorakozó!", "jatszoter gyerek gyermek jatszani unoka csalad", [JAT]],

    ["part", "Milyen messze van a strand?", "Jobbra indulva egy csendes kis strand, balra egy játszóteres, éttermes strand vár, mindkettő néhány lépésre. A Zamárdi nagystrand balra kerékpárral úgy öt perc.", "strand messze tavolsag part viz balaton furdes furodni nagystrand", []],
    ["part", "Mi az a privát napozóstég?", "Egy nagy napozóstég a vízben, amelyet csak a Zephyr vendégei használhatnak, ingyen. Sekély vízben, besétálva érhető el, és napernyő is van rajta. Kérem, lépjen óvatosan, mert csúszós lehet!", "steg napozo napozosteg privat napernyo sajat", [SETA]],
    ["part", "Használhatunk kerékpárt és SUP-ot?", "Igen, a kerékpárok és a SUP-ok az udvar hátsó részében várják, és ingyen használhatja őket. Használat után, kérem, tegye vissza a helyükre. Evezzen bátran, a nádas csak integet!", "kerekpar bicikli bringa sup evez evezos kolcsonzo deszka", []],
    ["part", "Lehet grillezni, bográcsozni?", "Igen, a hátsó udvarban kerti grillező és konyha várja, grilleszközökkel együtt, ingyen. Bográcsot és faszenet kérésre adunk, a faszenet kérjük, utólag pótolja. A kíváncsi sirályokért nem vállalok felelősséget!", "grill grillez bogracs suto sutogetes faszen szalonna kert udvar kerti", []],
    ["part", "Van mentőmellény?", "Igen, a mentőmellények ki vannak készítve, bármelyik vendégünk ingyen elviheti. Kapitányi szabály: előbb a mellény, aztán a csobbanás!", "mentomelleny melleny uszas uszni biztonsag", [BIZT]],
    ["part", "Mit tegyek viharjelzéskor?", "Ha villogni kezd a viharjelző, kérem, induljon azonnal a part felé. Másodfokú jelzésnél fürdeni és vízre szállni is tilos. Ilyenkor a legbátrabb kalóz is a parton fütyörészik!", "vihar viharjelzes villog szel veszely idojaras", [BIZT]],
    ["part", "Mit nézzünk meg a környéken?", "Kerékpárral felkerekezhet a Kőhegyi kilátóhoz, és Zamárdi nyugati végén megnézheti a Szamárkövet. A friss programokat a rendezvények között találja. Csak egy jó adag kíváncsiság kell hozzá!", "kornyek latnivalo program kirandulas kilato szamarko rendezveny fesztival koncert tihany nezni", [PROG, LAT]],

    ["jatek", "Megnézhetem előre az apartmanokat?", "Igen, a virtuális sétában valódi fotókon járhatja be a házat, az apartmanokat és a kertet, egészen a napozóstégig. Telefonon és számítógépen is működik. Ehhez még faláb sem kell!", "virtualis seta kep foto megnez elore bejar panorama 360", [SETA]],
    ["jatek", "Működik VR-szemüveggel?", "Igen, a virtuális séta Meta Quest szemüvegben is bejárható. Ott a legszebb az élmény, és még a falábam sem nyikorog közben!", "vr szemuveg quest meta", [SETA]],
    ["jatek", "Milyen játékok vannak?", "Vitorlásverseny, vitorlás sakk, Balatoni Vitorlás Mahjong, pizza a kacsáknak és mentőövdobás. Kis és nagy matrózoknak is jut kihívás!", "jatek jatszani sakk mahjong verseny vitorlas regatta pizza kacsa", [JAT]]
  ];
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9&]+/g, " ").trim();
  const STOP = new Set("a az egy es is van vannak volt lesz hogy mi mit ki de ha nem igen kell lehet lehetseges szeretnek szeretnenk tudok tudunk maguknal onoknel onok nalatok ott itt milyen mennyi hogyan mikor hol melyik mar meg csak minden nekunk nekem ezt azt erre arra kaphatunk kapunk kapok kerek kerem koszonom szia hello jo napot vagy".split(" "));
  const KW = QA.map((q) => ({ k: norm(q[3]).split(" ").filter((w) => !STOP.has(w)), t: norm(q[1]).split(" ").filter((w) => w.length > 2 && !STOP.has(w)) }));
  const hit = (a, b) => { if (a === b) return 3; const n = Math.min(a.length, b.length); if (n >= 4 && (a.startsWith(b) || b.startsWith(a))) return 2.4; let i = 0; while (i < n && a[i] === b[i]) i++; return i >= 5 && i >= Math.max(a.length, b.length) * .6 ? 1.8 : 0; };
  function search(txt) {
    const full = norm(txt), w = full.split(" ").filter((x) => x && !STOP.has(x));
    return KW.map((e, i) => { let s = 0; w.forEach((x) => { s += Math.max(0, ...e.k.map((k) => hit(x, k)), ...e.t.map((k) => hit(x, k) * .9)); }); if (norm(QA[i][1]) === full) s += 50; return [s, i]; }).filter((x) => x[0] >= 1.8).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  }
  const HELLO = ["Ahoj, kedves Vendég! Kérdezzen bátran, a tollas kalapom alatt sok válasz lapul.", "Hajó, hó! Isten hozta a Zephyr fedélzetén. Miben lehetek a szolgálatára?", "Ahoj! Öt apartmanunk várja Önt. Válasszon egy kérdést, vagy írja be a sajátját!"];
  const NOPE = ["Erre most nincs válasz a hajónaplómban. Kérem, hívja a szállásadót, ő biztosan tudja! Egy jó kapitány tudja, mikor kell a révkalauzt hívni.", "Ebben a szállásadó segít Önnek a legbiztosabban, kérem, hívja telefonon. Én addig fényesítem a távcsövemet.", "A kapitány térképén ez a sziget még fehér folt! Kérem, kérdezze meg telefonon a szállásadót."];
  const bub = $("zkBub"), txt = $("zkTxt"), you = $("zkYou"), act = $("zkAct"), stage = $("zkStage"), pir = $("zkPirate"), hum = $("zkHuman"), knock = $("zkKnock"), qs = $("zkQs"), cats = $("zkCats");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; let talkT = 0, nopeI = 0, cat = "fogl", cur = -1;
  function say(t, o) {
    o = o || {}; txt.textContent = t; you.hidden = !o.you; you.textContent = o.you || ""; act.textContent = "";
    (o.act || []).forEach(([l, u], i) => { let e; if (u === "book") { e = document.createElement("button"); e.type = "button"; e.setAttribute("data-book", ""); } else if (typeof u === "number") { e = document.createElement("button"); e.type = "button"; e.onclick = () => answer(u); } else { e = document.createElement("a"); e.href = u; if (/^https/.test(u)) { e.target = "_blank"; e.rel = "noopener"; } } if (i) e.className = "alt"; e.textContent = l; act.appendChild(e); });
    bub.classList.remove("pop"); void bub.offsetWidth; bub.classList.add("pop");
    clearTimeout(talkT); if (!o.mute) { pir.classList.add("zk-talk"); talkT = setTimeout(() => pir.classList.remove("zk-talk"), Math.min(6500, 900 + t.length * 34)); }
  }
  function bubView() { const r = bub.getBoundingClientRect(); if (innerWidth <= 700 && (r.top < 70 || r.bottom > innerHeight)) bub.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }); }
  function answer(i, typed) { endScene(); cur = i; const q = QA[i]; if (q[0] !== cat) { cat = q[0]; paint(); } else mark(); say(q[2], { you: typed || q[1], act: q[4] }); bubView(); }
  function mark() { qs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.i === cur)); }
  function paint() {
    cats.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.c === cat ? "true" : "false")); qs.textContent = "";
    QA.forEach((q, i) => { if (q[0] !== cat) return; const b = document.createElement("button"); b.type = "button"; b.dataset.i = i; b.textContent = q[1]; b.onclick = () => answer(i); qs.appendChild(b); }); mark();
  }
  CATS.forEach(([c, n]) => { const b = document.createElement("button"); b.type = "button"; b.dataset.c = c; b.setAttribute("role", "tab"); b.textContent = n; b.onclick = () => { cat = c; paint(); if (cats.scrollWidth > cats.clientWidth) cats.scrollTo({ left: b.offsetLeft - cats.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); }; cats.appendChild(b); });
  $("zkAsk").addEventListener("submit", (e) => {
    e.preventDefault(); const inp = $("zkIn"), v = inp.value.trim(); if (!v) { inp.focus(); return; } inp.value = ""; if (innerWidth <= 700) inp.blur(); const n = norm(v);
    if (/lemond|visszamond|\btorol(?!ko)|torles|torlom|modosit|storno|visszajar|visszater/.test(n)) { endScene(); cur = -1; mark(); say("A foglalás lemondásáról és módosításáról kérem, hívja közvetlenül a szállásadót. Ezt ő tudja Önnek pontosan elmondani.", { you: v, act: [TEL] }); bubView(); return; }
    if (/^(szia|hello|ahoj|jo napot|jo reggelt|jo estet|udv|udvozlom)\b/.test(n) && n.split(" ").length < 4) { endScene(); say(HELLO[1], { you: v }); bubView(); return; }
    const r = search(v); if (!r.length) { endScene(); cur = -1; mark(); say(NOPE[nopeI++ % NOPE.length], { you: v, act: [TEL] }); bubView(); return; }
    if (r.length > 1 && r[0][0] < 2 ) { endScene(); cur = -1; mark(); say("Nem vagyok benne biztos, hogy jól hallottam a hullámoktól. Ezek közül melyikre gondolt?", { you: v, act: r.slice(0, 3).map((x) => [QA[x[1]][1], x[1]]) }); bubView(); return; }
    answer(r[0][1], v);
  });

  /* ---- a bemutatkozó jelenet: ép emberként besétál, rájön, hogy otthon maradt a felszerelése, kimegy, és kalózként tér vissza ---- */
  let run = 0, raf = 0;
  const frame = (f) => { hum.style.backgroundPosition = (f % 10) / 9 * 100 + "% " + Math.floor(f / 10) / 4 * 100 + "%"; };
  function endScene() { if (!run) return; run = 0; cancelAnimationFrame(raf); stage.classList.remove("zk-playing"); hum.hidden = true; pir.hidden = false; knock.classList.remove("on"); ["--x", "--y", "--r"].forEach((p) => pir.style.removeProperty(p)); }
  function scene() {
    endScene(); const id = run = Date.now() + Math.random(); stage.classList.add("zk-playing");
    const W = stage.clientWidth, hh = hum.offsetHeight || (innerWidth <= 700 ? 291 : 448), off = W / 2 + hh * .34, v = hh * .56, walkIn = off / v * 1000, walkOut = (off) / v * 1000, pIn = off / (hh * .42) * 1000;
    pir.hidden = true; pir.classList.remove("zk-talk"); hum.hidden = false; hum.style.setProperty("--x", -off + "px"); frame(0); say("…", { mute: true });
    const T = {}; let t = 250; T.in = t; t += walkIn; T.front = t; t += 420; T.up = t + 700; t = T.up + 420; T.a = t; t += 3000; T.b = t; t += 2900; T.c = t; t += 1900; T.turn = t; t += 360; T.out = t; t += walkOut; T.k = t + 500; T.p = T.k + 1500; T.end = T.p + pIn; let said = 0; const t0 = performance.now();
    const line = (n, s) => { if (said < n) { said = n; say(s, { mute: true }); } };
    (function step(now) {
      if (run !== id) return; const e = now - t0, wf = (ms) => Math.floor(ms / 1350 * 20) % 20;
      if (e < T.in) { /* vár */ }
      else if (e < T.front) { hum.style.setProperty("--x", -off + (e - T.in) / 1000 * v + "px"); frame(wf(e - T.in)); }
      else if (e < T.turn) {
        hum.style.setProperty("--x", "0px"); const d = e - T.front;
        if (d < 130) frame(40); else if (d < 260) frame(41); else if (e < T.up) frame(42); else if (e < T.up + 110) frame(43); else if (e < T.up + 220) frame(44); else if (e < T.b) frame(45);
        else if (e < T.b + 120) frame(44); else if (e < T.b + 900) frame(46); else if (e < T.b + 1700) frame(47); else frame(42);
        if (e > T.a) line(1, "Úristen! Elfelejtettem a felszerelésemet!"); if (e > T.b) line(2, "Biztos sokat ittam tegnap…"); if (e > T.c) line(3, "Egy pillanat türelmet kérek, mindjárt jövök!");
      }
      else if (e < T.out) { frame(e < T.turn + 180 ? 48 : 49); }
      else if (e < T.k - 500) { hum.style.setProperty("--x", -(e - T.out) / 1000 * v + "px"); frame(20 + wf(e - T.out)); }
      else if (e < T.p) { hum.hidden = true; if (e > T.k) { knock.textContent = "Kopp…"; knock.classList.add("on"); } if (e > T.k + 620) knock.textContent = "Kopp… kopp…"; }
      else if (e < T.end) {
        if (pir.hidden) { pir.hidden = false; } if (e > T.p + 900) knock.classList.remove("on"); const q = (e - T.p) / 620, ph = q % 1, peg = Math.floor(q) % 2;   /* faláb – csizma – faláb… */
        pir.style.setProperty("--x", -off * (1 - (Math.floor(q) + (1 - Math.cos(Math.PI * ph)) / 2) * 620 / pIn) + "px"); pir.style.setProperty("--y", -Math.sin(Math.PI * ph) * hh * (peg ? .012 : .03) + "px"); pir.style.setProperty("--r", (peg ? -1 : 1) * Math.sin(Math.PI * ph) * 4.2 + "deg");
      }
      else { endScene(); say("Na, így már más! " + HELLO[0]); return; }
      raf = requestAnimationFrame(step);
    })(performance.now());
  }
  paint(); say(HELLO[0], { mute: true }); $("zkAgain").onclick = scene;
  if (calm || !("IntersectionObserver" in window)) return;
  const img = new Image(); let ready = false, vis = false, done = false; const go = () => { if (ready && vis && !done && cur < 0) { done = true; scene(); } };
  new IntersectionObserver((l, o) => { if (l.some((x) => x.isIntersecting)) { o.disconnect(); img.onload = () => { ready = true; go(); }; img.src = getComputedStyle(hum).backgroundImage.replace(/^url\(["']?|["']?\)$/g, ""); } }, { rootMargin: "900px" }).observe(stage);
  new IntersectionObserver((l) => { vis = l[l.length - 1].intersectionRatio > .55; go(); if (!vis && run) endScene(), say(HELLO[0], { mute: true }); }, { threshold: [0, .56, .9] }).observe(stage);
})();
