<?php
/*
 * Zephyr – „FOGLALÁSOM” (2026-12-10, a foglalási rendszer átvizsgálásának 37. pontja)
 * A vendég egyetlen linkje: a foglalás állapota, a fizetés, a vendégbejelentő lap és a „Mi van az apartmanban?” felszerelési jegyzék
 * egy helyen – a vendég nyelvén (24 nyelv; a szövegek a foglalasom-nyelv.php fájlban: FG_KEYS / FG_TR).
 *
 * Végpont:  ?r=foglalasom&b=<foglalás>&k=<aláírás>[&l=<nyelv>]     (az aláírás ugyanaz, mint a fizetőoldalé: guest_key)
 * A levelekbe és a foglaló „kész” oldalára a my_link() / my_text() / my_html() teszi be a linket.
 * A vendég személyes adataiból az oldal csak a nevet és a saját kérését mutatja (cím, telefon, okmányadat nem jelenik meg).
 */
require_once __DIR__ . '/foglalasom-nyelv.php';

function my_link($b, $l = '') { return api_self_url() . '?r=foglalasom&b=' . rawurlencode($b['id']) . '&k=' . guest_key($b) . ($l ? '&l=' . $l : ''); }
/* „Mi van az apartmanban?” – az apartman felszerelési jegyzéke a virtuális sétában (…/virtualis-seta/#leltar-<apartman>) */
function inv_link($apt, $l = '') { return preg_replace('#api/[^/]*$#', '', api_self_url()) . ($l ? '?lang=' . $l : '') . '#leltar-' . preg_replace('/[^a-z]/', '', (string) $apt); }

/* a levelekbe: a „Foglalásom” link szövegesen és gombként (a levelek magyar nyelvűek) */
function my_text($b) {
    return "FOGLALÁSOM – a foglalás állapota, a fizetés, a vendégbejelentő lap és a felszerelési jegyzék egy helyen:\n" . my_link($b) . "\n"
        . "Mi van az apartmanban? (az apartman felszerelési jegyzéke):\n" . inv_link($b['apt']) . "\n\n";
}
function my_html($b) {
    return '<table role="presentation" width="100%" style="margin:4px 0 6px;"><tr><td align="center" style="padding:16px;background:#F7F9FC;border:1px solid #D7E0EA;border-radius:14px;">'
        . '<a href="' . eh(my_link($b)) . '" style="display:inline-block;background:#FFFFFF;color:#0B2F5E;text-decoration:none;font-size:17px;font-weight:800;padding:13px 24px;border-radius:12px;border:2px solid #0B2F5E;">Foglalásom megnyitása &rarr;</a>'
        . '<div style="font-size:14px;line-height:1.5;color:#5B6B7C;margin-top:10px;">Egy helyen: a foglalás állapota, a fizetés, a vendégbejelentő lap és a felszerelési jegyzék.</div>'
        . '<div style="font-size:15px;margin-top:8px;"><a href="' . eh(inv_link($b['apt'])) . '" style="color:#0B2F5E;font-weight:700;">Mi van az apartmanban? &rsaquo;</a></div></td></tr></table>';
}

function fg_t($l, $k) {
    static $ix = null; if ($ix === null) { $ix = array_flip(FG_KEYS); }
    $i = $ix[$k];
    if (isset(FG_TR[$l][$i]) && FG_TR[$l][$i] !== '') { return FG_TR[$l][$i]; }
    return isset(FG_TR['en'][$i]) && FG_TR['en'][$i] !== '' ? FG_TR['en'][$i] : FG_TR['hu'][$i];
}
/* csoportos foglalásnál a csoport minden apartmanja egy oldalon */
function fg_bookings($db, $b) {
    if (empty($b['group'])) { return array($b); }
    $o = array(); foreach ($db['bookings'] as $x) { if (isset($x['group']) && $x['group'] === $b['group']) { $o[] = $x; } }
    return $o ? $o : array($b);
}
const FG_CSS = '.fgl{text-align:right;margin:-8px 0 4px;font-size:14px;color:#5B6B7C}[dir=rtl] .fgl{text-align:left}.fgl select{font:inherit;padding:6px 8px;border:1.5px solid #C9D4E0;border-radius:9px;background:#fff;color:#22313F;max-width:100%}'
    . '.fgc{border:2px solid #D7E0EA;border-radius:18px;padding:18px 16px 8px;margin:18px 0}.fgc h2{margin:12px 0 2px;font-size:23px;line-height:1.25;color:#0B2F5E}.fgc p{margin:8px 0}'
    . '.fgs{border-top:1px solid #E1E8F0;margin-top:16px;padding:14px 0 6px}.fgs h3{margin:0 0 6px;font-size:19px;color:#0B2F5E}.fgs h4{margin:14px 0 4px;font-size:15px;color:#0B2F5E}'
    /* a 4 lépés: keskeny képernyőn egymás alatt (hosszú szavak bármely nyelven elférnek), szélesebben egy sorban */
    . '.fgt{display:grid;gap:9px;margin:16px 0 8px;padding:0;list-style:none}.fgt li{display:flex;align-items:center;gap:11px;font-size:15.5px;line-height:1.3;color:#5B6B7C;font-weight:700}'
    . '.fgt i{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#E1E8F0;color:#5B6B7C;font-style:normal;font-size:16px;font-weight:800}'
    . '.fgt .d i{background:#1D7446;color:#fff}.fgt .d{color:#1D7446}.fgt .c i{background:#D4A13A;color:#2a1d00;box-shadow:0 0 0 4px rgba(212,161,58,.25)}.fgt .c{color:#0B2F5E}'
    . '@media(min-width:560px){.fgt{display:flex;gap:6px}.fgt li{flex:1;min-width:0;flex-direction:column;gap:6px;text-align:center;font-size:13.5px}}'
    /* adatsorok: ha a felirat és az érték nem fér egy sorba, az érték külön sorba kerül (nem törik ketté) */
    . '.fgb{background:#F7F9FC;border:1px solid #E1E8F0;border-radius:12px;padding:4px 14px;margin:10px 0}.fgb .row{flex-wrap:wrap}.fgb .row b{margin-inline-start:auto;overflow-wrap:break-word;max-width:100%}[dir=rtl] .row b{text-align:left}'
    . '.fgc .btn{margin:12px 0 6px}.fgq{white-space:pre-line;background:#FFF9EA;border:1px solid #E4BB63;border-radius:12px;padding:10px 14px;margin:6px 0}';

/* a fizetés adatai (összeg, határidő, gombok, átutalás); csoportnál egyszer, a közös összeggel és a csoport-azonosítóval (2026-12-18, 14. pont) */
function fg_pay($db, $xs, $l) {
    $s = $db['settings']; $T = function ($k) use ($l) { return eh(fg_t($l, $k)); }; $x = $xs[0];
    $row = function ($k, $v, $m = false) { return '<div class="row"><span>' . $k . '</span><b' . ($m ? ' class="m"' : '') . '><bdi>' . $v . '</bdi></b></div>'; };
    $ar = isset(VK_RTL[$l]) ? ' &larr;' : ' &rarr;';
    $dep = 0; $paid = 0; $due = 0; foreach ($xs as $y) { $dep += (int) $y['deposit']; $p = paid_amt($y); $paid += $p; $due += max(0, (int) $y['total'] - $p); }
    $ref = count($xs) > 1 && !empty($x['group']) ? $x['group'] : $x['ref'];
    $h = '<div class="fgs"><h3>' . $T('h_pay') . '</h3>';
    if ($due === 0) { return $h . '<p><span class="pill ok">' . $T('pay_full') . '</span></p></div>'; }
    if ($paid > 0) { $h .= '<p><span class="pill ok">' . $T('pay_dep_ok') . '</span></p><p>' . $T('r_due') . ': <b><bdi>' . eh(money($due)) . '</bdi></b></p>'; }
    else {
        if (!empty($x['instant'])) { $dl = unpaid_deadline($x); $dt = vk_date(date('Y-m-d', $dl), $l) . ' ' . date('H:i', $dl); }
        else { $at = 0; foreach ((array) $x['log'] as $lg) { if (isset($lg['s']) && $lg['s'] === 'approved') { $at = (int) $lg['t']; } } $dt = $at ? vk_date(date('Y-m-d', $at + max(1, (int) $s['pay_days']) * 86400), $l) : ''; }
        $h .= '<p>' . $T('r_deposit') . ': <b><bdi>' . eh(money($dep)) . '</bdi></b>' . ($dt ? ' · ' . eh(sprintf(fg_t($l, 'pay_deadline'), $dt)) : '') . '</p>';
    }
    if (barion_ready($s)) { $h .= '<a class="btn" href="' . eh(pay_link($x)) . '">' . $T('pay_btn') . $ar . '</a><p class="mt">' . $T('pay_btn_note') . '</p>'; }
    if ($paid === 0 && ($s['bank_account'] || $s['bank_iban'])) {
        $h .= '<h4>' . $T('pay_bank') . '</h4><div class="fgb">' . ($s['bank_holder'] ? $row($T('bank_holder'), eh($s['bank_holder'])) : '') . ($s['bank_name'] ? $row($T('bank_name'), eh($s['bank_name'])) : '')
            . ($s['bank_account'] ? $row($T('bank_acc'), eh($s['bank_account'])) : '') . ($s['bank_iban'] ? $row('IBAN', eh($s['bank_iban'])) . ($s['bank_swift'] ? $row('SWIFT/BIC', eh($s['bank_swift'])) : '') : '')
            . $row($T('bank_amount'), eh(money($dep)), true) . $row($T('bank_ref'), eh($ref)) . '</div>';
    }
    if (szep_list($s)) { $h .= '<p class="mt">' . $T('pay_szep') . '</p>'; }
    return $h . '</div>';
}
function fg_card($db, $x, $l, $grp = false) {
    $s = $db['settings']; $T = function ($k) use ($l) { return eh(fg_t($l, $k)); };
    $st = eff_status($s, $x); if (!in_array($st, array('pending', 'approved', 'paid', 'rejected', 'cancelled', 'expired', 'offer'), true)) { $st = 'pending'; }
    $ai = vk_apt_info($s, $x, $l); $paid = paid_amt($x); $due = max(0, (int) $x['total'] - $paid);
    $live = in_array($st, array('pending', 'approved', 'paid'), true); $ok = in_array($st, array('approved', 'paid'), true);
    $reg = !empty($x['adat']) || !empty($x['vendegem_kesz']); $guest = empty($x['rokon']);
    $cls = array('pending' => 'wt', 'offer' => 'wt', 'approved' => 'wt', 'paid' => 'ok', 'rejected' => 'no', 'cancelled' => 'no', 'expired' => 'no');
    $row = function ($k, $v, $m = false) { return '<div class="row"><span>' . $k . '</span><b' . ($m ? ' class="m"' : '') . '><bdi>' . $v . '</bdi></b></div>'; };
    $ar = isset(VK_RTL[$l]) ? ' &larr;' : ' &rarr;';   /* a gombok nyila az olvasás irányába mutat (arab, urdu: balra) */
    $h = '<div class="fgc"><span class="pill ' . $cls[$st] . '">' . $T('st_' . $st) . '</span><h2><bdi>' . eh($ai['title']) . '</bdi></h2>' . ($ai['sub'] ? '<div class="mt">' . eh($ai['sub']) . '</div>' : '') . '<p>' . $T('ex_' . $st) . '</p>';
    /* a 4 lépés: zöld pipa = kész, arany = most ez következik */
    if ($live) {
        $steps = array(array('s1', $ok), array('s2', $paid > 0 || $st === 'paid'), array('s3', $reg), array('s4', false));
        $cur = -1; foreach ($steps as $i => $q) { if (!$q[1]) { $cur = $i; break; } }
        $h .= '<ol class="fgt">'; foreach ($steps as $i => $q) { $h .= '<li class="' . ($q[1] ? 'd' : ($i === $cur ? 'c' : '')) . '"><i>' . ($q[1] ? '&#10003;' : ($i + 1)) . '</i>' . $T($q[0]) . '</li>'; } $h .= '</ol>';
    }
    $h .= '<div class="fgb">' . $row($T('ref'), eh($x['ref']))
        . $row($T('r_arr'), eh(vk_date($x['checkin'], $l)) . ' · ' . eh(sprintf(fg_t($l, 'from'), $s['checkin'])))
        . $row($T('r_dep'), eh(vk_date($x['checkout'], $l)) . ' · ' . eh(sprintf(fg_t($l, 'until'), $s['checkout'])))
        . $row($T('r_nights'), (int) nights($x['checkin'], $x['checkout']))
        . $row($T('r_adults'), (int) $x['adults']) . ((int) $x['children'] ? $row($T('r_children'), (int) $x['children']) : '')
        . $row($T('r_total'), eh(money($x['total'])), true)
        . ($live && !$grp && (int) $x['deposit'] > 0 && $paid === 0 ? $row($T('r_deposit'), eh(money($x['deposit'])), true) : '')
        . ($paid > 0 ? $row($T('r_paid'), eh(money($paid)), true) . $row($T('r_due'), eh(money($due)), true) : '') . '</div>';
    $rq = isset($x['special']) && $x['special'] !== '' ? (string) $x['special'] : (isset($x['note']) ? (string) $x['note'] : '');
    if ($rq !== '') { $h .= '<div class="fgs"><h3>' . $T('r_req') . '</h3><div class="fgq">' . eh($rq) . '</div></div>'; }
    /* fizetés */
    if ($live && $guest && !$grp) {
        if (!$ok) { $h .= '<div class="fgs"><h3>' . $T('h_pay') . '</h3><p class="mt">' . $T('pay_wait') . '</p></div>'; }
        else { $h .= fg_pay($db, array($x), $l); }
    }
    /* vendégbejelentő lap */
    if ($live && $guest && $x['checkout'] >= today()) {
        $reg_url = eh(vk_link($x) . '&lv=' . $l);
        $h .= '<div class="fgs"><h3>' . $T('h_reg') . '</h3>';
        if (!$ok) { $h .= '<p class="mt">' . $T('reg_later') . '</p>'; }
        elseif ($reg) { $h .= '<p><span class="pill ok">' . $T('reg_done') . '</span></p><a class="btn g" href="' . $reg_url . '">' . $T('reg_edit') . '</a>'; }
        else { $h .= '<p>' . $T('reg_todo') . '</p><a class="btn' . ($st === 'paid' || !barion_ready($s) ? '' : ' g') . '" href="' . $reg_url . '">' . $T('reg_btn') . $ar . '</a>'; }
        $h .= '</div>';
    }
    /* felszerelési jegyzék */
    if ($live) { $h .= '<div class="fgs"><h3>' . $T('h_inv') . '</h3><p>' . $T('inv_txt') . '</p><a class="btn g" href="' . eh(inv_link($x['apt'], $l)) . '" target="_blank" rel="noopener">' . $T('inv_btn') . $ar . '</a></div>'; }
    return $h . '</div>';
}

function fg_page($db, $b, $l) {
    $s = $db['settings']; $T = function ($k) use ($l) { return eh(fg_t($l, $k)); };
    $list = fg_bookings($db, $b);
    $langs = ''; foreach (VK_LANG_NAMES as $c => $nm) { $langs .= '<option value="' . $c . '"' . ($c === $l ? ' selected' : '') . '>' . eh($nm) . '</option>'; }
    $h = '<div class="fgl"><label>' . $T('lang') . ': <select onchange="var u=new URL(location.href);u.searchParams.set(\'l\',this.value);location.href=u.toString()">' . $langs . '</select></label></div>'
        . '<h1>' . $T('title') . '</h1><p>' . eh(sprintf(fg_t($l, 'hello'), $b['name'])) . ' ' . $T('lead') . '</p>';
    if (!empty($b['test'])) { $h .= '<div class="test">PRÓBAFOGLALÁS – a tulajdonos próbája; nem foglal le napot.</div>'; }
    $grp = count($list) > 1;
    if ($grp) {
        $h .= '<p><b>' . eh(sprintf(fg_t($l, 'group'), count($list))) . '</b></p>';
        /* csoport: egy közös fizetési rész (közös összeg, csoport-azonosító), ugyanaz, mint a visszaigazoló oldalon és a levélben */
        $fiz = array_values(array_filter($list, function ($y) use ($db) { return in_array(eff_status($db['settings'], $y), array('approved', 'paid'), true) && empty($y['rokon']); }));
        if ($fiz) { $h .= '<div class="fgc">' . fg_pay($db, $fiz, $l) . '</div>'; }
    }
    foreach ($list as $x) { $h .= fg_card($db, $x, $l, $grp); }
    $h .= '<div class="fgs"><h3>' . $T('h_contact') . '</h3><p>' . $T('contact') . ' <a href="tel:' . eh(preg_replace('/[^+0-9]/', '', $s['phone'])) . '" style="white-space:nowrap"><b><bdi>' . eh($s['phone']) . '</bdi></b></a>'
        . ($s['email'] ? ' · <a href="mailto:' . eh($s['email']) . '">' . eh($s['email']) . '</a>' : '') . '</p></div>';
    return pay_page_shell($s, fg_t($l, 'title'), $h, array('lang' => $l, 'rtl' => isset(VK_RTL[$l]), 'css' => FG_CSS, 'nopixel' => 1));
}
/* a végpont (index.php: case 'foglalasom') */
function fg_route($db) {
    $i = find_idx($db, isset($_GET['b']) ? (string) $_GET['b'] : ''); $l = vk_lang(isset($_GET['l']) ? $_GET['l'] : '');
    header('Referrer-Policy: no-referrer');
    if ($i < 0 || !hash_equals(guest_key($db['bookings'][$i]), isset($_GET['k']) ? (string) $_GET['k'] : '')) {
        if (!$l) { $l = vk_dev_lang(); } if (!$l) { $l = 'en'; }
        http_response_code(404);
        return pay_page_shell($db['settings'], fg_t($l, 'title'), '<h1>' . eh(fg_t($l, 'bad_link')) . '</h1>', array('lang' => $l, 'rtl' => isset(VK_RTL[$l]), 'nopixel' => 1));
    }
    $b = $db['bookings'][$i];
    if (!$l) { $l = vk_lang(isset($b['lang']) ? $b['lang'] : ''); } if (!$l) { $l = vk_dev_lang(); } if (!$l) { $l = 'en'; }
    return fg_page($db, $b, $l);
}
