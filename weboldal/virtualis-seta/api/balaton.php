<?php
/* =====================================================================================================
   A BALATON ADATAI ÉS A SIÓFOKI MÉRT IDŐJÁRÁS a kezdőoldal Biztonság részéhez (2026-12-10)
   Forrás: Országos Vízügyi Főigazgatóság (OVF) – Országos Vízjelző Szolgálat, www.hydroinfo.hu
     – tavak táblázata:     https://www.hydroinfo.hu/tables/tohid.html
       (Siófok, Tihany rév, Balaton-átlag: vízállás tegnap reggel / tegnap este / ma reggel [cm],
        változás 24 óra alatt [cm], reggeli vízhőmérséklet [°C], reggeli jégállapot)
     – meteorológiai táblázat: https://www.hydroinfo.hu/tables/hinfmet.html
       (Siófok, 036100: hőmérséklet tegnapi max. / tegnap 18:00 / ma 06:00 / mai min. [°C],
        csapadék tegnap 18:00 / ma 06:00 / napi összeg [mm], hóvastagság ma 06:00 [cm]; időpontok UTC-ben)
   Az OVF feltételei (Balázs levele szerint, az engedély megvan): automatikus lekérés legfeljebb 15 percenként.
   Itt: legfeljebb 30 percenként, és csak akkor, ha valaki megnyitja az oldalt; csak a LEGUTOLSÓ értéket
   tartjuk meg (data/balaton-cache.json, minden lekéréskor felülírva) – adatsort, archívumot nem gyűjtünk.
   Ha a forrás nem érhető el, vagy a táblázat szerkezete megváltozik, ok:false megy ki, és a kezdőoldal
   hibás szám helyett a forrás linkjét mutatja.
   ===================================================================================================== */

const BL_SRC_LAKE = 'https://www.hydroinfo.hu/tables/tohid.html';
const BL_SRC_LAKE_EN = 'https://www.hydroinfo.hu/tables/ENG/tohid.html';
const BL_SRC_MET = 'https://www.hydroinfo.hu/tables/hinfmet.html';
const BL_SRC_MET_EN = 'https://www.hydroinfo.hu/tables/ENG/hinfmet.html';
const BL_TTL = 1800;   /* 30 perc – az OVF legfeljebb 15 percenkénti lekérést kér */
const BL_STATIONS = array('442550' => 'siofok', '442633' => 'tihany', '442600' => 'avg');
const BL_MET_STATION = '036100';   /* Siófok (HungaroMet) */

/* letöltés – a próbákhoz $GLOBALS['BL_TEST'][url] adja a választ */
function bl_fetch($url) {
    if (isset($GLOBALS['BL_TEST']) && is_array($GLOBALS['BL_TEST'])) { return isset($GLOBALS['BL_TEST'][$url]) ? (string) $GLOBALS['BL_TEST'][$url] : ''; }
    list($code, $body) = http_get($url, 12);
    return $code === 200 ? (string) $body : '';
}

/* a régi táblázatok lehetnek Latin-2 kódolásúak: mindent UTF-8-ra hozunk */
function bl_utf8($html) {
    if ($html === '' || mb_check_encoding($html, 'UTF-8')) { return $html; }
    $cs = preg_match('/charset\s*=\s*["\']?([A-Za-z0-9_-]+)/i', $html, $m) ? strtoupper($m[1]) : 'ISO-8859-2';
    if (!in_array($cs, array('ISO-8859-2', 'WINDOWS-1250', 'ISO-8859-1', 'WINDOWS-1252'), true)) { $cs = 'ISO-8859-2'; }
    return mb_convert_encoding($html, 'UTF-8', $cs);
}

/* sorok és cellák – lezáró címkék nélkül is működik (a régi HTML-ben a </td>, </tr> gyakran hiányzik) */
function bl_rows($html) {
    $html = preg_replace('#<(script|style)\b.*?</\1>#is', '', $html);
    $rows = array();
    foreach (preg_split('/<tr\b[^>]*>/i', $html) as $i => $chunk) {
        if ($i === 0) { continue; }
        $chunk = preg_split('#</tr\s*>|</table\s*>#i', $chunk)[0];
        $cells = array();
        foreach (preg_split('/<t[dh]\b[^>]*>/i', $chunk) as $j => $c) {
            if ($j === 0) { continue; }
            $c = html_entity_decode(strip_tags(preg_replace('/<br\s*\/?>/i', ' ', $c)), ENT_QUOTES | ENT_HTML5, 'UTF-8');
            $c = trim(preg_replace('/[\s\x{00A0}]+/u', ' ', $c));
            if ($c !== '') { $cells[] = $c; }
        }
        if ($cells) { $rows[] = $cells; }
    }
    return $rows;
}

/* szám: „0,6” / „-7” / „//” (nincs adat) → float vagy null; tartományon kívül null */
function bl_num($s, $min, $max) {
    $s = str_replace(array(',', ' ', '−', '–'), array('.', '', '-', '-'), trim((string) $s));
    if (!preg_match('/^[+-]?\d+(\.\d+)?$/', $s)) { return null; }
    $v = (float) $s;
    return ($v < $min || $v > $max) ? null : $v;
}

/* „Észlelés: 2026. december 10.” vagy „Observed on: 10 December 2026” → 2026-12-10 */
function bl_date($text) {
    $hu = array('január' => 1, 'február' => 2, 'március' => 3, 'április' => 4, 'május' => 5, 'június' => 6, 'július' => 7, 'augusztus' => 8, 'szeptember' => 9, 'október' => 10, 'november' => 11, 'december' => 12);
    $en = array('january' => 1, 'february' => 2, 'march' => 3, 'april' => 4, 'may' => 5, 'june' => 6, 'july' => 7, 'august' => 8, 'september' => 9, 'october' => 10, 'november' => 11, 'december' => 12);
    $t = mb_strtolower(strip_tags($text));
    if (preg_match('/(20\d\d)\.\s*(' . implode('|', array_keys($hu)) . ')\s*(\d{1,2})\./u', $t, $m)) { $y = (int) $m[1]; $mo = $hu[$m[2]]; $d = (int) $m[3]; }
    elseif (preg_match('/(\d{1,2})\s+(' . implode('|', array_keys($en)) . ')\s+(20\d\d)/', $t, $m)) { $y = (int) $m[3]; $mo = $en[$m[2]]; $d = (int) $m[1]; }
    elseif (preg_match('/(20\d\d)[.-]\s*(\d{1,2})[.-]\s*(\d{1,2})/', $t, $m)) { $y = (int) $m[1]; $mo = (int) $m[2]; $d = (int) $m[3]; }
    else { return ''; }
    return checkdate($mo, $d, $y) ? sprintf('%04d-%02d-%02d', $y, $mo, $d) : '';
}

/* jégállapot → rögzített kulcs (a kezdőoldal ebből ír magyar, és 23 nyelvre fordított szöveget) */
function bl_ice($raw) {
    $r = (string) $raw;
    if ($r === '' || $r === '//' || $r === '-') { return ''; }
    $s = strtr(mb_strtolower($r), array('á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ö' => 'o', 'ő' => 'o', 'ú' => 'u', 'ü' => 'u', 'ű' => 'u'));
    if (strpos($s, 'mentes') !== false || strpos($s, 'free') !== false) { return ''; }
    if (strpos($s, 'parti') !== false || strpos($s, 'border') !== false) { return 'parti'; }
    if (strpos($s, 'zajl') !== false || strpos($s, 'drift') !== false || strpos($s, 'floe') !== false) { return 'zajlo'; }
    if (strpos($s, 'kasa') !== false || strpos($s, 'slush') !== false || strpos($s, 'frazil') !== false) { return 'kasa'; }
    if (strpos($s, 'torlasz') !== false || strpos($s, 'jam') !== false) { return 'torlasz'; }
    if (strpos($s, 'osszef') !== false || strpos($s, 'cover') !== false || strpos($s, 'allojeg') !== false || strpos($s, 'continuous') !== false) { return 'takaro'; }
    return 'jeg';
}

/* tavak táblázata */
function bl_parse_lake($html) {
    $html = bl_utf8($html); $out = array('date' => bl_date($html), 'st' => array());
    foreach (bl_rows($html) as $c) {
        $i = -1;
        foreach ($c as $k => $v) { if (isset(BL_STATIONS[$v])) { $i = $k; break; } }
        if ($i < 0 || count($c) < $i + 8) { continue; }
        $id = BL_STATIONS[$c[$i]];
        if (mb_stripos($c[$i + 2], 'balaton') === false) { continue; }   /* a „tó neve” oszlop ellenőrzése */
        $v = array_slice($c, $i + 3);
        $l = array(bl_num($v[0], -150, 300), bl_num($v[1], -150, 300), bl_num($v[2], -150, 300));
        $now = $l[2] !== null ? $l[2] : ($l[1] !== null ? $l[1] : $l[0]);
        $out['st'][$id] = array(
            'name' => $c[$i + 1],
            'l' => $l, 'lv' => $now, 'lvAt' => $l[2] !== null ? 'ma_reggel' : ($l[1] !== null ? 'tegnap_este' : 'tegnap_reggel'),
            'chg' => bl_num($v[3], -100, 100),
            'wt' => isset($v[4]) ? bl_num($v[4], -1, 35) : null,
            'ice' => isset($v[5]) ? bl_ice($v[5]) : '', 'iceRaw' => isset($v[5]) && $v[5] !== '//' ? $v[5] : '');
    }
    return $out;
}

/* meteorológiai táblázat – csak Siófok */
function bl_parse_met($html) {
    $html = bl_utf8($html); $out = array('date' => bl_date($html), 'siofok' => null);
    foreach (bl_rows($html) as $c) {
        $i = array_search(BL_MET_STATION, $c, true);
        if ($i === false || count($c) < $i + 9) { continue; }
        if (mb_stripos($c[$i + 1], 'siófok') === false && mb_stripos($c[$i + 1], 'siofok') === false) { continue; }
        $v = array_slice($c, $i + 2);
        $out['siofok'] = array(
            'tmax' => bl_num($v[0], -40, 45), 't18' => bl_num($v[1], -40, 45), 't06' => bl_num($v[2], -40, 45), 'tmin' => bl_num($v[3], -40, 45),
            'p18' => bl_num($v[4], 0, 300), 'p06' => bl_num($v[5], 0, 300), 'psum' => bl_num($v[6], 0, 400),
            'snow' => isset($v[7]) ? bl_num($v[7], 0, 300) : null);
        break;
    }
    return $out;
}

/* a kezdőoldalnak: legutolsó értékek, 30 perces gyorsítótárral */
function bl_payload() {
    $cache = ZB_DATA_DIR . '/balaton-cache.json';
    $c = @json_decode((string) @file_get_contents($cache), true);
    if (!is_array($c) || !isset($c['t']) || time() - (int) $c['t'] > BL_TTL) {
        $res = array('t' => time(), 'lake' => null, 'met' => null);
        foreach (array(BL_SRC_LAKE, BL_SRC_LAKE_EN) as $u) {
            $p = bl_parse_lake(bl_fetch($u));
            if (!empty($p['st']['siofok']) || !empty($p['st']['tihany'])) { $p['src'] = BL_SRC_LAKE; $res['lake'] = $p; break; }
        }
        foreach (array(BL_SRC_MET, BL_SRC_MET_EN) as $u) {
            $p = bl_parse_met(bl_fetch($u));
            if (!empty($p['siofok'])) { $p['src'] = BL_SRC_MET; $res['met'] = $p; break; }
        }
        /* ha a lekérés nem sikerült, a korábbi (legfeljebb 2 napos) értéket adjuk tovább, a mérés dátumával */
        if (is_array($c)) {
            foreach (array('lake', 'met') as $k) { if (!$res[$k] && !empty($c[$k]) && time() - (int) $c['t'] < 2 * 86400) { $res[$k] = $c[$k]; $res['stale'] = 1; } }
        }
        if (!is_dir(ZB_DATA_DIR)) { @mkdir(ZB_DATA_DIR, 0750, true); }
        @file_put_contents($cache, json_encode($res, JSON_UNESCAPED_UNICODE), LOCK_EX);
        $c = $res;
    }
    return array('ok' => !empty($c['lake']) || !empty($c['met']), 'lake' => $c['lake'], 'met' => $c['met'],
        'fetched' => date('Y-m-d H:i', (int) $c['t']),
        'source' => 'Országos Vízügyi Főigazgatóság – Országos Vízjelző Szolgálat (www.hydroinfo.hu)');
}
