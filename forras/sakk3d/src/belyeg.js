/* apró képek a figurákról (jelmagyarázat, átváltozás, leütött bábuk) – a színtér saját fényeivel készülnek */
import * as THREE from "three";
import { MAG, SK } from "./figura.js";
const NEZ = { p: .35, n: 1.05, b: .30, r: .3, q: .10, k: .06 };
export function belyegkepek(v, mu, px = 240) {
  const R = v.R, W = px, H = Math.round(px * 1.3), rt = new THREE.WebGLRenderTarget(W, H, { type: v.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: 4 }), r8 = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false });
  const m = new THREE.ShaderMaterial({ uniforms: { t: { value: rt.texture } }, vertexShader: "varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: `varying vec2 v; uniform sampler2D t; vec3 aces(vec3 c){ const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); c=a*c; vec3 x=c*(c+.0245786)-.000090537,y=c*(.983729*c+.4329510)+.238081; return clamp(o*(x/y),0.,1.); }
    void main(){ vec4 c=texture2D(t,v); float a=clamp(c.a,0.,1.); vec3 q=a>.003?c.rgb/a:vec3(0.); q=pow(aces(q*1.35),vec3(1./2.2)); gl_FragColor=vec4(q,a); }`, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
  const cam = new THREE.PerspectiveCamera(22, W / H, .1, 60), G = new THREE.Group(), hid = v.sc.children.filter((o) => !o.isLight && o.visible); hid.forEach((o) => { o.visible = false; }); v.sc.add(G); const naz = { az: v.napIr.az, el: v.napIr.el }, y0 = v.yw || 0; v.napIr.az = -38; v.napIr.el = 38; v.napAllit(y0); v.nap.intensity = v.napE; const K = {}, D = new Uint8Array(W * H * 4);
  for (const cs of ["w", "b"]) for (const t of "pnbrqk") {
    const f = mu.uj(t, cs, 0); f.G.rotation.y = NEZ[t]; G.add(f.G); const h = MAG[t] * SK[t], sz = t === "b" ? 1.02 : SK[t] * 2.5, d = Math.max(h * .56 / Math.tan(11 * Math.PI / 180), sz * .5 / Math.tan(11 * Math.PI / 180) / (W / H)) * 1.04; cam.position.set(0, h * .5 + d * .20, d); cam.lookAt(0, h * .49, 0); cam.updateMatrixWorld(true); v.sc.updateMatrixWorld(true);
    R.setRenderTarget(rt); R.setClearColor(0x000000, 0); R.clear(true, true, false); R.autoClear = false; R.render(v.sc, cam); v.fq.material = m; R.setRenderTarget(r8); R.render(v.fs, v.fc); R.readRenderTargetPixels(r8, 0, 0, W, H, D);
    const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"), I = g.createImageData(W, H); for (let y = 0; y < H; y++) I.data.set(D.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); g.putImageData(I, 0, 0); K[cs + t] = c; f.torol();
  }
  G.removeFromParent(); hid.forEach((o) => { o.visible = true; }); v.napIr.az = naz.az; v.napIr.el = naz.el; v.napAllit(y0); R.setRenderTarget(null); rt.dispose(); r8.dispose(); m.dispose(); return K;
}
