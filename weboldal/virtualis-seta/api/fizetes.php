<?php
/*
 * Zephyr Apartmanház – ONLINE FIZETÉS (Barion) + SZÁMLA-ELŐKÉSZÍTÉS (Számlázz.hu Számla Agent)
 * 2026-12-07 · a tulajdonos döntése: „együttes út”
 *
 *  1. A vendég foglalási kérést küld → a tulajdonos jóváhagyja (mint eddig).
 *  2. A jóváhagyó levélben „Fizetés bankkártyával / Apple Pay / Google Pay” gomb → saját fizetőoldal (?r=fizetes):
 *       – választás: 30% előleg VAGY teljes összeg (ha az előleg már megvan: a hátralék),
 *       – számlázási név és cím (a számlához kötelező).
 *  3. „Tovább a biztonságos fizetéshez” → Barion fizetőoldala (kártya, Apple Pay, Google Pay, Barion-tárca).
 *  4. A Barion visszahív (?r=barion_callback) és visszairányítja a vendéget (?r=fizetes_vissza) – mindkettő
 *     a Bariontól kérdezi le a valódi állapotot (v4 PaymentState), így hamis visszajelzés nem fogadható el.
 *  5. Sikeres fizetés: a foglalás „fizetett” lesz, a vendég visszaigazolást kap, a tulajdonos értesítést,
 *     és elkészül a SZÁMLA-PISZKOZAT. Kiállítani csak a tulajdonos gombnyomására lehet (?r=szamla_kiallit).
 *
 * TITKOS KULCSOK: a Barion bolt titkos kulcsa (POSKey) és a Számla Agent kulcs NEM a beállítások között van,
 * hanem a data/kulcsok.php fájlban (a böngészőből nem olvasható, a tulajdonosi felület sem küldi vissza – csak azt, hogy meg van-e adva).
 */

const ZB_KEYS = ZB_DATA_DIR . '/kulcsok.php';
const BARION_API_URLS = array('test' => 'https://api.test.barion.com', 'prod' => 'https://api.barion.com');
function barion_base($env) { $m = getenv('ZB_BARION_MOCK'); return $m ? $m : BARION_API_URLS[$env]; }   /* ZB_BARION_MOCK: csak helyi próbához */
const BARION_OK = 'Succeeded';
const BARION_FINAL_BAD = array('Canceled', 'Failed', 'Expired');

function pay_defaults() {
    return array(
        'barion_on' => 0,            /* 1 = a jóváhagyó levélben és a fizetőoldalon megjelenik a kártyás fizetés */
        'barion_env' => 'test',      /* test = Barion tesztrendszer (próbapénz) · prod = éles */
        'barion_payee' => '',        /* a Barion-tárca e-mail címe, ahová a pénz érkezik (a bolt tulajdonosáé) */
        'barion_pixel' => '',        /* Barion Pixel azonosító (BP-XXXXXXXXXX-XX) – a Barion kötelezővé teszi */
        'szamla_on' => 0,            /* 1 = sikeres fizetés után számla-piszkozat készül */
        'szamla_afa' => 'AAM',       /* áfakulcs a számlán: AAM (alanyi adómentes), 0, 5, 18, 27 … – könyvelővel egyeztetendő */
        'szamla_eszamla' => 1,       /* e-számla (PDF) vagy papír */
        'szamla_kuld' => 1,          /* a Számlázz.hu küldje el a vendégnek e-mailben */
    );
}
function keys_load() {
    if (!is_file(ZB_KEYS)) { return array('barion_test' => '', 'barion_prod' => '', 'szamla' => ''); }
    $t = (string) @file_get_contents(ZB_KEYS); $p = strpos($t, "\n");
    $k = json_decode($p === false ? '' : substr($t, $p + 1), true);
    return array_merge(array('barion_test' => '', 'barion_prod' => '', 'szamla' => ''), is_array($k) ? $k : array());
}
function keys_save($k) {
    if (!is_dir(ZB_DATA_DIR)) { @mkdir(ZB_DATA_DIR, 0750, true); }
    return @file_put_contents(ZB_KEYS, "<?php http_response_code(404); exit; ?>\n" . json_encode($k), LOCK_EX) !== false;
}
function pay_settings($s) { return array_merge(pay_defaults(), array_intersect_key($s, pay_defaults())); }
function barion_ready($s) {
    $p = pay_settings($s); $k = keys_load();
    return !empty($p['barion_on']) && $p['barion_payee'] !== '' && $k['barion_' . $p['barion_env']] !== '';
}

/* ---------------------------------------------------------------- HTTP */
function http_json($method, $url, $data = null, $headers = array(), $timeout = 20) {
    $h = array_merge(array('Accept: application/json'), $headers);
    $body = $data === null ? null : json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($body !== null) { $h[] = 'Content-Type: application/json; charset=utf-8'; }
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, array(CURLOPT_RETURNTRANSFER => true, CURLOPT_CUSTOMREQUEST => $method, CURLOPT_HTTPHEADER => $h,
            CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => $timeout, CURLOPT_SSL_VERIFYPEER => true));
        if ($body !== null) { curl_setopt($c, CURLOPT_POSTFIELDS, $body); }
        $r = curl_exec($c); $code = (int) curl_getinfo($c, CURLINFO_HTTP_CODE); $err = curl_error($c); curl_close($c);
    } else {
        $ctx = stream_context_create(array('http' => array('method' => $method, 'header' => implode("\r\n", $h), 'content' => (string) $body, 'timeout' => $timeout, 'ignore_errors' => true)));
        $r = @file_get_contents($url, false, $ctx); $code = 0; $err = $r === false ? 'kapcsolódási hiba' : '';
        if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) { $code = (int) $m[1]; }
    }
    $j = json_decode($r === false ? '' : (string) $r, true);
    return array($code, is_array($j) ? $j : null, $err, $r === false ? '' : (string) $r);
}

/* ---------------------------------------------------------------- Barion */
function barion_errors($j, $raw = '') {
    if (is_array($j) && !empty($j['Errors'])) { return implode(' · ', array_map(function ($e) { return (isset($e['Title']) ? $e['Title'] . ': ' : '') . (isset($e['Description']) ? $e['Description'] : ''); }, $j['Errors'])); }
    if (is_array($j) && !empty($j['detail'])) { return (string) $j['detail']; }
    return $raw !== '' ? mb_substr(strip_tags($raw), 0, 200) : 'ismeretlen hiba';
}
function barion_state($s, $env, $pid) {
    $k = keys_load(); $key = $k['barion_' . $env];
    if ($key === '' || !preg_match('/^[a-f0-9-]{32,40}$/i', $pid)) { return array(null, 'Hiányzó kulcs vagy hibás azonosító.'); }
    list($code, $j, $err, $raw) = http_json('GET', barion_base($env) . '/v4/payment/' . rawurlencode($pid) . '/paymentstate', null, array('x-pos-key: ' . $key));
    if ($code !== 200 || !is_array($j) || empty($j['Status'])) { return array(null, 'Barion-lekérdezés sikertelen (' . $code . '): ' . ($err ? $err : barion_errors($j, $raw))); }
    return array($j, '');
}

/* ---------------------------------------------------------------- a fizethető tételek (egy foglalás vagy egy csoport) */
function pay_targets($db, $b) {
    $out = array();
    if (!empty($b['group'])) {
        foreach ($db['bookings'] as $x) { if (isset($x['group']) && $x['group'] === $b['group'] && in_array(eff_status($db['settings'], $x), array('approved', 'paid'), true)) { $out[] = $x; } }
    } elseif (in_array(eff_status($db['settings'], $b), array('approved', 'paid'), true)) { $out[] = $b; }
    return $out;
}
function paid_amt($b) {
    if (isset($b['paid_amt'])) { return (int) $b['paid_amt']; }
    return $b['status'] === 'paid' ? (int) $b['deposit'] : 0;   /* korábban kézzel (átutalás) véglegesített: az előleg megvan */
}
function pay_options($db, $b) {
    $t = pay_targets($db, $b); $o = array();
    if (!$t) { return array($t, $o); }
    $dep = 0; $tot = 0; $rem = 0; $any = false;
    foreach ($t as $x) { $p = paid_amt($x); $dep += (int) $x['deposit']; $tot += (int) $x['total']; $rem += max(0, (int) $x['total'] - $p); if ($p > 0) { $any = true; } }
    if (!$any) {
        if ($dep > 0) $o['eloleg'] = array('label' => 'Előleg', 'amount' => $dep, 'note' => 'A fennmaradó ' . money($tot - $dep) . ' érkezéskor fizetendő (SZÉP-kártyával is).');
        $o['teljes'] = array('label' => 'Teljes összeg', 'amount' => $tot, 'note' => 'Érkezéskor nincs több fizetnivaló.');
    } elseif ($rem > 0) {
        $o['maradek'] = array('label' => 'Hátralék', 'amount' => $rem, 'note' => 'Az előleget már megkaptuk – ezzel a teljes szállásdíj rendezve lesz.');
    }
    return array($t, $o);
}
function pay_parts($t, $mode) {
    $p = array();
    foreach ($t as $x) {
        $a = $mode === 'eloleg' ? (int) $x['deposit'] : ($mode === 'teljes' ? (int) $x['total'] : max(0, (int) $x['total'] - paid_amt($x)));
        if ($a > 0) { $p[$x['id']] = $a; }
    }
    return $p;
}
function pay_mode_name($m) { return array('eloleg' => 'előleg', 'teljes' => 'teljes összeg', 'maradek' => 'hátralék')[$m]; }
function pay_link($b) { return api_self_url() . '?r=fizetes&b=' . rawurlencode($b['id']) . '&k=' . guest_key($b); }

/* Barion fizetés indítása – visszaadja a fizetőoldal címét */
function barion_start(&$db, $b, $mode, $bill, $lang) {
    $s = $db['settings']; $p = pay_settings($s); $env = $p['barion_env']; $k = keys_load();
    list($t, $opts) = pay_options($db, $b);
    if (!isset($opts[$mode])) { return array(null, 'Ez a fizetési mód ennél a foglalásnál most nem választható.'); }
    $parts = pay_parts($t, $mode); $sum = array_sum($parts);
    if ($sum < 100) { return array(null, 'Nincs fizetendő összeg.'); }
    $aps = apartments($s); $items = array();
    foreach ($t as $x) {
        if (empty($parts[$x['id']])) { continue; }
        $nm = isset($aps[$x['apt']]) ? $aps[$x['apt']]['name'] : $x['apt'];
        $items[] = array('Name' => 'Szállás – ' . $nm . ' apartman (' . pay_mode_name($mode) . ')', 'Description' => $x['ref'] . ' · ' . hu_date($x['checkin']) . ' – ' . hu_date($x['checkout']) . ' · ' . nights($x['checkin'], $x['checkout']) . ' éj',
            'Quantity' => 1, 'Unit' => 'db', 'UnitPrice' => $parts[$x['id']], 'ItemTotal' => $parts[$x['id']], 'SKU' => $x['ref']);
    }
    $req_id = 'ZP-' . date('ymdHis') . '-' . strtoupper(bin2hex(random_bytes(3)));
    $order = !empty($b['group']) ? $b['group'] : $b['ref'];
    $back = api_self_url() . '?r=fizetes_vissza&b=' . rawurlencode($b['id']) . '&k=' . guest_key($b) . '&q=' . rawurlencode($req_id);
    $req = array('POSKey' => $k['barion_' . $env], 'PaymentType' => 'Immediate', 'PaymentRequestId' => $req_id, 'FundingSources' => array('All'),
        'GuestCheckOut' => true, 'Locale' => $lang === 'en' ? 'en-US' : ($lang === 'de' ? 'de-DE' : 'hu-HU'), 'Currency' => 'HUF', 'OrderNumber' => $order,
        'PayerHint' => $b['email'], 'RedirectUrl' => $back, 'CallbackUrl' => api_self_url() . '?r=barion_callback',
        'Transactions' => array(array('POSTransactionId' => $req_id . '-1', 'Payee' => $p['barion_payee'], 'Total' => $sum, 'Comment' => 'Zephyr Apartmanház – ' . $order, 'Items' => $items)));
    list($code, $j, $err, $raw) = http_json('POST', barion_base($env) . '/v2/Payment/Start', $req);
    if ($code !== 200 || !is_array($j) || empty($j['PaymentId']) || empty($j['GatewayUrl'])) { return array(null, 'A Barion nem indította el a fizetést (' . $code . '): ' . ($err ? $err : barion_errors($j, $raw))); }
    if (!isset($db['payments']) || !is_array($db['payments'])) { $db['payments'] = array(); }
    $db['payments'][$j['PaymentId']] = array('pid' => $j['PaymentId'], 'req' => $req_id, 'env' => $env, 'mode' => $mode, 'amount' => $sum, 'parts' => $parts,
        'order' => $order, 'main' => $b['id'], 'status' => 'Prepared', 'created' => time(), 'done' => 0, 'bill' => $bill, 'email' => $b['email'], 'name' => $b['name'],
        'invoice' => null, 'log' => array(array('t' => time(), 'x' => 'Fizetés indítva: ' . money($sum) . ' (' . pay_mode_name($mode) . ')')));
    foreach (array_keys($parts) as $id) { $i = find_idx($db, $id); if ($i >= 0) { $db['bookings'][$i]['card_t'] = time(); $db['bookings'][$i]['log'][] = array('t' => time(), 's' => $db['bookings'][$i]['status'], 'u' => 'vendég', 'x' => 'Kártyás fizetést indított: ' . money($parts[$id]) . ' (' . pay_mode_name($mode) . ')'); } }
    return array($j['GatewayUrl'], '');
}

/* Barion-állapot alkalmazása: csak a Bariontól lekérdezett állapot számít. Visszaadja: [állapot, üzenet] */
function pay_sync(&$db, $pid) {
    if (empty($db['payments'][$pid])) { return array('', 'Ismeretlen fizetés.'); }
    $pm = $db['payments'][$pid];
    if (!empty($pm['done'])) { return array($pm['status'], ''); }
    list($j, $err) = barion_state($db['settings'], $pm['env'], $pid);
    if (!$j) { $db['payments'][$pid]['log'][] = array('t' => time(), 'x' => $err); return array($pm['status'], $err); }
    $st = (string) $j['Status'];
    if ($st !== $pm['status']) { $db['payments'][$pid]['status'] = $st; $db['payments'][$pid]['log'][] = array('t' => time(), 'x' => 'Barion-állapot: ' . $st); }
    if ($st === BARION_OK) {
        if ((int) round((float) $j['Total']) !== (int) $pm['amount'] || (isset($j['Currency']) && $j['Currency'] !== 'HUF')) {
            $db['payments'][$pid]['log'][] = array('t' => time(), 'x' => 'FIGYELEM: a Barion szerinti összeg (' . $j['Total'] . ' ' . $j['Currency'] . ') eltér a várttól – kézi ellenőrzés kell.');
            $db['payments'][$pid]['done'] = 1; $db['payments'][$pid]['mismatch'] = 1; return array($st, 'Összegeltérés');
        }
        $db['payments'][$pid]['done'] = 1; $db['payments'][$pid]['paid_at'] = time();
        $db['payments'][$pid]['funding'] = isset($j['PaymentMethod']) ? (string) $j['PaymentMethod'] : (isset($j['FundingSource']) ? (string) $j['FundingSource'] : '');
        $s = $db['settings']; $mailed = array(); $rk = true;   /* $rk: minden érintett foglalás rokon / ismerős → nincs számla, nincs levél */
        foreach ($pm['parts'] as $id => $amt) {
            $i = find_idx($db, $id); if ($i < 0) { continue; }
            $b = $db['bookings'][$i]; if (empty($b['rokon'])) { $rk = false; }
            vk_pay_add($b, (int) $amt, 'barion', 'szallas', 'Barion – ' . pay_mode_name($pm['mode']));   /* befizetési napló (paid_amt / paid_card így frissül) */
            $txt = 'Kártyás fizetés (Barion) megérkezett: ' . money($amt) . ' – ' . pay_mode_name($pm['mode']);
            if ($b['status'] !== 'paid') { set_status($b, 'paid', $txt, 'Barion'); } else { $b['log'][] = array('t' => time(), 's' => 'paid', 'u' => 'Barion', 'x' => $txt); }
            $db['bookings'][$i] = $b; $mailed[] = $b;
        }
        if ($mailed && !$rk) { mail_paid($s, $mailed[0]); }   /* csoportnál egy levél elég (benne a csoport) */
        send_mail($s, $s['notify_email'] ? $s['notify_email'] : ZB_ADMIN_EMAIL, 'Kártyás fizetés érkezett: ' . money($pm['amount']) . ' – ' . $pm['order'],
            "Szia!\n\nBarion-fizetés érkezett.\n\nFoglalás: {$pm['order']}\nVendég: {$pm['name']}\nÖsszeg: " . money($pm['amount']) . ' (' . pay_mode_name($pm['mode']) . ")\n"
            . ($pm['env'] === 'test' ? "\n(TESZTFIZETÉS – próbapénz, nem valódi pénz.)\n" : '')
            . ($rk ? "\nRokon / ismerős foglalás – számla nem kell.\n" : (!empty(pay_settings($s)['szamla_on']) ? "\nA számla piszkozatként elkészült – a tulajdonosi felületen (Fizetések) nézd át és állítsd ki.\n" : "\nA számlát a Számlázz.hu-ban állítsd ki.\n")));
        if (!empty(pay_settings($s)['szamla_on']) && !$rk) { $db['payments'][$pid]['invoice'] = invoice_draft($db, $db['payments'][$pid]); }
    } elseif (in_array($st, BARION_FINAL_BAD, true)) {
        $db['payments'][$pid]['done'] = 1;
    }
    return array($st, '');
}

/* ---------------------------------------------------------------- Számlázz.hu – piszkozat és kiállítás */
function invoice_draft($db, $pm) {
    $s = $db['settings']; $p = pay_settings($s); $aps = apartments($s); $lines = array();
    $type = $pm['mode'] === 'maradek' ? 'vegszamla' : 'eloleg';
    foreach ($pm['parts'] as $id => $amt) {
        $i = find_idx($db, $id); if ($i < 0) { continue; }
        $b = $db['bookings'][$i]; $nm = isset($aps[$b['apt']]) ? $aps[$b['apt']]['name'] : $b['apt'];
        $lines[] = array('megnevezes' => 'Szállásdíj ' . ($type === 'eloleg' ? 'előleg' : 'hátralék') . ' – ' . $nm . ' apartman, ' . hu_date($b['checkin']) . ' – ' . hu_date($b['checkout']) . ' (' . $b['ref'] . ')',
            'brutto' => (int) $amt, 'afa' => $p['szamla_afa']);
    }
    return array('state' => 'draft', 'type' => $type, 'lines' => $lines, 'total' => (int) $pm['amount'], 'made' => time(), 'number' => '', 'error' => '');
}
function afa_split($brutto, $key) {
    if (!is_numeric($key)) { return array($brutto, 0); }   /* AAM, TAM, EU … – nincs áfa */
    $net = (int) round($brutto / (1 + (float) $key / 100)); return array($net, $brutto - $net);
}
function invoice_xml($db, $pm, $key) {
    $s = $db['settings']; $p = pay_settings($s); $inv = $pm['invoice']; $bill = $pm['bill']; $x = function ($v) { return htmlspecialchars((string) $v, ENT_XML1 | ENT_QUOTES, 'UTF-8'); };
    $d = date('Y-m-d', !empty($pm['paid_at']) ? $pm['paid_at'] : time());
    $t = '';
    foreach ($inv['lines'] as $l) {
        list($net, $vat) = afa_split((int) $l['brutto'], $l['afa']);
        $t .= '<tetel><megnevezes>' . $x($l['megnevezes']) . '</megnevezes><mennyiseg>1</mennyiseg><mennyisegiEgyseg>db</mennyisegiEgyseg><nettoEgysegar>' . $net . '</nettoEgysegar>'
            . '<afakulcs>' . $x($l['afa']) . '</afakulcs><nettoErtek>' . $net . '</nettoErtek><afaErtek>' . $vat . '</afaErtek><bruttoErtek>' . (int) $l['brutto'] . '</bruttoErtek></tetel>';
    }
    return '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
        . '<xmlszamla xmlns="http://www.szamlazz.hu/xmlszamla" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.szamlazz.hu/xmlszamla https://www.szamlazz.hu/szamla/docs/xsds/agent/xmlszamla.xsd">'
        . '<beallitasok><szamlaagentkulcs>' . $x($key) . '</szamlaagentkulcs><eszamla>' . ($p['szamla_eszamla'] ? 'true' : 'false') . '</eszamla><szamlaLetoltes>false</szamlaLetoltes><valaszVerzio>1</valaszVerzio><szamlaKulsoAzon>' . $x($pm['req']) . '</szamlaKulsoAzon></beallitasok>'
        . '<fejlec><keltDatum>' . date('Y-m-d') . '</keltDatum><teljesitesDatum>' . $d . '</teljesitesDatum><fizetesiHataridoDatum>' . $d . '</fizetesiHataridoDatum>'
        . '<fizmod>Bankkártya (Barion)</fizmod><penznem>HUF</penznem><szamlaNyelve>hu</szamlaNyelve><megjegyzes>' . $x('Online fizetés: Barion · ' . $pm['order']) . '</megjegyzes>'
        . '<rendelesSzam>' . $x($pm['order']) . '</rendelesSzam>' . ($inv['type'] === 'eloleg' ? '<elolegszamla>true</elolegszamla>' : '<vegszamla>true</vegszamla>') . '<fizetve>true</fizetve></fejlec>'
        . '<elado></elado>'
        . '<vevo><nev>' . $x($bill['name']) . '</nev><irsz>' . $x($bill['zip']) . '</irsz><telepules>' . $x($bill['city']) . '</telepules><cim>' . $x($bill['addr']) . '</cim>'
        . '<email>' . $x($pm['email']) . '</email><sendEmail>' . ($p['szamla_kuld'] ? 'true' : 'false') . '</sendEmail>' . ($bill['tax'] !== '' ? '<adoszam>' . $x($bill['tax']) . '</adoszam>' : '') . '</vevo>'
        . '<tetelek>' . $t . '</tetelek></xmlszamla>';
}
function invoice_issue(&$db, $pid) {
    $pm = $db['payments'][$pid]; $k = keys_load();
    if ($k['szamla'] === '') { return array(false, 'Add meg a Számla Agent kulcsot (Fizetések → Beállítás).'); }
    $xml = invoice_xml($db, $pm, $k['szamla']);
    if (!function_exists('curl_init')) { return array(false, 'A tárhelyen nincs cURL – a számlát a Számlázz.hu-ban kell kiállítani.'); }
    $tmp = tempnam(sys_get_temp_dir(), 'szla'); file_put_contents($tmp, $xml);
    $c = curl_init('https://www.szamlazz.hu/szamla/');
    curl_setopt_array($c, array(CURLOPT_RETURNTRANSFER => true, CURLOPT_HEADER => true, CURLOPT_POST => true, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => 40,
        CURLOPT_POSTFIELDS => array('action-xmlagentxmlfile' => new CURLFile($tmp, 'text/xml', 'szamla.xml'))));
    $r = curl_exec($c); $hs = (int) curl_getinfo($c, CURLINFO_HEADER_SIZE); $err = curl_error($c); curl_close($c); @unlink($tmp);
    if ($r === false) { return array(false, 'Nem érem el a Számlázz.hu-t: ' . $err); }
    $head = substr($r, 0, $hs); $hdr = array();
    foreach (preg_split('/\r?\n/', $head) as $ln) { if (strpos($ln, ':') !== false) { list($a, $v) = explode(':', $ln, 2); $hdr[strtolower(trim($a))] = trim($v); } }
    if (!empty($hdr['szlahu_error_code']) || !empty($hdr['szlahu_error'])) {
        $msg = 'Számlázz.hu hiba ' . (isset($hdr['szlahu_error_code']) ? $hdr['szlahu_error_code'] : '') . ': ' . urldecode(isset($hdr['szlahu_error']) ? $hdr['szlahu_error'] : '');
        $db['payments'][$pid]['invoice']['error'] = $msg; return array(false, $msg);
    }
    if (empty($hdr['szlahu_szamlaszam'])) { return array(false, 'A Számlázz.hu nem adott vissza számlaszámot – nézd meg a Számlázz.hu-ban, mielőtt újra próbálod.'); }
    $db['payments'][$pid]['invoice']['state'] = 'issued'; $db['payments'][$pid]['invoice']['number'] = $hdr['szlahu_szamlaszam']; $db['payments'][$pid]['invoice']['issued'] = time(); $db['payments'][$pid]['invoice']['error'] = '';
    foreach (array_keys($pm['parts']) as $id) { $i = find_idx($db, $id); if ($i >= 0) { $db['bookings'][$i]['log'][] = array('t' => time(), 's' => $db['bookings'][$i]['status'], 'u' => 'tulajdonos', 'x' => 'Számla kiállítva: ' . $hdr['szlahu_szamlaszam']); } }
    return array(true, 'Kiállítva: ' . $hdr['szlahu_szamlaszam']);
}

/* ---------------------------------------------------------------- vendégoldalak (HTML) */
/* $opt (2026-12-10, a „Foglalásom” oldalhoz): 'lang' = a lap nyelve, 'rtl' = jobbról balra írás, 'css' = további stílus, 'nopixel' = Barion-pixel nélkül */
function pay_page_shell($s, $title, $inner, $opt = array()) {
    $p = pay_settings($s); $px = empty($opt['nopixel']) && preg_match('/^BP-[A-Za-z0-9]{10}-\d{2}$/', $p['barion_pixel']) ? $p['barion_pixel'] : '';
    $pixel = $px ? "<script>window['bp']=window['bp']||function(){(window['bp'].q=window['bp'].q||[]).push(arguments);};window['bp'].l=1*new Date();"
        . "(function(){var s=document.createElement('script');s.async=true;s.src='https://pixel.barion.com/bp.js';var f=document.getElementsByTagName('script')[0];f?f.parentNode.insertBefore(s,f):document.head.appendChild(s);})();"
        . "window['barion_pixel_id']='" . $px . "';bp('init','addBarionPixelId',window['barion_pixel_id']);</script>"
        . '<noscript><img height="1" width="1" style="display:none" alt="" src="https://pixel.barion.com/a.gif?ba_pixel_id=\'' . $px . '\'&ev=contentView&noscript=1"></noscript>' : '';
    header('Content-Type: text/html; charset=utf-8'); header('X-Robots-Tag: noindex'); header('Cache-Control: no-store');
    return '<!DOCTYPE html><html lang="' . (isset($opt['lang']) ? eh($opt['lang']) : 'hu') . '"' . (!empty($opt['rtl']) ? ' dir="rtl"' : '') . '><head><meta charset="utf-8">' . $pixel . '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' . eh($title) . ' – Zephyr Apartmanház</title>'
        . '<style>*{box-sizing:border-box}body{margin:0;background:#EEF2F7;font-family:Inter,"Segoe UI",Helvetica,Arial,sans-serif;color:#22313F;font-size:17px;line-height:1.55}'
        . '.w{max-width:620px;margin:0 auto;padding:20px 14px 40px}.card{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(11,47,94,.12)}'
        . '.hd{background:#0B2F5E;border-bottom:4px solid #D4A13A;padding:20px 24px;display:flex;justify-content:space-between;align-items:center}.hd b{display:block;font-size:24px;letter-spacing:5px;color:#E4BB63}.hd small{font-size:12px;letter-spacing:3px;color:#DDE8F2}.hd i{font-style:normal;font-size:30px;color:#E4BB63}'
        . '.bd{padding:24px}h1{margin:0 0 8px;font-size:25px;line-height:1.25;color:#0B2F5E}.tk{border:2px solid #D4A13A;border-radius:16px;background:#F7F9FC;padding:14px 18px;margin:16px 0}'
        . '.tk .rf{font-size:12px;letter-spacing:3px;color:#8A5D0C;font-weight:700}.row{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid #E1E8F0}.row:last-child{border:0}.row span{color:#5B6B7C}.row b{color:#07182C;text-align:right}.row b.m,.opt .a{white-space:nowrap}'
        . '.opt{display:block;border:2px solid #D7E0EA;border-radius:14px;padding:14px 16px;margin:10px 0;cursor:pointer}.opt:has(input:checked){border-color:#0B2F5E;background:#F2F6FB}.opt input{width:22px;height:22px;vertical-align:middle;margin:0 10px 0 0;accent-color:#0B2F5E}'
        . '.opt .a{float:right;font-size:21px;font-weight:800;color:#0B2F5E}.opt .n{display:block;font-size:14px;color:#5B6B7C;margin:4px 0 0 32px}'
        . 'label.f{display:block;font-size:14px;font-weight:700;color:#0B2F5E;margin:12px 0 4px}input.t{width:100%;font-size:17px;padding:12px 14px;border:1.5px solid #C9D4E0;border-radius:11px}.two{display:grid;grid-template-columns:1fr 2fr;gap:10px}'
        . '.btn{display:block;width:100%;margin:22px 0 8px;padding:17px;border:0;border-radius:14px;background:#0B2F5E;color:#fff;font-size:19px;font-weight:800;text-align:center;text-decoration:none;cursor:pointer;border-bottom:4px solid #D4A13A}'
        . '.btn.g{background:#fff;color:#0B2F5E;border:2px solid #0B2F5E}.mt{font-size:14px;color:#5B6B7C}.ok{background:#E3F5EA;color:#1D7446}.no{background:#FDE7E7;color:#9B1C1C}.wt{background:#FFF4D6;color:#8A5D0C}'
        . '.pill{display:inline-block;padding:7px 14px;border-radius:999px;font-size:14px;font-weight:700}.ft{background:#07182C;color:#DDE8F2;padding:18px 24px;font-size:14px}.ft b{color:#E4BB63}.test{background:#FFF4D6;color:#8A5D0C;border-radius:12px;padding:10px 14px;font-weight:700;margin-bottom:14px}'
        . '.pm{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.pm span{border:1px solid #D7E0EA;border-radius:8px;padding:4px 10px;font-size:13px;font-weight:700;color:#0B2F5E;background:#fff}' . (isset($opt['css']) ? $opt['css'] : '') . '</style></head><body><div class="w"><div class="card">'
        . '<div class="hd"><div><b>ZEPHYR</b><small>APARTMANHÁZ · ZAMÁRDI · BALATON</small></div><i>&#9973;</i></div><div class="bd">' . $inner . '</div>'
        . '<div class="ft"' . (!empty($opt['rtl']) ? ' dir="ltr" style="text-align:right"' : '') . '><b>Zephyr Apartmanház</b><br>' . eh($s['address']) . '<br>Tel.: ' . eh($s['phone']) . ($s['ntak'] ? '<br><span style="color:#8FA3B8;font-size:12px">NTAK: ' . eh($s['ntak']) . '</span>' : '') . '</div></div></div></body></html>';
}
function pay_ticket($s, $t) {
    $aps = apartments($s); $h = '';
    foreach ($t as $x) {
        $nm = isset($aps[$x['apt']]) ? $aps[$x['apt']]['name'] : $x['apt'];
        $h .= '<div class="tk"><div class="rf">HAJÓJEGY · ' . eh($x['ref']) . '</div><div style="font-size:21px;font-weight:800;color:#0B2F5E;margin:2px 0 8px">' . eh($nm) . ' apartman</div>'
            . '<div class="row"><span>Érkezés – távozás</span><b>' . eh(hu_date($x['checkin'])) . ' – ' . eh(hu_date($x['checkout'])) . '</b></div>'
            . '<div class="row"><span>Végösszeg (idegenforgalmi adóval)</span><b class="m">' . eh(money($x['total'])) . '</b></div>'
            . (paid_amt($x) ? '<div class="row"><span>Eddig befizetve</span><b class="m">' . eh(money(paid_amt($x))) . '</b></div>' : '') . '</div>';
    }
    return $h;
}
function pay_page($db, $b, $msg = '', $prev = array()) {
    $s = $db['settings']; $p = pay_settings($s);
    list($t, $opts) = pay_options($db, $b);
    $test = $p['barion_env'] === 'test' ? '<div class="test">TESZT ÜZEMMÓD – próbapénzes fizetés, valódi pénz nem mozdul.</div>' : '';
    if (!barion_ready($s)) { return pay_page_shell($s, 'Fizetés', '<h1>Az online fizetés most nem érhető el</h1><p>Kérjük, használja a levélben kapott átutalási adatokat, vagy hívjon minket: <b>' . eh($s['phone']) . '</b>.</p>'); }
    if (!$t) { return pay_page_shell($s, 'Fizetés', '<h1>Ez a foglalás most nem fizethető</h1><p>' . ($b['status'] === 'pending' ? 'A foglalási kérés még jóváhagyásra vár – a jóváhagyó levélben küldjük a fizetés lehetőségét.' : 'Kérjük, hívjon minket: <b>' . eh($s['phone']) . '</b>.') . '</p>'); }
    if (!$opts) { return pay_page_shell($s, 'Fizetés', $test . '<span class="pill ok">Rendezve</span><h1>A szállásdíj teljes egészében rendezve van</h1><p>Szeretettel várjuk Zamárdiban!</p>' . pay_ticket($s, $t)); }
    $first = isset($prev['mode']) && isset($opts[$prev['mode']]) ? $prev['mode'] : array_keys($opts)[0];
    $o = '';
    foreach ($opts as $k => $v) {
        $o .= '<label class="opt"><input type="radio" name="mod" value="' . $k . '"' . ($k === $first ? ' checked' : '') . '><b>' . eh($v['label']) . '</b><span class="a">' . eh(money($v['amount'])) . '</span><span class="n">' . eh($v['note']) . '</span></label>';
    }
    $v = function ($k, $d = '') use ($prev) { return eh(isset($prev[$k]) ? $prev[$k] : $d); };
    $f = '<form method="post" action="?r=fizetes_indit&amp;b=' . eh(rawurlencode($b['id'])) . '&amp;k=' . eh(guest_key($b)) . '">'
        . '<h2 style="font-size:19px;color:#0B2F5E;margin:22px 0 4px">Mennyit szeretne most fizetni?</h2>' . $o
        . '<h2 style="font-size:19px;color:#0B2F5E;margin:24px 0 0">Számlázási adatok</h2><div class="mt">A számlát erre a névre és címre állítjuk ki.</div>'
        . '<label class="f" for="nm">Név (vagy cégnév)</label><input class="t" id="nm" name="nm" required maxlength="120" value="' . $v('name', $b['name']) . '" autocomplete="name">'
        . '<div class="two"><div><label class="f" for="zp">Irányítószám</label><input class="t" id="zp" name="zp" required maxlength="10" value="' . $v('zip') . '" autocomplete="postal-code"></div>'
        . '<div><label class="f" for="ct">Település</label><input class="t" id="ct" name="ct" required maxlength="80" value="' . $v('city') . '" autocomplete="address-level2"></div></div>'
        . '<label class="f" for="ad">Utca, házszám</label><input class="t" id="ad" name="ad" required maxlength="120" value="' . $v('addr') . '" autocomplete="street-address">'
        . '<label class="f" for="tx">Adószám (csak cégnek)</label><input class="t" id="tx" name="tx" maxlength="20" value="' . $v('tax') . '">'
        . '<button class="btn" type="submit">Tovább a biztonságos fizetéshez &rarr;</button>'
        . '<div class="mt">A fizetés a Barion biztonságos oldalán történik. Választható: bankkártya, Apple Pay, Google Pay, Barion-tárca. Kártyaadatait mi nem látjuk és nem tároljuk.</div>'
        . '<div class="pm"><span>Visa</span><span>Mastercard</span><span>Maestro</span><span>Apple Pay</span><span>Google Pay</span><span>Barion</span></div>'
        . '<input type="hidden" name="lang" value="' . eh(isset($_GET['lang']) ? preg_replace('/[^a-z]/', '', $_GET['lang']) : 'hu') . '"></form>';
    return pay_page_shell($s, 'Fizetés', $test . '<span class="pill wt">Jóváhagyva – fizetésre vár</span><h1>Foglalás fizetése</h1><p>Kedves ' . eh($b['name']) . '! Itt bankkártyával, Apple Pay-jel vagy Google Pay-jel rendezheti a foglalását.</p>'
        . ($msg ? '<div class="pill no" style="display:block;border-radius:12px;margin:12px 0">' . eh($msg) . '</div>' : '') . pay_ticket($s, $t) . $f);
}
function pay_result_page($db, $b, $st, $pm) {
    $s = $db['settings']; $home = preg_replace('#/virtualis-seta/api/index\.php$#', '/', api_self_url());
    $test = $pm && $pm['env'] === 'test' ? '<div class="test">TESZT ÜZEMMÓD – próbapénzes fizetés volt.</div>' : '';
    if ($st === BARION_OK) {
        $h = $test . '<span class="pill ok">Sikeres fizetés</span><h1>Köszönjük, a fizetés megérkezett!</h1><p>Befizetve: <b>' . eh(money($pm['amount'])) . '</b> (' . eh(pay_mode_name($pm['mode'])) . '). A foglalása ezzel végleges – a visszaigazolást e-mailben is elküldtük.</p>'
            . pay_ticket($s, pay_targets($db, $b));
    } elseif (in_array($st, BARION_FINAL_BAD, true)) {
        $h = $test . '<span class="pill no">A fizetés nem sikerült</span><h1>A fizetés megszakadt</h1><p>Pénz nem került levonásra. Újra megpróbálhatja, vagy fizethet átutalással a levélben kapott adatokkal.</p>'
            . '<a class="btn" href="' . eh(pay_link($b)) . '">Újrapróbálom</a>';
    } else {
        $h = $test . '<span class="pill wt">Feldolgozás alatt</span><h1>A fizetés feldolgozása folyamatban</h1><p>A Barion még nem jelezte a végleges eredményt. Néhány perc múlva e-mailt küldünk; ezt az oldalt frissítheti is.</p>'
            . '<a class="btn" href="' . eh($_SERVER['REQUEST_URI']) . '">Frissítés</a>';
    }
    return pay_page_shell($s, 'Fizetés eredménye', $h . '<a class="btn g" href="' . eh($home) . '">Vissza a Zephyr oldalára</a>');
}
function pay_guest_booking($db) {
    $id = isset($_GET['b']) ? (string) $_GET['b'] : ''; $i = find_idx($db, $id);
    if ($i < 0 || !hash_equals(guest_key($db['bookings'][$i]), isset($_GET['k']) ? (string) $_GET['k'] : '')) { header('Content-Type: text/html; charset=utf-8'); http_response_code(404); echo 'A link nem érvényes.'; exit; }
    return $db['bookings'][$i];
}
function pay_admin_list($db) {
    $o = array();
    foreach ((array) (isset($db['payments']) ? $db['payments'] : array()) as $pm) { $o[] = $pm; }
    usort($o, function ($a, $b) { return $b['created'] - $a['created']; });
    $k = keys_load();
    return array('payments' => array_slice($o, 0, 300), 'pay' => pay_settings($db['settings']),
        'keys' => array('barion_test' => $k['barion_test'] !== '', 'barion_prod' => $k['barion_prod'] !== '', 'szamla' => $k['szamla'] !== ''), 'ready' => barion_ready($db['settings']));
}
