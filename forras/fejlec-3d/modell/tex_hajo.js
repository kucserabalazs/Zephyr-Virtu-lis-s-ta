const tuk = (b, cx, f) => (g) => { if (!b) return f(g, 1); f(g, -1); };
for (const [o, dir] of [['a', 1], ['b', -1]]) {
  vaszon('hajo_' + o, -52, -8, 106, 26, 20, (g) => {
    g.fillStyle = '#fdfdfb'; g.fillRect(-52, -18, 106, 26);
    /* fenékfesték, vízvonalcsík, vékony fehér és arany kísérőcsíkok */
    g.fillStyle = '#a52820'; g.fillRect(-52, 1.6, 106, 8);
    g.fillStyle = NAVY; g.beginPath(); g.moveTo(-52, -1.1); g.quadraticCurveTo(0, .35, 54, -2.4); g.lineTo(54, 1.0); g.quadraticCurveTo(0, 2.2, -52, 1.7); g.fill();
    g.strokeStyle = '#c9a24a'; g.lineWidth = .3; g.beginPath(); g.moveTo(-52, -1.75); g.quadraticCurveTo(0, -.3, 54, -3.1); g.stroke();
    /* díszcsík a perem alatt (piros) + vékony kék */
    g.fillStyle = RED; g.beginPath(); g.moveTo(-52, -7.75); g.quadraticCurveTo(0, -6.7, 54, -11.1); g.lineTo(54, -9.9); g.quadraticCurveTo(0, -5.5, -52, -6.55); g.fill();
    g.strokeStyle = NAVY; g.lineWidth = .28; g.beginPath(); g.moveTo(-52, -6.0); g.quadraticCurveTo(0, -4.95, 54, -9.3); g.stroke();
    /* név + lendületes vonás */
    g.save(); g.translate(18, -3.2); g.scale(dir, 1); g.fillStyle = NAVY; g.font = `italic 900 4.9px ${FONT}`; g.textAlign = 'center'; g.fillText('ZEPHYR', 0, .15); g.restore();
  });
  vaszon('nagyv_' + o, -46, 18, 56, 116, 10, (g) => {
    g.fillStyle = '#fbfaf5'; g.fillRect(-46, -134, 56, 116);
    /* vízszintes szabásvonalak dupla varrással, enyhén eltérő panelek */
    for (let k = 0; k < 12; k++) { const y = -24 - k * 9.2; g.fillStyle = k % 2 ? 'rgba(190,205,222,.16)' : 'rgba(255,250,235,.10)'; g.fillRect(-46, y - 9.2, 56, 9.2); g.strokeStyle = 'rgba(70,90,115,.42)'; g.lineWidth = .22; g.beginPath(); g.moveTo(-46, y + 2.2); g.quadraticCurveTo(-18, y - 2.2, 10, y); g.stroke(); g.strokeStyle = 'rgba(70,90,115,.2)'; g.beginPath(); g.moveTo(-46, y + 2.9); g.quadraticCurveTo(-18, y - 1.5, 10, y + .7); g.stroke(); }
    /* sarokerősítések sugaras varrással */
    [[-41, -23.5, 1, -1], [4, -23.5, -1, -1], [3, -127, -1, 1]].forEach(([x, y, a, b]) => { g.save(); g.translate(x, y); for (let r = 3; r <= 11; r += 2.6) { g.fillStyle = 'rgba(150,170,195,.13)'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(70,90,115,.4)'; g.lineWidth = .18; g.stroke(); } g.restore(); });
    /* latnizsebek */
    for (let k = 1; k < 5; k++) { const y = -24 - 104 * k / 5; g.strokeStyle = 'rgba(28,40,60,.75)'; g.lineWidth = .62; g.beginPath(); g.moveTo(-44, y + 2.8); g.lineTo(-10 + k * 2, y - .8); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = .2; g.beginPath(); g.moveTo(-44, y + 2.2); g.lineTo(-10 + k * 2, y - 1.4); g.stroke(); }
    /* embléma és vitorlaszám */
    g.save(); g.translate(-6.2, -107.5); g.scale(.86, .86); g.fillStyle = RED; g.beginPath(); g.moveTo(-5, 4); g.quadraticCurveTo(0, -6, 4, -9); g.quadraticCurveTo(2, -1, 5, 4); g.closePath(); g.fill(); g.fillStyle = NAVY; g.beginPath(); g.moveTo(-5.6, 5.1); g.lineTo(5.4, 5.1); g.lineTo(5.1, 6.1); g.lineTo(-6, 6.1); g.fill(); g.restore();
    g.save(); g.translate(-7.6, -87); g.scale(dir, 1); g.fillStyle = NAVY; g.font = `900 8.6px ${FONT}`; g.textAlign = 'center'; g.fillText('HUN 27', 0, .2); g.restore();
    /* hátsó él szalagja, trimmcsíkok */
    g.strokeStyle = 'rgba(11,47,94,.55)'; g.lineWidth = .5; [[-52], [-78]].forEach(([y]) => { g.beginPath(); g.moveTo(-46, y + 2); g.quadraticCurveTo(-18, y - 3, 10, y); g.stroke(); });
  });
}
vaszon('orrv', -2, 8, 54, 112, 10, (g) => {
  g.fillStyle = '#e03a30'; g.fillRect(-2, -120, 54, 112);
  for (let k = 0; k < 12; k++) { const y = -10 - k * 9.4; g.fillStyle = k % 2 ? 'rgba(255,170,150,.13)' : 'rgba(90,0,0,.09)'; g.beginPath(); g.moveTo(-2, y); g.lineTo(52, y + 9); g.lineTo(52, y - .4); g.lineTo(-2, y - 9.4); g.fill(); g.strokeStyle = 'rgba(90,8,8,.6)'; g.lineWidth = .24; g.beginPath(); g.moveTo(-2, y); g.lineTo(52, y + 9); g.stroke(); g.strokeStyle = 'rgba(255,190,175,.35)'; g.lineWidth = .15; g.beginPath(); g.moveTo(-2, y + .5); g.lineTo(52, y + 9.5); g.stroke(); }
  [[48, -12.5], [4, -15], [8, -115]].forEach(([x, y]) => { for (let r = 3; r <= 10; r += 2.4) { g.fillStyle = 'rgba(120,10,10,.10)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(90,8,8,.45)'; g.lineWidth = .16; g.stroke(); } });
  /* átlátszó ablak az orrvitorlában */
  g.fillStyle = 'rgba(214,232,244,.85)'; g.beginPath(); g.roundRect(17, -27.5, 13, 6.4, 1); g.fill(); g.strokeStyle = 'rgba(90,8,8,.7)'; g.lineWidth = .3; g.stroke();
  /* árulkodó szalagok */
  g.strokeStyle = '#ffd25a'; g.lineWidth = .75; [[34, -36], [27, -58], [19, -80]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5.4, y + .9); g.stroke(); });
});
vaszon('fedelzet', -52, -20, 106, 40, 14, (g) => {   /* felülnézet: teak palló a kabin mögött és oldalt */
  g.fillStyle = '#e9e4d8'; g.fillRect(-52, -20, 106, 40);
  g.fillStyle = '#c79a63'; g.fillRect(-52, -20, 106, 40); g.strokeStyle = 'rgba(52,34,18,.75)'; g.lineWidth = .18; for (let y = -20; y < 20; y += 1.25) { g.beginPath(); g.moveTo(-52, y); g.lineTo(54, y); g.stroke(); }
  for (let k = 0; k < 160; k++) { g.fillStyle = `rgba(${90 + (k * 37) % 60},${60 + (k * 23) % 40},30,.12)`; g.fillRect(-52 + (k * 53.7) % 106, -20 + Math.floor((k * 11.3) % 32) * 1.25, 12, 1.2); }
});
