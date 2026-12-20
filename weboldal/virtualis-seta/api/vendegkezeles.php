<?php
/*
 * Zephyr – VENDÉGKEZELÉS (2026-12-08, Balázs „mehet, kezdj neki” – terv: claude/vendegkezeles-terv.md)
 *  1. Befizetési napló: foglalásonként bármennyi befizetés (dátum, összeg, mód, szállásdíj/IFA) – javítható, törölhető.
 *  2. Vendég-adatlap: saját link foglalásonként, a vendég nyelvén (24 nyelv); minden vendég adatai + számlázási adatok,
 *     titkosítva tárolva; törlés KÉZZEL, amikor Balázs akarja (2026-12-09: nincs automatikus törlés); automatikus kiküldés és emlékeztetők.
 *  3. Teendőlista: Ajánlat · Adatok · Előleg · Előlegszámla · VENDÉGEM · Hátralék · Végszámla.
 *  4. Árajánlat: kész levél a vendég nyelvén, „Elfogadom – adataim megadása” gombbal; kérésre az időpont lefoglalásával.
 *  A számlákat Balázs kézzel állítja ki (B út, 19:29) – az admin app minden adatot előkészít hozzájuk.
 *
 * Végpontok (?r=…):
 *   vendég:  adatlap (GET b, k, l) · adatlap_ment (POST)
 *   admin:   penz · teendo · vendeg_adat · adatlap_olvas · adatlap_kuld · ajanlat
 */

require_once __DIR__ . '/vendegkezeles-nyelv.php';
require_once __DIR__ . '/felhasznalok.php';   /* több felhasználó, jogosultságok (2026-12-09) */
require_once __DIR__ . '/koltsegek.php';   /* kötelező befizetések (2026-12-08) */
require_once __DIR__ . '/uzemeltetes.php';   /* hibajegyzék, fogyóanyag, kimutatás, mentés, reggeli összefoglaló (2026-12-08) */

const VK_PM = array('atutalas' => 'Átutalás', 'barion' => 'Bankkártya online (Barion)', 'kartya' => 'Bankkártya (terminál)', 'szep_otp' => 'OTP SZÉP-kártya',
    'szep_mbh' => 'MBH SZÉP-kártya', 'szep_kh' => 'K&H SZÉP-kártya', 'keszpenz' => 'Készpénz', 'egyeb' => 'Egyéb');
const VK_TODO = array('offer', 'inv_e', 'vendegem', 'inv_v', 'elutaz', 'vg_torol');   /* vg_torol: utólag rokonná minősített vendég törölve a VENDÉGEM-ből (Balázs, 2026-12-09 02:31) */   /* elutaz: a távozás napján a VENDÉGEM-ben elutaztatva (ez zárja le az IFA-t) */
const VK_RTL = array('ar' => 1, 'ur' => 1);

function vk_defaults() { return array('adat_auto' => 1, 'adat_keep_days' => 3, 'adat_r1' => 7, 'adat_r2' => 3, 'offer_hold_days' => 3); }

/* ---------------------------------------------------------------- ROKON / ISMERŐS (Balázs alapszabálya, 2026-12-09)
   Rokon, barát, ismerős foglalása – akár fizet, akár nem: NINCS számla, NINCS vendégbejelentő lap és VENDÉGEM, NINCS IFA, a vendég nem kap
   automatikus levelet. Csak a pénzt követjük (beírt összeg + befizetések), a kimutatásban külön szakaszban. A naptárban, a takarításban és a
   napi összefoglalóban ugyanúgy szerepel. Bármilyen bejegyzésen be- és kikapcsolható, utólag is (saját foglalás, Szállás.hu / Airbnb foglalás,
   a platformon zárt nap, kézi zárolás). Bekapcsoláskor a beírt végösszeg NEM változik (Balázs, 02:29) – csak az IFA és az előleg nullázódik. */
function vk_rokon($b) { return !empty($b['rokon']); }
/* valaki tényleg ott alszik (érkezés, távozás, takarítás): jóváhagyott / végleges saját foglalás, platformról jött valódi foglalás, vagy rokon / ismerős */
function vk_guest_stay($s, $b) {
    if (!empty($b['test'])) { return false; }   /* próbafoglalás: nincs érkezés, takarítás, VENDÉGEM, IFA, számla */
    if (is_ext($b)) { return vk_rokon($b) || (empty($b['closed']) && empty($b['dup_of'])); }
    return in_array(eff_status($s, $b), array('approved', 'paid'), true);
}
/* hivatalos vendég (VENDÉGEM, elutaztatás, IFA, számla): ugyanez a rokon / ismerős nélkül */
function vk_official_stay($s, $b) { return !vk_rokon($b) && vk_guest_stay($s, $b); }
function vk_rokon_set(&$b, $on, $s) {
    $st = eff_status($s, $b); $ext = is_ext($b);
    if ($on) {
        if (vk_rokon($b)) { return 'A jelölés már be volt kapcsolva.'; }
        if (!$ext && !in_array($st, array('pending', 'approved', 'paid', 'block'), true)) { fail('Lemondott, elutasított, lejárt foglalásnál vagy el nem fogadott ajánlatnál ez nem állítható be.'); }
        $was = vk_official_stay($s, $b);   /* eddig hivatalos vendég volt → lehet, hogy már szerepel a VENDÉGEM-ben */
        $b['rokon_prev'] = array('status' => $b['status'], 'tax' => (int) $b['tax'], 'deposit' => (int) $b['deposit'], 'name' => (string) $b['name']);
        $b['rokon'] = 1; $b['tax'] = 0; $b['deposit'] = 0;   /* a végösszeg változatlan marad */
        if ($was) { $b['rokon_vg'] = 1; if (isset($b['todo']['vg_torol'])) { unset($b['todo']['vg_torol']); } }   /* teendő: törlés a VENDÉGEM-ből még a napi zárás előtt – ki kell pipálni */
        if (!$ext && $st === 'block') {   /* kézi zárolásból (pl. „Család”) vendéges bejegyzés lesz */
            if ($b['name'] === '' && !in_array((string) $b['label'], array('', 'Zárolva'), true)) { $b['name'] = $b['label']; }
            set_status($b, 'paid', 'Rokon / ismerős – a zárolásból foglalás lett (nincs számla, VENDÉGEM, IFA)');
        } elseif (!$ext && $st === 'approved') { set_status($b, 'paid', 'Rokon / ismerős – végleges, előleg-bekérő nélkül (nincs számla, VENDÉGEM, IFA)'); }
        else { $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Rokon / ismerős jelölés bekapcsolva – nincs számla, VENDÉGEM, IFA'); }
        return 'Rokon / ismerős: bekapcsolva. Az összeg változatlan; nincs számla, nincs VENDÉGEM, nincs IFA.' . ($was ? ' FONTOS: ha már szerepel a VENDÉGEM-ben, töröld ki onnan még a napi zárás előtt, és pipáld ki itt.' : '');
    }
    if (!vk_rokon($b)) { return 'A jelölés nem volt bekapcsolva.'; }
    $p = isset($b['rokon_prev']) && is_array($b['rokon_prev']) ? $b['rokon_prev'] : null;
    unset($b['rokon'], $b['rokon_prev'], $b['rokon_vg']); if (isset($b['todo']['vg_torol'])) { unset($b['todo']['vg_torol']); }
    if ($p) {
        $b['tax'] = min((int) $p['tax'], (int) $b['total']); $b['deposit'] = min((int) $p['deposit'], (int) $b['total']);
        if (!$ext && $p['status'] === 'block' && $b['status'] === 'paid') { $b['name'] = $p['name']; set_status($b, 'block', 'Rokon / ismerős jelölés kikapcsolva – újra zárolás'); return 'Kikapcsolva – újra sima zárolás.'; }
        if (!$ext && $p['status'] === 'approved' && $b['status'] === 'paid' && empty($b['pays']) && empty($b['paid_amt'])) { set_status($b, 'approved', 'Rokon / ismerős jelölés kikapcsolva – újra előlegre vár'); return 'Kikapcsolva – újra rendes foglalás (előlegre vár).'; }
    }
    $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Rokon / ismerős jelölés kikapcsolva – újra rendes vendég (számla, VENDÉGEM, IFA)');
    return 'Kikapcsolva – újra rendes vendég. Az IFA-t a „Vendég / ár szerkesztése” lapon ellenőrizd.';
}

/* ---------------------------------------------------------------- nyelv */
function vk_lang($l) {
    $l = strtolower(substr(preg_replace('/[^a-zA-Z]/', '', (string) $l), 0, 2));
    return isset(VK_TR[$l]) ? $l : '';
}
/* a megnyitó eszköz nyelve (a böngésző nyelvi beállítása, preferencia-sorrendben); ha egyik sem a 24 közül: '' */
function vk_dev_lang() {
    $al = isset($_SERVER['HTTP_ACCEPT_LANGUAGE']) ? (string) $_SERVER['HTTP_ACCEPT_LANGUAGE'] : ''; $c = array();
    foreach (explode(',', $al) as $i => $p) { $x = explode(';', trim($p)); $q = 1.0; if (isset($x[1]) && preg_match('/q=([0-9.]+)/', $x[1], $m)) { $q = (float) $m[1]; } $l = vk_lang($x[0]); if ($l && $q > 0) { $c[] = array($q, -$i, $l); } }
    if (!$c) { return ''; }
    rsort($c); return $c[0][2];
}
function vk_pick_lang($want, $b) {
    $l = vk_lang($want); if ($l) { return $l; }
    $l = vk_lang(isset($b['lang']) ? $b['lang'] : ''); if ($l) { return $l; }
    $al = isset($_SERVER['HTTP_ACCEPT_LANGUAGE']) ? (string) $_SERVER['HTTP_ACCEPT_LANGUAGE'] : '';
    foreach (preg_split('/[,;]/', $al) as $p) { $l = vk_lang(trim($p)); if ($l) { return $l; } }
    return 'en';
}
function vk_t($l, $k) {
    static $ix = null, $ix2 = null; if ($ix === null) { $ix = array_flip(VK_KEYS); $ix2 = array_flip(VK_KEYS2); }
    if (isset($ix2[$k])) { $j = $ix2[$k]; return isset(VK_TR2[$l][$j]) ? VK_TR2[$l][$j] : (isset(VK_TR2['en'][$j]) ? VK_TR2['en'][$j] : VK_TR2['hu'][$j]); }
    $i = $ix[$k];
    if (isset(VK_TR[$l][$i])) { return VK_TR[$l][$i]; }
    return isset(VK_TR['en'][$i]) ? VK_TR['en'][$i] : VK_TR['hu'][$i];
}
/* az apartman pontos megnevezése (Balázs, 21:43): az ajtók számozottak – a vendég azonnal lássa, melyik az övé */
const VK_FLOOR = array('korvett' => 0, 'dingi' => 0, 'schooner' => 0, 'fregatt' => 1, 'kaloz' => 1, 'kadett' => 1);   /* a virtuális séta alaprajza szerint */
function vk_apt_info($s, $b, $l) {
    $aps = apartments($s); $a = isset($aps[$b['apt']]) ? $aps[$b['apt']] : array('name' => $b['apt'], 'no' => 0, 'cap' => 0);
    $no = (int) (isset($a['no']) ? $a['no'] : 0); $cap = (int) (isset($a['cap']) ? $a['cap'] : 0);
    $sx = array(1 => '1-es', 2 => '2-es', 3 => '3-as', 4 => '4-es', 5 => '5-ös', 6 => '6-os', 7 => '7-es', 8 => '8-as', 9 => '9-es');
    $nos = $l === 'hu' ? (isset($sx[$no]) ? $sx[$no] : $no . '.') : (string) $no;
    $parts = array();
    if (isset(VK_FLOOR[$b['apt']])) { $parts[] = vk_t($l, VK_FLOOR[$b['apt']] ? 'a_up' : 'a_gf'); }
    if ($cap) { $parts[] = sprintf(vk_t($l, 'a_cap'), $cap); }
    return array('name' => $a['name'], 'no' => $no, 'title' => $a['name'] . ($no ? ' – ' . sprintf(vk_t($l, 'a_no'), $nos) : ''), 'sub' => implode(' · ', $parts));
}
function vk_date($ymd, $l) { return $l === 'hu' ? hu_date($ymd) : date('Y.m.d.', strtotime($ymd . ' 12:00')); }

/* ---------------------------------------------------------------- titkosítás (okmányadatok) */
function vk_key() {
    static $k = null; if ($k !== null) { return $k; }
    $f = ZB_DATA_DIR . '/adatkulcs.php';
    if (!file_exists($f)) {
        if (!is_dir(ZB_DATA_DIR)) { @mkdir(ZB_DATA_DIR, 0750, true); }
        @file_put_contents($f, "<?php http_response_code(404); exit; ?>\n" . base64_encode(random_bytes(32)));
        @chmod($f, 0640);
    }
    $raw = (string) @file_get_contents($f); $p = strpos($raw, "\n");
    $k = base64_decode(trim($p === false ? '' : substr($raw, $p + 1)));
    if (strlen($k) !== 32) { fail('A titkosító kulcs nem olvasható (data/adatkulcs.php).', 500); }
    return $k;
}
function vk_enc($arr) {
    if (!function_exists('openssl_encrypt')) { fail('A tárhelyen nincs titkosítás (OpenSSL), az adatlap nem menthető.', 500); }
    $iv = random_bytes(12); $tag = '';
    $c = openssl_encrypt(json_encode($arr, JSON_UNESCAPED_UNICODE), 'aes-256-gcm', vk_key(), OPENSSL_RAW_DATA, $iv, $tag);
    return base64_encode($iv . $tag . $c);
}
function vk_dec($s) {
    $r = base64_decode((string) $s, true); if ($r === false || strlen($r) < 29 || !function_exists('openssl_decrypt')) { return null; }
    $j = openssl_decrypt(substr($r, 28), 'aes-256-gcm', vk_key(), OPENSSL_RAW_DATA, substr($r, 0, 12), substr($r, 12, 16));
    return $j === false ? null : json_decode($j, true);
}

/* ---------------------------------------------------------------- befizetési napló */
function vk_pays_seed(&$b) {
    if (isset($b['pays']) && is_array($b['pays'])) { return; }
    $b['pays'] = array();
    $p = paid_amt($b);   /* korábbi befizetés (kézi „Előleg megjött” vagy Barion) – átvesszük egy sorként, hogy semmi ne vesszen el */
    if ($p > 0) {
        $t = 0; foreach ((array) $b['log'] as $l) { if (isset($l['s']) && $l['s'] === 'paid') { $t = (int) $l['t']; break; } }
        $b['pays'][] = array('id' => bin2hex(random_bytes(4)), 'd' => date('Y-m-d', $t ? $t : time()), 'amt' => $p, 'm' => !empty($b['paid_card']) ? 'barion' : 'atutalas', 'f' => 'szallas', 'n' => 'Korábbi befizetés (átvéve)');
    }
}
function vk_recalc(&$b) {
    $sum = 0; $card = 0;
    foreach ($b['pays'] as $p) { $sum += (int) $p['amt']; if (in_array($p['m'], array('barion', 'kartya'), true)) { $card += (int) $p['amt']; } }
    $b['paid_amt'] = $sum; $b['paid_card'] = $card;
}
function vk_pay_add(&$b, $amt, $m, $f = 'szallas', $n = '', $d = '') {
    vk_pays_seed($b);
    $b['pays'][] = array('id' => bin2hex(random_bytes(4)), 'd' => valid_date($d) ? $d : today(), 'amt' => (int) $amt, 'm' => isset(VK_PM[$m]) ? $m : 'egyeb', 'f' => $f === 'ifa' ? 'ifa' : 'szallas', 'n' => clean($n, 200));
    vk_recalc($b);
}

/* ---------------------------------------------------------------- vendég-adatlap */
function vk_key_for($b) { return substr(hash_hmac('sha256', 'adat|' . $b['id'], zb_seed()), 0, 22); }
function vk_link($b, $l = '') { return api_self_url() . '?r=adatlap&b=' . rawurlencode($b['id']) . '&k=' . vk_key_for($b) . ($l ? '&l=' . $l : ''); }
function vk_vendegem_hely($apt) { return in_array($apt, array('korvett', 'dingi', 'schooner'), true) ? 'Zephyr 1. Apartmanház Zamárdi' : 'Zephyr 2. Apartmanház Zamárdi'; }

/* az admin felé: a titkosított tömböt nem küldjük ki, csak az állapotát és a linket */
function vk_admin_view($b) {
    $has = !empty($b['adat']);
    unset($b['adat']);
    $b['adat_ok'] = $has ? 1 : 0;
    $b['adat_link'] = vk_link($b);
    $b['vendegem_hely'] = vk_vendegem_hely($b['apt']);
    return $b;
}

function vk_mail_link($s, $b, $l, $remind = false) {
    $to = $b['email']; if (!$to) { return false; }
    $nm = $b['name'] ? $b['name'] : (isset($b['bill']['name']) ? $b['bill']['name'] : '');
    $link = vk_link($b, $l);
    $subj = sprintf(vk_t($l, $remind ? 'm_remind_subj' : 'm_data_subj'), $b['ref']);
    $ai = vk_apt_info($s, $b, $l); $apt = $ai['title'] . ($ai['sub'] ? ' (' . $ai['sub'] . ')' : '');
    $when = vk_date($b['checkin'], $l) . ' – ' . vk_date($b['checkout'], $l);
    $txt = sprintf(vk_t($l, 'm_hello'), $nm) . "\n\n" . vk_t($l, 'm_data_body') . "\n" . $link . "\n\n"
        . vk_t($l, 't_apt') . ': ' . $apt . "\n" . vk_t($l, 't_arr') . ' / ' . vk_t($l, 't_dep') . ': ' . $when . "\n\n" . vk_t($l, 'm_sign') . "\n{$s['address']}\n{$s['phone']}\n";
    $dir = isset(VK_RTL[$l]) ? 'rtl' : 'ltr';
    $html = '<!DOCTYPE html><html lang="' . $l . '" dir="' . $dir . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>'
        . '<body style="margin:0;background:#EEF2F7;font-family:Segoe UI,Helvetica,Arial,sans-serif;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px;">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:18px;overflow:hidden;">'
        . '<tr><td style="background:#0B2F5E;padding:20px 26px;border-bottom:4px solid #D4A13A;color:#E4BB63;font-size:22px;font-weight:800;letter-spacing:5px;">ZEPHYR <span style="font-size:12px;letter-spacing:3px;color:#DDE8F2;">APARTMANHÁZ · ZAMÁRDI</span></td></tr>'
        . '<tr><td style="padding:26px;font-size:17px;line-height:1.55;color:#22313F;"><p style="margin:0 0 12px;">' . eh(sprintf(vk_t($l, 'm_hello'), $nm)) . '</p><p style="margin:0 0 18px;">' . eh(vk_t($l, 'm_data_body')) . '</p>'
        . '<p style="text-align:center;margin:0 0 18px;"><a href="' . eh($link) . '" style="display:inline-block;background:#0B2F5E;color:#fff;text-decoration:none;font-size:18px;font-weight:800;padding:15px 26px;border-radius:12px;border-bottom:4px solid #D4A13A;">' . eh(vk_t($l, 'm_data_btn')) . ' &rarr;</a></p>'
        . '<p style="margin:0;font-size:15px;color:#5B6B7C;">' . eh(vk_t($l, 't_apt')) . ': <b>' . eh($apt) . '</b><br>' . eh($when) . '</p></td></tr>'
        . '<tr><td style="background:#07182C;padding:18px 26px;color:#DDE8F2;font-size:14px;line-height:1.6;">' . eh(vk_t($l, 'm_sign')) . '<br>' . eh($s['address']) . ' · ' . eh($s['phone']) . '</td></tr></table></td></tr></table></body></html>';
    return send_mail($s, $to, $subj, $txt, $html);
}

/* a 10 megjelenési változat (Balázs, 21:50: ízléses, szolid, hivatalos, de vidám; a kitöltés nem változik) */
const VK_THEME_CSS = <<<'CSS'
header::after{content:"";position:absolute;left:0;right:0;bottom:var(--hbandb,6px);height:var(--hbandh,0);background:var(--hband,none);pointer-events:none}.deco{position:absolute;right:max(16px,calc(50% - 364px));top:var(--decot,110px);width:var(--decow,0);height:var(--decoh,0);background:var(--deco,none) no-repeat center/contain;opacity:var(--decoo,1);pointer-events:none}header{padding-bottom:var(--hpb,28px)}body[data-th=tenger]{--bg:#f3f7fb;--hband:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='12' viewBox='0 0 80 12'%3E%3Cpath d='M0 6 Q10 0 20 6 T40 6 T60 6 T80 6' fill='none' stroke='%230b2f5e' stroke-opacity='0.8' stroke-width='2'/%3E%3C/svg%3E") repeat-x left/80px 12px;--hbandh:12px;--deco:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M30 4 L30 44 L8 44 Z' fill='%230b2f5e'/%3E%3Cpath d='M34 10 L34 44 L54 44 Z' fill='%230b2f5e' fill-opacity='.65'/%3E%3Cpath d='M4 48 H60 L53 57 H11 Z' fill='%230b2f5e'/%3E%3C/svg%3E");--decow:46px;--decoh:46px;--decoo:.9;--hbg:linear-gradient(180deg,#ffffff,#eef4fb);--hfg:#0b2f5e;--hsm:#b8860b;--hbb:0}body[data-th=homok]{--bg:#faf5ec;--hbg:#fffaf1;--hfg:#14202a;--hsm:#d1493f;--hbb:0;--acc:#0b2f5e;--btn:#e0564b;--btnb:#b23a31;--door:#e0564b;--doorsm:#fff3c4;--hband:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='12' viewBox='0 0 80 12'%3E%3Cpath d='M0 6 Q10 0 20 6 T40 6 T60 6 T80 6' fill='none' stroke='%23e0564b' stroke-opacity='0.8' stroke-width='2'/%3E%3C/svg%3E") repeat-x left/80px 12px;--hbandh:12px;--hbandb:0;--deco:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M30 4 L30 44 L8 44 Z' fill='%23e0564b'/%3E%3Cpath d='M34 10 L34 44 L54 44 Z' fill='%23e0564b' fill-opacity='.65'/%3E%3Cpath d='M4 48 H60 L53 57 H11 Z' fill='%23e0564b'/%3E%3C/svg%3E");--decow:44px;--decoh:44px;--decoo:.9}body[data-th=turkiz]{--bg:#f1fafa;--hbg:radial-gradient(ellipse 70% 90% at 15% 115%,rgba(32,178,170,.38),transparent 62%),radial-gradient(ellipse 60% 80% at 90% -10%,rgba(110,195,235,.42),transparent 60%),radial-gradient(ellipse 40% 60% at 60% 120%,rgba(64,160,210,.25),transparent 60%),#ffffff;--hfg:#0b3b45;--hsm:#0e8a8a;--hbb:0;--acc:#0b5c63;--btn:#0e8a8a;--btnb:#0a6464;--door:#0e8a8a;--doorsm:#d8fbf7;--deco:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M30 4 L30 44 L8 44 Z' fill='%230e8a8a'/%3E%3Cpath d='M34 10 L34 44 L54 44 Z' fill='%230e8a8a' fill-opacity='.65'/%3E%3Cpath d='M4 48 H60 L53 57 H11 Z' fill='%230e8a8a'/%3E%3C/svg%3E");--decow:46px;--decoh:46px;--decoo:.6}body[data-th=kalocsai]{--bg:#f7f8fb;--hbg:#ffffff;--hfg:#0b2f5e;--hsm:#d62f3a;--hbb:0;--acc:#0b2f5e;--btn:#0b2f5e;--btnb:#d62f3a;--door:#0b2f5e;--doorsm:#ffd23f;--hband:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='24' viewBox='0 0 72 24'%3E%3Cg transform='translate(18 12)'%3E%3Cg fill='%23d62f3a'%3E%3Ccircle cx='0' cy='-6' r='4'/%3E%3Ccircle cx='5.7' cy='-1.9' r='4'/%3E%3Ccircle cx='3.5' cy='4.9' r='4'/%3E%3Ccircle cx='-3.5' cy='4.9' r='4'/%3E%3Ccircle cx='-5.7' cy='-1.9' r='4'/%3E%3C/g%3E%3Ccircle r='3' fill='%23f3c623'/%3E%3C/g%3E%3Cellipse cx='36' cy='12' rx='7' ry='3' fill='%2342a35c' transform='rotate(-25 36 12)'/%3E%3Cg transform='translate(54 12)'%3E%3Cg fill='%23256fc4'%3E%3Ccircle cx='0' cy='-4.5' r='3'/%3E%3Ccircle cx='4.3' cy='-1.4' r='3'/%3E%3Ccircle cx='2.6' cy='3.6' r='3'/%3E%3Ccircle cx='-2.6' cy='3.6' r='3'/%3E%3Ccircle cx='-4.3' cy='-1.4' r='3'/%3E%3C/g%3E%3Ccircle r='2' fill='%23f3c623'/%3E%3C/g%3E%3Cellipse cx='68' cy='14' rx='5' ry='2.4' fill='%2342a35c' transform='rotate(25 68 14)'/%3E%3C/svg%3E") repeat-x left/72px 24px;--hbandh:24px;--hbandb:4px;--hpb:40px}body[data-th=kalocsai] .thx{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='24' viewBox='0 0 72 24'%3E%3Cg transform='translate(18 12)'%3E%3Cg fill='%23d62f3a'%3E%3Ccircle cx='0' cy='-6' r='4'/%3E%3Ccircle cx='5.7' cy='-1.9' r='4'/%3E%3Ccircle cx='3.5' cy='4.9' r='4'/%3E%3Ccircle cx='-3.5' cy='4.9' r='4'/%3E%3Ccircle cx='-5.7' cy='-1.9' r='4'/%3E%3C/g%3E%3Ccircle r='3' fill='%23f3c623'/%3E%3C/g%3E%3Cellipse cx='36' cy='12' rx='7' ry='3' fill='%2342a35c' transform='rotate(-25 36 12)'/%3E%3Cg transform='translate(54 12)'%3E%3Cg fill='%23256fc4'%3E%3Ccircle cx='0' cy='-4.5' r='3'/%3E%3Ccircle cx='4.3' cy='-1.4' r='3'/%3E%3Ccircle cx='2.6' cy='3.6' r='3'/%3E%3Ccircle cx='-2.6' cy='3.6' r='3'/%3E%3Ccircle cx='-4.3' cy='-1.4' r='3'/%3E%3C/g%3E%3Ccircle r='2' fill='%23f3c623'/%3E%3C/g%3E%3Cellipse cx='68' cy='14' rx='5' ry='2.4' fill='%2342a35c' transform='rotate(25 68 14)'/%3E%3C/svg%3E") repeat-x left top 10px/72px 24px,#ffffff;padding-top:44px;border-bottom-color:#d62f3a}body[data-th=matyo]{--bg:#fbf7f5;--hbg:linear-gradient(180deg,#fffaf7,#fbefec);--hfg:#5c0d1a;--hsm:#c4122f;--hbb:3px solid #c4122f;--acc:#7c1022;--btn:#b3202a;--btnb:#7c1022;--door:#b3202a;--doorsm:#ffd23f;--deco:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28'%3E%3Cellipse cx='6' cy='21' rx='5.5' ry='2.6' fill='%232f8f4e' transform='rotate(-35 6 21)'/%3E%3Cellipse cx='22' cy='21' rx='5.5' ry='2.6' fill='%232f8f4e' transform='rotate(35 22 21)'/%3E%3Ccircle cx='14' cy='12' r='10' fill='%23c4122f'/%3E%3Ccircle cx='14' cy='12' r='7' fill='%23ef5b7a'/%3E%3Ccircle cx='14' cy='12' r='4.5' fill='%23c4122f'/%3E%3Ccircle cx='14' cy='12' r='1.8' fill='%23ffd23f'/%3E%3C/svg%3E");--decow:44px;--decoh:44px}body[data-th=matyo] main .box>h2{justify-content:flex-start}body[data-th=matyo] main .box>h2 small,body[data-th=matyo] main .box>h2 .rm{margin-left:auto}body[data-th=matyo] main .box>h2::before{content:"";flex:none;width:24px;height:24px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28'%3E%3Cellipse cx='6' cy='21' rx='5.5' ry='2.6' fill='%232f8f4e' transform='rotate(-35 6 21)'/%3E%3Cellipse cx='22' cy='21' rx='5.5' ry='2.6' fill='%232f8f4e' transform='rotate(35 22 21)'/%3E%3Ccircle cx='14' cy='12' r='10' fill='%23c4122f'/%3E%3Ccircle cx='14' cy='12' r='7' fill='%23ef5b7a'/%3E%3Ccircle cx='14' cy='12' r='4.5' fill='%23c4122f'/%3E%3Ccircle cx='14' cy='12' r='1.8' fill='%23ffd23f'/%3E%3C/svg%3E") no-repeat center/contain}body[data-th=kekfesto]{--bg:#f2f5fb;--hbg:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='%231f3a6d'%3E%3Ccircle cx='10' cy='10' r='2' fill-opacity='.12'/%3E%3Ccircle cx='30' cy='30' r='2' fill-opacity='.12'/%3E%3Cg fill-opacity='.09' transform='translate(30 10)'%3E%3Ccircle cx='0' cy='-3.2' r='1.8'/%3E%3Ccircle cx='3.2' cy='0' r='1.8'/%3E%3Ccircle cx='0' cy='3.2' r='1.8'/%3E%3Ccircle cx='-3.2' cy='0' r='1.8'/%3E%3C/g%3E%3Cg fill-opacity='.09' transform='translate(10 30)'%3E%3Ccircle cx='0' cy='-3.2' r='1.8'/%3E%3Ccircle cx='3.2' cy='0' r='1.8'/%3E%3Ccircle cx='0' cy='3.2' r='1.8'/%3E%3Ccircle cx='-3.2' cy='0' r='1.8'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") left top/40px 40px,linear-gradient(180deg,#f4f7fd,#e6edf9);--hfg:#1f3a6d;--hsm:#3a5a9a;--hbb:3px solid #1f3a6d;--acc:#1f3a6d;--btn:#1f3a6d;--btnb:#9fb8e6;--door:#1f3a6d;--doorsm:#cfe0ff}body[data-th=napfeny]{--bg:#fffdf3;--hbg:linear-gradient(160deg,#ffe58a,#ffcf45);--hfg:#1d2b3a;--hsm:#9a4a00;--hbb:0;--acc:#0b2f5e;--btn:#ffcc33;--btnfg:#1d2b3a;--btnb:#e0a400;--door:#0b2f5e;--doorsm:#ffd23f;--hband:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='12' viewBox='0 0 80 12'%3E%3Cpath d='M0 6 Q10 0 20 6 T40 6 T60 6 T80 6' fill='none' stroke='%23ffffff' stroke-opacity='0.55' stroke-width='2'/%3E%3C/svg%3E") repeat-x left/80px 12px;--hbandh:12px;--deco:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cg stroke='%23fff' stroke-width='5' stroke-linecap='round' stroke-opacity='.85'%3E%3Cpath d='M50 6v12M50 82v12M6 50h12M82 50h12M19 19l8 8M73 73l8 8M19 81l8-8M73 27l8-8'/%3E%3C/g%3E%3Ccircle cx='50' cy='50' r='20' fill='%23fff' fill-opacity='.9'/%3E%3C/svg%3E");--decow:52px;--decoh:52px;--decot:104px}body[data-th=levendula]{--bg:#f8f6fc;--hbg:linear-gradient(135deg,#f1ecfb,#e2d8f6);--hfg:#2c1f4a;--hsm:#6b4fa0;--hbb:0;--acc:#4b347a;--btn:#6b4fa0;--btnb:#4b347a;--door:#6b4fa0;--doorsm:#e9dcff;--deco:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 100'%3E%3Cg stroke='%235c8f4a' stroke-width='2.5' fill='none' stroke-linecap='round'%3E%3Cpath d='M30 98 C30 70 26 50 22 22'/%3E%3Cpath d='M30 98 C32 72 38 52 44 30'/%3E%3C/g%3E%3Cg fill='%237b5cb8'%3E%3Cellipse cx='22' cy='20' rx='3.5' ry='5'/%3E%3Cellipse cx='18' cy='29' rx='3.5' ry='5'/%3E%3Cellipse cx='26' cy='31' rx='3.5' ry='5'/%3E%3Cellipse cx='21' cy='40' rx='3.2' ry='4.6'/%3E%3Cellipse cx='44' cy='28' rx='3.5' ry='5'/%3E%3Cellipse cx='40' cy='37' rx='3.5' ry='5'/%3E%3Cellipse cx='48' cy='38' rx='3.2' ry='4.6'/%3E%3Cellipse cx='43' cy='47' rx='3' ry='4.2'/%3E%3C/g%3E%3Cg fill='%23a98bdc'%3E%3Cellipse cx='21' cy='12' rx='2.6' ry='4'/%3E%3Cellipse cx='45' cy='20' rx='2.6' ry='4'/%3E%3C/g%3E%3C/svg%3E");--decow:32px;--decoh:52px;--decot:112px;--hband:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='12' viewBox='0 0 80 12'%3E%3Cpath d='M0 6 Q10 0 20 6 T40 6 T60 6 T80 6' fill='none' stroke='%236b4fa0' stroke-opacity='0.45' stroke-width='2'/%3E%3C/svg%3E") repeat-x left/80px 12px;--hbandh:12px;--hbandb:0}body[data-th=sziluett]{--bg:#f0f5fa;--hbg:linear-gradient(180deg,#d7e9f7,#f7fbff);--hfg:#0b2f5e;--hsm:#1d5fa8;--hbb:0;--acc:#0b2f5e;--btn:#1d5fa8;--btnb:#0b2f5e;--door:#1d5fa8;--doorsm:#d7e9f7;--hband:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 60' preserveAspectRatio='none'%3E%3Cpath d='M0 40 C30 30 60 26 100 30 C140 34 160 16 196 15 L196 9 L199 4 L202 9 L202 15 L208 15 L208 9 L211 4 L214 9 L214 16 C250 18 290 30 330 31 C360 32 380 30 400 32 V60 H0 Z' fill='%230b2f5e' fill-opacity='.16'/%3E%3Cpath d='M0 46 Q100 40 200 46 T400 46 V60 H0 Z' fill='%231d5fa8' fill-opacity='.18'/%3E%3Cg stroke='%23fff' stroke-width='1.6' fill='none' stroke-opacity='.9'%3E%3Cpath d='M40 52 h30M150 55 h40M270 51 h36M340 56 h28'/%3E%3C/g%3E%3C/svg%3E") no-repeat center bottom/100% 56px;--hbandh:56px;--hbandb:0;--hpb:66px}body[data-th=csikos]{--bg:#f6f7f9;--hbg:#ffffff;--hfg:#0b2f5e;--hsm:#d9252f;--hbb:0;--acc:#0b2f5e;--btn:#d9252f;--btnb:#9e1a22;--door:#0b2f5e;--doorsm:#ffd978;--hband:repeating-linear-gradient(180deg,#0b2f5e 0 3px,#ffffff 3px 6px);--hbandh:15px;--hbandb:0;--hpb:36px;--deco:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M30 4 L30 44 L8 44 Z' fill='%230b2f5e'/%3E%3Cpath d='M34 10 L34 44 L54 44 Z' fill='%230b2f5e' fill-opacity='.65'/%3E%3Cpath d='M4 48 H60 L53 57 H11 Z' fill='%230b2f5e'/%3E%3C/svg%3E");--decow:42px;--decoh:42px;--decoo:.85}.thx{background:var(--thxbg,#ffffff);color:var(--ink);border:2px solid var(--acc,#0b2f5e);border-bottom-width:4px;box-shadow:0 10px 24px rgba(20,32,42,.06)}.thx h2{color:var(--acc,#0b2f5e)!important}.thx .sig{color:var(--acc,#0b2f5e)!important;opacity:.85}.thx-s{color:var(--btn,#0b2f5e)!important}
@media print{@page{margin:12mm}body{background:#fff!important;color:#000;font-size:12pt}header{background:#fff!important;color:#000!important;border-bottom:2px solid #000!important;padding:0 0 8pt!important}header::after,.lang,#thsw,.sug,.add,.rm,.send,#err,.msg{display:none!important}header small,header p,h1{color:#000!important}.logo{box-shadow:none!important;padding:0!important}
.box,.thx{box-shadow:none!important;border:1px solid #999!important;break-inside:avoid;background:#fff!important}h2,.aptb b,.trip b{color:#000!important}main .box>h2::before{display:none!important}.door{background:#fff!important;color:#000!important;border:2px solid #000!important}.door small{color:#000!important}
input,select,textarea{border:1px solid #000!important;background:#fff!important;color:#000!important}.priv{background:#fff!important;border:1px solid #ccc}.thx{text-align:center;padding:10pt!important}.thx-s{display:block!important;color:#000!important}.deco{display:block!important;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M30 4 L30 44 L8 44 Z' fill='%23000'/%3E%3Cpath d='M34 10 L34 44 L54 44 Z' fill='%23000' fill-opacity='.6'/%3E%3Cpath d='M4 48 H60 L53 57 H11 Z' fill='%23000'/%3E%3C/svg%3E") no-repeat center/contain!important;width:44px!important;height:44px!important;top:auto!important;bottom:10pt!important;right:0!important;opacity:1!important}}
CSS;
/* a Zephyr logó (kicsinyítve, beágyazva – külön fájlkérés nélkül) */
function vk_logo() { static $u = null; if ($u === null) { $f = __DIR__ . '/zephyr-logo-adatlap.png'; $u = is_file($f) ? 'data:image/png;base64,' . base64_encode(file_get_contents($f)) : ''; } return $u; }
/* az adatlap megjelenése (10 változat, Balázs választ); előnézethez ?th= */
const VK_THEMES = array('tenger' => 'Tengerkék', 'homok' => 'Homok és korall', 'turkiz' => 'Türkiz akvarell', 'kalocsai' => 'Kalocsai virágsor', 'matyo' => 'Matyó rózsa',
    'kekfesto' => 'Kékfestő', 'napfeny' => 'Napfény', 'levendula' => 'Tihanyi levendula', 'sziluett' => 'Balaton-sziluett', 'csikos' => 'Tengerész csík');
function vk_theme($s) { $t = isset($_GET['th']) ? (string) $_GET['th'] : ''; if (isset(VK_THEMES[$t])) { return $t; } return isset($s['adatlap_theme']) && isset(VK_THEMES[$s['adatlap_theme']]) ? $s['adatlap_theme'] : 'csikos'; }   /* Balázs választása (22:02): 10. Tengerész csík */
function vk_page($db, $b, $l, $offer, $msg = '') {
    $s = $db['settings']; $h = function ($v) { return htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8'); };
    $T = function ($k) use ($l) { return vk_t($l, $k); };
    $aps = apartments($s); $apt = isset($aps[$b['apt']]) ? $aps[$b['apt']] : array('name' => $b['apt'], 'cap' => 6);
    $n = max(1, (int) $b['adults'] + (int) $b['children']);
    $keep = max(1, (int) $s['adat_keep_days']);
    $strings = array(); foreach (array_merge(VK_KEYS, VK_KEYS2) as $k) { $strings[$k] = $T($k); }
    $strings['t_privacy'] = sprintf($strings['t_privacy'], $keep);
    $init = array('n' => $n, 'cap' => max($n, (int) $apt['cap'] + 1), 'name' => $b['name'], 'email' => $b['email'], 'phone' => $b['phone'],
        'bill' => isset($b['bill']) ? $b['bill'] : null, 'done' => !empty($b['adat_at']) ? vk_date(date('Y-m-d', (int) $b['adat_at']), $l) : '',
        'b' => $b['id'], 'k' => vk_key_for($b), 'l' => $l, 'offer' => $offer ? 1 : 0, 'checkin' => $b['checkin'], 'vg' => !empty($b['vendegem_kesz']) ? 1 : 0, 'req' => isset($b['special']) ? $b['special'] : '');
    $langs = ''; foreach (VK_LANG_NAMES as $c => $nm) { $langs .= '<option value="' . $c . '"' . ($c === $l ? ' selected' : '') . '>' . $h($nm) . '</option>'; }
    $o = '<!doctype html><html lang="' . $l . '" dir="' . (isset(VK_RTL[$l]) ? 'rtl' : 'ltr') . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">'
        . '<title>' . $h($T('t_title')) . ' – Zephyr Apartmanház</title><style>'
        . ':root{--sea:#0b2f5e;--gold:#d4a13a;--red:#c62828;--ink:#14202a;--ink2:#4c5964;--line:#e2d8c4;--cream:#f5efe2}*{box-sizing:border-box}body{margin:0;background:var(--bg,var(--cream));color:var(--ink);font:17px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,"Noto Sans",sans-serif}'
        . 'header{position:relative;background:var(--hbg,linear-gradient(135deg,#0b2f5e,#1b4c86));color:var(--hfg,#fff);padding:16px 16px 28px;border-bottom:var(--hbb,4px solid var(--gold))}.w{max-width:760px;margin:0 auto;position:relative;z-index:1}header small{color:var(--hsm,#ffd978);font-weight:800;letter-spacing:.14em;text-transform:uppercase;font-size:12px}'
        . '.top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 12px}.logo{display:inline-block;background:#fff;border-radius:14px;padding:8px 12px;box-shadow:0 4px 14px rgba(11,47,94,.16)}.logo img{display:block;height:46px;width:auto}'
        . 'h1{margin:4px 0 6px;font-size:28px;font-family:var(--hfont,inherit)}header p{margin:0;opacity:.95;font-size:16px}.lang select{font:inherit;font-size:15px;padding:7px 9px;border-radius:10px;border:1.5px solid rgba(0,0,0,.12);background:#fff;color:#14202a}'
        . 'main{padding:16px 16px 40px}.box{background:#fff;border-radius:16px;padding:16px;margin:0 0 14px;box-shadow:0 2px 0 var(--line),0 10px 24px rgba(20,32,42,.06)}.trip{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:16px}.trip b{color:var(--acc,var(--sea))}'
        . '.aptb{display:flex;gap:14px;align-items:center;margin:0 0 12px;padding:0 0 12px;border-bottom:1.5px solid var(--line)}.aptb small{display:block;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--ink2)}.aptb b{display:block;font-size:21px;color:var(--acc,var(--sea));line-height:1.25}.aptb span{display:block;font-size:16px;font-weight:600}'
        . '.door{flex:none;width:74px;height:84px;border-radius:12px 12px 6px 6px;background:var(--door,var(--sea));color:var(--doorfg,#fff);display:grid;place-items:center;align-content:center;font-size:40px;font-weight:900;line-height:1;border-bottom:5px solid var(--gold);box-shadow:inset 0 0 0 3px rgba(255,255,255,.14)}.door small{color:var(--doorsm,#ffd978);font-size:10px;letter-spacing:.04em;margin-bottom:4px;text-align:center}'
        . '.intro{font-size:16px;color:var(--ink2)}h2{font-size:18px;color:var(--acc,var(--sea));margin:0 0 10px;display:flex;justify-content:space-between;align-items:center;gap:10px}h2 small{color:var(--ink2);font-weight:600;font-size:14px}'
        . '.bdp{display:grid;gap:6px}.bdp input{text-align:center;padding-left:6px;padding-right:6px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g .full{grid-column:1/-1}@media(max-width:560px){.g{grid-template-columns:1fr}}label{display:grid;gap:4px;font-size:15px;font-weight:700;color:var(--ink2);position:relative}'
        . '.sug{position:absolute;left:0;right:0;top:100%;z-index:30;margin-top:4px;background:#fff;border:1.5px solid #cfd6de;border-radius:12px;box-shadow:0 12px 28px rgba(20,32,42,.18);max-height:264px;overflow:auto}'
        . '.sug button{all:unset;display:block;width:100%;box-sizing:border-box;padding:12px 14px;font-size:17px;font-weight:600;color:var(--ink);cursor:pointer;border-bottom:1px solid #eef1f4}.sug button:hover,.sug button:focus{background:#f2f6fb}.sug small{color:var(--ink2);font-weight:600;font-size:14px;margin-left:8px}'
        . 'input,select,textarea{font:inherit;font-size:17px;padding:11px 12px;border-radius:11px;border:1.5px solid #cfd6de;background:#fff;color:var(--ink);width:100%}textarea{resize:vertical;min-height:84px}input:focus,select:focus,textarea:focus{outline:3px solid #ffd978;border-color:var(--sea)}'
        . '.bad input,.bad select{border-color:var(--red);background:#fff5f5}.hint{font-size:14.5px;color:var(--ink2);margin:6px 0 0}.rm{all:unset;cursor:pointer;color:var(--red);font-weight:800;font-size:14.5px}'
        . '.add{all:unset;cursor:pointer;display:block;text-align:center;padding:12px;border-radius:12px;border:2px dashed var(--line);color:var(--sea);font-weight:800;margin:0 0 14px;background:#fffdf8}'
        . '.chk{display:flex;gap:10px;align-items:flex-start;font-weight:600;color:var(--ink)}.chk input{width:22px;height:22px;flex:none;margin-top:2px}.priv{font-size:14.5px;color:var(--ink2);background:#f2f6fb;border-radius:12px;padding:10px 12px;margin:10px 0}'
        . '.send{all:unset;cursor:pointer;display:block;width:100%;box-sizing:border-box;text-align:center;background:var(--btn,var(--sea));color:var(--btnfg,#fff);font-weight:800;font-size:19px;padding:16px;border-radius:14px;border-bottom:4px solid var(--btnb,var(--gold))}.send[disabled]{opacity:.6}'
        . '.msg{padding:12px 14px;border-radius:12px;margin:0 0 14px;font-weight:700}.msg.err{background:#fdecea;color:var(--red)}.msg.ok{background:#e7f6ec;color:#1d7446}.done{text-align:center;padding:30px 16px}.done b{display:block;font-size:22px;color:#1d7446;margin-bottom:6px}'
        . '.thx{margin:22px 0 6px;padding:24px 20px 20px;border-radius:18px;text-align:center;background:var(--thx,linear-gradient(180deg,#0b2f5e,#123f78));color:var(--thxfg,#fff);border-bottom:4px solid var(--btnb,var(--gold));box-shadow:0 10px 24px rgba(11,47,94,.18)}.thx h2{display:block;color:var(--thxh,#ffd978);font-size:22px;margin:4px 0 10px}.thx p{margin:0 0 10px;font-size:17px;line-height:1.6}.thx .sig{margin:0;font-style:italic;color:var(--thxs,#ffe7a8);font-weight:700}.thx-s{color:var(--thxh,#ffd978);line-height:0}'
        . 'footer{color:var(--ink2);font-size:14px;text-align:center;padding:6px 16px 30px}[hidden]{display:none!important}' . VK_THEME_CSS . '</style></head><body data-th="' . $h(vk_theme($s)) . '">'
        . '<header><span class="deco" aria-hidden="true"></span><div class="w"><div class="top"><span class="logo"><img src="' . vk_logo() . '" alt="Zephyr Apartman"></span><label class="lang"><select id="lng" aria-label="' . $h($T('t_lang')) . '">' . $langs . '</select></label></div><small>Zephyr Apartmanház · Zamárdi · Balaton</small>'
        . '<h1>' . $h($offer ? $T('t_offer_head') : $T('t_title')) . '</h1><p>' . $h(vk_apt_info($s, $b, $l)['title']) . ' · ' . $h(vk_date($b['checkin'], $l)) . ' – ' . $h(vk_date($b['checkout'], $l)) . '</p></div></header><main class="w">';
    if ($msg) { return $o . '<div class="box done"><b>' . $h($msg) . '</b></div></main></body></html>'; }
    $ai = vk_apt_info($s, $b, $l);
    $o .= '<div class="box"><div class="aptb">' . ($ai['no'] ? '<div class="door" aria-label="' . $h($T('a_door')) . '"><small>' . $h($T('a_door')) . '</small>' . $ai['no'] . '</div>' : '') . '<div><small>' . $h($T('a_label')) . '</small><b>' . $h($ai['title']) . '</b><span>' . $h($ai['sub']) . '</span></div></div><div class="trip"><span>' . $h($T('t_arr')) . ': <b>' . $h(vk_date($b['checkin'], $l)) . ' ' . $h($s['checkin']) . '</b></span><span>' . $h($T('t_dep')) . ': <b>' . $h(vk_date($b['checkout'], $l)) . ' ' . $h($s['checkout']) . '</b></span></div>'
        . '<p class="intro">' . $h($offer ? $T('t_offer_intro') . ' ' . $T('t_intro') : $T('t_intro')) . '</p></div>'
        . '<div id="done" class="msg ok" hidden></div><form id="f" novalidate>'
        . '<div class="box"><h2>' . $h($T('v_head')) . '</h2><p class="hint" style="margin:0 0 10px">' . $h($T('v_info')) . '</p>'
        . '<label class="chk"><input type="radio" name="vg" value="0" checked><span>' . $h($T('v_no')) . '</span></label>'
        . '<label class="chk" style="margin-top:10px"><input type="radio" name="vg" value="1"><span>' . $h($T('v_yes')) . '</span></label></div>'
        . '<div id="guests"></div><button type="button" class="add" id="add">' . $h($T('t_add')) . '</button>'
        . '<div class="box" id="ctb"><h2>' . $h($T('v_contact')) . '</h2><div class="g" id="ctg"><label id="ctp">' . $h($T('f_phone')) . '<input data-b="phone" type="tel" inputmode="tel" autocomplete="tel"></label><label id="cte">' . $h($T('f_email')) . '<input data-b="email" type="email" inputmode="email" autocomplete="email"></label></div></div>'
        . '<div class="box"><h2>' . $h($T('t_bill')) . '</h2><label class="chk" id="samel" style="margin-bottom:10px"><input type="checkbox" id="same" checked><span>' . $h($T('t_same')) . '</span></label>'
        . '<div class="g" id="billf"><label class="full">' . $h($T('f_bname')) . '<input data-b="name" autocomplete="name"></label><label>' . $h($T('f_country')) . '<input data-b="country" autocomplete="off"></label><label>' . $h($T('f_zip')) . '<input data-b="zip" autocomplete="postal-code"></label>'
        . '<label>' . $h($T('f_city')) . '<input data-b="city" autocomplete="address-level2"></label><label>' . $h($T('f_addr')) . '<input data-b="addr" autocomplete="street-address"></label></div>'
        . '</div>'
        . '<div class="box"><h2>' . $h($T('v_req')) . '</h2><textarea id="req" rows="3" maxlength="1000" placeholder="' . $h($T('v_req_ph')) . '"></textarea></div>'
        . '<div class="box"><div class="priv">' . $h($strings['t_privacy']) . '<br>' . $h($T('t_doc_note')) . '</div><label class="chk"><input type="checkbox" id="acc"><span>' . $h($T('t_accept')) . '</span></label></div>'
        . '<div id="err" class="msg err" hidden></div><button type="submit" class="send" id="send">' . $h($T('t_send')) . '</button></form>'
        . '<div class="thx"><div class="thx-s"><svg viewBox="0 0 64 64" width="40" height="40" fill="currentColor" aria-hidden="true"><path d="M30 4 L30 44 L8 44 Z"/><path d="M34 10 L34 44 L54 44 Z" opacity=".7"/><path d="M4 48 H60 L53 57 H11 Z"/></svg></div><h2>' . $h($T('v_ty_h')) . '</h2><p>' . $h($T('v_ty')) . '</p><p class="sig">' . $h($T('v_ty_sig')) . '</p></div></main>'
        . '<footer>Zephyr Apartmanház · ' . $h($s['address']) . ' · <a href="tel:' . $h(preg_replace('/\s+/', '', $s['phone'])) . '">' . $h($s['phone']) . '</a>' . ($s['ntak'] ? '<br>NTAK: ' . $h($s['ntak']) : '') . '</footer>'
        . '<script>var T=' . json_encode($strings, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) . ',I=' . json_encode($init, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) . ';' . VK_PAGE_JS . VK_ADDR_JS . '</script></body></html>';
    return $o;
}

/* az adatlap böngészős része (szándékosan egyszerű, régi telefonokon is fut) */
const VK_PAGE_JS = <<<'JS'
(function(){
var G=document.getElementById("guests"),n=I.n,F=document.getElementById("f");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function row(i){var d=document.createElement("div");d.className="box guest";d.innerHTML='<h2>'+esc(T.t_guest.replace("%d",i+1))+(i===0?' <small>'+esc(T.t_main)+'</small>':'')+(i>0?'<button type="button" class="rm">'+esc(T.t_remove)+'</button>':'')+'</h2>'
+'<div class="g"><label class="full">'+esc(T.f_name)+'<input data-k="name" autocomplete="'+(i===0?'name':'off')+'"></label>'
+'<label>'+esc(T.f_bdate)+'<input data-k="bdate" type="hidden">'+bdParts()+'</label><label>'+esc(T.f_nat)+'<input data-k="nat" autocomplete="off"></label>'
+'<label class="ad">'+esc(T.f_bplace)+'<input data-k="bplace"></label><label class="ad">'+esc(T.f_country)+'<input data-k="country" autocomplete="off"></label>'
+'<label class="ad">'+esc(T.f_zip)+'<input data-k="zip"></label><label class="ad">'+esc(T.f_city)+'<input data-k="city"></label>'
+'<label class="ad full">'+esc(T.f_addr)+'<input data-k="addr"></label>'
+'<label class="ad">'+esc(T.f_doctype)+'<select data-k="doctype"><option value="id">'+esc(T.d_id)+'</option><option value="pass">'+esc(T.d_pass)+'</option><option value="drv">'+esc(T.d_drv)+'</option></select></label>'
+'<label class="ad">'+esc(T.f_docno)+'<input data-k="docno" autocapitalize="characters"></label></div><p class="hint">'+esc(T.t_child)+'</p>';
if(i===0&&I.name){d.querySelector('[data-k="name"]').value=I.name}
return d}
/* születési dátum: három számmező (év / hónap / nap) – telefonon gyorsabb, mint a naptár görgetése; a sorrend a nyelvhez igazodik */
var YMD={hu:1,zh:1,ja:1,ko:1};
function bdParts(){var p={y:'<input class="bdx" data-p="y" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="'+esc(T.v_y)+'" aria-label="'+esc(T.v_y)+'">',m:'<input class="bdx" data-p="m" inputmode="numeric" pattern="[0-9]*" maxlength="2" placeholder="'+esc(T.v_m)+'" aria-label="'+esc(T.v_m)+'">',d:'<input class="bdx" data-p="d" inputmode="numeric" pattern="[0-9]*" maxlength="2" placeholder="'+esc(T.v_d)+'" aria-label="'+esc(T.v_d)+'">'};
return YMD[I.l]?'<span class="bdp" style="grid-template-columns:1.5fr 1fr 1fr">'+p.y+p.m+p.d+'</span>':'<span class="bdp" style="grid-template-columns:1fr 1fr 1.5fr">'+p.d+p.m+p.y+'</span>'}
function bdSync(lab){var g=function(k){return (lab.querySelector('[data-p="'+k+'"]').value||"").replace(/\D/g,"")},y=g("y"),m=g("m"),d=g("d"),h=lab.querySelector('[data-k="bdate"]'),v="";
if(y.length===4&&m&&d){var mm=("0"+m).slice(-2),dd=("0"+d).slice(-2),dt=new Date(y+"-"+mm+"-"+dd+"T12:00:00");if(!isNaN(dt)&&dt.getMonth()+1===+m&&dt.getDate()===+d&&+y>1900&&dt<=new Date())v=y+"-"+mm+"-"+dd}h.value=v}
function age(bd){if(!/^\d{4}-\d{2}-\d{2}$/.test(bd))return 99;var a=new Date(I.checkin+"T12:00:00"),b=new Date(bd+"T12:00:00"),y=a.getFullYear()-b.getFullYear();if(a.getMonth()<b.getMonth()||(a.getMonth()===b.getMonth()&&a.getDate()<b.getDate()))y--;return y}
function kid(d){var bd=d.querySelector('[data-k="bdate"]').value;var c=bd&&age(bd)<14;[].forEach.call(d.querySelectorAll(".ad"),function(x){x.hidden=c})}
function vgy(){var r=document.querySelector('input[name="vg"]:checked');return !!r&&r.value==="1"}
function draw(){while(G.children.length<n)G.appendChild(row(G.children.length));while(G.children.length>n)G.removeChild(G.lastChild);document.getElementById("add").hidden=vgy()||n>=I.cap;[].forEach.call(G.children,function(d,i){var h=d.querySelector("h2");h.firstChild.textContent=T.t_guest.replace("%d",i+1)+(i===0?" ":"");kid(d)});ctPlace()}
/* telefon és e-mail: a fő foglaló dobozában, a név alatt; ha csak számlázási adat kell (VENDÉGEM kész), külön dobozban */
function ctPlace(){var g0=G.children[0],cp=document.getElementById("ctp"),ce=document.getElementById("cte"),cg=document.getElementById("ctg"),cb=document.getElementById("ctb");
if(!vgy()&&g0){var nl=g0.querySelector('[data-k="name"]').closest("label");nl.parentNode.insertBefore(ce,nl.nextSibling);nl.parentNode.insertBefore(cp,ce);cb.hidden=true}else{cg.appendChild(cp);cg.appendChild(ce);cb.hidden=false}}
G.addEventListener("click",function(e){if(e.target.classList.contains("rm")){G.removeChild(e.target.closest(".guest"));n--;draw()}});
G.addEventListener("input",function(e){var t=e.target;if(t.classList.contains("bdx")){var v=t.value.replace(/\D/g,"");if(v!==t.value)t.value=v;var k=t.getAttribute("data-p"),lab=t.closest("label");bdSync(lab);kid(t.closest(".guest"));
var full=(k==="y"&&v.length===4)||(k==="m"&&(v.length===2||+v>1))||(k==="d"&&(v.length===2||+v>3));if(full){var all=[].slice.call(lab.querySelectorAll(".bdx")),n=all[all.indexOf(t)+1];if(n)n.focus()}}});
F.addEventListener("input",function(e){var l=e.target.closest("label");if(l)l.classList.remove("bad")});
F.addEventListener("change",function(e){var l=e.target.closest("label");if(l){l.classList.remove("bad");if(e.target.id==="acc")l.style.color=""}});
document.getElementById("add").onclick=function(){n++;draw()};
var same=document.getElementById("same"),bf=document.getElementById("billf");same.onchange=function(){bf.hidden=same.checked&&!vgy()};
function mode(){var y=vgy();G.hidden=y;document.getElementById("samel").hidden=y;bf.hidden=same.checked&&!y;draw()}
[].forEach.call(document.querySelectorAll('input[name="vg"]'),function(x){x.onchange=mode});
if(I.bill){["name","country","zip","city","addr"].forEach(function(k){var x=bf.querySelector('[data-b="'+k+'"]');if(x&&I.bill[k])x.value=I.bill[k]});if(I.bill.name){same.checked=false;bf.hidden=false}}
document.querySelector('[data-b="email"]').value=(I.bill&&I.bill.email)||I.email||"";document.querySelector('[data-b="phone"]').value=(I.bill&&I.bill.phone)||I.phone||"";
document.getElementById("lng").onchange=function(){var u=new URL(location.href);u.searchParams.set("lv",this.value);location.href=u.toString()};
if(I.done){var dn=document.getElementById("done");dn.hidden=false;dn.textContent=T.t_done_before+" ("+I.done+")"}
if(I.vg){document.querySelector('input[name="vg"][value="1"]').checked=true}mode();if(I.req)document.getElementById("req").value=I.req;
F.onsubmit=function(ev){ev.preventDefault();var bad=0,gs=[],vg=vgy(),sm=same.checked&&!vg;[].forEach.call(F.querySelectorAll(".bad"),function(x){x.classList.remove("bad")});
if(!vg)[].forEach.call(G.children,function(d){var o={};[].forEach.call(d.querySelectorAll("[data-k]"),function(x){o[x.dataset.k]=x.value.trim()});var nc=d.querySelector('[data-k="nat"]');if(nc&&nc.getAttribute("data-cc"))o.nat_cc=nc.getAttribute("data-cc");var cc0=d.querySelector('[data-k="country"]');if(cc0&&cc0.getAttribute("data-cc"))o.country_cc=cc0.getAttribute("data-cc");var c=o.bdate&&age(o.bdate)<14;o.child=c?1:0;
var need=["name","bdate","nat"].concat(c?[]:["bplace","country","zip","city","addr","docno"]);need.forEach(function(k){var x=d.querySelector('[data-k="'+k+'"]');if(!o[k]){x.closest("label").classList.add("bad");bad++}});gs.push(o)});
var bill={};[].forEach.call(document.querySelectorAll("[data-b]"),function(x){bill[x.dataset.b]=x.value.trim()});
var bc0=document.querySelector('[data-b="country"]');if(bc0&&bc0.getAttribute("data-cc"))bill.country_cc=bc0.getAttribute("data-cc");
if(sm&&gs[0]){bill.name=gs[0].name;bill.country=gs[0].country;bill.country_cc=gs[0].country_cc||"";bill.zip=gs[0].zip;bill.city=gs[0].city;bill.addr=gs[0].addr}
["email","phone"].concat(sm?[]:["name","country","zip","city","addr"]).forEach(function(k){if(!bill[k]){document.querySelector('[data-b="'+k+'"]').closest("label").classList.add("bad");bad++}});
if(bill.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(bill.email)){document.querySelector('[data-b="email"]').closest("label").classList.add("bad");bad++}
var acc=document.getElementById("acc").checked;if(!acc){document.getElementById("acc").closest("label").style.color="#c62828";bad++}
var er=document.getElementById("err");if(bad){er.hidden=false;er.textContent=T.t_err;var f=document.querySelector(".bad input,.bad select");if(f)f.focus();else er.scrollIntoView({block:"center"});return}
er.hidden=true;var btn=document.getElementById("send");btn.disabled=true;
fetch("?r=adatlap_ment",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({b:I.b,k:I.k,l:I.l,offer:I.offer,guests:gs,bill:bill,accept:acc,vendegem:vg?1:0,req:document.getElementById("req").value})})
.then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.message||T.t_err_send);return j})})
.then(function(){var th=document.querySelector(".thx"),m=document.querySelector("main");m.innerHTML='<div class="box done"><b>'+esc(T.t_ok)+'</b>'+esc(T.t_ok2)+'<p class="hint">'+esc(T.t_doc_note)+'</p></div>';if(th)m.appendChild(th);scrollTo(0,0)})
.catch(function(e){btn.disabled=false;er.hidden=false;er.textContent=e.message||T.t_err_send})};
})();
JS;

/* magyar címjavaslat: irányítószám ↔ település, a 6 nagyvárosban utca is. CSAK JAVASLAT (datalist) – a vendég bármit beírhat,
   semmit nem írunk felül, amit ő írt be, és a szerver sem ellenőrzi a címet a listához (pl. „Darázs dűlő 22/1” is jó). */
const VK_ADDR_JS = <<<'JS'
(function(){
var F=document.getElementById("f");if(!F)return;
var BIG={budapest:1,debrecen:1,gyor:1,miskolc:1,pecs:1,szeged:1},TL=null,TLw=[],UT={},UTw={},seq=0;
function nz(s){s=String(s||"").toLowerCase().trim();try{s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch(e){}return s}
var HUW=["magyar","hungar","ungarn","hongrie","ungheria","hungria","wegry","madar","ungaria","venger","венгр","macar","匈牙利","ハンガリー","헝가리"];
function isHU(c){if(c&&c.getAttribute("data-cc"))return c.getAttribute("data-cc")==="HU";var v=nz(c&&c.value);if(!v)return I.l==="hu";if(v==="hu"||v==="h")return true;for(var i=0;i<HUW.length;i++)if(v.indexOf(HUW[i])===0)return true;return false}
function get(u,cb){var x=new XMLHttpRequest();x.open("GET",u);x.onload=function(){try{cb(JSON.parse(x.responseText))}catch(e){}};x.send()}
function loadT(cb){if(TL)return cb();TLw.push(cb);if(TLw.length>1)return;get("?r=irsz&f=t",function(a){var bz={},bc={},names=[];for(var i=0;i<a.length;i++){var z=String(a[i][0]),c=a[i][1],k=nz(c);(bz[z]=bz[z]||[]).push(c);if(!bc[k]){bc[k]=[];names.push(c)}bc[k].push(z)}TL={bz:bz,bc:bc,names:names};var w=TLw;TLw=[];for(var j=0;j<w.length;j++)w[j]()})}
function loadU(k,cb){if(UT[k])return cb(UT[k]);(UTw[k]=UTw[k]||[]).push(cb);if(UTw[k].length>1)return;get("?r=irsz&f="+k,function(a){var m={},names=[];for(var i=0;i<a.length;i++){var n=a[i][0],kk=nz(n);if(!m[kk]){m[kk]={n:n,z:[],d:[]};names.push(m[kk])}if(m[kk].z.indexOf(String(a[i][1]))<0)m[kk].z.push(String(a[i][1]));if(a[i][2]&&m[kk].d.indexOf(a[i][2])<0)m[kk].d.push(a[i][2])}UT[k]={m:m,names:names};var w=UTw[k];UTw[k]=[];for(var j=0;j<w.length;j++)w[j](UT[k])})}
function es(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* saját lenyíló javaslatlista (a böngésző datalist-je nem minden böngészőben látszik); csak javasol, a beírt szöveg marad */
function dl(inp,vals){inp._o=vals.slice(0,40);if(document.activeElement===inp)show(inp);else hide(inp)}
function hide(inp){var l=inp&&inp.closest&&inp.closest("label"),S=l&&l.querySelector(".sug");if(S)S.parentNode.removeChild(S)}
function show(inp){var o=inp._o||[],l=inp.closest("label");if(!l)return;var S=l.querySelector(".sug");if(!o.length){hide(inp);return}if(!S){S=document.createElement("div");S.className="sug";S.setAttribute("role","listbox");l.appendChild(S)}var h="";for(var i=0;i<o.length;i++){var v=typeof o[i]==="string"?o[i]:o[i][0],lb=typeof o[i]==="string"?"":o[i][1];h+='<button type="button" data-sv="'+es(v)+'">'+es(v)+(lb?'<small>'+es(lb)+'</small>':'')+'</button>'}S.innerHTML=h}
function pick(inp,v){var k=inp.getAttribute("data-k")||inp.getAttribute("data-b");inp.value=k==="addr"?v+" ":v;if(k==="nat"||k==="country"){var c=(inp._cc||[]).filter(function(x){return x[0]===v})[0];if(c)inp.setAttribute("data-cc",c[1]);var l0=inp.closest("label");if(l0)l0.classList.remove("bad");hide(inp);inp._o=[];if(k==="country"){var G0=grp(inp);if(G0&&G0.z&&G0.z.value)onIn({target:G0.z,isTrusted:false},true)}return}inp.removeAttribute("data-auto");var l=inp.closest("label");if(l)l.classList.remove("bad");hide(inp);inp._o=[];onIn({target:inp,isTrusted:false},true);if(k==="addr"){try{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}}}
function grp(el){var g=el.closest(".guest")||document.getElementById("billf");if(!g)return null;var a=g.querySelector('[data-k]')?"data-k":"data-b";function q(k){return g.querySelector("["+a+'="'+k+'"]')}return{c:q("country"),z:q("zip"),ci:q("city"),a:q("addr")}}
function put(inp,v){if(!inp||(inp.value&&inp.getAttribute("data-auto")!=="1"))return;inp.value=v;inp.setAttribute("data-auto","1");var l=inp.closest("label");if(l)l.classList.remove("bad")}
function bigKey(ci){var k=nz(ci&&ci.value).replace(/[^a-z]/g,"");return BIG[k]?k:""}
function street(G,fill){var k=bigKey(G.ci);if(!k||!G.a)return;loadU(k,function(U){var q=nz(G.a.value);if(q.length>=1){var out=[];for(var i=0;i<U.names.length&&out.length<40;i++){var s=U.names[i],sn=nz(s.n);if(sn.indexOf(q)===0||(q.length>=3&&sn.indexOf(" "+q)>0))out.push([s.n,s.z.length===1?s.z[0]:s.z.slice(0,3).join(", ")+(s.z.length>3?"…":"")])}dl(G.a,out)}
if(fill){var best=null;for(var kk in U.m){if(q.indexOf(kk)===0&&(!best||kk.length>best.length))best=kk}if(best){var z=U.m[best].z;if(z.length===1)put(G.z,z[0]);else dl(G.z,z)}}})}
function onIn(e,fin){var t=e.target,k=t.getAttribute("data-k")||t.getAttribute("data-b");if(["zip","city","addr","country"].indexOf(k)<0)return;if(!fin&&e.isTrusted!==false)t.removeAttribute("data-auto");var G=grp(t);if(!G||!isHU(G.c))return;
if(k==="zip"){if(!fin&&t._o&&t._o.length)show(t);var z=t.value.replace(/\D/g,"");if(z.length===4)loadT(function(){var cs=TL.bz[z];if(!cs)return;dl(G.ci,cs);if(cs.length===1)put(G.ci,cs[0]);street(G,false)})}
else if(k==="city"){loadT(function(){var q=nz(t.value);if(q.length>=2&&!fin){var raw=t.value.toLowerCase().trim(),hit=[];for(var i=0;i<TL.names.length;i++){var nm=TL.names[i];if(nz(nm).indexOf(q)===0)hit.push([nm.toLowerCase().indexOf(raw)===0?(nm.toLowerCase()===raw?0:1):2,nm])}hit.sort(function(a,b){return a[0]-b[0]||(a[1]<b[1]?-1:1)});var out=[];for(var j=0;j<hit.length&&j<40;j++){var zz=TL.bc[nz(hit[j][1])];out.push([hit[j][1],zz.length===1?zz[0]:zz.length+" irányítószám"])}dl(t,out)}var zs=TL.bc[q];if(zs){if(zs.length===1)put(G.z,zs[0]);else dl(G.z,zs)}})}
else if(k==="addr"){street(G,fin)}}
/* állampolgárság: országlista a vendég nyelvén (a böngésző beépített országnevei), legfelül Magyarország; szabadon is beírható */
var CC="AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" "),NAT=null;
function natList(){if(NAT)return NAT;NAT=[];try{var dn=new Intl.DisplayNames([I.l,"en"],{type:"region"});for(var i=0;i<CC.length;i++){var n=dn.of(CC[i]);if(n&&n!==CC[i])NAT.push([n,CC[i]])}var hu=NAT.filter(function(x){return x[1]==="HU"});NAT=hu.concat(NAT.filter(function(x){return x[1]!=="HU"}).sort(function(a,b){return a[0].localeCompare(b[0],I.l)}))}catch(e){NAT=[]}return NAT}
function natSug(t){var L=natList();if(!L.length)return;var q=nz(t.value),out=[];for(var i=0;i<L.length;i++){var n=nz(L[i][0]);if(!q||n.indexOf(q)===0||(q.length>=3&&n.indexOf(q)>0))out.push(L[i])}t._cc=out;t._o=[];for(var j=0;j<out.length;j++)t._o.push(out[j][0]);show(t);var S=t.closest("label").querySelector(".sug");if(S)S.style.maxHeight="300px"}
function isCC(t){var k=t.getAttribute&&(t.getAttribute("data-k")||t.getAttribute("data-b"));return k==="nat"||k==="country"}
F.addEventListener("input",function(e){var t=e.target;if(isCC(t)){t.removeAttribute("data-cc");natSug(t)}});
F.addEventListener("focusin",function(e){if(isCC(e.target))natSug(e.target)});
F.addEventListener("input",function(e){onIn(e,false)});F.addEventListener("change",function(e){onIn(e,true)});
F.addEventListener("focusin",function(e){var t=e.target,G=grp(t);if(G&&isHU(G.c))loadT(function(){});if(t._o&&t._o.length)show(t)});
F.addEventListener("focusout",function(e){var t=e.target;setTimeout(function(){if(document.activeElement!==t)hide(t)},250)});
F.addEventListener("keydown",function(e){if(e.key==="Escape")hide(e.target)});
F.addEventListener("mousedown",function(e){if(e.target.closest(".sug"))e.preventDefault()});
F.addEventListener("click",function(e){var b=e.target.closest("[data-sv]");if(!b)return;e.preventDefault();var inp=b.closest("label").querySelector("input");pick(inp,b.getAttribute("data-sv"))});
})();
JS;

function vk_clean_guest($g) {
    $o = array();
    foreach (array('name' => 120, 'bplace' => 80, 'nat' => 60, 'country' => 60, 'zip' => 16, 'city' => 80, 'addr' => 160) as $k => $max) { $o[$k] = clean(isset($g[$k]) ? $g[$k] : '', $max); }
    $o['bdate'] = isset($g['bdate']) && valid_date((string) $g['bdate']) ? (string) $g['bdate'] : '';
    $o['country_cc'] = isset($g['country_cc']) && preg_match('/^[A-Z]{2}$/', (string) $g['country_cc']) ? (string) $g['country_cc'] : '';
    $o['nat_cc'] = isset($g['nat_cc']) && preg_match('/^[A-Z]{2}$/', (string) $g['nat_cc']) ? (string) $g['nat_cc'] : '';   /* a listából választott ország kódja (az adminban magyarul írjuk ki) */
    $o['doctype'] = isset($g['doctype']) && in_array($g['doctype'], array('id', 'pass', 'drv'), true) ? $g['doctype'] : 'id';
    $o['docno'] = strtoupper(preg_replace('/\s+/', '', clean(isset($g['docno']) ? $g['docno'] : '', 30)));
    return $o;
}
function vk_age($bd, $on) { $a = new DateTime($on . ' 12:00'); $b = new DateTime($bd . ' 12:00'); return (int) $a->diff($b)->y; }

/* ---------------------------------------------------------------- árajánlat-levél */
function vk_offer_mail($s, $b, $l, $hold_until) {
    $ai = vk_apt_info($s, $b, $l); $apt = $ai['title'] . ($ai['sub'] ? ' (' . $ai['sub'] . ')' : '');
    $T = function ($k) use ($l) { return vk_t($l, $k); };
    $link = vk_link($b, $l) . '&ajanlat=1';
    $nn = nights($b['checkin'], $b['checkout']);
    $guests = (int) $b['adults'] . ' ' . $T('o_adults') . ((int) $b['children'] ? ', ' . (int) $b['children'] . ' ' . $T('o_children') : '');
    $rows = array(array($T('t_apt'), $apt), array($T('t_arr'), vk_date($b['checkin'], $l) . ' ' . $s['checkin']), array($T('t_dep'), vk_date($b['checkout'], $l) . ' ' . $s['checkout']),
        array($T('o_nights'), (string) $nn), array($T('o_guests'), $guests), array($T('o_fee'), money((int) $b['total'] - (int) $b['tax'])), array($T('o_tax'), money($b['tax'])),
        array($T('o_total'), money($b['total'])), array(sprintf($T('o_dep'), (int) $s['deposit_pct']), money($b['deposit'])));
    $holdtxt = $hold_until ? sprintf($T('o_hold'), vk_date($hold_until, $l)) : $T('o_nohold');
    $txt = sprintf($T('m_hello'), $b['name']) . "\n\n" . $T('o_lead') . "\n\n";
    foreach ($rows as $r) { $txt .= $r[0] . ': ' . $r[1] . "\n"; }
    $txt .= "\n" . $holdtxt . "\n\n" . $T('o_btn') . ":\n" . $link . "\n\n" . $T('o_after') . "\n" . (!empty($b['offer_note']) ? "\n" . $b['offer_note'] . "\n" : '') . "\n" . $T('o_q') . "\n\n" . $T('m_sign') . "\n{$s['address']}\n{$s['phone']}\n{$s['email']}\n";
    $tr = ''; foreach ($rows as $i => $r) { $big = $i === 7; $tr .= '<tr><td style="padding:7px 0;color:#5B6B7C;font-size:15px;">' . eh($r[0]) . '</td><td style="padding:7px 0;text-align:' . (isset(VK_RTL[$l]) ? 'left' : 'right') . ';color:#07182C;font-size:' . ($big ? '18' : '16') . 'px;font-weight:' . ($big ? '800' : '600') . ';">' . eh($r[1]) . '</td></tr>'; }
    $html = '<!DOCTYPE html><html lang="' . $l . '" dir="' . (isset(VK_RTL[$l]) ? 'rtl' : 'ltr') . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>'
        . '<body style="margin:0;background:#EEF2F7;font-family:Segoe UI,Helvetica,Arial,sans-serif;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px;">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:18px;overflow:hidden;">'
        . '<tr><td style="background:#0B2F5E;padding:20px 26px;border-bottom:4px solid #D4A13A;color:#E4BB63;font-size:22px;font-weight:800;letter-spacing:5px;">ZEPHYR <span style="font-size:12px;letter-spacing:3px;color:#DDE8F2;">APARTMANHÁZ · ZAMÁRDI</span></td></tr>'
        . '<tr><td style="padding:24px 26px 8px;"><h1 style="margin:0 0 8px;font-size:25px;color:#0B2F5E;">' . eh($T('o_title')) . '</h1><p style="margin:0 0 6px;font-size:17px;color:#22313F;">' . eh(sprintf($T('m_hello'), $b['name'])) . '</p><p style="margin:0;font-size:17px;color:#22313F;">' . eh($T('o_lead')) . '</p></td></tr>'
        . '<tr><td style="padding:14px 26px;"><table role="presentation" width="100%" style="border:2px solid #D4A13A;border-radius:16px;background:#F7F9FC;"><tr><td style="padding:12px 18px;"><table role="presentation" width="100%">' . $tr . '</table></td></tr></table></td></tr>'
        . '<tr><td style="padding:4px 26px 0;font-size:16px;color:#8A5D0C;font-weight:700;">' . eh($holdtxt) . '</td></tr>'
        . (!empty($b['offer_note']) ? '<tr><td style="padding:10px 26px 0;font-size:16px;color:#22313F;">' . nl2br(eh($b['offer_note'])) . '</td></tr>' : '')
        . '<tr><td align="center" style="padding:20px 26px;"><a href="' . eh($link) . '" style="display:inline-block;background:#0B2F5E;color:#fff;text-decoration:none;font-size:18px;font-weight:800;padding:15px 26px;border-radius:12px;border-bottom:4px solid #D4A13A;">' . eh($T('o_btn')) . ' &rarr;</a>'
        . '<p style="margin:12px 0 0;font-size:14.5px;color:#5B6B7C;">' . eh($T('o_after')) . '</p></td></tr>'
        . '<tr><td style="padding:0 26px 20px;font-size:15px;color:#22313F;">' . eh($T('o_q')) . '</td></tr>'
        . '<tr><td style="background:#07182C;padding:18px 26px;color:#DDE8F2;font-size:14px;line-height:1.6;">' . eh($T('m_sign')) . '<br>' . eh($s['address']) . '<br>' . eh($s['phone']) . ' · ' . eh($s['email']) . ($s['ntak'] ? '<br><span style="color:#8FA3B8;font-size:12px;">NTAK: ' . eh($s['ntak']) . '</span>' : '') . '</td></tr></table></td></tr></table></body></html>';
    return send_mail($s, $b['email'], sprintf($T('o_subj'), $b['ref']), $txt, $html);
}

/* ---------------------------------------------------------------- naponta: emlékeztetők + az okmányadatok törlése */
function vk_daily(&$db) {
    $s = $db['settings']; $log = array(); $t = today();
    $keep = max(1, (int) $s['adat_keep_days']);
    foreach ($db['bookings'] as $i => $b) {
        /* a vendégadatok NEM törlődnek maguktól (Balázs, 2026-12-09) – az adminban, a foglalás adatlapján kézzel törölhetők */
        /* kiküldés és emlékeztetők: visszaigazolt vagy jóváhagyott foglalás, van e-mail, még nincs adat, az érkezés a jövőben */
        if (empty($s['adat_auto']) || !empty($b['pub_test']) || !empty($b['adat_at']) || empty($b['email']) || $b['checkin'] <= $t || vk_rokon($b)) { continue; }   /* rokon / ismerős: nincs vendégbejelentő lap */
        $st = eff_status($s, $b);
        if (!in_array($st, array('approved', 'paid'), true) && !(is_ext($b) && $st === 'block' && empty($b['closed']))) { continue; }
        $sent = isset($b['adat_sent']) ? (array) $b['adat_sent'] : array();
        $days = nights($t, $b['checkin']);
        $ks = array_column($sent, 'k'); $last = $sent ? max(array_column($sent, 't')) : 0; $stage = '';
        if (!$sent) { $stage = 'r0'; }   /* első kiküldés: amint a foglalás jóváhagyott / végleges */
        elseif (time() - $last > 36 * 3600) {   /* emlékeztető: legfeljebb kettő, és két levél között legalább másfél nap */
            if ($days <= (int) $s['adat_r2'] && !in_array('r2', $ks, true)) { $stage = 'r2'; }
            elseif ($days <= (int) $s['adat_r1'] && !in_array('r1', $ks, true) && !in_array('r2', $ks, true)) { $stage = 'r1'; }
        }
        if (!$stage) { continue; }
        $l = vk_pick_lang('', $b);
        if (vk_mail_link($s, $b, $l, $stage !== 'r0')) {
            $sent[] = array('k' => $stage, 't' => time());
            $db['bookings'][$i]['adat_sent'] = $sent;
            $db['bookings'][$i]['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'rendszer', 'x' => $stage === 'r0' ? 'Vendégbejelentő lap linkje elküldve' : 'Emlékeztető: vendégbejelentő lap');
            $log[] = $b['ref'] . ': adatlap ' . ($stage === 'r0' ? 'elküldve' : 'emlékeztető');
        }
    }
    $log = array_merge($log, kt_daily($db));   /* kötelező befizetések emlékeztetője */
    $log = array_merge($log, uz_daily($db));   /* heti mentés, reggeli összefoglaló */
    return $log;
}
function vk_daily_due($db) { return !isset($db['vk_day']) || $db['vk_day'] !== today(); }

/* ---------------------------------------------------------------- végpontok */
function vk_html($h) { if (defined('VK_TEST')) { out(array('_html' => $h)); } echo $h; exit; }
function vk_route($r, $method, $P) {
    fh_route($r, $method, $P);   /* belépés, jelszó, felhasználók */
    kt_route($r, $method, $P);   /* koltseg… végpontok */
    uz_route($r, $method, $P);   /* uz… végpontok */
    switch ($r) {

    case 'adatlap':   /* vendég: az adatlap oldala */
        $db = db_load(); $s = $db['settings'];
        $i = find_idx($db, isset($_GET['b']) ? (string) $_GET['b'] : '');
        header('Content-Type: text/html; charset=utf-8'); header('X-Robots-Tag: noindex'); header('Referrer-Policy: no-referrer');
        if ($i < 0 || !hash_equals(vk_key_for($db['bookings'][$i]), isset($_GET['k']) ? (string) $_GET['k'] : '')) { http_response_code(404); $l = vk_pick_lang(isset($_GET['l']) ? $_GET['l'] : '', array()); vk_html('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><p style="font:18px sans-serif;padding:30px">' . eh(vk_t($l, 't_invalid')) . '</p>'); }
        $b = $db['bookings'][$i];
        /* Balázs (21:37): az adatlap a megnyitó eszköz nyelvén jelenjen meg, ha az nincs a 24 között, angolul; a vendég a nyelvválasztóval átválthat (lv) */
        $l = vk_lang(isset($_GET['lv']) ? $_GET['lv'] : ''); if (!$l) { $l = vk_dev_lang(); } if (!$l) { $l = 'en'; }
        $st = eff_status($s, $b);
        $closed = $b['checkout'] < today() || in_array($st, array('rejected', 'cancelled'), true) || vk_rokon($b);
        vk_html(vk_page($db, $b, $l, !empty($_GET['ajanlat']), $closed ? vk_t($l, 't_closed') : ''));

    case 'irsz':   /* vendég: a magyar címjavaslat adatai (Posta irányítószám-jegyzék) – nyilvános, nem személyes adat */
        $f = isset($_GET['f']) ? (string) $_GET['f'] : '';
        $ok = array('t' => 'telepulesek', 'budapest' => 'utcak-budapest', 'debrecen' => 'utcak-debrecen', 'gyor' => 'utcak-gyor', 'miskolc' => 'utcak-miskolc', 'pecs' => 'utcak-pecs', 'szeged' => 'utcak-szeged');
        if (!isset($ok[$f]) || !is_file(__DIR__ . '/irsz/' . $ok[$f] . '.json')) { fail('Nincs ilyen lista.', 404); }
        $file = __DIR__ . '/irsz/' . $ok[$f] . '.json';
        if (defined('VK_TEST')) { out(array('_file' => $file)); }
        header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: public, max-age=604800');
        readfile($file); exit;

    case 'adatlap_ment':   /* vendég: az adatlap elküldése */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); $s = $db['settings'];
        if (!rate_hit($db, 'adatlap', 12, 3600)) { db_save($db); fail('Túl sok próbálkozás. Kérjük, próbálja később.', 429); }
        $i = find_idx($db, isset($P['b']) ? (string) $P['b'] : '');
        if ($i < 0 || !hash_equals(vk_key_for($db['bookings'][$i]), isset($P['k']) ? (string) $P['k'] : '')) { db_save($db); fail('Invalid link.', 404); }
        $b = $db['bookings'][$i]; $l = vk_pick_lang(isset($P['l']) ? $P['l'] : '', $b);
        if ($b['checkout'] < today() || vk_rokon($b)) { fail(vk_t($l, 't_closed')); }
        $vg = !empty($P['vendegem']);   /* a vendég nyilatkozta: a VENDÉGEM online regisztrációt már kitöltötte – ilyenkor csak a számlázási adatok kellenek */
        $gs = array();
        if (!$vg) foreach (array_slice(isset($P['guests']) && is_array($P['guests']) ? $P['guests'] : array(), 0, 12) as $g) {
            if (!is_array($g)) { continue; }
            $g = vk_clean_guest($g);
            $kid = $g['bdate'] && vk_age($g['bdate'], $b['checkin']) < 14;
            $need = array('name', 'bdate', 'nat'); if (!$kid) { $need = array_merge($need, array('bplace', 'country', 'zip', 'city', 'addr', 'docno')); }
            foreach ($need as $k) { if ($g[$k] === '') { fail(vk_t($l, 't_err')); } }
            $g['child'] = $kid ? 1 : 0; $gs[] = $g;
        }
        if (!$gs && !$vg) { fail(vk_t($l, 't_err')); }
        if (empty($P['accept'])) { fail(vk_t($l, 't_err')); }
        $bi = isset($P['bill']) && is_array($P['bill']) ? $P['bill'] : array();
        $bill = array(); foreach (array('name' => 160, 'country' => 60, 'zip' => 16, 'city' => 80, 'addr' => 160, 'phone' => 40) as $k => $max) { $bill[$k] = clean(isset($bi[$k]) ? $bi[$k] : '', $max); }
        $bill['email'] = clean(isset($bi['email']) ? $bi['email'] : '', 160);
        $bill['country_cc'] = isset($bi['country_cc']) && preg_match('/^[A-Z]{2}$/', (string) $bi['country_cc']) ? (string) $bi['country_cc'] : '';
        if (!filter_var($bill['email'], FILTER_VALIDATE_EMAIL) || $bill['name'] === '' || $bill['addr'] === '' || ($vg && ($bill['zip'] === '' || $bill['city'] === '' || $bill['country'] === '')) || strlen(preg_replace('/\D/', '', $bill['phone'])) < 6) { fail(vk_t($l, 't_err')); }
        if ($vg) { $b['vendegem_kesz'] = time(); }   /* a korábban beküldött utasadatok (ha voltak) megmaradnak */
        else { $b['adat'] = vk_enc(array('guests' => $gs, 'at' => time())); $b['adat_n'] = count($gs); unset($b['vendegem_kesz'], $b['adat_del']); }
        /* a foglaláskor megadott céges számlázási adat (cégnév, adószám) megmarad – a lapon nincs külön mezője */
        foreach (array('company', 'cname', 'tax') as $ck) { if (isset($b['bill'][$ck]) && !isset($bill[$ck])) { $bill[$ck] = $b['bill'][$ck]; } }
        $b['adat_at'] = time(); $b['bill'] = $bill; $b['lang'] = $l;
        $req = isset($P['req']) ? clean_ml((string) $P['req'], 1000) : '';   /* speciális igény (nem kötelező) */
        if ($req !== '' && (!isset($b['special']) || $req !== $b['special'])) { $b['special'] = $req; $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'vendég', 'x' => 'Speciális igény: ' . $req); }
        if (empty($b['email'])) { $b['email'] = $bill['email']; }
        if (empty($b['phone'])) { $b['phone'] = $bill['phone']; }
        if (empty($b['name'])) { $b['name'] = $gs ? $gs[0]['name'] : $bill['name']; }
        if ($gs && empty($b['adults']) && empty($b['children'])) { foreach ($gs as $g) { if ($g['child']) { $b['children']++; } else { $b['adults']++; } } }   /* Szállás.hu / Airbnb foglalásnál a létszám így ismert lesz */
        $offer = !empty($P['offer']) && in_array(eff_status($s, $b), array('offer', 'pending', 'expired'), true);
        if ($offer) {
            $b['accepted'] = time();
            $st = eff_status($s, $b);
            if ($st === 'offer' || $st === 'expired') {   /* az ajánlat elfogadása: ha még szabad, a napok lefoglalódnak (jóváhagyásra vár) */
                $free = !array_filter(busy_map($db, $b['apt'], $b['checkin'], $b['checkout'], $b['id']), function ($x) { return !is_closed_ext($x); });
                if ($free) { $b['created'] = time(); set_status($b, 'pending', 'A vendég elfogadta az ajánlatot és megadta az adatait', 'vendég'); }
                else { $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'vendég', 'x' => 'Elfogadta az ajánlatot, de a napok közben foglaltak lettek – egyeztess vele'); }
            } else { $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'vendég', 'x' => 'Elfogadta az ajánlatot'); }
        }
        $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'vendég', 'x' => $vg ? 'Vendégbejelentő lap kitöltve: a VENDÉGEM regisztrációt a vendég nyilatkozata szerint már kitöltötte – csak számlázási adatok' : 'Vendégbejelentő lap kitöltve (' . count($gs) . ' fő)');
        $db['bookings'][$i] = $b; db_save($db);
        send_mail($s, $s['notify_email'], ($offer ? 'Ajánlat elfogadva + vendégadatok – ' : 'Vendégadatok megérkeztek – ') . $b['ref'],
            ($offer ? "A vendég elfogadta az árajánlatot. Hagyd jóvá az admin appban (Foglalások → Teendő).\n\n" : '') . ($req !== '' ? "SPECIÁLIS IGÉNY: " . $req . "\n\n" : '') . ($vg ? "A vendég nyilatkozata szerint a VENDÉGEM online regisztrációt már kitöltötte, ezért csak a számlázási adatait adta meg. Nézd meg a VENDÉGEM-ben, hogy ott van-e.\n\n" : "A vendég kitöltötte a vendégbejelentő lapot (" . count($gs) . " fő). Az admin appban a foglalás adatlapján látod, a VENDÉGEM sorrendjében.\n\n") . summary($s, $b));
        out(array('ok' => true));

    case 'penz':   /* tulajdonos: befizetési napló (add / edit / del) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db);
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = $db['bookings'][$i]; vk_pays_seed($b);
        $do = isset($P['do']) ? (string) $P['do'] : '';
        $amt = (int) round((float) (isset($P['amt']) ? $P['amt'] : 0));
        $m = isset($P['m']) ? (string) $P['m'] : ''; $f = isset($P['f']) && $P['f'] === 'ifa' && !vk_rokon($b) ? 'ifa' : 'szallas';
        $d = isset($P['d']) ? (string) $P['d'] : ''; $n = clean(isset($P['n']) ? $P['n'] : '', 200);
        /* valuta (Balázs, 2026-12-09 02:44): euróban vagy dollárban kapott pénz – a valutaösszeg és az árfolyam is megmarad, a forintérték ebből számolódik; minden más számítás forintban megy tovább */
        $cur = isset($P['cur']) && in_array($P['cur'], array('EUR', 'USD'), true) ? (string) $P['cur'] : 'HUF'; $camt = 0; $rate = 0;
        if ($cur !== 'HUF' && ($do === 'add' || $do === 'edit')) {
            $camt = round((float) str_replace(',', '.', (string) (isset($P['camt']) ? $P['camt'] : 0)), 2); $rate = round((float) str_replace(',', '.', (string) (isset($P['rate']) ? $P['rate'] : 0)), 4);
            if ($camt == 0) { fail('Add meg az összeget ' . ($cur === 'EUR' ? 'euróban' : 'dollárban') . '.'); }
            if ($rate <= 0 || $rate > 2000) { fail('Add meg az árfolyamot (hány forint 1 ' . ($cur === 'EUR' ? 'euró' : 'dollár') . ').'); }
            $amt = (int) round($camt * $rate);
        }
        if ($do === 'add' || $do === 'edit') {
            if ($amt === 0 || abs($amt) > 5000000) { fail('Adj meg egy összeget (forintban).'); }
            if (!isset(VK_PM[$m])) { fail('Válassz fizetési módot.'); }
            if ($f === 'ifa' && strpos($m, 'szep_') === 0) { fail('Az idegenforgalmi adót SZÉP-kártyával nem lehet kifizetni – válassz más fizetési módot (pl. készpénz).'); }
            if (!valid_date($d)) { $d = today(); }
        }
        if ($do === 'add') {
            vk_pay_add($b, $amt, $m, $f, $n, $d);
            if ($cur !== 'HUF') { $b['pays'][count($b['pays']) - 1] += array('cur' => $cur, 'camt' => $camt, 'rate' => $rate); }
            $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Befizetés rögzítve: ' . money($amt) . ' – ' . VK_PM[$m] . ($f === 'ifa' ? ' (IFA)' : ''));
            $msg = 'Befizetés rögzítve: ' . money($amt) . '.';
        } elseif ($do === 'edit' || $do === 'del') {
            $pid = isset($P['pid']) ? (string) $P['pid'] : ''; $k = -1;
            foreach ($b['pays'] as $j => $p) { if ($p['id'] === $pid) { $k = $j; } }
            if ($k < 0) { fail('Nincs ilyen befizetés.'); }
            $old = $b['pays'][$k];
            if ($do === 'del') { array_splice($b['pays'], $k, 1); $msg = 'Befizetés törölve.'; $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Befizetés törölve: ' . money($old['amt']) . ' – ' . (isset(VK_PM[$old['m']]) ? VK_PM[$old['m']] : $old['m'])); }
            else { $b['pays'][$k] = array('id' => $pid, 'd' => $d, 'amt' => $amt, 'm' => $m, 'f' => $f, 'n' => $n) + ($cur !== 'HUF' ? array('cur' => $cur, 'camt' => $camt, 'rate' => $rate) : array()); $msg = 'Befizetés javítva.'; $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Befizetés javítva: ' . money($old['amt']) . ' → ' . money($amt)); }
            vk_recalc($b);
        } else { fail('Ismeretlen művelet.'); }
        $db['bookings'][$i] = $b; db_save($db);
        out(array('ok' => true, 'message' => $msg, 'booking' => public_booking($db['settings'], $b)));

    case 'teendo':   /* tulajdonos: kézi pipák (ajánlat, előlegszámla, VENDÉGEM, végszámla) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db);
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $k = isset($P['k']) ? (string) $P['k'] : ''; if (!in_array($k, VK_TODO, true)) { fail('Ismeretlen teendő.'); }
        $b = $db['bookings'][$i]; if (!isset($b['todo']) || !is_array($b['todo'])) { $b['todo'] = array(); }
        $nm = array('offer' => 'Ajánlat', 'inv_e' => 'Előlegszámla kiállítva', 'vendegem' => 'VENDÉGEM-be felvéve', 'inv_v' => 'Végszámla kiállítva', 'elutaz' => 'VENDÉGEM: elutaztatva', 'vg_torol' => 'Törölve a VENDÉGEM-ből (rokon / ismerős)');
        if (!empty($P['v'])) { $b['todo'][$k] = time(); $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => $nm[$k] . ' ✓'); }
        else { unset($b['todo'][$k]); $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => $nm[$k] . ' – pipa levéve'); }
        $db['bookings'][$i] = $b; db_save($db);
        out(array('ok' => true, 'message' => !empty($P['v']) ? $nm[$k] . ' ✓' : 'Pipa levéve.', 'booking' => public_booking($db['settings'], $b)));

    case 'vendeg_adat':   /* tulajdonos: a vendég neve, elérhetősége, létszáma, ára (a Szállás.hu / Airbnb foglalásoknál is) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); $s = $db['settings'];
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = $db['bookings'][$i];
        $b['name'] = clean(isset($P['name']) ? $P['name'] : $b['name'], 120);
        $b['phone'] = clean(isset($P['phone']) ? $P['phone'] : $b['phone'], 40);
        $em = clean(isset($P['email']) ? $P['email'] : $b['email'], 160); if ($em !== '' && !filter_var($em, FILTER_VALIDATE_EMAIL)) { fail('Az e-mail cím nem jó.'); } $b['email'] = $em;
        $b['adults'] = max(0, min(12, (int) (isset($P['adults']) ? $P['adults'] : $b['adults'])));
        $b['children'] = max(0, min(10, (int) (isset($P['children']) ? $P['children'] : $b['children'])));
        if (isset($P['total'])) { $b['total'] = max(0, (int) $P['total']); }
        if (isset($P['tax'])) { $b['tax'] = max(0, (int) $P['tax']); }
        if (isset($P['deposit'])) { $b['deposit'] = max(0, (int) $P['deposit']); }
        if (vk_rokon($b)) { $b['tax'] = 0; $b['deposit'] = 0; }
        if (isset($P['lang'])) { $b['lang'] = vk_lang($P['lang']); }
        if (isset($P['special'])) { $b['special'] = clean_ml((string) $P['special'], 1000); }
        /* honnan érkezett (csak a nem naptárszinkronos foglalásnál írható át; a szinkronnal jöttnél a naptár határozza meg) */
        if (isset($P['source']) && !is_ext($b) && in_array($P['source'], array_merge(array('web', 'manual'), array_keys(ical_sources())), true)) { $b['source'] = (string) $P['source']; }
        $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Vendég / ár adatai módosítva');
        $db['bookings'][$i] = $b; db_save($db);
        out(array('ok' => true, 'message' => 'Elmentve.', 'booking' => public_booking($s, $b)));

    case 'adatlap_olvas':   /* tulajdonos: a kitöltött adatlap (visszafejtve) – csak az adminban jelenik meg */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db);
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = $db['bookings'][$i];
        if (empty($b['adat']) && empty($b['bill'])) { fail(!empty($b['adat_del']) ? 'A vendégadatok ' . hu_date($b['adat_del']) . '-n törölve.' : 'A vendég még nem töltötte ki az adatlapot.'); }
        $a = !empty($b['adat']) ? vk_dec($b['adat']) : array('guests' => array()); if (!is_array($a)) { fail('Az adatok nem olvashatók (titkosító kulcs).', 500); }
        out(array('ok' => true, 'guests' => $a['guests'], 'bill' => isset($b['bill']) ? $b['bill'] : null, 'at' => (int) (isset($b['adat_at']) ? $b['adat_at'] : 0), 'vendegem_hely' => vk_vendegem_hely($b['apt']),
            'vendegem_kesz' => !empty($b['vendegem_kesz']) ? (int) $b['vendegem_kesz'] : 0, 'adat_del' => !empty($b['adat_del']) ? $b['adat_del'] : ''));

    case 'adatlap_torol':   /* tulajdonos: a vendégbejelentő lap utasadatainak (születési, okmányadatok) végleges törlése kézzel; a számlázási adat marad */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); $s = $db['settings'];
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = $db['bookings'][$i]; if (empty($b['adat'])) { fail('Ennél a foglalásnál nincs törölhető vendégadat.'); }
        unset($b['adat']); $b['adat_del'] = today(); $me = fh_me();
        $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => $me['name'], 'x' => 'Vendégadatok (születési és okmányadatok) kézzel törölve');
        $db['bookings'][$i] = $b; db_save($db);
        out(array('ok' => true, 'message' => 'A vendégadatok törölve. A számlázási adatok megmaradtak.', 'booking' => public_booking($s, $b)));

    case 'adatlap_kuld':   /* tulajdonos: az adatlap linkjének kiküldése e-mailben (megadható másik e-mail cím és nyelv) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); $s = $db['settings'];
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = $db['bookings'][$i];
        $em = clean(isset($P['email']) ? $P['email'] : '', 160);
        if ($em !== '') { if (!filter_var($em, FILTER_VALIDATE_EMAIL)) { fail('Az e-mail cím nem jó.'); } $b['email'] = $em; }
        if (vk_rokon($b)) { fail('Rokon / ismerős foglalásnál nincs vendégbejelentő lap.'); }
        if (empty($b['email'])) { fail('Nincs e-mail cím – írd be, vagy másold ki a linket (pl. az Airbnb üzenetébe).'); }
        $l = vk_lang(isset($P['lang']) ? $P['lang'] : ''); if ($l) { $b['lang'] = $l; } $l = vk_pick_lang($l, $b);
        if (!vk_mail_link($s, $b, $l, !empty($b['adat_sent']))) { fail('A szerver nem tudta elküldeni az e-mailt.'); }
        $sent = isset($b['adat_sent']) ? (array) $b['adat_sent'] : array(); $sent[] = array('k' => 'kezi', 't' => time()); $b['adat_sent'] = $sent;
        $b['log'][] = array('t' => time(), 's' => $b['status'], 'u' => 'tulajdonos', 'x' => 'Vendégbejelentő lap linkje elküldve: ' . $b['email'] . ' (' . $l . ')');
        $db['bookings'][$i] = $b; db_save($db);
        out(array('ok' => true, 'message' => 'Elküldve ide: ' . $b['email'] . ' (' . VK_LANG_NAMES[$l] . ').', 'booking' => public_booking($s, $b)));

    case 'rokon':   /* tulajdonos: „Rokon / ismerős” jelölés be / ki (utólag is), vagy a rokon foglalási kérésének jóváhagyása levél nélkül */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); $s = $db['settings'];
        $i = find_idx($db, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { fail('Nincs ilyen foglalás.', 404); }
        $b = $db['bookings'][$i];
        if (isset($P['do']) && $P['do'] === 'ok') {
            if (!vk_rokon($b) || is_ext($b)) { fail('Ez csak rokon / ismerős saját foglalásánál használható.'); }
            if (!in_array(eff_status($s, $b), array('pending', 'expired'), true)) { fail('Ez a foglalás már nem függőben van.'); }
            if (array_filter(busy_map($db, $b['apt'], $b['checkin'], $b['checkout'], $b['id']), function ($x) { return !is_closed_ext($x); })) { fail('A napok közben foglaltak lettek – nem hagyható jóvá.'); }
            set_status($b, 'paid', 'Rokon / ismerős – jóváhagyva, levél nélkül'); $msg = 'Jóváhagyva – a foglalás végleges. A vendég nem kapott levelet (rokon / ismerős).';
        } else { $msg = vk_rokon_set($b, !empty($P['v']), $s); }
        $db['bookings'][$i] = $b; mark_conflicts($db); db_save($db);
        out(array('ok' => true, 'message' => $msg, 'booking' => public_booking($s, $b)));

    case 'rokon_uj':   /* tulajdonos: új rokon / ismerős bejegyzés kézzel (összeg: amit megbeszéltetek – lehet 0, utólag is beírható) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); $s = $db['settings']; $aps = apartments($s);
        $apt = isset($P['apt']) ? preg_replace('/[^a-z]/', '', (string) $P['apt']) : '';
        $ci = isset($P['checkin']) ? (string) $P['checkin'] : ''; $co = isset($P['checkout']) ? (string) $P['checkout'] : '';
        if (!isset($aps[$apt]) || !valid_date($ci) || !valid_date($co) || $co <= $ci) { fail('Hibás apartman vagy dátum (a távozás napja legyen az érkezés után).'); }
        $busy = array_filter(busy_map($db, $apt, $ci, $co), function ($x) { return !is_closed_ext($x); });   /* a platformon zárt napra ráírható */
        if ($busy) { $f = reset($busy); fail('Ütközik egy meglévő foglalással: ' . $f['ref'] . ' (' . hu_date($f['checkin']) . ' – ' . hu_date($f['checkout']) . ').', 409); }
        $name = clean(isset($P['name']) ? $P['name'] : '', 120); if ($name === '') { fail('Add meg a nevét.'); }
        $em = clean(isset($P['email']) ? $P['email'] : '', 160); if ($em !== '' && !filter_var($em, FILTER_VALIDATE_EMAIL)) { fail('Az e-mail cím nem jó.'); }
        $b = array('id' => bin2hex(random_bytes(8)), 'ref' => new_ref('ZR'), 'apt' => $apt, 'checkin' => $ci, 'checkout' => $co,
            'adults' => max(1, min(12, (int) (isset($P['adults']) ? $P['adults'] : 2))), 'children' => max(0, min(10, (int) (isset($P['children']) ? $P['children'] : 0))),
            'name' => $name, 'phone' => clean(isset($P['phone']) ? $P['phone'] : '', 40), 'email' => $em, 'birth_place' => '', 'birth_date' => '', 'id_doc' => '', 'note' => '',
            'total' => max(0, (int) (isset($P['total']) ? $P['total'] : 0)), 'tax' => 0, 'deposit' => 0, 'created' => time(), 'source' => 'manual', 'label' => '',
            'admin_note' => clean_ml(isset($P['admin_note']) ? $P['admin_note'] : '', 1000), 'status' => 'paid', 'rokon' => 1, 'log' => array(), 'ip' => '');
        set_status($b, 'paid', 'Kézzel rögzítve – rokon / ismerős (nincs számla, VENDÉGEM, IFA)');
        $db['bookings'][] = $b; mark_conflicts($db); db_save($db);
        out(array('ok' => true, 'message' => 'Rögzítve (rokon / ismerős): ' . $aps[$apt]['name'] . ', ' . hu_date($ci) . ' – ' . hu_date($co), 'booking' => public_booking($s, $b)));

    case 'ajanlat':   /* tulajdonos: árajánlat küldése (kérésre az időpont lefoglalásával) */
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $db = db_load(); require_admin($db); $s = $db['settings']; $aps = apartments($s, true);
        $apt = isset($P['apt']) ? preg_replace('/[^a-z]/', '', (string) $P['apt']) : '';
        $ci = isset($P['checkin']) ? (string) $P['checkin'] : ''; $co = isset($P['checkout']) ? (string) $P['checkout'] : '';
        if (!isset($aps[$apt]) || !valid_date($ci) || !valid_date($co) || $co <= $ci) { fail('Hibás apartman vagy dátum.'); }
        $ad = max(1, (int) (isset($P['adults']) ? $P['adults'] : 2)); $ch = max(0, (int) (isset($P['children']) ? $P['children'] : 0));
        if ($ad + $ch > (int) $aps[$apt]['cap'] + 1) { fail('A(z) ' . $aps[$apt]['name'] . ' apartmanba legfeljebb ' . ((int) $aps[$apt]['cap'] + 1) . ' fő fér (pótággyal).'); }
        $name = clean(isset($P['name']) ? $P['name'] : '', 120); $email = clean(isset($P['email']) ? $P['email'] : '', 160);
        if ($name === '') { fail('Add meg a vendég nevét.'); }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) { fail('Adj meg érvényes e-mail címet – oda megy az ajánlat.'); }
        $hold = !empty($P['hold']);
        $busy = array_filter(busy_map($db, $apt, $ci, $co), function ($x) { return !is_closed_ext($x); });
        if ($hold && $busy) { $f = reset($busy); fail('A napok foglaltak: ' . $f['ref'] . ' (' . hu_date($f['checkin']) . ' – ' . hu_date($f['checkout']) . '). Időpont lefoglalása nélkül még elküldheted az ajánlatot.'); }
        $q = quote($s, $apt, $ci, $co, $ad);
        if (isset($P['total']) && (int) $P['total'] > 0) { $q['total'] = (int) $P['total']; $q['deposit'] = (int) (round($q['total'] * (int) $s['deposit_pct'] / 100 / 100) * 100); }   /* kézzel módosított ár */
        $l = vk_lang(isset($P['lang']) ? $P['lang'] : '') ?: 'hu';
        $b = array('id' => bin2hex(random_bytes(8)), 'ref' => new_ref('ZA'), 'apt' => $apt, 'checkin' => $ci, 'checkout' => $co, 'adults' => $ad, 'children' => $ch,
            'name' => $name, 'phone' => clean(isset($P['phone']) ? $P['phone'] : '', 40), 'email' => $email, 'birth_place' => '', 'birth_date' => '', 'id_doc' => '', 'note' => '',
            'total' => $q['total'], 'tax' => $q['tax'], 'deposit' => $q['deposit'], 'created' => time(), 'source' => 'manual', 'label' => '', 'admin_note' => clean_ml(isset($P['admin_note']) ? $P['admin_note'] : '', 1000),
            'status' => $hold ? 'pending' : 'offer', 'log' => array(), 'ip' => '', 'lang' => $l, 'offer_at' => time(), 'offer_hold' => $hold ? 1 : 0, 'offer_note' => clean_ml(isset($P['note']) ? $P['note'] : '', 800), 'todo' => array('offer' => time()));
        $until = $hold ? date('Y-m-d', time() + max(1, (int) $s['pending_days']) * 86400) : '';
        set_status($b, $b['status'], 'Árajánlat elküldve' . ($hold ? ' – időpont lefoglalva ' . hu_date($until) . '-ig' : ''));
        $ok = vk_offer_mail($s, $b, $l, $until);
        if (!$ok) { fail('A szerver nem tudta elküldeni az e-mailt – az ajánlat nem lett rögzítve.'); }
        $db['bookings'][] = $b; mark_conflicts($db); db_save($db);
        out(array('ok' => true, 'message' => 'Ajánlat elküldve: ' . $email . ' (' . VK_LANG_NAMES[$l] . ')' . ($hold ? ', a napok ' . hu_date($until) . '-ig lefoglalva.' : '.') . ($busy && !$hold ? ' Figyelem: a napok egy része most foglalt!' : ''), 'booking' => public_booking($s, $b)));
    }
    return false;
}
