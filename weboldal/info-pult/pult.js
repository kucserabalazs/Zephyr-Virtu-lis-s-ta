// Információs pult – a kalózkapitány helye a weboldalon.
// Egyetlen beillesztett sorból indul; a kérdéseket a weboldal meglévő kérdezője (kaloz-szekcio) válaszolja meg.
import {SZ, BESZED} from './nyelv.js';
import KERD from './kerdesek.js';
const ALAP = new URL('./', import.meta.url).href, S = document.getElementById('infopult'), $ = i => document.getElementById(i);
const el = (t, o = {}, ...g) => { const e = Object.assign(document.createElement(t), o); e.append(...g); return e; };
const kep = (n, o = {}) => el('img', Object.assign({src: ALAP + 'kep/' + n + '.webp', alt: '', decoding: 'async', draggable: false}, o));
const hely = (e, x, y, w, h) => { e.style.cssText += `;--x:${x};--y:${y};--w:${w};--h:${h}`; return e; };
const NYUGI = matchMedia('(prefers-reduced-motion: reduce)').matches;
// [kulcs, felirat sorszáma, téma és kérdés a kapitány tudástárában, kattintható terület, felirat helye, magyar cím, magyar mondat, plusz gombok]
const T = [
  ['kerdez', 1, null, [442, 425, 92, 120], [443, 469], 'Kérdezzen bátran!', 'Csengetett? Már itt is vagyok! Írja be a kérdését, vagy válasszon ezek közül.'],
  ['programok', 2, ['korny', 'kornyek'], [535, 415, 88, 140], [533, 469], 'Programok', 'Húzzon egy sorszámot, és már mutatom is a környék friss programjait!', '#rendezvenyek'],
  ['felszereles', 3, ['apt', 'felszereles'], [644, 408, 108, 155], [641, 469], 'Mi van az apartmanban?', 'Teljes konyha, klíma, tévé, wifi, hajszárító, ágynemű, törölköző és még sok más. A felszerelési jegyzékben apartmanonként mindent megtalál.'],
  ['kapcsolat', 4, ['erk', 'korai'], [747, 408, 96, 155], [748, 469], 'Hívjon minket!', 'A házigazdát ezen a számon éri el: +36 20 536 3120. Ha én venném fel, csak annyit hallana: ahoj!'],
  ['idojaras', 5, ['part', 'vihar'], [840, 415, 86, 140], [840, 469], 'Időjárás és biztonság', 'Ha villogni kezd a viharjelző, kérem, induljon azonnal a part felé. Másodfokú jelzésnél fürdeni és vízre szállni is tilos.'],
  ['seta', 6, ['jatek', 'seta'], [933, 404, 98, 165], [932, 469], 'Nézzen körül!', 'Kukkantson bele a távcsövembe: az egész házat bejárhatja vele, mielőtt útnak indul!'],
  ['foglalas', 7, ['fogl', 'foglalas'], [444, 553, 94, 124], [444, 597], 'Foglalás', 'Válassza ki az érkezés és a távozás napját, a vendégek számát és az apartmant. A szabad apartmant azonnal lefoglalhatja. Egyszerűbb, mint horgonyt vetni!'],
  ['apartmanok', 8, ['apt', 'apartmanok'], [541, 553, 94, 124], [541, 597], 'Apartmanok'],
  ['erkezes', 9, ['erk', 'ido'], [638, 553, 94, 124], [638, 597], 'Érkezés és távozás'],
  ['fizetes', 10, ['fiz', 'fizetes'], [736, 553, 94, 124], [736, 597], 'Fizetés'],
  ['szolg', 11, ['part', 'bicikli'], [833, 553, 94, 124], [833, 597], 'Szolgáltatások', 'A kerékpárok és a SUP-ok az udvar hátsó részében várják, és ingyen használhatja őket. Amíg a hajóm horgonyon pihen, én is tekerek egyet!', '#szolgaltatasok'],
  ['kornyek', 12, ['korny', 'kornyek'], [930, 553, 94, 124], [930, 597], 'A környék'],
  ['jatek', 13, ['jatek', 'jatekok'], [232, 466, 262, 200], null, 'Stégjátékok', 'Ők ketten a stégjátékokra várnak. Álljon be mögéjük a sorba, vagy kezdje el rögtön!']];

function epit() {
  S.classList.add('ip'); let sz = SZ(document.documentElement.lang), akt = null; const HU = () => document.documentElement.lang === 'hu' || !document.documentElement.lang;
  const css = el('link', {rel: 'stylesheet', href: ALAP + 'pult.css'}), kesz = new Promise(r => { css.onload = css.onerror = r; }); document.head.append(css);
  const lap = $('zksHely') || el('div', {id: 'zksHely'}); lap.className = 'ip-lap';
  const cn = (c, w, h) => { const k = el('canvas', {className: 'ip-p', width: w, height: h}); k.setAttribute('aria-hidden', 'true'); return k; };
  const viz = hely(cn('viz', 1916 * 1.5, 220 * 1.5), 0, 200, 1916, 220), toll = hely(cn('toll', 400 * 2, 270 * 2), 40, 320, 400, 270);
  const lemez = el('div', {className: 'ip-lemez'}), elo = el('div', {className: 'ip-teli ip-elo'}), jelzo = el('div', {className: 'ip-jelzo', hidden: true}, el('span'), el('i')), tabla = hely(el('h2', {className: 'ip-p ip-tabla', id: 'ipCim'}), 475, 131, 396, 60);
  const ablak = hely(el('div', {className: 'ip-p ip-ablak'}, kep('lepel')), 1230, 113, 590, 560), vasz = hely(kep('vaszon', {className: 'ip-p ip-vasz'}), 1230, 30, 590, 625), folt = [hely(kep('folt-b', {className: 'ip-p ip-folt'}), 1245, 118, 58, 50), hely(kep('folt-j', {className: 'ip-p ip-folt'}), 1750, 113, 50, 52)];
  const kot = [1381, 1516, 1672].map((x, i) => { const k = hely(el('div', {className: 'ip-p ip-kot'}), x - 17, 96 - i * 3, 34, 148); k.style.backgroundImage = `url(${ALAP}kep/kotelek.webp)`; k.style.backgroundPosition = i * 50 + '% 0'; return k; });
  const hatter = kep('hatter', {className: 'ip-teli', alt: 'Információs pult naplementében, háttérben Szigliget és Badacsony'}); hatter.srcset = `${ALAP}kep/hatter-kicsi.webp 1916w, ${ALAP}kep/hatter.webp 3832w`; hatter.sizes = '(max-width: 899px) 234vw, 100vw';
  const cimkek = [], fenyek = {}, gombok = el('nav', {className: 'ip-gombok'});
  for (const t of T) {
    const f = hely(el('div', {className: 'ip-feny'}), t[0] === 'jatek' ? 270 : t[3][0], t[4] && t[4][1] > 500 ? 538 : t[3][1] - 14, t[0] === 'jatek' ? 230 : 118, 0); f.dataset.k = t[0]; fenyek[t[0]] = f;
    if (t[4]) { const c = hely(el('div', {className: 'ip-cimke' + (t[4][1] > 500 ? ' also' : '')}), t[4][0], t[4][1], 0, 0); c._i = t[1]; c._max = t[4][1] > 500 ? 95 : 92; cimkek.push(c); }
    const b = hely(el('button', {type: 'button'}, kep('i-' + t[0], {loading: 'lazy'}), el('span')), ...t[3]); b.dataset.k = t[0]; b._i = t[1]; const v = u => f.classList.toggle('be', u || akt === t[0]);
    b.onpointerenter = () => { v(1); if (t[0] === 'jatek') madar && madar.nez(); }; b.onfocus = () => v(1); b.onpointerleave = b.onblur = () => v(0); b.onclick = () => targy(t); gombok.append(b);
  }
  const fugg = hely(kep('fuggony-b', {className: 'ip-p'}), 0, 0, 250, 821);
  lemez.append(hatter, viz, hely(kep('eloter', {className: 'ip-p'}), 0, 200, 1916, 220), ...folt, ablak, ...kot, vasz, hely(kep('logo', {className: 'ip-p ip-logo', alt: 'Zephyr Apartman'}), 575, 46, 200, 74), tabla, ...cimkek, toll, ...Object.values(fenyek), hely(kep('kapitany3', {className: 'ip-p ip-kap', alt: 'A kalózkapitány a hordóján ül', loading: 'lazy'}), 950, 90, 560, 731), elo, fugg, hely(kep('fuggony-j', {className: 'ip-p'}), 1690, 0, 226, 821), jelzo);
  const ujra = el('button', {type: 'button', className: 'ip-ujra', hidden: true}), uz = el('div', {className: 'ip-uzenet', hidden: true}); uz.setAttribute('role', 'status');
  const pult = el('div', {className: 'ip-pult'}, el('div', {className: 'ip-szin'}, lemez), lap, gombok, ujra, uz); S.replaceChildren(pult); S.setAttribute('aria-labelledby', 'ipCim');

  // ---- a meglévő kérdező a vászonra költözik
  const panel = $('zkPanel'), fej = el('h3', {className: 'ip-fej'}); let mik = null, adat = null;
  if (panel) {
    lap.append(panel); panel.hidden = false; panel.removeAttribute('role'); $('zkLap').prepend(fej); const ap = panel.querySelector('.zk-apro'); if (ap) $('zkGorg').append(ap);
    mik = el('button', {type: 'button', className: 'ip-mik', innerHTML: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V22M8.5 22h7"/></svg>'}); $('zkAsk').append(mik); adat = el('p', {className: 'zk-apro ip-adat', textContent: sz[21]}); $('zkGorg').append(adat); diktalas();
    $('zkAsk').addEventListener('submit', () => { panel.classList.remove('ip-targy'); jelol(null); cim(); nyit(); setTimeout(() => szol(tema()), 60); }, true); $('zkIn').addEventListener('input', () => hallja());
    $('zkQs').addEventListener('click', e => { if (e.isTrusted && e.target.closest('button')) { panel.classList.remove('ip-targy'); jelol(null); cim(); szol(tema()); } });
  }
  const tema = () => { const c = $('zkCats').querySelector('[aria-selected="true"]'); return c ? c.dataset.c : 'kerdes'; };
  const cim = s => { fej.textContent = s || ($('zkCim') ? $('zkCim').textContent : sz[1]); };
  function jelol(k) { akt = k; for (const i in fenyek) fenyek[i].classList.toggle('be', i === k); gombok.querySelectorAll('button').forEach(b => b.classList.toggle('be', b.dataset.k === k)); }
  // ---- egy tárgy megnyomása: a tudástár megfelelő kérdése, magyarul a jóváhagyott mondattal
  function targy(t) {
    if (madar && t[0] === 'jatek') madar.lep(); nyit(); jelol(t[0]); szol(t[0]); if (!panel) return;
    if (t[2]) { const c = $('zkCats').querySelector(`[data-c="${t[2][0]}"]`), i = KERD[t[2][1]]; c && c.click(); const b = $('zkQs').querySelector(`[data-i="${i}"]`); b && b.click(); }
    panel.classList.toggle('ip-targy', true); jelol(t[0]); cim(HU() ? t[5] : sz[t[1]]);
    if (!t[2]) { $('zkTxt').textContent = HU() ? t[6] : ($('zkHivas') || {}).textContent || ''; $('zkYou').hidden = true; $('zkAct').textContent = ''; }
    else if (HU() && t[6]) $('zkTxt').textContent = t[6];
    if (t[7] && !$('zkAct').querySelector(`a[href="${t[7]}"]`)) $('zkAct').prepend(el('a', {href: t[7], textContent: HU() && t[0] === 'szolg' ? 'Szolgáltatások' : sz[t[1]]}));
    if (t[0] === 'kapcsolat') { const a = $('zkAct').querySelector('a[href^="tel:"]'); if (a) $('zkAct').prepend(a); }
    if (t[0] === 'kornyek') { const a = $('zkAct').querySelector('a[href="#latnivalok"]'); if (a) $('zkAct').prepend(a); }
    $('zkGorg').scrollTop = 0; if (t[0] === 'kerdez' && !kicsi()) $('zkIn').focus({preventScroll: true}); if (kicsi()) lap.scrollIntoView({behavior: NYUGI ? 'auto' : 'smooth', block: 'start'});
  }
  const kicsi = () => pult.clientWidth < 1100;

  // ---- a vászon legördülése (a jóváhagyott képsor szerint: kötelek kioldva, legördül, a helyére zár)
  let nyilik = false;
  function nyit() {
    if (nyilik) return; nyilik = true; setTimeout(() => hajo && hajo.takar(!kicsi()), 2600); if (NYUGI || kicsi()) { pult.classList.add('ip-nyitva'); return; }
    const kepk = [{transform: 'translateY(-83.8%)', offset: 0, easing: 'cubic-bezier(.5,0,.4,1)'}, {transform: 'translateY(-62%)', offset: .3, easing: 'cubic-bezier(.4,0,.5,1)'}, {transform: 'translateY(-1.48%)', offset: .82, easing: 'ease-out'}, {transform: 'translateY(-2.9%)', offset: .9, easing: 'ease-in'}, {transform: 'translateY(-1.48%)', offset: 1}];
    kot.forEach((k, i) => k.animate([{opacity: 0, transform: 'scaleY(.25)'}, {opacity: 1, transform: 'scaleY(.3)', offset: .06}, {opacity: 1, transform: 'scaleY(1.06)', offset: .24}, {opacity: 1, transform: 'scaleY(1) rotate(1.5deg)', offset: .4}, {opacity: 1, transform: 'scaleY(1) rotate(-1deg)', offset: .75}, {opacity: 0, transform: 'scaleY(1)', offset: 1}], {duration: 2100, delay: i * 70}));
    folt.forEach(f => f.animate([{opacity: 0}, {opacity: 1, offset: .02}, {opacity: 1}], {duration: 2500, delay: 260}));
    const a = ablak.firstChild.animate(kepk, {duration: 1900, delay: 260, fill: 'both'}); a.onfinish = () => { pult.classList.add('ip-nyitva'); vasz.animate([{opacity: 0}, {opacity: 1}], {duration: 320}).onfinish = () => a.cancel(); };
  }

  // ---- diktálás: a böngésző saját, ingyenes beszédfelismerője, az oldal nyelvén; a kimondott kérdést azonnal elküldi
  function diktalas() {
    const BF = window.SpeechRecognition || window.webkitSpeechRecognition, be = $('zkIn'); let hall = null; if (!BF) { mik.hidden = adat.hidden = true; return; } mik.setAttribute('aria-pressed', 'false');
    mik.onclick = () => {
      if (hall) { hall.stop(); return; } const r = hall = new BF(), helyo = be.placeholder; let kesz_ = '', hiba = ''; r.lang = BESZED[document.documentElement.lang] || 'hu-HU'; r.interimResults = true; r.maxAlternatives = 1;
      const vege = () => { hall = null; mik.setAttribute('aria-pressed', 'false'); be.placeholder = helyo; };
      r.onresult = e => { const s = [...e.results].map(x => x[0].transcript).join('').trim(); be.value = s; if (e.results[e.results.length - 1].isFinal) kesz_ = s; }; r.onerror = e => { hiba = e.error; };
      r.onend = () => { vege(); if (kesz_) $('zkAsk').requestSubmit(); else if (/not-allowed|audio-capture/.test(hiba)) uzen(sz[20]); else if (hiba !== 'aborted' && !be.value) uzen(sz[19]); };
      be.value = ''; be.placeholder = sz[18]; mik.setAttribute('aria-pressed', 'true'); try { r.start(); } catch (e) { vege(); }
    };
  }
  let uzT; const uzen = s => { uz.textContent = s; uz.hidden = false; clearTimeout(uzT); uzT = setTimeout(() => { uz.hidden = true; }, 4500); };

  // ---- feliratok az oldal nyelvén
  const illeszt = () => { const u = lemez.clientWidth / 1916; if (!u) return; for (const [e, m] of [...cimkek.map(c => [c, c._max]), [tabla, 390]]) { e.style.setProperty('--k', 1); const w = (e === tabla ? tabla.scrollWidth : e.offsetWidth) / u; if (w > m) e.style.setProperty('--k', (m / w).toFixed(3)); } };
  function nyelv() { sz = SZ(document.documentElement.lang); tabla.textContent = sz[0]; cimkek.forEach(c => { c.textContent = sz[c._i]; }); gombok.querySelectorAll('button').forEach(b => { b.lastChild.textContent = sz[b._i]; b.setAttribute('aria-label', sz[b._i]); }); if (mik) { adat.textContent = sz[21]; mik.title = sz[17]; mik.setAttribute('aria-label', sz[17]); } ujraFel(); if (panel) { panel.classList.remove('ip-targy'); jelol(null); setTimeout(() => cim(), 60); } illeszt(); }
  addEventListener('zephyr-lang', () => setTimeout(nyelv, 30)); kesz.then(() => (document.fonts ? document.fonts.ready : 0)).then(illeszt); new ResizeObserver(illeszt).observe(pult);

  // ---- a belépő jelenet
  const UT = [[0, 0], [1, 100], [2, 500], [3.5, 870], [7.3, 850], [8.17, 600], [8.8, 150], [9.2, 700], [10.2, 400], [11, 300], [12.4, 500], [14.1, 100], [14.6, 160], [15.5, 330], [17, 600], [24, 640], [26, 840], [28, 1000]];
  let kap = null, tolt = null, allapot = 'var', tol = 446, elozo = 0, madar = null, hajo = null; const allit = v => { tol = v; lemez.style.setProperty('--tol', v.toFixed(1)); }, vegtol = () => Math.max(0, Math.min(1916, 1273) - pult.clientWidth * 821 / Math.min(pult.clientWidth, 600));
  function kovet(t) { const i = UT.findIndex(u => u[0] > t), c = i < 0 ? 1000 : i ? UT[i - 1][1] + (UT[i][1] - UT[i - 1][1]) * (t - UT[i - 1][0]) / (UT[i][0] - UT[i - 1][0]) : 0, lat = pult.clientWidth * 821 / Math.min(pult.clientWidth, 600); allit(tol + (Math.max(0, Math.min(vegtol(), c - lat / 2)) - tol) * .09); }
  function ujraFel() { ujra.innerHTML = allapot === 'megy' ? '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M1 2l7 6-7 6zM8 2l7 6-7 6z"/></svg>' : '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 1l12 7-12 7z"/></svg>'; ujra.append(el('span', {textContent: allapot === 'megy' ? sz[15] : sz[14]})); ujra.hidden = allapot === 'tolt' || allapot === 'var'; }
  // a belépő alatt a kapitány a függönyök mögül jön be; ha már ül, széles képernyőn ő van legelöl, a tábla előtt
  function reteg() { const f = allapot === 'kesz' && !kicsi(); elo.classList.toggle('ip-elol', f); if (f && elo.parentNode !== pult) lap.after(elo); else if (!f && elo.parentNode !== lemez) lemez.insertBefore(elo, fugg); }
  function latta() { try { sessionStorage.setItem('ipLatta', '1'); } catch (e) { /* privát mód */ } }
  function helyen() { allapot = 'kesz'; pult.classList.add('ip-all'); allit(vegtol()); reteg(); jelzo.hidden = true; ujraFel(); nyit(); latta(); if (kap) { const k = kap; k.pihen().then(() => { if (kap === k && allapot === 'kesz') { pult.classList.remove('ip-all'); leult(); } }, () => {}); } else if (!NYUGI && !(navigator.connection && navigator.connection.saveData)) eloben(); }

  // ---- a kapitány élete a hordón. Kérdésre magyaráz (közben néha leesik a kampója), a környékhez illő témáknál a térképét és a távcsövét veszi elő.
  //      Ha nem szólnak hozzá, elalszik; ha ilyenkor felébresztik, megriad, leesik a hordóról és visszamászik.
  const TERKEP = new Set(['programok', 'idojaras', 'seta', 'kornyek', 'erkezes', 'korny', 'part']), ELALSZIK = 25;
  let ul = '', kor = 0, csend = 0, szinLat = false, volt_ = 0;   // ul: '' = nincs itt élőben, 'ul', 'jelenet', 'alszik', 'ebred'
  const leult = () => { ul = kap ? 'ul' : ''; csend = 0; pult.classList.remove('ip-ebred'); if (kap) { allit(vegtol()); kap.keszit().then(() => { if (kap && kicsi() && allapot === 'kesz' && ul === 'ul' && kap.vanBelepo) kap.konnyit(); }, () => {}); } };
  const vege = () => { if (allapot === 'kesz') leult(); }, baj = e => { console.error(e); ul = kap ? 'ul' : ''; };
  function hallja() { csend = 0; if (kap && ul === 'alszik') { ul = 'ebred'; pult.classList.add('ip-ebred'); kap.ebreszt(); } }
  function szol(tema) { if (kap && ul === 'ul' && allapot === 'kesz' && szinLat) { const n = TERKEP.has(tema) || kor++ % 2 ? 'terkep' : 'mutogat'; csend = 0; ul = 'jelenet'; kap.jatszd(n, vege).catch(baj); } else hallja(); }
  setInterval(() => { if (kap && ul === 'ul' && allapot === 'kesz' && szinLat && !document.hidden && ++csend >= ELALSZIK) { ul = 'alszik'; kap.elalszik(vege).catch(baj); } }, 1000);
  pult.addEventListener('pointerdown', hallja);
  // leeséskor a madarak is megijednek; keskeny képernyőn a kép követi a kapitányt
  const MJ = [[6.98, 'r', '6'], [7.05, 'h', '6'], [8.3, 'h', '7'], [8.5, 'r', '3']], UA = [[0, 1000], [6.9, 1000], [7.7, 1230], [9.4, 1230], [12.6, 1160], [14.2, 1000], [19, 1000]];
  function kozben(n, t) { if (n === 'alvas') { if (madar) for (const [q, m, f] of MJ) if (volt_ < q && t >= q) madar.kezd(m, f); if (kicsi() && t > 6) { const i = UA.findIndex(u => u[0] > t), c = i < 1 ? 1000 : UA[i - 1][1] + (UA[i][1] - UA[i - 1][1]) * (t - UA[i - 1][0]) / (UA[i][0] - UA[i - 1][0]), l = pult.clientWidth * 821 / Math.min(pult.clientWidth, 600); allit(tol + (Math.max(vegtol(), Math.min(1916 - l, c - l / 2 + 60)) - tol) * (1 - Math.exp(Math.min(0, volt_ - t) * 7.7))); } } volt_ = t; }
  const elveszett = () => { pult.classList.add('ip-all'); pult.classList.remove('ip-ebred'); allit(vegtol()); if (allapot === 'megy') { allapot = 'kesz'; ujraFel(); nyit(); latta(); } const k = kap; kap = tolt = null; ul = ''; try { k && k.felszabadit(); } catch (e) { /* a rajzfelület már nincs meg */ } };
  // visszatérő vendégnél, vagy ha átugorják a belépőt: a kapitány élőben, a belépő adatai nélkül
  async function eloben() { if (tolt || kap) return; try { tolt = import('./kapitany3.js').then(m => m.kapitany(elo, {mappa: ALAP, belepo: false, kozben, elveszett})); const k = await tolt; await k.pihen(); kap = k; if (allapot === 'kesz') { pult.classList.remove('ip-all'); leult(); } } catch (e) { console.error(e); tolt = kap = null; } }

  function idoben(t) { if (allapot !== 'megy') return; if (kicsi()) kovet(t); if (madar) madar.jelenet(elozo, t); elozo = t; if (t > 32.4) nyit(); }
  async function jelenet() {
    if (allapot === 'tolt') return; if (tolt && !kap) await tolt.catch(() => {}); if (kap && !kap.vanBelepo) { kap.felszabadit(); kap = tolt = null; } ul = ''; pult.classList.remove('ip-all', 'ip-ebred'); allapot = 'tolt'; reteg(); ujraFel();
    if (!kap) { jelzo.hidden = false; jelzo.firstChild.textContent = sz[16]; try { tolt = tolt || import('./kapitany3.js').then(m => m.kapitany(elo, {mappa: ALAP, halad: x => { jelzo.lastChild.style.width = x * 100 + '%'; }, idoben, kozben, elveszett, vegen: () => { allapot = 'kesz'; reteg(); ujraFel(); nyit(); latta(); leult(); }})); kap = await tolt; } catch (e) { console.error(e); tolt = null; helyen(); return; } jelzo.hidden = true; if (allapot !== 'tolt') { if (allapot === 'kesz') helyen(); return; } }
    allapot = 'megy'; elozo = 0; if (kicsi()) allit(0); ujraFel(); kap.lejatszik(0); if (!lat) kap.szunet();
  }
  ujra.onclick = () => allapot === 'megy' ? helyen() : jelenet();

  // ---- mi látszik: csak akkor tölt és mozog, amikor a szekció a képernyőn van
  let lat = false, volt = false; allit(vegtol()); new ResizeObserver(() => { if (allapot === 'kesz') { allit(vegtol()); reteg(); } }).observe(pult);
  const takar = nyug => { document.documentElement.classList.toggle('ip-itt', nyug); if (nyug && panel && panel.parentNode !== lap) { const x = $('zkZar'); lap.append(panel); panel.hidden = false; const K = $('kapitany'); K && K.classList.remove('zk-nyitva', 'zk-bill'); panel.style.bottom = panel.style.maxHeight = ''; } };
  new IntersectionObserver(([e]) => {
    lat = e.isIntersecting; if (hajo) hajo.fut(lat); if (madar) madar.fut(lat); if (kap && allapot === 'megy') lat ? kap.folytat() : kap.szunet(); if (!lat) takar(false);
  }, {threshold: 0}).observe(pult);
  new IntersectionObserver(l => { const e = l[l.length - 1]; szinLat = e.intersectionRatio >= .1; if (kap && allapot === 'kesz') szinLat ? kap.folytat() : kap.szunet(); takar(e.intersectionRatio >= .3); if (e.intersectionRatio >= .45 && !volt) { volt = true; let r = null; try { r = sessionStorage.getItem('ipLatta'); } catch (x) { /* privát mód */ } const sp = navigator.connection && navigator.connection.saveData; if (NYUGI || r || sp) helyen(); else jelenet(); } }, {threshold: [0, .1, .3, .45]}).observe(pult.firstChild);
  import('./elet.js').then(m => { hajo = m.hajok(viz, ALAP, NYUGI); madar = m.madarak(toll, ALAP, NYUGI); hajo.fut(lat); madar.fut(lat); if (nyilik) hajo.takar(!kicsi()); window.ipElet = {hajo, madar}; });
  nyelv(); window.ipPult = {jelenet, helyen, nyit, get kap() { return kap; }, get allapot() { return allapot; }, get ul() { return ul; }, szol, hallja};
}
if (S) epit();
