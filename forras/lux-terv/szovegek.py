#!/usr/bin/env python3
"""2026-12-23 (Balázs): „4 fős családi apartman”, „2 fős stúdió apartman”, „Földszinti / Emeleti apartman” – fordítások 24 nyelven.
python3 -I szovegek.py <nyelv mappa>   ({#} = szám)"""
import json, sys
K = ["{#} fős családi apartman", "{#} fős stúdió apartman", "Földszinti apartman", "Emeleti apartman", "{#}. apartman"]
T = {
 "hu": K,
 "en": ["Family apartment for {#}", "Studio apartment for {#}", "Ground-floor apartment", "Upstairs apartment", "Apartment {#}"],
 "de": ["Familienapartment für {#} Personen", "Studioapartment für {#} Personen", "Apartment im Erdgeschoss", "Apartment im Obergeschoss", "Apartment {#}"],
 "fr": ["Appartement familial pour {#} personnes", "Studio pour {#} personnes", "Appartement au rez-de-chaussée", "Appartement à l’étage", "Appartement {#}"],
 "es": ["Apartamento familiar para {#} personas", "Apartamento estudio para {#} personas", "Apartamento en planta baja", "Apartamento en la planta alta", "Apartamento {#}"],
 "it": ["Appartamento familiare per {#} persone", "Monolocale per {#} persone", "Appartamento al piano terra", "Appartamento al piano superiore", "Appartamento {#}"],
 "pt": ["Apartamento familiar para {#} pessoas", "Apartamento estúdio para {#} pessoas", "Apartamento no rés-do-chão", "Apartamento no piso superior", "Apartamento {#}"],
 "nl": ["Familieappartement voor {#} personen", "Studio-appartement voor {#} personen", "Appartement op de begane grond", "Appartement op de verdieping", "Appartement {#}"],
 "pl": ["Apartament rodzinny dla {#} osób", "Apartament typu studio dla {#} osób", "Apartament na parterze", "Apartament na piętrze", "Apartament {#}"],
 "cs": ["Rodinný apartmán pro {#} osoby", "Studiový apartmán pro {#} osoby", "Apartmán v přízemí", "Apartmán v patře", "{#}. apartmán"],
 "sk": ["Rodinný apartmán pre {#} osoby", "Štúdiový apartmán pre {#} osoby", "Apartmán na prízemí", "Apartmán na poschodí", "{#}. apartmán"],
 "hr": ["Obiteljski apartman za {#} osobe", "Studio apartman za {#} osobe", "Apartman u prizemlju", "Apartman na katu", "{#}. apartman"],
 "ro": ["Apartament familial pentru {#} persoane", "Apartament studio pentru {#} persoane", "Apartament la parter", "Apartament la etaj", "Apartamentul {#}"],
 "ru": ["Семейный апартамент на {#} чел.", "Апартамент-студия на {#} чел.", "Апартамент на первом этаже", "Апартамент на верхнем этаже", "Апартамент {#}"],
 "tr": ["{#} kişilik aile dairesi", "{#} kişilik stüdyo daire", "Zemin kat dairesi", "Üst kat dairesi", "{#}. daire"],
 "ar": ["شقة عائلية تتسع لـ {#} أشخاص", "شقة استوديو لعدد {#} من الأشخاص", "شقة في الطابق الأرضي", "شقة في الطابق العلوي", "الشقة {#}"],
 "ur": ["{#} افراد کا خاندانی اپارٹمنٹ", "{#} افراد کا اسٹوڈیو اپارٹمنٹ", "زمینی منزل کا اپارٹمنٹ", "اوپری منزل کا اپارٹمنٹ", "اپارٹمنٹ نمبر {#}"],
 "hi": ["{#} व्यक्तियों का पारिवारिक अपार्टमेंट", "{#} व्यक्तियों का स्टूडियो अपार्टमेंट", "भूतल का अपार्टमेंट", "ऊपरी मंज़िल का अपार्टमेंट", "अपार्टमेंट {#}"],
 "bn": ["{#} জনের পারিবারিক অ্যাপার্টমেন্ট", "{#} জনের স্টুডিও অ্যাপার্টমেন্ট", "নিচতলার অ্যাপার্টমেন্ট", "ওপরতলার অ্যাপার্টমেন্ট", "{#} নং অ্যাপার্টমেন্ট"],
 "id": ["Apartemen keluarga untuk {#} orang", "Apartemen studio untuk {#} orang", "Apartemen lantai dasar", "Apartemen lantai atas", "Apartemen {#}"],
 "vi": ["Căn hộ gia đình cho {#} người", "Căn hộ studio cho {#} người", "Căn hộ tầng trệt", "Căn hộ tầng trên", "Căn hộ số {#}"],
 "ja": ["{#}名用ファミリーアパートメント", "{#}名用スタジオアパートメント", "1階のアパートメント", "2階のアパートメント", "アパートメント{#}"],
 "ko": ["{#}인용 가족 아파트먼트", "{#}인용 스튜디오 아파트먼트", "1층 아파트먼트", "2층 아파트먼트", "{#}번 아파트먼트"],
 "zh": ["{#}人家庭公寓", "{#}人开间公寓", "一楼公寓", "楼上公寓", "{#}号公寓"],
}
D = sys.argv[1]; n = 0
for k, v in T.items():
    f = f"{D}/{k}.json"; d = json.load(open(f, encoding="utf-8")); v = dict(zip(K, v)); d.update(v)
    t = "{\n" + ",\n".join(" %s: %s" % (json.dumps(a, ensure_ascii=False), json.dumps(d[a], ensure_ascii=False)) for a in d) + "\n}\n"
    open(f, "w", encoding="utf-8").write(t); n += 1
print("nyelv:", n)
