for (const [o, dir] of [['a', 1], ['b', -1]]) vaszon('gep_' + o, -66, -14, 118, 44, 20, (g) => {
  g.fillStyle = '#d9291f'; g.fillRect(-66, -30, 118, 44);
  /* fehér napsugarak az orrtól, fehér és sötétkék hosszanti csík (a jóváhagyott díszítés) */
  g.fillStyle = '#ffffff'; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(43, 0); g.lineTo(12 - k * 3, -12 + k * 6.2); g.lineTo(12 - k * 3, -9.6 + k * 6.2); g.closePath(); g.fill(); }
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-66, -4.1); g.quadraticCurveTo(-12, -5.4, 52, -1.0); g.lineTo(52, 1.1); g.quadraticCurveTo(-12, -3, -66, -1.8); g.fill();
  g.fillStyle = NAVY; g.beginPath(); g.moveTo(-66, -1.9); g.quadraticCurveTo(-12, -3, 52, 1.0); g.lineTo(52, 2.7); g.quadraticCurveTo(-12, -1.2, -66, -.5); g.fill();
  g.strokeStyle = '#d8ab3c'; g.lineWidth = .3; g.beginPath(); g.moveTo(-66, -4.4); g.quadraticCurveTo(-12, -5.7, 52, -1.3); g.stroke();
  /* panelvonalak, szegecsek, motorburkolat zárai */
  g.strokeStyle = 'rgba(60,0,0,.65)'; g.lineWidth = .3; [[24, -13, 25, 10], [-14, -13, -14, 9], [-36, -12, -36, 6], [36.4, -8, 36.8, 8]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }); g.beginPath(); g.moveTo(25, -2.6); g.lineTo(38, -1.2); g.stroke();
  g.fillStyle = 'rgba(50,0,0,.55)'; for (let k = 0; k < 20; k++) { g.beginPath(); g.arc(-12 + k * 1.85, 5.9, .2, 0, 7); g.fill(); } for (const x of [22.8, -15.2, -37.2]) for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(x, -9 + k * 1.8, .19, 0, 7); g.fill(); }
  g.fillStyle = '#ffd25a'; [28, 32].forEach((x) => { g.beginPath(); g.arc(x, 3.4, .5, 0, 7); g.fill(); });
  /* kockás vezérsík */
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) if ((r + c) % 2 === 0) { g.fillStyle = '#ffffff'; g.fillRect(-63.4 + c * 2.6 + r * .8, -20.4 + r * 2.5, 2.6, 2.5); }
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = .4; g.beginPath(); g.moveTo(-56.6, -25); g.lineTo(-53.6, -7); g.stroke();
  g.save(); g.scale(dir, 1); g.fillStyle = '#ffffff'; g.font = `900 4.7px ${FONT}`; g.textAlign = 'center'; g.fillText('HA-ZEP', dir * -25, 3.05); g.restore();
});
/* szárny felülnézete: x = húr, y = fesztáv; napsugár-minta, csűrő, kék-fehér szárnyvég */
vaszon('szarny', -64, -14, 128, 46, 10, (g) => {   /* vízszintes: y (fesztáv), függőleges: x (húr) */
  g.fillStyle = '#d9291f'; g.fillRect(-64, -32, 128, 46);
  for (const s of [-1, 1]) { g.save(); g.scale(s, 1); g.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(7, 9); g.lineTo(64, -30 + k * 11.5); g.lineTo(64, -25.4 + k * 11.5); g.closePath(); g.fill(); }
    g.fillStyle = NAVY; g.fillRect(56, -32, 9, 46); g.fillStyle = '#ffffff'; g.fillRect(54.4, -32, 1.6, 46);
    g.strokeStyle = 'rgba(50,0,0,.7)'; g.lineWidth = .35; g.beginPath(); g.moveTo(30, 6); g.lineTo(30, -.6); g.lineTo(56, -3); g.stroke(); g.strokeStyle = 'rgba(50,0,0,.35)'; [14, 22, 38, 46].forEach((y) => { g.beginPath(); g.moveTo(y, -32); g.lineTo(y, 14); g.stroke(); }); g.restore(); }
});
