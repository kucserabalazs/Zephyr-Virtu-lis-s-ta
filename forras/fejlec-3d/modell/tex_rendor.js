for (const [o, dir] of [['a', 1], ['b', -1]]) vaszon('rendor_' + o, -54, -8, 112, 38, 20, (g) => {
  g.fillStyle = '#f9fbfd'; g.fillRect(-54, -30, 112, 38);
  g.save(); g.beginPath(); g.rect(-54, -11.6, 112, 20); g.clip();
  g.fillStyle = '#f5c400'; g.beginPath(); g.moveTo(-54, -7.6); g.lineTo(58, -10.0); g.lineTo(58, -7.8); g.lineTo(-54, -5.4); g.fill();
  g.fillStyle = '#1b4a9e'; g.beginPath(); g.moveTo(-54, -5.4); g.lineTo(58, -7.8); g.lineTo(58, -2.9); g.lineTo(-54, -1.0); g.fill();
  /* ferde sárga-kék mező az orr felé */
  for (let k = 0; k < 5; k++) { g.fillStyle = k % 2 ? '#1b4a9e' : '#f5c400'; g.beginPath(); g.moveTo(22 + k * 3.4, -.9); g.lineTo(25.4 + k * 3.4, -.9); g.lineTo(29.4 + k * 3.4, -8.6); g.lineTo(26 + k * 3.4, -8.6); g.fill(); }
  g.fillStyle = '#16222f'; g.fillRect(-54, .2, 112, 8); g.fillStyle = '#ffffff'; g.fillRect(-54, -.25, 112, .45);
  g.restore();
  g.save(); g.scale(dir, 1); g.fillStyle = '#ffffff'; g.font = `900 5px ${FONT}`; g.textAlign = 'center'; g.letterSpacing = '.25px'; g.fillText('RENDŐRSÉG', dir * -6, -2.1); g.restore();
  g.strokeStyle = 'rgba(30,45,65,.45)'; g.lineWidth = .28; [[-20, -30, -20, -13], [2.6, -25, 2.6, -13]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
  g.strokeStyle = '#1c2732'; g.lineWidth = .7; g.beginPath(); g.roundRect(-15.4, -23, 16.6, 7, 1.2); g.stroke(); g.beginPath(); g.moveTo(4.4, -23.4); g.lineTo(6.6, -23.4); g.lineTo(15.4, -15.4); g.lineTo(4.4, -15.4); g.closePath(); g.stroke();
});
vaszon('rendor_maszk', -54, -8, 112, 38, 20, (g) => {
  g.fillStyle = '#000'; g.fillRect(-54, -30, 112, 38); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-15.4, -23, 16.6, 7, 1.2); g.fill(); g.beginPath(); g.moveTo(4.4, -23.4); g.lineTo(6.6, -23.4); g.lineTo(15.4, -15.4); g.lineTo(4.4, -15.4); g.closePath(); g.fill();
});
