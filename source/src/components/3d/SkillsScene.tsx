import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import * as THREE from 'three'
import Studio from './Studio'
import { skills } from '../../data/site'
import { pointer, isTouch, reducedMotion, type Theme } from '../../hooks/env'

// A constellation: each tool group is a cluster linked to a central hub (the ideas). Selecting a tool lights its node.
export function layout() {
  const nodes: { name: string; group: number; pos: [number, number, number] }[] = []
  const centers = skills.map((_, i) => { const a = i / skills.length * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * 2.3, Math.sin(a) * 1.6, Math.sin(a * 2) * .6] as [number, number, number] })
  // tools fan out on the far side of each cluster (away from the hub), so labels never collide
  skills.forEach((s, gi) => s.items.forEach((name, k) => { const c = centers[gi], out = Math.atan2(c[1], c[0]), n = s.items.length,
    a = out + (n === 1 ? 0 : (k / (n - 1) - .5) * 1.9)
    nodes.push({ name, group: gi, pos: [c[0] + Math.cos(a) * 1.25, c[1] + Math.sin(a) * .95, c[2] + Math.sin(a) * .4] }) }))
  return { nodes, centers }
}
function Constellation({ active, setActive, light }: { active: string | null; setActive: (s: string | null) => void; light: boolean }) {
  const { nodes, centers } = useMemo(layout, []), g = useRef<THREE.Group>(null!), still = reducedMotion()
  useFrame((_, dt) => { if (!still) g.current.rotation.y += dt * .08; g.current.rotation.x += ((pointer.y * .25) - g.current.rotation.x) * .05 })
  const lineCol = light ? '#55595f' : '#9aa0a8'
  return (<group ref={g}>
    <mesh><icosahedronGeometry args={[.42, 1]} /><meshPhysicalMaterial color={light ? '#6b6f76' : '#e5e5e5'} metalness={1} roughness={.15} clearcoat={1} /></mesh>
    {centers.map((c, i) => <group key={i}>
      <Line points={[[0, 0, 0], c]} color={lineCol} lineWidth={1} transparent opacity={.5} />
      <mesh position={c}><octahedronGeometry args={[.16, 0]} /><meshStandardMaterial color="#5B8CFF" emissive="#5B8CFF" emissiveIntensity={1.2} toneMapped={false} /></mesh>
      <Html position={[c[0] * .55, c[1] * .55 + .22, c[2] * .55]} center zIndexRange={[5, 0]}><div className="label whitespace-nowrap" style={{ fontSize: '.55rem', color: 'var(--tx2)' }}>{skills[i].group}</div></Html>
    </group>)}
    {nodes.map(n => { const on = active === n.name
      return (<group key={n.name}>
        <Line points={[centers[n.group], n.pos]} color={on ? '#5B8CFF' : lineCol} lineWidth={on ? 2 : 1} transparent opacity={on ? 1 : .35} />
        <mesh position={n.pos} scale={on ? 1.5 : 1} onPointerOver={e => { e.stopPropagation(); setActive(n.name) }} onPointerOut={() => setActive(null)}>
          <sphereGeometry args={[.12, 32, 32]} /><meshPhysicalMaterial color={on ? '#ffffff' : light ? '#6b6f76' : '#c0c0c0'} metalness={1} roughness={.1} emissive={on ? '#5B8CFF' : '#000'} emissiveIntensity={on ? 1.5 : 0} />
        </mesh>
        <Html position={[n.pos[0], n.pos[1] - .3, n.pos[2]]} center zIndexRange={[5, 0]}>
          <div className="whitespace-nowrap transition-all" style={{ font: `${on ? 600 : 500} ${on ? '.82rem' : '.7rem'} var(--h)`, color: on ? 'var(--hi)' : 'var(--tx2)', pointerEvents: 'none' }}>{n.name}</div>
        </Html>
      </group>) })}
  </group>)
}
export default function SkillsScene({ active, setActive, theme, live }: { active: string | null; setActive: (s: string | null) => void; theme: Theme; live: boolean }) {
  return (
    <div className="stage"><Canvas style={{ position: 'absolute', inset: 0 }} dpr={isTouch() ? [1, 1.3] : [1, 1.8]} frameloop={live ? 'always' : 'never'} camera={{ position: [0, 0, 9.2], fov: 42 }} aria-hidden>
      <Studio /><ambientLight intensity={.4} />
      <Constellation active={active} setActive={setActive} light={theme === 'light'} />
    </Canvas></div>
  )
}
