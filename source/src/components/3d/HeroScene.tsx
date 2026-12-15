import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'
import Studio from './Studio'
import { pointer, isTouch, reducedMotion, type Theme } from '../../hooks/env'

// The centrepiece: an idea taking shape. A chrome knot (the idea) around a glowing core (the spark),
// orbit rings (iteration), pillars (structure) and drifting particles (possibilities).
function Sculpture({ still }: { still: boolean }) {
  const g = useRef<THREE.Group>(null!), r1 = useRef<THREE.Mesh>(null!), r2 = useRef<THREE.Mesh>(null!), core = useRef<THREE.Mesh>(null!)
  const aspect = useThree(s => s.viewport.aspect), wide = aspect > 1.15   // desktop: sculpture sits right of the title; phones: above it
  useFrame((s, dt) => {
    const p = Math.min(1.2, scrollY / innerHeight), t = s.clock.elapsedTime
    if (!still) { g.current.rotation.y += dt * .18; r1.current.rotation.x += dt * .35; r2.current.rotation.y -= dt * .28 }
    g.current.rotation.x += ((pointer.y * .25) - g.current.rotation.x) * .05
    g.current.rotation.z += ((-pointer.x * .18) - g.current.rotation.z) * .05
    g.current.position.x = wide ? 2.1 : 0
    g.current.position.y = (wide ? .25 : 1.25) + p * 1.6 + (still ? 0 : Math.sin(t * .8) * .08)
    g.current.scale.setScalar((wide ? 1 : .72) * (1 - p * .25))
    ;(core.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.2 + (still ? 0 : Math.sin(t * 2) * .6)
  })
  return (
    <group ref={g}>
      <mesh castShadow>
        <torusKnotGeometry args={[1.05, .3, 360, 56, 2, 3]} />
        <meshPhysicalMaterial color="#d8dade" metalness={1} roughness={.12} clearcoat={1} clearcoatRoughness={.05} />
      </mesh>
      <mesh ref={core}><sphereGeometry args={[.32, 48, 48]} /><meshStandardMaterial color="#ffffff" emissive="#5B8CFF" emissiveIntensity={2.2} toneMapped={false} /></mesh>
      <mesh ref={r1} rotation-x={1.1}><torusGeometry args={[2.05, .012, 12, 220]} /><meshStandardMaterial color="#e5e5e5" metalness={1} roughness={.2} /></mesh>
      <mesh ref={r2} rotation-z={.6}><torusGeometry args={[2.45, .008, 12, 220]} /><meshStandardMaterial color="#9aa0a8" metalness={1} roughness={.3} /></mesh>
    </group>
  )
}
function Pillars({ light }: { light: boolean }) {
  const items = useMemo(() => Array.from({ length: 12 }, (_, i) => { const a = Math.PI * (1.08 + i / 11 * .84), r = 7 + (i % 3) * 1.6; return { x: Math.cos(a) * r * 1.4, z: Math.sin(a) * r - 1, h: 5 + (i * 37 % 7) } }), [])   // behind the sculpture only
  return (<group>{items.map((p, i) => (
    <group key={i} position={[p.x, -2.2 + p.h / 2, p.z]}>
      <mesh><boxGeometry args={[.32, p.h, .32]} /><meshStandardMaterial color={light ? '#b9bcc2' : '#16171b'} metalness={.9} roughness={.35} /></mesh>
      <mesh position={[.17, 0, 0]}><boxGeometry args={[.01, p.h * .8, .02]} /><meshStandardMaterial color="#000" emissive="#5B8CFF" emissiveIntensity={light ? .6 : 1.6} toneMapped={false} /></mesh>
    </group>))}</group>)
}
function Particles({ count, still, light }: { count: number; still: boolean; light: boolean }) {
  const ref = useRef<THREE.Points>(null!)
  const pos = useMemo(() => { const a = new Float32Array(count * 3); for (let i = 0; i < count; i++) { const r = 3.5 + Math.random() * 9, t = Math.random() * 6.283, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u); a.set([Math.cos(t) * s * r, u * r * .6, Math.sin(t) * s * r - 2], i * 3) } return a }, [count])
  useFrame((_, dt) => { if (!still) ref.current.rotation.y += dt * .02 })
  return (<points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
    <pointsMaterial size={.035} color={light ? '#2a2c30' : '#e5e5e5'} transparent opacity={.7} depthWrite={false} /></points>)
}
function Rig() { // camera drifts with the mouse for parallax depth
  useFrame(s => { s.camera.position.x += (pointer.x * .6 - s.camera.position.x) * .03; s.camera.position.y += (.5 + pointer.y * .3 - s.camera.position.y) * .03; s.camera.lookAt(0, .3, 0) })
  return null
}
export default function HeroScene({ theme, active }: { theme: Theme; active: boolean }) {
  const touch = isTouch(), still = reducedMotion(), light = theme === 'light', bg = light ? '#ECECEE' : '#050505'
  return (
    <div className="stage"><Canvas style={{ position: 'absolute', inset: 0 }} dpr={touch ? [1, 1.3] : [1, 1.8]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, .5, 7.2], fov: 38 }}
      gl={{ antialias: !touch, powerPreference: 'high-performance' }} aria-hidden>
      <color attach="background" args={[bg]} /><fog attach="fog" args={[bg, 8, 22]} />
      <Studio />
      <ambientLight intensity={light ? .6 : .15} />
      <Sculpture still={still} /><Pillars light={light} /><Particles count={touch ? 500 : 1400} still={still} light={light} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -2.2, 0]}>
        <planeGeometry args={[60, 60]} />
        {touch ? <meshStandardMaterial color={light ? '#d4d5d9' : '#0a0a0c'} metalness={.6} roughness={.5} />
          : <MeshReflectorMaterial resolution={768} mixBlur={1} mixStrength={light ? 1.2 : 2.2} blur={[300, 80]} roughness={.85} depthScale={1.1} minDepthThreshold={.4} maxDepthThreshold={1.4} color={light ? '#cfd0d4' : '#0b0b0d'} metalness={.6} mirror={.6} />}
      </mesh>
      {!still && <Rig />}
    </Canvas></div>
  )
}
