// Arjuna. Body: MakeHuman (CC0), posed and dressed in Blender. Jewellery, hair, bow and lightning are built here.
// He stands side-on: the bow arm points to +x and his chest faces the viewer. One unit is ten centimetres.
import * as THREE from 'three'
import { along, band, LiveRibbon, LiveTube, M, many, mesh, silk, V, weave, type Loop } from './gold'
import { ARROW_LEN, Bolt } from './bolt'
import type { Pack, V3 } from './pack'

const vec = (a: V3) => V(...a), Zax = V(0, 0, 1), Y = V(0, 1, 0)
const basis = (x: THREE.Vector3, up: THREE.Vector3) => { const a = x.clone().normalize(), b = up.clone().addScaledVector(a, -up.dot(a)).normalize(); return new THREE.Matrix4().makeBasis(a, b, V().crossVectors(a, b)) }
const turnTo = (from: THREE.Matrix4, to: THREE.Matrix4) => new THREE.Quaternion().setFromRotationMatrix(to.clone().multiply(from.clone().transpose()))
const qz = (a: number) => new THREE.Quaternion().setFromAxisAngle(Zax, a), qy = (a: number) => new THREE.Quaternion().setFromAxisAngle(Y, a)
const seeded = (s: number) => () => { s = (s * 16807) % 2147483647; return s / 2147483647 }

export class Archer {
  root = new THREE.Group(); nocked = new THREE.Group()
  aim = .25; draw = .55; turn = 0; twang = 0
  private body = new THREE.Group(); private bone: Record<string, THREE.Bone> = {}; private rest: Record<string, THREE.Vector3> = {}
  private bow = new THREE.Group(); private limb: LiveTube[] = []; private string = new LiveTube(3, () => .028, 5); private bands: THREE.Object3D[][] = [[], []]; private ends: THREE.Object3D[] = []
  private bolt: Bolt; private spark = new THREE.PointLight('#8fc4ff', 0, 22, 1.6); private sash: { r: LiveRibbon; from: THREE.Vector3; len: number; w: number; drop: number; ph: number; bone?: string }[] = []
  private wind = { value: 0 }; private arm: any[] = []

  constructor(private P: Pack, tex: Record<string, THREE.Texture>, rich: boolean) {
    this.bolt = new Bolt(rich); this.root.add(this.body)
    for (const [n, p, at] of P.bones) { const b = this.bone[n] = new THREE.Bone(); this.rest[n] = vec(at); b.position.copy(this.rest[n]); if (p) { b.position.sub(this.rest[p]); this.bone[p].add(b) } else this.body.add(b) }
    this.body.updateMatrixWorld(true)
    const sk = new THREE.Skeleton(P.bones.map(b => this.bone[b[0]]))
    const skinned = (n: string, m: THREE.Material) => { const s = new THREE.SkinnedMesh(P.geo(n), m); s.castShadow = s.receiveShadow = true; s.frustumCulled = false; this.body.add(s); s.bind(sk, new THREE.Matrix4()); return s }
    const fixed = (n: string, m: THREE.Material, b = 'root') => mesh(P.geo(n), m, this.on(b))
    skinned('body', new THREE.MeshPhysicalMaterial({ map: tex.skin, vertexColors: true, color: '#d8c6bb', roughness: .47, clearcoat: .3, clearcoatRoughness: .36, sheen: .2, sheenColor: new THREE.Color('#ff8a5a'), sheenRoughness: .5, envMapIntensity: .5 }))
    fixed('eyes', new THREE.MeshPhysicalMaterial({ map: tex.eye, roughness: .12, clearcoat: 1, envMapIntensity: .7 }), 'head')
    fixed('brows', new THREE.MeshStandardMaterial({ map: tex.brow, color: '#2a211d', transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 'head').castShadow = false
    fixed('lashes', new THREE.MeshStandardMaterial({ map: tex.lash, color: '#120d0b', transparent: true, depthWrite: false, side: THREE.DoubleSide }), 'head').castShadow = false
    const cloth = (a: number, h: number) => new THREE.MeshPhysicalMaterial({ ...silk(a, h), vertexColors: true, metalness: 1, roughness: .74, bumpMap: weave, bumpScale: .5, sheen: .5, sheenColor: new THREE.Color('#fff4e0'), sheenRoughness: .4, side: THREE.DoubleSide, envMapIntensity: .8 })
    const leg = cloth(0, .085)
    fixed('dhotiL', leg); fixed('dhotiR', leg)
    fixed('fall', cloth(.045, .11)); skinned('anga', cloth(.085, 0))
    this.jewels(); this.hair(rich); this.quiver(); this.weapon(rich); this.silks()
    for (const s of ['L', 'R'] as const) { const r = this.rest, h = P.hands[s], u0 = V().subVectors(r['lo1.' + s], r['up1.' + s]), f0 = V().subVectors(r['hand.' + s], r['lo1.' + s]), n0 = V().crossVectors(u0, f0)
      const hold = s === 'L' ? vec(h.knuckle).add(vec(h.mid)).add(vec(h.tip)).multiplyScalar(1 / 3) : vec(h.mid).lerp(vec(h.tip), .55)
      this.arm.push({ s, A: u0.length(), B: f0.length(), u0: basis(u0, n0), f0: basis(f0, n0), axis: f0.clone().normalize(), hand: basis(vec(h.fwd), vec(h.k)), hold: hold.sub(r['hand.' + s]) }) }
  }

  // Things measured on the body in its rest pose, carried by a bone.
  private on(b: string) { const g = new THREE.Group(); g.position.copy(this.rest[b]).multiplyScalar(-1); this.bone[b].add(g); return g }

  private jewels() {
    const F = this.P.fit, bead = new THREE.SphereGeometry(1, 8, 6), drop = new THREE.SphereGeometry(1, 10, 10), gem = (p: THREE.Object3D, at: THREE.Vector3, n: THREE.Vector3, r: number, m: THREE.Material, ring = true) => {
      const g = new THREE.Group(); g.position.copy(at); g.quaternion.setFromUnitVectors(Zax, n.clone().normalize()); p.add(g); const s = mesh(new THREE.SphereGeometry(r, 18, 12), m, g); s.scale.z = .55
      if (ring) { mesh(new THREE.TorusGeometry(r * 1.14, r * .24, 8, 26), M.gold, g); many(bead, M.gold, 12, g, (i, o) => { const a = i / 12 * 6.283; o.position.set(Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, 0); o.scale.setScalar(r * .2) }) } return g }
    const rim = (b: ReturnType<typeof band>, n: number, w: number, r: number, k: number, p: THREE.Object3D) => many(bead, M.gold, k * 2, p, (i, o) => { const t = (i % k) / k * n, a = Math.floor(t), q = b.at(a, .05).lerp(b.at(a + 1, .05), t - a); o.position.copy(q).addScaledVector(b.axis, (i < k ? 1 : -1) * w / 2); o.scale.setScalar(r) })
    // belt
    const root = this.on('root'), bl = band(F.belt as Loop, .78, .13, .17), N = F.belt.p.length; mesh(bl.geo, M.engraved(9), root); rim(bl, N, .8, .075, 96, root); gem(root, bl.at(0, .36), bl.normal(0), .36, M.ruby)
    for (const i of [6, 12, N - 6, N - 12]) gem(root, bl.at(i, .3), bl.normal(i), .17, i % 12 ? M.emerald : M.ruby)
    for (const [a, b, d] of [[3, 15, 1.15], [6, 21, 1.75], [N - 15, N - 3, 1.15], [N - 21, N - 6, 1.75]]) { const p = bl.at(a, .3, -.35), q = bl.at(b, .3, -.35), n = 30; many(bead, M.gold, n, root, (i, o) => { const t = i / (n - 1); o.position.lerpVectors(p, q, t); o.position.y -= Math.sin(t * Math.PI) * d; o.position.z += Math.sin(t * Math.PI) * .32; o.scale.setScalar(i % 5 === 2 ? .085 : .055) }) }
    // armlets, wrist guards, anklets
    for (const s of ['L', 'R']) {
      const up = this.on('up2.' + s), lo = this.on('lo2.' + s), lo1 = this.on('lo1.' + s), ring = (k: string, w: number, th: number, p: THREE.Object3D, e = 4) => { const l = F[k + s] as Loop, b = band(l, w, th, .03); mesh(b.geo, M.engraved(e), p); rim(b, l.p.length, w, .05, 44, p); return b }
      const b1 = ring('arm1', .5, .09, up, 5); gem(up, b1.at(s === 'L' ? 2 : 34, .15), b1.normal(s === 'L' ? 2 : 34), .2, M.ruby); ring('arm2', .2, .08, up, 9)
      ring('wr1', .24, .08, lo, 8); ring('wr2', .75, .07, lo, 4); ring('wr3', .2, .07, lo1, 8); const an = ring('ank', .3, .09, root, 8); void an
    }
    // necklaces: a beaded choker, a collar of leaves and a long rope with a sun pendant
    const ch = this.on('sp3'), n1 = along(F.neck1, .1), n2 = along(F.neck2, .11), n3 = along(F.neck3, .13)
    many(bead, M.gold, 46, ch, (i, o) => { o.position.copy(n1.at(i / 45)); o.scale.setScalar(.095) }); many(bead, M.pearl, 45, ch, (i, o) => { const t = (i + .5) / 45; o.position.copy(n1.at(t)).addScaledVector(Y, -.13); o.scale.setScalar(.058) })
    mesh(new THREE.TubeGeometry(n2.curve, 120, .07, 8), M.gold, ch); const leaf = (() => { const s = new THREE.Shape(); s.moveTo(0, .1); s.bezierCurveTo(.2, .05, .2, -.24, 0, -.46); s.bezierCurveTo(-.2, -.24, -.2, .05, 0, .1); const g = new THREE.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 8 }); return g })()
    const hang = (l: typeof n2, t: number, o: THREE.Object3D) => { const p = l.at(t), n = l.nor(t); o.position.copy(p).addScaledVector(n, .02); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V().crossVectors(Y, n).normalize(), V().crossVectors(n, V().crossVectors(Y, n)).normalize(), n)) }
    many(drop, M.gold, 23, ch, (i, o) => { const t = .12 + i / 22 * .76, k = .62 + .5 * Math.sin(i / 22 * Math.PI); hang(n2, t, o); o.translateY(-.2 * k); o.translateZ(.03); o.scale.set(.15 * k, .3 * k, .075 * k) }); many(bead, M.ruby, 23, ch, (i, o) => { const t = .12 + i / 22 * .76; hang(n2, t, o); o.translateY(-.3); o.translateZ(.1); o.scale.setScalar(.06) })
    const rope = new THREE.TorusGeometry(.085, .034, 6, 12); many(rope, M.gold, 110, ch, (i, o) => { const t = i / 109; o.position.copy(n3.at(t)); o.quaternion.setFromUnitVectors(V(1, 0, 0), n3.tan(t)); o.rotateX(i % 2 ? .9 : -.9) })
    const pen = new THREE.Group(); pen.position.copy(n3.at(.5)).add(V(0, -.42, .12)); ch.add(pen); const pg = gem(pen, V(), Zax, .24, M.ruby); pg.scale.setScalar(1.15)
    many(leaf, M.gold, 12, pen, (i, o) => { const a = i / 12 * 6.283; o.position.set(Math.sin(a) * .36, -Math.cos(a) * .36, -.03); o.rotation.z = a; o.scale.setScalar(.72) }); many(drop, M.pearl, 3, pen, (i, o) => { o.position.set((i - 1) * .22, -.82 + Math.abs(i - 1) * .12, .02); o.scale.set(.06, .1, .06) })
    // headband and earrings
    const hd = this.on('head'), hb = F.band as Loop, b = band(hb, .2, .05, .06); mesh(b.geo, M.engraved(14), hd); rim(b, hb.p.length, .2, .032, 90, hd); gem(hd, b.at(0, .16, .1), b.normal(0), .13, M.ruby); for (const i of [5, 55]) gem(hd, b.at(i, .14), b.normal(i), .065, M.emerald)
    for (const s of ['L', 'R']) { const e = vec(F['ear' + s]), g = new THREE.Group(); g.position.copy(e).add(V(s === 'L' ? .04 : -.04, -.16, 0)); g.rotation.y = .5; hd.add(g); mesh(new THREE.TorusGeometry(.2, .06, 10, 26), M.gold, g); const m = mesh(bead, M.ruby, g); m.position.y = -.2; m.scale.setScalar(.075); const q = mesh(drop, M.gold, g); q.position.y = -.36; q.scale.set(.065, .11, .065) }
  }

  // Long wavy hair: a few hundred tapered locks that start on his scalp and stream back in the wind.
  private hair(rich: boolean) {
    const roots = this.P.fit.scalp as number[][], R = seeded(77), SEG = 16, SIDE = 3, pos: number[] = [], uv: number[] = [], idx: number[] = [], nor: number[] = []
    const C = V(.15, 17.1, .42), E = V(.8, 1.06, 1.06), d = V(), t = V(), q = V(), side = V(), nn = V(); let base = 0
    const all = rich ? roots.flatMap((r, i) => [r, [r[0] + (R() - .5) * .09, r[1] + (R() - .5) * .09, r[2] + (R() - .5) * .09, r[3], r[4], r[5]], ...[0, 1].map(() => [r[0] + (R() - .5) * .12, r[1] + (R() - .5) * .12, r[2] + (R() - .5) * .12, r[3], r[4], r[5]])]) : roots
    all.forEach((r, i) => {
      const thin = i % 3 === 2, p = V(r[0], r[1], r[2]), n = V(r[3], r[4], r[5]), front = (p.z - .2) / 1.3, low = 17.3 - p.y
      const L = (2.3 + R() * 1.3 + Math.max(0, low) * .6 + (front > .5 ? .5 : 0)) * (thin ? 1.12 : 1), w0 = (thin ? .016 : .029 + R() * .028) * (rich ? 1 : 2.3), ph = p.x * 2.1 + p.y * 1.7 + p.z * 1.3 + R() * 1.1, fr = 2.3 + R() * .7, am = .24 + R() * .16, sx = Math.sign(p.x - .15) || 1
      d.copy(n).add(V(0, .3, -.55 - Math.max(0, front) * .9)).normalize(); const step = L / SEG, P: THREE.Vector3[] = []
      for (let k = 0; k <= SEG; k++) {
        const u = k / SEG; P.push(p.clone()); nn.copy(p).sub(C); const fall = .18 + u * .62
        t.set(sx * (.12 + .1 * Math.sin(ph)), -fall, -1.05 + u * .2); t.x += Math.sin(u * fr * 3.2 + ph) * am * 2.1 * Math.min(1, u * 3); t.y += Math.cos(u * fr * 3.2 + ph * 1.7) * am * 1.7 * Math.min(1, u * 3); t.normalize()
        d.lerp(t, .34 + Math.max(0, front) * .22).normalize(); p.addScaledVector(d, step)
        q.copy(p).sub(C).divide(E); const e = q.length(), lift = 1.04 + .15 * ((i * .37) % 1); if (e < lift && p.y > 15.9) p.copy(C).add(q.multiplyScalar(lift / e).multiply(E))
        if (p.z > .55 && p.y < 17.6) { p.z = .55 + (p.z - .55) * .2; p.x = .15 + sx * Math.max(Math.abs(p.x - .15), .86) }
        if (p.y < 15.9) { const cx = p.x - .15, cz = p.z - .1, rr = Math.hypot(cx, cz); if (rr < .95) { p.x += cx / rr * (.95 - rr); p.z += cz / rr * (.95 - rr) } }
      }
      for (let k = 0; k <= SEG; k++) {
        const u = k / SEG, a = P[Math.max(0, k - 1)], b = P[Math.min(SEG, k + 1)]; d.subVectors(b, a).normalize(); nn.copy(P[k]).sub(C).addScaledVector(d, -V().copy(P[k]).sub(C).dot(d)).normalize(); side.crossVectors(d, nn); const w = w0 * (Math.sin(Math.min(1, u * 5 + .35) * 1.5708)) * (1 - u ** 2.2) + .004
        for (let j = 0; j <= SIDE; j++) { const an = j / SIDE * 6.283, cs = Math.cos(an), sn = Math.sin(an); pos.push(P[k].x + side.x * cs * w * 1.5 + nn.x * sn * w * .6, P[k].y + side.y * cs * w * 1.5 + nn.y * sn * w * .6, P[k].z + side.z * cs * w * 1.5 + nn.z * sn * w * .6); nor.push(side.x * cs * .6 + nn.x * sn, side.y * cs * .6 + nn.y * sn, side.z * cs * .6 + nn.z * sn); uv.push(j / SIDE * 3 + ph, u) }
        if (k) for (let j = 0; j < SIDE; j++) { const A = base + (k - 1) * (SIDE + 1) + j, B = A + SIDE + 1; idx.push(A, B, A + 1, B, B + 1, A + 1) }
      }
      base += (SEG + 1) * (SIDE + 1)
    })
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx)
    const c = document.createElement('canvas'); c.width = 256; c.height = 4; const x = c.getContext('2d')!; for (let i = 0; i < 256; i++) { const k = 60 + R() * 195; x.fillStyle = `rgb(${k},${k},${k})`; x.fillRect(i, 0, 1, 4) }
    const st = new THREE.CanvasTexture(c); st.wrapS = st.wrapT = THREE.RepeatWrapping
    const m = new THREE.MeshPhysicalMaterial({ color: '#0e0a09', map: st, bumpMap: st, bumpScale: 1, roughness: .52, metalness: 0, sheen: .25, sheenColor: new THREE.Color('#5a4438'), sheenRoughness: .35, side: THREE.DoubleSide, envMapIntensity: .8 })
    m.onBeforeCompile = s => { s.uniforms.wt = this.wind; s.vertexShader = 'uniform float wt;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position; float hk=uv.y*uv.y; transformed+=vec3(sin(wt*2.3+position.y*1.7+uv.x),cos(wt*1.9+position.z*1.9+uv.x*1.3)*.9,sin(wt*2.9+position.y*2.1+uv.x*.7)*.8)*.17*hk;') }
    mesh(g, m, this.on('head'))
  }

  private quiver() {
    const g = new THREE.Group(); g.position.set(-1.0, 13.6, -1.75); g.rotation.set(-.1, 0, .5); this.on('sp3').add(g); const cyl = (r1: number, r2: number, h: number, y: number, m: THREE.Material) => { const o = mesh(new THREE.CylinderGeometry(r1, r2, h, 26, 1), m, g); o.position.y = y; return o }
    cyl(.66, .5, 5, 0, M.leather); cyl(.72, .7, .5, 2.35, M.engraved(6)); cyl(.62, .6, .3, .4, M.engraved(7)); cyl(.55, .5, .5, -2.35, M.engraved(5)); mesh(new THREE.SphereGeometry(.5, 20, 12), M.gold, g).position.y = -2.6
    const wood = new THREE.MeshStandardMaterial({ color: '#8a5a2e', roughness: .5 }), fl = new THREE.MeshStandardMaterial({ color: '#efe6d6', roughness: .8, side: THREE.DoubleSide }), s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(.2, .18); s.lineTo(.2, .95); s.lineTo(0, 1.1); const fg = new THREE.ShapeGeometry(s)
    const P = Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, r = .1 + .042 * i; return [Math.cos(a) * r, 3.1 + (i * 7 % 5) * .13, Math.sin(a) * r] }); many(new THREE.CylinderGeometry(.035, .035, 2, 6), wood, 11, g, (i, o) => { o.position.set(P[i][0], P[i][1], P[i][2]) }); many(fg, fl, 33, g, (i, o) => { const p = P[Math.floor(i / 3)]; o.position.set(p[0], p[1], p[2]); o.rotation.y = i * 2.094 }); many(new THREE.SphereGeometry(.06, 8, 6), M.gold, 11, g, (i, o) => { o.position.set(P[i][0], P[i][1] + 1.05, P[i][2]) })
  }

  private weapon(rich: boolean) {
    const b = this.bow, rad = (t: number) => .1 + .17 * Math.sin(Math.PI * Math.min(1, t * 1.05 + .06)) ** .8; this.body.add(b)
    for (let i = 0; i < 2; i++) { const l = new LiveTube(rich ? 70 : 44, rad, 12, .8); this.limb.push(l); const m = M.engraved(7); mesh(l.geo, m, b)
      for (let k = 0; k < 5; k++) { const r = new THREE.Group(); b.add(r); mesh(new THREE.TorusGeometry(.25 - k * .018, .07, 8, 22), M.gold, r); many(new THREE.SphereGeometry(.05, 8, 6), k % 2 ? M.emerald : M.ruby, 8, r, (q, o) => { const a = q / 8 * 6.283; o.position.set(Math.cos(a) * (.3 - k * .018), Math.sin(a) * (.3 - k * .018), 0) }); this.bands[i].push(r) }
      // curled tip
      const e = new THREE.Group(), s = i ? -1 : 1, c = new THREE.CatmullRomCurve3(Array.from({ length: 22 }, (_, k) => { const a = k / 21 * 5.2, r = .62 * (1 - k / 21 * .72); return V(Math.sin(a) * r, -s * (.62 - Math.cos(a) * r), 0) })); mesh(new THREE.TubeGeometry(c, 44, .085, 8), M.gold, e); const g = mesh(new THREE.SphereGeometry(.14, 12, 10), M.ruby, e); g.position.copy(c.getPoint(1)); b.add(e); this.ends.push(e) }
    const gr = mesh(new THREE.CapsuleGeometry(.2, 1.1, 6, 16), M.leather, b); gr.position.y = 0; for (const y of [-.72, .72]) { const r = mesh(new THREE.TorusGeometry(.23, .085, 8, 22), M.gold, b); r.position.y = y; r.rotation.x = Math.PI / 2 }
    const st = new THREE.Mesh(this.string.geo, new THREE.MeshBasicMaterial({ color: '#cfe6ff', toneMapped: false })); st.frustumCulled = false; b.add(st)
    this.nocked.add(this.bolt.g, this.spark); this.spark.position.set(ARROW_LEN * .42, 0, 1.3); this.body.add(this.nocked)
  }

  private silks() {
    const mat = new THREE.MeshPhysicalMaterial({ ...silk(.1, .07), metalness: 1, roughness: .7, sheen: .5, sheenColor: new THREE.Color('#fff4e0'), side: THREE.DoubleSide, envMapIntensity: .8 }), F = this.P.fit, N = F.belt.p.length
    const put = (from: THREE.Vector3, len: number, w: number, drop: number, ph: number, bone?: string) => { const r = new LiveRibbon(30, 9); mesh(r.geo, mat, this.body); this.sash.push({ r, from, len, w, drop, ph, bone }) }
    put(vec(F.belt.p[N - 20]).add(V(-.2, -.1, .1)), 6.6, 1.05, .62, 0); put(vec(F.belt.p[N - 27]).add(V(-.1, -.1, -.1)), 5.2, .9, .95, 2.2); put(vec(F.shoulder[2]).add(V(-.1, .05, -.7)), 7.4, 1.25, .34, 4.1, 'sp3')
  }

  private limbPt(s: number, t: number, d: number, out: THREE.Vector3) {
    const y = t * (7.3 - .95 * d), x = 1.15 * Math.sin(Math.PI * Math.min(1, t * 1.35)) * (1 - t * .35) - (1.35 + 2.1 * d) * t * t + 9.5 * Math.max(0, t - .66) ** 2
    return out.set(x - .25, s * y, 0)
  }

  update(time: number, power = 1) {
    const B = this.bone, a = this.aim, br = Math.sin(time * 1.6); this.wind.value = time
    this.body.rotation.y = -this.turn * Math.PI + .1
    const lean = a * .36 - .07; B.sp1.quaternion.copy(qz(lean * .3)); B.sp2.quaternion.copy(qz(lean * .35)); B.sp3.quaternion.copy(qz(lean * .35)); const k = 1 + br * .006; B.sp3.scale.set(1, 1, k)
    B.neck.quaternion.copy(qz(a * .1)).multiply(qy(.4)); B.head.quaternion.copy(qy(-.4)).multiply(qz(a * .42)).multiply(qy(1.0)).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), .03))
    B['clav.L'].quaternion.copy(qz(.14 + a * .22)); B['clav.R'].quaternion.copy(qz(-.06 - a * .03))
    this.root.updateMatrixWorld(true)
    const inv = new THREE.Matrix4().copy(this.body.matrixWorld).invert(), at = (n: string) => V().setFromMatrixPosition(B[n].matrixWorld).applyMatrix4(inv)
    const dir = V(Math.cos(a), Math.sin(a), 0), up = V(-Math.sin(a), Math.cos(a), 0), sL = at('up1.L'), sR = at('up1.R')
    const grip = sL.clone().addScaledVector(dir, 6.15).addScaledVector(up, .62).add(V(0, 0, 1.35)), pull = 1.1 + 6.55 * this.draw, nock = grip.clone().addScaledVector(dir, -pull)
    // bow
    this.bow.position.copy(grip); this.bow.quaternion.copy(qz(a)); const d = this.draw * .95 + this.twang * .3, v = V(), w = V()
    this.limb.forEach((l, i) => { const s = i ? -1 : 1; l.set((t, o) => { this.limbPt(s, t, d, o) })
      this.bands[i].forEach((r, q) => { const t = [.13, .27, .43, .62, .8][q]; this.limbPt(s, t, d, v); this.limbPt(s, t + .01, d, w); r.position.copy(v); r.quaternion.setFromUnitVectors(Zax, w.sub(v).normalize()) })
      this.limbPt(s, 1, d, v); this.limbPt(s, .985, d, w); this.ends[i].position.copy(v); this.ends[i].rotation.z = Math.atan2(v.y - w.y, v.x - w.x) })
    const T = this.limbPt(1, .955, d, V()), U = this.limbPt(-1, .955, d, V()), mid = V(this.draw < .03 ? T.x - this.twang * .8 : -pull, 0, 0); this.string.set((t, o) => { t < .5 ? o.lerpVectors(T, mid, t * 2) : o.lerpVectors(mid, U, t * 2 - 1) })
    this.nocked.position.copy(nock).add(V(0, 0, .32)); this.nocked.quaternion.copy(qz(a)); this.bolt.update(time, power); this.spark.intensity = this.nocked.visible ? (26 + 16 * Math.sin(time * 41) * Math.sin(time * 23)) * (.5 + power * .7) * this.nocked.scale.x * this.root.scale.x ** 2 : 0; this.spark.distance = 22 * this.root.scale.x
    // arms
    const rest = sR.clone().add(V(-.9, .6, 2.2)); this.reach(0, sL, grip, dir, up, V(0, -1, -.45).addScaledVector(up, -.5)); this.reach(1, sR, this.draw > .04 || this.nocked.visible ? nock.clone().add(V(0, 0, .3)) : rest, dir, up, dir.clone().multiplyScalar(-1).addScaledVector(up, .12).add(V(0, 0, .25)))
    // silk in the wind
    for (const s of this.sash) { const o0 = s.bone ? s.from.clone().sub(this.rest[s.bone]).applyMatrix4(B[s.bone].matrixWorld).applyMatrix4(inv) : s.from
      s.r.set((t, e, o) => { const gr = Math.min(1, t * 3.5), f = Math.sin(time * 2.7 - t * 5.5 + s.ph), g = Math.sin(time * 3.9 - t * 9 + s.ph * 2)
        o.set(o0.x - s.len * t * (.93 - .12 * t), o0.y - s.len * s.drop * t * (1 - .35 * t) + (f * .75 + g * .22) * t + e * s.w * (.35 + .65 * gr), o0.z - .7 * t + Math.cos(time * 2.2 - t * 6 + s.ph) * .8 * t + Math.sin(e * 15 + t * 3) * .1 * (1 - t * .4) + e * .5 * gr * f) }) }
    this.root.updateMatrixWorld(true)
  }

  // Two-bone arm with the twist spread along the forearm.
  private reach(i: number, s: THREE.Vector3, hold: THREE.Vector3, dir: THREE.Vector3, up: THREE.Vector3, pole: THREE.Vector3) {
    const A = this.arm[i], n = A.s, B = this.bone, hq = turnTo(A.hand, basis(i ? dir.clone().add(V(0, 0, -.35)) : dir, up)), h = hold.clone().sub(A.hold.clone().applyQuaternion(hq)), D = h.sub(s), L = Math.min(A.A + A.B - .03, Math.max(1, D.length())); D.normalize()
    const c = (A.A ** 2 + L * L - A.B ** 2) / (2 * A.A * L), p = pole.addScaledVector(D, -pole.dot(D)).normalize(), e = D.clone().multiplyScalar(A.A * c).addScaledVector(p, A.A * Math.sqrt(Math.max(0, 1 - c * c))), f = D.clone().multiplyScalar(L).sub(e), nn = V().crossVectors(p, D)
    const Q = turnTo(A.u0, basis(e, nn)), G = turnTo(A.f0, basis(f, nn)), W = (b: THREE.Bone) => { const q = new THREE.Quaternion(); b.getWorldQuaternion(q); return q }, bodyQ = new THREE.Quaternion(); this.body.getWorldQuaternion(bodyQ)
    const clav = bodyQ.clone().invert().multiply(W(B['clav.' + n])), rel = clav.clone().invert().multiply(Q), ax = V().setFromMatrixColumn(A.u0, 0), tw = twist(rel, ax)
    B['up1.' + n].quaternion.copy(rel).multiply(half(tw, -.55)); B['up2.' + n].quaternion.copy(half(tw, .55)); B['lo1.' + n].quaternion.copy(Q.clone().invert().multiply(G))
    const hr = G.clone().invert().multiply(hq), ht = half(twist(hr, A.axis), .6); B['lo2.' + n].quaternion.copy(ht); B['hand.' + n].quaternion.copy(ht.clone().invert().multiply(hr))
  }
}
function twist(q: THREE.Quaternion, ax: THREE.Vector3) { const d = q.x * ax.x + q.y * ax.y + q.z * ax.z, t = new THREE.Quaternion(ax.x * d, ax.y * d, ax.z * d, q.w); return t.length() < 1e-6 ? t.identity() : t.normalize() }
function half(q: THREE.Quaternion, k: number) { const p = q.w < 0 ? new THREE.Quaternion(-q.x, -q.y, -q.z, -q.w) : q, r = new THREE.Quaternion().slerp(p, Math.abs(k)); return k < 0 ? r.invert() : r }
