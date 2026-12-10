<?php
/* balaton.php próbája minta-HTML-lel (a hydroinfo 2026-12-10-i táblázatainak szerkezete és értékei szerint) */
define('ZB_TEST', 1);
$_SERVER['HTTP_HOST'] = 'balatoni-udules.hu'; $_SERVER['HTTPS'] = 'on'; $_GET['r'] = '__nincs__';
ob_start(); require $argv[1] . '/index.php'; ob_end_clean();
$ok = 0; $bad = 0;
function chk($c, $m) { global $ok, $bad; if ($c) { $ok++; echo "  ✓ $m\n"; } else { $bad++; echo "  ✗ HIBA: $m\n"; } }
$lakeHu = '<html><head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head><body><table>
<tr><td colspan=9><b>HIDROLÓGIAI ADATOK</b></td></tr><tr><td colspan=9>Észlelés: 2026. december 10.</td></tr>
<tr><th rowspan=3>Állomáskód<th rowspan=3>Állomásnév<th rowspan=3>Tó neve<th colspan=3>Vízállás [cm]<th rowspan=3>Változás 24 óra alatt [cm]<th rowspan=3>Reggeli víz-<br>hőmérséklet [°C]<th rowspan=3>Reggeli jégállapot
<tr><th colspan=2>tegnap<th>ma<tr><th>reggel<th>este<th>reggel
<tr><td>442613<td>Fertőrákos<td>Fertő-tó<td>-7<td>//<td>-7<td>0<td>0,4<td>összef. állójég
<tr><td>442550<td><b>Siófok</b><td>Balaton<td>44<td>43<td>46<td>2<td>0,6<td>parti jég
<tr><td>442632<td>Balatonakali<td>Balaton<td>38<td>39<td>38<td>0<td>//<td>//
<tr><td>442633<td>Tihany rév<td>Balaton<td>40<td>40<td>41<td>1<td>5,8<td>//
<tr><td>442600<td>Balaton átlag<td>Balaton<td>40<td>//<td>40<td>0<td>//<td>//
</table></body></html>';
$metHu = '<html><body><table><tr><td><b>Léghőmérséklet, csapadék, és hóvastagság adatok</b></td></tr><tr><td>Az időpontok UTC-ben értendők</td></tr><tr><td>Észlelés: 2026. december 10.</td></tr>
<tr><th>Állomáskód</th><th>Állomásnév</th><th>Hőmérséklet [°C]</th><th>Csapadék [mm]</th><th>Hóvast. [cm]</th></tr>
<tr><td>039115</td><td>Pogány Repülőtér</td><td>5,3</td><td>//</td><td>//</td><td>1,3</td><td>1,3</td><td>0,7</td><td>2,0</td><td>//</td></tr>
<tr><td>036100</td><td>Siófok</td><td>3,8</td><td>2,3</td><td>1,6</td><td>1,4</td><td>0,0</td><td>0,1</td><td>0,1</td><td>//</td></tr>
</table></body></html>';
echo "1) Magyar táblázat (UTF-8, lezáró címkék nélkül)\n";
$p = bl_parse_lake($lakeHu);
chk($p['date'] === '2026-12-10', 'dátum: ' . $p['date']);
chk($p['st']['siofok']['l'] === array(44.0, 43.0, 46.0) && $p['st']['siofok']['lv'] === 46.0 && $p['st']['siofok']['lvAt'] === 'ma_reggel', 'Siófok vízállás 44 / 43 / 46, most 46 (ma reggel)');
chk($p['st']['siofok']['chg'] === 2.0 && $p['st']['siofok']['wt'] === 0.6 && $p['st']['siofok']['ice'] === 'parti', 'Siófok változás +2, víz 0,6 °C, parti jég');
chk($p['st']['tihany']['wt'] === 5.8 && $p['st']['tihany']['ice'] === '', 'Tihany rév víz 5,8 °C, nincs jég');
chk($p['st']['avg']['l'] === array(40.0, null, 40.0) && $p['st']['avg']['wt'] === null, 'Balaton-átlag 40 / – / 40, vízhőmérséklet nincs');
chk(!isset($p['st']['fert']) && count($p['st']) === 3, 'csak a 3 balatoni állomás (Fertő, Akali kimarad)');
echo "2) Ugyanez Latin-2 kódolással\n";
$l2 = mb_convert_encoding(str_replace('utf-8', 'iso-8859-2', $lakeHu), 'ISO-8859-2', 'UTF-8');
$p2 = bl_parse_lake($l2); chk($p2 == $p, 'Latin-2: ugyanaz az eredmény');
echo "3) Meteorológiai táblázat\n";
$m = bl_parse_met($metHu);
chk($m['date'] === '2026-12-10' && $m['siofok']['tmax'] === 3.8 && $m['siofok']['tmin'] === 1.4 && $m['siofok']['t06'] === 1.6 && $m['siofok']['psum'] === 0.1 && $m['siofok']['snow'] === null, 'Siófok: max 3,8 · min 1,4 · 06 óra 1,6 · csapadék 0,1 mm · hó nincs');
echo "4) Angol táblázat (tartalék)\n";
$en = str_replace(array('Észlelés: 2026. december 10.', 'parti jég', 'összef. állójég', 'Balaton átlag', '0,6', '5,8'), array('Observed on: 10 December 2026', 'border ice', 'ice cover', 'Balaton average', '0.6', '5.8'), $lakeHu);
$p3 = bl_parse_lake($en); chk($p3['date'] === '2026-12-10' && $p3['st']['siofok']['ice'] === 'parti' && $p3['st']['tihany']['wt'] === 5.8, 'angolul is: dátum, parti jég, 5.8 °C');
echo "5) Jégállapot-szavak\n";
chk(bl_ice('összef. állójég') === 'takaro' && bl_ice('zajló jég 30%') === 'zajlo' && bl_ice('kásajég') === 'kasa' && bl_ice('jégtorlasz') === 'torlasz' && bl_ice('//') === '' && bl_ice('valami új') === 'jeg', 'összef. állójég / zajló / kása / torlasz / nincs / ismeretlen');
echo "6) Hibás vagy megváltozott forrás\n";
chk(bl_parse_lake('<html>Hiba 503</html>')['st'] === array(), 'üres oldal: nincs adat (nem találunk ki számot)');
$bad1 = str_replace('<td>44<td>43<td>46', '<td>440<td>xx<td>46', $lakeHu); $p4 = bl_parse_lake($bad1);
chk($p4['st']['siofok']['l'] === array(null, null, 46.0), 'tartományon kívüli / betűs érték: kimarad');
echo "7) A teljes válasz (gyorsítótárral)\n";
@unlink(ZB_DATA_DIR . '/balaton-cache.json');
$GLOBALS['BL_TEST'] = array(BL_SRC_LAKE => $lakeHu, BL_SRC_MET => $metHu);
$r = bl_payload(); chk($r['ok'] && $r['lake']['st']['siofok']['lv'] === 46.0 && $r['met']['siofok']['tmax'] === 3.8 && strpos($r['source'], 'hydroinfo') !== false, 'ok, Siófok 46 cm, max 3,8 °C, forrás megnevezve');
$GLOBALS['BL_TEST'] = array(); $r2 = bl_payload(); chk($r2['lake']['st']['siofok']['lv'] == 46, '30 percen belül nem kérdez újra (a gyorsítótárból jön)');
$c = json_decode(file_get_contents(ZB_DATA_DIR . '/balaton-cache.json'), true); $c['t'] -= 1801; file_put_contents(ZB_DATA_DIR . '/balaton-cache.json', json_encode($c));
$r3 = bl_payload(); chk($r3['ok'] && $r3['lake']['st']['siofok']['lv'] == 46, 'forrás nem érhető el: a legutolsó érték marad (legfeljebb 2 napig)');
$c = json_decode(file_get_contents(ZB_DATA_DIR . '/balaton-cache.json'), true); $c['t'] -= 3 * 86400; file_put_contents(ZB_DATA_DIR . '/balaton-cache.json', json_encode($c));
$r4 = bl_payload(); chk(!$r4['ok'], '2 napnál régebbi adatot nem ad tovább');
@unlink(ZB_DATA_DIR . '/balaton-cache.json');
echo "\n$ok rendben, $bad hiba\n";
