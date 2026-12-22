<?php
/* Zephyr Apartmanház – a vendégnek menő levelek megjelenése és a levélbe épített vendégtájékoztató.
 *
 * 2026-12-20 (Balázs): „nagyon jól kezelhető, átlátható” levél kell, prémium látványelemekkel, benne a személyre és
 * lakásra szabott vendégtájékoztató. A felépítés a levelek használhatósági kutatásaira épül:
 *   1. legelöl az, ami a vendéget a legjobban érdekli: mi történt, és mi a teendő – EGYETLEN fő gombbal;
 *   2. a 4 lépéses haladásjelző megmutatja, hol tart (az első lépés már kész);
 *   3. a fizetés adatai magában a levélben is ott vannak (ne kelljen kattintani érte);
 *   4. a foglalás adatai („hajójegy”) a lefoglalt apartman fotójával;
 *   5. érkezési kalauz: a vendégtájékoztató rövid, képes pontokban, az apartman nevével, számával, emeletével;
 *   6. elérhetőség – nagy, megérinthető telefonszámmal.
 * Egy hasáb, nagy betűk (Balázs: telefonon jól olvasható legyen), legalább 48 px magas gombok.
 *
 * A képek a levélhez CSATOLVA mennek (cid:név@zephyr) – így akkor is megjelennek, ha a levelező a távoli képeket
 * letiltja; minden fontos adat élő szöveg, kép nélkül is teljes a levél. A képek helye: level-kepek/
 * (fejléc és ikonok: ChatGPT; az apartmanok és a napozóstég fotója: saját felvétel). */

const LV_DIR = __DIR__ . '/level-kepek';
const LV_FF = 'font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;';

function lv_file($n) {
    $n = preg_replace('/[^a-z0-9-]/', '', (string) $n);
    foreach (array('png' => 'image/png', 'jpg' => 'image/jpeg') as $e => $m) { if (is_file(LV_DIR . '/' . $n . '.' . $e)) { return array($n, $m, LV_DIR . '/' . $n . '.' . $e, $e); } }
    return null;
}
/* kép a levélbe; ha a fájl hiányzik, semmit nem ír ki (a levél kép nélkül is ép marad) */
function lv_img($n, $w, $h, $alt = '', $css = '') {
    if (!lv_file($n)) { return ''; }
    return '<img src="cid:' . $n . '@zephyr" width="' . (int) $w . '"' . ($h ? ' height="' . (int) $h . '"' : '') . ' alt="' . eh($alt) . '" style="display:block;border:0;outline:none;text-decoration:none;' . ($h ? '' : 'height:auto;') . $css . '">';
}
/* a HTML-ben hivatkozott képek listája a csatoláshoz: [név, típus, fájl, kiterjesztés] */
function lv_parts($html) {
    $o = array();
    if (preg_match_all('/cid:([a-z0-9-]+)@zephyr/', (string) $html, $m)) { foreach (array_unique($m[1]) as $n) { $f = lv_file($n); if ($f) { $o[] = $f; } } }
    return $o;
}

/* ---- segédek: apartman megnevezése, dátumok ---- */
function lv_nos($no) { $sx = array(1 => '1-es', 2 => '2-es', 3 => '3-as', 4 => '4-es', 5 => '5-ös', 6 => '6-os', 7 => '7-es', 8 => '8-as', 9 => '9-es'); return isset($sx[$no]) ? $sx[$no] : $no . '.'; }
function lv_apt($s, $b) {
    $aps = apartments($s); $a = isset($aps[$b['apt']]) ? $aps[$b['apt']] : array('name' => $b['apt']);
    $no = (int) (isset($a['no']) ? $a['no'] : 0); $cap = (int) (isset($a['cap']) ? $a['cap'] : 0);
    $fl = isset(VK_FLOOR[$b['apt']]) ? (VK_FLOOR[$b['apt']] ? 'emeleti' : 'földszinti') : '';
    return array('name' => $a['name'], 'no' => $no, 'floor' => $fl, 'cap' => $cap,
        'title' => $a['name'] . ($no ? ' – ' . lv_nos($no) . ' apartman' : ' apartman'),                                    /* Korvett – 1-es apartman */
        'long' => $a['name'] . ' – ' . ($no ? lv_nos($no) . ' számú' . ($fl ? ', ' : ' ') : '') . ($fl ? $fl . ' ' : '') . 'apartman',   /* Korvett – 1-es számú, földszinti apartman */
        'sub' => implode(' · ', array_filter(array($fl, $cap ? $cap . ' fős' : ''))));
}
function lv_mon($i) { $m = array('január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'); return $m[$i - 1]; }
function lv_mon_short($i) { $m = array('jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'); return $m[$i - 1]; }
/* 2027. július 19–22. | 2027. július 30. – augusztus 2. | 2027. december 30. – 2028. január 2. */
function lv_range($a, $b) {
    if (!valid_date($a) || !valid_date($b)) { return $a . ' – ' . $b; }
    list($y1, $m1, $d1) = array_map('intval', explode('-', $a)); list($y2, $m2, $d2) = array_map('intval', explode('-', $b));
    if ($y1 === $y2 && $m1 === $m2) { return $y1 . '. ' . lv_mon($m1) . ' ' . $d1 . '–' . $d2 . '.'; }
    if ($y1 === $y2) { return $y1 . '. ' . lv_mon($m1) . ' ' . $d1 . '. – ' . lv_mon($m2) . ' ' . $d2 . '.'; }
    return hu_date($a) . ' – ' . hu_date($b);
}
function lv_day_short($ymd) { if (!valid_date($ymd)) { return $ymd; } list($y, $m, $d) = array_map('intval', explode('-', $ymd)); return lv_mon_short($m) . ' ' . $d . '.'; }
function lv_md($ymd) { if (!valid_date($ymd)) { return $ymd; } list(, $m, $d) = array_map('intval', explode('-', $ymd)); return lv_mon($m) . ' ' . $d . '.'; }
function lv_guests($b) { return (int) $b['adults'] . ' felnőtt' . ((int) $b['children'] ? ', ' . (int) $b['children'] . ' gyermek' : ''); }

/* ---- gombok ---- */
function lv_btn($href, $label, $kind = 'gold') {
    $c = array('gold' => array('#E4BB63', '#0B2F5E', 'border-bottom:4px solid #B8862B;'), 'navy' => array('#0B2F5E', '#FFFFFF', 'border-bottom:4px solid #D4A13A;'), 'line' => array('#FFFFFF', '#0B2F5E', 'border:2px solid #0B2F5E;'));
    $k = $c[$kind];
    return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;"><tr><td align="center" bgcolor="' . $k[0] . '" style="background:' . $k[0] . ';border-radius:12px;' . $k[2] . '">'
        . '<a class="btn" href="' . eh($href) . '" style="display:block;padding:15px 26px;' . LV_FF . 'font-size:18px;line-height:22px;font-weight:800;color:' . $k[1] . ';text-decoration:none;">' . $label . '&nbsp;&rarr;</a></td></tr></table>';
}

/* ---- a 4 lépés: kész (zöld pipa) – most (arany) – hátravan (szürke); a lépéseket vonal köti össze ---- */
function lv_tracker($steps, $cur) {
    $n = count($steps); $h = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>';
    foreach ($steps as $i => $x) {
        $done = $i < $cur; $now = $i === $cur;
        $bg = $done ? '#1D7446' : ($now ? '#D4A13A' : '#E3E8EF'); $fg = $done ? '#FFFFFF' : ($now ? '#2A1D00' : '#5B6B7C');
        $ln = function ($on, $vis) { return '<td style="font-size:0;line-height:0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td height="3" bgcolor="' . ($vis ? ($on ? '#1D7446' : '#E3E8EF') : '#FFFFFF') . '" style="height:3px;font-size:0;line-height:0;">&nbsp;</td></tr></table></td>'; };
        $h .= '<td width="' . floor(100 / $n) . '%" align="center" valign="top">'
            . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>' . $ln($i <= $cur, $i > 0)
            . '<td width="40" align="center"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="36" height="36" align="center" valign="middle" bgcolor="' . $bg . '" style="width:36px;height:36px;border-radius:20px;background:' . $bg . ';' . ($now ? 'border:2px solid #B8862B;' : 'border:2px solid ' . $bg . ';') . LV_FF . 'font-size:17px;line-height:36px;font-weight:800;color:' . $fg . ';">' . ($done ? '&#10003;' : ($i + 1)) . '</td></tr></table></td>'
            . $ln($i < $cur, $i < $n - 1) . '</tr></table>'
            . '<div style="' . LV_FF . 'font-size:13px;line-height:17px;font-weight:700;color:' . ($done ? '#1D7446' : ($now ? '#0B2F5E' : '#5B6B7C')) . ';padding:7px 2px 0;">' . $x[0] . '</div>'
            . (!empty($x[1]) ? '<div style="' . LV_FF . 'font-size:12px;line-height:16px;color:#5B6B7C;padding:1px 2px 0;">' . $x[1] . '</div>' : '') . '</td>';
    }
    return $h . '</tr></table>';
}

/* ---- ÉRKEZÉSI KALAUZ: Balázs vendégtájékoztatója (2026-12-17) rövid pontokban, az apartman(ok) adataival kitöltve.
   Minden pont: [ikon, cím, HTML-szöveg, sima szöveg, kiemelt-e, ráadás HTML]. Új pont ide vehető fel. ---- */
function lv_guide($s, $bs) {
    $b = $bs[0]; $grp = count($bs) > 1; $ci = $s['checkin']; $co = $s['checkout'];
    $names = array(); foreach ($bs as $x) { $a = lv_apt($s, $x); $names[] = $a['long']; }
    $list = count($names) > 1 ? implode(', ', array_slice($names, 0, -1)) . ' és ' . end($names) : $names[0];
    $listb = '<b style="color:#0B2F5E;">' . (count($names) > 1 ? implode('</b>, <b style="color:#0B2F5E;">', array_map('eh', array_slice($names, 0, -1))) . '</b> és <b style="color:#0B2F5E;">' . eh(end($names)) : eh($names[0])) . '</b>';
    $inv = ''; $invt = '';
    foreach ($bs as $x) { $a = lv_apt($s, $x); $inv .= ($inv ? ' &nbsp;·&nbsp; ' : '') . '<a href="' . eh(inv_link($x['apt'])) . '" style="color:#0B2F5E;font-weight:800;">' . eh($grp ? $a['name'] . ' jegyzéke' : 'Felszerelési jegyzék megnyitása') . ' &rsaquo;</a>'; $invt .= ($grp ? $a['name'] . ': ' : '') . inv_link($x['apt']) . "\n"; }
    $lap = $grp ? my_link($b) : vk_link($b);
    $g = array();
    $g[] = array('parkolo', 'Parkolás',
        'Az épület előtt <b>két kavicsos parkolóhely</b> van. A kaput elhúzva – mindig nyitva van, csak behúzva tartjuk – a hátsó udvar felé <b>további négy parkolóhelyet</b> talál.',
        'Az épület előtt két kavicsos parkolóhely van. A kaput elhúzva – mindig nyitva van, csak behúzva tartjuk – a hátsó udvar felé további négy parkolóhelyet talál.', 0, '');
    $g[] = array('kulcs', $grp ? 'Az Önök apartmanjai' : 'Az Ön apartmanja',
        $listb . '.<br>Érkezéskor (' . eh(hu_date($b['checkin'])) . ' ' . eh($ci) . '-tól) <b>nyitva várja' . ($grp ? ' Önöket' : '') . '</b> – a kulcsot bent, <b>a fogason</b> találja.',
        $list . ".\nÉrkezéskor (" . hu_date($b['checkin']) . ' ' . $ci . '-tól) nyitva várja' . ($grp ? ' Önöket' : '') . ' – a kulcsot bent, a fogason találja.', 1, '');
    $g[] = array('lap', 'Vendégbejelentő lap – kötelező',
        'A magyar jogszabályok szerint <b>minden megszálló vendég adatait rögzítenünk kell</b>. A leggyorsabb, ha még érkezés előtt, online kitölti – a foglaláskor megadott adatai már szerepelnek rajta, csak a hiányzókat kell megadnia.',
        "A magyar jogszabályok szerint minden megszálló vendég adatait rögzítenünk kell. A leggyorsabb, ha még érkezés előtt, online kitölti – a foglaláskor megadott adatai már szerepelnek rajta:\n" . $lap . "\nHa online nem töltötte ki, az apartman asztalán papíron is megtalálja.", 0,
        '<div style="padding:12px 0 4px;">' . lv_btn($lap, $grp ? 'Vendégbejelentő lapok' : 'Vendégbejelentő lap kitöltése', 'navy') . '</div>'
        . '<div style="' . LV_FF . 'font-size:15px;line-height:22px;color:#5B6B7C;padding-top:8px;">Ha online nem töltötte ki, az apartman asztalán papíron is megtalálja.</div>');
    $g[] = array('klima', 'Klíma',
        'A környezet védelme és a takarékosság érdekében kérjük, a klímát <b>csak akkor használja, amikor az apartmanban tartózkodik</b>, csukott ablakok mellett. Ha elmegy, kérjük, kapcsolja ki.',
        'A környezet védelme és a takarékosság érdekében kérjük, a klímát csak akkor használja, amikor az apartmanban tartózkodik, csukott ablakok mellett. Ha elmegy, kérjük, kapcsolja ki.', 0, '');
    $g[] = array('steg', 'Privát napozóstég – csak vendégeinknek',
        'Az épületből az utcára kilépve <b>jobbra</b> egy csendes kis strandot talál. A strand végén sétáljon végig a stégen, majd a vízben továbbhaladva, <b>a nádas fölött bal kézre</b> látja a nagy napozóstéget. Az ülőrésze felhajtható: napernyők és további kényelmi eszközök vannak benne.',
        "Az épületből az utcára kilépve jobbra egy csendes kis strandot talál. A strand végén sétáljon végig a stégen, majd a vízben továbbhaladva, a nádas fölött bal kézre látja a nagy napozóstéget. Az ülőrésze felhajtható: napernyők és további kényelmi eszközök vannak benne.\nA stég kulcsa: az épület közepén lévő lépcsőház földszintjén, a horgony alakú kulcstartón. Használat után kérjük, mindig tegye vissza.", 0,
        '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:12px;"><tr><td bgcolor="#FBF7EE" style="background:#FBF7EE;border:1px solid #E8DFCB;border-radius:12px;padding:10px 12px;">'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td width="58" valign="top" style="width:58px;">' . lv_img('ikon-kulcstarto', 52, 52, '') . '</td>'
        . '<td valign="top" style="' . LV_FF . 'font-size:16px;line-height:24px;color:#1B2A3A;"><b style="color:#0B2F5E;">A stég kulcsa:</b> az épület közepén lévő lépcsőház földszintjén, a <b>horgony alakú kulcstartón</b>. Használat után kérjük, mindig tegye vissza.</td></tr></table></td></tr></table>'
        . (lv_file('steg-foto') ? '<div style="padding-top:12px;">' . lv_img('steg-foto', 464, 0, 'A Zephyr Apartmanház privát napozóstége a Balatonban', 'width:100%;max-width:464px;border-radius:12px;') . '</div>'
            . '<div style="' . LV_FF . 'font-size:14px;line-height:20px;color:#5B6B7C;padding-top:6px;">Ezt keresse: a privát napozóstég a vízben áll.</div>' : ''));
    $g[] = array('ikon-kerekpar', 'Kerékpárok és SUP-ok',
        'Az udvar hátsó részében találja őket – vendégeink <b>ingyen használhatják</b>. Használat után kérjük, tegye vissza a helyükre.',
        'Az udvar hátsó részében találja őket – vendégeink ingyen használhatják. Használat után kérjük, tegye vissza a helyükre.', 0, '');
    $g[] = array('grill', 'Kerti grillező',
        'A hátsó udvarban várja. A grill-szervizkocsiban megtalálja a grillezéshez szükséges eszközöket – ezek is <b>ingyen használhatók</b>. Faszenet kérésre adunk; kérjük, utólag pótolja. Használat után kérjük, tisztítsa meg a grillezőt és az eszközöket.',
        'A hátsó udvarban várja. A grill-szervizkocsiban megtalálja a grillezéshez szükséges eszközöket – ezek is ingyen használhatók. Faszenet kérésre adunk; kérjük, utólag pótolja. Használat után kérjük, tisztítsa meg a grillezőt és az eszközöket.', 0, '');
    $g[] = array('strand', 'Strandok a közelben',
        '<b>Jobbra:</b> csendes kis strand – innen érhető el a napozóstég.<br><b>Balra, néhány lépésre:</b> strand étteremmel és játszótérrel.<br><b>Zamárdi Nagystrand:</b> balra indulva kb. 5 perc kerékpárral.',
        "Jobbra: csendes kis strand – innen érhető el a napozóstég.\nBalra, néhány lépésre: strand étteremmel és játszótérrel.\nZamárdi Nagystrand: balra indulva kb. 5 perc kerékpárral.", 0, '');
    $g[] = array('ora10', 'Távozás ' . $co . '-ig',
        'A távozás napján (' . eh(hu_date($b['checkout'])) . ', ' . eh(hu_day($b['checkout'])) . ') kérjük, <b>' . eh($co) . '-ig</b> hagyja el az apartmant. A kulcsot kérjük, <b>tegye vissza a fogasra</b>.',
        'A távozás napján (' . hu_date($b['checkout']) . ', ' . hu_day($b['checkout']) . ') kérjük, ' . $co . '-ig hagyja el az apartmant. A kulcsot kérjük, tegye vissza a fogasra.', 0, '');
    $g[] = array('lada', 'Mi van az apartmanban?',
        'Nézze meg előre, mi várja az apartmanban, és mi áll a rendelkezésére:<br>' . $inv,
        "Az apartman felszerelési jegyzéke:\n" . trim($invt), 0, '');
    /* nyilvános tesztlink: idegenek nem kapják meg, hol vannak a kulcsok (sem a képes, sem a szöveges levélben) */
    if (!empty($GLOBALS['ZB_TESZT_LEVEL'])) {
        $hid = 'A valódi levélben itt olvasható, hol találja a kulcsot és hogyan jut be.';
        foreach ($g as $k => $x) {
            if ($x[0] === 'kulcs') { $g[$k][2] = $listb . '.<br><i>' . $hid . '</i>'; $g[$k][3] = $list . ".\n" . $hid; }
            if ($x[0] === 'steg') { $g[$k][3] = preg_replace('/A stég kulcsa:.*/su', 'A stég kulcsa: ' . $hid, $x[3]); $g[$k][5] = preg_replace('/az épület közepén lévő.*?tegye vissza\./su', '<i>a valódi levélben itt olvasható, hol találja.</i>', $x[5]); }
            if ($x[0] === 'ora10') { $g[$k][2] = str_replace('<b>tegye vissza a fogasra</b>', 'tegye vissza a helyére', $x[2]); $g[$k][3] = str_replace('a fogasra', 'a helyére', $x[3]); }
        }
    }
    foreach ($g as $k => $x) { $g[$k][0] = strpos($x[0], 'ikon-') === 0 ? $x[0] : 'ikon-' . $x[0]; }
    return $g;
}
function lv_guide_text($s, $bs) {
    $t = "ÉRKEZÉSI KALAUZ – minden, amit az érkezéshez tudnia kell\n" . str_repeat('=', 40) . "\n";
    foreach (lv_guide($s, $bs) as $x) { $t .= "\n" . mb_strtoupper($x[1]) . "\n" . $x[3] . "\n"; }
    return $t . "\nHa további kérdése van, írjon – igyekszünk mihamarabb válaszolni. Kellemes pihenést!\n";
}
function lv_guide_html($s, $bs) {
    $h = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">'
        . '<tr><td align="center" style="padding:6px 0 4px;">' . lv_img('ikon-iranytu', 64, 64, '', 'margin:0 auto;') . '</td></tr>'
        . '<tr><td align="center" style="' . LV_FF . 'font-size:26px;line-height:32px;font-weight:800;color:#0B2F5E;padding:6px 0 4px;">Érkezési kalauz</td></tr>'
        . '<tr><td align="center" style="' . LV_FF . 'font-size:16px;line-height:24px;color:#5B6B7C;padding:0 6px 14px;">Minden, amit az érkezéshez tudnia kell – érdemes megőrizni.</td></tr></table>';
    foreach (lv_guide($s, $bs) as $x) {
        $hl = !empty($x[4]);
        $h .= '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:10px;"><tr><td bgcolor="' . ($hl ? '#FFF8E6' : '#FFFFFF') . '" style="background:' . ($hl ? '#FFF8E6' : '#FFFFFF') . ';border:' . ($hl ? '2px solid #D4A13A' : '1px solid #DCE4EE') . ';border-radius:14px;padding:14px 14px 14px 12px;">'
            . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>'
            . '<td width="64" valign="top" style="width:64px;padding-right:10px;">' . lv_img($x[0], 56, 56, '') . '</td>'
            . '<td valign="top"><div style="' . LV_FF . 'font-size:19px;line-height:25px;font-weight:800;color:#0B2F5E;padding:2px 0 4px;">' . eh($x[1]) . '</div>'
            . '<div style="' . LV_FF . 'font-size:16px;line-height:25px;color:#1B2A3A;">' . $x[2] . '</div>' . $x[5] . '</td></tr></table></td></tr></table>';
    }
    return $h;
}

/* ---- a fizetés része: fő gomb + az átutalás adatai + SZÉP-kártya ----
   $p: deposit, total, ref, deadline (szöveg), card (van-e online kártyás fizetés), auto (határidő után magától törlődik-e) */
function lv_pay_html($s, $b, $p) {
    $card = !empty($p['card']);
    $h = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td bgcolor="#0B2F5E" align="center" style="background:#0B2F5E;border-radius:16px;border-bottom:5px solid #D4A13A;padding:22px 18px 22px;">'
        . '<div style="' . LV_FF . 'font-size:13px;line-height:18px;font-weight:800;letter-spacing:2px;color:#E4BB63;">KÖVETKEZŐ LÉPÉS</div>'
        . '<div style="' . LV_FF . 'font-size:22px;line-height:28px;font-weight:800;color:#FFFFFF;padding-top:2px;">Az előleg befizetése</div>'
        . '<div class="amt" style="' . LV_FF . 'font-size:40px;line-height:48px;font-weight:800;color:#FFFFFF;padding:10px 0 2px;white-space:nowrap;">' . eh(money($p['deposit'])) . '</div>'
        . ($p['deadline'] !== '' ? '<div style="' . LV_FF . 'font-size:16px;line-height:24px;color:#DDE8F2;padding-bottom:16px;">Fizetési határidő: <b style="color:#FFFFFF;">' . eh($p['deadline']) . '</b></div>' : '<div style="padding-bottom:14px;"></div>')
        . lv_btn($card ? pay_link($b) : my_link($b), $card ? 'Fizetek bankkártyával' : 'Foglalásom és a fizetés', 'gold')
        . '<div style="' . LV_FF . 'font-size:14px;line-height:21px;color:#C9D6E4;padding-top:12px;">'
        . ($card ? 'Bankkártya, Apple Pay vagy Google Pay – az előleget (' . eh(money($p['deposit'])) . ') vagy a teljes összeget (' . eh(money($p['total'])) . ') is kifizetheti. Biztonságos fizetés a Barion oldalán.'
                . (!empty($p['card_min']) ? ' Ha a kártyás fizetést elkezdi, ' . (int) $p['card_min'] . ' percen belül fejezze be, különben a foglalás törlődik.' : '')
            : 'A gomb a weboldalon nyitja meg a foglalását: ott látja az állapotát és a fizetés módjait. Az előleg helyett a teljes összeget (' . eh(money($p['total'])) . ') is befizetheti.') . '</div>'
        . '</td></tr></table>';
    $row = function ($k, $v, $big = false) { return '<tr><td valign="top" style="' . LV_FF . 'font-size:14px;line-height:20px;color:#5B6B7C;padding:8px 8px 8px 0;border-top:1px solid #E6ECF3;">' . $k . '</td><td class="v" align="right" valign="top" style="' . LV_FF . 'font-size:' . ($big ? '18' : '16') . 'px;line-height:22px;font-weight:800;color:#0B2F5E;padding:8px 0;border-top:1px solid #E6ECF3;">' . $v . '</td></tr>'; };
    $box = function ($ic, $title, $inner) { return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:12px;"><tr><td bgcolor="#F7F9FC" style="background:#F7F9FC;border:1px solid #DCE4EE;border-radius:14px;padding:14px 16px 10px;">'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td width="56" valign="middle" style="width:56px;padding-right:10px;">' . lv_img($ic, 48, 48, '') . '</td><td valign="middle" style="' . LV_FF . 'font-size:19px;line-height:25px;font-weight:800;color:#0B2F5E;">' . $title . '</td></tr></table>' . $inner . '</td></tr></table>'; };
    if ($s['bank_holder'] || $s['bank_account']) {
        $h .= $box('ikon-utalas', $card ? 'Vagy fizessen átutalással' : 'Fizetés átutalással',
            '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:10px;">'
            . ($s['bank_holder'] ? $row('Kedvezményezett', eh($s['bank_holder'])) : '') . ($s['bank_name'] ? $row('Bank', eh($s['bank_name'])) : '')
            . ($s['bank_account'] ? $row('Számlaszám', '<span style="white-space:nowrap;">' . str_replace('-', '-</span><wbr><span style="white-space:nowrap;">', eh($s['bank_account'])) . '</span>', true) : '')
            . $row('Összeg', '<span style="white-space:nowrap;">' . eh(money($p['deposit'])) . '</span>', true) . $row('Közlemény', '<span style="background:#FFF1C9;border-radius:6px;padding:2px 8px;white-space:nowrap;">' . eh($p['ref']) . '</span>', true)
            . '</table>');
    }
    if ($s['bank_iban']) {
        $h .= $box('ikon-utalas', 'Külföldről – International transfer',
            '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:10px;">' . $row('IBAN', eh($s['bank_iban']), true) . ($s['bank_swift'] ? $row('SWIFT/BIC', eh($s['bank_swift'])) : '') . $row('Reference', eh($p['ref']), true) . '</table>');
    }
    $sz = szep_list($s);
    if ($sz) {
        $t = '<div style="' . LV_FF . 'font-size:16px;line-height:24px;color:#1B2A3A;padding-top:8px;">Az előleget a kártyakibocsátó online felületén SZÉP-kártyáról is elutalhatja – vagy érkezéskor, a helyszínen fizet vele.</div><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:8px;">';
        foreach ($sz as $x) { $t .= $row(eh(str_replace(' Széchenyi Pihenőkártya', '', $x[0])) . '<br><span style="font-size:13px;">' . eh($x[1]) . '</span>', '<span style="white-space:nowrap;">' . eh($x[2]) . '</span>'); }
        $h .= $box('ikon-szep', 'SZÉP-kártyával is fizethet', $t . '</table>');
    }
    $h .= '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:12px;"><tr><td width="44" valign="top" style="width:44px;padding-right:8px;">' . lv_img('ikon-harang', 36, 36, '') . '</td>'
        . '<td valign="top" style="' . LV_FF . 'font-size:15px;line-height:23px;color:#1B2A3A;">'
        . (!empty($p['auto']) ? '<b>Fontos:</b> ha az előleg a határidőig nem érkezik meg, a foglalás automatikusan törlődik, és a napok felszabadulnak.<br>' : '')
        . 'A befizetés után visszaigazoló levelet küldünk. A fennmaradó összeget érkezéskor kell rendezni' . ($sz ? ' – SZÉP-kártyával is fizethet' : '') . '.</td></tr></table>';
    return $h;
}

/* ---- „hajójegy”: a foglalás adatai, a lefoglalt apartman fotójával; csoportnál minden apartman egy jegyen ---- */
function lv_ticket_html($s, $bs, $o) {
    $b = $bs[0]; $grp = count($bs) > 1; $a = lv_apt($s, $b); $nn = nights($b['checkin'], $b['checkout']);
    $tot = 0; $dep = 0; foreach ($bs as $x) { $tot += (int) $x['total']; $dep += (int) $x['deposit']; }
    $ref = $grp && !empty($b['group']) ? $b['group'] : $b['ref'];
    $row = function ($k, $v, $strong = false) { return '<tr><td valign="top" style="' . LV_FF . 'font-size:15px;line-height:22px;color:#5B6B7C;padding:8px 8px 8px 0;border-top:1px solid #EFE7D6;">' . $k . '</td><td align="right" valign="top" style="' . LV_FF . 'font-size:' . ($strong ? '18' : '16') . 'px;line-height:22px;font-weight:' . ($strong ? '800' : '700') . ';color:#0B2F5E;padding:8px 0;border-top:1px solid #EFE7D6;">' . $v . '</td></tr>'; };
    $off = in_array($o['state'], array('no', 'del'), true);
    $photo = !$off && !$grp && lv_file('apt-' . $b['apt']) ? '<tr><td style="font-size:0;line-height:0;">' . lv_img('apt-' . $b['apt'], 548, 0, $a['name'] . ' apartman – Zephyr Apartmanház', 'width:100%;max-width:548px;border-radius:14px 14px 0 0;') . '</td></tr>' : '';
    $h = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td bgcolor="#FBF7EE" style="background:#FBF7EE;border:2px solid #D4A13A;border-radius:16px;">'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">' . $photo
        . '<tr><td style="padding:16px 18px 12px;border-bottom:2px dashed #D9C9A0;">'
        . '<div style="' . LV_FF . 'font-size:12px;line-height:18px;font-weight:800;letter-spacing:2px;color:#8A5D0C;">' . ($off ? 'FOGLALÁS' : 'HAJÓJEGY') . ' &nbsp;·&nbsp; <span style="white-space:nowrap;">' . eh($ref) . '</span></div>';
    if ($grp) {
        $h .= '<div style="' . LV_FF . 'font-size:22px;line-height:28px;font-weight:800;color:#0B2F5E;padding-top:2px;">' . count($bs) . ' apartman</div>';
        foreach ($bs as $x) { $ax = lv_apt($s, $x); $h .= '<div style="' . LV_FF . 'font-size:16px;line-height:24px;color:#1B2A3A;padding-top:4px;"><b style="color:#0B2F5E;">' . eh($ax['title']) . '</b>' . ($ax['floor'] ? ' · ' . eh($ax['floor']) : '') . ' · ' . eh(lv_guests($x)) . ' · <span style="white-space:nowrap;">' . eh(money($x['total'])) . '</span></div>'; }
    } else {
        $h .= '<div style="' . LV_FF . 'font-size:24px;line-height:30px;font-weight:800;color:#0B2F5E;padding-top:2px;">' . eh($a['title']) . '</div>'
            . ($a['sub'] ? '<div style="' . LV_FF . 'font-size:15px;line-height:22px;color:#5B6B7C;">' . eh($a['sub']) . '</div>' : '');
    }
    $h .= '</td></tr><tr><td style="padding:14px 18px 10px;">'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>'
        . '<td width="50%" valign="top" style="padding-right:6px;"><div style="' . LV_FF . 'font-size:12px;line-height:18px;font-weight:800;letter-spacing:2px;color:#5B6B7C;">ÉRKEZÉS</div><div style="' . LV_FF . 'font-size:18px;line-height:24px;font-weight:800;color:#0B2F5E;white-space:nowrap;">' . eh(lv_md($b['checkin'])) . '</div><div style="' . LV_FF . 'font-size:15px;line-height:22px;color:#5B6B7C;">' . eh(substr($b['checkin'], 0, 4)) . '., ' . eh(hu_day($b['checkin'])) . '<br><b style="color:#0B2F5E;">' . eh($s['checkin']) . '-tól</b></div></td>'
        . '<td width="50%" valign="top" align="right" style="padding-left:6px;"><div style="' . LV_FF . 'font-size:12px;line-height:18px;font-weight:800;letter-spacing:2px;color:#5B6B7C;">TÁVOZÁS</div><div style="' . LV_FF . 'font-size:18px;line-height:24px;font-weight:800;color:#0B2F5E;white-space:nowrap;">' . eh(lv_md($b['checkout'])) . '</div><div style="' . LV_FF . 'font-size:15px;line-height:22px;color:#5B6B7C;">' . eh(substr($b['checkout'], 0, 4)) . '., ' . eh(hu_day($b['checkout'])) . '<br><b style="color:#0B2F5E;">' . eh($s['checkout']) . '-ig</b></div></td>'
        . '</tr></table>'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:12px;">'
        . $row('Éjszakák', $nn . '&nbsp;éj') . ($grp ? '' : $row('Vendégek', eh(lv_guests($b))))
        . ($off ? '' : $row('Végösszeg<br><span style="font-size:13px;">idegenforgalmi adóval</span>', eh(money($tot)), true) . $row('Előleg', eh(money($dep)))
        . $row('Érkezéskor fizetendő', eh(money(isset($o['due']) ? $o['due'] : max(0, $tot - $dep))), isset($o['due'])))
        . '</table></td></tr></table></td></tr></table>';
    return $h;
}

/* ---- A LEVÉL ----
   $o: state (wait | pay | rec | ok | no | del), title, pre (előnézeti sor), lead (HTML), pay (lásd lv_pay_html), due, guide (1 = kalauz is) */
function lv_html($s, $bs, $o) {
    $b = $bs[0]; $grp = count($bs) > 1; $st = $o['state']; $a = lv_apt($s, $b);
    $ic = array('wait' => 'ikon-boritek', 'pay' => 'ikon-pecset', 'rec' => 'ikon-pecset', 'ok' => 'ikon-pecset', 'no' => 'ikon-boritek', 'del' => 'ikon-boritek');
    $arr = array('Érkezés', lv_day_short($b['checkin']));
    $tr = array(
        'wait' => array(array(array('Kérés', ''), array('Jóváhagyás', ''), array('Előleg', ''), $arr), 1),
        'pay' => array(array(array('Kérés', ''), array('Jóváhagyás', ''), array('Előleg', ''), $arr), 2),
        'rec' => array(array(array('Foglalás', ''), array('Előleg', ''), array('Bejelentő&shy;lap', ''), $arr), 1),
        'ok' => array(array(array('Foglalás', ''), array('Előleg', ''), array('Bejelentő&shy;lap', ''), $arr), 2));
    $sec = function ($inner, $pad) { return '<tr><td class="px" style="padding:' . $pad . ';">' . $inner . '</td></tr>'; };
    $div = '<tr><td class="px" style="padding:22px 24px 18px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>'
        . '<td style="font-size:0;line-height:0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td height="2" bgcolor="#E8DFCB" style="height:2px;font-size:0;line-height:0;">&nbsp;</td></tr></table></td>'
        . '<td width="64" align="center" style="width:64px;padding:0 10px;">' . lv_img('ikon-medal', 44, 44, '', 'margin:0 auto;') . '</td>'
        . '<td style="font-size:0;line-height:0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td height="2" bgcolor="#E8DFCB" style="height:2px;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr></table></td></tr>';
    $tel = preg_replace('/[^+0-9]/', '', $s['phone']);

    $h = '<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">'
        . '<title>' . eh($o['title']) . '</title><style>body{margin:0;padding:0}img{-ms-interpolation-mode:bicubic}a{color:#0B2F5E}@media only screen and (max-width:480px){.out{padding:0!important}.box{border-radius:0!important}.px{padding-left:16px!important;padding-right:16px!important}.h1{font-size:25px!important;line-height:31px!important}.amt{font-size:36px!important}.btn{padding-left:14px!important;padding-right:14px!important}}@media only screen and (max-width:374px){.px{padding-left:8px!important;padding-right:8px!important}.v{font-size:14px!important}}</style></head>'
        . '<body style="margin:0;padding:0;background:#EFEAE0;">'
        . '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;height:0;width:0;">' . eh($o['pre']) . str_repeat('&nbsp;&zwnj;', 60) . '</div>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#EFEAE0" style="background:#EFEAE0;"><tr><td class="out" align="center" style="padding:20px 10px;">'
        . '<table role="presentation" class="box" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:18px;overflow:hidden;">'
        /* fejléc: a naplementés Balaton a Zephyr-táblával; kép nélkül sötétkék sáv a névvel */
        . '<tr><td bgcolor="#0B2F5E" style="background:#0B2F5E;font-size:0;line-height:0;border-bottom:4px solid #D4A13A;">'
        . (lv_file('fejlec') ? lv_img('fejlec', 600, 0, 'Zephyr Apartmanház – Zamárdi, Balaton', 'width:100%;max-width:600px;' . LV_FF . 'font-size:22px;line-height:60px;font-weight:800;color:#E4BB63;text-align:center;')
            : '<div style="' . LV_FF . 'font-size:24px;line-height:30px;font-weight:800;letter-spacing:5px;color:#E4BB63;padding:22px 24px 4px;">ZEPHYR</div><div style="' . LV_FF . 'font-size:12px;line-height:18px;letter-spacing:3px;color:#DDE8F2;padding:0 24px 20px;">APARTMANHÁZ · ZAMÁRDI · BALATON</div>')
        . '</td></tr>'
        /* mi történt */
        . $sec('<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>'
            . '<td width="84" valign="middle" style="width:84px;padding-right:12px;">' . lv_img($ic[$st], 76, 76, '') . '</td>'
            . '<td valign="middle"><h1 class="h1" style="margin:0;' . LV_FF . 'font-size:28px;line-height:34px;font-weight:800;color:#0B2F5E;">' . eh($o['title']) . '</h1></td></tr></table>'
            . '<div style="' . LV_FF . 'font-size:19px;line-height:27px;font-weight:800;color:#0B2F5E;padding:16px 0 4px;">Kedves ' . eh($b['name']) . '!</div>'
            . '<div style="' . LV_FF . 'font-size:17px;line-height:27px;color:#1B2A3A;">' . $o['lead'] . '</div>', '26px 24px 6px');
    if (isset($tr[$st])) { $h .= $sec(lv_tracker($tr[$st][0], $tr[$st][1]), '18px 14px 6px'); }
    if (!empty($o['pay'])) { $h .= $sec(lv_pay_html($s, $b, $o['pay']), '18px 24px 4px'); }
    if ($st === 'ok') {   /* kifizetve: a következő lépés a vendégbejelentő lap */
        $h .= $sec('<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td bgcolor="#0B2F5E" align="center" style="background:#0B2F5E;border-radius:16px;border-bottom:5px solid #D4A13A;padding:22px 18px;">'
            . '<div style="' . LV_FF . 'font-size:13px;line-height:18px;font-weight:800;letter-spacing:2px;color:#E4BB63;">KÖVETKEZŐ LÉPÉS</div>'
            . '<div style="' . LV_FF . 'font-size:22px;line-height:28px;font-weight:800;color:#FFFFFF;padding:2px 0 6px;">Vendégbejelentő lap</div>'
            . '<div style="' . LV_FF . 'font-size:16px;line-height:24px;color:#DDE8F2;padding-bottom:16px;">Kérjük, töltse ki még érkezés előtt – így érkezéskor nem kell ezzel időt töltenie. A foglaláskor megadott adatai már szerepelnek rajta.</div>'
            . lv_btn($grp ? my_link($b) : vk_link($b), $grp ? 'Vendégbejelentő lapok' : 'Vendégbejelentő lap kitöltése', 'gold') . '</td></tr></table>', '18px 24px 4px');
    }
    if (!empty($o['extra'])) { $h .= $sec($o['extra'], '12px 24px 4px'); }
    /* a foglalás adatai */
    $h .= $sec(lv_ticket_html($s, $bs, $o), '22px 24px 6px');
    if (in_array($st, array('wait', 'pay', 'rec', 'ok'), true)) {
        $h .= $sec('<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td width="56" valign="middle" style="width:56px;padding-right:10px;">' . lv_img('ikon-naplo', 48, 48, '') . '</td>'
            . '<td valign="middle" style="' . LV_FF . 'font-size:16px;line-height:24px;color:#1B2A3A;"><a href="' . eh(my_link($b)) . '" style="color:#0B2F5E;font-weight:800;font-size:17px;">Foglalásom megnyitása a weboldalon &rsaquo;</a><br>Egy helyen: a foglalás állapota, a fizetés, a vendégbejelentő lap és a felszerelési jegyzék.</td></tr></table>', '10px 24px 0');
    }
    /* érkezési kalauz – a vendégtájékoztató */
    if (!empty($o['guide'])) { $h .= $div . $sec(lv_guide_html($s, $bs), '0 24px 0'); }
    /* elérhetőség + búcsú */
    $h .= $sec('<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td bgcolor="#F2F6FB" style="background:#F2F6FB;border-radius:14px;padding:16px;">'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td width="68" valign="top" style="width:68px;padding-right:10px;">' . lv_img('ikon-harang', 60, 60, '') . '</td>'
        . '<td valign="top"><div style="' . LV_FF . 'font-size:19px;line-height:25px;font-weight:800;color:#0B2F5E;">Kérdése van? Segítünk!</div>'
        . '<div style="' . LV_FF . 'font-size:22px;line-height:32px;font-weight:800;padding-top:4px;"><a href="tel:' . eh($tel) . '" style="color:#0B2F5E;text-decoration:none;white-space:nowrap;">' . eh($s['phone']) . '</a></div>'
        . ($s['email'] ? '<div style="' . LV_FF . 'font-size:16px;line-height:26px;"><a href="mailto:' . eh($s['email']) . '" style="color:#0B2F5E;font-weight:700;">' . eh($s['email']) . '</a></div>' : '')
        . '<div style="' . LV_FF . 'font-size:15px;line-height:22px;color:#5B6B7C;padding-top:4px;">Erre a levélre is válaszolhat – igyekszünk mihamarabb felelni.</div></td></tr></table></td></tr></table>', (!empty($o['guide']) ? '14px' : '22px') . ' 24px 0');
    if (in_array($st, array('pay', 'rec', 'ok'), true)) {
        $h .= $sec('<div style="font-family:Georgia,Times New Roman,serif;font-size:24px;line-height:32px;font-style:italic;font-weight:700;color:#0B2F5E;text-align:center;">Kellemes pihenést kívánunk!</div>'
            . '<div style="' . LV_FF . 'font-size:15px;line-height:22px;color:#5B6B7C;text-align:center;padding-top:2px;">Zephyr Apartmanház · Zamárdi</div>', '24px 24px 0');
    }
    /* lábléc */
    $h .= '<tr><td style="padding-top:26px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td class="px" bgcolor="#07182C" style="background:#07182C;padding:20px 24px;' . LV_FF . 'font-size:14px;line-height:23px;color:#DDE8F2;">'
        . '<b style="color:#E4BB63;font-size:16px;">Zephyr Apartmanház</b><br>'
        . '<a href="https://www.google.com/maps/search/?api=1&amp;query=' . rawurlencode('Zephyr Apartmanház, ' . $s['address']) . '" style="color:#FFFFFF;">' . eh($s['address']) . '</a><br>'
        . 'Tel.: <a href="tel:' . eh($tel) . '" style="color:#FFFFFF;white-space:nowrap;">' . eh($s['phone']) . '</a>' . ($s['email'] ? ' &nbsp;·&nbsp; <a href="mailto:' . eh($s['email']) . '" style="color:#FFFFFF;">' . eh($s['email']) . '</a>' : '')
        . ($s['ntak'] ? '<br><span style="color:#9FB1C4;font-size:13px;">NTAK regisztrációs szám: ' . eh($s['ntak']) . '</span>' : '')
        . '<br><span style="color:#9FB1C4;font-size:13px;">Ezt a levelet a foglalása miatt küldtük (azonosító: ' . eh($grp && !empty($b['group']) ? $b['group'] : $b['ref']) . ').</span></td></tr></table></td></tr>'
        . '</table></td></tr></table></body></html>';
    return $h;
}
