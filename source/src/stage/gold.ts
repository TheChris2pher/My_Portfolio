// Materials, lighting and jewellery-making helpers for the archer.
import * as THREE from 'three'
import type { V3 } from './pack'

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const canvas = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep: [number, number], srgb = false) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!)
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t
}
// Engraved pattern for gold bands: beaded edges, petals and dots (white = raised).
const engraving = (rep: [number, number]) => canvas(256, 256, g => {
  g.fillStyle = '#555'; g.fillRect(0, 0, 256, 256)
  const blob = (x: number, y: number, r: number, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(.7, `rgba(190,190,190,${a})`); q.addColorStop(1, 'rgba(40,40,40,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() }
  for (let i = 0; i < 16; i++) { blob(i * 16 + 8, 14, 8); blob(i * 16 + 8, 242, 8) }
  g.fillStyle = '#eee'; g.fillRect(0, 30, 256, 7); g.fillRect(0, 219, 256, 7); g.fillStyle = '#111'; g.fillRect(0, 38, 256, 5); g.fillRect(0, 213, 256, 5)
  for (const cx of [64, 192]) { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; g.save(); g.translate(cx, 128); g.rotate(a); g.fillStyle = '#ddd'; g.beginPath(); g.ellipse(0, -36, 11, 24, 0, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 3; g.stroke(); g.restore() } blob(cx, 128, 19) }
  for (const cx of [0, 128, 256]) for (const y of [70, 128, 186]) blob(cx, y, 10)
}, rep)
export const weave = canvas(64, 64, g => { g.fillStyle = '#808080'; g.fillRect(0, 0, 64, 64); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#a8a8a8' : '#5c5c5c'; g.fillRect(x * 4, y * 4, 4, 3) } }, [70, 50])

// Silk with a woven gold border. across = border along u edges, hem = border at the v end.
export const silk = (across: number, hem: number) => {
  const paint = (base: string, gold: string, line: string) => (g: CanvasRenderingContext2D) => {
    g.fillStyle = base; g.fillRect(0, 0, 512, 1024); g.fillStyle = gold
    const a = across * 512, h = hem * 1024
    if (a) { g.fillRect(0, 0, a, 1024); g.fillRect(512 - a, 0, a, 1024) } if (h) g.fillRect(0, 0, 512, h)
    g.fillStyle = line; if (a) for (let y = 0; y < 1024; y += 26) for (const x of [a / 2, 512 - a / 2]) { g.beginPath(); g.ellipse(x, y + 13, a * .26, 9, 0, 0, 7); g.fill() }
    if (h) for (let x = 0; x < 512; x += 20) { g.beginPath(); g.ellipse(x + 10, h * .5, 6, h * .27, 0, 0, 7); g.fill() }
  }
  return { map: canvas(512, 1024, paint('#f1ebdf', '#c98f2c', '#7a4a10'), [1, 1], true), metalnessMap: canvas(512, 1024, paint('#000', '#0000d8', '#000060'), [1, 1]) }
}

export const M = (() => {
  const gold = (o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) => new THREE.MeshPhysicalMaterial({ color: '#e8a93c', metalness: 1, roughness: .27, envMapIntensity: 1.9, emissive: '#3a1d04', emissiveIntensity: .55, ...o })
  return {
    gold: gold(), goldOld: gold({ color: '#b87a22', roughness: .4 }),
    engraved: (x: number, y = 1) => { const t = engraving([x, y]); return gold({ bumpMap: t, bumpScale: 5, roughness: .32, side: THREE.DoubleSide }) },
    ruby: new THREE.MeshPhysicalMaterial({ color: '#a80d1c', roughness: .08, metalness: .1, clearcoat: 1, emissive: '#5a0008', emissiveIntensity: .7 }),
    emerald: new THREE.MeshPhysicalMaterial({ color: '#0a7a45', roughness: .08, metalness: .1, clearcoat: 1, emissive: '#003a1c', emissiveIntensity: .7 }),
    pearl: new THREE.MeshPhysicalMaterial({ color: '#f6ecdc', roughness: .25, clearcoat: .8 }),
    leather: new THREE.MeshStandardMaterial({ color: '#4a2313', roughness: .62, bumpMap: weave, bumpScale: 1 }),
  }
})()

// Lights reflected in the metal: two warm panels, one cool strip, black everywhere else.
export function studio(gl: THREE.WebGLRenderer) {
  const s = new THREE.Scene(), box = (c: string, i: number, p: V3, w: number, h: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m) }
  s.background = new THREE.Color('#0c0704')
  box('#ffd9a0', 9, [6, 5, 7], 5, 4); box('#ff9a4a', 6, [-8, 2, 1], 2, 9); box('#9cc8ff', 7, [8, 0, -3], 1.6, 9); box('#ffe7c4', 5, [-2, 8, 3], 8, 1.4); box('#ff7a2a', 2.2, [0, -7, 4], 9, 3); box('#fff0d8', 3, [-3, 1, 9], 1, 6)
  const p = new THREE.PMREMGenerator(gl), t = p.fromScene(s, .02).texture; p.dispose(); return t
}

export type Loop = { p: V3[]; n: V3[] }
const vec = (a: V3) => V(...a)
export function mesh(g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, shadow = true) { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; parent.add(o); return o }

/** A rounded metal band that follows a closed loop measured on the body. */
export function band(l: Loop, width: number, thick: number, gap = .03) {
  const n = l.p.length, P = l.p.map(vec), N = l.n.map(vec), pos: number[] = [], uv: number[] = [], idx: number[] = [], S = 8
  const ax = V(); for (let i = 0; i < n; i++) ax.add(V().crossVectors(N[i], N[(i + 1) % n])); ax.normalize()
  for (let i = 0; i <= n; i++) for (let j = 0; j <= S; j++) { const s = j / S, b = Math.sin(Math.PI * Math.min(1, Math.max(0, s))) ** .35, p = P[i % n].clone().addScaledVector(N[i % n], gap + thick * b).addScaledVector(ax, (s - .5) * width); pos.push(p.x, p.y, p.z); uv.push(i / n, s) }
  for (let i = 0; i < n; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; idx.push(a, a + 1, b, b, a + 1, b + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals()
  return { geo: g, axis: ax, at: (i: number, out: number, up = 0) => P[i % n].clone().addScaledVector(N[i % n], out).addScaledVector(ax, up), normal: (i: number) => N[i % n].clone() }
}

/** Many copies of one small shape (beads, links) in a single draw call. place() fills in each transform. */
export function many(geo: THREE.BufferGeometry, mat: THREE.Material, n: number, parent: THREE.Object3D, place: (i: number, o: THREE.Object3D) => void) {
  const im = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(); im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false
  for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); place(i, o); o.updateMatrix(); im.setMatrixAt(i, o.matrix) }
  parent.add(im); return im
}
/** Evenly spaced points along a measured curve. */
export function along(l: Loop, lift: number, closed = false) {
  const c = new THREE.CatmullRomCurve3(l.p.map((p, i) => vec(p).addScaledVector(vec(l.n[i]), lift)), closed), nn = l.n.length
  return { curve: c, at: (t: number) => c.getPointAt(t), tan: (t: number) => c.getTangentAt(t), nor: (t: number) => vec(l.n[Math.min(nn - 1, Math.round(t * (nn - 1)))]).normalize() }
}

// A tube whose points move every frame (bow limbs, string, lightning).
export class LiveTube {
  geo = new THREE.BufferGeometry()
  private p: THREE.BufferAttribute; private q: THREE.BufferAttribute
  constructor(private rows: number, private radius: (t: number) => number, private seg = 10, private flat = 1) {
    const n = rows * (seg + 1), uv: number[] = [], idx: number[] = [], w = seg + 1
    this.p = new THREE.BufferAttribute(new Float32Array(n * 3), 3); this.q = new THREE.BufferAttribute(new Float32Array(n * 3), 3)
    for (let r = 0; r < rows; r++) for (let j = 0; j <= seg; j++) uv.push(r / (rows - 1), j / seg)
    for (let r = 0; r < rows - 1; r++) for (let j = 0; j < seg; j++) { const a = r * w + j, b = a + w; idx.push(a, a + 1, b, b, a + 1, b + 1) }
    this.geo.setAttribute('position', this.p); this.geo.setAttribute('normal', this.q); this.geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); this.geo.setIndex(idx)
  }
  set(at: (t: number, out: THREE.Vector3) => void) {
    const a = V(), b = V(), c = V(), t = V(), n = V(), z = V(0, 0, 1); let k = 0
    for (let r = 0; r < this.rows; r++) {
      const u = r / (this.rows - 1); at(u, a); at(Math.max(0, u - .008), b); at(Math.min(1, u + .008), c)
      t.subVectors(c, b).normalize(); n.crossVectors(z, t).normalize(); const bi = b.crossVectors(t, n), rad = this.radius(u)
      for (let j = 0; j <= this.seg; j++, k++) { const an = j / this.seg * Math.PI * 2, cs = Math.cos(an), sn = Math.sin(an) * this.flat, nx = n.x * cs + bi.x * sn, ny = n.y * cs + bi.y * sn, nz = n.z * cs + bi.z * sn; this.p.setXYZ(k, a.x + nx * rad, a.y + ny * rad, a.z + nz * rad); this.q.setXYZ(k, nx, ny, nz) }
    }
    this.p.needsUpdate = this.q.needsUpdate = true
  }
}

// A strip of silk that is re-shaped every frame by the wind.
export class LiveRibbon {
  geo = new THREE.BufferGeometry(); private p: THREE.BufferAttribute
  constructor(private rows: number, private cols: number) {
    const uv: number[] = [], idx: number[] = []; this.p = new THREE.BufferAttribute(new Float32Array(rows * cols * 3), 3); this.geo.setAttribute('position', this.p)
    for (let r = 0; r < rows; r++) for (let j = 0; j < cols; j++) uv.push(j / (cols - 1), r / (rows - 1))
    for (let r = 0; r < rows - 1; r++) for (let j = 0; j < cols - 1; j++) { const a = r * cols + j, b = a + cols; idx.push(a, b, a + 1, b, b + 1, a + 1) }
    this.geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); this.geo.setIndex(idx)
  }
  set(at: (t: number, s: number, out: THREE.Vector3) => void) { const v = V(); for (let r = 0, k = 0; r < this.rows; r++) for (let j = 0; j < this.cols; j++, k++) { at(r / (this.rows - 1), j / (this.cols - 1) - .5, v); this.p.setXYZ(k, v.x, v.y, v.z) } this.p.needsUpdate = true; this.geo.computeVertexNormals() }
}
