// átsétálás saját órával léptetve: node setaproba.js <kimenet-előtag> <gep|tel> <képek száma> a+b [c+d …]
const { indit, kapocs, kesz } = require('./kozos');
(async () => {
  const [, , ki, mod, db, ...par] = process.argv;
  const O = { gep: { vp: { width: 1280, height: 720 } }, tel: { vp: { width: 390, height: 844 }, dpr: 1.5, touch: true, mobile: true, ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' } };
  const { b, c, p, log } = await indit(O[mod]);
  await kapocs(c);
  await p.goto('http://127.0.0.1:8099/virtualis-seta/', { waitUntil: 'load' });
  await kesz(p);
  await p.waitForFunction(() => window.ZephyrTer && ZephyrTer.kesz, null, { timeout: 30000 });
  await p.evaluate(() => {
    ZephyrTer.rogzitett = true; let q = [], n = 0; const v = performance.now.bind(performance);
    window.__t = v(); performance.now = () => window.__t;
    window.requestAnimationFrame = (f) => { q.push([++n, f]); return n; };
    window.cancelAnimationFrame = (i) => { q = q.filter((x) => x[0] !== i); };
    window.__lep = (ms) => { window.__t += ms; const r = q; q = []; r.forEach((x) => x[1](window.__t)); };
  });
  /* csak a lefényképezett képkockákat rajzoljuk ki (a gép itt videokártya nélkül számol) */
  await p.evaluate(() => { const r = __T.ev('sceneEl').renderer, r0 = r.render.bind(r); window.__rajz = false; r.render = (...a) => { if (window.__rajz) r0(...a); }; });
  const foto = async (n) => { await p.evaluate(() => { window.__rajz = true; window.__lep(1); window.__rajz = false; }); await p.screenshot({ path: n, type: 'jpeg', quality: 84 }); };
  const lep = (ms) => p.evaluate((ms) => window.__lep(ms), ms), var_ = (ms) => p.waitForTimeout(ms);
  for (const par1 of par) {
    const [a, e] = par1.split('+');
    /* a kiinduló hely elérése a térbeli séta nélkül (gyorsan) */
    await p.evaluate((a) => { ZephyrTer.kesz = false; __T.go(a); }, a);
    for (let i = 0; i < 700; i++) { if (await p.evaluate((a) => __T.ev('current') === a && !__T.ev('busy'), a)) break; await lep(40); await var_(12); }
    await p.evaluate(() => { ZephyrTer.kesz = true; });
    for (let i = 0; i < 10; i++) { await lep(50); await var_(25); }
    await var_(600);
    await p.evaluate((e) => { window.__v = 0; __T.go(e).then(() => { window.__v = 1; }); }, e);
    const F = []; let kep = 0;
    for (let i = 0; i < 600; i++) {
      await lep(33);
      const st = await p.evaluate(() => { const s = __T.ev('ITT').seta; return [window.__v, s ? s.f : null, s ? s.a + '>' + s.b : null]; });
      if (st[0]) break;
      if (st[1] == null) { await var_(20); continue; }
      F.push(st);
      if (F.length % Math.max(1, Math.round(64 / +db)) === 1) { await foto(`${ki}-${a}-${e}-${String(++kep).padStart(2, '0')}.jpg`); }
    }
    for (let i = 0; i < 14; i++) await lep(50);
    await foto(`${ki}-${a}-${e}-99.jpg`);
    console.log(a, '->', e, 'képkocka', F.length, 'szakaszok:', [...new Set(F.map((f) => f[2]))].join('  '), '| most:', await p.evaluate(() => __T.ev('current')));
  }
  console.log(log.filter((l) => !/GPU stall|fonts.googleapis|ERR_FAILED|useLegacy/.test(l)).slice(0, 10).join('\n'));
  await b.close();
})();
