<?php
/*
 * Zephyr – KÖTELEZŐ BEFIZETÉSEK (2026-12-08, Balázs „kezdheted” 21:22)
 *  - Tételek (villany, víz, internet, biztosítás, szemétszállítás, …): szolgáltató, ügyfélszám, telefon, fizetési mód,
 *    összeg, gyakoriság, határidő; „Befizettem” → naplóba kerül, és a következő határidő magától beáll.
 *  - Mérőóra: leolvasási nap emlékeztetővel, óraállás rögzítése, fogyasztás az előző leolvasáshoz képest.
 *  - IFA: havonta a foglalásokból, a TÁVOZÁS hónapja szerint (a VENDÉGEM is az elutaztatáskor zárja le);
 *    bevallás és befizetés a következő hónap 15-éig (ha az hétvége, a következő hétfő – ünnepnapot nem figyel).
 *  - Emlékeztető: e-mail a határidő előtt N nappal (alapból 3) és a határidő napján, ha még nincs pipálva.
 *
 * Végpontok (?r=…, csak bejelentkezve): koltseg (GET: minden adat) · koltseg_tetel (add / edit / del)
 *   · koltseg_fiz (add / del) · koltseg_meres (add / del) · koltseg_ifa (a hónap: VENDÉGEM-es összeg, befizetés) · koltseg_beall
 */

const KT_CAT = array('kozmu' => 'Közmű', 'ado' => 'Adó, illeték', 'biztositas' => 'Biztosítás', 'szolgaltato' => 'Szolgáltató (internet, tévé, telefon)', 'egyeb' => 'Egyéb');
const KT_FREQ = array('havi' => 1, 'ketHavi' => 2, 'negyedeves' => 3, 'feleves' => 6, 'eves' => 12, 'egyszeri' => 0);
const KT_PM = array('csoportos' => 'Csoportos beszedés', 'atutalas' => 'Átutalás', 'csekk' => 'Csekk', 'kartya' => 'Bankkártya', 'keszpenz' => 'Készpénz', 'egyeb' => 'Egyéb');

function kt_data(&$db) {
    if (!isset($db['kolt']) || !is_array($db['kolt'])) { $db['kolt'] = array(); }
    $k = &$db['kolt'];
    foreach (array('items' => array(), 'ifa' => array(), 'mailed' => array()) as $x => $v) { if (!isset($k[$x]) || !is_array($k[$x])) { $k[$x] = $v; } }
    if (!isset($k['days'])) { $k['days'] = 3; }
    return $k;
}
function kt_id() { return substr(bin2hex(random_bytes(6)), 0, 10); }
/* a határidő léptetése N hónappal; az eredeti nap marad (31. → a hónap utolsó napja) */
function kt_add_months($ymd, $n, $day) {
    $y = (int) substr($ymd, 0, 4); $m = (int) substr($ymd, 5, 2) + $n;
    while ($m > 12) { $m -= 12; $y++; }
    $last = (int) date('t', mktime(12, 0, 0, $m, 1, $y));
    return sprintf('%04d-%02d-%02d', $y, $m, min(max(1, (int) $day), $last));
}
/* hétvégére eső határidő → a következő hétfő */
function kt_workday($ymd) { $w = (int) date('N', strtotime($ymd . ' 12:00')); return $w >= 6 ? add_days($ymd, 8 - $w) : $ymd; }

function kt_clean_item($P, $old = array()) {
    $it = $old;
    $it['name'] = clean(isset($P['name']) ? $P['name'] : (isset($old['name']) ? $old['name'] : ''), 80);
    if ($it['name'] === '') { fail('Add meg a tétel nevét (pl. Villany).'); }
    $it['cat'] = isset($P['cat']) && isset(KT_CAT[$P['cat']]) ? $P['cat'] : (isset($old['cat']) ? $old['cat'] : 'egyeb');
    foreach (array('provider' => 80, 'custno' => 60, 'phone' => 40, 'note' => 300, 'unit' => 10) as $f => $max) { if (isset($P[$f])) { $it[$f] = clean($P[$f], $max); } elseif (!isset($it[$f])) { $it[$f] = ''; } }
    $it['paym'] = isset($P['paym']) && isset(KT_PM[$P['paym']]) ? $P['paym'] : (isset($old['paym']) ? $old['paym'] : 'atutalas');
    $it['amount'] = isset($P['amount']) ? max(0, (int) $P['amount']) : (isset($old['amount']) ? (int) $old['amount'] : 0);
    $it['freq'] = isset($P['freq']) && isset(KT_FREQ[$P['freq']]) ? $P['freq'] : (isset($old['freq']) ? $old['freq'] : 'havi');
    if (isset($P['due'])) { $it['due'] = valid_date((string) $P['due']) ? (string) $P['due'] : ''; $it['dday'] = $it['due'] ? (int) substr($it['due'], 8, 2) : 0; }
    if (!isset($it['due'])) { $it['due'] = ''; $it['dday'] = 0; }
    $it['meter'] = isset($P['meter']) ? (!empty($P['meter']) ? 1 : 0) : (isset($old['meter']) ? (int) $old['meter'] : 0);
    $it['read_freq'] = isset($P['read_freq']) && isset(KT_FREQ[$P['read_freq']]) ? $P['read_freq'] : (isset($old['read_freq']) ? $old['read_freq'] : 'havi');
    if (isset($P['read_next'])) { $it['read_next'] = valid_date((string) $P['read_next']) ? (string) $P['read_next'] : ''; $it['rday'] = $it['read_next'] ? (int) substr($it['read_next'], 8, 2) : 0; }
    if (!isset($it['read_next'])) { $it['read_next'] = ''; $it['rday'] = 0; }
    if (!$it['meter']) { $it['read_next'] = ''; }
    if (!isset($it['pays'])) { $it['pays'] = array(); }
    if (!isset($it['reads'])) { $it['reads'] = array(); }
    return $it;
}

/* IFA havonta, a távozás hónapja szerint – csak a ténylegesen megszálló vendégek (jóváhagyott / fizetett saját foglalás, nem zárt naptáras foglalás) */
function kt_ifa_months($db) {
    $s = $db['settings']; $rate = isset($s['tax']) ? (int) $s['tax'] : 0; $t = today(); $cur = substr($t, 0, 7); $o = array();
    foreach ($db['bookings'] as $b) {
        $st = eff_status($s, $b); $ext = is_ext($b);
        $stay = $ext ? (empty($b['closed']) && empty($b['dup_of'])) : in_array($st, array('approved', 'paid'), true);
        if (!$stay) { continue; }
        $mo = substr($b['checkout'], 0, 7); if ($mo > $cur) { continue; }
        if (!isset($o[$mo])) { $o[$mo] = array('m' => $mo, 'amt' => 0, 'n' => 0, 'est' => 0, 'unknown' => 0, 'nights' => 0, 'done' => 0, 'past' => 0); }
        $n = nights($b['checkin'], $b['checkout']); $ad = (int) $b['adults'];
        $o[$mo]['n']++;
        if ($b['checkout'] <= $t) { $o[$mo]['past']++; if (!empty($b['todo']['elutaz'])) { $o[$mo]['done']++; } }   /* elutaztatás: csak a már távozottaknál számít */
        if ((int) $b['tax'] > 0) { $o[$mo]['amt'] += (int) $b['tax']; $o[$mo]['nights'] += $ad * $n; }
        elseif ($ad > 0) { $o[$mo]['amt'] += $ad * $n * $rate; $o[$mo]['est']++; $o[$mo]['nights'] += $ad * $n; }
        else { $o[$mo]['unknown']++; }   /* pl. Airbnb-foglalás létszám nélkül – a VENDÉGEM-es összeg a mérvadó */
    }
    $k = isset($db['kolt']['ifa']) ? $db['kolt']['ifa'] : array();
    foreach ($o as $mo => $x) {
        $o[$mo]['due'] = kt_workday(kt_add_months($mo . '-01', 1, 15));
        $o[$mo]['open'] = $mo === $cur ? 1 : 0;   /* a folyó hónap még nem zárult le */
        foreach (array('vg_amt', 'paid_d', 'paid_amt', 'note') as $f) { $o[$mo][$f] = isset($k[$mo][$f]) ? $k[$mo][$f] : ''; }
    }
    krsort($o);
    return array_values($o);
}

/* a Ma képernyőhöz és az e-mailhez: ami a következő N napban esedékes vagy már lejárt */
function kt_due_list($db, $days) {
    $t = today(); $lim = add_days($t, $days); $o = array();
    foreach (kt_data($db)['items'] as $it) {
        if (!empty($it['due']) && $it['due'] <= $lim) { $o[] = array('k' => 'fiz', 'id' => $it['id'], 'name' => $it['name'], 'date' => $it['due'], 'amt' => (int) $it['amount'], 'late' => $it['due'] < $t ? 1 : 0); }
        if (!empty($it['meter']) && !empty($it['read_next']) && $it['read_next'] <= $lim) { $o[] = array('k' => 'meres', 'id' => $it['id'], 'name' => $it['name'], 'date' => $it['read_next'], 'amt' => 0, 'late' => $it['read_next'] < $t ? 1 : 0); }
    }
    foreach (kt_ifa_months($db) as $x) {
        if ($x['open'] || $x['paid_d'] || $x['due'] > $lim) { continue; }
        $o[] = array('k' => 'ifa', 'id' => $x['m'], 'name' => 'IFA bevallás és befizetés – ' . $x['m'], 'date' => $x['due'], 'amt' => (int) ($x['vg_amt'] !== '' ? $x['vg_amt'] : $x['amt']), 'late' => $x['due'] < $t ? 1 : 0);
    }
    usort($o, function ($a, $b) { return strcmp($a['date'], $b['date']); });
    return $o;
}

/* naponta (a vk_daily hívja): e-mail az esedékes tételekről – határidő előtt N nappal és a határidő napján, egyszer-egyszer */
function kt_daily(&$db) {
    kt_data($db); $s = $db['settings']; $t = today(); $days = max(0, (int) $db['kolt']['days']); $rows = array();
    foreach (kt_due_list($db, $days) as $x) {
        $key = $x['k'] . '|' . $x['id'] . '|' . $x['date'] . '|' . ($x['date'] <= $t ? 'nap' : 'elotte');
        if (isset($db['kolt']['mailed'][$key])) { continue; }
        if ($x['date'] < $t && isset($db['kolt']['mailed'][$x['k'] . '|' . $x['id'] . '|' . $x['date'] . '|nap'])) { continue; }
        $db['kolt']['mailed'][$key] = time();
        $what = $x['k'] === 'meres' ? 'Óraleolvasás' : 'Befizetés';
        $rows[] = '- ' . $x['name'] . ': ' . $what . ($x['date'] < $t ? ' – LEJÁRT (' : ' – határidő: ') . hu_date($x['date']) . ($x['date'] < $t ? ')' : '') . ($x['amt'] ? ', kb. ' . money($x['amt']) : '');
    }
    foreach ($db['kolt']['mailed'] as $k => $v) { if ($v < time() - 400 * 86400) { unset($db['kolt']['mailed'][$k]); } }   /* régi jelölések törlése */
    if ($rows) {
        $to = !empty($s['remind_email']) ? $s['remind_email'] : $s['notify_email'];
        send_mail($s, $to, 'Esedékes befizetések – Zephyr', "Esedékes kötelező befizetések és óraleolvasások:\n\n" . implode("\n", $rows) . "\n\nAz admin appban: Több → Kötelező befizetések. Ha kifizetted, ott pipáld ki („Befizettem”), és a következő határidő magától beáll.\n");
        return array(count($rows) . ' befizetési emlékeztető');
    }
    return array();
}

function kt_out($db, $msg = '') {
    $k = kt_data($db);
    out(array('ok' => true, 'message' => $msg, 'items' => array_values($k['items']), 'ifa' => kt_ifa_months($db), 'days' => (int) $k['days'],
        'due' => kt_due_list($db, (int) $k['days']), 'today' => today(), 'tax_rate' => isset($db['settings']['tax']) ? (int) $db['settings']['tax'] : 0, 'cats' => KT_CAT, 'freqs' => array_keys(KT_FREQ), 'pms' => KT_PM));
}
function kt_find($db, $id) { foreach (kt_data($db)['items'] as $i => $it) { if ($it['id'] === $id) { return $i; } } fail('Nincs ilyen tétel.', 404); }

function kt_route($r, $method, $P) {
    if (strpos($r, 'koltseg') !== 0) { return; }
    $db = db_load(); require_admin($db); kt_data($db);
    if ($r !== 'koltseg' && $method !== 'POST') { fail('POST kell.', 405); }
    $items = &$db['kolt']['items'];
    switch ($r) {
    case 'koltseg':
        kt_out($db);

    case 'koltseg_tetel':
        $do = isset($P['do']) ? $P['do'] : 'add';
        if ($do === 'add') { $it = kt_clean_item($P); $it['id'] = kt_id(); $it['created'] = time(); $items[] = $it; db_save($db); kt_out($db, 'Tétel felvéve: ' . $it['name']); }
        $i = kt_find($db, isset($P['id']) ? (string) $P['id'] : '');
        if ($do === 'del') { $nm = $items[$i]['name']; array_splice($items, $i, 1); db_save($db); kt_out($db, 'Tétel törölve: ' . $nm); }
        $items[$i] = kt_clean_item($P, $items[$i]); db_save($db); kt_out($db, 'Elmentve.');

    case 'koltseg_fiz':   /* Befizettem: naplóba + a következő határidő */
        $i = kt_find($db, isset($P['id']) ? (string) $P['id'] : ''); $it = &$items[$i];
        if (isset($P['do']) && $P['do'] === 'del') {
            foreach ($it['pays'] as $j => $p) { if ($p['id'] === (string) $P['pid']) { array_splice($it['pays'], $j, 1); break; } }
            db_save($db); kt_out($db, 'Befizetés törölve a naplóból. (A határidőt, ha kell, a tétel szerkesztésénél állítsd vissza.)');
        }
        $d = isset($P['d']) && valid_date((string) $P['d']) ? (string) $P['d'] : today();
        $amt = max(0, (int) (isset($P['amt']) ? $P['amt'] : $it['amount']));
        $it['pays'][] = array('id' => kt_id(), 'd' => $d, 'amt' => $amt, 'per' => $it['due'], 'n' => clean(isset($P['n']) ? $P['n'] : '', 200));
        $mo = KT_FREQ[$it['freq']];
        if ($it['due']) { $it['due'] = $mo ? kt_add_months($it['due'], $mo, $it['dday'] ?: (int) substr($it['due'], 8, 2)) : ''; }
        db_save($db); kt_out($db, 'Befizetés rögzítve: ' . money($amt) . ($it['due'] ? ' · következő határidő: ' . hu_date($it['due']) : ''));

    case 'koltseg_meres':   /* óraállás */
        $i = kt_find($db, isset($P['id']) ? (string) $P['id'] : ''); $it = &$items[$i];
        if (isset($P['do']) && $P['do'] === 'del') {
            foreach ($it['reads'] as $j => $p) { if ($p['id'] === (string) $P['rid']) { array_splice($it['reads'], $j, 1); break; } }
            db_save($db); kt_out($db, 'Óraállás törölve.');
        }
        $v = isset($P['v']) ? (float) str_replace(',', '.', (string) $P['v']) : -1; if ($v < 0) { fail('Írd be az óraállást.'); }
        $d = isset($P['d']) && valid_date((string) $P['d']) ? (string) $P['d'] : today();
        $it['reads'][] = array('id' => kt_id(), 'd' => $d, 'v' => $v, 'n' => clean(isset($P['n']) ? $P['n'] : '', 200));
        usort($it['reads'], function ($a, $b) { return strcmp($a['d'], $b['d']); });
        $mo = KT_FREQ[$it['read_freq']];
        if ($it['read_next'] && $it['read_next'] <= add_days($d, 20)) { $it['read_next'] = $mo ? kt_add_months($it['read_next'], $mo, $it['rday'] ?: (int) substr($it['read_next'], 8, 2)) : ''; }
        db_save($db); kt_out($db, 'Óraállás rögzítve' . ($it['read_next'] ? ' · következő leolvasás: ' . hu_date($it['read_next']) : '') . '.');

    case 'koltseg_ifa':   /* egy hónap IFA-ja: a VENDÉGEM szerinti összeg, a befizetés dátuma és összege */
        $mo = isset($P['m']) ? (string) $P['m'] : ''; if (!preg_match('/^\d{4}-\d{2}$/', $mo)) { fail('Hibás hónap.'); }
        $x = isset($db['kolt']['ifa'][$mo]) ? $db['kolt']['ifa'][$mo] : array();
        if (isset($P['vg_amt'])) { $x['vg_amt'] = $P['vg_amt'] === '' ? '' : max(0, (int) $P['vg_amt']); }
        if (isset($P['paid_d'])) { $x['paid_d'] = valid_date((string) $P['paid_d']) ? (string) $P['paid_d'] : ''; }
        if (isset($P['paid_amt'])) { $x['paid_amt'] = $P['paid_amt'] === '' ? '' : max(0, (int) $P['paid_amt']); }
        if (isset($P['note'])) { $x['note'] = clean($P['note'], 300); }
        $db['kolt']['ifa'][$mo] = $x; db_save($db);
        kt_out($db, !empty($x['paid_d']) ? 'IFA ' . $mo . ': befizetve ' . hu_date($x['paid_d']) . '.' : 'Elmentve.');

    case 'koltseg_beall':
        $db['kolt']['days'] = max(0, min(30, (int) (isset($P['days']) ? $P['days'] : 3))); db_save($db); kt_out($db, 'Elmentve: emlékeztető ' . $db['kolt']['days'] . ' nappal előtte.');
    }
    fail('Ismeretlen kérés.', 404);
}
