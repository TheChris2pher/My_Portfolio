import { Environment, Lightformer } from '@react-three/drei'
// Procedural studio lighting for realistic metal reflections (no downloads needed).
export default function Studio({ accent = '#5B8CFF', warm = false }: { accent?: string; warm?: boolean }) {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 2, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={2} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 1.2, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={1.6} position={[6, 2, 1]} rotation-y={-Math.PI / 2} scale={[8, .6, 1]} color={warm ? '#ff7a3a' : accent} />
      <Lightformer form="ring" intensity={1.4} position={[0, 3, 6]} scale={3} color="#e5e5e5" />
    </Environment>
  )
}
