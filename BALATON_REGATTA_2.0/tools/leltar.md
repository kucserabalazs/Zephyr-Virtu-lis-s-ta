# THREE osztályok és konstansok (darabszám)
Vector3:432, BoxGeometry:414, CylinderGeometry:350, Group:247, SphereGeometry:158, TorusGeometry:119, DoubleSide:116, PlaneGeometry:104, Color:81, Mesh:79, BufferAttribute:64, Matrix4:54, ConeGeometry:52, MeshBasicMaterial:46, Float32BufferAttribute:46, BufferGeometry:45, MeshPhysicalMaterial:42, CapsuleGeometry:40, Vector2:39, MeshStandardMaterial:36, Shape:27, AdditiveBlending:22, SRGBColorSpace:21, CatmullRomCurve3:19, Quaternion:18, ShaderMaterial:17, TubeGeometry:17, ExtrudeGeometry:17, BufferGeometryUtils:17, Vector4:15, CircleGeometry:15, CanvasTexture:13, RepeatWrapping:12, LatheGeometry:12, ShapeGeometry:12, InstancedMesh:12, IcosahedronGeometry:9, BackSide:8, TextureLoader:7, Box3:7, Euler:6, MathUtils:6, LinearMipmapLinearFilter:6, SpriteMaterial:5, Sprite:5, LinearFilter:5, Points:5, Plane:4, MeshMatcapMaterial:4, PointLight:4, DataTexture:4, RGBAFormat:4, Ray:3, Path:3, LineBasicMaterial:3, InstancedBufferAttribute:3, OctahedronGeometry:2, SplineCurve:2, RingGeometry:2, Matrix3:2, FrontSide:2, PointsMaterial:2, DynamicDrawUsage:2, MeshDepthMaterial:1, RGBADepthPacking:1, Object3D:1, Line:1, Raycaster:1, DirectionalLight:1, EdgesGeometry:1, LineSegments:1, QuadraticBezierCurve3:1, DodecahedronGeometry:1, InstancedBufferGeometry:1, ClampToEdgeWrapping:1, MeshLambertMaterial:1

# Mintasorok osztályonként (max 4 előfordulás, 220 karakterre vágva)
## Vector3
m.compose(new THREE.Vector3(x || 0, y || 0, z || 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0, "YXZ")), new THREE.Vector
const d = new THREE.Vector3().subVectors(b, a), L = d.length()
m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())
const d = new THREE.Vector3().subVectors(b, a), L = d.length()
## BoxGeometry
const h = mesh(new THREE.BoxGeometry(.04, .05, 1.8), teak, body)
const hatch = mesh(new THREE.BoxGeometry(.72, .06, .8), white, body)
const fh = mesh(new THREE.BoxGeometry(.5, .04, .5), glass, body)
const sole = mesh(new THREE.BoxGeometry(CK.w - .02, .04, ckL), teak, ck)
## CylinderGeometry
const g = new THREE.CylinderGeometry(r, r, L, seg || 6, 1, true)
const g = new THREE.CylinderGeometry(r, r, L, seg || 6, 1, false)
const g = new THREE.CylinderGeometry(R, R, h + 30, 256, 1, true)
const drum = mesh(new THREE.CylinderGeometry(.075, .095, .14, 24), chrome, ck)
## Group
const G = new THREE.Group(), body = new THREE.Group()
const ck = new THREE.Group()
const tillerPivot = new THREE.Group()
const tl = new THREE.Group()
## SphereGeometry
const m = mesh(new THREE.SphereGeometry(9000, 48, 24), mat, parent)
const m = mesh(new THREE.SphereGeometry(9000, 96, 48), mat, parent)
const cmp = mesh(new THREE.SphereGeometry(.06, 20, 12, 0, TAU, 0, Math.PI / 2), glass, ck)
const grip = mesh(new THREE.SphereGeometry(.026, 12, 10), dark, tl)
## TorusGeometry
const hb = mesh(new THREE.TorusGeometry(.17, .05, 8, 16, Math.PI * 1.5), std({ color: "#ff7a1a", roughness: .8 }), body)
const col = new THREE.TorusGeometry(.8, .11, 10, 28)
const a = k / 4 * TAU + .4, lg = new THREE.TorusGeometry(.09, .018, 6, 12)
const arch = new THREE.TorusGeometry(wC / 2 - .1, .06, 8, 20, Math.PI)
## DoubleSide
side: THREE.DoubleSide,   /* a poláris háló háromszögei lefelé néznek – kétoldalas, hogy felülről is látsszon */
ap: hullTex(o), roughness: .3, metalness: 0, clearcoat: 1, clearcoatRoughness: .07, side: THREE.DoubleSide })
map: sailTex(o), side: THREE.DoubleSide, roughness: .85 })
map: jibTex(o), side: THREE.DoubleSide, roughness: .85, transparent: !!o.win })
## PlaneGeometry
const wn = mesh(new THREE.PlaneGeometry(1.75, .16), glass, body)
const wn2 = mesh(new THREE.PlaneGeometry(.42, .14), glass, body)
const comp = mesh(new THREE.PlaneGeometry(.62, .38), dark, body)
const inst = mesh(new THREE.PlaneGeometry(.36, .18), basic({ map: it }), ck)
## Color
value: new THREE.Color(FOTO_EG.hor[0], FOTO_EG.hor[1], FOTO_EG.hor[2]) } },
U.uHaze.value = new THREE.Color(FOTO_EG.hor[0], FOTO_EG.hor[1], FOTO_EG.hor[2])
U.uSunC.value = new THREE.Color(1, .97, .9)
U.uDeep.value = new THREE.Color(.035, .16, .20)
## Mesh
const x = new THREE.Mesh(g, m)
const m = new THREE.Mesh(g, mat)
const e = new THREE.Mesh(chev(6.2, 5.0, .95), mW)
const c = new THREE.Mesh(chev(5.2, 4.1, .55), mC)
## BufferAttribute
g.setAttribute("position", new THREE.BufferAttribute(pos, 3))
g.setAttribute("normal", new THREE.BufferAttribute(nor, 3))
if (uv) g.setAttribute("uv", new THREE.BufferAttribute(uv, 2))
if (col) g.setAttribute("color", new THREE.BufferAttribute(col, 3))
## Matrix4
const m = new THREE.Matrix4()
return [g, new THREE.Matrix4().compose(a.clone(), q, new THREE.Vector3(1, 1, 1))]
const v = wp.clone().applyMatrix4(new THREE.Matrix4().copy(cam.matrixWorld).invert())
const I4 = new THREE.Matrix4()
## ConeGeometry
const g2 = new THREE.ConeGeometry(.13, .3, 4)
const ns = new THREE.ConeGeometry(.018, .045, 6)
const tg = new THREE.ConeGeometry(.035, .3, 6)
const tip = new THREE.ConeGeometry(.022, .07, 8)
## MeshBasicMaterial
const m = new THREE.MeshBasicMaterial(o)
const o = m.material, n = new THREE.MeshBasicMaterial({ map: o.map || null, side: THREE.DoubleSide, vertexColors: true, transparent: o.transparent, opacity: o.opacity })
const fr = mesh(shell(.46, .585, 1.7), new THREE.MeshBasicMaterial({ map: tex("wave-" + d.vk), alphaTest: .45, side: THREE.DoubleSide }), up)
const bk = mesh(shell(.47, .575, 1.5), new THREE.MeshBasicMaterial({ map: tex("hatoldal"), alphaTest: .45, side: THREE.DoubleSide }), up)
## Float32BufferAttribute
g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3))
g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2))
## BufferGeometry
const g = new THREE.BufferGeometry()
const g = new THREE.BufferGeometry()
const g = new THREE.BufferGeometry()
const g = new THREE.BufferGeometry()
## MeshPhysicalMaterial
const hullMat = new THREE.MeshPhysicalMaterial({ map: hullTex(o), roughness: .3, metalness: 0, clearcoat: 1, clearcoatRoughness: .07, side: THREE.DoubleSide })
const hm = new THREE.MeshPhysicalMaterial({ map: hullTex(o), roughness: .3, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, side: THREE.DoubleSide })
const capMat = new THREE.MeshPhysicalMaterial({ color: col.clone().multiplyScalar(.82), roughness: .7, sheen: .6, sheenColor: col.clone().lerp(new THREE.Color('#fff'), .3) })
const hairMat = windify(new THREE.MeshPhysicalMaterial({ color: col, roughness: .42, metalness: 0, clearcoat: .25, clearcoatRoughness: .55, sheen: 1, sheenRoughness: .45, sheenColor: c
## CapsuleGeometry
const ua = new THREE.CapsuleGeometry(.048, .2, 3, 6)
const fa = new THREE.CapsuleGeometry(.042, .2, 3, 6)
const th = new THREE.CapsuleGeometry(.07, .28, 3, 6)
const sn = new THREE.CapsuleGeometry(.058, .28, 3, 6)
## Vector2
value: new THREE.Vector2() }, uWind: { value: WIND_DIR }, uW: { value: wv }, uSun: { value: opt.sun || SUN }, uCam: { value: new THREE.Vector3() }, uGust:
value: new THREE.Vector2(1, 0) },
value: new THREE.Vector2(1, 0) }, uHaze: { value: new THREE.Color(.84, .89, .91) }, uLight: { value: 1 }, uSpec: { value: 1 }, uFlk: { value: 0 },
* .72], [.56, H * .9], [.3, H * 1.0], [.1, H * 1.05], [0, H * 1.06]].map(([r, y]) => new THREE.Vector2(r, y))
## MeshStandardMaterial
const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: .6, metalness: 0 }, o))
dark: new THREE.MeshStandardMaterial({ color: '#1b1412', roughness: .6 }),
mouth: new THREE.MeshStandardMaterial({ color: '#4a1a1e', roughness: .8 }),
brow: new THREE.MeshStandardMaterial({ color: o.brow, roughness: .85 }),
## Shape
const cab = new THREE.Shape()
const sp = new THREE.Shape()
const shape = new THREE.Shape()
const sp = new THREE.Shape(), x = -w / 2, y = -h / 2
## AdditiveBlending
amT, transparent: true, opacity: .5, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), env)
color: "#ffd166", transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending }), M = {}
color: "#ffd166", transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending }), M.orbit)
mT, transparent: true, opacity: .75, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), M.gate)
## SRGBColorSpace
t.colorSpace = THREE.SRGBColorSpace
tex.colorSpace = THREE.SRGBColorSpace
tex.colorSpace = THREE.SRGBColorSpace
tex.colorSpace = THREE.SRGBColorSpace
## CatmullRomCurve3
tg.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts(sd, -.035, .06)), 60, .022, 6, false), I4])
rg.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts(sd, .012, -.035)), 60, .03, 6, false), I4])
mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, .035, 6, false), rail, G).userData.noMerge = 1
const gr = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", .2), 40, .011, 8, false)
## Quaternion
m.compose(new THREE.Vector3(x || 0, y || 0, z || 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0, "YXZ")), new THREE.Vector3(sx || 1, sy || 1, sz || 1))
const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())
const Mx = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(1, 1, 1), off = (W.t * 5) % 14
const R = W.root, q = new THREE.Quaternion(), cam = T.sceneEl.camera, cq = new THREE.Quaternion()
## ShaderMaterial
const mat = new THREE.ShaderMaterial({
const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
const mat = new THREE.ShaderMaterial({
const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 } },
## TubeGeometry
tg.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts(sd, -.035, .06)), 60, .022, 6, false), I4])
rg.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts(sd, .012, -.035)), 60, .03, 6, false), I4])
mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, .035, 6, false), rail, G).userData.noMerge = 1
const gr = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", .2), 40, .011, 8, false)
## ExtrudeGeometry
const cg = new THREE.ExtrudeGeometry(cab, { depth: 2.75, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2 })
const eg = new THREE.ExtrudeGeometry(sp, { depth: w, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 2 })
const gh = new THREE.ExtrudeGeometry(rrect(.56, .66, .05), { depth: .075, bevelEnabled: true, bevelThickness: .014, bevelSize: .014, bevelSegments: 3, curveSegments:
const gb = new THREE.ExtrudeGeometry(sp, { depth: .012, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 2 })
## BufferGeometryUtils
console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. All geometries must have compatible attributes
console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. All geometries must have compatible attributes
console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. Make sure all geometries have the same number of attributes.' )
console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. .morphTargetsRelative must be consistent throughout all geometries.'
## Vector4
const wv = WAVES.map(([a, L, A, Q]) => new THREE.Vector4(a * D2R, TAU / L, A, Q))
value: [0, 1, 2, 3, 4, 5, 6, 7].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uFoam: { value: 1 }, uHull: { value: [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uHullS: { val
const v4 = () => [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector4()), v2 = () => [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector2())
value: new THREE.Vector4() }, uKg2: { value: new THREE.Vector4(0, 0, 1, 0) },
## CircleGeometry
const iris = mk(new THREE.CircleGeometry(er * .58, 40), new THREE.MeshPhysicalMaterial({ map: irisTexture(o.iris), roughness: .3, clearcoat: 1 }), ball, V(0, 0, er * .965
mesh(new THREE.CircleGeometry(er * 1.5, 32), lens, head, V(s * f.ex, f.ey, z - .001), null, null, false)
mesh(new THREE.CircleGeometry(er * 1.15, 28), lens, f.g, V(s * f.ex, f.ey - er * .3, z - .001), null, null, false)
const glow = new THREE.Mesh(new THREE.CircleGeometry(.92, 48), new THREE.MeshBasicMaterial({ color: "#3a78b8", transparent: true, opacity: .35, fog: false }))
## CanvasTexture
const t = new THREE.CanvasTexture(c)
const g = cv.getContext("2d"), w = 1024, h = 1024, tex = new THREE.CanvasTexture(cv)
const t = new THREE.CanvasTexture(cv)
const t = new THREE.CanvasTexture(c)
## RepeatWrapping
t.wrapS = t.wrapT = THREE.RepeatWrapping
tex.wrapS = THREE.RepeatWrapping
tex.wrapS = THREE.RepeatWrapping
tex.wrapS = THREE.RepeatWrapping
## LatheGeometry
mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(26), 28), m, g)
const g = new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 48, Math.PI * .62, Math.PI * .76)
const g = new THREE.LatheGeometry(pts, o.segs ?? 72, o.phi0 ?? 0, o.phiLen ?? Math.PI * 2)
, .42], [.2, .48], [.13, .505]].map(([r, y]) => new THREE.Vector2(r * 1.06, y)), vg = new THREE.LatheGeometry(pr, 40)
## ShapeGeometry
const sg = new THREE.ShapeGeometry(shape)
const ge = new THREE.ShapeGeometry(sh)
const ag = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 7), new THREE.Vector2(5, 1), new THREE.Vector2(2, 1), new THREE.Vector2(2, -6), new THREE.V
const cg = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 1.4), new THREE.Vector2(1.8, -.6), new THREE.Vector2(1.1, -.9), new THREE.Vector2(0, .2), n
## InstancedMesh
M.chev = new THREE.InstancedMesh(cg, basic({ color: "#ffd166", transparent: true, opacity: .85, depthWrite: false }), 90)
const wreath = new THREE.InstancedMesh(leaf, lm, 64)
const N = 2600, im = new THREE.InstancedMesh(tg, tm, N)
const geo = mergeGeoms(parts), im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length)), m4 = new THREE.Matrix4()
## IcosahedronGeometry
+ R2() * .1 - Math.cos(a) * .02, rr = .085 + R2() * .03, sz = .022 + R2() * .02, sg = new THREE.IcosahedronGeometry(sz, 0)
const pg = new THREE.IcosahedronGeometry(.02 + R2() * .012, 0)
const geo = new THREE.IcosahedronGeometry(7.5, 2).toNonIndexed(), n = geo.attributes.position.count, col = new Float32Array(n * 3), base = new Float32Array(n / 3), fy = ne
const eg = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(7.53, 2))
## BackSide
side: THREE.BackSide, depthWrite: false, fog: false,
side: THREE.BackSide, depthWrite: false, fog: false,
map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, fog: false })
m2.side = THREE.BackSide
## TextureLoader
const big = maxT >= 8192 && !phone, L = new THREE.TextureLoader()
const lt = new THREE.TextureLoader().load(o.logoImg)
const t = new THREE.TextureLoader().load("img/melleny/" + n + ".webp")
const lt = new THREE.TextureLoader().load("img/zephyr-hajo-logo.png", (t) => { t.colorSpace = THREE.SRGBColorSpace
## Box3
const bb = new THREE.Box3()
const bb = new THREE.Box3()
const bb = new THREE.Box3().setFromBufferAttribute(jm.geometry.attributes.position)
const bb = new THREE.Box3().setFromObject(g)
## Euler
ompose(new THREE.Vector3(x || 0, y || 0, z || 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0, "YXZ")), new THREE.Vector3(sx || 1, sy || 1, sz || 1))
(this.props.sword) keepUpright(this.props.sword, new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0, .08)))
const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2))
mpose(new THREE.Vector3(x, landY(x, z) - .02, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rand() * TAU, 0)), new THREE.Vector3(s, s * (.7 + rand() * .6), s))
## MathUtils
= THREE.MathUtils
aT[i] = THREE.MathUtils.clamp(-y / (H * 2), 0, 1)
const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp
= THREE.MathUtils
## LinearMipmapLinearFilter
tex.minFilter = THREE.LinearMipmapLinearFilter
RB.tex.minFilter = THREE.LinearMipmapLinearFilter
RB.btex.minFilter = THREE.LinearMipmapLinearFilter
t.minFilter = THREE.LinearMipmapLinearFilter
## SpriteMaterial
const m = new THREE.SpriteMaterial(o)
const sm = new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false })
const sm = new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false, fog: false })
const m = new THREE.SpriteMaterial({ map: glowTex(), color: new THREE.Color(col), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false
## Sprite
const sp = new THREE.Sprite(sm)
M.sign = new THREE.Sprite(sm)
S.foulB = new THREE.Sprite(sm)
const s = new THREE.Sprite(m)
## LinearFilter
tex.minFilter = THREE.LinearFilter
t.magFilter = THREE.LinearFilter
t.magFilter = t.minFilter = THREE.LinearFilter
t.magFilter = THREE.LinearFilter
## Points
const pts = new THREE.Points(g, m)
NGT.shore = new THREE.Points(g, NGT.shoreM)
const pt = new THREE.Points(g, m)
G.add(new THREE.Points(g, m))
## Plane
const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), -waterY)
const _pl = new THREE.Plane(), _ray = new THREE.Ray(), _hit = new THREE.Vector3()
const pl = new THREE.Plane()
const pl = new THREE.Plane()
## MeshMatcapMaterial
nmat = shiny ? new THREE.MeshMatcapMaterial(Object.assign(base, { matcap: vrMatcap(shiny) })) : new THREE.MeshBasicMaterial(base)
else if (m0.isMeshMatcapMaterial) mat = new THREE.MeshMatcapMaterial({ vertexColors: true, matcap: m0.matcap, side: m0.side, flatShading: m0.flatShading })
_lmGold = new THREE.MeshMatcapMaterial({ matcap: t, color: "#ffffff" })
_lmGoldN = new THREE.MeshMatcapMaterial({ matcap: t, color: "#ffffff" })
## PointLight
const l = new THREE.PointLight(c, 0, S.pb ? 4 : 9, 1.4)
const sp = new THREE.PointLight("#ffe2b0", 2.2, 9, 1.4)
const rim = new THREE.PointLight("#7fb8ff", 1.6, 9, 1.4)
const pl = new THREE.PointLight("#ffc27a", 1.4, 9, 1.6)
## DataTexture
const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat)
const t = new THREE.DataTexture(RW.fd, N, N, THREE.RGBAFormat)
const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat)
const t = new THREE.DataTexture(out, Wd, Hd, THREE.RGBAFormat)
## RGBAFormat
const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat)
const t = new THREE.DataTexture(RW.fd, N, N, THREE.RGBAFormat)
const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat)
const t = new THREE.DataTexture(out, Wd, Hd, THREE.RGBAFormat)
## Ray
const _pl = new THREE.Plane(), _ray = new THREE.Ray(), _hit = new THREE.Vector3()
p = new THREE.Ray(src.o, src.d).intersectPlane(pl, new THREE.Vector3())
const p = new THREE.Ray(src.o, src.d).intersectPlane(pl, new THREE.Vector3())
## Path
const sp = rrect(.52, .6, .035), ho = new THREE.Path()
if (holes) holes.forEach(h => sh.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p.x, p.y)))))
const [z0, z1, cw] = o.cockpit, hole = new THREE.Path()
## LineBasicMaterial
const tm = new THREE.LineBasicMaterial({ color: "#d61f26" }), tm2 = new THREE.LineBasicMaterial({ color: "#1e8e4f" })
const lm = new THREE.LineBasicMaterial({ color: "#5d6369", fog: false })
## InstancedBufferAttribute
const aP = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4), aV = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4), aS = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4)
## OctahedronGeometry
const g = new THREE.OctahedronGeometry(.09, 0)
if (near && rnd() < .55) P(new THREE.OctahedronGeometry(1, 0).scale(hh * .16, hh * .55, hh * .16), rnd() < .5 ? "#3e6a2e" : "#4c7a36", 0, hh * .55)
## SplineCurve
mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(26), 28), m, g)
const lg = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 44), P = lg.attributes.position, U = lg.attributes.uv
## RingGeometry
const foam = mesh(new THREE.RingGeometry(.82, 1.25, 28), basic({ color: "#ffffff", transparent: true, opacity: .35, depthWrite: false, side: THREE.DoubleSide }), g)
const r1 = new THREE.Mesh(new THREE.RingGeometry(.255, .272, 64), rM)
## Matrix3
nst sun = new THREE.Vector3(.38, .82, .42).normalize(), n = new THREE.Vector3(), nm = new THREE.Matrix3(), done = new Set()
const v = new THREE.Vector3(), nm = new THREE.Matrix3(), c = new THREE.Color()
## FrontSide
ughness: .8, sheenColor: c.clone().lerp(new THREE.Color('#ffffff'), .35), side: o.side ?? THREE.FrontSide, metalness: o.metal ?? 0, clearcoat: o.cc ?? 0 })
o.mat.side = THREE.FrontSide
## PointsMaterial
const m = new THREE.PointsMaterial({ color: "#8fb6d6", size: .07, transparent: true, opacity: .55, fog: false, depthWrite: false })
const lm = new THREE.PointsMaterial({ size: 7, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, ma
## DynamicDrawUsage
a.setUsage(THREE.DynamicDrawUsage)
m.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
## MeshDepthMaterial
const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
## RGBADepthPacking
depthPacking: THREE.RGBADepthPacking })
## Object3D
const dummy = new THREE.Object3D()
## Line
const ln = new THREE.Line(tg, i % 2 ? tm2 : tm)
## Raycaster
const rc = new THREE.Raycaster(), surf = []
## DirectionalLight
NGT.moonL = new THREE.DirectionalLight("#9fb2d8", 0)
## EdgesGeometry
const eg = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(7.53, 2))
## LineSegments
g.add(new THREE.LineSegments(eg, lm))
## QuadraticBezierCurve3
const crv = new THREE.QuadraticBezierCurve3(p0, p0.clone().lerp(p1, .5).add(new THREE.Vector3(0, -.45, 0)), p1)
## DodecahedronGeometry
const r = .35 + rand() * .4, g = new THREE.DodecahedronGeometry(r, 0)
## InstancedBufferGeometry
const N = 1600, base = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry()
## ClampToEdgeWrapping
t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping
## MeshLambertMaterial
const m = new THREE.MeshLambertMaterial(Object.assign({ side: THREE.DoubleSide }, o))

# Minden metódushívás neve (darabszám ≥3) – ezek közül a three.js / canvas / DOM tagokat kell a rétegnek tudnia
set:782, forEach:776, sin:742, push:726, translate:593, beginPath:581, fillRect:483, lineTo:458, fill:443, add:441, Vector3:432, BoxGeometry:414, fillText:354, cos:354, CylinderGeometry:350, moveTo:328, addColorStop:303, stroke:297, max:286, random:261, Group:247, min:235, abs:212, arc:206, map:160, SphereGeometry:158, clone:149, hypot:145, save:141, restore:141, rotateX:120, TorusGeometry:119, copy:118, closePath:118, setAttribute:117, atan2:116, btn:113, PlaneGeometry:104, scale:99, pow:90, round:85, createLinearGradient:84, slice:84, floor:82, Color:81, Mesh:79, connect:76, quadraticCurveTo:71, ellipse:70, rotateZ:70, rotateY:69, normalize:68, BufferAttribute:64, getX:60, warn:56, setLineDash:55, computeVertexNormals:54, Matrix4:54, filter:53, ConeGeometry:52, setScalar:52, now:50, MeshBasicMaterial:46, Float32BufferAttribute:46, BufferGeometry:45, setIndex:43, sign:43, getY:42, MeshPhysicalMaterial:42, concat:42, assign:41, CapsuleGeometry:40, test:39, Vector2:39, addScaledVector:38, setItem:37, MeshStandardMaterial:36, getContext:36, rotate:36, multiplyScalar:35, getItem:33, clip:33, update:33, indexOf:33, getZ:32, toFixed:32, createRadialGradient:32, remove:32, replace:32, strokeRect:31, outBus:30, keys:30, sort:30, setRGB:30, createElement:28, measureText:28, drawImage:28, Shape:27, dispose:26, createGain:26, sheer:26, start:25, setValueAtTime:25, applyMatrix4:24, clearRect:24, linearRampToValueAtTime:22, traverse:22, getWorldPosition:22, ac:21, stop:21, lerp:21, some:20, createBiquadFilter:20, bezierCurveTo:20, toUpperCase:20, updateMatrixWorld:19, exponentialRampToValueAtTime:19, CatmullRomCurve3:19, sub:19, fromBufferAttribute:19, stringify:19, destroy:19, Quaternion:18, subVectors:18, sqrt:18, setMatrixAt:18, show:18, then:18, ShaderMaterial:17, TubeGeometry:17, ExtrudeGeometry:17, setY:17, join:16, exp:16, worldToLocal:16, find:16, error:16, Z:16, length:15, setFromUnitVectors:15, createBufferSource:15, Vector4:15, findIndex:15, CircleGeometry:15, ceil:14, rect:14, noiseBuf:14, has:14, addEventListener:14, CanvasTexture:13, roundRect:13, get:13, setXYZ:13, LatheGeometry:12, ShapeGeometry:12, parse:12, InstancedMesh:12, toNonIndexed:11, lookAt:11, toString:11, createOscillator:10, strokeText:10, setZ:10, dot:10, row:10, close:10, imul:10, updateMatrix:10, mergeGeometries:10, camYaw:10, setFromEuler:9, setTargetAtTime:9, distanceTo:9, acos:9, camObj:9, split:9, IcosahedronGeometry:9, invert:8, load:8, title:8, buttons:8, applyAxisAngle:8, from:8, isArray:8, catch:8, getWorldQuaternion:8, applyQuaternion:8, crossVectors:8, _palm:8, headPos:8, setColorAt:8, frame:8, TextureLoader:7, setX:7, values:7, appendChild:7, padStart:7, multiply:7, preventDefault:7, place:7, trim:7, Box3:7, makeTranslation:7, setHSL:7, compose:6, Euler:6, tick:6, splice:6, getAttribute:6, getIndex:6, constructor:6, open:6, json:6, act:6, SpriteMaterial:5, Sprite:5, setPosition:5, negate:5, localToWorld:5, steer:5, setFromAxisAngle:5, getElementById:5, lengthSq:5, deleteAttribute:5, getHexString:5, reverse:5, reduce:5, charCodeAt:5, log:5, Points:5, premultiply:5, setHex:5, atan:5, pulse:4, Plane:4, hint:4, MeshMatcapMaterial:4, computeBoundingBox:4, shift:4, delete:4, mergeAttributes:4, toTrianglesDrawMode:4, getPointAt:4, _legs:4, keel:4, getImageData:4, setFromRotationMatrix:4, hit:4, click:4, PointLight:4, flatMap:4, DataTexture:4, setDrawRange:4, tan:3, computeBoundingSphere:3, cross:3, getPoints:3, Ray:3, intersectPlane:3, Path:3, podSet:3, transformDirection:3, querySelectorAll:3, log10:3, cancel:3, getVoices:3, speak:3, hasAttribute:3, applyBoneTransform:3, computeFrenetFrames:3, apply:3, setExpr:3, includes:3, LineBasicMaterial:3, multiplyMatrices:3, getPoint:3, zOf:3, getMaxAnisotropy:3, setHov:3, getSize:3, identity:3, toLowerCase:3, setFromObject:3, makeRotationY:3, resolve:3, say:3, InstancedBufferAttribute:3, makeRotationFromQuaternion:3

# Használt tulajdonságok
position:856, rotation:463, userData:401, visible:257, scale:238, map:189, material:136, geometry:121, name:115, count:112, side:78, color:68, needsUpdate:68, parent:66, uniforms:65, renderOrder:59, frustumCulled:43, castShadow:42, opacity:39, quaternion:36, children:24, colorSpace:21, onBeforeCompile:19, receiveShadow:18, anisotropy:15, wrapS:12, emissive:9, wrapT:8, emissiveIntensity:8, repeat:7, transparent:7, metalness:5, instanceMatrix:5, roughness:4, vertexColors:4, flatShading:4, depthWrite:3, layers:3, clearcoat:2, alphaTest:2, offset:2, blending:2, fog:2, depthTest:2, toneMapped:2, instanceColor:2, sheen:1, transmission:1, wireframe:1, onBeforeRender:1