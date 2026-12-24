// a helyszínek, nyilak, alaprajzok kiolvasása a weboldalból a térbeli számításhoz: node adat_ki.js <index.html> <adat.json>
const fs = require('fs'), t = fs.readFileSync(process.argv[2], 'utf8');
const r = [...t.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map((x) => x[1]).find((x) => x.includes('const SCENES = {') && x.includes('const PLANS = {'));
const v = r.indexOf('const ED_BASE'), o = new Function((v > 0 ? r.slice(0, r.lastIndexOf('\n', r.indexOf('(function', r.indexOf('const PLANS = {')))) : r) + '\n;return {GROUPS,SCENES,PLANS,POI_MAP};')();
const i = t.indexOf('/*ED_BASE*/') + 11; let d = 0, j = i; for (; j < t.length; j++) { if (t[j] === '{') d++; else if (t[j] === '}' && !--d) break; }
fs.writeFileSync(process.argv[3], JSON.stringify({ GROUPS: o.GROUPS, SCENES: o.SCENES, ED: JSON.parse(t.slice(i, j + 1)), PLANS: o.PLANS }, null, 1)); console.log(Object.keys(o.SCENES).length, 'helyszín');
