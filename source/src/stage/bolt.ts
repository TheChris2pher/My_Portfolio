// The lightning arrow: a white-hot shaft with forked bolts that change shape many times a second.
import * as THREE from 'three'
import { LiveTube, V } from './gold'

const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!, q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.18, 'rgba(190,225,255,.75)'); q.addColorStop(.45, 'rgba(90,150,255,.22)'); q.addColorStop(1, 'rgba(40,80,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) })()
const add = (color: string, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
export const halo = (size: number, o = 1) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, toneMapped: false })); s.scale.setScalar(size); return s }

export const ARROW_LEN = 8.9
export class Bolt {
  g = new THREE.Group(); private arcs: { t: LiveTube; s: number; r: number; fork: boolean }[] = []; private next = 0; private tip: THREE.Sprite; private halos: THREE.Sprite[] = []
  constructor(rich = true) {
    const core = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, ARROW_LEN, 8), new THREE.MeshBasicMaterial({ color: '#f4faff', toneMapped: false })); core.rotation.z = -Math.PI / 2; core.position.x = ARROW_LEN / 2
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(.11, .1, ARROW_LEN, 10, 1, true), add('#5fa8ff', .55)); sleeve.rotation.z = -Math.PI / 2; sleeve.position.x = ARROW_LEN / 2
    const head = new THREE.Mesh(new THREE.ConeGeometry(.2, .95, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); head.rotation.z = -Math.PI / 2; head.position.x = ARROW_LEN + .2; head.scale.z = .45
    this.g.add(core, sleeve, head)
    for (let i = 0; i < (rich ? 9 : 4); i++) { const fork = i > 3, t = new LiveTube(fork ? 9 : 26, u => (fork ? .03 : .034) * (1 - u * (fork ? .9 : .3)), 4), m = new THREE.Mesh(t.geo, add(i % 2 ? '#8cc4ff' : '#e6f3ff', .95)); m.frustumCulled = false; this.g.add(m); this.arcs.push({ t, s: i, r: .16 + .1 * i, fork }) }
    for (let i = 0; i < 7; i++) { const h = halo(1.9, .3); h.position.x = i / 6 * ARROW_LEN; this.g.add(h); this.halos.push(h) }
    this.tip = halo(4.6, .95); this.tip.position.x = ARROW_LEN; this.g.add(this.tip); this.g.traverse(o => { o.frustumCulled = false })
  }
  update(t: number, power: number) {
    const f = .8 + .2 * Math.sin(t * 47) * Math.sin(t * 31); this.tip.material.opacity = f * (.55 + .45 * power); this.tip.scale.setScalar(3.4 + 2.2 * power * f); this.halos.forEach((h, i) => { h.material.opacity = (.16 + .2 * power) * (.7 + .3 * Math.sin(t * 29 + i * 2)) })
    if (t < this.next) return; this.next = t + .045 + Math.random() * .04
    for (const a of this.arcs) {
      const n = a.fork ? 8 : 15, x0 = a.fork ? (.25 + Math.random() * .75) * ARROW_LEN : Math.random() * 1.5, x1 = a.fork ? x0 + .6 + Math.random() * 1.6 : ARROW_LEN + .2, ang = Math.random() * 6.283, far = (.5 + Math.random() * 1.1) * (.4 + power * .8)
      const P = Array.from({ length: n }, (_, i) => { const u = i / (n - 1), e = a.fork ? u * far : a.r * Math.sin(u * Math.PI) * (.5 + power), j = a.fork ? .16 : .17; return V(x0 + (x1 - x0) * u, Math.cos(ang) * e + (Math.random() - .5) * j * (u > 0 ? 1 : 0) * 2, Math.sin(ang) * e + (Math.random() - .5) * j * 2) })
      a.t.set((u, o) => { const k = Math.min(n - 1.0001, u * (n - 1)), i = Math.floor(k); o.lerpVectors(P[i], P[i + 1], k - i) })
    }
  }
}
