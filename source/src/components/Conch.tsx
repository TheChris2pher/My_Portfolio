import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { M, mesh, studio } from '../stage/gold'
import { pointer, reducedMotion } from '../hooks/env'

// Panchajanya, Krishna's conch. One spiral surface, built from a formula, with a gold mount.
function shell() {
  const U = 520, Vn = 56, turns = 6.5, pos: number[] = [], col: number[] = [], idx: number[] = []
  const a = new THREE.Color('#fff4e6'), b = new THREE.Color('#e2b493'), pink = new THREE.Color('#e88a7c'), c = new THREE.Color()
  for (let i = 0; i <= U; i++) { const t = i / U, u = t * turns * Math.PI * 2, s = Math.exp(.118 * (u - turns * Math.PI * 2))
    for (let j = 0; j <= Vn; j++) { const v = j / Vn * Math.PI * 2, cv = Math.cos(v), sv = Math.sin(v), low = sv < 0 ? 1 + 1.5 * t ** 9 : .82
      const knob = 1 + .13 * Math.max(0, Math.cos(u * 8)) ** 2 * Math.max(0, Math.sin(v - .3)) + .008 * Math.sin(v * 46), r = s * (.62 + .66 * cv * knob) * (sv < 0 ? 1 - .5 * (-sv) ** 2.2 : 1)
      pos.push(r * Math.cos(u), 2.35 - 2.35 * s + s * .98 * sv * low, r * Math.sin(u))
      c.copy(a).lerp(b, .5 + .5 * Math.sin(v * 5 + Math.sin(u * 3) * .8)); if (t > .97) c.lerp(pink, Math.min(.8, (t - .97) * 40)); col.push(c.r, c.g, c.b) } }
  const w = Vn + 1; for (let i = 0; i < U; i++) for (let j = 0; j < Vn; j++) { const p = i * w + j, q = p + w; idx.push(p, p + 1, q, q, p + 1, q + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g
}

export default function Conch({ live, blow }: { live: boolean; blow: number }) {
  const ref = useRef<HTMLCanvasElement>(null), kick = useRef(0)
  useEffect(() => { if (blow) kick.current = 1 }, [blow])
  useEffect(() => {
    const cv = ref.current!; if (!live) return
    let gl: THREE.WebGLRenderer; try { gl = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }) } catch { return }
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.shadowMap.enabled = true
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 50); cam.position.z = 11.6; sc.environment = studio(gl); sc.environmentIntensity = .55
    const key = new THREE.DirectionalLight('#ffdfb8', 3.2); key.position.set(-5, 6, 6); key.castShadow = true; key.shadow.mapSize.setScalar(1024); key.shadow.normalBias = .03; const edge = new THREE.DirectionalLight('#5fc8ff', 4); edge.position.set(6, 1, -5); sc.add(key, edge)
    const tilt = new THREE.Group(), g = new THREE.Group(); tilt.add(g); sc.add(tilt)
    mesh(shell(), new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .34, clearcoat: .6, clearcoatRoughness: .3, iridescence: .25, sheen: .3 }), g)
    for (const [y, r] of [[2.06, .17], [1.94, .22], [1.8, .27]]) { const b = mesh(new THREE.TorusGeometry(r, .055, 10, 32), M.gold, g); b.rotation.x = Math.PI / 2; b.position.y = y }
    mesh(new THREE.SphereGeometry(.13, 16, 12), M.ruby, g).position.y = 2.2
    tilt.rotation.z = -.62; g.position.y = .15
    const fit = () => { const s = cv.clientWidth; gl.setPixelRatio(Math.min(2, devicePixelRatio || 1)); gl.setSize(s, s, false) }; fit(); const ro = new ResizeObserver(fit); ro.observe(cv)
    let raf = 0, t = 0, last = 0; const still = reducedMotion()
    const tick = (n: number) => { raf = requestAnimationFrame(tick); const dt = Math.min(.04, last ? (n - last) / 1000 : .016); last = n; if (!still) t += dt
      kick.current *= Math.exp(-1.4 * dt); g.rotation.y = -.5 + Math.sin(t * .35) * .4 + pointer.x * .6; tilt.rotation.x = pointer.y * -.2; tilt.scale.setScalar(1 + Math.sin(t * 40) * .012 * kick.current + kick.current * .06); gl.render(sc, cam) }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); gl.dispose() }
  }, [live])
  return <canvas ref={ref} aria-hidden />
}
