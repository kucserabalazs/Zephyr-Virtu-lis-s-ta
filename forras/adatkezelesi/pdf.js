const {chromium}=require('/opt/npm-tools/node_modules/playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/claude/adat/a.html');await p.waitForTimeout(800);
await p.pdf({path:'/home/claude/adat/a.pdf',format:'Letter',printBackground:true,displayHeaderFooter:true,margin:{top:'22mm',bottom:'20mm',left:'20mm',right:'20mm'},
headerTemplate:'<div style="width:100%;font:700 8px Georgia,serif;color:#b8862f;letter-spacing:1.5px;text-align:right;padding:0 20mm">ZEPHYR APARTMAN • ZAMÁRDI</div>',
footerTemplate:'<div style="width:100%;font:8px Georgia,serif;color:#6b7680;text-align:center">ZEPHYR APARTMAN&nbsp;|&nbsp;Adatkezelési tájékoztató&nbsp;|&nbsp;<span class="pageNumber"></span>. oldal</div>'});await b.close()})()
