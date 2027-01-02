import { useEffect, useRef } from 'react'
import { pointer, reducedMotion } from '../hooks/env'

// Pure black, with gold embers rising from a battlefield below the screen. Runs behind every page.
export default function Backdrop({ calm }: { calm: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), quiet = useRef(calm); quiet.current = calm
  useEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d')!; let W = 0, H = 0, raf = 0, last = 0, t = 0, level = quiet.current ? .45 : 1
    const fit = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0) }; fit(); addEventListener('resize', fit)
    const dot = (c: string) => { const s = document.createElement('canvas'); s.width = s.height = 48; const x = s.getContext('2d')!, q = x.createRadialGradient(24, 24, 0, 24, 24, 24); q.addColorStop(0, '#fff'); q.addColorStop(.16, c); q.addColorStop(.4, c + '55'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(0, 0, 48, 48); return s }
    const art = [dot('#ff9a2e'), dot('#ffc861'), dot('#ff5a1c')]
    const make = (anywhere: boolean) => { const z = .25 + Math.random() ** 2 * 1.1; return { x: Math.random() * 1.2 - .1, y: anywhere ? Math.random() : 1.05, z, v: .025 + Math.random() * .05, s: Math.random() * 6.3, r: (1.6 + Math.random() * 2.6) * z, k: Math.floor(Math.random() * 3), f: 1 + Math.random() * 4 } }
    const P = Array.from({ length: innerWidth < 820 ? 46 : 96 }, () => make(true))
    const draw = (dt: number) => {
      t += dt; level += ((quiet.current ? .45 : 1) - level) * Math.min(1, dt * 2); g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'
      for (const p of P) {
        p.y -= p.v * p.z * dt * 1.6; p.x += (Math.sin(t * .6 + p.s) * .012 - .018 * p.z) * dt; if (p.y < -.05 || p.x < -.12) Object.assign(p, make(false))
        const x = p.x * W - pointer.x * 26 * p.z, y = p.y * H + pointer.y * 16 * p.z + Math.sin(t * 1.3 + p.s) * 6, a = level * (.35 + .65 * Math.abs(Math.sin(t * p.f + p.s))) * Math.min(1, (1.05 - p.y) * 5) * Math.min(1, p.y * 3 + .1), r = p.r * 3.4
        g.globalAlpha = Math.max(0, a); g.drawImage(art[p.k], x - r, y - r * 1.35, r * 2, r * 2.7)
      }
    }
    if (reducedMotion()) { draw(.016); return () => removeEventListener('resize', fit) }
    const tick = (n: number) => { raf = requestAnimationFrame(tick); if (document.hidden) return; const dt = Math.min(.05, last ? (n - last) / 1000 : .016); last = n; draw(dt) }
    raf = requestAnimationFrame(tick); return () => { cancelAnimationFrame(raf); removeEventListener('resize', fit) }
  }, [])
  return <canvas ref={ref} className="embers" aria-hidden />
}
