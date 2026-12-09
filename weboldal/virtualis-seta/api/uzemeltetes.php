<?php
/* Üzemeltetés (2026-12-08): hibajegyzék, fogyóanyag, kimutatás-beállítások (jutalék), takarító elérhetősége,
   vendégenkénti megjegyzés, értékeléskérő levél (jóváhagyással), reggeli összefoglaló, heti automatikus mentés.
   Adat: $db['uz']. A vendegkezeles.php tölti be; útvonalak: uz, uz_* (csak admin). */

const UZ_SRC = array('web', 'szallas', 'airbnb', 'booking', 'manual', 'egyeb');
const UZ_KESZLET0 = array('Kávé', 'Tea', 'Cukor', 'WC-papír', 'Papírtörlő', 'Mosogatószer', 'Mosogatószivacs', 'Szemeteszsák', 'Folyékony szappan', 'Tusfürdő', 'Sampon', 'Mosópor / mosógél');
const UZ_MENTES_DB = 8;   /* ennyi heti mentés marad meg (a régebbiek törlődnek) */

function uz_data(&$db) {
    if (!isset($db['uz']) || !is_array($db['uz'])) { $db['uz'] = array(); }
    $u = &$db['uz'];
    $u += array('hibak' => array(), 'keszlet' => array(), 'hiany' => array(), 'notes' => array(), 'review' => array(), 'beall' => array(), 'sent' => array(), 'backup_at' => 0, 'init' => 0);
    $u['beall'] += array('jutalek' => array(), 'tak_nev' => '', 'tak_tel' => '', 'tak_email' => '', 'google' => '', 'reggeli_on' => 1, 'mentes_on' => 1,
        'ado' => 'aam', 'afa_szallas' => 5, 'afa_jutalek' => 27);   /* adózás (Balázs, 2026-12-09): aam = alanyi adómentes, kata, nulla = 0%-os áfa, afa = ÁFA-körös; a kimutatás ez alapján számol */
    foreach (UZ_SRC as $k) { if (!isset($u['beall']['jutalek'][$k])) { $u['beall']['jutalek'][$k] = 0; } }
    if (!$u['init']) {   /* első indításkor a szokásos fogyóanyagok (törölhetők, átírhatók) */
        foreach (UZ_KESZLET0 as $n) { $u['keszlet'][] = array('id' => uz_id(), 'name' => $n, 'unit' => 'db'); }
        $u['init'] = 1;
    }
    return $u;
}
function uz_id() { return bin2hex(random_bytes(5)); }
function uz_dir($sub) {
    $d = ZB_DATA_DIR . '/' . $sub;
    if (!is_dir($d)) { @mkdir($d, 0750, true); }
    if (!is_file($d . '/.htaccess')) { @file_put_contents($d . '/.htaccess', "Require all denied\nDeny from all\n"); }
    return $d;
}
function uz_gkey($b) {   /* vendég azonosítása: e-mail, ennek híján név */
    $e = mb_strtolower(trim((string) (isset($b['email']) ? $b['email'] : '')));
    if ($e !== '') { return 'e:' . $e; }
    $n = mb_strtolower(trim(preg_replace('/\s+/u', ' ', (string) (isset($b['name']) ? $b['name'] : ''))));
    return $n !== '' ? 'n:' . $n : '';
}
function uz_pct($v) { return max(0, min(50, round((float) str_replace(',', '.', (string) $v), 2))); }
function uz_int_or_empty($v) { return $v === '' || $v === null ? '' : max(0, (int) $v); }
/* fogyóanyag: apartmanonként, mi hiányzik (hiany[apt][tétel] = darab); a bevásárlólista ezek összege */
function uz_shop($u) {
    $o = array();
    foreach ($u['keszlet'] as $k) {
        $t = 0; $by = array();
        foreach ($u['hiany'] as $apt => $m) { if (!empty($m[$k['id']])) { $t += (int) $m[$k['id']]; $by[$apt] = (int) $m[$k['id']]; } }
        if ($t) { $o[] = array('id' => $k['id'], 'name' => $k['name'], 'unit' => $k['unit'], 'n' => $t, 'by' => $by); }
    }
    return $o;
}

/* ---- mentés: teljes adat (JSON) + foglalások táblázatban (CSV, Excelben nyitható) ---- */
function uz_csv($db) {
    $apt = apartments($db['settings'], true); $src = ical_sources() + array('web' => 'Saját weboldal', 'manual' => 'Kézi felvétel');
    $rows = array(array('Azonosító', 'Apartman', 'Vendég', 'Telefon', 'E-mail', 'Érkezés', 'Távozás', 'Éj', 'Felnőtt', 'Gyerek', 'Forrás', 'Állapot', 'Végösszeg (Ft)', 'IFA (Ft)', 'Befizetve (Ft)', 'Létrehozva', 'Rokon / ismerős'));
    $bs = $db['bookings']; usort($bs, function ($a, $b) { return strcmp($a['checkin'], $b['checkin']); });
    foreach ($bs as $b) {
        $rows[] = array(isset($b['ref']) ? $b['ref'] : $b['id'], isset($apt[$b['apt']]) ? $apt[$b['apt']]['name'] : $b['apt'], isset($b['name']) ? $b['name'] : '', isset($b['phone']) ? $b['phone'] : '', isset($b['email']) ? $b['email'] : '',
            $b['checkin'], $b['checkout'], nights($b['checkin'], $b['checkout']), isset($b['adults']) ? $b['adults'] : '', isset($b['children']) ? $b['children'] : '',
            isset($src[isset($b['source']) ? $b['source'] : '']) ? $src[$b['source']] : (isset($b['source']) ? $b['source'] : ''), $b['status'], (int) (isset($b['total']) ? $b['total'] : 0), (int) (isset($b['tax']) ? $b['tax'] : 0), paid_amt($b),
            !empty($b['created']) ? date('Y-m-d H:i', (int) $b['created']) : '', !empty($b['rokon']) ? 'igen' : '');
    }
    $o = "\xEF\xBB\xBF";
    foreach ($rows as $r) { $o .= implode(';', array_map(function ($c) { $c = (string) $c; return preg_match('/[;"\n\r]/', $c) ? '"' . str_replace('"', '""', $c) . '"' : $c; }, $r)) . "\r\n"; }
    return $o;
}
function uz_backup(&$db) {
    $d = uz_dir('mentesek'); $day = today();
    @file_put_contents($d . '/Zephyr-teljes-mentes-' . $day . '.json', json_encode($db, JSON_UNESCAPED_UNICODE));
    @file_put_contents($d . '/Zephyr-foglalasok-' . $day . '.csv', uz_csv($db));
    foreach (array('Zephyr-teljes-mentes-*.json', 'Zephyr-foglalasok-*.csv') as $pat) {   /* csak a legutóbbi UZ_MENTES_DB marad */
        $f = glob($d . '/' . $pat) ?: array(); rsort($f);
        foreach (array_slice($f, UZ_MENTES_DB) as $x) { @unlink($x); }
    }
    $db['uz']['backup_at'] = time();
}
function uz_backups() {
    $d = uz_dir('mentesek'); $o = array();
    foreach (glob($d . '/Zephyr-*') ?: array() as $f) { $o[] = array('f' => basename($f), 'size' => filesize($f), 't' => filemtime($f)); }
    usort($o, function ($a, $b) { return $b['t'] - $a['t'] ?: strcmp($a['f'], $b['f']); });
    return $o;
}

/* ---- reggeli összefoglaló (a napi futásból, naponta egyszer) ---- */
function uz_daily(&$db) {
    $u = &$db['uz']; uz_data($db); $s = $db['settings']; $t = today(); $log = array();
    if (!empty($u['beall']['mentes_on']) && (int) $u['backup_at'] < time() - 7 * 86400 + 3600) { uz_backup($db); $log[] = 'heti mentés'; }
    if (!empty($u['beall']['reggeli_on']) && (!isset($u['sent']['reggeli']) || $u['sent']['reggeli'] !== $t)) {
        $u['sent']['reggeli'] = $t;
        $apt = apartments($s, true); $an = function ($b) use ($apt) { return isset($apt[$b['apt']]) ? $apt[$b['apt']]['name'] : $b['apt']; };
        $arr = $dep = $stay = array(); $pend = 0;
        foreach ($db['bookings'] as $b) {
            $st = eff_status($s, $b);
            if ($st === 'pending') { $pend++; }
            if (!vk_guest_stay($s, $b)) { continue; }
            $nm = trim((string) (isset($b['name']) ? $b['name'] : '')) ?: 'Vendég'; if (vk_rokon($b)) { $nm .= ' (rokon / ismerős)'; }
            $fo = (int) (isset($b['adults']) ? $b['adults'] : 0) + (int) (isset($b['children']) ? $b['children'] : 0);
            if ($b['checkin'] === $t) { $arr[$b['apt']] = '- ' . $an($b) . ': ' . $nm . ($fo ? ', ' . $fo . ' fő' : '') . (!empty($b['special']) ? ' – KÉRÉS: ' . clean($b['special'], 200) : ''); }
            if ($b['checkout'] === $t) { $dep[$b['apt']] = '- ' . $an($b) . ': ' . $nm; }
            if ($b['checkin'] < $t && $b['checkout'] > $t) { $stay[] = '- ' . $an($b) . ': ' . $nm . ' (távozik: ' . hu_date($b['checkout']) . ')'; }
        }
        $swap = array_intersect_key($arr, $dep);
        $hib = array_filter($u['hibak'], function ($h) { return $h['st'] !== 'javitva'; });
        $low = uz_shop($u);
        $due = function_exists('kt_due_list') ? kt_due_list($db, max(0, (int) $db['kolt']['days'])) : array();
        $txt = 'Jó reggelt! A mai nap (' . hu_date($t) . ") a Zephyr Apartmanházban:\n\n"
            . 'ÉRKEZIK (' . count($arr) . "):\n" . ($arr ? implode("\n", $arr) : '- senki') . "\n\n"
            . 'TÁVOZIK (' . count($dep) . "):\n" . ($dep ? implode("\n", $dep) : '- senki') . "\n\n"
            . ($swap ? 'VENDÉGVÁLTÁS (takarítás ' . $s['checkout'] . ' és ' . $s['checkin'] . ' között): ' . implode(', ', array_map(function ($k) use ($apt) { return isset($apt[$k]) ? $apt[$k]['name'] : $k; }, array_keys($swap))) . "\n\n" : '')
            . 'ITT TARTÓZKODIK (' . count($stay) . "):\n" . ($stay ? implode("\n", $stay) : '- senki') . "\n\n"
            . ($pend ? 'Jóváhagyásra vár: ' . $pend . " foglalási kérés\n" : '')
            . ($due ? 'Esedékes befizetés / leolvasás: ' . implode(', ', array_map(function ($x) { return $x['name'] . ' (' . hu_date($x['date']) . ')'; }, $due)) . "\n" : '')
            . ($hib ? 'Nyitott hiba: ' . count($hib) . ' – ' . implode('; ', array_map(function ($h) use ($apt) { return (isset($apt[$h['apt']]) ? $apt[$h['apt']]['name'] : 'Közös') . ': ' . mb_substr($h['text'], 0, 60); }, array_slice($hib, 0, 5))) . "\n" : '')
            . ($low ? 'Bevásárlólista: ' . implode(', ', array_map(function ($k) { return $k['name'] . ' ' . $k['n'] . ' ' . $k['unit']; }, $low)) . "\n" : '')
            . "\nRészletek az admin appban.\n";
        $quiet = !$arr && !$dep && !$stay && !$pend && !$due && !$hib && !$low;
        if (!$quiet) {   /* üres napon (szezonon kívül) nem küld levelet */
            send_mail($s, !empty($s['remind_email']) ? $s['remind_email'] : $s['notify_email'], 'Mai nap – ' . count($arr) . ' érkező, ' . count($dep) . ' távozó – Zephyr', $txt);
            $log[] = 'reggeli összefoglaló';
        }
    }
    return $log;
}

/* ---- értékeléskérő levél (csak a tulajdonos jóváhagyására megy ki) ---- */
function uz_review_mail($db, $b) {
    $s = $db['settings']; $g = $db['uz']['beall']['google']; $nm = trim((string) $b['name']);
    $l = isset($b['lang']) ? $b['lang'] : 'hu';
    $L = array(
        'hu' => array('Köszönjük, hogy nálunk nyaralt! – Zephyr Apartmanház', "Kedves %s!\n\nKöszönjük, hogy a Zephyr Apartmanházat választotta! Reméljük, jól érezte magát nálunk Zamárdiban.\n\nNagy segítség lenne számunkra, ha egy rövid értékelésben megírná a véleményét:\n%s\n\nSzeretettel várjuk vissza!\nEmese, Balázs és a Zephyr Apartmanház"),
        'de' => array('Danke für Ihren Aufenthalt! – Zephyr Apartmanház', "Liebe/r %s,\n\nvielen Dank, dass Sie sich für das Zephyr Apartmanház entschieden haben! Wir hoffen, Sie hatten eine schöne Zeit in Zamárdi.\n\nÜber eine kurze Bewertung würden wir uns sehr freuen:\n%s\n\nWir freuen uns auf Ihren nächsten Besuch!\nEmese, Balázs und das Zephyr Apartmanház"),
        'en' => array('Thank you for staying with us! – Zephyr Apartmanház', "Dear %s,\n\nthank you for choosing Zephyr Apartmanház! We hope you enjoyed your stay in Zamárdi.\n\nIt would help us a lot if you could leave a short review:\n%s\n\nWe look forward to welcoming you again!\nEmese, Balázs and Zephyr Apartmanház"),
    );
    $x = isset($L[$l]) ? $L[$l] : $L['en'];
    return send_mail($s, $b['email'], $x[0], sprintf($x[1], $nm !== '' ? $nm : ($l === 'hu' ? 'Vendégünk' : ($l === 'de' ? 'Gast' : 'Guest')), $g));
}

function uz_out($db, $msg = '') {
    $u = uz_data($db);
    if (fh_limited()) { $u['notes'] = array(); $u['review'] = array(); $u['beall'] = array('jutalek' => array(), 'tak_nev' => '', 'tak_tel' => '', 'tak_email' => '', 'google' => '', 'reggeli_on' => 0, 'mentes_on' => 0); $GLOBALS['FH_NOBK'] = 1; }   /* korlátozott felhasználó: vendégjegyzet, beállítás, mentéslista nem megy ki */
    out(array('ok' => true, 'message' => $msg, 'uz' => array('hibak' => array_values($u['hibak']), 'keszlet' => array_values($u['keszlet']), 'hiany' => (object) array_map(function ($m) { return (object) $m; }, $u['hiany']), 'shop' => uz_shop($u), 'notes' => (object) $u['notes'], 'review' => (object) $u['review'], 'beall' => $u['beall'], 'backup_at' => (int) $u['backup_at']), 'backups' => empty($GLOBALS['FH_NOBK']) ? uz_backups() : array()));
}
function uz_find($list, $id) { foreach ($list as $i => $x) { if ($x['id'] === $id) { return $i; } } fail('Nincs ilyen tétel.', 404); }

function uz_route($r, $method, $P) {
    if ($r !== 'uz' && strpos($r, 'uz_') !== 0) { return; }
    $db = db_load(); require_admin($db); uz_data($db); $u = &$db['uz'];
    if ($r === 'uz') { db_save($db); uz_out($db); }
    if ($r === 'uz_kep') {   /* hibafotó (csak adminnak) */
        $id = preg_replace('/[^a-f0-9]/', '', isset($P['id']) ? (string) $P['id'] : (isset($_GET['id']) ? (string) $_GET['id'] : ''));
        $f = uz_dir('uz-kepek') . '/' . $id . '.txt';
        out(array('ok' => true, 'src' => $id && is_file($f) ? file_get_contents($f) : ''));
    }
    if ($r === 'uz_mentes_get') {
        $f = basename(isset($P['f']) ? (string) $P['f'] : (isset($_GET['f']) ? (string) $_GET['f'] : ''));
        $p = uz_dir('mentesek') . '/' . $f;
        if (!preg_match('/^Zephyr-[a-z-]+-\d{4}-\d{2}-\d{2}\.(json|csv)$/', $f) || !is_file($p)) { fail('Nincs ilyen mentés.', 404); }
        out(array('ok' => true, 'f' => $f, 'data' => file_get_contents($p)));
    }
    if ($method !== 'POST') { fail('POST kell.', 405); }
    switch ($r) {
    case 'uz_hiba':
        $do = isset($P['do']) ? (string) $P['do'] : 'add';
        $kep = isset($P['kep']) ? (string) $P['kep'] : '';
        if ($kep !== '' && (strpos($kep, 'data:image/jpeg;base64,') !== 0 || strlen($kep) > 3000000)) { fail('A fotó nem menthető (túl nagy vagy hibás).'); }
        $aptok = array_keys(apartments($db['settings'], true)); $aptok[] = 'kozos';
        if ($do === 'add') {
            $txt = clean_ml(isset($P['text']) ? $P['text'] : '', 1000); if ($txt === '') { fail('Írd le a hibát.'); }
            $h = array('id' => uz_id(), 'apt' => in_array(isset($P['apt']) ? $P['apt'] : '', $aptok, true) ? $P['apt'] : 'kozos', 'text' => $txt, 'st' => 'nyitott', 'd' => today(), 'fixed' => '', 'kep' => 0);
            if ($kep !== '') { file_put_contents(uz_dir('uz-kepek') . '/' . $h['id'] . '.txt', $kep); $h['kep'] = 1; }
            array_unshift($u['hibak'], $h); db_save($db); uz_out($db, 'Hiba felvéve.');
        }
        $i = uz_find($u['hibak'], isset($P['id']) ? (string) $P['id'] : ''); $h = &$u['hibak'][$i];
        if ($do === 'del') { @unlink(uz_dir('uz-kepek') . '/' . $h['id'] . '.txt'); array_splice($u['hibak'], $i, 1); db_save($db); uz_out($db, 'Hiba törölve.'); }
        if ($do === 'fix') { $h['st'] = 'javitva'; $h['fixed'] = today(); db_save($db); uz_out($db, 'Javítva.'); }
        if ($do === 'open') { $h['st'] = 'nyitott'; $h['fixed'] = ''; db_save($db); uz_out($db, 'Újra nyitott.'); }
        if (isset($P['text'])) { $t = clean_ml($P['text'], 1000); if ($t !== '') { $h['text'] = $t; } }
        if (isset($P['apt']) && in_array($P['apt'], $aptok, true)) { $h['apt'] = $P['apt']; }
        if (!empty($P['kep_del'])) { @unlink(uz_dir('uz-kepek') . '/' . $h['id'] . '.txt'); $h['kep'] = 0; }
        if ($kep !== '') { file_put_contents(uz_dir('uz-kepek') . '/' . $h['id'] . '.txt', $kep); $h['kep'] = 1; }
        db_save($db); uz_out($db, 'Elmentve.');

    case 'uz_keszlet':
        $do = isset($P['do']) ? (string) $P['do'] : 'add';
        $aptok = array_keys(apartments($db['settings'], true)); $aptok[] = 'kozos';
        if ($do === 'add') {
            $n = clean(isset($P['name']) ? $P['name'] : '', 80); if ($n === '') { fail('Add meg a nevét.'); }
            $u['keszlet'][] = array('id' => uz_id(), 'name' => $n, 'unit' => clean(isset($P['unit']) ? $P['unit'] : '', 20) ?: 'db'); db_save($db); uz_out($db, 'Felvéve: ' . $n);
        }
        if ($do === 'potolva') {   /* pótolva: egy apartman, egy tétel vagy minden */
            $apt = isset($P['apt']) ? (string) $P['apt'] : ''; $id = isset($P['id']) ? (string) $P['id'] : '';
            foreach ($u['hiany'] as $a => $m) {
                if ($apt !== '' && $a !== $apt) { continue; }
                if ($id !== '') { unset($u['hiany'][$a][$id]); } else { $u['hiany'][$a] = array(); }
                if (!$u['hiany'][$a]) { unset($u['hiany'][$a]); }
            }
            db_save($db); uz_out($db, 'Pótolva.');
        }
        $i = uz_find($u['keszlet'], isset($P['id']) ? (string) $P['id'] : ''); $kid = $u['keszlet'][$i]['id'];
        if ($do === 'del') { $n = $u['keszlet'][$i]['name']; array_splice($u['keszlet'], $i, 1); foreach ($u['hiany'] as $a => $m) { unset($u['hiany'][$a][$kid]); if (!$u['hiany'][$a]) { unset($u['hiany'][$a]); } } db_save($db); uz_out($db, 'Törölve: ' . $n); }
        if ($do === 'hiany') {   /* egy apartmanban hány darab hiányzik ebből (− / +) */
            $apt = isset($P['apt']) ? (string) $P['apt'] : ''; if (!in_array($apt, $aptok, true)) { fail('Hiányzó apartman.'); }
            $q = max(0, min(99, (isset($u['hiany'][$apt][$kid]) ? (int) $u['hiany'][$apt][$kid] : 0) + (int) (isset($P['d']) ? $P['d'] : 0)));
            if ($q) { $u['hiany'][$apt][$kid] = $q; } else { unset($u['hiany'][$apt][$kid]); if (empty($u['hiany'][$apt])) { unset($u['hiany'][$apt]); } }
            db_save($db); uz_out($db);
        }
        if (isset($P['name'])) { $n = clean($P['name'], 80); if ($n !== '') { $u['keszlet'][$i]['name'] = $n; } }
        if (isset($P['unit'])) { $u['keszlet'][$i]['unit'] = clean($P['unit'], 20) ?: 'db'; }
        db_save($db); uz_out($db, 'Elmentve.');

    case 'uz_beall':
        $bb = &$u['beall'];
        if (isset($P['jutalek']) && is_array($P['jutalek'])) { foreach (UZ_SRC as $k) { if (isset($P['jutalek'][$k])) { $bb['jutalek'][$k] = uz_pct($P['jutalek'][$k]); } } }
        foreach (array('tak_nev' => 80, 'tak_tel' => 40, 'tak_email' => 120, 'google' => 400) as $k => $mx) { if (isset($P[$k])) { $bb[$k] = clean($P[$k], $mx); } }
        if ($bb['tak_email'] !== '' && !filter_var($bb['tak_email'], FILTER_VALIDATE_EMAIL)) { fail('A takarító e-mail-címe hibás.'); }
        if ($bb['google'] !== '' && !preg_match('~^https?://~i', $bb['google'])) { fail('Az értékelési link https://-sel kezdődjön.'); }
        foreach (array('reggeli_on', 'mentes_on') as $k) { if (isset($P[$k])) { $bb[$k] = $P[$k] ? 1 : 0; } }
        if (isset($P['ado'])) { if (!in_array($P['ado'], array('aam', 'kata', 'nulla', 'afa'), true)) { fail('Ismeretlen adózási mód.'); } $bb['ado'] = (string) $P['ado']; }
        foreach (array('afa_szallas', 'afa_jutalek') as $k) { if (isset($P[$k])) { $bb[$k] = uz_pct($P[$k]); } }
        db_save($db); uz_out($db, 'Elmentve.');

    case 'uz_megj':   /* vendégenkénti megjegyzés (minden foglalásánál látszik) */
        $k = mb_substr((string) (isset($P['k']) ? $P['k'] : ''), 0, 200); if (!preg_match('/^[en]:/', $k)) { fail('Hiányzó vendég.'); }
        $t = clean_ml(isset($P['text']) ? $P['text'] : '', 1000);
        if ($t === '') { unset($u['notes'][$k]); } else { $u['notes'][$k] = $t; }
        db_save($db); uz_out($db, 'Megjegyzés elmentve.');

    case 'uz_review':
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = $db['bookings'][$i]; $do = isset($P['do']) ? (string) $P['do'] : '';
        if ($do === 'skip') { $u['review'][$b['id']] = array('st' => 'kihagy', 't' => time()); db_save($db); uz_out($db, 'Kihagyva.'); }
        if ($do !== 'send') { fail('Ismeretlen művelet.'); }
        if (vk_rokon($b)) { fail('Rokon / ismerős foglalásnál nincs értékeléskérő levél.'); }
        if ($u['beall']['google'] === '') { fail('Előbb add meg az értékelési linket (Bevételi kimutatás oldal, fogaskerék gomb).'); }
        if (empty($b['email'])) { fail('A vendégnek nincs e-mail-címe.'); }
        if (!uz_review_mail($db, $b)) { fail('A levél nem ment el. Próbáld újra később.'); }
        $u['review'][$b['id']] = array('st' => 'kuldve', 't' => time());
        $db['bookings'][$i]['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Értékeléskérő levél elküldve');
        db_save($db); uz_out($db, 'Értékeléskérő levél elküldve: ' . $b['email']);

    case 'uz_ar':   /* naptárszinkronnal jött foglalás ára a kimutatáshoz */
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = &$db['bookings'][$i];
        if (!is_ext($b) && (int) $b['total'] > 0) { fail('Ennek a foglalásnak már van ára.'); }
        $b['total'] = max(0, (int) (isset($P['total']) ? $P['total'] : 0));
        db_save($db); uz_out($db, 'Ár elmentve: ' . money($b['total']));

    case 'uz_mentes_most':
        uz_backup($db); db_save($db); uz_out($db, 'Mentés elkészült.');
    }
    fail('Ismeretlen kérés.', 404);
}
