<?php
/* =====================================================================================================
   KÉRDEZZE A KAPITÁNYT – a megválaszolatlan vendégkérdések gyűjtése (2026-12-17)
   A kezdőoldal kalózkapitánya ide küldi azt a kérdést, amelyre nem tudott biztos választ adni. A tulajdonos az admin
   „Vendégkérdések” részén látja, így a szótár bővíthető.
   Adatvédelem: se név, se IP-cím, se oldaladat nem kerül mellé; az e-mail-címet, webcímet és a hosszabb számokat
   (telefon, kártya) mentés előtt kitakarjuk; sérülésről, betegségről szóló kérdést a weboldal el sem küld;
   90 nap után minden kérdés magától törlődik.
   Végpontok: kerdes_uj (nyilvános, POST: q, lang) · kerdes_lista · kerdes_torol (admin, POST: id | all)
   ===================================================================================================== */
const KK_DB = ZB_DATA_DIR . '/kerdesek.php';

function kk_tisztit($q) {
    $q = clean($q, 140);
    $q = preg_replace('/[^\s@]+@[^\s@]+/u', '[e-mail]', $q);
    $q = preg_replace('#(https?://|www\.)\S+#iu', '[link]', $q);
    $q = preg_replace('/\+?\d(?:[\s\-\/().]*\d){6,}/u', '[szám]', $q);
    return trim($q);
}
/* zárolt olvasás–írás; $fn a listát kapja és a módosítottat adja vissza (null: nincs írás) */
function kk_muvelet($fn) {
    if (!is_dir(ZB_DATA_DIR)) { @mkdir(ZB_DATA_DIR, 0750, true); }
    $h = @fopen(ZB_DATA_DIR . '/kerdesek.lock', 'c'); if (!$h) { fail('A mentés most nem sikerült.', 500); }
    flock($h, LOCK_EX); $L = array();
    if (is_file(KK_DB)) { $raw = (string) @file_get_contents(KK_DB); $p = strpos($raw, "\n"); $L = json_decode($p === false ? '' : substr($raw, $p + 1), true); if (!is_array($L)) { $L = array(); } }
    $regi = time() - 90 * 86400; $L = array_values(array_filter($L, function ($x) use ($regi) { return $x['t'] >= $regi; }));
    $uj = $fn($L);
    if ($uj !== null) {
        $L = array_values($uj); $tmp = KK_DB . '.tmp' . getmypid();
        file_put_contents($tmp, "<?php http_response_code(404); exit; ?>\n" . json_encode($L, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX); @rename($tmp, KK_DB);
    }
    flock($h, LOCK_UN); fclose($h); return $L;
}
function kk_lista($L) { usort($L, function ($a, $b) { return $b['n'] !== $a['n'] ? $b['n'] - $a['n'] : $b['t'] - $a['t']; }); return $L; }

function kk_route($r, $method, $P) {
    if (strpos($r, 'kerdes_') !== 0) { return; }
    if ($r === 'kerdes_uj') {
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $q = kk_tisztit(isset($P['q']) ? $P['q'] : ''); if (mb_strlen($q) < 3) { out(array('ok' => true)); }
        $db = db_load(); $szabad = rate_hit($db, 'kerdes', 20, 3600); db_save($db); if (!$szabad) { out(array('ok' => true)); }
        $lang = preg_replace('/[^a-z]/', '', strtolower(isset($P['lang']) ? (string) $P['lang'] : '')); $lang = $lang === '' ? 'hu' : substr($lang, 0, 3);
        $kulcs = trim(preg_replace('/[^\p{L}\p{N}]+/u', ' ', mb_strtolower($q)));
        kk_muvelet(function ($L) use ($q, $lang, $kulcs) {
            foreach ($L as &$x) { if ($x['k'] === $kulcs) { $x['n']++; $x['t'] = time(); return $L; } } unset($x);
            if (count($L) >= 500) { usort($L, function ($a, $b) { return $b['t'] - $a['t']; }); $L = array_slice($L, 0, 499); }
            $L[] = array('id' => bin2hex(random_bytes(6)), 'q' => $q, 'k' => $kulcs, 'lang' => $lang, 'n' => 1, 't' => time()); return $L;
        });
        out(array('ok' => true));
    }
    $db = db_load(); require_admin($db); db_save($db);   /* innentől csak belépve */
    if ($r === 'kerdes_lista') { out(array('ok' => true, 'kerdesek' => kk_lista(kk_muvelet(function ($L) { return $L; })))); }
    if ($r === 'kerdes_torol') {
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $id = clean(isset($P['id']) ? $P['id'] : '', 20); $all = !empty($P['all']);
        $L = kk_muvelet(function ($L) use ($id, $all) { return $all ? array() : array_filter($L, function ($x) use ($id) { return $x['id'] !== $id; }); });
        out(array('ok' => true, 'message' => $all ? 'A lista kiürítve.' : 'Törölve.', 'kerdesek' => kk_lista($L)));
    }
    fail('Ismeretlen kérés.', 404);
}
