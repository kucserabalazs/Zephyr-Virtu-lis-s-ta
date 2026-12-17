import re
J='weboldal/foglalas/zephyr-foglalo.js'; s=open(J,encoding='utf-8').read()
i=s.index('    const my = `<div class="zfb-my">'); j=s.index('  /* ---------- események ---------- */',i)
new=r'''    const kep = (id) => BK_PHOTO[id] ? bkImg() + BK_PHOTO[id] + "-g.jpg" : "", demo = !!cfg.demo, ref = (r && r.ref) || "";
    const IMG = [FZ + "kartya.webp", FZ + "lap.webp", FZ + "kulcs.webp"], pics = inst ? IMG : [FZ + "lepes-3.webp"].concat(IMG);
    const head = (t) => `<h3 class="dn-h"><span>${t}</span></h3>`;
    const invs = st.apts.map((id) => { const x = cfg.apartments.find((z) => z.id === id) || {}; return `<button type="button" class="dn-b" data-jegyzek="${id}" data-done="1">${many ? `<b data-noi18n>${esc(x.name || id)}</b>` : `<span>Mi van az apartmanban? ›</span>`}</button>`; }).join("");
    /* foglalásjegy: fotó, név, érkezés–távozás, árösszesítő */
    const day = (k, iso, t) => `<div><small>${k}</small><b>${huDate(iso)}</b><em>${t}</em></div>`;
    const jegy = `<section class="dn-jegy"><div class="dn-fej">${st.apts.map((id) => { const x = cfg.apartments.find((z) => z.id === id) || {}; return `<figure style="--ac:${x.color || "#c9a25a"}">${kep(id) ? `<img src="${kep(id)}" alt="">` : ""}<figcaption><i>${x.no || ""}</i><b data-noi18n>${esc(x.name || id)}</b></figcaption></figure>`; }).join("")}</div>
        <div class="dn-ido">${day("Érkezés", st.ci, esc(cfg.checkin) + "-tól")}<span class="dn-ej"><span>${q ? q.n : ""} éjszaka</span></span>${day("Távozás", st.co, esc(cfg.checkout) + "-ig")}</div>
        <div class="dn-ar">${breakdown(q)}</div></section>`;
    return `<div class="zfb-done dn">
      <section class="dn-top"><img src="${FZ}${inst ? "pecset" : "lepes-3"}.webp" alt="" width="190" height="190"><div>
        <h2>${inst ? (demo ? "Így nézne ki a visszaigazolt foglalás" : "Foglalását visszaigazoltuk!") : demo ? "Így nézne ki az elküldött kérelem" : "Foglalási kérelmét megkaptuk!"}</h2>
        ${inst ? `<p class="zfb-status ok"><i></i><span>Állapot: <b>lefoglalva</b> – az előleg befizetésével minden rendben lesz.</span></p>` : `<p class="zfb-status"><i></i><span>Állapot: <b>jóváhagyásra vár</b> – a szállásadó ellenőrzi, és e-mailben értesíti a döntésről.</span></p>`}
        ${demo ? `<p class="dn-ref"><span>${inst ? "Bemutató mód – a foglalás nem lett elküldve." : "Bemutató mód – a kérés nem lett elküldve."}</span></p>` : `<p class="dn-ref"><span>Foglalási azonosító:</span> <b data-noi18n>${esc(ref)}</b></p>`}</div></section>
      ${inst ? payBox(r, q) : ""}
      <p class="dn-mail"><img src="${FZ}lepes-3.webp" alt="" width="60" height="60"><span>${inst ? `A fizetési adatokat és a visszaigazolást e-mailben is elküldtük ide: <b>${esc(st.form.email)}</b>.` : `A kiválasztott napokat addig ideiglenesen fenntartjuk. A visszaigazolást (az előleg átutalásához szükséges adatokkal) ide küldjük: <b>${esc(st.form.email)}</b>.`}</span></p>
      <section class="dn-sec">${head("Mi következik?")}<ol class="fz-way n${steps.length}">${steps.map((x, n) => `<li><img src="${pics[n]}" alt="" width="150" height="150"><b>${x[0]}</b><small>${x[1]}</small></li>`).join("")}</ol></section>
      <section class="dn-two">
        <div><img src="${FZ}naplo.webp" alt="" width="170" height="170" loading="lazy"><p>Egy helyen: a foglalás állapota, a fizetés, a vendégbejelentő lap és a felszerelési jegyzék.</p>
          ${myUrl ? `<a class="dn-b" href="${esc(myUrl)}" target="_blank" rel="noopener">Foglalásom megnyitása ›</a><small>A linket e-mailben is elküldtük.</small>` : `<button type="button" class="dn-b" data-fzdemo="1">Foglalásom megnyitása ›</button><small class="fz-demo" hidden>Bemutató módban ez a gomb nem működik.</small>`}</div>
        <div><img src="${FZ}lada.webp" alt="" width="170" height="170" loading="lazy"><p>Az apartman felszerelési jegyzéke</p><div class="dn-bs">${many ? `<span class="dn-k">Mi van az apartmanban?</span>` : ""}${invs}</div></div>
      </section>
      ${jegy}
      <section class="dn-hiv"><img src="${FZ}harang.webp" alt="" width="110" height="110" loading="lazy"><div><b>Kérdése van? Hívjon minket:</b><p><a href="tel:${esc(cfg.phone.replace(/\s/g, ""))}" data-noi18n>${esc(cfg.phone)}</a><a href="mailto:${esc(cfg.email)}" data-noi18n>${esc(cfg.email)}</a></p></div></section>
      <button type="button" class="dn-b zar" data-close="1">Bezárás</button></div>`;
  }

'''
s=s[:i]+new+s[j:]
open(J,'w',encoding='utf-8').write(s)

css=open('/home/claude/munka/dn.css',encoding='utf-8').read(); M='.zfb-my { margin: 16px 0 0;'
for f in('uj','virtualis-seta'):
    p=f'weboldal/{f}/index.html'; h=open(p,encoding='utf-8').read(); A='/* 2026-12-17 (Balázs): VISSZAIGAZOLÓ OLDAL'
    if A in h: i=h.index(A); h=h[:i]+h[h.index('/*DN-VEGE*/',i)+12:]
    assert h.count(M)==1
    open(p,'w',encoding='utf-8').write(h.replace(M,css+'/*DN-VEGE*/\n'+M))
