/* ugyanaz, mint a proba-keret.js, angolul és németül; a vészjelzés itt mindig hiba */
const K=globalThis.ZephyrKapitany=require("./agy.js");for(const n of["en","de","zz-gyakori"])require("./nyelvek/"+n+".js");require("./elsosegely.js");require("./tudas.js");const E=require("./elo.js");
const D={en:[["Where can I buy #?","Where can I get #?","Where do they sell #?","Where can we find #?","I would like to buy #","where to buy # ?"],`a ferry ticket|kompjegy
a ticket for the ferry|kompjegy
a ticket to Tihany|kompjegy
a boat ticket|hajo
a train ticket|vonat
bus tickets|vonat
a fishing licence|t:horgaszjegy
a fishing permit|t:horgaszjegy
festival tickets|t:fesztival
Balaton Sound tickets|t:fesztival
a motorway vignette|t:matrica
bread|bolt
milk|bolt
some fruit|bolt
vegetables|bolt
beer|bolt
wine|bolt
meat|bolt
sunscreen|bolt,patika
mosquito spray|bolt,t:szunyog
nappies|bolt
baby food|bolt
a newspaper|bolt
souvenirs|bolt
an air mattress|bolt
charcoal|grill,bolt,t:faszen
medicine|patika
painkillers|patika
pizza|etterem
ice cream|etterem
lunch|etterem
dinner|etterem
petrol|terkep
stamps|terkep
cigarettes|terkep,bolt,dohany
cash|terkep`],de:[["Wo kann ich # kaufen?","Wo bekomme ich #?","Wo gibt es #?","Wo kann man # kaufen?","Ich möchte # kaufen","wo finde ich # ?"],`ein Fährticket|kompjegy
eine Fahrkarte für die Fähre|kompjegy
Tickets für die Fähre|kompjegy
eine Schiffskarte|hajo
eine Zugfahrkarte|vonat
ein Busticket|vonat
einen Angelschein|t:horgaszjegy
eine Angelkarte|t:horgaszjegy
Festivaltickets|t:fesztival
Karten für Balaton Sound|t:fesztival
eine Autobahnvignette|t:matrica
Brot|bolt
Milch|bolt
Obst|bolt
Gemüse|bolt
Bier|bolt
Wein|bolt
Fleisch|bolt
Sonnencreme|bolt,patika
Mückenspray|bolt,t:szunyog
Windeln|bolt
Babynahrung|bolt
eine Zeitung|bolt
Souvenirs|bolt
eine Luftmatratze|bolt
Holzkohle|grill,bolt,t:faszen
Medikamente|patika
Schmerzmittel|patika
Pizza|etterem
Mittagessen|etterem
Abendessen|etterem
Benzin|terkep
Briefmarken|terkep
Zigaretten|terkep,bolt,dohany
Bargeld|terkep,fizetes`]};
for(const ny in D){let n=0,jo=0;const R=[];for(const l of D[ny][1].split("\n")){const[t,e]=l.split("|");for(const f of D[ny][0]){n++;const q=f.replace("#",t),r=K.elemez(q,"hu"),x=!r.vetel&&r.tipus!=="segitseg"&&E.mi(q,r.nyelv),k=x?["elo:"+x]:r.tipus==="tudas"?r.ids.map(a=>"t:"+a):r.tipus==="segitseg"?["VÉSZ:"+r.id]:r.tipus==="valasz"?[r.id]:r.lehet||[r.tipus];if(k.some(a=>e.split(",").includes(a)))jo++;else R.push(q+" → "+(r.nyelv!==ny?r.nyelv+" ":"")+k.join("+"))}}console.log(ny,jo+"/"+n);console.log("  "+R.slice(0,60).join("\n  "))}
