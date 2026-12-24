/* Szövegek egy helyen. Az idegen nyelvű szótár (img/regatta3d/nyelv/xx.json: a KULCS sorrendjében álló lista) a játék indulása előtt töltődik le, csak a látogató nyelvén;
   ha nem érhető el, a játék végig magyar. Szövegek gyűjtése, ellenőrzése: eszkozok/szotar.py */
import KULCS from "./kulcs.json";
let D = null, L = "hu";
export const lang = () => L;
export async function loadLang(env) { D = null; L = "hu"; const l = window.ZI18N && ZI18N.lang; if (!l || l === "hu") return; for (let k = 0; k < 2 && !D; k++) try { const r = await fetch(env.src("img/regatta3d/nyelv/" + l + ".json") + "?v=1"), q = r.ok && await r.json(); if (q && q.length === KULCS.length) { const d = {}; KULCS.forEach((x, i) => { d[x] = q[i]; }); D = d; L = l; } } catch (e) {} }
export const T = (s) => { if (!D || !s) return s; if (s in D) return D[s]; if (window.__rgh) window.__rgh.add(s); return s; };
/* sorszámozott szöveg: magyarul „3. hely”; máshol a fordításban a # a szám helye, a #o az angol sorszámnév */
const ord = (n) => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
export const Nth = (n, k) => { if (!D) return n + ". " + k; const t = T(k); return t.includes("#") ? t.replace("#o", ord(+n || 0)).replace("#", n) : n + ". " + t; };
export const nextMark = (n) => D ? T("@next").replace("#", n) : (/^[15](\D|$)/.test(n) ? "Következik az " : "Következik a ") + n + ". bója";
export const certLine = (a, b, c) => D ? T("@cert").replace("#a", a).replace("#b", b).replace("#c", c) : `${a} hajós mezőnyben, ${[1, 5].includes(b) ? "az" : "a"} ${b}. pályán: ${c}`;
/* szabályok: [név, magyarázat] */
export const RULE = {
  10: ["Ellentétes csapáson", "A balcsapáson haladó hajó tér ki a jobbcsapáson haladó elől."],
  11: ["Azonos csapáson, fedésben", "A szél felőli hajó tér ki a szél alatti elől."],
  12: ["Azonos csapáson, fedés nélkül", "A hátul haladó hajó tér ki az előtte haladó elől."],
  13: ["Fordulás közben", "Aki átfordul a szélen, az új csapáson élesre érésig mindenki elől kitér."],
  15: ["Útjog szerzése", "Aki most szerezte meg az útjogot, először helyet ad a másiknak a kitérésre."],
  16: ["Irányváltoztatás", "Az útjogos hajó sem fordulhat rá a másikra úgy, hogy az ne tudjon kitérni."],
  18: ["Hely a bójánál", "A bója 3 hajóhosszas körzetében a külső vagy hátsó hajó helyet ad a belsőnek."],
  21: ["Büntetőforduló, korai rajt", "Aki büntetőfordulót tesz vagy korai rajt után visszatér, kitér a többiek elől."],
  23: ["Befutás után", "Aki már befutott, nem zavarhatja a még versenyzőket."],
  28: ["A pálya teljesítése", "Minden bóját sorrendben, a megadott oldalról teljesen meg kell kerülni. Aki hibázik, visszamehet és kijavíthatja, de a befutója csak így érvényes."],
  31: ["A bója érintése", "Rajt előtt a rajtvonal két végéhez, utána annak a szakasznak a bójáihoz nem szabad hozzáérni, amelyen éppen vitorlázol."]
};
export const HAIL = { 10: "Jobbcsapás!", 11: "Szél alatt vagyok!", 12: "Elöl vagyok!", 13: "Még fordulsz, térj ki!", 15: "Helyet kérek!", 16: "Tartsd az irányt!", 18: "Helyet a bójánál!", 21: "Térj ki!", 23: "Térj ki!" };
export const POINT = (a, side, ez) => a < 30 ? ["Szélben állsz!", "Fordulj ki a szélből!"] : a < 56 ? ["Cirkálás", side > 0 ? "jobbcsapás" : "balcsapás"] : a < 78 ? ["Éles félszél", side > 0 ? "jobbcsapás" : "balcsapás"] : a < 104 ? ["Félszél", side > 0 ? "jobbcsapás" : "balcsapás"] : a < 150 ? ["Raum", side > 0 ? "jobbcsapás" : "balcsapás"] : ["Hátszél", side > 0 ? "jobbcsapás" : "balcsapás"];
export const SAILN = { fel: "cirkálás", le: "hátszél" };
