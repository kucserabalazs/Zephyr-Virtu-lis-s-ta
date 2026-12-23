const ajtoablak = (g) => { g.beginPath(); g.roundRect(-12.5, -15.5, 17, 9.5, 2.4); };
const kupola = (g) => { g.beginPath(); g.moveTo(9.4, -20.6); g.bezierCurveTo(24, -23.4, 34, -16, 39.5, -5); g.quadraticCurveTo(40.5, 2, 38, 5.2); g.lineTo(18, 5.2); g.lineTo(12.6, -4); g.closePath(); };
for (const [o, dir] of [['a', 1], ['b', -1]]) vaszon('heli_' + o, -102, -18, 144, 50, 16, (g) => {
  g.fillStyle = '#fbfcfd'; g.fillRect(-102, -32, 144, 50);
  /* törzs díszcsíkjai: arany szegély, piros, sötétkék – a jóváhagyott festés */
  g.save(); g.beginPath(); g.rect(-36, -32, 90, 50); g.clip();
  g.fillStyle = RED; g.beginPath(); g.moveTo(-40, 2.5); g.quadraticCurveTo(0, -2, 46, 0); g.lineTo(46, 5); g.quadraticCurveTo(0, 3, -40, 7.5); g.fill();
  g.fillStyle = NAVY; g.beginPath(); g.moveTo(-40, 7.5); g.quadraticCurveTo(0, 3, 46, 5); g.lineTo(46, 9); g.quadraticCurveTo(0, 7, -40, 11.4); g.fill();
  g.strokeStyle = '#d8ab3c'; g.lineWidth = .62; g.beginPath(); g.moveTo(-40, 2.2); g.quadraticCurveTo(0, -2.3, 46, -.3); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = .35; g.beginPath(); g.moveTo(-40, 7.5); g.quadraticCurveTo(0, 3, 46, 5); g.stroke();
  g.restore();
  /* panelvonalak, ajtók, szegecsek */
  g.strokeStyle = 'rgba(40,55,75,.62)'; g.lineWidth = .3;
  g.beginPath(); g.roundRect(-15.3, -18.6, 22.6, 29.8, 2.6); g.stroke();
  g.beginPath(); g.moveTo(9.2, -20.2); g.lineTo(9.2, 9.6); g.quadraticCurveTo(9.4, 11, 11, 11); g.lineTo(24, 11); g.stroke();
  g.beginPath(); g.moveTo(-26, -6); g.lineTo(-15.3, -6); g.moveTo(-24, -15.5); g.lineTo(-24, 11.5); g.moveTo(-34, 11.6); g.lineTo(24, 11.8); g.stroke();
  g.strokeStyle = 'rgba(40,55,75,.75)'; g.lineWidth = .5; g.beginPath(); g.moveTo(-28, -18.9); g.lineTo(7.6, -20.6); g.stroke();
  g.fillStyle = 'rgba(40,55,75,.5)'; for (let k = 0; k < 13; k++) for (const x of [-16.4, -25]) { g.beginPath(); g.arc(x, -14.6 + k * 2.05, .2, 0, 7); g.fill(); } for (let k = 0; k < 26; k++) { g.beginPath(); g.arc(-22 + k * 1.8, 12.6, .19, 0, 7); g.fill(); }
  g.fillStyle = '#414c59'; g.beginPath(); g.roundRect(3.6, -1.6, 3, 1, .4); g.fill(); g.beginPath(); g.roundRect(20.4, 6.4, 3, .9, .4); g.fill();
  /* ablakkeret-tömítés */
  g.strokeStyle = '#26313d'; g.lineWidth = .8; ajtoablak(g); g.stroke(); g.lineWidth = .7; kupola(g); g.stroke();
  /* farokgerenda: piros csík, szegecssorok, figyelmeztető csíkok a farokrotornál */
  g.fillStyle = RED; g.beginPath(); g.moveTo(-34, -7.2); g.lineTo(-84, -6.75); g.lineTo(-84, -5.15); g.lineTo(-34, -3.4); g.fill();
  g.strokeStyle = 'rgba(40,55,75,.5)'; g.lineWidth = .26; for (const x of [-41, -52, -63, -74]) { g.beginPath(); g.moveTo(x, -12); g.lineTo(x, 5); g.stroke(); } g.fillStyle = 'rgba(40,55,75,.45)'; for (let k = 0; k < 26; k++) { g.beginPath(); g.arc(-36 - k * 1.95, -8.9 + k * .02, .16, 0, 7); g.fill(); g.beginPath(); g.arc(-36 - k * 1.95, 1.6 - k * .17, .16, 0, 7); g.fill(); }
  g.save(); g.beginPath(); g.rect(-88.5, -12, 4.6, 14); g.clip(); for (let k = -8; k < 12; k++) { g.fillStyle = k % 2 ? '#e2483d' : '#ffffff'; g.beginPath(); g.moveTo(-90, k * 1.7 - 8); g.lineTo(-82, k * 1.7 - 12); g.lineTo(-82, k * 1.7 - 10.3); g.lineTo(-90, k * 1.7 - 6.3); g.fill(); } g.restore();
  /* lajstromjel és név – a jóváhagyott helyen és méretben */
  g.save(); g.scale(dir, 1); g.fillStyle = NAVY; g.textAlign = 'center'; g.font = `900 3.9px ${FONT}`; g.fillText('HA-ZPH', dir * -60, -.35); g.font = `italic 900 5px ${FONT}`; g.fillText('ZEPHYR', dir * -4, -1.45); g.restore();
});
vaszon('heli_maszk', -102, -18, 144, 50, 16, (g) => {   /* fehér = üveg */
  g.fillStyle = '#000'; g.fillRect(-102, -32, 144, 50); g.fillStyle = '#fff'; kupola(g); g.fill(); ajtoablak(g); g.fill();
  g.strokeStyle = '#000'; g.lineWidth = 1.15; g.lineCap = 'butt'; g.beginPath(); g.moveTo(24.6, -23); g.lineTo(30, 5.6); g.moveTo(12.6, -4); g.lineTo(28.8, -1.0); g.stroke();
});
vaszon('fin', -102, 0, 24, 34, 24, (g) => {
  const gr = g.createLinearGradient(-98, -30, -84, -4); gr.addColorStop(0, '#1a4a85'); gr.addColorStop(1, NAVY); g.fillStyle = gr; g.fillRect(-102, -34, 24, 34);
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-80, -17.4); g.lineTo(-102, -18.8); g.lineTo(-102, -15.6); g.lineTo(-80, -15); g.fill(); g.fillStyle = RED; g.fillRect(-102, -14.6, 24, 1.1);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = .2; g.beginPath(); g.moveTo(-88, -4); g.lineTo(-96.5, -29); g.stroke();
});
