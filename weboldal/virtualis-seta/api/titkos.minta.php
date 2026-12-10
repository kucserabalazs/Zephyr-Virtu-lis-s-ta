<?php
/*
 * MINTA a nem nyilvános alapadatok fájljához. Ez a minta NEM tartalmaz valódi adatot.
 * Az igazi fájl helye a szerveren: virtualis-seta/api/data/titkos.php  (a data mappa kívülről nem érhető el, és a GitHubra nem kerül fel).
 *
 *  initial_hash  – az első belépési jelszó kivonata (PHP: password_hash('jelszó', PASSWORD_DEFAULT));
 *                  a vendéglinkek (programajánló, fizetés, adatlap) aláírása is erre épül – ha megváltozik, a már kiküldött linkek érvénytelenek
 *  admin_email   – a tulajdonos címe: ide megy a belépési ellenőrzőkód
 *  email, notify_email – az első indítás alapértékei (utána a Beállításokban módosíthatók)
 *  ical          – a Szállás.hu / Airbnb naptár-exportlinkek alapértékei (utána: Beállítások → Naptárszinkron)
 */
http_response_code(404);
return array(
    'link_seed' => '',   /* a vendéglinkek aláírásának titkos alapja: 64 véletlen karakter; ha megváltozik, a már kiküldött linkek érvénytelenek */
    'initial_hash' => '',
    'admin_email' => 'tulajdonos@example.com',
    'email' => 'info@example.com',
    'notify_email' => 'tulajdonos@example.com',
    'ical' => array(
        /* 'korvett' => array('szallas' => 'https://…', 'airbnb' => 'https://…'), */
    ),
);
