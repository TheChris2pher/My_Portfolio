import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Studio from './Studio'
import { pointer, isTouch, reducedMotion, type Theme } from '../../hooks/env'

// One object per area, each with meaning: a die (games), stacked code blocks (software), a globe (web),
// a play button (content) and an infinity knot (creative technology). The active one grows into view.
function Shapes({ active, light, still }: { active: number; light: boolean; still: boolean }) {
  const refs = useRef<THREE.Group[]>([])
  const play = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-.7, -.85); s.lineTo(1, 0); s.lineTo(-.7, .85); s.closePath()
    const g = new THREE.ExtrudeGeometry(s, { depth: .45, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 6 }); g.center(); return g }, [])
  const metal = <meshPhysicalMaterial color={light ? '#8d9096' : '#d9dbe0'} metalness={1} roughness={.14} clearcoat={1} />
  const wire = <meshBasicMaterial color="#5B8CFF" wireframe transparent opacity={.35} />
  useFrame((_, dt) => refs.current.forEach((g, i) => { if (!g) return
    const k = i === active ? 1 : 0, s = g.scale.x + (k - g.scale.x) * Math.min(1, dt * 6); g.scale.setScalar(Math.max(.0001, s)); g.visible = s > .01
    if (!still) { g.rotation.y += dt * (.35 + i * .04); g.rotation.x += dt * .12 }
    g.rotation.z += ((-pointer.x * .3) - g.rotation.z) * .04 }))
  const set = (i: number) => (el: THREE.Group | null) => { if (el) refs.current[i] = el }
  return (<group>
    <group ref={set(0)}><mesh>{<icosahedronGeometry args={[1.35, 0]} />}{metal}</mesh><mesh scale={1.02}><icosahedronGeometry args={[1.35, 0]} />{wire}</mesh></group>
    <group ref={set(1)}>{[-.75, 0, .75].map((y, j) => <mesh key={j} position={[j === 1 ? .35 : -.2, y, 0]} rotation-y={j * .4}><boxGeometry args={[1.8, .5, 1.1]} />{metal}</mesh>)}</group>
    <group ref={set(2)}><mesh><sphereGeometry args={[1.3, 64, 64]} />{metal}</mesh><mesh scale={1.06}><sphereGeometry args={[1.3, 18, 12]} />{wire}</mesh></group>
    <group ref={set(3)}><mesh geometry={play}>{metal}</mesh><mesh scale={1.5}><torusGeometry args={[1.05, .02, 12, 120]} /><meshStandardMaterial color="#5B8CFF" emissive="#5B8CFF" emissiveIntensity={1.5} toneMapped={false} /></mesh></group>
    <group ref={set(4)}><mesh><torusKnotGeometry args={[.9, .26, 260, 40, 3, 2]} />{metal}</mesh></group>
  </group>)
}
export default function CreateScene({ active, theme, live }: { active: number; theme: Theme; live: boolean }) {
  const light = theme === 'light'
  return (
    <div className="stage"><Canvas style={{ position: 'absolute', inset: 0 }} dpr={isTouch() ? [1, 1.3] : [1, 1.8]} frameloop={live ? 'always' : 'never'} camera={{ position: [0, 0, 5.2], fov: 40 }} aria-hidden>
      <Studio /><ambientLight intensity={light ? .7 : .2} />
      <Shapes active={active} light={light} still={reducedMotion()} />
    </Canvas></div>
  )
}
