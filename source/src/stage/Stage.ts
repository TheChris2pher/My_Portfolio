// The 3D stage that floats above every page: the archer, the five targets and the arrow in flight.
import * as THREE from 'three'
import { Archer } from './archer'
import { ARROW_LEN, Bolt } from './bolt'
import { M, mesh, studio } from './gold'
import { loadPack } from './pack'
import { layoutFor, PAGES, type Layout, type Page } from './layout'
import { ACCENT, paintTarget, TRAIL } from './targets'

const FOV = 26, lerp = (a: number, b: number, k: number) => a + (b - a) * k
const damp = (a: number, b: number, l: number, dt: number) => lerp(a, b, 1 - Math.exp(-l * dt))
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const X = V(1, 0, 0)
const SPARKS = 320

/** Loads the figure and its skin, then starts the stage. */
export async function openStage(canvas: HTMLCanvasElement, still: boolean) {
  const T = new THREE.TextureLoader(), t = (n: string, srgb = true) => T.loadAsync(`arjun/${n}.webp`).then(x => { if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; return x })
  const [pack, skin, eye, brow, lash] = await Promise.all([loadPack('arjun/arjun.bin'), t('skin'), t('eye'), t('brow'), t('lash')])
  return new Stage(canvas, still, new Archer(pack, { skin, eye, brow, lash }, innerWidth >= 820))
}

type Disc = { g: THREE.Group; face: THREE.Group; x: number; y: number; r: number; spin: number; vel: number; hot: number; stuck: THREE.Group; bolt: Bolt; ring: THREE.Mesh }
type Flight = { to: number; t: number; dur: number; curve: THREE.CubicBezierCurve3; done: () => void; size0: number; size1: number }

export class Stage {
  private gl: THREE.WebGLRenderer
  private scene = new THREE.Scene(); private cam = new THREE.PerspectiveCamera(FOV, 1, .1, 200)
  private discs: Disc[] = []; private links: THREE.InstancedMesh
  private arrow = new THREE.Group(); private bolt = new Bolt(); private flight: Flight | null = null
  private W = 1; private H = 1; private L!: Layout; private page: Page = 'home'
  private ptr = { x: 0, y: 0, on: false, t: -1e9 }; private hover = -1
  private cur = { x: 0, y: 0, u: 1, ready: false }
  private raf = 0; private last = 0; private time = 0; private busy = 1; private shake = 0
  private phase: 'idle' | 'draw' | 'loose' = 'idle'; private pt = 0; private order: { i: number; done: () => void } | null = null
  private sp = { pos: new Float32Array(SPARKS * 3), col: new Float32Array(SPARKS * 3), siz: new Float32Array(SPARKS), vel: new Float32Array(SPARKS * 3), life: new Float32Array(SPARKS), max: new Float32Array(SPARKS), base: new Float32Array(SPARKS), i: 0 }
  private points: THREE.Points
  private key = new THREE.DirectionalLight('#ffd9ad', 3.9)

  constructor(canvas: HTMLCanvasElement, private still: boolean, private archer: Archer) {
    this.gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    this.gl.setClearColor(0, 0)
    this.gl.toneMapping = THREE.ACESFilmicToneMapping; this.gl.toneMappingExposure = 1.12; this.gl.shadowMap.enabled = true; this.gl.shadowMap.type = THREE.PCFShadowMap
    this.scene.environment = studio(this.gl); this.scene.environmentIntensity = .5
    this.scene.add(this.cam)
    // warm key from the right, fire behind him, a cool edge from the lightning side
    const key = this.key; key.castShadow = true; key.shadow.mapSize.setScalar(innerWidth < 820 ? 1024 : 2048); key.shadow.bias = -.0006; key.shadow.normalBias = .012; key.shadow.radius = 5; this.scene.add(key, key.target)
    const fire = new THREE.DirectionalLight('#ff8a3c', 4.2); fire.position.set(-8, 3.5, -7); const cool = new THREE.DirectionalLight('#86b6ff', 2.6); cool.position.set(8, 4, -6); this.scene.add(fire, cool, new THREE.HemisphereLight('#ffe3c0', '#2a1408', .12))
    this.scene.add(this.archer.root, this.arrow); this.arrow.add(this.bolt.g); this.arrow.visible = false
    this.links = new THREE.InstancedMesh(new THREE.TorusGeometry(1, .3, 8, 18), M.gold, 90); this.links.frustumCulled = false; this.scene.add(this.links)
    PAGES.forEach(p => this.discs.push(this.makeDisc(p)))
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(this.sp.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.sp.col, 3)); g.setAttribute('size', new THREE.BufferAttribute(this.sp.siz, 1))
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { k: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*k/-m.z;if(size<=0.)gl_Position=vec4(2.,2.,2.,1.);}',
      fragmentShader: 'varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,2.2);gl_FragColor=vec4(mix(c,vec3(1.),a*a),a);\n#include <colorspace_fragment>\n}',
    })); this.points.frustumCulled = false; this.scene.add(this.points)
    addEventListener('pointermove', this.onMove, { passive: true }); addEventListener('pointerdown', this.onMove, { passive: true })
    document.addEventListener('visibilitychange', this.onVis)
    this.resize(innerWidth, innerHeight, true); this.raf = requestAnimationFrame(this.tick)
  }

  dispose() {
    cancelAnimationFrame(this.raf); removeEventListener('pointermove', this.onMove); removeEventListener('pointerdown', this.onMove); document.removeEventListener('visibilitychange', this.onVis)
    this.scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.() }); this.gl.dispose()
  }
  private onVis = () => { this.last = 0 }
  private onMove = (e: PointerEvent) => { this.ptr.x = e.clientX; this.ptr.y = e.clientY; this.ptr.on = true; this.ptr.t = this.time; this.busy = 1.5 }

  setHover(i: number) { this.hover = i; this.busy = 1.5 }
  resize(W: number, H: number, snap = false) {
    this.W = W; this.H = H; this.gl.setPixelRatio(Math.min(devicePixelRatio || 1, W < 820 ? 2 : 1.75) * .74 ** this.slow.level); this.gl.setSize(W, H, false)
    this.cam.aspect = W / H; const d = H / 100 / 2 / Math.tan(FOV * Math.PI / 360); this.cam.position.set(0, 0, d); this.cam.near = d * .2; this.cam.far = d * 3; this.cam.updateProjectionMatrix()
    ;(this.points.material as THREE.ShaderMaterial).uniforms.k.value = d * this.gl.getPixelRatio()
    this.L = layoutFor(W, H, this.page); if (snap) this.snap(); this.busy = 2
  }
  setPage(p: Page, snap = false) { this.page = p; this.L = layoutFor(this.W, this.H, p); this.busy = 2.5; this.discs.forEach((d, i) => { if (PAGES[i] !== p) d.stuck.visible = false }); if (snap) { this.snap(); this.sp.life.fill(0); this.discs.forEach((d, i) => { d.stuck.visible = PAGES[i] === p && p !== 'home' }) } }
  private snap() { const a = this.L.archer; this.cur = { x: a.x, y: a.y, u: a.show ? a.unit : .001, ready: true }; this.discs.forEach((d, i) => { const t = this.L.targets[i]; d.x = t.x; d.y = t.y; d.r = t.r }) }

  /** Aim at target i, loose the arrow, and call done() when it lands. */
  shoot(i: number, done: () => void) {
    if (this.flight || this.order) return false
    if (this.still) { done(); return true }
    this.order = { i, done }; this.phase = 'draw'; this.pt = 0; this.busy = 3
    return true
  }

  // pixels -> world, on the flat plane z = 0 (100 px = 1 unit)
  private w(x: number, y: number, z = 0) { return V((x - this.W / 2) / 100, (this.H / 2 - y) / 100, z) }

  private makeDisc(p: Page): Disc {
    const g = new THREE.Group(), face = new THREE.Group(); g.add(face); this.scene.add(g)
    const tex = new THREE.CanvasTexture(paintTarget(p)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8
    const body = mesh(new THREE.CylinderGeometry(.99, .99, .16, 56), M.goldOld, face, false); body.rotation.x = Math.PI / 2; body.position.z = -.09
    const ring = mesh(new THREE.TorusGeometry(1.0, .085, 14, 72), new THREE.MeshPhysicalMaterial({ color: '#e8a93c', metalness: 1, roughness: .25, emissive: ACCENT[p], emissiveIntensity: 0 }), face, false)
    const disc = new THREE.Mesh(new THREE.CircleGeometry(.96, 64), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); disc.position.z = .005; face.add(disc)
    const stuck = new THREE.Group(), bolt = new Bolt(false); stuck.add(bolt.g); stuck.visible = false; stuck.scale.setScalar(.2)
    const dir = V(1, -.1, -1.15).normalize(); stuck.quaternion.setFromUnitVectors(X, dir); stuck.position.copy(dir).multiplyScalar(-ARROW_LEN * .2); face.add(stuck)
    face.rotation.y = -.3
    return { g, face, x: 0, y: 0, r: 40, spin: 0, vel: 0, hot: 0, stuck, bolt, ring }
  }

  private spark(p: THREE.Vector3, v: THREE.Vector3, size: number, life: number, c: THREE.Color) {
    const s = this.sp, i = s.i = (s.i + 1) % SPARKS
    p.toArray(s.pos, i * 3); v.toArray(s.vel, i * 3); c.toArray(s.col, i * 3); s.base[i] = size; s.life[i] = s.max[i] = life
  }

  private obj = new THREE.Object3D()
  private tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick)
    if (document.hidden) return
    const dt = Math.min(.04, this.last ? (now - this.last) / 1000 : .016)
    // on the inner pages, rest when nothing is moving so phones and laptops stay cool
    const calm = this.page !== 'home' && !this.flight && !this.order
    if (calm && (this.busy -= dt) < 0) { this.last = now; return }
    if (this.still && this.page === 'home' && !this.order && (this.busy -= dt) < 0) { this.last = now; return }
    this.pace(this.last ? now - this.last : 0)
    this.last = now; this.time += dt; this.step(dt); this.gl.render(this.scene, this.cam)
  }

  // If this computer cannot keep up, draw fewer pixels first, then drop the shadows.
  private slow = { sum: 0, n: 0, level: 0 }
  private pace(ms: number) {
    const q = this.slow; if (!ms || ms > 400 || q.level > 3) return
    q.sum += ms; if (++q.n < 45) return
    if (q.sum / q.n > 27) { q.level++; this.gl.setPixelRatio(Math.max(.75, this.gl.getPixelRatio() * .74)); this.gl.setSize(this.W, this.H, false); (this.points.material as THREE.ShaderMaterial).uniforms.k.value = this.cam.position.z * this.gl.getPixelRatio(); if (q.level === 2) this.key.castShadow = false }
    q.sum = q.n = 0
  }

  private step(dt: number) {
    const L = this.L, A = L.archer, c = this.cur, t = this.time, ar = this.archer
    // glide to the layout of the current page
    c.x = damp(c.x, A.show ? A.x : -80, 5, dt); c.y = damp(c.y, A.y, 5, dt); c.u = damp(c.u, A.show ? A.unit : .001, 5, dt)
    const s = c.u / 100, root = ar.root; root.scale.setScalar(s); root.position.copy(this.w(c.x, c.y)); root.visible = c.u > 1

    // --- where is he looking?
    const chest = { x: c.x, y: c.y - 14.9 * c.u }, aimAt = this.order ? this.L.targets[this.order.i] : this.hover >= 0 ? this.L.targets[this.hover]
      : this.ptr.on && (t - this.ptr.t < 7 || this.W >= 820) ? this.ptr : this.L.targets[Math.floor(t / 2.6) % PAGES.length]
    let dx = aimAt.x - chest.x; const dy = chest.y - aimAt.y
    const back = this.order ? 0 : dx < -c.u * 1.5 ? 1 : 0; if (back) dx = -dx
    const want = Math.max(-.5, Math.min(1.25, Math.atan2(dy, Math.max(c.u * 2, dx))))
    ar.aim = damp(ar.aim, want, this.order ? 14 : 8, dt); ar.turn = damp(ar.turn, back, 9, dt)

    // --- draw, hold, loose
    this.pt += dt
    if (this.phase === 'draw') {
      ar.draw = damp(ar.draw, 1, 13, dt)
      if (this.pt > .34 && this.order) { this.loose(this.order.i, this.order.done); this.phase = 'loose'; this.pt = 0 }
    } else if (this.phase === 'loose') {
      ar.draw = damp(ar.draw, 0, 60, dt); ar.twang = Math.sin(this.pt * 70) * Math.exp(-this.pt * 9)
      if (this.pt > .62) { this.phase = 'idle'; ar.nocked.visible = true; ar.nocked.scale.setScalar(.01) }
    } else { ar.twang = 0; ar.draw = damp(ar.draw, this.hover >= 0 ? 1 : .84, 7, dt); ar.nocked.scale.setScalar(damp(ar.nocked.scale.x, 1, 12, dt)) }
    if (root.visible) { const q = root.position; this.key.target.position.set(q.x, q.y + 9 * s, 0); this.key.position.set(q.x + 19 * s, q.y + 23 * s, 13 * s); const sc = this.key.shadow.camera, e = 13 * s; if (Math.abs(sc.right - e) > e * .02) { sc.left = sc.bottom = -e; sc.right = sc.top = e; sc.near = s; sc.far = 60 * s; sc.updateProjectionMatrix() } ar.update(t, ar.draw) }

    // --- targets
    this.discs.forEach((d, i) => {
      const T = L.targets[i]; d.x = damp(d.x, T.x, 5.5, dt); d.y = damp(d.y, T.y, 5.5, dt); d.r = damp(d.r, T.r, 5.5, dt)
      d.hot = damp(d.hot, this.hover === i || this.order?.i === i ? 1 : 0, 10, dt)
      d.vel += (-d.spin * 260 - d.vel * 9) * dt; d.spin += d.vel * dt
      d.g.position.copy(this.w(d.x, d.y, .1)); d.g.scale.setScalar(d.r / 100 * (1 + d.hot * .1))
      ;(d.ring.material as THREE.MeshPhysicalMaterial).emissiveIntensity = d.hot * .9; if (d.stuck.visible) d.bolt.update(t + i, .6)
      d.face.rotation.set(Math.sin(t * 1.1 + i) * .03, -.3 + d.spin + Math.sin(t * .8 + i * 2) * .05, 0)
    })
    // --- gold chain the targets hang from
    const o = this.obj; let n = 0
    const link = (x: number, y: number, k: number) => { if (n >= 90) return; o.position.copy(this.w(x, y, -.12)); o.rotation.set(0, n % 2 ? 1.35 : .25, 0); o.scale.set(k * .62, k, k * .62); o.updateMatrix(); this.links.setMatrixAt(n++, o.matrix) }
    if (L.mode === 'field' && Math.abs(this.discs[0].x - this.discs[4].x) < 2) for (let i = 0; i < PAGES.length; i++) { const d = this.discs[i], k = d.r * .1, gap = k * 1.35, y1 = d.y - d.r * 1.02, y0 = i ? this.discs[i - 1].y + this.discs[i - 1].r * 1.02 : this.W >= 820 ? -10 : y1 - gap * 3; for (let y = y1; y > y0 - gap * .4; y -= gap) link(d.x + (y1 - y) * 0, y, k / 100) }
    this.links.count = n; this.links.instanceMatrix.needsUpdate = true

    if (this.flight) this.fly(dt)
    // --- sparks
    const S = this.sp
    for (let i = 0; i < SPARKS; i++) {
      if (S.life[i] <= 0) { S.siz[i] = 0; continue }
      S.life[i] -= dt; const k = Math.max(0, S.life[i] / S.max[i]); S.siz[i] = S.base[i] * k
      S.vel[i * 3 + 1] -= 1.6 * dt; for (let j = 0; j < 3; j++) S.pos[i * 3 + j] += S.vel[i * 3 + j] * dt
    }
    for (const a of ['position', 'color', 'size']) (this.points.geometry.getAttribute(a) as THREE.BufferAttribute).needsUpdate = true
    this.shake = damp(this.shake, 0, 9, dt); this.cam.position.x = Math.sin(t * 90) * this.shake; this.cam.position.y = Math.cos(t * 77) * this.shake
  }

  private loose(i: number, done: () => void) {
    const ar = this.archer, from = V(), q = new THREE.Quaternion(), c = this.cur
    if (ar.root.visible) { ar.nocked.getWorldPosition(from); ar.nocked.getWorldQuaternion(q) } else { from.copy(this.w(-60, this.H + 30)); q.setFromUnitVectors(X, V(1, .8, 0).normalize()) }
    ar.nocked.visible = false
    const d = X.clone().applyQuaternion(q), T = this.L.targets[i], to = this.w(T.x, T.y, .12), dist = from.distanceTo(to), zTop = this.cam.position.z * .3
    // the arrow swings out towards the viewer, then dives into the target
    const p1 = from.clone().addScaledVector(d, dist * .38).add(V(0, .25, zTop)), p2 = to.clone().add(V(-dist * .3, .35 + dist * .05, zTop * .95))
    this.flight = { to: i, t: 0, dur: Math.min(.82, .5 + dist * .022), curve: new THREE.CubicBezierCurve3(from, p1, p2, to), done, size0: Math.max(c.u, 9) / 100, size1: T.r / 100 * .2 }
    this.arrow.visible = true
  }

  private fly(dt: number) {
    const f = this.flight!, a = this.arrow; f.t = Math.min(1, f.t + dt / f.dur)
    const k = f.t * f.t * .35 + f.t * .65, p = f.curve.getPoint(k), d = f.curve.getTangent(k), cols = TRAIL[PAGES[f.to]]
    const size = lerp(f.size0, f.size1, k); a.scale.setScalar(size); a.quaternion.setFromUnitVectors(X, d).multiply(new THREE.Quaternion().setFromAxisAngle(X, f.t * 16))
    this.bolt.update(this.time, 1); a.position.copy(p).addScaledVector(d, -ARROW_LEN * size * k * .9)   // the curve follows the nock at first and the tip at the end
    for (let i = 0; i < 5; i++) { const r = V((Math.random() - .5), (Math.random() - .5), (Math.random() - .5)); this.spark(a.position.clone().addScaledVector(r, .1), r.multiplyScalar(.9).addScaledVector(d, 1.2), 14 + Math.random() * 22, .25 + Math.random() * .4, cols[i % cols.length]) }
    if (f.t < 1) return
    const disc = this.discs[f.to], hit = this.w(this.L.targets[f.to].x, this.L.targets[f.to].y, .3)
    a.visible = false; disc.stuck.visible = true; disc.vel = 13; this.shake = .05
    for (let i = 0; i < 46; i++) { const an = Math.random() * 6.283, v = 1.2 + Math.random() * 3.6; this.spark(hit, V(Math.cos(an) * v, Math.sin(an) * v, 1 + Math.random() * 2), 16 + Math.random() * 30, .35 + Math.random() * .55, cols[i % cols.length]) }
    this.flight = null; this.order = null; this.busy = 2.5
    f.done()
  }
}
