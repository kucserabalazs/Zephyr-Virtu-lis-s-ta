<?php
/* =====================================================================================================
   ÜDVÖZLŐLAP-LEVELEZŐ (2026-12-16, Balázs): ünnepi üdvözlőlapok (karácsony, húsvét, …) a volt vendégeknek.
   - Címlista: a Számlázz.hu partnertörzséből (CSV) vagy kézzel; ismétlődő cím csak egyszer; aki leiratkozott, nem kap levelet.
   - Lapok: tárgy, megszólítás („Kedves {nev}!”), szöveg, kép (a levélbe ágyazva – nem kell hozzá külső tárhely).
   - Küldés: adagolva (alapból óránként 12 levél), időzíthető kezdéssel, megállítható. A sort három út viszi előre:
       1) a tárhely időzített futtatása (cron) – lev_tick + titkos kulcs;
       2) a nyitott admin (percenként);
       3) a weboldal látogatói: a válasz elküldése UTÁN legfeljebb 1 levél (a látogató nem vár rá).
   - Spam ellen: saját domaines feladó (SMTP-vel, a postafiók jelszavával), személyre szóló levél, sima szöveg + HTML,
     egy kattintásos leiratkozás (List-Unsubscribe + List-Unsubscribe-Post fejléc), lassú küldés, Message-ID a saját domainről.
   - Fizetős szolgáltató nincs benne.
   Az adatok külön fájlban: data/levelezo.php (nem a foglalási adatbázisban).
   ===================================================================================================== */

define('LEV_DB', ZB_DATA_DIR . '/levelezo.php');
define('LEV_IMG_DIR', ZB_DATA_DIR . '/levelezo-kepek');

function lev_defaults() {
    return array('contacts' => array(), 'cards' => array(), 'seq' => 0,
        'cfg' => array('from_email' => '', 'from_name' => 'Zephyr Apartmanház', 'reply_to' => '', 'per_hour' => 12, 'day_plan' => '15,25,40',
            'smtp_host' => '', 'smtp_port' => 465, 'smtp_user' => '', 'smtp_pass' => '', 'base' => ''),
        'key' => '', 'last_send' => 0, 'log' => array());
}
function lev_load() {
    $d = null;
    if (is_file(LEV_DB)) { $raw = (string) @file_get_contents(LEV_DB); $p = strpos($raw, "\n"); $d = json_decode($p === false ? '' : substr($raw, $p + 1), true); }
    if (!is_array($d)) { $d = array(); }
    $d = array_replace_recursive(lev_defaults(), $d);
    if (!$d['key']) { $d['key'] = bin2hex(random_bytes(16)); }
    return $d;
}
function lev_save($d) {
    if (!is_dir(ZB_DATA_DIR)) { @mkdir(ZB_DATA_DIR, 0750, true); }
    $tmp = LEV_DB . '.tmp' . getmypid();
    file_put_contents($tmp, "<?php http_response_code(404); exit; ?>\n" . json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX);
    @rename($tmp, LEV_DB);
}
/* egyszerre csak egy folyamat küldhet / írhat */
/* $wait: az admin megvárja (legfeljebb ~25 mp), a háttérküldés nem vár */
function lev_lock($wait = false) {
    if (!isset($GLOBALS['LEV_LH']) || !$GLOBALS['LEV_LH']) { if (!is_dir(ZB_DATA_DIR)) { @mkdir(ZB_DATA_DIR, 0750, true); } $GLOBALS['LEV_LH'] = fopen(ZB_DATA_DIR . '/levelezo.lock', 'c'); }
    $h = $GLOBALS['LEV_LH']; if (!$h) { return false; }
    if (!$wait) { return flock($h, LOCK_EX | LOCK_NB); }
    for ($i = 0; $i < 100; $i++) { if (flock($h, LOCK_EX | LOCK_NB)) { return true; } usleep(250000); }
    return false;
}
function lev_unlock() { if (!empty($GLOBALS['LEV_LH'])) { flock($GLOBALS['LEV_LH'], LOCK_UN); } }

function lev_norm_email($e) { $e = strtolower(trim((string) $e)); return filter_var($e, FILTER_VALIDATE_EMAIL) ? $e : ''; }
function lev_token($d, $email) { return substr(hash_hmac('sha256', strtolower($email), $d['key']), 0, 24); }
function lev_base($d) {
    if (!empty($_SERVER['HTTP_HOST'])) {
        $host = preg_replace('/[^a-z0-9.\-:]/i', '', $_SERVER['HTTP_HOST']);
        $path = isset($_SERVER['SCRIPT_NAME']) ? (string) $_SERVER['SCRIPT_NAME'] : '/virtualis-seta/api/index.php';
        return 'https://' . $host . $path;
    }
    return (string) $d['cfg']['base'];
}
function lev_unsub_url($d, $email) { return lev_base($d) . '?r=lev_ki&e=' . rawurlencode($email) . '&t=' . lev_token($d, $email); }
function lev_from($d) {
    $f = lev_norm_email($d['cfg']['from_email']);
    if ($f) { return $f; }
    $host = !empty($_SERVER['HTTP_HOST']) ? preg_replace('/^www\./', '', preg_replace('/[^a-z0-9.\-]/i', '', preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST']))) : 'balatoni-udules.hu';
    return 'info@' . $host;
}
/* megszólítás: „Kedves {nev}!” – a cégnevek („Kft.”, „Bt.”) helyett semleges köszöntés */
function lev_name_for($c) {
    $n = trim((string) (isset($c['name']) ? $c['name'] : ''));
    if ($n === '' || preg_match('/\b(kft|bt|zrt|nyrt|kkt|egyesület|alapítvány|önkormányzat|iroda|gmbh|ltd|s\.r\.o|sp\. z o\.o)\b\.?/iu', $n)) { return ''; }
    return $n;
}
function lev_greet($card, $c) {
    $n = lev_name_for($c);
    $g = (string) $card['greeting'];
    if ($n === '') { return trim((string) $card['greeting_plain']) !== '' ? (string) $card['greeting_plain'] : 'Kedves Vendégünk!'; }
    return str_replace('{nev}', $n, $g !== '' ? $g : 'Kedves {nev}!');
}

/* ---------------- a levél összeállítása (szöveg + HTML + beágyazott kép) ---------------- */
function lev_compose($d, $card, $c) {
    $greet = lev_greet($card, $c);
    $unsub = lev_unsub_url($d, $c['email']);
    $sig = trim((string) $card['signature']) !== '' ? (string) $card['signature'] : "Üdvözlettel:\nKucsera Balázs\nZephyr Apartmanház, Zamárdi";
    $body = trim((string) $card['text']);
    $txt = $greet . "\n\n" . ($body !== '' ? $body . "\n\n" : '') . $sig . "\n\n—\nEzt a levelet azért kapja, mert korábban a vendégünk volt.\nLeiratkozás: " . $unsub . "\n";
    $e = function ($x) { return htmlspecialchars((string) $x, ENT_QUOTES, 'UTF-8'); };
    /* A megszólítás és az aláírás ünnepi kézírásos betűvel (Great Vibes, ingyenes OFL-licenc), a szerveren képpé rajzolva –
       így minden levelezőben (Gmail, Outlook, telefon) ugyanúgy néz ki. Ha a tárhelyen nincs képrajzoló, Georgia dőlt betű marad. */
    $parts = array();
    $gp = lev_script_png($greet, 88, array(139, 26, 43), true);
    $sp = lev_script_png($sig, 64, array(11, 47, 94), false);
    $tag = function ($cid, $png, $alt) use ($e) { return '<img src="cid:' . $cid . '@zephyr" width="572" alt="' . $e($alt) . '" style="display:block;width:100%;max-width:572px;height:auto;border:0;margin:0 auto;">'; };
    $fb = function ($t, $px, $col) use ($e) { return '<p style="margin:0;font-family:Georgia,\'Times New Roman\',serif;font-style:italic;font-size:' . $px . 'px;line-height:1.35;color:' . $col . ';text-align:center;">' . nl2br($e($t)) . '</p>'; };
    if ($gp) { $parts[] = array('nev', 'image/png', $gp); }
    if ($sp) { $parts[] = array('alair', 'image/png', $sp); }
    $bp = $body !== '' ? lev_script_png($body, 58, array(42, 52, 66), false) : '';
    if ($bp) { $parts[] = array('szoveg', 'image/png', $bp); }
    $gh = $gp ? $tag('nev', $gp, $greet) : $fb($greet, 28, '#8B1A2B') . '<p style="margin:8px 0 12px;font-size:15px;line-height:1;color:#B8912F;text-align:center;">&#8212;&#8212;&#8212; &#10022; &#8212;&#8212;&#8212;</p>';
    $sh = $sp ? $tag('alair', $sp, $sig) : $fb($sig, 22, '#0B2F5E');
    $para = $body === '' ? '' : ($bp ? '<div style="margin:0 0 10px;">' . $tag('szoveg', $bp, $body) . '</div>' : implode('', array_map(function ($p) use ($e) { return '<p style="margin:0 0 14px;font-family:Georgia,\'Times New Roman\',serif;font-size:18px;line-height:1.6;color:#2A3442;text-align:center;">' . nl2br($e($p)) . '</p>'; }, preg_split('/\n\s*\n/', $body))));
    $img = !empty($card['img']) && is_file(LEV_IMG_DIR . '/' . $card['img']);
    $html = '<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . $e($card['subject']) . '</title></head>'
        . '<body style="margin:0;padding:0;background:#F3EEE3;"><div style="display:none;max-height:0;overflow:hidden;">' . $e(mb_substr($body !== '' ? $body : $greet, 0, 110)) . '</div>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F3EEE3;"><tr><td align="center" style="padding:18px 10px;">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FFFDF8;border-radius:16px;overflow:hidden;border:1px solid #E3D3AE;">'
        . ($img ? '<tr><td><img src="cid:lap@zephyr" width="620" alt="' . $e($card['title']) . '" style="display:block;width:100%;height:auto;border:0;"></td></tr>' : '')
        . '<tr><td style="padding:22px 24px 4px;text-align:center;">' . $gh . $para . $sh . '</td></tr>'
        . '<tr><td style="padding:14px 24px 22px;font-family:Georgia,\'Times New Roman\',serif;font-style:italic;font-size:12px;line-height:1.5;color:#8A8270;text-align:center;">Ezt a levelet azért kapja, mert korábban a vendégünk volt. '
        . 'Ha nem szeretne több levelet: <a href="' . $e($unsub) . '" style="color:#8A8270;">leiratkozás</a>.</td></tr></table></td></tr></table></body></html>';
    return array($txt, $html, $img ? LEV_IMG_DIR . '/' . $card['img'] : '', $unsub, $parts);
}

/* kézírásos szöveg képként (PNG, 1144 px széles = 572 px kétszeres élességgel); $orn: arany díszvonal alá */
function lev_script_png($text, $size, $rgb, $orn) {
    $font = __DIR__ . '/betu/great-vibes.ttf';
    if (!function_exists('imagettftext') || !function_exists('imagettfbbox') || !is_file($font)) { return ''; }
    $W = 1144; $maxw = $W - 60;
    $lines = array();
    foreach (preg_split('/\r?\n/', trim((string) $text)) as $para) {
        $cur = '';
        foreach (preg_split('/\s+/u', trim($para)) as $w) {
            $try = $cur === '' ? $w : $cur . '  ' . $w;   /* dupla szóköz: a kézírásos betű szavai különben összeérnek */
            $b = imagettfbbox($size, 0, $font, $try);
            if ($cur !== '' && ($b[2] - $b[0]) > $maxw) { $lines[] = $cur; $cur = $w; } else { $cur = $try; }
        }
        $lines[] = $cur;
    }
    $lh = (int) round($size * 1.42); $top = (int) round($size * 0.35);
    $H = $top + $lh * count($lines) + (int) round($size * 0.25) + ($orn ? 54 : 0);
    $im = imagecreatetruecolor($W, $H);
    imagealphablending($im, true);
    imagefill($im, 0, 0, imagecolorallocate($im, 255, 253, 248));
    $col = imagecolorallocate($im, $rgb[0], $rgb[1], $rgb[2]);
    $y = $top;
    foreach ($lines as $ln) {
        $b = imagettfbbox($size, 0, $font, $ln);
        $x = (int) round(($W - ($b[2] - $b[0])) / 2 - $b[0]);
        imagettftext($im, $size, 0, $x, $y + (int) round($size * 1.05), $col, $font, $ln);
        $y += $lh;
    }
    if ($orn) {   /* arany díszvonal: két vonal, közepén csillag */
        $g = imagecolorallocate($im, 184, 145, 47); $cy = $H - 34; $cx = (int) ($W / 2);
        imageantialias($im, true);
        imagesetthickness($im, 2);
        imageline($im, $cx - 190, $cy, $cx - 36, $cy, $g); imageline($im, $cx + 36, $cy, $cx + 190, $cy, $g);
        $pts = array(); for ($k = 0; $k < 8; $k++) { $r = $k % 2 ? 6 : 20; $a = M_PI / 4 * $k - M_PI / 2; $pts[] = (int) round($cx + $r * cos($a)); $pts[] = (int) round($cy + $r * sin($a)); }
        if (PHP_VERSION_ID >= 80000) { imagefilledpolygon($im, $pts, $g); } else { imagefilledpolygon($im, $pts, 8, $g); }
    }
    ob_start(); imagepng($im, null, 9); $png = ob_get_clean(); imagedestroy($im);
    return $png;
}
function lev_mime($d, $card, $c) {
    list($txt, $html, $imgf, $unsub, $parts) = lev_compose($d, $card, $c);
    $from = lev_from($d); $dom = substr(strrchr($from, '@'), 1);
    $enc = function ($x) { return '=?UTF-8?B?' . base64_encode($x) . '?='; };
    $b1 = 'zl' . bin2hex(random_bytes(8)); $b2 = 'za' . bin2hex(random_bytes(8));
    $reply = lev_norm_email($d['cfg']['reply_to']);
    $h = 'Date: ' . date('r') . "\r\n"
        . 'From: ' . $enc((string) $d['cfg']['from_name']) . " <{$from}>\r\n"
        . 'To: ' . (lev_name_for($c) !== '' ? $enc(lev_name_for($c)) . ' ' : '') . "<{$c['email']}>\r\n"
        . ($reply ? "Reply-To: {$reply}\r\n" : '')
        . 'Subject: ' . $enc((string) $card['subject']) . "\r\n"
        . 'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $dom . ">\r\n"
        . "List-Unsubscribe: <{$unsub}>, <mailto:{$from}?subject=" . rawurlencode('Leiratkozás') . ">\r\nList-Unsubscribe-Post: List-Unsubscribe=One-Click\r\n"
        . "MIME-Version: 1.0\r\n";
    $alt = "--{$b2}\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($txt))
        . "--{$b2}\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html)) . "--{$b2}--\r\n";
    if ($imgf || $parts) {
        $mime = preg_match('/\.png$/i', $imgf) ? 'image/png' : 'image/jpeg';
        $inl = '';
        foreach ($parts as $pt) { $inl .= "--{$b1}\r\nContent-Type: {$pt[1]}; name=\"{$pt[0]}.png\"\r\nContent-Transfer-Encoding: base64\r\nContent-ID: <{$pt[0]}@zephyr>\r\nContent-Disposition: inline; filename=\"{$pt[0]}.png\"\r\n\r\n" . chunk_split(base64_encode($pt[2])); }
        $body = "--{$b1}\r\nContent-Type: multipart/alternative; boundary=\"{$b2}\"\r\n\r\n" . $alt . $inl
            . ($imgf ? "--{$b1}\r\nContent-Type: {$mime}; name=\"lap" . ($mime === 'image/png' ? '.png' : '.jpg') . "\"\r\nContent-Transfer-Encoding: base64\r\nContent-ID: <lap@zephyr>\r\nContent-Disposition: inline; filename=\"lap" . ($mime === 'image/png' ? '.png' : '.jpg') . "\"\r\n\r\n"
                . chunk_split(base64_encode((string) file_get_contents($imgf))) : '') . "--{$b1}--\r\n";
        $h .= "Content-Type: multipart/related; boundary=\"{$b1}\"\r\n";
    } else {
        $body = $alt; $h .= "Content-Type: multipart/alternative; boundary=\"{$b2}\"\r\n";
    }
    return array($h, $body, $from);
}

/* ---------------- küldés: SMTP (a saját postafiókkal) vagy a tárhely levelezője ---------------- */
function lev_smtp_cmd($fp, $cmd, $want) {
    if ($cmd !== null) { fwrite($fp, $cmd . "\r\n"); }
    $resp = '';
    while (($line = fgets($fp, 2048)) !== false) { $resp .= $line; if (strlen($line) < 4 || $line[3] !== '-') { break; } }
    if (!in_array((int) substr($resp, 0, 3), (array) $want, true)) { throw new Exception(trim($resp) !== '' ? trim(preg_replace('/\s+/', ' ', $resp)) : 'nincs válasz'); }
    return $resp;
}
function lev_send_raw($d, $to, $headers, $body, $from) {
    if (defined('ZB_TEST') || defined('LEV_TEST')) { $GLOBALS['LEV_SENT'][] = array($to, $headers, $body); return array(true, 'teszt'); }
    $cfg = $d['cfg'];
    if (trim((string) $cfg['smtp_host']) === '') {   /* nincs SMTP: a tárhely saját levelezője */
        $hs = preg_replace('/^(To|Subject): .*\r\n/m', '', $headers);
        preg_match('/^Subject: (.*)\r\n/m', $headers, $sm);
        $ok = @mail($to, isset($sm[1]) ? $sm[1] : '', $body, rtrim($hs, "\r\n"), '-f' . $from);
        return array($ok, $ok ? 'elküldve (tárhely levelezője)' : 'a tárhely levelezője nem vette át');
    }
    $port = (int) $cfg['smtp_port'] ?: 465; $host = (string) $cfg['smtp_host'];
    $ctx = stream_context_create(array('ssl' => array('verify_peer' => true, 'verify_peer_name' => true, 'SNI_enabled' => true)));
    $fp = @stream_socket_client(($port === 465 ? 'ssl://' : 'tcp://') . $host . ':' . $port, $en, $es, 20, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) { return array(false, 'kapcsolódás sikertelen: ' . $es); }
    stream_set_timeout($fp, 30);
    try {
        lev_smtp_cmd($fp, null, 220);
        $me = preg_replace('/^.*@/', '', $from);
        lev_smtp_cmd($fp, 'EHLO ' . $me, 250);
        if ($port !== 465) { lev_smtp_cmd($fp, 'STARTTLS', 220); if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) { throw new Exception('TLS nem jött létre'); } lev_smtp_cmd($fp, 'EHLO ' . $me, 250); }
        lev_smtp_cmd($fp, 'AUTH LOGIN', 334); lev_smtp_cmd($fp, base64_encode((string) $cfg['smtp_user']), 334); lev_smtp_cmd($fp, base64_encode((string) $cfg['smtp_pass']), 235);
        lev_smtp_cmd($fp, 'MAIL FROM:<' . $from . '>', 250); lev_smtp_cmd($fp, 'RCPT TO:<' . $to . '>', array(250, 251)); lev_smtp_cmd($fp, 'DATA', 354);
        $data = preg_replace('/^\./m', '..', $headers . "\r\n" . $body);
        lev_smtp_cmd($fp, $data . "\r\n.", 250); @fwrite($fp, "QUIT\r\n"); fclose($fp);
        return array(true, 'elküldve');
    } catch (Exception $ex) { @fwrite($fp, "QUIT\r\n"); @fclose($fp); return array(false, $ex->getMessage()); }
}
function lev_send_one($d, $card, $c) { list($h, $b, $from) = lev_mime($d, $card, $c); return lev_send_raw($d, $c['email'], $h, $b, $from); }

/* ---------------- a küldési sor léptetése ---------------- */
function lev_active_card($d) {
    foreach ($d['cards'] as $i => $c) { if ($c['status'] === 'sending' && (int) $c['start_at'] <= time()) { return $i; } }
    return -1;
}
/* napi felfutás (2026-12-16, Balázs): az első küldési napon 15, a másodikon 25, utána naponta 40 levél – így az új feladót a levelezők fokozatosan ismerik meg.
   A day_plan üres: nincs napi korlát. Visszaadja, ma még hány levél mehet ki. */
function lev_day_left($d) {
    $plan = array_values(array_filter(array_map('intval', explode(',', (string) (isset($d['cfg']['day_plan']) ? $d['cfg']['day_plan'] : ''))), function ($x) { return $x > 0; }));
    if (!$plan) { return 100000; }
    $log = isset($d['day_log']) && is_array($d['day_log']) ? $d['day_log'] : array();
    $today = date('Y-m-d'); $before = 0;
    foreach ($log as $day => $n) { if ($day < $today && $n > 0) { $before++; } }
    $limit = $plan[min($before, count($plan) - 1)];
    return max(0, $limit - (isset($log[$today]) ? (int) $log[$today] : 0));
}
/* legfeljebb $max levél, és csak ha a tempó engedi (óránként per_hour, naponta day_plan) */
function lev_tick($max = 3) {
    if (!lev_lock()) { return array('sent' => 0, 'msg' => 'Épp fut egy másik küldés.'); }
    $d = lev_load(); $sent = 0; $msg = '';
    if (!empty($_SERVER['HTTP_HOST'])) { $d['cfg']['base'] = lev_base($d); }
    $gap = 3600 / max(1, min(120, (int) $d['cfg']['per_hour']));
    for ($k = 0; $k < $max; $k++) {
        $ci = lev_active_card($d); if ($ci < 0) { break; }
        if (time() - (int) $d['last_send'] < $gap) { break; }
        if (lev_day_left($d) < 1) { $msg = 'A mai napi keret elfogyott, holnap folytatódik.'; break; }
        $card = &$d['cards'][$ci];
        $email = '';
        while ($card['queue']) { $e = array_shift($card['queue']); $c = lev_contact($d, $e); if ($c && empty($c['unsub'])) { $email = $e; break; } $card['skipped'][] = $e; }
        if ($email === '') { $card['status'] = 'done'; $card['done_at'] = time(); unset($card); continue; }
        list($ok, $m) = lev_send_one($d, $card, lev_contact($d, $email));
        $d['last_send'] = time();
        if ($ok) { $card['sent'][$email] = time(); $sent++; $td = date('Y-m-d'); if (!isset($d['day_log']) || !is_array($d['day_log'])) { $d['day_log'] = array(); } $d['day_log'][$td] = (isset($d['day_log'][$td]) ? (int) $d['day_log'][$td] : 0) + 1; }
        else {
            $card['fail'][$email] = mb_substr($m, 0, 200);
            /* kapcsolati vagy belépési hiba: a küldés megáll (nem pazaroljuk a címeket), a cím visszakerül a sor elejére */
            if (preg_match('/kapcsolódás|AUTH|535|TLS|nincs válasz|nem vette át/i', $m)) { array_unshift($card['queue'], $email); unset($card['fail'][$email]); $card['status'] = 'paused'; $card['pause_reason'] = 'Küldési hiba: ' . mb_substr($m, 0, 160); $msg = $card['pause_reason']; }
        }
        if (!$card['queue'] && $card['status'] === 'sending') { $card['status'] = 'done'; $card['done_at'] = time(); }
        unset($card);
    }
    lev_save($d); lev_unlock();
    return array('sent' => $sent, 'msg' => $msg);
}
function lev_contact($d, $email) { return isset($d['contacts'][$email]) ? $d['contacts'][$email] + array('email' => $email) : null; }

/* a weboldal látogatói is viszik a sort: a válasz elküldése után, a látogató nem vár rá */
function lev_piggyback() {
    if (!is_file(LEV_DB)) { return; }
    $d = lev_load(); if (lev_active_card($d) < 0) { return; }
    if (time() - (int) $d['last_send'] < 3600 / max(1, min(120, (int) $d['cfg']['per_hour']))) { return; }
    if (lev_day_left($d) < 1) { return; }
    register_shutdown_function(function () { if (function_exists('fastcgi_finish_request')) { @fastcgi_finish_request(); } @ignore_user_abort(true); @set_time_limit(60); lev_tick(1); });
}

/* ---------------- CSV beolvasás (Számlázz.hu partnerlista vagy bármilyen név + e-mail lista) ---------------- */
function lev_parse_csv($raw) {
    $raw = (string) $raw;
    if (substr($raw, 0, 3) === "\xEF\xBB\xBF") { $raw = substr($raw, 3); }
    if (!mb_check_encoding($raw, 'UTF-8')) { $raw = mb_convert_encoding($raw, 'UTF-8', 'Windows-1250'); }
    $lines = preg_split('/\r\n|\n|\r/', $raw); $head = isset($lines[0]) ? $lines[0] : '';
    $sep = substr_count($head, ';') > substr_count($head, ',') ? ';' : (substr_count($head, "\t") > substr_count($head, ',') ? "\t" : ',');
    $rows = array(); $fh = fopen('php://memory', 'r+'); fwrite($fh, $raw); rewind($fh);
    while (($r = fgetcsv($fh, 0, $sep, '"', '\\')) !== false) { $rows[] = $r; }
    fclose($fh);
    if (!$rows) { return array(); }
    $h = array_map(function ($x) { return mb_strtolower(trim((string) $x)); }, $rows[0]);
    $ei = -1; $ni = -1;
    foreach ($h as $i => $c) { if ($ei < 0 && (strpos($c, 'mail') !== false)) { $ei = $i; } if ($ni < 0 && ($c === 'partner neve' || $c === 'név' || $c === 'nev' || $c === 'name' || strpos($c, 'neve') !== false)) { $ni = $i; } }
    $start = 1;
    if ($ei < 0) { $start = 0; foreach ($rows[0] as $i => $c) { if (strpos((string) $c, '@') !== false) { $ei = $i; } } if ($ei < 0) { return array(); } }
    $out = array();
    for ($k = $start; $k < count($rows); $k++) {
        $r = $rows[$k];
        foreach (preg_split('/[;,\s]+/', isset($r[$ei]) ? (string) $r[$ei] : '') as $em) {
            $em = lev_norm_email($em); if ($em === '') { continue; }
            $out[] = array('email' => $em, 'name' => $ni >= 0 && isset($r[$ni]) ? trim((string) $r[$ni]) : '');
        }
    }
    return $out;
}

/* ---------------- az adminnak küldött állapot ---------------- */
function lev_public($d) {
    $cs = array(); $act = 0; $uns = 0;
    foreach ($d['contacts'] as $e => $c) { $cs[] = array('email' => $e, 'name' => (string) $c['name'], 'unsub' => empty($c['unsub']) ? 0 : (int) $c['unsub'], 'src' => (string) $c['src'], 'added' => (int) $c['added']); if (empty($c['unsub'])) { $act++; } else { $uns++; } }
    usort($cs, function ($a, $b) { return strcmp(mb_strtolower($a['name'] ?: $a['email']), mb_strtolower($b['name'] ?: $b['email'])); });
    $cards = array_map(function ($c) {
        return array('id' => $c['id'], 'title' => $c['title'], 'subject' => $c['subject'], 'greeting' => $c['greeting'], 'greeting_plain' => $c['greeting_plain'], 'text' => $c['text'],
            'signature' => $c['signature'], 'img' => $c['img'] ? 1 : 0, 'status' => $c['status'], 'start_at' => (int) $c['start_at'], 'created' => (int) $c['created'],
            'n_queue' => count($c['queue']), 'n_sent' => count($c['sent']), 'n_fail' => count($c['fail']), 'n_skip' => count($c['skipped']), 'done_at' => (int) $c['done_at'],
            'pause_reason' => (string) $c['pause_reason'], 'fails' => array_slice($c['fail'], 0, 50, true));
    }, array_values($d['cards']));
    $cfg = $d['cfg']; $cfg['smtp_pass'] = $cfg['smtp_pass'] !== '' ? 1 : 0;
    return array('contacts' => $cs, 'n_active' => $act, 'n_unsub' => $uns, 'cards' => array_reverse($cards), 'cfg' => $cfg, 'from' => lev_from($d),
        'cron' => lev_base($d) . '?r=lev_tick&k=' . substr(hash('sha256', 'tick' . $d['key']), 0, 32), 'last_send' => (int) $d['last_send'],
        'gap_min' => round(60 / max(1, min(120, (int) $cfg['per_hour'])), 1));
}
function lev_card_idx($d, $id) { foreach ($d['cards'] as $i => $c) { if ($c['id'] === $id) { return $i; } } return -1; }
function lev_new_card() {
    return array('id' => '', 'title' => '', 'subject' => '', 'greeting' => 'Kedves {nev}!', 'greeting_plain' => 'Kedves Vendégünk!', 'text' => '', 'signature' => "Üdvözlettel:\nKucsera Balázs\nZephyr Apartmanház, Zamárdi",
        'img' => '', 'status' => 'draft', 'start_at' => 0, 'created' => time(), 'queue' => array(), 'sent' => array(), 'fail' => array(), 'skipped' => array(), 'done_at' => 0, 'pause_reason' => '');
}

/* ---------------- végpontok ---------------- */
function lev_route($r, $method, $P) {
    if (strpos($r, 'lev_') !== 0) { if ($r !== '' && !defined('ZB_TEST')) { lev_piggyback(); } return; }

    if ($r === 'lev_ki') {   /* nyilvános: leiratkozás (GET: megerősítő gomb; POST: leiratkozik – a levelezők „egy kattintásos” leiratkozása is ez) */
        $d = lev_load(); $e = lev_norm_email(isset($_GET['e']) ? $_GET['e'] : ''); $t = isset($_GET['t']) ? (string) $_GET['t'] : '';
        header('Content-Type: text/html; charset=utf-8'); header('X-Robots-Tag: noindex'); header('Referrer-Policy: no-referrer');
        $ok = $e !== '' && hash_equals(lev_token($d, $e), $t);
        $page = function ($h, $p) { echo '<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zephyr Apartmanház</title></head><body style="margin:0;font-family:Arial,sans-serif;background:#F3F6FA;color:#1d2b3a"><div style="max-width:520px;margin:40px auto;padding:28px 24px;background:#fff;border-radius:16px;border:1px solid #E1E8F0;text-align:center"><h1 style="font-size:22px;color:#0B2F5E;margin:0 0 12px">' . $h . '</h1>' . $p . '</div></body></html>'; exit; };
        if (!$ok) { http_response_code(404); $page('A link nem érvényes', '<p style="font-size:16px;line-height:1.5">Ha nem szeretne több levelet, kérjük, írjon nekünk egy rövid választ bármelyik levelünkre.</p>'); }
        $e_h = htmlspecialchars($e, ENT_QUOTES, 'UTF-8');
        if ($method === 'POST') {
            if (lev_lock(true)) { $d = lev_load(); if (!isset($d['contacts'][$e])) { $d['contacts'][$e] = array('name' => '', 'src' => 'leiratkozás', 'added' => time()); } $d['contacts'][$e]['unsub'] = time(); lev_save($d); lev_unlock(); }
            $page('Leiratkozott', '<p style="font-size:16px;line-height:1.5">A(z) <b>' . $e_h . '</b> címre többé nem küldünk üdvözlőlapot.<br>Köszönjük, hogy a vendégünk volt!</p>');
        }
        $page('Leiratkozás', '<p style="font-size:16px;line-height:1.5">Nem szeretne több ünnepi üdvözlőlapot kapni a(z) <b>' . $e_h . '</b> címre?</p><form method="post"><button type="submit" style="margin-top:10px;padding:14px 26px;font-size:17px;font-weight:bold;border:0;border-radius:12px;background:#0B2F5E;color:#fff;cursor:pointer">Igen, leiratkozom</button></form>');
    }

    if ($r === 'lev_tick') {   /* a tárhely időzített futtatása (cron) hívja – titkos kulccsal */
        $d = lev_load();
        if (!hash_equals(substr(hash('sha256', 'tick' . $d['key']), 0, 32), isset($_GET['k']) ? (string) $_GET['k'] : '')) { fail('Nincs jogosultság.', 403); }
        out(array('ok' => true) + lev_tick(3));
    }

    /* innentől csak a tulajdonos */
    $db = db_load(); require_admin($db); db_save($db);
    if (!lev_lock(true)) { fail('Épp küldés fut – próbáld újra pár másodperc múlva.', 409); }
    $d = lev_load(); $msg = ''; $extra = array();
    switch ($r) {
    case 'lev_get': break;
    case 'lev_import':   /* CSV szövege (Számlázz.hu partnerlista) */
        $rows = lev_parse_csv(isset($P['csv']) ? $P['csv'] : '');
        if (!$rows) { lev_unlock(); fail('A fájlban nem találtam e-mail-címet.'); }
        $new = 0; $old = 0; $seen = array();
        foreach ($rows as $x) {
            if (isset($seen[$x['email']])) { continue; } $seen[$x['email']] = 1;
            if (isset($d['contacts'][$x['email']])) { $old++; if ($d['contacts'][$x['email']]['name'] === '' && $x['name'] !== '') { $d['contacts'][$x['email']]['name'] = $x['name']; } continue; }
            $d['contacts'][$x['email']] = array('name' => $x['name'], 'src' => isset($P['src']) ? mb_substr((string) $P['src'], 0, 40) : 'Számlázz.hu', 'added' => time()); $new++;
        }
        $msg = "Beolvasva: {$new} új cím" . ($old ? ", {$old} már szerepelt" : '') . '. Ismétlődő cím csak egyszer került be.';
        break;
    case 'lev_contact':   /* kézi felvétel / név javítása / törlés / leiratkozás visszavonása */
        $e = lev_norm_email(isset($P['email']) ? $P['email'] : ''); if ($e === '') { lev_unlock(); fail('Érvénytelen e-mail-cím.', 400, 'email'); }
        $act = isset($P['act']) ? (string) $P['act'] : 'save';
        if ($act === 'del') { unset($d['contacts'][$e]); $msg = 'Cím törölve.'; }
        elseif ($act === 'resub') { if (isset($d['contacts'][$e])) { unset($d['contacts'][$e]['unsub']); } $msg = 'A cím újra kap levelet.'; }
        elseif ($act === 'unsub') { if (isset($d['contacts'][$e])) { $d['contacts'][$e]['unsub'] = time(); } $msg = 'Leiratkoztatva.'; }
        else { $was = isset($d['contacts'][$e]); $d['contacts'][$e] = ($was ? $d['contacts'][$e] : array('src' => 'kézi', 'added' => time())); $d['contacts'][$e]['name'] = mb_substr(trim((string) (isset($P['name']) ? $P['name'] : '')), 0, 120); $msg = $was ? 'Mentve.' : 'Cím felvéve.'; }
        break;
    case 'lev_cfg':
        $c = &$d['cfg'];
        foreach (array('from_email', 'reply_to') as $k) { if (isset($P[$k])) { $v = lev_norm_email($P[$k]); if ($P[$k] !== '' && $v === '') { lev_unlock(); fail('Érvénytelen e-mail-cím.', 400, $k); } $c[$k] = $v; } }
        if (isset($P['from_name'])) { $c['from_name'] = mb_substr(trim((string) $P['from_name']), 0, 60); }
        if (isset($P['per_hour'])) { $c['per_hour'] = max(1, min(120, (int) $P['per_hour'])); }
        if (isset($P['day_plan'])) { $c['day_plan'] = implode(',', array_slice(array_values(array_filter(array_map('intval', preg_split('/[^0-9]+/', (string) $P['day_plan'])), function ($x) { return $x > 0 && $x <= 2000; })), 0, 10)); }
        if (isset($P['smtp_host'])) { $c['smtp_host'] = preg_replace('/[^a-z0-9.\-]/i', '', (string) $P['smtp_host']); }
        if (isset($P['smtp_port'])) { $c['smtp_port'] = in_array((int) $P['smtp_port'], array(465, 587, 25), true) ? (int) $P['smtp_port'] : 465; }
        if (isset($P['smtp_user'])) { $c['smtp_user'] = mb_substr(trim((string) $P['smtp_user']), 0, 120); }
        if (isset($P['smtp_pass']) && (string) $P['smtp_pass'] !== '') { $c['smtp_pass'] = (string) $P['smtp_pass']; }
        unset($c); $msg = 'Beállítások mentve.';
        break;
    case 'lev_card_save':   /* lap létrehozása / szerkesztése (csak piszkozatként vagy megállítva) */
        $id = isset($P['id']) ? (string) $P['id'] : ''; $i = $id !== '' ? lev_card_idx($d, $id) : -1;
        if ($i < 0) { $d['seq']++; $c = lev_new_card(); $c['id'] = 'L' . $d['seq']; $d['cards'][] = $c; $i = count($d['cards']) - 1; }
        elseif ($d['cards'][$i]['status'] === 'sending') { lev_unlock(); fail('Küldés közben a lap nem módosítható – előbb állítsd meg.'); }
        $c = &$d['cards'][$i];
        foreach (array('title' => 80, 'subject' => 150, 'greeting' => 80, 'greeting_plain' => 80, 'text' => 4000, 'signature' => 400) as $k => $len) { if (isset($P[$k])) { $c[$k] = mb_substr(trim((string) $P[$k]), 0, $len); } }
        if (!empty($P['img_data']) && preg_match('#^data:image/(jpeg|png);base64,(.+)$#', (string) $P['img_data'], $mm)) {
            $bin = base64_decode($mm[2], true);
            if ($bin === false || strlen($bin) > 1500000) { unset($c); lev_unlock(); fail('A kép túl nagy (legfeljebb 1,5 MB).'); }
            if (!is_dir(LEV_IMG_DIR)) { @mkdir(LEV_IMG_DIR, 0750, true); }
            if ($c['img']) { @unlink(LEV_IMG_DIR . '/' . $c['img']); }
            $c['img'] = $c['id'] . '-' . time() . ($mm[1] === 'png' ? '.png' : '.jpg'); file_put_contents(LEV_IMG_DIR . '/' . $c['img'], $bin);
        }
        if (!empty($P['img_del']) && $c['img']) { @unlink(LEV_IMG_DIR . '/' . $c['img']); $c['img'] = ''; }
        $extra['id'] = $c['id']; unset($c); $msg = 'Lap mentve.';
        break;
    case 'lev_card_img':   /* a lap képe az admin előnézetéhez */
        $i = lev_card_idx($d, isset($P['id']) ? (string) $P['id'] : ''); lev_unlock();
        if ($i < 0 || !$d['cards'][$i]['img'] || !is_file(LEV_IMG_DIR . '/' . $d['cards'][$i]['img'])) { out(array('img' => '')); }
        $f = LEV_IMG_DIR . '/' . $d['cards'][$i]['img'];
        out(array('img' => 'data:' . (preg_match('/\.png$/', $f) ? 'image/png' : 'image/jpeg') . ';base64,' . base64_encode((string) file_get_contents($f))));
    case 'lev_card_del':
        $i = lev_card_idx($d, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { lev_unlock(); fail('Nincs ilyen lap.', 404); }
        if ($d['cards'][$i]['status'] === 'sending') { lev_unlock(); fail('Küldés közben nem törölhető – előbb állítsd meg.'); }
        if ($d['cards'][$i]['img']) { @unlink(LEV_IMG_DIR . '/' . $d['cards'][$i]['img']); }
        array_splice($d['cards'], $i, 1); $msg = 'Lap törölve.';
        break;
    case 'lev_test':   /* próbalevél egy címre (alapból a tulajdonosnak) */
        $i = lev_card_idx($d, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { lev_unlock(); fail('Nincs ilyen lap.', 404); }
        $to = lev_norm_email(isset($P['to']) ? $P['to'] : ''); if ($to === '') { lev_unlock(); fail('Adj meg egy e-mail-címet a próbához.', 400, 'to'); }
        $nm = isset($d['contacts'][$to]) ? $d['contacts'][$to]['name'] : 'Kucsera Balázs';
        list($ok, $m) = lev_send_one($d, $d['cards'][$i], array('email' => $to, 'name' => $nm));
        lev_unlock();
        if (!$ok) { fail('A próbalevél nem ment ki: ' . $m); }
        out(array('ok' => true, 'message' => 'Próbalevél elküldve ide: ' . $to . '. Nézd meg a beérkezők és a spam mappát is.') + lev_public($d));
    case 'lev_preview':   /* a levél HTML-je az admin előnézetéhez (a kép a lapé) */
        $i = lev_card_idx($d, isset($P['id']) ? (string) $P['id'] : ''); lev_unlock(); if ($i < 0) { fail('Nincs ilyen lap.', 404); }
        $first = null; foreach ($d['contacts'] as $e => $c) { if (empty($c['unsub']) && lev_name_for($c + array('email' => $e)) !== '') { $first = $c + array('email' => $e); break; } }
        list($txt, $html, $imgf, $unsub, $parts) = lev_compose($d, $d['cards'][$i], $first ?: array('email' => 'vendeg@example.com', 'name' => 'Minta Vendég'));
        foreach ($parts as $pt) { $html = str_replace('cid:' . $pt[0] . '@zephyr', 'data:' . $pt[1] . ';base64,' . base64_encode($pt[2]), $html); }
        out(array('html' => $html, 'to' => $first ? $first['email'] : ''));
    case 'lev_start':   /* küldés indítása (most vagy időzítve) – a sor a pillanatnyi aktív címlistából épül */
        $i = lev_card_idx($d, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { lev_unlock(); fail('Nincs ilyen lap.', 404); }
        $c = &$d['cards'][$i];
        if (trim($c['subject']) === '' || (trim($c['text']) === '' && empty($c['img']))) { unset($c); lev_unlock(); fail('A laphoz tárgy és kép vagy szöveg kell.'); }
        if ($c['status'] === 'draft' || $c['status'] === 'done') {
            $q = array(); foreach ($d['contacts'] as $e => $x) { if (empty($x['unsub']) && !isset($c['sent'][$e])) { $q[] = $e; } }
            if (!$q) { unset($c); lev_unlock(); fail('Nincs kinek küldeni (üres a címlista, vagy már mindenki megkapta).'); }
            shuffle($q); $c['queue'] = $q;   /* vegyes sorrend: ne egy szolgáltató (pl. gmail) címei menjenek egymás után */
        }
        $at = isset($P['start_at']) ? (int) $P['start_at'] : 0; $c['start_at'] = $at > time() ? $at : time();
        $c['status'] = 'sending'; $c['pause_reason'] = '';
        $n = count($c['queue']); $hours = $n / max(1, (int) $d['cfg']['per_hour']);
        $msg = ($at > time() ? 'Időzítve: ' . date('Y.m.d. H:i', $at) . '. ' : 'A küldés elindult. ') . "{$n} levél, óránként legfeljebb " . (int) $d['cfg']['per_hour']
            . (!empty($d['cfg']['day_plan']) ? ', naponta ' . str_replace(',', ', ', $d['cfg']['day_plan']) . ' (az utolsó szám ismétlődik)' : ' – nagyjából ' . (round($hours * 10) / 10) . ' óra') . '.';
        unset($c);
        break;
    case 'lev_pause':
        $i = lev_card_idx($d, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { lev_unlock(); fail('Nincs ilyen lap.', 404); }
        if ($d['cards'][$i]['status'] === 'sending') { $d['cards'][$i]['status'] = 'paused'; $d['cards'][$i]['pause_reason'] = 'Megállítva.'; } $msg = 'A küldés megállt. A „Folytatás” gombbal onnan megy tovább, ahol abbahagyta.';
        break;
    case 'lev_retry':   /* a hibás címek újra a sorba */
        $i = lev_card_idx($d, isset($P['id']) ? (string) $P['id'] : ''); if ($i < 0) { lev_unlock(); fail('Nincs ilyen lap.', 404); }
        $n = count($d['cards'][$i]['fail']); $d['cards'][$i]['queue'] = array_merge($d['cards'][$i]['queue'], array_keys($d['cards'][$i]['fail'])); $d['cards'][$i]['fail'] = array();
        if ($n && $d['cards'][$i]['status'] === 'done') { $d['cards'][$i]['status'] = 'paused'; } $msg = $n . ' cím újra a sorban.';
        break;
    case 'lev_run':   /* a nyitott admin is viszi a sort */
        lev_save($d); lev_unlock(); $t = lev_tick(1); $d = lev_load();
        out(array('ok' => true, 'tick' => $t) + lev_public($d));
    default: lev_unlock(); fail('Ismeretlen kérés.', 404);
    }
    lev_save($d); lev_unlock();
    out(array('ok' => true, 'message' => $msg) + $extra + lev_public($d));
}
