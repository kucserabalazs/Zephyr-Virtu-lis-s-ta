import re
J='weboldal/foglalas/zephyr-foglalo.js'
s=open(J,encoding='utf-8').read()
i=s.index('  /* 2026-12-17 (Balázs): SZÉP-kártyás fizetés gombbal'); j=s.index('  function viewDone() {')
new=r'''  /* ---------- FIZETŐFELÜLET (2026-12-17, Balázs): fejléc a két összeggel, három választható mód, egyszerre csak a kiválasztott nyílik ki ----------
     OTP SZÉP: egyenesen a saját elfogadóhelyi oldalunk nyílik meg; MBH és K&H: a bankoktól kért webes fizetés elkészültéig a helyszínen.
     SZÉP-kártya csak magyar nyelvnél látszik (külföldinek nincs), fordítani sem kell. */
  const SZEP_OTP_URL = "https://magan.szepkartya.otpportalok.hu/elfogadohelyek/adatlap/350122/Zephyr%20Apartman%201.%20%202.%20/";
  const FZ = ((document.currentScript && document.currentScript.src) || "").replace(/foglalas\/[^/]*$/, "") + "uj/img/fizetes/";
  const fzCopy = (v) => `<button type="button" class="fz-copy" data-copy="${esc(v)}">Másolás</button>`;
  const fzRow = (k, v, raw, cls) => v ? `<div class="fz-r${cls ? " " + cls : ""}"><span>${k}</span><b${raw ? " data-noi18n" : ""}>${esc(v)}</b>${raw ? fzCopy(raw) : ""}</div>` : "";
  function payBox(r, q) {
    const tr = (r && r.transfer) || {}, dep = q ? q.dep : (r && r.deposit) || 0, tot = q ? q.total : (r && r.total) || 0;
    const ref = tr.ref || (r && r.ref) || "", demo = !!cfg.demo, hu = (document.documentElement.lang || "hu").slice(0, 2) === "hu";
    const list = cfg.szep || [], otp = list.includes("OTP"), rest = list.filter((x) => x !== "OTP");
    const ways = []; if (demo || (r && r.pay)) ways.push("kartya"); ways.push("utalas"); if (hu && list.length) ways.push("szep");
    if (!ways.includes(st.fz)) st.fz = ways[0];
    const T = { kartya: ["Bankkártya", `<span data-noi18n>Apple Pay · Google Pay</span>`], utalas: ["Átutalás", "a saját bankjából"], szep: ["SZÉP-kártya", `<span data-noi18n>${esc(list.join(" · "))}</span>`] };
    const P = {
      kartya: () => `<div class="fz-kartya"><img class="fz-big" src="${FZ}kartya.webp" alt="" width="220" height="220">
        <div><p class="fz-txt">Bankkártya, Apple Pay, Google Pay – biztonságos fizetés a Barion oldalán. Választható: előleg (${money(dep)}) vagy a teljes összeg (${money(tot)}).</p>
        ${demo ? `<button type="button" class="zfb-btn fz-go" data-fzdemo="1">Fizetés online ›</button><p class="fz-demo" hidden>Bemutató módban ez a gomb nem működik.</p>` : `<a class="zfb-btn fz-go" href="${esc(r.pay)}" target="_blank" rel="noopener">Fizetés online ›</a>`}</div></div>`,
      utalas: () => `<div class="fz-slip"><h4><span>Átutalási adatok</span></h4>
        ${fzRow("Összeg (előleg)", money(dep), String(Math.round(dep)), "sum")}${fzRow("Közlemény", ref, ref)}
        ${fzRow("Kedvezményezett", tr.holder || (demo ? "Kucsera Balázs" : ""), tr.holder || (demo ? "Kucsera Balázs" : ""))}
        ${tr.account ? fzRow("Számlaszám", tr.account, tr.account) : demo ? fzRow("Számlaszám", "(bemutató)") : ""}${tr.bank ? `<div class="fz-r"><span>Bank</span><b data-noi18n>${esc(tr.bank)}</b></div>` : ""}
        ${tr.iban ? fzRow("IBAN", tr.iban, tr.iban) + (tr.swift ? fzRow("SWIFT/BIC", tr.swift, tr.swift) : "") : ""}
        ${fzRow("Határidő", tr.deadline ? huDate(tr.deadline) : (cfg.pay_days ? cfg.pay_days + " napon belül" : ""), "", "due")}</div>`,
      szep: () => `${otp ? `<ol class="fz-way">
          <li><img src="${FZ}lepes-1.webp" alt="" width="150" height="150"><b>Megnyílik az oldalunk az OTP-nél</b><small>Nyomja meg ott az „Előlegfizetés” gombot, és lépjen be.</small></li>
          <li><img src="${FZ}lepes-2.webp" alt="" width="150" height="150"><b>Írja be az összeget</b><small>Utána a kártyája hátulján lévő 3 számjegyű kódot.</small></li>
          <li><img src="${FZ}lepes-3.webp" alt="" width="150" height="150"><b>Küldje el a visszaigazolást</b><small>A „Visszaigazolás küldése” gombbal mi is értesülünk a fizetésről.</small></li></ol>
        <div class="fz-slip kis"><h4><span>Ezt kell beírnia</span></h4>${fzRow("Összeg (előleg)", money(dep), String(Math.round(dep)), "sum")}${fzRow("Megjegyzésbe a foglalási szám", ref, ref)}</div>
        <a class="zfb-btn fz-go" href="${SZEP_OTP_URL}" target="_blank" rel="noopener">Fizetés OTP SZÉP-kártyával ›</a>
        <p class="fz-note">A befizetést személyesen ellenőrizzük, utána küldjük a visszaigazoló levelet.</p>` : ""}
        ${rest.length ? `<p class="fz-more"><b>${esc(rest.join(" és "))} SZÉP-kártya:</b> érkezéskor, a helyszínen fizethet vele.</p>` : ""}`
    };
    return `<section class="zfb-pay fz" data-fz-on="${st.fz}" style="--fz-hatter:url('${FZ}fejlec.webp')">
      <header class="fz-h"><h3>Fizetés most</h3>
        <div class="fz-sums"><div class="fz-dep"><span>Előleg</span><b>${money(dep)}</b></div><div><span>Teljes összeg</span><b>${money(tot)}</b></div></div></header>
      <div class="fz-ways n${ways.length}">${ways.map((w, i) => `<button type="button" class="fz-way-b" data-fz="${w}" aria-expanded="${w === st.fz}" aria-controls="fz-${w}" style="--i:${i + 1}"><img src="${FZ}${w}.webp" alt="" width="150" height="150"><span><b>${T[w][0]}</b><small>${T[w][1]}</small></span><i aria-hidden="true"></i></button>
        <div class="fz-p" id="fz-${w}" data-p="${w}" ${w === st.fz ? "" : "hidden"}>${P[w]()}</div>`).join("")}</div>
    </section>`;
  }
'''
s=s[:i]+new+s[j:]
a='''    if (e.target.closest("[data-closeback]")) { close(); return; }
    const b = e.target.closest("button, [data-apt]"); if (!b || b.disabled) return;
'''
assert s.count(a)==1
s=s.replace(a,a+'''    if (b.dataset.fz) {
      st.fz = b.dataset.fz; const bx = b.closest(".fz"); bx.dataset.fzOn = st.fz;
      bx.querySelectorAll("[data-fz]").forEach((x) => x.setAttribute("aria-expanded", x === b)); bx.querySelectorAll("[data-p]").forEach((x) => { x.hidden = x.dataset.p !== st.fz; });
      const sc = el.querySelector(".zfb-body"), top = b.getBoundingClientRect().top; if (top < 70) b.scrollIntoView({ block: "start" });
      return;
    }
    if (b.dataset.fzdemo) { b.nextElementSibling.hidden = false; return; }
''').replace("const sc = el.querySelector(\".zfb-body\"), top = b","const top = b")
open(J,'w',encoding='utf-8').write(s)
css=open('/home/claude/munka/fz.css',encoding='utf-8').read()
for p in('uj','virtualis-seta'):
    f=f'weboldal/{p}/index.html'; t=open(f,encoding='utf-8',newline='').read()
    i=t.index('/* 2026-12-17 (Balázs): SZÉP-kártyás fizetés gombbal (OTP) */'); j=t.index('.zfb-my { margin: 16px 0 0;',i)
    t=t[:i]+css+t[j:]
    open(f,'w',encoding='utf-8',newline='').write(t)
