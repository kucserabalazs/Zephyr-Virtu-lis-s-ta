<?php
/* Programajánló-bővítés tesztjei MINTAOLDALAKON (2026-12-11) – futtatás: php api/teszt/program-teszt.php
   Élő adatot nem érint, internetet nem hív: a teszt/program-mintak mappában lévő minta-weboldalakat olvassa. */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
define('ZB_TEST', 1);
require __DIR__ . '/../index.php';
$pass = 0; $failn = 0;
function ok($c, $msg) { global $pass, $failn; if ($c) { $pass++; echo "  ✓ $msg\n"; } else { $failn++; echo "  ✗ HIBA: $msg\n"; } }
$GLOBALS['ZB_TODAY'] = '2026-12-11'; $M = __DIR__ . '/program-mintak/';
$by = function ($items, $title) { foreach ($items as $i) { if ($i['title'] === $title) { return $i; } } return null; };

echo "1. Magyar dátumok\n";
$d = ev_hu_dates('2027.07.16–18.', today()); ok($d && $d[0]['from'] === '2027-07-16' && $d[0]['to'] === '2027-07-18', '2027.07.16–18. = tartomány');
$d = ev_hu_dates('július 30. – augusztus 2.', today()); ok($d && $d[0]['from'] === '2027-07-30' && $d[0]['to'] === '2027-08-02', 'hónapon átnyúló tartomány');
$d = ev_hu_dates('dec. 23.', today()); ok($d && $d[0]['from'] === '2026-12-23', 'év nélkül: az idei, ha még nem múlt el');
$d = ev_hu_dates('január 3.', today()); ok($d && $d[0]['from'] === '2027-01-03', 'év nélkül: a jövő évi, ha az idei már elmúlt');
$d = ev_hu_dates('augusztus 20., 18 órától', today()); ok($d && $d[0]['time'] === '18:00', '„18 órától” = 18:00');
$d = ev_hu_dates('2027.02.30.', today()); ok(!$d, 'nem létező nap kimarad');

echo "2. Gyűjtőoldal (programlista leolvasása)\n";
list($it, $fmt) = ev_parse_html(file_get_contents($M . 'gyujtooldal.html'), 'https://www.programturizmus.hu/telepules-zamardi.html');
ok(count($it) === 4, '4 zamárdi program, a más megyei „További ajánlataink” tétel kimarad');
$x = $by($it, 'XIII. Rosé Fesztivál'); ok($x && $x['from'] === '2027-07-15' && $x['to'] === '2027-07-17' && $x['town'] === 'Zamárdi', 'Rosé Fesztivál: dátumtartomány + település');
$x = $by($it, 'Sátántanga - önálló est'); ok($x && $x['time'] === '20:30', 'időpont a helyszín után is megvan');
ok(!$by($it, 'Impresszum 2026.01.01.'), 'a lábléc linkje nem program');

echo "3. Beágyazott eseményadat (schema.org)\n";
list($it, $fmt) = ev_parse_html(file_get_contents($M . 'esemenyadat.html'), 'https://siofok.hu/esemenyek');
$x = $by($it, 'Nyáresti koncert'); ok($x && $x['from'] === '2027-07-10' && $x['time'] === '20:00' && $x['town'] === 'Siófok', 'koncert: nap, időpont, település');
ok($x && $x['url'] === 'https://siofok.hu/esemeny/nyaresti', 'a relatív link teljes címmé alakul');
$x = $by($it, 'Lemondott futás'); ok($x && $x['status'] === 'CANCELLED', 'a lemondott program jelölve');
ok(count($it) === 2, 'egy esemény csak egyszer szerepel');

echo "4. Önkormányzati oldal („Tovább” linkek, cím a fejlécben)\n";
list($it, $fmt) = ev_parse_html(file_get_contents($M . 'onkormanyzat.html'), 'https://www.szantod.hu/programok');
ok(count($it) === 3, '3 program');
$x = $by($it, 'Gyerekhajó'); ok($x && $x['from'] === '2027-07-03' && $x['to'] === '2027-07-04' && $x['url'] === 'https://www.szantod.hu/hirek/gyerekhajo', 'Gyerekhajó: „júl. 3–4.” és a saját linkje');
$x = $by($it, 'Halászlé-főző verseny'); ok($x && $x['time'] === '10:00', 'Halászlé-főző: 10:00');
foreach ($it as $i) { if (isset($i['desc']) || isset($i['img'])) { ok(false, 'oldalról nem veszünk át leírást/képet'); } }

echo "5. Program-beküldés ellenőrzése\n";
$base = array('title' => 'Borest a parton', 'from' => '2027-07-05', 'place' => 'Zamárdi, szabadstrand', 'who' => 'Kiss Anna', 'email' => 'anna@example.com', 'ok' => 1);
$e = ev_submit_clean($base); ok($e['town'] === 'Zamárdi', 'helyes beküldés elfogadva, település felismerve');
/* a hibás beküldés a fail()-lel kilép, ezért külön folyamatban próbáljuk */
foreach (array(array('from' => '2026-01-01'), array('email' => 'rossz'), array('ok' => 0), array('title' => 'ab')) as $bad) {
    $code = 'define("ZB_TEST",1); require ' . var_export(__DIR__ . '/../index.php', true) . '; $GLOBALS["ZB_TODAY"]="2026-12-11"; ev_submit_clean(json_decode(' . var_export(json_encode(array_merge($base, $bad)), true) . ', true)); echo "ELFOGADVA";';
    $r = shell_exec('php -r ' . escapeshellarg($code) . ' 2>&1');
    ok(strpos((string) $r, 'ELFOGADVA') === false && strpos((string) $r, 'message') !== false, 'hibás beküldés elutasítva: ' . key($bad));
}
echo "\nEredmény: $pass rendben, $failn hiba\n"; exit($failn ? 1 : 0);
