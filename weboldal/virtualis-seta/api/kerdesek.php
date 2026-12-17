<?php
/* =====================================================================================================
   KÉRDEZZE A KAPITÁNYT – a megválaszolatlan vendégkérdések gyűjtése (2026-12-17)
   A kezdőoldal kalózkapitánya ide küldi azt a kérdést, amelyre nem tudott biztos választ adni. A tulajdonos az admin
   „Vendégkérdések” részén látja, így a szótár bővíthető.
   Adatvédelem: se név, se IP-cím, se oldaladat nem kerül mellé; az e-mail-címet, webcímet és a hosszabb számokat
   (telefon, kártya) mentés előtt kitakarjuk; sérülésről, betegségről csak riasztásként, 30 napig marad meg a mondat;
   90 nap után minden kérdés magától törlődik.
   Riasztás (kerdes_riaszt): ha a vendég vészhelyzetet vagy komoly hibát jelez, a tulajdonos azonnal e-mailt kap. A levélben
   az eset fajtája, az idő és a vendég mondata áll (név és IP nélkül; erről az oldal a mező alatt tájékoztat); és az admin „Vendégkérdések” részén is megjelenik,
   30 nap után magától törlődik.
   Végpontok: kerdes_uj (nyilvános, POST: q, lang) · kerdes_riaszt (nyilvános, POST: id, q, lang) · kerdes_lista · kerdes_torol (admin, POST: id | all) · kerdes_latott (admin, POST)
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
    $regi = time() - 90 * 86400; $L = array_values(array_filter($L, function ($x) use ($regi) { return $x['t'] >= (empty($x['r']) ? $regi : time() - 30 * 86400); }));
    $uj = $fn($L);
    if ($uj !== null) {
        $L = array_values($uj); $tmp = KK_DB . '.tmp' . getmypid();
        file_put_contents($tmp, "<?php http_response_code(404); exit; ?>\n" . json_encode($L, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX); @rename($tmp, KK_DB);
    }
    flock($h, LOCK_UN); fclose($h); return $L;
}
function kk_lista($L) { usort($L, function ($a, $b) {   /* elöl a riasztások, a legfrissebb legfelül */
    $ra = empty($a['r']) ? 0 : 1; $rb = empty($b['r']) ? 0 : 1; if ($ra !== $rb) { return $rb - $ra; }
    return !$ra && $b['n'] !== $a['n'] ? $b['n'] - $a['n'] : $b['t'] - $a['t']; }); return $L; }

function kk_route($r, $method, $P) {
    if (strpos($r, 'kerdes_') !== 0) { return; }
    if ($r === 'kerdes_riaszt') {
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $haz = array('tuz' => 'TŰZ vagy füst', 'olajtuz' => 'Konyhai olajtűz', 'gaz' => 'GÁZSZAG', 'co' => 'Szén-monoxid gyanú', 'szikra' => 'Szikrázó, füstölő elektromos hiba', 'bentrekedt' => 'Tűz, füst: bent rekedt valaki',
            'csotores' => 'VÍZ: csőtörés, szivárgás, elzárhatatlan csap', 'nemkapcsol' => 'Nem kapcsolható ki a sütő vagy a főzőlap', 'forrotolto' => 'Túlmelegedő töltő', 'piritofust' => 'Füstölő konyhai készülék', 'rendor' => 'Betörés, lopás vagy támadás');
        $eu = array('cpr', 'csecsemocpr', 'gyerekcpr', 'csecsemotorok', 'felrenyel', 'vizbefult', 'fuldoklikviz', 'vizi', 'eszmeletlen', 'legszomj', 'allergia', 'infarktus', 'stroke', 'gorcsroham', 'cukor', 'alkohol', 'fejserules', 'gerinc', 'verzes', 'targy', 'csonkolas',
            'nyilttores', 'aramutes', 'villam', 'ruhaeg', 'gombelem', 'gyogyszer', 'mergezes', 'szemvegyszer', 'szules', 'autoban', 'baleset', 'mentohivas', 'rosszullet', 'eltunt', 'kiutottfog', 'fertozes', 'hoguta', 'eges', 'kigyo', 'harapas', 'csipes', 'szem', 'beszorult', 'tores', 'vagas', 'kihules', 'panik', 'serules');
        $id = clean(isset($P['id']) ? $P['id'] : '', 20); $isHaz = isset($haz[$id]); if (!$isHaz && !in_array($id, $eu, true)) { out(array('ok' => true, 'kuldve' => false)); }
        $db = db_load(); $szabad = rate_hit($db, 'riaszt-' . $id, 1, 300) && rate_hit($db, 'riaszt', 6, 3600); db_save($db); if (!$szabad) { out(array('ok' => true, 'kuldve' => false)); }
        $mi = $isHaz ? $haz[$id] : ($id === 'eltunt' ? 'ELTŰNT gyerek vagy hozzátartozó' : 'Egészségügyi eset (sérülés, rosszullét vagy életveszély)');
        $mondat = clean(isset($P['q']) ? $P['q'] : '', 300); $lang = substr(preg_replace('/[^a-z]/', '', strtolower(isset($P['lang']) ? (string) $P['lang'] : 'hu')), 0, 3);
        kk_muvelet(function ($L) use ($mi, $mondat, $lang) {
            if (count($L) >= 500) { usort($L, function ($a, $b) { return $b['t'] - $a['t']; }); $L = array_slice($L, 0, 499); }
            $k = bin2hex(random_bytes(6)); $L[] = array('id' => $k, 'q' => $mondat, 'k' => 'r:' . $k, 'lang' => $lang, 'n' => 1, 't' => time(), 'r' => $mi, 'o' => 0); return $L;
        });
        $s = $db['settings']; $cim = !empty($s['notify_email']) ? $s['notify_email'] : zb_admin_email(); $mikor = (new DateTime('now', new DateTimeZone('Europe/Budapest')))->format('Y.m.d. H:i');
        $ok = send_mail($s, $cim, 'RIASZTÁS – ' . $mi, "A weboldal kapitányánál valaki vészhelyzetet vagy komoly hibát jelzett.\n\nEset: {$mi}\nIdőpont: {$mikor}\n"
            . 'A vendég mondata: ' . $mondat . "\n"
            . "\nA kapitány megadta a teendőket és a segélyhívó számot, és kérte, hogy a vendég Önt is hívja fel.\nA weboldalon a kérdező névtelen: azt, hogy ki írt és melyik apartmanból, a rendszer nem tudja.\n");
        out(array('ok' => true, 'kuldve' => (bool) $ok));
    }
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
    if ($r === 'kerdes_latott') {
        if ($method !== 'POST') { fail('POST kell.', 405); }
        out(array('ok' => true, 'kerdesek' => kk_lista(kk_muvelet(function ($L) { foreach ($L as &$x) { if (!empty($x['r'])) { $x['o'] = 1; } } unset($x); return $L; }))));
    }
    if ($r === 'kerdes_torol') {
        if ($method !== 'POST') { fail('POST kell.', 405); }
        $id = clean(isset($P['id']) ? $P['id'] : '', 20); $all = !empty($P['all']);
        $L = kk_muvelet(function ($L) use ($id, $all) { return $all ? array_filter($L, function ($x) { return !empty($x['r']); }) : array_filter($L, function ($x) use ($id) { return $x['id'] !== $id; }); });
        out(array('ok' => true, 'message' => $all ? 'A lista kiürítve.' : 'Törölve.', 'kerdesek' => kk_lista($L)));
    }
    fail('Ismeretlen kérés.', 404);
}
