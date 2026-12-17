/* témák × szokásos kérdésformák: ugyanazt a dolgot bárhogy kérdezik, a saját válaszát kell adnia. Sor: tárgyeset | alanyeset | jó azonosítók */
const K=globalThis.ZephyrKapitany=require("./agy.js");for(const n of["en","de","zz-gyakori"])require("./nyelvek/"+n+".js");require("./elsosegely.js");require("./tudas.js");const E=require("./elo.js");
const T=`kompjegyet|kompjegy|kompjegy
jegyet a kompra|jegy a kompra|kompjegy
jegyet Tihanyba|jegy Tihanyba|kompjegy,komp
hajójegyet|hajójegy|hajo,kompjegy
jegyet a sétahajóra|jegy a sétahajóra|hajo
vonatjegyet|vonatjegy|vonat
buszjegyet|buszjegy|vonat
horgászjegyet|horgászjegy|t:horgaszjegy
területi jegyet|területi jegy|t:horgaszjegy
autópálya-matricát|autópálya-matrica|t:matrica
kenyeret|kenyér|bolt
tejet|tej|bolt
élelmiszert|élelmiszer|bolt
zöldséget|zöldség|bolt,piac
gyümölcsöt|gyümölcs|bolt,piac
halat|hal|etterem,bolt
húst|hús|bolt
sört|sör|bolt
bort|bor|bolt,etterem
jeget|jég|bolt
faszenet|faszén|grill,bolt,t:faszen
gyógyszert|gyógyszer|patika
lázcsillapítót|lázcsillapító|patika,s:laz
naptejet|naptej|patika,bolt,t:naptej
szúnyogirtót|szúnyogirtó|patika,bolt,t:szunyog
pelenkát|pelenka|patika,bolt,babafurdeto
bébiételt|bébiétel|patika,bolt
cigarettát|cigaretta|terkep,bolt
fagyit|fagyi|etterem
lángost|lángos|etterem
pizzát|pizza|etterem
kávét|kávé|etterem,t:kave,t:kavefozo
reggelit|reggeli|reggeli
ebédet|ebéd|etterem
vacsorát|vacsora|etterem
bélyeget|bélyeg|terkep
benzint|benzin|terkep
készpénzt|készpénz|terkep,t:penzvalto,fizetes
forintot|forint|t:penzvalto,terkep
újságot|újság|bolt
ajándékot|ajándék|bolt,t:utalvany
szuvenírt|szuvenír|bolt
gumimatracot|gumimatrac|bolt
strandjegyet|strandjegy|t:strandbelepo,strand
strandbelépőt|strandbelépő|t:strandbelepo,strand
fesztiváljegyet|fesztiváljegy|t:fesztival
jegyet a Balaton Soundra|jegy a Balaton Soundra|t:fesztival
belépőt a kalandparkba|belépő a kalandparkba|t:kalandpark
jegyet a múzeumba|jegy a múzeumba|t:muzeum`.split("\n").map(l=>l.split("|"));
const F=[["Hol tudok # venni ?",0],["Hol tudok # vásárolni?",0],["Hol lehet # kapni?",0],["Hol lehet # venni?",0],["Hol kapok #?",0],["Hol vehetek #?",0],["Hol tudunk # szerezni?",0],["hol lehet # váltani",0,/jegy/],["Szeretnék # venni",0],["Hol árulnak #?",0],["Hol van #?",1],["Mennyibe kerül a #?",1],["Mennyi a #?",1,/jegy|matrica|belépő/],["Hol váltsak #?",0,/jegy/],["Kell venni #?",0,/jegy|matrica/]];
let n=0,jo=0;const R={};for(const[t,a,e]of T)for(const[f,i,c]of F){if(c&&!c.test(t))continue;if(/^(Mennyibe|Mennyi)/.test(f)&&/^(bolt|etterem|terkep|patika)/.test(e))continue;n++;const q=f.replace("#",i?a:t),r=K.elemez(q,"hu"),l=!r.vetel&&r.tipus!=="segitseg"&&E.mi(q,"hu"),k=l?["elo:"+l]:r.tipus==="tudas"?r.ids.map(x=>"t:"+x):r.tipus==="segitseg"?["s:"+r.id]:r.tipus==="valasz"?[r.id]:r.tipus==="kerdes"&&r.lehet?r.lehet:[r.tipus];if(k.some(x=>e.split(",").includes(x)))jo++;else(R[t]=R[t]||[]).push(q+" → "+(r.tipus==="kerdes"?"?":"")+k.join("+"))}
console.log("keretpróba",jo+"/"+n);for(const t in R)console.log(" ",R[t].slice(0,process.argv[2]?99:4).join(" · "),R[t].length>4?"(+"+(R[t].length-4)+")":"")
