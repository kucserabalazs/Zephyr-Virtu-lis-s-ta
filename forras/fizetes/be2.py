import json
R='/home/claude/zephyr-virtu-lis-s-ta/weboldal/nyelv/'
A="Előleg ({#}%) – bankkártyával vagy átutalással, a foglalás után azonnal"; B="Előleg ({#}%) – átutalással, a foglalás után azonnal"
T={'ar':("العربون ({#}%) – بالبطاقة المصرفية أو بالتحويل المصرفي، بعد الحجز مباشرة","العربون ({#}%) – بالتحويل المصرفي، بعد الحجز مباشرة"),
'bn':("অগ্রিম ({#}%) – বুকিংয়ের পরপরই ব্যাংক কার্ড বা ব্যাংক ট্রান্সফারের মাধ্যমে","অগ্রিম ({#}%) – বুকিংয়ের পরপরই ব্যাংক ট্রান্সফারের মাধ্যমে"),
'cs':("Záloha ({#} %) – platební kartou nebo bankovním převodem, ihned po rezervaci","Záloha ({#} %) – bankovním převodem, ihned po rezervaci"),
'de':("Anzahlung ({#}%) – per Karte oder Überweisung, direkt nach der Buchung","Anzahlung ({#}%) – per Überweisung, direkt nach der Buchung"),
'en':("Deposit ({#}%) – by card or bank transfer, right after booking","Deposit ({#}%) – by bank transfer, right after booking"),
'es':("Anticipo ({#}%): con tarjeta o por transferencia bancaria, justo después de la reserva","Anticipo ({#}%): por transferencia bancaria, justo después de la reserva"),
'fr':("Acompte ({#}%) – par carte bancaire ou par virement, juste après la réservation","Acompte ({#}%) – par virement, juste après la réservation"),
'hi':("अग्रिम राशि ({#}%) – बुकिंग के तुरंत बाद बैंक कार्ड या बैंक ट्रांसफ़र द्वारा","अग्रिम राशि ({#}%) – बुकिंग के तुरंत बाद बैंक ट्रांसफ़र द्वारा"),
'hr':("Predujam ({#}%) – karticom ili bankovnim prijenosom, odmah nakon rezervacije","Predujam ({#}%) – bankovnim prijenosom, odmah nakon rezervacije"),
'hu':(A,B),
'id':("Uang muka ({#}%) – dengan kartu bank atau transfer bank, langsung setelah pemesanan","Uang muka ({#}%) – dengan transfer bank, langsung setelah pemesanan"),
'it':("Acconto ({#}%) – con carta o bonifico, subito dopo la prenotazione","Acconto ({#}%) – con bonifico, subito dopo la prenotazione"),
'ja':("前払い金（{#}%）– カードまたは銀行振込、ご予約後すぐのお支払い","前払い金（{#}%）– 銀行振込、ご予約後すぐのお支払い"),
'ko':("선금({#}%) – 예약 직후 카드 또는 계좌이체로 결제","선금({#}%) – 예약 직후 계좌이체로 결제"),
'nl':("Aanbetaling ({#}%) – met bankpas of per overschrijving, direct na de boeking","Aanbetaling ({#}%) – per overschrijving, direct na de boeking"),
'pl':("Zaliczka ({#}%) – kartą lub przelewem, od razu po rezerwacji","Zaliczka ({#}%) – przelewem, od razu po rezerwacji"),
'pt':("Sinal ({#}%) – com cartão bancário ou por transferência, logo após a reserva","Sinal ({#}%) – por transferência, logo após a reserva"),
'ro':("Avans ({#}%) – cu cardul sau prin transfer bancar, imediat după rezervare","Avans ({#}%) – prin transfer bancar, imediat după rezervare"),
'ru':("Предоплата ({#}%) – банковской картой или переводом, сразу после бронирования","Предоплата ({#}%) – банковским переводом, сразу после бронирования"),
'sk':("Záloha ({#}%) – platobnou kartou alebo bankovým prevodom, ihneď po rezervácii","Záloha ({#}%) – bankovým prevodom, ihneď po rezervácii"),
'tr':("Ön ödeme (%{#}) – rezervasyondan hemen sonra kredi kartı veya havale ile","Ön ödeme (%{#}) – rezervasyondan hemen sonra havale ile"),
'ur':("پیشگی رقم ({#}%) – بکنگ کے فوراً بعد بینک کارڈ یا بینک ٹرانسفر کے ذریعے","پیشگی رقم ({#}%) – بکنگ کے فوراً بعد بینک ٹرانسفر کے ذریعے"),
'vi':("Tiền đặt cọc ({#}%) – bằng thẻ ngân hàng hoặc chuyển khoản, ngay sau khi đặt phòng","Tiền đặt cọc ({#}%) – bằng chuyển khoản, ngay sau khi đặt phòng"),
'zh':("定金({#}%)——预订后立即通过银行卡或银行转账支付","定金({#}%)——预订后立即通过银行转账支付")}
assert len(T)==24
for c,v in T.items():
    s=open(R+c+'.json',encoding='utf-8').read(); d=json.loads(s); assert A not in d and B not in d
    s=s.rstrip()[:-1].rstrip()+''.join(',\n '+json.dumps(k,ensure_ascii=False)+': '+json.dumps(x,ensure_ascii=False) for k,x in zip((A,B),v))+'\n}\n'
    json.loads(s); open(R+c+'.json','w',encoding='utf-8').write(s)
