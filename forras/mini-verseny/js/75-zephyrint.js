/* ================= A ZEPHYR MEGÁLL, BALÁZS INTEGET: a 10. képsor szerint ================= */
class ZephyrInt extends Jelenet {
  constructor(V) { super(V); const z = this.b = V.zephyr, f = V.fel * .62; if (!z || z.kulso || z.man || z.fazis !== "fel" || z.x < -f || z.x > f * .75 || Math.sin(z.th) < .2 || z.z > 6.6 || !V.hely(z, 30, 13)) { this.nemjo = true; return; } this.q = z.oldal(); this.th0 = z.th; z.kulso = (b, dt) => this.mozog(b, dt); this.laza = 0; this.x = z.x; }
  megszakit() { this.vege(); }
  vege() { const z = this.b; z.kulso = null; z.int = 0; z.intesul = false; z.atul = false; z.laza = 0; z.lassit = 1; super.vege(); }
  mozog(b, dt) {   /* a szélnek fordul, elfogy a lendülete, majd újra gyorsít; közben a versenymezőny kikerüli */
    const V = this.V, all = this.sz >= 1 && this.sz < 5, thc = this.q * (all ? .56 : .73); const t0 = b.th; b.th = kozelit(b.th, thc + .02 * Math.sin(V.t * .5), all ? .55 : .8, dt); b.v = kozelit(b.v, all ? .16 : this.sz === 0 ? 1.4 : V.polar(b), all ? .62 : .45, dt); b.x += Math.cos(b.th) * b.v * dt; b.z += clamp(4.2 - b.z, -.3, .3) * dt * .5; b.w = szogkul(b.th, t0) / Math.max(dt, .001); b.vzk = 0; b.kor = kozelit(b.kor, clamp(b.w * 1.9 + (all ? .15 * Math.sin(V.t * .6) : 0), -1, 1), 4, dt); b.spiFel = false; b.fockFel = true; b.laza = kozelit(b.laza || 0, all && this.sz < 4 ? 1 : 0, this.sz >= 4 ? 1.6 : 1.3, dt);
  }
  lep(dt) {
    const V = this.V, z = this.b; this.x = z.x; this.z = z.z; void dt;
    if (this.sz === 0) this.kov(1); else if (this.sz === 1) { if (this.k > 2.6) { z.int = 1; } if (this.k > 4.2) this.kov(2); } else if (this.sz === 2) { z.int = 2; if (this.k > 4.8) this.kov(3); } else if (this.sz === 3) { z.int = 3; if (this.k > 3.6) this.kov(4); } else if (this.sz === 4) { z.int = this.k < .7 ? 1 : 0; z.atul = true; if (this.k > 2.0) this.kov(5); } else if (this.sz === 5) { z.intesul = this.k > .8 && this.k < 6.2; z.atul = this.k < 7; if (this.k > 7.5 || z.x > V.xf - 12) this.vege(); }
    if (this.kesz) return; if ((this.sz === 2 || this.sz === 3) && z.fejhely) { const k = this.sz === 2 ? this.k : 4.8 + this.k, a = sima(.35, .7, k) * (1 - sima(7.9, 8.3, k)); V.buborek(["Szia! Balázs vagyok,", "várlak a Zephyrben! ♥"], z.fejhely[0], z.fejhely[1] + .55, z.fejhely[2], a); }
  }
}
JEL.zephyr = { suly: 2.2, kozel: 1.0, cim: "Balázs integet", oszt: ZephyrInt, tilos: ["szorny", "vihar", "mentes"] };
