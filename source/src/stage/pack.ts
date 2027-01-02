// Reads arjun.bin: the archer's body, clothes and skeleton in one small file.
import * as THREE from 'three'
type M = { n: number; lo: number[]; hi: number[]; pos: [number, number]; nor: [number, number]; uv: [number, number]; idx: [number, number]; wide: boolean; si?: [number, number]; sw?: [number, number]; ao?: [number, number] }
export type V3 = [number, number, number]
export type Pack = { meshes: Record<string, M>; bones: [string, string | null, V3][]; hands: Record<'L' | 'R', Record<'k' | 'fwd' | 'palm' | 'knuckle' | 'wrist' | 'tip' | 'mid', V3>>; fit: any; geo: (name: string) => THREE.BufferGeometry }

export async function loadPack(url: string): Promise<Pack> {
  const r = await fetch(url); if (!r.ok) throw new Error('figure ' + r.status)
  const b = await r.arrayBuffer(), n = new Uint32Array(b, 0, 1)[0], meta = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = 4 + n
  meta.geo = (name: string) => {
    const m = meta.meshes[name] as M, g = new THREE.BufferGeometry(), q = new Uint16Array(b, o + m.pos[0], m.pos[1]), p = new Float32Array(m.n * 3)
    for (let i = 0; i < m.n; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = m.lo[k] + q[i * 4 + k] / 65535 * (m.hi[k] - m.lo[k])
    const nn = new Int8Array(b, o + m.nor[0], m.nor[1]), nr = new Float32Array(m.n * 3); for (let i = 0; i < m.n; i++) for (let k = 0; k < 3; k++) nr[i * 3 + k] = nn[i * 4 + k] / 127
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 3))
    g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, o + m.uv[0], m.uv[1]), 2, true))
    g.setIndex(new THREE.BufferAttribute(m.wide ? new Uint32Array(b, o + m.idx[0], m.idx[1]) : new Uint16Array(b, o + m.idx[0], m.idx[1]), 1))
    if (m.si && m.sw) { g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(b, o + m.si[0], m.si[1]), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(b, o + m.sw[0], m.sw[1]), 4, true)) }
    if (m.ao) { const a = new Uint8Array(b, o + m.ao[0], m.ao[1]), c = new Float32Array(m.n * 3); for (let i = 0; i < m.n; i++) c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = a[i] / 255; g.setAttribute('color', new THREE.BufferAttribute(c, 3)) }
    return g
  }
  return meta
}
