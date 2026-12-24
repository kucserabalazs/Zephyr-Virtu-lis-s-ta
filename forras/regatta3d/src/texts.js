/* Szövegek egy helyen. A játék saját szótárból fordít: SZOTAR[nyelv] = { magyar szöveg: fordítás }. Amíg egy nyelv szótára nincs kész, végig magyarul jelenik meg
   (a weboldal közös szótárában csak néhány általános szó van meg, abból félig idegen, félig magyar képernyők lennének) */
export const SZOTAR = {};
export const T = (s) => { try { const d = window.ZI18N && SZOTAR[ZI18N.lang]; return d && d[s] || s; } catch (e) { return s; } };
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
