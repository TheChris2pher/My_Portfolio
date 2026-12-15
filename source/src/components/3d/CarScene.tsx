import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'
import Studio from './Studio'
import { pointer, isTouch, reducedMotion } from '../../hooks/env'

// Original promotional render of a stylised ACHOTA DRIVES hypercar (not gameplay): curved body with wheel arches,
// glass cabin, rear wing, light bars and spoked wheels, on a turntable inside a neon racing tunnel.
function buildCar() {
  const g = new THREE.Group(), L = 4.6, W = 2.08, b0 = .3, belt = .76, deck = .82, nose = .46, roof = 1.18, cr = -.7, r0 = -.35, r1 = .3, ws = 1.1, zf = 1.5, zr = -1.45, wr = .46, h = L / 2
  const paint = new THREE.MeshPhysicalMaterial({ color: '#c3260f', metalness: .45, roughness: .3, clearcoat: 1, clearcoatRoughness: .06 })
  const trim = new THREE.MeshStandardMaterial({ color: '#0d0e11', roughness: .5, metalness: .4 })
  const glass = new THREE.MeshPhysicalMaterial({ color: '#05070a', metalness: .3, roughness: .02, clearcoat: 1 })
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, par: THREE.Object3D = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; par.add(o); return o }
  const ex = (s: THREE.Shape, w: number, b: number) => { const geo = new THREE.ExtrudeGeometry(s, { depth: w - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 18 }); geo.translate(0, 0, -(w - 2 * b) / 2); geo.rotateY(-Math.PI / 2); return geo }
  const s = new THREE.Shape(), ar = wr + .09
  s.moveTo(-h, b0 + .12); s.lineTo(-h, deck - .12); s.quadraticCurveTo(-h, deck, -h + .3, deck); s.lineTo(cr, belt); s.lineTo(ws, belt)
  s.quadraticCurveTo((ws + h) / 2, belt + .03, h - .3, nose); s.quadraticCurveTo(h, nose - .02, h, nose - .2); s.lineTo(h, b0 + .12); s.quadraticCurveTo(h, b0, h - .15, b0)
  for (const zc of [zf, zr]) { s.lineTo(zc + ar, b0); s.lineTo(zc + ar, wr - .02); s.absarc(zc, wr, ar, 0, Math.PI, false); s.lineTo(zc - ar, b0) }
  s.lineTo(-h + .15, b0); s.quadraticCurveTo(-h, b0, -h, b0 + .12)
  add(ex(s, W, .12), paint)
  const gs = new THREE.Shape(); gs.moveTo(cr + .05, belt - .02); gs.quadraticCurveTo(cr + (r0 - cr) * .25, roof - .02, r0, roof); gs.lineTo(r1, roof); gs.quadraticCurveTo(ws - (ws - r1) * .15, roof - .06, ws - .02, belt - .02); gs.lineTo(cr + .05, belt - .02)
  add(ex(gs, W * .82, .06), glass)
  const hl = new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#dfe9ff', emissiveIntensity: 3, toneMapped: false })
  const tl = new THREE.MeshStandardMaterial({ color: '#ff2a12', emissive: '#ff2a12', emissiveIntensity: 3, toneMapped: false })
  for (const x of [-1, 1]) { add(new THREE.BoxGeometry(.55, .06, .1), hl, x * W * .32, nose - .14, h - .05).rotation.y = x * -.12; add(new THREE.BoxGeometry(.06, .22, .9), trim, x * W / 2, belt - .18, -.2) }
  add(new THREE.BoxGeometry(W * .88, .06, .06), tl, 0, deck - .12, -h - .02)
  add(new THREE.BoxGeometry(W * .95, .06, .55), trim, 0, deck + .42, -h + .35); for (const x of [-1, 1]) add(new THREE.BoxGeometry(.06, .4, .2), trim, x * W * .33, deck + .2, -h + .35)
  add(new THREE.BoxGeometry(W * .8, .14, .3), trim, 0, b0 + .04, -h + .15)
  const tyre = new THREE.MeshStandardMaterial({ color: '#121212', roughness: .9 }), rim = new THREE.MeshStandardMaterial({ color: '#d7dbe0', metalness: 1, roughness: .15 }), cal = new THREE.MeshStandardMaterial({ color: '#ffb000' })
  const wheels: THREE.Group[] = []
  for (const [x, z] of [[-1, zf], [1, zf], [-1, zr], [1, zr]]) { const p = new THREE.Group(); p.position.set(x * (W / 2 - .12), wr, z); g.add(p)
    add(new THREE.CylinderGeometry(wr, wr, .34, 32), tyre, 0, 0, 0, p).rotation.z = Math.PI / 2
    for (let k = 0; k < 5; k++) add(new THREE.BoxGeometry(.05, wr * 1.15, .06), rim, x * .17, 0, 0, p).rotation.x = k * Math.PI / 5
    add(new THREE.CylinderGeometry(.08, .08, .38, 12), rim, 0, 0, 0, p).rotation.z = Math.PI / 2
    add(new THREE.BoxGeometry(.1, .18, .24), cal, x * .1, wr * .35, .1, p); wheels.push(p) }
  g.userData.wheels = wheels; return g
}
function Car({ still }: { still: boolean }) {
  const car = useMemo(buildCar, []), tt = useRef<THREE.Group>(null!)
  useFrame((_, dt) => { if (!still) tt.current.rotation.y += dt * .25 })
  return (<group ref={tt}><primitive object={car} position={[0, 0, 0]} />
    <mesh rotation-x={-Math.PI / 2} position={[0, .005, 0]}><ringGeometry args={[3.35, 3.42, 128]} /><meshStandardMaterial color="#000" emissive="#ff5a1f" emissiveIntensity={2.5} toneMapped={false} /></mesh>
  </group>)
}
function Tunnel({ still }: { still: boolean }) {   // neon arches rushing past = sense of speed
  const g = useRef<THREE.Group>(null!)
  useFrame((_, dt) => { if (still) return; g.current.children.forEach(a => { a.position.z += dt * 9; if (a.position.z > 8) a.position.z -= 48 }) })
  return (<group ref={g}>{Array.from({ length: 8 }, (_, i) => (
    <mesh key={i} position={[0, 0, 8 - i * 6]}><torusGeometry args={[7, .035, 8, 64, Math.PI]} /><meshStandardMaterial color="#000" emissive={i % 2 ? '#ff5a1f' : '#ffffff'} emissiveIntensity={i % 2 ? 2 : .8} toneMapped={false} /></mesh>))}</group>)
}
function Cam({ still }: { still: boolean }) {   // slow cinematic orbit + mouse influence
  useFrame(s => { const t = still ? 1.4 : s.clock.elapsedTime * .12, r = 8.2
    s.camera.position.set(Math.sin(t) * r + pointer.x * .8, 2.1 + pointer.y * .4 + Math.sin(t * 1.7) * .3, Math.cos(t) * r); s.camera.lookAt(0, .55, 0) })
  return null
}
export default function CarScene({ live }: { live: boolean }) {
  const touch = isTouch(), still = reducedMotion()
  return (
    <div className="stage"><Canvas style={{ position: 'absolute', inset: 0 }} shadows dpr={touch ? [1, 1.3] : [1, 1.8]} frameloop={live ? 'always' : 'never'} camera={{ position: [6, 2, 6], fov: 34 }} aria-hidden>
      <color attach="background" args={['#070606']} /><fog attach="fog" args={['#070606', 10, 32]} />
      <Studio warm /><ambientLight intensity={.15} />
      <spotLight position={[0, 9, 0]} angle={.5} penumbra={.8} intensity={60} castShadow color="#ffffff" />
      <Car still={still} /><Tunnel still={still} /><Cam still={still} />
      <ContactShadows position={[0, .01, 0]} opacity={.75} scale={10} blur={2.2} far={3} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}><planeGeometry args={[80, 80]} />
        {touch ? <meshStandardMaterial color="#0b0a0a" metalness={.7} roughness={.45} />
          : <MeshReflectorMaterial resolution={768} mixBlur={1} mixStrength={3} blur={[200, 60]} roughness={.8} depthScale={1} minDepthThreshold={.4} maxDepthThreshold={1.3} color="#0c0a0a" metalness={.7} mirror={.7} />}
      </mesh>
    </Canvas></div>
  )
}
