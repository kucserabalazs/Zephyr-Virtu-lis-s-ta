<?php
/* =====================================================================================================
   PROGRAMAJÁNLÓ – BŐVÍTÉS (2026-12-11)
   1) OLDAL-LEOLVASÓ: ha egy forrás nem gépi lista (iCal / RSS / WordPress-eseménynaptár), hanem egy
      sima weboldal (pl. egy önkormányzat „Programok” oldala), a rendszer magától kiveszi belőle a programokat:
        a) a weboldalba ágyazott, keresőknek szóló eseményadatból (schema.org Event – JSON-LD vagy microdata);
        b) az oldal fejlécében megadott naptár- vagy hírcsatorna-linkről (automatikus felderítés);
        c) WordPress „The Events Calendar” oldalnál a beépített eseménylistájáról;
        d) ha egyik sincs: a programlista szerkezetéből (cím-link + mellette álló magyar dátum).
      Az oldalról kiolvasott programból csak a tényadatok kerülnek át (cím, dátum, időpont, helyszín, település,
      link a forrás oldalára) – a leírást és a képet nem másoljuk át (szerzői jog); a vendég a linken olvashat tovább.
   2) PROGRAM-BEKÜLDÉS: helyi szervezők beküldhetik a programjukat; csak a tulajdonos jóváhagyása után jelenik meg.
      A beküldő elérhetősége csak a döntésig marad meg (utána törlődik).
   A függvényeket az index.php hívja (ev_import_feed, illetve az ev_submit / ev_pending_decide / ev_feed_test útvonal).
   ===================================================================================================== */

const EV_HU_MONTHS = array('január' => 1, 'januar' => 1, 'jan' => 1, 'február' => 2, 'februar' => 2, 'febr' => 2, 'feb' => 2, 'március' => 3, 'marcius' => 3, 'márc' => 3, 'marc' => 3, 'már' => 3,
    'április' => 4, 'aprilis' => 4, 'ápr' => 4, 'apr' => 4, 'május' => 5, 'majus' => 5, 'máj' => 5, 'maj' => 5, 'június' => 6, 'junius' => 6, 'jún' => 6, 'jun' => 6,
    'július' => 7, 'julius' => 7, 'júl' => 7, 'jul' => 7, 'augusztus' => 8, 'aug' => 8, 'szeptember' => 9, 'szept' => 9, 'szep' => 9, 'október' => 10, 'oktober' => 10, 'okt' => 10,
    'november' => 11, 'nov' => 11, 'december' => 12, 'dec' => 12);

/* hónapnevek egy reguláris kifejezésbe (a hosszabb név előbb, hogy a „júl” ne vágja el a „július”-t) */
function ev_hu_month_re() {
    static $re = null;
    if ($re === null) { $k = array_keys(EV_HU_MONTHS); usort($k, function ($a, $b) { return mb_strlen($b) - mb_strlen($a); }); $re = implode('|', array_map(function ($x) { return preg_quote($x, '/'); }, $k)); }
    return $re;
}
/* év nélküli dátum: az idei, vagy ha az már több mint 30 napja elmúlt, a jövő évi */
function ev_ymd($y, $m, $d, $today) {
    $m = (int) $m; $d = (int) $d;
    if ($m < 1 || $m > 12 || $d < 1 || $d > 31) { return ''; }
    if (!$y) { $y = (int) substr($today, 0, 4); if (sprintf('%04d-%02d-%02d', $y, $m, $d) < add_days($today, -30)) { $y++; } }
    if (!checkdate($m, $d, (int) $y)) { return ''; }
    return sprintf('%04d-%02d-%02d', $y, $m, $d);
}
/* Magyar dátumok egy szövegben. Felismeri: 2026.07.21. · 2026. 07. 21. · 2026-07-21 · 2026. július 21. · július 21. · júl. 21.
   és a tartományokat: 2026.07.16. - 2026.07.18. · 2026.07.16–18. · július 16–18. · július 30. – augusztus 2.
   Visszaad: [ ['from'=>..., 'to'=>..., 'time'=>..., 'pos'=>...], ... ] a szövegbeli sorrendben. */
function ev_hu_dates($s, $today) {
    $out = array(); $mr = ev_hu_month_re(); $dash = '\s*(?:-|–|—|\.\.)\s*';
    $s = preg_replace('/\s+/u', ' ', (string) $s);
    /* 1) számos: 2026.07.16. [- [2026.]07.18. | - 18.] */
    if (preg_match_all('/\b(20\d\d)\s*[.\-\/]\s*(\d{1,2})\s*[.\-\/]\s*(\d{1,2})\b\.?(?:\s*\([^)]{2,12}\))?(?:' . $dash . '(?:(?:(20\d\d)\s*\.\s*)?(\d{1,2})\s*\.\s*)?(\d{1,2})\b\.?)?/u', $s, $mm, PREG_SET_ORDER | PREG_OFFSET_CAPTURE)) {
        foreach ($mm as $m) {
            $from = ev_ymd($m[1][0], $m[2][0], $m[3][0], $today); if ($from === '') { continue; }
            $to = '';
            if (isset($m[6]) && $m[6][0] !== '') { $to = ev_ymd(isset($m[4]) && $m[4][0] !== '' ? $m[4][0] : $m[1][0], isset($m[5]) && $m[5][0] !== '' ? $m[5][0] : $m[2][0], $m[6][0], $today); if ($to !== '' && $to < $from) { $to = ''; } }
            $out[] = array('from' => $from, 'to' => $to, 'pos' => $m[0][1], 'end' => $m[0][1] + strlen($m[0][0]));
        }
    }
    /* 2) hónapnévvel: [2026.] július 16. [– [augusztus] 18.] */
    if (preg_match_all('/(?:\b(20\d\d)\s*\.?\s*)?\b(' . $mr . ')\.?\s*(\d{1,2})\b\.?(?:\s*\([^)]{2,12}\))?(?:' . $dash . '(?:(' . $mr . ')\.?\s*)?(\d{1,2})\b\.?)?/iu', $s, $mm, PREG_SET_ORDER | PREG_OFFSET_CAPTURE)) {
        foreach ($mm as $m) {
            $mon = EV_HU_MONTHS[mb_strtolower($m[2][0])]; $y = isset($m[1]) && $m[1][0] !== '' ? $m[1][0] : 0;
            $from = ev_ymd($y, $mon, $m[3][0], $today); if ($from === '') { continue; }
            $to = '';
            if (isset($m[5]) && $m[5][0] !== '') { $mon2 = isset($m[4]) && $m[4][0] !== '' ? EV_HU_MONTHS[mb_strtolower($m[4][0])] : $mon; $to = ev_ymd(substr($from, 0, 4), $mon2, $m[5][0], $today); if ($to !== '' && $to < $from) { $to = ev_ymd((int) substr($from, 0, 4) + 1, $mon2, $m[5][0], $today); } }
            $dupe = false; foreach ($out as $o) { if ($m[0][1] < $o['end'] && $m[0][1] + strlen($m[0][0]) > $o['pos']) { $dupe = true; break; } }
            if (!$dupe) { $out[] = array('from' => $from, 'to' => $to, 'pos' => $m[0][1], 'end' => $m[0][1] + strlen($m[0][0])); }
        }
    }
    usort($out, function ($a, $b) { return $a['pos'] - $b['pos']; });
    /* időpont a dátum után (legfeljebb 40 karakteren belül): 19:00 · 19.00 óra · 19 órától */
    foreach ($out as $i => $o) {
        $tail = substr($s, $o['end'], 100); $out[$i]['time'] = '';
        if (preg_match('/^.{0,70}?\b([01]?\d|2[0-3])\s*[:.]\s*([0-5]\d)\b(?!\s*\.\s*\d)/u', $tail, $t) && (strpos($t[0], ':') !== false || preg_match('/^\s*(óra|h\b)/u', substr($tail, strlen($t[0]))))) { $out[$i]['time'] = sprintf('%02d:%02d', $t[1], $t[2]); }
        elseif (preg_match('/^.{0,70}?\b([01]?\d|2[0-3])\s*órá(tól|kor)/u', $tail, $t)) { $out[$i]['time'] = sprintf('%02d:00', $t[1]); }
    }
    return $out;
}
function ev_abs_url($href, $base) {
    $href = trim(html_entity_decode((string) $href, ENT_QUOTES, 'UTF-8'));
    if ($href === '' || $href[0] === '#' || preg_match('#^(javascript|mailto|tel):#i', $href)) { return ''; }
    if (preg_match('#^https?://#i', $href)) { return $href; }
    $p = parse_url($base); if (!$p || empty($p['host'])) { return ''; }
    $root = (isset($p['scheme']) ? $p['scheme'] : 'https') . '://' . $p['host'] . (isset($p['port']) ? ':' . $p['port'] : '');
    if (substr($href, 0, 2) === '//') { return (isset($p['scheme']) ? $p['scheme'] : 'https') . ':' . $href; }
    if ($href[0] === '/') { return $root . $href; }
    $dir = isset($p['path']) ? preg_replace('#/[^/]*$#', '/', $p['path']) : '/';
    return $root . $dir . $href;
}
/* egy elem szövege úgy, hogy a belső elemek közé szóköz kerüljön (a „Gyerekhajó</h3><p>júl. 3.” ne olvadjon össze) */
function ev_ntext($n) {
    $p = array(); foreach ((new DOMXPath($n->ownerDocument))->query('.//text()', $n) as $t) { $p[] = $t->nodeValue; }
    return trim(preg_replace('/\s+/u', ' ', implode(' ', $p)));
}
function ev_txt($s) { return trim(preg_replace('/\s+/u', ' ', html_entity_decode(strip_tags((string) $s), ENT_QUOTES, 'UTF-8'))); }
/* ISO dátum (schema.org) → [nap, időpont], magyar idő szerint */
function ev_iso($v) {
    $v = trim((string) $v); if ($v === '') { return array('', ''); }
    if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $v)) { return array($v, ''); }
    try { $d = new DateTime($v); $d->setTimezone(new DateTimeZone('Europe/Budapest')); } catch (Exception $e) { return array('', ''); }
    $tm = $d->format('H:i'); return array($d->format('Y-m-d'), $tm === '00:00' ? '' : $tm);
}
function ev_dom($body) {
    if (!class_exists('DOMDocument')) { return null; }
    $doc = new DOMDocument(); $prev = libxml_use_internal_errors(true);
    $ok = $doc->loadHTML('<?xml encoding="UTF-8">' . $body, LIBXML_NONET | LIBXML_NOWARNING | LIBXML_NOERROR);
    libxml_clear_errors(); libxml_use_internal_errors($prev);
    return $ok ? $doc : null;
}
/* a) schema.org Event – JSON-LD */
function ev_from_jsonld($doc, $base) {
    $out = array(); $xp = new DOMXPath($doc);
    $walk = function ($n) use (&$walk, &$out, $base) {
        if (!is_array($n)) { return; }
        if (isset($n['@graph'])) { $walk($n['@graph']); }
        if (isset($n['itemListElement'])) { foreach ((array) $n['itemListElement'] as $li) { $walk(is_array($li) && isset($li['item']) ? $li['item'] : $li); } }
        $t = isset($n['@type']) ? implode(' ', (array) $n['@type']) : '';
        if ($t !== '' && preg_match('/Event|Festival/i', $t) && !empty($n['name']) && !empty($n['startDate'])) {
            list($f, $tm) = ev_iso($n['startDate']); list($to) = ev_iso(isset($n['endDate']) ? $n['endDate'] : '');
            $loc = isset($n['location']) ? $n['location'] : array(); if (isset($loc[0])) { $loc = $loc[0]; }
            $place = is_array($loc) ? ev_txt(isset($loc['name']) ? $loc['name'] : '') : ev_txt($loc);
            $adr = is_array($loc) && isset($loc['address']) ? $loc['address'] : '';
            $town = is_array($adr) ? ev_txt(isset($adr['addressLocality']) ? $adr['addressLocality'] : '') : '';
            if (is_string($adr) && $adr !== '') { $place = trim($place . ($place ? ', ' : '') . ev_txt($adr)); }
            $off = isset($n['offers']) ? $n['offers'] : array(); if (isset($off[0])) { $off = $off[0]; }
            $price = is_array($off) && isset($off['price']) && $off['price'] !== '' ? ((string) $off['price'] === '0' ? '0' : $off['price'] . ' ' . (isset($off['priceCurrency']) ? $off['priceCurrency'] : 'Ft')) : '';
            $st = isset($n['eventStatus']) ? (string) $n['eventStatus'] : '';
            $u = ev_abs_url(isset($n['url']) ? (is_array($n['url']) ? reset($n['url']) : $n['url']) : '', $base);
            if ($f !== '') { $out[] = array('title' => ev_txt($n['name']), 'from' => $f, 'to' => $to !== $f ? $to : '', 'time' => $tm, 'place' => $place, 'town' => $town, 'url' => $u ? $u : $base,
                'price' => trim((string) $price), 'ext' => 'ld-' . substr(sha1(($u ? $u : $base) . '|' . $f . '|' . ev_txt($n['name'])), 0, 16), 'status' => stripos($st, 'Cancel') !== false ? 'CANCELLED' : ''); }
            return;
        }
        foreach ($n as $k => $v) { if (is_array($v) && !in_array($k, array('location', 'offers', '@graph', 'itemListElement'), true)) { $walk($v); } }
    };
    foreach ($xp->query('//script[@type="application/ld+json"]') as $sc) {
        $j = json_decode(trim($sc->textContent), true);
        if ($j === null) { $j = json_decode(preg_replace('/[\x00-\x1F]+/', ' ', trim($sc->textContent)), true); }
        $walk($j);
    }
    return $out;
}
/* a) schema.org Event – microdata */
function ev_from_microdata($doc, $base) {
    $out = array(); $xp = new DOMXPath($doc);
    foreach ($xp->query('//*[@itemscope][contains(@itemtype,"Event")]') as $it) {
        $p = function ($name) use ($xp, $it) {
            $n = $xp->query('.//*[@itemprop="' . $name . '"]', $it)->item(0); if (!$n) { return ''; }
            foreach (array('content', 'datetime', 'href', 'src') as $a) { if ($n->hasAttribute($a)) { return $n->getAttribute($a); } }
            return ev_txt($n->textContent);
        };
        $name = ev_txt($p('name')); list($f, $tm) = ev_iso($p('startDate')); list($to) = ev_iso($p('endDate'));
        if ($name === '' || $f === '') { continue; }
        $u = ev_abs_url($p('url'), $base);
        $out[] = array('title' => $name, 'from' => $f, 'to' => $to !== $f ? $to : '', 'time' => $tm, 'place' => ev_txt($p('location')), 'town' => ev_txt($p('addressLocality')),
            'url' => $u ? $u : $base, 'ext' => 'md-' . substr(sha1(($u ? $u : $base) . '|' . $f . '|' . $name), 0, 16));
    }
    return $out;
}
/* b) a fejlécben megadott naptár-/hírcsatorna-linkek, c) WordPress-eseménynaptár beépített listája */
function ev_discover($doc, $body, $base) {
    $c = array(); $xp = new DOMXPath($doc);
    foreach ($xp->query('//link[@rel="alternate"][@href]') as $l) {
        $ty = strtolower($l->getAttribute('type')); $h = ev_abs_url($l->getAttribute('href'), $base);
        if ($h === '' || preg_match('#/comments/feed#', $h)) { continue; }
        if ($ty === 'text/calendar') { array_unshift($c, $h); } elseif (preg_match('/rss|atom/', $ty)) { $c[] = $h; }
    }
    foreach ($xp->query('//a[@href]') as $a) { $h = $a->getAttribute('href'); if (preg_match('#(\.ics(\?|$)|[?&]ical=1|webcal://)#i', $h)) { array_unshift($c, ev_abs_url(str_ireplace('webcal://', 'https://', $h), $base)); } }
    if (strpos($body, 'tribe-events') !== false || strpos($body, 'tribe_events') !== false) {
        $p = parse_url($base); array_unshift($c, $p['scheme'] . '://' . $p['host'] . '/wp-json/tribe/events/v1/events?per_page=50');
    }
    return array_slice(array_values(array_unique(array_filter($c))), 0, 3);
}
/* d) a programlista szerkezetéből: egy cím-link, és ugyanabban a kis blokkban (lista-elem, kártya, táblázatsor) egy dátum */
function ev_from_listing($doc, $base, $today) {
    $xp = new DOMXPath($doc);
    foreach ($xp->query('//script|//style|//noscript|//nav|//footer|//form|//select') as $n) { $n->parentNode->removeChild($n); }
    $generic = '/^(tovább|tovabb|részletek|reszletek|bővebben|bovebben|megnézem|jegyek?|jegyvásárlás|program|programok|esemény|események|olvass tovább|tovább olvasom|more|read more|details|info|»|›|>|\d+)$/iu';
    $cand = array(); $self = preg_replace('/#.*$/', '', $base);
    foreach ($xp->query('//a[@href]') as $a) {
        $href = ev_abs_url($a->getAttribute('href'), $base); if ($href === '' || preg_replace('/#.*$/', '', $href) === $self) { continue; }
        $lt = ev_ntext($a);
        $box = $a->parentNode; $found = null; $depth = 0;
        while ($box && $box instanceof DOMElement && $depth < 7) {
            $bt = ev_ntext($box);
            if (mb_strlen($bt) > 900) { break; }
            $hrefs = array(); foreach ($xp->query('.//a[@href]', $box) as $a2) { $h2 = ev_abs_url($a2->getAttribute('href'), $base); if ($h2 !== '') { $hrefs[preg_replace('/#.*$/', '', $h2)] = 1; } }
            if (count($hrefs) > 2) { break; }   /* a blokkban már más programok linkjei is vannak */
            $ds = ev_hu_dates($bt, $today);
            $uniq = array_unique(array_map(function ($d) { return $d['from']; }, $ds));
            if (count($uniq) > 2) { break; }   /* több program blokkja – már túl nagy */
            if ($ds) { $found = array($box, $bt, $ds[0]); break; }
            $box = $box->parentNode; $depth++;
        }
        if (!$found) { continue; }
        list($box, $bt, $d) = $found;
        $title = $lt;
        if ($title === '' || mb_strlen($title) < 4 || preg_match($generic, $title) || ev_hu_dates($title, $today)) {
            $h = $xp->query('.//h1|.//h2|.//h3|.//h4|.//h5|.//*[contains(@class,"title") or contains(@class,"cim")]', $box)->item(0);
            $title = $h ? ev_ntext($h) : '';
        }
        $title = trim(preg_replace('/\s*\b20\d\d\.\s*\d{1,2}\.\s*\d{1,2}\..*$/u', '', $title));   /* a címbe olvadt dátum levágása */
        if (mb_strlen($title) < 4 || mb_strlen($title) > 160 || preg_match($generic, $title)) { continue; }
        $prev = isset($cand[$href]) ? $cand[$href] : null;
        if ($prev && $prev['len'] <= mb_strlen($bt)) { continue; }
        $cand[$href] = array('title' => $title, 'from' => $d['from'], 'to' => $d['to'], 'time' => $d['time'], 'town' => ev_guess_town($bt, ''), 'place' => '', 'url' => $href,
            'ext' => 'pg-' . substr(sha1($href . '|' . $d['from']), 0, 16), 'len' => mb_strlen($bt));
    }
    $out = array_values($cand); foreach ($out as $i => $o) { unset($out[$i]['len']); }
    /* gyűjtőoldal (sok település programja vegyesen): ha a tételek legalább felénél ott a település neve, a település nélkülieket
       nem soroljuk be találomra a forrás alapértelmezett településéhez – kimaradnak (pl. „További ajánlataink” más megyékből) */
    $withTown = count(array_filter($out, function ($o) { return $o['town'] !== ''; }));
    if ($out && $withTown * 2 >= count($out)) { $out = array_values(array_filter($out, function ($o) { return $o['town'] !== ''; })); }
    return count($out) >= 2 ? $out : array();   /* egyetlen találat egy sima oldalon valószínűleg nem programlista */
}
/* Egy weboldal-forrás teljes feldolgozása. Visszaad: [tételek, formátum-név] */
function ev_parse_html($body, $base, $depth = 0) {
    $today = today(); $doc = ev_dom($body); if (!$doc) { return array(array(), 'Weboldal (a szerveren nincs HTML-feldolgozó)'); }
    $items = array_merge(ev_from_jsonld($doc, $base), ev_from_microdata($doc, $base));
    if ($items) { return array($items, 'Weboldal – beágyazott eseményadat'); }
    if ($depth === 0) {
        foreach (ev_discover($doc, $body, $base) as $u) {
            list($code, $b2) = http_get($u, 10); $t = ltrim((string) $b2); if ($code !== 200 || $t === '') { continue; }
            if (strpos($t, 'BEGIN:VCALENDAR') !== false) { $it = ev_parse_ics($t); if ($it) { return array($it, 'Weboldal → naptárlink'); } }
            elseif ($t[0] === '{' && ($j = json_decode($t, true)) && isset($j['events'])) { $it = ev_parse_tribe($j); if ($it) { return array($it, 'Weboldal → WordPress-eseménynaptár'); } }
            elseif ($t[0] === '<' && stripos(substr($t, 0, 400), '<html') === false) { $it = ev_parse_rss($t); if ($it) { return array($it, 'Weboldal → hírcsatorna'); } }
        }
    }
    $doc = ev_dom($body);
    return array(ev_from_listing($doc, $base, $today), 'Weboldal – programlista leolvasása');
}
function ev_is_html($t) { return (bool) preg_match('/^(<!doctype html|<html|<head|<body|<meta|<!--)/i', ltrim($t)) || stripos(substr($t, 0, 2000), '<html') !== false; }

/* ---------------------------------------------------------- program-beküldés helyi szervezőktől */
function ev_submit_clean($P) {
    $g = function ($k, $max = 200) use ($P) { return clean(isset($P[$k]) ? $P[$k] : '', $max); };
    $e = array('title' => $g('title', 140), 'from' => $g('from', 10), 'to' => $g('to', 10), 'time' => $g('time', 40), 'place' => $g('place', 140), 'town' => $g('town', 60),
        'cat' => in_array($g('cat', 20), EV_CATS, true) ? $g('cat', 20) : 'egyeb', 'url' => $g('url', 400), 'price' => $g('price', 80), 'desc' => clean_ml(isset($P['desc']) ? $P['desc'] : '', 1000),
        'who' => $g('who', 100), 'email' => $g('email', 120), 'phone' => $g('phone', 40));
    if (mb_strlen($e['title']) < 4) { fail('Add meg a program nevét.'); }
    if (!valid_date($e['from']) || $e['from'] < today()) { fail('Adj meg egy mai vagy későbbi kezdő dátumot.'); }
    if ($e['to'] !== '' && (!valid_date($e['to']) || $e['to'] < $e['from'])) { fail('A záró dátum nem lehet a kezdés előtt.'); }
    if ($e['from'] > add_days(today(), 400)) { fail('Legfeljebb egy évre előre lehet programot beküldeni.'); }
    if ($e['place'] === '' && $e['town'] === '') { fail('Add meg a helyszínt vagy a települést.'); }
    if ($e['who'] === '' || !filter_var($e['email'], FILTER_VALIDATE_EMAIL)) { fail('Add meg a neved és egy érvényes e-mail-címet (csak a jóváhagyáshoz kell, nem jelenik meg).'); }
    if ($e['url'] !== '' && !preg_match('#^https?://#i', $e['url'])) { $e['url'] = 'https://' . $e['url']; }
    if (empty($P['ok'])) { fail('A beküldéshez el kell fogadnod, hogy a program adatai megjelenhetnek az oldalon.'); }
    if ($e['town'] === '') { $e['town'] = ev_guess_town($e['place'] . ' ' . $e['title'], ''); }
    return $e;
}

/* ---------------------------------------------------------- alapértelmezett programforrások (2026-12-11)
   A programturizmus.hu településoldalai (telepules-<település>.html): országos, naponta frissülő
   programgyűjtemény, a Balaton egész térségére, egységes szerkezetben – kézzel ellenőrizve, hogy a rendszer
   ki tudja belőle olvasni a programokat. A listában szereplő 4 település a legközvetlenebb környék
   (Zamárdi és a vele egy irányítószám-körzetben / kompjárattal, autóval legközelebb eső helyek).
   Bármikor bővíthető az admin Programok részén, a „Próba” gombbal kipróbálva. */
function default_ev_feeds() {
    $mk = function ($town, $nev) { return array('id' => bin2hex(random_bytes(5)), 'name' => $nev . ' – programturizmus.hu', 'url' => 'https://www.programturizmus.hu/telepules-' . $town . '.html',
        'town' => '', 'cat' => 'egyeb', 'on' => 1, 'last' => '', 'ok' => null, 'msg' => '', 'count' => 0); };
    /* a 'town' mezőt üresen hagyjuk: a programturizmus.hu oldalak minden programnál megadják a települést,
       így azt magától felismeri (ev_guess_town) – nem kell ráerőltetni egy alapértelmezett települést */
    $t = array('zamardi' => 'Zamárdi', 'siofok' => 'Siófok', 'balatonfoldvar' => 'Balatonföldvár', 'szantod' => 'Szántód',
        'balatonfured' => 'Balatonfüred', 'tihany' => 'Tihany', 'balatonszarszo' => 'Balatonszárszó');   /* 2026-12-11: +Balatonfüred, Tihany, Balatonszárszó */
    return array_map($mk, array_keys($t), array_values($t));
}
