// node nez.js '<json: {w,h,dpr,kepek:[{nev,...}], ki, oszlop}>'  – modellek fényképezése a valódi megjelenítővel
const { chromium } = require('/opt/npm-tools/node_modules/playwright'); const fs = require('fs'), path = require('path'), http = require('http');
(async () => {
  const o = JSON.parse(process.argv[2]); const gy = { '.html': 'text/html', '.js': 'text/javascript', '.bin': 'application/octet-stream', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
  const D = [__dirname, '/tmp/mvp', path.join(__dirname, '../../../weboldal/mini-verseny'), path.join(__dirname, '../../../weboldal/uj')];
  const sz = http.createServer((q, r) => { const f = decodeURIComponent(q.url.split('?')[0]); for (const d of D) { const p = path.join(d, f); if (fs.existsSync(p) && fs.statSync(p).isFile()) { r.writeHead(200, { 'content-type': gy[path.extname(p)] || 'text/plain' }); return fs.createReadStream(p).pipe(r); } } r.writeHead(404); r.end(); }).listen(0);
  const port = sz.address().port; const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: o.w, height: o.h } }); p.on('pageerror', e => console.log('HIBA', e.message.slice(0, 900))); p.on('console', m => { if (m.type() === 'error' || m.text().startsWith('!')) console.log(m.text().slice(0, 600)); });
  await p.goto(`http://localhost:${port}/nezp.html`); await p.waitForFunction('window.kesz', null, { timeout: 20000 }); if (o.elo) await p.addScriptTag({ path: o.elo, type: 'module' }).then(() => p.waitForTimeout(200)); await p.evaluate(q => window.kezd(q), o); let i = 0;
  for (const k of o.kepek) { const t0 = Date.now(); const d = await p.evaluate(q => window.rajzol(q.nev, q), k); fs.writeFileSync(`${o.ki}_${String(i++).padStart(2, '0')}.png`, Buffer.from(d.split(',')[1], 'base64')); if (o.ido) console.log(Date.now() - t0, 'ms'); }
  await b.close(); sz.close();
})().catch(e => { console.log('HIBA', String(e).slice(0, 1500)); process.exit(1); });
