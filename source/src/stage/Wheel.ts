// The projects chakra as a real 3D object: turned gold, forged blades, carved lotus and framed game pictures.
// The rim turns; the hub in the middle never does. One unit is the radius of the wheel.
import * as THREE from 'three'
import { M, many, mesh, studio, V } from './gold'

const FOV = 24, EDGE = 1.2, TAU = Math.PI * 2
export type Spot = { x: number; y: number; k: number }
const P = (r: number, a: number, z = 0) => V(Math.cos(a) * r, Math.sin(a) * r, z)

// A curved blade with a raised spine and two ground edges, so each side catches the light differently.
function blades(n: number, every: number, pick: (i: number) => boolean) {
  const pos: number[] = [], idx: number[] = [], N = 20, st = TAU / n
  const q = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, t: number) => a.clone().multiplyScalar((1 - t) ** 2).addScaledVector(b, 2 * t * (1 - t)).addScaledVector(c, t * t)
  // each ground face is its own smooth strip, so the spine and the edges stay crisp
  const strip = (A: THREE.Vector3[], B: THREE.Vector3[], flip: boolean) => { const o = pos.length / 3; A.forEach((p, i) => { pos.push(p.x, p.y, p.z, B[i].x, B[i].y, B[i].z) }); for (let k = 0; k < A.length - 1; k++) { const i = o + k * 2; flip ? idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2) : idx.push(i, i + 2, i + 1, i + 1, i + 2, i + 3) } }
  for (let i = 0; i < n; i++) { if (!pick(i % every)) continue; const a = i * st, L: THREE.Vector3[] = [], R: THREE.Vector3[] = [], S: THREE.Vector3[] = []
    for (let k = 0; k <= N; k++) { const t = k / N, l = q(P(.865, a + st * .5), P(.965, a + st * .34), P(1, a - st * .5), t), r = q(P(.865, a - st * .5), P(.915, a - st * .46), P(1, a - st * .5), t); L.push(l); R.push(r); const m = l.clone().lerp(r, .42); m.z = .036 * (1 - t) ** .7 + .001; S.push(m) }
    const D = S.map(p => V(p.x, p.y, -p.z)); strip(L, S, true); strip(S, R, true); strip(L, D, false); strip(D, R, false) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g
}
// A ring turned on a lathe. Profile points are [radius, height].
function ring(profile: [number, number][], seg = 180) { const c = new THREE.SplineCurve(profile.map(p => new THREE.Vector2(...p))), g = new THREE.LatheGeometry(c.getPoints(profile.length * 5), seg); g.rotateX(Math.PI / 2); return g }
function petal(w: number, l: number, curl: number) {
  const g = new THREE.PlaneGeometry(1, 1, 10, 16), p = g.getAttribute('position')
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, v = p.getY(i) + .5, wd = Math.sin(Math.PI * Math.min(1, v * .93 + .16)) ** .75 * (1 - v ** 6) ; p.setXYZ(i, u * wd * w, v * l, .012 + curl * Math.sin(v * 2.2) + (1 - u * u) * .022 * wd - Math.abs(u) ** 2 * .01 + .007 * (1 - Math.min(1, Math.abs(u) * 7)) * wd) }
  g.computeVertexNormals(); return g
}
function frame(w: number, h: number, b: number) {
  const rr = (x: number, y: number, r: number, s: THREE.Shape | THREE.Path) => { s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y) }
  const s = new THREE.Shape(), hole = new THREE.Path(); rr(w / 2 + b, h / 2 + b, .016, s); rr(w / 2, h / 2, .008, hole); s.holes.push(hole)
  return new THREE.ExtrudeGeometry(s, { depth: .014, bevelEnabled: true, bevelSize: .005, bevelThickness: .007, bevelSegments: 3, curveSegments: 6 })
}

export class Wheel3D {
  private gl: THREE.WebGLRenderer; private sc = new THREE.Scene(); private cam = new THREE.PerspectiveCamera(FOV, 1, .1, 50)
  private tilt = new THREE.Group(); private rim = new THREE.Group(); private plates: { g: THREE.Group; m: THREE.MeshPhysicalMaterial; glow: THREE.Sprite; pin: THREE.Object3D; k: number }[] = []; private size = 1; private ro: ResizeObserver; private tex: THREE.Texture[] = []; private env: THREE.Texture

  constructor(private canvas: HTMLCanvasElement, games: { img: string; accent: string }[]) {
    const gl = this.gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.08; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap
    this.env = this.sc.environment = studio(gl); this.sc.environmentIntensity = .62; this.cam.position.z = EDGE / Math.tan(FOV * Math.PI / 360)
    const key = new THREE.DirectionalLight('#ffe0b4', 3.4); key.position.set(-2.4, 3.4, 3.6); key.castShadow = true; key.shadow.mapSize.setScalar(innerWidth < 820 ? 1024 : 2048); const c = key.shadow.camera; c.left = c.bottom = -1.2; c.right = c.top = 1.2; c.near = 1; c.far = 9; key.shadow.normalBias = .006; key.shadow.bias = -.0005; key.shadow.radius = 5
    const fire = new THREE.DirectionalLight('#ff7a2c', 2.6); fire.position.set(3, -2.5, 1.2); const cool = new THREE.DirectionalLight('#9cc4ff', 1.1); cool.position.set(3, 3, -1); this.sc.add(key, fire, cool, this.tilt); this.tilt.add(this.rim)
    const n = games.length; this.build(n)
    const T = new THREE.TextureLoader(), W = .342, H = .1924, fr = frame(W, H, .017), face = new THREE.PlaneGeometry(W, H), back = new THREE.BoxGeometry(W + .03, H + .03, .014), bead = new THREE.SphereGeometry(1, 10, 8)
    games.forEach((g, i) => {
      const o = new THREE.Group(), m = M.gold.clone(), t = T.load(g.img, () => { this.idle = 0 }); this.tex.push(t); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
      mesh(back, M.goldOld, o).position.z = -.006; const pic = new THREE.Mesh(face, new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); pic.position.z = .0035; o.add(pic); mesh(fr, m, o).position.z = -.002
      many(bead, M.gold, 4, o, (k, b) => { b.position.set((k % 2 ? 1 : -1) * (W / 2 + .009), (k < 2 ? 1 : -1) * (H / 2 + .009), .018); b.scale.setScalar(.0125) })
      const pin = mesh(new THREE.CylinderGeometry(.03, .045, .09, 20), M.goldOld, this.rim); pin.rotation.x = Math.PI / 2; pin.position.copy(P(.712, -i / n * TAU, .045))
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: g.accent, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false })); glow.scale.set(.82, .6, 1); glow.position.z = -.16; o.add(glow)
      m.emissive.set(g.accent); m.emissiveIntensity = 0; this.tilt.add(o); this.plates.push({ g: o, m, glow, pin, k: 0 })
    })
    this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(canvas); this.fit()
  }

  private build(n: number) {
    const R = this.rim, bead = new THREE.SphereGeometry(1, 12, 8), steel = new THREE.MeshPhysicalMaterial({ color: '#f3d49a', metalness: 1, roughness: .2, envMapIntensity: 1.7, flatShading: false }), copper = new THREE.MeshPhysicalMaterial({ color: '#d9692c', metalness: 1, roughness: .24, envMapIntensity: 1.9, emissive: '#5a1600', emissiveIntensity: .8 })
    mesh(blades(n * 3, 3, i => i !== 0), steel, R); mesh(blades(n * 3, 3, i => i === 0), copper, R)
    // the heavy rim: outer moulding, engraved channel, inner moulding
    mesh(ring([[.868, -.04], [.886, 0], [.88, .045], [.862, .058], [.846, .046], [.842, .02]]), M.gold, R)
    const eng = M.engraved(n * 2.5); eng.side = THREE.FrontSide; eng.bumpScale = 3.5; mesh(ring([[.848, .018], [.82, .03], [.79, .034], [.76, .03], [.735, .018]]), eng, R)
    mesh(ring([[.74, .018], [.735, .046], [.72, .056], [.705, .046], [.7, 0], [.712, -.04]]), M.gold, R); mesh(ring([[.865, -.045], [.79, -.05], [.705, -.045]], 90), M.goldOld, R).material = new THREE.MeshPhysicalMaterial({ color: '#8a5a18', metalness: 1, roughness: .5, side: THREE.DoubleSide })
    many(bead, M.gold, n * 16, R, (i, o) => { o.position.copy(P(.836, i / (n * 16) * TAU, .036)); o.scale.setScalar(.0088) })
    // gems set between the pictures
    for (const [k, mat] of [[0, M.ruby], [1, M.emerald]] as const) many(bead, mat, n, R, (i, o) => { o.position.copy(P(.79, (i + .5 + (k ? .22 : 0)) / n * TAU, .04)); o.scale.set(k ? .013 : .022, k ? .013 : .022, .014) })
    many(new THREE.TorusGeometry(.027, .0065, 8, 24), M.gold, n, R, (i, o) => { o.position.copy(P(.79, (i + .5) / n * TAU, .038)) })
    // spokes turned like table legs, with slim rods between them
    const turned = new THREE.LatheGeometry(new THREE.SplineCurve([[.012, 0], [.034, .02], [.026, .05], [.019, .075], [.032, .13], [.036, .19], [.026, .26], [.015, .31], [.03, .335], [.03, .352], [.014, .375], [.022, .41], [.03, .435], [.012, .45]].map(p => new THREE.Vector2(...(p as [number, number])))).getPoints(70), 22)
    const spoke = (i: number, o: THREE.Object3D, off: number, r0: number) => { const a = (i + off) / n * TAU; o.position.copy(P(r0, a)); o.rotation.z = a - Math.PI / 2 }
    const sp = many(turned, M.gold, n, R, (i, o) => spoke(i, o, .5, .27)); sp.castShadow = true; const rod = new THREE.CylinderGeometry(.0065, .0095, .46, 10); rod.translate(0, .23, 0); many(rod, M.goldOld, n, R, (i, o) => spoke(i, o, 0, .26)).castShadow = true
    many(new THREE.TorusGeometry(.018, .006, 8, 18), M.gold, n, R, (i, o) => { spoke(i, o, 0, .48); o.rotateX(Math.PI / 2) })
    // lotus at the heart of the rim
    const a = petal(.056, .2, .035), b = petal(.05, .15, .075), rose = new THREE.MeshPhysicalMaterial({ color: '#c8802c', metalness: 1, roughness: .36, side: THREE.DoubleSide, envMapIntensity: 1.6 }), gold2 = M.gold.clone(); gold2.side = THREE.DoubleSide
    many(a, rose, 20, R, (i, o) => { const t = (i + .5) / 20 * TAU; o.position.copy(P(.235, t, .004)); o.rotation.z = t - Math.PI / 2 }).castShadow = true; many(b, gold2, 20, R, (i, o) => { const t = i / 20 * TAU; o.position.copy(P(.235, t, .016)); o.rotation.z = t - Math.PI / 2 }).castShadow = true
    // the still hub: a dark polished dome in a gold mount. It is not part of the rim, so it never turns.
    const H = new THREE.Group(); H.position.z = .07; this.tilt.add(H)
    mesh(ring([[.3, -.03], [.302, .01], [.292, .034], [.276, .04], [.262, .03], [.256, .008]]), M.gold, H); many(bead, M.pearl, 54, H, (i, o) => { o.position.copy(P(.253, i / 54 * TAU, .02)); o.scale.setScalar(.0092) })
    const dome = new THREE.SphereGeometry(.62, 64, 20, 0, TAU, 0, .41); dome.rotateX(Math.PI / 2); dome.translate(0, 0, -.57); mesh(dome, new THREE.MeshPhysicalMaterial({ color: '#150b05', roughness: .3, clearcoat: 1, clearcoatRoughness: .14, envMapIntensity: .55 }), H)
  }

  // Draw only while something moves, and draw fewer pixels if this device falls behind.
  private idle = 0; private was = [0, 0, 0, 0]; private slow = { sum: 0, n: 0, k: 1 }
  private pace(dt: number) { const q = this.slow; if (q.k < .5) return; q.sum += dt; if (++q.n < 45) return; if (q.sum / q.n > .027) { q.k *= .74; if (q.k < .6) this.gl.shadowMap.autoUpdate = false; this.fit() } q.sum = q.n = 0 }

  private fit() { this.idle = 0; const s = this.canvas.clientWidth; if (!s) return; this.size = s; this.gl.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75) * this.slow.k); this.gl.setSize(s, s, false) }

  /** rot is in degrees, clockwise like CSS. Returns where each picture is, so the real buttons can sit on top. */
  render(dt: number, rot: number, focus: number, sel: number, px: number, py: number, out: Spot[]) {
    const w = this.was; if (Math.abs(w[0] - rot) > .004 || Math.abs(w[1] - px) > .0005 || Math.abs(w[2] - py) > .0005 || w[3] !== sel) this.idle = 0; this.was = [rot, px, py, sel]; if (++this.idle > 70) return; this.pace(dt)
    const n = this.plates.length, step = 360 / n, half = this.size / 2, v = V(); this.tilt.rotation.set(-.1 - py * .07, .17 + px * .1, 0); this.rim.rotation.z = -rot * Math.PI / 180
    this.plates.forEach((p, i) => {
      const d = ((i * step + rot - focus + 180) % 360 + 360) % 360 - 180, a = -(d + focus) * Math.PI / 180, near = Math.max(0, 1 - Math.abs(d) / (step * .8)), e = near * near * (3 - 2 * near); p.k += ((sel === i ? near : 0) - p.k) * Math.min(1, dt * 9)
      p.g.position.copy(P(.712, a, .1 + e * .2)); p.g.scale.setScalar(1 + e * .46); p.m.emissiveIntensity = .05 + p.k * .28; p.glow.material.opacity = p.k * .42
      this.tilt.updateMatrixWorld(); v.copy(p.g.position).applyMatrix4(this.tilt.matrixWorld).project(this.cam); const z = v.copy(p.g.position).applyMatrix4(this.tilt.matrixWorld).z, q = v.copy(p.g.position).applyMatrix4(this.tilt.matrixWorld).project(this.cam), s = out[i] ?? (out[i] = { x: 0, y: 0, k: 1 }); s.x = q.x * half; s.y = -q.y * half; s.k = (1 + e * .46) * this.cam.position.z / (this.cam.position.z - z)
    })
    this.gl.render(this.sc, this.cam)
  }
  dispose() { this.ro.disconnect(); this.tex.forEach(t => t.dispose()); this.env.dispose(); this.sc.traverse(o => (o as THREE.Mesh).geometry?.dispose?.()); this.gl.dispose() }
}
let H: THREE.Texture | null = null
function halo() { if (H) return H; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!, q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.45, 'rgba(255,255,255,.42)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return H = new THREE.CanvasTexture(c) }
