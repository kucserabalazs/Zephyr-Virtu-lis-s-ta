<?php
/*
 * Zephyr – TÖBB FELHASZNÁLÓ, JOGOSULTSÁGOK (2026-12-09, Balázs 02:47–02:55)
 *  – A tulajdonos (a ZB_ADMIN_EMAIL cím, a régi jelszóval) mindent lát, és csak ő kezeli a felhasználókat.
 *  – Meghívott felhasználó: e-mail-cím + saját jelszó; belépéskor a kódot a saját címére kapja.
 *  – Szintek: admin (mindent lát és kezel), takarito (Takarítási lista, Hibajegyzék, Fogyóanyag + bevásárlólista, Hulladék),
 *    egyeni (a tulajdonos pipálja ki, mihez fér hozzá).
 *  – Akinek nincs joga a Foglalásokhoz („korlátozott”), a foglalásokból csak ezt kapja meg: apartman, dátumok, a vendég neve, létszám,
 *    különleges kérés. Telefonszám, e-mail, pénz, okmányadat, megjegyzés NEM megy ki neki.
 *  – Elfelejtett jelszó / első belépés: e-mailben küldött kóddal új jelszó adható meg (a tulajdonosnak is).
 *
 * Végpontok (?r=…): login · me · password · jelszo_kod · jelszo_uj · felhasznalok · felhasznalo
 * A require_admin() (index.php) minden tulajdonosi kérésnél meghívja az fh_guard()-ot: az dönti el, hogy a belépett felhasználó elérheti-e.
 */

const FH_PERMS = array('ma' => 'Ma', 'fog' => 'Foglalások', 'nap' => 'Naptár', 'prog' => 'Programok', 'tak' => 'Takarítási lista', 'hiba' => 'Hibajegyzék',
    'kesz' => 'Fogyóanyag és bevásárlólista', 'hull' => 'Hulladék', 'fiz' => 'Online fizetések', 'kolt' => 'Kötelező befizetések', 'stat' => 'Bevételi kimutatás',
    'beall' => 'Beállítások', 'ment' => 'Mentések');
const FH_ROLES = array('admin' => 'Admin – mindent lát és kezel', 'takarito' => 'Takarító', 'egyeni' => 'Egyéni');
const FH_TAKARITO = array('tak', 'hiba', 'kesz', 'hull');
/* melyik kéréshez melyik jog kell ('*' = bármely belépett felhasználó). Ami nincs a listában, ahhoz teljes (admin / tulajdonos) jog kell. */
const FH_ROUTES = array(
    'bookings' => '*', 'me' => '*', 'logout' => '*', 'password' => '*', 'waste' => '*', 'uz' => '*', 'uz_kep' => '*',
    'action' => 'fog', 'manual' => 'fog', 'proba_kod' => 'fog', 'vendeg_adat' => 'fog', 'penz' => 'fog', 'teendo' => 'fog', 'adatlap_olvas' => 'fog', 'adatlap_torol' => 'fog', 'adatlap_kuld' => 'fog', 'ajanlat' => 'fog',
    'rokon' => 'fog', 'rokon_uj' => 'fog', 'guest_ev_send' => 'fog', 'guest_ev_preview' => 'fog', 'uz_megj' => 'fog', 'uz_review' => 'fog',
    'waste_save' => 'hull', 'waste_sync' => 'hull', 'remind_test' => 'hull',
    'events_all' => 'prog', 'events_save' => 'prog', 'ev_feeds_save' => 'prog', 'ev_import' => 'prog',
    'fizetesek' => 'fiz', 'fizetes_frissit' => 'fiz', 'szamla_kiallit' => 'fiz', 'szamla_elvet' => 'fiz', 'fizetes_beallitas' => 'fiz',
    'koltseg' => 'kolt', 'koltseg_tetel' => 'kolt', 'koltseg_fiz' => 'kolt', 'koltseg_meres' => 'kolt', 'koltseg_ifa' => 'kolt', 'koltseg_beall' => 'kolt',
    'uz_hiba' => 'hiba', 'uz_keszlet' => 'kesz', 'uz_beall' => 'stat', 'uz_ar' => 'stat', 'uz_mentes_most' => 'ment', 'uz_mentes_get' => 'ment',
    'save_settings' => 'beall', 'test_mail' => 'beall', 'sync' => 'beall', 'ical_raw' => 'beall', 'ext_restore' => 'beall', 'nav_save' => 'beall',
);

function fh_owner_email() { return strtolower(zb_admin_email()); }
function fh_users(&$db) { if (!isset($db['users']) || !is_array($db['users'])) { $db['users'] = array(); } return $db['users']; }
function fh_find($db, $key, $val) { foreach ((isset($db['users']) && is_array($db['users']) ? $db['users'] : array()) as $i => $u) { if (isset($u[$key]) && $u[$key] === $val) { return $i; } } return -1; }
function fh_perms_of($u) {
    if ($u['role'] === 'admin') { return array_keys(FH_PERMS); }
    if ($u['role'] === 'takarito') { return FH_TAKARITO; }
    return array_values(array_intersect(array_keys(FH_PERMS), isset($u['perms']) && is_array($u['perms']) ? $u['perms'] : array()));
}
/* a most belépett felhasználó: array('id', 'email', 'name', 'role', 'perms', 'owner') */
function fh_me() { return isset($GLOBALS['FH_USER']) ? $GLOBALS['FH_USER'] : array('id' => 'owner', 'email' => fh_owner_email(), 'name' => 'Tulajdonos', 'role' => 'owner', 'perms' => array_keys(FH_PERMS), 'owner' => 1); }
function fh_can($k) { $m = fh_me(); return !empty($m['owner']) || in_array($k, $m['perms'], true); }
function fh_full() { $m = fh_me(); return !empty($m['owner']) || $m['role'] === 'admin'; }
function fh_limited() { return !fh_can('fog'); }   /* nem láthatja a vendégek elérhetőségét, a pénzt, az okmányadatot */

/* a require_admin() hívja, miután a belépési kulcs érvényesnek bizonyult ($th = a kulcs kivonata) */
function fh_guard(&$db, $th) {
    $uid = isset($db['tok_user'][$th]) ? (string) $db['tok_user'][$th] : 'owner';
    if ($uid === 'owner') { $GLOBALS['FH_USER'] = array('id' => 'owner', 'email' => fh_owner_email(), 'name' => 'Tulajdonos', 'role' => 'owner', 'perms' => array_keys(FH_PERMS), 'owner' => 1); return; }
    $i = fh_find($db, 'id', $uid);
    if ($i < 0 || !empty($db['users'][$i]['off'])) { unset($db['tokens'][$th], $db['tok_user'][$th]); fail('Ez a hozzáférés megszűnt. Kérd a tulajdonost.', 401); }
    $u = $db['users'][$i];
    $GLOBALS['FH_USER'] = array('id' => $u['id'], 'email' => $u['email'], 'name' => $u['name'], 'role' => $u['role'], 'perms' => fh_perms_of($u), 'owner' => 0);
    $r = isset($GLOBALS['r']) ? (string) $GLOBALS['r'] : '';
    $need = isset(FH_ROUTES[$r]) ? FH_ROUTES[$r] : '!';
    if ($need === '*') { return; }
    if ($need === '!') { if (!fh_full()) { fail('Ehhez nincs jogosultságod.', 403); } return; }
    if (!fh_can($need)) { fail('Ehhez nincs jogosultságod (' . FH_PERMS[$need] . ').', 403); }
}
/* korlátozott felhasználónak (pl. takarító) a foglalásokból csak ennyi megy ki */
function fh_bookings_limited($db) {
    $s = $db['settings']; $list = array(); $keep = array('id', 'ref', 'apt', 'checkin', 'checkout', 'adults', 'children', 'name', 'special', 'source', 'closed', 'dup_of', 'rokon', 'label');
    foreach ($db['bookings'] as $b) {
        $st = eff_status($s, $b); if (!in_array($st, ZB_BLOCKING, true) || $b['checkout'] < add_days(today(), -3)) { continue; }
        $o = array(); foreach ($keep as $k) { if (isset($b[$k])) { $o[$k] = $b[$k]; } }
        $o['status'] = $st; $o['nights'] = nights($b['checkin'], $b['checkout']); if (!empty($b['ext_uid'])) { $o['ext_uid'] = '1'; }
        $o['phone'] = ''; $o['email'] = ''; $o['total'] = 0; $o['tax'] = 0; $o['deposit'] = 0; $o['log'] = array(); $o['admin_note'] = '';
        $list[] = $o;
    }
    usort($list, function ($a, $b) { return strcmp($a['checkin'], $b['checkin']); });
    $aps = array(); foreach ($s['apartments'] as $a) { $aps[] = array('id' => $a['id'], 'name' => $a['name'], 'no' => $a['no'], 'cap' => $a['cap'], 'color' => $a['color'], 'active' => $a['active'], 'price' => 0); }
    return array('today' => today(), 'bookings' => $list, 'settings' => array('apartments' => $aps, 'checkin' => $s['checkin'], 'checkout' => $s['checkout'], 'seasons' => array(), 'price_rules' => array(), 'tax' => 0,
        'deposit_pct' => 0, 'pending_days' => 3, 'pay_days' => 5, 'min_nights' => 1), 'warnings' => array(), 'initial' => false, 'ical_links' => new stdClass(), 'limited' => 1);
}
function fh_public($u) { return array('id' => $u['id'], 'email' => $u['email'], 'name' => $u['name'], 'role' => $u['role'], 'perms' => fh_perms_of($u), 'off' => !empty($u['off']) ? 1 : 0, 'has_pass' => $u['pass'] !== '' ? 1 : 0, 'last' => isset($u['last']) ? (int) $u['last'] : 0); }
function fh_list_out($db, $msg = '') { out(array('ok' => true, 'message' => $msg, 'users' => array_map('fh_public', array_values(fh_users($db))), 'owner_email' => fh_owner_email(), 'perms' => FH_PERMS, 'roles' => FH_ROLES, 'takarito' => FH_TAKARITO)); }
/* egy fiók (tulajdonos vagy felhasználó) e-mail-cím alapján: array('uid', 'email', 'pass', 'idx') vagy null */
function fh_account($db, $email) {
    $email = strtolower(trim((string) $email));
    if ($email === '' || $email === fh_owner_email()) { return array('uid' => 'owner', 'email' => fh_owner_email(), 'pass' => (string) $db['pass'], 'idx' => -1); }
    $i = fh_find($db, 'email', $email); if ($i < 0 || !empty($db['users'][$i]['off'])) { return null; }
    return array('uid' => $db['users'][$i]['id'], 'email' => $email, 'pass' => (string) $db['users'][$i]['pass'], 'idx' => $i);
}
function fh_drop_tokens(&$db, $uid, $keep = '') {
    foreach ($db['tokens'] as $h => $exp) { $o = isset($db['tok_user'][$h]) ? $db['tok_user'][$h] : 'owner'; if ($o === $uid && $h !== $keep) { unset($db['tokens'][$h], $db['tok_user'][$h]); } }
}
function fh_mask($to) { $at = strpos($to, '@'); return substr($to, 0, 2) . str_repeat('•', max(1, $at - 2)) . substr($to, $at); }
function fh_code() { return str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT); }

function fh_route($r, $method, $P) {
    switch ($r) {

    case 'login':   /* e-mail-cím (üresen: a tulajdonos) + jelszó, majd az e-mailben kapott 6 jegyű kód */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load();
        if (!rate_hit($db, 'login', 8, 900)) { db_save($db); fail('Túl sok sikertelen próbálkozás. Várj 15 percet.', 429); }
        $acc = fh_account($db, isset($P['email']) ? $P['email'] : ''); $pw = isset($P['password']) ? (string) $P['password'] : '';
        if (!$acc || $acc['pass'] === '' || !password_verify($pw, $acc['pass'])) { db_save($db); usleep(400000); fail('Hibás e-mail-cím vagy jelszó.', 401); }
        $code = isset($P['code']) ? preg_replace('/\D/', '', (string) $P['code']) : ''; $uid = $acc['uid'];
        if (!isset($db['otp_u']) || !is_array($db['otp_u'])) { $db['otp_u'] = array(); }
        if ($code === '') {
            if (!rate_hit($db, 'otp', 5, 900)) { db_save($db); fail('Túl sok kódkérés. Várj 15 percet.', 429); }
            $c = fh_code(); $db['otp_u'][$uid] = array('h' => hash('sha256', $c), 'exp' => time() + 600, 'tries' => 0); db_save($db);
            $sent = send_mail($db['settings'], $acc['email'], 'Belépési kód: ' . $c . ' – Zephyr admin', "Szia!\n\nA Zephyr admin felületére most valaki a te e-mail-címeddel és a helyes jelszóval próbál belépni.\n\nAz ellenőrzőkód: " . $c . "\n\nA kód 10 percig érvényes. Ha nem te voltál, ne add meg a kódot sehol, és változtasd meg a jelszót.\n");
            if (!$sent) { fail('Nem sikerült elküldeni az ellenőrzőkódot e-mailben. Próbáld újra később.', 500); }
            out(array('ok' => true, 'need_code' => true, 'sent_to' => fh_mask($acc['email'])));
        }
        $o = isset($db['otp_u'][$uid]) ? $db['otp_u'][$uid] : null;
        if (!$o || $o['exp'] < time()) { unset($db['otp_u'][$uid]); db_save($db); fail('Az ellenőrzőkód lejárt. Kérj újat.', 401); }
        if (!hash_equals($o['h'], hash('sha256', $code))) { $db['otp_u'][$uid]['tries']++; if ($db['otp_u'][$uid]['tries'] >= 5) { unset($db['otp_u'][$uid]); } db_save($db); usleep(400000); fail('Hibás ellenőrzőkód.', 401); }
        unset($db['otp_u'][$uid]);
        $tok = bin2hex(random_bytes(24)); $th = hash('sha256', $tok); $db['tokens'][$th] = time() + 30 * 86400;
        if (!isset($db['tok_user']) || !is_array($db['tok_user'])) { $db['tok_user'] = array(); }
        if ($uid !== 'owner') { $db['tok_user'][$th] = $uid; $db['users'][$acc['idx']]['last'] = time(); }
        foreach ($db['tok_user'] as $h => $x) { if (!isset($db['tokens'][$h])) { unset($db['tok_user'][$h]); } }
        db_save($db);
        out(array('ok' => true, 'token' => $tok, 'initial' => $uid === 'owner' && $db['pass'] === ZB_INITIAL_HASH));

    case 'me':
        $db = db_load(); require_admin($db);
        out(array('ok' => true, 'initial' => !empty(fh_me()['owner']) && $db['pass'] === ZB_INITIAL_HASH, 'user' => fh_me(), 'perm_names' => FH_PERMS));

    case 'password':   /* a saját jelszó megváltoztatása (a régi jelszóval) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); $me = fh_me();
        $old = isset($P['old']) ? (string) $P['old'] : ''; $new = isset($P['new']) ? (string) $P['new'] : '';
        $i = $me['id'] === 'owner' ? -1 : fh_find($db, 'id', $me['id']); $cur = $i < 0 ? (string) $db['pass'] : (string) $db['users'][$i]['pass'];
        if (!password_verify($old, $cur)) { fail('A jelenlegi jelszó nem egyezik.'); }
        if (mb_strlen($new) < 8) { fail('Az új jelszó legalább 8 karakter legyen.'); }
        if ($i < 0) { $db['pass'] = password_hash($new, PASSWORD_DEFAULT); } else { $db['users'][$i]['pass'] = password_hash($new, PASSWORD_DEFAULT); }
        fh_drop_tokens($db, $me['id'], hash('sha256', token_in()));   /* a saját többi eszközén kijelentkeztet */
        db_save($db);
        out(array('ok' => true, 'message' => 'Jelszó megváltoztatva. A többi eszközödön újra be kell lépni.'));

    case 'jelszo_kod':   /* elfelejtett jelszó / első belépés: kód a fiók e-mail-címére */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load();
        if (!rate_hit($db, 'jelszo', 5, 900)) { db_save($db); fail('Túl sok kérés. Várj 15 percet.', 429); }
        $acc = fh_account($db, isset($P['email']) ? $P['email'] : '');
        if ($acc) {
            $c = fh_code(); if (!isset($db['pwreset']) || !is_array($db['pwreset'])) { $db['pwreset'] = array(); }
            $db['pwreset'][$acc['uid']] = array('h' => hash('sha256', $c), 'exp' => time() + 900, 'tries' => 0);
            send_mail($db['settings'], $acc['email'], 'Jelszó beállítása – kód: ' . $c . ' – Zephyr admin', "Szia!\n\nA Zephyr admin felületén új jelszó beállítását kérték a te e-mail-címedhez.\n\nA kód: " . $c . "\n\nA kód 15 percig érvényes. Ha nem te kérted, nincs teendőd – a jelszavad nem változik.\n");
        }
        db_save($db); usleep(300000);
        out(array('ok' => true, 'message' => 'Ha ehhez a címhez tartozik hozzáférés, elküldtük rá a kódot. Nézd meg a Spam mappát is.'));

    case 'jelszo_uj':   /* új jelszó a kóddal */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load();
        if (!rate_hit($db, 'jelszo2', 10, 900)) { db_save($db); fail('Túl sok próbálkozás. Várj 15 percet.', 429); }
        $acc = fh_account($db, isset($P['email']) ? $P['email'] : ''); $code = isset($P['code']) ? preg_replace('/\D/', '', (string) $P['code']) : ''; $new = isset($P['new']) ? (string) $P['new'] : '';
        $o = $acc && isset($db['pwreset'][$acc['uid']]) ? $db['pwreset'][$acc['uid']] : null;
        if (!$o || $o['exp'] < time()) { if ($acc) { unset($db['pwreset'][$acc['uid']]); } db_save($db); fail('A kód lejárt vagy nem érvényes. Kérj újat.', 401); }
        if (!hash_equals($o['h'], hash('sha256', $code))) { $db['pwreset'][$acc['uid']]['tries']++; if ($db['pwreset'][$acc['uid']]['tries'] >= 5) { unset($db['pwreset'][$acc['uid']]); } db_save($db); usleep(400000); fail('Hibás kód.', 401); }
        if (mb_strlen($new) < 8) { db_save($db); fail('Az új jelszó legalább 8 karakter legyen.'); }
        unset($db['pwreset'][$acc['uid']]);
        if ($acc['uid'] === 'owner') { $db['pass'] = password_hash($new, PASSWORD_DEFAULT); } else { $db['users'][$acc['idx']]['pass'] = password_hash($new, PASSWORD_DEFAULT); }
        fh_drop_tokens($db, $acc['uid']);   /* minden eszközön újra be kell lépni */
        db_save($db);
        out(array('ok' => true, 'message' => 'Az új jelszó beállítva. Most lépj be vele.'));

    case 'felhasznalok':   /* tulajdonos: a felhasználók listája */
        $db = db_load(); require_admin($db); if (empty(fh_me()['owner'])) { fail('Ezt csak a tulajdonos kezelheti.', 403); }
        fh_list_out($db);

    case 'felhasznalo':   /* tulajdonos: meghívás (add), módosítás (edit), törlés (del), meghívó újraküldése (mail) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); if (empty(fh_me()['owner'])) { fail('Ezt csak a tulajdonos kezelheti.', 403); }
        fh_users($db); $do = isset($P['do']) ? (string) $P['do'] : '';
        $role = isset($P['role']) && isset(FH_ROLES[$P['role']]) ? (string) $P['role'] : 'egyeni';
        $perms = array_values(array_intersect(array_keys(FH_PERMS), isset($P['perms']) && is_array($P['perms']) ? $P['perms'] : array()));
        $name = clean(isset($P['name']) ? $P['name'] : '', 80);
        $invite = function ($u) use ($db) {
            return send_mail($db['settings'], $u['email'], 'Meghívó a Zephyr Apartmanház admin felületére', 'Szia' . ($u['name'] !== '' ? ' ' . $u['name'] : '') . "!\n\nHozzáférést kaptál a Zephyr Apartmanház admin felületéhez.\n\n"
                . "Első belépés:\n1. Nyisd meg az admin oldalt (a linket a tulajdonostól kapod).\n2. Koppints az „Elfelejtettem a jelszavam / első belépés” gombra.\n3. Írd be ezt az e-mail-címet: " . $u['email'] . "\n4. Kódot kapsz e-mailben – azzal állítod be a saját jelszavadat.\n\nEzután az e-mail-címeddel és a jelszavaddal léphetsz be.\n");
        };
        if ($do === 'add') {
            $em = strtolower(clean(isset($P['email']) ? $P['email'] : '', 160));
            if (!filter_var($em, FILTER_VALIDATE_EMAIL)) { fail('Adj meg érvényes e-mail-címet.'); }
            if ($em === fh_owner_email() || fh_find($db, 'email', $em) >= 0) { fail('Ezzel az e-mail-címmel már van hozzáférés.'); }
            if (count($db['users']) >= 20) { fail('Legfeljebb 20 felhasználó vehető fel.'); }
            $u = array('id' => bin2hex(random_bytes(6)), 'email' => $em, 'name' => $name, 'role' => $role, 'perms' => $perms, 'pass' => '', 'off' => 0, 'created' => time());
            $db['users'][] = $u; db_save($db);
            fh_list_out($db, $invite($u) ? 'Meghívó elküldve: ' . $em : 'Felvéve, de a meghívó e-mailt a szerver nem tudta elküldeni – szólj neki, hogy az „első belépés” gombbal állítson be jelszót.');
        }
        $i = fh_find($db, 'id', isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen felhasználó.', 404); }
        if ($do === 'del') { $uid = $db['users'][$i]['id']; array_splice($db['users'], $i, 1); fh_drop_tokens($db, $uid); db_save($db); fh_list_out($db, 'Törölve – minden eszközén kilépett.'); }
        if ($do === 'mail') { fh_list_out($db, $invite($db['users'][$i]) ? 'Meghívó újra elküldve: ' . $db['users'][$i]['email'] : 'A szerver nem tudta elküldeni az e-mailt.'); }
        if ($do === 'edit') {
            $db['users'][$i]['name'] = $name; $db['users'][$i]['role'] = $role; $db['users'][$i]['perms'] = $perms; $db['users'][$i]['off'] = !empty($P['off']) ? 1 : 0;
            if (!empty($P['off'])) { fh_drop_tokens($db, $db['users'][$i]['id']); }
            db_save($db); fh_list_out($db, !empty($P['off']) ? 'Letiltva – minden eszközén kilépett.' : 'Elmentve.');
        }
        fail('Ismeretlen művelet.');
    }
    return false;
}
